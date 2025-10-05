# INSTRUCTIONS.md

This document defines the **scope, milestones, and actionable tasks** to build the “DeltaV Lab” web app from a single CSV dataset. It is written for autonomous/agentic developer systems and **aligned with OpenHands Prompting Best Practices** (concrete, location‑specific, appropriately scoped).

**Provided files (initially):**
- `INSTRUCTIONS.md` (this document)
- `rocket_specs_2025-10-05-v1.csv` (source dataset)

No other files or resources are supplied. The agent will create all other files during implementation.

---

## A) OpenHands‑aligned prompting guide (project‑specific)

Use prompts that are **concrete**, **location‑specific**, and **≤100 LOC impact**. Break work into small tickets. Always include **file paths** and **exact function/component names**. Attach logs/errors when fixing issues.

### Prompt templates (copy/paste and edit)
- **Create file**  
  > Create `<path>/<FileName>.tsx` exporting `<ComponentName>`. It renders props `{...}` and matches the design in `<spec>`. Add Tailwind classes from the prompt. Max 100 LOC.

- **Modify existing file (function)**  
  > In `<path>/<file>.ts`, add a function `parseRocketsCsv(csv: string): Rocket[]`. Requirements: (1) use Zod schema `RocketSchema` to validate, (2) compute `ve` from `ISP_*` when missing using `g0=9.80665`, (3) coerce numbers, (4) return `Rocket[]`. Keep changes under 80 LOC.

- **Bug fix with error context**  
  > Fix the `TypeError` in `<path>/<file>.tsx` line 42: “cannot read properties of undefined (map)”. Ensure `rockets` is non-null and typed. Add a guard and empty state. Limit to 50 LOC.

- **Small UI feature**  
  > In `<path>/<file>.tsx`, add a filter chip group for `Status` with options `Operational|Test|Development`. Wire to `useSearchParams()` and filter the list. ≤ 80 LOC.

**Always include**: file paths, symbol names, constraints (LOC, perf, a11y), and acceptance checks.

---

## B) Git workflow & versioning (mandatory)

- **Initialize Git** immediately. Use a new repo. Require commit history for rollback.
- **Branching model**: feature branches off `main`.
  - Branch names: `feat/v0.2-explorer-cards`, `fix/parse-nan`, `chore/ci`.
- **Commits**: small, focused; **Conventional Commits** style:
  - `feat(explorer): add RocketCard grid`
  - `fix(parser): handle missing ISP with null`
- **Tags**: tag each milestone on `main` exactly: `v0.1.0`, `v0.2.0`, … `v1.0.0`.
- **Rollback**: prefer `git revert <sha>` over reset. Create a “pre‑milestone” tag before refactors (e.g., `pre-v0.6-refactor`).
- **PRs** (even if solo): open PRs from feature branches into `main`, run tests, squash‑merge. Keep PRs < 300 LOC.

---

## C) Target repository layout

Create the following structure progressively (you may adjust minor details if technically justified):

```
/app
  /explorer/page.tsx
  /compare/page.tsx
  /lab/page.tsx
/components
  RocketCard.tsx
  Drawer.tsx
  FilterChips.tsx
  DataConfidenceBadge.tsx
  Charts.tsx
/lib
  csv.ts          # CSV → JSON transformer (used by build script)
  schema.ts       # Zod schema
  units.ts        # unit helpers
  types.ts        # Rocket, DatasetMeta types
  data.ts         # data access; loads public/rockets.json
/public
  rockets.json    # build artifact from CSV
  health.json     # static build-time health info for GH Pages
/scripts
  build-data.ts   # node script to read CSV and emit rockets.json + health.json
/tests
  transform.test.ts
  lab-math.test.ts
  explorer.e2e.spec.ts  # later
```

---

## 0) Scope & objectives

**Goal:** A responsive, nerd-friendly reference and playground for Δv-relevant rocket specs with fast lookup, comparisons, and calculators, plus solid data provenance.

**Primary capabilities to deliver:**
1. **Explorer:** searchable/filterable catalog of rockets with detail drawers and source links.
2. **Compare:** up to 4 rockets side-by-side (table + basic charts).
3. **Δv Lab:** single-stage and multi-stage calculators; shareable state.
4. **Citations:** per-field source display (from dataset links).
5. **Responsiveness & A11y:** first-class mobile, keyboard, and screen-reader support.
6. **Performance:** static data, light JS, good Core Web Vitals.
7. **PWA:** offline read-only access to dataset and core views.

**Assumed stack (unless instructed otherwise):**
- Next.js (App Router) + React + TypeScript
- Tailwind + shadcn/ui
- Recharts (or D3 for custom Δv curve)
- Zod for schema validation

You MAY choose an equivalent stack if it meets the requirements and keeps bundle size modest.

---

## 1) Data model

CSV fields (typical):
- `Company`, `Rocket`, `Status`, `Stages`, `Propellants`, `Engines`  
- `ISP_SL_s`, `v_e_SL_mps|v_e_SL_m_s`, `ISP_VAC_s`, `v_e_VAC_mps|v_e_VAC_m_s`  
- `Liftoff_Mass_kg`, `Payload_LEO_kg`, `Payload_SSO_kg`, `Payload_GTO_kg`  
- `Reusability`, `Notes`, `Wiki`, `Specs/Docs`

**Compute rules**
- `ISP_SL_s` → booster sea‑level Isp; `ISP_VAC_s` → upper‑stage vacuum Isp.
- If `v_e_*` is missing, compute with \( v_e = I_{sp}\,g_0 \), \( g_0=9.80665 \ \mathrm{m/s^2} \).
- Keep units explicit; expose UI toggles (kg↔lb, m/s↔km/s).

**Validation**
- Zod schema; required identity keys: `Company`, `Rocket`.
- Coerce numerics; store `null` not `NaN`.
- `dataVersion` derived from filename suffix `…-v1.csv`.

---

## 2) Milestones & actionable items

Each milestone ships a runnable, tested slice. Tasks below are **location‑specific** and **scoped** for OpenHands prompts.

### v0.1.0 — Project bootstrap & data ingestion
**Actions**
1. **Init repo & Git**
   - `git init && git add . && git commit -m "chore: initial commit"`
   - Create `main` branch; push remote if available.
2. **Scaffold app**
   - Create Next.js + TS project; enable App Router; add Tailwind and shadcn.
3. **Data schema & types**
   - Add `/lib/types.ts`: define `Rocket`, `DatasetMeta` interfaces.
   - Add `/lib/schema.ts`: Zod `RocketSchema` and `DatasetSchema`.
4. **CSV→JSON build**
   - Add `/scripts/build-data.ts`: read `rocket_specs_2025-10-05-v1.csv`, validate, compute `v_e`, write `/public/rockets.json` **and `/public/health.json`**.
   - Add `npm script`: `"build:data": "ts-node scripts/build-data.ts"`.
5. **Tests**
   - Add `/tests/transform.test.ts`: unit tests for CSV→JSON transformation and schema.

**Acceptance**
- `npm run build:data` generates `public/rockets.json` and `public/health.json`.
- All unit tests green.

**Suggested OpenHands tickets**
- Create `/lib/schema.ts` with Zod schemas (≤100 LOC).
- Implement `/scripts/build-data.ts` parser (≤100 LOC).

---

### v0.2.0 — Explorer (list + filters) [MVP UI]
**Actions**
1. **UI components**
   - `/components/RocketCard.tsx`: compact card with name, company, status pill, Isp SL/VAC, liftoff mass, LEO payload, link icons.
   - `/components/FilterChips.tsx`: chips for `Status`, `Stages`, `Propellants` substring, `Reusability`.
2. **Explorer page**
   - `/app/explorer/page.tsx`: grid (mobile 2‑col, desktop 4–6‑col), search input, filter chips, URL‑encoded state.
3. **Data access**
   - `/lib/data.ts`: `getRockets()` reads `/public/rockets.json` (RSC‑safe).

**Acceptance**
- Search/filter latency < 50ms for ≤200 rows.
- No horizontal scroll on mobile.
- Lighthouse mobile perf ≥ 85.

**Suggested OpenHands tickets**
- Implement `/components/RocketCard.tsx` (≤100 LOC).
- Add `/components/FilterChips.tsx` + wire to URL (≤100 LOC).
- Build `/app/explorer/page.tsx` consuming `getRockets()` (≤100 LOC).

---

### v0.3.0 — Detail drawer & citations
**Actions**
1. **Drawer**
   - `/components/Drawer.tsx`: accessible drawer (right/bottom).
2. **Details**
   - Extend `RocketCard` click → open drawer showing: stages, engines, propellants, reusability; Δv‑relevant numbers grouped.
   - Inline tooltips for m₀, m_f, Isp, \(v_e\).
   - External links: `Wiki`, `Specs/Docs` open in new tab.
3. **Confidence badge**
   - `/components/DataConfidenceBadge.tsx`: “Official spec” / “Derived” / “Estimate”.

**Acceptance**
- Keyboard: `Enter` opens, `Esc` closes, focus trapped.
- Screen readers announce drawer semantics.
- QA console logs for external link clicks (dev only).

**Suggested OpenHands tickets**
- Create `/components/Drawer.tsx` with a11y (≤100 LOC).
- Add confidence badge component (≤80 LOC).
- Wire card → drawer flow (≤80 LOC).

---

### v0.4.0 — Compare (table)
**Actions**
1. **Compare page**
   - `/app/compare/page.tsx`: read selected IDs from URL; render table with frozen first column; diff highlighting.
2. **Card selection**
   - Add checkbox on `RocketCard`; sticky “Compare (n)” button.
3. **Export**
   - CSV export for visible rows.

**Acceptance**
- Works with 2–4 rockets; disabled with <2.
- Keyboard navigation + visible focus.
- Snapshot test for mixed nulls.

**Suggested OpenHands tickets**
- Build `/app/compare/page.tsx` table (≤120 LOC).
- Add selection to `RocketCard` (≤60 LOC).
- Implement CSV export helper in `/lib/data.ts` (≤60 LOC).

---

### v0.5.0 — Δv Lab (single‑stage)
**Actions**
1. **Lab page**
   - `/app/lab/page.tsx`: single‑stage calculator.
2. **Utilities**
   - `/lib/units.ts`: `toKmPerS`, mass conversions; math helpers for \(\Delta v = I_{sp} g_0 \ln(m_0/m_f)\).
3. **Integration**
   - Button on drawer: “Send to Δv Lab” pre‑fills fields.

**Acceptance**
- Accuracy ±0.1 m/s vs tests.
- Guard invalid inputs; show errors.

**Suggested OpenHands tickets**
- Implement `lab/page.tsx` calculator UI (≤120 LOC).
- Add math helpers in `/lib/units.ts` (≤80 LOC).
- Wire “Send to Lab” (≤40 LOC).

---

### v0.6.0 — Δv Lab (multi‑stage) + shareable state
**Actions**
1. **Stages editor**
   - Add/remove stages; per‑stage \(I_{sp}\), wet/dry or mass ratio.
2. **Sum Δv**
   - Compute \(\sum v_{e,i}\ln(m_{0,i}/m_{f,i})\) and optional fixed loss margin input.
3. **Sharable URLs**
   - Encode calculator state in querystring.

**Acceptance**
- URL reload restores identical state.
- Validation pinpoints invalid stage.

**Suggested OpenHands tickets**
- Implement stages list editor (≤120 LOC).
- Add URL state serialization (≤80 LOC).
- Add loss margin to results (≤40 LOC).

---

### v0.7.0 — Charts (compare & lab)
**Actions**
1. **Compare charts**
   - `/components/Charts.tsx`: payload vs LEO scatter; Isp beeswarm grouped by engine family.
2. **Lab chart**
   - Δv curve with draggable markers.

**Acceptance**
- Responsive charts; labeled axes w/ units.
- Tooltips show exact values and rocket name.

**Suggested OpenHands tickets**
- Implement scatter & beeswarm (≤140 LOC).
- Implement Δv curve chart (≤120 LOC).

---

### v0.8.0 — Mobile polish, A11y, i18n hooks
**Actions**
- Bottom sheet drawer on mobile; swipe‑to‑close.
- Keyboard shortcuts: `/` search, `c` Compare, `l` Lab.
- Add roles/labels/skip links/reduced motion.
- Isolate EN strings (i18n‑ready).

**Acceptance**
- A11y manual pass (NVDA/VoiceOver).
- Lighthouse A11y ≥ 95; Best Practices ≥ 95.

**Suggested OpenHands tickets**
- Mobile drawer gestures (≤100 LOC).
- Keyboard shortcuts in Explorer (≤60 LOC).
- Add i18n scaffolding (≤80 LOC).

---

### v0.9.0 — PWA + performance + QA hardening
**Actions**
- PWA manifest, icons, offline cache (Workbox) for JSON + core routes.
- Performance: route code‑splitting, memoization, chart tree‑shaking.
- Error boundaries and empty states.
- E2E smoke tests: Explorer → Drawer → Compare → Lab.

**Acceptance**
- Usable offline: Explorer and one detail drawer.
- Lighthouse: Perf ≥ 90 desktop, ≥ 85 mobile; PWA installable.
- E2E tests green.

---

### v1.0.0 — Release & documentation
**Actions**
- Write `README.md`: run/build/deploy; CSV→JSON pipeline; schema; dataset update steps.
- Tag `v1.0.0` and produce production build artifact.
- Optional: `CHANGELOG.md`.

**Acceptance**
- Clean build; no console errors on key routes.
- Manual verification of 10 random citations/links.

---

## 3) Global implementation guidelines

- **Type safety:** Types everywhere; avoid `any` in exports.
- **Units:** Centralize conversions; UI toggles persist in localStorage.
- **Citations:** Render link icons next to values with `Wiki`/`Specs/Docs`.
- **Nulls:** Render “—” for missing; never show `NaN`.
- **URL state:** Search filters and Lab states are shareable via querystring.
- **Testing:** Cover data transformation and calculator math.
- **A11y:** Keyboard‑first; visible focus; accessible tooltips.

---

## 4) Non‑goals (for now)

- Live scraping
- Auth/accounts
- Server‑side writes
- Editing the dataset in UI

---

## 5) Equations & definitions (for developers)

- **Exhaust velocity:** \( v_e = I_{sp}\, g_0 \), \( g_0 = 9.80665 \mathrm{\,m/s^2} \).
- **Single‑stage Δv:** \( \Delta v = v_e \ln\!\left(\frac{m_0}{m_f}\right) \).
- **Multi‑stage Δv:** \( \sum_i v_{e,i}\ln\!\left(\frac{m_{0,i}}{m_{f,i}}\right) \).
- **Mass ratio:** \( R = m_0/m_f \).
- **Structural coefficient:** \( \varepsilon = m_{dry}/m_0 \) (optional UI later).

Keep units explicit in labels and tooltips.

---

## 6) Acceptance test checklist (summary)

- [ ] CSV parsed, validated, converted to JSON at build time.
- [ ] Explorer renders list with search, filters, link icons.
- [ ] Drawer shows grouped Δv‑relevant numbers + citations.
- [ ] Compare table supports up to 4 rockets and CSV export.
- [ ] Δv single‑stage calculator accurate within ±0.1 m/s.
- [ ] Multi‑stage calculator sums correctly; shareable state works.
- [ ] Charts responsive; tooltips accurate with units.
- [ ] Mobile drawer/bottom sheet behavior smooth; keyboard & SR friendly.
- [ ] PWA installs; offline Explorer works; performance targets met.
- [ ] Documentation and version tag produced.
