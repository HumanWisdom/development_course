import { TestBed } from '@angular/core/testing';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { FindAnswersCategoryGuard } from './find-answers-category.guard';
describe('FindAnswersCategoryGuard', () => {
  let guard: FindAnswersCategoryGuard;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
  let mockRouterStateSnapshot: jasmine.SpyObj<RouterStateSnapshot>;
  beforeEach(() => {
    mockRouter = jasmine.createSpyObj('Router', ['parseUrl']);
    mockActivatedRouteSnapshot = {} as ActivatedRouteSnapshot;
    mockRouterStateSnapshot = jasmine.createSpyObj<RouterStateSnapshot>('RouterStateSnapshot', ['toString']);
    TestBed.configureTestingModule({
      providers: [
        FindAnswersCategoryGuard,
        { provide: Router, useValue: mockRouter }
      ]
    });
    guard = TestBed.inject(FindAnswersCategoryGuard);
  });
  const activate = (url: string) => {
    mockRouterStateSnapshot.url = url;
    return guard.canActivate(mockActivatedRouteSnapshot, mockRouterStateSnapshot);
  };
  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
  it('should allow matching category (teenagers, why-do-i)', () => {
    expect(activate('/teenagers/find-answers/why-do-i/why-do-i-a04')).toBe(true);
    expect(mockRouter.parseUrl).not.toHaveBeenCalled();
  });
  it('should allow matching category (teenagers, how-can-i, -at page)', () => {
    expect(activate('/teenagers/find-answers/how-can-i/how-can-i-a12-at')).toBe(true);
  });
  it('should allow matching category (adults, how-can-i)', () => {
    expect(activate('/adults/find-answers/how-can-i/how-can-i-a03')).toBe(true);
  });
  it('should allow the category hub page', () => {
    expect(activate('/teenagers/find-answers/why-do-i')).toBe(true);
    expect(activate('/adults/find-answers/how-can-i')).toBe(true);
    expect(mockRouter.parseUrl).not.toHaveBeenCalled();
  });
  it('should ignore urls outside find-answers', () => {
    expect(activate('/teenagers/today')).toBe(true);
    expect(mockRouter.parseUrl).not.toHaveBeenCalled();
  });
  it('should strip query params before parsing', () => {
    expect(activate('/teenagers/find-answers/why-do-i/why-do-i-a01?src=home')).toBe(true);
  });
  describe('category mismatch redirects', () => {
    const expectsRedirect = (requestedUrl: string, redirectedUrl: string) => {
      const urlTree = { toString: () => redirectedUrl } as any;
      mockRouter.parseUrl.and.returnValue(urlTree);
      const result = activate(requestedUrl);
      expect(mockRouter.parseUrl).toHaveBeenCalledWith(redirectedUrl);
      expect(result).toBe(urlTree);
    };
    it('teens: why-do-i slug under how-can-i redirects to why-do-i (user-reported URL)', () => {
      expectsRedirect(
        '/teenagers/find-answers/how-can-i/why-do-i-a04',
        '/teenagers/find-answers/why-do-i/why-do-i-a04'
      );
    });
    it('teens: how-can-i slug under why-do-i redirects to how-can-i', () => {
      expectsRedirect(
        '/teenagers/find-answers/why-do-i/how-can-i-a02',
        '/teenagers/find-answers/how-can-i/how-can-i-a02'
      );
    });
    it('teens: preserves the -at suffix on redirect', () => {
      expectsRedirect(
        '/teenagers/find-answers/how-can-i/why-do-i-a04-at',
        '/teenagers/find-answers/why-do-i/why-do-i-a04-at'
      );
    });
    it('adults: why-do-i slug under how-can-i redirects to why-do-i', () => {
      expectsRedirect(
        '/adults/find-answers/how-can-i/why-do-i-a11',
        '/adults/find-answers/why-do-i/why-do-i-a11'
      );
    });
    it('adults: how-can-i slug under why-do-i redirects to how-can-i', () => {
      expectsRedirect(
        '/adults/find-answers/why-do-i/how-can-i-a08',
        '/adults/find-answers/how-can-i/how-can-i-a08'
      );
    });
    it('adults: unknown :url segment is corrected to the slug category', () => {
      expectsRedirect(
        '/adults/find-answers/foo/how-can-i-a01',
        '/adults/find-answers/how-can-i/how-can-i-a01'
      );
    });
  });
  describe('categoryOfSlug', () => {
    it('should derive category from the slug prefix', () => {
      expect(FindAnswersCategoryGuard.categoryOfSlug('how-can-i-a01')).toBe('how-can-i');
      expect(FindAnswersCategoryGuard.categoryOfSlug('how-can-i-a15-at')).toBe('how-can-i');
      expect(FindAnswersCategoryGuard.categoryOfSlug('why-do-i-a04')).toBe('why-do-i');
      expect(FindAnswersCategoryGuard.categoryOfSlug('why-do-i-a14-at')).toBe('why-do-i');
    });
    it('should return null for non-categorised slugs', () => {
      expect(FindAnswersCategoryGuard.categoryOfSlug('index')).toBeNull();
      expect(FindAnswersCategoryGuard.categoryOfSlug('')).toBeNull();
      expect(FindAnswersCategoryGuard.categoryOfSlug('random-page')).toBeNull();
    });
  });
});
