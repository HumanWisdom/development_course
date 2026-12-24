import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

declare var Pushwoosh: any;

@Injectable({
  providedIn: 'root'
})
export class PushwooshService {
  private initialized = false;

  /**
   * Initializes the Pushwoosh Web SDK if credentials are configured and not running in native app WebView.
   */
  init(): void {
    if (this.initialized) {
      return;
    }
    const win = window as any;
    win.Pushwoosh = win.Pushwoosh || [];
    const config = (environment as any).pushwoosh;
    if (!config?.applicationCode || config.applicationCode === 'YOUR_PUSHWOOSH_APP_CODE') {
      return;
    }
    if (localStorage.getItem('fromapp') === 'T') {
      return;
    }

    Pushwoosh.push([
      'init',
      {
        logLevel: environment.production ? 'error' : 'info',
        applicationCode: config.applicationCode,
        apiToken: config.apiToken,
        defaultNotificationTitle: config.defaultNotificationTitle || 'HappierMe',
        autoSubscribe: true
      }
    ]);
    this.initialized = true;
  }

  /**
   * Links the browser HWID to the logged-in user ID in Pushwoosh.
   */
  setUserId(userId: string): void {
    if (!userId || typeof Pushwoosh === 'undefined' || localStorage.getItem('fromapp') === 'T') {
      return;
    }
    Pushwoosh.push((api: any) => {
      if (typeof api.registerUser === 'function') {
        api.registerUser(userId);
      }
    });
  }

  /**
   * Sets user/device tags in Pushwoosh for segmentation.
   */
  setTags(tags: Record<string, any>): void {
    if (!tags || typeof Pushwoosh === 'undefined' || localStorage.getItem('fromapp') === 'T') {
      return;
    }
    Pushwoosh.push((api: any) => {
      if (typeof api.setTags === 'function') {
        api.setTags(tags).catch((err: any) => {
          console.error('Error setting Pushwoosh tags:', err);
        });
      }
    });
  }

  /**
   * Posts a custom event and attributes to Pushwoosh.
   */
  postEvent(eventName: string, attributes: Record<string, any> = {}): void {
    if (!eventName || localStorage.getItem('fromapp') === 'T') {
      return;
    }
    const win = window as any;
    win.Pushwoosh = win.Pushwoosh || [];
    console.log('[Pushwoosh Event Queued]:', eventName, attributes);
    win.Pushwoosh.push((api: any) => {
      console.log('[Pushwoosh Event Fired]:', eventName, attributes);
      if (typeof api.postEvent === 'function') {
        api.postEvent(eventName, attributes);
      } else {
        win.Pushwoosh.push(['postEvent', eventName, attributes]);
      }
    });
  }
}
