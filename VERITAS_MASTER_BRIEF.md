# Veritas — Master Brief for Antigravity (Orchestrator Carbon)

## Working Context
- Project: **Veritas**, an exploratory scientific publishing model hosted on GitHub Pages (`sayatp.github.io/veritas` or active repo Pages URL).
- Stage: Concept & prototype phase. Direct commits to `main` are acceptable for now while iterating, though generated build artifacts (`public/`, `dist/` if ignored) should follow GitHub Pages Actions best practices.
- Hosting constraint: Must deploy cleanly on **GitHub Pages**. Hugo is *not* mandatory—you may keep Hugo *or* migrate to a cleaner static stack (e.g., Astro, Eleventy, or static HTML/CSS/JS + SVG/Canvas) if it produces a more editorial, interactive, exploratory site.

## Core Pillars & Ideas From Prior Discussions
1. **Zero-APC Pledge:** Never charge authors to submit, review, or publish ($0 APCs).
2. **Funding & Sustainability (10–20 year horizon):**
   - Backed by institutional subscriptions/memberships, philanthropic donations, and multi-year reserves.
   - Planning target: ~40% of institutional membership pool directed toward creator/citation royalties (verify exact economics and sensitivity math).
   - Tiered citation royalty concept (e.g., thresholds past 500–750+ citations with hard per-article caps to prevent gaming).
   - Paid peer review and editorial stipends.
3. **Regional Equity & Access Windows:**
   - Delayed public free access for wealthier subscription markets paired with shorter wait windows or immediate access for low- and middle-income regions.
   - Explicitly document trade-offs (e.g., embargo effects on visibility, Diamond OA / Subscribe-to-Open / Research4Life comparisons).
4. **Beyond Legacy Prestige:**
   - Field-normalized baselines (e.g., molecular biology vs. computer science) and translational metrics rather than raw Impact Factor, raw citations, or H-index alone.
5. **Verification, Integrity & Bounties:**
   - Open tools for AI/statistical anomaly checks, automated behavioral/experimental pipelines to reduce human bias, cryptographic/hardware provenance signatures against silent alteration/deletion, and bounties for external verification builders.
6. **Governance & Rollout:**
   - Non-rigid, open organization without ego-credit hierarchy; updatable living policies; community-first rollout with draft-only social/launch assets (never auto-posted).

## Creative & Research Mandate
- Do **not** repeat the same four paragraphs across every page. Give each route a distinct editorial angle and interactive/visual payoff.
- Propose **new ideas** grounded in current scholarly-publishing research (e.g., gaming/cartel circuit breakers, replication & negative-result diffs, preregistered data hashes, interactive royalty-cap simulator, living policy diff log).
- Replace walls of text and repetitive mega-infographics with **focused, varied visuals** (clean inline SVGs, interactive charts/diagrams, small editorial illustrations in `static/` or `assets/`).

## Verification Rules
- Clearly distinguish **Veritas design proposals** from **external empirical claims**.
- Mark any third-party market/APC figures (e.g., STM / Delta Think baselines) as **benchmarks to verify with primary citations** unless directly confirmed during research; flag any unverified claim with a `TODO(verify)` note rather than inventing citations.
