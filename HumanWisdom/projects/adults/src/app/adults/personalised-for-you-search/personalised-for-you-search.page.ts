import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
// import { FacebookLoginProvider, GoogleLoginProvider, SocialAuthService } from 'angularx-social-login';
import { Meta } from '@angular/platform-browser';
import { AdultsService } from '../adults.service';
import { LogEventService } from '../../../../../shared/services/log-event.service';
import { OnboardingService } from '../../../../../shared/services/onboarding.service';
import { CommonService } from '../../../../../shared/services/common.service';
import { Location } from '@angular/common';
import { ShareService } from 'ngx-sharebuttons';
import { SharedService } from '../../../../../shared/services/shared.service';
import { Constant } from '../../../../../shared/services/constant';
import { Platform } from '@angular/cdk/platform';
import { ProgramType } from '../../../../../shared/models/program-model';

import {
  trigger,
  state,
  style,
  animate,
  transition
} from '@angular/animations';

@Component({
  selector: 'app-personalised-for-you-search',
  templateUrl: './personalised-for-you-search.page.html',
  styleUrls: ['./personalised-for-you-search.page.scss'],

  animations: [
      trigger('accordionAnimation', [
        state('collapsed', style({
          height: '0px',
          overflow: 'hidden',
          opacity: 0
        })),
        state('expanded', style({
          height: '*',
          overflow: 'visible',
          opacity: 1
        })),
        transition('collapsed <=> expanded', [
          animate('300ms ease-in-out')
        ])
      ])
    ]
  })

export class PersonalisedForYouSearchPage implements OnInit {
  @ViewChild('enablepopup') enablepopup: ElementRef;
  @ViewChild('welcome') welcome: ElementRef;
  @ViewChild('closepopup') closepopup: ElementRef;
  isIos = false;
  searchResult = [];
  personalisedforyou = []

  public isExpanded = true;
  public isGuidedJourneysExpanded = true;
  public isMicrolearningExpanded = true;
  public microlearningPreview: any[] = [];
  public guidedJourneyPreview: any[] = [];

  indList = []
  isEnableHam = true;
  isloggedIn = false;
  searchinp = '';
  public user: any
  public userId = 100
  public idToken: any
  public email: any;
  public showAlert = false
  public loginResponse = JSON.parse(localStorage.getItem("loginResponse"))
  public socialFirstName: any
  public socialLastName: any
  public socialEmail: any
  public userName: any
  public video = 3
  public audio = 4
  public password: any
  public saveUsername = false
  public mediaAudio = "https://humanwisdoms3.s3.eu-west-2.amazonaws.com"
  public mediaVideo = "https://humanwisdoms3.s3.eu-west-2.amazonaws.com"
  public moduleList = [];

  public alertMsg: any
  public qrList: any
  public goToPage: any
  public benefitsWisdomP: any
  public discoveringP: any
  public guideP: any
  public identityP: any
  public keyP: any
  public fiveCirclesP: any
  public hcwhP: any
  public percentage: any

  mediaPercent: any
  freeScreens = []
  isWelcomePopup = false;
  public isSubscribe = false
  public modaldata = {}
  public x = []
  public text = 2
  public question = 6
  public reflection = 5
  public feedbackSurvey = 7
  public moduleId = 7
  public bookmarks = []
  public resume = []
  public bookmarkLength: any
  wisdomExerciseList = [];
  currentList = [];
  public Title: string = '';
  public day: string = '';
  public bullyingP: any
  public externalapprovalP: any;
  public exerciseNo: any;
  public tourTotalIndex = 1;
  public tourIndex = 1;
  public streak: string = '';
  showModal = false;
  modalTitle = 'The best is yet to come';
  modalContent = 'Unlock the full experience and continue your journey to live your\u00a0best\u00a0life';
  showSearchBox: boolean = true;
  isAdults: boolean = false;
  isSearchActive: boolean = false;
  showLearnPopup: boolean = false;
  showCrisisPopup: boolean = false;
  pendingCrisisSearchTerm: string = '';

  private readonly CRISIS_KEYWORDS: string[] = [
    'suicide', 'suicidal', 'kill myself', 'end my life', "don't want to live",
    'want to die', 'self-harm', 'self harm', 'cutting', 'hurting myself',
    'overdose', "there's no point", "i can't go on", 'nothing will change',
    'no way out', 'i give up', 'kms', "i'm done", 'i want to end it',
    "life isn't worth it", 'i want to kill myself'
  ];

  private containsCrisisKeyword(text: string): boolean {
    if (!text) return false;
    const lower = text.toLowerCase().trim();
    return this.CRISIS_KEYWORDS.some(keyword => lower.includes(keyword));
  }

  closeCrisisPopup(): void {
    this.showCrisisPopup = false;
    this.toggleBodyScroll(false);
    if (this.pendingCrisisSearchTerm) {
      const term = this.pendingCrisisSearchTerm;
      this.pendingCrisisSearchTerm = '';
      this.executeGetInp(term);
    }
  }


  //static progress mapping
  constructor(private route: Router, private aservice: AdultsService,
 public service: OnboardingService, public logeventservice: LogEventService,
    public cd: ChangeDetectorRef,
    private location: Location,
    private router: Router,
    private platform: Platform,
    private commonService: CommonService,
    private meta: Meta
  ) {

    // SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, Constant.NullValue);
    this.logeventservice.logEvent('View_search');
    let authtoken = JSON.parse(localStorage.getItem("token"))
    let app = localStorage.getItem("fromapp")
    if (authtoken && app && app === 'T') {
      localStorage.setItem('socialLogin', 'T');
      localStorage.setItem('acceptcookie', 'T')
      this.aservice.verifytoken(authtoken).subscribe((res) => {
        if (res) {
          localStorage.setItem("Subscriber", res['Subscriber']);
          localStorage.setItem("email", res['Email'])
          localStorage.setItem("name", res['Name'])
          localStorage.setItem("userId", res['UserId'])
          let namedata = localStorage.getItem('name').split(' ')
          this.userId = res['UserId']
          this.loginadult(res)
          localStorage.setItem("FnName", namedata[0])
          localStorage.setItem("LName", namedata[1] ? namedata[1] : '')
        }
      })
    }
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

  ngOnInit() {
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
    if (this.platform.IOS || this.platform.SAFARI || this.iOS()) {
      this.isIos = true;
    }
    this.userId = JSON.parse(localStorage.getItem("userId"))
    let userid = localStorage.getItem('isloggedin');
    if (userid === 'T') {
      this.isloggedIn = true
      if (window.history.state.routedFromLogin && window.history.state.routedFromLogin == true) {
        setTimeout(() => {
          this.aservice.adminPopup().subscribe((res) => {
            this.alertMsg = res;
          });
          this.welcome.nativeElement.click();
        }, 1000);
      }

      this.getModuleList();
      this.getProgress();
    }
    this.GetWisdomScreens();
    // initialize streak from stored response if available
    if (this.loginResponse && this.loginResponse.Streak) {
      this.streak = this.loginResponse.Streak;
    }
    this.getUserPreference();
    this.loadMicrolearningPreview();
    this.loadGuidedJourneyPreview();
    this.isSubscribe = SharedService.isSubscriber();
    if (SharedService.ProgramId == ProgramType.Adults) {
      this.isAdults = true;
    } else {
      this.isAdults = false;
    }
    let closetour = localStorage.getItem('closeTour');

    const userId = localStorage.getItem('userId') || '';
    const key = userId ? `hasSeenLearnPopup_${userId}` : 'hasSeenLearnPopup';
    const hasSeen = localStorage.getItem(key) === 'true';

    if (!hasSeen) {
      this.showLearnPopup = true;
      localStorage.setItem(key, 'true');
    } else {
      this.showLearnPopup = false;
    }
  }

  closeLearnPopup() {
    this.showLearnPopup = false;
    const userId = localStorage.getItem('userId') || '';
    const key = userId ? `hasSeenLearnPopup_${userId}` : 'hasSeenLearnPopup';
    localStorage.setItem(key, 'true');
  }

  closeTour(){
    localStorage.setItem('firstTimeTour', 'T');
  }

  continueTour() {
    const driver = window['driver'].js.driver;
    let stepList = [
      {
        element: ".tour_pathway",
        popover: {
          title: 'PATHWAY',
          description: 'A step-by-step guide for a happier life.',
          side: "right",
          align: "end"
        }
      }
       /*,
      {
        element: ".tour_find_inspiration",
        popover: {
          title: 'Get more out of HappierMe',
          description: 'Explore our rich library of motivational content.',
          side: "right"
        }
      }
     ,
      {
        element: ".tour_exercises",
        popover: {
          title: 'Exercises',
          description: 'Tiny, guided exercises to improve your self-awareness',
          side: "right"
        }
      }*/
    ];

    const driverObj = driver({
      onNextClick: () => {
        localStorage.setItem('firstTimeSearchTour', 'T');
        this.tourIndex++;
        if (this.tourIndex >= this.tourTotalIndex) {
          this.tourIndex = 1;
          document.body.classList.remove('overflow_hidden');
          document.body.classList.add('overflow_auto');
          driverObj.destroy();
        }
        driverObj.moveNext();
      },
      onPrevClick: () => {
        this.tourIndex--;
        driverObj.movePrevious();
        document.body.classList.remove('overflow_auto');
        document.body.classList.add('overflow_hidden');
      },
      onCloseClick:() => {
        localStorage.setItem('firstTimeSearchTour', 'T');
        this.tourIndex = 1;
        document.body.classList.remove('overflow_hidden');
        document.body.classList.add('overflow_auto');
        console.log('Close Button Clicked');
        driverObj.destroy();
      },
      allowClose: false,
      showButtons: [
        'next',
        //'previous',
        'close'
      ],
      nextBtnText: 'Next',
      //prevBtnText: 'Prev',
      doneBtnText: 'Done',
      showProgress: true,
      steps: stepList
    });

    driverObj.drive();

    document.body.classList.remove('overflow_auto');
    document.body.classList.add('overflow_hidden');

  }


  getModuleList(isLoad?) {
    this.aservice.getModuleList().subscribe(res => {
      this.moduleList = (res || []).filter(x => x?.ModuleName?.trim().toLowerCase() !== 'guided audio meditation');
      this.moduleList.push({"ModuleName":"Events"},{"ModuleName":"Blogs"},{"ModuleName":"Life stories"},{"ModuleName":"Stories"},{"ModuleName":"Podcast"}, {"ModuleName":"Microlearning"}, {"ModuleName":"Guided journeys"}, {"ModuleName":"Short videos"}, {"ModuleName":"Videos"}, {"ModuleName":"Audio meditations"},{"ModuleName":"Journal"},{"ModuleName":"Forum"}, {"ModuleName":"Exercises"},{"ModuleName":"Awareness Exercises"},{"ModuleName":"Self Awareness"},
        {"ModuleName":"Soundscapes"},
                          {"ModuleName":"Develop a calm mind"},{"ModuleName":"Manage your emotions"},
                          {"ModuleName":"Understand yourself"},{"ModuleName":"Succeed in life"},
                          {"ModuleName":"Understand how your mind works"},{"ModuleName":"Mental Health"} )

      if (isLoad) {
        if (this.searchinp == '') {
          this.searchResult = this.moduleList;
        } else {
          this.searchResult = this.moduleList.filter(x => x?.ModuleName?.trim().toLowerCase() !== 'guided audio meditation' && (x.ModuleName.toLocaleLowerCase()).includes(this.searchinp?.toLocaleLowerCase()));
        }
      }
    })
  }
toggleAccordion() {
    this.isExpanded = !this.isExpanded;
  }

  toggleGuidedJourneys() {
    this.isGuidedJourneysExpanded = !this.isGuidedJourneysExpanded;
  }

  routeToGuidedJourney(journeyId) {
    this.logeventservice.logEvent('click_guided_journey_' + journeyId);
    SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
    this.router.navigate(['/adults/guided-journeys', journeyId]);
  }

  toggleMicrolearning() {
    this.isMicrolearningExpanded = !this.isMicrolearningExpanded;
  }

  routeToMicrolearning(id) {
    this.logeventservice.logEvent('click_microlearning_' + id);
    SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
    this.router.navigate(['/adults/micro-learning/inner', id]);
  }

  loadMicrolearningPreview() {
    this.commonService.GetMicrolearningList(SharedService.ProgramId).subscribe((res: any) => {
      if (res && res.length) {
        this.microlearningPreview = res.slice(0, 6).map((item, i) => ({
          id: item.microlearningID,
          title: item.Title,
          imgUrl: item.ImageUrl,
          pages: item.ScreenCnt
        }));
      }
    });
  }

  loadGuidedJourneyPreview() {
    const userId = SharedService.getUserId() || 100;
    this.commonService.GetGuidedJourneys(SharedService.ProgramId, userId).subscribe((res: any) => {
      if (res) {
        const data = Array.isArray(res) ? res :
          (res.Data || res.data || res.DataList || res.GuidedJourneys || res.Guided_Journeys || res.list || []);
        this.guidedJourneyPreview = data.slice(0, 2).map(item => ({
          id: item.GuidedJourneyID || item.JourneyID || item.journeyID || item.Id || item.id || item.RowID,
          title: item.Title || item.title || item.JourneyName || item.Name,
          subtitle: (item.Days || item.days) > 0 ? `${item.Days || item.days} days` : (item.Subtitle || item.subtitle || ''),
          imgUrl: this.resolveImgUrl(item.ImageUrl || item.ImgUrl || item.imgUrl || item.imageUrl)
        }));
      }
    });
  }

  resolveImgUrl(url: string): string {
    if (!url) return 'https://d1tenzemoxuh75.cloudfront.net/assets/images/background/toc/51.webp';
    if (url.startsWith('https://') || url.startsWith('http://')) return url;
    if (url.startsWith('/')) return `https://d1tenzemoxuh75.cloudfront.net${url}`;
    return `https://d1tenzemoxuh75.cloudfront.net/${url}`;
  }

  
  getAutoCompleteList(value) {
    if (this.moduleList.length > 0) {
      if (value == null || value == "") {
        this.searchResult = this.moduleList.filter(x => x?.ModuleName?.trim().toLowerCase() !== 'guided audio meditation');
      } else {
        this.isSearchActive = true;
        this.commonService.setSearchActive(true);
        this.searchResult = this.moduleList.filter(x => x?.ModuleName?.trim().toLowerCase() !== 'guided audio meditation' && (x.ModuleName?.toLocaleLowerCase() || '').includes(value?.toLocaleLowerCase() || ''));
      }
      if (this.isSearchActive) {
        this.toggleBodyScroll(true);
      } else {
        this.toggleBodyScroll(false);
      }
    }
  }

  getUserPreference() {
    let perd = this.aservice.getperList();
    perd.forEach((r) => {
      let find = this.personalisedforyou.some((d) => d['name'] === r['name']);
      if (!find) {
        r['active'] = false;
        this.personalisedforyou.push(r);
      }
    })
  }

  getinp(event) {
    if (this.containsCrisisKeyword(event)) {
      this.pendingCrisisSearchTerm = event;
      this.isSearchActive = false;
      this.commonService.setSearchActive(false);
      this.toggleBodyScroll(false);
      this.showCrisisPopup = true;
      return;
    }
    this.executeGetInp(event);
  }

  executeGetInp(event) {
    this.isSearchActive = false;
    this.commonService.setSearchActive(false);
    this.toggleBodyScroll(false);
    this.logeventservice.logEvent("search_"+ event)
    let url=""
    switch(event.toLowerCase())
    {
      case "events":{
          url = `/adults/events`
          break;
      }
      case "blogs":{
        url = `/adults/blogs`
        break;
      }
      case "life stories":
      case "stories":{
        url = `/adults/wisdom-stories`
        break;
      }
      case "podcast":{
        url = `/adults/podcast`
        break;
      }
      case "microlearning":{
        url = `/adults/micro-learning`
        break;
      }
      case "guided journeys":{
        url = `/adults/guided-journeys`
        break;
      }
      case "audio meditations":{
        url = `/adults/audio-meditation`
        break;
      }
      case "guided audio meditation":{
        url = `/adults/audio-meditation`
        break;
      }
      case ("short videos"):
      case ("videos"):
        {
        url = `/adults/wisdom-shorts`
        break;
      }
      case "journal":{
        url = `/adults/journal`
        break;
      }
      case "soundscapes":{
        url = `/adults/soundscapes`
        break;
      }
      case "exercises":
      case "awareness exercises":
      case "self awareness":
      case "self-awareness":
        {
        this.route.navigate(['/adults/explore/self-awareness'], { state: { source: 'search' } });
        return;
      }
      case "forum":{
        url = `/adults/forum`
        break;
      }
      case "develop a calm mind":{
        url = `/adults/pathway/develop-a-calm-mind`
        break;
      }
      case "understand yourself":{
        url = `/adults/pathway/understand-yourself`
        break;
      }
      case "understand how your mind works":{
        url = `/adults/pathway/understand-how-your-mind-works`
        break;
      }
      case "manage your emotions":{
        url = `/adults/pathway/manage-your-emotions`
        break;
      }
      case "succeed in life":{
        url = `/adults/pathway/live-your-best-life`
        break;
      }
      case "mental health":{
        url = `/adults/curated/overcome-stress-anxiety`
        break;
      }
     default: {
      let searchInpt = (' ' + this.searchinp).slice(1);
      searchInpt = searchInpt.replace(/[^a-zA-Z -]/g, "");
       url = `/adults/site-search/${searchInpt}`
        break;
      }

    }
    const isMicroLearning = url && (url.includes('micro-learning') || url.includes('microlearning'));
    if (isMicroLearning) {
      const parts = url.split('/');
      const id = parts[parts.length - 1];
      if (id) {
        localStorage.removeItem('ml_index_' + id);
        localStorage.removeItem('persist_ml_index');
      }
    }
    SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
    this.route.navigate([url], { state: { source: 'search' } })
  }

  searchEvent(module) {
    this.isSearchActive = false;
    this.commonService.setSearchActive(false);
    this.logeventservice.logEvent("click_search");
    if (this.isAdults) {
      this.logeventservice.logEvent('adult_click_search_learn');
    }

    this.searchinp = module;
    this.searchResult = [];
    this.toggleBodyScroll(false);
    this.getinp(module);
  }

  clickbtn(name, val = '', event, ind, id) {
    SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
    if (val === '') {
      localStorage.setItem('storyNumber', id);
      if (name === 'Manage your emotions') {
        localStorage.setItem('curatedurl', '/adults/curated/manage-your-emotions');
        this.logeventservice.logEvent('click_emotions');
        this.route.navigate(['/adults/curated/manage-your-emotions'], { state: { source: 'search' } })
      } else if (name === 'Mental Health') {
        localStorage.setItem('curatedurl', '/adults/curated/overcome-stress-anxiety');
        this.logeventservice.logEvent('click_stress_anxiety');
        this.route.navigate(['/adults/curated/overcome-stress-anxiety'], { state: { source: 'search' } })
      } else if (name === 'Work and Leadership') {
        localStorage.setItem('curatedurl', '/adults/curated/wisdom-for-workplace');
        this.logeventservice.logEvent('click_workplace');
        this.route.navigate(['/adults/curated/wisdom-for-workplace'], { state: { source: 'search' } })
      } else if (name === 'Have fulfilling relationships') {
        localStorage.setItem('curatedurl', '/adults/curated/have-fulfilling-relationships');
        this.logeventservice.logEvent('click_relationships');
        this.route.navigate(['/adults/curated/have-fulfilling-relationships'], { state: { source: 'search' } })
      } else if (name === 'Be happier') {
        localStorage.setItem('curatedurl', '/adults/curated/be-happier');
        this.logeventservice.logEvent('click_be_happier');
        this.route.navigate(['/adults/curated/be-happier'], { state: { source: 'search' } })
      } else if (name === 'Habits and Addiction') {
        localStorage.setItem('curatedurl', '/adults/curated/change-unhelpful-habits');
        this.logeventservice.logEvent('click_be_happier');
        this.route.navigate(['/adults/curated/change-unhelpful-habits'], { state: { source: 'search' } })
      } else if (name === 'Deal with sorrow and loss') {
        localStorage.setItem('curatedurl', '/adults/curated/deal-with-sorrow-loss');
        this.logeventservice.logEvent('click_sorrow_loss');
        this.route.navigate(['/adults/curated/deal-with-sorrow-loss'], { state: { source: 'search' } })
      } else if (name === 'Meditation') {
        localStorage.setItem('curatedurl', '/adults/curated/have-calm-mind');
        this.logeventservice.logEvent('click_calm_mind');
        this.route.navigate(['/adults/curated/have-calm-mind'], { state: { source: 'search' } })
      }
    } else {
      if (this.isloggedIn) {
        let fill = this.personalisedforyou.filter((d) => d['name'] === name);
        const index = this.indList.indexOf(id);
        if (fill[0]['active']) {
          if (index > -1) {
            this.indList.splice(index, 1);
          }
        } else {
          this.indList.push(id)
        }
        let reqpay = this.indList.join();
        this.aservice.postUserpreference(reqpay).subscribe((res) => {
          if (res) {
            fill[0]['active'] = fill[0]['active'] ? false : true;
            this.personalisedforyou.splice(ind, 1)
            if (fill[0]['active']) {
              this.personalisedforyou.unshift(fill[0])
            } else {
              this.personalisedforyou.push(fill[0])
            }
            this.indList = []
            this.personalisedforyou.forEach((d) => {
              if (d['active']) {
                this.indList.push(d['id'])
              }
            })
            localStorage.setItem('perapidata', JSON.stringify(this.personalisedforyou));
          }
        })
      } else {
        this.enablepopup.nativeElement.click();
        // window.alert('Please Login to use  this feature.')
      }
    }
  }

  loginpage() {
    this.closepopup.nativeElement.click();
    this.route.navigate(['/adults/onboarding/login'], { replaceUrl: true, skipLocationChange: true })
  }

  // googleLogin() {
  //   this.authService.signIn(GoogleLoginProvider.PROVIDER_ID);
  //   this.authService.authState.subscribe((user) => {
  //     this.user = user;
  //     this.idToken = user.idToken
  //     this.socialFirstName = user.firstName
  //     this.socialLastName = user.lastName
  //     this.socialEmail = user.email
  //     this.service.verifyGoogle({
  //       "TokenID": this.idToken,
  //       "FName": this.socialFirstName,
  //       "LName": this.socialLastName,
  //       "Email": this.socialEmail,
  //       "VCode": "",
  //       "Pwd": ""
  //     })
  //       .subscribe(res => {
  //         if (res) {
  //           this.loginResponse = res
  //           localStorage.setItem('guest', 'F');
  //           localStorage.setItem("remember", 'T')
  //           localStorage.setItem('socialLogin', 'T');
  //           localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
  //           localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
  //           localStorage.setItem("video", JSON.stringify(this.video))
  //           localStorage.setItem("audio", JSON.stringify(this.audio))
  //           localStorage.setItem('btnclick', 'F')
  //           localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
  //           sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
  //           localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
  //           localStorage.setItem("Subscriber", this.loginResponse.Subscriber)
  //           localStorage.setItem("userId", JSON.stringify(this.userId))
  //           localStorage.setItem("email", this.socialEmail)
  //           localStorage.setItem("FnName", this.socialFirstName)
  //           localStorage.setItem("RoleID", JSON.stringify(res.RoleID))
  //           localStorage.setItem("LName", this.socialLastName)
  //           localStorage.setItem("pswd", '')
  //           localStorage.setItem("name", this.loginResponse.Name)
  //           localStorage.setItem("first", 'T')
  //           if (parseInt(this.loginResponse.UserId) == 0) {
  //             this.showAlert = true
  //             window.alert('You have enetered wrong credentials. Please try again.')
  //             this.email = ""
  //             this.password = ""
  //           }
  //           else {
  //             this.showAlert = false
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
  //             } else {
  //               localStorage.setItem("isloggedin", 'T')
  //             }
  //           }
  //           window.location.reload();
  //         }
  //       })
  //   },
  //     error => console.log(error),
  //     () => {
  //     });
  // }

  // fbLogin() {
  //   this.authService.signIn(FacebookLoginProvider.PROVIDER_ID);
  //   this.authService.authState.subscribe((user) => {
  //     // this.user = user;
  //     this.user = user;
  //     this.idToken = user.authToken
  //     this.socialFirstName = user.firstName
  //     this.socialLastName = user.lastName
  //     this.socialEmail = user.email
  //     if (user.email !== undefined) {
  //       this.service.verifyFb({
  //         "TokenID": this.idToken,
  //         "FName": this.socialFirstName,
  //         "LName": this.socialLastName,
  //         "Email": this.socialEmail,
  //         "VCode": "",
  //         "Pwd": ""
  //       })
  //         .subscribe(res => {
  //           if (res) {
  //             this.loginResponse = res
  //             localStorage.setItem('socialLogin', 'T');
  //             localStorage.setItem("mediaAudio", JSON.stringify(this.mediaAudio))
  //             localStorage.setItem("mediaVideo", JSON.stringify(this.mediaVideo))
  //             localStorage.setItem("video", JSON.stringify(this.video))
  //             localStorage.setItem("audio", JSON.stringify(this.audio))
  //             localStorage.setItem("remember", 'T')
  //             localStorage.setItem('guest', 'F');
  //             localStorage.setItem('btnclick', 'F')
  //             localStorage.setItem("FnName", this.socialFirstName)
  //             localStorage.setItem("LName", this.socialLastName)
  //             localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
  //             sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
  //             localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
  //             localStorage.setItem("Subscriber", this.loginResponse.Subscriber)
  //             localStorage.setItem("userId", JSON.stringify(this.userId))
  //             localStorage.setItem("RoleID", JSON.stringify(res.RoleID))
  //             localStorage.setItem("email", this.socialEmail)
  //             localStorage.setItem("pswd", '')
  //             localStorage.setItem("name", this.loginResponse.Name)
  //             localStorage.setItem("first", 'T')
  //             if (parseInt(this.loginResponse.UserId) == 0) {
  //               this.showAlert = true
  //               window.alert('You have enetered wrong credentials. Please try again.')
  //               this.email = ""
  //               this.password = ""
  //             }
  //             else {
  //               this.showAlert = false
  //               this.userId = this.loginResponse.UserId
  //               this.userName = this.loginResponse.Name
  //               localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
  //               sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
  //               localStorage.setItem("userId", JSON.stringify(this.userId))
  //               localStorage.setItem("token", JSON.stringify(this.loginResponse.access_token))
  //               if (this.saveUsername == true) {
  //                 localStorage.setItem("userId", JSON.stringify(this.userId))
  //                 localStorage.setItem("userEmail", JSON.stringify(this.socialEmail))
  //                 localStorage.setItem("userName", JSON.stringify(this.userName))

  //               }
  //               else {
  //                 sessionStorage.setItem("userId", JSON.stringify(this.userId))
  //                 sessionStorage.setItem("userEmail", JSON.stringify(this.socialEmail))
  //                 sessionStorage.setItem("userName", JSON.stringify(this.userName))
  //               }
  //               let acceptCookie = localStorage.getItem('activeCode');
  //               let subscribePage = localStorage.getItem('subscribepage');
  //               if (acceptCookie === 'T' || subscribePage === 'T') {
  //                 localStorage.setItem("isloggedin", 'T')
  //                 if (acceptCookie === 'T') {
  //                   localStorage.setItem("activeCode", 'F')
  //                 }
  //                 if (subscribePage === 'T') {
  //                   localStorage.setItem("subscribepage", 'F')
  //                 }
  //               } else {
  //                 localStorage.setItem("isloggedin", 'T')
  //               }
  //             }
  //             window.location.reload();
  //           }

  //         })
  //     } else {
  //       window.alert('Please ensure that you use an email based authentication with your Auth provider or try another method')
  //     }
  //   });
  // }

  onFocus() {
    this.isSearchActive = true;
    this.commonService.setSearchActive(true);
    this.getModuleList(true);
    if (this.searchinp == '') {
      this.searchResult = this.moduleList.filter(x => x?.ModuleName?.trim().toLowerCase() !== 'guided audio meditation');
    } else {
      this.searchResult = this.moduleList.filter(x => x?.ModuleName?.trim().toLowerCase() !== 'guided audio meditation' && (x.ModuleName.toLocaleLowerCase()).includes(this.searchinp?.toLocaleLowerCase()));
    }
    if (this.isSearchActive) {
      this.toggleBodyScroll(true);
    }
  }

  onFocusOutEvent() {
    // Removed auto-close to keep screen open until explicit close
  }

  signInWithApple() {
    const CLIENT_ID = "humanwisdom.web.service"
    const REDIRECT_API_URL = "https://www.humanwisdom.info/api/verifyAppleToken_html"


    window.open(
      `https://appleid.apple.com/auth/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_API_URL)}&response_type=code id_token&scope=name email&response_mode=form_post`,
      '_self'
    );

  }

  clearSearch() {
    this.isSearchActive = false;
    this.commonService.setSearchActive(false);
    this.searchinp = "";
    this.searchResult = [];
    this.toggleBodyScroll(false);
  }

  toggleBodyScroll(lock: boolean): void {
    if (lock) {
      document.body.style.setProperty('overflow', 'hidden', 'important');
      document.documentElement.style.setProperty('overflow', 'hidden', 'important');
    } else {
      document.body.style.removeProperty('overflow');
      document.documentElement.style.removeProperty('overflow');
    }
  }


  getProgress() {
    this.aservice.getPoints(this.userId)
      .subscribe(res => {

        this.goToPage = res.LastScrNo
        this.percentage = parseInt(res.overallPercentage)

        localStorage.setItem("overallPercentage", this.percentage)
        //resume section
        res.ModUserScrPc.filter(x => {
          if (parseFloat(x.Percentage) < 100) {
            if (x.ModuleId != 71 && x.ModuleId != 72 && x.ModuleId != 75) {
              if (x.ModuleId < 10) {
                x.ModuleId = "0" + x.ModuleId

              }

              x.imgPath = `https://humanwisdoms3.s3.eu-west-2.amazonaws.com/assets/images/background/resume/${x.ModuleId}.png`
            }
          }
        })

        //static progress

        this.benefitsWisdomP = res.ModUserScrPc.find(e => e.Module == "Benefits of Wisdom")?.Percentage
        this.guideP = res.ModUserScrPc.find(e => e.Module == "Start Here")?.Percentage
        this.identityP = res.ModUserScrPc.find(e => e.Module == "Identity")?.Percentage
        this.keyP = res.ModUserScrPc.find(e => e.Module == "Key Ideas")?.Percentage
        this.fiveCirclesP = res.ModUserScrPc.find(e => e.Module == "5 Circles of Wisdom")?.Percentage
        this.discoveringP = res.ModUserScrPc.find(e => e.Module == "Discovering Wisdom")?.Percentage
        this.hcwhP = res.ModUserScrPc.find(e => e.Module == "How can wisdom help?")?.Percentage
        // update streak from API response if available
        if (res && res.Streak !== undefined) {
          this.streak = res.Streak;
        }
      })

  }




  // introduction
  routeDiscoveringWisdom(cont: any = 1) {
    var discoveringWisdomResume
    localStorage.setItem("moduleId", JSON.stringify(27))
    this.aservice.clickModule(27, this.userId)
      .subscribe(res => {
        localStorage.setItem("wisdomstories", JSON.stringify(res['scenarios']))
        this.qrList = res
        discoveringWisdomResume = "s" + res.lastVisitedScreen
        this.goToPage = res.lastVisitedScreen
        // continue where you left
        if (res.lastVisitedScreen === '') {
          localStorage.setItem("lastvisited", 'F')
        }
        else {
          localStorage.setItem("lastvisited", 'T')
        }
        sessionStorage.setItem("discoveringWisdomResume", discoveringWisdomResume)
        this.mediaPercent = parseInt(res.MediaPercent)
        localStorage.setItem("freeScreens", JSON.stringify(this.freeScreens))
        localStorage.setItem("mediaPercent", JSON.parse(this.mediaPercent))
        localStorage.setItem("qrList", JSON.stringify(this.qrList))
      },
        error => {
          console.log(error)
        },
        () => {
          SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
          if (cont == "1") {
            this.route.navigate([`/adults/discovering-wisdom/${discoveringWisdomResume}`])
          }
          else
            this.route.navigate([`/adults/discovering-wisdom/s27001`])
        })
  }

  routeBenefits(cont: any = 1) {
    var benefitsWisdomResume
    localStorage.setItem("moduleId", JSON.stringify(32))
    this.aservice.clickModule(32, this.userId)
      .subscribe(res => {
        localStorage.setItem("wisdomstories", JSON.stringify(res['scenarios']))
        this.qrList = res
        benefitsWisdomResume = "s" + res.lastVisitedScreen
        this.goToPage = res.lastVisitedScreen
        // continue where you left
        if (res.lastVisitedScreen === '') {
          localStorage.setItem("lastvisited", 'F')
        }
        else {
          localStorage.setItem("lastvisited", 'T')
        }
        // /continue where you left
        sessionStorage.setItem("benefitsWisdomResume", benefitsWisdomResume)
        localStorage.setItem("qrList", JSON.stringify(this.qrList))
      },
        error => {
          console.log(error)
        },
        () => {
          SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
          if (cont == "1") {
            this.route.navigate([`/adults/benefits-of-wisdom/${benefitsWisdomResume}`])
          }
          else
            this.route.navigate([`/adults/benefits-of-wisdom/s32001`])
        })
  }

  routeCircles(cont: any = 1) {
    var fiveCirclesResume
    localStorage.setItem("moduleId", JSON.stringify(33))
    this.aservice.clickModule(33, this.userId)
      .subscribe(res => {
        localStorage.setItem("wisdomstories", JSON.stringify(res['scenarios']))
        this.qrList = res
        fiveCirclesResume = "s" + res.lastVisitedScreen
        this.goToPage = res.lastVisitedScreen
        // continue where you left
        if (res.lastVisitedScreen === '') {
          localStorage.setItem("lastvisited", 'F')
        }
        else {
          localStorage.setItem("lastvisited", 'T')
        }
        // /continue where you left
        sessionStorage.setItem("fiveCirclesResume", fiveCirclesResume)
        localStorage.setItem("qrList", JSON.stringify(this.qrList))
      },
        error => {
          console.log(error)
        },
        () => {
          SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
          if (cont == "1") {
            this.route.navigate([`/adults/five-circles/${fiveCirclesResume}`])
          }
          else
            this.route.navigate([`/adults/five-circles/s33001`])
        })


  }

  routehowcanwisdomhelp(cont: any = 1) {
    var hcwhR
    localStorage.setItem("moduleId", JSON.stringify(74))
    this.aservice.clickModule(74, this.userId)
      .subscribe(res => {
        localStorage.setItem("wisdomstories", JSON.stringify(res['scenarios']))
        this.qrList = res
        hcwhR = "s" + res.lastVisitedScreen
        // continue where you left
        if (res.lastVisitedScreen === '') {
          localStorage.setItem("lastvisited", 'F')
        }
        else {
          localStorage.setItem("lastvisited", 'T')
        }
        // /continue where you left
        sessionStorage.setItem("hcwhR", hcwhR)
        this.mediaPercent = parseInt(res.MediaPercent)
        this.freeScreens = res.FreeScrs.map(a => a.ScrNo);
        localStorage.setItem("freeScreens", JSON.stringify(this.freeScreens))
        localStorage.setItem("mediaPercent", JSON.parse(this.mediaPercent))
        localStorage.setItem("qrList", JSON.stringify(this.qrList))
      },
        error => {
          console.log(error)
        },
        () => {
          SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
          if (cont == "1") {
            this.route.navigate([`/adults/how-can-wisdom-help/${hcwhR}`])
          }
          else
            this.route.navigate([`/adults/how-can-wisdom-help/s74001`])
        })
  }



  routeIdeas(cont: any = 1) {
    var keyIdeasResume
    localStorage.setItem("moduleId", JSON.stringify(34))
    this.aservice.clickModule(34, this.userId)
      .subscribe(res => {
        localStorage.setItem("wisdomstories", JSON.stringify(res['scenarios']))
        this.qrList = res
        keyIdeasResume = "s" + res.lastVisitedScreen
        this.goToPage = res.lastVisitedScreen
        // continue where you left
        if (res.lastVisitedScreen === '') {
          localStorage.setItem("lastvisited", 'F')
        }
        else {
          localStorage.setItem("lastvisited", 'T')
        }
        // /continue where you left
        sessionStorage.setItem("keyIdeasResume", keyIdeasResume)
        localStorage.setItem("qrList", JSON.stringify(this.qrList))
      },
        error => {
          console.log(error)
        },
        () => {
          SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
          if (cont == "1") {
            this.route.navigate([`/adults/key-ideas/${keyIdeasResume}`])
          }
          else
            this.route.navigate([`/adults/key-ideas/s34001`])
          /*if(!this.goToPage)
          {

            this.router.navigate([`/adults/key-ideas`])
          }
          else
            this.router.navigate([`/adults/key-ideas/s${keyIdeasResume}`])*/

        })

  }

  routeGuide(cont: any = 1) {
    var pgResume
    localStorage.setItem("moduleId", JSON.stringify(35))
    this.aservice.clickModule(35, this.userId)
      .subscribe(res => {
        localStorage.setItem("wisdomstories", JSON.stringify(res['scenarios']))
        this.qrList = res
        pgResume = "s" + res.lastVisitedScreen
        this.goToPage = res.lastVisitedScreen
        // continue where you left
        if (res.lastVisitedScreen === '') {
          localStorage.setItem("lastvisited", 'F')
        }
        else {
          localStorage.setItem("lastvisited", 'T')
        }
        // /continue where you left
        sessionStorage.setItem("pgResume", pgResume)
        pgResume = "s" + res.lastVisitedScreen
        localStorage.setItem("qrList", JSON.stringify(this.qrList))
      },
        error => {
          console.log(error)
        },
        () => {
          SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
          if (cont == "1") {
            this.route.navigate([`/adults/program-guide/${pgResume}`])
          }
          else
            this.route.navigate([`/adults/program-guide/s35001`])
        })
  }
  // /introduction

  loginadult(res) {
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
    localStorage.setItem("email", res['Email'])
    localStorage.setItem("name", res.Name)
    let nameupdate = localStorage.getItem(
      "nameupdate"
    );
    let namedata = localStorage.getItem('name').split(' ')
    this.modaldata['email'] = localStorage.getItem('email');
    this.modaldata['firstname'] = namedata[0];
    this.modaldata['lastname'] = namedata[1] ? namedata[1] : '';
    // this.freescreens();
    localStorage.setItem("text", JSON.stringify(this.text))
    localStorage.setItem("video", JSON.stringify(this.video))
    localStorage.setItem("audio", JSON.stringify(this.audio))
    localStorage.setItem("moduleId", JSON.stringify(this.moduleId))
    localStorage.setItem("question", JSON.stringify(this.question))
    localStorage.setItem("reflection", JSON.stringify(this.reflection))
    localStorage.setItem("feedbackSurvey", JSON.stringify(this.feedbackSurvey))
    this.userId = JSON.parse(localStorage.getItem("userId"))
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
    this.getBookmarks()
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
        localStorage.setItem("userEmail", JSON.stringify(res.Email))
        localStorage.setItem("userName", JSON.stringify(this.userName))

      } else {
        sessionStorage.setItem("userId", JSON.stringify(this.userId))
        sessionStorage.setItem("userEmail", JSON.stringify(res.Email))
        sessionStorage.setItem("userName", JSON.stringify(this.userName))
      }
    }
  }


  freescreens() {
    this.aservice.freeScreens().subscribe(res => {
      this.x = []
      let result = res.map(a => a.FreeScrs);
      let arr;
      result = result.forEach(element => {
        if (element && element.length !== 0) {
          this.x.push(element.map(a => a.ScrNo))
          arr = Array.prototype.concat.apply([], this.x);
        }
      })
      localStorage.setItem("freeScreens", JSON.stringify(arr))
    }



    )
  }

  getBookmarks() {
    this.aservice.getBookmarks(this.userId)
      .subscribe(res => {
        this.bookmarks = res
        this.bookmarks = this.bookmarks.map(a => parseInt(a.ScrNo));
        localStorage.setItem("bookmarkList", JSON.stringify(this.bookmarks))

      })

  }

  getclcickevent(event) {
    if (event === 'enablepopup') {
      this.enablepopup.nativeElement.click();
    }
  }

  goBack() {
    this.location.back()
  }

  Logevent(route, params, evtName) {
    this.logeventservice.logEvent(evtName);

    if (params != '' && route != '') {
      this.router.navigate([route, params]);
    } else if (route != '') {
      if (route == '/adults/adverts-work' ||
        route == '/adults/adverts-student' ||
        route == '/adults/adverts-about' ||
        route == '/adults/help-support/faq' ||
        route == '/adults/help-support/terms-conditions' ||
        route == '/adults/help-support/support' ||
        route == '/adults/partnership-webpage/partnership-index/') {
        this.navigate(route);
        return;
      }
      this.router.navigate([route])
    }
  }

  navigate(url) {
    this.router.navigate([url], { replaceUrl: true, skipLocationChange: true });
  }

  routeDailyCheckIn(){
    this.logeventservice.logEvent("Click_daily-checkin");
    this.router.navigate(['/adults/daily-checkin'], { state: { source: 'search' } });
  }

  GetWisdomScreens() {
    this.aservice.GetWisdomScreens().subscribe(res => {
      this.wisdomExerciseList = res;
      var allCompletedScreen: boolean = false;
      let data = this.wisdomExerciseList.filter(x => x.completed == '1');
      if (this.wisdomExerciseList.length == data.length) {
        allCompletedScreen = true;
      }
      console.log(data.length);
      let exercise: any
      let emptyList = false;
      let increaseExcercise = false;
      //   Any of the exercise is not completed
      if (data.length == 0) {
        emptyList = true;
        data = this.wisdomExerciseList;
        exercise = data[0];
      }
      else {
        var incomppletedExercise = this.wisdomExerciseList.filter(x => x.completed == '0');
        if (incomppletedExercise.length > 0) {
          exercise = incomppletedExercise[0];
        } else {
          exercise = data[data.length - 1];
        }
        // It contains data may be some exercise is completed
        var completed = this.wisdomExerciseList.filter(x => x.SessionNo == exercise.SessionNo && x.completed == '0');
        if (completed.length == 0) {
          increaseExcercise = true;
          emptyList = true;
        }
      }
      // Setting final title and Exercise no
      this.Title = exercise.Title;

      this.exerciseNo = !increaseExcercise ? exercise.SessionNo.substring(exercise.SessionNo.length - 2)
        : ((parseInt(exercise.SessionNo.substring(exercise.SessionNo.length - 2))) + 1).toString();

      if (allCompletedScreen) {
        this.exerciseNo = "1";
      }
      if (this.exerciseNo == "13") {
        this.exerciseNo = "1";
      }
      // Checking the length if its less than 10  to append for current session number
      if (this.exerciseNo.length == 1) {
        this.exerciseNo = "0" + this.exerciseNo;
      }
      if (incomppletedExercise && incomppletedExercise.length > 0) {
        this.day = !emptyList ? (parseInt(exercise.ScreenNo.substring(6, exercise.ScreenNo.length))).toString() : "0";
      } else {
        this.day = !emptyList ? (parseInt(exercise.ScreenNo.substring(6, exercise.ScreenNo.length)) + 1).toString() : "0";
      }
      var sessionNo = exercise.SessionNo.substring(0, exercise.SessionNo.length - 2) + this.exerciseNo;


      //Pushing final list for display
      for (let item of this.wisdomExerciseList.filter(x => x.SessionNo == sessionNo)) {
        let obj = {
          " SessionNo": item.SessionNo,
          "ScreenNo": item.ScreenNo,
          "completed": item.completed,
          "day": item.ScreenNo.substring(6, item.ScreenNo.length),
          "Title": item.Title
        }
        this.currentList.push(obj);
      }
      if (this.currentList.length > 0) {
        this.Title = this.currentList[0].Title;
      }
      // Dynamic Scroll
      setTimeout(() => {
        var editable = document.querySelector(".editable")?.getBoundingClientRect().x;
        var wediv = document.querySelector(".ae_days")?.getBoundingClientRect().x;
        if (document.querySelector(".ae_days")) {
          document.querySelector(".ae_days").scrollLeft = editable - wediv;
        }

      }, 5000);

      
    })
  }



  getWisdomClass(exercise) {
    if (exercise.completed == '1') {
      return ' uneditable';
    } else if (exercise.completed == '0' && this.day == exercise.day) {
      return ' editable';
    } else {
      return ' inactive';
    }
  }

  RouteToWisdomExercise(exercise) {

    this.logeventservice.logEvent("click_Awareness_exercise");
    /*
     var weR = exercise?.ScreenNo;
     localStorage.setItem("moduleId", JSON.stringify(75))
     this.aservice.clickModule(75, this.userId)
       .subscribe(res => {
         
         this.qrList = res
         weR = "s" + res.lastVisitedScreen
         // continue where you left
         if (res.lastVisitedScreen === '') {
           localStorage.setItem("lastvisited", 'F')
         }
         else {
           localStorage.setItem("lastvisited", 'T')
         }
         // /continue where you left
         sessionStorage.setItem("weR", weR)
         this.mediaPercent = parseInt(res.MediaPercent)
         this.freeScreens = res.FreeScrs.map(a => a.ScrNo);
         localStorage.setItem("freeScreens", JSON.stringify(this.freeScreens))
         localStorage.setItem("mediaPercent", JSON.parse(this.mediaPercent))
         localStorage.setItem("qrList", JSON.stringify(this.qrList))

       },
         error => {
           console.log(error)
         });  */

    if (exercise != null) {
      SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
      this.router.navigate(['adults/wisdom-exercise/s' + exercise.ScreenNo.substring(0, exercise.ScreenNo.length - 2)], {
        state: {
          day: exercise.day,
        }
      });
    } else {
      SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
      this.router.navigate(['adults/wisdom-exercise/']);
    }
  }
  navigateToPathway(url) {
    this.logeventservice.logEvent("click_" + url.split("/")[3]);

    SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
    this.router.navigate([url]);
  }

  rightToJournal(journal) {
    SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
    if (journal) {
      this.router.navigate(["/adults/journal"]);
      this.logeventservice.logEvent("click_journal");
    } else {
      this.router.navigate(["/adults/journal"], { queryParams: { isGuided: true } });
      this.logeventservice.logEvent("click_guided_questions");
    }
  }

  logEvent(event, url) {
    this.logeventservice.logEvent(event);
    if(url!="") {
      SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
      this.router.navigate([url]);
    }
  }

  DashboardLogevent(route, params, evtName) {
    SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
    this.logeventservice.logEvent(evtName);
    if (params != '' && route != '') {
      if (route === '/adults/daily-practise' || route === '/adults/daily-checkin') {
        const isLoggedIn = localStorage.getItem('isloggedin') === 'T';
        const isSubscribed = localStorage.getItem('Subscriber') === '1';
        if (isSubscribed) {
          this.router.navigate([route, params], { state: { source: 'search' } });
          return;
        }
        if (!isLoggedIn) {
          this.showModal = true;
          return;
        }
        const lr = this.loginResponse || JSON.parse(localStorage.getItem('loginResponse') || 'null');
        const base = lr && lr.NoOfDPVisits ? parseInt(lr.NoOfDPVisits as any, 10) : 0;
        if (base > 2) {
          this.showModal = true;
          return;
        }
        let sc = parseInt(localStorage.getItem('dpClicks') || '0');
        if (isNaN(sc)) sc = 0;
        if ((base + sc) >= 2) {
          this.showModal = true;
          return;
        }
        localStorage.setItem('dpClicks', (sc + 1).toString());
      }
      this.router.navigate([route, params], { state: { source: 'search' } });
    } else if (route != '') {
      if (route === '/adults/daily-checkin') {
        const isLoggedIn = localStorage.getItem('isloggedin') === 'T';
        const isSubscribed = localStorage.getItem('Subscriber') === '1';
        if (!isSubscribed) {
          if (!isLoggedIn) {
            this.showModal = true;
            return;
          }
          const lr = this.loginResponse || JSON.parse(localStorage.getItem('loginResponse') || 'null');
          const base = lr && lr.NoOfDPVisits ? parseInt(lr.NoOfDPVisits as any, 10) : 0;
          if (base > 2) {
            this.showModal = true;
            return;
          }
          let sc = parseInt(localStorage.getItem('dpClicks') || '0');
          if (isNaN(sc)) sc = 0;
          if ((base + sc) >= 2) {
            this.showModal = true;
            return;
          }
          localStorage.setItem('dpClicks', (sc + 1).toString());
        }
      }
      this.router.navigate([route], { state: { source: 'search' } })
    }
  }

getExpandClass(){
    !this.isExpanded ? 'd-none' :'';
  }


  routeToFindAnswer(param) {
    SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
    localStorage.setItem('lastRoute', param);
    this.logeventservice.logEvent("click_find-answers-" + param);
    this.router.navigate(['/adults/find-answers/' + param]);
  }

    viewDetails() {
      SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
      this.logeventservice.logEvent("click_view_details");

      this.router.navigate(["/adults/onboarding/user-profile"]);
    }

    survey() {
      SharedService.setDataInLocalStorage(Constant.NaviagtedFrom, this.router.url);
      this.logeventservice.logEvent("click_take_survey");

        this.router.navigate(["/adults/wisdom-survey"], { state: { 'isUseCloseButton': true } });
      }
  
  onModalClose(event: string) {
    this.showModal = false;
    if (event === 'ok') {
      this.router.navigate([SharedService.getprogramName(), 'subscription', 'start-your-free-trial']);
    }
  }

}
