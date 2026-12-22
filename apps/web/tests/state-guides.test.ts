import { describe, expect, it } from 'vitest';

import { isApprovedStateSlug, PUBLISHED_STATES } from '@/config/published-states';
import { STATE_GUIDES, US_HEATING_FUEL_2020, US_HOUSEHOLD_USE_2024 } from '@/content/state-guides';

const guides = Object.values(STATE_GUIDES);

function readerText(guide: (typeof guides)[number]): string {
  return JSON.stringify([
    guide.usageNote,
    guide.priceSetting,
    guide.billChecks,
    guide.billHelp,
    guide.protections,
  ]);
}

describe('State local guides', () => {
  it('covers every published state page', () => {
    expect(Object.keys(STATE_GUIDES).sort()).toEqual(Object.keys(PUBLISHED_STATES).sort());
    expect(guides).toHaveLength(50);
    for (const guide of guides) {
      expect(isApprovedStateSlug(guide.slug), guide.slug).toBe(true);
      expect(STATE_GUIDES[guide.slug]).toBe(guide);
    }
  });

  it.each(guides.map((g) => [g.slug, g] as const))(
    '%s uses EIA figures that hang together',
    (_slug, guide) => {
      const { avgMonthlyKwh, avgMonthlyBill, customers } = guide.household;
      expect(avgMonthlyKwh).toBeGreaterThan(450);
      expect(avgMonthlyKwh).toBeLessThan(1_300);
      expect(customers).toBeGreaterThan(100_000);
      // EIA's bill is use × average price, so the implied price must be plausible.
      const impliedCents = (avgMonthlyBill / avgMonthlyKwh) * 100;
      expect(impliedCents).toBeGreaterThan(10);
      expect(impliedCents).toBeLessThan(45);

      const { electricity, naturalGas = 0, propane = 0, fuelOil = 0 } = guide.heating;
      expect(electricity + naturalGas + propane + fuelOil).toBeLessThanOrEqual(100);
    },
  );

  it('keeps the U.S. benchmarks from the same EIA tables', () => {
    expect(US_HOUSEHOLD_USE_2024).toMatchObject({ avgMonthlyKwh: 863, avgMonthlyBill: 142.26 });
    expect(US_HEATING_FUEL_2020).toMatchObject({ electricity: 34, naturalGas: 51 });
  });

  it.each(guides.map((g) => [g.slug, g] as const))(
    '%s cites official sources for its figures and links',
    (_slug, guide) => {
      const urls = guide.sources.map((s) => s.url);
      expect(new Set(urls).size).toBe(urls.length);
      expect(urls).toContain(
        'https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf',
      );
      expect(urls.some((u) => u.includes('/consumption/residential/data/2020/'))).toBe(true);
      expect(guide.sources.length).toBeGreaterThanOrEqual(3);
      for (const url of [...urls, ...guide.billHelp.map((h) => h.url)]) {
        expect(url, url).toMatch(/^https:\/\//);
        expect(url).not.toContain('utm_');
      }
      expect(guide.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    },
  );

  it.each(guides.map((g) => [g.slug, g] as const))(
    '%s reads as plain, specific guidance',
    (_slug, guide) => {
      const text = readerText(guide);
      const name = PUBLISHED_STATES[guide.slug]!.name;
      expect(guide.priceSetting.heading).toContain(name);
      expect(guide.billChecks.length).toBeGreaterThanOrEqual(3);
      expect(guide.billHelp.length).toBeGreaterThanOrEqual(2);
      expect(text).not.toMatch(/guarantee|cheapest|best plan|leverage|landscape|robust/i);
      expect(text).not.toMatch(/NaN|undefined/);
      expect(guide.protections.length).toBeGreaterThanOrEqual(1);
      expect(guide.usageNote.length).toBeGreaterThan(80);
    },
  );

  it('gives every guided state a short, specific search description', () => {
    for (const guide of guides) {
      const config = PUBLISHED_STATES[guide.slug]!;
      expect(config.metaDescription.length).toBeLessThanOrEqual(160);
      expect(config.metaDescription).toContain(config.name);
      expect(config.metaDescription).toContain('what the average home uses and pays');
    }
  });
});
