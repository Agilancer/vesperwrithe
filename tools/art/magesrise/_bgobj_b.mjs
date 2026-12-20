// Mages' Rise background objects, part B: the crystal shrine, the ward-pylon, the bell frame, the stair tower, the twin-tower gate (roster in _bgobj_a.mjs).
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, Dp, St, Pl, Mb, Ir, Gv, Ic, Gl, Bz, Go } = K;

// 5: a crystal outcrop with a shrine: a crag of the Rise's fractured crystalline rock, angular masses between two joint sets, the skyline breaking on its joints;
// violet prisms break out of its fractures in radiating groups and own the crown of it; a shrine niche is cut into its right flank (an ablaq arch on two
// colonnettes round a dark niche holding a capped ward-stone), three steps up to it standing outside the frame
export const crystalShrine = () => mk(310, 250, (T) => { const yb = 249, x0 = 6, x1 = 304;
  const prof = [[6, 30], [44, 70], [96, 118], [140, 150], [172, 112], [196, 104], [210, 128], [286, 124], [300, 60], [306, 30]];
  const top = (x) => { let h = 0; for (let i = 0; i + 1 < prof.length; i++) { const [xa, ha] = prof[i], [xb, hb] = prof[i + 1]; if (x >= xa && x <= xb) { h = ha + (hb - ha) * (x - xa) / (xb - xa); break; } } return yb - 10 - h; };
  const G = K.crag(T, x0, x1, top, yb, { seed: 7, b: 1.7 }); for (let y = 0; y < yb; y++) for (let x = 0; x < x0 + 4; x++) T.px(x, y, 0); for (let y = 0; y < yb; y++) for (let x = x1 - 2; x < 310; x++) T.px(x, y, 0);
  // the crown and the fractures: prisms breaking out where the rock is split
  K.outbreak(T, [[126, G.top(126) + 10, 104, 0.1, 6, 3], [70, G.top(70) + 10, 74, -0.3, 5, 5], [178, G.top(178) + 8, 68, 0.35, 5, 8], [30, G.top(30) + 10, 46, -0.45, 3, 9],
    [206, G.top(206) + 8, 40, 0.2, 3, 10], [292, G.top(292) + 8, 46, 0.4, 3, 13], [100, yb - 70, 40, -0.5, 3, 11], [160, yb - 48, 34, 0.45, 3, 12]], { b: 1.05 });
  const sx = 240, sw = 40, sy = yb - 12;
  K.shrineNiche(T, sx, sy, sw);
  for (let k = 0; k < 3; k++) { const y = yb - 12 + k * 4, w = sw + 36 + k * 12; for (let yy = y; yy < y + 4; yy++) for (let x = Math.round(sx - w / 2); x < sx + w / 2; x++) T.px(x, yy, at(Mb, 2.4 + (yy === y ? 1.2 : 0) + (x >= sx + w / 2 - 2 ? 0.5 : 0))); }
  K.streaks(T, sx - sw / 2 - 12, sx + sw / 2 + 12, sy - 96, 12, { seed: 9 }); });

// 6: a ward-pylon: a stepped plinth, a die cut with a nail constellation and a rune panel, the tapering shaft of ward-stone in brass bands with its rune column,
// a pyramidion, a crystal capstone set in a brass collar
export const wardPylon = () => mk(100, 300, (T) => { const cx = 50, yb = 299;
  let y = yb; for (const [w, h] of [[72, 8], [58, 8], [46, 8]]) { for (let yy = y - h; yy < y; yy++) for (let x = cx - w / 2; x < cx + w / 2; x++) T.px(x, yy, at(Mb, 2.3 + (yy === y - h ? 1.3 : yy === y - 1 ? -0.6 : 0) + (x >= cx + w / 2 - 2 ? 0.5 : x < cx - w / 2 + 1 ? -0.6 : 0))); y -= h; }
  const dh = 32, dw = 36; for (let yy = y - dh; yy < y; yy++) for (let x = cx - dw / 2; x < cx + dw / 2; x++) T.px(x, yy, at(Pl, 2.3 + (yy < y - dh + 3 ? 1 : 0) + (x >= cx + dw / 2 - 2 ? 0.7 : x < cx - dw / 2 + 2 ? -0.7 : 0)));
  for (let x = cx - dw / 2 + 4; x < cx + dw / 2 - 4; x++) { T.px(x, y - dh + 5, Pl[1]); T.px(x, y - 5, Pl[3]); } K.nails(T, cx - 13, y - dh + 8, cx + 13, y - 8, { n: 5, seed: 4 });
  y -= dh; for (let x = cx - dw / 2 - 2; x < cx + dw / 2 + 2; x++) for (let j = 0; j < 4; j++) T.px(x, y - 4 + j, at(Mb, 2.6 + (j === 0 ? 1.2 : j === 3 ? -1 : 0))); y -= 4;
  const sh = 196, w0 = 24, w1 = 15; for (let yy = y - sh; yy < y; yy++) { const q = (y - yy) / sh, hw = (w0 + (w1 - w0) * q) / 2; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); const d = y - yy, jn = d % 33 === 0 && d > 0; T.px(x, yy, jn ? at(Pl, 1) : at(Pl, 2.5 + (u > 0.78 ? 0.8 : u < 0.2 ? -0.8 : 0) + (d % 33 === 1 ? 0.6 : 0))); } }
  for (const by of [y - 40, y - 110, y - 176]) { const q = (y - by) / sh, hw = (w0 + (w1 - w0) * q) / 2 + 1; for (let yy = by; yy < by + 4; yy++) for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, yy, at(Bz, 3 + (yy === by ? 1.4 : yy === by + 3 ? -1.3 : 0) + (x > cx + hw - 3 ? 0.6 : x < cx - hw + 2 ? -0.9 : 0))); }
  K.runeCol(T, cx - 2, y - 104, y - 46, { gap: 4, seed: 2 }); K.runeCol(T, cx - 1, y - 170, y - 116, { small: true, gap: 3, seed: 5 });
  const py = y - sh; for (let j = 0; j < 14; j++) { const hw = (w1 / 2) * (1 - j / 14); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, py - 1 - j, at(Pl, x >= cx ? 3.3 : 1.9)); }
  for (let x = cx - 5; x < cx + 5; x++) for (let j = 0; j < 3; j++) T.px(x, py - 12 + j, at(Bz, 3.2 + (j === 0 ? 1 : 0) + (x > cx + 2 ? 0.6 : 0)));
  K.prism(T, cx, py - 12, 20, 0, 7, { R: Gv, b: 1.4, inner: true }); });

// 7: a great ward-bell frame: four oak posts on stone pads, two beams of graded bronze bells, ropes to cleats, a slate eave band over the head
export const bellFrame = () => mk(330, 230, (T) => { const yb = 229, x0 = 22, x1 = 308;
  for (let x = x0 - 18; x < x1 + 18; x++) for (let y = yb - 8; y < yb; y++) T.px(x, y, at(Mb, 2.2 + (y === yb - 8 ? 1.3 : 0) + (x >= x1 + 16 ? 0.5 : 0)));
  const rows = K.bellFrame(T, x0, x1, yb - 8, 196, { posts: [x0, x0 + 95, x0 + 191, x1], rows: [yb - 8 - 186, yb - 8 - 100], seed: 3,
    bb: 2.3, bells: [[x0 + 44, 30, 0], [x0 + 143, 36, 0], [x0 + 240, 26, 0], [x0 + 26, 16, 1], [x0 + 66, 13, 1], [x0 + 120, 18, 1], [x0 + 166, 14, 1], [x0 + 220, 16, 1], [x0 + 262, 12, 1]] });
  for (let x = x0 - 16; x < x1 + 17; x++) for (let j = 0; j < 8; j++) T.px(x, rows[0] - 8 + j, at(K.Ir, 2 + (j === 0 ? 1.5 : j === 7 ? -1.4 : 0) + (K.pmod(x, 11) === 0 && j > 0 && j < 7 ? -0.8 : 0))); });

// 8: a stair tower: a narrower drum whose slit lights climb round it with the stair inside (each slit narrowed by the curve where it stands), its door at the
// foot, a wall stub of ablaq bonded into its left side, a lozenge-slated cone
export const stairTower = () => mk(170, 340, (T) => { const cx = 104, yb = 339, w = 70, r = w / 2;
  K.ablaq(T, 4, yb - 150, cx - r + 4, yb, { ref: yb, seed: 41 }); for (let x = 1; x < cx - r + 4; x++) for (let j = 0; j < 7; j++) T.px(x, yb - 157 + j, at(Mb, 2.6 + (j === 0 ? 1.3 : j === 6 ? -1.2 : 0)));
  for (let y = yb - 150; y < yb; y++) { const k = Math.floor((yb - y) / 9), qw = k & 1 ? 5 : 9; for (let x = 4; x < 4 + qw; x++) T.px(x, y, (yb - y) % 9 === 0 ? Mb[0] : at(Mb, 2.5 + (x === 3 + qw ? 0.5 : 0) + ((yb - y) % 9 === 8 ? 0.8 : 0))); }
  K.damp(T, 4, cx - r + 4, yb, 9, { seed: 2 }); K.streaks(T, 4, cx - r + 4, yb - 150, 14, { seed: 6 });
  const W = K.wardTower(T, cx, yb, { w, h: 246, cap: 74, storeys: [96, 88], wins: [], door: true, doorHead: 'joggle', seed: 8, ring: 7, ringW: 9, ringH: 12 });   // a joggled flat arch over its door
  for (let i = 0; i < 8; i++) { const th = -1.3 + i * 0.55, c = Math.cos(th), sy = W.levels[0] - 14 - i * 15; if (sy < W.gy + 14 || c < 0.3) continue; if (W.levels.some((l) => sy + 22 > l - 10 && sy - 3 < l)) continue;
    K.slit(T, cx + Math.sin(th) * (r - 5), sy, Math.max(3, Math.round(6 * c)), 15); } });

// 9: a twin-tower gate: two ablaq drums with slate cones flank an ablaq gate block; the arch through it, a gallery over it behind a jali parapet
export const twinGate = () => mk(330, 350, (T) => { const cx = 165, yb = 349, tw = 74, d = 104, bh = 176;
  K.ablaq(T, cx - d, yb - bh, cx + d, yb, { ref: yb, seed: 51 });
  const A = K.voussoirs(T, cx, yb - 94, 62, { t: 10, n: 17, hs: 9, inset: 3, r: 62 * 0.88, keyRune: 6 }); K.recess(T, A, yb);
  const gy = yb - bh; for (let x = cx - d; x < cx + d; x++) for (let y = gy; y < gy + 16; y++) T.px(x, y, Dp[1]); K.lattice(T, cx - d, gy + 2, cx + d, gy + 15, null, { p: 12, ox: cx + 6, oy: gy + 1, b: 2.8 });
  for (let x = cx - d; x < cx + d; x++) { T.px(x, gy, Mb[4]); T.px(x, gy + 1, Mb[2]); T.px(x, gy + 15, Mb[1]); } K.stringCourse(T, cx - d, cx + d, gy + 16, { h: 8, runes: false, R: Mb, b: 2.7 });
  K.streaks(T, cx - d, cx + d, gy + 23, 16, { seed: 3, dens: 0.35 });
  for (const s of [-1, 1]) K.wardTower(T, cx + s * d, yb, { w: tw, h: 232, cap: 82, storeys: [96, 88], wins: [[1, 0, s > 0]], door: false, seed: 60 + s, ring: 8, ringW: 10, ringH: 13 });
  K.damp(T, cx - d - tw / 2, cx + d + tw / 2, yb, 10, { seed: 5 }); });

export const ITEMS = [
  { k: 'mrb_crystal_shrine', title: 'A crystal outcrop of the Rise with a shrine niche cut into it, a capped ward-stone inside, steps up to it', paint: crystalShrine },
  { k: 'mrb_ward_pylon', title: 'A ward-pylon: a brass-banded obelisk of ward-stone on a stepped plinth, a rune column, a crystal capstone', paint: wardPylon },
  { k: 'mrb_bell_frame', title: 'A great ward-bell frame: oak posts on stone pads, two beams of graded bronze ward-bells, ropes, a slate eave', paint: bellFrame },
  { k: 'mrb_stair_tower', title: 'A stair tower: slit lights climbing round its drum with the stair, a door at its foot, a wall stub at its side', paint: stairTower },
  { k: 'mrb_twin_gate', title: 'A twin-tower gate of ablaq: two slate-coned drums either side of the arch, a jali-railed gallery over it', paint: twinGate },
];
