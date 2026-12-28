import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdultsService } from '../../adults.service';
import { SharedService } from '../../../../../../shared/services/shared.service';
import { ProgramType } from '../../../../../../shared/models/program-model';
import { LogEventService } from '../../../../../../shared/services/log-event.service';
import { AnalyticsEvents } from '../../../../../../shared/services/analytics-events';

@Component({
  selector: 'app-cards',
  templateUrl: './cards.page.html',
  styleUrls: ['./cards.page.scss'],
})
export class CardsPage implements OnInit {
  id: any;
  topicName: string = '';
  cardsList: any[] = [];
  isAdults: boolean = true;
  isRoutedFromLogin: boolean = false;
  isLoading: boolean = true;
  Title: string = "";
  Subtitle: string = "";

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: AdultsService,
    private logEventService: LogEventService
  ) {
    this.isAdults = SharedService.ProgramId === ProgramType.Adults;
    this.id = this.route.snapshot.paramMap.get('id');
    const topic = this.service.personalisedforyoulist.find(item => item.id.toString() === this.id.toString());
    this.Title = topic?.title?.toString()??'Feel better.<br> Live better.';
    this.Subtitle = topic?.Subtitle?.toString() ?? '';


    // Retrieve state passed from routing navigation
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.isRoutedFromLogin = navigation.extras.state.routedFromLogin;
      //   this.Title = navigation.extras.state.title;
      // this.Subtitle = navigation.extras.state.subtitle;
    } else {
      // Fallback logic check
      let loginResponse = JSON.parse(localStorage.getItem("loginResponse") || sessionStorage.getItem("loginResponse") || "null");
      if (loginResponse && loginResponse.NoOfVisits) {
        this.isRoutedFromLogin = loginResponse.NoOfVisits.toString() === '1';
      }
    }
  }

  ngOnInit() {
    this.getTopicInfo();
    this.getOnboardingCards();
  }

  getTopicInfo() {
    const list = this.service.personalisedforyoulist;
    const match = list.find(item => item.id.toString() === this.id.toString());
    if (match) {
      this.topicName = this.getTopicDisplayName(match.name);
    } else {
      this.topicName = 'Recommendations';
    }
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

  getOnboardingCards() {
    this.isLoading = true;
    this.service.GetOnboardingPrefData(this.id).subscribe(
      (res: any) => {
        if (res && Array.isArray(res)) {
          const viewed = JSON.parse(sessionStorage.getItem('viewed_onboarding_cards') || '[]');
          this.cardsList = res.map(item => {
            const isViewed = viewed.includes(item.Url);
            const rawImg = item.ImgPath || item.imgPath || item.imgUrl || item.ImageUrl;
            return {
              ...item,
              ImgPath: this.getImgUrl(rawImg),
              formattedSubTitle: this.formatSubTitle(item.SubTitle),
              isViewed: isViewed
            };
          });
        }
        this.isLoading = false;
      },
      error => {
        console.error('Error fetching onboarding pref data:', error);
        this.isLoading = false;
      }
    );
  }

  getImgUrl(url: string) {
    if (!url) return 'https://d1tenzemoxuh75.cloudfront.net/assets/images/background/toc/51.webp';
    url = url.trim();
    if (url.startsWith('https://') || url.startsWith('http://')) return url;
    if (url.startsWith('/')) return `https://d1tenzemoxuh75.cloudfront.net${url}`;
    return `https://d1tenzemoxuh75.cloudfront.net/${url}`;
  }

  formatSubTitle(subtitle: string): string {
    if (!subtitle) return '';
    // Format "Video, 1 min" to "SHORT VIDEO • 01:00" or similar
    const parts = subtitle.split(',');
    if (parts.length === 2) {
      const type = parts[0].trim().toUpperCase();
      const duration = parts[1].trim().toUpperCase();
      let displayType = type;
      if (type === 'VIDEO') displayType = 'SHORT VIDEO';
      else if (type === 'PODCAST') displayType = 'PODCAST';
      else if (type === 'AUDIO MEDITATION') displayType = 'AUDIO MEDITATION';
      else if (type === 'MICROLEARNING') displayType = 'MICROLEARNING';
      
      return `${displayType} • ${duration}`;
    }
    return subtitle.toUpperCase();
  }

  getMediaIcon(card: any): string | null {
    const sub = (card.SubTitle || '').toLowerCase();
    if (sub.includes('video')) {
      return 'https://d1tenzemoxuh75.cloudfront.net/assets/svgs/v_1_4/play.svg';
    }
    if (sub.includes('podcast') || sub.includes('audio') || sub.includes('meditation') || sub.includes('soundscape')) {
      return 'https://d1tenzemoxuh75.cloudfront.net/assets/svgs/v_1_4/audio_play.svg';
    }
    if (sub.includes('module') || sub.includes('session') || sub.includes('microlearning')) {
      return 'https://d1tenzemoxuh75.cloudfront.net/assets/svgs/v_1_4/pathway.svg';
    }
    return null;
  }

  get allViewed(): boolean {
    if (this.cardsList.length === 0) return false;
    return this.cardsList.every(card => card.isViewed);
  }

  navigateToResource(card: any) {
    this.logEventService.logNewEvent(
      this.isAdults ? AnalyticsEvents.ADULT_VID_SCREEN6 : AnalyticsEvents.TEEN_VID_SCREEN6,
      { title: card?.Title, url: card?.Url }
    );
    // Mark card as viewed
    const viewed = JSON.parse(sessionStorage.getItem('viewed_onboarding_cards') || '[]');
    if (!viewed.includes(card.Url)) {
      viewed.push(card.Url);
      sessionStorage.setItem('viewed_onboarding_cards', JSON.stringify(viewed));
      card.isViewed = true;
    }

    // Dynamic program route prefix
    const program = SharedService.getprogramName();
    let targetUrl = card.Url;
    if (targetUrl.startsWith('/')) {
      targetUrl = `/${program}${targetUrl}`;
    } else {
      targetUrl = `/${program}/${targetUrl}`;
    }

    this.router.navigateByUrl(targetUrl);
  }

  goBack() {
    this.router.navigate(['/adults/change-topic']);
  }

  // onSkip() {
  //   const program = SharedService.getprogramName();
  //   this.router.navigate([`/${program}/olly-landing`], { state: { topicId: this.id } });
  // }

  onContinue() {
    if (this.allViewed) {
      this.logEventService.logNewEvent(
        this.isAdults ? AnalyticsEvents.ADULT_COMPLETE_ONBOARDING : AnalyticsEvents.TEEN_COMPLETE_ONBOARDING
      );
    } else {
      this.logEventService.logNewEvent(
        this.isAdults ? AnalyticsEvents.ADULT_SKIP_SCREEN6 : AnalyticsEvents.TEEN_SKIP_SCREEN6
      );
      this.logEventService.logNewEvent(
        this.isAdults ? AnalyticsEvents.ADULT_CATEGORY_SCREEN5 : AnalyticsEvents.TEEN_CATEGORY_SCREEN5,
        { 'i am not sure': 'i am not sure', option_id: 0 }
      );
    }
    const program = SharedService.getprogramName();
    // if (SharedService.isSubscriber()) {
    //   this.router.navigate([`/${program}/today`], { state: { topicId: this.id } });
    // } else {
    sessionStorage.setItem('subscriptionRedirectUrl', `/${program}/today`);
    sessionStorage.setItem('subscriptionRedirectState', JSON.stringify({ topicId: this.id }));
    this.router.navigate([`/${program}/today`], { state: { topicId: this.id } });
  }
}
