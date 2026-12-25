import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Platform } from '@angular/cdk/platform';
import { TocTopnavComponent } from './toc-topnav.component';
import { OnboardingService } from '../../services/onboarding.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('TocTopnavComponent', () => {
  let component: TocTopnavComponent;
  let fixture: ComponentFixture<TocTopnavComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockOnboarding: jasmine.SpyObj<OnboardingService>;

  beforeEach(async () => {
    localStorage.setItem('RoleID', JSON.stringify(1));
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('name', 'Alex');
    localStorage.setItem('userId', JSON.stringify(12));
    localStorage.setItem('Subscriber', '1');

    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['getuser']);
    mockOnboarding.getuser.and.returnValue(of([{ UserImagePath: '\\images\\user.png' }]));
    Object.defineProperty(SharedService, 'ProgramId', {
      get: () => ProgramType.Adults,
      configurable: true
    });

    await TestBed.configureTestingModule({
      declarations: [TocTopnavComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockOnboarding },
        { provide: Platform, useValue: {} }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TocTopnavComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create and mark the user as logged in', () => {
    expect(component).toBeTruthy();
    expect(component.isloggedIn).toBeTrue();
    expect(component.isAdults).toBeTrue();
    expect(component.name).toBe('Alex');
  });

  it('should load subscriber state and profile image', fakeAsync(() => {
    component.ngOnInit();
    tick(5000);
    expect(component.subscriber).toBeTrue();
    expect(component.url).toContain('images/user.png');
  }));

  it('should navigate to the program guide', () => {
    component.routeGuide();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/program-guide/s35001']);
  });

  it('should navigate to refer a friend', () => {
    component.handleReferFriendClick();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/refer-friend']);
  });

  it('should navigate to tree sisters', () => {
    component.handleTreeSisterClick();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/treesisters']);
  });

  it('should refresh the stored name', () => {
    localStorage.setItem('name', 'Sam');
    component.getevent();
    expect(component.name).toBe('Sam');
  });

  it('should log the user out', () => {
    component.logout();
    expect(localStorage.getItem('isloggedin')).toBe('F');
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('should route to login', () => {
    component.loginroute();
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('should mark gift wisdom', () => {
    component.giftwisdom();
    expect(localStorage.getItem('giftwisdom')).toBe('T');
  });

  it('should navigate to a provided url', () => {
    component.navigate('/adults/home');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/home'], jasmine.any(Object));
  });
});
