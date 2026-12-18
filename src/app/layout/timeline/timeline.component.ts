import { Component, DestroyRef, ElementRef, Input, NgZone, afterNextRender, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { TimelineEntry } from '../../core/data/portfolio';

/**
 * Experience entries: year column, badge, glass card (Figma "Experience").
 * Scroll reveal + progress rail follow the Figma "Motion spec": entries rise in
 * at 20% of the viewport and sink back out the same way when scrolled up, the rail fills to the current badge. Everything
 * is visible without JS (SSR) and under prefers-reduced-motion it only fades.
 */
@Component({
  selector: 'app-timeline',
  standalone: false,
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss',
})
export class TimelineComponent {
  @Input({ required: true }) entries: TimelineEntry[] = [];
  @Input() headingLevel: 2 | 3 = 2;

  readonly i18n = inject(LanguageService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.start()));
  }

  private start(): void {
    const root = this.host.nativeElement;
    const list = root.querySelector<HTMLElement>('.timeline-list');
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>('.timeline-entry'));
    if (!items.length) return;

    root.classList.add('is-motion');
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const listTop = list.getBoundingClientRect().top;
      let current = 0;

      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const top = rect.top;
        // Visible between the 80% line and just under the nav; beyond either edge it leaves the same way it came.
        const above = rect.bottom < vh * 0.15;
        item.classList.toggle('is-above', above);
        item.classList.toggle('is-revealed', top < vh * 0.8 && !above);
        if (top < vh * 0.55) current = index;
      });

      items.forEach((item, index) => {
        item.classList.toggle('is-current', index === current);
        item.classList.toggle('is-past', index < current);
      });

      const center = (item: HTMLElement) => {
        const badge = item.querySelector<HTMLElement>('.badge');
        const rect = (badge ?? item).getBoundingClientRect();
        return rect.top - listTop + rect.height / 2;
      };
      const start = center(items[0]);
      const end = center(items[items.length - 1]);
      list.style.setProperty('--rail-top', `${start}px`);
      list.style.setProperty('--rail-length', `${Math.max(end - start, 0)}px`);
      list.style.setProperty('--rail-progress', `${Math.max(Math.min(center(items[current]), end) - start, 0)}px`);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();

    this.destroyRef.onDestroy(() => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    });
  }
}
