// The Cloister's art library (castle area, id 'cloister'): seven groups, 282 pieces required (GROUPS below; the split within
// each group is in docs/briefs/area-art-builders.md). The game paints the Cloister's rooms from it (src/areas/cloister.js, src/areakit.js);
// `node tools/art/arealib/bake.mjs cloister` writes it all to assets/cloister/ with a manifest (docs/CLOISTER_ART.md).
//
//   group      count  module          each item
//   parallax    36    parallax.mjs    { k, title, paint() -> Img 512 wide, 160..256 tall, seamless left-right }  far / mid scrolling strips
//   surfaces    36    surfaces.mjs    { k, title, kind: 'wall'|'floor'|'ceiling'|'stair', paint() -> Img 64, 128 or 256 square, seamless both ways }
//   plats       40    plats.mjs       { k, title, h, chain?, run(n) -> Img(16 n, h) }  ledge kinds, as tools/art/plats.mjs describes
//   bgobj       30    bgobj.mjs       { k, title, paint() -> Img (alpha, 100..420 wide, up to 360 tall), foot at bottom centre }  large background objects
//   scenery     80    scenery.mjs     { k, title, at: 'floor'|'wall'|'ceil', layer?: 'back'|'front', paint() -> Img (8..72 px) | { img, flames: [[x, y]] } }
//   large       12    large.mjs       { k, title, at, layer?, paint() -> Img (60..230 px) | { img, flames } }  the area's showpiece set pieces
//   extras      48    extras.mjs      as scenery: 24 decals, 12 edge and trim pieces, 6 columns and pillars, 6 light fixtures
//
// A group module is `export const ITEMS = [ ... ]`. Keys are unique within the group and are the file names.
export const GROUPS = { parallax: 36, surfaces: 36, plats: 40, bgobj: 30, scenery: 80, large: 12, extras: 48 };
export async function load(group) {
  if (group === 'plats') { const m = await import('./plats.mjs'); return (m.default || (() => m.ITEMS))(); }
  const m = await import(`./${group}.mjs`); return m.ITEMS;
}
