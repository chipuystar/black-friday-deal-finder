// Wires the finder together: search, category chips, store and discount
// filters, sorting, and the results count. Everything runs locally from
// the deal data in data.js — no network request is ever made.


const grid = document.getElementById("deals");
const countEl = document.getElementById("count");
const searchEl = document.getElementById("search");
const storeEl = document.getElementById("store-filter");
const discountEl = document.getElementById("discount-filter");
const sortEl = document.getElementById("sort");
const chipsEl = document.getElementById("category-chips");

let category = "All";

function apply() {
  const minDiscount = parseInt(discountEl.value, 10) || 0;
  const filtered = filterDeals(DEALS, searchEl.value, category, storeEl.value, minDiscount);
  const sorted = sortDeals(filtered, sortEl.value);
  renderDeals(sorted, grid);
  const totalSave = filtered.reduce((s, d) => s + savings(d), 0);
  countEl.textContent =
    filtered.length + " of " + DEALS.length + " deals \u00b7 $" +
    Math.round(totalSave).toLocaleString("en-US") + " total savings shown";
  document.querySelectorAll("#category-chips button").forEach((b) => {
    b.classList.toggle("active", b.dataset.cat === category);
    b.setAttribute("aria-pressed", b.dataset.cat === category ? "true" : "false");
  });
}

chipsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-cat]");
  if (!btn) return;
  category = btn.dataset.cat;
  apply();
});

[searchEl, storeEl, discountEl, sortEl].forEach((el) => {
  el.addEventListener("input", apply);
  el.addEventListener("change", apply);
});

// Header stats, computed from the same verified deals.
const best = Math.max(...DEALS.map((d) => discountPct(d)));
document.getElementById("stat-deals").textContent = String(DEALS.length);
document.getElementById("stat-save").textContent =
  "$" + Math.round(DEALS.reduce((s, d) => s + savings(d), 0)).toLocaleString("en-US");
document.getElementById("stat-best").textContent = "-" + best + "%";
document.getElementById("stat-stores").textContent = "3";

apply();
