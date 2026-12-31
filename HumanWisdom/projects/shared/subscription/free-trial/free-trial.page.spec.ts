import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { FreeTrialPage } from './free-trial.page';
import { OnboardingService } from '../../services/onboarding.service';
import { LogEventService } from '../../services/log-event.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';
import { Constant } from '../../services/constant';

describe('FreeTrialPage', () => {
  let component: FreeTrialPage;
  let fixture: ComponentFixture<FreeTrialPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockOnboarding: any;

  beforeEach(async () => {
    localStorage.setItem('userId', '9');
    localStorage.setItem(Constant.HwpSubscriptionPlan, Constant.AnnualPlan);
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['getOrderId', 'callAddraction']);
    mockOnboarding.updateUserDetails = { next: jasmine.createSpy('next') };
    mockOnboarding.getOrderId.and.returnValue(of('order-1'));
    mockOnboarding.callAddraction.and.returnValue(of({}));
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDataFromLocalStorage').and.callFake((key: string) => localStorage.getItem(key));
    spyOn(SharedService, 'setDataInLocalStorage');
    spyOn(SharedService, 'setDataInSessionStorage');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [FreeTrialPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockOnboarding },
        { provide: LogEventService, useValue: jasmine.createSpyObj('LogEventService', ['logNewEvent']) }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FreeTrialPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should initialize and route after a successful trial', () => {
    localStorage.setItem('callAddtraction', 'Y');
    component.ngOnInit();
    expect(component.selectedSubscription).toBe(Constant.AnnualPlan);
    expect(mockOnboarding.getOrderId).toHaveBeenCalled();
    component.routeToDashboard();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/today');
    localStorage.setItem('subscriberRedirectUrl', '/adults/breathing');
    component.routeToDashboard();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/breathing');
    component.manageSubscription();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/onboarding/myprogram');
    component.routeToPartnership();
    expect(mockRouter.navigate).toHaveBeenCalled();
  });
});
