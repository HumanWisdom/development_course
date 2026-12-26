import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Platform } from '@angular/cdk/platform';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SubscribeToPremiumBlockComponent } from './subscribe-to-premium-block.component';
import { OnboardingService } from '../../services/onboarding.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('SubscribeToPremiumBlockComponent', () => {
  let component: SubscribeToPremiumBlockComponent;
  let fixture: ComponentFixture<SubscribeToPremiumBlockComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockOnboarding: jasmine.SpyObj<OnboardingService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['getCountry', 'getPricing']);
    mockOnboarding.getCountry.and.returnValue(of({ in_eu: false, country_code_iso3: 'USA', country_name: 'United States' }));
    mockOnboarding.getPricing.and.returnValue(of([
      { ProgID: ProgramType.Adults, Annual: 120, ISOCode: 'USD' }
    ]));
    spyOn(SharedService, 'isSubscriber').and.returnValue(false);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [SubscribeToPremiumBlockComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockOnboarding },
        { provide: Platform, useValue: { IOS: false, SAFARI: false } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SubscribeToPremiumBlockComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should load country and pricing on init', fakeAsync(() => {
    localStorage.setItem('Subscriber', '1');
    component.ngOnInit();
    tick(2000);
    expect(component.countryCode).toBe('USA');
    expect(component.defaultCountry).toBe('United States');
    expect(component.dataloaded).toBeTrue();
    expect(component.isSubscriber).toBeTrue();
  }));

  it('should use EUR pricing inside the EU', () => {
    mockOnboarding.getCountry.and.returnValue(of({ in_eu: true, country_code_iso3: 'FRA', country_name: 'France' }));
    component.getCountry();
    expect(component.countryCode).toBe('EUR');
  });

  it('should navigate to the free trial when not on iOS', () => {
    component.isIos = false;
    component.SubscribeToPremium();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/subscription/start-your-free-trial']);
  });

  it('should format whole and decimal prices', () => {
    expect(component.formatToDecimal(10)).toBe('10.00');
    expect(component.formatToDecimal(10.5)).toBe('10.50');
  });
});
