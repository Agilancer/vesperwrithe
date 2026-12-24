// The scenarios over the whole castle (src/scenario.js, src/scengames.js, src/scenbook.js; r.scen):  node tools/check_scen.mjs
// Lists every room's scenario by area and reports what breaks the rules in docs/LEVEL_DESIGN.md:
//   two sealed rooms side by side (a doorway or hatch between two rooms that both lock him in); fewer than two or more than
//   four in an area; one kind twice running as he meets them (rooms in the order they lie from the area's first way in);
//   a scenario in a room where one of the castle's scenes stands (src/scenes/), or where he is meant to rest;
//   a kind nobody knows, one without what it needs (NEEDS), a foe or a picture that is not there;
//   a room too small or too broken a floor for its game (FLAT: the unbroken floor it asks for, in tiles);
//   a way in that does not come out on that floor, in a room that has no zone to wait for him in (d.zone);
//   a stair let into the floor of the butts (to duck on it is to go down it);
//   a light, a wheel, a sand glass, a stone, a nest or a bell he cannot get to from every way in.
// --plan prints which rooms are free to take one, too. Exits 1 on a fault.
import './_headless.mjs';   // (the kinds draw and sound: a page to load them in)
import { existsSync } from 'node:fs';
import { ROOMS, T, TILE, KINDS, ZOMBIES, CW, CH, AREAS } from './_rooms.mjs';
import { flightAt } from '../src/rooms.js';
import { GAMES } from '../src/scengames.js';
import { SCENBOOK } from '../src/scenbook.js';
import { SCENES } from '../src/scenes/index.js';
import '../src/phobos.js';

const MAX = 4, MIN = 2, OWN = new Set(['woods']);   // (the Gallowswood lays its own, src/woods.js: one, at its end)
const OLD = ['ambush', 'vigil', 'snuff', 'hunt', 'kindle', 'toll', 'ward', 'nests', 'sigils', 'flight'];
const NEEDS = { ambush: ['waves'], vigil: ['pool', 'points', 'time'], snuff: ['pool', 'points'], hunt: ['mark', 'spots'], toll: ['bells', 'time'], ward: ['keep', 'waves'], nests: ['nests', 'pool'], sigils: ['mark', 'stones'], flight: ['goals', 'time'],
  duel: ['kinds'], procession: ['bearers', 'pool'], souls: ['pool'], tide: ['wheel', 'zone'], lost: ['pool'], thief: ['kinds'], dance: ['pool'], breath: ['kind', 'pool'], volley: ['archer'] };
const FLAT = { duel: 20, procession: 44, keystone: 44, lost: 40, wager: 18, thief: 34, volley: 36, shadow: 24, dance: 24, breath: 24, souls: 24 };   // (a stair or a step breaks none of them but the wager's and the butts')
const LEVEL = new Set(['wager', 'volley']), ROOM = new Set(['shadow', 'dance', 'breath', 'souls']);   // (ROOM: laid about the whole room, whatever floor he comes in on)

const faults = [], fault = (id, s) => faults.push(`${id}: ${s}`), ids = Object.keys(ROOMS);
for (const id of ids) { try { ROOMS[id].at(0, 0); } catch (e) { /* a room that will not build is check_castle's to report */ } }   // a room is given r.scen as it is built
const scen = (id) => (ROOMS[id] && ROOMS[id].scen) || null;
const nbs = (r) => { const s = new Set(); for (const d of r.doors || []) if (d.to) s.add(d.to); for (const l of r.links || []) if (l.to) s.add(l.to); return [...s]; };

// ---- where he can get to in a room by walking, dropping and jumping four tiles up or six across, whichever way he came in
const floorT = (t) => t === T.SOLID || t === T.PLAT || t === T.UP || t === T.DOWN, open = (t) => t !== T.SOLID, ramp = (t) => t === T.UP || t === T.DOWN;
function reachOf(r, up) {
  const W = r.w, H = r.h, at = (x, y) => (y >= H ? T.AIR : r.at(x, y)), stand = (x, y) => x >= 0 && x < W && y >= 1 && y <= H - 1 && floorT(at(x, y)) && open(at(x, y - 1)) && open(at(x, y - 2)) && open(at(x, y - 3));
  const free = (x0, x1, y0, y1) => { for (let y = Math.max(0, y0); y <= y1; y++) for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) if (!open(at(x, y))) return false; return true; }, drop = (x, y) => { for (let q = Math.max(1, y); q < H; q++) if (stand(x, q)) return q; return -1; };
  const climbs = (x, y, d) => { const t = at(x, y); return (t === T.UP ? 1 : t === T.DOWN ? -1 : 0) === d && flightAt(r, x, y) === 'bridge'; };
  const from = (sx, sy) => {
    const seen = new Set([sx + ',' + sy]), q = [[sx, sy]], push = (a, b) => { const k = a + ',' + b; if (b >= 0 && !seen.has(k)) { seen.add(k); q.push([a, b]); } };
    while (q.length) {
      const [x, y] = q.pop();
      for (const d of [-1, 1]) { const n = x + d; if (n < 0 || n >= W) continue; if (climbs(n, y - 1, d)) { if (stand(n, y - 1)) push(n, y - 1); continue; }
        if (stand(n, y)) push(n, y); else if (stand(n, y - 1) && (ramp(at(n, y - 1)) || ramp(at(x, y)))) push(n, y - 1); else if (free(n, n, y - 3, y - 1)) { const f = drop(n, y + (at(n, y) === T.PLAT ? 1 : 0)); if (f >= 0) push(n, f); } }
      if (at(x, y) === T.PLAT) { const f = drop(x, y + 1); if (f >= 0) push(x, f); }
      for (let b = y - up; b <= y + 6; b++) for (let a = x - 6; a <= x + 6; a++) if ((a !== x || b !== y) && stand(a, b)) { if (b < y) { if (free(x, x, b - 3, y - 1) && free(x, a, b - 3, b - 1)) push(a, b); } else if (free(x, a, y - 3, y - 1) && free(a, a, y - 3, b - 1)) push(a, b); }
    }
    return seen;
  };
  let S = null; for (const l of r.links || []) { const f = l.j * CH + l.f, hx = l.i * CW + l.hx + 2, w = l.dir === 'W' ? [1, f] : l.dir === 'E' ? [W - 2, f] : l.dir === 'N' ? [hx, drop(hx, 2)] : [hx - 4, drop(hx - 4, (l.j + 1) * CH - 8)]; if (w[1] < 0) continue; const s = from(...w); S = S ? new Set([...S].filter((k) => s.has(k))) : s; }
  return S || new Set();
}
const waysOf = (r) => (r.links || []).map((l) => { const f = l.j * CH + l.f; return l.dir === 'W' ? [1, f, l.to] : l.dir === 'E' ? [r.w - 2, f, l.to] : null; }).filter(Boolean);
// how much of that floor lies about the place (x, y)
function about(S, x, y, level, over = () => true) { let n = 1; for (const d of [-1, 1]) { let a = x, b = y; for (;;) { if (S.has(a + d + ',' + b)) a += d; else if (!level && S.has(a + d + ',' + (b - 1)) && over(a + d, b - 1)) { a += d; b--; } else if (!level && S.has(a + d + ',' + (b + 1))) { a += d; b++; } else break; n++; } } return n; }
// the longest floor he can cross without a leap: level (every tile on one row), or with stairs and single steps in it
function longest(S, level) { let best = 0; const has = (x, y) => S.has(x + ',' + y); for (const k of S) { let [x, y] = k.split(',').map(Number); if (has(x - 1, y) || (!level && (has(x - 1, y - 1) || has(x - 1, y + 1)))) continue; let n = 1; for (;;) { if (has(x + 1, y)) x++; else if (!level && has(x + 1, y - 1)) { x++; y--; } else if (!level && has(x + 1, y + 1)) { x++; y++; } else break; n++; } best = Math.max(best, n); } return best; }

// ---- each scenario by itself
const stage = new Set(SCENES.map((s) => s.room)), by = {}, pairs = new Set(), REST = new Set(['save', 'warp', 'boss']);
for (const id in SCENBOOK) if (!ROOMS[id]) fault(id, 'in the book, but there is no such room');
const named = (q, out = []) => { if (!q || typeof q !== 'object') return out; if (typeof q.kind === 'string') out.push(q.kind); for (const k of ['pool', 'kinds', 'bearers']) for (const v of Array.isArray(q[k]) ? q[k] : []) if (typeof v === 'string') out.push(v); for (const v of Object.values(q)) if (typeof v === 'object') named(v, out); return out; };
for (const id of ids) {
  const r = ROOMS[id], d = scen(id); if (!d) continue; (by[r.area] = by[r.area] || []).push({ id, type: d.type });
  for (const n of nbs(r)) if (scen(n)) pairs.add([id, n].sort().join(' and '));
  if (!OLD.includes(d.type) && !GAMES[d.type]) { fault(id, `no such kind as ${d.type}`); continue; }
  for (const k of NEEDS[d.type] || []) if (!d[k] || (Array.isArray(d[k]) && !d[k].length)) fault(id, `${d.type} needs ${k}`);
  for (const k of new Set([...named(d), ...(d.archer ? [d.archer] : []), ...(d.dealer ? [d.dealer] : [])])) if (!KINDS[k] && !ZOMBIES[k]) fault(id, `no such foe as ${k}`);
  for (const k of ['ref', 'bier', 'lamp', 'broke']) if (d[k] && /:/.test(d[k]) && !existsSync(new URL('../assets/' + d[k].replace(':', '/') + '.png', import.meta.url))) fault(id, `no such picture as ${d[k]}`);
  if (stage.has(id)) fault(id, 'one of the castle\'s scenes stands here'); if (REST.has(r.kind) || (r.ents || []).some((e) => e.type === 'save')) fault(id, 'a room for resting, or a lord\'s');
  if (!(r.links || []).length) continue; const S = reachOf(r, r.area === 'barbican' || r.area === 'chainmarket' ? 4 : 5), near = ([x, y], up = 6) => { const a = Math.floor(x / TILE), b = Math.round(y / TILE); for (let j = -1; j <= up; j++) for (let i = -2; i <= 2; i++) if (S.has(a + i + ',' + (b + j))) return true; return false; };
  if (FLAT[d.type]) { const z = d.zone, L = z ? new Set([...S].filter((k) => { const [x, y] = k.split(',').map(Number); return x >= z[0] && x <= z[2] && y >= z[1] && y <= z[3] + 1; })) : S, n = longest(L, LEVEL.has(d.type)); if (n < FLAT[d.type]) fault(id, `${d.type} wants ${FLAT[d.type]} tiles of ${LEVEL.has(d.type) ? 'level ' : ''}floor, and has ${n}`);
    if (!z && !ROOM.has(d.type)) for (const [x, y, to] of waysOf(r)) { const m = about(S, x, y, false, (a, b) => flightAt(r, a, b) !== 'ledge'); if (m < FLAT[d.type]) fault(id, `he comes in from ${to} onto ${m} tiles of floor, and ${d.type} wants ${FLAT[d.type]}: give it a zone`); } }
  if (d.type === 'volley') { const rows = {}; for (const k of S) { const [x, y] = k.split(',').map(Number); if (!d.zone || (y >= d.zone[1] && y <= d.zone[3] + 1)) (rows[y] = rows[y] || []).push(x); } for (const y in rows) if (rows[y].length >= FLAT.volley && rows[y].some((x) => { const t = r.at(x, +y); return (t === T.UP || t === T.DOWN) && S.has(x - 1 + ',' + y) && S.has(x + 1 + ',' + y) && (S.has(x - 1 + ',' + (+y + 1)) || S.has(x + 1 + ',' + (+y + 1))); })) fault(id, `a stair goes down out of the butts (row ${y})`); }
  if (GAMES[d.type] || d.sands) for (const k of ['lights', 'sands', 'wheel']) for (const q of k === 'wheel' ? (d.wheel ? [d.wheel] : []) : d[k] || []) if (!near(q)) fault(id, `he cannot get to ${k} ${Math.floor(q[0] / TILE)}, ${q[1] / TILE}`);
}

// ---- and all of them together: how many to an area, and in what order he meets them
const areaIds = [...new Set([...AREAS.map((a) => a.id), ...Object.keys(by)])];
for (const a of areaIds) {
  const L = Object.values(ROOMS).filter((r) => r.area === a), mine = by[a] || []; if (!L.length || !L.some((r) => r.cw)) continue;
  const first = L.find((r) => nbs(r).some((t) => ROOMS[t] && ROOMS[t].area !== a)) || L[0], seen = new Set([first.id]), q = [first.id], order = []; while (q.length) { const id = q.shift(); order.push(id); for (const t of nbs(ROOMS[id])) if (ROOMS[t] && ROOMS[t].area === a && !seen.has(t)) { seen.add(t); q.push(t); } }
  const met = order.filter(scen).map((id) => ({ id, type: scen(id).type })); console.log(`${a}: ${mine.length}  ${met.map((m) => m.id + ' ' + m.type).join(', ')}`);
  if (mine.length > MAX) fault(a, `${mine.length} scenarios (at most ${MAX})`); if (mine.length < MIN && L.length > 6 && !OWN.has(a)) fault(a, `${mine.length} scenarios (at least ${MIN})`);
  for (let i = 1; i < met.length; i++) if (met[i].type === met[i - 1].type) fault(a, `${met[i].type} twice running (${met[i - 1].id}, ${met[i].id})`);
  if (process.argv.includes('--plan')) console.log('   free: ' + order.filter((id) => !scen(id) && !stage.has(id) && ROOMS[id].cw * ROOMS[id].ch > 1 && !REST.has(ROOMS[id].kind) && !nbs(ROOMS[id]).some(scen)).map((id) => `${id} ${ROOMS[id].cw}x${ROOMS[id].ch}`).join(', '));
}
for (const p of pairs) fault(p, 'sealed rooms side by side');
const n = {}; for (const L of Object.values(by)) for (const q of L) n[q.type] = (n[q.type] || 0) + 1;
console.log(`${Object.values(by).reduce((t, L) => t + L.length, 0)} scenarios in ${Object.keys(by).length} areas: ` + [...OLD, ...Object.keys(GAMES)].map((k) => `${k} ${n[k] || 0}`).join(', '));
for (const k of Object.keys(GAMES)) if (!n[k]) fault(k, 'no room holds it');
for (const f of faults) console.log('FAULT ' + f);
console.log(`${faults.length} faults`);
process.exit(faults.length ? 1 : 0);
