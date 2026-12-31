import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { RelationshipProblemsAtPage } from './relationship-problems-at.page';
import { NavigationService } from '../../../services/navigation.service';
import { SharedService } from '../../../services/shared.service';
import { ProgramType } from '../../../models/program-model';

describe('RelationshipProblemsAtPage', () => {
  let component: RelationshipProblemsAtPage;
  let fixture: ComponentFixture<RelationshipProblemsAtPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [RelationshipProblemsAtPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: NavigationService, useValue: mockNav },
        { provide: Location, useValue: mockLocation }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RelationshipProblemsAtPage);
    component = fixture.componentInstance;
  });

  it('should toggle transcript mode and go back', () => {
    component.ngOnInit();
    expect(component.isAdults).toBeTrue();
    component.changeType();
    expect(component.isShowTranscript).toBeTrue();
    component.changeType();
    expect(component.isShowAudio).toBeTrue();
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalled();
    mockNav.navigateToBackLink.and.returnValue('/adults/search');
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/search']);
  });
});
