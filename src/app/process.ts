import { AfterViewInit, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { I18nService } from './i18n.service';
import { ScrollService } from './scroll.service';

@Component({
  selector: 'app-process',
  template: `
    <section class="proc" id="process" #procSec>
      <div class="proc-dots" aria-hidden="true"></div>
      <div class="proc-stage" #procStage>
        <div class="wrap proc-head">
          <p class="eyebrow proc-eyebrow"><span class="dash"></span>{{ i18n.t().process.eyebrow }}</p>
          <h2 class="h-lg proc-title">{{ i18n.t().process.heading }}</h2>
        </div>

        <div class="wrap proc-grid">
          <div class="proc-screen-col">
            <div class="proc-frame" aria-hidden="true">
              <div class="proc-bar" [class.light]="active() === 1 || active() === 3">
                <div class="proc-bar-dots"><i></i><i></i><i></i></div>
                <span class="proc-url" [class.on]="active() === 3">atlo.app/workspace</span>
                <span class="proc-tag" [attr.data-stage]="active()">{{ i18n.t().process.tags[active()] }}</span>
              </div>

              <div class="proc-viewport">
                <!-- 01: WIREFRAME -->
                <div class="proc-layer proc-s0" [class.on]="active() === 0">
                  <svg viewBox="0 0 640 380" fill="none" class="proc-svg">
                    <rect x="28" y="24" width="584" height="176" rx="8" stroke="rgba(255,255,255,.24)" stroke-width="1.5" stroke-dasharray="7 6" />
                    <line x1="56" y1="68" x2="210" y2="68" stroke="rgba(255,255,255,.22)" stroke-width="2" stroke-dasharray="5 5" />
                    <rect x="56" y="88" width="320" height="22" rx="4" stroke="rgba(255,255,255,.32)" stroke-width="1.5" stroke-dasharray="6 5" />
                    <rect x="56" y="122" width="240" height="14" rx="3" stroke="rgba(255,255,255,.2)" stroke-width="1.5" stroke-dasharray="5 5" />
                    <rect x="56" y="152" width="112" height="26" rx="4" stroke="rgba(255,255,255,.28)" stroke-width="1.5" stroke-dasharray="5 4" />
                    <rect x="430" y="54" width="152" height="118" rx="6" stroke="rgba(255,255,255,.18)" stroke-width="1.5" stroke-dasharray="6 6" />
                    <line x1="430" y1="54" x2="582" y2="172" stroke="rgba(255,255,255,.1)" stroke-width="1" stroke-dasharray="4 4" />
                    <line x1="582" y1="54" x2="430" y2="172" stroke="rgba(255,255,255,.1)" stroke-width="1" stroke-dasharray="4 4" />

                    <rect x="28" y="222" width="182" height="132" rx="8" stroke="rgba(255,255,255,.22)" stroke-width="1.5" stroke-dasharray="7 6" />
                    <rect x="229" y="222" width="182" height="132" rx="8" stroke="rgba(255,255,255,.22)" stroke-width="1.5" stroke-dasharray="7 6" />
                    <rect x="430" y="222" width="182" height="132" rx="8" stroke="rgba(255,255,255,.22)" stroke-width="1.5" stroke-dasharray="7 6" />
                    <rect x="46" y="244" width="32" height="32" rx="6" stroke="rgba(255,255,255,.2)" stroke-width="1.5" stroke-dasharray="4 4" />
                    <rect x="247" y="244" width="32" height="32" rx="6" stroke="rgba(255,255,255,.2)" stroke-width="1.5" stroke-dasharray="4 4" />
                    <rect x="448" y="244" width="32" height="32" rx="6" stroke="rgba(255,255,255,.2)" stroke-width="1.5" stroke-dasharray="4 4" />
                    <line x1="46" y1="298" x2="156" y2="298" stroke="rgba(255,255,255,.22)" stroke-width="2" stroke-dasharray="5 5" />
                    <line x1="46" y1="318" x2="124" y2="318" stroke="rgba(255,255,255,.14)" stroke-width="2" stroke-dasharray="4 5" />
                    <line x1="247" y1="298" x2="357" y2="298" stroke="rgba(255,255,255,.22)" stroke-width="2" stroke-dasharray="5 5" />
                    <line x1="247" y1="318" x2="325" y2="318" stroke="rgba(255,255,255,.14)" stroke-width="2" stroke-dasharray="4 5" />
                    <line x1="448" y1="298" x2="558" y2="298" stroke="rgba(255,255,255,.22)" stroke-width="2" stroke-dasharray="5 5" />
                    <line x1="448" y1="318" x2="526" y2="318" stroke="rgba(255,255,255,.14)" stroke-width="2" stroke-dasharray="4 5" />
                  </svg>
                </div>

                <!-- 02: DESIGN -->
                <div class="proc-layer proc-s1" [class.on]="active() === 1">
                  <svg viewBox="0 0 640 380" fill="none" class="proc-svg">
                    <rect x="28" y="24" width="584" height="176" rx="10" fill="#0044ff" />
                    <rect x="56" y="60" width="96" height="8" rx="4" fill="rgba(255,255,255,.4)" />
                    <rect x="56" y="84" width="290" height="22" rx="5" fill="#ffffff" />
                    <rect x="56" y="116" width="210" height="12" rx="4" fill="rgba(255,255,255,.65)" />
                    <rect x="56" y="146" width="118" height="32" rx="7" fill="#ff5a1f" />
                    <rect x="434" y="54" width="146" height="116" rx="10" fill="rgba(255,255,255,.14)" />
                    <rect x="456" y="76" width="102" height="72" rx="8" fill="#ffffff" />
                    <rect x="472" y="96" width="70" height="10" rx="4" fill="#0044ff" />
                    <rect x="472" y="114" width="46" height="8" rx="4" fill="#f2f3f5" />

                    <rect x="28" y="222" width="182" height="132" rx="10" fill="#f2f3f5" />
                    <rect x="46" y="244" width="34" height="34" rx="8" fill="#0044ff" />
                    <rect x="46" y="294" width="112" height="10" rx="4" fill="#101114" />
                    <rect x="46" y="314" width="84" height="8" rx="4" fill="rgba(16,17,20,.25)" />

                    <rect x="229" y="222" width="182" height="132" rx="10" fill="#101114" />
                    <rect x="247" y="244" width="34" height="34" rx="8" fill="#ff5a1f" />
                    <rect x="247" y="294" width="112" height="10" rx="4" fill="#ffffff" />
                    <rect x="247" y="314" width="84" height="8" rx="4" fill="rgba(255,255,255,.35)" />

                    <rect x="430" y="222" width="182" height="132" rx="10" fill="#f2f3f5" />
                    <rect x="448" y="244" width="34" height="34" rx="8" fill="#101114" />
                    <rect x="448" y="294" width="112" height="10" rx="4" fill="#101114" />
                    <rect x="448" y="314" width="84" height="8" rx="4" fill="rgba(16,17,20,.25)" />
                  </svg>
                </div>

                <!-- 03: CODE -->
                <div class="proc-layer proc-s2" [class.on]="active() === 2" dir="ltr">
                  <div class="proc-code">
                    <div class="proc-code-lines">
                      <p><span class="ln">01</span><span class="kw">import </span>&#123; signal, computed &#125;<span class="kw"> from </span><span class="str">'&#64;angular/core'</span>;</p>
                      <p class="proc-blank"><span class="ln">02</span></p>
                      <p><span class="ln">03</span><span class="kw">export class </span><span class="fn">WorkspaceStore</span> &#123;</p>
                      <p><span class="ln">04</span>  <span class="kw">readonly </span>items = signal&lt;Task[]&gt;([]);</p>
                      <p><span class="ln">05</span>  <span class="kw">readonly </span>ready = computed(() =&gt; this.items().length &gt; 0);</p>
                      <p class="proc-blank"><span class="ln">06</span></p>
                      <p><span class="ln">07</span>  <span class="kw">async </span><span class="fn">sync</span>(): Promise&lt;void&gt; &#123;</p>
                      <p><span class="ln">08</span>    <span class="kw">const </span>res = <span class="kw">await </span>fetch(<span class="str">'/api/v1/workspace'</span>);</p>
                      <p><span class="ln">09</span>    this.items.set(<span class="kw">await </span>res.json());</p>
                      <p><span class="ln">10</span>  &#125;</p>
                      <p><span class="ln">11</span>&#125;</p>
                    </div>
                    <div class="proc-code-status">
                      <span class="ok">48 tests passed</span>
                      <span class="sep">/</span>
                      <span>build ready</span>
                    </div>
                  </div>
                </div>

                <!-- 04: LIVE -->
                <div class="proc-layer proc-s3" [class.on]="active() === 3">
                  <svg viewBox="0 0 640 380" fill="none" class="proc-svg">
                    <!-- Neutral placeholder stats (no fake numbers or claims) -->
                    <rect x="28" y="28" width="182" height="92" rx="8" fill="#f2f3f5" />
                    <rect x="46" y="48" width="64" height="8" rx="4" fill="rgba(16,17,20,.25)" />
                    <rect x="46" y="70" width="96" height="18" rx="4" fill="#101114" />
                    <rect x="46" y="98" width="44" height="6" rx="3" fill="#0044ff" />

                    <rect x="229" y="28" width="182" height="92" rx="8" fill="#f2f3f5" />
                    <rect x="247" y="48" width="72" height="8" rx="4" fill="rgba(16,17,20,.25)" />
                    <rect x="247" y="70" width="88" height="18" rx="4" fill="#101114" />
                    <rect x="247" y="98" width="52" height="6" rx="3" fill="#25d366" />

                    <rect x="430" y="28" width="182" height="92" rx="8" fill="#f2f3f5" />
                    <rect x="448" y="48" width="60" height="8" rx="4" fill="rgba(16,17,20,.25)" />
                    <rect x="448" y="70" width="104" height="18" rx="4" fill="#101114" />
                    <rect x="448" y="98" width="48" height="6" rx="3" fill="#ff5a1f" />

                    <!-- Simple flat bar chart -->
                    <rect x="28" y="142" width="584" height="212" rx="8" fill="#f2f3f5" />
                    <rect x="52" y="164" width="110" height="10" rx="4" fill="#101114" />
                    <rect x="52" y="182" width="72" height="7" rx="3.5" fill="rgba(16,17,20,.22)" />

                    <rect x="64" y="274" width="52" height="58" rx="6" fill="rgba(16,17,20,.14)" />
                    <rect x="136" y="250" width="52" height="82" rx="6" fill="rgba(16,17,20,.18)" />
                    <rect x="208" y="262" width="52" height="70" rx="6" fill="rgba(16,17,20,.14)" />
                    <rect x="280" y="232" width="52" height="100" rx="6" fill="rgba(16,17,20,.22)" />
                    <rect x="352" y="214" width="52" height="118" rx="6" fill="#0044ff" />
                    <rect x="424" y="226" width="52" height="106" rx="6" fill="#0044ff" />
                    <rect x="496" y="196" width="52" height="136" rx="6" fill="#ff5a1f" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <ol class="proc-list">
            @for (s of i18n.t().process.steps; track s.num; let i = $index) {
              <li class="proc-item" [class.active]="active() === i" [class.final]="i === 3">
                <button
                  type="button"
                  class="proc-trigger"
                  (click)="select(i)"
                  [attr.aria-current]="active() === i ? 'step' : null"
                >
                  <span class="proc-num">{{ s.num }}</span>
                  <span class="proc-name">{{ s.t }}</span>
                </button>
                <div class="proc-detail">
                  <div class="proc-detail-in">
                    <p class="proc-desc">{{ s.d }}</p>
                    <div class="proc-deliv">
                      @for (d of s.deliverables; track d) {
                        <span>{{ d }}</span>
                      }
                    </div>
                  </div>
                </div>
              </li>
            }
          </ol>
        </div>

        <div class="wrap proc-foot">
          <span>{{ i18n.t().process.stageLabel }} 0{{ active() + 1 }} / 04</span>
          <span class="proc-scroll-hint">{{ i18n.t().process.scrollLabel }}</span>
        </div>
      </div>
    </section>`,
})
export class Process implements AfterViewInit {
  i18n = inject(I18nService);
  private scroll = inject(ScrollService);
  private destroyRef = inject(DestroyRef);

  private procSec = viewChild<ElementRef<HTMLElement>>('procSec');
  private procStage = viewChild<ElementRef<HTMLElement>>('procStage');
  readonly active = signal(0);
  private ticking = false;

  private isPinned(): boolean {
    const el = this.procSec()?.nativeElement;
    const stage = this.procStage()?.nativeElement;
    if (!el || !stage || this.scroll.reduced) return false;
    return getComputedStyle(stage).position === 'sticky' && el.offsetHeight > stage.offsetHeight * 1.15;
  }

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;
    const update = () => {
      this.ticking = false;
      const el = this.procSec()?.nativeElement;
      const stage = this.procStage()?.nativeElement;
      if (!el || !stage || !this.isPinned()) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - stage.offsetHeight);
      const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollable));
      const idx = Math.floor(progress * 4);
      if (idx !== this.active()) this.active.set(idx);
    };
    const schedule = () => {
      if (!this.ticking) { this.ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    });
  }

  select(i: number) {
    this.active.set(i);
    if (typeof window === 'undefined' || !this.isPinned()) return;
    const el = this.procSec()?.nativeElement;
    const stage = this.procStage()?.nativeElement;
    if (!el || !stage) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - stage.offsetHeight);
    const targetY = top + (i / 4 + 0.04) * scrollable;
    window.scrollTo({ top: targetY, behavior: this.scroll.reduced ? 'auto' : 'smooth' });
  }
}
