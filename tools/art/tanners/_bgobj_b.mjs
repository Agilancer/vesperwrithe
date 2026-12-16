// Tanners' Steps bgobj, part B (roster in _bgobj_a.mjs): the Watch house, the lime kiln, the hide yard.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, St, Ls, Dp, Wd, Ir, Bk, Cp, Lm, Fc, Bn, rubble, quoins, coping, weep, DYE, watchHouse, tar, post, beam, brace, eave, gable, heap, pitKerb, hideFrame, flight, steam, studs, rim } = K;

// the Lantern Watch house: two storeys of tarred upright planking between oxblood corner boards, the oxblood rail with its studs, windows in oxblood frames (one
// lit), the oak door with the great lantern on its crook over it (its foot 92 up), the lantern tower riding the ridge with its lamp room lit
const watchHouseP = () => mk(300, 340, (T, W, H) => { const yb = H - 1;
  watchHouse(T, { x0: 46, w: 204, yb, g: 92, u: 84, door: 54, wins: [[156, true, 0], [54, false, 1], [156, false, 1]], tower: [128, 50, 96], trise: 16, roof: 'eave', seed: 4 });
  rim(T, 0, 0, W, H); });

// a small lime kiln: a battered rubble pot with quoined arrises, the draw arch at its foot dull red with heat (no flame), a timber charging stage with its rail
// on top, breathing steam; a steep flight up the right side to the stage; burnt lime heaped by the draw arch
const limeKiln = () => mk(300, 260, (T, W, H) => { const yb = H - 1, x0 = 36, x1 = 196, hk = 118, bat = 16, top = yb - hk;
  rubble(T, x0, top, x1, yb, { ref: yb, seed: 21, base: 2.1 });
  const edge = (y) => Math.round(bat * (1 - (yb - y) / hk) * -1 + bat); // inset grows with height
  for (let y = top; y <= yb; y++) { const ins = Math.round(bat * (yb - y) / hk); for (let x = x0; x < x0 + ins; x++) T.px(x, y, 0); for (let x = x1 - ins; x < x1; x++) T.px(x, y, 0);
    const a = x0 + ins, b = x1 - ins - 1, q = ((yb - y) >> 3) & 1; T.px(a, y, at(Ls, q ? 3.4 : 2.6)); T.px(a + 1, y, at(Ls, q ? 3 : 2.4)); if (q) T.px(a + 2, y, Ls[3]); T.px(b, y, at(Ls, q ? 4.4 : 3.6)); T.px(b - 1, y, at(Ls, q ? 3.8 : 3)); if (q) T.px(b - 2, y, Ls[4]); }
  void edge; coping(T, x0 + bat - 2, x1 - bat + 2, top - 4, 5, { base: 3 });
  // the draw arch and its eye, dull with heat
  const cx = (x0 + x1) >> 1, aw = 40, ah = 46, sp = yb - ah + aw / 2;
  for (let y = yb - ah - 8; y < yb; y++) for (let x = cx - aw / 2 - 8; x < cx + aw / 2 + 8; x++) { const dx = x + 0.5 - cx, dy = sp - y, r = Math.hypot(dx, dy), inA = dy > 0 ? r <= aw / 2 : Math.abs(dx) <= aw / 2, ring = dy > 0 ? r <= aw / 2 + 7 : false;
    if (inA) { const q = (y - (yb - ah)) / ah; T.px(x, y, at(Dp, 0.1 + q * 0.5)); } else if (ring) { const ang = Math.atan2(dx, dy), k = Math.round(ang * (aw / 2 + 3) / 6), seam = Math.abs(ang * (aw / 2 + 3) / 6 - k) < 0.14 || r > aw / 2 + 6; T.px(x, y, seam ? Ls[1] : at(Ls, 3 + (k & 1 ? 0.5 : -0.2) + (dx > 6 ? 0.6 : 0))); } }
  // the eye: the burning charge seen low in the throat, a dull bed of heat under the dark (no flame), burnt lime raked out on the hearth
  for (let y = yb - 20; y < yb - 4; y++) for (let x = cx - 14; x < cx + 14; x++) { const q = (y - (yb - 20)) / 16, n = hash(x >> 1, y >> 1, 3); if (Math.abs(x + 0.5 - cx) > 14 - q * 2) continue; T.px(x, y, q < 0.35 ? (n > 0.6 ? Cp[0] : Dp[1]) : q < 0.7 ? (n > 0.45 ? Cp[1] : Cp[0]) : n > 0.5 ? Cp[1] : at(Cp, 0.6)); }
  heap(T, cx + 2, yb, 40, 6, { R: Lm, b: 0.9, seed: 4 });
  // the charging stage: deck on joists over the pot, posts and a rail
  const s0 = x0 + bat - 8, s1 = x1 - bat + 12, sy = top - 8; beam(T, s0, sy - 4, s1, sy + 1, { b: 1.8 }); for (let x = s0 + 4; x < s1; x += 11) T.rect(x, sy + 1, 3, 3, at(Wd, 1.2));
  for (const px of [s0, s0 + 44, s1 - 4]) post(T, px, sy - 38, px + 4, sy - 4, { b: 1.6, seed: px }); beam(T, s0 - 2, sy - 40, s1 + 2, sy - 37, { b: 2 }); beam(T, s0, sy - 22, s1, sy - 20, { b: 1.6 });
  steam(T, cx - 22, sy - 44, 60, { seed: 9, drift: -0.35, r0: 4, r1: 13, base: 3, R: St });
  // the flight up to the stage on the right, steep (rise 16), its rail at 36
  flight(T, x1 + 86, yb, x1 - 6, sy - 4, { rise: 16, rh: 36, every: 2, seed: 8 });
  heap(T, 20, yb, 34, 14, { R: Lm, b: 1.1, seed: 7 }); heap(T, 4, yb, 18, 8, { R: Lm, b: 0.9, seed: 2 });
  rim(T, 0, 0, W, H); });

// the fleshing beam: a sloped half-round beam on two splayed legs, a scraped hide hung over its high end (a single tail)
const fleshBeam = (T, x, yb) => { T.seg(x, yb - 24, x + 66, yb - 42, (j) => at(Wd, j === 0 ? 3 : j < 3 ? 2.2 : 1.4), 6); for (const [lx, h] of [[x + 6, 26], [x + 54, 40]]) { T.seg(lx, yb - h + 4, lx - 4, yb, (j) => at(Wd, j ? 1.4 : 2.2), 3); T.seg(lx + 2, yb - h + 4, lx + 7, yb, (j) => at(Wd, j ? 1.6 : 2.4), 3); }
  K.hideHung(T, x + 44, yb - 44, 18, 22, { seed: 31, R: Fc, b: 2.2 }); };
// the hide yard: a grey gritstone yard wall with its slate coping and a weep, three tall stretching frames (96..108) with hides laced in by thongs, a pit kerb, the fleshing beam
const hideYard = () => mk(400, 160, (T, W, H) => { const yb = H - 1;
  rubble(T, 4, yb - 74, 396, yb, { ref: yb, seed: 33, base: 2.9, R: St, R2: Ls, cool: 0.16 }); coping(T, 2, 398, yb - 78, 4, { base: 2.4, R: St }); quoins(T, 4, yb - 74, yb, 1, { R: St, base: 3.4 }); quoins(T, 395, yb - 74, yb, -1, { R: St, base: 3.4 });
  weep(T, 196, yb - 46, 30, DYE.murrey, { seed: 5 }); weep(T, 358, yb - 40, 26, DYE.weld, { seed: 9 });
  hideFrame(T, 14, 104, yb - 104, yb, { seed: 3, b: 1.1 }); hideFrame(T, 120, 222, yb - 110, yb, { seed: 7, b: 1.8, R: K.Lt });
  hideFrame(T, 236, 318, yb - 96, yb, { seed: 11, b: 1.2 });
  pitKerb(T, 330, 398, yb, 14); fleshBeam(T, 326, yb - 14);
  rim(T, 0, 0, W, H); }, { cap: 96 });

export const ITEMS = [
  { k: 'tnb_watch_house', title: "The Lantern Watch house: tarred upright planking, oxblood frames, a lantern tower on the ridge, the great lantern on its crook over the door", paint: watchHouseP },
  { k: 'tnb_lime_kiln', title: 'A small lime kiln: a battered rubble pot, its draw arch dull with heat, a railed charging stage, a steep flight up to it, lime heaps', paint: limeKiln },
  { k: 'tnb_hide_yard', title: 'The hide yard: three tall stretching frames with hides laced in, before a rubble yard wall; a pit kerb and the fleshing beam', paint: hideYard },
];
