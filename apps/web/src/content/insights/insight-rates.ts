import { HISTORICAL_ELECTRICITY_BENCHMARKS } from '@/lib/constants/electricity';
import { HISTORICAL_NATURAL_GAS_BENCHMARKS } from '@/lib/constants/natural-gas';

/**
 * Prices the December 2026 Insight rewrites were calculated at. They are pinned to a data month
 * on purpose: when the site benchmark moves on, the article keeps its published figures and the
 * page shows the automatic rate-update note.
 */
const benchmark = HISTORICAL_ELECTRICITY_BENCHMARKS['2026-09']!;

export const INSIGHT_RATE_CENTS = benchmark.priceCentsPerKwh;
export const INSIGHT_RATE = INSIGHT_RATE_CENTS / 100;
export const INSIGHT_COST_BENCHMARK = {
  rateCentsPerKwh: INSIGHT_RATE_CENTS,
  period: benchmark.formattedMonth,
};

/** EIA Table 5.6.A residential averages, September 2026 (¢/kWh). */
export const SEPTEMBER_2026_STATE_CENTS = {
  washington: 15.0,
  texas: 15.91,
  massachusetts: 30.97,
  california: 30.86,
  hawaii: 48.31,
} as const;

/** EIA Table 20 U.S. residential natural gas price converted to dollars per therm. */
export function gasPricePerTherm(period: '2026-01' | '2026-05' | '2026-09'): number {
  return HISTORICAL_NATURAL_GAS_BENCHMARKS[period]!.priceDollarsPerTherm;
}

export function usd(value: number, digits = 2): string {
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export function kwh(value: number, digits = 0): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}
