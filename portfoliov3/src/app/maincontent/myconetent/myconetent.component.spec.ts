import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';
import { NgForm } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { MyconetentComponent } from './myconetent.component';

describe('MyconetentComponent', () => {
  let component: MyconetentComponent;
  let fixture: ComponentFixture<MyconetentComponent>;
  let httpMock: HttpTestingController;
  let form: NgForm;

  const endpoint = '/sendMail.php';

  const validData = {
    name: 'Test User',
    email: 'test@example.com',
    message: 'This is a valid test message.',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyconetentComponent, TranslateModule.forRoot()],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(MyconetentComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);

    fixture.detectChanges();
    await fixture.whenStable();

    form = fixture.debugElement
      .query(By.directive(NgForm))
      .injector.get(NgForm);
  });

  afterEach(() => {
    httpMock.verify();
  });

  async function fillValidForm(): Promise<void> {
    component.contactData = { ...validData };
    component.privacyAccepted = true;

    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reject an empty form', () => {
    component.onSubmit(form);

    httpMock.expectNone(endpoint);
    expect(component.submitSuccess).toBeFalse();
  });

  it('should reject invalid email addresses', async () => {
    await fillValidForm();

    component.contactData.email = 'invalid-email';

    fixture.detectChanges();
    await fixture.whenStable();

    expect(form.controls['email'].invalid).toBeTrue();

    component.onSubmit(form);

    httpMock.expectNone(endpoint);

    expect(component.isSubmitting).toBeFalse();
    expect(component.submitSuccess).toBeFalse();
  });

  it('should reject invalid email addresses', async () => {
    await fillValidForm();

    component.contactData.email = 'invalid-email';

    fixture.detectChanges();
    await fixture.whenStable();

    expect(form.controls['email'].invalid).toBeTrue();

    component.onSubmit(form);

    httpMock.expectNone(endpoint);

    expect(component.isSubmitting).toBeFalse();
    expect(component.submitSuccess).toBeFalse();
  });

  it('should reject whitespace-only names', async () => {
    await fillValidForm();

    component.contactData.name = '     ';

    fixture.detectChanges();
    await fixture.whenStable();

    component.onSubmit(form);

    httpMock.expectNone(endpoint);
    expect(component.submitError).toBeTrue();
  });

  it('should send valid contact data using POST', async () => {
    await fillValidForm();

    component.onSubmit(form);

    const request = httpMock.expectOne(endpoint);

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(validData);
    expect(component.isSubmitting).toBeTrue();

    request.flush('Message sent');

    expect(component.submitSuccess).toBeTrue();
    expect(component.isSubmitting).toBeFalse();
  });

  it('should prevent duplicate submissions', async () => {
    await fillValidForm();

    component.onSubmit(form);
    component.onSubmit(form);

    const requests = httpMock.match(endpoint);

    expect(requests.length).toBe(1);

    requests.forEach((request) => {
      request.flush('Message sent');
    });
  });

  it('should reset the form after successful submission', async () => {
    await fillValidForm();

    component.onSubmit(form);

    const request = httpMock.expectOne(endpoint);

    request.flush('Message sent');

    expect(component.contactData.name).toBe('');
    expect(component.contactData.email).toBe('');
    expect(component.contactData.message).toBe('');
    expect(component.privacyAccepted).toBeFalse();
    expect(component.submitSuccess).toBeTrue();
  });

  it('should handle server errors without losing input', async () => {
    await fillValidForm();

    component.onSubmit(form);

    const request = httpMock.expectOne(endpoint);

    request.flush('Internal Server Error', {
      status: 500,
      statusText: 'Internal Server Error',
    });

    expect(component.submitError).toBeTrue();
    expect(component.submitSuccess).toBeFalse();
    expect(component.isSubmitting).toBeFalse();
    expect(component.contactData).toEqual(validData);
  });
});
