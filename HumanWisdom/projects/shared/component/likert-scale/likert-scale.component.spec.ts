import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { LikertScaleComponent } from './likert-scale.component';

describe('LikertScaleComponent', () => {
  let component: LikertScaleComponent;
  let fixture: ComponentFixture<LikertScaleComponent>;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockLocation: jasmine.SpyObj<Location>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    mockLocation = jasmine.createSpyObj('Location', ['back']);
    await TestBed.configureTestingModule({
      declarations: [LikertScaleComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: Location, useValue: mockLocation }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(LikertScaleComponent);
    component = fixture.componentInstance;
    component.skipToPage = '/stress';
  });

  it('should log the skip page on init', () => {
    spyOn(console, 'log');
    component.ngOnInit();
    expect(console.log).toHaveBeenCalled();
  });

  it('should navigate adults and teenagers to the skip page', () => {
    component.progName = 'adults';
    component.goToPage();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/stress']);
    component.progName = 'teenagers';
    component.goToPage();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/stress']);
  });

  it('should go back', () => {
    component.goBack();
    expect(mockLocation.back).toHaveBeenCalled();
  });
});
