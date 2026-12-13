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
    if (hy < 4) hw = 5.5 + hy * 0.12; else if (hy < 10) hw = 6 - (hy - 4) * 0.1; else if (hy < 21) hw = 5.4 - (hy - 10) * 0.15; else if (hy < 24) hw = 3.7 + (hy - 21) * 0.6; else hw = 5 + (hy - 24) * 0.34 + (hy > 32 ? (hy - 32) * 0.2 : 0);
    const L = Math.round(cx - hw), Rr = Math.round(cx + hw); for (let x = L; x < Rr; x++) { const dx = x - cx; let t = sh(dx, j); if (x === L) t -= 0.7; if (hy === 24 && Math.abs(dx) < 4) t -= 0.8; T.px(x, y0 + j, at(R, t)); } }
  if (o.blaze) for (let j = 6; j < 25; j++) { T.px(cx, y0 + j, at(Bn, 1.8)); T.px(cx + 1, y0 + j, at(Bn, 2.2)); }
  for (let j = 4; j < 14; j++) for (let i = -1; i <= 1; i++) if (!o.blaze) T.px(cx + i, y0 + j, at(Ea, 1.2 + (i > 0 ? 0.6 : 0)));            // the forelock
  for (const s of [-1, 1]) { T.rect(cx + s * 4 - (s < 0 ? 1 : 0), y0 + 11, 2, 2, at(Dp, 0.2)); T.px(cx + s * 4 + (s < 0 ? -1 : 0), y0 + 11, at(Wx, 1.2)); T.rect(cx + s * 2 - (s < 0 ? 1 : 0), y0 + 27, 2, 1, at(Dp, 0.1)); }       // eyes, nostrils
  for (let j = 24; j < 40; j++) { const hw = 5 + (j - 24) * 0.34 + (j > 32 ? (j - 32) * 0.2 : 0), L = Math.round(cx - hw); for (let x = L; x < Math.round(cx + hw); x++) if (!T.get(x, y0 + j) || j > 26) { const dx = x - cx; T.px(x, y0 + j, at(R, b + (dx > 3 ? 0.9 : dx < -3 ? -1 : 0) - (x <= L ? 0.5 : 0) + (j > 27 && x < L + 3 ? -1.1 : 0) + (j > 27 && x === L + 3 ? -0.4 : 0))); } }
}
// 11. a stable row of four stalls: a half-door each, the horses' heads and necks (40 px) over it, the stall frame 116 px high
export function stableStalls() { const T = new Tx(192); oak(T, 0, 0, W, 176, Wd, 0.6, { pw: 16, seed: 18, len: 88, knotP: 0.2 }); shade(T, 0, 0, W, 176, 1);
  for (let k = 0; k < 4; k++) { const x0 = k * 128, cx = x0 + 64;
    T.rect(x0 + 8, 66, 112, 62, at(Dp, 0.3)); for (let x = x0 + 14; x < x0 + 120; x += 14) T.rect(x, 66, 1, 62, at(Dp, 0.9));          // the stall's dark inside, boards of its back wall
    if (k === 0) { for (let i = 0; i < 6; i++) { const rx = x0 + 78 + i * 6; rod(T, rx, 92, rx - 4, 124, Wd, 2.2, 1); } rod(T, x0 + 74, 92, x0 + 114, 92, Wd, 2.8, 2); rod(T, x0 + 70, 124, x0 + 110, 124, Wd, 2.8, 2);       // a slatted hay rack and its hay
      for (let i = 0; i < 18; i++) T.rect(x0 + 78 + (i * 7) % 30, 96 + ((i * 5) % 24), 5, 2, at(Rg, 2.6 - (i % 3) * 0.6)); T.rect(x0 + 18, 116, 30, 3, at(Wd, 2.8)); T.rect(x0 + 18, 116, 30, 1, at(Wd, 3.8)); rod(T, x0 + 22, 119, x0 + 22, 126, Wd, 2.2, 2); rod(T, x0 + 42, 119, x0 + 42, 126, Wd, 2.2, 2); cask(T, x0 + 32, 116, 14, 11, Wd, 2.4); }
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

// 13. a stone frieze of eight marching knights (spear, sword, standard, halberd, mace, trumpet, pole-axe, pike), carved in relief between two borders.
//     Each figure is built from parts (helm, camail, plate, surcoat, belt, legs with knee cops, sabatons, arms, weapon) and every part is modelled: lit rim up and right, shade left and under, a hard band across a limb.
export function knightFrieze() { const T = new Tx(160), H = 160;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 2.2));
  const ID = new Uint8Array(W * H), put = (x, y, id) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < W && y >= 0 && y < H) ID[y * W + x] = id; };
  const poly = (pts, id) => { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + (yc - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) put(x, y, id); } };
  const rect = (x, y, w, h, id) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, id); };
  const disc = (cx, cy, rx, ry, id) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) put(x, y, id); } };
  const line = (x0, y0, x1, y1, th, id) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let s = 0; s <= n; s++) { const x = x0 + (x1 - x0) * s / n, y = y0 + (y1 - y0) * s / n; disc(x, y, th / 2, th / 2, id); } };
  const TB = [0, 2.8, 2.9, 3.0, 3.2, 3.0, 3.6, 3.6, 4.0, 3.2, 3.9, 2.8, 3.4, 3.5, 4.1, 3.5, 3.6, 3.1, 3.7, 4.1, 3.9, 4.6], CYL = new Set([3, 5, 7, 10, 13, 14, 18]);
  const knight = (cx, yb, o) => { const s = o.stride, hx = o.hand[0], hy = o.hand[1];
    if (o.cloak) poly([[cx - 3, yb - 52], [cx + 3, yb - 52], [cx - 1, yb - 24], [cx - 16, yb - 20], [cx - 13, yb - 34], [cx - 9, yb - 46]], 1);
    const foot = (ax, ay, id) => poly([[ax - 3, ay - 3], [ax + 3, ay - 3], [ax + 8, ay + 1], [ax + 9, ay + 5], [ax - 3, ay + 5]], id);
    line(cx - 1, yb - 36, cx - 4 - s, yb - 19, 7, 3); line(cx - 4 - s, yb - 19, cx - 7 - s * 1.6, yb - 7, 5, 3); foot(cx - 7 - s * 1.6, yb - 5, 2);
    if (o.shield === 'back') disc(cx - 7, yb - 42, 9, 9, 4);
    line(cx - 3, yb - 49, cx - 8, yb - 41, 4, 5); line(cx - 8, yb - 41, cx - 5, yb - 32, 4, 5);
    line(cx + 1, yb - 36, cx + 6 + s, yb - 19, 7, 7); line(cx + 6 + s, yb - 19, cx + 8 + s * 1.2, yb - 7, 5.5, 7); foot(cx + 8 + s * 1.2, yb - 5, 6);
    disc(cx + 6 + s, yb - 19, 4, 4, 8); disc(cx - 4 - s, yb - 19, 3.5, 3.5, 8);
    poly([[cx - 8, yb - 38], [cx + 9, yb - 38], [cx + 10, yb - 22 + (o.cloak ? 0 : 0)], [cx + 3, yb - 21], [cx - 4, yb - 22], [cx - 10, yb - 21]], 9);
    poly([[cx - 7, yb - 53], [cx + 8, yb - 53], [cx + 8, yb - 47], [cx + 7, yb - 37], [cx - 6, yb - 37], [cx - 7, yb - 46]], 10); rect(cx - 8, yb - 38, 18, 2, 11);
    if (o.plume) poly([[cx - 2, yb - 76], [cx - 15, yb - 73], [cx - 20, yb - 62], [cx - 13, yb - 68], [cx - 3, yb - 70]], 12);
    rect(cx - 4, yb - 57, 9, 6, 13);
    if (o.helm === 'great') { rect(cx - 5, yb - 70, 12, 14, 14); disc(cx + 1, yb - 70, 6, 3.5, 14); }
    if (o.helm === 'bascinet' || o.helm === 'beak') { poly([[cx - 5, yb - 56], [cx - 6, yb - 65], [cx - 2, yb - 72], [cx + 3, yb - 73], [cx + 6, yb - 67], [cx + 6, yb - 56]], 14); poly(o.helm === 'beak' ? [[cx + 6, yb - 68], [cx + 15, yb - 63], [cx + 6, yb - 57]] : [[cx + 6, yb - 66], [cx + 10, yb - 62], [cx + 6, yb - 58]], 14); poly([[cx - 6, yb - 63], [cx + 5, yb - 61], [cx + 4, yb - 52], [cx - 7, yb - 53]], 13); }
    if (o.helm === 'kettle') { disc(cx + 1, yb - 68, 6, 6, 14); poly([[cx - 8, yb - 66], [cx + 10, yb - 66], [cx + 9, yb - 63], [cx - 7, yb - 63]], 14); rect(cx - 3, yb - 62, 8, 6, 13); }
    if (o.shield === 'kite') poly([[cx - 3, yb - 52], [cx + 11, yb - 52], [cx + 11, yb - 40], [cx + 4, yb - 22], [cx - 3, yb - 40]], 15);
    if (o.shield === 'round') disc(cx + 4, yb - 40, 9, 9, 15);
    const shx = cx + 2, shy = yb - 50, elx = (shx + cx + hx) / 2 - 3, ely = (shy + yb - hy) / 2 + 5;
    const w = o.weapon;
    if (w === 'spear' || w === 'pike' || w === 'halberd' || w === 'axe' || w === 'standard') { const top = { spear: 112, pike: 120, halberd: 96, axe: 80, standard: 112 }[w]; line(cx + hx, yb - 1, cx + hx + 1, yb - top, 2, 16); }
    if (w === 'standard') { rect(cx + hx - 2, yb - 112, 21, 2, 16); poly([[cx + hx - 2, yb - 110], [cx + hx + 19, yb - 110], [cx + hx + 19, yb - 82], [cx + hx + 9, yb - 88], [cx + hx - 2, yb - 82]], 17); }
    line(shx, shy, elx, ely, 5, 18); line(elx, ely, cx + hx, yb - hy, 4.4, 18); disc(shx, shy + 1, 5, 4.2, 19); disc(cx + hx, yb - hy, 3, 3.4, 20);
    if (w === 'spear' || w === 'pike') poly([[cx + hx + 1, yb - (w === 'pike' ? 130 : 122)], [cx + hx + 4, yb - (w === 'pike' ? 118 : 110)], [cx + hx + 1, yb - (w === 'pike' ? 114 : 106)], [cx + hx - 2, yb - (w === 'pike' ? 118 : 110)]], 21);
    if (w === 'halberd') { poly([[cx + hx, yb - 96], [cx + hx + 2, yb - 106], [cx + hx + 3, yb - 96]], 21); poly([[cx + hx + 2, yb - 96], [cx + hx + 9, yb - 95], [cx + hx + 13, yb - 90], [cx + hx + 12, yb - 82], [cx + hx + 8, yb - 78], [cx + hx + 2, yb - 79], [cx + hx + 6, yb - 87]], 21); poly([[cx + hx, yb - 94], [cx + hx - 7, yb - 91], [cx + hx - 6, yb - 88], [cx + hx, yb - 88]], 21); }
    if (w === 'axe') { poly([[cx + hx + 2, yb - 80], [cx + hx + 9, yb - 79], [cx + hx + 13, yb - 73], [cx + hx + 12, yb - 65], [cx + hx + 8, yb - 62], [cx + hx + 2, yb - 63], [cx + hx + 6, yb - 71]], 21); poly([[cx + hx, yb - 80], [cx + hx + 2, yb - 88], [cx + hx + 3, yb - 80]], 21); }
    if (w === 'sword') { line(cx + hx, yb - hy - 3, cx + hx, yb - hy - 38, 2.4, 21); rect(cx + hx - 5, yb - hy - 3, 11, 2, 21); disc(cx + hx, yb - hy + 4, 1.8, 1.8, 21); }
    if (w === 'mace') { line(cx + hx, yb - hy, cx + hx + 11, yb - hy - 24, 2, 16); disc(cx + hx + 12, yb - hy - 27, 4.6, 4.6, 21); rect(cx + hx + 11, yb - hy - 34, 2, 3, 21); rect(cx + hx + 17, yb - hy - 28, 3, 2, 21); }
    if (w === 'trumpet') { rect(cx + 7, yb - 61, 25, 2, 21); poly([[cx + 32, yb - 62], [cx + 40, yb - 68], [cx + 40, yb - 55], [cx + 32, yb - 58]], 21); }
    if (o.helm === 'great') { /* slit and breaths are cut after rendering */ } };
  const KN = [{ stride: 3, helm: 'great', plume: true, shield: 'round', weapon: 'spear', hand: [13, 44] }, { stride: 2, helm: 'bascinet', shield: 'kite', weapon: 'sword', hand: [14, 44] }, { stride: 3, helm: 'kettle', weapon: 'standard', hand: [13, 42] },
    { stride: 2, helm: 'beak', cloak: true, weapon: 'halberd', hand: [13, 40] }, { stride: 4, helm: 'great', shield: 'kite', weapon: 'mace', hand: [11, 48] }, { stride: 2, helm: 'kettle', weapon: 'trumpet', hand: [11, 58] },
    { stride: 3, helm: 'bascinet', plume: true, cloak: true, weapon: 'axe', hand: [13, 40] }, { stride: 2, helm: 'great', plume: true, shield: 'back', weapon: 'pike', hand: [13, 44] }];
  const YB = 140; KN.forEach((o, i) => knight(i * 64 + 26, YB, o));
  // render the part map: bands across limbs, a lit rim up and right, shade left and under, a contact shade under parts that overlap, a drop shadow on the wall
  const bb = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const p = ID[y * W + x]; if (!p) continue; const b = bb[p] || (bb[p] = [x, y, x, y]); }
  const part = (x, y) => (x < 0 || x >= W || y < 0 || y >= H ? 0 : ID[y * W + x]);
  const seg = (p, x, y) => { const q = KN.findIndex((_, i) => Math.abs(x - (i * 64 + 26)) < 32); return q; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const p = ID[y * W + x];
    if (!p) { if (part(x + 1, y - 1) || part(x + 1, y)) T.px(x, y, at(St, 1.1)); continue; }
    // per-figure bounding box of this part: scan a window of 64 px
    let x0 = x, x1 = x; while (part(x0 - 1, y) === p) x0--; while (part(x1 + 1, y) === p) x1++; const u = (x - x0 + 0.5) / (x1 - x0 + 1);
    let t = TB[p] + (CYL.has(p) && x1 - x0 > 3 ? (u < 0.3 ? -0.9 : u > 0.72 ? 0.9 : 0) : 0);
    const up = part(x, y - 1), rt = part(x + 1, y), lf = part(x - 1, y), dn = part(x, y + 1);
    if ((up !== p && up < p) || (rt !== p && rt < p)) t += 1.1; if ((lf !== p && lf < p) || (dn !== p && dn < p)) t -= 1; if ((up > p && up !== p) || (rt > p) || (lf > p) || (dn > p)) t -= 0.7;
    T.px(x, y, at(St, t)); }
  // carved detail: slits, breaths, folds, hems, devices
  KN.forEach((o, i) => { const cx = i * 64 + 26, yb = YB, cut = (x, y, w, h, t) => { for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) if (part(x + k, y + j)) T.px(x + k, y + j, at(St, t)); };
    if (o.helm === 'great') { cut(cx + 1, yb - 64, 6, 1, 0.8); cut(cx + 2, yb - 61, 1, 4, 1.4); cut(cx + 4, yb - 61, 1, 4, 1.4); cut(cx - 5, yb - 66, 12, 1, 2.6); }
    if (o.helm === 'bascinet' || o.helm === 'beak') { cut(cx + 3, yb - 65, 3, 1, 0.8); cut(cx + 7, yb - 63, 2, 1, 1.2); }
    if (o.helm === 'kettle') { cut(cx + 3, yb - 59, 4, 1, 1); }
    cut(cx - 3, yb - 36, 1, 14, 1.8); cut(cx + 3, yb - 35, 1, 13, 1.8); cut(cx - 8, yb - 24, 19, 2, 4.4);                    // surcoat folds and a lit hem band
    cut(cx - 7, yb - 40, 15, 1, 2.2); cut(cx + 4, yb - 52, 1, 13, 2.2);                                                            // waist seam, the breastplate's edge
    cut(cx + 6 + o.stride - 2, yb - 21, 5, 1, 2.2); cut(cx - 6 - o.stride, yb - 21, 5, 1, 2.2);                                     // the knee cops' rims
    if (o.weapon === 'standard') { bell(T, cx + o.hand[0] + 9, yb - 106, St, 1.6); }
    if (o.shield === 'kite') { cut(cx + 2, yb - 50, 1, 22, 2.4); cut(cx - 2, yb - 46, 12, 1, 2.4); }
    if (o.shield === 'round') { for (let a = 0; a < 8; a++) { const an = a / 8 * 6.2832; const px = Math.round(cx + 4 + Math.cos(an) * 6.5), py = Math.round(yb - 40 + Math.sin(an) * 6.5); if (part(px, py) === 15) T.px(px, py, at(St, 4.8)); } T.rect(cx + 3, yb - 41, 3, 3, at(St, 4.6)); } });
  for (let x = 0; x < W; x++) for (const [y, t] of [[141, 3.8], [142, 2.6], [143, 1.6]]) if (!ID[y * W + x]) T.px(x, y, at(St, t));
  for (const [y0, flip] of [[0, 0], [144, 1]]) { for (let x = 0; x < W; x++) { const k = (x % 16); for (let j = 0; j < 16; j++) { let t = 2.6; if (j === 0) t = 3.6; else if (j === 1) t = 1.4; else if (j > 13) t = 4; else if (j > 5 && j < 12) { const d = Math.abs(k - 8) + Math.abs(j - 9); t = d < 5 ? (k > 8 ? 3.4 : 2.2) : d < 6 ? 1.4 : 2.6; } if (!flip && j === 15) t = 1.4; T.px(x, y0 + j, at(St, t)); } } }
  return T; }

// 14. iron grilles over embers: four hearths (square lattice, diamond lattice, horizontal bars, twin slits), each a bed of coals with low flames
//     under a corbelled chimney breast and flue, a hearth slab under the sill. The fire is dim: no yellow-white core, flames at most 20 px.
export function ironGrilles() { const T = new Tx(192); bricks8(T, 0, 0, W, 192, Dp, 2.6, { bw: 16, seed: 22 });
  const tongue = (x, k) => 0.5 + 0.3 * Math.sin(x * 0.21 + k * 2.1) + 0.2 * Math.sin(x * 0.53 + k);
  const bar = (x, y) => { T.px(x - 1, y, at(Ir, 1.2)); T.px(x, y, at(Ir, 2.6)); T.px(x + 1, y, at(Ir, 3.8)); };
  const hearth = (cx, hw, rise, yt, yb, k, type) => { const ya = yt + rise;
    // the chimney breast: corbelled in 8 px courses from over the arch up into the cornice
    const yS = Math.floor((yt - 7) / 8) * 8, half = (y) => { const c = Math.floor((yS - y) / 8); return y >= yS ? 0 : c >= 3 ? 14 : Math.round(hw + 12 - (c + 1) * (hw - 2) / 3.5); };
    bricks8(T, cx - hw - 14, 8, cx + hw + 14, yS, St, 2.8, { bw: 16, seed: 30 + k, mask: (x, y) => Math.abs(x + 0.5 - cx) < half(y) });
    for (let y = 8; y < yS; y++) { const h = half(y), c = Math.floor((yS - y) / 8), top = (yS - y) % 8 === 7, ed = Math.floor(cx + h); T.px(ed - 1, y, at(St, 3.4)); T.px(ed - 2, y, at(St, 2.8)); T.px(Math.floor(cx - h), y, at(St, 1)); if (top && c > 0) for (let x = Math.floor(cx - h); x < ed; x++) if (x >= Math.floor(cx - half(y + 8))) T.px(x, y, at(St, 3.6)); }
    const bedTop = (x) => yb - 17 + Math.round(2.4 * Math.sin(x * 0.31 + k) + 1.6 * Math.sin(x * 0.77 + k * 3)), flameH = (x) => Math.max(0, Math.round(21 * tongue(x, k) - 5));
    arch(T, cx, ya, hw, yb, (x, y) => { const bt = bedTop(x);
      if (y >= bt) { const row = Math.floor((y - bt) / 4), lx = (x + row * 3 + k * 2) % 6, ly = (y - bt) % 4, cell = hash(Math.floor((x + row * 3) / 6), row, 40 + k), hot = cell < 0.4, hotter = cell < 0.16, nb = hash(Math.floor((x + row * 3) / 6) + 1, row, 40 + k) < 0.4;
        if (lx === 0 || ly === 3) return hot || nb ? at(Fl, 0.2) : at(Dp, 0.3); if (hot) return at(Fl, hotter && lx > 1 && lx < 4 && ly === 1 ? 1.8 : 0.9); return at(Ea, (ly === 0 ? 3.2 : 2) + (lx > 3 ? 0.5 : 0)); }
      const fh = flameH(x); if (fh > 0 && y >= bt - fh) { const f = (bt - y) / fh; return at(Fl, f < 0.28 ? 1.9 : f < 0.72 ? 1.1 : f < 0.9 ? 0.6 : 0.2); }
      if (y > bt - fh - 9 && fh > 6) return at(Hl, 1.1); return (y - yt) % 8 === 0 ? at(Dp, 0.9) : at(Dp, 0.3); }, { rise, t: 7, R: St, base: 3, n: 8 });
    const inside = (x, y) => Math.abs(x - cx) < hw && (y >= ya || Math.hypot((x - cx) / hw, (y - ya) / rise) < 1) && y < yb - 1;
    if (type === 0) { for (let x = cx - hw + 5; x < cx + hw; x += 11) for (let y = yt; y < yb; y++) if (inside(x - 1, y) && inside(x + 1, y)) bar(x, y); for (let y = ya + 6; y < yb; y += 22) for (let x = cx - hw; x < cx + hw; x++) if (inside(x, y)) { T.px(x, y, at(Ir, 3.6)); T.px(x, y + 1, at(Ir, 2.2)); T.px(x, y + 2, at(Ir, 1.2)); } }
    if (type === 1) { for (let d = -140; d < 140; d += 14) for (let y = yt; y < yb; y++) for (const sg of [1, -1]) { const x = cx + d + sg * (y - yt - 60); if (inside(x - 1, y) && inside(x + 2, y)) { T.px(x, y, at(Ir, sg > 0 ? 2.6 : 1.4)); T.px(x + 1, y, at(Ir, sg > 0 ? 3.8 : 2.6)); } } }
    if (type === 2) { for (let y = yt + 4; y < yb; y += 9) for (let x = cx - hw; x < cx + hw; x++) if (inside(x, y)) { T.px(x, y, at(Ir, 3.8)); T.px(x, y + 1, at(Ir, 2.6)); T.px(x, y + 2, at(Ir, 1.2)); } for (let x = cx - hw + 8; x < cx + hw; x += 28) for (let y = yt; y < yb; y++) if (inside(x, y)) { T.px(x, y, at(Ir, 2.6)); T.px(x + 1, y, at(Ir, 3.6)); } }
    if (type === 3) { T.rect(cx - 1, yt, 3, yb - yt, at(St, 3.4)); for (const s of [-1, 1]) for (let x = cx + s * hw / 2 - 5; x < cx + s * hw / 2 + 6; x += 4) for (let y = yt + 12; y < yb; y++) if (inside(x, y)) { T.px(x, y, at(Ir, 2.6)); T.px(x + 1, y, at(Ir, 3.8)); } }
    strap(T, cx - hw - 2, yb - 6, cx + hw + 2, yb, Ir, 2.6);
    for (let y = yb; y < 170; y++) for (let x = cx - hw - 12; x < cx + hw + 12; x++) { const r = y - yb; T.px(x, y, at(St, r === 0 ? 4.6 : r < 3 ? 3.6 : r === 17 ? 1.2 : (x - cx + hw + 12) % 24 === 0 ? 1.4 : 2.4 + (x > cx + hw ? 0.6 : 0))); }       // the hearth slab
    pool(T, cx, yb - 20, hw + 22, 50, 2, { dither: 0.3 }); };
  hearth(64, 36, 26, 66, 150, 0, 0); hearth(192, 30, 30, 60, 150, 1, 1); hearth(320, 40, 10, 78, 150, 2, 2); hearth(448, 32, 22, 70, 150, 3, 3);
  for (let y = 170; y < 192; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 173 ? 2.6 : 1 + ((x % 32) < 2 ? -0.6 : 0))); plinth8(T, 0, St, 2.8); sink(T, 170, 192, 2, false); return T; }
