import {
  EIA_AVERAGE_BILL_SOURCE,
  EIA_HEATING_FUEL_SOURCE,
  GUIDES_REVIEWED_AT,
  LIHEAP_DISCONNECT_SOURCE,
  type StateGuide,
} from './shared';

const BASE_SOURCES = [EIA_AVERAGE_BILL_SOURCE, EIA_HEATING_FUEL_SOURCE, LIHEAP_DISCONNECT_SOURCE];

export const NORTHEAST_STATE_GUIDES: Record<string, StateGuide> = {
  'new-york': {
    slug: 'new-york',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 571, avgMonthlyBill: 139.53, customers: 7_420_214 },
    heating: { electricity: 16, naturalGas: 61, propane: 4, fuelOil: 17 },
    usageNote:
      'New York homes use about a third less electricity than the U.S. average. Most heat with natural gas or heating oil, so the electric bill rarely carries the heating load. A price of about 24¢ per kWh in 2024 is why the average bill still ends up close to the national figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in New York',
      paragraphs: [
        'Most New Yorkers are served by Con Edison, National Grid, NYSEG, Rochester Gas and Electric, Central Hudson or Orange & Rockland. The New York State Public Service Commission sets their rates. On Long Island, PSEG Long Island runs the grid for the Long Island Power Authority, a public authority.',
        'Your bill is split into delivery and supply. Delivery always comes from your utility. Supply can come from the utility or from an energy service company (ESCO) you sign up with. The utility’s own supply price changes every month.',
        'Some towns run community choice aggregation programs, which pick a supplier for residents who do not opt out.',
      ],
    },
    billChecks: [
      'Find the separate delivery and supply sections. Delivery charges are set by the Public Service Commission and stay the same whichever supplier you use.',
      'If an ESCO supplies you, check whether its price is fixed or variable and when the contract ends. A variable ESCO price can rise well above the utility’s own supply price.',
      'Compare this month’s kWh with the same month last year. If the bill rose while your kWh stayed flat, the monthly supply price is usually the reason.',
    ],
    billHelp: [
      {
        name: 'Home Energy Assistance Program (HEAP)',
        description:
          'New York’s federal heating and electric bill help, run by the Office of Temporary and Disability Assistance. Emergency benefits are available for households facing a shutoff.',
        url: 'https://otda.ny.gov/programs/heap/',
      },
      {
        name: 'Energy Affordability Program',
        description:
          'All large electric and gas utilities give a monthly bill discount to households below the state median income, or the area median income for Con Edison and downstate National Grid customers. Contact your utility to enroll.',
        url: 'https://dps.ny.gov/energy-affordability-program',
      },
    ],
    protections: [
      'From November 1 to April 15, utilities must make a special effort to find out whether shutting off heat would cause a health or safety problem. Before shutting off service to someone who is elderly, blind or disabled, they must make extra attempts to reach the household.',
      'If your utility will not resolve a complaint, call the Department of Public Service at 1-800-342-3377.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'New York State Department of Public Service',
        title: 'Energy Affordability Program',
        name: 'NY Department of Public Service: Energy Affordability Program',
        url: 'https://dps.ny.gov/energy-affordability-program',
        supportedTopic: 'Utility bill discounts for income-eligible households',
      },
      {
        organization: 'New York State Office of Temporary and Disability Assistance',
        title: 'Home Energy Assistance Program (HEAP)',
        name: 'NY OTDA: Home Energy Assistance Program',
        url: 'https://otda.ny.gov/programs/heap/',
        supportedTopic: 'Heating and electric bill assistance',
      },
    ],
  },

  'new-jersey': {
    slug: 'new-jersey',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 662, avgMonthlyBill: 128.13, customers: 3_735_638 },
    heating: { electricity: 16, naturalGas: 75, fuelOil: 7 },
    usageNote:
      'Three in four New Jersey homes heat with natural gas, one of the highest shares in the country, so electric use peaks with summer air conditioning rather than winter heat. The average home uses about 23% less electricity than the U.S. average.',
    priceSetting: {
      heading: 'Who Sets Your Price in New Jersey',
      paragraphs: [
        'Four utilities deliver most of New Jersey’s electricity: PSE&G, Jersey Central Power & Light, Atlantic City Electric and Rockland Electric. The New Jersey Board of Public Utilities sets their delivery rates. A few towns, such as Vineland, run their own utilities.',
        'If you do not choose a third-party supplier, you get Basic Generation Service from your utility. Its supply price comes from a statewide auction overseen by the Board each year, and new prices usually start on June 1.',
        'Supply offers from third-party suppliers should be compared with your utility’s “Price to Compare”.',
      ],
    },
    billChecks: [
      'Expect a change on your June bill. Basic Generation Service prices reset each June 1, and summer supply prices are higher than winter ones.',
      'If you signed with a third-party supplier, find the contract end date and the rate that applies after it.',
      'Look for the Societal Benefits Charge. It pays for programs such as the Universal Service Fund and appears on every bill whichever supplier you use.',
    ],
    billHelp: [
      {
        name: 'Universal Service Fund (USF)',
        description:
          'A monthly credit that aims to keep gas and electric costs at no more than 6% of annual income for eligible households. Apply year-round through the Department of Community Affairs.',
        url: 'https://www.nj.gov/bpu/residential/assistance/usf.html',
      },
      {
        name: 'Home Energy Assistance (LIHEAP)',
        description:
          'Help with heating and cooling bills, run by the Department of Community Affairs through local agencies.',
        url: 'https://www.nj.gov/dca/dhcr/offices/hea.shtml',
      },
    ],
    protections: [
      'From November 15 to March 15, the Winter Termination Program protects households that receive Lifeline, LIHEAP, TANF, SSI, PAAD or General Assistance, or that cannot pay because of unemployment or medical bills. They are placed on a budget plan and cannot be shut off while they make good-faith payments.',
      'Shutoffs are also barred when the forecast is 32°F or below or 90°F or above, and can be delayed up to three months with a doctor’s certification if you enter a payment plan.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'New Jersey Board of Public Utilities',
        title: 'Universal Service Fund',
        name: 'NJ Board of Public Utilities: Universal Service Fund',
        url: 'https://www.nj.gov/bpu/residential/assistance/usf.html',
        supportedTopic: 'USF bill credits and the 6% of income goal',
      },
      {
        organization: 'New Jersey Department of Community Affairs',
        title: 'Home Energy Assistance',
        name: 'NJ Department of Community Affairs: Home Energy Assistance',
        url: 'https://www.nj.gov/dca/dhcr/offices/hea.shtml',
        supportedTopic: 'LIHEAP applications',
      },
    ],
  },

  massachusetts: {
    slug: 'massachusetts',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 570, avgMonthlyBill: 167.2, customers: 2_924_535 },
    heating: { electricity: 17, naturalGas: 53, propane: 3, fuelOil: 24 },
    usageNote:
      'Massachusetts homes use about a third less electricity than the U.S. average, yet the average bill is higher, because the price per kWh was the third highest of any state in 2024. About a quarter of homes still heat with oil.',
    priceSetting: {
      heading: 'Who Sets Your Price in Massachusetts',
      paragraphs: [
        'Eversource, National Grid and Unitil deliver electricity to most homes, under rates set by the Department of Public Utilities. About 40 towns have their own municipal light plants, such as those in Braintree, Concord and Taunton, which set their own rates.',
        'If you do not choose a supplier or get enrolled in a town aggregation program, you receive Basic Service from your utility. Its price changes twice a year.',
        'The state’s Energy Switch Massachusetts website lists supplier offers and town aggregation programs.',
      ],
    },
    billChecks: [
      'Compare a supplier offer with Basic Service for all the months the contract covers. Basic Service is usually higher in winter than in summer.',
      'Check the supply section for a supplier or aggregation program name. Many towns enroll residents automatically unless they opt out.',
      'If you qualify for fuel assistance, check that your bill shows the low-income discount rate. It is a separate rate, not a one-time credit.',
    ],
    billHelp: [
      {
        name: 'Home Energy Assistance Program (HEAP)',
        description:
          'Help with heating bills for income-eligible households, applied for through local agencies. Call 1-800-632-8175.',
        url: 'https://www.mass.gov/info-details/learn-about-home-energy-assistance-heap',
      },
      {
        name: 'Department of Public Utilities Consumer Division',
        description:
          'Handles complaints about utility bills and shutoffs, and can tell you about each utility’s discount rate and payment plans.',
        url: 'https://www.mass.gov/orgs/department-of-public-utilities',
      },
    ],
    protections: [
      'From November 15 to March 15, a utility may not shut off service used for heating in a household facing financial hardship.',
      'A household facing financial hardship cannot be shut off without permission from the Department of Public Utilities if someone in the home is seriously ill.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Massachusetts Executive Office of Housing and Livable Communities',
        title: 'Learn about Home Energy Assistance (HEAP)',
        name: 'Mass.gov: Home Energy Assistance (HEAP)',
        url: 'https://www.mass.gov/info-details/learn-about-home-energy-assistance-heap',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Massachusetts Department of Energy Resources',
        title: 'Energy Switch Massachusetts',
        name: 'Energy Switch Massachusetts',
        url: 'https://www.energyswitchma.gov/',
        supportedTopic: 'Supplier offers and town aggregation programs',
      },
    ],
  },

  connecticut: {
    slug: 'connecticut',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 695, avgMonthlyBill: 199.66, customers: 1_552_746 },
    heating: { electricity: 19, naturalGas: 36, propane: 4, fuelOil: 39 },
    usageNote:
      'Connecticut had the highest average electric bill in the lower 48 states in 2024, even though its homes use less electricity than average. More homes heat with oil than with natural gas, so a heating bill usually comes on top of the electric bill.',
    priceSetting: {
      heading: 'Who Sets Your Price in Connecticut',
      paragraphs: [
        'Eversource and United Illuminating (UI) deliver electricity to almost every home, under rates set by the Public Utilities Regulatory Authority (PURA). A few towns, including Norwich, Groton and Wallingford, run their own utilities.',
        'If you do not choose a supplier, you get Standard Service from your utility. Its supply price is reset on January 1 and July 1.',
        'The state’s EnergizeCT rate board lists current supplier offers next to the Standard Service price.',
      ],
    },
    billChecks: [
      'Compare any supplier offer with the Standard Service price for the months the contract covers, not just this month.',
      'Delivery charges for Eversource’s or UI’s lines stay the same whichever supplier you choose, so switching changes only part of the bill.',
      'If your household has financial hardship status, check when it expires. It must be renewed each year to keep winter protection.',
    ],
    billHelp: [
      {
        name: 'Connecticut Energy Assistance Program (CEAP)',
        description:
          'Help with heating costs, run by the Department of Social Services through local community action agencies.',
        url: 'https://portal.ct.gov/heatinghelp/connecticut-energy-assistance-program-ceap',
      },
      {
        name: 'Matching Payment Program',
        description:
          'For hardship customers who are behind on their bills. Each on-time payment is matched by a reduction in the past-due balance.',
        url: 'https://portal.ct.gov/pura/consumer-services/payment-assistance-programs',
      },
    ],
    protections: [
      'From November 1 to May 1, Eversource and UI may not shut off service to households with financial hardship status.',
      'Service also cannot be shut off when a doctor certifies that someone in the home is seriously ill or in a life-threatening situation.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Connecticut Public Utilities Regulatory Authority (PURA)',
        title: 'Payment Assistance Programs',
        name: 'Connecticut PURA: Payment Assistance Programs',
        url: 'https://portal.ct.gov/pura/consumer-services/payment-assistance-programs',
        supportedTopic: 'Hardship protection and the Matching Payment Program',
      },
      {
        organization: 'EnergizeCT',
        title: 'Compare Energy Supplier Rates',
        name: 'EnergizeCT: Compare Energy Supplier Rates',
        url: 'https://www.energizect.com/compare-energy-suppliers',
        supportedTopic: 'Supplier offers and the Standard Service price',
      },
    ],
  },

  maine: {
    slug: 'maine',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 550, avgMonthlyBill: 133.6, customers: 742_549 },
    heating: { electricity: 10, naturalGas: 17, propane: 16, fuelOil: 49 },
    usageNote:
      'Almost half of Maine homes heat with oil, the highest share of any state, and another 16% use propane. Electric use is low by national standards, but it is growing as more homes add heat pumps.',
    priceSetting: {
      heading: 'Who Sets Your Price in Maine',
      paragraphs: [
        'Central Maine Power and Versant Power deliver electricity to most homes. The Maine Public Utilities Commission sets their delivery rates. A few small consumer-owned utilities serve some towns and islands.',
        'Maine utilities do not sell electricity supply. If you do not choose a competitive supplier, you get Standard Offer service, whose price is set through a bidding process overseen by the Commission and usually changes on January 1.',
        'The Office of the Public Advocate publishes a comparison of supplier offers against the Standard Offer.',
      ],
    },
    billChecks: [
      'Compare any supplier offer with the Standard Offer price, and check whether the offer renews automatically when it ends.',
      'If you have added a heat pump, expect higher winter electric bills even as your oil or propane bills fall. Compare the two together.',
      'Delivery charges from CMP or Versant are the same whichever supplier you use, so check that line when a bill rises.',
    ],
    billHelp: [
      {
        name: 'Home Energy Assistance Program (HEAP)',
        description:
          'Run by MaineHousing through local community action agencies. Households that qualify may also get help with their electric bill through utility programs.',
        url: 'https://www.mainehousing.org/programs-services/energy/energydetails/liheap',
      },
      {
        name: 'Maine Public Utilities Commission',
        description:
          'Its Consumer Assistance staff handles billing disputes and shutoff questions with Maine utilities.',
        url: 'https://www.maine.gov/mpuc/',
      },
    ],
    protections: [
      'From November 15 to April 15, residential shutoffs are restricted and a utility needs Commission approval before disconnecting a customer.',
      'Service must continue when a medical emergency requires it.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Maine Office of the Public Advocate',
        title: 'Electricity Supply',
        name: 'Maine Office of the Public Advocate: Electricity Supply',
        url: 'https://www.maine.gov/meopa/electricity/electricity-supply',
        supportedTopic: 'Standard Offer and competitive supplier comparisons',
      },
      {
        organization: 'MaineHousing',
        title: 'Home Energy Assistance Program',
        name: 'MaineHousing: Home Energy Assistance Program',
        url: 'https://www.mainehousing.org/programs-services/energy/energydetails/liheap',
        supportedTopic: 'Heating bill assistance',
      },
    ],
  },

  'new-hampshire': {
    slug: 'new-hampshire',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 619, avgMonthlyBill: 144.87, customers: 652_608 },
    heating: { electricity: 9, naturalGas: 28, propane: 15, fuelOil: 40 },
    usageNote:
      'Only about one in ten New Hampshire homes heats with electricity. Most use oil, natural gas or propane, so electric bills stay fairly steady through the year while heating fuel bills rise in winter.',
    priceSetting: {
      heading: 'Who Sets Your Price in New Hampshire',
      paragraphs: [
        'Eversource, Unitil and Liberty Utilities deliver electricity under rates set by the New Hampshire Public Utilities Commission. The New Hampshire Electric Cooperative sets its own rates.',
        'If you do not choose a supplier, you get Default Service from your utility, priced every six months. Eversource’s Default Service changes on February 1 and August 1.',
        'A growing number of towns run community power programs that buy supply for residents who do not opt out.',
      ],
    },
    billChecks: [
      'Compare any supplier or community power price with your utility’s Default Service price for the same months.',
      'Check the supply section to see whether your town’s community power program has enrolled you.',
      'If you are enrolled in the Electric Assistance Program, look for the discount line on each bill and note when you need to reapply.',
    ],
    billHelp: [
      {
        name: 'Electric Assistance Program (EAP)',
        description:
          'A monthly discount of 5% to 86% on your electric bill, depending on income and household size. All electric utilities take part.',
        url: 'https://www.energy.nh.gov/eap',
      },
      {
        name: 'Fuel Assistance Program',
        description:
          'Help with heating costs, run by the New Hampshire Department of Energy through community action agencies.',
        url: 'https://www.energy.nh.gov/fap',
      },
    ],
    protections: [
      'From November 15 to March 31, a utility needs Commission approval to shut off a customer who is 65 or older or has a known financial hardship.',
      'A doctor’s certification prevents a shutoff for 60 days, renewable, as long as you enter a payment plan.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'New Hampshire Department of Energy',
        title: 'Electric Assistance Program',
        name: 'NH Department of Energy: Electric Assistance Program',
        url: 'https://www.energy.nh.gov/eap',
        supportedTopic: 'Electric bill discounts by income',
      },
      {
        organization: 'New Hampshire Department of Energy',
        title: 'Choosing an Energy Supplier',
        name: 'NH Department of Energy: Choosing an Energy Supplier',
        url: 'https://www.energy.nh.gov/consumers/choosing-energy-supplier',
        supportedTopic: 'Default Service and competitive suppliers',
      },
    ],
  },

  'rhode-island': {
    slug: 'rhode-island',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 567, avgMonthlyBill: 162.4, customers: 457_383 },
    heating: { electricity: 13, naturalGas: 53, fuelOil: 31 },
    usageNote:
      'Rhode Island homes use about a third less electricity than average but pay more per month, because the price per kWh is among the highest in the country. About half heat with natural gas and nearly a third with oil.',
    priceSetting: {
      heading: 'Who Sets Your Price in Rhode Island',
      paragraphs: [
        'Rhode Island Energy delivers electricity to almost the whole state, under rates set by the Rhode Island Public Utilities Commission. Block Island and the Pascoag area have their own small utilities.',
        'If you do not choose a supplier, you get Last Resort Service from Rhode Island Energy. Its price is set for six months at a time, so it changes twice a year.',
      ],
    },
    billChecks: [
      'Compare any supplier offer with Last Resort Service for the months the contract covers. Winter prices are usually higher than summer prices.',
      'Delivery charges stay with Rhode Island Energy whichever supplier you choose.',
      'If your household has low income, ask Rhode Island Energy whether you qualify for its discount rate, and check that it appears on your bill.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating and electric bill help from the Department of Human Services, applied for through community action agencies.',
        url: 'https://dhs.ri.gov/programs-and-services/energy-assistance-programs-heating/low-income-home-energy-assistance-program',
      },
      {
        name: 'Rhode Island Energy shutoff protections',
        description:
          'Explains how to register for winter, medical and other protections and what you need to provide.',
        url: 'https://www.rienergy.com/RI-Home/Bill-Help/Shut-Off-Protections',
      },
    ],
    protections: [
      'From November 1 to April 15, service may not be shut off for households facing financial hardship where someone is unemployed, elderly, disabled or seriously ill, receives LIHEAP, or is a child under 2.',
      'No customer may be shut off during a heat advisory or excessive heat warning.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Rhode Island Department of Human Services',
        title: 'LIHEAP Eligibility and How to Apply',
        name: 'RI Department of Human Services: LIHEAP',
        url: 'https://dhs.ri.gov/programs-and-services/energy-assistance-programs-heating/low-income-home-energy-assistance-program',
        supportedTopic: 'Heating and electric bill assistance',
      },
      {
        organization: 'Rhode Island Energy',
        title: 'Shut-Off Protections',
        name: 'Rhode Island Energy: Shut-Off Protections',
        url: 'https://www.rienergy.com/RI-Home/Bill-Help/Shut-Off-Protections',
        supportedTopic: 'Registering for shutoff protections',
      },
    ],
  },

  vermont: {
    slug: 'vermont',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 574, avgMonthlyBill: 125.66, customers: 323_960 },
    heating: { electricity: 6, naturalGas: 21, propane: 13, fuelOil: 46 },
    usageNote:
      'Only 6% of Vermont homes heat mainly with electricity, one of the lowest shares in the country. Nearly half heat with oil or kerosene, so electric bills are modest while heating fuel takes the bigger share of winter costs.',
    priceSetting: {
      heading: 'Who Sets Your Price in Vermont',
      paragraphs: [
        'Vermont has no retail electric choice: you buy power from whichever utility serves your home. Green Mountain Power serves most households. The rest are served by municipal utilities such as Burlington Electric, and by cooperatives such as Vermont Electric Cooperative and Washington Electric Cooperative.',
        'The Vermont Public Utility Commission approves rates. The Department of Public Service represents consumers in rate cases and handles complaints.',
      ],
    },
    billChecks: [
      'Look for the Energy Efficiency Charge. It funds Efficiency Vermont, whose rebates on heat pumps, appliances and weatherization you can use.',
      'If you have added a heat pump, compare winter electric bills with what you used to spend on oil or propane, not with last winter’s electric bill alone.',
      'Ask your utility about income-based discounts and payment plans before a bill falls behind.',
    ],
    billHelp: [
      {
        name: 'Seasonal Fuel Assistance',
        description:
          'Help with heating costs from the Department for Children and Families. Call 1-800-479-6151.',
        url: 'https://dcf.vermont.gov/benefits/fuel',
      },
      {
        name: 'Vermont Department of Public Service',
        description: 'Handles complaints about utility bills and shutoffs.',
        url: 'https://publicservice.vermont.gov/',
      },
    ],
    protections: [
      'Utilities may not disconnect service when the temperature is 10°F or lower, or below 32°F for elderly customers.',
      'A doctor’s certification delays a shutoff by 30 days, up to three times a year, and service cannot be disconnected over a balance of less than $50.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Vermont Department for Children and Families',
        title: 'Seasonal Fuel Assistance',
        name: 'Vermont DCF: Seasonal Fuel Assistance',
        url: 'https://dcf.vermont.gov/benefits/fuel',
        supportedTopic: 'Heating assistance',
      },
      {
        organization: 'Vermont Public Utility Commission',
        title: 'Vermont Public Utility Commission',
        name: 'Vermont Public Utility Commission',
        url: 'https://puc.vermont.gov/',
        supportedTopic: 'Utility rate approval',
      },
    ],
  },

  delaware: {
    slug: 'delaware',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 911, avgMonthlyBill: 150.87, customers: 473_508 },
    heating: { electricity: 40, naturalGas: 41, propane: 9, fuelOil: 8 },
    usageNote:
      'Delaware homes are split almost evenly between electric and natural gas heat. Homes with heat pumps or electric furnaces see bills rise in both winter and summer, which helps explain why average use is slightly above the national figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in Delaware',
      paragraphs: [
        'Delmarva Power serves most Delaware homes, under rates set by the Delaware Public Service Commission. Delaware Electric Cooperative serves much of Kent and Sussex counties, and several towns, including Dover, Newark and Seaford, run their own utilities.',
        'Delmarva customers can buy supply from a competitive supplier. If they do not, they get Standard Offer Service, whose price is usually updated each June.',
      ],
    },
    billChecks: [
      'If you are a Delmarva customer, compare any supplier offer with the Standard Offer Service price and check how long the offer lasts.',
      'If you heat with electricity, compare January and July kWh. A big winter spike can point to backup heat strips running on a heat pump.',
      'Co-op and municipal customers: rates are set by your co-op board or town, so ask them directly about rate changes.',
    ],
    billHelp: [
      {
        name: 'LIHEAP / Utilities Assistance',
        description:
          'Heating and cooling bill help from the Department of Health and Social Services.',
        url: 'https://dhss.delaware.gov/dss/liheap/',
      },
      {
        name: 'Delaware Public Service Commission',
        description:
          'Handles complaints about Delmarva Power and other regulated utilities when you cannot resolve them directly.',
        url: 'https://depsc.delaware.gov/formal-complaint-process',
      },
    ],
    protections: [
      'Delaware has seasonal shutoff protections from November 15 to March 31 and from June 30 to September 30, tied to forecasts of 32°F or below and 105°F or above. Ask the Commission how they apply to your household.',
      'A shutoff can be delayed when a doctor certifies that losing service would harm someone’s health.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Delaware Department of Health and Social Services',
        title: 'LIHEAP / Utilities Assistance',
        name: 'Delaware DHSS: LIHEAP / Utilities Assistance',
        url: 'https://dhss.delaware.gov/dss/liheap/',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'Delaware Public Service Commission',
        title: 'Delaware Public Service Commission',
        name: 'Delaware Public Service Commission',
        url: 'https://depsc.delaware.gov/',
        supportedTopic: 'Regulated utility rates and complaints',
      },
    ],
  },

  maryland: {
    slug: 'maryland',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 929, avgMonthlyBill: 165.87, customers: 2_451_753 },
    heating: { electricity: 41, naturalGas: 49, fuelOil: 7 },
    usageNote:
      'About four in ten Maryland homes heat with electricity, so many households see a second bill peak in winter on top of summer air conditioning. Average use and bills are both above the national average.',
    priceSetting: {
      heading: 'Who Sets Your Price in Maryland',
      paragraphs: [
        'BGE, Pepco, Delmarva Power, Potomac Edison and SMECO deliver most of Maryland’s electricity, under rates set by the Maryland Public Service Commission.',
        'You can buy supply from a retail supplier or stay on your utility’s Standard Offer Service, which is bought through competitive auctions overseen by the Commission.',
      ],
    },
    billChecks: [
      'Compare any supplier offer with your utility’s Standard Offer Service price, and check whether the offer becomes a variable rate after an introductory period.',
      'Look for the EmPOWER Maryland charge. It pays for efficiency programs, including rebates and home energy checkups you can use.',
      'If you heat with electricity, compare winter kWh with last year. A sharp rise can mean backup heat is running more than it should.',
    ],
    billHelp: [
      {
        name: 'Office of Home Energy Programs (OHEP)',
        description:
          'Runs the Maryland Energy Assistance Program for heating bills and the Electric Universal Service Program (EUSP), an electric bill grant available once per program year (July to June).',
        url: 'https://dhs.maryland.gov/office-of-home-energy-programs/',
      },
      {
        name: 'Maryland Public Service Commission',
        description:
          'Its Consumer Affairs Division handles complaints about utility bills and shutoffs.',
        url: 'https://psc.maryland.gov/',
      },
    ],
    protections: [
      'Maryland restricts shutoffs from November 1 to March 31 and when the forecast is 32°F or below or 95°F or above. In winter, a utility must also file a statement with the Commission before certain residential shutoffs.',
      'Shutoffs can be delayed when a doctor certifies a serious medical condition.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Maryland Department of Human Services',
        title: 'Office of Home Energy Programs',
        name: 'Maryland DHS: Office of Home Energy Programs',
        url: 'https://dhs.maryland.gov/office-of-home-energy-programs/',
        supportedTopic: 'MEAP and EUSP bill assistance',
      },
      {
        organization: 'Maryland Public Service Commission',
        title: 'Maryland Public Service Commission',
        name: 'Maryland Public Service Commission',
        url: 'https://psc.maryland.gov/',
        supportedTopic: 'Regulated utility rates and complaints',
      },
    ],
  },
};
