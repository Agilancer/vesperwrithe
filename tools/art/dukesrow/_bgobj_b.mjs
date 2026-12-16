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
  const top0 = yb - mh, sw = 36; for (let k = 0; k < 7; k++) { const y0 = top0 + Math.round(k * mh / 7), y1 = top0 + Math.round((k + 1) * mh / 7); for (let y = y0; y < y1; y++) for (let x = cx - sw / 2; x < cx + sw / 2; x++) T.px(x, y, at(DR, 3 + (y === y0 ? 1.2 : y === y1 - 1 ? -1 : 0) + (x >= cx + sw / 2 - 1 ? 0.5 : 0))); }
  for (const s of [-1, 1]) for (let y = top0 - 4; y < yb; y++) for (let i = 0; i < 5; i++) { const x = s < 0 ? cx - sw / 2 - 5 + i : cx + sw / 2 + i; T.px(x, y, at(DR, 2.8 + (i === 4 ? 0.7 : i === 0 ? -0.7 : 0) + (y === top0 - 4 ? 1.2 : 0))); }
  // the stylobate: three steps, banded as a drum
  const tone = (x) => { const u = (x + 0.5 - cx) / 66; return u > 0.84 ? 0 : u > 0.15 ? 1 : u > -0.35 ? 0 : u > -0.75 ? -0.7 : -1.2; };
  let sy = top0; for (const [hw, h] of [[74, 5], [69, 5], [64, 5]]) { for (let y = sy - h; y < sy; y++) for (let x = cx - hw; x < cx + hw; x++) T.px(x, y, at(DR, 3 + tone(x) + (y === sy - h ? 1 : 0))); sy -= h; }
  // the interior: dark, the back columns dim, a gilt urn on a pedestal; then the four front columns at their foreshortened places
  const ch = 76, et = sy - ch; for (let y = et; y < sy; y++) for (let x = cx - 60; x < cx + 60; x++) T.px(x, y, at(Dp, y < et + 8 ? 0 : 0.9));
  for (const bx of [cx - 46, cx + 46]) for (let y = et + 4; y < sy; y++) for (let x = bx - 3; x < bx + 3; x++) T.px(x, y, at(Dp, 2 + (x === bx + 2 ? 0.7 : 0)));
  for (let y = sy - 26; y < sy; y++) for (let x = cx - 6; x < cx + 6; x++) T.px(x, y, at(DR, 1.6 + (x === cx + 5 ? 0.6 : 0) + (y === sy - 26 ? 0.6 : 0))); K.urn(T, cx, sy - 26, 16, { R: Gd, b: 1 });
  for (const a of [-1, -0.5, 0.5, 1]) { const x = cx + Math.round(Math.sin(a * Math.PI / 2) * 58), w = a === 0.5 || a === -0.5 ? 10 : 8; K.column(T, x, sy, ch, w, { gilt: true }); }
  // the entablature ring and the lead dome with gilt ribs, a little lantern and the pineapple
  for (let y = et - 12; y < et; y++) for (let x = cx - 66; x < cx + 66; x++) { const j = y - (et - 12); T.px(x, y, j === 4 ? (x % 9 === 0 ? Gd[2] : Gd[1]) : at(DR, 3 + tone(x) + (j === 0 ? 1 : j === 3 || j === 11 ? -1 : 0))); }
  K.castShadow(T, cx - 66, cx + 66, et, 3);
  K.dome(T, cx, et - 12, 64, 46, { ribs: 8 });
  const lt = et - 12 - 46; for (let y = lt - 12; y < lt + 2; y++) for (let x = cx - 7; x < cx + 7; x++) T.px(x, y, (x === cx - 3 || x === cx + 2) && y > lt - 9 && y < lt ? Dp[0] : at(DR, 3 + (x > cx + 2 ? 0.8 : x < cx - 4 ? -0.7 : 0) + (y === lt - 12 ? 1 : 0)));
  K.dome(T, cx, lt - 12, 8, 6, { ribs: 4 }); K.pineapple(T, cx, lt - 17, 16, { gilt: true });
  K.moss(T, cx - 70, et - 14, cx + 70, et + 2, 0.15, 4);
});

// 7: a TOPIARY WALK: a clipped yew hedge behind sitting hounds on plinths, cones and a spiral in Versailles boxes, a raked gravel walk
export const topiaryWalk = () => mk(420, 200, (T) => { const yb = 199, g = yb - 4, sd = 71;
  for (let x = 4; x < 416; x++) for (let y = g; y < yb; y++) T.px(x, y, y === g ? St[3] : ((x * 5 + y * 3) % 9) < 3 ? St[2] : St[1]);
  const H = new K.Mask(T.w, T.h); K.hedgeMask(H, 6, 414, g, 42); K.clipped(T, H, 6, g - 50, 414, g, { b: 1.7, seed: sd, rough: 0.05 });
  const plinth = (cx, h = 26) => { for (let y = g - h; y < g; y++) for (let x = cx - 12; x < cx + 12; x++) { const j = y - (g - h); T.px(x, y, at(DR, 3 + (j < 2 ? 1 - j * 0.6 : j === 4 ? -1.2 : y >= g - 4 ? (y === g - 4 ? 0.8 : 0) : 0) + (x === cx + 11 ? 0.6 : x === cx - 12 ? -0.7 : 0) - (j > 4 && (x === cx - 9 || x === cx + 8) ? 0.8 : 0))); } return g - h; };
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
  // the figure (all one stone): parts in a mask, carved; z orders the separation lines (a nearer part draws its line on what is behind it)
  const base = dt - 9, M = new K.Mask(T.w, T.h); for (let yy = base - 6; yy < base; yy++) for (let x = cx - 26; x < cx + 26; x++) M.set(x, yy, 9);
  const F = base - 6, s = 1.5, Y = (v) => F - v * s, X = (v) => cx + v * s, P = (pts, v) => M.poly(pts.map(([a, b2]) => [X(a), Y(b2)]), v);
  P([[-9, 0], [-4, 0], [-4, 3], [-9, 2]], 3); P([[3, 0], [10, 0], [9, 3], [4, 3]], 3);
  P([[-8, 2], [-4, 2], [-3, 22], [-8, 22]], 3); P([[4, 2], [8, 2], [7, 22], [3, 22]], 3);
  P([[-10, 18], [10, 18], [12, 26], [-12, 26]], 4);
  P([[-16, 18], [-9, 21], [-8, 40], [-7, 48], [7, 48], [8, 40], [9, 21], [16, 18], [12, 34], [10, 46], [11, 52], [-11, 52], [-10, 46], [-12, 34]], 1);
  P([[-5, 22], [5, 22], [5, 46], [-5, 46]], 2); P([[-2, 46], [2, 46], [3, 50], [-3, 50]], 5);
  P([[-11, 52], [-16, 44], [-20, 36], [-14, 30], [-11, 36], [-10, 46]], 4); P([[-14, 30], [-9, 34], [-10, 28]], 6);
  P([[11, 52], [14, 42], [15, 30], [19, 30], [18, 44], [14, 54]], 4); P([[14, 30], [20, 30], [20, 27], [14, 27]], 6);
  P([[-5, 52], [5, 52], [4, 55], [-4, 55]], 5); P([[-4, 55], [4, 55], [3, 63], [-3, 63]], 6);
  P([[-4, 66], [4, 66], [8, 64], [10, 54], [11, 46], [7, 50], [-7, 50], [-11, 46], [-10, 54], [-8, 64]], 7);
  K.carve(T, M, cx - 40, base - 110, cx + 40, base, { 1: { R: St, b: 3, z: 1, fold: 13 }, 2: { R: St, b: 2.4, z: 0 }, 3: { R: St, b: 2.6, z: 0 }, 4: { R: St, b: 3, z: 2 }, 5: { R: St, b: 3.6, z: 3 }, 6: { R: St, b: 3.2, z: 3 }, 7: { R: St, b: 2.8, z: 4, fold: 5 }, 9: { R: St, b: 2.4, z: 0 } });
  // the gilt half-mask, the shears (two long blades grounded, the pivot, the loop bows at his fist), buttons, the wig's curls
  const my = Math.round(Y(60)); T.rect(X(-4) | 0, my, Math.round(8 * s), 3, Gd[1]); T.hline(X(-4) | 0, Math.round(X(4)), my, Gd[2]); T.px(Math.round(X(-2)), my + 1, Dp[0]); T.px(Math.round(X(2)), my + 1, Dp[0]); T.px(Math.round(X(3)), my, Gd[3]);
  const sx = Math.round(X(17)); for (let yy = Math.round(Y(28)); yy < F; yy++) { const q = (yy - Y(28)) / (F - Y(28)), w = q < 0.1 ? 3 : q > 0.9 ? 1 : 2; for (let i = 0; i < w; i++) T.px(sx + i - (w > 2 ? 1 : 0), yy, i === w - 1 ? Gd[2] : Gd[1]); } T.rect(sx - 1, Math.round(Y(26)), 3, 3, Gd[2]); for (const [dx, dy] of [[-3, 0], [-3, 1], [-2, -1], [3, 0], [3, 1], [2, -1]]) T.px(sx + dx, Math.round(Y(32)) + dy, Gd[1]);
  for (let k = 0; k < 5; k++) T.px(cx, Math.round(Y(46 - k * 5)), St[4]);
  for (let yy = Math.round(Y(66)); yy < Math.round(Y(50)); yy += 3) for (const s2 of [-1, 1]) { const xx = Math.round(cx + s2 * 7.5 * s); T.px(xx, yy, St[2]); T.px(xx + s2, yy + 1, St[2]); }
  // neglect: a rain streak down the wig and coat, lichen on the shoulders, a pale bird's mark on the crown of the wig
  for (let yy = Math.round(Y(64)); yy < Math.round(Y(36)); yy++) { const c = T.get(cx - 6, yy); if (c >>> 24 && WHs(c)) T.px(cx - 6, yy, K.lit(c, -1)); }
  for (const [lx, ly] of [[X(-13), Y(50)], [X(12), Y(51)], [X(-6), Y(64)], [cx - 30, dt + 2], [cx + 22, dt + 44]]) { T.px(lx, ly, Gr[2]); T.px(lx + 1, ly, Gr[3]); T.px(lx, ly + 1, Gr[1]); }
  T.rect(Math.round(X(1)), Math.round(Y(66)), 2, 2, Bn[2]); T.px(Math.round(X(1)), Math.round(Y(66)) + 2, Bn[1]); T.px(Math.round(X(2)), Math.round(Y(64)), Bn[1]);
});
const WHs = (c) => K.St.includes(c);

export const ITEMS = [
  { k: 'drb_cascade_fountain', title: 'A cascade fountain: a rusticated grotto niche, a gilt lion mask, three scalloped basins, water falling lip to lip', paint: cascadeFountain },
  { k: 'drb_belvedere', title: 'A belvedere: a domed rotunda of columns on a turfed mound, a flight cut into it, a gilt urn within', paint: belvedere },
  { k: 'drb_topiary_walk', title: 'A topiary walk: a clipped yew hedge, sitting hounds on plinths, cones and a spiral in Versailles boxes', paint: topiaryWalk },
  { k: 'drb_orangery', title: 'An orangery: tall round-headed sashes between rusticated piers, orange trees behind the glass, a parapet of urns', paint: orangery },
  { k: 'drb_duke_statue', title: "The Duke's own statue, vain and larger than life, in dull grey stone on a tall pedestal: periwig, gilt half-mask, the great shears", paint: dukeStatue },
];
