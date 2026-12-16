// Ossuary Catacombs bgobj, part B (roster in _bgobj_a.mjs): the lion sarcophagus, the bone portal, the collapsed crossing, the pilgrims' shrine.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, hx, pn, TU, BN, OS, PL, Dp, Wd, Ir, Mb, Bt, Fl, Rb, Cp } = K;
// a column lying on its side: drums (each a block with its joint), a torus at the base end, its round section seen edge-on, lit along its top
const fallenColumn = (T, x0, yb, len, d, o = {}) => { const drum = o.drum ?? 30; for (let x = x0; x < x0 + len; x++) { const k = Math.floor((x - x0) / drum), jx = (x - x0) % drum; for (let j = 0; j < d; j++) { const q = j / (d - 1); let t = 3.2 + (q < 0.18 ? 1 : q < 0.4 ? 0.4 : q > 0.82 ? -1 : 0) + (hash(k, 1, 7) > 0.6 ? -0.4 : 0);
  if (jx === 0) t -= 1.4; if (jx === 1) t += 0.5; if (j % 4 === 2 && q > 0.2 && q < 0.85) t -= 0.6; T.px(x, yb - d + j, at(Mb, t)); } } for (let j = -2; j < d + 2; j++) for (let x = x0 - 6; x < x0; x++) T.px(x, yb - d + j, at(Mb, 2.6 + (j < 1 ? 1 : 0) - (x === x0 - 6 ? 1 : 0) - (j > d ? 1 : 0))); };

export const ITEMS = [
  { k: 'osb_lion_sarcophagus', title: "A sarcophagus on lions' feet under a rock-cut arch", paint: () => mk(214, 196, (T, W, H) => { const yb = H - 2, cx = W / 2, ys = 82, r = 86;
    K.tufa(T, 4, 0, W - 4, yb, { b: 3, seed: 61, ref: yb, damp: 12 });
    for (let a = 0; a <= 180; a += 0.5) { const rr = r + 5, x = Math.round(cx + Math.cos(a * Math.PI / 180) * rr), y = Math.round(ys - Math.sin(a * Math.PI / 180) * rr); if (y >= 0) { T.px(x, y, at(TU, 1)); T.px(x + 1, y - 1, at(TU, 4)); } }
    K.cut(T, K.archHole(cx, ys, r, yb - 4), cx - r - 1, ys - r - 1, cx + r + 1, yb - 4, { b: 3, fill: (x, y, e) => { const d = Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)); return e === 'soffit' || (y < ys && d > r - 6) ? at(TU, 1) : e === 'reveal' ? at(TU, 2) : e === 'sill' ? at(TU, 4) : at(TU, 1.7 + (pn(x, y, 16, 8, 3) > 0.62 ? 0.6 : 0)); } });
    const has = (x, y) => Math.hypot(x + 0.5 - cx, Math.max(0, ys + 20 - y)) < r - 12 && y < ys + 22 && (pn(x, y, 32, 16, 4) * 0.8 + pn(x, y, 4, 3, 5) * 0.2) > 0.24;
    for (let y = 0; y < ys + 22; y++) for (let x = cx - r; x < cx + r; x++) if (has(x, y)) T.px(x, y, at(PL, 2 + (!has(x, y - 1) || !has(x + 1, y) ? 1 : 0) - (!has(x, y + 1) ? 1 : 0)));
    K.kantharos(T, cx, ys + 14, has); K.dove(T, cx - 24, ys + 6, 1, has); K.dove(T, cx + 16, ys + 6, -1, has); K.vine(T, cx - 60, cx + 60, ys - 30, 6, has, { seed: 5, per: 16 }); K.vine(T, cx - 40, cx + 40, ys - 56, 4, has, { seed: 6, per: 12 });
    K.lionSarc(T, cx, yb - 4, 112, 50, { v: -0.3 }); for (let x = 6; x < W - 6; x++) for (let y = yb - 4; y < yb; y++) T.px(x, y, at(TU, y === yb - 4 ? 4 : 2)); }) },
  { k: 'osb_bone_portal', title: 'A portal of bone and tufa (frame only)', paint: () => mk(184, 206, (T, W, H) => { const yb = H - 2, cx = W / 2, ow = 46, oh = 80, ox0 = cx - ow / 2, ys = yb - oh + ow / 2;
    K.tufa(T, 4, 10, W - 4, yb, { b: 3, seed: 71, ref: yb, damp: 12 }); for (let x = 4; x < W - 4; x++) T.px(x, 10, at(TU, 4));
    K.boneArch(T, cx, ys, ow / 2 + 14, 16, { key: true });
    for (const [a, b] of [[ox0 - 16, ox0], [ox0 + ow, ox0 + ow + 16]]) { K.boneWall(T, a, ys - 2, b, yb - 8, { ch: 5, seed: a, ref: yb - 8 }); K.boneStack(T, a - 2, yb - 8, b + 2, yb, { th: 4, bl: 12, v: -0.3 }); K.skullBand(T, a - 2, b + 2, ys - 12, { s: 'm', seed: a + 1 }); }
    for (let y = ys; y < yb - 8; y++) { T.px(ox0 + ow + 15, y, at(BN, 5)); T.px(ox0 - 16, y, at(BN, 2)); }
    K.cut(T, K.archHole(cx, ys, ow / 2, yb), ox0, ys - ow / 2 - 1, ox0 + ow, yb, { R: BN, b: 4, fill: (x, y, e) => e === 'soffit' ? Dp[0] : e === 'reveal' ? at(TU, 1) : y > yb - 4 ? at(TU, 2) : Dp[0] });
    K.skullBand(T, cx - 50, cx + 50, ys - ow / 2 - 46, { s: 'm', seed: 77 }); K.boneStack(T, cx - 54, ys - ow / 2 - 51, cx + 54, ys - ow / 2 - 46, { th: 5, bl: 14, v: 0.3 });
    for (const x of [22, W - 22]) K.lampNiche(T, x, yb - 74, { w: 10, h: 13, lit: x > cx }); }) },
  { k: 'osb_collapsed_crossing', title: 'A collapsed crossing with a fallen column', paint: () => mk(360, 250, (T, W, H) => { const yb = H - 2;
    // the standing pier and the broken arch springing from it toward the fall
    K.tufa(T, 10, 30, 70, yb, { b: 3.2, seed: 81, ref: yb }); for (let y = 30; y < yb; y++) { T.px(69, y, at(TU, 4.4)); T.px(10, y, at(TU, 2)); }
    for (let y = 22; y < 34; y++) for (let x = 6; x < 76; x++) T.px(x, y, at(TU, 3 + (y === 22 ? 1.4 : 0) - (y === 33 ? 1 : 0) + (x === 75 ? 0.6 : 0)));
    const r0 = 74, r1 = 96, acx = 160, ays = 34; for (let a = 180; a > 112; a -= 0.4) { const ca = Math.cos(a * Math.PI / 180), sa = Math.sin(a * Math.PI / 180); for (let rr = r0; rr < r1; rr++) { const x = Math.round(acx + ca * rr), y = Math.round(ays - sa * rr + 60); T.px(x, y, at(TU, 3 + (rr === r1 - 1 ? 1 : rr === r0 ? -1 : 0) + ((Math.round(a * 1.1) % 9) === 0 ? -1.2 : 0))); } }
    for (let k = 0; k < 12; k++) { const a = 112 + hash(k, 1, 3) * 4, rr = r0 + hash(k, 2, 3) * (r1 - r0); T.px(Math.round(acx + Math.cos(a * Math.PI / 180) * rr) + 1, Math.round(ays - Math.sin(a * Math.PI / 180) * rr + 60), Dp[0]); }
    K.rubble(T, 230, yb, 230, 100, { seed: 83, cs: 9 }); K.rubble(T, 120, yb, 80, 30, { seed: 85, cs: 7 });
    // a standing column stump with its base, and its fallen drums
    for (let y = yb - 70; y < yb; y++) for (let x = 300; x < 326; x++) { const u = (x - 300) / 25; T.px(x, y, at(Mb, 2.6 + (u > 0.7 ? 1 : u > 0.45 ? 0.4 : u < 0.18 ? -1 : 0) + ((x - 300) % 5 === 2 && u > 0.15 && u < 0.85 ? -0.5 : 0))); }
    for (let x = 296; x < 330; x++) for (let y = yb - 8; y < yb; y++) T.px(x, y, at(Mb, 3 + (y === yb - 8 ? 1 : 0) - (x === 296 ? 1 : 0))); for (let x = 300; x < 326; x++) { const t = yb - 70 - Math.round(4 * hash(x >> 2, 1, 9)); for (let y = t; y < yb - 70; y++) T.px(x, y, at(Mb, 2)); T.px(x, t, at(Mb, 4)); }
    fallenColumn(T, 120, yb, 150, 24, { drum: 34 });
    K.post(T, 82, 46, yb, 7); K.beam(T, 74, 120, 40, 6); K.brace(T, 89, 62, 104, 47, 3); }) },
  { k: 'osb_pilgrim_shrine', title: "The pilgrims' shrine", paint: () => mk(224, 214, (T, W, H) => { const yb = H - 2, cx = W / 2, ys = 96, r = 46;
    K.tufa(T, 4, 6, W - 4, yb, { b: 3, seed: 91, ref: yb, damp: 12 });
    const has = K.plaster(T, 10, 16, W - 10, yb - 4, { seed: 93, keep: 0.18 }); K.graffiti(T, 14, 22, W - 14, yb - 30, { seed: 95, n: 70, b: 4 });
    K.cut(T, K.archHole(cx, ys, r, yb - 34), cx - r - 1, ys - r - 1, cx + r + 1, yb - 34, { b: 3, fill: (x, y, e) => e === 'soffit' ? at(TU, 1) : e === 'reveal' ? at(TU, 2) : e === 'sill' ? at(TU, 4) : at(PL, 2 + (pn(x, y, 16, 8, 3) > 0.7 ? -1 : 0)) });
    const inN = (x, y) => Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)) < r - 4 && y < yb - 36; K.frameLine(T, cx - 20, ys - 28, cx + 20, ys + 26, inN, Cp[1]); K.dove(T, cx - 4, ys - 14, 1, inN); for (let y = ys - 2; y < ys + 22; y++) T.px(cx, y, Rb[2]); for (let x = cx - 9; x <= cx + 9; x++) T.px(x, ys + 5, Rb[2]);
    for (let x = cx - r - 8; x < cx + r + 8; x++) { T.px(x, yb - 34, at(OS, 4.4)); for (let y = yb - 33; y < yb - 29; y++) T.px(x, y, at(OS, 3 - (y === yb - 30 ? 1.2 : 0))); }
    for (let y = yb - 29; y < yb; y++) for (let x = cx - 26; x < cx + 26; x++) T.px(x, y, at(TU, 3 + (x === cx + 25 ? 0.6 : 0) - (x === cx - 26 ? 1 : 0)));
    K.lamp(T, cx - 14, yb - 35, {}); K.lamp(T, cx + 16, yb - 35, { lit: false });
    const ex = (x, y, k) => { T.px(x + 2, y - 2, Ir[2]); if (k < 0.4) { for (const [i, j] of [[0, 0], [1, 0], [3, 0], [4, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]]) T.px(x + i, y + j, at(Ir, j === 0 || i === 4 ? 3 : 2)); } else if (k < 0.75) { T.rect(x, y, 7, 6, OS[3]); T.hline(x, x + 6, y, OS[4]); T.hline(x + 1, x + 5, y + 2, OS[2]); T.hline(x + 1, x + 4, y + 4, OS[2]); T.vline(x + 6, y + 1, y + 5, OS[4]); } else { T.rect(x, y, 4, 7, at(Bt, 2)); T.rect(x, y + 5, 7, 2, at(Bt, 2)); T.px(x + 3, y, Bt[3]); } };
    for (let i = 0; i < 22; i++) { const x = 16 + Math.floor(hash(i, 1, 97) * (W - 40)), y = 26 + Math.floor(hash(i, 2, 97) * 120); if (Math.abs(x + 3 - cx) < r + 8 && y > ys - r - 10) continue; ex(x, y, hash(i, 3, 97)); }
    for (const x of [24, W - 24]) K.lampNiche(T, x, yb - 76, { w: 10, h: 13, lit: x < cx }); }) },
];
