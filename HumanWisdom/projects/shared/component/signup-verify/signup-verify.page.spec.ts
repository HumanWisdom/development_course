import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { SignupVerifyPage } from './signup-verify.page';
import { OnboardingService } from '../../services/onboarding.service';
import { CommonService } from '../../services/common.service';
import { SignupCredentialsService } from '../../services/signup-credentials.service';
import { LogEventService } from '../../services/log-event.service';
import { SharedService } from '../../services/shared.service';

describe('SignupVerifyPage', () => {
  let component: SignupVerifyPage;
  let fixture: ComponentFixture<SignupVerifyPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockService: jasmine.SpyObj<OnboardingService>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let credentials: SignupCredentialsService;
  let mockLog: jasmine.SpyObj<LogEventService>;

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    localStorage.setItem('signupEmail', 'new@example.com');

    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'getCurrentNavigation']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.getCurrentNavigation.and.returnValue({ extras: { state: { email: 'new@example.com' } } } as any);

    mockService = jasmine.createSpyObj('OnboardingService', [
      'verifyCode', 'resendCode', 'emailLogin', 'freeScreens', 'getuser'
    ]);
    mockService.verifyCode.and.returnValue(of('1'));
    mockService.resendCode.and.returnValue(of('1'));
    mockService.emailLogin.and.returnValue(of({
      UserId: 9,
      Name: 'New User',
      Email: 'new@example.com',
      Subscriber: 0,
      NoOfVisits: 1
    }));
    mockService.freeScreens.and.returnValue(of([]));
    mockService.getuser.and.returnValue(of([{ UserID: 9 }]));

    mockCommon = jasmine.createSpyObj('CommonService', ['loginadult']);
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);
    credentials = new SignupCredentialsService();
    credentials.set('new@example.com', 'secret');

    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'syncUserDisplayName');

    await TestBed.configureTestingModule({
      imports: [SignupVerifyPage],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockService },
        { provide: CommonService, useValue: mockCommon },
        { provide: SignupCredentialsService, useValue: credentials },
        { provide: LogEventService, useValue: mockLog }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SignupVerifyPage);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    component.ngOnDestroy();
    localStorage.clear();
    sessionStorage.clear();
  });

  it('loads the email from navigation state', () => {
    expect(component.email).toBe('new@example.com');
    expect(component.isAdults).toBeTrue();
    expect(component.timerLabel).toContain('00:');
  });

  it('starts the resend timer on init', fakeAsync(() => {
    component.ngOnInit();
    expect(component.resendTimer).toBe(30);
    tick(1000);
    expect(component.resendTimer).toBe(29);
    component.ngOnDestroy();
  }));

  it('redirects logged-in users with no email', () => {
    component.email = '';
    localStorage.setItem('isloggedin', 'T');
    component.ngOnInit();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/today']);
  });

  it('goes back when there is no email and the user is not logged in', () => {
    component.email = '';
    localStorage.setItem('isloggedin', 'F');
    component.ngOnInit();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/onboarding/login']);
  });

  it('fills digits from input and paste', () => {
    const input = document.createElement('input');
    input.value = '12a';
    component.onDigitInput({ target: input } as any, 0);
    expect(component.digits[0]).toBe('1');
    expect(component.digits[1]).toBe('2');

    component.onPaste({
      preventDefault: () => {},
      clipboardData: { getData: () => '654321' }
    } as any);
    expect(component.code).toBe('654321');
  });

  it('handles backspace and arrow keys', () => {
    component.digits = ['1', '', '', '', '', ''];
    const event = { key: 'Backspace', preventDefault: jasmine.createSpy('preventDefault') } as any;
    component.onKeyDown(event, 1);
    expect(component.digits[0]).toBe('');

    component.onKeyDown({ key: 'ArrowLeft', preventDefault: () => {} } as any, 2);
    component.onKeyDown({ key: 'ArrowRight', preventDefault: () => {} } as any, 2);
    component.digits = ['1', '2', '3', '4', '5', '6'];
    component.onKeyDown({ key: 'Enter', preventDefault: () => {} } as any, 5);
    expect(mockService.verifyCode).toHaveBeenCalled();
  });

  it('requires a 6-digit code before verifying', () => {
    component.digits = ['1', '2', '', '', '', ''];
    component.verifyCode();
    expect(component.errorMessage).toContain('6-digit');
  });

  it('verifies a valid code and logs the user in', fakeAsync(() => {
    component.digits = ['1', '2', '3', '4', '5', '6'];
    component.verifyCode();
    tick();
    expect(mockService.verifyCode).toHaveBeenCalled();
    expect(mockCommon.loginadult).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/onboarding/all-set']);
  }));

  it('shows an invalid-code message', () => {
    mockService.verifyCode.and.returnValue(of('Wrong Verification Code'));
    component.digits = ['1', '2', '3', '4', '5', '6'];
    component.verifyCode();
    expect(component.codeError).toBeTrue();
    expect(component.errorMessage).toContain('Invalid code');
  });

  it('shows an API error message', () => {
    mockService.verifyCode.and.returnValue(throwError(() => ({ error: 'Wrong code' })));
    component.digits = ['1', '2', '3', '4', '5', '6'];
    component.verifyCode();
    expect(component.errorMessage).toContain('Invalid code');
  });

  it('resends a code when the timer allows it', fakeAsync(() => {
    component.resendTimer = 0;
    component.resendCode();
    expect(mockService.resendCode).toHaveBeenCalledWith('new@example.com');
    expect(component.infoMessage).toContain('resent');
    tick(30000);
    component.ngOnDestroy();
  }));

  it('does not resend while the timer is running', () => {
    component.resendTimer = 10;
    component.resendCode();
    expect(mockService.resendCode).not.toHaveBeenCalled();
  });
});
