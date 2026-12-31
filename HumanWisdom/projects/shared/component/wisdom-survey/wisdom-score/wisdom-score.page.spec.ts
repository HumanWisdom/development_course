import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { WisdomScorePage } from './wisdom-score.page';
import { TeenagersService } from '../../../../teenagers/src/app/teenagers/teenagers.service';
import { NavigationService } from '../../../services/navigation.service';
import { SharedService } from '../../../services/shared.service';
import { ProgramType } from '../../../models/program-model';

describe('WisdomScorePage', () => {
  let component: WisdomScorePage;
  let fixture: ComponentFixture<WisdomScorePage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  const originalHistory = window.history;

  beforeEach(async () => {
    localStorage.setItem('saveUsername', 'true');
    localStorage.setItem('userId', '9');
    localStorage.setItem('wisdomScore', '72');
    localStorage.setItem('Subscriber', '1');
    localStorage.setItem('loginResponse', JSON.stringify({ hwScore: 70, NoOfVisits: 8 }));
    localStorage.setItem('wisdomRecomm', JSON.stringify([
      { image_path: '/img.jpg', title: 'Calm', path: '/audio-meditation', isFree: '1', module: 'AUDIO' }
    ]));
    Object.defineProperty(window, 'history', {
      writable: true,
      configurable: true,
      value: { state: {} }
    });

    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl'], { url: '/adults/wisdom-survey/wisdom-score' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDataFromLocalStorage').and.returnValue('token');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [WisdomScorePage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: jasmine.createSpyObj('Location', ['back']) },
        { provide: TeenagersService, useValue: {} },
        { provide: NavigationService, useValue: mockNav }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WisdomScorePage);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
    Object.defineProperty(window, 'history', {
      writable: true,
      configurable: true,
      value: originalHistory
    });
  });

  it('should load score, recommendations, and subscriber state', () => {
    component.ngOnInit();
    expect(component.points).toBe('72');
    expect(component.isSubscriber).toBeTrue();
    expect(component.wisdomRecomm[0].cleanPath).toContain('/adults');
    expect(component.formatTitle(40)).toBe('40%');
    expect(component.parseint('8')).toBe(8);
    component.receiveBookmark(true);
    expect(component.bookmark).toBe(1);
    component.receiveBookmark(false);
    expect(component.bookmark).toBe(0);
  });

  it('should navigate recommendations, survey actions, and back', () => {
    component.ngOnInit();
    component.navigateToRecommendation(component.wisdomRecomm[0]);
    expect(mockRouter.navigateByUrl).toHaveBeenCalled();
    component.submitProgress();
    component.prev();
    component.routeToDashboard();
    component.goToSubscribe();
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/wisdom-survey');
    mockNav.navigateToBackLink.and.returnValue('/adults/home');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/home');
  });
});
