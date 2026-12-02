import { Injectable, NgZone, signal } from '@angular/core';

/** Writes the scroll position to a CSS variable (--sy) for the parallax background, and exposes a "scrolled" signal for the navbar. */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  readonly scrolled = signal(false);
  readonly reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  private ticking = false;

  constructor(zone: NgZone) {
    zone.runOutsideAngular(() => {
      const update = () => {
        this.ticking = false;
        const y = window.scrollY;
        document.documentElement.style.setProperty('--sy', String(y));
        const s = y >= window.innerHeight * 0.2;
        if (s !== this.scrolled()) zone.run(() => this.scrolled.set(s));
      };
      const schedule = () => {
        if (!this.ticking) { this.ticking = true; requestAnimationFrame(update); }
      };
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule, { passive: true });
      update();
    });
  }
}
