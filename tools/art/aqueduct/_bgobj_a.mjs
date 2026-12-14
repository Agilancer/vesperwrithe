// Aqueduct bgobj, batch A: the sluice, waterwheel, pump beam, pier springer, cistern, lock gates, weir, fountain head.
import { basin, Ob, fin, stoneR, plankR, waterR, rack, chainT, wheelR, weedUp, at, hash, vn, lit, moss, lime, weep, tide, archHole, thread, band, bolt, rust, timber, cylV, cylH, slab, lineT, ringT, flangeH, flangeV, shade, St, Dp, Ic, Mi, Gr, Lf, Wx, Ir, Wd, Bk, Bz, Vd, Ea, E } from './_bgobj_kit.mjs';

// the great sluice (300 x 244): two stone piers, a black-oak gate half raised between them on twin racks, the windlass on a deck above, a jet under the gate
function greatSluice() {
  const W = 300, H = 244, F = H - 1, T = new Ob(W, H);
  waterR(T, 56, F - 18, W - 56, F + 1, { seed: 3 });
  stoneR(T, 0, 40, 56, H, 3.2, { seed: 5 }); stoneR(T, W - 56, 40, W, H, 3.4, { seed: 7 });
  for (const x of [0, W - 64]) { for (let y = 28; y < 40; y++) for (let i = 0; i < 64; i++) T.px(x + i, y, at(St, y === 28 ? 5.4 : y > 36 ? 1.6 : 4)); }
  // gate leaf raised 40 px off the sill: planks, two straps, bolts
  const gx0 = 58, gx1 = W - 58, gt = 76, gb = H - 66; plankR(T, gx0, gt, gx1, gb, 2.2, { pw: 10, seed: 2 });
  for (const y of [gt + 14, gb - 22]) { band(T, gx0, y, gx1, y + 6, Ir, 2.6); for (let x = gx0 + 8; x < gx1 - 4; x += 20) bolt(T, x, y + 2); } rust(T, gx0, gt, gx1, gb, 0.7, 5);
  // the jet under the gate: bands pouring left to right across the opening
  for (let y = gb; y < F - 18; y++) for (let x = gx0; x < gx1; x++) T.px(x, y, at(Ic, (y - gb) % 4 < 2 ? 2.6 : 3.4 + ((x >> 3) % 2 ? 0.8 : 0)));
  for (let x = gx0; x < gx1; x += 5) T.px(x, gb + 1, at(Ic, 6));
  // racks rise from the gate's top corners to the deck; the lifting chain comes down between them to a ring on the leaf
  rack(T, gx0 + 6, 38, gt + 10, 1); rack(T, gx1 - 9, 38, gt + 10, -1); chainT(T, W / 2, 30, gt, 3);
  for (let y = gt - 4; y < gt; y++) for (let x = W / 2 - 5; x < W / 2 + 6; x++) T.px(x, y, at(Ir, 3 + (x > W / 2 ? 1 : 0)));
  // deck on the piers: timber beams, a drum with a crank, a pawl and ratchet wheel, rope rail
  timber(T, 8, 20, W - 8, 30, 2.4, true); for (let x = 20; x < W - 20; x += 40) bolt(T, x, 24);
  for (const px of [18, W - 24]) timber(T, px, 0 + 8, px + 5, 20, 2.4);
  cylH(T, W / 2 - 46, 6, W / 2 + 46, 20, Wd, 2.8); for (let x = W / 2 - 46; x < W / 2 + 46; x += 15) band(T, x, 6, x + 3, 20, Ir, 2.6);
  wheelR(T, W / 2 + 62, 13, 14, { n: 6, sp: 2, hub: 4, R: Wd, b: 2.6 }); lineT(T, W / 2 + 62, 13, W / 2 + 70, 36, 3, Ir, 3); T.rect(W / 2 + 68, 36, 6, 4, Wd[3]);
  for (let x = 4; x < W - 4; x++) { T.px(x, 8 + Math.round(Math.sin(x * 0.07) * 1.2), at(E.bark, 3.6)); }
  moss(T, 0, 40, 56, H, { th: 0.7, seed: 3 }); moss(T, W - 56, 40, W, H, { th: 0.7, seed: 4 }); lime(T, 0, 40, W, H, { th: 0.85, min: 3 }); tide(T, 0, 56, F - 34, F, { weed: false }); tide(T, W - 56, W, F - 34, F, { weed: false });
  for (let k = 0; k < 4; k++) weep(T, 8 + k * 12, 50, 150);
  return fin(T); }

// the waterwheel (310 x 232): an overshot wheel 176 across in a stone pit, fed by a trough with a falling thread, axle on two bearing blocks
function waterwheel() {
  const W = 310, H = 232, F = H - 1, T = new Ob(W, H), cx = 120, cy = 108, r = 88;
  stoneR(T, 0, F - 52, 230, H, 3.0, { seed: 9 }); for (let x = 0; x < 230; x++) { T.px(x, F - 52, at(St, 5.4)); }
  // the pit: dark gap and tail-race water in it
  for (let y = F - 50; y < F; y++) for (let x = 30; x < 210; x++) T.px(x, y, at(Dp, 0.6));
  waterR(T, 30, F - 24, 210, F + 1, { seed: 2 });
  stoneR(T, 214, F - 112, 252, H, 3.2, { seed: 12 }); stoneR(T, 258, F - 52, W, H, 3.4, { seed: 14 });
  // two bearing blocks and the axle
  slab(T, cx - 22, cy + 36, cx + 22, F - 52, 3.4); slab(T, cx - 16, cy - 12, cx + 16, cy + 12, 3);
  wheelR(T, cx, cy, r, { n: 16, sp: 5, hub: 12, R: Wd, b: 2.4, ph: 0.1 });
  // the axle: a squared oak beam through the hub, resting in a notched post on each side (left on the pit wall, right on the stone block)
  slab(T, 6, cy + 6, 26, F - 52, 3.2, Wd); slab(T, 224, cy + 6, 244, F - 112, 3.2, Wd); timber(T, 2, cy - 5, 250, cy + 6, 2.5, true); for (const x of [10, 232]) { band(T, x, cy - 6, x + 8, cy + 7, Ir, 2.8); }
  ringT(T, cx, cy, 0, 11, Wd, 3); ringT(T, cx, cy, 0, 5, Ir, 4.2);
  // buckets: bars across the felloe, each a little board set at a slant
  for (let i = 0; i < 24; i++) { const a = i * Math.PI * 2 / 24, c = Math.cos(a), s = Math.sin(a); lineT(T, cx + c * (r - 9), cy + s * (r - 9), cx + c * (r + 3) - s * 5, cy + s * (r + 3) + c * 5, 3, Wd, 2.6); }
  // trough on trestles feeding the top of the wheel from the right; its thread lands in the buckets
  timber(T, 128, 6, 250, 26, 2.4, true); for (let x = 130; x < 250; x += 30) { band(T, x, 4, x + 4, 28, Ir, 2.6); } timber(T, 244, 26, 252, F - 112, 2.2); timber(T, 214, 26, 222, F - 112, 2.8); lineT(T, 222, 28, 250, 80, 3, Wd, 2.4);
  for (let x = 128; x < 250; x++) { T.px(x, 8, at(Ic, 5)); T.px(x, 9, at(Ic, 3.4)); } thread(T, 126, 12, 22, { w: 3, foam: 0, foot: false }); thread(T, 124, 26, cy - r + 24, { w: 3, foam: 4, foot: true });
  rust(T, cx - r, cy - r, cx + r, cy + r, 0.86, 3); moss(T, 0, F - 52, 230, H, { th: 0.72, seed: 5 }); tide(T, 0, 230, F - 18, F, { weed: true });
  return fin(T); }

// the pump house beam (250 x 210): an oak rocking beam on a braced A-frame working the piston of an iron barrel on its plinth, a delivery pipe, a counterweight
function pumpBeam() {
  const W = 250, H = 210, F = H - 1, T = new Ob(W, H), px = 150, by = 30;
  stoneR(T, 20, F - 24, 190, H, 3.2, { seed: 3 }); slab(T, 40, F - 34, 112, F - 24, 4);
  cylV(T, 56, F - 126, 96, F - 34, Ir, 3, {}); flangeH(T, F - 128, 52, 100); flangeH(T, F - 78, 52, 100); flangeH(T, F - 38, 52, 100); rust(T, 56, F - 126, 96, F - 34, 0.74, 2);
  for (let y = F - 150; y < F - 126; y++) for (let x = 66; x < 86; x++) T.px(x, y, at(Ir, y < F - 144 ? 4.4 : 3 + (x > 78 ? 0.8 : 0)));            // the stuffing box and gland
  for (let y = by + 10; y < F - 150; y++) { T.px(74, y, at(Ir, 4.4)); T.px(75, y, at(Ir, 5.4)); T.px(76, y, at(Ir, 3)); }                          // piston rod
  // beam, 210 long, pivoting on the A-frame; the rod hangs from its left end by a link
  timber(T, 4, by - 8, 236, by + 8, 2.5, true); for (let x = 12; x < 230; x += 38) bolt(T, x, by - 1); band(T, 4, by - 8, 14, by + 8, Ir, 2.8); band(T, 226, by - 8, 236, by + 8, Ir, 2.8);
  lineT(T, 75, by + 8, 75, by + 20, 3, Ir, 3);
  for (const s of [-1, 1]) lineT(T, px + s * 3, by + 8, px + s * 28, F - 24, 8, Wd, 2.3 + (s > 0 ? 0.4 : 0), { grain: 1 }); timber(T, px - 20, F - 80, px + 20, F - 72, 2.4, true); timber(T, px - 34, F - 40, px + 34, F - 32, 2.4, true);
  ringT(T, px, by, 0, 7, Ir, 3.4); ringT(T, px, by, 0, 3, Ir, 4.6);
  // counterweight: an iron-strapped stone box hung by two rods from the right end
  slab(T, 206, by + 36, 236, by + 70, 2.4, Ir); rust(T, 206, by + 36, 236, by + 70, 0.66, 4); lineT(T, 212, by + 8, 212, by + 36, 2, Ir, 3.4); lineT(T, 230, by + 8, 230, by + 36, 2, Ir, 3.4);
  // delivery pipe leaves the barrel's side and runs to the right, rising over a flanged bend, a verdigris valve on it
  cylH(T, 96, F - 70, 196, F - 56, Ir, 3, { joints: 0 }); for (const x of [112, 150, 186]) flangeV(T, x, F - 73, F - 53, Ir, 3.4); for (let y = F - 90; y < F - 70; y++) for (let x = 170; x < 182; x++) T.px(x, y, at(Vd, 1.2 + (x > 177 ? 0.8 : 0)));
  for (let y = F - 130; y < F - 70; y++) for (let x = 186; x < 198; x++) T.px(x, y, at(Ir, 3 + (x > 193 ? 1 : x < 189 ? -1 : 0)));
  moss(T, 20, F - 24, 190, H, { th: 0.72, seed: 2 }); tide(T, 20, 190, F - 10, F, { weed: false });
  return fin(T); }

// a stone pier with the springers of two arches (172 x 236): a pier of courses, a moulded impost, the spandrel between and the first voussoirs of each arch
function pierSpringer() {
  const W = 172, H = 236, F = H - 1, T = new Ob(W, H), yb = 84;
  stoneR(T, 56, yb + 10, 116, H, 3.2, { seed: 8, bh: 12 });
  stoneR(T, 66, 22, 106, yb, 3.0, { seed: 9, bh: 12, bw: 20 });                                  // spandrel wall between the two rings
  archHole(T, -2, yb, 58, yb, () => 0, { t: 12, b: 3.6, n: 9, rise: 58 }); archHole(T, W + 2, yb, 58, yb, () => 0, { t: 12, b: 3.6, n: 9, rise: 58 });
  for (let y = yb; y < yb + 10; y++) for (let x = 44; x < 128; x++) T.px(x, y, at(St, y === yb ? 5.6 : y < yb + 4 ? 4.4 : y > yb + 7 ? 1.6 : 3.4 + (x > 112 ? 0.6 : 0)));
  for (let x = 66; x < 106; x++) { T.px(x, 22, at(St, 5)); T.px(x, 21, at(St, 3.4)); }
  // a corbel sticking out of the shaft low down, for a mooring ring
  for (let j = 0; j < 8; j++) for (let i = 0; i < 12 - j; i++) T.px(116 + i, 180 + j, at(St, 3.6 - j * 0.12)); ringT(T, 130, 196, 3, 6, Ir, 3); T.rect(127, 190, 6, 3, at(Ir, 3.4));
  moss(T, 56, 22, 116, H, { th: 0.68, seed: 6 }); lime(T, 44, 22, 128, H, { th: 0.84 }); tide(T, 56, 116, F - 44, F, { weed: true }); for (let k = 0; k < 5; k++) weep(T, 62 + k * 11, yb + 20, 170);
  return fin(T); }

// an open cistern (240 x 176): a stone tank with a coping and a notch of overflow, an iron ladder down its front into the water, a hatch lid
function cisternLadder() {
  const W = 240, H = 176, F = H - 1, T = new Ob(W, H);
  stoneR(T, 20, 56, 220, H, 3.0, { seed: 15, bh: 12 }); for (let y = 40; y < 56; y++) for (let x = 12; x < 228; x++) { if (y < 44 && x >= 150 && x < 172) continue; T.px(x, y, at(St, y === 40 ? 5.6 : y < 44 ? 4.4 : y > 51 ? 1.6 : 3.6 + (x > 216 ? 0.6 : 0))); }
  // the notch in the coping: water spills through it in a clean thread
  for (let y = 40; y < 56; y++) for (let x = 150; x < 172; x++) T.px(x, y, at(St, y < 44 ? 0 : 1.6)); for (let x = 150; x < 172; x++) { T.px(x, 44, at(Ic, 5)); T.px(x, 45, at(Ic, 3)); } thread(T, 160, 46, F - 16, { w: 3, foam: 6, foot: true });
  // the ladder: two stiles and rungs from above the coping down into the water, each rung leaves the stile on two stays
  for (const x of [72, 96]) { for (let y = 16; y < F - 20; y++) { T.px(x, y, at(Ir, 2.6)); T.px(x + 1, y, at(Ir, 4)); } } for (let y = 22; y < F - 24; y += 12) { for (let x = 74; x < 96; x++) T.px(x, y, at(Ir, 3.4)); T.px(74, y + 1, at(Ir, 1.6)); }
  rust(T, 70, 16, 100, F - 20, 0.7, 3); for (const y of [60, 112]) { T.rect(70, y, 5, 3, at(Ir, 3)); T.rect(95, y, 5, 3, at(Ir, 4)); }
  // hatch on the coping: planks with a ring
  plankR(T, 176, 28, 212, 40, 2.2, { hz: true, pw: 6 }); ringT(T, 194, 34, 0, 3, Ir, 3.6);
  waterR(T, 20, F - 18, 220, F + 1, { seed: 6 }); moss(T, 20, 56, 220, H, { th: 0.68, seed: 8 }); lime(T, 20, 40, 220, H, { th: 0.84 }); tide(T, 20, 220, F - 52, F - 18, { weed: true });
  for (let k = 0; k < 6; k++) weep(T, 36 + k * 32, 60, 120);
  return fin(T); }

// a pair of lock gates (364 x 208): two plank leaves meeting at a mitre post, a walkway across their heads, the balance beams reaching out, a paddle and its rack on each
function lockGates() {
  const W = 420, H = 208, F = H - 1, T = new Ob(W, H), mid = 210;
  waterR(T, 40, F - 20, W - 40, F + 1, { seed: 11 }); stoneR(T, 0, F - 30, 40, H, 3.2, { seed: 2 }); stoneR(T, W - 40, F - 30, W, H, 3.4, { seed: 3 });
  for (const [x0, x1, b] of [[60, mid - 4, 2.1], [mid + 4, W - 60, 2.6]]) { plankR(T, x0, 60, x1, F - 20, b, { hz: true, pw: 11, seed: x0 });
    for (let x = x0 + 14; x < x1 - 10; x += 38) { band(T, x, 60, x + 6, F - 20, Ir, 2.4); for (let y = 76; y < F - 24; y += 26) bolt(T, x + 2, y); }
    const px = (x0 + x1) / 2; slab(T, px - 12, 92, px + 12, 116, 1.4, Dp); rack(T, px - 1, 50, 94, 1); rust(T, x0, 60, x1, F - 20, 0.72, x0); }
  // mitre post and heel posts
  timber(T, mid - 5, 44, mid + 6, F - 14, 2.4); timber(T, 46, 44, 62, F - 14, 2.2); timber(T, W - 62, 44, W - 46, F - 14, 2.8);
  // walkway: a plank deck on the heads with a rope rail on posts
  plankR(T, 46, 44, W - 46, 56, 2.4, { hz: true, pw: 6 }); for (const x of [52, 120, mid, 290, W - 56]) timber(T, x, 8, x + 4, 44, 2.4); for (const y of [14, 28]) for (let x = 52; x < W - 50; x++) T.px(x, y + Math.round(Math.sin(x * 0.06 + y) * 1.4), at(E.bark, 3.4));
  // balance beams: long squared timbers from the heel posts, out over the quay each side, a rope hanging from their ends
  for (const [x0, x1] of [[0, 130], [W - 130, W]]) { timber(T, x0, 28, x1, 40, 2.6, true); for (let x = x0 + 10; x < x1 - 6; x += 26) bolt(T, x, 33); }
  for (const x of [8, W - 12]) { lineT(T, x, 40, x, 100, 2, E.bark, 3.4); T.rect(x - 4, 100, 10, 6, at(Wd, 2.4)); }
  moss(T, 40, 44, W - 40, F, { th: 0.78, seed: 9, min: 1 }); tide(T, 40, W - 40, F - 36, F - 20, { weed: false });
  thread(T, mid - 1, 118, F - 20, { w: 2, foam: 3, foot: true });
  return fin(T); }

// a weir with threefold falls (300 x 176): a stepped crest, three clean threads from gaps in it, the long pool below
function weirThreefold() {
  const W = 300, H = 176, F = H - 1, T = new Ob(W, H);
  stoneR(T, 0, 40, 300, 120, 3.0, { seed: 21, bh: 10, bw: 30 }); for (let x = 0; x < W; x++) for (let y = 34; y < 40; y++) T.px(x, y, at(St, y === 34 ? 5.4 : 3.6));
  for (const gx of [64, 144, 224]) { for (let y = 34; y < 56; y++) for (let x = gx - 10; x < gx + 12; x++) T.px(x, y, at(Dp, 0.6)); for (let x = gx - 10; x < gx + 12; x++) { T.px(x, 38, at(Ic, 5)); T.px(x, 39, at(Ic, 3)); } }
  // upstream water just visible above the crest line
  waterR(T, 0, 22, W, 34, { seed: 4 });
  // the falls: dark cored thread with a bright broken edge
  for (const gx of [64, 144, 224]) thread(T, gx, 40, 130, { w: 4, foam: 8, foot: true, seed: gx }); for (const gx of [54, 134, 214]) thread(T, gx, 44, 126, { w: 2, foam: 2, foot: false, seed: gx + 1 });
  waterR(T, 0, 130, W, F + 1, { seed: 9 });
  // the standing stone posts: fender posts at each end
  timber(T, 0, 10, 10, 120, 2.2); timber(T, W - 10, 10, W, 120, 2.8);
  moss(T, 0, 40, W, 125, { th: 0.7, seed: 3 }); lime(T, 0, 40, W, 125, { th: 0.84 }); tide(T, 0, W, 110, 126, { weed: true });
  return fin(T); }

// the fountain head (250 x 226): a tall carved wall-fountain: pediment with a bell in it, the water-god mask, a basin, the thread
function fountainHead() {
  const W = 250, H = 226, F = H - 1, T = new Ob(W, H), cx = 125;
  stoneR(T, 30, 56, 220, 172, 3.4, { seed: 33, bh: 12 });
  // pediment: triangular, a moulded cornice, a bell in the tympanum
  T.poly([[22, 56], [cx, 12], [228, 56]], (x, y) => at(St, 3.6 + (x > cx ? 0.6 : 0) + (y < 14 ? 1 : 0))); for (let x = 22; x < 228; x++) for (let y = 56; y < 62; y++) T.px(x, y, at(St, y === 56 ? 5.4 : y > 59 ? 1.6 : 3.8));
  for (let i = 0; i < 80; i++) { const x = 22 + i * 2.5, yy = 56 - Math.round(Math.abs(x - cx) * -0.0); } for (let k = 0; k < 3; k++) T.line(24, 56 - k * 0 - 1, cx, 12 + k * 0, at(St, 5));
  const bellRows = ['....aaaa....', '...abbbbc...', '..abbbbbbc..', '..abbbbbbc..', '.abbbbbbbbc.', '.abbbbbbbbc.', 'abbbbbbbbbbc', 'abbbbbbbbbbc', 'aaaaaaaaaaaa', '....acca....', '.....cc.....'];
  bellRows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.') continue; T.px(cx - 6 + i, 28 + j, ch === 'a' ? at(Bz, 2) : ch === 'b' ? at(Bz, 3.6 + (i > 6 ? 0.8 : 0)) : at(Bz, 5)); } });
  rust(T, cx - 6, 28, cx + 6, 40, 0.99, 1); for (let y = 28; y < 40; y++) for (let i = 0; i < 12; i++) { if (T.get(cx - 6 + i, y) && hash(i, y, 3) < 0.25) T.px(cx - 6 + i, y, at(Vd, 1 + (i > 6 ? 1 : 0))); }
  // the mask: big face carved in a roundel, open mouth with a lead lip
  ringT(T, cx, 98, 0, 28, St, 3.6); ringT(T, cx, 98, 24, 28, St, 5); for (let y = 76; y < 124; y++) for (let x = cx - 24; x < cx + 24; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - 98); if (d < 24) T.px(x, y, at(St, 2.2 + (x > cx + 8 ? 0.8 : 0) + (d > 21 ? -0.6 : 0))); }
  for (const s of [-1, 1]) { for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) if (Math.hypot(i - 5.5, (j - 3.5) * 1.4) < 5.6) T.px(cx + s * 11 - 6 + i + (s > 0 ? 1 : 0), 88 + j, at(St, 4.4 - (j > 5 ? 1.6 : 0))); T.rect(cx + s * 11 - 2, 91, 4, 3, at(Dp, 0.4)); }
  lineT(T, cx - 14, 82, cx - 6, 79, 2, St, 1.8); lineT(T, cx + 6, 79, cx + 14, 82, 2, St, 2.6); for (let j = 0; j < 12; j++) for (let i = -2 + (j > 8 ? 1 : 0); i <= 2 - (j > 8 ? 1 : 0); i++) T.px(cx + i, 96 + j, at(St, 3.4 + (i > 0 ? 0.6 : -0.6)));
  for (let j = 0; j < 10; j++) for (let i = -9; i <= 9; i++) if (Math.abs(i) < 9 - j * 0.3 && j > 0) T.px(cx + i, 112 + j, at(Dp, j > 6 ? 0.8 : 0.4)); for (let x = cx - 9; x <= cx + 9; x++) { T.px(x, 111, at(Ir, 4.6)); T.px(x, 122, at(Ir, 2)); }
  thread(T, cx - 2, 123, F - 46, { w: 4, foam: 10, foot: true });
  // basin: a wide stone trough with a rolled lip, water standing level in it
  for (let y = F - 56; y < F - 8; y++) for (let x = 28; x < 222; x++) { const r = y - (F - 56); let t = r === 0 ? 5.6 : r < 4 ? 4.6 : r < 24 ? 3.4 + (x > 190 ? 0.8 : x < 60 ? -0.6 : 0) : 2.4 - (r - 24) * 0.04; T.px(x, y, at(St, t)); }
  waterR(T, 36, F - 54, 214, F - 44, { seed: 8 }); slab(T, 50, F - 8, 200, F + 1, 3.0);
  moss(T, 30, 56, 220, H, { th: 0.72, seed: 4 }); lime(T, 30, 60, 220, F - 10, { th: 0.84 }); tide(T, 28, 222, F - 12, F, { weed: false }); for (let k = 0; k < 5; k++) weep(T, 40 + k * 36, 130, F - 60);
  return fin(T); }

export const A = [
  { k: 'great_sluice', title: 'Great sluice gate on twin racks', paint: greatSluice },
  { k: 'waterwheel', title: 'Overshot waterwheel in its pit', paint: waterwheel },
  { k: 'pump_beam', title: 'Pump house rocking beam and barrel', paint: pumpBeam },
  { k: 'pier_springer', title: 'Stone pier with arch springers', paint: pierSpringer },
  { k: 'cistern_ladder', title: 'Cistern with ladder and overflow', paint: cisternLadder },
  { k: 'lock_gates', title: 'Pair of lock gates with balance beams', paint: lockGates },
  { k: 'weir_threefold', title: 'Weir with threefold falls', paint: weirThreefold },
  { k: 'fountain_head', title: 'Fountain-head wall with water-god mask', paint: fountainHead },
];
