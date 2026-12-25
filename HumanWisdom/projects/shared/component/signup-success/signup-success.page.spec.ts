import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SignupSuccessPage } from './signup-success.page';
import { OnboardingService } from '../../services/onboarding.service';
import { LogEventService } from '../../services/log-event.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('SignupSuccessPage', () => {
  let component: SignupSuccessPage;
  let fixture: ComponentFixture<SignupSuccessPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockOnboardingService: jasmine.SpyObj<OnboardingService>;
  let mockLogEventService: jasmine.SpyObj<LogEventService>;
  let queryParams: Record<string, string | null>;
  let mockProgramId: number;

  beforeEach(async () => {
    queryParams = {};
    mockProgramId = ProgramType.Adults;
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockOnboardingService = jasmine.createSpyObj('OnboardingService', ['checkFreeTrialUsed']);
    mockOnboardingService.checkFreeTrialUsed.and.returnValue(of(false));
    mockLogEventService = jasmine.createSpyObj('LogEventService', ['logNewEvent']);

    Object.defineProperty(SharedService, 'ProgramId', {
      get: () => mockProgramId,
      configurable: true
    });
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');

    await TestBed.configureTestingModule({
      imports: [SignupSuccessPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockOnboardingService },
        { provide: LogEventService, useValue: mockLogEventService },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              queryParamMap: {
                get: (key: string) => queryParams[key] ?? null
              }
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SignupSuccessPage);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load trial status from the query param', () => {
    queryParams['trialEnded'] = 'true';
    component.ngOnInit();
    expect(component.isFreeTrialUsed).toBeTrue();
    expect(component.isLoaded).toBeTrue();
    expect(component.trialEndDate).toBeTruthy();
  });

  it('should load trial status from the API', () => {
    mockOnboardingService.checkFreeTrialUsed.and.returnValue(of(true));
    component.ngOnInit();
    expect(component.isFreeTrialUsed).toBeTrue();
    expect(component.isLoaded).toBeTrue();
  });

  it('should treat API errors as an unused trial', () => {
    mockOnboardingService.checkFreeTrialUsed.and.returnValue(throwError(() => new Error('fail')));
    component.ngOnInit();
    expect(component.isFreeTrialUsed).toBeFalse();
    expect(component.isLoaded).toBeTrue();
  });

  it('should expose adult artwork URLs', () => {
    mockProgramId = ProgramType.Adults;
    expect(component.isAdults).toBeTrue();
    expect(component.artUrl).toContain('partset.svg');
    expect(component.trialEndedImgUrl).toContain('freetrialadu.webp');
    expect(component.trialIconUrl).toContain('calender.svg');
  });

  it('should navigate to subscription plans', () => {
    component.subscribeNow();
    expect(mockRouter.navigate).toHaveBeenCalled();
    component.viewPlans();
    expect(mockRouter.navigate).toHaveBeenCalledTimes(2);
  });

  it('should navigate to today when skipping', () => {
    component.notNow();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/today');
  });

  it('should send unsigned users to login from continue', () => {
    localStorage.setItem('isloggedin', 'F');
    component.continueToTopic();
    expect(mockLogEventService.logNewEvent).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/onboarding/login']);
  });

  it('should continue to topic selection when signed in', () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('signupLoginOk', 'T');
    component.continueToTopic();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/change-topic'], jasmine.any(Object));
  });
});
