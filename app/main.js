// Wires the controls to the list: search box, category chips, store and
// discount selects, signal toggle and sort. State lives in the hash, so a
// filtered view has its own link and the back button works.

import { DEALS, CATEGORIES, CHECKED_AT } from './data.js';
import { applyFilters, stateFromHash, stateToHash, summarize } from './filters.js';
import { renderList, renderSummary, renderCount } from './render.js';

const listEl = document.getElementById('deal-list');
const summaryEl = document.getElementById('summary');
const countEl = document.getElementById('result-count');
const searchEl = document.getElementById('search');
const storeEl = document.getElementById('store-filter');
const discountEl = document.getElementById('discount-filter');
const signalEl = document.getElementById('signal-filter');
const sortEl = document.getElementById('sort');
const chipsEl = document.getElementById('category-chips');

let state = stateFromHash(window.location.hash);

function buildChips() {
  const all = document.createElement('button');
  all.type = 'button';
  all.className = 'chip';
  all.dataset.category = 'all';
  all.textContent = 'すべて';
  chipsEl.append(all);
  for (const category of CATEGORIES) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.dataset.category = category;
    chip.textContent = category;
    chipsEl.append(chip);
  }
  chipsEl.addEventListener('click', (event) => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    state.category = chip.dataset.category;
    sync();
  });
}

function syncControls() {
  searchEl.value = state.q;
  storeEl.value = state.store;
  discountEl.value = String(state.minDiscount);
  signalEl.checked = state.signal === 'new-low';
  sortEl.value = state.sort;
  for (const chip of chipsEl.querySelectorAll('.chip')) {
    chip.classList.toggle('active', chip.dataset.category === state.category);
  }
}

function render() {
  const shown = applyFilters(DEALS, state);
  renderList(listEl, shown);
  renderSummary(summaryEl, summarize(DEALS));
  renderCount(countEl, shown.length, DEALS.length);
}

function sync() {
  const hash = stateToHash(state);
  const next = hash || '#';
  if (window.location.hash !== hash) {
    history.replaceState(null, '', next);
  }
  syncControls();
  render();
}

searchEl.addEventListener('input', () => {
  state.q = searchEl.value;
  render();
});
storeEl.addEventListener('change', () => {
  state.store = storeEl.value;
  sync();
});
discountEl.addEventListener('change', () => {
  state.minDiscount = Number(discountEl.value) || 0;
  sync();
});
signalEl.addEventListener('change', () => {
  state.signal = signalEl.checked ? 'new-low' : 'all';
  sync();
});
sortEl.addEventListener('change', () => {
  state.sort = sortEl.value;
  sync();
});
window.addEventListener('hashchange', () => {
  state = stateFromHash(window.location.hash);
  sync();
});

document.getElementById('checked-at').textContent = CHECKED_AT;

buildChips();
sync();
