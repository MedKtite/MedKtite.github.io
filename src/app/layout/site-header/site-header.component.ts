import { Component, Input, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import { SoundService } from '../../core/services/sound.service';
import { Lang, PROFILE, UI } from '../../core/data/portfolio';

@Component({
  selector: 'app-site-header',
  standalone: false,
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
})
export class SiteHeaderComponent {
  @Input() isHome = true;
  @Input() backLink = '/';

  readonly i18n = inject(LanguageService);
  readonly theme = inject(ThemeService);
  readonly sound = inject(SoundService);
  readonly profile = PROFILE;
  readonly ui = UI;
  readonly languages: Lang[] = ['en', 'fr'];
  readonly navLinks = [
    { path: '/', label: UI.navHome, exact: true },
    { path: '/work', label: UI.navWork, exact: false },
    { path: '/experience', label: UI.navExperience, exact: false },
    { path: '/case-studies', label: UI.navCaseStudies, exact: false },
    { path: '/about', label: UI.navAbout, exact: false },
  ];
}
