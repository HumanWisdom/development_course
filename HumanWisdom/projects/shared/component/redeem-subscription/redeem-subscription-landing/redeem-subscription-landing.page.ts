import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { SharedService } from '../../../../shared/services/shared.service';
import { ProgramType } from '../../../models/program-model';

@Component({
  selector: 'app-redeem-subscription-landing',
  templateUrl: './redeem-subscription-landing.page.html',
  styleUrls: ['./redeem-subscription-landing.page.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class RedeemSubscriptionLandingPage implements OnInit {

  public isSubscriber = false;
  public isLoggedIn = false;
  public email = '';
  public enabledModal = false;
  public enabledGiftCard = false;
  isAdults: boolean = true;
  
    constructor(private router:Router, private meta: Meta) {
      if (SharedService.ProgramId == ProgramType.Adults) {
        this.isAdults = true;
      } else {
        this.isAdults = false;
      }
     }

  // constructor(private router: Router) { }

  ngOnInit() {
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
    this.getUserDetail();
    let url: any = window.location.href;
    if (url.toString().includes('landing')) {
      localStorage.setItem("giftcard", 'F');
    }else {
      localStorage.setItem("giftcard", 'T');
      this.enabledGiftCard = true;
    }
  }

  route(type) {
    if (type === 'redeem') {
      localStorage.setItem('redeemlanding', 'T');
      this.router.navigate(['/' + SharedService.getprogramName() + '/redeem-subscription']);
    } else if (type === 'login') {
      this.enabledModal = true;
    } else if (type === 'dash') {
      if (SharedService.getprogramName() === 'teenagers') {
        this.router.navigate(['/teenagers'])
      } else {
        this.router.navigate(['/' + SharedService.getprogramName() ]);
      }
    }
  }

  getClosemodalEvent() {
    this.getUserDetail();
    this.enabledModal = false;
  }

  getUserDetail() {
    let sub: any = localStorage.getItem('Subscriber');
    let login: any = localStorage.getItem("isloggedin");
    if (sub && sub === '1') {
      this.isSubscriber = true;
    } else {
      this.isSubscriber = false;
    }
    if (login && login === 'T') {
      this.email = localStorage.getItem('email');
      this.isLoggedIn = true;
    } else {
      this.isLoggedIn = false;
    }
  }

  getGiftCard() {
    let url: any = window.location.href;
    if (url.toString().includes('landing')) {
      return 'You have been given a gift subscription to the app.'
    }else {
      return this.isLoggedIn ? 'You have been given a Gift Card to subscribe to the HappierMe app.' : 'You have been given a Gift Card to subscribe to the HappierMe app. Begin by registering below.'
    }
  }

}
