# TierFill 1.4.0 — submission (Chrome + Firefox)

Adds the new trade site at pathofexile2.com/trade (#34), filled from
`docs/submission-template.md`.

---

## Living changelog (paste into both store descriptions)

```
Changelog

v1.4.0
• Works on the new trade site at pathofexile2.com/trade as well as
  pathofexile.com/trade2. Your browser may ask you to allow the new site after
  this update.
• Result tier badges show again. The trade site moved GGG's tier label to the
  end of each mod line, and the badges were looking for it at the start.

v1.3.0
• Updated for Path of Exile 2 1.0: every tier ladder rebuilt from the 1.0 game
  data.
• Talismans now get a tier picker and result badges.
• Traps now get a tier picker and result badges.
• Shields have no tier picker for now: our source's 1.0 shield data is
  incomplete, and shields come back in an update once it's fixed.

v1.2.1
• Fixed scrambled tier numbers on several ladders where PoE2DB had mixed in
  tiers belonging to other item bases. Affected "Level of all Spell Skills"
  and "Level of all Minion Skills", the Remnants collection range, and Belt
  mana regeneration — these now show the correct tiers in the right order.

v1.2.0
• Rebuilt every mod's tier data directly from PoE2DB. Many weapon mods had been
  showing values that were too low — most noticeably caster staves, which were
  sharing the wand tiers for Spell Damage, Critical Spell Damage Bonus, Gain #%
  of Damage as Extra Fire/Cold/Lightning, and maximum Mana. Those now use the
  correct (higher) staff tiers.
• Around 230 more mods now have a tier picker and result badges.
• Corrected an over-inflated Block ladder, removed some phantom tiers, and fixed
  understated charm recovery.

v1.1.1
• Bows and crossbows now use their own added-damage tiers for "Adds # to #"
  Physical / Fire / Cold / Lightning Damage. They had been using the lower
  one-handed values, so tier picks filled minimums that were too low — now
  corrected tier-for-tier from PoE2DB.

v1.1.0
• Life and Mana flask mods now get a tier picker and result badges.
• Jewels: set a minimum by roll percentile (Min / 25% / 50% / 75% / 90% / Max);
  results show how high each roll sits in its range.
• Item-type selector is now a labelled dropdown (One-Handed, Caster, Jewellery, …).
• "Increased Rarity of Items found": corrected tier data and a combined,
  item-type-aware prefix+suffix ladder.

v1.0.2
• Tier picker and badges now work on desecrated and fractured mods.
• Added the deflection mod "Gain Deflection Rating equal to #% of Evasion Rating".
• "Increased Rarity of Items found" ladders labelled by prefix/suffix, with live
  item-type re-resolution when you change the item category or base.

v1.0.1
• Firefox submission fixes: declared no data collection and switched to safe DOM
  building (no innerHTML).

v1.0.0
• Initial release — filter PoE2 trade stat mods by tier instead of raw numbers,
  with a per-row tier picker that fills the computed MIN value.
```

---

## At a glance

- **Version:** 1.4.0 (manifest matches; tag `v1.4.0` builds both zips)
- **Manifest change vs 1.3.0:** besides the version bump, a **new host**:
  `*://pathofexile2.com/trade/*` in `content_scripts.matches` and
  `*://pathofexile2.com/*` in `web_accessible_resources.matches`. The
  `www.pathofexile.com` entries are unchanged. Privacy practices are unchanged:
  **collects no data, no network requests.**
- **Existing users:** the new host adds a permission warning, so Chrome disables
  the extension after the update until each user accepts it, and Firefox asks
  before applying the update.
- **Zips to upload** (download from the GitHub release, or `node tools/package.mjs`):
  - Chrome Web Store → `dist/tierfill-chrome.zip`
  - Firefox AMO → `dist/tierfill-firefox.zip`

---

## Release notes (user-facing — paste into the version notes field)

```
What's new in 1.4.0

• Works on the new trade site at pathofexile2.com/trade as well as
  pathofexile.com/trade2. Your browser may ask you to allow the new site after
  this update.
• Result tier badges show again. The trade site moved GGG's tier label to the
  end of each mod line, and the badges were looking for it at the start.
```

---

## Changelog for the store descriptions (paste into both listings)

Append the **Living changelog** block above to the end of each store description
(same text for Chrome and Firefox) so the listing shows the full version history.

---

## 1. Chrome Web Store (update)

1. Go to https://chrome.google.com/webstore/devconsole and open the existing
   **TierFill** item.
2. **Package** → upload **`dist/tierfill-chrome.zip`** (version 1.4.0).
3. **Privacy practices → Permission justification:** replace the host-access
   justification with the updated text in `docs/PUBLISHING.md`, which now names
   pathofexile2.com/trade. Data collection stays **"Does not collect user
   data."**
4. There is no separate "what's new" field; the version is taken from the
   manifest. Paste the **Living changelog** block into the description so the
   listing shows the version history.
5. **Submit for review.** This version adds a host permission, so review may
   take longer than a data-only update.

---

## 2. Firefox Add-ons / AMO (update)

1. Go to https://addons.mozilla.org/developers/ → the existing **TierFill**
   listing → **Upload New Version**.
2. Upload **`dist/tierfill-firefox.zip`** (version 1.4.0). Automated
   validation runs.
3. **Release notes for this version** → paste the release-notes block above.
4. Add the **Living changelog** block to the listing description so it shows on
   the public listing.
5. **Notes for reviewer** → paste the block below:

```
TierFill is a content script for the Path of Exile 2 trade site
(https://pathofexile2.com/trade and https://www.pathofexile.com/trade2). It
collects no data and makes no network
requests. Source: https://github.com/Sknoww/tierfill

This version adds Grinding Gear Games' new Path of Exile 2 trade site,
https://pathofexile2.com/trade, which uses the same page markup as the existing
one. The manifest adds that host to content_scripts.matches
(*://pathofexile2.com/trade/*) and web_accessible_resources.matches
(*://pathofexile2.com/*). It also fixes result badges for the trade site's new
mod-line layout. There is no other permission change, and still no network
requests or API access.

About account access: the trade site is operated by Grinding Gear Games and
requires a free Path of Exile account to view. TierFill itself needs no account
or login of its own — it only needs the trade page to be open. A free account
can be registered at https://www.pathofexile.com/ (I can't provide credentials
for a third-party game service). If a live account is impractical, the
extension's behaviour is shown in the listing screenshots, the README, and the
short demo video linked below.

To test:
1. Log in to a free Path of Exile account and open
   https://pathofexile2.com/trade (or https://www.pathofexile.com/trade2), then
   start a search (any league).
2. Add a stat filter such as "Adds # to # Physical Damage to Attacks".
3. A small tier picker appears left of the MIN box; selecting a tier fills the
   computed minimum value. No search is triggered automatically.

Re: the "unsafe call to import" warning (loader.js line 12):
Content scripts are not ES modules, so loader.js bootstraps the module-based app
via import(browser.runtime.getURL('src/content/index.mjs')). The argument is
always a fixed, packaged extension file resolved through runtime.getURL — never
built from user input, page content, or any remote source. No remote code is
loaded.

Demo video (free to view, no account needed): https://youtu.be/OHfvw7xyXPM
```

6. Source code: the add-on is **not minified** (plain JS/CSS/JSON loaded as-is),
   so no source upload is required. If a field insists, point to
   https://github.com/Sknoww/tierfill.
7. **Submit.** Mozilla signs and reviews the new version.

---

## After both are approved

- Listing copy didn't change other than the appended changelog and the
  permission justification.
- Push tag `v1.4.0` before uploading, so the GitHub Release builds and attaches
  both zips.
