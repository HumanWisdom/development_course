import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { EndHeaderComponent } from './end-header.component';
import { SharedService } from '../../services/shared.service';
import { ProgramType } from '../../models/program-model';

describe('EndHeaderComponent', () => {
  let component: EndHeaderComponent;
  let fixture: ComponentFixture<EndHeaderComponent>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    localStorage.setItem('token', JSON.stringify('tok'));
    mockRouter = jasmine.createSpyObj('Router', ['navigate'], { url: '/adults/breathing/s29000' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    Object.defineProperty(SharedService, 'ProgramId', { get: () => ProgramType.Adults, configurable: true });

    await TestBed.configureTestingModule({
      declarations: [EndHeaderComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: {} }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EndHeaderComponent);
    component = fixture.componentInstance;
    component.toc = 'breathing';
  });

  afterEach(() => localStorage.clear());

  it('should create and log the share url', () => {
    spyOn(console, 'log');
    component.sendIndex();
    expect(console.log).toHaveBeenCalled();
    expect(SharedService.isModuleEnd).toBeTrue();
  });

  it('should route adults to journal and forum', () => {
    component.routeJournal();
    component.routeForum();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/journal']);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/forum']);
  });
});
