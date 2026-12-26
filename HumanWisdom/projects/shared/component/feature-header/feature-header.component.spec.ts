import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FeatureHeaderComponent } from './feature-header.component';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { NavigationService } from '../../services/navigation.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('FeatureHeaderComponent', () => {
  let component: FeatureHeaderComponent;
  let fixture: ComponentFixture<FeatureHeaderComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLocation: jasmine.SpyObj<Location>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockShare: jasmine.SpyObj<NgNavigatorShareService>;

  beforeEach(async () => {
    localStorage.setItem('saveUsername', JSON.stringify(true));
    localStorage.setItem('token', JSON.stringify('tok'));
    localStorage.setItem('userId', JSON.stringify(9));
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl', 'getCurrentNavigation']);
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockRouter.getCurrentNavigation.and.returnValue(null);
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/journal' });
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockShare = jasmine.createSpyObj('NgNavigatorShareService', ['share']);
    mockShare.share.and.returnValue(Promise.resolve());
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });
    Object.defineProperty(SharedService, 'AdultsBaseUrl', { value: 'https://adults.example.com', configurable: true });
    Object.defineProperty(SharedService, 'TeenagerBaseUrl', { value: 'https://teen.example.com', configurable: true });

    await TestBed.configureTestingModule({
      declarations: [FeatureHeaderComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: AdultsService, useValue: {} },
        { provide: NgNavigatorShareService, useValue: mockShare },
        { provide: Location, useValue: mockLocation },
        { provide: NavigationService, useValue: mockNav },
        { provide: ActivatedRoute, useValue: {} }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureHeaderComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should load the adult user id on init', () => {
    component.ngOnInit();
    expect(component.userId).toBe(9);
    expect(component.isAdults).toBeTrue();
  });

  it('should share the current page', fakeAsync(() => {
    component.addToken();
    tick();
    expect(component.socialShare).toBeTrue();
    expect(mockShare.share).toHaveBeenCalled();
  }));

  it('should go back through location when there is no back link', () => {
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
  });

  it('should navigate to a stored back link', () => {
    mockNav.navigateToBackLink.and.returnValue('/adults/home');
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/home');
  });
});
