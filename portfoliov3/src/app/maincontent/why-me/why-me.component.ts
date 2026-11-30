import { AfterViewInit, Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-why-me',
  imports: [TranslateModule],
  templateUrl: './why-me.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './why-me.component.scss',
})
export class WhyMeComponent implements AfterViewInit {
  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('en');
  }

  ngAfterViewInit() {
    this.cangeColor();
  }

  cangeColor() {
    const contact = document.getElementById('whyme2');

    if (!contact) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          contact.classList.add('white');
        } else {
          contact.classList.remove('white');
        }
      });
    });

    const hiddenElements = document.querySelectorAll('.target1');
    hiddenElements.forEach((el) => observer.observe(el));
  }
}
