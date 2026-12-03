import type { StateRateDTO } from '@energy-bill-lab/database';
import { describe, expect, it } from 'vitest';

import { buildStateRateAnalysis } from '../state-rate-analysis';

function rate(code: string, price: number, period = '2026-09'): StateRateDTO {
  return {
    code,
    slug: code.toLowerCase(),
    name: `State ${code}`,
    kind: 'state',
    period,
    priceCentsPerKwh: price,
    source: 'EIA',
    sourceDataset: 'EIA-861M',
  };
}

// 50 states with distinct prices 10..59 cents; 'AA' is 30 cents
const allRates: Record<string, StateRateDTO> = {};
for (let i = 0; i < 50; i++) {
  const code = i === 20 ? 'AA' : `S${i}`;
  allRates[code] = rate(code, 10 + i);
}
allRates['US'] = { ...rate('US', 18), kind: 'national' };

// 24 months newest first: 2026-09 back to 2024-10
const history = Array.from({ length: 24 }, (_, idx) => {
  const d = new Date(Date.UTC(2026, 8 - idx, 1));
  const period = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
  const month = d.getUTCMonth() + 1;
  const summer = month >= 6 && month <= 8;
  return { period, priceCentsPerKwh: summer ? 32 : 28 + idx * 0.01 };
});
history[0] = { period: '2026-09', priceCentsPerKwh: 30 };

describe('buildStateRateAnalysis', () => {
  const analysis = buildStateRateAnalysis({
    stateCode: 'AA',
    stateName: 'Alpha',
    history,
    allRates,
    relatedStateCodes: ['S0', 'S49', 'MISSING'],
  });

  it('ranks the state among same-period states only (excludes national row)', () => {
    expect(analysis.rank).toEqual({ position: 30, total: 50, period: '2026-09' });
  });

  it('computes year-over-year change from the same calendar month', () => {
    expect(analysis.yearOverYear?.priorPeriod).toBe('2025-09');
    expect(analysis.yearOverYear?.changeCents).toBeCloseTo(30 - (28 + 12 * 0.01), 2);
  });

  it('finds the high, low, and spread over the history window', () => {
    expect(analysis.range?.months).toBe(24);
    expect(analysis.range?.high.priceCentsPerKwh).toBe(32);
    expect(analysis.range?.spreadCents).toBeGreaterThan(0);
  });

  it('computes a summer vs winter difference when both seasons are present', () => {
    expect(analysis.seasonal?.summerAverageCents).toBe(32);
    expect(analysis.seasonal?.differenceCents).toBeGreaterThan(3);
  });

  it('compares only related states that exist for the same period', () => {
    expect(analysis.neighbors.map((n) => n.code)).toEqual(['S0', 'S49']);
    expect(analysis.neighbors[0]?.differenceCents).toBe(-20);
    expect(analysis.neighbors[0]?.monthlyDifferenceAt1000KwhUsd).toBe(-200);
  });

  it('skips rank and neighbors when the all-state snapshot is for a different month', () => {
    const mismatched = buildStateRateAnalysis({
      stateCode: 'AA',
      stateName: 'Alpha',
      history: [{ period: '2026-08-01', priceCentsPerKwh: 30 }, ...history.slice(1)],
      allRates,
      relatedStateCodes: ['S0'],
    });
    expect(mismatched.rank).toBeNull();
    expect(mismatched.neighbors).toEqual([]);
  });

  it('treats YYYY-MM and YYYY-MM-DD periods as the same month', () => {
    const dated = buildStateRateAnalysis({
      stateCode: 'AA',
      stateName: 'Alpha',
      history: [{ period: '2026-09-01', priceCentsPerKwh: 30 }],
      allRates,
      relatedStateCodes: ['S0'],
    });
    expect(dated.rank?.position).toBe(30);
    expect(dated.neighbors).toHaveLength(1);
  });

  it('omits findings instead of guessing when data is missing', () => {
    const sparse = buildStateRateAnalysis({
      stateCode: 'ZZ',
      stateName: 'Zeta',
      history: [{ period: '2026-09', priceCentsPerKwh: 20 }],
      allRates: {},
      relatedStateCodes: ['S0'],
    });
    expect(sparse.rank).toBeNull();
    expect(sparse.yearOverYear).toBeNull();
    expect(sparse.range).toBeNull();
    expect(sparse.seasonal).toBeNull();
    expect(sparse.neighbors).toEqual([]);
    expect(sparse.findings).toEqual([]);
  });
});
