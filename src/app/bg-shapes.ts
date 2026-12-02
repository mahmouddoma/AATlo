import { Component, input } from '@angular/core';
import { MARK_ARCH, MARK_FOOT } from './mark-paths';

/**
 * Animated background for one section. Flat shapes only (no gradients):
 * soft blue and orange circles / rounded squares that drift, a faint dot grid
 * that shifts with scroll, and (dark variant) a large outline of the A mark.
 * Everything sits behind the content with very low opacity.
 */
@Component({
  selector: 'app-bg',
  template: `
    <div class="bg" [class.bg-dark]="dark()" aria-hidden="true">
      <div class="dots"></div>
      @for (s of shapes; track $index) {
        <div class="par" [style.--p]="s.p" [style.left]="s.x" [style.top]="s.y">
          <div class="shape" [class.sq]="s.sq" [class.or]="s.or"
               [style.--s]="s.s + 'px'" [style.--dur]="s.dur + 's'" [style.--dl]="s.dl + 's'"></div>
        </div>
      }
      @if (dark()) {
        <div class="par outline-wrap" style="--p:-0.06">
          <svg class="outline" viewBox="190 300 630 420">
            <path [attr.d]="arch" /><path [attr.d]="foot" />
          </svg>
        </div>
      }
    </div>`,
})
export class BgShapes {
  readonly dark = input(false);
  readonly variant = input(0);
  readonly arch = MARK_ARCH;
  readonly foot = MARK_FOOT;

  private sets = [
    [
      { x: '6%', y: '12%', s: 240, sq: false, or: false, p: -0.05, dur: 26, dl: 0 },
      { x: '84%', y: '58%', s: 180, sq: true, or: true, p: 0.07, dur: 32, dl: -8 },
      { x: '70%', y: '8%', s: 110, sq: false, or: true, p: -0.09, dur: 22, dl: -4 },
    ],
    [
      { x: '88%', y: '10%', s: 260, sq: true, or: false, p: 0.06, dur: 30, dl: -5 },
      { x: '2%', y: '62%', s: 150, sq: false, or: true, p: -0.07, dur: 24, dl: -12 },
      { x: '46%', y: '82%', s: 120, sq: true, or: false, p: 0.1, dur: 28, dl: -2 },
    ],
    [
      { x: '4%', y: '8%', s: 200, sq: false, or: false, p: 0.05, dur: 28, dl: -6 },
      { x: '90%', y: '70%', s: 220, sq: false, or: true, p: -0.06, dur: 34, dl: -10 },
      { x: '52%', y: '2%', s: 100, sq: true, or: true, p: 0.08, dur: 20, dl: -1 },
    ],
    [
      { x: '78%', y: '6%', s: 200, sq: true, or: false, p: -0.05, dur: 30, dl: -3 },
      { x: '10%', y: '70%', s: 170, sq: false, or: true, p: 0.07, dur: 26, dl: -9 },
    ],
  ];
  get shapes() { return this.sets[this.variant() % this.sets.length]; }
}
