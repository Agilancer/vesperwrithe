// Mages' Rise background objects, part C: the stone ring, the reading hall, the blasted tower, the ward-well (roster in _bgobj_a.mjs).
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, Dp, St, Pl, Mb, Ir, Gv, Ic, Gl, Bz, Go } = K;

// 10: a ring of ward-stones on a stepped round platform: the stones round the far side stand darker and are half hidden by those in front, a tall needle
// stone at the centre, a low altar block before it with a nail constellation let into its face
export const stoneRing = () => mk(400, 210, (T) => { const cx = 200, yb = 209, R = 160;
  for (const [w, h, b] of [[376, 7, 2.2], [344, 7, 2.4]]) { const y0 = yb - (w === 376 ? 7 : 14); for (let y = y0; y < y0 + h; y++) for (let x = Math.round(cx - w / 2); x < cx + w / 2; x++) { const u = (x + 0.5 - cx) / (w / 2); T.px(x, y, at(Mb, b + K.drumShade(u) * 0.8 + (y === y0 ? 1.2 : y === y0 + h - 1 ? -0.8 : 0))); } }
  const fy = yb - 14, kinds = ['blade', 'rough', 'holed', 'blade', 'needle', 'rough', 'blade', 'holed', 'twin', 'blade', 'rough', 'blade', 'needle', 'holed'], n = kinds.length, L = [];
  for (let i = 0; i < n; i++) { const phi = (i + 0.5) / n * Math.PI * 2 + 0.13, s = Math.sin(phi), c = Math.cos(phi); L.push({ i, x: cx + s * R, s, c, kind: kinds[i] }); }
  L.sort((a, b) => a.c - b.c);
  // each slab stands along the ring, so toward the sides it turns edge-on and narrows; the far half stands darker (its runes are cut on the outer faces)
  const stone = (q) => { const far = q.c < 0, h = Math.round((far ? 70 : 82) + hash(q.i, 1, 4) * 22), w = Math.max(9, Math.round((24 + hash(q.i, 2, 4) * 6) * Math.abs(q.c) + 9 * Math.abs(q.s)));
    K.wardStone(T, q.x, fy, h, w, { kind: w < 14 && (q.kind === 'holed' || q.kind === 'twin') ? 'blade' : q.kind, seed: 30 + q.i, b: far ? 1.2 : 2.6, runes: !far && w >= 14, c: Gv[1] }); };
  for (const q of L) if (q.c < 0) stone(q);
  K.wardStone(T, cx, fy, 150, 26, { kind: 'needle', seed: 3, b: 2.1 });
  for (const q of L) if (q.c >= 0) stone(q);
  const aw = 54, ah = 26; for (let y = fy - ah; y < fy; y++) for (let x = cx - aw / 2; x < cx + aw / 2; x++) T.px(x, y, at(Pl, 2.4 + (y === fy - ah ? 1.3 : y === fy - ah + 1 ? 0.5 : 0) + (x >= cx + aw / 2 - 3 ? 0.8 : x < cx - aw / 2 + 2 ? -0.8 : 0)));
  for (let x = cx - aw / 2 - 3; x < cx + aw / 2 + 3; x++) for (let j = 0; j < 4; j++) T.px(x, fy - ah - 4 + j, at(Mb, 2.7 + (j === 0 ? 1.2 : j === 3 ? -1.2 : 0) + (x > cx + aw / 2 ? 0.5 : 0)));
  K.nails(T, cx - 20, fy - ah + 6, cx + 20, fy - 6, { n: 6, seed: 8 });
  K.damp(T, cx - 188, cx + 188, yb, 6, { seed: 2 }); });

// 11: a reading hall: a long ablaq front, its ground storey a doorway between lancets, its clerestory three jali windows (one lamp-lit) under a corbelled
// cornice; behind the cornice a drum ringed with slit lights carries the pointed ribbed dome, an open lantern on its point
export const readingHall = () => mk(380, 360, (T) => { const cx = 190, yb = 359, x0 = 12, x1 = 368, g = 96, u = 76, ey = yb - g - u;
  // the dome first (it stands behind the front)
  const dr = 62, dy = ey - 34; K.drum(T, cx, dr * 2, dy, ey + 4, { chs: K.ABLAQ.chs, band: K.ablaqBand([1, 0]), seed: 71, ref: ey + 4 });
  for (const s of [-0.62, -0.21, 0.21, 0.62]) K.slit(T, cx + s * dr, dy + 10, Math.max(3, Math.round(6 * Math.cos(Math.asin(s)))), 14);
  const D = K.dome(T, cx, dy - 7, dr - 2, { ribs: 14, b: 2.3 });
  const lt = Math.round(D.apex) + 6; for (let y = lt - 20; y < lt; y++) for (let x = cx - 9; x < cx + 9; x++) { const sh = K.drumShade((x + 0.5 - cx) / 9); T.px(x, y, at(Mb, 2.5 + sh)); }
  for (const dx of [-4, 4]) for (let y = lt - 16; y < lt - 4; y++) { T.px(cx + dx - 1, y, Dp[0]); T.px(cx + dx, y, Dp[0]); }
  K.cone(T, cx, lt - 20, 22, 16, { seed: 4, fin: 10, eave: false });
  // the front
  K.ablaq(T, x0, ey, x1, yb, { ref: yb, seed: 72 });
  K.stringCourse(T, x0, x1, yb - g - 9, { h: 9, seed: 7 });
  K.doorway(T, cx, yb, { stoop: 2, seed: 13, relieve: true });
  for (const dx of [-140, -92, 92, 140]) K.lancet(T, cx + dx, yb - 42 - 34, 24, 34, {});
  for (const dx of [-96, 0, 96]) { const sill = yb - g - 14; K.lancet(T, cx + dx, sill - 38, 28, 38, { lit: dx === 96, p: 12 }); K.streaks(T, cx + dx - 14, cx + dx + 14, sill + 3, 12, { seed: 5 + dx, dens: 0.4 }); }
  K.corbels(T, x0, x1, ey + 10, { p: 9, h: 8, R: Mb, b: 2.6 }); for (let x = x0 - 2; x < x1 + 2; x++) for (let j = 0; j < 10; j++) T.px(x, ey + j, at(Mb, 2.6 + (j === 0 ? 1.3 : j === 9 ? -1.2 : 0)));
  K.damp(T, x0, x1, yb, 10, { seed: 8 });
  for (const px of [x0, x1 - 8]) K.masonry(T, px, ey + 10, px + 8, yb, { chs: [12], band: () => [Mb, 2.5], bw: 8, seed: px }); });

// 12: a blasted tower: a ward-tower whose crown a ward-strike tore away: the break runs low in front and high behind, so the inside face of the far wall shows
// in the wound (darker, its shading turned), the broken edge fused to a dark glassy lip; scorch rings round the runes nearest the strike, a crack running down
// from the break, a prism grown in the wound since, the fallen blocks of the crown at its foot
export const blastedTower = () => mk(240, 330, (T) => { const cx = 110, yb = 315, w = 94, r = w / 2;
  K.wardTower(T, cx, yb, { w, h: 300, cap: 40, storeys: [96, 88], wins: [], door: true, seed: 91, ring: 0 });
  // the break: the back edge high and ragged; the front edge torn lower toward the strike (right of centre), meeting the back edge at the limbs; between the
  // two the inside face of the far wall shows, its courses level, lit on its left (the moon comes over the far rim from the upper right)
  // both edges follow the masonry: they step along whole blocks (about 9 px wide) and whole courses, the way dressed stone breaks
  const qx = (x) => Math.floor((x - cx + 200) / 9) * 9 + 4.5 + cx - 200, qy = (y) => { const C = K.courseAt(yb - 14 - y, K.ABLAQ.chs); return y + C.ry - C.ch + 1; };
  const be0 = (x) => yb - 266 + pn(x * 4, 64, 5) * 30 + pn(x * 4, 16, 6) * 10 + (x - cx) * 0.25, be = (x) => qy(Math.round(be0(qx(x))));
  const fe = (x) => { const u = (qx(x) - cx) / r; if (Math.abs(u) >= 1) return be(x); const dep = Math.sqrt(1 - u * u) * (40 + 46 * Math.exp(-(((u - 0.22) / 0.42) ** 2))) + pn(x * 4, 16, 4) * 10; return Math.max(be(x), qy(Math.round(be0(qx(x)) + dep))); };
  for (let y = 0; y < yb; y++) for (let x = 0; x < T.w; x++) { if (Math.abs(x + 0.5 - cx) > r + 14) { if (y < yb - 120) T.px(x, y, 0); continue; } const bk = be(x), f = fe(x);
    if (y < bk) T.px(x, y, 0); else if (y < f && Math.abs(x + 0.5 - cx) < r) { const u = (x + 0.5 - cx) / r, C = K.courseAt(yb - 14 - y, K.ABLAQ.chs), pale = (C.row & 1) === 0; T.px(x, y, C.ry === 0 ? Dp[0] : at(pale ? Pl : Dp, (pale ? 1.1 : 1.3) - u * 0.6 + (y === bk ? 1 : 0) - (f - y < 8 ? 0.8 : 0))); } }
  // the fused lip along the front break: two rows of dark glass, glinting where the torn edge faces the moon
  for (let x = Math.round(cx - r) + 1; x < cx + r - 1; x++) { const f = fe(x); if (T.a(x, f) === 0) continue; const up = fe(x + 1) < f; T.px(x, f, up || x > cx + r * 0.3 ? Gv[1] : Pl[0]); T.px(x, f + 1, Dp[0]); T.px(x, f + 2, Pl[0]); }
  // the crack from the break down the face, branching once
  let x = cx + 20; for (let y = fe(cx + 20) + 2; y < yb - 120; y++) { x += hash(y, 2, 7) > 0.66 ? 1 : hash(y, 3, 7) > 0.7 ? -1 : 0; T.px(x, y, Dp[0]); T.px(x + 1, y, Pl[1]); }
  K.seared(T, cx - 22, fe(cx - 22) + 22, 10); K.seared(T, cx + 26, fe(cx + 26) + 34, 8);
  K.cluster(T, cx - 10, fe(cx - 10) + 4, 34, { n: 4, seed: 6, spread: 0.9, lean: -0.15, R: Gv, b: 1.0 });
  // the fallen crown: dressed ablaq blocks and a broken ward-stone heaped against the foot, a slate or two
  for (const [bx, by, bw, bh, pale] of [[cx + r + 2, yb - 12, 22, 12, 1], [cx + r + 22, yb - 9, 16, 9, 0], [cx + r + 12, yb - 22, 18, 10, 0], [cx - r - 24, yb - 10, 20, 10, 1], [cx - r - 8, yb - 8, 12, 8, 0], [cx + r + 40, yb - 7, 12, 7, 1]]) {
    const ck = 2 + Math.round(hash(bx, by, 2) * 4); for (let y = by; y < by + bh; y++) for (let xx = bx; xx < bx + bw; xx++) { if (xx - bx + (y - by) < ck || (bx + bw - 1 - xx) + (y - by) < ck - 2) continue; T.px(xx, y, at(pale ? Mb : Pl, (pale ? 2.4 : 1.6) + (y === by ? 1.2 : 0) + (xx >= bx + bw - 2 ? 0.6 : xx === bx ? -0.6 : 0) + (pale && (y - by) === 6 ? -1.4 : 0))); } }
  K.wardStone(T, cx + r + 56, yb, 20, 12, { kind: 'blade', seed: 9, b: 2.2, runes: false });
  for (let xx = cx - r - 30; xx < cx + r + 66; xx++) for (let y = yb; y < yb + 4; y++) T.px(xx, y, at(Mb, 2.2 + (y === yb ? 1 : 0))); });

// 13: a ward-well: a round curb of ablaq on a stepped base, four colonnettes (the far pair darker) carrying a slate cap, a windlass beam between them, the
// bucket hanging on its chain from the drum of the windlass to just over the curb
export const wardWell = () => mk(170, 250, (T) => { const cx = 85, yb = 249, cw = 120, ch = 34;
  for (const [w, h] of [[150, 6], [138, 6]]) { const y0 = yb - (w === 150 ? 6 : 12); for (let y = y0; y < y0 + h; y++) for (let x = Math.round(cx - w / 2); x < cx + w / 2; x++) T.px(x, y, at(Mb, 2.3 + K.drumShade((x + 0.5 - cx) / (w / 2)) * 0.7 + (y === y0 ? 1.2 : 0))); }
  const cy = yb - 12, top = cy - ch, post = (dx, far) => K.colonnette(T, cx + dx, top - 96, top + 2, { sw: 5, b: far ? 1.6 : 2.6 });
  post(-30, true); post(30, true);
  // the windlass: an oak drum on an iron axle between the far posts, a crank, the chain down, the bucket
  K.timber(T, cx - 30, top - 66, cx + 30, top - 58, { R: K.Bk, b: 2.6 }); for (let y = top - 66; y < top - 58; y += 2) T.px(cx + 30, y, Ir[2]);
  K.chainV(T, cx - 2, top - 58, top - 22, { s: 4 }); const bw = 16; for (let y = top - 22; y < top - 6; y++) { const q = (y - top + 22) / 16, hw = bw / 2 - q * 2; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, y, at(K.Wd, 2 + ((y - top + 22) % 6 === 0 ? -1 : 0) + (x > cx + hw - 3 ? 0.8 : x < cx - hw + 2 ? -0.8 : 0))); }
  for (let x = cx - 9; x < cx + 9; x++) { T.px(x, top - 22, Ir[3]); T.px(x, top - 14, Ir[1]); }
  K.drum(T, cx, cw, top, cy, { chs: K.ABLAQ.chs, band: K.ablaqBand([1, 0]), seed: 81, ref: cy });
  for (let x = Math.round(cx - cw / 2 - 2); x < cx + cw / 2 + 2; x++) { const sh = K.drumShade((x + 0.5 - cx) / (cw / 2 + 2)); for (let j = 0; j < 5; j++) T.px(x, top - 5 + j, at(Mb, 2.7 + sh + (j === 0 ? 1.2 : j === 4 ? -1.2 : 0))); }
  K.runeRow(T, cx - 40, cx + 40, top + 14, { small: true, gap: 9, seed: 6 });
  post(-50, false); post(50, false);
  for (let x = cx - 58; x < cx + 58; x++) for (let j = 0; j < 6; j++) T.px(x, top - 102 + j, at(Pl, 2.4 + (j === 0 ? 1.2 : j === 5 ? -1.2 : 0) + (x > cx + 54 ? 0.6 : 0)));
  K.cone(T, cx, top - 102, 118, 74, { seed: 5, fin: 11 }); K.damp(T, cx - 70, cx + 70, yb, 6, { seed: 4 }); });

export const ITEMS = [
  { k: 'mrb_stone_ring', title: 'A ring of ward-stones on a stepped round platform, the far stones darker, a needle stone and an altar at its heart', paint: stoneRing },
  { k: 'mrb_reading_hall', title: 'A reading hall: an ablaq front with jali clerestory windows, a pointed ribbed dome on a slit-lit drum behind', paint: readingHall },
  { k: 'mrb_blasted_tower', title: 'A blasted ward-tower: its crown torn off by a ward-strike, the break fused to dark glass, the fallen blocks at its foot', paint: blastedTower },
  { k: 'mrb_ward_well', title: 'A ward-well: a round ablaq curb under a slate cap on four colonnettes, a windlass, the bucket on its chain', paint: wardWell },
];
