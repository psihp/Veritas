> **STATUS: STAGED DRAFT FOR MANUAL REVIEW ONLY — DO NOT AUTO-POST OR PUBLISH IN SITE BUILD**
>
> This file intentionally lives outside `site/` and is never copied into `dist/` during deployment. Every statistic cited in outgoing copy must be double-checked against the primary Sources Index in `research/#benchmarks` before any manual publication.

# Veritas — Staged Launch Kit (Edition v0.4)

## Pre-Release Verification Checklist

- [ ] Confirm all empirical figures distinguish `[Verified Benchmark]` sources (STM, Delta Think, Research4Life, S2O) from `[Proposal]`, `[Illustrative Preset]`, and `[TODO(verify)]` tags.
- [ ] Do **not** cite `~$2,650–$2,700` paid-OA average APC as a confirmed figure until reconciled against primary DAT realized-spend tables alongside DOAJ (`$1,236–$2,177`) and NIH grant-request (`$2,565–$3,647`) ranges (`[TODO(verify) #1]`).
- [ ] Have licensed legal/tax counsel review Option A attestation, contractual clawback/setoff enforceability, cross-border withholding, COI recusals, and CERN-OHL v2 open-hardware licensing (`[TODO(verify) #4]`). Never imply unilateral seizure or prosecutorial authority.
- [ ] Confirm active GitHub Pages URL (`https://psihp.github.io/Veritas/` or relocated canonical URL) resolves cleanly across all six routes (`/`, `/economics/`, `/accountability/`, `/policies/`, `/verification/`, `/research/`) and `/finances-and-model/`.
- [ ] Have one librarian familiar with S2O / Diamond OA agreements and one research-integrity engineer review the regional embargo trade-off copy, DIY kit safety/ethics gates, and C2PA clash wording.
- [ ] Replace placeholder contact handle below before sharing externally.

---

## Core Positioning Boilerplate (Manual Review)

**Short (1 sentence):**
Veritas is an exploratory architecture for zero-APC scholarly publishing funded by institutional memberships—pairing cryptographic provenance audits and paid technical peer review with field-normalized, capped citation royalties and explicit regional access windows.

**Standard Paragraph:**
Scholarly journals represent roughly a ~$10B global market (STM/Outsell places 2025 journals at $10.3B; Delta Think estimates monetizable journals just under $10B with OA at ~$3.4B and 54% of output). Yet authors still face list APC ceilings reaching $8,900 for fully OA titles and $12,850 for hybrid titles (Delta Think 2026), alongside rising volume and integrity pressure (15–20M submissions per year for 4.18M published articles; 73% of surveyed STM publishers seeing integrity concerns more frequently). Veritas is a concept-phase specification asking a structural question: *what happens if we sever journal revenue from accepted-article count, pay reviewers flat stipends regardless of decision, cap field-normalized creator royalties to stop gaming, and audit every submission through an open provenance sidecar?* Nothing here is final—every assumption is labeled `[Proposal]`, `[Verified Benchmark]`, or `TODO(verify)`.

---

## Draft 1 — Researcher & Open-Science Community Thread

1. **Hook:** Why do we still treat publishing as either "pay up to $8.9k–$12.9k list APC to publish" or "lock publicly funded work behind a paywall"—while expecting peer reviewers and integrity sleuths to work for free?
2. **Blueprint:** We staged an interactive prototype specification for **Veritas**, a concept-phase zero-APC publishing model built around four explicit hypotheses (`[Proposal]`):
   - Institutional membership pool (target split: 40% capped royalties · 25% paid technical review · 15% verification bounties · 20% archives/reserves)
   - Concave, field-normalized citation royalty curve past threshold T₀ with hard per-article caps and anti-cartel circuit breakers
   - Regional access windows anchored to Research4Life Group A/B criteria + S2O-style open-threshold flip
   - C2PA-class capture signatures paired with cross-layer watermark clash & statistical audits
3. **Honesty Check:** Not a victory lap—we also documented the hard trade-offs (12-month HIC non-member window conflicts with strict zero-embargo mandates unless funding thresholds flip open) and four unresolved `TODO(verify)` actuarial/legal items.
4. **Link & Ask:** Explore the interactive royalty simulator, policy diff log, and audit sidecar inspector here: `<INSERT VERIFIED PAGES URL>`. Which failure mode breaks first?

---

## Draft 2 — Library Consortium & S2O / Diamond OA Stakeholder Note

**Subject:** Request for critique: Veritas v0.3 zero-APC institutional pool & open-threshold draft

Hello `<NAME / CONSORTIUM>`,

I am sharing an early, openly tagged concept specification for **Veritas**—an exploratory publishing architecture exploring how institutional library budgets might back a zero-APC journal with built-in peer-review stipends, cryptographic provenance checks, and capped field-normalized author royalties.

We intentionally anchored the draft against Subscribe-to-Open (annual participation contingencies), Diamond OA (noting Delta Think’s 2026 observation that ~24% of sampled fully OA journals charge no APC), and Research4Life Group A/B eligibility and graduation transitions. We would especially value skeptical feedback on three library-facing questions:

1. Does an S2O-inspired open-threshold trigger (dropping a 12-month HIC non-member window to Day 0 when a volume year reaches 100% of its target pool) make procurement easier or harder to defend under zero-embargo mandates?
2. How should a 2-year soft-landing grace period handle countries graduating off Research4Life eligibility lists?
3. What consortium reporting transparency would justify allocating 15% of membership spend toward shared open integrity tooling?

Specification & live policy diff log: `<INSERT VERIFIED PAGES URL>/policies/`

Best regards,
`<NAME / HANDLE>`

---

## Draft 3 — Open Verification & Integrity-Tooling Contributor Call

**Headline:** Calling reproducibility engineers, statisticians, and provenance researchers: red-team the Veritas Verification Lab spec

The STM Integrity Hub screens 250,000+ submissions each month, and 73% of surveyed STM publishers report seeing integrity issues more frequently than two years ago. Post-publication policing alone does not scale.

Veritas proposes dedicating 15% of institutional membership funding to open verification builders across three bounty tiers:
- **Open Audit Tooling Grants** (extending `statcheck`-class, `GRIM`/`SPRITE`, clone-detection, and cross-layer C2PA/watermark clash detectors)
- **Computational Reproducibility Stipends** (pre-publication container execution and raw-artifact verification)
- **Verified Defect & Replication Diff Bounties** (constructive supplements linked directly to parent DOIs)

Try the synthetic Audit Sidecar Inspector (hardware-signed behavioral run, metadata-washed microscopy clash, and clinical table granularity flag) at `<INSERT VERIFIED PAGES URL>/verification/` and tell us where an adversarial actor could spoof or evade the proposed checkpoints.

---

## Red-Team Critique Prompts (Invite External Feedback)

1. **Royalty-Cap Gaming:** At what `R_max` and `λ` slope does collusion or subtle self-citation swapping become economically unprofitable even across international shell labs?
2. **Embargo vs. Mandate Friction:** If public funders prohibit any embargo—even for HIC non-members—should Veritas drop the 12-month window entirely in favor of a pure Diamond/S2O collective pool, or seek phased national consortium underwriting?
3. **Cross-Layer Provenance False Positives:** Because missing watermarks never prove authenticity and stripping occurs in benign CMS pipelines, what appeal workflow prevents penalizing legitimate labs with legacy instruments?
4. **Slow-Burn & Negative-Result Equity:** Does a 5-year citation normalization window adequately reward negative results and theory papers, or should replication-diff bonuses decouple entirely from citation counts?
