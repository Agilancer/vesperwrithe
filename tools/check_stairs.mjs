// Every stair of the game read from its room as built, for what is wrong with it as architecture:
//   node tools/check_stairs.mjs [area | room,room,... | all] [-v] [--skip area,area] [--json <file>]
// A flight is an unbroken diagonal run of two or more slope tiles; its body is what is drawn of it: the string under
// its treads (a tile deep) and the rail over them (36 px). A stair is the flights that stand together. Faults:
//   cross   two flights cut each other: an X (an UP and a DOWN flight through each other), or a flight that turns back
//           over the one under it so close that their bodies run through each other (it starts two tiles or more out
//           along the landing: three rows between them at the turn, four as the grand stair's)
//   show    a flight across a showpiece of the back wall: a window, a rose, a crown niche, a standard, a pillar of the
//           district's landmark plate (src/landmarks.js, read from what furnish() paints), or a designed room's set piece
//           (a large piece, or one whose name says window, arch, gate, wheel, banner, trophy, bell, fountain, altar,
//           tomb, statue..., not dimmed into the distance)
//   pierce  a ledge (as drawn: plank and brackets) that a flight's treads or string pass through, not the floor it
//           stands on or the landing at its head; rail: one its rail passes through; well: the deck a flight comes up
//           through by its head (a stairwell with no opening cut)
//   pole    a pole, post or column that stands through a flight it does not carry
//   free    a landing carried by nothing: no wall at its end, nothing built under it, no post to a floor, and not one
//           the stair painter carries (r.stairLands)
//   zigzag  a stair of three flights or more, none over six steps, turning on landings of three tiles or less
//   same    a stair of the same form (flights, their lengths, landings, hand) as one in a room next door
//   long    a flight of more than 16 steps (risers) with no landing
//   short   a flight whose foot or head ends in the air (not a gap left to be leapt)
//   step    a flight stood on a one-row plinth above the floor in front of it
//   foot    a flight he walks onto from its foot (a switchback's: flightAt says 'landing') with no floor beyond its foot to
//           walk in from: its foot against a wall or at the end of its landing
//   head    a floor running under a flight (not its own) with one to three rows of head room
// Rooms it does not judge: the woods (they keep their boughs), a lord's arena, the Grand Entrance's grand stair.
// A flight marked * is one unladder() built where a ladder of ledges stood.
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { ROOMS, T, TILE, flightAt } from '../src/rooms.js';
import '../src/castle.js'; import '../src/phobos.js'; import '../src/woods.js'; import '../src/town.js';

const args = process.argv.slice(2), verbose = args.includes('-v');
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const skip = (opt('--skip') || '').split(',').filter(Boolean), jsonOut = opt('--json');
const what = args.find((a, i) => !a.startsWith('-') && !['--skip', '--json'].includes(args[i - 1])) || 'all';
const pick = what === 'all' ? Object.values(ROOMS) : what.includes(',') || ROOMS[what] ? what.split(',').map((id) => ROOMS[id]).filter(Boolean) : Object.values(ROOMS).filter((r) => (r.area || r.theme) === what);
const judged = (r) => !r.keepLadders && !/^woods/.test(r.id) && r.kind !== 'boss' && !r.grandStair && !skip.includes(r.area || r.theme);

// ---- the landmark plates: what furnish() paints, caught on a canvas that only listens
let plateBoxes = () => [];
try {
  globalThis.Image = class { constructor() { this.width = 1024; this.height = 1024; } set src(v) { this._s = v; queueMicrotask(() => this.onload && this.onload()); } get src() { return this._s; } };
  const L = await import('../src/landmarks.js'), SRC = { '0,256': 'crown niche', '320,256': 'window', '480,256': 'rose', '640,256': 'pillar', '736,256': 'standard', '832,256': 'standard' };
  plateBoxes = async (r) => {
    L.prepared(r); await new Promise((ok) => setTimeout(ok, 0)); if (!L.prepared(r)) return [];
    const got = new Map();
    for (let sx = 0; sx < r.w * TILE; sx += 1024) {
      const g = new Proxy({}, { get: (o, k) => (k === 'drawImage' ? (im, a, b, w, h, dx, dy, dw, dh) => { const kind = SRC[a + ',' + b]; if (kind && dw) got.set(kind + (dx + sx) + ',' + dy, { kind, x0: dx + sx, y0: dy, x1: dx + sx + dw, y1: dy + dh }); } : k in o ? o[k] : () => ({ addColorStop() {} })), set: (o, k, v) => { o[k] = v; return true; } });
      L.furnish(g, r, sx);
    }
    return [...got.values()];
  };
} catch (e) { console.log('(no plates: ' + e.message + ')'); }

// ---- flights and stairs
const slope = (t) => t === T.UP || t === T.DOWN;
function flightsOf(r) {
  const W = r.w, H = r.h, out = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = r.at(x, y); if (!slope(t)) continue; const d = t === T.UP ? 1 : -1;
    if (r.at(x - d, y + 1) === t) continue; let n = 0; while (r.at(x + d * n, y - n) === t) n++;
    if (n < 2) continue;
    let open = 0; for (let k = 0; k < n; k++) if (r.at(x + d * k, y - k + 1) !== T.SOLID) open++;   // steps with nothing built under them
    out.push({ fx: x, fy: y, d, n, hx: x + d * (n - 1), hy: y - n + 1, x0: Math.min(x, x + d * (n - 1)), x1: Math.max(x, x + d * (n - 1)), open: open > 1 });
  }
  return out;
}
const rowAt = (f, x) => f.fy - (x - f.fx) * f.d;   // the step row of flight f in column x (inside x0..x1)
function groupsOf(fl) {
  const near = (f, h) => f.x0 <= h.x1 + 4 && f.x1 >= h.x0 - 4 && f.hy <= h.fy + 4 && f.fy >= h.hy - 4, groups = [];
  for (const f of fl) { const g = groups.filter((g) => g.some((h) => near(f, h))); if (!g.length) groups.push([f]); else { g[0].push(f); for (const o of g.slice(1)) { g[0].push(...o); groups.splice(groups.indexOf(o), 1); } } }
  return groups;
}
// a run of ledge tiles: its ends and row
function runAt(r, x, y) { if (r.at(x, y) !== T.PLAT) return null; let a = x, b = x; while (r.at(a - 1, y) === T.PLAT) a--; while (r.at(b + 1, y) === T.PLAT) b++; return { a, b, y }; }
const plats = {};
const manOf = (area) => { if (area in plats) return plats[area]; let m = null; const f = new URL(`../assets/${area}/manifest.json`, import.meta.url).pathname; if (existsSync(f)) try { m = JSON.parse(readFileSync(f)).groups.plats || null; } catch {} return (plats[area] = m); };
const mans = {}, manAll = (area) => { if (area in mans) return mans[area]; let m = null; const f = new URL(`../assets/${area}/manifest.json`, import.meta.url).pathname; if (existsSync(f)) try { m = JSON.parse(readFileSync(f)).groups || null; } catch {} return (mans[area] = m); };
const SHOWK = /window|arch(?!ive)|gate|rose(?!mary)|wheel|banner|trophy|standard|portcullis|tapestry|niche|shrine|altar|organ|clock|orrery|bell|mural|crest|shield|oriel|lancet|porthole|fountain|sarcophag|tomb|statue|monument|obelisk|cross|aviary|font_|reredos|screen|flagpole|flagstaff/;
const ledgeDepth = (r, run) => { const k = (r.pl || {})[run.a + ',' + run.y] || (r.skin && r.skin.plat); const m = k && manOf(r.theme); return m && m[k] ? m[k].h : r.kit ? 20 : 14; };

// ---- the faults of one room
async function judge(r) {
  r.at(0, 0); const W = r.w, H = r.h, F = {}, add = (k, s) => (F[k] = F[k] || []).push(s);
  const fl = flightsOf(r), groups = groupsOf(fl), nu = new Set((r.newFlights || []).map((f) => f.x + ',' + f.y)), name = (f) => `${f.fx},${f.fy}${f.d > 0 ? '/' : '\\'}${f.n}${nu.has(f.fx + ',' + f.fy) ? '*' : ''}`;
  const lands = r.stairLands || [], painted = (run) => lands.some(([a, b, y]) => y === run.y && a <= run.b && b >= run.a);
  // cross: over the columns two flights share, their step rows come within three rows (or pass through each other)
  for (let i = 0; i < fl.length; i++) for (let j = i + 1; j < fl.length; j++) {
    const A = fl[i], B = fl[j], c0 = Math.max(A.x0, B.x0), c1 = Math.min(A.x1, B.x1); if (c0 > c1 || !A.open || !B.open) continue;   // a ramp built solid is floor
    let min = Infinity, sign = 0, crossed = false;
    for (let x = c0; x <= c1; x++) { const s = rowAt(A, x) - rowAt(B, x); if (sign && Math.sign(s) && Math.sign(s) !== sign) crossed = true; if (Math.sign(s)) sign = Math.sign(s); min = Math.min(min, Math.abs(s)); }
    if (A.d !== B.d && (crossed || min < 3)) add('cross', `${name(A)} ${crossed ? 'X' : 'turns ' + min + ' rows over'} ${name(B)}`);
    else if (A.d === B.d && min < 3) add('cross', `${name(A)} runs ${min} rows over ${name(B)}`);
  }
  // show: the plate's pieces, and a designed room's set pieces (its large and background pieces, and what looks like a
  // window, an arch, a gate, a rose, a wheel, a standard or a trophy), as they stand on the back wall
  const man = manAll(r.theme), shows = [];
  for (const p of r.props || []) { const i = p.ref.indexOf(':'), area = i < 0 ? r.theme : p.ref.slice(0, i), [g, k] = (i < 0 ? p.ref : p.ref.slice(i + 1)).split('/'), m = (manAll(area) || {})[g]?.[k];
    if (!m || (p.layer || m.layer) === 'front' || p.layer === 'mid' || p.dim >= 0.25 || !(SHOWK.test(k) || g === 'large') || m.h < 48) continue;   // a piece dimmed into the distance is no showpiece of the wall
    const a = m.anchor || [m.w >> 1, m.h], x0 = Math.round(p.x - (p.flip ? m.w - a[0] : a[0])), y0 = Math.round(p.at === 'top' ? p.y : p.y - a[1]);
    shows.push({ kind: g + '/' + k, x0, y0, x1: x0 + m.w, y1: y0 + m.h }); }
  for (const p of [...await plateBoxes(r), ...shows]) { const hit = fl.find((f) => { if (!f.open) return false; /* a ramp built solid is masonry: no string, no rail */ for (let x = f.x0; x <= f.x1; x++) { const px0 = x * TILE, px1 = px0 + TILE, ty = rowAt(f, x) * TILE + 8; if (px1 > p.x0 + 4 && px0 < p.x1 - 4 && ty + 16 > p.y0 + 4 && ty - 36 < p.y1 - 4) return true; } return false; }); if (hit) add('show', `${p.kind} at ${p.x0},${p.y0} behind ${name(hit)}`); }
  // pierce: a ledge (plank and brackets as drawn) in the band of a flight's treads and string; rail: only in the band
  // of its rail (a deck the flight comes up through by its head is a stairwell, counted apart)
  const seen = new Map();
  for (const f of fl.filter((f) => f.open)) {
    const foot = runAt(r, f.fx, f.fy + 1) || runAt(r, f.fx - f.d, f.fy + 1), head = runAt(r, f.hx + f.d, f.hy), mine = (u) => u && ((foot && u.a === foot.a && u.y === foot.y) || (head && u.a === head.a && u.y === head.y));
    for (let x = f.x0; x <= f.x1; x++) { const ty = rowAt(f, x) * TILE + 8; for (let y = Math.floor((ty - 36) / TILE) - 3; y <= Math.floor((ty + 16) / TILE); y++) {
      const u = runAt(r, x, y); if (!u || mine(u)) continue; const k = u.a + ',' + u.y + '|' + name(f);
      const top = u.y * TILE, bot = top + ledgeDepth(r, u), hit = bot > ty - 6 && top < ty + 14 ? 2 : bot > ty - 34 && top < ty - 6 ? 1 : 0;
      if (hit > (seen.get(k) || 0)) seen.set(k, hit); } }
    for (const [k, hit] of seen) if (k.endsWith('|' + name(f))) { const [a, y] = k.split('|')[0].split(',').map(Number), u = runAt(r, a, y);
      const well = u.y === f.hy && (f.d > 0 ? u.b === f.hx - 1 : u.a === f.hx + 1);
      add(hit === 2 && !well ? 'pierce' : well ? 'well' : 'rail', `ledge ${u.a}-${u.b},${u.y} ${hit === 2 ? 'through' : 'in the rail of'} ${name(f)}`); }
  }
  // pole: r.poles (x is its left edge, 4 wide), columns (feats col, 32 wide about x), and posts among the props
  const posts = [...(r.poles || []).map((p) => ({ k: 'pole', x0: p.x, x1: p.x + 4, y0: p.y0, y1: p.y1 })), ...(r.feats || []).filter((f) => f.k === 'col').map((f) => ({ k: f.post ? 'post' : 'column', x0: f.x - 6, x1: f.x + 6, y0: f.y0, y1: f.y1 }))];
  for (const p of posts) for (const f of fl.filter((f) => f.open)) {
    if (p.x1 <= f.x0 * TILE || p.x0 >= (f.x1 + 1) * TILE) continue;
    const x = Math.floor((p.x0 + p.x1) / 2 / TILE), ty = (rowAt(f, Math.min(f.x1, Math.max(f.x0, x)))) * TILE + 8;
    if (ty > p.y0 + 20 && ty < p.y1 - 10) add('pole', `${p.k} at ${(p.x0 + p.x1) / 2 / TILE | 0} (${p.y0 / TILE | 0}-${p.y1 / TILE | 0}) through ${name(f)}`);
  }
  // free: the landing at the head of a flight that another flight springs from
  const heads = new Map();
  for (const f of fl) { const u = runAt(r, f.hx + f.d, f.hy); if (!u || u.b - u.a + 1 > 9) continue; const turns = fl.some((g) => g !== f && g.fy === f.hy - 1 && g.fx >= u.a - 1 && g.fx <= u.b + 1); if (turns) heads.set(u.a + ',' + u.y, u); }
  for (const u of heads.values()) {
    const wall = [u.a - 1, u.b + 1].some((x) => r.at(x, u.y) === T.SOLID || r.at(x, u.y + 1) === T.SOLID || r.at(x, u.y - 1) === T.SOLID);
    let under = false; for (let x = u.a; x <= u.b; x++) for (let y = u.y + 1; y <= u.y + 2; y++) if (r.at(x, y) === T.SOLID) under = true;
    const post = posts.some((p) => p.x1 > u.a * TILE - 4 && p.x0 < (u.b + 1) * TILE + 4 && Math.abs(p.y0 - (u.y + 1) * TILE) <= 18 || Math.abs(p.y0 - u.y * TILE) <= 18 && p.x1 > u.a * TILE - 4 && p.x0 < (u.b + 1) * TILE + 4);
    if (!wall && !under && !post && !painted(u)) add('free', `landing ${u.a}-${u.b},${u.y}`);
  }
  // forms
  const forms = groups.map((g) => {
    const s = g.slice().sort((p, q) => q.fy - p.fy), turns = s.slice(1).filter((f, k) => f.d !== s[k].d).length, ws = [];
    for (const f of s) { const u = runAt(r, f.hx + f.d, f.hy); if (u && s.some((h) => h !== f && h.fy === f.hy - 1)) ws.push(u.b - u.a + 1); }
    const zig = s.length >= 3 && s.every((f) => f.n <= 6) && ws.length && Math.max(...ws) <= 3;
    const kind = s.length === 1 ? (s[0].n >= 15 ? 'long' : 'single') : turns === 0 ? 'straight' : s.length === 2 ? 'dogleg' : zig ? 'zigzag' : 'switchback';
    const free = !s.some((f) => [f.x0 - 1, f.x1 + 1].some((x) => { for (let y = f.hy; y <= f.fy; y++) if (r.at(x, y) === T.SOLID) return true; return false; }));
    return { kind, sig: `${kind}:${s.length}:${s.map((f) => f.n).join('-')}:${ws.join('-')}:${s[0].d > 0 ? 'R' : 'L'}`, zig, free, at: name(s[0]), steps: s.reduce((a, f) => a + f.n, 0) };
  });
  for (const f of forms) if (f.zig) add('zigzag', `${f.sig} at ${f.at}`);
  for (const f of fl) if (f.n > 16 && f.open) add('long', `${name(f)} with no landing`);   // (a ramp built solid is a slope of the floor)
  // short and step
  for (const f of fl) {
    const below = r.at(f.fx, f.fy + 1), gapBelow = [2, 3].some((k) => r.at(f.fx - f.d * k, f.fy + k) === r.at(f.fx, f.fy)), gapAbove = [2, 3].some((k) => r.at(f.hx + f.d * k, f.hy - k) === r.at(f.hx, f.hy));
    if (below === T.AIR && !gapBelow) add('short', `${name(f)}: its foot hangs`);
    const nx = f.hx + f.d, nt = r.at(nx, f.hy);
    if (nt === T.AIR && r.at(nx, f.hy + 1) === T.AIR && !gapAbove && f.hy > 0) add('short', `${name(f)}: its head ends in the air`);
    if (below === T.SOLID && r.at(f.fx - f.d, f.fy + 1) === T.AIR && r.at(f.fx - f.d, f.fy + 2) === T.SOLID && r.at(f.fx - f.d, f.fy) === T.AIR) add('step', `${name(f)} on a one-row plinth`);
    if (flightAt(r, f.fx, f.fy) === 'landing') { const bx = f.fx - f.d, u = r.at(bx, f.fy + 1);   // he climbs it only walking into its foot from the tile beyond
      if (!(u === T.SOLID || u === T.PLAT) || [0, 1, 2, 3].some((h) => r.at(bx, f.fy - h) === T.SOLID)) add('foot', `${name(f)}: no floor beyond its foot to walk onto it from`); }
  }
  // head room under a flight over a floor that is not its own
  for (const f of fl) { if (!f.open) continue; let bad = 0;
    for (let k = 1; k < f.n; k++) { const x = f.fx + f.d * k, y = f.fy - k; let yb = y + 1; while (yb < H && r.at(x, yb) === T.AIR) yb++; if (yb >= H || yb === f.fy + 1) continue; const t = r.at(x, yb); if (t !== T.SOLID && t !== T.PLAT) continue; const c = yb - y - 1; if (c >= 1 && c <= 3 && r.at(x, yb - 1) === T.AIR && r.at(x - 1, yb) !== T.AIR && r.at(x + 1, yb) !== T.AIR) bad++; }
    if (bad >= 2) add('head', `${name(f)}: ${bad} columns with 1-3 rows over a floor`); }
  return { F, forms };
}

// ---- the plate's pieces that the stairs moved along their bays or left out (src/plates.js)
let P = null; try { P = await import('../src/plates.js'); } catch {}
const plateCount = { set: 0, moved: 0, gone: 0, rooms: new Set() };
if (P && P.placed) for (const r of pick) { if (!r || !judged(r)) continue; r.at(0, 0); for (let j = 0; j < (r.ch || 1); j++) for (let i = 0; i < (r.cw || 1); i++) for (const q of P.placed(r, i, j)) { plateCount.set++; if (q.moved) plateCount.moved++; if (q.gone) { plateCount.gone++; plateCount.rooms.add(r.id); } } }

// ---- every room, and the forms next door
const rooms = pick.filter((r) => r && judged(r)), res = {}, counts = {}, roomsWith = {};
for (const r of rooms) res[r.id] = await judge(r);
const nb = (r) => [...new Set([...(r.links || []).map((l) => l.to), ...(r.doors || []).map((d) => d.to)])].filter((id) => res[id]);
const sameDone = new Set();
for (const r of rooms) for (const id of nb(r)) { const k = [r.id, id].sort().join('|'); if (sameDone.has(k)) continue; sameDone.add(k);
  for (const a of res[r.id].forms) for (const b of res[id].forms) if (a.kind !== 'single' && a.sig === b.sig) (res[r.id].F.same = res[r.id].F.same || []).push(`${a.sig} as in ${id}`); }
for (const r of rooms) for (const k of Object.keys(res[r.id].F)) { counts[k] = (counts[k] || 0) + res[r.id].F[k].length; (roomsWith[k] = roomsWith[k] || []).push(r.id); }
const nStairs = rooms.reduce((a, r) => a + res[r.id].forms.length, 0), kinds = {};
for (const r of rooms) for (const f of res[r.id].forms) kinds[f.kind] = (kinds[f.kind] || 0) + 1;
console.log(`${nStairs} stairs in ${rooms.filter((r) => res[r.id].forms.length).length} of ${rooms.length} rooms judged; forms: ${Object.entries(kinds).map(([k, v]) => k + ' ' + v).join(', ')}`);
console.log(`plate pieces: ${plateCount.set} hung, ${plateCount.moved} moved along their bays clear of a stair, ${plateCount.gone} left out (in ${plateCount.rooms.size} rooms)${verbose && plateCount.rooms.size ? ': ' + [...plateCount.rooms].join(' ') : ''}`);
for (const k of ['cross', 'show', 'pierce', 'rail', 'well', 'pole', 'free', 'zigzag', 'same', 'long', 'short', 'step', 'foot', 'head']) {
  const list = roomsWith[k] || []; console.log(`${k.padEnd(7)} ${String(counts[k] || 0).padStart(4)} in ${String(list.length).padStart(3)} rooms${list.length ? ': ' + list.slice(0, verbose ? 999 : 14).join(' ') + (list.length > 14 && !verbose ? ' ...' : '') : ''}`);
  if (verbose) for (const id of list) for (const s of res[id].F[k]) console.log(`    ${id}: ${s}`);
}
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(Object.fromEntries(rooms.map((r) => [r.id, res[r.id]]))));
