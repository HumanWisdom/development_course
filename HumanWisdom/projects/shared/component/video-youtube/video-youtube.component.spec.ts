import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { VideoYoutubeComponent } from './video-youtube.component';
import { NgxCaptureService } from 'ngx-capture';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';

describe('VideoYoutubeComponent', () => {
  let component: VideoYoutubeComponent;
  let fixture: ComponentFixture<VideoYoutubeComponent>;
  let mockService: jasmine.SpyObj<AdultsService>;

  beforeEach(async () => {
    localStorage.setItem('loginResponse', JSON.stringify({ Subscriber: 0 }));
    localStorage.setItem('freeScreens', JSON.stringify([1]));
    localStorage.setItem('pageaction', 'open');
    mockService = jasmine.createSpyObj('AdultsService', ['mediaPercent']);
    mockService.mediaPercent.and.returnValue(of([{ MediaPrcnt: 25 }]));
    const mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/breathing/s29001' });

    await TestBed.configureTestingModule({
      declarations: [VideoYoutubeComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: NgxCaptureService, useValue: {} },
        { provide: Router, useValue: mockRouter },
        { provide: AdultsService, useValue: mockService },
        { provide: ActivatedRoute, useValue: { queryParams: of({ t: '1' }) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(VideoYoutubeComponent);
    component = fixture.componentInstance;
    component.videoLink = 'https://www.youtube.com/embed/abc123';
    component.video = { nativeElement: { pause: jasmine.createSpy('pause') } };
  });

  afterEach(() => localStorage.clear());

  it('should load media percent and a safe iframe url', () => {
    component.ngOnInit();
    expect(component.scrId).toBe('s29001');
    expect(component.mediaPercent).toBe(25);
    expect(component.url).toBeTruthy();
  });

  it('should pause playback after the free limit', () => {
    spyOn(component.sendAvDuration, 'emit');
    spyOn(window, 'alert');
    component.scrId = '29002';
    component.mediaPercent = 10;
    component.getCurrentTime({ target: { currentTime: 30, duration: 100 } });
    expect(component.sendAvDuration.emit).toHaveBeenCalled();
    expect(component.video.nativeElement.pause).toHaveBeenCalled();
  });
});
