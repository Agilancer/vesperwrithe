// Ossuary Catacombs parallax, part C (roster in _parallax_a.mjs): the pilgrims' chapel, the shored gallery, the bone rows of the deep end, the deep galleries.
import * as P from './_parallax_kit.mjs';
const { K, W, room, floor, vaultBand, deepGallery, at, hash, hx, pn, bayer, fog, TU, BN, BW, OS, PL, Dp, Mi, Rb, Cp, Wd, Ir, Bz, Mb, Fl } = P;

// an ex-voto plaque hung on a nail: a small tin heart, a clay foot or eye, a lettered tablet (dull metals and clay, never gold)
const exvoto = (B, x, y, k) => { B.px(x + 2, y - 2, Ir[2]); if (k < 0.35) { for (const [i, j, t] of [[0, 0, 2], [1, 0, 3], [3, 0, 2], [4, 0, 3], [0, 1, 2], [1, 1, 2], [2, 1, 3], [3, 1, 3], [4, 1, 3], [1, 2, 2], [2, 2, 2], [3, 2, 3], [2, 3, 1]]) B.px(x + i, y + j, at(Ir, t)); }
  else if (k < 0.7) { B.rect(x, y, 6, 5, OS[3]); B.hline(x, x + 5, y, OS[4]); B.hline(x + 1, x + 4, y + 2, OS[2]); B.vline(x + 5, y + 1, y + 4, OS[4]); } else { B.rect(x, y, 4, 6, at(K.Bt, 2)); B.rect(x, y + 4, 6, 2, at(K.Bt, 2)); B.px(x + 3, y, K.Bt[3]); } };
// the chapel's LOSSES: flakes of the coat broken away along straight-ish lines (5..7 sided, wider than tall), few and small high up,
// more and bigger toward the damp foot; none on the dado's ruled top, so that stays straight. A map over the strip (wraps in x).
function chapelLosses(H, yf, sd) { const m = new Uint8Array(W * H), top = yf - 44, line = yf - 40;
  const flake = (cx, cy, rx, ry, k) => { const n = 5 + Math.floor(hash(k, 4, sd) * 3), pts = [];
    for (let q = 0; q < n; q++) { const a = (q + (hash(k, q, sd + 1) - 0.5) * 0.6) / n * 6.2832, r = 0.62 + hash(q, k, sd + 2) * 0.38; pts.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]); }
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { let c = false;
      for (let i = 0, j = n - 1; i < n; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y + 0.5) !== (yj > y + 0.5) && x + 0.5 < (xj - xi) * (y + 0.5 - yi) / (yj - yi) + xi) c = !c; }
      if (c && y >= 20 && y < yf - 2 && Math.abs(y - line) > 2) m[y * W + (((x % W) + W) % W)] = 1; } };
  for (let k = 0; k < 64; k++) { const v = Math.sqrt(hash(k, 2, sd)), cy = 24 + v * (top - 30), rx = 3 + hash(k, 3, sd) ** 2 * (5 + v * 12), ry = rx * (0.42 + hash(k, 5, sd) * 0.3);
    if (cy + ry > top) continue; flake(hash(k, 1, sd) * W, cy, rx, ry, k); }
  for (let k = 64; k < 80; k++) { const ry = 2 + hash(k, 5, sd) * 3, cy = yf - 4 - hash(k, 2, sd) * 22; flake(hash(k, 1, sd) * W, cy, 4 + hash(k, 3, sd) * 9, ry, k); }   // the dado's foot, where the damp rises
  return (x, y) => y >= 0 && y < H && m[y * W + (((x % W) + W) % W)] === 1; }

// 11: the pilgrims' chapel (NEAR BAND): the whole chapel LIMEWASHED over its red tuff, one coat gone grey with smoke (two close values), flaking worst at the damp foot
// and scratched all over with names and crosses; every loss shows the tuff through a flake with its edges, as on os_pilgrim_plaster (the coat's lip lit where it
// faces the upper right, a 1 px shadow cast into the loss under its upper and east rims, the coarse coat showing in broken lengths there); a dull red-ochre dado
// with a straight top ruled off by a 1 px oxblood line; a rock-cut apse with its altar block and slab; ex-voto plaques on nails; lamps in niches; Daniel between
// the lions in one arcosolium, doves in another
const pilgrimChapel = room(240, (c, H) => { const yf = H - 8, R = P.RPL;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 2.6, seed: 53, ref: yf, damp: 12, R: P.RPT }); P.vaultOf(B, 18, P.RPT, { b: 2, seed: 89 });
    const lost = chapelLosses(H, yf, 5), dado = yf - 40;
    // the smoke of the lamps has darkened the upper wall a close step: a wavering line along the wall, dipping in a tongue of soot to each lit lamp
    const sootY = (x) => { let y = 64 + pn(x, 0, 64, 8, 63) * 16; for (const lx of [150, 362]) { const t = Math.min(Math.abs(x - lx), W - Math.abs(x - lx)) / 13; if (t < 1) y = Math.max(y, y + (yf - 86 - y) * Math.sqrt(1 - t * t) + (hash(x >> 1, lx, 65) < 0.35 ? -2 : 0)); } return y; };
    for (let y = 18; y < yf - 2; y++) for (let x = 0; x < W; x++) { const d = y > dado;
      if (lost(x, y)) { const sh = !lost(x, y - 1) || !lost(x + 1, y) || !lost(x + 1, y - 1); if (sh || d) B.px(x, y, K.lit(B.get(x, y), (sh ? -1 : 0) + (d ? -1 : 0))); continue; }   // the tuff, shadowed under the coat (wet in the dado)
      const lip = lost(x, y - 1) || lost(x + 1, y), rim = !lip && (lost(x, y + 1) || lost(x - 1, y)) && hash(x >> 1, y >> 1, 61) < 0.65;
      const g = y < sootY(x) + (hash(x >> 2, y >> 3, 64) < 0.2 ? 1 : 0);
      B.px(x, y, y === dado ? Cp[1] : rim ? K.Dt[2] : d ? (lip ? K.Bt[3] : g ? K.Ru[1] : K.Bt[2]) : lip ? K.Gb[1] : g ? K.Gb[0] : K.Lm[0]); }
    K.graffiti(B, 4, 30, W - 8, yf - 46, { seed: 9, n: 140, b: 1, R });
    // the apse: a deep round-headed recess, its half-dome's shadow at the crown, the altar block and slab before its back wall
    const ys = 104, hw = 54; K.cut(B, K.archHole(256, ys, hw, yf), 200, ys - hw - 1, 312, yf, { b: 3, R: P.RPT, fill: (x, y, e) => { const d = Math.hypot(x + 0.5 - 256, Math.max(0, ys - y)); if (e === 'soffit' || (y < ys && d > hw - 6)) return at(P.RPT, 1); if (lost(x, y)) return !lost(x, y - 1) || !lost(x + 1, y) ? at(P.RPT, 1) : at(P.RPT, 2);
      return lost(x, y - 1) || lost(x + 1, y) ? K.Lm[0] : y < ys - 20 ? K.Ea[3] : K.Gb[0]; } });
    K.graffiti(B, 210, 80, 300, yf - 40, { seed: 13, n: 30, b: 3, R }); for (const [x, y] of [[236, 74], [272, 70]]) { B.vline(x + 2, y, y + 9, at(R, 3)); B.hline(x, x + 4, y + 3, at(R, 3)); }
    for (let y = yf - 28; y < yf; y++) for (let x = 232; x < 280; x++) B.px(x, y, at(P.RPT, 3 + (y === yf - 28 ? 1 : 0) + (x === 279 ? 0.6 : 0) - (x === 232 ? 1 : 0)));
    for (let y = yf - 33; y < yf - 28; y++) for (let x = 226; x < 286; x++) B.px(x, y, at(OS, 3.4 + (y === yf - 33 ? 1 : 0) - (y === yf - 29 ? 1.2 : 0) + (x === 285 ? 0.5 : 0)));
    K.lamp(B, 244, yf - 34, { dim: false }); K.lamp(B, 268, yf - 34, { dim: true, lit: false });
    for (let i = 0; i < 26; i++) { const x = 126 + Math.floor(hash(i, 1, 21) * 270), y = 50 + Math.floor(hash(i, 2, 21) * 70); if (x > 196 && x < 316) continue; exvoto(B, x, y, hash(i, 3, 21)); }
    for (const x of [150, 362]) K.lampNiche(B, x, yf - 74, { w: 10, h: 13, lit: true, R: P.RPT, b: 3 }); for (const x of [40, 470]) K.lampNiche(B, x, yf - 80, { w: 10, h: 13, lit: false, R: P.RPT, b: 3 });
    K.arcosolium(B, 60, yf, 62, 96, { seed: 19, lun: 'daniel', arch: 'round', front: 'tabula', R: P.RPT, b: 3 }); K.arcosolium(B, 456, yf, 64, 100, { seed: 23, lun: 'doves', arch: 'segment', front: 'painted', R: P.RPT, b: 3 }); K.lampNiche(B, 412, yf - 70, { w: 10, h: 13, lit: false, R: P.RPT, b: 3 });
    P.floorOf(B, yf, H, P.RPT, { b: 3 }); });
});
// 12: a gallery shored with timber: square posts on sole plates, cap beams hard under the rock with wedges, knee braces; the tufa bulging and cracked between frames
const shoredGallery = room(224, (c, H) => { const yf = H - 8;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 3, seed: 59, ref: yf, damp: 10, R: P.RCO }); P.vaultOf(B, 20, P.RCO, { b: 2.4, seed: 91 });
    // the whole gallery is TIMBERED: poling boards laid flat against the bad rock from the vault to the floor, a few gone where the tufa bulges through
    P.boards(B, 27, yf - 2, { seed: 59, gaps: 0.06 });
    // LAGGING: planks laid flat against the bad rock behind the frames (staggered joints, nail heads, one sprung with the tufa spilling through), the rock bulging between
    const lag = (x0, x1, y0, y1, sd) => { for (let y = y0, r = 0; y < y1; y += 7, r++) { let x = x0 - Math.floor(hash(r, 1, sd) * 20), i = 0; while (x < x1) { const l = 26 + Math.floor(hash(i, r, sd) * 30), sprung = hash(i, r, sd + 1) > 0.9;
        for (let j = 0; j < 6; j++) for (let k = Math.max(x, x0); k < Math.min(x + l, x1); k++) { if (sprung && j > 2 && k > x + 6 && k < x + l - 6) { B.px(k, y + j, at(TU, 1 + (hash(k >> 1, j, 3) > 0.5 ? 1.4 : 0))); continue; } B.px(k, y + j, at(Wd, 2 + (j === 0 ? 1 : j === 5 ? -1 : 0) + (k === x + l - 1 ? -1.2 : 0) + (j === 3 && P.pn(k, y, 8, 1, sd) > 0.72 ? -0.6 : 0))); }
        for (const nx of [x + 3, x + l - 4]) if (nx >= x0 && nx < x1) B.px(nx, y + 2, Ir[3]); x += l + 1; i++; } for (let k = x0; k < x1; k++) B.px(k, y + 6, hash(k >> 3, r, sd + 2) > 0.3 ? at(Wd, 0.6) : at(TU, 1)); } };
    K.blockHeap(B, 318, yf, 44, 14, { seed: 7, R: P.RCO, b: 3.4, n: 3 });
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
// 13: the deep end's CHARNEL SHELVING: the bones stored on four tiers of shelves built of bone, each shelf a ledge of long bones laid side-on carrying the long-bone ENDS
// stacked end-out under a row of skulls; LONG-BONE PILASTERS (upright femurs bound in threes, a skull capital, a base of stacked bones) divide the bays at uneven
// spacing; over the top tier GARLAND PANELS of vertebra swags hang from pilaster to pilaster on the coursed walling. No arcade.
const BR = [Dp[0], Dp[1], P.Ea[2], P.Ea[3], P.Gb[0], P.Lm[0], P.Gb[1], P.Gb[2]]; // the deep end's bone: older, greyer and a step deeper than the chapel's
const boneRows = room(208, (c, H) => { const yf = H - 8, PILS = [18, 150, 262, 404], TIERS = [[62, 3], [104, 3], [146, 3], [188, 2]];
  c.layer(0, (B) => { K.boneCourses(B, 0, 0, W, yf, { seed: 71, ref: yf, period: W, soot: 0.25, v: -1.3 });
    // the tiers: under each shelf the bones stored end-out (courses of knuckle ends packed tight, a few fallen out), a row of skulls on top, the shelf a ledge of
    // stacked long bones with a lit lip; every tier its own seed so no two rows repeat
    TIERS.forEach(([ys, n], k) => { const y0 = ys - n * 6 - 11; for (let r = 0; r < n; r++) { let x = Math.floor(hash(r, k, 3) * 6), i = 0; while (x < W) { const w = 4 + Math.floor(hash(i, r * 7 + k, 4) * 3); if (hash(i, r * 7 + k, 5) > 0.06) K.boneEnd(B, x, y0 + 11 + r * 6, w, 5, { seed: k * 9 + r, v: -0.9 - (r === n - 1 ? 0.4 : 0) - (hash(i, r, k + 6) > 0.85 ? 0.8 : 0), R: BR }); else B.rect(x, y0 + 11 + r * 6, w, 5, BR[0]); x += w + 1; i++; } }
      K.skullBand(B, 0, W, y0, { s: 'm', seed: 73 + k * 11, period: W, R: BR, v: -0.6 - k * 0.15 });
      K.boneStack(B, 0, ys, W, ys + 6, { th: 6, bl: 20 + k * 2, v: 0.2, R: BR, seed: 30 + k }); for (let x = 0; x < W; x++) { B.px(x, ys, at(BR, 6)); B.px(x, ys + 6, BR[0]); } });
    // the garland panels over the top tier: swags of vertebrae from pilaster to pilaster, two deep, a short bone pendant at each low point
    for (let p = 0; p < PILS.length; p++) { const xa = PILS[p] + 9, xb = (p + 1 < PILS.length ? PILS[p + 1] : PILS[0] + W) - 9, span = xb - xa, n = Math.max(1, Math.round(span / 60));
      for (let k = 0; k < n; k++) { const a = xa + Math.round(k * span / n), b = xa + Math.round((k + 1) * span / n); K.garland(B, a, 22, b, 22, 9 + (k % 2) * 3, { pend: 6, v: -0.4 }); K.boneEnd(B, a - 2, 18, 5, 5, { kind: 'knob', R: BR }); } }
    // the pilasters: three upright long bones bound with a band, a skull capital, a base of stacked bones; drawn over the shelves they divide
    for (const px of PILS) { for (let y = 10; y < yf - 6; y++) B.rect(px - 7, y, 15, 1, BR[1]); for (const dx of [-5, 0, 5]) for (let s0 = 16; s0 < yf - 6; s0 += 44) K.longBone(B, px + dx, s0, px + dx, Math.min(yf - 7, s0 + 42), { v: (dx > 0 ? 0.3 : dx < 0 ? -0.6 : 0) - 0.3, R: BR });
      for (const y of [58, 100, 142, 184]) { B.rect(px - 7, y, 15, 3, at(BR, 3)); B.hline(px - 7, px + 7, y, at(BR, 5)); } K.skull(B, px - 4, 2, 'm', { R: BR, v: 0.2 }); K.boneStack(B, px - 9, yf - 6, px + 10, yf, { th: 3, bl: 10, R: BR, v: -0.2 }); }
    for (let x = 0; x < W; x++) for (let y = yf; y < H; y++) B.px(x, y, at(TU, y === yf ? 3 : 2 - (y > yf + 3 ? 1 : 0))); });
});
// the farthest dark, cooler than any near rock (the deep galleries' own ramp)
const RDG = [Dp[0], Dp[1], P.St[1], Dp[2], P.St[2], Dp[3], P.St[3], P.St[4]];
// 14: the farthest layer: galleries opening on galleries in the dark, an upper gallery's mouths over a lower's, tier behind tier
const deepGalleries = room(256, (c, H) => { const yf = H - 6;
  c.layer(0, (B) => { K.tufa(B, 0, 0, W, H, { b: 2.6, seed: 83, ref: yf, picks: 0.5, R: RDG }); P.vaultOf(B, 14, RDG, { b: 1.4, seed: 93 });
    for (const [cx, w, h, k] of [[60, 52, 76, 'round'], [190, 44, 70, 'segment'], [330, 56, 84, 'round'], [450, 40, 66, 'flat']]) K.mouth(B, cx, yf, w, h, { kind: k, b: 2.6, deep: deepGallery({ seed: cx, far: true, fog: 0.55, b: 1.4 }) });
    // the upper gallery: a ledge of rock and its own row of mouths
    for (let x = 0; x < W; x++) { B.px(x, 118, at(RDG, 4)); B.px(x, 119, at(RDG, 3)); B.px(x, 120, at(RDG, 1)); }
    for (const [cx, w, h] of [[120, 40, 64], [256, 36, 58], [400, 44, 66]]) K.mouth(B, cx, 118, w, h, { kind: 'round', b: 2.6, deep: deepGallery({ seed: cx + 1, fog: 0.6, b: 1.2, loc: false }) });
    P.floorOf(B, yf, H, RDG, { b: 2.4 }); });
}, { tone: Dp[0] });

export const ITEMS = [
  { k: 'par_pilgrim_chapel', title: "The pilgrims' chapel", paint: pilgrimChapel },
  { k: 'par_shored_gallery', title: 'A gallery shored with timber', paint: shoredGallery },
  { k: 'par_bone_rows', title: "The deep end's bone rows", paint: boneRows },
  { k: 'par_deep_galleries', title: 'Galleries on galleries in the dark', paint: deepGalleries },
];
