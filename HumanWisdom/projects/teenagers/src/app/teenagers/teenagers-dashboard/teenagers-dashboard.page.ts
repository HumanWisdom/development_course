import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SharedService } from '../../../../../shared/services/shared.service';
import { TeenagersService } from '../teenagers.service';
import { UntypedFormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { Router,ActivatedRoute } from '@angular/router';
import { Platform } from '@angular/cdk/platform';
// import { SocialAuthService, GoogleLoginProvider, FacebookLoginProvider } from 'angularx-social-login';
import { Constant } from '../../../../../shared/services/constant';
import { LogEventService } from '../../../../../shared/services/log-event.service';
import { AnalyticsEvents } from '../../../../../shared/services/analytics-events';
import { OnboardingService } from '../../../../../shared/services/onboarding.service';
import { CommonService } from '../../../../../shared/services/common.service';
import { openSafeWindow } from '../../../../../shared/utils/safe-content.util';

@Component({
  selector: 'app-dashboard',
  templateUrl: './teenagers-dashboard.page.html',
  styleUrls: ['./teenagers-dashboard.page.scss'],
})
export class TeenagersDashboardPage implements OnInit,AfterViewInit {
  @ViewChild('enablemodal') enablemodal: ElementRef;
  @ViewChild('closemodal') closemodal: ElementRef;
  @ViewChild('closerefermodal') closerefermodal: ElementRef;
  @ViewChild('enablecookiemodal') enablecookiemodal: ElementRef;
  @ViewChild('closecookiemodal') closecookiemodal: ElementRef;
  @ViewChild('actclosemodal') actclosemodal: ElementRef;
  @ViewChild('closepopup') closepopup: ElementRef;
  @ViewChild('enablepopup') enablepopup: ElementRef;
  @ViewChild('closetourmodal') closetourmodal: ElementRef;
  @ViewChild('enabletourmodal') enabletourmodal: ElementRef;

  public dasboardUrl = '/teenagers/teenager-dashboard';
  //get global settings here
  public text = 2
  public video = 3
  public audio = 4
  public question = 6
  public reflection = 5
  public feedbackSurvey = 7
  public moduleId = 7
  public userId = 100
  public userName: any
  public qrList: any
  public goToPage: any
  public saveUsername = JSON.parse(localStorage.getItem("saveUsername"))
  public loginResponse = JSON.parse(localStorage.getItem("loginResponse"))
  public points: any
  public daysVisited: any
  public timeSpent: any
  public percentage: any
  public bookmarks = []
  public resume = []
  public resumeLastvisited = [];
  public dashboardFeature = [];
  public bookmarkLength: any
  searchinp = '';
  public dash = false;
  public isSubscriber = false;
  public guideP = '50';
  searchResult = [];
  isEnableHam = true;
  public Subscriber: any
  public alertMsg: any
  public friendemail = ''
  public friendname = ''
  public name = ''
  public streak = ''
  // public sorrowandlossP
  public isloggedIn = false
  public x = []
  public isSubscribe = false
  public enablebanner = false;
  public modaldata = {}
  public firstpage = true;
  public secondpage = false;
  public thirdpage = false;
  public fourthpage = false;
  public fifthpage = false;
  public sixthpage = false;
  public activationCode: any = ''
  public countryCode: any = '';
  public email: any = '';
  public verificationCode: any;
  public loginpassword: any = '';
  public loginemail: any = '';
  public subthirdpage = false;
  public subfirstpage = true;
  public subsecondpage = false;
  public user: any
  public idToken: any
  public socialFirstName: any
  public socialLastName: any
  public socialEmail: any
  public yearormonth = ''
  public personalisedList = []
  public lifestoriesList = []
  public shortsList = []
  public sId: any
  hcwhP: any
  public moduleList = [];
  public exerciseNo: string = '';
  public Title: string = '';
  public day: string = '';
  public bullyingP: any
  public making_better_decisionsP: any
  public diversity_and_inclusionP: any
  public dealingwithdepressionP: any
  public externalapprovalP: any
  //static progress mapping
  public wisdomExerciseList = [];
  mediaAudio = "https://d1tenzemoxuh75.cloudfront.net"
  mediaVideo = "https://d1tenzemoxuh75.cloudfront.net"
  mediaPercent: any
  freeScreens = []
  currentList = [];
  maxExceriseCount = "12;";
  public YourTopicofChoice = [];
  public registrationForm: any;
  public isIos = false;
  public tourTotalIndex = 9;
  public tourIndex = 1;
  dashboardShorts = [];
    isFreeTrialEnable = false;
    public enableAlert:any=false;

  constructor(
    public router: Router, public service: TeenagersService, public services: OnboardingService,
    public cd: ChangeDetectorRef, public fb: UntypedFormBuilder,
    public platform: Platform,private route:ActivatedRoute,
    private commonService:CommonService,
    public logeventservice: LogEventService, private meta: Meta, private title: Title
  ) {
    // let remem = localStorage.getItem("remember")
    // if (remem === null || remem === 'F') {
    //   localStorage.setItem('isloggedin', 'F')
    //   localStorage.setItem('guest', 'T')
    // }
     localStorage.setItem("fromlandingpage", 'F')
    this.registrationForm = this.fb.group({
      fname: ['', [Validators.required, Validators.minLength(3)]],
      lname: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(3)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(3)]],
    }, { validator: this.PasswordValidator })

    this.getUserPreference();
    this.logeventservice.logEvent('view_adult-dashboard');
    localStorage.setItem('feelbetternow', 'F')
    setTimeout(() => {
      // this.getModuleList();
      // this.GetWisdomScreens();
    }, 1500);
    let app = localStorage.getItem("fromapp")
    if (app && app === 'T') {
      localStorage.setItem('acceptcookie', 'T');

      if (!localStorage.getItem('firstTimeTour')) {
        setTimeout(() => {
          this.enabletourmodal.nativeElement.click();
        }, 2000)
      }
    }
    if (this.platform.IOS) {
      localStorage.setItem('acceptcookie', 'T');

      if (!localStorage.getItem('firstTimeTour')) {
        setTimeout(() => {
          this.enabletourmodal.nativeElement.click();
        }, 2000)
      }
    }
    localStorage.setItem('curatedurl', 'F');
    localStorage.setItem('curated', 'F');
    this.route?.queryParams?.subscribe(params => {
      authtoken = params?.authtoken
    });
    let authtoken= '';
    try{
     authtoken = JSON.parse(localStorage.getItem("token"));
    }
    catch(e){
      authtoken = localStorage.getItem("token");
    }
    //  if(localStorage.getItem('appleLogin')=='T'){
    //   this.commonService.loginUrlSubs.subscribe(res=>{
    //     if(res){
    //       localStorage.setItem('appleLogin','F');
    //       this.commonService.loginSubjectUnsubscribe();
    //       this.router.navigate([res]);
    //     }
    //   })
    //  // this.commonService.verifyTokenAndHandleResponse(authtoken);
    // }
    const isProgrwamSwitch = localStorage.getItem('isProgrwamSwitch');
    if (authtoken || isProgrwamSwitch == 'T') {
      localStorage.setItem("IsProgramSwitch", "F");
      console.log("APPPLE LOGIN");
      this.services.setDataRecievedState(false);
      localStorage.setItem('socialLogin', 'T');
      this.service.verifytoken(authtoken).subscribe((res) => {
        if (res) {
          localStorage.setItem("email", res['Email'])
          localStorage.setItem("name", res['Name'])
          let namedata = localStorage.getItem('name').split(' ')
          localStorage.setItem("FnName", namedata[0])
          localStorage.setItem("LName", namedata[1] ? namedata[1] : '')
          console.log("ProgramSwitch");
          console.log(res['Subscriber']);
          localStorage.setItem("Subscriber", res['Subscriber']);
          this.isSubscriber = SharedService.isSubscriber();
          this.loginadult(res);
          this.services.setDataRecievedState(true);
          if(res["LastVisit"] &&  new Date(res["LastVisit"]).getDate()){
            if(new Date().getDate() > new Date(res["LastVisit"]).getDate()){
              SharedService.FirstLoginOfTheDay =true;
            }
            else 
            {
              SharedService.FirstLoginOfTheDay =false;
            }
            console.log(SharedService.FirstLoginOfTheDay)
          }
        } else {
          localStorage.setItem("email", 'guest@humanwisdom.me');
          localStorage.setItem("pswd", '12345');
          localStorage.setItem('guest', 'T');
          localStorage.setItem('isloggedin', 'F');
          this.services.setDataRecievedState(true);
        }
      }, error => {
        localStorage.setItem("email", 'guest@humanwisdom.me');
        localStorage.setItem("pswd", '12345');
        localStorage.setItem('guest', 'T');
        localStorage.setItem('isloggedin', 'F');

      },
      )
    } else {
      this.services.setDataRecievedState(true);
    }


    let ban = localStorage.getItem('enablebanner');
    if (ban === null || ban === 'T') {
      SharedService.enablebanner = true;
    } else {
      SharedService.enablebanner = false;
    }


    this.services.getCountry().subscribe((res: any) => {

      if (res['in_eu']) {
        this.countryCode = 'EUR'
      } else {
        this.countryCode = res['country_code_iso3']
      }
    },

      error => {
        console.log(error)
      },
      () => {
      });

    let sub: any = localStorage.getItem('Subscriber')
    let res = localStorage.getItem("isloggedin")
    if (sub && sub === '0' && res === 'T') {
      this.firstpage = false
      this.thirdpage = true;
      let namedata = localStorage.getItem('name').split(' ')
      this.modaldata['email'] = localStorage.getItem('email');
      this.modaldata['firstname'] = namedata[0];
      this.modaldata['lastname'] = namedata[1] ? namedata[1] : '';
    }

    // /carousel multiple items increment by 1 - c1_w33_01
    localStorage.setItem('cicd', 'T')
    let userid = localStorage.getItem('isloggedin');
    let rem = localStorage.getItem('remember');
    let guest = localStorage.getItem('guest');
    let nameupdate = localStorage.getItem(
      "nameupdate"
    );
    if (nameupdate) {
      this.name = nameupdate
    } else {
      this.name = localStorage.getItem('name')
    }
    localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
    localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
    localStorage.setItem("emailCode", 'F')
    localStorage.setItem('giftwisdom', 'F')
    if (userid === 'T') {
      this.isloggedIn = true;
    }
    this.getDashboardShorts();
    if (rem === 'T' || guest === 'T') {
      if (guest === 'T') {
        localStorage.setItem("email", 'guest@humanwisdom.me');
        localStorage.setItem("pswd", '12345');
      }
      let app = localStorage.getItem("fromapp")
      if (!app || app === 'F') {
        if (localStorage.getItem('socialLogin') !== 'T') {
          this.emaillogin()
        };
      } else if (app && app === 'T') {
        let authtoken = JSON.parse(localStorage.getItem("token"))
        this.fromapplogin(authtoken);
      }

    }

    if (localStorage.getItem("userId")) {
      this.userId = JSON.parse(localStorage.getItem("userId"))
    }

    // if (!rem || rem === 'F' && localStorage.getItem("isloggedin") === 'T') {
    //   this.getProgress();
    // }

    this.getLastvisitedScr();

    if (localStorage.getItem("Affreftoken") !== null) {
      let token = localStorage.getItem("Affreftoken");
      this.service.decrypt(token).subscribe((res: any) => {
        if (res) {
          localStorage.setItem("AffReferralCode", res)
        }
      })
    }

    if (this.isloggedIn) {
      this.encryptUserId();
    }


  }

  getAlertcloseEvent($event) {
      this.isFreeTrialEnable = false;
      if ($event == 'cancel') {
        this.enableAlert = false;
      }
      else if ($event == 'ok') {
        this.enableAlert = false;
        this.loginpage();
      }
      else {
        this.enableAlert = false;
          // this.loginpage();
      }
  }

  getDashboardShorts() {
    this.service.getDashboardShorts(this.isloggedIn).subscribe((res: any) => {
      this.dashboardShorts = res;
    })
  }

  encryptUserId() {
    this.service.encryptUserId(this.userId).subscribe((res: any) => {
      localStorage.setItem("shareToken", res)
    })
  }


  loginpage() {
    // $("#signuplogin").modal("hide");
    this.closepopup.nativeElement.click();
    localStorage.setItem('introoption', 'T')
    this.router.navigate(['/onboarding/login'])
  }

  getLastvisitedScr() {
    this.userId = SharedService.getUserId();
    this.service.GetLastVisitedScreen(this.userId)
      .subscribe(res => {
        if (res[0]?.ModuleId == 75) {
          res[0]['screenno'] = res[0]['screenno'].substring(0, res[0]['screenno'].length - 2)
        }
        this.resumeLastvisited = res;
      });
  }

  GetDashboardFeatures() {
    let id = localStorage.getItem('userPreference') ? localStorage.getItem('userPreference') : '1';
    this.service.GetDashboardFeature(id)
      .subscribe(res => {
        this.dashboardFeature = res;
      });
  }

  getclcickevent(event) {
    if (event === 'enablepopup') {
      this.enablepopup.nativeElement.click();
    }
  }

  signInWithApple() {
    const CLIENT_ID = "humanwisdom.web.service"
    const REDIRECT_API_URL = "https://www.humanwisdom.info/api/verifyAppleToken_html"


    window.open(
      `https://appleid.apple.com/auth/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_API_URL)}&response_type=code id_token&scope=name email&response_mode=form_post`,
      '_self'
    );

  }

  ngOnInit() {
    this.logeventservice.logEvent('view_homepage');
    localStorage.setItem('callAddtraction', "N");
    SharedService.isRoutedFromLogin = false;

    if (this.platform.IOS || this.platform.SAFARI || this.iOS()) {
      this.isIos = true;
    }


    this.title.setTitle('HappierMe App: Personal Growth & Self-Help')
    this.meta.updateTag({ property: 'title', content: 'HappierMe App: Personal Growth & Self-Help' })
    this.meta.updateTag({ property: 'description', content: 'Discover the ultimate tool for personal growth and self-help with the HappierMe app. Get daily inspiration, mindfulness practices, and effective techniques for managing anger and stress, building better relationships, improving self-esteem, overcoming addiction, thriving at work and in leadership, managing money and love, living with peace, dealing with death, handling criticism, navigating success and failure, making better decisions, and shaping opinions and beliefs.' })
    this.meta.updateTag({ property: 'keywords', content: 'human wisdom, app, personal growth, self-help, daily inspiration, mindfulness practices, anger management, stress management, relationships, self-esteem, addiction, work, workplace, leadership, money, love, food and health, living with peace, dealing with death, criticism, success and failure, decision making, opinions and beliefs' })


    this.dash = this.router.url.includes('adult-dashboard');
    // this.getuserDetail();
    setTimeout(() => {
      // this.getUsershorts()
      // this.getUserstories()
      this.GetDashboardFeatures();
      this.isSubscriber = SharedService.isSubscriber();
    }, 1000)

    if (localStorage.getItem('acceptcookie') === null) {
      setTimeout(() => {
        this.enablecookiemodal.nativeElement.click();
      }, 1000)
    } else {
      if (!localStorage.getItem('firstTimeTour')) {
        setTimeout(() => {
          this.enabletourmodal.nativeElement.click();
        }, 100)
      }
    }


    setTimeout(() => {
      let sub: any = localStorage.getItem('Subscriber');
      if (sub === '0') {
        this.isSubscribe = true;
      } else {
        this.isSubscribe = false;
      }

      // carousel multiple items increment by 1 - c1_w33
      // Add minus icon for collapse element which is open by default
      $('.c1_w33 .item').each(function () {
        let itemToClone = $(this);

        for (let i = 1; i < 3; i++) {
          itemToClone = itemToClone.next();

          // wrap around if at end of item collection
          if (!itemToClone.length) {
            itemToClone = $(this).siblings(':first');
          }

          // grab item, clone, add marker class, add to collection
          itemToClone.children(':first-child').clone()
            .addClass(`cloneditem-${i}`)
            .appendTo($(this));
        }
      });
      // /carousel multiple items increment by 1 - c1_w33

      // carousel multiple items increment by 1 - c2_w50
      // Add minus icon for collapse element which is open by default
      $('.c2_w50 .item').each(function () {
        let itemToClone = $(this);

        for (let i = 1; i < 2; i++) {
          itemToClone = itemToClone.next();

          // wrap around if at end of item collection
          if (!itemToClone.length) {
            itemToClone = $(this).siblings(':first');
          }

          // grab item, clone, add marker class, add to collection
          itemToClone.children(':first-child').clone()
            .addClass(`cloneditem-${i}`)
            .appendTo($(this));
        }
      });
      // /carousel multiple items increment by 1 - c2_w50

      // carousel multiple items increment by 1 - c3_w100
      // Add minus icon for collapse element which is open by default
      $('.c3_w100 .item').each(function () {
        let itemToClone = $(this);

        for (let i = 1; i < 1; i++) {
          itemToClone = itemToClone.next();

          // wrap around if at end of item collection
          if (!itemToClone.length) {
            itemToClone = $(this).siblings(':first');
          }

          // grab item, clone, add marker class, add to collection
          itemToClone.children(':first-child').clone()
            .addClass(`cloneditem-${i}`)
            .appendTo($(this));
        }
      });
      // /carousel multiple items increment by 1 - c3_w100

      // carousel multiple items increment by 1 - c1_w33_01
      // Add minus icon for collapse element which is open by default
      $('.c1_w33_01 .item').each(function () {
        let itemToClone = $(this);

        for (let i = 1; i < 6; i++) {
          itemToClone = itemToClone.next();

          // wrap around if at end of item collection
          if (!itemToClone.length) {
            itemToClone = $(this).siblings(':first');
          }

          // grab item, clone, add marker class, add to collection
          itemToClone.children(':first-child').clone()
            .addClass(`cloneditem-${i}`)
            .appendTo($(this));
        }
      });

    }, 3000)
    localStorage.setItem("pageaction", 'next');
  }

  getplaystore(event) {
    SharedService.enablebanner = false
  }


  closeTour() {
    localStorage.setItem('firstTimeTour', 'T');
  }

  continueTour() {
    this.closetourmodal.nativeElement.click();
    const driver = window['driver'].js.driver;
    let stepList = [
      {
        element: ".tour_hamburger",
        popover: {
          title: 'Menu',
          description: 'Explore our menu for more options.',
          side: "bottom"
        }
      },
      {
        element: ".tour_notification",
        popover: {
          title: 'Notifications',
          description: 'Find all your notifications here.',
          side: "bottom"
        }
      },
      {
        element: ".tour_fbn",
        popover: {
          title: 'Feel better now',
          description: 'Find breathing exercises, meditations and videos to feel better now.',
          side: "bottom"
        }
      },
      {
        element: ".tour_dp",
        popover: {
          title: 'Daily practice',
          description: 'Short exercises for better everyday living. Come back for new exercises everyday.',
          side: "top"
        }
      },
      {
        element: ".tour_eatid",
        popover: {
          title: 'Change your topic of choice',
          description: 'Choose from 8 broad topics to explore in depth.',
          side: "top"
        }
      },
      /* {
        element: ".tour_exercises",
        popover: {
          title: 'Exercises',
          description: 'Tiny, guided exercises to improve your self-awareness',
          side: "right"
        }
      }, */
      {
        element: ".tour_explore",
        popover: {
          title: 'Explore',
          description: 'Explore more resources for personal growth and inspiration.',
          side: "top"
        }
      },
      {
        element: ".tour_journal",
        popover: {
          title: 'Journal',
          description: 'Your private journal with Guided journaling (visible only to you).',
          side: "top"
        }
      },
      {
        element: ".tour_forum",
        popover: {
          title: 'Forum',
          description: 'Join our community discussions. Ask a coach a question.',
          side: "top"
        },
      },
      {
        element: ".tour_profile",
        popover: {
          title: 'Profile',
          description: 'Please update your profile to help us serve you better.',
          side: "top"
        },
      },
      {
        element: ".tour_intro",
        popover: {
          title: 'Begin Here',
          description: 'Begin with this guide to HappierMe. Explore the app for free. Start your free trial to unlock the full app. Cancel anytime.',
          side: "bottom"
        }
      },
    ];



    if (!this.isloggedIn) {
      this.tourTotalIndex = 7;
      stepList.splice(1, 1);
      stepList.splice(7, 1);
    }

    const driverObj = driver({
      onNextClick: () => {
        localStorage.setItem('firstTimeTour', 'T');
        this.tourIndex++;
        if (this.tourIndex > this.tourTotalIndex) {
          document.body.classList.remove('overflow_hidden');
          document.body.classList.add('overflow_auto');
          this.tourIndex = 1;
          this.services.setEnableTour(false);
        }
        driverObj.moveNext();
      },
      onPrevClick: () => {
        this.tourIndex--;
        driverObj.movePrevious();
        document.body.classList.remove('overflow_auto');
        document.body.classList.add('overflow_hidden');
        this.services.setEnableTour(true);
      },
      onCloseClick: () => {
        localStorage.setItem('firstTimeTour', 'T');
        this.tourIndex = 1;
        document.body.classList.remove('overflow_hidden');
        document.body.classList.add('overflow_auto');
        this.services.setEnableTour(false);
        driverObj.destroy();
      },
      allowClose: false,
      showButtons: [
        'next',
        //'previous',
        'close',
      ],
      nextBtnText: 'Next',
      //prevBtnText: 'Prev',
      doneBtnText: 'Done',
      showProgress: true,
      steps: stepList
    });

    driverObj.drive();

    this.services.setEnableTour(true);

    document.body.classList.remove('overflow_auto');
    document.body.classList.add('overflow_hidden');

  }

  getUserPreference() {
    this.service.getUserpreference().subscribe((res) => {
      let perd = this.service.getperList();
      this.personalisedList = []
      if (res) {
        localStorage.setItem('userPreference', res);

        perd.forEach((r) => {
          if (res === r.id) {
            r['active'] = true;
            this.personalisedList.push(r);
          } else {
            r['active'] = false;
            this.personalisedList.push(r);
          }
        })
        this.YourTopicofChoice = this.personalisedList.filter((d) => d['active']);
      }
    })
  }

  wisdomshortsclick(url) {
    this.router.navigate([url])
  }


  youtube(link) {
    this.router.navigate(['/teenagers/curated/youtubelink', link])
  }


  // solving global problems
  solving_global_problems(url, id) {
    this.service.clickModule(id, this.userId)
      .subscribe(res => {
        localStorage.setItem('activemoduleid', id);
        localStorage.setItem('moduleId', id);
        this.router.navigate([url])
        localStorage.setItem("supportwisdomstories", JSON.stringify(res['scenarios']))
      },
        error => {
          console.log(error)
        },
        () => {

        })
  }
  // /solving global problems

  carouselclick() {
    let videoPlayer: HTMLVideoElement = <HTMLVideoElement>document.getElementById('humanwisdomvideo')
    videoPlayer.pause()
  }

acceptCookies() {
  localStorage.setItem('acceptcookie', 'T');
  this.closecookiemodal.nativeElement.click();

  // Tutorial can repeat on every Accept
  setTimeout(() => {
    this.enabletourmodal.nativeElement.click();
  }, 200); // 200ms ensures the cookie modal fully closes
}

closeCookies() {
  this.closecookiemodal.nativeElement.click();

  // Tutorial only once per session on Close
  if (!sessionStorage.getItem('tutorialShown')) {
    setTimeout(() => {
      this.enabletourmodal.nativeElement.click();
      sessionStorage.setItem('tutorialShown', 'Y');
    }, 200);
  }
}

  subscribenow() {

  }

  get fname() {
    return this.registrationForm.get('fname')
  }
  get lname() {
    return this.registrationForm.get('lname')
  }
  get emailvalid() {
    return this.registrationForm.get('email')
  }
  get passwordvalid() {
    return this.registrationForm.get('password')
  }
  get confirmpasswordvalid() {
    return this.registrationForm.get('confirmPassword')
  }

  PasswordValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password')
    const confirmPassword = control.get('confirmPassword')
    if (password.pristine || confirmPassword.pristine)
      return null
    return password && confirmPassword && password.value != confirmPassword.value ?
      { 'misMatch': true } : null

  }

  googleLogin(d = '') {
    // this.authService.signIn(GoogleLoginProvider.PROVIDER_ID);
    // this.authService.authState.subscribe((user) => {
    //   this.user = user;
    //   this.idToken = user.idToken
    //   this.socialFirstName = user.firstName
    //   this.socialLastName = user.lastName
    //   this.socialEmail = user.email

    //   this.services.verifyGoogle({
    //     "TokenID": this.idToken,
    //     "FName": this.socialFirstName,
    //     "LName": this.socialLastName,
    //     "Email": this.socialEmail,
    //     "VCode": "",
    //     "Pwd": ""
    //   })
    //     .subscribe(res => {

    //       if (res) {

    //         this.firstpage = false
    //         this.fifthpage = false
    //         this.thirdpage = true
    //         this.loginResponse = res
    //         localStorage.setItem('guest', 'F');
    //         localStorage.setItem("remember", 'T')
    //         localStorage.setItem('socialLogin', 'T');
    //         localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
    //         localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
    //         localStorage.setItem("video", JSON.stringify(this.video))
    //         localStorage.setItem("audio", JSON.stringify(this.audio))
    //         localStorage.setItem('btnclick', 'F')
    //         localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    //         sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    //         localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
    //         localStorage.setItem("Subscriber", this.loginResponse.Subscriber)
    //         localStorage.setItem("userId", JSON.stringify(this.userId))
    //         localStorage.setItem("email", this.socialEmail)
    //         localStorage.setItem("FnName", this.socialFirstName)
    //         localStorage.setItem("RoleID", JSON.stringify(res.RoleID))
    //         localStorage.setItem("LName", this.socialLastName)
    //         localStorage.setItem("pswd", '')
    //         localStorage.setItem("name", this.loginResponse.Name)
    //         localStorage.setItem("first", 'T')
    //         let namedata = localStorage.getItem('name').split(' ')
    //         this.modaldata['email'] = localStorage.getItem('email');
    //         this.modaldata['firstname'] = namedata[0];
    //         this.modaldata['lastname'] = namedata[1] ? namedata[1] : '';
    //         if (parseInt(this.loginResponse.UserId) == 0) {
    //           // this.showAlert=true
    //           // window.alert('You have enetered wrong credentials. Please try again.')
    //           // this.email=""
    //           // this.password=""
    //         }
    //         else {
    //           // this.showAlert=false
    //           this.userId = this.loginResponse.UserId
    //           this.userName = this.loginResponse.Name
    //           localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    //           sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    //           localStorage.setItem("userId", JSON.stringify(this.userId))
    //           localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
    //           if (this.saveUsername == true) {
    //             localStorage.setItem("userId", JSON.stringify(this.userId))
    //             localStorage.setItem("userEmail", JSON.stringify(this.socialEmail))
    //             localStorage.setItem("userName", JSON.stringify(this.userName))
    //           }
    //           else {
    //             sessionStorage.setItem("userId", JSON.stringify(this.userId))
    //             sessionStorage.setItem("userEmail", JSON.stringify(this.socialEmail))
    //             sessionStorage.setItem("userName", JSON.stringify(this.userName))
    //           }
    //           let acceptCookie = localStorage.getItem('activeCode');
    //           let subscribePage = localStorage.getItem('subscribepage');
    //           if (acceptCookie === 'T' || subscribePage === 'T') {
    //             localStorage.setItem("isloggedin", 'T')
    //             if (acceptCookie === 'T') {
    //               localStorage.setItem("activeCode", 'F')
    //             }
    //             if (subscribePage === 'T') {
    //               localStorage.setItem("subscribepage", 'F')
    //             }
    //           } else {
    //             localStorage.setItem("isloggedin", 'T')
    //           }
    //         }
    //         if (d === 'journal') {
    //           window.location.reload();
    //         }
    //       }

    //     })
    // },
    //   error => console.log(error),
    //   () => {

    //   });
  }


  fbLogin(d = '') {
    // this.authService.signIn(FacebookLoginProvider.PROVIDER_ID);
    // this.authService.authState.subscribe((user) => {
    //   // this.user = user;
    //   this.user = user;
    //   this.idToken = user.authToken
    //   this.socialFirstName = user.firstName
    //   this.socialLastName = user.lastName
    //   this.socialEmail = user.email
    //   if (user.email !== undefined) {
    //     this.services.verifyFb({
    //       "TokenID": this.idToken,
    //       "FName": this.socialFirstName,
    //       "LName": this.socialLastName,
    //       "Email": this.socialEmail,
    //       "VCode": "",
    //       "Pwd": ""
    //     })
    //       .subscribe(res => {

    //         if (res) {
    //           this.firstpage = false
    //           this.fifthpage = false
    //           this.thirdpage = true
    //           this.loginResponse = res
    //           localStorage.setItem('socialLogin', 'T');
    //           localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
    //           localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
    //           localStorage.setItem("video", JSON.stringify(this.video))
    //           localStorage.setItem("audio", JSON.stringify(this.audio))
    //           localStorage.setItem("remember", 'T')
    //           localStorage.setItem('guest', 'F');
    //           localStorage.setItem('btnclick', 'F')
    //           localStorage.setItem("FnName", this.socialFirstName)
    //           localStorage.setItem("LName", this.socialLastName)
    //           localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    //           sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    //           localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
    //           localStorage.setItem("Subscriber", this.loginResponse.Subscriber)
    //           localStorage.setItem("userId", JSON.stringify(this.userId))
    //           localStorage.setItem("RoleID", JSON.stringify(res.RoleID))
    //           localStorage.setItem("email", this.socialEmail)
    //           localStorage.setItem("pswd", '')
    //           localStorage.setItem("name", this.loginResponse.Name)
    //           localStorage.setItem("first", 'T')
    //           let namedata = localStorage.getItem('name').split(' ')
    //           this.modaldata['email'] = localStorage.getItem('email');
    //           this.modaldata['firstname'] = namedata[0];
    //           this.modaldata['lastname'] = namedata[1] ? namedata[1] : '';
    //           if (parseInt(this.loginResponse.UserId) == 0) {
    //             // this.showAlert=true
    //             // window.alert('You have enetered wrong credentials. Please try again.')
    //             // this.email=""
    //             // this.password=""

    //           }
    //           else {
    //             // this.showAlert=false
    //             this.userId = this.loginResponse.UserId
    //             this.userName = this.loginResponse.Name
    //             localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    //             sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    //             localStorage.setItem("userId", JSON.stringify(this.userId))
    //             localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
    //             if (this.saveUsername == true) {
    //               localStorage.setItem("userId", JSON.stringify(this.userId))
    //               localStorage.setItem("userEmail", JSON.stringify(this.socialEmail))
    //               localStorage.setItem("userName", JSON.stringify(this.userName))
    //             }
    //             else {
    //               sessionStorage.setItem("userId", JSON.stringify(this.userId))
    //               sessionStorage.setItem("userEmail", JSON.stringify(this.socialEmail))
    //               sessionStorage.setItem("userName", JSON.stringify(this.userName))
    //             }
    //             let acceptCookie = localStorage.getItem('activeCode');
    //             let subscribePage = localStorage.getItem('subscribepage');
    //             if (acceptCookie === 'T' || subscribePage === 'T') {
    //               localStorage.setItem("isloggedin", 'T')
    //               if (acceptCookie === 'T') {
    //                 localStorage.setItem("activeCode", 'F')
    //               }
    //               if (subscribePage === 'T') {
    //                 localStorage.setItem("subscribepage", 'F')
    //               }
    //               if (d === 'journal') {
    //                 window.location.reload();
    //               } else {
    //                 this.router.navigate(['/onboarding/add-to-cart'])
    //               }
    //             } else {
    //               localStorage.setItem("isloggedin", 'T')
    //               if (d === 'journal') {
    //                 window.location.reload();
    //               } else {
    //                 this.router.navigate(['/teenagers/adult-dashboard'])
    //               }
    //             }

    //           }
    //           if (d === 'journal') {
    //             window.location.reload();
    //           }
    //         }

    //       })
    //   } else {
    //     window.alert('Please ensure that you use an email based authentication with your Auth provider or try another method')
    //   }
    // });

  }

  signup() {
    this.services.addUser({
      "FName": this.registrationForm.get('fname').value,
      "Lname": this.registrationForm.get('lname').value,
      "Email": this.registrationForm.get('email').value,
      "Pwd": this.registrationForm.get('password').value,
    })
      .subscribe(res => {
        if (res > 0) {
          this.userId = res
          this.email = this.registrationForm.get('email').value
          this.firstpage = false;
          this.secondpage = true;
        }
      },
        error => {
          window.alert(error.error.Message)
        },
        () => {
        }
      )
  }

  addZero(i) {
    if (i < 10) {
      i = "0" + i;
    }
    return i;
  }

  getcode(value) {
    this.activationCode = value;
  }

  verifyactkey() {
    this.service.verifyactkey(this.activationCode)
      .subscribe(
        res => {
          if (res) {
            this.yearormonth = res
            this.subthirdpage = false
            this.subfirstpage = false
            this.subsecondpage = true;
          } else {
            this.subsecondpage = false;
            this.subthirdpage = true
          }
        },
        error => {
          console.log(error);
          this.subsecondpage = false;
          this.subthirdpage = true
        },
        () => {
        }
      )
  }

  submitcode() {
    this.services.verifyActivationKey(this.activationCode, this.userId, this.countryCode)
      .subscribe(
        res => {
          if (res) {
            let code: any = 1
            localStorage.setItem('Subscriber', code)
            this.subthirdpage = false;
            this.subsecondpage = false;
            this.thirdpage = false;
            this.subfirstpage = true;
            this.sixthpage = true;
          } else {
          }
        },
        error => {
          console.log(error);
        },
        () => {
        }
      )
  }


  already(value) {
    if (value === 'home') {
      this.actclosemodal.nativeElement.click()
      let userid = localStorage.getItem('isloggedin');
      if (userid === 'T') {
        window.location.reload();
      }
    } else if (value === 'login') {
      this.firstpage = false;
      this.fourthpage = false;
      this.thirdpage = false;
      this.fifthpage = true;
    } else if (value === 'register') {
      this.firstpage = true;
      this.secondpage = false;
      this.fifthpage = false
    }
  }

  verifyCode() {
    this.services.verifyCode({
      "Email": this.registrationForm.get('email').value,
      "VCode": this.verificationCode
    })
      .subscribe(res => {

        if (res > 0) {
          localStorage.setItem("email", this.registrationForm.get('email').value)
          localStorage.setItem("pswd", this.registrationForm.get('password').value)
          this.emaillogin('second')
        }
      }, (err) => {
        window.alert(err.error['Message'])
      })
  }

  resendotp() {
    this.service.resendotp(this.userId)
      .subscribe(() => {
      }, (err) => {
        console.log(err);
      })

  }


  opennewTab() {
    openSafeWindow('/teenagers/cookies-policy');
  }

  socialLogin() {
    let socialFirstName = localStorage.getItem("FnName");
    let socialLastName = localStorage.getItem("LName");
    let socialEmail = localStorage.getItem("email");
  this.services.socialLearner({
      "FnName": socialFirstName,
      "LName": socialLastName,
      "Email": socialEmail
    })
      .subscribe(
        res => {
          this.loginResponse = res
          this.userId = res.UserId
          localStorage.setItem('guest', 'F');
          localStorage.setItem("remember", 'T')
          localStorage.setItem('socialLogin', 'T');
          localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
          localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
          localStorage.setItem("video", JSON.stringify(this.video))
          localStorage.setItem("audio", JSON.stringify(this.audio))
          localStorage.setItem('btnclick', 'F')
          localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
          localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
          localStorage.setItem("Subscriber", this.loginResponse.Subscriber)
          localStorage.setItem("userId", JSON.stringify(this.userId))
          localStorage.setItem("email", this.socialEmail)
          localStorage.setItem("FnName", this.socialFirstName)
          localStorage.setItem("RoleID", JSON.stringify(res.RoleID))
          localStorage.setItem("LName", this.socialLastName)
          localStorage.setItem("pswd", '')
          localStorage.setItem("name", this.loginResponse.Name)
          localStorage.setItem("first", 'T')
          if (res.Subscriber === 0) {
            this.isSubscribe = true;
          }

          localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
          localStorage.setItem("email", socialEmail)
          localStorage.setItem("pswd", '')
          let nameupdate = localStorage.getItem(
            "nameupdate"
          );
          if (nameupdate) {
            this.name = nameupdate
          } else {
            this.name = res.Name
          }
          this.streak = res.Streak

          // this.getProgress()
          // this.freescreens();
          localStorage.setItem("text", JSON.stringify(this.text))
          localStorage.setItem("video", JSON.stringify(this.video))
          localStorage.setItem("audio", JSON.stringify(this.audio))
          localStorage.setItem("moduleId", JSON.stringify(this.moduleId))
          localStorage.setItem("question", JSON.stringify(this.question))
          localStorage.setItem("reflection", JSON.stringify(this.reflection))
          localStorage.setItem("feedbackSurvey", JSON.stringify(this.feedbackSurvey))
          this.userId = JSON.parse(localStorage.getItem("userId"))
          this.Subscriber = localStorage.getItem('Subscriber')
          this.cd.detectChanges();
          localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
          localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
          if (localStorage.getItem("token") && (this.saveUsername == true)) {
            this.userId = JSON.parse(localStorage.getItem("userId"))
            this.userName = JSON.parse(localStorage.getItem("userName"))
          }
          else {
            this.userId = JSON.parse(sessionStorage.getItem("userId"))
            this.userName = JSON.parse(sessionStorage.getItem("userName"))

          }
          // this.getBookmarks()
          if (res.UserId == 0) {

          }
          else {
            this.userId = res.UserId
            this.userName = res.Name
            sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
            localStorage.setItem("userId", JSON.stringify(this.userId))
            localStorage.setItem("token", JSON.stringify(res.access_token))
            if (this.saveUsername == true) {
              localStorage.setItem("userId", JSON.stringify(this.userId))
              localStorage.setItem("userEmail", JSON.stringify(socialEmail))
              localStorage.setItem("userName", JSON.stringify(this.userName))

            }
            else {
              sessionStorage.setItem("userId", JSON.stringify(this.userId))
              sessionStorage.setItem("userEmail", JSON.stringify(socialEmail))
              sessionStorage.setItem("userName", JSON.stringify(this.userName))
            }
          }
        },
        error => { console.log(error) },
        () => {
        }
      )
  }

  loginadult(res) {
    this.loginResponse = res
    let NoOfVisits = this.loginResponse.NoOfVisits
    this.userId = res.UserId
    if (res.Subscriber === 0) {
      this.isSubscribe = true;
    }
    let guest = localStorage.getItem('guest');
    // if (guest === 'T') localStorage.setItem('guest', 'F')
    if (res['Email'] === "guest@humanwisdom.me") localStorage.setItem('guest', 'T')
    else localStorage.setItem("guest", 'F')

    sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    localStorage.setItem("token", JSON.stringify(res.access_token))
    localStorage.setItem("Subscriber", res.Subscriber)
    localStorage.setItem("userId", JSON.stringify(this.userId))
    localStorage.setItem("email", res['Email'])
    localStorage.setItem("name", res.Name)
    let nameupdate = localStorage.getItem(
      "nameupdate"
    );
    if (nameupdate) {
      this.name = nameupdate
    } else {
      this.name = res.Name
    }
    this.streak = res.Streak

    let namedata = localStorage.getItem('name').split(' ')
    this.modaldata['email'] = localStorage.getItem('email');
    this.modaldata['firstname'] = namedata[0];
    this.modaldata['lastname'] = namedata[1] ? namedata[1] : '';
    // this.getProgress()
    // this.freescreens();
    localStorage.setItem("text", JSON.stringify(this.text))
    localStorage.setItem("video", JSON.stringify(this.video))
    localStorage.setItem("audio", JSON.stringify(this.audio))
    localStorage.setItem("moduleId", JSON.stringify(this.moduleId))
    localStorage.setItem("question", JSON.stringify(this.question))
    localStorage.setItem("reflection", JSON.stringify(this.reflection))
    localStorage.setItem("feedbackSurvey", JSON.stringify(this.feedbackSurvey))
    this.userId = JSON.parse(localStorage.getItem("userId"))
    this.Subscriber = localStorage.getItem('Subscriber')
    this.cd.detectChanges();
    localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
    localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
    let isRoutedFromLogin = NoOfVisits.toString() === '1' ? true : false;
    if (localStorage.getItem("token") && (this.saveUsername == true)) {
      this.userId = JSON.parse(localStorage.getItem("userId"))
      this.userName = JSON.parse(localStorage.getItem("userName"))
    }
    else {
      this.userId = JSON.parse(sessionStorage.getItem("userId"))
      this.userName = JSON.parse(sessionStorage.getItem("userName"))
    }
    // this.getBookmarks()
    if (res.UserId == 0) {
    }
    else {
      this.userId = res.UserId
      this.userName = res.Name
      sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
      localStorage.setItem("userId", JSON.stringify(this.userId))
      localStorage.setItem("token", JSON.stringify(res.access_token))
      if(isRoutedFromLogin){
        this.commonService.loginSubject(`${SharedService.getprogramName()}/changetopic`);
      }else{
        this.commonService.loginSubject(`${SharedService.getprogramName()}/repeat-user`);
      }
      if (this.saveUsername == true) {
        localStorage.setItem("userId", JSON.stringify(this.userId))
        localStorage.setItem("userEmail", JSON.stringify(res.Email))
        localStorage.setItem("userName", JSON.stringify(this.userName))

      } else {
        sessionStorage.setItem("userId", JSON.stringify(this.userId))
        sessionStorage.setItem("userEmail", JSON.stringify(res.Email))
        sessionStorage.setItem("userName", JSON.stringify(this.userName))
      }

    }

  }


  emaillogin(val = '') {
    let email = val === '' || val === 'second' ? localStorage.getItem("email") : this.loginemail;
    let password = val === '' || val === 'second' ? localStorage.getItem("pswd") : this.loginpassword;
    this.services.emailLogin(email, password)
      .subscribe(
        res => {//
          if (val === 'act') {
            localStorage.setItem("isloggedin", 'T')
            localStorage.setItem("remember", 'T')
            this.fifthpage = false;
            this.thirdpage = true;
          } else if (val === 'second') {
            localStorage.setItem("isloggedin", 'T')
            localStorage.setItem("remember", 'T')
            this.secondpage = false;
            this.thirdpage = true;
          }
          this.loginResponse = res
          this.userId = res.UserId
          if (res.Subscriber === 0) {
            this.isSubscribe = true;
          }
          let guest = localStorage.getItem('guest');
          // if (guest === 'T') localStorage.setItem('guest', 'F')
          if (res['Email'] === "guest@humanwisdom.me") localStorage.setItem('guest', 'T')
          else localStorage.setItem("guest", 'F')
          sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
          localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
          localStorage.setItem("token", JSON.stringify(res.access_token))
          localStorage.setItem("Subscriber", res.Subscriber)
          localStorage.setItem("userId", JSON.stringify(this.userId))
          localStorage.setItem("email", email)
          localStorage.setItem("pswd", password)
          localStorage.setItem("name", res.Name)
          let nameupdate = localStorage.getItem(
            "nameupdate"
          );
          if (nameupdate) {
            this.name = nameupdate
          } else {
            this.name = res.Name
          }
          this.streak = res.Streak

          let namedata = localStorage.getItem('name').split(' ')
          this.modaldata['email'] = localStorage.getItem('email');
          this.modaldata['firstname'] = namedata[0];
          this.modaldata['lastname'] = namedata[1] ? namedata[1] : '';
          // this.getProgress()
          // this.freescreens();
          localStorage.setItem("text", JSON.stringify(this.text))
          localStorage.setItem("video", JSON.stringify(this.video))
          localStorage.setItem("audio", JSON.stringify(this.audio))
          localStorage.setItem("moduleId", JSON.stringify(this.moduleId))
          localStorage.setItem("question", JSON.stringify(this.question))
          localStorage.setItem("reflection", JSON.stringify(this.reflection))
          localStorage.setItem("feedbackSurvey", JSON.stringify(this.feedbackSurvey))
          this.userId = JSON.parse(localStorage.getItem("userId"))
          this.Subscriber = localStorage.getItem('Subscriber')
          this.cd.detectChanges();
          localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
          localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
          if (localStorage.getItem("token") && (this.saveUsername == true)) {
            this.userId = JSON.parse(localStorage.getItem("userId"))
            this.userName = JSON.parse(localStorage.getItem("userName"))
          }
          else {
            this.userId = JSON.parse(sessionStorage.getItem("userId"))
            this.userName = JSON.parse(sessionStorage.getItem("userName"))

          }
          //this.getBookmarks()
          setTimeout(() => {
            // this.getProgress()
            // this.freescreens();
            // this.getBookmarks()
          }, 1000);

          if (res.UserId == 0) {

          }
          else {
            this.userId = res.UserId
            this.userName = res.Name
            sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
            localStorage.setItem("userId", JSON.stringify(this.userId))
            localStorage.setItem("token", JSON.stringify(res.access_token))
            if (this.saveUsername == true) {
              localStorage.setItem("userId", JSON.stringify(this.userId))
              localStorage.setItem("userEmail", JSON.stringify(email))
              localStorage.setItem("userName", JSON.stringify(this.userName))
            }
            else {
              sessionStorage.setItem("userId", JSON.stringify(this.userId))
              sessionStorage.setItem("userEmail", JSON.stringify(email))
              sessionStorage.setItem("userName", JSON.stringify(this.userName))
            }
          }
        },
        error => { console.log(error) },
        () => {
        }
      )
  }


  fromapplogin(token) {
    this.services.setDataRecievedState(false);
    this.service.verifytoken(token)
      .subscribe(
        res => {//
          this.loginResponse = res
          this.userId = this.loginResponse.UserId
          if (this.loginResponse.Subscriber === 0) {
            this.isSubscribe = true;
          }
          let guest = localStorage.getItem('guest');
          if (guest === 'T') localStorage.setItem('guest', 'F')
          sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
          localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
          localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
          localStorage.setItem("Subscriber", this.loginResponse.Subscriber)
          localStorage.setItem("userId", JSON.stringify(this.userId))
          localStorage.setItem("name", this.loginResponse.Name)
          let nameupdate = localStorage.getItem(
            "nameupdate"
          );
          localStorage.setItem("email", res['Email'])
          localStorage.setItem("name", res['Name'])
          let namedata = localStorage.getItem('name').split(' ')
          localStorage.setItem("FnName", namedata[0])
          localStorage.setItem("LName", namedata[1] ? namedata[1] : '')
          localStorage.setItem("Subscriber", res['Subscriber']);
          this.isSubscriber = SharedService.isSubscriber();
          this.services.setDataRecievedState(true);
          if (nameupdate) {
            this.name = nameupdate
          } else {
            this.name = this.loginResponse.Name
          }
          this.streak = this.loginResponse.Streak

          // this.getProgress()
          // this.freescreens();
          localStorage.setItem("text", JSON.stringify(this.text))
          localStorage.setItem("video", JSON.stringify(this.video))
          localStorage.setItem("audio", JSON.stringify(this.audio))
          localStorage.setItem("moduleId", JSON.stringify(this.moduleId))
          localStorage.setItem("question", JSON.stringify(this.question))
          localStorage.setItem("reflection", JSON.stringify(this.reflection))
          localStorage.setItem("feedbackSurvey", JSON.stringify(this.feedbackSurvey))
          this.userId = JSON.parse(localStorage.getItem("userId"))
          this.Subscriber = localStorage.getItem('Subscriber')
          this.cd.detectChanges();
          localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
          localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
          if (localStorage.getItem("token") && (this.saveUsername == true)) {
            this.userId = JSON.parse(localStorage.getItem("userId"))
            this.userName = JSON.parse(localStorage.getItem("userName"))
          }
          else {
            this.userId = JSON.parse(sessionStorage.getItem("userId"))
            this.userName = JSON.parse(sessionStorage.getItem("userName"))

          }
          // this.getBookmarks()
          if (this.loginResponse.UserId == 0) {
          }
          else {
            this.userId = this.loginResponse.UserId
            this.userName = this.loginResponse.Name
            sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
            localStorage.setItem("userId", JSON.stringify(this.userId))
            localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
            if (this.saveUsername == true) {
              localStorage.setItem("userId", JSON.stringify(this.userId))
              localStorage.setItem("userName", JSON.stringify(this.userName))
            }
            else {
              sessionStorage.setItem("userId", JSON.stringify(this.userId))
              sessionStorage.setItem("userName", JSON.stringify(this.userName))
            }
          }
        },
        error => { console.log(error) },
        () => {
        }
      )
  }

  enableDailypopup() {

    this.service.adminPopup().subscribe((res) => {
      this.alertMsg = res;
      let olddate = localStorage.getItem("getalertdate")
      if (olddate !== null) {
        let date1: any = new Date(olddate);
        let date2: any = new Date();
        const diffTime = Math.abs(date2 - date1);
        const diffDays: any = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (parseInt(diffDays) >= 7) {
          localStorage.setItem("getalertdate", new Date().toDateString())
          this.enablemodal.nativeElement.click();
        }
      } else {
        localStorage.setItem("getalertdate", new Date().toDateString())
        this.enablemodal.nativeElement.click();
      }
    }, error => {
      if (error.error['Message'] === 'Not generated') {
        this.alertMsg = '';
      }
      console.log(error)
    })
  }

  getrenew() {
    this.closemodal.nativeElement.click()
  }

  closeplaystore() {
    SharedService.enablebanner = false;
  }

  submitrefer() {
    let data = {
      "UserId": this.userId,
      "FriendName": this.friendname,
      "FriendEmail": this.friendemail,
      "ConvertedDate": '',
    }
    this.service.referfrd(data).subscribe(() => {

      this.closerefermodal.nativeElement.click()
    })
  }

  logout() {
    // localStorage.clear();
    localStorage.setItem('isloggedin', 'F')
    localStorage.setItem('guest', 'T')
    this.router.navigate(['/onboarding/login'])
  }

  friendName(value) {
    this.friendname = value;
  }

  closerefer() {
    this.closerefermodal.nativeElement.click()
  }

  getLogin() {
    localStorage.setItem('btnclick', 'T')
    this.router.navigate(['/teenagers/onboarding/login', { queryParams: { email: '' } }])
  }

  friendEmail(value) {
    let regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (value.match(regexEmail)) {
      this.friendemail = value;
    } else {
      this.friendemail = '';
    }
  }


  routeResume(r, enableLastVisited = false) {
    let id = '', url = '', screenNo = '';
    if (enableLastVisited) {
      id = this.resumeLastvisited.length !== 0 ? this.resumeLastvisited[0]['ModuleId'].toString() : '23';
      url = this.resumeLastvisited.length !== 0 ? this.resumeLastvisited[0]['ModuleUrl'].toString() : '/teenagers/happiness/';
      this.service.setmoduleID(id, url, url);
    }

    localStorage.setItem("pageaction", 'next');
    /* switch (id) {
      case "07": {
        this.service.setmoduleID(id, '/teenagers/comparison', '/teenagers/comparison/s111001');
        break
      }
      case "14": {
        this.service.setmoduleID(id, '/teenagers/anger', '/teenagers/anger/s118001');
        break
      }
      case "15": {
        this.service.setmoduleID(id, '/teenagers/conditioning', '/teenagers/conditioning/s105001');
        break
      }
      case "16": {
        this.service.setmoduleID(id, '/teenagers/criticism', '/teenagers/criticism/s136001');
        break
      }
      case "17": {
        this.service.setmoduleID(id, '/teenagers/self-esteem', '/teenagers/self-esteem/s126001');
        break
      }
      case "18": {
        this.service.setmoduleID(id, '/teenagers/emotional-needs', '/teenagers/emotional-needs/s120001');
        break
      }
      case "19": {
        this.service.setmoduleID(id, '/teenagers/fear-anxiety', '/teenagers/fear-anxiety/s112001');
        break
      }
      case "20": {
        this.service.setmoduleID(id, '/teenagers/pleasure', '/teenagers/pleasure/s124001');
        break
      }
      case "21": {
        this.service.setmoduleID(id, '/teenagers/identity', '/teenagers/identity/s119001');
        break
      }
      case "22": {
        this.service.setmoduleID(id, '/teenagers/meditation', '/teenagers/meditation/s109001');
        break
      }
      case "23": {
        this.service.setmoduleID(id, '/teenagers/happiness', '/teenagers/happiness/s23001');
        break
      }
      case "25": {
        this.service.setmoduleID(id, '/teenagers/self-image', '/teenagers/self-image/s25001');
        break
      }
      case "26": {
        this.service.setmoduleID(id, '/teenagers/benefits-of-enquiry', '/teenagers/benefits-of-enquiry/s26001');
        break
      }
      case "27": {
        this.service.setmoduleID(id, '/teenagers/discovering-wisdom', '/teenagers/discovering-wisdom/s27001');
        break
      }
      case "28": {
        this.service.setmoduleID(id, '/teenagers/nature', '/teenagers/nature/s28001');
        break
      }
      case "29": {
        this.service.setmoduleID(id, '/teenagers/breathing', '/teenagers/breathing/s29000');
        break
      }
      case "30": {
        this.service.setmoduleID(id, '/teenagers/noticing-thoughts', '/teenagers/noticing-thoughts/s30001');
        break
      }
      case "32": {
        this.service.setmoduleID(id, '/teenagers/benefits-of-wisdom', '/teenagers/benefits-of-wisdom/s32001');
        break
      }
      case "33": {
        this.service.setmoduleID(id, '/teenagers/five-circles', '/teenagers/five-circles/s33001');
        break
      }
      case "34": {
        this.service.setmoduleID(id, '/teenagers/key-ideas', '/teenagers/key-ideas/s34001');
        break
      }
      case "35": {
        this.service.setmoduleID(id, '/teenagers/program-guide', '/teenagers/program-guide/s35001');
        break
      }
      case "36": {
        this.service.setmoduleID(id, '/teenagers/how-to-begin', '/teenagers/how-to-begin/s36000');
        break
      }
      case "37": {
        this.service.setmoduleID(id, '/teenagers/three-steps-enquiry', '/teenagers/three-steps-enquiry/s37000');
        break
      }
      case "38": {
        this.service.setmoduleID(id, '/teenagers/insight', '/teenagers/insight/s38000');
        break
      }
      case "39": {
        this.service.setmoduleID(id, '/teenagers/awareness', '/teenagers/awareness/s39000');
        break
      }
      case "40": {
        this.service.setmoduleID(id, '/teenagers/no-judgement', '/teenagers/no-judgement/s40000');
        break
      }
      case "41": {
        this.service.setmoduleID(id, '/teenagers/questions-are-key', '/teenagers/questions-are-key/s41000');
        break
      }
      case "42": {
        this.service.setmoduleID(id, '/teenagers/without-language', '/teenagers/without-language/s42000');
        break
      }
      case "43": {
        this.service.setmoduleID(id, '/teenagers/obstacles-enquiry', '/teenagers/obstacles-enquiry/s43000');
        break
      }
      case "44": {
        this.service.setmoduleID(id, '/teenagers/stress', '/teenagers/stress/s44001');
        break
      }
      case "45": {
        this.service.setmoduleID(id, '/teenagers/habit-addiction', '/teenagers/habit-addiction/s45001');
        break
      }
      case "46": {
        this.service.setmoduleID(id, '/teenagers/food-health', '/teenagers/food-health/s46001');
        break
      }
      case "47": {
        this.service.setmoduleID(id, '/teenagers/relationships', '/teenagers/relationships/s47000');
        break
      }
      case "48": {
        this.service.setmoduleID(id, '/teenagers/success-failure', '/teenagers/success-failure/s48001');
        break
      }
      case "49": {
        this.service.setmoduleID(id, '/teenagers/opinions-beliefs', '/teenagers/opinions-beliefs/s49001');
        break
      }
      case "50": {
        this.goToYourWisdomScoreComponent();
        break
      }
      case "51": {
        this.service.setmoduleID(id, '/teenagers/guided-meditation', '/teenagers/guided-meditation/s51000');
        break
      }
      case "53": {
        this.service.setmoduleID(id, '/teenagers/communication', '/teenagers/communication/s53001');
        break
      }
      case "54": {
        this.service.setmoduleID(id, '/teenagers/reactive-mind', '/teenagers/reactive-mind/s54001');
        break
      }
      case "55": {
        this.service.setmoduleID(id, '/teenagers/self-interest', '/teenagers/self-interest/s55001');
        break
      }
      case "56": {
        this.service.setmoduleID(id, '/teenagers/inner-boredom', '/teenagers/inner-boredom/s56001');
        break
      }
      case "57": {
        this.service.setmoduleID(id, '/teenagers/nature-of-i', '/teenagers/nature-of-i/s57001');
        break
      }
      case "58": {
        this.service.setmoduleID(id, '/teenagers/work', '/teenagers/work/s58001');
        break
      }
      case "59": {
        this.service.setmoduleID(id, '/teenagers/leadership', '/teenagers/leadership/s59001');
        break
      }
      case "60": {
        this.service.setmoduleID(id, '/teenagers/sorrow', '/teenagers/sorrow/s60001');
        break
      }
      case "61": {
        this.service.setmoduleID(id, '/teenagers/loneliness', '/teenagers/loneliness/s61001');
        break
      }
      case "62": {
        this.service.setmoduleID(id, '/teenagers/love', '/teenagers/love/s62001');
        break
      }
      case "63": {
        this.service.setmoduleID(id, '/teenagers/living-with-peace', '/teenagers/living-with-peace/s63001');
        break
      }
      case "64": {
        this.service.setmoduleID(id, '/teenagers/dealing-with-death', '/teenagers/dealing-with-death/s64001');
        break
      }
      case "73": {
        this.service.setmoduleID(id, '/teenagers/money', '/teenagers/money/s73001');
        break
      }
      case "74": {
        this.service.setmoduleID(id, '/teenagers/how-can-wisdom-help', '/teenagers/how-can-wisdom-help/s74001');
        break
      }
      case "75": {
        this.wisdomexercise();
        break
      }

      case "76": {
        this.service.setmoduleID(id, '/teenagers/bullying', '/teenagers/bullying/s76001');
        break
      }
      case "77": {
        this.service.setmoduleID(id, '/teenagers/making-better-decisions', '/teenagers/making-better-decisions/s77001');
        break
      }
      case "92": {
        this.service.setmoduleID(id, '/teenagers/dealing-with-depression', '/teenagers/dealing-with-depression/s92001');
        break
      }
      case "91": {
        this.service.setmoduleID(id, '/teenagers/external-approval', '/teenagers/external-approval/s91001');
        break
      }
      case "143": {
        this.service.setmoduleID(id, '/teenagers/diversity-and-inclusion', '/teenagers/diversity-and-inclusion/s143001');
        break
      }

    } */
  }

  wisdomexercise() {

    if (this.resumeLastvisited[0]['screenno'].length >= 1) {
      this.router.navigate(['teenagers/wisdom-exercise/s' + this.resumeLastvisited[0]['screenno'].substring(0, this.resumeLastvisited[0]['screenno'].length - 2)], {
        state: {
          day: 2,
        }
      });
    }
    else
      this.router.navigate([`/teenagers/wisdom-exercise/s75001`])



  }


  routeJournal() {
    this.router.navigate(['/teenagers/journal'])
  }

  goToYourWisdomScoreComponent() {
    this.logeventservice.logEvent('click_wisdom_score');
    this.router.navigate(['/teenagers/wisdom-survey'], { state: { 'isUseCloseButton': true } });
  }


  DashboardLogevent(route, params, evtName) {
    if (evtName === 'click_feel-better-now') {
      this.logeventservice.logEvent('teenager_Click_feelbetternow');
    } else if (evtName === 'click_locked_content') {
      this.logeventservice.logEvent('click_locked_content');
    } else if (evtName === 'click_introduction-happierme') {
      this.logeventservice.logEvent('teenager_Click_beginhere');
    } else if (evtName === 'click_teenTalk') {
      this.logeventservice.logEvent('teenager_Click_teentalk');
    } else {
      this.logeventservice.logEvent(evtName);
    }
    if (evtName === 'click_journal') {
      this.logeventservice.logEvent('teenager_Click_guidedjournaling');
      this.router.navigate(['/teenagers/journal'])
    } else if (params != '' && route != '') {
        if(route=="/teenagers/daily-practise"){
          let guest = localStorage.getItem('guest');
          if(!this.isloggedIn || guest=='T'){
            this.isFreeTrialEnable = true;
            this.enableAlert= true;
          } else {
            let sub = localStorage.getItem('Subscriber');
            if (sub === '1') {
              this.router.navigate([route, params]);
            } else {
              const lr = this.loginResponse || JSON.parse(localStorage.getItem('loginResponse') || 'null');
              const base = lr && lr.NoOfDPVisits ? parseInt(lr.NoOfDPVisits as any, 10) : 0;
              if (base > 2) {
                this.isFreeTrialEnable = true;
                this.enableAlert = true;
              } else {
                let sc = parseInt(localStorage.getItem('dpClicks') || '0');
                if (isNaN(sc)) sc = 0;
                if ((base + sc) >= 2) {
                  this.isFreeTrialEnable = true;
                  this.enableAlert = true;
                } else {
                  localStorage.setItem('dpClicks', (sc + 1).toString());
                  this.router.navigate([route, params]);
                }
              }
            }
          }
        }
        else
            this.router.navigate([route, params]);
    } else if (route != '') {
      this.router.navigate([route])
    }
  }

  SubscribeToPremium() {
    this.logeventservice.logNewEvent(AnalyticsEvents.TEEN_HOME_SUBSCRIBE_NOW);
    this.router.navigate(['/subscription/start-your-free-trial']);
  }

  routeForUser(res) {
    let sid = '';
    if (res['FeatureType'] === "BLOG") {
      this.logeventservice.logEvent("click_blog_card");
      sid = res['Url'].split('sId=')[1];
      this.router.navigate(['teenagers//blog-article'], { queryParams: { sId: `${sid}` } })
    } else if (res['FeatureType'] === "LIFE STORY") {
      this.logeventservice.logEvent("click_lifestory_card");
      sid = res['Url'].split('sId=')[1];
      this.router.navigate(['teenagers/wisdom-stories/view-stories'], { queryParams: { sId: `${sid}` } })
    }
    else if (res['FeatureType'] === "UPCOMING EVENT") {
      this.logeventservice.logEvent("click_upcoming_event");
      sid = res['Url'].split('eid=')[1];
      this.router.navigate(['teenagers/events/event'], { queryParams: { eid: `${sid}` } })
    }
    else if (res['FeatureType'] === "PODCAST") {
      this.logeventservice.logEvent("click_podcasts");
      this.router.navigate([res['Url']]);
    }
    else {
      this.logeventservice.logEvent("click_" + res['FeatureType']);
      localStorage.setItem('wisdomvideotitle', res['Title']);
      this.router.navigate([res['Url']]);
    }
  }
  changeTopic() {
    localStorage.setItem('lastRoute', this.dasboardUrl);
    if (!this.isloggedIn) {
      this.logeventservice.logEvent("click_Select-a-topic-to-Explore");
      this.router.navigate(["/teenagers/select-a-topic-to-explore"], {
        state: {
          routedFromLogin: false,
        }
      });
    }
    else {
      this.logeventservice.logEvent("click_Change-your-Topic");
      this.router.navigate(["/teenagers/change-topic"], {
        state: {
          routedFromLogin: false,
        }
      });
    }
  }

  routeToFindAnswer(param) {
    localStorage.setItem('lastRoute', param);
    this.logeventservice.logEvent("click_find-answers-" + param);
    this.router.navigate(['/teenagers/find-answers/' + param]);
  }

  activeTopicRoute(name) {
    if (name === 'Manage your emotions') {
      this.logeventservice.logEvent('teenager_click_emotions');
      this.router.navigate(['/teenagers/curated/manage-your-emotions'])
    } else if (name === 'Manage your mental wellbeing') {
      this.logeventservice.logEvent('teenager_click_mentalhealth');
      this.router.navigate(['/teenagers/curated/overcome-stress-anxiety'])
    } else if (name === 'Overcome unhelpful habits') {
      this.logeventservice.logEvent('teenager_Click_habits');
      this.router.navigate(['/teenagers/curated/overcome-unhelpful-habits'])
    } else if (name === 'Relationships') {
      this.logeventservice.logEvent('teenager_click_relationship');
      this.router.navigate(['/teenagers/curated/have-fulfilling-relationships'])
    } else if (name === 'Be happier') {
      this.logeventservice.logEvent('teenager_click_happiness');
      this.router.navigate(['/teenagers/curated/be-happier'])
    } else if (name === 'Understand yourself') {
      this.logeventservice.logEvent('teenager_click_understandyourself');
      this.router.navigate(['/teenagers/curated/understand-yourself'])
    } else if (name === 'Feel calm') {
      this.logeventservice.logEvent('teenager_click_freecalm');
      this.router.navigate(['/teenagers/curated/feel-calm'])
    }  else if (name === 'Succeed in life') {
      this.logeventservice.logEvent('teenager_Click_success_at_work');
      this.router.navigate(['/teenagers/curated/succeed-in-life'])
    } else if (name === 'Develop your self awareness') {
      this.logeventservice.logEvent('teenager_click_selfawareness');
      this.router.navigate(['/teenagers/wisdom-exercise'])
    }
  }

  readMore(str) {
    this.logeventservice.logEvent('click_testimonial_' + str);
    SharedService.setDataInLocalStorage(Constant.TestimonialId, str);
    this.router.navigate(['/teenagers/testimonials']);
  }
  getEnableBanner() {
    return SharedService.enablebanner;
  }



  iOS() {
    return [
      'iPad Simulator',
      'iPhone Simulator',
      'iPod Simulator',
      'iPad',
      'iPhone',
      'iPod'
    ].includes(navigator.platform)
      // iPad on iOS 13 detection
      || (navigator.userAgent.includes("Mac") && "ontouchend" in document)
  }

  clearSearch() {
    this.searchinp = "";
    this.searchResult = [];
  }

  getinp(event) {
    let url = ""
    switch (event.toLowerCase()) {
      case "events": {
        url = `/teenagers/events`
        break;
      }
      case "blogs": {
        url = `/teenagers/blogs`
        break;
      }
      case "life stories":
      case "stories": {
        url = `/teenagers/wisdom-stories`
        break;
      }
      case "podcast": {
        url = `/teenagers/podcast`
        break;
      }
      case "audio meditations": {
        url = `/teenagers/audio-meditation`
        break;
      }
      case ("short videos"):
      case ("videos"):
        {
          url = `/teenagers/wisdom-shorts`
          break;
        }
      case "journal": {
        url = `/teenagers/journal`
        break;
      }
      case "exercises":
      case "awareness exercises":
      case "self awareness":
      case "self-awareness":
        {
          this.router.navigate(['/teenagers/explore/self-awareness']);
          return;
        }
      case "forum": {
        url = `/teenagers/forum`
        break;
      }
      case "develop a calm mind":{
        url = `/teenagers/pathway/develop-a-calm-mind`
        break;
      }
      case "understand yourself":{
        url = `/teenagers/pathway/learn-to-question-yourself`
        break;
      }
      case "understand how your mind works":{
        url = `/teenagers/pathway/understand-how-your-mind-works`
        break;
      }
      case "manage your emotions":{
        url = `/teenagers/pathway/manage-your-emotions`
        break;
      }
      case "succeed in life":{
        url = `/teenagers/pathway/succeed-in-life`
        break;
      }
      case "mental Health":{
        url = `/teenagers/curated/overcome-stress-anxiety`
        break;
      }
      default: {
      //  if(this.moduleList.filter(x => (x.ModuleName.toLocaleLowerCase())== this.searchinp.toLocaleLowerCase()).length > 0) {
      //  let m = this.moduleList.filter(x => (x.ModuleName.toLocaleLowerCase())== this.searchinp.toLocaleLowerCase())[0];
      //   url = `${m.ModuleUrl}`;
      //    break;
      // }
      let searchInpt = (' ' + this.searchinp).slice(1);
      searchInpt = searchInpt.replace(/[^a-zA-Z ]/g, "");
       url = `/teenagers/site-search/${searchInpt}`
        break;
      }

    }
    this.router.navigate([url])
  }

  shortVideos(data) {
    this.logeventservice.logEvent('play_video');
    this.logeventservice.logEvent("click_" + data['Title'].substring(0, 15));

    let id = data['VideoUrl'].split('/');
    id = id[id.length - 1]
    this.router.navigate(['/teenagers/wisdom-shorts/' + id])
  }

  searchEvent(module) {
    this.logeventservice.logEvent("click_search");
    this.searchinp = module;
    this.searchResult = [];
    this.getinp(module);
  }

  getAutoCompleteList(value) {
    if (this.moduleList.length > 0) {
      if (value == null || value == "") {
        this.searchResult = this.moduleList;
      } else {
        this.searchResult = this.moduleList.filter(x => (x.ModuleName.toLocaleLowerCase()).includes(value?.toLocaleLowerCase()));
      }
    }
  }

  onFocus() {
    this.logeventservice.logEvent('click_search');
    this.getModuleList(true);
    if (this.searchinp == '') {
      this.searchResult = this.moduleList;
    } else {
      this.searchResult = this.moduleList.filter(x => (x.ModuleName.toLocaleLowerCase()).includes(this.searchinp?.toLocaleLowerCase()));
    }
  }

  onFocusOutEvent() {
    setTimeout(() => {
      this.searchResult = [];
    }, 400);
  }

  getModuleList(isLoad?) {
    this.service.getModuleList().subscribe(res => {
      this.moduleList = (res || []).filter(x => x?.ModuleName?.trim().toLowerCase() !== 'guided audio meditation');
      this.moduleList.push({"ModuleName":"Events"},{"ModuleName":"Blogs"},{"ModuleName":"Life stories"},{"ModuleName":"Stories"},{"ModuleName":"Podcast"}, {"ModuleName":"Short videos"}, {"ModuleName":"Videos"}, {"ModuleName":"Audio meditations"},{"ModuleName":"Journal"},{"ModuleName":"Forum"}, {"ModuleName":"Exercises"},{"ModuleName":"Awareness Exercises"},
                                  {"ModuleName":"Develop a calm mind"},{"ModuleName":"Manage your emotions"},
                                  {"ModuleName":"Understand yourself"},{"ModuleName":"Succeed in life"},
                                  {"ModuleName":"Understand how your mind works"},
                                  {"ModuleName":"Mental Health"},
                                )

      if (isLoad) {
        if (this.searchinp == '') {
          this.searchResult = this.moduleList;
        } else {
          this.searchResult = this.moduleList.filter(x => x?.ModuleName?.trim().toLowerCase() !== 'guided audio meditation' && (x.ModuleName.toLocaleLowerCase()).includes(this.searchinp?.toLocaleLowerCase()));
        }
      }
    })
  }

  routeToUrl(url) {
    if (url.includes('isGuided')) {
      SharedService.isFromAdults = true;
      this.router.navigate(['/teenagers/journal'], { queryParams: { "isGuided": true } })
    }
    else if (url.includes('eid=')) {

      this.logeventservice.logEvent("click_upcoming_event");
      let eid = url.split('eid=')[1];
      this.router.navigate(['/teenagers/events/event'], { queryParams: { eid: `${eid}` } })


    }
    else {
      this.router.navigate([`/${url}`])
    }
  }

  routeDailyCheckIn(){
    this.logeventservice.logEvent("Click_daily-checkin");
    let guest = localStorage.getItem('guest');
    if(!this.isloggedIn || guest=='T'){
      this.isFreeTrialEnable = true;
      this.enableAlert= true;
    } else {
      let sub = localStorage.getItem('Subscriber');
      if (sub === '1') {
        this.router.navigate(['/teenagers/daily-checkin']);
      } else {
        const lr = this.loginResponse || JSON.parse(localStorage.getItem('loginResponse') || 'null');
        const base = lr && lr.NoOfDPVisits ? parseInt(lr.NoOfDPVisits as any, 10) : 0;
        if (base > 2) {
          this.isFreeTrialEnable = true;
          this.enableAlert = true;
        } else {
          let sc = parseInt(localStorage.getItem('dpClicks') || '0');
          if (isNaN(sc)) sc = 0;
          if ((base + sc) >= 2) {
            this.isFreeTrialEnable = true;
            this.enableAlert = true;
          } else {
            localStorage.setItem('dpClicks', (sc + 1).toString());
            this.router.navigate(['/teenagers/daily-checkin']);
          }
        }
      }
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
        this.cd.detectChanges();
    }, 1000);
  }

  getCookie(name: string) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  }

  setCookie(name: string, value: string) {
    document.cookie = `${name}=${value}; path=/`;
  }

}
