import {
  INSIGHT_COST_BENCHMARK,
  INSIGHT_RATE,
  INSIGHT_RATE_CENTS,
  kwh,
  usd,
} from '../insight-rates';
import type { InsightRecord } from '../types';

const TANK_KWH = 4000;
const TANKLESS_BEST_CASE = 0.12;
const HEAT_PUMP_REDUCTION = 0.7;

export const WATER_HEATER_COST_EXAMPLES = [
  { label: 'Standard electric tank', annualKwh: TANK_KWH },
  { label: 'Electric tankless (best case)', annualKwh: TANK_KWH * (1 - TANKLESS_BEST_CASE) },
  { label: 'Heat pump water heater', annualKwh: Math.round(TANK_KWH * (1 - HEAT_PUMP_REDUCTION)) },
].map((example) => ({ ...example, annualCost: example.annualKwh * INSIGHT_RATE }));

const [tank, tankless, heatPump] = WATER_HEATER_COST_EXAMPLES;
const heatPumpSavings = tank!.annualCost - heatPump!.annualCost;
const tanklessSavings = tank!.annualCost - tankless!.annualCost;

const HOUSEHOLDS = [
  { people: '2 people', tankKwh: 2600 },
  { people: '3 people', tankKwh: 4000 },
  { people: '4 people', tankKwh: 5400 },
].map((row) => ({
  ...row,
  tankCost: row.tankKwh * INSIGHT_RATE,
  savings: row.tankKwh * HEAT_PUMP_REDUCTION * INSIGHT_RATE,
}));

export const august2026ElectricTanklessVsStorageVsHeatPumpWaterHeaterCostBenchmark: InsightRecord =
  {
    id: 'tankless-vs-tank-vs-heat-pump-water-heater-cost',
    slug: 'tankless-vs-tank-vs-heat-pump-water-heater-cost',
    title: 'Electric Tank, Tankless, or Heat Pump Water Heater: Which Quote Is Worth It?',
    metaTitle: 'Electric Tankless vs. Tank vs. Heat Pump Water Heater Cost',
    metaDescription:
      'A heat pump water heater can cut electricity use by about 70%, a tankless unit by 12% at best. See the most extra each one is worth paying for.',
    status: 'published',
    costBenchmark: INSIGHT_COST_BENCHMARK,
    publishedAt: '2026-08-27',
    updatedAt: '2026-12-22',
    category: 'appliances',
    canonicalTopic:
      'august-2026-electric-tankless-vs-storage-vs-heat-pump-water-heater-cost-benchmark',
    intentFingerprint: 'electric-tankless-vs-storage-vs-heat-pump-water-heater-cost-benchmark-2026',
    primaryIntent:
      'Decide how much extra to pay for an electric tankless or heat pump water heater over a standard tank.',
    primaryQuery: 'electric tankless vs storage vs heat pump water heater cost',
    secondaryQueries: [
      'heat pump water heater payback',
      'compare electric water heater installation quotes',
      'does an electric tankless water heater save money',
    ],
    geography: 'united-states',
    reportingPeriod: 'September 2026 electricity',
    authorName: 'Jaynesh Shingala',
    updateCadence: 'annual',
    noindex: false,
    summary: `For a home where a standard electric tank uses 4,000 kWh a year, that tank costs about ${usd(tank!.annualCost, 0)} to run. A heat pump water heater would cost about ${usd(heatPump!.annualCost, 0)}, and an electric tankless unit about ${usd(tankless!.annualCost, 0)} at best. The heat pump saves enough to justify a noticeably higher quote. The tankless unit usually has to win on space or endless hot water, because its electricity savings are small.`,
    keyFindings: [
      `Over 10 years at the same rate and usage, the heat pump saves about ${usd(heatPumpSavings * 10, 0)} and the tankless unit about ${usd(tanklessSavings * 10, 0)}.`,
      'Both standard and tankless electric units turn nearly all their electricity into heat. Tankless mainly avoids the heat lost from a tank.',
      'The federal tax credit for these upgrades covered improvements made through December 31, 2025, so do not count on it in a new quote.',
    ],
    sections: [
      {
        heading: 'Running cost side by side',
        paragraphs: [
          'A heat pump water heater pulls heat from the surrounding air and moves it into the tank. ENERGY STAR says certified models use 70% less energy than a standard electric water heater. A Department of Energy guide says an electric tankless unit could save about 12% at best over an electric tank.',
          '| Water heater | Electricity per year | Cost per year |',
          '| :--- | ---: | ---: |',
          ...WATER_HEATER_COST_EXAMPLES.map(
            ({ label, annualKwh, annualCost }) =>
              `| ${label} | ${kwh(annualKwh)} kWh | ${usd(annualCost)} |`,
          ),
          'The yellow EnergyGuide label shows estimated annual kWh for the model you are quoted. Use that figure in place of ours when you have it, and compare models with the same rated usage level.',
        ],
      },
      {
        heading: 'The most extra you should pay',
        paragraphs: [
          'Take the full installed price of each alternative and subtract the installed price of a standard tank. Compare what is left with this table.',
          '| Upgrade | Savings per year | Worth paying extra to recover it in 5 years | In 10 years |',
          '| :--- | ---: | ---: | ---: |',
          `| Electric tankless (best case) | ${usd(tanklessSavings)} | ${usd(tanklessSavings * 5, 0)} | ${usd(tanklessSavings * 10, 0)} |`,
          `| Heat pump | ${usd(heatPumpSavings)} | ${usd(heatPumpSavings * 5, 0)} | ${usd(heatPumpSavings * 10, 0)} |`,
          'If a tankless quote includes a panel or service upgrade, check that cost on its own. One upgrade can be larger than the unit’s lifetime electricity savings.',
        ],
      },
      {
        heading: 'More people means a faster payback',
        paragraphs: [
          'Savings follow hot water use. These rows are rounded from the savings ENERGY STAR publishes for different household sizes, repriced at the September 2026 average rate.',
          '| Household | Standard tank uses | Standard tank costs | Heat pump saves |',
          '| :--- | ---: | ---: | ---: |',
          ...HOUSEHOLDS.map(
            ({ people, tankKwh, tankCost, savings }) =>
              `| ${people} | ${kwh(tankKwh)} kWh | ${usd(tankCost, 0)} a year | ${usd(savings, 0)} a year |`,
          ),
          'If you live alone or travel often, the savings may be too small to recover a large price gap. That is a good reason to look at your own bill before choosing.',
        ],
      },
      {
        heading: 'Questions to ask the installer',
        paragraphs: [
          'For a tankless unit: How many showers can it supply at once with our winter water temperature? How many amps does it need? The Department of Energy guide says most electric tankless units need 50 to 200 amps, which is a large share of many home panels.',
          'For a heat pump unit: Is the room big enough and warm enough? Where will the condensate drain? How loud is it, and is that a problem near a bedroom? These units also cool the room they sit in, which helps in a hot garage and hurts in a heated basement.',
          'For every quote: Are removal, permits, wiring, plumbing changes and any utility rebate listed separately? You need those lines to compare the prices fairly.',
        ],
      },
    ],
    practicalExample: `Suppose the heat pump is quoted at $1,500 more than a standard tank. Divide $1,500 by ${usd(heatPumpSavings)} in yearly savings and the extra cost is recovered in about ${(1500 / heatPumpSavings).toFixed(1)} years. The same $1,500 premium for a tankless unit would take about ${(1500 / tanklessSavings).toFixed(0)} years.`,
    methodologyNotes: `Costs use the EIA U.S. residential average of ${INSIGHT_RATE_CENTS}¢/kWh for September 2026. The 4,000 kWh starting point is our example, close to the use implied by ENERGY STAR’s three-person savings estimate. The comparison holds the rate and hot water use steady and leaves out repairs, financing, and heating or cooling effects on the room.`,
    sources: [
      {
        organization: 'ENERGY STAR',
        title: 'Heat Pump Water Heater Guide',
        topic: '70% lower energy use than a standard electric water heater',
        url: 'https://www.energystar.gov/partner-resources/residential_new/educational_resources/sup_program_guidance/heat_pump_water_heater_guide',
      },
      {
        organization: 'ENERGY STAR',
        title: 'Heat Pump Water Heaters: Benefits and Savings',
        topic: 'Annual savings by household',
        url: 'https://www.energystar.gov/products/heat_pump_water_heaters/benefits-savings',
      },
      {
        organization: 'U.S. Department of Energy',
        title: 'Measure Guideline: Transitioning to a Tankless Water Heater',
        topic: 'Electric tankless savings limit and amperage',
        url: 'https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/measure_guide_tanklesswh.pdf',
      },
      {
        organization: 'Internal Revenue Service',
        title: 'Energy Efficient Home Improvement Credit',
        topic: 'Credit end date',
        url: 'https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit',
      },
      {
        organization: 'U.S. Energy Information Administration',
        title: 'Electric Power Monthly, Table 5.3',
        topic: 'September 2026 U.S. residential electricity price',
        url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_3',
      },
    ],
    relatedRoutes: [
      '/tools/electric-water-heater-cost-calculator',
      '/guides/how-much-does-it-cost-to-run-an-electric-water-heater',
      '/tools/appliance-energy-cost-calculator',
      '/guides/kw-vs-kwh-explained',
      '/electricity-rates',
    ],
  };
