import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { ArticleBlock, CASE_ARTICLES, CaseArticle, Localized, UI } from '../../core/data/portfolio';

@Component({
  selector: 'app-case-article-page',
  standalone: false,
  templateUrl: './case-article.page.html',
  styleUrl: './case-article.page.scss',
})
export class CaseArticlePage {
  readonly i18n = inject(LanguageService);
  readonly article: CaseArticle;
  readonly ui = UI;

  constructor() {
    const slug = inject(ActivatedRoute).snapshot.data['slug'];
    this.article = CASE_ARTICLES.find((item) => item.slug === slug) ?? CASE_ARTICLES[0];
  }

  // A heading and the paragraphs after it read as one tile; figures and panels stand alone.
  groups(blocks: ArticleBlock[] | undefined): ArticleGroup[] {
    const result: ArticleGroup[] = [];
    const media: ArticleGroup[] = [];
    let tile: ArticleGroup | null = null;
    for (const block of blocks ?? []) {
      if (block.figure || block.panel) {
        // Keep the open tile: a paragraph that follows a figure still belongs to the heading before it.
        media.push({ figure: block.figure, panel: block.panel, paragraphs: [] });
      } else if (block.heading) {
        tile = { heading: block.heading, paragraphs: block.paragraph ? [block.paragraph] : [] };
        result.push(tile);
      } else if (block.paragraph) {
        if (tile) {
          tile.paragraphs.push(block.paragraph);
        } else {
          tile = { paragraphs: [block.paragraph] };
          result.push(tile);
        }
      }
    }
    return [...result, ...media];
  }
}

export interface ArticleGroup {
  heading?: Localized;
  paragraphs: Localized[];
  figure?: ArticleBlock['figure'];
  panel?: ArticleBlock['panel'];
}
