import { describe, expect, it } from 'vitest';

import nextConfig from '../next.config';
import { energyGuides } from '../src/content/guides';
import { GUIDE_VISUAL_CONFIGS as guideVisuals } from '../src/content/guides-visuals';
import { BUNDLED_STATE_RATES_SNAPSHOT } from '../src/lib/constants/state-rates-snapshot';
import { getStateRateExtremes } from '../src/lib/state-rate-extremes';

const RESTORED = [
  'how-much-electricity-does-a-wifi-router-use',
  'how-much-electricity-does-a-gaming-pc-use',
];

describe('Restored high-traffic device guides (December 2026)', () => {
  it('registers both guides as indexable with a visual', () => {
    for (const slug of RESTORED) {
      const guide = energyGuides[slug];
      expect(guide, slug).toBeDefined();
      expect(guide!.sitemapEligible).toBe(true);
      expect(guideVisuals[slug], slug).toBeDefined();
    }
  });

  it('no longer redirects the restored guide URLs', async () => {
    const redirects = (await nextConfig.redirects?.()) ?? [];
    const sources = redirects.map((r) => r.source);
    for (const slug of RESTORED) {
      expect(sources).not.toContain(`/guides/${slug}`);
    }
  });

  it('picks the cheapest and most expensive states from the bundled snapshot', () => {
    const { cheapest, mostExpensive } = getStateRateExtremes();
    const states = Object.values(BUNDLED_STATE_RATES_SNAPSHOT).filter((r) => r.kind === 'state');
    const prices = states.map((s) => s.priceCentsPerKwh);
    expect(cheapest.priceCentsPerKwh).toBe(Math.min(...prices));
    expect(mostExpensive.priceCentsPerKwh).toBe(Math.max(...prices));
    expect(cheapest.kind).toBe('state');
    expect(mostExpensive.kind).toBe('state');
  });
});
