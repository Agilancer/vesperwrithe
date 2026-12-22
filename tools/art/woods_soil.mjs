// The Gallowswood underfoot. Five earths (512 x 256, seamless both ways), and over them everything that belongs to an edge:
//   turf(s)      what a stretch walks on: a strip 512 long that joins its own end, the walking line on row G (20), what
//                grows on it above, sod, shadow, roots and topsoil under it, broken off raggedly into the earth. src/world.js
//                lays it along a room's ground by the column and shears it down the slopes, so no tile ever shows.
//   face(k, d)   a cut side of an earth, 28 x 256, joined top to bottom; under(k) its roof over a hollow, 512 x 30
//   brow(s, d)   the sod rolled over the corner where the ground drops away
//   buried(..)   what lies in it: stones in families, root systems, and what somebody once put there
// Detail is spent on the edge he walks; the body under it is broad and dark, so the eye rests there. Master ramps only; the
// moon is upper right.
import { Img, hash, rng, clamp } from './px.mjs';
import { mod, idx, EA, GR, ST, BK, RT, MO, OLV, CHAR, ASH, GRAVE, GROT, BONE, DIRT, HEATH, AUT, FOL, EMB } from './woods_kit.mjs';
import { Field, stone, pn } from './woods_ground.mjs';
import { Buf, along, limb, light, tidy, vnoise, TAU } from './woods_forge.mjs';
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI } = Math;
export const TW = 512, TH = 72, G = 20, FH = 256;
const LX = 0.62, LY = -0.78;
const CR = [CHAR[0], CHAR[1], ASH[0], ASH[1], ASH[2], ASH[3], ASH[4]];   // the blight's ground: near-black that leans cool, lit in ash
const SILT = [EA[0], EA[1], EA[2], RT[1], EA[4], RT[2]], ROOT = [EA[0], RT[0], RT[1], RT[1], RT[2], RT[3]];
const SOIL = { 0: EA, 1: EA, 2: EA, rock: GROT, char: CR };

// ---------------------------------------------------------------- blocks on a torus
// (a stone breaks square, not in bubbles: the distance is a leaning box's, not a circle's)
function blocks(W, H, nx, ny, seed) { const cw = W / nx, ch = H / ny;
  const site = (i, j) => { const I = mod(i, nx), J = mod(j, ny); return [(i + 0.5 + (hash(I, J, seed) - 0.5) * 0.8 + (mod(j, 2) ? 0.5 : 0)) * cw, (j + 0.5 + (hash(I, J, seed + 1) - 0.5) * 0.7) * ch, J * nx + I]; };
  return (x, y) => { const ci = floor(x / cw), cj = floor(y / ch); let a = 1e9, b = 1e9, id = 0, ox = 0, oy = 0; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const s = site(ci + i, cj + j), dx = (x - s[0]) / cw, dy = (y - s[1]) / ch, d = max(abs(dx) + abs(dy) * 0.4, abs(dy) + abs(dx) * 0.3); if (d < a) { b = a; a = d; id = s[2]; ox = dx; oy = dy; } else if (d < b) b = d; } return { id, g: (b - a) * min(cw, ch), ox, oy }; }; }

// ---------------------------------------------------------------- the earths
export function fill(kind = 0) {
  const W = TW, H = FH, F = new Field(W, H), sd = 300 + (typeof kind === 'number' ? kind * 41 : kind === 'rock' ? 211 : 293), R = SOIL[kind], r = rng(sd), N = (x, y, a, b, s) => pn(x, y, a, b, W / a, H / b, sd + s);
  if (kind === 'rock') {   // the hill: beds of unlike depth that roll and dip, each broken by its joints into blocks; hairlines in some, the widest joints packed with soil
    const beds = [], J = []; let y = 0; while (y < H) { let h = [11, 15, 22, 31, 40][floor(r() * 5)] + floor(r() * 5); if (H - y - h < 11) h = H - y; beds.push([y, h]); const js = []; let x = r() * 30; const x0 = x; while (x < x0 + W - 14) { js.push([mod(x, W), (r() - 0.5) * 0.9, r()]); x += h * (0.7 + r() * 1.5) + 8; } js.sort((p, q) => p[0] - q[0]); J.push(js); y += h; }
    const roll = (x) => (N(x, 0, 128, 256, 11) - 0.5) * 30 + (N(x, 0, 32, 256, 12) - 0.5) * 9, cut = (x, y) => (N(x, y, 16, 16, 1) - 0.5) * 5 + (N(x, y, 8, 8, 2) - 0.5) * 2.4;
    const at = (x, y) => { const Y = mod(y + roll(x) + cut(x, y), H), k = beds.findIndex(([a, h]) => Y >= a && Y < a + h), [a, h] = beds[k], v = Y - a, X = x + cut(y + 90, x) * 1.2; let i = J[k].length - 1, dl = 1e9, dr = 1e9, op = 0; J[k].forEach(([jx, sl, q], n) => { const d = mod(X - jx - sl * (v - h / 2) + W / 2, W) - W / 2; if (d >= 0 && d < dl) { dl = d; i = n; op = q; } if (d < 0 && -d < dr) dr = -d; }); return { id: k * 97 + i, v, h, dl, dr, op }; };
    const g = Array.from({ length: H }, (_, yy) => Array.from({ length: W }, (_, x) => at(x, yy)));
    for (let yy = 0; yy < H; yy++) for (let x = 0; x < W; x++) { const q = g[yy][x], u = q.dl / max(1, q.dl + q.dr), w = q.v / q.h, h1 = hash(q.id, 3, sd), h2 = hash(q.id, 4, sd); let t = 0.92 + (h1 - 0.5) * 1.2 + (N(x, yy, 64, 32, 7) - 0.5) * 1.1;
      t += (h2 < 0.5 ? (u + (1 - w) * 0.6 > 0.62 + h1 * 0.5 ? 0.7 : 0) : (u * 0.5 + w > 0.75 + h1 * 0.3 ? -0.8 : 0));                       // a face broken into two planes
      if (q.v < 1.2) t += 1.1; else if (q.dr < 1 && h2 > 0.4) t += 0.8; if (q.h - q.v < 1.1) t -= 1.2;
      const wide = q.op > 0.72 ? 2.4 : q.op > 0.3 ? 1 : 0; let c = idx(GROT, clamp(round(t), 0, 3)); if (q.dl < wide) c = q.op > 0.72 ? EA[0] : GROT[0]; else if (q.h - q.v < 0.9 && hash(floor(x / 23), q.id, 8) > 0.35) c = EA[0];
      if (h1 > 0.55 && q.h > 18) { const cr = abs(q.dl - q.h * (0.35 + h2 * 0.5) - (N(x, yy, 16, 8, 21) - 0.5) * 9 - (w - 0.5) * 7 * (h2 - 0.5)); if (cr < 0.6 && w > 0.1 && w < 0.35 + h1 * 0.6) c = GROT[0]; }
      F.set(x, yy, c, 1); }
    F.clean(2); return F.img();
  }
  // earth: broad beds of two tones that wander, and clods only where it crumbles
  const beds = (x, y) => N(x, y, 128, 32, 1) * 0.55 + N(x, y, 64, 32, 2) * 0.3 + N(x, y, 32, 16, 3) * 0.15, loose = (x, y) => N(x, y, 64, 64, 4) * 0.65 + N(x, y, 32, 32, 5) * 0.35;
  const cell = blocks(W, H, 40, 34, sd + 9), site = {}; const toneOf = (id, x, y) => (site[id] ??= [beds(x, y) + (hash(id, 1, sd) - 0.5) * 0.09, loose(x, y) + (hash(id, 2, sd) - 0.5) * 0.12]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const wx = x + (N(x, y, 16, 16, 7) - 0.5) * 12 + (N(x, y, 4, 4, 8) - 0.5) * 3, wy = y + (N(x, y, 16, 8, 9) - 0.5) * 7 + (N(x, y, 4, 4, 10) - 0.5) * 2, c = cell(wx, wy), [b, l] = toneOf(c.id, x, y); let t = b > 0.57 ? 2 : b > 0.4 ? 1 : 0; if (kind === 'char') t = b > 0.6 ? 2 : b > 0.36 ? 1 : 0;
    if (l > 0.56) { const e = c.ox * LX + c.oy * LY; if (c.g < 1.3 && e < 0) t -= 1; else if (c.g < 2.6 && e > 0.2) t += 1; } F.set(x, y, R[clamp(t, 0, 3)], 1); }
  // a clod: a short lit shoulder turned to the moon, its own shade under it (a mark of the brush, never an outline)
  const n = { 0: 520, 1: 420, 2: 240, char: 420 }[kind];
  for (let k = 0; k < n; k++) { const x = r() * W, y = r() * H; if (loose(x, y) < 0.5 + r() * 0.14) continue; const w = 3 + floor(r() * r() * 9), hgt = 1 + floor(w * 0.35), up = beds(x, y) > 0.5 ? 1 : 0;
    for (let i = 0; i <= w; i++) { const u = i / w, yy = y - sin(u * PI * 0.8 + 0.3) * hgt; F.set(x + i, yy, R[(u > 0.45 && w > 4 ? 3 : 2) - (up ? 0 : u < 0.3 ? 1 : 0)], 1); if (w > 4) { F.set(x + i, yy + 1, R[2 - (u < 0.4 ? 1 : 0)], 1); F.set(x + i - 1, y + 2 - (u > 0.7 ? 1 : 0), R[0], 1); } } }
  if (kind === 2) for (let k = 0; k < 90; k++) { const x0 = r() * W, y0 = floor(r() * 26) * (H / 26) + r() * 4, L = 16 + r() * 70, ph = r() * TAU; for (let i = 0; i < L; i++) { const y = y0 + sin(i / 26 + ph) * 1.6; F.set(x0 + i, y, EA[i > L * 0.4 ? 3 : 2], 1); if (i > 5 && i < L - 7) F.set(x0 + i, y + 1, R[0], 1); } }   // silt laid down flood by flood
  if (kind === 'char') for (let k = 0; k < 46; k++) { const x0 = r() * W, y0 = r() * H, L = 8 + r() * 34, ph = r() * TAU; for (let i = 0; i < L; i++) { const y = y0 + sin(i / 11 + ph) * 1.4, th = sin(i / L * PI) > 0.55 ? 2 : 1; for (let j = 0; j < th; j++) F.set(x0 + i, y + j, j ? CR[3] : CR[i > L * 0.5 ? 5 : 4], 1); F.set(x0 + i, y + th, CR[0], 1); } }   // ash in its lenses
  // stones, in families: one big, its lesser kin about it
  const fam = { 0: 11, 1: 7, 2: 15, char: 7 }[kind], used = [];
  for (let k = 0, tr = 0; k < fam && tr < 400; tr++) { const cx = r() * W, cy = r() * H; if (used.some(([a, b]) => { const dx = abs(mod(cx - a + W / 2, W) - W / 2), dy = abs(mod(cy - b + H / 2, H) - H / 2); return hypot(dx, dy) < 58; })) continue; used.push([cx, cy]); k++;
    const m = 3 + floor(r() * 4), q = r(), RR = kind === 'char' ? CR : q < 0.75 ? GROT : ST; let a = r() * TAU, d = 0, big = kind === 2 ? 7 + r() * 4 : 8 + r() * 7;
    for (let i = 0; i < m; i++) { const rx = i ? big * (0.28 + r() * 0.34) : big, ry = rx * (0.55 + r() * 0.2); stone(F, cx + cos(a) * d, cy + sin(a) * d * 0.55, rx, ry, sd * 7 + k * 31 + i, { R: RR, b: kind === 'char' ? 2 : 1, max: kind === 'char' ? 4 : 2, sh: R[0], round: kind === 2 && i > 0, n: i ? undefined : 7 }); a += 1.4 + r() * 1.6; d = big * (0.95 + r() * 0.7); } }
  F.clean(2); const img = F.img();
  // roots, deep in the oakwood and dying back elsewhere
  const B = new Buf(W, H, true), nr = { 0: 3, 1: 9, 2: 2, char: 3 }[kind]; for (let k = 0; k < nr; k++) { const x = r() * W, y = 20 + r() * (H - 90), d = r() < 0.5 ? 1 : -1, P = limb(B, r, { x, y, ang: PI / 2 - d * (0.7 + r() * 0.5), r: 1.6 + r() * (kind === 1 ? 2.6 : 1), r1: 0.5, len: 40 + r() * 50, gnarl: 0.6, kink: [0.5, 15], tex: 'all', stop: (a, b) => b > H - 6 }); for (let j = 0; j < 3; j++) { const q = P[floor(P.length * (0.25 + j * 0.2))]; if (q) limb(B, r, { x: q[0], y: q[1], ang: q[3] + (j & 1 ? 0.8 : -0.8), r: q[2] * 0.6, r1: 0.4, len: 12 + r() * 20, gnarl: 0.6, tex: 'all', parent: P.id, collar: 2, stop: (a, b) => b > H - 6 }); } }
  light(B, img, { all: { R: kind === 'char' ? [CHAR[0], CHAR[1], CHAR[2], CR[3]] : [EA[0], RT[0], RT[1], EA[3]], b: 1.3, amp: 1.8 } }); return tidy(img, true);
}

// ---------------------------------------------------------------- a strip that joins its own end
class Run { constructor(w, h) { this.w = w; this.h = h; this.img = new Img(w, h); this.k = new Uint8Array(w * h); this.f = 0; }
  set(x, y, c, k = 1) { y = round(y); if (y < 0 || y >= this.h) return; x = mod(round(x), this.w); this.img.px(x, y, c); this.k[y * this.w + x] = k; }
  kind(x, y) { y = round(y); return y < 0 || y >= this.h ? 0 : this.k[y * this.w + mod(round(x), this.w)]; }
  get(x, y) { y = round(y); return y < 0 || y >= this.h ? 0 : this.img.d[y * this.w + mod(round(x), this.w)]; } }
// one blade: from (x, y) up (or down, h < 0) by h, bowed by lean at its tip, w wide at its foot, its tones up its length
const blade = (S, x, y, h, lean, w, C) => { const n = abs(h), s = h < 0 ? 1 : -1; for (let j = 0; j < n; j++) { const t = j / max(1, n - 1), X = round(x + lean * t * t), ww = t < 0.45 ? w : 1, c = C[min(C.length - 1, floor(t * C.length))]; for (let i = 0; i < ww; i++) S.set(X + i, y + s * j, i && C.length > 1 ? C[min(C.length - 1, floor(t * C.length) + 1)] : c, 9); } };
// a tuft: its back blades dark, then its own, the ones to the moon's side lit; hgt its tallest
function tuft(S, r, x, y, hgt, w, R, o = {}) { const n = max(3, round(w / (o.sp ?? 1.7))), L = []; for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1 + (r() - 0.5) * 0.3; L.push([u, r()]); } L.sort((a, b) => a[1] - b[1]);
  for (const [u, q] of L) { const back = q < 0.35, h = max(2, round(hgt * (1 - abs(u) * 0.5) * (0.6 + r() * 0.45) * (back ? 1.1 : 0.9))), lean = u * hgt * 0.42 + (o.wind ?? 1.2) * hgt / 9 + (r() - 0.5) * 2, b = o.b ?? 2, C = back ? [R[max(0, b - 1)], R[b - 1 < 0 ? 0 : b - 1], R[b]] : u > -0.1 ? [R[b], idx(R, b + 1), idx(R, b + 2)] : [R[max(0, b - 1)], R[b], idx(R, b + 1)]; blade(S, x + u * w / 2, y, h, lean, h > 7 && !back ? 2 : 1, C); } }
const sprigs = { // small things that grow in it: [colour of the head by step, stem]
  seed: (S, r, x, y, h, C, stem) => { x = round(x); h = round(h); blade(S, x, y, h, 2, 1, [stem]); for (const [i, j, c] of [[2, 1, 0], [2, 0, 1], [3, 0, 1], [2, -1, 1], [3, -1, 2], [3, -2, 2], [4, -2, 1], [4, -3, 2]]) S.set(x + i, y - h + 1 + j, C[c], 9); },   // an ear on its stalk, bowed to the wind
  bell: (S, r, x, y, h, C, stem) => { blade(S, x, y, h, 1, 1, [stem]); for (const [i, j] of [[0, 0], [1, 0], [1, -1], [2, -1], [0, 1], [2, 0]]) S.set(x + 1 + i, y - h - j, C[i > 1 || j < 0 ? 2 : 1], 9); } };

// the topsoil under a lip: a band of worked earth, darker right under the sod, that breaks up into the fill at its foot
function topsoil(S, r, sd, R, o) { const T = o.t ?? 26, V = (x, w, s) => pn(x, 0, w, 8, TW / w, 1, sd + s);
  for (let x = 0; x < TW; x++) { const foot = T + (V(x, 64, 1) - 0.5) * 22 + (V(x, 16, 2) - 0.5) * 9, top = o.top(x); for (let d = top; d < foot; d++) { const nb = pn(x, d, 32, 8, TW / 32, 99, sd + 3) * 0.6 + pn(x, d, 8, 4, TW / 8, 99, sd + 4) * 0.4, v = (d - top) / max(1, foot - top); if (v > 0.55 && nb < (v - 0.55) * 1.9) continue; let t = (o.b ?? 2) + (nb > 0.6 ? 1 : nb < 0.38 ? -1 : 0) - (d - top < 4 + V(x, 8, 5) * 3 ? 2 : 0) - (v > 0.75 ? 1 : 0); S.set(x, G + d, idx(R, max(0, t)), 1); } }
  // clods in it
  for (let k = 0; k < (o.clods ?? 90); k++) { const x = r() * TW, d = o.top(floor(x)) + 6 + r() * (T - 8), w = 3 + floor(r() * 5); if (S.kind(x, G + d) !== 1) continue; for (let i = 0; i < w; i++) { const yy = G + d - round(sin((i + 0.5) / w * PI)); S.set(x + i, yy, idx(R, (o.b ?? 2) + (i > w / 2 ? 2 : 1)), 1); S.set(x + i, G + d + 1, R[max(0, (o.b ?? 2) - 2)], 1); } }
}
// sod: a mat hung over the edge of the earth in lobes, each a fall of blades; the walking line lit along its top
function sod(S, r, R, o) { const dep = new Float32Array(TW), lob = []; let x = 0; while (x < TW) { let w = 9 + floor(r() * 17); if (TW - x - w < 9) w = TW - x; lob.push([x, w, (o.d ?? 5) + r() * (o.dv ?? 6)]); x += w; }
  const [b0, b1] = o.b ?? [1, 4];
  for (const [x0, w, D] of lob) for (let i = 0; i < w; i++) { const u = ((i + 0.5) / w) * 2 - 1, d = 2.6 + (D - 2.6) * sqrt(max(0, 1 - u * u)); dep[x0 + i] = d; }
  if (o.bare) for (const [a, b] of o.bare) for (let i = a; i < b; i++) dep[i] = 0;
  for (let i = 0; i < TW; i++) for (let d = 0; d < dep[i]; d++) S.set(i, G + d, R[d < 2 ? b1 - 1 : d < dep[i] * 0.6 ? b0 + 1 : b0], 5);
  // the blades that make it: from the back of each lobe to its front, falling out from its middle
  for (const [x0, w, D] of lob) { const n = round(w * 1.1), L = []; for (let i = 0; i < n; i++) L.push([r(), r()]); L.sort((p, q) => q[1] - p[1]);
    for (const [q, s] of L) { const u = q * 2 - 1, X = x0 + q * w; if (!dep[mod(round(X), TW)]) continue; const reach = 2.6 + (D - 2.6) * sqrt(max(0, 1 - u * u)), y0 = G + 1 + s * reach * 0.5, len = max(2, round((reach - (y0 - G)) * (0.75 + r() * 0.6))), lit = u > 0.05 ? 1 : 0, t = b0 + lit + (s < 0.4 ? 1 : 0); blade(S, X, y0, -len, u * 2.4, 1, [idx(R, t + 1), idx(R, t), R[max(0, t - 1)]]); } }
  // the shadow it throws on the earth
  for (let i = 0; i < TW; i++) if (dep[i]) { let d = floor(dep[i]); while (S.kind(i, G + d) >= 5 && d < 20) d++; for (let j = 0; j < 2 + (hash(i >> 1, 3, 5) > 0.5 ? 1 : 0); j++) if (S.kind(i, G + d + j) < 5) S.set(i, G + d + j, o.sh ?? EA[0], 1); }
  // the walking line: lit, its light broken in lengths
  for (let i = 0; i < TW; i++) if (dep[i]) { const v = hash(i >> 2, 1, o.sd ?? 3), c = v > 0.3 ? b1 : b1 - 1; S.set(i, G, idx(R, c), 6); S.set(i, G + 1, idx(R, c - 1 - (hash(i >> 1, 2, 9) > 0.7 ? 1 : 0)), 6); }
  return dep; }
// roots let down out of the sod into the earth, and those that cross it. list: [x, reach, depth, r]
function rootsIn(S, r, sd, n, o = {}) { const B = new Buf(TW, TH, true); B.clip = (x, y) => y >= G + (o.from ?? 4);
  for (let k = 0; k < n; k++) { const x = (k + 0.2 + r() * 0.6) * TW / n, d = r() < 0.5 ? 1 : -1, big = r() < (o.big ?? 0.4), rr = big ? 2.2 + r() * 1.6 : 1.1 + r() * 0.6, st = r(), y1 = G + 7 + r() * 6, x1 = x + d * (3 + r() * 6), x2 = x1 + d * (st < 0.4 ? 3 + r() * 6 : 14 + r() * 18), y2 = y1 + (st < 0.4 ? 12 + r() * 6 : 2 + r() * 8), x3 = x2 + (st < 0.4 && r() < 0.6 ? -d : d) * (5 + r() * 14), P = along(B, [[x - d * 4, G + 2, rr * 1.3], [x1, y1, rr], [x2, y2, rr * 0.75], [x3, y2 + 6 + r() * 12, 0.5]], { tex: 'all', z: r(), seed: 9 + k }); for (let j = 1; j < (big ? 4 : 2); j++) { const q = P[floor(P.length * (0.2 + j * 0.2))]; limb(B, r, { x: q[0], y: q[1], ang: PI / 2 + (r() < 0.5 ? -1 : 1) * (0.15 + r() * 0.6), r: q[2] * 0.55, r1: 0.4, len: 6 + r() * 14, gnarl: 0.8, kink: [0.4, 7], tex: 'all', parent: P.id, collar: 2 }); } }
  const img = new Img(TW, TH); light(B, img, { all: { R: o.R || ROOT, b: o.b ?? 2.1, amp: 2.6 } }); for (let i = 0; i < img.d.length; i++) if (img.d[i] >>> 24) S.set(i % TW, floor(i / TW), img.d[i], 3); }
const pebbles = (S, r, sd, n, R, b, o = {}) => { for (let k = 0; k < n; k++) { const x = r() * TW, d = (o.d0 ?? 12) + r() * (o.dv ?? 22), rx = (o.r ?? 2.4) + r() * r() * (o.rv ?? 5); if (S.kind(x, G + d) === 3) continue; stone(S, x, G + d, rx, rx * (0.6 + r() * 0.15), sd * 3 + k, { R, b, max: o.max ?? b + 1, sh: o.sh ?? EA[0], round: o.round }); } };

// ---------------------------------------------------------------- the six stretches underfoot, the old road, the burrow, the barrow
const TURF = {
  // the wood's edge: a drove road through rough pasture: deep tussocks, then trodden ground with the flint showing
  a(S, r) { const bare = [[88, 150], [300, 388]], isB = (x) => bare.some(([a, b]) => x >= a && x < b); topsoil(S, r, 11, EA, { t: 27, top: (x) => (isB(x) ? 0 : 5), b: 2 }); pebbles(S, r, 21, 26, GROT, 2); rootsIn(S, r, 5, 8, { big: 0.2 }); sod(S, r, GR, { d: 5, dv: 7, bare, sd: 2, b: [1, 5] });
    for (const [a, b] of bare) { for (let x = a - 3; x < b + 3; x++) { const e = x < a + 2 || x > b - 3, v = hash(x >> 2, 1, 71); S.set(x, G, EA[e ? 4 : v > 0.35 ? 5 : 4], 6); S.set(x, G + 1, EA[v > 0.6 ? 4 : 3], 6); S.set(x, G + 2, EA[hash(x >> 1, 2, 71) > 0.5 ? 3 : 2], 6); S.set(x, G + 3, EA[2], 5); } for (let k = 0; k < 7; k++) { const x = a + 5 + r() * (b - a - 10), rx = 2 + r() * 3.4; stone(S, x, G + 2 + rx * 0.3, rx, rx * 0.62, 500 + k + a, { R: k % 3 ? GROT : ST, b: 3, max: 5, sh: EA[1] }); } }
    for (let x = 4; x < TW; x += 7 + r() * 15) { if (isB(x)) { if (r() < 0.25) tuft(S, r, x, G, 4, 5, GR, { b: 2 }); continue; } const q = r(); tuft(S, r, x, G, q < 0.22 ? 11 + r() * 6 : q < 0.65 ? 5 + r() * 4 : 3, q < 0.22 ? 12 : 7 + r() * 4, GR, { b: 2 }); }
    for (let k = 0; k < 9; k++) { const x = r() * TW; if (!isB(x)) sprigs.seed(S, r, x, G, 9 + r() * 6, DIRT.length > 3 ? [EA[3], EA[4], EA[5]] : EA, GR[3]); } },
  // the oakwood: moss in cushions over the roots, last year's leaves drifted between them
  b(S, r) { topsoil(S, r, 13, EA, { t: 24, top: () => 4, b: 1, clods: 60 }); rootsIn(S, r, 6, 13, { big: 0.6 }); const bare = [[60, 104], [214, 246], [402, 456]], isB = (x) => bare.some(([a, b]) => x >= a && x < b); sod(S, r, MO, { d: 4, dv: 6, bare, sd: 4, b: [1, 5] });
    for (const [a, b] of bare) for (let x = a - 2; x < b + 2; x++) { const v = hash(x >> 1, 1, 73), m = min(x - a + 3, b + 3 - x), D = min(5, 1 + m * 0.6); for (let d = 0; d < D; d++) S.set(x, G + d, d === 0 ? RT[v > 0.4 ? 4 : 3] : d === 1 ? RT[v > 0.5 ? 3 : 2] : RT[hash(x >> 1, d, 74) > 0.5 ? 2 : 1], 6); }
    // cushions: low domes of moss, lit on the moon's side
    for (let x = 6; x < TW; x += 14 + r() * 26) { if (isB(x)) continue; const w = 5 + r() * 9, h = 2 + r() * 3; for (let i = -ceil(w); i <= w; i++) { const u = i / w, hh = h * sqrt(max(0, 1 - u * u)); for (let j = 0; j < hh; j++) { const top = j > hh - 1.2; S.set(x + i, G - 1 - j, idx(MO, top ? (u > -0.2 ? 6 : 5) : u > 0.4 ? 5 : u < -0.4 ? 3 : 4), 9); } } }
    // leaves, each three or four pixels, lying on one another
    for (const [a, b] of bare) for (let k = 0; k < (b - a) * 0.6; k++) { const x = a + r() * (b - a), d = -floor(r() * 3), c = r(), R = c < 0.5 ? RT : AUT, t = c < 0.5 ? 3 + floor(r() * 2) : 2 + floor(r() * 3); for (const [i, j, q] of [[0, 0, 0], [1, 0, 0], [2, 0, 1], [1, -1, 1], [3, -1, 1]]) S.set(x + i, G + d + j, idx(R, t + q), 9); }
    for (let k = 0; k < 9; k++) { const x = r() * TW; if (!isB(x)) tuft(S, r, x, G - 1, 6 + r() * 6, 7, FOL, { b: 2, wind: 0.4 }); } for (let k = 0; k < 5; k++) { const x = r() * TW, h = 3 + floor(r() * 3); blade(S, x, G - 1, h, 0, 1, [BONE[1]]); for (const [i, j] of [[-1, 0], [0, 0], [1, 0], [2, 0], [0, 1], [1, 1]]) S.set(x + i, G - 1 - h - j, j ? RT[5] : i > 0 ? RT[4] : RT[3], 9); } },   // toadstools
  // the river: long sedge laid over by the wind, wet mud under it, gravel in the bank
  c(S, r) { topsoil(S, r, 17, SILT, { t: 30, top: () => 6, b: 2, clods: 40 }); pebbles(S, r, 23, 46, GROT, 2, { round: true, d0: 14, dv: 24, r: 2, rv: 4 }); rootsIn(S, r, 7, 8, { big: 0.2 }); sod(S, r, GR, { d: 6, dv: 8, sd: 6, b: [1, 5], sh: EA[0] });
    for (let x = 0; x < TW; x += 1) { const v = pn(x, 0, 32, 8, 16, 1, 401); if (v > 0.55 && hash(x >> 1, 4, 5) > 0.3) { S.set(x, G + 12 + round(v * 6), EA[4], 2); } }
    for (let x = 3; x < TW; x += 6 + r() * 12) { const q = r(); tuft(S, r, x, G, q < 0.35 ? 13 + r() * 6 : 6 + r() * 5, 8 + r() * 5, GR, { b: q < 0.35 ? 2 : 1, wind: 3.4 }); } },
  // Gallows Hill: thin turf on the rock, the rock showing through it, ling in flower
  d(S, r) { topsoil(S, r, 19, EA, { t: 18, top: () => 3, b: 1, clods: 30 }); const crop = [[44, 40], [170, 26], [262, 52], [414, 34]];
    for (let k = 0; k < 30; k++) { const x = r() * TW, rx = 6 + r() * 12; stone(S, x, G + 12 + r() * 16, rx, 4 + r() * 3, 700 + k, { R: GROT, b: 1, max: 3, sh: EA[0], n: 7 }); }
    sod(S, r, OLV, { d: 3, dv: 4, sd: 8, b: [1, 4] });
    // the rock itself where it shows: a worn back, its foot lost in the soil in an uneven curve, the turf lapping its ends
    for (const [x0, w] of crop) { const cr = floor(w * (0.3 + hash(x0, 1, 3) * 0.4)), A = 6 + w / 8, D = Array.from({ length: w }, (_, i) => round(2 + A * sqrt(max(0, 1 - ((i + 0.5) / w * 2 - 1) ** 2)) * (0.62 + 0.5 * vnoise(i / 7, x0, 3)))); for (let i = 0; i < w; i++) { const u = i / w; for (let d = 0; d < D[i]; d++) { let t = 2 + (d === 0 ? 2 : d === 1 ? 1 : 0) - (d > D[i] - 3 ? 1 : 0) + (u > 0.72 && d < 5 ? 1 : u < 0.16 ? -1 : 0) - (vnoise((x0 + i) / 6, d / 3, 57) > 0.6 ? 1 : 0); if (i === cr + (d >> 1) || (d === 5 + (i >> 4) && vnoise(i / 5, x0, 9) > 0.45)) t = d ? 1 : 3; const lap = d < 3 && min(i, w - 1 - i) < 5 - d + 3 * hash(i >> 1, x0, 4), mossy = d < 2 && vnoise(i / 5, x0, 12) > 0.6; S.set(x0 + i, G + d, lap || mossy ? idx(OLV, 4 - d) : idx(GROT, clamp(t, 0, 5)), 6); } S.set(x0 + i, G + D[i], EA[0], 1); } }
    for (let x = 5; x < TW; x += 8 + r() * 18) { if (crop.some(([a, w]) => x > a - 2 && x < a + w)) continue; const q = r(); if (q < 0.3) { const w = 7 + r() * 7, h = 4 + r() * 4; for (let k = 0; k < w * 2.4; k++) { const u = r() * 2 - 1, X = x + u * w, hh = max(2, h * (1 - u * u * 0.7) * (0.6 + r() * 0.5)); blade(S, X, G, round(hh), u * 2, 1, [OLV[1], OLV[2], HEATH[u > 0 ? 4 : 3]]); S.set(X + round(u * 2) + 1, G - round(hh), HEATH[u > -0.2 ? 5 : 4], 9); } } else tuft(S, r, x, G, q < 0.45 ? 9 : 4 + r() * 3, 7, OLV, { b: 2, wind: 2.2 }); } },
  // the barrows: grey-green turf with the frost on it, close-cropped, and long dead bents
  e(S, r) { topsoil(S, r, 29, EA, { t: 22, top: () => 5, b: 1, clods: 50 }); for (let k = 0; k < 20; k++) { const x = r() * TW, rx = 4 + r() * 9; stone(S, x, G + 14 + r() * 14, rx, rx * 0.5, 760 + k, { R: GROT, b: 1, max: 3, sh: EA[0] }); } rootsIn(S, r, 8, 7, { big: 0.2 });
    sod(S, r, GRAVE, { d: 5, dv: 6, sd: 10, b: [1, 4] }); for (let x = 0; x < TW; x++) if (pn(x, 0, 16, 8, 32, 1, 403) > 0.42) { S.set(x, G, hash(x >> 1, 7, 3) > 0.35 ? GRAVE[5] ?? BONE[1] : BONE[1], 6); }
    for (let x = 4; x < TW; x += 9 + r() * 17) { const q = r(); tuft(S, r, x, G, q < 0.28 ? 11 + r() * 5 : 4 + r() * 3, 7 + r() * 3, GRAVE, { b: 2, wind: 1.8 }); if (q < 0.12) sprigs.seed(S, r, x + 3, G, 12, [BONE[0], BONE[1], BONE[1]], GRAVE[3]); } },
  // the blight: a crust of ash split like a dry pond, char under it, stubble
  f(S, r) { topsoil(S, r, 31, CR, { t: 26, top: () => 4, b: 2, clods: 70 }); pebbles(S, r, 27, 16, CR, 3, { sh: CR[0], max: 5 }); rootsIn(S, r, 9, 8, { R: [CHAR[0], CHAR[1], CHAR[2], CHAR[3], CHAR[4]], big: 0.5, b: 1.4 });
    let x = 0, k = 0; while (x < TW) { let w = 9 + floor(r() * r() * 46); if (TW - x - w < 9) w = TW - x; const th = 3 + floor(r() * 4), up = r() < 0.4 ? 1 : 0; for (let i = 0; i < w; i++) { const e = i === 0 || i === w - 1, D = th + (i < 3 || i > w - 4 ? -1 : 0) + (hash(x + i >> 1, 3, 6) > 0.7 ? 1 : 0); for (let d = 0; d < D; d++) S.set(x + i, G + d, e && k % 3 ? CHAR[d ? 0 : 3] : d === 0 ? ASH[hash(x + i >> 2, k, 7) > 0.45 ? 5 : 4] : d === 1 ? ASH[hash(x + i >> 2, k, 8) > 0.4 ? 3 : 2] : d < D - 1 ? ASH[1] : CR[1], 6); S.set(x + i, G + D, CR[0], 1); if (up && i > w - 6 && i < w - 1) S.set(x + i, G - 1, ASH[5], 6); }
      if (r() < 0.16) { for (let d = 1; d < th + 3; d++) S.set(x, G + d, EMB[d < 3 ? 2 : 1], 6); S.set(x + 1, G + 2, EMB[1], 6); S.set(x - 1, G + 3, EMB[0], 6); } x += w; k++; }
    for (let x1 = 4; x1 < TW; x1 += 10 + r() * 20) { const n = 2 + floor(r() * 4); for (let i = 0; i < n; i++) { const h = 2 + floor(r() * r() * 10); blade(S, x1 + i * 2 + r() * 2, G - 1, h, (r() - 0.4) * 4, h > 6 ? 2 : 1, [CHAR[1], CHAR[2], CHAR[4]]); } } },
  // the old road to Phobos: setts bedded in two courses, worn round, some gone and grass in their place
  g(S, r) { topsoil(S, r, 37, EA, { t: 26, top: () => 8, b: 1, clods: 40 }); pebbles(S, r, 29, 40, ST, 2, { d0: 18, dv: 9, r: 2, rv: 3, max: 3 });
    const course = (y0, h, b, w0, w1, gone) => { let x = 0, k = 0; while (x < TW) { let w = w0 + floor(r() * (w1 - w0)); if (TW - x - w < w0) w = TW - x; const miss = gone && r() < 0.1, t0 = b + (r() < 0.3 ? 1 : r() < 0.25 ? -1 : 0), drop = r() < 0.25 ? 1 : 0;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const jt = i === w - 1, cor = (i === 0 || i === w - 2) && (j === 0 || j === h - 1); let c; if (miss) c = EA[j === 0 ? 3 : j < 3 ? 2 : 1]; else if (jt || cor || (j === h - 1)) c = j === 0 ? ST[2] : EA[0]; else { const u = i / (w - 2); let t = t0 + (j === 0 ? 2 : j === 1 ? 1 : 0) - (j > h - 4 ? 1 : 0) + (u > 0.8 ? 1 : u < 0.14 ? -1 : 0); if (hash((x + i) >> 2, j >> 1, 83) > 0.86 && j > 1) t -= 1; if (drop && j === 0) t -= 1; c = idx(ST, clamp(t, 1, 6)); } S.set(x + i, G + y0 + j, c, 6); }
      if (miss) tuft(S, r, x + w / 2, G, 6, w * 0.7, GR, { b: 2 }); else if (y0 === 0 && r() < 0.2) tuft(S, r, x + w - 1, G + 1, 4, 4, GR, { b: 2 }); x += w; k++; } };
    course(9, 8, 1, 13, 26); course(0, 9, 2, 9, 21, true); for (let k = 0; k < 7; k++) { const x = r() * TW; for (let j = 0; j < 5; j++) for (let i = -3 + (j >> 1); i < 4 - (j >> 1); i++) if (hash(x + i, j, 3) > 0.25) S.set(x + i, G + 9 + j, MO[max(1, 4 - j)], 7); } },
  // the burrow: earth trodden hard, a dust of stone on it where the moon's last light lies
  h(S, r) { topsoil(S, r, 41, EA, { t: 22, top: () => 3, b: 2, clods: 60 }); pebbles(S, r, 33, 22, GROT, 2, { d0: 8, dv: 18 }); rootsIn(S, r, 10, 12, { big: 0.4, from: 3 }); for (let x = 0; x < TW; x++) { const v = hash(x >> 2, 1, 91), w = hash(x >> 1, 2, 91); S.set(x, G, GROT[v > 0.3 ? 5 : 4], 6); S.set(x, G + 1, GROT[v > 0.6 ? 4 : 3], 6); S.set(x, G + 2, EA[w > 0.5 ? 4 : 3], 6); S.set(x, G + 3, EA[3 - (w > 0.7 ? 1 : 0)], 5); S.set(x, G + 4, EA[2], 5); if (w > 0.4) S.set(x, G + 5, EA[1], 1); }
    for (let k = 0; k < 16; k++) { const x = r() * TW, rx = 1.8 + r() * 2.6; stone(S, x, G + 1, rx, rx * 0.6, 820 + k, { R: GROT, b: 3, max: 5, sh: EA[1] }); } },
  // the barrow: long flags on rubble, cracked across, their edges worn round by a great many feet
  s(S, r) { topsoil(S, r, 43, EA, { t: 26, top: () => 8, b: 1, clods: 30 }); pebbles(S, r, 35, 60, ST, 2, { d0: 14, dv: 10, r: 2.4, rv: 4, max: 3 }); let x = 0, k = 0; while (x < TW) { let w = 26 + floor(r() * 34); if (TW - x - w < 26) w = TW - x; const h = 9 + floor(r() * 3), t0 = 3 + (r() < 0.4 ? 1 : 0), cr = r() < 0.35 ? floor(w * (0.3 + r() * 0.4)) : -1; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i / w; let c; if (i === w - 1 || j === h - 1 || ((i === 0 || i === w - 2) && j === 0)) c = j ? EA[0] : ST[2]; else if (cr >= 0 && i === cr + (hash(j >> 1, k, 5) > 0.5 ? 1 : 0)) c = ST[1]; else c = idx(ST, clamp(t0 + (j === 0 ? 2 : j === 1 ? 1 : 0) - (j > h - 4 ? 1 : 0) + (u > 0.9 ? 1 : 0) - (pn(x + i, j, 16, 4, 32, 9, 97) > 0.66 && j > 1 ? 1 : 0), 1, 6)); S.set(x + i, G + j, c, 6); } x += w; k++; } },
};
export const SUFFIX = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
export function turf(s) { const S = new Run(TW, TH), r = rng(9000 + s.charCodeAt(0) * 77); TURF[s](S, r); return rooted(tidy(S.img, true)); }
// nothing hangs loose over the lip: a blade whose tip has come away from it is joined where one pixel does it, or goes
function rooted(I) { const seen = new Uint8Array(TW * TH), on = (x, y) => y >= 0 && y < TH && I.a(mod(x, TW), y); let q = []; for (let x = 0; x < TW; x++) if (on(x, G)) { q.push([x, G]); seen[G * TW + x] = 1; }
  while (q.length) { const [x, y] = q.pop(); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const X = mod(x + i, TW), Y = y + j; if (Y > G || !on(X, Y) || seen[Y * TW + X]) continue; seen[Y * TW + X] = 1; q.push([X, Y]); } }
  for (let y = G - 1; y >= 0; y--) for (let x = 0; x < TW; x++) { if (!on(x, y) || seen[y * TW + x]) continue; let to = null; for (const i of [0, -1, 1, -2, 2]) if (y + 2 <= G && on(x + i, y + 2) && seen[(y + 2) * TW + mod(x + i, TW)]) { to = i; break; } if (to === null || abs(to) > 1) I.d[y * TW + x] = 0; else { I.d[(y + 1) * TW + x] = I.get(x, y); seen[(y + 1) * TW + x] = seen[y * TW + x] = 1; } }
  // and a lone tip standing on one diagonal pixel alone leans no further than its blade
  for (let y = 1; y < G; y++) for (let x = 0; x < TW; x++) { if (!on(x, y)) continue; let n = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if ((i || j) && on(x + i, y + j)) n++; if (!n) I.d[y * TW + x] = 0; }
  return I; }

// ---------------------------------------------------------------- cut sides, roofs, brows
// a cut side: his side of the edge is column 20 (E: the earth lies west of it; W is the same cut in the shade). Stones stand
// proud of it, the earth between them has weathered back
export function face(kind, dir) { const W = 28, X0 = 20, H = FH, R = SOIL[kind], img = new Img(W, H), lit = dir === 'E', sd = 60 + (typeof kind === 'number' ? kind * 7 : kind === 'rock' ? 91 : 97) + (lit ? 0 : 400), V = (y, h, s) => pn(0, y, 8, h, 1, H / h, sd + s), b0 = kind === 'char' ? 2 : 1, r = rng(sd);
  if (kind === 'rock') { const cuts = []; let y = 0; while (y < H) { let h = 13 + floor(r() * 24); if (H - y - h < 13) h = H - y; cuts.push([y, h, 1 + (r() - 0.4) * 6, (r() - 0.5) * 0.3, 2 + r() * 5, 6 + r() * 9, r() < 0.5 ? 1 : -1]); y += h; }
    // (the bedrock's own slabs broken off short: only their broken ends are painted, lit where they turn to the moon, a joint running in from between each two)
    for (const [y0, h, out, lean, ch, run, dr] of cuts) { for (let j = 0; j < h; j++) { const cut = j < ch * 0.7 ? (ch * 0.7 - j) * 0.9 : j > h - 3 ? (j - h + 3) * 1.2 : 0, e = X0 + round(out + lean * j - cut + (hash(j >> 2, y0, 7) - 0.5) * 1.6), wd = 2 + round((lit ? 3 : 2) * vnoise(j / 5, y0, sd) * 2); for (let x = X0 - 5; x < e; x++) { const q = e - x; if (q > wd && x < X0 - 1 - (hash(j >> 1, x >> 1, 5) > 0.6 ? 1 : 0)) continue; img.px(x, y0 + j, idx(GROT, clamp((lit ? (q < 2 ? 4 : q <= wd ? 3 : 2) : q < 2 ? 1 : 1) + (j < ch ? 1 : 0) - (j > h - 4 ? 1 : 0), 0, lit ? 5 : 2))); } }
      for (let q = 0; q < run; q++) { const yy = y0 + h - 1 + round(dr * q * 0.35 + (vnoise(q / 3, y0, 5) - 0.5) * 2); if (yy >= 0 && yy < H) { img.px(X0 + 1 - q, yy, idx(GROT, 0)); if (q < run * 0.6 && yy + 1 < H && lit) img.px(X0 - q, yy + 1, idx(GROT, 4)); } } }
    return lit ? img : img.flipX(); }
  const edge = []; for (let y = 0; y < H; y++) edge[y] = X0 + round((V(y, 32, 1) - 0.5) * 7 + (V(y, 8, 2) - 0.5) * 4);
  for (let y = 0; y < H; y++) for (let x = X0 - 7 - round(V(y, 16, 3) * 8); x < edge[y]; x++) { const e = edge[y] - x, over = edge[mod(y - 2, H)] > x + 3 && edge[mod(y - 3, H)] > edge[y] + 1, prom = edge[y] > edge[mod(y - 1, H)]; let t = b0 + (lit ? 1 : 0) + (lit && e <= 2 ? 1 : 0) + (prom && e < 5 ? 1 : 0) - (over ? 2 : 0) - (e > 9 ? 1 : 0) + (pn(x, y, 7, 8, 4, 32, sd + 5) > 0.62 ? 1 : 0); img.px(x, y, idx(R, clamp(t, 0, lit ? 4 : 2))); }
  const F = { set: (x, y, c) => { x = round(x); if (x >= 0 && x < W) img.px(x, mod(round(y), H), c); }, kind: () => 0 }; let y = r() * 10; while (y < H - 8) { const rx = 3 + r() * r() * 8; stone(F, X0 - 1 - r() * 4, y, rx, rx * (0.6 + r() * 0.2), sd * 5 + round(y), { R: kind === 'char' ? CR : r() < 0.7 ? GROT : ST, b: lit ? 2 : 1, max: lit ? 4 : 2, sh: R[0], round: kind === 2 }); y += 14 + r() * 26; }
  return lit ? img : img.flipX(); }
// the roof of a hollow, the earth's lower edge on row 18: its shadow, lumps that have started to come away, root hairs
export function under(kind) { const H = 30, S = new Run(TW, H), sd = 80 + (typeof kind === 'number' ? kind : 9), r = rng(sd), R = SOIL[kind], V = (x, w, s) => pn(x, 0, w, 8, TW / w, 1, sd + s);
  for (let x = 0; x < TW; x++) { const lo = 18 + round((V(x, 32, 1) - 0.5) * 6 + (V(x, 8, 2) - 0.5) * 3), up = lo - 7 - round(V(x, 16, 3) * 9); for (let y = up; y < lo; y++) S.set(x, y, y > lo - 2 && V(x, 8, 4) > 0.55 ? R[1] : R[0], 1); }
  if (kind === 'rock') { let x = 0; while (x < TW) { let w = 14 + floor(r() * 30); if (TW - x - w < 14) w = TW - x; const lo = 15 + floor(r() * 7); for (let i = 0; i < w - 1; i++) for (let y = lo - 8; y < lo - (i < 2 || i > w - 4 ? 2 : 0); y++) S.set(x + i, y, GROT[y === lo - 1 ? 0 : y > lo - 4 ? 1 : 1 + (i > w * 0.6 ? 1 : 0)], 1); x += w; } return tidy(S.img, true); }
  for (let k = 0; k < 40; k++) { const x = r() * TW, L = 3 + r() * 8; blade(S, x, 17, -round(L), (r() - 0.5) * 5, r() < 0.3 ? 2 : 1, kind === 'char' ? [CHAR[1], CHAR[2]] : [RT[1], RT[2], RT[1]]); }
  return tidy(S.img, true); }
// the sod rolled over a corner (24 x 26, the corner at 12, 8): E hangs down the east side
const BR = { a: GR, b: MO, c: GR, d: OLV, e: GRAVE, f: ASH, g: null };
export function brow(s, dir) { const img = new Img(24, 26), S = { set: (x, y, c) => { x = round(x); y = round(y); if (x >= 0 && x < 24 && y >= 0 && y < 26) img.px(x, y, c); } }, R = BR[s], r = rng(33 + s.charCodeAt(0)), lit = dir === 'E' ? 1 : 0;
  if (!R) { for (let j = 0; j < 9; j++) for (let i = 0; i < 9 - (j === 8 ? 2 : 0); i++) S.set(5 + i, 8 + j, idx(ST, clamp(3 + (j === 0 ? 2 : j === 1 ? 1 : 0) + (i > 6 ? lit : 0) - (i === 0 ? 2 : 0) - (j > 6 ? 2 : 0), 0, 6))); return dir === 'E' ? img : img.flipX(); }
  if (s === 'f') { for (let i = 0; i < 12; i++) { const D = 3 + (i > 7 ? 2 : 0) - (i === 11 ? 2 : 0); for (let j = 0; j < D; j++) S.set(3 + i, 8 + j + (i > 9 ? i - 9 : 0), ASH[j === 0 ? 5 : j === 1 ? 3 : 2]); } return dir === 'E' ? img : img.flipX(); }
  for (let k = 0; k < 34; k++) { const q = k / 34, back = q < 0.4, x = 4 + r() * 10, len = 5 + r() * 9 * (x > 9 ? 1 : 0.5), t = (back ? 0 : 1) + lit + (r() < 0.4 ? 1 : 0); blade(S, x, 9 + r() * 2, -round(len), (x - 7) * 0.55 + 0.5, 1, [idx(R, min(4, t + 1)), idx(R, t + 1), idx(R, t)]); }
  for (let i = 0; i < 12; i++) { S.set(3 + i, 8 + (i > 9 ? i - 9 : 0), idx(R, i & 2 ? 5 : 4)); S.set(3 + i, 9 + (i > 9 ? i - 9 : 0), idx(R, 3)); } for (let k = 0; k < 4; k++) blade(S, 5 + k * 2.6, 8, 3 + floor(r() * 4), 2, 1, [idx(R, 2), idx(R, 4)]);
  return dir === 'E' ? img : img.flipX(); }

// where a bank stands up out of level ground, the inner corner (30 x 58, the corner at 15, 26): E is the foot of a wall to the
// east. The turf climbs it, two or three stones fallen from it lie across the line
export function nook(s, dir) { const img = new Img(30, 58), S = { set: (x, y, c) => { x = round(x); y = round(y); if (x >= 0 && x < 30 && y >= 0 && y < 58) img.px(x, y, c); }, kind: () => 0 }, R = BR[s], r = rng(71 + s.charCodeAt(0) * 3 + (dir === 'E' ? 0 : 9)), lit = dir === 'E' ? 0 : 1; if (!R) return null;
  for (let k = 0; k < 15; k++) { const u = k / 14, x = 4 + u * 15, h = 4 + u * 12 * (0.7 + r() * 0.5) - (x > 16 ? (x - 16) * 2 : 0); blade(S, x, 27, h, (r() - 0.3) * 4, 2, [idx(R, 0), idx(R, 1), idx(R, 1 + lit)]); }
  const st = [[17 + r() * 2, 24, 4.6 + r()], [11 + r() * 2, 26, 3 + r()], [20 + r() * 2, 17 + r() * 3, 2.4 + r() * 1.2], [14 + r() * 3, 36, 3.6 + r() * 1.6], [15 + r() * 3, 43 + r() * 2, 2.4 + r()], [13 + r() * 3, 51, 3 + r() * 1.4]];   // (the last three bedded under it, across the line where one earth leaves off)
  for (const [i, [x, y, q]] of st.entries()) stone(S, x, y, q, q * 0.68, 610 + s.charCodeAt(0) + i, { R: s === 'f' ? CR : GROT, b: 2 + lit, max: 4 + lit, sh: SOIL[0][0], round: i > 0 });
  for (let k = 0; k < 13; k++) { const u = r(), x = 2 + u * 17, h = 3 + u * 8 * (0.5 + r() * 0.6); blade(S, x, 28, h, (r() - 0.4) * 4, r() < 0.6 ? 2 : 1, [idx(R, 1), idx(R, 2 + lit), idx(R, 3 + lit)]); }
  return dir === 'E' ? img : img.flipX(); }

// ---------------------------------------------------------------- what lies in it
const loose = (w, h) => { const img = new Img(w, h); return { img, set: (x, y, c) => { x = round(x); y = round(y); if (x >= 0 && x < w && y >= 0 && y < h) img.px(x, y, c); }, kind: () => 0 }; };
export const BURIED = {};
for (const sfx of ['', 'k']) {
  for (let v = 0; v < 4; v++) BURIED['ec' + v + sfx] = () => { const S = loose(68, 40), r = rng(1200 + v), R = sfx ? CR : v === 1 ? ST : GROT, big = 11 + v * 2 + r() * 3; let a = 0.6 + r(), d = 0; const L = []; for (let i = 0; i < 5 + v; i++) { L.push([34 + cos(a) * d, 19 + sin(a) * d * 0.55, i ? big * (0.24 + r() * 0.34) : big, i]); a += 1.3 + r(); d = big * (1.02 + r() * 0.5); } for (const [x, y, q, i] of L.reverse()) stone(S, x, y, q, q * (0.56 + r() * 0.14), 900 + v * 17 + i, { R, b: sfx ? 2 : 1, max: sfx ? 4 : 3, sh: sfx ? CR[0] : EA[0], n: i ? undefined : 9 }); return [tidy(S.img), 34, 6]; };
  for (let v = 0; v < 10; v++) BURIED['es' + v + sfx] = () => { const S = loose(30, 20), r = rng(1300 + v), n = [1, 2, 1, 3, 1, 2, 4, 1, 2, 3][v], a0 = r() * 6.28; for (let i = 0; i < n; i++) { const q = i ? 1.8 + r() * 1.9 : 2.6 + r() * 3.6, a = a0 + i * (1.7 + r()); stone(S, 14 + (i ? cos(a) * (6 + r() * 3) : 0), 9 + (i ? sin(a) * (3 + r() * 2) : 0), q, q * (0.56 + r() * 0.16), 950 + v * 7 + i, { R: sfx ? CR : v > 3 ? ST : GROT, b: sfx ? 3 : 2, max: sfx ? 4 : 3, sh: sfx ? CR[0] : EA[0], round: v & 1 }); } return [S.img, 13, 0]; };
}
for (let v = 0; v < 4; v++) BURIED['er' + v] = () => { const W = 112, H = 54, B = new Buf(W, H), r = rng(1400 + v), d = v & 1 ? -1 : 1, X = (t) => W / 2 + d * (t - 0.5) * 92, q0 = 3.2 + v * 0.4, P = along(B, [[X(0), 5, q0 * 1.1], [X(0.24), 12 + r() * 4, q0], [X(0.5), 15 + r() * 6, q0 * 0.8], [X(0.76), 26 + r() * 5, q0 * 0.55], [X(1), 34 + r() * 8, 0.6]], { tex: 'all', seed: v }); for (let j = 0; j < 6; j++) { const q = P[floor(P.length * (0.12 + j * 0.14))], K = limb(B, r, { x: q[0], y: q[1], ang: PI / 2 + (j & 1 ? 1 : -1) * (0.25 + r() * 0.7), r: q[2] * 0.62, r1: 0.45, len: 14 + r() * 18, gnarl: 0.5, kink: [0.4, 9], tex: 'all', parent: P.id, collar: 3, stop: (a, b) => b > H - 3 }), e = K[floor(K.length * 0.5)]; if (e) limb(B, r, { x: e[0], y: e[1], ang: e[3] + (r() < 0.5 ? 0.8 : -0.8), r: 0.8, r1: 0.4, len: 8 + r() * 8, gnarl: 0.4, tex: 'all', stop: (a, b) => b > H - 2 }); } const img = new Img(W, H); for (let i = 0; i < W * H; i++) if (B.id[i] && B.r[i] > 1.5) { const x = i % W, y = floor(i / W); for (let j = 1; j < 3; j++) img.px(x - 1, y + j, EA[0]); } light(B, img, { all: { R: ROOT, b: 2, amp: 2.8 } }); return [img, W >> 1, 2]; };
// what somebody once put there, or lost: a skull, ribs, a crock, a cartwheel, a ploughshare, shells, a blade
const art = (rows, C) => { const L = rows.trim().split('\n').map((l) => l.trim()), img = new Img(max(...L.map((l) => l.length)), L.length); L.forEach((l, y) => [...l].forEach((k, x) => { if (C[k] !== undefined) img.px(x, y, C[k]); })); return img; };
const BN = { '#': EA[0], a: RT[2], b: DIRT[3] ?? RT[3], c: GROT[4], d: GROT[5] };
BURIED.bu0 = () => [art(`
  .....ccddd....
  ...cbbccccdd..
  ..bbbbbccccdd.
  .abbbbbbccccd.
  .abbbbbbbcccc.
  .ab##abbb##cc.
  .a####ab###bc.
  .ab##abbb##bb.
  ..abba##bbbb..
  ...aab##bba...
  ...aababab#...
  ...#a#a#a##...
  ....#a#a##....`, BN), 7, 0];
BURIED.bu1 = () => { const S = loose(44, 26), at = (x, y, t) => S.set(x, y, [RT[2], GROT[3], GROT[4]][t]); for (let x = 2; x < 42; x++) { const y = 6 + sin(x / 15) * 2; at(x, y, x % 4 === 0 ? 0 : 2); at(x, y + 1, 1); at(x, y + 2, 0); } for (let k = 0; k < 6; k++) { const x0 = 8 + k * 5, L = 15 - abs(k - 2) * 2; for (let j = 0; j < L; j++) { const x = x0 - sin(j / L * 2.4) * 5 + j * 0.15, y = 8 + sin(x0 / 15) * 2 + j; at(x, y, j < L * 0.4 ? 2 : 1); S.set(x - 1, y, EA[0]); } } return [S.img, 22, 0]; };
BURIED.bu2 = () => [art(`
  ......cccdd......
  ......abbcc......
  .....aabbbcd.....
  ...aabbbbbccdd...
  ..aabbbbbbbccdd..
  .aabcbcbcbcbcccd.
  .aabbbbbbbbbbccc.
  .aababababababcc.
  .aabbbbbb#bbbbcc.
  ..aabbbb##bbbbc..
  ..#aabbbb#bbbb#..
  ...#aaabb#bbb#...
  ....##aaabb##....`, { '#': EA[0], a: RT[1], b: RT[2], c: RT[3], d: RT[4] }), 8, 0];
BURIED.bu3 = () => { const S = loose(46, 40), cx = 23, cy = 20; for (let y = 0; y < 40; y++) for (let x = 0; x < 46; x++) { const dx = x - cx, dy = y - cy, d = hypot(dx, dy), a = Math.atan2(dy, dx), sp = abs(mod(a + 0.3, TAU / 8) - TAU / 16) * d; if (a > 0.5 && a < 1.5) continue; const l = (dx * LX + dy * LY) / (d || 1); if (d > 14.5 && d < 18.6) S.set(x, y, BK[clamp(round(2 + l * 1.6 + (d > 17 ? 0.4 : 0)), 0, 4)]); else if (d < 4.4) S.set(x, y, BK[clamp(round(2 + l * 1.5), 1, 4)]); else if (d <= 14.5 && sp < 1.3) S.set(x, y, BK[2 + (l > 0 ? 1 : 0)]); else if (d >= 18.6 && d < 19.7 && l < 0) S.set(x, y, EA[0]); } return [S.img, 23, 0]; };
BURIED.bu4 = () => { const S = loose(34, 14); for (const [x, y, q] of [[6, 6, 4], [14, 8, 3], [21, 5, 4.4], [28, 9, 3]]) for (let j = 0; j < q; j++) for (let i = -q; i <= q; i++) if (i * i + j * j * 1.6 <= q * q) S.set(x + i, y - j, j > q * 0.62 ? GROT[5] : (i + j) % 3 === 0 ? GROT[2] : GROT[i > 0 ? 4 : 3]); return [S.img, 17, 0]; };
BURIED.bu5 = () => { const S = loose(58, 20); for (let i = 0; i < 40; i++) { const y = 4 + i * 0.22; for (let j = 0; j < 4 - (i > 34 ? (i - 34) >> 1 : 0); j++) if (hash(i >> 1, j, 3) > 0.12) S.set(14 + i, y + j, [ST[4], ST[3], RT[2], ST[1]][j]); S.set(14 + i, y + 4, EA[0]); } for (let j = -5; j < 7; j++) { S.set(13 - j * 0.2, 5 + j, RT[3]); S.set(12 - j * 0.2, 5 + j, RT[1]); } for (let i = 0; i < 9; i++) { S.set(3 + i, 2 + i * 0.22, BK[3]); S.set(3 + i, 3 + i * 0.22, BK[1]); } return [S.img, 28, 0]; };
