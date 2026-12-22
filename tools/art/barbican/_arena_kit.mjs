// The Capstan Bull's arena (the winch-house of the city gate): what its painters share. Everything is painted in ROOM
// pixels (the room is 1280 x 400: its floor line y 368, its walls' inner faces x 16 and 1264, the underside of its vault
// y 32) on a canvas the size of the room, and each piece is cut out of it at the end: so a shadow, a chain or a crack
// runs across from one piece to the next. One light, the upper right. Master ramps only.
import { Img, clamp, hash, fbm, lerp } from '../px.mjs';
import * as F from '../bosses/_forge.mjs';
import { ENV as E, HERO, INK } from '../palette.mjs';
export { Img, clamp, hash, fbm, lerp, F, E, HERO, INK };

export const RW = 1280, RH = 400, FLOOR = 368, TOP = 32;
// the winch-house's stone in half steps: the night stone's ramp with the trouser cloth's four between its lower five
const S = E.stone, T = HERO.trouser;
export const ST = [S[0], T[0], S[1], T[1], S[2], T[2], S[3], T[3], S[4], S[5], S[6], S[7]];
// the same steps of a stone from another quarry (a brown one, for repairs) and of the damp in the recesses
const K = E.bark, D = E.deep;
export const BROWN = [K[0], K[0], K[1], K[1], K[2], K[2], K[3], K[3], K[4], K[4], K[4], K[4]];
export const DEEP = [S[0], D[0], D[0], D[1], D[1], D[2], D[2], D[3], D[3], D[4], D[5], D[5]];
export const OAK = E.wood, IRON = E.iron, RUST = E.earth;
export const at = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];

const IDX = new Map(); ST.forEach((c, i) => IDX.set(c, [ST, i])); DEEP.forEach((c, i) => { if (!IDX.has(c)) IDX.set(c, [DEEP, i]); }); for (const [i, c] of [[2, K[1]], [4, K[2]], [6, K[3]], [8, K[4]]]) IDX.set(c, [BROWN, i]);
// a pixel n half steps down (n < 0: up) its own ramp
export function dk(img, x, y, n = 1) { const c = img.get(x, y); if (!(c >>> 24)) return; const q = IDX.get(c); if (q) { img.px(x, y, at(q[0], q[1] - n)); return; } const r = F.rampOf(c); if (r) img.px(x, y, at(r.R, r.i - Math.sign(n) * Math.max(1, Math.round(Math.abs(n) / 2)))); }
export function dkBox(img, x0, y0, x1, y1, n = 1, ok) { for (let y = Math.max(0, y0 | 0); y < Math.min(img.h, y1); y++) for (let x = Math.max(0, x0 | 0); x < Math.min(img.w, x1); x++) if (!ok || ok(x, y)) dk(img, x, y, n); }

// ---------------------------------------------------------------- masonry, block by block
// The wall is planned before it is painted: courses of their own heights, each block its own width, now and then a great
// one that rises through two courses, so no joint runs far and nothing falls on a grid. o: x0, x1, y0, rows [heights],
// min, max (a block's width), seed, jump (the share of blocks two courses high)
export function plan(o) {
  const out = []; let y = o.y0, held = [];
  o.rows.forEach((h, r) => {
    const next = [], gaps = []; let a = o.x0; for (const [p, q] of held.sort((m, n) => m[0] - n[0])) { if (p > a) gaps.push([a, p]); a = q; } if (a < o.x1) gaps.push([a, o.x1]);
    for (const [g0, g1] of gaps) { let x = g0, n = 0;
      while (x < g1) {
        const u = hash(x, r, o.seed), u2 = hash(x, r, o.seed + 1); let w = Math.round(o.min + (o.max - o.min) * (u < 0.7 ? u * 0.8 : u)); if (x === g0 && g0 === o.x0) w = Math.round(w * (0.35 + u2 * 0.6));
        if (g1 - x - w < o.min * 0.6) w = g1 - x; w = Math.min(w, g1 - x);
        const tall = r + 1 < o.rows.length && u2 < (o.jump ?? 0.08) && w >= o.min && w < o.max * 0.8 && x > g0 && x + w < g1;
        out.push({ x, y, w, h: h + (tall ? o.rows[r + 1] : 0), id: out.length, r, n: n++ }); if (tall) next.push([x, x + w]); x += w; } }
    held = next; y += h; });
  return out;
}
// One dressed block. b: its face's half step on R; o: seed, plain (0..1: how little is cut into it), joint (the joint's
// step), ok(x, y) -> false to leave a pixel. Its arris is lit in runs, never the whole way round; its corners are gone by
// a pixel to three; one block in some is pick-dressed, one in some has shed a flake.
// (A canvas may carry `ids`: which stone each of its pixels is the face of, 0 in a joint. stoneLight reads them.)
let STONE = 0; const mark = (img, x, y, id) => { if (img.ids && x >= 0 && y >= 0 && x < img.w && y < img.h) img.ids[y * img.w + x] = id; };
export const stoneIds = (img) => { img.ids = new Int32Array(img.w * img.h); return img; };
export const mortar = (img, x0, y0, x1, y1) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) mark(img, x, y, 0); };
export function slabId(img, x0, y0, x1, y1) { STONE++; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) mark(img, x, y, STONE); }
export function block(img, s, R, b, o = {}) {
  STONE++;
  const sd = o.seed ?? 1, q = (k) => hash(s.id * 7 + k, s.x + s.y * 3, sd), { x, y, w, h } = s, J = o.joint ?? b - 3, plain = o.plain ?? 0.3;
  const cut = [0, 1, 2, 3].map((k) => { const v = q(k); return v < 0.35 ? 1 : v < 0.7 ? 2 : v < 0.9 ? 3 : 4; }), dip = q(5) < 0.42 ? 1 : 0, dipAt = Math.floor(w * (0.25 + q(6) * 0.5)), dipL = q(7) < 0.5;
  const a0 = Math.floor(q(8) * w * 0.35), a1 = Math.min(w - 1, a0 + 5 + Math.floor(q(9) * w * 0.8)), e0 = 1 + Math.floor(q(10) * h * 0.3), e1 = e0 + 3 + Math.floor(q(11) * h * 0.55), sh0 = Math.floor(q(12) * w * 0.4), sh1 = sh0 + Math.floor(w * (0.4 + q(13) * 0.5));
  const kind = q(14) > plain ? (q(15) < 0.42 ? 'pick' : q(15) < 0.66 ? 'flake' : q(15) < 0.8 ? 'pit' : '') : '';
  const fx = Math.floor(w * (0.3 + q(16) * 0.4)), fy = Math.floor(h * (0.4 + q(17) * 0.25)), fw = Math.floor(w * (0.2 + q(18) * 0.25)), east = q(19) < 0.6;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = x + i, Y = y + j; if (o.ok && !o.ok(X, Y)) continue;
    const top = dip && (dipL ? i < dipAt : i >= dipAt) ? 1 : 0, L = i - 1, T2 = j - top, Rr = w - 1 - i, B = h - 2 - j;
    if (L < 0 || T2 < 0 || B < 0 || L + T2 < cut[0] - 1 || Rr + T2 < cut[1] - 1 || Rr + B < cut[2] - 1 || L + B < cut[3] - 1) { img.px(X, Y, at(R, J + ((L >= 0 && T2 < 0) ? 0.6 : 0))); mark(img, X, Y, 0); continue; }
    let t = b; mark(img, X, Y, STONE);
    if (T2 === 0) t += i >= a0 && i <= a1 ? 2 : 0.4; else if (Rr === 0) t += j >= e0 && j <= e1 ? 1 : 0; else if (B === 0) t -= i >= sh0 && i <= sh1 ? 1 : 0; else if (L === 0) t -= 1;
    else if (kind === 'pick') { const c = Math.floor((i + (j >> 1) * 5) / 4), v = hash(c, j >> 1, s.id + sd); if (v < 0.13 && (j & 1)) t -= 1; }
    else if (kind === 'flake') { const u = east ? w - 1 - i : i, d = u * 0.8 + (h - j) * 1.1 - fw - 2 * hash(i >> 2, s.id, 3); if (d < 0) t -= 1; else if (d < 1.4) t += 1; }
    else if (kind === 'pit') { const u = i - fx, v = j - fy; if (u >= 0 && u < 4 && v >= 0 && v < 2) t -= 1; else if (u >= 0 && u < 3 && v === 2) t += 1; const u3 = i - (fx >> 1), v3 = j - fy + 4; if (u3 >= 0 && u3 < 2 && v3 >= 0 && v3 < 2) t -= 1; }
    img.px(X, Y, at(R, t));
  }
}
// what each block's step is: the wall's light read at its middle (field(cx, cy)), its own step off its neighbours
export function lay(img, blocks, o) { for (const s of blocks) { const v = hash(s.id, s.y, o.seed + 9), lvl = v < 0.2 ? -1 : v > 0.84 ? 1 : 0, br = hash(s.id, s.x, o.seed + 21) < (o.brown ?? 0.05);
  block(img, s, br ? BROWN : o.R || ST, Math.max(br ? 4 : o.least ?? 0, Math.round(o.field(s.x + s.w / 2, s.y + s.h / 2)) + lvl), { seed: o.seed, plain: o.plain, ok: o.ok, joint: o.joint }); } }

// ---------------------------------------------------------------- what age and work have done to it
// damp or soot come down from (x, y): a streak in clusters that narrows
export function run(img, x0, y0, len, w0 = 4, n = 1, seed = 3) { for (let j = 0; j < len; j++) { const w = Math.max(1, Math.round(w0 * (1 - j / len) + hash(j >> 2, x0, seed))), off = Math.round(Math.sin(j * 0.17 + x0) * 1.1); for (let i = 0; i < w; i++) if (hash((x0 + i) >> 1, (y0 + j) >> 2, seed) < 0.86) dk(img, x0 + off + i, y0 + j, n); } }
// a score: a long shallow cut with a lit lip under it, broken and wandering; what a horn or a trace-chain leaves
export function score(img, x0, x1, y, o = {}) { const sd = o.seed ?? 1; for (let x = x0; x < x1; x++) { if (hash(x >> 3, y, sd) < (o.gap ?? 0.18)) continue; const e = Math.min(x - x0, x1 - 1 - x), Y = y + Math.round(Math.sin((x - x0) * 0.035 + sd) * (o.wander ?? 1.6)); dk(img, x, Y, e < 4 ? 1 : o.deep ?? 2); if (e > 3 && hash(x >> 2, y, sd + 5) < 0.6) dk(img, x, Y + 1, -1); } }
// a crack: jagged, forking, dark with a lit lip on the side away from the light
export function crack(img, x, y, ang, len, o = {}) { let px = x, py = y, a = ang; const sd = o.seed ?? 1, w0 = o.w ?? 2;
  for (let k = 0; k < len; k++) { if (k % 4 === 0) a = ang + (hash(k, sd, 1) - 0.5) * (o.jag ?? 1.5); px += Math.cos(a); py += Math.sin(a); const w = k < len * 0.45 ? w0 : 1; for (let i = 0; i < w; i++) dk(img, Math.round(px) + i, Math.round(py), 3); if (k % 7 < 5) dk(img, Math.round(px) - 1, Math.round(py) + 1, -1);
    if (o.fork !== false && k > 5 && k % 9 === 0 && hash(k, sd, 7) < 0.45) crack(img, px, py, a + (hash(k, sd, 8) < 0.5 ? 0.9 : -0.9), Math.round((len - k) * 0.5), { ...o, w: 1, fork: false, seed: sd + k }); } }
// a hole a scaffold pole once stood in
export function putlog(img, x, y, w = 7, h = 8) { for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) { const ed = i < 0 || j < 0 || i >= w || j >= h; if (ed && (i < 0 || i >= w) && (j < 0 || j >= h)) continue; if (ed) { if (j >= h) dk(img, x + i, y + j, -2); else if (i < 0) dk(img, x + i, y + j, -1); else dk(img, x + i, y + j, 1); } else img.px(x + i, y + j, j < 2 || i >= w - 2 ? S[0] : i < 1 ? S[1] : T[0]); } }
// ironwork let into the wall: a bar lit on its top and east, with its shadow thrown down and left on the wall
export function iron(img, x, y, w, h, b = 2, R = IRON) { dkBox(img, x - 2, y + 2, x + w - 1, y + h + 2, 2, (X, Y) => X < x || Y >= y + h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, at(R, b + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (j === h - 1 && h > 2 ? 1 : 0) - (i === 0 && w > 2 ? 1 : 0))); }
export const stud = (img, x, y, b = 3) => { img.px(x, y, at(IRON, b)); img.px(x + 1, y, at(IRON, b + 1)); img.px(x, y + 1, at(IRON, b - 2)); img.px(x + 1, y + 1, at(IRON, b - 1)); };
export const cut = (img, x, y, w, h) => img.crop(x, y, w, h);

// ---------------------------------------------------------------- lamplight
// What a small warm flame does to the stuff round it: near it the night stone turns to its brown at the same step and
// goes up its ramp; oak and iron go up theirs. bands: [[radius, half steps up, warm?], ...] from the inside out; the
// edge of each wanders stone by stone, never dithered. `see(x, y)` false where the light does not reach.
const LS = E.lampstone, WM = [E.earth[0], E.earth[1], E.earth[2], E.earth[2], E.earth[3], LS[2], E.earth[4], LS[3], E.earth[5], LS[4], LS[5], LS[6]];
// one colour, d half steps up its own ramp (warm: across to the brown): also what tools/art/env.mjs candlePools shifts by
export function lampStep(c, d, warm) { const q = IDX.get(c); if (q && q[0] === ST) return at(warm ? WM : ST, q[1] + d); if (q) return at(q[0], q[1] + d); const r = F.rampOf(c); return r ? at(r.R, r.i + (d > 0 ? Math.max(1, Math.round(d / 2)) : 0)) : c; }
// What a small flame does to a wall of dressed stone (never a disc laid over it): it lights stones. Each has its own reach
// toward the flame (jit), so the light's edge steps at every joint; the joints stay dark; the edges of a stone that look at
// the flame take it further out than its face does. o: a, b (how far two steps and one step reach), rim (how far an edge
// is still lit), warm (how far it is the flame's own colour), sy (how much sooner it dies up and down), jit, seed.
// -> { k, warm } for a pixel of a stone's face, or null
export function stoneLight(ids, x, y, lx, ly, o) {
  const id = ids[y * RW + x]; if (!id) return null;
  const dx = x + 0.5 - lx, dy = y + 0.5 - ly, ax = Math.abs(dx), ay = Math.abs(dy) * (o.sy ?? 1), chip = hash(Math.floor((x + y) / 9), id, o.seed) < 0.4 ? 1.5 : 0;
  const d = Math.max(ax, ay, (ax + ay) * 0.74) + (hash(id, 7, o.seed) - 0.5) * (o.jit ?? 14) + chip; if (d > o.rim) return null;
  const nx = x - Math.sign(dx), ny = y - Math.sign(dy), edge = (ax > 3 && nx >= 0 && nx < RW && ids[y * RW + nx] !== id) || (ay > 3 && ny >= 0 && ny < RH && ids[ny * RW + x] !== id);
  const k = d <= o.a ? 2 : d <= o.b ? (edge ? 2 : 1) : edge ? 1 : 0; return k ? { k, warm: d <= o.warm || (edge && d <= o.b) } : null;
}
export function lamplight(img, lx, ly, bands, o = {}) {
  const R = bands[bands.length - 1][0] + 6, src = o.from || img;
  for (let y = Math.max(0, ly - R); y < Math.min(img.h, ly + R); y++) for (let x = Math.max(0, lx - R); x < Math.min(img.w, lx + R); x++) {
    const c = src.get(x, y); if (!(c >>> 24) || (o.see && !o.see(x, y))) continue;
    const dx = x + 0.5 - lx, dy = (y + 0.5 - ly) * (o.sy ?? 1), d = Math.hypot(dx, dy) , b = bands.find((q) => d <= q[0]); if (!b) continue;
    img.px(x, y, lampStep(c, b[1], b[2]));
  }
}
