// Lays the skeleton of a new area library: tools/art/<area>/index.mjs with the tier's counts, one module per group that
// collects every part file `_<group>_<name>.mjs` in the folder (sorted by name; names containing "kit" are skipped), and an
// empty scenes.mjs. Builders then write only part files and kits (docs/briefs/area-art-run.md).
//   node tools/art/arealib/skeleton.mjs <area> <S|M|L> "<title>" [chainRamp=iron]
// Tier S 140, M 170, L 190 (docs/briefs/area-art-builders.md, TIERED COUNTS). An existing file is never overwritten.
import fs from 'node:fs';
const [area, tier, title = area, chain = 'iron'] = process.argv.slice(2);
const TIERS = {
  S: { parallax: 18, surfaces: 22, plats: 14, bgobj: 10, scenery: 48, large: 7, extras: 21 },
  M: { parallax: 22, surfaces: 25, plats: 18, bgobj: 13, scenery: 60, large: 9, extras: 23 },
  L: { parallax: 26, surfaces: 26, plats: 20, bgobj: 15, scenery: 65, large: 12, extras: 26 },
};
const G = TIERS[tier]; if (!area || !G) { console.error('usage: skeleton.mjs <area> <S|M|L> "<title>" [chainRamp]'); process.exit(1); }
const dir = `tools/art/${area}`, total = Object.values(G).reduce((a, b) => a + b, 0); fs.mkdirSync(dir, { recursive: true });
const put = (f, s) => { const p = `${dir}/${f}`; if (fs.existsSync(p)) { console.log('kept', p); return; } fs.writeFileSync(p, s); console.log('wrote', p); };
put('index.mjs', `// ${title}'s art library (key '${area}', tier ${tier}: ${total} pieces; docs/briefs/area-art-builders.md TIERED COUNTS, docs/briefs/art-${area}.md).
// Nothing here is wired into the game; \`node tools/art/arealib/bake.mjs ${area}\` writes it to assets/${area}/ with a manifest.
//
//   group      count  each item (format: docs/briefs/area-art-run.md)
//   parallax    ${String(G.parallax).padStart(2)}    { k, title, paint() -> Img 512 wide, 160..256 tall, seamless left-right }
//   surfaces    ${String(G.surfaces).padStart(2)}    { k, title, kind: 'wall'|'floor'|'ceiling'|'stair', paint() -> Img 64 (or 128) square, seamless both ways }
//   plats       ${String(G.plats).padStart(2)}    { k, title, h, chain?, run(n) -> Img(16 n, h) }
//   bgobj       ${String(G.bgobj).padStart(2)}    { k, title, paint() -> Img (alpha, 100..420 wide, up to 360 tall), foot at bottom centre }
//   scenery     ${String(G.scenery).padStart(2)}    { k, title, at: 'floor'|'wall'|'ceil', layer?: 'back'|'front', paint() -> Img | { img, flames } }
//   large       ${String(G.large).padStart(2)}    the showpiece set pieces (scenery format), 64..224 px
//   extras      ${String(G.extras).padStart(2)}    decals, trims, columns, light fixtures (scenery format)
//
// Each group module collects the part files \`_<group>_<name>.mjs\` of this folder (each \`export const ITEMS = [...]\`).
export const GROUPS = ${JSON.stringify(G).replace(/"/g, '').replace(/,/g, ', ').replace(/:/g, ': ').replace('{', '{ ').replace('}', ' }')};
export async function load(group) {
  if (group === 'plats') { const m = await import('./plats.mjs'); return (m.default || (() => m.ITEMS))(); }
  const m = await import(\`./\${group}.mjs\`); return m.ITEMS;
}
`);
const collect = (g) => `// ${area}: the ${g} group, collected from the part files _${g}_<name>.mjs of this folder (rosters in the parts).
import fs from 'node:fs';
const here = new URL('.', import.meta.url), parts = [];
for (const f of fs.readdirSync(here).filter((f) => /^_${g}_[a-z0-9_]+\\.mjs$/.test(f) && !f.includes('kit')).sort()) parts.push(...((await import(new URL(f, here))).ITEMS || []));
export const ITEMS = parts;
`;
for (const g of Object.keys(G)) put(`${g}.mjs`, g === 'plats' ? collect(g) + `import { ENV } from '../palette.mjs';\nexport const chain = ENV.${chain};\nexport default () => parts;\n` : collect(g));
put('scenes.mjs', `// Hand-composed ${title} scenes (node tools/art/arealib/mock.mjs ${area} <out> scenes). Format in tools/art/arealib/mock.mjs.\nexport const SCENES = [];\n`);
