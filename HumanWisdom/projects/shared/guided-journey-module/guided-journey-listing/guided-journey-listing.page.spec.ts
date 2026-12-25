import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { GuidedJourneyListingPage } from './guided-journey-listing.page';
import { CommonService } from '../../services/common.service';
import { NavigationService } from '../../services/navigation.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('GuidedJourneyListingPage', () => {
  let component: GuidedJourneyListingPage;
  let fixture: ComponentFixture<GuidedJourneyListingPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let mockNav: jasmine.SpyObj<NavigationService>;

  beforeEach(async () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('Subscriber', '1');
    localStorage.setItem('lastGuidedJourneyId', '7');

    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/guided-journeys', configurable: true });

    mockCommon = jasmine.createSpyObj('CommonService', ['GetGuidedJourneys', 'GetLastScreen_GuidedJourney']);
    mockCommon.GetGuidedJourneys.and.returnValue(of([
      { GuidedJourneyID: 7, Title: 'Calm (7 days)', Days: 7, ImageUrl: '/j.webp', isRead: '0', isFree: '1' }
    ]));
    mockCommon.GetLastScreen_GuidedJourney.and.returnValue(of([{ guidedJourneyID: 7, Days_No: '2' }]));

    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);

    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getUserId').and.returnValue(42);
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');
    spyOn(SharedService, 'setDataInLocalStorage');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [GuidedJourneyListingPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: { back: () => {} } },
        { provide: CommonService, useValue: mockCommon },
        { provide: ActivatedRoute, useValue: {} },
        { provide: NavigationService, useValue: mockNav }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(GuidedJourneyListingPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => localStorage.clear());

  it('loads journeys and resume data', fakeAsync(() => {
    expect(component.guidedJourneyList.length).toBe(1);
    expect(component.isSubscriber).toBeTrue();
    expect(component.resumeData.guidedJourneyID).toBe(7);
    tick(400);
  }));

  it('navigates into a journey and back', () => {
    component.navigateToInner({ id: 7 });
    expect(mockRouter.navigate).toHaveBeenCalled();
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/explore');
    mockNav.navigateToBackLink.and.returnValue('/adults/today');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/today');
  });

  it('resumes a journey and handles modal close', () => {
    component.resumeJourney();
    expect(mockRouter.navigate).toHaveBeenCalled();
    component.showModal = true;
    component.onModalClose('ok');
    expect(component.showModal).toBeFalse();
  });

  it('builds image URLs and handles list errors', () => {
    expect(component.getImgUrl('')).toContain('51.webp');
    expect(component.getImgUrl('https://x/a.webp')).toBe('https://x/a.webp');
    expect(component.getImgUrl('/a.webp')).toContain('cloudfront');
    expect(component.getImgUrl('a.webp')).toContain('cloudfront');
    mockCommon.GetGuidedJourneys.and.returnValue(throwError(() => new Error('fail')));
    component.getGuidedJourneyList();
    expect(component.isLoading).toBeFalse();
    mockCommon.GetLastScreen_GuidedJourney.and.returnValue(throwError(() => new Error('fail')));
    component.getResumeData();
    expect(component.resumeData).toBeNull();
  });
});
