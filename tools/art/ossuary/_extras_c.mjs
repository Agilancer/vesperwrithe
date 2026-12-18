// Ossuary extras, part C: columns and piers, 5 (roster in _extras_a.mjs), all standing on the floor and reaching to a low catacomb vault
// (112..126 px). Outlined. Tufa where the rock was left, bone where it was built, plaster where it was painted, reused marble, oak shoring.
import { Img, ex, hl, vl, rc, H, cl, idx, tufa, moulding, stone, boneCourses, skullCourse, shade, step, post, beam, strut, bar, rivet, crack, soot, lamp, TF, BN, PL, FR, VG, OC, CY, WD, BK, I, E, Z } from './_extras_kit.mjs';
const MB = [E.deep[0], E.stone[1], E.stone[2], E.hall[2], E.stone[3], E.marble[3], E.marble[4], E.marble[5]];   // reused marble, grey-blue (10..152)
const GR = E.stone;                                                                                                   // a grey granite drum

// light a profile mask afresh: the left edge -1, the right edge +1 (ramp R), the top row +2
function edges(img, m, R, x0, x1, y0, y1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!m(x, y)) continue; const c = img.get(x, y);
  if (!m(x - 1, y)) img.px(x, y, step(c, -1)); else if (!m(x + 1, y)) img.px(x, y, step(c, 1)); if (!m(x, y - 1) && m(x, y + 1)) img.px(x, y, step(c, 2)); } }

// ---- tufa pillar: a pillar of the living rock left standing when the gallery was dug, flaring into the floor and into the vault (the top
// row is the cut of the vault), pick-cut in flurries, a lamp niche cut in it with its soot above, a crack down the shaft
const tufaPillar = (img) => {
  const W = img.w, Hh = img.h, cx = W / 2, hw = (y) => { const top = Math.max(0, 1 - y / 20), foot = Math.max(0, 1 - (Hh - 1 - y) / 14); return 10 + 6 * Math.pow(top, 1.6) + 5 * Math.pow(foot, 1.8); };
  const m = (x, y) => y >= 0 && y < Hh && Math.abs(x + 0.5 - cx) < hw(y);
  const t = new Img(W, Hh); tufa(t, 0, 0, W, Hh, { b: 5, seed: 91, band: 11, round: 0 });
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) if (m(x, y)) img.px(x, y, t.get(x, y));
  // round the shaft: a shade band down its left third
  shade(img, 0, 0, Math.round(cx - 5), Hh, -1, (x, y) => m(x, y) && x < cx - hw(y) + 4);
  edges(img, m, TF, 0, W - 1, 0, Hh - 1);
  // the lamp niche: a round-headed recess 8 x 11 cut into the shaft: its back in shade, darkest under the head and down the left (the light
  // from the upper right), the sill lit, an unlit clay lamp left on it, soot fanned up the rock over the head
  const nx = Math.round(cx) - 4, ny = 52, nw = 8, nh = 11;
  for (let y = ny; y < ny + nh; y++) for (let x = nx; x < nx + nw; x++) { const r = y < ny + 4 ? Math.hypot(x + 0.5 - (nx + nw / 2), y + 0.5 - (ny + 4)) : 0; if (r > nw / 2) continue;
    img.px(x, y, x <= nx + 1 || y < ny + 3 || r > nw / 2 - 1.2 ? TF[0] : x >= nx + nw - 2 ? TF[2] : TF[1]); }
  hl(img, nx - 1, ny + nh, nw + 2, TF[7]); hl(img, nx - 1, ny + nh + 1, nw + 2, TF[3]);
  lamp(img, nx + 1, ny + nh - 1, { dir: 1, lit: false });
  for (let j = 1; j < 12; j++) { const w2 = Math.max(1, Math.round(3.6 - j / 4)); for (let i = -w2; i < w2; i++) { const x = nx + 4 + i + (j > 6 ? 1 : 0), y = ny - j; if (img.a(x, y)) img.px(x, y, j < 4 ? TF[1] : TF[2]); } }
  crack(img, Math.round(cx) + 3, 26, 22, 0, 1, { seed: 4 });
};

// ---- bone column: a column built round a core of rubble: a tufa plinth and torus base, a shaft laid in courses of bone ends with two bands of
// skulls set as units, banded in shade across its round, a tufa echinus and abacus at the top
const boneColumn = (img) => {
  const W = img.w, yb = img.h - 1, x0 = 4, sw = W - 8;
  tufa(img, 1, yb - 6, W - 2, 7, { b: 5, seed: 101, band: 4, round: 1 });
  moulding(img, 2, yb - 10, W - 4, [2, 1, 0, -1], TF, 4);
  const top = 12, bot = yb - 10;
  boneCourses(img, x0, top, sw, bot - top, { seed: 102, ch: 6, crown: 0.3 });
  for (const y of [top + 22, top + 66]) { rc(img, x0, y, sw, 9, BN[1]); skullCourse(img, x0, y, sw, { seed: 103 + y, h: 9, gap: 1, crown: 0.6 });
    hl(img, x0 - 1, y - 3, sw + 2, TF[6]); hl(img, x0 - 1, y - 2, sw + 2, TF[4]); hl(img, x0 - 1, y - 1, sw + 2, TF[2]); hl(img, x0 - 1, y + 9, sw + 2, TF[5]); hl(img, x0 - 1, y + 10, sw + 2, TF[2]); }
  // round it: two hard bands of shade on the left, the right edge kept
  shade(img, x0, top, 3, bot - top, -1); shade(img, x0, top, 1, bot - top, -1);
  // the capital: an echinus swelling out to a square abacus
  moulding(img, 3, top - 4, W - 6, [1, 0, -1, -2], TF, 5);
  tufa(img, 1, top - 11, W - 2, 7, { b: 5, seed: 104, band: 4, round: 1, strokes: false });
};

// ---- fresco pier: a square pier plastered and painted: a tall panel painted as yellow marble (an ochre ground with red-brown veins) framed
// in a thin red line with a green fillet, standing on a dark painted plinth (umber-black, an ochre fillet over it: nothing red near the floor),
// a plaster cornice; the plaster lost at a corner and down one edge to the tufa
const frescoPier = (img) => {
  const W = img.w, yb = img.h - 1, x0 = 2, pw = W - 4;
  // the tufa core where the plaster is lost (painted first, plaster laid over)
  tufa(img, x0, 6, pw, yb - 6, { b: 4, seed: 111, band: 9, round: 0, top: false });
  const lost = (x, y) => (x - x0 < 5 && y > 70 && y < 70 + (x - x0) * 6) || (x - x0 > pw - 4 && y > 30 && y < 52) || (y > 14 && y < 26 && x - x0 < 3 + (y % 3 === 0 ? 1 : 0));
  for (let y = 6; y <= yb; y++) for (let x = x0; x < x0 + pw; x++) { if (lost(x, y)) continue; const i = x - x0, u = y;
    let c = PL[2];
    if (u > yb - 22) c = u === yb - 21 ? OC[2] : u === yb - 20 ? BK[3] : H(i >> 2, u >> 2, 9) > 0.8 ? BK[1] : BK[2];
    else if (u > 16 && u < yb - 23) { if (i === 3 || i === pw - 4 || u === 17 || u === yb - 24) c = FR[3]; else if (i === 5 || i === pw - 6 || u === 19 || u === yb - 26) c = VG[1];
      else if (i > 5 && i < pw - 6 && u > 19 && u < yb - 26) { c = OC[2]; const ph = ((i * 1.0 - u * 0.45 + Math.round(2.2 * Math.sin(u * 0.11 + i * 0.2))) % 11 + 11) % 11; if (ph < 1) c = FR[3]; else if (ph < 2 && (u >> 2) % 3 === 0) c = FR[3]; else if (H(i >> 1, u >> 1, 7) > 0.85) c = OC[3]; else if (H(i >> 1, u >> 1, 8) > 0.9) c = OC[1]; } }
    if (i === 0) c = step(c, -1); else if (i === pw - 1) c = step(c, 1);
    img.px(x, y, c); }
  // the edge of the plaster round the losses: lit on the top and right of the plaster, dark on the rock under its lip
  for (let y = 6; y <= yb; y++) for (let x = x0; x < x0 + pw; x++) { if (!lost(x, y)) continue; if (!lost(x, y - 1)) img.px(x, y, TF[1]); else if (!lost(x + 1, y) && x + 1 < x0 + pw) img.px(x + 1, y, PL[4]); }
  // the cornice, and the tufa plinth the pier stands on (the plaster's skirting stops on it; the red dado sits above it, off the floor)
  moulding(img, 0, 0, W, [3, 1, 0, -1, -2, 0], PL, 2);
  tufa(img, 0, yb - 5, W, 6, { b: 4, seed: 112, band: 3, round: 1 });
};

// ---- spolia column: a column made up from a ruin: an Attic base on a tufa block, three marble drums and one of grey granite set off true
// by a pixel, a chip out of one, a small Ionic capital too small for it, packed up to a tufa impost with tile slivers
const spoliaColumn = (img) => {
  const W = img.w, yb = img.h - 1, cx = Math.floor(W / 2);
  tufa(img, 1, yb - 7, W - 2, 8, { b: 4, seed: 121, band: 4, round: 1 });
  // the Attic base: plinth, torus, scotia, torus
  stone(img, 3, yb - 11, W - 6, 4, { R: MB, b: 4, tool: false });
  moulding(img, 4, yb - 15, W - 8, [1, 0, -1, -2], MB, 5);
  moulding(img, 6, yb - 17, W - 12, [1, -1], MB, 4);
  // the drums: each a cylinder banded across its width, its own offset and stone
  let y = yb - 17; const drums = [[20, 0, MB, 4], [18, 1, GR, 3], [24, -1, MB, 4], [18, 0, MB, 4]]; let dk = 0;
  for (const [h, off, R, b] of drums) { y -= h; const x0 = cx - 7 + off, w = 14;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i / (w - 1); let t = b + (u < 0.2 ? -1 : u > 0.82 ? 1 : u > 0.62 ? 1 : 0); if (u < 0.08) t -= 1; if (j === 0) t += 1; if (j === h - 1) t -= 1; img.px(x0 + i, y + j, idx(R, t)); }
    if (R === GR) for (let k = 0; k < 14; k++) { const X = x0 + 1 + Math.floor(H(k, 5, 1) * (w - 3)), Y = y + 1 + Math.floor(H(k, 5, 2) * (h - 3)); img.px(X, Y, GR[2]); img.px(X + 1, Y, GR[2]); }
    hl(img, x0, y + h - 1, w, MB[1]);
    // a chip knocked out of the third drum's upper right arris, its broken face in shade
    if (dk === 2) for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - j; i++) { const X = x0 + w - 1 - i, Y = y + j; img.px(X, Y, i === 4 - j - 1 ? MB[3] : 0); }
    dk++; }
  // the capital: echinus, volutes rolled at each side, an abacus
  const yc = y - 6; moulding(img, cx - 8, yc + 2, 16, [1, 0, -1, -2], MB, 5);
  for (const s of [-1, 1]) { const vx = cx + s * 8 - (s > 0 ? 1 : 0), vy = yc + 3; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const r = Math.hypot(i, j); if (r > 2.4) continue; img.px(vx + i, vy + j, idx(MB, r < 1 ? 3 : (i * s > 0 || j < 0) ? 6 : 4)); } }
  stone(img, cx - 9, yc, 18, 2, { R: MB, b: 5, tool: false, nicks: false });
  // packed up: slivers of tile and a tufa impost to the vault
  for (const [x, w, t] of [[cx - 8, 7, 3], [cx, 8, 2]]) { hl(img, x, yc - 1, w, idx(CY, t + 1)); hl(img, x, yc - 2, w - 1, idx(CY, t)); }
  tufa(img, 0, 0, W, yc - 2, { b: 5, seed: 122, band: 5, round: 1 });
};

// ---- timber shore: a raking shore set up against a cracked wall or pier end (the wall at its right edge), not a prop to the vault: an oak wall
// plate stood against the rock and held by two iron needles driven into it, a cleat nailed on the plate over the raker's head, the long raker
// rising from the floor to it, a shorter raker under it to a second cleat, both footed on a sole plate bedded in the floor with a folding wedge
// driven behind each foot, a binder across the two rakers to the plate with iron dogs
const timberShore = (img) => {
  const W = img.w, yb = img.h - 1, wx = W - 7;
  // the wall plate and its needles
  post(img, wx, 4, 5, yb - 6, WD, 2, { seed: 131, checks: 2 });
  for (const y of [18, 74]) { bar(img, wx + 1, y, 5, 2, 3); rivet(img, wx + 2, y); }
  // the sole plate bedded along the floor, its far end against the plate's foot
  beam(img, 1, yb - 4, W - 2, 5, WD, 2, { seed: 132 });
  // the rakers: a long one to a cleat at 26, a short one to a cleat at 78 (each head cut to bear square on the plate), the cleats over them
  const rk = [[5, yb - 5, wx, 28, 5, 133], [17, yb - 5, wx, 80, 4, 134]];
  for (const [x0, y0, x1, y1, t, sd] of rk) strut(img, x0, y0, x1, y1, t, WD, 3, { seed: sd });
  for (const [y, h] of [[21, 6], [74, 5]]) { beam(img, wx - 4, y, 4, h, WD, 3, { seed: y }); rivet(img, wx - 3, y + 1); rivet(img, wx - 3, y + h - 2); }
  // folding wedges driven behind each raker's foot, and a cleat on the sole plate behind them
  for (const fx of [1, 13]) { for (let j = 0; j < 4; j++) hl(img, fx + j, yb - 8 + j, 4 - j + 1, idx(WD, 4 - (j > 1 ? 1 : 0))); hl(img, fx, yb - 5, 6, WD[4]); }
  // a binder nailed across both rakers to the wall plate, dogged at each crossing
  strut(img, 13, 93, wx, 89, 3, WD, 2, { seed: 135 }); for (const x of [15, 32]) { bar(img, x, 89 + Math.round((wx - x) / (wx - 13) * 4) - 1, 2, 5, 3); rivet(img, x, 89 + Math.round((wx - x) / (wx - 13) * 4) - 1); }
  // a split along the long raker's middle with a cleat nailed over it
  for (let k = 0; k < 14; k++) { const t = 0.42 + k * 0.01, X = Math.round(5 + (wx - 5) * t), Y = Math.round(yb - 5 + (28 - yb + 5) * t); img.px(X, Y, WD[1]); }
  { const t = 0.5, X = Math.round(5 + (wx - 5) * t), Y = Math.round(yb - 5 + (28 - yb + 5) * t); rc(img, X - 2, Y - 2, 5, 4, WD[3]); hl(img, X - 2, Y - 2, 5, WD[4]); rivet(img, X - 1, Y - 1); }
};

export const ITEMS = [
  ex('ex_tufa_pillar', 'A pillar of the living rock left standing when the gallery was dug, flaring into floor and vault, pick-cut, a lamp niche cut in it with soot above', 'floor', 32, 124, tufaPillar),
  ex('ex_bone_column', 'A column built of bone ends in courses on a tufa base, two bands of skulls set as units, a tufa echinus and abacus', 'floor', 30, 124, boneColumn),
  ex('ex_fresco_pier', 'A plastered pier on a tufa plinth, painted as yellow ochre marble in a thin red frame over a dark umber painted plinth with an ochre fillet, the plaster lost to the tufa at a corner and down an edge', 'floor', 28, 118, frescoPier),
  ex('ex_spolia_column', 'A column made up from a ruin: an Attic base on tufa, marble drums and one of granite set off true, a small Ionic capital packed up with tile to a tufa impost', 'floor', 28, 114, spoliaColumn),
  ex('ex_timber_shore', 'A raking shore against a cracked wall or pier end (the wall at its right edge): an oak wall plate held by two iron needles, a long raker and a short one from a sole plate on the floor up to cleats on the plate, a folding wedge driven behind each foot, a binder dogged across them to the plate (about 128 tall)', 'floor', 46, 130, timberShore),
];
