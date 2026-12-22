// The Capstan Bull's arena, the winch-house of the city gate: pieces painted for that one room (docs/LEVEL_DESIGN.md rooms
// `arena_barbican` and `barbican_c`) and laid by DRESS.boss in src/areas/barbican.js. Each painter works in room px on a
// canvas the size of the room (1280 x 400) and the piece is cut out of it; `box` is where it was cut, so it goes back to
// the same place: its middle at box.x + (w >> 1), its foot at box.y + h (node tools/art/barbican/arena.mjs prints them).
// _arena_kit (stone, wear, lamplight), _arena_wall (wall, paving), _arena_capstan (the engine, its chain), _arena_dress
// (the gate's back, weights, banners, yoke, bars, lantern, candle irons and their light, vault, end walls).
import * as W from './_arena_wall.mjs';
import * as C from './_arena_capstan.mjs';
import * as D from './_arena_dress.mjs';
import { Img } from '../px.mjs';
const cutOut = (img) => { const b = img.bounds(); return Object.assign(img.crop(b.x, b.y, b.w, b.h), { box: b }); };
const boxed = (paint) => () => cutOut(paint()), placed = (paint, x, y) => () => { const img = paint(); return Object.assign(img, { box: { x, y, w: img.w, h: img.h } }); };
// a pool of light is cut to the same box whatever its shape, so its place in src/areas/barbican.js (POOL) holds
let P = null; const pool = (i, k) => () => { P ||= D.pools(); const q = P[i], im = q.layers[k], [w, h, y] = k === 'back' ? [88, 92, 276] : [64, 8, 368], x = D.IRONS[i] - (w >> 1), o = new Img(w, h); o.blit(im, q.x - x, q.y - y); const b = im.bounds(); if (q.x + b.x < x || q.y + b.y < y || q.x + b.x + b.w > x + w || q.y + b.y + b.h > y + h) throw new Error('arena: a pool outgrows its box'); return Object.assign(o, { box: { x, y, w, h } }); };
export const ITEMS = [
  { k: 'wall', title: 'The winch-house: its back wall whole, block by block; the gate\'s mouth, the engine arch, seven piers, the weights\' shafts, a blocked door, the trough, the tally, the loop on the night, and the track of the beast along its foot', at: 'wall', paint: placed(W.wall, 16, 32) },
  { k: 'floor', title: 'The winch-house: its paving whole, dished and cupped where he has walked round the capstan', at: 'floor', layer: 'mid', paint: placed(W.floor, 0, 368) },
  { k: 'capstan', title: 'The great capstan: the drum with the gate\'s chain on it, its axle, head, barrel, pawl rim and bed; the yoke-bar torn out of its hole', at: 'floor', paint: boxed(C.capstan) },
  { k: 'haul_chain', title: 'The gate\'s chain on its way from the drum: two iron sheaves on brackets, and the throat in the gate\'s pier where it goes in', at: 'wall', paint: boxed(C.haulChain) },
  { k: 'gate', title: 'The back of the city gate: the bridge\'s leaf on end in its mouth, the night over it, its two sheaves and chains, and the holes his horns have made', at: 'wall', paint: boxed(D.gate) },
  { k: 'weight_w', title: 'A counterweight of the gate: a bound stone on its chain, in the west shaft', at: 'wall', paint: boxed(() => D.weight(0)) },
  { k: 'weight_e', title: 'A counterweight of the gate: a bound stone on its chain, in the east shaft', at: 'wall', paint: boxed(() => D.weight(1)) },
  { k: 'war_banner', title: 'The banner of the breach: gold on blood red, the V under its crown, torn and scorched, hung still from a rod between two wall irons', at: 'wall', paint: boxed(D.warBanner) },
  { k: 'house_banner', title: 'The household\'s banner: dull gold on black iron, whole, hung still from a rod between two wall irons', at: 'wall', paint: boxed(D.houseBanner) },
  { k: 'yoke', title: 'The yoke of the beast before him, cracked through, on two pegs; one bow left in it', at: 'wall', paint: boxed(D.yoke) },
  { k: 'bar_rack', title: 'Spare bars for the capstan, on end in an iron stall; one place is empty', at: 'floor', paint: boxed(D.rack) },
  { k: 'lantern', title: 'The winch crew\'s lantern, iron and horn, burning low on the flags', at: 'floor', paint: boxed(D.lantern) },
  { k: 'pricket', title: 'A smith\'s pricket: a wrought stem on three feet, two candles on a cross-bar (the flames are the room\'s own candles)', at: 'floor', paint: boxed(() => D.pricket(D.IRONS[0])) },
  { k: 'soffit', title: 'The winch-house: the vault\'s edge over it, the piers\' ribs and two iron ties', at: 'top', layer: 'mid', paint: placed(D.soffit, 0, 0) },
  { k: 'end_w', title: 'The west end wall over its door', at: 'wall', layer: 'mid', paint: placed(() => D.endWall(-1), 0, 32) },
  { k: 'end_e', title: 'The east end wall over its door', at: 'wall', layer: 'mid', paint: placed(() => D.endWall(1), 1264, 32) },
  { k: 'end_w_foot', title: 'The west end wall where it has no door', at: 'floor', layer: 'mid', paint: placed(() => D.endWall(-1, 1), 0, 304) },
  { k: 'end_e_foot', title: 'The east end wall where it has no door', at: 'floor', layer: 'mid', paint: placed(() => D.endWall(1, 1), 1264, 304) },
  { k: 'door_w', title: 'The west doorway: post, lintel and weathering in the winch-house\'s own granite', at: 'floor', layer: 'mid', paint: placed(() => D.doorway(-1), 0, 268) },
  { k: 'door_e', title: 'The east doorway: post, lintel and weathering in the winch-house\'s own granite', at: 'floor', layer: 'mid', paint: placed(() => D.doorway(1), 1240, 268) },
  ...['w', 'e'].flatMap((s, i) => ['back', 'tiles'].map((k) => ({ k: `pool_${s}_${k}`, title: `The light of the ${s === 'w' ? 'west' : 'east'} pricket on the ${k === 'back' ? 'wall' : 'floor'}, while a candle on it burns`, at: 'wall', paint: pool(i, k) }))),
];
if (process.argv[1]?.replace(/\\/g, '/').endsWith('barbican/arena.mjs')) for (const it of ITEMS) { const im = it.paint(), b = im.box; console.log(`['${it.k}', ${b.x + (b.w >> 1)}, ${b.y + b.h}],   // ${b.w} x ${b.h} at ${b.x}, ${b.y}`); }
