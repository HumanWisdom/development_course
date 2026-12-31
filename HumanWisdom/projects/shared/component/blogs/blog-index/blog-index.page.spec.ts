import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { of } from 'rxjs';
import { BlogIndexPage } from './blog-index.page';
import { OnboardingService } from '../../../services/onboarding.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { SharedService } from '../../../services/shared.service';
import { ProgramType } from '../../../models/program-model';

describe('BlogIndexPage', () => {
  let component: BlogIndexPage;
  let fixture: ComponentFixture<BlogIndexPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockService: jasmine.SpyObj<OnboardingService>;

  beforeEach(async () => {
    localStorage.setItem('Subscriber', '1');
    localStorage.setItem('isloggedin', 'T');
    mockRouter = jasmine.createSpyObj('Router', ['navigate'], { url: '/adults/blogs' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockService = jasmine.createSpyObj('OnboardingService', ['getBlog', 'clickBlog']);
    mockService.getBlog.and.returnValue(of([
      { BlogID: 1, Title: 'Calm mind', searchtags: 'calm', ProgIDs: String(ProgramType.Adults) },
      { BlogID: 2, Title: 'Teen post', searchtags: 'teen', ProgIDs: String(ProgramType.Teenagers) }
    ]));
    mockService.clickBlog.and.returnValue(of({}));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [BlogIndexPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        Title,
        Meta,
        { provide: Router, useValue: mockRouter },
        { provide: OnboardingService, useValue: mockService },
        { provide: NgNavigatorShareService, useValue: { share: () => Promise.resolve() } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BlogIndexPage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should load, filter, search, and open blogs', () => {
    component.ngOnInit();
    expect(component.isSubscribed).toBeTrue();
    expect(component.blogList.length).toBe(1);
    component.searchTitle('calm');
    expect(component.filteredblogList.length).toBe(1);
    component.searchTitle('');
    expect(component.filteredblogList.length).toBe(1);
    component.viewblog(component.blogList[0]);
    expect(mockRouter.navigate).toHaveBeenCalled();
    expect(component.stripTags('<p>Hello</p>')).toBe('Hello');
    expect(component.timeSince('2020-01-01')).toContain('ago');
    component.share();
  });
});
