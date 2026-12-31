import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { of } from 'rxjs';
import { TestimonialsPage } from './testimonials.page';
import { LogEventService } from '../../services/log-event.service';
import { SharedService } from '../../services/shared.service';

describe('TestimonialsPage', () => {
  let component: TestimonialsPage;
  let fixture: ComponentFixture<TestimonialsPage>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    spyOn(SharedService, 'isAdultProgram').and.returnValue(true);
    spyOn(SharedService, 'getprogramName').and.returnValue('adults');
    spyOn(SharedService, 'getDataFromLocalStorage').and.returnValue('sam');
    spyOn(SharedService, 'setDataInLocalStorage');

    await TestBed.configureTestingModule({
      declarations: [TestimonialsPage],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        Title,
        Meta,
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation },
        { provide: LogEventService, useValue: jasmine.createSpyObj('LogEventService', ['logEvent']) },
        {
          provide: ActivatedRoute,
          useValue: {
            fragment: of(''),
            paramMap: of({ get: () => null }),
            snapshot: { paramMap: { get: () => null } }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TestimonialsPage);
    component = fixture.componentInstance;
  });

  it('should initialize, route, scroll, and go back', fakeAsync(() => {
    const el = document.createElement('div');
    el.id = 'sam';
    document.body.appendChild(el);
    component.ngOnInit();
    tick(700);
    component.routeVideoaudio('/testimonials');
    expect(mockRouter.navigate).toHaveBeenCalled();
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
    component.ngOnDestroy();
    document.body.removeChild(el);
  }));
});
