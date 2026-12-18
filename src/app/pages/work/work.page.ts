import { Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Localized, PROJECTS, PROJECT_STATUS, Project, UI } from '../../core/data/portfolio';

type WorkView = 'all' | 'web' | 'mobile';

@Component({
  selector: 'app-work-page',
  standalone: false,
  templateUrl: './work.page.html',
  styleUrl: './work.page.scss',
})
export class WorkPage {
  readonly i18n = inject(LanguageService);
  readonly allProjects = PROJECTS;
  readonly view = signal<WorkView>('all');
  readonly projects = computed(() => {
    const view = this.view();
    return view === 'all' ? PROJECTS : PROJECTS.filter((project) => project.kind === view);
  });
  readonly views: { id: WorkView; label: Localized }[] = [
    { id: 'all', label: UI.workAll },
    { id: 'web', label: UI.workWeb },
    { id: 'mobile', label: UI.workMobile },
  ];
  readonly status = PROJECT_STATUS;
  readonly ui = UI;

  askHref(project: Project): string {
    return `mailto:ktite.m3@gmail.com?subject=${encodeURIComponent(project.name)}`;
  }
}
