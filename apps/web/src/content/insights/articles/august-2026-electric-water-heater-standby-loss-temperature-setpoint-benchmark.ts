import {
  INSIGHT_COST_BENCHMARK,
  INSIGHT_RATE,
  INSIGHT_RATE_CENTS,
  kwh,
  usd,
} from '../insight-rates';
import type { InsightRecord } from '../types';

// New Jersey Technical Reference Manual (June 2026), section 2.7.6
const HEAT_LOSS_COEFFICIENT = 0.08373; // Btu per hour, °F and square foot
const RECOVERY_EFFICIENCY = 0.98;
const TANK_AREAS = [
  { gallons: 40, area: 23.18 },
  { gallons: 50, area: 24.99 },
  { gallons: 80, area: 31.84 },
];
const ROOM_TEMP = 65;

const lossKwh = (area: number, degrees: number) =>
  (HEAT_LOSS_COEFFICIENT * area * degrees * 8760) / 3412 / RECOVERY_EFFICIENCY;

const SETBACK_ROWS = TANK_AREAS.map(({ gallons, area }) => ({
  gallons,
  tenDegrees: lossKwh(area, 10),
  twentyDegrees: lossKwh(area, 20),
}));

const area50 = TANK_AREAS[1]!.area;
export const TANK_TEMPERATURE_EXAMPLES = [120, 130, 140].map((temperature) => {
  const energy = lossKwh(area50, temperature - ROOM_TEMP);
  return { temperature, energy, cost: energy * INSIGHT_RATE };
});

const twentyDegreeKwh = SETBACK_ROWS[1]!.twentyDegrees;
const twentyDegreeSavings = twentyDegreeKwh * INSIGHT_RATE;
const insulationLow = 4000 * 0.07;
const insulationHigh = 4000 * 0.16;

export const august2026ElectricWaterHeaterStandbyLossTemperatureSetpointBenchmark: InsightRecord = {
  id: 'water-heater-temperature-setting-standby-loss',
  slug: 'water-heater-temperature-setting-standby-loss',
  title: 'Water Heater at 120°F vs. 140°F: Savings, Burn Risk and Bacteria',
  metaTitle: 'Water Heater Standby Loss: 120°F vs 140°F Cost',
  metaDescription:
    'Turning an electric water heater down from 140°F to 120°F saves about $20 a year in tank heat loss. See the math, burn times, and when to keep it hotter.',
  status: 'published',
  costBenchmark: INSIGHT_COST_BENCHMARK,
  publishedAt: '2026-08-21',
  updatedAt: '2026-12-22',
  category: 'appliances',
  canonicalTopic: 'august-2026-electric-water-heater-standby-loss-temperature-setpoint-benchmark',
  intentFingerprint: 'august-2026-electric-water-heater-standby-heat-loss-120-vs-140-cost-savings',
  primaryIntent:
    'Estimate what lowering an electric water heater from 140°F to 120°F saves and weigh it against burn and bacteria risks.',
  primaryQuery: 'water heater standby loss 120 vs 140 electricity cost',
  secondaryQueries: [
    'how much does turning down water heater save',
    'is 120 or 140 better for water heater',
    'water heater standby heat loss kwh per year',
  ],
  geography: 'united-states',
  reportingPeriod: 'September 2026 electricity',
  authorName: 'Jaynesh Shingala',
  updateCadence: 'annual',
  noindex: false,
  summary: `Lowering a 50-gallon electric water heater from 140°F to 120°F cuts tank heat loss by about ${kwh(twentyDegreeKwh)} kWh a year, worth roughly ${usd(twentyDegreeSavings, 0)} at the September 2026 U.S. average of ${INSIGHT_RATE_CENTS}¢/kWh. The saving is real but modest. The stronger reason to use 120°F is that 140°F water can cause a serious burn in about six seconds.`,
  keyFindings: [
    'The lower setting saves on heat that leaks from the tank. It does not make a shower much cheaper, because you mix in less cold water to reach the same temperature.',
    'Using less hot water usually saves more than changing the dial. Shorter showers and cold laundry cycles are the places to start.',
    'Some households have a health reason to store water hotter. If someone at home has a weakened immune system, ask their doctor before turning it down.',
  ],
  sections: [
    {
      heading: 'What each setting costs in lost heat',
      paragraphs: [
        'A tank loses heat all day, whether or not anyone uses hot water. Engineers call this standby loss. It depends on the tank’s surface area, its insulation, and how much hotter the water is than the room.',
        'We used the formula and insulation value from New Jersey’s official energy savings manual, for a 50-gallon tank in a 65°F room.',
        '| Setting | Heat lost per year | Cost per year |',
        '| :--- | ---: | ---: |',
        ...TANK_TEMPERATURE_EXAMPLES.map(
          ({ temperature, energy, cost }) =>
            `| ${temperature}°F | ${kwh(energy)} kWh | ${usd(cost)} |`,
        ),
        'A tank in a cold garage loses more. An older tank with thinner insulation does too.',
      ],
    },
    {
      heading: 'Savings by tank size',
      paragraphs: [
        '| Tank | Turn down by 10°F | Turn down by 20°F |',
        '| :--- | ---: | ---: |',
        ...SETBACK_ROWS.map(
          ({ gallons, tenDegrees, twentyDegrees }) =>
            `| ${gallons} gallons | ${kwh(tenDegrees)} kWh, ${usd(tenDegrees * INSIGHT_RATE)} | ${kwh(twentyDegrees)} kWh, ${usd(twentyDegrees * INSIGHT_RATE)} |`,
        ),
        'You may save a little more from pipes that carry cooler water, and from a dishwasher or washing machine that fills with a set amount of hot water. Those depend on your plumbing and habits, so we left them out.',
        'If yours is already at 120°F, there is nothing left to gain here.',
      ],
    },
    {
      heading: 'Burn risk rises quickly with temperature',
      paragraphs: [
        'The U.S. Consumer Product Safety Commission urges people to set water heaters to 120°F. It gives these exposure times for third-degree burns in most adults. Children and older adults are at greater risk.',
        '| Water temperature | Time to a serious burn |',
        '| :--- | :--- |',
        '| 150°F | 2 seconds |',
        '| 140°F | 6 seconds |',
        '| 130°F | 30 seconds |',
        '| 120°F | About 5 minutes |',
      ],
    },
    {
      heading: 'The case for storing water hotter',
      paragraphs: [
        'Legionella bacteria can grow in warm water. The CDC’s guidance for building water systems says to store hot water above 140°F for that reason. That advice is written for buildings with shared or complex plumbing, and the federal burn-safety advice for homes is 120°F.',
        'A plumber can satisfy both by fitting a thermostatic mixing valve, which stores water hot and blends it down before it reaches the taps. You keep the higher standby loss, so this is a safety choice and not a way to save money.',
      ],
    },
    {
      heading: 'Turning it down safely',
      paragraphs: [
        'Switch off the breaker for the water heater before removing any panel. Most electric tanks have an upper and a lower thermostat behind separate covers, and both should be set to the same temperature. If you are not comfortable working near the wiring, ask a plumber or electrician.',
        'Dial markings are often approximate. Wait a few hours, run the hot tap nearest the tank, and measure the water with a cooking thermometer.',
        `If the outside of the tank feels warm, insulation may help more than the dial. The Department of Energy puts the savings at 7% to 16% of water heating costs. For a home using 4,000 kWh a year, that is ${usd(insulationLow * INSIGHT_RATE, 0)} to ${usd(insulationHigh * INSIGHT_RATE, 0)}. Follow the manufacturer’s instructions and keep the thermostat covers clear. Newer tanks are often insulated well enough already.`,
      ],
    },
  ],
  practicalExample: `Turning a 50-gallon tank down from 140°F to 120°F saves about ${usd(twentyDegreeSavings / 12)} a month. For comparison, a 10-minute shower with a 2-gallon-a-minute head uses about 3 kWh of heat if the water is warmed by 60°F. Cutting one of those showers by three minutes every day saves about ${kwh(((2 * 3 * 8.34 * 60) / 3412 / RECOVERY_EFFICIENCY) * 365)} kWh a year, or ${usd(((2 * 3 * 8.34 * 60) / 3412 / RECOVERY_EFFICIENCY) * 365 * INSIGHT_RATE, 0)}.`,
  methodologyNotes: `Annual kWh = 0.08373 × tank area × temperature difference × 8,760 ÷ 3,412 ÷ 0.98, using the default insulation value, tank areas and electric efficiency in the New Jersey manual. Costs use the EIA U.S. residential average of ${INSIGHT_RATE_CENTS}¢/kWh for September 2026. An earlier version of this article said the change saved about $124 a year. That overstated tank and pipe losses, and it was corrected on December 22, 2026.`,
  sources: [
    {
      organization: 'New Jersey Board of Public Utilities',
      title: 'New Jersey Technical Reference Manual, Section 2.7.6 (June 2026)',
      url: 'https://www.nj.gov/bpu/pdf/publicnotice/NJ%20PY6%20TRM_Clean_6.17.26.pdf',
      topic: 'Water heater setback formula and default values',
    },
    {
      organization: 'U.S. Consumer Product Safety Commission',
      title: 'Avoiding Tap Water Scalds',
      url: 'https://www.cpsc.gov/s3fs-public/5098-Tap-Water-Scalds.pdf',
      topic: 'Burn times and the 120°F recommendation',
    },
    {
      organization: 'Centers for Disease Control and Prevention',
      title: 'Monitoring Building Water',
      url: 'https://www.cdc.gov/control-legionella/php/guidance/monitor-water-guidance.html',
      topic: 'Hot water storage temperature and Legionella',
    },
    {
      organization: 'U.S. Department of Energy',
      title: 'Energy Saver Guide (2022)',
      url: 'https://www.energy.gov/sites/default/files/2022-08/energy-saver-guide-2022.pdf',
      topic: 'Tank insulation savings and temperature advice',
    },
    {
      organization: 'U.S. Energy Information Administration',
      title: 'Electric Power Monthly, Table 5.3',
      url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_3',
      topic: 'September 2026 U.S. residential electricity price',
    },
  ],
  relatedRoutes: [
    '/tools/electric-water-heater-cost-calculator',
    '/guides/how-much-does-it-cost-to-run-an-electric-water-heater',
    '/tools/appliance-energy-cost-calculator',
    '/guides/how-much-electricity-does-a-washing-machine-use',
    '/electricity-rates',
  ],
};
