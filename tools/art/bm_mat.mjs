// Bellmourn's materials, painted at the hero's scale: the town's stone, its limewash, its oak, its setts and the made
// ground under them. The kit (tools/art/bm_kit.mjs) calls these while the town's rooms are painted (MODE.town, set by
// paintTown in tools/art/bellmourn.mjs); the props other areas borrow from bm_props.mjs keep the plain primitives.
// One light, the moon, upper right: a stone's top arris and its east edge catch it, its worn corners and its spalls
// fall to the joint's tone. Hard bands; no lone pixels: every mark is a run, a corner or an authored shape.
import { hash, vnoise, rng } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A } from './palette.mjs';
import { idx, layout } from './env.mjs';

// MODE.glows: how many lights AND cast shades are queued and not yet laid (glow() and castShade() in bm_kit.mjs; laid by
// flushGlows; paintTown throws if any are left).
export const MODE = { town: false, cen: null, lime: null, glows: 0 };
// where each stone's middle is, per layer: the lamps light by it, the damp and the rain keep to it (src: stone() below).
// MODE.cen is a Map(img -> { x, y, c, j }), reset per room: the middle (NaN where no stone was laid), the colour the stone
// put there and whether it is a joint. Anything painted over a stone afterwards (a door, a shutter, a tree) changes the
// colour, and from then on that pixel is not stone (stoneAt answers null).
function cenOf(img) { if (!MODE.cen) return null; let c = MODE.cen.get(img); if (!c) { c = { x: new Float32Array(img.w * img.h).fill(NaN), y: new Float32Array(img.w * img.h), c: new Uint32Array(img.w * img.h), j: new Uint8Array(img.w * img.h) }; MODE.cen.set(img, c); } return c; }
// (col: the colour to judge by, when the layer has already been lit: the colour as painted, from P.raw)
const at = (img, x, y, col) => { const c = MODE.cen && MODE.cen.get(img); if (!c || x < 0 || y < 0 || x >= img.w || y >= img.h) return -1; const i = y * img.w + x; return Number.isNaN(c.x[i]) || c.c[i] !== (col ?? img.d[i]) >>> 0 ? -1 : i; };
// a px a prop has just laid as a stone's face (or its joint): recorded like the walls' own, so lamps, damp and weather
// treat it as stone (props that model their own stones: the well's drum, the monument's steps)
export function markStone(img, x, y, mx, my, joint = false) { const c = cenOf(img); if (!c || x < 0 || y < 0 || x >= img.w || y >= img.h) return; const i = y * img.w + x; c.x[i] = mx; c.y[i] = my; c.c[i] = img.d[i] >>> 0; c.j[i] = joint ? 1 : 0; }
export function stoneAt(img, x, y, col) { const i = at(img, x, y, col); if (i < 0) return null; const c = MODE.cen.get(img); return [c.x[i], c.y[i]]; }
export function jointAt(img, x, y, col) { const i = at(img, x, y, col); return i >= 0 && MODE.cen.get(img).j[i] === 1; }
const S = E.stone, W = E.wood, ER = E.earth, CL = F.apron;
const mod = (a, n) => ((a % n) + n) % n;

// ---------------------------------------------------------------- stone
// The same rotated course rhythm as env.mjs's masonry (joints never stack: its layout() is shared), so a town wall laid
// by this lines up with one laid by that. Each stone is modelled: its top arris lit (all, some or none: o.arris 2/1/0),
// its east edge lit on about half, one corner worn round (the north-west or the south-east: it takes the joint's tone),
// a few with a corner spalled away (the hollow in shade, the lip under it lit). A stone a step off its neighbours is
// never more than one step off, and they come in clusters (a patch of the wall weathered darker, a patch re-pointed and
// paler), never as lone white tiles: a pale stone takes no lit arris or edge on top of its step. o.vary: 0 none,
// 1 coursed rubble, 2 dressed ashlar (about one block in twenty a step off, in the same slow clusters, and a newer block put in here and there:
// pale, crisp, its arris whole, no wear). The faces are clean: weathering is laid where the building makes it (weather(),
// under sills and drips and along the foot). Mortar is one tone under the stone, as everywhere.
// spalls: a corner broken off, drawn from the top-left corner of the stone inward (mirrored for the top-right)
const SPALL = [['xxx', 'xx.', 'x..'], ['xxxx', 'xx..'], ['xx', 'xx', 'x.'], ['xxxxx', 'xxx..', 'x....'], ['xxx', 'x..']].map((rows) => ({ rows, w: rows[0].length, h: rows.length }));
export function stone(img, x0, y0, w, h, R, o = {}) {
  const bh = o.bh || 10, base = o.base ?? 3, seed = o.seed || 1, sh = o.shade, mask = o.mask, gy = o.gy ?? y0, gx = o.gx ?? 0, rows = layout(o.bw || 19, !!o.regular);
  const arris = o.arris ?? 0, wx = o.weather ?? 0.22, vary = o.vary ?? 1, cen = cenOf(img), top = R.length - 1;
  for (let y = Math.max(0, y0); y < Math.min(img.h, y0 + h); y++) {
    const j = Math.floor((y - gy) / bh), ly = y - gy - j * bh, row = rows[mod(j, rows.length)], P = row.P;
    for (let x = Math.max(0, x0); x < Math.min(img.w, x0 + w); x++) {
      if (mask && !mask(x, y)) continue;
      const xx = x - gx + row.off, q = Math.floor(xx / P), m = xx - q * P, cell = q * row.K + row.cell[m], lx = row.lx[m], sw = row.sw[m];
      const big = sw >= 8 && bh >= 7, joint = ly === bh - 1 || lx === sw - 1, mx = x - lx + sw / 2, my = y - ly + bh / 2;
      let t;
      if (joint) t = base - 1;
      else {
        // the stone's own step: clustered by where it lies on the wall, never more than one off
        const hv = hash(cell, j, seed), f = vnoise(mx / 53, my / 37, seed + 5);
        let step = 0, fresh = false;
        if (vary === 2) { if (hash(cell, j, seed + 13) < 0.015) fresh = true; else step = hv < (f > 0.62 ? 0.08 : 0.02) ? -1 : hv > (f < 0.38 ? 0.92 : 0.985) ? 1 : 0; }
        else if (vary) step = hv < (f > 0.6 ? 0.3 : 0.06) ? -1 : hv > (f < 0.35 ? 0.78 : 0.95) ? 1 : 0;
        t = base + step + (fresh ? 1 : 0);
        const plain = step > 0 || fresh;
        const spall = !fresh && hash(cell, j, seed + 3) < wx * 0.55 && big ? SPALL[Math.floor(hash(cell, j, seed + 4) * SPALL.length)] : null, east = hash(cell, j, seed + 5) > 0.5;
        const sx = spall ? (east ? sw - 2 - lx : lx) : -1, inS = (a, b) => spall && b >= 0 && b < spall.h && a >= 0 && a < spall.w && spall.rows[b][a] === 'x';
        const worn = !fresh && big ? (hash(cell, j, seed + 11) > 0.5 ? 1 : 2) : 0;
        if (inS(sx, ly)) t = base - 1;
        else if (inS(sx, ly - 1)) t = Math.min(t + 1, base + 1);
        else if ((worn === 1 && lx === 0 && ly === 0) || (worn === 2 && lx === sw - 2 && ly === bh - 2)) t = base - 1;
        else if (fresh && ly === 0) t += 1;
        else if (!plain && arris && ly === 0 && (arris > 1 || hash(cell, j, seed + 1) > 0.6)) t += 1;
        else if (!plain && big && lx === sw - 2 && ly > 0 && ly < bh - 2 && hash(cell, j, seed + 2) > 0.5) t += 1;
      }
      const c = idx(R, Math.min(top, t + (sh ? sh(x, y) : 0)));
      img.px(x, y, c);
      if (cen) { const i = y * img.w + x; cen.x[i] = mx; cen.y[i] = my; cen.c[i] = img.d[i] >>> 0; cen.j[i] = joint ? 1 : 0; }
    }
  }
}
export const coursedT = (img, x, y, w, h, R, o = {}) => stone(img, x, y, w, h, R, { bh: 10, bw: 19, ...o });
export const dressedT = (img, x, y, w, h, R, o = {}) => stone(img, x, y, w, h, R, { bh: 16, bw: 32, regular: true, arris: 2, weather: 0.16, vary: 2, ...o });

// ---------------------------------------------------------------- limewash
// Lime over daub between the timbers. limewash() lays the coat, one tone, and remembers where (MODE.lime); once the
// room is up, panels() models each panel the timbers have left (a flood fill of the coat still showing):
//  - it is recessed: a px of shade under the rail over it and beside whatever stands proud on its east (a post, a
//    window's frame), the moon being upper right; the rail under it has its own lit top;
//  - its foot and its corners are grimed a half step darker (the half steps are ENV.limeH / creamH), and some panels
//    were limed again later, a half step paler than their neighbours;
//  - tannin runs only from a sill's ends or a rail's joint, tapered, a few to a wall;
//  - a few large flakes, low in the panel or at a window's corner, the laths showing in the biggest; and off one
//    window corner in a few a stress crack runs up and out.
const LIMEK = new Map([[A.linen, 1], [F.cream, 2]]);
const HALF = { 1: [A.linen, E.limeH], 2: [F.cream, E.creamH] };
function limeOf(img) { if (!MODE.lime) return null; let m = MODE.lime.get(img); if (!m) { m = { k: new Uint8Array(img.w * img.h), b: new Uint8Array(img.w * img.h), c: new Uint32Array(img.w * img.h) }; MODE.lime.set(img, m); } return m; }
export function markLime(img, x, y, R, b) { const m = limeOf(img), k = LIMEK.get(R); if (!m || !k || x < 0 || y < 0 || x >= img.w || y >= img.h) return; const i = y * img.w + x; m.k[i] = k; m.b[i] = Math.round(b * 2); m.c[i] = img.d[i] >>> 0; }
// a tone in half steps: 2b is the ramp's step b, 2b + 1 the half step over it
const halfTone = (k, h2) => { const [R, RH] = HALF[k]; return h2 & 1 ? RH[Math.max(0, Math.min(RH.length - 1, (h2 - 1) >> 1))] : R[Math.max(0, Math.min(R.length - 1, h2 >> 1))]; };
export function limewash(img, x, y, w, h, R, seed = 0, b = 1) {
  x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); if (w <= 0 || h <= 0) return;
  const kk = LIMEK.get(R), c = kk ? halfTone(kk, Math.round(b * 2)) : idx(R, b);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { img.px(x + k, y + j, c); markLime(img, x + k, y + j, R, b); }
}
const FLAKE = [
  ['.xxxx....', 'xxxxxxx..', '.xxxxxxxx', '...xxxx..'],
  ['..xxxxxx...', '.xxLLLLxx..', 'xxxxxxxxxx.', '.xLLLLLLxxx', '..xxxxxx...'],
  ['.xxxxxx..', 'xxLLLLLxx', 'xxxxxxxxx', '.xxLLLLx.', '...xxx...'],
  ['..xxxxx.', '.xxxxxxx', 'xxxxxxx.', '.xxxx...'],
].map((rows) => ({ rows, w: rows[0].length, h: rows.length }));
export function panels(P, img = P.back) {
  const m = MODE.lime && MODE.lime.get(img); if (!m) return;
  const Wd = img.w, Ht = img.h, N = Wd * Ht, lab = new Int32Array(N).fill(-1), live = (i) => m.k[i] && m.c[i] === img.d[i] >>> 0;
  const wins = P.wins || [], stack = new Int32Array(N), qof = new Int32Array(N); let id = 0;
  for (let s0 = 0; s0 < N; s0++) {
    if (lab[s0] >= 0 || !live(s0)) continue;
    // the panel: everything of the coat joined to this px
    let sp = 0, n = 0, x0 = Wd, y0 = Ht, x1 = -1, y1 = -1; const px = []; stack[sp++] = s0; lab[s0] = id;
    while (sp) { const i = stack[--sp], x = i % Wd, y = (i / Wd) | 0; qof[i] = px.length; px.push(i); n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (const q of [x > 0 ? i - 1 : -1, x < Wd - 1 ? i + 1 : -1, y > 0 ? i - Wd : -1, y < Ht - 1 ? i + Wd : -1]) if (q >= 0 && lab[q] < 0 && live(q) && m.k[q] === m.k[s0]) { lab[q] = id; stack[sp++] = q; } }
    const me = id++, k = m.k[s0], b2 = m.b[s0], pw = x1 - x0 + 1, ph = y1 - y0 + 1; if (n < 40 || pw < 5 || ph < 6) continue;
    const inP = (x, y) => x >= 0 && y >= 0 && x < Wd && y < Ht && lab[y * Wd + x] === me;
    const tone = (h2) => halfTone(k, h2);
    const seed = x0 * 31 + y0 * 7, relime = hash(x0, y0, 61) < 0.3 ? 1 : 0, T = new Int8Array(n);
    // the coat, its grime. Out of doors: the street's splash, and only on the lowest framed storey (the panel's foot
    // within a storey of the street): the last 4 to 8 rows, half a step, solid at the foot and thinning upward in
    // specks. Indoors: no splash but soot, under the ceiling (deeper the higher the panel stands) and in a plume over
    // the hearth and each candle (P.soot: [x, y, r]). Everywhere: the four corners.
    const sd = (x0 * 13 + y0) % 997, fly = P.FLY ?? Ht, indoor = !!P.indoor;
    const splash = !indoor && ph > 14 && fly - y1 <= 110 ? 4 + Math.floor(hash(x0, y0, 60) * 5) : 0;
    const sootD = indoor ? 2 + Math.round(5 * Math.max(0, 1 - (y0 / fly) * 1.4)) : 0;
    const plume = (x, y) => { let g = 0; for (const [sx, sy, r] of P.soot || []) { const dy = sy - y; if (dy <= 0 || dy > r * 4) continue;
      const dx = Math.abs(x - sx), hw = r * (0.45 + dy / (r * 5)); if (dx >= hw) continue;
      if ((dy < r * 1.2 && dx < r * 0.35) || hash(x >> 1, y, 68 + sd) < (1 - dy / (r * 4)) * (1 - dx / hw) * 0.9) g++; } return Math.min(g, 2); };
    px.forEach((i, q) => { const x = i % Wd, y = (i / Wd) | 0, foot = y1 - y; let g = 0;
      if (splash && (foot < splash / 2 || (foot < splash && hash(x >> 1, y, 65 + sd) < 0.45 * (splash - foot) / (splash / 2)))) g = 1;
      if (indoor) { const e = sootD + (vnoise(x / 7, sd, 67) - 0.5) * 3, top = y - y0; if (top < e) g = top < e - 3 && y0 < fly * 0.4 ? 2 : 1; g = Math.min(2, g + plume(x, y)); }
      const cx = Math.min(x - x0, x1 - x), cy = Math.min(y - y0, y1 - y); if (cx < 6 && cy < 6 && cx + cy < 7) g = Math.max(g, 1);
      T[q] = b2 + relime - g; });
    const set = (x, y, d) => { if (inP(x, y)) T[qof[y * Wd + x]] = d; };
    const add = (x, y, d) => { if (inP(x, y)) T[qof[y * Wd + x]] += d; };
    // what lies in this panel: the windows whose frame it wraps
    const wn = wins.filter(([wx, wy, ww, wh]) => wx > x0 - 3 && wx + ww < x1 + 3 && wy > y0 - 3 && wy + wh < y1 + 4);
    // tannin: from a sill's ends, else from the rail's joint at a top corner; at most two to a panel
    let runs = 0; const runDown = (sx, sy, len) => { if (runs >= 2) return; runs++; for (let j = 0; j < len; j++) { const wdt = j < len * 0.4 ? 2 : 1, gap = j > len * 0.75 && j < len * 0.75 + 2; if (gap) continue; for (let c = 0; c < wdt; c++) add(sx + c, sy + j, -1); } };
    for (const [wx, wy, ww, wh] of wn) { const sy = wy + wh + 1; if (hash(wx, wy, 64) < 0.55) runDown(wx + 1, sy, 8 + Math.floor(hash(wx, wy, 65) * 9)); if (hash(wx, wy, 66) < 0.4) runDown(wx + ww - 3, sy, 6 + Math.floor(hash(wx, wy, 67) * 8)); }
    if (!wn.length && ph > 20 && hash(x0, y0, 68) < 0.35) runDown(hash(x0, y0, 69) < 0.5 ? x0 + 1 : x1 - 2, y0 + 1, 7 + Math.floor(hash(x0, y0, 70) * 10));
    // flakes: one low in a big panel, one at a window's lower corner; the laths in the largest
    const flake = (fx, fy, F) => { for (let j = 0; j < F.h; j++) for (let i = 0; i < F.w; i++) { const ch = F.rows[j][i]; if (ch === '.') continue; if (!inP(fx + i, fy + j) || !inP(fx + i, fy + j + 1)) return; }
      for (let j = 0; j < F.h; j++) for (let i = 0; i < F.w; i++) { const ch = F.rows[j][i]; if (ch === '.') continue; const up = j > 0 && F.rows[j - 1][i] !== '.'; set(fx + i, fy + j, ch === 'L' ? 99 : up ? b2 - 1 : b2 - 2); }
      for (let i = 0; i < F.w; i++) { let last = -1; for (let j = 0; j < F.h; j++) if (F.rows[j][i] !== '.') last = j; if (last >= 0) set(fx + i, fy + last + 1, b2 + 1 + relime); } };
    if (pw > 22 && ph > 26 && hash(x0, y0, 71) < 0.4) { const F = FLAKE[Math.floor(hash(x0, y0, 72) * FLAKE.length)], left = hash(x0, y0, 73) < 0.5; flake(left ? x0 + 3 : x1 - F.w - 2, y1 - F.h - 3 - Math.floor(hash(x0, y0, 74) * 4), F); }
    for (const [wx, wy, ww, wh] of wn) if (hash(wx, wy, 75) < 0.35) { const F = FLAKE[hash(wx, wy, 76) < 0.5 ? 0 : 3], right = hash(wx, wy, 77) < 0.5; flake(right ? wx + ww + 1 : wx - F.w - 1, wy + wh - F.h - 2, F); }
    // a stress crack up and out from a window's upper corner, a px of light along its under side
    for (const [wx, wy, ww] of wn) if (hash(wx, wy, 78) < 0.3) { const right = hash(wx, wy, 79) < 0.5, dir = right ? 1 : -1, len = 8 + Math.floor(hash(wx, wy, 80) * 7); let cx = right ? wx + ww : wx - 1, cy = wy - 1;
      const pts = []; for (let j = 0; j < len; j++) { if (!inP(cx, cy)) break; pts.push([cx, cy]); cy -= 1; if (hash(j, wx, 81) < 0.6) cx += dir; }
      const on = new Set(pts.map(([a, c]) => a + ',' + c)); for (const [a, c] of pts) { set(a, c, b2 - 2); if (!on.has(a + ',' + (c + 1))) set(a, c + 1, b2 + 1 + relime); } }
    // recessed: the shade under whatever is over the panel and beside whatever stands proud on its east
    px.forEach((i, q) => { if (T[q] === 99) return; const x = i % Wd, y = (i / Wd) | 0; if (!inP(x, y - 1) || !inP(x + 1, y)) T[q] = Math.min(T[q], b2 + relime - 2); });
    px.forEach((i, q) => { img.d[i] = T[q] === 99 ? W[2] : tone(T[q]); });
    px.forEach((i, q) => { if (T[q] === 99 && i + Wd < N && lab[i + Wd] === me && T[qof[i + Wd]] !== 99) img.d[i + Wd] = W[1]; });
  }
}

// ---------------------------------------------------------------- oak
// Grain along a timber: long darker runs at a few depths, never a lattice; a check (a split) on some, its upper lip
// lit. Laid over a beam (along) or a post (down) that the kit has already shaded.
export function grain(img, x, y, w, h, R, i, along = true, seed = 0) {
  const L = along ? w : h, D = along ? h : w; if (L < 10 || D < 3) return;
  for (let d = 1; d < D - 1; d++) {
    let a = Math.floor(hash(d, seed, 41) * 9);
    while (a < L - 2) { const run = 5 + Math.floor(hash(a, d, seed + 42) * 16), gap = 4 + Math.floor(hash(a, d, seed + 43) * 14); if (hash(a, d, seed + 44) > 0.45 && Math.min(L - 1, a + run) - a >= 3) for (let s = a; s < Math.min(L - 1, a + run); s++) along ? img.px(x + s, y + d, idx(R, i - 1)) : img.px(x + d, y + s, idx(R, i - 1)); a += run + gap; }
  }
  if (D >= 4 && L >= 24 && hash(x, y, seed + 45) > 0.4) { const a = 4 + Math.floor(hash(x, y, seed + 46) * (L - 16)), len = 6 + Math.floor(hash(x, y, seed + 47) * 7), d = 1 + Math.floor(hash(x, y, seed + 48) * (D - 2));
    for (let s = a; s < a + len; s++) { if (along) { img.px(x + s, y + d, idx(R, i - 2)); if (d > 1) img.px(x + s, y + d - 1, idx(R, i + 1)); } else { img.px(x + d, y + s, idx(R, i - 2)); if (d < D - 2) img.px(x + d + 1, y + s, idx(R, i + 1)); } } }
}

// ---------------------------------------------------------------- the street in section
// Two courses, then the made ground. On top the setts: blocks of varied width (each picked by its own hash, so the
// street never repeats), crowned, their crowns lit and the moon's shoulder on the east of each, their feet sunk in
// sand; some sunk a little, some a shade off. Under them the bedding course: broad flat stones, quiet (two tones), so
// the eye stays on the walk line. Then the made ground: rubble packed tight, stone against stone with dark earth in the
// gaps, the big ones lying together and the small ones together, an old brick, a flint; darker as it goes down.
// worn(x): setts polished by feet (their crowns a step brighter). puddles: [[x, w]]: rain lying in sunk setts, seen
// edge on: a line of sky along the crown, the wet stone under it a step darker.
export function setts(P, x0 = 0, x1 = P.W, o = {}) {
  const t = P.tiles, y0 = P.FLY, H = P.H, seed = o.seed || 0, sand = F.cream;
  let a = x0, k = 0; const edge = new Int16Array(x1 - x0), wid = new Int16Array(x1 - x0), num = new Int16Array(x1 - x0);
  while (a < x1) { const ww = 6 + Math.floor(hash(k, seed, 91) * 7); for (let i = 0; i < ww && a + i < x1; i++) { edge[a + i - x0] = i; wid[a + i - x0] = ww; num[a + i - x0] = k; } a += ww; k++; }
  const wet = (x) => (o.puddles || []).some(([px, pw]) => x >= px && x < px + pw);
  for (let x = x0; x < x1; x++) {
    const l = edge[x - x0], ww = wid[x - x0], n = num[x - x0], hv = hash(n, 0, 90 + seed), worn = o.worn && o.worn(x), w8 = wet(x);
    const tone = (hv < 0.12 ? 3 : hv > 0.9 ? 5 : 4) - (w8 ? 1 : 0), sunk = w8 || (!worn && hash(n, 1, 90 + seed) > 0.86) ? 1 : 0, joint = l === ww - 1;
    for (let j = 0; j < 7; j++) {
      let c;
      if (joint) c = j === 0 ? (w8 ? E.sky[5] : sand[1]) : j < 3 ? S[1] : S[0];
      else if (j < sunk) c = w8 ? (hash(x >> 2, 3, seed) > 0.75 ? E.sky[6] : E.sky[5]) : sand[1];
      else {
        const jj = j - sunk, crown = jj === 0 && l > 0 && l < ww - 2, east = l === ww - 2 && jj > 0 && jj < 4, west = l === 0 && jj > 0;
        c = idx(S, crown ? tone + (worn ? 2 : 1) : jj === 0 ? tone : east ? tone + 1 : west ? tone - 1 : jj < 3 ? tone : jj < 5 ? tone - 1 : tone - 2);
      }
      t.px(x, y0 + j, c);
    }
  }
  // the bedding course: a line of sand, then broad flat stones in two tones, their joints a step down
  { let b0 = x0 - Math.floor(hash(seed, 2, 92) * 12), m = 0;
    while (b0 < x1) { const bw = 14 + Math.floor(hash(m, seed, 93) * 11), tn = hash(m, seed, 94) > 0.7 ? 2 : 1;
      for (let x = Math.max(b0, x0); x < Math.min(b0 + bw, x1); x++) { const l = x - b0;
        t.px(x, y0 + 7, hash(x >> 1, 7, seed) > 0.62 ? sand[1] : sand[0]);
        for (let j = 8; j < 13; j++) t.px(x, y0 + j, l === bw - 1 || j === 12 ? S[0] : idx(S, j === 8 && l > 0 && l < bw - 2 ? tn + 1 : tn)); }
      b0 += bw; m++; } }
  // the made ground: rubble packed tight, laid top-down so each stone sits in the room the others left
  const top = y0 + 13, GH = H - top, GW = x1 - x0; if (GH <= 0) return;
  const occ = new Uint8Array(GW * GH), r = rng(7919 + seed * 131 + x0);
  for (let y = 0; y < GH; y++) for (let x = x0; x < x1; x++) t.px(x, top + y, y > 15 ? F.black[0] : ER[0]);
  for (let yy = 0; yy < GH; yy++) for (let xx = 0; xx < GW; xx++) {
    if (occ[yy * GW + xx]) continue;
    const big = vnoise((x0 + xx) / 41, yy / 9, 51 + seed) > 0.52, deep = yy / GH;
    // heights spread wide (and a stone's own, not its row's), so no bed line runs on: rubble, not courses
    let sw = big ? 8 + Math.floor(r() * 9) : 3 + Math.floor(r() * 6), shh = big ? 4 + Math.floor(r() * 5) : 2 + Math.floor(r() * 4);
    let run = 0; while (run < sw && xx + run < GW && !occ[yy * GW + xx + run]) run++; sw = run;
    if (sw < 3) { occ[yy * GW + xx] = 1; continue; }
    for (let j = 1; j < shh; j++) { if (yy + j >= GH) { shh = j; break; } let ok = true; for (let i = 0; i < sw; i++) if (occ[(yy + j) * GW + xx + i]) { ok = false; break; } if (!ok) { shh = j; break; } }
    const brick = r() < 0.02, flint = !brick && r() < 0.1, tn = deep < 0.45 ? 2 : 1, base = brick ? 1 : flint ? 0 : tn;
    for (let j = 0; j <= shh && yy + j < GH; j++) for (let i = 0; i <= sw && xx + i < GW; i++) {
      occ[(yy + j) * GW + xx + i] = 1; if (j === shh || i === sw) continue;
      const cut = !brick && ((j === 0 && i === 0) || (j === shh - 1 && i === sw - 1) || (shh > 3 && j === shh - 1 && i === 0)); if (cut) continue;
      const lit = j === 0 && i > 0 && !flint, foot = j === shh - 1 || i === 0;
      t.px(x0 + xx + i, top + yy + j, brick ? idx(CL, lit ? base + 1 : foot ? base - 1 : base) : flint ? (lit || (i === sw - 2 && j === 1) ? S[2] : S[0]) : idx(S, lit ? base + 1 : foot ? base - 1 : base));
    }
  }
}

// ---------------------------------------------------------------- slates and tiles
// A roof's field seen from the street: courses of slates (or clay tiles, R = the apron ramp) of uneven width. Each
// course lies under the tail of the one above: its top row in that course's shadow, a second row half in it; the joints
// between slates show only on the exposed face below; the thick lower edge catches the moon on about half, and some
// slates hang a px lower than their neighbours, so the course's edge is never ruled. The upper courses a step lighter.
// Moss grows in cushions over the laps of the lowest courses; now and then a slate has slipped and shows the batten.
// (x, y) is the left end of the eaves line; the field rises h; o.hip draws the ends in. Laid into img directly.
// Clay is laid as pantiles (pantiles()), not as slates in a clay colour, which read as brick.
const MOSS = [['...xxxx...', '.xxxxxxxx.', 'xxxxxxxxxxx', '.xxxxxxxxx.'], ['..xxx....', '.xxxxxx..', 'xxxxxxxxx', 'xxxxxxxx.', '..xxxx...'], ['.xxxxx.', 'xxxxxxx', '.xxxxx.'], ['....xx....', '..xxxxxx..', '.xxxxxxxxx', 'xxxxxxxxxxx', '.xxxxxxxxx.']].map((rows) => ({ rows, w: Math.max(...rows.map((r) => r.length)), h: rows.length }));
// Clay pantiles: each tile an S in section, so they lie in columns up the roof (a tile laps the one beside it, not the
// joint below, as slates and bricks do). Across a tile: the trough, the roll's west flank turned from the moon, its east
// flank lit, the whole exposed height, so the rolls line up as ribs; no seam is drawn between tiles (a seam ruled up the
// roof reads as brick). The course above casts its shadow across the rolls under it, so the courses read too, and the
// troughs run on under it; each roll's lip is lit. A column's width (7..9) holds all the way up; a course now and then
// slips a px sideways, about one tile in eight is a shade off, and the upper courses lighten tile by tile.
function pantiles(img, x, y, w, h, R, o, seed) {
  const ch = 5, top = R.length - 1, cols = [];
  for (let a = -((seed * 3) % 8), n = 0; a < w + 10; n++) { const sw = 7 + Math.floor(hash(n, seed, 61) * 3); cols.push([a, sw, n]); a += sw; }
  const at = (k, c) => { const sh = hash(c, seed, 62) > 0.78 ? 1 : 0; for (const [a, sw, n] of cols) if (k - sh < a + sw) return [n, k - sh - a, sw]; return [0, 0, 8]; };
  // the upper courses lighter by the tile, not by a ruled line: across a band each tile is lighter the more likely
  // the higher its course; about one tile in eight is a shade off, either way
  const base = (n, c) => { const hv = hash(n, c, seed + 63), jc = (c * ch + ch / 2) / h, p = Math.max(0, Math.min(1, (0.46 - jc) / 0.24));
    return 2 + (hash(n, c, seed + 64) < p ? 1 : 0) + (hv > 0.93 ? -1 : hv < 0.05 ? 1 : 0); };
  for (let j = 0; j < h; j++) {
    const yy = y - h + j, c = Math.floor(j / ch), lj = j % ch, inset = o.hip ? Math.round((1 - j / h) * o.hip) : 0;
    for (let k = inset; k < w - inset; k++) {
      // ribs: the west flank in shade and the east flank lit the whole exposed height, so they line up course on
      // course; under the course above, its shadow lies across the rolls only (the troughs run on); the nose's lip lit
      const [n, lk, sw] = at(k, c), u = lk / (sw - 1), roll = u > 0.2 && u < 0.92; let t = base(n, c);
      if (lj === 0) t = roll ? t - 1 : t;
      else if (u > 0.2 && u <= 0.42) t -= 1;
      else if (u > 0.62 && u < 0.92) t += 1;
      else if (lj === ch - 1 && u > 0.42) t += 1;
      if (hash(n, c, seed + 53) > 0.996 && j > h * 0.2 && lj > 0 && lj < ch - 1) { img.px(x + k, yy, lj === 2 ? W[1] : idx(R, 0)); continue; }
      img.px(x + k, yy, idx(R, Math.max(1, Math.min(t, top))));
    }
  }
}
export function slates(img, x, y, w, h, R, o = {}) {
  const ch = o.clay ? 5 : 6, seed = o.seed ?? x, top = R.length - 1, odd = o.clay ? [0.975, 0.025] : [0.94, 0.05];
  // each course's slates: widths 8..12 from a hash, so no two courses share a joint rhythm
  const at = (k, c) => { let a = -((c * 5 + seed) % 7), n = 0; for (;;) { const sw = 8 + Math.floor(hash(n, c, seed + 51) * 5); if (k < a + sw) return [n, k - a, sw]; a += sw; n++; } };
  const face = (n, c, j) => { const hv = hash(n, c, seed); let t = j < h * 0.34 ? 3 : 2; if (hv > odd[0]) t -= 1; else if (hv < odd[1]) t += 1; return t; };
  if (o.clay) pantiles(img, x, y, w, h, R, o, seed);
  else for (let j = 0; j < h; j++) {
    const yy = y - h + j, c = Math.floor(j / ch), lj = j % ch, inset = o.hip ? Math.round((1 - j / h) * o.hip) : 0;
    for (let k = inset; k < w - inset; k++) {
      const [n, lk, sw] = at(k, c); let t = face(n, c, j);
      if (lj === 0 && c > 0) {
        // the course above: a slate that hangs low lays its edge here; otherwise its shadow
        const [n2] = at(k, c - 1); if (hash(n2, c - 1, seed + 55) > 0.62) { const t2 = face(n2, c - 1, j - 1); img.px(x + k, yy, idx(R, Math.min(top, hash(n2, c - 1, seed + 52) > 0.45 ? t2 + 1 : t2))); continue; }
        t = 1;
      } else if (lj === 0) t = 1;
      else if (lj === 1) t -= 1;
      else if (lk === sw - 1 && lj < ch - 1) t -= 1;
      else if (lj === ch - 1 && lk < sw - 1 && hash(n, c, seed + 52) > 0.45) t += 1;
      // a slipped slate: the hole, the batten across it
      if (hash(n, c, seed + 53) > 0.994 && j > h * 0.2 && lk < sw - 1 && lj > 0) { img.px(x + k, yy, lj === 2 ? W[1] : idx(R, 0)); continue; }
      img.px(x + k, yy, idx(R, Math.max(0, Math.min(t, top))));
    }
  }
  if (!o.moss) return;
  // moss on the laps of the lowest courses: authored cushions, lit on their tops
  const r = rng(seed * 13 + 7), cush = F.olive, nM = Math.max(1, Math.round(w / 70)), on = (m, j, k) => j >= 0 && j < m.h && (m.rows[j][k] || '.') === 'x';
  for (let i = 0; i < nM; i++) {
    const m = MOSS[Math.floor(r() * MOSS.length)], mx = Math.floor(r() * (w - m.w - 4)) + 2, c = Math.floor(r() * 2), my = y - c * ch - m.h + 2;
    for (let j = 0; j < m.h; j++) for (let k = 0; k < m.w; k++) if (on(m, j, k)) img.px(x + mx + k, my + j, cush[!on(m, j - 1, k) ? 3 : !on(m, j + 1, k) ? 1 : !on(m, j, k - 1) ? 1 : hash(mx + k, j, seed + 54) > 0.8 && j > 1 ? 1 : 2]);
  }
}

// ---------------------------------------------------------------- age
// Rain off a ledge: it runs down the face in streaks clustered under the drips (a string course's ends, a parapet's
// corners, a gargoyle), each streak 2 to 4 px wide, tapering, broken near its foot; and along the face just under the
// ledge, where the rain beats, a band washed a step paler. Only on stone that stone() laid and nothing stands in front
// of (the scaffold, its poles, a tree keep their own tones). drips: x of each drip; y: the ledge's underside.
const TAPER = [[1, 0.8, 0.55], [1, 0.9, 0.7, 0.4], [0.7, 1, 0.6], [1, 0.65]];
const bare = (P, x, y) => !(P.tiles.get(x, y) >>> 24) && !(P.front.get(x, y) >>> 24) && !!stoneAt(P.back, x, y);
// Weathering where the building makes it: pits a step down, in pairs (never a lone px), on bare stone and never in a
// joint, in a band from row y for depth rows; dens(t) is the chance of a pair at t (0 at y, 1 at the band's far edge).
export function weather(P, x0, x1, y, depth, seed, dens) {
  const L = P.lm, ok = (x, yy) => bare(P, x, yy) && !jointAt(P.back, x, yy);
  for (let j = 0; j < depth; j++) { const yy = y + j, p = dens(j / depth), o = (yy + seed) & 1;
    for (let x = x0 - o; x < x1; x += 2) { if (hash(x >> 1, yy, 97 + seed) >= p || !ok(x, yy) || !ok(x + 1, yy)) continue; L.add(x, yy, -1); L.add(x + 1, yy, -1);
      if (hash(x, yy, 98 + seed) < 0.25 && ok(x, yy + 1) && ok(x + 1, yy + 1) && j < depth - 1) { const c = hash(x, yy, 99 + seed) < 0.5 ? x : x + 1; L.add(c, yy + 1, -1); } } }
}
export function streaks(P, x0, x1, y, drips, seed = 0, len = 1) {
  const L = P.lm, wet = new Set();
  drips.forEach((dx, n) => {
    const k = 1 + Math.floor(hash(dx, y, seed) * 3);
    for (let i = 0; i < k; i++) {
      const T = TAPER[Math.floor(hash(dx, i, seed + 1) * TAPER.length)], sx = dx + Math.round((hash(dx, i, seed + 2) - 0.5) * 10) + i * 3, full = Math.round((14 + hash(dx, i, seed + 3) * 30) * len);
      T.forEach((f, c) => { const hh = Math.round(full * f), gap = Math.round(hh * 0.72); wet.add(sx + c);
        for (let j = 0; j < hh; j++) { if (j > gap && j < gap + 3) continue; if (bare(P, sx + c, y + j)) L.add(sx + c, y + j, -1); } });
    }
  });
  for (let x = x0; x < x1; x++) { if (wet.has(x)) continue; for (let j = 0; j < 3; j++) if (bare(P, x, y + j)) { L.add(x, y + j, 1); L.keep ||= new Uint8Array(L.w * L.h); L.keep[(y + j) * L.w + x] = 1; } }
  // the stone the water runs over is pitted round each drip, thinning as it goes down
  for (const dx of drips) weather(P, dx - 7, dx + 9, y + 3, Math.round(26 * len), seed + dx, (t) => 0.13 * (1 - t));
}
// Damp risen into the foot of the town's stone walls: whole stones of the lowest course or two, by where their middles
// lie under a tide line that wanders along the street (seeded by the room, so no two rooms share it). Only stone on
// the back layer that is still stone and that nothing stands in front of.
export function riseDamp(P, seed = 0) {
  const y0 = P.FLY, L = P.lm;
  for (let y = y0 - 22; y < y0; y++) for (let x = 0; x < P.W; x++) {
    if (P.tiles.get(x, y) >>> 24 || P.front.get(x, y) >>> 24) continue;
    const st = stoneAt(P.back, x, y); if (!st) continue;
    const tide = 7 + Math.round(9 * vnoise(st[0] / 37, 0, seed + 71));
    if (y0 - st[1] < tide) L.add(x, y, -1);
  }
  // and pitted along the foot, more toward the street
  weather(P, 0, P.W, y0 - 16, 16, seed, (t) => 0.07 * t * t);
}
