import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Platform } from '@angular/cdk/platform';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SessionEndComponent } from './session-end.component';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('SessionEndComponent', () => {
  let component: SessionEndComponent;
  let fixture: ComponentFixture<SessionEndComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockShare: jasmine.SpyObj<NgNavigatorShareService>;

  beforeEach(async () => {
    localStorage.setItem('shareToken', 'tok');
    mockRouter = jasmine.createSpyObj('Router', ['navigate'], { url: '/adults/breathing/s29000' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockShare = jasmine.createSpyObj('NgNavigatorShareService', ['share']);
    mockShare.share.and.returnValue(Promise.resolve());
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [SessionEndComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Platform, useValue: { isBrowser: true } },
        { provide: NgNavigatorShareService, useValue: mockShare }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SessionEndComponent);
    component = fixture.componentInstance;
    component.link = '/adults/breathing';
    component.toc = 'breathing';
  });

  afterEach(() => localStorage.clear());

  it('should mark the user as an adult on init', () => {
    component.ngOnInit();
    expect(component.isAdults).toBeTrue();
    expect(localStorage.getItem('progressbarvalue')).toBe('0');
  });

  it('should share the session url', () => {
    component.shareIndex();
    expect(component.shareUrl).toContain('breathing');
    expect(mockShare.share).toHaveBeenCalled();
  });

  it('should proceed, open journal, and open forum', () => {
    component.ngOnInit();
    component.proceed();
    component.routeJournal();
    component.routeForum();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/breathing']);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/journal']);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/forum']);
  });
});
