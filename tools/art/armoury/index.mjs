// The Armoury's art library (castle area 10, the garrison's hall and forge): six groups, 145 pieces required (the Armoury has 50 large pieces from before the count was set to 5). Nothing here is
// wired into the game; `node tools/art/arealib/bake.mjs armoury` writes it all to assets/armoury/ with a manifest (docs/ARMOURY_ART.md).
//
//   group      count  module          each item
//   parallax    30    parallax.mjs    { k, title, paint() -> Img 512 wide, 160..256 tall, seamless left-right }  far / mid scrolling strips
//   surfaces    30    surfaces.mjs    { k, title, kind: 'wall'|'floor'|'ceiling'|'stair', paint() -> Img 64 x 64, seamless both ways }
//   plats       30    plats.mjs       { k, title, h, chain?, run(n) -> Img(16 n, h) }  ledge kinds, as tools/art/plats.mjs describes
//   bgobj       30    bgobj.mjs       { k, title, paint() -> Img (alpha, 120..400 wide, up to 360 tall), foot at bottom centre }  large background objects
//   scenery     50    scenery.mjs     { k, title, at: 'floor'|'wall'|'ceil', layer?: 'back'|'front', paint() -> Img (16..64 px) | { img, flames: [[x, y]] } }
//   large        5    large.mjs       { k, title, at, layer?, paint() -> Img (72..220 px) | { img, flames } }  the area's five showpiece set pieces
//
// A group module is `export const ITEMS = [ ... ]`. Keys are unique within the group and are the file names.
export const GROUPS = { parallax: 30, surfaces: 30, plats: 30, bgobj: 30, scenery: 50, large: 5, extras: 22 };
export async function load(group) {
  if (group === 'plats') { const m = await import('./plats.mjs'); return (m.default || (() => m.ITEMS))(); }
  const m = await import(`./${group}.mjs`); return m.ITEMS;
}
