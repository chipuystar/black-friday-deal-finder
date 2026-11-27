// Filtering, sorting and the "is it really a deal?" verdict.
// A verdict is only ever computed from the two prices on the deal itself,
// so a big percentage is never dressed up as more than it is.

function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

function savings(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

function verdictFor(deal) {
  const pct = discountPct(deal);
  if (pct >= 50) return { label: "VERIFIED LOW", tone: "low", why: pct + "% off the usual price" };
  if (pct >= 40) return { label: "STRONG DEAL", tone: "strong", why: pct + "% off the usual price" };
  if (pct >= 25) return { label: "SOLID DEAL", tone: "solid", why: pct + "% off the usual price" };
  return { label: "ROUTINE SALE", tone: "routine", why: "Only " + pct + "% off — a normal sale price" };
}

function filterDeals(deals, query, category, store, minDiscount) {
  const q = (query || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (category && category !== "All" && d.category !== category) return false;
    if (store && store !== "All" && d.store !== store) return false;
    if (minDiscount && discountPct(d) < minDiscount) return false;
    if (q) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function sortDeals(deals, mode) {
  const list = [...deals];
  if (mode === "discount") list.sort((a, b) => discountPct(b) - discountPct(a));
  else if (mode === "savings") list.sort((a, b) => savings(b) - savings(a));
  else if (mode === "price-low") list.sort((a, b) => a.sale - b.sale);
  else if (mode === "price-high") list.sort((a, b) => b.sale - a.sale);
  else list.sort((a, b) => discountPct(b) - discountPct(a));
  return list;
}

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}
