import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { Platform } from '@ionic/angular';
import { of, throwError } from 'rxjs';
import { ReferFriendPage } from './refer-friend.page';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('ReferFriendPage', () => {
  let component: ReferFriendPage;
  let fixture: ComponentFixture<ReferFriendPage>;
  let mockAdultsService: jasmine.SpyObj<AdultsService>;
  let mockLocation: jasmine.SpyObj<Location>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockProgramId: any;

  beforeEach(async () => {
    mockAdultsService = jasmine.createSpyObj('AdultsService', ['referfrd']);
    mockAdultsService.referfrd.and.returnValue(of(true));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/refer-friend', configurable: true });

    mockProgramId = ProgramType.Adults;
    Object.defineProperty(SharedService, 'ProgramId', {
      get: () => mockProgramId,
      configurable: true
    });

    await TestBed.configureTestingModule({
      declarations: [ReferFriendPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: AdultsService, useValue: mockAdultsService },
        { provide: Location, useValue: mockLocation },
        { provide: Platform, useValue: {} },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ReferFriendPage);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.isAdults).toBeTrue();
  });

  it('marks teenagers when the program is teenagers', () => {
    mockProgramId = ProgramType.Teenagers;
    component.checkProgramType();
    expect(component.isAdults).toBeFalse();
  });

  it('validates name and email', () => {
    expect(component.disabled()).toBeTrue();
    component.name = 'Al';
    component.email = 'bad';
    component.nameTouched = true;
    component.emailTouched = true;
    expect(component.namevalidation()).toContain('at least 3');
    expect(component.emailvalidation()).toContain('valid email');

    component.name = 'Alex';
    component.email = 'alex@example.com';
    expect(component.disabled()).toBeFalse();
    expect(component.namevalidation()).toBe('');
    expect(component.emailvalidation()).toBe('');
  });

  it('updates name and email from input events', () => {
    component.keyname({ value: 'Sam' });
    component.keyemail({ value: 'sam@example.com' });
    expect(component.name).toBe('Sam');
    expect(component.email).toBe('sam@example.com');
    component.keyname(null);
    component.keyemail(null);
    expect(component.name).toBe('');
    expect(component.email).toBe('');
  });

  it('copies the referral link with the clipboard API', fakeAsync(() => {
    const writeText = jasmine.createSpy('writeText').and.returnValue(Promise.resolve());
    spyOnProperty(navigator, 'clipboard', 'get').and.returnValue({ writeText } as any);
    component.copyAppLink();
    tick();
    expect(writeText).toHaveBeenCalledWith(component.referralLink);
    expect(component.linkCopied).toBeTrue();
    tick(3000);
    expect(component.linkCopied).toBeFalse();
  }));

  it('falls back when clipboard write fails', fakeAsync(() => {
    spyOnProperty(navigator, 'clipboard', 'get').and.returnValue({
      writeText: () => Promise.reject('denied')
    } as any);
    spyOn(document, 'execCommand').and.returnValue(true);
    component.copyAppLink();
    tick();
    expect(component.linkCopied).toBeTrue();
    tick(3000);
  }));

  it('shares through the Web Share API when available', () => {
    const share = jasmine.createSpy('share').and.returnValue(Promise.resolve());
    (navigator as any).share = share;
    component.shareViaWeb();
    expect(share).toHaveBeenCalled();
  });

  it('opens social share URLs', () => {
    const openSpy = spyOn(window, 'open');
    component.shareVia('facebook');
    component.shareVia('linkedin');
    component.shareVia('whatsapp');
    component.shareVia('twitter');
    component.sharewhatsapp();
    expect(openSpy).toHaveBeenCalled();
  });

  it('copies the link before opening Instagram', () => {
    spyOn(component, 'copyAppLink');
    const openSpy = spyOn(window, 'open');
    component.shareVia('instagram');
    expect(component.copyAppLink).toHaveBeenCalled();
    expect(openSpy).toHaveBeenCalled();
  });

  it('submits a referral when the form is valid', () => {
    localStorage.setItem('userId', '42');
    component.name = 'Alex';
    component.email = 'alex@example.com';
    component.submitrefer();
    expect(mockAdultsService.referfrd).toHaveBeenCalled();
    expect(component.enableAlert).toBeTrue();
    expect(component.content).toContain('Mail Sent');
  });

  it('shows an error when referral submit fails', () => {
    mockAdultsService.referfrd.and.returnValue(throwError(() => new Error('fail')));
    component.name = 'Alex';
    component.email = 'alex@example.com';
    component.submitrefer();
    expect(component.content).toContain('Failed to send');
  });

  it('does not submit an invalid form', () => {
    component.submitrefer();
    expect(mockAdultsService.referfrd).not.toHaveBeenCalled();
  });

  it('closes the alert and navigates back or to treesisters', () => {
    component.enableAlert = true;
    component.content = 'x';
    component.getAlertcloseEvent(true);
    expect(component.enableAlert).toBeFalse();
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
    component.handleTreeSisterClick();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/treesisters']);
  });
});
