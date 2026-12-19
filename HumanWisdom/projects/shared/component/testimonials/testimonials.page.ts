import { Component, OnDestroy, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { LogEventService } from "../../services/log-event.service";
import { ForumService } from '../../forum/forum.service';
import { SharedService } from '../../services/shared.service';
import { CommonService } from '../../services/common.service';
import { ProgramType } from '../../models/program-model';
import { Constant } from '../../services/constant';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.page.html',
})
export class TestimonialsPage implements OnInit,OnDestroy {
  isAdults = false;
  divId :any;
  constructor(private readonly  location :Location,public router: Router,
    private readonly route: ActivatedRoute,
    private readonly  meta: Meta, public logeventservice: LogEventService, 
    private readonly title: Title) 
  { 
   this.divId = SharedService.getDataFromLocalStorage(Constant.TestimonialId);
   this.isAdults = SharedService.isAdultProgram();
  //  if(this.divId && this.divId !=null && this.divId!='' && this.divId!='null' ){
  //   this.scroll_to_Testimonial();
  
  //  }
  }

  ngOnInit() {
    this.logeventservice.logEvent('view_testimonials');
    this.title.setTitle('Inspiring Words: Our Testimonials on Mindfulness and Fulfillment')
    this.meta.updateTag({ property: 'title', content: 'Inspiring Words: Our Testimonials on Mindfulness and Fulfillment'})
    this.meta.updateTag({ property: 'description', content: 'Discover inspiring words and stories of transformation with our testimonials on mindfulness and fulfillment. Read about the impact that our community has had on the lives of others.' })
    this.meta.updateTag({ property: 'keywords', content: 'Wisdom testimonials,Personal growth testimonials,Self-improvement testimonials,Mindfulness testimonials,Inspirational testimonials,Motivational testimonials,Self-help testimonials,Life lessons testimonials,Positive mindset testimonials,Happiness testimonials,Success testimonials,Mental health testimonials,Emotional intelligence testimonials,Spiritual growth testimonials,Life coaching testimonials' })

    this.route.fragment.subscribe((fragment) => {
      if (fragment && fragment.trim()) {
        const slug = fragment.trim().toLowerCase();
        this.router.navigate([slug], { relativeTo: this.route, replaceUrl: true });
      }
    });

    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id && id.trim()) {
        this.divId = id.trim();
        this.scroll_to_Testimonial();
      } else if (this.divId && this.divId !== 'null' && this.divId !== '') {
        this.scroll_to_Testimonial();
      }
    });
  }

  goBack(){
    SharedService.setDataInLocalStorage(Constant.TestimonialId,Constant.EmptyString);
    this.location.back()
  }

  scroll_to_Testimonial(): void {
    if (!this.divId) {
      return;
    }
    const targetId = String(this.divId).trim().toLowerCase();
    setTimeout(() => {
      let element = document.getElementById(this.divId);
      if (!element) {
        const allWithId = Array.from(document.querySelectorAll('[id]'));
        element = allWithId.find(
          (el) => el.id && el.id.trim().toLowerCase() === targetId
        ) as HTMLElement | null;
      }
      if (element) {
        window.scrollTo({
          behavior: 'smooth',
          top:
            element.getBoundingClientRect().top -
            document.body.getBoundingClientRect().top -
            120,
        });
      }
    }, 700);
  }

  routeVideoaudio(url) {
        
                    this.router.navigate(['/' + SharedService.getprogramName() + url])

    
 }
 
  ngOnDestroy(): void {
    SharedService.setDataInLocalStorage(Constant.TestimonialId,Constant.EmptyString);
  }

}
