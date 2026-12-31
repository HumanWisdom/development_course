import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChangeDetectorRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { Platform } from '@angular/cdk/platform';
import { of, Subject } from 'rxjs';
import { SubscriptionS09V02Page } from './subscription-s09-v02.page';
import { OnboardingService } from '../../services/onboarding.service';
import { NavigationService } from '../../services/navigation.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('SubscriptionS09V02Page', () => {
  let component: SubscriptionS09V02Page;
  let fixture: ComponentFixture<SubscriptionS09V02Page>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockService: any;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockLocation: jasmine.SpyObj<Location>;
  const future = new Date(Date.now() + 86400000).toISOString();
  const past = new Date(Date.now() - 86400000).toISOString();

  beforeEach(async () => {
    localStorage.setItem('userId', '5');
    mockRouter = jasmine.createSpyObj('Router', ['navigate'], { events: new Subject(), url: '/adults/onboarding/myprogram' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockService = jasmine.createSpyObj('OnboardingService', ['myprogram', 'autorenew', 'donotautorenew', 'sendinvite', 'ReviveSubscription']);
    mockService.updateUserDetails = { next: jasmine.createSpy('next') };
    mockService.myprogram.and.returnValue(of([
      { ExpDate: future, Active: 1, IOS: 0, ActKey: 'a', BoughtBy: 5, canceled: 0 },
      { ExpDate: past, Active: 0, IOS: 0 },
      { ExpDate: '1900-01-01', Active: 0 }
    ]));
    mockService.autorenew.and.returnValue(of(true));
    mockService.donotautorenew.and.returnValue(of(true));
    mockService.sendinvite.and.returnValue(of([{ Active: 1, IOS: 0 }]));
    mockService.ReviveSubscription.and.returnValue(of(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    spyOn(SharedService, 'isSubscriber').and.returnValue(true);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'setDataInLocalStorage');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [SubscriptionS09V02Page],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: OnboardingService, useValue: mockService },
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: Platform, useValue: { IOS: false } },
        { provide: NavigationService, useValue: mockNav },
        { provide: ChangeDetectorRef, useValue: { detectChanges: () => {} } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriptionS09V02Page);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('should load active, expired, and unstarted programs', () => {
    component.ngOnInit();
    expect(component.myprograms.length).toBe(1);
    expect(component.notmyprograms.length).toBe(1);
    expect(component.notStarted.length).toBe(1);
    expect(component.isActiveSubscription).toBeTrue();
  });

  it('should handle invite, gift, and subscription actions', () => {
    spyOn(window, 'alert');
    component.userId = 5;
    component.emailKeyup({ target: { value: 'pat@example.com' } });
    component.messageKeyup({ target: { value: 'Hello' } });
    component.myselfEvent({ checked: true });
    expect(component.startinvite).toBe('Start Program');
    component.submitAssignKey({ ActKey: 'a', Name: 'Pat' });
    expect(window.alert).toHaveBeenCalled();
    component.cancelAsign();
    expect(component.openAssign).toBeFalse();
    component.buyAgain({ ActKey: 'a' });
    component.RouteToManageSubscription({ BoughtBy: 5, canceled: 0, ExpDate: future, Active: 1 });
    component.ReviveSubscription({ ActKey: 'a' });
    expect(mockRouter.navigate).toHaveBeenCalled();
    expect(component.getGifteeDetails({ MySelf: '0', BoughtBy: 5, ConsumerEmail: '', ConsumedName: '' })).toContain('deleted');
    expect(component.getGifteeDetails({ MySelf: '1', ConsumedName: 'Sam', ConsumerEmail: 's@example.com' })).toBe('Sam');
    expect(component.getFontSize({ MySelf: '1', ConsumedName: 'Sam' })).toContain('15px');
    expect(component.donotautorenew({ ExpDate: future }, '', '', '')).toBeTrue();
  });

  it('should go back through history or location', () => {
    mockNav.navigateToBackLink.and.returnValue('/adults/today');
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/today']);
    mockNav.navigateToBackLink.and.returnValue(null);
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
    component.ngOnDestroy();
  });
});
