import { describe, expect, it, vi } from 'vitest';

import { PUBLISHED_STATES } from '@/config/published-states';

// Simulate a data-cache entry written by an older build, whose config text has since changed.
vi.mock('next/cache', () => ({
  unstable_cache: (fn: () => Promise<{ config: { overview: string } } | null>) => async () => {
    const fresh = await fn();
    return fresh ? { ...fresh, config: { ...fresh.config, overview: 'stale overview' } } : null;
  },
}));

const { getStatePageData } = await import('@/lib/server/get-state-page-data');

describe('getStatePageData cache', () => {
  it('always serves the current editorial config, not the cached copy', async () => {
    const data = await getStatePageData('New-Hampshire');
    expect(data).not.toBeNull();
    expect(data!.config).toBe(PUBLISHED_STATES['new-hampshire']);
    expect(data!.config.overview).not.toBe('stale overview');
  });

  it('returns null for an unpublished slug', async () => {
    await expect(getStatePageData('atlantis')).resolves.toBeNull();
  });
});
