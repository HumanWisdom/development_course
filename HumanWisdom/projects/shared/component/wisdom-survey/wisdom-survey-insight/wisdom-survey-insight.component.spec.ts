import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { of } from 'rxjs';
import { WisdomSurveyInsightComponent } from './wisdom-survey-insight.component';
import { OnboardingService } from '../../../services/onboarding.service';
import { NavigationService } from '../../../services/navigation.service';
import { SharedService } from '../../../services/shared.service';

describe('WisdomSurveyInsightComponent', () => {
  let component: WisdomSurveyInsightComponent;
  let fixture: ComponentFixture<WisdomSurveyInsightComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;

  beforeEach(async () => {
    localStorage.setItem('userId', '9');
    mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    const insights = [122, 123, 124, 125, 126, 127, 128, 129, 130, 131].map((id) => ({
      QuestionID: id, month: 3, year: '2026', Score: '4', wsDate: '2026-03-01'
    }));

    await TestBed.configureTestingModule({
      declarations: [WisdomSurveyInsightComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: jasmine.createSpyObj('Location', ['back']) },
        { provide: NavigationService, useValue: mockNav },
        {
          provide: OnboardingService,
          useValue: {
            wisdomSurveyinsightsummary: () => of([{ wsDate: '2026-03-01', Score: '4' }]),
            wisdomSurveyinsights: () => of(insights)
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WisdomSurveyInsightComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should map survey insight series and go back', () => {
    expect(component.multi[0].series.length).toBe(1);
    expect(component.anxiety.length).toBe(1);
    expect(component.Happiness.length).toBe(1);
    component.onSelect({});
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/wisdom-survey');
    mockNav.navigateToBackLink.and.returnValue('/adults/home');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/home');
  });
});
