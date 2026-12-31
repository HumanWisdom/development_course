import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TnPartnershipAppComponent } from './tn-partnership-app.component';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { NavigationService } from '../../../shared/services/navigation.service';

describe('TnPartnershipAppComponent', () => {
  let component: TnPartnershipAppComponent;
  let fixture: ComponentFixture<TnPartnershipAppComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLocation: jasmine.SpyObj<Location>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockShare: jasmine.SpyObj<NgNavigatorShareService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl'], { url: '/adults/partnership-app' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockShare = jasmine.createSpyObj('NgNavigatorShareService', ['share']);
    mockShare.share.and.returnValue(Promise.resolve());

    await TestBed.configureTestingModule({
      declarations: [TnPartnershipAppComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Location, useValue: mockLocation },
        { provide: NgNavigatorShareService, useValue: mockShare },
        { provide: NavigationService, useValue: mockNav },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TnPartnershipAppComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should read partner state on init', () => {
    localStorage.setItem('isPartner', '1');
    component.ngOnInit();
    expect(component.isPartner).toBeTrue();
  });

  it('should go back through location', () => {
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
  });

  it('should share the partnership page', () => {
    component.share();
    expect(mockShare.share).toHaveBeenCalled();
  });

  it('should toggle the faq and open the partnership page', () => {
    component.partnerFaqClick();
    expect(component.isPartnerFaq).toBeTrue();
    component.BecomeAPartner();
    component.scroll_to_Faq();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/partnership-webpage']);
  });
});
