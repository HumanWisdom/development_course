import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { IntroHappiermePage } from './intro-happierme.page';
import { LogEventService } from '../../services/log-event.service';
import { NavigationService } from '../../services/navigation.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('IntroHappiermePage', () => {
  let component: IntroHappiermePage;
  let fixture: ComponentFixture<IntroHappiermePage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockNav: jasmine.SpyObj<NavigationService>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockNav = jasmine.createSpyObj('NavigationService', ['navigateToBackLink']);
    mockNav.navigateToBackLink.and.returnValue(null);
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    spyOn(SharedService, 'getDataFromLocalStorage').and.returnValue(null);
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [IntroHappiermePage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: LogEventService, useValue: jasmine.createSpyObj('LogEventService', ['logEvent']) },
        { provide: NavigationService, useValue: mockNav }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(IntroHappiermePage);
    component = fixture.componentInstance;
  });

  it('should route media, toggle view more, and go back', () => {
    component.routeVideoaudio('link', '/adults/podcast', 'Podcasts');
    component.routeVideoaudio('video', '/adults/videopage/intro', 'Intro');
    component.routeVideoaudio('audio', '/adults/audio/intro', 'Audio');
    component.enableViewMore('key_ideas');
    expect(component.enablekeyideasViewMore).toBeFalse();
    component.enableViewLess('key_ideas');
    expect(component.enablekeyideasViewMore).toBeTrue();
    const click = jasmine.createSpy('click');
    component.enablepopup = { nativeElement: { click } } as any;
    component.getclcickevent('enablepopup');
    expect(click).toHaveBeenCalled();
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
    mockNav.navigateToBackLink.and.returnValue('/adults/home');
    component.goBack();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/home']);
  });
});
