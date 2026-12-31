import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { StartYourFreeTrialPage } from './start-your-free-trial.page';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';
import { LogEventService } from '../../services/log-event.service';
import { NavigationService } from '../../services/navigation.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('StartYourFreeTrialPage', () => {
  let component: StartYourFreeTrialPage;
  let fixture: ComponentFixture<StartYourFreeTrialPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLog: jasmine.SpyObj<LogEventService>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockShare: jasmine.SpyObj<NgNavigatorShareService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl'], { url: '/adults/subscription/start-your-free-trial' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockShare = jasmine.createSpyObj('NgNavigatorShareService', ['share']);
    mockShare.share.and.returnValue(Promise.resolve());
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');
    spyOn(SharedService, 'isIOSApp').and.returnValue(false);
    spyOn(SharedService, 'isAndroid').and.returnValue(false);
    spyOn(SharedService, 'getDataFromLocalStorage').and.callFake((key: string) => localStorage.getItem(key));
    spyOn(SharedService, 'setDataInLocalStorage').and.callFake((key: string, value: any) => localStorage.setItem(key, value));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [StartYourFreeTrialPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: jasmine.createSpyObj('Location', ['back']) },
        { provide: AdultsService, useValue: { previousUrl: '' } },
        { provide: LogEventService, useValue: mockLog },
        { provide: NavigationService, useValue: mockNav },
        { provide: NgNavigatorShareService, useValue: mockShare }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StartYourFreeTrialPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should start the trial for a logged-in user', () => {
    localStorage.setItem('isloggedin', 'T');
    component.ngOnInit();
    component.tryFreeSubscribe();
    expect(mockRouter.navigate).toHaveBeenCalled();
    expect(component.isDashboardUrl('/adults/explore')).toBeFalse();
    expect(component.isDashboardUrl('/adults/home')).toBeTrue();
    expect(component.CheckIfUserIsLoggedIn()).toBeTrue();
  });

  it('should send a guest to login and handle back routes', () => {
    localStorage.removeItem('isloggedin');
    component.isAdults = true;
    component.tryFreeSubscribe();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/onboarding/login']);
    localStorage.setItem('ChatBotReturnUrl', '/adults/chat-bot');
    component.back();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/chat-bot');
    component.routeToDashboard();
    component.routeToTestimonial();
    component.readMore('1');
    component.giftwisdom();
    component.share();
    component.Logevent('/testimonials', '', 'click_testimonials');
    component.navigate('/adults/testimonials');
    expect(mockLog.logEvent).toHaveBeenCalled();
  });
});
