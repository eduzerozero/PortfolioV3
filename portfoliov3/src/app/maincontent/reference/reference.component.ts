import { AfterViewInit, Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { CommentsComponent } from './comments/comments.component';

import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-reference',
    imports: [
    CommentsComponent,
    TranslateModule
],
    templateUrl: './reference.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './reference.component.scss'
})
export class ReferenceComponent implements AfterViewInit{

  @ViewChild('commentsComponent') commentsComponent: CommentsComponent | any;

  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('en');
  }

  slideToComment(index: number) {
    this.commentsComponent.slideToComment(index);
  }

  ngAfterViewInit() {
    this.cangeColor(); 
  }

  cangeColor() {
    let contact: any = document.getElementById('contact');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          contact.classList.add('white');
        } else {
          contact.classList.remove('white');
        }
      });
    });
    
  
    const hiddenElements = document.querySelectorAll('.target4');
    hiddenElements.forEach((el) => observer.observe(el));
  }
}




