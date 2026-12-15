# Coche — v1 (Finn only)

- [x] Probe Finn: search JSON API + ad HTML structure, variant codes
- [x] Scaffold Next.js 16 + Tailwind 4 + Supabase client + vitest
- [x] Schema `supabase/migrations/001_coche.sql`
- [x] Parser (`src/lib/parse.ts`): specs, equipment, description, drivetrain, range variant, trim, features w/ negation
- [x] Scoring (`src/lib/score.ts`): weights, must-have, trim-standard
- [x] Ingest (`src/lib/ingest.ts`): search → upsert → price history → deactivate gone → detail fetch w/ time budget
- [x] Auth: password + HMAC cookie, `src/proxy.ts`
- [x] Dashboard: sliders, drivetrain, sort, weight drawer, cards, missing strip, favorite/hide, scrape button
- [x] Tests (16) green, build green, live parser check on 7 real ads
- [x] **User:** run migration SQL + expose `coche` schema in Supabase
- [x] Mobile pass: collapsible filter bar, 16:9 card images, status visible (verified via 390px screenshots)
- [x] Favicon (`src/app/icon.svg`), apple-icon, PWA manifest + 192/512/maskable icons
- [x] Distance-from-Oslo slider + fylke filter + "Nærmest Oslo" sort (Kartverket reverse geocode)
- [x] **User:** run `supabase/migrations/002_location.sql`, then «Hent fra Finn» to backfill coords/fylke
- [x] Fjord Nocturne design system (design/): dark tokens, Manrope + IBM Plex Mono, hairlines, pills, card radius 20; icon recolored
- [x] Bug: leasing ads (monthly price) leaked into feed → search now `sales_form=1`; 2 lease ads deactivated
- [ ] First real ingest + UI check in browser
- [ ] Verify `TRIM_STANDARD` against Volvo NO equipment lists
- [ ] Deploy to Vercel (env: APP_PASSWORD, SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

## Review
- Finn exposes a clean JSON search API — no HTML scraping needed for the list; only detail pages are HTML (cheerio).
- Score is computed client-side from stored `found_features`, so weight changes apply instantly without re-ingest.

# Sammenlign — winter-range comparison page (VG AutoIndex 2026)
Source data: `data/(+) AutoIndex 2026…mhtml` (saved VG+ article) → `src/data/autoindex.ts` (39 models, winter order; XC40 = #26 → 25 cars above it).
- [x] Extract AutoIndex dataset from saved article (chart: all 39 summer/winter; charging only for 20 models)
- [x] Probe spec source (ev-database.org); it has every field incl. −10 °C range and ISOFIX
- [x] `src/data/cars.ts`: per-car specs (boot, frunk, ISOFIX, towing, roof rails, AWD, heat pump, kWh, DC kW, WLTP, cold range), source URL each, null = unverified
- [x] Family-fit verdict with explicit thresholds (boot ≥ 400 L, 2× ISOFIX rear, …) shown on page
- [~] Prices: NOT done — EVDB has no NOK; Finn search link per car only (no estimates). Finn snapshot needs per-model variant codes.
- [x] Next 16 docs read (routing/Link), `/sammenlign` server page, nav link, check `src/proxy.ts` matcher
- [x] UI: pinned XC40/EX40 baseline + pick 2–3 cars side by side, fit toggle, caveats (model years 2021–25, perceived not measured, XC40 incl. pre-facelift)
- [x] tsc, lint, tests (24), build, desktop + 390px check

## Review (Sammenlign)
- 25 cars above XC40 on VG's winter chart; specs from EV Database, source URL per car, null = not stated.
- Gaps: no EVDB page read for Volvo Single Motor ER (RWD); EVDB has no NOK prices; AutoIndex charging score exists for 20/39 models only.
- Several pages are MY27 (Scenic, Enyaq, ID.3, Q4) or 2026 (Model 3/Y) — not the used cars; noted per car.
- Thresholds for family fit are a judgement call (src/lib/family-fit.ts), shown on the page.

## Søk etter EV6 og Mach-E i appen

- [x] Finn-søket tar med Kia EV6 (`1.777.8300`) og Ford Mustang Mach-E (`1.767.2000460`) — verifisert mot API (289 + 51 + 54 = 394 samlet)
- [x] `src/lib/models.ts`: modellfamilie avledet fra Finns `model`-felt (ingen migrasjon; gamle rader = volvo)
- [x] Volvo-spesifikk parsing (trim, Extended/Twin, nøkkelord for drivlinje) hoppes over for andre modeller
- [x] `harman_kardon` teller ikke for andre modeller; kort viser «AWD»/«RWD» uten Volvo-etiketter
- [x] Modellfilter (chips) i dashboardet — kun klient-state, ikke lagret i DB
- [x] Tester (`tests/models.test.ts`), lint, tsc, build; live-sjekk mot Finn (family-telling + detaljside-parsing for EV6/Mach-E)
- Review: ikke kjørt «Hent fra Finn» mot brukerens Supabase (nye annonser dukker opp først etter første henting). UI ikke sjekket visuelt i nettleser.
