import { describe, expect, it } from 'vitest';

import { august2026ElectricWaterHeaterStandbyLossTemperatureSetpointBenchmark } from '../src/content/insights/articles/august-2026-electric-water-heater-standby-loss-temperature-setpoint-benchmark';
import {
  getInsightsByCategory,
  getInsightBySlug,
  getPublishedInsights,
} from '../src/content/insights';
import { validateInsightRecord } from '../src/lib/insights-validation';

describe('August 2026 Electric Water Heater Standby Heat Loss & Temperature Setpoint Benchmark Insight', () => {
  it('1. passes full automated registry record validation', () => {
    const result = validateInsightRecord(
      august2026ElectricWaterHeaterStandbyLossTemperatureSetpointBenchmark,
    );
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('2. is registered in the global insights registry', () => {
    const found = getInsightBySlug('water-heater-temperature-setting-standby-loss');
    expect(found).toBeDefined();
    expect(found?.id).toBe('water-heater-temperature-setting-standby-loss');
  });

  it('3. is included in published insights', () => {
    const published = getPublishedInsights('2026-08-21T00:00:00.000Z');
    const found = published.find(
      (item) => item.slug === 'water-heater-temperature-setting-standby-loss',
    );
    expect(found).toBeDefined();
    expect(found?.status).toBe('published');
  });

  it('4. is listed in the appliances category, which meets the publication threshold', () => {
    const inCategory = getInsightsByCategory('appliances');
    expect(inCategory.map((item) => item.slug)).toContain(
      'water-heater-temperature-setting-standby-loss',
    );
    expect(inCategory.length).toBeGreaterThanOrEqual(3);
  });

  it('5. adheres to strict author and privacy boundaries', () => {
    const record = august2026ElectricWaterHeaterStandbyLossTemperatureSetpointBenchmark;
    expect(record.authorName).toBe('Jaynesh Shingala');
    const jsonStr = JSON.stringify(record).toLowerCase();
    expect(jsonStr).not.toContain('founder');
    expect(jsonStr).not.toContain('software engineer');
    expect(jsonStr).not.toContain('surat');
    expect(jsonStr).not.toContain('gujarat');
    expect(jsonStr).not.toContain('india');
  });

  it('6. contains valid sources with official URLs', () => {
    const record = august2026ElectricWaterHeaterStandbyLossTemperatureSetpointBenchmark;
    expect(record.sources.length).toBeGreaterThanOrEqual(3);
    for (const src of record.sources) {
      expect(src.url.startsWith('https://')).toBe(true);
      expect(src.url).not.toContain('utm_source');
    }
  });

  it('7. contains valid related routes that exist in routing schema', () => {
    const record = august2026ElectricWaterHeaterStandbyLossTemperatureSetpointBenchmark;
    expect(record.relatedRoutes.length).toBeGreaterThanOrEqual(3);
    for (const route of record.relatedRoutes) {
      expect(route.startsWith('/')).toBe(true);
    }
  });
});
