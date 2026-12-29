import { DomSanitizer, SafeHtml, SafeResourceUrl } from '@angular/platform-browser';

const ALLOWED_MEDIA_HOSTS = new Set([
  'd1tenzemoxuh75.cloudfront.net',
  'humanwisdoms3.s3.eu-west-2.amazonaws.com',
  'www.youtube.com',
  'youtube.com',
  'www.youtube-nocookie.com',
  'youtube-nocookie.com',
  'www.podbean.com',
  'podbean.com',
]);

const ALLOWED_IFRAME_HOSTS = new Set([
  'www.youtube.com',
  'youtube.com',
  'www.youtube-nocookie.com',
  'youtube-nocookie.com',
  'www.podbean.com',
  'podbean.com',
  'player.vimeo.com',
]);

const ALLOWED_TAGS = new Set([
  'a', 'abbr', 'article', 'aside', 'audio', 'b', 'bdi', 'bdo', 'blockquote', 'br',
  'caption', 'cite', 'code', 'col', 'colgroup', 'data', 'dd', 'del', 'details',
  'dfn', 'div', 'dl', 'dt', 'em', 'figcaption', 'figure', 'footer', 'h1', 'h2',
  'h3', 'h4', 'h5', 'h6', 'header', 'hgroup', 'hr', 'i', 'iframe', 'img', 'ins',
  'kbd', 'label', 'li', 'main', 'mark', 'nav', 'ol', 'p', 'picture', 'pre', 'q',
  'rp', 'rt', 'ruby', 's', 'samp', 'section', 'small', 'source', 'span', 'strong',
  'sub', 'summary', 'sup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'time',
  'tr', 'track', 'u', 'ul', 'var', 'video', 'wbr',
]);

const ALLOWED_ATTRS = new Set([
  'allow', 'allowfullscreen', 'alt', 'autoplay', 'class', 'cols', 'colspan',
  'controls', 'decoding', 'dir', 'download', 'frameborder', 'headers', 'height',
  'href', 'hreflang', 'id', 'kind', 'label', 'lang', 'loading', 'loop', 'muted',
  'playsinline', 'poster', 'preload', 'rel', 'role', 'rows', 'rowspan', 'scope',
  'sizes', 'span', 'src', 'srcset', 'start', 'style', 'tabindex', 'target',
  'title', 'type', 'width',
]);

const URI_ATTRS = new Set(['href', 'src', 'poster', 'cite']);

export function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseUrl(value: string): URL | null {
  try {
    return new URL(value, 'https://humanwisdom.local');
  } catch {
    return null;
  }
}

function hostAllowed(url: URL, hosts: Set<string>): boolean {
  return url.protocol === 'https:' && hosts.has(url.hostname.toLowerCase());
}

export function isAllowedMediaUrl(value: string): boolean {
  if (!value) {
    return false;
  }
  const url = parseUrl(value.trim());
  return !!url && hostAllowed(url, ALLOWED_MEDIA_HOSTS);
}

export function isAllowedIframeUrl(value: string): boolean {
  if (!value) {
    return false;
  }
  const url = parseUrl(value.trim());
  return !!url && hostAllowed(url, ALLOWED_IFRAME_HOSTS);
}

export function sanitizeMediaUrl(value: string): string {
  const trimmed = (value || '').trim();
  return isAllowedMediaUrl(trimmed) ? trimmed : '';
}

function isSafeHref(value: string): boolean {
  const trimmed = (value || '').trim();
  if (!trimmed) {
    return false;
  }
  if (trimmed.startsWith('#') || trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
    return !trimmed.toLowerCase().startsWith('//');
  }
  const url = parseUrl(trimmed);
  if (!url) {
    return false;
  }
  return url.protocol === 'https:' || url.protocol === 'http:' || url.protocol === 'mailto:';
}

function sanitizeStyle(style: string): string {
  const value = (style || '').trim();
  if (!value) {
    return '';
  }
  if (/expression\s*\(|javascript:|@import|behavior\s*:|-moz-binding|url\s*\(\s*['"]?\s*javascript:/i.test(value)) {
    return '';
  }
  return value;
}

function isAllowedAttribute(name: string): boolean {
  const attr = name.toLowerCase();
  if (attr.startsWith('on')) {
    return false;
  }
  return ALLOWED_ATTRS.has(attr) || attr.startsWith('data-') || attr.startsWith('aria-');
}

function sanitizeElement(element: Element): void {
  const tag = element.tagName.toLowerCase();

  if (!ALLOWED_TAGS.has(tag)) {
    const parent = element.parentNode;
    if (!parent) {
      return;
    }
    while (element.firstChild) {
      parent.insertBefore(element.firstChild, element);
    }
    parent.removeChild(element);
    return;
  }

  for (const attr of Array.from(element.attributes)) {
    const name = attr.name.toLowerCase();
    const value = attr.value;

    if (!isAllowedAttribute(name)) {
      element.removeAttribute(attr.name);
      continue;
    }

    if (name === 'style') {
      const safeStyle = sanitizeStyle(value);
      if (safeStyle) {
        element.setAttribute('style', safeStyle);
      } else {
        element.removeAttribute(attr.name);
      }
      continue;
    }

    if (name === 'data-blog-video-src' && !isAllowedMediaUrl(value)) {
      element.removeAttribute(attr.name);
      continue;
    }

    if (URI_ATTRS.has(name)) {
      if (tag === 'iframe' && name === 'src') {
        if (!isAllowedIframeUrl(value)) {
          element.removeAttribute(attr.name);
        }
        continue;
      }
      if ((tag === 'video' || tag === 'audio' || tag === 'source' || tag === 'track') && (name === 'src' || name === 'poster')) {
        if (!isAllowedMediaUrl(value) && !isSafeHref(value)) {
          element.removeAttribute(attr.name);
        }
        continue;
      }
      if (name === 'href' && !isSafeHref(value)) {
        element.removeAttribute(attr.name);
        continue;
      }
      if ((name === 'src' || name === 'poster' || name === 'cite') && !isSafeHref(value) && !isAllowedMediaUrl(value)) {
        element.removeAttribute(attr.name);
      }
    }
  }

  if (tag === 'iframe' && !element.getAttribute('src')) {
    element.parentNode?.removeChild(element);
    return;
  }

  if (tag === 'a' && element.getAttribute('target') === '_blank') {
    element.setAttribute('rel', 'noopener noreferrer');
  }
}

export function sanitizeHtml(dirty: string): string {
  const input = dirty || '';
  if (!input) {
    return '';
  }
  if (typeof DOMParser === 'undefined') {
    return escapeHtml(input);
  }

  const parsed = new DOMParser().parseFromString(input, 'text/html');
  const elements = Array.from(parsed.body.querySelectorAll('*')).reverse();
  for (const element of elements) {
    if (element.parentNode) {
      sanitizeElement(element);
    }
  }
  return parsed.body.innerHTML;
}

export function trustSanitizedHtml(sanitizer: DomSanitizer, dirty: string): SafeHtml {
  // HTML is sanitized above; bypass is required so allowlisted iframes and styles survive.
  return sanitizer.bypassSecurityTrustHtml(sanitizeHtml(dirty)); // NOSONAR typescript:S6268
}

export function trustAllowedResourceUrl(sanitizer: DomSanitizer, url: string): SafeResourceUrl {
  const trimmed = (url || '').trim();
  const safeUrl = isAllowedIframeUrl(trimmed) || isAllowedMediaUrl(trimmed) ? trimmed : 'about:blank';
  // Only allowlisted https media/iframe URLs are trusted.
  return sanitizer.bypassSecurityTrustResourceUrl(safeUrl); // NOSONAR typescript:S6268
}

export function sanitizePodbeanId(value: string): string {
  return String(value || '').replace(/[^A-Za-z0-9_-]/g, '');
}

export function isSafeWindowUrl(value: string): boolean {
  const trimmed = (value || '').trim();
  if (!trimmed) {
    return false;
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  try {
    const url = new URL(trimmed);
    return url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function openSafeWindow(url: string): Window | null {
  if (!isSafeWindowUrl(url) || typeof window === 'undefined') {
    return null;
  }
  return window.open(url.trim(), '_blank', 'noopener,noreferrer');
}

export function openAuthPopup(url: string, name: string, features: string): Window | null {
  if (!isSafeWindowUrl(url) || typeof window === 'undefined') {
    return null;
  }
  const popup = window.open(url.trim(), name, features);
  if (popup) {
    popup.opener = null;
  }
  return popup;
}
