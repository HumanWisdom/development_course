import { AngularFireAnalytics } from '@angular/fire/analytics';
import { DeviceDetectorService } from 'ngx-device-detector';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { SharedService } from './shared.service';
import { AnalyticsEvents } from './analytics-events';
import { PushwooshService } from './pushwoosh.service';
declare const gtag: Function;
declare const fbq;
@Injectable({
  providedIn: 'root'
})
export class LogEventService {

  private lastAppliedUserId: string | null = null;
  private lastAppliedDomain: string | null = null;
  private gaConfigured = false;

  constructor(
    private analytics: AngularFireAnalytics,
    private deviceService: DeviceDetectorService,
    private pushwoosh: PushwooshService
  ) { }

  /**
   * Dispatches events to the new GA4 analytics property ('Happierme GA4 Property - Dev').
   * If a legacy event name is passed, it is mapped to the corresponding GA4 event.
   */
  logEvent(eventname: string, module = false, screenNo: any = 0) {
    if (!eventname) return;
    const mapped = this.getMappedEventName(eventname);
    if (mapped) {
      this.logNewEvent(mapped, module ? { screen_no: screenNo } : {});
    }
  }

  /**
   * ACTIVE: Dedicated function for the new GA4 analytics property ('Happierme GA4 Property - Dev').
   * Use this function (logNewEvent) for all mapped GA4 events.
   */
  logNewEvent(eventName: string, params: Record<string, any> = {}) {
    try {
      if (!eventName) return;
      this.setUserEngagementIdentity();
      const deviceInfo: any = this.deviceService.getDeviceInfo();
      const appPlatform = this.getAppPlatform(deviceInfo);
      const isFromApp = appPlatform !== 'Web';

      // Clean and sanitize event name for GA4 (letters, numbers, underscores only)
      let sanitized = (eventName || '').trim()
        .replace(/\s+/g, '_')
        .replace(/[-.]/g, '_')
        .replace(/_+/g, '_');

      // Preserve double underscore if explicitly defined (e.g., Adult__Continue_Android_Screen4)
      if (eventName.includes('__Continue')) {
        sanitized = sanitized.replace('_Continue', '__Continue');
      }

      if (appPlatform === 'Web') {
        sanitized = /_Android(?=_|$)/i.test(sanitized)
          ? sanitized.replace(/_Android(?=_|$)/gi, '_Web')
          : (/_Web$/i.test(sanitized) ? sanitized : `${sanitized}_Web`);
      } else if (appPlatform === 'Ios') {
        sanitized = /_Android(?=_|$)/i.test(sanitized)
          ? sanitized.replace(/_Android(?=_|$)/gi, '_Ios')
          : (/_Ios$/i.test(sanitized) ? sanitized : `${sanitized}_Ios`);
      } else {
        sanitized = /_Android(?=_|$)/i.test(sanitized)
          ? sanitized
          : `${sanitized}_Android`;
      }

      // If eventName already has a program prefix (Adult_, Teen_, teen_, Teenager_, First_Open_), use it directly.
      const hasPrefix = /^(Adult_|Teen_|teen_|Teenager_|First_Open_|First Open_)/i.test(eventName.trim());
      const formattedEventName = hasPrefix ? sanitized : `${SharedService.getprogramName()}_${sanitized}`;

      const payload = {
        platform: isFromApp ? 'App' : 'Web',
        device_os: appPlatform !== 'Web' ? (appPlatform === 'Ios' ? 'iOS' : 'Android') : deviceInfo?.os,
        device_browser: deviceInfo?.browser,
        debug_mode: true,
        OrganisationID: this.getStoredOrganisationId(),
        ...params
      };

      console.log('[GA4 Event Fired]:', formattedEventName, payload);

      if (typeof gtag === 'function') {
        if (!this.gaConfigured && environment.gaMeasurementId) {
          gtag('config', environment.gaMeasurementId);
          this.gaConfigured = true;
        }
        gtag('event', formattedEventName, {
          send_to: environment.gaMeasurementId,
          ...payload
        });
      }

      this.pushwoosh.init();
      this.pushwoosh.postEvent(formattedEventName, payload);
    } catch (e) {
      console.error('Error logging new analytics event:', e);
    }
  }

  /**
   * Maps legacy event names to their corresponding GA4 event name based on the current program (Adults vs Teenagers).
   */
  public getMappedEventName(legacyName: string): string | null {
    const isAdult = SharedService.isAdultProgram();
    const clean = (legacyName || '').trim();

    // Already an exact GA4 event name
    if (/^(Adult_|Teen_|teen_|Teenager_|First_Open_|First Open_)/i.test(clean)) {
      return clean;
    }

    const map: Record<string, { adult?: string; teen?: string }> = {
      // Welcome Screen 1
      'click_adults_section': { adult: AnalyticsEvents.ADULT_WELCOME_SCREEN1 },
      'click_teenagers_section': { teen: AnalyticsEvents.TEENAGER_WELCOME_SCREEN1 },

      // Welcome Screen 2
      'click_try_free_subscribe': { adult: AnalyticsEvents.ADULT_TRY_HAPPIERME_FREE_SCREEN2, teen: AnalyticsEvents.TEEN_TRY_HAPPIERME_FREE_SCREEN2 },
      'adult_click_startyourfreetrial': { adult: AnalyticsEvents.ADULT_TRY_HAPPIERME_FREE_SCREEN2 },
      'teenager_click_startyourfreetrial': { teen: AnalyticsEvents.TEEN_TRY_HAPPIERME_FREE_SCREEN2 },
      'login_button_click': { adult: AnalyticsEvents.ADULT_LOGIN_SCREEN2, teen: AnalyticsEvents.TEEN_LOGIN_SCREEN2 },

      // Registration 3
      'click_signup_google': { adult: AnalyticsEvents.ADULT_GOOGLE_SIGNUP_SCREEN3, teen: AnalyticsEvents.TEEN_GOOGLE_SIGNUP_SCREEN3 },
      'click_signup_facebook': { adult: AnalyticsEvents.ADULT_FACEBOOK_SIGNUP_SCREEN3, teen: AnalyticsEvents.TEEN_FACEBOOK_SIGNUP_SCREEN3 },
      'click_signup_email': { adult: AnalyticsEvents.ADULT_EMAIL_SIGNUP_SCREEN3, teen: AnalyticsEvents.TEEN_EMAIL_SIGNUP_SCREEN3 },
      'email_signup_complete': { adult: AnalyticsEvents.ADULT_COMPLETE_SIGNUP_SCREEN3, teen: AnalyticsEvents.TEEN_COMPLETE_SIGNUP_SCREEN3 },
      'google_signup_complete': { adult: AnalyticsEvents.ADULT_COMPLETE_SIGNUP_SCREEN3, teen: AnalyticsEvents.TEEN_COMPLETE_SIGNUP_SCREEN3 },
      'facebook_signup_complete': { adult: AnalyticsEvents.ADULT_COMPLETE_SIGNUP_SCREEN3, teen: AnalyticsEvents.TEEN_COMPLETE_SIGNUP_SCREEN3 },

      // Login 3.1
      'click_signup_header': { adult: AnalyticsEvents.ADULT_HEADER_SIGNUP_SCREEN3_1, teen: AnalyticsEvents.TEEN_HEADER_SIGNUP_SCREEN3_1 },
      'click_sign_up_here': { adult: AnalyticsEvents.ADULT_SIGNUP_HERE_SCREEN3_1, teen: AnalyticsEvents.TEEN_SIGNUP_HERE_SCREEN3_1 },

      // HomePage
      'view_homepage': { adult: AnalyticsEvents.ADULT_VIEW_HOMEPAGE, teen: AnalyticsEvents.TEEN_VIEW_HOMEPAGE },
      'view_adult-dashboard': { adult: AnalyticsEvents.ADULT_VIEW_HOMEPAGE },
      'view_teenager-dashboard': { teen: AnalyticsEvents.TEEN_VIEW_HOMEPAGE },
      'click_olly': { adult: AnalyticsEvents.ADULT_HOME_OLLY, teen: AnalyticsEvents.TEEN_HOME_OLLY },
      'Click_olly_chat': { adult: AnalyticsEvents.ADULT_HOME_OLLY, teen: AnalyticsEvents.TEEN_HOME_OLLY },
      'adult_click_ollyai': { adult: AnalyticsEvents.ADULT_HOME_OLLY },
      'teenager_click_ollyai': { teen: AnalyticsEvents.TEEN_HOME_OLLY },
      'click_home_subscribe_now': { adult: AnalyticsEvents.ADULT_HOME_SUBSCRIBE_NOW, teen: AnalyticsEvents.TEEN_HOME_SUBSCRIBE_NOW },
      'Click_daily-checkin': { adult: AnalyticsEvents.ADULT_HOME_DAILY_MOOD, teen: AnalyticsEvents.TEEN_HOME_DAILY_MOOD },
      'click_wisdom_score': { adult: AnalyticsEvents.ADULT_HOME_WELLNESS_SCORE, teen: AnalyticsEvents.TEEN_HOME_WELLNESS_SCORE },
      'expand_beginhere': { adult: AnalyticsEvents.ADULT_HOME_NEW_JOURNEY, teen: AnalyticsEvents.TEEN_HOME_NEW_JOURNEY },
      'click_begin_a_new_journey': { adult: AnalyticsEvents.ADULT_HOME_NEW_JOURNEY, teen: AnalyticsEvents.TEEN_HOME_NEW_JOURNEY },
      'click_feelbetternow': { adult: AnalyticsEvents.ADULT_HOME_FEEL_BETTER_NOW, teen: AnalyticsEvents.TEEN_HOME_FEEL_BETTER_NOW },
      'click_feel-better-now': { adult: AnalyticsEvents.ADULT_HOME_FEEL_BETTER_NOW, teen: AnalyticsEvents.TEEN_HOME_FEEL_BETTER_NOW },
      'click_podcasts': { adult: AnalyticsEvents.ADULT_HOME_PODCAST, teen: AnalyticsEvents.TEEN_HOME_PODCAST },
      'click_video_library': { adult: AnalyticsEvents.ADULT_HOME_VIDEO_LIBRARY, teen: AnalyticsEvents.TEEN_HOME_VIDEO_LIBRARY },
      'click_shortvideos': { adult: AnalyticsEvents.ADULT_HOME_VIDEO_LIBRARY, teen: AnalyticsEvents.TEEN_HOME_VIDEO_LIBRARY },
      'click_Awareness_exercise': { adult: AnalyticsEvents.ADULT_HOME_SELF_AWARENESS, teen: AnalyticsEvents.TEEN_HOME_SELF_AWARENESS },
      'click_selfawareness': { adult: AnalyticsEvents.ADULT_HOME_SELF_AWARENESS, teen: AnalyticsEvents.TEEN_HOME_SELF_AWARENESS },
      'click_guided_journaling': { adult: AnalyticsEvents.ADULT_HOME_GUIDED_JOURNALING, teen: AnalyticsEvents.TEEN_HOME_GUIDED_JOURNALING },
      'click_guidedJournaling': { adult: AnalyticsEvents.ADULT_HOME_GUIDED_JOURNALING, teen: AnalyticsEvents.TEEN_HOME_GUIDED_JOURNALING },
      'click_upcoming_event': { adult: AnalyticsEvents.ADULT_HOME_EVENTS, teen: AnalyticsEvents.TEEN_HOME_EVENTS },
      'click_pastevents': { adult: AnalyticsEvents.ADULT_HOME_EVENTS, teen: AnalyticsEvents.TEEN_HOME_EVENTS },
      'click_microlearning': { adult: AnalyticsEvents.ADULT_HOME_MICROLEARNING, teen: AnalyticsEvents.TEEN_HOME_MICROLEARNING },
      'click_interactivemodules': { adult: AnalyticsEvents.ADULT_HOME_MICROLEARNING, teen: AnalyticsEvents.TEEN_HOME_MICROLEARNING },
      'click_audio_meditation': { adult: AnalyticsEvents.ADULT_HOME_AUDIO_MEDITATION, teen: AnalyticsEvents.TEEN_HOME_AUDIO_MEDITATION },
      'click_guidedmeditation': { adult: AnalyticsEvents.ADULT_HOME_AUDIO_MEDITATION, teen: AnalyticsEvents.TEEN_HOME_AUDIO_MEDITATION },
      'click_soundscapes': { adult: AnalyticsEvents.ADULT_HOME_SOUNDSCAPES, teen: AnalyticsEvents.TEEN_HOME_SOUNDSCAPES },
      'click_lifestory_card': { adult: AnalyticsEvents.ADULT_HOME_LIFE_STORIES, teen: AnalyticsEvents.TEEN_HOME_LIFE_STORIES },
      'click_lifestories': { adult: AnalyticsEvents.ADULT_HOME_LIFE_STORIES, teen: AnalyticsEvents.TEEN_HOME_LIFE_STORIES },
      'click_find_answers': { adult: AnalyticsEvents.ADULT_HOME_FIND_ANSWERS, teen: AnalyticsEvents.TEEN_HOME_FIND_ANSWERS },
      'click_understandyourmind': { adult: AnalyticsEvents.ADULT_HOME_FIND_ANSWERS, teen: AnalyticsEvents.TEEN_HOME_FIND_ANSWERS },
      'click_blog_card': { adult: AnalyticsEvents.ADULT_HOME_BLOG, teen: AnalyticsEvents.TEEN_HOME_BLOG },
      'click_blogs': { adult: AnalyticsEvents.ADULT_HOME_BLOG, teen: AnalyticsEvents.TEEN_HOME_BLOG },
      'click_teen_talk': { teen: AnalyticsEvents.TEEN_HOME_TEEN_TALK },
      'click_teenTalk': { teen: AnalyticsEvents.TEEN_HOME_TEEN_TALK },
      'click_contact_coach': { adult: AnalyticsEvents.ADULT_HOME_CONTACT_COACH, teen: AnalyticsEvents.TEEN_HOME_CONTACT_COACH },
      'click_contactcoach': { adult: AnalyticsEvents.ADULT_HOME_CONTACT_COACH, teen: AnalyticsEvents.TEEN_HOME_CONTACT_COACH },
      'click_community_forum': { adult: AnalyticsEvents.ADULT_HOME_COMMUNITY_FORUM, teen: AnalyticsEvents.TEEN_HOME_COMMUNITY_FORUM },

      // Footer
      'footer_today': { adult: AnalyticsEvents.ADULT_FOOTER_TODAY, teen: AnalyticsEvents.TEEN_FOOTER_TODAY },
      'footer_explore': { adult: AnalyticsEvents.ADULT_FOOTER_EXPLORE, teen: AnalyticsEvents.TEEN_FOOTER_EXPLORE },
      'adult_click_explore_footer': { adult: AnalyticsEvents.ADULT_FOOTER_EXPLORE },
      'teenager_click_explore_footer': { teen: AnalyticsEvents.TEEN_FOOTER_EXPLORE },
      'adult_click_learnicon_footer': { adult: AnalyticsEvents.ADULT_FOOTER_LEARN },
      'teenager_click_learnicon_footer': { teen: AnalyticsEvents.TEEN_FOOTER_LEARN },
      'adult_click_Journal_footer': { adult: AnalyticsEvents.ADULT_FOOTER_JOURNAL },
      'teenager_click_Journal_footer': { teen: AnalyticsEvents.TEEN_FOOTER_JOURNAL },
      'adult_click_forum_footer': { adult: AnalyticsEvents.ADULT_FOOTER_FORUM },
      'teenager_click_forum_footer': { teen: AnalyticsEvents.TEEN_FOOTER_FORUM },

      // Explore Page Categories
      'select_category_mental_health': { adult: AnalyticsEvents.ADULT_EXPLORE_MENTAL_HEALTH, teen: AnalyticsEvents.TEEN_EXPLORE_MENTAL_HEALTH },
      'select_category_work_leadership': { adult: AnalyticsEvents.ADULT_EXPLORE_THRIVE_AT_WORK },
      'select_category_success': { teen: AnalyticsEvents.TEEN_EXPLORE_SUCCESS },
      'select_category_relationships': { adult: AnalyticsEvents.ADULT_EXPLORE_RELATIONSHIPS, teen: AnalyticsEvents.TEEN_EXPLORE_RELATIONSHIPS },
      'select_category_be_happier': { adult: AnalyticsEvents.ADULT_EXPLORE_HAPPINESS, teen: AnalyticsEvents.TEEN_EXPLORE_HAPPINESS },
      'select_category_manage_your_emotions': { adult: AnalyticsEvents.ADULT_EXPLORE_EMOTION, teen: AnalyticsEvents.TEEN_EXPLORE_EMOTION },
      'select_category_for_parents': { adult: AnalyticsEvents.ADULT_EXPLORE_FOR_PARENTS },
      'select_category_feel_calm': { teen: AnalyticsEvents.TEEN_EXPLORE_FEEL_CALM },
      'select_category_self_awareness': { adult: AnalyticsEvents.ADULT_EXPLORE_SELF_AWARENESS, teen: AnalyticsEvents.TEEN_EXPLORE_SELF_AWARENESS },
      'select_category_meditation': { adult: AnalyticsEvents.ADULT_EXPLORE_MEDITATION },
      'select_category_habits': { teen: AnalyticsEvents.TEEN_EXPLORE_HABITS },
      'select_category_deal_with_loss': { adult: AnalyticsEvents.ADULT_EXPLORE_SORROW_AND_LOSS },
      'select_category_understand_yourself': { teen: AnalyticsEvents.TEEN_EXPLORE_UNDERSTAND_YOURSELF },
      'select_category_habits_addiction': { adult: AnalyticsEvents.ADULT_EXPLORE_ADDICTION },

      // Subscription
      'click_select_Annual': { adult: AnalyticsEvents.ADULT_SUBSCRIBE_ANNUAL, teen: AnalyticsEvents.TEEN_SUBSCRIBE_ANNUAL },
      'click_select_Monthly': { adult: AnalyticsEvents.ADULT_SUBSCRIBE_MONTHLY, teen: AnalyticsEvents.TEEN_SUBSCRIBE_MONTHLY },
      'click_select_BasicAccess': { adult: AnalyticsEvents.ADULT_SUBSCRIBE_BASIC_ACCESS, teen: AnalyticsEvents.TEEN_SUBSCRIBE_BASIC_ACCESS },
      'payment_success': { adult: AnalyticsEvents.ADULT_SUCCESSFULLY_SUBSCRIBED, teen: AnalyticsEvents.TEEN_SUCCESSFULLY_SUBSCRIBED },

      // Menu
      'click_Subscribe': { adult: AnalyticsEvents.ADULT_MENU_SUBSCRIBE_NOW, teen: AnalyticsEvents.TEEN_MENU_SUBSCRIBE_NOW },
      'click_gift_wisdom_Hamburger': { adult: AnalyticsEvents.ADULT_MENU_SUBSCRIBE_FOR_FAMILY, teen: AnalyticsEvents.TEEN_MENU_SUBSCRIBE_FOR_FAMILY },
      'click_refer_friend_Hamburger': { adult: AnalyticsEvents.ADULT_MENU_REFER_FRIEND, teen: AnalyticsEvents.TEEN_MENU_REFER_FRIEND },
      'click_happiermeforteenagers': { adult: AnalyticsEvents.ADULT_MENU_FOR_TEENAGERS },
      'click_happierme_forteenagers': { adult: AnalyticsEvents.ADULT_MENU_FOR_TEENAGERS },
      'click_happiermeforadults': { teen: AnalyticsEvents.TEEN_MENU_FOR_ADULTS },
      'click_happierme_foradults': { teen: AnalyticsEvents.TEEN_MENU_FOR_ADULTS },
      'click_guidetohappierme': { adult: AnalyticsEvents.ADULT_MENU_GUIDE_TO_HAPPIERME, teen: AnalyticsEvents.TEEN_MENU_GUIDE_TO_HAPPIERME },
      'adult_Click_guidetohappierme': { adult: AnalyticsEvents.ADULT_MENU_GUIDE_TO_HAPPIERME },
      'teenager_Click_guidetohappierme': { teen: AnalyticsEvents.TEEN_MENU_GUIDE_TO_HAPPIERME },
      'click_introduction-happierme': { adult: AnalyticsEvents.ADULT_MENU_GUIDE_TO_HAPPIERME, teen: AnalyticsEvents.TEEN_MENU_GUIDE_TO_HAPPIERME },
      'click_BecomeAPartner_Hamburger': { adult: AnalyticsEvents.ADULT_MENU_PARTNERSHIP_PROGRAM, teen: AnalyticsEvents.TEEN_MENU_PARTNERSHIP_PROGRAM },
      'click_Partnership_FAQ_Hamburger': { adult: AnalyticsEvents.ADULT_MENU_PARTNERSHIP_PROGRAM, teen: AnalyticsEvents.TEEN_MENU_PARTNERSHIP_PROGRAM },
      'click_My_Partnership_Hamburger': { adult: AnalyticsEvents.ADULT_MENU_PARTNERSHIP_PROGRAM, teen: AnalyticsEvents.TEEN_MENU_PARTNERSHIP_PROGRAM },
      'click_newsletter': { adult: AnalyticsEvents.ADULT_MENU_NEWSLETTER, teen: AnalyticsEvents.TEEN_MENU_NEWSLETTER },

      // Teenager Dashboard Category / Section mappings
      'teenager_Click_teentalk': { teen: AnalyticsEvents.TEEN_HOME_TEEN_TALK },
      'teenager_click_emotions': { teen: AnalyticsEvents.TEEN_EXPLORE_EMOTION },
      'teenager_click_mentalhealth': { teen: AnalyticsEvents.TEEN_EXPLORE_MENTAL_HEALTH },
      'teenager_Click_habits': { teen: AnalyticsEvents.TEEN_EXPLORE_HABITS },
      'teenager_click_relationship': { teen: AnalyticsEvents.TEEN_EXPLORE_RELATIONSHIPS },
      'teenager_click_happiness': { teen: AnalyticsEvents.TEEN_EXPLORE_HAPPINESS },
      'teenager_click_understandyourself': { teen: AnalyticsEvents.TEEN_EXPLORE_UNDERSTAND_YOURSELF },
      'teenager_click_freecalm': { teen: AnalyticsEvents.TEEN_EXPLORE_FEEL_CALM },
      'teenager_Click_success_at_work': { teen: AnalyticsEvents.TEEN_EXPLORE_SUCCESS },
      'teenager_click_selfawareness': { teen: AnalyticsEvents.TEEN_EXPLORE_SELF_AWARENESS },
    };

    const target = map[clean];
    if (target) {
      return isAdult ? (target.adult || target.teen || null) : (target.teen || target.adult || null);
    }
    return null;
  }

  /**
   * Sends the user identity + email domain to Google Analytics (GA4)
   * so an external dashboard can query active users / engagement by `email_domain`.
   *
   * Called globally on every logEvent. When no args are passed the values are
   * pulled from localStorage (userId + email, which login already persists), so
   * this stays in sync across reloads/sessions. GA is only hit when a value
   * actually changes.
   */
  setUserEngagementIdentity(userId?: string | number, email?: string) {
    const id = userId != null ? String(userId) : this.getStoredUserId();
    const domain = this.emailDomainFromAddress(email || localStorage.getItem('email') || '');

    if (id && id !== this.lastAppliedUserId) {
      if (typeof gtag === 'function') {
        gtag('set', { user_id: id });
      }
      this.pushwoosh.setUserId(id);
      this.lastAppliedUserId = id;
    }
    if (domain && domain !== this.lastAppliedDomain) {
      if (typeof gtag === 'function') {
        gtag('set', { user_properties: { email_domain: domain } });
      }
      this.pushwoosh.setTags({ email_domain: domain });
      this.lastAppliedDomain = domain;
    }
  }

  private getAppPlatform(deviceInfo: any): 'Web' | 'Android' | 'Ios' {
    const win = window as any;
    const ua = (typeof navigator !== 'undefined' ? navigator.userAgent : '') || '';
    const isAndroidNative = !!win?.AndroidHandler || /\bwv\b/i.test(ua);
    const isIosNative = !!win?.webkit?.messageHandlers?.nativeActionHandler
      || (/iPhone|iPod|iPad/i.test(ua) && !/Safari/i.test(ua));
    const isFromApp = localStorage.getItem('fromapp') === 'T'
      || localStorage.getItem('isPWA') === 'APP'
      || isAndroidNative
      || isIosNative;

    if (!isFromApp) {
      return 'Web';
    }
    const isIosDevice = isIosNative || /ios/i.test(deviceInfo?.os || '') || SharedService.isIOSApp();
    return isIosDevice ? 'Ios' : 'Android';
  }

  private getStoredUserId(): string {
    if (localStorage.getItem('isloggedin') !== 'T') {
      return '';
    }
    const raw = localStorage.getItem('userId');
    if (!raw) {
      return '';
    }
    try {
      return String(JSON.parse(raw));
    } catch {
      return raw;
    }
  }

  private getStoredOrganisationId(): string {
    if (localStorage.getItem('isloggedin') !== 'T') {
      return '';
    }
    const raw = localStorage.getItem('loginResponse');
    if (!raw) {
      return '';
    }
    try {
      const loginData = JSON.parse(raw);
      const orgId = loginData?.OrganisationID;
      return orgId != null ? String(orgId).trim() : '';
    } catch {
      return '';
    }
  }

  emailDomainFromAddress(email: string): string {
    const normalized = (email || '').replace(/"/g, '').trim().toLowerCase();
    const at = normalized.lastIndexOf('@');
    return at > 0 ? normalized.substring(at + 1) : '';
  }

  isBrowser(browser) {
    let result = false;
    switch (browser) {
      case 'Chrome':
        result = true;
        break
      case 'Firefox':
        result = true;
        break
      case 'Safari':
        result = true;
        break
      case 'Opera':
        result = true;
        break
      case 'IE':
        result = true;
        break
      case 'MS-Edge':
        result = true;
        break
      case 'MS-Edge-Chromium':
        result = true;
        break
      case 'FB-Messanger':
        result = true;
        break
      case 'Samsung':
        result = true;
        break
      case 'UC-Browser':
        result = true;
        break
    }
    return result;
  }
}
