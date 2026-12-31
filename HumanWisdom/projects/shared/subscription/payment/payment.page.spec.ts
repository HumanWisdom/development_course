import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DatePipe, Location } from '@angular/common';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { PaymentPage } from './payment.page';
import { CommonService } from '../../services/common.service';
import { OnboardingService } from '../../services/onboarding.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';
import { Constant } from '../../services/constant';

describe('PaymentPage', () => {
  let component: PaymentPage;
  let fixture: ComponentFixture<PaymentPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    localStorage.setItem(Constant.HwpSubscriptionPlan, Constant.AnnualPlan);
    localStorage.setItem(Constant.ProgramModel, JSON.stringify({
      Monthly: 10, Annual: 60, CurSymbol: '$', ISOCode: 'USD'
    }));
    mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockCommon = jasmine.createSpyObj('CommonService', ['getGBPcuurency', 'updateSurveyData']);
    mockCommon.getGBPcuurency.and.returnValue(of('48.00'));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDataFromLocalStorage').and.callFake((key: string) => localStorage.getItem(key));
    spyOn(SharedService, 'getDataFromSessionStorage').and.returnValue('secret');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [PaymentPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        DatePipe,
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: CommonService, useValue: mockCommon },
        { provide: OnboardingService, useValue: { getCountry: () => of({ currency: 'USD' }) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PaymentPage);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('should load the annual amount and country', () => {
    component.ngOnInit();
    expect(component.GetAmount()).toBe(60);
    expect(component.getCurrCode()).toBe('USD');
    expect(component.getIsoCode()).toContain('USD');
    expect(component.numericValidator({ value: '12' })).toBeNull();
    expect(component.numericValidator({ value: 'ab' })).toEqual({ invalidNumeric: true });
    component.onSubmit();
  });

  it('should go back, and open terms and privacy', () => {
    component.back();
    expect(mockCommon.updateSurveyData).toHaveBeenCalledWith(2);
    component.terms();
    component.privacy();
    expect(mockRouter.navigateByUrl).toHaveBeenCalled();
  });
});
