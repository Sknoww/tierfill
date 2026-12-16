/*
 * hold-back tests — validating tools/hold-back.json and matching snapshot entries (issue #23).
 * Run: node tools/test-hold-back.mjs
 */
import { parseHoldBack, heldBy, holdLine, loadHoldBack } from './hold-back.mjs';

let pass = 0, fail = 0;
const check = (name, cond) => { if (cond) pass++; else { fail++; console.log(`✖ ${name}`); } };
const throws = (fn, re) => { try { fn(); return false; } catch (e) { return re.test(e.message); } };

const tokens = ['ring', 'amulet', 'bow'];
const ok = { stat: '#% increased Exposure Effect', type: 'ring', reason: 'two ladders mixed', issue: 12 };

// validation
check('a valid list parses', parseHoldBack([ok, { stat: 'X', reason: 'y' }], tokens).length === 2);
check('the checked-in list is valid', Array.isArray(loadHoldBack()));
check('not an array fails', throws(() => parseHoldBack({}, tokens), /array/));
check('a missing reason fails', throws(() => parseHoldBack([{ stat: 'X' }], tokens), /reason/));
check('a missing stat fails', throws(() => parseHoldBack([{ reason: 'y' }], tokens), /stat/));
check('an unknown key fails', throws(() => parseHoldBack([{ ...ok, types: ['ring'] }], tokens), /unknown key "types"/));
check('an unknown type fails', throws(() => parseHoldBack([{ ...ok, type: 'rings' }], tokens), /"rings"/));
check('a non-integer issue fails', throws(() => parseHoldBack([{ ...ok, issue: '#12' }], tokens), /issue/));

// matching
const ring = { display: '#% increased Exposure Effect', types: ['ring'] };
const amulet = { display: '#% increased Exposure Effect', types: ['amulet'] };
check('display + type matches that family', heldBy(ring, [ok]) === ok);
check('display + type leaves other families', heldBy(amulet, [ok]) === null);
check('display alone matches every family', heldBy(amulet, [{ stat: ok.stat, reason: 'r' }]) !== null);
check('matching ignores "+", case and spacing', heldBy({ display: '+# to maximum Life', types: [] }, [{ stat: '#  to Maximum life', reason: 'r' }]) !== null);
check('a different stat does not match', heldBy({ display: '#% increased Spirit', types: ['ring'] }, [ok]) === null);
check('line names type, reason and issue', holdLine(ok) === '#% increased Exposure Effect [ring]: two ladders mixed (#12)');

if (fail) { console.log(`\n✖ ${fail} hold-back test(s) failed (${pass} passed)`); process.exit(1); }
console.log(`✅ all hold-back tests passed (${pass} passed)`);
