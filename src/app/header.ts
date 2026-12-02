import { Component, DestroyRef, effect, inject, signal } from '@angular/core';
import { I18nService } from './i18n.service';
import { ScrollService } from './scroll.service';

@Component({
  selector: 'app-header',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
  template: `
    <header class="nav" [class.shrunk]="scroll.scrolled()">
      <div class="wrap nav-in">
        <a href="#top" class="brand" [attr.aria-label]="i18n.t().nav.homeLabel"><img src="img/logo-light.png" alt="ATLO" /></a>
        <nav [attr.aria-label]="i18n.t().nav.mainLabel">
          <a href="#services">{{ i18n.t().nav.services }}</a>
          <a href="#work">{{ i18n.t().nav.work }}</a>
          <a href="#process">{{ i18n.t().nav.process }}</a>
          <a href="#contact">{{ i18n.t().nav.contact }}</a>
        </nav>
        <div class="nav-actions">
          <button
            type="button"
            class="lang-switch"
            (click)="i18n.toggle()"
            [attr.aria-label]="i18n.t().nav.langToggleLabel"
          >
            <span [class.active]="!i18n.isRtl()">EN</span>
            <span class="lang-sep" aria-hidden="true">/</span>
            <span [class.active]="i18n.isRtl()">ع</span>
          </button>
          <a href="#contact" class="btn btn-blue nav-cta-desktop">{{ i18n.t().nav.cta }}</a>
          <button
            type="button"
            class="menu-btn"
            [class.open]="menuOpen()"
            (click)="toggleMenu()"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="mobile-sheet"
            [attr.aria-label]="menuOpen() ? i18n.t().nav.closeMenu : i18n.t().nav.openMenu"
          >
            <span></span><span></span>
          </button>
        </div>
      </div>
    </header>

    <div
      class="sheet-backdrop"
      [class.open]="menuOpen()"
      [attr.aria-hidden]="!menuOpen()"
      (click)="onBackdropClick($event)"
    >
      <div
        id="mobile-sheet"
        class="sheet"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="i18n.t().nav.mainLabel"
      >
        <nav class="sheet-links" [attr.aria-label]="i18n.t().nav.mainLabel">
          <a href="#services" (click)="closeMenu()"><span>{{ i18n.t().nav.services }}</span><i aria-hidden="true">{{ i18n.arrow() }}</i></a>
          <a href="#work" (click)="closeMenu()"><span>{{ i18n.t().nav.work }}</span><i aria-hidden="true">{{ i18n.arrow() }}</i></a>
          <a href="#process" (click)="closeMenu()"><span>{{ i18n.t().nav.process }}</span><i aria-hidden="true">{{ i18n.arrow() }}</i></a>
          <a href="#contact" (click)="closeMenu()"><span>{{ i18n.t().nav.contact }}</span><i aria-hidden="true">{{ i18n.arrow() }}</i></a>
        </nav>
        <div class="sheet-foot">
          <a href="#contact" class="btn btn-blue sheet-cta" (click)="closeMenu()">{{ i18n.t().nav.cta }}</a>
        </div>
      </div>
    </div>`,
})
export class Header {
  scroll = inject(ScrollService);
  i18n = inject(I18nService);
  private destroyRef = inject(DestroyRef);

  readonly menuOpen = signal(false);

  constructor() {
    effect(() => {
      if (typeof document === 'undefined') return;
      document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
    });
    this.destroyRef.onDestroy(() => {
      if (typeof document !== 'undefined') document.body.style.overflow = '';
    });
  }

  toggleMenu() { this.menuOpen.update((v) => !v); }
  closeMenu() { this.menuOpen.set(false); }
  onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) this.closeMenu();
  }
}
