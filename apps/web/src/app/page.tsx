import type { Metadata } from 'next';
import Link from 'next/link';

import { DataSourceNote } from '@/components/data-source-note';
import { HomepageTaskSelection } from '@/components/homepage-task-selection';
import { LatestInsightsSection } from '@/components/latest-insights-section';
import { PageContainer } from '@/components/page-container';
import { CANONICAL_ELECTRICITY_SNAPSHOT } from '@/lib/constants/electricity';
import {
  CANONICAL_NATURAL_GAS_SNAPSHOT,
  formatThermApproximate,
} from '@/lib/constants/natural-gas';
import { createPageMetadata } from '@/lib/metadata';
import { getNaturalGasHubData } from '@/lib/server/get-natural-gas-data';
import { formatSourcePeriod } from '@/lib/server/get-state-page-data';
import { getStateRatesSnapshot } from '@/lib/server/get-state-rates';

import styles from './page.module.css';

export const metadata: Metadata = createPageMetadata({
  // Leads with the brand; createPageMetadata does not append it again to Open Graph/Twitter titles.
  title: 'Energy Bill Lab | Electricity Rates, Natural Gas & Home Energy Calculators',
  description:
    'Compare residential electricity and natural gas rates across all U.S. states, analyze your electric bill, and estimate household energy costs using transparent formulas and U.S. EIA data.',
  path: '/',
});

export default async function HomePage() {
  const [gasData, stateRatesSnapshot] = await Promise.all([
    getNaturalGasHubData(),
    getStateRatesSnapshot(),
  ]);

  const nationalElec = stateRatesSnapshot.rates['US'];
  const elecRateCents =
    nationalElec?.priceCentsPerKwh ?? CANONICAL_ELECTRICITY_SNAPSHOT.priceCentsPerKwh;
  const elecPeriodFormatted = nationalElec?.period
    ? formatSourcePeriod(nationalElec.period)
    : CANONICAL_ELECTRICITY_SNAPSHOT.reportingPeriodFormatted;

  const effectiveGasRate = gasData.latestNationalRate ?? {
    priceDollarsPerMcf: CANONICAL_NATURAL_GAS_SNAPSHOT.priceDollarsPerMcf,
    priceDollarsPerTherm: CANONICAL_NATURAL_GAS_SNAPSHOT.priceDollarsPerTherm,
    period: `${CANONICAL_NATURAL_GAS_SNAPSHOT.reportingPeriod}-01`,
  };

  const gasRateMcf = effectiveGasRate
    ? `$${effectiveGasRate.priceDollarsPerMcf.toFixed(2)} / Mcf`
    : null;
  const gasRateTherm = effectiveGasRate
    ? formatThermApproximate(effectiveGasRate.priceDollarsPerTherm)
    : null;
  const gasMonthText = gasData.latestSourceMonthFormatted
    ? `Data through ${gasData.latestSourceMonthFormatted}`
    : `Data through ${CANONICAL_NATURAL_GAS_SNAPSHOT.reportingPeriodFormatted}`;

  return (
    <PageContainer>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.badge}>Independent U.S. Home Energy Intelligence</span>
          <h1>Understand what drives your home energy bill</h1>
          <p className={styles.lede}>
            Energy Bill Lab helps U.S. households understand electricity costs, natural gas rates,
            appliance usage, and utility rate differences across all 50 U.S. states with transparent
            formulas, official EIA data, and plain-English methodology.
          </p>
          <div className={styles.actions}>
            <Link className={styles.heroButtonPrimary} href="/electricity-bill-analyzer">
              Analyze your electric bill
            </Link>
            <Link className={styles.heroButtonSecondary} href="/natural-gas-rates">
              Explore natural gas rates
            </Link>
          </div>
        </div>

        <div className={styles.readinessPanel} aria-label="Energy Bill Lab product coverage">
          <span className={styles.panelLabel}>Product Coverage</span>
          <dl>
            <div>
              <dt>State Coverage</dt>
              <dd>50 States + District of Columbia</dd>
            </div>
            <div>
              <dt>Data Provenance</dt>
              <dd>U.S. EIA Monthly Data</dd>
            </div>
            <div>
              <dt>Calculation Tools</dt>
              <dd>15 Interactive Energy Tools</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Task Selection */}
      <HomepageTaskSelection />

      {/* Homepage Category Cards: Explore Home Energy Costs */}
      <section className={styles.categorySection} aria-labelledby="energy-categories-heading">
        <h2 id="energy-categories-heading">Explore Home Energy Costs</h2>
        <p className={styles.categoryIntro}>
          Compare official electricity and natural-gas data, estimate household usage costs, and
          understand how energy prices affect your bill.
        </p>
        <div className={styles.categoryGrid}>
          {/* Electricity Card */}
          <div className={styles.categoryCard}>
            <div className={styles.categoryHeader}>
              <h3>Electricity Rates</h3>
              <p>
                Compare U.S. residential electricity prices, state averages, historical data and
                monthly household costs.
              </p>
            </div>
            <div>
              <Link className={styles.primaryCategoryBtn} href="/electricity-rates">
                Explore Electricity Rates →
              </Link>
              <ul className={styles.secondaryLinksList}>
                <li>
                  <Link href="/electricity-bill-analyzer">Electricity Bill Analyzer</Link>
                </li>
                <li>
                  <Link href="/electricity-rates">State Electricity Rates</Link>
                </li>
                <li>
                  <Link href="/research/us-residential-electricity-rate-report">
                    U.S. Residential Electricity-Rate Report
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Natural Gas Card */}
          <div className={styles.categoryCard}>
            <div className={styles.categoryHeader}>
              <h3>Natural Gas Rates</h3>
              <p>
                Explore EIA residential natural-gas prices, historical trends and household cost
                calculators.
              </p>
            </div>
            <div>
              <Link className={styles.primaryCategoryBtn} href="/natural-gas-rates">
                Explore Natural Gas Rates →
              </Link>
              <ul className={styles.secondaryLinksList}>
                <li>
                  <Link href="/tools/natural-gas-bill-calculator">Natural Gas Bill Calculator</Link>
                </li>
                <li>
                  <Link href="/tools/gas-furnace-cost-calculator">Gas Furnace Cost Calculator</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Latest U.S. Energy Benchmarks Section */}
      <section className={styles.benchmarkSection} aria-labelledby="benchmarks-heading">
        <h2 id="benchmarks-heading">Latest U.S. Energy Benchmarks</h2>
        <div className={styles.benchmarkGrid}>
          {/* Electricity Benchmark */}
          <div className={styles.benchmarkCard}>
            <div>
              <span className={styles.benchmarkLabel}>U.S. Residential Electricity</span>
              <div className={styles.benchmarkValue}>{elecRateCents.toFixed(2)} ¢/kWh</div>
              <div className={styles.benchmarkPeriod}>Reporting period: {elecPeriodFormatted}</div>
            </div>
            <Link className={styles.benchmarkLink} href="/electricity-rates">
              View state electricity rates →
            </Link>
          </div>

          {/* Natural Gas Benchmark */}
          <div className={styles.benchmarkCard}>
            <div>
              <span className={styles.benchmarkLabel}>U.S. Residential Natural Gas</span>
              {gasRateMcf ? (
                <>
                  <div className={styles.benchmarkValue}>{gasRateMcf}</div>
                  <div className={styles.benchmarkSubValue}>{gasRateTherm}</div>
                </>
              ) : (
                <div className={styles.benchmarkValue}>Data temporarily unavailable</div>
              )}
              <div className={styles.benchmarkPeriod}>
                EIA Natural Gas Monthly Table 20 ({gasMonthText})
              </div>
            </div>
            <Link className={styles.benchmarkLink} href="/natural-gas-rates">
              View natural gas trends →
            </Link>
          </div>
        </div>
      </section>

      {/* High-Value Household Energy Tools Section */}
      <section className={styles.toolsSection} aria-labelledby="homepage-tools-heading">
        <h2 id="homepage-tools-heading">High-Value Household Energy Tools & Diagnostics</h2>
        <div className={styles.toolsGrid}>
          <Link className={styles.toolCard} href="/tools/home-energy-scorecard">
            <div>
              <span className={styles.toolTitle}>Whole-Home Energy Scorecard</span>
              <p className={styles.toolDesc}>
                Virtual home energy audit. Calculate your efficiency letter grade (A+ to F), energy
                waste, and retrofit ROI roadmap.
              </p>
            </div>
            <span className={styles.toolAction}>Audit home →</span>
          </Link>

          <Link className={styles.toolCard} href="/tools/bill-spike-detective">
            <div>
              <span className={styles.toolTitle}>Bill Spike Detective</span>
              <p className={styles.toolDesc}>
                Forensic diagnostic triage to isolate whether weather, equipment cycling, or tariff
                hikes caused your spike.
              </p>
            </div>
            <span className={styles.toolAction}>Run triage →</span>
          </Link>

          <Link className={styles.toolCard} href="/compare-states">
            <div>
              <span className={styles.toolTitle}>State-to-State Rate Comparator</span>
              <p className={styles.toolDesc}>
                Compare electricity ¢/kWh, natural gas $/therm, and appliance costs between any two
                U.S. states.
              </p>
            </div>
            <span className={styles.toolAction}>Compare states →</span>
          </Link>

          <Link className={styles.toolCard} href="/tools/heating-fuel-comparator">
            <div>
              <span className={styles.toolTitle}>Heating Fuel & Heat Pump Breakeven</span>
              <p className={styles.toolDesc}>
                Benchmark delivered heating cost per MMBtu across Gas, Heat Pumps, Oil, Propane, and
                Resistance.
              </p>
            </div>
            <span className={styles.toolAction}>Compare heating →</span>
          </Link>

          <Link className={styles.toolCard} href="/electricity-rates/map">
            <div>
              <span className={styles.toolTitle}>Interactive 50-State Rate Map</span>
              <p className={styles.toolDesc}>
                Explore residential electricity pricing tiers (¢/kWh) and average monthly household
                utility bills across all states.
              </p>
            </div>
            <span className={styles.toolAction}>Explore map →</span>
          </Link>

          <Link className={styles.toolCard} href="/electricity-bill-analyzer">
            <div>
              <span className={styles.toolTitle}>Electricity Bill Analyzer</span>
              <p className={styles.toolDesc}>
                Compare two utility statements and isolate usage changes from rate adjustments.
              </p>
            </div>
            <span className={styles.toolAction}>Analyze bill →</span>
          </Link>
        </div>
      </section>

      <LatestInsightsSection />

      {/* Trust & Foundation Section */}
      <section className={styles.trustSection} aria-labelledby="trust-heading">
        <h2 id="trust-heading">Built on transparent engineering</h2>
        <div className={styles.trustColumns}>
          <div>
            <h3>Open methodology</h3>
            <p>
              Every calculator formula and assumption is documented publicly. We explain units,
              default values, and calculation boundaries.
            </p>
            <Link href="/methodology">Read methodology &rarr;</Link>
          </div>
          <div>
            <h3>Official data sources</h3>
            <p>
              Rate data and state benchmarks link directly to published public datasets, including
              U.S. EIA monthly retail sales reports and state energy offices.
            </p>
            <Link href="/data-sources">Review data sources &rarr;</Link>
          </div>
          <div>
            <h3>Editorial standards</h3>
            <p>
              We publish practical, source-reviewed explanations for real home-energy questions with
              transparent methodology, clear citations, and editorial review.
            </p>
            <Link href="/editorial-policy">Read editorial policy &rarr;</Link>
          </div>
        </div>
      </section>

      <DataSourceNote>
        Energy Bill Lab calculations provide informational estimates. Actual utility bills may
        differ because of local taxes, fixed customer charges, fuel riders, tier structures, demand
        fees, and household billing cycle variations.
      </DataSourceNote>
    </PageContainer>
  );
}
