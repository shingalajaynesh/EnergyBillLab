import type { StateGuide } from './state-guide-data/shared';
import { EIA_AVERAGE_BILL_SOURCE, EIA_HEATING_FUEL_SOURCE } from './state-guide-data/shared';
import { MIDWEST_STATE_GUIDES } from './state-guide-data/midwest';
import { NORTHEAST_STATE_GUIDES } from './state-guide-data/northeast';
import { SOUTH_STATE_GUIDES } from './state-guide-data/south';
import { WEST_STATE_GUIDES } from './state-guide-data/west';

export type {
  StateGuide,
  StateGuideLink,
  StateHeatingFuel,
  StateHouseholdUse,
} from './state-guide-data/shared';
export { US_HEATING_FUEL_2020, US_HOUSEHOLD_USE_2024 } from './state-guide-data/shared';

/**
 * Hand-written, sourced local information for state rate pages.
 *
 * Each guide is checked against the official sources it lists. Figures that
 * change (assistance amounts, Price to Compare values, program dates) carry the
 * period they apply to, and `reviewedAt` records when the guide was last checked.
 */

const FIRST_STATE_GUIDES: Record<string, StateGuide> = {
  texas: {
    slug: 'texas',
    reviewedAt: '2026-12-22',
    household: { avgMonthlyKwh: 1_096, avgMonthlyBill: 163.72, customers: 12_547_863 },
    heating: { electricity: 51, naturalGas: 42, propane: 2 },
    usageNote:
      'Air conditioning is the main reason Texas homes use more than average. Because about half of homes also heat with electricity, a hard freeze can push a winter bill close to a summer one.',
    priceSetting: {
      heading: 'Who Sets Your Price in Texas',
      paragraphs: [
        'In most of Texas, including the Dallas–Fort Worth and Houston areas, you choose a retail electricity provider and plan. Your local wires company still delivers the power: Oncor, CenterPoint Energy, AEP Texas or TNMP. Its delivery charges reach you through your provider’s bill whichever plan you pick.',
        'Customers of city-owned utilities and most electric cooperatives cannot choose a provider. Austin Energy and CPS Energy in San Antonio are the largest examples. If that is you, your rate is set by your utility’s board or city council, and the plan advice below does not apply.',
        'The Public Utility Commission of Texas runs the official plan comparison site, Power to Choose.',
      ],
    },
    billChecks: [
      'Read the Electricity Facts Label for any plan. It lists the average price at 500, 1,000 and 2,000 kWh a month. Compare the column closest to your own usage, because a bill credit that applies only in a certain usage range can make a plan look cheaper than it will be for you.',
      'Check whether the rate is fixed or variable, and how long the contract lasts. Note the end date. A provider can move you to a different rate when it ends, so compare plans again before it does.',
      'Look for an early cancellation fee before you switch away from a plan that still has months left.',
    ],
    billHelp: [
      {
        name: 'Your electricity provider',
        description:
          'Ask about deferred payment plans and any assistance programs before a bill is overdue.',
        url: 'https://ftp.puc.texas.gov/public/puct-info/agency/resources/pubs/news/2026/Know-Your-Rights-and-Consumer-Protections-as-the-Texas-Summer-Heats-Up.pdf',
      },
      {
        name: '2-1-1 Texas',
        description: 'Call 2-1-1 for local bill payment programs in your area.',
        url: 'https://www.211texas.org/',
      },
      {
        name: 'PUCT Consumer Protection Division',
        description:
          'If your provider will not resolve a problem, email consumer@puc.texas.gov or call 1-888-782-8477.',
        url: 'https://ftp.puc.texas.gov/public/puct-info/agency/resources/pubs/news/2026/Know-Your-Rights-and-Consumer-Protections-as-the-Texas-Summer-Heats-Up.pdf',
      },
    ],
    protections: [
      'Providers may not disconnect service for non-payment during an extreme weather emergency, including extreme heat. They must also offer a deferred payment plan for bills that come due during one.',
      'Customers who are ill or disabled, and who document that losing service would cause illness or worsen a condition, have extra protection from disconnection.',
    ],
    sources: [
      EIA_AVERAGE_BILL_SOURCE,
      EIA_HEATING_FUEL_SOURCE,
      {
        organization: 'Public Utility Commission of Texas (PUCT)',
        title:
          'Know Your Rights and Consumer Protections as the Texas Summer Heats Up (August 3, 2026)',
        name: 'PUCT: Consumer Protections During Extreme Heat (August 2026)',
        url: 'https://ftp.puc.texas.gov/public/puct-info/agency/resources/pubs/news/2026/Know-Your-Rights-and-Consumer-Protections-as-the-Texas-Summer-Heats-Up.pdf',
        supportedTopic:
          'Extreme weather disconnection rules, deferred payment plans and help lines',
      },
      {
        organization: 'Public Utility Commission of Texas (PUCT)',
        title: 'Power to Choose: Frequently Asked Questions',
        name: 'Power to Choose FAQ (PUCT)',
        url: 'https://www.powertochoose.org/en-us/Content/Resource/FAQ',
        supportedTopic: 'Which areas have retail electric choice',
      },
    ],
  },

  california: {
    slug: 'california',
    reviewedAt: '2026-12-22',
    household: { avgMonthlyKwh: 503, avgMonthlyBill: 160.86, customers: 14_217_180 },
    heating: { electricity: 20, naturalGas: 64, propane: 2 },
    usageNote:
      'California homes use far less electricity than average, partly because most heat with natural gas and much of the coast needs little air conditioning. The high price per kWh is why bills still end up above the national average.',
    priceSetting: {
      heading: 'Who Sets Your Price in California',
      paragraphs: [
        'Most Californians get electricity from Pacific Gas and Electric, Southern California Edison or San Diego Gas & Electric. The California Public Utilities Commission sets their rates.',
        'In many cities and counties, a community choice program buys the electricity while the large utility still delivers it and sends the bill. Your bill shows the program’s generation charge on its own lines.',
        'Public utilities such as the Los Angeles Department of Water and Power and the Sacramento Municipal Utility District set their own rates, so the programs below may work differently there.',
      ],
    },
    billChecks: [
      'Find your rate plan name on the bill. Most customers of the three large utilities are on time-of-use plans, where electricity costs most in the late afternoon and evening, usually 4 to 9 p.m. Running the dishwasher, dryer or EV charger later is the simplest saving.',
      'Look for the fixed monthly charge. The CPUC says the standard charge is $24.15 a month, and CARE customers pay $6 instead.',
      'Watch for the California Climate Credit. From 2026, residential electric customers of PG&E, SCE and SDG&E receive it on August and September bills, when summer bills are highest.',
    ],
    billHelp: [
      {
        name: 'CARE (California Alternate Rates for Energy)',
        description:
          'Income-qualified households get 30% to 35% off the electric bill and 20% off the gas bill. Apply through your utility.',
        url: 'https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/care-fera-program',
      },
      {
        name: 'FERA (Family Electric Rate Assistance)',
        description:
          'Households of three or more with incomes slightly above the CARE limit get 18% off the electric bill.',
        url: 'https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/care-fera-program',
      },
      {
        name: 'LIHEAP',
        description:
          'Federal bill payment help, run in California by the Department of Community Services and Development through local agencies.',
        url: 'https://www.csd.ca.gov/energybills',
      },
    ],
    protections: [
      'CARE and FERA income limits change each year. Check the current table on the CPUC page before deciding you do not qualify.',
    ],
    sources: [
      EIA_AVERAGE_BILL_SOURCE,
      EIA_HEATING_FUEL_SOURCE,
      {
        organization: 'California Public Utilities Commission (CPUC)',
        title: 'CARE/FERA Program',
        name: 'CPUC: CARE and FERA Programs',
        url: 'https://www.cpuc.ca.gov/industries-and-topics/electrical-energy/electric-costs/care-fera-program',
        supportedTopic: 'CARE and FERA discounts and the fixed monthly charge',
      },
      {
        organization: 'California Public Utilities Commission (CPUC)',
        title:
          'CPUC Boosts Energy Bill Relief by Shifting Climate Credits to High-Cost Months (April 30, 2026)',
        name: 'CPUC: Climate Credit Moves to High-Bill Months (April 2026)',
        url: 'https://www.cpuc.ca.gov/news-and-updates/all-news/cpuc-boosts-energy-bill-relief-by-shifting-climate-credits-to-high-cost-months',
        supportedTopic: 'When the California Climate Credit appears on electric bills',
      },
    ],
  },

  florida: {
    slug: 'florida',
    reviewedAt: '2026-12-22',
    household: { avgMonthlyKwh: 1_104, avgMonthlyBill: 156.09, customers: 10_443_373 },
    heating: { electricity: 66, naturalGas: 5 },
    usageNote:
      'Florida homes use about 28% more electricity than the U.S. average, almost all of it for cooling and other electric equipment. Few homes have natural gas, so the electric bill is usually the whole energy bill.',
    priceSetting: {
      heading: 'Who Sets Your Price in Florida',
      paragraphs: [
        'Florida has no retail electric choice. The Florida Public Service Commission sets rates for the four investor-owned utilities: Florida Power & Light, Duke Energy Florida, Tampa Electric and Florida Public Utilities. FPL alone serves more than 5.8 million accounts.',
        'City-owned utilities and rural electric cooperatives set their own price levels. The PSC oversees how their rates are structured but not how much they charge.',
      ],
    },
    billChecks: [
      'Find the fuel charge. The PSC reviews each investor-owned utility’s fuel costs every year, so this line can rise or fall with natural gas prices even when base rates stay the same.',
      'Look for a storm protection charge. Utilities file storm protection plans every three years and recover those costs through a separate yearly charge. After a major hurricane, a storm restoration surcharge can also appear for a period.',
      'Compare kWh with the same month last year. Cooling drives most Florida bills, so a hotter month changes the bill more than any rate change does.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Run by FloridaCommerce through local community action agencies. Call your county’s agency to apply, and expect busy phone lines in peak season.',
        url: 'https://floridajobs.org/community-development/Low-Income-Home-Energy-Assistance-Program',
      },
      {
        name: 'Your utility',
        description:
          'Ask about payment arrangements and budget billing, which spreads summer and winter costs evenly across the year.',
        url: 'https://www.floridapsc.com/',
      },
    ],
    protections: [
      'If you cannot settle a billing dispute with an investor-owned utility, you can file a complaint with the Florida Public Service Commission.',
    ],
    sources: [
      EIA_AVERAGE_BILL_SOURCE,
      EIA_HEATING_FUEL_SOURCE,
      {
        organization: 'Florida Public Service Commission (PSC)',
        title:
          'PSC Approves Storm Protection Plan Agreements for FPL, DEF, TECO, and FPUC (May 20, 2025)',
        name: 'Florida PSC: Storm Protection Plans and Cost Recovery (May 2025)',
        url: 'https://www.floridapsc.com/news-links/12260',
        supportedTopic:
          'Storm protection plans, separate cost recovery and utility customer counts',
      },
      {
        organization: 'Florida Public Service Commission (PSC)',
        title: '2023 Annual Report',
        name: 'Florida PSC 2023 Annual Report',
        url: 'https://floridapsc.com/pscfiles/website-files/PDF/Publications/Reports/General/AnnualReports/2023.pdf',
        supportedTopic: 'PSC authority over municipal and cooperative utilities',
      },
      {
        organization: 'FloridaCommerce',
        title: 'Low-Income Home Energy Assistance Program',
        name: 'FloridaCommerce: LIHEAP',
        url: 'https://floridajobs.org/community-development/Low-Income-Home-Energy-Assistance-Program',
        supportedTopic: 'How to apply for LIHEAP in Florida',
      },
    ],
  },

  ohio: {
    slug: 'ohio',
    reviewedAt: '2026-12-22',
    household: { avgMonthlyKwh: 846, avgMonthlyBill: 135.16, customers: 5_142_108 },
    heating: { electricity: 23, naturalGas: 64, propane: 7 },
    usageNote:
      'Most Ohio homes heat with natural gas, so the electric bill usually peaks with summer air conditioning. Homes with electric heat, about a quarter of the total, can see their highest bills in January instead.',
    priceSetting: {
      heading: 'Who Sets Your Price in Ohio',
      paragraphs: [
        'Your electric bill has two main parts. Delivery comes from your local utility: AEP Ohio, AES Ohio, Duke Energy Ohio, or one of FirstEnergy’s Ohio Edison, The Illuminating Company and Toledo Edison. Generation, the electricity itself, can come from a supplier you choose.',
        'If you have not chosen a supplier or joined a community aggregation program, you pay your utility’s standard offer. Your bill shows it as the “Price to Compare”. For example, Ohio Edison’s residential Price to Compare for October 1 to December 31, 2026, is 11.07¢ per kWh.',
        'The Public Utilities Commission of Ohio lists supplier offers on its Energy Choice Ohio “Apples to Apples” charts.',
      ],
    },
    billChecks: [
      'Compare any supplier offer with your Price to Compare, not with your total cost per kWh. The total includes delivery charges, which you pay whichever supplier you use.',
      'Check the supplier name on your bill. If your city or township runs an aggregation program, you may already be enrolled without having signed up yourself.',
      'Before you sign, find the length of any fixed price, what the rate becomes afterward, and any early termination fee.',
    ],
    billHelp: [
      {
        name: 'PIPP Plus',
        description:
          'Monthly payments based on income. With gas heat you pay 5% of gross household income for electricity and 5% for gas. With electric heat you pay 10% for electricity.',
        url: 'https://jfs.ohio.gov/public-assistance/energy-and-community-assistance/percentage-of-income-payment-plan-pipp',
      },
      {
        name: 'HEAP Winter Crisis Program',
        description:
          'Emergency help from November 1, 2026, to March 31, 2027, for households at or below 175% of the federal poverty guidelines that face disconnection or have already lost service.',
        url: 'https://jfs.ohio.gov/public-assistance/energy-and-community-assistance/heap-winter-crisis-program',
      },
    ],
    protections: [
      'From October 12, 2026, to April 16, 2027, customers of PUCO-regulated utilities can pay $175 once to keep or restore service under the Special Reconnect Order, even if they owe more. There is no income test. If service was already shut off, the reconnection fee charged up front is capped at $36.',
    ],
    sources: [
      EIA_AVERAGE_BILL_SOURCE,
      EIA_HEATING_FUEL_SOURCE,
      {
        organization: 'Public Utilities Commission of Ohio (PUCO)',
        title: 'Energy Choice Ohio: Apples to Apples Comparison Chart (Ohio Edison)',
        name: 'Energy Choice Ohio: Apples to Apples Charts (PUCO)',
        url: 'https://energychoice.ohio.gov/ApplesToApplesCategory.aspx?Category=Electric',
        supportedTopic: 'Supplier offers and the Price to Compare',
      },
      {
        organization: 'Ohio Department of Job and Family Services',
        title: 'Percentage of Income Payment Plan (PIPP)',
        name: 'Ohio JFS: Percentage of Income Payment Plan (PIPP Plus)',
        url: 'https://jfs.ohio.gov/public-assistance/energy-and-community-assistance/percentage-of-income-payment-plan-pipp',
        supportedTopic: 'PIPP Plus payment amounts',
      },
      {
        organization: 'Public Utilities Commission of Ohio (PUCO)',
        title: 'Special Reconnect Order for 2026–2027 Heating Season',
        name: 'PUCO: 2026–2027 Special Reconnect Order',
        url: 'https://puco.ohio.gov/news/special-reconnect-order-issued-2627-winter-season',
        supportedTopic: 'Winter reconnection payment, dates and fee cap',
      },
      {
        organization: 'Office of the Ohio Consumers’ Counsel',
        title: 'Special Reconnect Order (SRO) Fact Sheet',
        name: 'Ohio Consumers’ Counsel: Special Reconnect Order Fact Sheet',
        url: 'https://occ.ohio.gov/factsheet/winter-reconnect-order',
        supportedTopic: 'Reconnection fee limit',
      },
    ],
  },

  pennsylvania: {
    slug: 'pennsylvania',
    reviewedAt: '2026-12-22',
    household: { avgMonthlyKwh: 817, avgMonthlyBill: 145.17, customers: 5_534_580 },
    heating: { electricity: 26, naturalGas: 52, propane: 6, fuelOil: 13 },
    usageNote:
      'About half of Pennsylvania homes heat with natural gas, a quarter with electricity, and 13% with heating oil, a far larger share than the national 4%. Homes with electric heat should expect their highest electric bills in winter.',
    priceSetting: {
      heading: 'Who Sets Your Price in Pennsylvania',
      paragraphs: [
        'Your local utility delivers the power: PECO, PPL Electric, Duquesne Light, one of FirstEnergy’s Met-Ed, Penelec, Penn Power and West Penn Power companies, or a smaller utility. You can buy the electricity itself from a competitive supplier.',
        'If you do not shop, you pay your utility’s “Price to Compare”. Utilities reset it on set dates. On December 1, 2026, PECO’s rose 10.3% to 12.965¢ per kWh and PPL’s rose 10.3% to 14.428¢. The Pennsylvania PUC says generation is often about half or more of a residential bill.',
        'The PUC lists supplier offers by utility on PAPowerSwitch.',
      ],
    },
    billChecks: [
      'Compare supplier offers with the Price to Compare printed on your bill. Delivery charges stay the same whichever supplier you use.',
      'If you already buy from a supplier, find your contract end date. A Price to Compare change does not affect your price until the contract ends, but you should compare offers before it does.',
      'Watch winter kWh, not just the price. The PUC notes that a long cold spell can raise a bill more than a price change.',
    ],
    billHelp: [
      {
        name: 'Customer Assistance Programs (CAPs)',
        description:
          'Every major utility runs income-based payment programs, along with budget billing, hardship funds and weatherization. Call your utility and ask which you qualify for.',
        url: 'https://www.puc.pa.gov/about-the-puc/consumer-education/utility-assistance-programs/',
      },
      {
        name: 'LIHEAP',
        description:
          'Federal heating bill help, applied for through the Pennsylvania Department of Human Services COMPASS website.',
        url: 'https://www.compass.dhs.pa.gov/home/#/',
      },
    ],
    protections: [
      'PUC rules limit winter shutoffs from December 1 to March 31 for qualifying lower-income households. Contact your utility before a bill is overdue so you can be enrolled in the right program.',
    ],
    sources: [
      EIA_AVERAGE_BILL_SOURCE,
      EIA_HEATING_FUEL_SOURCE,
      {
        organization: 'Pennsylvania Public Utility Commission (PUC)',
        title:
          'Consumer Reminder: December 1 Electric Price Changes Take Effect Tomorrow (November 30, 2026)',
        name: 'Pennsylvania PUC: December 1, 2026 Price to Compare Changes',
        url: 'https://www.puc.pa.gov/press-release/2026/consumer-reminder-december-1-electric-price-changes-puc-urges-customers-to-review-bills-and-assistance-options',
        supportedTopic: 'Price to Compare changes, bill components and assistance programs',
      },
      {
        organization: 'Pennsylvania Public Utility Commission (PUC)',
        title: 'Utility Assistance Programs',
        name: 'Pennsylvania PUC: Utility Assistance Programs',
        url: 'https://www.puc.pa.gov/about-the-puc/consumer-education/utility-assistance-programs/',
        supportedTopic: 'Customer assistance programs and winter protections',
      },
      {
        organization: 'Pennsylvania Public Utility Commission (PUC)',
        title: 'PAPowerSwitch',
        name: 'PAPowerSwitch (Pennsylvania PUC)',
        url: 'https://www.papowerswitch.com/',
        supportedTopic: 'Supplier offers by utility',
      },
    ],
  },
};

export const STATE_GUIDES: Record<string, StateGuide> = {
  ...FIRST_STATE_GUIDES,
  ...NORTHEAST_STATE_GUIDES,
  ...SOUTH_STATE_GUIDES,
  ...MIDWEST_STATE_GUIDES,
  ...WEST_STATE_GUIDES,
};

export function getStateGuide(slug: string): StateGuide | null {
  return STATE_GUIDES[slug] ?? null;
}
