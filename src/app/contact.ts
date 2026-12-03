import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { I18nService } from './i18n.service';
import { RevealDirective } from './reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, RevealDirective],
  template: `
    <section class="contact sec" id="contact">
      <div class="proc-dots" aria-hidden="true"></div>
      <div class="wrap contact-wrap">
        <div class="contact-info">
          <a href="#top" class="brand brand-dark" appReveal><img src="img/logo-dark.png" alt="ATLO" /></a>
          <p class="eyebrow contact-eyebrow" appReveal="80"><span class="dash"></span>{{ i18n.t().contact.eyebrow }}</p>
          <h2 class="h-xl2" appReveal="120">{{ i18n.t().contact.headingLine1 }}<br />{{ i18n.t().contact.headingLine2 }}<span class="orange">.</span></h2>
          <p class="lead light" appReveal="160">{{ i18n.t().contact.lead }}</p>

          <div class="contact-direct" appReveal="200">
            <span class="contact-direct-lbl">{{ i18n.t().contact.phoneLabel }}</span>
            <div class="contact-direct-row">
              <a class="contact-phone" href="tel:+201508236313">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
                <span dir="ltr">+20 15 08236313</span>
              </a>
              <a
                class="contact-wa-pill"
                href="https://wa.me/201508236313"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z" />
                </svg>
                <span>{{ i18n.t().contact.whatsappShort }}</span>
              </a>
            </div>
          </div>
        </div>

        <form class="form" appReveal="120" (ngSubmit)="submit(f)" #f="ngForm" novalidate>
          <div class="form-row">
            <div class="field" [class.invalid]="submitted() && (nameCtrl.invalid || !model.name.trim())">
              <label for="n">{{ i18n.t().contact.name }}</label>
              <input
                id="n"
                name="name"
                #nameCtrl="ngModel"
                type="text"
                inputmode="text"
                [placeholder]="i18n.t().contact.namePlaceholder"
                [(ngModel)]="model.name"
                required
                autocomplete="name"
                [attr.aria-invalid]="submitted() && (nameCtrl.invalid || !model.name.trim()) ? 'true' : null"
              />
              @if (submitted() && (nameCtrl.invalid || !model.name.trim())) {
                <span class="field-err" role="alert">{{ i18n.t().contact.nameError }}</span>
              }
            </div>
            <div class="field" [class.invalid]="submitted() && emailCtrl.invalid">
              <label for="e">{{ i18n.t().contact.email }}</label>
              <input
                id="e"
                name="email"
                #emailCtrl="ngModel"
                type="email"
                inputmode="email"
                [placeholder]="i18n.t().contact.emailPlaceholder"
                [(ngModel)]="model.email"
                required
                email
                autocomplete="email"
                [attr.aria-invalid]="submitted() && emailCtrl.invalid ? 'true' : null"
              />
              @if (submitted() && emailCtrl.invalid) {
                <span class="field-err" role="alert">{{ i18n.t().contact.emailError }}</span>
              }
            </div>
          </div>

          <div class="field">
            <span class="field-lbl" id="service-lbl">{{ i18n.t().contact.service }}</span>
            <div class="svc-chips" role="group" aria-labelledby="service-lbl">
              @for (opt of i18n.t().contact.serviceOptions; track $index) {
                <button
                  type="button"
                  class="svc-chip"
                  [class.on]="model.service === opt"
                  [attr.aria-pressed]="model.service === opt"
                  (click)="toggleService(opt)"
                >
                  {{ opt }}
                </button>
              }
            </div>
          </div>

          <div class="field">
            <label for="m">{{ i18n.t().contact.messageLabel }}</label>
            <textarea id="m" name="message" rows="3" [placeholder]="i18n.t().contact.messagePlaceholder" [(ngModel)]="model.message"></textarea>
          </div>

          <div class="form-actions">
            <button class="btn btn-orange btn-lg" type="submit">{{ i18n.t().contact.send }}</button>
            <a class="btn btn-wa btn-lg" href="https://wa.me/201508236313" target="_blank" rel="noopener noreferrer">{{ i18n.t().contact.whatsapp }}</a>
          </div>
          @if (sent()) { <p class="sent" role="status">{{ i18n.t().contact.sent }}</p> }
        </form>
      </div>
    </section>`,
})
export class Contact {
  i18n = inject(I18nService);
  model = { name: '', email: '', service: '', message: '' };
  submitted = signal(false);
  sent = signal(false);

  toggleService(opt: string) {
    this.model.service = this.model.service === opt ? '' : opt;
  }

  submit(form: NgForm) {
    this.submitted.set(true);
    if (form.invalid || !this.model.name.trim()) {
      this.sent.set(false);
      return;
    }
    this.sent.set(true);
  }
}
