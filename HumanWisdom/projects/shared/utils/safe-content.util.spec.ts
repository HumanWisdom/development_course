import { DomSanitizer } from '@angular/platform-browser';
import {
  escapeHtml,
  isAllowedIframeUrl,
  isAllowedMediaUrl,
  sanitizeHtml,
  sanitizeMediaUrl,
  sanitizePodbeanId,
  isSafeWindowUrl,
  openAuthPopup,
  openSafeWindow,
  trustAllowedResourceUrl,
  trustSanitizedHtml,
} from './safe-content.util';

describe('safe-content.util', () => {
  it('escapes HTML special characters', () => {
    expect(escapeHtml('<img src=x onerror=alert(1)>')).toBe('&lt;img src=x onerror=alert(1)&gt;');
  });

  it('strips scripts and event handlers from HTML', () => {
    const dirty = '<p onclick="alert(1)">Hello</p><script>alert(1)</script><img src="https://d1tenzemoxuh75.cloudfront.net/a.webp" onerror="alert(1)">';
    const clean = sanitizeHtml(dirty);
    expect(clean).toContain('<p>Hello</p>');
    expect(clean).not.toContain('script');
    expect(clean).not.toContain('onclick');
    expect(clean).not.toContain('onerror');
    expect(clean).toContain('https://d1tenzemoxuh75.cloudfront.net/a.webp');
  });

  it('keeps safe inline styles and data attributes used by blog placeholders', () => {
    const dirty = '<div data-blog-video-src="https://d1tenzemoxuh75.cloudfront.net/v.mp4" style="cursor:pointer">Watch</div>';
    const clean = sanitizeHtml(dirty);
    expect(clean).toContain('data-blog-video-src="https://d1tenzemoxuh75.cloudfront.net/v.mp4"');
    expect(clean).toContain('style="cursor:pointer"');
  });

  it('drops javascript URLs and untrusted iframes', () => {
    const dirty = '<a href="javascript:alert(1)">x</a><iframe src="https://evil.example/embed"></iframe><iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ"></iframe>';
    const clean = sanitizeHtml(dirty);
    expect(clean).not.toContain('javascript:');
    expect(clean).not.toContain('evil.example');
    expect(clean).toContain('https://www.youtube.com/embed/dQw4w9WgXcQ');
  });

  it('allows known media and iframe hosts only', () => {
    expect(isAllowedMediaUrl('https://d1tenzemoxuh75.cloudfront.net/wisdom_shorts/videos/a.mp4')).toBeTrue();
    expect(isAllowedMediaUrl('https://evil.example/a.mp4')).toBeFalse();
    expect(isAllowedIframeUrl('https://www.youtube.com/embed/dQw4w9WgXcQ')).toBeTrue();
    expect(isAllowedIframeUrl('https://evil.example/embed')).toBeFalse();
    expect(sanitizeMediaUrl('https://evil.example/a.mp4')).toBe('');
  });

  it('trusts only allowlisted resource URLs', () => {
    const sanitizer = {
      bypassSecurityTrustResourceUrl: (url: string) => url,
      bypassSecurityTrustHtml: (html: string) => html,
    } as unknown as DomSanitizer;

    expect(trustAllowedResourceUrl(sanitizer, 'https://www.youtube.com/embed/dQw4w9WgXcQ') as unknown as string)
      .toBe('https://www.youtube.com/embed/dQw4w9WgXcQ');
    expect(trustAllowedResourceUrl(sanitizer, 'https://evil.example/embed') as unknown as string)
      .toBe('about:blank');
    expect(trustSanitizedHtml(sanitizer, '<img src=x onerror=alert(1)>') as unknown as string)
      .not.toContain('onerror');
  });

  it('strips unsafe characters from Podbean ids', () => {
    expect(sanitizePodbeanId('abc123&from=evil')).toBe('abc123fromevil');
  });

  it('opens only https or relative URLs with noopener', () => {
    expect(isSafeWindowUrl('https://apps.apple.com/in/app/humanwisdom/id1588535567')).toBeTrue();
    expect(isSafeWindowUrl('/adults/cookies-policy')).toBeTrue();
    expect(isSafeWindowUrl('javascript:alert(1)')).toBeFalse();
    expect(isSafeWindowUrl('http://evil.example')).toBeFalse();

    const openSpy = spyOn(window, 'open');
    openSafeWindow('https://www.instagram.com/');
    expect(openSpy).toHaveBeenCalledWith('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
    openSafeWindow('javascript:alert(1)');
    expect(openSpy).toHaveBeenCalledTimes(1);
  });

  it('opens auth popups without leaving an opener handle', () => {
    const popup = { opener: window } as Window;
    const openSpy = spyOn(window, 'open').and.returnValue(popup);
    const result = openAuthPopup('https://api.instagram.com/oauth/authorize', 'instagram-login-popup', 'width=500,height=600');
    expect(openSpy).toHaveBeenCalledWith('https://api.instagram.com/oauth/authorize', 'instagram-login-popup', 'width=500,height=600');
    expect(result).toBe(popup);
    expect(popup.opener).toBeNull();
  });
});
