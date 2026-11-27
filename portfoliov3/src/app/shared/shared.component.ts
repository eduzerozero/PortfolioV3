import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FooterComponent } from './footer/footer.component';

@Component({
    selector: 'app-shared',
    imports: [
        FooterComponent
    ],
    templateUrl: './shared.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './shared.component.scss'
})
export class SharedComponent {

}
