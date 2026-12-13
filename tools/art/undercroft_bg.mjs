// The Undercroft's ten backdrops (640 x 360 each, the game's logical screen): painted whole, flat and 2D, no hero, no floor
// the hero stands on beyond a dark band at the foot (the tile layer draws that). Preview / bake:
//   node tools/art/undercroft_bg.mjs outDir [name ...]
import * as A from './undercroft_bg_a.mjs';
let B = {}; try { B = await import('./undercroft_bg_b.mjs'); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
export const BACKDROPS = [
  ['arcade', "The Vintner's Arcade", A.arcade], ['cistern', 'The Cistern Crossing', A.cistern], ['larder', 'The Larder Gallery', A.larder],
  ['loft', "The Cooper's Loft", A.loft], ['stair', 'The Stair Down', A.stair],
  ...(B.grain ? [['grain', 'The Grain Vault', B.grain], ['well', 'The Well Chamber', B.well], ['breach', 'The Breach', B.breach], ['arches', 'The Corridor of Arches', B.arches], ['presshall', 'The Press Hall', B.presshall]] : []),
];
if (import.meta.url === `file://${process.argv[1]}`) {
  const [out = '/tmp/uc_bg', ...only] = process.argv.slice(2);
  for (const [k, title, fn] of BACKDROPS) if (!only.length || only.includes(k)) { fn().save(`${out}/${k}.png`); console.log('wrote', k, title); }
}
