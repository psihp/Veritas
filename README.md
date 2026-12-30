# Veritas

**Veritas** is an exploratory architectural specification for a **zero-APC**, institutionally funded scientific publishing model combining tamper-evident verification, paid technical peer review, Option A author citation royalties, contractual accountability and due process, DIY open-hardware calibration kits, and regional access equity windows.

> **Scope & Stage:** Concept and prototype edition (`v0.4`). Analytical lab scripts and unrelated automation tools are outside the scope of this site and are never modified or linked into Veritas navigation. Outgoing promotional copy lives offline in `drafts/launch-pack.md` for manual review only and is excluded from site builds.

## Stack & GitHub Pages Decision

Veritas migrated from its earlier incomplete **Hugo** setup to a **zero-dependency modular HTML/CSS/JS static site** built with Node.js 22 standard libraries (`scripts/build.mjs`) and deployed via GitHub Actions (`.github/workflows/pages.yml`):

1. **Fixes the Hugo HTML/XML routing defect cleanly:** Secondary routes previously emitted no HTML output due to missing page/taxonomy layouts. The new builder deterministically outputs `dist/<route>/index.html` for all six primary routes plus a clean redirect at `dist/finances-and-model/index.html` (`../economics/`) and `dist/404.html`.
2. **Subpath-agnostic relative routing (`{{ROOT}}`):** Every route resolves assets and links relative to its depth (`./` or `../`), ensuring identical rendering under `https://psihp.github.io/Veritas/`, alternate GitHub Pages subpaths, custom domains, or local HTTP servers.
3. **Editorial craft & fast CI:** Supports inline interactive SVGs, a live Option A royalty-cap simulator, an interactive open financial/dispute audit ledger, a policy changelog diff viewer, a JSON-LD provenance inspector, and a DIY hardware kit explorer with zero external `npm` dependencies.

## Repository Structure

```text
.
├── .github/workflows/pages.yml          # GitHub Actions build + verify + Pages deploy
├── drafts/launch-pack.md                # Staged launch copy (manual review only; NOT built)
├── scripts/
│   ├── build.mjs                        # Assembles partials, 6 pages, assets, redirect & 404 -> dist/
│   └── verify.mjs                       # Checks outputs, links, #anchors, uniqueness & TODO(verify) refs
├── site/
│   ├── assets/
│   │   ├── css/veritas.css              # Archival monograph design system (Vanilla CSS)
│   │   ├── js/                          # Route-specific interactive ES modules
│   │   └── media/                       # Generated editorial engraving plates
│   ├── pages/                           # Six distinct, non-repetitive editorial routes
│   └── partials/                        # Shared <head>, masthead header, and colophon footer
├── LICENSE
├── VERITAS_ACCOUNTABILITY_ADDENDUM.md   # Read-only addendum (preserved untouched)
├── VERITAS_MASTER_BRIEF.md              # Read-only brief (preserved untouched)
└── package.json
```

## Six Specification Routes

1. **Thesis (`/`)** — Empirical market strip, interactive Incentive Regime Flow Comparator, and six visual dossier cards.
2. **Economics & Royalties (`/economics/`)** — `$0` APC grounding, quarantined APC benchmark note, `40 / 25 / 15 / 20` pool split schematic, Option A author royalty split (`65%` First / `15%` PI / `20%` Remaining + `70%` overlap cap), interactive simulator (`[Illustrative Preset]`), anti-cartel circuit breakers, OpenAlex/Crossref ingestion spec, and `100 / 250 / 500` illustrative runway scenarios.
3. **Accountability & Open Audits (`/accountability/`)** — Pre-payout signed attestations, contractual clawback/setoff and referral remedies (flagged for legal counsel; no unilateral seizure/prosecution claim), 5-stage defense and separated appeals flow, and interactive Public Financial & Anonymized Dispute Audit Ledger.
4. **Policies & Global Access (`/policies/`)** — Regional release horizon anchored to Research4Life Group A/B criteria, comparative trade-off matrix vs. Diamond OA / S2O / APC models, and living policy diff viewer (`v0.1.0-draft` → `v0.4.0-draft`).
5. **Verification & DIY Lab Kits (`/verification/`)** — Four-stage capture-to-archive pipeline, C2PA + watermark clash detection, statistical forensics, JSON-LD Audit Sidecar Inspector, and **DIY Scientific Hardware & Calibration Kits** (`#diy-lab-kits`: ESP32 + Peltier thermal plate, modular mouse-tracking/reward rig, calibration/QC jigs under CERN-OHL v2 / OSHWA guidelines).
6. **Research & Proposals (`/research/`)** — Live epistemic filter across 8 `[Proposal]` items, 6 `[Verified Benchmark]` primary references (STM, Delta Think, Research4Life, S2O), dual empirical SVG charts, and all 4 preserved `[TODO(verify)]` items (`#todo-verify-1` through `#todo-verify-4`).

## Local Build & Verification

Requires **Node.js 22+** (zero `npm install` needed):

```bash
npm run build     # Compiles site/ -> dist/
npm run verify    # Validates outputs, root docs, draft exclusion, links, anchors, H1/meta, uniqueness & benchmarks
npm run check     # Runs build + verify together (same gate enforced in CI)
```

## Epistemic Tagging Standard

- **`[Verified Benchmark]`** — Directly grounded in cited primary sources listed on `/research/#benchmarks`.
- **`[Proposal]`** — Veritas design hypothesis, architectural target, or governance mechanism.
- **`[Illustrative Preset]`** — Non-empirical simulator multipliers or linear `100 / 250 / 500` planning scenarios.
- **`[TODO(verify)]`** — Unconfirmed empirical, actuarial, tax, or legal item quarantined pending primary verification.
