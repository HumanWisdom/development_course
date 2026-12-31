import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { E01Page } from './e01.page';
import { CommonService } from '../../../services/common.service';
import { NavigationService } from '../../../services/navigation.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { SharedService } from '../../../services/shared.service';
import { ProgramType } from '../../../models/program-model';

describe('E01Page', () => {
  let component: E01Page;
  let fixture: ComponentFixture<E01Page>;
  let mockService: jasmine.SpyObj<CommonService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;

  beforeEach(async () => {
    mockService = jasmine.createSpyObj('CommonService', ['getEventbyId', 'registerevent']);
    mockService.getEventbyId.and.returnValue(of([{ EventDt: '2026-12-31', futureEvent: '1', ArtImgPath: 'art.jpg' }]));
    mockService.registerevent.and.returnValue(of('Registered'));
    mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl'], { url: '/adults/events/e01?eid=4' });
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [E01Page],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: CommonService, useValue: mockService },
        { provide: Router, useValue: mockRouter },
        { provide: NavigationService, useValue: mockNav },
        { provide: ActivatedRoute, useValue: { queryParams: of({ eid: 4 }) } },
        { provide: NgNavigatorShareService, useValue: { share: () => Promise.resolve() } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(E01Page);
    component = fixture.componentInstance;
  });

  it('should load the event and validate registration fields', () => {
    component.ngOnInit();
    expect(component.enableRegister).toBeTrue();
    expect(component.namevalidation()).toContain('Please enter name');
    component.name = 'Al';
    expect(component.namevalidation()).toContain('at least 3');
    component.name = 'Alex';
    expect(component.namevalidation()).toBe('');
    expect(component.emailvalidation()).toContain('Please enter email');
    component.email = 'bad';
    expect(component.emailvalidation()).toContain('valid email');
    component.email = 'alex@example.com';
    expect(component.emailvalidation()).toBe('');
    component.phoneno = '123';
    expect(component.checkValidPhoneNo()).toBeTrue();
    component.phoneno = '1234567';
    component.isdcode = '+44';
    expect(component.disabled()).toBeFalse();
  });

  it('should register, share, and go back', () => {
    component.name = 'Alex';
    component.email = 'alex@example.com';
    component.registerEvent();
    expect(component.enableAlert).toBeTrue();
    component.getAlertcloseEvent({});
    expect(component.enableAlert).toBeFalse();
    mockService.registerevent.and.returnValue(throwError('failed'));
    component.registerEvent();
    expect(component.content).toBe('failed');
    component.share();
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/explore');
    mockNav.navigateToBackLink.and.returnValue('/adults/events');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/events');
  });
});
