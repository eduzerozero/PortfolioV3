import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-letuswork',
  imports: [TranslateModule],
  templateUrl: './letuswork.component.html',
  styleUrl: './letuswork.component.scss',
})
export class LetusworkComponent {
  readonly currentYear = new Date().getFullYear();

  readonly contactLinks = [
    {
      id: 'email',
      label: 'Email',
      description: 'contact.links.email',
      url: 'mailto:likeaedu@gmail.com',
      image: 'assets/img/Vector.png',
      external: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      description: 'contact.links.linkedin',
      url: 'https://www.linkedin.com/in/eduard-kammerzel-877b77206/',
      image: 'assets/img/Vector2.png',
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      description: 'contact.links.github',
      url: 'https://github.com/eduzerozero',
      image: 'assets/img/Vector3.png',
      external: true,
    },
  ];
}
