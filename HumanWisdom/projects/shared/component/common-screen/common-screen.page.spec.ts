import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Location } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Platform } from '@angular/cdk/platform';
import { of } from 'rxjs';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { CommonScreenPage } from './common-screen.page';
import { CommonService } from '../../../shared/services/common.service';
import { SharedService } from '../../../shared/services/shared.service';
import { ProgramType } from '../../../shared/models/program-model';
import { NavigationService } from '../../../shared/services/navigation.service';

describe('CommonScreenPage', () => {
  let component: CommonScreenPage;
  let fixture: ComponentFixture<CommonScreenPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockService: jasmine.SpyObj<CommonService>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockShare: jasmine.SpyObj<NgNavigatorShareService>;

  beforeEach(async () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('Subscriber', '1');

    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/soundscapes', configurable: true });

    mockService = jasmine.createSpyObj('CommonService', ['getSoundsCapesList', 'clickSoundscapes']);
    mockService.getSoundsCapesList.and.returnValue(of([
      { Title: 'Rain', searchtags: 'rain', PreferenceIDs: '1', SoundscapeID: 2, MediaUrl: 'https://d1tenzemoxuh75.cloudfront.net/a.mp3', ProgIDs: '9' }
    ]));
    mockService.clickSoundscapes.and.returnValue(of({}));

    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockShare = jasmine.createSpyObj('NgNavigatorShareService', ['share']);
    mockShare.share.and.returnValue(Promise.resolve());

    spyOn(SharedService, 'getScreenConfiguration').and.returnValue({
      moduleName: 'Soundscapes',
      preferenceData: [{ id: '1', name: 'Calm', active: false }],
      tocImage: 'toc.webp',
      apiMethod: 'getSoundsCapesList',
      localStorageKey: 'soundData'
    } as any);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [CommonScreenPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: NgNavigatorShareService, useValue: mockShare },
        { provide: Platform, useValue: {} },
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: { back: () => {} } },
        { provide: CommonService, useValue: mockService },
        { provide: Meta, useValue: {} },
        { provide: Title, useValue: {} },
        { provide: NavigationService, useValue: mockNav }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CommonScreenPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => localStorage.clear());

  it('loads soundscape data', () => {
    expect(component.isAdults).toBeTrue();
    expect(component.isSubscriber).toBeTrue();
    expect(component.allData.length).toBe(1);
  });

  it('filters search and preferences', () => {
    component.searchShorts('rain');
    expect(component.filteredData.length).toBe(1);
    component.searchShorts('');
    expect(component.filteredData.length).toBe(1);
    component.getUserPref('1');
    expect(component.filteredData.length).toBe(1);
    component.getUserPref('all');
    expect(component.filteredData.length).toBe(1);
  });

  it('opens audio for subscribers and shows a modal otherwise', () => {
    component.isSubscriber = true;
    component.getClickEvent({
      SoundscapeID: 2,
      MediaUrl: 'https://d1tenzemoxuh75.cloudfront.net/a.mp3',
      Title: 'Rain Track'
    });
    expect(mockRouter.navigate).toHaveBeenCalled();

    component.isSubscriber = false;
    component.getClickEvent({ SoundscapeID: 2, MediaUrl: '/a.mp3', Title: 'Rain' });
    expect(component.showModal).toBeTrue();
    component.onModalClose('ok');
    expect(mockRouter.navigate).toHaveBeenCalled();
  });

  it('goes back and shares', () => {
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/explore');
    mockNav.navigateToBackLink.and.returnValue('/adults/today');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/today');
    component.share();
    expect(mockShare.share).toHaveBeenCalled();
  });
});
