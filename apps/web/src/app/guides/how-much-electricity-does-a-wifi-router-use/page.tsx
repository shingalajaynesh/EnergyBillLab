import type { Metadata } from 'next';
import Link from 'next/link';

import { GuideArticleView } from '@/components/guide-article-view';
import { energyGuides } from '@/content/guides';
import {
  CANONICAL_ELECTRICITY_SNAPSHOT,
  DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH,
} from '@/lib/constants/electricity';
import { createPageMetadata } from '@/lib/metadata';
import { getStateRateExtremes } from '@/lib/state-rate-extremes';

import styles from '@/components/guide-article-view.module.css';

const guide = energyGuides['how-much-electricity-does-a-wifi-router-use']!;

export const metadata: Metadata = createPageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const HOURS_PER_YEAR = 8760;

const annualKwh = (watts: number) => (watts * HOURS_PER_YEAR) / 1000;
const usd = (value: number) => `$${value.toFixed(2)}`;

const deviceRows = [
  {
    device: 'Fiber ONT (optical network terminal)',
    range: '5W – 10W',
    note: 'Converts the fiber signal; often wall-mounted by the ISP',
  },
  {
    device: 'Cable modem (DOCSIS 3.1)',
    range: '6W – 12W',
    note: 'Draw rises slightly with more bonded channels',
  },
  {
    device: 'ISP gateway (modem + router in one box)',
    range: '10W – 20W',
    note: 'Replaces two boxes, so usually lower than a separate pair',
  },
  {
    device: 'Standalone Wi-Fi 6 router',
    range: '8W – 15W',
    note: 'Dual-band models sit at the low end',
  },
  {
    device: 'Wi-Fi 7 / tri-band router',
    range: '12W – 25W',
    note: 'More radios and faster processors draw more at idle',
  },
  {
    device: 'Mesh satellite node (each)',
    range: '5W – 12W',
    note: 'Every extra node is another always-on load',
  },
  {
    device: '5- or 8-port network switch',
    range: '2W – 6W',
    note: 'Unmanaged gigabit switches are among the smallest loads',
  },
];

const setupRows = [
  { setup: 'Basic dual-band router only', watts: 6 },
  { setup: 'All-in-one ISP gateway', watts: 12 },
  { setup: 'Modem + separate Wi-Fi 6/7 router', watts: 18 },
  { setup: 'Modem + router + 2 mesh satellites', watts: 30 },
];

export default function GuideWifiRouterElectricityPage() {
  const rateCents = DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH;
  const rateUsd = rateCents / 100;
  const period = CANONICAL_ELECTRICITY_SNAPSHOT.displayPeriod;
  const { cheapest, mostExpensive } = getStateRateExtremes();

  const typicalKwh = annualKwh(10);
  const typicalAnnualCost = typicalKwh * rateUsd;
  const perWattYear = annualKwh(1) * rateUsd;

  // Overnight shutdown: a 12W gateway switched off 8 hours a night.
  const overnightKwhSaved = (12 * 8 * 365) / 1000;
  const overnightSavings = overnightKwhSaved * rateUsd;

  return (
    <GuideArticleView guide={guide}>
      <section className={styles.section}>
        <h2>Wi-Fi Router Watts, kWh & Annual Cost</h2>
        <p>
          Most home Wi-Fi routers and modem/router gateways draw <strong>5W to 15W</strong>. That
          sounds tiny, but a router never turns off: it runs all{' '}
          {HOURS_PER_YEAR.toLocaleString('en-US')} hours of the year. A typical 10W setup uses{' '}
          <strong>{typicalKwh.toFixed(1)} kWh a year</strong> (about {(typicalKwh / 12).toFixed(1)}{' '}
          kWh a month).
        </p>
        <p>
          At the U.S. average residential rate of {rateCents.toFixed(2)}¢/kWh ({period}, EIA), that
          is about <strong>{usd(typicalAnnualCost)} a year</strong>. The same router costs{' '}
          {usd(typicalKwh * (cheapest.priceCentsPerKwh / 100))} a year in {cheapest.name}, the
          cheapest state, and {usd(typicalKwh * (mostExpensive.priceCentsPerKwh / 100))} in{' '}
          {mostExpensive.name}, the most expensive.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Typical Power Draw by Networking Device</h2>
        <p>
          A home network is usually two to four boxes, each drawing power around the clock. These
          are typical idle ranges for current equipment; your own device may sit above or below.
        </p>
        <div className={styles.tableWrapper}>
          <table
            aria-label="Typical power draw of home networking devices"
            className={styles.dataTable}
          >
            <caption>Typical Continuous Power Draw of Home Networking Equipment</caption>
            <thead>
              <tr>
                <th scope="col">Device</th>
                <th scope="col">Typical Draw</th>
                <th scope="col">What Drives It</th>
              </tr>
            </thead>
            <tbody>
              {deviceRows.map((row) => (
                <tr key={row.device}>
                  <td>{row.device}</td>
                  <td>{row.range}</td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          A simple rule covers all of them:{' '}
          <strong>every watt that runs 24/7 uses 8.76 kWh a year</strong>, or about{' '}
          {usd(perWattYear)} at the national average rate. Add up the watts of every box in your
          network, multiply by that figure, and you have your yearly networking cost.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Annual Cost by Setup: Cheapest State vs. U.S. Average vs. Most Expensive</h2>
        <div className={styles.tableWrapper}>
          <table
            aria-label="Annual home network electricity cost by setup and state rate"
            className={styles.dataTable}
          >
            <caption>Annual 24/7 Cost by Network Setup ({period} EIA residential rates)</caption>
            <thead>
              <tr>
                <th scope="col">Network Setup</th>
                <th scope="col">Total Draw</th>
                <th scope="col">Annual kWh</th>
                <th scope="col">
                  {cheapest.name} ({cheapest.priceCentsPerKwh.toFixed(2)}¢)
                </th>
                <th scope="col">U.S. Average ({rateCents.toFixed(2)}¢)</th>
                <th scope="col">
                  {mostExpensive.name} ({mostExpensive.priceCentsPerKwh.toFixed(2)}¢)
                </th>
              </tr>
            </thead>
            <tbody>
              {setupRows.map((row) => {
                const kwh = annualKwh(row.watts);
                return (
                  <tr key={row.setup}>
                    <td>{row.setup}</td>
                    <td>{row.watts} W</td>
                    <td>{kwh.toFixed(1)} kWh</td>
                    <td>{usd(kwh * (cheapest.priceCentsPerKwh / 100))}</td>
                    <td>{usd(kwh * rateUsd)}</td>
                    <td>{usd(kwh * (mostExpensive.priceCentsPerKwh / 100))}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className={styles.tableFootnote}>
          Costs = watts × 8,760 hours ÷ 1,000 × state average residential rate. Rates are the latest
          EIA monthly state averages and update when the site&apos;s rate data is refreshed. Find
          your own state on the <Link href="/electricity-rates">electricity rates by state</Link>{' '}
          page.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Why the Power Adapter Rating Overstates Real Use</h2>
        <p>
          The label on a router&apos;s power adapter shows the <strong>maximum</strong> it can
          supply, not what the router uses. An adapter marked 12V 2A can deliver 24W, but the router
          behind it often draws 8W–12W. Estimating from the adapter label can double the real cost.
        </p>
        <p>
          Network traffic changes the draw less than most people expect. Streaming or large
          downloads usually add only a few watts over idle, because the radios and processor are
          powered whether or not data is moving. The number of boxes matters far more than how hard
          they work.
        </p>
        <p>
          To measure your own network, plug the router and modem into a plug-in power meter for a
          day and read the kWh total. That figure times 365 is your annual use.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Should You Turn Your Router Off at Night?</h2>
        <p>
          Switching a 12W gateway off for 8 hours every night saves about{' '}
          {overnightKwhSaved.toFixed(0)} kWh a year, or roughly{' '}
          <strong>{usd(overnightSavings)} a year</strong> at the national average. For most homes
          that is not worth it: firmware and security updates usually install overnight, and
          security cameras, smart thermostats, doorbells, and phones on Wi-Fi calling all depend on
          the connection.
        </p>
        <p>Better ways to trim networking energy:</p>
        <ul>
          <li>
            <strong>Remove boxes you no longer need.</strong> If a mesh system covers the house, a
            leftover range extender or old router may still be plugged in and drawing 5W–10W.
          </li>
          <li>
            <strong>Use one gateway instead of a modem plus router</strong> when your ISP equipment
            is good enough for your home.
          </li>
          <li>
            <strong>Add mesh nodes only where coverage is weak.</strong> Each node is another
            always-on load of 5W–12W.
          </li>
          <li>
            <strong>Look for ENERGY STAR small network equipment</strong> when replacing a router.
          </li>
        </ul>
        <p>
          Compare networking gear with other always-on loads in our{' '}
          <Link href="/guides/what-is-vampire-power-and-how-much-does-it-cost">
            vampire power guide
          </Link>
          , or enter your own wattage in the{' '}
          <Link href="/tools/appliance-energy-cost-calculator">
            Appliance Energy Cost Calculator
          </Link>{' '}
          with 24 hours a day.
        </p>
      </section>
    </GuideArticleView>
  );
}
