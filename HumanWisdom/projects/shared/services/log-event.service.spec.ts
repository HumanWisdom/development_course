import { TestBed } from '@angular/core/testing';
import { LogEventService } from './log-event.service';
import { AngularFireAnalytics } from '@angular/fire/analytics';
import { DeviceDetectorService } from 'ngx-device-detector';
import { SharedService } from './shared.service';
import { ProgramType } from '../models/program-model';
import { PushwooshService } from './pushwoosh.service';

describe('LogEventService', () => {
  let service: LogEventService;
  let mockAnalytics: jasmine.SpyObj<AngularFireAnalytics>;
  let mockDeviceService: jasmine.SpyObj<DeviceDetectorService>;
  let mockPushwoosh: jasmine.SpyObj<PushwooshService>;
  let gtagSpy: jasmine.Spy;
  let originalProgramId: PropertyDescriptor | undefined;

  beforeEach(() => {
    mockAnalytics = jasmine.createSpyObj('AngularFireAnalytics', ['logEvent']);
    mockDeviceService = jasmine.createSpyObj('DeviceDetectorService', ['getDeviceInfo', 'isMobile', 'isDesktop']);
    mockPushwoosh = jasmine.createSpyObj('PushwooshService', ['init', 'postEvent', 'setUserId', 'setTags']);
    mockDeviceService.getDeviceInfo.and.returnValue({
      browser: 'Chrome',
      os: 'Windows',
      device: 'desktop',
      userAgent: 'test-agent',
      os_version: '',
      browser_version: '',
      deviceType: 'desktop',
      orientation: 'landscape'
    } as any);
    mockDeviceService.isMobile.and.returnValue(false);
    mockDeviceService.isDesktop.and.returnValue(true);

    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    originalProgramId = Object.getOwnPropertyDescriptor(SharedService, 'ProgramId');
    Object.defineProperty(SharedService, 'ProgramId', {
      get: () => ProgramType.Adults,
      configurable: true
    });

    gtagSpy = jasmine.createSpy('gtag');
    (window as any).gtag = gtagSpy;

    TestBed.configureTestingModule({
      providers: [
        LogEventService,
        { provide: AngularFireAnalytics, useValue: mockAnalytics },
        { provide: DeviceDetectorService, useValue: mockDeviceService },
        { provide: PushwooshService, useValue: mockPushwoosh }
      ]
    });

    service = TestBed.inject(LogEventService);
  });

  afterEach(() => {
    localStorage.clear();
    if (originalProgramId) {
      Object.defineProperty(SharedService, 'ProgramId', originalProgramId);
    }
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('logEvent', () => {
    it('should ignore empty event names', () => {
      service.logEvent('');
      expect(gtagSpy).not.toHaveBeenCalled();
    });

    it('should ignore unmapped legacy event names', () => {
      service.logEvent('unknown_legacy_event');
      expect(mockPushwoosh.postEvent).not.toHaveBeenCalled();
    });

    it('should send mapped homepage events through gtag', () => {
      service.logEvent('view_homepage');
      expect(gtagSpy).toHaveBeenCalled();
      expect(mockPushwoosh.init).toHaveBeenCalled();
      expect(mockPushwoosh.postEvent).toHaveBeenCalled();
    });

    it('should replace hyphen with underscore in mapped event names', () => {
      service.logEvent('click_feel-better-now');
      const eventCall = gtagSpy.calls.all().find(call => call.args[0] === 'event');
      expect(eventCall).toBeTruthy();
      expect(eventCall.args[1]).not.toContain('-');
    });

    it('should include screen number when module is true', () => {
      service.logEvent('view_homepage', true, 5);
      const eventCall = gtagSpy.calls.all().find(call => call.args[0] === 'event');
      expect(eventCall.args[2].screen_no).toBe(5);
    });

    it('should set the GA user id when logged in', () => {
      localStorage.setItem('isloggedin', 'T');
      localStorage.setItem('userId', JSON.stringify('user123'));
      service.logEvent('view_homepage');
      expect(gtagSpy).toHaveBeenCalledWith('set', { user_id: 'user123' });
      expect(mockPushwoosh.setUserId).toHaveBeenCalledWith('user123');
    });
  });

  describe('getMappedEventName', () => {
    it('should map adult homepage views', () => {
      expect(service.getMappedEventName('view_homepage')).toBeTruthy();
    });

    it('should return already formatted GA4 names unchanged', () => {
      expect(service.getMappedEventName('Adult_View_Homepage')).toBe('Adult_View_Homepage');
    });
  });

  describe('emailDomainFromAddress', () => {
    it('should extract the domain from an email address', () => {
      expect(service.emailDomainFromAddress('User@Example.COM')).toBe('example.com');
    });

    it('should return an empty string when the address has no domain', () => {
      expect(service.emailDomainFromAddress('invalid')).toBe('');
    });
  });

  describe('isBrowser', () => {
    it('should return true for Chrome', () => {
      expect(service.isBrowser('Chrome')).toBe(true);
    });

    it('should return true for Firefox', () => {
      expect(service.isBrowser('Firefox')).toBe(true);
    });

    it('should return true for Safari', () => {
      expect(service.isBrowser('Safari')).toBe(true);
    });

    it('should return true for Opera', () => {
      expect(service.isBrowser('Opera')).toBe(true);
    });

    it('should return true for IE', () => {
      expect(service.isBrowser('IE')).toBe(true);
    });

    it('should return true for MS-Edge', () => {
      expect(service.isBrowser('MS-Edge')).toBe(true);
    });

    it('should return true for MS-Edge-Chromium', () => {
      expect(service.isBrowser('MS-Edge-Chromium')).toBe(true);
    });

    it('should return true for Samsung', () => {
      expect(service.isBrowser('Samsung')).toBe(true);
    });

    it('should return true for UC-Browser', () => {
      expect(service.isBrowser('UC-Browser')).toBe(true);
    });

    it('should return false for unknown browser', () => {
      expect(service.isBrowser('Unknown')).toBe(false);
    });
  });
});
