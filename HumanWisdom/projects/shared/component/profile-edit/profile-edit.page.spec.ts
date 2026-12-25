import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { ProfileEditPage } from './profile-edit.page';
import { OnboardingService } from '../../../shared/services/onboarding.service';
import { CommonService } from '../../services/common.service';
import { LogEventService } from '../../services/log-event.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('ProfileEditPage', () => {
  let component: ProfileEditPage;
  let fixture: ComponentFixture<ProfileEditPage>;
  let mockOnboarding: jasmine.SpyObj<OnboardingService>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let mockLocation: jasmine.SpyObj<Location>;
  let mockLog: jasmine.SpyObj<LogEventService>;

  beforeEach(async () => {
    localStorage.setItem('userId', '5');
    localStorage.setItem('loginResponse', JSON.stringify({ Name: 'Alex Smith' }));

    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['getuser', 'updateUser', 'uploaderAvatar']);
    mockOnboarding.getuser.and.returnValue(of([{
      UserID: 5, RoleId: 1, Email: 'a@b.c', Age: '30', Country: 'India',
      ISD_Code: '91', Profession: 'Dev', PhoneNo: '123', Title: 'Mr.',
      UserImagePath: 'img/a.png'
    }]));
    mockOnboarding.updateUser.and.returnValue(of(true));
    mockOnboarding.uploaderAvatar.and.returnValue(of(true));
    (mockOnboarding as any).updateUserDetails = { next: jasmine.createSpy('next') };

    mockCommon = jasmine.createSpyObj('CommonService', ['GetCountry']);
    mockCommon.GetCountry.and.returnValue(of([
      { Country: 'India', ISD_Code: '91' },
      { Country: 'USA', ISD_Code: '1' }
    ]));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [ProfileEditPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: OnboardingService, useValue: mockOnboarding },
        { provide: Router, useValue: { navigate: () => Promise.resolve(true) } },
        { provide: CommonService, useValue: mockCommon },
        { provide: Location, useValue: mockLocation },
        { provide: LogEventService, useValue: mockLog }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileEditPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('loads country and user details', fakeAsync(() => {
    fixture.detectChanges();
    tick(1000);
    expect(component.email).toBe('a@b.c');
    expect(component.fullname).toBe('Alex Smith');
    expect(component.countryList.length).toBe(2);
  }));

  it('filters country autocomplete and selection', () => {
    component.countryList = [{ Country: 'India', ISD_Code: '91' }, { Country: 'USA', ISD_Code: '1' }];
    component.getAutoCompleteList('ind');
    expect(component.searchResult.length).toBe(1);
    component.getAutoCompleteList('');
    expect(component.searchResult.length).toBe(2);
    component.dataChanged('India');
    expect(component.isdcode).toBe('+91');
    component.country = '';
    component.onFocus();
    expect(component.searchResult.length).toBe(2);
    component.clearSearch();
    expect(component.country).toBe('');
  });

  it('updates the user profile', fakeAsync(() => {
    fixture.detectChanges();
    tick(1000);
    component.fullname = 'Alex Smith';
    component.object = { UserID: 5 };
    component.updateUser();
    expect(mockOnboarding.updateUser).toHaveBeenCalled();
    expect(component.enableAlert).toBeTrue();
    component.getAlertcloseEvent(true);
    expect(component.enableAlert).toBeFalse();
    component.closeprofileedit();
    expect(mockLocation.back).toHaveBeenCalled();
  }));

  it('handles native image events', fakeAsync(() => {
    component.myTextarea = { nativeElement: { focus: jasmine.createSpy('focus') } } as any;
    component.handleEvent(JSON.stringify({ base64String: 'abc' }));
    expect(component.isupload).toBeTrue();
    tick(500);
    component.clickEventForProfile();
    component.clickNativeElement();
    tick(500);
  }));
});
