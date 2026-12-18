import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { HOME_LINKS, PROFILE, UI } from '../../core/data/portfolio';

@Component({
  selector: 'app-site-footer',
  standalone: false,
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
})
export class SiteFooterComponent {
  readonly i18n = inject(LanguageService);
  readonly profile = PROFILE;
  readonly links = HOME_LINKS;
  readonly ui = UI;
  readonly year = 2026;
}
