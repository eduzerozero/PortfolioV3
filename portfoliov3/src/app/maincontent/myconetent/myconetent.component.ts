import { HttpClient } from '@angular/common/http';
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ChangeDetectionStrategy,
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { finalize, timeout } from 'rxjs';

interface ContactData {
  name: string;
  email: string;
  message: string;
  website: string;
}

interface ContactResponse {
  success: boolean;
  message?: string;
  error?: string;
}

@Component({
  selector: 'app-myconetent',
  imports: [FormsModule, TranslateModule],
  templateUrl: './myconetent.component.html',
  styleUrl: './myconetent.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class MyconetentComponent implements AfterViewInit, OnDestroy {
  contactData: ContactData = {
    name: '',
    email: '',
    message: '',
    website: '',
  };

  privacyAccepted = false;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  private readonly endpoint = '/sendMail.php';

  private observer?: IntersectionObserver;

  constructor(private http: HttpClient) {}

  onSubmit(form: NgForm): void {
    if (form.invalid || !this.privacyAccepted || this.isSubmitting) {
      form.form.markAllAsTouched();
      return;
    }

    const payload: ContactData = {
      name: this.contactData.name.trim(),
      email: this.contactData.email.trim(),
      message: this.contactData.message.trim(),
      website: this.contactData.website,
    };

    this.submitSuccess = false;
    this.submitError = false;

    if (
      payload.name.length < 2 ||
      payload.name.length > 100 ||
      payload.email.length > 254 ||
      payload.message.length < 10 ||
      payload.message.length > 2000
    ) {
      this.submitError = true;
      return;
    }

    this.isSubmitting = true;

    this.http
      .post<ContactResponse>(this.endpoint, payload)
      .pipe(
        timeout(30000),
        finalize(() => {
          this.isSubmitting = false;
        }),
      )
      .subscribe({
        next: (response) => {
          if (response?.success !== true) {
            this.submitError = true;
            return;
          }

          this.submitSuccess = true;

          form.resetForm();

          this.contactData = {
            name: '',
            email: '',
            message: '',
            website: '',
          };

          this.privacyAccepted = false;
        },
        error: () => {
          this.submitError = true;
        },
      });
  }

  ngAfterViewInit(): void {
    this.observeNavigation();
  }

  private observeNavigation(): void {
    const navigation = document.getElementById('contact2');
    const target = document.querySelector('.target4');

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
