import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { FOLDERS, HOME_LINKS, PROFILE, PROJECT_STATUS, RECENT_WORK, RecentWork, UI } from '../../core/data/portfolio';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  readonly i18n = inject(LanguageService);
  readonly profile = PROFILE;
  readonly links = HOME_LINKS;
  readonly folders = FOLDERS;
  readonly recentWork = RECENT_WORK;
  readonly status = PROJECT_STATUS;
  readonly ui = UI;

  // Android visitors get the Google Play listing; decided after hydration so the
  // prerendered markup (App Store) and the first client render agree.
  private readonly onAndroid = signal(false);

  // Local time in Casablanca; rendered only in the browser so prerender and hydration agree.
  readonly clock = signal('');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.onAndroid.set(/android/i.test(navigator.userAgent));
      const format = new Intl.DateTimeFormat('en-GB', {
        timeZone: PROFILE.timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      const update = () => this.clock.set(format.format(new Date()));
      update();
      const timer = setInterval(update, 1000);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  rowHref(item: RecentWork): string {
    return this.onAndroid() && item.androidHref ? item.androidHref : item.href;
  }
}
