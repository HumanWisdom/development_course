import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ImageTextComponent } from './image-text.component';
import { NgxCaptureService } from 'ngx-capture';
import { AdultsService } from '../../../adults/src/app/adults/adults.service';

describe('ImageTextComponent', () => {
  let component: ImageTextComponent;
  let fixture: ComponentFixture<ImageTextComponent>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate'], { url: '/adults/breathing/s29001' });
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    await TestBed.configureTestingModule({
      declarations: [ImageTextComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: NgxCaptureService, useValue: {} },
        { provide: AdultsService, useValue: {} },
        { provide: ActivatedRoute, useValue: {} },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();
    fixture = TestBed.createComponent(ImageTextComponent);
    component = fixture.componentInstance;
  });

  it('should create with the current page action', () => {
    expect(component).toBeTruthy();
  });

  it('should open the transcript route', () => {
    component.gotoTranscript();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/adults/breathing/s29001t']);
  });
});
