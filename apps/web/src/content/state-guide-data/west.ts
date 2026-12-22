import {
  EIA_AVERAGE_BILL_SOURCE,
  EIA_HEATING_FUEL_SOURCE,
  GUIDES_REVIEWED_AT,
  LIHEAP_DISCONNECT_SOURCE,
  type StateGuide,
} from './shared';

const BASE_SOURCES = [EIA_AVERAGE_BILL_SOURCE, EIA_HEATING_FUEL_SOURCE, LIHEAP_DISCONNECT_SOURCE];

export const WEST_STATE_GUIDES: Record<string, StateGuide> = {
  arizona: {
    slug: 'arizona',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_075, avgMonthlyBill: 160.24, customers: 3_134_733 },
    heating: { electricity: 51, naturalGas: 36, propane: 2 },
    usageNote:
      'Arizona homes use about 25% more electricity than the U.S. average, almost all of it driven by air conditioning. Summer bills can be two or three times the size of a spring bill for the same home.',
    priceSetting: {
      heading: 'Who Sets Your Price in Arizona',
      paragraphs: [
        'Arizona Public Service (APS) and Tucson Electric Power (TEP) serve many homes, under rates set by the Arizona Corporation Commission.',
        'Salt River Project (SRP), which serves much of the Phoenix area, is a public power utility. Its elected board, not the Commission, sets its rates. Electric cooperatives serve many rural areas. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Check your plan name. APS, SRP and TEP offer time-of-use and demand plans where late-afternoon and evening use costs much more, so the plan you pick matters as much as the kWh you use.',
      'Pre-cool the house before the on-peak window starts and set the thermostat higher during it.',
      'Compare July and August kWh with last year. Cooling drives most of the variation in Arizona bills.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating and cooling bill help from the Department of Economic Security, applied for through community action agencies. Call 1-866-494-1981.',
        url: 'https://des.az.gov/liheap',
      },
      {
        name: 'Arizona Corporation Commission',
        description:
          'Takes complaints about APS, TEP and other regulated utilities. SRP customers contact SRP directly.',
        url: 'https://efiling.azcc.gov/online-services/utilities-complaint-external',
      },
    ],
    protections: [
      'From June 1 to October 15, regulated electric utilities may not disconnect residential customers for nonpayment. Utilities can instead choose to suspend shutoffs whenever the forecast is above 95°F or below 32°F.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Arizona Department of Economic Security',
        title: 'Low Income Home Energy Assistance Program',
        name: 'Arizona DES: LIHEAP',
        url: 'https://des.az.gov/liheap',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'Arizona Corporation Commission',
        title: 'Arizona Corporation Commission',
        name: 'Arizona Corporation Commission',
        url: 'https://azcc.gov/',
        supportedTopic: 'Regulated utility rates and complaints',
      },
    ],
  },

  washington: {
    slug: 'washington',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 955, avgMonthlyBill: 113.68, customers: 3_368_978 },
    heating: { electricity: 55, naturalGas: 37 },
    usageNote:
      'More than half of Washington homes heat with electricity, so bills peak in winter. Cheap hydropower gave the state one of the lowest prices per kWh in 2024, which keeps the average bill below the national figure despite above-average use.',
    priceSetting: {
      heading: 'Who Sets Your Price in Washington',
      paragraphs: [
        'Puget Sound Energy, Avista and Pacific Power are regulated by the Washington Utilities and Transportation Commission.',
        'Many Washington homes are served by public utilities instead, such as Seattle City Light, Tacoma Power, Snohomish County PUD and Clark Public Utilities. Their rates are set by city councils or elected commissioners. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Compare January kWh with last year. Electric heat drives the winter bill, so cold snaps matter more than rate changes.',
      'If you have a heat pump, check whether backup heat runs often in mild weather. That can signal a setting or maintenance problem.',
      'Ask your utility about income-based bill discounts. Puget Sound Energy, for example, offers a Bill Discount Rate.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating bill help from the Department of Commerce, applied for through local agencies.',
        url: 'https://www.commerce.wa.gov/community-opportunities/liheap/',
      },
      {
        name: 'Washington Utilities and Transportation Commission',
        description: 'Takes complaints about Puget Sound Energy, Avista and Pacific Power.',
        url: 'https://www.utc.wa.gov/',
      },
    ],
    protections: [
      'From November 15 to March 15, customers who qualify or apply for energy assistance and enter a payment plan are protected from shutoff of their heating service.',
      'Service may not be disconnected on days when the National Weather Service has issued a heat-related alert for your area. A medical emergency can delay a shutoff for up to 60 days, with one renewal.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Washington State Department of Commerce',
        title: 'Low-Income Home Energy Assistance Program (LIHEAP)',
        name: 'Washington Commerce: LIHEAP',
        url: 'https://www.commerce.wa.gov/community-opportunities/liheap/',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Washington State Legislature',
        title: 'RCW 80.28.068: Low-income discount rates',
        name: 'RCW 80.28.068: Utility Low-Income Discount Rates',
        url: 'https://apps.leg.wa.gov/rcw/default.aspx?cite=80.28.068',
        supportedTopic: 'Income-based utility bill discounts',
      },
    ],
  },

  colorado: {
    slug: 'colorado',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 674, avgMonthlyBill: 100.57, customers: 2_557_732 },
    heating: { electricity: 16, naturalGas: 76, propane: 4 },
    usageNote:
      'Three in four Colorado homes heat with natural gas, and dry summers mean many homes need little air conditioning. The average home uses about 22% less electricity than the U.S. average and paid one of the lowest average bills in 2024.',
    priceSetting: {
      heading: 'Who Sets Your Price in Colorado',
      paragraphs: [
        'Xcel Energy and Black Hills Energy serve many homes, under rates set by the Colorado Public Utilities Commission.',
        'Colorado Springs Utilities, Fort Collins Utilities and other city utilities, along with electric cooperatives, serve much of the rest and set their own rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'If Xcel Energy serves you, check your rate name. Many Xcel homes in Colorado are now on time-of-use pricing, where weekday afternoon and evening use costs more.',
      'Look for the electric commodity adjustment. It passes through fuel and purchased power costs and changes separately from base rates.',
      'If you are adding a heat pump or EV, ask your utility about rebates and special rates before you install.',
    ],
    billHelp: [
      {
        name: 'Low-income Energy Assistance Program (LEAP)',
        description:
          'Heating bill help from the Colorado Department of Human Services, usually open from November through April.',
        url: 'https://cdhs.colorado.gov/leap',
      },
      {
        name: 'Colorado Public Utilities Commission',
        description:
          'Takes complaints about Xcel Energy, Black Hills Energy and other regulated utilities.',
        url: 'https://puc.colorado.gov/',
      },
    ],
    protections: [
      'Regulated utilities may not shut off service when the temperature is 32°F or below or 95°F or above.',
      'A medical certificate from a licensed health care provider postpones a shutoff for 90 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Colorado Department of Human Services',
        title: 'Low-income Energy Assistance Program (LEAP)',
        name: 'Colorado CDHS: LEAP',
        url: 'https://cdhs.colorado.gov/leap',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Colorado Public Utilities Commission',
        title: 'Colorado Public Utilities Commission',
        name: 'Colorado Public Utilities Commission',
        url: 'https://puc.colorado.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  oregon: {
    slug: 'oregon',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 882, avgMonthlyBill: 129.62, customers: 1_868_012 },
    heating: { electricity: 45, naturalGas: 41 },
    usageNote:
      'Almost half of Oregon homes heat with electricity, so bills peak in winter. Use is close to the national average, and the price per kWh is below it.',
    priceSetting: {
      heading: 'Who Sets Your Price in Oregon',
      paragraphs: [
        'Portland General Electric (PGE) and Pacific Power serve most homes, under rates set by the Oregon Public Utility Commission.',
        'City utilities, such as the Eugene Water & Electric Board, along with people’s utility districts and cooperatives, serve the rest. Homes cannot choose an electricity supplier.',
      ],
    },
    billChecks: [
      'Compare January kWh with last year. Electric heat drives the winter bill.',
      'Ask PGE or Pacific Power about their income-qualified bill discount programs, which take a percentage off monthly bills for eligible households.',
      'PGE and Pacific Power offer optional time-of-day plans. They help if you can shift laundry and EV charging away from the evening peak.',
    ],
    billHelp: [
      {
        name: 'Utility bill payment assistance',
        description:
          'Energy assistance from Oregon Housing and Community Services, applied for through local community action agencies.',
        url: 'https://www.oregon.gov/ohcs/energy-weatherization/Pages/utility-bill-payment-assistance.aspx',
      },
      {
        name: 'Oregon Public Utility Commission',
        description: 'Takes complaints about PGE, Pacific Power and other regulated utilities.',
        url: 'https://www.oregon.gov/puc/',
      },
    ],
    protections: [
      'Regulated utilities may not shut off service when the forecast is 32°F or below, during wildfire evacuations, or on days when air quality is poor.',
      'A doctor’s certification of a life-threatening condition can delay a shutoff for up to six months, and it can be renewed.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Oregon Housing and Community Services',
        title: 'Utility Bill Payment Assistance',
        name: 'Oregon OHCS: Utility Bill Payment Assistance',
        url: 'https://www.oregon.gov/ohcs/energy-weatherization/Pages/utility-bill-payment-assistance.aspx',
        supportedTopic: 'Energy bill assistance',
      },
      {
        organization: 'Oregon Public Utility Commission',
        title: 'Oregon Public Utility Commission',
        name: 'Oregon Public Utility Commission',
        url: 'https://www.oregon.gov/puc/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  nevada: {
    slug: 'nevada',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 930, avgMonthlyBill: 139.39, customers: 1_311_755 },
    heating: { electricity: 23, naturalGas: 68 },
    usageNote:
      'Nevada homes use slightly more electricity than average, mostly for summer cooling in the south. Most homes heat with natural gas, so winter electric bills stay lower.',
    priceSetting: {
      heading: 'Who Sets Your Price in Nevada',
      paragraphs: [
        'NV Energy serves most Nevada homes, as Nevada Power in the Las Vegas area and Sierra Pacific Power in the north. The Public Utilities Commission of Nevada sets its rates, and the rates differ between the two areas.',
        'A few rural cooperatives and small utilities serve the rest. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the deferred energy and base tariff energy rate lines. They pass through fuel and purchased power costs and are reset by the Commission separately from base rates.',
      'NV Energy offers optional time-of-use plans in southern Nevada. They help only if you can move use away from summer afternoons and evenings.',
      'Compare July kWh with last year. Air conditioning drives most of the variation.',
    ],
    billHelp: [
      {
        name: 'Energy Assistance Program',
        description:
          'Help with heating and cooling bills from the Division of Welfare and Supportive Services.',
        url: 'https://dwss.nv.gov/Energy/1_Energy_Assistance/',
      },
      {
        name: 'Public Utilities Commission of Nevada',
        description: 'Takes complaints about NV Energy and other regulated utilities.',
        url: 'https://puc.nv.gov/consumers/file-complaint/',
      },
    ],
    protections: [
      'Service may not be shut off in extreme temperatures. In northern Nevada the limits are 20°F or lower for elderly or disabled customers and 15°F or lower for others, and 95°F or higher for elderly or disabled customers and 105°F or higher for others. Southern Nevada uses similar limits.',
      'A medical emergency delays a shutoff for 30 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Nevada Division of Welfare and Supportive Services',
        title: 'Energy Assistance Program',
        name: 'Nevada DWSS: Energy Assistance Program',
        url: 'https://dwss.nv.gov/Energy/1_Energy_Assistance/',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'Public Utilities Commission of Nevada',
        title: 'File a Complaint',
        name: 'PUCN: File a Complaint',
        url: 'https://puc.nv.gov/consumers/file-complaint/',
        supportedTopic: 'Consumer complaints',
      },
    ],
  },

  utah: {
    slug: 'utah',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 774, avgMonthlyBill: 94.57, customers: 1_272_861 },
    heating: { electricity: 13, naturalGas: 86 },
    usageNote:
      'Utah has the highest share of homes heating with natural gas of any state, 86%. Electric bills were the second lowest in the country in 2024, after New Mexico, at about $48 a month below the U.S. average.',
    priceSetting: {
      heading: 'Who Sets Your Price in Utah',
      paragraphs: [
        'Rocky Mountain Power serves most Utah homes, under rates set by the Utah Public Service Commission. The Division of Public Utilities and the Office of Consumer Services take part in rate cases.',
        'City utilities, such as those in Provo, Murray and St. George, and rural cooperatives serve the rest and set their own rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Rocky Mountain Power charges more per kWh in summer and has tiers that cost more above a monthly usage level, so heavy summer use costs more per kWh.',
      'Look for the energy balancing account line. It passes through changes in fuel and purchased power costs.',
      'Ask about the optional time-of-day rate if you can move laundry and EV charging to off-peak hours.',
    ],
    billHelp: [
      {
        name: 'Home Energy Assistance Target (HEAT)',
        description:
          'Utah’s LIHEAP program, run by the Department of Workforce Services through local agencies.',
        url: 'https://jobs.utah.gov/heat/',
      },
      {
        name: 'Utah Division of Public Utilities',
        description: 'Explains customer rights and takes complaints about regulated utilities.',
        url: 'https://dpu.utah.gov/customer-service/faqs/what-are-my-rights-and-responsibilities-as-a-residential-utility-customer/',
      },
    ],
    protections: [
      'From November 15 to March 15, households with a shutoff notice that have applied for assistance and meet at least one hardship condition, such as qualifying for HEAT, a medical emergency, job loss or a large drop in income, are protected from disconnection.',
      'A doctor’s certification delays a shutoff by 30 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Utah Department of Workforce Services',
        title: 'Home Energy Assistance Target (HEAT)',
        name: 'Utah DWS: HEAT Program',
        url: 'https://jobs.utah.gov/heat/',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Utah Division of Public Utilities',
        title: 'Rights and Responsibilities as a Residential Utility Customer',
        name: 'Utah DPU: Residential Customer Rights',
        url: 'https://dpu.utah.gov/customer-service/faqs/what-are-my-rights-and-responsibilities-as-a-residential-utility-customer/',
        supportedTopic: 'Customer rights and complaints',
      },
    ],
  },

  'new-mexico': {
    slug: 'new-mexico',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 654, avgMonthlyBill: 92.88, customers: 936_098 },
    heating: { electricity: 13, naturalGas: 76 },
    usageNote:
      'New Mexico had the lowest average electric bill of any state in 2024, about $49 a month below the U.S. average. Homes use about a quarter less electricity than average, and three in four heat with natural gas.',
    priceSetting: {
      heading: 'Who Sets Your Price in New Mexico',
      paragraphs: [
        'PNM serves the Albuquerque and Santa Fe areas, El Paso Electric serves Las Cruces and the south, and Southwestern Public Service (Xcel Energy) serves the east. The New Mexico Public Regulation Commission sets their rates.',
        'Electric cooperatives serve much of rural New Mexico. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Check which utility serves you. PNM, El Paso Electric and Southwestern Public Service have different rates and summer pricing.',
      'Look for the fuel and purchased power cost adjustment line, which changes separately from base rates.',
      'Compare summer kWh with last year. Evaporative coolers use far less electricity than central air, so a switch shows up clearly on the bill.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description: 'Heating and cooling bill help from the New Mexico Health Care Authority.',
        url: 'https://www.hca.nm.gov/lookingforassistance/low_income_home_energy_assistance_program/',
      },
      {
        name: 'New Mexico Public Regulation Commission',
        description: 'Takes complaints about regulated utilities.',
        url: 'https://www.prc.nm.gov/',
      },
    ],
    protections: [
      'From November 15 to March 15, households that meet LIHEAP eligibility guidelines are protected from shutoff.',
      'People who are chronically or seriously ill have additional protection.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'New Mexico Health Care Authority',
        title: 'Low-Income Home Energy Assistance Program (LIHEAP)',
        name: 'New Mexico HCA: LIHEAP',
        url: 'https://www.hca.nm.gov/lookingforassistance/low_income_home_energy_assistance_program/',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'New Mexico Public Regulation Commission',
        title: 'New Mexico Public Regulation Commission',
        name: 'New Mexico Public Regulation Commission',
        url: 'https://www.prc.nm.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  idaho: {
    slug: 'idaho',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 944, avgMonthlyBill: 108.73, customers: 868_141 },
    heating: { electricity: 26, naturalGas: 61, propane: 6 },
    usageNote:
      'Idaho homes use about 9% more electricity than average, but hydropower helped give Idaho one of the lowest prices per kWh in 2024, so the average bill was about $34 a month below the national figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in Idaho',
      paragraphs: [
        'Idaho Power serves most of southern Idaho, Avista serves the north, and Rocky Mountain Power serves the east. The Idaho Public Utilities Commission sets their rates.',
        'City utilities and electric cooperatives serve the rest. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Idaho Power charges more per kWh in summer and has higher prices for usage above a monthly level, so heavy summer use costs more per kWh.',
      'Look for the power cost adjustment. It changes each year, often on June 1, depending on water conditions for hydropower and fuel costs.',
      'If you heat with electricity, compare January kWh with last year before assuming rates went up.',
    ],
    billHelp: [
      {
        name: 'Heating assistance (LIHEAP)',
        description:
          'Help from the Idaho Department of Health and Welfare, applied for through local community action agencies.',
        url: 'https://healthandwelfare.idaho.gov/services-programs/financial-assistance/home-heating-and-utility-assistance/apply-heating-assistance',
      },
      {
        name: 'Idaho Public Utilities Commission',
        description: 'Takes complaints about regulated utilities.',
        url: 'https://puc.idaho.gov/',
      },
    ],
    protections: [
      'From December 1 to March 31, regulated utilities are limited in shutting off households that declare they cannot pay and have children, elderly or infirm members.',
      'A written certificate from a doctor or public health official postpones a shutoff for 30 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Idaho Department of Health and Welfare',
        title: 'Apply for Heating Assistance',
        name: 'Idaho DHW: Heating Assistance',
        url: 'https://healthandwelfare.idaho.gov/services-programs/financial-assistance/home-heating-and-utility-assistance/apply-heating-assistance',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Idaho Public Utilities Commission',
        title: 'Idaho Public Utilities Commission',
        name: 'Idaho Public Utilities Commission',
        url: 'https://puc.idaho.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  hawaii: {
    slug: 'hawaii',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 495, avgMonthlyBill: 212.12, customers: 446_512 },
    heating: { electricity: 5 },
    usageNote:
      'Hawaii homes use the least electricity of any state, about 43% below the U.S. average, and few need heating at all. Even so, Hawaii had the highest price per kWh and the highest average bill in the country in 2024.',
    priceSetting: {
      heading: 'Who Sets Your Price in Hawaii',
      paragraphs: [
        'Hawaiian Electric serves Oahu, Maui County and Hawaii Island. The Kauai Island Utility Cooperative serves Kauai. The Hawaii Public Utilities Commission regulates both.',
        'Each island has its own grid and its own rates. Much of the power still comes from imported oil, so prices follow world oil markets more closely than anywhere on the mainland.',
      ],
    },
    billChecks: [
      'Look for the energy cost recovery charge. Hawaiian Electric adjusts it every month as fuel and purchased power costs change, so it explains most month-to-month price swings.',
      'Compare your rate with a neighbor’s only if you are on the same island. Oahu, Maui, Lanai, Molokai and Hawaii Island all have different rates.',
      'If you have rooftop solar, check which program you are on. Credits for power sent to the grid differ between programs.',
    ],
    billHelp: [
      {
        name: 'Hawaii Home Energy Assistance Program (H-HEAP)',
        description:
          'Bill payment help from the Department of Human Services, applied for through county community action agencies.',
        url: 'https://humanservices.hawaii.gov/bessd/liheap/',
      },
      {
        name: 'Hawaii Public Utilities Commission',
        description:
          'Takes complaints about Hawaiian Electric and the Kauai Island Utility Cooperative.',
        url: 'https://puc.hawaii.gov/',
      },
    ],
    protections: [
      'Hawaii has no statewide seasonal or weather-based shutoff ban. Contact your utility early to set up a payment arrangement if you fall behind.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Hawaii Department of Human Services',
        title: 'Hawaii Home Energy Assistance Program (H-HEAP)',
        name: 'Hawaii DHS: Home Energy Assistance Program',
        url: 'https://humanservices.hawaii.gov/bessd/liheap/',
        supportedTopic: 'Bill payment assistance',
      },
      {
        organization: 'Hawaii Public Utilities Commission',
        title: 'Hawaii Public Utilities Commission',
        name: 'Hawaii Public Utilities Commission',
        url: 'https://puc.hawaii.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  montana: {
    slug: 'montana',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 852, avgMonthlyBill: 107.91, customers: 557_432 },
    heating: { electricity: 24, naturalGas: 59, propane: 9 },
    usageNote:
      'Montana homes use close to the national average amount of electricity, and most heat with natural gas or propane. The average bill was about $34 a month below the U.S. average in 2024.',
    priceSetting: {
      heading: 'Who Sets Your Price in Montana',
      paragraphs: [
        'NorthWestern Energy serves most of western and central Montana, and Montana-Dakota Utilities serves the east. The Montana Public Service Commission sets their rates.',
        'Rural electric cooperatives serve much of the state’s land area and set their own rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the electric supply cost adjustment. NorthWestern changes it during the year to pass through power costs.',
      'If you heat with propane, budget for it separately. It will not appear on your electric bill.',
      'If you heat with electricity, compare January kWh with last year before assuming rates went up.',
    ],
    billHelp: [
      {
        name: 'Low Income Energy Assistance Program (LIEAP)',
        description:
          'Heating bill help from the Department of Public Health and Human Services, applied for through local agencies.',
        url: 'https://dphhs.mt.gov/hcsd/energyassistance',
      },
      {
        name: 'Montana Public Service Commission',
        description: 'Approves winter shutoffs and takes complaints about regulated utilities.',
        url: 'https://psc.mt.gov/',
      },
    ],
    protections: [
      'From November 1 to April 1, every residential shutoff by a regulated utility must be approved by the Public Service Commission. Households below the federal poverty guidelines, on public assistance, or with elderly or disabled members will not be disconnected.',
      'A doctor’s note confirming a health risk also prevents a shutoff.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Montana Department of Public Health and Human Services',
        title: 'Energy Assistance',
        name: 'Montana DPHHS: Energy Assistance',
        url: 'https://dphhs.mt.gov/hcsd/energyassistance',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Montana Public Service Commission',
        title: 'Montana Public Service Commission',
        name: 'Montana Public Service Commission',
        url: 'https://psc.mt.gov/',
        supportedTopic: 'Regulated utility rates and winter shutoffs',
      },
    ],
  },

  wyoming: {
    slug: 'wyoming',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 863, avgMonthlyBill: 107.65, customers: 286_475 },
    heating: { electricity: 18, naturalGas: 71, propane: 8 },
    usageNote:
      'Wyoming homes use exactly the national average amount of electricity, 863 kWh a month in 2024, but a lower price kept the average bill about $35 a month below the U.S. figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in Wyoming',
      paragraphs: [
        'Rocky Mountain Power, Black Hills Energy (including Cheyenne Light, Fuel and Power) and Montana-Dakota Utilities serve many homes, under rates set by the Wyoming Public Service Commission.',
        'Rural electric cooperatives serve much of the state. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Check which utility serves you. Rocky Mountain Power, Black Hills and the co-ops all have different rates.',
      'Look for the energy cost adjustment line, which passes through fuel and purchased power costs separately from base rates.',
      'If you heat with propane, budget for it separately from the electric bill.',
    ],
    billHelp: [
      {
        name: 'Low Income Energy Assistance Program (LIEAP)',
        description: 'Heating bill help from the Wyoming Department of Family Services.',
        url: 'https://dfs.wyo.gov/assistance-programs/home-utility-assistance/low-income-energy-assistance-program-lieap/',
      },
      {
        name: 'Wyoming Public Service Commission',
        description: 'Takes complaints about regulated utilities.',
        url: 'https://psc.wyo.gov/',
      },
    ],
    protections: [
      'Regulated utilities may not disconnect service when the forecast is below 32°F in the next 48 hours.',
      'There are additional protections for elderly customers and people with disabilities.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Wyoming Department of Family Services',
        title: 'Low Income Energy Assistance Program (LIEAP)',
        name: 'Wyoming DFS: LIEAP',
        url: 'https://dfs.wyo.gov/assistance-programs/home-utility-assistance/low-income-energy-assistance-program-lieap/',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Wyoming Public Service Commission',
        title: 'Wyoming Public Service Commission',
        name: 'Wyoming Public Service Commission',
        url: 'https://psc.wyo.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  alaska: {
    slug: 'alaska',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 578, avgMonthlyBill: 143.54, customers: 298_397 },
    heating: { electricity: 13, naturalGas: 57, fuelOil: 24 },
    usageNote:
      'Alaska homes use about a third less electricity than the U.S. average, because most heat with natural gas or heating oil rather than electricity. The statewide average hides huge differences between the Railbelt cities and rural villages.',
    priceSetting: {
      heading: 'Who Sets Your Price in Alaska',
      paragraphs: [
        'Most Alaskans live on the Railbelt, served by Chugach Electric, Matanuska Electric Association, Golden Valley Electric Association and Homer Electric Association. The Regulatory Commission of Alaska oversees their rates.',
        'Many rural communities run on small diesel-powered grids where electricity costs far more. The state’s Power Cost Equalization program, run by the Alaska Energy Authority, lowers the price residents pay for a set amount of electricity each month in eligible communities.',
      ],
    },
    billChecks: [
      'Look for the fuel and purchased power cost line. Railbelt utilities pass natural gas costs through this charge, so it changes several times a year.',
      'In a rural community, check that the Power Cost Equalization credit appears on your bill.',
      'Compare winter kWh with last year. Long dark winters raise lighting and engine block heater use.',
    ],
    billHelp: [
      {
        name: 'Heating Assistance Program (HAP)',
        description: 'Heating bill help from the Alaska Division of Public Assistance.',
        url: 'https://health.alaska.gov/dpa/Pages/hap/default.aspx',
      },
      {
        name: 'Power Cost Equalization',
        description:
          'Reduces electricity costs for residents of eligible rural communities. Ask your local utility whether you qualify.',
        url: 'https://www.akenergyauthority.org/What-We-Do/Power-Cost-Equalization',
      },
    ],
    protections: [
      'Alaska has no seasonal shutoff ban. If your utility has been told that someone in the home is seriously ill, elderly, disabled or on life support, it must give extra notice before a shutoff.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Alaska Division of Public Assistance',
        title: 'Heating Assistance Program (HAP)',
        name: 'Alaska DPA: Heating Assistance Program',
        url: 'https://health.alaska.gov/dpa/Pages/hap/default.aspx',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Alaska Energy Authority',
        title: 'Power Cost Equalization',
        name: 'Alaska Energy Authority: Power Cost Equalization',
        url: 'https://www.akenergyauthority.org/What-We-Do/Power-Cost-Equalization',
        supportedTopic: 'Rural electricity cost assistance',
      },
    ],
  },
};
