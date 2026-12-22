// The Gallowswood's pictures, put together: a base tileset for the open wood ('woods': the earths and what their edges
// wear, the wild plants, the logs and banks, the light in the air), one for the burrows ('woodsc'), and one for each of its
// six countries (woods1-6: its trees and what stands in it). Who paints what:
//   woods_soil    the earths, turf, cut faces, what is buried        woods_lay      plants, fallen trunks, stones, roots
//   woods_grove   boles, limbs, crowns and whole trees               woods_species  how each kind of tree grows
//   woods_built   what was set up by hand, and its ruins             woods_works    the relief those are carved with
//   woods_water   the rivers' banks and beds                         woods_air      moonlight, firelight, mist
//   woods_vista   the far country, woods_distance the moons          woods_forge    limbs, leaves, light, tidying
// Bake with node tools/bake_woods.mjs [sky|tiles]; the rooms are laid in src/woods.js.
import { wavedAll, checkCloth } from './cloth.mjs';
import { BUILT } from './woods_built.mjs';
import { WATER } from './woods_water.mjs';
import { AIR } from './woods_air.mjs';
import { Img, Atlas } from './px.mjs';
import { EA, GR, ST, RT, FLAME, MN, E } from './woods_kit.mjs';
import { lipTile, dimmed, burrowFloor } from './woods_ground.mjs';
import * as SOIL from './woods_soil.mjs';
import { GROVE, ledgeTiles } from './woods_grove.mjs';
import { LAY, LOGS, ROOFROOTS } from './woods_lay.mjs';
import { smoke } from './smoke.mjs';
export { bakeWoodsSky, skyMeta } from './woods_sky.mjs';

const hex = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
const put = (a, name, img, ox = 0, oy = 0) => { a.items.push({ name, img, ox, oy, meta: {} }); };
const addAll = (a, pics) => { for (const [k, f] of Object.entries(pics)) { const r = typeof f === 'function' ? f() : f; a.add(k, r[0], { ox: r[1], oy: r[2] }); } };
// single edge tiles (what the room editor sets of this tileset in another land; in the wood itself the strips cover them)
function edges(cave) {
  let eN = new Img(16, 16); const eS = new Img(16, 16), eW = new Img(16, 16), eE = new Img(16, 16);
  if (!cave) eN = lipTile('c', 0);
  else eN = burrowFloor();
  for (let x = 0; x < 16; x++) { eS.px(x, 15, EA[0]); eS.px(x, 14, EA[1]); }
  if (cave) for (const [x, h] of [[3, 3], [4, 2], [10, 4], [11, 2]]) for (let j = 0; j < h; j++) eS.px(x, 13 - j + h, RT[1]);   // (out of doors the roots under an overhang are pictures of their own: rootHang)
  for (let y = 0; y < 16; y++) { eW.px(0, y, EA[0]); eW.px(1, y, EA[1]); eE.px(15, y, EA[4]); eE.px(14, y, EA[3]); }
  const cNW = new Img(16, 16), cNE = new Img(16, 16), cSW = new Img(16, 16), cSE = new Img(16, 16);
  if (cave) { for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) { const c = eN.get(x, y); if (c >>> 24) cNW.px(x, y, c); const c2 = eN.get(15 - x, y); if (c2 >>> 24) cNE.px(15 - x, y, c2); } cNE.px(15, 0, ST[5]); }
  for (let x = 0; x < 3; x++) { cSW.px(x, 15, EA[0]); cSE.px(15 - x, 15, EA[0]); }
  return { eN, eS, eW, eE, cNW, cNE, cSW, cSE };
}
const verges = (a, kinds, lips) => { for (const k of kinds) { put(a, 'roof_' + k, SOIL.under(k), 0, 18); for (const d of ['E', 'W']) put(a, 'cut' + d + '_' + k, SOIL.face(k, d), d === 'E' ? 20 : 8, 0); }
  for (const s of lips) { put(a, 'turf_' + s, SOIL.turf(s), 0, SOIL.G); if (s < 'h') for (const d of ['E', 'W']) { put(a, 'brow' + d + '_' + s, SOIL.brow(s, d), 12, 8); const n = SOIL.nook(s, d); if (n) put(a, 'nook' + d + '_' + s, n, 15, 26); } } };
function baseSet(a, cave) {
  put(a, 'fill', SOIL.fill(cave ? 1 : 0)); put(a, 'back', cave ? dimmed(SOIL.fill(1), 2) : new Img(16, 16));
  const e = edges(cave); for (const k of ['eN', 'eS', 'eW', 'eE', 'cNW', 'cNE', 'cSW', 'cSE']) put(a, k, e[k], 0, k === 'eN' && !cave ? 8 : 0);   // (what the room editor sets of this tileset in another land: single tiles)
  for (const [st, sx] of cave ? [[3, '']] : [[1, ''], [4, 'd'], [5, 'e'], [6, 'f']]) for (const [k, im] of Object.entries(ledgeTiles(st))) put(a, k + sx, im);
  for (const rise of [true, false]) { const im = new Img(16, 16); for (let x = 0; x < 16; x++) { const top = rise ? 15 - x : x; for (let y = top; y < 16; y++) im.px(x, y, y - top < 2 ? (cave ? ST[3] : GR[4]) : EA[1]); } put(a, rise ? 'up' : 'dn', im); }
  if (cave) { verges(a, [1], ['h', 's']); return; }
  for (const k of [1, 2, 'rock', 'char']) put(a, 'fill' + k, SOIL.fill(k));
  verges(a, [0, 1, 2, 'rock', 'char'], SOIL.SUFFIX);
}
export function bakeWoods() {
  const out = {};
  for (const [id, cave] of [['woods', false], ['woodsc', true]]) {
    const a = new Atlas(1024); baseSet(a, cave); addAll(a, cave ? { ...ROOFROOTS, ...BUILT.c(), ...Object.fromEntries(['ec0', 'ec1', 'ec2', 'ec3', 'er1', 'er2'].map((k) => [k, SOIL.BURIED[k]])) } : { ...AIR, ...LAY }); checkCloth(a);
    out[id] = { atlas: a, meta: { lazy: true, outdoor: !cave, fog: hex(cave ? EA[0] : E.sky[1]), lit: hex(cave ? FLAME[3] : MN[2]), feats: 0, hangs: 0 } };
  }
  // (what waves is cut out of its picture: tools/art/cloth.mjs)
  for (const n of ['1', '2', '3', '4', '5', '6']) { const a = new Atlas(1024); wavedAll(a, () => ({ ...BUILT[n](), ...GROVE[n](), ...(WATER[n] || {}), ...(LOGS[n] || {}), ...(n === '3' ? ROOFROOTS : {}), ...(n === '6' ? smoke(E.hall) : {}) })); checkCloth(a); out['woods' + n] = { atlas: a, meta: { lazy: true } }; }
  return out;
}
