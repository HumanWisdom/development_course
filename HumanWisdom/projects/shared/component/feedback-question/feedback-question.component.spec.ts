import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FeedbackQuestionComponent } from './feedback-question.component';

describe('FeedbackQuestionComponent', () => {
  let component: FeedbackQuestionComponent;
  let fixture: ComponentFixture<FeedbackQuestionComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    await TestBed.configureTestingModule({
      declarations: [FeedbackQuestionComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(FeedbackQuestionComponent);
    component = fixture.componentInstance;
    component.skipToPage = '/breathing';
  });

  it('should log the skip page on init', () => {
    spyOn(console, 'log');
    component.ngOnInit();
    expect(console.log).toHaveBeenCalled();
  });

  it('should navigate adults to the skip page', () => {
    component.progName = 'adults';
    component.goToPage();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/breathing']);
  });

  it('should navigate teenagers without the adults prefix', () => {
    component.progName = 'teenagers';
    component.goToPage();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/breathing']);
  });

  it('should go back', () => {
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
  });
});
