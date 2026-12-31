import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { IndexPage } from './index.page';
import { LogEventService } from '../../../services/log-event.service';
import { NavigationService } from '../../../services/navigation.service';
import { SharedService } from '../../../services/shared.service';
import { ProgramType } from '../../../models/program-model';

describe('FeelBetterNow IndexPage', () => {
  let component: IndexPage;
  let fixture: ComponentFixture<IndexPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    localStorage.setItem('Subscriber', '1');
    localStorage.setItem('isloggedin', 'T');
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [IndexPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: LogEventService, useValue: jasmine.createSpyObj('LogEventService', ['logEvent']) },
        { provide: NavigationService, useValue: mockNav }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(IndexPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should initialize subscriber state and route onward', () => {
    component.ngOnInit();
    expect(component.isSubscriber).toBeTrue();
    component.routeToBlog();
    component.enableRoute('feel-better-now/stress');
    component.goBack();
    const click = jasmine.createSpy('click');
    component.enablepopup = { nativeElement: { click } } as any;
    component.getclcickevent('enablepopup');
    expect(click).toHaveBeenCalled();
    expect(mockLocation.back).toHaveBeenCalled();
  });
});
