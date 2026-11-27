// Renders deal cards. Product art is original SVG drawn here — no store
// images, no hotlinks, nothing fetched. One simple glyph per category,
// drawn in the site's own neon palette.



const ART = {
  TV: '<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="8" y="10" width="104" height="56" rx="6" fill="#12233d" stroke="#22e6ff" stroke-width="3"/><rect x="16" y="18" width="88" height="40" rx="3" fill="#ff2d78" opacity="0.85"/><path d="M16 58 L44 30 L66 48 L84 26 L104 44 L104 58 Z" fill="#ffc21a" opacity="0.9"/><rect x="48" y="66" width="24" height="6" rx="2" fill="#22e6ff"/></svg>',
  Laptops: '<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="22" y="12" width="76" height="46" rx="4" fill="#12233d" stroke="#22e6ff" stroke-width="3"/><rect x="28" y="18" width="64" height="34" rx="2" fill="#ff2d78" opacity="0.85"/><path d="M28 52 L52 24 L72 40 L92 22 L92 52 Z" fill="#ffc21a" opacity="0.9"/><path d="M14 58 L106 58 L112 68 L8 68 Z" fill="#22e6ff" opacity="0.9"/></svg>',
  Audio: '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M28 52 V40 a32 32 0 0 1 64 0 V52" fill="none" stroke="#22e6ff" stroke-width="6"/><rect x="18" y="46" width="20" height="26" rx="8" fill="#ff2d78"/><rect x="82" y="46" width="20" height="26" rx="8" fill="#ff2d78"/><circle cx="28" cy="59" r="5" fill="#ffc21a"/><circle cx="92" cy="59" r="5" fill="#ffc21a"/></svg>',
  Gaming: '<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="14" y="22" width="92" height="38" rx="18" fill="#12233d" stroke="#ff2d78" stroke-width="3"/><circle cx="38" cy="41" r="7" fill="#22e6ff"/><circle cx="82" cy="36" r="5" fill="#ffc21a"/><circle cx="92" cy="46" r="5" fill="#ffc21a"/><path d="M52 34 h12 M58 28 v12" stroke="#fff" stroke-width="4"/></svg>',
  Home: '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M60 12 L108 44 V70 H12 V44 Z" fill="#12233d" stroke="#22e6ff" stroke-width="3"/><rect x="50" y="46" width="20" height="24" rx="2" fill="#ff2d78"/><rect x="22" y="50" width="16" height="14" fill="#ffc21a"/><rect x="82" y="50" width="16" height="14" fill="#ffc21a"/></svg>',
  Toys: '<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="18" y="18" width="34" height="34" rx="4" fill="#ff2d78" stroke="#fff" stroke-width="2"/><rect x="58" y="18" width="34" height="34" rx="4" fill="#22e6ff" stroke="#fff" stroke-width="2"/><rect x="38" y="44" width="34" height="26" rx="4" fill="#ffc21a" stroke="#fff" stroke-width="2"/><circle cx="35" cy="35" r="6" fill="#fff"/><circle cx="75" cy="35" r="6" fill="#fff"/></svg>',
  Beauty: '<svg viewBox="0 0 120 80" aria-hidden="true"><rect x="52" y="10" width="16" height="26" rx="6" fill="#22e6ff"/><path d="M52 36 L68 36 L74 66 a7 7 0 0 1 -7 8 h-14 a7 7 0 0 1 -7 -8 Z" fill="#ff2d78"/><circle cx="60" cy="52" r="7" fill="#ffc21a"/></svg>',
};

function artFor(category) {
  return ART[category] || ART.Home;
}

function dealCard(deal) {
  const pct = discountPct(deal);
  const v = verdictFor(deal);
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="art">' + artFor(deal.category) +
    '<span class="pct">-' + pct + '%</span></div>' +
    '<div class="card-body">' +
    '<div class="meta"><span class="cat">' + deal.category + '</span>' +
    '<span class="store">' + deal.store + '</span>' +
    '<span class="verdict ' + v.tone + '">' + v.label + '</span></div>' +
    '<h3>' + deal.title + '</h3>' +
    '<div class="prices"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual"><s>' + money(deal.usual) + '</s></span>' +
    '<span class="save">SAVE ' + money(savings(deal)) + '</span></div>' +
    '<p class="why">' + v.why + '. ' + deal.note + '</p>' +
    '<p class="checked">Checked ' + deal.checked + ' &middot; ' + deal.source + '</p>' +
    '<a class="cta" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + deal.store + ' &rarr;</a>' +
    '</div></article>'
  );
}

function renderDeals(list, el) {
  if (!list.length) {
    el.innerHTML = '<p class="empty">No deal matches. Try a different search or filter.</p>';
    return;
  }
  el.innerHTML = list.map(dealCard).join("");
}
