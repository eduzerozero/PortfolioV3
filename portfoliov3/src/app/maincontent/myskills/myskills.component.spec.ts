import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';

import { MyskillsComponent } from './myskills.component';

describe('MyskillsComponent', () => {
  let component: MyskillsComponent;
  let fixture: ComponentFixture<MyskillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyskillsComponent, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(MyskillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should contain four skill categories', () => {
    expect(component.skillCategories).toHaveLength(4);
  });

  it('should contain cyber security skills', () => {
    const category = component.skillCategories.find(
      (item) => item.title === 'myskills.security',
    );

    expect(category?.skills).toContain('Wazuh SIEM');
    expect(category?.skills).toContain('Nmap');
    expect(category?.skills).toContain('Burp Suite');
  });

  it('should contain infrastructure skills', () => {
    const category = component.skillCategories.find(
      (item) => item.title === 'myskills.infrastructure',
    );

    expect(category?.skills).toContain('Linux');
    expect(category?.skills).toContain('Docker');
    expect(category?.skills).toContain('Cloudflare');
  });

  it('should not contain empty skill categories', () => {
    for (const category of component.skillCategories) {
      expect(category.skills.length).toBeGreaterThan(0);
    }
  });
});
