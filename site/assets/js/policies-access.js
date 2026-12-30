// Model trade-off matrix highlighting
const filterButtons = document.querySelectorAll('[data-model-filter]');
const tableRows = document.querySelectorAll('#model-matrix-table tbody tr');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.modelFilter;
    filterButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });

    tableRows.forEach((row) => {
      const cat = row.dataset.modelCat;
      row.classList.remove('is-highlighted', 'is-dimmed');
      if (mode === 'all') return;
      if (cat === mode) {
        row.classList.add('is-highlighted');
      } else {
        row.classList.add('is-dimmed');
      }
    });
  });
});

// Living policy changelog diff viewer
const POLICY_VERSIONS = {
  v04: {
    title: 'policy/access-and-governance.spec · diff v0.3.0-draft -> v0.4.0-draft',
    meta: 'Status: Draft RFC · Addendum integrated · Legal review open [TODO(verify) #4]',
    lines: [
      { kind: 'ctx', sym: ' ', text: 'section.royalty_distribution {' },
      { kind: 'add', sym: '+', text: '  option_a_default: { first_author: 0.65, main_pi_corr: 0.15, middle_credit: 0.12, data_qa: 0.08 }' },
      { kind: 'add', sym: '+', text: '  dual_role_overlap_cap: 0.70   # multi-author papers; solo author vests 100% up to R_max' },
      { kind: 'ctx', sym: ' ', text: '}' },
      { kind: 'ctx', sym: ' ', text: 'section.accountability_and_audits {' },
      { kind: 'add', sym: '+', text: '  remedies: ["escrow_setoff", "contractual_clawback", "retraction", "external_referral"]' },
      { kind: 'add', sym: '+', text: '  unilateral_seizure_or_prosecution: false   # counsel review -> TODO(verify) #4' },
      { kind: 'add', sym: '+', text: '  due_process: ["forensics", "notice", "defense", "adjudication", "separated_appeal"]' },
      { kind: 'add', sym: '+', text: '  public_audit_ledger: ["revenue", "royalties", "stipends", "bounties", "diy_kits", "reserves", "disputes"]' },
      { kind: 'ctx', sym: ' ', text: '}' },
      { kind: 'ctx', sym: ' ', text: 'section.diy_hardware_kits {' },
      { kind: 'add', sym: '+', text: '  tracks: ["esp32_peltier_plate", "mouse_tracking_reward_rig", "calibration_qc_jigs"]' },
      { kind: 'add', sym: '+', text: '  licensing: "CERN-OHL v2 variants + OSHWA docs; separate electrical & IACUC sign-offs"' },
      { kind: 'ctx', sym: ' ', text: '}' }
    ],
    rationale:
      'Rationale: Integrates VERITAS_ACCOUNTABILITY_ADDENDUM.md—establishing Option A splits, enforceable contractual recovery scoped by due process, open annual financial/dispute ledgers, and low-cost DIY calibration hardware kits while preserving all four TODO(verify) flags.'
  },
  v03: {
    title: 'policy/access-and-governance.spec · diff v0.2.0-draft -> v0.3.0-draft',
    meta: 'Status: Draft RFC · Review cycle: 60 days · Effective: TBD',
    lines: [
      { kind: 'ctx', sym: ' ', text: 'section.regional_access {' },
      { kind: 'del', sym: '-', text: '  hic_embargo_months: 12   # unconditional wait period for non-members' },
      { kind: 'add', sym: '+', text: '  hic_embargo_months: 12   # drops to 0 if annual pool >= 100% open_threshold (S2O trigger)' },
      { kind: 'add', sym: '+', text: '  r4l_graduation_grace_years: 2   # prevents sudden cliff on annual R4L updates' },
      { kind: 'add', sym: '+', text: '  refugee_camp_access: "day-0-free"   # aligned with UNHCR / UNRWA recognition' },
      { kind: 'ctx', sym: ' ', text: '}' },
      { kind: 'ctx', sym: ' ', text: 'section.benchmarks {' },
      { kind: 'del', sym: '-', text: '  apc_reference_note: "informal ~$2.65k–$2.7k planning estimate"' },
      { kind: 'add', sym: '+', text: '  apc_reference_note: "Delta Think 2026 ceilings ($8,900 OA / $12,850 hybrid); prior avg flagged TODO(verify)"' },
      { kind: 'ctx', sym: ' ', text: '}' }
    ],
    rationale:
      'Rationale: Incorporates S2O-style open-threshold conversion to address zero-embargo funder criticism, codifies Research4Life graduation soft-landing protection, and tightens epistemic tagging on all APC benchmarks.'
  },
  v02: {
    title: 'policy/access-and-governance.spec · diff v0.1.0-draft -> v0.2.0-draft',
    meta: 'Status: Superseded Draft · Archived in repository history',
    lines: [
      { kind: 'ctx', sym: ' ', text: 'section.royalties {' },
      { kind: 'del', sym: '-', text: '  payout_formula: "linear per citation above 500"' },
      { kind: 'add', sym: '+', text: '  payout_formula: "concave saturating curve past T0 with hard cap R_max and solvency factor eta"' },
      { kind: 'add', sym: '+', text: '  circuit_breakers: ["CB-01 clique_discount", "CB-02 coauthor_5yr_zero", "CB-03 escrow_freeze"]' },
      { kind: 'ctx', sym: ' ', text: '}' },
      { kind: 'ctx', sym: ' ', text: 'section.review_compensation {' },
      { kind: 'add', sym: '+', text: '  peer_review_stipend: "25% pool target, paid irrespective of accept/reject outcome"' },
      { kind: 'ctx', sym: ' ', text: '}' }
    ],
    rationale:
      'Rationale: Replaced linear citation payouts after red-team analysis identified paper-mill incentives and unbounded pool exposure during high-citation bursts.'
  },
  v01: {
    title: 'policy/access-and-governance.spec · initial baseline v0.1.0-draft',
    meta: 'Status: Genesis Concept · Founding principles only',
    lines: [
      { kind: 'add', sym: '+', text: 'pledge.author_apc_usd: 0' },
      { kind: 'add', sym: '+', text: 'funding.sources: ["institutional_memberships", "philanthropy", "multi_year_reserves"]' },
      { kind: 'add', sym: '+', text: 'royalties.pool_share_target: 0.40' },
      { kind: 'add', sym: '+', text: 'access.model: "immediate or short wait for LMIC; delayed release for wealthier markets"' },
      { kind: 'add', sym: '+', text: 'integrity.pillars: ["provenance_signatures", "ai_stat_audits", "external_bounties"]' },
      { kind: 'add', sym: '+', text: 'governance.structure: "non-rigid, living policy, community-first staged rollout"' }
    ],
    rationale:
      'Rationale: Initial conceptual skeleton capturing core zero-APC, regional equity, data-integrity, and rotational governance commitments before formal mathematical or policy refinement.'
  }
};

const verButtons = document.querySelectorAll('[data-policy-ver]');
const elTitle = document.getElementById('diff-title');
const elMeta = document.getElementById('diff-meta');
const elLines = document.getElementById('diff-lines');
const elRationale = document.getElementById('diff-rationale');

function renderPolicyVersion(verKey) {
  const data = POLICY_VERSIONS[verKey];
  if (!data) return;

  elTitle.textContent = data.title;
  elMeta.textContent = data.meta;
  elLines.replaceChildren();

  data.lines.forEach((line) => {
    const row = document.createElement('div');
    row.className = `diff-line diff-line--${line.kind}`;
    const sym = document.createElement('span');
    sym.textContent = line.sym;
    const text = document.createElement('span');
    text.textContent = line.text;
    row.append(sym, text);
    elLines.appendChild(row);
  });

  elRationale.textContent = data.rationale;
}

verButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.policyVer;
    verButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });
    renderPolicyVersion(key);
  });
});

renderPolicyVersion('v04');
