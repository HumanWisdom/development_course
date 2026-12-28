import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TryFreeAndSubscribePage } from './try-free-and-subscribe.page';
import { OnboardingService } from '../../services/onboarding.service';
import { LogEventService } from '../../services/log-event.service';
import { NavigationService } from '../../services/navigation.service';
import { CommonService } from '../../services/common.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';
import { Constant } from '../../services/constant';

describe('TryFreeAndSubscribePage', () => {
  let component: TryFreeAndSubscribePage;
  let fixture: ComponentFixture<TryFreeAndSubscribePage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockOnboarding: jasmine.SpyObj<OnboardingService>;
  let mockLog: jasmine.SpyObj<LogEventService>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('userId', '5');
    localStorage.setItem('Subscriber', '0');

    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/subscription/start-your-free-trial', configurable: true });

    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['checkTrial', 'getuser', 'getCountry', 'getPricing']);
    mockOnboarding.checkTrial.and.returnValue(of([{ IsTrial: 'No Trial' }]));
    mockOnboarding.getuser.and.returnValue(of([{ IsPartner: '0', PartnerOption: '', SubscriberType: '' }]));
    mockOnboarding.getCountry.and.returnValue(of({ in_eu: false, country_code_iso3: 'USA', country_name: 'United States' }));
    mockOnboarding.getPricing.and.returnValue(of([
      { ProgID: ProgramType.Adults, RateID: 1, Annual: 60, Monthly: 10, ISOCode: 'USD', CurSymbol: '$' }
    ]));
    (mockOnboarding as any).getUserDetails = { next: jasmine.createSpy('next') };

    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockCommon = jasmine.createSpyObj('CommonService', ['updateSurveyData']);
    mockLocation = jasmine.createSpyObj('Location', ['back']);

    spyOn(SharedService, 'isSubscriber').and.returnValue(false);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');
    spyOn(SharedService, 'formatToDecimal').and.returnValue('5.00');
    spyOn(SharedService, 'getDataFromLocalStorage').and.callFake((key: string) => localStorage.getItem(key));
    spyOn(SharedService, 'setDataInLocalStorage').and.callFake((key: string, value: any) => localStorage.setItem(key, value));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [TryFreeAndSubscribePage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockOnboarding },
        { provide: LogEventService, useValue: mockLog },
        { provide: NavigationService, useValue: mockNav },
        { provide: Location, useValue: mockLocation },
        { provide: CommonService, useValue: mockCommon }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TryFreeAndSubscribePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('initializes pricing for a logged-in user', () => {
    expect(component.isAdults).toBeTrue();
    expect(component.trialStatus).toBe('No Trial');
    expect(component.countryCode).toBe('USA');
    expect(component.selectedSubscription).toBeTruthy();
  });

  it('selects a plan and proceeds when logged in', () => {
    component.SelectSubscriptionType(Constant.AnnualPlan);
    expect(component.selectedSubscription).toBe(Constant.AnnualPlan);
    expect(mockRouter.navigateByUrl).toHaveBeenCalled();
  });

  it('sends redeem selections to the redeem page', () => {
    component.SelectSubscriptionType(Constant.Redeem);
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('formats prices and ISO codes', () => {
    expect(component.formatToDecimal(10)).toBe('10.00');
    expect(component.formatToDecimal(10.5)).toBe('10.50');
    component.pricingModel = { CurSymbol: '$', ISOCode: 'USD' };
    expect(component.getIsoCode()).toContain('USD');
    component.pricingModel = { CurSymbol: '£', ISOCode: 'GBP' };
    expect(component.getIsoCode()).toBe('');
  });

  it('routes dashboard, gift, terms, and back actions', () => {
    component.dashboard();
    component.buyGift();
    component.terms();
    component.routeToDashboard();
    component.routeToOllyLanding();
    component.back();
    expect(mockRouter.navigateByUrl).toHaveBeenCalled();
    expect(mockCommon.updateSurveyData).toHaveBeenCalledWith(2);
  });

  it('checks login state and checkout', () => {
    expect(component.CheckIfUserIsLoggedIn()).toBeTrue();
    component.selectedSubscription = Constant.AnnualPlan;
    component.pricingModel = { Annual: 60, Monthly: 10, RateID: 1 };
    component.checkout();
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('falls back when country lookup fails', () => {
    mockOnboarding.getCountry.and.returnValue(throwError(() => new Error('fail')));
    component.getCountry();
    expect(mockOnboarding.getPricing).toHaveBeenCalled();
  });
});
