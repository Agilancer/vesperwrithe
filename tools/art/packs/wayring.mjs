// The Wayrings' packs (painter: tools/art/wayring.mjs; drawn by src/shrines.js): `wayring` the castle's and the city's,
// `wayring_town` Bellmourn's, `wayring_woods` the Gallowswood's, and `wayfx`, the signs and chips they share. All lazy:
// a room asks for its own land's as he comes in.
import { Atlas } from '../px.mjs';
import { wayFrames, fxFrames } from '../wayring.mjs';
const pack = (name, frames) => { const atlas = new Atlas(512); for (const f of frames) atlas.add(f.name, f.img, { ox: f.ox, oy: f.oy }); return { name, atlas, meta: {} }; };
export function bakePack({ filter = '' } = {}) {
  const want = (n) => !filter || n.includes(filter) || 'wayring.mjs'.includes(filter);
  return [['wayring', () => wayFrames('castle')], ['wayring_town', () => wayFrames('town')], ['wayring_woods', () => wayFrames('woods')], ['wayfx', fxFrames]].filter(([n]) => want(n)).map(([n, f]) => pack(n, f())); }
