export type StateSource = {
  organization: string;
  title: string;
  url: string;
  supportedTopic: string;
  name?: string;
};

export type PublishedStateConfig = {
  code: string;
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  marketType:
    | 'Regulated Utility Market'
    | 'Retail Choice / Deregulated Market'
    | 'Retail supplier choice with regulated distribution'
    | 'Public power-only utility structure'
    | 'Mixed municipal, cooperative, and investor-owned structure'
    | 'Hybrid Market';
  isPublished: boolean;
  keyFactors: Array<{
    title: string;
    description: string;
  }>;
  sources: StateSource[];
  relatedStateSlugs: string[];
};

export type FirstTenStateConfig = PublishedStateConfig;

export const PUBLISHED_STATES: Record<string, PublishedStateConfig> = {
  california: {
    code: 'CA',
    slug: 'california',
    name: 'California',
    metaTitle: 'California Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'California electricity rates by month from EIA, what the average home uses and pays, how time-of-use plans work, and the CARE, FERA and Climate Credit programs.',
    overview:
      'California has the highest residential electricity prices in the contiguous United States, but its homes use less electricity than almost any other state. Wildfire prevention, grid upgrades and clean-energy targets push the price per kWh up, while mild coastal weather and widespread natural gas heating keep use down.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Renewable Mandates & Grid Transition',
        description:
          'California clean energy legislation accelerates solar and utility-scale battery storage investments that influence baseline residential delivery rates.',
      },
      {
        title: 'Tiered & Time-of-Use Rate Structures',
        description:
          'Most residential customers of PG&E, SCE and SDG&E are on time-of-use plans by default, where electricity costs most in the late afternoon and evening, usually 4 p.m. to 9 p.m.',
      },
      {
        title: 'Wildfire Mitigation & Reliability Surcharges',
        description:
          'Public Utilities Commission (CPUC) approved capital expenditures for undergrounding power lines and vegetation management contribute to non-fuel fixed delivery costs.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly residential electricity sales and retail revenue',
      },
      {
        organization: 'California Public Utilities Commission (CPUC)',
        title: 'California Electric Utility Regulation & Rate Cases',
        name: 'California Public Utilities Commission (CPUC)',
        url: 'https://www.cpuc.ca.gov/',
        supportedTopic: 'Utility rate structure and wildfire mitigation surcharges',
      },
    ],
    relatedStateSlugs: ['texas', 'washington', 'arizona', 'oregon'],
  },
  texas: {
    code: 'TX',
    slug: 'texas',
    name: 'Texas',
    metaTitle: 'Texas Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Texas electricity rates by month from EIA, what the average home uses and pays, how to read an Electricity Facts Label, and disconnection protections.',
    overview:
      'Most Texans choose their own electricity provider, so two neighbors can pay very different prices. The state average reflects natural gas prices, fast-growing wind and solar output, and heavy summer air conditioning use, which makes Texas homes some of the largest electricity users in the country.',
    marketType: 'Retail Choice / Deregulated Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'ERCOT Grid & Market Structure',
        description:
          'The Electric Reliability Council of Texas (ERCOT) manages the grid for 90% of Texas residents. High summer temperatures drive peak demand, influencing wholesale generation costs.',
      },
      {
        title: 'Retail Choice & Transmission Charges',
        description:
          'In deregulated areas, households select Retail Electric Providers (REPs) for energy supply while regulated Transmission and Distribution Utilities (TDUs like CenterPoint and Oncor) assess fixed delivery fees.',
      },
      {
        title: 'Natural Gas & Renewable Supply Mix',
        description:
          'Natural gas generation sets marginal energy prices, though Texas leads the nation in total wind energy production and utility-scale solar buildouts.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly residential rate metrics',
      },
      {
        organization: 'Public Utility Commission of Texas (PUCT)',
        title: 'Texas Retail Electric Provider Oversight & Power to Choose',
        name: 'Public Utility Commission of Texas (PUCT)',
        url: 'https://www.puc.texas.gov/',
        supportedTopic: 'Retail market restructuring and TDU delivery charges',
      },
    ],
    relatedStateSlugs: ['california', 'florida', 'illinois', 'louisiana'],
  },
  florida: {
    code: 'FL',
    slug: 'florida',
    name: 'Florida',
    metaTitle: 'Florida Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Florida electricity rates by month from EIA, what the average home uses and pays, the fuel and storm charges on your bill, and where to get LIHEAP help.',
    overview:
      'Florida homes use well above the national average amount of electricity, mostly for air conditioning, and few have natural gas. The Florida Public Service Commission sets rates for the large utilities, and two bill lines, the fuel charge and storm charges, explain many of the changes customers see.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Year-Round Air Conditioning Demand',
        description:
          'Florida households average higher total annual electricity consumption than the national average due to prolonged summer cooling and high humidity levels.',
      },
      {
        title: 'Natural Gas Fuel Dependence',
        description:
          'A major share of Florida net electricity generation comes from natural gas plants, making monthly utility fuel clause adjustments sensitive to natural gas commodity spot prices.',
      },
      {
        title: 'Storm Hardening & Undergrounding',
        description:
          'Major investor-owned utilities (FPL, Duke Energy Florida, Tampa Electric) pass approved hurricane resilience and undergrounding costs to residential retail tariffs.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential revenue and kWh sales',
      },
      {
        organization: 'Florida Public Service Commission (PSC)',
        title: 'Florida Electric Utility Rate Filings & Fuel Adjustments',
        name: 'Florida Public Service Commission (PSC)',
        url: 'https://www.floridapsc.com/',
        supportedTopic: 'Utility fuel adjustment clauses and storm hardening riders',
      },
    ],
    relatedStateSlugs: ['georgia', 'texas', 'north-carolina', 'alabama'],
  },
  'new-york': {
    code: 'NY',
    slug: 'new-york',
    name: 'New York',
    metaTitle: 'New York Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'New York electricity rates by month from EIA, what the average home uses and pays, NYC vs upstate costs, ESCO offers, and bill help.',
    overview:
      'New York homes use less electricity than almost any other state, but delivery charges keep the price per kWh high, especially in New York City and on Long Island. Households can buy supply from an ESCO or from their utility, which still delivers the power.',
    marketType: 'Retail Choice / Deregulated Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Upstate vs. Downstate Congestion',
        description:
          'Limited transmission line capacity between abundant Upstate hydro/nuclear capacity and high Downstate load centers creates regional price separation within the NYISO market.',
      },
      {
        title: 'Clean Energy Mandates',
        description:
          'New York state climate policy targets ambitious renewable electricity goals, funding offshore wind, solar, and grid upgrades.',
      },
      {
        title: 'Regulated Delivery vs. Energy Supply',
        description:
          'Consumers can choose Energy Services Companies (ESCOs) for supply while local utilities (Con Edison, National Grid, NYSEG) maintain monopoly delivery networks.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'New York Public Service Commission (NYPSC)',
        title: 'New York Utility Tariffs & Clean Energy Mandates',
        name: 'New York Public Service Commission (NYPSC)',
        url: 'https://www.dps.ny.gov/',
        supportedTopic: 'Regional transmission congestion and clean energy rules',
      },
    ],
    relatedStateSlugs: ['pennsylvania', 'massachusetts', 'new-jersey', 'connecticut'],
  },
  pennsylvania: {
    code: 'PA',
    slug: 'pennsylvania',
    name: 'Pennsylvania',
    metaTitle: 'Pennsylvania Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Pennsylvania electricity rates by month from EIA, what the average home uses and pays, the December 2026 Price to Compare changes, and bill help.',
    overview:
      'Pennsylvania households can buy electricity from a competitive supplier or stay on their utility’s default service, priced at the Price to Compare. Generation is often about half of a home’s bill, so those default price changes, like the ones on December 1, 2026, matter even to people who never shop.',
    marketType: 'Retail Choice / Deregulated Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'PJM Grid & Energy Production',
        description:
          'Pennsylvania ranks among the top states for net electricity generation, drawing from natural gas, nuclear power, and coal.',
      },
      {
        title: 'PAPUC "Price to Compare" Benchmark',
        description:
          'Utilities such as PECO, PPL, Duquesne Light and Met-Ed reset their default supply price on set dates. It is the number to compare supplier offers against.',
      },
      {
        title: 'Dual Heating Demand',
        description:
          'Pennsylvania households experience substantial winter space heating loads alongside summer cooling, influencing seasonal electricity usage spikes.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide electricity pricing statistics',
      },
      {
        organization: 'Pennsylvania Public Utility Commission (PAPUC)',
        title: 'Pennsylvania Electric Choice & Price to Compare',
        name: 'Pennsylvania Public Utility Commission (PAPUC)',
        url: 'https://www.puc.pa.gov/',
        supportedTopic: 'Default supply Price to Compare and PJM generation context',
      },
    ],
    relatedStateSlugs: ['ohio', 'new-york', 'illinois', 'maryland'],
  },
  illinois: {
    code: 'IL',
    slug: 'illinois',
    name: 'Illinois',
    metaTitle: 'Illinois Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Illinois electricity rates by month from EIA, what the average home uses and pays, the Price to Compare, aggregation, and bill help.',
    overview:
      'Most Illinois homes heat with natural gas, so electric bills peak in summer. ComEd and Ameren deliver the power, and households can buy supply from a retail supplier, a town aggregation program or the utility.',
    marketType: 'Retail Choice / Deregulated Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Nuclear Power Generation Capacity',
        description:
          'Illinois generates substantial nuclear power, providing over half of the state’s electricity and stabilizing wholesale carbon-free energy supply.',
      },
      {
        title: 'Climate and Equitable Jobs Act (CEJA)',
        description:
          'Enacted in 2021, CEJA sets clean energy targets by supporting renewable development and funding nuclear plant preservation.',
      },
      {
        title: 'Regional RTO Price Variance',
        description:
          'Wholesale electricity prices differ between the ComEd zone in PJM and the Ameren zone in MISO based on regional transmission capacity and capacity auction clears.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly residential rate statistics',
      },
      {
        organization: 'Illinois Commerce Commission (ICC)',
        title: 'Illinois Utility Rate Structure & CEJA Oversight',
        name: 'Illinois Commerce Commission (ICC)',
        url: 'https://www.icc.illinois.gov/',
        supportedTopic: 'Nuclear baseload regulation and CEJA clean energy rules',
      },
    ],
    relatedStateSlugs: ['ohio', 'michigan', 'pennsylvania', 'indiana'],
  },
  ohio: {
    code: 'OH',
    slug: 'ohio',
    name: 'Ohio',
    metaTitle: 'Ohio Residential Electricity Rates: Latest EIA Data',
    metaDescription:
      'Ohio electricity rates by month from EIA, what the average home uses and pays, how to use your Price to Compare, and PIPP Plus and winter reconnect help.',
    overview:
      'Ohio households can buy electricity from a supplier they choose, through a community aggregation program, or from their utility’s standard offer. Delivery charges stay with the local utility either way, so the Price to Compare on your bill is the number to shop against.',
    marketType: 'Retail Choice / Deregulated Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'PUCO Standard Service Auctions',
        description:
          'Local distribution companies (AEP Ohio, Duke Energy Ohio, FirstEnergy utilities, AES Ohio) procure default supply via competitive auctions supervised by PUCO.',
      },
      {
        title: 'Natural Gas & Coal Generation Shift',
        description:
          'Ohio’s generation portfolio has transitioned from coal to natural gas combined-cycle power plants, linking baseline energy rates to natural gas markets.',
      },
      {
        title: 'Municipal Aggregation Programs',
        description:
          'Many Ohio cities and townships organize opt-out municipal aggregation programs, negotiating bulk electricity supply contracts for local residents.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail electricity data',
      },
      {
        organization: 'Public Utilities Commission of Ohio (PUCO)',
        title: 'Ohio Standard Service Offer (SSO) & CRES Rules',
        name: 'Public Utilities Commission of Ohio (PUCO)',
        url: 'https://puco.ohio.gov/',
        supportedTopic: 'SSO auction oversight and municipal aggregation rules',
      },
    ],
    relatedStateSlugs: ['pennsylvania', 'illinois', 'michigan', 'kentucky'],
  },
  georgia: {
    code: 'GA',
    slug: 'georgia',
    name: 'Georgia',
    metaTitle: 'Georgia Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Georgia electricity rates by month from EIA, what the average home uses and pays, Georgia Power and EMC rates, and shutoff rules.',
    overview:
      "Georgia homes use about a quarter more electricity than average, mostly for summer cooling. Georgia Power's base rates are frozen through at least 2028, while EMCs and city utilities set their own prices.",
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Plant Vogtle Nuclear Expansion',
        description:
          'The completion of new nuclear reactors at Plant Vogtle expands zero-emission baseload capacity while rate adjustments reflect long-term capital construction recovery.',
      },
      {
        title: 'High Summer Cooling Intensity',
        description:
          'Hot, humid summer weather drives heavy central air conditioning usage, resulting in peak seasonal electricity consumption across Georgia households.',
      },
      {
        title: 'Georgia PSC Rate Regulation',
        description:
          'The elected Georgia Public Service Commission determines base rate returns, environmental compliance riders, and fuel cost adjustments for investor-owned utilities.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales metrics',
      },
      {
        organization: 'Georgia Public Service Commission (PSC)',
        title: 'Georgia Utility Base Rate Orders & Plant Vogtle Filings',
        name: 'Georgia Public Service Commission (PSC)',
        url: 'https://psc.ga.gov/',
        supportedTopic: 'Plant Vogtle nuclear expansion recovery and summer cooling tariffs',
      },
    ],
    relatedStateSlugs: ['florida', 'north-carolina', 'alabama', 'south-carolina'],
  },
  'north-carolina': {
    code: 'NC',
    slug: 'north-carolina',
    name: 'North Carolina',
    metaTitle: 'North Carolina Residential Electricity Rates: Latest EIA Data',
    metaDescription:
      'North Carolina electricity rates by month from EIA, what the average home uses and pays, Duke Energy rates, heat pump bills, and bill help.',
    overview:
      'About six in ten North Carolina homes heat with electricity, so many households see bill peaks in both summer and winter. Duke Energy serves most homes under rates set by the North Carolina Utilities Commission.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Duke Energy System Integration',
        description:
          'Duke Energy serves the majority of North Carolina households under multi-year rate plans approved by the North Carolina Utilities Commission (NCUC).',
      },
      {
        title: 'Utility Solar Leadership',
        description:
          'North Carolina ranks among national leaders in utility-scale solar capacity, which complements nuclear power and natural gas in the state generation mix.',
      },
      {
        title: 'Electric Heat Pump Adoption',
        description:
          'High adoption rates of electric heat pumps for winter space heating create moderate dual seasonal usage peaks in both winter and summer.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential rate data',
      },
      {
        organization: 'North Carolina Utilities Commission (NCUC)',
        title: 'North Carolina Multi-Year Rate Plans & Carbon Plan',
        name: 'North Carolina Utilities Commission (NCUC)',
        url: 'https://www.ncuc.gov/',
        supportedTopic: 'Duke Energy regulated tariffs and utility solar growth',
      },
    ],
    relatedStateSlugs: ['georgia', 'virginia', 'south-carolina', 'florida'],
  },
  michigan: {
    code: 'MI',
    slug: 'michigan',
    name: 'Michigan',
    metaTitle: 'Michigan Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Michigan electricity rates by month from EIA, what the average home uses and pays, DTE and Consumers time-of-use rates, and bill help.',
    overview:
      'Only one in ten Michigan homes heats with electricity, so summer cooling drives the highest electric bills. DTE Energy and Consumers Energy serve most homes, and many homes are now on time-of-use rates.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'MPSC Clean Energy Plan Mandates',
        description:
          'Michigan clean energy legislation targets progressive clean energy goals, accelerating solar, wind, and storage grid investments.',
      },
      {
        title: 'Grid Reliability & Vegetation Management',
        description:
          'Frequent severe winter ice storms and high tree canopy coverage require elevated tree-trimming and line hardening expenditures funded via retail rates.',
      },
      {
        title: 'Limited Statutory Electric Choice Cap',
        description:
          'Michigan maintains a strict statutory cap on retail electric choice, meaning the vast majority of residential homes receive full bundled utility service.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly residential electricity metrics',
      },
      {
        organization: 'Michigan Public Service Commission (MPSC)',
        title: 'Michigan Clean Energy Plan Orders & Reliability Surcharges',
        name: 'Michigan Public Service Commission (MPSC)',
        url: 'https://www.michigan.gov/mpsc',
        supportedTopic: 'MPSC clean energy mandates and statutory choice cap',
      },
    ],
    relatedStateSlugs: ['illinois', 'ohio', 'wisconsin', 'pennsylvania'],
  },
  arizona: {
    code: 'AZ',
    slug: 'arizona',
    name: 'Arizona',
    metaTitle: 'Arizona Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Arizona electricity rates by month from EIA, what the average home uses and pays, APS, TEP and SRP plans, and summer shutoff rules.',
    overview:
      'Arizona homes use about a quarter more electricity than average, almost all for air conditioning. APS and TEP are regulated by the Arizona Corporation Commission, while SRP sets its own rates through an elected board.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Extreme Summer Air Conditioning Load',
        description:
          'Summer temperatures exceeding 110°F drive continuous AC compressor operation, creating dramatic summer usage spikes across Arizona households.',
      },
      {
        title: 'Time-of-Use and Demand Plans',
        description:
          'APS, TEP and SRP offer plans where weekday late-afternoon and evening use costs much more in summer. Check your plan’s on-peak hours on your bill or the utility’s rate page.',
      },
      {
        title: 'Solar & Palo Verde Nuclear Generation',
        description:
          'Arizona generates substantial carbon-free power from rooftop/utility solar and the Palo Verde Nuclear Generating Station, one of the largest nuclear plants in the country.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail electricity data',
      },
      {
        organization: 'Arizona Corporation Commission (ACC)',
        title: 'Arizona TOU Tariff Rates & Palo Verde Nuclear Oversight',
        name: 'Arizona Corporation Commission (ACC)',
        url: 'https://www.azcc.gov/',
        supportedTopic: 'Time-of-use pricing and Palo Verde nuclear generation context',
      },
    ],
    relatedStateSlugs: ['california', 'texas', 'nevada', 'utah'],
  },
  virginia: {
    code: 'VA',
    slug: 'virginia',
    name: 'Virginia',
    metaTitle: 'Virginia Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Virginia electricity rates by month from EIA, what the average home uses and pays, Dominion rider charges, and shutoff rules.',
    overview:
      'Half of Virginia homes heat with electricity and summers are long and humid, so use runs about 20% above average. Dominion Energy Virginia and Appalachian Power serve most homes under rates set by the State Corporation Commission.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Data Center Demand Impact',
        description:
          'Northern Virginia hosts a major concentration of data centers, driving significant overall grid transmission investment and regional capacity load.',
      },
      {
        title: 'Virginia Clean Economy Act (VCEA)',
        description:
          'Enacted in 2020, VCEA mandates carbon-free electricity goals for Dominion Virginia, accelerating offshore wind and solar buildouts.',
      },
      {
        title: 'Dual Seasonal HVAC Peaks',
        description:
          'High heat pump penetration creates winter heating peaks alongside summer AC demand, influencing year-round residential consumption.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly residential electricity metrics',
      },
      {
        organization: 'Virginia State Corporation Commission (SCC)',
        title: 'Virginia Rate Filings & VCEA Decarbonization Rules',
        name: 'Virginia State Corporation Commission (SCC)',
        url: 'https://scc.virginia.gov/',
        supportedTopic: 'Data center load impact and VCEA decarbonization goals',
      },
    ],
    relatedStateSlugs: ['north-carolina', 'maryland', 'pennsylvania', 'georgia'],
  },
  washington: {
    code: 'WA',
    slug: 'washington',
    name: 'Washington',
    metaTitle: 'Washington Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Washington electricity rates by month from EIA, what the average home uses and pays, public utility rates, and winter heat bills.',
    overview:
      'More than half of Washington homes heat with electricity, so bills peak in winter. Hydropower keeps the price per kWh among the lowest in the country, and many homes are served by public utilities that set their own rates.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Hydroelectric Power Advantage',
        description:
          'Hydroelectric dams provide the majority of Washington’s electricity generation, supplying low-cost, zero-carbon power via the Bonneville Power Administration (BPA).',
      },
      {
        title: 'Clean Energy Transformation Act (CETA)',
        description:
          'CETA requires Washington utilities to transition to clean electricity, phasing out coal-fired power imports.',
      },
      {
        title: 'Winter Space & Water Heating',
        description:
          'Because electricity rates are relatively low, electric heat pumps and resistance water heaters are widely used, creating peak winter demand.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'Washington Utilities and Transportation Commission (UTC)',
        title: 'Washington Utility Regulation & CETA Compliance',
        name: 'Washington Utilities and Transportation Commission (UTC)',
        url: 'https://www.utc.wa.gov/',
        supportedTopic: 'Hydroelectric supply advantage and CETA clean mandate',
      },
    ],
    relatedStateSlugs: ['california', 'oregon', 'idaho', 'montana'],
  },
  'new-jersey': {
    code: 'NJ',
    slug: 'new-jersey',
    name: 'New Jersey',
    metaTitle: 'New Jersey Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'New Jersey electricity rates by month from EIA, what the average home uses and pays, BGS supply prices, the USF credit, and winter rules.',
    overview:
      'New Jersey homes use less electricity than average but pay a higher price per kWh. Utilities deliver the power, and households can buy supply from a third-party supplier or take the default Basic Generation Service price.',
    marketType: 'Retail Choice / Deregulated Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Basic Generation Service (BGS) Auctions',
        description:
          'New Jersey BPU supervises annual competitive BGS auctions that determine default supply rates for households that do not choose a third-party supplier.',
      },
      {
        title: 'Energy Master Plan & Clean Energy Goals',
        description:
          'State policy targets progressive clean energy goals, funding offshore wind procurement, community solar projects, and nuclear ZEC preservation.',
      },
      {
        title: 'Dense Transmission & Population Center',
        description:
          'High population density and regional PJM congestion charges contribute to higher baseline transmission and distribution delivery rates.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential rate statistics',
      },
      {
        organization: 'New Jersey Board of Public Utilities (NJBPU)',
        title: 'New Jersey BGS Auction Oversight & Energy Master Plan',
        name: 'New Jersey Board of Public Utilities (NJBPU)',
        url: 'https://www.nj.gov/bpu/',
        supportedTopic: 'BGS basic generation service auctions and offshore wind goals',
      },
    ],
    relatedStateSlugs: ['new-york', 'pennsylvania', 'maryland', 'massachusetts'],
  },
  massachusetts: {
    code: 'MA',
    slug: 'massachusetts',
    name: 'Massachusetts',
    metaTitle: 'Massachusetts Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Massachusetts electricity rates by month from EIA, what the average home uses and pays, basic service prices, aggregation, and bill help.',
    overview:
      "Massachusetts has some of the highest electricity prices in the country. Homes use less than average, and households can buy supply from their utility's basic service, a town aggregation program or a competitive supplier.",
    marketType: 'Retail Choice / Deregulated Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'ISO New England Winter Pipeline Bottlenecks',
        description:
          'Winter natural gas pipeline constraints in New England force dual-fuel generators onto pricier LNG imports or oil, driving seasonal supply rate spikes.',
      },
      {
        title: 'Municipal Aggregation Programs',
        description:
          'Many Massachusetts cities and towns operate opt-out municipal aggregation programs, contracting bulk green supply for residents.',
      },
      {
        title: 'Decarbonization Roadmap',
        description:
          'State policy targets deep greenhouse gas emission reductions, accelerating heat pump adoption and offshore wind transmission investments.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail sales metrics',
      },
      {
        organization: 'Massachusetts Department of Public Utilities (DPU)',
        title: 'Massachusetts Basic Service & Municipal Aggregation Filings',
        name: 'Massachusetts Department of Public Utilities (DPU)',
        url: 'https://www.mass.gov/orgs/department-of-public-utilities',
        supportedTopic: 'ISO New England winter supply spikes and municipal aggregation',
      },
    ],
    relatedStateSlugs: ['new-york', 'new-jersey', 'connecticut', 'rhode-island'],
  },
  tennessee: {
    code: 'TN',
    slug: 'tennessee',
    name: 'Tennessee',
    metaTitle: 'Tennessee Residential Electricity Rates & Monthly Cost',
    metaDescription:
      "Tennessee electricity rates by month from EIA, what the average home uses and pays, TVA's fuel cost adjustment, and local power companies.",
    overview:
      'Tennessee homes use about a third more electricity than average, and six in ten heat with electricity. Power comes from the Tennessee Valley Authority and is sold by local power companies that set their own retail rates.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Tennessee Valley Authority (TVA) Federal Power',
        description:
          'TVA generates wholesale power from a balanced portfolio of nuclear plants, hydroelectric dams, natural gas, and solar, supplying local distributors.',
      },
      {
        title: 'Low Wholesale Base Rates',
        description:
          'Public power regulation helps keep Tennessee residential electricity rates below national averages, supporting regional industrial and residential growth.',
      },
      {
        title: 'High Winter Heat Pump & Space Heating Demand',
        description:
          'Widespread adoption of electric resistance and heat pump space heating creates strong winter morning usage peaks during cold snaps.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential rate statistics',
      },
      {
        organization: 'Tennessee Valley Authority (TVA)',
        title: 'TVA Wholesale Power Tariffs & Generation Portfolio',
        name: 'Tennessee Valley Authority (TVA)',
        url: 'https://www.tva.com/',
        supportedTopic: 'Federal public power model and wholesale baseload generation',
      },
    ],
    relatedStateSlugs: ['georgia', 'north-carolina', 'kentucky', 'alabama'],
  },
  indiana: {
    code: 'IN',
    slug: 'indiana',
    name: 'Indiana',
    metaTitle: 'Indiana Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Indiana electricity rates by month from EIA, what the average home uses and pays, fuel adjustments, winter shutoff rules, and bill help.',
    overview:
      'Indiana homes use slightly more electricity than the U.S. average, and about a quarter heat with electricity. Five investor-owned utilities serve most homes under rates set by the Indiana Utility Regulatory Commission.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Coal-to-Gas Generation Transition',
        description:
          'Indiana historically relied heavily on coal; utilities are actively retiring aging coal plants and transitioning to natural gas, solar, and wind capacity.',
      },
      {
        title: 'MISO & PJM Regional Grid Membership',
        description:
          'Indiana utilities participate in MISO and PJM wholesale markets, balancing industrial demand center loads with residential consumption.',
      },
      {
        title: 'IURC Rate Case Recovery',
        description:
          'Multi-year rate cases submitted to the IURC reflect capital investments in environmental compliance, grid modernizations, and generation replacement.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales benchmarks',
      },
      {
        organization: 'Indiana Utility Regulatory Commission (IURC)',
        title: 'Indiana Electric Rate Cases & IURC Base Orders',
        name: 'Indiana Utility Regulatory Commission (IURC)',
        url: 'https://www.in.gov/iurc/',
        supportedTopic: 'Coal plant retirement recovery and IURC utility rate regulation',
      },
    ],
    relatedStateSlugs: ['illinois', 'ohio', 'michigan', 'kentucky'],
  },
  missouri: {
    code: 'MO',
    slug: 'missouri',
    name: 'Missouri',
    metaTitle: 'Missouri Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Missouri electricity rates by month from EIA, what the average home uses and pays, summer rates, the Cold Weather Rule, and bill help.',
    overview:
      'Missouri homes use about 16% more electricity than average, mainly for summer cooling. Ameren Missouri, Evergy and Liberty serve many homes under rates set by the Missouri Public Service Commission.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Callaway Nuclear & Coal Base Generation',
        description:
          'Ameren’s Callaway Nuclear Plant provides reliable baseload power, while coal and natural gas generation supply peak residential cooling and heating demand.',
      },
      {
        title: 'Significant Seasonal Temperature Swings',
        description:
          'Missouri experiences hot, humid summers requiring heavy AC cooling alongside cold Midwestern winters driving space heating consumption.',
      },
      {
        title: 'MPSC Rate Case & Renewable Mandates',
        description:
          'Missouri’s Renewable Energy Standard requires investor-owned utilities to acquire electricity from renewable resources.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential rate data',
      },
      {
        organization: 'Missouri Public Service Commission (MPSC)',
        title: 'Missouri Utility Rate Cases & Renewable Standard',
        name: 'Missouri Public Service Commission (MPSC)',
        url: 'https://psc.mo.gov/',
        supportedTopic: 'Callaway nuclear plant baseload and MPSC rate regulation',
      },
    ],
    relatedStateSlugs: ['illinois', 'kansas', 'iowa', 'tennessee'],
  },
  maryland: {
    code: 'MD',
    slug: 'maryland',
    name: 'Maryland',
    metaTitle: 'Maryland Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Maryland electricity rates by month from EIA, what the average home uses and pays, Standard Offer Service prices, and bill help.',
    overview:
      'Maryland homes use a little more electricity than average and pay more than the U.S. average bill. Utilities deliver the power, and households can buy supply from a competitive supplier or take Standard Offer Service.',
    marketType: 'Retail Choice / Deregulated Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Standard Offer Service (SOS) Auctions',
        description:
          'The Maryland PSC oversees semi-annual wholesale auctions that establish default supply rates for utility customers who do not choose a third-party supplier.',
      },
      {
        title: 'EmPOWER Maryland Energy Efficiency Act',
        description:
          'State efficiency programs fund rebate initiatives and grid upgrades through small monthly customer utility statement surcharges.',
      },
      {
        title: 'PJM Grid & Regional Transmission Charges',
        description:
          'Wholesale pricing reflects PJM capacity auction results, regional transmission congestion, and Mid-Atlantic clean energy procurement rules.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential rate metrics',
      },
      {
        organization: 'Maryland Public Service Commission (PSC)',
        title: 'Maryland Standard Offer Service (SOS) Auctions & EmPOWER',
        name: 'Maryland Public Service Commission (PSC)',
        url: 'https://www.psc.state.md.us/',
        supportedTopic: 'SOS default supply auctions and EmPOWER efficiency surcharges',
      },
    ],
    relatedStateSlugs: ['virginia', 'pennsylvania', 'new-jersey', 'delaware'],
  },
  wisconsin: {
    code: 'WI',
    slug: 'wisconsin',
    name: 'Wisconsin',
    metaTitle: 'Wisconsin Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Wisconsin electricity rates by month from EIA, what the average home uses and pays, fixed charges, winter shutoff rules, and bill help.',
    overview:
      'Most Wisconsin homes heat with natural gas or propane, so electric use is about a quarter below average. Investor-owned and municipal utilities serve homes under rates set by the Public Service Commission of Wisconsin.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'PSCW Rate Reviews',
        description:
          'The Public Service Commission of Wisconsin reviews utility rates, usually every two years, and sets the return utilities may earn on grid and power plant investments.',
      },
      {
        title: 'Gas Heat and Summer Peaks',
        description:
          'Long, cold winters are mostly met with natural gas and propane. Only about one in seven Wisconsin homes heats with electricity, so summer air conditioning usually brings the highest electric bills.',
      },
      {
        title: 'Point Beach Nuclear & Renewable Buildouts',
        description:
          'Point Beach Nuclear Plant provides zero-carbon baseload power while utilities expand solar and wind farms to meet state carbon-reduction targets.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'Public Service Commission of Wisconsin (PSCW)',
        title: 'Wisconsin Electric Utility Rate Decisions',
        name: 'Public Service Commission of Wisconsin (PSCW)',
        url: 'https://psc.wi.gov/',
        supportedTopic: 'PSCW rate regulation and Point Beach nuclear baseload',
      },
    ],
    relatedStateSlugs: ['illinois', 'michigan', 'minnesota', 'iowa'],
  },
  // BATCH 3 PUBLISHED STATES
  colorado: {
    code: 'CO',
    slug: 'colorado',
    name: 'Colorado',
    metaTitle: 'Colorado Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Colorado electricity rates by month from EIA, what the average home uses and pays, Xcel time-of-use pricing, and bill help.',
    overview:
      'Three in four Colorado homes heat with natural gas, and many need little air conditioning, so electric use is well below average. Xcel Energy serves many homes, and many of its Colorado homes are now on time-of-use pricing.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Colorado PUC Clean Energy Plans',
        description:
          'State utility regulation and clean energy filings accelerate renewable generation capital investments across major investor-owned utilities.',
      },
      {
        title: 'Wind & Solar Grid Expansion',
        description:
          'Colorado ranks among leading Western states in onshore wind generation and utility-scale solar across the Front Range, balancing baseline power delivery with renewable integration.',
      },
      {
        title: 'Gas Heat and Mild Summers',
        description:
          'About three in four Colorado homes heat with natural gas, and dry summers mean many homes run little air conditioning. That keeps average electricity use well below the national figure.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly residential electricity sales and retail revenue',
      },
      {
        organization: 'Colorado Public Utilities Commission (Colorado PUC)',
        title: 'Colorado Utility Regulation & Clean Energy Filings',
        name: 'Colorado Public Utilities Commission (Colorado PUC)',
        url: 'https://puc.colorado.gov/',
        supportedTopic: 'Utility rate structure and clean energy transition targets',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Colorado State Energy Profile & Data Overview',
        name: 'EIA Colorado State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=CO',
        supportedTopic: 'Colorado net electricity generation mix and energy profile',
      },
    ],
    relatedStateSlugs: ['wyoming', 'utah', 'new-mexico', 'kansas'],
  },
  minnesota: {
    code: 'MN',
    slug: 'minnesota',
    name: 'Minnesota',
    metaTitle: 'Minnesota Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Minnesota electricity rates by month from EIA, what the average home uses and pays, the Cold Weather Rule, fuel charges, and bill help.',
    overview:
      'Most Minnesota homes heat with natural gas, and about 15% use propane. Xcel Energy, Minnesota Power and Otter Tail Power serve many homes under rates set by the Minnesota Public Utilities Commission.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Clean Energy Legislation & Decarbonization Targets',
        description:
          'Minnesota state policies mandate clean electricity goals, accelerating coal plant retirements and renewable energy buildouts.',
      },
      {
        title: 'Gas and Propane Heat',
        description:
          'Most Minnesota homes heat with natural gas, and about 15% use propane. Electric heating is less common, at about one in seven homes, though heat pumps are growing.',
      },
      {
        title: 'MISO Regional Grid & Wind Integration',
        description:
          'A substantial share of Minnesota electricity comes from wind power, integrated via the Midcontinent Independent System Operator (MISO).',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'Minnesota Public Utilities Commission (MPUC)',
        title: 'Minnesota Electric Utility Decisions & Clean Energy Standard',
        name: 'Minnesota Public Utilities Commission (MPUC)',
        url: 'https://mn.gov/puc/',
        supportedTopic: 'MPUC rate regulation and clean energy decarbonization goals',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Minnesota State Energy Profile & Data Overview',
        name: 'EIA Minnesota State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=MN',
        supportedTopic: 'Minnesota wind energy share and generation profile',
      },
    ],
    relatedStateSlugs: ['wisconsin', 'iowa', 'north-dakota', 'south-dakota'],
  },
  'south-carolina': {
    code: 'SC',
    slug: 'south-carolina',
    name: 'South Carolina',
    metaTitle: 'South Carolina Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'South Carolina electricity rates by month from EIA, what the average home uses and pays, Dominion, Duke and Santee Cooper rates, and bill help.',
    overview:
      'Nearly two-thirds of South Carolina homes heat with electricity, and summers are long and hot. Dominion Energy, Duke Energy, the state-owned Santee Cooper and cooperatives serve the state.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'High Nuclear Baseload Capacity',
        description:
          'Nuclear power provides a major share of South Carolina net electricity generation, supplying low-carbon baseline energy across the state.',
      },
      {
        title: 'Intense Summer Cooling Demand',
        description:
          'Hot, humid coastal summers drive high air conditioning utilization and peak seasonal monthly consumption across South Carolina households.',
      },
      {
        title: 'SC PSC Rate & Capital Expenditure Regulation',
        description:
          'Multi-year utility rate cases reflect grid resilience, storm recovery, and solar integration investments approved by state regulators.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail electricity rate metrics',
      },
      {
        organization: 'South Carolina Public Service Commission (PSC)',
        title: 'South Carolina Electric Utility Base Rate Filings',
        name: 'South Carolina Public Service Commission (PSC)',
        url: 'https://psc.sc.gov/',
        supportedTopic: 'Nuclear baseload regulation and summer cooling demand tariffs',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'South Carolina State Energy Profile & Data Overview',
        name: 'EIA South Carolina State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=SC',
        supportedTopic: 'South Carolina nuclear generation share and energy profile',
      },
    ],
    relatedStateSlugs: ['north-carolina', 'georgia', 'florida', 'tennessee'],
  },
  alabama: {
    code: 'AL',
    slug: 'alabama',
    name: 'Alabama',
    metaTitle: 'Alabama Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Alabama electricity rates by month from EIA, what the average home uses and pays, Alabama Power seasonal rates, and shutoff rules.',
    overview:
      'Alabama had the second-highest average electric bill in the lower 48 states in 2024. Homes use about a third more electricity than average, and nearly two-thirds heat with electricity.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Natural Gas & Nuclear Generation Portfolio',
        description:
          'Natural gas and nuclear plants provide the primary baseload power generation for Alabama, stabilizing grid capacity.',
      },
      {
        title: 'Deep South Summer Air Conditioning Load',
        description:
          'Prolonged summer heat and humidity require extensive air conditioning usage across residential homes during summer months.',
      },
      {
        title: 'APSC Rate Stabilization & Equalization (RSE)',
        description:
          'Formulaic Rate Stabilization & Equalization (RSE) mechanisms regulate utility returns and fuel adjustment clauses for retail customers.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'Alabama Public Service Commission (APSC)',
        title: 'Alabama Power Rate Stabilization & Equalization Oversight',
        name: 'Alabama Public Service Commission (APSC)',
        url: 'https://psc.alabama.gov/',
        supportedTopic: 'APSC Rate Stabilization & Equalization and nuclear generation',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Alabama State Energy Profile & Data Overview',
        name: 'EIA Alabama State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=AL',
        supportedTopic: 'Alabama net electricity generation mix',
      },
    ],
    relatedStateSlugs: ['georgia', 'florida', 'tennessee', 'mississippi'],
  },
  louisiana: {
    code: 'LA',
    slug: 'louisiana',
    name: 'Louisiana',
    metaTitle: 'Louisiana Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Louisiana electricity rates by month from EIA, what the average home uses and pays, fuel and storm charges, and shutoff rules.',
    overview:
      'Louisiana homes used more electricity than homes in any other state in 2024, but a low price keeps the average bill below the national figure. Most power comes from natural gas, so fuel costs move bills.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Natural Gas Fuel Generation Reliance',
        description:
          'Natural gas power plants generate the majority of Louisiana net electricity, tying retail rates closely to natural gas spot market pricing.',
      },
      {
        title: 'Hurricane Restoration & Grid Hardening Riders',
        description:
          'Approved cost recovery riders for major tropical storm and hurricane transmission repairs influence monthly retail delivery rates.',
      },
      {
        title: 'Gulf Coast Cooling Intensity',
        description:
          'Subtropical climate creates prolonged high-humidity summer cooling demand across homes throughout southern Louisiana.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly residential electricity metrics',
      },
      {
        organization: 'Louisiana Public Service Commission (LPSC)',
        title: 'Louisiana Utility Tariff Orders & Storm Securitization',
        name: 'Louisiana Public Service Commission (LPSC)',
        url: 'https://lpsc.louisiana.gov/',
        supportedTopic: 'Natural gas generation reliance and hurricane recovery riders',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Louisiana State Energy Profile & Data Overview',
        name: 'EIA Louisiana State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=LA',
        supportedTopic: 'Louisiana natural gas electricity generation share',
      },
    ],
    relatedStateSlugs: ['texas', 'arkansas', 'mississippi', 'alabama'],
  },
  kentucky: {
    code: 'KY',
    slug: 'kentucky',
    name: 'Kentucky',
    metaTitle: 'Kentucky Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Kentucky electricity rates by month from EIA, what the average home uses and pays, fuel and environmental surcharges, and bill help.',
    overview:
      'Kentucky homes use about a fifth more electricity than average, and about half heat with electricity. A price below the national average keeps the typical bill under the U.S. figure.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Coal-to-Gas Generation Transition',
        description:
          'Utilities are retiring legacy coal units under KPSC approval, replacing capacity with natural gas combined-cycle and utility solar.',
      },
      {
        title: 'Competitive Industrial & Residential Baseline Rates',
        description:
          'Electricity rates in Kentucky historically rank below national averages due to regional fuel access and baseload power infrastructure.',
      },
      {
        title: 'Dual Heating & Cooling Seasonal Spikes',
        description:
          'Humid summers and cold winters drive both summer air conditioning and winter heat pump electrical loads across Kentucky households.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales benchmarks',
      },
      {
        organization: 'Kentucky Public Service Commission (KPSC)',
        title: 'Kentucky Electric Utility Rate Orders & Generation Plans',
        name: 'Kentucky Public Service Commission (KPSC)',
        url: 'https://psc.ky.gov/',
        supportedTopic: 'Coal-to-gas generation transition and KPSC utility regulation',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Kentucky State Energy Profile & Data Overview',
        name: 'EIA Kentucky State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=KY',
        supportedTopic: 'Kentucky generation mix transition and fuel profile',
      },
    ],
    relatedStateSlugs: ['tennessee', 'indiana', 'ohio', 'missouri'],
  },
  oregon: {
    code: 'OR',
    slug: 'oregon',
    name: 'Oregon',
    metaTitle: 'Oregon Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Oregon electricity rates by month from EIA, what the average home uses and pays, PGE and Pacific Power discounts, and shutoff rules.',
    overview:
      'Almost half of Oregon homes heat with electricity, so bills peak in winter. Portland General Electric and Pacific Power serve most homes under rates set by the Oregon Public Utility Commission.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Hydroelectric Generation Base',
        description:
          'Hydroelectric facilities supply a major portion of Oregon electricity, backed by Bonneville Power Administration (BPA) wholesale power.',
      },
      {
        title: 'Clean Energy Policy Targets',
        description:
          'State legislation requires investor-owned utilities to systematically reduce greenhouse gas emissions below baseline levels.',
      },
      {
        title: 'Wildfire Mitigation & Grid Resilience Investments',
        description:
          'OPUC-approved vegetation management and line hardening expenditures support grid safety during high-wind summer periods.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential rate statistics',
      },
      {
        organization: 'Oregon Public Utility Commission (OPUC)',
        title: 'Oregon Utility Regulation & Clean Energy Targets',
        name: 'Oregon Public Utility Commission (OPUC)',
        url: 'https://www.oregon.gov/puc',
        supportedTopic: 'Hydroelectric generation advantage and clean energy decarbonization goals',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Oregon State Energy Profile & Data Overview',
        name: 'EIA Oregon State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=OR',
        supportedTopic: 'Oregon hydroelectric generation share',
      },
    ],
    relatedStateSlugs: ['washington', 'california', 'idaho', 'nevada'],
  },
  oklahoma: {
    code: 'OK',
    slug: 'oklahoma',
    name: 'Oklahoma',
    metaTitle: 'Oklahoma Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Oklahoma electricity rates by month from EIA, what the average home uses and pays, OG&E and PSO rates, heat and cold rules, and bill help.',
    overview:
      'Oklahoma homes use about a quarter more electricity than average, mostly for summer cooling. A low price keeps bills below the U.S. average, and most power comes from natural gas and wind.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Wind Energy Generation Leadership',
        description:
          'Oklahoma produces a major portion of its total electricity from wind turbines, ranking among top U.S. states for wind power.',
      },
      {
        title: 'Natural Gas Marginal Pricing',
        description:
          'Natural gas power plants balance wind variability and set marginal prices in the Southwest Power Pool (SPP) regional grid.',
      },
      {
        title: 'Extreme Weather & Storm Restoration',
        description:
          'Tornadoes and severe ice storms require periodic utility infrastructure restoration cost recovery approved by state regulators.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail sales benchmarks',
      },
      {
        organization: 'Oklahoma Corporation Commission (OCC)',
        title: 'Oklahoma Public Utility Rate Cases & SPP Grid Oversight',
        name: 'Oklahoma Corporation Commission (OCC)',
        url: 'https://oklahoma.gov/occ.html',
        supportedTopic: 'Wind energy generation leadership and OCC rate regulation',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Oklahoma State Energy Profile & Data Overview',
        name: 'EIA Oklahoma State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=OK',
        supportedTopic: 'Oklahoma wind power production rank and energy mix',
      },
    ],
    relatedStateSlugs: ['texas', 'kansas', 'missouri', 'arkansas'],
  },
  connecticut: {
    code: 'CT',
    slug: 'connecticut',
    name: 'Connecticut',
    metaTitle: 'Connecticut Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Connecticut electricity rates by month from EIA, what the average home uses and pays, standard service prices, and winter protection.',
    overview:
      'Connecticut had the highest average electric bill in the lower 48 states in 2024. Eversource and United Illuminating deliver the power, and households can buy supply from standard service or a competitive supplier.',
    marketType: 'Retail supplier choice with regulated distribution',
    isPublished: true,
    keyFactors: [
      {
        title: 'PURA Standard Service Generation Auctions',
        description:
          'The Connecticut Public Utilities Regulatory Authority (PURA) supervises bi-annual supply procurements for default utility customers.',
      },
      {
        title: 'ISO New England Winter Fuel Constraints',
        description:
          'Regional natural gas pipeline bottlenecks during cold snaps influence seasonal electricity supply price spikes.',
      },
      {
        title: 'High Regional Transmission & Distribution Tariffs',
        description:
          'Densely populated coastal delivery networks contribute to higher baseline residential delivery fees across Connecticut.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'Connecticut Public Utilities Regulatory Authority (PURA)',
        title: 'Connecticut Electric Choice & PURA Rate Decisions',
        name: 'Connecticut Public Utilities Regulatory Authority (PURA)',
        url: 'https://portal.ct.gov/pura',
        supportedTopic: 'PURA Standard Service auctions and ISO New England winter constraints',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Connecticut State Energy Profile & Data Overview',
        name: 'EIA Connecticut State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=CT',
        supportedTopic: 'Connecticut retail choice and ISO New England grid context',
      },
    ],
    relatedStateSlugs: ['massachusetts', 'new-york', 'rhode-island', 'vermont'],
  },
  iowa: {
    code: 'IA',
    slug: 'iowa',
    name: 'Iowa',
    metaTitle: 'Iowa Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Iowa electricity rates by month from EIA, what the average home uses and pays, MidAmerican and Alliant rates, and winter rules.',
    overview:
      "Iowa homes use close to the national average amount of electricity, but a lower price keeps bills below average. Much of the state's power comes from wind, and about one in eight homes heats with propane.",
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Nation-Leading Wind Energy Reliance',
        description:
          'Iowa produces a dominant share of net electricity generation from wind power, stabilizing long-term energy supply costs across the state.',
      },
      {
        title: 'MISO Grid Integration & Agricultural Load',
        description:
          'Utilities participate in the MISO regional grid, serving heavy grain drying and agricultural manufacturing demand.',
      },
      {
        title: 'Severe Winter & Summer Seasonal Extreme Loads',
        description:
          'Cold Midwestern winters and hot summer cooling periods drive seasonal residential consumption spikes across Iowa homes.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail electricity rate metrics',
      },
      {
        organization: 'Iowa Utilities Commission (IUC)',
        title: 'Iowa Electric Rate Filings & Wind Capacity Oversight',
        name: 'Iowa Utilities Commission (IUC)',
        url: 'https://iuc.iowa.gov/',
        supportedTopic: 'Wind energy generation reliance and IUC rate regulation',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Iowa State Energy Profile & Data Overview',
        name: 'EIA Iowa State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=IA',
        supportedTopic: 'Iowa wind generation share and state energy profile',
      },
    ],
    relatedStateSlugs: ['minnesota', 'wisconsin', 'illinois', 'missouri'],
  },
  // BATCH 4 PUBLISHED STATES
  nevada: {
    code: 'NV',
    slug: 'nevada',
    name: 'Nevada',
    metaTitle: 'Nevada Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Nevada electricity rates by month from EIA, what the average home uses and pays, NV Energy rates, temperature shutoff limits, and bill help.',
    overview:
      'Nevada homes use slightly more electricity than average, mostly for summer cooling in the south. NV Energy serves most homes, with separate rates for the Las Vegas area and northern Nevada.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Desert Climate Cooling Demand',
        description:
          'Prolonged summer heat waves in Southern Nevada drive intense air conditioning usage, creating sharp seasonal consumption spikes.',
      },
      {
        title: 'Utility Solar & Storage Buildout',
        description:
          'Nevada features extensive utility-scale solar installations across desert basins, backed by battery storage to support evening peak demand.',
      },
      {
        title: 'PUCN Regulatory & Rate Oversight',
        description:
          'Multi-year general rate cases and energy efficiency surcharges approved by the Public Utilities Commission of Nevada regulate utility delivery tariffs.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly residential electricity sales and retail revenue',
      },
      {
        organization: 'Public Utilities Commission of Nevada (PUCN)',
        title: 'Nevada Electric Utility Rate Filings & Energy Rules',
        name: 'Public Utilities Commission of Nevada (PUCN)',
        url: 'https://puc.nv.gov/',
        supportedTopic: 'PUCN rate regulation and utility solar rules',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Nevada State Energy Profile & Data Overview',
        name: 'EIA Nevada State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=NV',
        supportedTopic: 'Nevada solar energy production and generation profile',
      },
    ],
    relatedStateSlugs: ['california', 'arizona', 'utah', 'idaho'],
  },
  arkansas: {
    code: 'AR',
    slug: 'arkansas',
    name: 'Arkansas',
    metaTitle: 'Arkansas Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Arkansas electricity rates by month from EIA, what the average home uses and pays, Entergy Arkansas charges, and shutoff rules.',
    overview:
      'Arkansas homes use about a fifth more electricity than average, but one of the lower prices in the country keeps bills below the U.S. figure. Entergy Arkansas is the largest utility, alongside many cooperatives.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Natural Gas & Nuclear Baseload Portfolio',
        description:
          'Natural gas combined-cycle facilities and nuclear power (Arkansas Nuclear One) supply reliable baseline electricity across the state.',
      },
      {
        title: 'Humid Subtropical Summer Cooling Load',
        description:
          'High summer heat and humidity require extensive air conditioning usage across residential households throughout central and southern Arkansas.',
      },
      {
        title: 'APSC Rate & Formula Regulatory Filings',
        description:
          'Formula rate plan reviews and fuel cost adjustment clauses supervised by state regulators govern retail electricity tariffs.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'Arkansas Public Service Commission (APSC)',
        title: 'Arkansas Utility Base Orders & Rate Plan Oversight',
        name: 'Arkansas Public Service Commission (APSC)',
        url: 'https://apsc.arkansas.gov/',
        supportedTopic: 'APSC utility regulation and formula rate plans',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Arkansas State Energy Profile & Data Overview',
        name: 'EIA Arkansas State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=AR',
        supportedTopic: 'Arkansas generation mix and nuclear baseload context',
      },
    ],
    relatedStateSlugs: ['louisiana', 'mississippi', 'oklahoma', 'missouri'],
  },
  mississippi: {
    code: 'MS',
    slug: 'mississippi',
    name: 'Mississippi',
    metaTitle: 'Mississippi Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Mississippi electricity rates by month from EIA, what the average home uses and pays, Entergy and TVA power charges, and bill help.',
    overview:
      'Mississippi homes use about a third more electricity than average, and the average bill is higher too. Entergy Mississippi, Mississippi Power, cooperatives and TVA-supplied utilities serve the state.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Natural Gas Fuel Generation Reliance',
        description:
          'Natural gas power plants supply the major portion of Mississippi net electricity, tying utility fuel adjustments to wholesale gas market trends.',
      },
      {
        title: 'Deep South Cooling Intensity',
        description:
          'High humidity and extended summer heatwaves require prolonged air conditioning usage throughout residential households.',
      },
      {
        title: 'MPSC Rate Formula & Grid Hardening Surcharges',
        description:
          'Formula rate adjustments and storm recovery riders approved by the Mississippi PSC govern distribution charges and infrastructure investments.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail electricity metrics',
      },
      {
        organization: 'Mississippi Public Service Commission (MPSC)',
        title: 'Mississippi Electric Utility Regulation & Tariff Orders',
        name: 'Mississippi Public Service Commission (MPSC)',
        url: 'https://www.psc.ms.gov/',
        supportedTopic: 'MPSC rate formula oversight and storm riders',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Mississippi State Energy Profile & Data Overview',
        name: 'EIA Mississippi State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=MS',
        supportedTopic: 'Mississippi natural gas generation share',
      },
    ],
    relatedStateSlugs: ['alabama', 'louisiana', 'tennessee', 'arkansas'],
  },
  kansas: {
    code: 'KS',
    slug: 'kansas',
    name: 'Kansas',
    metaTitle: 'Kansas Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Kansas electricity rates by month from EIA, what the average home uses and pays, Evergy summer rates, the Cold Weather Rule, and bill help.',
    overview:
      'Kansas homes use about the national average amount of electricity, and most heat with natural gas. Evergy serves the largest cities under rates set by the Kansas Corporation Commission.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Abundant Wind Generation Capacity',
        description:
          'Kansas ranks among leading U.S. states in wind power generation, integrating utility-scale wind farms into the regional SPP grid.',
      },
      {
        title: 'SPP Regional Grid Integration',
        description:
          'Southwest Power Pool transmission networks balance variable wind generation with natural gas and nuclear baseload power.',
      },
      {
        title: 'Extreme Seasonal Temperature Range',
        description:
          'Cold Midwestern winter temperatures and hot summer cooling periods drive seasonal residential electricity consumption spikes.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales benchmarks',
      },
      {
        organization: 'Kansas Corporation Commission (KCC)',
        title: 'Kansas Electric Utility Rate Cases & SPP Filings',
        name: 'Kansas Corporation Commission (KCC)',
        url: 'https://kcc.ks.gov/',
        supportedTopic: 'KCC rate regulation and SPP grid integration',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Kansas State Energy Profile & Data Overview',
        name: 'EIA Kansas State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=KS',
        supportedTopic: 'Kansas wind power production rank and energy mix',
      },
    ],
    relatedStateSlugs: ['oklahoma', 'missouri', 'nebraska', 'colorado'],
  },
  utah: {
    code: 'UT',
    slug: 'utah',
    name: 'Utah',
    metaTitle: 'Utah Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Utah electricity rates by month from EIA, what the average home uses and pays, Rocky Mountain Power tiers, and HEAT bill help.',
    overview:
      'Utah has the highest share of homes heating with natural gas of any state, and the second-lowest average electric bill in 2024. Rocky Mountain Power serves most homes.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Generation Mix & Resource Transition',
        description:
          'PacifiCorp integrated resource plans transition capacity from coal units toward expanded solar installations, wind, and battery storage.',
      },
      {
        title: 'Wasatch Front Cooling & Winter Space Heating',
        description:
          'Rapid population growth along the Wasatch Front increases summer peak cooling demand alongside cold mountain winter space heating loads.',
      },
      {
        title: 'UPSC Multi-Year Rate Regulation',
        description:
          'The Utah PSC supervises general rate cases, grid hardening investments, and net metering tariffs for residential customers.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential rate statistics',
      },
      {
        organization: 'Utah Public Service Commission (UPSC)',
        title: 'Utah Rate Case Orders & PacifiCorp IRP Oversight',
        name: 'Utah Public Service Commission (UPSC)',
        url: 'https://psc.utah.gov/',
        supportedTopic: 'UPSC rate regulation and resource transition plans',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Utah State Energy Profile & Data Overview',
        name: 'EIA Utah State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=UT',
        supportedTopic: 'Utah generation mix and solar expansion profile',
      },
    ],
    relatedStateSlugs: ['colorado', 'nevada', 'idaho', 'arizona'],
  },
  nebraska: {
    code: 'NE',
    slug: 'nebraska',
    name: 'Nebraska',
    metaTitle: 'Nebraska Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Nebraska electricity rates by month from EIA, what the average home uses and pays, public power rates, and bill help.',
    overview:
      'Nebraska is the only state where every home is served by a publicly owned utility. Rates are set by local boards, and a low price kept the average bill well below the U.S. figure in 2024.',
    marketType: 'Public power-only utility structure',
    isPublished: true,
    keyFactors: [
      {
        title: 'Public Power Non-Profit Structure',
        description:
          'Public power districts operate on a cost-of-service basis without shareholder returns, historically keeping residential baseline rates competitive.',
      },
      {
        title: 'Nuclear & Wind Generation Base',
        description:
          'Baseload nuclear generation (Cooper Nuclear Station) combined with growing wind power capacity supplies reliable low-carbon electricity.',
      },
      {
        title: 'Agricultural & Seasonal Climate Demands',
        description:
          'Severe Midwestern winter cold and hot summer weather drive residential climate conditioning loads alongside agricultural irrigation power demand.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail sales metrics',
      },
      {
        organization: 'Nebraska Power Review Board',
        title: 'Nebraska Public Power District Oversight & Annual Reports',
        name: 'Nebraska Power Review Board',
        url: 'https://powerreview.nebraska.gov/',
        supportedTopic: 'Public power non-profit model and utility oversight',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Nebraska State Energy Profile & Data Overview',
        name: 'EIA Nebraska State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=NE',
        supportedTopic: 'Nebraska public power structure and nuclear baseload',
      },
    ],
    relatedStateSlugs: ['iowa', 'kansas', 'south-dakota', 'colorado'],
  },
  'new-mexico': {
    code: 'NM',
    slug: 'new-mexico',
    name: 'New Mexico',
    metaTitle: 'New Mexico Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'New Mexico electricity rates by month from EIA, what the average home uses and pays, PNM, El Paso Electric and SPS rates, and bill help.',
    overview:
      'New Mexico had the lowest average electric bill of any state in 2024. Homes use about a quarter less electricity than average, and three in four heat with natural gas.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Solar & Wind Resource Expansion',
        description:
          'High solar irradiance across high-desert regions accelerates utility-scale photovoltaic solar development and battery storage projects.',
      },
      {
        title: 'Energy Transition Act Decarbonization Targets',
        description:
          'State clean energy legislation targets progressive clean power goals, supporting coal plant closures and renewable replacement capacity.',
      },
      {
        title: 'High-Desert Cooling & Heating Demands',
        description:
          'Desert summer heat drives residential air conditioning loads, while cold mountain winter nights require significant space heating.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'New Mexico Public Regulation Commission (NMPRC)',
        title: 'New Mexico Utility Rate Cases & Clean Energy Mandates',
        name: 'New Mexico Public Regulation Commission (NMPRC)',
        url: 'https://www.nm-prc.org/',
        supportedTopic: 'NMPRC rate regulation and Energy Transition Act compliance',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'New Mexico State Energy Profile & Data Overview',
        name: 'EIA New Mexico State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=NM',
        supportedTopic: 'New Mexico solar generation growth and high-desert profile',
      },
    ],
    relatedStateSlugs: ['arizona', 'colorado', 'texas', 'utah'],
  },
  'west-virginia': {
    code: 'WV',
    slug: 'west-virginia',
    name: 'West Virginia',
    metaTitle: 'West Virginia Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'West Virginia electricity rates by month from EIA, what the average home uses and pays, fuel charges, shutoff rules, and bill help.',
    overview:
      'West Virginia homes use about a fifth more electricity than average, and nearly half heat with electricity. Appalachian Power, Mon Power and Potomac Edison serve most homes.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Coal Baseload Generation Dominance',
        description:
          'Coal power plants generate the majority of West Virginia net electricity, providing firm baseline energy while facing environmental compliance costs.',
      },
      {
        title: 'Appalachian Mountain Winter Heating Load',
        description:
          'Rugged terrain and severe mountain winter temperatures drive heavy electric space heating consumption across West Virginia homes.',
      },
      {
        title: 'WVPSC Utility Rate & Infrastructure Regulation',
        description:
          'Base rate proceedings, vegetation management surcharges, and transmission modernization programs influence monthly residential delivery fees.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail electricity rate metrics',
      },
      {
        organization: 'Public Service Commission of West Virginia (WVPSC)',
        title: 'West Virginia Utility Rate Filings & Tariff Orders',
        name: 'Public Service Commission of West Virginia (WVPSC)',
        url: 'https://www.psc.state.wv.us/',
        supportedTopic: 'WVPSC rate regulation and infrastructure surcharges',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'West Virginia State Energy Profile & Data Overview',
        name: 'EIA West Virginia State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=WV',
        supportedTopic: 'West Virginia coal generation share and mountain grid profile',
      },
    ],
    relatedStateSlugs: ['virginia', 'pennsylvania', 'ohio', 'kentucky'],
  },
  idaho: {
    code: 'ID',
    slug: 'idaho',
    name: 'Idaho',
    metaTitle: 'Idaho Residential Electricity Rates & Monthly Cost',
    metaDescription:
      "Idaho electricity rates by month from EIA, what the average home uses and pays, Idaho Power's yearly power cost adjustment, and bill help.",
    overview:
      'Idaho homes use a little more electricity than average, but hydropower keeps the price among the lowest in the country. Idaho Power, Avista and Rocky Mountain Power serve most homes.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Hydroelectric Generation Base',
        description:
          'Snake River dams supply a major share of low-cost, zero-carbon hydroelectric power, supporting competitive residential rates.',
      },
      {
        title: 'Agricultural Irrigation & Summer Peak Demand',
        description:
          'Summer irrigation pumping load combined with residential AC cooling creates sharp seasonal peak demand across Southern Idaho.',
      },
      {
        title: 'IPUC Rate Oversight & Clean Energy Goals',
        description:
          'Multi-year rate cases and clean energy transition filings approved by the Idaho PUC guide transmission expansion and grid reliability.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales benchmarks',
      },
      {
        organization: 'Idaho Public Utilities Commission (IPUC)',
        title: 'Idaho Rate Orders & Idaho Power IRP Oversight',
        name: 'Idaho Public Utilities Commission (IPUC)',
        url: 'https://puc.idaho.gov/',
        supportedTopic: 'IPUC rate regulation and hydroelectric grid oversight',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Idaho State Energy Profile & Data Overview',
        name: 'EIA Idaho State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=ID',
        supportedTopic: 'Idaho Snake River hydroelectric generation share',
      },
    ],
    relatedStateSlugs: ['washington', 'oregon', 'utah', 'nevada'],
  },
  hawaii: {
    code: 'HI',
    slug: 'hawaii',
    name: 'Hawaii',
    metaTitle: 'Hawaii Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Hawaii electricity rates by month from EIA, what the average home uses and pays, the monthly fuel charge, and bill help.',
    overview:
      'Hawaii homes use the least electricity of any state but pay the highest price and the highest average bill. Each island has its own grid, and much of the power still comes from imported oil.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Isolated Island Grids & Fuel Import Dependency',
        description:
          'Isolated electrical systems cannot import power from neighboring regions, making baseline rates highly sensitive to global oil pricing.',
      },
      {
        title: 'Nation-Leading Rooftop Solar Adoption',
        description:
          'High electricity rates drive widespread residential rooftop solar and battery storage adoption across all Hawaiian islands.',
      },
      {
        title: 'Statutory 100% Clean Energy Mandate',
        description:
          'State climate legislation mandates 100% renewable electricity supply, accelerating utility-scale solar, geothermal, and wind grid integration.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales statistics',
      },
      {
        organization: 'Hawaii Public Utilities Commission (HPUC)',
        title: 'Hawaii HECO Base Orders & Clean Energy Mandates',
        name: 'Hawaii Public Utilities Commission (HPUC)',
        url: 'https://puc.hawaii.gov/',
        supportedTopic: 'HPUC rate regulation and 100% renewable mandate',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Hawaii State Energy Profile & Data Overview',
        name: 'EIA Hawaii State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=HI',
        supportedTopic: 'Hawaii isolated island grid and high electricity cost profile',
      },
    ],
    relatedStateSlugs: ['california', 'washington', 'oregon', 'arizona'],
  },
  // BATCH 5 NEWLY PUBLISHED STATES (FINAL 10 STATES — 50 OF 50 TOTAL)
  maine: {
    code: 'ME',
    slug: 'maine',
    name: 'Maine',
    metaTitle: 'Maine Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Maine electricity rates by month from EIA, what the average home uses and pays, standard offer prices, delivery charges, and bill help.',
    overview:
      'Maine homes use much less electricity than average, but the price per kWh is high. Central Maine Power and Versant deliver the power, and households can take the standard offer or a competitive supplier.',
    marketType: 'Retail supplier choice with regulated distribution',
    isPublished: true,
    keyFactors: [
      {
        title: 'Regulated Delivery & Retail Supply',
        description:
          'Delivery networks are operated by regulated distribution utilities CMP and Versant, while electricity supply is procured via Standard Offer auctions or third-party suppliers.',
      },
      {
        title: 'ISO New England Grid Constraints',
        description:
          'Regional natural gas pipeline capacity bottlenecks during winter months drive seasonal wholesale electricity price spikes across Maine.',
      },
      {
        title: 'Hydro & Renewable Generation',
        description:
          'Local hydroelectric dams, onshore wind, and Canadian energy imports supply a substantial portion of Maine net electricity generation.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly residential electricity sales and retail revenue',
      },
      {
        organization: 'Maine Public Utilities Commission (MPUC)',
        title: 'Maine Electric Utility Regulation & Standard Offer Auctions',
        name: 'Maine Public Utilities Commission (MPUC)',
        url: 'https://www.maine.gov/mpuc/',
        supportedTopic: 'MPUC delivery tariff regulation and Standard Offer supply',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Maine State Energy Profile & Data Overview',
        name: 'EIA Maine State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=ME',
        supportedTopic: 'Maine renewable generation mix and regional grid profile',
      },
    ],
    relatedStateSlugs: ['new-hampshire', 'massachusetts', 'vermont', 'connecticut'],
  },
  'new-hampshire': {
    code: 'NH',
    slug: 'new-hampshire',
    name: 'New Hampshire',
    metaTitle: 'New Hampshire Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'New Hampshire electricity rates by month from EIA, what the average home uses and pays, default service prices, and the EAP discount.',
    overview:
      'New Hampshire has some of the highest electricity prices in the country. Utilities deliver the power, and households can take default energy service or buy from a competitive supplier.',
    marketType: 'Retail supplier choice with regulated distribution',
    isPublished: true,
    keyFactors: [
      {
        title: 'NHPUC Default Energy Service Auctions',
        description:
          'The New Hampshire Public Utilities Commission oversees bi-annual Default Energy Service auctions for utility customers who do not choose a competitive supplier.',
      },
      {
        title: 'Seabrook Station Nuclear Baseload',
        description:
          'Seabrook Station Nuclear Power Plant provides a major share of New Hampshire net electricity generation, supplying zero-carbon baseline energy.',
      },
      {
        title: 'New England Regional Winter Demand',
        description:
          'Cold winter temperatures drive increased space heating fuel demand across New England, creating regional wholesale power price fluctuations.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'New Hampshire Public Utilities Commission (NHPUC)',
        title: 'New Hampshire Utility Base Orders & Default Service Rules',
        name: 'New Hampshire Public Utilities Commission (NHPUC)',
        url: 'https://www.puc.nh.gov/',
        supportedTopic: 'NHPUC default energy service auctions and utility regulation',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'New Hampshire State Energy Profile & Data Overview',
        name: 'EIA New Hampshire State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=NH',
        supportedTopic: 'New Hampshire Seabrook nuclear baseload and power generation profile',
      },
    ],
    relatedStateSlugs: ['maine', 'massachusetts', 'vermont', 'rhode-island'],
  },
  'rhode-island': {
    code: 'RI',
    slug: 'rhode-island',
    name: 'Rhode Island',
    metaTitle: 'Rhode Island Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Rhode Island electricity rates by month from EIA, what the average home uses and pays, Last Resort Service prices, and winter protection.',
    overview:
      'Rhode Island homes use less electricity than average but pay a high price per kWh. Rhode Island Energy delivers the power, and households can take Last Resort Service or a competitive supplier.',
    marketType: 'Retail supplier choice with regulated distribution',
    isPublished: true,
    keyFactors: [
      {
        title: 'Rhode Island Energy Distribution Tariff',
        description:
          'The Rhode Island Public Utilities Commission regulates delivery rates, grid modernization programs, and Last Resort Service procurement.',
      },
      {
        title: 'ISO New England Fuel Mix Impact',
        description:
          'High regional reliance on natural gas combined-cycle power generation links retail supply tariffs directly to wholesale gas spot pricing.',
      },
      {
        title: 'Offshore Wind & Renewable Mandates',
        description:
          'Pioneering offshore wind projects (Block Island Wind Farm) and state clean energy targets expand regional zero-emission power delivery.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail electricity rate metrics',
      },
      {
        organization: 'Rhode Island Public Utilities Commission (RIPUC)',
        title: 'Rhode Island Energy Base Tariffs & Last Resort Service',
        name: 'Rhode Island Public Utilities Commission (RIPUC)',
        url: 'https://ripuc.ri.gov/',
        supportedTopic: 'RIPUC rate regulation and Last Resort Service auctions',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Rhode Island State Energy Profile & Data Overview',
        name: 'EIA Rhode Island State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=RI',
        supportedTopic: 'Rhode Island offshore wind and natural gas generation share',
      },
    ],
    relatedStateSlugs: ['massachusetts', 'connecticut', 'new-york', 'new-jersey'],
  },
  vermont: {
    code: 'VT',
    slug: 'vermont',
    name: 'Vermont',
    metaTitle: 'Vermont Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Vermont electricity rates by month from EIA, what the average home uses and pays, Green Mountain Power rates, and bill help.',
    overview:
      'Vermont homes use less electricity than average, and few heat with it, though heat pumps are spreading. Green Mountain Power serves most homes, alongside municipal utilities and cooperatives.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'VPUC Utility Rate Regulation',
        description:
          'Multi-year rate cases and clean energy plan filings approved by the Vermont PUC guide distribution investments and grid resilience.',
      },
      {
        title: 'Canadian & Regional Hydro Imports',
        description:
          'Long-term contracts for Hydro-Québec energy and local hydroelectric dams supply low-carbon baseline power across Vermont.',
      },
      {
        title: 'Heating Fuels and Heat Pumps',
        description:
          'Most Vermont homes still heat with fuel oil, propane or wood. Electric heat pumps are growing, and Green Mountain Power and Efficiency Vermont offer incentives for them.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales metrics',
      },
      {
        organization: 'Vermont Public Utility Commission (VPUC)',
        title: 'Vermont Utility Base Filings & Clean Energy Plan Rules',
        name: 'Vermont Public Utility Commission (VPUC)',
        url: 'https://puc.vermont.gov/',
        supportedTopic: 'VPUC rate regulation and clean energy plan oversight',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Vermont State Energy Profile & Data Overview',
        name: 'EIA Vermont State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=VT',
        supportedTopic: 'Vermont hydroelectric import share and net generation mix',
      },
    ],
    relatedStateSlugs: ['new-hampshire', 'maine', 'massachusetts', 'new-york'],
  },
  delaware: {
    code: 'DE',
    slug: 'delaware',
    name: 'Delaware',
    metaTitle: 'Delaware Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Delaware electricity rates by month from EIA, what the average home uses and pays, Delmarva Standard Offer prices, and bill help.',
    overview:
      'Delaware homes use slightly more electricity than average. Delmarva Power delivers to most homes, where households can take Standard Offer Service or a competitive supplier, and a cooperative serves much of the south.',
    marketType: 'Retail supplier choice with regulated distribution',
    isPublished: true,
    keyFactors: [
      {
        title: 'Delaware PSC SOS Supply Auctions',
        description:
          'The Delaware Public Service Commission oversees competitive Standard Offer Service (SOS) auctions for default utility supply rates.',
      },
      {
        title: 'PJM Interconnection Grid Integration',
        description:
          'Delaware participates in the PJM wholesale market, balancing local natural gas generation with regional transmission imports.',
      },
      {
        title: 'Mid-Atlantic Summer Cooling Demand',
        description:
          'Hot, humid coastal summer weather increases central air conditioning utilization across residential households.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales benchmarks',
      },
      {
        organization: 'Delaware Public Service Commission (DE PSC)',
        title: 'Delaware Utility Base Orders & SOS Auction Oversight',
        name: 'Delaware Public Service Commission (DE PSC)',
        url: 'https://depsc.delaware.gov/',
        supportedTopic: 'DE PSC rate regulation and SOS default supply auctions',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Delaware State Energy Profile & Data Overview',
        name: 'EIA Delaware State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=DE',
        supportedTopic: 'Delaware PJM grid integration and natural gas generation share',
      },
    ],
    relatedStateSlugs: ['maryland', 'pennsylvania', 'new-jersey', 'virginia'],
  },
  montana: {
    code: 'MT',
    slug: 'montana',
    name: 'Montana',
    metaTitle: 'Montana Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Montana electricity rates by month from EIA, what the average home uses and pays, NorthWestern Energy charges, and winter rules.',
    overview:
      'Montana homes use close to the national average amount of electricity, and most heat with natural gas or propane. NorthWestern Energy serves most of western and central Montana.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Hydroelectric & Wind Generation Base',
        description:
          'Abundant river hydro dams combined with utility-scale wind farms provide significant zero-carbon electricity across Montana.',
      },
      {
        title: 'Northern Rockies Winter Climate',
        description:
          'Sub-zero winter cold waves drive continuous space heating and water heating loads across residential homes.',
      },
      {
        title: 'MPSC Base Rate & Supply Regulation',
        description:
          'General rate case proceedings and integrated resource plans approved by the Montana PSC determine retail delivery tariffs.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail electricity rate statistics',
      },
      {
        organization: 'Montana Public Service Commission (MPSC)',
        title: 'Montana Utility Rate Case Orders & Resource Plans',
        name: 'Montana Public Service Commission (MPSC)',
        url: 'https://psc.mt.gov/',
        supportedTopic: 'MPSC rate regulation and utility supply plans',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Montana State Energy Profile & Data Overview',
        name: 'EIA Montana State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=MT',
        supportedTopic: 'Montana hydroelectric generation share and wind power profile',
      },
    ],
    relatedStateSlugs: ['idaho', 'wyoming', 'north-dakota', 'south-dakota'],
  },
  'south-dakota': {
    code: 'SD',
    slug: 'south-dakota',
    name: 'South Dakota',
    metaTitle: 'South Dakota Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'South Dakota electricity rates by month from EIA, what the average home uses and pays, utility and co-op rates, and bill help.',
    overview:
      'South Dakota homes use about 15% more electricity than average, and 14% heat with propane. Investor-owned utilities, cooperatives and city utilities all serve parts of the state.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Nation-Leading Wind & Hydro Generation',
        description:
          'Wind power and Missouri River hydroelectric dams generate the dominant share of South Dakota net electricity, keeping wholesale costs competitive.',
      },
      {
        title: 'Regional SPP & MISO Grid Integration',
        description:
          'Utilities participate in the SPP and MISO regional transmission grids, balancing variable wind power with regional market loads.',
      },
      {
        title: 'High Plains Seasonal Extreme Loads',
        description:
          'Cold Great Plains winters and hot summer cooling periods create sharp seasonal residential consumption swings.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'South Dakota Public Utilities Commission (SDPUC)',
        title: 'South Dakota Utility Rate Filings & SPP/MISO Rules',
        name: 'South Dakota Public Utilities Commission (SDPUC)',
        url: 'https://puc.sd.gov/',
        supportedTopic: 'SDPUC rate regulation and regional grid participation',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'South Dakota State Energy Profile & Data Overview',
        name: 'EIA South Dakota State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=SD',
        supportedTopic: 'South Dakota wind power production and hydro dams profile',
      },
    ],
    relatedStateSlugs: ['north-dakota', 'nebraska', 'minnesota', 'iowa'],
  },
  'north-dakota': {
    code: 'ND',
    slug: 'north-dakota',
    name: 'North Dakota',
    metaTitle: 'North Dakota Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'North Dakota electricity rates by month from EIA, what the average home uses and pays, electric heat rates, and bill help.',
    overview:
      'North Dakota homes use about a fifth more electricity than average, and a third heat with electricity through long winters. One of the lowest prices in the country keeps bills below average.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Abundant Lignite Coal & Wind Generation',
        description:
          'Lignite coal plants combined with expanding wind farms generate substantial surplus electricity exported to neighboring states.',
      },
      {
        title: 'Low Baseline Statewide Residential Rates',
        description:
          'Proximity to mine-mouth coal generation and wind resources keeps baseline utility generation charges low, though individual municipal and cooperative tariffs vary.',
      },
      {
        title: 'Severe Northern Plains Winter Heating',
        description:
          'Extended sub-zero winter temperatures drive heavy electrical heating loads across North Dakota households.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales benchmarks',
      },
      {
        organization: 'North Dakota Public Service Commission (NDPSC)',
        title: 'North Dakota Electric Utility Rate Cases & Orders',
        name: 'North Dakota Public Service Commission (NDPSC)',
        url: 'https://www.psc.nd.gov/',
        supportedTopic: 'NDPSC rate regulation and energy export oversight',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'North Dakota State Energy Profile & Data Overview',
        name: 'EIA North Dakota State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=ND',
        supportedTopic: 'North Dakota lignite coal generation and wind export profile',
      },
    ],
    relatedStateSlugs: ['south-dakota', 'minnesota', 'montana', 'iowa'],
  },
  wyoming: {
    code: 'WY',
    slug: 'wyoming',
    name: 'Wyoming',
    metaTitle: 'Wyoming Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Wyoming electricity rates by month from EIA, what the average home uses and pays, Rocky Mountain Power and Black Hills rates, and bill help.',
    overview:
      'Wyoming homes use exactly the national average amount of electricity, but a lower price keeps bills about $35 a month below the U.S. figure. Most homes heat with natural gas.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Major Coal Generation & Power Export',
        description:
          'Wyoming is the nation’s top coal-producing state and a major net exporter of electricity to Western regional grid markets.',
      },
      {
        title: 'High-Altitude Mountain Climate',
        description:
          'Cold, windy mountain winters require substantial residential space heating, while low humidity keeps summer cooling demand moderate.',
      },
      {
        title: 'Large Geographic Service Territory Tariffs',
        description:
          'Low population density requires extensive distribution line maintenance across vast rural service territories.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Statewide residential sales data',
      },
      {
        organization: 'Wyoming Public Service Commission (WPSC)',
        title: 'Wyoming Rate Case Orders & PacifiCorp Filings',
        name: 'Wyoming Public Service Commission (WPSC)',
        url: 'https://psc.wyo.gov/',
        supportedTopic: 'WPSC rate regulation and rural service territory tariffs',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Wyoming State Energy Profile & Data Overview',
        name: 'EIA Wyoming State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=WY',
        supportedTopic: 'Wyoming coal generation dominance and power export data',
      },
    ],
    relatedStateSlugs: ['colorado', 'montana', 'utah', 'idaho'],
  },
  alaska: {
    code: 'AK',
    slug: 'alaska',
    name: 'Alaska',
    metaTitle: 'Alaska Residential Electricity Rates & Monthly Cost',
    metaDescription:
      'Alaska electricity rates by month from EIA, what the average home uses and pays, Railbelt fuel charges, and Power Cost Equalization.',
    overview:
      'Alaska homes use about a third less electricity than average because most heat with natural gas or heating oil. Prices differ widely between Railbelt cities and rural communities on diesel power.',
    marketType: 'Regulated Utility Market',
    isPublished: true,
    keyFactors: [
      {
        title: 'Isolated Regional Grids & Railbelt Systems',
        description:
          'Alaska has no grid interconnection with the contiguous lower 48 states, operating independent Railbelt and rural microgrid systems.',
      },
      {
        title: 'Natural Gas & Hydroelectric Baseline',
        description:
          'Cook Inlet natural gas and hydroelectric dams supply power to Railbelt communities, while remote villages depend on imported diesel.',
      },
      {
        title: 'Extreme Subarctic Climate & Rural Cost Variance',
        description:
          'Severe winter cold drives heavy heating and lighting loads. Statewide average rate data reflects urban Railbelt pricing, while isolated bush communities experience significantly higher diesel generation costs.',
      },
    ],
    sources: [
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Form EIA-861M Monthly Retail Sales',
        name: 'U.S. EIA Form EIA-861M Monthly Retail Sales',
        url: 'https://www.eia.gov/electricity/monthly/',
        supportedTopic: 'Monthly retail electricity rate statistics',
      },
      {
        organization: 'Regulatory Commission of Alaska (RCA)',
        title: 'Alaska Railbelt Utility Orders & Rural Tariff Oversight',
        name: 'Regulatory Commission of Alaska (RCA)',
        url: 'https://rca.alaska.gov/',
        supportedTopic: 'RCA rate regulation and Railbelt utility oversight',
      },
      {
        organization: 'U.S. Energy Information Administration (EIA)',
        title: 'Alaska State Energy Profile & Data Overview',
        name: 'EIA Alaska State Energy Profile',
        url: 'https://www.eia.gov/state/?sid=AK',
        supportedTopic: 'Alaska isolated microgrids and rural diesel generation costs',
      },
    ],
    relatedStateSlugs: ['washington', 'hawaii', 'oregon', 'idaho'],
  },
};

export const FIRST_TEN_STATES = PUBLISHED_STATES;

export const PUBLISHED_STATE_CONFIGS = Object.values(PUBLISHED_STATES).filter(
  (state) => state.isPublished,
);

export const APPROVED_STATE_SLUGS = PUBLISHED_STATE_CONFIGS.map((state) => state.slug);

export const PUBLISHED_STATE_ROUTES = PUBLISHED_STATE_CONFIGS.map(
  (state) => `/electricity-rates/${state.slug}` as const,
);

export function isApprovedStateSlug(slug: string): boolean {
  return APPROVED_STATE_SLUGS.includes(slug.toLowerCase());
}

export function getPublishedStateConfig(slug: string): PublishedStateConfig | null {
  return PUBLISHED_STATES[slug.toLowerCase()] || null;
}

export const getFirstTenStateConfig = getPublishedStateConfig;
