import {
  gasPricePerTherm,
  INSIGHT_COST_BENCHMARK,
  INSIGHT_RATE,
  INSIGHT_RATE_CENTS,
  kwh,
  SEPTEMBER_2026_STATE_CENTS,
  usd,
} from '../insight-rates';
import type { InsightRecord } from '../types';

const RADIANT_KWH = 207; // DOE test-cycle limit, smooth electric cooktop
const GAS_THERMS = 17.7; // DOE test-cycle limit, 1,770 kBtu
const RADIANT_EFFICIENCY = 0.775; // midpoint of ENERGY STAR's 75-80%
const INDUCTION_EFFICIENCY = 0.85;
const INDUCTION_KWH = Math.round((RADIANT_KWH * RADIANT_EFFICIENCY) / INDUCTION_EFFICIENCY);

const gasNow = gasPricePerTherm('2026-09');
const gasJanuary = gasPricePerTherm('2026-01');
const inductionCost = INDUCTION_KWH * INSIGHT_RATE;
const radiantCost = RADIANT_KWH * INSIGHT_RATE;
const breakEvenTherm = inductionCost / GAS_THERMS;

export const COOKTOP_COST_EXAMPLES = [
  { label: 'Induction', energy: `${INDUCTION_KWH} kWh`, cost: inductionCost },
  { label: 'Smooth-top electric (radiant)', energy: `${RADIANT_KWH} kWh`, cost: radiantCost },
  { label: 'Gas at the January 2026 price', energy: '17.7 therms', cost: GAS_THERMS * gasJanuary },
  { label: 'Gas at the September 2026 price', energy: '17.7 therms', cost: GAS_THERMS * gasNow },
];

const STATE_ROWS = [
  { name: 'Washington', cents: SEPTEMBER_2026_STATE_CENTS.washington },
  { name: 'Texas', cents: SEPTEMBER_2026_STATE_CENTS.texas },
  { name: 'California', cents: SEPTEMBER_2026_STATE_CENTS.california },
  { name: 'Hawaii', cents: SEPTEMBER_2026_STATE_CENTS.hawaii },
].map((row) => ({
  ...row,
  induction: (INDUCTION_KWH * row.cents) / 100,
  radiant: (RADIANT_KWH * row.cents) / 100,
}));

export const august2026InductionVsElectricVsGasCooktopEnergyCostBenchmark: InsightRecord = {
  id: 'induction-vs-electric-vs-gas-cooktop-cost',
  slug: 'induction-vs-electric-vs-gas-cooktop-cost',
  title: 'Induction vs. Electric vs. Gas Cooktop: Which Costs Less to Run?',
  metaTitle: 'Induction vs Electric vs Gas Cooktop: Cost to Run per Year',
  metaDescription:
    'Cooktops cost roughly $24 to $44 a year in energy, whichever type you choose. See how induction, electric and gas compare, and when a gas fee decides it.',
  status: 'published',
  costBenchmark: INSIGHT_COST_BENCHMARK,
  publishedAt: '2026-08-15',
  updatedAt: '2026-12-22',
  category: 'appliances',
  canonicalTopic: 'august-2026-induction-vs-electric-vs-gas-cooktop-energy-cost-benchmark',
  intentFingerprint: 'august-2026-induction-vs-electric-vs-gas-cooktop-energy-cost-benchmark',
  primaryIntent:
    'Compare the yearly energy cost of induction, radiant electric and gas cooktops, and decide whether energy cost should drive the choice.',
  primaryQuery: 'induction vs electric vs gas cooktop cost to run',
  secondaryQueries: [
    'is induction cheaper than gas',
    'how much does it cost to run a gas stove per year',
    'induction vs electric cooktop electricity use',
  ],
  geography: 'united-states',
  reportingPeriod: 'September 2026 electricity and natural gas',
  authorName: 'Jaynesh Shingala',
  updateCadence: 'annual',
  noindex: false,
  summary: `All three types are cheap to run. For the same amount of cooking, induction costs about ${usd(inductionCost, 0)} a year in electricity, a smooth electric cooktop about ${usd(radiantCost, 0)}, and gas between ${usd(GAS_THERMS * gasJanuary, 0)} and ${usd(GAS_THERMS * gasNow, 0)} depending on the month’s gas price. The differences are small enough that installation cost, how you like to cook, and any fixed gas fee usually matter more.`,
  keyFindings: [
    `Induction saves about ${usd(radiantCost - inductionCost, 0)} a year over a radiant electric cooktop at the U.S. average rate. That will not pay for replacing one that still works.`,
    `Gas is cheaper than induction when it costs less than about ${usd(breakEvenTherm)} a therm. EIA’s residential average was ${usd(gasJanuary)} in January 2026 and ${usd(gasNow)} in September.`,
    'If the cooktop is your last gas appliance, the monthly gas customer charge can cost more than the fuel itself.',
  ],
  sections: [
    {
      heading: 'A year of cooking',
      paragraphs: [
        'We started from the Department of Energy’s test cycle for cooktops, because it describes a year of typical use in the same way for each fuel. Its 2024 rule set a maximum of 207 kWh a year for smooth electric cooktops and 1,770 kBtu, or 17.7 therms, for gas ones. Many models use less.',
        'DOE does not set a separate figure for induction. ENERGY STAR puts induction at about 85% efficient and conventional electric at 75% to 80%, so we scaled the electric figure to match.',
        '| Cooktop | Energy per year | Cost per year |',
        '| :--- | ---: | ---: |',
        ...COOKTOP_COST_EXAMPLES.map(
          ({ label, energy, cost }) => `| ${label} | ${energy} | ${usd(cost)} |`,
        ),
        'If you cook twice as much as average, double the figures. The order stays the same.',
      ],
    },
    {
      heading: 'Why gas appears twice',
      paragraphs: [
        'The price per therm on a summer bill looks high because utilities spread fixed charges over very little gas. In winter the same charges are spread over far more, so the average price drops. Neither month is wrong, but neither is a fair price for a whole year of cooking.',
        'For your own comparison, look for the charge that changes with use. Divide the total of the per-therm lines by the therms on the bill, and leave out the fixed customer charge if you will keep gas for heating anyway.',
      ],
    },
    {
      heading: 'The fee that can settle it',
      paragraphs: [
        'Most gas utilities charge a monthly amount just for having an account. If you also heat with gas, you pay it either way and it should not affect this choice.',
        `If the cooktop is the only thing left on gas, count all of it. A $12 monthly charge is $144 a year, more than four times the ${usd(inductionCost, 0)} of electricity an induction cooktop would use. Your bill shows the real amount, often as a “customer charge” or “basic service charge”.`,
      ],
    },
    {
      heading: 'The same cooktop in four states',
      paragraphs: [
        '| State | Average electric rate | Induction per year | Radiant per year |',
        '| :--- | ---: | ---: | ---: |',
        ...STATE_ROWS.map(
          ({ name, cents, induction, radiant }) =>
            `| ${name} | ${cents.toFixed(2)}¢/kWh | ${usd(induction)} | ${usd(radiant)} |`,
        ),
        'Even at Hawaii’s prices, induction saves less than $10 a year over radiant.',
      ],
    },
    {
      heading: 'What to weigh instead',
      paragraphs: [
        'Installation: moving from gas to electric often needs a 240-volt circuit and a capped gas line. Get that quote before comparing cooktops.',
        'Pans: induction needs cookware a magnet sticks to. Try a fridge magnet on the pans you own.',
        'Kitchen heat: ENERGY STAR says about 32% of a gas burner’s energy reaches the food. Much of the rest warms the room, which you notice in summer. Induction also leaves the glass cooler, because the pan itself makes the heat.',
        'Ventilation: a gas flame releases combustion gases, so use a range hood that vents outdoors if you have one.',
      ],
    },
  ],
  practicalExample: `Replacing a working radiant cooktop with a $1,200 induction model saves about ${usd(radiantCost - inductionCost)} a year at the U.S. average rate. The electricity savings alone would never realistically cover it. If you already need a new cooktop and the two are priced within ${usd((radiantCost - inductionCost) * 10, 0)} or so of each other, ten years of savings covers the gap.`,
  methodologyNotes: `Electricity is the EIA U.S. residential average of ${INSIGHT_RATE_CENTS}¢/kWh for September 2026. Gas prices come from EIA Natural Gas Monthly Table 20, converted at 10.36 therms per thousand cubic feet. DOE’s figures are regulatory maximums on a test cycle, so they describe typical use rather than any one kitchen. The induction figure is our estimate: 207 kWh × 77.5% ÷ 85% = ${kwh(INDUCTION_KWH)} kWh. Ovens are not included. An earlier version assumed far more cooking and gave electric costs nearly three times as high. It was corrected on December 22, 2026.`,
  sources: [
    {
      organization: 'U.S. Department of Energy, Federal Register',
      title:
        'Energy Conservation Standards for Consumer Conventional Cooking Products (February 2024)',
      url: 'https://www.federalregister.gov/documents/2024/02/14/2024-02008/energy-conservation-program-energy-conservation-standards-for-consumer-conventional-cooking-products',
      topic: 'Annual energy use of electric and gas cooktops',
    },
    {
      organization: 'ENERGY STAR',
      title: 'Residential Induction Cooking Tops',
      url: 'https://www.energystar.gov/partner-resources/products_partner_resources/brand-owner/eta-consumers/res-induction-cooking-tops',
      topic: 'Efficiency of induction, electric and gas cooktops',
    },
    {
      organization: 'U.S. Energy Information Administration',
      title: 'Natural Gas Monthly, Table 20',
      url: 'https://www.eia.gov/naturalgas/monthly/',
      topic: 'U.S. residential natural gas prices, January and September 2026',
    },
    {
      organization: 'U.S. Energy Information Administration',
      title: 'Electric Power Monthly, Table 5.6.A',
      url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a',
      topic: 'September 2026 U.S. and state residential electricity prices',
    },
  ],
  relatedRoutes: [
    '/guides/how-much-electricity-does-an-induction-cooktop-use',
    '/guides/how-much-does-it-cost-to-run-an-electric-oven',
    '/tools/appliance-energy-cost-calculator',
    '/tools/natural-gas-bill-calculator',
    '/natural-gas-rates',
  ],
};
