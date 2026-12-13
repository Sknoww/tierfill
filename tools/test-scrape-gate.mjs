/*
 * Scrape-gate tests — the fail-fast rules in scrape-poe2db.mjs (issue #1).
 * Run: node tools/test-scrape-gate.mjs
 */
import { pageGate, previousRowCounts, MIN_ROWS, extractRows, stripKeywords } from './scrape-poe2db.mjs';

let pass = 0, fail = 0;
const check = (name, cond) => { if (cond) pass++; else { fail++; console.log(`✖ ${name}`); } };

const prev = previousRowCounts({ _pages: ['Bows→bow (143)', 'Body_Armours_str→body-armour (142)', 'junk line'] });
check('parses previous counts', prev.get('Bows') === 143 && prev.get('Body_Armours_str') === 142 && prev.size === 2);
check('no previous file → empty map', previousRowCounts(null).size === 0);

let g = pageGate([{ slug: 'Bows', rows: 140 }], [], prev);
check('healthy page passes', g.errors.length === 0 && g.warnings.length === 0);

g = pageGate([], ['Talismans: GET … → HTTP 404'], prev);
check('fetch failure is an error', g.errors.length === 1 && /404/.test(g.errors[0]));

g = pageGate([{ slug: 'Bows', rows: 0 }], [], prev);
check('empty page is an error', g.errors.length === 1);

g = pageGate([{ slug: 'Talismans', rows: MIN_ROWS - 1 }], [], prev);
check('new page under MIN_ROWS is an error', g.errors.length === 1);

g = pageGate([{ slug: 'Talismans', rows: 400 }], [], prev);
check('new page with no history passes', g.errors.length === 0);

g = pageGate([{ slug: 'Bows', rows: 60 }], [], prev);
check('row count halved is an error', g.errors.length === 1 && /down from 143/.test(g.errors[0]));

g = pageGate([{ slug: 'Bows', rows: 60 }], [], prev, { allowDrop: true });
check('--allow-drop turns a halved page into a warning', g.errors.length === 0 && g.warnings.length === 1);

g = pageGate([{ slug: 'Bows', rows: 5 }], ['Rings: timeout'], prev, { allowDrop: true });
check('--allow-drop never excuses near-empty or failed pages', g.errors.length === 2);

// row filters (issue #22)
const v = (lo, hi) => `<span class='mod-value'>(${lo}<span class=\"ndash\">—</span>${hi})</span>`;
const page = (...objs) => objs.map((o) => JSON.stringify({ Name: 'n', Level: '10', ModGenerationTypeID: '1', ...o })).join(',');
let report = { parked: [] };
let rows = extractRows(page(
  { str: `Grants ${v(51, 56)}% of Life Recovery to Minions`, spawn_no: ['life_flask', 'default'] },
  { str: `${v(23, 30)}% increased Charges`, spawn_no: ['default'] },
  { str: `${v(41, 45)}% increased Recovery rate`, spawn_no: ['life_flask', 'mana_flask', 'default'] },
), report, new Set(['mana_flask']));
check('off-class row dropped, default and shared rows kept', rows.length === 2 && report.offClass.length === 1 && !rows.some((r) => /minions/.test(r.key)));
report = { parked: [] };
rows = extractRows(page(
  { str: `${v(51, 60)}% increased chance to Shock`, spawn_no: ['no_lightning_spell_mods', 'wand', 'staff', 'default'] },
  { str: `${v(5, 10)}% increased Spell Damage`, spawn_no: ['belt', 'genesis_tree_caster', 'default'] },
), report, new Set(['ring']), new Set(['ring', 'belt', 'wand', 'staff', 'no_lightning_spell_mods']));
check('1.0 wand/staff row on a ring page dropped, mechanic-tag row kept', rows.length === 1 && /spell damage/.test(rows[0].key) && report.offClass.length === 1);
check('no spawnTags → no filter',extractRows(page({ str: `Grants ${v(51, 56)}% of Life Recovery to Minions`, spawn_no: ['life_flask'] }), { parked: [] }).length === 1);
report = { parked: [] };
rows = extractRows(page({ str: `Minions have ${v(4, 8)}% increased maximum Life<br><span class=\"secondary\">minion area of effect +% [3,6]</span>` }), report);
check('untranslated second stat parks a hybrid', rows.length === 0 && report.parked.length === 1);

rows = extractRows(page({ str: `[Impales] ${v(1, 2)} times on Hit with Slam Skills` }), { parked: [] });
check('keyword markup stripped from the stat text', rows.length === 1 && rows[0].key === 'impales # times on hit with slam skills');
check('[Id|Word] keyword keeps the shown word', stripKeywords('[Impale|Impales] on Hit') === 'Impales on Hit');
check('numeric hybrid roll kept', stripKeywords('minion area of effect +% [3,6]') === 'minion area of effect +% [3,6]');

if (fail) { console.log(`\n✖ ${fail} scrape-gate test(s) failed (${pass} passed)`); process.exit(1); }
console.log(`✅ all scrape-gate tests passed (${pass} passed)`);
