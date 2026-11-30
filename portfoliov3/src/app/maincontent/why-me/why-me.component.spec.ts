import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';
import { WhyMeComponent } from './why-me.component';

describe('WhyMeComponent', () => {
  let component: WhyMeComponent;
  let fixture: ComponentFixture<WhyMeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhyMeComponent, TranslateModule.forRoot()],
    }).compileComponents();

    fixture = TestBed.createComponent(WhyMeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
