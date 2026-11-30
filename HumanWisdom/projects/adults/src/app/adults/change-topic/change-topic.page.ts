import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { Location } from '@angular/common';
import { AdultsService } from '../adults.service';
import { ActivatedRoute } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NavigationStart, Router } from '@angular/router';
import { LogEventService } from '../../../../../shared/services/log-event.service';
import { AnalyticsEvents } from '../../../../../shared/services/analytics-events';
import { NavigationService } from '../../../../../shared/services/navigation.service';
import { SharedService } from '../../../../../shared/services/shared.service';
import { Constant } from '../../../../../shared/services/constant';
import { CommonService } from '../../../../../shared/services/common.service';


@Component({
  selector: 'app-change-topic',
  templateUrl: './change-topic.page.html',
  styleUrls: ['./change-topic.page.scss'],
})
export class ChangeTopicPage implements OnInit {
  @ViewChild('enablepopup') enablepopup: ElementRef;
  url: any;
  changeTopicList: any;
  isSelected: boolean = false;
  selectedId: any = "0";
  selectedname: any = "";

  isRoutedFromLogin = false;
  public loginResponse: any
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
  public text = 2
  public question = 6
  public reflection = 5
  public feedbackSurvey = 7
  public moduleId = 7
  public bookmarks = []
  public userId = 100;
  public introLogs = [];
  constructor(private location: Location, private service: AdultsService, public logeventservice: LogEventService,
    public router: Router, public activatedRoute: ActivatedRoute,private navigation:NavigationService, private commonService: CommonService) {
    let authtoken;
    this.activatedRoute.queryParams.subscribe(params => {
      authtoken = params?.authtoken
    });
    let app = localStorage.getItem("fromapp")
    if (authtoken && app && app === 'T') {
      localStorage.setItem('socialLogin', 'T');
      localStorage.setItem('acceptcookie', 'T')
      this.service.verifytoken(authtoken).subscribe((res) => {
        if (res) {
          this.isRoutedFromLogin = true;
          localStorage.setItem("email", res['Email'])
          localStorage.setItem("name", res['Name'])
          localStorage.setItem("userId", res['UserId'])
          let namedata = localStorage.getItem('name').split(' ');
          
          this.userId = res['UserId']
          this.commonService.loginadult(res)
          localStorage.setItem("FnName", namedata[0])
          localStorage.setItem("LName", namedata[1] ? namedata[1] : '')
          localStorage.setItem("Subscriber", res['Subscriber'])
          localStorage.setItem("NoOfVisits", res['NoOfVisits'])
        }
      })
    }
  }

  getIntroDashboardStatus()
  {
    this.service.getIntroDashboardStatus().subscribe(res => {
      if(res){
        this.introLogs = res;
      }
    });
  }

  ngOnInit() {
    this.releaseScrollLock();

    let loginResponse = JSON.parse(localStorage.getItem("loginResponse"))
    if(loginResponse==null){
      loginResponse = JSON.parse(sessionStorage.getItem("loginResponse"))
      localStorage.setItem("loginResponse",JSON.stringify(loginResponse));
    }
    let NoOfVisits = loginResponse?.NoOfVisits ?? 0;
    console.log("NoofVisits:" + NoOfVisits )
        this.isRoutedFromLogin = (NoOfVisits.toString() === '1' || window.history.state.routedFromLogin) ? true : false;
    this.getIntroDashboardStatus();
    console.log(NoOfVisits);
    this.changeTopicList = this.service.personalisedforyoulist;
    this.getUserPreferenceMapping();
  }

  private releaseScrollLock(): void {
    sessionStorage.setItem('openHamburger', 'false');
    document.body.style.removeProperty('overflow');
    document.documentElement.style.removeProperty('overflow');
    const menuCheckbox = document.getElementById('menu') as HTMLInputElement;
    if (menuCheckbox) {
      menuCheckbox.checked = false;
    }
  }

  getUserPreferenceMapping() {
    this.service.getUserpreference().subscribe(res => {
      if (res) {
        this.selectedId = res;
      }
    })
  }

  getclcickevent(event) {
    if (event === 'enablepopup') {
      this.enablepopup.nativeElement.click();
    }
  }

  goBack(){
    var url = this.navigation.navigateToBackLink();
    if(url==null){
      url = SharedService.getDataFromLocalStorage(Constant.NaviagtedFrom);
      if(url && url!=null && url != 'null'){
        this.router.navigate([url]);
      }else{
        this.location.back();
      }
     }else{
      this.router.navigate([url]);
    }
  }

  update(id, name) {
    console.log("update")
    this.logeventservice.logNewEvent(AnalyticsEvents.ADULT_CATEGORY_SCREEN5, { selected_option: name, option_id: id });
    this.service.AddUserPreference(this.selectedId).subscribe(res => {
      if (res) {
        this.logeventservice.logEvent('click_pick_topic_' +name);
        this.router.navigate(['/adults/change-topic/cards', id], {
          state: { routedFromLogin: this.isRoutedFromLogin }
        });
      }
    });
  }

  getTopicDisplayName(name: string): string {
    const map = {
      'Work and Leadership': 'Succeed at work',
      'Manage your mental wellbeing': 'Improve your mental health',
      'Relationships': 'Strengthen your relationships',
      'Habits and Addiction': 'Break addictive habits',
      'For Parents': 'Be a better parent',
      'Develop your self awareness': 'Build your self awareness',
      'Be happier': 'Be happier',
      'Deal with loss': 'Deal with loss',
      'Meditation': 'Meditation',
      'Manage your emotions': 'Manage your emotions'
    };
    return map[name] || name;
  }

  skip() {
    this.logeventservice.logNewEvent(AnalyticsEvents.ADULT_CATEGORY_SCREEN5, { selected_option: 'i am not sure', option_id: 0 });
    localStorage.setItem('fromImNotSure', 'T');
    if (SharedService.isSubscriber()) {
      const program = SharedService.getprogramName();
      this.router.navigate([`/${program}/today`]);
    } else {
      this.router.navigate(['/adults/subscription/try-free-and-subscribe']);
    }
  }

  updateList(id, name) {
    this.selectedId = id;
    this.selectedname = name;

    if (parseInt(id) > 0) {
      this.isSelected = true;
    }
    this.update(id,name);
  }

  redirectToDashboard(name){
   let data  =  SharedService.contentIdDataUsingTitle(name);
   if(data){
    let status = this.introLogs.filter(a=>a.dashboardID.toString()==data.id.toString());
    if(status.length > 0 && status[0].Visited == 0){
      return {
        status: true,
        data: data
      };
   }
   return {
    status: false,
    data: null
  };
  }
  return {
    status: false,
    data: null
  };
}

  next(){
    console.log("next")
    window.history.state.routedFromLogin = false;
    this.service.AddUserPreference(this.selectedId).subscribe(res => {
      if (res) {
        this.url = '/adults/adult-dashboard';
        this.router.navigate([this.url]);
      }
    });
  }

  loginadult(res) {
    this.loginResponse = res
    this.userId = res.UserId
    if (res['Email'] === "guest@humanwisdom.me") localStorage.setItem('guest', 'T')
    else localStorage.setItem("guest", 'F')
    sessionStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    localStorage.setItem("loginResponse", JSON.stringify(this.loginResponse))
    localStorage.setItem("token", JSON.stringify(res.access_token))
    localStorage.setItem("Subscriber", res.Subscriber)
    localStorage.setItem("userId", JSON.stringify(this.userId))
    localStorage.setItem("email", res['Email'])
    localStorage.setItem("name", res.Name)
    localStorage.setItem("text", JSON.stringify(this.text))
    localStorage.setItem("video", JSON.stringify(this.video))
    localStorage.setItem("audio", JSON.stringify(this.audio))
    localStorage.setItem("moduleId", JSON.stringify(this.moduleId))
    localStorage.setItem("question", JSON.stringify(this.question))
    localStorage.setItem("reflection", JSON.stringify(this.reflection))
    localStorage.setItem("feedbackSurvey", JSON.stringify(this.feedbackSurvey))
    this.userId = JSON.parse(localStorage.getItem("userId"))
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

    getBookmarks() {
      this.service.getBookmarks(this.userId)
        .subscribe(res => {
          this.bookmarks = res
          this.bookmarks = this.bookmarks.map(a => parseInt(a.ScrNo));
          localStorage.setItem("bookmarkList", JSON.stringify(this.bookmarks))
        })
    }

}
