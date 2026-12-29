import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { of, Subject } from 'rxjs';
import { IndexFooterComponent } from './index-footer.component';
import { OnboardingService } from '../../services/onboarding.service';
import { LogEventService } from '../../services/log-event.service';
import { OwlStore } from '../../../shared/stores/owl.store';
import { CommonService } from '../../services/common.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('IndexFooterComponent', () => {
  let component: IndexFooterComponent;
  let fixture: ComponentFixture<IndexFooterComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLog: jasmine.SpyObj<LogEventService>;
  let userDetails$: Subject<any>;
  let tour$: Subject<boolean>;

  beforeEach(async () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('Subscriber', '1');
    localStorage.setItem('guest', 'F');
    userDetails$ = new Subject();
    tour$ = new Subject();

    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/explore', configurable: true });
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);

    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');
    spyOn(SharedService, 'getUrlfromFeatureName').and.callFake((name: string) => `/adults/${name}`);
    spyOn(SharedService, 'getUserId').and.returnValue(5);
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [IndexFooterComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        {
          provide: OnboardingService,
          useValue: {
            updateUserDetails: { next: () => {} },
            getUserDetails: userDetails$.asObservable(),
            getEnableTour: () => tour$.asObservable()
          }
        },
        { provide: LogEventService, useValue: mockLog },
        { provide: OwlStore, useValue: { reset: jasmine.createSpy('reset') } },
        { provide: CommonService, useValue: { isFooterOwlVisible$: of(true) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(IndexFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => localStorage.clear());

  it('initializes logged-in footer state', () => {
    expect(component.isloggedIn).toBeTrue();
    expect(component.search).toBeTrue();
    userDetails$.next([{ UserImagePath: 'img/a.png' }]);
    tour$.next(true);
    expect(component.disableClick).toBeTrue();
  });

  it('routes footer actions', () => {
    component.routeToday();
    component.routeExplore();
    component.routeDash();
    component.routeLearn();
    component.routeJournal();
    component.routeSearch();
    component.routeForum();
    component.profileclickevent();
    component.openChat();
    component.saveQuestionButton();
    component.resetOwlAnimation();
    expect(mockRouter.navigateByUrl).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('sends logged-out users to login from profile', () => {
    localStorage.setItem('isloggedin', 'F');
    component.profileclickevent();
    expect(mockLog.logEvent).toHaveBeenCalledWith('footer_login');
  });

  it('updates profile image on changes', () => {
    localStorage.setItem('userDetails', JSON.stringify({ UserImagePath: 'img\\a.png' }));
    component.ngOnChanges({} as any);
    expect(component.url).toContain('img/a.png');
  });
});
