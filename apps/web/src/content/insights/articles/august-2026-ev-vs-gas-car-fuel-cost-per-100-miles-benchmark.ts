import {
  INSIGHT_COST_BENCHMARK,
  INSIGHT_RATE,
  INSIGHT_RATE_CENTS,
  SEPTEMBER_2026_STATE_CENTS,
  usd,
} from '../insight-rates';
import type { InsightRecord } from '../types';

const GAS_PRICE = 3.393; // EIA U.S. regular, week of December 14, 2026
const MAY_GAS_PRICE = 4.5; // EIA U.S. regular, week of May 11, 2026
const EV_KWH = 30; // wall energy per 100 miles, as on an EPA label
const PUBLIC_RATE = 0.45;
const MILES_PER_YEAR = 12000;

const gasCost = (mpg: number, price = GAS_PRICE) => (100 / mpg) * price;
const evCost = (rate: number) => EV_KWH * rate;
const breakEvenCents = (mpg: number) => (gasCost(mpg) / EV_KWH) * 100;

const homeCost = evCost(INSIGHT_RATE);
const publicCost = evCost(PUBLIC_RATE);
const mixedRate = INSIGHT_RATE * 0.8 + PUBLIC_RATE * 0.2;

export const EV_CHARGING_COST_EXAMPLES = [
  { label: 'EV, all charging at home', cost: homeCost },
  { label: 'EV, 80% home and 20% public charging', cost: evCost(mixedRate) },
  { label: 'Gas car at 28 MPG', cost: gasCost(28) },
  { label: 'EV, all public charging at 45¢/kWh', cost: publicCost },
];

const MPG_ROWS = [25, 28, 35, 50].map((mpg) => ({
  mpg,
  cost: gasCost(mpg),
  breakEven: breakEvenCents(mpg),
}));

const STATE_ROWS = [
  { name: 'Washington', cents: SEPTEMBER_2026_STATE_CENTS.washington },
  { name: 'Texas', cents: SEPTEMBER_2026_STATE_CENTS.texas },
  { name: 'California', cents: SEPTEMBER_2026_STATE_CENTS.california },
  { name: 'Hawaii', cents: SEPTEMBER_2026_STATE_CENTS.hawaii },
].map((row) => ({ ...row, cost: evCost(row.cents / 100) }));

export const august2026EvVsGasCarFuelCostPer100MilesBenchmark: InsightRecord = {
  id: 'ev-vs-gas-car-cost-per-100-miles',
  slug: 'ev-vs-gas-car-cost-per-100-miles',
  title: 'EV vs. Gas Car Cost per 100 Miles: The Charging Price That Breaks Even',
  metaTitle: 'EV vs. Gasoline Cost per 100 Miles and Break-Even Rate',
  metaDescription:
    'Compare 100 miles in an EV and a gas car at late-2026 prices, by MPG and by state, and find the charging price at which the EV stops being cheaper.',
  status: 'published',
  costBenchmark: INSIGHT_COST_BENCHMARK,
  publishedAt: '2026-08-26',
  updatedAt: '2026-12-22',
  category: 'home-energy-costs',
  canonicalTopic: 'august-2026-ev-vs-gas-car-fuel-cost-per-100-miles-benchmark',
  intentFingerprint: 'ev-vs-gas-car-fuel-cost-per-100-miles-egallon-benchmark-2026',
  primaryIntent:
    'Compare fuel costs per 100 miles and find the charging price at which an EV and a gas car cost the same to fuel.',
  primaryQuery: 'ev vs gas car fuel cost per 100 miles',
  secondaryQueries: ['ev charging break-even price per kwh', 'home vs public charging gas cost'],
  geography: 'united-states',
  reportingPeriod: 'September 2026 electricity; December 14, 2026 gasoline',
  authorName: 'Jaynesh Shingala',
  updateCadence: 'annual',
  noindex: false,
  summary: `Driving 100 miles costs about ${usd(homeCost)} in an EV charged at home and ${usd(gasCost(28))} in a 28 MPG gas car, using recent U.S. average prices. The two cost the same when charging reaches about ${breakEvenCents(28).toFixed(1)}¢/kWh. The average home rate is below that in every state except Hawaii, but some public fast chargers cost more.`,
  keyFindings: [
    `Charging only at 45¢/kWh public stations costs ${usd(publicCost)} per 100 miles, which is more than the 28 MPG gas car.`,
    `A 50 MPG hybrid lowers the break-even price to ${breakEvenCents(50).toFixed(1)}¢/kWh. Home rates in California, Hawaii and much of New England are higher than that, so check your local gas price before assuming the EV wins.`,
    `Gas prices move this comparison quickly. The same 28 MPG car cost ${usd(gasCost(28, MAY_GAS_PRICE))} per 100 miles in mid-May 2026, when regular averaged $4.50 a gallon.`,
  ],
  sections: [
    {
      heading: 'The same 100 miles, four ways',
      paragraphs: [
        'For the gas car, divide 100 by the MPG and multiply by the pump price. For the EV, multiply the kWh per 100 miles on its EPA label by your charging price. We use 30 kWh per 100 miles, a round figure for the example.',
        '| How you fuel | Cost per 100 miles |',
        '| :--- | ---: |',
        ...EV_CHARGING_COST_EXAMPLES.map(({ label, cost }) => `| ${label} | ${usd(cost)} |`),
        'The EPA label already includes the electricity lost while charging. If you use the efficiency shown on the dashboard instead, add roughly 10% for charging losses, because the dashboard normally counts only energy leaving the battery.',
      ],
    },
    {
      heading: 'Your gas car’s MPG sets the bar',
      paragraphs: [
        'A thirsty car is easy for an EV to beat. An efficient hybrid is not. The last column is the highest charging price at which the EV still ties.',
        '| Gas car | Cost per 100 miles | Break-even charging price |',
        '| :--- | ---: | ---: |',
        ...MPG_ROWS.map(
          ({ mpg, cost, breakEven }) =>
            `| ${mpg} MPG | ${usd(cost)} | ${breakEven.toFixed(1)}¢/kWh |`,
        ),
        'To work out your own number, divide your gas cost per 100 miles by the EV’s kWh per 100 miles.',
      ],
    },
    {
      heading: 'Home charging costs more in some states',
      paragraphs: [
        'These rows use EIA’s September 2026 average residential price for each state and the same 30 kWh EV.',
        '| State | Average home rate | EV cost per 100 miles |',
        '| :--- | ---: | ---: |',
        ...STATE_ROWS.map(
          ({ name, cents, cost }) => `| ${name} | ${cents.toFixed(2)}¢/kWh | ${usd(cost)} |`,
        ),
        'Do not compare these with the national gas figures above. Gas prices differ by state too, and California and Hawaii usually pay more than average, so use your local pump price. Many utilities also offer cheaper overnight rates for EV owners, and an average like this hides them.',
      ],
    },
    {
      heading: 'If you charge in more than one place',
      paragraphs: [
        'Weight each price by the kWh you bought there, not by the number of stops. Charger receipts list the kWh. Session, idle and parking fees belong in the total as well, since they can add several dollars to a short stop.',
        'If you cannot charge at home, use the public price for the whole comparison. This is where some new owners are surprised by their fuel costs.',
      ],
    },
  ],
  practicalExample: `At ${MILES_PER_YEAR.toLocaleString('en-US')} miles a year, home charging costs about ${usd(homeCost * 120, 0)} and the 28 MPG gas car about ${usd(gasCost(28) * 120, 0)}, a gap of ${usd((gasCost(28) - homeCost) * 120, 0)}. With 80% of the electricity bought at home and 20% at a 45¢ public charger, the blended price is ${(mixedRate * 100).toFixed(1)}¢/kWh and the EV costs about ${usd(evCost(mixedRate) * 120, 0)}.`,
  methodologyNotes: `Electricity is the EIA U.S. residential average of ${INSIGHT_RATE_CENTS}¢/kWh for September 2026. Gasoline is EIA’s U.S. average for regular, $3.393 a gallon in the week of December 14, 2026. The two come from different months because EIA publishes electricity prices later. The 45¢ public price is an example. Cold weather, speed and vehicle size change EV use. Purchase price, insurance, maintenance and charger installation are not included.`,
  sources: [
    {
      organization: 'U.S. Energy Information Administration',
      title: 'Weekly U.S. regular gasoline prices',
      url: 'https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=EMM_EPMR_PTE_NUS_DPG&f=W',
      topic: 'Regular gasoline, weeks of May 11 and December 14, 2026',
    },
    {
      organization: 'U.S. Energy Information Administration',
      title: 'Electric Power Monthly, Table 5.6.A',
      url: 'https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a',
      topic: 'September 2026 U.S. and state residential electricity prices',
    },
    {
      organization: 'U.S. Environmental Protection Agency',
      title: 'Fuel Economy and EV Range Testing',
      url: 'https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing',
      topic: 'Charging losses in EV label figures',
    },
  ],
  relatedRoutes: [
    '/tools/ev-home-charging-cost-calculator',
    '/guides/how-much-does-it-cost-to-charge-an-ev-at-home',
    '/guides/what-is-a-time-of-use-electricity-rate',
    '/electricity-rates',
    '/electricity-rates/california',
  ],
};
