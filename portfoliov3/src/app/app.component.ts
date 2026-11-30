import { AfterViewInit, Component, ChangeDetectionStrategy } from '@angular/core';

import { RouterOutlet } from '@angular/router';

import { HeaderComponent } from './header/header.component';

import { FooterComponent } from './shared/footer/footer.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
    selector: 'app-root',
    imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    TranslateModule
],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit{
  title = 'portfoliov3';


  ngAfterViewInit(): void {
    const bodyElement = document.getElementById("scroll");
    let isScrolling: boolean | number = false; 

    if (bodyElement) {
      bodyElement.addEventListener("wheel", function (e: WheelEvent) {
        if (isScrolling) {
          return;
        }

        isScrolling = true;

        if (e.deltaY > 0) {
          bodyElement.scrollBy({ left: 520, behavior: 'smooth' });
        } else {
          bodyElement.scrollBy({ left: -520, behavior: 'smooth' });
        }

        setTimeout(() => {
          isScrolling = false;
        }, 200);  
      }, { passive: false });
    }
  }
}
