import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DatePipe, Location } from '@angular/common';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { ManageSubscriptionPage } from './manage-subscription.page';
import { OnboardingService } from '../../../services/onboarding.service';
import { NavigationService } from '../../../services/navigation.service';
import { SharedService } from '../../../services/shared.service';
import { ProgramType } from '../../../models/program-model';
import { Constant } from '../../../services/constant';

describe('ManageSubscriptionPage', () => {
  let component: ManageSubscriptionPage;
  let fixture: ComponentFixture<ManageSubscriptionPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    localStorage.setItem('userId', '9');
    localStorage.setItem(Constant.ManageSubscriptionData, JSON.stringify({ ActKey: 'key-1' }));
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDataFromLocalStorage').and.callFake((key: string) => localStorage.getItem(key));
    spyOn(SharedService, 'setDataInLocalStorage').and.callFake((key: string, value: any) => localStorage.setItem(key, value));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [ManageSubscriptionPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        DatePipe,
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: NavigationService, useValue: mockNav },
        {
          provide: OnboardingService,
          useValue: {
            getCountry: () => of({ in_eu: false, country_code_iso3: 'USA', country_name: 'United States' }),
            getPricing: () => of([{ ProgID: ProgramType.Adults, Annual: 60, ISOCode: 'USD' }]),
            getpaymentdetail: () => of([{ last4: '4242' }])
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ManageSubscriptionPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should load subscription details and cancel or go back', () => {
    component.ngOnInit();
    expect(component.manageSubscriptionData.ActKey).toBe('key-1');
    expect(component.paymentDetail.last4).toBe('4242');
    expect(component.formatToDecimal(5)).toBe('5.00');
    expect(component.formatDate('2026-01-02')).toContain('2026');
    component.cancelSubscription();
    expect(mockRouter.navigate).toHaveBeenCalled();
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
    mockNav.navigateToBackLink.and.returnValue('/adults/onboarding/myprogram');
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/onboarding/myprogram']);
  });
});
