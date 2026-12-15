import * as fs from 'fs';
import * as path from 'path';
import { describe, expect, it } from 'vitest';

import { getPublishedInsights } from '@/content/insights';
import { contentPages } from '@/content/pages';
import { createPageMetadata } from '@/lib/metadata';

const srcDir = path.resolve(process.cwd(), 'src');

function listSourceFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listSourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

const sourceFiles = listSourceFiles(srcDir).map((file) => ({
  file: path.relative(srcDir, file),
  text: fs.readFileSync(file, 'utf-8'),
}));

describe('Content quality guards (AdSense low-value-content remediation)', () => {
  it('does not emit FAQPage structured data', () => {
    const offenders = sourceFiles.filter(({ text }) => text.includes("'FAQPage'"));
    expect(offenders.map(({ file }) => file)).toEqual([]);
  });

  it('does not use templated SEO headings', () => {
    const banned = [
      'Direct Answer:',
      'Key Takeaways & Core Facts',
      'Key Analytical Findings',
      'Practical Scenario:',
      'Trust foundation',
    ];
    const offenders = sourceFiles.flatMap(({ file, text }) =>
      banned.filter((phrase) => text.includes(phrase)).map((phrase) => `${file}: ${phrase}`),
    );
    expect(offenders).toEqual([]);
  });

  it('never repeats the brand in document or social titles', () => {
    const home = createPageMetadata({
      title: 'Energy Bill Lab | Electricity Rates, Natural Gas & Home Energy Calculators',
      description: 'Home',
      path: '/',
    });
    expect(home.openGraph?.title).toBe(
      'Energy Bill Lab | Electricity Rates, Natural Gas & Home Energy Calculators',
    );

    const about = createPageMetadata(contentPages['/about']);
    expect(about.title).toEqual({ absolute: 'About Energy Bill Lab' });
    expect(about.openGraph?.title).toBe('About Energy Bill Lab');

    const methodology = createPageMetadata(contentPages['/methodology']);
    expect(methodology.title).toBe('Methodology');
    expect(methodology.openGraph?.title).toBe('Methodology | Energy Bill Lab');
  });

  it('publishes insights under plain, undated slugs and titles', () => {
    const published = getPublishedInsights();
    for (const insight of published) {
      expect(insight.slug, insight.slug).not.toMatch(
        /^(january|february|march|april|may|june|july|august|september|october|november|december)-\d{4}-/,
      );
      expect(insight.slug, insight.slug).not.toMatch(/-benchmark$/);
      expect(insight.title, insight.slug).not.toMatch(/^[A-Z][a-z]+ \d{4} /);
      expect(insight.metaTitle ?? '', insight.slug).not.toContain('EnergyBillLab');
    }
  });

  it('keeps policy and trust pages substantive', () => {
    const minimumWords: Partial<Record<keyof typeof contentPages, number>> = {
      '/about': 350,
      '/editorial-policy': 400,
      '/terms': 350,
      '/disclaimer': 350,
      '/accessibility': 250,
    };
    for (const [route, minimum] of Object.entries(minimumWords)) {
      const page = contentPages[route as keyof typeof contentPages];
      const words = page.sections
        .flatMap((section) => section.paragraphs)
        .join(' ')
        .split(/\s+/).length;
      expect(words, route).toBeGreaterThanOrEqual(minimum);
    }
  });
});
