import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ModuleEndVideosComponent } from './module-end-videos.component';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('ModuleEndVideosComponent', () => {
  let component: ModuleEndVideosComponent;
  let fixture: ComponentFixture<ModuleEndVideosComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockService: jasmine.SpyObj<AdultsService>;

  beforeEach(async () => {
    localStorage.setItem('token', JSON.stringify('tok'));
    localStorage.setItem('saveUsername', JSON.stringify(true));
    localStorage.setItem('userId', JSON.stringify(9));
    localStorage.setItem('supportwisdomstories', JSON.stringify([
      { ScenarioID: 1 }, { ScenarioID: 2 }, { ScenarioID: 3 }, { ScenarioID: 4 }
    ]));
    mockRouter = jasmine.createSpyObj('Router', ['navigate'], { url: '/adults/breathing/s29000' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockService = jasmine.createSpyObj('AdultsService', ['clickModule']);
    mockService.clickModule.and.returnValue(of({ lastVisitedScreen: '29000' }));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [ModuleEndVideosComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: AdultsService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ModuleEndVideosComponent);
    component = fixture.componentInstance;
    component.moduleLink = '/adults/breathing';
    component.moduleId = 29;
    component.toc = 'breathing';
  });

  afterEach(() => localStorage.clear());

  it('should split wisdom stories into two rows', () => {
    expect(component.wisdomstoriesmoduleList.length).toBe(2);
    expect(component.wisdomstoriesmoduleList[0].length).toBe(2);
  });

  it('should load the user id on init', () => {
    component.ngOnInit();
    expect(component.userId).toBe(9);
  });

  it('should open a story', () => {
    component.viewstory({ ScenarioID: 3 });
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/wisdom-stories/view-stories'], { queryParams: { sId: '3' } });
  });

  it('should build a share url', () => {
    component.shareIndex();
    expect(component.socialShare).toBeTrue();
    expect(component.shareUrl).toContain('breathing');
  });

  it('should proceed into the next module', () => {
    component.ngOnInit();
    component.proceed();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/breathing']);
    expect(mockService.clickModule).toHaveBeenCalledWith(29, 9);
  });

  it('should route to the adult dashboard and journal', () => {
    component.goDashboard();
    component.routeJournal();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/adult-dashboard']);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/journal']);
  });
});
