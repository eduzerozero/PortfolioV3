import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

interface LearningItem {
  id: string;
  number: string;
  category: string;
  title: string;
  institution: string;
  description: string;
  technologies: string[];
}

@Component({
  selector: 'app-reference',
  imports: [TranslateModule],
  templateUrl: './reference.component.html',
  styleUrl: './reference.component.scss',
})
export class ReferenceComponent {
  readonly learningItems: LearningItem[] = [
    {
      id: 'university',
      number: '01',
      category: 'learning.university.category',
      title: 'B.Sc. Cyber Security',
      institution: 'IU International University',
      description: 'learning.university.description',
      technologies: ['learning.tags.degree', 'learning.tags.inProgress'],
    },
    {
      id: 'tryhackme',
      number: '02',
      category: 'learning.tryhackme.category',
      title: 'TryHackMe',
      institution: 'learning.tryhackme.institution',
      description: 'learning.tryhackme.description',
      technologies: ['CTF', 'Linux', 'Security Labs'],
    },
    {
      id: 'development',
      number: '03',
      category: 'learning.development.category',
      title: 'Frontend Development',
      institution: 'Developer Akademie',
      description: 'learning.development.description',
      technologies: ['Angular', 'TypeScript', 'JavaScript'],
    },
    {
      id: 'independent',
      number: '04',
      category: 'learning.independent.category',
      title: 'learning.independent.title',
      institution: 'Cyber Security & Infrastructure',
      description: 'learning.independent.description',
      technologies: ['SIEM', 'Homelab', 'OWASP'],
    },
  ];
}
