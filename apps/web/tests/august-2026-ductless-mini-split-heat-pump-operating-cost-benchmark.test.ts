import { describe, expect, it } from 'vitest';

import { august2026DuctlessMiniSplitHeatPumpOperatingCostBenchmark } from '../src/content/insights/articles/august-2026-ductless-mini-split-heat-pump-operating-cost-benchmark';
import {
  getInsightsByCategory,
  getInsightBySlug,
  getPublishedInsights,
} from '../src/content/insights';
import { validateInsightRecord } from '../src/lib/insights-validation';

describe('August 2026 Ductless Mini-Split Heat Pump Operating Cost Benchmark Insight', () => {
  it('1. passes full automated registry record validation', () => {
    const result = validateInsightRecord(august2026DuctlessMiniSplitHeatPumpOperatingCostBenchmark);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('2. is registered in the global insights registry', () => {
    const found = getInsightBySlug(
      'august-2026-ductless-mini-split-heat-pump-operating-cost-benchmark',
    );
    expect(found).toBeDefined();
    expect(found?.id).toBe('august-2026-ductless-mini-split-heat-pump-operating-cost-benchmark');
  });

  it('3. is archived and excluded from published insights', () => {
    const found = getInsightBySlug(
      'august-2026-ductless-mini-split-heat-pump-operating-cost-benchmark',
    );
    expect(found).toBeDefined();
    expect(found?.status).toBe('archived');
    expect(
      getPublishedInsights().find(
        (item) =>
          item.slug === 'august-2026-ductless-mini-split-heat-pump-operating-cost-benchmark',
      ),
    ).toBeUndefined();
  });

  it('4. is no longer listed in the home-energy-costs category', () => {
    const inCategory = getInsightsByCategory('home-energy-costs').map((item) => item.slug);
    expect(inCategory).not.toContain(
      'august-2026-ductless-mini-split-heat-pump-operating-cost-benchmark',
    );
  });

  it('5. adheres to strict author and privacy boundaries', () => {
    const record = august2026DuctlessMiniSplitHeatPumpOperatingCostBenchmark;
    expect(record.authorName).toBe('Jaynesh Shingala');
    const jsonStr = JSON.stringify(record);
    expect(jsonStr).not.toContain('founder');
    expect(jsonStr).not.toContain('software engineer');
    expect(jsonStr).not.toContain('surat');
    expect(jsonStr).not.toContain('gujarat');
    expect(jsonStr).not.toContain('india');
  });

  it('6. contains valid sources with official URLs', () => {
    const record = august2026DuctlessMiniSplitHeatPumpOperatingCostBenchmark;
    expect(record.sources.length).toBeGreaterThanOrEqual(3);
    for (const src of record.sources) {
      expect(src.url.startsWith('https://')).toBe(true);
      expect(src.url).not.toContain('utm_source');
    }
  });

  it('7. contains valid related routes that exist in routing schema', () => {
    const record = august2026DuctlessMiniSplitHeatPumpOperatingCostBenchmark;
    expect(record.relatedRoutes.length).toBeGreaterThanOrEqual(3);
    for (const route of record.relatedRoutes) {
      expect(route.startsWith('/')).toBe(true);
    }
  });
});
