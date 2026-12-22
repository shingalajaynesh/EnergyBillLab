import type { Metadata } from 'next';
import Link from 'next/link';

import { GuideArticleView } from '@/components/guide-article-view';
import { energyGuides } from '@/content/guides';
import { createPageMetadata } from '@/lib/metadata';

import styles from '@/components/guide-article-view.module.css';

const guide = energyGuides['how-much-can-a-smart-thermostat-save']!;

export const metadata: Metadata = createPageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

export default function GuideSmartThermostatSavingsPage() {
  return (
    <GuideArticleView guide={guide}>
      <section className={styles.section}>
        <h2>How Much Can a Smart Thermostat Save?</h2>
        <p>
          <strong>ENERGY STAR</strong> says the average home with a certified smart thermostat saves
          about <strong>8% on heating and cooling costs, or $50 a year</strong>.
        </p>
        <p>
          Your own result depends on what you spend now. At 8%, a household that spends $1,200 a
          year on heating and cooling would save about <strong>$96 a year</strong>, so a $200
          thermostat would pay for itself in about two years. If you already turn the temperature
          back at night and when you are out, expect less.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Setback Physics, Geofencing & Occupancy Detection</h2>
        <p>
          Energy savings result from automated control features that reduce HVAC runtime without
          sacrificing thermal comfort:
        </p>
        <ul>
          <li>
            <strong>DOE 1% Setback Rule:</strong> According to U.S. DOE guidelines, turning a
            thermostat back 7°F to 10°F for 8 hours daily saves approximately 1% on heating/cooling
            bills per degree of setback.
          </li>
          <li>
            <strong>Geofencing & Occupancy Sensors:</strong> Smart thermostats detect when occupants
            leave the home via smartphone GPS or motion sensors, automatically switching to
            energy-saving Eco setback temperatures.
          </li>
          <li>
            <strong>Adaptive Heating & Cooling Recovery:</strong> Smart algorithms learn how quickly
            a home heats and cools, delaying HVAC start times until necessary to achieve desired
            target temperatures.
          </li>
        </ul>
        <div className={styles.formulaBox}>
          Annual Thermostat Savings ($) = Annual HVAC Energy Bill ($) × Savings Percentage (%)
        </div>
      </section>

      <section className={styles.section}>
        <h2>What 8% Saves at Different Heating and Cooling Costs</h2>
        <div className={styles.tableWrapper}>
          <table
            aria-label="Smart thermostat annual savings and payback by heating and cooling cost"
            className={styles.dataTable}
          >
            <caption>Annual Savings at 8% and Payback on a $200 Thermostat</caption>
            <thead>
              <tr>
                <th scope="col">Yearly heating and cooling cost</th>
                <th scope="col">Savings at 8%</th>
                <th scope="col">Payback on $200</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>$600</td>
                <td>$48</td>
                <td>4.2 years</td>
              </tr>
              <tr>
                <td>$800</td>
                <td>$64</td>
                <td>3.1 years</td>
              </tr>
              <tr>
                <td>$1,200</td>
                <td>$96</td>
                <td>2.1 years</td>
              </tr>
              <tr>
                <td>$1,800</td>
                <td>$144</td>
                <td>1.4 years</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={styles.tableFootnote}>
          * 8% is the ENERGY STAR average. The $200 price is an example; a utility rebate shortens
          the payback.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Assumptions & Compatibility Limitations</h2>
        <p>
          Actual financial savings depend on household behavior, climate severity, building
          insulation, and HVAC equipment type (e.g., heat pumps, central AC, baseboards). Smart
          thermostats require a 24V C-wire or power adapter module for continuous Wi-Fi operation.
        </p>
        <p>
          Diagnose your HVAC statement with our{' '}
          <Link href="/electricity-bill-analyzer">Electricity Bill Analyzer</Link> or evaluate AC
          setbacks in our{' '}
          <Link href="/guides/should-you-turn-off-the-air-conditioner-when-away">
            Turning Off AC When Away Guide
          </Link>
          .
        </p>
      </section>
    </GuideArticleView>
  );
}
