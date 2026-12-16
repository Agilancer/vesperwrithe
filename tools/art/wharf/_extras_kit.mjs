// The Drowned Wharf's extras kit: everything of the showpiece kit (_large_kit.mjs: tar, rope, chain, iron, barnacles, weed, water, quay
// stone) plus the item maker. Decals are opaque clusters of master-ramp colour (no alpha blends), level where water made them.
export * from './_large_kit.mjs';
import { Img, outline, OL } from './_large_kit.mjs';
// an item: a w x h picture painted by fn(img) (which may return a list of flame points); the selective outline unless o.ol === false.
// Under 8 px tall it is set on the foot of an 8 px strip.
export const D = (k, title, at, w, h, fn, o = {}) => ({ k, title, at, layer: o.layer || 'back', ...(o.anchor ? { anchor: o.anchor } : {}), paint: () => {
  const img = new Img(w, h), r = fn(img); if (o.ol !== false) outline(img, OL, o.olo || {});
  let out = img; if (h < 8) { out = new Img(w, 8); out.blit(img, 0, 8 - h); if (Array.isArray(r)) r.forEach((p) => { p[1] += 8 - h; }); }
  return Array.isArray(r) ? { img: out, flames: r } : out; } });
