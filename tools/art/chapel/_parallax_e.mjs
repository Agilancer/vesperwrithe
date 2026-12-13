// Chapel parallax, part E: the twelve silhouettes (alpha above): rooflines, buttresses, yews, spires, ravens in tracery, belfries,
// pinnacles, crosses, ruins, tombs, the east end, gargoyles. Dark cool masses with a lit rim on the upper right; faint glass glow only.
import { Tx, W, at, hash, E, Mb, St, Dp, Wd, Ir, Gd, Bz, Fl, Sk, Mo, lit, rimLight, lancet, roundArch, ogee, crown, fillP, raven, fleur, skyBands, moon, cypress, hedge, ivy, rectP, foilP } from './_parallax_kit.mjs';
const D = E.deep, Lf = E.leaf, Vd = E.verdigris, Gl = E.glass, Pl = E.pool, Ea = E.earth, Gs = E.grass;
const bar = (T, x0, y0, x1, y1, w, fn) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; T.poly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], fn); };
// a dark mass with a gentle shade: lighter toward the right and top, banded
const body = (T, pts, b = 2, R = D) => T.poly(pts, (x, y) => at(R, b));
const rect = (T, x, y, w, h, b, R = D) => T.rect(x, y, w, h, at(R, b));
// shaded block: left dark, right lit, a banded roof edge
const blk = (T, x, y, w, h, b, R = D) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(R, b + (i < w * 0.2 ? -0.6 : i > w * 0.75 ? 0.6 : 0) + (j === 0 ? 0.6 : 0))); };
const glow = (T, x, y, w, h, b = 1.2) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(E.glass, b + (i > w / 2 ? 0.3 : 0) - (j > h * 0.7 ? 0.4 : 0))); };
const cross = (T, x, y, h, b, R = D) => { rect(T, x, y, 2, h, b, R); rect(T, x - 3, y + 3, 8, 2, b, R); T.px(x + 1, y, at(R, b + 1)); };
const gable = (T, cx, yb, hw, ph, b, R = D) => { T.poly([[cx - hw, yb], [cx, yb - ph], [cx + hw, yb]], (x, y) => at(R, b + (x > cx ? 0.5 : -0.2))); for (let i = 0; i <= hw; i++) { const yy = Math.round(yb - ph * (1 - i / hw)) - 0; T.px(cx + i, yy, at(R, b + 1.4)); T.px(cx - i, yy, at(R, b + 0.8)); } };
const slate = (T, x0, x1, y0, y1, b, R = D) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const j = (y - y0) & 3, off = (((y - y0) >> 2) & 1) * 4, q = (x + off) % 8; T.px(x, y, at(R, b + (j === 0 ? 0.5 : j === 3 ? -0.8 : 0) + (q === 0 ? -0.5 : 0) + (hash(x >> 3, (y - y0) >> 2, 5) > 0.88 ? 0.4 : 0))); } };
const ground = (T, y0, b, R = D, o = {}) => { for (let x = 0; x < W; x++) { const top = y0 + Math.round(Math.sin(x / 512 * Math.PI * 4 + (o.sd || 0)) * (o.amp ?? 2)) + Math.round(Math.sin(x / 512 * Math.PI * 14) * 1); for (let y = top; y < T.h; y++) T.px(x, y, at(R, b + (y === top ? 0.8 : y < top + 3 ? 0.3 : -0.2 + hash(x >> 4, y >> 3, 7) * 0.3))); } };
const DS = new Set(D); const fin = (T, o = {}) => { T.map(0, 0, W, T.h, (c) => (DS.has(c) ? lit(c, o.up ?? 2) : c)); rimLight(T, 1); return T; };
// a quatrefoil hole (transparent) through a dark parapet
const hole = (T, cx, cy, r) => { for (let y = cy - r - 2; y <= cy + r + 2; y++) for (let x = cx - r - 2; x <= cx + r + 2; x++) { if (foilP(cx, cy, r, 4)(x, y)) T.d[y * W + (((x % W) + W) % W)] = 0; } };

// ---------------------------------------------------------------- 25
export function roofCrests() { const H = 224, T = new Tx(H);
  rect(T, 0, 200, W, 24, 1.6); slate(T, 0, W, 126, 204, 2.0); rect(T, 0, 120, W, 6, 2.8); for (let x = 0; x < W; x += 16) { const hv = hash(x, 2, 3); fleur(T, x + 4, 109 + (hv > 0.9 ? 6 : 0), D, 2.2); }
  // gablets with a lit lancet, a cross each, three of unlike steepness
  [[48, 30, 70], [196, 34, 84], [346, 26, 58]].forEach(([cx, hw, ph], k) => { gable(T, cx, 128, hw, ph, 2.4); rect(T, cx - hw, 126, hw * 2, 6, 2.0); const L = lancet(cx, 112, 6); fillP(T, (x, y) => L(x, y) && y < 128, cx - 6, 74, cx + 7, 128, () => at(E.glass, 0.8 + (k % 2 ? 0.4 : 0))); cross(T, cx, 128 - ph - 12, 14, 2.6); });
  // a double bellcote: two stacked arches with a bell in each, a pyramid cap, a cross
  { const cx = 270; blk(T, cx - 14, 52, 28, 76, 2.2); for (const [y0, hw] of [[60, 6], [88, 6]]) { const L = roundArch(cx, y0 + 9, hw); fillP(T, L, cx - hw, y0, cx + hw + 1, y0 + 22, () => at(D, 0.2)); rect(T, cx - 4, y0 + 10, 8, 9, 3, E.bronze); rect(T, cx - 1, y0 + 4, 2, 7, 2.4, E.bronze); } T.poly([[cx - 16, 52], [cx, 24], [cx + 16, 52]], (x) => at(D, 2.2 + (x > cx ? 0.6 : -0.2))); cross(T, cx, 6, 18, 2.6); }
  // a slender fleche with crockets and a raven vane
  { const cx = 438; blk(T, cx - 10, 90, 20, 38, 2.2); for (let j = 0; j < 84; j++) { const hw = Math.max(1, Math.round(9 * (1 - j / 84))); const y = 90 - j; for (let i = -hw; i <= hw; i++) T.px(cx + i, y, at(D, 2.2 + (i > 0 ? 0.6 : -0.3) + (j % 12 === 0 ? -0.6 : 0))); if (j % 12 === 6) { T.px(cx - hw - 1, y, at(D, 2.6)); T.px(cx + hw + 1, y, at(D, 3)); } } rect(T, cx, 0, 1, 10, 3); raven(T, cx - 4, 16, 1, 1); }
  ground(T, 212, 1.4); return fin(T); }

// ---------------------------------------------------------------- 26 buttress gallery
export function buttressGallery() { const H = 256, T = new Tx(H);
  // the far wall with faint lights, a battlemented parapet
  rect(T, 0, 84, W, 172, 1.2); for (let x = 0; x < W; x += 12) rect(T, x, 78, 7, 6, 1.4); rect(T, 0, 84, W, 4, 1.8);
  for (let k = 0; k < 8; k++) { const cx = 32 + 64 * k, L = lancet(cx, 120, 9); fillP(T, (x, y) => L(x, y) && y < 160, cx - 9, 96, cx + 10, 160, (x, y) => at(E.glass, 0.5 + (hash(x >> 2, y >> 2, k) > 0.8 ? 0.4 : 0))); }
  // near buttresses with set-offs and pinnacles, joined at the top by a flying arcade carrying a gallery
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k; for (let j = 0; j < 4; j++) { const w = 28 - j * 4, y0 = 256 - (j + 1) * 52 + (j === 0 ? 0 : 0), h = 52; blk(T, cx - w / 2, y0, w, h + 1, 1.8 + j * 0.15); rect(T, cx - w / 2 - 2, y0 - 2, w + 4, 3, 2.8 - j * 0.1); }
    for (const dx of [-8, 8]) { blk(T, cx + dx - 3, 40, 7, 46, 2.0); for (let j = 0; j < 22; j++) { const hw = Math.max(0, 3 - Math.floor(j / 6)); for (let i = -hw; i <= hw; i++) T.px(cx + dx + i, 40 - j, at(D, 2.2 + (i > 0 ? 0.6 : -0.2))); } } blk(T, cx - 14, 84, 28, 4, 2.6);
    // the gargoyle: a crouching beast thrusting from the buttress face, water spout in its mouth
    const gy = 134; T.poly([[cx + 12, gy], [cx + 26, gy - 4], [cx + 38, gy - 1], [cx + 42, gy + 5], [cx + 36, gy + 7], [cx + 12, gy + 10]], (x) => at(D, 2.0 + (x > cx + 30 ? 0.5 : 0))); T.poly([[cx + 34, gy - 8], [cx + 40, gy - 6], [cx + 44, gy - 1], [cx + 36, gy - 1]], at(D, 2.4)); T.px(cx + 38, gy - 9, at(D, 2.8)); T.px(cx + 42, gy - 8, at(D, 2.8)); rect(T, cx + 20, gy + 7, 3, 3, 1.8);
    // the flying arcade: an arch springing from this pinnacle pier to the next, a walkway on top
    const nx = cx + 128, mid = (cx + nx) / 2, hw = 64 - 16; for (let y = 96; y < 150; y++) for (let x = cx + 14; x < nx - 14; x++) { const u = (x - mid) / (hw), arc = 150 - Math.sqrt(Math.max(0, 1 - u * u)) * 52; if (y >= arc - 0 && y < arc + 10 && y > 100) T.px(x, y, at(D, 1.8 + (y < arc + 2 ? 0.8 : 0))); } }
  for (let x = 0; x < W; x++) { rect(T, x, 94, 1, 6, 2.2 + (x % 16 === 0 ? -0.6 : 0)); }
  ground(T, 244, 1.4); return fin(T); }

// ---------------------------------------------------------------- 27 yew graves
const headstone = (T, x, yb, h, w, kind, b) => { if (kind === 'round') { for (let j = 0; j < h; j++) { const hw = j < w / 2 ? Math.round(Math.sqrt((w / 2) ** 2 - (w / 2 - j) ** 2)) : w / 2; for (let i = -hw; i < hw; i++) T.px(x + i, yb - h + j, at(D, b + (i > hw * 0.3 ? 0.8 : 0))); } } else if (kind === 'cross') { rect(T, x - 2, yb - h, 4, h, b); rect(T, x - 7, yb - h + 6, 14, 4, b); T.px(x + 1, yb - h, at(D, b + 1)); } else if (kind === 'obelisk') { for (let j = 0; j < h; j++) { const hw = Math.max(1, Math.round(w / 2 * (1 - j / h * 0.7) - 1)); if (j > h * 0.9) continue; for (let i = -hw; i <= hw; i++) T.px(x + i, yb - h + j, at(D, b + (i > 0 ? 0.7 : -0.3))); } rect(T, x - w / 2 - 1, yb - 6, w + 2, 6, b - 0.2); } else for (let j = 0; j < h; j++) for (let i = -w / 2; i < w / 2; i++) T.px(x + i, yb - h + j, at(D, b + (i > w * 0.25 ? 0.7 : 0) + (j === 0 ? 0.6 : 0))); };
export function yewGraves() { const H = 176, T = new Tx(H);
  // old yews: broad domed crowns of clustered dark leaf masses on fluted trunks
  const yew = (cx, yb, rx, ry, sd) => { rect(T, cx - 7, yb - 40, 14, 40, 1.0, E.bark); for (let y = yb - 40; y < yb; y++) { T.px(cx - 5 + ((y >> 3) & 1), y, at(E.bark, 0.4)); T.px(cx + 2, y, at(E.bark, 2.2)); } for (let q = 0; q < 6; q++) crown(T, cx + Math.round((hash(q, 1, sd) - 0.5) * rx * 1.2), yb - 40 - Math.round(ry * (0.35 + hash(q, 2, sd) * 0.4)), Math.round(rx * (0.45 + hash(q, 3, sd) * 0.25)), Math.round(ry * (0.4 + hash(q, 4, sd) * 0.25)), Lf, 1.4, { seed: sd + q, sc: 0.16, lobes: 6 }); };
  yew(86, 150, 60, 62, 3); yew(310, 150, 48, 52, 7); yew(452, 152, 38, 40, 11);
  ground(T, 148, 1.6, Ea, { amp: 3 });
  const stones = [[20, 'round', 30, 14], [150, 'cross', 36, 14], [196, 'slab', 24, 18], [244, 'obelisk', 46, 14], [380, 'round', 26, 14], [420, 'cross', 30, 14], [500, 'round', 32, 14]];
  for (const [x, k, h, w] of stones) { const yb = 152 + (hash(x, 2, 4) > 0.5 ? 2 : 0); headstone(T, x, yb, h, w, k, 2.4 + hash(x, 3, 5) * 0.8); }
  // a table tomb and a small calvary of three steps with a cross
  rect(T, 262, 118, 46, 6, 2.6); for (const lx of [265, 292, 304]) rect(T, lx, 124, 5, 28, 2.0); rect(T, 270, 124, 30, 3, 1.6);
  { const cx = 346; for (let k = 0; k < 3; k++) rect(T, cx - 14 + k * 3, 148 - (k + 1) * 6, 28 - k * 6, 6, 2.4 + k * 0.1); rect(T, cx - 2, 100, 5, 32, 2.5); rect(T, cx - 10, 108, 21, 4, 2.5); }
  for (let x = 4; x < W; x += 9 + (x % 5)) { const hh = 4 + hash(x, 5, 3) * 4; for (let q = 0; q < 3; q++) T.px(x + q, 150 - hh + q, at(Gs, 1)); }
  return fin(T); }

// ---------------------------------------------------------------- 28 crossing spire
export function crossingSpire() { const H = 256, T = new Tx(H); const cx = 256;
  // nave roofs either side with cresting
  rect(T, 0, 206, W, 50, 1.6); slate(T, 0, 190, 166, 212, 2.0); slate(T, 322, W, 166, 212, 2.0); rect(T, 0, 160, 190, 6, 2.8); rect(T, 322, 160, 190, 6, 2.8);
  for (let x = 6; x < 190; x += 14) fleur(T, x, 149, D, 2.2); for (let x = 326; x < W; x += 14) fleur(T, x, 149, D, 2.2);
  // the crossing tower: two stages, belfry lancets lit faintly, a battlemented parapet, corner pinnacles
  blk(T, cx - 44, 130, 88, 80, 2.0); rect(T, cx - 46, 168, 92, 3, 2.6);
  for (let k = 0; k < 2; k++) for (let q = 0; q < 2; q++) { const lx = cx - 22 + q * 44, y0 = 138 + k * 36, L = lancet(lx, y0 + 12, 6); fillP(T, (x, y) => L(x, y) && y < y0 + 28, lx - 6, y0, lx + 7, y0 + 28, () => at(E.glass, k ? 0.6 : 0.9)); }
  rect(T, cx - 48, 124, 96, 6, 2.8); for (let x = cx - 48; x < cx + 48; x += 12) rect(T, x, 118, 7, 6, 2.4);
  for (const s of [-1, 1]) { const px = cx + s * 42; blk(T, px - 4, 98, 8, 24, 2.0); for (let j = 0; j < 16; j++) { const hw = Math.max(0, 3 - Math.floor(j / 5)); for (let i = -hw; i <= hw; i++) T.px(px + i, 98 - j, at(D, 2.3 + (i > 0 ? 0.6 : -0.2))); } }
  // the open lantern: slim shafts between a ring and a cornice, then the tall spire with crockets
  rect(T, cx - 22, 96, 44, 22, 1.8); for (let q = 0; q < 5; q++) rect(T, cx - 20 + q * 10, 88, 4, 30, 2.4); rect(T, cx - 24, 84, 48, 4, 2.8); for (let q = 0; q < 4; q++) rect(T, cx - 15 + q * 10, 92, 5, 22, 0.2);
  for (let y = 84; y > 6; y--) { const t = (84 - y) / 78, hw = Math.max(0, Math.round(20 * Math.pow(1 - t, 0.9) + 0.4)); for (let i = -hw; i <= hw; i++) T.px(cx + i, y, at(D, 2.2 + (i > hw * 0.3 ? 0.8 : i < -hw * 0.4 ? -0.5 : 0) + ((84 - y) % 16 === 0 ? -0.6 : 0))); if ((84 - y) % 11 === 5 && hw > 2) { T.px(cx - hw - 1, y, at(D, 2.6)); T.px(cx + hw + 1, y, at(D, 3)); } }
  rect(T, cx, 0, 1, 8, 3); T.px(cx - 1, 2, at(D, 3)); T.px(cx + 1, 2, at(D, 3.4));
  // two turrets of the transepts
  for (const tx of [60, 452]) { blk(T, tx - 13, 126, 26, 84, 1.8); T.poly([[tx - 15, 126], [tx, 88], [tx + 15, 126]], (x) => at(Vd, 0.4 + (x > tx ? 0.6 : 0))); glow(T, tx - 2, 150, 4, 14, 0.8); }
  ground(T, 244, 1.4); return fin(T); }

// ---------------------------------------------------------------- 29 tracery ravens
export function traceryRavens() { const H = 208, T = new Tx(H);
  // ruined window heads: a pointed arch with a rose in a sexfoil and two lights below; the glass is gone, the sky through
  const win = (cx, ys, hw, top, k) => { const L = lancet(cx, ys, hw + 8), L2 = lancet(cx, ys, hw), I = (x, y) => L2(x, y) && y < 190;
    fillP(T, (x, y) => L(x, y) && !I(x, y) && y < 190, cx - hw - 9, top, cx + hw + 9, 190, (x, y) => at(D, 2.0 + (x > cx ? 0.5 : -0.2) + (!L(x, y - 1) ? 0.8 : 0)));
    // mullion and a circle
    rect(T, cx - 1, ys - 6, 3, 190 - ys + 6, 2.2); const ry = ys - Math.round(hw * 1.0); T.ellipse(cx, ry, hw * 0.55 + 3, hw * 0.55 + 3, (x, y, u, v) => (Math.hypot(u, v) > 0.72 ? at(D, 2.2 + (u > 0.3 ? 0.6 : 0)) : 0)); if (k !== 1) for (const s of [-1, 1]) bar(T, cx + s * 2, ry + 6, cx + s * (hw - 2), ys + 4, 2, () => at(D, 2.0)); };
  win(70, 110, 22, 40, 0); win(190, 126, 18, 80, 1); win(320, 104, 26, 26, 2); win(440, 120, 20, 66, 3);
  // wall stumps and rubble between
  for (const [x0, x1, y0] of [[16, 40, 150], [100, 160, 140], [222, 290, 160], [356, 408, 150], [476, 500, 158]]) { for (let x = x0; x < x1; x++) { const top = y0 + Math.round(Math.sin(x * 0.5) * 3) + (hash(x >> 2, 3, 1) > 0.7 ? 4 : 0); for (let y = top; y < 190; y++) T.px(x, y, at(D, 1.6 + ((y - top) % 8 === 7 ? -0.5 : 0) + (x === x0 ? -0.4 : 0))); } }
  ground(T, 186, 1.4, D, { amp: 2 });
  raven(T, 70 - 24, 110 - 22 - 0, 2, 1); raven(T, 70 + 24, 110 - 22, 2, -1); raven(T, 190, 126 - 18 * 1.8 - 12, 2, 1); raven(T, 320 - 34, 104 - 30, 1, 1); raven(T, 440 + 4, 120 - 40, 2, -1); raven(T, 130, 138, 2, 1); raven(T, 262, 158, 1, -1);
  return fin(T); }

// ---------------------------------------------------------------- 30 twin belfries
export function twinBelfries() { const H = 240, T = new Tx(H);
  // left: a square tower with paired louvred belfry lights, a battlemented top with corner pinnacles
  { const cx = 120; blk(T, cx - 40, 78, 80, 170, 1.8); for (let y = 100; y < 240; y += 38) rect(T, cx - 42, y, 84, 3, 2.6); for (let q = 0; q < 2; q++) { const lx = cx - 14 + q * 28, L = lancet(lx, 112, 8); fillP(T, (x, y) => L(x, y) && y < 148, lx - 8, 90, lx + 9, 148, (x, y) => ((y - 90) % 5 < 2 ? at(D, 2.0) : at(E.glass, 0.6))); }
    rect(T, cx - 44, 74, 88, 6, 2.8); for (let x = cx - 44; x < cx + 44; x += 12) rect(T, x, 68, 7, 6, 2.4); for (const s of [-1, 1]) { blk(T, cx + s * 38 - 4, 50, 8, 26, 2.2); for (let j = 0; j < 14; j++) { const hw = Math.max(0, 3 - Math.floor(j / 4)); for (let i = -hw; i <= hw; i++) T.px(cx + s * 38 + i, 50 - j, at(D, 2.4 + (i > 0 ? 0.6 : -0.2))); } } blk(T, cx - 8, 40, 16, 30, 2.0); for (let j = 0; j < 20; j++) { const hw = Math.max(0, 8 - Math.floor(j * 0.4)); for (let i = -hw; i <= hw; i++) T.px(cx + i, 40 - j, at(D, 2.2 + (i > 0 ? 0.6 : -0.3))); } glow(T, cx - 40 + 4, 180, 5, 14, 0.7); }
  // right: an octagonal belfry on a round stair turret, an ogee cap with a lantern and a raven vane
  { const cx = 380; blk(T, cx - 34, 110, 68, 140, 1.6); for (let y = 130; y < 240; y += 30) rect(T, cx - 36, y, 72, 3, 2.4); for (let q = 0; q < 3; q++) { const lx = cx - 20 + q * 20, L = roundArch(lx, 132, 6); fillP(T, (x, y) => L(x, y) && y < 160, lx - 6, 126, lx + 7, 160, (x, y) => ((y - 126) % 5 < 2 ? at(D, 2.0) : at(E.glass, 0.5))); }
    for (let j = 0; j < 56; j++) { const t = j / 56, hw = Math.round(36 * (t < 0.5 ? 1 - t * 1.3 : 0.35 * (1 - (t - 0.5) * 1.0) + 0.05 + (1 - t) * 0.0) + 2 * (1 - t)); const y = 110 - j; for (let i = -hw; i <= hw; i++) T.px(cx + i, y, at(D, 2.1 + (i > hw * 0.3 ? 0.8 : i < -hw * 0.4 ? -0.4 : 0) + (j % 8 === 0 ? -0.5 : 0))); }
    rect(T, cx - 4, 40, 8, 14, 2.4); for (let j = 0; j < 10; j++) { const hw = Math.max(0, 4 - (j >> 1)); for (let i = -hw; i <= hw; i++) T.px(cx + i, 40 - j, at(D, 2.6 + (i > 0 ? 0.6 : 0))); } rect(T, cx, 14, 1, 18, 3); raven(T, cx - 3, 20, 1, 1); for (const s of [-1, 1]) { blk(T, cx + s * 38 - 5, 150, 10, 100, 1.8); T.poly([[cx + s * 38 - 6, 150], [cx + s * 38, 132], [cx + s * 38 + 6, 150]], at(Vd, 0.6)); } }
  ground(T, 226, 1.4); return fin(T); }

// ---------------------------------------------------------------- 31 pinnacle forest
export function pinnacleForest() { const H = 224, T = new Tx(H);
  rect(T, 0, 180, W, 44, 1.5);
  // a battlemented wall top with a quatrefoil band, from which pinnacles of unlike heights rise
  rect(T, 0, 168, W, 14, 1.9); for (let x = 8; x < W; x += 20) { const cx = x + 4; for (let y = 171; y < 179; y++) for (let xx = cx - 4; xx <= cx + 4; xx++) if (foilP(cx, 175, 4, 4)(xx, y)) T.d[y * W + (((xx % W) + W) % W)] = 0; } rect(T, 0, 164, W, 5, 2.6);
  const pin = (cx, yb, h, w, sd) => { const sh = Math.round(h * 0.38); blk(T, cx - w / 2, yb - sh, w, sh, 2.0); rect(T, cx - w / 2 - 1, yb - sh, w + 2, 2, 2.8); const py = yb - sh - 2, ph = h - sh; for (let j = 0; j < ph; j++) { const hw = Math.max(0, Math.round((w / 2 + 1) * (1 - j / ph))); for (let i = -hw; i <= hw; i++) T.px(cx + i, py - j, at(D, 2.2 + (i > 0 ? 0.7 : -0.3))); if (j % 7 === 3 && hw > 0) { T.px(cx - hw - 1, py - j, at(D, 2.6)); T.px(cx + hw + 1, py - j, at(D, 3)); } } fleur(T, cx, py - ph - 5, D, 2.4); };
  [[24, 168, 90, 14], [84, 168, 64, 12], [132, 168, 118, 16], [190, 168, 76, 12], [246, 168, 100, 14], [300, 168, 56, 10], [352, 168, 126, 16], [410, 168, 70, 12], [462, 168, 96, 14], [498, 168, 50, 9]].forEach(([cx, yb, h, w], k) => pin(cx, yb, h, w, k));
  // a gabled porch with a niche and a statue, and a bell on a bracket
  { const cx = 224, y0 = 120; blk(T, cx - 44, y0 + 30, 88, 24, 1.7); T.poly([[cx - 48, y0 + 32], [cx, y0 - 10 + 26], [cx + 48, y0 + 32]], (x) => at(D, 1.9 + (x > cx ? 0.5 : -0.2))); }
  ground(T, 214, 1.3); return fin(T); }

// ---------------------------------------------------------------- 32 calvary crosses
export function calvaryCrosses() { const H = 176, T = new Tx(H);
  ground(T, 148, 1.5, Ea, { amp: 3 });
  // a high cross with a ring on a stepped base
  { const cx = 70; for (let k = 0; k < 3; k++) rect(T, cx - 22 + k * 5, 148 - (k + 1) * 7, 44 - k * 10, 7, 2.2 + k * 0.1); rect(T, cx - 5, 100, 10, 28, 2.4); rect(T, cx - 3, 40, 6, 62, 2.4); rect(T, cx - 22, 58, 44, 6, 2.4); T.ellipse(cx, 61, 17, 17, (x, y, u, v) => (Math.hypot(u, v) > 0.72 ? at(D, 2.4 + (u * 0.5 - v * 0.7 > 0.2 ? 0.6 : 0)) : 0)); for (const [px, py] of [[cx, 38], [cx, 100]]) T.px(px, py, at(D, 3)); }
  // a lantern cross: a slim shaft with a little roofed shrine of four openings at the head
  { const cx = 170; for (let k = 0; k < 2; k++) rect(T, cx - 14 + k * 4, 148 - (k + 1) * 8, 28 - k * 8, 8, 2.2); rect(T, cx - 3, 70, 6, 76, 2.2); blk(T, cx - 11, 40, 22, 28, 2.4); glow(T, cx - 6, 46, 5, 12, 0.5); glow(T, cx + 2, 46, 5, 12, 0.7); T.poly([[cx - 14, 40], [cx, 22], [cx + 14, 40]], (x) => at(D, 2.4 + (x > cx ? 0.6 : -0.2))); cross(T, cx, 8, 18, 2.8); }
  // wooden grave crosses leaning, in a crowd
  for (const [x, h, lean] of [[236, 40, 1], [262, 52, -1], [286, 34, 2], [306, 46, 0]]) { for (let j = 0; j < h; j++) rect(T, x + Math.round(lean * j / 14), 150 - j, 3, 1, 1.2, Wd); const lx = x + Math.round(lean * (h - 12) / 14); rect(T, lx - 7, 150 - h + 10, 17, 3, 1.4, Wd); }
  // a lych gate: four posts, a pitched shingle roof, a coffin rest between
  { const cx = 396; for (const dx of [-36, -28, 28, 36]) rect(T, cx + dx - 2, 80, 5, 70, 1.2, Wd); for (const dx of [-32, 32]) rect(T, cx + dx - 3, 78, 7, 4, 1.4, Wd); T.poly([[cx - 52, 82], [cx, 48], [cx + 52, 82], [cx + 46, 82], [cx, 54], [cx - 46, 82]], (x, y) => at(D, 2.2 + (x > cx ? 0.6 : -0.2))); T.poly([[cx - 50, 82], [cx, 50], [cx + 50, 82]], (x, y) => at(D, 1.8 + (x > cx ? 0.8 : -0.2) + ((y >> 2) & 1 ? 0.3 : 0))); for (let q = 0; q < 3; q++) rect(T, cx - 28 + q * 4, 62 - 0, 0, 0, 0); rect(T, cx - 24, 118, 48, 4, 1.4, Wd); rect(T, cx - 22, 122, 4, 28, 1.2, Wd); rect(T, cx + 18, 122, 4, 28, 1.2, Wd); cross(T, cx, 34, 18, 2.6); }
  for (const [x, h] of [[452, 36], [484, 28]]) { for (let j = 0; j < h; j++) rect(T, x, 150 - j, 3, 1, 1.2, Wd); rect(T, x - 6, 150 - h + 8, 15, 3, 1.4, Wd); }
  return fin(T); }

// ---------------------------------------------------------------- 33 ruined clerestory
export function ruinedClerestory() { const H = 208, T = new Tx(H);
  // a wall, its top torn in steps, four empty lancets of unlike height and breakage
  for (let x = 0; x < W; x++) { const top = 70 + Math.round(26 * (Math.sin(x / 512 * Math.PI * 6 + 1) * 0.5 + 0.5) + (hash(x >> 3, 4, 5) > 0.7 ? 8 : 0)); for (let y = top; y < 196; y++) T.px(x, y, at(D, 1.7 + (y % 8 === 7 ? -0.6 : 0) + ((x + ((y >> 3) & 1) * 12) % 24 === 0 ? -0.5 : 0) + (hash((x + ((y >> 3) & 1) * 12) / 24 | 0, y >> 3, 2) > 0.9 ? 0.4 : 0))); }
  for (const [cx, hw, ys, ytop] of [[60, 14, 120, 80], [180, 16, 130, 110], [300, 15, 118, 70], [420, 13, 128, 100]]) { const L = lancet(cx, ys, hw), brk = (x, y) => (x - cx) * 0.7 + (y - ytop) < 10 && ytop > 90; for (let y = ytop - 30; y < 170; y++) for (let x = cx - hw - 1; x <= cx + hw; x++) if (L(x, y) && y < 170 && !(ytop > 90 && y < ytop)) T.d[y * W + (((x % W) + W) % W)] = 0; for (let x = cx - hw - 8; x <= cx + hw + 8; x++) T.px(x, 170, at(D, 2.6)); }
  // a self-sown tree in the third window: a slim trunk and ragged clustered leaf masses
  { const cx = 300; rect(T, cx - 2, 120, 4, 52, 0.6, E.bark); for (let q = 0; q < 7; q++) crown(T, cx + Math.round((hash(q, 1, 9) - 0.5) * 34), 88 + Math.round(hash(q, 2, 9) * 30), 9 + Math.round(hash(q, 3, 9) * 5), 7 + Math.round(hash(q, 4, 9) * 4), Lf, 1.6, { seed: 20 + q, sc: 0.22, lobes: 5 }); }
  // rubble mounds and a fallen window head lying on the grass
  ground(T, 186, 1.5, D, { amp: 4 }); for (let q = 0; q < 12; q++) { const rx = 8 + q * 43 + (q % 3) * 6, rw = 8 + hash(q, 3, 3) * 10; rect(T, rx, 182 - Math.round(hash(q, 4, 3) * 6), Math.round(rw), 6, 2.0); }
  return fin(T); }

// ---------------------------------------------------------------- 34 bell gallows and tombs
export function tombsAngels() { const H = 176, T = new Tx(H);
  ground(T, 148, 1.6, Ea, { amp: 3 });
  // a bell-gallows: two posts, a head beam, a braced bell hung from a headstock with a wheel
  { const cx = 70; for (const s of [-1, 1]) { rect(T, cx + s * 30 - 3, 56, 7, 96, 1.8, Wd); bar(T, cx + s * 30, 150, cx + s * 14, 70, 4, () => at(Wd, 1.6)); } rect(T, cx - 36, 52, 73, 7, 2.2, Wd); rect(T, cx - 30, 66, 61, 4, 1.6, Wd); for (let j = 0; j < 26; j++) { const hw = j < 3 ? 2 : j < 18 ? 3 + Math.floor((j - 3) / 5) : 8; for (let i = -hw; i <= hw; i++) T.px(cx + i, 70 + j, at(Bz, 1.4 + (i > 0 ? 0.8 : -0.3) - (j > 22 ? 0.4 : 0))); } T.ellipse(cx, 80, 14, 14, (x, y, u, v) => (Math.hypot(u, v) > 0.8 ? at(Wd, 2.2 + (u > 0.2 ? 0.5 : 0)) : 0)); }
  // table tombs of unlike make: a plain chest, a gabled coffin-lid, one with an urn
  for (const [x, kind] of [[160, 0], [232, 1], [296, 2]]) { rect(T, x, 118, 54, 6, 2.6); for (const lx of [x + 3, x + 46]) rect(T, lx, 124, 5, 28, 2.0); rect(T, x + 6, 124, 42, 4, 1.7); if (kind === 1) T.poly([[x + 4, 118], [x + 27, 106], [x + 50, 118]], (xx) => at(D, 2.4 + (xx > x + 27 ? 0.6 : 0))); if (kind === 2) { rect(T, x + 22, 108, 10, 10, 2.4); for (let j = 0; j < 10; j++) { const hw = [1, 3, 4, 4, 3, 3, 4, 5, 5, 3][j]; for (let i = -hw; i <= hw; i++) T.px(x + 27 + i, 98 + j, at(D, 2.4 + (i > 0 ? 0.7 : -0.3))); } } }
  // a mourning angel on a plinth, wings half-spread, head bowed
  { const cx = 392; rect(T, cx - 16, 138, 32, 12, 2.0); rect(T, cx - 12, 126, 24, 12, 2.4); T.poly([[cx - 8, 126], [cx + 8, 126], [cx + 9, 80], [cx + 4, 72], [cx - 4, 72], [cx - 9, 80]], (x) => at(D, 2.4 + (x > cx ? 0.8 : -0.2))); T.ellipse(cx + 2, 66, 5, 6, (x, y, u) => at(D, 2.5 + (u > 0.2 ? 0.8 : 0))); for (const s of [-1, 1]) T.poly([[cx + s * 6, 80], [cx + s * 34, 56 - (s > 0 ? 6 : 0)], [cx + s * 30, 100], [cx + s * 8, 104]], (x, y) => at(D, 2.0 + (s > 0 ? 0.6 : -0.2) + (((x + y) % 7) < 1 ? -0.5 : 0))); }
  // an obelisk and a column with an urn
  for (let j = 0; j < 90; j++) { const hw = Math.max(1, Math.round(9 * (1 - j / 100))); for (let i = -hw; i <= hw; i++) T.px(466 + i, 142 - j, at(D, 2.3 + (i > 0 ? 0.7 : -0.3))); } rect(T, 456, 142, 20, 8, 2.0);
  return fin(T); }

// ---------------------------------------------------------------- 35 chevet
export function apseChevet() { const H = 224, T = new Tx(H);
  // the apse: a polygonal drum with a tall conical-faceted roof, lit lancets, three radiating chapels with cones and crosses
  const apse = (cx, w, y0, k) => { blk(T, cx - w / 2, y0, w, 200 - y0, 1.8); for (let q = 1; q < 4; q++) rect(T, cx - w / 2 + q * (w / 4), y0, 1, 200 - y0, 1.2); for (let q = 0; q < 3; q++) { const lx = cx - w / 4 + q * (w / 4), L = lancet(lx, y0 + 38, 5); fillP(T, (x, y) => L(x, y) && y < y0 + 78, lx - 5, y0 + 20, lx + 6, y0 + 78, () => at(E.glass, 0.7 + (q === 1 ? 0.4 : 0))); } rect(T, cx - w / 2 - 3, y0 - 4, w + 6, 5, 2.8); for (let j = 0; j < w * 0.7; j++) { const hw = Math.max(0, Math.round(w / 2 + 2 - j * 0.72)); for (let i = -hw; i <= hw; i++) T.px(cx + i, y0 - 5 - j, at(D, 2.0 + (i > hw * 0.2 ? 0.7 : -0.2) + (j % 6 === 0 ? -0.5 : 0) + (Math.abs(i) < 1 ? 0.3 : 0))); } cross(T, cx, y0 - w * 0.7 - 16, 14, 2.8); };
  apse(256, 96, 80, 0);
  for (const [cx, w, y0] of [[140, 52, 130], [372, 56, 126], [60, 40, 146], [452, 44, 142]]) { blk(T, cx - w / 2, y0, w, 200 - y0, 1.6); const L = lancet(cx, y0 + 26, 4); fillP(T, (x, y) => L(x, y) && y < y0 + 50, cx - 4, y0 + 12, cx + 5, y0 + 50, () => at(E.glass, 0.6)); rect(T, cx - w / 2 - 2, y0 - 3, w + 4, 4, 2.6); for (let j = 0; j < w; j++) { const hw = Math.max(0, Math.round(w / 2 + 1 - j * 0.6)); for (let i = -hw; i <= hw; i++) T.px(cx + i, y0 - 4 - j, at(Vd, 0.4 + (i > hw * 0.2 ? 0.8 : -0.1) + (j % 6 === 0 ? -0.4 : 0))); } rect(T, cx, y0 - w * 0.6 - 12, 1, 10, 3); }
  // small flying arches between the drum and the chapels
  for (const [x0, x1] of [[180, 208], [304, 332]]) for (let x = x0; x < x1; x++) { const u = (x - (x0 + x1) / 2) / ((x1 - x0) / 2), y = 128 - Math.sqrt(Math.max(0, 1 - u * u)) * 18; for (let j = 0; j < 4; j++) T.px(x, Math.round(y) + j + 4, at(D, 2.0 + (j === 0 ? 0.6 : 0))); }
  ground(T, 196, 1.4); return fin(T); }

// ---------------------------------------------------------------- 36 gargoyle parapet
export function gargoyleParapet() { const H = 192, T = new Tx(H);
  // a thick pierced parapet along the bottom half, quatrefoils cut through, a cornice below, lily cresting above
  rect(T, 0, 118, W, 74, 1.0); for (let x = 0; x < W; x++) { for (let j = 0; j < 6; j++) T.px(x, 118 + j, at(D, [3, 2.6, 2.2, 1.8, 1.4, 1.2][j])); }
  for (let k = 0; k < 16; k++) { const cx = 16 + 32 * k; for (let y = 124; y < 160; y++) for (let x = cx - 14; x <= cx + 14; x++) if (foilP(cx, 142, 13, 4)(x, y)) T.d[y * W + (((x % W) + W) % W)] = 0; rect(T, cx + 15, 124, 2, 42, 1.0); }
  for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) T.px(x, 166 + j, at(D, [2.8, 2.2, 1.8, 1.4, 1.2, 1.0, 1.4, 0.8][j] + ((x % 8) < 2 && j > 1 && j < 5 ? 0.5 : 0)));
  for (let x = 6; x < W; x += 16) fleur(T, x, 106, D, 2.4);
  for (const x of [24, 152, 280, 408]) { blk(T, x - 6, 58, 12, 62, 2.0); for (let j = 0; j < 20; j++) { const hw = Math.max(0, 5 - Math.floor(j / 4)); for (let i = -hw; i <= hw; i++) T.px(x + i, 58 - j, at(D, 2.3 + (i > 0 ? 0.7 : -0.3) + (j % 6 === 0 ? -0.5 : 0))); } fleur(T, x, 28, D, 2.6); }
  // three gargoyles: a lion, a hunched winged beast, a long-necked bird-beast; each crouches with claws on the cornice and juts out over the drop
  const garg = (x, y, kind, s) => { const X = (dx) => x + s * dx;
    if (kind === 0) { T.poly([[X(0), y], [X(16), y - 8], [X(28), y - 4], [X(36), y + 2], [X(36), y + 10], [X(0), y + 12]], (px) => at(D, 3.2)); T.poly([[X(26), y - 18], [X(38), y - 16], [X(44), y - 6], [X(42), y + 6], [X(32), y + 8], [X(24), y - 2]], () => at(D, 3.4)); T.px(X(30), y - 20, at(D, 3.6)); T.px(X(36), y - 19, at(D, 3.6)); rect(T, X(32), y - 10, 3, 2, 0.2); rect(T, X(40), y + 4, 4, 5, 1.8); T.px(X(43), y + 10, at(D, 1.2)); }
    else if (kind === 1) { T.poly([[X(0), y], [X(10), y - 14], [X(24), y - 12], [X(34), y - 2], [X(34), y + 12], [X(0), y + 12]], () => at(D, 3.0)); T.poly([[X(6), y - 12], [X(-2), y - 34], [X(18), y - 22], [X(22), y - 10]], () => at(D, 2.4)); T.poly([[X(24), y - 22], [X(36), y - 22], [X(42), y - 10], [X(38), y + 2], [X(26), y + 2]], () => at(D, 3.4)); T.px(X(26), y - 27, at(D, 2.8)); T.px(X(34), y - 27, at(D, 2.8)); rect(T, X(36), y - 12, 3, 2, 0.2); rect(T, X(38), y + 2, 4, 4, 1.8); }
    else { T.poly([[X(0), y], [X(14), y - 6], [X(26), y - 24], [X(34), y - 38], [X(42), y - 36], [X(44), y - 30], [X(54), y - 28], [X(42), y - 26], [X(34), y - 20], [X(30), y - 4], [X(30), y + 12], [X(0), y + 12]], () => at(D, 3.2)); rect(T, X(40), y - 34, 2, 2, 0.2); } };
  garg(30, 154, 0, 1); garg(158, 154, 1, 1); garg(286, 156, 2, 1); garg(414, 154, 0, 1);
  return fin(T); }
