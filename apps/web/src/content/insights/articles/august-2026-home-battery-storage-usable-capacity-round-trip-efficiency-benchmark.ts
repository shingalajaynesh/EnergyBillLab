import {
  INSIGHT_COST_BENCHMARK,
  INSIGHT_RATE,
  INSIGHT_RATE_CENTS,
  kwh,
  usd,
} from '../insight-rates';
import type { InsightRecord } from '../types';

const USABLE_KWH = 13.5;
const EFFICIENCY = 0.85;
const OFF_PEAK = 0.15;
const GRID_KWH = USABLE_KWH / EFFICIENCY;
const LOST_KWH = GRID_KWH - USABLE_KWH;

const dailyValue = (peak: number) => USABLE_KWH * peak - GRID_KWH * OFF_PEAK;

export const BATTERY_ENERGY_EXAMPLES = [
  { label: 'Bought from the grid to charge', value: GRID_KWH },
  { label: 'Delivered to your home', value: USABLE_KWH },
  { label: 'Lost as heat along the way', value: LOST_KWH },
];

const PRICE_ROWS = [0.17, 0.25, 0.35, 0.5].map((peak) => ({
  peak,
  daily: dailyValue(peak),
  yearly: dailyValue(peak) * 365,
}));

const LOAD_ROWS = [
  { label: 'Fridge, lights, Wi-Fi and phone charging', kw: 0.4 },
  { label: 'The same plus a TV, computer and microwave use', kw: 1 },
  { label: 'The same plus a small window AC or well pump', kw: 2 },
  { label: 'Central AC or electric heat', kw: 5 },
].map((row) => ({ ...row, hours: USABLE_KWH / row.kw }));

const signed = (value: number) => (value < 0 ? `−${usd(Math.abs(value))}` : usd(value));
const example = dailyValue(0.35);

export const august2026HomeBatteryStorageUsableCapacityRoundTripEfficiencyBenchmark: InsightRecord =
  {
    id: 'insight-2026-08-01-august-home-battery-storage-usable-capacity-benchmark',
    slug: 'home-battery-round-trip-efficiency',
    status: 'published',
    costBenchmark: INSIGHT_COST_BENCHMARK,
    title: 'Home Battery Efficiency: How Much You Get Back and When It Saves Money',
    metaTitle: 'Home Battery Usable Capacity & Round-Trip Efficiency',
    metaDescription:
      'A home battery at 85% round-trip efficiency needs about 15.9 kWh to give back 13.5 kWh. See what that means for time-of-use savings and outages.',
    summary: `To deliver 13.5 kWh to your home, a battery with 85% round-trip efficiency has to take in about ${kwh(GRID_KWH, 1)} kWh. The other ${kwh(LOST_KWH, 1)} kWh is lost. If you charge at 15¢/kWh and use the energy at a 35¢ peak price, one full cycle saves about ${usd(example)}. On a flat rate, cycling the battery every day costs you money.`,
    category: 'battery-storage',
    primaryIntent:
      'Understand usable capacity and round-trip efficiency, and work out what a home battery saves on a time-of-use plan.',
    primaryQuery: 'home battery round trip efficiency and usable capacity',
    secondaryQueries: [
      'usable vs total battery capacity kwh',
      'does a home battery save money on time of use rates',
      'how long will a 13.5 kwh battery run a house',
    ],
    intentFingerprint:
      'august-2026-home-battery-storage-usable-capacity-round-trip-efficiency-benchmark',
    canonicalTopic: 'august-2026-home-battery-storage-usable-capacity-benchmark',
    geography: 'united-states',
    reportingPeriod: 'September 2026 electricity',
    publishedAt: '2026-07-29',
    updatedAt: '2026-12-22',
    updateCadence: 'annual',
    authorName: 'Jaynesh Shingala',
    keyFindings: [
      `With 15¢ off-peak power, the peak price has to be above ${((OFF_PEAK / EFFICIENCY) * 100).toFixed(1)}¢/kWh before a cycle saves anything.`,
      'Capacity in kWh tells you how long the battery lasts. Power in kW tells you what it can run at the same time. You need both numbers.',
      'Check whether the capacity on a quote is total or usable. Many brands already advertise the usable figure, so taking another 10% off would count the reserve twice.',
    ],
    sections: [
      {
        heading: 'Usable capacity comes first',
        paragraphs: [
          'Batteries usually keep a small reserve that you cannot draw on, which protects the cells. “Total” or “nominal” capacity includes that reserve. “Usable” capacity does not. Use the usable figure for every calculation.',
          'If a data sheet gives only total capacity and a depth of discharge, multiply them. A 15 kWh battery with 90% depth of discharge has 13.5 kWh you can use.',
        ],
      },
      {
        heading: 'Then account for the round trip',
        paragraphs: [
          'Some energy turns to heat when the battery charges and some when it discharges. Round-trip efficiency is what comes out divided by what went in. The National Laboratory of the Rockies, formerly NREL, uses 85% as a representative value for home systems. Individual products vary, so look for the figure on the data sheet and check that it is measured from AC to AC.',
          '| One full cycle | Energy |',
          '| :--- | ---: |',
          ...BATTERY_ENERGY_EXAMPLES.map(
            ({ label, value }) => `| ${label} | ${kwh(value, 1)} kWh |`,
          ),
          'Batteries charged directly by solar panels can lose less, because the power may skip one conversion. The data sheet often lists that as a separate number.',
        ],
      },
      {
        heading: 'What a cycle is worth on a time-of-use plan',
        paragraphs: [
          `Multiply the delivered kWh by the peak price. Then subtract the cost of the charging energy, losses included. These rows use 13.5 kWh delivered, ${kwh(GRID_KWH, 1)} kWh bought at 15¢, and one full cycle a day.`,
          '| Peak price | Saved per cycle | Saved per year |',
          '| :--- | ---: | ---: |',
          ...PRICE_ROWS.map(
            ({ peak, daily, yearly }) =>
              `| ${(peak * 100).toFixed(0)}¢/kWh | ${signed(daily)} | ${yearly < 0 ? `−${usd(Math.abs(yearly), 0)}` : usd(yearly, 0)} |`,
          ),
          'The yearly column is a best case. It needs a peak price every day, including weekends, and enough evening use to empty the battery. Many plans charge peak prices only on weekdays, and some only in summer. Count the peak days on your own plan.',
        ],
      },
      {
        heading: 'On a flat rate, there is nothing to shift',
        paragraphs: [
          `If every kWh costs the same, storing it only adds losses. At the U.S. average of ${INSIGHT_RATE_CENTS}¢/kWh, one full daily cycle from the grid wastes about ${usd(LOST_KWH * INSIGHT_RATE)}. A battery can still make sense on a flat rate for outages, or to store solar power that your utility would buy at a low price.`,
        ],
      },
      {
        heading: 'How long it lasts in an outage',
        paragraphs: [
          'Divide usable kWh by the average power your home draws. The loads below are examples.',
          '| What is running | Average draw | 13.5 kWh lasts about |',
          '| :--- | ---: | ---: |',
          ...LOAD_ROWS.map(
            ({ label, kw, hours }) => `| ${label} | ${kw} kW | ${hours.toFixed(1)} hours |`,
          ),
          'Then check the power rating. A battery rated for 5 kW cannot run a 4.5 kW water heater and a 1.5 kW kettle together, however full it is. Motors in pumps and air conditioners also need extra power for a moment when they start, so ask the installer about surge rating.',
        ],
      },
      {
        heading: 'What to get in writing',
        paragraphs: [
          'Ask for usable capacity, AC round-trip efficiency, continuous and surge power, and the capacity the warranty promises at the end of its term. Then ask the installer to show savings using your actual rate plan and your hourly usage, which most utilities let you download.',
        ],
      },
    ],
    practicalExample: `On a plan with 15¢ off-peak and 35¢ peak prices, 13.5 kWh used at peak avoids ${usd(USABLE_KWH * 0.35)} of electricity. Charging took ${kwh(GRID_KWH, 1)} kWh and cost ${usd(GRID_KWH * OFF_PEAK)}. The saving is ${usd(example)} for the day. If your plan has peak prices on 250 days a year, that comes to about ${usd(example * 250, 0)}.`,
    methodologyNotes: `The 13.5 kWh usable capacity, 15¢ off-peak price and peak prices are examples. The 85% efficiency comes from the 2024 Annual Technology Baseline. The flat-rate example uses the EIA U.S. residential average of ${INSIGHT_RATE_CENTS}¢/kWh for September 2026. Battery aging, standby use, purchase price and incentives are not included. An earlier version took a reserve off a capacity that was already usable, and its chart did not match its text. Both were corrected on December 22, 2026.`,
    sources: [
      {
        organization: 'National Laboratory of the Rockies',
        title: 'Annual Technology Baseline: Residential Battery Storage',
        url: 'https://atb.nlr.gov/electricity/2024b/residential_battery_storage',
        topic: 'Representative 85% round-trip efficiency',
      },
      {
        organization: 'U.S. Energy Information Administration',
        title: 'Electric Power Monthly, Table 5.3',
        url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_3',
        topic: 'September 2026 U.S. residential electricity price',
      },
    ],
    relatedRoutes: [
      '/guides/what-is-a-time-of-use-electricity-rate',
      '/guides/how-net-metering-affects-your-electric-bill',
      '/guides/kw-vs-kwh-explained',
      '/tools/appliance-energy-cost-calculator',
      '/electricity-rates',
    ],
  };
