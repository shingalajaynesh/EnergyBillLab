import { calculateApplianceCost } from '@energy-bill-lab/calculation-engine';
import type { Metadata } from 'next';
import Link from 'next/link';

import { GuideArticleView } from '@/components/guide-article-view';
import { energyGuides } from '@/content/guides';
import { createPageMetadata } from '@/lib/metadata';
import {
  DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH,
  DEFAULT_ELECTRICITY_BENCHMARK_DISCLOSURE,
} from '@/lib/constants/electricity';

import styles from '@/components/guide-article-view.module.css';

const guide = energyGuides['how-much-electricity-do-household-appliances-use']!;

export const metadata: Metadata = createPageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

export default function GuideApplianceUsagePage() {
  // Execute shared calculation engine for worked example
  const workedExampleResult = calculateApplianceCost({
    wattage: 1500,
    hoursPerDay: 8,
    days: 30,
    rateCentsPerKwh: DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH,
    dutyCyclePercent: 100,
  });

  const rateDollars = DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH / 100;

  const applianceRows = [
    {
      name: 'LED Light Bulb (100W Equivalent)',
      watts: '14 W',
      hours: '6 hours',
      duty: '100%',
      kwh: 2.52,
    },
    { name: '55" Smart Television', watts: '110 W', hours: '5 hours', duty: '100%', kwh: 16.5 },
    {
      name: 'ENERGY STAR Refrigerator (18 cu ft)',
      watts: '150 W',
      hours: '24 hours',
      duty: '35% (cycling)',
      kwh: 37.8,
    },
    {
      name: 'Desktop Computer & Dual Monitors',
      watts: '200 W',
      hours: '8 hours',
      duty: '100%',
      kwh: 48.0,
    },
    { name: 'Dishwasher (Heated Dry)', watts: '1,200 W', hours: '1 hour', duty: '100%', kwh: 36.0 },
    {
      name: 'Electric Clothes Dryer',
      watts: '4,000 W',
      hours: '0.75 hours',
      duty: '100%',
      kwh: 90.0,
    },
  ];

  // Small electronics & kitchen devices (consolidated from former single-device guides).
  // kWh = watts × hours/day × 30 days ÷ 1,000 — one stated assumption per device.
  const smallDeviceRows = [
    { name: 'Laptop (office work & browsing)', watts: 30, hoursPerDay: 8, usage: '8 hours/day' },
    { name: 'Wi-Fi router + modem', watts: 10, hoursPerDay: 24, usage: 'Always on (24 hours/day)' },
    {
      name: 'Gaming PC + monitor (while gaming)',
      watts: 500,
      hoursPerDay: 4,
      usage: '4 hours/day of gaming',
    },
    { name: '65" OLED TV', watts: 150, hoursPerDay: 4, usage: '4 hours/day' },
    {
      name: 'Microwave (outlet input power)',
      watts: 1200,
      hoursPerDay: 10 / 60,
      usage: '10 minutes/day',
    },
    { name: 'Air fryer', watts: 1500, hoursPerDay: 20 / 60, usage: '20 minutes/day' },
  ].map((row) => ({ ...row, kwh: (row.watts * row.hoursPerDay * 30) / 1000 }));

  return (
    <GuideArticleView guide={guide}>
      <section className={styles.section}>
        <h2>1. Understanding Power Ratings: Watts vs. Kilowatts</h2>
        <p>
          Electrical appliances are labeled with a power rating in <strong>Watts (W)</strong> or{' '}
          <strong>Kilowatts (kW)</strong> (where 1 kW = 1,000 Watts). This rating indicates the rate
          at which the appliance consumes electrical energy when active.
        </p>
        <p>
          Your electric utility does not bill you for Watts directly; it bills you for total energy
          consumed over time, measured in <strong>kilowatt-hours (kWh)</strong>. One kWh represents
          1,000 Watts of electrical power drawn continuously for one hour.
        </p>
      </section>

      <section className={styles.section}>
        <h2>2. Core Energy Calculation Formula</h2>
        <p>
          To calculate monthly electricity consumption (kWh) and cost for any appliance, use the
          standard formula:
        </p>
        <div className={styles.formulaBox}>
          Period kWh = (Appliance Watts × Hours per Day × Days × Duty Cycle %) ÷ 100,000
          <br />
          Period Cost (USD) = (Period kWh × Electricity Rate in ¢/kWh) ÷ 100
        </div>
        <p>
          Where <strong>Duty Cycle %</strong> represents the fraction of time the appliance draws
          active power while turned on (e.g., 50% for a cycling refrigerator compressor).
        </p>
      </section>

      <section className={styles.section}>
        <h2>3. Why Two 1,500W Appliances Have Different Monthly Costs</h2>
        <p>
          A common source of confusion is comparing appliances with equal nameplate wattage. A
          1,500W toaster and a 1,500W space heater draw the exact same 1.5 kW when active. However,
          a toaster operates for only 3 minutes per day (0.05 hours), whereas a space heater might
          run for 8 hours daily.
        </p>
        <ul>
          <li>
            <strong>1,500W Toaster (3 min/day for 30 days):</strong> 1,500W × 0.05 hrs × 30 days ÷
            1,000 = <strong>2.25 kWh/month</strong> (${(2.25 * rateDollars).toFixed(2)}/month at{' '}
            {DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH}¢/kWh).
          </li>
          <li>
            <strong>1,200W Electric Kettle (5 min/boil, 3 boils/day):</strong> 1,200W × 0.25 hrs ×
            30 days ÷ 1,000 = <strong>9.00 kWh/month</strong> (${(9.0 * rateDollars).toFixed(2)}
            /month). See our detailed{' '}
            <Link href="/guides/how-much-electricity-does-an-electric-kettle-use">
              Electric Kettle Electricity Usage Guide
            </Link>
            .
          </li>
          <li>
            <strong>1,500W Space Heater (8 hrs/day for 30 days):</strong> 1,500W × 8.0 hrs × 30 days
            ÷ 1,000 = <strong>360.00 kWh/month</strong> (${(360.0 * rateDollars).toFixed(2)}/month
            at {DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH}¢/kWh).
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>4. Typical Household Appliance Power Benchmarks</h2>
        <p>
          Below is a reference benchmark table showing typical wattage ratings, estimated daily
          runtimes, and monthly energy consumption for common home appliances, calculated using the
          national benchmark of {DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH}¢/kWh (
          {DEFAULT_ELECTRICITY_BENCHMARK_DISCLOSURE}):
        </p>
        <div className={styles.tableWrapper}>
          <table aria-label="Appliance Power Consumption Benchmarks">
            <caption>Illustrative Appliance Wattage & Monthly Energy Consumption Baselines</caption>
            <thead>
              <tr>
                <th scope="col">Appliance</th>
                <th scope="col">Typical Rated Watts</th>
                <th scope="col">Daily Runtime</th>
                <th scope="col">Est. Duty Cycle</th>
                <th scope="col">Est. Monthly kWh</th>
                <th scope="col">Est. Monthly Cost (@ {DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH}¢)</th>
              </tr>
            </thead>
            <tbody>
              {applianceRows.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.watts}</td>
                  <td>{row.hours}</td>
                  <td>{row.duty}</td>
                  <td>{row.kwh.toFixed(2)} kWh</td>
                  <td>${(row.kwh * rateDollars).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section}>
        <h2>5. Electronics & Small Kitchen Appliances Compared</h2>
        <p>
          Small devices are where nameplate wattage misleads people most. A microwave or air fryer
          draws more power than a gaming PC, but runs for minutes instead of hours. An always-on
          router draws very little, but never stops. The table below puts them side by side using
          one usage assumption per device and the same {DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH}¢/kWh
          benchmark ({DEFAULT_ELECTRICITY_BENCHMARK_DISCLOSURE}):
        </p>
        <div className={styles.tableWrapper}>
          <table aria-label="Electronics and Small Kitchen Appliance Electricity Use">
            <caption>
              Electronics & Small Kitchen Appliances: Monthly kWh and Cost (30 days)
            </caption>
            <thead>
              <tr>
                <th scope="col">Device</th>
                <th scope="col">Typical Draw While On</th>
                <th scope="col">Usage Assumption</th>
                <th scope="col">Est. Monthly kWh</th>
                <th scope="col">Est. Monthly Cost (@ {DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH}¢)</th>
              </tr>
            </thead>
            <tbody>
              {smallDeviceRows.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.watts.toLocaleString('en-US')} W</td>
                  <td>{row.usage}</td>
                  <td>{row.kwh.toFixed(2)} kWh</td>
                  <td>${(row.kwh * rateDollars).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          For device-level detail, see the full{' '}
          <Link href="/guides/how-much-electricity-does-a-wifi-router-use">
            Wi-Fi router electricity guide
          </Link>{' '}
          (modems, mesh nodes, and state-by-state annual cost) and the{' '}
          <Link href="/guides/how-much-electricity-does-a-gaming-pc-use">
            gaming PC electricity guide
          </Link>{' '}
          (graphics card tiers, consoles, and power supply efficiency).
        </p>
        <ul>
          <li>
            <strong>Charger and power-supply ratings are maximums.</strong> A 65W or 100W laptop
            charger rarely delivers that much; typical office work draws 15W–45W. The same applies
            to a gaming PC&apos;s 750W–850W power supply, which runs closer to 300W–600W while
            gaming and 50W–100W while browsing.
          </li>
          <li>
            <strong>Always-on devices add up.</strong> A 10W router and modem uses about 7.2 kWh a
            month because it runs 720 hours. A three-node mesh Wi-Fi system can draw two to three
            times that. A microwave clock (2W–4W) and a smart TV in network standby (0.5W–2W) are
            small, constant loads of the same kind; see our{' '}
            <Link href="/guides/what-is-vampire-power-and-how-much-does-it-cost">
              vampire power guide
            </Link>
            .
          </li>
          <li>
            <strong>Microwave input vs. output watts.</strong> A microwave sold as 1,000W usually
            means cooking output; it draws roughly 1,100W–1,800W from the outlet. Use the input
            figure (on the label or in the manual) when estimating cost.
          </li>
          <li>
            <strong>Air fryer vs. oven.</strong> An air fryer (1,400W–1,800W) heats a 3–6 quart
            chamber in 2–3 minutes, so it usually uses less energy than a full-size oven for one or
            two servings. For multi-rack family meals the oven is often more efficient per serving;
            compare with our{' '}
            <Link href="/guides/how-much-does-it-cost-to-run-an-electric-oven">
              electric oven cost guide
            </Link>
            .
          </li>
          <li>
            <strong>Screen size and mode drive TV cost.</strong> LED/LCD TVs typically draw
            30W–120W; large OLED sets in HDR mode can reach 100W–220W. Lowering brightness or using
            an energy-saving picture mode is the biggest lever.
          </li>
        </ul>
        <p>
          To model your own device and hours, use the{' '}
          <Link href="/tools/appliance-energy-cost-calculator">
            Appliance Energy Cost Calculator
          </Link>
          .
        </p>
      </section>

      <section className={styles.section}>
        <h2>6. Engine-Verified Calculation Example</h2>
        <div className={styles.workedExampleCard}>
          <h3>
            Calculation Case Study: 1,500W Appliance (8 hrs/day at{' '}
            {DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH}¢/kWh)
          </h3>
          <p>
            Using Energy Bill Lab&apos;s calculation engine, here is the exact step-by-step output
            for a 1,500W load running 8 hours daily over a 30-day billing period (
            {DEFAULT_ELECTRICITY_BENCHMARK_DISCLOSURE}):
          </p>
          <div className={styles.exampleGrid}>
            <div className={styles.exampleItem}>
              <div className={styles.label}>Calculation Formula</div>
              <div className={styles.value}>{workedExampleResult.workedExample.formulaSummary}</div>
            </div>
            <div className={styles.exampleItem}>
              <div className={styles.label}>Step 1: Period kWh</div>
              <div className={styles.value}>{workedExampleResult.workedExample.step1Kwh}</div>
            </div>
            <div className={styles.exampleItem}>
              <div className={styles.label}>Step 2: Total Cost</div>
              <div className={styles.value}>{workedExampleResult.workedExample.step2Cost}</div>
            </div>
            <div className={styles.exampleItem}>
              <div className={styles.label}>Annual Estimate</div>
              <div className={styles.value}>
                {workedExampleResult.annualKwh} kWh (${workedExampleResult.annualCostUsd})
              </div>
            </div>
          </div>
          <p>
            <em>
              Note: Actual energy consumption varies depending on appliance age, efficiency
              maintenance, and household operating conditions.
            </em>
          </p>
        </div>
      </section>
    </GuideArticleView>
  );
}
