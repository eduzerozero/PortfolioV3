
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  imports: [TranslateModule],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('en');
  }

  openBurgerMenu() {
    document.getElementById('burger_menu')?.classList.toggle('responsov_menu');
  }

  switchLanguegs(language: string) {
    this.translate.use(language);
  }
}
