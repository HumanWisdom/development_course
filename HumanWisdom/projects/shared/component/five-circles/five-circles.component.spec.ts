import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FiveCirclesComponent } from './five-circles.component';

describe('FiveCirclesComponent', () => {
  let component: FiveCirclesComponent;
  let fixture: ComponentFixture<FiveCirclesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FiveCirclesComponent],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
    fixture = TestBed.createComponent(FiveCirclesComponent);
    component = fixture.componentInstance;
  });

  it('should map colours and labels on init', () => {
    component.colours = ['a', 'b', 'c', 'd', 'e'];
    component.text = ['one', 'two', 'three', 'four', 'five'];
    component.ngOnInit();
    expect(component.c1).toBe('a');
    expect(component.c5).toBe('e');
    expect(component.t1).toBe('one');
    expect(component.t5).toBe('five');
  });
});
