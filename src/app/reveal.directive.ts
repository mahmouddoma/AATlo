import { Directive, ElementRef, OnDestroy, OnInit, inject, input, numberAttribute } from '@angular/core';

/** Adds the "in" class when the element scrolls into view. CSS handles the motion. */
@Directive({ selector: '[appReveal]', host: { class: 'reveal', '[style.--d]': 'delay() + "ms"' } })
export class RevealDirective implements OnInit, OnDestroy {
  readonly delay = input(0, { alias: 'appReveal', transform: numberAttribute });
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private io?: IntersectionObserver;

  ngOnInit() {
    this.io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { this.el.nativeElement.classList.add('in'); this.io?.disconnect(); }
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    this.io.observe(this.el.nativeElement);
  }
  ngOnDestroy() { this.io?.disconnect(); }
}
