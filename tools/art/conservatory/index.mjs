// Thorn Conservatory's art library (key 'conservatory', tier M: 170 pieces; docs/briefs/area-art-builders.md TIERED COUNTS, docs/briefs/art-conservatory.md).
// Nothing here is wired into the game; `node tools/art/arealib/bake.mjs conservatory` writes it to assets/conservatory/ with a manifest.
//
//   group      count  each item (format: docs/briefs/area-art-run.md)
//   parallax    22    { k, title, paint() -> Img 512 wide, 160..256 tall, seamless left-right }
//   surfaces    25    { k, title, kind: 'wall'|'floor'|'ceiling'|'stair', paint() -> Img 64 (or 128) square, seamless both ways }
//   plats       18    { k, title, h, chain?, run(n) -> Img(16 n, h) }
//   bgobj       13    { k, title, paint() -> Img (alpha, 100..420 wide, up to 360 tall), foot at bottom centre }
//   scenery     60    { k, title, at: 'floor'|'wall'|'ceil', layer?: 'back'|'front', paint() -> Img | { img, flames } }
//   large        9    the showpiece set pieces (scenery format), 64..224 px
//   extras      23    decals, trims, columns, light fixtures (scenery format)
//
// Each group module collects the part files `_<group>_<name>.mjs` of this folder (each `export const ITEMS = [...]`).
export const GROUPS = { parallax: 22, surfaces: 25, plats: 18, bgobj: 13, scenery: 60, large: 9, extras: 23 };
export async function load(group) {
  if (group === 'plats') { const m = await import('./plats.mjs'); return (m.default || (() => m.ITEMS))(); }
  const m = await import(`./${group}.mjs`); return m.ITEMS;
}
