/**
 * Builds the "rate update" note shown on dated Insights whose cost figures were calculated
 * at an earlier EIA residential benchmark than the site's current canonical snapshot.
 *
 * Cost figures in these articles scale linearly with the electricity rate, so the relative
 * change between the two benchmarks is the relative change in every modeled electricity cost.
 */
export type InsightRateUpdate = {
  articleRateCentsPerKwh: number;
  articlePeriod: string;
  currentRateCentsPerKwh: number;
  currentPeriod: string;
  changePercent: number; // current vs article, signed
  message: string;
};

export function getInsightRateUpdate(
  costBenchmark: { rateCentsPerKwh: number; period: string } | undefined,
  current: { rateCentsPerKwh: number; period: string },
): InsightRateUpdate | null {
  if (!costBenchmark || costBenchmark.rateCentsPerKwh <= 0 || current.rateCentsPerKwh <= 0) {
    return null;
  }
  if (Math.abs(costBenchmark.rateCentsPerKwh - current.rateCentsPerKwh) < 0.01) return null;

  const changePercent =
    ((current.rateCentsPerKwh - costBenchmark.rateCentsPerKwh) / costBenchmark.rateCentsPerKwh) *
    100;
  const direction = changePercent < 0 ? 'lower' : 'higher';
  const pct = Math.abs(changePercent).toFixed(1);

  const message =
    `The cost figures in this article use the ${costBenchmark.period} U.S. residential average of ` +
    `${costBenchmark.rateCentsPerKwh.toFixed(2)}¢/kWh. The latest EIA average is ` +
    `${current.rateCentsPerKwh.toFixed(2)}¢/kWh (${current.period}), ${pct}% ${direction}, so ` +
    `electricity costs at today's national average would be about ${pct}% ${direction} than shown. ` +
    `For your own bill, use your utility's rate.`;

  return {
    articleRateCentsPerKwh: costBenchmark.rateCentsPerKwh,
    articlePeriod: costBenchmark.period,
    currentRateCentsPerKwh: current.rateCentsPerKwh,
    currentPeriod: current.period,
    changePercent: Math.round(changePercent * 100) / 100,
    message,
  };
}
