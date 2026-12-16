// Dukes' Row background objects, part B: the cascade fountain, the belvedere, the topiary walk, the orangery, the Duke's statue (roster in _bgobj_a.mjs).
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, Ls, Cr, DR, STU, St, Gd, Ir, Dp, Sk, Cd, Hl, Bk, Wd, Gr, Ea, Pl, Mi, Wt, Bn, YEW, BOX, Lf } = K;

// water threads falling from a lip (y0) to a water line (y1) at the given xs: 1 px strands in two cool tones, broken, a small splash where each lands
function threads(T, xs, y0, y1, sd = 3) { for (const x of xs) { for (let y = y0; y < y1; y++) { if (hash(x, (y + x * 5) >> 2, sd) > 0.84) continue; T.px(x, y, ((y + x) >> 2) % 3 === 0 ? Mi[2] : Mi[1]); } T.px(x - 1, y1 - 1, Mi[1]); T.px(x + 1, y1 - 1, Mi[2]); } }
// green-black algae under a lip where the water runs: short hanging stains a step into the grass ramp
function algae(T, x0, x1, y, len = 8, sd = 5) { for (let x = x0; x < x1; x += 2) { if (hash(x >> 1, 1, sd) > 0.55) continue; const l = 2 + Math.floor(hash(x, 2, sd) * len); for (let j = 0; j < l; j++) for (const i of [0, 1]) { const c = T.get(x + i, y + j); if (c >>> 24 && !(j > l * 0.6 && i)) T.px(x + i, y + j, j < 2 ? Gr[1] : K.Lf[2]); } } }
// tufa: lumpy grotto rock in a box, set with a few dull shells (small fans of ribs); the lumps lit upper right
function tufa(T, x0, y0, x1, y1, inside, sd = 6) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!inside(x, y)) continue; const n = K.vnoise(x / 5, y / 4, sd), m = K.vnoise((x + 3) / 5, (y - 3) / 4, sd); T.px(x, y, at(Ls, 1.2 + (n > 0.62 ? 1 : n < 0.3 ? -0.6 : 0.3) + (m < n - 0.12 ? 0.6 : 0))); }
  for (let i = 0; i < 14; i++) { const x = Math.floor(x0 + 4 + hash(i, 1, sd) * (x1 - x0 - 8)), y = Math.floor(y0 + 6 + hash(i, 2, sd) * (y1 - y0 - 10)); if (!inside(x, y) || !inside(x + 4, y + 3)) continue; for (let k = 0; k < 5; k++) T.px(x + k, y + 2 - (k === 2 ? 2 : k === 1 || k === 3 ? 1 : 0), Bn[k < 3 ? 1 : 2]); T.hline(x + 1, x + 3, y + 3, Bn[0]); T.px(x + 2, y + 1, Bn[0]); } }

// 5: the CASCADE FOUNTAIN: a rusticated grotto niche, a gilt lion mask, three scalloped basins stepping out, water falling lip to lip
export const cascadeFountain = () => mk(290, 290, (T) => { const cx = 145, yb = 289, sd = 51, nw = 112, sp = yb - 118, nt = sp - nw / 2;
  // the frontispiece: rusticated piers, the niche between them, a cornice and a segmental pediment with a scallop shell
  K.vermic(T, cx - nw / 2 - 34, nt - 12, cx + nw / 2 + 34, yb, { ch: 14, bl: 34, seed: sd, b: 2.8 });
  const inN = (x, y) => Math.abs(x + 0.5 - cx) < nw / 2 && (y >= sp || Math.hypot(x + 0.5 - cx, y + 0.5 - sp) < nw / 2);
  for (let y = nt - 8; y < yb; y++) for (let x = cx - nw / 2 - 8; x < cx + nw / 2 + 8; x++) { if (inN(x, y)) continue; const d = y >= sp ? Math.abs(x + 0.5 - cx) - nw / 2 : Math.hypot(x + 0.5 - cx, y + 0.5 - sp) - nw / 2; if (d < 0 || d > 7) continue; const a = Math.atan2(sp - y, x + 0.5 - cx), s = (a / Math.PI) * 11; T.px(x, y, at(DR, 3 + (d > 6 ? 0.8 : 0) + (x > cx ? 0.4 : -0.2) + (y < sp && Math.abs(s - Math.round(s)) < 0.12 ? -1.6 : 0))); }
  tufa(T, cx - nw / 2, nt, cx + nw / 2, yb, inN, sd);
  T.map(cx - nw / 2, nt, cx - nw / 2 + 10, yb, (c) => K.lit(c, -1));
  const yC = nt - 22; K.band(T, cx - nw / 2 - 38, cx + nw / 2 + 38, yC, 'cornice', { ov: 4, seed: sd });
  { const pw = nw + 60, r = (pw * pw / 4 + 26 * 26) / 52, yc = yC + r - 26; for (let y = yC - 28; y < yC; y++) for (let x = cx - pw / 2; x < cx + pw / 2; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - yc); if (d > r) continue; T.px(x, y, d > r - 2 ? at(DR, 4 + (x > cx ? 0.3 : 0)) : d > r - 5 ? at(DR, 3) : d > r - 6 ? at(DR, 1.5) : at(STU, 2.3)); }
    for (let k = 0; k <= 10; k++) { const a = Math.PI * (0.1 + k * 0.08); for (let t = 3; t < 17; t++) T.px(Math.round(cx + Math.cos(a) * t), Math.round(yC - 2 - Math.sin(a) * t), at(DR, k & 1 ? 3.4 : 2.2)); } T.rect(cx - 3, yC - 3, 7, 3, at(DR, 2.6)); }
  // the mask and the three basins on their brackets and stem
  const [mx, my] = K.lionMask(T, cx, nt + 34, 12);
  const b1 = sp + 4, b2 = yb - 80, b3 = yb - 36;
  for (let y = b1 + 10; y < b1 + 30; y++) { const q = (y - b1 - 10) / 20, hw = 6 - q * 4 + Math.sin(q * Math.PI) * 2; for (let x = Math.round(cx - hw); x < cx + hw; x++) T.px(x, y, at(DR, 3 + (x > cx + hw * 0.3 ? 0.8 : x < cx - hw * 0.5 ? -0.8 : 0))); }
  for (let y = b2 + 14; y < b3; y++) { const q = (y - b2 - 14) / (b3 - b2 - 14), hw = 4 + (q > 0.7 ? 3 : q < 0.15 ? 2 : Math.abs(Math.sin(q * Math.PI * 2)) * 2); for (let x = Math.round(cx - hw); x < cx + hw; x++) T.px(x, y, at(DR, 3 + (x > cx + 1 ? 0.8 : x < cx - 2 ? -0.8 : 0))); }
  // the pool: a moulded rim and a panelled front with a scalloped centre lobe
  for (let y = b3; y < yb; y++) for (let x = cx - 92; x < cx + 92; x++) { const lobe = Math.abs(x - cx) < 26 && y > b3 + 6; let t = 3 + (y === b3 ? 1.3 : y < b3 + 3 ? 0.4 : y === b3 + 3 ? -1.2 : 0) + (x >= cx + 90 ? 0.6 : x < cx - 90 ? -0.6 : 0); if (y > b3 + 6 && y < yb - 4 && (Math.abs(x - cx + 92 - 8) < 1 || Math.abs(x - cx - 92 + 9) < 1 || (y === b3 + 7 || y === yb - 5) && !lobe)) t -= 1; if (lobe && Math.hypot(x - cx, y - b3 - 6) > 26) t -= 0; if (y === yb - 1) t -= 1; T.px(x, y, at(DR, t)); }
  for (let x = cx - 89; x < cx + 89; x++) { T.px(x, b3 + 1, pn(x, 8, 4) > 0.5 ? Mi[2] : Mi[1]); T.px(x, b3 + 2, Wt[3]); }
  K.basin(T, cx, b2, 82, 16, {}); K.basin(T, cx, b1, 48, 12, {});
  // the water: the jet from the mouth, threads off the scallops of each lip into the basin below, algae under the lips
  for (let y = my; y < b1 + 1; y++) { T.px(cx - 1, y, Mi[1]); T.px(cx, y, Mi[2]); if (y > my + 3 && (y & 3) === 0) T.px(cx + 1, y, Mi[1]); }
  threads(T, [cx - 22, cx - 16, cx - 9, cx + 8, cx + 15, cx + 21], b1 + 4, b2 + 1, sd); threads(T, [cx - 39, cx - 31, cx - 24, cx - 13, cx + 12, cx + 23, cx + 30, cx + 38], b2 + 4, b3 + 1, sd + 1);
  algae(T, cx - 22, cx + 22, b1 + 12, 6, sd); algae(T, cx - 38, cx + 38, b2 + 16, 9, sd + 1); algae(T, cx - 88, cx + 88, b3 + 4, 6, sd + 2);
  K.moss(T, cx - nw / 2 - 40, yC - 32, cx + nw / 2 + 40, yC + 12, 0.12, 8);
});

// 6: the BELVEDERE: a domed rotunda of columns on a turfed mound, a flight cut into the mound, a gilt urn within, a lead dome with gilt ribs and a pineapple finial
export const belvedere = () => mk(300, 300, (T) => { const cx = 150, yb = 299, sd = 61, mh = 44, mr = 140;
  // the mound, clipped turf, and the flight cut into its face between stone cheeks
  const M = new K.Mask(T.w, T.h); for (let x = cx - mr; x < cx + mr; x++) { const q = (x + 0.5 - cx) / mr, top = Math.round(yb - mh * Math.pow(Math.max(0, 1 - q * q), 0.45)); M.rect(x, top, x + 1, yb); }
  K.clipped(T, M, cx - mr, yb - mh - 4, cx + mr, yb, { R: BOX, b: 1.4, seed: sd });
  const top0 = yb - mh, sw = 36; for (let k = 0; k < 7; k++) { const y0 = top0 + Math.round(k * mh / 7), y1 = top0 + Math.round((k + 1) * mh / 7); for (let y = y0; y < y1; y++) for (let x = cx - sw / 2; x < cx + sw / 2; x++) T.px(x, y, at(DR, 2.5 + (y === y0 ? 1.2 : y === y1 - 1 ? -1 : 0) + (x >= cx + sw / 2 - 1 ? 0.5 : 0))); }
  for (const s of [-1, 1]) for (let y = top0 - 4; y < yb; y++) for (let i = 0; i < 5; i++) { const x = s < 0 ? cx - sw / 2 - 5 + i : cx + sw / 2 + i; T.px(x, y, at(DR, 2.3 + (i === 4 ? 0.7 : i === 0 ? -0.7 : 0) + (y === top0 - 4 ? 1.2 : 0))); }
  // the stylobate: three steps, banded as a drum
  const tone = (x) => { const u = (x + 0.5 - cx) / 66; return u > 0.84 ? 0 : u > 0.15 ? 1 : u > -0.35 ? 0 : u > -0.75 ? -0.7 : -1.2; };
  let sy = top0; for (const [hw, h] of [[74, 5], [69, 5], [64, 5]]) { for (let y = sy - h; y < sy; y++) for (let x = cx - hw; x < cx + hw; x++) T.px(x, y, at(DR, 2.5 + tone(x) + (y === sy - h ? 1 : 0))); sy -= h; }
  // the interior: dark, the back columns dim, a gilt urn on a pedestal; then the four front columns at their foreshortened places
  const ch = 76, et = sy - ch; for (let y = et; y < sy; y++) for (let x = cx - 60; x < cx + 60; x++) T.px(x, y, at(Dp, y < et + 8 ? 0 : 0.9));
  for (const bx of [cx - 46, cx + 46]) for (let y = et + 4; y < sy; y++) for (let x = bx - 3; x < bx + 3; x++) T.px(x, y, at(Dp, 2 + (x === bx + 2 ? 0.7 : 0)));
  for (let y = sy - 26; y < sy; y++) for (let x = cx - 6; x < cx + 6; x++) T.px(x, y, at(DR, 1.6 + (x === cx + 5 ? 0.6 : 0) + (y === sy - 26 ? 0.6 : 0))); K.urn(T, cx, sy - 26, 16, { R: Gd, b: 1 });
  for (const a of [-1, -0.5, 0.5, 1]) { const x = cx + Math.round(Math.sin(a * Math.PI / 2) * 58), w = a === 0.5 || a === -0.5 ? 10 : 8; K.column(T, x, sy, ch, w, { gilt: true }); }
  // the entablature ring and the lead dome with gilt ribs, a little lantern and the pineapple
  for (let y = et - 12; y < et; y++) for (let x = cx - 66; x < cx + 66; x++) { const j = y - (et - 12); T.px(x, y, j === 4 ? (x % 9 === 0 ? Gd[2] : Gd[1]) : at(DR, 2.5 + tone(x) + (j === 0 ? 1 : j === 3 || j === 11 ? -1 : 0))); }
  K.castShadow(T, cx - 66, cx + 66, et, 3);
  K.dome(T, cx, et - 12, 64, 46, { ribs: 8, b: 1.7 });
  const lt = et - 12 - 46; for (let y = lt - 12; y < lt + 2; y++) for (let x = cx - 7; x < cx + 7; x++) T.px(x, y, (x === cx - 3 || x === cx + 2) && y > lt - 9 && y < lt ? Dp[0] : at(DR, 2.5 + (x > cx + 2 ? 0.8 : x < cx - 4 ? -0.7 : 0) + (y === lt - 12 ? 1 : 0)));
  K.dome(T, cx, lt - 12, 8, 6, { ribs: 4 }); K.pineapple(T, cx, lt - 17, 16, { gilt: true });
  K.moss(T, cx - 70, et - 14, cx + 70, et + 2, 0.15, 4);
});

// 7: a TOPIARY WALK: a clipped yew hedge behind sitting hounds on plinths, cones and a spiral in Versailles boxes, a raked gravel walk
export const topiaryWalk = () => mk(420, 200, (T) => { const yb = 199, g = yb - 4, sd = 71;
  for (let x = 4; x < 416; x++) for (let y = g; y < yb; y++) T.px(x, y, y === g ? St[3] : ((x * 5 + y * 3) % 9) < 3 ? St[2] : St[1]);
  const H = new K.Mask(T.w, T.h); K.hedgeMask(H, 6, 414, g, 42); K.clipped(T, H, 6, g - 50, 414, g, { b: 1.7, seed: sd, rough: 0.05 });
  const plinth = (cx, h = 26) => { for (let y = g - h; y < g; y++) for (let x = cx - 12; x < cx + 12; x++) { const j = y - (g - h); T.px(x, y, at(DR, 2.4 + (j < 2 ? 1 - j * 0.6 : j === 4 ? -1.2 : y >= g - 4 ? (y === g - 4 ? 0.8 : 0) : 0) + (x === cx + 11 ? 0.6 : x === cx - 12 ? -0.7 : 0) - (j > 4 && (x === cx - 9 || x === cx + 8) ? 0.8 : 0))); } return g - h; };
  const M = new K.Mask(T.w, T.h);
  for (const [cx, dir] of [[118, 1], [302, -1]]) { const top = plinth(cx); K.shapes.hound(M, cx - dir * 2, top, 50, 1, dir); }
  for (const cx of [42, 378]) { const top = K.tub(T, cx, g, 22, 18); K.shapes.cone(M, cx, top, 26, 66); for (let y = top - 4; y < top; y++) T.px(cx, y, Bk[2]); }
  { const cx = 210, top = K.tub(T, cx, g, 26, 22); K.shapes.spiral(M, cx, top, 32, 88, 4.5); for (let y = top - 80; y < top; y++) { T.px(cx, y, Bk[2]); T.px(cx + 1, y, Bk[3]); } }
  K.clipped(T, M, 0, 0, 420, g, { b: 2.6, seed: sd + 1, rough: 0.03 });
});

// 8: an ORANGERY: tall round-headed sashes between rusticated piers, orange trees in Versailles boxes behind the glass, a dentil cornice, a parapet of urns
export const orangery = () => mk(420, 260, (T) => { const yb = 259, x0 = 16, x1 = 404, nb = 7, bw = (x1 - x0) / nb, sd = 81, pl = 10, wh = 124, ww = 34;
  for (let y = yb - pl; y < yb; y++) for (let x = x0 - 3; x < x1 + 3; x++) T.px(x, y, at(DR, 2.9 + (y === yb - pl ? 1.2 : y === yb - 1 ? -1 : 0) + (x >= x1 + 2 ? 0.6 : 0)));
  const top = yb - pl - wh - 18; K.vermic(T, x0, top, x1, yb - pl, { ch: 10, bl: 26, seed: sd, b: 2.8, plain: true });
  for (let i = 0; i < nb; i++) { const cx = Math.round(x0 + bw * (i + 0.5)); if (i === 3) continue; const wy = yb - pl - 4 - wh;
    // the glass first: dark, the tree in its box behind it, then the bars and the sky in the upper panes
    for (let y = wy; y < yb - pl - 4; y++) for (let x = cx - ww / 2; x < cx + ww / 2; x++) { const yc = wy + ww / 2; if (y < yc && Math.hypot(x + 0.5 - cx, y + 0.5 - yc) > ww / 2) continue; T.px(x, y, at(Dp, y > yb - 40 ? 1.4 : 0.9)); }
    const tb = yb - pl - 6, tt = K.tub(T, cx, tb, 20, 18, { b: 2.4 }); for (let y = tt - 30; y < tt; y++) T.px(cx, y, Bk[2]); const Mt = new K.Mask(T.w, T.h); Mt.ell(cx, tt - 42, 13, 14); K.clipped(T, Mt, cx - 15, tt - 58, cx + 15, tt - 26, { R: BOX, b: 1.2, seed: cx });
    for (let k = 0; k < 6; k++) { const ox = cx - 9 + Math.floor(hash(k, cx, sd) * 18), oy = tt - 52 + Math.floor(hash(k, cx + 1, sd) * 20); if (Mt.get(ox, oy) && Mt.get(ox + 1, oy + 1)) { T.px(ox, oy, K.Fs[4]); T.px(ox + 1, oy, K.Fs[3]); T.px(ox, oy + 1, K.Fs[3]); T.px(ox + 1, oy + 1, K.Fs[2]); } }
    if (i === 5) for (let y = tb - 16; y < tb; y++) for (let x = cx - 12; x < cx + 12; x++) if (((x + y) & 1) === 0 && T.get(x, y) === at(Dp, 1.4)) T.px(x, y, K.Hl[2]);
    T.map(cx - ww / 2, wy, cx + ww / 2, yb - pl - 4, (c, x, y) => { const yc = wy + ww / 2; if (y < yc && Math.hypot(x + 0.5 - cx, y + 0.5 - yc) > ww / 2) return 0; return K.lit(c, -1); });
    for (let y = wy; y < wy + 30; y++) for (let x = cx - ww / 2; x < cx + ww / 2; x++) { const yc = wy + ww / 2; if (y < yc && Math.hypot(x + 0.5 - cx, y + 0.5 - yc) > ww / 2) continue; if ((Math.floor((x - cx + 17) / 7) + Math.floor((y - wy) / 10)) % 3 === 0 && x > cx) T.px(x, y, Sk[2]); }
    for (let k = 1; k < 5; k++) T.vline(cx - ww / 2 + Math.round(k * ww / 5), wy + (k === 1 || k === 4 ? 6 : 1), yb - pl - 5, DR[1]); for (let y = wy + ww / 2; y < yb - pl - 4; y += 11) T.hline(cx - ww / 2, cx + ww / 2 - 1, y, DR[1]);
    for (let k = 0; k < 20; k++) { const a = Math.PI * k / 19; T.px(Math.round(cx + Math.cos(a) * (ww / 2 - 6)), Math.round(wy + ww / 2 - Math.sin(a) * (ww / 2 - 6)), DR[1]); }
    // the arch's voussoirs and keystone in the rustication, the sill
    for (let y = wy - 8; y < wy + ww / 2; y++) for (let x = cx - ww / 2 - 7; x < cx + ww / 2 + 7; x++) { const yc = wy + ww / 2, d = Math.hypot(x + 0.5 - cx, y + 0.5 - yc); if (d < ww / 2 || d > ww / 2 + 6) continue; const a = Math.atan2(yc - y, x + 0.5 - cx), s = (a / Math.PI) * 9; T.px(x, y, at(DR, 3 + (d > ww / 2 + 5 ? 0.8 : 0) + (x > cx ? 0.3 : -0.2) + (Math.abs(s - Math.round(s)) < 0.13 ? -1.6 : 0))); }
    T.poly([[cx - 4, wy - 10], [cx + 4, wy - 10], [cx + 3, wy - 2], [cx - 3, wy - 2]], (x, y) => at(DR, 3 + (x > cx ? 0.9 : 0.2) + (y === wy - 10 ? 0.6 : 0)));
    for (let x = cx - ww / 2 - 4; x < cx + ww / 2 + 4; x++) { T.px(x, yb - pl - 4, at(DR, 4)); T.px(x, yb - pl - 3, at(DR, 3)); T.px(x, yb - pl - 2, at(DR, 1.6)); } }
  { const cx = Math.round(x0 + bw * 3.5); K.doorway(T, cx, yb - pl, { kind: 'arch', w: 42, h: 72, fan: 21, fanLit: false }); for (let k = 0; k < 2; k++) for (let y = yb - pl + k * 5; y < yb - pl + 5 + k * 5; y++) for (let x = cx - 30 - k * 6; x < cx + 30 + k * 6; x++) if (y < yb) T.px(x, y, at(DR, 3 + (y === yb - pl + k * 5 ? 1 : 0))); }
  const yC = top - 13; K.band(T, x0, x1, yC, 'dentil', { ov: 5, seed: sd }); for (let y = yC + 8; y < top; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(STU, 3 + (y === top - 1 ? -1 : 0)));
  for (let i = 0; i < nb; i++) { const cx = Math.round(x0 + bw * (i + 0.5)); for (let k = -1; k <= 1; k += 2) for (let t = 0; t < 12; t++) T.px(cx + k * t, yC + 9 + Math.round(Math.sin(t / 11 * Math.PI) * 2), t % 3 === 0 ? Gd[2] : Gd[1]); }
  K.balustrade(T, x0 - 2, x1 + 2, yC, { h: 28, n: 5, urns: 'urn', uh: 16, seed: sd });
  { const cx = Math.round(x0 + bw * 3.5), pw = 96, r = (pw * pw / 4 + 22 * 22) / 44, yc = yC + r - 22; for (let y = yC - 24; y < yC; y++) for (let x = cx - pw / 2; x < cx + pw / 2; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - yc); if (d > r) continue; T.px(x, y, d > r - 2 ? at(DR, 4) : d > r - 5 ? at(DR, 3) : d > r - 6 ? at(DR, 1.4) : at(STU, 2.4)); } K.cartouche(T, cx, yC - 10, 6); }
  K.moss(T, x0, yC - 30, x1, yC + 10, 0.1, 7);
});

// 9: the DUKE'S OWN STATUE, vain and larger than life (a deliberate 1.5 x), in dull grey stone on a tall pedestal: the full-bottomed periwig, a gilt half-mask over the
// eyes, the long coat with its great cuffs, one fist on the hip, the other on the gilt topiary shears grounded like a sword; lichen, a rain streak, a bird's mark
export const dukeStatue = () => mk(170, 330, (T) => { const cx = 85, yb = 329, sd = 91;
  for (const [hw, y0, h] of [[60, yb - 6, 6], [54, yb - 12, 6]]) for (let y = y0; y < y0 + h; y++) for (let x = cx - hw; x < cx + hw; x++) T.px(x, y, at(DR, 2.8 + (y === y0 ? 1.1 : 0) + (x >= cx + hw - 1 ? 0.5 : 0)));
  let y = yb - 12; for (let j = 0; j < 10; j++) for (let x = cx - 44 + (j > 5 ? 2 : 0); x < cx + 44 - (j > 5 ? 2 : 0); x++) T.px(x, y - 10 + j, at(DR, 3 + (j === 0 ? 1 : j === 5 ? -1.2 : 0) + (x >= cx + 42 ? 0.5 : 0))); y -= 10;
  const dt = y - 58; K.stucco(T, cx - 36, dt, cx + 36, y, { R: DR, b: 3, seed: sd }); for (let yy = dt; yy < y; yy++) { T.px(cx + 35, yy, DR[4]); T.px(cx - 36, yy, DR[2]); }
  for (let yy = dt + 6; yy < y - 6; yy++) for (const xx of [cx - 30, cx + 29]) T.px(xx, yy, DR[2]); T.hline(cx - 30, cx + 29, dt + 6, DR[2]); T.hline(cx - 30, cx + 29, y - 7, DR[4]);
  K.cartouche(T, cx, dt + 26, 9); for (const s of [-1, 1]) for (let k = 0; k <= 14; k++) { T.px(cx + s * (12 + k), dt + 18 + Math.round(Math.sin(k / 14 * Math.PI) * 6), Gd[1]); T.px(cx + s * (12 + k), dt + 17 + Math.round(Math.sin(k / 14 * Math.PI) * 6), k > 2 && k < 12 ? Gd[2] : Gd[1]); }
  for (let j = 0; j < 9; j++) for (let x = cx - 42 + (j < 4 ? 2 : 0); x < cx + 42 - (j < 4 ? 2 : 0); x++) T.px(x, dt - 9 + j, at(DR, 3 + (j === 0 ? 1.2 : j === 8 ? -1.3 : j === 3 ? -0.8 : 0) + (x >= cx + 40 ? 0.5 : 0)));
  K.castShadow(T, cx - 42, cx + 42, dt, 3);
  // the figure (all one stone): parts in a mask, carved; z orders the separation lines (a nearer part draws its line on what is behind it). Units are his own,
  // scaled 1.5: he stands turned out like a courtier, his right fist on his hip (the elbow out, the sky through the angle), his left hand on the shears
  const base = dt - 9, M = new K.Mask(T.w, T.h); for (let yy = base - 6; yy < base; yy++) for (let x = cx - 28; x < cx + 28; x++) M.set(x, yy, 9);
  const F = base - 6, s = 1.5, Y = (v) => F - v * s, X = (v) => cx + v * s, P = (pts, v) => M.poly(pts.map(([a, b2]) => [X(a), Y(b2)]), v);
  const E = (a, b2, rx, ry, v) => M.ell(X(a), Y(b2), rx * s, ry * s, v), S = (a, b2, c, d, w, v) => M.seg(X(a), Y(b2), X(c), Y(d), w, v);
  P([[-11, 0], [-3, 0], [-3, 2.4], [-8, 2.6]], 11); P([[3, 0], [12, 0], [10.5, 2.6], [4, 2.4]], 11);
  P([[-7.6, 2], [-3.6, 2], [-3.2, 9], [-3, 13], [-3.4, 19.5], [-8.4, 19.5], [-8.8, 14], [-8.2, 9]], 3); P([[3.8, 2], [7.8, 2], [8.4, 9], [9, 14], [8.6, 19.5], [3.4, 19.5], [3.2, 13], [3.4, 9]], 3);
  P([[-9, 18], [9, 18], [9.4, 27], [-9.4, 27]], 4);
  P([[-11, 50], [-3, 50], [-3.6, 36], [-6.6, 18.5], [-15.5, 18.5], [-13.6, 27], [-10, 36], [-10.6, 44]], 1); P([[11, 50], [3, 50], [3.6, 36], [6.6, 18.5], [15.5, 18.5], [13.6, 27], [10, 36], [10.6, 44]], 1);
  P([[-3.4, 49], [3.4, 49], [4, 30], [2.6, 26.5], [-2.6, 26.5], [-4, 30]], 2);
  S(-10, 47, -19.5, 39, 7, 8); S(-19.5, 39, -13.5, 33.6, 6, 8); P([[-17.8, 38.6], [-13.8, 33.4], [-10.8, 35.6], [-14.6, 40.8]], 10); E(-11, 33.4, 2, 2, 6);
  S(10.2, 47, 13.6, 37.5, 7, 8); S(13.6, 37.5, 15.8, 32, 6, 8); P([[12.4, 36], [17.8, 35.4], [17.6, 31], [13.6, 31.4]], 10); E(16.4, 29.8, 2.2, 2, 6);
  P([[-2.6, 53], [2.6, 53], [3.2, 48.5], [1.6, 44.6], [-1.6, 44.6], [-3.2, 48.5]], 5);
  P([[-4.2, 61], [-8, 64.5], [-10.4, 59], [-10.8, 51], [-9.4, 46], [-5, 45.2], [-3, 50], [-3.4, 56]], 7); P([[4.2, 61], [8, 64.5], [10, 59], [9.8, 52.5], [8.4, 49.4], [4.4, 50.4], [3.2, 56]], 7);
  E(0, 63.2, 7.6, 4.8, 7); E(-3.2, 66.4, 4.2, 2.6, 7); E(3.4, 66.6, 4, 2.4, 7);
  E(0, 57.8, 3.5, 5, 6); P([[-1.6, 53.2], [1.6, 53.2], [1.4, 51.6], [-1.4, 51.6]], 6);
  K.carve(T, M, cx - 44, base - 112, cx + 44, base, { 1: { R: St, b: 3, z: 1 }, 2: { R: St, b: 2.6, z: 0 }, 3: { R: St, b: 2.8, z: 0 }, 4: { R: St, b: 2.3, z: 0 }, 5: { R: St, b: 3.8, z: 3 }, 6: { R: St, b: 3.5, z: 5 }, 7: { R: St, b: 2.9, z: 4 }, 8: { R: St, b: 3, z: 2 }, 9: { R: St, b: 2.4, z: 0 }, 10: { R: St, b: 3.4, z: 3 }, 11: { R: St, b: 2.6, z: 1 } });
  const ix = (v) => Math.round(X(v)), iy = (v) => Math.round(Y(v)), dk = (x, y2, d = -1) => { const c = T.get(x, y2); if (c >>> 24) T.px(x, y2, K.lit(c, d)); };
  // the wig: ringlets hang in columns, each curl a lit crown over a drilled shadow, the columns staggered
  for (let yy = iy(68); yy < iy(45); yy++) for (let x = cx - 18; x < cx + 18; x++) { if (M.get(x, yy) !== 7) continue; const col = Math.floor((x - cx + 60) / 3), ph = (yy + col * 2) % 5, sub = (x - cx + 60) % 3;
    if (ph === 0 && sub !== 2) dk(x, yy, 1); else if ((ph === 3 || ph === 4) && sub === 0) dk(x, yy, -1); else if (sub === 2 && ph === 4) dk(x, yy, -1); }
  for (let yy = iy(67); yy < iy(61); yy++) dk(cx, yy, -1);
  // the face: the gilt half-mask across the eyes (its eye holes dark), the nose's shade, the mouth, a lit chin
  const my = iy(60.2); for (let x = ix(-3.4); x <= ix(3.4); x++) { T.px(x, my, Gd[2]); T.px(x, my + 1, Gd[1]); T.px(x, my + 2, x >= cx ? Gd[1] : Gd[0]); } T.px(ix(3.4) + 1, my, Gd[3]); T.px(ix(-1.6), my + 1, Dp[0]); T.px(ix(1.6), my + 1, Dp[0]); T.px(ix(-1.6) - 1, my + 1, Dp[0]);
  T.px(cx - 1, my + 3, St[1]); T.px(cx - 1, my + 4, St[1]); T.px(cx, my + 5, St[2]); T.hline(cx - 2, cx + 1, iy(55.4), St[1]); T.px(cx + 1, iy(54), St[5]);
  // the jabot's lace in falling tiers; the waistcoat's buttons; the coat's buttons down its edge and its pocket flaps; the star of his order, gilt
  for (let yy = iy(51.6); yy < iy(45.4); yy++) dk(cx - 1, yy, -1); for (const yy of [iy(50), iy(47.4)]) { dk(cx - 3, yy, -1); dk(cx + 2, yy, -1); }
  for (let yy = iy(44); yy < iy(28); yy += 4) { T.px(cx, yy, St[5]); T.px(cx - 1, yy + 1, St[1]); }
  for (let yy = iy(48); yy < iy(36); yy += 4) { T.px(ix(-4.6), yy, St[5]); T.px(ix(-4.6) - 1, yy + 1, St[1]); }
  for (const sg of [-1, 1]) { const a = ix(sg * 8.6), b2 = ix(sg * 14), y2 = iy(30); for (let x = Math.min(a, b2); x <= Math.max(a, b2); x++) { if (M.get(x, y2) !== 1) continue; dk(x, y2, 1); dk(x, y2 + 1, -1); dk(x, y2 + 2, -1); } for (let k = 0; k < 3; k++) T.px(Math.round((a + b2) / 2) + (k - 1) * 3, y2 + 3, St[1]); }
  { const sx2 = ix(6.4), sy2 = iy(42); for (const [dx, dy] of [[0, -2], [0, 2], [-2, 0], [2, 0], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]]) T.px(sx2 + dx, sy2 + dy, dx === 1 && dy === -1 ? Gd[3] : dx === 0 && dy === 0 ? Gd[2] : Gd[1]); }
  for (const [a, b2] of [[-5, 1.6], [7, 1.6]]) { T.px(ix(a), iy(b2), St[5]); T.px(ix(a) + 1, iy(b2), St[4]); }
  for (const xx of [ix(-6), ix(6.2)]) T.hline(xx - 2, xx + 2, iy(18.6), St[1]);
  // the shears, gilt: the bows above his fist, the pivot under it, two long closed blades grounded a little out from his foot
  { const fx = ix(16.4), fy = iy(29.8), gx = ix(19), gy = F - 1; T.px(fx - 2, fy - 4, Gd[1]); T.px(fx - 1, fy - 5, Gd[2]); T.px(fx, fy - 5, Gd[2]); T.px(fx + 1, fy - 4, Gd[2]); T.px(fx + 2, fy - 5, Gd[2]); T.px(fx + 3, fy - 5, Gd[3]); T.px(fx + 4, fy - 4, Gd[2]);
    const n = gy - (fy + 3); for (let i = 0; i <= n; i++) { const yy = fy + 3 + i, x = Math.round(fx + (gx - fx) * i / n), q = i / n, w = q < 0.08 ? 3 : q > 0.88 ? 1 : 2; for (let j = 0; j < w; j++) T.px(x + j - (w > 2 ? 1 : 0), yy, j === w - 1 ? Gd[2] : q > 0.5 && j === 0 ? Gd[0] : Gd[1]); }
    T.rect(fx - 1, fy + 3, 3, 2, Gd[2]); T.px(fx + 1, fy + 3, Gd[3]); }
  // neglect: a rain streak down the wig and coat, lichen on the shoulders and pedestal, a pale bird's mark on the crown of the wig
  for (let yy = iy(64); yy < iy(36); yy++) { const c = T.get(ix(-6), yy); if (c >>> 24 && WHs(c)) T.px(ix(-6), yy, K.lit(c, -1)); }
  for (const [lx, ly] of [[ix(-12.6), iy(49.4)], [ix(11.6), iy(50.2)], [ix(-6), iy(66)], [cx - 30, dt + 2], [cx + 22, dt + 44]]) { T.px(lx, ly, Gr[2]); T.px(lx + 1, ly, Gr[3]); T.px(lx, ly + 1, Gr[1]); }
  T.rect(ix(1.4), iy(68.2), 2, 2, Bn[2]); T.px(ix(1.4), iy(68.2) + 2, Bn[1]); T.px(ix(2.4), iy(66.6), Bn[1]);
});
const WHs = (c) => K.St.includes(c);

export const ITEMS = [
  { k: 'drb_cascade_fountain', title: 'A cascade fountain: a rusticated grotto niche, a gilt lion mask, three scalloped basins, water falling lip to lip', paint: cascadeFountain },
  { k: 'drb_belvedere', title: 'A belvedere: a domed rotunda of columns on a turfed mound, a flight cut into it, a gilt urn within', paint: belvedere },
  { k: 'drb_topiary_walk', title: 'A topiary walk: a clipped yew hedge, sitting hounds on plinths, cones and a spiral in Versailles boxes', paint: topiaryWalk },
  { k: 'drb_orangery', title: 'An orangery: tall round-headed sashes between rusticated piers, orange trees behind the glass, a parapet of urns', paint: orangery },
  { k: 'drb_duke_statue', title: "The Duke's own statue, vain and larger than life, in dull grey stone on a tall pedestal: periwig, gilt half-mask, the great shears", paint: dukeStatue },
];
