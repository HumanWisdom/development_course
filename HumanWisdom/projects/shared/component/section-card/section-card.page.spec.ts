import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SectionCard } from './section-card.page';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';
import { LogEventService } from '../../services/log-event.service';

describe('SectionCard', () => {
  let component: SectionCard;
  let fixture: ComponentFixture<SectionCard>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLog: jasmine.SpyObj<LogEventService>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
    mockRouter.navigateByUrl.and.returnValue(Promise.resolve(true));
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);
    await TestBed.configureTestingModule({
      declarations: [SectionCard],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: AdultsService, useValue: {} },
        { provide: Router, useValue: mockRouter },
        { provide: LogEventService, useValue: mockLog },
        { provide: ActivatedRoute, useValue: {} }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(SectionCard);
    component = fixture.componentInstance;
    component.section = {
      section_name: 'Community',
      module: 'FORUM',
      icon_path: '',
      title: 'Forum',
      timing: '',
      subtitle: '',
      path: '/forum',
      image_path: ''
    } as any;
  });

  it('should log and navigate to the section path', () => {
    component.rouetToPath(component.section);
    expect(mockLog.logEvent).toHaveBeenCalledWith('click_Forum');
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/forum');
  });

  it('should update spacing and forum class', () => {
    component.updateStyles();
    expect(component.getStyles()).toEqual({ left: '2%' });
    expect(component.getForumClass()).toBe('mt0px');
  });
});
