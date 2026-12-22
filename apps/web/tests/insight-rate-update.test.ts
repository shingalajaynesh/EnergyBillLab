import { describe, expect, it } from 'vitest';

import { insightsRegistry } from '@/content/insights/registry';
import { CANONICAL_ELECTRICITY_SNAPSHOT } from '@/lib/constants/electricity';
import { getInsightRateUpdate } from '@/lib/insight-rate-update';

describe('Insight rate-update note', () => {
  const current = { rateCentsPerKwh: 18.16, period: 'August 2026' };

  it('returns null when the article has no cost benchmark or it matches the current rate', () => {
    expect(getInsightRateUpdate(undefined, current)).toBeNull();
    expect(getInsightRateUpdate({ rateCentsPerKwh: 18.16, period: 'August 2026' }, current)).toBe(
      null,
    );
  });

  it('describes the change from the article rate to the current rate', () => {
    const update = getInsightRateUpdate({ rateCentsPerKwh: 18.44, period: 'May 2026' }, current);
    expect(update?.changePercent).toBeCloseTo(-1.52, 2);
    expect(update?.message).toContain('May 2026 U.S. residential average of 18.44¢/kWh');
    expect(update?.message).toContain('18.16¢/kWh (August 2026), 1.5% lower');
  });

  it('shows the note only when a published Insight uses a rate other than the current benchmark', () => {
    const site = {
      rateCentsPerKwh: CANONICAL_ELECTRICITY_SNAPSHOT.priceCentsPerKwh,
      period: CANONICAL_ELECTRICITY_SNAPSHOT.displayPeriod,
    };
    const published = insightsRegistry.filter((a) => a.status === 'published');
    expect(published.length).toBeGreaterThan(0);
    for (const article of published) {
      expect(article.costBenchmark, article.slug).toBeDefined();
      const rate = article.costBenchmark!.rateCentsPerKwh;
      expect(JSON.stringify(article), article.slug).toContain(String(rate));
      const note = getInsightRateUpdate(article.costBenchmark, site);
      expect(note === null, article.slug).toBe(Math.abs(rate - site.rateCentsPerKwh) < 0.01);
    }
  });
});
