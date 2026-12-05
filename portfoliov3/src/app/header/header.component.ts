import {
  Component,
  ChangeDetectionStrategy,
  AfterViewInit,
  OnDestroy,
  HostListener,
} from '@angular/core';

import { TranslateModule, TranslateService } from '@ngx-translate/core';

interface NavigationItem {
  id: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-header',
  imports: [TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  activeSection = 'start';
  mobileMenuOpen = false;

  private scrollContainer: HTMLElement | null = null;
  private animationFrame = 0;

  readonly navigationItems: NavigationItem[] = [
    {
      id: 'start',
      label: 'header.home',
      icon: 'M3 10L12 3L21 10V21H15V14H9V21H3Z',
    },

    {
      id: 'whyme',
      label: 'header.whyme',
      icon: 'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7 M4 21V18C4 14 20 14 20 18V21Z',
    },

    {
      id: 'skills',
      label: 'header.skills',
      icon: 'M8 6L2 12L8 18 M16 6L22 12L16 18 M14 4L10 20',
    },

    {
      id: 'mywork',
      label: 'header.mywork',
      icon: 'M3 7H10L12 9H21V20H3Z M3 7V4H9L12 7H21V9',
    },

    {
      id: 'reference',
      label: 'header.education',
      icon: 'M2 9L12 4L22 9L12 14Z M6 11V17C9 21 15 21 18 17V11 M22 9V17',
    },

    {
      id: 'contact',
      label: 'header.contact',
      icon: 'M3 5H21V19H3Z M3 6L12 13L21 6',
    },
  ];

  constructor(private translate: TranslateService) {}

  ngAfterViewInit(): void {
    this.scrollContainer = document.getElementById('scroll');

    this.scrollContainer?.addEventListener(
      'scroll',
      this.scheduleSectionUpdate,
      { passive: true },
    );

    window.addEventListener('scroll', this.scheduleSectionUpdate, {
      passive: true,
    });

    this.scheduleSectionUpdate();
  }

  private readonly scheduleSectionUpdate = (): void => {
    if (this.animationFrame) {
      return;
    }

    this.animationFrame = requestAnimationFrame(() => {
      this.animationFrame = 0;
      this.updateActiveSection();
    });
  };

  private updateActiveSection(): void {
    const mobile = window.innerWidth <= 900;

    const viewportCenter = mobile
      ? window.innerHeight / 2
      : 172 + (window.innerWidth - 172) / 2;

    let closestSection = this.activeSection;
    let shortestDistance = Number.POSITIVE_INFINITY;

    for (const item of this.navigationItems) {
      const section = document.getElementById(item.id);

      if (!section) {
        continue;
      }

      const rect = section.getBoundingClientRect();

      const start = mobile ? rect.top : rect.left;
      const end = mobile ? rect.bottom : rect.right;

      const distance =
        viewportCenter < start
          ? start - viewportCenter
          : viewportCenter > end
            ? viewportCenter - end
            : 0;

      if (distance < shortestDistance) {
        shortestDistance = distance;
        closestSection = item.id;
      }
    }

    this.activeSection = closestSection;
  }

  selectSection(section: string): void {
    this.activeSection = section;
    this.mobileMenuOpen = false;
  }

  openBurgerMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  switchLanguegs(language: string): void {
    this.translate.use(language);
  }

  @HostListener('document:keydown.escape')
  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  @HostListener('window:resize')
  onResize(): void {
    this.scheduleSectionUpdate();
  }

  ngOnDestroy(): void {
    this.scrollContainer?.removeEventListener(
      'scroll',
      this.scheduleSectionUpdate,
    );

    window.removeEventListener('scroll', this.scheduleSectionUpdate);

    cancelAnimationFrame(this.animationFrame);
  }
}
