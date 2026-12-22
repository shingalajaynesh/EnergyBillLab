import { describe, expect, it } from 'vitest';

import { insightsRegistry } from '@/content/insights/registry';
import { INSIGHT_VISUAL_CONFIGS } from '@/content/insights/visuals';

const published = insightsRegistry.filter(
  (article) => article.status === 'published' && !article.noindex,
);

const JARGON = [
  'data provenance',
  'thermodynamic',
  'empirical inputs',
  'arbitrage',
  'model assumptions',
  'physics',
  'penalty',
  'synergies',
  'leverage',
  'optimization',
];

/** Text a reader sees: article copy and its chart, without internal metadata. */
function readerText(article: (typeof published)[number]): string {
  return JSON.stringify([
    article.title,
    article.metaTitle,
    article.metaDescription,
    article.summary,
    article.keyFindings,
    article.bodyParagraphs,
    article.sections,
    article.practicalExample,
    article.methodologyNotes,
    INSIGHT_VISUAL_CONFIGS[article.slug],
  ]);
}

describe('Published Insights stay readable and internally consistent', () => {
  it.each(published.map((article) => [article.slug, article] as const))(
    '%s avoids report jargon and calculation leaks',
    (_slug, article) => {
      const text = readerText(article);
      for (const term of JARGON) expect(text.toLowerCase()).not.toContain(term);
      expect(text).not.toMatch(/NaN|undefined|Infinity|\$-/);
    },
  );

  it.each(published.map((article) => [article.slug, article] as const))(
    '%s keeps search snippets short and every table row complete',
    (_slug, article) => {
      expect(article.metaTitle.length).toBeLessThanOrEqual(65);
      expect(article.metaDescription.length).toBeLessThanOrEqual(160);
      for (const section of article.sections ?? []) {
        expect(section.heading).not.toMatch(/^\d+\./);
        let columns: number | null = null;
        for (const line of section.paragraphs) {
          if (!line.startsWith('|')) {
            columns = null;
            continue;
          }
          const count = line.split('|').length;
          columns ??= count;
          expect(count, line).toBe(columns);
        }
      }
    },
  );

  it('shows chart values that also appear in the article', () => {
    for (const article of published) {
      const visual = INSIGHT_VISUAL_CONFIGS[article.slug];
      expect(visual, article.slug).toBeDefined();
      const text = JSON.stringify(article);
      for (const item of visual!.items) {
        expect(text, `${article.slug}: ${item.displayValue}`).toContain(item.displayValue);
      }
    }
  });
});
