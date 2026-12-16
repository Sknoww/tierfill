<p align="center">
  <img src="icons/icon-128.png" width="96" height="96" alt="TierFill icon">
</p>

<h1 align="center">TierFill — PoE2 Trade Tier Filter</h1>

<p align="center">
  Filter <a href="https://pathofexile2.com/trade">Path of Exile 2 trade</a> stat mods by
  <b>tier</b> instead of raw numbers, on pathofexile2.com/trade and the older pathofexile.com/trade2.
</p>

---

On the PoE2 trade site, every stat filter is a raw `min`/`max` number box. To search for
"tier 2 or better" of a mod, you first have to know the numeric breakpoint and type it in —
and for flat damage mods (`Adds X to Y`) you have to do the averaging math yourself.

**TierFill adds a small tier picker to each stat-filter row.** Pick a mod the normal way,
choose a tier (e.g. `T1`), and it fills the correct `min` value for you.

## Screenshots

Pick a tier and TierFill fills the trade MIN for you (the pseudo row has no control —
data is explicit-only):

![TierFill tier pickers filling the MIN on stat-filter rows](screenshots/tier-control.png)

Every searched mod on each result is badged with its tier and roll quality — green when it
meets your target tier, amber when it's below:

![TierFill tier badges on result mods](screenshots/result-badges.png)

## Features

- **Per-row tier picker** — a compact `≈ TIER ▾` control appears left of the MIN box on stat
  rows it has data for. Pick a tier; it fills the computed minimum.
- **Handles averaged flat-damage mods** — `Adds # to #` mods are filtered against the *average*
  of the two rolls; TierFill computes the right value automatically.
- **Inclusive / Strict modes** — *Inclusive* never misses a tier (but can leak lucky lower-tier
  rolls); *Strict* only keeps results that are genuinely at the tier or better.
- **Jewel percentile picker** — jewel mods have one wide range instead of tiers, so you pick a
  minimum by roll percentile (Min / 25% / 50% / 75% / 90% / Max).
- **Result tier badges** — each searched mod on a result listing is annotated with its tier and
  roll quality, read straight from the trade site's own data, so you can see at a glance which
  results actually hit your target tier.
- **Stays out of the way** — only fills the native inputs and lets the site run the search; works
  alongside other trade extensions. It never automates searches or touches GGG's servers.

## Scope & limitations

TierFill works on **explicit** stat mods — the regular prefixes and suffixes that roll on
weapons, armour, jewellery, jewels, charms, and **life & mana flasks** (recovery, charges, and
the rest of the flask mod pool). Rows it has tier data for get a picker; everything else is
left untouched, including:

- **Pseudo** mods (e.g. `+#% total Elemental Resistance`),
- **implicit, rune, crafted, and enchant** mods,
- mods on items outside that scope, such as **tablets** and other miscellaneous item types.

When a row has no tier data, TierFill stays silent (no control) rather than guessing — so
those rows just behave as the trade site's normal number boxes.

## Install

- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tierfill-poe2-trade/)
- **Chrome / Edge / Brave:** [Chrome Web Store](https://chromewebstore.google.com/detail/gglcnglencknfbdejeepmfibimnlicjd)

<details>
<summary>Manual install (for development)</summary>

**Firefox:** `about:debugging` → This Firefox → Load Temporary Add-on → pick `manifest.json`.

**Chrome:** `chrome://extensions` → enable Developer mode → Load unpacked → pick this folder.
</details>

## How it works

TierFill runs entirely as a content script on the trade page. It detects stat-filter rows,
matches each against a bundled data snapshot of mod tiers, and fills the native MIN input with the
value for the tier you pick (dispatching the events the site needs to register the change). It
does not send searches, call any API, or load GGG's servers — you click the site's own Search
button as usual.

## Privacy

TierFill collects nothing and sends nothing anywhere. All logic and data are local to your
browser. See [PRIVACY.md](PRIVACY.md).

## Data & credits

Tier data is scraped from [PoE2DB](https://poe2db.tw/) and joined with Path of Exile 2's own
trade stat list. Earlier versions were built on the pre-tiered dataset from
[poe-trade-official-site-enhancer](https://github.com/ghostscript3r/poe-trade-official-site-enhancer).
Thanks to those projects and maintainers.

**Rebuilding the data.** The large build inputs are not committed. `node tools/refresh.mjs`
re-scrapes PoE2DB and rebuilds `assets/data-snapshot.json`. It also needs
`tools/data-sources/ggg-trade2-stats.json`, the trade site's `/api/trade2/data/stats` list;
without it, mods have no display text or stat ids. `node tools/capture-ggg.mjs` prints a
snippet that saves it (with the item and category lists) from a browser tab on the trade site.

## Disclaimer

This is an unofficial, fan-made tool. It is not affiliated with, endorsed by, or associated with
**Grinding Gear Games**. Path of Exile and Path of Exile 2 are trademarks of Grinding Gear Games.

## License

[MIT](LICENSE) © 2026 Sknoww
