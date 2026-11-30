import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-letuswork',
    imports: [
        TranslateModule
    ],
    templateUrl: './letuswork.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './letuswork.component.scss'
})
export class LetusworkComponent {
  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('en');
  }
}
