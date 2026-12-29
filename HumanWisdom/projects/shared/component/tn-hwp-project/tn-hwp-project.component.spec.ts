import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TnHwpProjectComponent } from './tn-hwp-project.component';
import { OnboardingService } from '../../services/onboarding.service';

describe('TnHwpProjectComponent', () => {
  let component: TnHwpProjectComponent;
  let fixture: ComponentFixture<TnHwpProjectComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockOnboarding: jasmine.SpyObj<OnboardingService>;

  beforeEach(async () => {
    localStorage.setItem('RoleID', JSON.stringify(2));
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('Subscriber', '1');
    localStorage.setItem('name', 'Alex');
    localStorage.setItem('userId', JSON.stringify(9));
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['getuser']);
    mockOnboarding.getuser.and.returnValue(of([{ UserImagePath: 'folder\\avatar.png' }]));

    await TestBed.configureTestingModule({
      declarations: [TnHwpProjectComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockOnboarding }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TnHwpProjectComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should load the logged-in user and profile image', () => {
    expect(component.isloggedIn).toBeTrue();
    expect(component.subscriper).toBeTrue();
    expect(component.roleid).toBe(2);
    expect(component.url).toBe('avatar.png');
  });

  it('should refresh the stored name', () => {
    localStorage.setItem('name', 'Sam');
    component.getevent();
    expect(component.name).toBe('Sam');
  });

  it('should log out and send the user to login', () => {
    component.logout();
    expect(localStorage.getItem('isloggedin')).toBe('F');
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('should route to login, dashboard, and notifications', () => {
    component.loginroute();
    component.routedashboard();
    component.goToNotification();
    component.giftwisdom();
    expect(localStorage.getItem('giftwisdom')).toBe('T');
    expect(mockRouter.navigate).toHaveBeenCalledTimes(3);
  });
});
