// The Gallowswood: the long trek east from Bellmourn's gate to the walls of Phobos, through a night forest too thick for
// the moon. A place of its own on the map grid (x -66 to -39), laid out here room by room, by hand, with the castle's
// pieces (src/castle.js): rooms are CastleRooms whose tiles this module lays out (`build`), joined by the castle's links,
// painted at run time from the 'woods' tileset (tools/art/woods.mjs) and its props (tools/art/deco/woods.mjs).
//
// The way runs west to east on map row 0, in six stretches, each its own country (ST below; its ground, trees, set
// pieces and sky are painted by tools/art/woods*.mjs):
//   1 the wood's edge   woods_0, woods_1      the Long Road a rutted track, hedgerow and the last fields, hazel, the first oaks
//   2 the old oakwood   woods_2, woods_3      the Blackbrook under a fallen giant, the poachers' camp
//   3 the river         woods_4, woods_5      Rootfall Hollow down to the Sallowrun: willows, the bridge that fell, the mill
//   4 Gallows Hill      woods_6, lookout, _7  the hanging tree and the hunter's lodge, the crossroads gibbet and its shrine
//   5 the barrows       woods_8 (and crypt)   birch and yew, the old stones, the barrow's door, the ford in the mist
//   6 the blighted wood woods_9 .. woods_end  burnt pines and charcoal clamps, the Heartfont's ring, the way-stones, the
//                                              road paved again under the glow of Phobos (`phobos_gate`)
// All of it can be walked with no relic at all; what the woods hide wants the castle's relics on the way back: a high
// bough (Spire Leap or Bat Wing), a chest on the Blackbrook's bed (Tidebreath), a sett under the roots (the Low Road), a
// crypt behind a grate (Mist Form), and a perch in the lookout (the Raven Step). tools/check_woods.mjs proves both.
//
// Ground is earth everywhere (so the dead and the ghouls claw up out of it); rivers are `liquids` of kind 'water'
// (`wade: true` for a ford's shallows, which he walks through without the Tidebreath: src/player.js).
import { ROOMS, TILE, T } from './rooms.js';
import { CastleRoom, occ, K, link, addPlace, CW, CH, GATES, rng, hashStr } from './castle.js';
import { KINDS, kindsFor } from './foes/index.js';

const A = addPlace({ id: 'woods', name: 'The Gallowswood', land: 'The Gallowswood', order: 2, lv: 1, build });
A.rooms = [];
// the seams with the lands either side (src/bellmourn.js, src/phobos.js)
export const WEST = 'bellmourn_gate', EAST = 'phobos_gate';

function room(id, x, y, cw, ch, o = {}) {
  const r = new CastleRoom(id, A, x, y, cw, ch, o.kind || 'room');
  for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) { if (occ.has(K(x + i, y + j))) throw new Error(`${id}: map cell ${x + i},${y + j} is taken by ${occ.get(K(x + i, y + j))}`); occ.set(K(x + i, y + j), id); }
  Object.assign(r, { music: 'road', lv: 1, ...o, kind: o.kind || 'room' }); ROOMS[id] = r; A.rooms.push(r); return r;
}
// the trek, west to east. st: the stretch a room belongs to (its atlas tiles_woods<st>, its lip, its sky)
const R = {
  w0: room('woods_0', -66, 0, 3, 1, { lv: 0, st: 1 }),
  w1: room('woods_1', -63, -1, 2, 2, { lv: 0, st: 1 }),
  w2: room('woods_2', -61, 0, 3, 1, { lv: 0, st: 2 }),
  w3: room('woods_3', -58, 0, 2, 1, { st: 2 }),
  w4: room('woods_4', -56, 0, 2, 2, { st: 3 }),
  s1: room('woods_sett', -57, 1, 1, 1, { kind: 'secret', theme: 'woodsc', gate: 'slide' }),
  w5: room('woods_5', -54, 0, 3, 1, { st: 3 }),
  w6: room('woods_6', -51, 0, 2, 1, { st: 4 }),
  w6c: room('woods_lookout', -51, -1, 2, 1, { st: 4 }),
  w7: room('woods_7', -49, 0, 1, 1, { st: 4 }),
  w8: room('woods_8', -48, 0, 3, 2, { st: 5 }),
  s2: room('woods_crypt', -49, 1, 1, 1, { kind: 'secret', theme: 'woodsc', gate: 'grate' }),
  w9: room('woods_9', -45, 0, 3, 1, { st: 6 }),
  sv: room('woods_rest', -42, 0, 1, 1, { kind: 'save', st: 6 }),
  wp: room('woods_warp', -41, 0, 1, 1, { kind: 'warp', st: 6 }),
  end: room('woods_end', -40, 0, 2, 1, { st: 6 }),
};
const F20 = { fa: 20, fb: 20 };
link(R.w0, -64, 0, R.w1, -63, 0, F20); link(R.w1, -62, 0, R.w2, -61, 0, F20); link(R.w2, -59, 0, R.w3, -58, 0, F20);
link(R.w3, -57, 0, R.w4, -56, 0, F20); link(R.w4, -56, 1, R.s1, -57, 1, F20); link(R.w4, -55, 0, R.w5, -54, 0, F20);
link(R.w5, -52, 0, R.w6, -51, 0, F20); link(R.w6, -51, 0, R.w6c, -51, -1); link(R.w6, -50, 0, R.w6c, -50, -1);
link(R.w6, -50, 0, R.w7, -49, 0, F20); link(R.w7, -49, 0, R.w8, -48, 0, F20); link(R.w8, -48, 1, R.s2, -49, 1, F20);
link(R.w8, -46, 0, R.w9, -45, 0, F20); link(R.w9, -43, 0, R.sv, -42, 0, F20); link(R.sv, -42, 0, R.wp, -41, 0, F20);
link(R.wp, -41, 0, R.end, -40, 0, F20);
export const WOODS_ROOMS = A.rooms;
// what each relic opens here, for tools/check_woods.mjs and the map
export const WOODS_SECRETS = { woods_1: 'high', woods_2: 'tide', woods_sett: 'slide', woods_crypt: 'grate', woods_lookout: 'raven' };

// ------------------------------------------------------------------------------------------------ the six stretches
// ST[n]: e the suffix of its lip, slopes and boughs in the tileset; fill its earth; over what grows out of its ground
// (frames of the tileset, src/woods.js dress); fore: what passes nearest the eye
// (src/world.js drawFore), or none where the country is open.
const ST = {
  1: { e: 'a', fill: 'fill', tufts: ['tf'], den: 0.3, roots: 1, fore: { s: 'woods_fore1', p: 1.3 }, tw: 40 },
  2: { e: 'b', fill: 'fill1', tufts: ['fn', 'fn', 'tf'], den: 0.6, roots: 2, fore: { s: 'woods_fore2', p: 1.35 }, tw: 46 },
  3: { e: 'c', fill: 'fill2', tufts: ['tf', 'rd', 'tf'], den: 0.6, roots: 1, fore: { s: 'woods_fore3', p: 1.25 }, tw: 36 },
  4: { e: 'd', fill: 'fillrock', tufts: ['og', 'ht', 'ht'], den: 0.5, roots: 0, fore: { s: 'woods_fore4', p: 1.3 }, tw: 42 },
  5: { e: 'e', fill: 'fill', tufts: ['dg'], den: 0.6, roots: 1, fore: { s: 'woods_fore5', p: 1.3 }, tw: 46 },
  6: { e: 'f', fill: 'fillchar', tufts: ['cs'], den: 0.4, roots: 0, fore: { s: 'woods_fore6', p: 1.3 }, tw: 30 },
};
// the reaches a stretch's limbs are painted in, in tiles past the bole's own (tools/art/woods_grove.mjs REACH: the same table;
// tools/check_woods.mjs holds the two together)
export const REACH = { 1: { E: [1, 2, 3, 5, 6, 7, 8, 9, 10], W: [3, 4, 5, 6, 7] }, 2: { E: [7], W: [6] }, 3: { E: [1, 3, 6], W: [5, 6] }, 4: { E: [1, 2, 3, 4, 8], W: [2, 3, 4, 5, 12] }, 5: { E: [2, 3, 4, 6, 7, 9, 10], W: [3, 6, 7, 9, 10] }, 6: { E: [2], W: [4] } };
// The night behind each stretch (src/world.js drawSky; pictures from tools/art/woods_sky.mjs), far to near. p: how fast a
// layer slides, y: its top above the foot of the view (defaults to the strip height). `moon` stands the moon: fx across the view, y down it. A room may
// take its own moon or its own list (wsky in the recipe), so the moon is never in the same place twice.
// the city's three smokes, live (src/plumes.js): from the fires behind its roofs, which stand at (x, y) of the far strip, s times
// the size of the first sight of it (tools/art/woods_vista.mjs phobos). They go up between its glow and its walls.
const smokes = (x, y, s) => [[-128, 4, 128], [22, 5, 150], [160, 3.6, 112]].map(([dx, w, h]) => ({ x: x + dx * s, y: y - 26 * s, w: w * (0.35 + 0.65 * s), h: h * (0.6 + 0.4 * s), lean: 0.6 + 0.4 * s }));
const SKY = {
  1: [{ s: 'woods_moon', moon: 1, fx: 0.78, y: 70 }, { s: 'woods_drift', p: 0.03, y: 300, drift: -0.03 }, { s: 'woods_s1far', p: 0.06 }, { s: 'woods_mist1', p: 0.12, y: 176, drift: -0.05 }, { s: 'woods_s1mid', p: 0.18 }, { s: 'woods_s1near', p: 0.4 }],
  2: [{ s: 'woods_moon', moon: 1, fx: 0.5, y: 56 }, { s: 'woods_s2far', p: 0.06 }, { s: 'woods_mist2', p: 0.12, y: 158, drift: -0.05 }, { s: 'woods_s2mid', p: 0.18 }, { s: 'woods_mist2', p: 0.26, y: 132, dx: 420, drift: -0.08 }, { s: 'woods_s2near', p: 0.4 }],
  3: [{ s: 'woods_moonL', moon: 1, fx: 0.5, y: 100 }, { s: 'woods_s3far', p: 0.06 }, { s: 'woods_mist3', p: 0.12, y: 148, drift: -0.05 }, { s: 'woods_s3mid', p: 0.18 }, { s: 'woods_mist3', p: 0.26, y: 124, dx: 420, drift: -0.08 }, { s: 'woods_s3near', p: 0.4 }],
  4: [{ s: 'woods_moon', moon: 1, fx: 0.7, y: 96 }, { s: 'woods_driftV', p: 0.03, y: 330, drift: -0.09 }, { s: 'woods_s4far', p: 0.06 }, { s: 'woods_mist4', p: 0.12, y: 150, drift: -0.07 }, { s: 'woods_s4mid', p: 0.18 }, { s: 'woods_s4near', p: 0.4 }],
  5: [{ s: 'woods_moonV', moon: 1, fx: 0.6, y: 64 }, { s: 'woods_s5far', p: 0.06 }, { s: 'woods_mist5', p: 0.12, y: 160, drift: -0.05 }, { s: 'woods_s5mid', p: 0.18 }, { s: 'woods_mist5', p: 0.26, y: 138, dx: 420, drift: -0.06 }, { s: 'woods_s5near', p: 0.4 }, { s: 'woods_mist5', p: 0.46, y: 100, dx: 256, drift: -0.1 }],
  6: [{ s: 'woods_moonS', moon: 1, fx: 0.56, y: 45 }, { s: 'woods_driftE', p: 0.03, y: 320, drift: -0.05 }, { s: 'woods_s6glow', p: 0.06, y: 253 }, { s: 'smoke', p: 0.06, y: 270, w: 1280, plumes: smokes(1180, 146, 1) }, { s: 'woods_s6far', p: 0.06 }, { s: 'woods_mist6', p: 0.12, y: 156, drift: -0.05 }, { s: 'woods_s6mid', p: 0.18 }, { s: 'woods_s6near', p: 0.4 }],
};
// the night over each stretch, in its own colour (tools/art/woods_vista.mjs NIGHTS)
const NIGHT = { 1: 'woods_nightA', 2: 'woods_nightB', 3: 'woods_nightA', 4: 'woods_nightC', 5: 'woods_nightE', 6: 'woods_nightD' };
const sky = (st, o = {}) => { const L = SKY[st].filter((l) => !(o.drop || []).includes(l.s)).map((l) => (l.moon ? { ...l, ...(o.moon || {}) } : o.swap && o.swap[l.s] ? { ...l, ...(typeof o.swap[l.s] === 'string' ? { s: o.swap[l.s] } : o.swap[l.s]) } : l));
  for (const a of o.add || []) L.splice(L.findIndex((l) => l.s === a.after) + 1, 0, a); return L; };
// where a set piece burns: the game's own flame stands there (src/world.js), over its foot at (dx, dy)
const FLAMES = { firering: [[0, -10]], crook: [[18, -104]], crookW: [[-18, -104]], burnhut: [[34, -55]], pier6: [[22, -76]], plamp: [[0, -27]] };
// pictures every stretch shares (the tileset's own atlas); every other picture is in the stretch's atlas
// how many crowns each stretch has (tools/art/woods_grove.mjs)
const CROWNS = { 1: 4, 2: 2, 4: 5, 5: 3 };
const COMMON = /^(rk\d|[su]k\d|ld[LMR]|ub|fglow|mistf|bank|cf[EW]|tf|fn|rd|ht|dg|cs|og|lr|lt|ec|es|er|bu\d)/;

// A door across a seam: its far side is another land's room, which may not be built yet (the game holds him back with
// "THE WAY ON IS NOT OPEN YET"). Where he comes out is read from that room's own door back here, when he walks through.
function seam(r, to, west, f) {
  const d = { x: west ? 0 : (r.w - 1) * TILE, y: (f - 4) * TILE, w: TILE, h: 4 * TILE, to, seam: true, bare: true };
  const back = () => { const t = ROOMS[to]; if (!t) return null; if (t.gen && t.at) t.at(0, 0); return (t.doors || []).find((dd) => dd.to === r.id) || null; };
  Object.defineProperty(d, 'tx', { enumerable: true, get() { const t = ROOMS[to], b = back(); return b ? (b.x < TILE ? 24 : t.w * TILE - 24) : west ? (t ? t.w * TILE - 24 : 0) : 24; } });
  Object.defineProperty(d, 'ty', { enumerable: true, get() { const t = ROOMS[to], b = back(); return b ? b.y + b.h : t && t.start ? t.start[1] : f * TILE; } });
  r.doors.push(d);
}

// ------------------------------------------------------------------------------------------------ the kit
// Tiles are columns x and rows y of the room. The ground is laid by a walk across the room (`ground`): f = flat, u = up a
// 45-degree slope (a T.UP tile), d = down one, s = a bank straight up or down (n rows; minus is up). surf[x] is the
// first solid row under column x; slope[x] says whether its walking surface is a slope.
function kit(r) {
  const W = r.w, H = r.h, Rn = rng(hashStr(r.id + ':woods')), cave = r.theme === 'woodsc', own = 'tiles_woods' + (r.st || '');
  r.bars = []; r.liquids = []; r.rings = []; r.feats = []; r.boughs = []; r.canopies = []; r.trunks = []; r.stock = []; r.piers = {}; r.surf = new Array(W).fill(H - 2); r.slope = new Array(W).fill(0);
  const inb = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const set = (x, y, t) => r.set(x, y, t), mark = (x, y, v) => { if (inb(x, y)) r.bm[y * W + x] = v; };
  const solid = (x0, y0, x1, y1) => r.solid(x0, y0, x1, y1), air = (x0, y0, x1, y1) => r.air(x0, y0, x1, y1);
  // a picture in the room at pixel (px, py): on the back layer (behind him), `over` the ground's lip, or in `front` of
  // everyone; z orders the back layer (far first). In the cave rooms pictures are the tileset's own furnishings.
  const feat = (k, px, py, o = {}) => { const f = { k, x: Math.round(px), y: Math.round(py), ...o }; if (!cave) { f.atlas = COMMON.test(k) ? 'tiles_woods' : own; f.z = o.z ?? 0; if (FLAMES[k]) f.flame = FLAMES[k]; } r.feats.push(f); return f; };
  const k = {
    r, W, H, R: Rn, set, mark, solid, carve: air, feat, rnd: (a, b) => a + Rn() * (b - a), irnd: (a, b) => a + Math.floor(Rn() * (b - a + 1)),
    // the ground: walk from column 0 at row0
    ground(steps, row0) {
      let x = 0, row = row0;
      const col = (t) => { if (x >= W) return; air(x, 0, x, H - 1);
        if (t === 'u') { solid(x, row, x, H - 1); set(x, row - 1, T.UP); r.surf[x] = row; r.slope[x] = 'u'; row--; }
        else if (t === 'd') { solid(x, row + 1, x, H - 1); set(x, row, T.DOWN); r.surf[x] = row + 1; r.slope[x] = 'd'; row++; }
        else { solid(x, row, x, H - 1); r.surf[x] = row; r.slope[x] = 0; }
        x++; };
      for (const [t, n] of steps) { if (t === 's') row += n; else for (let i = 0; i < n; i++) col(t); }
      while (x < W) col('f');
    },
    // the feet's row on column x (a slope's tile row)
    top(x) { return r.slope[x] === 'u' ? r.surf[x] - 1 : r.slope[x] === 'd' ? r.surf[x] - 1 : r.surf[x]; },
    // a river: the bed lowered to `bed`, water from row `top` to the row over the bed
    water(x0, x1, top, bed, o = {}) {
      for (let x = x0; x <= x1; x++) { air(x, 0, x, bed - 1); solid(x, bed, x, H - 1); r.surf[x] = bed; r.slope[x] = 0; }
      r.liquids.push({ kind: 'water', look: 'woods', x0, y0: top, x1, y1: bed - 1, ...o });   // look: drawn as the wood's rivers (src/enemies.js)
      // its banks under water, its bed of silt and what grows on it (tools/art/woods_water.mjs): in front of the water, so it never ends in a ruled line
      if (cave) return; const F = { layer: 'front' }, xa = x0 * TILE, xb = (x1 + 1) * TILE, by = bed * TILE, n = bed - top;
      for (let x = xa, i = 0; x < xb; x += 32, i++) feat(xb - x < 32 ? 'wbh' : 'wb' + hashStr(r.id + 'b' + i) % 6, x, by, F);
      if (n > 1) for (let x = xa + 30, i = 0; x < xb - 40; i++) { const h = hashStr(r.id + 'w' + i); feat('ww' + h % 4, x, by, F); x += 90 + (h >>> 4) % 150; }
      feat('wsE' + n, xa, top * TILE, F); feat('wsW' + n, xb, top * TILE, F);
    },
    // something solid he stands on that the tileset does not paint (a boulder, a log, a woodpile): its own picture
    block(x0, x1, y0, y1, pic, o = {}) {
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { set(x, y, T.SOLID); mark(x, y, 1); }
      if (pic) feat(pic, x0 * TILE, (y1 + 1) * TILE, { z: 8, ...o });
    },
    // a boulder of w columns standing on the ground (or the bed) with its top on row y0
    // (in a river it is a stepping stone, capped with moss, its foot under the water: sk<w>x<h>)
    rock(x0, w, y0, foot) { const f = foot ?? Math.max(...Array.from({ length: w }, (_, i) => r.surf[x0 + i])); const h = Math.min(6, f - y0), wet = r.liquids.some((l) => x0 >= l.x0 && x0 + w - 1 <= l.x1); const nth = (r.piers[h] = (r.piers[h] ?? -1) + 1) % 3, pic = `${w}x${h}${wet && h > 4 ? '_' + nth : ''}`; k.block(x0, x0 + w - 1, y0, f - 1, !wet ? 'rk' + pic : h > 4 ? 'sk' + pic : null); if (wet) feat('uk' + pic, x0 * TILE, f * TILE, { layer: 'front' });   // (what stands under the water is laid in front of it)
      for (let x = x0; x < x0 + w; x++) if (f - y0 > 6) solid(x, y0 + 6, x, f - 1); },
    // a fallen trunk lying on the ground, two rows high (solid), or spanning a gap as a one-way way across; `giant`: the
    // fallen oak itself, one row to walk and forty pixels deep
    log(x0, x1, y0, span = false) {
      if (span) { for (let x = x0; x <= x1; x++) { set(x, y0, T.PLAT); mark(x, y0, 5); } }
      else for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x1; x++) { set(x, y, T.SOLID); mark(x, y, 1); }
      feat('log' + (span === 'giant' ? 'g' : span ? 's' : 'l') + (x1 - x0 + 1), x0 * TILE, y0 * TILE, { z: 8 });   // each painted whole, at its own length (tools/art/woods_lay.mjs LOGS)
    },
    // a bough: a one-way ledge (the tileset paints it as a branch of this stretch's trees)
    bough(x0, x1, y, z = 3.2) {   // (z: before his tree's own leaves, so what he stands on is always seen; further forward of what else hangs there)
      for (let x = x0; x <= x1; x++) if (r.at(x, y) === T.AIR) set(x, y, T.PLAT); r.boughs.push([x0, x1, y, z]); },
    // a post-and-rail fence along the road from column x0 to x1 (tools/art/woods_built.mjs): a piece a column,
    // level on the flat and raked over a bank, a post at its start, every second column after, and wherever the ground
    // changes (at a bank's brow and foot), and a last post at its end. o.post0 false: its first post is another's (the
    // gate's shutting post); o.end false: it runs into something that ends it (the gate's hanging post).
    fence(x0, x1, o = {}) { let last = -9;
      for (let x = x0; x <= x1; x++) { const s = r.slope[x], kind = s === 'u' ? 'u' : s === 'd' ? 'd' : 'f', chg = x > x0 && r.slope[x] !== r.slope[x - 1];
        const post = x === x0 ? o.post0 !== false : x - last >= 2 || chg; if (post || x === x0) last = x;
        feat('fc' + kind + (post ? 'P' : 'N') + ((x * 7 + x0) % 3), x * TILE, (r.surf[x] - (kind === 'd' ? 1 : 0)) * TILE, { z: o.z ?? -1 }); }
      if (o.end !== false) { const s = r.slope[x1]; feat('fcE', (x1 + 1) * TILE, (r.surf[x1] - (s === 'u' ? 1 : 0)) * TILE, { z: o.z ?? -1 }); } },
    // a ledge of stone jutting from a rock face: one-way
    // a walk along a limb that a set piece paints in its own picture (the hanging tree's perches): collision only
    perch(x0, x1, y) { for (let x = x0; x <= x1; x++) { set(x, y, T.PLAT); mark(x, y, 5); } },
    ledge(x0, x1, y) { for (let x = x0; x <= x1; x++) { set(x, y, T.PLAT); mark(x, y, 5); feat(x === x0 ? 'ldL' : x === x1 ? 'ldR' : 'ldM', x * TILE, y * TILE, { z: 8 }); } },
    // carpentry he walks on (the lookout's deck, the lodge's porch, the ferry's stage and raft): one-way, the whole of it
    // one picture hung from its walk's left end (tools/art/woods_built.mjs)
    planks(x0, x1, y, pic) { for (let x = x0; x <= x1; x++) { set(x, y, T.PLAT); mark(x, y, 5); } feat(pic, x0 * TILE, y * TILE, { z: 9 }); },
    // a tree he can climb: its trunk from the ground at column x up out of the top of the room (or to o.top, where it
    // is broken off), a crown on it unless o.crown is false (o.crownY its row): a crown is only
    // ever hung on a trunk, its limbs met on the bole. Every bough must spring from one (tools/check_woods.mjs).
    tree(x, o = {}) {
      // (the bole goes on up through its crown, a tall tree's lower limbs: boughs are carried in the crowns, over its fork)
      const crowned = o.top === undefined && o.crown !== false, hang = (o.crownY ?? (H <= CH ? 2 : 4)) * TILE;
      const g = o.foot ?? r.surf[x], cx = x * TILE + 8, top = o.top !== undefined ? o.top * TILE : -40, hs = hashStr(r.id + x);
      // no two boles near each other are the same length of the same bole, nor bear the same crown: each takes the one its neighbours do not
      const far = (n, own, first) => { let best = 0, bd = -1; for (let i = 0; i < n; i++) { const k = (first + i) % n, d = Math.min(1e6, ...r.stock.filter((t) => t[own] === k).map((t) => Math.abs(t.x - x))); if (d > bd) { bd = d; best = k; } } return best; };
      const v = o.v ?? far(4, 'v', hs % 4), n = CROWNS[r.st] || 1, ck = r.st === 3 ? 1 : far(n, 'ck', (hs >>> 3) % n); r.stock.push({ x, v, ck: crowned ? ck : -1 });
      r.trunks.push([x, o.top ?? 0, g, true]);   // (true: a bole of the stretch's own trunk set, which has the joints and limbs for it)
      feat('tkB' + v + (o.brow || ''), cx, g * TILE + 1, { z: 2 });   // its foot, then lengths of one long bole, each growing out of the one under it
      const nth = r.stock.length - 1, fk = r.st === 1 ? 5 : r.st === 2 || r.st === 5 ? 2 : -1;
      for (let y = g * TILE - 111, n = v * 2; y > top; y -= 64, n++) { feat('tkM' + (n % 8), cx, y, { z: 2 }); if (n % 8 === fk && nth % 3 === 0) feat('fung', cx, y - (fk === 5 ? 32 : 22), { z: 2.1 }); }   // (bracket fungus on one in three)
      // one knot to a bole, at a height of its own, and none on every third
      const ky = g * TILE - 118 - (nth * 97 + hs % 40) % 150; if (nth % 3 !== 2 && ky > top + 60) feat('tkh' + (nth + (hs >>> 5)) % 3, cx - 5 + (hs >>> 7) % 9, ky, { z: 2.1 });
      if (crowned) feat('crown' + ck, cx, hang - 24, { z: 3 });
    },
    // the canopy along the top of the room (the deep oakwood): leaf masses, light coming down between them. A mass's
    // belly stays six rows over anything he can stand on under it.
    canopy(y = 5, o = {}) { r.canopies.push([y, o]); },   // laid once the room is built (it must see the boughs)
    canopyNow(y, o) {
      // (the six masses in one order, so none comes round again inside a view; o.over [x0, x1, y]: something that must be seen
      // stands there, and every belly over it stays above y)
      const D = [84, 104, 130], ORDER = [0, 4, 2, 3, 1, 5]; let n = Math.floor(Rn() * 6), dip = false;
      if (r.st === 2) for (let px = o.x0 ?? -40; px < (o.x1 ?? W * TILE + 40); px += 128 + Math.floor(Rn() * 50)) {
        const v = ORDER[n++ % 6], half = [76, 95, 118][v % 3]; dip = !dip; let py = y * TILE + Math.floor(Rn() * 12) + (dip ? 6 : -14), top = H; if (o.over && px + half > o.over[0] && px - half < o.over[1]) py = Math.min(py, o.over[2] - D[v % 3]);
        for (let c = Math.max(0, Math.floor((px - half) / TILE)); c <= Math.min(W - 1, Math.floor((px + half) / TILE)); c++) for (let yy = Math.max(0, Math.floor(py / TILE)); yy < H; yy++) if (r.at(c, yy) !== T.AIR) { top = Math.min(top, yy); break; }
        if (py + D[v % 3] > top * TILE - 96) { if (o.lower) continue; py = top * TILE - 96 - D[v % 3]; }
        feat('cn' + v, px, py, { z: 4 });
      }
    },
    // a picture standing on the ground at column x (its foot on the surface, two pixels into the lip)
    stand(pic, x, o = {}) { return feat(pic, x * TILE + (o.dx ?? 8), (o.foot ?? r.surf[x]) * TILE + (o.dy ?? 2), { z: o.z ?? 5, ...(o.layer ? { layer: o.layer } : {}), ...(o.flip ? { flip: true } : {}) }); },
    // the dark behind a hole in the ground (so the sky does not show through it)
    backfill(x0, y0, x1, y1) { for (let y = y0 * TILE; y < (y1 + 1) * TILE; y += 64) for (let x = x0 * TILE; x < (x1 + 1) * TILE; x += 64) feat('ub', x, y, { z: -9 }); },
    ent: (type, x, y, o) => r.ent(type, x, y, o),
    // a foe set in the room; o.lv sets it above the room's level (an elite), o.opt goes to its family (a lycan's perch)
    foe(kind, x, y, o = {}) { if (KINDS[kind]) r.ents.push({ type: 'foe', kind, x: x * TILE + 8, y: y * TILE, ...o }); },
    sign(x, text, y) { r.ent('sign', x, y ?? k.top(x), { text }); },
    // spawn zones along the ground from x0 to x1: split wherever the ground climbs or falls more than a row, or water runs
    zones(x0, x1, kinds, o = {}) {
      const ks = kinds.filter((q) => (KINDS[q] && KINDS[q].spawn !== 'air' && KINDS[q].spawn !== 'place') || q === 'walker' || q === 'mourner'); if (!ks.length) return;
      const dry = (x) => { if (r.liquids.some((l) => x >= l.x0 - 1 && x <= l.x1 + 1) || (o.not && o.not.some(([a, b]) => x >= a && x <= b))) return false; for (let y = Math.max(0, r.surf[x] - 6); y <= r.surf[x]; y++) if (r.bm[y * W + x]) return false; return true; };
      let a = -1, base = 0;
      const end = (b) => { if (a >= 0 && b - a >= 8) r.zone(a, b, base, { kinds: ks, max: o.max ?? 2, every: o.every ?? 220, lv: r.lv }); a = -1; };
      for (let x = x0; x <= x1; x++) { const t = k.top(x); if (!dry(x)) { end(x - 1); continue; } if (a < 0) { a = x; base = t; } else if (Math.abs(t - base) > 1) { end(x - 1); a = x; base = t; } }
      end(x1);
    },
    // things that fly here: they come in over the ground he walks at row y
    air(x0, x1, y, kinds, o = {}) {
      const ks = [...kinds.filter((q) => KINDS[q]), ...kindsFor('woods').filter((q) => (KINDS[q].spawn === 'air' || KINDS[q].spawn === 'wave') && !kinds.includes(q) && !OURS.has(KINDS[q].family))];
      if (ks.length) r.zone(x0, x1, y, { kinds: ks, max: o.max ?? 1, every: o.every ?? 320, lv: r.lv, from: 'edge' });
    },
  };
  return k;
}
const OURS = new Set(['lycans', 'ghouls', 'rogues', 'merfolk', 'wisps']);

// ------------------------------------------------------------------------------------------------ the rooms
const BUILD = {
  // 1. THE WOOD'S EDGE. The Long Road leaves Bellmourn's last fields: a rutted track by a hedgerow, a field gate, a
  // scarecrow in the stubble, the wayside cross where the trees begin, hazel coppice, and the first oaks (two to climb)
  woods_0(k) {
    k.ground([['f', 10], ['u', 2], ['f', 9], ['d', 1], ['f', 14], ['u', 1], ['f', 12], ['d', 2], ['f', 8], ['u', 1], ['f', 10], ['d', 1], ['f', 9], ['u', 1], ['f', 3], ['d', 1]], 20);
    // the fields behind the hedge
    k.stand('scarecrow', 31, { z: -3 }); for (const [v, x] of [[0, 25], [1, 28], [2, 35]]) k.stand('stook' + v, x, { z: -1.5 });   // stood apart, a gap of stubble between; on this side of the hedge (a stook stands lower than it) and behind the fence
    k.stand('hedge0', 1, { z: -2, dx: 0 }); k.stand('hedge2', 36, { z: -2 }); k.stand('hedge1', 42, { z: -2 });
    // the field's fence along the road, from the first hedge down to the foot of the bank and up it, the gate hung in it
    // at the bank's brow (its posts on the level), and on past the cross to the next hedge
    k.fence(4, 11, { end: false }); k.fence(17, 33, { post0: false }); k.feat('gate5', 12 * TILE, 18 * TILE, { z: -1 });
    k.stand('waystone', 6); k.sign(8, 'THE GALLOWS ROAD. BELLMOURN BEHIND, PHOBOS THROUGH THE WOOD TO THE EAST.');
    k.stand('cross', 24);
    for (const [x, v] of [[23, 0], [48, 2], [70, 1], [78, 0]]) k.stand('hazel' + v, x, { z: 1 });
    k.stand('oakB', 65, { z: 0, dx: 0 }); k.stand('oakA', 97, { z: 0 }); k.stand('oakB', 116, { z: 0 });   // the first oak whole on its level (columns 60 to 69), the boulder before its west roots
    k.tree(88); k.tree(106);
    k.log(40, 45, 16);
    k.rock(62, 3, 17); k.rock(30, 2, 17);   // the second a boulder in the road, three screens before the first foe: the first thing he has to jump
    k.bough(85, 88, 18); k.bough(83, 89, 14); k.bough(89, 96, 11); k.bough(100, 107, 14); k.bough(106, 112, 10);   // the first a low limb to step up by: no bough hangs at the height of his head
    k.ent('chest', 108, 10, { item: 'gold', id: 'woods_0:gold' });
    k.zones(48, 118, ['walker', 'footpad', 'crow', 'bramble', 'lycan'], { max: 2, every: 260 });
    k.air(30, 110, 19, ['willowisp']);
  },
  // the Elder Oaks: the road passes the feet of three great trees; their boughs are a climb into the crowns
  woods_1(k) {
    k.ground([['f', 8], ['u', 1], ['f', 6], ['u', 1], ['f', 10], ['d', 2], ['f', 12], ['u', 1], ['f', 8], ['d', 1]], 45);
    k.tree(20, { crownY: 4 }); k.tree(60, { crownY: 3 }); k.tree(38, { crownY: 2 }); k.tree(51, { crownY: 6 });
    for (const [x, v] of [[6, 0], [30, 1], [45, 2], [72, 0]]) k.stand('hazel' + v, x, { z: 1 });
    // up the west oak
    k.bough(21, 25, 40); k.bough(16, 20, 37); k.bough(21, 30, 34); k.bough(13, 19, 30); k.bough(20, 26, 27); k.bough(17, 20, 25);   // the first a low limb to step up by (nothing hangs at the height of his head)
    // the walk through the crowns, a perch with a chest, and the east oak's boughs back down
    // The third limb reaches across the moonlit break to a poacher's lamp.
    // Turn back up the bole or cross under the old crown and climb inside it.
    k.bough(33, 39, 31); k.bough(38, 45, 27); k.bough(31, 38, 24);
    k.stand('plamp', 34, { foot: 31, dx: 4, dy: 0 });
    k.bough(21, 29, 22); k.bough(39, 44, 22); k.bough(46, 56, 19); k.bough(55, 63, 22);
    k.bough(61, 68, 25); k.bough(51, 60, 28); k.bough(61, 65, 32); k.bough(56, 60, 35); k.bough(61, 68, 38); k.bough(56, 61, 41);
    k.ent('chest', 51, 19, { item: 'gold', id: 'woods_1:gold' });
    // high in the middle crown, out of reach of anything that only jumps: a life vessel
    k.bough(34, 40, 5); k.ent('vessel', 36.5, 5, { what: 'life', id: 'woods_vessel_elm' }); k.stand('plamp', 40, { foot: 5, dx: 4, dy: 0 });   // its lamp: a hint seen from below
    k.zones(2, 77, ['walker', 'wolf', 'mourner', 'sporepod', 'tick'], { max: 2 });
    k.air(10, 70, 45, ['willowisp']); k.air(20, 66, 22, ['willowisp']);
  },
  // 2. THE OLD OAKWOOD. The Blackbrook runs deep under the oaks; a giant came down across it long ago and broke in
  // three, and that is the way over. On its bed, a chest only the Tidebreath reaches.
  woods_2(k) {
    k.ground([['f', 14], ['u', 1], ['f', 8], ['u', 2], ['f', 61], ['d', 3]], 20);
    k.water(36, 84, 19, 24);
    k.canopy(4, { over: [282, 436, 116] });   // (the lost watch stands clear under it, wings and all)
    k.stand('oakH', 9, { z: 0 }); k.stand('oakA', 100, { z: 0 }); k.tree(28, { v: 3, crownY: -2 }); k.tree(112); k.stand('stump2', 20); k.stand('stump0', 92);
    k.feat('rootplate', 36 * TILE, 17 * TILE, { layer: 'over' });   // at the brink, over the ground and the trunk's end: the butt of the bole runs on into it, its hollow in the bank beside it
    k.stand('fbole', 7, { layer: 'near' }); k.stand('fbole', 113, { layer: 'near' });   // a bole near the eye, at the room's ends only (it thins while anyone stands behind it: drawFore in src/world.js)
    k.log(36, 49, 17, 'giant'); k.log(55, 66, 18, 'giant'); k.log(72, 84, 17, 'giant');
    k.rock(76, 2, 21, 24); k.rock(44, 3, 22, 24);
    k.ent('chest', 61, 24, { item: 'arms', id: 'woods_2:arms' });
    // The river folk surface in the breaks between logs.
    k.foe('grindylow', 52, 24); k.foe('nix', 69, 24);
    k.foe('hedgeknife', 108, 20);
    k.zones(2, 34, ['walker', 'footpad', 'crow']); k.zones(92, 118, ['footpad', 'boar', 'walker'], { max: 1 });
    k.air(30, 90, 17, ['willowisp']);
  },
  // the poachers' camp, in a clearing the thieves of the road have taken: a lean-to open to the fire, game hung out of a
  // fox's reach, hides curing, snares set, a bender for the rest of them
  woods_3(k) {
    k.ground([['f', 21], ['u', 1], ['f', 39], ['d', 1]], 20);
    k.canopy(4);
    k.stand('oakH', 5, { z: 0 }); k.stand('oakA', 75, { z: 0 }); k.tree(63);
    k.stand('fbole', 6, { layer: 'near' }); k.stand('fbole', 74, { layer: 'near' });
    k.stand('bender', 12); k.stand('trap', 19, { z: 7 }); k.stand('chop', 24);
    k.stand('leanto', 35); k.stand('firering', 39, { dx: 8 }); k.feat('fglow', 39 * TILE + 8, 19 * TILE, { layer: 'over' });
    k.stand('gamepole', 47);
    k.block(52, 56, 16, 18, 'woodpile');
    k.stand('hideframe', 68); k.stand('snare', 71, { z: 7 });
    k.bough(57, 63, 13); k.bough(64, 70, 9);
    k.ent('chest', 67, 9, { item: 'gold', id: 'woods_3:gold' });   // the thieves' takings, up where the climb off the woodpile ends
    k.foe('hedgeknife', 54, 16); k.foe('footpad', 32, 19);
    k.zones(2, 77, ['footpad', 'waylayer', 'hedgeknife', 'poacher'], { max: 2, every: 240, not: [[50, 58]] });
  },
  // 3. THE RIVER. Rootfall Hollow: the ground falls away to the water-meadows; a low way under the roots to a sett
  woods_4(k) {
    k.ground([['f', 5], ['d', 5], ['f', 3], ['s', 3], ['f', 4], ['d', 4], ['f', 2], ['s', 4], ['f', 3], ['d', 3], ['f', 2], ['s', 3], ['f', 6], ['s', 3],
      ['f', 14], ['u', 5], ['f', 2], ['s', -3], ['f', 3], ['u', 4], ['f', 1], ['s', -3], ['f', 2], ['u', 4], ['f', 1], ['s', -3], ['f', 2], ['u', 3]], 20);
    // the sett's way in: two rows high, under the roots of the west bank (only the Low Road goes in)
    k.carve(0, 41, 3, 44); k.carve(4, 43, 36, 44); k.backfill(0, 41, 36, 44);
    k.stand('oakA', 2, { z: 0, foot: 20, dx: 4 }); k.stand('alderF', 25, { foot: k.top(25), z: 0, dx: 0 }); k.stand('willow0', 40, { z: 0 }); k.tree(46, { crownY: 6 });   // the oak and the alder each at the brow of its slope, a root gone down it (tools/art/woods.mjs)
    k.stand('alderL', 59, { z: 0, foot: k.top(59) }); k.stand('pollard0', 15, { dx: 0 }); k.stand('pollard1', 34);   // each on a level of the bank
    k.bough(46, 52, 37); k.bough(40, 45, 34); k.ent('chest', 42, 34, { item: 'gold', id: 'woods_4:gold' });   // off the east bank's shelf, over the hollow: seen on the way down, reached on the way up
    for (const [px, v] of [[78, 2], [121, 0], [171, 4], [236, 1], [262, 5], [331, 3], [392, 0], [447, 2], [476, 4], [541, 1], [583, 3]]) k.feat('rooth' + v, px, 43 * TILE, { z: -8 });   // the roots through the crawl's roof, no two spaced alike
    for (const x of [38, 43, 49]) k.stand('rush' + (x % 3), x, { z: 7 });
    // A single ambush, anchored at the mouth of the two-row passage under the willow.
    k.foe('rootmaw', 36.5, 45);
    k.zones(2, 30, ['walker', 'mandrake', 'shroom']); k.zones(53, 79, ['mireghoul', 'tick']);
  },
  // the Sallowrun: the packhorse bridge fell long ago; its stones are the way over, a fallen trunk laid across two of
  // them, a pier still standing on the islet under a willow, and on the far bank the mill, its wheel stopped
  woods_5(k) {
    k.ground([['f', 8], ['u', 1], ['f', 107], ['d', 1]], 20);
    k.water(22, 97, 20, 24);
    for (let x = 70; x <= 78; x++) { k.solid(x, 19, x, 24); k.r.surf[x] = 19; } k.feat('isle', 70 * TILE, 20 * TILE, { layer: 'front' });   // (its foot under the water)
    k.stand('alder0', 4, { z: 0 }); k.stand('pollard0', 12); k.stand('parapet', 16, { dx: 0 }); k.feat('abut', 22 * TILE, 19 * TILE, { layer: 'over' });
    k.stand('pier', 72, { foot: 19 }); k.stand('willow0', 76, { foot: 19, z: 4, dx: 4 });
    k.feat('abutE', 98 * TILE, 19 * TILE, { layer: 'over' });
    k.stand('mill', 107, { z: 1 }); k.stand('millwheel', 97, { foot: 21, z: 2, dy: 0 }); k.stand('alder1', 118, { z: 0 });
    k.stand('weir', 87, { foot: 20, z: 1, dy: 0 }); k.stand('punt', 10, { z: 6, dy: -6 });
    for (const x of [19, 20, 21, 70, 78, 99]) k.stand('rush' + (x % 3), x, { z: 7 });
    // the stones: every one three wide, no two gaps alike in a row
    k.rock(24, 3, 19); k.rock(30, 3, 18); k.rock(37, 3, 19); k.rock(42, 3, 18); k.rock(57, 3, 18); k.log(45, 56, 18, true);
    k.rock(63, 3, 19); k.rock(82, 3, 18); k.rock(88, 3, 19); k.rock(93, 3, 18);
    k.r.trunks.push([76, 0, 19]); k.bough(76, 79, 17); k.bough(71, 77, 14, 4.2);   // the islet's willow: a low limb, and the bough the carrier's box was thrown up into
    k.ent('chest', 73, 14, { item: 'gold', id: 'woods_5:gold' });
    k.foe('grindylow', 28, 24); k.foe('nix', 40.5, 24);
    k.foe('weirwarden', 61, 24); k.foe('grindylow', 86, 24);
    k.zones(2, 20, ['walker', 'bramble']); k.zones(99, 118, ['lycan', 'footpad', 'boar']);
    k.air(46, 78, 19, ['willowisp']);   // over the trunk and the islet only: nothing flies at him on the stones
  },
  // 4. GALLOWS HILL. The hanging tree, the pack waiting along its limbs; under the hill's brow the hunter's lodge, and
  // from its porch roof the boughs climb to his lookout in the crowns (woods_lookout)
  woods_6(k) {
    k.ground([['f', 10], ['u', 2], ['f', 14], ['d', 1], ['f', 20], ['u', 1], ['f', 12], ['d', 2]], 20);
    k.stand('thorn0', 4, { z: 0 }); k.stand('hangTree', 20, { dx: 0, z: 1 }); r(k).trunks.push([19, 0, 18], [20, 0, 18]);
    // a pack in the tree: still till he passes under, then down on him (src/foes/lycans.js perched)
    k.foe('lycan', 16, 13, { opt: { perch: { range: 56 } } }); k.foe('lycanwhelp', 13, 13, { opt: { perch: { range: 40 } } }); k.foe('lycanwhelp', 23, 10, { opt: { perch: { range: 72 } } });
    k.perch(12, 19, 13); k.perch(20, 26, 10);   // its two perches, painted in the tree (tools/art/woods_grove.mjs hangTree)
    k.stand('lodge', 37, { z: 3 });
    k.planks(30, 44, 14, 'porch'); k.feat('fglowW', 37 * TILE + 8 + 58, 19 * TILE, { layer: 'over' });   // the lit window's share of the ground
    k.block(28, 29, 17, 18, 'barrels');
    k.tree(50, { crown: false, v: 3 });
    k.bough(45, 51, 11); k.bough(51, 58, 7); k.bough(45, 52, 3);
    k.stand('peltrack', 24, { z: 2 }); k.stand('trophy', 47, { foot: 19 }); k.stand('cairn', 67); k.stand('thorn1', 73, { z: 0 });
    k.zones(30, 77, ['lycan', 'lycanwhelp', 'wolf'], { max: 1, every: 280, not: [[48, 66]] });
    k.foe('moonhowler', 56, 18);   // on the brow of the hill, alone
  },
  // the lookout, up in the crowns over the lodge: a hunter's platform, and a perch only the Raven Step reaches
  woods_lookout(k) {
    // the crowns of the wood below him: those further off a step down, then the near ones, each its own width apart
    for (let x = -20, i = 0; x < k.W * TILE + 60; i++) { k.feat('cnd' + (i % 3), x, k.H * TILE + 4, { z: 6 }); x += 74 + ((i * 53) % 37); }
    for (let x = 30, i = 0; x < k.W * TILE + 80; i++) { k.feat('cnc' + ((i * 3) % 4), x, k.H * TILE + 14, { z: 7 }); x += 96 + ((i * 71) % 43); }
    // every trunk's own crown over it, its limbs met on the bole (no crown hung in the sky with nothing under it): a
    // small and a great one by turns, at heights that leave gaps between them for the moon
    for (const [x, cy] of [[11, 3], [20, 1], [28, 3], [36, 1], [52, 2], [58, 1], [66, 3]]) k.tree(x, { foot: 26, crownY: cy, crown: x !== 36 });
    k.bough(40, 55, 24); k.bough(32, 39, 21); k.bough(24, 31, 18); k.bough(15, 24, 15);
    k.planks(60, 72, 17, 'deck'); k.bough(56, 61, 21);
    k.stand('lookout', 66, { foot: 18, dx: 0, dy: 0 });
    k.ent('vessel', 69.5, 17, { what: 'mana', id: 'woods_vessel_lookout' });   // the hunter's own: what the climb is for
    k.bough(8, 14, 7); k.ent('chest', 11, 7, { item: 'arms', id: 'woods_lookout:arms' }); k.stand('plamp', 14, { foot: 7, dx: 4, dy: 0 });
    k.air(10, 70, 21, ['willowisp'], { max: 2 });
  },
  // the crossroads on the hill's crown: the gibbet, its cages over the road, and the wayside shrine of the Four Watches,
  // whose bell has not rung in forty years
  woods_7(k) {
    k.ground([['f', 12], ['u', 1], ['f', 14], ['d', 1]], 20);
    k.stand('thorn0', 2, { z: 0 }); k.stand('cairn', 8);
    k.block(15, 24, 18, 18, null); k.stand('shrine', 20, { foot: 18, dx: 0, dy: 0 }); k.feat('plinth', 15 * TILE, 19 * TILE, { z: 6 });
    k.ent('candle', 14, 19); k.ent('candle', 25, 19);
    k.sign(19, 'A SHRINE OF THE FOUR WATCHES. WHILE ITS BELL RANG, THE DEAD OF THE WOOD KEPT THEIR BEDS.', 18);
    k.stand('gibbet', 32, { dx: 12, z: 2 });
    k.zones(2, 38, ['mourner', 'walker'], { max: 1, every: 300 });
    k.air(2, 38, 19, ['woodwraith', 'gallowshade']);
  },
  // 5. THE BARROWS. The old people's dead lie under the hill: stones on its crown, and where the hill is cut by the
  // ravine, the barrow's own door (a cave behind it, and a grate: the crypt). Birch and yew, mist, and the ford where
  // the Moonhowler waits.
  woods_8(k) {
    k.ground([['f', 19], ['s', 25], ['f', 76], ['u', 4], ['f', 2], ['s', -3], ['f', 2], ['u', 3], ['f', 2], ['s', -3], ['f', 1], ['u', 3], ['f', 1], ['s', -3], ['f', 1], ['u', 3], ['s', -3]], 20);
    k.carve(0, 41, 18, 44); k.carve(16, 40, 18, 40);                  // the barrow's passage to the crypt, its mouth a row higher
    k.backfill(0, 40, 18, 44); for (const [px,pic] of [[0,'ortho'], [64,'votive'], [128,'ortho'], [192,'ossuary'], [240,'votive']]) k.feat(pic, px, 45 * TILE, { z: -8 });
    k.stand('portal', 20, { foot: 45, dx: 8, z: 1.5 });   // (behind the yew's bole, z 2: its capstone must not jut across the trunk) k.stand('offer', 24, { foot: 45 });
    // the stones on the barrow's crown
    k.stand('mound', 9, { z: -2 }); k.stand('men0', 2, { z: 1 }); k.stand('trili', 9, { z: 2 }); k.stand('men2', 16, { z: 1 });
    // a yew grown up the ravine's side: its boughs are the way out
    k.tree(22, { foot: 45, crownY: 14 });
    for (let y = 42, i = 0; y >= 21; y -= 3, i++) i % 2 ? k.bough(19, 22, y) : k.bough(22, 26, y);   // three rows a step, the last a step off the cliff's lip
    k.water(52, 63, 45, 46, { wade: true }); for (const x of [46, 58, 70]) k.feat('mistf', x * TILE, 45 * TILE + 3, { z: 9 });
    // the high road: from the cliff's lip through the crowns of four trees, over the ford and its warden, down onto the east bank
    k.tree(40, { foot: 45, crownY: 5 }); k.tree(65, { foot: 45, crownY: 6 }); k.tree(80, { foot: 45, crownY: 9 }); k.tree(100, { crownY: 13, v: 1, brow: 'w' });
    k.bough(23, 28, 19); k.bough(30, 50, 18); k.bough(56, 68, 18); k.bough(73, 82, 21); k.bough(80, 89, 24); k.bough(94, 107, 26);
    k.ent('chest', 61, 18, { item: 'arms', id: 'woods_8:arms' });
    for (const [x, v] of [[30, 0], [48, 1], [58, 2], [92, 2]]) k.stand('birch' + v, x, { z: 0 });
    k.stand('yew0', 86, { z: -1 }); k.stand('men3', 74); k.stand('recum', 46, { z: 6 }); k.stand('men1', 110, { z: 1 });
    k.rock(70, 3, 43); k.log(84, 90, 43);
    k.zones(20, 94, ['mireghoul', 'lankghast', 'walker', 'rootgnawer', 'shroom', 'treant'], { max: 3, every: 200, not: [[60, 82]] });   // the ford and its east bank are the warden's alone
    k.zones(1, 18, ['lycan', 'footpad', 'mandrake']);
    k.foe('lycan', 88, 43);
    k.foe('moonhowler', 66, 45, { lv: 2 });   // the ford's warden: a Moonhowler above the wood's own level, on the east bank
    k.air(20, 100, 45, ['woodwraith', 'willowisp'], { max: 2 }); k.air(1, 18, 20, ['willowisp']);
  },
  // 6. THE BLIGHTED WOOD. The Grey Ford on the Leat, through pines the charcoal burners' fires got into. One river, as a
  // river lies: gravel shallows he wades from either bank, a dry bar at the lip of each, and between the bars the one deep
  // channel, its bed shelving down from both sides. The way over it is what the ford's keepers left: the stub of the
  // landing stage, the old ferry's raft still on its rope, a burnt pine fallen across. Who walks down the shelf wades in deeper until the
  // cold takes him (src/player.js); nothing here kills at a touch.
  woods_9(k) {
    k.ground([['f', 6], ['u', 1], ['f', 16], ['d', 2], ['f', 72], ['u', 2], ['f', 14], ['d', 1]], 20);
    const r = k.r, bar = (x0, x1) => { for (let x = x0; x <= x1; x++) { k.solid(x, 20, x, k.H - 1); r.surf[x] = 20; r.slope[x] = 0; } };
    k.liquid(23, 43); k.liquid(79, 98); bar(44, 47); bar(75, 78);
    k.water(48, 74, 20, 24);
    for (let i = 0; i < 4; i++) {   // the shelves of the channel: four columns down from each bar to the bed
      const a = 48 + i, b = 74 - i, row = 20 + i;
      k.solid(a, row + 1, a, k.H - 1); k.set(a, row, T.DOWN); r.surf[a] = row + 1; r.slope[a] = 'd';
      k.solid(b, row + 1, b, k.H - 1); k.set(b, row, T.UP); r.surf[b] = row + 1; r.slope[b] = 'u';
    }
    k.feat('shelfE', 48 * TILE, 20 * TILE, { layer: 'front' }); k.feat('shelfW', 71 * TILE, 20 * TILE, { layer: 'front' });
    k.planks(48, 52, 19, 'stage'); k.planks(56, 61, 19, 'raft'); k.log(64, 70, 19, true);   // the way over: the stub of the old landing stage, the raft, the fallen pine
    k.stand('cord', 1, { dx: 0 }); k.stand('burnt0', 10, { z: 0 }); k.stand('clamp', 15, { z: 2 }); k.stand('burnt3', 18, { z: 0 });
    k.stand('willowD', 38, { foot: 21, z: 0 }); k.bough(34, 40, 16); k.stand('willowD', 92, { foot: 21, z: 0 }); k.r.trunks.push([38, 0, 21]);
    k.stand('fbole', 9, { layer: 'near' }); k.stand('fbole', 116, { layer: 'near' });
    k.stand('ferrypost', 46, { foot: 20 }); k.stand('ferrypost', 76, { foot: 20 });
    k.stand('burnt1', 30, { foot: 21, z: 0 }); k.stand('burnt2', 84, { foot: 21, z: 0 });
    k.stand('burnhut', 105); k.stand('sacks', 108); k.stand('burnt2', 102, { z: 0 }); k.stand('burnt0', 116, { z: 0 }); k.stand('stump1', 110); k.stand('stump1', 4);
    k.ent('chest', 62, 24, { item: 'arms', id: 'woods_9:arms' });   // on the bed of the channel, in plain sight: one for the Tidebreath
    k.foe('grindylow', 54, 24); k.foe('weirwarden', 62.5, 24); k.foe('nix', 71.5, 24);
    k.zones(2, 22, ['lycan', 'walker', 'wolf']); k.zones(99, 118, ['lycan', 'hedgeknife', 'poacher']);
    k.air(20, 100, 20, ['willowisp']);
  },
  // the Heartfont's clearing: a ring of old stones the fire never crossed, lanterns hung high on iron crooks
  woods_rest(k) {
    k.ground([['f', 7], ['d', 2], ['f', 23], ['u', 2]], 20);   // a dell: the stones stand down out of the wind
    k.stand('burnt0', 3, { z: 0 }); k.stand('burnt2', 36, { z: 0 }); k.stand('stump1', 33);
    k.stand('men3', 6, { z: 3 }); k.stand('ringst0', 13, { z: 4 }); k.stand('ringst2', 26, { z: 4 }); k.stand('ringst1', 31, { flip: true }); k.stand('recum', 22, { z: 1, dx: 0 });
    k.stand('crook', 10, { z: 6 }); k.stand('crookW', 28, { z: 6 });   // (its crook reaching west; never a mirrored post, lit from the wrong side)
    k.ent('save', 19.5, 22, { id: 'woods_rest' });
    k.sign(34, 'THE HEARTFONT. THE OLD STONES KEPT THE FIRE FROM THIS GROUND. REST: PHOBOS IS A MILE ON.');
  },
  // the Wayring, in a ring of standing stones older than the road: he stands on it between the uprights of a trilithon
  woods_warp(k) {
    k.ground([['f', 9], ['u', 3], ['f', 15], ['d', 3]], 20);   // a knoll: the ring on its crown
    k.stand('burnt1', 2, { z: 0 }); k.stand('burnt3', 37, { z: 0 });
    k.stand('trili', 19, { dx: 16, z: 1 }); k.stand('men1', 10, { z: 2 }); k.stand('men0', 6, { z: 2 }); k.stand('men2', 29, { z: 2 }); k.stand('men3', 33, { z: 2 }); k.stand('recum', 25, { z: 0, dx: 14 });
    k.ent('warp', 19.5, 17, { id: 'woods_warp' });
  },
  // the road out of the trees: paved again, boundary piers with their lamps lit, the last milestone, a toll bar left
  // raised, a carter's wain abandoned; the city's walls over the last of the wood
  woods_end(k) {
    // the road dips through two hollows and climbs a rise where a trunk has come down across it
    k.ground([['f', 14], ['d', 1], ['f', 4], ['u', 1], ['f', 8], ['u', 1], ['f', 22], ['d', 1], ['f', 10], ['d', 1], ['f', 3], ['u', 1]], 20);
    k.stand('burnt0', 6, { z: 0 }); k.stand('burnt2', 24, { z: 0 }); k.stand('burnt3', 12, { z: 0 }); k.stand('stump1', 31); k.stand('stump0', 46);
    k.log(35, 40, 17);
    k.stand('pier6', 44); k.stand('cart', 55); k.stand('pier6', 64);
    k.stand('milestone', 67); k.sign(69, 'PHOBOS. THE CITY STATE KEEPS ITS GATES, AND ITS GATES KEEP THE WOOD OUT.');
    k.stand('tollbar', 71);
    k.zones(2, 76, ['footpad', 'waylayer'], { max: 1, every: 320 });
    const at = (kind, x, o) => ({ kind, x: x * TILE + 8, y: k.top(x) * TILE, ...o });
    k.r.scen = { type: 'ambush', title: 'THE LAST TOLL', text: 'THE ROAD IS HELD AT THE TOLL BAR. CUT DOWN THE THIEVES OF THE ROAD.', waves: [[at('footpad', 50), at('footpad', 74)], [at('waylayer', 30), at('hedgeknife', 60), at('footpad', 72)], [at('poacher', 66, { elite: true }), at('footpad', 28)]] };
  },
  // the sett under the roots of Rootfall Hollow: what the badgers left, and what the thieves hid
  woods_sett(k) {
    k.ground([['f', 40]], 20); k.solid(0, 0, 39, 9); k.solid(0, 10, 4, 15); k.solid(33, 10, 39, 13);
    k.feat('settback', 5 * TILE, 10 * TILE + 1, { z: -9 });   // the chamber's own walls and roof rounding behind the cut, its runs and bedding
    k.ent('vessel', 9.5, 20, { what: 'mana', id: 'woods_vessel_sett' }); k.ent('chest', 18, 20, { item: 'gold', id: 'woods_sett:gold' });
    k.stand('bones', 25, { dy: 0 }); k.stand('rootcurtain', 30, { foot: 14, dy: 0 });
    for (const [px, v] of [[102, 3], [171, 0], [214, 5], [296, 2], [351, 4], [398, 1]]) k.feat('rooth' + v, px, 10 * TILE);   // roots through the roof
  },
  // the barrow's chamber: a grate a few steps in, a life vessel on the tomb of whoever was laid here first
  woods_crypt(k) {
    k.ground([['f', 40]], 20); k.solid(0, 0, 39, 11);
    k.block(28, 31, 12, 14, 'lintel'); for (let y = 15; y <= 19; y++) { k.set(29, y, T.SOLID); k.mark(29, y, 1); }
    k.bar(29, 15, 19);
    k.block(10, 15, 18, 19, 'tomb'); k.ent('vessel', 12.5, 18, { what: 'life', id: 'woods_vessel_crypt' }); k.ent('candle', 6, 20); k.ent('candle', 19, 20);
  },
};
const r = (k) => k.r;
// each room's own night (the moon in its own place; the lookout far above the ground; the city at the trek's end)
const WSKY = {
  woods_0: () => sky(1), woods_1: () => sky(1, { moon: { fx: 0.66, y: 40 }, drop: ['woods_s1near'], add: [{ s: 'woods_s2mid', p: 0.24, after: 'woods_s1mid' }] }),
  woods_2: () => sky(2), woods_3: () => sky(2, { drop: ['woods_moon'] }),   // the canopy closes over the camp: no moon, only its light coming down through the leaves
  woods_4: () => sky(3, { moon: { fx: 0.72, y: 120 } }), woods_5: () => sky(3),
  woods_6: () => sky(4), woods_lookout: () => sky(4, { moon: { fx: 0.5, y: 120 } }), woods_7: () => sky(4, { moon: { fx: 0.82, y: 84 } }),
  woods_8: () => sky(5), woods_9: () => sky(6, { moon: { fx: 0.68, y: 45 } }), woods_rest: () => sky(6, { moon: { fx: 0.74, y: 42 } }), woods_warp: () => sky(6, { moon: { fx: 0.64, y: 45 } }),
  // the trek's end: the moon over the gate of Phobos, the dead pines standing back from the middle of the view
  woods_end: () => sky(6, { moon: { fx: 0.74, y: 45 }, drop: ['woods_s6near'], swap: { woods_s6far: 'woods_endfar', woods_s6mid: 'woods_endmid', woods_s6glow: { s: 'woods_endglow', y: 302 }, smoke: { y: 270, plumes: smokes(160, 172, 1.9) } } }),
};

// ------------------------------------------------------------------------------------------------ dressing the ground
// What breaks the ground up, laid over it on the tiles layer (r.over, src/world.js; frames in tools/art/woods.mjs): what
// grows in this stretch standing over the lip (grass, fern, reed, heather, burnt stubble), stones and roots breaking it,
// stones and roots bedded in the earth under it, and leaves along every bough where the trees still have them. Seeded
// by the room, never in a doorway or a river, and only where the earth is whole.
const OVER = { tf: [6, 30], fn: [6, 60], rd: [6, 32], ht: [6, 44], dg: [6, 30], cs: [6, 30], og: [6, 32], lr: [3, 40], lt: [3, 70], ec: [4, 68], er: [4, 112], es: [10, 30], bu: [6, 58] };   // variants, widest px
function dress(k) {
  const r = k.r, W = k.W, H = k.H, R = rng(hashStr(r.id + ':dress')), out = (r.over = []), S = ST[r.st], paved = r.edgeF === 'g';
  // (never the picture last laid of its kind, nor the one before that: no three pebbles come round again in one view)
  const last = {}, pick = (t) => { const n = OVER[t][0], L = (last[t] = last[t] || []); let v = Math.floor(R() * n); while (L.includes(v)) v = (v + 1) % n; L.push(v); if (L.length > Math.min(6, n - 2)) L.shift(); return t + v + tail(t); }, tail = (t) => (r.fillF === 'fillchar' && (t === 'es' || t === 'ec') ? 'k' : ''), half = (t) => Math.ceil(OVER[t][1] / 2 / TILE);
  const earth = (x, y) => x >= 0 && x < W && y >= 0 && y < H && r.at(x, y) === T.SOLID && !r.bm[y * W + x];
  const wet = (x) => r.liquids.some((l) => x >= l.x0 - 1 && x <= l.x1 + 1);
  const door = (x) => x < 3 || x > W - 4;
  // a flat stretch of open-topped ground at the same row, columns a..b
  const flat = (a, b) => { const y = r.surf[a]; for (let x = a; x <= b; x++) if (door(x) || r.slope[x] || r.surf[x] !== y || wet(x) || !earth(x, y) || r.at(x, y - 1) !== T.AIR || r.bm[(y - 1) * W + x]) return false; return true; };
  const solidBox = (a, b, y0, y1) => { for (let x = a; x <= b; x++) for (let y = y0; y <= y1; y++) if (!earth(x, y) || wet(x) || door(x)) return false; return true; };
  if (!paved) for (let x = 3; x < W - 3; x += 2 + Math.floor(R() * 4)) { const t = S.tufts[Math.floor(R() * S.tufts.length)], h = Math.max(1, half(t)); if (R() < S.den && flat(x - h, x + h)) out.push({ k: pick(t), x: x * TILE + Math.floor(R() * 16), y: r.surf[x] * TILE }); }
  // on the slopes too (a slope is a bank of the same earth: what grows on the flat grows on it), each at the height of its column
  if (!paved) for (let x = 3; x < W - 3; x++) { if (!r.slope[x] || wet(x) || R() > 0.5 || r.at(x, r.surf[x] - 2) !== T.AIR) continue; const t = S.tufts[Math.floor(R() * S.tufts.length)], dx = 3 + Math.floor(R() * 10);
    out.push({ k: (t === 'fn' || t === 'rd' ? 'tf' : t) + Math.floor(R() * 3), x: x * TILE + dx, y: r.surf[x] * TILE - (r.slope[x] === 'u' ? dx : TILE - dx) + 1 }); }
  // where the ground steps straight up or down (a bank two rows high or more), what comes out of its cut face: roots and
  // fern, or the hill's scree (tools/art/woods_lay.mjs bank). Pictures two, three and four rows high, none twice running
  const used = {};
  for (let x = 3; x < W - 4; x++) { const a = k.top(x), b = k.top(x + 1); if (Math.abs(a - b) < 2 || wet(x) || wet(x + 1)) continue;
    const east = a < b, hi = east ? x : x + 1, lo = east ? x + 1 : x, y0 = Math.min(a, b), y1 = Math.max(a, b); let d = 0;
    while (y0 + d < y1 && earth(hi, y0 + d) && r.at(lo, y0 + d) === T.AIR && !r.bm[(y0 + d) * W + lo]) d++;
    for (let y = y0; y0 + d - y >= 2;) { const left = y0 + d - y, n = left > 6 ? 4 : left > 4 ? 3 : left, q = (used[n] = (used[n] ?? Math.floor(R() * 3)) + 1); out.push({ k: `${r.fillF === 'fillrock' ? 'cf' : 'bank'}${east ? 'E' : 'W'}${n}_${q % 3}`, x: (x + 1) * TILE, y: y * TILE }); y += n; } }
  if (!paved) for (let x = 5 + Math.floor(R() * 10); x < W - 3; x += 12 + Math.floor(R() * 18)) { const t = S.roots && R() < 0.3 * S.roots ? 'lt' : 'lr', h = half(t); if (flat(x - h, x + h)) out.push({ k: pick(t), x: x * TILE + 8, y: r.surf[x] * TILE }); }
  for (let x = 4 + Math.floor(R() * 8); x < W - 3; x += 7 + Math.floor(R() * 12)) { const t = !S.roots || R() < 0.6 ? 'ec' : 'er', h = half(t), d = t === 'er' ? 1 : 2 + Math.floor(R() * 5), y = r.surf[x] + d;
    if (solidBox(x - h, x + h, y - 1, y + 2)) out.push({ k: pick(t), x: x * TILE + Math.floor(R() * 16), y: y * TILE + Math.floor(R() * 8) }); }
  // now and then something somebody once put there, or was
  for (let x = 14 + Math.floor(R() * 40); x < W - 6; x += 44 + Math.floor(R() * 40)) { const y = r.surf[x] + 2 + Math.floor(R() * 3); if (solidBox(x - 2, x + 2, y - 1, y + 3)) out.push({ k: pick('bu'), x: x * TILE, y: y * TILE }); }
  // small stones scattered through the whole depth of the earth, each at its own seeded place (never in rows)
  for (let x = 3 + Math.floor(R() * 4); x < W - 3; x += 2 + Math.floor(R() * 5)) for (let d = 1 + Math.floor(R() * 2); d < 9; d += 2 + Math.floor(R() * 4)) { const y = r.surf[x] + d;
    if (R() < 0.6 && solidBox(x - 1, x + 1, y, y + 1)) out.push({ k: pick('es'), x: x * TILE + Math.floor(R() * 16), y: y * TILE + Math.floor(R() * 12) }); }
}

// ------------------------------------------------------------------------------------------------ building a room
function build(r) {
  const k = kit(r), W = r.w, H = r.h, S = ST[r.st];
  k.liquid = (x0, x1) => { k.water(x0, x1, 20, 21, { wade: true }); };   // the ford's shallows: a row of water over the gravel
  k.bar = (x, y0, y1) => r.bars.push({ kind: 'grate', x0: x, y0, x1: x, y1, ...GATES.grate });
  r.air(0, 0, W - 1, H - 1);
  (BUILD[r.id] || ((kk) => kk.ground([['f', W]], 20)))(k);
  // Keep the climb on the branches. The stair pass would mistake staggered boughs for ladder rungs.
  r.keepLadders = true;
  // The old watch road. Stand each carving at the foot of its own bank, behind gameplay.
  r.feats = r.feats.filter((f) => !/^ww\d$/.test(f.k) || !r.ents.some((e) => e.type === 'chest' && Math.abs(e.x - f.x - 14) < 40));   // no weed over a chest on a river's bed
  const shrine = {
    woods_0: ['watch', 915], woods_2: ['lostWatch', 359], woods_4: ['riverWatch', 181, 402],
    woods_7: ['belfry', 320, 288], woods_8: ['barrowWatch', 1141],
    woods_warp: ['wayHalo', 320, 274], woods_end: ['lastWatch', 280],
    woods_crypt: ['reliquary', 0, 320]
  }[r.id];
  if (shrine) {
    const [name, x, y = r.surf[x >> 4] * TILE + 2] = shrine;
    k.feat(name, x, y, { z: -1, atlas: 'tiles_' + r.theme + (r.st || '') });
  }
  // Every bough is a limb of its own bole (tools/art/woods_grove.mjs limbPic): one painted for the reach it has, east or west
  // of the bole, or both; between two boles each sends its half. r.limbs: the tiles they cover, which the tileset leaves alone.
  r.limbs = new Set();
  if (S) for (const [a, b, y, z] of r.boughs) { const on = r.trunks.filter(([x, top, g]) => x >= a - 1 && x <= b + 1 && y < g && y >= top).map(([x]) => x); if (!on.length) continue;
    const limb = (x, dir, n) => { if (n < 1) return; const has = REACH[r.st][dir], m = has.find((q) => q >= n) ?? has[has.length - 1]; k.feat('lm' + dir + m, x * TILE + 8, y * TILE, { z }); };
    const x0 = Math.min(...on), x1 = Math.max(...on); limb(x0, 'W', x0 - a); limb(x1, 'E', b - x1); if (x1 > x0) { const h = Math.ceil((x1 - x0) / 2); limb(x0, 'E', h); limb(x1, 'W', h); }
    for (let x = a; x <= b; x++) r.limbs.add(y * W + x); }
  // and no bole stands a bare pole between its boughs: a length of it with none takes a limb, too steep and thin to stand
  // on, rising from behind its edge (lb0, lb1), on the side away from the last; never at his head's height over the
  // ground, nor up under its crown's fork (tools/art/woods_grove.mjs crown)
  if (S) for (const [x, top, g, own] of r.trunks) { if (!own) continue; const half = S.tw / 2, cr = r.feats.find((f) => /^crown\d$/.test(f.k) && f.x === x * TILE + 8);
    const busy = r.boughs.filter(([a, b]) => x >= a - 1 && x <= b + 1).map(([, , y]) => y), hi = Math.max(top + 3, cr ? Math.ceil((cr.y + [168, 190, 214, 196, 176][+cr.k.slice(5)]) / TILE) + 2 : 3), lo = g > H ? H - 3 : g - 6;
    let last = 1e9, side = x & 1 ? 1 : -1;
    for (let y = lo; y >= hi; y--) { if (busy.some((by) => by >= y - 5 && by <= y + 3) || last - y < 8) continue;
      k.feat('lb' + ((x + y) & 1) + (side < 0 ? 'W' : ''), x * TILE + 8 + side * (half - 6), y * TILE, { z: 1.9 }); last = y; side = -side; } }
  for (const [y, o] of r.canopies) k.canopyNow(y, o);
  // the doorways: at the foot of each end of the room, four rows clear over the floor; in the open wood a way on has no frame
  for (const l of r.links) {
    if (l.dir !== 'W' && l.dir !== 'E') continue;
    const f = l.j * CH + l.f, e = l.dir === 'W', x = e ? 0 : W - 1, tr = ROOMS[l.to];
    r.air(x, f - 4, x, f - 1);
    r.doors.push({ x: e ? 0 : (W - 1) * TILE, y: (f - 4) * TILE, w: TILE, h: 4 * TILE, to: l.to, tx: e ? tr.w * TILE - 24 : 24, ty: (l.tj * CH + l.tf) * TILE, ...(S ? { bare: true } : {}) });
  }
  if (S) {
    r.edgeF = r.id === 'woods_end' ? 'g' : r.id === 'woods_rest' || r.id === 'woods_warp' ? 'e' : r.id === 'woods_8' ? 'e' : S.e; r.lipN = 6;
    r.fillF = r.id === 'woods_8' ? 'fillrock' : r.id === 'woods_end' ? 'fill2' : S.fill; r.atl = ['tiles_woods' + r.st];
    r.wsky = { L: (WSKY[r.id] || (() => sky(r.st)))(), up: r.id === 'woods_lookout' ? 420 : 0, night: NIGHT[r.st] }; r.wfore = r.id === 'woods_lookout' ? null : S.fore || null; { const deep = r.liquids.filter((l) => !l.wade); r.wsunk = deep.length ? Math.min(...deep.map((l) => l.y ?? l.y0 * TILE)) + 8 : 0; }   // (up in the crowns no grass stands before him)
    r.feats.sort((a, b) => (a.z ?? 0) - (b.z ?? 0));
    dress(k);
  }
  if (r.theme === 'woodsc') r.lipN = 6;   // the burrows' floors too, in six variants laid in no order
  if (r.id === 'woods_crypt') r.over = [['ec1', 545, 34], ['er1', 540, 104], ['ec3', 598, 92], ['ec0', 300, 58], ['er2', 236, 112], ['ec2', 420, 352]].map(([k, x, y]) => ({ k, x, y }));   // (the barrow's earth is wider than its fill: what lies in it hides where that comes round)
  if (r.id === 'woods_crypt') r.edgeF = 's';   // flags underfoot in the barrow's chamber
  if (r.id === 'woods_0') seam(r, WEST, true, 20);
  if (r.id === 'woods_end') seam(r, EAST, false, 20);
}
export { R as WOODS };

