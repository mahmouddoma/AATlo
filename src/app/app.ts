import { AfterViewInit, Component, DestroyRef, inject, signal } from '@angular/core';
import { Header } from './header';
import { Hero } from './hero';
import { Services } from './services';
import { Work } from './work';
import { Process } from './process';
import { Contact } from './contact';
import { I18nService } from './i18n.service';
import { ScrollService } from './scroll.service';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Services, Work, Process, Contact],
  template: `
    <app-header />
    <main>
      <app-hero />
      <app-services />
      <app-work />
      <app-process />
      <app-contact />
    </main>
    <footer class="foot">
      <div class="wrap foot-in">
        <span>{{ i18n.t().footer.rights }}</span>
        <nav>
          <a href="#services">{{ i18n.t().nav.services }}</a>
          <a href="#work">{{ i18n.t().nav.work }}</a>
          <a href="#process">{{ i18n.t().nav.process }}</a>
          <a href="#contact">{{ i18n.t().nav.contact }}</a>
        </nav>
      </div>
    </footer>
    <div class="mobile-bar" [class.hidden]="contactVisible()">
      <a href="#contact" class="btn btn-blue mobile-bar-cta">{{ i18n.t().nav.cta }}</a>
      <a
        href="https://wa.me/201508236313"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-wa mobile-bar-wa"
        [attr.aria-label]="i18n.t().contact.whatsapp"
        [title]="i18n.t().contact.whatsapp"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z" />
        </svg>
      </a>
    </div>
    <button
      type="button"
      class="back-top"
      [class.show]="scroll.scrolled()"
      [class.above-bar]="!contactVisible()"
      (click)="scrollToTop()"
      [attr.aria-label]="i18n.t().footer.backToTop"
      [title]="i18n.t().footer.backToTop"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>`,
})
export class App implements AfterViewInit {
  i18n = inject(I18nService);
  scroll = inject(ScrollService);
  private destroyRef = inject(DestroyRef);

  readonly contactVisible = signal(false);

  ngAfterViewInit() {
    if (typeof IntersectionObserver === 'undefined' || typeof document === 'undefined') return;
    const target = document.getElementById('contact');
    if (!target) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) this.contactVisible.set(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    obs.observe(target);
    this.destroyRef.onDestroy(() => obs.disconnect());
  }

  scrollToTop() {
    if (typeof window === 'undefined') return;
    window.scrollTo({ top: 0, behavior: this.scroll.reduced ? 'auto' : 'smooth' });
  }
}
