// Mages' Rise extras kit: everything of the showpiece kit (_large_kit.mjs: ward-stone, ablaq, glyphs, ward-nails, crystal, bells, chain,
// cold fire, oak, cloth) plus the item maker and a ragged-blob brush. Decals carry no outline (they are marks in the wall, not stickers).
export * from './_large_kit.mjs';
import { Img, outline, OL, hash, dn1 } from './_large_kit.mjs';
// an item: a w x h picture painted by fn(img) (which may return a list of flame points); the selective outline unless o.ol === false.
// Under 8 px tall it is set on the foot of an 8 px strip.
export const D = (k, title, at, w, h, fn, o = {}) => { const paint = () => {
  const img = new Img(w, h), r = fn(img);
  if (o.dim) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = img.get(x, y); if (c && o.dim.some((R) => R.includes(c))) img.px(x, y, dn1(c, o.dimBy ?? 1)); }
  if (o.ol !== false) outline(img, OL, o.olo || {}); for (const f of img._post || []) f();
  let out = img; if (h < 8) { out = new Img(w, 8); out.blit(img, 0, 8 - h); if (Array.isArray(r)) r.forEach((p) => { p[1] += 8 - h; }); }
  return Array.isArray(r) && r.length ? { img: out, flames: r } : out; };
  const it = { k, title, at, layer: o.layer || 'back', paint };
  // a wall piece lifted: anchor = [middle, h + lift] of the baked (cropped) picture, so its foot sits `lift` px over the default mount (48)
  if (o.lift != null) Object.defineProperty(it, 'anchor', { enumerable: true, get() { const r = paint(), im = r.img || r, b = im.bounds(); return [Math.floor(b.w / 2), b.h + o.lift]; } });
  return it; };
// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
