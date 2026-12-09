import type { StateRateDTO } from '@energy-bill-lab/database';

type RawRateTuple = readonly [
  code: string,
  slug: string,
  name: string,
  kind: StateRateDTO['kind'],
  priceCentsPerKwh: number,
];

const SOURCE = 'U.S. Energy Information Administration (EIA)';
const SOURCE_DATASET = 'Electric Power Monthly Table 5.6.A / 5.3 (Form EIA-861M)';
const SNAPSHOT_PERIOD = '2026-09';

/**
 * Canonical Bundled State Electricity Rates Snapshot — September 2026
 * Verified from U.S. EIA Electric Power Monthly Table 5.6.A & Table 5.3 (Release Date: November 24, 2026)
 */
const SEPTEMBER_2026_RATES: readonly RawRateTuple[] = [
  ['CT', 'connecticut', 'Connecticut', 'state', 27.09],
  ['ME', 'maine', 'Maine', 'state', 31.29],
  ['MA', 'massachusetts', 'Massachusetts', 'state', 30.97],
  ['NH', 'new-hampshire', 'New Hampshire', 'state', 29.17],
  ['RI', 'rhode-island', 'Rhode Island', 'state', 29.93],
  ['VT', 'vermont', 'Vermont', 'state', 24.83],
  ['NJ', 'new-jersey', 'New Jersey', 'state', 24.64],
  ['NY', 'new-york', 'New York', 'state', 28.42],
  ['PA', 'pennsylvania', 'Pennsylvania', 'state', 22.2],
  ['IL', 'illinois', 'Illinois', 'state', 19.14],
  ['IN', 'indiana', 'Indiana', 'state', 17.05],
  ['MI', 'michigan', 'Michigan', 'state', 23.17],
  ['OH', 'ohio', 'Ohio', 'state', 19.09],
  ['WI', 'wisconsin', 'Wisconsin', 'state', 19.42],
  ['IA', 'iowa', 'Iowa', 'state', 14.99],
  ['KS', 'kansas', 'Kansas', 'state', 15.83],
  ['MN', 'minnesota', 'Minnesota', 'state', 17.37],
  ['MO', 'missouri', 'Missouri', 'state', 16.01],
  ['NE', 'nebraska', 'Nebraska', 'state', 13.87],
  ['ND', 'north-dakota', 'North Dakota', 'state', 14.29],
  ['SD', 'south-dakota', 'South Dakota', 'state', 16.31],
  ['DE', 'delaware', 'Delaware', 'state', 18.89],
  ['DC', 'district-of-columbia', 'District of Columbia', 'district', 25.82],
  ['FL', 'florida', 'Florida', 'state', 14.74],
  ['GA', 'georgia', 'Georgia', 'state', 16.27],
  ['MD', 'maryland', 'Maryland', 'state', 21.54],
  ['NC', 'north-carolina', 'North Carolina', 'state', 15.41],
  ['SC', 'south-carolina', 'South Carolina', 'state', 16.5],
  ['VA', 'virginia', 'Virginia', 'state', 17.74],
  ['WV', 'west-virginia', 'West Virginia', 'state', 16.23],
  ['AL', 'alabama', 'Alabama', 'state', 16.64],
  ['KY', 'kentucky', 'Kentucky', 'state', 13.54],
  ['MS', 'mississippi', 'Mississippi', 'state', 14.47],
  ['TN', 'tennessee', 'Tennessee', 'state', 13.29],
  ['AR', 'arkansas', 'Arkansas', 'state', 14.54],
  ['LA', 'louisiana', 'Louisiana', 'state', 13.33],
  ['OK', 'oklahoma', 'Oklahoma', 'state', 15.22],
  ['TX', 'texas', 'Texas', 'state', 15.91],
  ['AZ', 'arizona', 'Arizona', 'state', 14.92],
  ['CO', 'colorado', 'Colorado', 'state', 17.88],
  ['ID', 'idaho', 'Idaho', 'state', 14.39],
  ['MT', 'montana', 'Montana', 'state', 15.69],
  ['NV', 'nevada', 'Nevada', 'state', 13.25],
  ['NM', 'new-mexico', 'New Mexico', 'state', 16.96],
  ['UT', 'utah', 'Utah', 'state', 13.41],
  ['WY', 'wyoming', 'Wyoming', 'state', 14.96],
  ['CA', 'california', 'California', 'state', 30.86],
  ['OR', 'oregon', 'Oregon', 'state', 15.73],
  ['WA', 'washington', 'Washington', 'state', 15.0],
  ['AK', 'alaska', 'Alaska', 'state', 28.0],
  ['HI', 'hawaii', 'Hawaii', 'state', 48.31],
  ['US', 'national', 'U.S. Total', 'national', 18.17],
];

export const BUNDLED_STATE_RATES_SNAPSHOT: Record<string, StateRateDTO> = Object.fromEntries(
  SEPTEMBER_2026_RATES.map(([code, slug, name, kind, priceCentsPerKwh]) => [
    code,
    {
      code,
      slug,
      name,
      kind,
      period: SNAPSHOT_PERIOD,
      priceCentsPerKwh,
      source: SOURCE,
      sourceDataset: SOURCE_DATASET,
    },
  ]),
);
