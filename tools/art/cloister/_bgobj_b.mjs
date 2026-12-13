// bgobj part B (11 to 20)
// 11 fountain_pavilion 230x250  a six-columned open pavilion over a fountain bowl, an entablature, a lead cone and a gilt bell finial
// 12 cypress_grove     200x300  three cypresses of unlike height and a clipped yew, a marble bench at the foot
// 13 wisteria_arbor    320x220  a three-bay pergola of marble piers and oak, wisteria in curtains, a bench and a lantern
// 14 caryatid_porch    240x240  two draped maidens carrying an entablature and a small pediment over a 72 px door
// 15 memorial_obelisk  120x300  a stepped base, a die with a bronze lily-and-bell plaque, an obelisk and its pyramidion
// 16 columbarium_wall  300x170  three rows of arched niches with urns, name plaques and candles in holders
// 17 great_urn         120x220  a gadrooned urn with handles and a pine-cone lid on a pedestal with festoons
// 18 exedra            340x160  a long marble bench with lion-paw feet before a pilastered niche holding a statue
// 19 mourning_monument 210x250  a veiled mourner leaning on a draped urn, a stele with a pediment behind
// 20 gable_ruin        300x310  a ruined gable wall with an empty rose frame, a buttress, a fig sapling, ivy
import { mk, puff, P, Ee, bar, fillP, slab, vase, pediment, steps, carve, col, Tx, W, at, hash, E, Mb, Sk, Dp, Lf, Gs, Bk, Vd, PO, Bz, Fl, Gd, Wd, Ir, Cl, Wt, Wx, lancet, roundArch, ring, shaft, cornice, flame, lit, pool, shade, marble, veins, foilP, crown, cypress, hedge, ivy, balusters, figure, paste, garden, bellBig, lily, bell, raceme, sprig, water, brighten } from './_bgobj_kit.mjs';
const cone = (T, cx, y1, hw, h, R, b) => { for (let j = 0; j < h; j++) { const w = Math.round(hw * (1 - j / h) + 1); for (let x = -w; x <= w; x++) T.px(cx + x, y1 - h + j, at(R, b + (x > w * 0.3 ? 0.9 : x < -w * 0.4 ? -0.8 : 0) + (j % 5 === 4 ? -0.5 : 0))); } };
const coursed = (T, x0, y0, x1, y1, b, sd) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, sd); let t = b + (hv > 0.8 ? 0.6 : hv < 0.2 ? -0.5 : 0) + (x > x1 - 8 ? 0.4 : 0); if (ry === 0) t += 1; else if (ry === 7) t -= 1.2; else if ((x + (r % 2) * 12) % 24 === 0) t -= 0.9; T.px(x, y, at(Mb, t)); } };
const entab = (T, x0, x1, y) => { for (let x = x0; x <= x1; x++) for (let j = 0; j < 12; j++) T.px(x, y + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 2.4, 2.4, 2.4, 3, 3.4, 2.2, 1.6][j])); };

export function fountainPavilion() { return mk(256, (T, cx) => { const FL = 252, cw = 44, ytop = FL - 150;
  slab(T, cx - 112, FL - 8, 224, 8, 3.3); slab(T, cx - 104, FL - 16, 208, 8, 3.5);
  // the fountain bowl inside, seen between the columns: dark interior, a basin on a stem, water standing in it
  fillP(T, (x, y) => true, cx - 98, ytop, cx + 99, FL - 16, (x, y) => at(Dp, 0.6 + (y > FL - 40 ? 0.4 : 0))); vase(T, cx, FL - 70, [2, 2, 3, 4, 5, 5, 4, 3, 3, 3, 3, 3, 4, 5, 6, 6, 5, 4, 4, 5, 6, 8, 10, 10], 3.6, Mb, 0); for (let j = 0; j < 7; j++) { const hw = 26 - j * 2; for (let x = -hw; x <= hw; x++) T.px(cx + x, FL - 46 + j, at(Mb, 3.8 + (x > hw * 0.4 ? 1 : x < -hw * 0.5 ? -1 : 0) + (j === 0 ? 1.4 : 0))); } for (let x = -24; x <= 24; x++) T.px(cx + x, FL - 46, at(Wt, 3)); for (let y = FL - 86; y < FL - 48; y++) T.px(cx, y, at(E.glass, 3.6 + (y % 6 < 2 ? 0.8 : 0)));
  for (let k = 0; k < 4; k++) col(T, cx - 88 + k * 59, ytop + 14, FL - 16, 14, 3.8, 8, 8);
  entab(T, cx - 108, cx + 108, ytop);
  for (let i = 0; i < 12; i++) T.rect(cx - 104 + i * 18, ytop + 4, 12, 4, at(Mb, 3 + (i % 2 ? 0.3 : -0.3))); 
  for (let j = 0; j < 62; j++) { const hw = Math.round(112 * (1 - j / 62) + 2); for (let x = -hw; x <= hw; x++) T.px(cx + x, ytop - 1 - j, at(E.verdigris, 1 + (x > hw * 0.3 ? 1 : x < -hw * 0.4 ? -0.8 : 0) + (j % 6 === 5 ? -0.6 : 0) + (Math.floor((x + 300) / 8) % 2 ? 0.2 : 0))); }
  for (let y = ytop - 78; y < ytop - 60; y++) T.px(cx, y, at(Bz, 3)); bellBig(T, cx, ytop - 90, 14, Gd, 3, {});
  ivy(T, cx + 60, ytop + 20, cx + 108, FL - 20, { seed: 2, dens: 0.7 }); brighten(T, 0); }); }

export function cypressGrove() { return mk(306, (T, cx) => { const FL = 302;
  for (const [dx, h, w, sd] of [[-48, 220, 40, 1], [34, 296, 52, 2], [-4, 150, 36, 3]]) { for (let y = FL - 14; y < FL; y++) for (let x = -3; x <= 3; x++) T.px(cx + dx + x, y, at(Bk, 2.4 + (x > 0 ? 1 : 0))); cypress(T, cx + dx, FL - 8, h, w, Lf, 2.4, { seed: sd }); }
  crown(T, cx + 70, FL - 28, 30, 26, Lf, 2.2, { seed: 5, sc: 0.05 }); T.rect(cx + 68, FL - 8, 5, 8, at(Bk, 2));
  for (let x = cx - 90; x < cx + 20; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 28 + j, at(Mb, [5, 4.2, 3, 1.6][j])); for (const dx of [-86, 8]) for (let y = FL - 24; y < FL; y++) for (let i = 0; i < 8; i++) T.px(cx + dx + i, y, at(Mb, 3.6 + (i < 2 ? -1 : i > 5 ? 0.8 : 0.2)));
  brighten(T, 0); }); }

export function wisteriaArbor() { return mk(226, (T, cx) => { const FL = 222, BY = FL - 128;
  for (const dx of [-140, -48, 48, 140]) col(T, cx + dx, BY, FL, 14, 3.8, 8, 8);
  entab(T, cx - 154, cx + 154, BY - 12); for (let x = cx - 154; x < cx + 154; x += 16) for (let y = BY - 28; y < BY - 12; y++) for (let i = 0; i < 6; i++) T.px(x + 5 + i, y, at(Wd, i === 0 ? 1.4 : i === 5 ? 2.8 : y === BY - 28 ? 3 : 2.2));
  for (let k = 0; k < 70; k++) crown(T, cx - 156 + Math.floor(hash(k, 1, 3) * 312), BY - 26 - Math.floor(hash(k, 2, 3) * 26), 11 + Math.floor(hash(k, 3, 3) * 8), 8 + Math.floor(hash(k, 4, 3) * 5), hash(k, 7, 3) > 0.5 ? Gs : Lf, 2.4, { seed: k, sc: 0.14 });
  for (let k = 0; k < 64; k++) { const x = cx - 150 + Math.floor(hash(k, 5, 4) * 300); if (Math.min(Math.abs(x - cx - 140), Math.abs(x - cx + 140), Math.abs(x - cx - 48), Math.abs(x - cx + 48)) < 9) continue; raceme(T, x, BY - 2, 24 + Math.floor(hash(k, 6, 4) * 62), 5 + (k % 4) * 2, k); }
  for (let x = cx - 40; x < cx + 40; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 28 + j, at(Mb, [5, 4.2, 3, 1.6][j])); for (const dx of [-38, 30]) for (let y = FL - 24; y < FL; y++) for (let i = 0; i < 9; i++) T.px(cx + dx + i, y, at(Mb, 3.6 + (i < 2 ? -1 : i > 6 ? 0.8 : 0.2)));
  for (const dx of [-110, 94]) { for (let y = FL - 66; y < FL - 40; y++) T.px(cx + dx, y, at(Ir, 3)); for (let i = 0; i < 12; i++) T.px(cx + dx + i, FL - 68, at(Ir, 3.4)); for (let j = 0; j < 11; j++) for (let i = -2; i <= 2; i++) T.px(cx + dx + 12 + i, FL - 64 + j, Math.abs(i) === 2 || j === 10 ? at(Ir, 2.4 + (i > 0 ? 1 : 0)) : at(E.wax, 1.4)); flame(T, cx + dx + 12, FL - 58, 5, 1); pool(T, cx + dx + 12, FL - 56, 36, 36, 2); }
  brighten(T, 0); }); }

export function caryatidPorch() { return mk(248, (T, cx) => { const FL = 244;
  slab(T, cx - 116, FL - 8, 232, 8, 3.3); slab(T, cx - 108, FL - 16, 216, 8, 3.5);
  coursed(T, cx - 100, FL - 190, cx + 100, FL - 16, 3.2, 11);
  fillP(T, (x, y) => Math.abs(x + 0.5 - cx) < 22 && y >= FL - 88, cx - 22, FL - 88, cx + 23, FL - 16, (x, y) => at(Dp, 0.6)); for (let x = cx - 26; x < cx + 27; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 92 + j, at(Mb, [5, 3.8, 2.4, 1.8][j])); for (const s of [-1, 1]) for (let y = FL - 90; y < FL - 16; y++) T.px(cx + s * 23, y, at(Mb, s > 0 ? 4.6 : 2));
  for (const s of [-1, 1]) { const fx = cx + s * 66; slab(T, fx - 14, FL - 28, 28, 12, 3.8); figure(T, fx, FL - 28, 110, { pose: s < 0 ? 'urn' : 'urn', b: 4.4, seed: s + 3 }); for (let j = 0; j < 8; j++) for (let x = -14; x <= 14; x++) T.px(fx + x, FL - 146 + j, at(Mb, [5, 4, 3.4, 3, 2.6, 2.4, 2.4, 2.4][j] + (x > 6 ? 0.5 : 0))); }
  entab(T, cx - 108, cx + 108, FL - 166); pediment(T, cx, FL - 208, FL - 166, 100, 3.5); T.ellipse(cx, FL - 182, 12, 12, (x, y, u, v) => at(Mb, Math.hypot(u, v) > 0.8 ? 5 : 2.2)); bellBig(T, cx, FL - 190, 14, Bz, 3.4, {});
  vase(T, cx - 104, FL - 198, [1, 2, 3, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 0); vase(T, cx + 104, FL - 198, [1, 2, 3, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 0);
  ivy(T, cx + 10, FL - 150, cx + 100, FL - 30, { seed: 5, dens: 0.6 }); brighten(T, 0); }); }

export function memorialObelisk() { return mk(304, (T, cx) => { const FL = 300;
  slab(T, cx - 56, FL - 10, 112, 10, 3.2, 10); slab(T, cx - 48, FL - 20, 96, 10, 3.5); slab(T, cx - 40, FL - 30, 80, 10, 3.7);
  slab(T, cx - 32, FL - 82, 64, 52, 3.8, 12); for (let x = cx - 36; x <= cx + 36; x++) for (let j = 0; j < 6; j++) T.px(x, FL - 88 + j, at(Mb, [5, 4, 2.4, 3.4, 2.2, 1.8][j])); for (let x = cx - 36; x <= cx + 36; x++) T.px(x, FL - 30, at(Mb, 2));
  // a bronze plaque with a lily and a bell, framed by a laurel
  for (let y = FL - 76; y < FL - 40; y++) for (let x = cx - 20; x < cx + 20; x++) T.px(x, y, at(Bz, (x < cx - 18 || x > cx + 17 || y < FL - 74 || y > FL - 43) ? 4 : 1.8 + (x > cx + 8 ? 0.5 : 0))); lily(T, cx, FL - 46, 26, 0, Bz, 4.4, {}); bell(T, cx + 12, FL - 64, Bz, 1);
  for (let j = 0; j < 184; j++) { const hw = Math.max(5, Math.round(26 - j * 0.115)); for (let x = -hw; x <= hw; x++) T.px(cx + x, FL - 90 - j, at(Mb, 3.7 + (x > hw * 0.4 ? 1 : x < -hw * 0.5 ? -1.1 : 0.1) + (j % 16 === 15 ? -0.8 : 0) + ((x + j * 2) % 40 === 0 ? -0.5 : 0))); }
  T.poly([[cx - 5, FL - 274], [cx + 5, FL - 274], [cx, FL - 296]], (x) => at(Mb, 4.8 + (x > cx ? 0.8 : -0.4))); for (let x = cx - 6; x <= cx + 6; x++) T.px(x, FL - 274, at(Mb, 5.4));
  veins(T, cx - 26, FL - 270, cx + 26, FL - 90, { seed: 2, n: 10 }); ivy(T, cx - 40, FL - 120, cx + 10, FL - 12, { seed: 7, dens: 0.8 }); brighten(T, 0); }); }

export function columbariumWall() { return mk(176, (T, cx) => { const FL = 172, x0 = cx - 150;
  coursed(T, x0, FL - 150, x0 + 300, FL - 14, 3.2, 21); slab(T, x0 - 6, FL - 14, 312, 14, 3.4, 7);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) { const nx = x0 + 10 + c * 29, ny = FL - 140 + r * 42, hw = 10, ys = ny + 12, open = roundArch(nx + hw, ys, hw);
    fillP(T, open, nx - 3, ny - 3, nx + 2 * hw + 3, ny + 30, (x, y) => (y < ny + 30 ? at(Dp, 0.7 + (x > nx + hw + 4 ? 0.4 : 0)) : null)); ring(T, 'round', nx + hw, ys, hw, 3, ny + 30, Mb, 4.4, { seed: 470 + r * 10 + c, n: 4 });
    const kind = (c * 3 + r) % 5; if (kind !== 4) { const prof = [[1, 2, 3, 4, 4, 3, 3, 3, 4, 5, 5, 4, 3, 2], [2, 3, 3, 4, 5, 5, 4, 3, 3, 4, 4, 3, 2, 2], [2, 2, 3, 4, 4, 4, 3, 3, 3, 4, 3, 2, 2, 1], [1, 1, 2, 3, 4, 5, 5, 4, 3, 3, 3, 4, 4, 3]][kind]; vase(T, nx + hw, ny + 14, prof, 3.8, Mb, 0); }
    for (let x = nx - 3; x < nx + 2 * hw + 3; x++) { T.px(x, ny + 30, at(Mb, 5)); T.px(x, ny + 31, at(Mb, 2)); } T.rect(nx + 3, ny + 33, 2 * hw - 6, 4, at(Mb, 2.8)); T.rect(nx + 5, ny + 34, 2 * hw - 10, 1, at(Mb, 4.8)); }
  for (const [px, ry] of [[x0 + 74, 0], [x0 + 190, 1], [x0 + 268, 2]]) { T.rect(px - 3, FL - 140 + ry * 42 + 26, 7, 2, at(Bz, 4)); T.rect(px - 1, FL - 140 + ry * 42 + 18, 3, 8, at(E.wax, 2)); flame(T, px, FL - 140 + ry * 42 + 18, 5, 1); }
  for (let x = x0 - 6; x < x0 + 306; x++) for (let j = 0; j < 12; j++) T.px(x, FL - 162 + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 2.4, 3, 3.4, 2.2, 1.6, 2, 2][j])); ivy(T, x0 + 200, FL - 150, x0 + 290, FL - 20, { seed: 4, dens: 0.8 }); brighten(T, 0); }); }

export function greatUrn() { return mk(226, (T, cx) => { const FL = 222;
  slab(T, cx - 46, FL - 8, 92, 8, 3.3); slab(T, cx - 38, FL - 16, 76, 8, 3.6); slab(T, cx - 28, FL - 70, 56, 54, 3.8, 12); for (let x = cx - 32; x <= cx + 32; x++) for (let j = 0; j < 5; j++) T.px(x, FL - 74 + j, at(Mb, [5, 4, 2.4, 3.2, 2][j]));
  const prof = [2, 3, 4, 6, 8, 10, 12, 14, 15, 16, 16, 16, 15, 14, 12, 10, 8, 7, 7, 7, 7, 8, 10, 12, 14, 15, 15, 14, 12, 10, 12, 12, 11, 10, 9, 8, 7, 6, 5, 4]; vase(T, cx, FL - 74 - prof.length - 0 + 0, prof.slice().reverse(), 3.9, Mb, 4);
  const top = FL - 74 - prof.length; for (const s of [-1, 1]) for (let a = 0; a <= 1; a += 0.03) { const x = cx + s * (17 + Math.sin(a * Math.PI) * 13), y = top + 14 + a * 22; for (let i = 0; i < 3; i++) T.px(Math.round(x) + i, Math.round(y), at(Mb, 3.4 + (s > 0 ? 1 : -0.6))); }
  for (let j = 0; j < 14; j++) { const hw = Math.round(6 * Math.sin((j + 2) / 16 * Math.PI)); for (let x = -hw; x <= hw; x++) T.px(cx + x, top - 1 - j, at(Mb, 4.2 + (x > 0 ? 1 : -0.6) + ((x + j) % 4 === 0 ? -0.6 : 0))); }
  for (let a = 0; a < 9; a++) { const x = cx - 20 + a * 5, y = top + 28 + Math.round(Math.sin(a / 8 * Math.PI) * 6); for (let t = 0; t < 5; t++) T.px(x + t, y + Math.round(Math.sin((a + t / 5) / 8 * Math.PI) * 0), at(Lf, 2.4 + (t % 2))); }
  ivy(T, cx + 8, top + 10, cx + 40, FL - 10, { seed: 9, dens: 0.8 }); brighten(T, 0); }); }

export function exedra() { return mk(166, (T, cx) => { const FL = 162;
  // a pilastered niche holding a statue; a long seat with a back and lion-paw feet
  coursed(T, cx - 150, FL - 140, cx + 150, FL - 8, 3.2, 31);
  const hw = 36, ys = FL - 100; fillP(T, roundArch(cx, ys, hw), cx - hw, ys - hw, cx + hw + 1, FL - 40, (x, y) => at(Dp, 0.8 + (x > cx + 14 ? 0.5 : 0))); ring(T, 'round', cx, ys, hw, 7, FL - 40, Mb, 4.4, { seed: 480, n: 7 });
  slab(T, cx - 14, FL - 58, 28, 18, 3.8); figure(T, cx, FL - 58, 70, { pose: 'robed', b: 5, seed: 3 });
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const px = cx + s * (90 + k * 42); for (let y = FL - 128; y < FL - 40; y++) for (let x = px - 7; x < px + 7; x++) { const u = (x - px + 7) / 14; T.px(x, y, at(Mb, 3.8 + (u < 0.14 ? -1.1 : u > 0.8 ? 0.8 : 0.2))); } for (let x = px - 9; x < px + 9; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 132 + j, at(Mb, [5, 3.4, 2.2, 3][j])); }
  for (let x = cx - 148; x <= cx + 148; x++) for (let j = 0; j < 12; j++) T.px(x, FL - 148 + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 2.4, 2.4, 3, 3.4, 2.2, 1.6, 2][j]));
  for (let x = cx - 144; x < cx + 144; x++) { for (let j = 0; j < 5; j++) T.px(x, FL - 40 + j, at(Mb, [5.4, 4.4, 3.4, 2.4, 1.6][j])); for (let y = FL - 78; y < FL - 40; y++) if (Math.abs(x - cx) > 40) T.px(x, y, at(Mb, 3.2 + (y === FL - 78 ? 1.6 : 0) + ((y + (x >> 5)) % 9 === 0 ? -0.6 : 0))); }
  for (const dx of [-136, -88, 88, 136, -10, 10]) { if (Math.abs(dx) < 20) continue; for (let y = FL - 36; y < FL; y++) { const t = (y - FL + 36) / 36, w = 8 + Math.round(Math.sin(t * Math.PI) * 2); for (let x = -w >> 1; x <= w >> 1; x++) T.px(cx + dx + x, y, at(Mb, 3.6 + (x > 1 ? 0.9 : x < -1 ? -0.9 : 0))); } for (let i = 0; i < 3; i++) T.rect(cx + dx - 5 + i * 4, FL - 3, 3, 3, at(Mb, 2.6)); }
  ivy(T, cx + 60, FL - 120, cx + 140, FL - 40, { seed: 6, dens: 0.8 }); brighten(T, 0); }); }

export function mourningMonument() { return mk(258, (T, cx) => { const FL = 254;
  slab(T, cx - 90, FL - 10, 180, 10, 3.2, 10); slab(T, cx - 80, FL - 20, 160, 10, 3.5);
  // the stele behind: a tall slab with a pediment and a relief of an inverted torch
  slab(T, cx + 8, FL - 188, 66, 168, 3.7, 14); pediment(T, cx + 41, FL - 214, FL - 188, 40, 3.7); for (let y = FL - 160; y < FL - 70; y++) T.px(cx + 41, y, at(Mb, 5)); T.ellipse(cx + 41, FL - 140, 10, 10, (x, y, u, v) => at(Mb, Math.hypot(u, v) > 0.7 ? 2 : 3.4)); T.rect(cx + 39, FL - 138, 5, 30, at(Mb, 5)); for (let i = 0; i < 4; i++) T.rect(cx + 28 + i, FL - 108 + i, 28 - i * 2, 1, at(Mb, 2.4));
  // the pedestal with a draped urn, the mourner leaning on it
  slab(T, cx - 64, FL - 70, 46, 50, 3.9, 12); for (let x = cx - 68; x <= cx - 14; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 74 + j, at(Mb, [5, 4, 2.4, 3][j])); vase(T, cx - 41, FL - 108, [2, 3, 4, 5, 6, 7, 7, 7, 6, 5, 4, 4, 4, 5, 6, 6, 5, 4, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 3);
  for (let j = 0; j < 22; j++) for (let x = -9; x <= 9 + (j > 10 ? 2 : 0); x++) if (x > -9 + j * 0.2) T.px(cx - 41 + x, FL - 106 + j, at(Mb, 3.2 + (x > 3 ? 1 : x < -4 ? -1 : 0) + ((x + 20) % 5 === 0 ? -0.8 : 0)));
  figure(T, cx - 56, FL - 20, 124, { pose: 'mourn', b: 4.8, seed: 7 });
  ivy(T, cx + 30, FL - 80, cx + 80, FL - 12, { seed: 12, dens: 0.7 }); brighten(T, 0); }); }

export function gableRuin() { return mk(316, (T, cx) => { const FL = 312, x0 = cx - 150, x1 = cx + 150;
  const top = (x) => { const u = (x - x0) / 300; return u < 0.5 ? FL - 220 + Math.round(Math.abs(u - 0.4) * 0) + (Math.abs(x - (cx - 30)) * 0.55) - 0 : FL - 110 - Math.round(Math.sin(u * 14) * 8) - (u < 0.62 ? 30 : 0) + Math.floor(hash(x >> 4, 3, 5) * 3) * 8; };
  for (let x = x0; x < x1; x++) { const t = Math.floor(top(x) / 8) * 8; for (let y = t; y < FL; y++) { const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, 13); let b = 3.3 + (hv > 0.8 ? 0.6 : hv < 0.2 ? -0.5 : 0) + (x > x1 - 30 ? 0.3 : 0); if (ry === 0) b += 1; else if (ry === 7) b -= 1.2; else if ((x + (r % 2) * 12) % 24 === 0) b -= 0.9; if (y === t) b = 5.2; T.px(x, y, at(Mb, b)); } }
  // the rose frame: an empty ring, the tracery half gone; two lancets below, one with its head broken
  const rcx = cx - 30, rcy = FL - 150; for (let y = rcy - 34; y < rcy + 34; y++) for (let x = rcx - 34; x < rcx + 34; x++) { const d = Math.hypot(x + 0.5 - rcx, y + 0.5 - rcy); if (d < 27) T.px(x, y, 0); } for (let a = 0; a < 6.3; a += 0.02) for (let r = 27; r < 32; r++) T.px(Math.round(rcx + Math.cos(a) * r), Math.round(rcy + Math.sin(a) * r), at(Mb, 4.2 + (Math.cos(a) > 0.2 ? 0.6 : 0) - (Math.sin(a) > 0.7 ? 0.8 : 0) + (r === 31 ? 0.6 : 0)));
  for (let a = 0; a < 12; a++) { const an = a * Math.PI / 6; if (a === 3 || a === 4 || a === 9) continue; for (let r = 4; r < 27; r++) T.px(Math.round(rcx + Math.cos(an) * r), Math.round(rcy + Math.sin(an) * r), at(Mb, 3.8)); } T.ellipse(rcx, rcy, 5, 5, (x, y, u, v) => at(Mb, 4.4));
  for (const [lx, broken] of [[cx - 70, 0], [cx + 14, 1]]) { fillP(T, lancet(lx, FL - 76, 14), lx - 15, FL - 120, lx + 16, FL - 24, () => 0); if (!broken) ring(T, 'lancet', lx, FL - 76, 14, 5, FL - 24, Mb, 4.4, { seed: 490, n: 5 }); else { for (let y = FL - 90; y < FL - 24; y++) { T.px(lx - 15, y, at(Mb, 3)); T.px(lx - 14, y, at(Mb, 4.2)); T.px(lx + 15, y, at(Mb, 4.6)); T.px(lx + 14, y, at(Mb, 3.4)); } } for (let x = lx - 20; x <= lx + 20; x++) { T.px(x, FL - 24, at(Mb, 5)); T.px(x, FL - 23, at(Mb, 2)); } }
  // the buttress and a fig sapling on the wall-head
  for (let y = FL - 150; y < FL; y++) for (let x = x1 - 34; x < x1 - 8; x++) { const w = y < FL - 80 ? 14 : 26; if (x < x1 - 8 - w) continue; const u = (x - x1 + 34) / 26; T.px(x, y, at(Mb, 3.6 + (u > 0.8 ? 0.9 : u < 0.1 ? -1 : 0.1) + (y % 8 === 7 ? -1 : 0))); }
  const sx = x1 - 60, sy = top(sx); for (let y = sy - 30; y < sy; y++) T.px(sx + Math.round(Math.sin(y / 6)), y, at(Bk, 3)); crown(T, sx, sy - 34, 18, 13, Gs, 2.4, { seed: 5 }); crown(T, sx + 12, sy - 22, 10, 8, Lf, 3, { seed: 8 });
  ivy(T, x0 + 10, FL - 200, x0 + 120, FL - 14, { seed: 31, dens: 1.0 }); ivy(T, cx + 40, FL - 110, cx + 110, FL - 14, { seed: 32, dens: 0.8 }); brighten(T, 0); }); }
