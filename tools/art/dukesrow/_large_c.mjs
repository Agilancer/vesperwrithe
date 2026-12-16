// Dukes' Row large C: the gardener's barrow with the duke's shears, a roller and a besom (roster in _large_a.mjs).
import { mk, lg, Img, Shape, render, H, cl, idx, lerp, cylTone, LS, CR, GD, GILT, GLINT, IR, ST, LF, GR, BK, WD, DT, RB, BN,
  YEW, BOX, hl, vl, rc, over, line, lathe, mould, giltStroke, topiary, cuts, timber, rod } from './_large_kit.mjs';

// a spoked barrow wheel side-on: an iron tyre, an oak felloe, eight spokes, a hub on its axle pin
function wheel(img, cx, cy, r) { for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), lit = dx * 0.6 - dy * 0.8;
    if (d <= r + 0.5 && d > r - 1) img.px(x, y, IR[lit > 2 ? 4 : lit > -2 ? 3 : 2]);
    else if (d <= r - 1 && d > r - 3.2) img.px(x, y, WD[lit > 2 ? 4 : lit > -2 ? 3 : 2]); }
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; for (let t = 2.2; t < r - 2.8; t += 0.4) { const x = Math.floor(cx + Math.cos(a) * t), y = Math.floor(cy + Math.sin(a) * t); img.px(x, y, WD[Math.sin(a) < -0.2 || Math.cos(a) > 0.5 ? 4 : 3]); } }
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) { if (Math.abs(x) + Math.abs(y) > 3) continue; img.px(Math.floor(cx) + x, Math.floor(cy) + y, WD[x > 0 || y < 0 ? 4 : 2]); }
  img.px(Math.floor(cx), Math.floor(cy), IR[4]); img.px(Math.floor(cx) - 1, Math.floor(cy), IR[2]); }

const barrow = () => mk(132, 78, (img) => { const F = 77;
  // ---- the roller, parked with its handle stood up: a stone drum (its round end to us), an iron yoke, a T grip
  const rx = 16, ry = F - 9, rr = 8.5;
  for (let y = Math.floor(ry - rr); y <= ry + rr; y++) for (let x = Math.floor(rx - rr); x <= rx + rr; x++) { const dx = x + 0.5 - rx, dy = y + 0.5 - ry, d = Math.hypot(dx, dy); if (d > rr) continue; const l = (dx * 0.48 - dy * 0.62) / rr;
    img.px(x, y, idx(ST, d > rr - 1.2 ? (l > 0.2 ? 5 : l > -0.3 ? 4 : 3) : d < 2.4 ? 2 : 4 + (l > 0.45 ? 1 : 0) - (l < -0.45 ? 1 : 0))); }
  for (const [x, y] of [[rx - 4, ry + 3], [rx + 3, ry - 5]]) { hl(img, x, y, 2, ST[3]); }
  rc(img, rx - 1, ry - 1, 3, 3, IR[2]); img.px(rx + 1, ry - 1, IR[4]);
  for (let j = 0; j < 9; j++) { img.px(rx - 6 + Math.round(j * 0.55), ry - j, IR[2]); img.px(rx + 6 - Math.round(j * 0.55), ry - j, IR[3]); }
  rod(img, rx, ry - 8, rx + 1, ry - 47, 2, IR, 3); for (let x = rx - 4; x <= rx + 5; x++) { img.px(x, ry - 49, WD[x > rx ? 4 : 3]); img.px(x, ry - 48, WD[2]); }
  // ---- the barrow: a wheel, the near shaft (axle to grip) on a leg with an iron stay, the oak tray on it, a load of yew clippings
  const wx = 103, wy = F - 9; wheel(img, wx, wy, 9);
  rod(img, wx - 1, wy - 1, 38, F - 24, 3, WD, 3); for (let i = 0; i < 4; i++) img.px(36 + i, F - 25 + (i > 2 ? 1 : 0), WD[i === 0 ? 2 : 4]);
  rod(img, 60, F - 21, 58, F, 3, WD, 2); rod(img, 60, F - 4, 72, F - 18, 1.5, IR, 3);
  // the tray: three boards a side, a raked front board over the wheel, oak corner cleats, iron corner straps with nails
  const tx0 = 54, tx1 = 98, ty0 = F - 35, ty1 = F - 19;
  for (let y = ty0; y <= ty1; y++) { const t = (y - ty0) / (ty1 - ty0), xl = Math.round(lerp(tx0 - 4, tx0 + 3, t)), xr = Math.round(lerp(tx1 + 3, tx1 - 6, t));
    for (let x = xl; x <= xr; x++) { const bd = Math.floor((y - ty0) / 5.4), seam = Math.floor((y - ty0 + 1) / 5.4) !== bd; let tt = 3 + (H(Math.floor((x + bd * 7) / 6), bd, 5) < 0.2 ? -1 : 0); if (seam) tt = 1; else if ((y - ty0) % 5.4 < 1) tt = 4; if (x === xr) tt = Math.max(tt, 4); if (x === xl) tt = 2; img.px(x, y, idx(WD, tt)); } }
  for (const [x0, t0] of [[tx0 - 3, 0], [tx1 - 3, 1]]) for (let y = ty0; y <= ty1; y++) { const t = (y - ty0) / (ty1 - ty0), x = Math.round(x0 + (t0 ? lerp(3, -4, t) : lerp(0, 7, t))); img.px(x, y, IR[2]); img.px(x + 1, y, IR[3]); if ((y - ty0) % 5 === 2) img.px(x + 1, y, IR[5]); }
  hl(img, tx0 - 4, ty0, tx1 - tx0 + 8, WD[5]);
  // the load: loose clippings heaped over the rim, sprigs every way, the cut ends pale
  const s = new Shape(132, 78); s.poly([[tx0 - 3, ty0 + 1], [tx0 + 2, ty0 - 6], [tx0 + 12, ty0 - 10], [tx0 + 24, ty0 - 12], [tx0 + 34, ty0 - 9], [tx1 + 2, ty0 - 4], [tx1 + 3, ty0 + 1]], 1);
  topiary(img, s, { 1: { rad: 4, facets: 6 } }, YEW, { seed: 17, tips: 0.5, tuftP: 0.7, arris: false,
    sprigs: [[tx0 - 2, ty0 - 2, -1, -0.3, 4], [tx0 + 10, ty0 - 9, -0.4, -1, 4], [tx1 + 1, ty0 - 4, 1, -0.5, 4], [tx0 + 28, ty0 - 11, 0.3, -1, 3], [tx1 + 2, ty0, 1, 0.6, 3]] });
  for (const [x, y] of [[tx0 + 1, ty0 - 4], [tx0 + 19, ty0 - 10], [tx0 + 37, ty0 - 6], [tx1 - 2, ty0 - 2]]) { img.px(x, y, RB[3]); img.px(x + 1, y, BOX[4]); }
  // ---- the Duke's great shears on the load: long ash handles with gilt ferrules, a gilt boss, gilt blades with a steel edge, a touch open
  const pv = [76, ty0 - 12];
  rod(img, pv[0], pv[1], 50, ty0 - 2, 2.4, WD, 3); rod(img, pv[0] + 1, pv[1] + 2, 53, ty0 + 2, 2.4, WD, 2);
  for (const [x, y] of [[50, ty0 - 2], [53, ty0 + 2]]) rc(img, x - 1, y - 1, 3, 2, GILT[1]);
  for (const [ex, ey, b] of [[100, ty0 - 23, 2], [101, ty0 - 18, 1]]) { const sh = new Shape(132, 78); sh.poly([[pv[0], pv[1] - 1.5], [ex, ey], [pv[0] + 1, pv[1] + 1.5]], 1); render(img, sh, { 1: { R: GILT, b, mode: 'box', hi: 1, rt: 1 } });
    line(img, pv[0] + 3, pv[1] + (b === 1 ? 1 : 0), ex - 1, ey + 1, IR[b === 1 ? 3 : 4]); }
  rc(img, pv[0] - 1, pv[1] - 1, 4, 4, GILT[1]); img.px(pv[0] + 1, pv[1] - 1, GILT[3]); img.px(pv[0], pv[1], GILT[2]); img.px(pv[0] + 2, pv[1] + 1, GILT[0]);
  img.px(97, ty0 - 21, GLINT);
  // ---- the besom, stood on its handle end and leant on the tray's front corner, its birch head up: a handle, three withy binds, the twigs
  const bx0 = 121, by0 = F - 1, bx1 = 96, by1 = F - 45;
  rod(img, bx0, by0, bx1, by1, 2, WD, 3);
  const L = Math.hypot(bx1 - bx0, by1 - by0), ux = (bx1 - bx0) / L, uy = (by1 - by0) / L, nx = -uy, ny = ux;
  for (let t = -6; t < 18; t += 0.5) { const spread = t < 4 ? 2.2 : 2.2 + (t - 4) * 0.42; for (let k = -spread; k <= spread; k += 0.5) { const x = Math.round(bx1 + ux * t + nx * k), y = Math.round(by1 + uy * t + ny * k), twig = Math.floor((k + 8) * 1.3) % 2;
      img.px(x, y, t < 4 ? (twig ? BK[3] : BK[2]) : (twig ? (k > 0 ? RB[3] : RB[2]) : BK[2])); } }
  for (const t of [-4, 0, 3]) for (let k = -2.5; k <= 2.5; k += 0.5) { const x = Math.round(bx1 + ux * t + nx * k), y = Math.round(by1 + uy * t + ny * k); img.px(x, y, k > 0 ? CR[2] : CR[1]); }
});

export const ITEMS = [
  lg('lg_gardener_barrow', 'gardener\'s barrow, the duke\'s gilt shears, roller and besom', 'floor', barrow),
];
