import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface VideoSeoOptions {
  title: string;
  description?: string;
  thumbnailUrl: string;
  contentUrl?: string;
  embedUrl?: string;
  uploadDate?: string;
  pageUrl?: string;
}

@Injectable({
  providedIn: 'root',
})
export class VideoSeoService {
  private static readonly SCHEMA_ELEMENT_ID = 'hw-video-object-schema';
  private static readonly CANONICAL_ELEMENT_ID = 'hw-video-canonical';
  public static readonly DEFAULT_THUMBNAIL =
    'https://d1tenzemoxuh75.cloudfront.net/website/imgs/website_share.jpg';

  constructor(
    private readonly titleService: Title,
    private readonly metaService: Meta,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  /**
   * Returns a valid raster thumbnail URL (.webp/.jpg/.png), never an .svg.
   */
  resolveRasterPoster(videoPathOrUrl: string, explicitPoster?: string): string {
    const trimmedPoster = (explicitPoster || '').trim();
    if (
      trimmedPoster &&
      /^https?:\/\//i.test(trimmedPoster) &&
      !/\.svg(\?|$)/i.test(trimmedPoster)
    ) {
      return trimmedPoster;
    }

    const src = (videoPathOrUrl || '').toLowerCase();
    if (src.includes('olly_ai')) {
      return 'https://d1tenzemoxuh75.cloudfront.net/website/meetolly.webp';
    }
    if (src.includes('partnership_program_01')) {
      return 'https://humanwisdoms3.s3.eu-west-2.amazonaws.com/assets/webp/pp_video_01.webp';
    }
    if (src.includes('partnership_program_02')) {
      return 'https://humanwisdoms3.s3.eu-west-2.amazonaws.com/assets/svgs/tiles/partnership/pp_video_02.png';
    }
    if (src.includes('partnership.mp4')) {
      return 'https://humanwisdoms3.s3.eu-west-2.amazonaws.com/website/webp/website_partnership.webp';
    }
    if (src.includes('breathing') || src.includes('get-support-now')) {
      return 'https://d1tenzemoxuh75.cloudfront.net/website/webp/Feel_betternew.webp';
    }
    if (src.includes('introduction/') || src.includes('introduction-videos')) {
      return 'https://humanwisdoms3.s3.eu-west-2.amazonaws.com/assets/images/tiles/video_posters/introduction/introduction_01.jpg';
    }
    if (src.includes('adults_intro') || src.includes('launch.mp4')) {
      return 'https://humanwisdoms3.s3.eu-west-2.amazonaws.com/website/webp/intro_happierme.webp';
    }
    if (src.includes('anger')) {
      return 'https://d1tenzemoxuh75.cloudfront.net/assets/images/tiles/video_posters/anger/anger_01.jpg';
    }
    if (src.includes('stress')) {
      return 'https://humanwisdoms3.s3.eu-west-2.amazonaws.com/assets/images/tiles/video_posters/stress/stress_01.jpg';
    }
    if (src.includes('comparison')) {
      return 'https://humanwisdoms3.s3.eu-west-2.amazonaws.com/assets/images/tiles/video_posters/comparison/comparison_01.jpg';
    }
    if (src.includes('criticism')) {
      return 'https://humanwisdoms3.s3.eu-west-2.amazonaws.com/assets/images/tiles/video_posters/criticism/criticism_01.jpg';
    }
    return VideoSeoService.DEFAULT_THUMBNAIL;
  }

  setVideoMetadata(options: VideoSeoOptions): void {
    if (!options || !this.document) {
      return;
    }

    const cleanTitle = (options.title || 'HappierMe Video').trim();
    const cleanDesc = (
      options.description ||
      `Watch ${cleanTitle} on HappierMe — guided self-awareness, emotional intelligence, and mental wellbeing.`
    ).trim();
    const thumbnail = this.resolveRasterPoster(
      options.contentUrl || options.embedUrl || '',
      options.thumbnailUrl
    );
    const pageUrl = this.cleanCanonicalUrl(options.pageUrl);

    this.titleService.setTitle(`${cleanTitle} | HappierMe`);
    this.metaService.updateTag({ name: 'description', content: cleanDesc });
    this.metaService.updateTag({ property: 'og:title', content: `${cleanTitle} | HappierMe` });
    this.metaService.updateTag({ property: 'og:description', content: cleanDesc });
    this.metaService.updateTag({ property: 'og:image', content: thumbnail });
    this.metaService.updateTag({ property: 'og:type', content: 'video.other' });
    this.metaService.updateTag({ property: 'og:url', content: pageUrl });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow' });

    this.upsertCanonical(pageUrl);

    const schema: Record<string, any> = {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: cleanTitle,
      description: cleanDesc,
      thumbnailUrl: [thumbnail],
      uploadDate: options.uploadDate || '2024-01-01T00:00:00+00:00',
      publisher: {
        '@type': 'Organization',
        name: 'HappierMe',
        url: 'https://happierme.app/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://d1tenzemoxuh75.cloudfront.net/assets/images/logo/logo_favicon_transparent_v3.png',
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': pageUrl,
      },
    };

    if (options.contentUrl) {
      schema.contentUrl = options.contentUrl;
    }
    schema.embedUrl = options.embedUrl || pageUrl;

    this.upsertJsonLd(schema);
  }

  clearVideoSchema(): void {
    const head = this.document?.head;
    if (!head) {
      return;
    }
    const existing = this.document.getElementById(VideoSeoService.SCHEMA_ELEMENT_ID);
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
  }

  private cleanCanonicalUrl(explicitUrl?: string): string {
    const raw = explicitUrl || this.document?.location?.href || 'https://happierme.app/';
    try {
      const parsed = new URL(raw);
      return `${parsed.origin}${parsed.pathname}`;
    } catch {
      return raw.split('?')[0].split('#')[0];
    }
  }

  private upsertCanonical(href: string): void {
    const head = this.document?.head;
    if (!head) {
      return;
    }
    let linkEl = head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!linkEl) {
      linkEl = this.document.createElement('link');
      linkEl.id = VideoSeoService.CANONICAL_ELEMENT_ID;
      linkEl.setAttribute('rel', 'canonical');
      head.appendChild(linkEl);
    }
    linkEl.setAttribute('href', href);
  }

  private upsertJsonLd(schema: Record<string, any>): void {
    const head = this.document?.head;
    if (!head) {
      return;
    }
    let scriptEl = this.document.getElementById(
      VideoSeoService.SCHEMA_ELEMENT_ID
    ) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = this.document.createElement('script');
      scriptEl.id = VideoSeoService.SCHEMA_ELEMENT_ID;
      scriptEl.type = 'application/ld+json';
      head.appendChild(scriptEl);
    }
    scriptEl.text = JSON.stringify(schema);
  }
}
