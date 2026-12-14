// Chainmarket bgobj parts: shop windows with goods behind them, counter boards, brass emblems, small props, storey helpers.
import { Cv, E, at, cl, hash, lit, vn, lsc, LS, slab, ashlar, quoins, plinth, doorway, win, planks, hplanks, beam, iron, ball, padlock, chain, shutters, shutterWall, awning,
  signArm, signBoard, lamp, crowGable, chimney, shade, DYE, St, Hl, Cd, Dp, Ea, Wd, Bk, Ir, Fl, Gd, Cp, Gl, Gr, Sk, Bz, Vg, Wx, Mi, mk } from './_bgobj_kit.mjs';
export * from './_bgobj_kit.mjs';

// ---- brass and iron emblems (centre cx, cy); each about 20 px across ----------------------------------------------------------
const B = (t) => at(Bz, t);
export const EMB = {
  scales(T, cx, cy) { T.rect(cx - 11, cy - 9, 22, 2, B(4.4)); T.rect(cx - 11, cy - 9, 22, 1, B(5.4)); T.rect(cx - 1, cy - 12, 2, 12, B(3.6)); ball(T, cx, cy - 13, 2, Bz, 4.2); T.rect(cx - 4, cy - 1, 8, 2, B(3.2));
    for (const s of [-1, 1]) { const bx = cx + s * 9; for (let k = 0; k < 11; k++) { T.px(bx + Math.round(-s * k * 0.45 * 0) + Math.round(s * k * 0.1) - Math.round(s * k * 0.36), cy - 7 + k, B(3.2)); T.px(bx + Math.round(s * k * 0.1) + Math.round(s * k * 0.36), cy - 7 + k, B(3.2)); }
      for (let i = -5; i <= 5; i++) { const y = cy + 4 + (Math.abs(i) >= 4 ? 0 : Math.abs(i) >= 2 ? 1 : 2); T.px(bx + i, y, B(4.2 - (i < 0 ? 0.5 : 0))); T.px(bx + i, y + 1, B(2.6)); } } },
  key(T, cx, cy) { for (let a = -4; a <= 4; a++) for (let b = -4; b <= 4; b++) { const d = Math.hypot(a, b); if (d < 4.6 && d > 2.2) T.px(cx + a, cy - 11 + b, B(4 + (a > 0 && b < 0 ? 1 : a < 0 ? -0.6 : 0))); }
    T.rect(cx - 1, cy - 6, 3, 18, B(3.8)); T.rect(cx + 1, cy - 6, 1, 18, B(5)); T.rect(cx + 1, cy + 6, 5, 2, B(4)); T.rect(cx + 1, cy + 10, 6, 2, B(4)); T.rect(cx - 2, cy - 6, 5, 2, B(4.6)); },
  balls(T, cx, cy) { iron(T, cx - 14, cy - 12, cx + 14, cy - 10, 3); for (const [x, y] of [[-8, -3], [8, -3], [0, 8]]) { T.rect(cx + x, y + cy - 9, 1, 4, at(Ir, 3)); ball(T, cx + x, cy + y + 1, 5, Bz, 3.4); } T.rect(cx - 1, cy - 9, 2, 8, at(Ir, 2.6)); },
  anvil(T, cx, cy) { const rows = [[-11, 9], [-8, 9], [-3, 9], [-2, 6], [-2, 6], [-3, 7], [-5, 8], [-7, 9]]; rows.forEach(([a, b], j) => { for (let i = a; i <= b; i++) { const hz = j === 0 ? 5.2 : j >= 6 ? 2.8 : 3.8 + (i > b - 2 ? 0.8 : 0); T.px(cx + i - 1, cy - 8 + j * 2, B(hz)); T.px(cx + i - 1, cy - 7 + j * 2, B(hz - (j === 0 ? 1 : 0.2))); } });
    for (let i = -11; i < -4; i++) { T.px(cx + i, cy - 8, B(4.8)); } },
  hammer(T, cx, cy) { slab(T, cx - 9, cy - 10, cx + 9, cy - 4, 3.8, Bz); slab(T, cx - 9, cy - 10, cx - 5, cy - 4, 4.6, Bz); T.rect(cx - 2, cy - 4, 4, 18, at(Wd, 3)); T.rect(cx + 1, cy - 4, 1, 18, at(Wd, 4)); },
  mortar(T, cx, cy) { for (let j = 0; j < 8; j++) { const hw = 8 - Math.round(j * 0.4), sw = j > 6 ? 5 : hw; for (let i = -sw; i < sw; i++) T.px(cx + i, cy + j - 2, B(3.4 + (i > 2 ? 1 : i < -4 ? -0.6 : 0) + (j === 0 ? 0.8 : j === 7 ? -1 : 0))); } T.rect(cx - 6, cy - 3, 12, 1, B(2)); slab(T, cx - 5, cy + 6, cx + 5, cy + 8, 3, Bz);
    for (let k = 0; k < 14; k++) for (let w = 0; w < 3; w++) T.px(cx + 4 + Math.round(k * 0.55) + w - 1, cy - 2 - k, B(3.6 + (w === 2 ? 0.8 : 0))); },
  bellE(T, cx, cy) { for (let j = 0; j < 14; j++) { const hw = 3 + Math.round(j * 0.5); for (let i = -hw; i < hw; i++) T.px(cx + i, cy - 7 + j, B(3.6 + (i > 1 ? 1 : i < -hw + 2 ? -0.8 : 0))); } T.rect(cx - 5, cy + 6, 11, 2, B(2.8)); ball(T, cx, cy + 9, 2, Bz, 3); T.rect(cx - 1, cy - 10, 3, 3, B(3)); },
  coil(T, cx, cy) { for (let a = -9; a <= 9; a++) for (let b = -8; b <= 8; b++) { const d = Math.hypot(a / 9, b / 8); if (d < 1 && d > 0.55) T.px(cx + a, cy + b, at(Wx, 0.2 + (a > 0 && b < 0 ? 0.7 : a < 0 ? -0.2 : 0)) ); if (d < 0.55 && d > 0.2) T.px(cx + a, cy + b, at(Wx, -0.1)); } },
  lanternE(T, cx, cy) { T.rect(cx - 1, cy - 11, 2, 3, B(3)); slab(T, cx - 5, cy - 8, cx + 5, cy - 5, 3.4, Bz); slab(T, cx - 4, cy - 5, cx + 4, cy + 6, 3, Bz); T.rect(cx - 2, cy - 4, 4, 9, at(Gd, 1.8)); T.rect(cx - 6, cy + 6, 12, 2, B(2.8)); },
  padlockE(T, cx, cy) { padlock(T, cx, cy - 2, {}); },
};
// painted fascia and guild boards: brass or board emblem inside
export const emb = (k) => (T, cx, cy) => EMB[k](T, cx, cy);

// ---- goods behind a shop window (sitting on a shelf at y1) -------------------------------------------------------------------
export function goods(T, kind, x0, y0, x1, y1, sd = 1) {
  const W = x1 - x0, dyes = [[Sk, 3.4], [Gr, 3], [Cp, 1.6], [Bz, 2.6], [Wx, 0.7], [Sk, 4.2]];
  if (kind === 'cloth') { let x = x0 + 1, k = 0; while (x < x1 - 8) { const bw = 10 + (hash(k, 1, sd) * 4 | 0), n = 2 + (hash(k, 2, sd) * 2 | 0); const [R, t] = dyes[(k + sd) % dyes.length]; for (let j = 0; j < n; j++) { const yy = y1 - (j + 1) * 6; slab(T, x, yy, x + bw, yy + 6, t, R); T.rect(x + 1, yy + 2, bw - 2, 1, at(R, t - 0.6)); } x += bw + 1; k++; } }
  else if (kind === 'jars') { let x = x0 + 2, k = 0; while (x < x1 - 8) { const w = 6 + (hash(k, 3, sd) * 3 | 0), h = 8 + (hash(k, 4, sd) * 6 | 0), R = [Wx, Bz, Gr, Ea][(k + sd) % 4], t = [0.8, 3, 2.6, 4][(k + sd) % 4]; for (let j = 0; j < h; j++) { const q = j / h, hw = (q < 0.2 ? w * 0.35 : w / 2), inset = j === 0 ? 1 : 0; for (let i = -hw + inset; i < hw - inset; i++) T.px(x + w / 2 + i, y1 - h + j, at(R, t + (i > hw * 0.3 ? 0.8 : i < -hw * 0.5 ? -0.6 : 0) + (j > h - 3 ? -0.7 : 0))); } slab(T, x + w / 2 - 2, y1 - h - 2, x + w / 2 + 2, y1 - h, 2.6, Wd); x += w + 2; k++; } }
  else if (kind === 'locks') { for (let x = x0 + 4; x < x1 - 4; x += 8) for (let y = y0 + 3; y < y1 - 6; y += 9) { T.rect(x + 1, y, 1, 3, at(Ir, 4)); T.rect(x + 3, y, 1, 3, at(Ir, 3)); T.rect(x + 1, y, 3, 1, at(Ir, 4.4)); slab(T, x, y + 3, x + 5, y + 8, 3.4, Bz); } }
  else if (kind === 'keys') { for (let x = x0 + 3; x < x1 - 3; x += 7) { const L = 10 + (hash(x, 1, sd) * 6 | 0); T.rect(x, y0 + 2, 3, 1, at(Bz, 4)); T.px(x - 1, y0 + 3, at(Bz, 3)); T.px(x + 3, y0 + 3, at(Bz, 4)); T.rect(x + 1, y0 + 3, 1, L, at(Bz, 3.4)); T.rect(x + 2, y0 + L, 2, 2, at(Bz, 4)); } }
  else if (kind === 'rope') { let x = x0 + 2, k = 0; while (x < x1 - 10) { const w = 12, h = 7 + (hash(k, 5, sd) * 4 | 0); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = (j % 3 === 0) ? -0.9 : 0; T.px(x + i, y1 - h + j, at(Wx, 0.3 + q + (i > w - 4 ? 0.5 : 0) - (i < 2 ? 0.4 : 0))); } x += w + 2; k++; } }
  else if (kind === 'coins') { for (let k = 0; k < 4; k++) { const x = x0 + 4 + k * 8, n = 2 + (hash(k, 6, sd) * 4 | 0); for (let j = 0; j < n; j++) { T.rect(x, y1 - (j + 1) * 2, 6, 2, at(Gd, 2.2)); T.rect(x, y1 - (j + 1) * 2, 6, 1, at(Gd, 3)); } } }
  else if (kind === 'ironware') { let x = x0 + 2, k = 0; while (x < x1 - 8) { const w = 8 + (hash(k, 7, sd) * 6 | 0), h = 6 + (hash(k, 8, sd) * 7 | 0); for (let j = 0; j < h; j++) { const q = j / h, hw = w / 2 * (0.7 + 0.4 * Math.sin(q * Math.PI * 0.9)); for (let i = -hw; i < hw; i++) T.px(x + w / 2 + i, y1 - h + j, at(Ir, 2.4 + (i > hw * 0.3 ? 1 : 0) + (j === 0 ? 1 : 0))); } x += w + 3; k++; } }
  else if (kind === 'tools') { for (let x = x0 + 3; x < x1 - 6; x += 9) { const L = 12 + (hash(x, 2, sd) * 8 | 0); T.rect(x + 1, y1 - L, 2, L, at(Wd, 3)); slab(T, x - 1, y1 - L - 3, x + 4, y1 - L + 2, 3, Ir); } }
}

// the interior behind a shop window: a back wall, a shelf, goods; warm when lit (a dim lamp glow, no flame)
export function shopInterior(T, x0, y0, w, h, o = {}) {
  const lit_ = o.lit !== false;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const q = (y - y0) / h, cx = (x - x0 - w * (o.lamp ?? 0.5)) / w; let t = lit_ ? 1.1 + Math.max(0, 1.1 - Math.abs(cx) * 2.2 - q * 0.5) * 1.4 : 0.6; T.px(x, y, lit_ ? at(Wd, t + (y > y0 + h - 6 ? -0.4 : 0)) : at(Dp, 1 + q * 0.6)); }
  const sy = y0 + Math.round(h * 0.52); // shelf
  goods(T, o.goods ?? 'jars', x0 + 1, y0 + 2, x0 + w - 1, sy, o.seed ?? 1); beam(T, x0, sy, x0 + w, sy + 3, 2.4, Wd);
  goods(T, o.goods2 ?? o.goods ?? 'jars', x0 + 1, sy + 3, x0 + w - 1, y0 + h - 2, (o.seed ?? 1) + 5);
  if (o.lampDot) { }
}
// a shop window on its stall board: frame, interior, glass edge light, bars; half the opening may be shuttered (o.half 'l'|'r').
// x0 left outer edge, yS the sill (counter) y; window w x h above it. The board below is drawn by bulkhead().
export function shopWin(T, x0, yS, w, h, o = {}) {
  const f = 3, ix0 = x0 + f, iy0 = yS - h, iw = w - 2 * f, d = o.d ?? 0;
  for (let y = iy0 - f - 3; y < yS; y++) for (let x = x0; x < x0 + w; x++) { const inner = x >= ix0 && x < ix0 + iw && y >= iy0; if (inner) continue; const t = 4.5 - d + (y === iy0 - f - 3 ? 1 : x === x0 + w - 1 ? 0.5 : x === x0 ? -0.8 : 0); T.px(x, y, lsc(t, (x < x0 + w / 2 ? 0 : 1))); }
  shopInterior(T, ix0, iy0, iw, h, o);
  // glass: a lit top-left edge and a thin reflection streak (2 px wide, never noise)
  for (let y = iy0; y < yS; y++) T.px(ix0 + iw - 1, y, lit(T.get(ix0 + iw - 1, y), 0.7)); for (let x = ix0; x < ix0 + iw; x++) T.px(x, iy0, lit(T.get(x, iy0), -0.6));
  if (o.bars) for (let x = ix0 + 2; x < ix0 + iw - 1; x += 6) { for (let y = iy0; y < yS; y++) { T.px(x, y, at(Ir, 2.4)); T.px(x + 1, y, at(Ir, 4)); } }
  if (o.mullions) for (const m of o.mullions) { const mx = ix0 + Math.round(iw * m); for (let y = iy0; y < yS; y++) { T.px(mx, y, at(Wd, 2)); T.px(mx + 1, y, at(Wd, 3)); } }
  if (o.half) { const hw = Math.round(iw / 2), xa = o.half === 'l' ? ix0 : ix0 + iw - hw; planks(T, xa, iy0, xa + hw, yS, { pw: hw / 2 | 0 || 6, t: 2.5 }); iron(T, xa, iy0 + 5, xa + hw, iy0 + 8, 2.8); iron(T, xa, yS - 9, xa + hw, yS - 6, 2.8); padlock(T, xa + (o.half === 'l' ? hw - 6 : 6), yS - 18, {}); }
  slab(T, x0 - 2, yS - 1, x0 + w + 2, yS + 2, 3.6, Wd); // the counter edge that sticks out
  return { ix0, iy0, iw };
}
// the stall board / bulkhead below a shop window: limestone frame, oak panels, brass pulls
export function bulkhead(T, x0, x1, yb, h = 32, o = {}) { const pw = o.pw ?? 18;
  for (let y = yb - h; y < yb; y++) for (let x = x0; x < x1; x++) T.px(x, y, lsc(3.6 - (o.d ?? 0) + (y === yb - h ? 1 : y === yb - 1 ? -1.2 : 0), (x / 18 | 0) & 1));
  for (let x = x0 + 3; x + pw <= x1 - 2; x += pw + 3) { slab(T, x, yb - h + 4, x + pw, yb - 4, 2.6, Wd); for (let y = yb - h + 6; y < yb - 6; y++) for (let i = 3; i < pw - 3; i++) T.px(x + i, y, at(Wd, 1.9 + (y === yb - h + 6 ? 0.7 : 0) + (i === pw - 4 ? 0.4 : 0))); } }

// ---- storeys -----------------------------------------------------------------------------------------------------------------
// the plain wall of a storey (from y0 to yb), with quoins at its two ends
export function wall(T, x0, x1, y0, y1, o = {}) { ashlar(T, x0, y0, x1, y1, { t: o.t ?? 3.5, d: o.d ?? 0, ref: o.ref ?? y1, seed: o.seed ?? 3, ch: o.ch ?? 11, bw: o.bw ?? 26, damp: o.damp }); if (o.quoins !== false) quoins(T, [[x0, 1], [x1, -1]], y0, y1, o.ref ?? y1, { d: o.d ?? 0, w: o.qw ?? 12 }); }
export const belt = (T, x0, x1, y, h = 4, d = 0) => { for (let j = 0; j < h; j++) for (let x = x0 - 2; x < x1 + 2; x++) T.px(x, y + j, lsc(j === 0 ? 5 - d : j === h - 1 ? 2.2 - d : 3.8 - d + (x >= x1 + 1 ? 0.6 : 0), ((x / 30) | 0) & 1)); };
// an upper-storey window row: n windows centred on the given xs; modes per window: 'dark' | 'lit' | 'bars' | 'open' (open shutters) | 'closed'
export function upperWins(T, xs, yFloor, modes, o = {}) { xs.forEach((x, i) => { const m = modes[i % modes.length], h = o.h ?? 34, y0 = yFloor - (o.sill ?? 40) - h; win(T, x, y0, o.w ?? 26, h, { lit: m === 'lit', bars: m === 'bars', shut: m === 'open' ? 'open' : m === 'closed' ? 'closed' : undefined, d: o.d ?? 0, lintel: o.lintel }); }); }

// ---- props ---------------------------------------------------------------------------------------------------------------------
export function barrel(T, cx, yb, w = 22, h = 34, o = {}) { const x0 = Math.round(cx - w / 2);
  for (let y = yb - h; y < yb; y++) { const q = (y - (yb - h)) / h, bulge = Math.sin(q * Math.PI) * 1.4, hw = w / 2 - 1.5 + bulge * 1.3; for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { const u = (x + 0.5 - cx) / hw, st = Math.floor((x - x0) / 4); let t = (o.t ?? 2.9) + u * 0.9 - (Math.abs(u) > 0.8 ? 0.5 : 0) + (hash(st, 1, 5) * 0.5 - 0.25); if (((x - x0) % 4) === 0) t -= 0.9; T.px(x, y, at(Wd, t)); } }
  for (const q of [0.14, 0.34, 0.66, 0.86]) { const y = yb - Math.round(h * q), bulge = Math.sin((1 - q) * Math.PI) * 1.4, hw = w / 2 - 1.5 + bulge * 1.3; for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { T.px(x, y, at(Ir, 3 + ((x + 0.5 - cx) / hw > 0.3 ? 1 : 0))); T.px(x, y + 1, at(Ir, 1.8)); } }
  for (let x = Math.floor(cx - w / 2 + 2); x < Math.ceil(cx + w / 2 - 2); x++) { T.px(x, yb - h, at(Wd, 4)); } }
export function crate(T, x0, yb, w = 26, h = 26, o = {}) { slab(T, x0, yb - h, x0 + w, yb, 2.6, Wd); for (let y = yb - h + 2; y < yb - 2; y += 6) for (let x = x0 + 2; x < x0 + w - 2; x++) T.px(x, y, at(Wd, 1.6)); for (const x of [x0, x0 + w - 4]) { iron(T, x, yb - h, x + 4, yb, 2.8); } for (const y of [yb - h + 4, yb - 8]) for (const x of [x0 + 1, x0 + w - 3]) T.px(x + 1, y, at(Ir, 4.8)); if (o.cross) for (let k = 0; k < w - 8; k++) { T.px(x0 + 4 + k, yb - 4 - Math.round(k * (h - 8) / (w - 8)), at(Ir, 2.8)); } }
export function sack(T, cx, yb, w = 20, h = 24) { const hw0 = w / 2 - 1;
  for (let y = yb - h; y < yb; y++) { const q = (y - (yb - h)) / h; let hw = q < 0.12 ? 2.6 : q < 0.4 ? 2.6 + (hw0 - 2.6) * Math.sqrt((q - 0.12) / 0.28) : hw0 + Math.sin((q - 0.4) * 3) * 0.5; if (q > 0.93) hw -= 1.2;
    for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { const u = (x + 0.5 - cx) / Math.max(hw, 3); T.px(x, y, at(Wx, 0.1 + u * 0.9 + (q < 0.14 ? 0.4 : 0) - (q > 0.88 ? 0.5 : 0) - (hash(Math.floor((y + x) / 4), 2, 4) < 0.15 ? 0.45 : 0))); } }
  for (let x = cx - 3; x < cx + 3; x++) T.px(x, yb - h + 3, at(Wd, 2)); }
export function basket(T, cx, yb, w = 16, h = 16) { for (let y = yb - h; y < yb; y++) { const hw = w / 2 - (y - (yb - h)) / h * 2; for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) T.px(x, y, at(Wd, 3.4 + (((x >> 1) + (y >> 1)) & 1 ? -0.8 : 0.2) + ((x + 0.5 - cx) / hw > 0.4 ? 0.5 : 0))); } for (let x = Math.floor(cx - w / 2); x < Math.ceil(cx + w / 2); x++) T.px(x, yb - h, at(Wd, 4.4)); }
export function wheel(T, cx, cy, r, o = {}) { // spoked wheel: iron tyre, felloe ring, 8 spokes, hub
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; if (d > r - 2) { T.px(x, y, at(Ir, 2.6 + (x > cx && y < cy ? 1.4 : 0))); continue; } if (d > r - 5) { T.px(x, y, at(Wd, 2.6 + (x > cx ? 0.5 : -0.3))); continue; } }
  const n = o.spokes ?? 8; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; for (let d = 3; d < r - 4; d += 0.5) T.px(cx + Math.cos(a) * d, cy + Math.sin(a) * d, at(Wd, 2.8 + (Math.cos(a) > 0.2 ? 0.4 : 0))); }
  ball(T, cx, cy, Math.max(3, r / 5), Wd, 2.8); T.px(cx, cy, at(Ir, 3)); }
export function post(T, x, y0, y1, w = 6, t = 2.5) { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(Wd, t + (i === 0 ? -1.1 : i === w - 1 ? 0.8 : 0) + (hash(i, Math.floor(y / 9), 5) < 0.12 ? -0.5 : 0))); }
// a brass beam balance with pans standing on a counter (counter scale): ~26 wide, 22 tall; x centre, y foot
export function counterScale(T, cx, yb) { slab(T, cx - 5, yb - 3, cx + 5, yb, 3, Bz); T.rect(cx - 1, yb - 18, 2, 15, at(Bz, 3.6)); T.rect(cx - 12, yb - 20, 24, 2, at(Bz, 4.4)); for (const s of [-1, 1]) { const bx = cx + s * 11; T.rect(bx, yb - 18, 1, 8, at(Bz, 3)); for (let i = -4; i <= 4; i++) T.px(bx + i, yb - 9 + (Math.abs(i) > 2 ? 0 : 1), at(Bz, 4 - (i < 0 ? 0.6 : 0))); T.rect(bx - 3, yb - 8, 7, 1, at(Bz, 2.6)); } }
// a counter: front board with panels, a worn top slab (top at `h` over the ground)
export function counter(T, x0, x1, yb, h = 36, o = {}) { slab(T, x0, yb - h, x1, yb - h + 4, 3.8, Wd); for (let y = yb - h + 4; y < yb; y++) for (let x = x0 + 1; x < x1 - 1; x++) T.px(x, y, at(Wd, 2 + (y === yb - h + 4 ? 0.6 : y === yb - 1 ? -0.6 : 0) + (((x - x0) % 14 === 0) ? -0.8 : 0))); }

// a padlocked hatch in the wall: stone frame, plank flap with two iron strap hinges and a hasp, padlock; x0 left, yb ground; opening y from yb-h-off
export function hatch(T, x0, y0, w, h) { slab(T, x0 - 3, y0 - 3, x0 + w + 3, y0 + h + 3, 4.2, LS, { v: 1 }); planks(T, x0, y0, x0 + w, y0 + h, { pw: Math.floor(w / 3), t: 2.4, seed: 8 });
  for (const yy of [y0 + 4, y0 + h - 8]) { iron(T, x0, yy, x0 + w, yy + 3, 2.8); T.rect(x0 + 2, yy + 1, 2, 1, at(Ir, 4.8)); } padlock(T, x0 + w - 6, y0 + Math.floor(h / 2) + 6, {}); slab(T, x0 - 4, y0 + h + 3, x0 + w + 4, y0 + h + 6, 4.3, LS); }
// a stone dormer on a slate roof: face with a small barred window and a cap of slate (gable seen square); cx centre, yb the roof band's foot of the dormer
export function dormer(T, cx, yb, w = 24, h = 34) { const x0 = Math.round(cx - w / 2); ashlar(T, x0, yb - h, x0 + w, yb, { t: 3.8, ch: 8, bw: 12, ref: yb, seed: 12 }); win(T, cx, yb - h + 8, 10, 14, { bars: true, mull: false, trans: false, f: 2 });
  T.poly([[x0 - 3, yb - h], [cx, yb - h - 12], [x0 + w + 3, yb - h]], (x, y) => at(Dp, 2.6 + (x > cx ? 0.8 : -0.2) + (((yb - h - y) % 4 === 0) ? -0.5 : 0))); }

// a stall: counter (top at 36), timber posts to 106, a canvas awning ending at 92, a back rail; x0..x1 the counter run. goods: 'cloth' | 'ironware' | 'herbs' | 'rope'. returns nothing
export function stall(T, x0, x1, yb, o = {}) { const pw = 8;
  // back shelf board with goods, in shadow behind the counter
  for (let y = yb - 92; y < yb - 36; y++) for (let x = x0 + 8; x < x1 - 8; x++) T.px(x, y, at(Dp, 1.2 + (y - (yb - 92)) / 70 * 0.6));
  if (o.goods === 'cloth') { for (let k = 0; k < 4; k++) { const [R, t] = [[Sk, 3.6], [Gr, 3.2], [Cp, 1.7], [Wx, 0.9]][(k + (o.seed ?? 0)) % 4]; for (let i = 0; i < 3; i++) { const yy = yb - 80 + i * 12, xx = x0 + 12 + k * ((x1 - x0 - 36) / 4); slab(T, xx, yy, xx + (x1 - x0 - 40) / 4 - 2, yy + 10, t, R); T.rect(xx + 2, yy + 4, (x1 - x0 - 40) / 4 - 6, 1, at(R, t - 0.7)); } } }
  else if (o.goods === 'ironware') { for (let k = 0; k < 3; k++) beam(T, x0 + 10, yb - 78 + k * 14, x1 - 10, yb - 75 + k * 14, 2.4, Wd); goods(T, 'ironware', x0 + 10, yb - 92, x1 - 10, yb - 75, 3); goods(T, 'tools', x0 + 10, yb - 75 + 0, x1 - 10, yb - 62, 2); goods(T, 'locks', x0 + 10, yb - 62, x1 - 10, yb - 47, 4); }
  else if (o.goods === 'rope') { beam(T, x0 + 10, yb - 84, x1 - 10, yb - 81, 2.4, Wd); for (let k = 0; k < 4; k++) { const cx = x0 + 22 + k * ((x1 - x0 - 44) / 3); T.rect(cx - 1, yb - 81, 3, 4, at(Ir, 3.4)); EMB.coil(T, cx, yb - 66); } }
  else { for (let k = 0; k < 4; k++) { const xx = x0 + 12 + k * ((x1 - x0 - 36) / 4); goods(T, 'jars', xx, yb - 80, xx + (x1 - x0 - 36) / 4 - 2, yb - 55, k + (o.seed ?? 0)); beam(T, xx - 2, yb - 55, xx + (x1 - x0 - 36) / 4, yb - 52, 2.4, Wd); } }
  // posts, counter, awning
  post(T, x0, yb - 106, yb, pw, 2.6); post(T, x1 - pw, yb - 106, yb, pw, 2.6);
  counter(T, x0 + 2, x1 - 2, yb, 36);
  if (o.goods === 'cloth') for (let k = 0; k < 2; k++) slab(T, x0 + 22 + k * 40, yb - 46, x0 + 22 + k * 40 + 30, yb - 36, [Sk, Gr][k] === Sk ? 3.6 : 3.2, [Sk, Gr][k]);
  if (o.goods === 'ironware') { for (let k = 0; k < 4; k++) { const hx = x0 + 24 + k * 22; for (let j = 0; j < 8; j++) for (let i = 0; i < 9; i++) T.px(hx + i, yb - 44 + j, at(Ir, 2.4 + (j === 0 ? 1.4 : 0) + (i > 6 ? 1 : 0))); } }
  if (o.goods === 'rope') { for (let k = 0; k < 3; k++) { const cx = x0 + 26 + k * 32; for (let j = 0; j < 8; j++) for (let i = -9; i < 9; i++) T.px(cx + i, yb - 44 + j, at(Wx, 0.2 + (j % 3 === 0 ? -0.7 : 0) + (i > 5 ? 0.6 : 0))); } }
  if (o.goods === 'herbs') { for (let k = 0; k < 3; k++) basket(T, x0 + 26 + k * 28, yb - 36, 18, 12); }
  awning(T, x0 - 4, x1 + 4, yb, { a: o.a ?? 'indigo', b: o.b ?? 'linen', vb: 92, d: 16, sw: 6, noShadow: true });
}

// a hanging banner from a timber rod fixed to the wall by two iron brackets: cloth in three tones with fold lines, a notched hem; len px long, hem at yTop+len
export function banner(T, cx, yTop, w, len, R, t, o = {}) { const x0 = Math.round(cx - w / 2);
  beam(T, x0 - 3, yTop, x0 + w + 3, yTop + 3, 2.6, Wd); for (const x of [x0 - 3, x0 + w + 1]) { ball(T, x + (x > x0 ? 1 : 0), yTop + 1, 2, Ir, 3.6); }
  for (const x of [x0 + 2, x0 + w - 3]) iron(T, x, yTop - 4, x + 2, yTop, 3);
  for (let y = yTop + 3; y < yTop + 3 + len; y++) for (let x = x0; x < x0 + w; x++) { const lx = x - x0, notch = y > yTop + len - 7 && Math.abs(lx - w / 2) < (y - (yTop + len - 7)) * 0.9 && y > yTop + len - 7 ? false : true; if (!notch) continue; let tt = t + (((lx + 2) % 7) < 2 ? -0.7 : ((lx + 2) % 7) === 6 ? 0.5 : 0) + (lx === w - 1 ? 0.6 : lx === 0 ? -0.5 : 0) + (y === yTop + 3 ? 0.6 : 0); T.px(x, y, at(R, tt)); }
  if (o.emblem) o.emblem(T, cx, yTop + 3 + Math.round(len * 0.4)); if (o.band) { for (let y = yTop + 3 + len - 14; y < yTop + 3 + len - 11; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, at(o.band[0], o.band[1])); } }
// a round window with an iron grille (oculus): r radius
export function oculus(T, cx, cy, r, o = {}) { for (let y = cy - r - 3; y <= cy + r + 3; y++) for (let x = cx - r - 3; x <= cx + r + 3; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r + 3) continue; if (d > r) { T.px(x, y, lsc(4.4 + (x > cx && y < cy ? 1 : 0) - (x < cx ? 0.8 : 0), x < cx ? 0 : 1)); continue; } T.px(x, y, o.lit ? at(Gd, 1.2 + (1 - d / r) * 1.6) : at(Gl, 0.4 + (x > cx + r * 0.4 ? 1 : 0))); }
  for (let i = -r; i <= r; i += 4) { for (let j = -r; j <= r; j++) if (Math.hypot(i + 0.5, j + 0.5) < r) { T.px(cx + i, cy + j, at(Ir, 2.6)); T.px(cx + j, cy + i, at(Ir, 2.6)); } } }
// a clock face (flat, hands dark): ring of bronze, pale dial, 12 ticks, two hands
export function clockFace(T, cx, cy, r) { ball(T, cx, cy, r + 2, Bz, 3.4); for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d <= r - 0.5) T.px(x, y, at(Wx, 0.1 + (x > cx && y < cy ? 0.5 : 0))); }
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; for (let q = r - 4; q < r - 1; q += 1) T.px(cx + Math.cos(a) * q, cy + Math.sin(a) * q, at(Dp, 1)); }
  for (let q = 0; q < r - 5; q++) T.px(cx + q * 0.2, cy - q, at(Ir, 1.4)); for (let q = 0; q < r - 8; q++) T.px(cx + q, cy + q * 0.1, at(Ir, 1.4)); T.px(cx, cy, at(Ir, 3)); }
// louvres: slanted slats in an opening (dark gaps), x0..x1, y0..y1
export function louvres(T, x0, y0, x1, y1) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const k = (y - y0) % 4; T.px(x, y, k === 0 ? at(Wd, 3.2) : k === 1 ? at(Wd, 1.6) : at(Dp, 0.4)); } }

// a canvas-wrapped bale roped in two bands, hung from its top ring: x centre, y top of the ring
export function bale(T, cx, y, w = 20, h = 16) { T.rect(cx - 1, y, 2, 4, at(Wx, 0.3)); for (let j = 0; j < 3; j++) T.px(cx - 2 + (j & 1) * 3, y + 3, at(Ir, 3)); const x0 = Math.round(cx - w / 2), y0 = y + 4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = i === 0 || i === w - 1 || j === 0 || j === h - 1; if (e && ((i === 0 || i === w - 1) && (j === 0 || j === h - 1))) continue; let t = 0.5 + (i / w) * 0.9 - 0.4 + (j === 0 ? 0.4 : j === h - 1 ? -0.5 : 0) + ((i + j * 2) % 9 < 1 ? -0.4 : 0); T.px(x0 + i, y0 + j, at(Wx, t)); }
  for (const bx of [x0 + 4, x0 + w - 6]) for (let j = 0; j < h; j++) { T.px(bx, y0 + j, at(Wd, 2.4)); T.px(bx + 1, y0 + j, at(Wd, 3.2)); } }

// a spoked-wheel merchant wagon (side view): bed top at 36, 130 long, sides, hooped canvas cover to 84, shafts, wheels 42 across. x0 left end of the bed
export function wagon(T, x0, yb, o = {}) { const L = o.len ?? 130, R = 21;
  const wx = [x0 + 24, x0 + L - 22]; wheel(T, wx[1] + 0, yb - R, R, { spokes: 10 }); wheel(T, wx[0], yb - R, R, { spokes: 10 });
  hplanks(T, x0, yb - 36, x0 + L, yb - 24, { ph: 6, t: 2.4 }); slab(T, x0 - 1, yb - 38, x0 + L + 1, yb - 35, 3.6, Wd); for (const x of [x0 + 2, x0 + L - 6]) iron(T, x, yb - 36, x + 4, yb - 24, 2.8);
  // side boards up to 50 and the hooped cover
  hplanks(T, x0, yb - 50, x0 + L, yb - 38, { ph: 6, t: 2.7 }); slab(T, x0 - 1, yb - 52, x0 + L + 1, yb - 49, 3.8, Wd);
  if (o.cover !== false) { const cx0 = x0 + 8, cx1 = x0 + L - 8; for (let y = yb - 84; y < yb - 52; y++) for (let x = cx0; x < cx1; x++) { const dx = Math.min(x - cx0, cx1 - 1 - x), r = 14; if (y < yb - 84 + r && dx < r && Math.hypot(r - dx - 0.5, yb - 84 + r - y - 0.5) > r) continue; const hoop = ((x - cx0) % 24) < 3; let t = 0.5 + ((x - cx0) / (cx1 - cx0)) * 0.9 - (y > yb - 62 ? 0.5 : 0) + (y === yb - 84 ? 0.6 : 0) + (((x - cx0 + 12) % 24) < 2 ? -0.5 : 0); T.px(x, y, hoop ? at(Wd, 2.4 + (((x - cx0) % 24) === 2 ? 0.8 : 0)) : at(Wx, t)); }
    for (let x = cx0; x < cx1; x++) { T.px(x, yb - 52, at(Wd, 2)); } }
  // the shafts and the tailboard chain
  beam(T, x0 - 40, yb - 30, x0 + 6, yb - 27, 2.6, Wd); chain(T, x0 - 2, yb - 36, x0 - 2, yb - 26, 0, {}); }
// a hand cart with sacks: bed at 30, 96 long, wheel 30 across, handles; x0 left
export function handCart(T, x0, yb, o = {}) { const L = o.len ?? 96; wheel(T, x0 + L - 34, yb - 15, 15, { spokes: 8 }); hplanks(T, x0, yb - 30, x0 + L, yb - 22, { ph: 4, t: 2.4 }); slab(T, x0 - 1, yb - 32, x0 + L + 1, yb - 29, 3.6, Wd);
  for (let k = 0; k < 3; k++) sack(T, x0 + 22 + k * 22, yb - 32, 18, 28); for (const x of [x0 + 4, x0 + L - 8]) post(T, x, yb - 56, yb - 30, 3, 2.5); hplanks(T, x0 + 4, yb - 46, x0 + L - 4, yb - 34, { ph: 4, t: 2.6 }); beam(T, x0 - 30, yb - 24, x0 + 6, yb - 21, 2.6, Wd); post(T, x0 + 8, yb - 22, yb, 3, 2.2); }
// a lamp post: iron-shod timber post 6 wide to `h` (flame at 92..104), a hooded lantern on a short arm
export function lampPost(T, cx, yb, h = 118) { post(T, cx - 3, yb - h + 6, yb, 6, 2.2); slab(T, cx - 5, yb - 6, cx + 5, yb, 3.4, LS); signArm(T, cx + 3, yb - h + 6, 1, 14, {}); lamp(T, cx + 17, yb - h + 6, {}); slab(T, cx - 4, yb - h + 2, cx + 4, yb - h + 6, 3.2, Ir); }
