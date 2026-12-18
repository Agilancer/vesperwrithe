// The Foundry scenery, FLOOR builder, part b: the moulder's and the melter's gear (strickles, the pug mill, crucibles, the loam trough,
// rammers, skimmers, ladles, a clapper). Roster and conventions at the top of _scenery_a.mjs.
import { Img, E, mk, item, beam, post, member, rod, ringFace, ball, rivet, nail, strap, bell, bellHW, brick, heap, stain, step, on, run, grid,
  H, idx, clamp, OL, BZ, VG, I, WD, DP, FL, BK, LS, CR, FS, EA, DT, RG, RB, GB, BT, FB, LM, SD, BS, TN, CU, GR, SW, LE, VB } from './_scenery_kit.mjs';

// ---------------------------------------------------------------- sf_straw_spindle
// a small bell's core begun the horizontal way: an iron spindle laid across two notched trestles, its crank at one end; round it a
// roll of hay rope wound tight (each turn twisted, the turns not all alike), the first coat of loam already on most of it and
// swept smooth, ragged where it stops; a loose coil of hay rope on the floor for the rest
function strawSpindle() { return mk(66, 34, (img) => {
  const yb = 33, ay = yb - 18;
  // the trestles: a block with a V notch on two splayed legs
  for (const [x, s] of [[6, 0], [50, 1]]) { member(img, x + 2, ay + 4, x - 1, yb + 1, 3, { b: 2 + s, seed: x }); member(img, x + 7, ay + 4, x + 10, yb + 1, 3, { b: 2 + s, seed: x + 3 });
    for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) { if (j < 2 && i > 3 && i < 6) continue; img.px(x + i, ay + 1 + j, idx(WD, 3 + (j === 0 ? 1 : 0) + (i === 9 ? 1 : 0) - (i === 0 ? 1 : 0) - (j === 3 ? 1 : 0))); } }
  // the spindle and its crank
  rod(img, 2, ay, 61, ay, 1.1, { R: I, b: 2 });
  for (let j = 0; j < 7; j++) { img.px(61, ay + j, I[2]); img.px(62, ay + j, I[3]); } rod(img, 62, ay + 7, 65, ay + 7, 1, { R: WD, b: 3 });
  // the taper: thick (the bell's mouth) to the left, thin to the crown on the right
  const x0 = 15, x1 = 49, loamTo = 34, r = (x) => { const t = (x + 0.5 - x0) / (x1 - x0), e = Math.min(x - x0, x1 - x); return 8 - 2.2 * t - (e < 1 ? 1.5 : e < 2 ? 0.6 : 0); };
  const turns = []; { let x = x0, k = 0; while (x < x1) { const w = 2 + (H(k, 3, 5) < 0.3 ? 1 : 0); turns.push([x, w, k]); x += w; k++; } }
  for (let x = x0; x <= x1; x++) { const R_ = r(x), loamEdge = loamTo + Math.round(H(0, Math.round(R_), 4) * 2); for (let y = Math.round(ay - R_); y <= Math.round(ay + R_); y++) {
      const v = (y + 0.5 - ay) / R_; if (Math.abs(v) > 1) continue; const lt = -v * 0.75 + Math.sqrt(1 - v * v) * 0.5;
      if (x < loamEdge + (y & 1)) { let t = 2 + (lt > 0.7 ? 2 : lt > 0.3 ? 1 : lt < -0.35 ? -1 : 0); if (x === x0) t -= 1; if (Math.round(v * R_) === -2 && H(x >> 2, 1, 7) < 0.6) t += 1; if (x === loamEdge + (y & 1) - 1) t -= 1; img.px(x, y, idx(LM, t)); continue; }
      const tr = turns.find(([tx, w]) => x >= tx && x < tx + w) || turns[turns.length - 1], ph = (x - tr[0] + Math.round(v * 2) + 6) % tr[1];
      let t = 1 + (lt > 0.7 ? 2 : lt > 0.3 ? 1 : lt < -0.35 ? -1 : 0) + (ph === tr[1] - 1 ? -1 : ph === 0 ? 1 : 0) + (H(tr[2], 1, 6) < 0.2 ? -1 : 0); img.px(x, y, idx(SW, t)); } }
  // stray straws off the wound rope
  grid(img, 38, ay - 9, ['l..', '.c.', '..c'], { l: SW[3], c: SW[2] }); grid(img, 44, ay + 5, ['c.', '.c', '.b'], { c: SW[2], b: SW[1] });
  // the coil on the floor: loops laid one on another, each a little off the last
  for (const [cx, cy, rx, s] of [[30, yb - 1, 9, 0], [31, yb - 2, 8, 1], [29, yb - 3, 8, 2], [31, yb - 4, 7, 3]]) for (let x = cx - rx; x <= cx + rx; x++) { const u = (x - cx) / rx; if (Math.abs(u) > 1) continue;
    img.px(x, cy, idx(SW, 2 + (u > 0.3 ? 1 : 0) + ((x + s) % 3 === 0 ? -1 : 0))); if (Math.abs(u) > 0.8) img.px(x, cy + 1, SW[1]); }
  for (let x = 23; x < 38; x++) on(img, x, yb - 5, idx(SW, x > 33 ? 3 : 2));
  for (let k = 0; k < 4; k++) img.px(38 + k, yb - 4 - (k >> 1), SW[2 + (k & 1)]);
}); }

// ---------------------------------------------------------------- sf_pug_mill
function pugMill() { return mk(48, 54, (img) => {
  const yb = 53, tx = 7, tw = 24, tt = 12, tb = 38;
  // the squat frame: two legs and a sill beam under the tub
  post(img, tx + 1, tb + 2, 4, yb - tb - 1, { seed: 3 }); post(img, tx + tw - 5, tb + 2, 4, yb - tb - 1, { seed: 4 });
  beam(img, tx - 2, tb, tw + 4, 3, { seed: 5 });
  // the tub: staves (a seam every 4..6 px, narrower toward the edges as the round turns away), three iron hoops
  const seams = [3, 7, 12, 17, 21]; for (let y = tt; y < tb; y++) for (let i = 0; i < tw; i++) { const u = (i + 0.5) / tw; let t = 3 + (u > 0.7 ? 1 : u < 0.18 ? -1 : 0) + (u > 0.84 ? 1 : 0) - (u < 0.06 ? 1 : 0);
    if (seams.includes(i)) t = 2 + (u > 0.7 ? 1 : 0); else if (H(i, (y + i * 3) >> 2, 6) < 0.15) t -= 1; img.px(tx + i, y, idx(WD, t)); }
  for (const y of [tt + 1, tt + 12, tb - 3]) for (let i = 0; i < tw; i++) { const u = (i + 0.5) / tw; img.px(tx + i, y, idx(I, 2 + (u > 0.6 ? 1 : 0) + (u > 0.85 ? 1 : 0))); img.px(tx + i, y + 1, I[1]); }
  for (let i = 0; i < tw; i++) img.px(tx + i, tt, idx(WD, i > tw * 0.7 ? 4 : 3));
  // clay squeezed up over the rim round the shaft, wet and grey
  heap(img, tx + 2, tt - 1, tw - 4, 3, { R: GB, b: 1, seed: 7 });
  // the shaft and the sweep: an iron shaft from the tub's middle, a collar, an oak sweep bar run out to the right to be walked round
  const sx = tx + 11; for (let y = 3; y < tt - 1; y++) { img.px(sx, y, I[2]); img.px(sx + 1, y, I[4]); }
  for (let i = -2; i <= 3; i++) { img.px(sx + i, 6, idx(I, i > 1 ? 4 : 3)); img.px(sx + i, 7, I[1]); }
  beam(img, sx - 6, 3, 42 - sx + 7, 3, { seed: 8, b: 3, hi: 1 }); img.px(sx - 7, 4, WD[2]); rivet(img, sx, 3, I, 3);
  // the mouth at the foot of the tub, and the pugged column coming out of it, cut into slabs that fall into the box
  for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) img.px(tx + tw + i, tb - 8 + j, idx(I, 2 + (j === 0 ? 2 : 0) + (i === 2 ? 1 : 0) - (j === 4 ? 1 : 0)));
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) img.px(tx + tw + 3 + i, tb - 8 + j + (i === 5 && j === 0 ? 1 : 0), idx(GB, 1 + (j === 0 ? 1 : 0) - (j === 3 ? 1 : 0) - (i === 5 ? 1 : 0)));
  for (let j = 0; j < 4; j++) img.px(tx + tw + 9, tb - 8 + j, OL);                                                             // the wire's cut
  const bx = 33; for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) { const edge = i === 0 || i === 13 || j === 7; img.px(bx + i, yb - 7 + j, idx(WD, (edge ? 2 : 3) + (j === 0 ? 1 : 0) + (i === 13 ? 1 : 0))); }
  for (let i = 1; i < 13; i++) img.px(bx + i, yb - 4, WD[2]);
  for (const [x, w] of [[bx + 1, 5], [bx + 7, 5]]) for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - 10 + j, idx(GB, 1 + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (i === 0 || j === 2 ? 1 : 0)));
}); }

// ---------------------------------------------------------------- sf_crucible_rack
// a graphite crucible stood mouth-down: a bilged pot, its base up (narrower, rounded over), its lip rolled at the foot; o.wash fireclay
// washed over it (pale, flaking), o.crust old bronze dross baked round the lip
function crucible(img, cx, yb, h, w, o = {}) { const R = GR, b = o.b ?? 2, top = yb - h + 1;
  for (let j = 0; j < h; j++) { const v = j / (h - 1), hw = (w / 2) * (v < 0.15 ? 0.72 + v * 1.4 : v < 0.85 ? 0.93 + Math.sin((v - 0.15) / 0.7 * Math.PI) * 0.07 : 0.95 + (v - 0.85) * 0.4);
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; let t = b + (u > 0.5 ? 1 : u < -0.55 ? -1 : 0) + (u > 0.78 ? 1 : 0); if (j === 0) t += 1; if (j === h - 1) t -= 1;
      if (o.wash && H(x >> 1, (j + (x & 1)) >> 1, o.seed ?? 3) > 0.45 && j > 0) t = 9; img.px(x, top + j, t === 9 ? GB[u > 0.4 ? 2 : 1] : idx(R, t)); } }
  if (o.crust) for (let x = Math.round(cx - w / 2); x < Math.round(cx + w / 2); x++) { if (H(x, 1, 5) > 0.35) img.px(x, yb - 1, BZ[2 + (H(x, 2, 5) > 0.7 ? 1 : 0)]); if (H(x, 3, 5) > 0.6) img.px(x, yb - 2, BZ[2]); }
  if (o.crack) for (let k = 0; k < o.crack; k++) { img.px(Math.round(cx + 1 + (k >> 1)), yb - 1 - k, DP[0]); on(img, Math.round(cx + 2 + (k >> 1)), yb - 1 - k, idx(R, b + 1)); } }
function crucibleRack() { return mk(46, 46, (img) => {
  const yb = 45;
  // the rack: four posts (two seen), two shelves of slats (front slat lit), a back rail
  post(img, 2, 4, 3, yb - 3, { seed: 2 }); post(img, 41, 4, 3, yb - 3, { seed: 3 });
  beam(img, 2, 7, 42, 2, { b: 2, seed: 4 });
  for (const y of [21, 37]) beam(img, 1, y, 44, 3, { seed: y });
  // the top shelf: four of different sizes, washed, new, crusted
  crucible(img, 9, 20, 13, 10, { wash: true, seed: 2 }); crucible(img, 19.5, 20, 11, 9, { b: 2 }); crucible(img, 29.5, 20, 12, 10, { crust: true, b: 1 }); crucible(img, 38, 20, 8, 7, { b: 2 });
  // the low shelf: two big ones and a gap where one was taken
  crucible(img, 10, 36, 14, 12, { b: 2, crust: true }); crucible(img, 23, 36, 13, 11, { wash: true, seed: 7, b: 2 });
  // one on the floor in front, mouth up, its lip cracked: put by, not to be used
  for (let j = 0; j < 9; j++) { const v = j / 8, hw = 5.2 - (v > 0.8 ? (v - 0.8) * 8 : 0) - (v < 0.12 ? 0.6 : 0); for (let x = Math.round(36 - hw); x < Math.round(36 + hw); x++) { const u = (x + 0.5 - 36) / hw; img.px(x, yb - 8 + j, idx(GR, 2 + (u > 0.45 ? 1 : u < -0.55 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === 8 ? 1 : 0))); } }
  for (let x = 32; x < 40; x++) img.px(x, yb - 8, x > 33 && x < 39 ? DP[0] : GR[3]);
  for (const [x, y] of [[35, 38], [35, 39], [36, 40], [36, 41]]) { img.px(x, y, DP[0]); on(img, x + 1, y, GR[3]); }
}); }

// ---------------------------------------------------------------- sf_loam_trough
function loamTrough() { return mk(60, 34, (img) => {
  const yb = 33, top = 13, bot = 24;
  // splayed legs at each end, the near pair lit
  member(img, 9, bot - 1, 5, yb + 1, 3, { b: 2, seed: 1 }); member(img, 50, bot - 1, 54, yb + 1, 3, { b: 2, seed: 2 });
  member(img, 12, bot - 1, 9, yb + 1, 3, { seed: 3 }); member(img, 47, bot - 1, 50, yb + 1, 3, { seed: 4 });
  // the trough: a tapering box of thick boards, a board seam along its face, iron corner plates
  for (let y = top; y <= bot; y++) { const ins = Math.round((y - top) * 0.35); for (let x = 4 + ins; x < 56 - ins; x++) { let t = 3; if (y === top) t = 5; else if (y === bot) t = 2; else if (x === 4 + ins) t = 2; else if (x === 55 - ins) t = 4; else if (y === top + 5) t = 1; else if (H((x + y * 3) >> 3, y, 4) < 0.2) t = 2; img.px(x, y, idx(WD, t)); } }
  for (const x of [5, 52]) for (let j = 1; j < 10; j++) img.px(x + (x > 30 ? 1 : 0) - (x > 30 ? Math.round(j * 0.35) : -Math.round(j * 0.35)), top + j, idx(I, x > 30 ? 3 : 2));
  // the loam heaped in it: grey-brown, straw chopped through it in 2 px flecks, a wet hollow where the water went in
  const tops = heap(img, 6, top - 1, 48, 6, { R: LM, b: 3, seed: 5, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.5) * (u > 0.55 && u < 0.7 ? 0.7 : 1) });
  for (let k = 0; k < 14; k++) { const x = 8 + Math.floor(H(k, 1, 6) * 44), y = top - 1 - Math.floor(H(k, 2, 6) * Math.max(1, tops[x - 6] - 1)); if (img.a(x, y) && img.a(x + 1, y)) { img.px(x, y, SW[3]); img.px(x + 1, y, SW[2]); } }
  for (let x = 33; x < 39; x++) on(img, x, top - 3, LM[1]);
  // the hoe: its blade down in the loam, the handle across the trough to the left
  rod(img, 32, top - 4, 6, top - 14, 0.8, { R: WD, b: 3 }); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) img.px(32 + i, top - 4 + j, idx(I, 2 + (j === 0 ? 1 : 0) + (i === 4 ? 1 : 0)));
  // a sheaf of straw bound at its waist at the left foot, a bucket at the right
  for (let j = 0; j < 9; j++) { const w = j < 3 ? 9 - j : j > 5 ? 6 + (j - 5) : 6; for (let i = 0; i < w; i++) { const x = 1 + Math.round((9 - w) / 2) + i; img.px(x, yb - 8 + j, idx(SW, 2 + ((x + (j >> 1)) % 3 === 0 ? -1 : 0) + (i > w - 3 ? 1 : 0) + (j === 0 ? 1 : 0))); } }
  for (let i = 0; i < 6; i++) { img.px(2 + i, yb - 4, RB[0]); }
  for (let j = 0; j < 9; j++) { const w = 9 - Math.round(j * 0.2); for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; img.px(48 + i + (j > 6 ? 1 : 0), yb - 8 + j, j === 2 || j === 7 ? idx(I, 2 + (u > 0.6 ? 1 : 0)) : idx(WD, 3 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j === 8 ? 1 : 0) - (i === 4 ? 1 : 0))); } }
  for (let x = 49; x < 56; x++) img.px(x, yb - 8, x > 50 ? E.water[2] : E.water[1]);
}); }

// ---------------------------------------------------------------- sf_rammer_rack
// a rammer stood in sand: an ash handle, an iron-shod head up: 'butt' a flat round ram, 'peg' a wedge, 'tee' a cross handle
function rammer(img, x0, yb, x1, y1, kind, o = {}) { rod(img, x0, yb, x1, y1 + 3, 1, { R: WD, b: o.b ?? 3 });
  if (kind === 'butt') { for (let j = 0; j < 5; j++) for (let i = -2; i <= 3; i++) img.px(Math.round(x1) + i, y1 - 2 + j, idx(I, 2 + (j === 0 ? 2 : 0) + (i === 3 ? 1 : i === -2 ? -1 : 0) - (j === 4 ? 1 : 0))); for (let i = -1; i <= 2; i++) img.px(Math.round(x1) + i, y1 + 3, I[2]); }
  else if (kind === 'peg') { for (let j = 0; j < 7; j++) { const hw = j < 3 ? 0.5 + j * 0.5 : 1.5; for (let i = Math.round(-hw); i <= Math.round(hw); i++) img.px(Math.round(x1) + i, y1 - 3 + j, idx(I, 3 + (i > 0 ? 1 : i < 0 ? -1 : 0) + (j === 0 ? 1 : 0))); } for (let i = -1; i <= 2; i++) img.px(Math.round(x1) + i, y1 + 3, I[2]); }
  else if (kind === 'tee') { for (let i = -4; i <= 4; i++) { img.px(Math.round(x1) + i, y1, idx(WD, 4 + (i > 2 ? 1 : 0))); img.px(Math.round(x1) + i, y1 + 1, idx(WD, 2)); } } }
function rammerRack() { return mk(34, 58, (img) => {
  const yb = 57, bt = yb - 13;
  // four rammers of their own lengths and kinds stood in the box, leaning as they were dropped in
  rammer(img, 9, bt + 3, 5, 6, 'butt'); rammer(img, 14, bt + 3, 13, 12, 'peg', { b: 2 }); rammer(img, 19, bt + 3, 22, 3, 'tee'); rammer(img, 24, bt + 3, 28, 14, 'butt', { b: 2 });
  // the box: an open oak box of sand, a board seam, iron corner bands; sand mounded at its mouth and spilt at its foot
  heap(img, 3, bt + 1, 26, 3, { R: SD, b: 2, seed: 4 });
  for (let j = 0; j < 13; j++) for (let i = 0; i < 28; i++) { let t = 3; if (j === 0) t = 5; else if (j === 12) t = 2; else if (i === 0) t = 2; else if (i === 27) t = 4; else if (j === 6) t = 1; else if (H((i + j * 5) >> 3, j, 2) < 0.2) t = 2; img.px(2 + i, bt + j, idx(WD, t)); }
  for (const x of [2, 28]) for (let j = 1; j < 12; j++) { img.px(x, bt + j, idx(I, x > 10 ? 3 : 2)); img.px(x + 1, bt + j, idx(I, x > 10 ? 2 : 1)); }
  heap(img, 26, yb, 8, 2, { R: SD, b: 2, seed: 9 });
}); }

// ---------------------------------------------------------------- sf_skimmer_tub
function skimmerTub() { return mk(36, 80, (img) => {
  const yb = 79, tt = yb - 15;
  // the stirring pole: green ash, its foot charred from poling the melt (down in the sand), its top cut square
  rod(img, 9, tt + 2, 4, 2, 1.2, { R: WD, b: 3 }); img.px(4, 1, WD[4]); img.px(3, 1, WD[3]);
  // a rabble: an iron rod with its foot bent to a hoe, stood foot-up
  rod(img, 15, tt + 2, 17, 10, 0.8, { R: I, b: 3 }); for (let i = 0; i < 6; i++) { img.px(17 + i, 10, I[4]); img.px(17 + i, 11, I[2]); } for (let j = 0; j < 4; j++) { img.px(22, 11 + j, I[3]); img.px(23, 11 + j, I[2]); }
  // a skimmer: an iron rod with a shallow pan at its end, seen edge-on (crusted with dross)
  rod(img, 21, tt + 2, 27, 16, 0.8, { R: I, b: 3 }); for (let i = -4; i <= 4; i++) { img.px(27 + i, 15 + (Math.abs(i) > 3 ? -1 : 0), idx(I, 3 + (i > 1 ? 1 : 0))); img.px(27 + i, 16, Math.abs(i) < 4 ? (H(i, 1, 4) > 0.5 ? BZ[2] : I[1]) : I[2]); }
  // a hand dipper, its bowl up
  rod(img, 26, tt + 2, 31, 40, 0.6, { R: I, b: 3 }); for (let j = 0; j < 4; j++) { const hw = 2.6 - j * 0.4; for (let x = Math.round(31 - hw); x < Math.round(31 + hw); x++) img.px(x, 37 + j, j === 0 ? (x > 29 && x < 32 ? DP[0] : I[4]) : idx(I, 2 + (x > 31 ? 1 : 0))); }
  // the half cask: staves narrowing toward its edges, two hoops, sand to the brim
  const tw = 24, tx = 5; heap(img, tx + 1, tt, tw - 2, 2, { R: SD, b: 2, seed: 3 });
  const seams = [2, 6, 11, 16, 20]; for (let j = 0; j < 15; j++) { const ins = j > 11 ? 1 : 0; for (let i = ins; i < tw - ins; i++) { const u = (i + 0.5) / tw; let t = 3 + (u > 0.7 ? 1 : u < 0.18 ? -1 : 0) - (u < 0.06 ? 1 : 0); if (seams.includes(i)) t = 2 + (u > 0.7 ? 1 : 0); if (j === 0) t = 5 - (u < 0.2 ? 1 : 0); if (j === 14) t = 2; img.px(tx + i, tt + 1 + j, idx(WD, t)); } }
  for (const j of [3, 11]) for (let i = 0; i < tw; i++) { const u = (i + 0.5) / tw; img.px(tx + i, tt + 1 + j, idx(I, 2 + (u > 0.6 ? 1 : 0) + (u > 0.85 ? 1 : 0))); img.px(tx + i, tt + 2 + j, I[1]); }
}); }

// ---------------------------------------------------------------- sf_beer_cask
// small beer against the heat: a cask laid on its stillage (two hollowed chocks on bearers), staves along it, iron hoops round it, the
// bung and its peg on top, the wooden tap in its head at the right with the key up; a horn cup on the cask, a little tub under the tap
function beerCask() { return mk(46, 34, (img) => {
  const yb = 33, cy = yb - 15, x0 = 6, x1 = 34, cx = (x0 + x1) / 2;
  beam(img, 2, yb - 2, 38, 3, { seed: 3, b: 2 });
  for (const x of [9, 26]) for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { if (j < 2 && i > 1 && i < 6 && j < 2 - Math.abs(i - 3.5) * 0.0) { if (j === 0) continue; } img.px(x + i, yb - 7 + j, idx(WD, 3 + (i === 7 ? 1 : i === 0 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === 4 ? 1 : 0))); }
  const R = (x) => 9 - 2.5 * Math.pow((x + 0.5 - cx) / ((x1 - x0) / 2), 2);
  for (let x = x0; x < x1; x++) { const r = R(x); for (let y = Math.round(cy - r); y < Math.round(cy + r); y++) { const v = (y + 0.5 - cy) / r, lt = -v * 0.8 + Math.sqrt(Math.max(0, 1 - v * v)) * 0.45 + (x > x1 - 3 ? 0.25 : x < x0 + 2 ? -0.3 : 0);
      let t = 2 + (lt > 0.75 ? 2 : lt > 0.35 ? 1 : lt < -0.3 ? -1 : 0); const sv = Math.round((v + 1) * 4.3); if (sv !== Math.round((((y - 0.5) + 0.5 - cy) / r + 1) * 4.3) && Math.abs(v) < 0.9) t -= 1;
      img.px(x, y, idx(WD, t)); } }
  // hoops: each its own place and wear
  for (const [x, w] of [[x0 + 1, 2], [x0 + 6, 2], [x1 - 8, 2], [x1 - 3, 2]]) for (let i = 0; i < w; i++) { const r = R(x + i); for (let y = Math.round(cy - r); y < Math.round(cy + r); y++) { const v = (y + 0.5 - cy) / r; img.px(x + i, y, idx(I, 2 + (v < -0.55 ? 2 : v < 0 ? 1 : v > 0.6 ? -1 : 0) + (i === w - 1 ? 0 : 0))); } }
  // the chimes at the ends (the staves stand past the heads)
  for (const x of [x0, x1 - 1]) { const r = R(x); for (let y = Math.round(cy - r); y < Math.round(cy + r); y++) img.px(x, y, idx(WD, x === x0 ? 1 : 4)); }
  // the bung and its peg; the horn cup
  grid(img, 18, cy - 11, ['.l', 'cl', 'cc'], { l: WD[4], c: WD[3] });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - (j === 3 ? 1 : 0); i++) img.px(23 + i + (j === 3 ? 1 : 0), cy - 12 + j, idx(CR, 0 + (i > 1 ? 1 : 0) + (j === 0 ? 1 : 0)));
  // the tap in the head, its key, a tub under it
  rod(img, x1, cy + 4, x1 + 5, cy + 4, 1, { R: WD, b: 3 }); img.px(x1 + 5, cy + 5, WD[2]); for (let j = 0; j < 3; j++) img.px(x1 + 2, cy + 1 + j, WD[j === 0 ? 4 : 3]); img.px(x1 + 3, cy + 1, WD[4]);
  for (let j = 0; j < 5; j++) { const hw = j === 0 ? 4 : 3.5; for (let x = Math.round(x1 + 5 - hw); x < Math.round(x1 + 5 + hw); x++) { const u = (x + 0.5 - (x1 + 5)) / hw; img.px(x, yb - 4 + j, j === 0 ? (Math.abs(u) < 0.6 ? DP[1] : WD[4]) : idx(WD, 2 + (u > 0.4 ? 1 : u < -0.5 ? -1 : 0) - (j === 4 ? 1 : 0) + (j === 2 ? -1 : 0))); } }
}); }

// ---------------------------------------------------------------- sf_clapper_chocks
function clapperChocks() { return mk(68, 20, (img) => {
  const yb = 19, cy = 11;
  // the chocks, squared oak end-on, under the shank and under the flight
  for (const [x, w] of [[12, 7], [46, 8]]) for (let j = 0; j < 6; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - 5 + j, idx(WD, 3 + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0) - (i === 0 || j === 5 ? 1 : 0) + (j === 3 && i > 1 && i < w - 2 && H(i, x, 2) > 0.5 ? -1 : 0)));
  // the eye (where it hangs from the crown staple), the shank swelling toward the ball, the ball, the flight tapering
  ringFace(img, 5, cy - 0.5, 1.3, 3.6, { R: I, b: 3 });
  for (let x = 8; x < 40; x++) { const u = (x - 8) / 32, hw = 1.2 + u * 0.9; for (let y = Math.round(cy - hw); y < Math.round(cy + hw); y++) { const v = (y + 0.5 - (cy - hw)) / (2 * hw); img.px(x, y, idx(I, 3 + (v < 0.34 ? 1 : v > 0.72 ? -1 : 0) - ((x >> 2) % 3 === 0 && v > 0.4 && v < 0.7 ? 1 : 0))); } }
  ball(img, 44, cy - 0.5, 5.5, 5, { R: I, b: 3 });
  for (let x = 49; x < 64; x++) { const u = (x - 49) / 15, hw = 2 - u * 1.2; for (let y = Math.round(cy - hw); y < Math.round(cy + hw); y++) img.px(x, y, idx(I, 3 + (y < cy - hw + 1 ? 1 : 0) - (y >= cy + hw - 1 ? 1 : 0))); }
  img.px(64, cy - 1, I[3]);
  // where the ball struck the bell: a polished flat with bronze rubbed into it
  for (const [x, y] of [[47, 8], [48, 9], [47, 9], [48, 10]]) img.px(x, y, BZ[4]); img.px(47, 10, BZ[3]);
  // hammer facets along the shank (forged, not turned)
  for (const x of [14, 22, 31]) { img.px(x, cy - 1, I[2]); img.px(x + 1, cy - 1, I[4]); }
  // the leather baldric, coiled on the floor by the eye, its buckle
  for (let i = 0; i < 10; i++) { img.px(1 + i, yb - 1, idx(LE, 2 + (i > 7 ? 1 : 0))); img.px(1 + i, yb, LE[1]); img.px(2 + i, yb - 3, idx(LE, 3 + (i > 6 ? 1 : 0))); img.px(2 + i, yb - 2, LE[2]); }
  img.px(11, yb - 2, I[4]); img.px(11, yb - 1, I[3]); img.px(10, yb - 2, I[2]);
}); }

export const ITEMS = [
  item('sf_straw_spindle', 'a core begun in hay rope on its spindle', strawSpindle),
  item('sf_pug_mill', 'the fireclay pug mill', pugMill),
  item('sf_crucible_rack', 'new crucibles drying on a rack', crucibleRack),
  item('sf_loam_trough', 'the loam trough, a hoe in it', loamTrough),
  item('sf_rammer_rack', 'rammers stood in a sand box', rammerRack),
  item('sf_skimmer_tub', 'skimmers and a stirring pole in a tub', skimmerTub),
  item('sf_beer_cask', 'small beer on its stillage', beerCask),
  item('sf_clapper_chocks', 'a great clapper laid on chocks', clapperChocks),
];
