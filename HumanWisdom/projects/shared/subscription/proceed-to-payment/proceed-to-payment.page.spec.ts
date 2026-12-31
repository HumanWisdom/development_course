import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DatePipe, Location } from '@angular/common';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { ProceedToPaymentPage } from './proceed-to-payment.page';
import { LogEventService } from '../../services/log-event.service';
import { OnboardingService } from '../../services/onboarding.service';
import { CommonService } from '../../services/common.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';
import { Constant } from '../../services/constant';

describe('ProceedToPaymentPage', () => {
  let component: ProceedToPaymentPage;
  let fixture: ComponentFixture<ProceedToPaymentPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockOnboarding: any;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    localStorage.setItem(Constant.HwpSubscriptionPlan, Constant.MonthlyPlan);
    localStorage.setItem(Constant.ProgramModel, JSON.stringify({
      Monthly: 10, Annual: 60, CurSymbol: '$', ISOCode: 'USD', RateID: 1
    }));
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['createSetupIntent', 'couponValidation']);
    mockOnboarding.navigateToUpgradeToPremium = false;
    mockOnboarding.toastrService = { success: jasmine.createSpy('success'), error: jasmine.createSpy('error') };
    mockOnboarding.createSetupIntent.and.returnValue(of('secret'));
    mockOnboarding.couponValidation.and.returnValue(of([{ IsAnnual: '0', Discount: 2, CouponID: 8, Percentage: 20 }]));
    mockCommon = jasmine.createSpyObj('CommonService', ['updateSurveyData']);
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDataFromLocalStorage').and.callFake((key: string) => localStorage.getItem(key));
    spyOn(SharedService, 'setDataInLocalStorage').and.callFake((key: string, value: any) => localStorage.setItem(key, value));
    spyOn(SharedService, 'setDataInSessionStorage').and.callFake((key: string, value: any) => sessionStorage.setItem(key, value));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [ProceedToPaymentPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        DatePipe,
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: LogEventService, useValue: jasmine.createSpyObj('LogEventService', ['logEvent']) },
        { provide: OnboardingService, useValue: mockOnboarding },
        { provide: CommonService, useValue: mockCommon }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProceedToPaymentPage);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('should initialize the monthly plan and proceed', () => {
    component.ngOnInit();
    expect(component.selectedSubscription).toBe(Constant.MonthlyPlan);
    expect(component.getIsoCode()).toContain('USD');
    component.trialStatus = 'underway';
    component.proceedToPayment();
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('should apply and clear a coupon, then create a setup intent', fakeAsync(() => {
    component.ngOnInit();
    component.discountCode = 'SAVE';
    component.modalClick = { nativeElement: { click: jasmine.createSpy('click') } };
    component.couponValidation();
    expect(component.couponCodeApplied).toBeTrue();
    tick(3000);
    component.closeApplycoupon();
    expect(component.couponCodeApplied).toBeFalse();
    component.trialStatus = Constant.NoTrial;
    localStorage.setItem(Constant.PaymentIntentModel, JSON.stringify({ DiscountCode: '' }));
    component.SelectedPlanModel = { selectedPlan: Constant.MonthlyPlan };
    component.createSetupIntent();
    expect(mockOnboarding.createSetupIntent).toHaveBeenCalled();
    component.buyGift();
    component.back();
    expect(mockCommon.updateSurveyData).toHaveBeenCalledWith(2);
  }));
});
