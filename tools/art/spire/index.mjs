// The Throne Spire's art library (key 'spire', tier L: 190 pieces; docs/briefs/area-art-builders.md TIERED COUNTS, docs/briefs/art-spire.md).
// Nothing here is wired into the game; `node tools/art/arealib/bake.mjs spire` writes it to assets/spire/ with a manifest.
//
//   group      count  each item (format: docs/briefs/area-art-run.md)
//   parallax    26    { k, title, paint() -> Img 512 wide, 160..256 tall, seamless left-right }
//   surfaces    26    { k, title, kind: 'wall'|'floor'|'ceiling'|'stair', paint() -> Img 64 (or 128) square, seamless both ways }
//   plats       20    { k, title, h, chain?, run(n) -> Img(16 n, h) }
//   bgobj       15    { k, title, paint() -> Img (alpha, 100..420 wide, up to 360 tall), foot at bottom centre }
//   scenery     65    { k, title, at: 'floor'|'wall'|'ceil', layer?: 'back'|'front', paint() -> Img | { img, flames } }
//   large       12    the showpiece set pieces (scenery format), 64..224 px
//   extras      26    decals, trims, columns, light fixtures (scenery format)
//
// Each group module collects the part files `_<group>_<name>.mjs` of this folder (each `export const ITEMS = [...]`).
export const GROUPS = { parallax: 26, surfaces: 26, plats: 20, bgobj: 15, scenery: 65, large: 12, extras: 26 };
export async function load(group) {
  if (group === 'plats') { const m = await import('./plats.mjs'); return (m.default || (() => m.ITEMS))(); }
  const m = await import(`./${group}.mjs`); return m.ITEMS;
}
