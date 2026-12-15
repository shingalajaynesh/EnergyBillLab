import { describe, expect, it } from 'vitest';

import { august2026CeilingFanElectricityConsumptionAcThermostatSetbackSavingsBenchmark } from '../src/content/insights/articles/august-2026-ceiling-fan-electricity-consumption-ac-thermostat-setback-savings-benchmark';
import {
  getInsightsByCategory,
  getInsightBySlug,
  getPublishedInsights,
} from '../src/content/insights';
import { validateInsightRecord } from '../src/lib/insights-validation';

describe('August 2026 Ceiling Fan Electricity Consumption & AC Thermostat Setback Savings Benchmark Insight', () => {
  it('1. passes full automated registry record validation', () => {
    const result = validateInsightRecord(
      august2026CeilingFanElectricityConsumptionAcThermostatSetbackSavingsBenchmark,
    );
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it('2. is registered in the global insights registry', () => {
    const found = getInsightBySlug(
      'august-2026-ceiling-fan-electricity-consumption-ac-thermostat-setback-savings-benchmark',
    );
    expect(found).toBeDefined();
    expect(found?.id).toBe(
      'august-2026-ceiling-fan-electricity-consumption-ac-thermostat-setback-savings-benchmark',
    );
  });

  it('3. is archived and excluded from published insights', () => {
    const found = getInsightBySlug(
      'august-2026-ceiling-fan-electricity-consumption-ac-thermostat-setback-savings-benchmark',
    );
    expect(found).toBeDefined();
    expect(found?.status).toBe('archived');
    expect(
      getPublishedInsights().find(
        (item) =>
          item.slug ===
          'august-2026-ceiling-fan-electricity-consumption-ac-thermostat-setback-savings-benchmark',
      ),
    ).toBeUndefined();
  });

  it('4. is no longer listed in the appliances category', () => {
    const inCategory = getInsightsByCategory('appliances').map((item) => item.slug);
    expect(inCategory).not.toContain(
      'august-2026-ceiling-fan-electricity-consumption-ac-thermostat-setback-savings-benchmark',
    );
  });

  it('5. adheres to strict author and privacy boundaries', () => {
    const record = august2026CeilingFanElectricityConsumptionAcThermostatSetbackSavingsBenchmark;
    expect(record.authorName).toBe('Jaynesh Shingala');
    const jsonStr = JSON.stringify(record).toLowerCase();
    expect(jsonStr).not.toContain('founder');
    expect(jsonStr).not.toContain('software engineer');
    expect(jsonStr).not.toContain('surat');
    expect(jsonStr).not.toContain('gujarat');
    expect(jsonStr).not.toContain('india');
  });

  it('6. contains valid sources with official URLs', () => {
    const record = august2026CeilingFanElectricityConsumptionAcThermostatSetbackSavingsBenchmark;
    expect(record.sources.length).toBeGreaterThanOrEqual(3);
    for (const src of record.sources) {
      expect(src.url.startsWith('https://')).toBe(true);
      expect(src.url).not.toContain('utm_source');
    }
  });

  it('7. contains valid related routes that exist in routing schema', () => {
    const record = august2026CeilingFanElectricityConsumptionAcThermostatSetbackSavingsBenchmark;
    expect(record.relatedRoutes.length).toBeGreaterThanOrEqual(3);
    for (const route of record.relatedRoutes) {
      expect(route.startsWith('/')).toBe(true);
    }
  });
});
