// Gallowswood bgobj, part C: the river and the road: a ruined bridge, a fallen one, standing stones, a barrow door, tents, a wreck, a shrine.
import { mk, Shape, rng, vn, hash, at, shade, Lf, Bk, Wd, Ea, St, Gr, Cd, Gd, Hl, Ir, Wt, Gl, Wx, Fl, Dp, Vd, PALS, ROCKP, GRASSP, foot, tufts, logWall, plankWall, stoneWork, roof, doorway, lantern, wheelDisc, waterBand, keep, moss, lichen, voussoirs, reeds } from './_bgobj_kit.mjs';
const beam = (T, x0, y0, x1, y1, th, b = 2.2) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; T.poly([[x0 + nx * th / 2, y0 + ny * th / 2], [x1 + nx * th / 2, y1 + ny * th / 2], [x1 - nx * th / 2, y1 - ny * th / 2], [x0 - nx * th / 2, y0 - ny * th / 2]], (x, y) => at(Wd, b + (((x - x0) * -ny + (y - y0) * nx) > th * 0.2 ? 0.5 : -0.3))); };

// 15: the old bridge's stone piers with one arch left, the deck gone, ragged spandrels, reeds, the river at its foot
export const bridgePiers = () => mk(420, 230, (T, W, H) => { const yb = H - 10, S = new Shape(W, H, false), ph = 120, pw = 50, p1 = 66, p2 = 236, p3 = 372, ar = 66;
  S.rect(p1 - pw / 2, yb - ph + 6, p1 + pw / 2, yb, 1); S.rect(p2 - pw / 2, yb - ph - 6, p2 + pw / 2, yb, 1);
  const cx = (p1 + p2) / 2; for (let y = yb - ph - 40; y < yb; y++) for (let x = p1; x < p2; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - (yb - 52)), top = yb - ph + 4 + Math.round(vn(x, 0, 10, 3) * 40); if (d >= ar - 0 && d < ar + 14 && y <= yb - 52) S.set(x, y, 1); if (d >= ar + 14 && y < yb - 20 && y >= top && x > p1 + 16 && x < p2 - 16) S.set(x, y, 1); }
  S.rect(p1 + 20, yb - ph + 6, p1 + 50, yb - ph + 30, 0); for (let x = p1 + 20; x < p1 + 50; x++) for (let y = yb - ph + 6; y < yb - ph + 30; y++) S.set(x, y, 0);
  S.rect(p1 - pw / 2 - 36, yb - 46, p1 - pw / 2, yb, 1); S.rect(p3 - 26, yb - 76, p3 + 26, yb, 1); for (let x = p3 - 26; x < p3 + 26; x++) for (let y = yb - 76; y < yb - 76 + Math.round(vn(x, 0, 6, 4) * 22); y++) S.set(x, y, 0);
  stoneWork(T, 0, yb - ph - 44, W, yb, { b: 3, seed: 19, moss: true }); keep(T, S, 0, yb - ph - 44, W, yb); voussoirs(T, cx, yb - 52, ar, ar + 14, 13);
  for (let x = p1 - 25 - 36; x < p1 - 25; x++) for (let j = 0; j < 4; j++) T.px(x, yb - 46 - j + 3, at(St, j === 0 ? 5 : 3));
  for (const px of [p1, p2]) for (let x = px - pw / 2; x < px + pw / 2 + 2; x++) { T.px(x, yb - ph + (px === p1 ? 6 : -6), St[5]); }
  waterBand(T, 24, 404, yb - 16, yb, { seed: 6 }); const Rr = rng(8), S2 = new Shape(W, H, false); reeds(S2, Rr, 10, 56, yb - 3, 22, 48, { heads: true }); reeds(S2, Rr, 290, 350, yb - 3, 22, 52, { heads: true }); S2.paint(T, PALS, { rim: 2, seed: 3 }); foot(T, 0, 40, yb + 10, { h: 8 }); foot(T, 404, W - 4, yb + 10, { h: 8 }); });

// 16: the fallen bridge: a plank deck pitched down into the river from its bank, rails and posts leaning, planks snapped, a rope end hanging
export const fallenBridge = () => mk(410, 190, (T, W, H) => { const yb = H - 8, x0 = 20, xe = 300, y0 = yb - 74, sl = 0.24, wy = yb - 22, dy = (x) => y0 + (x - x0) * sl;
  for (let x = 0; x < 74; x++) { const top = yb - 52 + Math.round(Math.max(0, x - 58) * 0.9); for (let y = top; y < yb; y++) T.px(x, y, y < top + 3 ? (y === top ? Gr[3] : Gr[2]) : at(Ea, 2.2 + (vn(x, y, 6, 2) > 0.6 ? 0.5 : 0) + (y < top + 6 ? 0.6 : 0))); }
  waterBand(T, 70, 400, wy, yb, { seed: 5 });
  for (const px of [74, 150]) { const yt = dy(px) + 8; for (let y = yt; y < wy + 6; y++) for (let i = 0; i < 9; i++) T.px(px + i, y, at(Wd, i === 0 ? 1.2 : i === 8 ? 3.4 : 2.2 + (hash(i, y >> 3, 3) < 0.15 ? -0.5 : 0))); }
  beam(T, 76, dy(76) + 14, 160, dy(160) + 16, 8, 1.9); beam(T, 76, dy(76) + 24, 160, dy(160) + 26, 5, 1.6);
  const gaps = [[162, 186], [214, 226]]; for (let x = x0; x < xe; x++) { if (gaps.some(([a, b]) => x >= a && x < b)) continue; const k = Math.floor((x - x0) / 14), lx = (x - x0) % 14, y = Math.round(dy(x)); for (let j = 0; j < 8; j++) { const r = j; let t = 2.3 + (hash(k, 1, 5) - 0.5) * 0.8 + (r === 0 ? 1.1 : r > 5 ? -1 : 0); if (lx === 0) t = 0.6; if (hash(k, 3, 2) < 0.12 && r === 0) t -= 1.4; const yy = y + j; if (yy > wy + 2 && x > 200) continue; T.px(x, yy, at(Wd, t)); } }
  for (const [a, b] of gaps) for (const x of [a - 1, b]) { const y = Math.round(dy(x)); for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) if ((i + j) % 4 !== 0) T.px(x + (x === a - 1 ? -i : i), y + j + (x === a - 1 ? 0 : 1), at(Wd, 3.3 - j * 0.2)); }
  for (let x = x0; x < 160; x += 1) { const y = Math.round(dy(x)); if (x < 162) { T.px(x, y + 8, Wd[0]); } }
  for (const px of [30, 86, 142, 198, 254]) { const y = Math.round(dy(px)); if (px > 220 && false) continue; const tilt = px > 190 ? 8 : 0; for (let j = 0; j < 38; j++) for (let i = 0; i < 6; i++) { const yy = y - 1 - j; if (yy > wy + 2 && px > 190) continue; T.px(px + i + Math.round(j * tilt / 38), yy, at(Wd, i === 0 ? 1.2 : i === 5 ? 3.4 : 2.3)); } }
  for (const [a, b] of [[30, 86], [86, 142], [142, 198], [198, 254]]) for (const hy of [34, 18]) { const ya = Math.round(dy(a)) - hy, yb2 = Math.round(dy(b)) - hy; if (a > 190) { } for (let x = a; x < b; x++) { const y = Math.round(ya + (yb2 - ya) * (x - a) / (b - a)) + (a === 142 && hy === 34 ? Math.round(Math.sin((x - a) / 56 * 3.14) * 6) : 0); if (a === 86 && hy === 18 && x > 108 && x < 128) continue; if (y > wy + 2) continue; for (let j = 0; j < 4; j++) T.px(x + Math.round((a > 190 ? 4 : 0)), y + j, at(Wd, j === 0 ? 3.4 : j === 3 ? 1 : 2.2)); } }
  const rx = 198 + 7, ry = Math.round(dy(198)) - 18; for (let j = 0; j < 36; j++) { T.px(rx + (j % 7 < 3 ? 0 : 1), ry + j + 4, Wd[3]); T.px(rx + 1 + (j % 7 < 3 ? 0 : 1), ry + j + 4, Wd[2]); } for (let k = 0; k < 4; k++) { T.px(rx - 1 + k, ry + 40 + (k % 2), Wd[3]); }
  for (let x = 236; x < 290; x += 17) { const h = 10 + Math.round(vn(x, 0, 6, 3) * 22); beam(T, x, wy + 4, x + 6 - (x % 3) * 3, wy - h, 6, 2.3); }
  for (let x = 70; x < 400; x++) for (let k = 0; k < 2; k++) { const c = T.get(x, wy + 1 + k); if (!(c >>> 24)) continue; }
  foot(T, 0, 80, yb + 8, { h: 6 }); tufts(T, 4, 70, yb + 8 - 50, 5); });

// 17: three standing stones, mossy and leaning (70 to 110 tall), with a fallen fourth at their foot
export const standingStones = () => mk(300, 150, (T, W, H) => { const yb = H - 8, S = new Shape(W, H, false), R = rng(5);
  const stone = (x, w, h, lean, top) => { const pts = [[x - w / 2, yb], [x - w / 2 + lean * 0.3 - 1, yb - h * 0.5], [x - w / 2 + lean + top[0], yb - h + top[1]], [x + lean * 0.9 + top[2], yb - h - top[3]], [x + w / 2 + lean * 0.7, yb - h * 0.8], [x + w / 2 + 2, yb - h * 0.35], [x + w / 2, yb]]; S.poly(pts, 5); };
  stone(86, 28, 100, 4, [3, 8, 2, 0]); stone(150, 24, 76, -4, [2, 5, 6, 3]); stone(214, 30, 108, 3, [4, 10, -4, 0]); S.poly([[236, yb], [240, yb - 20], [280, yb - 24], [292, yb - 6], [284, yb]], 5);
  S.paint(T, PALS, { rim: 2, seed: 9 }); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (S.get(x, y) === 5) { const q = vn(x, y, 4, 7); if (hash(x >> 2, y >> 4, 3) < 0.07 && x % 11 > 7) T.px(x, y, St[1]); }
  moss(T, S, 0.7, [5], 4); lichen(T, S, 0.78, [5], 3); foot(T, 50, 290, yb + 8, { h: 8 }); tufts(T, 56, 286, yb + 8, 12); });

// 18: the barrow: a grassed mound with a stone doorway in its flank, jambs and a carved lintel; the opening 72 x 40, dark, no leaf
export const barrowMound = () => mk(380, 190, (T, W, H) => { const yb = H - 8, S = new Shape(W, H, false), cx = 190;
  for (let x = 20; x < 360; x++) { const u = (x - cx) / 170, h = Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * 128 + (vn(x, 0, 12, 3) - 0.5) * 6); for (let y = yb - h; y < yb; y++) S.set(x, y, 1); }
  S.paint(T, [null, GRASSP], { rim: 2, seed: 4 }); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (S.get(x, y) && y > yb - 40 && vn(x, y, 10, 5) > 0.74) T.px(x, y, Ea[3]);
  const jx0 = cx - 21, jx1 = cx + 21; stoneWork(T, jx0 - 22, yb - 88, jx0, yb, { b: 3, seed: 21, moss: true }); stoneWork(T, jx1, yb - 88, jx1 + 22, yb, { b: 3, seed: 22, moss: true }); stoneWork(T, jx0 - 30, yb - 88, jx1 + 30, yb - 72, { b: 3.4, seed: 23 });
  for (let y = yb - 72; y < yb; y++) for (let x = jx0; x < jx1; x++) T.px(x, y, y < yb - 64 ? Dp[0] : x < jx0 + 7 ? Dp[0] : Lf[0]);
  for (let k = 0; k < 6; k++) { const x = jx0 - 22 + 6 + k * 14; for (let j = 0; j < 16; j++) { const y = yb - 90 + j; if (j > 3 && j < 12) T.px(x + Math.round(Math.sin(j * 0.6 + k) * 2), y, St[1]); } }
  for (let x = jx0 - 30; x < jx1 + 30; x++) { T.px(x, yb - 88, St[5]); T.px(x, yb - 87, St[4]); }
  for (let x = 22; x < 358; x += 24) { const u = (x - cx) / 170, h = Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * 128); if (Math.abs(x - cx) < 60) continue; if (h > 8 && h < 40) for (let y = yb - 18; y < yb; y++) for (let i = 0; i < 16; i++) T.px(x + i, y, at(St, 2.6 + (i > 12 ? 0.9 : 0) + (y === yb - 18 ? 1 : 0) + (i === 0 ? -1 : 0))); }
  foot(T, 6, 376, yb + 8, { h: 8 }); tufts(T, 10, 370, yb + 8, 10); });

// 19: a pair of poachers' tents, side-on A-frames of greyed canvas, flaps tied back on the dark inside, guy ropes lying low
export const poacherTents = () => mk(340, 130, (T, W, H) => { const yb = H - 8;
  const tent = (cx, w, h, patch, base) => { const hw = w / 2; for (let y = yb - h; y < yb; y++) { const f = (y - (yb - h)) / h, half = hw * f; for (let x = Math.round(cx - half); x < Math.round(cx + half); x++) { const right = x >= cx, seam = Math.abs(((x - cx) / hw) * 6 % 1) < 0.07 && f > 0.1; let c = at(St, base + (right ? 0.9 : -0.2) + (hash(x >> 3, y >> 3, 3) < 0.15 ? -0.4 : 0));
      if (seam) c = at(St, base - 1.4); if (x === Math.round(cx + half) - 1) c = St[base + 2 > 7 ? 7 : base + 2]; if (x === Math.round(cx - half)) c = St[base - 2 < 0 ? 0 : base - 2]; if (y === yb - 1) c = St[1]; T.px(x, y, c); } }
    // the doorway: flaps looped back either side, the dark inside
    const dh = 64, dw = 26; for (let y = yb - dh; y < yb; y++) { const f = (y - (yb - dh)) / dh, half = 3 + dw * Math.sqrt(f) ; for (let x = Math.round(cx - half); x < Math.round(cx + half); x++) T.px(x, y, y > yb - 10 ? Bk[0] : (x < cx - half + 3 ? Bk[1] : Lf[0])); }
    for (const s of [-1, 1]) for (let y = yb - dh - 2; y < yb; y++) { const f = (y - (yb - dh)) / dh, half = 3 + dw * Math.sqrt(Math.max(0, f)); const ex = Math.round(cx + s * half); for (let i = 0; i < 6; i++) T.px(ex + s * i - (s > 0 ? 0 : 0), y, at(St, base + 1.2 - i * 0.3 + (s > 0 ? 0.4 : -0.4))); }
    for (let i = 0; i < 4; i++) { T.px(cx - 2 + i, yb - h - 1 - i * 0, Wd[3]); } for (let x = cx - hw - 6; x < cx + hw + 6; x++) if (x < cx - hw * 0.1 + 0 || true) { } T.rect(cx - 2, yb - h - 8, 4, 10, Wd[2]); T.rect(cx + 1, yb - h - 8, 1, 10, Wd[3]);
    if (patch) for (let y = yb - h * 0.5; y < yb - h * 0.5 + 16; y++) for (let x = cx + hw * 0.28; x < cx + hw * 0.28 + 18; x++) if (T.get(x, y) >>> 24) T.px(x, y, y === Math.round(yb - h * 0.5) || x === Math.round(cx + hw * 0.28) ? at(Hl, 3) : at(Hl, 4 + (x > cx + hw * 0.28 + 12 ? 0.5 : 0)));
    for (const s of [-1, 1]) { const x0 = cx + s * hw * 0.62, y0 = yb - 20, x1 = cx + s * (hw + 26), y1 = yb - 2; T.line(Math.round(x0), y0, Math.round(x1), y1, Wd[3]); for (let j = 0; j < 7; j++) T.px(Math.round(x1), y1 - j, Wd[2]); T.px(Math.round(x1) + 1, y1 - 6, Wd[3]); } };
  tent(92, 120, 84, true, 4); tent(240, 96, 74, false, 3);
  for (let x = 134; x < 190; x++) for (let j = 0; j < 12; j++) { if (x < 142 || x > 182) continue; T.px(x, yb - 12 + j, at(Wd, j === 0 ? 3.4 : j > 9 ? 0.8 : 2.2 + (hash(x >> 3, 3, 2) < 0.2 ? -0.5 : 0))); } for (const x of [144, 176]) for (let j = 0; j < 8; j++) T.px(x, yb - 8 + j, Wd[1]);
  foot(T, 10, 330, yb + 8, { h: 6 }); tufts(T, 20, 320, yb + 8, 8); });

// 20: a covered wagon wrecked: the front wheel gone and the bed dropped on its axle, the rear wheel standing, the cover torn off its hoops
export const wagonWreck = () => mk(320, 150, (T, W, H) => { const yb = H - 8, bx0 = 70, bx1 = 230, yr = yb - 46, yf = yb - 30, bedy = (x) => yr + (yf - yr) * (x - bx0) / (bx1 - bx0);
  const top = (x) => Math.round(bedy(x)) - 40 + Math.round(Math.abs(Math.sin(((x - bx0) / (bx1 - bx0)) * 3.14)) * -4) + Math.round(3 * Math.sin((((x - bx0 - 8) % 30 + 30) % 30) / 30 * 3.14));
  for (const x of [bx0 + 8, bx0 + 38, bx0 + 68, bx0 + 98, bx0 + 128]) { const y1 = Math.round(bedy(x)) - 1, y0 = x > bx0 + 100 ? top(x) + 6 : top(x); for (let y = y0; y < y1; y++) for (let i = 0; i < 4; i++) T.px(x + i, y, at(Wd, i === 0 ? 1.2 : i === 3 ? 3.2 : 2.2)); }
  for (let x = bx0 + 4; x < bx0 + 100; x++) { const yt = top(x), yb2 = Math.round(bedy(x)) - 1; for (let y = yt; y < yb2; y++) { const f = (y - yt) / (yb2 - yt); if (f > 0.55 && x > bx0 + 70 && ((x * 5 + y * 3) % 17 < 6)) continue; if (x > bx0 + 84 && y > yt + 10 + (x % 6) * 2) continue; const g = hash(x >> 3, y >> 3, 6), hp = ((x - bx0 - 8) % 30 + 30) % 30, seam = hp === 0 || hp === 1 || hp === 2; if (hp < 4 && x < bx0 + 96) { T.px(x, y, hp === 3 ? at(St, 4.6) : at(St, 2.2)); continue; } T.px(x, y, y === yt || y === yt + 1 ? at(St, 5.2) : seam ? at(St, 2.6) : at(St, 3.5 + (x > bx0 + 70 ? 0.4 : 0) + (g < 0.18 ? -0.5 : g > 0.9 ? 0.5 : 0) + (x >= bx0 + 98 ? 0.5 : 0))); } }
  for (let i = 0; i < 5; i++) { const x = bx0 + 90 + i * 10, yt = top(x) + 8; for (let j = 0; j < 16 + (i % 3) * 8; j++) { T.px(x + Math.round(Math.sin(j / 4 + i) * 2), yt + j, at(St, 3.2 + (i % 2) * 0.6)); T.px(x + 1 + Math.round(Math.sin(j / 4 + i) * 2), yt + j, at(St, 3.8)); } }
  for (let x = bx0; x < bx1; x++) { const y = Math.round(bedy(x)); for (let j = 0; j < 20; j++) { const lx = (x - bx0) % 16; let t = 2.3 + (j === 0 ? 1.1 : j > 16 ? -1.2 : 0) + (lx === 0 ? -1 : 0) + (hash((x - bx0) >> 4, j >> 3, 4) < 0.2 ? -0.4 : 0); if (j % 10 === 9) t -= 0.8; if (x > bx1 - 4) t += 0.5; T.px(x, y + j, at(Wd, t)); } }
  for (const x of [bx0 + 24, bx0 + 84, bx1 - 14]) for (let j = 0; j < 20; j++) for (let i = 0; i < 4; i++) T.px(x + i, Math.round(bedy(x + i)) + j, at(Ir, 2.4 + (i === 3 ? 0.8 : 0)));
  wheelDisc(T, bx0 + 34, yb - 22, 22, { rim: 4, spokes: 12, hub: 5, rot: 0.1 });
  T.rect(bx1 - 20, yb - 18, 24, 6, Ir[2]); T.rect(bx1 - 20, yb - 18, 24, 1, Ir[4]); beam(T, bx1 - 6, yb - 12, bx1 + 66, yb - 4, 7, 2.1); for (let j = 0; j < 5; j++) for (let i = 0; i < 10; i++) T.px(bx1 + 60 + i, yb - 8 + j, at(Ir, 2 + (i > 6 ? 1 : 0)));
  for (let y = yb - 102; y < yb - 36; y++) for (let i = 0; i < 4; i++) T.px(bx1 - 10 + i - (y < yb - 90 ? 0 : 0), y, at(Ir, i === 0 ? 1.4 : i === 3 ? 3.4 : 2.4)); for (let x = bx1 - 10; x < bx1 + 12; x++) for (let j = 0; j < 3; j++) T.px(x, yb - 102 + j, at(Ir, j === 0 ? 3.4 : 2));
  for (let y = yb - 90; y < yb - 72; y++) for (let x = bx1 + 6; x < bx1 + 15; x++) T.px(x, y, (y < yb - 88 || y > yb - 74 || x < bx1 + 8 || x > bx1 + 12) ? Ir[2] : Dp[0]); T.px(bx1 + 10, yb - 91, Ir[3]);
  for (let i = 0; i < 4; i++) { const x = bx0 + 80 + i * 22; for (let j = 0; j < 3; j++) T.px(x + j, yb - 3, at(Wd, 3 - j * 0.6)); }
  foot(T, 40, 300, yb + 8, { h: 6 }); tufts(T, 50, 290, yb + 8, 8); });

// 21: a wayside shrine: a post with a niche under a little shingled roof, a saint with a crown of antlers, offerings and a candle stub
export const shrineNiche = () => mk(150, 140, (T, W, H) => { const yb = H - 8, cx = 75, S = new Shape(W, H, false);
  for (let y = yb - 54; y < yb; y++) for (let i = 0; i < 16; i++) T.px(cx - 8 + i, y, at(Wd, i === 0 ? 1.2 : i === 15 ? 3.4 : i > 11 ? 2.9 : 2.2 + (hash(i >> 1, y >> 3, 2) < 0.16 ? -0.5 : 0)));
  for (let y = yb - 8; y < yb; y++) for (let x = cx - 18; x < cx + 18; x++) T.px(x, y, at(St, y === yb - 8 ? 4.6 : 2.6 + (x > cx + 10 ? 0.7 : 0)));
  const bx0 = cx - 22, bx1 = cx + 22, by0 = yb - 100, by1 = yb - 54; for (let y = by0; y < by1; y++) for (let x = bx0; x < bx1; x++) T.px(x, y, at(Wd, 2.1 + (x >= bx1 - 4 ? 0.9 : x < bx0 + 3 ? -0.7 : 0) + (y < by0 + 3 ? 0.8 : 0) + (hash(x >> 3, y >> 3, 5) < 0.15 ? -0.5 : 0)));
  for (let y = by0 + 8; y < by1 - 8; y++) for (let x = bx0 + 6; x < bx1 - 6; x++) { const dx = (x - cx) / 16, ok = y > by0 + 14 || Math.hypot(dx, (y - (by0 + 14)) / 8) < 1; if (ok) T.px(x, y, x < bx0 + 9 ? Bk[0] : Dp[0] + 0 === 0 ? Lf[0] : Lf[0]); }
  for (let y = by0 + 16; y < by1 - 10; y++) { const f = (y - (by0 + 16)) / 20; for (let x = cx - 4; x < cx + 4; x++) { if (y < by0 + 22 && Math.abs(x - cx) > 3) continue; T.px(x, y, at(Wd, 2.6 + (x > cx ? 0.6 : 0) + (y < by0 + 22 ? 0.8 : 0))); } }
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { T.px(cx + s * (3 + (i >> 1)), by0 + 16 - i, Wx[1]); T.px(cx + s * (3 + (i >> 1)) + s, by0 + 16 - i, Wx[0]); } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) T.px(cx + s * (8 + i), by0 + 10 - i, Wx[1]);
  for (let x = bx0 - 2; x < bx1 + 2; x++) { T.px(x, by1, at(Wd, 3.4)); T.px(x, by1 + 1, at(Wd, 3)); T.px(x, by1 + 2, at(Wd, 1.2)); }
  roof(T, cx, by0 + 4, 24, 18, { kind: 'shingle', ov: 6, seed: 3 });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) T.px(bx0 + 8 + i, by1 - 4 + j - 4, at(Wx, 0.4 + (j === 0 ? 0.8 : 0) + (i > 2 ? 0.3 : 0))); for (let i = 0; i < 6; i++) T.px(bx0 + 4 + i + 12, by1 - 5, Wx[1]);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) T.px(bx1 - 12 + i, by1 - 9 + j, at(Wx, 1.4 - (i > 2 ? 0.4 : 0))); T.flames.push([bx1 - 10, by1 - 12]); T.px(bx1 - 10, by1 - 11, Fl[3]); T.px(bx1 - 10, by1 - 10, Fl[2]);
  for (let k = 0; k < 8; k++) T.px(cx - 24 + k * 6, by1 + 3 + (k % 2), Gr[2]); foot(T, 20, 130, yb + 8, { h: 6 }); tufts(T, 24, 126, yb + 8, 5); });
export const C = [
  { k: 'bridge_piers_arch', title: 'Ruined bridge piers with one arch standing', paint: bridgePiers },
  { k: 'bridge_fallen_deck', title: 'Fallen bridge: the deck sagging into the river', paint: fallenBridge },
  { k: 'standing_stones', title: 'Three mossy standing stones', paint: standingStones },
  { k: 'barrow_doorway', title: 'Barrow mound with a stone doorway, no leaf', paint: barrowMound },
  { k: 'poacher_tents', title: "Poachers' tent pair", paint: poacherTents },
  { k: 'wagon_wreck', title: 'Covered wagon wrecked on its axle', paint: wagonWreck },
  { k: 'shrine_niche', title: 'Wayside shrine: a niche on a post', paint: shrineNiche },
];
