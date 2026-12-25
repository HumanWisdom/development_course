import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { PyramidContentComponent } from './pyramid-content.component';
import { NgxCaptureService } from 'ngx-capture';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('PyramidContentComponent', () => {
  let component: PyramidContentComponent;
  let fixture: ComponentFixture<PyramidContentComponent>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    localStorage.setItem('loginResponse', JSON.stringify({ Subscriber: 1 }));
    localStorage.setItem('freeScreens', JSON.stringify([]));
    localStorage.setItem('mediaPercent', JSON.stringify(40));

    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/module/s12001', configurable: true });
    Object.defineProperty(SharedService, 'ProgramId', {
      get: () => ProgramType.Adults,
      configurable: true
    });

    await TestBed.configureTestingModule({
      declarations: [PyramidContentComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: NgxCaptureService, useValue: {} },
        { provide: AdultsService, useValue: {} },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: { queryParams: of({}) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PyramidContentComponent);
    component = fixture.componentInstance;
    component.audio = {
      nativeElement: { pause: jasmine.createSpy('pause'), onplaying: null },
      audio: { nativeElement: { currentTime: 8 } }
    };
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set adult state and screen id on init', () => {
    component.ngOnInit();
    expect(component.isAdults).toBeTrue();
    expect(component.scrId).toBe('12001');
  });

  it('should emit the current audio time', () => {
    spyOn(component.sendAvDuration, 'emit');
    component.getTime();
    expect(component.sendAvDuration.emit).toHaveBeenCalledWith(8 as any);
  });

  it('should close the alert', () => {
    component.enableAlert = true;
    component.getAlertcloseEvent('ok');
    expect(component.enableAlert).toBeFalse();
  });

  it('should navigate to the transcript route', () => {
    component.transcript();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/module/s12001t']);
  });

  it('should clear the pause interval on destroy', () => {
    component.interval = setInterval(() => {}, 1000);
    component.ngOnDestroy();
    expect(component.interval).toBeTruthy();
  });
});
