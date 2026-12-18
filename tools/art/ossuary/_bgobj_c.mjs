// Ossuary Catacombs bgobj, part C (roster in _bgobj_a.mjs): the ossuary shelves, the well of bones, the fresco apse, the bone bell-cote.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, hx, pn, TU, BN, OS, PL, Dp, Wd, Ir, Mb, Bt, Fl, Rb, Cp } = K;

export const ITEMS = [
  { k: 'osb_ossuary_shelves', title: "The ossuary store's shelf wall", paint: () => mk(324, 224, (T, W, H) => { const yb = H - 2;
    K.tufa(T, 0, 0, W, H, { b: 3, seed: 101, ref: yb, damp: 12 });
    const shelves = [[18, 70], [78, 130], [138, 190]]; const bays = [[10, 104], [114, 210], [220, 314]];
    for (const [s0, s1] of shelves) for (const [b0, b1] of bays) { K.cut(T, K.rectHole(b0, s0, b1 - b0, s1 - s0, 2), b0, s0, b1, s1, { b: 3, fill: (x, y, e) => e === 'soffit' ? Dp[0] : e === 'sill' ? at(TU, 4) : at(TU, 1 + (y > s1 - 8 ? 0.6 : 0)) });
      let x = b0 + 3 + Math.floor(hash(b0, s0, 3) * 4), i = 0; while (x < b1 - 18) { const w = Math.min(b1 - 3 - x, 22 + Math.floor(hash(i, s0 + b0, 4) * 8)), h = 16 + Math.floor(hash(i, s0 + b0, 5) * 6); if (w < 16) break;
        K.ossuary(T, x, s1 - 1, w, h, { seed: i * 13 + s0 + b0, v: -0.3, lidOff: s0 === 78 && b0 === 114 && i === 1 ? 6 : 0 }); if (s0 === 78 && b0 === 114 && i === 1) { for (let k = 0; k < 3; k++) K.boneEnd(T, x + 3 + k * 6, s1 - h + 2, 5, 3, { kind: 'knob', v: -0.5 }); K.skull(T, x + 8, s1 - h - 3, 's', { v: -0.6 }); }
        if (hash(i, s0 + b0, 9) > 0.5 && h < 20) K.ossuary(T, x + 3, s1 - 1 - h, w - 6, 14, { seed: i * 17 + s0 + b0, v: -0.6 }); x += w + 3 + Math.floor(hash(i, s0 + b0, 10) * 5); i++; } }
    for (let x = 6; x < W - 6; x++) { T.px(x, 194, at(TU, 4)); T.px(x, 195, at(TU, 2)); }
    // the shelf wall is the rock cut back, not a panel: its outer face ends in pick-cut lifts (each 8 px lift its own few px in or out, the top bitten), a dressed lip,
    // then the room's own rock
    const edge = (x, y) => { const l = 6 + Math.round(hash(y >> 3, 1, 103) * 6 + 4 * pn(0, y, 1, 40, 104)), r = W - 6 - Math.round(hash(y >> 3, 2, 103) * 6 + 4 * pn(0, y, 1, 44, 105)), t = 14 - Math.round(hash(x >> 3, 3, 103) * 7 + 3 * pn(x, 0, 64, 1, 106)); return x >= l && x < r && y >= t; };
    K.trim(T, edge, { w: 8, seed: 101, floor: 2 }); }, { outline: false }) },
  { k: 'osb_bone_well', title: 'A well of bones with its windlass', paint: () => mk(176, 140, (T, W, H) => { const yb = H - 2, cx = W / 2, kw = 110, x0 = cx - kw / 2;
    // the kerb, 32 high (his waist): two courses of bone walling, a skull band, a limestone coping; its limbs turning away into shade
    K.boneCourses(T, x0, yb - 16, x0 + kw, yb, { seed: 121, ref: yb, v: -0.3 });
    K.skullBand(T, x0 - 2, x0 + kw + 2, yb - 26, { s: 'm', seed: 123, v: -0.4, R: K.BW });
    for (let y = yb - 26; y < yb; y++) for (let x = x0 - 2; x < x0 + kw + 2; x++) { const u = (x + 0.5 - cx) / (kw / 2), c = T.get(x, y); if (!(c >>> 24)) continue; if (u < -0.8 || u > 0.92) T.px(x, y, K.lit(c, -1)); }
    for (let x = x0 - 4; x < x0 + kw + 4; x++) for (let y = yb - 32; y < yb - 26; y++) { const u = (x + 0.5 - cx) / (kw / 2 + 4); T.px(x, y, at(OS, 3 + (y === yb - 32 ? 1.2 : 0) - (y === yb - 27 ? 1.2 : 0) + (u > 0.2 && u < 0.8 ? 0.5 : u < -0.7 ? -0.8 : 0))); }
    // the windlass at his hands: two posts on the coping, the drum's axis 56 over the floor with the rope wound on it, the crank at its right end, the rope down the shaft
    const py = yb - 32, top = yb - 80, ax = yb - 56; K.post(T, x0 + 6, top, py, 7); K.post(T, x0 + kw - 13, top, py, 7); K.beam(T, x0 + 2, x0 + kw - 2, top - 6, 6);
    const dy = ax - 6; for (let y = dy; y < dy + 12; y++) for (let x = x0 + 13; x < x0 + kw - 13; x++) { const q = (y - dy) / 11; T.px(x, y, (x - x0) % 4 === 0 ? at(Wd, 1) : at(Wd, 2 + (q < 0.25 ? 1.2 : q > 0.8 ? -1 : 0))); }
    for (let y = dy + 1; y < dy + 11; y++) for (let x = cx - 22; x < cx + 10; x++) if ((x + y) % 3 === 0) T.px(x, y, at(Bt, 3)); else if ((x + y) % 3 === 1) T.px(x, y, at(Bt, 2));
    T.rect(x0 + kw - 6, ax - 1, 10, 3, Ir[2]); T.rect(x0 + kw + 2, ax - 1, 3, 14, Ir[2]); T.rect(x0 + kw + 2, ax + 12, 9, 3, Ir[3]); T.px(x0 + kw + 4, ax, Ir[4]);
    for (let y = dy + 12; y < py; y++) { T.px(cx - 4, y, Bt[3]); T.px(cx - 3, y, Bt[2]); }
    // bones heaped against the kerb on the left: long bones laid every way, two skulls set in the heap's foot
    for (let i = 0; i < 16; i++) { const bx = x0 - 30 + Math.floor(hash(i, 1, 5) * 30), by = yb - 4 - Math.floor(hash(i, 2, 5) * 14 * (1 - hash(i, 1, 5) * 0.6)); K.longBone(T, bx, by, bx + 16 + Math.floor(hash(i, 3, 5) * 6), by - 3 + Math.floor(hash(i, 4, 5) * 6), { v: -0.6 - (i % 3) * 0.3, R: K.BW }); }
    K.skull(T, x0 - 22, yb - 9, 'm', { v: -0.6, R: K.BW }); K.skull(T, x0 - 9, yb - 10, 'mt', { v: -0.9, R: K.BW }); }) },
  { k: 'osb_fresco_apse', title: 'A fresco apse of the Good Shepherd under peacocks', paint: () => mk(264, 254, (T, W, H) => { const yb = H - 2, cx = W / 2, ys = 112, r = 92;
    K.tufa(T, 4, 6, W - 4, yb, { b: 3, seed: 111, ref: yb, damp: 12 });
    for (let a = 0; a <= 180; a += 0.4) { const rr = r + 5, x = Math.round(cx + Math.cos(a * Math.PI / 180) * rr), y = Math.round(ys - Math.sin(a * Math.PI / 180) * rr); T.px(x, y, at(TU, 1)); T.px(x + 1, y - 1, at(TU, 4)); }
    K.cut(T, K.archHole(cx, ys, r, yb - 22), cx - r - 1, ys - r - 1, cx + r + 1, yb - 22, { b: 3, fill: (x, y, e) => e === 'soffit' ? at(TU, 1) : e === 'reveal' ? at(TU, 2) : at(TU, 1.8) });
    const inA = (x, y) => Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)) < r - 5 && y < yb - 24, has = (x, y) => inA(x, y) && (pn(x, y, 40, 28, 7) * 0.8 + pn(x, y, 4, 3, 8) * 0.2) > 0.2 + Math.max(0, (y - (yb - 46)) / 26) + (pn(x, y, 96, 64, 9) > 0.72 ? 0.25 : 0);
    for (let y = 0; y < yb; y++) for (let x = cx - r; x < cx + r; x++) if (has(x, y)) { const d = Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)); T.px(x, y, at(PL, 1.6 + (!has(x, y - 1) || !has(x + 1, y) ? 1 : 0) - (!has(x, y + 1) || !has(x - 1, y) ? 1 : 0) + (d > r - 14 && y < ys ? -0.6 : 0) + (y > yb - 72 ? -0.5 : 0))); }
    for (let a = 4; a <= 176; a += 0.5) { for (const rr of [r - 10, r - 14]) { const x = Math.round(cx + Math.cos(a * Math.PI / 180) * rr), y = Math.round(ys - Math.sin(a * Math.PI / 180) * rr); if (has(x, y)) T.px(x, y, Rb[1]); } }
    for (const yy of [ys + 50, yb - 72]) for (let x = cx - r; x < cx + r; x++) if (has(x, yy)) T.px(x, yy, Rb[1]);
    // the conch: the GOOD SHEPHERD with the lamb on his shoulders among his flock on a strip of meadow, a tree at either hand; two PEACOCKS (the undying) perched
    // on the vine high up, turned to the CHI-RHO in its wreath at the crown; one vine round the border inside the frame
    K.pathVine(T, (t) => { const a = (170 - t * 160) * Math.PI / 180; return [cx + Math.cos(a) * (r - 22), ys - Math.sin(a) * (r - 22)]; }, has, { seed: 3, n: 400 });
    const gy = ys + 46; for (let x = cx - 70; x < cx + 70; x++) { if (has(x, gy + 1) && (x & 3) !== 1) T.px(x, gy + 1, at(K.Vg, 1)); if (has(x, gy + 2) && (x & 7) === 3) T.px(x, gy + 2, at(K.Vg, 0)); }
    K.figure(T, K.SHEPHERD, cx, gy, 1, has); for (const [dx, d] of [[-30, 1], [-50, 1], [16, -1], [36, -1]]) K.sprite(T, K.SHEEP, cx + dx, gy - K.SHEEP.length + 1, d, has);
    for (const sg of [-1, 1]) { K.tree(T, cx + sg * 68, gy, 30, has, 11 + sg); K.sprite(T, K.PEACOCK, sg < 0 ? cx - 30 - K.PEACOCK[0].length : cx + 30, ys - 22 - K.PEACOCK.length + 1, -sg, has);
      for (let x = cx + sg * 30; sg < 0 ? x > cx - 62 : x < cx + 62; x += sg) if (has(x, ys - 21)) T.px(x, ys - 21, at(Rb, 1.4)); }
    K.wreath(T, cx, ys - 50, 11, has);
    K.graffiti(T, cx - r + 14, yb - 70, cx + r - 14, yb - 30, { seed: 115, n: 18, b: 3.4 });
    for (let x = cx - r - 6; x < cx + r + 6; x++) { T.px(x, yb - 22, at(TU, 4.4)); for (let y = yb - 21; y < yb - 18; y++) T.px(x, y, at(TU, 3 - (y === yb - 19 ? 1.2 : 0))); }
    K.lamp(T, cx - 30, yb - 23, { lit: false }); K.lamp(T, cx + 32, yb - 23, { lit: false });
    const hole = K.archHole(cx, ys, r + 7, yb); K.trim(T, (x, y) => hole(x, y) || (y >= yb - 23 && Math.abs(x + 0.5 - cx) < r + 7), { w: 8, seed: 111 }); }, { outline: false }) },
  { k: 'osb_bone_bellcote', title: 'A bone bell-cote with its bronze bell', paint: () => mk(150, 256, (T, W, H) => { const yb = H - 2;
    K.bellcote(T, W / 2, yb, 112, 236, {}); }) },
];
