import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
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
            <a class="contact-phone" href="tel:+201508236313">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              <span dir="ltr">+20 15 08236313</span>
            </a>
          </div>
        </div>

        <form class="form" appReveal="120" (ngSubmit)="submit()" #f="ngForm" novalidate>
          <div class="form-row">
            <div class="field">
              <label for="n">{{ i18n.t().contact.name }}</label>
              <input id="n" name="name" type="text" inputmode="text" [placeholder]="i18n.t().contact.name" [(ngModel)]="model.name" required autocomplete="name" />
            </div>
            <div class="field">
              <label for="e">{{ i18n.t().contact.email }}</label>
              <input id="e" name="email" type="email" inputmode="email" [placeholder]="i18n.t().contact.email" [(ngModel)]="model.email" required autocomplete="email" />
            </div>
          </div>

          <div class="field">
            <label for="s">{{ i18n.t().contact.service }}</label>
            <select id="s" name="service" [(ngModel)]="model.service">
              <option value="" disabled>{{ i18n.t().contact.service }}</option>
              @for (opt of i18n.t().contact.serviceOptions; track $index) {
                <option [value]="opt">{{ opt }}</option>
              }
            </select>
          </div>

          <div class="field">
            <label for="m">{{ i18n.t().contact.messageLabel }}</label>
            <textarea id="m" name="message" rows="4" [placeholder]="i18n.t().contact.messagePlaceholder" [(ngModel)]="model.message"></textarea>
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
  sent = signal(false);
  submit() { this.sent.set(true); }
}
