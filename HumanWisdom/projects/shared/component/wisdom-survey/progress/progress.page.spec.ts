import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { of } from 'rxjs';
import { ProgressPage } from './progress.page';
import { OnboardingService } from '../../../services/onboarding.service';
import { NavigationService } from '../../../services/navigation.service';
import { SharedService } from '../../../services/shared.service';
import { ProgramType } from '../../../models/program-model';

describe('ProgressPage', () => {
  let component: ProgressPage;
  let fixture: ComponentFixture<ProgressPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    localStorage.setItem('userId', '9');
    mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    const insights = [122, 123, 124, 125, 126, 127, 128, 129, 130, 131].map((id, index) => ({
      QuestionID: id,
      month: (index % 12) + 1,
      year: '2026',
      Score: '4'
    }));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });
    spyOn(SharedService, 'getDataFromLocalStorage').and.returnValue(null);

    await TestBed.configureTestingModule({
      declarations: [ProgressPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: NavigationService, useValue: mockNav },
        { provide: OnboardingService, useValue: { wisdomSurveyinsights: () => of(insights) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProgressPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should map survey insights into charts and tables', () => {
    expect(component.enableChart).toBeTrue();
    expect(component.tableData[0].enable).toBeTrue();
    expect(component.chartData[9].enable).toBeTrue();
  });

  it('should go back through history, stored url, or location', () => {
    mockNav.navigateToBackLink.and.returnValue('/adults/wisdom-survey');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/wisdom-survey');
    mockNav.navigateToBackLink.and.returnValue(null);
    (SharedService.getDataFromLocalStorage as jasmine.Spy).and.returnValue('/adults/home');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/home');
    (SharedService.getDataFromLocalStorage as jasmine.Spy).and.returnValue(null);
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
  });
});
