// Bakes ONE lord's arena pieces, and nothing else, into assets/<area>/arena/ and the `arena` group of assets/<area>/manifest.json.
//   cd <your worktree>; node "<this folder>/bake_arena.mjs" <area>
// It reads tools/art/<area>/arena.mjs (`export const ITEMS = [{ k, title, at?, layer?, kind?, paint() -> Img with .box }]`; the worked example
// is tools/art/barbican/arena.mjs). WHY IT EXISTS: `tools/art/arealib/bake.mjs <area>` empties assets/<area> first and writes only the groups
// named in the area's index.mjs. `arena` is not one of them, so that command would DELETE every arena piece.
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const area = process.argv[2], from = (p) => import(pathToFileURL(path.resolve(p)).href); if (!area) throw new Error('name the area');
const { ITEMS } = await from(`tools/art/${area}/arena.mjs`), { audit } = await from('tools/art/bosses/_forge.mjs');
const mf = `assets/${area}/manifest.json`, m = JSON.parse(fs.readFileSync(mf, 'utf8')); m.groups.arena = {}; fs.mkdirSync(`assets/${area}/arena`, { recursive: true });
for (const it of ITEMS) {
  const im = it.paint(), a = audit(im), b = im.box; im.save(`assets/${area}/arena/${it.k}.png`);
  const e = { title: it.title, w: im.w, h: im.h }; for (const k of ['at', 'layer', 'kind']) if (it[k]) e[k] = it[k]; m.groups.arena[it.k] = e;
  console.log(it.k, im.w, im.h, b ? `x ${b.x + (b.w >> 1)} foot ${b.y + b.h}` : '', 'off the ramps', a.off, 'orphan pixels', a.orphan);
}
fs.writeFileSync(mf, JSON.stringify(m, null, 1));
