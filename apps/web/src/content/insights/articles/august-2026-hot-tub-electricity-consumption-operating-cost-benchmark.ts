import {
  INSIGHT_COST_BENCHMARK,
  INSIGHT_RATE,
  INSIGHT_RATE_CENTS,
  kwh,
  usd,
} from '../insight-rates';
import type { InsightRecord } from '../types';

const HOURS_PER_MONTH = 730;
const WATER_TEMP = 102;
const TEST_AIR_TEMP = 56; // DOE test-procedure ambient temperature

const monthlyKwh = (watts: number) => (watts * HOURS_PER_MONTH) / 1000;

export const HOT_TUB_STANDBY_EXAMPLES = [100, 200, 300, 450].map((watts) => ({
  watts,
  energy: monthlyKwh(watts),
  cost: monthlyKwh(watts) * INSIGHT_RATE,
}));

export const HOT_TUB_SEASON_EXAMPLES = [
  { label: 'Warm month', airTemp: 75 },
  { label: 'Mild month', airTemp: 56 },
  { label: 'Cold month', airTemp: 35 },
  { label: 'Very cold month', airTemp: 15 },
].map((row) => {
  const watts = (200 * (WATER_TEMP - row.airTemp)) / (WATER_TEMP - TEST_AIR_TEMP);
  return { ...row, energy: monthlyKwh(watts), cost: monthlyKwh(watts) * INSIGHT_RATE };
});

const DOE_YEARLY = [
  { label: 'Least efficient standard tub modeled', annualKwh: 2570 },
  { label: 'One efficiency step better', annualKwh: 1542 },
  { label: 'Most efficient standard tub modeled', annualKwh: 756 },
].map((row) => ({ ...row, cost: row.annualKwh * INSIGHT_RATE }));

const warm = HOT_TUB_SEASON_EXAMPLES[0]!;
const cold = HOT_TUB_SEASON_EXAMPLES[2]!;
const jetKwh = 1.5 * 0.75 * 12;

export const august2026HotTubElectricityConsumptionOperatingCostBenchmark: InsightRecord = {
  id: 'hot-tub-electricity-cost',
  slug: 'hot-tub-electricity-cost',
  title: 'Hot Tub Electricity Cost per Month: What the Spec Sheet Can Tell You',
  metaTitle: 'Hot Tub Electricity Cost per Month: Summer vs Winter',
  metaDescription:
    'Keeping a hot tub warm costs more than running the jets. Use its standby watts to estimate the monthly cost in summer and winter, and find waste.',
  status: 'published',
  costBenchmark: INSIGHT_COST_BENCHMARK,
  publishedAt: '2026-08-23',
  updatedAt: '2026-12-22',
  category: 'appliances',
  canonicalTopic: 'august-2026-hot-tub-electricity-consumption-operating-cost-benchmark',
  intentFingerprint:
    'august-2026-hot-tub-electricity-consumption-kwh-standby-active-jet-heating-cost-benchmark',
  primaryIntent:
    'Estimate the monthly electricity cost of a hot tub from its standby watts and local weather, and spot avoidable heat loss.',
  primaryQuery: 'how much electricity does a hot tub use per month',
  secondaryQueries: [
    'hot tub electricity cost per month',
    'hot tub power consumption winter vs summer',
    '120v vs 240v hot tub electricity cost',
    'how to lower hot tub electric bill',
  ],
  geography: 'united-states',
  reportingPeriod: 'September 2026 electricity',
  authorName: 'Jaynesh Shingala',
  updateCadence: 'annual',
  noindex: false,
  summary: `A hot tub rated at 200 watts of standby power costs roughly ${usd(warm.cost, 0)} a month to keep hot in warm weather and ${usd(cold.cost, 0)} in a cold month, at the September 2026 U.S. average rate of ${INSIGHT_RATE_CENTS}¢/kWh. Standby watts, listed on many spec sheets, is the number to compare. The jets are a small part of the bill for most owners.`,
  keyFindings: [
    `Every 100 watts of standby power adds ${kwh(monthlyKwh(100))} kWh, or about ${usd(monthlyKwh(100) * INSIGHT_RATE)}, to an average month.`,
    `Running 1.5 kW jets for 45 minutes, 12 times a month, uses about ${kwh(jetKwh, 1)} kWh, or ${usd(jetKwh * INSIGHT_RATE)}.`,
    'A 240-volt tub is not automatically more expensive to run than a 120-volt one. It heats faster, but holding the same water at the same temperature takes the same energy.',
  ],
  sections: [
    {
      heading: 'Start with the standby watts',
      paragraphs: [
        'Standby power is the average electricity a covered tub uses to stay hot and filter its water when nobody is in it. Makers measure it with a standard test, so it works well for comparing models. Look for “standby power” or “standby watts” on the spec sheet or the energy label.',
        '| Standby rating | Electricity per month | Cost per month |',
        '| :--- | ---: | ---: |',
        ...HOT_TUB_STANDBY_EXAMPLES.map(
          ({ watts, energy, cost }) => `| ${watts} W | ${kwh(energy)} kWh | ${usd(cost)} |`,
        ),
        'If you are choosing between two tubs, multiply the difference in standby watts by 8.76 to get the difference in kWh per year. A 100-watt gap is 876 kWh.',
      ],
    },
    {
      heading: 'Winter can more than double the cost',
      paragraphs: [
        'Heat loss follows the gap between the water and the outdoor air. The table takes a tub rated at 200 watts and adjusts it for the average outdoor temperature, with the water at 102°F.',
        '| Weather | Average outdoor temperature | Electricity per month | Cost per month |',
        '| :--- | ---: | ---: | ---: |',
        ...HOT_TUB_SEASON_EXAMPLES.map(
          ({ label, airTemp, energy, cost }) =>
            `| ${label} | ${airTemp}°F | ${kwh(energy)} kWh | ${usd(cost)} |`,
        ),
        'This is a simple estimate. Wind, rain, a worn cover and time spent with the lid open all push the real figure higher.',
      ],
    },
    {
      heading: 'How much tubs vary',
      paragraphs: [
        'The Department of Energy modeled portable spas in 2022 while considering efficiency standards. The gap between the least and most efficient designs was more than three to one.',
        '| Standard hot tub in the DOE model | Electricity per year | Cost at the U.S. average |',
        '| :--- | ---: | ---: |',
        ...DOE_YEARLY.map(
          ({ label, annualKwh, cost }) => `| ${label} | ${kwh(annualKwh)} kWh | ${usd(cost)} |`,
        ),
        'These are averages across owners, and many of the modeled owners shut the tub down for part of the year. If yours stays hot all year, expect to use more. The figures cover standby use with the cover on.',
      ],
    },
    {
      heading: '120-volt or 240-volt?',
      paragraphs: [
        'A 120-volt tub plugs into a dedicated outlet and has a small heater. Many models pause the heater while the jets run on high, so the water cools during a long winter soak. A 240-volt tub needs an electrician, recovers heat faster, and can usually heat and run the jets together.',
        'Choose between them on comfort and installation cost. For the monthly bill, insulation and the cover matter more than the voltage.',
      ],
    },
    {
      heading: 'Where to look when the bill is too high',
      paragraphs: [
        'Check the cover first. If it has become heavy, the foam has soaked up water and no longer insulates well. Steam escaping around the edge or snow melting on top of the tub before it melts elsewhere points the same way.',
        'Then check the settings. Long filter cycles, a high set temperature and an air blower left on all add hours of use. Lower the temperature if you will be away for a week or more. If freezing weather is possible, follow the maker’s instructions and never simply switch the tub off.',
        'To measure it, read your electric meter before bed and again in the morning on a night when little else is running. Do it once with the tub on and once with it off at the breaker for a few hours in mild weather. The difference is a fair estimate of standby use.',
      ],
    },
  ],
  practicalExample: `A tub rated at 200 watts, in a month that averages 35°F, uses about ${kwh(cold.energy)} kWh to stay hot. Twelve 45-minute sessions add about ${kwh(jetKwh, 1)} kWh for the jets. The total is about ${usd((cold.energy + jetKwh) * INSIGHT_RATE)}, before any extra heat lost while the cover is off.`,
  methodologyNotes: `Costs use the EIA U.S. residential average of ${INSIGHT_RATE_CENTS}¢/kWh for September 2026 and a 730-hour month. The seasonal table scales standby power with the temperature gap, starting from the 102°F water and 56°F air in the DOE test method. It treats all standby power as heat loss, although a small part runs pumps and controls. An earlier version of this article gave higher monthly figures and accessory savings that we could not trace to a source. They were removed on December 22, 2026.`,
  sources: [
    {
      organization: 'U.S. Department of Energy, Federal Register',
      title: 'Energy Conservation Standards for Portable Electric Spas (November 2022)',
      url: 'https://www.federalregister.gov/documents/2022/11/17/2022-24290/energy-conservation-program-energy-conservation-standards-for-portable-electric-spas',
      topic: 'Annual energy use by efficiency level and energy use model',
    },
    {
      organization: 'U.S. Department of Energy, Federal Register',
      title: 'Test Procedure for Portable Electric Spas (June 2023)',
      url: 'https://www.federalregister.gov/documents/2023/06/13/2023-11782/energy-conservation-program-test-procedure-for-portable-electric-spas',
      topic: 'How standby loss is measured',
    },
    {
      organization: 'U.S. Energy Information Administration',
      title: 'Electric Power Monthly, Table 5.3',
      url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_3',
      topic: 'September 2026 U.S. residential electricity price',
    },
  ],
  relatedRoutes: [
    '/tools/appliance-energy-cost-calculator',
    '/tools/pool-pump-cost-calculator',
    '/tools/bill-spike-detective',
    '/guides/why-is-my-electric-bill-so-high',
    '/electricity-rates',
  ],
};
