import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DashboardComponent } from './dashboard.component';
import { CommonService } from '../../services/common.service';
import { NavigationService } from '../../services/navigation.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLocation: jasmine.SpyObj<Location>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockCommon: jasmine.SpyObj<CommonService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockCommon = jasmine.createSpyObj('CommonService', ['GetIntroContents']);
    mockCommon.GetIntroContents.and.returnValue(of({
      introPara: 'Welcome',
      content: [
        { section_name: 'Start here', title: 'Guide' },
        { section_name: 'Skills', title: 'Breathing' }
      ]
    }));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');

    await TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: CommonService, useValue: mockCommon },
        { provide: NgNavigatorShareService, useValue: {} },
        { provide: NavigationService, useValue: mockNav },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => 'adult-dashboard' } } } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
  });

  it('should load intro content for the dashboard type', () => {
    expect(component.dashboardType).toBe('adult-dashboard');
    expect(component.introTitle).toBe('Welcome');
    expect(component.cardList.length).toBe(2);
    expect(component.metadata[0].data.length).toBe(1);
  });

  it('should explore a url and go back', () => {
    component.explore('/adults/breathing');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/breathing']);
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
  });

  it('should navigate to a stored back link', () => {
    mockNav.navigateToBackLink.and.returnValue('/adults/home');
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/home']);
  });

  it('should route to the program dashboard', () => {
    component.routeToDashboard();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/explore']);
  });
});
