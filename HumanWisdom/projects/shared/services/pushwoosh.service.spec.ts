import { TestBed } from '@angular/core/testing';
import { PushwooshService } from './pushwoosh.service';
import { environment } from '../../environments/environment';

describe('PushwooshService', () => {
  let service: PushwooshService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PushwooshService]
    });
    service = TestBed.inject(PushwooshService);
    localStorage.clear();
    (window as any).Pushwoosh = [];
  });

  afterEach(() => {
    localStorage.clear();
    delete (window as any).Pushwoosh;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should skip init when placeholder credentials are configured', () => {
    const originalPushwoosh = (environment as any).pushwoosh;
    (environment as any).pushwoosh = {
      ...originalPushwoosh,
      applicationCode: 'YOUR_PUSHWOOSH_APP_CODE'
    };
    try {
      service.init();
      expect((window as any).Pushwoosh.length).toBe(0);
    } finally {
      (environment as any).pushwoosh = originalPushwoosh;
    }
  });

  it('should skip init when running inside the native app', () => {
    localStorage.setItem('fromapp', 'T');
    service.init();
    expect((window as any).Pushwoosh.length).toBe(0);
  });

  it('should ignore setUserId when Pushwoosh is unavailable', () => {
    delete (window as any).Pushwoosh;
    expect(() => service.setUserId('user-1')).not.toThrow();
  });

  it('should queue setUserId when Pushwoosh is present', () => {
    service.setUserId('user-1');
    expect((window as any).Pushwoosh.length).toBe(1);
    const api = { registerUser: jasmine.createSpy('registerUser') };
    (window as any).Pushwoosh[0](api);
    expect(api.registerUser).toHaveBeenCalledWith('user-1');
  });

  it('should ignore empty user ids', () => {
    service.setUserId('');
    expect((window as any).Pushwoosh.length).toBe(0);
  });

  it('should queue tags when Pushwoosh is present', async () => {
    service.setTags({ email_domain: 'example.com' });
    expect((window as any).Pushwoosh.length).toBe(1);
    const api = { setTags: jasmine.createSpy('setTags').and.returnValue(Promise.resolve()) };
    (window as any).Pushwoosh[0](api);
    expect(api.setTags).toHaveBeenCalledWith({ email_domain: 'example.com' });
  });

  it('should post events to the Pushwoosh queue', () => {
    service.postEvent('Adult_View_Homepage', { platform: 'Web' });
    expect((window as any).Pushwoosh.length).toBe(1);
    const api = { postEvent: jasmine.createSpy('postEvent') };
    (window as any).Pushwoosh[0](api);
    expect(api.postEvent).toHaveBeenCalledWith('Adult_View_Homepage', { platform: 'Web' });
  });

  it('should skip posting events from the native app', () => {
    localStorage.setItem('fromapp', 'T');
    service.postEvent('Adult_View_Homepage');
    expect((window as any).Pushwoosh.length).toBe(0);
  });
});
