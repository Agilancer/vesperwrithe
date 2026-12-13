// bgobj round-2 rebuilds after the first critic: statues with anatomy, the stair, the arbour, fountains, trees, the head, the urn.
import { mk, puff, P, Ee, bar, fillP, slab, vase, pediment, carve, col, bigStatue, at, hash, E, Mb, Dp, Lf, Gs, Bk, Vd, Bz, Wd, Ir, Wt, Wx, lancet, roundArch, ring, shaft, flame, pool, foilP, crown, ivy, balusters, bellBig, lily, bell, brighten, pediment as ped } from './_bgobj_kit.mjs';
const coursed = (T, x0, y0, x1, y1, b, sd) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, sd); let t = b + (hv > 0.8 ? 0.6 : hv < 0.2 ? -0.5 : 0) + (x > x1 - 8 ? 0.4 : 0); if (ry === 0) t += 1; else if (ry === 7) t -= 1.2; else if ((x + (r % 2) * 12) % 24 === 0) t -= 0.9; T.px(x, y, at(Mb, t)); } };
const entab = (T, x0, x1, y) => { for (let x = x0; x <= x1; x++) for (let j = 0; j < 12; j++) T.px(x, y + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 2.4, 2.4, 2.4, 3, 3.4, 2.2, 1.6][j])); };
const bench = (T, x0, x1, FL) => { for (let x = x0; x < x1; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 18 + j, at(Mb, [5, 4.2, 3, 1.6][j])); for (const x of [x0 + 2, x1 - 12]) for (let y = FL - 14; y < FL; y++) for (let i = 0; i < 10; i++) T.px(x + i, y, at(Mb, 3.6 + (i < 2 ? -1 : i > 7 ? 0.8 : 0.2))); };
// foliage mass: overlapping hard-edged clusters, each lit on its upper right with a dark underside
const mass0 = (T, cx, cy, r, R, b, sd) => { const n = 5 + (r > 14 ? 2 : 0); for (let k = 0; k < n; k++) { const a = hash(k, 1, sd) * 6.28, d = r * 0.45 * hash(k, 2, sd), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.7, rr = r * (0.5 + hash(k, 3, sd) * 0.35);
  T.ellipse(x, y, rr, rr * 0.82, (px, py, u, v) => { const s = u * 0.5 - v * 0.75; let t = b + (s > 0.45 ? 1.2 : s > 0.05 ? 0.4 : s < -0.55 ? -1.2 : -0.5); if (v > 0.55) t -= 0.6; return at(R, t); }); } };

export function weepingMuse() { return mk(256, (T, cx) => { const FL = 252, PL = 66, y0 = FL - PL;
  slab(T, cx - 56, FL - 10, 112, 10, 3.2, 10); slab(T, cx - 48, FL - 20, 96, 10, 3.5); slab(T, cx - 38, FL - 58, 76, 38, 3.7, 12); slab(T, cx - 44, FL - 66, 88, 8, 4);
  for (let i = -2; i <= 2; i++) lily(T, cx + i * 14, FL - 30, 14, i % 2 ? 1 : 0, Mb, 4.8, { seed: i }); for (let x = cx - 30; x < cx + 31; x++) T.px(x, FL - 46, at(Mb, 2.4));
  bigStatue(T, cx, y0, 184, { pose: 'mourn', b: 4.6, seed: 3 }); brighten(T, 0); }); }

export function mourningMonument() { return mk(258, (T, cx) => { const FL = 254;
  slab(T, cx - 90, FL - 10, 180, 10, 3.2, 10); slab(T, cx - 80, FL - 20, 160, 10, 3.5);
  slab(T, cx + 8, FL - 188, 66, 168, 3.7, 14); pediment(T, cx + 41, FL - 214, FL - 188, 40, 3.7); for (let y = FL - 160; y < FL - 70; y++) T.px(cx + 41, y, at(Mb, 5)); T.ellipse(cx + 41, FL - 140, 10, 10, (x, y, u, v) => at(Mb, Math.hypot(u, v) > 0.7 ? 2 : 3.4)); T.rect(cx + 39, FL - 138, 5, 30, at(Mb, 5));
  slab(T, cx - 14, FL - 70, 34, 50, 3.9, 12); for (let x = cx - 18; x <= cx + 24; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 74 + j, at(Mb, [5, 4, 2.4, 3][j])); vase(T, cx + 3, FL - 112, [2, 3, 4, 5, 6, 7, 7, 7, 6, 5, 4, 4, 4, 5, 6, 6, 5, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 3);
  bigStatue(T, cx - 40, FL - 20, 130, { pose: 'mourn', b: 4.6, seed: 8 }); ivy(T, cx + 30, FL - 80, cx + 80, FL - 12, { seed: 12, dens: 0.7 }); brighten(T, 0); }); }

export function caryatidPorch() { return mk(250, (T, cx) => { const FL = 246;
  slab(T, cx - 116, FL - 8, 232, 8, 3.3); slab(T, cx - 108, FL - 16, 216, 8, 3.5); coursed(T, cx - 100, FL - 190, cx + 100, FL - 16, 3.2, 11);
  fillP(T, (x, y) => Math.abs(x + 0.5 - cx) < 22 && y >= FL - 88, cx - 22, FL - 88, cx + 23, FL - 16, () => at(Dp, 0.6)); for (let x = cx - 26; x < cx + 27; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 92 + j, at(Mb, [5, 3.8, 2.4, 1.8][j]));
  for (const s of [-1, 1]) { const fx = cx + s * 66; slab(T, fx - 16, FL - 26, 32, 10, 3.8); bigStatue(T, fx, FL - 26, 112, { pose: 'caryatid', b: 4.6, seed: s + 4 }); for (let j = 0; j < 6; j++) for (let x = -15; x <= 15; x++) T.px(fx + x, FL - 26 - 113 - j, at(Mb, [5, 4, 3.4, 3, 2.6, 2.4][j] + (x > 6 ? 0.5 : 0))); }
  entab(T, cx - 108, cx + 108, FL - 166); pediment(T, cx, FL - 208, FL - 166, 100, 3.5); bellBig(T, cx, FL - 196, 18, Bz, 3.4, {});
  ivy(T, cx + 10, FL - 150, cx + 100, FL - 30, { seed: 5, dens: 0.4 }); brighten(T, 0); }); }

export function exedra() { return mk(170, (T, cx) => { const FL = 166;
  coursed(T, cx - 150, FL - 140, cx + 150, FL - 8, 3.2, 31);
  const hw = 36, ys = FL - 100; fillP(T, roundArch(cx, ys, hw), cx - hw, ys - hw, cx + hw + 1, FL - 40, (x, y) => at(Dp, 0.8 + (x > cx + 14 ? 0.5 : 0))); ring(T, 'round', cx, ys, hw, 7, FL - 40, Mb, 4.4, { seed: 480, n: 7 });
  slab(T, cx - 18, FL - 56, 36, 16, 3.8); bigStatue(T, cx, FL - 56, 78, { pose: 'lily', b: 5, seed: 3 });
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const px = cx + s * (90 + k * 42); for (let y = FL - 128; y < FL - 40; y++) for (let x = px - 7; x < px + 7; x++) { const u = (x - px + 7) / 14; T.px(x, y, at(Mb, 3.8 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.2))); } for (let x = px - 9; x < px + 9; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 132 + j, at(Mb, [5, 3.4, 2.2, 3][j])); }
  for (let x = cx - 148; x <= cx + 148; x++) for (let j = 0; j < 12; j++) T.px(x, FL - 148 + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 2.4, 2.4, 3, 3.4, 2.2, 1.6, 2][j]));
  for (let x = cx - 144; x < cx + 144; x++) { for (let j = 0; j < 5; j++) T.px(x, FL - 40 + j, at(Mb, [5.4, 4.4, 3.4, 2.4, 1.6][j])); }
  for (const dx of [-136, -92, 92, 136]) for (let y = FL - 36; y < FL; y++) { const t = (y - FL + 36) / 36, w = 16 + Math.round(Math.sin(t * Math.PI) * 2); for (let x = -w >> 1; x <= w >> 1; x++) T.px(cx + dx + x, y, at(Mb, 3.6 + (x > 3 ? 0.9 : x < -3 ? -0.9 : 0))); }
  for (let y = FL - 78; y < FL - 40; y++) for (let x = cx - 144; x < cx + 144; x++) if (Math.abs(x - cx) > 40 && !(T.get(x, y) >>> 24 && y > FL - 78 && false)) T.px(x, y, at(Mb, 3.2 + (y === FL - 78 ? 1.6 : 0)));
  ivy(T, cx + 60, FL - 120, cx + 140, FL - 40, { seed: 6, dens: 0.6 }); brighten(T, 0); }); }

export function marbleStair() { return mk(150, (T, cx) => { const FL = 146, n = 4, rise = 16, runw = 150;
  for (let k = 0; k < n; k++) { const w = runw - k * 10, y = FL - (k + 1) * rise; for (let j = 0; j < rise; j++) for (let i = 0; i < w; i++) { const x = cx - w / 2 + i; T.px(x, y + j, at(Mb, j === 0 ? 5.6 : j === 1 ? 4.4 : j === rise - 1 ? 2 : 3.5 + (i > w - 6 ? 0.4 : 0) + ((k * 7 + i) % 47 === 0 ? -0.8 : 0))); } }
  // cheek parapets rake up with the flight: a solid wall whose coping follows the steps; a newel with an urn at the foot and at the head
  for (const s of [-1, 1]) { const xf = cx + s * (runw / 2 + 4), xh = cx + s * (runw / 2 - 30);
    for (let x = Math.min(xf, xh) - 7; x <= Math.max(xf, xh) + 7; x++) { const t = (x - xf) / (xh - xf), top = Math.round(FL - 34 - Math.max(0, Math.min(1, t)) * 64); for (let y = top; y < FL - 4; y++) { const u = (x - Math.min(xf, xh)) / 40; T.px(x, y, at(Mb, 3.6 + (y === top ? 2 : y < top + 3 ? 1 : 0) + (s > 0 ? 0.4 : 0) + (y % 8 === 7 ? -0.9 : 0))); } }
    for (const px of [xf, xh]) { const top = px === xf ? FL - 34 : FL - 98; for (let y = top - 14; y < (px === xf ? FL : top + 40); y++) for (let x = px - 8; x < px + 9; x++) { const u = (x - px + 8) / 17; T.px(x, y, at(Mb, 3.8 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.1) + (y % 8 === 7 ? -1 : 0))); } for (let x = px - 10; x < px + 11; x++) for (let j = 0; j < 3; j++) T.px(x, top - 17 + j, at(Mb, [5.2, 4, 2.4][j])); vase(T, px, top - 42, [1, 2, 3, 4, 4, 3, 3, 3, 4, 5, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 0); } }
  ivy(T, cx - 90, FL - 60, cx - 60, FL, { seed: 3, dens: 0.6 }); brighten(T, 0); }); }

export function roseArbour() { return mk(160, (T, cx) => { const FL = 156, hw = 62, PH = 76;
  for (const s of [-1, 1]) { const px = cx + s * hw; for (let y = FL - PH; y < FL; y++) for (let x = px - 8; x < px + 8; x++) { const u = (x - px + 8) / 16; T.px(x, y, at(Mb, 3.7 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.2) + (y % 8 === 7 ? -1 : 0))); } for (let x = px - 10; x < px + 10; x++) for (let j = 0; j < 4; j++) T.px(x, FL - PH - 4 + j, at(Mb, [5.2, 4, 2.4, 3][j])); }
  const arch = (r, w, b) => { for (let a = 0; a <= 1; a += 0.004) { const an = Math.PI * a, x = cx - Math.cos(an) * r, y = FL - PH - 4 - Math.sin(an) * r * 0.9; for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) T.px(Math.round(x) + i - (w >> 1), Math.round(y) + j - (w >> 1), at(Wd, b + (j === 0 ? 0.8 : j === w - 1 ? -0.8 : 0))); } };
  arch(hw, 6, 3); arch(hw - 10, 4, 2.6); for (let k = 1; k < 7; k++) { const an = Math.PI * k / 7; for (let t = hw - 10; t < hw; t++) T.px(Math.round(cx - Math.cos(an) * t), Math.round(FL - PH - 4 - Math.sin(an) * t * 0.9), at(Wd, 2.4)); }
  let rr = 0; for (let c = 0; c < 8; c++) { const s = c % 2 ? 1 : -1; let x = cx + s * (hw + (c % 4) * 3 - 4), y = FL - 6; for (let i = 0; i < 150; i++) { y -= 0.8; x += (-s) * (y < FL - PH - 4 ? 0.8 + Math.sin(i / 7 + c) * 0.3 : Math.sin(i / 9 + c) * 0.4); const lim = FL - PH - 4 - hw * 0.9 * Math.sqrt(Math.max(0, 1 - ((x - cx) / hw) ** 2)); if (y < lim - 2) y += 0.5; T.px(x, y, at(Bk, 2.6)); T.px(x + 1, y, at(Bk, 3.4)); if (i % 4 === 1) { const lx = x + (i % 8 < 4 ? 3 : -3); T.rect(lx - 1, y - 1, 4, 2, at(Gs, 2 + (hash(c, i, 3) > 0.6 ? 1 : 0))); T.rect(lx, y - 2, 2, 1, at(Lf, 3)); } if (i % 13 === 6) { const white = hash(c, i, 4) > 0.45, R = white ? Mb : E.carpet, b = white ? 6 : 2.4, rx = Math.round(x), ry = Math.round(y) - 3; T.rect(rx - 2, ry - 1, 6, 4, at(R, b - 0.6)); T.rect(rx - 1, ry - 2, 4, 6, at(R, b)); T.px(rx + 1, ry, at(E.gold, 2)); } } }
  for (let x = cx - 36; x < cx + 36; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 18 + j, at(Mb, [5, 4.2, 3, 1.6][j])); for (const dx of [-34, 26]) for (let y = FL - 14; y < FL; y++) for (let i = 0; i < 9; i++) T.px(cx + dx + i, y, at(Mb, 3.6 + (i < 2 ? -1 : i > 6 ? 0.8 : 0.2)));
  for (let x = cx - 34; x < cx + 34; x++) for (const y of [FL - 34, FL - 28, FL - 22]) { T.px(x, y, at(Wd, 3.2)); T.px(x, y + 1, at(Wd, 1.8)); } for (const dx of [-32, 32]) for (let y = FL - 36; y < FL - 18; y++) T.px(cx + dx, y, at(Wd, 2.6));
  brighten(T, 0); }); }

export function tieredFountain() { return mk(214, (T, cx) => { const FL = 210;
  for (let j = 0; j < 22; j++) { const hw = 55 - (j < 4 ? 0 : j > 16 ? Math.round((j - 16) * 1.5) : 0); for (let x = -hw; x <= hw; x++) { const u = x / hw; T.px(cx + x, FL - 22 + j, at(Mb, 3.6 + (u > 0.6 ? 1 : u < -0.6 ? -1.1 : 0) + (j === 0 ? 1.6 : j === 3 ? -1 : 0) + (j > 18 ? -1 : 0) + ((x + 200) % 14 === 0 && j > 4 && j < 17 ? -0.8 : 0))); } }
  for (let x = -50; x <= 50; x++) T.px(cx + x, FL - 20, at(Wt, 2.6 + (x % 9 === 0 ? 1 : 0))); for (let x = -50; x <= 50; x++) T.px(cx + x, FL - 19, at(Wt, 1.6));
  vase(T, cx, FL - 76, [4, 4, 5, 6, 7, 7, 6, 5, 4, 4, 4, 4, 4, 5, 6, 6, 5, 4, 4, 4, 4, 5, 6, 7, 8, 8, 7, 6, 5, 4], 3.9, Mb, 3);
  for (let j = 0; j < 8; j++) { const hw = 38 - j * 1.5; for (let x = -Math.round(hw); x <= Math.round(hw); x++) T.px(cx + x, FL - 82 + j, at(Mb, 3.8 + (x > hw * 0.4 ? 1 : x < -hw * 0.5 ? -1 : 0) + (j === 0 ? 1.4 : 0) - (j > 5 ? 0.8 : 0))); } for (let x = -34; x <= 34; x++) T.px(cx + x, FL - 82, at(Wt, 3));
  vase(T, cx, FL - 134, [3, 3, 3, 3, 4, 5, 5, 4, 3, 3, 3, 3, 3, 4, 5, 6, 5, 4, 3, 3, 3, 3, 3, 3, 4, 5, 6, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 0);
  for (let j = 0; j < 7; j++) { const hw = 22 - j; for (let x = -hw; x <= hw; x++) T.px(cx + x, FL - 142 + j, at(Mb, 3.9 + (x > hw * 0.4 ? 1 : x < -hw * 0.5 ? -1 : 0) + (j === 0 ? 1.4 : 0) - (j > 4 ? 0.8 : 0))); } for (let x = -19; x <= 19; x++) T.px(cx + x, FL - 142, at(Wt, 3));
  vase(T, cx, FL - 182, [1, 2, 2, 3, 3, 3, 3, 2, 2, 2, 2, 3, 3, 4, 4, 3, 3, 3, 3, 4, 4, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], 4, Mb, 0); T.ellipse(cx, FL - 186, 4, 4, (x, y, u, v) => at(Mb, 4.4 + (u * 0.5 - v * 0.7 > 0.3 ? 1.2 : -0.8)));
  // water: jets leaving the finial in arcs to the upper bowl, a sheet over each lip falling flared to the next basin, a few drops
  const G = E.glass;
  for (const s of [-1, 1, -0.5, 0.5]) for (let t = 0; t <= 1; t += 0.02) { const x = cx + Math.round(s * 18 * t), y = FL - 204 + Math.round(t * 22 + (1 - Math.pow(1 - t, 2)) * -14 + t * t * 20); T.px(x, y, at(G, 4 + (s > 0 ? 0.6 : 0))); T.px(x + 1, y, at(G, 3)); }
  for (let y = FL - 214 + 14; y < FL - 188; y++) T.rect(cx, y, 1, 1, at(G, 4.4));
  for (const [rim, y0, y1, flare] of [[22, FL - 141, FL - 84, 8], [36, FL - 81, FL - 21, 12]]) for (const s of [-1, 1]) for (let y = y0; y < y1; y++) { const t = (y - y0) / (y1 - y0), x = cx + s * Math.round(rim + t * t * flare); T.px(x, y, at(G, 3.2 + (s > 0 ? 0.8 : 0) + (y % 6 < 2 ? 0.6 : 0))); T.px(x + s, y, at(G, 2.2)); if (t > 0.1) T.px(x - s, y, at(G, 2.6)); }
  for (let k = 0; k < 6; k++) T.px(cx - 40 + k * 16 + (k % 2) * 3, FL - 24 - (k % 3) * 2, at(G, 4.6)); brighten(T, 0); }); }

export function fountainPavilion() { return mk(256, (T, cx) => { const FL = 252, ytop = FL - 150;
  slab(T, cx - 112, FL - 8, 224, 8, 3.3); slab(T, cx - 104, FL - 16, 208, 8, 3.5);
  fillP(T, () => true, cx - 98, ytop, cx + 99, FL - 16, (x, y) => at(Dp, 0.6 + (y > FL - 40 ? 0.4 : 0)));
  // the basin stands on a stem on a round plinth that rests on the floor; a jet rises from it
  slab(T, cx - 22, FL - 32, 44, 16, 3.9, 8); for (let x = cx - 24; x <= cx + 24; x++) T.px(x, FL - 33, at(Mb, 5.2));
  vase(T, cx, FL - 76, [3, 3, 4, 4, 4, 5, 5, 4, 4, 4, 4, 4, 4, 4, 5, 5, 6, 6, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 3.9, Mb, 0);
  for (let j = 0; j < 8; j++) { const hw = 28 - j * 1.4; for (let x = -Math.round(hw); x <= Math.round(hw); x++) T.px(cx + x, FL - 84 + j, at(Mb, 3.9 + (x > hw * 0.4 ? 1 : x < -hw * 0.5 ? -1 : 0) + (j === 0 ? 1.4 : 0) - (j > 5 ? 0.8 : 0))); } for (let x = -26; x <= 26; x++) T.px(cx + x, FL - 84, at(Wt, 3.2));
  for (let y = FL - 118; y < FL - 85; y++) T.px(cx, y, at(E.glass, 4 + (y % 7 < 2 ? 0.6 : 0))); for (const s of [-1, 1]) for (let t = 0; t < 1; t += 0.04) T.px(cx + s * Math.round(t * 14), FL - 118 + Math.round(t * t * 30), at(E.glass, 3.4));
  for (let k = 0; k < 4; k++) col(T, cx - 88 + k * 59, ytop + 14, FL - 16, 14, 3.8, 8, 8);
  entab(T, cx - 108, cx + 108, ytop); for (let i = 0; i < 12; i++) T.rect(cx - 104 + i * 18, ytop + 4, 12, 4, at(Mb, 3 + (i % 2 ? 0.3 : -0.3)));
  for (let j = 0; j < 62; j++) { const hw = Math.round(112 * (1 - j / 62) + 2); for (let x = -hw; x <= hw; x++) T.px(cx + x, ytop - 1 - j, at(E.verdigris, 1 + (x > hw * 0.3 ? 1 : x < -hw * 0.4 ? -0.8 : 0) + (j % 6 === 5 ? -0.6 : 0))); }
  for (let y = ytop - 78; y < ytop - 60; y++) T.px(cx, y, at(Bz, 3)); bellBig(T, cx, ytop - 90, 14, E.gold, 3, {});
  ivy(T, cx + 60, ytop + 20, cx + 108, FL - 20, { seed: 2, dens: 0.7 }); brighten(T, 0); }); }

export function cypressGrove() { return mk(306, (T, cx) => { const FL = 302;
  for (const [dx, h, w, sd] of [[-48, 220, 40, 1], [34, 296, 52, 2], [-4, 150, 36, 3]]) { for (let y = FL - 14; y < FL; y++) for (let x = -3; x <= 3; x++) T.px(cx + dx + x, y, at(Bk, 2.4 + (x > 0 ? 1 : 0))); cypress(T, cx + dx, FL - 8, h, w, Lf, 2.4, { seed: sd }); }
  mass(T, cx + 72, FL - 30, 28, Lf, 2.2, 5); T.rect(cx + 68, FL - 8, 5, 8, at(Bk, 2)); bench(T, cx - 100, cx + 20, FL); brighten(T, 0); }); }
import { cypress } from './_bgobj_kit.mjs';

export function wisteriaArbor() { return mk(226, (T, cx) => { const FL = 222, BY = FL - 128;
  for (const dx of [-140, -48, 48, 140]) col(T, cx + dx, BY, FL, 14, 3.8, 8, 8);
  entab(T, cx - 154, cx + 154, BY - 12);
  // oak rafters crossing over the beam: their ends stand out each side, purlins on top, the foliage draped over and hanging
  for (let x = cx - 150; x < cx + 150; x += 14) for (let y = BY - 30; y < BY - 12; y++) for (let i = 0; i < 6; i++) T.px(x + 4 + i, y, at(Wd, i === 0 ? 1.4 : i === 5 ? 2.8 : y === BY - 30 ? 3.2 : 2.2));
  for (let x = cx - 154; x < cx + 154; x++) for (let y = BY - 34; y < BY - 30; y++) T.px(x, y, at(Wd, y === BY - 34 ? 3.6 : 2.2));
  for (let k = 0; k < 26; k++) { const x = cx - 150 + hash(k, 1, 3) * 300; if (hash(k, 9, 3) > 0.7) continue; mass(T, x, BY - 26 - Math.floor(hash(k, 2, 3) * 8), 13 + Math.floor(hash(k, 3, 3) * 7), hash(k, 7, 3) > 0.5 ? Gs : Lf, 2.2, k + 3); }
  for (let k = 0; k < 64; k++) { const x = cx - 150 + Math.floor(hash(k, 5, 4) * 300); if (Math.min(Math.abs(x - cx - 140), Math.abs(x - cx + 140), Math.abs(x - cx - 48), Math.abs(x - cx + 48)) < 9) continue; raceme(T, x, BY - 2, 24 + Math.floor(hash(k, 6, 4) * 62), 5 + (k % 4) * 2, k); }
  bench(T, cx - 34, cx + 40, FL);
  for (const dx of [-100, 100]) { const lx = cx + dx; for (let y = BY - 10; y < BY + 40; y++) T.px(lx, y, at(Ir, 3)); for (let j = 0; j < 11; j++) for (let i = -2; i <= 2; i++) T.px(lx + i, BY + 40 + j, Math.abs(i) === 2 || j === 10 ? at(Ir, 2.4 + (i > 0 ? 1 : 0)) : at(E.wax, 1.2)); flame(T, lx, BY + 46, 4, 1); pool(T, lx, BY + 46, 30, 30, 1); }
  brighten(T, 0); }); }
import { raceme } from './_bgobj_kit.mjs';

export function greatUrn() { return mk(236, (T, cx) => { const FL = 232;
  slab(T, cx - 56, FL - 8, 112, 8, 3.3); slab(T, cx - 48, FL - 16, 96, 8, 3.6); slab(T, cx - 34, FL - 72, 68, 56, 3.8, 12); for (let x = cx - 38; x <= cx + 38; x++) for (let j = 0; j < 5; j++) T.px(x, FL - 76 + j, at(Mb, [5, 4, 2.4, 3.2, 2][j]));
  // an amphora: a flared lip, a slim neck, a shoulder swelling to an egg-shaped body, a short stem and a foot
  const prof = [9, 9, 7, 5, 4, 4, 4, 4, 4, 5, 7, 10, 14, 18, 21, 23, 24, 25, 25, 25, 24, 23, 21, 19, 16, 13, 10, 8, 6, 5, 4, 4, 5, 8, 11, 12];
  const top = FL - 76 - prof.length; vase(T, cx, top, prof, 3.9, Mb, 0); for (let y = top + 14; y < top + 30; y++) if ((y - top) % 5 === 0) for (let x = -20; x <= 20; x++) if (Math.abs(x) < prof[y - top] - 1) T.px(cx + x, y, at(Mb, 2.6));
  for (const s of [-1, 1]) for (let a = 0; a <= 1; a += 0.015) { const x = cx + s * (5 + Math.sin(a * Math.PI * 0.9) * 15), y = top + 6 + a * 24; for (let i = 0; i < 3; i++) T.px(Math.round(x) + i - 1, Math.round(y), at(Mb, 3.2 + (s > 0 ? 1.2 : -0.6))); }
  for (let a = 0; a <= 1; a += 0.02) { const x = cx - 20 + a * 40, y = top + 22 + Math.round(Math.sin(a * Math.PI) * 7); T.rect(Math.round(x), y, 3, 2, at(Lf, 2.4 + ((a * 50 | 0) % 2) + (x > cx ? 0.6 : 0))); }
  ivy(T, cx + 10, top + 24, cx + 50, FL - 10, { seed: 9, dens: 0.6 }); brighten(T, 0); }); }

export function gableRuin() { return mk(316, (T, cx) => { const FL = 312, x0 = cx - 150, x1 = cx + 150;
  const top = (x) => { const u = (x - x0) / 300; return u < 0.5 ? FL - 220 + (Math.abs(x - (cx - 30)) * 0.55) : FL - 110 - Math.round(Math.sin(u * 14) * 8) - (u < 0.62 ? 30 : 0) + Math.floor(hash(x >> 4, 3, 5) * 3) * 8; };
  for (let x = x0; x < x1; x++) { const t = Math.floor(top(x) / 8) * 8; for (let y = t; y < FL; y++) { const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, 13); let b = 3.3 + (hv > 0.8 ? 0.6 : hv < 0.2 ? -0.5 : 0) + (x > x1 - 30 ? 0.3 : 0); if (ry === 0) b += 1; else if (ry === 7) b -= 1.2; else if ((x + (r % 2) * 12) % 24 === 0) b -= 0.9; if (y === t) b = 5.2; T.px(x, y, at(Mb, b)); } }
  // a stone rose: a ring, a hub, eight trefoil lights cut through, spokes of stone between
  const rcx = cx - 30, rcy = FL - 150; T.ellipse(rcx, rcy, 38, 38, (x, y, u, v) => at(Mb, Math.hypot(u, v) > 0.9 ? 5 : 3.8 + (u * 0.5 - v * 0.7 > 0.4 ? 0.6 : 0)));
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8, fx = Math.round(rcx + Math.cos(a) * 21), fy = Math.round(rcy + Math.sin(a) * 21), f = foilP(fx, fy, 8, 3, a + Math.PI); if (k === 3 || k === 6) continue; for (let y = fy - 10; y <= fy + 10; y++) for (let x = fx - 10; x <= fx + 10; x++) if (f(x, y)) T.px(x, y, 0); }
  for (let y = rcy - 6; y <= rcy + 6; y++) for (let x = rcx - 6; x <= rcx + 6; x++) if (Math.hypot(x - rcx, y - rcy) < 5.5) T.px(x, y, at(Mb, 2));
  for (const lx of [cx - 70, cx + 14]) { fillP(T, lancet(lx, FL - 76, 14), lx - 15, FL - 120, lx + 16, FL - 24, () => 0); ring(T, 'lancet', lx, FL - 76, 14, 5, FL - 24, Mb, 4.4, { seed: 490, n: 5 }); for (let x = lx - 20; x <= lx + 20; x++) { T.px(x, FL - 24, at(Mb, 5)); T.px(x, FL - 23, at(Mb, 2)); } }
  for (let y = FL - 150; y < FL; y++) for (let x = x1 - 34; x < x1 - 8; x++) { const w = y < FL - 80 ? 14 : 26; if (x < x1 - 8 - w) continue; const u = (x - x1 + 34) / 26; T.px(x, y, at(Mb, 3.6 + (u > 0.8 ? 0.9 : u < 0.1 ? -1 : 0.1) + (y % 8 === 7 ? -1 : 0))); }
  const sx = x1 - 60, sy = top(sx); for (let y = sy - 24; y < sy; y++) T.px(sx + Math.round(Math.sin(y / 6)), y, at(Bk, 3)); mass(T, sx, sy - 34, 16, Gs, 2.4, 5);
  ivy(T, x0 + 10, FL - 200, x0 + 120, FL - 14, { seed: 31, dens: 1.0 }); ivy(T, cx + 40, FL - 110, cx + 110, FL - 14, { seed: 32, dens: 0.8 }); brighten(T, 0); }); }

export function lilyPool() { return mk(154, (T, cx) => { const FL = 150;
  for (let x = cx - 200; x < cx + 200; x++) for (let j = 0; j < 22; j++) T.px(x, FL - 22 + j, at(Mb, [5.6, 4.6, 3.4, 2.4, 3.4, 3.6, 3.6, 3.4, 3.4, 3.4, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3, 2.6, 2.2, 2, 1.6][j] + ((x + (j > 4 ? 20 : 0)) % 40 === 0 && j > 4 ? -1.2 : 0)));
  for (let x = cx - 192; x < cx + 192; x++) { T.px(x, FL - 24, at(Wt, 3.4 + (x % 11 === 0 ? 0.8 : 0))); T.px(x, FL - 25, at(Wt, 2)); }
  for (let k = 0; k < 11; k++) { const px = cx - 160 + k * 32 + Math.floor(hash(k, 1, 3) * 12), w = 9 + Math.floor(hash(k, 2, 3) * 8); T.ellipse(px, FL - 25, w, 2, (x, y, u) => at(Lf, 2.4 + (u > 0.2 ? 0.8 : 0))); if (k % 3 === 1) for (let j = 0; j < 6; j++) for (let i = -(j > 2 ? 5 - j : j) - 1; i <= (j > 2 ? 5 - j : j) + 1; i++) T.px(px + i, FL - 33 + j, at(Mb, 6 + (i > 0 ? 0.6 : -0.4) - (j > 4 ? 0.8 : 0))); }
  slab(T, cx - 18, FL - 56, 36, 30, 3.8, 10); for (let x = cx - 20; x < cx + 20; x++) T.px(x, FL - 58, at(Mb, 5)); bigStatue(T, cx, FL - 58, 74, { pose: 'urn', b: 4.8, seed: 5 });
  for (const s of [-1, 1]) { const px = cx + s * 190; for (let y = FL - 74; y < FL - 22; y++) for (let x = px - 8; x < px + 8; x++) T.px(x, y, at(Mb, 3.8 + (x < px - 5 ? -1 : x > px + 3 ? 0.8 : 0.1) + (y % 8 === 7 ? -1 : 0))); for (let x = px - 10; x < px + 10; x++) for (let j = 0; j < 3; j++) T.px(x, FL - 78 + j, at(Mb, [5.2, 4, 2.4][j])); vase(T, px, FL - 98, [1, 2, 3, 4, 4, 3, 3, 3, 4, 5, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 0); }
  brighten(T, 0); }); }

export function grottoNymph() { return mk(236, (T, cx) => { const FL = 232;
  for (let y = FL - 200; y < FL; y++) for (let x = cx - 100; x < cx + 100; x++) { const r = Math.floor(y / 14), ry = y % 14, hv = hash(Math.floor((x + (r % 2) * 20) / 40), r, 7); let t = 3 + (hv > 0.75 ? 0.6 : hv < 0.25 ? -0.6 : 0); if (ry === 0) t += 1.2; else if (ry === 13) t -= 1.4; else if ((x + (r % 2) * 20) % 40 === 0) t -= 1.2; T.px(x, y, at(Mb, t)); }
  const hw = 40, ys = FL - 112; fillP(T, roundArch(cx, ys, hw), cx - hw, ys - hw, cx + hw + 1, FL - 40, (x, y) => at(Dp, 0.7 + (x > cx + 18 ? 0.5 : 0))); ring(T, 'round', cx, ys, hw, 10, FL - 40, Mb, 4, { seed: 510, n: 8 });
  for (let y = ys - hw; y < ys; y++) for (let x = cx - hw; x <= cx + hw; x++) if (roundArch(cx, ys, hw)(x, y)) { const a = Math.atan2(ys - y - 0.5, x + 0.5 - cx), r = Math.hypot(x + 0.5 - cx, y + 0.5 - ys); T.px(x, y, at(Mb, 2.6 + (Math.floor(a / (Math.PI / 11)) & 1 ? 0.9 : -0.2) + (r > hw - 4 ? 0.7 : 0) + (x > cx ? 0.3 : 0))); }
  // a bronze lion-mask spout on the back wall of the niche; the water leaves its mouth and arcs into the shell basin
  const mx = cx + 20, my = FL - 112; T.ellipse(mx, my, 6, 7, (x, y, u, v) => at(Bz, 2.6 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : -0.4))); T.rect(mx - 2, my + 3, 5, 3, at(Dp, 0.4));
  for (let t = 0; t <= 1; t += 0.02) T.px(mx + 1 + Math.round(t * 8), my + 6 + Math.round(t * 6 + t * t * 38), at(E.glass, 3.8 + (t * 20 % 2 < 1 ? 0.6 : 0)));
  bigStatue(T, cx - 10, FL - 52, 78, { pose: 'urn', b: 4.8, seed: 9 });
  for (let j = 0; j < 12; j++) { const w2 = 32 - j; for (let x = -w2; x <= w2; x++) T.px(cx + x, FL - 52 + j, at(Mb, 3.8 + (x > w2 * 0.4 ? 1 : x < -w2 * 0.5 ? -1 : 0) + (j === 0 ? 1.4 : 0) + ((Math.abs(x) % 6 === 0 && j > 2) ? -0.8 : 0))); } for (let x = -30; x <= 30; x++) T.px(cx + x, FL - 50, at(Wt, 3));
  for (let y = FL - 40; y < FL; y++) for (let x = cx - 8; x <= cx + 8; x++) T.px(x, y, at(Mb, 3.6 + (x > cx + 2 ? 0.9 : -0.8)));
  ivy(T, cx - 100, FL - 190, cx - 30, FL - 20, { seed: 21, dens: 1.0 }); brighten(T, 0); }); }

export function dovecote() { return mk(254, (T, cx) => { const FL = 250, hw = 56;
  for (let y = FL - 170; y < FL; y++) for (let x = cx - hw; x < cx + hw; x++) { const u = (x - cx) / hw, r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 18), r, 4); let t = 3.4 + (u < -0.55 ? -1.2 : u < -0.2 ? -0.4 : u > 0.55 ? 0.9 : u > 0.2 ? 0.4 : 0) + (hv > 0.8 ? 0.4 : hv < 0.2 ? -0.4 : 0); if (ry === 7) t -= 1; if (ry === 0) t += 0.6; T.px(x, y, at(Mb, t)); }
  // pigeonholes staggered in their own ranks, each with its own little landing ledge; the gaps between ranks differ
  for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) { const jit = Math.floor(hash(c, r, 11) * 7) - 3, u = ((c + 0.5 + (r % 2) * 0.5) / 6) * 2 - 1 + 0.04; if (Math.abs(u) > 0.88) continue; const hx = Math.round(cx + Math.sin(u * Math.PI / 2) * hw), sc = Math.cos(u * Math.PI / 2), y = FL - 156 + r * 20 + jit; const ww = Math.max(2, Math.round(2.4 + sc * 1.8)); fillP(T, (xx, yy) => Math.abs(xx - hx) <= ww && yy >= y + 2, hx - ww - 1, y, hx + ww + 2, y + 11, () => at(Dp, 0.5)); T.rect(hx - ww, y, 2 * ww + 1, 2, at(Mb, 4)); T.rect(hx - ww - 1, y + 11, 2 * ww + 3, 2, at(Mb, 5)); T.rect(hx - ww - 1, y + 13, 2 * ww + 3, 1, at(Mb, 1.8)); }
  for (let i = 0; i < 3; i++) { const px = [cx - 18, cx + 30, cx - 38][i], py = [FL - 108, FL - 84, FL - 128][i]; T.ellipse(px, py - 3, 4, 3, (x, y, u, v) => at(Mb, 4.4 + (u > 0 ? 0.6 : -0.6))); T.rect(px + 3, py - 6, 3, 3, at(Mb, 4.6)); }
  for (let x = cx - hw - 4; x < cx + hw + 4; x++) for (let j = 0; j < 8; j++) T.px(x, FL - 176 + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 3, 3.4, 1.8][j]));
  for (let j = 0; j < 44; j++) { const w2 = Math.round((hw + 6) * (1 - j / 44) * (1 - j / 120)); for (let x = -w2; x <= w2; x++) T.px(cx + x, FL - 177 - j, at(E.verdigris, 1 + (x > w2 * 0.3 ? 1 : x < -w2 * 0.4 ? -0.8 : 0) + (j % 5 === 4 ? -0.6 : 0))); } for (let j = 0; j < 14; j++) { const w2 = Math.max(1, 7 - Math.round(j * 0.4)); for (let x = -w2; x <= w2; x++) T.px(cx + x, FL - 218 - j, at(Mb, 4 + (x > 0 ? 1 : -0.6))); } T.rect(cx - 1, FL - 236, 3, 8, at(Bz, 3));
  fillP(T, roundArch(cx, FL - 22, 9), cx - 10, FL - 32, cx + 11, FL, () => at(Dp, 0.4)); ring(T, 'round', cx, FL - 22, 9, 4, FL, Mb, 4.2, { seed: 520, n: 4 }); for (let k = 0; k < 2; k++) slab(T, cx - 28 - k * 4, FL - (k + 1) * 4, 56 + k * 8, 4, 3.4);
  ivy(T, cx + 20, FL - 150, cx + 56, FL - 10, { seed: 3, dens: 0.8 }); brighten(T, 0); }); }

// a great tree: a trunk that divides into limbs, each limb ending in a hard-edged cluster of leaf masses
function limbs(T, cx, yb, trunkW, fork, ends, R, b, sd, o = {}) {
  for (let y = fork; y < yb; y++) { const t = (y - fork) / (yb - fork), hw = Math.round(trunkW * (0.6 + t * 0.55) + Math.sin(y / 8) * 1.5); for (let x = -hw; x <= hw; x++) { const u = x / hw; T.px(cx + x + Math.round(Math.sin(y / 17 + sd) * 3), y, at(Bk, 1.6 + (u > 0.4 ? 1.3 : u < -0.5 ? -0.8 : 0) + (Math.floor((x + 400) / 4) % 3 === 0 ? -0.5 : 0))); } }
  for (const [ex, ey] of ends) { const n = 40; for (let i = 0; i <= n; i++) { const t = i / n, x = cx + (ex - cx) * t, y = fork + 10 + (ey - fork - 10) * (t * t * 0.5 + t * 0.5) + (1 - t) * 4, w = Math.max(2, Math.round(trunkW * 0.45 * (1 - t) + 2)); T.rect(Math.round(x) - w, Math.round(y) - w, 2 * w + 1, 2 * w + 1, at(Bk, 1.8)); T.rect(Math.round(x) + (w >> 1), Math.round(y) - w, w + 1, 2 * w + 1, at(Bk, 2.8)); } }
  for (const [ex, ey, r] of ends.map(([a, b2, r2]) => [a, b2, r2 || 40])) mass(T, ex, ey - 6, r, R, b, Math.floor(ex + sd)); }
export function ancientYew() { return mk(256, (T, cx) => { const FL = 252;
  limbs(T, cx, FL, 24, FL - 110, [[cx - 100, FL - 160, 46], [cx - 40, FL - 196, 52], [cx + 30, FL - 200, 54], [cx + 96, FL - 156, 46], [cx - 130, FL - 100, 34], [cx + 128, FL - 104, 34], [cx, FL - 150, 50]], Lf, 1.8, 7);
  fillP(T, (x, y) => Math.hypot((x - cx - 2) / 11, (y - (FL - 28)) / 22) < 1, cx - 14, FL - 52, cx + 16, FL - 4, () => at(Dp, 0.3));
  for (let x = cx - 96; x < cx + 96; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 22 + j, at(Mb, [5, 4.2, 3, 1.6][j])); for (let x = cx - 94; x < cx + 94; x += 34) for (let y = FL - 18; y < FL; y++) for (let i = 0; i < 12; i++) T.px(x + i, y, at(Mb, 3.6 + (i < 2 ? -1 : i > 9 ? 0.8 : 0.2)));
  for (let y = FL - 36; y < FL - 22; y++) T.px(cx + 60, y, at(Ir, 3)); T.rect(cx + 52, FL - 48, 17, 12, at(Bz, 2.4)); T.rect(cx + 52, FL - 48, 17, 1, at(Bz, 4.4)); for (let i = 0; i < 3; i++) T.rect(cx + 55, FL - 44 + i * 3, 11 - i * 2, 1, at(Bz, 4)); brighten(T, 0); }); }
export function weepingWillow() { return mk(306, (T, cx) => { const FL = 302;
  const ends = [[cx - 90, FL - 190, 40], [cx - 40, FL - 230, 44], [cx + 20, FL - 240, 46], [cx + 80, FL - 210, 42], [cx + 120, FL - 170, 34], [cx - 124, FL - 160, 34]];
  limbs(T, cx, FL, 18, FL - 150, ends, Lf, 2, 3);
  for (const [ex, ey, r] of ends) for (let i = -r + 4; i <= r - 4; i += 4) { const L = 24 + Math.floor(hash(i + ex, 2, 4) * hash(i, 7, 4) * 150), x = ex + i; for (let j = 0; j < L; j++) { const y = ey + 10 + j; if (y > FL - 6) break; T.px(x + Math.round(Math.sin(j / 14 + i) * 1.2), y, at(Lf, 1.8 + (i > 0 ? 0.8 : 0) + (j < 10 ? 0.4 : 0) - (j > L - 5 ? 0.8 : 0))); T.px(x + 1 + Math.round(Math.sin(j / 14 + i) * 1.2), y, at(Lf, 1.0)); T.px(x - 1 + Math.round(Math.sin(j / 14 + i) * 1.2), y, at(Gs, 1.6 + (j % 9 < 4 ? 0.8 : 0))); } }
  brighten(T, 0); }); }

export function buriedHead() { return mk(190, (T, cx) => { const FL = 186, R = Mb, B = 4.2, y0 = FL - 12;
  for (let x = cx - 130; x <= cx + 130; x++) { const h = Math.round(26 * Math.exp(-Math.pow((x - cx) / 80, 2) * 1.2)); for (let y = FL - h; y < FL; y++) T.px(x, y, at(E.earth, 1.6 + (y < FL - h + 3 ? 0.8 : 0))); }
  // profile facing right: a broken head: skull, brow ridge, straight nose (the tip lost), lips, a heavy chin, a jaw, an ear, a neck sunk in the mound
  puff(T, [P([[cx - 62, y0 - 4], [cx - 76, y0 - 58], [cx - 58, y0 - 120], [cx - 18, y0 - 146], [cx + 24, y0 - 140], [cx + 44, y0 - 114], [cx + 50, y0 - 100], [cx + 66, y0 - 74], [cx + 60, y0 - 66], [cx + 50, y0 - 62], [cx + 54, y0 - 50], [cx + 46, y0 - 28], [cx + 24, y0 - 12], [cx - 4, y0 - 6], [cx - 8, y0 + 2]])], R, B, { r: 12 });
  // hair: rows of curls over the skull, each a lit ball with a dark parting
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8 - r; c++) { const ang = Math.PI * (0.95 - (c + 0.5) / (8 - r) * 0.95 + r * 0.05), rad = 78 - r * 15, x = cx - 14 + Math.cos(ang) * rad * 0.9, y = y0 - 78 - Math.sin(ang) * rad * 0.9; if (y > y0 - 56 || x > cx + 36) continue; T.ellipse(x, y, 11, 10, (px, py, u, v) => at(R, B - 1.2 + (u * 0.5 - v * 0.75 > 0.3 ? 1.2 : u * 0.5 - v * 0.75 < -0.4 ? -1 : 0))); }
  puff(T, [Ee(cx - 6, y0 - 62, 9, 15)], R, B - 0.4, { r: 6 });
  // the eye socket under a heavy brow, the lids closed; a broken nose; lips; cracks
  T.ellipse(cx + 34, y0 - 98, 9, 6, (x, y, u, v) => at(R, B - 2.4 + (u * 0.5 - v * 0.7 > 0.3 ? 0.8 : 0))); T.rect(cx + 28, y0 - 99, 12, 2, at(R, B - 0.4)); T.rect(cx + 26, y0 - 106, 18, 2, at(R, B + 1));
  T.rect(cx + 44, y0 - 70, 14, 2, at(R, B - 2.2)); T.rect(cx + 44, y0 - 62, 10, 2, at(R, B - 1.6)); for (let j = 0; j < 10; j++) for (let i = 0; i < 8; i++) if (i + j > 8) T.px(cx + 66 - i, y0 - 76 + j, 0);
  for (let i = 0; i < 46; i++) T.px(cx - 8 + Math.round(i * 0.5 + Math.sin(i / 3) * 2), y0 - 140 + i, at(R, 1.4)); for (let i = 0; i < 24; i++) T.px(cx + 30 - i, y0 - 40 + Math.round(i * 0.3), at(R, 1.6));
  for (let k = 0; k < 14; k++) { const x = cx - 100 + Math.floor(hash(k, 1, 4) * 200); T.rect(x, FL - 28 + Math.floor(hash(k, 2, 4) * 14), 2, 6, at(Gs, 2.4)); }
  ivy(T, cx - 70, y0 - 130, cx - 10, y0 - 40, { seed: 8, dens: 0.8 }); brighten(T, 0); }); }

function mass(T, cx, cy, r, R, b, sd) { const n = 7; for (let k = 0; k < n; k++) { const a = hash(k, 1, sd) * 6.28, d = r * 0.55 * hash(k, 2, sd), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.7, rr = r * (0.32 + hash(k, 3, sd) * 0.22); crown(T, Math.round(x), Math.round(y), rr * 1.2, rr, R, b + (y < cy ? 0.3 : -0.2), { seed: sd * 7 + k, sc: 0.28, lobes: 9 }); }
  for (let k = 0; k < 6; k++) { const a = hash(k, 5, sd) * 6.28, x0 = cx + Math.cos(a) * r * 0.7, y0 = cy + Math.sin(a) * r * 0.55; for (let i = 0; i < 7; i++) T.px(Math.round(x0 + Math.cos(a) * i), Math.round(y0 + Math.sin(a) * i), at(Bk, 2)); crown(T, Math.round(x0 + Math.cos(a) * 8), Math.round(y0 + Math.sin(a) * 8), 6, 5, R, b + 0.5, { seed: sd + k, sc: 0.3, lobes: 6 }); } }
