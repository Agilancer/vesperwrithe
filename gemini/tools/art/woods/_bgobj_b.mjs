// Gallowswood bgobj, part B: the cabins and the mill (log courses 24 to 26, doorway 72 x 42, storey 92, eaves 88 up or more).
import { mk, Shape, rng, vn, hash, at, shade, Lf, Bk, Wd, Ea, St, Gr, Cd, Gd, Hl, Ir, Wt, Gl, Wx, Fl, Dp, PALS, foot, tufts, logWall, plankWall, stoneWork, roof, chimney, doorway, win, lantern, wheelDisc, ladder, waterBand, logPile, keep, moss } from './_bgobj_kit.mjs';
const line = (T, x0, y0, x1, y1, c) => { T.line(x0, y0, x1, y1, c); };
const beam = (T, x0, y0, x1, y1, th, b = 2.2) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; T.poly([[x0 + nx * th / 2, y0 + ny * th / 2], [x1 + nx * th / 2, y1 + ny * th / 2], [x1 - nx * th / 2, y1 - ny * th / 2], [x0 - nx * th / 2, y0 - ny * th / 2]], (x, y) => at(Wd, b + (((x - x0) * -ny + (y - y0) * nx) > th * 0.2 ? 0.5 : -0.3))); };

// 9: the woodcutter's cabin: log walls, a turf roof, a stone stack, a lit window with open shutters, a shut plank door, a log pile
export const woodcutter = () => mk(300, 250, (T, W, H) => { const cx = 150, yb = H - 8, wl = 96;
  logWall(T, cx - 65, yb, 130, wl, { ch: 24, seed: 3 }); doorway(T, cx - 24, yb, { kind: 'shut' }); win(T, cx + 22, yb - 72, 24, 30, { lit: true, shutters: true });
  roof(T, cx, yb - wl, 72, 54, { kind: 'turf', ov: 12, seed: 5 }); chimney(T, cx + 26, yb - wl - 54 - 44, yb - wl - 12, 16); logPile(T, cx + 90, yb, 4, 2); logPile(T, cx - 128, yb, 3, 2);
  for (let y = yb - 70; y < yb; y += 1) T.px(cx + 76, y, 0); foot(T, cx - 140, cx + 150, yb + 8, { h: 8 }); tufts(T, cx - 138, cx + 148, yb + 8, 10); });

// 10: the hunter's lodge: a longer log hall, a shingled roof, a porch on posts with its own roof, an antler rack
export const hunterLodge = () => mk(360, 250, (T, W, H) => { const cx = 190, yb = H - 8, wl = 96;
  logWall(T, cx - 70, yb, 140, wl, { ch: 24, seed: 7 }); roof(T, cx, yb - wl, 76, 54, { kind: 'shingle', ov: 12, seed: 4 });
  for (let x = cx - 70; x < cx - 70 + 40 + 40; x++) for (let y = yb - 10; y < yb; y++) { }
  // porch: a deck, two posts, a lean-to roof of shingles under which the door stands
  const px0 = cx - 150; for (let y = yb - 8; y < yb; y++) for (let x = px0; x < cx - 60; x++) T.px(x, y, at(Wd, y === yb - 8 ? 3.4 : y > yb - 4 ? 1.2 : 2.2 + (hash(x >> 3, 1, 3) < 0.2 ? -0.5 : 0)));
  doorway(T, cx - 28, yb, { kind: 'shut', stone: false });
  for (const x of [px0 + 6, px0 + 58]) for (let y = yb - 96; y < yb - 8; y++) for (let i = 0; i < 8; i++) T.px(x + i, y, at(Wd, i === 0 ? 1.4 : i === 7 ? 3.4 : 2.4 + (hash(i, y >> 3, 2) < 0.15 ? -0.5 : 0)));
  for (let x = px0 - 4; x < cx - 64; x++) { const t = (x - (px0 - 4)) / (cx - 60 - (px0 - 4)), yTop = Math.round(yb - 108 - t * 8 + 8 * 0); for (let y = yTop; y < yTop + 14; y++) { const r = y - yTop; T.px(x, y, at(Wd, r === 0 ? 3.4 : r > 11 ? 0.7 : 1.8 + (((x + (Math.floor(r / 5) % 2) * 4) % 8 === 0) ? -0.8 : 0.4) + (x > cx - 76 ? 0.4 : 0))); } }
  // antler rack beside the door: a board with a pair of antlers and a hung skull-less hide
  const ax = cx + 14, ay = yb - 50; for (let y = 0; y < 8; y++) for (let x = 0; x < 52; x++) T.px(ax + x, ay + y, at(Wd, y === 0 ? 3.4 : y === 7 ? 1 : 2.2));
  const antler = (bx, by, d) => { const c = (x, y) => { T.px(x, y, Wx[1]); T.px(x + d, y, Wx[0]); }; for (let i = 0; i < 26; i++) c(Math.round(bx + d * (i * 0.2 + (i > 14 ? (i - 14) * 0.3 : 0))), by - i); for (const [a, L] of [[5, 12], [11, 10], [17, 9], [22, 7]]) for (let i = 1; i < L; i++) c(Math.round(bx + d * (a * 0.2 + (a > 14 ? (a - 14) * 0.3 : 0) + i * 0.7)), by - a - Math.round(i * 0.9)); };
  antler(ax + 12, ay - 1, -1); antler(ax + 40, ay - 1, 1);
  win(T, cx + 40, yb - 66, 20, 26, { lit: false, shutters: false }); T.px(0, 0, 0);
  chimney(T, cx + 36, yb - wl - 54 - 40, yb - wl - 8, 16); foot(T, px0 - 8, cx + 100, yb + 8, { h: 8 }); tufts(T, px0, cx + 98, yb + 8, 10); });

// 11: the poachers' hut behind a split-log stockade: stakes 80 to 110 tall, a gate gap, a plank hut with a thatched roof
export const poacherStockade = () => mk(400, 250, (T, W, H) => { const cx = 200, yb = H - 8, wl = 88;
  plankWall(T, cx - 48, yb - wl, cx + 48, yb, { pw: 12, seed: 8 }); for (const x of [cx - 50, cx + 46]) for (let y = yb - wl; y < yb; y++) for (let i = 0; i < 5; i++) T.px(x + i, y, at(Wd, i === 0 ? 1.2 : i === 4 ? 3.4 : 2.3));
  doorway(T, cx + 8, yb, { kind: 'ajar', stone: false }); roof(T, cx, yb - wl, 52, 46, { kind: 'thatch', ov: 10, seed: 3 });
  const R = rng(5); const stake = (x, h, w = 10) => { for (let y = yb - h + 10; y < yb; y++) for (let i = 0; i < w; i++) { const lx = i; T.px(x + i, y, at(Wd, 1.9 + (lx === 0 ? -0.8 : lx >= w - 2 ? 0.9 : 0) + (hash(x + i, y >> 3, 6) < 0.15 ? -0.5 : 0) + (lx === w - 1 ? 0.5 : 0))); } for (let y = 0; y < 12; y++) { const hw = Math.round((w / 2) * (y / 12)); for (let i = 0; i < w; i++) if (Math.abs(i - w / 2 + 0.5) <= hw + 0.4) T.px(x + i, yb - h + y, at(Wd, 2 + (i >= w / 2 ? 1.2 : -0.4) + (y < 3 ? 0.4 : 0))); } };
  for (let x = cx - 190; x < cx - 36; x += 10) stake(x, 84 + Math.floor(R() * 24)); for (let x = cx + 40; x < cx + 196; x += 10) stake(x, 84 + Math.floor(R() * 24));
  for (const [a, b] of [[cx - 190, cx - 36], [cx + 40, cx + 196]]) for (const yy of [yb - 62, yb - 26]) for (let x = a; x < b; x++) for (let j = 0; j < 5; j++) T.px(x, yy + j, at(Wd, j === 0 ? 3.2 : j === 4 ? 0.9 : 2.1 + (hash(x >> 2, yy, 2) < 0.2 ? -0.5 : 0)));
  for (const x of [cx - 40, cx + 34]) { for (let y = yb - 118; y < yb; y++) for (let i = 0; i < 9; i++) T.px(x + i, y, at(Wd, i === 0 ? 1 : i === 8 ? 3.6 : 2.2)); for (let k = 0; k < 6; k++) T.px(x + 4, yb - 120 - k, Wd[2]); }
  foot(T, cx - 200, cx + 204, yb + 8, { h: 8 }); tufts(T, cx - 196, cx + 200, yb + 8, 12); });

// 12: a ruined cottage: rubble walls fallen away to the right, the gable and its chimney standing, bare rafters, the thatch in a heap
export const ruinedCottage = () => mk(340, 260, (T, W, H) => { const x0 = 60, x1 = 240, yb = H - 8, wl = 96;
  const S = new Shape(W, H, false); const gx = x0 + 6; S.rect(x0, yb - wl, x1, yb, 1); S.poly([[x0, yb - wl], [x0 + 46, yb - wl - 60], [x0 + 92, yb - wl]], 1); S.rect(x0 + 10, yb - wl - 96, x0 + 28, yb - wl - 30, 1);
  const sc = [[x1 - 70, 30], [x1 - 50, 64], [x1 - 36, 40], [x1 - 22, 78], [x1 - 10, 52], [x1, 88]]; for (let i = 0; i < sc.length - 1; i++) { const [a, ha] = sc[i], [b] = sc[i + 1]; for (let x = a; x <= b; x++) for (let y = yb - wl; y < yb - ha; y++) S.set(x, y, 0); }
  for (let x = x1 - 70; x <= x1; x++) for (let y = yb - wl; y < yb - 88 + Math.round((vn(x, 0, 8, 3) * 50)); y++) S.set(x, y, 0);
  stoneWork(T, x0, yb - wl - 100, x1, yb, { b: 3, seed: 11, moss: true }); keep(T, S, x0 - 2, yb - wl - 100, x1 + 2, yb);
  for (let i = 0; i < 24; i++) { const x = x0 + 10 + i * 7; for (let y = yb - wl - 3 - Math.round(Math.abs((x - x0 - 46)) * 0.65); y < yb - wl + 1; y++) if (false) T.px(x, y, 0); }
  for (let y = yb - wl - 60; y < yb - wl; y++) for (let x = x0 + 46 - 2; x < x0 + 48; x++) { }
  doorway(T, x0 + 118, yb, { kind: 'open', stone: false }); for (let x = x0 + 118 - 33; x < x0 + 118 + 34; x++) for (let y = yb - 88; y < yb - 80; y++) T.px(x, y, at(St, y === yb - 88 ? 5 : 3.2));
  for (let y = yb - 70; y < yb - 36; y++) for (let x = x0 + 40; x < x0 + 62; x++) T.px(x, y, Lf[0]); for (let x = x0 + 36; x < x0 + 66; x++) { T.px(x, yb - 72, St[5]); T.px(x, yb - 71, St[4]); T.px(x, yb - 35, St[2]); }
  beam(T, x0 + 4, yb - wl, x0 + 56, yb - wl - 62, 6, 2.2); beam(T, x0 + 86, yb - wl - 2, x0 + 40, yb - wl - 66, 6, 2.4); beam(T, x0 + 66, yb - wl - 10, x0 + 120, yb - wl - 40, 5, 2.4); for (let y = yb - wl - 68; y < yb - wl - 20; y++) for (let i = 0; i < 6; i++) T.px(x0 + 38 + i + (y - yb + wl + 68) * 0.1 | 0, y, at(Wd, 1.6 + (i > 3 ? 1 : 0)));
  const R = rng(3); for (let x = x1 - 90; x < x1 + 50; x++) { const e = Math.min(x - (x1 - 90), x1 + 50 - x), h = Math.min(20, e * 0.5) * (0.7 + 0.3 * vn(x, 0, 12, 4)); for (let y = yb - Math.round(h); y < yb; y++) { const g = hash(x >> 1, y >> 1, 4); T.px(x, y, at(Wd, 2.8 + (g < 0.3 ? -0.9 : g > 0.8 ? 0.6 : 0) + (y === yb - Math.round(h) ? 0.6 : 0))); } }
  for (let i = 0; i < 5; i++) { const x = x1 - 60 + R() * 100, y = yb - 12 - R() * 8; beam(T, x, y, x + 26 + R() * 16, y - 8 + R() * 14, 5, 2.2); }
  for (let i = 0; i < 9; i++) { const x = x1 - 110 + R() * 150, w = 8 + R() * 10; for (let j = 0; j < 7; j++) for (let k = 0; k < w; k++) if (T.get(x + k, yb - 8 + j) >>> 24 === 0 || true) T.px(x + k, yb - 7 + j - (k > w * 0.3 && k < w * 0.7 ? 2 : 0), at(St, 2.6 + (k > w * 0.6 ? 0.8 : 0) + (j === 0 ? 0.7 : 0))); }
  foot(T, x0 - 30, x1 + 60, yb + 8, { h: 7 }); tufts(T, x0 - 20, x1 + 50, yb + 8, 10); });

// 13: the mill, whole: stone ground storey, timber upper storey with a hoist door and beam, a shingled gable, the wheel (132 across) at the
// gable end fed from a trestled flume, the mill-pool at its foot
export const millWhole = () => mk(400, 330, (T, W, H) => { const yb = H - 8, mx0 = 150, mx1 = 306, g = 100, up = 84, ye = yb - g - up, wcx = mx0 + 34, wcy = yb - 70, R = 56;
  stoneWork(T, mx0, yb - g, mx1, yb, { b: 3, seed: 7, moss: true }); plankWall(T, mx0 + 2, yb - g - up, mx1 - 2, yb - g, { pw: 14, seed: 4 });
  for (const x of [mx0, mx0 + 78, mx1 - 5]) for (let y = yb - g - up; y < yb - g; y++) for (let i = 0; i < 5; i++) T.px(x + i, y, at(Wd, i === 0 ? 1.2 : i === 4 ? 3.4 : 2.4)); for (let x = mx0; x < mx1; x++) for (let j = 0; j < 6; j++) T.px(x, yb - g + j - 3, at(Wd, j === 0 ? 3.4 : j > 3 ? 1 : 2.3));
  doorway(T, mx1 - 36, yb, { kind: 'shut' }); for (let y = yb - 74; y < yb - 36; y++) for (let x = mx0 + 62; x < mx0 + 78; x++) T.px(x, y, (x < mx0 + 64 || y < yb - 72) ? St[2] : Lf[0]);
  const hx = mx0 + 104; for (let y = yb - g - 64; y < yb - g - 8; y++) for (let x = hx; x < hx + 40; x++) T.px(x, y, x < hx + 3 || x > hx + 36 ? at(Wd, x < hx + 3 ? 1 : 3) : Lf[0]); for (let x = hx - 4; x < hx + 44; x++) for (let j = 0; j < 6; j++) T.px(x, yb - g - 70 + j, at(Wd, j === 0 ? 3.4 : 1.6));
  for (let x = mx1 - 30; x < mx1 + 40; x++) for (let j = 0; j < 7; j++) T.px(x, yb - g - up + 6 + j - 0, at(Wd, j === 0 ? 3.4 : j > 4 ? 1 : 2.3)); for (let i = 0; i < 50; i++) T.px(mx1 + 36, yb - g - up + 13 + i, at(Wd, 3.2 - (i % 3 === 0 ? 0.8 : 0)));
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (Math.hypot(x - 3.5, y - 3.5) < 4) T.px(mx1 + 33 + x, yb - g - up + 7 + y, Ir[x > 3 ? 4 : 2]); for (let y = yb - g - up + 61; y < yb - g - up + 69; y++) for (let x = mx1 + 31; x < mx1 + 41; x++) T.px(x, y, y === yb - g - up + 61 ? Wd[3] : x === mx1 + 31 ? Wd[1] : Wd[2]);
  roof(T, (mx0 + mx1) / 2, ye, 80, 58, { kind: 'shingle', ov: 12, seed: 6 });
  // flume on trestles feeding the wheel from the left
  const fy = wcy - R - 18; for (let x = 6; x < wcx + 10; x++) for (let j = 0; j < 14; j++) T.px(x, fy + j, at(Wd, j === 0 ? 3.4 : j > 11 ? 0.9 : j === 1 ? 2.8 : 2 + (hash(x >> 3, j, 4) < 0.15 ? -0.5 : 0)));
  for (const x of [14, 62, 110]) { for (let y = fy + 14; y < yb; y++) for (let i = 0; i < 7; i++) T.px(x + i, y, at(Wd, i === 0 ? 1.2 : i === 6 ? 3.2 : 2.2)); } for (const [a, b] of [[14, 62], [62, 110]]) beam(T, a + 3, yb - 8, b + 3, fy + 18, 5, 2.0);
  wheelDisc(T, wcx, wcy, R, { rim: 5, spokes: 8, hub: 8, paddles: 10, nPad: 16, rot: 0.3 });
  waterBand(T, wcx - 80, wcx + 86, yb - 14, yb, { seed: 3 }); for (let y = yb - 14; y < yb; y++) { T.px(wcx - 81, y, St[3]); T.px(wcx + 86, y, St[3]); }
  // the race: a 14 px sheet poured off the flume's lip onto the wheel's crest, and a 12 px fall shed from the buckets on its far side
  // into the tail-race, foam heaped where it lands. Streaks in 2 px bands, dashed every few rows so it reads as falling; the moon on its
  // left edge. (One frame: the library has no animation, so the foam does not churn.)
  const sheet = (x0, w, y0, y1, sd) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) { const band = (i >> 1) % 3, dash = ((y + (i >> 1) * 5 + sd) % (7 + band * 2)) < 3;
      T.px(x0 + i, y, i === 0 ? Gl[4] : i === w - 1 ? Wt[1] : band === 0 ? (dash ? Gl[5] : Gl[3]) : band === 1 ? (dash ? Gl[3] : Wt[3]) : (dash ? Wt[3] : Wt[2])); } };
  const foam = (cx, y, w) => { for (const [dx, dy, rx, ry] of [[0, 0, w / 2 + 2, 3], [-w / 2, 2, 4, 2], [w / 2, 1, 4, 2], [-2, -3, 4, 2]]) for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / ry) ** 2 <= 1) T.px(Math.round(cx + dx + i), Math.round(y + dy + j), j < 0 ? Wx[2] : j === 0 ? Wx[1] : Gl[4]); };
  sheet(wcx + 2, 14, fy + 12, wcy - R + 6, 0); for (let i = -1; i < 16; i++) { T.px(wcx + 1 + i, wcy - R + 6, Wx[1]); if (i > 1 && i < 13) T.px(wcx + 1 + i, wcy - R + 5, Wx[2]); }
  sheet(wcx + R - 4, 12, wcy - 24, yb - 14, 4); foam(wcx + R + 2, yb - 14, 12);
  foot(T, 0, mx0 - 20, yb + 8, { h: 6 }); foot(T, wcx + 86, W - 10, yb + 8, { h: 8 }); tufts(T, wcx + 90, W - 14, yb + 8, 8); });

// 14: a different ruin: a mill's stone gable stood alone, roof and floors gone, its sockets and sills showing
export const millRuin = () => mk(300, 270, (T, W, H) => { const yb = H - 8, x0 = 70, w = 130, wl = 104, S = new Shape(W, H, false);
  S.rect(x0, yb - wl, x0 + w, yb, 1); const cx = x0 + w / 2; S.poly([[x0, yb - wl], [x0 + 20, yb - wl - 50], [x0 + 44, yb - wl - 78], [x0 + 62, yb - wl - 70], [x0 + 74, yb - wl - 52], [x0 + 112, yb - wl - 26], [x0 + w, yb - wl]], 1);
  for (let x = x0 + w - 24; x < x0 + w; x++) for (let y = yb - wl; y < yb - wl + 24 + Math.round(vn(x, 2, 8, 3) * 28); y++) S.set(x, y, 0);
  stoneWork(T, x0 - 2, yb - wl - 82, x0 + w + 2, yb, { b: 3, seed: 13, moss: true }); keep(T, S, x0 - 2, yb - wl - 82, x0 + w + 2, yb);
  doorway(T, cx - 10, yb, { kind: 'open', stone: false }); for (let x = cx - 10 - 33; x < cx - 10 + 34; x++) for (let y = yb - 88; y < yb - 79; y++) T.px(x, y, at(St, y === yb - 88 ? 5 : 3.3));
  for (let y = yb - wl - 30; y < yb - wl + 8; y++) for (let x = cx - 8; x < cx + 8; x++) { const e = Math.hypot((x - cx) / 8, Math.max(0, (yb - wl - 14) - y) / 16); if (y >= yb - wl - 14 || e < 1) T.px(x, y, Lf[0]); } for (let x = cx - 10; x < cx + 10; x++) T.px(x, yb - wl + 8, St[2]);
  for (const sy of [yb - wl - 6, yb - 60]) for (const sx of [x0 + 14, x0 + 36, x0 + w - 44, x0 + w - 20]) if (sy === yb - wl - 6 ? false : true) for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) T.px(sx + x, sy + y, x < 2 || y < 2 ? St[1] : Lf[0]);
  beam(T, x0 + 18, yb - wl - 8, x0 + 52, yb - wl + 6, 7, 2.0); for (let i = 0; i < 6; i++) { const x = x0 + w + 4 + i * 12, h = 8 + Math.round(vn(x, 0, 8, 2) * 14); for (let y = yb - h; y < yb; y++) for (let k = 0; k < 12; k++) T.px(x + k, y, at(St, 2.8 + ((k + y) % 7 < 2 ? -0.7 : 0) + (k > 9 ? 0.6 : 0) + (y === yb - h ? 0.9 : 0))); }
  wheelDisc(T, x0 - 26, yb - 24, 22, { rim: 5, spokes: 6, hub: 5, rot: 1.4 }); T.rect(x0 - 50, yb - 8, 90, 8, Ea[1]);
  foot(T, x0 - 40, x0 + w + 90, yb + 8, { h: 7 }); tufts(T, x0 - 30, x0 + w + 80, yb + 8, 9); });
export const B = [
  { k: 'woodcutter_cabin', title: "Woodcutter's cabin with a lit window", paint: woodcutter },
  { k: 'hunter_lodge', title: "Hunter's lodge with a porch and antler rack", paint: hunterLodge },
  { k: 'poacher_stockade_hut', title: "Poachers' stockaded hut", paint: poacherStockade },
  { k: 'ruined_cottage', title: 'Ruined cottage with the roof fallen in', paint: ruinedCottage },
  { k: 'mill_whole', title: 'The mill, whole, with its wheel and flume, the race pouring over the wheel', paint: millWhole },
  { k: 'mill_ruin_gable', title: "A ruined mill's stone gable", paint: millRuin },
];
