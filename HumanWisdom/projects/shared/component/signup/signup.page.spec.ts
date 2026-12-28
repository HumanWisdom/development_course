import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, UntypedFormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { of, throwError } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SignupPage } from './signup.page';
import { OnboardingService } from '../../services/onboarding.service';

describe('SignupPage', () => {
  let component: SignupPage;
  let fixture: ComponentFixture<SignupPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockService: jasmine.SpyObj<OnboardingService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockService = jasmine.createSpyObj('OnboardingService', ['addUser', 'verifyCode']);
    mockService.addUser.and.returnValue(of(12));
    mockService.verifyCode.and.returnValue(of(1));

    await TestBed.configureTestingModule({
      declarations: [SignupPage],
      imports: [ReactiveFormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        UntypedFormBuilder,
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockService },
        { provide: Location, useValue: jasmine.createSpyObj('Location', ['back']) }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SignupPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should create with an empty registration form', () => {
    expect(component).toBeTruthy();
    expect(component.firstName).toBeTruthy();
    expect(component.lastName).toBeTruthy();
    expect(component.email).toBeTruthy();
  });

  it('should pad single-digit date parts', () => {
    expect(component.addZero(3)).toBe('03');
    expect(component.addZero(12)).toBe(12);
  });

  it('should flag mismatched passwords after the fields are dirty', () => {
    component.registrationForm.get('password').setValue('one');
    component.registrationForm.get('confirmPassword').setValue('two');
    component.registrationForm.get('password').markAsDirty();
    component.registrationForm.get('confirmPassword').markAsDirty();
    expect(component.PasswordValidator(component.registrationForm)).toEqual({ misMatch: true });
  });

  it('should reject a forbidden first name', () => {
    expect(component.forbiddenNameValidator({ value: 'admin' } as any)).toEqual({ forbiddenName: { value: 'admin' } });
    expect(component.forbiddenNameValidator({ value: 'Alex' } as any)).toBeNull();
  });

  it('should store the signed-up user when registration succeeds', () => {
    component.registrationForm.patchValue({
      firstName: 'Alex', lastName: 'Smith', email: 'alex@example.com', password: 'secret', confirmPassword: 'secret'
    });
    component.signup();
    expect(component.showMessage).toBeTrue();
    expect(component.signUser).toBe(12);
  });

  it('should show a warning when registration fails', () => {
    mockService.addUser.and.returnValue(throwError({ error: { Message: 'Email exists' } }));
    component.signup();
    expect(component.showWarning).toBeTrue();
    expect(component.message).toBe('Email exists');
  });

  it('should navigate to login after a valid verification code', () => {
    component.verificationCode = '1234';
    component.registrationForm.patchValue({ email: 'alex@example.com', password: 'secret' });
    component.verifyCode();
    expect(component.codeVerified).toBeTrue();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/onboarding/login']);
  });

  it('should store the forum agreement flag', () => {
    component.sharedForum(true);
    expect(component.agree).toBeTrue();
  });
});
