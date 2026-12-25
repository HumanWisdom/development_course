import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError, BehaviorSubject } from 'rxjs';
import { GuidedJourneyEndPage } from './guided-journey-end.page';
import { CommonService } from '../../services/common.service';
import { NavigationService } from '../../services/navigation.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('GuidedJourneyEndPage', () => {
  let component: GuidedJourneyEndPage;
  let fixture: ComponentFixture<GuidedJourneyEndPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let queryParams$: BehaviorSubject<any>;

  beforeEach(async () => {
    localStorage.setItem('loginResponse', JSON.stringify({ UserId: 1 }));
    queryParams$ = new BehaviorSubject({ journeyId: '7', title: 'Calm', subtitle: 'Done' });

    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/guided-journeys/end', configurable: true });

    mockCommon = jasmine.createSpyObj('CommonService', [
      'GetGuidedJourneys', 'GetGuidedJourneyDays', 'GetMicrolearningList', 'clickGuidedJourneyDay'
    ]);
    mockCommon.GetGuidedJourneys.and.returnValue(of([
      { GuidedJourneyID: 7, Title: 'Calm Journey', Subtitle: 'Done' }
    ]));
    mockCommon.GetGuidedJourneyDays.and.returnValue(of([
      { Days_No: '1', Title: 'Day 1', Section: 'MODULE', imgPath: '/a.webp' },
      { Days_No: '100', Title: 'Explore (SESSION #1, Calm, 3 mins)', Section: 'EVENT', Timing: '0', imgPath: 'img.webp', Url: '/adults/explore', isFree: '1', GuidedJourneyDayID: 9 }
    ]));
    mockCommon.GetMicrolearningList.and.returnValue(of([
      { MicrolearningID: 1, Title: 'Micro', ImgPath: '/m.webp', Sessions: 2, Url: 'adults/micro' }
    ]));
    mockCommon.clickGuidedJourneyDay.and.returnValue(of({}));

    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getUserId').and.returnValue(42);
    spyOn(SharedService, 'isSubscriber').and.returnValue(true);
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');
    spyOn(SharedService, 'setDataInLocalStorage');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [GuidedJourneyEndPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: { back: () => {} } },
        { provide: CommonService, useValue: mockCommon },
        { provide: NavigationService, useValue: {} },
        { provide: ActivatedRoute, useValue: { queryParams: queryParams$.asObservable() } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(GuidedJourneyEndPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => localStorage.clear());

  it('loads end-screen data', () => {
    expect(component.journeyTitle).toBe('Calm Journey');
    expect(component.continueExploringList.length).toBe(1);
    expect(component.moduleList.length).toBe(1);
    expect(component.getDaysArray().length).toBe(component.totalDays);
    expect(component.isVisited(1)).toBeTrue();
  });

  it('parses titles and section helpers', () => {
    const parsed = component.parseTitle('Calm (SESSION #1, Breath, 3 mins)');
    expect(parsed.sessionLabel).toContain('Session');
    expect(component.parseTitle('Plain').mainTitle).toBe('Plain');
    expect(component.getSectionIcon('PODCAST')).toContain('audio_play');
    expect(component.getSectionIcon('')).toBeNull();
    expect(component.getSectionDisplayName('event')).toBe('IN-DEPTH CONVERSATIONS');
    expect(component.isSection8({ Section: 'MODULE SESSION', sessionLabel: 'A', sessionName: 'B' })).toBeTrue();
    expect(component.getImgUrl('')).toContain('51.webp');
    expect(component.getImgUrl('https://x/a.webp')).toBe('https://x/a.webp');
    expect(component.getImgUrl('/a.webp')).toContain('cloudfront');
    expect(component.getImgUrl('a.webp')).toContain('cloudfront');
  });

  it('navigates around the end screen', () => {
    component.survey();
    component.goToListing();
    component.goToHome();
    component.goBack();
    component.navigateToDay(0);
    component.navigateToDay(2);
    component.goToModule({ url: 'adults/micro' });
    component.navigateToPathway('adults/path');
    component.logEvent('e', '/u');
    expect(mockRouter.navigate).toHaveBeenCalled();
    expect(mockRouter.navigateByUrl).toHaveBeenCalled();
  });

  it('opens continue-exploring items', () => {
    component.isSubscriber = true;
    component.onExerciseClick({
      isFree: '1',
      Url: '/adults/explore',
      GuidedJourneyDayID: 9,
      Title: 'Explore'
    });
    expect(mockRouter.navigateByUrl).toHaveBeenCalled();

    component.isSubscriber = false;
    component.onExerciseClick({ isFree: '0', Url: '/x' });
    expect(component.showModal).toBeTrue();
    component.onModalClose('ok');
  });

  it('handles module list errors', () => {
    mockCommon.GetMicrolearningList.and.returnValue(throwError(() => new Error('fail')));
    component.getModuleList();
    expect(component.isLoading).toBeFalse();
  });
});
