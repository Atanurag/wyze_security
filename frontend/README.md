# Wyze Security System Bundle Builder

Interactive React + Vite prototype of a multi-step security bundle builder with a live "Your security system" review panel, per-variant quantity tracking, responsive desktop/tablet/mobile layouts, and `localStorage` persistence.

## Quick Start (From a Clean Clone)

### Prerequisites
- **Node.js** `20.19+` or `22.12+` recommended for Vite 7 (verified building on Node `20.13.0+`)
- **pnpm** (recommended, `pnpm-lock.yaml` included) or **npm** (`package-lock.json` included)

### 1. Install dependencies
```bash
pnpm install
# or
npm install
```

### 2. Start the development server
```bash
pnpm dev
# or
npm run dev
```
Open the local URL printed by Vite (default: `http://localhost:5173`).

### 3. Build & preview production bundle
```bash
pnpm build
pnpm preview
# or
npm run build
npm run preview
```

---

## Project Structure

- `src/data/bundleCatalog.json` — Data-driven catalog for all 4 steps, product metadata, variants, pricing, shipping, guarantee copy, and seeded `initialState`.
- `src/hooks/useBundleState.js` — Central bundle state, per-variant quantity keying (`${productId}__${variantId}`), distinct product counts (`N selected`), category grouping, live totals/savings, and `localStorage` save/restore.
- `src/components/AccordionStep.jsx` — 4-step collapsible accordion with `STEP X OF 4` headers, selected counters, and `Next: …` progression.
- `src/components/ProductCard.jsx` — Data-driven product cards with selected state highlighting, optional badges, color variant chips, `Learn More` trigger, and synced quantity stepper.
- `src/components/QuantityStepper.jsx` — Reusable `-` / `+` stepper shared between product cards and review lines.
- `src/components/ReviewPanel.jsx` — Live summary panel grouped under **Cameras**, **Sensors**, **Accessories**, and **Plan**, plus shipping, guarantee seal, financing estimate, savings callout, **Checkout**, and **Save my system for later**.
- `src/components/ProductArtwork.jsx` — Studio-styled SVG product illustrations (finish-aware for `White`, `Grey`, `Black`) and the scalloped **100% Wyze satisfaction guarantee** seal.
- `src/components/BundleModals.jsx` — **Learn More** specs modal and **Checkout** confirmation modal.
- `src/styles.css` — Responsive styles for desktop (`>= 1100px`), tablet (`768px–1099px`), and mobile (`< 768px`).

---

## Decisions, Tradeoffs & Scope Notes

1. **Local JSON Instead of Backend API**
   All steps, products, variants, and initial quantities are driven from `src/data/bundleCatalog.json` with no network calls required.

2. **Populated Steps 2–4**
   The reference designs showed Step 1 expanded and Steps 2–4 collapsed while pre-populating a plan, sensors, and an accessory in the review panel. To make the full 4-step accordion interactive, realistic Wyze plans, sensors, and accessories were authored in `bundleCatalog.json` alongside the seeded review items. Step 2 (**Choose your plan**) uses single-select behavior so only one monitoring plan is active at a time.

3. **Pricing Consistency (`Wyze Cam Pan v3`)**
   In the static Figma screens, the `Wyze Cam Pan v3` card shows `$39.98` compare-at / `$34.98` active (`Save 12%`), whereas the review column at quantity `2` showed `$57.98` / `$47.98` (`$187.89` total). To ensure live stepper math stays consistent when incrementing/decrementing quantities, review lines calculate `unitPrice × quantity` (`$79.96` / `$69.96` at qty `2`, initial total `$209.87`, savings `$50.92`).

4. **Inline Vector Artwork & Guarantee Seal**
   Product photos and the 30-day guarantee seal are implemented as custom inline SVGs in `src/components/ProductArtwork.jsx`. This allows product images and variant chips to recolor dynamically across finishes (`White`, `Grey`, `Black`) and remain crisp at any DPI with zero external asset URLs.

5. **Explicit Save vs. Auto-Save (`Save my system for later`)**
   Clicking **Save my system for later** persists `{ openStepId, activeVariants, quantities, savedAt }` to `localStorage` under `wyze_bundle_builder_saved_v1`. On subsequent page loads, saved state is automatically restored, with a **Reset to starter bundle** link available to revert back to `initialState`.

6. **Checkout & Learn More Placeholders**
   Because no backend checkout or product detail routes are part of this prototype, **Checkout** opens an order summary confirmation modal and **Learn More** opens a product specification modal.

7. **Unused Template Files**
   `package.json` and its lockfiles preserve existing template packages so clean installs work without lockfile regeneration; only `src/main.jsx`, `src/App.jsx`, `src/styles.css`, `src/data/*`, `src/hooks/*`, and `src/components/*` are used by the bundle builder.
