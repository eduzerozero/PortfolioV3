import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController, } from '@angular/common/http/testing';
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
        website: '',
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
        expect(component.submitSuccess).toBe(false);
    });

    it('should reject submissions without privacy consent', async () => {
        await fillValidForm();

        component.privacyAccepted = false;

        fixture.detectChanges();
        await fixture.whenStable();

        component.onSubmit(form);

        httpMock.expectNone(endpoint);

        expect(component.submitSuccess).toBe(false);
        expect(component.isSubmitting).toBe(false);
    });

    it('should reject invalid email addresses', async () => {
        await fillValidForm();

        component.contactData.email = 'invalid-email';

        fixture.detectChanges();
        await fixture.whenStable();

        expect(form.controls['email'].invalid).toBe(true);

        component.onSubmit(form);

        httpMock.expectNone(endpoint);

        expect(component.isSubmitting).toBe(false);
        expect(component.submitSuccess).toBe(false);
    });

    it('should reject whitespace-only names', async () => {
        await fillValidForm();

        component.contactData.name = '     ';

        fixture.detectChanges();
        await fixture.whenStable();

        component.onSubmit(form);

        httpMock.expectNone(endpoint);
        expect(component.submitError).toBe(true);
    });

    it('should send valid contact data using POST', async () => {
        await fillValidForm();

        component.onSubmit(form);

        const request = httpMock.expectOne(endpoint);

        expect(request.request.method).toBe('POST');
        expect(request.request.body).toEqual(validData);
        expect(component.isSubmitting).toBe(true);

        request.flush({
            success: true,
            message: 'Nachricht wurde versendet',
        });

        expect(component.submitSuccess).toBe(true);
        expect(component.isSubmitting).toBe(false);
    });

    it('should prevent duplicate submissions', async () => {
        await fillValidForm();

        component.onSubmit(form);
        component.onSubmit(form);

        const requests = httpMock.match(endpoint);

        expect(requests.length).toBe(1);

        requests.forEach((request) => {
            request.flush({
                success: true,
                message: 'Nachricht wurde versendet',
            });
        });
    });

    it('should handle server errors without losing input', async () => {
        await fillValidForm();

        component.onSubmit(form);

        const request = httpMock.expectOne(endpoint);

        request.flush('Internal Server Error', {
            status: 500,
            statusText: 'Internal Server Error',
        });

        expect(component.submitError).toBe(true);
        expect(component.submitSuccess).toBe(false);
        expect(component.isSubmitting).toBe(false);
        expect(component.contactData).toEqual(validData);
    });

    it('should include the honeypot field in the request', async () => {
        await fillValidForm();

        component.contactData.website = 'https://example.com';

        component.onSubmit(form);

        const request = httpMock.expectOne(endpoint);

        expect(request.request.body.website).toBe('https://example.com');

        request.flush({
            success: true,
            message: 'Nachricht wurde versendet',
        });

        expect(component.contactData.website).toBe('');
    });

    it('should reject unsuccessful JSON responses', async () => {
        await fillValidForm();

        component.onSubmit(form);

        const request = httpMock.expectOne(endpoint);

        request.flush({
            success: false,
            error: 'Mail delivery failed',
        });

        expect(component.submitSuccess).toBe(false);
        expect(component.submitError).toBe(true);
        expect(component.isSubmitting).toBe(false);
        expect(component.contactData).toEqual(validData);
    });
    it('should reject empty server responses', async () => {
        await fillValidForm();

        component.onSubmit(form);

        const request = httpMock.expectOne(endpoint);

        request.flush(null, {
            status: 200,
            statusText: 'OK',
        });

        expect(component.submitSuccess).toBe(false);
        expect(component.submitError).toBe(true);
        expect(component.isSubmitting).toBe(false);
        expect(component.contactData).toEqual(validData);
    });

    it('should reset the form after successful submission', async () => {
        await fillValidForm();

        component.onSubmit(form);

        const request = httpMock.expectOne(endpoint);

        request.flush({
            success: true,
            message: 'Nachricht wurde versendet',
        });

        expect(component.contactData.name).toBe('');
        expect(component.contactData.email).toBe('');
        expect(component.contactData.message).toBe('');
        expect(component.contactData.website).toBe('');
        expect(component.privacyAccepted).toBe(false);
        expect(component.submitSuccess).toBe(true);
        expect(component.submitError).toBe(false);
        expect(component.isSubmitting).toBe(false);
    });

    it('should reject non-boolean success values', async () => {
        await fillValidForm();

        component.onSubmit(form);

        const request = httpMock.expectOne(endpoint);

        request.flush({
            success: 'true',
        });

        expect(component.submitSuccess).toBe(false);
        expect(component.submitError).toBe(true);
        expect(component.isSubmitting).toBe(false);
        expect(component.contactData).toEqual(validData);
    });
});
