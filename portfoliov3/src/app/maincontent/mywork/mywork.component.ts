import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ProjectsComponent } from './projects/projects.component';

@Component({
  selector: 'app-mywork',
  imports: [ProjectsComponent, TranslateModule],
  templateUrl: './mywork.component.html',
  styleUrl: './mywork.component.scss',
})
export class MyworkComponent implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    this.changeColor();
  }

  private changeColor(): void {
    const navigation = document.getElementById('work');
    const target = document.querySelector('.target3');

    if (!navigation || !target) {
      return;
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        navigation.classList.toggle('white', entry.isIntersecting);
      });
    });

    this.observer.observe(target);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
