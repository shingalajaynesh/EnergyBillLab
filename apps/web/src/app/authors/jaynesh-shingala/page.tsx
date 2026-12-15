import type { Metadata } from 'next';
import Link from 'next/link';

import { Breadcrumbs } from '@/components/breadcrumbs';
import { DataSourceNote } from '@/components/data-source-note';
import { PageContainer } from '@/components/page-container';
import { PageHeader } from '@/components/page-header';
import { RelatedLinks } from '@/components/related-links';
import { energyGuides, guideSlugs } from '@/content/guides';
import { formatHumanDate, getPublishedInsights } from '@/content/insights';
import { createPageMetadata } from '@/lib/metadata';
import type { PublicRouteHref } from '@/lib/routes';
import { createPersonStructuredData, serializeStructuredData } from '@/lib/structured-data';

import styles from './author-profile.module.css';

export const metadata: Metadata = createPageMetadata({
  title: 'Jaynesh Shingala — Publisher of Energy Bill Lab',
  description:
    'Who writes Energy Bill Lab, how each guide and calculator is checked, and what Jaynesh Shingala has published on U.S. electricity and natural gas costs.',
  path: '/authors/jaynesh-shingala',
});

export default function AuthorProfilePage() {
  const publishedInsights = getPublishedInsights();
  const guidesList = guideSlugs.slice(0, 10).map((slug) => energyGuides[slug]!);

  const personStructuredData = createPersonStructuredData({
    name: 'Jaynesh Shingala',
    jobTitle: 'Publisher',
    description:
      'Jaynesh Shingala writes and maintains Energy Bill Lab, an independent site that explains U.S. household electricity and natural gas costs using public EIA data.',
    url: '/authors/jaynesh-shingala',
  });

  const breadcrumbs = [
    { href: '/' as const, label: 'Home' },
    { href: '/about' as const, label: 'About' },
    { href: '/authors/jaynesh-shingala' as const, label: 'Jaynesh Shingala' },
  ];

  const relatedLinks: PublicRouteHref[] = [
    '/about',
    '/editorial-policy',
    '/methodology',
    '/data-sources',
    '/electricity-bill-analyzer',
    '/research/us-residential-electricity-rate-report',
  ];

  return (
    <PageContainer>
      <Breadcrumbs items={breadcrumbs} />

      <article className={styles.authorContainer}>
        <PageHeader
          eyebrow="Author"
          title="Jaynesh Shingala"
          description="Writes, builds, and maintains every guide, calculator, and state rate page on Energy Bill Lab."
        />

        {/* Bio Summary Card */}
        <section className={styles.bioCard} aria-labelledby="author-bio-heading">
          <div className={styles.bioHeader}>
            <div className={styles.avatarPlaceholder} aria-hidden="true">
              JS
            </div>
            <div>
              <h2 id="author-bio-heading" className={styles.authorName}>
                Jaynesh Shingala
              </h2>
              <p className={styles.authorRole}>Publisher · Energy Bill Lab</p>
              <div className={styles.contactRow}>
                <span>
                  Email: <a href="mailto:shingala.jaynesh@gmail.com">shingala.jaynesh@gmail.com</a>
                </span>
              </div>
            </div>
          </div>

          <div className={styles.bioBody}>
            <h3>What I work on</h3>
            <p>
              I write Energy Bill Lab and build its calculators. The site covers one narrow topic:
              what U.S. households pay for electricity and natural gas, and why a bill changes from
              one month to the next. I am not affiliated with any utility, energy retailer, or solar
              company, and no page on the site is sponsored.
            </p>
            <p>
              Most of what I publish starts from a specific question a reader would ask, such as
              &ldquo;why did my bill go up when I used less?&rdquo; or &ldquo;what does a space
              heater really cost per night?&rdquo;, and answers it with a formula you can check and
              a dated source you can open yourself.
            </p>
          </div>
        </section>

        {/* Editorial Standards & Methodology Responsibilities */}
        <section className={styles.section} aria-labelledby="editorial-standards-heading">
          <h2 id="editorial-standards-heading">How I check what gets published</h2>
          <div className={styles.gridTwoCol}>
            <div className={styles.featureCard}>
              <h3>Rates are tied to a dated source</h3>
              <p>
                State and national prices come from the U.S. Energy Information
                Administration&apos;s monthly reports. Each figure on the site carries the month it
                describes, and when a new month is released the state pages, calculator defaults,
                and national average are updated together.
              </p>
            </div>
            <div className={styles.featureCard}>
              <h3>Formulas are shown, not hidden</h3>
              <p>
                Every calculator prints the formula and the rate it used next to the result, so you
                can redo the math with the numbers from your own bill. Worked examples in the guides
                use the same formulas.
              </p>
            </div>
            <div className={styles.featureCard}>
              <h3>Estimates say what they leave out</h3>
              <p>
                A state average is not your rate. Pages point out the fixed customer charges,
                delivery charges, riders, taxes, and tiered or time-of-use pricing that make a real
                bill differ from an estimate.
              </p>
            </div>
            <div className={styles.featureCard}>
              <h3>Corrections</h3>
              <p>
                I read every correction sent to shingala.jaynesh@gmail.com. Confirmed errors are
                fixed on the page and the page&apos;s updated date changes. See the{' '}
                <Link href="/editorial-policy">editorial policy</Link> for details.
              </p>
            </div>
          </div>
        </section>

        {/* Published Daily Insights by Jaynesh */}
        <section className={styles.section} aria-labelledby="published-insights-heading">
          <h2 id="published-insights-heading">
            Recent data articles ({publishedInsights.length} published)
          </h2>
          <p className={styles.sectionLead}>
            Short analyses of new EIA releases and household cost comparisons:
          </p>
          <div className={styles.articleList}>
            {publishedInsights.slice(0, 6).map((art) => (
              <div key={art.slug} className={styles.articleItem}>
                <span className={styles.articleCategory}>{art.category.toUpperCase()}</span>
                <Link href={`/insights/${art.slug}`} className={styles.articleLink}>
                  {art.title}
                </Link>
                <p className={styles.articleSummary}>{art.summary}</p>
                <div className={styles.articleMeta}>
                  <span>Published {formatHumanDate(art.publishedAt)}</span>
                  {art.reportingPeriod ? <span> · Period: {art.reportingPeriod}</span> : null}
                  <Link
                    href={`/insights/${art.slug}`}
                    style={{
                      marginLeft: 'auto',
                      fontWeight: 600,
                      color: '#176b5b',
                      textDecoration: 'none',
                    }}
                  >
                    Read article →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <Link href="/insights" style={{ fontWeight: 600, color: '#176b5b' }}>
              View all {publishedInsights.length} articles →
            </Link>
          </div>
        </section>

        {/* Core Educational Guides */}
        <section className={styles.section} aria-labelledby="published-guides-heading">
          <h2 id="published-guides-heading">Selected guides ({guideSlugs.length} published)</h2>
          <div className={styles.gridTwoCol}>
            {guidesList.map((g) => (
              <div key={g.href} className={styles.guideCard}>
                <Link href={g.href} className={styles.guideTitle}>
                  {g.h1Title}
                </Link>
                <p className={styles.guideDesc}>{g.description}</p>
                <span className={styles.guideAuthor}>Written by Jaynesh Shingala</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <Link href="/guides" style={{ fontWeight: 600, color: '#176b5b' }}>
              View all {guideSlugs.length} guides →
            </Link>
          </div>
        </section>

        {/* Trust Note & Navigation */}
        <DataSourceNote>
          Energy Bill Lab results are estimates. Formulas are explained on the methodology page and
          every data source is listed on the data sources page.
        </DataSourceNote>

        <section style={{ marginTop: 32 }}>
          <RelatedLinks links={relatedLinks} />
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(personStructuredData) }}
      />
    </PageContainer>
  );
}
