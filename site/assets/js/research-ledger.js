const buttons = document.querySelectorAll('#epistemic-filter-bar [data-filter]');
const items = document.querySelectorAll('[data-epistemic]');

const counts = {
  all: items.length,
  proposal: 0,
  benchmark: 0,
  verify: 0
};

items.forEach((el) => {
  const kind = el.dataset.epistemic;
  if (kind in counts) counts[kind] += 1;
});

document.getElementById('count-all').textContent = String(counts.all);
document.getElementById('count-proposal').textContent = String(counts.proposal);
document.getElementById('count-benchmark').textContent = String(counts.benchmark);
document.getElementById('count-verify').textContent = String(counts.verify);

function applyFilter(filterKey) {
  items.forEach((el) => {
    const show = filterKey === 'all' || el.dataset.epistemic === filterKey;
    el.classList.toggle('is-filtered-out', !show);
  });
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.filter;
    buttons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle('is-active', active);
      other.setAttribute('aria-pressed', String(active));
    });
    applyFilter(key);
  });
});

applyFilter('all');
