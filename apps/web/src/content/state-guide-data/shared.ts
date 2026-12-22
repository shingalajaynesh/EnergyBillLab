import type { StateSource } from '@/config/published-states';

/** Types, U.S. benchmarks and shared sources for the hand-written state guides. */

export type StateHouseholdUse = {
  /** EIA 2024 average monthly residential consumption, kWh. */
  avgMonthlyKwh: number;
  /** EIA 2024 average monthly residential bill, USD. */
  avgMonthlyBill: number;
  /** EIA 2024 residential customer accounts. */
  customers: number;
};

export type StateHeatingFuel = {
  /** Share of homes by main heating fuel, EIA RECS 2020, whole percent. */
  electricity: number;
  /** Omitted where EIA withheld the estimate as statistically unreliable. */
  naturalGas?: number;
  propane?: number;
  fuelOil?: number;
};

export type StateGuideLink = {
  name: string;
  description: string;
  url: string;
};

export type StateGuide = {
  slug: string;
  reviewedAt: string;
  household: StateHouseholdUse;
  heating: StateHeatingFuel;
  /** One or two sentences on what the usage and heating figures mean for bills. */
  usageNote: string;
  priceSetting: {
    heading: string;
    paragraphs: string[];
  };
  billChecks: string[];
  billHelp: StateGuideLink[];
  protections: string[];
  sources: StateSource[];
};

export const US_HOUSEHOLD_USE_2024: StateHouseholdUse = {
  avgMonthlyKwh: 863,
  avgMonthlyBill: 142.26,
  customers: 143_144_185,
};

export const US_HEATING_FUEL_2020: StateHeatingFuel = {
  electricity: 34,
  naturalGas: 51,
  propane: 4,
  fuelOil: 4,
};

export const EIA_AVERAGE_BILL_SOURCE: StateSource = {
  organization: 'U.S. Energy Information Administration (EIA)',
  title: '2024 Average Monthly Bill – Residential (Table 5A)',
  name: 'EIA 2024 Average Monthly Residential Bill by State (Table 5A)',
  url: 'https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf',
  supportedTopic: 'Average monthly use, price and bill per home in 2024',
};

export const EIA_HEATING_FUEL_SOURCE: StateSource = {
  organization: 'U.S. Energy Information Administration (EIA)',
  title: 'Residential Energy Consumption Survey 2020: Space Heating Fuels by State',
  name: 'EIA Residential Energy Consumption Survey 2020: Main Heating Fuel by State',
  url: 'https://www.eia.gov/consumption/residential/data/2020/state/pdf/State%20Space%20Heating%20Fuels.pdf',
  supportedTopic: 'Share of homes by main heating fuel',
};

export const LIHEAP_DISCONNECT_SOURCE: StateSource = {
  organization: 'LIHEAP Clearinghouse (U.S. Department of Health and Human Services)',
  title: 'Disconnect Policies by State (updated April 2026)',
  name: 'LIHEAP Clearinghouse: State Utility Disconnection Policies (April 2026)',
  url: 'https://liheapch.acf.gov/Disconnect/disconnect.htm',
  supportedTopic: 'Seasonal, weather and medical shutoff protections',
};

/** Date the guides written in the December 2026 pass were checked. */
export const GUIDES_REVIEWED_AT = '2026-12-22';
