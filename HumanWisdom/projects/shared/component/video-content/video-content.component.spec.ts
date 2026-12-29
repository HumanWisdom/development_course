import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { VideoContentComponent } from './video-content.component';
import { NgxCaptureService } from 'ngx-capture';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';

describe('VideoContentComponent', () => {
  let component: VideoContentComponent;
  let fixture: ComponentFixture<VideoContentComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockService: jasmine.SpyObj<AdultsService>;

  beforeEach(async () => {
    localStorage.setItem('loginResponse', JSON.stringify({ Subscriber: 0 }));
    localStorage.setItem('freeScreens', JSON.stringify([1]));
    localStorage.setItem('guest', 'F');
    localStorage.setItem('Subscriber', '0');
    localStorage.setItem('pageaction', 'open');

    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/breathing/s29001', configurable: true });
    mockService = jasmine.createSpyObj('AdultsService', ['mediaPercent']);
    mockService.mediaPercent.and.returnValue(of([{ MediaPrcnt: 50 }]));

    await TestBed.configureTestingModule({
      declarations: [VideoContentComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: NgxCaptureService, useValue: {} },
        { provide: Router, useValue: mockRouter },
        { provide: AdultsService, useValue: mockService },
        { provide: ActivatedRoute, useValue: { queryParams: of({ t: '1' }) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(VideoContentComponent);
    component = fixture.componentInstance;
    component.video = {
      nativeElement: {
        setAttribute: jasmine.createSpy('setAttribute'),
        pause: jasmine.createSpy('pause'),
        videoWidth: 100,
        videoHeight: 200
      }
    };
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load media percent on init', () => {
    component.ngOnInit();
    expect(component.scrId).toBe('29001');
    expect(component.mediaPercent).toBe(50);
    expect(component.enablevideo).toBeTrue();
  });

  it('should emit the current video time', () => {
    spyOn(component.sendAvDuration, 'emit');
    component.scrId = '29001';
    component.mediaPercent = 50;
    component.getCurrentTime({ target: { currentTime: 12, duration: 100 } });
    expect(component.currentTime).toBe(12);
    expect(component.sendAvDuration.emit).toHaveBeenCalled();
  });

  it('should pause and alert when a free user exceeds the preview limit', () => {
    component.scrId = '29002';
    component.mediaPercent = 10;
    component.loginResponse = { Subscriber: 0 };
    component.freeScreens = [1];
    component.getCurrentTime({ target: { currentTime: 20, duration: 100 } });
    expect(component.video.nativeElement.pause).toHaveBeenCalled();
    expect(component.enableAlert).toBeTrue();
  });

  it('should send guests to login from the alert', () => {
    component.guest = true;
    component.Subscriber = false;
    component.getAlertcloseEvent('ok');
    expect(localStorage.getItem('subscribepage')).toBe('T');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/onboarding/login']);
  });

  it('should send registered users to add-to-cart from the alert', () => {
    component.guest = false;
    component.Subscriber = false;
    component.getAlertcloseEvent('ok');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/onboarding/add-to-cart']);
  });

  it('should pause the video on destroy', () => {
    component.ngOnDestroy();
    expect(component.video.nativeElement.pause).toHaveBeenCalled();
  });
});
