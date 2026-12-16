// The Castle Approach's art library (key 'approach', tier S: 140 pieces; docs/briefs/area-art-builders.md TIERED COUNTS, docs/briefs/art-approach.md).
// Nothing here is wired into the game; `node tools/art/arealib/bake.mjs approach` writes it to assets/approach/ with a manifest.
//
//   group      count  each item (format: docs/briefs/area-art-run.md)
//   parallax    18    { k, title, paint() -> Img 512 wide, 160..256 tall, seamless left-right }
//   surfaces    22    { k, title, kind: 'wall'|'floor'|'ceiling'|'stair', paint() -> Img 64 (or 128) square, seamless both ways }
//   plats       14    { k, title, h, chain?, run(n) -> Img(16 n, h) }
//   bgobj       10    { k, title, paint() -> Img (alpha, 100..420 wide, up to 360 tall), foot at bottom centre }
//   scenery     48    { k, title, at: 'floor'|'wall'|'ceil', layer?: 'back'|'front', paint() -> Img | { img, flames } }
//   large        7    the showpiece set pieces (scenery format), 64..224 px
//   extras      21    decals, trims, columns, light fixtures (scenery format)
//
// Each group module collects the part files `_<group>_<name>.mjs` of this folder (each `export const ITEMS = [...]`).
export const GROUPS = { parallax: 18, surfaces: 22, plats: 14, bgobj: 10, scenery: 48, large: 7, extras: 21 };
export async function load(group) {
  if (group === 'plats') { const m = await import('./plats.mjs'); return (m.default || (() => m.ITEMS))(); }
  const m = await import(`./${group}.mjs`); return m.ITEMS;
}
