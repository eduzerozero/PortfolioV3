import {
  AfterViewInit,
  OnDestroy,
  Component,
  ChangeDetectionStrategy,
} from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-myskills',
  imports: [TranslateModule],
  templateUrl: './myskills.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './myskills.component.scss',
})
export class MyskillsComponent implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  readonly skillCategories = [
    {
      number: '01',
      title: 'myskills.security',
      skills: ['Wazuh SIEM', 'Burp Suite', 'Nmap', 'Kali Linux', 'OWASP'],
    },
    {
      number: '02',
      title: 'myskills.networking',
      skills: ['TCP/IP', 'DNS', 'DHCP', 'Port Scanning', 'IPv4 / IPv6'],
    },
    {
      number: '03',
      title: 'myskills.infrastructure',
      skills: [
        'Linux',
        'Docker',
        'Portainer',
        'Raspberry Pi',
        'Cloudflare',
        'Pi-hole',
      ],
    },
    {
      number: '04',
      title: 'myskills.development',
      skills: [
        'Python',
        'Angular',
        'TypeScript',
        'JavaScript',
        'Git / GitHub',
        'pytest',
      ],
    },
  ];

  ngAfterViewInit(): void {
    this.changeColor();
  }

  private changeColor(): void {
    const navItem = document.getElementById('myskills');
    const target = document.querySelector('.target2');

    if (!navItem || !target) return;

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        navItem.classList.toggle('white', entry.isIntersecting);
      });
    });

    this.observer.observe(target);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
