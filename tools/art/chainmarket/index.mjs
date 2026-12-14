// The Chainmarket art library (the market quarter of the City State of Phobos, id `chainmarket`; brief docs/briefs/art-chainmarket.md): seven groups, 282 pieces required. Nothing here is wired into the game;
// `node tools/art/arealib/bake.mjs chainmarket` writes it all to assets/chainmarket/ with a manifest.
// The directory name `chainmarket` clashes with nothing in tools/art (no chainmarket.mjs; the district painters live in tools/art/phobos/): the arealib tools import `../chainmarket/index.mjs` by explicit path.
//
//   group      count  module          each item
//   parallax    36    parallax.mjs    { k, title, paint() -> Img 512 wide, 160..256 tall, seamless left-right }  far / mid scrolling strips
//   surfaces    36    surfaces.mjs    { k, title, kind: 'wall'|'floor'|'ceiling'|'stair', paint() -> Img 64 x 64, seamless both ways }
//   plats       40    plats.mjs       { k, title, h, chain?, run(n) -> Img(16 n, h) }  ledge kinds, as tools/art/plats.mjs describes
//   bgobj       30    bgobj.mjs       { k, title, paint() -> Img (alpha, 120..400 wide, up to 360 tall), foot at bottom centre }  large background objects
//   scenery     80    scenery.mjs     { k, title, at: 'floor'|'wall'|'ceil', layer?: 'back'|'front', paint() -> Img (16..64 px) | { img, flames: [[x, y]] } }
//   large       12    large.mjs       { k, title, at, layer?, paint() -> Img (72..220 px) | { img, flames } }  the area's showpiece set pieces
//   extras      48    extras.mjs      24 decals, 12 trim, 6 columns/trunks, 6 lights (scenery format)
//
// A group module is `export const ITEMS = [ ... ]`. Keys are unique within the group and are the file names.
export const GROUPS = { parallax: 36, surfaces: 36, plats: 40, bgobj: 30, scenery: 80, large: 12, extras: 48 };
export async function load(group) {
  if (group === 'plats') { const m = await import('./plats.mjs'); return (m.default || (() => m.ITEMS))(); }
  const m = await import(`./${group}.mjs`); return m.ITEMS;
}
