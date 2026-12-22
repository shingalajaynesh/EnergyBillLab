import {
  EIA_AVERAGE_BILL_SOURCE,
  EIA_HEATING_FUEL_SOURCE,
  GUIDES_REVIEWED_AT,
  LIHEAP_DISCONNECT_SOURCE,
  type StateGuide,
} from './shared';

const BASE_SOURCES = [EIA_AVERAGE_BILL_SOURCE, EIA_HEATING_FUEL_SOURCE, LIHEAP_DISCONNECT_SOURCE];

export const SOUTH_STATE_GUIDES: Record<string, StateGuide> = {
  georgia: {
    slug: 'georgia',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_074, avgMonthlyBill: 151.25, customers: 4_815_501 },
    heating: { electricity: 46, naturalGas: 47, propane: 5 },
    usageNote:
      'Georgia homes use about 24% more electricity than the U.S. average, mostly for long summers of air conditioning. Homes are split almost evenly between electric and natural gas heat.',
    priceSetting: {
      heading: 'Who Sets Your Price in Georgia',
      paragraphs: [
        'Georgia Power is the largest utility, and the Georgia Public Service Commission sets its rates. In 2025 the Commission approved a plan to keep Georgia Power’s base rates unchanged through at least 2028. Other charges, such as fuel costs, can still change.',
        'Electric membership cooperatives (EMCs) and city utilities serve much of the rest of the state and set their own rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Georgia Power charges more per kWh in the summer months (June to September), so expect the same usage to cost more then than in spring or fall.',
      'Look for the fuel cost line. It changes separately from base rates, so a bill can rise even while base rates are frozen.',
      'If you are an EMC member, check your co-op’s rate schedule and board meeting notices for rate changes.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating and cooling bill help from the Department of Human Services, applied for through local community action agencies. Seniors 65 and older and homebound households can usually apply first each season.',
        url: 'https://dfcs.georgia.gov/low-income-home-energy-assistance-program-liheap',
      },
      {
        name: 'Georgia Public Service Commission',
        description:
          'Explains your disconnection rights and handles complaints about Georgia Power and other regulated utilities.',
        url: 'https://psc.ga.gov/about-the-psc/consumer-corner/electric/consumer-rights/electric-disconnection/',
      },
    ],
    protections: [
      'Regulated utilities limit shutoffs from November 15 to March 15 and when the forecast is 32°F or below, and in summer when the forecast is 98°F or above.',
      'Customers with documented medical conditions have extra protection.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Georgia Public Service Commission',
        title: 'Electric Disconnection',
        name: 'Georgia PSC: Electric Disconnection Rights',
        url: 'https://psc.ga.gov/about-the-psc/consumer-corner/electric/consumer-rights/electric-disconnection/',
        supportedTopic: 'Disconnection rules and consumer rights',
      },
      {
        organization: 'Georgia Department of Human Services',
        title: 'Low Income Home Energy Assistance Program (LIHEAP)',
        name: 'Georgia DHS: LIHEAP',
        url: 'https://dfcs.georgia.gov/low-income-home-energy-assistance-program-liheap',
        supportedTopic: 'Heating and cooling bill assistance',
      },
    ],
  },

  'north-carolina': {
    slug: 'north-carolina',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_015, avgMonthlyBill: 143.5, customers: 5_067_762 },
    heating: { electricity: 62, naturalGas: 29, propane: 4 },
    usageNote:
      'About six in ten North Carolina homes heat with electricity, mostly with heat pumps. That gives many households two bill peaks a year, one for summer cooling and one for winter heating.',
    priceSetting: {
      heading: 'Who Sets Your Price in North Carolina',
      paragraphs: [
        'Duke Energy Carolinas, Duke Energy Progress and Dominion Energy North Carolina serve most homes, under rates set by the North Carolina Utilities Commission.',
        'Electric cooperatives and about 70 city-owned utilities serve the rest and set their own rates. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Check which Duke company serves you. Duke Energy Carolinas and Duke Energy Progress have separate rates, so a neighbor in another area can pay a different price.',
      'Look for the fuel and storm recovery charges. They are set in separate Commission cases and can change between base rate cases.',
      'On a heat pump, compare January kWh with last year. A big jump can mean the backup heat strips are running more than they should.',
    ],
    billHelp: [
      {
        name: 'Low Income Energy Assistance and Crisis Intervention',
        description:
          'The Low Income Energy Assistance Program (LIEAP) pays a yearly heating benefit, and the Crisis Intervention Program helps households in a heating or cooling emergency. Apply through your county Department of Social Services.',
        url: 'https://www.ncdhhs.gov/divisions/social-services/energy-assistance/low-income-energy-assistance-lieap',
      },
      {
        name: 'North Carolina Utilities Commission',
        description: 'Sets regulated utility rates and takes consumer complaints.',
        url: 'https://www.ncuc.gov/',
      },
    ],
    protections: [
      'From November 1 to March 31, households with an elderly or disabled member that are eligible for crisis assistance cannot be shut off if they agree to a payment plan they can afford.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'North Carolina Department of Health and Human Services',
        title: 'Low Income Energy Assistance (LIEAP)',
        name: 'NC DHHS: Low Income Energy Assistance',
        url: 'https://www.ncdhhs.gov/divisions/social-services/energy-assistance/low-income-energy-assistance-lieap',
        supportedTopic: 'Heating and crisis assistance',
      },
      {
        organization: 'North Carolina Utilities Commission',
        title: 'North Carolina Utilities Commission',
        name: 'North Carolina Utilities Commission',
        url: 'https://www.ncuc.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  virginia: {
    slug: 'virginia',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_032, avgMonthlyBill: 148.77, customers: 3_654_481 },
    heating: { electricity: 50, naturalGas: 36, propane: 5, fuelOil: 4 },
    usageNote:
      'Half of Virginia homes heat with electricity, and summers are long and humid, so electric use runs about 20% above the national average.',
    priceSetting: {
      heading: 'Who Sets Your Price in Virginia',
      paragraphs: [
        'Dominion Energy Virginia serves most homes, and Appalachian Power serves much of the southwest. The State Corporation Commission sets their rates.',
        'Electric cooperatives serve many rural areas, and a few cities run their own utilities. Most Virginia households buy their electricity from their local utility.',
      ],
    },
    billChecks: [
      'Look for the rider charges listed under your base rate. Dominion recovers the cost of new generation and grid projects through separate riders the Commission approves one by one.',
      'Check the fuel factor. It is reset by the Commission and can raise or lower bills without a base rate change.',
      'If you heat with a heat pump, compare winter kWh with the same month last year to spot backup heat running too often.',
    ],
    billHelp: [
      {
        name: 'Energy Assistance Program',
        description:
          'Heating, cooling and crisis assistance from the Virginia Department of Social Services.',
        url: 'https://www.dss.virginia.gov/benefit/ea/',
      },
      {
        name: 'State Corporation Commission',
        description: 'Takes complaints about regulated utilities and posts current rate cases.',
        url: 'https://www.scc.virginia.gov/',
      },
    ],
    protections: [
      'Utilities may not shut off service when the forecast within 24 hours is below 32°F or above 92°F.',
      'Telling your utility about a serious medical condition can delay a shutoff by 15 days, and a completed medical certification form delays it at least 30 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Virginia Department of Social Services',
        title: 'Energy Assistance Program',
        name: 'Virginia DSS: Energy Assistance Program',
        url: 'https://www.dss.virginia.gov/benefit/ea/',
        supportedTopic: 'Heating, cooling and crisis assistance',
      },
      {
        organization: 'Virginia State Corporation Commission',
        title: 'Virginia SCC',
        name: 'Virginia State Corporation Commission',
        url: 'https://www.scc.virginia.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  tennessee: {
    slug: 'tennessee',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_154, avgMonthlyBill: 143.32, customers: 3_166_103 },
    heating: { electricity: 60, naturalGas: 35, propane: 3 },
    usageNote:
      'Tennessee homes use about a third more electricity than the U.S. average, and six in ten heat with electricity. A low price per kWh keeps the average bill near the national figure despite the high usage.',
    priceSetting: {
      heading: 'Who Sets Your Price in Tennessee',
      paragraphs: [
        'Almost all Tennessee homes get power that is generated by the Tennessee Valley Authority (TVA), a federal agency. TVA sells it to local power companies, such as Memphis Light, Gas and Water, Nashville Electric Service, EPB in Chattanooga and the Knoxville Utilities Board, which deliver it to homes.',
        'Local power companies set their retail rates within rules set by TVA. The Tennessee Public Utility Commission does not regulate them, so questions about rates go to your power company’s board.',
      ],
    },
    billChecks: [
      'Look for the fuel cost adjustment. TVA changes it every month to pass on its fuel and purchased power costs, which is why bills move even when rates do not.',
      'Some local power companies charge different rates in summer, winter and the mild months in between, so compare the same month year to year.',
      'If you heat with electricity, check the January bill against last year. Heat pump backup heat can double usage in a cold snap.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating and cooling bill help run by the Tennessee Housing Development Agency through local agencies.',
        url: 'https://thda.org/help-for-homeowners/energy-assistance-programs/low-income-home-energy-assistance-program-liheap',
      },
      {
        name: 'Your local power company',
        description:
          'Ask about payment arrangements, budget billing and any local assistance funds. Some also run round-up funds that help neighbors pay their bills.',
        url: 'https://www.tn.gov/tpuc.html',
      },
    ],
    protections: [
      'Tennessee has no statewide seasonal shutoff rule for electricity. Each local power company sets its own disconnection policy, so ask yours what protections it offers in extreme weather or for medical needs.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Tennessee Housing Development Agency',
        title: 'Low Income Home Energy Assistance Program (LIHEAP)',
        name: 'THDA: LIHEAP',
        url: 'https://thda.org/help-for-homeowners/energy-assistance-programs/low-income-home-energy-assistance-program-liheap',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'Tennessee Public Utility Commission',
        title: 'Tennessee Public Utility Commission',
        name: 'Tennessee Public Utility Commission',
        url: 'https://www.tn.gov/tpuc.html',
        supportedTopic: 'State utility regulation',
      },
    ],
  },

  'south-carolina': {
    slug: 'south-carolina',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_050, avgMonthlyBill: 149.51, customers: 2_581_882 },
    heating: { electricity: 64, naturalGas: 28, propane: 5 },
    usageNote:
      'Nearly two-thirds of South Carolina homes heat with electricity, and summers are long and hot. That keeps electric use about 22% above the national average year-round.',
    priceSetting: {
      heading: 'Who Sets Your Price in South Carolina',
      paragraphs: [
        'Dominion Energy South Carolina, Duke Energy Carolinas and Duke Energy Progress serve many homes, under rates set by the South Carolina Public Service Commission. The Office of Regulatory Staff represents the public in their rate cases.',
        'Santee Cooper, the state-owned utility, and electric cooperatives serve much of the rest. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Check which utility and rate schedule you are on. Rates differ between Dominion, the two Duke companies, Santee Cooper and the co-ops.',
      'Look for fuel and storm cost charges. They are set separately from base rates and can change between rate cases.',
      'Budget billing spreads summer and winter peaks across the year. Ask your utility how it settles up the difference.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating and cooling bill help from the Office of Economic Opportunity, applied for through local community action agencies.',
        url: 'https://oeo.sc.gov/managedsites/prd/oeo/liheap.html',
      },
      {
        name: 'South Carolina Public Service Commission',
        description: 'Takes complaints about regulated utilities and posts rate case information.',
        url: 'https://www.psc.sc.gov/',
      },
    ],
    protections: [
      'South Carolina has no statewide seasonal shutoff rule. Customers with special medical needs can get a certificate that keeps service on while they pay in installments.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'South Carolina Office of Economic Opportunity',
        title: 'Low-Income Home Energy Assistance Program (LIHEAP)',
        name: 'SC Office of Economic Opportunity: LIHEAP',
        url: 'https://oeo.sc.gov/managedsites/prd/oeo/liheap.html',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'South Carolina Public Service Commission',
        title: 'South Carolina Public Service Commission',
        name: 'South Carolina Public Service Commission',
        url: 'https://www.psc.sc.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  alabama: {
    slug: 'alabama',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_143, avgMonthlyBill: 173.5, customers: 2_398_172 },
    heating: { electricity: 64, naturalGas: 28, propane: 5 },
    usageNote:
      'Alabama had the second-highest average electric bill in the lower 48 states in 2024, after Connecticut. Homes use about a third more electricity than the U.S. average, and nearly two-thirds heat with electricity.',
    priceSetting: {
      heading: 'Who Sets Your Price in Alabama',
      paragraphs: [
        'Alabama Power serves most of the state, under rates set by the Alabama Public Service Commission.',
        'In north Alabama, many homes are served by local utilities that buy power from the Tennessee Valley Authority, such as Huntsville Utilities. Electric cooperatives serve many rural areas. These set their own rates, and there is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Alabama Power’s standard residential rate has separate summer and winter prices, so compare the same month year to year.',
      'Look at the energy cost line. Alabama Power adjusts it for fuel costs separately from base rates.',
      'If you are served by a TVA-supplied utility, its bill includes a monthly fuel cost adjustment set by TVA.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating and cooling bill help from the Alabama Department of Economic and Community Affairs, applied for through community action agencies.',
        url: 'https://adeca.alabama.gov/liheap/',
      },
      {
        name: 'Alabama Public Service Commission',
        description: 'Takes complaints about Alabama Power and other regulated utilities.',
        url: 'https://psc.alabama.gov/file-a-complaint/',
      },
    ],
    protections: [
      'Regulated utilities may not shut off service when the temperature is 32°F or below.',
      'Each utility must follow rules for customers whose life or health would be threatened by a shutoff, or who need special consideration because of age or disability.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Alabama Department of Economic and Community Affairs',
        title: 'Low Income Home Energy Assistance Program',
        name: 'ADECA: LIHEAP',
        url: 'https://adeca.alabama.gov/liheap/',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'Alabama Public Service Commission',
        title: 'Alabama Public Service Commission',
        name: 'Alabama Public Service Commission',
        url: 'https://psc.alabama.gov/',
        supportedTopic: 'Regulated utility rates and complaints',
      },
    ],
  },

  louisiana: {
    slug: 'louisiana',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_202, avgMonthlyBill: 140.96, customers: 2_147_745 },
    heating: { electricity: 62, naturalGas: 33 },
    usageNote:
      'Louisiana homes used more electricity than homes in any other state in 2024, about 39% above the U.S. average. One of the lowest prices per kWh keeps the average bill below the national figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in Louisiana',
      paragraphs: [
        'Entergy Louisiana, Cleco and SWEPCO serve many homes, under rates set by the Louisiana Public Service Commission. Electric cooperatives serve much of the rest.',
        'New Orleans is different: the City Council, not the state commission, regulates Entergy New Orleans. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the fuel adjustment charge. Most Louisiana power comes from natural gas plants, so this line rises and falls with gas prices.',
      'Check for storm recovery charges. Utilities can add separate charges to recover hurricane repair costs after the Commission or City Council approves them.',
      'Compare August kWh with last year. Cooling drives most of the bill, so a hotter summer changes it more than any rate change does.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating and cooling bill help from the Louisiana Housing Corporation, applied for through local agencies.',
        url: 'https://www.lhc.la.gov/energy-assistance',
      },
      {
        name: 'Louisiana Public Service Commission',
        description: 'Takes complaints about regulated utilities outside New Orleans.',
        url: 'https://lpsc.louisiana.gov/',
      },
    ],
    protections: [
      'Regulated utilities may not shut off service when the temperature is 32°F or below, or when the National Weather Service has issued a heat warning.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Louisiana Housing Corporation',
        title: 'Energy Assistance',
        name: 'Louisiana Housing Corporation: Energy Assistance',
        url: 'https://www.lhc.la.gov/energy-assistance',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'Louisiana Public Service Commission',
        title: 'Louisiana Public Service Commission',
        name: 'Louisiana Public Service Commission',
        url: 'https://lpsc.louisiana.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  kentucky: {
    slug: 'kentucky',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_047, avgMonthlyBill: 133.81, customers: 2_077_215 },
    heating: { electricity: 49, naturalGas: 43, propane: 4 },
    usageNote:
      'Kentucky homes use about 21% more electricity than average, and about half heat with electricity. A price below the national average keeps the typical bill under the U.S. figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in Kentucky',
      paragraphs: [
        'Louisville Gas and Electric, Kentucky Utilities, Kentucky Power and Duke Energy Kentucky serve many homes, under rates set by the Kentucky Public Service Commission. Electric cooperatives serve much of the rest, and the Commission also oversees most of their rates.',
        'In western Kentucky, some homes are served by local utilities that buy power from the Tennessee Valley Authority. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the fuel adjustment clause charge. It passes through fuel costs month by month, separately from base rates.',
      'Check for an environmental surcharge. Several Kentucky utilities recover the cost of pollution controls on coal plants through this separate line.',
      'If you heat with electricity, compare January kWh with last year before assuming rates went up.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Subsidy and crisis heating help from the Cabinet for Health and Family Services, applied for through community action agencies.',
        url: 'https://chfs.ky.gov/agencies/dcbs/dfs/pdb/Pages/liheap.aspx',
      },
      {
        name: 'Kentucky Public Service Commission',
        description: 'Takes complaints about regulated utilities and cooperatives.',
        url: 'https://psc.ky.gov/',
      },
    ],
    protections: [
      'Kentucky has no statewide seasonal shutoff ban, but a medical certificate can stop a shutoff for a period when losing service would endanger someone’s health.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Kentucky Cabinet for Health and Family Services',
        title: 'Low Income Home Energy Assistance Program (LIHEAP)',
        name: 'Kentucky CHFS: LIHEAP',
        url: 'https://chfs.ky.gov/agencies/dcbs/dfs/pdb/Pages/liheap.aspx',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Kentucky Public Service Commission',
        title: 'Kentucky Public Service Commission',
        name: 'Kentucky Public Service Commission',
        url: 'https://psc.ky.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  oklahoma: {
    slug: 'oklahoma',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_079, avgMonthlyBill: 132.05, customers: 1_878_818 },
    heating: { electricity: 39, naturalGas: 52 },
    usageNote:
      'Oklahoma homes use about 25% more electricity than average, driven by hot summers. A price well below the national average keeps the typical bill under the U.S. figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in Oklahoma',
      paragraphs: [
        'OG&E and Public Service Company of Oklahoma (PSO) serve most homes in the larger cities, under rates set by the Oklahoma Corporation Commission.',
        'Electric cooperatives serve much of rural Oklahoma, and some towns run their own utilities. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the fuel adjustment line. Most Oklahoma power comes from natural gas plants, so this charge follows gas prices.',
      'OG&E and PSO offer optional plans that charge more at peak times. They help only if you can shift use away from summer afternoons.',
      'Compare July and August kWh with last year. Cooling drives most of the summer bill.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating, cooling and crisis help from the Oklahoma Department of Human Services.',
        url: 'https://oklahoma.gov/okdhs/services/liheap/utilityservicesliheapmain.html',
      },
      {
        name: 'Oklahoma Corporation Commission',
        description: 'Its Public Utility Division takes complaints about regulated utilities.',
        url: 'https://oklahoma.gov/occ.html',
      },
    ],
    protections: [
      'Regulated utilities may not shut off service when the forecast is below 32°F or above 101°F.',
      'A doctor’s note certifying a life-threatening situation delays a shutoff by 30 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Oklahoma Department of Human Services',
        title: 'LIHEAP',
        name: 'Oklahoma Human Services: LIHEAP',
        url: 'https://oklahoma.gov/okdhs/services/liheap/utilityservicesliheapmain.html',
        supportedTopic: 'Heating, cooling and crisis assistance',
      },
      {
        organization: 'Oklahoma Corporation Commission',
        title: 'Oklahoma Corporation Commission',
        name: 'Oklahoma Corporation Commission',
        url: 'https://oklahoma.gov/occ.html',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  arkansas: {
    slug: 'arkansas',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_048, avgMonthlyBill: 129.13, customers: 1_476_944 },
    heating: { electricity: 46, naturalGas: 43, propane: 4 },
    usageNote:
      'Arkansas homes use about 21% more electricity than average, but one of the lower prices per kWh in the country keeps the typical bill below the U.S. figure.',
    priceSetting: {
      heading: 'Who Sets Your Price in Arkansas',
      paragraphs: [
        'Entergy Arkansas is the largest utility, and SWEPCO and OG&E serve parts of the state. The Arkansas Public Service Commission sets their rates.',
        'Electric cooperatives serve a large share of rural Arkansas, and some cities run their own utilities. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the energy cost recovery rider. It passes through fuel and purchased power costs and is reset separately from base rates.',
      'Check whether you are on a co-op or Entergy rate. Co-op rates are set by the co-op board, so ask them about increases.',
      'If you heat with electricity, compare January kWh with last year to see how much the weather, not the rate, changed your bill.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating and cooling bill help applied for through local community action agencies. The federal LIHEAP Clearinghouse lists Arkansas programs and contacts.',
        url: 'https://liheapch.acf.gov/profiles/Arkansas.htm',
      },
      {
        name: 'Arkansas Public Service Commission',
        description:
          'Its Consumer Services office takes complaints about Entergy Arkansas and other regulated utilities.',
        url: 'https://apsc.arkansas.gov/',
      },
    ],
    protections: [
      'Shutoffs are restricted from November 1 to March 31 and when the forecast is 32°F or below or 95°F or above.',
      'Service cannot be shut off to a customer 65 or older or with a disability when 95°F is forecast for the next day.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'LIHEAP Clearinghouse (U.S. Department of Health and Human Services)',
        title: 'Arkansas State Low-Income Energy Profile',
        name: 'LIHEAP Clearinghouse: Arkansas Energy Assistance Profile',
        url: 'https://liheapch.acf.gov/profiles/Arkansas.htm',
        supportedTopic: 'Arkansas energy assistance programs',
      },
    ],
  },

  mississippi: {
    slug: 'mississippi',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_156, avgMonthlyBill: 154.83, customers: 1_340_459 },
    heating: { electricity: 56, naturalGas: 32, propane: 10 },
    usageNote:
      'Mississippi homes use about a third more electricity than the U.S. average, and the average bill is higher too. About one in ten homes heats with propane, more than double the national share.',
    priceSetting: {
      heading: 'Who Sets Your Price in Mississippi',
      paragraphs: [
        'Entergy Mississippi and Mississippi Power serve many homes, under rates set by the Mississippi Public Service Commission.',
        'Electric cooperatives serve much of the state, and in northern Mississippi some local utilities buy their power from the Tennessee Valley Authority. There is no retail electric choice for homes.',
      ],
    },
    billChecks: [
      'Look for the fuel adjustment or energy cost line. It changes with fuel prices, separately from base rates.',
      'If a TVA-supplied utility serves you, the monthly fuel cost adjustment set by TVA will appear on your bill.',
      'Compare summer kWh with last year. Cooling is the biggest part of most Mississippi bills.',
    ],
    billHelp: [
      {
        name: 'LIHEAP',
        description:
          'Heating and cooling bill help from the Mississippi Department of Human Services, applied for through community action agencies.',
        url: 'https://www.mdhs.ms.gov/community-services/',
      },
      {
        name: 'Mississippi Public Service Commission',
        description: 'Takes complaints about regulated utilities.',
        url: 'https://www.psc.ms.gov/',
      },
    ],
    protections: [
      'Shutoffs are restricted from December 1 to March 31. Electric and gas service may not be shut off on days with a freeze warning, and electric service may not be shut off during an excessive heat warning.',
      'A doctor’s note certifying a life-threatening situation extends the shutoff date by 60 days.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'Mississippi Department of Human Services',
        title: 'Community Services',
        name: 'Mississippi DHS: Community Services (LIHEAP)',
        url: 'https://www.mdhs.ms.gov/community-services/',
        supportedTopic: 'Heating and cooling bill assistance',
      },
      {
        organization: 'Mississippi Public Service Commission',
        title: 'Mississippi Public Service Commission',
        name: 'Mississippi Public Service Commission',
        url: 'https://www.psc.ms.gov/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },

  'west-virginia': {
    slug: 'west-virginia',
    reviewedAt: GUIDES_REVIEWED_AT,
    household: { avgMonthlyKwh: 1_027, avgMonthlyBill: 154.76, customers: 866_456 },
    heating: { electricity: 45, naturalGas: 43 },
    usageNote:
      'West Virginia homes use about 19% more electricity than average, and nearly half heat with electricity. The average bill was about $12 a month above the U.S. average in 2024.',
    priceSetting: {
      heading: 'Who Sets Your Price in West Virginia',
      paragraphs: [
        'Appalachian Power, Mon Power and Potomac Edison serve most homes. The Public Service Commission of West Virginia sets their rates.',
        'There is no retail electric choice for homes. Most of the state’s power has come from coal plants, so the cost of running them feeds into rates.',
      ],
    },
    billChecks: [
      'Look for fuel and purchased power charges. They are reviewed in separate Commission cases and can change between base rate cases.',
      'If you heat with electricity, compare January kWh with last year before assuming rates rose.',
      'Ask your utility about budget billing to smooth out winter peaks.',
    ],
    billHelp: [
      {
        name: 'Low Income Energy Assistance Program (LIEAP)',
        description: 'Heating bill help from the Bureau for Family Assistance.',
        url: 'https://bfa.wv.gov/utility-assistancelieap',
      },
      {
        name: 'Public Service Commission of West Virginia',
        description: 'Takes complaints about regulated utilities.',
        url: 'https://www.psc.state.wv.us/',
      },
    ],
    protections: [
      'Regulated utilities may not shut off service when the temperature is 32°F or below.',
      'In winter, and when someone in the home has a medical condition, a utility must make three extra attempts to contact you before a shutoff.',
    ],
    sources: [
      ...BASE_SOURCES,
      {
        organization: 'West Virginia Bureau for Family Assistance',
        title: 'Utility Assistance / LIEAP',
        name: 'West Virginia BFA: Utility Assistance (LIEAP)',
        url: 'https://bfa.wv.gov/utility-assistancelieap',
        supportedTopic: 'Heating bill assistance',
      },
      {
        organization: 'Public Service Commission of West Virginia',
        title: 'Public Service Commission of West Virginia',
        name: 'Public Service Commission of West Virginia',
        url: 'https://www.psc.state.wv.us/',
        supportedTopic: 'Regulated utility rates',
      },
    ],
  },
};
