import {
  EIA_AVERAGE_BILL_SOURCE,
  EIA_HEATING_FUEL_SOURCE,
  GUIDES_REVIEWED_AT,
  LIHEAP_DISCONNECT_SOURCE,
  type StateGuide,
} from './shared';

const BASE_SOURCES = [EIA_AVERAGE_BILL_SOURCE, EIA_HEATING_FUEL_SOURCE, LIHEAP_DISCONNECT_SOURCE];

export const MIDWEST_STATE_GUIDES: Record<string, StateGuide> = {
  illinois: {
    slug: 'illinois',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 693, avgMonthlyBill: 109.99, customers: 5_392_477 },
    heating: { electricity: 17, naturalGas: 78, propane: 4 },
    usageNote:
      'Nearly eight in ten Illinois homes heat with natural gas, so electric bills peak in summer, not winter. The average home uses about 20% less electricity than the U.S. average and the average bill was about $32 a month below the national figure in 2024.',
    priceSetting: {
      heading: 'Who Sets Your Price in Illinois',
      paragraphs: [
        'ComEd delivers electricity in northern Illinois, including Chicago, and Ameren Illinois serves most of central and southern Illinois. The Illinois Commerce Commission sets their delivery rates.',
        'You can buy supply from a retail electric supplier, through your town’s municipal aggregation program, or from your utility. The utility’s supply price, shown on the bill as the “Price to Compare”, changes during the year.',
        'The Commission’s Plug In Illinois website lists supplier offers and the current utility price.',
      ],
    },
    billChecks: [
      'Compare any supplier offer with the utility’s Price to Compare, and check the length of the offer and the price that follows it.',
      'Look at the supply section for an aggregation program name. Many towns enroll residents automatically unless they opt out.',
      'Delivery charges from ComEd or Ameren stay the same whichever supplier you choose.',
    ],
    billHelp: [
      {
        name: 'LIHEAP and the Percentage of Income Payment Plan (PIPP)',
        description:
          'Run by the Department of Commerce and Economic Opportunity through local agencies. PIPP sets your monthly payment as a share of income and reduces past-due balances when you pay on time.',
        url: 'https://dceo.illinois.gov/communityservices/utilitybillassistance.html',
      },
      {
        name: 'Plug In Illinois',
        description:
          'The Commission’s guide to supplier offers, aggregation and your rights when you switch.',
        url: 'https://www.pluginillinois.org/',
      },
    ],
    protections: [
      'Shutoffs are restricted from December 1 to March 31, and regulated utilities may not disconnect when the temperature is 32°F or below or 95°F or above.',
      'Customers with medical conditions can get temporary protection from shutoff.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Illinois Department of Commerce and Economic Opportunity',
        title: 'Utility Bill Assistance',
        name: 'Illinois DCEO: Utility Bill Assistance (LIHEAP and PIPP)',
        url: 'https://dceo.illinois.gov/communityservices/utilitybillassistance.html',
        supportedTopic: 'LIHEAP and the Percentage of Income Payment Plan',
      },
      {
        organization: 'Illinois Commerce Commission',
        title: 'Plug In Illinois',
        name: 'Plug In Illinois (Illinois Commerce Commission)',
        url: 'https://www.pluginillinois.org/',
        supportedTopic: 'Supplier offers and the utility Price to Compare',
      },
    ],
  },

  michigan: {
    slug: 'michigan',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 618, avgMonthlyBill: 119.31, customers: 4_516_367 },
    heating: { electricity: 10, naturalGas: 77, propane: 9 },
    usageNote:
      'Only one in ten Michigan homes heats with electricity, and most use natural gas. Homes use about 28% less electricity than the U.S. average, so the summer cooling season drives the highest electric bills.',
    priceSetting: {
      heading: 'Who Sets Your Price in Michigan',
      paragraphs: [
        'DTE Energy and Consumers Energy serve most homes, under rates set by the Michigan Public Service Commission. Electric cooperatives and city utilities, such as the Lansing Board of Water & Light, serve the rest.',
        'Michigan law caps retail electric choice at 10% of each utility’s sales, and that limit is effectively full, so almost all households buy from their utility.',
      ],
    },
    billChecks: [
      'Check your rate name. DTE and Consumers have moved many homes onto time-of-use rates that charge more on weekday afternoons and early evenings, especially in summer.',
      'Run the dishwasher, laundry and EV charging outside those peak hours to lower the bill without using less overall.',
      'Look for the power supply cost recovery line. It passes through fuel and purchased power costs and is reviewed by the Commission each year.',
    ],
    billHelp: [
      {
        name: 'State Emergency Relief: Heat and Utilities',
        description:
          'Help from the Department of Health and Human Services for households facing a shutoff or needing service restored.',
        url: 'https://www.michigan.gov/mdhhs/assistance-programs/emergency-relief/heatutilities',
      },
      {
        name: 'Michigan Public Service Commission',
        description: 'Takes complaints about DTE, Consumers and other regulated utilities.',
        url: 'https://www.michigan.gov/mpsc',
      },
    ],
    protections: [
      'From November 1 to March 31, low-income and senior customers enrolled in a winter protection plan cannot be shut off as long as they keep up with the plan.',
      'A utility must restore or keep service on when a customer has a medical condition where losing power would be immediately life-threatening.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Michigan Department of Health and Human Services',
        title: 'Heat & Utilities (State Emergency Relief)',
        name: 'Michigan DHHS: State Emergency Relief for Heat and Utilities',
        url: 'https://www.michigan.gov/mdhhs/assistance-programs/emergency-relief/heatutilities',
        supportedTopic: 'Emergency utility assistance',
      },
      {
        organization: 'LIHEAP Clearinghouse (U.S. Department of Health and Human Services)',
        title: 'Michigan State Low-Income Energy Profile',
        name: 'LIHEAP Clearinghouse: Michigan Energy Assistance Profile',
        url: 'https://liheapch.acf.gov/profiles/Michigan.htm',
        supportedTopic: 'Michigan energy assistance programs',
      },
    ],
  },

  indiana: {
    slug: 'indiana',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 901, avgMonthlyBill: 133.06, customers: 3_056_216 },
    heating: { electricity: 26, naturalGas: 65, propane: 7 },
    usageNote:
      'Indiana homes use slightly more electricity than the U.S. average. Most heat with natural gas, but about a quarter use electric heat and see their highest bills in January.',
    priceSetting: {
      heading: 'Who Sets Your Price in Indiana',
      paragraphs: [
        'Duke Energy Indiana, AES Indiana, NIPSCO, CenterPoint Energy and Indiana Michigan Power serve most homes, under rates set by the Indiana Utility Regulatory Commission.',
        'Rural electric cooperatives and municipal utilities serve the rest. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the fuel adjustment charge. It is reviewed by the Commission every few months and changes separately from base rates.',
      'Check for tracker or rider charges listed under the base rate. Indiana utilities recover some grid and environmental costs this way.',
      'If you heat with electricity, compare January kWh with last year before assuming rates went up.',
    ],
    billHelp: [
      {
        name: 'Energy Assistance Program (EAP)',
        description:
          'Heating and cooling bill help from the Indiana Housing and Community Development Authority, applied for through local agencies.',
        url: 'https://www.in.gov/ihcda/homeowners-and-renters/low-income-home-energy-assistance-program-liheap/',
      },
      {
        name: 'Indiana Utility Regulatory Commission',
        description: 'Takes consumer complaints about regulated utilities.',
        url: 'https://www.in.gov/iurc/',
      },
    ],
    protections: [
      'From December 1 to March 15, households that qualify for the Energy Assistance Program are protected from shutoff.',
      'Utilities may not shut off service within 48 hours of a National Weather Service forecast of a heat index of 95°F or more. A doctor’s statement delays a shutoff by 10 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Indiana Housing and Community Development Authority',
        title: 'Energy Assistance Program (EAP)',
        name: 'IHCDA: Energy Assistance Program',
        url: 'https://www.in.gov/ihcda/homeowners-and-renters/low-income-home-energy-assistance-program-liheap/',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'Indiana Office of Utility Consumer Counselor',
        title: 'Winter Disconnection Moratorium FAQ',
        name: 'Indiana OUCC: Winter Disconnection Moratorium FAQ',
        url: 'https://www.in.gov/oucc/about-your-rates/winter-disconnection-moratorium-frequently-asked-questions/',
        supportedTopic: 'Winter shutoff protection',
      },
    ],
  },

  missouri: {
    slug: 'missouri',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_001, avgMonthlyBill: 129.18, customers: 2_933_914 },
    heating: { electricity: 31, naturalGas: 59, propane: 7 },
    usageNote:
      'Missouri homes use about 16% more electricity than the U.S. average, mainly for summer cooling. A lower-than-average price keeps the typical bill below the national figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in Missouri',
      paragraphs: [
        'Ameren Missouri serves the St. Louis area and much of eastern Missouri, Evergy serves the Kansas City area, and Liberty serves the southwest. The Missouri Public Service Commission sets their rates.',
        'Electric cooperatives and city utilities, such as City Utilities of Springfield, serve the rest. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Ameren Missouri and Evergy charge more per kWh in the summer months, so compare the same month year to year.',
      'Look for the fuel adjustment line. It is reset periodically to pass through fuel and purchased power costs.',
      'If you heat with electricity, check January kWh against last year to separate weather from rate changes.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Energy Assistance and Energy Crisis Intervention from the Department of Social Services, applied for through local agencies.',
        url: 'https://dss.mo.gov/utility-assistance/liheap',
      },
      {
        name: 'Missouri Public Service Commission',
        description:
          'Takes complaints about Ameren Missouri, Evergy, Liberty and other regulated utilities.',
        url: 'https://psc.mo.gov/',
      },
    ],
    protections: [
      'Under the Cold Weather Rule, from November 1 to March 31, regulated utilities may not shut off service when the forecast is 32°F or below. Registered low-income elderly or disabled customers have extra protection if they enter a payment plan.',
      'Shutoffs are also barred when the forecast is 105°F or above, and can be postponed up to 21 days for a medical emergency.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Missouri Department of Social Services',
        title: 'Low Income Home Energy Assistance Program (LIHEAP)',
        name: 'Missouri DSS: LIHEAP',
        url: 'https://dss.mo.gov/utility-assistance/liheap',
        supportedTopic: 'Energy assistance and crisis help',
      },
      {
        organization: 'Missouri Public Service Commission',
        title: 'Missouri Public Service Commission',
        name: 'Missouri Public Service Commission',
        url: 'https://psc.mo.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  wisconsin: {
    slug: 'wisconsin',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 645, avgMonthlyBill: 110.87, customers: 2_843_874 },
    heating: { electricity: 14, naturalGas: 71, propane: 10 },
    usageNote:
      'Wisconsin homes use about 25% less electricity than the U.S. average, and most heat with natural gas or propane. The average electric bill was about $31 a month below the national average in 2024.',
    priceSetting: {
      heading: 'Who Sets Your Price in Wisconsin',
      paragraphs: [
        'We Energies, Wisconsin Public Service, Alliant Energy, Xcel Energy and Madison Gas and Electric serve most homes, under rates set by the Public Service Commission of Wisconsin.',
        'About 80 municipal utilities and several cooperatives serve the rest. The Commission also sets municipal utility rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the fixed monthly customer charge. Several Wisconsin utilities have raised it in recent rate cases, so it is a bigger share of a small bill.',
      'Ask your utility about optional time-of-use rates if you can move laundry or EV charging to nights and weekends.',
      'Compare summer kWh with last year. Air conditioning drives most of the variation in Wisconsin electric bills.',
    ],
    billHelp: [
      {
        name: 'Wisconsin Home Energy Assistance Program (WHEAP)',
        description:
          'Heating and electric bill help from the Department of Administration, applied for through local agencies. Call 1-866-432-8947.',
        url: 'https://energyandhousing.wi.gov/Pages/AgencyResources/Energy-Assistance.aspx',
      },
      {
        name: 'Public Service Commission of Wisconsin',
        description: 'Takes complaints about regulated utilities, including municipal utilities.',
        url: 'https://psc.wi.gov/',
      },
    ],
    protections: [
      'From November 1 to April 15, utilities may not disconnect households below 250% of the federal poverty level, or homes with someone who is elderly, disabled, ill or an infant.',
      'No customer may be disconnected while a heat advisory, heat warning or heat emergency is in effect.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Wisconsin Department of Administration',
        title: 'Energy Assistance',
        name: 'Wisconsin DOA: Home Energy Assistance',
        url: 'https://energyandhousing.wi.gov/Pages/AgencyResources/Energy-Assistance.aspx',
        supportedTopic: 'Heating and electric bill assistance',
      },
      {
        organization: 'Public Service Commission of Wisconsin',
        title: 'Public Service Commission of Wisconsin',
        name: 'Public Service Commission of Wisconsin',
        url: 'https://psc.wi.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  minnesota: {
    slug: 'minnesota',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 712, avgMonthlyBill: 110.06, customers: 2_581_180 },
    heating: { electricity: 14, naturalGas: 68, propane: 15 },
    usageNote:
      'Most Minnesota homes heat with natural gas, and about 15% use propane, nearly four times the national share. Electric bills were about $32 a month below the U.S. average in 2024.',
    priceSetting: {
      heading: 'Who Sets Your Price in Minnesota',
      paragraphs: [
        'Xcel Energy serves the Twin Cities and much of the state. Minnesota Power and Otter Tail Power serve the north and west. The Minnesota Public Utilities Commission sets their rates.',
        'Electric cooperatives and municipal utilities serve much of greater Minnesota and set their own rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the fuel clause adjustment. It passes through fuel and purchased power costs and can change month to month.',
      'Xcel Energy offers an optional time-of-use rate in Minnesota. It helps if you can move EV charging and laundry to overnight hours.',
      'If you heat with propane, your electric bill will not show winter heating costs. Budget for both separately.',
    ],
    billHelp: [
      {
        name: 'Energy Assistance Program',
        description:
          'Help with heating and electric bills from the Department of Commerce, applied for through local service providers.',
        url: 'https://mn.gov/commerce/energy/consumer-assistance/energy-assistance-program/apply.jsp',
      },
      {
        name: 'Minnesota Public Utilities Commission',
        description: 'Its Consumer Affairs Office takes complaints about regulated utilities.',
        url: 'https://mn.gov/puc/',
      },
    ],
    protections: [
      'Under the Cold Weather Rule, from October 1 to April 30, utilities must offer a payment plan before disconnecting service that heats a home, and must not disconnect customers who keep to the plan.',
      'Tell your utility if losing service could lead to a medical emergency. It may have paperwork that gives you extra protection.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Minnesota Department of Commerce',
        title: 'Energy Assistance Program',
        name: 'Minnesota Commerce: Energy Assistance Program',
        url: 'https://mn.gov/commerce/energy/consumer-assistance/energy-assistance-program/apply.jsp',
        supportedTopic: 'Heating and electric bill assistance',
      },
      {
        organization: 'Minnesota Public Utilities Commission',
        title: 'Minnesota Public Utilities Commission',
        name: 'Minnesota Public Utilities Commission',
        url: 'https://mn.gov/puc/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  iowa: {
    slug: 'iowa',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 832, avgMonthlyBill: 111.54, customers: 1_448_818 },
    heating: { electricity: 16, naturalGas: 71, propane: 13 },
    usageNote:
      'Iowa homes use close to the national average amount of electricity, but a lower price keeps bills about $31 a month below the U.S. average. About one in eight homes heats with propane.',
    priceSetting: {
      heading: 'Who Sets Your Price in Iowa',
      paragraphs: [
        'MidAmerican Energy and Alliant Energy serve most homes, under rates set by the Iowa Utilities Commission (called the Iowa Utilities Board until 2024).',
        'Municipal utilities and electric cooperatives serve many towns and rural areas and set their own rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Check which utility and rate zone you are in. MidAmerican and Alliant rates differ, and so do rates for co-op and municipal customers.',
      'Look for the energy adjustment clause. It passes fuel and purchased power costs through to customers. Much of Iowa’s power now comes from wind, which has no fuel cost.',
      'If you heat with propane, budget for it separately from the electric bill.',
    ],
    billHelp: [
      {
        name: 'Low-Income Home Energy Assistance Program',
        description:
          'Heating bill help from Iowa Health and Human Services, applied for through local community action agencies.',
        url: 'https://hhs.iowa.gov/assistance-programs/housing-rent-assistance/low-income-home-energy-assistance',
      },
      {
        name: 'Iowa Utilities Commission',
        description: 'Takes complaints about regulated utilities.',
        url: 'https://iuc.iowa.gov/',
      },
    ],
    protections: [
      'From November 1 to April 1, households that qualify for energy assistance are protected from shutoff, and no residential customer may be disconnected when the temperature is 20°F or below.',
      'A serious health condition can postpone a shutoff for 30 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Iowa Health and Human Services',
        title: 'Low-Income Home Energy Assistance',
        name: 'Iowa HHS: Low-Income Home Energy Assistance',
        url: 'https://hhs.iowa.gov/assistance-programs/housing-rent-assistance/low-income-home-energy-assistance',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Iowa Utilities Commission',
        title: 'Iowa Utilities Commission',
        name: 'Iowa Utilities Commission',
        url: 'https://iuc.iowa.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  kansas: {
    slug: 'kansas',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 876, avgMonthlyBill: 123.9, customers: 1_317_095 },
    heating: { electricity: 21, naturalGas: 71, propane: 6 },
    usageNote:
      'Kansas homes use about the national average amount of electricity. Most heat with natural gas, so summer air conditioning brings the highest electric bills.',
    priceSetting: {
      heading: 'Who Sets Your Price in Kansas',
      paragraphs: [
        'Evergy serves most homes in the Kansas City area, Topeka and Wichita, under rates set by the Kansas Corporation Commission.',
        'Electric cooperatives and city utilities serve much of rural and western Kansas. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Evergy charges more per kWh in summer, so the same usage costs more from June to September.',
      'Look for the energy cost adjustment line. It passes through fuel and purchased power costs separately from base rates.',
      'If you are a co-op member, check your co-op’s rate notices. Co-op rates are not set by the Commission in the same way.',
    ],
    billHelp: [
      {
        name: 'Low Income Energy Assistance Program (LIEAP)',
        description:
          'A yearly heating benefit from the Department for Children and Families. Call 1-888-369-4777.',
        url: 'https://www.dcf.ks.gov/services/ees/Pages/EnergyAssistance.aspx',
      },
      {
        name: 'Kansas Corporation Commission',
        description:
          'Its Office of Public Affairs and Consumer Protection takes utility complaints.',
        url: 'https://www.kcc.ks.gov/',
      },
    ],
    protections: [
      'Under the Cold Weather Rule, from November 1 to March 31, regulated utilities may not disconnect service when the forecast is 35°F or below, and must offer a payment plan.',
      'Shutoffs can be delayed when losing service would be especially dangerous to someone’s health.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Kansas Department for Children and Families',
        title: 'Energy Assistance',
        name: 'Kansas DCF: Low Income Energy Assistance Program',
        url: 'https://www.dcf.ks.gov/services/ees/Pages/EnergyAssistance.aspx',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Kansas Corporation Commission',
        title: 'Kansas Corporation Commission',
        name: 'Kansas Corporation Commission',
        url: 'https://www.kcc.ks.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  nebraska: {
    slug: 'nebraska',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 956, avgMonthlyBill: 110.28, customers: 905_415 },
    heating: { electricity: 24, naturalGas: 69 },
    usageNote:
      'Nebraska homes use about 11% more electricity than average, but one of the lowest prices in the country kept the average bill about $32 a month below the U.S. figure in 2024.',
    priceSetting: {
      heading: 'Who Sets Your Price in Nebraska',
      paragraphs: [
        'Nebraska is the only state where every home is served by a publicly owned utility: public power districts, city utilities or cooperatives. The largest are the Omaha Public Power District, Lincoln Electric System and the Nebraska Public Power District.',
        'Rates are set by each utility’s elected board or city council, not by a state commission, so rate changes are decided at public board meetings.',
      ],
    },
    billChecks: [
      'Check your utility’s summer and winter rates. OPPD and other districts charge more per kWh in summer.',
      'Rate changes are approved at public board meetings and often take effect in January, so watch for notices in the fall.',
      'If you heat with electricity, ask your utility whether it has a lower winter rate for electric heat.',
    ],
    billHelp: [
      {
        name: 'Low Income Home Energy Assistance (LIHEAP)',
        description:
          'Heating, cooling and crisis help from the Department of Health and Human Services. Apply through ACCESSNebraska.',
        url: 'https://dhhs.ne.gov/Pages/Energy-Assistance.aspx',
      },
      {
        name: 'Other Nebraska assistance programs',
        description:
          'The federal LIHEAP Clearinghouse lists utility and charity programs in Nebraska. Because your utility is publicly owned, you can also raise billing concerns with its board.',
        url: 'https://liheapch.acf.gov/profiles/Nebraska.htm',
      },
    ],
    protections: [
      'Nebraska has no statewide seasonal shutoff ban, but households get a 30-day extension before a winter shutoff.',
      'Sick or disabled customers can get a one-time 30-day extension with a doctor’s note.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Nebraska Department of Health and Human Services',
        title: 'Low Income Home Energy Assistance (LIHEAP)',
        name: 'Nebraska DHHS: Energy Assistance',
        url: 'https://dhhs.ne.gov/Pages/Energy-Assistance.aspx',
        supportedTopic: 'Heating, cooling and crisis assistance',
      },
    ],
  },

  'south-dakota': {
    slug: 'south-dakota',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 994, avgMonthlyBill: 127.81, customers: 433_548 },
    heating: { electricity: 25, naturalGas: 58, propane: 14 },
    usageNote:
      'South Dakota homes use about 15% more electricity than average, and 14% heat with propane, more than three times the national share. A lower price keeps the average bill below the U.S. figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in South Dakota',
      paragraphs: [
        'Black Hills Energy, NorthWestern Energy, Xcel Energy, Otter Tail Power and MidAmerican Energy serve many homes, under rates set by the South Dakota Public Utilities Commission.',
        'Rural electric cooperatives and municipal utilities serve a large share of the state and set their own rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Check which utility serves you. Rates differ widely between the investor-owned utilities, co-ops and city utilities.',
      'Look for the fuel and purchased power adjustment line, which changes separately from base rates.',
      'If you heat with propane, budget for it separately. It will not appear on your electric bill.',
    ],
    billHelp: [
      {
        name: 'Low Income Energy Assistance Program',
        description:
          'Heating bill help from the Department of Social Services. Call 1-800-233-8503.',
        url: 'https://dss.sd.gov/economicassistance/energyassistance/',
      },
      {
        name: 'South Dakota Public Utilities Commission',
        description: 'Takes complaints about regulated utilities.',
        url: 'https://puc.sd.gov/',
      },
    ],
    protections: [
      'South Dakota has no seasonal shutoff ban. The main protection is a 30-day delay on winter shutoffs.',
      'A doctor’s note also delays a shutoff by 30 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'South Dakota Department of Social Services',
        title: 'Energy Assistance',
        name: 'South Dakota DSS: Energy Assistance',
        url: 'https://dss.sd.gov/economicassistance/energyassistance/',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'South Dakota Public Utilities Commission',
        title: 'South Dakota Public Utilities Commission',
        name: 'South Dakota Public Utilities Commission',
        url: 'https://puc.sd.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  'north-dakota': {
    slug: 'north-dakota',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_029, avgMonthlyBill: 118.38, customers: 397_839 },
    heating: { electricity: 34, naturalGas: 46, propane: 15, fuelOil: 4 },
    usageNote:
      'North Dakota homes use about 19% more electricity than average, partly because a third heat with electricity through long, cold winters. One of the lowest prices in the country keeps the average bill below the U.S. figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in North Dakota',
      paragraphs: [
        'Xcel Energy, Montana-Dakota Utilities and Otter Tail Power serve many homes, under rates set by the North Dakota Public Service Commission.',
        'Rural electric cooperatives serve most of the state’s land area and set their own rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Ask your utility or co-op whether it offers an off-peak or dual-fuel rate for electric heat. Many North Dakota co-ops have them.',
      'Compare January kWh with last year. A colder winter changes an electric-heat bill more than any rate change.',
      'Look for the fuel and purchased power adjustment line, which changes separately from base rates.',
    ],
    billHelp: [
      {
        name: 'Low Income Home Energy Assistance Program (LIHEAP)',
        description:
          'Heating bill help from North Dakota Health and Human Services. Call 1-800-755-2716.',
        url: 'https://www.hhs.nd.gov/applyforhelp/liheap',
      },
      {
        name: 'North Dakota Public Service Commission',
        description: 'Takes complaints about regulated utilities.',
        url: 'https://psc.nd.gov/',
      },
    ],
    protections: [
      'North Dakota has no seasonal shutoff ban. Customers can enter a payment plan, and there are protections for people who are 65 or older, have a disability or have an emergency medical problem.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'North Dakota Health and Human Services',
        title: 'Low Income Home Energy Assistance Program (LIHEAP)',
        name: 'North Dakota HHS: LIHEAP',
        url: 'https://www.hhs.nd.gov/applyforhelp/liheap',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'North Dakota Public Service Commission',
        title: 'North Dakota Public Service Commission',
        name: 'North Dakota Public Service Commission',
        url: 'https://psc.nd.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },
};
