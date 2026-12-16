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
    K.loculi(T, 14, W - 14, 198, 212, { h: 14, gap: 8, seed: 107, noChild: true }); }) },
  { k: 'osb_bone_well', title: 'A well of bones with its windlass', paint: () => mk(176, 176, (T, W, H) => { const yb = H - 2, cx = W / 2, kw = 110, kh = 44, x0 = cx - kw / 2;
    // the kerb: a drum of tufa blocks seen side-on, its value banded across the width (lit right of centre, dark at both limbs), blocks narrowing toward the edges
    for (let y = yb - kh; y < yb; y++) { const course = Math.floor((yb - 1 - y) / 11), cy = (yb - 1 - y) % 11; for (let x = x0; x < x0 + kw; x++) { const u = (x + 0.5 - cx) / (kw / 2), ang = Math.asin(Math.max(-1, Math.min(1, u))), sx = (ang / Math.PI + 0.5) * 12 + (course % 2) * 0.5, jx = sx - Math.floor(sx);
      let t = 3 + (u > 0.1 && u < 0.7 ? 0.8 : u > 0.85 ? -0.4 : u < -0.6 ? -1 : 0); if (cy === 10) t = 1; else if (cy === 9) t -= 0.6; if (jx < 0.06 * (1 + Math.abs(u) * 2)) t = 1.2; T.px(x, y, at(TU, t)); } }
    for (let x = x0 - 4; x < x0 + kw + 4; x++) for (let y = yb - kh - 7; y < yb - kh; y++) { const u = (x + 0.5 - cx) / (kw / 2 + 4); T.px(x, y, at(OS, 3 + (y === yb - kh - 7 ? 1.2 : 0) - (y === yb - kh - 1 ? 1.2 : 0) + (u > 0.2 && u < 0.8 ? 0.5 : u < -0.7 ? -0.8 : 0))); }
    // the windlass: two timber posts on the kerb, the drum with the rope wound on it, the crank on the right, the rope down into the dark
    const py = yb - kh - 7, top = py - 70; K.post(T, x0 + 6, top, py, 7); K.post(T, x0 + kw - 13, top, py, 7); K.beam(T, x0 + 2, x0 + kw - 2, top - 6, 6);
    const dy = top + 18; for (let y = dy; y < dy + 14; y++) for (let x = x0 + 13; x < x0 + kw - 13; x++) { const q = (y - dy) / 13; T.px(x, y, (x - x0) % 4 === 0 ? at(Wd, 1) : at(Wd, 2 + (q < 0.25 ? 1.2 : q > 0.8 ? -1 : 0))); }
    for (let y = dy + 1; y < dy + 13; y++) for (let x = cx - 22; x < cx + 10; x++) if ((x + y) % 3 === 0) T.px(x, y, at(Bt, 3)); else if ((x + y) % 3 === 1) T.px(x, y, at(Bt, 2));
    T.rect(x0 + kw - 6, dy + 5, 10, 3, Ir[2]); T.rect(x0 + kw + 2, dy + 5, 3, 20, Ir[2]); T.rect(x0 + kw + 2, dy + 24, 8, 3, Ir[3]); T.px(x0 + kw + 4, dy + 6, Ir[4]);
    for (let y = dy + 14; y < py; y++) { T.px(cx - 4, y, Bt[3]); T.px(cx - 3, y, Bt[2]); }
    // bones heaped against the kerb on the left: long bones laid every way, two skulls set in the heap's foot
    for (let i = 0; i < 9; i++) { const bx = x0 - 26 + Math.floor(hash(i, 1, 5) * 24), by = yb - 2 - Math.floor(hash(i, 2, 5) * 16); K.longBone(T, bx, by, bx + 16 + Math.floor(hash(i, 3, 5) * 6), by - 3 + Math.floor(hash(i, 4, 5) * 6), { v: -0.6 - (i % 3) * 0.3 }); }
    K.skull(T, x0 - 20, yb - 9, 'm', { v: -0.6 }); }) },
  { k: 'osb_fresco_apse', title: 'A fresco apse of vines and doves', paint: () => mk(264, 254, (T, W, H) => { const yb = H - 2, cx = W / 2, ys = 112, r = 92;
    K.tufa(T, 4, 6, W - 4, yb, { b: 3, seed: 111, ref: yb, damp: 12 });
    for (let a = 0; a <= 180; a += 0.4) { const rr = r + 5, x = Math.round(cx + Math.cos(a * Math.PI / 180) * rr), y = Math.round(ys - Math.sin(a * Math.PI / 180) * rr); T.px(x, y, at(TU, 1)); T.px(x + 1, y - 1, at(TU, 4)); }
    K.cut(T, K.archHole(cx, ys, r, yb - 22), cx - r - 1, ys - r - 1, cx + r + 1, yb - 22, { b: 3, fill: (x, y, e) => e === 'soffit' ? at(TU, 1) : e === 'reveal' ? at(TU, 2) : at(TU, 1.8) });
    const inA = (x, y) => Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)) < r - 5 && y < yb - 24, has = (x, y) => inA(x, y) && (pn(x, y, 32, 24, 7) * 0.8 + pn(x, y, 4, 3, 8) * 0.2) > 0.22 + Math.max(0, (y - (yb - 70)) / 60);
    for (let y = 0; y < yb; y++) for (let x = cx - r; x < cx + r; x++) if (has(x, y)) { const d = Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)); T.px(x, y, at(PL, 2 + (!has(x, y - 1) || !has(x + 1, y) ? 1 : 0) - (!has(x, y + 1) || !has(x - 1, y) ? 1 : 0) + (d > r - 14 && y < ys ? -0.7 : 0))); }
    for (let a = 8; a <= 172; a += 0.6) { for (const rr of [r - 10, r - 13]) { const x = Math.round(cx + Math.cos(a * Math.PI / 180) * rr), y = Math.round(ys - Math.sin(a * Math.PI / 180) * rr); if (has(x, y)) T.px(x, y, rr === r - 10 ? Cp[1] : K.Vg[0]); } }
    K.kantharos(T, cx, yb - 40, has); K.dove(T, cx - 26, yb - 48, 1, has); K.dove(T, cx + 18, yb - 48, -1, has);
    for (const [y, amp, per, s] of [[ys - 56, 7, 18, 1], [ys - 24, 8, 16, 2], [ys + 12, 7, 20, 3], [ys + 44, 6, 14, 4]]) { const hw = Math.sqrt(Math.max(0, (r - 16) ** 2 - Math.max(0, ys - y) ** 2)); K.vine(T, Math.round(cx - hw), Math.round(cx + hw), y, amp, has, { seed: s, per }); }
    K.dove(T, cx - 40, ys - 40, 1, has); K.dove(T, cx + 34, ys - 6, -1, has);
    for (let x = cx - r - 6; x < cx + r + 6; x++) { T.px(x, yb - 22, at(TU, 4.4)); for (let y = yb - 21; y < yb - 18; y++) T.px(x, y, at(TU, 3 - (y === yb - 19 ? 1.2 : 0))); }
    K.lamp(T, cx - 30, yb - 23, {}); K.lamp(T, cx + 32, yb - 23, { lit: false }); }) },
  { k: 'osb_bone_bellcote', title: 'A bone bell-cote with its bronze bell', paint: () => mk(150, 256, (T, W, H) => { const yb = H - 2;
    K.bellcote(T, W / 2, yb, 112, 236, {}); }) },
];
