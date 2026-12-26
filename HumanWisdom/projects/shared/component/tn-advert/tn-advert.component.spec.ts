import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Platform } from '@angular/cdk/platform';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TnAdvertComponent } from './tn-advert.component';
import { LogEventService } from '../../services/log-event.service';

describe('TnAdvertComponent', () => {
  let component: TnAdvertComponent;
  let fixture: ComponentFixture<TnAdvertComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLog: jasmine.SpyObj<LogEventService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);
    await TestBed.configureTestingModule({
      declarations: [TnAdvertComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Platform, useValue: { isBrowser: true } },
        { provide: LogEventService, useValue: mockLog }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(TnAdvertComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should mark the user as logged in', () => {
    localStorage.setItem('isloggedin', 'T');
    component.ngOnInit();
    expect(component.isLoggedIn).toBeTrue();
    expect(component.login).toBe('Logout');
  });

  it('should send guests to login from the dashboard action', () => {
    component.isLoggedIn = false;
    component.routedashboard();
    expect(localStorage.getItem('fromlandingpage')).toBe('T');
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('should send logged-in users to the adult dashboard', () => {
    component.isLoggedIn = true;
    component.routedashboard();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/adult-dashboard']);
  });

  it('should open the advert page', () => {
    component.route_adverts_hwp();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/adverts-hwp']);
  });

  it('should ask for logout confirmation when already logged in', () => {
    component.login = 'Logout';
    component.Logevent();
    expect(component.enableAlert).toBeTrue();
    expect(component.enablecancel).toBeTrue();
  });

  it('should send guests to login from the login action', () => {
    component.login = 'Login';
    component.Logevent();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/onboarding/login']);
  });

  it('should complete logout after confirmation', () => {
    component.getAlertcloseEvent('ok');
    expect(mockLog.logEvent).toHaveBeenCalledWith('click_logout_Hamburger');
    expect(localStorage.getItem('isloggedin')).toBe('F');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/onboarding/login']);
  });

  it('should navigate to a provided url', () => {
    component.navigate('/adults/home');
    expect(mockRouter.navigate).toHaveBeenCalled();
  });
});
