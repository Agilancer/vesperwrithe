// The Bone Yards extras kit (the LARGE builder's): builds on the showpiece kit (_large_kit.mjs) for decals, trims, columns and lights.
// Decals are stains and growths laid over a wall or the ground: no outline, low contrast, clusters of 2..4 px placed where water runs, where
// spades cut, where frost lies. Trims, columns and lights are built things: the selective outline in ENV.earth[0].
export * from './_large_kit.mjs';
import { Img, outline, OL } from './_large_kit.mjs';
// an extra: a w x h picture painted by fn(img) (which may return flame points); o.ol false for a decal (no outline); o.anchor / o.flameAt
export function ex(k, title, at, w, h, fn, o = {}) { const { ol = true, flameAt, ...rest } = o;
  const paint = () => { const img = new Img(w, h); const r = fn(img); if (ol) outline(img, OL); return Array.isArray(r) && r.length ? { img, flames: r } : img; };
  const it = { k, title, at, layer: 'back', ...rest, paint };
  // a wall light mounted so its flame burns `flameAt` px over the floor: the baker crops empty rows, so the anchor carries the lift
  if (flameAt) { const r = paint(), im = r.img, b = im.bounds(), [, fy] = r.flames[0], footToFlame = b.y + b.h - 1 - fy, foot = flameAt - footToFlame; it.anchor = [Math.floor(b.w / 2), b.h + (foot - 48)]; }
  return it; }
