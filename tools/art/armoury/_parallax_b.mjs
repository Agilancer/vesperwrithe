import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Pl, Lt, Rg, Bn, Gl, Wx, bricks, planks, beam, post, strap, arch, spr, bell, sword, spear, halberd, axe, bow, shieldRound, shieldKite, banner, chainV, flame, lamp, cask, helm, brazier, crenels, pool, shade, sink, stroke, armourStand, pennant, rod, relief, bricks8, oak, plinth8, mace, rail, footBoard } from './_parallax_kit.mjs';
import { cornice } from './_parallax_a.mjs';

// 8. a barrack's rafters, ties and hanging lamps, helms on pegs below
export function barrackRafters() { const T = new Tx(192); planks(T, 0, 0, W, 192, Wd, 1.2, { pw: 16, seed: 12 });
  for (let k = 0; k < 8; k++) { const x0 = k * 64, L = [], R = []; for (let t = 0; t <= 1; t += 0.01) { L.push([x0 + 32 * t, 112 - 94 * t]); R.push([x0 + 64 - 32 * t, 112 - 94 * t]); } stroke(T, L, 5, Wd, 3); stroke(T, R, 5, Wd, 3); if (k % 3 !== 2) post(T, x0 + 30, 16, 112, 4, Wd, 2.6); beam(T, x0 + 12 + (k % 2) * 4, 52 + (k % 3) * 12, x0 + 52 - (k % 2) * 4, 4, Wd, 2.8); if (k % 3 === 1) { rod(T, x0 + 10, 112, x0 + 54, 64, Wd, 2.2, 2); rod(T, x0 + 54, 112, x0 + 10, 64, Wd, 2.2, 2); } }
  beam(T, 0, 110, W, 9, Wd, 3.2); beam(T, 0, 36, W, 4, Wd, 2.4);
  for (let k = 0; k < 8; k++) { if (k % 2 === 0) lamp(T, k * 64 + 32, 140 + (k % 4) * 4, { len: 30 + (k % 4) * 4 }); else { chainV(T, k * 64 + 32, 119, 138, Ir, 2.6); T.rect(k * 64 + 29, 138, 7, 2, at(Ir, 2.4)); } }
  for (let x = 0; x < W; x++) for (let y = 172; y < 192; y++) T.px(x, y, at(Wd, y < 174 ? 3 : 1.4 + ((x % 32) < 2 ? -0.6 : 0)));
  for (let k = 0; k < 16; k++) { const cx = k * 32 + 16; T.rect(cx - 1, 158, 3, 2, at(Ir, 3)); if (k % 2) helm(T, cx, 150, { R: Pl, b: 1.4 + (k % 4 === 1 ? 0.4 : 0) }); else { T.rect(cx - 1, 160, 3, 10, at(Lt, 1.8 + (k % 4 === 0 ? 0.6 : 0))); } }
  for (let k = 0; k < 8; k += 2) pool(T, k * 64 + 32, 150, 44, 50, 3); shade(T, 0, 0, W, 30, 1); return T; }

// 9. a vaulted cellar: five bays of different spans, each stocked differently (casks, round shot in a frame, bolt crates, a tun on its cradle, a rack of powder kegs)
export function caskVault() { const T = new Tx(224); bricks8(T, 0, 0, W, 224, Dp, 2.4, { bw: 16, seed: 14 });
  const BAYS = [[0, 104], [104, 88], [192, 120], [312, 96], [408, 104]];
  const ball = (x, y) => spr(T, x - 2, y - 2, ['.kkk.', 'kmhhk', 'kmmhk', 'kddmk', '.kkk.'], { k: at(Ir, 0.5), m: at(Ir, 2.6), h: at(Ir, 4.4), d: at(Ir, 1.5) });
  BAYS.forEach(([sx, w], k) => { const cx = sx + w / 2, hw = w / 2 - 8, rise = Math.round(hw * 0.9);
    arch(T, cx, 96, hw, 196, (x, y) => at(Dp, 0.3 + (y > 150 ? 0.5 : 0)), { rise, t: 8, R: St, base: 2.8, n: 12 });
    if (k === 0) { for (let i = 0; i < 3; i++) cask(T, cx - 28 + i * 28, 196, 28, 34, Wd, 2.2); for (let i = 0; i < 2; i++) cask(T, cx - 14 + i * 28, 162, 28, 34, Wd, 1.8); }
    if (k === 1) { T.rect(cx - 24, 188, 48, 8, at(Wd, 1.8)); T.rect(cx - 24, 188, 48, 1, at(Wd, 3)); T.rect(cx - 24, 195, 48, 1, at(Wd, 0.8));                                  // the shot frame: a low timber base and a pyramid of round shot
      for (let r = 0; r < 7; r++) for (let i = 0; i < 7 - r; i++) ball(cx - 16 + r * 2.5 + i * 5 + 0.5, 184 - r * 4.5);
      T.rect(cx - 22, 160, 3, 30, at(Wd, 2)); T.rect(cx + 20, 160, 3, 30, at(Wd, 2.8)); }
    if (k === 2) { for (let r = 0; r < 3; r++) for (let i = 0; i < 2; i++) { const bx = cx - 40 + i * 42 + (r % 2) * 8, by = 196 - r * 22; oak(T, bx, by - 22, bx + 36, by, Wd, 2 + (r % 2 ? 0.4 : 0), { pw: 12, seed: 3 + r, knots: false }); strap(T, bx, by - 22, bx + 36, by - 20, Ir, 2.4); strap(T, bx, by - 3, bx + 36, by - 1, Ir, 2.4); strap(T, bx + 16, by - 22, bx + 19, by, Ir, 2.2); } }
    if (k === 3) { for (let j = 0; j < 40; j++) { const hh = Math.round(34 + Math.sin(j / 39 * Math.PI) * 5 - 6); for (let i = -hh; i <= hh; i++) { const u = i / hh; T.px(cx - 4 + i, 150 + j, at(Wd, 2 + (u > 0.35 ? 1 : u < -0.5 ? -0.8 : 0) + ((j % 13 === 3 || j % 13 === 4) ? -0.8 : 0) + (j === 0 ? 1 : 0))); } } for (let j = 0; j < 40; j += 12) { T.rect(cx - 38, 156 + j - 4, 69, 2, at(Ir, 2.6)); } T.rect(cx + 28, 164, 6, 3, at(Bz, 3.5)); T.rect(cx + 32, 167, 2, 5, at(Bz, 2.5)); for (let i = -2; i < 3; i++) T.rect(cx - 20 + i * 12, 190, 4, 6, at(Wd, 1.6)); }
    if (k === 4) { for (const x of [cx - 40, cx + 34]) post(T, x, 118, 196, 6, Wd, 2.2); for (let t = 0; t < 3; t++) { const sy = 196 - t * 26; for (let i = 0; i < 5; i++) cask(T, cx - 33 + i * 16, sy - 3, 14, 18, Wd, 1.6 + ((i + t) % 2 ? 0.6 : 0)); T.rect(cx - 40, sy - 3, 80, 3, at(Wd, 2.6)); T.rect(cx - 40, sy - 3, 80, 1, at(Wd, 3.8)); } }
    pool(T, cx + (k % 2 ? 26 : -26), 150, 54, 60, 2, { under: true, dither: 0.4 }); });
  for (const [b] of BAYS) { post(T, b - 8, 40, 198, 16, St, 3); post(T, b + 4, 40, 198, 3, St, 4.2); for (const [y, h, hi] of [[90, 6, 4.4], [188, 10, 3.6]]) { T.rect(b - 10, y, 20, h, at(St, 3.2)); T.rect(b - 10, y, 20, 1, at(St, hi)); T.rect(b - 10, y + h - 1, 20, 1, at(St, 1.4)); } }
  plinth8(T, 0, St, 3); for (let y = 198; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, (y - 198) % 8 === 0 ? 2.6 : 1.4 + ((x + (((y - 198) / 8) | 0) * 16) % 32 === 0 ? -0.8 : 0))); sink(T, 198, 224, 2, false); return T; }

// 10. chains and pulley beams: four hoists, a catenary and a winch drum
export function chainPulleys() { const T = new Tx(256); bricks8(T, 0, 0, W, 256, St, 1.2, { bw: 32, seed: 16 });
  const wheel = (cx, cy, r, th = 2) => { T.ellipse(cx, cy, r, r, (x, y, u, v) => (Math.hypot(u, v) > 1 - th / r ? at(Ir, 2.4 + (u + v < 0 ? -0.6 : 1.2)) : at(Dp, 0.2))); for (let a = 0; a < 6; a++) { const an = a * Math.PI / 3 + 0.3; rod(T, cx, cy, cx + Math.cos(an) * (r - 2), cy + Math.sin(an) * (r - 2), Ir, 2.4, 1); } T.rect(cx - 1, cy - 1, 3, 3, at(Ir, 4)); };
  beam(T, 0, 22, W, 14, Wd, 2.6); beam(T, 0, 120, W, 10, Wd, 2.2); post(T, 0, 36, 256, 12, Wd, 2.6); post(T, 128, 36, 256, 12, Wd, 2.6); post(T, 256, 36, 256, 12, Wd, 2.6); post(T, 384, 36, 256, 12, Wd, 2.6);
  // hoist 0: wheel and a hanging cask
  wheel(64, 56, 11); chainV(T, 53, 56, 150, Ir, 3); chainV(T, 75, 56, 100, Ir, 3); cask(T, 75, 140, 34, 34, Wd, 2.4); chainV(T, 75, 100, 106, Ir, 3);
  // hoist 1: block and tackle, an anvil hung from it
  wheel(188, 56, 9); wheel(200, 100, 7); chainV(T, 188, 56, 96, Ir, 2.8); chainV(T, 197, 56, 100, Ir, 2.6); chainV(T, 200, 107, 148, Ir, 3);
  T.poly([[182, 148], [218, 148], [214, 156], [206, 158], [206, 172], [214, 176], [186, 176], [194, 172], [194, 158], [184, 156]], (x, y) => at(Ir, 2.2 + (y < 150 ? 1.6 : 0) + (x > 205 ? 0.6 : 0)));
  // hoist 2: a catenary of heavy chain between two posts
  for (let x = 262; x <= 378; x++) { const t = (x - 320) / 58, y = 70 + Math.round(70 * (1 - t * t)) * 0; const yy = 56 + Math.round(50 * (1 - t * t)); T.px(x, yy, at(Ir, (x >> 1) % 2 ? 4 : 2.6)); T.px(x, yy + 1, at(Ir, 1.6)); if (x % 4 === 0) T.px(x, yy + 2, at(Ir, 2.4)); }
  for (const x of [276, 320, 364]) chainV(T, x, 40, 56 + Math.round(50 * (1 - ((x - 320) / 58) ** 2)), Ir, 2.6);
  // hoist 3: a winch drum with a crank and a rope going up
  T.rect(404, 150, 100, 14, at(Wd, 2.4)); post(T, 410, 90, 150, 8, Wd, 2.4); post(T, 492, 90, 150, 8, Wd, 2.4);
  for (let i = 0; i < 80; i++) for (let j = 0; j < 22; j++) { const u = (j - 11) / 11; T.px(418 + i, 104 + j, at(Wd, 2.6 + (u < -0.4 ? 1.2 : u > 0.5 ? -1.2 : 0) - (i % 8 === 0 ? 0.8 : 0))); }
  for (let i = 0; i < 80; i += 5) { T.rect(418 + i, 104, 1, 22, at(Rg, 1.6)); } strap(T, 418, 104, 422, 126, Ir, 2.6); strap(T, 494, 104, 498, 126, Ir, 2.6);
  rod(T, 500, 114, 516, 98, Wd, 2.8, 3); T.rect(514, 94, 5, 5, at(Ir, 3));  rod(T, 500, 115, 508, 115, Ir, 2, 1);
  for (let j = 44; j < 106; j++) { T.px(448, j, at(Rg, 2.6 + (j % 3 === 0 ? 0.8 : 0))); T.px(449, j, at(Rg, 1.4)); }
  for (let y = 214; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 217 ? 3.2 : 1 + ((x % 64) < 2 ? -0.6 : 0)));
  for (const x of [64, 200, 320, 460]) pool(T, x, 110, 50, 78, 3); sink(T, 0, 36, 2); sink(T, 214, 256, 2, false); return T; }

// a horse's head and neck seen from the front, looking over a half-door: 40 px from the ears to where the neck meets the door. cx = middle, y0 = tips of the ears.
function horseBust(T, cx, y0, R, b, o = {}) { const sh = (dx, j, v = 0) => at(R, b + (dx > 1 ? 0.9 : dx < -2 ? -0.9 : 0) + (j < 2 ? 0.5 : 0) + v);
  for (const s of [-1, 1]) for (let j = 0; j < 6; j++) for (let i = 0; i < (j < 2 ? 1 : j < 5 ? 2 : 3); i++) T.px(cx + s * (4 + i) - (s > 0 ? 0 : 0) + (s > 0 ? 0 : -1), y0 + j, at(R, b + (s > 0 ? 0.8 : -1) - (i === 0 && j > 1 ? 0.2 : 0)));          // ears
  for (let j = 0; j < 40; j++) { const hy = j - 4; let hw;
    if (hy < 0) continue;
    if (hy < 4) hw = 5.5 + hy * 0.12; else if (hy < 10) hw = 6 - (hy - 4) * 0.1; else if (hy < 21) hw = 5.4 - (hy - 10) * 0.15; else if (hy < 24) hw = 3.7 + (hy - 21) * 0.6; else hw = 5 + (hy - 24) * 0.55 + (hy > 30 ? (hy - 30) * 0.4 : 0);
    const L = Math.round(cx - hw), Rr = Math.round(cx + hw); for (let x = L; x < Rr; x++) { const dx = x - cx; let t = sh(dx, j); if (x === L) t -= 0.7; if (hy === 24 && Math.abs(dx) < 4) t -= 0.8; T.px(x, y0 + j, at(R, t)); } }
  if (o.blaze) for (let j = 6; j < 25; j++) { T.px(cx, y0 + j, at(Bn, 1.8)); T.px(cx + 1, y0 + j, at(Bn, 2.2)); }
  for (let j = 4; j < 14; j++) for (let i = -1; i <= 1; i++) if (!o.blaze) T.px(cx + i, y0 + j, at(Ea, 1.2 + (i > 0 ? 0.6 : 0)));            // the forelock
  for (const s of [-1, 1]) { T.rect(cx + s * 4 - (s < 0 ? 1 : 0), y0 + 11, 2, 2, at(Dp, 0.2)); T.px(cx + s * 4 + (s < 0 ? -1 : 0), y0 + 11, at(Wx, 1.2)); T.rect(cx + s * 2 - (s < 0 ? 1 : 0), y0 + 27, 2, 1, at(Dp, 0.1)); }       // eyes, nostrils
  for (let j = 24; j < 40; j++) { const hw = 5 + (j - 24) * 0.55 + (j > 30 ? (j - 30) * 0.4 : 0); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) if (!T.get(x, y0 + j) || j > 26) { const dx = x - cx; T.px(x, y0 + j, at(R, b + (dx > 3 ? 0.9 : dx < -3 ? -1 : 0) - (x <= Math.round(cx - hw) ? 0.5 : 0))); } }
}
// 11. a stable row of four stalls: a half-door each, the horses' heads and necks (40 px) over it, the stall frame 116 px high
export function stableStalls() { const T = new Tx(192); oak(T, 0, 0, W, 176, Wd, 0.6, { pw: 16, seed: 18, len: 88, knotP: 0.2 }); shade(T, 0, 0, W, 176, 1);
  for (let k = 0; k < 4; k++) { const x0 = k * 128, cx = x0 + 64;
    T.rect(x0 + 8, 66, 112, 62, at(Dp, 0.3)); for (let x = x0 + 14; x < x0 + 120; x += 14) T.rect(x, 66, 1, 62, at(Dp, 0.9));          // the stall's dark inside, boards of its back wall
    if (k === 0) { for (let i = 0; i < 6; i++) { const rx = x0 + 78 + i * 6; rod(T, rx, 92, rx - 4, 124, Wd, 2.2, 1); } rod(T, x0 + 74, 92, x0 + 114, 92, Wd, 2.8, 2); rod(T, x0 + 70, 124, x0 + 110, 124, Wd, 2.8, 2);       // a slatted hay rack and its hay
      for (let i = 0; i < 18; i++) T.rect(x0 + 78 + (i * 7) % 30, 96 + ((i * 5) % 24), 5, 2, at(Rg, 2.6 - (i % 3) * 0.6)); T.rect(x0 + 18, 108, 4, 20, at(Wd, 2.6)); T.rect(x0 + 18, 108, 26, 2, at(Wd, 3)); T.rect(x0 + 40, 108, 4, 20, at(Wd, 2)); }
    if (k === 1 || k === 3) horseBust(T, cx, 88, k === 1 ? Wd : Ea, k === 1 ? 2.6 : 3.4, { blaze: k === 3 });
    if (k === 2) { T.rect(x0 + 30, 90, 40, 3, at(Wd, 3)); T.rect(x0 + 30, 90, 40, 1, at(Wd, 4)); for (const x of [x0 + 34, x0 + 64]) rod(T, x, 93, x, 98, Wd, 2.4, 2);                                  // a saddle on its bracket, a bridle on a peg, a collar on a hook
      T.poly([[x0 + 32, 90], [x0 + 38, 86], [x0 + 46, 89], [x0 + 56, 89], [x0 + 62, 83], [x0 + 68, 90]], (x, y) => at(Lt, 2.4 + (x > x0 + 56 ? 0.8 : 0) - (y > 88 ? 0.4 : 0))); T.poly([[x0 + 40, 93], [x0 + 60, 93], [x0 + 58, 110], [x0 + 42, 110]], (x, y) => at(Lt, 1.8 + (x > x0 + 52 ? 0.8 : 0) + (y === 94 ? 0.6 : 0)));
      for (let j = 0; j < 22; j++) T.rect(x0 + 90 + Math.round(Math.sin(j * 0.25) * 1.5), 72 + j, 2, 1, at(Lt, 3.2)); T.rect(x0 + 84, 72, 14, 2, at(Ir, 2.6)); for (let a = 0; a < 20; a++) { const an = a / 20 * 6.2832; T.rect(x0 + 91 + Math.round(Math.cos(an) * 7), 106 + Math.round(Math.sin(an) * 9), 2, 2, at(Lt, 2.6 + (Math.cos(an) > 0.3 ? 0.8 : 0))); }
      rod(T, x0 + 100, 96, x0 + 100, 100, Ir, 2.6, 2); T.rect(x0 + 92, 126, 14, 2, at(Wd, 2)); }
    lamp(T, x0 + (k % 2 ? 22 : 100), 82, { len: 16 });
    oak(T, x0 + 8, 134, x0 + 120, 176, Wd, 2.2, { pw: 14, seed: 4 + k, len: 44, knotP: 0.25 }); beam(T, x0 + 6, 128, x0 + 122, 6, Wd, 3.4);                  // the half-door: boards, its top rail
    strap(T, x0 + 8, 141, x0 + 34, 144, Ir, 2.6); strap(T, x0 + 8, 164, x0 + 34, 167, Ir, 2.6); T.rect(x0 + 98, 150, 6, 8, at(Ir, 3)); T.rect(x0 + 98, 150, 6, 1, at(Ir, 4.4));
    beam(T, x0 + 6, 60, x0 + 122, 7, Wd, 3.2); for (let x = x0 + 12; x < x0 + 118; x += 28) { T.rect(x, 67, 3, 5, at(Ir, 2.4)); }                                                    // the lintel of the stall frame, 116 px over the straw
    post(T, x0 - 4, 0, 192, 12, Wd, 3); post(T, x0 + 124, 0, 192, 12, Wd, 3); pool(T, cx, 100, 50, 50, 2, { dither: 0.3 }); }
  for (let x = 0; x < W; x++) for (let y = 176; y < 192; y++) T.px(x, y, at(Rg, y < 179 ? 2.4 : y < 184 ? 1.6 : 1));
  for (let i = 0; i < 34; i++) { const x = Math.floor(hash(i, 2, 7) * 500) + 2, y = 177 + Math.floor(hash(i, 3, 7) * 12); T.rect(x, y, 7, 2, at(Rg, 3)); T.rect(x + 3, y + 2, 5, 1, at(Rg, 2)); }
  sink(T, 150, 192, 2, false); return T; }

// 12. the parade-yard wall: a banded night sky, a long curtain with two round drum towers, pennon poles
export function paradeWall() { const T = new Tx(192); for (let y = 0; y < 100; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Sk, 1.4 + Math.floor(y / 14) * 0.5));
  for (let k = 0; k < 5; k++) { const x0 = k * 112 + 6, y0 = 34 + (k % 3) * 14; for (let j = 0; j < 3; j++) T.rect(x0 + j * 6, y0 + j * 4, 56 - j * 12 + (k % 2) * 10, 4, at(E.cloud, 1.6 - j * 0.3)); }
  bricks(T, 0, 84, W, 192, St, 2.6, { bw: 32, bh: 14, seed: 19 });
  crenels(T, 100, 20, 12, 22, St, 3.2, { seed: 7, courses: 7 }); for (let y = 100; y < 106; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y === 100 ? 4.4 : y < 103 ? 3.4 : 2));
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 48; arch(T, cx, 140, 6, 170, (x, y) => at(Dp, 0.3 + (k % 2 ? 0.6 : 0)), { rise: 7, t: 3, R: St, base: 3.4, n: 4 }); }
  for (const tx of [96, 352]) { const x0 = tx - 24; for (let x = 0; x < 48; x++) { const u = (x + 0.5 - 24) / 24; for (let y = 56; y < 192; y++) { let t = 2.8 + (u > 0.55 ? 1.8 : u > 0.1 ? 0.9 : u > -0.4 ? 0 : u > -0.75 ? -0.8 : -1.5); if ((y - 56) % 13 === 0) t -= 1; else if ((y - 56 + (Math.floor((y - 56) / 13) % 2) * 8 + x * 0) % 1 === 0 && (x + Math.floor((y - 56) / 13) * 11) % 16 === 0) t -= 1; T.px(x0 + x, y, at(St, t)); } }
    for (let x = -2; x < 50; x++) { T.rect(x0 + x, 76, 1, 6, at(St, x > 30 ? 3.6 : x < 10 ? 1.4 : 2.6)); } for (let x = -2; x < 50; x++) T.px(x0 + x, 76, at(St, 4.4));
    for (let m = 0; m < 4; m++) for (let y = 48; y < 56; y++) for (let x = 0; x < 8; x++) T.px(x0 + 2 + m * 12 + x, y, at(St, y === 48 ? 4.4 : x > 5 ? 3.8 : 3));
    for (let y = 92; y < 108; y++) { T.rect(tx - 1, y, 2, 1, at(Dp, 0.2)); } for (let y = 126; y < 142; y++) T.rect(tx - 1, y, 2, 1, at(Dp, 0.2)); }
  for (let k = 0; k < 4; k++) { const x = k * 128 + 24 + (k > 0 ? 0 : 0); post(T, x, 22, 100, 2, Wd, 2.6); T.rect(x - 1, 18, 4, 4, at(Gd, 3)); pennant(T, x + 2, 24, 26, 10, CP, 2.2 + (k % 2) * 0.6); if (k % 2) bell(T, x - 10, 26, Gd, -0.5); }
  pool(T, 200, 150, 60, 40, 2); pool(T, 440, 150, 60, 40, 2); sink(T, 150, 192, 2, false); return T; }

// 13. a stone frieze of marching knights, carved in relief between two borders
export function knightFrieze() { const T = new Tx(160); for (let y = 0; y < 160; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 2.2 + ((y - 16) % 28 === 0 && y > 16 && y < 144 ? -0.4 : 0)));
  const M = new Tx(160), mk = (cx, yb, v) => { const R = (x, y, w, h) => M.rect(x, y, w, h, 1), L = (x0, y0, x1, y1, th = 4) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) R(Math.round(x0 + (x1 - x0) * i / n - th / 2), Math.round(y0 + (y1 - y0) * i / n), th, 1); };
    const st = v % 2 ? 1 : 0;
    L(cx - 1, yb - 40, cx - 9 - st * 2, yb - 2, 8); R(cx - 14 - st * 2, yb - 3, 9, 3, 1); L(cx + 1, yb - 40, cx + 9 + st * 2, yb - 2, 8); R(cx + 6 + st * 2, yb - 3, 10, 3, 1);
    M.poly([[cx - 10, yb - 36], [cx + 10, yb - 36], [cx + 13, yb - 18 - st * 2], [cx - 13, yb - 18 - st * 2]], 1); R(cx - 12, yb - 70, 25, 36, 1); M.ellipse(cx + 2, yb - 80, 8, 9, 1); R(cx - 3, yb - 86, 11, 3, 1);
    if (v === 0) { L(cx - 13, yb - 80, cx - 22, yb - 66, 7); for (let i = 0; i < 12; i++) R(cx - 16 - i, yb - 90 + Math.floor(i / 2), 1, 3 + (i % 3)); L(cx + 10, yb - 64, cx + 22, yb - 52, 7); L(cx + 20, yb - 4, cx + 26, yb - 118, 3); M.poly([[cx + 22, yb - 118], [cx + 30, yb - 112], [cx + 22, yb - 106]], 1); }   // a spearman, plume
    if (v === 1) { M.poly([[cx - 8, yb - 70], [cx + 14, yb - 70], [cx + 14, yb - 46], [cx + 3, yb - 28], [cx - 8, yb - 46]], 1); L(cx + 14, yb - 66, cx + 24, yb - 40, 5); L(cx + 22, yb - 40, cx + 28, yb - 100, 3); R(cx + 21, yb - 56, 6, 2, 1); for (let i = 0; i < 5; i++) R(cx - 12 - i, yb - 90 + i, 1, 3); }   // a swordsman behind his kite shield
    if (v === 2) { L(cx + 10, yb - 62, cx + 16, yb - 58, 7); L(cx + 14, yb - 6, cx + 14, yb - 140, 3); M.poly([[cx + 16, yb - 140], [cx + 44, yb - 134], [cx + 44, yb - 108], [cx + 30, yb - 114], [cx + 16, yb - 108]], 1); L(cx - 10, yb - 66, cx - 20, yb - 50, 7); }   // the standard-bearer
    if (v === 3) { L(cx + 8, yb - 66, cx + 20, yb - 58, 7); L(cx + 16, yb - 8, cx + 22, yb - 110, 3); M.poly([[cx + 16, yb - 110], [cx + 34, yb - 104], [cx + 22, yb - 98]], 1); M.poly([[cx + 21, yb - 104], [cx + 30, yb - 120], [cx + 24, yb - 100]], 1); R(cx + 22, yb - 90, 4, 6, 1); for (let i = 0; i < 6; i++) R(cx - 12 - i, yb - 86 + i, 1, 4); }   // a halberdier
  };
  for (let v = 0; v < 4; v++) mk(v * 128 + 52, 134, v); relief(T, M, 0, 0, St, 4, { d: (x, y) => (y < 120 ? 0 : -0.4) });
  for (let v = 0; v < 4; v++) { const cx = v * 128 + 52, yb = 134; for (let i = 0; i < 17; i++) T.px(cx - 8 + i, yb - 44, at(St, 1.6)); T.rect(cx - 2, yb - 72, 10, 1, at(St, 1.4)); T.rect(cx + 1, yb - 80, 7, 2, at(St, 1.2)); if (v === 1) { for (let i = 0; i < 4; i++) { T.px(cx + 2, yb - 62 + i, at(St, 5)); } T.rect(cx, yb - 64, 7, 2, at(St, 1.4)); } if (v === 2) bell(T, cx + 30, yb - 126, St, 1.5); }
  for (const [y0, flip] of [[0, 0], [144, 1]]) { for (let x = 0; x < W; x++) { const k = (x % 16); for (let j = 0; j < 16; j++) { let t = 2.6; if (j === 0) t = 3.6; else if (j === 1) t = 1.4; else if (j > 13) t = 4; else if (j > 5 && j < 12) { const d = Math.abs(k - 8) + Math.abs(j - 9); t = d < 5 ? (k > 8 ? 3.4 : 2.2) : d < 6 ? 1.4 : 2.6; } if (!flip && j === 15) t = 1.4; T.px(x, y0 + j, at(St, flip ? t : t)); } } }
  return T; }

// 14. iron grilles over embers: four different openings (square lattice, diamond lattice, horizontal bars, twin slits), each with its own tongues of fire
export function ironGrilles() { const T = new Tx(192); bricks(T, 0, 0, W, 192, Dp, 2.6, { bw: 32, bh: 12, seed: 22 });
  const tongue = (x, k) => 0.5 + 0.3 * Math.sin(x * 0.21 + k * 2.1) + 0.2 * Math.sin(x * 0.53 + k);
  const bar = (x, y) => { T.px(x - 1, y, at(Ir, 1.4)); T.px(x, y, at(Ir, 3)); T.px(x + 1, y, at(Ir, 4.6)); };
  const win = (cx, hw, rise, yt, yb, k, type) => { const ya = yt + rise;
    const inside = (x, y) => Math.abs(x - cx) < hw && (y >= ya || Math.hypot((x - cx) / hw, (y - ya) / rise) < 1);
    arch(T, cx, ya, hw, yb, (x, y) => { const t = (y - yt) / (yb - yt), f = Math.max(0, t * 4.4 - (1 - tongue(x, k)) * 1.9 - Math.abs(x - cx) / hw * 0.6); return f < 0.5 ? at(Dp, 0.2 + f * 0.8) : at(Fl, Math.min(4.6, f)); }, { rise, t: 7, R: St, base: 3, n: 8 });
    if (type === 0) { for (let x = cx - hw + 5; x < cx + hw; x += 11) for (let y = yt; y < yb; y++) if (inside(x - 1, y) && inside(x + 1, y)) bar(x, y); for (let y = ya + 6; y < yb; y += 22) for (let x = cx - hw; x < cx + hw; x++) if (inside(x, y)) { T.px(x, y, at(Ir, 4.4)); T.px(x, y + 1, at(Ir, 2.4)); T.px(x, y + 2, at(Ir, 1.4)); } }
    if (type === 1) { for (let d = -140; d < 140; d += 14) for (let y = yt; y < yb; y++) for (const sg of [1, -1]) { const x = cx + d + sg * (y - yt - 60); if (inside(x - 1, y) && inside(x + 2, y)) { T.px(x, y, at(Ir, sg > 0 ? 3 : 1.6)); T.px(x + 1, y, at(Ir, sg > 0 ? 4.6 : 3.2)); } } }
    if (type === 2) { for (let y = yt + 4; y < yb; y += 9) for (let x = cx - hw; x < cx + hw; x++) if (inside(x, y)) { T.px(x, y, at(Ir, 4.6)); T.px(x, y + 1, at(Ir, 3)); T.px(x, y + 2, at(Ir, 1.4)); } for (let x = cx - hw + 8; x < cx + hw; x += 28) for (let y = yt; y < yb; y++) if (inside(x, y)) { T.px(x, y, at(Ir, 3)); T.px(x + 1, y, at(Ir, 4.4)); } }
    if (type === 3) { T.rect(cx - 1, yt, 3, yb - yt, at(St, 3.4)); for (const s of [-1, 1]) for (let x = cx + s * hw / 2 - 5; x < cx + s * hw / 2 + 6; x += 4) for (let y = yt + 12; y < yb; y++) if (inside(x, y)) { T.px(x, y, at(Ir, 3)); T.px(x + 1, y, at(Ir, 4.6)); } }
    strap(T, cx - hw - 2, yb - 6, cx + hw + 2, yb, Ir, 2.8); pool(T, cx, 150, hw + 24, 80, 3); };
  win(64, 44, 30, 40, 168, 0, 0); win(192, 36, 40, 34, 168, 1, 1); win(320, 46, 8, 56, 168, 2, 2); win(448, 38, 24, 44, 168, 3, 3);
  for (let y = 168; y < 192; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 171 ? 2.6 : 1 + ((x % 32) < 2 ? -0.6 : 0))); cornice(T, 0, St, 2.8); sink(T, 168, 192, 2, false); return T; }
