const SVG_NS = 'http://www.w3.org/2000/svg';

const DISCIPLINES = {
  molbio: { label: 'Molecular Biology', mu: 1.45 },
  cs: { label: 'Computer Science', mu: 1.1 },
  math: { label: 'Mathematics & Theory', mu: 0.48 },
  hss: { label: 'Humanities & Social Sci.', mu: 0.6 }
};

const LAMBDA = 0.0022;
const C_REF = 1.0;

function makeEl(tag, attrs = {}, textContent = null) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (textContent !== null) el.textContent = textContent;
  return el;
}

function fmtUsd(value) {
  return '$' + Math.round(value).toLocaleString('en-US');
}

function fmtCompactUsd(millions) {
  return '$' + millions.toFixed(2) + 'M';
}

function veritasPayout(cStar, t0, rMax) {
  if (cStar < t0) return 0;
  return rMax * (1 - Math.exp(-LAMBDA * (cStar - t0)));
}

function linearPayout(cStar, t0, rMax) {
  if (cStar < t0) return 0;
  return (cStar - t0) * (rMax / 650);
}

const elDisc = document.getElementById('sim-discipline');
const elPool = document.getElementById('sim-pool');
const elT0 = document.getElementById('sim-t0');
const elRmax = document.getElementById('sim-rmax');
const elRaw = document.getElementById('sim-raw');

const outPool = document.getElementById('out-pool');
const outT0 = document.getElementById('out-t0');
const outRmax = document.getElementById('out-rmax');
const outRaw = document.getElementById('out-raw');

const readoutCstar = document.getElementById('readout-cstar');
const readoutPayout = document.getElementById('readout-payout');
const readoutCapacity = document.getElementById('readout-capacity');
const readoutReview = document.getElementById('readout-review');
const readoutFirst = document.getElementById('readout-first');
const readoutPi = document.getElementById('readout-pi');
const readoutTiers = document.getElementById('readout-tiers');
const readoutNote = document.getElementById('readout-note');
const svg = document.getElementById('royalty-curve-svg');

function render() {
  const disc = DISCIPLINES[elDisc.value] || DISCIPLINES.molbio;
  const poolM = parseFloat(elPool.value);
  const t0 = parseFloat(elT0.value);
  const rMax = parseFloat(elRmax.value);
  const rawCites = parseFloat(elRaw.value);

  outPool.textContent = '$' + poolM.toFixed(1) + 'M';
  outT0.textContent = String(Math.round(t0));
  outRmax.textContent = fmtUsd(rMax);
  outRaw.textContent = Math.round(rawCites).toLocaleString('en-US');

  const cStar = (rawCites / disc.mu) * C_REF;
  const payout = veritasPayout(cStar, t0, rMax);
  const royaltyPool = poolM * 1_000_000 * 0.4;
  const reviewPoolM = poolM * 0.25;
  const maxCappedCount = Math.floor(royaltyPool / rMax);

  readoutCstar.textContent = Math.round(cStar).toLocaleString('en-US');
  readoutPayout.textContent = fmtUsd(payout);
  readoutCapacity.textContent = maxCappedCount.toLocaleString('en-US');
  readoutReview.textContent = fmtCompactUsd(reviewPoolM);

  const firstShare = payout * 0.65;
  const piShare = payout * 0.15;
  const tiersShare = payout - firstShare - piShare;
  if (readoutFirst) readoutFirst.textContent = fmtUsd(firstShare);
  if (readoutPi) readoutPi.textContent = fmtUsd(piShare);
  if (readoutTiers) readoutTiers.textContent = fmtUsd(tiersShare);

  const t1 = t0 + 250;
  const share = rMax > 0 ? ((payout / rMax) * 100).toFixed(0) : '0';
  readoutNote.textContent =
    `${disc.label} [Illustrative Preset] (${Math.round(rawCites)} raw cites -> ${Math.round(cStar)} normalized C*) earns ${share}% of the ${fmtUsd(rMax)} cap: ${fmtUsd(firstShare)} First Author (65%), ${fmtUsd(piShare)} Main PI/Corr. (15%), ${fmtUsd(tiersShare)} remaining tiers (20%). At ${fmtCompactUsd(poolM * 0.4)} royalty pool, capacity is ${maxCappedCount} full-cap papers before η activates.`;

  // Render SVG curve
  const W = 680;
  const H = 320;
  const pad = { top: 28, right: 28, bottom: 52, left: 68 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const maxX = Math.max(2200, Math.ceil(cStar / 200) * 200 + 200);
  const maxY = rMax * 1.42;

  const sx = (x) => pad.left + (x / maxX) * plotW;
  const sy = (y) => pad.top + plotH - (Math.min(y, maxY) / maxY) * plotH;

  svg.replaceChildren();

  // Horizontal grid lines
  const yTicks = [0, 0.25 * rMax, 0.5 * rMax, 0.75 * rMax, rMax, 1.25 * rMax];
  yTicks.forEach((yt) => {
    const yy = sy(yt);
    svg.appendChild(makeEl('line', {
      x1: pad.left, y1: yy, x2: W - pad.right, y2: yy,
      stroke: yt === rMax ? '#A62734' : '#161D27',
      'stroke-opacity': yt === rMax ? 0.55 : 0.1,
      'stroke-dasharray': yt === rMax ? '5 4' : 'none',
      'stroke-width': yt === rMax ? 1.2 : 1
    }));
    svg.appendChild(makeEl('text', {
      x: pad.left - 8, y: yy + 3.5,
      class: 'svg-mono',
      'font-size': 9.8,
      'text-anchor': 'end',
      fill: yt === rMax ? '#A62734' : '#636E7E'
    }, '$' + Math.round(yt / 1000) + 'k'));
  });

  // Shaded gaming wedge between uncapped linear and capped Veritas curve above T0
  const steps = 64;
  const wedgeTop = [];
  const wedgeBot = [];
  for (let i = 0; i <= steps; i += 1) {
    const xVal = t0 + ((maxX - t0) * i) / steps;
    const lin = Math.min(linearPayout(xVal, t0, rMax), maxY);
    const cap = veritasPayout(xVal, t0, rMax);
    if (lin >= cap) {
      wedgeTop.push(`${sx(xVal).toFixed(1)},${sy(lin).toFixed(1)}`);
      wedgeBot.unshift(`${sx(xVal).toFixed(1)},${sy(cap).toFixed(1)}`);
    }
  }
  if (wedgeTop.length > 2) {
    svg.appendChild(makeEl('polygon', {
      points: wedgeTop.concat(wedgeBot).join(' '),
      fill: '#A62734',
      'fill-opacity': 0.08
    }));
  }

  // Axes
  svg.appendChild(makeEl('line', {
    x1: pad.left, y1: pad.top, x2: pad.left, y2: H - pad.bottom,
    stroke: '#161D27', 'stroke-opacity': 0.65, 'stroke-width': 1.2
  }));
  svg.appendChild(makeEl('line', {
    x1: pad.left, y1: H - pad.bottom, x2: W - pad.right, y2: H - pad.bottom,
    stroke: '#161D27', 'stroke-opacity': 0.65, 'stroke-width': 1.2
  }));

  // X ticks
  const stepX = maxX > 3200 ? 800 : 400;
  for (let xt = 0; xt <= maxX; xt += stepX) {
    const xx = sx(xt);
    svg.appendChild(makeEl('line', {
      x1: xx, y1: H - pad.bottom, x2: xx, y2: H - pad.bottom + 5,
      stroke: '#161D27', 'stroke-opacity': 0.55
    }));
    svg.appendChild(makeEl('text', {
      x: xx, y: H - pad.bottom + 18,
      class: 'svg-mono',
      'font-size': 9.8,
      'text-anchor': 'middle',
      fill: '#636E7E'
    }, String(xt)));
  }

  // T0 & T1 vertical markers
  svg.appendChild(makeEl('line', {
    x1: sx(t0), y1: pad.top, x2: sx(t0), y2: H - pad.bottom,
    stroke: '#A06818', 'stroke-dasharray': '3 3', 'stroke-width': 1.2
  }));
  svg.appendChild(makeEl('text', {
    x: sx(t0) + 4, y: pad.top + 12,
    class: 'svg-mono', 'font-size': 9.5, fill: '#A06818', 'font-weight': 600
  }, `T₀=${Math.round(t0)}`));

  if (t1 < maxX - 150) {
    svg.appendChild(makeEl('line', {
      x1: sx(t1), y1: pad.top + 18, x2: sx(t1), y2: H - pad.bottom,
      stroke: '#206556', 'stroke-dasharray': '2 4', 'stroke-width': 1.0, opacity: 0.7
    }));
    svg.appendChild(makeEl('text', {
      x: sx(t1) + 4, y: pad.top + 28,
      class: 'svg-mono', 'font-size': 9, fill: '#206556'
    }, `T₁=${Math.round(t1)}`));
  }

  // Linear uncapped curve
  const linPts = [];
  for (let i = 0; i <= steps; i += 1) {
    const xVal = (maxX * i) / steps;
    const yVal = linearPayout(xVal, t0, rMax);
    if (yVal <= maxY) {
      linPts.push(`${sx(xVal).toFixed(1)},${sy(yVal).toFixed(1)}`);
    }
  }
  svg.appendChild(makeEl('polyline', {
    points: linPts.join(' '),
    fill: 'none',
    stroke: '#32537B',
    'stroke-width': 1.5,
    'stroke-dasharray': '4 3',
    opacity: 0.78
  }));

  // Veritas concave capped curve
  const verPts = [];
  for (let i = 0; i <= steps * 2; i += 1) {
    const xVal = (maxX * i) / (steps * 2);
    verPts.push(`${sx(xVal).toFixed(1)},${sy(veritasPayout(xVal, t0, rMax)).toFixed(1)}`);
  }
  svg.appendChild(makeEl('polyline', {
    points: verPts.join(' '),
    fill: 'none',
    stroke: '#B43E22',
    'stroke-width': 2.8
  }));

  // Labels on curves & cap (left-aligned hard cap keeps right side clear for high-C* dot label)
  svg.appendChild(makeEl('text', {
    x: pad.left + 8, y: sy(rMax) - 7,
    class: 'svg-mono', 'font-size': 9.4, 'text-anchor': 'start', fill: '#A62734', 'font-weight': 600
  }, `HARD CAP R_max = ${fmtUsd(rMax)}`));

  // Place "Uncapped linear (gaming wedge)" cleanly in lower-right inside chart or top-left clear zone
  const wedgeLabelX = Math.max(pad.left + 12, Math.min(sx(t0 + 260), W - pad.right - 205));
  const wedgeLabelY = pad.top + 16;
  svg.appendChild(makeEl('rect', {
    x: wedgeLabelX - 4, y: wedgeLabelY - 11, width: 190, height: 16, rx: 2,
    fill: '#FAF8F3', opacity: 0.92
  }));
  svg.appendChild(makeEl('text', {
    x: wedgeLabelX, y: wedgeLabelY + 0.5,
    'font-size': 10, fill: '#32537B', 'font-weight': 600
  }, 'Uncapped linear (gaming wedge)'));

  // Active paper dot marker
  const mx = sx(cStar);
  const my = sy(payout);
  svg.appendChild(makeEl('line', {
    x1: mx, y1: my, x2: mx, y2: H - pad.bottom,
    stroke: '#161D27', 'stroke-opacity': 0.3, 'stroke-dasharray': '2 2'
  }));
  svg.appendChild(makeEl('circle', {
    cx: mx, cy: my, r: 6.2,
    fill: '#B43E22', stroke: '#FDFCF9', 'stroke-width': 2
  }));

  const labelText = `C*=${Math.round(cStar).toLocaleString('en-US')} -> ${fmtUsd(payout)}`;
  const pillW = labelText.length * 6.4 + 14;
  const nearRight = mx > W - pad.right - pillW - 14;
  const pillX = nearRight ? mx - pillW - 10 : mx + 10;
  const nearCapTop = my < pad.top + 95;
  const pillY = nearCapTop ? my + 12 : Math.max(my - 26, pad.top + 30);

  svg.appendChild(makeEl('rect', {
    x: pillX, y: pillY, width: pillW, height: 20, rx: 2,
    fill: '#FDFCF9', stroke: '#161D27', 'stroke-opacity': 0.22, 'stroke-width': 0.8
  }));
  svg.appendChild(makeEl('text', {
    x: pillX + 7, y: pillY + 13.5,
    class: 'svg-mono', 'font-size': 9.8, 'font-weight': 600,
    fill: '#161D27'
  }, labelText));

  // Axis captions
  svg.appendChild(makeEl('text', {
    x: pad.left + plotW / 2, y: H - 14,
    class: 'svg-mono', 'font-size': 10.2, 'text-anchor': 'middle', fill: '#323B48'
  }, 'Field-Normalized Citation Equivalents (C*)'));

  svg.appendChild(makeEl('text', {
    x: 18, y: pad.top + plotH / 2,
    class: 'svg-mono', 'font-size': 10.2, 'text-anchor': 'middle', fill: '#323B48',
    transform: `rotate(-90 18 ${pad.top + plotH / 2})`
  }, 'Annualized Article Royalty (USD)'));
}

[elDisc, elPool, elT0, elRmax, elRaw].forEach((input) => {
  input.addEventListener('input', render);
  input.addEventListener('change', render);
});

render();
