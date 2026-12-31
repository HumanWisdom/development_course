import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { DuplicateSubscriptionPaymentComponent } from './duplicate-subscription-payment.component';
import { OnboardingService } from '../../services/onboarding.service';
import { SharedService } from '../../services/shared.service';

describe('DuplicateSubscriptionPaymentComponent', () => {
  let component: DuplicateSubscriptionPaymentComponent;
  let fixture: ComponentFixture<DuplicateSubscriptionPaymentComponent>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    localStorage.setItem('totalAmount', '10');
    localStorage.setItem('userId', '9');
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    spyOn(SharedService, 'isAdultProgram').and.returnValue(true);

    await TestBed.configureTestingModule({
      declarations: [DuplicateSubscriptionPaymentComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: OnboardingService, useValue: {} },
        { provide: Router, useValue: jasmine.createSpyObj('Router', ['navigate']) },
        { provide: Location, useValue: mockLocation }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DuplicateSubscriptionPaymentComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should initialize amount and close alerts or go back', () => {
    expect(component.amount).toBe('10');
    expect(component.isAdults).toBeTrue();
    component.enableAlert = true;
    component.content = 'updated';
    component.getAlertcloseEvent({});
    expect(component.enableAlert).toBeFalse();
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
  });
});
