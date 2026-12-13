// The Chapel's large-piece kit: the Cloister's masonry painters plus Gothic ones: pointed arches, pinnacles with crockets,
// organ pipes, oak panelling, little statuettes with faces, wax and iron.
export * from '../cloister/_large_kit.mjs';
export * from './_scenery_kit.mjs';
import { mblock, fluted, capital } from '../cloister/_large_kit.mjs';
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, I, Wd, done, bx, cy, cH, ba, block, veins, moss, head, hand, WX, stamp, GLS, GLR, GLG, glass, lancet, glassSaint, cloth, rod, chainV, linen, taper, cup } from './_scenery_kit.mjs';
export const ST = E.stone;
// half width (px) of a pointed arch of total width w at row j, head height ap (0 at the apex), straight below
export const ptw = (j, w, ap) => (j < ap ? (w / 2) * (1 - ((ap - j - 0.5) / ap) ** 1.7) : w / 2);
// fill a pointed-arch window shape with colour fn(i, j) (i across, j down), x y the top-left, w h the size
export function pointed(img, x, y, w, h, fn, ap = w * 1.1) { for (let j = 0; j < h; j++) { const hw = ptw(j, w, ap); for (let i = 0; i < w; i++) if (Math.abs(i + 0.5 - w / 2) <= hw) { const c = fn(i, j, hw); if (c) img.px(x + i, y + j, c); } } }
// a stone arch moulding round a pointed opening: the opening x, y, w, h and the moulding thickness t; R ramp, b base tone
export function archMould(img, x, y, w, h, t = 3, R = M, b = 5, ap = w * 1.1) { for (let j = -t; j < h; j++) for (let i = -t; i < w + t; i++) { const inO = j >= 0 && Math.abs(i + 0.5 - w / 2) <= ptw(j, w, ap), inP = Math.abs(i + 0.5 - w / 2) <= ptw(j + t, w + 2 * t, ap + t); if (inO || !inP) continue;
  const edgeO = Math.abs(i + 0.5 - w / 2) <= ptw(j + 1, w, ap) && j + 1 >= 0 ? 0 : 1, outer = !(Math.abs(i + 0.5 - w / 2) <= ptw(j + t + (i > w / 2 ? 0 : 0) - 1, w + 2 * t, ap + t)) || j === -t;
  img.px(x + i, y + j, idx(R, b + (outer ? (i > w / 2 ? 2 : 1) : edgeO && j > -t + 0 ? -1 : i > w / 2 ? 1 : 0))); } }
// a pinnacle: a square shaft w wide from y to y+h with a pyramid spire of sp rows, crockets and a finial; cx the centre
export function pinnacle(img, cx, y, h, w = 8, sp = 18, R = M, b = 5) { const x0 = cx - (w >> 1);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x0 + i, y + sp + j, idx(R, b + (i < 1 ? -1 : i >= w - 2 ? 1 : 0) + (j === 0 ? 1 : 0) - (j > h - 2 ? 1 : 0)));
  for (let j = 0; j < sp; j++) { const hw = (w / 2) * (j / sp) + 0.5; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(cx + i, y + j, idx(R, b + (i >= 0 ? 1 : -1) + (j % 6 === 5 ? -1 : 0))); }
  for (let j = 4; j < sp - 2; j += 4) { img.px(cx - Math.round((w / 2) * (j / sp)) - 1, y + j, idx(R, b + 1)); img.px(cx + Math.round((w / 2) * (j / sp)), y + j, idx(R, b + 2)); }
  img.px(cx, y - 1, idx(R, b + 2)); img.px(cx - 1, y, idx(R, b + 1)); }
// an organ pipe seen from the front: body x, y, w, h in tin (pale), a cut-up mouth near the foot and a conical foot; returns nothing
export function pipe(img, x, y, w, h, o = {}) { const R = o.R || M, b = o.b ?? 5, foot = Math.max(3, Math.round(w * 0.9)), mh = Math.max(2, Math.round(w * 0.5));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; img.px(x + i, y + j, idx(R, b + (u > 0.72 ? 2 : u > 0.4 ? 1 : u < 0.18 ? -2 : 0) + (j === 0 ? 1 : 0)));
    }
  const my = y + h - foot - mh - 1; for (let i = 1; i < w - 1; i++) { img.px(x + i, my, idx(R, 1)); img.px(x + i, my + 1, idx(R, 7)); for (let j = 2; j < mh; j++) img.px(x + i, my + j, idx(R, 2)); }
  for (let j = 0; j < foot; j++) { const hw = Math.max(1, Math.round(((w - 2) / 2) * (1 - j / foot))); for (let i = -hw; i < hw; i++) img.px(x + (w >> 1) + i, y + h - foot + j, idx(R, b - 1 + (i >= 0 ? 1 : 0))); } }
// a small statue with a face for a niche: height h, robe tone R, a halo or hood by kind; cx centre, yb foot
export function statuette(img, cx, yb, h, R = M, b = 5, o = {}) { const hh = Math.max(5, Math.round(h * 0.22)), top = yb - h;
  for (let j = 0; j < h - hh; j++) { const v = j / (h - hh), hw = 2 + v * (h * 0.09) + (o.wide ? 1 : 0); for (let i = -Math.round(hw); i <= Math.round(hw); i++) img.px(cx + i, top + hh + 1 + j, idx(R, b + (i > hw * 0.3 ? 1 : i < -hw * 0.5 ? -1 : 0) + ((i + j) % 5 === 0 ? -1 : 0))); }
  for (let j = 0; j < hh; j++) for (let i = -2; i <= 2; i++) if (i * i + (j - hh / 2) * (j - hh / 2) * 1.4 < 7) img.px(cx + i, top + j, idx(R, b + (i > 0 ? 2 : 1))); img.px(cx + 1, top + (hh >> 1), idx(R, b - 3)); img.px(cx + 2, top + (hh >> 1) + 1, idx(R, b));
  if (o.halo) { for (let a = 0; a < 14; a++) img.px(cx + Math.round(Math.cos(a / 14 * Math.PI * 2) * (hh * 0.7)) - 0, top + Math.round(hh / 2 + Math.sin(a / 14 * Math.PI * 2) * (hh * 0.7)), BZ[4]); }
  if (o.mitre) for (let j = 0; j < 4; j++) for (let i = -2 + (j >> 1); i <= 2 - (j >> 1); i++) img.px(cx + i, top - 3 + j, idx(R, b + (i > 0 ? 2 : 0)));
  if (o.book) { block(img, cx + 3, top + hh + 5, 5, 6, R, b - 1); } }
// oak panelling: linenfold panels in rows, x y w h, panel pw x ph; frame in the darker oak
export function panelling(img, x, y, w, h, pw = 14, ph = 24, b = 3) { block(img, x, y, w, h, Wd, b - 1); for (let yy = y + 2; yy + ph <= y + h - 1; yy += ph + 2) for (let xx = x + 2; xx + pw <= x + w - 1; xx += pw + 2) linen(img, xx, yy, pw, ph, b); }
// oak boards with carved trefoil heads, a panel strip
export function trefoilStrip(img, x, y, w, R = Wd, b = 4) { for (let xx = x; xx + 8 <= x + w; xx += 8) { for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const hw = j < 2 ? 1.5 + j * 1.3 : 3 - (j - 2) * 0.9; if (Math.abs(i + 0.5 - 3) <= hw) img.px(xx + 1 + i, y + j, idx(R, b - 1 + (i > 3 ? 1 : 0))); } img.px(xx + 4, y + 1, idx(R, b + 2)); } }
export { Img, Shape, render, idx, hash, E, Z, M, BZ, G, I, Wd, done, bx, cy, cH, ba, block, mblock, fluted, capital, veins, moss, head, hand, WX, stamp, GLS, GLR, GLG, glass, lancet, glassSaint, cloth, rod, chainV, linen, taper, cup };
