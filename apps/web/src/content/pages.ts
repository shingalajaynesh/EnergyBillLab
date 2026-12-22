import type { PublicRouteHref } from '@/lib/routes';

export type ContentSection = {
  heading: string;
  paragraphs: string[];
  links?: { label: string; href: string }[];
};

export type ContentPage = {
  description: string;
  path: PublicRouteHref;
  title: string;
  updatedAt: string;
  sections: ContentSection[];
  related: PublicRouteHref[];
};

export const contentPages = {
  '/about': {
    title: 'About Energy Bill Lab',
    description:
      'Why Energy Bill Lab exists, who runs it (Jaynesh Shingala), where its numbers come from, and how to report a mistake.',
    path: '/about',
    updatedAt: '2026-12-15',
    related: [
      '/authors/jaynesh-shingala',
      '/methodology',
      '/data-sources',
      '/editorial-policy',
      '/contact',
    ],
    sections: [
      {
        heading: 'Why this site exists',
        paragraphs: [
          'A high electric bill usually raises the same three questions: did my usage go up, did my rate go up, or did something else on the bill change? Most utility statements make that hard to answer, and most search results either sell a plan or repeat the same generic tips.',
          'Energy Bill Lab is built to answer those questions with numbers you can check. Every calculator shows the formula it uses, every rate is tied to a dated government source, and every estimate says what it leaves out.',
        ],
      },
      {
        heading: 'What you can do here',
        paragraphs: [
          'Compare two bills side by side, adjust for a longer or shorter billing cycle, and see how much of the change came from using more electricity versus higher rates, fees, and other charges (Electricity Bill Analyzer).',
          'Work out what a specific appliance costs to run, such as a space heater, window air conditioner, refrigerator, pool pump, or EV charger, using your own wattage, hours, and rate.',
          'Look up the latest average residential electricity price for your state, how it has moved over the last two years, and how it compares with nearby and similar states.',
          'Read plain-language guides on bill line items, time-of-use plans, demand charges, budget billing, net metering, and the appliances that drive most household energy use.',
        ],
      },
      {
        heading: 'Who runs it',
        paragraphs: [
          'Energy Bill Lab is an independent site written, built, and maintained by one person, Jaynesh Shingala. There is no utility, energy retailer, solar installer, or lead-generation company behind it, and no page is paid for or sponsored.',
          'Because the site is run by one person, it covers a deliberately narrow topic, U.S. household electricity and natural gas costs, rather than trying to cover all of personal finance or home improvement.',
        ],
      },
      {
        heading: 'Where the numbers come from',
        paragraphs: [
          'State and national electricity prices come from the U.S. Energy Information Administration (EIA) Electric Power Monthly, which reports average residential revenue per kWh for every state each month. Natural gas prices come from the EIA Natural Gas Monthly. Appliance figures draw on ENERGY STAR and U.S. Department of Energy references.',
          'The EIA publishes with a delay of roughly two months, so the newest rate on this site is always labeled with the month it describes. When a new month is released, state pages, calculator defaults, and the national benchmark are updated together so the site does not quote two different "current" averages.',
          'A state average is not your rate. Your utility adds fixed customer charges, delivery charges, riders, and taxes, and many plans use tiers or time-of-use pricing. The cost-per-kWh calculator shows how to find your own all-in rate from a single bill.',
        ],
      },
      {
        heading: 'What this site is not',
        paragraphs: [
          'Energy Bill Lab is not a utility, an energy supplier, a government agency, or a licensed financial adviser. Results are estimates meant to explain where money goes, not a prediction of your next bill.',
        ],
      },
      {
        heading: 'Corrections and feedback',
        paragraphs: [
          'If a number looks wrong, a formula does not match your bill, or a page is hard to use with a screen reader or keyboard, email Jaynesh Shingala at shingala.jaynesh@gmail.com with the page address and what you expected to see. Confirmed errors are fixed on the page and the page date is updated.',
        ],
      },
    ],
  },
  '/contact': {
    title: 'Contact Energy Bill Lab',
    description:
      'Contact Jaynesh Shingala for site feedback, source corrections, and accessibility inquiries.',
    path: '/contact',
    updatedAt: '2026-07-24',
    related: ['/about', '/accessibility', '/privacy', '/editorial-policy'],
    sections: [
      {
        heading: 'Publisher Contact Details',
        paragraphs: [
          'Energy Bill Lab is published by Jaynesh Shingala.',
          'For general questions, calculation corrections, data-source inquiries, accessibility issues, editorial corrections, media inquiries, or technical site feedback, email: shingala.jaynesh@gmail.com.',
        ],
      },
      {
        heading: 'Inquiry Categories',
        paragraphs: [
          '• General Questions: Feedback on calculators, tools, and site features.',
          '• Calculation & Data Corrections: Reporting discrepancies in formulas or official rate snapshots.',
          '• Accessibility Inquiries: Reporting screen-reader or keyboard navigation issues.',
          '• Media & Research: Inquiries regarding our published state rate benchmarks or methodologies.',
        ],
      },
      {
        heading: 'Correction Guidance',
        paragraphs: [
          'When submitting a correction request, please include: (1) The specific page URL, (2) A description of the issue, (3) The expected correction, and (4) A link to an official supporting dataset (e.g., U.S. EIA or state public utility commission) where applicable.',
          'Please do not send sensitive personal information such as utility account numbers, full street addresses, SSNs, or private payment documents.',
        ],
      },
    ],
  },
  '/methodology': {
    title: 'Methodology',
    description:
      'How Energy Bill Lab explains formulas, assumptions, source dates, and limitations for energy-cost estimates.',
    path: '/methodology',
    updatedAt: '2026-09-29',
    related: ['/data-sources', '/disclaimer', '/tools'],
    sections: [
      {
        heading: 'Estimate-first, not prediction-first',
        paragraphs: [
          'Energy Bill Lab calculations are informational estimates. They are intended to help users understand cost drivers, not to predict a utility bill exactly.',
          'Actual bills can change because of taxes, riders, fuel adjustments, fixed fees, tiered rates, demand charges, weather, occupancy, appliance condition, billing-cycle length, and household behavior.',
        ],
      },
      {
        heading: '3-Tier Data Provenance Framework',
        paragraphs: [
          'To maintain mathematical defensibility and total transparency, all Energy Bill Lab benchmarks, tools, and research reports strictly categorize information into three distinct analytical tiers:',
          '1. Official Source Data: Primary empirical datasets collected by official government agencies and accredited standards organizations. For residential electricity, we source the national average from U.S. EIA Electric Power Monthly Table 5.3 / ES1.A and state benchmarks from Table 5.6.A (Form EIA-861M). For residential natural gas, we source prices exclusively from U.S. EIA Natural Gas Monthly Table 20 (Average price of natural gas sold to residential consumers, by state). Note: Table 20 reports delivered consumer prices, distinct from Table 18 (deliveries to all consumers), Table 19 (citygate), Table 21 (commercial), Table 22 (industrial), and Table 23 (electric power). Equipment ratings reference U.S. Department of Energy (DOE 10 CFR Part 430) and EPA ENERGY STAR criteria.',
          '2. EnergyBillLab Model Assumptions: Explicitly declared engineering and behavioral baseline parameters, such as equipment operating hours, seasonal heating/cooling degree days, appliance duty cycles, coefficient of performance (COP) baselines, water temperature differentials, and household floor area baselines.',
          '3. Derived Calculated Results: Mathematical outputs derived deterministically by applying decimal-safe formulas to the combination of official source inputs and declared model assumptions (e.g., annual kWh consumption totals, monthly operating cost comparisons, multi-state rate impact matrices, and 10-year Total Cost of Ownership lifecycle models).',
        ],
      },
      {
        heading: 'Standardized Heating Energy & Therm Conversions',
        paragraphs: [
          'Natural gas billing structures vary across local utilities. While the EIA reports retail data in dollars per thousand cubic feet ($/Mcf), most local gas utilities bill residential customers in therms or hundred cubic feet (Ccf).',
          'Standardized conversions on Energy Bill Lab use the EIA national average heat-content factor of approximately 1,036 Btu per cubic foot (10.36 therms per Mcf). Derived therm figures are explicit approximations (e.g., ≈ $2.33/therm using EIA average heat-content conversion of 1,036 Btu/cf) rather than an individual customer tariff, as local gas composition and billing factors vary.',
        ],
      },
      {
        heading: 'Validation Lag, Preliminary Data & Revisions Policy',
        paragraphs: [
          'We maintain a transparent distinction between three key dates: (1) Upstream EIA Release Date: when the EIA publishes raw monthly survey tables; (2) EnergyBillLab Import Date: when raw tables are ingested; and (3) EnergyBillLab Validation Date: when data passes automated schema, boundary, and editorial integrity gates.',
          'Initial EIA monthly figures are subject to subsequent revision by the agency. When revised tables are validated, historical records are updated accordingly. Dated analytical insights preserve the empirical snapshot available at publication, while live benchmark tools and calculators read from the latest validated dataset. Missing or withheld observations (marked as "W" or "--" by EIA) are preserved as unavailable and never interpolated or replaced with zero.',
        ],
      },
      {
        heading: 'Formula transparency & decimal-safe arithmetic',
        paragraphs: [
          'Each calculator displays its formula, input units, assumptions, warnings, rounding behavior, and the source of any default rate or appliance value used.',
          'Calculations use explicit unit conversions, decimal-safe arithmetic, and deterministic rounding formulas documented transparently on each tool page.',
        ],
      },
    ],
  },
  '/data-sources': {
    title: 'Data Sources',
    description:
      'Public and official data sources used for Energy Bill Lab rate benchmarks and appliance reference data.',
    path: '/data-sources',
    updatedAt: '2026-12-03',
    related: ['/methodology', '/electricity-rates', '/editorial-policy'],
    sections: [
      {
        heading: 'Official source standards',
        paragraphs: [
          'Energy Bill Lab uses official public datasets for energy rate benchmarks. Residential electricity rates are sourced from the U.S. Energy Information Administration (EIA) Electric Power Monthly Table 5.3 / ES1.A (national residential benchmark) and Table 5.6.A (state residential rates), based on Form EIA-861M monthly retail sales reports. Residential natural gas rates are sourced from EIA Natural Gas Monthly Table 20 (Average price of natural gas sold to residential consumers, by state).',
          'Published rate pages identify the primary source, dataset name, geographic scope, unit, publication date, and the date Energy Bill Lab validated the snapshot.',
        ],
      },
      {
        heading: 'Data validation & integrity',
        paragraphs: [
          'If an upstream import fails or is in transit, the product maintains the last validated snapshot and displays its update date. It does not replace valid information with empty, partial, or invented values.',
          'Data validation gates enforce geographical separation (50 states evaluated separately from the District of Columbia), sector isolation (residential sales isolated from commercial or industrial tariffs), and boundary checks against non-positive numbers.',
        ],
      },
      {
        heading: 'Data update history & snapshot log',
        paragraphs: [
          '• September 2026 Natural Gas Snapshot — EIA Release: November 30, 2026 | Validated: December 3, 2026 | Records: 38 reporting states + U.S. national benchmark ($26.05/Mcf, ≈ $2.51/therm; 13 jurisdictions currently NA/withheld in preliminary Table 20: CA, DC, FL, KS, LA, MD, ME, NC, NH, NM, OH, VA, WY) | Source: EIA Natural Gas Monthly Table 20 — Average price of natural gas sold to residential consumers (underlying survey: Form EIA-857; series N3010US3) | Status: Published Live Benchmark',
          '• September 2026 Electricity Snapshot — EIA Release: November 24, 2026 | Validated: December 3, 2026 | Records: 50 states + District of Columbia (25.82 ¢/kWh) + U.S. national benchmark (18.17 ¢/kWh) | Source: Electric Power Monthly Table 5.3 / ES1.A & Table 5.6.A (Form EIA-861M) | Status: Published Live Benchmark',
          '• August 2026 Natural Gas Snapshot — EIA Release: October 30, 2026 | Validated: December 3, 2026 | Records: 40 reporting states + District of Columbia ($33.05/Mcf) + U.S. national benchmark ($27.05/Mcf; 10 states withheld: CT, FL, KS, LA, NC, NH, NM, OH, WV, WY) | Source: Natural Gas Monthly Table 20 | Status: Superseded / Historical Archive',
          '• August 2026 Electricity Snapshot — EIA Release: October 23, 2026 | Validated: October 23, 2026 | Records: 50 states + District of Columbia (25.98 ¢/kWh) + U.S. national benchmark (18.16 ¢/kWh) | Source: Electric Power Monthly Table 5.3 / ES1.A & Table 5.6.A (Form EIA-861M) | Status: Superseded / Historical Archive',
          '• July 2026 Natural Gas Snapshot — EIA Release: September 30, 2026 | Imported: October 13, 2026 | Validated: October 13, 2026 | Records: 43 reporting states + District of Columbia ($31.62/Mcf) + U.S. national benchmark ($26.45/Mcf; 7 states withheld: CT, FL, KS, LA, NH, OH, WV) | Source: EIA Natural Gas Monthly Table 20 | Status: Superseded / Historical Archive',
          '• July 2026 Electricity Snapshot — EIA Release: September 24, 2026 | Imported: September 25, 2026 | Validated: September 25, 2026 | Records: 50 states + District of Columbia (25.21 ¢/kWh) + U.S. national benchmark (18.31 ¢/kWh) | Source: Electric Power Monthly Table 5.3 / ES1.A & Table 5.6.A (Form EIA-861M) | Status: Superseded / Historical Archive',
          '• June 2026 Natural Gas Snapshot — EIA Release: August 31, 2026 | Imported: September 29, 2026 | Validated: September 29, 2026 | Records: 44 reporting states + District of Columbia ($27.28/Mcf) + U.S. national benchmark ($24.09/Mcf; 6 states withheld) | Source: Natural Gas Monthly Table 20 | Status: Superseded / Historical Archive',
          '• June 2026 Electricity Snapshot — EIA Release: August 24, 2026 | Imported: August 27, 2026 | Validated: August 27, 2026 | Records: 50 states + District of Columbia + U.S. national baseline (18.37 ¢/kWh) | Source: Electric Power Monthly Table 5.3 & Table 5.6.A | Status: Superseded / Historical Archive',
          '• May 2026 Natural Gas Snapshot — EIA Release: July 31, 2026 (Preliminary $19.83/Mcf); August 31, 2026 (Revised $19.73/Mcf) | Imported: August 2, 2026 | Validated: August 2, 2026 (Initial) / September 29, 2026 (Revised) | Records: 46 reporting states + District of Columbia ($22.01/Mcf) + U.S. benchmark ($19.73/Mcf; 4 states withheld) | Source: Natural Gas Monthly Table 20 | Status: Revised / Historical Archive',
          '• May 2026 Electricity Snapshot — EIA Release: July 24, 2026 | Imported: July 27, 2026 | Validated: July 27, 2026 | Records: 50 states + District of Columbia + U.S. national baseline (18.44 ¢/kWh) | Source: Electric Power Monthly Table 5.3 & Table 5.6.A | Status: Superseded / Historical Archive',
        ],
      },
    ],
  },
  '/editorial-policy': {
    title: 'Editorial Policy',
    description:
      'How Energy Bill Lab chooses topics, sources its numbers, checks formulas, keeps pages current, and handles corrections.',
    path: '/editorial-policy',
    updatedAt: '2026-12-15',
    related: ['/authors/jaynesh-shingala', '/methodology', '/data-sources', '/about', '/contact'],
    sections: [
      {
        heading: 'Who is responsible',
        paragraphs: [
          'Energy Bill Lab is owned, written, and edited by Jaynesh Shingala (shingala.jaynesh@gmail.com). Every guide, calculator, state page, and data article is published under that name, and the same person is responsible for correcting it.',
          'No page is sponsored, and no company pays to be mentioned or ranked. The site does not sell energy plans or collect leads for installers or retailers.',
        ],
      },
      {
        heading: 'How topics are chosen',
        paragraphs: [
          'A page is written only when it answers a specific question a household actually has about its bill, such as why a bill rose when usage fell, what a demand charge is, or what a particular appliance costs to run. Google Search Console data on what people actually search for is the main way those questions are found.',
          'Pages that overlap are merged rather than kept side by side. When two guides answered nearly the same question, the weaker one is redirected into the stronger one so readers find a single complete answer.',
        ],
      },
      {
        heading: 'Sources',
        paragraphs: [
          'Prices come from official public data: the U.S. Energy Information Administration (EIA) Electric Power Monthly for electricity and the EIA Natural Gas Monthly for natural gas. Appliance wattage and efficiency figures draw on ENERGY STAR, U.S. Department of Energy, and manufacturer specification sheets.',
          'Each data figure is labeled with the period it describes, not the date the page was edited.',
          'Energy Bill Lab does not invent statistics, testimonials, or personal anecdotes. Where a figure is an illustration rather than a measured value, the page says so.',
        ],
      },
      {
        heading: 'Checking calculations',
        paragraphs: [
          'Calculator formulas live in a separate, tested code module, and each one has automated tests with worked examples. Before a calculator or guide is published, its example numbers are recomputed from those formulas so the text and the tool agree.',
          'Every calculator shows its formula and the rate it used beside the result, so a reader can repeat the math with the figures from their own bill.',
        ],
      },
      {
        heading: 'Keeping pages current',
        paragraphs: [
          'When the EIA releases a new month of data, the national benchmark, the state pages, and calculator defaults are updated together so the site never quotes two different current averages. Dated data articles keep the numbers for the period they analyzed and show a note when a newer benchmark differs.',
          'The "Updated" date on a page changes only when its content or figures change in a way a reader would notice.',
        ],
      },
      {
        heading: 'Use of software tools',
        paragraphs: [
          'Software, including AI writing and coding assistants, may be used to help draft text, write code, or check consistency. Nothing is published without being read, edited, and checked against the original sources by Jaynesh Shingala, and responsibility for every page stays with the publisher.',
        ],
      },
      {
        heading: 'Corrections',
        paragraphs: [
          'To report an error, email shingala.jaynesh@gmail.com with the page address, what looks wrong, and, if possible, a link to the source that shows the correct figure. Confirmed errors are fixed on the page and its updated date is changed.',
          'Results on Energy Bill Lab are estimates. They explain where the money on a bill goes; they do not predict a specific utility bill.',
        ],
      },
    ],
  },
  '/privacy': {
    title: 'Privacy Policy',
    description:
      'How Energy Bill Lab approaches privacy, cookies, analytics, advertising readiness, and data minimization.',
    path: '/privacy',
    updatedAt: '2026-12-22',
    related: ['/cookies', '/terms', '/disclaimer', '/contact'],
    sections: [
      {
        heading: 'Data minimization',
        paragraphs: [
          'Energy Bill Lab is designed so core public calculators work without user login or account registration. Calculator inputs are processed locally in your browser for estimation purposes and are not sold, rented, or linked to personal identities.',
          'The website avoids capturing sensitive personal inputs such as utility account numbers, full street addresses, SSNs, or uploaded financial documents.',
        ],
      },
      {
        heading: 'Analytics and performance tools',
        paragraphs: [
          'Energy Bill Lab uses measurement tools to analyze site usage and monitor technical performance.',
          'These systems include Google Tag Manager (GTM) for tag orchestration, Google Analytics 4 (GA4) for aggregated traffic patterns, Microsoft Clarity for session behavior visualization, Vercel Analytics for privacy-first pageview metrics, and Vercel Speed Insights for Core Web Vitals performance monitoring.',
        ],
      },
      {
        heading: 'Advertising and Google AdSense',
        paragraphs: [
          'Energy Bill Lab uses the Google AdSense tag for site verification and advertising. When ads are served, third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google’s advertising cookies let Google and its partners serve ads based on those visits, subject to applicable settings and consent choices.',
          'You can opt out of personalized advertising from Google in Ads Settings, and opt out of some third-party vendors’ use of cookies for personalized advertising at aboutads.info. Google also explains which data it may receive from sites that use its services.',
        ],
        links: [
          {
            label: 'How Google uses data from sites that use its services',
            href: 'https://policies.google.com/technologies/partner-sites',
          },
          { label: 'Google Ads Settings', href: 'https://adssettings.google.com/' },
          {
            label: 'Opt out of other vendors (aboutads.info)',
            href: 'https://optout.aboutads.info/',
          },
        ],
      },
      {
        heading: 'Consent and regional rights',
        paragraphs: [
          'Where a consent message is available, use its controls to manage your choices. You can also contact Energy Bill Lab using the Contact page if you have a privacy question.',
          'Visitors in California and other U.S. states with consumer privacy laws have rights regarding the collection and use of technical identifiers. Energy Bill Lab does not sell personal information.',
        ],
      },
    ],
  },
  '/cookies': {
    title: 'Cookie Policy',
    description:
      'Detailed overview of cookies, local storage, analytics trackers, and consent controls at Energy Bill Lab.',
    path: '/cookies',
    updatedAt: '2026-11-17',
    related: ['/privacy', '/terms', '/disclaimer'],
    sections: [
      {
        heading: 'What are cookies?',
        paragraphs: [
          'Cookies are small text files placed on your device by websites you visit. They help sites remember preferences, understand how pages perform, and deliver secure functionality.',
          'Energy Bill Lab uses cookies, browser local storage, and similar technologies to improve performance, analyze aggregate visitor behavior, and manage advertising tags.',
        ],
      },
      {
        heading: 'Categories of technologies used',
        paragraphs: [
          'Essential & Performance: Hosting and delivery services (such as Vercel Speed Insights and Vercel Analytics) collect anonymized technical performance data to maintain fast load times.',
          'Analytics & Insights: Google Analytics 4 and Microsoft Clarity (orchestrated via Google Tag Manager) collect aggregated usage metrics such as pages viewed, device type, and referral sources.',
          'Advertising & Verification: Google AdSense scripts and cookies allow verification of publisher status and serving of non-intrusive advertisements.',
        ],
      },
      {
        heading: 'Managing your choices',
        paragraphs: [
          'You can control or disable cookies through your browser settings. Most modern browsers allow you to block third-party cookies, delete existing cookies, or receive a warning before a cookie is stored.',
          'If you see a consent message or privacy settings link on this site, use it to manage your choices for this site. Browser controls can block or delete cookies. Google’s My Ad Center manages personalized ads on Google and partner sites where applicable.',
        ],
      },
    ],
  },
  '/terms': {
    title: 'Terms of Use',
    description:
      'The terms for using Energy Bill Lab calculators, guides, and rate data, including permitted use, reuse of content, outside links, advertising, and limits of liability.',
    path: '/terms',
    updatedAt: '2026-12-15',
    related: ['/privacy', '/disclaimer', '/methodology'],
    sections: [
      {
        heading: 'Using this site',
        paragraphs: [
          'Energy Bill Lab is free to use and does not require an account. By using the site you agree to these terms. If you do not agree, please do not use the site.',
          'The calculators, guides, and rate pages are provided for general information about U.S. household energy costs. They are not a substitute for your utility bill, your utility tariff, or advice from a qualified professional about your home, finances, or legal rights.',
        ],
      },
      {
        heading: 'What you may and may not do',
        paragraphs: [
          'You may read, print, and share links to any page for personal or non-commercial use, and you may quote short excerpts with a link back to the original page.',
          'You may not copy whole pages or tools onto another site, present Energy Bill Lab content as your own, scrape the site in a way that degrades it for other visitors, or try to interfere with its security or operation.',
        ],
      },
      {
        heading: 'Ownership of content and data',
        paragraphs: [
          'The text, explanations, page designs, and calculator code on Energy Bill Lab are the work of its publisher, Jaynesh Shingala, unless stated otherwise.',
          'Energy price data from the U.S. Energy Information Administration (EIA) is public information produced by the U.S. government. You are free to use that underlying data directly from the EIA; the presentation, analysis, and comparisons built on it here are Energy Bill Lab content.',
        ],
      },
      {
        heading: 'Accuracy and no warranty',
        paragraphs: [
          'Care is taken to keep formulas correct and figures current, but the site is provided "as is". Energy Bill Lab does not promise that every figure is error-free, complete, or current for your utility, and results are estimates rather than predictions of any bill.',
          'Before making a financial decision, such as switching plans, buying an appliance, or installing solar, check the figures against your own bills and your utility or supplier.',
        ],
      },
      {
        heading: 'Limitation of liability',
        paragraphs: [
          'To the extent permitted by law, Energy Bill Lab and its publisher are not liable for any loss or damage arising from use of, or reliance on, the site, its calculators, or its content, including decisions made on the basis of an estimate.',
        ],
      },
      {
        heading: 'Outside links and advertising',
        paragraphs: [
          'Pages link to outside sources such as the EIA, ENERGY STAR, the U.S. Department of Energy, utilities, and regulators. Those sites are run by others, and Energy Bill Lab is not responsible for their content or availability.',
          'The site may show advertising served by Google AdSense. Ads are chosen by the ad provider, not by Energy Bill Lab, and an ad appearing on a page is not an endorsement. See the Privacy Policy and Cookie Policy for how ads use cookies.',
        ],
      },
      {
        heading: 'Changes to the site and these terms',
        paragraphs: [
          'Pages, tools, and these terms may change as data is updated and the site improves. The date at the top of this page shows when the terms last changed. Continuing to use the site after a change means you accept the updated terms.',
          'Questions about these terms can be sent to shingala.jaynesh@gmail.com.',
        ],
      },
    ],
  },
  '/disclaimer': {
    title: 'Disclaimer',
    description:
      'What Energy Bill Lab estimates can and cannot tell you: data delays, state averages versus your own rate, appliance assumptions, savings figures, and outside links.',
    path: '/disclaimer',
    updatedAt: '2026-12-15',
    related: ['/methodology', '/data-sources', '/terms'],
    sections: [
      {
        heading: 'Estimates, not bill predictions',
        paragraphs: [
          'Every result on Energy Bill Lab is an estimate built from the inputs you enter and the assumptions shown next to the result. It is meant to explain where money on a bill goes, not to predict what a specific utility will charge.',
          'Actual charges depend on things a general calculator cannot see: fixed customer charges, delivery charges, fuel and power-cost adjustments, riders, taxes, tiered or time-of-use pricing, demand charges, billing-cycle length, weather, and how your appliances are actually used.',
        ],
      },
      {
        heading: 'State averages are not your rate',
        paragraphs: [
          'State and national prices come from the U.S. Energy Information Administration and are averages: total residential revenue divided by total residential kWh sold in that state for a month. Your own rate can be noticeably higher or lower depending on your utility, plan, and usage.',
          'EIA data is published about two months after the month it describes, so the newest figure on this site always lags the current month. Each figure is labeled with the period it covers.',
        ],
      },
      {
        heading: 'Appliance and savings figures',
        paragraphs: [
          'Wattage, duty-cycle, and efficiency figures are typical values drawn from ENERGY STAR, the U.S. Department of Energy, and manufacturer specifications. Your appliance may draw more or less depending on its model, age, condition, settings, and the climate it runs in.',
          'Savings figures, such as those for thermostat setbacks, insulation, or switching appliances, show what is possible under the stated assumptions. They are not guaranteed results, and they do not include purchase, installation, or financing costs unless the page says so.',
        ],
      },
      {
        heading: 'Not professional advice',
        paragraphs: [
          'Energy Bill Lab is not a utility, an energy supplier, a licensed energy auditor, an electrician, a financial adviser, a lawyer, or a government agency. For billing disputes, contact your utility or your state public utility commission. For electrical or HVAC work, use a licensed professional.',
        ],
      },
      {
        heading: 'Independence, ads, and outside links',
        paragraphs: [
          'No page on Energy Bill Lab is sponsored, and the site does not earn commissions on energy plans, appliances, or installers it mentions. The site may display advertising served by Google AdSense; ads are selected by the ad provider and are not recommendations.',
          'Links to outside sites are provided for sourcing and further reading. Energy Bill Lab does not control those sites and is not responsible for their content.',
        ],
      },
    ],
  },
  '/accessibility': {
    title: 'Accessibility',
    description:
      'Energy Bill Lab accessibility goals, what has been built in, known limitations, and how to report a barrier.',
    path: '/accessibility',
    updatedAt: '2026-12-15',
    related: ['/contact', '/about', '/privacy'],
    sections: [
      {
        heading: 'Our goal',
        paragraphs: [
          'Energy Bill Lab aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA on every public page and calculator. Anyone trying to understand an energy bill should be able to use the site with a keyboard, a screen reader, zoom, or high-contrast settings.',
        ],
      },
      {
        heading: 'What is built in',
        paragraphs: [
          'Pages use a single main heading, a logical heading order, and standard page landmarks so screen-reader users can move around quickly.',
          'Every calculator field has a visible text label. Error messages name the field that needs attention and say what to change. Results are written out as text, not only shown as numbers in a card.',
          'All controls can be reached and operated with a keyboard, and focus outlines stay visible. Color is not the only way information is shown, and animations respect the reduced-motion setting in your operating system.',
          'Charts and visual comparisons are accompanied by text summaries or data tables carrying the same figures.',
        ],
      },
      {
        heading: 'Known limitations',
        paragraphs: [
          'The site is maintained by one person, and accessibility is checked manually rather than by a formal third-party audit. Some older pages and complex tables may not yet be fully optimized for screen readers or narrow mobile screens.',
          'Links to outside sources, such as EIA data tables or utility tariff documents, lead to sites Energy Bill Lab does not control; some of those documents are PDFs that may not be accessible.',
        ],
      },
      {
        heading: 'Report a barrier',
        paragraphs: [
          'If something on Energy Bill Lab is hard or impossible to use, email shingala.jaynesh@gmail.com with the page address, what you were trying to do, and the browser or assistive technology you were using. If you need a figure from a page in another format, ask and it will be sent as plain text.',
        ],
      },
    ],
  },
} satisfies Partial<Record<PublicRouteHref, ContentPage>>;
