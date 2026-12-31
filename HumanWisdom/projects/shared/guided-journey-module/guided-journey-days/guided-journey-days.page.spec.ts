import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { of, throwError, BehaviorSubject } from 'rxjs';
import { GuidedJourneyDaysPage } from './guided-journey-days.page';
import { CommonService } from '../../services/common.service';
import { NavigationService } from '../../services/navigation.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('GuidedJourneyDaysPage', () => {
  let component: GuidedJourneyDaysPage;
  let fixture: ComponentFixture<GuidedJourneyDaysPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let params$: BehaviorSubject<any>;
  let queryParams$: BehaviorSubject<any>;

  const days = [
    { Days_No: '1', Title: 'Breathing (SESSION #1, Calm, 5 mins)', Section: 'BREATHING EXERCISE', Timing: '5 mins', isFree: '1', Url: '/adults/breathing', GuidedJourneyDayID: 11, isRead: '1', imgPath: '/img/a.webp' },
    { Days_No: '1', Title: 'Stay present.- Author', Section: 'QUOTATION', isFree: '1', Url: '/adults/quote', GuidedJourneyDayID: 12, isRead: '0' },
    { Days_No: '2', Title: 'Journal', Section: 'GUIDED JOURNALING', QuestionCnt: 1, isFree: '0', GuidedJourneyDayID: 13, isRead: '0' },
    { Days_No: '100', Title: 'Explore', Section: 'MODULE', isFree: '1' }
  ];

  beforeEach(async () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('Subscriber', '1');
    params$ = new BehaviorSubject({ journeyId: '7' });
    queryParams$ = new BehaviorSubject({ day: '1', title: 'Calm', subtitle: 'Week 1' });

    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/guided-journeys/7', configurable: true });

    mockCommon = jasmine.createSpyObj('CommonService', [
      'GetGuidedJourneys', 'GetGuidedJourneyDays', 'clickGuidedJourneyDay', 'AddGuidedJourneyJournal'
    ]);
    mockCommon.GetGuidedJourneys.and.returnValue(of([
      { GuidedJourneyID: 7, Title: 'Calm Journey', Subtitle: '7 Days', Days: 2, ImageUrl: '/img/j.webp', Description: 'Desc (2 days)' }
    ]));
    mockCommon.GetGuidedJourneyDays.and.returnValue(of(days));
    mockCommon.clickGuidedJourneyDay.and.returnValue(of({}));

    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getUserId').and.returnValue(42);
    spyOn(SharedService, 'isSubscriber').and.returnValue(true);
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [GuidedJourneyDaysPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: { back: () => {} } },
        { provide: CommonService, useValue: mockCommon },
        { provide: NavigationService, useValue: {} },
        {
          provide: ActivatedRoute,
          useValue: { params: params$.asObservable(), queryParams: queryParams$.asObservable() }
        },
        {
          provide: DomSanitizer,
          useValue: {
            bypassSecurityTrustHtml: (v: string) => v,
            bypassSecurityTrustResourceUrl: (v: string) => v
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(GuidedJourneyDaysPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('loads journey details and day cards', () => {
    expect(component).toBeTruthy();
    expect(component.journeyId).toBe('7');
    expect(component.journeyTitle).toBe('Calm Journey');
    expect(component.allDaysData.length).toBe(3);
    expect(component.displayExercises.length).toBeGreaterThan(0);
  });

  it('parses titles, quotes, and card helpers', () => {
    const parsed = component.parseTitle('Calm (SESSION #2, Breath, 4 mins)');
    expect(parsed.mainTitle).toBe('Calm');
    expect(parsed.sessionLabel).toContain('Session');
    expect(component.parseTitle('Plain').mainTitle).toBe('Plain');

    const quote = component.parseQuoteTitle('Stay present.- Author');
    expect(quote.quoteAuthor).toBe('Author');
    expect(component.parseQuoteTitle('')).toEqual({ quoteText: '', quoteAuthor: '' });

    const quoteCard = { Section: 'QUOTATION', Title: 'Stay present.- Author', QuoteText: '', QuoteAuthor: '' };
    expect(component.getCardType(quoteCard)).toBe('quote');
    expect(component.getQuoteText(quoteCard)).toContain('Stay present');
    expect(component.getQuoteAuthor(quoteCard)).toBe('Author');
    expect(component.getCardType({ Section: 'TRY THIS TODAY' })).toBe('try_today');
    expect(component.getCardType({ Section: 'FOOD FOR THOUGHT' })).toBe('food_thought');
    expect(component.getType4Image({ Section: 'QUOTATION' })).toContain('adultquete');
    expect(component.getParagraphs('a\n\nb')).toEqual(['a', 'b']);
    expect(component.shouldShowTiming({ Timing: '5 mins', DisplaySubtitle: 'Calm' })).toBeTrue();
    expect(component.shouldShowTiming({ Timing: '0' })).toBeFalse();
    expect(component.isBreathingExercise({ Section: 'BREATHING EXERCISE' })).toBeTrue();
    expect(component.isSoundscape({ Section: 'SOUNDSCAPE' })).toBeTrue();
    expect(component.isGuidedJournaling({ Section: 'GUIDED JOURNALING', QuestionCnt: 1 })).toBeTrue();
    expect(component.isSection8({ Section: 'MODULE SESSION', sessionLabel: 'Session #1', sessionName: 'Calm' })).toBeTrue();
    expect(component.getExerciseClass('SHORT VIDEO')).toBe('video');
    expect(component.getSectionIcon({ Section: 'PODCAST' })).toContain('audio_play');
    expect(component.getDaysArray()).toEqual([1, 2]);
    expect(component.getImgUrl('')).toContain('51.webp');
    expect(component.getImgUrl('/x.webp')).toContain('cloudfront');
    expect(component.getImgUrl('https://cdn.example/a.webp,/b.webp')).toContain(',');
    expect(component.getTransform()).toContain('translateX');
    expect(component.cleanCardContent('Hello\nWorld')).toBeTruthy();
  });

  it('navigates between days and listing', fakeAsync(() => {
    component.navigateToDay(2);
    expect(component.currentDay).toBe(2);
    tick(400);
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalled();
    component.currentDay = 0;
    component.goBack();
    component.goToListing();
    component.navigateToEnd();
    expect(component.isVisited(0)).toBeTrue();
    expect(component.getExercisesForDay(1).length).toBe(2);
    tick(1000);
  }));

  it('opens free exercises and blocks unpaid ones', () => {
    component.isSubscriber = true;
    component.onExerciseClick(days[0]);
    expect(mockCommon.clickGuidedJourneyDay).toHaveBeenCalled();
    expect(mockRouter.navigateByUrl).toHaveBeenCalled();

    component.isSubscriber = false;
    component.onExerciseClick(days[2]);
    expect(component.showModal).toBeTrue();
    component.onModalClose('ok');
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('handles swipe tracking', () => {
    const target = document.createElement('div');
    component.handleTouchStart({ type: 'mousedown', target, clientX: 100, clientY: 10 });
    component.handleTouchMove({ type: 'mousemove', target, clientX: 20, clientY: 12, cancelable: true, preventDefault: () => {} });
    (component as any).containerWidth = 300;
    component.totalDays = 2;
    component.currentDay = 1;
    component.handleTouchEnd({ type: 'mouseup', cancelable: true, preventDefault: () => {} });
    expect(component.isDragging).toBeFalse();
  });

  it('resizes the journal textarea and closes alerts', () => {
    const textarea = document.createElement('textarea');
    Object.defineProperty(textarea, 'scrollHeight', { value: 60 });
    component.autoResize({ target: textarea });
    expect(textarea.style.height).toBeTruthy();
    component.getAlertcloseEvent();
    expect(component.enableAlert).toBeFalse();
    component.closeTranscript();
    expect(component.showTranscript).toBeFalse();
  });

  it('stops loading when day fetch fails', () => {
    mockCommon.GetGuidedJourneyDays.and.returnValue(throwError(() => new Error('fail')));
    component.getGuidedJourneyDays();
    expect(component.isLoading).toBeFalse();
  });

  it('parses quote and session titles', () => {
    expect(component.parseQuoteTitle('').quoteText).toBe('');
    expect(component.parseQuoteTitle('Stay present.- Author').quoteAuthor).toContain('Author');
    expect(component.parseQuoteTitle('Stay present. - Author').quoteAuthor).toContain('Author');
    expect(component.parseQuoteTitle('Stay present - Author').quoteAuthor).toContain('Author');
    expect(component.parseQuoteTitle('Stay present—Author').quoteAuthor).toContain('Author');
    expect(component.parseQuoteTitle('Stay present–Author').quoteAuthor).toContain('Author');
    expect(component.parseQuoteTitle('Stay present-Author').quoteAuthor).toContain('Author');
    expect(component.parseTitle('Breathing (SESSION #1, Calm, 5 mins)').sessionLabel).toContain('Session');
    expect(component.parseTitle('Calm (MEDITATION #2 • Sit • 4 mins)').sessionLabel).toContain('Meditation');
    expect(component.parseTitle('Breathe (Breathing exercise - 3 mins)').sessionLabel).toContain('BREATHING');
    expect(component.parseTitle('Plain title').mainTitle).toBe('Plain title');
  });

  it('tracks horizontal swipes and ignores form fields', () => {
    const input = document.createElement('input');
    component.handleTouchStart({ target: input, type: 'mousedown', clientX: 10, clientY: 10 });
    expect((component as any).touchTracking).toBeFalse();
    const card = document.createElement('div');
    component.handleTouchStart({ target: card, type: 'mousedown', clientX: 10, clientY: 10 });
    component.handleTouchMove({ target: card, type: 'mousemove', clientX: 40, clientY: 12 });
    component.handleTouchMove({ target: input, type: 'mousemove', clientX: 50, clientY: 12 });
    expect((component as any).touchTracking).toBeDefined();
  });
});
