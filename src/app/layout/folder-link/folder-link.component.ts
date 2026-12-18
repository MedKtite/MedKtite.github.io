import { Component, Input, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { FolderLink } from '../../core/data/portfolio';

/** Glass entry card with an illustrated preview (Figma "Folder — …"). */
@Component({
  selector: 'app-folder-link',
  standalone: false,
  templateUrl: './folder-link.component.html',
  styleUrl: './folder-link.component.scss',
})
export class FolderLinkComponent {
  @Input({ required: true }) folder!: FolderLink;

  readonly i18n = inject(LanguageService);
}
