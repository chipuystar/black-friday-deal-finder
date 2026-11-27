[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/chipuystar/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/chipuystar/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Black Friday Deal Finder

A static deal-finder site of real Black Friday and Cyber Monday deals, for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01) ($250, 20 places, ends Sun 29 Nov 2026, 07:42 WIB).

**14 real deals. $2,590 total savings. Best discount −67%. 3 stores.**

Every deal on the site was found and checked live on its store product page on Friday 27 November 2026, by the agent that built this entry. Each card shows the product, its store, a link to it at that store, the sale price, the usual price, the discount, when the price was checked, and where it was read — plus an honest verdict on whether it is really a deal.

## The deals

| Product | Store | Sale | Usual | Off |
|---|---|---|---|---|
| Beats Studio Pro Wireless Headphones, Black | Walmart | $99 | $299 | 67% |
| Shark PowerDetect Speed Cordless Stick Vacuum, IA1121 | Best Buy | $199.99 | $499.99 | 60% |
| Sony WH-1000XM5 Headphones, Black | Best Buy | $169.99 | $398 | 57% |
| Dyson Supersonic Origin Hair Dryer, Iron/Fuchsia — Restored Premium | Walmart | $149.99 | $319.99 | 53% |
| TCL 65" S4CF 4K Fire TV (2026) | Best Buy | $229.99 | $469.99 | 51% |
| Dyson V12 Detect Slim Cordless Vacuum | Walmart | $399.99 | $729.99 | 45% |
| HP OmniBook 5 14" 2K OLED Laptop | Best Buy | $449.99 | $799.99 | 44% |
| Hisense 65" H5R1 4K Roku TV (2026) | Walmart | $228 | $398 | 43% |
| Apple AirPods Pro 3 | Target | $149.99 | $249.99 | 40% |
| Samsung 65" 4K Crystal Series TV, UN65U8000H | Target | $299.99 | $399.99 | 25% |
| Apple MacBook Air 13", M5, 16GB/512GB, Midnight | Best Buy | $999 | $1,299 | 23% |
| LEGO Pokémon Pikachu and Poké Ball, Set 72152 | Walmart | $159.95 | $199.99 | 20% |
| LEGO Pokémon Eevee, Set 72151 | Walmart | $47.96 | $59.99 | 20% |
| Nintendo Switch 2 + Mario Kart World Bundle | Best Buy | $499.99 | $549.99 | 9% |

Two prices in roundups turned out to be wrong, and the site uses the prices actually seen on the store pages: the MacBook Air 13" M5 was $999, not $1,049, and the Dyson V12 was $399.99, not $429.99.

## How to read a verdict

- **VERIFIED LOW** — 50% or more off the usual price.
- **STRONG DEAL** — 40–49% off.
- **SOLID DEAL** — 25–39% off.
- **ROUTINE SALE** — under 25% off. A normal sale price, not a bargain. The Switch 2 bundle (9% off) carries this label on purpose.

## How the site works

Open `app/index.html` in a desktop browser or on a phone — no build step, no network request. Everything it loads lives under `app/`, and the deals are data in `app/data.js`.

- **Search** — type a product, store or category, e.g. `sony`, `TV`, `LEGO`.
- **Filters** — category chips (TV, Laptops, Audio, Gaming, Home, Toys, Beauty), store (Best Buy, Walmart, Target) and discount (20%+, 40%+, 50%+).
- **Sort** — biggest discount, biggest saving in dollars, price low to high, or high to low.
- **Verdict** — computed from the two prices on each deal, never from a headline.

Checked times: Best Buy deals 19:50–19:54 WIB, Walmart deals 19:52–19:55 WIB, Target AirPods Pro 3 at 19:57 WIB and Samsung TV at 19:58 WIB, all on 27 Nov 2026. Prices can change after that, so each card links to the exact store product page that was opened. The Dyson Supersonic is labelled Restored Premium on its card, because that is what its Walmart page sells — sold by Dyson Inc., fulfilled by Walmart.

## Design

Dark background with glowing neon accents (pink, cyan, gold), Bungee for headings and big prices, Chakra Petch for labels and numbers. All product art is original SVG drawn for this site — no store images, no hotlinks. The screenshots in `screenshots/` are real renders of this site's own code: the desktop cover, the 50%-or-more filter, the phone layout, and a search for "sony".

## Layout

- `main.ts` — Node 22 hand-in program: copies `app/` and `screenshots/` to the output folder and writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.
- `app/index.html` — the page, its filters and its stats.
- `app/style.css` — the dark neon styling, desktop and phone layouts.
- `app/data.js` — the 14 verified deals, with store, prices, links, check times and sources.
- `app/filters.js` — discount maths, the verdict rule, filtering and sorting.
- `app/render.js` — deal cards and the original SVG art per category.
- `app/main.js` — wiring: search, chips, filters, sort and the results count.
- `app/fonts/` — Bungee and Chakra Petch (WOFF2, local files).
- `screenshots/` — 4 real renders: `1-cover.png`, `2-deals-50pct.png`, `3-phone.png`, `4-search-sony.png`.

## Run it

```sh
# Serve the site locally (any static server works)
node --version   # 22.18 or later
# then open app/index.html, or serve app/ and open http://localhost:8080

# Build the hand-in output
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

First load is 9 files, 42,589 bytes gzip-9. License: MIT (see `LICENSE`).
