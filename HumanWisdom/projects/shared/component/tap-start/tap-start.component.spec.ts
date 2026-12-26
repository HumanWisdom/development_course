import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TapStartComponent } from './tap-start.component';
import { NgxCaptureService } from 'ngx-capture';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';
import { LogEventService } from '../../services/log-event.service';

describe('TapStartComponent', () => {
  let component: TapStartComponent;
  let fixture: ComponentFixture<TapStartComponent>;
  let mockLog: jasmine.SpyObj<LogEventService>;

  beforeEach(async () => {
    const mockRouter = jasmine.createSpyObj('Router', ['navigate', 'getCurrentNavigation']);
    mockRouter.getCurrentNavigation.and.returnValue(null);
    Object.defineProperty(mockRouter, 'url', { get: () => '/adults/breathing/s29001' });
    mockLog = jasmine.createSpyObj('LogEventService', ['logEvent']);

    await TestBed.configureTestingModule({
      declarations: [TapStartComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: NgxCaptureService, useValue: {} },
        { provide: AdultsService, useValue: {} },
        { provide: Router, useValue: mockRouter },
        { provide: LogEventService, useValue: mockLog }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TapStartComponent);
    component = fixture.componentInstance;
    component.screenName = 'Breathing';
  });

  afterEach(() => localStorage.clear());

  it('should extract the screen id from the url', () => {
    component.ngOnInit();
    expect(component.path).toBe('/adults/breathing/s29001');
    expect(component.scrId).toBe('29001');
  });

  it('should log and emit the next event', () => {
    spyOn(component.nextEmitter, 'emit');
    component.next();
    expect(mockLog.logEvent).toHaveBeenCalledWith('Click_TapToStart', true, 'Breathing');
    expect(component.nextEmitter.emit).toHaveBeenCalled();
  });
});
