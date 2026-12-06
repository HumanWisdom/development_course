import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { SharedService } from '../../../../../shared/services/shared.service';
import { LogEventService } from '../../../../../shared/services/log-event.service';
import { AnalyticsEvents } from '../../../../../shared/services/analytics-events';

@Component({
  selector: 'app-splash-options',
  templateUrl: './splash-options.page.html',
  styleUrls: ['./splash-options.page.scss'],
})
export class SplashOptionsPage implements OnInit {

  constructor(public router: Router, private logeventservice: LogEventService, private meta: Meta) { }

  ngOnInit() {
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
    this.logeventservice.logEvent('view_welcome_screen');
    if (localStorage.getItem('first_open_tracked') !== 'T') {
      this.logeventservice.logNewEvent(AnalyticsEvents.FIRST_OPEN_SCREEN1);
      localStorage.setItem('first_open_tracked', 'T');
    }
  }

  enableProgram(val) {
    if (val === 11) {
      this.logeventservice.logNewEvent(AnalyticsEvents.TEENAGER_WELCOME_SCREEN1);
    } else if (val === 9) {
      this.logeventservice.logNewEvent(AnalyticsEvents.ADULT_WELCOME_SCREEN1);
    }

    SharedService.setProgramId(val);

    const isLoggedIn = SharedService.isLoggedIn();

    if (isLoggedIn) {
      // Logged-in user: go straight to the subscription/free-trial page
      this.router.navigate([`/${SharedService.getprogramName()}/subscription/try-free-and-subscribe`]);
    } else {
      // Guest user: set redirect so that after login the user lands on the payment screen
      SharedService.UrlToRedirect = `/${SharedService.getprogramName()}/subscription/try-free-and-subscribe`;
      this.router.navigate(['/adults/onboarding/login'], { replaceUrl: true, skipLocationChange: true });
    }
  }
}
