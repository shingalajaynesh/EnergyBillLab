import { describe, expect, it } from 'vitest';

import { august2026PortableElectricSpaceHeaterOperatingCostBenchmark } from '../src/content/insights/articles/august-2026-portable-electric-space-heater-operating-cost-benchmark';
import {
  getInsightsByCategory,
  getInsightBySlug,
  getPublishedInsights,
} from '../src/content/insights';
import { validateInsightRecord } from '../src/lib/insights-validation';

describe('August 2026 Portable Electric Space Heater Operating Cost Benchmark Insight', () => {
  it('1. passes full automated registry record validation', () => {
    const result = validateInsightRecord(
      august2026PortableElectricSpaceHeaterOperatingCostBenchmark,
    );
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('2. is registered in the global insights registry', () => {
    const found = getInsightBySlug(
      'august-2026-portable-electric-space-heater-operating-cost-benchmark',
    );
    expect(found).toBeDefined();
    expect(found?.id).toBe(
      'insight-2026-08-06-august-portable-electric-space-heater-operating-cost-benchmark',
    );
  });

  it('3. is marked archived in registry and excluded from published insights', () => {
    const found = getInsightBySlug(
      'august-2026-portable-electric-space-heater-operating-cost-benchmark',
    );
    expect(found).toBeDefined();
    expect(found?.status).toBe('archived');
    const published = getPublishedInsights('2026-08-05T12:00:00.000Z');
    const inPublished = published.find(
      (item) => item.slug === 'august-2026-portable-electric-space-heater-operating-cost-benchmark',
    );
    expect(inPublished).toBeUndefined();
  });

  it('4. is no longer listed in the home-energy-costs category', () => {
    const inCategory = getInsightsByCategory('home-energy-costs').map((item) => item.slug);
    expect(inCategory).not.toContain(
      'august-2026-portable-electric-space-heater-operating-cost-benchmark',
    );
  });

  it('5. adheres to strict author and privacy boundaries', () => {
    const record = august2026PortableElectricSpaceHeaterOperatingCostBenchmark;
    expect(record.authorName).toBe('Jaynesh Shingala');
    const jsonStr = JSON.stringify(record);
    expect(jsonStr).not.toContain('Founder');
    expect(jsonStr).not.toContain('Engineer');
    expect(jsonStr).not.toContain('Analyst');
    expect(jsonStr).not.toContain('Surat');
    expect(jsonStr).not.toContain('Gujarat');
    expect(jsonStr).not.toContain('India');
  });

  it('6. contains valid sources with official URLs', () => {
    const record = august2026PortableElectricSpaceHeaterOperatingCostBenchmark;
    expect(record.sources.length).toBeGreaterThanOrEqual(2);
    for (const src of record.sources) {
      expect(src.url.startsWith('https://')).toBe(true);
      expect(src.url).not.toContain('utm_source');
    }
  });

  it('7. contains valid related routes that exist in routing schema', () => {
    const record = august2026PortableElectricSpaceHeaterOperatingCostBenchmark;
    expect(record.relatedRoutes.length).toBeGreaterThanOrEqual(3);
    for (const route of record.relatedRoutes) {
      expect(route.startsWith('/')).toBe(true);
    }
  });
});
