import {
  AfterViewInit,
  OnDestroy,
  Component,
  ChangeDetectionStrategy,
} from '@angular/core';

import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, TranslateModule],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss',
})
export class AppComponent implements AfterViewInit, OnDestroy {
  title = 'portfoliov3';

  private scrollContainer: HTMLElement | null = null;

  private readonly handleWheel = (event: WheelEvent): void => {
    if (
      !this.scrollContainer ||
      !event.cancelable ||
      window.innerWidth <= 900 ||
      event.ctrlKey
    ) {
      return;
    }

    // Enable horizontal scrolling only on the portfolio page.
    if (!this.scrollContainer.querySelector('app-maincontent')) {
      return;
    }

    const target = event.target;

    if (
      target instanceof Element &&
      target.closest('input, textarea, select, [contenteditable="true"]')
    ) {
      return;
    }

    if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
      return;
    }

    const multiplier =
      event.deltaMode === 1
        ? 16
        : event.deltaMode === 2
          ? this.scrollContainer.clientWidth
          : 1;

    event.preventDefault();

    this.scrollContainer.scrollBy({
      left: event.deltaY * multiplier,
      behavior: 'instant',
    });
  };

  ngAfterViewInit(): void {
    this.scrollContainer = document.getElementById('scroll');

    this.scrollContainer?.addEventListener('wheel', this.handleWheel, {
      passive: false,
    });
  }

  ngOnDestroy(): void {
    this.scrollContainer?.removeEventListener('wheel', this.handleWheel);
  }
}
