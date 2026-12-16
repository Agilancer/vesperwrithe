// Ossuary Catacombs bgobj, part C (roster in _bgobj_a.mjs): the ossuary shelves, the well of bones, the fresco apse, the bone bell-cote.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, hx, pn, TU, BN, OS, PL, Dp, Wd, Ir, Mb, Bt, Fl, Rb, Cp } = K;

export const ITEMS = [
  { k: 'osb_ossuary_shelves', title: "The ossuary store's shelf wall", paint: () => mk(324, 224, (T, W, H) => { const yb = H - 2;
    K.tufa(T, 4, 8, W - 4, yb, { b: 3, seed: 101, ref: yb, damp: 12 }); for (let x = 4; x < W - 4; x++) T.px(x, 8, at(TU, 4));
    const shelves = [[18, 70], [78, 130], [138, 190]]; const bays = [[10, 104], [114, 210], [220, 314]];
    for (const [s0, s1] of shelves) for (const [b0, b1] of bays) { K.cut(T, K.rectHole(b0, s0, b1 - b0, s1 - s0, 2), b0, s0, b1, s1, { b: 3, fill: (x, y, e) => e === 'soffit' ? Dp[0] : e === 'sill' ? at(TU, 4) : at(TU, 1 + (y > s1 - 8 ? 0.6 : 0)) });
      let x = b0 + 3 + Math.floor(hash(b0, s0, 3) * 4), i = 0; while (x < b1 - 18) { const w = Math.min(b1 - 3 - x, 22 + Math.floor(hash(i, s0 + b0, 4) * 8)), h = 16 + Math.floor(hash(i, s0 + b0, 5) * 6); if (w < 16) break;
        K.ossuary(T, x, s1 - 1, w, h, { seed: i * 13 + s0 + b0, v: -0.3, lidOff: s0 === 78 && b0 === 114 && i === 1 ? 6 : 0 }); if (s0 === 78 && b0 === 114 && i === 1) { for (let k = 0; k < 3; k++) K.boneEnd(T, x + 3 + k * 6, s1 - h + 2, 5, 3, { kind: 'knob', v: -0.5 }); K.skull(T, x + 8, s1 - h - 3, 's', { v: -0.6 }); }
        if (hash(i, s0 + b0, 9) > 0.5 && h < 20) K.ossuary(T, x + 3, s1 - 1 - h, w - 6, 14, { seed: i * 17 + s0 + b0, v: -0.6 }); x += w + 3 + Math.floor(hash(i, s0 + b0, 10) * 5); i++; } }
    for (let x = 6; x < W - 6; x++) { T.px(x, 194, at(TU, 4)); T.px(x, 195, at(TU, 2)); } }) },
  { k: 'osb_bone_well', title: 'A well of bones with its windlass', paint: () => mk(176, 176, (T, W, H) => { const yb = H - 2, cx = W / 2, kw = 110, kh = 44, x0 = cx - kw / 2;
    // the kerb: a drum faced with bone (knuckle-end courses on a plum bed), its limbs turning away into shade, a skull band under a limestone coping
    K.boneWall(T, x0, yb - kh, x0 + kw, yb, { ch: 5, seed: 121, ref: yb, v: -0.2 });
    for (let y = yb - kh; y < yb; y++) for (let x = x0; x < x0 + kw; x++) { const u = (x + 0.5 - cx) / (kw / 2), c = T.get(x, y); if (!(c >>> 24)) continue; if (u < -0.72 || u > 0.9) T.px(x, y, K.lit(c, -1)); else if (u > 0.15 && u < 0.55 && hash(x >> 2, y >> 2, 4) > 0.6) T.px(x, y, K.lit(c, 1)); }
    K.skullBand(T, x0 - 2, x0 + kw + 2, yb - kh - 10, { s: 'm', seed: 123, v: -0.3 });
    for (let x = x0 - 4; x < x0 + kw + 4; x++) for (let y = yb - kh - 17; y < yb - kh - 10; y++) { const u = (x + 0.5 - cx) / (kw / 2 + 4); T.px(x, y, at(OS, 3 + (y === yb - kh - 17 ? 1.2 : 0) - (y === yb - kh - 11 ? 1.2 : 0) + (u > 0.2 && u < 0.8 ? 0.5 : u < -0.7 ? -0.8 : 0))); }
    // the windlass: two timber posts on the kerb, the drum with the rope wound on it, the crank on the right, the rope down into the dark
    const py = yb - kh - 17, top = py - 64; K.post(T, x0 + 6, top, py, 7); K.post(T, x0 + kw - 13, top, py, 7); K.beam(T, x0 + 2, x0 + kw - 2, top - 6, 6);
    const dy = top + 18; for (let y = dy; y < dy + 14; y++) for (let x = x0 + 13; x < x0 + kw - 13; x++) { const q = (y - dy) / 13; T.px(x, y, (x - x0) % 4 === 0 ? at(Wd, 1) : at(Wd, 2 + (q < 0.25 ? 1.2 : q > 0.8 ? -1 : 0))); }
    for (let y = dy + 1; y < dy + 13; y++) for (let x = cx - 22; x < cx + 10; x++) if ((x + y) % 3 === 0) T.px(x, y, at(Bt, 3)); else if ((x + y) % 3 === 1) T.px(x, y, at(Bt, 2));
    T.rect(x0 + kw - 6, dy + 5, 10, 3, Ir[2]); T.rect(x0 + kw + 2, dy + 5, 3, 20, Ir[2]); T.rect(x0 + kw + 2, dy + 24, 8, 3, Ir[3]); T.px(x0 + kw + 4, dy + 6, Ir[4]);
    for (let y = dy + 14; y < py; y++) { T.px(cx - 4, y, Bt[3]); T.px(cx - 3, y, Bt[2]); }
    // bones heaped against the kerb on the left: long bones laid every way, two skulls set in the heap's foot
    for (let i = 0; i < 16; i++) { const bx = x0 - 30 + Math.floor(hash(i, 1, 5) * 30), by = yb - 4 - Math.floor(hash(i, 2, 5) * 14 * (1 - hash(i, 1, 5) * 0.6)); K.longBone(T, bx, by, bx + 16 + Math.floor(hash(i, 3, 5) * 6), by - 3 + Math.floor(hash(i, 4, 5) * 6), { v: -0.6 - (i % 3) * 0.3 }); }
    K.skull(T, x0 - 22, yb - 9, 'm', { v: -0.6 }); K.skull(T, x0 - 9, yb - 10, 'mt', { v: -0.9 }); }) },
  { k: 'osb_fresco_apse', title: 'A fresco apse of vines and doves', paint: () => mk(264, 254, (T, W, H) => { const yb = H - 2, cx = W / 2, ys = 112, r = 92;
    K.tufa(T, 4, 6, W - 4, yb, { b: 3, seed: 111, ref: yb, damp: 12 });
    for (let a = 0; a <= 180; a += 0.4) { const rr = r + 5, x = Math.round(cx + Math.cos(a * Math.PI / 180) * rr), y = Math.round(ys - Math.sin(a * Math.PI / 180) * rr); T.px(x, y, at(TU, 1)); T.px(x + 1, y - 1, at(TU, 4)); }
    K.cut(T, K.archHole(cx, ys, r, yb - 22), cx - r - 1, ys - r - 1, cx + r + 1, yb - 22, { b: 3, fill: (x, y, e) => e === 'soffit' ? at(TU, 1) : e === 'reveal' ? at(TU, 2) : at(TU, 1.8) });
    const inA = (x, y) => Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)) < r - 5 && y < yb - 24, has = (x, y) => inA(x, y) && (pn(x, y, 40, 28, 7) * 0.8 + pn(x, y, 4, 3, 8) * 0.2) > 0.2 + Math.max(0, (y - (yb - 46)) / 26) + (pn(x, y, 96, 64, 9) > 0.72 ? 0.25 : 0);
    for (let y = 0; y < yb; y++) for (let x = cx - r; x < cx + r; x++) if (has(x, y)) { const d = Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)); T.px(x, y, at(PL, 1.6 + (!has(x, y - 1) || !has(x + 1, y) ? 1 : 0) - (!has(x, y + 1) || !has(x - 1, y) ? 1 : 0) + (d > r - 14 && y < ys ? -0.6 : 0) + (y > yb - 72 ? -0.5 : 0))); }
    for (let a = 4; a <= 176; a += 0.5) { for (const rr of [r - 10, r - 12]) { const x = Math.round(cx + Math.cos(a * Math.PI / 180) * rr), y = Math.round(ys - Math.sin(a * Math.PI / 180) * rr); if (has(x, y)) T.px(x, y, rr === r - 10 ? Rb[1] : K.Vg[0]); } }
    for (const yy of [ys + 50, yb - 72]) for (let x = cx - r; x < cx + r; x++) if (has(x, yy)) T.px(x, yy, Rb[1]);
    // the vine of the conch: one stem round the arch inside the border; from the cup two vines climb and curl to either side; the doves drink
    K.pathVine(T, (t) => { const a = (170 - t * 160) * Math.PI / 180; return [cx + Math.cos(a) * (r - 22), ys - Math.sin(a) * (r - 22)]; }, has, { seed: 3, n: 400 });
    for (const sg of [-1, 1]) K.pathVine(T, (t) => { const a = t * Math.PI * 1.25; return [cx + sg * (6 + t * 30 + Math.sin(a) * 14), ys + 34 - t * 74 - (1 - Math.cos(a)) * 4]; }, has, { seed: 4 + sg, n: 260 });
    K.bigKantharos(T, cx, ys + 48, has); K.bigDove(T, cx - 38, ys + 34, 1, has); K.bigDove(T, cx + 24, ys + 34, -1, has);
    K.graffiti(T, cx - r + 14, yb - 70, cx + r - 14, yb - 30, { seed: 115, n: 18, b: 3.4 });
    for (let x = cx - r - 6; x < cx + r + 6; x++) { T.px(x, yb - 22, at(TU, 4.4)); for (let y = yb - 21; y < yb - 18; y++) T.px(x, y, at(TU, 3 - (y === yb - 19 ? 1.2 : 0))); }
    K.lamp(T, cx - 30, yb - 23, {}); K.lamp(T, cx + 32, yb - 23, { lit: false }); }) },
  { k: 'osb_bone_bellcote', title: 'A bone bell-cote with its bronze bell', paint: () => mk(150, 256, (T, W, H) => { const yb = H - 2;
    K.bellcote(T, W / 2, yb, 112, 236, {}); }) },
];
