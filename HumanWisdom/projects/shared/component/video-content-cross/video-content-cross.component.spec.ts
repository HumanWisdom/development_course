import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { VideoContentCrossComponent } from './video-content-cross.component';
import { NgxCaptureService } from 'ngx-capture';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';

describe('VideoContentCrossComponent', () => {
  let component: VideoContentCrossComponent;
  let fixture: ComponentFixture<VideoContentCrossComponent>;
  let mockService: jasmine.SpyObj<AdultsService>;

  beforeEach(async () => {
    localStorage.setItem('loginResponse', JSON.stringify({ Subscriber: 0 }));
    localStorage.setItem('freeScreens', JSON.stringify([1]));
    localStorage.setItem('pageaction', 'open');
    mockService = jasmine.createSpyObj('AdultsService', ['mediaPercent']);
    mockService.mediaPercent.and.returnValue(of([{ MediaPrcnt: 40 }]));
    const mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/breathing/s29001' });

    await TestBed.configureTestingModule({
      declarations: [VideoContentCrossComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: NgxCaptureService, useValue: {} },
        { provide: Router, useValue: mockRouter },
        { provide: AdultsService, useValue: mockService },
        { provide: ActivatedRoute, useValue: { queryParams: of({ t: '1' }) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(VideoContentCrossComponent);
    component = fixture.componentInstance;
    component.video = { nativeElement: { pause: jasmine.createSpy('pause') } };
  });

  afterEach(() => localStorage.clear());

  it('should load media percent on init', () => {
    component.ngOnInit();
    expect(component.scrId).toBe('s29001');
    expect(component.mediaPercent).toBe(40);
    expect(component.enablevideo).toBeTrue();
  });

  it('should emit the current time', () => {
    spyOn(component.sendAvDuration, 'emit');
    spyOn(window, 'alert');
    component.scrId = '29002';
    component.mediaPercent = 10;
    component.loginResponse = { Subscriber: 0 };
    component.freeScreens = [1];
    component.getCurrentTime({ target: { currentTime: 20, duration: 100 } });
    expect(component.sendAvDuration.emit).toHaveBeenCalled();
    expect(component.video.nativeElement.pause).toHaveBeenCalled();
  });

  it('should pause the video on destroy', () => {
    component.ngOnDestroy();
    expect(component.video.nativeElement.pause).toHaveBeenCalled();
  });
});
