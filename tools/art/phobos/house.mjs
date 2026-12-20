// The house fronts of Phobos: one painter, the district's LOOK (looks.mjs) deciding its walls, timbers, roofs, glass and
// dressing. A front is drawn square to the street (the street runs left to right in front of it), lit from the upper
// right like everything else: east faces and arrises catch the light, west faces and the undersides of jetties fall
// in shade. Texture comes in clusters and courses, never single-pixel noise (docs/ART_BIBLE.md). No crosses, no
// letters: windows have one upright mullion or none, braces run in Vs and chevrons.
import { Img, hash, rng, clamp } from '../px.mjs';
import { ENV as E, ARMS as AR, ZOMBIE as Z } from '../palette.mjs';
import { idx, bellDevice } from '../env.mjs';
import { CLOTH } from '../cloth.mjs';

export const HMAX = 336;   // every front is painted on a canvas this tall, its foot on the last row
const T = (R, t) => idx(R, t);

// ---------------------------------------------------------------- wall faces
// a colour for each pixel of a wall: (x, y) in the front's own frame, y0 = the top of the storey for stains
export function wallTex(kind, R, b, seed) {
  if (kind === 'ashlar' || kind === 'pale') {
    const lo = kind === 'pale' ? 1 : 2;
    return (x, y) => { const c = Math.floor(y / 8), ly = y - c * 8, off = Math.floor(hash(c, 1, seed) * 16), w = hash(c, 2, seed) < 0.5 ? 16 : 20, s = Math.floor((x + off) / w), lx = (x + off) - s * w;
      if (ly === 7 || lx === w - 1) return T(R, b - lo); const v = hash(s, c, seed + 3), t = b + (v < 0.12 ? -1 : v > 0.9 ? 1 : 0); return T(R, ly === 0 ? t + 1 : lx === w - 2 ? t + 1 : t); };
  }
  if (kind === 'brick') return (x, y) => { const c = Math.floor(y / 4), ly = y % 4, lx = (x + (c % 2) * 4) % 8; if (ly === 3 || lx === 7) return T(R, b - 2); return T(R, b + (hash(Math.floor((x + (c % 2) * 4) / 8), c, seed) < 0.15 ? -1 : 0)); };
  if (kind === 'board') return (x, y) => { const s = Math.floor(x / 5), lx = x % 5, k = Math.floor((y + Math.floor(hash(s, 0, seed) * 40)) / 40), ky = (y + Math.floor(hash(s, 0, seed) * 40)) % 40;
    if (lx === 4) return T(R, b - 2); if (ky === 0) return T(R, b - 1); const knot = hash(s, k, seed + 5) < 0.2 && ky > 16 && ky < 20 && lx > 0 && lx < 3; return T(R, knot ? b - 1 : lx === 3 ? b + 1 : b); };
  if (kind === 'charred') return (x, y) => { const v = hash(Math.floor(x / 6), Math.floor(y / 5), seed); const soot = y < 70 ? -1 : 0; return T(R, b + soot + (v < 0.07 ? -1 : v > 0.97 ? 1 : 0)); };
  // plaster: flat, with stains in clusters and, here and there, the laths or the stones showing through
  return (x, y) => { const cx = Math.floor(x / 7), cy = Math.floor(y / 5), v = hash(cx, cy, seed); if (v < 0.06) return T(R, b - 1); if (v > 0.965 && (x + y) % 3) return T(R, b + 1); return T(R, b); };
}
// fill a rectangle of the front with a texture, shading the west edge and lighting the east
function face(img, x0, y0, x1, y1, tex, R, b) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let c = tex(x, y); if (x === x0) c = T(R, b - 2); else if (x === x0 + 1) c = T(R, b - 1); else if (x === x1) c = T(R, b + 1); img.px(x, y, c); }
}
const hband = (img, x0, x1, y, h, R, b) => { for (let j = 0; j < h; j++) for (let x = x0; x <= x1; x++) img.px(x, y + j, T(R, b + (j === 0 ? 1 : j === h - 1 ? -1 : 0) + (x === x1 ? 1 : x === x0 ? -1 : 0))); };
const vpost = (img, x, y0, y1, w, R, b) => { for (let y = y0; y <= y1; y++) for (let i = 0; i < w; i++) img.px(x + i, y, T(R, b + (i === 0 ? -1 : i === w - 1 ? 1 : 0))); };
function dline(img, x0, y0, x1, y1, w, R, b) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + ((x1 - x0) * s) / n), y = Math.round(y0 + ((y1 - y0) * s) / n); for (let i = 0; i < w; i++) img.px(x + i, y, T(R, b + (i === w - 1 ? 1 : i === 0 ? -1 : 0))); } }

// ---------------------------------------------------------------- openings
// an opening's shape: a rectangle, or a round head (a semicircle on the full width)
const opening = (w, h, arch) => (i, j) => i >= 0 && i < w && j < h && (arch ? (j >= w / 2 ? j >= 0 : Math.hypot(i + 0.5 - w / 2, j + 0.5 - w / 2) <= w / 2) : j >= 0);
const near = (op, i, j, d) => { for (let b = -d; b <= d; b++) for (let a = -d; a <= d; a++) if (op(i + a, j + b)) return true; return false; };
// a window: frame, sill, panes (lit warm or cold, or dark with the night in them), one upright mullion when wide
export function windowAt(img, x, y, w, h, L, o = {}) {
  const Fr = o.frame || E.wood, fb = o.fb ?? 2, G = L.glass, lit = o.lit, arch = (o.arch ?? L.arch) && w >= 6, St = L.trim[0], sb = L.trim[1], op = opening(w, h, arch);
  for (let j = -2; j < h; j++) for (let i = -2; i < w + 2; i++) { if (op(i, j) || !near(op, i, j, 2)) continue; img.px(x + i, y + j, T(Fr, fb + (i >= w ? 1 : i < 0 ? -1 : j < 1 ? 1 : 0))); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!op(i, j)) continue;
    let c; const edge = !op(i - 1, j) || !op(i, j - 1);
    if (lit) { const v = j / h; c = T(G, v < 0.3 ? 4 : v < 0.7 ? 3 : 2); if (edge) c = T(G, 1); }
    else { c = T(E.sky, j < h * 0.4 ? 1 : 0); if ((i === w - 2 || i === w - 3) && j > 2 && j < 6) c = T(E.sky, 3); }
    if (o.bars && i % 4 === 2) c = T(E.iron, 1);
    if (w >= 9 && i === (w >> 1)) c = T(Fr, fb - 1);
    img.px(x + i, y + j, c); }
  for (let i = -3; i < w + 3; i++) { img.px(x + i, y + h, T(St, sb + 1)); img.px(x + i, y + h + 1, T(St, sb - 1)); }   // the sill
  if (o.shutters) { const sw = Math.max(3, Math.round(w * 0.5)); for (const [sx, d] of [[x - 2 - sw, -1], [x + w + 2, 1]]) for (let i = 0; i < sw; i++) for (let j = 0; j < h; j++) img.px(sx + i, y + j, T(o.shutters, (d > 0 ? 2 : 1) + (i % 3 === 2 ? -1 : 0) + (j === 0 ? 1 : 0))); }
}
// a door: planks, iron straps, an arched or square head in a stone or timber surround, a step
export function doorAt(img, x, yb, w, h, L, o = {}) {
  const Wd = E.wood, I = E.iron, St = L.trim[0], sb = L.trim[1], op = opening(w, h, o.arch ?? L.arch), y = yb - h;
  for (let j = -3; j < h; j++) for (let i = -3; i < w + 3; i++) { if (op(i, j) || !near(op, i, j, 3)) continue; img.px(x + i, y + j, T(St, sb + (i >= w ? 1 : i < 0 ? -1 : j < 0 ? 1 : 0))); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!op(i, j)) continue; let c = T(Wd, 2 + (i % 4 === 3 ? -1 : 0) + (i === w - 1 ? 1 : 0)); if ((j === Math.round(h * 0.3) || j === Math.round(h * 0.75)) && i > 0 && i < w - 1) c = T(I, i === w - 2 ? 3 : 2); if (o.dark) c = T(E.deep, 0); img.px(x + i, y + j, c); }
  if (!o.dark) { img.px(x + w - 4, y + Math.round(h * 0.52), T(I, 4)); img.px(x + w - 4, y + Math.round(h * 0.52) + 1, T(I, 2)); }
  for (let i = -4; i < w + 4; i++) { img.px(x + i, yb, T(St, sb + 1)); img.px(x + i, yb + 1, T(St, sb - 1)); }
}

// ---------------------------------------------------------------- roofs
// tiles in courses: rows of three, the lower row of each in shade, joints staggered
const tileC = (R, b, x, y, s = 0) => { const c = Math.floor(y / 3), ly = y % 3, lx = (x + (c % 2) * 3 + s) % 6; return T(R, b + (ly === 2 ? -1 : lx === 5 ? -1 : ly === 0 ? 1 : 0)); };
// shingles: smaller and more broken
const shingleC = (R, b, x, y, seed) => { const c = Math.floor(y / 4), ly = y % 4, lx = (x + Math.floor(hash(c, 3, seed) * 5)) % 5; return T(R, b + (ly === 3 ? -1 : lx === 4 ? -1 : ly === 0 ? 1 : hash(Math.floor(x / 5), c, seed) < 0.1 ? -1 : 0)); };
// the roof over a front whose eaves run from x0 to x1 at y: returns the ridge's height; chimneys and dressing go on it
export function roof(img, kind, x0, x1, y, L, R, seed) {
  const RR = L.roof[0], rb = L.roof[1], w = x1 - x0 + 1, W0 = L.wall[0], wb = L.wall[1], tex = wallTex(L.wall[2], W0, wb, seed), tc = L.roof[0] === E.bark || L.roof[0] === E.leaf ? (x, yy) => shingleC(RR, rb, x, yy, seed) : (x, yy) => tileC(RR, rb, x, yy);
  const eave = (yy) => { for (let x = x0 - 3; x <= x1 + 3; x++) { img.px(x, yy, T(RR, rb + 2)); img.px(x, yy + 1, T(RR, rb - 1)); } for (let x = x0 - 1; x <= x1 + 1; x++) img.px(x, yy + 2, T(E.deep, 0)); };
  if (kind === 'gable' || kind === 'crow' || kind === 'loft' || kind === 'spire') {
    const h = kind === 'spire' ? Math.round(w * 1.4) : Math.round(w * (kind === 'crow' ? 0.62 : 0.55)), apex = x0 + (w >> 1);
    for (let j = 0; j < h; j++) { const hw = (w / 2) * (1 - j / h), yy = y - j; for (let x = Math.ceil(apex - hw); x <= Math.floor(apex + hw); x++) {
      if (kind === 'crow') { const step = 8, k = Math.floor((x < apex ? apex - x : x - apex) / step); const top = h - (k + 1) * Math.round(h / Math.ceil(w / 2 / step)); if (j > top + 0 && Math.abs(x - apex) > 3) continue; }
      img.px(x, yy, kind === 'spire' ? T(RR, rb + (x > apex ? 1 : 0) + ((yy % 6) === 0 ? -1 : 0)) : tex(x, yy)); } }
    if (kind === 'crow') {   // the steps, each capped with a coping stone lit on top
      const step = 8, n = Math.ceil(w / 2 / step), sh = Math.round(h / n);
      for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const xa = s < 0 ? apex - (k + 1) * step : apex + k * step + 1, yy = y - h + (k + 1) * sh; for (let x = xa - (s < 0 ? 1 : 0); x < xa + step + (s > 0 ? 1 : 0); x++) { img.px(x, yy, T(L.trim[0], L.trim[1] + 2)); img.px(x, yy + 1, T(L.trim[0], L.trim[1])); img.px(x, yy + 2, T(L.trim[0], L.trim[1] - 2)); } }
      for (let x = apex - 3; x <= apex + 3; x++) for (let j = 0; j < 3; j++) img.px(x, y - h - 2 + j, T(L.trim[0], L.trim[1] + (j === 0 ? 2 : j === 2 ? -2 : 0)));
    } else if (kind !== 'spire') {   // bargeboards along both slopes, the roof's edge showing over them
      for (let j = 0; j < h; j++) { const hw = (w / 2) * (1 - j / h), yy = y - j; for (const s of [-1, 1]) { const xe = Math.round(apex + s * (hw + 1)); for (let k = 0; k < 4; k++) img.px(xe + s * k, yy, k < 2 ? T(E.wood, s > 0 ? 3 : 1) : T(RR, rb + (s > 0 ? 1 : -1) + (k === 3 ? -1 : 0))); } }
      if (kind === 'loft') for (let j = 8; j < h - 6; j += 5) for (let x = apex - Math.round((w / 2) * (1 - j / h)) + 6; x < apex + Math.round((w / 2) * (1 - j / h)) - 6; x++) { img.px(x, y - j, T(AR.ebony, 2)); img.px(x, y - j + 1, T(AR.ebony, 0)); }   // louvres: the drying loft
      else if (h > 26) windowAt(img, apex - 4, y - Math.round(h * 0.55), 8, 10, L, { lit: hash(seed, 7, 1) < 0.4, arch: L.arch });
    } else for (let x = apex - 1; x <= apex + 1; x++) for (let j = 0; j < 10; j++) img.px(x, y - h - 10 + j, T(E.iron, x === apex + 1 ? 4 : 2));
    eave(y + 1); return h;
  }
  if (kind === 'hip' || kind === 'gambrel' || kind === 'mansard' || kind === 'pent') {
    const h = kind === 'pent' ? Math.round(w * 0.3) : kind === 'hip' ? Math.round(w * 0.32) : Math.round(w * 0.45), inset = kind === 'hip' ? h : kind === 'pent' ? 0 : Math.round(h * 0.35);
    for (let j = 0; j < h; j++) { const v = j / h, yy = y - j; let a, b2;
      if (kind === 'pent') { a = x0 - 3; b2 = x1 + 3; if (j > h * (1 - 0)) continue; }
      else if (kind === 'hip') { a = x0 - 3 + j; b2 = x1 + 3 - j; }
      else { const k = v < 0.6 ? (v / 0.6) * 0.25 : 0.25 + ((v - 0.6) / 0.4) * 0.75; a = Math.round(x0 - 3 + k * inset * 2); b2 = Math.round(x1 + 3 - k * inset * 2); }
      if (kind === 'pent' && j > Math.round(h * ((x1 - x0) / (x1 - x0)))) continue;
      for (let x = a; x <= b2; x++) { let c = tc(x, yy); if (kind === 'hip' && x > b2 - (h - j) * 0 - 3 && x >= b2 - 2) c = T(RR, rb + 1); if (kind !== 'pent' && x < a + 2) c = T(RR, rb - 1); if (x > b2 - 2) c = T(RR, rb + 1);
        if ((kind === 'gambrel' || kind === 'mansard') && Math.abs(v - 0.6) < 0.03) c = T(RR, rb + 2); img.px(x, yy, c); }
    }
    if (kind === 'pent') { for (let j = 0; j < h; j++) for (let x = x0 - 3; x <= x0 - 3 + Math.round((x1 - x0 + 6) * (j / h)); x++) img.px(x, y - j, 0); }   // a lean-to: one slope, rising to the east
    // dormers on the steep part of a mansard or a gambrel
    if (kind === 'mansard' || kind === 'gambrel') { const n = Math.max(1, Math.floor(w / 40)); for (let k = 0; k < n; k++) { const dx = Math.round(x0 + ((k + 0.5) * w) / n) - 6; const dy = y - Math.round(h * 0.5);
      for (let i = 0; i < 12; i++) for (let j = 0; j < 14; j++) img.px(dx + i, dy + j, tex(dx + i, dy + j)); windowAt(img, dx + 2, dy + 4, 8, 9, L, { lit: hash(seed, k, 9) < 0.45, arch: false });
      for (let j = 0; j < 6; j++) for (let i = -1 + j; i <= 12 - j; i++) img.px(dx + i, dy - 1 - j, T(RR, rb + (i > 6 ? 1 : 0) + (j === 5 ? 1 : 0))); } }
    if (kind === 'mansard') for (let x = x0 + inset; x <= x1 - inset; x += 4) { img.px(x, y - h - 1, T(E.iron, 3)); img.px(x, y - h - 2, T(E.iron, 4)); img.px(x, y - h - 3, T(E.iron, 2)); }   // iron cresting
    eave(y + 1); return h;
  }
  if (kind === 'flat' || kind === 'parapet' || kind === 'merlons') {
    const ph = kind === 'merlons' ? 14 : 8; hband(img, x0 - 2, x1 + 2, y - 2, 4, L.trim[0], L.trim[1]);   // a cornice
    for (let j = 0; j < ph; j++) for (let x = x0; x <= x1; x++) { const m = kind === 'merlons' ? Math.floor((x - x0) / 9) % 2 === 0 || j < 6 : true; if (!m) continue; img.px(x, y - 3 - j, (j === ph - 1 || (kind === 'merlons' && j === 5 && Math.floor((x - x0) / 9) % 2)) ? T(W0, wb + 1) : tex(x, y - 3 - j)); }
    if (kind === 'merlons') for (let x = x0 + 4; x < x1; x += 18) for (let j = 8; j < 12; j++) img.px(x, y - 3 - j, T(E.deep, 0));
    if (L.roof2 && kind === 'merlons') for (let x = x0 + 12; x < x1 - 12; x++) for (let j = ph; j < ph + 10; j++) { const k = Math.abs(x - (x0 + x1) / 2); if (j - ph < 10 - k / 6) img.px(x, y - 3 - j, tileC(L.roof2[0], L.roof2[1], x, j)); }
    return ph + 3;
  }
  if (kind === 'ruin') {   // the roof is gone: burnt rafters standing up out of the wall's broken top
    for (let k = 0; k < Math.floor(w / 12); k++) { const x = x0 + 6 + k * 12 + Math.floor(hash(k, seed, 4) * 4), len = 14 + Math.floor(hash(k, seed, 5) * 26), lean = hash(k, seed, 6) < 0.5 ? -1 : 1;
      for (let j = 0; j < len; j++) for (let i = 0; i < 3; i++) img.px(x + i + Math.round(lean * j * 0.35), y - j, T(AR.ebony, i === 2 ? 2 : i === 0 ? 0 : 1)); img.px(x + 1 + Math.round(lean * len * 0.35), y - len, T(AR.ember, 3)); }
    return 0;
  }
  return 0;
}
export function chimney(img, x, y, h, L, w = 10) {
  const [R, b] = L.chimney; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = Math.floor(j / 4), lx = (i + (k % 2) * 3) % 6; img.px(x + i, y - j, T(R, b + (i === 0 ? -1 : i === w - 1 ? 1 : 0) + ((j % 4 === 3 || lx === 5) ? -1 : 0))); }
  for (let i = -2; i < w + 2; i++) { img.px(x + i, y - h, T(R, b + 2)); img.px(x + i, y - h + 1, T(R, b)); }
  for (const px of [x + 1, x + w - 4]) for (let j = 2; j < 6; j++) for (let i = 0; i < 3; i++) img.px(px + i, y - h - j, T(E.earth, 2 + (i === 2 ? 1 : 0)));
}

// ---------------------------------------------------------------- dressing
export function washing(img, x0, x1, y, cloths, seed) {
  const sag = Math.round((x1 - x0) * 0.08); for (let x = x0; x <= x1; x++) { const t = (x - x0) / (x1 - x0), yy = y + Math.round(Math.sin(t * Math.PI) * sag); img.px(x, yy, T(E.earth, 1)); }
  for (let k = 0, x = x0 + 4; x < x1 - 8; k++, x += 9 + Math.floor(hash(k, seed, 2) * 5)) { const R = cloths[Math.floor(hash(k, seed, 3) * cloths.length)], w = 6 + Math.floor(hash(k, seed, 4) * 4), h = 8 + Math.floor(hash(k, seed, 5) * 9), t = (x - x0) / (x1 - x0), yy = y + Math.round(Math.sin(t * Math.PI) * sag) + 1;
    for (let i = 0; i < w; i++) for (let j = 0; j < h - (i % 3 === 1 && j > h - 3 ? 1 : 0); j++) img.px(x + i, yy + j, T(R, 2 + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (j === 0 ? 1 : 0))); }
}
export function boneBand(img, x0, x1, y) { const B = Z.bone; for (let x = x0; x <= x1; x++) { img.px(x, y, T(B, 1)); img.px(x, y + 7, T(B, 1)); }
  for (let x = x0 + 2; x < x1 - 6; x += 10) { for (let j = 1; j < 7; j++) for (let i = 0; i < 6; i++) { const d = Math.hypot(i - 2.5, j - 3); if (d < 3) img.px(x + i, y + j, T(B, d < 1.4 && (i === 1 || i === 4) && j === 3 ? 0 : i > 3 ? 3 : 2)); }
    for (let i = 6; i < 10; i++) { img.px(x + i, y + 3, T(B, 3)); img.px(x + i, y + 4, T(B, 1)); } } }
export function banner(img, x, y, w, h, R, o = {}) {
  for (let i = -2; i < w + 2; i++) { img.px(x + i, y, T(E.iron, 3)); img.px(x + i, y + 1, T(E.iron, 1)); }
  if (CLOTH.bare) return;   // its rod stays; the cloth is cut out to wave (tools/art/cloth.mjs)
  for (let j = 2; j < h; j++) for (let i = 0; i < w; i++) { const notch = j > h - 6 ? (j - (h - 6)) : 0; if (notch && Math.abs(i - w / 2 + 0.5) < notch) continue; img.px(x + i, y + j, T(R, 2 + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (i === (w >> 1) ? 1 : 0))); }
  if (o.bell) bellDevice(img, x + (w >> 1), y + 6, E.gold, 3);
  if (o.mark) { const cx = x + (w >> 1), cy = y + Math.round(h * 0.4); for (let a = 0; a < 20; a++) { const t = (a / 20) * Math.PI * 2; img.px(Math.round(cx + Math.cos(t) * 3.5), Math.round(cy + Math.sin(t) * 3.5), T(E.iron, 3)); } for (const s of [-1, 1]) for (let j = 0; j < 5; j++) img.px(cx + s * (2 + (j >> 1)), cy - 4 - j, T(E.blood, 3)); }   // Velscour's mark: an iron ring, two red flame horns
}
export function quoins(img, x, y0, y1, L, side) { const [R, b] = L.trim; for (let y = y1, k = 0; y > y0; y -= 8, k++) { const w = k % 2 ? 8 : 12, xs = side > 0 ? x - w + 1 : x; for (let j = 0; j < 7; j++) for (let i = 0; i < w; i++) img.px(xs + i, y - j, T(R, b + (j === 6 ? 1 : 0) + (i === (side > 0 ? w - 1 : w - 1) ? 1 : i === 0 ? -1 : 0))); } }
export function slit(img, x, y, h) { for (let j = 0; j < h; j++) { img.px(x, y + j, T(E.deep, 0)); img.px(x + 1, y + j, T(E.deep, 0)); } for (const dx of [-1, 2]) { img.px(x + dx, y, T(E.deep, 0)); img.px(x + dx, y + h - 1, T(E.deep, 0)); } }

// ---------------------------------------------------------------- a whole front
// k: which of the six fronts (HOUSE_W in src/phobos.js gives its width in tiles); returns an Img with its foot at the
// bottom row and its middle at w / 2
export function house(L, id, k, wt) {
  const R = rng(1000 + k * 77 + id.length * 13), seed = 5000 + k * 31 + id.charCodeAt(0) * 7, wpx = wt * 16, J = L.jetty || 0, pad = 16;
  const img = new Img(wpx + pad * 2, HMAX), x0 = pad + 1, x1 = pad + wpx - 2, base = HMAX - 1;
  const [W0, wb, wk] = L.wall, tex = wallTex(wk, W0, wb, seed);
  const storeys = Math.min(4, 2 + Math.floor(R() * (wt >= 8 ? 3 : 2)) + (id === 'rookeries' || id === 'barbican' || id === 'magesrise' ? 1 : 0)), gh = 68, sh = id === 'rookeries' ? 52 : 58;
  const roofK = L.roofs[k % L.roofs.length];
  // the ground storey: the plinth, the wall, the door, a window or a shop front
  const gTop = base - gh;
  face(img, x0, gTop, x1, base - 1, tex, W0, wb);
  hband(img, x0 - 1, x1 + 1, base - 9, 9, L.plinth[0], L.plinth[1]);
  const dw = 16, dh = 38, dx = k % 2 ? x1 - dw - 8 : x0 + 8; doorAt(img, dx, base - 9, dw, dh, L, { dark: id === 'cinder' && k % 2 === 0 });
  const free0 = k % 2 ? [x0 + 6, dx - 6] : [dx + dw + 6, x1 - 6];
  if (free0[1] - free0[0] > 22) { const ww = Math.min(26, free0[1] - free0[0] - 6); windowAt(img, Math.round((free0[0] + free0[1]) / 2 - ww / 2), gTop + 18, ww, 24, L, { lit: R() < 0.5, bars: L.bars, shutters: L.timber ? E.wood : null }); }
  if (L.extra.includes('quoins')) { quoins(img, x0, gTop - sh * (storeys - 1), base - 9, L, -1); quoins(img, x1, gTop - sh * (storeys - 1), base - 9, L, 1); }
  // the upper storeys, jettied out over the street where the district builds that way
  let top = gTop, xa = x0, xb = x1;
  for (let s = 1; s < storeys; s++) {
    const j = J && s === 1 ? J : J && R() < 0.5 ? 2 : 0; xa -= j; xb += j; const yT = top - sh;
    face(img, xa, yT, xb, top - 1, tex, W0, wb);
    if (j) { for (let x = xa; x <= xb; x++) { img.px(x, top, T(E.wood, 2)); img.px(x, top + 1, T(E.wood, 0)); } for (let x = xa + 6; x < xb - 4; x += 14) for (let q = 0; q < 5; q++) for (let i = 0; i < 3 - (q >> 1); i++) img.px(x + i, top + 2 + q, T(E.wood, 1 + (i === 0 ? 1 : 0))); }
    hband(img, xa, xb, top - 3, 3, L.trim[0], L.trim[1] - 1);   // the floor line
    // timber framing
    if (L.timber) { const [TR, tb, pat] = L.timber, bays = Math.max(2, Math.round((xb - xa) / 30)), bw = (xb - xa) / bays;
      for (let q = 0; q <= bays; q++) vpost(img, Math.round(xa + q * bw) - (q === bays ? 3 : 0), yT, top - 1, 4, TR, tb + 1);
      for (const yy of [yT, yT + Math.round(sh * 0.62), top - 4]) for (let x = xa; x <= xb; x++) { img.px(x, yy, T(TR, tb + 2)); img.px(x, yy + 1, T(TR, tb)); img.px(x, yy + 2, T(TR, tb - 1)); }
      if (pat === 'vee' || pat === 'close') for (let q = 0; q < bays; q++) { if (q % 2 && pat === 'close') continue; const a = Math.round(xa + q * bw) + 3, b2 = Math.round(xa + (q + 1) * bw) - 4, m = (a + b2) >> 1, yb = yT + Math.round(sh * 0.62);
        if (pat === 'vee') { dline(img, a, yb + 2, m, top - 5, 3, TR, tb); dline(img, b2 - 2, yb + 2, m, top - 5, 3, TR, tb); }
        else for (let x = a + 4; x < b2 - 2; x += 6) vpost(img, x, yT + 3, top - 5, 2, TR, tb); }
    }
    // windows: two to four a storey, some lit
    const n = Math.max(1, Math.min(4, Math.floor((xb - xa) / 34))), ww = id === 'barbican' || id === 'barracks' || id === 'approach' ? 8 : 12, wh = id === 'magesrise' ? 26 : 20;
    for (let q = 0; q < n; q++) { const cx = Math.round(xa + ((q + 0.5) * (xb - xa)) / n); windowAt(img, cx - (ww >> 1), yT + 12, ww, wh, L, { lit: R() < (id === 'cinder' ? 0.25 : 0.42), bars: L.bars && s === 1, shutters: L.timber && R() < 0.5 ? (id === 'tanners' ? E.earth : E.wood) : null, frame: L.timber ? L.timber[0] : E.wood }); }
    if (L.extra.includes('oriel') && s === storeys - 1 && xb - xa > 90) { const ox = Math.round((xa + xb) / 2) - 14;   // an oriel: a box window corbelled out
      for (let j = 0; j < sh - 10; j++) for (let i = -2; i < 30; i++) img.px(ox + i, yT + 6 + j, T(L.trim[0], L.trim[1] + (i === 29 ? 1 : i === -2 ? -1 : j === 0 ? 1 : 0)));
      for (let q = 0; q < 3; q++) windowAt(img, ox + 2 + q * 9, yT + 12, 6, sh - 24, L, { lit: true, arch: false, frame: L.trim[0], fb: L.trim[1] - 1 });
      for (let q = 0; q < 6; q++) for (let i = q; i < 28 - q; i++) img.px(ox + i, yT + sh - 4 + q, T(L.trim[0], L.trim[1] - (q > 3 ? 2 : 1))); }
    if (L.extra.includes('bones') && s === 1) boneBand(img, xa, xb, top - 12);
    if (L.extra.includes('slits') && s === storeys - 1) for (let x = xa + 10; x < xb - 6; x += 26) slit(img, x, yT + 20, 12);
    if (L.extra.includes('runes') && s === storeys - 1) for (let x = xa + 8; x < xb - 8; x += 20) for (const [i, j] of [[0, 0], [1, 0], [2, 1], [1, 2], [0, 3], [1, 3], [2, 3]]) img.px(x + i, yT + 4 + j, T(E.ice, 5));   // ward marks, cut and frost-lit (no letters)
    top = yT;
  }
  if (L.extra.includes('gallery')) {   // a boarded gallery across the top storey, washing hung from it
    const gy = top + sh - 18; for (let x = xa - 4; x <= xb + 4; x++) { for (let j = 0; j < 3; j++) img.px(x, gy + j, T(E.wood, 3 - j)); if ((x - xa) % 6 === 0) for (let j = 3; j < 14; j++) img.px(x, gy + j, T(E.wood, 2)); } for (let x = xa - 4; x <= xb + 4; x++) img.px(x, gy + 13, T(E.wood, 3));
    if (L.extra.includes('washing')) washing(img, xa - 2, xb + 2, gy + 16, L.cloth, seed);
  }
  if (L.extra.includes('hides')) for (let q = 0; q < 2; q++) { const hx = xa + 8 + q * Math.round((xb - xa) / 2), hy = top + 8; for (let j = 0; j < 30; j++) for (let i = 0; i < 22; i++) { const edge = i === 0 || i === 21 || j === 0 || j === 29; const inn = Math.abs(i - 10.5) / 11 + Math.abs(j - 14.5) / 15 < 0.95; if (edge) img.px(hx + i, hy + j, T(E.wood, i === 21 ? 3 : 1)); else if (inn) img.px(hx + i, hy + j, T(q ? AR.horn : E.earth, 2 + (i > 14 ? 1 : 0) + (hash(i >> 2, j >> 2, seed) < 0.15 ? -1 : 0))); } }
  if (L.extra.includes('soot')) for (let x = xa; x <= xb; x++) for (let y = top; y < top + 30; y++) if (hash(x >> 2, y >> 3, seed) < 0.35 + (top + 30 - y) / 60) img.px(x, y, T(AR.obsidian, 0));
  // the roof, its chimneys, and what stands on it
  const rh = roof(img, roofK, xa, xb, top - 1, L, R, seed);
  if (roofK !== 'ruin' && roofK !== 'spire' && R() < 0.8) { const cx = R() < 0.5 ? xa + 10 : xb - 22; chimney(img, cx, top - 2, Math.round(rh * 0.6) + 14, L, 10); }
  if (roofK === 'ruin' && L.extra.includes('stacks')) chimney(img, xb - 18, top - 1, 70, L, 14);
  if (L.extra.includes('finials')) for (const fx of [xa + 2, xb - 2]) { for (let j = 0; j < 18; j++) img.px(fx, top - 2 - j, T(E.iron, 3)); for (let j = 0; j < 6; j++) for (let i = 0; i < 9 - j; i++) img.px(fx + 1 + i, top - 18 + j, T(E.glassV, 2 + (i === 0 ? 1 : 0))); }
  if (L.extra.includes('urns')) for (const fx of [xa + 4, xb - 12]) for (let j = 0; j < 12; j++) { const r = j < 2 ? 4 : j < 9 ? 3 + Math.round(Math.sin((j - 2) / 7 * Math.PI) * 1.5) : 2; for (let i = -r; i < r; i++) img.px(fx + 4 + i, top - 4 - (11 - j), T(E.stone, 4 + (i > 0 ? 1 : 0))); }
  if (L.extra.includes('hoist') && roofK !== 'flat') { const hx = Math.round((xa + xb) / 2), hy = top - Math.round(rh * 0.3);   // a hoist beam out of the gable, a rope and a bale on it
    for (let i = 0; i < 18; i++) { img.px(hx + i, hy, T(E.wood, 3)); img.px(hx + i, hy + 1, T(E.wood, 1)); } for (let j = 2; j < 40; j++) img.px(hx + 16, hy + j, T(E.earth, 3));
    for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) img.px(hx + 10 + i, hy + 40 + j, T(AR.horn, 2 + (i > 8 ? 1 : 0) + (j % 4 === 3 ? -1 : 0))); }
  if (L.extra.includes('banner') && k % 3 === 0) banner(img, Math.round((xa + xb) / 2) - 7, top + 6, 14, 40, E.carpet, { mark: true });
  if (L.extra.includes('lantern')) { const lx = xb - 10, ly = top + 18; for (let j = 0; j < 12; j++) for (let i = 0; i < 8; i++) img.px(lx + i, ly + j, i === 0 || i === 7 || j === 0 || j === 11 ? T(E.iron, 2) : T(E.flame, 3)); }
  if (L.extra.includes('moss')) for (let x = xa; x <= xb; x++) if (hash(x >> 3, 1, seed) < 0.5) for (let j = 0; j < 2 + (hash(x >> 1, 2, seed) < 0.4 ? 1 : 0); j++) img.px(x, base - 10 - j, T(E.grass, 2));
  if (L.extra.includes('gilt')) for (let x = xa; x <= xb; x++) img.px(x, gTop - 3, T(E.gold, 3));
  return img;
}
