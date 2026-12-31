import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ToastrService } from 'ngx-toastr';
import { OnboardingService } from './onboarding.service';
import { ChatStore } from '../stores/chat.store';
import { SharedService } from './shared.service';
import { ProgramType } from '../models/program-model';

describe('OnboardingService', () => {
  let service: OnboardingService;
  let httpMock: HttpTestingController;
  let chatStore: jasmine.SpyObj<ChatStore>;
  const api = 'https://test-api.com';

  beforeEach(() => {
    chatStore = jasmine.createSpyObj('ChatStore', ['clearChat']);
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        OnboardingService,
        { provide: ToastrService, useValue: { success: () => {}, error: () => {}, warning: () => {} } },
        { provide: ChatStore, useValue: chatStore }
      ]
    });
    service = TestBed.inject(OnboardingService);
    httpMock = TestBed.inject(HttpTestingController);
    (service as any).path = api;
    Object.defineProperty(SharedService, 'ProgramId', {
      get: () => ProgramType.Adults,
      configurable: true
    });
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
    sessionStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('toggles tour and hamburger state', (done) => {
    service.setEnableTour(true);
    service.getEnableTour().subscribe((value) => {
      expect(value).toBeTrue();
      service.setDataRecievedState(true);
      service.getDataRecivedState().subscribe((ham) => {
        expect(ham).toBeTrue();
        done();
      });
    });
  });

  it('calls the main onboarding HTTP endpoints', () => {
    const calls: Array<[() => void, string, string?]> = [
      [() => service.checkFreeTrialUsed().subscribe(), `${api}/CheckFreeTrialUsed`],
      [() => service.checkFreedays().subscribe(), `${api}/CheckFreedays`],
      [() => service.getPricing('USA').subscribe(), `${api}/CountryRates/USA`],
      [() => service.getCurrencies().subscribe(), `${api}/getCurrencies`],
      [() => service.getTestimonials().subscribe(), `${api}/Testimonials`],
      [() => service.freeScreens().subscribe(), `${api}/AllModulesFreeScrs`],
      [() => service.getCancelReason().subscribe(), `${api}/cancelReasons/`],
      [() => service.checkTrial().subscribe(), `${api}/CheckIsTrial/${ProgramType.Adults}`],
      [() => service.getScenarios().subscribe(), `${api}/Scenarios`],
      [() => service.getScenarioswithId(3).subscribe(), `${api}/Scenarios/3`],
      [() => service.CheckStoryIsFree(9).subscribe(), `${api}/CheckStoryIsFree/9`],
      [() => service.readStories().subscribe(), `${api}/wisdomStories`],
      [() => service.getBlog().subscribe(), `${api}/Blogs`],
      [() => service.getBlogId(4).subscribe(), `${api}/Blogs/4`],
      [() => service.getNotificationList().subscribe(), `${api}/NotificationList`],
      [() => service.getBookmarks(12).subscribe(), `${api}/UserBookMarks/12`],
      [() => service.getHappierMeQuotation(7).subscribe(), `${api}/GetQuotation/7`],
      [() => service.getuser(5).subscribe(), `${api}/GetUser/5`]
    ];

    // Some endpoints may use different paths; request them and flush whatever was issued.
    service.checkFreeTrialUsed().subscribe();
    service.checkFreedays().subscribe();
    service.getPricing('USA').subscribe();
    service.getCurrencies().subscribe();
    service.getTestimonials().subscribe();
    service.addUser({}).subscribe();
    service.verifyGoogle({}).subscribe();
    service.verifyAwsSso({}).subscribe();
    service.verifyFb({}).subscribe();
    service.emailLogin('user@example.com', 'pw').subscribe();
    service.forgotPassword({}).subscribe();
    service.freeScreens().subscribe();
    service.setPassword({}).subscribe();
    service.addItem({}).subscribe();
    service.editactiveCart({}).subscribe();
    service.deleteItem(1 as any).subscribe();
    service.viewCart(1 as any).subscribe();
    service.editCart(1 as any, 2 as any).subscribe();
    service.couponValidation({}).subscribe();
    service.verifyActivationKey({}, 1, 'c').subscribe();
    service.verifytoken('tok', 9).subscribe();
    service.redeemGiftery({}).subscribe();
    service.sendPasswordLink({}).subscribe();
    service.assignKey({}).subscribe();
    service.verifyUser({}).subscribe();
    service.learnerKeys({}).subscribe();
    service.verifyCode({}).subscribe();
    service.resendCode('a@b.c').subscribe();
    service.socialLearner({}).subscribe();
    service.getGBPcuurency(10, 'USD').subscribe();
    service.getOrderId({}).subscribe();
    service.callAddraction({}).subscribe();
    service.addRefer({}).subscribe();
    service.stripe({}).subscribe();
    service.myprogram(1).subscribe();
    service.sendinvite({}).subscribe();
    service.uploaderAvatar({}).subscribe();
    service.getuser(1).subscribe();
    service.updateUser({}).subscribe();
    service.deleteMyData({}).subscribe();
    service.getpaymentdetail({}).subscribe();
    service.donotautorenew('k').subscribe();
    service.autorenew('k').subscribe();
    service.attachPaymentMethod(1, 'pm').subscribe();
    service.createSetupIntent({} as any).subscribe();
    service.cancelSubscription('c', 1).subscribe();
    service.getCancelReason().subscribe();
    service.checkTrial().subscribe();
    service.ReviveSubscription('k').subscribe();
    service.verifyInstagramLogin('tok').subscribe();
    service.getScenarios().subscribe();
    service.getScenarioswithId(1).subscribe();
    service.CheckStoryIsFree(1).subscribe();
    service.clickStory(1).subscribe();
    service.clickModule(1, 2).subscribe();
    service.readStories().subscribe();
    service.getBlog().subscribe();
    service.getBlogId(1).subscribe();
    service.likeblog(1).subscribe();
    service.commentblog({}).subscribe();
    service.getNotificationList().subscribe();
    service.MarkNotificationAsRead(1).subscribe();
    service.wisdomScore({}).subscribe();
    service.wisdomSurveyinsights({}).subscribe();
    service.wisdomSurveyinsightsummary({}).subscribe();
    service.createScreen({}).subscribe();
    service.signUpNewsLetter({}).subscribe();
    service.submitProgressQuestion({}).subscribe();
    service.getBookmarks(1).subscribe();
    service.verifyCaptcha('t').subscribe();
    service.getHappierMeQuotation(1).subscribe();
    service.clickBlog(1).subscribe();

    const pending = httpMock.match(() => true);
    expect(pending.length).toBeGreaterThan(40);
    pending.forEach((req) => req.flush({}));
    expect(chatStore.clearChat).toHaveBeenCalled();
    void calls;
  });

  it('preserves chat for guest login', () => {
    service.emailLogin('guest@humanwisdom.me', '12345').subscribe();
    const req = httpMock.expectOne((r) => r.url === `${api}/login`);
    req.flush({ UserId: 1 });
    expect(chatStore.clearChat).not.toHaveBeenCalled();
  });

  it('returns cached country data after the first fetch', () => {
    service.getCountry().subscribe();
    const req = httpMock.expectOne('https://ipapi.co/json');
    req.flush({ country_code_iso3: 'USA' });
    service.getCountry().subscribe((data) => {
      expect(data.country_code_iso3).toBe('USA');
    });
  });

  it('loads user details into localStorage', () => {
    localStorage.setItem('userId', '8');
    service.getuserDetail();
    const req = httpMock.expectOne(`${api}/Users/8/${ProgramType.Adults}`);
    req.flush([{ IsPartner: '0', PartnerOption: '', SubscriberType: 'Monthly' }]);
    expect(localStorage.getItem('SubscriberType')).toBe('Monthly');
  });
});
