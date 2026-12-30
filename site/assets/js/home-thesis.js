const SVG_NS = 'http://www.w3.org/2000/svg';

const REGIMES = {
  veritas: {
    revenue: 'Annual institutional memberships, library budgets, and philanthropic endowment reserves (no per-paper fee). [Proposal]',
    failure: 'Consortium free-riding or delayed visibility if a year misses its open-threshold membership target. [Proposal trade-off]',
    reviewer: 'Paid flat technical stipend (~25% pool) on accept or reject; initial triage + blind, randomized independent review. [Proposal]',
    equity: 'Day-0 free VoR access for Research4Life Group A & recognized camps; $0 APC worldwide for every author. [Proposal]',
    nodes: [
      { x: 20, w: 152, top: 'FUNDING SOURCE', main: 'Institutional Pool', sub: '+ Reserve & Philanthropy', stroke: '#206556', fill: '#F1F6F4' },
      { x: 202, w: 156, top: 'INTEGRITY GATE', main: 'Provenance + Audit', sub: 'Paid Review (25% pool)', stroke: '#161D27', fill: '#FDFCF9' },
      { x: 388, w: 146, top: 'AUTHOR CHARGE', main: '$0 APC Always', sub: 'Submit / Review / Publish', stroke: '#206556', fill: '#F1F6F4' },
      { x: 564, w: 156, top: 'ACCESS HORIZON', main: 'Tiered -> Open', sub: 'Day-0 Group A · S2O flip', stroke: '#A06818', fill: '#FAF5EC' },
      { x: 750, w: 150, top: 'LONG-TAIL PAYOUT', main: 'Capped Royalties', sub: '40% pool · Field-norm.', stroke: '#B43E22', fill: '#FBF1EE' }
    ],
    arrowAccent: true,
    feedbackLabel: 'Reproducibility & anti-cartel checks govern 40% royalty release · 15% funds open audit bounties'
  },
  apc: {
    revenue: 'Per-article charges paid by authors, grants, or read-and-publish deals (~$3.4B OA market in 2025, 54% of articles). [Benchmark]',
    failure: 'Volume incentive: revenue scales with articles accepted; up to $8,900 fully OA / $12,850 hybrid list APC ceilings. [Benchmark]',
    reviewer: 'Typically uncompensated volunteer academic labor, occasionally offset by small voucher or waiver credits.',
    equity: 'Readers read free, but authorship shifts paywalls onto under-resourced labs and non-waived middle-income countries.',
    nodes: [
      { x: 20, w: 152, top: 'FUNDING SOURCE', main: 'Grant / Author Fee', sub: 'Transformative Bundles', stroke: '#32537B', fill: '#F1F4F8' },
      { x: 202, w: 156, top: 'INTEGRITY GATE', main: 'Volume Pressure', sub: 'Unpaid Peer Review', stroke: '#A62734', fill: '#FBF0F1' },
      { x: 388, w: 146, top: 'AUTHOR CHARGE', main: '$8.9k–$12.9k', sub: '2026 max list APCs', stroke: '#A62734', fill: '#FBF0F1' },
      { x: 564, w: 156, top: 'ACCESS HORIZON', main: 'Immediate OA', sub: 'Free to read worldwide', stroke: '#206556', fill: '#F1F6F4' },
      { x: 750, w: 150, top: 'LONG-TAIL PAYOUT', main: '$0 Creator Share', sub: 'Value accrues to publisher', stroke: '#636E7E', fill: '#F3EFE6' }
    ],
    arrowAccent: false,
    feedbackLabel: 'Revenue rises with accepted article count — straining desk-reject capacity under AI surges'
  },
  paywall: {
    revenue: 'Recurring library subscriptions & licensing (slowly declining ~2%/yr ex-AI licensing per Delta Think 2026 forecast). [Benchmark]',
    failure: 'Publicly funded knowledge remains locked behind institutional paywalls; copyright often transfers away from authors.',
    reviewer: 'Uncompensated faculty peer review subsidizes subscription margins and editorial curation.',
    equity: 'Relies on voluntary Research4Life publisher opt-ins for Group A/B read access; independent readers remain excluded.',
    nodes: [
      { x: 20, w: 152, top: 'FUNDING SOURCE', main: 'Library Budgets', sub: 'Annual Big-Deal Renewals', stroke: '#32537B', fill: '#F1F4F8' },
      { x: 202, w: 156, top: 'INTEGRITY GATE', main: 'Prestige Scarcity', sub: 'Unpaid Peer Review', stroke: '#161D27', fill: '#FDFCF9' },
      { x: 388, w: 146, top: 'AUTHOR CHARGE', main: '$0 Direct APC', sub: 'Often copyright transfer', stroke: '#32537B', fill: '#F1F4F8' },
      { x: 564, w: 156, top: 'ACCESS HORIZON', main: 'Closed Paywall', sub: 'Subscriber-only VoR', stroke: '#A62734', fill: '#FBF0F1' },
      { x: 750, w: 150, top: 'LONG-TAIL PAYOUT', main: '$0 Creator Share', sub: 'Prestige-only reward', stroke: '#636E7E', fill: '#F3EFE6' }
    ],
    arrowAccent: false,
    feedbackLabel: 'Access scarcity preserves lock-in as R&D output shifts beyond legacy subscriber bases'
  }
};

function makeEl(tag, attrs = {}, textContent = null) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (textContent !== null) {
    el.textContent = textContent;
  }
  return el;
}

function renderRegime(key) {
  const data = REGIMES[key];
  if (!data) return;

  const svg = document.getElementById('regime-flow-svg');
  if (svg) {
    // Keep <defs>, clear previous dynamic nodes
    const defs = svg.querySelector('defs');
    svg.replaceChildren(defs);

    // Subtle baseline track
    svg.appendChild(makeEl('line', {
      x1: 20, y1: 162, x2: 900, y2: 162,
      stroke: data.arrowAccent ? '#B43E22' : '#636E7E',
      'stroke-width': 1.1,
      'stroke-dasharray': '4 4',
      opacity: 0.65
    }));

    data.nodes.forEach((node, idx) => {
      const g = makeEl('g');
      g.appendChild(makeEl('rect', {
        x: node.x, y: 42, width: node.w, height: 96, rx: 3,
        fill: node.fill, stroke: node.stroke, 'stroke-width': 1.5
      }));

      g.appendChild(makeEl('text', {
        x: node.x + 12, y: 64,
        class: 'svg-mono',
        'font-size': 9.5,
        fill: node.stroke,
        'font-weight': 600,
        'letter-spacing': '0.07em'
      }, node.top));

      g.appendChild(makeEl('text', {
        x: node.x + 12, y: 95,
        class: 'svg-serif',
        'font-size': 14.5,
        'font-weight': 600,
        fill: '#161D27'
      }, node.main));

      g.appendChild(makeEl('text', {
        x: node.x + 12, y: 118,
        'font-size': 10.6,
        fill: '#323B48'
      }, node.sub));

      svg.appendChild(g);

      if (idx < data.nodes.length - 1) {
        const next = data.nodes[idx + 1];
        const x1 = node.x + node.w + 3;
        const x2 = next.x - 4;
        svg.appendChild(makeEl('line', {
          x1, y1: 90, x2, y2: 90,
          stroke: data.arrowAccent ? '#B43E22' : '#161D27',
          'stroke-width': 1.5,
          'marker-end': data.arrowAccent ? 'url(#flow-arrow-accent)' : 'url(#flow-arrow)'
        }));
      }
    });

    // Return feedback loop indicator
    svg.appendChild(makeEl('path', {
      d: 'M825 138 L825 162 M96 162 L96 142',
      fill: 'none',
      stroke: data.arrowAccent ? '#B43E22' : '#636E7E',
      'stroke-width': 1.2,
      'marker-end': data.arrowAccent ? 'url(#flow-arrow-accent)' : 'url(#flow-arrow)'
    }));

    svg.appendChild(makeEl('rect', {
      x: 45, y: 174, width: 830, height: 28, rx: 2,
      fill: '#FDFCF9', stroke: '#161D27', 'stroke-opacity': 0.16
    }));

    svg.appendChild(makeEl('text', {
      x: 460, y: 192,
      class: 'svg-mono',
      'font-size': 10,
      'text-anchor': 'middle',
      fill: '#323B48'
    }, data.feedbackLabel));
  }

  document.getElementById('diag-revenue').textContent = data.revenue;
  document.getElementById('diag-failure').textContent = data.failure;
  document.getElementById('diag-reviewer').textContent = data.reviewer;
  document.getElementById('diag-equity').textContent = data.equity;
}

const buttons = document.querySelectorAll('[data-regime]');
buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.regime;
    buttons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });
    renderRegime(key);
  });
});

renderRegime('veritas');
