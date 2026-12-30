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
    title: 'policy/access-and-governance.spec · v0.3.0-draft -> v0.4.0-draft',
    meta: 'Draft RFC · Legal review open [TODO(verify) #4]',
    lines: [
      { kind: 'ctx', sym: ' ', text: 'section.editorial_standard {' },
      { kind: 'add', sym: '+', text: '  complete_story_only: true  # bans salami-slicing' },
      { kind: 'add', sym: '+', text: '  review: "initial_triage + blind_randomized_independent"' },
      { kind: 'add', sym: '+', text: '  scrutiny_bar: "stricter_than_legacy_high_impact"' },
      { kind: 'add', sym: '+', text: '  incentive_tie: "zero_apc + option_a_65_15_20"' },
      { kind: 'ctx', sym: ' ', text: '}' },
      { kind: 'ctx', sym: ' ', text: 'section.royalty_distribution {' },
      { kind: 'add', sym: '+', text: '  option_a_default: {' },
      { kind: 'add', sym: '+', text: '    first_author: 0.65, main_pi_corr: 0.15,' },
      { kind: 'add', sym: '+', text: '    middle_credit: 0.12, data_qa: 0.08' },
      { kind: 'add', sym: '+', text: '  }' },
      { kind: 'add', sym: '+', text: '  dual_role_overlap_cap: 0.70  # solo: 100% up to R_max' },
      { kind: 'ctx', sym: ' ', text: '}' },
      { kind: 'ctx', sym: ' ', text: 'section.accountability_and_audits {' },
      { kind: 'add', sym: '+', text: '  remedies: ["escrow_setoff", "contractual_clawback",' },
      { kind: 'add', sym: '+', text: '             "retraction", "external_referral"]' },
      { kind: 'add', sym: '+', text: '  unilateral_seizure_or_prosecution: false  # legal review' },
      { kind: 'add', sym: '+', text: '  due_process: ["forensics", "notice", "defense",' },
      { kind: 'add', sym: '+', text: '                "adjudication", "separated_appeal"]' },
      { kind: 'add', sym: '+', text: '  public_audit_ledger: ["revenue", "royalties", "stipends",' },
      { kind: 'add', sym: '+', text: '    "bounties", "diy_kits", "reserves", "disputes"]' },
      { kind: 'ctx', sym: ' ', text: '}' },
      { kind: 'ctx', sym: ' ', text: 'section.diy_hardware_kits {' },
      { kind: 'add', sym: '+', text: '  tracks: ["esp32_peltier_plate",' },
      { kind: 'add', sym: '+', text: '    "mouse_tracking_reward_rig", "calibration_qc_jigs"]' },
      { kind: 'add', sym: '+', text: '  licensing: "CERN-OHL v2 + OSHWA; separate safety/IACUC"' },
      { kind: 'ctx', sym: ' ', text: '}' }
    ],
    rationale:
      'Rationale: Integrates VERITAS_ACCOUNTABILITY_ADDENDUM.md—establishing Option A splits, enforceable contractual recovery scoped by due process, open annual financial/dispute ledgers, and low-cost DIY calibration hardware kits while preserving all four open verification flags.',
    linkText: 'Inspect TODO(verify) #4',
    linkHref: '../research/#todo-verify-4'
  },
  v03: {
    title: 'policy/access-and-governance.spec · v0.2.0-draft -> v0.3.0-draft',
    meta: 'Draft RFC · 60-day review cycle · Effective TBD',
    lines: [
      { kind: 'ctx', sym: ' ', text: 'section.regional_access {' },
      { kind: 'del', sym: '-', text: '  hic_embargo_months: 12  # unconditional wait' },
      { kind: 'add', sym: '+', text: '  hic_embargo_months: 12  # 0 mo if pool >= 100% (S2O)' },
      { kind: 'add', sym: '+', text: '  r4l_graduation_grace_years: 2  # soft-landing review' },
      { kind: 'add', sym: '+', text: '  refugee_camp_access: "day-0-free"  # UNHCR / UNRWA' },
      { kind: 'ctx', sym: ' ', text: '}' },
      { kind: 'ctx', sym: ' ', text: 'section.benchmarks {' },
      { kind: 'del', sym: '-', text: '  apc_note: "informal ~$2.65k-$2.7k planning estimate"' },
      { kind: 'add', sym: '+', text: '  apc_note: "Delta Think 2026 ($8.9k OA / $12.85k hybrid);' },
      { kind: 'add', sym: '+', text: '             prior avg quarantined [TODO(verify) #1]"' },
      { kind: 'ctx', sym: ' ', text: '}' }
    ],
    rationale:
      'Rationale: Incorporates S2O-style open-threshold conversion to address zero-embargo funder criticism, codifies Research4Life graduation soft-landing protection, and tightens epistemic tagging on all APC benchmarks.',
    linkText: 'Inspect TODO(verify) #1',
    linkHref: '../research/#todo-verify-1'
  },
  v02: {
    title: 'policy/access-and-governance.spec · v0.1.0-draft -> v0.2.0-draft',
    meta: 'Superseded draft · Archived in repository history',
    lines: [
      { kind: 'ctx', sym: ' ', text: 'section.royalties {' },
      { kind: 'del', sym: '-', text: '  payout_formula: "linear per citation above 500"' },
      { kind: 'add', sym: '+', text: '  payout_formula: "concave saturating curve past T0"' },
      { kind: 'add', sym: '+', text: '  caps: { article_cap: "R_max", pool_factor: "eta" }' },
      { kind: 'add', sym: '+', text: '  circuit_breakers: ["CB-01 clique_discount",' },
      { kind: 'add', sym: '+', text: '    "CB-02 coauthor_5yr_zero", "CB-03 escrow_freeze"]' },
      { kind: 'ctx', sym: ' ', text: '}' },
      { kind: 'ctx', sym: ' ', text: 'section.review_compensation {' },
      { kind: 'add', sym: '+', text: '  stipend: "25% pool, paid on accept or reject"' },
      { kind: 'ctx', sym: ' ', text: '}' }
    ],
    rationale:
      'Rationale: Replaced linear citation payouts after red-team analysis identified paper-mill incentives and unbounded pool exposure during high-citation bursts.'
  },
  v01: {
    title: 'policy/access-and-governance.spec · baseline v0.1.0-draft',
    meta: 'Genesis concept · Founding principles only',
    lines: [
      { kind: 'add', sym: '+', text: 'pledge.author_apc_usd: 0' },
      { kind: 'add', sym: '+', text: 'funding.sources: ["memberships", "philanthropy", "reserves"]' },
      { kind: 'add', sym: '+', text: 'royalties.pool_share_target: 0.40' },
      { kind: 'add', sym: '+', text: 'access: "day-0/short LMIC; delayed wealthier markets"' },
      { kind: 'add', sym: '+', text: 'integrity: ["provenance_sigs", "stat_audits", "bounties"]' },
      { kind: 'add', sym: '+', text: 'governance: "living policy, community-first rollout"' }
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

  const track = document.createElement('div');
  track.className = 'diff-lines__track';

  data.lines.forEach((line, idx) => {
    const row = document.createElement('div');
    row.className = `diff-line diff-line--${line.kind}`;

    const num = document.createElement('span');
    num.className = 'diff-line__num';
    num.textContent = String(idx + 1).padStart(2, '0');

    const sym = document.createElement('span');
    sym.className = 'diff-line__sym';
    sym.textContent = line.sym === ' ' ? '\u00a0' : line.sym;

    const code = document.createElement('span');
    code.className = 'diff-line__code';
    code.textContent = line.text;

    row.append(num, sym, code);
    track.appendChild(row);
  });

  elLines.appendChild(track);
  elLines.scrollLeft = 0;

  elRationale.replaceChildren(document.createTextNode(data.rationale));
  if (data.linkHref && data.linkText) {
    elRationale.appendChild(document.createTextNode(' '));
    const link = document.createElement('a');
    link.href = data.linkHref;
    link.textContent = `${data.linkText} ->`;
    elRationale.appendChild(link);
  }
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
