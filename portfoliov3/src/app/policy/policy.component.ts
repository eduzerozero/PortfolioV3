import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FooterComponent } from '../shared/footer/footer.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-policy',
    imports: [
        FooterComponent,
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
