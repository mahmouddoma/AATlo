import { Component, inject } from '@angular/core';
import { BgShapes } from './bg-shapes';
import { I18nService } from './i18n.service';
import { MARK_ARCH, MARK_FOOT } from './mark-paths';

@Component({
  selector: 'app-hero',
  imports: [BgShapes],
  template: `
    <section class="hero sec" id="top">
      <app-bg [variant]="0" />
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow hero-eyebrow"><span class="dash"></span>{{ i18n.t().hero.eyebrow }}</p>
          <h1 class="h-xl">
            <span class="line"><span class="w" style="--i:0">{{ i18n.t().hero.line1 }}</span></span>
            <span class="line"><span class="w" style="--i:1">{{ i18n.t().hero.line2Start }}</span> <span class="w blue" style="--i:2">{{ i18n.t().hero.line2Accent }}</span><span class="w dot" style="--i:3">.</span></span>
          </h1>
          <p class="lead hero-lead">{{ i18n.t().hero.lead }}</p>
          <div class="hero-cta">
            <a href="#contact" class="btn btn-blue btn-lg">{{ i18n.t().hero.ctaPrimary }}</a>
            <a href="#work" class="btn btn-orange btn-lg">{{ i18n.t().hero.ctaSecondary }} {{ i18n.arrow() }}</a>
          </div>
        </div>

        <div class="hero-art" aria-hidden="true">
          <div class="float">
            <svg class="icon" viewBox="0 0 1024 1024">
              <defs><clipPath id="tile"><rect width="1024" height="1024" rx="236" /></clipPath></defs>
              <g class="tile-pop">
                <rect width="1024" height="1024" rx="236" fill="#0044FF" />
                <path class="foot" [attr.d]="foot" fill="#fff" />
                <path class="arch" [attr.d]="arch" fill="#fff" />
                <g clip-path="url(#tile)"><rect class="shine" x="-300" y="-100" width="150" height="1300" fill="#fff" /></g>
              </g>
            </svg>
          </div>
          <div class="chip chip-live"><i></i>{{ i18n.t().hero.chipLive }}</div>
          <div class="chip chip-new"><b>{{ i18n.t().hero.chipNewBadge }}</b> {{ i18n.t().hero.chipNewText }}</div>
        </div>
      </div>
    </section>`,
})
export class Hero {
  i18n = inject(I18nService);
  foot = MARK_FOOT;
  arch = MARK_ARCH;
}
