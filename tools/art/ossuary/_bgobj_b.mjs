// Ossuary Catacombs bgobj, part B (roster in _bgobj_a.mjs): the lion sarcophagus, the bone portal, the collapsed crossing, the pilgrims' shrine.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, hx, pn, TU, BN, OS, PL, PP, Dp, Wd, Ir, Mb, Bt, Fl, Rb, Cp } = K;
// a column lying on its side: drums (each a block with its joint), a torus at the base end, its round section seen edge-on, lit along its top
const fallenColumn = (T, x0, yb, len, d, o = {}) => { const drum = o.drum ?? 30; for (let x = x0; x < x0 + len; x++) { const k = Math.floor((x - x0) / drum), jx = (x - x0) % drum; for (let j = 0; j < d; j++) { const q = j / (d - 1); let t = 3.2 + (q < 0.18 ? 1 : q < 0.4 ? 0.4 : q > 0.82 ? -1 : 0) + (hash(k, 1, 7) > 0.6 ? -0.4 : 0);
  if (jx === 0) t -= 1.4; if (jx === 1) t += 0.5; if (j % 4 === 2 && q > 0.2 && q < 0.85) t -= 0.6; if (j === 0 && jx !== 0) t = 6; T.px(x, yb - d + j, at(PP, t)); } } for (let j = -2; j < d + 2; j++) for (let x = x0 - 6; x < x0; x++) T.px(x, yb - d + j, at(PP, j === -2 && x > x0 - 6 ? 6 : 2.6 + (j < 1 ? 1 : 0) - (x === x0 - 6 ? 1 : 0) - (j > d ? 1 : 0))); };

export const ITEMS = [
  { k: 'osb_lion_sarcophagus', title: "A peperino sarcophagus on lions' feet under a rock-cut arch, Daniel in the lunette", paint: () => mk(214, 196, (T, W, H) => { const yb = H - 2, cx = W / 2, ys = 82, r = 86;
    K.tufa(T, 0, 0, W, yb, { b: 3, seed: 61, ref: yb, damp: 12 });
    for (let a = 0; a <= 180; a += 0.5) { const rr = r + 5, x = Math.round(cx + Math.cos(a * Math.PI / 180) * rr), y = Math.round(ys - Math.sin(a * Math.PI / 180) * rr); if (y >= 0) { T.px(x, y, at(TU, 1)); T.px(x + 1, y - 1, at(TU, 4)); } }
    K.cut(T, K.archHole(cx, ys, r, yb - 4), cx - r - 1, ys - r - 1, cx + r + 1, yb - 4, { b: 3, fill: (x, y, e) => { const d = Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)); return e === 'soffit' || (y < ys && d > r - 6) ? at(TU, 1) : e === 'reveal' ? at(TU, 2) : e === 'sill' ? at(TU, 4) : at(TU, 1.7 + (pn(x, y, 16, 8, 3) > 0.62 ? 0.6 : 0)); } });
    const inL = (x, y) => Math.hypot(x + 0.5 - cx, ys + 22 - y - 0.5) < r - 10 && y < ys + 22, has = (x, y) => inL(x, y) && (pn(x, y, 40, 24, 4) * 0.8 + pn(x, y, 4, 3, 5) * 0.2) > 0.2 + Math.max(0, (y - (ys - 6)) / 34) + Math.max(0, (Math.abs(x + 0.5 - cx) - (r - 30)) / 30);
    for (let y = 0; y < ys + 22; y++) for (let x = cx - r; x < cx + r; x++) if (has(x, y)) T.px(x, y, at(PL, 1.6 + (!has(x, y - 1) || !has(x + 1, y) ? 1 : 0) - (!has(x, y + 1) || !has(x - 1, y) ? 1 : 0)));
    for (let a = 10; a <= 170; a += 0.6) { const x = Math.round(cx + Math.cos(a * Math.PI / 180) * (r - 14)), y = Math.round(ys + 22 - Math.sin(a * Math.PI / 180) * (r - 14)); if (has(x, y)) T.px(x, y, Rb[1]); }
    // DANIEL among the lions (the lions of the tomb's feet answered in the lunette): the orant between two lions on a ground line, a tree at either hand, a chi-rho
    // in its wreath over him, a vine round the border; faded with the rest
    const gy = ys - 4; for (let x = cx - 52; x < cx + 52; x++) if (has(x, gy + 1) && (x & 3) !== 2) T.px(x, gy + 1, at(Rb, 1));
    K.figure(T, K.ORANT, cx, gy, 1, has, { nude: true }); K.sprite(T, K.LION, cx - 13 - K.LION[0].length, gy - K.LION.length + 1, 1, has); K.sprite(T, K.LION, cx + 13, gy - K.LION.length + 1, -1, has);
    for (const s2 of [-1, 1]) K.tree(T, cx + s2 * 56, gy, 22, has, 7 + s2); K.wreath(T, cx, ys - 44, 9, has);
    K.pathVine(T, (t) => { const a = (166 - t * 152) * Math.PI / 180; return [cx + Math.cos(a) * (r - 20), ys + 22 - Math.sin(a) * (r - 20)]; }, has, { seed: 6, n: 320 });
    K.lionSarc(T, cx, yb - 4, 112, 50, { v: -0.3 }); for (let x = 6; x < W - 6; x++) for (let y = yb - 4; y < yb; y++) T.px(x, y, at(TU, y === yb - 4 ? 4 : 2));
    const hole = K.archHole(cx, ys, r + 7, yb); K.trim(T, (x, y) => hole(x, y) || (y >= yb - 4 && Math.abs(x + 0.5 - cx) < r + 7), { w: 8, seed: 61 }); }, { outline: false }) },
  { k: 'osb_bone_portal', title: 'A portal of bone and tufa (frame only)', paint: () => mk(184, 206, (T, W, H) => { const yb = H - 2, cx = W / 2, ow = 46, oh = 80, ox0 = cx - ow / 2, ys = yb - oh + ow / 2;
    K.tufa(T, 4, 10, W - 4, yb, { b: 3, seed: 71, ref: yb, damp: 12 }); for (let x = 4; x < W - 4; x++) T.px(x, 10, at(TU, 4));
    K.boneArch(T, cx, ys, ow / 2 + 14, 16, { key: true });
    for (const [a, b] of [[ox0 - 16, ox0], [ox0 + ow, ox0 + ow + 16]]) { K.boneWall(T, a, ys - 2, b, yb - 8, { ch: 5, seed: a, ref: yb - 8 }); K.boneStack(T, a - 2, yb - 8, b + 2, yb, { th: 4, bl: 12, v: -0.3 }); K.skullBand(T, a - 2, b + 2, ys - 12, { s: 'm', seed: a + 1 }); }
    for (let y = ys; y < yb - 8; y++) { T.px(ox0 + ow + 15, y, at(BN, 5)); T.px(ox0 - 16, y, at(BN, 2)); }
    K.cut(T, K.archHole(cx, ys, ow / 2, yb), ox0, ys - ow / 2 - 1, ox0 + ow, yb, { R: BN, b: 4, fill: (x, y, e) => e === 'soffit' ? Dp[0] : e === 'reveal' ? at(TU, 1) : y > yb - 4 ? at(TU, 2) : Dp[0] });
    K.skullBand(T, cx - 50, cx + 50, ys - ow / 2 - 46, { s: 'm', seed: 77 }); K.boneStack(T, cx - 54, ys - ow / 2 - 51, cx + 54, ys - ow / 2 - 46, { th: 5, bl: 14, v: 0.3 });
    const ring = K.archHole(cx, ys, ow / 2 + 34, yb); K.trim(T, (x, y) => ring(x, y) || (x >= ox0 - 19 && x < ox0 + ow + 19 && y >= ys - 14) || (Math.abs(x + 0.5 - cx) < 55 && y >= ys - ow / 2 - 52 && y < ys - ow / 2 - 36), { w: 8, seed: 71 }); }, { outline: false }) },
  { k: 'osb_collapsed_crossing', title: 'A collapsed crossing with a fallen column', paint: () => mk(360, 250, (T, W, H) => { const yb = H - 2, imp = 100;
    // the standing pier and its impost; the arch springs from the impost and breaks off where the crossing fell (its voussoir joints radial, the broken end jagged)
    K.tufa(T, 10, imp + 10, 70, yb, { b: 3.2, seed: 81, ref: yb }); for (let y = imp + 10; y < yb; y++) { T.px(69, y, at(K.TU, 4.4)); T.px(10, y, at(K.TU, 2)); }
    for (let y = imp; y < imp + 10; y++) for (let x = 6; x < 76; x++) T.px(x, y, at(TU, 3 + (y === imp ? 1.4 : 0) - (y === imp + 9 ? 1 : 0) + (x === 75 ? 0.6 : 0)));
    const r0 = 72, r1 = 94, acx = 70 + r0, brk = (rr) => 108 + 9 * hash(rr >> 2, 1, 5);
    for (let y = 0; y < imp; y++) for (let x = 40; x < 200; x++) { const d = Math.hypot(x + 0.5 - acx, imp - y - 0.5); if (d < r0 || d >= r1) continue; const a = Math.atan2(imp - y - 0.5, x + 0.5 - acx) * 180 / Math.PI; if (a < brk(Math.round(d))) continue;
      const jt = (a % 9) < 0.9; T.px(x, y, at(TU, 3 + (d >= r1 - 1.5 ? 1 : d < r0 + 1.5 ? -1 : 0) + (jt ? -1.4 : 0) + (pn(x, y, 8, 6, 3) > 0.7 ? -0.4 : 0))); }
    // the fall: a heap of cut blocks at its angle of repose under where the crossing came down (scree at its toe, voids under the blocks), the fallen column lying
    // in drums in front of it, the stump of its fellow still standing beyond; all the columns warm grey peperino, the moon's cold only on their upper edges
    K.blockHeap(T, 236, yb, 196, 78, { seed: 83, b: 2.6 }); K.blockHeap(T, 336, yb, 44, 14, { seed: 89, b: 2.4 });
    fallenColumn(T, 132, yb - 2, 132, 22, { drum: 33 }); for (let y = yb - 24; y < yb - 2; y++) { const e = Math.round(4 * hash(y >> 1, 3, 7)); for (let x = 264; x < 264 + e; x++) T.px(x, y, at(PP, 2)); T.px(264 + e, y, Dp[0]); }
    for (let y = yb - 70; y < yb; y++) for (let x = 300; x < 326; x++) { const u = (x - 300) / 25; T.px(x, y, at(PP, x === 325 ? 6 : 2.6 + (u > 0.7 ? 1 : u > 0.45 ? 0.4 : u < 0.18 ? -1 : 0) + ((x - 300) % 5 === 2 && u > 0.15 && u < 0.85 ? -0.5 : 0))); }
    for (let x = 296; x < 330; x++) for (let y = yb - 8; y < yb; y++) T.px(x, y, at(PP, y === yb - 8 ? 6 : 3 - (x === 296 ? 1 : 0))); for (let x = 300; x < 326; x++) { const t = yb - 70 - Math.round(4 * hash(x >> 2, 1, 9)); for (let y = t; y < yb - 70; y++) T.px(x, y, at(PP, 2)); T.px(x, t, at(PP, 6)); }
    K.peperino(T, 120, yb - 80, 340, yb);
    // the broken crown held up: a NEEDLE beam under the arch's broken edge, packed tight to the soffit with folding wedges and blocks, a raking shore under it to
    // a sole plate on the floor clear of the heap (no frame, no knee braces)
    const xB = acx + Math.round(Math.cos(brk(83) * Math.PI / 180) * r0) + 2, soff = (x) => Math.round(imp - Math.sqrt(Math.max(0, r0 * r0 - (x + 0.5 - acx) ** 2))), bY = soff(xB - 12) + 1;
    for (let x = xB - 13; x < xB - 2; x++) for (let y = soff(x) + 1; y < bY - 2; y++) T.px(x, y, at(Wd, 2 + (y === soff(x) + 1 ? -1 : 0) + ((x - xB) % 5 === 0 ? -0.8 : 0)));
    K.needleShore(T, xB, bY, yb, 18, { dir: 1, shores: [[0.75, 0.1]], w: 8, h: 8 }); }) },
  { k: 'osb_pilgrim_shrine', title: "The pilgrims' shrine", paint: () => mk(224, 214, (T, W, H) => { const yb = H - 2, cx = W / 2, ys = 96, r = 46;
    K.tufa(T, 4, 6, W - 4, yb, { b: 3, seed: 91, ref: yb, damp: 12 });
    const has = K.plaster(T, 10, 16, W - 10, yb - 4, { seed: 93, keep: 0.34, b: 2.4 }); K.graffiti(T, 14, 22, W - 14, yb - 30, { seed: 95, n: 60, b: 3.4 });
    K.cut(T, K.archHole(cx, ys, r, yb - 34), cx - r - 1, ys - r - 1, cx + r + 1, yb - 34, { b: 3, fill: (x, y, e) => e === 'soffit' ? at(TU, 1) : e === 'reveal' ? at(TU, 2) : e === 'sill' ? at(TU, 4) : at(TU, 1.4 + (pn(x, y, 16, 8, 3) > 0.7 ? 0.5 : 0)) });
    const inN = (x, y) => Math.hypot(x + 0.5 - cx, Math.max(0, ys - y)) < r - 6 && y < yb - 40 && (pn(x, y, 24, 16, 9) * 0.8 + pn(x, y, 4, 3, 8) * 0.2) > 0.22 + Math.max(0, (y - (yb - 62)) / 22);
    for (let y = 0; y < yb; y++) for (let x = cx - r; x < cx + r; x++) if (inN(x, y)) T.px(x, y, at(PL, 1.6 + (!inN(x, y - 1) || !inN(x + 1, y) ? 1 : 0) - (!inN(x, y + 1) || !inN(x - 1, y) ? 1 : 0)));
    K.frameLine(T, cx - 30, ys - 34, cx + 30, yb - 46, inN, Rb[1]); K.bigDove(T, cx - 7, ys - 26, 1, inN); for (let y = ys - 10; y < ys + 26; y++) for (const x of [cx, cx + 1]) if (inN(x, y)) T.px(x, y, at(Rb, x > cx ? 2 : 1.4)); for (let x = cx - 10; x <= cx + 11; x++) for (const y of [ys + 2, ys + 3]) if (inN(x, y)) T.px(x, y, at(Rb, y > ys + 2 ? 1.4 : 2));
    for (let x = cx - r - 8; x < cx + r + 8; x++) { T.px(x, yb - 34, at(OS, 4.4)); for (let y = yb - 33; y < yb - 29; y++) T.px(x, y, at(OS, 3 - (y === yb - 30 ? 1.2 : 0))); }
    for (let y = yb - 29; y < yb; y++) for (let x = cx - 26; x < cx + 26; x++) T.px(x, y, at(TU, 3 + (x === cx + 25 ? 0.6 : 0) - (x === cx - 26 ? 1 : 0)));
    K.lamp(T, cx - 14, yb - 35, { lit: false }); K.lamp(T, cx + 16, yb - 35, { lit: false }); K.lampNiche(T, cx + r + 22, yb - 74, {});
    // ex-voto PLAQUES, framed, 8..12 px, each on its nail: a tin heart, a clay eye or limb in relief, or a lettered tablet; dull metal and clay, never gold
    const oval = (x, y) => ((x + 0.5 - cx) / 84) ** 2 + ((y + 0.5 - (ys + 14)) / 84) ** 2 < 1;
    const plaque = (x, y, k) => { const w = 8 + Math.floor(k * 5), h = 7 + Math.floor(hash(x, y, 9) * 4), fr = k < 0.5 ? Wd : OS, pan = k < 0.3 ? Ir : k < 0.65 ? OS : Bt; T.px(x + (w >> 1), y - 2, Ir[2]); T.px(x + (w >> 1), y - 1, Ir[1]);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const edge = i === 0 || j === 0 || i === w - 1 || j === h - 1; T.px(x + i, y + j, edge ? at(fr, (fr === Wd ? 2 : 3) + (j === 0 || i === w - 1 ? 1 : -0.4)) : at(pan, 2 + (j === 1 ? 0.6 : 0))); }
      const mx = x + (w >> 1) - 1, my = y + (h >> 1) - 1; if (k < 0.3) { for (const [i, j] of [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [1, 2]]) T.px(mx + i, my + j, at(pan, 3.4)); } else if (k < 0.65) { T.hline(mx - 1, mx + 3, my + 1, at(pan, 1)); T.px(mx + 1, my, at(pan, 1)); T.px(mx + 1, my + 2, at(pan, 1)); } else { T.vline(mx + 1, my - 1, my + 2, at(pan, 3.4)); T.hline(mx, mx + 2, my + 2, at(pan, 3.4)); } };
    const placed = [[cx + r + 16, yb - 90]]; for (let i = 0; i < 40 && placed.length < 10; i++) { const x = 20 + Math.floor(hash(i, 1, 97) * (W - 52)), y = 30 + Math.floor(hash(i, 2, 97) * 110); if (Math.abs(x + 6 - cx) < r + 10 && y > ys - r - 14) continue; if (!oval(x, y) || !oval(x + 12, y + 10)) continue; if (placed.some(([px, py]) => Math.abs(px - x) < 16 && Math.abs(py - y) < 14)) continue; placed.push([x, y]); plaque(x, y, hash(i, 3, 97)); }
    const hole = K.archHole(cx, ys, r + 2, yb); K.trim(T, (x, y) => (oval(x, y) && has(x, y)) || hole(x, y) || (y >= yb - 34 && Math.abs(x + 0.5 - cx) < r + 8) || (Math.abs(x + 0.5 - (cx + r + 22)) < 8 && y > yb - 92 && y < yb - 72), { w: 8, seed: 91 }); }, { outline: false }) },
];
