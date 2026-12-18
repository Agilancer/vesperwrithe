// The Menagerie extras, part C: columns, 5 (roster in _extras_a.mjs), at floor, 120..130 tall, outlined in ENV.hall[0] (a column that runs
// on up into the ceiling keeps the outline off its top row). Each its own material and construction: a big-top pole of timber, rope and iron;
// a gritstone pier in 8 px courses; a cast-iron cage post; a painted timber wagon-shed post; a squared stockade log. One light, upper right.
import { ex, grit, claws, rustRun, ring, gnaw, rivet, strap, strapV, rope, timber, strut, hl, vl, rc, on, dk, H, cl, idx, step, cylTone, lerp,
  GS, WD, I, RU, ST, RP, OC, DG, WS, DP } from './_extras_kit.mjs';

// ---- the king pole: a big-top pole (a round spar, banded across its width, grain running up it) seated in an iron shoe on a gritstone
// socket block, wedged; a bale ring with shackles near the top, the rigging running up out of sight and the fall coming down to a cleat
// where its slack hangs coiled; rope whipping where a spar was once lashed; a ring of iron spikes riveted round it so the apes cannot climb
// the rigging; hands have greased it dark at the height of a haul
const kingPole = (img) => {
  const W = img.w, yb = img.h - 1, px0 = 12, pw = 10, ptop = 0, pbot = yb - 14;
  for (let y = ptop; y <= pbot; y++) for (let i = 0; i < pw; i++) { let t = 3 + cylTone((i + 0.5) / pw) + (i > 0 && i < pw - 1 ? (H(i, Math.floor((y + H(i, 0, 3) * 20) / 11), 141) < 0.18 ? -1 : 0) : 0);
    if (y > yb - 54 && y < yb - 30 && i > 1 && i < pw - 2 && H(i >> 1, y >> 2, 142) < 0.7) t -= 1;                       // greased dark by hands
    img.px(px0 + i, y, idx(WD, t)); }
  for (let y = 28; y < 52; y++) img.px(px0 + 3 + (y > 40 ? 1 : 0), y, WD[1]);                                         // a long check up the spar
  // the socket block, the iron shoe and the wedges
  grit(img, 5, yb - 9, 24, 10, { b: 3, seed: 143, chips: { tl: 2 } }); hl(img, 5, yb - 9, 24, GS[5]);
  for (let j = 0; j < 4; j++) for (let i = 0; i < pw + 2; i++) img.px(px0 - 1 + i, pbot + 1 + j, idx(I, 2 + cylTone((i + 0.5) / (pw + 2)) + (j === 0 ? 1 : 0)));
  for (const [x, d] of [[px0 - 2, -1], [px0 + pw + 1, 1]]) { img.px(x, pbot + 1, WD[4]); img.px(x, pbot + 2, WD[3]); img.px(x + d, pbot + 2, WD[2]); }
  rivet(img, px0 + 6, pbot + 2, I, 2);
  // the bale ring and its shackles; the rigging up out of sight on the left, the fall down the right to the cleat
  for (let j = 0; j < 4; j++) for (let i = 0; i < pw + 4; i++) img.px(px0 - 2 + i, 14 + j, idx(I, 2 + cylTone((i + 0.5) / (pw + 4)) + (j === 0 ? 1 : j === 3 ? -1 : 0)));
  ring(img, px0 - 3, 20, 2.2, I, 3); ring(img, px0 + pw + 2.5, 20, 2.2, I, 3);
  rope(img, [[px0 - 4, 18], [px0 - 7, 6], [px0 - 9, 0]], { w: 2, b: 2 });
  const cy = yb - 50, cxl = px0 + pw;
  rope(img, [[px0 + pw + 3, 22], [px0 + pw + 4, 48], [px0 + pw + 5, cy - 2]], { w: 1, b: 3 });
  // whipping turns round the spar where a yard was lashed (the turns slant round it, lit on the right)
  for (let y = 40; y < 47; y++) for (let i = -1; i <= pw; i++) { const g = ((i + y * 2) % 3 + 3) % 3 === 0; img.px(px0 + i, y, g ? ST[1] : idx(ST, 2 + cylTone((i + 1.5) / (pw + 2)))); }
  // the ape guard: a riveted band and its spikes, straight out each side and two at the viewer
  const gy = 60; for (let j = 0; j < 3; j++) for (let i = -1; i <= pw; i++) img.px(px0 + i, gy + j, idx(I, 2 + cylTone((i + 1.5) / (pw + 2)) + (j === 0 ? 1 : 0)));
  for (const [y, L] of [[gy, 7], [gy + 2, 5]]) { for (let s = 1; s <= L; s++) { img.px(px0 - 1 - s, y - (s > L - 2 ? 1 : 0), I[s < 3 ? 2 : 3]); img.px(px0 + pw + s, y - (s > L - 2 ? 1 : 0), I[s < 3 ? 3 : 4]); } }
  for (const x of [px0 + 2, px0 + 6]) { img.px(x, gy + 1, I[4]); img.px(x, gy + 2, I[1]); }
  // the cleat: an oak cleat bolted to the spar, the fall made fast round its horns, the slack hung in a coil below
  for (let i = 0; i < 10; i++) { const hx = cxl - 1 + i, horn = i < 2 || i > 7; img.px(hx, cy, idx(WD, horn ? 4 : 5)); img.px(hx, cy + 1, idx(WD, horn ? 2 : 3)); if (!horn) img.px(hx, cy + 2, WD[2]); }
  rc(img, cxl, cy + 2, 3, 3, WD[2]); rivet(img, cxl + 4, cy, I, 3);
  for (const [a, b] of [[[cxl + 1, cy - 1], [cxl + 7, cy + 2]], [[cxl + 7, cy - 1], [cxl + 1, cy + 2]]]) rope(img, [a, b], { b: 3 });
  for (let k = 0; k < 4; k++) { const ox = cxl + 4 + k * 0.6, rw = 4.2 - k * 0.3, rh = 8 + k * 1.2 + H(k, 1, 144) * 2, oy = cy + 3;
    for (let a = 0; a < Math.PI; a += 0.07) { const x = Math.round(ox + Math.cos(a) * rw), y = Math.round(oy + Math.sin(a) * rh); img.px(x, y, idx(ST, (a < 0.6 ? 3 : 2) + (k === 3 ? 1 : 0))); } }
  rope(img, [[cxl + 4, cy + 3], [cxl + 3, cy + 18], [cxl + 4, cy + 21]], { b: 2 });
};

// ---- the gritstone pier: 8 px courses of ashlar, most of them one block through, a few of two with their joints broken; a plinth of two
// courses chamfered back to the shaft, an impost of one course chamfered out under the springing, the stone running on up; a lion's
// claws raked down it at its reach, an older set gone dull beside them; the east arris rubbed round and greasy at a flank's height
const gritPier = (img) => {
  const W = img.w, yb = img.h - 1, sx = 3, sw = W - 6, top = 8;
  const course = (y0, x0, w, k, o = {}) => { hl(img, x0, y0, w, GS[1]); const j = o.joint ?? (x0 + 8 + Math.floor(H(k, 1, 151) * (w - 16)));
    grit(img, x0, y0 + 1, j - x0, 7, { b: 4, seed: 150 + k * 2, chips: o.chips || {} }); if (j < x0 + w) { grit(img, j + 1, y0 + 1, x0 + w - j - 1, 7, { b: 4, seed: 151 + k * 2 }); vl(img, j, y0 + 1, 7, GS[1]); } return j; };
  // the stone running up into the ceiling, the impost and its chamfer
  course(0, sx, sw, 0, { joint: sx + 15 });
  hl(img, sx - 2, top, sw + 4, GS[1]); grit(img, sx - 2, top + 1, sw + 4, 7, { b: 4, seed: 160 }); hl(img, sx - 2, top + 1, sw + 4, GS[6]);
  for (let j = 0; j < 2; j++) { hl(img, sx - 1 + j, top + 8 + j, sw + 2 - 2 * j, j ? GS[2] : GS[3]); }
  // the shaft
  let k = 1, prev = 0; for (let y = top + 10; y + 8 <= yb - 17; y += 8, k++) { let j = sx + 7 + Math.floor(H(k, 1, 151) * (sw - 14)); if (Math.abs(j - prev) < 5) j = j > sx + sw / 2 ? j - 7 : j + 7; prev = j;
    course(y, sx, sw, k, { joint: [2, 5, 9].includes(k) ? j : sx + sw, chips: k === 5 ? { tr: 2 } : {} }); }
  const sb = top + 10 + (k - 1) * 8; for (let y = sb; y < yb - 17; y++) for (let i = 0; i < sw; i++) img.px(sx + i, y, idx(GS, 4 + (i === sw - 1 ? 1 : i === 0 ? -1 : 0) + (y === sb ? -3 : 0)));
  // the plinth: its chamfer, two courses
  for (let j = 0; j < 2; j++) hl(img, sx - 2 + (1 - j), yb - 17 + j, sw + 2 + 2 * j, j ? GS[5] : GS[6]);
  course(yb - 15, sx - 2, sw + 4, 40, { joint: sx + 9 }); course(yb - 7, sx - 2, sw + 4, 41, { joint: sx + sw - 6 });
  // the claws, fresh and old; the rubbed arris
  claws(img, sx + 15, yb - 78, { n: 4, len: 24, gap: 3.2, ang: 1.44, fan: 0.05, seed: 31, lip: GS[6] });
  claws(img, sx + 5, yb - 60, { n: 3, len: 14, gap: 3, ang: 1.3, fan: 0.04, seed: 32, lip: GS[5], dark: GS[2], pit: false, w2: false });
  for (let y = yb - 44; y < yb - 22; y++) { on(img, sx + sw - 1, y, GS[6]); on(img, sx + sw - 2, y, y > yb - 38 && y < yb - 28 ? DG[2] : GS[5]); }
};

// ---- the cage post: cast iron, round, on a moulded base and a bolted flange on a stone; collars every 32 px with square sockets each
// side where the cage's rails were run in, one rail's stub still in its socket and bent down where a beast forced it; an acorn finial;
// rust bled from every collar and from the flange's bolts
const cagePost = (img) => {
  const W = img.w, yb = img.h - 1, cx = W / 2, sw = 6, sx = Math.round(cx - sw / 2);
  grit(img, 1, yb - 7, W - 2, 8, { b: 3, seed: 171, chips: { tr: 2 } });
  for (let j = 0; j < 3; j++) for (let i = 0; i < W - 6; i++) img.px(3 + i, yb - 10 + j, idx(I, 2 + (j === 0 ? 1 : j === 2 ? -1 : 0) + (i === W - 7 ? 1 : 0)));
  rivet(img, 4, yb - 10, I, 3); rivet(img, W - 6, yb - 10, I, 3); rustRun(img, 5, yb - 8, 5, { b: 2, jog: 0, over: false });
  for (let j = 0; j < 4; j++) { const w = [8, 10, 10, 12][j], x0 = Math.round(cx - w / 2); for (let i = 0; i < w; i++) img.px(x0 + i, yb - 14 + j, idx(I, 2 + cylTone((i + 0.5) / w) + (j === 0 ? 1 : 0))); }
  for (let y = 11; y < yb - 14; y++) for (let i = 0; i < sw; i++) img.px(sx + i, y, idx(I, 2 + cylTone((i + 0.5) / sw)));
  // the finial: a neck, a cup and an acorn
  for (let j = 0; j < 11; j++) { const w = [3, 5, 6, 6, 6, 5, 4, 8, 8, 4, 6][j], x0 = Math.round(cx - w / 2); for (let i = 0; i < w; i++) img.px(x0 + i, j, idx(I, 2 + cylTone((i + 0.5) / w) + (j === 0 || j === 7 ? 1 : 0) + (j === 6 ? -1 : 0))); }
  // the collars and their sockets
  for (const [n, y] of [[0, 26], [1, 58], [2, 90]]) { for (let j = 0; j < 4; j++) { const w = j === 0 || j === 3 ? 8 : 10, x0 = Math.round(cx - w / 2); for (let i = 0; i < w; i++) img.px(x0 + i, y + j, idx(I, 2 + cylTone((i + 0.5) / w) + (j === 0 ? 1 : j === 3 ? -1 : 0))); }
    for (const s of [-1, 1]) { const bx = s < 0 ? Math.round(cx - 5) - 4 : Math.round(cx + 5); rc(img, bx, y, 4, 4, I[2]); hl(img, bx, y, 4, I[3]); vl(img, bx + 3, y + 1, 3, I[3]); vl(img, bx, y + 1, 3, I[1]);
      if (!(n === 1 && s < 0)) rc(img, bx + 1, y + 1, 2, 2, I[0]); }
    rustRun(img, Math.round(cx) + 1, y + 4, 6 + n * 2, { b: 2 }); }
  // the bent rail stub in the middle collar's west socket
  for (let s = 0; s < 6; s++) { const x = Math.round(cx - 9) - s, y = 59 + Math.floor(s * s / 7); img.px(x, y, I[3]); img.px(x, y + 1, I[1]); }
  rustRun(img, Math.round(cx - 13), 63, 4, { b: 1, jog: 0, over: false });
};

// ---- the wagon-shed post: a plain square oak post weathered to the grain (checks, knots, no paint left on it), standing on a gritstone padstone; a head plate across its top, square-cut, carried out on two straight braces at 45 degrees,
// housed into the post and the plate and pegged at both ends; wagon hubs have scraped its face pale at their height
const shedPost = (img) => {
  const W = img.w, yb = img.h - 1, pw = 12, px0 = Math.round(W / 2 - pw / 2), bt = 2, bh = 7, bb = bt + bh, pad = yb - 7, L = 15, t = 4;
  // the post, standing on the pad
  timber(img, px0, bb, pw, pad - bb, { b: 3, seed: 183, checks: 4, knots: 2, v: true });
  for (let i = 0; i < pw; i++) img.px(px0 + i, pad - 1, WD[1]);
  // the braces: straight, at 45 degrees from the post's faces up to the plate's underside, their ends housed
  strut(img, px0 - L, bb - 1, px0 + 1, bb + L, t, { b: 3, seed: 184, cut0: (x, y) => x < px0 && y >= bb });
  strut(img, px0 + pw - 1, bb + L, px0 + pw + L, bb - 1, t, { b: 3, seed: 185, cut0: (x, y) => x >= px0 + pw && y >= bb });
  for (const [x, y] of [[px0 - 4, bb + 1], [px0 - 1, bb + L - 3], [px0 + pw + 3, bb + 1], [px0 + pw, bb + L - 3]]) { img.px(x, y, WD[1]); img.px(x + 1, y, WD[2]); }   // the pegs
  // the head plate: square-cut ends, its top lit, a check along it
  timber(img, 1, bt, W - 2, bh, { b: 3, seed: 186, checks: 1, hi: 2, end: 1 }); vl(img, 1, bt, bh, WD[1]);
  // the hub scrapes: the face scraped pale through the weathering at a wagon hub's height
  for (const [x, y, L2, d] of [[1, 36, 9, 0], [3, 33, 6, 1], [5, 40, 6, 0]]) for (let s = 0; s < L2; s++) { const X = px0 + x + s, Y = yb - y + Math.round(s * d * 0.15); if (X >= px0 + pw - 1) break; img.px(X, Y, s === 0 || s === L2 - 1 ? WD[3] : WD[4]); on(img, X, Y + 1, WD[2]); }
  // the padstone
  grit(img, px0 - 6, pad, pw + 12, 8, { b: 3, seed: 182, chips: { tl: 1, tr: 2 } });
};

// ---- the stockade post: a log squared with the adze (checks and knots in it, bark left in the wane at its corners), its head cut to a
// single weathering slope; two iron straps; a tether ring on a staple; a bite gnawed from its west side; packed
// in at the foot with stones and rammed earth
const stockadePost = (img) => {
  const W = img.w, yb = img.h - 1, pw = 14, px0 = 5, top = 4;
  timber(img, px0, top, pw, yb - 3 - top, { b: 3, seed: 191, checks: 3, knots: 2, v: true });
  for (let i = 0; i < pw; i++) { const slope = top + Math.round((i / (pw - 1)) * 5); for (let y = top; y < slope; y++) img.px(px0 + i, y, 0); img.px(px0 + i, slope, WD[5]); img.px(px0 + i, slope + 1, WD[4]); on(img, px0 + i, slope + 2, WD[2]); }
  // the wane: bark left in runs down both corners where the log was not quite square (the east run catching the light)
  for (const [i, c] of [[0, DG[0]], [pw - 1, DG[2]]]) for (let y = top + 8; y < yb - 6; y++) if (H(i, Math.floor(y / 13), 193) < 0.5) { img.px(px0 + i, y, c); if (H(i, y >> 2, 194) < 0.3) on(img, px0 + (i ? i - 1 : 1), y, i ? DG[1] : DG[0]); }
  for (const y of [28, yb - 34]) { strap(img, px0 - 1, y, pw + 2, { h: 3, b: 1 }); rivet(img, px0 + 4, y, I, 3); rivet(img, px0 + 10, y, I, 2); rustRun(img, px0 + 5, y + 3, 6, { b: 2 }); }
  // the tether ring on its staple, hung on the face
  const ry = 56; hl(img, px0 + 5, ry, 4, I[3]); img.px(px0 + 5, ry + 1, I[1]); img.px(px0 + 8, ry + 1, I[2]); ring(img, px0 + 7, ry + 6, 4.2, I, 3, 1.6); rustRun(img, px0 + 6, ry + 2, 3, { b: 2, jog: 0 });
  gnaw(img, px0 - 0.5, 84, 3.8, { dir: -2, seed: 11, n: 4 });
  // packing: rammed earth heaped round the foot and stones wedged in it, each its own size, lit on top
  for (let x = 0; x < W; x++) { const hh = Math.max(0, Math.round(5 - Math.abs(x - (px0 + pw / 2)) * 0.32 + (H(x >> 1, 2, 194) - 0.5) * 1.5)); for (let j = 0; j < hh; j++) img.px(x, yb - j, idx(DG, j === hh - 1 ? 2 : 1)); }
  for (const [x, y, w, h] of [[1, yb - 5, 6, 4], [px0 + pw - 3, yb - 6, 7, 5], [px0 + 3, yb - 3, 5, 3], [W - 4, yb - 3, 3, 3]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((j === 0 && (i === 0 || i === w - 1))) continue; img.px(x + i, y + j, idx(GS, 4 + (j === 0 ? 2 : j === h - 1 ? -1 : i === w - 1 ? 1 : 0))); }
};

export const ITEMS = [
  ex('ex_king_pole', 'A big-top pole in an iron shoe on a socket block, a bale ring and shackles near its top, the fall made fast on a cleat and its slack coiled, whipping where a yard was lashed, a ring of iron spikes against the apes', 'floor', 36, 130, kingPole, { olo: { only: (x, y) => y > 0 } }),
  ex('ex_grit_pier', 'A gritstone pier in 8 px courses on a chamfered plinth, an impost chamfered out under the springing, a lion\'s claws raked down it at its reach and an older set gone dull, the east arris rubbed greasy', 'floor', 32, 128, gritPier, { olo: { only: (x, y) => y > 0 } }),
  ex('ex_cage_post', 'A cast-iron cage post on a bolted flange and a stone: collars every 32 px with sockets where the rails ran, one rail\'s stub bent down where a beast forced it, an acorn finial, rust bled from each collar', 'floor', 22, 124, cagePost),
  ex('ex_shed_post', 'A wagon-shed post of plain weathered oak on a gritstone padstone, a square-cut head plate carried on two straight pegged braces, scraped pale at a wagon hub\'s height', 'floor', 48, 126, shedPost),
  ex('ex_stockade_post', 'A stockade post squared with the adze, bark in the wane, its head cut to a weathering slope, two iron straps and a tether ring, a bite gnawed from its side, packed in at the foot with stones and earth', 'floor', 24, 122, stockadePost),
];
