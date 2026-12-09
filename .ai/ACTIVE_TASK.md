# Active Task

## Current Task

- Phase: AdSense "Low value content" Remediation — Round 2 (State Rate Pages)
- Date: December 3, 2026
- Context: AdSense rejected energybilllab.com again for "Low value content" (status updated Nov 28, 2026). Review attempts are rate-limited; the next review request is possible from **Dec 5, 2026**. Do not request review until remaining content work below is deployed and re-crawled.
- Finding: the 50 `/electricity-rates/[state]` pages shared ~80% identical text (repeated EIA explainer, generic "why bills differ" list, three templated FAQs + FAQ schema, identical guide-link block). This violates BRAIN.md §Programmatic pages ("Do not publish all 50 state pages by swapping a state name").
- Status:
  - DONE - Added `apps/web/src/features/state-rates/state-rate-analysis.ts`: pure, data-derived per-state findings (national rank among same-month states, year-over-year change, 24-month high/low/spread, summer vs winter average, related-state comparison with $ difference at 1,000 kWh). Findings are omitted when inputs are missing, and cross-state findings are skipped when the all-state snapshot month differs from the state's own latest month.
  - DONE - `StateRateAnalysisSection` component renders findings + related-state comparison table.
  - DONE - State page template: removed repeated boilerplate sections and the templated FAQ block/FAQ JSON-LD; condensed the EIA explainer to a short "About the rate shown" note; related-state link grid only renders when the comparison table is unavailable.
  - DONE - Unit tests: `apps/web/src/features/state-rates/__tests__/state-rate-analysis.test.ts`.
  - PASS - `pnpm format:check`, `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build:web` (171/171 pages).
- Guide consolidation (December 3, 2026): 50 → 42 guides, sitemap 159 → 151 URLs.
  - DONE - Retired 8 thin/overlapping guides with permanent (308) redirects in `apps/web/next.config.ts`:
    - laptop, Wi-Fi router, gaming PC, television, microwave, air fryer → `/guides/how-much-electricity-do-household-appliances-use` (new section 5: one comparison table at the canonical EIA benchmark rate + key caveats from the retired pages).
    - `peak-vs-off-peak-electricity-hours-explained` → `/guides/what-is-a-time-of-use-electricity-rate` (utility peak-hour examples table moved in).
    - `how-much-electricity-does-a-portable-air-conditioner-use` → `/guides/how-much-electricity-does-a-window-air-conditioner-use` (SACC / single-hose section + portable cost table moved in).
  - DONE - Removed entries from `content/guides.ts` and `content/guides-visuals.ts`; remapped related links; updated `/comparisons` links and `scripts/submit-indexnow.js`; updated count assertions in tests.
  - PASS - format, typecheck, lint, test (505 web), `build:web` (163/163 pages).
- Insights review (December 3, 2026): 23 → 20 indexed insights, sitemap 151 → 148 URLs.
  - Audit result: insights are largely original (low cross-page sentence reuse); no mass-produced pattern beyond dated titles.
  - DONE - Archived 3 overlapping/superseded insights with 308 redirects:
    - `august-2026-state-residential-electricity-price-spread-benchmark` (May 2026 data, superseded) → `/research/us-residential-electricity-rate-report`.
    - `august-2026-summer-thermostat-setting-cooling-cost-benchmark` (overlaps ceiling-fan/thermostat-setback insight) → `/guides/should-you-turn-off-the-air-conditioner-when-away`.
    - `august-2026-rooftop-solar-nem-3-net-billing-export-value-benchmark` (illustrative-only; covered by net metering guide) → `/guides/how-net-metering-affects-your-electric-bill`.
  - KEPT - tankless vs storage vs heat pump water heater (no other page covers tankless), EV vs gas, whole-house fan, census division breakdown.
  - PASS - format, typecheck, lint, test (505 web), `build:web` (160/160 pages).
- Insight rate freshness (December 3, 2026):
  - Finding: 18 published insights calculate costs at the May 2026 EIA average (18.44¢/kWh) and label that data period; the canonical benchmark is now 18.17¢/kWh (September 2026).
  - DONE - Added optional `costBenchmark` field to `InsightRecord`, set to `{ rateCentsPerKwh: 18.44, period: 'May 2026' }` on those 18 articles.
  - DONE - `apps/web/src/lib/insight-rate-update.ts` + article-page note: automatically shows the % difference vs `CANONICAL_ELECTRICITY_SNAPSHOT` (currently 1.5% lower) and disappears once they match. Figures themselves were not rewritten (accurate for their stated data period).
  - DONE - `apps/web/tests/insight-rate-update.test.ts` enforces that every published insight quoting 18.44 declares `costBenchmark`.
- Evergreen Rate Synchronization & September 2026 EIA Update (December 3, 2026):
  - DONE - Updated `CANONICAL_ELECTRICITY_SNAPSHOT`, `HISTORICAL_ELECTRICITY_BENCHMARKS`, and `BUNDLED_STATE_RATES_SNAPSHOT` (all 52 geographies) to September 2026 EIA Table 5.3 / 5.6.A (`18.17¢/kWh`, released Nov 24, 2026) — aligning static fallbacks, calculator defaults, and Insight rate-update notes with the live database.
  - DONE - Updated `CANONICAL_NATURAL_GAS_SNAPSHOT`, `HISTORICAL_NATURAL_GAS_BENCHMARKS` (adding August 2026 `$27.05/Mcf` and September 2026 `$26.05/Mcf`), and `BUNDLED_NATURAL_GAS_STATE_RATES_2026_09` (38 reporting states + 13 EIA Table 20 withheld/NA jurisdictions, released Nov 30, 2026).
  - DONE - Eliminated all hardcoded `18.44¢/kWh`, `18.4¢/kWh`, `16.5¢/kWh`, `32.40¢/kWh`, `32.5¢/kWh`, `14.8¢/kWh`, `18.31¢/kWh`, and `$19.73/Mcf` rates across evergreen `content/guides-visuals.ts`, `content/guides.ts`, guide pages (`how-billing-cycle-length-affects-electricity-bills`, `how-much-electricity-does-an-electric-furnace-use`, `how-much-electricity-does-an-electric-kettle-use`), `/compare-states`, and all 10 calculator FAQ sections by computing values dynamically from canonical EIA constants.
  - DONE - Synchronized `/data-sources` snapshot log and `sitemap.ts` `DEFAULT_LAST_MODIFIED` (`2026-12-03`).
- Remaining before requesting AdSense review (earliest Dec 5, 2026):
  1. Deploy updated commit and verify live routes, redirects, and September 2026 electricity & natural gas benchmarks.
  2. Submit updated `sitemap.xml` (148 URLs) in Search Console and request AdSense review on/after Dec 5, 2026.
- Governance: no Git write commands; all changes left unstaged.
- Suggested Commit: `fix(data): sync September 2026 EIA electricity & natural gas benchmarks and eliminate stale rates across evergreen guides & calculators`
