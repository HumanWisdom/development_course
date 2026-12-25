import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError, BehaviorSubject } from 'rxjs';
import { GuidedJourneyIntroPage } from './guided-journey-intro.page';
import { CommonService } from '../../services/common.service';
import { NavigationService } from '../../services/navigation.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('GuidedJourneyIntroPage', () => {
  let component: GuidedJourneyIntroPage;
  let fixture: ComponentFixture<GuidedJourneyIntroPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let queryParams$: BehaviorSubject<any>;

  beforeEach(async () => {
    queryParams$ = new BehaviorSubject({ journeyId: '7' });
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockCommon = jasmine.createSpyObj('CommonService', ['GetGuidedJourneys', 'GetGuidedJourneyDays']);
    mockCommon.GetGuidedJourneys.and.returnValue(of([
      { GuidedJourneyID: 7, Title: 'Calm', Subtitle: '7 Days', Description: 'Desc', ImageUrl: '/j.webp', Days: 3 }
    ]));
    mockCommon.GetGuidedJourneyDays.and.returnValue(of([
      { Days_No: '1', isRead: '1' },
      { Days_No: '2', isRead: '0' }
    ]));
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getUserId').and.returnValue(42);
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [GuidedJourneyIntroPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: { back: () => {} } },
        { provide: CommonService, useValue: mockCommon },
        { provide: NavigationService, useValue: {} },
        { provide: ActivatedRoute, useValue: { queryParams: queryParams$.asObservable() } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(GuidedJourneyIntroPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('redirects query journey ids to the path route', () => {
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('loads journey details and days', () => {
    component.journeyId = '7';
    component.getJourneyDetails();
    component.getGuidedJourneyDays();
    expect(component.journeyDetails.title).toBe('Calm');
    expect(component.totalDays).toBe(3);
    expect(component.isVisited(0)).toBeTrue();
    expect(component.isVisited(1)).toBeTrue();
    expect(component.isVisited(2)).toBeFalse();
    expect(component.getDaysArray()).toEqual([1, 2, 3]);
  });

  it('handles swipe, begin, and navigation helpers', fakeAsync(() => {
    component.journeyId = '7';
    component.handleTouchStart({ type: 'mousedown', clientX: 120, clientY: 10 });
    component.handleTouchEnd({ type: 'mouseup', clientX: 20, clientY: 12 });
    tick(400);
    component.beginJourney();
    tick(400);
    component.navigateToDay(2);
    tick(400);
    component.navigateToDay(0);
    component.goBack();
    component.goToListing();
    expect(mockRouter.navigate).toHaveBeenCalled();
  }));

  it('builds image URLs and handles fetch errors', () => {
    expect(component.getImgUrl('')).toContain('51.webp');
    expect(component.getImgUrl('https://x/a.webp')).toBe('https://x/a.webp');
    expect(component.getImgUrl('/a.webp')).toContain('cloudfront');
    mockCommon.GetGuidedJourneys.and.returnValue(throwError(() => new Error('fail')));
    component.journeyId = '7';
    component.getJourneyDetails();
    expect(component.isLoading).toBeFalse();
  });
});
