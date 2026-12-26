// Drafts who stands in the rooms of an area, by the laws of docs/GAMEPLAY_BIBLE.md:
//   node tools/muster.mjs <area ...|all>            what it would do, in figures
//   node tools/muster.mjs <area ...|all> --write    writes src/encounters/<area>.js for an area that has no page yet
//   node tools/muster.mjs <room ...>                prints a room's entry, to be pasted into its area's page and made better by hand
// It reads each room as its own code builds it: the floors, perches, landings and gaps, the ways in and what is seen from them, the chests; it takes
// the kinds that room's design named (and what the area has shown him by then), and sets down small companies (a bow over swords, a guard
// before a prize, a weaver over a gap) where the building makes a place for them. A draft: a room worth more is written by hand.
import { writeFileSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { ROOMS, T, TILE, AREAS, KINDS, ZOMBIES, allRooms, areaOf, built, wayOf, shoots, quick, elite, waysOf, standIn, runsOf, foesOf } from './_rooms.mjs';
import { placeFaults, faultsOf, restful, screensOf, firstView } from './_laws.mjs';
import { tapRooms } from '../src/encounters/index.js';
import { FILLED } from '../src/garrison.js';
const args = process.argv.slice(2), write = args.includes('--write'), names = args.filter((a) => a[0] !== '-');
const HAND = new Set(['woods', 'road', 'hall', 'library', 'phobos_gate', 'bellmourn']);   // written by hand from the first
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const named = new Map(); tapRooms((r) => named.set(r.id, (r.spawns || []).map((s) => ({ ...s })))); const every = allRooms(); tapRooms(null);

// the rooms of an area in the order he meets them
function orderOf(area) {
  const rs = every.filter((r) => areaOf(r) === area), lvs = (r) => (AREAS.find((A) => A.id === areaOf(r)) || {}).lv ?? 0, outer = rs.filter((r) => (r.links || []).some((l) => ROOMS[l.to] && areaOf(ROOMS[l.to]) !== area && lvs(ROOMS[l.to]) <= lvs(r))).sort((a, b) => (a.kind === 'vest' ? 0 : 1) - (b.kind === 'vest' ? 0 : 1));
  const seen = new Set(), out = [], q = [outer[0] || rs[0]]; seen.add(q[0].id);
  while (q.length) { const r = q.shift(); out.push(r); for (const l of r.links || []) { const t = ROOMS[l.to]; if (t && areaOf(t) === area && !seen.has(t.id)) { seen.add(t.id); q.push(t); } } }
  for (const r of rs) if (!seen.has(r.id)) out.push(r); return out;
}
const WAVE = [1.9, 2.5, 3.2, 2.1, 2.9, 3.5, 2.3, 3.1, 3.6];   // how hard the rooms of an area press, in turn
const least = (S) => (S >= 6 ? 5 : S >= 4 ? 4 : S >= 3 ? 3 : S >= 1.9 ? 2 : 1), small = (k) => (KINDS[k] ? KINDS[k].hp <= 11 : ZOMBIES[k] && ZOMBIES[k].hp <= 12);

function plan(r, at, pool, last) {
  const S = screensOf(r), ways = waysOf(r).filter((w) => !w.out), stand = standIn(r), runs = runsOf(r, stand), R = rng(hash(r.id + ':muster')), all = named.get(r.id) || [], extra = foesOf(r).filter((f) => f.s.type === 'foe' || (KINDS[f.kind] && KINDS[f.kind].room) || (!FILLED.has(f.s) && !all.some((s) => s.kind === f.kind && s.x === f.s.x && s.y === f.s.y)));
  const F = [], used = [], room = runs.reduce((s, q) => s + q.b - q.a + 1, 0), prizes = (r.ents || []).filter((e) => ['chest', 'vessel', 'relic', 'seal'].includes(e.type)).map((e) => [Math.round((e.x - 8) / TILE), Math.round(e.y / TILE)]);
  if (restful(r)) return { foes: [], calm: 1, why: 'a rest' };
  const boss = (r.links || []).some((l) => ROOMS[l.to] && ROOMS[l.to].kind === 'boss'); if (boss && !all.length) return { foes: [], calm: 1, why: 'the calm before the lord' };
  const walk = Math.min(S, room / 22), side = r.kind !== 'room', press = side ? 1.4 : WAVE[at % WAVE.length] * (boss ? 0.6 : 1) * (r.scen ? 0.7 : 1);
  let n, goal; n = goal = Math.min(Math.max(least(S) - (side || S < 1.9 ? 1 : 0), Math.round(press * walk)), Math.max(2, Math.floor(room / 8)), Math.ceil(S * 3.1)) - extra.length; if (side && S <= 1.2) n = Math.min(n, all.length ? 2 : 0);
  // ---- the kinds: the design's own first, then what he has met here lately and suits them
  const most = S >= 5 ? 5 : S >= 3 ? 4 : 3, count = {}; for (const s of all) count[s.kind] = (count[s.kind] || 0) + 1;
  let own = Object.keys(count).filter((k) => wayOf(k)).sort((a, b) => count[b] - count[a]).slice(0, most);
  const role = (k) => (elite(k) ? 'elite' : wayOf(k) !== 'ground' ? wayOf(k) : shoots(k) ? 'shoot' : quick(k) ? 'quick' : 'foot');
  if (own.length < Math.min(most, S >= 1.9 ? 3 : 2) && n > 0) { const have = new Set(own.map(role)); for (const k of [...pool].reverse()) { if (own.length >= Math.min(most, S >= 3 ? 3 : 2)) break; if (own.includes(k) || role(k) === 'earth' || role(k) === 'elite') continue; if (!have.has(role(k)) || own.length < 2) { own.push(k); have.add(role(k)); } } }
  const of = (...rs) => own.filter((k) => rs.includes(role(k))), pick = (L) => L[Math.floor(R() * L.length)];
  // ---- may he stand here, with those who already do
  const clean = (kind, x, y) => placeFaults(r, { kind, x, y }, ways, stand).length === 0;
  const inView = (v, f) => f.x >= v[0] && f.x < v[2] && f.y >= v[1] && f.y <= v[3] + 1;
  const may = (kind, x, y, mates = []) => {
    if (!clean(kind, x, y)) return false; const G = [...F, ...extra, ...mates]; const f = { kind, x, y };
    for (const g of G) if (Math.abs(g.x - x) < 3 && Math.abs(g.y - y) < 4) return false;
    for (const [px, py] of prizes) if (Math.abs(px - x) < 3 && Math.abs(py - y) < 3) return false;
    for (const a of ways) { if (!inView(a.view, f)) continue; if (G.filter((g) => inView(a.view, g)).length >= firstView(r)) return false; if (r.w > 40 && Math.abs(x - a.x) < 20 && Math.abs(y - a.y) <= 8 && G.some((g) => Math.abs(g.x - a.x) < 20 && Math.abs(g.y - a.y) <= 8)) return false; }
    if (G.filter((g) => Math.abs(g.x - x) <= 20 && Math.abs(g.y - y) <= 11).length >= (press > 2.8 ? 6 : 5)) return false; return true;
  };
  const far = (x, y) => { let d = 60; for (const f of [...F, ...extra]) d = Math.min(d, Math.abs(f.x - x) + 2.2 * Math.abs(f.y - y)); return d; };
  const put = (list, name) => { for (const f of list) { F.push(f); n--; } used.push(name); return true; };
  const open = (x, y, up) => { for (let j = y - up; j <= y; j++) for (let i = x - 1; i <= x + 1; i++) if (r.at(i, j) !== T.AIR) return false; return true; };
  const beside = (q, x, d) => { for (const s of R() < 0.5 ? [1, -1] : [-1, 1]) for (const e of [0, 1, -1, 2]) { const v = x + s * (d + e); if (v > q.a && v < q.b) return v; } return null; };
  const lowest = Math.max(...runs.map((q) => q.y), 0), perched = (q) => q.b - q.a + 1 <= 13 && runs.some((l) => l.y - q.y >= 4 && l.y - q.y <= 10 && l.b - l.a >= 10 && l.a < q.b + 7 && l.b > q.a - 7);
  // what the design set on purpose stays where it was, if the laws allow it there: the great ones, those with orders, a guard by a prize
  for (const s of all) { const x = (s.x - 8) / TILE, y = s.y / TILE, { kind, x: _x, y: _y, ...more } = s, key = elite(kind) || Object.keys(more).length || prizes.some(([px, py]) => Math.abs(px - x) < 9 && Math.abs(py - y) < 3); if (key && n > 0 && own.includes(kind) && may(kind, x, y) && F.filter((f) => elite(f.kind)).length < Math.max(1, S / 2.4)) put([{ kind, x, y, more: Object.keys(more).length ? more : undefined }], 'the design\'s'); }
  // ---- the companies
  const C = {
    bow: (q, x) => { const k = pick(of('shoot')); if (!k || !perched(q) || !may(k, x, q.y)) return 0; const l = runs.filter((o) => o.y - q.y >= 4 && o.y - q.y <= 10 && o.b - o.a >= 10 && o.a < x + 9 && o.b > x - 9).sort((a, b) => a.y - b.y)[0], me = [{ kind: k, x, y: q.y }], g = pick(of('foot', 'quick')); if (g && n > 1) for (const d of [5, -5, 7, -7, 9, -9]) if (x + d > l.a && x + d < l.b && may(g, x + d, l.y, me)) { me.push({ kind: g, x: x + d, y: l.y }); break; } if (n > 2 && me.length > 1 && press > 2.8) for (const d of [-6, 6, 10, -10]) if (x + d > l.a && x + d < l.b && may(g, x + d, l.y, me)) { me.push({ kind: g, x: x + d, y: l.y }); break; } return me; },
    air: (q, x) => { const g = pick(of('foot', 'shoot', 'quick')), a = pick(of('air')); if (!a) return 0; const y = q.y - 5 - Math.floor(R() * 2), me = []; if (g && may(g, x, q.y)) me.push({ kind: g, x, y: q.y }); const fx = me.length ? beside(q, x, 5) : x; if (fx !== null && n > me.length && open(fx, y, 2) && may(a, fx, y, me)) me.push({ kind: a, x: fx, y }); return me.length ? me : 0; },
    hang: (q, x) => { const k = pick(of('ceiling')); if (!k) return 0; for (let s = q.y - 6; s >= Math.max(1, q.y - 16); s--) if (r.at(x, s) === T.SOLID) { if (r.at(x, s + 1) === T.AIR && may(k, x, s + 1)) return [{ kind: k, x, y: s + 1 }]; return 0; } return 0; },
    pair: (q, x) => { const a = pick(of('foot')), b = pick(of('quick', 'foot', 'shoot').filter((k) => k !== a)) || a; if (!a || q.b - q.a < 12 || !may(a, x, q.y)) return 0; const me = [{ kind: a, x, y: q.y }], v = beside(q, x, 5 + Math.floor(R() * 3)); if (n > 1 && v !== null && may(b, v, q.y, me)) me.push({ kind: b, x: v, y: q.y }); return me; },
    knot: (q, x) => { const k = pick(of('foot', 'quick').filter(small)); if (!k || q.b - q.a < 16 || n < 3 || !may(k, x, q.y)) return 0; const me = [{ kind: k, x, y: q.y }]; for (const d of R() < 0.5 ? [3, -5] : [-3, 5]) if (x + d > q.a && x + d < q.b && may(k, x + d, q.y, me)) me.push({ kind: k, x: x + d, y: q.y }); return me.length > 1 ? me : 0; },
    loom: (q, x) => { const k = pick(of('elite')); if (!k || wayOf(k) !== 'ground' || q.b - q.a < 14 || F.filter((f) => elite(f.kind)).length >= Math.max(1, S / 2.6) || !may(k, x, q.y)) return 0; return [{ kind: k, x, y: q.y }]; },
    lone: (q, x) => { const k = pick(perched(q) && of('shoot').length ? of('shoot') : of('foot', 'shoot', 'quick')); if (!k || !may(k, x, q.y)) return 0; return [{ kind: k, x, y: q.y }]; },
    risen: (q, x) => { const k = pick(of('earth')); if (!k || !all.some((s) => s.kind === k && Math.round(s.y / TILE) === q.y) || !may(k, x, q.y)) return 0; const me = [{ kind: k, x, y: q.y }], v = beside(q, x, 6); if (n > 1 && v !== null && may(k, v, q.y, me)) me.push({ kind: k, x: v, y: q.y }); return me; },
    flock: (q, x) => { const k = pick(of('air')); if (!k || n < 2) return 0; const me = []; for (const [d, h] of [[0, 6], [6, 8], [-6, 7]]) { const fx = x + d, y = q.y - h; if (me.length < Math.min(n, press > 2.8 ? 3 : 2) && fx > 2 && fx < r.w - 3 && open(fx, y, 1) && may(k, fx, y, me)) me.push({ kind: k, x: fx, y }); } return me.length > 1 ? me : 0; },
  };
  const WANT = { bow: 1.5, air: 1.1, hang: 1.1, pair: 1, knot: 0.8, loom: 1.2, lone: 0.55, risen: 1.1, flock: 0.8 }, turn = {};
  for (const [px, py] of prizes) { if (n <= 0) break; const g = pick(of('elite')) || pick(of('foot')) || pick(of('quick')); if (!g || F.some((f) => Math.abs(f.x - px) < 9 && Math.abs(f.y - py) < 4)) continue; const q = runs.find((o) => o.y === py && px >= o.a - 4 && px <= o.b + 4); if (!q) continue; const toward = Math.sign((ways[0] ? ways[0].x : r.w / 2) - px) || 1; for (const v of [px + toward * 5, px + toward * 4, px + toward * 7, px - toward * 5]) if (v > q.a && v < q.b && may(g, v, q.y)) { put([{ kind: g, x: v, y: q.y }], 'guard'); break; } }
  for (let guard = 0; n > 0 && guard < 60; guard++) {
    let best = null, bs = 0; const step = Math.max(1, Math.floor(room / 260));
    for (const q of runs) for (let x = q.a + 1 + Math.floor(R() * step); x < q.b; x += step) { const d = far(x, q.y); if (d < 7.5) continue; const s = Math.min(d, 34) * (0.55 + 0.9 * R()) * (perched(q) ? 1.15 : 1); if (s > bs && !turn[q.y * 1000 + x]) { bs = s; best = [q, x]; } }
    if (!best) break; const [q, x] = best; turn[q.y * 1000 + x] = 1; const names = Object.keys(C).map((k) => [k, WANT[k] * (0.4 + R()) * (used.includes(k) ? 0.45 : 1) * (last.includes(k) ? 0.6 : 1)]).sort((a, b) => b[1] - a[1]).map((k) => k[0]);
    for (const k of names) { const me = C[k](q, x); if (me && me.length && me.length <= Math.max(n, 1)) { put(me, k); guard = Math.max(0, guard - 8); break; } }
  }
  return { foes: F, goal, why: [...new Set(used)].join(', ') || 'nobody', used };
}
const SAY = { bow: 'a bow over the lane', air: 'one on foot and one on the wing', hang: 'something under the vault', pair: 'a pair that cover each other', knot: 'a knot of the weak', loom: 'a great one alone', lone: 'a lone watch', risen: 'the dead under the earth', flock: 'a flock over the gap', guard: 'a guard before the prize', "the design's": 'the post its design gave him' };
const line = (r, P) => { const q = (s) => `'${s}'`, more = (m) => Object.keys(m).length ? ', ' + JSON.stringify(m).replace(/"(\w+)":/g, ' $1: ').replace(/"/g, "'").replace(/^\{ /, '{ ').replace(/\}$/, ' }') : ''; return `  ${r.id}: { why: ${q(P.why.split(', ').map((w) => SAY[w] || w).join(', '))},${P.calm ? ' calm: 1,' : ''} foes: [${P.foes.sort((a, b) => a.x - b.x || a.y - b.y).map((f) => `[${q(f.kind)}, ${f.x}, ${f.y}${f.more ? more(f.more) : ''}]`).join(', ')}] },`; };
const STAT = {};
const areas = names.includes('all') ? [...new Set(every.map(areaOf))].filter((a) => !HAND.has(a)) : names.filter((a) => !ROOMS[a] || every.some((r) => areaOf(r) === a && r.id !== a)), wanted = names.filter((a) => ROOMS[a] && !areas.includes(a));
for (const area of new Set([...areas, ...wanted.map((id) => areaOf(ROOMS[id]))])) {
  const order = orderOf(area), pool = [], lines = []; let at = 0, last = [], foes = 0, before = 0, bad0 = 0, bad = 0;
  for (const r of order) {
    before += foesOf(r).length; bad0 += faultsOf(r).length; const P = plan(r, at, pool, last); if (!P.calm) { at++; last = P.used || []; }
    for (const s of named.get(r.id) || []) if (!pool.includes(s.kind) && wayOf(s.kind)) pool.push(s.kind);
    const keep = r.spawns, z = r.zones, extra = foesOf(r).filter((f) => KINDS[f.kind] && KINDS[f.kind].room && f.s.type !== 'foe').map((f) => f.s); r.spawns = [...P.foes.map((f) => ({ kind: f.kind, x: f.x * TILE + 8, y: f.y * TILE })), ...extra]; r.restful = !!P.calm; const b = faultsOf(r); bad += b.length; foes += r.spawns.length; if (args.includes('-v')) for (const v of b) console.log('   ', r.id, v); r.spawns = keep;
    if (args.includes('--stats') && !P.calm) { const S = Math.round(screensOf(r)), k = r.kind === 'room' ? 'room' : 'side'; (STAT[k + (S > 6 ? '7+' : S)] ||= []).push([P.foes.length + extra.length, P.goal]); }
    lines.push(line(r, P)); if (wanted.includes(r.id)) console.log(line(r, P));
  }
  if (areas.includes(area)) { console.log(`${area.padEnd(14)} ${order.length} rooms  foes ${before} -> ${foes}  faults ${bad0} -> ${bad}`); const file = `src/encounters/${area}.js`;
    if (write && !existsSync(file)) { const A = AREAS.find((q) => q.id === area); writeFileSync(file, `// ${(A && A.name) || area}: who stands in its rooms, and what moves in them (src/encounters/index.js). The rooms are in the order he meets them.\nexport default {\n${lines.join('\n')}\n};\n`); } }
}
if (write) { const L = readdirSync('src/encounters').filter((f) => !['index.js', 'all.js'].includes(f)).map((f) => f.replace('.js', '')); writeFileSync('src/encounters/all.js', `// every area's page of the encounter book (tools/muster.mjs --write keeps this list)\n${L.map((a) => `export { default as ${a} } from './${a}.js';`).join('\n')}\n`); }
if (args.includes('--stats')) for (const k of Object.keys(STAT).sort()) { const L = STAT[k], sum = (i) => (L.reduce((s, q) => s + q[i], 0) / L.length).toFixed(1); console.log(k.padEnd(8), String(L.length).padStart(4), 'rooms: stands', sum(0), 'of', sum(1), ' empty', L.filter((q) => !q[0]).length, ' one', L.filter((q) => q[0] === 1).length); }
