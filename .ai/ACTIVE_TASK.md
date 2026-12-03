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
  - Finding: 18 published insights calculate costs at the May 2026 EIA average (18.44¢/kWh) and label that data period; the canonical benchmark is now 18.16¢/kWh (August 2026).
  - DONE - Added optional `costBenchmark` field to `InsightRecord`, set to `{ rateCentsPerKwh: 18.44, period: 'May 2026' }` on those 18 articles.
  - DONE - `apps/web/src/lib/insight-rate-update.ts` + article-page note: automatically shows the % difference vs `CANONICAL_ELECTRICITY_SNAPSHOT` (currently 1.5% lower) and disappears once they match. Figures themselves were not rewritten (accurate for their stated data period).
  - DONE - `apps/web/tests/insight-rate-update.test.ts` enforces that every published insight quoting 18.44 declares `costBenchmark`.
  - PASS - format, typecheck, lint, test (508 web), `build:web` (160/160; note renders on 17 indexed articles).
- Known follow-up: evergreen guide content still hardcodes 18.44¢/kWh — ~20 chart captions/values in `content/guides-visuals.ts`, the electric kettle guide, two guide examples (billing cycle, electric furnace), and the `compare-states` fallback rate.
- Remaining before requesting AdSense review (earliest Dec 5, 2026):
  1. Deploy and confirm state pages, redirects, merged guides, and archived insights live.
  2. Submit the updated sitemap in Search Console; confirm indexing and real traffic.
- Governance: no Git write commands; all changes left unstaged.
- Suggested Commits:
  1. `feat(state-rates): replace templated state page boilerplate with data-derived per-state analysis`
  2. `refactor(guides): consolidate 8 thin and overlapping guides into canonical pages with 308 redirects`
  3. `refactor(insights): archive 3 overlapping insights with 308 redirects`
  4. `feat(insights): show automatic rate-update note when article benchmark differs from current EIA rate`
