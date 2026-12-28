import { Platform } from '@angular/cdk/platform';
import { Component, OnInit } from '@angular/core';
import { openSafeWindow } from '../../../../../shared/utils/safe-content.util';

@Component({
  selector: 'app-hwp-project',
  templateUrl: './hwp-project.page.html',
  styleUrls: ['./hwp-project.page.scss'],
})
export class HwpProjectPage implements OnInit {

  constructor(public platform: Platform) { }

  ngOnInit() {
  }

  getApp() {
    if (this.platform.IOS || this.platform.SAFARI) {
      openSafeWindow("https://apps.apple.com/in/app/humanwisdom/id1588535567");
    } else if (this.platform.ANDROID) {
      openSafeWindow("https://play.google.com/store/apps/details?id=io.humanwisdom.me&hl=en&gl=US");
    }
  }

}
