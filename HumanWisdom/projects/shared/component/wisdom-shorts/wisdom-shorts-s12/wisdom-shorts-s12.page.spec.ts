import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { of } from 'rxjs';
import { WisdomShortsS12Page } from './wisdom-shorts-s12.page';
import { CommonService } from '../../../services/common.service';

describe('WisdomShortsS12Page', () => {
  let component: WisdomShortsS12Page;
  let fixture: ComponentFixture<WisdomShortsS12Page>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockService: jasmine.SpyObj<CommonService>;

  beforeEach(async () => {
    localStorage.setItem('mediaVideo', JSON.stringify('https://cdn.example.com/'));
    localStorage.setItem('wisdomvideo', 'clip.mp4');
    localStorage.setItem('wisdomvideoid', '12');
    localStorage.setItem('wisdomvideotitle', 'Clip');
    localStorage.setItem('saveUsername', 'true');
    localStorage.setItem('userId', '9');
    localStorage.setItem('bookmarkList', JSON.stringify([]));
    localStorage.setItem('video', '1');
    localStorage.setItem('moduleId', '3');
    sessionStorage.setItem('bookmarks12', '0');
    sessionStorage.setItem('bookmark12', '0');

    mockRouter = jasmine.createSpyObj('Router', ['navigate'], { url: '/adults/wisdom-shorts/s12' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockService = jasmine.createSpyObj('CommonService', ['createScreen', 'submitProgressAv']);
    mockService.createScreen.and.returnValue(of({}));
    mockService.submitProgressAv.and.returnValue(of({ GetBkMrkScr: [{ ScrNo: '12' }] }));

    await TestBed.configureTestingModule({
      declarations: [WisdomShortsS12Page],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: CommonService, useValue: mockService },
        { provide: Location, useValue: jasmine.createSpyObj('Location', ['back']) }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WisdomShortsS12Page);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('should create the screen and record progress', () => {
    component.ngOnInit();
    expect(mockService.createScreen).toHaveBeenCalled();
    component.receiveBookmark(true);
    expect(component.bookmark).toBe(1);
    component.receiveBookmark(false);
    expect(component.bookmark).toBe(0);
    component.receiveAvDuration(12);
    component.submitProgress();
    expect(mockService.submitProgressAv).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalled();
    component.prev();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/wisdom-shorts']);
  });
});
