import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { PaymentPage } from './payment.page';
import { OnboardingService } from '../../services/onboarding.service';
import { AngularStripeService } from '@fireflysemantics/angular-stripe-service';
import { LogEventService } from '../../services/log-event.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('Onboarding PaymentPage', () => {
  let component: PaymentPage;
  let fixture: ComponentFixture<PaymentPage>;
  let mockOnboarding: jasmine.SpyObj<OnboardingService>;

  beforeEach(async () => {
    localStorage.setItem('userId', '9');
    localStorage.setItem('couponid', '3');
    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['stripe']);
    mockOnboarding.stripe.and.returnValue(of('pi_secret'));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [PaymentPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: OnboardingService, useValue: mockOnboarding },
        {
          provide: Router,
          useValue: {
            getCurrentNavigation: () => ({ extras: { state: { quan: '1', plan: 'Annual' } } }),
            navigate: jasmine.createSpy('navigate')
          }
        },
        { provide: AngularStripeService, useValue: {} },
        { provide: LogEventService, useValue: jasmine.createSpyObj('LogEventService', ['logEvent']) }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PaymentPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should request a stripe intent and close alerts', () => {
    expect(component.stripeId).toBe('pi_secret');
    expect(component.enable).toBeTrue();
    component.enableAlert = true;
    component.content = 'done';
    component.getAlertcloseEvent({});
    expect(component.enableAlert).toBeFalse();
    fixture.detectChanges();
    const errorEl = document.getElementById('card-element-errors') || (() => {
      const created = document.createElement('div');
      created.id = 'card-element-errors';
      document.body.appendChild(created);
      return created;
    })();
    component.displayError({ error: { message: 'bad card' } });
    expect(errorEl.textContent).toBe('bad card');
    component.displayError({});
    expect(errorEl.textContent).toBe('');
  });
});
