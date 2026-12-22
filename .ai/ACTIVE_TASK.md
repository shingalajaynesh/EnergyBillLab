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
- Restore high-traffic device guides (December 11, 2026):
  - Finding: Search Console (last 3 months) showed the Wi-Fi router (60 clicks / 19.8k impressions, pos 6.0) and gaming PC (40 / 11.8k, pos 6.3) guides among the top pages; they had been 308-redirected into the household appliances hub on Dec 3.
  - DONE - Restored both guides with rewritten content: per-device wattage tables, GPU tier table, console comparison, PSU efficiency math, and cheapest/U.S./most-expensive state costs computed from `CANONICAL_ELECTRICITY_SNAPSHOT` and `BUNDLED_STATE_RATES_SNAPSHOT` via new `src/lib/state-rate-extremes.ts`.
  - DONE - Removed their redirects from `next.config.ts`, re-added registry, visual and IndexNow entries, and linked both from the appliances hub. Microwave, TV, portable AC, laptop and air fryer remain merged (low traffic).
  - DONE - Counts: 44 guides, 150 sitemap URLs, 132 publicRoutes. New `tests/restored-device-guides.test.ts`.
  - PASS - format, typecheck, lint, test (512 web), `build:web` (162/162).
  - Suggested Commit: `feat(guides): restore Wi-Fi router and gaming PC guides with current EIA state-rate cost tables`
- Trust pages & templated headings (December 15, 2026):
  - Finding: About, author profile and Editorial Policy were written in engineering jargon ("IEEE-754 decimal safety", "public-first", "pure TypeScript") that read as machine-written; author page exposed a location and job titles contrary to the publisher-identity rule (name + email only). Every guide used "Key Takeaways & Core Facts" + "Direct Answer: …" headings and every insight "Direct Answer & Summary" / "Key Analytical Findings" — a scaled-content pattern.
  - DONE - Rewrote `/about` and `/editorial-policy` (`content/pages.ts`) in reader-first language with concrete, verifiable practices (sources, formula checks, update rules, AI-assistance disclosure, corrections). No new credentials or anecdotes invented.
  - DONE - Rewrote `/authors/jaynesh-shingala`: removed location, "Software Engineer & Energy Data Analyst", 48-hour SLA and jargon; Person schema `jobTitle` now `Publisher` (also the default in `lib/structured-data.ts`).
  - DONE - Guide takeaway panel → "At a glance"; removed "Direct Answer:" prefix from 33 guide H2s; insight headings → "Summary" / "What the data shows"; content-page eyebrow "Trust foundation" → "Energy Bill Lab".
  - DONE - Homepage Open Graph/Twitter title no longer repeats the brand (`createPageMetadata` skips the suffix when a title already starts with the site name).
  - PASS - format, typecheck, lint, test (512 web), `build:web` (162/162).
  - Search Console (Dec 15, last 28 days): 414 clicks (+81%), 96.7K impressions (+133%), 141 indexed. Not-indexed items are expected (redirects, canonicals, intentional noindex on `/research` hub, retired insight and CSV) plus 3 junk 404s Google parsed from text like "/load)".
  - Suggested Commit: `fix(content): rewrite trust pages in reader-first language and remove templated guide/insight headings`
- Policy pages, wording & FAQ schema (December 15, 2026):
  - DONE - Expanded `/terms` (~140 → 7 sections: use, permitted reuse, ownership incl. EIA public data, no warranty, liability, outside links & AdSense, changes), `/disclaimer` (estimates, state averages vs own rate, EIA lag, appliance/savings assumptions, not professional advice, independence) and `/accessibility` (goal, what is built in, known limitations, report a barrier; removed 48-hour promise). AI-assistance disclosure in Editorial Policy kept by the owner's decision.
  - DONE - Removed "Practical Scenario:" (4 insights) and "Comprehensive" marketing wording (research, scorecard, tools hub).
  - DONE - Removed FAQPage JSON-LD from all 18 calculator/hub pages and the unused `createFaqStructuredData` helper (Google limits FAQ rich results to authoritative gov/health sites, so the markup only served as an SEO pattern). Visible, page-specific Q&A kept; headings now "Common questions about …".
  - DONE - `createPageMetadata` uses `{ absolute }` for child titles that already contain the brand ("About Energy Bill Lab", "Contact Energy Bill Lab") so the brand is not repeated.
  - DONE - New `tests/content-quality-guards.test.ts` (no FAQPage schema, banned template headings, no duplicate brand in titles, minimum policy-page length).
  - PASS - format, typecheck, lint, test (516 web), `build:web` (162/162).
  - Suggested Commit: `fix(content): expand policy pages, drop FAQ schema and templated wording`
- Insight consolidation (December 15, 2026): 20 → 8 indexed insights, sitemap 150 → 138 URLs.
  - Evidence: Search Console (Sep 14–Dec 13) showed all insights together at 23 clicks / 3.9K impressions; most had 0 clicks, several repeated a guide/tool or reported superseded May 2026 data.
  - DONE - Archived 12 with 308 redirects in `next.config.ts`: HPWH savings → tankless comparison insight; gas-vs-electric $/MMBtu → `/tools/heating-fuel-comparator`; appliance hierarchy, ductless mini-split, ceiling fan, TOU load shifting, May rooftop solar → matching guides; May electricity price, census division, May cooling demand → national rate report; April and May natural gas → `/natural-gas-rates`.
  - DONE - Renamed the 8 kept insights to plain slugs (`slug` and `id` changed; file/export names unchanged) with 308s from the dated slugs: `whole-house-fan-vs-central-ac-cost`, `tankless-vs-tank-vs-heat-pump-water-heater-cost`, `ev-vs-gas-car-cost-per-100-miles`, `hot-tub-electricity-cost`, `induction-vs-electric-vs-gas-cooktop-cost`, `heat-pump-auxiliary-heat-cost`, `water-heater-temperature-setting-standby-loss`, `home-battery-round-trip-efficiency`. Titles no longer start with "August 2026 … Benchmark"; meta titles no longer append "| EnergyBillLab"; cooktop meta rewritten (pos 4.9, 0 clicks).
  - DONE - Repointed internal links (electric furnace guide, revalidation route), visual config keys, IndexNow list (8 insights; only `appliances` and `home-energy-costs` categories, no pagination URLs). Redirect-integrity test now accepts published insight destinations.
  - DONE - Tests updated for archived status and new counts; guard added for undated insight slugs/titles.
  - PASS - format, typecheck, lint, test (517 web), `build:web` (150/150).
  - Open: `/natural-gas-rates` is indexable but excluded from the sitemap unless `NATURAL_GAS_LAUNCH_ENABLED`/`NATURAL_GAS_DATA_AVAILABLE` and `NATURAL_GAS_DATA_VERIFIED` are `true` in production — owner to confirm.
  - Suggested Commit: `refactor(insights): consolidate 20 insights into 8 with plain slugs and 308 redirects`
- Accuracy audit (December 22, 2026): AdSense status is still the Nov 28, 2026 "Low value content" decision, which predates the Dec 3/9/15 deployments. No manual actions, security issues, or Policy center issues.
  - DONE - Corrected claims that contradicted the cited agency: smart thermostat (8% / $50 per ENERGY STAR), pool pump, heat pump water heater, dehumidifier humidity range and savings. Removed unsupported refrigerator, dryer, and portable AC percentages, and the RECS/ASHRAE "August 2026 Reference" notes on the scorecard and heating comparator.
  - DONE - Replaced dead source links (energy.gov Energy Saver pages, FTC templates, Nebraska Power Review Board); added third-party vendor cookie and opt-out wording to `/privacy`.
  - PASS - format, typecheck, lint, test (517 web), `build:web`.
  - OPEN - Historical state rates in the database are stale: Sep 2025 differs from EIA final values in 45 of 50 states, and the year-over-year direction is wrong for Indiana, Kentucky, and Nevada. Rhode Island, Vermont, and South Dakota have only one month of history. Owner approved the backfill on December 22, 2026, but EIA refused the local network (HTTP 403 "Access Denied" with a valid key), so nothing was written. Run `.github/workflows/eia-backfill.yml` (manual, dry run by default; needs `EIA_API_KEY` and `DATABASE_URL` secrets). The default URL in `eia-sync.yml` returns 404, so confirm the daily sync is working. `/data-sources` or `/methodology` text says revised records are updated, so this must be true.
  - OPEN - The 8 published insights still use May 2026 rates and dense templated wording ("Data Provenance", "Thermodynamic Fact"); rewrite in plain language with current rates.
  - Suggested Commit: `fix(content): correct agency claims, dead source links, and privacy ad disclosure`
- Remaining before requesting AdSense review (earliest Dec 5, 2026):
  1. Deploy updated commit and verify live routes, redirects, and September 2026 electricity & natural gas benchmarks.
  2. Submit updated `sitemap.xml` (148 URLs) in Search Console and request AdSense review on/after Dec 5, 2026.
- Governance: no Git write commands; all changes left unstaged.
- Suggested Commit: `fix(data): sync September 2026 EIA electricity & natural gas benchmarks and eliminate stale rates across evergreen guides & calculators`

## Insight rewrite (December 22, 2026)

- Rewrote the 8 indexed Insights in plain language. URLs, IDs and publish dates are unchanged.
- Costs are computed from one pinned rate in `apps/web/src/content/insights/insight-rates.ts`
  (EIA September 2026, 18.17 cents/kWh). When the site benchmark moves on, the pages show the
  automatic rate-update note.
- Charts read the same exported figures as the article tables.
- Material corrections, disclosed on the pages: water heater 140F to 120F savings ($124 to about
  $20 a year), cooktop energy (DOE test cycle), hot tub use (DOE model), battery losses, and the
  unsourced heat pump lockout savings range (removed).
- `tests/insight-plain-language.test.ts` guards jargon, snippet length, table shape, and
  chart/text agreement for indexed Insights.
- Suggested commit: `fix(insights): rewrite 8 articles in plain language with sourced figures`

## State page local guides (December 22, 2026)

- First 5 states with hand-written, sourced local guides: Texas, California, Florida, Ohio,
  Pennsylvania. Data lives in `apps/web/src/content/state-guides.ts`; rendered by
  `StateLocalGuideSection` only for states that have a guide.
- Each guide adds: 2024 EIA average use and bill (Table 5A), main heating fuel (EIA RECS 2020),
  how prices are set, what to check on the bill, and bill help with verified official links.
- Each guide's `reviewedAt` must be updated whenever its program amounts or dates are rechecked.
  Ohio's reconnect order and HEAP dates, and Pennsylvania's December 2026 Price to Compare
  figures, are time-limited.
- All 50 states now have a guide (second pass, same day). The other 45 live in
  `apps/web/src/content/state-guide-data/{northeast,south,midwest,west}.ts`; shared types,
  U.S. benchmarks and common sources are in `shared.ts`. No state needed `noindex`.
- Household figures were cross-checked against a fresh copy of EIA Table 5A (all 50 match), and
  every "% above/below average" claim was checked against it. Shutoff rules come from the LIHEAP
  Clearinghouse disconnect table (April 2026). All 123 guide URLs were fetched; broken ones were
  replaced, and phone numbers not shown on the linked page were removed.
- Propane and fuel oil heating rows show only where the share is 5% or more; the natural gas row
  is omitted where EIA withholds the figure (Hawaii).
- The 45 states' `metaDescription` and `overview` were rewritten in plain language, and wrong key
  factors were corrected (Arizona SRP is not ACC-regulated; CO, MN, WI, VT do not mainly use
  electric heat).
- Bug fix: `getStatePageData` cached the whole page model, including editorial config, in the
  Next data cache, which survives builds and deployments. Text edits to a state page could stay
  invisible for up to 24 hours. Config is now always taken from the current build
  (`tests/state-page-data-cache.test.ts`).
- Suggested commit: `feat(states): add sourced local guides to all 50 state rate pages`
