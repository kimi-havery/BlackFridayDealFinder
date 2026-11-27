// Pure deal filtering, searching and sorting. No DOM here, so the rules
// are testable on their own and the page stays a thin shell.

export function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savingOf(deal) {
  return deal.usual - deal.sale;
}

// state: { q, category, store, minDiscount, signal, sort }
export function defaultState() {
  return { q: '', category: 'all', store: 'all', minDiscount: 0, signal: 'all', sort: 'discount' };
}

// Read the initial state from the location hash, so a link can open the
// finder with a filter already applied (used by the screenshots too).
// Hash form: #q=Anker&category=オーディオ&store=Amazon&min=30&signal=new-low&sort=saving
export function stateFromHash(hash) {
  const state = defaultState();
  const raw = (hash || '').replace(/^#/, '');
  if (!raw) return state;
  for (const pair of raw.split('&')) {
    const [key, value] = pair.split('=');
    if (value === undefined) continue;
    const decoded = decodeURIComponent(value.replace(/\+/g, ' '));
    if (key === 'q') state.q = decoded;
    if (key === 'category') state.category = decoded;
    if (key === 'store') state.store = decoded;
    if (key === 'min') state.minDiscount = Number(decoded) || 0;
    if (key === 'signal') state.signal = decoded;
    if (key === 'sort') state.sort = decoded;
  }
  return state;
}

export function stateToHash(state) {
  const parts = [];
  if (state.q) parts.push('q=' + encodeURIComponent(state.q));
  if (state.category !== 'all') parts.push('category=' + encodeURIComponent(state.category));
  if (state.store !== 'all') parts.push('store=' + encodeURIComponent(state.store));
  if (state.minDiscount) parts.push('min=' + state.minDiscount);
  if (state.signal !== 'all') parts.push('signal=' + encodeURIComponent(state.signal));
  if (state.sort !== 'discount') parts.push('sort=' + encodeURIComponent(state.sort));
  return parts.length ? '#' + parts.join('&') : '';
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((deal) => {
    if (state.category !== 'all' && deal.category !== state.category) return false;
    if (state.store !== 'all' && deal.store !== state.store) return false;
    if (state.signal !== 'all' && deal.signal !== state.signal) return false;
    if (discountOf(deal) < state.minDiscount) return false;
    if (q) {
      const hay = (deal.name + ' ' + deal.blurb + ' ' + deal.store + ' ' + deal.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a),
    saving: (a, b) => savingOf(b) - savingOf(a),
    priceAsc: (a, b) => a.sale - b.sale,
    priceDesc: (a, b) => b.sale - a.sale,
  };
  out = [...out].sort(by[state.sort] || by.discount);
  return out;
}

export function summarize(deals) {
  if (!deals.length) {
    return { count: 0, avgDiscount: 0, maxSaving: 0, newLowCount: 0 };
  }
  const totalDiscount = deals.reduce((sum, deal) => sum + discountOf(deal), 0);
  return {
    count: deals.length,
    avgDiscount: Math.round(totalDiscount / deals.length),
    maxSaving: Math.max(...deals.map(savingOf)),
    newLowCount: deals.filter((deal) => deal.signal === 'new-low').length,
  };
}
