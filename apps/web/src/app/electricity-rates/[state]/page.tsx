import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Breadcrumbs } from '@/components/breadcrumbs';
import { DataSourceNote } from '@/components/data-source-note';
import { PageContainer } from '@/components/page-container';
import { PageHeader } from '@/components/page-header';
import { RelatedLinks } from '@/components/related-links';
import {
  APPROVED_STATE_SLUGS,
  isApprovedStateSlug,
  PUBLISHED_STATES,
} from '@/config/published-states';
import {
  CalculatorCtaBox,
  DataUnavailablePanel,
  HouseholdCostExamplesTable,
  RateHistoryTable,
  RateSummaryGrid,
  StateDriverGrid,
  StateLocalGuideSection,
  StateRateAnalysisSection,
} from '@/features/state-rates/components/state-rate-components';
import { getStateGuide } from '@/content/state-guides';
import { buildStateRateAnalysis } from '@/features/state-rates/state-rate-analysis';
import { createPageMetadata } from '@/lib/metadata';
import type { PublicRouteHref } from '@/lib/routes';
import { getStatePageData } from '@/lib/server/get-state-page-data';
import { getStateRatesSnapshot } from '@/lib/server/get-state-rates';
import { createDatasetStructuredData, serializeStructuredData } from '@/lib/structured-data';

import styles from './state-page.module.css';

type Props = {
  params: Promise<{ state: string }>;
};

export function generateStaticParams() {
  return APPROVED_STATE_SLUGS.map((slug) => ({
    state: slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const normalizedSlug = state.toLowerCase();
  if (!isApprovedStateSlug(normalizedSlug)) {
    return {};
  }

  const config = PUBLISHED_STATES[normalizedSlug];
  if (!config) return {};

  return createPageMetadata({
    title: config.metaTitle,
    description: config.metaDescription,
    path: `/electricity-rates/${config.slug}`,
  });
}

export default async function StateElectricityRatePage({ params }: Props) {
  const { state } = await params;
  const normalizedSlug = state.toLowerCase();

  if (!isApprovedStateSlug(normalizedSlug)) {
    notFound();
  }

  const [pageData, ratesSnapshot] = await Promise.all([
    getStatePageData(normalizedSlug),
    getStateRatesSnapshot(),
  ]);

  if (!pageData) {
    notFound();
  }

  const { config, hasData, isPeriodMatched, periodMismatchNotice } = pageData;

  const breadcrumbs: Array<{ href: PublicRouteHref; label?: string }> = [
    { href: '/', label: 'Home' },
    { href: '/electricity-rates', label: 'Electricity Rates' },
    { href: `/electricity-rates/${config.slug}` as PublicRouteHref, label: config.name },
  ];

  const relatedLinks: PublicRouteHref[] = [
    '/electricity-rates',
    '/research/us-residential-electricity-rate-report',
    '/electricity-bill-analyzer',
    '/tools/appliance-energy-cost-calculator',
    '/tools/ac-cost-calculator',
    '/guides/how-to-calculate-electricity-cost-per-kwh-from-your-bill',
    '/guides/how-to-read-an-electric-bill-line-by-line',
    '/methodology',
    '/data-sources',
  ];

  const approvedRelatedSlugs = config.relatedStateSlugs.filter((s) => isApprovedStateSlug(s));
  const analysis = buildStateRateAnalysis({
    stateCode: config.code,
    stateName: config.name,
    history: pageData.history,
    allRates: ratesSnapshot.rates,
    relatedStateCodes: approvedRelatedSlugs
      .map((s) => PUBLISHED_STATES[s]?.code)
      .filter((code): code is string => Boolean(code)),
  });

  const guide = getStateGuide(config.slug);
  const sources = [
    ...config.sources,
    ...(guide?.sources ?? []).filter((s) => !config.sources.some((c) => c.url === s.url)),
  ];

  const monthlyRateNote =
    'This is a monthly reporting rate snapshot rather than a single calendar-year average. Your own bill also includes fixed customer charges, delivery tariffs, and taxes that vary by utility.';

  return (
    <PageContainer>
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="Residential Rate Report"
        title={`${config.name} Residential Electricity Rates`}
        description={config.overview}
      />

      {hasData ? (
        <>
          <RateSummaryGrid data={pageData} />

          {!isPeriodMatched && periodMismatchNotice ? (
            <div className={styles.mismatchNotice} role="status">
              {periodMismatchNotice}
            </div>
          ) : null}

          <StateRateAnalysisSection stateName={config.name} analysis={analysis} />

          {guide ? (
            <StateLocalGuideSection
              stateName={config.name}
              guide={guide}
              latestRateCents={pageData.latestStateRate?.priceCentsPerKwh ?? null}
              latestRateMonth={pageData.latestSourceMonthFormatted}
            />
          ) : null}

          {/* About This Rate */}
          <section className={styles.sectionCard} aria-labelledby="about-rate-heading">
            <h2 id="about-rate-heading" className={styles.sectionTitle}>
              About the {config.name} Rate Shown
            </h2>
            <ul className={styles.factorsList}>
              <li>
                <strong>Reporting Period:</strong> {pageData.latestSourceMonthFormatted} (U.S. EIA
                Form EIA-861M, residential revenue divided by residential kWh sales).
              </li>
              <li>
                <strong>Monthly Rate vs. Annual Average:</strong> {monthlyRateNote}
              </li>
            </ul>
          </section>

          <HouseholdCostExamplesTable data={pageData} />

          <RateHistoryTable data={pageData} />
        </>
      ) : (
        <DataUnavailablePanel data={pageData} />
      )}

      {/* State Market Drivers Grid */}
      <StateDriverGrid config={config} />

      {/* Calculator CTA Box */}
      <CalculatorCtaBox stateName={config.name} />

      {/* Compare Other Approved States */}
      {approvedRelatedSlugs.length > 0 && analysis.neighbors.length === 0 ? (
        <section className={styles.sectionCard} aria-labelledby="related-states-heading">
          <h2 id="related-states-heading" className={styles.sectionTitle}>
            Compare Electricity Rates in Neighboring & Related States
          </h2>
          <div className={styles.relatedGrid}>
            {approvedRelatedSlugs.map((relSlug) => {
              const relConfig = PUBLISHED_STATES[relSlug];
              if (!relConfig) return null;
              return (
                <Link
                  key={relSlug}
                  href={`/electricity-rates/${relSlug}`}
                  className={styles.relatedStateLink}
                >
                  <span>{relConfig.name}</span>
                  <small>{relConfig.marketType}</small>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Official Data Sources & Methodology */}
      <section className={styles.sourcesSection} aria-labelledby="sources-heading">
        <h2 id="sources-heading" className={styles.sectionTitle}>
          Official Data Sources & Editorial Citations
        </h2>
        <ul className={styles.sourcesList}>
          {sources.map((src) => (
            <li key={src.url}>
              <a href={src.url} target="_blank" rel="noopener noreferrer">
                {src.name}
              </a>
            </li>
          ))}
          <li>
            <Link href="/data-sources">Energy Bill Lab Data Sources Documentation</Link>
          </li>
          <li>
            <Link href="/methodology">Calculation Engine Methodology</Link>
          </li>
        </ul>
        <DataSourceNote>
          State residential rates are updated monthly following official U.S. EIA release schedules.
          For complete calculation details, review our methodology page.
        </DataSourceNote>
      </section>

      {/* Related Internal Navigation */}
      <section style={{ marginTop: 32, marginBottom: 64 }}>
        <RelatedLinks links={relatedLinks} />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(
            createDatasetStructuredData({
              name: `${config.name} Residential Electricity Rates Dataset`,
              description: config.overview,
              path: `/electricity-rates/${config.slug}`,
              spatialCoverage: config.name,
              temporalCoverage:
                isPeriodMatched && pageData.provenance.status !== 'unavailable'
                  ? pageData.provenance.sourcePeriod
                  : '2024/2026',
            }),
          ),
        }}
      />
    </PageContainer>
  );
}
