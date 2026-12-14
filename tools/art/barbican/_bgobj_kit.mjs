// Barbican painters: the shared kit. Everything is a flat side-on facade, light from the upper right (a cold rim on right edges and tops),
// master ramps only. Units are px at Straker's scale (64 tall): doorway 72 x 42, storey 88..96, arrow slit 6 x 32, merlon 22 x 15,
// corbel 9 wide / 14 apart, portcullis bars 6 thick at 15 pitch with a cross-bar every 20 and 12 px teeth.
// Every painter takes any canvas with px(x, y, c): the large objects use an Img, the parallax strips a wrapping Tx.
import { Img, rng, hash, vnoise } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, rng, hash, vnoise };
export const St = E.stone, Dp = E.deep, Ir = E.iron, Wd = E.wood, Bk = E.bark, Ea = E.earth, Fl = E.flame, Gd = E.gold, Cp = E.carpet, Sk = E.sky, Mi = E.mist, Wx = E.wax, Mo = E.moon, Gs = E.glass, Cl = E.cloud;
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];

// ---- every master colour knows its ramp, so a pixel can be lifted or sunk a step --------------------------------------------------------
const WH = new Map(); for (const R of [St, Dp, Ir, Wd, Bk, Ea, Fl, Gd, Cp, Sk, Mi, Wx, Mo, Gs, Cl]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };
// sink or lift every painted pixel of a box
export function shade(T, x0, y0, x1, y1, d = 1, mask) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y); if (c >>> 24 && (!mask || mask(x, y))) T.px(x, y, lit(c, d)); } }

// ---- an object: paint on a canvas, crop to its bounds, add the dark outline, pad to at least minW x minH (empty, foot stays bottom centre)
export function mk(W, H, fn, o = {}) {
  const T = new Img(W, H); T.flames = []; fn(T, W, H); const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); outline(c, Dp[0]);
  let f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]), out = c;
  const mw = Math.max(c.w, o.minW ?? 100), mh = Math.max(c.h, o.minH ?? 100);
  if (mw > c.w || mh > c.h) { out = new Img(mw, mh); const ox = (mw - c.w) >> 1, oy = mh - c.h; out.blit(c, ox, oy); f = f.map(([x, y]) => [x + ox, y + oy]); }
  return f.length ? { img: out, flames: f } : out;
}

// ---- masonry ----------------------------------------------------------------------------------------------------------------------------
// the colour of dressed ashlar at (x, y): courses ch tall counted up from yb, blocks about bw wide, half-lapped, each with a lit top, a dark joint to
// its left and a mortar line under it; blocks wide enough carry a drafted margin round a slightly sunk face. o.cyl = { cx, r } wraps the block
// joints round a drum and shades it in bands; o.x0/x1 give the mass's edges (rim light right, shade left); o.soot = [[x, y, w, len]].
export function ashColor(x, y, o) {
  const R = o.R ?? St, base = o.base ?? 3, ch = o.ch ?? 11, bw = o.bw ?? 26, sd = o.seed ?? 1, yb = o.yb;
  const d = yb - 1 - y, row = Math.floor(d / ch), ry = d - row * ch, bwr = bw + 2 * (Math.floor(hash(row, 3, sd) * 5) - 2), oR = Math.floor(hash(row, 1, sd) * bwr);
  let s = x - (o.x0 ?? 0), u = 0; if (o.cyl) { const q = cl((x + 0.5 - o.cyl.cx) / o.cyl.r, -0.999, 0.999); s = Math.round(o.cyl.r * Math.asin(q) * 1.15) + 400; u = q; }
  s += oR; const k = Math.floor(s / bwr), lx = s - k * bwr, hv = hash(k, row, sd);
  let t = base + (hv < 0.18 ? -0.7 : hv > 0.82 ? 0.7 : 0) * (o.vary ?? 1) + (vnoise(x / 22, y / 15, sd) - 0.5) * 0.9;
  if (ry === 0) t = base - 2.3; else if (lx === 0) t = base - 1.9; else if (ry === ch - 1) t += 0.9; else if (lx === bwr - 1) t += 0.35;
  else if (bwr >= 22 && ch >= 10 && lx >= 3 && lx < bwr - 3 && ry >= 3 && ry < ch - 3) t -= 0.4;
  if (ry > 3 && ry < ch - 1 && lx > 4 && hash(k, row, sd + 9) > 0.93 && lx < 9 && ry < 6) t -= 1.1;           // a chipped corner, 4 x 2
  if (o.cyl) t += Math.round((u * 1.6 - 0.35) * 2) / 2; else { if (o.x1 !== undefined && x >= o.x1 - 2) t += x >= o.x1 - 1 ? 1.1 : 0.6; if (o.x0 !== undefined && x < o.x0 + 2) t -= 0.55; }
  if (d < 12) t -= 0.6 * (1 - d / 12);
  if (o.soot) for (const [sx, sy, sw, sl] of o.soot) { const q = (y - sy) / sl; if (q >= 0 && q < 1) { const hw = sw * (1 - 0.35 * q) / 2, dx = Math.abs(x - sx); if (dx < hw && (dx < hw - 1 || hash(Math.floor(y / 3), x, sd + 4) > 0.4)) t -= 1.7 * (1 - q * 0.8); } }
  return at(R, t);
}
export function ash(T, x0, y0, x1, y1, o = {}) { const oo = { x0, x1, yb: y1, ...o }; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, ashColor(x, y, oo)); }
export function ashPoly(T, pts, o = {}) { T.poly(pts, (x, y) => ashColor(x, y, o)); }
// a projecting course: lit top row, a front, a dark underside
export function string(T, x0, x1, y, h = 4, o = {}) { const R = o.R ?? St, b = o.base ?? 3.6; for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) T.px(x, y + j, at(R, j === 0 ? b + 1.4 : j >= h - 1 ? b - 2.2 : j >= h - 2 ? b - 0.8 : b + (x >= x1 - 2 ? 0.7 : 0) + (hash(Math.floor(x / 14), 1, 5) < 0.2 ? -0.4 : 0))); }
// footing: a wide chamfered plinth, blocks bigger and darker
export function plinth(T, x0, x1, yb, h = 8, o = {}) { for (let y = yb - h; y < yb; y++) for (let x = x0; x < x1; x++) { let c = ashColor(x, y, { ...o, base: (o.base ?? 3) - 0.6, ch: h, bw: 34, yb, x0, x1: x1 + 0, seed: 7 }); if (y === yb - h) c = at(o.R ?? St, (o.base ?? 3) + 0.9); T.px(x, y, c); } }
// soot: sink what is painted along a tapering streak (down from a slit, a lamp or a corbel)
export function soot(T, x, y, w, len, d = 1.4) { for (let j = 0; j < len; j++) { const q = j / len, hw = Math.max(1, Math.round(w * (1 - 0.4 * q) / 2)); for (let i = -hw; i <= hw; i++) { if (Math.abs(i) === hw && hash(Math.floor(j / 3), i, x) > 0.5) continue; const c = T.get(x + i, y + j); if (c >>> 24) T.px(x + i, y + j, lit(c, -(q < 0.6 ? d : d * 0.55))); } } }
// rust: a short streak in earth tones where it falls from iron
export function rust(T, x, y, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const c = T.get(x + i, y + j); if (c >>> 24 && hash(i, Math.floor(j / 2), x) > 0.2 + j / len * 0.6) T.px(x + i, y + j, at(Ea, 3 - j / len * 1.4)); } }

// ---- parapet work: corbelled machicolation, merlons ----------------------------------------------------------------------------------------
// merlons 22 wide, crenels 13, 15 tall, standing on y (their foot); cap row lit, right face lit, a mortar course; sky shows through crenels
export function merlons(T, x0, x1, y, o = {}) { const mw = o.mw ?? 22, cw = o.cw ?? 13, mh = o.mh ?? 15, R = o.R ?? St, b = o.base ?? 3.4; let x = x0 + (o.off ?? 0);
  for (; x < x1; x += mw + cw) for (let i = 0; i < mw; i++) { const xx = x + i; if (xx >= x1 || xx < x0) continue; for (let j = 0; j < mh; j++) { const yy = y - mh + j; let t = b + (vnoise(xx / 8, yy / 6, 2) - 0.5) * 0.5;
    if (j === 0) t = b + 1.3; else if (j === 1) t += 0.5; else if (j === 6 || j === 11) t = b - 1.6; if (i === 0) t -= 0.8; else if (i >= mw - 2) t += i === mw - 1 ? 1.0 : 0.5; if (o.cyl) t += o.cyl(xx);
    T.px(xx, yy, at(R, t)); } } }
// the corbel course: a string course above, then corbels (10 wide, 3 stepped tiers, 14 apart); between them the shadowed wall with a 12 x 6 murder-hole slot
export function corbels(T, x0, x1, y, o = {}) { const R = o.R ?? St, b = o.base ?? 3, ph = o.ph ?? 9, pitch = o.pitch ?? 24, cw = o.cw ?? 10, off = o.off ?? 3;
  for (let x = x0; x < x1; x++) for (let j = 0; j < ph; j++) { const px = (x - x0 + pitch - off) % pitch, inC = (px >= 0 && px < cw), tier = j < 3 ? 0 : j < 6 ? 1 : 2, shrink = tier, inCor = px >= shrink && px < cw - shrink;
    let c; if (inCor) { const lx = px - shrink, hw = cw - 2 * shrink; c = at(R, b + (lx >= hw - 2 ? 0.9 : lx === 0 ? -0.9 : 0.1) + (j % 3 === 0 ? 0.5 : j % 3 === 2 ? -0.7 : 0)); }
    else if (o.infill) { c = at(R, b - 0.7 + (j === ph - 1 ? -0.8 : 0) + (j === 0 ? 0.3 : 0) + (x >= x1 - 3 ? 0.4 : 0)); }
    else { c = at(R, b - 2.1 + (x >= x1 - 3 ? 0.4 : 0)); if (j < 3 && !inC) c = at(R, b - 2.6); }
    if (!inCor && o.holes && j < 6 && px >= cw + 1 && px < pitch - 1 && Math.abs(px - (cw + pitch) / 2) < 6) c = Dp[0]; T.px(x, y + j, c); } }
// a murder-hole machicolated head: string course, corbels, then parapet band, then merlons. Returns the top y of the merlons.
export function machHead(T, x0, x1, ybase, o = {}) { const R = o.R ?? St, b = o.base ?? 3.2;
  corbels(T, x0, x1, ybase, { R, base: b, holes: true, off: o.off }); string(T, x0 - 3, x1 + 3, ybase - 3, 4, { R, base: b + 0.6 });
  ash(T, x0 - 2, ybase - 3 - 12, x1 + 2, ybase - 3, { R, base: b + 0.2, ch: 6, bw: 28, seed: 5 }); string(T, x0 - 3, x1 + 3, ybase - 3 - 15, 3, { R, base: b + 0.8 });
  merlons(T, x0 - 2, x1 + 2, ybase - 3 - 15, { R, base: b + 0.2, off: o.moff ?? 2 }); return ybase - 3 - 15 - 15; }

// ---- openings -----------------------------------------------------------------------------------------------------------------------------
// an arrow slit, splayed to the inner face: a 6 wide dark cut inside a 12-14 wide niche with dressed jambs; o.lit puts a warm sliver in it
export function slit(T, cx, yb, h = 32, o = {}) { const R = o.R ?? St, b = o.base ?? 3, sw = o.sw ?? 6, nw = o.nw ?? 12, top = yb - h;
  for (let y = top - 2; y <= yb + 1; y++) { const q = (y - top) / h, w = nw - Math.round((1 - Math.min(1, q * 1.4)) * (nw - sw - 2) * 0.5), x0 = Math.round(cx - w / 2), x1 = x0 + w;
    for (let x = x0 - 2; x < x1 + 2; x++) { const inN = x >= x0 && x < x1, edge = !inN; let c;
      if (edge) c = at(R, b + (x >= x1 ? 0.9 : -0.9) + (y <= top ? 0.8 : 0)); else if (y < top) c = at(R, b + 0.4); else if (x < x0 + 2) c = Dp[1]; else if (x >= x1 - 1) c = Dp[3]; else c = Dp[2];
      if (inN && y >= top && Math.abs(x + 0.5 - cx) < sw / 2 && y < yb - 1) c = o.lit ? at(Gd, 3.4 - (y - top > 14 ? 0.8 : 0)) : Dp[0]; if (inN && y >= top && y <= top + 1 && !o.lit) c = Dp[1];
      if (y >= yb - 1 && x >= x0 - 2 && x < x1 + 2) c = at(R, b + 1.2 - (y - yb + 1) * 2.2 + (x >= x1 ? .5 : 0)); T.px(x, y, c); } }
  if (o.sillGlow) for (let i = -3; i < 4; i++) T.px(cx + i, yb + 2, at(Fl, 1.6)); }
// a cross-slit (an arbalest loop): a tall cut crossed at two thirds by a 22 wide arm
export function crossSlit(T, cx, yb, h = 34, o = {}) { slit(T, cx, yb, h, o); const y = yb - Math.round(h * 0.62); for (let x = cx - 11; x <= cx + 11; x++) for (let j = 0; j < 4; j++) T.px(x, y + j, j === 0 ? Dp[2] : Dp[0]); for (let x = cx - 13; x <= cx + 13; x += 26) for (let j = -1; j < 5; j++) T.px(x, y + j, at(St, 3.4 + (x > cx ? 0.7 : -0.5))); }
// a window with a dressed surround and bars, w x h, sill projecting; lit panes are warm; o.shutter pairs of timber leaves
export function win(T, x0, y0, w = 22, h = 32, o = {}) { const R = o.R ?? St, b = o.base ?? 3.2, sd = 3;
  for (let y = y0 - 4; y < y0 + h + 4; y++) for (let x = x0 - 4; x < x0 + w + 4; x++) { const inW = x >= x0 && x < x0 + w && y >= y0 && y < y0 + h; let c;
    if (!inW) { const sill = y >= y0 + h; c = sill ? at(R, y === y0 + h ? b + 1.5 : y === y0 + h + 3 ? b - 2 : b - 0.3) : at(R, (x >= x0 + w ? b + 0.9 : x < x0 ? b - 0.9 : b + (y < y0 ? 0.5 : 0))); T.px(x, y, c); continue; }
    const lx = x - x0, ly = y - y0, bar = lx % 6 === 3 || lx % 6 === 4 && w < 14;
    if (o.lit) { c = at(Gd, 3.2 - ly / h * 1.6 - (lx > w * 0.6 ? 0 : 0.5)); if (ly === 0) c = at(Gd, 1.5); } else c = Dp[lx < 3 ? 0 : 1 + (ly < h / 3 ? 1 : 0)];
    if (o.bars !== false && (lx % 7 === 3 || lx % 7 === 4 && false)) c = at(Ir, 1.6 + (lx % 7 === 4 ? 2 : 0));
    if (o.bars !== false && ly % 14 === 7) c = at(Ir, 2.3); if (o.glaze && (lx === (w >> 1) || ly === (h >> 1))) c = at(Ir, 1.5); T.px(x, y, c); }
  if (o.lit) T.flames.push && 0; }
// a doorway frame (no leaf): opening 42 x 72 (cx at the middle of the foot, yb the floor), jambs 7, lintel 11 (flat, round, or segmental head), a stoop
export function doorway(T, cx, yb, o = {}) { const R = o.R ?? St, b = o.base ?? 3.3, w = o.w ?? 42, h = o.h ?? 72, j = o.jamb ?? 7, hd = o.head ?? 'flat', x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h;
  const inside = (x, y) => { if (x < x0 || x >= x1 || y < top || y >= yb) return false; if (hd === 'round') { const rr = w / 2, cy = top + rr; if (y < cy) { const dx = x + 0.5 - cx, dy = cy - (y + 0.5); return dx * dx + dy * dy <= rr * rr; } } if (hd === 'seg' && y < top + 6) { const dx = (x + 0.5 - cx) / (w / 2); return y >= top + 6 - Math.round(6 * Math.sqrt(Math.max(0, 1 - dx * dx))); } return true; };
  const ext = o.hood ?? 0, ringT = hd === 'flat' ? 11 : 9;
  for (let y = top - ringT; y < yb; y++) for (let x = x0 - j; x < x1 + j; x++) { if (inside(x, y)) {
      const q = (yb - y) / h, c = o.lit ? at(Fl, 1.4 + q * 1.2) : at(Dp, (x < x0 + 3 ? 0 : 1) - (o.light ? -1.5 : 0) + (y < top + 8 ? 0 : 0.0) + (x >= x1 - 2 ? 0.8 : 0)); T.px(x, y, o.far ? at(Dp, 1 + (y - top) / h * 1.4) : c); continue; }
    const inFrame = (hd === 'flat' ? (y >= top - ringT) : true), d = ashColor(x, y, { R, base: b, ch: 9, bw: hd === 'flat' ? 18 : 15, yb, seed: 11, x0: x0 - j, x1: x1 + j }); if (inFrame) T.px(x, y, d); }
  if (hd !== 'flat') { // voussoir ring lines
    const rr = w / 2, cy = top + (hd === 'round' ? rr : 6); for (let a = 0; a <= 12; a++) { const th = Math.PI * a / 12, dx = Math.cos(th), dy = Math.sin(th); for (let r = rr; r < rr + j + 3; r++) T.px(Math.round(cx + dx * r), Math.round(cy - dy * r * (hd === 'round' ? 1 : 0.28)), at(R, b - 1.9)); } }
  string(T, x0 - j - 3, x1 + j + 3, top - ringT - (ext ? 0 : 0) - 3, 4, { R, base: b + 0.4 });
  if (o.stoop !== false) for (let k = 0; k < 2; k++) { for (let x = x0 - j - 6 + k * 3; x < x1 + j + 6 - k * 3; x++) if (x < x0 || x >= x1) for (let y = yb - 4 * (k + 1); y < yb - 4 * k; y++) T.px(x, y, at(R, b + 0.2 - (y === yb - 4 * (k + 1) ? -1.1 : 0) - (y === yb - 4 * k - 1 ? 1.6 : 0) + (x >= x1 + j + 4 - k * 3 ? 0.5 : 0))); } }
// a pointed or round vaulted passage arch, opening hw wide each side, straight to the spring then curved; the shadowed vault inside; ring of voussoirs
export function passage(T, cx, yb, w, h, o = {}) { const R = o.R ?? St, b = o.base ?? 3, hw = w / 2, spring = h - hw, ring = o.ring ?? 10;
  const edge = (y) => { if (y >= yb - spring) return hw; const dy = yb - spring - y; return dy >= hw ? -1 : Math.sqrt(hw * hw - dy * dy); };
  for (let y = yb - h - ring; y < yb; y++) for (let x = Math.floor(cx - hw - ring); x < Math.ceil(cx + hw + ring); x++) { const ex = edge(y), dx = Math.abs(x + 0.5 - cx);
    if (ex >= 0 && dx < ex) { const dep = o.depth ?? 1; let c = at(Dp, 0.6 + (yb - y) / h * 1.6 * dep * 0.5 + (dx > ex - 3 ? -0.5 : 0)); if (o.far && y > yb - o.far.h && dx < o.far.w / 2 && (y > yb - o.far.h + o.far.w / 2 || Math.hypot(dx, y - (yb - o.far.h + o.far.w / 2)) < o.far.w / 2)) c = at(Sk, 3 + (yb - y) / o.far.h * 1.2); T.px(x, y, c); continue; }
    // voussoirs: distance from the opening decides the ring
    const dist = ex >= 0 ? dx - ex : (() => { const ddx = dx, ddy = yb - spring - y; return Math.hypot(ddx, ddy) - hw; })(); if (dist > ring || (ex < 0 && Math.hypot(dx, yb - spring - y) - hw > ring)) continue;
    const ang = Math.atan2(Math.max(0, yb - spring - y), x + 0.5 - cx), seg = Math.floor(ang * 8.5 / Math.PI), seam = Math.abs(ang * 8.5 / Math.PI - Math.round(ang * 8.5 / Math.PI)) < 0.07 && dist > 1.2;
    T.px(x, y, at(R, b + (seam ? -2 : 0) + (dist < 1.2 ? -1.2 : 0) + ((hash(seg, 2, 4) - 0.5) * 0.8) + (x > cx + hw * 0.5 ? 0.5 : 0))); } }

// ---- iron: portcullis grid, chain, wheel, ratchet ------------------------------------------------------------------------------------------
// a raised or lowered grid w x h (frontal, flat): upright bars 6 thick about 15 apart, cross-bars every 20, rivets at the crossings, spike teeth 12 long
export function portcullis(T, x0, y0, w, h, o = {}) { const n = o.bars ?? Math.round((w - 6) / 14.6) + 1, pitch = (w - 6) / (n - 1), th = o.th ?? 6, tooth = o.tooth ?? 12, top = y0, bot = y0 + h - tooth;
  const barX = []; for (let i = 0; i < n; i++) barX.push(Math.round(x0 + i * pitch));
  for (const bx of barX) for (let y = top; y < bot + tooth; y++) { const tp = y >= bot ? (y - bot) / tooth : -1; const half = tp < 0 ? th : Math.max(0, Math.round(th * (1 - tp))); if (half <= 0) continue; const off = (th - half) >> 1;
    for (let i = 0; i < half; i++) { const lx = i + off; T.px(bx + lx, y, at(Ir, 1.7 + (lx >= th - 2 ? 1.5 : lx === 0 ? -0.5 : 0.4) + (tp > 0 && i >= half - 1 ? 0.4 : 0) - (o.dark ? 0.8 : 0))); } }
  for (let y = top + 6; y < bot - 3; y += 20) for (let x = x0; x < x0 + w; x++) for (let j = 0; j < 4; j++) { const onBar = barX.some((bx) => x >= bx && x < bx + th); if (!onBar || j === 0 || j === 3) T.px(x, y + j, at(Ir, j === 0 ? 3.1 : j === 3 ? 0.8 : 2.0 - (o.dark ? 0.6 : 0))); }
  for (let x = x0; x < x0 + w; x++) for (let j = 0; j < 5; j++) T.px(x, top + j, at(Ir, j === 0 ? 3.3 : j === 4 ? 0.8 : 2.1));
  for (let y = top + 6; y < bot - 3; y += 20) for (const bx of barX) { T.px(bx + 2, y + 1, at(Ir, 3.8)); T.px(bx + 3, y + 1, at(Ir, 3.8)); T.px(bx + 2, y + 2, at(Ir, 1)); T.px(bx + 3, y + 2, at(Ir, 1)); }
  if (o.rust) for (const bx of barX) if (hash(bx, 3, 8) > 0.4) rust(T, bx + 1, top + 8 + Math.floor(hash(bx, 4, 8) * 20), 14 + Math.floor(hash(bx, 5, 8) * 16), 3); }
// a hanging chain: links 8 tall alternating face-on (6 wide, holed) and edge-on (2 wide); lit right edge
export function chain(T, x, y0, y1, o = {}) { const s = o.s ?? 1, lh = Math.round(6 * s + 1);
  for (let y = y0, k = 0; y < y1; y += lh - 1, k++) { const face = k % 2 === 0, w = Math.round((face ? 6 : 3) * s), x0 = Math.round(x - w / 2);
    for (let j = 0; j < lh + 1 && y + j < y1; j++) for (let i = 0; i < w; i++) { const edge = j === 0 || j === lh || i === 0 || i === w - 1, hole = face && !edge && s >= 1 && i > 1 && i < w - 2 && j > 1 && j < lh - 1; if (hole) continue;
      if (face && (j === 0 || j === lh) && (i === 0 || i === w - 1)) continue; T.px(x0 + i, y + j, at(Ir, 1.6 + (i >= w - 2 ? 1.6 : i === 0 ? -0.4 : 0.6) + (j === 0 ? 0.7 : 0) + (o.rust ? 0 : 0))); } } }
// a spoked wheel, side-on: tyre ring, n spokes drawn as thick lines, a hub; o.R the ramp of timber/iron
export function wheel(T, cx, cy, r, o = {}) { const n = o.spokes ?? 8, tyre = o.tyre ?? 4, hub = o.hub ?? Math.max(4, Math.round(r * 0.18)), rot = o.rot ?? 0.2, R = o.R ?? Wd, b = o.base ?? 2.6;
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= r && d > r - tyre) { const ang = Math.atan2(y + 0.5, x + 0.5), l = Math.cos(ang - 0.8); T.px(cx + x, cy + y, o.iron ? at(Ir, 2 + l * 1.4) : at(R, b + l * 0.9 + (d > r - 1 ? -0.5 : 0))); } }
  if (o.band) for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= r && d > r - 2) { const ang = Math.atan2(y + 0.5, x + 0.5); T.px(cx + x, cy + y, at(Ir, 2 + Math.cos(ang - 0.8) * 1.4)); } }
  for (let k = 0; k < n; k++) { const a = rot + (k * 2 * Math.PI) / n, ex = Math.cos(a), ey = Math.sin(a), sw = o.sw ?? 1.5; for (let t = hub - 1; t < r - tyre + 1; t += 0.5) for (let q = -sw; q <= sw; q += 0.5) { T.px(Math.round(cx + ex * t - ey * q), Math.round(cy + ey * t + ex * q), o.iron ? at(Ir, 2 + (q > 0 ? 0.8 : -0.4)) : at(R, b + (q > 0.3 ? 0.9 : q < -0.5 ? -0.8 : 0))); } }
  for (let y = -hub; y <= hub; y++) for (let x = -hub; x <= hub; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= hub) T.px(cx + x, cy + y, d > hub - 1.2 ? Ir[1] : d < 1.8 ? Ir[0] : at(Ir, 2.6 + (x + y < 0 ? 1 : -0.5))); } }
// a ratchet wheel: a ring of n sawteeth (each a 3-step wedge) round a hub; the pawl at the top hooks one tooth
export function ratchet(T, cx, cy, r, n = 14) { for (let y = -r - 3; y <= r + 3; y++) for (let x = -r - 3; x <= r + 3; x++) { const d = Math.hypot(x + 0.5, y + 0.5), ang = Math.atan2(y + 0.5, x + 0.5), ph = ((ang / (2 * Math.PI)) * n + 1000) % 1; const tooth = 3.5 * (1 - ph); if (d <= r + tooth && d > r - 5) T.px(cx + x, cy + y, at(Ir, 2.2 + Math.cos(ang - 0.8) * 1.2 + (d > r + tooth - 1.2 ? 0.7 : 0))); else if (d <= r - 5 && d > r - 8) T.px(cx + x, cy + y, at(Ir, 1.4)); }
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (Math.hypot(x, y) <= 3.2) T.px(cx + x, cy + y, at(Ir, 3 - (x + y > 0 ? 1.2 : 0))); }
// a pawl: an iron dog on a pivot pin, hooking down onto a ratchet's teeth (the hook at hx, hy)
export function pawl(T, px, py, hx, hy) { T.line(px, py, hx, hy, at(Ir, 3)); T.line(px + 1, py + 1, hx + 1, hy + 1, at(Ir, 1.6)); T.line(px, py + 1, hx, hy + 1, at(Ir, 2.4)); for (const [i, j] of [[-1, -1], [0, -1], [-1, 0], [0, 0], [1, 0], [1, 1], [0, 1], [-1, 1]]) T.px(px + i, py + j, at(Ir, 2 + (i > 0 ? 1.2 : 0))); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) T.px(hx - 1 + i, hy + j, at(Ir, 3.2 - j * 0.6)); }
// a pulley sheave on a bracket: wheel with a groove, chain passing; strap above
export function pulley(T, cx, cy, r) { wheel(T, cx, cy, r, { spokes: 5, tyre: 3, iron: true, hub: 3, sw: 1, rot: 0.4 }); for (let y = cy - r - 8; y < cy - r + 2; y++) for (let x = cx - 1; x <= cx + 1; x++) T.px(x, y, at(Ir, 1.6 + (x > cx ? 1.2 : 0))); }
// an iron band or strap with a lit top edge
export function band(T, x0, y0, x1, y1, o = {}) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(Ir, (y === y0 ? 3.3 : y === y1 - 1 ? 0.9 : 2.0) + (x >= x1 - 1 ? 0.5 : 0) + (o.d ?? 0))); if (o.rivets) for (let x = x0 + 3; x < x1 - 2; x += o.rivets) { T.px(x, y0 + 1, at(Ir, 3.8)); T.px(x + 1, y0 + 1, at(Ir, 3.8)); T.px(x, y0 + 2, at(Ir, 1.2)); T.px(x + 1, y0 + 2, at(Ir, 1.2)); } }
// an iron bracket: an L of strap with a diagonal brace; hangs from the wall, arm extends right (dir 1) or left (-1)
export function bracket(T, x, y, len, drop, dir = 1) { for (let i = 0; i < len; i++) for (let j = 0; j < 3; j++) T.px(x + i * dir, y + j, at(Ir, j === 0 ? 3.2 : j === 2 ? 1.0 : 2.0)); for (let k = 0; k < drop; k++) for (let j = 0; j < 2; j++) T.px(x + dir * Math.round(k * len / (drop * 1.2)) + j * dir * 0, y + 2 + k, at(Ir, 2 - j * 0.5)); }
// a lantern: iron cap and base round a lit pane; the flame goes to T.flames
export function lantern(T, cx, cy, o = {}) { for (let j = -8; j <= 8; j++) for (let i = -4; i <= 4; i++) { const cap = j < -5 || j > 5; if (cap && Math.abs(i) > 4 - (j < -6 ? 2 : 0) + (j > 7 ? -1 : 0)) continue; T.px(cx + i, cy + j, cap ? at(Ir, 2.2 + (i > 1 ? 1.2 : 0) - (j > 7 ? 0.8 : 0)) : Math.abs(i) === 4 ? at(Ir, i > 0 ? 3 : 1.2) : at(Gd, 3.7 - Math.abs(j) * 0.18 - (i < -1 ? 0.7 : 0))); }
  for (let i = -1; i <= 1; i++) T.px(cx + i, cy - 10 + (i === 0 ? 0 : 1), at(Ir, 2.6)); T.px(cx, cy - 11, at(Ir, 3)); if (T.flames) T.flames.push([cx, cy + 1]); }

// ---- timber (pale guard-post oak) ------------------------------------------------------------------------------------------------------------
// vertical planks pw wide with dark joints and grain strokes; o.R/o.base; nail heads in pairs at the rails
export function planks(T, x0, y0, x1, y1, o = {}) { const pw = o.pw ?? 8, R = o.R ?? Wd, b = o.base ?? 3.1, sd = o.seed ?? 5, hz = o.horiz;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const a = hz ? y : x, a0 = hz ? y0 : x0, k = Math.floor((a - a0) / pw), l = (a - a0) % pw, hv = hash(k, 1, sd), along = hz ? x : y; let t = b + (hv < 0.28 ? -0.55 : hv > 0.75 ? 0.5 : 0);
    if (l === 0) t = b - 2.0; else if (l === 1) t += 0.75; else if (l === pw - 1) t -= 0.55; else if (hash(Math.floor((hz ? y : x) / 2), Math.floor((along + k * 11) / 7), sd + 3) < 0.15) t -= 0.7;
    if (!hz && x >= x1 - 2) t += 0.6; if (o.top !== false && y === y0) t += 0.9; if (hz && x >= x1 - 2) t += 0.6; if (y >= y1 - 2 && !hz) t -= 0.5; T.px(x, y, at(R, t)); }
  if (o.nails) for (const ny of o.nails) for (let k = 0; k * pw + x0 < x1; k++) { const nx = x0 + k * pw + (pw >> 1); T.px(nx, ny, at(Ir, 3.4)); T.px(nx + 1, ny, at(Ir, 1.4)); } }
// a squared post w wide: lit right, dark left; a beam th tall: lit top row, dark underside
export function post(T, x0, y0, y1, w = 6, o = {}) { const R = o.R ?? Wd, b = o.base ?? 2.9; for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x0 + i, y, at(R, b + (i === 0 ? -1.2 : i >= w - 1 ? 1.1 : i > w * 0.5 ? 0.4 : -0.1) + (hash(Math.floor(y / 9), i >> 1, 6) < 0.18 ? -0.5 : 0))); }
export function beam(T, x0, y0, x1, th = 6, o = {}) { const R = o.R ?? Wd, b = o.base ?? 3; for (let y = 0; y < th; y++) for (let x = x0; x < x1; x++) T.px(x, y0 + y, at(R, b + (y === 0 ? 1.4 : y === th - 1 ? -1.8 : y > th * 0.6 ? -0.7 : 0.2) + (x >= x1 - 2 ? 0.5 : 0) + (hash(Math.floor(x / 11), y >> 1, 4) < 0.15 ? -0.5 : 0))); }
// ---- roofs: slate in 5 px courses of 8 px tiles, lit on the right-hand faces -----------------------------------------------------------------
export function slateColor(x, y, o) { const R = o.R ?? Dp, b = o.base ?? 2.7, ch = o.ch ?? 5, tw = o.tw ?? 9, d = o.yb - 1 - y, row = Math.floor(d / ch), ry = d - row * ch, s = x + (row & 1 ? tw >> 1 : 0) + Math.floor(hash(row, 2, 3) * 3), lx = ((s % tw) + tw) % tw, k = Math.floor(s / tw), hv = hash(k, row, 5);
  let t = b + (hv < 0.2 ? -0.5 : hv > 0.8 ? 0.45 : 0) + (o.lit ?? 0); if (ry === 0) t -= 1.5; else if (ry === ch - 1) t += 0.7; else if (lx === 0) t -= 0.9; return at(R, t); }
// a hip roof seen square (eave front): trapezoid inset by `inset` each side over `rise`; ridge cap lit
export function hipRoof(T, x0, x1, yEave, rise, inset, o = {}) { const oo = { yb: yEave, ...o };
  T.poly([[x0 - 4, yEave], [x0 - 4 + inset, yEave - rise], [x1 + 4 - inset, yEave - rise], [x1 + 4, yEave]], (x, y) => { let c = slateColor(x, y, oo); const t = (yEave - y) / rise; const lx = x0 - 4 + inset * t; if (x < lx + 2) c = lit(c, -1); if (x > x1 + 4 - inset * t - 3) c = lit(c, 1); return c; });
  for (let x = x0 - 4 + inset; x < x1 + 4 - inset; x++) { T.px(x, yEave - rise - 1, at(o.R ?? Dp, (o.base ?? 2.7) + 2.2)); T.px(x, yEave - rise, at(o.R ?? Dp, (o.base ?? 2.7) + 1.2)); }
  for (let x = x0 - 4; x < x1 + 4; x++) { T.px(x, yEave, at(Dp, 0.8)); T.px(x, yEave + 1, at(Dp, 0.4)); } }
// a gable end seen square: wall triangle (filled by fn) under thin barge boards, `rise` high on a base 2*hw
export function gable(T, cx, yEave, hw, rise, fill, o = {}) { T.poly([[cx - hw, yEave], [cx, yEave - rise], [cx + hw, yEave]], fill);
  for (let k = 0; k <= rise; k++) { const t = k / rise, xl = Math.round(cx - hw + hw * t), xr = Math.round(cx + hw - hw * t), y = yEave - k; for (let i = -1; i < 3; i++) { T.px(xl + i - 1, y - 1 + (i > 1 ? 1 : 0), at(o.R ?? Dp, (o.base ?? 2.6) - 0.6)); T.px(xr - i + 1, y - 1 + (i > 1 ? 1 : 0), at(o.R ?? Dp, (o.base ?? 2.6) + 1.2 - (i > 1 ? 1.4 : 0))); } }
  for (let k = 0; k <= rise; k++) { const t = k / rise; for (let i = 0; i < 4; i++) { T.px(Math.round(cx + hw * (1 - t)) + 2 - i, yEave - k - 1 - (i > 1 ? 0 : 0), at(Dp, 3.2 - i * 0.6)); } } }
// a chimney stack w wide: stone with a corbelled cap and a pot; soot above
export function chimney(T, x, yTop, yBase, w = 14, o = {}) { for (let y = yTop; y < yBase; y++) for (let i = 0; i < w; i++) T.px(x + i, y, ashColor(x + i, y, { base: o.base ?? 2.6, ch: 8, bw: 14, yb: yBase, seed: 13, x0: x, x1: x + w })); for (let k = 0; k < 3; k++) for (let i = -k; i < w + k; i++) T.px(x + i, yTop - 3 + k, at(St, 3.4 + (k === 0 ? 1 : k === 2 ? -1.3 : 0) + (i >= w ? 0.5 : 0)));
  for (let k = 0; k < 6; k++) for (let i = 0; i < 6; i++) T.px(x + (w >> 1) - 3 + i, yTop - 9 + k, at(Ea, 2.4 + (i > 3 ? 0.9 : i < 1 ? -0.8 : 0) - (k < 1 ? -0.8 : 0))); for (let i = 0; i < 6; i++) T.px(x + (w >> 1) - 3 + i, yTop - 9, Dp[0]); }
// ---- ground and small things ------------------------------------------------------------------------------------------------------------
// trodden cinders: a band h tall under x0..x1, uneven top, clumps of 3..5 px
export function cinders(T, x0, x1, yb, h = 5, o = {}) { const sd = o.seed ?? 4; for (let x = x0; x < x1; x++) { const e = Math.min(x - x0, x1 - x) / 8, top = yb - h + Math.round((1 - Math.min(1, e)) * 3) + Math.round((vnoise(x / 9, 0, sd) - 0.5) * 2.4); for (let y = top; y < yb; y++) { if (T.get(x, y) >>> 24 && !o.over) continue; const q = vnoise(x / 4, y / 3, sd + 2); T.px(x, y, y === top ? at(Ea, 3.3) : q > 0.7 ? at(Ea, 3) : q < 0.3 ? at(Ea, 1.2) : at(Ea, 2)); } } }
// barrel 34 tall, bound with two hoops; a stave texture
export function barrel(T, cx, yb, h = 34, o = {}) { const w = Math.round(h * 0.7), x0 = cx - (w >> 1); for (let j = 0; j < h; j++) { const q = (j - h / 2) / (h / 2), hw = Math.round(w / 2 * (1 - 0.1 * q * q)); for (let i = -hw; i < hw; i++) { const lx = i + hw, hoop = j === 5 || j === h - 6 || j === 6 || j === h - 7; let t = 2.5 + (lx >= hw * 2 - 3 ? 1 : lx < 2 ? -1.1 : 0) + ((Math.floor((i + w) / 5)) % 2 ? 0.25 : -0.15); if (j === 0) t += 1; if (j === h - 1) t -= 1.4;
    T.px(cx + i, yb - h + j, hoop ? at(Ir, j === 5 || j === h - 7 ? 3 : 1.2) : at(o.R ?? Wd, t)); } } }
// a pennant pole: iron-shod timber, finial ball; the streamer flies to dir, 3 steps of waving cloth with a swallow tail (cloth is carpet ramp)
export function pole(T, x, y0, y1, w = 3, o = {}) { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(o.R ?? Wd, (o.base ?? 2.6) + (i === 0 ? -1 : i === w - 1 ? 1.1 : 0.2))); }
export function streamer(T, x, y, len, hgt, dir = -1, o = {}) { const R = o.R ?? Cp, b = o.base ?? 2.4, tail = Math.round(hgt * 0.45);
  for (let i = 0; i < len; i++) { const t = i / len, wv = Math.round(Math.sin(t * 5.5 + (o.ph ?? 0)) * 2.2 * t), hh = Math.round(hgt * (1 - 0.3 * t)), cut = i > len - tail ? Math.round((i - (len - tail)) * 0.9) : 0;
    for (let j = cut; j < hh - cut; j++) { T.px(x + dir * (i + 1), y + wv + j, at(R, b + (j === cut ? 0.9 : j === hh - cut - 1 ? -0.9 : 0) + (Math.floor((i + 4) / 7) % 2 ? 0.35 : -0.15) - t * 0.5)); } } }
export function ball(T, cx, cy, r, R = Ir, b = 3) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (Math.hypot(x + 0.5, y + 0.5) <= r + 0.3) T.px(cx + x, cy + y, at(R, b + (x - y > r * 0.6 ? 1 : x - y < -r * 0.6 ? -1.2 : 0))); }
