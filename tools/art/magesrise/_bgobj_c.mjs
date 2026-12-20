// Mages' Rise background objects, part C: the stone ring, the reading hall, the blasted tower, the ward-well (roster in _bgobj_a.mjs).
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, Dp, St, Pl, Mb, Ir, Gv, Ic, Gl, Bz, Go } = K;

// 10: a ring of ward-stones on a stepped round platform: the stones round the far side stand darker and are half hidden by those in front, a tall needle
// stone at the centre, a low altar block before it with a nail constellation let into its face
export const stoneRing = () => mk(400, 210, (T) => { K.stoneRing(T, 200, 209, 160); });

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
  K.doorway(T, cx, yb, { stoop: 2, seed: 13, relieve: true, lintel: 'plain', tymp: 'jali' });   // a jali fanlight over a plain lintel
  for (const dx of [-140, -92, 92, 140]) K.lancet(T, cx + dx, yb - 42 - 34, 24, 34, {});
  for (const dx of [-96, 0, 96]) { const sill = yb - g - 14; K.lancet(T, cx + dx, sill - 38, 28, 38, { lit: dx === 96, p: 12 }); K.streaks(T, cx + dx - 14, cx + dx + 14, sill + 3, 12, { seed: 5 + dx, dens: 0.4 }); }
  K.corbels(T, x0, x1, ey + 10, { p: 9, h: 8, R: Mb, b: 2.6 }); for (let x = x0 - 2; x < x1 + 2; x++) for (let j = 0; j < 10; j++) T.px(x, ey + j, at(Mb, 2.6 + (j === 0 ? 1.3 : j === 9 ? -1.2 : 0)));
  K.damp(T, x0, x1, yb, 10, { seed: 8 });
  for (const px of [x0, x1 - 8]) K.masonry(T, px, ey + 10, px + 8, yb, { chs: [12], band: () => [Mb, 2.5], bw: 8, seed: px }); });

// 12: a blasted tower: a ward-tower whose crown a ward-strike tore away: the break runs low in front and high behind, so the inside face of the far wall shows
// in the wound (darker, its shading turned), the broken edge fused to a dark glassy lip; scorch rings round the runes nearest the strike, a crack running down
// from the break, a prism grown in the wound since, the fallen blocks of the crown at its foot
export const blastedTower = () => mk(240, 330, (T) => { const cx = 110, yb = 315, r = 47; K.blastTower(T, cx, yb, { w: 94, h: 300, seed: 91, doorO: { relieve: false, lintel: 'cracked' } });
  // the fallen crown: dressed ablaq blocks and a broken ward-stone heaped against the foot
  K.rubble(T, cx, yb, r, [[2, 12, 22, 12, 1], [22, 9, 16, 9, 0], [12, 22, 18, 10, 0], [-24, 10, 20, 10, 1], [-8, 8, 12, 8, 0], [40, 7, 12, 7, 1]]);
  K.wardStone(T, cx + r + 56, yb, 20, 12, { kind: 'blade', seed: 9, b: 2.2, runes: false });
  for (let xx = cx - r - 30; xx < cx + r + 66; xx++) for (let y = yb; y < yb + 4; y++) T.px(xx, y, at(Mb, 2.2 + (y === yb ? 1 : 0))); });

// 13: a ward-well: a round curb of ablaq on a stepped base, four colonnettes (the far pair darker) carrying a slate cap, a windlass beam between them, the
// bucket hanging on its chain from the drum of the windlass to just over the curb
export const wardWell = () => mk(170, 250, (T) => { const cx = 85, yb = 249, cw = 120, ch = 34;
  for (const [w, h] of [[150, 6], [138, 6]]) { const y0 = yb - (w === 150 ? 6 : 12); for (let y = y0; y < y0 + h; y++) for (let x = Math.round(cx - w / 2); x < cx + w / 2; x++) T.px(x, y, at(Mb, 2.3 + K.drumShade((x + 0.5 - cx) / (w / 2)) * 0.7 + (y === y0 ? 1.2 : 0))); }
  const cy = yb - 12, top = cy - ch, post = (dx, far) => K.colonnette(T, cx + dx, top - 96, top + 2, { sw: 5, b: far ? 1.6 : 2.6 });
  post(-30, true); post(30, true);
  // the windlass: an oak drum on an iron axle between the far posts, a crank, the chain down, the bucket
  // the windlass: an iron axle through the far posts, an oak drum on it (a cylinder, lit along its top), iron hoops at its ends, the chain wound round it in
  // slanting turns and paying off its front; outside the right post the crank: an iron arm down from the axle and a wooden grip
  const ay = top - 62; for (let x = cx - 35; x < cx + 37; x++) { T.px(x, ay - 1, Ir[3]); T.px(x, ay, Ir[1]); }
  for (let y = ay - 7; y < ay + 6; y++) { const v = (y - ay + 0.5) / 6.5; for (let x = cx - 22; x < cx + 22; x++) { const hoop = x < cx - 19 || x >= cx + 19; T.px(x, y, hoop ? at(Ir, 2.4 + (v < -0.4 ? 1.2 : v > 0.5 ? -1.2 : 0)) : at(K.Bk, 2.4 + (v < -0.6 ? 1.1 : v < -0.1 ? 0.4 : v < 0.5 ? -0.3 : -1))); } }
  for (let x = cx - 15; x < cx + 12; x += 3) for (let j = 0; j < 9; j++) { const y = ay - 5 + j, xx = x + Math.floor(j / 3); T.px(xx, y, j % 3 === 0 ? Ir[3] : Ir[1]); }
  for (let y = ay; y < ay + 12; y++) { T.px(cx + 37, y, Ir[2]); T.px(cx + 38, y, Ir[4]); } for (let x = cx + 37; x < cx + 45; x++) { T.px(x, ay + 12, at(K.Bk, 2.8)); T.px(x, ay + 13, at(K.Bk, 1.6)); }
  K.chainV(T, cx - 2, top - 56, top - 22, { s: 4 }); const bw = 16; for (let y = top - 22; y < top - 6; y++) { const q = (y - top + 22) / 16, hw = bw / 2 - q * 2; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, y, at(K.Wd, 2 + ((y - top + 22) % 6 === 0 ? -1 : 0) + (x > cx + hw - 3 ? 0.8 : x < cx - hw + 2 ? -0.8 : 0))); }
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
