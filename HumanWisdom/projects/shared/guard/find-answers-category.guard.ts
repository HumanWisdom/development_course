import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';

/**
 * Keeps the "find-answers" categories ("how can i" and "why do i") strictly separated.
 *
 * A find-answers URL has the shape <section>/find-answers/<category>/<slug> where every
 * slug is prefixed with its category (how-can-i-a01, why-do-i-a04, ...-at variants).
 * If the category segment in the URL does not match the category the slug belongs to,
 * the guard redirects to the same slug under its correct category, e.g.
 * /teenagers/find-answers/how-can-i/why-do-i-a04 -> /teenagers/find-answers/why-do-i/why-do-i-a04
 */
@Injectable({
  providedIn: 'root'
})
export class FindAnswersCategoryGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    const url = state.url.split('?')[0];
    const marker = '/find-answers/';
    const markerIndex = url.indexOf(marker);
    if (markerIndex < 0) {
      return true;
    }

    const parts = url.slice(markerIndex + marker.length).split('/');
    const urlCategory = parts[0];
    const slug = parts[1];
    const slugCategory = slug ? FindAnswersCategoryGuard.categoryOfSlug(slug) : null;

    // No slug (category hub page) or an unknown slug prefix: nothing to validate.
    if (!slugCategory) {
      return true;
    }

    if (urlCategory === slugCategory) {
      return true;
    }

    // Category mismatch: redirect to the same slug under its own category.
    const correctUrl = url.slice(0, markerIndex + marker.length) + slugCategory + '/' + parts.slice(1).join('/');
    return this.router.parseUrl(correctUrl);
  }

  static categoryOfSlug(slug: string): string | null {
    if (slug.startsWith('how-can-i-')) {
      return 'how-can-i';
    }
    if (slug.startsWith('why-do-i-')) {
      return 'why-do-i';
    }
    return null;
  }
}
