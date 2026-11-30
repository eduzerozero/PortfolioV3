import { Component, ChangeDetectionStrategy } from '@angular/core';
import { StartsiteComponent } from './startsite/startsite.component';
import { WhyMeComponent } from './why-me/why-me.component';
import { ReferenceComponent } from './reference/reference.component';
import { MyworkComponent } from './mywork/mywork.component';
import { MyconetentComponent } from './myconetent/myconetent.component';
import { LetusworkComponent } from './letuswork/letuswork.component';

import { MyskillsComponent } from './myskills/myskills.component';

@Component({
    selector: 'app-maincontent',
    imports: [
        StartsiteComponent,
        WhyMeComponent,
        ReferenceComponent,
        MyworkComponent,
        ReferenceComponent,
        MyconetentComponent,
        LetusworkComponent,
        MyskillsComponent
    ],
    templateUrl: './maincontent.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './maincontent.component.scss'
})
export class MaincontentComponent {

}
