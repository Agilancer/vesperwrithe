// The Chapel's scenery kit: the Cloister's painters plus the chapel's own: oak pews, stone saints with real faces, glass, lilies, brass.
export * from '../cloister/_scenery_kit.mjs';
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, GL, GR, GG, done, up, dn, bx, cy, cH, ba, mk, block, chainV, chainS, cord, rod, cloth, stamp, planks, postV, beamH, oak } from '../cloister/_scenery_kit.mjs';
export const ST = E.stone, HL = E.hall, GLS = E.glass, GLR = E.glassR, GLG = E.glassG, WX = E.wax, FLM = E.flame, LF = E.leaf, GS = E.grass;

// a stone head in profile, 11 x 12, facing right (flip to face left): hair/cap, brow, eye, nose, lips, chin. b is the tone, R the ramp.
const HEAD = [
  '...hhhhh...',
  '..hhhhhhh..',
  '.hhhhhhhhhl',
  '.hhhhhmmmml',
  '.hhhhmmmmmm',
  '.hhhhkkmmmm',
  '.hhhmmkmmmmL',
  '..hhmmmmmmmL',
  '...hmmmmmmm.',
  '...hmmmmkmm.',
  '....mmmmmmm.',
  '....mmmmmm..'];
export function head(img, x, y, R, b, o = {}) {
  const flip = o.flip, hair = o.hair ?? -1, W0 = 11;
  HEAD.forEach((row, j) => { for (let i = 0; i < W0; i++) { const ch = row[i]; if (ch === '.' || ch === undefined) continue;
    const t = { h: hair, m: 0, l: 1, L: 1, k: -2 }[ch] + (i > 7 && ch === 'm' ? 1 : 0) + (i < 3 ? -1 : 0);
    const X = flip ? x + W0 - 1 - i : x + i; img.px(X, y + j, idx(R, b + t + (o.hairR && ch === 'h' ? o.hairR : 0))); } });
  if (o.cap) { for (let i = 1; i < 10; i++) img.px(flip ? x + 10 - i : x + i, y + 2 + (i < 2 || i > 8 ? 1 : 0), idx(R, b + (i > 6 ? 1 : -1))); }
}
// a hand with fingers, seen side-on: palm 4 x 3 and four finger lines; (x, y) its top-left; pointing right unless flip
export function hand(img, x, y, R, b, flip = false) { const rows = ['mmmm.', 'mmmmm', 'lmmmmm', '.mmmm.'].slice(0, 3); rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.') continue; img.px(flip ? x + 5 - i : x + i, y + j, idx(R, b + (ch === 'l' ? 1 : 0) - (j === 2 ? 1 : 0))); } });
  img.px(flip ? x - 1 : x + 5, y + 1, idx(R, b - 1)); }
// a lily: a bending stem, three petals curling back (pale), a gold stamen; (x, yb) the foot of the stem, h its length, lean dx
export function lily(img, x, yb, h, dx = 0, R = M, b = 7) {
  for (let j = 0; j < h; j++) { const X = Math.round(x + dx * (j / h) ** 2); img.px(X, yb - j, idx(GS, 3 + (j % 5 === 0 ? 0 : 0))); if (j % 9 === 4 && j < h - 4) { img.px(X + 1, yb - j, GS[4]); img.px(X + 2, yb - j - 1, GS[3]); } }
  const tx = Math.round(x + dx), ty = yb - h;
  stamp(img, ['x.X.x', 'xXXXx', '.XXX.', '..X..'], { x: idx(R, b - 1), X: idx(R, b) }, tx - 2, ty - 3); img.px(tx, ty - 2, G[3]); img.px(tx - 1, ty - 4, idx(R, b - 2)); img.px(tx + 2, ty - 4, idx(R, b - 2)); }
// leaded stained glass: a pane x, y, w, h of coloured quarries with iron cames; pattern picks the colours; round-headed if arch
export function glass(img, x, y, w, h, o = {}) {
  const pal = o.pal || [GLS, GLR, GLG], seed = o.seed ?? 1, qs = o.q ?? 4, arch = o.arch;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let cut = false; if (arch) { const r = w / 2, dy = o.point ? 1 : j - r; if (dy < 0) { const dx = Math.abs(i + 0.5 - w / 2); cut = dx * dx + dy * dy > r * r; if (o.point) cut = false; } if (o.point) { const ap = o.ap ?? w * 1.2; if (j < ap) cut = Math.abs(i + 0.5 - w / 2) > (w / 2) * (1 - ((ap - j - 0.5) / ap) ** 1.7); } }
    if (cut) continue;
    const qi = Math.floor(i / qs), qj = Math.floor((j + (qi & 1) * 2) / qs), k = hash(qi, qj, seed), R = o.field ? (k > 0.82 ? pal[1] : k > 0.7 ? pal[2] : pal[0]) : pal[Math.floor(k * pal.length)];
    const lit = (i + (h - j) * 0.6) / (w + h) > 0.55, edge = i % qs === 0 || (j + (qi & 1) * 2) % qs === 0;
    img.px(x + i, y + j, edge ? I[2] : idx(R, 3 + (lit ? 1 : 0) + (hash(i >> 1, j >> 1, seed + 3) > 0.8 ? -1 : 0))); }
  // frame
  if (o.frame === false) return;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!img.a(x + i, y + j)) continue; const near = (a, b) => !img.a(x + a, y + b) || (arch && false); if (near(i - 1, j) || near(i + 1, j) || near(i, j - 1) || near(i, j + 1)) img.px(x + i, y + j, ST[2]); }
}
// a figure in a lancet: a saint's robe shape in the pane's middle (gold halo, white face, blue or red robe)
export function glassSaint(img, x, y, w, h, robe = GLR, seed = 1) {
  const cx = x + (w >> 1); for (let j = Math.round(h * 0.3); j < h - 3; j++) { const hw = 2 + (j - h * 0.3) * 0.18; for (let i = -Math.round(hw); i <= Math.round(hw); i++) if (img.a(cx + i, y + j)) img.px(cx + i, y + j, idx(robe, (i > 0 ? 4 : 3) - (j % 6 === 0 ? 1 : 0))); }
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5 && img.a(cx + i, y + 4 + j)) img.px(cx + i, y + 4 + j, i * i + j * j <= 2 ? M[7] : GLG[4]);
  for (let i = -3; i <= 3; i++) if (img.a(cx + i, y + 1)) img.px(cx + i, y + 1, GLG[3]); }
// a brass cup (a candle holder's drip pan and socket): width w at (x, y), 3 tall, lit; returns the socket centre
export function cup(img, cx, y, w = 5, R = BZ, b = 4) { for (let i = 0; i < w; i++) { const t = b + (i > w * 0.6 ? 1 : i < w * 0.25 ? -1 : 0); img.px(cx - (w >> 1) + i, y, idx(R, t + 1)); img.px(cx - (w >> 1) + i, y + 1, idx(R, t - 1)); }
  img.px(cx - (w >> 1) + 1, y + 2, idx(R, b - 2)); img.px(cx + (w >> 1) - 1, y + 2, idx(R, b - 2)); }
// a candle of height h standing in a cup at (cx, yb), drips on its side; returns the flame spot
export function taper(img, cx, yb, h = 12, w = 3) { cup(img, cx, yb - 2, w + 4); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(cx - (w >> 1) + i, yb - 3 - j, WX[i === w - 1 ? 2 : i === 0 ? 0 : 1] === undefined ? WX[1] : WX[i === w - 1 ? 2 : i === 0 ? 0 : 1]);
  for (let i = 0; i < w; i++) img.px(cx - (w >> 1) + i, yb - 3 - h, WX[0]); img.px(cx, yb - 4 - h, I[1]); img.px(cx - (w >> 1) + 1, yb - 3 - (h >> 1), WX[2]); return [cx, yb - 5 - h]; }
// an oak pew-end / panel with linenfold: x, y, w, h
export function linen(img, x, y, w, h, b = 3, R = Wd) { block(img, x, y, w, h, R, b); const pw = Math.max(5, Math.floor((w - 2) / 1)); for (let j = 2; j < h - 2; j++) for (let i = 2; i < w - 2; i++) { const u = (i - 2) / (w - 4); let t = b; const e = Math.min(j - 2, h - 3 - j, 3); t += (u < 0.5 ? -1 : 1) * (e < 3 ? 0 : 0) ; if (e === 0 || i === 2 || i === w - 3) t = b - 1; else t = b + (u > 0.5 ? 1 : 0) - (j % 3 === 0 ? 0 : 0); img.px(x + i, y + j, idx(R, t)); } }
// moulded stone block: pale limestone
export function sb(img, x, y, w, h, b = 5, R = M) { block(img, x, y, w, h, R, b); }
// a robe drape: bands of folds down a poly; used by the saints
export function robeFolds(img, x0, x1, y0, y1, R, b, per = 4, ph = 0) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!img.a(x, y)) continue; const f = (x + ph + Math.floor((y - y0) / 9)) % per; img.px(x, y, idx(R, b + (f === 0 ? -1 : f === per - 1 ? 1 : 0) + (x > (x0 + x1) / 2 + 2 ? 1 : 0))); } }
// a raven side-on, perched, facing right: 13 x 12
const RAVEN = ['.......bbb......', '......bbBbb.....', '.....bbbBkbb....', '.....bbbbbbbB===', '....bbbbbbbbb==.', '...bbbbbBBbbb...', '..bbbbbbbBbbb...', '.bbbbbbbbbbb....', 'bbbbbbbbbbb.....', 'bbbb..bbbb......', 'bb....ss.ss.....'];
export function raven(img, x, y, flip = false, mat = null) { const P = mat === 'stone' ? { b: M[3], B: M[5], k: M[1], '=': M[6], s: M[2] } : mat === 'bronze' ? { b: E.bronze[2], B: E.bronze[4], k: E.bronze[6], '=': E.bronze[3], s: E.bronze[1] } : { b: Z.hair[1], B: Z.hair[2], k: E.flame[3], '=': E.bronze[4], s: E.iron[3] }; RAVEN.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.') continue; img.px(flip ? x + r.length - 1 - i : x + i, y + j, P[ch]); } }); }
export const FL = FLM;
export { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, GL, GR, GG, done, up, dn, bx, cy, cH, ba, mk, block, chainV, chainS, cord, rod, cloth, stamp, planks, postV, beamH, oak };

// a stone lancet window: the glass x, y, w, h (pointed head) set in a splayed stone surround of pad px
export function lancet(img, x, y, w, h, o = {}) { const pad = o.pad ?? 3, ap = o.ap ?? w * 1.2;
  glass(img, x, y, w, h, { arch: true, point: true, ap, frame: false, ...o });
  const hwAt = (j, W, a) => (j < a ? (W / 2) * (1 - ((a - j - 0.5) / a) ** 1.7) : W / 2), W2 = w + 2 * pad;
  const inF = (i, j) => j >= -pad && j < h + pad - 1 && Math.abs(i + 0.5 - w / 2) <= hwAt(j + pad, W2, ap + pad);
  for (let j = -pad; j < h + pad; j++) for (let i = -pad; i < w + pad; i++) { if (img.a(x + i, y + j) || !inF(i, j)) continue;
    const edge = !inF(i - 1, j) || !inF(i + 1, j) || !inF(i, j - 1), nearG = img.a(x + i - 1, y + j) || img.a(x + i + 1, y + j) || img.a(x + i, y + j + 1) || img.a(x + i, y + j - 1);
    img.px(x + i, y + j, idx(M, edge ? (i > w / 2 ? 6 : 5) : nearG ? 3 : 4 + (i > w / 2 ? 1 : 0))); }
  for (let i = -pad - 1; i < w + pad + 1; i++) img.px(x + i, y + h + pad - 1, M[7 - (i < w / 2 ? 2 : 0)]); }

// a painted or glazed saint, standing: halo, head with eyes, shoulders, sleeves, hands holding an emblem, folds of robe and mantle.
// cx centre, top the halo's top, h the figure's height; o: robe, mantle ramps, emblem 'book'|'lily'|'key'|'palm'
export function saintFig(img, cx, top, h, o = {}) {
  const robe = o.robe || E.glass, mant = o.mantle || E.carpet, rb = o.rb ?? 3, mb = o.mb ?? 3, hr = Math.max(4, Math.round(h * 0.13)), hy = top + hr;
  for (let j = -hr; j <= hr; j++) for (let i = -hr; i <= hr; i++) { const d = Math.hypot(i, j); if (d <= hr) img.px(cx + i, hy + j, d > hr - 1 ? G[4] : G[2 + (i - j > 1 ? 1 : 0)]); }
  const hw = Math.max(2, Math.round(hr * 0.55)), hh = Math.max(3, Math.round(hr * 0.72));
  for (let j = -hh; j <= hh; j++) for (let i = -hw; i <= hw; i++) if ((i * i) / (hw * hw) + (j * j) / (hh * hh) <= 1.05) img.px(cx + i, hy + j, j < -hh * 0.35 ? E.earth[3] : E.hall[i > 0 ? 7 : 6]);
  img.px(cx - 1, hy, E.deep[0]); img.px(cx + 1, hy, E.deep[0]); img.hline(cx - 1, cx + 1, hy + 2, E.carpet[3]);
  const sy = hy + hh + 1, bottom = top + h, sw = Math.round(h * (o.sf ?? 0.17));
  for (let y = sy; y < bottom; y++) { const v = (y - sy) / (bottom - sy), w2 = Math.round(sw + v * h * (o.gf ?? 0.1));
    for (let x = cx - w2; x <= cx + w2; x++) { const d = x - cx, onM = d > w2 * 0.15 && v > 0.12, f = (x + Math.floor(v * 6)) % 4, R = onM ? mant : robe, b = onM ? mb : rb;
      img.px(x, y, idx(R, b + (f === 0 ? -1 : f === 3 ? 1 : 0) + (d > w2 * 0.6 ? 1 : 0) - (y > bottom - 3 ? 1 : 0))); } }
  for (let x = cx - sw; x <= cx + sw; x++) img.px(x, sy, G[3]);
  const hy2 = sy + Math.round(h * 0.2); img.px(cx - 2, hy2, E.hall[7]); img.px(cx - 1, hy2, E.hall[6]); img.px(cx + 1, hy2, E.hall[7]); img.px(cx + 2, hy2, E.hall[6]);
  if (o.emblem === 'lily') { for (let j = 0; j < 9; j++) img.px(cx + 3, hy2 - j, GS[3]); stamp(img, ['W.W', 'WWW', '.W.'], { W: M[7] }, cx + 2, hy2 - 12); }
  else if (o.emblem === 'key') { for (let j = 0; j < 8; j++) img.px(cx + 3, hy2 - j, G[3]); stamp(img, ['gg', 'g.'], { g: G[3] }, cx + 3, hy2 - 9); img.px(cx + 4, hy2 - 3, G[3]); }
  else if (o.emblem === 'palm') { for (let j = 0; j < 12; j++) img.px(cx + 3, hy2 - j, GS[3]); for (let k = 0; k < 3; k++) { img.px(cx + 4 + k, hy2 - 10 + k, GS[4]); img.px(cx + 2 - k, hy2 - 10 + k, GS[4]); } }
  else { block(img, cx - 3, hy2 - 4, 7, 5, E.carpet, 3); img.hline(cx - 2, cx + 2, hy2 - 2, G[3]); img.px(cx, hy2 - 3, G[4]); }
}
