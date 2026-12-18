// Ossuary Catacombs bgobj, part A. ROSTER of the group (13, monumental back-layer landmarks, graded a step darker than what he touches: brightest tenth under ~90;
// doorways 72 x 42 or more inside the jambs, frames only; flames only at a lamp's wick, flagged in `flames`):
//   osb_bone_altar_wall      ~300 x 320  the bone chapel's altar wall: courses of long bones and paired ends, a skull cornice and one band, pilasters, the altar under an arch of radial bones, a cross
//                                        of long bones, and the GREAT BONE CHANDELIER hung from the arch's crown, its cups lit
//   osb_bone_arms            ~200 x 270  the castle's ARMS laid in bone on a bone screen: the shield bordered in vertebrae, the BELL at its heart, a crest of skulls
//   osb_skull_pyramid        ~190 a pile of skulls between courses of bone ends (slumped, turned, jawless, three values, a few fallen) in a rock-cut apse
//   osb_arcosolium_chapel    ~290 x 300  a three-tier front of arcosolia cut in the tufa, lunettes frescoed, ledges between the tiers, the dressed face ragged at its edges
//   osb_lucernarium          ~190 a lucernarium shaft cut by pick (wandering walls): its grated mouth, the moon falling, a rock-cut stair of real treads in flights
//   osb_lion_sarcophagus     ~210 a warm grey peperino sarcophagus on lions' feet under a rock-cut arch, Daniel among the lions in its lunette
//   osb_bone_portal          ~180 x 200  a portal of bone and tufa (frame only): bone-end jambs, a skull frieze, an arch of radial long bones, a 46 x 80 opening
//   osb_collapsed_crossing   ~360 a collapsed crossing: a broken arch on its pier held by a needle beam and raking shore, a heap of cut blocks, a fallen column
//   osb_pilgrim_shrine       ~220 the pilgrims' shrine: a niche with its altar ledge (lamps cold), a faded dove, ex-votos, a lit lamp in a niche overhead, graffiti
//   osb_ossuary_shelves      ~320 x 220  the ossuary store's shelf wall: rock-cut shelves stacked with lidded limestone bone-boxes, one lid off
//   osb_bone_well            ~170 x 170  a well of bones: a waist-high kerb faced with bone and a skull band, a windlass at hand height with its rope, bones heaped by it
//   osb_fresco_apse          ~260 a fresco apse: the Good Shepherd and his flock, peacocks turned to a chi-rho wreath, faded and flaking; an altar ledge, lamps cold
//   osb_bone_bellcote        ~140 x 250  a bone bell-cote: piers of knuckle ends, a skull lintel, a flat gable under two raking bone rafters and a skull finial, the bronze BELL on its headstock
// Part A: the first five.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, hx, pn, TU, BN, BW, OS, PL, Dp, Wd, Ir, Mb, Bt, Fl } = K;

// the HEAP: skulls in rows between courses of bone ends (a course every two or three rows), stacked to a slumped BELL: a flared foot, bowed
// flanks, the left shoulder sunk lower than the right, and a broad top of several skulls (never one at the apex). Every row sags toward
// the low shoulder. Three drawings (frontal, turned, jawless) and small ones among them, in three values, the right flank a step lighter
// (the light); a few gone from the rows. Bottom of the heap at y yb.
function skullHeap(T, cx, yb, sd) {
  const bell = (t) => (t >= 1 ? 0 : (1 - t ** 3) ** 0.7 + 0.12 * (1 - t) ** 6), hwL = (h) => 56 * bell(h / 86), hwR = (h) => 46 * bell(h / 120);
  const sag = (x) => Math.round(Math.max(0, cx - x) * 0.09), light = (x) => (x > cx + 14 ? 0.4 : x < cx - 20 ? -0.4 : 0);
  const pack = (x0, y0, w, h) => { for (let j = 0; j < h; j++) for (let i = -1; i <= w; i++) T.px(x0 + i, y0 + j, j === h - 1 ? BN[0] : BN[1]); };   // the dark packing behind a unit
  let y = yb, r = 0;
  for (const course of 'SSESSSESSESSESSE') { const ch = course === 'S' ? 9 : 6, mid = yb - y + ch / 2, xl = Math.round(cx - hwL(mid)), xr = Math.round(cx + hwR(mid));
    if (xr - xl < 40) break;                                                                         // a broad top, never one skull at the apex
    if (course === 'E') { let x = xl + 1 + Math.floor(hash(r, 8, sd) * 2), i = 0;
      while (true) { const w = 5 + Math.floor(hash(i, r, sd) * 3), h = 5 - (hash(i, r, sd + 1) < 0.2 ? 1 : 0); if (x + w > xr) break; const yy = y - 6 + sag(x);
        pack(x, yy, w, 6); K.boneEnd(T, x, yy + 5 - h, w, h, { seed: sd + i * 5 + r, kind: hash(i, r, sd + 2) > 0.4 ? 'cond' : 'knob', v: -0.2 + hash(i, r, sd + 3) * 0.5 + light(x) });
        x += w + 1; i++; } }
    else { let x = xl + Math.floor(hash(r, 9, sd) * 3), i = 0;
      while (true) { const q = hash(i, r, sd + 5), k = q < 0.42 ? 'm' : q < 0.74 ? 'mt' : q < 0.88 ? 's' : 'st', w = K.skullW(k), small = k[0] === 's'; if (x + w > xr) break;
        const jawless = hash(i, r, sd + 6) < 0.34, gone = r > 1 && hash(i, r, sd + 7) < 0.07, v = [-0.9, -0.4, 0.2][Math.floor(hash(i, r, sd + 8) * 3)] + light(x), yy = y - ch + sag(x);
        pack(x, yy, w - (k === 'mt' || k === 'st' ? 1 : 0), ch);
        if (!gone) K.skull(T, x, yy + (small ? 3 : 0) + (hash(i, r, sd + 9) > 0.7 ? 1 : 0), k, { v, rows: jawless ? (small ? 4 : 7) : 99 });
        x += w - (k === 'mt' || k === 'st' ? 1 : 0) + (hash(i, r, sd + 10) < 0.3 ? 1 : 0); i++; } }
    y -= ch; r++; }
}
export const ITEMS = [
  { k: 'osb_bone_altar_wall', title: "The bone chapel's altar wall and its great chandelier", paint: () => mk(310, 330, (T, W, H) => { const yb = H - 2, x0 = 18, x1 = W - 18, top = 24, cx = W / 2, ys = 150, r = 52;
    K.tufa(T, 0, 0, W, H, { b: 3, seed: 4, ref: yb, damp: 10 });
    K.boneCourses(T, x0, top, x1, yb - 16, { seed: 3, ref: yb - 16, soot: 0.2, bands: [27] }); K.boneStack(T, x0 - 4, yb - 16, x1 + 4, yb, { th: 5, bl: 18, v: -0.6, R: BW });
    K.skullBand(T, x0 - 4, x1 + 4, top - 10, { s: 'm', seed: 5, R: BW }); K.boneStack(T, x0 - 6, top - 15, x1 + 6, top - 10, { th: 5, bl: 14, v: 0.3, R: BW });
    for (const px of [x0 + 18, x1 - 18]) K.bonePier(T, px - 13, px + 13, top + 4, yb - 16, { seed: px, cap: top + 18, base: 4, courses: true, R: BW, v: -1 });
    K.cut(T, K.archHole(cx, ys, r, yb - 16), cx - r - 1, ys - r - 1, cx + r + 1, yb - 16, { R: BW, b: 4, fill: (x, y, e) => e === 'soffit' ? BW[0] : at(BW, e === 'reveal' ? 2 : 1) });
    K.boneCourses(T, cx - r + 6, ys - r + 6, cx + r - 6, yb - 16, { seed: 9, ref: yb - 16, v: -1.6, phase: 1, mask: K.archHole(cx, ys, r - 6, yb - 16) });
    K.longBone(T, cx, ys - 40, cx, ys + 30, { v: 0 }); K.longBone(T, cx - 16, ys - 22, cx + 16, ys - 22, { v: 0 });
    for (let y = yb - 52; y < yb - 16; y++) for (let x = cx - 34; x < cx + 34; x++) T.px(x, y, at(OS, 3 + (y === yb - 52 ? 1 : 0) + (x === cx + 33 ? 0.6 : 0) - (x === cx - 34 ? 1 : 0) - (y > yb - 20 ? 0.8 : 0)));
    K.boneStack(T, cx - 30, yb - 46, cx + 30, yb - 20, { th: 5, bl: 12, v: -0.3 }); for (let x = cx - 38; x < cx + 38; x++) { T.px(x, yb - 56, at(OS, 4.4)); for (let y = yb - 55; y < yb - 52; y++) T.px(x, y, at(OS, 3 - (y === yb - 53 ? 1 : 0))); }
    K.lamp(T, cx - 22, yb - 57, {}); K.lamp(T, cx + 22, yb - 57, {});
    K.boneArch(T, cx, ys, r, 13, { v: 0.8, R: BW }); K.chandelier(T, cx, ys - r - 12, ys + 52, 1.75, { lit: true });
    // the bone wall cut into the chapel's rock: every course stops at its own place against a pick-dressed reveal, the top bitten into; never a ruled edge
    K.trim(T, K.courseEdge(x0 - 6, top - 16, x1 + 6, yb - 1, { ref: yb - 16, seed: 3, amp: 9 }), { w: 8, seed: 3, floor: 2 }); }, { outline: false }) },
  { k: 'osb_bone_arms', title: "The castle's arms laid in bone, the bell at its heart", paint: () => mk(210, 280, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = W - 14, cx = W / 2, top = 40;
    K.tufa(T, 0, 0, W, H, { b: 3, seed: 22, ref: yb, damp: 10 });
    K.boneCourses(T, x0, top, x1, yb - 14, { seed: 21, ref: yb - 14, v: -0.4, phase: 1 }); K.boneStack(T, x0 - 4, yb - 14, x1 + 4, yb, { th: 5, bl: 16, v: -0.7, R: BW });
    K.cut(T, K.archHole(cx, 92, 54, 196), cx - 55, 37, cx + 55, 196, { R: BN, b: 4, fill: (x, y, e) => e === 'soffit' ? BN[0] : at(BN, e === 'reveal' ? 2 : e === 'sill' ? 4 : 1) });
    K.boneArch(T, cx, 92, 54, 12, { key: true, R: BW, v: 0.8 }); K.boneArms(T, cx, 82, 64, {}); K.boneStack(T, cx - 58, 196, cx + 58, 203, { th: 7, bl: 12, v: 0.4, R: BW }); K.skullBand(T, cx - 50, cx + 50, 204, { s: 'm', seed: 7, R: BW });
    for (const [xa, xb] of [[x0 + 2, cx - 66], [cx + 66, x1 - 2]]) { K.garland(T, xa, 70, xb, 70, 10, { pend: 7 }); K.garland(T, xa, 120, xb, 120, 8, { pend: 5 }); }
    K.skullBand(T, x0 - 3, x1 + 3, top - 10, { s: 'm', seed: 25, R: BW }); K.boneStack(T, x0 - 5, top - 15, x1 + 5, top - 10, { th: 5, bl: 14, v: 0.3, R: BW });
    K.trim(T, K.courseEdge(x0 - 5, top - 16, x1 + 5, yb - 1, { ref: yb - 14, seed: 21, amp: 8 }), { w: 8, seed: 21, floor: 2 }); }, { outline: false }) },
  { k: 'osb_skull_pyramid', title: 'A pile of skulls and bone ends in a rock-cut apse', paint: () => mk(200, 220, (T, W, H) => { const yb = H - 2, cx = W / 2, ys = 96, r = 64;
    K.tufa(T, 4, 10, W - 4, yb, { b: 3, seed: 31, ref: yb, damp: 12 }); for (let x = 4; x < W - 4; x++) { T.px(x, 10, at(TU, 4)); }
    K.cut(T, K.archHole(cx, ys, r, yb - 6), cx - r - 1, ys - r - 1, cx + r + 1, yb - 6, { b: 3, fill: (x, y, e) => { const d = Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)); return e === 'soffit' || (y < ys && d > r - 7) ? at(TU, 1) : e === 'reveal' ? at(TU, 2) : e === 'sill' ? at(TU, 4) : at(TU, 1.6 + (K.pn(x, y, 16, 8, 3) > 0.6 ? 0.6 : 0)); } });
    K.boneStack(T, cx - 58, yb - 22, cx + 58, yb - 6, { th: 4, bl: 16, v: -0.3 });
    skullHeap(T, cx, yb - 22, 33); for (const [x, k, v, rows] of [[cx - 62, 'mt', -0.9, 7], [cx + 54, 'st', -0.5, 4], [cx - 47, 's', -1, 4]]) K.skull(T, x, yb - 6 - rows, k, { v, rows });
    const hole = K.archHole(cx, ys, r + 2, yb + 2); K.trim(T, (x, y) => hole(x, y) || (y >= yb - 8 && Math.abs(x + 0.5 - cx) <= r + 2), { w: 8, seed: 31 }); }, { outline: false }) },
  { k: 'osb_arcosolium_chapel', title: 'A three-tier front of arcosolia', paint: () => mk(300, 310, (T, W, H) => { const yb = H - 2, x0 = 6, x1 = W - 6;
    K.tufa(T, 0, 0, W, yb, { b: 3, seed: 41, ref: yb, damp: 12 });
    const tiers = [[yb, 3, 78, 104], [yb - 112, 3, 66, 92], [yb - 214, 2, 64, 82]];
    const feats = []; let cell = 0;
    // EIGHT CELLS, no two alike: each its own lunette, chest front and arch profile
    const CELLS = [['round', 'daniel', 'strigil'], ['segment', 'shepherd', 'tabula'], ['round', 'smashed', 'painted'], ['segment', 'orant', 'painted'], ['round', 'doves', 'strigil'], ['segment', 'lost', 'tabula'], ['round', 'peacocks', 'tabula'], ['segment', 'lost', 'strigil']];
    for (const [ty, n, w, h] of tiers) { let lx0 = 1e9, lx1 = -1e9; for (let i = 0; i < n; i++) { const cx = Math.round(x0 + (x1 - x0) * (i + 0.5) / n), [arch, lun, front] = CELLS[cell++], g = K.arcosolium(T, cx, ty - 2, w, h, { seed: ty + i * 7, arch, lun, front }); feats.push(K.archHole(cx, g.ys, w / 2 + 4, ty - 1)); lx0 = Math.min(lx0, cx - w / 2 - 6); lx1 = Math.max(lx1, cx + w / 2 + 6); }
      if (ty < yb) { for (let x = lx0; x < lx1; x++) { T.px(x, ty, at(TU, 5)); T.px(x, ty + 1, at(TU, 4)); T.px(x, ty + 2, at(TU, 2)); T.px(x, ty + 3, at(TU, 1)); } feats.push((x, y) => y >= ty - 2 && y < ty + 4 && x >= lx0 && x < lx1); } }
    feats.push((x, y) => y >= yb - 3); K.trim(T, (x, y) => feats.some((f) => f(x, y)), { w: 8, seed: 41 });
  }, { outline: false }) },
  { k: 'osb_lucernarium', title: 'A lucernarium shaft with its stair', paint: () => mk(196, 356, (T, W, H) => { const yb = H - 2, x0 = 4, x1 = W - 4;
    // the shaft: its walls cut back by pick in 8 px lifts, each lift's face a few px in or out of the last and the whole wandering; a dressed lip, then the room's rock
    const xl = (y) => x0 + 14 + Math.round(hash(y >> 3, 1, 51) * 6 + 7 * pn(0, y, 1, 72, 52)), xr = (y) => x1 - 14 - Math.round(hash(y >> 3, 2, 51) * 6 + 7 * pn(0, y, 1, 80, 53));
    K.tufa(T, 0, 0, W, H, { b: 2.4, seed: 51, ref: yb, damp: 10 });
    for (let y = 0; y < yb; y++) for (let x = xl(y); x < xr(y); x++) if (x - xl(y) < 3 || xr(y) - x <= 2) { const c = T.get(x, y); T.px(x, y, K.lit(c, x - xl(y) < 3 ? -1 : 1)); }
    K.lucMouth(T, W / 2 + 8, 0, 22, 34); K.rockStair(T, x0 + 24, x1 - 24, yb, 44, { fh: 56, b: 3 });
    K.shaft(T, W / 2 + 14, 22, yb, 24, { k: 1, slant: 0.2, motes: 9 }); const fx = Math.round(W / 2 + 14 - (yb - 22) * 0.2); for (let x = fx - 16; x < fx + 16; x++) { const c = T.get(x, yb - 1); if (c >>> 24 && Math.abs(x - fx) < 13) T.px(x, yb - 1, K.lit(c, 1)); }
    K.trim(T, (x, y) => (x >= xl(y) && x < xr(y)) || (y < 24 && x >= W / 2 - 6 && x < W / 2 + 32), { w: 8, seed: 51, b: 3, floor: 2 }); }, { k: 0.55, outline: false }) },
];
