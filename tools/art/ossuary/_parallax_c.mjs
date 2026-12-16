// Ossuary Catacombs parallax, part C (roster in _parallax_a.mjs): the pilgrims' chapel, the shored gallery, the bone rows of the deep end, the deep galleries.
import * as P from './_parallax_kit.mjs';
const { K, W, room, floor, vaultBand, deepGallery, at, hash, hx, pn, bayer, fog, TU, BN, BW, OS, PL, Dp, Mi, Rb, Cp, Wd, Ir, Bz, Mb, Fl } = P;

// an ex-voto plaque hung on a nail: a small tin heart, a clay foot or eye, a lettered tablet (dull metals and clay, never gold)
const exvoto = (B, x, y, k) => { B.px(x + 2, y - 2, Ir[2]); if (k < 0.35) { for (const [i, j, t] of [[0, 0, 2], [1, 0, 3], [3, 0, 2], [4, 0, 3], [0, 1, 2], [1, 1, 2], [2, 1, 3], [3, 1, 3], [4, 1, 3], [1, 2, 2], [2, 2, 2], [3, 2, 3], [2, 3, 1]]) B.px(x + i, y + j, at(Ir, t)); }
  else if (k < 0.7) { B.rect(x, y, 6, 5, OS[3]); B.hline(x, x + 5, y, OS[4]); B.hline(x + 1, x + 4, y + 2, OS[2]); B.vline(x + 5, y + 1, y + 4, OS[4]); } else { B.rect(x, y, 4, 6, at(K.Bt, 2)); B.rect(x, y + 4, 6, 2, at(K.Bt, 2)); B.px(x + 3, y, K.Bt[3]); } };
// 11: the pilgrims' chapel: a rock-cut apse with its altar block and slab, the plaster scratched all over with names and crosses, ex-voto plaques, lamps in niches
const pilgrimChapel = room(240, (c, H) => { const yf = H - 8;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 53, ref: yf, damp: 12 }); vaultBand(B, 18);
    const has0 = K.plaster(B, 120, 24, 400, yf - 2, { seed: 5, keep: 0.3, b: 2.4 }); K.graffiti(B, 124, 40, 396, yf - 30, { seed: 9, n: 60, b: 3.4 });
    // the apse: a deep round-headed recess, its half-dome's shadow at the crown, the altar block and slab before its back wall
    const ys = 104, hw = 54; K.cut(B, K.archHole(256, ys, hw, yf), 200, ys - hw - 1, 312, yf, { b: 3, fill: (x, y, e) => { const d = Math.hypot(x + 0.5 - 256, Math.max(0, ys - y)); if (e === 'soffit' || (y < ys && d > hw - 6)) return at(TU, 1); const hp = K.pn(x, y, 16, 12, 7) > 0.3; return hp ? at(PL, 2 + (x > 290 ? 0.6 : 0) + (y < ys - 20 ? -0.6 : 0)) : at(TU, 2); } });
    K.graffiti(B, 210, 80, 300, yf - 40, { seed: 13, n: 30, b: 4 }); for (const [x, y] of [[236, 74], [272, 70]]) { B.vline(x + 2, y, y + 9, at(PL, 4)); B.hline(x, x + 4, y + 3, at(PL, 4)); }
    for (let y = yf - 28; y < yf; y++) for (let x = 232; x < 280; x++) B.px(x, y, at(TU, 3 + (y === yf - 28 ? 1 : 0) + (x === 279 ? 0.6 : 0) - (x === 232 ? 1 : 0)));
    for (let y = yf - 33; y < yf - 28; y++) for (let x = 226; x < 286; x++) B.px(x, y, at(OS, 3.4 + (y === yf - 33 ? 1 : 0) - (y === yf - 29 ? 1.2 : 0) + (x === 285 ? 0.5 : 0)));
    K.lamp(B, 244, yf - 34, { dim: false }); K.lamp(B, 268, yf - 34, { dim: true, lit: false });
    for (let i = 0; i < 26; i++) { const x = 126 + Math.floor(hash(i, 1, 21) * 270), y = 50 + Math.floor(hash(i, 2, 21) * 70); if (x > 196 && x < 316) continue; exvoto(B, x, y, hash(i, 3, 21)); }
    for (const x of [150, 362]) K.lampNiche(B, x, yf - 74, { w: 10, h: 13, lit: true }); for (const x of [40, 470]) K.lampNiche(B, x, yf - 80, { w: 10, h: 13, lit: false });
    K.arcosolium(B, 60, yf, 60, 96, { seed: 19 }); K.arcosolium(B, 456, yf, 64, 100, { seed: 23, motif: 'doves' }); K.lampNiche(B, 412, yf - 70, { w: 10, h: 13, lit: false });
    floor(B, yf, H); });
});
// 12: a gallery shored with timber: square posts on sole plates, cap beams hard under the rock with wedges, knee braces; the tufa bulging and cracked between frames
const shoredGallery = room(224, (c, H) => { const yf = H - 8;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 59, ref: yf, damp: 10 }); vaultBand(B, 20, { b: 1.6 });
    // LAGGING: planks laid flat against the bad rock behind the frames (staggered joints, nail heads, one sprung with the tufa spilling through), the rock bulging between
    const lag = (x0, x1, y0, y1, sd) => { for (let y = y0, r = 0; y < y1; y += 7, r++) { let x = x0 - Math.floor(hash(r, 1, sd) * 20), i = 0; while (x < x1) { const l = 26 + Math.floor(hash(i, r, sd) * 30), sprung = hash(i, r, sd + 1) > 0.9;
        for (let j = 0; j < 6; j++) for (let k = Math.max(x, x0); k < Math.min(x + l, x1); k++) { if (sprung && j > 2 && k > x + 6 && k < x + l - 6) { B.px(k, y + j, at(TU, 1 + (hash(k >> 1, j, 3) > 0.5 ? 1.4 : 0))); continue; } B.px(k, y + j, at(Wd, 2 + (j === 0 ? 1 : j === 5 ? -1 : 0) + (k === x + l - 1 ? -1.2 : 0) + (j === 3 && P.pn(k, y, 8, 1, sd) > 0.72 ? -0.6 : 0))); }
        for (const nx of [x + 3, x + l - 4]) if (nx >= x0 && nx < x1) B.px(nx, y + 2, Ir[3]); x += l + 1; i++; } for (let k = x0; k < x1; k++) B.px(k, y + 6, hash(k >> 3, r, sd + 2) > 0.3 ? at(Wd, 0.6) : at(TU, 1)); } };
    lag(34, 100, 27, yf - 20, 1); lag(266, 370, 27, yf - 40, 2); lag(398, 480, 27, 120, 3); K.rubble(B, 318, yf, 40, 14, { seed: 7, cs: 5 });
    // cracks running from the vault down where the shoring holds it
    for (const [x0, cs] of [[96, 3], [214, 4], [372, 5], [470, 6]]) { let cx = x0, cy = 22; for (let k = 0; k < 34 + cs * 4; k++) { B.px(cx, cy, at(TU, 0)); B.px(cx - 1, cy, at(TU, 4)); cy++; if (hash(k, cs, 5) > 0.6) cx += hash(k, cs, 6) > 0.5 ? 1 : -1; } }
    // the shoring, three kinds and never two alike: a cap-beam frame with knee braces, a lone raking shore, a timber crib built up to a head beam, a wide split frame
    const frame = (x, w, o = {}) => { K.beam(B, x - 8, x + w + 8, 20, 7); for (let xx = x - 6; xx < x + w + 6; xx += 5) B.rect(xx, 16, 4, 4, at(Wd, 1.6 + (xx & 4 ? 0.5 : 0)));
      for (const wx of [x - 2, x + Math.round(w / 2) - 2, x + w - 6]) B.rect(wx, 18, 4, 2, Wd[3]);
      K.post(B, x - 4, 27, yf - 3, 8, { split: o.split }); K.post(B, x + w - 4, 27, yf - 3, 8); B.rect(x - 8, yf - 3, 16, 3, at(Wd, 1.5)); B.rect(x + w - 8, yf - 3, 16, 3, at(Wd, 1.5));
      K.brace(B, x + 4, 46, x + 16, 29, 3); K.brace(B, x + w - 4, 46, x + w - 16, 29, 3); };
    frame(40, 52); frame(272, 88, { split: true }); B.rect(318, 96, 3, 2, Ir[2]); B.vline(320, 98, 104, Ir[1]); K.lamp(B, 321, 110, { dim: false });
    K.brace(B, 150, yf - 4, 192, 28, 6); for (let y = 22; y < 28; y++) for (let x = 184; x < 202; x++) B.px(x, y, at(Wd, 2 + (y === 22 ? 1 : 0)));
    for (let x = 140; x < 166; x++) for (let y = yf - 4; y < yf; y++) B.px(x, y, at(Wd, 2 + (y === yf - 4 ? 1 : 0) - (x === 140 ? 1 : 0))); for (let j = 0; j < 4; j++) for (let i = 0; i <= j; i++) B.px(167 + i, yf - 4 + j, at(Wd, 2.6));
    const cx0 = 410, cw = 56; K.beam(B, cx0 - 14, cx0 + cw + 14, 20, 7); K.post(B, cx0 + cw / 2 - 5, 27, yf - 50, 10); for (let k = 0, y = yf - 3; y > yf - 52; k++, y -= 6) { if (k % 2 === 0) for (let j = 0; j < 6; j++) for (let x = cx0; x < cx0 + cw; x++) B.px(x, y - 6 + j, at(Wd, 2 + (j === 0 ? 1 : j === 5 ? -1 : 0) + (x === cx0 + cw - 1 ? 0.5 : 0) + (j === 3 && pn(x, y, 8, 1, 4) > 0.7 ? -0.7 : 0)));
      else { for (let j = 0; j < 6; j++) for (let x = cx0 + 6; x < cx0 + cw - 6; x++) B.px(x, y - 6 + j, at(TU, 0.6 + (hash(x >> 2, (y >> 1) + j, 7) > 0.6 ? 0.8 : 0))); for (const ex of [cx0, cx0 + cw - 6]) for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) B.px(ex + i, y - 6 + j, at(Wd, (i === 0 || j === 5 ? 1.4 : 2.8) + ((i === 2 || i === 3) && (j === 2 || j === 3) ? -0.8 : 0))); } }
    floor(B, yf, H); });
});
// 13: the deep end's wall: knuckle-end courses between bands of long bones laid side-on, skull bands, an arched recess of bone in every bay, each holding its own dead
const boneRows = room(208, (c, H) => { const yf = H - 8;
  c.layer(0, (B) => { K.boneCourses(B, 0, 0, W, yf - 18, { seed: 71, ref: yf - 18, period: W, soot: 0.25, v: -0.3, bands: [] }); K.boneStack(B, 0, yf - 18, W, yf, { th: 6, bl: 18, v: -0.6, R: BW });
    K.skullBand(B, 0, W, 152, { s: 'm', seed: 73, period: W, R: BW }); K.boneStack(B, 0, 162, W, 168, { th: 6, bl: 22, v: 0.2, R: BW });
    [64, 192, 320, 448].forEach((x, i) => { K.cut(B, K.archHole(x, 84, 22, 150), x - 23, 60, x + 23, 150, { R: BW, b: 4, fill: (xx, y, e) => e === 'soffit' ? BW[0] : at(BW, e === 'reveal' ? 2 : 1) }); K.boneArch(B, x, 84, 22, 8, { key: true, R: BW, v: 0.8 });
      if (i === 0) { for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - r; k++) K.skull(B, x - 16 + r * 4 + k * 8, 148 - (r + 1) * 9, 'm', { v: -0.8, R: BW }); }
      else if (i === 1) { for (let r = 0; r < 7; r++) K.longBone(B, x - 17, 146 - r * 5, x + 17, 146 - r * 5, { v: -0.7 - (r % 2) * 0.4, R: BW }); K.skull(B, x - 4, 102, 'm', { v: -0.6, R: BW }); }
      else if (i === 2) { K.longBone(B, x, 146, x, 92, { v: -0.5, R: BW }); K.longBone(B, x - 13, 106, x + 13, 106, { v: -0.5, R: BW }); }
      else { K.ossuary(B, x - 13, 149, 26, 18, { v: -0.5 }); K.skull(B, x - 4, 122, 'm', { v: -1, R: BW }); } });
    for (const x of [0, 128, 256, 384]) { for (let y = 20; y < 150; y++) { B.px(x - 1, y, BW[1]); B.px(x, y, BW[1]); } }
    for (let x = 0; x < W; x++) for (let y = yf; y < H; y++) B.px(x, y, at(TU, y === yf ? 3 : 2 - (y > yf + 3 ? 1 : 0))); });
});
// 14: the farthest layer: galleries opening on galleries in the dark, an upper gallery's mouths over a lower's, tier behind tier, one thin shaft far off
const deepGalleries = room(256, (c, H) => { const yf = H - 6;
  c.layer(0.5, (B) => { K.tufa(B, 0, 0, W, H, { b: 2.6, seed: 83, ref: yf, picks: 0.5 }); vaultBand(B, 14, { b: 1.4, luc: [[300, 10]] });
    for (const [cx, w, h, k] of [[60, 52, 76, 'round'], [190, 44, 70, 'segment'], [330, 56, 84, 'round'], [450, 40, 66, 'flat']]) K.mouth(B, cx, yf, w, h, { kind: k, b: 2.6, deep: deepGallery({ seed: cx, far: true, fog: 0.55, b: 1.4 }) });
    // the upper gallery: a ledge of rock and its own row of mouths
    for (let x = 0; x < W; x++) { B.px(x, 118, at(TU, 4)); B.px(x, 119, at(TU, 3)); B.px(x, 120, at(TU, 1)); }
    for (const [cx, w, h] of [[120, 40, 64], [256, 36, 58], [400, 44, 66]]) K.mouth(B, cx, 118, w, h, { kind: 'round', b: 2.6, deep: deepGallery({ seed: cx + 1, fog: 0.6, b: 1.2, loc: false }) });
    K.shaft(B, 300, 14, yf, 6, { k: 0.6, rays: [[-0.3, 1], [0.3, 1]] }); floor(B, yf, H, { b: 2 }); });
}, { tone: Dp[0] });

export const ITEMS = [
  { k: 'par_pilgrim_chapel', title: "The pilgrims' chapel", paint: pilgrimChapel },
  { k: 'par_shored_gallery', title: 'A gallery shored with timber', paint: shoredGallery },
  { k: 'par_bone_rows', title: "The deep end's bone rows", paint: boneRows },
  { k: 'par_deep_galleries', title: 'Galleries on galleries in the dark', paint: deepGalleries },
];
