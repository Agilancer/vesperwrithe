// Gallowswood bgobj, part D: the gibbet, the well, the charnel cart, the ferry landing, the hollow's mouth, the stump lookout, the waystone, the gate lamp, the wolf den.
import { mk, Shape, rng, vn, hash, at, Lf, Bk, Wd, Ea, St, Gr, Gd, Hl, Ir, Wt, Gl, Wx, Fl, Dp, PALS, foot, tufts, stoneWork, roof, wheelDisc, waterBand, ladder, keep, moss, lichen, lantern, roots, limb, trunk } from './_bgobj_kit.mjs';
import { crow } from './_parallax_kit.mjs';
const beam = (T, x0, y0, x1, y1, th, b = 2.2) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; T.poly([[x0 + nx * th / 2, y0 + ny * th / 2], [x1 + nx * th / 2, y1 + ny * th / 2], [x1 - nx * th / 2, y1 - ny * th / 2], [x0 - nx * th / 2, y0 - ny * th / 2]], (x, y) => at(Wd, b + (((x - x0) * -ny + (y - y0) * nx) > th * 0.2 ? 0.5 : -0.3))); };
const post = (T, x, y0, y1, w, b = 2.3) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(Wd, b + (i === 0 ? -1.1 : i >= w - 2 ? 1 : 0) + (hash(i >> 1, y >> 3, 3) < 0.15 ? -0.5 : 0))); };

// 22: the gibbet (post 210, an arm, a hung iron cage whose foot is 110 up, crows) and the crossroads signpost (boards 58 to 90 up)
export const gibbet = () => mk(260, 232, (T, W, H) => { const yb = H - 8, gx = 60;
  post(T, gx, yb - 212, yb, 14, 2.1); beam(T, gx + 7, yb - 150, gx + 60, yb - 204, 8, 2.1); post(T, gx - 4, yb - 218, yb - 204, 6, 2); for (let x = gx - 4; x < gx + 88; x++) for (let j = 0; j < 10; j++) T.px(x, yb - 212 + j, at(Wd, j === 0 ? 3.4 : j > 7 ? 0.9 : 2.1));
  const cx = gx + 80; for (let y = yb - 202; y < yb - 168; y++) T.px(cx + (y % 6 < 3 ? 0 : 1), y, Ir[3]);
  for (let y = yb - 168; y < yb - 122; y++) for (let x = cx - 12; x < cx + 12; x++) { const edge = x < cx - 10 || x > cx + 9, bar = (x - cx + 12) % 6 === 0, ring = y < yb - 164 || y > yb - 126 || (y - yb) % 14 === 0; T.px(x, y, ring ? at(Ir, 3.2) : edge || bar ? at(Ir, x > cx ? 3.4 : 1.6) : y > yb - 150 ? Lf[0] : Dp[0]); }
  for (let x = cx - 14; x < cx + 14; x++) T.px(x, yb - 121, Ir[2]); const sx = 190; post(T, sx, yb - 136, yb, 10, 2.2);
  const board = (y, dir, L) => { for (let j = 0; j < 12; j++) for (let i = 0; i < L; i++) { const x = dir > 0 ? sx + 10 + i : sx - i - 1, tip = i > L - 7 ? j < (i - (L - 7)) || 11 - j < (i - (L - 7)) : false; if (tip) continue; T.px(x, y + j, at(Wd, j === 0 ? 3.4 : j > 9 ? 1 : 2.3 + (hash(i >> 2, j, y) < 0.14 ? -0.5 : 0))); } for (let k = 0; k < L - 14; k += 7) T.px(dir > 0 ? sx + 14 + k : sx - 14 - k, y + 5, Wd[1]); };
  board(yb - 128, 1, 34); board(yb - 114, -1, 32); board(yb - 100, 1, 28);
  const R = rng(3); crow(new Shape(W, H, false), R, 0, 0); const S = new Shape(W, H, false); crow(S, gx + 44, yb - 216, 1.6, 0.3); crow(S, gx + 6, yb - 222, 1.4, 0.2); S.paint(T, [null, { s: Lf[0], b: Lf[0], m: Lf[1], h: Gr[2], tex: 'plain' }], { rim: 1 });
  foot(T, 30, 240, yb + 8, { h: 6 }); tufts(T, 36, 236, yb + 8, 7); });

// 23: a stone well: kerb 30, two posts to 106, a shingled roof, a windlass at 92 with its rope and bucket
export const stoneWell = () => mk(180, 140, (T, W, H) => { const yb = H - 8, cx = 90;
  post(T, cx - 34, yb - 84, yb - 16, 8, 2.2); post(T, cx + 26, yb - 84, yb - 16, 8, 2.2);
  stoneWork(T, cx - 44, yb - 26, cx + 44, yb, { b: 3, seed: 14, moss: true }); for (let x = cx - 46; x < cx + 46; x++) for (let j = 0; j < 4; j++) T.px(x, yb - 30 + j, at(St, j === 0 ? 5.2 : j === 1 ? 4.2 : 3));
  for (let x = cx - 28; x < cx + 28; x++) for (let j = 0; j < 7; j++) T.px(x, yb - 84 + j, at(Wd, j === 0 ? 3.4 : j > 5 ? 1 : 2.4 + (x > cx + 16 ? 0.4 : 0)));
  for (let y = yb - 72; y < yb - 62; y++) for (let x = cx - 28; x < cx + 28; x++) T.px(x, y, at(Wd, 1.8 + (y === yb - 72 ? 1.3 : y > yb - 66 ? -0.8 : 0) + ((x + 3) % 9 === 0 ? -0.7 : 0)));
  for (let y = yb - 62; y < yb - 42; y++) T.px(cx - 6 + (y % 5 < 3 ? 0 : 1), y, Wd[3]);
  for (let x = cx + 28; x < cx + 40; x++) T.px(x, yb - 68, Ir[3]); for (let y = yb - 68; y < yb - 54; y++) T.px(cx + 39, y, Ir[3]); for (let x = cx + 36; x < cx + 44; x++) T.px(x, yb - 54, Ir[2]);
  for (let y = yb - 42; y < yb - 32; y++) for (let x = cx - 12; x < cx; x++) T.px(x, y, at(Wd, 2 + (x === cx - 12 ? -0.8 : x === cx - 1 ? 0.7 : 0) + ((y - yb) % 5 === 0 ? -0.8 : 0))); for (const y of [yb - 40, yb - 34]) for (let x = cx - 13; x < cx + 1; x++) T.px(x, y, Ir[2]);
  roof(T, cx, yb - 84, 40, 20, { kind: 'shingle', ov: 5, seed: 2 }); foot(T, cx - 64, cx + 68, yb + 8, { h: 6 }); tufts(T, cx - 60, cx + 64, yb + 8, 6); });

// 24: the charnel pit: a spoil heap, a hand cart (bed 30, wheels 30) tipped up with its shrouded load, a spade, loose bones
export const charnelCart = () => mk(300, 130, (T, W, H) => { const yb = H - 8, S = new Shape(W, H, false);
  for (let x = 10; x < 140; x++) { const u = (x - 75) / 65, h = Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * 36 + (vn(x, 0, 8, 2) - 0.5) * 5); for (let y = yb - h; y < yb; y++) S.set(x, y, 6); }
  S.paint(T, PALS, { rim: 2, seed: 4 }); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (S.get(x, y) && vn(x, y, 5, 3) > 0.7) T.px(x, y, Ea[x % 2 ? 1 : 3]);
  for (let y = yb - 104; y < yb - 14; y++) T.px(112, y, Wd[3]); T.rect(106, yb - 108, 14, 4, Wd[2]); T.rect(104, yb - 24, 10, 8, Ir[3]); for (let y = yb - 44; y < yb - 36; y++) for (let x = 111; x < 118; x++) T.px(x, y, Wd[1]);
  const cx0 = 160, cx1 = 262, cy = (x) => yb - 46 + Math.round((x - cx0) * 0.12);
  for (let x = cx0; x < cx1; x++) { const y = cy(x); for (let j = 0; j < 9; j++) { const lx = (x - cx0) % 14; T.px(x, y + j, at(Wd, 2.3 + (j === 0 ? 1.2 : j > 6 ? -1.2 : 0) + (lx === 0 ? -1 : 0))); } for (const k of [0, 1]) T.px(x, y - 6 - k * 0, Wd[1]); }
  for (const x of [cx0 + 2, cx1 - 6]) for (let y = cy(x) - 18; y < cy(x); y++) for (let i = 0; i < 4; i++) T.px(x + i, y, at(Wd, i === 0 ? 1.4 : 2.6));
  beam(T, cx1 - 2, cy(cx1) + 3, cx1 + 34, yb - 2, 6, 2.1);
  for (let k = 0; k < 2; k++) { const bx = cx0 + 8 + k * 6, by = cy(bx) - 8 - k * 11, L = 84; for (let x = 0; x < L; x++) { const t = x / L, hw = t < 0.12 ? 3 + t * 40 : t < 0.3 ? 8.5 - (t - 0.12) * 8 : 7 - (t - 0.3) * 7 + (t > 0.55 && t < 0.8 ? 0.8 : 0) - (t > 0.9 ? (t - 0.9) * 40 : 0); for (let j = -Math.round(hw); j <= Math.round(hw); j++) { const yy = by + j + Math.round(x * 0.1), top = j < -hw + 2.2, bot = j > hw - 2; let c = at(Wx, 0.5 + (top ? 0.9 : bot ? -0.5 : 0.2)); if (x % 17 === 12 || (t > 0.1 && t < 0.14)) c = at(Ea, 3.4); if (x < 2 || x > L - 3) c = Wx[0]; T.px(bx + x, yy, c); } }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (Math.hypot(i - 1.5, j - 1.5) < 2.2) T.px(bx - 3 + i, by + j - 2, Wx[1]); }
  wheelDisc(T, cx0 + 46, yb - 14, 15, { rim: 3, spokes: 8, hub: 3, rot: 0.5 });
  for (const [x, y, L] of [[18, 6, 12], [138, 3, 10], [250, 3, 9], [60, 4, 8]]) { for (let i = 0; i < L; i++) T.px(x + i, yb - y, Wx[i < 2 || i > L - 3 ? 1 : 0]); T.px(x, yb - y - 1, Wx[1]); T.px(x + L - 1, yb - y + 1, Wx[1]); }
  foot(T, 0, 290, yb + 8, { h: 5 }); tufts(T, 6, 284, yb + 8, 4); });

// 25: a ferry landing: a plank jetty 16 over the water on piles, a ferry post to 94 with a lantern, a punt moored with a rope
export const ferryLanding = () => mk(400, 170, (T, W, H) => { const yb = H - 8, wy = yb - 18, dk = yb - 34;
  for (let x = 0; x < 60; x++) { const top = yb - 40 + Math.round(Math.max(0, x - 40) * 1.2); for (let y = top; y < yb; y++) T.px(x, y, y < top + 3 ? Gr[2] : at(Ea, 2.2 + (vn(x, y, 6, 2) > 0.6 ? 0.5 : 0))); }
  waterBand(T, 60, 392, wy, yb, { seed: 7 });
  for (const px of [76, 120, 164, 208]) post(T, px, dk, yb - 2, 9, 2.0);
  for (let x = 56; x < 224; x++) for (let j = 0; j < 8; j++) { const lx = (x - 56) % 14; T.px(x, dk + j - 8 + 8 - 8, at(Wd, 2.3 + (j === 0 ? 1.1 : j > 5 ? -1.1 : 0) + (lx === 0 ? -1 : 0) + (hash((x - 56) / 14, 1, 3) < 0.2 ? -0.5 : 0))); }
  post(T, 206, dk - 96, dk, 8, 2.3); for (let x = 190; x < 216; x++) T.px(x, dk - 92, Ir[3]); for (let y = dk - 96; y < dk - 84; y++) T.px(190, y, Ir[3]); lantern(T, 191, dk - 76 - 4); for (let y = dk - 96 + 0; y < dk - 92; y++) T.px(206, y, Wd[3]);
  for (let x = 140; x < 150; x++) for (let j = 0; j < 12; j++) { } 
  const bx0 = 250, bx1 = 372; for (let x = bx0; x < bx1; x++) { const t = (x - bx0) / (bx1 - bx0), u = Math.abs(t - 0.5) * 2, top = wy - 14 - Math.round(u * u * 8) + 6, bot = wy + 2 + Math.round(u * u * 3); for (let y = top - 0; y < bot; y++) { const r = y - top; T.px(x, y, at(Wd, 1.6 + (r === 0 ? 1.8 : r > 10 ? -0.9 : (r % 5 === 0 ? -0.8 : 0)) + (x > bx1 - 14 ? 0.5 : 0) + (hash(x >> 3, r >> 2, 4) < 0.14 ? -0.4 : 0))); } }
  for (let x = bx0 + 30; x < bx0 + 34; x++) for (let y = wy - 14; y < wy - 4; y++) T.px(x, y, Wd[3]); for (let x = bx0 + 70; x < bx0 + 74; x++) for (let y = wy - 14; y < wy - 4; y++) T.px(x, y, Wd[3]);
  for (let x = 214; x < bx0 + 2; x++) T.px(x, dk + 4 + Math.round(Math.sin((x - 214) / 40 * 3.14) * 6), Wd[3]);
  for (let x = bx0 - 4; x < bx1 + 8; x++) T.px(x, wy + 3, Gl[1]); foot(T, 0, 50, yb + 8, { h: 6 }); });

// 26: the hollow's mouth: a collapsed hillside with a cave under a root arch, the opening 100 wide and 72 high, hanging roots, a fallen trunk
export const rootfall = () => mk(380, 250, (T, W, H) => { const yb = H - 8, S = new Shape(W, H, false), cx = 190, R = rng(7);
  for (let x = 12; x < 368; x++) { const u = (x - cx) / 178, h = Math.round(Math.pow(Math.max(0, 1 - u * u), 0.7) * 160 + (vn(x, 0, 14, 3) - 0.5) * 8); for (let y = yb - h; y < yb; y++) S.set(x, y, 6); }
  for (let y = yb - 72; y < yb; y++) { const f = (y - (yb - 72)) / 72, hw = 50 * Math.sqrt(Math.min(1, f * 1.5 + 0.05)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) S.set(x, y, 0); }
  S.paint(T, PALS, { rim: 2, seed: 5 }); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (S.get(x, y) && (vn(x, y, 6, 3) > 0.7)) T.px(x, y, Ea[x % 3 ? 1 : 3]); for (let x = 12; x < 368; x++) { let y = 0; while (y < H && !S.get(x, y)) y++; for (let j = 0; j < 5; j++) T.px(x, y + j, j < 2 ? Gr[3] : Gr[2]); }
  for (let y = yb - 72; y < yb; y++) { const f = (y - (yb - 72)) / 72, hw = 50 * Math.sqrt(Math.min(1, f * 1.5 + 0.05)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, y, (x < cx - hw + 6 || y < yb - 62) ? Dp[0] : Lf[0]); }
  const S2 = new Shape(W, H, false); const arch = (dir) => { let x = cx + dir * 66, y = yb, w = 20; for (let s = 0; s < 6; s++) { const nx = x - dir * (4 + s * 1.2) , ny = y - 20 - (s > 3 ? 4 : 0), ox = dir * (s < 3 ? -2 : -9); S2.seg(x, y, x + ox * 1, ny, w, w * 0.8, 2); x += ox; y = ny; w *= 0.88; } }; arch(-1); arch(1);
  S2.seg(cx - 50, yb - 74, cx + 50, yb - 74, 14, 14, 2); S2.seg(cx - 62, yb - 100, cx - 40, yb - 72, 16, 14, 2); S2.seg(cx + 62, yb - 100, cx + 42, yb - 72, 16, 14, 2); for (let i = 0; i < 7; i++) { const x = cx - 44 + i * 15 + R() * 5; S2.seg(x, yb - 70, x + (R() - 0.5) * 6, yb - 70 + 10 + R() * 12, 5, 2, 2); }
  S2.seg(30, yb - 70, 120, yb - 108, 26, 20, 2); S2.ell(24, yb - 66, 8, 14, 4);
  S2.paint(T, PALS, { rim: 2, seed: 7 }); moss(T, S2, 0.55, [2], 4);
  for (const [x, L] of [[cx - 40, 9], [cx + 8, 7], [cx + 30, 10]]) for (let i = 0; i < L; i++) T.px(x + i, yb - 3 - (i % 3), Wx[i < 2 || i > L - 3 ? 1 : 0]); foot(T, 0, W, yb + 8, { h: 6 }); tufts(T, 8, 370, yb + 8, 8); });

// 27: a giant stump with a lashed ladder to a plank lookout on its cut face (the stump 100 high; the rail 36)
export const giantStump = () => mk(260, 190, (T, W, H) => { const yb = H - 8, cx = 120, S = new Shape(W, H, false), R = rng(4), top = yb - 100;
  S.poly([[cx - 74, yb], [cx - 52, yb - 30], [cx - 48, top + 6], [cx - 40, top], [cx + 44, top], [cx + 52, top + 6], [cx + 54, yb - 30], [cx + 78, yb]], 2); roots(S, R, cx, yb, 36, 4); S.ell(cx + 2, top, 44, 7, 4);
  S.paint(T, PALS, { rim: 2, seed: 6 }); moss(T, S, 0.52, [2], 5);
  for (let y = 0; y < 5; y++) for (let x = -3; x <= 3; x++) T.px(cx - 18 + x + y, top - 2 + y, Lf[0]); for (let y = yb - 52; y < yb - 12; y++) for (let x = cx - 14; x < cx + 2; x++) { const e = Math.hypot((x - cx + 6) / 8, Math.max(0, (yb - 40) - y) / 14); if (y >= yb - 40 || e < 1) T.px(x, y, Lf[0]); }
  for (let x = cx - 40; x < cx + 42; x += 1) for (let j = 0; j < 7; j++) T.px(x, top - 6 + j, at(Wd, j === 0 ? 3.5 : j > 4 ? 0.9 : 2.3 + ((x - cx) % 12 === 0 ? -0.9 : 0)));
  for (const x of [cx - 38, cx + 34]) post(T, x, top - 42, top - 6, 5, 2.3); for (let x = cx - 38; x < cx + 39; x++) for (let j = 0; j < 4; j++) T.px(x, top - 40 + j, at(Wd, j === 0 ? 3.4 : j === 3 ? 1 : 2.2));
  ladder(T, cx + 40, top - 6, yb, 24); for (const y of [top + 20, yb - 36]) for (let x = cx + 38; x < cx + 48; x++) T.px(x, y, Wd[3]);
  foot(T, 20, 240, yb + 8, { h: 6 }); tufts(T, 26, 236, yb + 8, 7); });

// 28: the road's last waystone: a carved pillar 100 tall with an arrow and roots cut in it, an iron arm and lamp
export const waystoneLamp = () => mk(170, 190, (T, W, H) => { const yb = H - 8, cx = 70, S = new Shape(W, H, false);
  S.poly([[cx - 15, yb], [cx - 13, yb - 70], [cx - 11, yb - 98], [cx - 3, yb - 106], [cx + 6, yb - 102], [cx + 12, yb - 90], [cx + 14, yb - 40], [cx + 16, yb]], 5); S.paint(T, PALS, { rim: 2, seed: 8 }); moss(T, S, 0.66, [5], 3); lichen(T, S, 0.8, [5], 2);
  for (let i = 0; i < 26; i++) { T.px(cx - 2 + (i < 18 ? 0 : (i - 18)), yb - 84 + i, St[1]); T.px(cx - 1 + (i < 18 ? 0 : (i - 18)), yb - 84 + i, St[1]); } for (let i = 0; i < 8; i++) { T.px(cx - 2 - i, yb - 74 + i, St[1]); T.px(cx - 1 + i, yb - 74 + i, St[1]); }
  for (let i = 0; i < 14; i++) { T.px(cx - 8 + (i % 4), yb - 40 + i, St[1]); T.px(cx + 6 - (i % 3), yb - 40 + i, St[1]); }
  for (let y = yb - 120; y < yb; y++) for (let i = 0; i < 5; i++) T.px(cx + 24 + i, y, at(Ir, i === 0 ? 1.4 : i === 4 ? 3.6 : 2.4)); for (let x = cx + 24; x < cx + 50; x++) for (let j = 0; j < 4; j++) T.px(x, yb - 124 + j + Math.round((x - cx - 24) * 0.05), at(Ir, j === 0 ? 3.6 : 2));
  for (let k = 0; k < 8; k++) { T.px(cx + 46 + (k >> 1), yb - 116 + k, Ir[3]); } for (let y = yb - 120; y < yb - 112; y++) T.px(cx + 50, y, Ir[3]);
  lantern(T, cx + 50, yb - 100); foot(T, cx - 40, cx + 64, yb + 8, { h: 6 }); tufts(T, cx - 36, cx + 60, yb + 8, 5); });

// 29: the Phobos side: an iron gate-lamp on a stone plinth, and a row of burnt stumps
export const gateLamp = () => mk(310, 160, (T, W, H) => { const yb = H - 8, lx = 50;
  for (let y = yb - 20; y < yb; y++) for (let x = lx - 14; x < lx + 14; x++) T.px(x, y, at(St, 2.6 + (x > lx + 8 ? 0.8 : 0) + (y === yb - 20 ? 2 : 0) + (((x + (y >> 3) * 5) % 12 === 0) ? -1 : 0)));
  for (let y = yb - 128; y < yb - 20; y++) for (let i = 0; i < 8; i++) T.px(lx - 4 + i, y, at(Ir, i === 0 ? 1.2 : i === 7 ? 3.6 : 2.4 + (y % 18 < 3 ? 0.8 : 0)));
  for (let x = lx - 10; x < lx + 10; x++) for (let j = 0; j < 4; j++) T.px(x, yb - 100 + j, at(Ir, j === 0 ? 3.6 : 2)); for (let k = 0; k < 10; k++) { T.px(lx - 10 + (k >> 2), yb - 100 - k, Ir[3]); T.px(lx + 10 - (k >> 2), yb - 100 - k, Ir[3]); }
  lantern(T, lx, yb - 112); for (let k = 0; k < 6; k++) { T.px(lx - 3 + k, yb - 125, Ir[3]); }
  const R = rng(9); for (let i = 0; i < 6; i++) { const x = 100 + i * 36 + Math.round(R() * 8), h = 22 + Math.round(R() * 20), w = 20 + Math.round(R() * 8); for (let y = yb - h; y < yb; y++) { const f = (yb - y) / h; for (let k = 0; k < w; k++) { const e = k < 3 || k >= w - 3 ? (y > yb - 6 ? 1 : 0.5) : 0, edge = Math.abs(k - w / 2) > w / 2 - (1 + f * 3); if (edge && y > yb - 8) continue; const ch = hash(k >> 1, y >> 2, i); T.px(x + k - 0, y, at(Bk, 0.4 + (k > w - 5 ? 1.8 : 0) + (ch < 0.25 ? -0.4 : ch > 0.88 ? 0.6 : 0))); } } for (let k = 0; k < w; k++) { const jag = (k * 7 + i) % 9 < 3 ? 2 : 0; T.px(x + k, yb - h - jag, k > w - 5 ? Bk[3] : Bk[1]); } }
  foot(T, 8, 300, yb + 8, { h: 5 }); tufts(T, 14, 296, yb + 8, 5); });

// 30: a wolf's den under a lichened boulder: the overhang, a dark mouth, bones and claw-gashes on the stone, roots over the top
export const wolfDen = () => mk(300, 150, (T, W, H) => { const yb = H - 8, S = new Shape(W, H, false), cx = 150;
  for (let x = 20; x < 280; x++) { const u = (x - cx) / 130, h = Math.round(Math.pow(Math.max(0, 1 - u * u), 0.55) * 120 + (vn(x, 0, 10, 4) - 0.5) * 8); for (let y = yb - h; y < yb; y++) S.set(x, y, 5); }
  for (let y = yb - 62; y < yb; y++) { const f = (y - (yb - 62)) / 62, hw = 44 * Math.pow(Math.min(1, f * 1.4 + 0.1), 0.6); for (let x = Math.round(cx + 10 - hw); x < Math.round(cx + 10 + hw); x++) S.set(x, y, 0); }
  S.paint(T, PALS, { rim: 2, seed: 4 }); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (S.get(x, y) === 5 && hash(x >> 3, y >> 4, 5) < 0.06 && (x * 3 + y) % 7 < 3) T.px(x, y, St[1]);
  moss(T, S, 0.8, [5], 6); lichen(T, S, 0.85, [5], 5);
  for (let y = yb - 62; y < yb; y++) { const f = (y - (yb - 62)) / 62, hw = 44 * Math.pow(Math.min(1, f * 1.4 + 0.1), 0.6); for (let x = Math.round(cx + 10 - hw); x < Math.round(cx + 10 + hw); x++) T.px(x, y, x < cx + 10 - hw + 5 ? Dp[0] : Lf[0]); }
  for (const dx of [0, 7, 14]) for (let i = 0; i < 30; i++) { T.px(70 + dx + (i >> 2), yb - 80 + i, St[5]); T.px(71 + dx + (i >> 2), yb - 80 + i, St[4]); }
  for (const [x, L] of [[cx - 30, 10], [cx - 8, 8], [cx + 40, 9], [cx + 52, 7]]) { for (let i = 0; i < L; i++) T.px(x + i, yb - 3 - (i % 3 === 0 ? 1 : 0), Wx[i < 2 || i > L - 3 ? 1 : 0]); T.px(x + 2, yb - 5, Wx[1]); }
  const S2 = new Shape(W, H, false), R = rng(6); for (let i = 0; i < 4; i++) { const x = 90 + i * 40; S2.seg(x, yb - 108 + (i % 2) * 6, x + (R() - 0.5) * 12, yb - 78, 8, 3, 2); }
  S2.paint(T, PALS, { rim: 2, seed: 7 }); foot(T, 6, 296, yb + 8, { h: 6 }); tufts(T, 10, 290, yb + 8, 7); });
export const D = [
  { k: 'gibbet_crossroads', title: 'Gibbet with a hung cage and the crossroads signpost', paint: gibbet },
  { k: 'stone_well_roof', title: 'Stone well with a roof, windlass and bucket', paint: stoneWell },
  { k: 'charnel_cart_pit', title: 'Charnel pit with a tipped hand cart', paint: charnelCart },
  { k: 'ferry_landing', title: 'Ferry landing with a lantern post and a punt', paint: ferryLanding },
  { k: 'rootfall_cave_mouth', title: "Rootfall: the hollow's cave under a root arch", paint: rootfall },
  { k: 'giant_stump_lookout', title: 'Giant stump with a ladder and a lookout', paint: giantStump },
  { k: 'last_waystone_lamp', title: "The road's last waystone with an iron lamp", paint: waystoneLamp },
  { k: 'gate_lamp_stumps', title: 'Phobos-side gate lamp and burnt stumps', paint: gateLamp },
  { k: 'wolf_den_boulder', title: 'Wolf den under a lichened boulder', paint: wolfDen },
];
