import { Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { BgShapes } from './bg-shapes';
import { I18nService } from './i18n.service';
import { RevealDirective } from './reveal.directive';
import { ScrollService } from './scroll.service';

type SceneKind = 'web' | 'saas' | 'systems' | 'design';

@Component({
  selector: 'app-services',
  imports: [BgShapes, RevealDirective],
  template: `
    <section class="sec gray" id="services">
      <app-bg [variant]="1" />
      <div class="wrap">
        <p class="eyebrow" appReveal><span class="dash"></span>{{ i18n.t().services.eyebrow }}</p>
        <h2 class="h-lg" appReveal="80">{{ i18n.t().services.headingLine1 }}<br />{{ i18n.t().services.headingLine2 }}</h2>
        <div class="cards" #track (scroll)="onTrackScroll()">
          @for (c of cards; track c.scene; let i = $index) {
            <article class="card" [class]="'card ' + c.tone" [appReveal]="i * 110">
              <span class="card-ic" [innerHTML]="safe(c.icon)"></span>
              <div class="card-scene" aria-hidden="true">
                @switch (c.scene) {
                  @case ('web') {
                    <svg class="scene-svg sc-web" viewBox="0 0 220 120" fill="none">
                      <rect x="14" y="8" width="192" height="104" rx="10" fill="#ffffff" stroke="rgba(16,17,20,.12)" stroke-width="1.2" />
                      <path d="M14.6 18a9.4 9.4 0 0 1 9.4-9.4h172a9.4 9.4 0 0 1 9.4 9.4v8H14.6z" fill="#f2f3f5" />
                      <circle cx="26" cy="17.5" r="2.6" fill="#ff5a1f" />
                      <circle cx="35" cy="17.5" r="2.6" fill="rgba(16,17,20,.22)" />
                      <circle cx="44" cy="17.5" r="2.6" fill="rgba(16,17,20,.14)" />
                      <line x1="14" y1="26" x2="206" y2="26" stroke="rgba(16,17,20,.06)" stroke-width="1" />
                      <rect class="sc-web-b1" x="24" y="34" width="172" height="22" rx="5" fill="#0044ff" />
                      <g class="sc-web-b2">
                        <rect x="24" y="62" width="114" height="5" rx="2.5" fill="rgba(16,17,20,.14)" />
                        <rect x="24" y="71" width="76" height="4" rx="2" fill="#f2f3f5" />
                      </g>
                      <rect class="sc-web-c1" x="24" y="81" width="52" height="13" rx="4" fill="#f2f3f5" />
                      <rect class="sc-web-c2" x="84" y="81" width="52" height="13" rx="4" fill="#f2f3f5" />
                      <rect class="sc-web-c3" x="144" y="81" width="52" height="13" rx="4" fill="#f2f3f5" />
                      <rect class="sc-web-cta" x="24" y="98" width="38" height="8" rx="4" fill="#ff5a1f" />
                    </svg>
                  }
                  @case ('saas') {
                    <svg class="scene-svg sc-saas" viewBox="0 0 220 120" fill="none">
                      <g transform="translate(110 62)">
                        <g class="sc-saas-l1">
                          <rect x="-46" y="-13" width="92" height="26" rx="7" transform="skewX(-22)" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.35)" stroke-width="1.2" />
                        </g>
                        <g class="sc-saas-l2">
                          <rect x="-46" y="-13" width="92" height="26" rx="7" transform="skewX(-22)" fill="rgba(255,255,255,.3)" stroke="rgba(255,255,255,.55)" stroke-width="1.2" />
                        </g>
                        <g class="sc-saas-l3">
                          <rect x="-46" y="-13" width="92" height="26" rx="7" transform="skewX(-22)" fill="#ffffff" />
                          <circle class="sc-saas-dot" cx="44" cy="-13" r="5" fill="#ff5a1f" />
                        </g>
                      </g>
                    </svg>
                  }
                  @case ('systems') {
                    <svg class="scene-svg sc-sys" viewBox="0 0 220 120" fill="none">
                      <rect x="16" y="10" width="188" height="28" rx="9" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.14)" stroke-width="1" />
                      <text x="28" y="29.5" class="sc-sys-num">{{ metricValue() }}</text>
                      <g class="sc-sys-badge">
                        <rect x="150" y="16" width="44" height="16" rx="5" fill="#ff5a1f" />
                        <text x="172" y="27.2" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">+12%</text>
                      </g>
                      <line x1="20" y1="108" x2="200" y2="108" stroke="rgba(255,255,255,.1)" stroke-width="1" />
                      <rect class="sc-sys-bar sc-sys-b1" x="28" y="80" width="32" height="28" rx="5" fill="rgba(255,255,255,.18)" />
                      <rect class="sc-sys-bar sc-sys-b2" x="72" y="68" width="32" height="40" rx="5" fill="rgba(255,255,255,.28)" />
                      <rect class="sc-sys-bar sc-sys-b3" x="116" y="54" width="32" height="54" rx="5" fill="#0044ff" />
                      <rect class="sc-sys-bar sc-sys-b4" x="160" y="44" width="32" height="64" rx="5" fill="#ff5a1f" />
                    </svg>
                  }
                  @case ('design') {
                    <svg class="scene-svg sc-ux" viewBox="0 0 220 120" fill="none">
                      <rect x="16" y="12" width="144" height="96" rx="10" stroke="rgba(16,17,20,.14)" stroke-width="1.2" stroke-dasharray="3 3" />
                      <circle cx="188" cy="34" r="9" fill="#0044ff" />
                      <circle cx="188" cy="58" r="9" fill="#ff5a1f" />
                      <circle cx="188" cy="82" r="9" fill="#f2f3f5" stroke="rgba(16,17,20,.12)" stroke-width="1" />
                      <rect class="sc-ux-rect" x="46" y="34" width="84" height="50" rx="12" fill="#0044ff" />
                      <g class="sc-ux-handles">
                        <rect x="42" y="30" width="92" height="58" rx="2" stroke="#ff5a1f" stroke-opacity=".45" stroke-width="1" stroke-dasharray="3 2" />
                        <rect x="39" y="27" width="6" height="6" rx="1" fill="#ffffff" stroke="#ff5a1f" stroke-width="1.4" />
                        <rect x="131" y="27" width="6" height="6" rx="1" fill="#ffffff" stroke="#ff5a1f" stroke-width="1.4" />
                        <rect x="39" y="85" width="6" height="6" rx="1" fill="#ffffff" stroke="#ff5a1f" stroke-width="1.4" />
                        <rect x="131" y="85" width="6" height="6" rx="1" fill="#ffffff" stroke="#ff5a1f" stroke-width="1.4" />
                      </g>
                      <g class="sc-ux-pen">
                        <path d="M0 0L13 5.5L7.6 7.8L5.4 13.4Z" fill="#101114" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" />
                      </g>
                    </svg>
                  }
                }
              </div>
              <div class="card-body">
                <h3>{{ i18n.t().services.cards[c.scene].title }}</h3>
                <p>{{ i18n.t().services.cards[c.scene].text }}</p>
                <a href="#contact" class="more">{{ i18n.t().services.learnMore }} <span>{{ i18n.arrow() }}</span></a>
              </div>
            </article>
          }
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
            @for (c of cards; track c.scene; let i = $index) {
              <button
                type="button"
                class="ctrl-dot"
                [class.on]="i === activeIdx()"
                (click)="goTo(i)"
                [attr.aria-label]="i18n.t().services.cards[c.scene].title"
              ></button>
            }
          </div>
          <button
            type="button"
            class="ctrl-btn ctrl-next"
            (click)="goTo(activeIdx() + 1)"
            [disabled]="activeIdx() === cards.length - 1"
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
export class Services {
  private san = inject(DomSanitizer);
  private scroll = inject(ScrollService);
  private destroyRef = inject(DestroyRef);
  i18n = inject(I18nService);

  private track = viewChild<ElementRef<HTMLElement>>('track');
  readonly activeIdx = signal(0);
  readonly metricValue = signal(128);

  safe(h: string) { return this.san.bypassSecurityTrustHtml(h); } // static, hard-coded icon markup only
  private stroke = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  cards: { tone: string; scene: SceneKind; icon: string }[] = [
    { tone: 'light', scene: 'web',
      icon: `<svg viewBox="0 0 24 24" ${this.stroke}><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>` },
    { tone: 'blue', scene: 'saas',
      icon: `<svg viewBox="0 0 24 24" ${this.stroke}><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>` },
    { tone: 'dark', scene: 'systems',
      icon: `<svg viewBox="0 0 24 24" ${this.stroke}><path d="M5 20V10a7 7 0 0 1 14 0v10"/><path d="M9 20v-6h6v6"/></svg>` },
    { tone: 'light', scene: 'design',
      icon: `<svg viewBox="0 0 24 24" ${this.stroke}><path d="M4 20l1-4L16 5a2 2 0 0 1 3 3L8 19l-4 1Z"/><path d="m14 7 3 3"/></svg>` },
  ];

  constructor() {
    if (typeof window === 'undefined' || this.scroll.reduced) return;
    const target = 128;
    const cycleMs = 4000;
    const countMs = 1500;
    const start = performance.now();
    const id = window.setInterval(() => {
      const elapsed = (performance.now() - start) % cycleMs;
      let next = target;
      if (elapsed < countMs) {
        const t = elapsed / countMs;
        next = Math.round((1 - Math.pow(1 - t, 3)) * target);
      } else if (elapsed > 3650) {
        next = 0;
      }
      if (next !== this.metricValue()) this.metricValue.set(next);
    }, 50);
    this.destroyRef.onDestroy(() => window.clearInterval(id));
  }

  onTrackScroll() {
    const el = this.track()?.nativeElement;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const step = first.offsetWidth + 14;
    if (step <= 0) return;
    const idx = Math.max(0, Math.min(this.cards.length - 1, Math.round(Math.abs(el.scrollLeft) / step)));
    if (idx !== this.activeIdx()) this.activeIdx.set(idx);
  }

  goTo(i: number) {
    const el = this.track()?.nativeElement;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const clamped = Math.max(0, Math.min(this.cards.length - 1, i));
    const step = first.offsetWidth + 14;
    el.scrollTo({ left: this.i18n.isRtl() ? -clamped * step : clamped * step, behavior: this.scroll.reduced ? 'auto' : 'smooth' });
    this.activeIdx.set(clamped);
  }
}
