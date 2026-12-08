import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

type ProjectCategory = 'security' | 'development';

interface Project {
  id: string;
  number: string;
  name: string;
  category: ProjectCategory;
  specialization: string;
  description: string;
  learned: string;
  technologies: string[];
  image?: string;
  github?: string;
  liveTest?: string;
}

@Component({
  selector: 'app-projects',
  imports: [TranslateModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  activeCategory: ProjectCategory = 'security';

  readonly projects: Project[] = [
    {
      id: 'wazuh-siem',
      number: '01',
      name: 'Wazuh SIEM',
      category: 'security',
      specialization: 'Detection Engineering',
      description: 'projects.wazuh.description',
      learned: 'projects.wazuh.learned',
      technologies: ['Wazuh', 'SIEM', 'Python', 'Linux', 'XML'],
    },
    {
      id: 'network-scanner',
      number: '02',
      name: 'Python Network Scanner',
      category: 'security',
      specialization: 'Network Security',
      description: 'projects.scanner.description',
      learned: 'projects.scanner.learned',
      technologies: ['Python', 'Sockets', 'Multithreading', 'JSON', 'pytest'],
      github: 'https://github.com/eduzerozero/python-network-scanner',
    },
    {
      id: 'homelab',
      number: '03',
      name: 'Cyber Security Homelab',
      category: 'security',
      specialization: 'Infrastructure Security',
      description: 'projects.homelab.description',
      learned: 'projects.homelab.learned',
      technologies: [
        'Linux',
        'Docker',
        'Raspberry Pi',
        'Pi-hole',
        'Cloudflare',
        'Portainer',
      ],
      github: 'https://github.com/eduzerozero/cybersecurity-homelab',
    },
    {
      id: 'owasp-juice-shop',
      number: '04',
      name: 'OWASP Juice Shop',
      category: 'security',
      specialization: 'Web Application Security',
      description: 'projects.owasp.description',
      learned: 'projects.owasp.learned',
      technologies: ['OWASP', 'Burp Suite', 'Kali Linux', 'Nmap', 'Docker'],
    },
    {
      id: 'join',
      number: '01',
      name: 'Join',
      category: 'development',
      specialization: 'Web Development',
      description: 'myWork.text1-Project1',
      learned: 'myWork.text3-Project1',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Firebase', 'Git'],
      image: 'assets/img/Property 1=Jon Hover.png',
      github: 'https://github.com/Sanorea/Join',
      liveTest: 'https://join.eduard-kammerzel.com/',
    },
    {
      id: 'mafia-5',
      number: '02',
      name: 'Mafia 5',
      category: 'development',
      specialization: 'Game Development',
      description: 'myWork2.text1-Project1',
      learned: 'myWork2.text3-Project1',
      technologies: ['JavaScript', 'HTML', 'CSS'],
      image: 'assets/img/mafia.png',
      github: 'https://github.com/xSportlich/Gangster-Game',
      liveTest: 'https://gangster-game.eduard-kammerzel.com/',
    },
  ];

  get filteredProjects(): Project[] {
    return this.projects.filter(
      (project) => project.category === this.activeCategory,
    );
  }

  setCategory(category: ProjectCategory): void {
    this.activeCategory = category;
  }
}
