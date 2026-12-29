import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { CertificationComponent } from './certification.component';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('CertificationComponent', () => {
  let component: CertificationComponent;
  let fixture: ComponentFixture<CertificationComponent>;

  beforeEach(async () => {
    localStorage.setItem('name', 'Alex');
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });
    await TestBed.configureTestingModule({
      declarations: [CertificationComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [{ provide: Router, useValue: {} }]
    }).compileComponents();
    fixture = TestBed.createComponent(CertificationComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => localStorage.clear());

  it('should mark the program as adults', () => {
    component.ngOnInit();
    expect(component.isAdults).toBeTrue();
    expect(component.userName).toBe('Alex');
  });

  it('should capitalize the first letter', () => {
    expect(component.capitalizeFirstLetter('alex')).toBe('Alex');
  });

  it('should format today with an ordinal suffix', () => {
    const formatted = component.getTodayDate();
    expect(formatted).toMatch(/\d+(st|nd|rd|th) [A-Za-z]+ \d{4}/);
  });
});
