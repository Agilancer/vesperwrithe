// The scenarios over the whole castle (src/scenario.js, r.scen):  node tools/check_scen.mjs
// Lists every room's scenario by area and reports what breaks the rules in docs/LEVEL_DESIGN.md: two sealed rooms side
// by side (a doorway or hatch between two rooms that both lock him in), more than four in an area, or any in an area that
// keeps none. The pairs below were there before the rule and wait for their areas' rebuilds; any other pair fails.
// Exits 1 on a fault.
import { ROOMS } from '../src/rooms.js';
import '../src/castle.js';   // (the castle's rooms)
import '../src/phobos.js';   // (and the city's)

const KNOWN = ['stacks_21|stacks_22', 'lab_2g|lab_2m', 'chainmarket_8|chainmarket_9', 'rookeries_4|rookeries_6', 'boneyards_8|boneyards_9'];
const NONE = ['magesrise', 'dukesrow', 'aqueduct', 'approach'], MAX = 4;

const ids = Object.keys(ROOMS);
for (const id of ids) { try { ROOMS[id].at(0, 0); } catch (e) { /* a room that will not build is check_castle's to report */ } }   // a hand-built room sets r.scen as it builds
const scen = (id) => (ROOMS[id] && ROOMS[id].scen) || null;
const nbs = (r) => { const s = new Set(); for (const d of r.doors || []) if (d.to) s.add(d.to); for (const l of r.links || []) if (l.to) s.add(l.to); return [...s]; };

const by = {}, pairs = new Set(), faults = [];
for (const id of ids) {
  const r = ROOMS[id], d = scen(id); if (!d) continue;
  (by[r.area] = by[r.area] || []).push(id + ' ' + d.type);
  for (const n of nbs(r)) if (scen(n)) pairs.add([id, n].sort().join('|'));
}
for (const a of Object.keys(by).sort()) {
  console.log(`${a}: ${by[a].length}  ${by[a].join(', ')}`);
  if (by[a].length > MAX) faults.push(`${a} has ${by[a].length} scenarios (at most ${MAX})`);
  if (NONE.includes(a)) faults.push(`${a} keeps no scenarios, but has ${by[a].join(', ')}`);
}
const known = [...pairs].filter((p) => KNOWN.includes(p)), fresh = [...pairs].filter((p) => !KNOWN.includes(p));
for (const p of fresh) faults.push(`sealed rooms side by side: ${p.replace('|', ' and ')}`);
const gone = KNOWN.filter((p) => !pairs.has(p));
console.log(`${Object.values(by).reduce((n, l) => n + l.length, 0)} scenarios in ${Object.keys(by).length} areas; sealed pairs side by side: ${known.length} known (${known.join(', ') || 'none'})${gone.length ? `, ${gone.length} known pair(s) now apart (take them off KNOWN): ${gone.join(', ')}` : ''}`);
for (const f of faults) console.log('FAULT ' + f);
console.log(`${faults.length} faults`);
process.exit(faults.length ? 1 : 0);
