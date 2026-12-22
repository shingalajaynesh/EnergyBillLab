import {
  INSIGHT_COST_BENCHMARK,
  INSIGHT_RATE,
  INSIGHT_RATE_CENTS,
  kwh,
  SEPTEMBER_2026_STATE_CENTS,
  usd,
} from '../insight-rates';
import type { InsightRecord } from '../types';

const DAYS = 30;

export const AUX_STRIP_EXAMPLES = [5, 10, 15, 20].map((kw) => ({
  kw,
  hourly: kw * INSIGHT_RATE,
  monthlyTwoHours: kw * 2 * DAYS * INSIGHT_RATE,
  monthlyFourHours: kw * 4 * DAYS * INSIGHT_RATE,
}));

// Electricity needed to deliver 10 kWh of heat (about 34,000 Btu).
export const AUX_SAME_HEAT_EXAMPLES = [
  { label: 'Heat pump in mild weather (COP 3)', cop: 3 },
  { label: 'Cold-climate heat pump at 5°F (COP 2.1)', cop: 2.1 },
  { label: 'Auxiliary heat strips (COP 1)', cop: 1 },
].map((row) => ({ ...row, energy: 10 / row.cop, cost: (10 / row.cop) * INSIGHT_RATE }));

const STATE_ROWS = [
  { name: 'Washington', cents: SEPTEMBER_2026_STATE_CENTS.washington },
  { name: 'Texas', cents: SEPTEMBER_2026_STATE_CENTS.texas },
  { name: 'California', cents: SEPTEMBER_2026_STATE_CENTS.california },
  { name: 'Massachusetts', cents: SEPTEMBER_2026_STATE_CENTS.massachusetts },
].map((row) => ({ ...row, hourly: (10 * row.cents) / 100 }));

const hourly = 10 * INSIGHT_RATE;
const mild = AUX_SAME_HEAT_EXAMPLES[0]!;
const morningKwh = 10 * 0.75 * 22;
const morningExtra = morningKwh * INSIGHT_RATE * (1 - 1 / 3);

export const august2026HeatPumpAuxiliaryHeatStripCostBenchmark: InsightRecord = {
  id: 'heat-pump-auxiliary-heat-cost',
  slug: 'heat-pump-auxiliary-heat-cost',
  title: 'Heat Pump Auxiliary Heat: What It Costs per Hour and How to Use Less',
  metaTitle: 'Heat Pump Auxiliary Heat Strip Cost per Hour',
  metaDescription:
    'A 10 kW auxiliary heat strip costs about $1.82 an hour to run. See the cost by strip size, when aux heat is normal, and which settings cut it.',
  status: 'published',
  costBenchmark: INSIGHT_COST_BENCHMARK,
  publishedAt: '2026-08-22',
  updatedAt: '2026-12-22',
  category: 'home-energy-costs',
  canonicalTopic: 'august-2026-heat-pump-auxiliary-heat-strip-cost-benchmark',
  intentFingerprint:
    'august-2026-heat-pump-auxiliary-electric-heat-strip-hourly-cost-lockout-savings',
  primaryIntent:
    'Work out what auxiliary heat strips cost to run, tell normal use from a fault, and choose settings that reduce it.',
  primaryQuery: 'heat pump auxiliary heat strip electricity cost',
  secondaryQueries: [
    'how much does auxiliary heat cost per hour',
    'why is my heat pump running on aux heat',
    'heat pump aux heat lockout temperature setting',
    'emergency heat vs auxiliary heat cost',
  ],
  geography: 'united-states',
  reportingPeriod: 'September 2026 electricity',
  authorName: 'Jaynesh Shingala',
  updateCadence: 'annual',
  noindex: false,
  summary: `A 10 kW auxiliary heat strip costs about ${usd(hourly)} for each hour it runs at the September 2026 U.S. average of ${INSIGHT_RATE_CENTS}¢/kWh. Getting the same heat from the heat pump alone costs about ${usd(mild.cost)} in mild weather. Some auxiliary heat is normal on very cold days and during defrost. Seeing it often when it is above freezing outside is worth investigating.`,
  keyFindings: [
    `Four hours a day of 10 kW auxiliary heat adds about ${usd(AUX_STRIP_EXAMPLES[1]!.monthlyFourHours, 0)} to a 30-day bill.`,
    'Large thermostat jumps are a common trigger. The Department of Energy advises against setting back a heat pump by hand if that brings on the backup heat.',
    '“Emergency heat” is different. It turns the heat pump off and heats with the strips alone, so it is meant for breakdowns.',
  ],
  sections: [
    {
      heading: 'Cost by heat strip size',
      paragraphs: [
        'The strip size is usually on the air handler’s label, listed in kilowatts. Many homes have 5 to 15 kW, often split into stages so that only part of it runs at once.',
        'Table: Cost of running auxiliary heat at the September 2026 U.S. average rate',
        '| Heat Strip Size | Per hour | 2 hours a day for 30 days | 4 hours a day for 30 days |',
        '| :--- | ---: | ---: | ---: |',
        ...AUX_STRIP_EXAMPLES.map(
          (row) =>
            `| ${row.kw} kW | ${usd(row.hourly)} | ${usd(row.monthlyTwoHours)} | ${usd(row.monthlyFourHours)} |`,
        ),
        'Count the hours the strips are on, not the hours the thermostat is set to heat. Many thermostats show auxiliary runtime in their history or app.',
      ],
    },
    {
      heading: 'Why the strips cost more than the heat pump',
      paragraphs: [
        'A heat strip turns 1 kWh of electricity into 1 kWh of heat. A heat pump moves heat in from outdoors, so it delivers more than it uses. That ratio is called the coefficient of performance, or COP. It drops as the weather gets colder.',
        'Here is what 10 kWh of heat costs each way. DOE’s cold-climate heat pump challenge asked manufacturers for a COP of at least 2.1 to 2.4 at 5°F, and we use the lower end.',
        '| Source of the heat | Electricity used | Cost |',
        '| :--- | ---: | ---: |',
        ...AUX_SAME_HEAT_EXAMPLES.map(
          ({ label, energy, cost }) => `| ${label} | ${kwh(energy, 1)} kWh | ${usd(cost)} |`,
        ),
        'Older or standard heat pumps lose more output in the cold than this, and that is when the strips have to fill in.',
      ],
    },
    {
      heading: 'When auxiliary heat is normal',
      paragraphs: [
        'It is normal for short periods during defrost, when the outdoor unit briefly reverses to melt frost and the strips stop cold air from blowing indoors. It is also normal when the temperature outside falls below the point where the heat pump alone can keep up.',
        'It is less normal when the “AUX” indicator is on for long stretches in mild weather, when the house struggles to hold its temperature above freezing, or when the bill jumps without a cold spell. Dirty filters, low refrigerant, a failed outdoor unit, a stuck relay and wrong thermostat wiring can all cause this.',
        'One simple check: on a day above about 45°F, leave the setpoint steady for a few hours and look for the AUX indicator. If it keeps coming on, book a technician and tell them the outdoor temperature when it happened.',
      ],
    },
    {
      heading: 'Three settings to look at',
      paragraphs: [
        'Night setback: a jump from 62°F to 70°F at 6 a.m. can bring on the strips. Use a smaller setback, or a thermostat made for heat pumps that starts warming earlier with the compressor.',
        'Auxiliary lockout: many thermostats can block the strips above a chosen outdoor temperature. The right number depends on your heat pump’s size and your home’s heat loss, so ask the installer what your system can handle. If it is set too low, the house may not keep up.',
        'Setpoint: if the house is losing ground on a very cold night, turning the thermostat up will not warm it faster. It usually just calls for more strip heat.',
      ],
    },
    {
      heading: 'An hour of 10 kW strips by state',
      paragraphs: [
        '| State | Average rate | Cost per hour |',
        '| :--- | ---: | ---: |',
        ...STATE_ROWS.map(
          ({ name, cents, hourly: cost }) =>
            `| ${name} | ${cents.toFixed(2)}¢/kWh | ${usd(cost)} |`,
        ),
        'If you are on a time-of-use plan, a morning warm-up may land in a peak period. Check the hours on your rate sheet.',
      ],
    },
  ],
  practicalExample: `Suppose a morning warm-up runs 10 kW of strips for 45 minutes on 22 workdays. That is ${kwh(morningKwh)} kWh, or ${usd(morningKwh * INSIGHT_RATE)} a month. If the heat pump had supplied the same heat at a COP of 3, it would have cost about ${usd((morningKwh * INSIGHT_RATE) / 3)}, so the strips added about ${usd(morningExtra)}. A night setback also saves some energy, so compare whole bills rather than this figure alone.`,
  methodologyNotes: `Costs use EIA residential averages for September 2026: ${INSIGHT_RATE_CENTS}¢/kWh nationally, and Table 5.6.A for the states. Strips are assumed to run at full rated power. The COP of 3 is an example for mild weather, and your unit’s data sheet lists tested values. Fan electricity is not included. An earlier version gave a seasonal savings range for lockout settings that we could not trace to a source. It was removed on December 22, 2026.`,
  sources: [
    {
      organization: 'U.S. Department of Energy',
      title: 'Energy Saver Guide (2022)',
      url: 'https://www.energy.gov/sites/default/files/2022-08/energy-saver-guide-2022.pdf',
      topic: 'Heat pump thermostat advice and backup resistance heat',
    },
    {
      organization: 'U.S. Department of Energy',
      title: 'Residential Cold-Climate Heat Pump Technology Challenge Fact Sheet',
      url: 'https://www.energy.gov/eere/buildings/articles/residential-cold-climate-heat-pump-technology-challenge-fact-sheet',
      topic: 'Minimum COP at 5°F',
    },
    {
      organization: 'ENERGY STAR',
      title: 'Smart Thermostat Version 2.0 Discussion Guide',
      url: 'https://www.energystar.gov/sites/default/files/asset/document/ENERGY%20STAR%20Version%202.0%20Smart%20Thermostat%20Discussion%20Guide.pdf',
      topic: 'Setback recovery and resistance heat use',
    },
    {
      organization: 'U.S. Energy Information Administration',
      title: 'Electric Power Monthly, Table 5.6.A',
      url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a',
      topic: 'September 2026 U.S. and state residential electricity prices',
    },
  ],
  relatedRoutes: [
    '/guides/how-much-electricity-does-a-heat-pump-use',
    '/guides/heat-pump-vs-electric-resistance-heating-cost',
    '/tools/space-heater-cost-calculator',
    '/tools/heating-fuel-comparator',
    '/tools/bill-spike-detective',
  ],
};
