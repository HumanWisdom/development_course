import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { Platform } from '@angular/cdk/platform';
import { of } from 'rxjs';
import { ProfilePage } from './profile.page';
import { ForumService } from '../forum.service';
import { OnboardingService } from '../../services/onboarding.service';
import { NavigationService } from '../../services/navigation.service';
import { ModalService } from '../../services/modal.service';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { SharedService } from '../../services/shared.service';

describe('Forum ProfilePage', () => {
  let component: ProfilePage;
  let fixture: ComponentFixture<ProfilePage>;
  let mockForum: jasmine.SpyObj<ForumService>;
  let mockOnboarding: jasmine.SpyObj<OnboardingService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockLocation: jasmine.SpyObj<Location>;
  let mockShare: jasmine.SpyObj<NgNavigatorShareService>;
  let mockModal: jasmine.SpyObj<ModalService>;

  beforeEach(async () => {
    localStorage.setItem('isloggedin', 'T');
    localStorage.setItem('name', 'Pat');
    mockForum = jasmine.createSpyObj('ForumService', [
      'getposts', 'FormatForumPostData', 'deletePost', 'reportPost', 'submitPost', 'followPost', 'likePost'
    ]);
    mockForum.getposts.and.returnValue(of([{ ParentPOstID: '0', UserName: 'Pat', PostID: 1, Followed: '0', Liked: '0' }]));
    mockForum.FormatForumPostData.and.returnValue([{ ParentPOstID: '0', UserName: 'Pat', PostID: 1, Followed: '0', Liked: '0' }]);
    mockForum.deletePost.and.returnValue(of(true));
    mockForum.reportPost.and.returnValue(of(true));
    mockForum.submitPost.and.returnValue(of(true));
    mockForum.followPost.and.returnValue(of('1'));
    mockForum.likePost.and.returnValue(of(2));
    (mockForum as any).postdataSource = { next: jasmine.createSpy('next') };
    mockOnboarding = jasmine.createSpyObj('OnboardingService', ['getuser']);
    mockOnboarding.getuser.and.returnValue(of([{ FName: 'Pat', LName: 'Lee', UserImagePath: 'a.jpg', Email: 'pat@example.com' }]));
    mockRouter = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl'], { url: '/forum/profile/9' });
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    mockShare = jasmine.createSpyObj('NgNavigatorShareService', ['share']);
    mockShare.share.and.returnValue(Promise.resolve());
    mockModal = jasmine.createSpyObj('ModalService', ['openModal', 'closeModal']);
    spyOn(SharedService, 'isAdultProgram').and.returnValue(true);
    spyOn(SharedService, 'setDataInLocalStorage');
    spyOn(SharedService, 'DisabledComment').and.returnValue(false);

    await TestBed.configureTestingModule({
      declarations: [ProfilePage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '9' } } } },
        { provide: ForumService, useValue: mockForum },
        { provide: OnboardingService, useValue: mockOnboarding },
        { provide: Router, useValue: mockRouter },
        { provide: NavigationService, useValue: mockNav },
        { provide: Location, useValue: mockLocation },
        { provide: Platform, useValue: {} },
        { provide: NgNavigatorShareService, useValue: mockShare },
        { provide: ModalService, useValue: mockModal }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfilePage);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should load profile posts and user details', fakeAsync(() => {
    component.ngOnInit();
    tick(100);
    expect(component.posts.length).toBe(1);
    expect(component.profileUsername).toBe('Pat');
    expect(component.getTagClass('Relationships')).toBe('tag-relationships');
    expect(component.getTagClass('')).toBe('');
    expect(component.getLocalPostDate('2024-01-01')).toEqual(jasmine.any(Date));
  }));

  it('should like, follow, report, and navigate posts', () => {
    component.isLoggedIn = true;
    component.posts = [{ PostID: 1, Followed: '0', Liked: '0', PostLikeCount: 0 }];
    component.like(component.posts[0], 0);
    component.follow(component.posts[0], 0);
    component.reportpost(component.posts[0], 'report');
    component.commentPost(component.posts[0]);
    component.DeletePost(component.posts[0]);
    component.postnavigate(component.posts[0]);
    component.actionType = 'report';
    component.postreport(component.posts[0], 'report');
    component.share();
    component.shareOnThread({ PostID: 1 });
    component.goBack();
    component.closePostedSuccessfullyModal();
    expect(mockForum.likePost).toHaveBeenCalled();
    expect(mockLocation.back).toHaveBeenCalled();
    expect(mockModal.closeModal).toHaveBeenCalled();
  });
});
