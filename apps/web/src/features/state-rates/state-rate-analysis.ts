import type { StateRateDTO } from '@energy-bill-lab/database';

/**
 * Pure, data-derived analysis for a single state rate page.
 *
 * Every number and sentence produced here is computed from verified EIA
 * monthly residential rates (state history + latest all-state snapshot).
 * Nothing is estimated or invented: when the inputs needed for a finding are
 * missing, that finding is omitted rather than approximated.
 */

export type AnalysisHistoryPoint = {
  period: string; // YYYY-MM or YYYY-MM-DD
  priceCentsPerKwh: number;
};

export type NeighborComparison = {
  code: string;
  slug: string;
  name: string;
  priceCentsPerKwh: number;
  differenceCents: number; // neighbor minus this state
  monthlyDifferenceAt1000KwhUsd: number; // neighbor minus this state
};

export type StateRateAnalysis = {
  rank: { position: number; total: number; period: string } | null;
  yearOverYear: {
    latestPeriod: string;
    priorPeriod: string;
    changeCents: number;
    changePercent: number;
  } | null;
  range: {
    months: number;
    high: AnalysisHistoryPoint;
    low: AnalysisHistoryPoint;
    spreadCents: number;
  } | null;
  seasonal: {
    summerAverageCents: number;
    winterAverageCents: number;
    differenceCents: number;
    summerMonths: number;
    winterMonths: number;
  } | null;
  neighbors: NeighborComparison[];
  neighborPeriod: string | null;
  findings: string[];
};

const SUMMER_MONTHS = new Set([6, 7, 8]);
const WINTER_MONTHS = new Set([12, 1, 2]);

function yearMonth(period: string): { year: number; month: number } | null {
  const match = /^(\d{4})-(\d{2})/.exec(period);
  if (!match) return null;
  return { year: Number(match[1]), month: Number(match[2]) };
}

function periodKey(period: string): string {
  return /^(\d{4}-\d{2})/.exec(period)?.[1] ?? period;
}

export function monthLabel(period: string): string {
  const ym = yearMonth(period);
  if (!ym) return period;
  return new Date(Date.UTC(ym.year, ym.month - 1, 1)).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function average(values: number[]): number {
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

function ordinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export function buildStateRateAnalysis(input: {
  stateCode: string;
  stateName: string;
  history: AnalysisHistoryPoint[]; // newest first
  allRates: Record<string, StateRateDTO>;
  relatedStateCodes: string[];
}): StateRateAnalysis {
  const { stateCode, stateName, history, allRates, relatedStateCodes } = input;
  const valid = history.filter((h) => yearMonth(h.period) && h.priceCentsPerKwh > 0);
  const findings: string[] = [];

  // Cross-state findings must describe the same month as this page's own data.
  // If the all-state snapshot is for a different month, skip them rather than mix periods.
  const latestKey = valid[0] ? periodKey(valid[0].period) : null;
  const snapshotSelf = allRates[stateCode];
  const self =
    snapshotSelf && (latestKey === null || periodKey(snapshotSelf.period) === latestKey)
      ? snapshotSelf
      : undefined;

  // 1. National rank (50 states, same reporting month only)
  let rank: StateRateAnalysis['rank'] = null;
  if (self) {
    const selfKey = periodKey(self.period);
    const peers = Object.values(allRates).filter(
      (r) => r.kind === 'state' && periodKey(r.period) === selfKey && r.priceCentsPerKwh > 0,
    );
    if (peers.length >= 40 && peers.some((p) => p.code === stateCode)) {
      const sorted = [...peers].sort((a, b) => b.priceCentsPerKwh - a.priceCentsPerKwh);
      const position = sorted.findIndex((p) => p.code === stateCode) + 1;
      rank = { position, total: sorted.length, period: self.period };
      findings.push(
        `In ${monthLabel(self.period)}, ${stateName} had the ${ordinal(position)}-highest average residential electricity rate of the ${sorted.length} states reporting that month (1st = most expensive).`,
      );
    }
  }

  // 2. Year-over-year change (same calendar month, one year apart)
  let yearOverYear: StateRateAnalysis['yearOverYear'] = null;
  const latest = valid[0];
  if (latest) {
    const ym = yearMonth(latest.period)!;
    const prior = valid.find((h) => {
      const p = yearMonth(h.period)!;
      return p.year === ym.year - 1 && p.month === ym.month;
    });
    if (prior) {
      const changeCents = round2(latest.priceCentsPerKwh - prior.priceCentsPerKwh);
      const changePercent = round2((changeCents / prior.priceCentsPerKwh) * 100);
      yearOverYear = {
        latestPeriod: latest.period,
        priorPeriod: prior.period,
        changeCents,
        changePercent,
      };
      const direction =
        Math.abs(changeCents) < 0.01 ? 'was unchanged' : changeCents > 0 ? 'rose' : 'fell';
      findings.push(
        direction === 'was unchanged'
          ? `The ${stateName} average rate was unchanged between ${monthLabel(prior.period)} and ${monthLabel(latest.period)}.`
          : `The ${stateName} average rate ${direction} ${Math.abs(changeCents).toFixed(2)}¢/kWh (${Math.abs(changePercent).toFixed(1)}%) from ${monthLabel(prior.period)} to ${monthLabel(latest.period)}. For a home using 1,000 kWh a month, that is about $${Math.abs(changeCents * 10).toFixed(2)} ${changeCents > 0 ? 'more' : 'less'} per month in energy charges.`,
      );
    }
  }

  // 3. Range over available history
  let range: StateRateAnalysis['range'] = null;
  if (valid.length >= 6) {
    let high = valid[0]!;
    let low = valid[0]!;
    for (const h of valid) {
      if (h.priceCentsPerKwh > high.priceCentsPerKwh) high = h;
      if (h.priceCentsPerKwh < low.priceCentsPerKwh) low = h;
    }
    const spreadCents = round2(high.priceCentsPerKwh - low.priceCentsPerKwh);
    range = { months: valid.length, high, low, spreadCents };
    findings.push(
      `Across the last ${valid.length} reported months, the rate peaked at ${high.priceCentsPerKwh.toFixed(2)}¢/kWh in ${monthLabel(high.period)} and was lowest at ${low.priceCentsPerKwh.toFixed(2)}¢/kWh in ${monthLabel(low.period)}, a spread of ${spreadCents.toFixed(2)}¢/kWh.`,
    );
  }

  // 4. Seasonal pattern (needs at least 2 summer and 2 winter months)
  let seasonal: StateRateAnalysis['seasonal'] = null;
  const summer = valid.filter((h) => SUMMER_MONTHS.has(yearMonth(h.period)!.month));
  const winter = valid.filter((h) => WINTER_MONTHS.has(yearMonth(h.period)!.month));
  if (summer.length >= 2 && winter.length >= 2) {
    const summerAverageCents = round2(average(summer.map((h) => h.priceCentsPerKwh)));
    const winterAverageCents = round2(average(winter.map((h) => h.priceCentsPerKwh)));
    const differenceCents = round2(summerAverageCents - winterAverageCents);
    seasonal = {
      summerAverageCents,
      winterAverageCents,
      differenceCents,
      summerMonths: summer.length,
      winterMonths: winter.length,
    };
    findings.push(
      Math.abs(differenceCents) < 0.1
        ? `Summer (June–August) and winter (December–February) average rates in ${stateName} were nearly identical in this period: ${summerAverageCents.toFixed(2)}¢ vs. ${winterAverageCents.toFixed(2)}¢ per kWh.`
        : `Summer (June–August) months averaged ${summerAverageCents.toFixed(2)}¢/kWh in ${stateName}, ${Math.abs(differenceCents).toFixed(2)}¢ ${differenceCents > 0 ? 'higher' : 'lower'} than the ${winterAverageCents.toFixed(2)}¢/kWh winter (December–February) average.`,
    );
  }

  // 5. Neighbor / related-state comparison (same reporting month as this state)
  const neighbors: NeighborComparison[] = [];
  let neighborPeriod: string | null = null;
  if (self) {
    neighborPeriod = self.period;
    for (const code of relatedStateCodes) {
      const n = allRates[code];
      if (!n || periodKey(n.period) !== periodKey(self.period) || n.priceCentsPerKwh <= 0) continue;
      const differenceCents = round2(n.priceCentsPerKwh - self.priceCentsPerKwh);
      neighbors.push({
        code: n.code,
        slug: n.slug,
        name: n.name,
        priceCentsPerKwh: n.priceCentsPerKwh,
        differenceCents,
        monthlyDifferenceAt1000KwhUsd: round2(differenceCents * 10),
      });
    }
    if (neighbors.length > 0) {
      const cheaper = neighbors.filter((n) => n.differenceCents < 0);
      const pricier = neighbors.filter((n) => n.differenceCents > 0);
      const names = (list: NeighborComparison[]) => {
        const all = list.map((n) => n.name);
        return all.length <= 1
          ? (all[0] ?? '')
          : `${all.slice(0, -1).join(', ')} and ${all.at(-1)}`;
      };
      if (pricier.length === neighbors.length) {
        findings.push(
          `${stateName} was cheaper than every comparison state listed below (${names(neighbors)}).`,
        );
      } else if (cheaper.length === neighbors.length) {
        findings.push(
          `${stateName} was more expensive than every comparison state listed below (${names(neighbors)}).`,
        );
      } else if (cheaper.length > 0 && pricier.length > 0) {
        findings.push(
          `Among the comparison states, ${names(cheaper)} ${cheaper.length === 1 ? 'was' : 'were'} cheaper than ${stateName}, while ${names(pricier)} ${pricier.length === 1 ? 'was' : 'were'} more expensive.`,
        );
      }
    }
  }

  return { rank, yearOverYear, range, seasonal, neighbors, neighborPeriod, findings };
}
