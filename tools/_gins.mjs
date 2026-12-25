// A room's gins against its walls (src/gindefs.js says where each stands at a tick): ginFaults(r) lists what is wrong with them; ABC and reachOf are for
// tools/room_map.mjs. The rules are docs/GAMEPLAY_BIBLE.md, section 5.
import { T, waysOf, standIn, areaOf, foesOf, wayOf } from './_rooms.mjs';
import { RESTS } from './_laws.mjs';
import { ginsOf, mastOf, place, rides, vaultOver } from '../src/gindefs.js';
const { floor, ceil, abs, min, max, round } = Math, P = 16;
export const ABC = (g) => ({ slab: [g.x, g.y], pane: [g.x, g.y], belt: [g.x0, g.y], spikes: [g.x0, g.y - 1], stakes: [g.x0, g.y - 1], press: [g.x + g.w / 2, g.y0 - 1], gust: [g.x0, g.y0], draught: [g.x + 1, g.y1 - 1], jet: [g.x, g.dir === 'up' ? g.y - 1 : g.y] }[g.k] || [g.x, g.y]);
// every tile its decks, its weight or its blow pass over in a round
export function reachOf(g) {
  const out = new Map(), add = (x0, y0, x1, y1) => { for (let y = floor(y0 / P); y <= floor((y1 - 0.01) / P); y++) for (let x = floor(x0 / P); x <= floor((x1 - 0.01) / P); x++) out.set(x + ',' + y, [x, y]); }, t0 = g.t;
  if (rides(g.k)) {
    if (g.k === 'lift' && g.wait) for (let i = 0; i <= 40; i++) { g.go = (g.trav * i) / 40; place(g); for (const d of g.decks) add(d.x0, d.y, d.x1, d.y + 4); }
    else if (g.k === 'bed') for (let i = -12; i <= 12; i++) { g.s = ((i < 0 ? g.lo : g.hi) * i) / 12; place(g); for (const d of g.decks) add(d.x0, d.y, d.x1, d.y + 4); }
    else if (g.k === 'scale') for (let i = -12; i <= 12; i++) { g.s = (g.drop * P * i) / 12; place(g); for (const d of g.decks) add(d.x0, d.y, d.x1, d.y + 4); }
    else for (let i = 0; i < 160; i++) { g.t = round(((g.T || 1) * i) / 160); place(g); for (const d of g.decks) add(d.x0, d.y, d.x1, d.y + 4); }
    g.t = t0; g.go = 0; g.s = 0; place(g);
  } else if (g.k === 'bob') { for (let i = 0; i < 160; i++) { g.t = round((g.T * i) / 160); place(g); add(g.bx - g.r, g.by - g.r + 6, g.bx + g.r, g.by + g.r + 4); } g.t = t0; place(g); }
  else if (g.k === 'jet') { const x = g.x * P + 8, y = g.y * P, n = g.len * P; add(...(g.dir === 'up' ? [x - 7, y - n, x + 7, y] : g.dir === 'down' ? [x - 7, y, x + 7, y + n] : g.dir === 'right' ? [x, y - 7, x + n, y + 7] : [x - n, y - 7, x, y + 7])); }
  else if (g.k === 'press') add(g.x * P, g.y0 * P - 40, (g.x + g.w) * P, g.y1 * P);
  else if (g.k === 'stakes' || g.k === 'spikes') add(g.x0 * P, g.y * P - 14, (g.x1 + 1) * P, g.y * P);
  else if (g.k === 'draught') add(g.x * P, g.y0 * P, (g.x + g.w) * P, g.y1 * P);
  else if (g.k === 'drop') add((g.x - g.w / 2) * P, g.y * P - 20, (g.x + g.w / 2) * P, g.fl * P);
  else if (g.k === 'bell') add(g.x * P - g.r, g.pin - 14, g.x * P + g.r, g.pin + g.h + 8);
  else if (g.k === 'gust') for (let x = g.x0; x < g.x1; x += 4) for (let y = g.y0; y < g.y1; y += 3) out.set(x + ',' + y, [x, y]);
  return [...out.values()];
}
const AIRY = new Set(['woods', 'phobos_gate', 'barbican', 'chainmarket', 'cinder', 'rookeries', 'barracks', 'boneyards', 'wharf', 'tanners', 'magesrise', 'dukesrow', 'approach', 'gardens', 'road', 'ramparts', 'observatory']);
const KNOWN = new Set(['lift', 'swing', 'wheel', 'scale', 'slab', 'pane', 'bounce', 'bed', 'bob', 'jet', 'spikes', 'stakes', 'press', 'darts', 'roll', 'belt', 'draught', 'gust', 'drop', 'bell']);
// a derrick: its foot on something he could stand on, its jib and its struts clear of the stone and five rows or more over every floor under them
function mastFaults(r, g) {
  if (!['lift', 'swing', 'bob'].includes(g.k)) return ['has a mast, and only a lift, a swing or a bob hangs from one'];
  const out = [], q = mastOf(g), at = (x, y) => r.at(x, y), S = (x, y) => at(x, y) === T.SOLID, FL = (x, y) => [T.SOLID, T.PLAT].includes(at(x, y)), c = (v) => floor(v / P), row = g.mast[1], jib = c(q.u - 1), a = min(q.nose, q.back), b = max(q.nose, q.back), box = (x0, y0, x1, y1) => { for (let y = c(y0); y <= c(y1 - 1); y++) for (let x = c(x0); x <= c(x1 - 1); x++) if (S(x, y)) return `${x},${y}`; return null; };
  if (g.k === 'lift' && g.top === undefined) out.push('has a mast and no top: the row its jib is on'); if (g.beam || g.rail || g.raft) out.push('has a mast and a beam, a rail or a raft too: one or the other');
  for (const x of [c(q.X - 16), c(q.X + 15)]) if (!FL(x, row) || S(x, row - 1)) { out.push(`its mast stands on nothing at ${x},${row}`); break; } const L = abs(q.mid - q.X) / P; if (L > 14) out.push(`its jib is ${round(L * 10) / 10} tiles long: 14 at most`); if (L < 3) out.push('its mast stands in its own way: 3 tiles from its middle at least'); if (q.foot - q.u < 5 * P) out.push('its mast is under 5 tiles high');
  const hit = box(a, q.u - 14, b, q.u) || box(q.X - 8, q.u - 44, q.X + 8, q.foot) || box(min(q.back, q.X), q.u - 40, max(q.back, q.X), q.u); if (hit) out.push(`its derrick goes into the stone at ${hit}`); for (let k = 0; k < q.n; k++) { const x = c(q.X + q.s * (k * P + 8)), y = jib + q.n - k; if (S(x, y)) { out.push(`its strut goes into the stone at ${x},${y}`); break; } }
  for (let x = c(a); x <= c(b - 1); x++) { let y = jib + 1; while (y < r.h && at(x, y) === T.AIR) y++; if (y < r.h && y * P - q.u < 5 * P) { out.push(`its jib is ${round((y * P - q.u) / P)} rows over the walk at ${x},${y}: 5 at least`); break; } }
  return out;
}
export function ginFaults(r) {
  const out = []; if (!r.gins || !r.gins.length) return out; const at = (x, y) => r.at(x, y), S = (x, y) => at(x, y) === T.SOLID, FL = (x, y) => [T.SOLID, T.PLAT].includes(at(x, y)), stand = standIn(r), ways = waysOf(r);
  const bad = r.gins.filter((g) => !KNOWN.has(g.k)); if (bad.length) return bad.map((g) => `no such gin: ${g.k}`);
  if (r.kind === 'boss' || (r.ents || []).some((e) => e.type === 'boss')) out.push('gins in a lord\'s room'); if (r.scen && !r.scen.gins) out.push('gins in a sealed room (its scenario may say so: gins: 1)');
  // real floor by a deck's end: within `gap` columns of its side, no more than `rise` rows off
  const footing = (d, gap = 4, rise = 3) => { const y = d.y / P; for (let k = 0; k <= gap; k++) for (let q = -4; q <= 6; q++) { const yy = round(y) + q; if (q < -rise) continue; for (const x of [floor(d.x0 / P) - 1 - k, ceil(d.x1 / P) + k]) if (stand(x, yy) || (FL(x, yy) && !S(x, yy - 1) && !S(x, yy - 2) && !S(x, yy - 3))) return true; } return false; };
  for (const g of ginsOf(r)) {
    const say = (s) => out.push(`${g.k} ${g.i} (${ABC(g).map((v) => round(v * 10) / 10)}) ${s}`), R = reachOf(g), low = g.k === 'spikes' || g.k === 'stakes' || g.k === 'gust' || g.k === 'draught'; if (g.mast) mastFaults(r, g).forEach(say);
    if (R.some(([x, y]) => x < 0 || y < 0 || x >= r.w || y >= r.h)) say('leaves the room');
    if (g.k !== 'gust' && R.some(([x, y]) => S(x, y))) say('goes into the stone' + ` at ${R.find(([x, y]) => S(x, y))}`);
    if (rides(g.k) && g.k !== 'bounce') { const h = R.find(([x, y]) => S(x, y - 1) || S(x, y - 2) || S(x, y - 3)); if (h) say(`leaves him no head room at ${h}`); }
    if (g.k === 'lift') { const D = g.decks[0], ends = [{ ...D }, { x0: D.x0 + g.dx * P, x1: D.x1 + g.dx * P, y: D.y + g.dy * P }]; ends.forEach((d, k) => { if (!g.mid && !footing(d)) say(`its ${k ? 'far' : 'near'} end meets no floor`); }); if (!g.wait && g.T > 460) say(`its round is ${g.T} ticks: he waits too long (460 at most, or wait: 1)`);
      if (!g.raft && !g.rail && g.top === undefined && g.vault.some((v) => v <= 0)) say('hangs from nothing (no vault over it: give it a top under something the picture has there, a rail, or a mast)'); if (g.raft && !(r.liquids || []).some((l) => D.x0 / P >= l.x0 - 1 && D.x1 / P <= l.x1 + 2 && abs(l.y0 - g.y) <= 2)) say('floats on nothing'); if (g.rail) for (const x of [min(g.x, g.x + g.dx), max(g.x, g.x + g.dx) + g.w]) if (!S(floor(x) - 1, g.rail) && !S(floor(x) + 1, g.rail) && vaultOver(r, x * P, g.rail * P) <= 0) say('its rail is fixed to nothing'); }
    if (g.k === 'swing' || g.k === 'bob') { if (!g.mast && !g.beam && !FL(floor(g.x), floor(g.y) - 1)) say('hangs from nothing: its pivot goes on the row under a vault or a bough (or beam: 1, a beam from wall to wall; or a mast)'); if (g.k === 'swing' && !g.mid && !footing(g.decks[0], 8, 5)) say('no floor to step onto it from'); }
    if (g.k === 'bed') { if (g.top === undefined && g.vault.some((v) => v <= 0)) say('hangs from nothing (no vault over it: give it a top, the row its chains go up out of)'); if (!g.mid && !footing(g.decks[0], 7, 5)) say('no floor to step onto it from (mid: 1 if it is met from another)'); if (g.w < 3) say('is too small to stand on as it swings'); }
    if (g.k === 'wheel' && g.T < 480) say('turns too fast to stand on (480 at least)'); if (g.k === 'scale') { if (g.vault.some((v) => v <= 0)) say('hangs from nothing'); }
    if (g.k === 'slab' || g.k === 'pane') { for (let x = g.x; x < g.x + g.w; x++) if (at(x, g.y) !== T.AIR) { say('lies in the floor: cut the floor away under it (grid)'); break; } if (!footing(g.decks[0]) && !footing(g.decks[g.decks.length - 1])) say('no floor by it'); if (g.k === 'pane' && g.T > 300) say('its round is over 300 ticks'); }
    if (g.k === 'bounce') { if (![1, 2].some((k) => FL(floor(g.x), g.y + k)) && !S(floor(g.x - g.w / 2) - 1, g.y) && !S(floor(g.x + g.w / 2) + 1, g.y)) say('is fixed to nothing (a floor one or two rows under it, or a wall beside it)'); for (let k = 1; k <= 9; k++) if (S(floor(g.x), g.y - k)) { say(`throws him against the stone ${k} rows up`); break; } }
    if (g.k === 'jet') { const [x, y] = [floor(g.x), floor(g.y)]; if (!(g.dir === 'up' ? S(x, y) : g.dir === 'down' ? S(x, y - 1) : g.dir === 'right' ? S(x - 1, y) || S(x, y) : S(x + 1, y) || S(x, y))) say('comes out of the air: its mouth goes in stone'); if (g.T > 240) say('its round is over 240 ticks'); }
    if (g.k === 'spikes' || g.k === 'stakes') { for (let x = g.x0; x <= g.x1; x++) if (!S(x, g.y) || S(x, g.y - 1)) { say(`no floor under it at ${x}`); break; } }
    if (g.k === 'spikes' && !(stand(g.x0 - 1, g.y - 2) || [2, 3, 4, 5, 6, 7, 8].some((k) => FL(g.x0 - 1, g.y - k) || FL(g.x0 - 2, g.y - k)) || S(g.x0 - 1, g.y - 1))) say('lies open on a floor: spikes are the foot of a pit');
    if (g.k === 'press') { for (let x = g.x; x < g.x + g.w; x++) if (!S(x, g.y1)) { say('comes down on no floor'); break; } if (g.vault <= 0) say('hangs from nothing'); if (g.y1 - g.y0 < 5) say('rests too low for him to pass under (5 rows at least)'); if (![1, 2].every((k) => !S(g.x - k, g.y1 - 1)) && ![1, 2].every((k) => !S(g.x + g.w - 1 + k, g.y1 - 1))) say('leaves no safe tile beside it'); if (g.T > 280) say('its round is over 280 ticks'); }
    if (g.k === 'darts') { if (!S(g.x, g.y)) say('its slit is in no wall'); if (S(g.x + g.dir, g.y)) say('looses into the stone'); if (g.plate && !FL(...g.plate)) say('its plate lies on no floor'); }
    if (g.k === 'belt') for (let x = g.x0; x <= g.x1; x++) if (!FL(x, g.y)) { say('runs over no floor'); break; }
    if (g.k === 'draught') { if (!FL(floor(g.x) + 1, g.y1)) say('its grate lies on no floor'); }
    if (g.k === 'gust' && !AIRY.has(areaOf(r))) say('there is no wind indoors');
    if (g.k === 'drop') { if (g.vault <= 0) say('hangs from nothing'); if (!FL(floor(g.x), g.fl)) say('falls on no floor'); if (g.cleat) { const [cx, cy] = g.cleat; let ok = false; for (let d = -3; d <= 3; d++) for (let k = 0; k <= 4; k++) if (stand(floor(cx) + d, floor(cy) + k)) ok = true; if (!ok) say('its rope is made fast where he cannot reach it'); } if (g.fl - g.y < 6) say('hangs too low over the walk'); }
    // off the ways in, the fonts and the people
    // a bell: hung from something, clear of his head as he walks under it, and near enough over some floor to be struck from a jump
    if (g.k === 'bell') { if (g.vault <= 0) say('hangs from nothing'); if (R.some(([x, y]) => S(x, y))) say('hangs in the stone'); let low = 99; for (let x = floor(g.x - g.r / P); x <= floor(g.x + g.r / P); x++) for (let y = floor(g.y); y < r.h; y++) if (FL(x, y)) { low = min(low, y - g.y); break; } if (low < 3.6) say(`hangs at the height of his head: ${round(low * 10) / 10} rows over the floor under it, 3.6 at least`); if (low > 7) { let ok = false; for (let d = -5; d <= 5; d++) for (let k = 0; k <= 6; k++) if (stand(floor(g.x) + d, ceil(g.y) + k)) ok = true; if (!ok) say('hangs where he cannot strike it'); } }
    if (g.k !== 'drop' && g.k !== 'gust') for (const a of ways) { const d = min(...R.map(([x, y]) => (abs(y - a.y) <= 6 ? abs(x - a.x) : 99)), 99), need = rides(g.k) && g.k !== 'slab' ? 4 : 9; if (d < need) say(`is ${round(d)} tiles from the ${a.k} at ${a.x},${a.y}`); }
    for (const e of r.ents || []) if (RESTS.has(e.type) && R.some(([x, y]) => abs(x - e.x / P) < 7 && abs(y - e.y / P) < 6)) say(`is by a ${e.type}`);
    if (!rides(g.k) && !['gust', 'belt', 'darts', 'roll', 'drop', 'bell'].includes(g.k)) for (const f of foesOf(r)) if (R.some(([x, y]) => abs(x - f.x) < 1.5 && (wayOf(f.kind) === 'ground' ? y === round(f.y) - 1 : abs(y - f.y) < 2))) say(`${f.kind} stands in it`);
    if (rides(g.k)) for (const f of foesOf(r)) if (wayOf(f.kind) !== 'air' && R.some(([x, y]) => abs(x - f.x) < 1 && abs(y - f.y) < 2)) say(`${f.kind} stands where it comes`);
  }
  return out;
}
