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

const guide = energyGuides['how-much-electricity-does-a-gaming-pc-use']!;

export const metadata: Metadata = createPageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const usd = (value: number) => `$${value.toFixed(2)}`;
const monthlyKwh = (watts: number, hoursPerDay: number) => (watts * hoursPerDay * 30) / 1000;

const gpuTierRows = [
  {
    tier: 'Entry 1080p',
    examples: 'RTX 4060, RTX 5060, RX 7600',
    boardPower: '115W – 165W',
    systemWatts: 280,
  },
  {
    tier: 'Mid-range 1440p',
    examples: 'RTX 4070, RTX 5070, RX 7800 XT',
    boardPower: '200W – 265W',
    systemWatts: 420,
  },
  {
    tier: 'High-end 4K',
    examples: 'RTX 4080, RTX 5080, RX 7900 XTX',
    boardPower: '320W – 360W',
    systemWatts: 560,
  },
  {
    tier: 'Flagship',
    examples: 'RTX 4090, RTX 5090',
    boardPower: '450W – 575W',
    systemWatts: 750,
  },
];

const stateRows = [
  { state: 'Gaming (3D load)', range: 'Most of the PC’s rated draw', example: '300W – 750W' },
  {
    state: 'Browsing, video, desktop work',
    range: 'GPU and CPU at low clocks',
    example: '60W – 120W',
  },
  { state: 'Idle at the desktop', range: 'Fans and drives still running', example: '40W – 90W' },
  { state: 'Sleep', range: 'Memory kept powered for fast wake', example: '1W – 5W' },
];

const hoursOptions = [1, 2, 4, 6];

const platformRows = [
  { platform: 'Flagship gaming PC + monitor', watts: 700 },
  { platform: 'Mid-range gaming PC + monitor', watts: 420 },
  { platform: 'Current-gen console + 55" TV', watts: 300 },
  { platform: 'Gaming laptop on its charger', watts: 150 },
  { platform: 'Handheld or hybrid console (docked) + TV', watts: 120 },
];

// 80 PLUS efficiency at 50% load (115V internal, non-redundant).
const psuRows = [
  { rating: '80 PLUS Bronze', efficiency: 0.85 },
  { rating: '80 PLUS Gold', efficiency: 0.9 },
  { rating: '80 PLUS Platinum', efficiency: 0.92 },
  { rating: '80 PLUS Titanium', efficiency: 0.94 },
];
const PSU_COMPONENT_LOAD_WATTS = 400;
const PSU_HOURS_PER_DAY = 4;

export default function GuideGamingPcElectricityPage() {
  const rateCents = DEFAULT_ELECTRICITY_RATE_CENTS_PER_KWH;
  const rateUsd = rateCents / 100;
  const period = CANONICAL_ELECTRICITY_SNAPSHOT.displayPeriod;
  const { cheapest, mostExpensive } = getStateRateExtremes();

  const midKwh = monthlyKwh(420, 4);
  const midMonthlyCost = midKwh * rateUsd;

  const bronzeWall = PSU_COMPONENT_LOAD_WATTS / psuRows[0]!.efficiency;
  const goldWall = PSU_COMPONENT_LOAD_WATTS / psuRows[1]!.efficiency;
  const bronzeToGoldKwhYear = ((bronzeWall - goldWall) * PSU_HOURS_PER_DAY * 365) / 1000;

  return (
    <GuideArticleView guide={guide}>
      <section className={styles.section}>
        <h2>Gaming PC Watts, kWh & Monthly Cost</h2>
        <p>
          A mid-range gaming PC draws about <strong>300W–450W at the wall while gaming</strong>,
          plus 30W–60W for the monitor. Flagship builds with a top graphics card can pass 700W. A
          420W setup gaming 4 hours a day uses <strong>{midKwh.toFixed(1)} kWh a month</strong>.
        </p>
        <p>
          At the U.S. average residential rate of {rateCents.toFixed(2)}¢/kWh ({period}, EIA), that
          is about <strong>{usd(midMonthlyCost)} a month</strong> ({usd(midMonthlyCost * 12)} a
          year). The same habit costs {usd(midKwh * (cheapest.priceCentsPerKwh / 100))} a month in{' '}
          {cheapest.name} and {usd(midKwh * (mostExpensive.priceCentsPerKwh / 100))} in{' '}
          {mostExpensive.name}.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Power Draw by Graphics Card Tier</h2>
        <p>
          The graphics card (GPU) is the largest load in a gaming PC, so its tier sets most of the
          bill. Board power below is the manufacturer&apos;s rated total for the card. Whole-system
          wall draw adds the CPU (typically 65W–150W while gaming), motherboard, memory, drives,
          fans, and power supply losses, but not the monitor.
        </p>
        <div className={styles.tableWrapper}>
          <table
            aria-label="Gaming PC power draw and monthly cost by graphics card tier"
            className={styles.dataTable}
          >
            <caption>
              Gaming PC Draw by GPU Tier (4 hours of gaming a day, U.S. average rate)
            </caption>
            <thead>
              <tr>
                <th scope="col">Tier</th>
                <th scope="col">Example Cards</th>
                <th scope="col">GPU Board Power</th>
                <th scope="col">Typical PC Wall Draw</th>
                <th scope="col">Monthly kWh</th>
                <th scope="col">Monthly Cost</th>
              </tr>
            </thead>
            <tbody>
              {gpuTierRows.map((row) => {
                const kwh = monthlyKwh(row.systemWatts, 4);
                return (
                  <tr key={row.tier}>
                    <td>{row.tier}</td>
                    <td>{row.examples}</td>
                    <td>{row.boardPower}</td>
                    <td>~{row.systemWatts} W</td>
                    <td>{kwh.toFixed(1)} kWh</td>
                    <td>{usd(kwh * rateUsd)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className={styles.tableFootnote}>
          Wall draw figures are typical estimates for a demanding game at full GPU load. Games
          capped at a lower frame rate, or less demanding titles, draw noticeably less.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Gaming vs. Browsing vs. Sleep</h2>
        <p>
          A gaming PC only draws its full wattage while a game is pushing the GPU. The rest of the
          time it behaves much like an ordinary desktop:
        </p>
        <div className={styles.tableWrapper}>
          <table aria-label="Gaming PC power draw by activity" className={styles.dataTable}>
            <caption>Typical Gaming PC Draw by Activity (PC only, no monitor)</caption>
            <thead>
              <tr>
                <th scope="col">Activity</th>
                <th scope="col">What Is Happening</th>
                <th scope="col">Typical Draw</th>
              </tr>
            </thead>
            <tbody>
              {stateRows.map((row) => (
                <tr key={row.state}>
                  <td>{row.state}</td>
                  <td>{row.range}</td>
                  <td>{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Leaving a PC idling at the desktop overnight instead of sleeping wastes roughly 0.3–0.7
          kWh per night. Setting it to sleep after 15–30 minutes of inactivity removes most of that.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Monthly Cost by Hours Played</h2>
        <div className={styles.tableWrapper}>
          <table
            aria-label="Mid-range gaming PC monthly cost by daily gaming hours"
            className={styles.dataTable}
          >
            <caption>Mid-Range PC + Monitor (420W) Monthly Cost by Daily Gaming Hours</caption>
            <thead>
              <tr>
                <th scope="col">Gaming per Day</th>
                <th scope="col">Monthly kWh</th>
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
              {hoursOptions.map((hours) => {
                const kwh = monthlyKwh(420, hours);
                return (
                  <tr key={hours}>
                    <td>
                      {hours} hour{hours === 1 ? '' : 's'}
                    </td>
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
          Rates are the latest EIA monthly state averages and update when the site&apos;s rate data
          is refreshed. See your own state on the{' '}
          <Link href="/electricity-rates">electricity rates by state</Link> page.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Gaming PC vs. Console vs. Gaming Laptop</h2>
        <p>
          Consoles and laptops are built around a fixed power budget, so they cost far less per hour
          than a desktop with a high-end graphics card. Figures include the screen.
        </p>
        <div className={styles.tableWrapper}>
          <table
            aria-label="Monthly gaming electricity cost by platform"
            className={styles.dataTable}
          >
            <caption>
              Monthly Cost of 4 Hours a Day of Gaming by Platform (U.S. average rate)
            </caption>
            <thead>
              <tr>
                <th scope="col">Platform</th>
                <th scope="col">Typical Draw</th>
                <th scope="col">Monthly kWh</th>
                <th scope="col">Monthly Cost</th>
                <th scope="col">Annual Cost</th>
              </tr>
            </thead>
            <tbody>
              {platformRows.map((row) => {
                const kwh = monthlyKwh(row.watts, 4);
                return (
                  <tr key={row.platform}>
                    <td>{row.platform}</td>
                    <td>{row.watts} W</td>
                    <td>{kwh.toFixed(1)} kWh</td>
                    <td>{usd(kwh * rateUsd)}</td>
                    <td>{usd(kwh * rateUsd * 12)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Power Supply Size vs. Efficiency</h2>
        <p>
          A bigger power supply does not raise your bill. An 850W or 1,000W unit only delivers what
          the components ask for. What matters is <strong>efficiency</strong>: the share of wall
          power that reaches the components rather than turning into heat inside the PSU.
        </p>
        <div className={styles.tableWrapper}>
          <table
            aria-label="Wall draw by power supply efficiency rating"
            className={styles.dataTable}
          >
            <caption>
              Wall Draw for a {PSU_COMPONENT_LOAD_WATTS}W Component Load by 80 PLUS Rating (about
              50% load)
            </caption>
            <thead>
              <tr>
                <th scope="col">Rating</th>
                <th scope="col">Efficiency</th>
                <th scope="col">Wall Draw</th>
                <th scope="col">Lost as Heat</th>
              </tr>
            </thead>
            <tbody>
              {psuRows.map((row) => {
                const wall = PSU_COMPONENT_LOAD_WATTS / row.efficiency;
                return (
                  <tr key={row.rating}>
                    <td>{row.rating}</td>
                    <td>{Math.round(row.efficiency * 100)}%</td>
                    <td>{wall.toFixed(0)} W</td>
                    <td>{(wall - PSU_COMPONENT_LOAD_WATTS).toFixed(0)} W</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p>
          Moving from Bronze to Gold at this load saves about {(bronzeWall - goldWall).toFixed(0)}W
          while gaming. At {PSU_HOURS_PER_DAY} hours a day that is roughly{' '}
          {bronzeToGoldKwhYear.toFixed(0)} kWh, or {usd(bronzeToGoldKwhYear * rateUsd)}, a year at
          the national average. Worth choosing when you buy a new PSU, but not a reason to replace a
          working one.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Ways to Cut Gaming Electricity Use</h2>
        <ul>
          <li>
            <strong>Cap the frame rate</strong> at your monitor&apos;s refresh rate. Rendering
            frames the screen cannot show still costs power.
          </li>
          <li>
            <strong>Lower the GPU power limit</strong> by 10%–20% in the driver software. Many cards
            lose only a few percent of performance for a much larger drop in watts.
          </li>
          <li>
            <strong>Use sleep instead of idle</strong> overnight and when you step away.
          </li>
          <li>
            <strong>Count the heat in summer.</strong> Every 100W the PC draws adds about 341 BTU
            per hour to the room, which the air conditioner then has to remove.
          </li>
        </ul>
        <p>
          Measure your own setup with a plug-in power meter, then enter the wattage in the{' '}
          <Link href="/tools/appliance-energy-cost-calculator">
            Appliance Energy Cost Calculator
          </Link>
          . For the difference between watts and kilowatt-hours, see{' '}
          <Link href="/guides/kw-vs-kwh-explained">kW vs. kWh explained</Link>.
        </p>
      </section>
    </GuideArticleView>
  );
}
