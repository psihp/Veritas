const LEDGER_MODES = {
  template: {
    note: 'Schema view [Proposal]: defines required annual public disclosure fields signed off by an independent external auditor before live launch.',
    finance: [
      ['Institutional Subscriptions & Memberships', 'Inflow', 'Audited consortium invoices (HIC + discounted tiers)', 'USD — TBD [TODO(verify) #3]'],
      ['Philanthropic & Hardware-Earmarked Grants', 'Inflow', 'Named foundation awards + restricted kit grants', 'USD — Published per grant'],
      ['Option A Author Royalties Disbursed', 'Outflow (40% pool)', 'Split summary: 65% First / 15% PI / 20% Remaining', 'USD + # of qualifying papers'],
      ['Paid Technical Peer-Review & Editor Stipends', 'Outflow (25% pool)', 'Flat stipends paid regardless of accept/reject', 'USD + # of signed reviews'],
      ['Open Verification & Defect Bounties', 'Outflow (15% sub-slice)', 'Tooling grants, rerun stipends, verified defects', 'USD + repo/DOI links'],
      ['DIY Scientific Hardware & Calibration Grants', 'Outflow (15% sub-slice)', 'ESP32/Peltier, behavioral rig & QC jig kits', 'USD + kits funded (CERN-OHL v2)'],
      ['Archival Mirrors & 10–20 Yr Reserve Transfer', 'Reserve (20% pool)', 'Static mirrors, DOIs & multi-year liquidity buffer', 'USD + reserve runway yrs'],
      ['Contractual Clawbacks / Setoffs Recovered', 'Adjustment', 'Upheld post-appeal recoveries returned to reserve', 'USD + anonymized docket ref']
    ],
    disputes: [
      ['Forensic Inquiries Initiated', 'Gate 01–02 volume', 'Private confidential review; zero public accusation', 'Integer count / yr'],
      ['Cleared or Closed via Good-Faith Erratum', 'Resolved benignly', 'Escrow released; versioned erratum linked to DOI', 'Integer count / yr'],
      ['Active Escrow Holds at Year-End', 'Pending Gate 03–05', 'Unvested tranches held in segregated ledger line', 'Count + USD held'],
      ['Upheld Contractual Clawbacks / Setoffs', 'Post-appeal final', 'Scoped to culpable signatories; returned to pool', 'Count + USD recovered'],
      ['External Institutional / Funder / Legal Referrals', 'Jurisdictional handoff', 'Evidentiary dossier only; zero unilateral prosecution', 'Integer count / yr']
    ]
  },
  p100: {
    note: '100 Articles/Yr [Illustrative Preset]: linear modeling example assuming a hypothetical $2.00M pool — NOT a verified budget ([TODO(verify) #3]).',
    finance: [
      ['Institutional Subscriptions & Memberships', 'Inflow', 'Illustrative consortium cohort scale', '$1.75M [Illustrative Preset]'],
      ['Philanthropic & Hardware-Earmarked Grants', 'Inflow', 'Illustrative seed philanthropy / kit support', '$0.25M [Illustrative Preset]'],
      ['Option A Author Royalties Disbursed', 'Outflow (40% pool)', 'Up to 65% First / 15% PI / 20% Remaining', '$0.80M cap [Illustrative Preset]'],
      ['Paid Technical Peer-Review & Editor Stipends', 'Outflow (25% pool)', '~250 signed review equivalents modeled', '$0.50M [Illustrative Preset]'],
      ['Open Verification & Defect Bounties', 'Outflow (10% slice)', 'Software detectors, reruns & defect bounties', '$0.20M [Illustrative Preset]'],
      ['DIY Scientific Hardware & Calibration Grants', 'Outflow (5% slice)', 'Bench thermal plates, tracking rigs & QC jigs', '$0.10M [Illustrative Preset]'],
      ['Archival Mirrors & 10–20 Yr Reserve Transfer', 'Reserve (20% pool)', 'Redundant hosting & endowment build', '$0.40M [Illustrative Preset]'],
      ['Contractual Clawbacks / Setoffs Recovered', 'Adjustment', 'Actual recoveries recorded only post-appeal', '0 — template slot ($0)']
    ],
    disputes: [
      ['Forensic Inquiries Initiated', 'Gate 01–02 volume', 'Anonymized annual tally', 'Populated post-launch'],
      ['Cleared or Closed via Good-Faith Erratum', 'Resolved benignly', 'Escrow released without penalty', 'Populated post-launch'],
      ['Active Escrow Holds at Year-End', 'Pending Gate 03–05', 'Segregated liability balance', 'Populated post-launch'],
      ['Upheld Contractual Clawbacks / Setoffs', 'Post-appeal final', 'Re-credited to Verification & Reserve', 'Populated post-launch'],
      ['External Institutional / Funder / Legal Referrals', 'Jurisdictional handoff', 'Authorized external review bodies only', 'Populated post-launch']
    ]
  },
  p250: {
    note: '250 Articles/Yr [Illustrative Preset]: linear modeling example assuming a hypothetical $5.00M pool — NOT a verified budget ([TODO(verify) #3]).',
    finance: [
      ['Institutional Subscriptions & Memberships', 'Inflow', 'Illustrative multi-university consortium', '$4.40M [Illustrative Preset]'],
      ['Philanthropic & Hardware-Earmarked Grants', 'Inflow', 'Illustrative open-science foundation match', '$0.60M [Illustrative Preset]'],
      ['Option A Author Royalties Disbursed', 'Outflow (40% pool)', 'Up to 65% First / 15% PI / 20% Remaining', '$2.00M cap [Illustrative Preset]'],
      ['Paid Technical Peer-Review & Editor Stipends', 'Outflow (25% pool)', '~625 signed review equivalents modeled', '$1.25M [Illustrative Preset]'],
      ['Open Verification & Defect Bounties', 'Outflow (10% slice)', 'Cross-layer provenance & stat audit grants', '$0.50M [Illustrative Preset]'],
      ['DIY Scientific Hardware & Calibration Grants', 'Outflow (5% slice)', 'Batch kit fabrication & calibration standards', '$0.25M [Illustrative Preset]'],
      ['Archival Mirrors & 10–20 Yr Reserve Transfer', 'Reserve (20% pool)', 'Long-horizon endowment compounding', '$1.00M [Illustrative Preset]'],
      ['Contractual Clawbacks / Setoffs Recovered', 'Adjustment', 'Actual recoveries recorded only post-appeal', '0 — template slot ($0)']
    ],
    disputes: [
      ['Forensic Inquiries Initiated', 'Gate 01–02 volume', 'Anonymized annual tally', 'Populated post-launch'],
      ['Cleared or Closed via Good-Faith Erratum', 'Resolved benignly', 'Escrow released without penalty', 'Populated post-launch'],
      ['Active Escrow Holds at Year-End', 'Pending Gate 03–05', 'Segregated liability balance', 'Populated post-launch'],
      ['Upheld Contractual Clawbacks / Setoffs', 'Post-appeal final', 'Re-credited to Verification & Reserve', 'Populated post-launch'],
      ['External Institutional / Funder / Legal Referrals', 'Jurisdictional handoff', 'Authorized external review bodies only', 'Populated post-launch']
    ]
  },
  p500: {
    note: '500 Articles/Yr [Illustrative Preset]: linear modeling example assuming a hypothetical $10.00M pool — NOT a verified budget ([TODO(verify) #3]).',
    finance: [
      ['Institutional Subscriptions & Memberships', 'Inflow', 'Illustrative multi-society coalition pool', '$8.80M [Illustrative Preset]'],
      ['Philanthropic & Hardware-Earmarked Grants', 'Inflow', 'Illustrative endowment & hardware sponsors', '$1.20M [Illustrative Preset]'],
      ['Option A Author Royalties Disbursed', 'Outflow (40% pool)', 'Up to 65% First / 15% PI / 20% Remaining', '$4.00M cap [Illustrative Preset]'],
      ['Paid Technical Peer-Review & Editor Stipends', 'Outflow (25% pool)', '~1,250 signed review equivalents modeled', '$2.50M [Illustrative Preset]'],
      ['Open Verification & Defect Bounties', 'Outflow (10% slice)', 'Full-scale open detector & rerun bounties', '$1.00M [Illustrative Preset]'],
      ['DIY Scientific Hardware & Calibration Grants', 'Outflow (5% slice)', 'Regional kit hubs & traceable QC jigs', '$0.50M [Illustrative Preset]'],
      ['Archival Mirrors & 10–20 Yr Reserve Transfer', 'Reserve (20% pool)', 'Multi-decade reserve target', '$2.00M [Illustrative Preset]'],
      ['Contractual Clawbacks / Setoffs Recovered', 'Adjustment', 'Actual recoveries recorded only post-appeal', '0 — template slot ($0)']
    ],
    disputes: [
      ['Forensic Inquiries Initiated', 'Gate 01–02 volume', 'Anonymized annual tally', 'Populated post-launch'],
      ['Cleared or Closed via Good-Faith Erratum', 'Resolved benignly', 'Escrow released without penalty', 'Populated post-launch'],
      ['Active Escrow Holds at Year-End', 'Pending Gate 03–05', 'Segregated liability balance', 'Populated post-launch'],
      ['Upheld Contractual Clawbacks / Setoffs', 'Post-appeal final', 'Re-credited to Verification & Reserve', 'Populated post-launch'],
      ['External Institutional / Funder / Legal Referrals', 'Jurisdictional handoff', 'Authorized external review bodies only', 'Populated post-launch']
    ]
  }
};

function renderRows(tbody, rows) {
  tbody.replaceChildren();
  rows.forEach((cols) => {
    const tr = document.createElement('tr');
    cols.forEach((val, idx) => {
      const td = document.createElement('td');
      if (idx === 0) td.className = 'model-name';
      if (idx === 3) td.className = 'tabular';
      td.textContent = val;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

const buttons = document.querySelectorAll('[data-ledger-mode]');
const financeBody = document.getElementById('audit-finance-body');
const disputeBody = document.getElementById('audit-dispute-body');
const contextNote = document.getElementById('ledger-context-note');

function renderLedger(modeKey) {
  const data = LEDGER_MODES[modeKey];
  if (!data) return;
  contextNote.textContent = data.note;
  renderRows(financeBody, data.finance);
  renderRows(disputeBody, data.disputes);
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.ledgerMode;
    buttons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });
    renderLedger(key);
  });
});

renderLedger('template');
