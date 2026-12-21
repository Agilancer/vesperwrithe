// Holds the harness (src/kit.js, src/coat.js) to its promises:   node tools/check_kit.mjs     must report 0 faults
//   - the first forging is as it was to the letter: ids, names, tiers, parts, gifts and words (the words of a liveried
//     piece aside: a set's coat, scarf and boots say their livery), so no save loses a thing and no name moves;
//   - no two pieces share a name, and no two share their words;
//   - a slot of the second forging runs tiers 0 to 17 with relics among its pieces, and once it is forged every set has
//     a piece of that slot that is not a relic early (tiers 0-5), in the middle (6-11) and late (12-17);
//   - every coat and every pair of boots has a look that dresses him without a fault at every phase, in master ramps;
//   - every scarf's look names dyes (or master ramps), a pattern and a cloth the game knows.
// `node tools/check_kit.mjs --hash` prints the first forging's hash (for the day the first forging is meant to change).
import crypto from 'node:crypto';
import { load } from './outfit/_lib.mjs';

const FIRST = { helm: 60, armour: 60, scarf: 70, boots: 55, ring: 60, amulet: 50 }, HASH = '741e3e522858154d';
const R = await load(), { KIT, SETS, LIVERY, LIVERIED, DYES, PATTERNS, TEXTURES } = R.kit, { ALL_ARMOUR, ALL_BOOTS, SCARVES } = R.gear, faults = [];
const bad = (m) => faults.push(m), nOf = (id) => +id.match(/\d+$/)[0], isFirst = (id) => nOf(id) <= FIRST[KIT[id].slot];
// ---- the first forging
const first = Object.entries(KIT).filter(([id]) => isFirst(id)).map(([id, p]) => { const q = { ...p }; if (p.set && LIVERIED.includes(p.slot)) delete q.text; return [id, q]; });
const hash = crypto.createHash('sha256').update(JSON.stringify(first)).digest('hex').slice(0, 16);
if (process.argv.includes('--hash')) { console.log(hash); process.exit(0); }
if (first.length !== Object.values(FIRST).reduce((a, b) => a + b, 0)) bad(`the first forging has ${first.length} pieces`);
if (hash !== HASH) bad(`the first forging has changed (its hash is ${hash}, it was ${HASH}): a piece made before has a new name, part, gift or line`);
// ---- names and words
const names = new Map(), words = new Map();
for (const [id, p] of Object.entries(KIT)) {
  if (names.has(p.name)) bad(`${id} and ${names.get(p.name)} are both ${p.name}`); names.set(p.name, id);
  if (!p.text) bad(`${id} has no words`); else { if (words.has(p.text)) bad(`${id} and ${words.get(p.text)} say the same: ${p.text}`); words.set(p.text, id); if (p.text.length > 118) bad(`${id}'s words are ${p.text.length} long (118 at most)`); }
  if (p.name.length > 24) bad(`${id}'s name is ${p.name.length} long (24 at most)`);
  if (p.set && !SETS[p.set]) bad(`${id} is of no set: ${p.set}`);
}
// ---- the second forging, slot by slot
const BAND = (t) => (t < 6 ? 0 : t < 12 ? 1 : 2), BANDS = ['early', 'in the middle', 'late'];
for (const slot of Object.keys(FIRST)) {
  const two = Object.entries(KIT).filter(([id, p]) => p.slot === slot && !isFirst(id)); if (!two.length) continue;
  for (let t = 0; t <= 17; t++) if (!two.some(([, p]) => p.tier === t)) bad(`the second forging has no ${slot} of tier ${t}`);
  if (!two.some(([, p]) => p.rare)) bad(`the second forging has no relic ${slot}`);
  if (LIVERIED.includes(slot)) for (const set of Object.keys(SETS)) for (let b = 0; b < 3; b++) if (!Object.values(KIT).some((p) => p.slot === slot && p.set === set && !p.rare && BAND(p.tier) === b)) bad(`the set ${set} has no ${slot} ${BANDS[b]}`);
  console.log(`  second forging: ${String(two.length).padStart(3)} ${slot}, ${two.filter(([, p]) => p.rare).length} relics, ${two.filter(([, p]) => p.set).length} of a set`);
}
for (const [set, L] of Object.entries(LIVERY)) { if (!SETS[set]) bad(`a livery for no set: ${set}`); for (const k of ['cloth', 'second', 'metal', 'hide']) try { R.coat.rampOf(L[k]); } catch { bad(`the ${set} livery's ${k} is no master ramp: ${L[k]}`); } }
// ---- every look dresses him
const FRAMES = ['idle_0', 'run_3', 'fall_1'], TICKS = [0, 7, 40, 93];
const wear = (what, id, look) => { if (!look) { bad(`${what} ${id} has no look`); return; } for (const name of FRAMES) for (const tick of TICKS) { try { R.frame(name, what === 'coat' ? { CL: look, tick } : { BL: look, tick }); } catch (e) { bad(`${what} ${id} cannot be worn (${name}, tick ${tick}): ${e.message}`); return; } } };
for (const id of Object.keys(ALL_ARMOUR)) wear('coat', id, R.coat.coatLookOf(id));
for (const id of Object.keys(ALL_BOOTS)) { const L = R.coat.bootLookOf(id); if (L || KIT[id]) wear('boots', id, L); }
const isRamp = (k) => { try { R.coat.rampOf(k); return true; } catch { return false; } };
for (const [id, s] of Object.entries(SCARVES)) { const q = s.look; if (!q) { bad(`scarf ${id} has no look`); continue; }
  for (const k of ['dye', 'alt']) if (!DYES[q[k]] && !(typeof q[k] === 'string' && q[k].includes('.') && isRamp(q[k]))) bad(`scarf ${id}: ${k} ${q[k]} is no dye`);
  if (!PATTERNS.includes(q.pattern)) bad(`scarf ${id}: no such pattern ${q.pattern}`); if (!TEXTURES.includes(q.texture)) bad(`scarf ${id}: no such cloth ${q.texture}`); }
console.log(`kit: ${Object.keys(KIT).length} made pieces, ${Object.keys(ALL_ARMOUR).length} coats, ${Object.keys(ALL_BOOTS).length} pairs of boots, ${Object.keys(SCARVES).length} scarves`);
for (const f of faults.slice(0, 40)) console.log('  FAULT', f); if (faults.length > 40) console.log(`  ... and ${faults.length - 40} more`);
console.log(`${faults.length} faults`); process.exit(faults.length ? 1 : 0);
