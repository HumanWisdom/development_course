import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MyDashboardComponent } from './my-dashboard.component';
import { CommonService } from '../../services/common.service';
import { NavigationService } from '../../services/navigation.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';
import { LogEventService } from '../../services/log-event.service';

describe('MyDashboardComponent', () => {
  let component: MyDashboardComponent;
  let fixture: ComponentFixture<MyDashboardComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let mockLog: jasmine.SpyObj<LogEventService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockCommon = jasmine.createSpyObj('CommonService', ['GetIntroContents']);
    mockCommon.GetIntroContents.and.returnValue(of({
      introPara: 'Today',
      content: [{ section_name: 'Community', title: 'Forum' }]
    }));
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');

    await TestBed.configureTestingModule({
      declarations: [MyDashboardComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: CommonService, useValue: mockCommon },
        { provide: NavigationService, useValue: mockNav },
        { provide: NgNavigatorShareService, useValue: {} },
        { provide: LogEventService, useValue: mockLog }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MyDashboardComponent);
    component = fixture.componentInstance;
  });

  it('should load adult dashboard cards', () => {
    expect(component.isAdults).toBeTrue();
    expect(component.introTitle).toBe('Today');
    expect(component.cardList.length).toBe(1);
    expect(component.metadata[2].data.length).toBe(1);
  });

  it('should go back to the dashboard when there is no history', () => {
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/explore');
  });

  it('should go back to a stored url', () => {
    mockNav.navigateToBackLink.and.returnValue('/adults/home');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/home');
  });

  it('should log and route to the dashboard', () => {
    component.routeToDashboard();
    expect(mockLog.logEvent).toHaveBeenCalledWith('click_Proceed_to_home');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/explore']);
  });
});
