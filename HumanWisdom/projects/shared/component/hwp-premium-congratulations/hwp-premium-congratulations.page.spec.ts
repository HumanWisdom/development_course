import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { of } from 'rxjs';
import { HwpPremiumCongratulationsPage } from './hwp-premium-congratulations.page';
import { OnboardingService } from '../../services/onboarding.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('HwpPremiumCongratulationsPage', () => {
  let component: HwpPremiumCongratulationsPage;
  let fixture: ComponentFixture<HwpPremiumCongratulationsPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLocation: jasmine.SpyObj<Location>;
  let mockOnboarding: any;

  beforeEach(async () => {
    localStorage.setItem('userId', '9');
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['getOrderId', 'callAddraction']);
    mockOnboarding.updateUserDetails = { next: jasmine.createSpy('next') };
    mockOnboarding.getOrderId.and.returnValue(of('order-1'));
    mockOnboarding.callAddraction.and.returnValue(of({}));
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [HwpPremiumCongratulationsPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: OnboardingService, useValue: mockOnboarding }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HwpPremiumCongratulationsPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should record an adtraction order and route onward', () => {
    localStorage.setItem('callAddtraction', 'Y');
    component.ngOnInit();
    expect(mockOnboarding.getOrderId).toHaveBeenCalled();
    component.JoinHumanWisdom();
    component.GoToIndex();
    component.goBack();
    localStorage.setItem('subscriberRedirectUrl', '/adults/breathing');
    component.NotNow();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/breathing');
    component.ProceedToDashboard();
    expect(mockRouter.navigate).toHaveBeenCalled();
  });
});
