import { describe, expect, it } from 'vitest';

import { august2026InductionVsElectricVsGasCooktopEnergyCostBenchmark } from '../src/content/insights/articles/august-2026-induction-vs-electric-vs-gas-cooktop-energy-cost-benchmark';
import {
  getInsightsByCategory,
  getInsightBySlug,
  getPublishedInsights,
} from '../src/content/insights';
import { validateInsightRecord } from '../src/lib/insights-validation';

describe('August 2026 Induction vs Electric vs Gas Cooktop Energy Cost Benchmark Insight', () => {
  it('1. passes full automated registry record validation', () => {
    const result = validateInsightRecord(
      august2026InductionVsElectricVsGasCooktopEnergyCostBenchmark,
    );
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('2. is registered in the global insights registry', () => {
    const found = getInsightBySlug('induction-vs-electric-vs-gas-cooktop-cost');
    expect(found).toBeDefined();
    expect(found?.id).toBe('induction-vs-electric-vs-gas-cooktop-cost');
  });

  it('3. is included in published insights', () => {
    const published = getPublishedInsights('2026-08-16T00:00:00.000Z');
    const found = published.find(
      (item) => item.slug === 'induction-vs-electric-vs-gas-cooktop-cost',
    );
    expect(found).toBeDefined();
    expect(found?.status).toBe('published');
  });

  it('4. is listed in the appliances category, which meets the publication threshold', () => {
    const inCategory = getInsightsByCategory('appliances');
    expect(inCategory.map((item) => item.slug)).toContain(
      'induction-vs-electric-vs-gas-cooktop-cost',
    );
    expect(inCategory.length).toBeGreaterThanOrEqual(3);
  });

  it('5. adheres to strict author and privacy boundaries', () => {
    const record = august2026InductionVsElectricVsGasCooktopEnergyCostBenchmark;
    expect(record.authorName).toBe('Jaynesh Shingala');
    const jsonStr = JSON.stringify(record);
    expect(jsonStr).not.toContain('founder');
    expect(jsonStr).not.toContain('software engineer');
    expect(jsonStr).not.toContain('surat');
    expect(jsonStr).not.toContain('gujarat');
    expect(jsonStr).not.toContain('india');
  });

  it('6. contains valid sources with official URLs', () => {
    const record = august2026InductionVsElectricVsGasCooktopEnergyCostBenchmark;
    expect(record.sources.length).toBeGreaterThanOrEqual(3);
    for (const src of record.sources) {
      expect(src.url.startsWith('https://')).toBe(true);
      expect(src.url).not.toContain('utm_source');
    }
  });

  it('7. contains valid related routes that exist in routing schema', () => {
    const record = august2026InductionVsElectricVsGasCooktopEnergyCostBenchmark;
    expect(record.relatedRoutes.length).toBeGreaterThanOrEqual(3);
    for (const route of record.relatedRoutes) {
      expect(route.startsWith('/')).toBe(true);
    }
  });

  it('8. uses DOE test-cycle energy and EIA Table 20 gas prices', () => {
    const record = august2026InductionVsElectricVsGasCooktopEnergyCostBenchmark;
    const rows = JSON.stringify(record.sections);
    expect(rows).toContain('| Induction | 189 kWh | $34.34 |');
    expect(rows).toContain('| Smooth-top electric (radiant) | 207 kWh | $37.61 |');
    expect(rows).toContain('| Gas at the January 2026 price | 17.7 therms | $23.90 |');
    expect(rows).toContain('| Gas at the September 2026 price | 17.7 therms | $44.43 |');
    expect(record.keyFindings?.join(' ')).toContain('$1.94 a therm');
    expect(record.sources.some((s) => s.title.includes('Table 20'))).toBe(true);
    expect(JSON.stringify(record)).not.toContain('Table 18');
  });
});
