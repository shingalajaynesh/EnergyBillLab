import {
  INSIGHT_COST_BENCHMARK,
  INSIGHT_RATE,
  INSIGHT_RATE_CENTS,
  kwh,
  usd,
} from '../insight-rates';
import type { InsightRecord } from '../types';

const AC_KW = 3;
const FAN_HOURS = 4;
const SEASON_EVENINGS = 90;
const FAN_KWH = 0.25 * FAN_HOURS;

export const FAN_SIZE_EXAMPLES = [120, 250, 400, 600].map((watts) => {
  const energy = (watts / 1000) * FAN_HOURS;
  return {
    watts,
    energy,
    cost: energy * INSIGHT_RATE,
    breakEvenMinutes: (energy / AC_KW) * 60,
  };
});

export const FAN_SEASON_EXAMPLES = [20, 40, 60, 120].map((minutes) => {
  const netKwh = ((AC_KW * minutes) / 60 - FAN_KWH) * SEASON_EVENINGS;
  return { minutes, netKwh, savings: netKwh * INSIGHT_RATE };
});

const fortyMinutes = FAN_SEASON_EXAMPLES[1]!;
const twoHours = FAN_SEASON_EXAMPLES[3]!;

export const august2026WholeHouseFanVsCentralAcCoolingCostBenchmark: InsightRecord = {
  id: 'whole-house-fan-vs-central-ac-cost',
  slug: 'whole-house-fan-vs-central-ac-cost',
  title: 'Whole-House Fan vs. Central AC: When the Fan Saves Money',
  metaTitle: 'Whole-House Fan vs Central AC: Electricity Cost',
  metaDescription:
    'A 250-watt whole-house fan costs about 18 cents for a four-hour evening. See how much AC time it has to replace, what a season saves, and when to skip it.',
  status: 'published',
  costBenchmark: INSIGHT_COST_BENCHMARK,
  publishedAt: '2026-08-25',
  updatedAt: '2026-12-22',
  category: 'home-energy-costs',
  canonicalTopic: 'august-2026-whole-house-fan-vs-central-ac-cooling-cost-benchmark',
  intentFingerprint: 'whole-house-fan-central-ac-electricity-cost-wattage-savings-benchmark-2026',
  primaryIntent:
    'Work out how much air conditioner runtime a whole-house fan must replace before it lowers the bill.',
  primaryQuery: 'whole house fan electricity cost vs central ac',
  secondaryQueries: [
    'how much electricity does a whole house fan use per month',
    'does a whole house fan save money on electric bill',
    'whole house fan vs air conditioner savings',
  ],
  geography: 'united-states',
  reportingPeriod: 'September 2026 electricity',
  authorName: 'Jaynesh Shingala',
  updateCadence: 'annual',
  noindex: false,
  summary: `A 250-watt whole-house fan running for four hours uses 1 kWh, or about ${usd(FAN_KWH * INSIGHT_RATE)} at the September 2026 U.S. average rate. A 3 kW central AC uses that much in 20 minutes. If the fan keeps the AC off for longer than that, you save. If the AC runs just as long anyway, the fan is an extra cost.`,
  keyFindings: [
    `Replacing 40 minutes of AC on each of ${SEASON_EVENINGS} evenings saves about ${usd(fortyMinutes.savings, 0)} a season. Replacing two hours saves about ${usd(twoHours.savings, 0)}.`,
    'Dry climates with cool nights suit these fans. In humid weather the AC has to remove the moisture the fan brings in.',
    'Do not install one in a home with a standing-pilot gas appliance, or a gas appliance that takes its air from indoors. The fan can pull exhaust gases into the house.',
  ],
  sections: [
    {
      heading: 'Your fan size sets the target',
      paragraphs: [
        'Find the wattage on the fan label or in the manual. Multiply it by the hours you run it, then divide by 1,000 to get kWh. Dividing that by the power your AC draws gives the AC time you need to avoid.',
        'This table assumes a four-hour evening and a central AC that draws 3 kW including its indoor blower.',
        '| Fan power | Electricity per evening | Cost | AC time to break even |',
        '| :--- | ---: | ---: | ---: |',
        ...FAN_SIZE_EXAMPLES.map(
          ({ watts, energy, cost, breakEvenMinutes }) =>
            `| ${watts} W | ${kwh(energy, 2)} kWh | ${usd(cost)} | ${breakEvenMinutes.toFixed(0)} minutes |`,
        ),
        'Count only the minutes when the compressor is running. A thermostat set to “cool” from 6 p.m. to midnight may have run the compressor for just two of those six hours.',
      ],
    },
    {
      heading: 'What a season looks like',
      paragraphs: [
        `Here is the same 250-watt fan used on ${SEASON_EVENINGS} evenings, after subtracting its own electricity.`,
        '| AC time avoided each evening | Net electricity saved | Net savings per season |',
        '| :--- | ---: | ---: |',
        ...FAN_SEASON_EXAMPLES.map(
          ({ minutes, netKwh, savings }) =>
            `| ${minutes} minutes | ${netKwh === 0 ? 'None' : `${kwh(netKwh)} kWh`} | ${netKwh === 0 ? 'None' : usd(savings)} |`,
        ),
        `The range matters if you are deciding whether to buy one. At ${usd(fortyMinutes.savings, 0)} a season, a $1,000 installation would take about ${(1000 / fortyMinutes.savings).toFixed(0)} years to pay for itself. At ${usd(twoHours.savings, 0)}, it would take about ${(1000 / twoHours.savings).toFixed(0)}. A home that cools down well at night and pays a high rate sits at the better end.`,
      ],
    },
    {
      heading: 'Why the fan can be the cheaper way to cool',
      paragraphs: [
        'A fan only moves air, so its cooling depends on how much colder it is outside. A U.S. Department of Energy guide works through one case: with outdoor air 15°F cooler than indoors, a 1,200 cubic-foot-per-minute system drawing 360 watts gives about 25 Btu of useful cooling per watt-hour. The guide compares that with about 14 for an efficient air conditioner running in the daytime.',
        'When the gap between indoors and outdoors shrinks to a few degrees, that advantage disappears. Waiting until the outdoor air is clearly cooler usually works better than switching the fan on at sunset.',
      ],
    },
    {
      heading: 'Check these before you use or buy one',
      paragraphs: [
        'Humidity: the Department of Energy says ventilation is not an effective cooling strategy in hot, humid climates. If the house feels sticky the next morning, the AC will spend part of the day drying the air.',
        'Open windows: the fan needs them. Running it with the house closed pulls air through chimneys and flues instead.',
        'Gas appliances: the same guide says a whole-house fan should never be installed where a gas appliance with a standing pilot is in the house or attic, or where a gas appliance takes its combustion air from inside. A qualified installer can test this.',
        'Smoke and pollen: skip the fan on poor air-quality days, whatever the temperature.',
      ],
    },
    {
      heading: 'Test it with your own thermostat',
      paragraphs: [
        'Many smart thermostats record cooling runtime. Pick a few evenings with similar weather, use the fan on half of them, and compare total AC runtime through the following afternoon. Looking only at the evening can miss cooling that has simply moved to the next day.',
        'If you pay time-of-use prices, price each kWh at the hour it was used. Avoiding AC at a 35¢ evening peak is worth more than the fan costs to run overnight at 15¢.',
      ],
    },
  ],
  practicalExample: `Say the fan replaces 40 minutes of AC on 12 evenings in one month. You avoid 24 kWh of cooling and add 12 kWh of fan use. The net saving is 12 kWh, or ${usd(12 * INSIGHT_RATE)}.`,
  methodologyNotes: `Costs use the EIA U.S. residential average of ${INSIGHT_RATE_CENTS}¢/kWh for September 2026. The 3 kW AC, four-hour evening, ${SEASON_EVENINGS}-evening season and $1,000 installation are example inputs, so replace them with your own. Maintenance is not included.`,
  sources: [
    {
      organization: 'U.S. Department of Energy',
      title: 'Measure Guideline: Ventilation Cooling',
      topic: 'Fan efficiency example, climate suitability and combustion safety',
      url: 'https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_vent_cooling.pdf',
    },
    {
      organization: 'U.S. Department of Energy',
      title: 'Home Cooling',
      topic: 'Limits of ventilation in hot, humid climates',
      url: 'https://www.energy.gov/home-cooling',
    },
    {
      organization: 'U.S. Energy Information Administration',
      title: 'Electric Power Monthly, Table 5.3',
      topic: 'September 2026 U.S. residential electricity price',
      url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_3',
    },
  ],
  relatedRoutes: [
    '/tools/ac-cost-calculator',
    '/tools/appliance-energy-cost-calculator',
    '/guides/how-much-electricity-does-central-air-conditioning-use',
    '/guides/what-is-a-time-of-use-electricity-rate',
    '/electricity-rates',
  ],
};
