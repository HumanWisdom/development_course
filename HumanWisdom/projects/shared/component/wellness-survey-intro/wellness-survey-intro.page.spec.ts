import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { WellnessSurveyIntroPage } from './wellness-survey-intro.page';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';
import { LogEventService } from '../../services/log-event.service';
import { NavigationService } from '../../services/navigation.service';
import { OnboardingService } from '../../services/onboarding.service';

describe('WellnessSurveyIntroPage', () => {
  let component: WellnessSurveyIntroPage;
  let fixture: ComponentFixture<WellnessSurveyIntroPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLocation: jasmine.SpyObj<Location>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockLog: jasmine.SpyObj<LogEventService>;
  let mockService: jasmine.SpyObj<OnboardingService>;

  beforeEach(async () => {
    localStorage.setItem('userId', JSON.stringify(9));
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);
    mockService = jasmine.createSpyObj('OnboardingService', ['clickModule']);
    mockService.clickModule.and.returnValue(of({
      ListOfQueOpts: [
        { Que: 'Mood', OptId: 1, OptStr: 'Low', Points: 1 },
        { Que: 'Mood', OptId: 2, OptStr: 'High', Points: 2 }
      ]
    }));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDataFromLocalStorage').and.returnValue(null);

    await TestBed.configureTestingModule({
      declarations: [WellnessSurveyIntroPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Location, useValue: mockLocation },
        { provide: Router, useValue: mockRouter },
        { provide: LogEventService, useValue: mockLog },
        { provide: NavigationService, useValue: mockNav },
        { provide: OnboardingService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WellnessSurveyIntroPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should load survey questions on init', () => {
    component.ngOnInit();
    expect(component.isAdults).toBeTrue();
    expect(component.userId).toBe(9);
    expect(mockService.clickModule).toHaveBeenCalledWith(50, 9);
    expect(localStorage.getItem('questionAns')).toContain('Mood');
    expect(component.loading).toBeFalse();
  });

  it('should stop loading when the survey request fails', () => {
    mockService.clickModule.and.returnValue(throwError(() => new Error('fail')));
    component.userId = 9;
    component.apiCall();
    expect(component.loading).toBeFalse();
  });

  it('should start the survey and log the teen event', () => {
    Object.defineProperty(window, 'history', {
      writable: true,
      configurable: true,
      value: { state: {} }
    });
    component.isAdults = false;
    component.startSurvey();
    expect(mockLog.logEvent).toHaveBeenCalledWith('teenager_click_startsurvey');
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('should go back through history, stored url, or location', () => {
    mockNav.navigateToBackLink.and.returnValue('/adults/home');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/home');

    mockNav.navigateToBackLink.and.returnValue(null);
    (SharedService.getDataFromLocalStorage as jasmine.Spy).and.returnValue('/adults/explore');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/explore');

    (SharedService.getDataFromLocalStorage as jasmine.Spy).and.returnValue(null);
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
  });
});
