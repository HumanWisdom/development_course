import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FtAdvertComponent } from './ft-advert.component';
import { OnboardingService } from '../../services/onboarding.service';

describe('FtAdvertComponent', () => {
  let component: FtAdvertComponent;
  let fixture: ComponentFixture<FtAdvertComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockService: OnboardingService;

  beforeEach(async () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('Subscriber', JSON.stringify(1));
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockService = { isActivationFlow: false, isAdvert_hwp: false } as OnboardingService;

    await TestBed.configureTestingModule({
      declarations: [FtAdvertComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FtAdvertComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should detect a logged-in subscriber', () => {
    expect(component.isLoggedIn).toBeTrue();
    expect(component.enablepopup).toBeTrue();
    expect(component.isSubscribe).toBeTrue();
  });

  it('should start the redeem flow', () => {
    component.RedeemCode();
    expect(mockService.isActivationFlow).toBeTrue();
    expect(mockService.isAdvert_hwp).toBeTrue();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/onboarding/add-to-cart']);
  });

  it('should navigate to a provided url', () => {
    component.navigate('/adults/home');
    expect(mockRouter.navigate).toHaveBeenCalled();
  });
});
