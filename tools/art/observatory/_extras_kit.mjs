import { bench, prop } from './_scenery_kit.mjs';
// Weathering is painted directly on a wall, without a sticker outline.
export function extra(k, title, w, h, at, draw) {
  if (at !== 'decal') return prop(k, title, w, h, at, draw);
  return {
    k,
    title,
    at: 'wall',
    paint() {
      const s = bench(k, w, h);
      draw(s);
      return s.img;
    },
  };
}
