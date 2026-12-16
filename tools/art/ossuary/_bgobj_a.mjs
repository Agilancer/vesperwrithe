// Ossuary Catacombs bgobj, part A. ROSTER of the group (13, monumental back-layer landmarks, graded a step darker than what he touches: brightest tenth under ~90;
// doorways 72 x 42 or more inside the jambs, frames only; flames only at a lamp's wick, flagged in `flames`):
//   osb_bone_altar_wall      ~300 x 320  the bone chapel's altar wall: courses of long bones and paired ends, a skull cornice and one band, pilasters, the altar under an arch of radial bones, a cross
//                                        of long bones, and the GREAT BONE CHANDELIER hung from the arch's crown, its cups lit
//   osb_bone_arms            ~200 x 270  the castle's ARMS laid in bone on a bone screen: the shield bordered in vertebrae, the BELL at its heart, a crest of skulls
//   osb_skull_pyramid        ~190 x 210  a stepped pyramid of skulls on a plinth of long bones, in a rock-cut apse its dressed reveal ragged against the room's rock
//   osb_arcosolium_chapel    ~290 x 300  a three-tier front of arcosolia cut in the tufa, lunettes frescoed, ledges between the tiers, the dressed face ragged at its edges
//   osb_lucernarium          ~190 x 360  a lucernarium shaft: its grated mouth in the vault, the moon's thin rays falling, a stair climbing the shaft wall in flights
//   osb_lion_sarcophagus     ~210 x 190  a monumental marble sarcophagus on lions' feet under a rock-cut arch, its lunette frescoed with doves
//   osb_bone_portal          ~180 x 200  a portal of bone and tufa (frame only): bone-end jambs, a skull frieze, an arch of radial long bones, a 46 x 80 opening
//   osb_collapsed_crossing   ~360 x 240  a collapsed crossing: a broken arch on its pier, a fallen column lying in drums, a rubble cone, a shoring frame
//   osb_pilgrim_shrine       ~220 x 210  the pilgrims' shrine: a niche with its altar ledge, a faded fresco of the dove, ex-voto plaques, a lit lamp, graffiti
//   osb_ossuary_shelves      ~320 x 220  the ossuary store's shelf wall: rock-cut shelves stacked with lidded limestone bone-boxes, one lid off
//   osb_bone_well            ~170 x 170  a well of bones: a waist-high kerb faced with bone and a skull band, a windlass at hand height with its rope, bones heaped by it
//   osb_fresco_apse          ~260 x 250  a fresco apse: vines and doves round a kantharos in the half-dome, faded and flaking, an altar ledge
//   osb_bone_bellcote        ~140 x 250  a bone bell-cote: piers of knuckle ends, a skull lintel, a flat gable under two raking bone rafters and a skull finial, the bronze BELL on its headstock
// Part A: the first five.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, hx, pn, TU, BN, BW, OS, PL, Dp, Wd, Ir, Mb, Bt, Fl } = K;

export const ITEMS = [
  { k: 'osb_bone_altar_wall', title: "The bone chapel's altar wall and its great chandelier", paint: () => mk(310, 330, (T, W, H) => { const yb = H - 2, x0 = 18, x1 = W - 18, top = 24, cx = W / 2, ys = 150, r = 52;
    K.boneCourses(T, x0, top, x1, yb - 16, { seed: 3, ref: yb - 16, soot: 0.2, bands: [27] }); K.boneStack(T, x0 - 4, yb - 16, x1 + 4, yb, { th: 5, bl: 18, v: -0.6, R: BW });
    K.skullBand(T, x0 - 4, x1 + 4, top - 10, { s: 'm', seed: 5, R: BW }); K.boneStack(T, x0 - 6, top - 15, x1 + 6, top - 10, { th: 5, bl: 14, v: 0.3, R: BW });
    for (const px of [x0 + 18, x1 - 18]) K.bonePier(T, px - 13, px + 13, top + 4, yb - 16, { seed: px, cap: top + 18, base: 4, courses: true, R: BW, v: -1 });
    K.cut(T, K.archHole(cx, ys, r, yb - 16), cx - r - 1, ys - r - 1, cx + r + 1, yb - 16, { R: BW, b: 4, fill: (x, y, e) => e === 'soffit' ? BW[0] : at(BW, e === 'reveal' ? 2 : 1) });
    K.boneCourses(T, cx - r + 6, ys - r + 6, cx + r - 6, yb - 16, { seed: 9, ref: yb - 16, v: -1.6, phase: 1, mask: K.archHole(cx, ys, r - 6, yb - 16) });
    K.longBone(T, cx, ys - 40, cx, ys + 30, { v: 0 }); K.longBone(T, cx - 16, ys - 22, cx + 16, ys - 22, { v: 0 });
    for (let y = yb - 52; y < yb - 16; y++) for (let x = cx - 34; x < cx + 34; x++) T.px(x, y, at(OS, 3 + (y === yb - 52 ? 1 : 0) + (x === cx + 33 ? 0.6 : 0) - (x === cx - 34 ? 1 : 0) - (y > yb - 20 ? 0.8 : 0)));
    K.boneStack(T, cx - 30, yb - 46, cx + 30, yb - 20, { th: 5, bl: 12, v: -0.3 }); for (let x = cx - 38; x < cx + 38; x++) { T.px(x, yb - 56, at(OS, 4.4)); for (let y = yb - 55; y < yb - 52; y++) T.px(x, y, at(OS, 3 - (y === yb - 53 ? 1 : 0))); }
    K.lamp(T, cx - 22, yb - 57, {}); K.lamp(T, cx + 22, yb - 57, {});
    K.boneArch(T, cx, ys, r, 13, { v: 0.8, R: BW }); K.chandelier(T, cx, ys - r - 12, ys + 52, 1.75, { lit: true }); }) },
  { k: 'osb_bone_arms', title: "The castle's arms laid in bone, the bell at its heart", paint: () => mk(210, 280, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = W - 14, cx = W / 2, top = 40;
    K.boneCourses(T, x0, top, x1, yb - 14, { seed: 21, ref: yb - 14, v: -0.4, phase: 1 }); K.boneStack(T, x0 - 4, yb - 14, x1 + 4, yb, { th: 5, bl: 16, v: -0.7, R: BW });
    K.cut(T, K.archHole(cx, 92, 54, 196), cx - 55, 37, cx + 55, 196, { R: BN, b: 4, fill: (x, y, e) => e === 'soffit' ? BN[0] : at(BN, e === 'reveal' ? 2 : e === 'sill' ? 4 : 1) });
    K.boneArch(T, cx, 92, 54, 12, { key: true, R: BW, v: 0.8 }); K.boneArms(T, cx, 82, 64, {}); K.boneStack(T, cx - 58, 196, cx + 58, 203, { th: 7, bl: 12, v: 0.4, R: BW }); K.skullBand(T, cx - 50, cx + 50, 204, { s: 'm', seed: 7, R: BW });
    for (const [xa, xb] of [[x0 + 2, cx - 66], [cx + 66, x1 - 2]]) { K.garland(T, xa, 70, xb, 70, 10, { pend: 7 }); K.garland(T, xa, 120, xb, 120, 8, { pend: 5 }); }
    K.skullBand(T, x0 - 3, x1 + 3, top - 10, { s: 'm', seed: 25, R: BW }); K.boneStack(T, x0 - 5, top - 15, x1 + 5, top - 10, { th: 5, bl: 14, v: 0.3, R: BW }); }) },
  { k: 'osb_skull_pyramid', title: 'A pyramid of skulls in a rock-cut apse', paint: () => mk(200, 220, (T, W, H) => { const yb = H - 2, cx = W / 2, ys = 96, r = 64;
    K.tufa(T, 4, 10, W - 4, yb, { b: 3, seed: 31, ref: yb, damp: 12 }); for (let x = 4; x < W - 4; x++) { T.px(x, 10, at(TU, 4)); }
    K.cut(T, K.archHole(cx, ys, r, yb - 6), cx - r - 1, ys - r - 1, cx + r + 1, yb - 6, { b: 3, fill: (x, y, e) => { const d = Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)); return e === 'soffit' || (y < ys && d > r - 7) ? at(TU, 1) : e === 'reveal' ? at(TU, 2) : e === 'sill' ? at(TU, 4) : at(TU, 1.6 + (K.pn(x, y, 16, 8, 3) > 0.6 ? 0.6 : 0)); } });
    K.boneStack(T, cx - 54, yb - 22, cx + 54, yb - 6, { th: 4, bl: 16, v: -0.3 });
    for (let rr = 0; rr < 9; rr++) { const n = 10 - rr, y = yb - 22 - (rr + 1) * 10, x0 = Math.round(cx - n * 5); for (let i = 0; i < n; i++) K.skull(T, x0 + i * 10, y, 'm', { v: -0.4 - (rr % 2) * 0.3 + (i === n - 1 ? 0.3 : 0) }); }
    const hole = K.archHole(cx, ys, r + 2, yb + 2); K.trim(T, (x, y) => hole(x, y) || (y >= yb - 8 && Math.abs(x + 0.5 - cx) <= r + 2), { w: 8, seed: 31 }); }, { outline: false }) },
  { k: 'osb_arcosolium_chapel', title: 'A three-tier front of arcosolia', paint: () => mk(300, 310, (T, W, H) => { const yb = H - 2, x0 = 6, x1 = W - 6;
    K.tufa(T, x0, 6, x1, yb, { b: 3, seed: 41, ref: yb, damp: 12 });
    const tiers = [[yb, 3, 78, 104], [yb - 112, 3, 66, 92], [yb - 214, 2, 64, 82]];
    const feats = [];
    for (const [ty, n, w, h] of tiers) { let lx0 = 1e9, lx1 = -1e9; for (let i = 0; i < n; i++) { const cx = Math.round(x0 + (x1 - x0) * (i + 0.5) / n), g = K.arcosolium(T, cx, ty - 2, w, h, { seed: ty + i, motif: (i + ty) % 2 ? 'doves' : 'vine' }); feats.push(K.archHole(cx, g.ys, w / 2 + 4, ty - 1)); lx0 = Math.min(lx0, cx - w / 2 - 6); lx1 = Math.max(lx1, cx + w / 2 + 6); }
      if (ty < yb) { for (let x = lx0; x < lx1; x++) { T.px(x, ty, at(TU, 5)); T.px(x, ty + 1, at(TU, 4)); T.px(x, ty + 2, at(TU, 2)); T.px(x, ty + 3, at(TU, 1)); } feats.push((x, y) => y >= ty - 2 && y < ty + 4 && x >= lx0 && x < lx1); } }
    feats.push((x, y) => y >= yb - 3); K.trim(T, (x, y) => feats.some((f) => f(x, y)), { w: 8, seed: 41 });
  }, { outline: false }) },
  { k: 'osb_lucernarium', title: 'A lucernarium shaft with its stair', paint: () => mk(196, 360, (T, W, H) => { const yb = H - 2, x0 = 4, x1 = W - 4;
    K.tufa(T, x0, 0, x1, yb, { b: 2.4, seed: 51, ref: yb, damp: 10 });
    for (const [a, b] of [[x0, x0 + 18], [x1 - 18, x1]]) { K.tufa(T, a, 0, b, yb, { b: 3.4, seed: 52 + a, ref: yb }); for (let y = 0; y < yb; y++) { T.px(b - 1, y, at(TU, a < W / 2 ? 4.4 : 2)); T.px(a, y, at(TU, a < W / 2 ? 2 : 4)); } }
    K.lucMouth(T, W / 2 + 8, 0, 22, 34); K.shaftStair(T, x0 + 18, x1 - 18, yb, 40, { fh: 56, b: 3 });
    K.shaft(T, W / 2 + 14, 22, yb, 24, { k: 1, slant: 0.2, motes: 9 }); const fx = Math.round(W / 2 + 14 - (yb - 22) * 0.2); for (let x = fx - 16; x < fx + 16; x++) { const c = T.get(x, yb - 1); if (c >>> 24 && Math.abs(x - fx) < 13) T.px(x, yb - 1, K.lit(c, 1)); }
    K.trim(T, (x, y) => (x >= x0 + 18 && x < x1 - 18) || (y < 24 && x >= W / 2 - 6 && x < W / 2 + 32), { w: 8, seed: 51, b: 3 }); }, { k: 0.55, outline: false }) },
];
