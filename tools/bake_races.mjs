// The races (src/trials.js): for each place with a main way, where he sets out, where he must come to, the rooms between by the quickest road that no relic bars, and how long that road is.
//   node tools/bake_races.mjs            writes src/races.js
//   node tools/bake_races.mjs --check    writes nothing: is the table as the rooms are now? 0 faults
import fs from 'node:fs'; import { ROOMS, built, waysOf, areaOf } from './_rooms.mjs'; import { flowOf } from './room_flow.mjs';
const check = process.argv.includes('--check'), all = Object.values(ROOMS).map(built), F = new Map(), flows = (r) => F.get(r.id) || F.set(r.id, flowOf(r).map((q) => (q.no ? { ...q, secs: 3600 + Math.hypot(r.w, r.h) / 8 } : q))).get(r.id);   // (a way no plain leap makes wants a relic: an hour, and about how long it is)
const barred = (r) => (r.gate && r.gate !== 'none') || r.ph || r.secret || r.kind === 'secret';
// from where he stands in a room (come in from `a`) to every way in of every room the wood allows: seconds, a barred room costing an hour, so that it is taken only where there is no other
// a way in that is barred on the inside (a `drawbar`: src/minework.js) is a way home, never the start of a race
const homeward = (r, from) => { r.at(0, 0); return (r.gins || []).some((g) => g.k === 'drawbar' && (r.links || []).some((l) => l.to === from && (g.side > 0 ? l.dir === 'W' : l.dir === 'E') && Math.abs(l.j * 25 + l.f - g.y) < 2)); };
// a way only ever fallen through (`drop` in src/castle.js) is a way down, and nobody goes up it
const fallen = (r, to) => { const L = (r.links || []).filter((l) => l.to === to); return L.length > 0 && L.every((l) => l.drop && l.dir === 'N'); };
function roads(start, from, ok) {
  const D = new Map(), B = new Map(), k = (id, a) => id + '<' + a, Q = [[0, start, from]]; D.set(k(start, from), 0); const done = new Set();
  while (Q.length) { let m = 0; for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[m][0]) m = i; const [d, id, a] = Q.splice(m, 1)[0], K = k(id, a); if (done.has(K)) continue; done.add(K); const r = ROOMS[id];
    const out = a === null ? waysOf(r).map((w) => [w.to, 1]) : flows(r).filter((q) => q.a === a).map((q) => [q.b, q.secs]);
    for (const [to, s] of out) { const t = ROOMS[to]; if (!t || !ok(t) || homeward(t, id) || fallen(r, to)) continue; const n = d + s + (barred(t) ? 3600 : 0), J = k(to, id); if (n < (D.get(J) ?? 1e12)) { D.set(J, n); B.set(J, K); Q.push([n, to, id]); } } }
  return { D, B };
}
const first = roads('woods_0', null, () => true), OUT = {}; let faults = 0;
const places = [...new Set(all.map(areaOf))].filter((a) => !['bellmourn', 'road', 'hall', 'library', 'phobos_gate', 'spire'].includes(a)), arena = (a) => a === 'woods' ? ROOMS.woods_end : a === 'gardens' ? null : all.find((r) => areaOf(r) === a && r.kind === 'boss');
for (const a of places) {
  // (and a place with no lord is not begun at a door that leads to nothing more of it)
  let in0 = null; if (a === 'woods') in0 = [0, 'woods_0', 'bellmourn_gate']; else for (const [k, d] of first.D) { const [id, from] = k.split('<'); if (from === 'null' || areaOf(ROOMS[id]) !== a || areaOf(ROOMS[from]) === a) continue; if (!arena(a) && new Set([...roads(id, from, (r) => areaOf(r) === a).D.keys()].map((q) => q.split('<')[0])).size < 4) continue; if (!in0 || d < in0[0]) in0 = [d, id, from]; }
  // a place whose first door is a step from its lord's is raced from the door farthest off that no relic bars more
  if (arena(a) && a !== 'woods') { const len = ([, i, f]) => { const q = [...roads(i, f, (r) => areaOf(r) === a).D].filter(([k]) => k.startsWith(arena(a).id + '<')).sort((p, z) => p[1] - z[1])[0]; return q ? q[1] : 1e9; }, L0 = len(in0); if (L0 % 3600 < 12) for (const r of all) if (areaOf(r) === a) for (const w of waysOf(r)) if (ROOMS[w.to] && areaOf(ROOMS[w.to]) !== a) { const l = len([0, r.id, w.to]); if (Math.floor(l / 3600) <= Math.floor(L0 / 3600) && l % 3600 > len(in0) % 3600) in0 = [0, r.id, w.to]; } }
  if (!in0) { faults++; console.log(a, 'no way in'); continue; }
  const [, id, from] = in0, w = waysOf(ROOMS[id]).find((q) => q.to === from), { D, B } = roads(id, from, (r) => areaOf(r) === a); let goal = arena(a);
  const ends = goal ? [...D].filter(([k]) => k.startsWith(goal.id + '<')) : (() => { const m = new Map(); for (const [k, d] of D) { const i = k.split('<')[0]; if (d < 3600 && d < (m.get(i) || ['', 1e9])[1]) m.set(i, [k, d]); } return [[...m.values()].sort((p, q) => q[1] - p[1])[0]]; })(); if (!ends.length) { faults++; console.log(a, 'no road to', goal && goal.id); continue; }
  // (a place with no lord: to the room farthest from the door)
  const [K, d] = ends.sort((p, q) => p[1] - q[1])[0], via = []; for (let k = K; k; k = B.get(k)) via.unshift(k.split('<')[0]); const secs = d % 3600, bars = Math.floor(d / 3600);
  OUT[a] = { x: w.x, y: w.y, face: w.dir || 1, secs: Math.round(secs * 10) / 10, via }; console.log(a.padEnd(13), `${id} > ${via[via.length - 1]}`.padEnd(38), String(via.length).padStart(3), 'rooms', secs.toFixed(1).padStart(6), 's', bars ? `${bars} hour(s): ${via.filter((v) => barred(ROOMS[v])).map((v) => v + ':' + (ROOMS[v].gate || ROOMS[v].ph || ROOMS[v].kind)).join(' ')}` : '');
}
const text = '// Made by tools/bake_races.mjs, never edited by hand: the race of each place (src/trials.js). x, y: the tile he sets out from in the first room of `via`, face: the way he looks; secs: the road\'s own length, run without a stop; via: the rooms on it, the last the one to come to.\nexport const RACES = {\n' + Object.entries(OUT).map(([k, v]) => `  ${k}: ${JSON.stringify(v)},`).join('\n') + '\n};\n';
if (check) { if (fs.readFileSync('src/races.js', 'utf8') !== text) { faults++; console.log('src/races.js is not as the rooms are now: run node tools/bake_races.mjs'); } } else fs.writeFileSync('src/races.js', text);
console.log(`${Object.keys(OUT).length} races; ${faults} fault(s)`); process.exit(faults ? 1 : 0);
