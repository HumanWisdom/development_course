import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { CourseFooterComponent } from './course-footer.component';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';
import { ActivatedRoute } from '@angular/router';
import { SharedService } from '../../services/shared.service';
import { LogEventService } from '../../services/log-event.service';
import { NavigationService } from '../../services/navigation.service';
import { ProgramType } from '../../models/program-model';

describe('CourseFooterComponent', () => {
  let component: CourseFooterComponent;
  let fixture: ComponentFixture<CourseFooterComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLogEventService: jasmine.SpyObj<LogEventService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl', 'getCurrentNavigation']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockRouter.getCurrentNavigation.and.returnValue(null);
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/module/s1', configurable: true });
    mockLogEventService = jasmine.createSpyObj('LogEventService', ['logEvent']);

    spyOn(SharedService, 'isAdultProgram').and.returnValue(true);
    spyOn(SharedService, 'getDashboardUrls').and.returnValue('/adults/explore');
    Object.defineProperty(SharedService, 'ProgramId', {
      get: () => ProgramType.Adults,
      configurable: true
    });

    await TestBed.configureTestingModule({
      declarations: [CourseFooterComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: AdultsService, useValue: {} },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams: {} } } },
        { provide: SharedService, useValue: {} },
        { provide: LogEventService, useValue: mockLogEventService },
        { provide: NavigationService, useValue: {} }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CourseFooterComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set the program URL prefix on init', () => {
    component.ngOnInit();
    expect(component.progUrl).toBe('/adults/');
  });

  it('should emit next and previous events', () => {
    spyOn(component.nextEmitter, 'emit');
    spyOn(component.previousEmitter, 'emit');
    component.screenName = 's1';
    component.next();
    component.previous();
    expect(mockLogEventService.logEvent).toHaveBeenCalledWith('Click_Next', true, 's1');
    expect(mockLogEventService.logEvent).toHaveBeenCalledWith('Click_Previous', true, 's1');
    expect(component.nextEmitter.emit).toHaveBeenCalled();
    expect(component.previousEmitter.emit).toHaveBeenCalled();
  });

  it('should navigate to the dashboard when no previous route is stored', () => {
    localStorage.removeItem('NaviagtedFrom');
    component.routeDashboard();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/adults/explore');
  });

  it('should navigate back to the stored route', () => {
    localStorage.setItem('NaviagtedFrom', '/adults/home');
    component.routeDashboard();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/home']);
  });

  it('should route adults to the adult dashboard', () => {
    component.goToDash();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/adult-dashboard']);
  });

  it('should resolve program type names', () => {
    expect(component.getProgramTypeName(ProgramType.Adults)).toBe('Adults');
  });
});
