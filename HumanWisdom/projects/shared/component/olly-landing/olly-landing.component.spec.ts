import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { OllyLandingComponent } from './olly-landing.component';
import { SharedService } from '../../services/shared.service';
import { CommonService } from '../../services/common.service';
import { ProgramType } from '../../models/program-model';
import { OnboardingService } from '../../services/onboarding.service';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';
import { LogEventService } from '../../services/log-event.service';

describe('OllyLandingComponent', () => {
  let component: OllyLandingComponent;
  let fixture: ComponentFixture<OllyLandingComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCommon: jasmine.SpyObj<CommonService>;
  let mockLog: jasmine.SpyObj<LogEventService>;
  let mockOnboarding: jasmine.SpyObj<OnboardingService>;
  let mockAdults: jasmine.SpyObj<AdultsService>;

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'getCurrentNavigation']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.getCurrentNavigation.and.returnValue(null);
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/olly-landing', configurable: true });

    mockCommon = jasmine.createSpyObj('CommonService', [
      'hasShownOllyBubbleToday', 'markOllyBubbleShownToday', 'getUserpreference'
    ]);
    mockCommon.hasShownOllyBubbleToday.and.returnValue(false);
    mockCommon.getUserpreference.and.returnValue(of('4'));

    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);
    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['setDataRecievedState']);
    mockAdults = jasmine.createSpyObj('AdultsService', ['verifytoken']);

    spyOn(SharedService, 'FnName').and.returnValue('Alex');
    spyOn(SharedService, 'getUserName').and.returnValue('Alex');
    spyOn(SharedService, 'getDataFromLocalStorage').and.returnValue('Alex Smith');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [OllyLandingComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: { queryParams: of({}) } },
        { provide: OnboardingService, useValue: mockOnboarding },
        { provide: AdultsService, useValue: mockAdults },
        { provide: CommonService, useValue: mockCommon },
        { provide: LogEventService, useValue: mockLog }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(OllyLandingComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    component.ngOnDestroy();
    localStorage.clear();
    sessionStorage.clear();
  });

  it('initializes adults topics and username', () => {
    fixture.detectChanges();
    expect(component.isAdults).toBeTrue();
    expect(component.username).toBe('Alex');
    expect(component.topicsList.length).toBeGreaterThan(0);
  });

  it('loads a stored preference for logged-in users', () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('guest', 'F');
    localStorage.setItem('userPreference', '4');
    fixture.detectChanges();
    expect(component.selectedTopic?.fragment).toBe('happiness');
    expect(component.isExploreTopicVisible).toBeTrue();
  });

  it('starts chat from search and suggestions', () => {
    fixture.detectChanges();
    spyOn(component.startChat, 'emit');
    component.searchQuery = 'sleep';
    component.onSearch();
    component.onSuggestionClick('calm');
    expect(component.startChat.emit).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('toggles questions and topics', fakeAsync(() => {
    fixture.detectChanges();
    component.toggleQuestionsView(true);
    expect(component.showQuestionsView).toBeTrue();
    const fragment = component.topicsList[0].fragment;
    component.toggleTopic(fragment);
    expect(component.expandedTopics[fragment]).toBeTrue();
    component.toggleTopic(fragment);
    expect(component.expandedTopics[fragment]).toBeFalse();
    tick(400);
  }));

  it('opens and closes the why-olly popup', () => {
    fixture.detectChanges();
    component.openWhyOllyPopup();
    expect(document.getElementById('olly-global-overlay')).toBeTruthy();
    component.closeWhyOllyPopup();
  });

  it('plays the cloud sequence after the gif loads', fakeAsync(() => {
    fixture.detectChanges();
    spyOn(component.bubbleComplete, 'emit');
    component.onOllyGifLoad();
    tick(1000);
    expect(component.showCloudMessage).toBeTrue();
    tick(5000);
    tick(600);
    expect(component.bubbleComplete.emit).toHaveBeenCalled();
  }));

  it('navigates to the selected topic', () => {
    fixture.detectChanges();
    component.selectedTopic = { name: 'Happiness', displayName: 'Happiness', fragment: 'happiness' };
    component.onTopicLinkClick();
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('opens chat from the integrated owl', () => {
    component.isIntegrated = true;
    fixture.detectChanges();
    component.onTopOwlClick();
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('hides the topic tile for guests', () => {
    localStorage.setItem('isloggedin', 'F');
    fixture.detectChanges();
    expect(component.selectedTopic).toBeNull();
  });

  it('handles preference API errors', () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('guest', 'F');
    mockCommon.getUserpreference.and.returnValue(throwError(() => new Error('fail')));
    fixture.detectChanges();
    expect(component.selectedTopic).toBeNull();
  });
});
