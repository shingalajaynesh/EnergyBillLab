import type { StateRateDTO } from '@energy-bill-lab/database';

import { BUNDLED_STATE_RATES_SNAPSHOT } from '@/lib/constants/state-rates-snapshot';

export interface StateRateExtremes {
  cheapest: StateRateDTO;
  mostExpensive: StateRateDTO;
}

/**
 * Lowest- and highest-priced states (50 states, excluding D.C. and the U.S. total)
 * in the bundled EIA snapshot. Used for "what this costs where you live" ranges so
 * guide examples move automatically when the snapshot is refreshed.
 */
export function getStateRateExtremes(
  rates: Record<string, StateRateDTO> = BUNDLED_STATE_RATES_SNAPSHOT,
): StateRateExtremes {
  const states = Object.values(rates).filter((rate) => rate.kind === 'state');
  if (states.length === 0) {
    throw new Error('State rate snapshot contains no state entries');
  }
  const sorted = [...states].sort((a, b) => a.priceCentsPerKwh - b.priceCentsPerKwh);
  return { cheapest: sorted[0]!, mostExpensive: sorted[sorted.length - 1]! };
}
