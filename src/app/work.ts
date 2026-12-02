import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { BgShapes } from './bg-shapes';
import { I18nService } from './i18n.service';
import { RevealDirective } from './reveal.directive';
import { ScrollService } from './scroll.service';

@Component({
  selector: 'app-work',
  imports: [BgShapes, RevealDirective],
  template: `
    <section class="sec white" id="work">
      <app-bg [variant]="2" />
      <div class="wrap">
        <p class="eyebrow" appReveal><span class="dash"></span>{{ i18n.t().work.eyebrow }}</p>
        <h2 class="h-lg" appReveal="80">{{ i18n.t().work.heading }}</h2>
        <div class="work-grid" #track (scroll)="onTrackScroll()">
          <article class="work" appReveal="0">
            <span class="tag">{{ i18n.t().work.wasla.tag }}</span>
            <div class="shot" [attr.aria-label]="i18n.t().work.wasla.aria">
              <div class="shot-bar"><i></i><i></i><i></i></div>
              <div class="shot-view">
                <img src="img/wasla-login.jpg" [alt]="i18n.t().work.wasla.alt" class="shot-img" loading="lazy" />
              </div>
            </div>
            <h3>{{ i18n.t().work.wasla.title }}</h3>
            <p>{{ i18n.t().work.wasla.desc }}</p>
          </article>
          <article class="work" appReveal="140">
            <span class="tag">{{ i18n.t().work.avokatoo.tag }}</span>
            <div class="shot" [attr.aria-label]="i18n.t().work.avokatoo.aria">
              <div class="shot-bar"><i></i><i></i><i></i></div>
              <div class="shot-view"><img src="img/avokatoo-home.jpg" [alt]="i18n.t().work.avokatoo.alt" class="shot-img" loading="lazy" /></div>
            </div>
            <h3>{{ i18n.t().work.avokatoo.title }}</h3>
            <p>{{ i18n.t().work.avokatoo.desc }}</p>
          </article>
        </div>
        <div class="carousel-ctrl">
          <button
            type="button"
            class="ctrl-btn ctrl-prev"
            (click)="goTo(activeIdx() - 1)"
            [disabled]="activeIdx() === 0"
            [attr.aria-label]="i18n.t().footer.prev"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div class="ctrl-dots">
            <button type="button" class="ctrl-dot" [class.on]="activeIdx() === 0" (click)="goTo(0)" [attr.aria-label]="i18n.t().work.wasla.title"></button>
            <button type="button" class="ctrl-dot" [class.on]="activeIdx() === 1" (click)="goTo(1)" [attr.aria-label]="i18n.t().work.avokatoo.title"></button>
          </div>
          <button
            type="button"
            class="ctrl-btn ctrl-next"
            (click)="goTo(activeIdx() + 1)"
            [disabled]="activeIdx() === 1"
            [attr.aria-label]="i18n.t().footer.next"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>`,
})
export class Work {
  i18n = inject(I18nService);
  private scroll = inject(ScrollService);
  private track = viewChild<ElementRef<HTMLElement>>('track');
  readonly activeIdx = signal(0);

  onTrackScroll() {
    const el = this.track()?.nativeElement;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const step = first.offsetWidth + 14;
    if (step <= 0) return;
    const idx = Math.max(0, Math.min(1, Math.round(Math.abs(el.scrollLeft) / step)));
    if (idx !== this.activeIdx()) this.activeIdx.set(idx);
  }

  goTo(i: number) {
    const el = this.track()?.nativeElement;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const clamped = Math.max(0, Math.min(1, i));
    const step = first.offsetWidth + 14;
    el.scrollTo({ left: this.i18n.isRtl() ? -clamped * step : clamped * step, behavior: this.scroll.reduced ? 'auto' : 'smooth' });
    this.activeIdx.set(clamped);
  }
}
