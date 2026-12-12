// The kit for an area's props: tools/art/deco/<theme>.mjs (the theme is the area's id: cloister, chapel...) does
//
//   import { decoPack } from './_kit.mjs';
//   export const bake = () => decoPack([
//     { k: 'urn', at: 'floor', paint: () => img },                 // stands on the floor, anchored at the middle of its foot
//     { k: 'plaque', at: 'wall', paint: ... },                     // on the back wall, its foot two to six rows over a floor
//     { k: 'lamp', at: 'ceil', paint: ..., flame: [[0, 30]] },     // hangs from a vault, anchored at the middle of its top
//     { k: 'rubble', at: 'floor', layer: 'front', paint: ... },    // drawn over the hero: keep it low
//   ], { density: { floor: 4, wall: 3, ceil: 2, front: 1 } });
//
// paint() returns an Img (tools/art/px.mjs) painted from the master ramps (tools/art/palette.mjs) by the rules of
// docs/ART_BIBLE.md (paint() may instead return { img, flames: [[x, y]] }, each flame's foot in the image's own pixels).
// weight (default 1) makes a prop more or less common; flame: [[dx, dy]] puts a burning flame (the game's own, animated,
// with its glow) at dx, dy px from the anchor, at the foot of the flame. lift: [min, max] (a wall prop) the rows its
// foot may stand over the floor (default [2, 6]). src/world.js placeDeco
// decides where each prop goes in a room, the same way every visit, and never in a doorway, a liquid, a gate, over a
// candle, chest or stone, over another prop, or (a hanging prop) lower than six rows over the floor under it.
// Preview every prop of one area: node tools/art/deco/_kit.mjs <theme> [out.png]
import { Atlas, Img } from '../px.mjs';

export function decoPack(list, o = {}) {
  const atlas = new Atlas(1024), props = [];
  for (const p of list) {
    const r = p.paint(), img = r.img || r, at = p.at || 'floor', ox = p.ox ?? Math.floor(img.w / 2), oy = p.oy ?? (at === 'ceil' ? 0 : img.h);
    const flame = p.flame || (r.flames && r.flames.map(([x, y]) => [x - ox, y - oy]));   // paint() may hand back { img, flames: [[x, y]] } in its own pixels
    atlas.add(p.k, img, { ox, oy });
    props.push({ k: p.k, at, layer: p.layer || 'back', weight: p.weight ?? 1, ...(flame && flame.length ? { flame } : {}), ...(p.lift ? { lift: p.lift } : {}), ...(p.where ? { where: p.where } : {}) });
  }
  return { atlas, meta: { props, ...(o.density ? { density: o.density } : {}) } };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const th = process.argv[2], m = await import(`./${th}.mjs`), { atlas } = await m.bake(), b = atlas.build(), S = 3;
  const out = new Img(b.img.w * S, b.img.h * S);
  for (let y = 0; y < b.img.h; y++) for (let x = 0; x < b.img.w; x++) { const c = b.img.get(x, y); if (c >>> 24) out.rect(x * S, y * S, S, S, c); }
  out.save(process.argv[3] || `/tmp/deco_${th}.png`); console.log('wrote', process.argv[3] || `/tmp/deco_${th}.png`, Object.keys(b.frames).length, 'props');
}
