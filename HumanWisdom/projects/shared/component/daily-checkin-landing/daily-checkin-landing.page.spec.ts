import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { DailyCheckInLandingPage } from './daily-checkin-landing.page';
import { CommonService } from '../../services/common.service';
import { NavigationService } from '../../../shared/services/navigation.service';
import { LogEventService } from '../../services/log-event.service';
import { SharedService } from '../../services/shared.service';

describe('DailyCheckInLandingPage', () => {
  let component: DailyCheckInLandingPage;
  let fixture: ComponentFixture<DailyCheckInLandingPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockLog: jasmine.SpyObj<LogEventService>;

  beforeEach(async () => {
    localStorage.setItem('name', 'Alex');
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('Subscriber', '1');

    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/daily-checkin', configurable: true });

    mockCommon = jasmine.createSpyObj('CommonService', [
      'getDailyCheckins', 'verifytoken', 'InsertDailyPracticeVisitLog', 'freeScreens'
    ]);
    mockCommon.getDailyCheckins.and.returnValue(of([{ Expression: 'Happy', RowId: 1 }]));
    mockCommon.verifytoken.and.returnValue(of({
      Email: 'a@b.c', Name: 'Alex Smith', UserId: 5, Subscriber: 1, NoOfVisits: 2, access_token: 't'
    }));
    mockCommon.InsertDailyPracticeVisitLog.and.returnValue(of({}));
    mockCommon.freeScreens.and.returnValue(of([{ FreeScrs: [{ ScrNo: '1' }] }]));

    mockNav = jasmine.createSpyObj('NavigationService', ['goBack']);
    mockNav.goBack.and.returnValue(null);
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);

    spyOn(SharedService, 'isAdultProgram').and.returnValue(true);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getUrlfromFeatureName').and.returnValue('/adults/daily-checkin-save');
    spyOn(SharedService, 'setDataInLocalStorage');
    spyOn(SharedService, 'getDataFromLocalStorage').and.returnValue(null);

    await TestBed.configureTestingModule({
      declarations: [DailyCheckInLandingPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: CommonService, useValue: mockCommon },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: { queryParams: of({}) } },
        { provide: NavigationService, useValue: mockNav },
        { provide: LogEventService, useValue: mockLog }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DailyCheckInLandingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('loads daily check-ins', () => {
    expect(component.dailyCheckInList.length).toBe(1);
    expect(component.isAdults).toBeTrue();
    expect(component.initializeDailyCheckinList().length).toBe(1);
  });

  it('opens a check-in row for a subscriber', () => {
    component.dailyCheckInRowClick({ Expression: 'Happy' });
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('logs a visit for logged-in unpaid users', () => {
    localStorage.setItem('Subscriber', '0');
    localStorage.setItem('NoOfDPVisits', '0');
    component.dailyCheckInRowClick({ Expression: 'Sad' });
    expect(mockCommon.InsertDailyPracticeVisitLog).toHaveBeenCalled();
  });

  it('navigates home, continue, blog, and back', () => {
    component.goToHome();
    component.continue();
    component.routetoBlog();
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalled();
    mockNav.goBack.and.returnValue('/adults/today');
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/today']);
  });

  it('stores login session data', () => {
    component.loginadult({
      UserId: 5,
      Email: 'a@b.c',
      Name: 'Alex Smith',
      Subscriber: 1,
      NoOfVisits: 2,
      access_token: 't'
    });
    expect(localStorage.getItem('isloggedin')).toBe('T');
    component.freescreens();
    expect(mockCommon.freeScreens).toHaveBeenCalled();
  });
});
