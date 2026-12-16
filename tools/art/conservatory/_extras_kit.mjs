// Thorn Conservatory extras kit: everything of the showpiece kit (_large_kit.mjs: white iron flaking, old glass, briar canes and leaves,
// terracotta, slate, deal, lead, brass, pipes, fire) plus the item maker, a ragged-blob brush and the header-bond brick of the flues.
// Decals carry no outline (they are marks in the wall or on the floor, not stickers).
export * from './_large_kit.mjs';
import { Img, outline, OL, hash, idx, FS, SL } from './_large_kit.mjs';

// an item: a w x h picture painted by fn(img) (which may return a list of flame points); the selective outline unless o.ol === false.
// Paint queued on img._post (fire, decals over a piece) goes on after the outline.
export const D = (k, title, at, w, h, fn, o = {}) => { const paint = () => {
  const img = new Img(w, h), r = fn(img); if (o.ol !== false) outline(img, OL, o.olo || {}); for (const f of img._post || []) f();
  return Array.isArray(r) && r.length ? { img, flames: r } : img; };
  return { k, title, at, layer: o.layer || 'back', paint }; };

// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }

// the conservatory's flue brick: header bond (5 px headers in 4 px courses), weathered dark, one in four a flared slate-blue header
export function headerBond(img, x, y, w, h, seed = 3) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const course = Math.floor(j / 4), bx = (i + (course % 2) * 3) % 5, brick = Math.floor((i + (course % 2) * 3) / 5), hv = hash(brick, course, seed);
  if (j % 4 === 3 || bx === 0) { img.px(x + i, y + j, FS[1]); continue; } let R = FS, t = 1; if (hv > 0.7) { R = SL; t = 2; } else if (hv < 0.3) t = 0; if (j % 4 === 0) t += 1; if (bx === 4 && hv > 0.5) t += 1; img.px(x + i, y + j, idx(R, t)); } }
