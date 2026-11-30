import { Component, ChangeDetectionStrategy } from '@angular/core';

import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-policy',
    imports: [
        TranslateModule
    ],
    templateUrl: './policy.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './policy.component.scss'
})
export class PolicyComponent {
  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('en');
  }
}
