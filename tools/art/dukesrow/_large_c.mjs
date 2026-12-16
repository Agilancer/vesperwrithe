// Dukes' Row large C: the gardener's barrow with the duke's shears, a roller and a besom (roster in _large_a.mjs).
import { mk, lg, Img, Shape, render, H, cl, idx, lerp, cylTone, LS, CR, GD, GILT, GLINT, IR, ST, LF, GR, BK, WD, DT, RB, BN,
  YEW, BOX, hl, vl, rc, over, line, lathe, mould, giltStroke, topiary, cuts, timber, rod, clippings } from './_large_kit.mjs';

// a spoked barrow wheel side-on: an iron tyre, an oak felloe, eight spokes, a hub on its axle pin
function wheel(img, cx, cy, r) { for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), lit = dx * 0.6 - dy * 0.8;
    if (d <= r + 0.5 && d > r - 1) img.px(x, y, IR[lit > 2 ? 4 : lit > -2 ? 3 : 2]);
    else if (d <= r - 1 && d > r - 3.2) img.px(x, y, WD[lit > 2 ? 4 : lit > -2 ? 3 : 2]); }
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; for (let t = 2.2; t < r - 2.8; t += 0.4) { const x = Math.floor(cx + Math.cos(a) * t), y = Math.floor(cy + Math.sin(a) * t); img.px(x, y, WD[Math.sin(a) < -0.2 || Math.cos(a) > 0.5 ? 4 : 3]); } }
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) { if (Math.abs(x) + Math.abs(y) > 3) continue; img.px(Math.floor(cx) + x, Math.floor(cy) + y, WD[x > 0 || y < 0 ? 4 : 2]); }
  img.px(Math.floor(cx), Math.floor(cy), IR[4]); img.px(Math.floor(cx) - 1, Math.floor(cy), IR[2]); }

const barrow = () => mk(132, 78, (img) => { const F = 77;
  // ---- the roller, end-on: a solid stone drum (19 across) seen as its dressed end face, the arris lit to the upper right, a sunk ring
  // turned in it, an iron axle boss; the U-frame comes up from both axle ends (the near arm on the face, the far one just showing
  // past the rim) to a collar, and one iron shaft leans on to a wooden grip
  const rcx = 18, rcy = F - 10, rr = 9.6;
  for (let y = rcy - 11; y <= rcy + 11; y++) for (let x = rcx - 11; x <= rcx + 11; x++) { const dx = x + 0.5 - rcx, dy = y + 0.5 - rcy, d = Math.hypot(dx, dy), lit = (dx * 0.6 - dy * 0.8) / (d || 1);
    if (d > rr) continue; let t = 4;
    if (d > rr - 1.2) t = lit > 0.35 ? 6 : lit > -0.35 ? 4 : 2; else if (d > rr - 2.2) t = lit > 0.35 ? 5 : lit < -0.35 ? 3 : 4;
    else if (d > 5.6 && d < 6.8) t = lit > 0 ? 3 : 5;                                         // the sunk ring: shade on its lit side's far wall
    img.px(x, y, ST[t]); }
  // the far arm of the yoke behind the drum, the near arm on the face from the boss, the collar where they meet
  rod(img, rcx + 6, rcy - 7, rcx + 9, F - 27, 1.6, IR, 2); rod(img, rcx, rcy, rcx + 8, F - 27, 2, IR, 3);
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const d = Math.hypot(x, y); if (d > 2.9) continue; img.px(rcx + x, rcy + y, IR[d > 1.8 ? (x - y > 0 ? 4 : 2) : x - y > 0 ? 3 : 2]); }
  img.px(rcx, rcy - 1, IR[5]); img.px(rcx - 1, rcy, IR[1]);
  rc(img, rcx + 7, F - 29, 3, 3, IR[3]); img.px(rcx + 9, F - 29, IR[4]);
  rod(img, rcx + 8, F - 29, rcx + 14, F - 61, 2, IR, 3);
  for (let j = 0; j < 4; j++) for (let i = -2; i <= 2; i++) img.px(rcx + 14 + i, F - 65 + j, WD[j === 0 ? 4 : i === 2 ? 4 : i === -2 ? 2 : 3]);
  // weather: lichen on the drum's foot, a chip off its arris
  hl(img, rcx - 5, rcy + 8, 3, BN[1]); img.px(rcx - 6, rcy + 7, BN[1]); hl(img, rcx - 9, rcy - 2, 1, ST[2]);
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
  for (let x = tx0 - 3; x <= tx1 + 2; x++) img.px(x, ty0 - 1, YEW[1]);
  clippings(img, tx0 - 4, tx1 + 4, ty0, 11, YEW, 17, 120); clippings(img, tx0 + 4, tx1 - 2, ty0 - 2, 8, BOX, 19, 40);
  // ---- the Duke's great shears on the load: long ash handles with gilt ferrules, a gilt boss, gilt blades with a steel edge, a touch open
  const pv = [70, ty0 - 13];
  rod(img, pv[0], pv[1], 44, ty0 - 4, 2.4, WD, 3); rod(img, pv[0] + 1, pv[1] + 2, 46, ty0 + 1, 2.4, WD, 2);
  for (const [x, y] of [[44, ty0 - 4], [46, ty0 + 1]]) rc(img, x - 1, y - 1, 3, 2, GILT[1]);
  for (const [ex, ey, b] of [[94, ty0 - 27, 2], [96, ty0 - 22, 1]]) { const sh = new Shape(132, 78); sh.poly([[pv[0], pv[1] - 1.6], [ex, ey], [pv[0] + 1, pv[1] + 1.6]], 1); render(img, sh, { 1: { R: GILT, b, mode: 'box', hi: 1, rt: 1 } });
    line(img, pv[0] + 3, pv[1] + (b === 1 ? 1 : 0), ex - 1, ey + 1, IR[b === 1 ? 3 : 4]); }
  rc(img, pv[0] - 1, pv[1] - 1, 4, 4, GILT[1]); img.px(pv[0] + 1, pv[1] - 1, GILT[3]); img.px(pv[0], pv[1], GILT[2]); img.px(pv[0] + 2, pv[1] + 1, GILT[0]);
  img.px(92, ty0 - 25, GLINT);
  // ---- the besom, leant brush-down on the tray's front corner: a handle, two withy binds, a fan of birch twigs on the gravel
  const bx0 = 124, by0 = F - 2, bx1 = 94, by1 = F - 48;
  const L = Math.hypot(bx1 - bx0, by1 - by0), ux = (bx1 - bx0) / L, uy = (by1 - by0) / L, nx = -uy, ny = ux, hd = 17;
  rod(img, bx0 + ux * hd, by0 + uy * hd, bx1, by1, 2, WD, 3);
  for (let t = 0; t < hd + 3; t += 0.5) { const spread = t > hd - 3 ? 1.6 : 1.6 + (hd - 3 - t) * 0.28; for (let k = -spread; k <= spread; k += 0.5) { const x = Math.round(bx0 + ux * t + nx * k), y = Math.round(by0 + uy * t + ny * k), twig = Math.floor((k + 8) * 1.4) % 2;
      if (y > F) continue; img.px(x, y, twig ? (k < 0 ? RB[3] : RB[2]) : BK[2]); } }
  for (const t of [hd - 4, hd]) for (let k = -2; k <= 2; k += 0.5) { const x = Math.round(bx0 + ux * t + nx * k), y = Math.round(by0 + uy * t + ny * k); img.px(x, y, k < 0 ? CR[2] : CR[1]); }
});

export const ITEMS = [
  lg('lg_gardener_barrow', 'gardener\'s barrow, the duke\'s gilt shears, roller and besom', 'floor', barrow),
];
