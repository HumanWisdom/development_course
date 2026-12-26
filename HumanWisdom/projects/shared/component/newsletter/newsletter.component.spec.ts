import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ReactiveFormsModule, UntypedFormBuilder } from '@angular/forms';
import { Location } from '@angular/common';
import { of, throwError } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { NewsletterComponent } from './newsletter.component';
import { OnboardingService } from '../../services/onboarding.service';

describe('NewsletterComponent', () => {
  let component: NewsletterComponent;
  let fixture: ComponentFixture<NewsletterComponent>;
  let mockService: jasmine.SpyObj<OnboardingService>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    mockService = jasmine.createSpyObj('OnboardingService', ['signUpNewsLetter']);
    mockService.signUpNewsLetter.and.returnValue(of('Subscribed'));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    await TestBed.configureTestingModule({
      declarations: [NewsletterComponent],
      imports: [ReactiveFormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        UntypedFormBuilder,
        { provide: OnboardingService, useValue: mockService },
        { provide: Location, useValue: mockLocation }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(NewsletterComponent);
    component = fixture.componentInstance;
    component.ngOnInit();
  });

  it('should create the newsletter form', () => {
    expect(component.newsletterForm).toBeTruthy();
    expect(component.Name).toBeTruthy();
    expect(component.EmailID).toBeTruthy();
  });

  it('should show a success alert after signup', () => {
    component.newsletterForm.setValue({ Name: 'Alex', EmailID: 'alex@example.com' });
    component.submitNewsletter();
    expect(component.enableAlert).toBeTrue();
    expect(component.content).toBe('Subscribed');
  });

  it('should show an error alert when signup fails', fakeAsync(() => {
    mockService.signUpNewsLetter.and.returnValue(throwError({ error: { Message: 'Invalid' } }));
    component.submitNewsletter();
    expect(component.showWarning).toBeTrue();
    tick(5000);
    expect(component.enableAlert).toBeFalse();
  }));

  it('should go back from the page and from a success alert', () => {
    component.goBack();
    component.showWarning = false;
    component.getAlertcloseEvent('ok');
    expect(mockLocation.back).toHaveBeenCalledTimes(2);
  });
});
