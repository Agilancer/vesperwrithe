// The Foundry large, part c (roster in _large_a.mjs): the moulding bench, the pouring basin on a bell mould.
import { mk, lg, bell, oak, strap, rivet, nut, box, hl, vl, rc, on, contact, bar, line, rope, sh1, shade, step, bricks, sandHeap, metalTone, vn, H, cl, idx, lerp,
  BZ, I, WD, FB, FL, DP, SD, LM, E, Z, HP } from './_large_kit.mjs';

// rammed moulding sand in a box face: fine, dense, the rammer's blows as faint dished courses (a darker row every 4..5), lit top row
function rammed(img, x, y, w, h, o = {}) { const R = o.R || SD, b = o.b ?? 3; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (j === 0 && o.top !== false ? 1 : 0); const crs = (j + Math.floor(H(i >> 3, 1, 5) * 2)) % 5; if (crs === 4 && j > 0) t -= 1; if (i === w - 1) t += 1; if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
// a moulding flask half: an oak box frame (its end grain at the corners), iron corner plates, a pin lug; filled with rammed sand
function flask(img, x, y, w, h, o = {}) { oak(img, x, y, w, 3, { b: 3, seed: o.seed ?? 1, check: false, knots: 0 }); oak(img, x, y + h - 3, w, 3, { b: 2, seed: (o.seed ?? 1) + 3, check: false, knots: 0, top: false });
  for (const cx of [x, x + w - 4]) { oak(img, cx, y, 4, h, { b: 3, vert: true, check: false, knots: 0, round: false }); box(img, cx, y, 4, 4, I, 2, { hi: 1 }); box(img, cx, y + h - 4, 4, 4, I, 2, { hi: 1 }); }
  if (o.fill !== false) rammed(img, x + 4, y + 3, w - 8, h - 6, { b: 3 }); }

// ---------------------------------------------------------------- lg_moulding_bench
// The moulder's bench at belt height: the drag (the lower flask) rammed round a handbell's split pattern, half the pattern standing proud of
// the parting face; the cope (the upper flask) lifted off and stood on edge against the bench's end, its sand showing the pattern's hollow;
// a trowel and a sprue pin on the bench; a sand bin on the shelf under it; two rammers leant at the end (a pegging rammer's wedge, a flat
// rammer's butt). Story: the job stopped half done, the pattern still in the sand.
const mouldingBench = () => mk(134, 84, (img) => {
  const yb = 81, top = yb - 37;
  // the rammers leant at the left end: ash shafts, an iron wedge (pegging) and a round flat butt
  bar(img, 5, yb - 4, 15, top - 4, 2, WD, 4); box(img, 3, yb - 6, 5, 6, I, 3, { hi: 1 }); img.px(4, yb, I[1]); img.px(5, yb, I[2]);
  bar(img, 12, yb - 4, 19, top - 8, 2, WD, 3); box(img, 9, yb - 5, 7, 5, I, 2, { hi: 2 }); contact(img, 3, 16, yb + 1, { run: 2 });
  img.px(15, top - 5, WD[5]); img.px(19, top - 9, WD[5]);
  // the bench: legs, a stretcher shelf, the thick top
  for (const lx of [18, 102]) oak(img, lx, top + 6, 6, yb - top - 6, { b: 3, seed: lx, vert: true, top: false });
  oak(img, 14, yb - 16, 98, 4, { b: 2, seed: 91 }); contact(img, 16, 110, yb + 1, { run: 4 });
  // the sand bin on the shelf: a plank box, the moulding sand heaped over its rim, a shovel's cut in the heap
  oak(img, 30, yb - 27, 60, 11, { b: 2, seed: 92, knots: 1 }); for (let x = 31; x < 89; x++) { if (x === 50 || x === 71) continue; } vl(img, 50, yb - 26, 9, WD[1]); vl(img, 71, yb - 26, 9, WD[1]);
  sandHeap(img, 31, 88, yb - 27, 8, { b: 3, seed: 2, peak: 0.42 }); rc(img, 64, yb - 31, 3, 2, SD[1]); img.px(67, yb - 31, SD[3]);
  oak(img, 12, top, 104, 6, { b: 3, seed: 93, knots: 2 });
  // the drag on the bench, rammed full; the handbell's pattern (turned pear, darker for its shellac) stands mouth down in it, its lower half
  // bedded in the sand, a pale skin of parting dust round its foot; a sprue pin stood in the sand beside it
  const dx = 28, dw = 42, dh = 12; flask(img, dx, top - dh, dw, dh, { seed: 4 });
  const pf = top - dh + 3, pcx = dx + 17; bell(img, pcx, pf - 16, 24, 22, { R: WD, b: 3, max: 5, canons: false, text: false, mouth: false, wires: [0.15, 0.19, 0.85, 0.89] });
  rammed(img, dx + 4, pf, dw - 8, dh - 6, { b: 3 }); for (let i = pcx - 12; i < pcx + 12; i++) if (Math.abs(i - pcx) > 3 || H(i, 1, 4) > 0.5) on(img, i, pf, SD[5]);
  box(img, pcx - 2, pf - 18, 5, 3, WD, 3, { hi: 1 });
  rc(img, dx + 33, pf - 9, 2, 9, WD[4]); img.px(dx + 34, pf - 9, WD[5]); img.px(dx + 32, pf, SD[1]);
  // riddled sand heaped on the bench's right end ready for the cope, a hand shovel stuck in it; the trowel laid in front
  sandHeap(img, 76, 110, top - 1, 9, { b: 3, seed: 6, peak: 0.6 }); bar(img, 99, top - 8, 105, top - 21, 2, WD, 4); for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) img.px(96 + i - (j >> 1), top - 8 + j, idx(I, 3 + (i === 3 ? 1 : 0) - (j === 4 ? 1 : 0)));
  for (let i = 0; i < 9; i++) img.px(64 + i, top - 1, i < 6 ? I[i === 5 ? 4 : 3] : WD[3]); hl(img, 64, top - 2, 5, I[4]); img.px(70, top - 2, I[2]);
  // a parting-dust bag at the left of the top: a tied cloth sack, its neck bound
  const bx0 = 16; for (let j = 0; j < 8; j++) { const hw = j < 2 ? 1 : j < 4 ? 3 : 4; for (let i = -hw; i <= hw; i++) img.px(bx0 + 5 + i, top - 8 + j, idx(Z.ragB, 2 + (i > 1 ? 1 : 0) - (i < -2 ? 1 : 0) + (j === 3 ? -1 : 0))); }
}, {});

// ---------------------------------------------------------------- lg_pouring_basin
// The top of a bell mould buried in its casting pit: firebrick kerbs, the pit filled with sand rammed round the mould, the cope's loam crown
// standing out of it bound with iron straps and lifting eyes; the pouring basin on the crown full of bronze (flames), one riser up full
// and glowing, the other still dark; two cast-iron weights laid on the crown to stop the metal lifting the cope; a skimmer across the basin.
const pouringBasin = () => mk(176, 104, (img) => {
  const yb = 101, sand = yb - 14, cx = 88;
  // the kerbs: firebrick, iron angle on their arrises
  for (const [kx, kw] of [[3, 16], [157, 16]]) { bricks(img, kx, sand - 2, kw, yb - sand + 3, { seed: kx, b: 2.6 }); box(img, kx - 1, sand - 4, kw + 2, 3, I, 2, { hi: 2 }); contact(img, kx - 1, kx + kw, yb + 1, { run: 3 }); }
  // the pit's sand, rammed level with the kerbs' foot, trodden and shovelled
  for (let x = 19; x < 157; x++) for (let y = sand; y <= yb; y++) { let t = 3 + (y === sand ? 1 : 0) + ((y - sand + Math.floor(H(x >> 4, 1, 3) * 3)) % 5 === 4 ? -1 : 0); if (y > yb - 2) t -= 1; img.px(x, y, idx(SD, t)); }
  for (const fx of [34, 131, 147]) { img.px(fx, sand, SD[1]); img.px(fx + 1, sand, SD[1]); img.px(fx + 2, sand, SD[2]); }
  // the cope's crown: a low loam dome, banded by the light, a flatter top where the weights sit; iron straps over it and a ring at its foot
  const dw = 46, dt = sand - 30; const hwAt = (j) => { const v = j / (sand - dt); return dw * Math.sqrt(Math.min(1, 0.2 + v * 1.25)); };
  for (let y = dt; y < sand; y++) { const hw = hwAt(y - dt), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let x = x0; x < x1; x++) { const u = (x + 0.5 - x0) / (x1 - x0); let t = 3 + (u < 0.1 ? -2 : u < 0.34 ? -1 : u < 0.62 ? 0 : u < 0.88 ? 1 : 0) + (y === dt ? 1 : 0) + (vn(x * 0.4, y * 0.4, 6) > 0.7 ? -1 : 0); img.px(x, y, idx(LM, cl(t, 0, 4))); } }
  for (const sx of [-30, 30]) { for (let y = dt + 4; y < sand; y++) { const hw = hwAt(y - dt), x = Math.round(cx + Math.sign(sx) * Math.min(Math.abs(sx), hw - 2)); img.px(x, y, I[2]); img.px(x + 1, y, I[3]); } }
  strap(img, cx - dw - 1, sand - 4, 2 * dw + 2, 4, { b: 2, pitch: 13, first: 5 });
  // the cast-iron weights, each a block with a lifting ring, on the crown's shoulders
  for (const [wx, ww] of [[cx - 36, 18], [cx + 17, 17]]) { const wy = dt + 2; box(img, wx, wy - 6, ww, 6, I, 2, { hi: 2 }); hl(img, wx, wy, ww, I[0]); rc(img, wx + (ww >> 1) - 2, wy - 9, 5, 3, I[3]); rc(img, wx + (ww >> 1) - 1, wy - 8, 3, 1, 0); img.px(wx + (ww >> 1) + 2, wy - 9, I[4]); }
  // the pouring basin: a loam cup on the crown, its rim lit, the bronze standing in it; the risers: one full and glowing, one dark
  const bx = cx - 8, by = dt - 10; for (let y = by; y < dt + 1; y++) { const hw = y < by + 2 ? 11 : lerp(11, 7, (y - by) / (dt - by)); for (let x = Math.round(cx - 2 - hw); x < Math.round(cx - 2 + hw); x++) { const u = (x - (cx - 2 - hw)) / (2 * hw); img.px(x, y, idx(LM, 3 + (u > 0.6 ? 1 : u < 0.2 ? -1 : 0) + (y === by ? 1 : 0))); } }
  for (let x = cx - 11; x < cx + 7; x++) { img.px(x, by + 1, x % 4 === 0 ? FL[2] : FL[3]); img.px(x, by + 2, FL[1]); } img.px(cx - 4, by + 1, FL[4]); void bx;
  for (const [rx, full] of [[cx - 22, false], [cx + 22, true]]) { for (let y = dt - 4; y < dt + 2; y++) for (let x = rx - 3; x < rx + 3; x++) img.px(x, y, idx(LM, 3 + (x === rx + 2 ? 1 : x === rx - 3 ? -1 : 0) + (y === dt - 4 ? 1 : 0)));
    if (full) { img.px(rx - 1, dt - 4, FL[3]); img.px(rx, dt - 4, FL[2]); } else { img.px(rx - 1, dt - 4, DP[0]); img.px(rx, dt - 4, DP[0]); } }
  // the stopper: an iron rod down into the basin's throat with its clay plug, its head hung from a lever pivoted on a post stood in the
  // sand; the lever's tail weighted, the plug still seated (the basin fills before it is drawn)
  const sx = cx - 2, ptx = cx + 40; for (let y = by - 26; y < by + 1; y++) { img.px(sx, y, I[2]); img.px(sx + 1, y, I[4]); }
  oak(img, ptx, by - 30, 5, sand - by + 30, { b: 3, seed: 97, vert: true }); contact(img, ptx - 1, ptx + 5, sand, { run: 2, over: true });
  bar(img, sx - 3, by - 27, ptx + 14, by - 33, 2, WD, 4); rc(img, ptx + 1, by - 32, 3, 3, I[4]); img.px(ptx + 3, by - 32, I[5]);
  rc(img, sx - 1, by - 28, 4, 3, I[3]); img.px(sx + 2, by - 28, I[4]); box(img, ptx + 12, by - 34, 6, 8, I, 2, { hi: 2 });
  // the skimmer laid across the basin's rim, its handle down to the sand on the left
  bar(img, cx - 13, by + 1, cx - 46, sand - 1, 1, I, 3); rc(img, cx - 15, by, 5, 2, I[3]);
  return [[cx - 4, by], [cx + 22, dt - 5]];
}, {});

export const ITEMS = [
  lg('lg_moulding_bench', 'A moulder\'s oak bench at belt height: the drag rammed round a handbell\'s pattern standing mouth down, its upper half proud of the dusted sand, a sprue pin stood beside it; riddled sand heaped for the cope with a hand shovel in it; a trowel, a parting-dust bag; a sand bin on the shelf under it; a pegging rammer and a flat rammer leant at the end', 'floor', mouldingBench),
  lg('lg_pouring_basin', 'The top of a bell mould in its casting pit between firebrick kerbs: the pit sand rammed round it, the cope\'s loam crown bound with iron straps, two cast-iron weights laid on to hold it down, the pouring basin full of bronze (flames), one riser up full and glowing and one still dark, the stopper rod seated in the basin\'s throat and hung from a weighted lever on a post, a skimmer laid across', 'floor', pouringBasin),
];
