// Renders the deal list and the summary bar into the page. Deals arrive
// already filtered and sorted; this file only turns them into HTML.

import { discountOf, savingOf } from './filters.js';
import { SIGNAL_LABEL, CHECKED_AT } from './data.js';

export function yen(amount) {
  return '¥' + amount.toLocaleString('ja-JP');
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function dealCard(deal) {
  const pct = discountOf(deal);
  const saving = savingOf(deal);
  return `
<article class="card" data-id="${escapeHtml(deal.id)}">
  <div class="card-top">
    <span class="store store-${deal.store === 'Amazon' ? 'amazon' : 'bic'}">${escapeHtml(deal.store)}</span>
    <span class="category">${escapeHtml(deal.category)}</span>
    <span class="signal signal-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span>
  </div>
  <h3 class="card-name">${escapeHtml(deal.name)}</h3>
  <p class="card-blurb">${escapeHtml(deal.blurb)}</p>
  <div class="price-row">
    <span class="sale">${yen(deal.sale)}</span>
    <span class="usual"><s>${yen(deal.usual)}</s></span>
    <span class="pct">-${pct}%</span>
  </div>
  <p class="saving">値引き ${yen(saving)}（税込）</p>
  <p class="evidence">${escapeHtml(deal.evidence)}</p>
  <div class="card-foot">
    <span class="checked">確認 ${CHECKED_AT} · ${escapeHtml(deal.source)}</span>
    <a class="store-link" href="${escapeHtml(deal.storeUrl)}" target="_blank" rel="noopener">ストアで見る ↗</a>
  </div>
</article>`;
}

export function renderList(root, deals) {
  if (!deals.length) {
    root.innerHTML = '<p class="empty">条件に合うディールがありません。検索やフィルターをゆるめてください。</p>';
    return;
  }
  root.innerHTML = deals.map(dealCard).join('');
}

export function renderSummary(root, summary) {
  root.innerHTML = `
    <div class="stat"><b>${summary.count}件</b><span>掲載ディール</span></div>
    <div class="stat"><b>平均 -${summary.avgDiscount}%</b><span>平均割引率</span></div>
    <div class="stat"><b>${yen(summary.maxSaving)}</b><span>最大の値引き額</span></div>
    <div class="stat"><b>${summary.newLowCount}件</b><span>過去最安</span></div>`;
}

export function renderCount(root, shown, total) {
  root.textContent = shown === total ? `${total}件すべて表示中` : `${shown}件 / 全${total}件`;
}
