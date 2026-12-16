/*
 * hold-back — loads tools/hold-back.json, the stats a release deliberately leaves out of
 * the snapshot (a source error found on patch day with no time to fix it). build-data drops
 * their ladders; check-data lists them and doesn't count their absence as a gate failure.
 *
 * Each entry: { "stat": "<display text, as in the snapshot and patch-diff.md>",
 *               "type": "<item-classes token>"  (optional: only the family with that type),
 *               "reason": "<why>", "issue": <n> (optional) }
 * Without "type", every family of the stat is held back. Edit the JSON, not this file.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { CLASSES } from './item-classes.mjs';

const here = dirname(fileURLToPath(import.meta.url));
export const HOLD_BACK_PATH = join(here, 'hold-back.json');

// Same join key as build-data.mjs, so a line copied from patch-diff.md matches either way.
const normJoin = (t) => (t || '').toLowerCase().replace(/\+/g, '').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();

const KEYS = new Set(['stat', 'type', 'reason', 'issue']);

// Validate a parsed hold-back list. Throws on a malformed entry rather than silently
// shipping a stat someone meant to hold back.
export function parseHoldBack(list, tokens = CLASSES.map((c) => c.token)) {
  if (!Array.isArray(list)) throw new Error('tools/hold-back.json must be a JSON array');
  const known = new Set(tokens);
  return list.map((h, i) => {
    const at = `tools/hold-back.json entry ${i + 1}`;
    if (!h || typeof h !== 'object') throw new Error(`${at} is not an object`);
    for (const k of Object.keys(h)) if (!KEYS.has(k)) throw new Error(`${at} has unknown key "${k}" (allowed: ${[...KEYS].join(', ')})`);
    if (typeof h.stat !== 'string' || !h.stat.trim()) throw new Error(`${at} needs a "stat" (the display text)`);
    if (typeof h.reason !== 'string' || !h.reason.trim()) throw new Error(`${at} ("${h.stat}") needs a "reason"`);
    if (h.type != null && !known.has(h.type)) throw new Error(`${at} ("${h.stat}") has type "${h.type}", which is not a token in tools/item-classes.json`);
    if (h.issue != null && !Number.isInteger(h.issue)) throw new Error(`${at} ("${h.stat}") has a non-integer "issue"`);
    return h;
  });
}

export function loadHoldBack(path = HOLD_BACK_PATH) {
  let raw;
  try {
    raw = readFileSync(path, 'utf8');
  } catch {
    return [];
  }
  return parseHoldBack(JSON.parse(raw));
}

// The hold-back entry that covers a snapshot entry, or null.
export function heldBy(entry, holdBack) {
  const d = normJoin(entry.display);
  return holdBack.find((h) => normJoin(h.stat) === d && (!h.type || (entry.types || []).includes(h.type))) || null;
}

export const holdLabel = (h) => `${h.stat} [${h.type || 'all types'}]`;
export const holdLine = (h) => `${holdLabel(h)}: ${h.reason}${h.issue ? ` (#${h.issue})` : ''}`;
