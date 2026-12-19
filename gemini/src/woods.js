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
import { BELL_HOOKS } from './hooks.js';

const A = addPlace({ id: 'woods', name: 'The Gallowswood', land: 'The Gallowswood', order: 2, lv: 1, build });
A.rooms = [];
// the seams with the lands either side (src/bellmourn.js, src/phobos.js)
export const WEST = 'bellmourn_gate', EAST = 'phobos_gate';

function room(id, x, y, cw, ch, o = {}) {
  const r = new CastleRoom(id, A, x, y, cw, ch, o.kind || 'room');
  for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) { if (occ.has(K(x + i, y + j))) throw new Error(`${id}: map cell ${x + i},${y + j} is taken by ${occ.get(K(x + i, y + j))}`); occ.set(K(x + i, y + j), id); }
  Object.assign(r, { music: 'woods', lv: 1, ...o, kind: o.kind || 'room' }); ROOMS[id] = r; A.rooms.push(r); return r;
}
// the trek, west to east, on the map's row 1 (Bellmourn's row and the Gate of Phobos's): the road runs on that row from
// Bellmourn's gate (-67) to the Gate of Phobos (-36) with no step and no gap. Over it on row 0 the crowns (the Elder Oaks'
// tops, the hunter's lookout and the canopy walk over the crossroads); under it on row 2 what the ground hides (the sett,
// the sluice under the Sallowrun, the Barrows' valley and the crypt). st: the stretch a room belongs to (its atlas
// tiles_woods<st>, its lip, its sky)
const R = {
  w0: room('woods_0', -66, 1, 3, 1, { lv: 0, st: 1 }),
  w1: room('woods_1', -63, 0, 2, 2, { lv: 0, st: 1 }),
  w2: room('woods_2', -61, 1, 3, 1, { lv: 0, st: 2 }),
  w3: room('woods_3', -58, 1, 2, 1, { st: 2 }),
  w4: room('woods_4', -56, 1, 2, 2, { st: 3 }),
  s1: room('woods_sett', -57, 2, 1, 1, { kind: 'secret', theme: 'woodsc', gate: 'slide' }),
  sl: room('woods_sluice', -54, 2, 3, 1, { theme: 'woodsc' }),
  w5: room('woods_5', -54, 1, 3, 1, { st: 3 }),
  w6: room('woods_6', -51, 1, 2, 1, { st: 4 }),
  w6c: room('woods_lookout', -51, 0, 2, 1, { st: 4 }),
  cn: room('woods_canopy', -49, 0, 3, 1, { st: 4 }),
  w7: room('woods_7', -49, 1, 2, 1, { st: 4 }),
  w8: room('woods_8', -47, 1, 3, 2, { st: 5 }),
  s2: room('woods_crypt', -48, 2, 1, 1, { kind: 'secret', theme: 'woodsc', gate: 'grate' }),
  w9: room('woods_9', -44, 1, 3, 1, { st: 6 }),
  sv: room('woods_rest', -41, 1, 2, 1, { kind: 'save', st: 6 }),
  end: room('woods_end', -39, 1, 3, 1, { st: 6 }),
};
const F20 = { fa: 20, fb: 20 };
link(R.w0, -64, 1, R.w1, -63, 1, F20); link(R.w1, -62, 1, R.w2, -61, 1, F20); link(R.w2, -59, 1, R.w3, -58, 1, F20);
link(R.w3, -57, 1, R.w4, -56, 1, F20); link(R.w4, -56, 2, R.s1, -57, 2, F20); link(R.w4, -55, 1, R.w5, -54, 1, F20);
// the loop under the river: Rootfall Hollow's drain (its floor, row 49) into the sluice; the sluice's hoist shaft up into the mill
link(R.w4, -55, 2, R.sl, -54, 2, { fa: 24, fb: 20 }); link(R.sl, -52, 2, R.w5, -52, 1, { hx: 24 });
link(R.w5, -52, 1, R.w6, -51, 1, F20); link(R.w6, -51, 1, R.w6c, -51, 0); link(R.w6, -50, 1, R.w6c, -50, 0);
// the canopy walk: on from the lookout through the crowns over the crossroads, down into it or on over the Barrows
link(R.w6c, -50, 0, R.cn, -49, 0, { fa: 17, fb: 17 }); link(R.cn, -48, 0, R.w7, -48, 1); link(R.cn, -47, 0, R.w8, -47, 1);
link(R.w6, -50, 1, R.w7, -49, 1, F20); link(R.w7, -48, 1, R.w8, -47, 1, F20); link(R.w8, -47, 2, R.s2, -48, 2, F20);
link(R.w8, -45, 1, R.w9, -44, 1, F20); link(R.w9, -42, 1, R.sv, -41, 1, F20); link(R.sv, -40, 1, R.end, -39, 1, F20);
export const WOODS_ROOMS = A.rooms;
// what each relic opens here, for tools/check_woods.mjs and the map
export const WOODS_SECRETS = { woods_1: 'high', woods_2: 'tide', woods_sett: 'slide', woods_crypt: 'grate', woods_lookout: 'raven', woods_9: 'raven' };

// ------------------------------------------------------------------------------------------------ the six stretches
// ST[n]: e the suffix of its lip, slopes and boughs in the tileset; fill its earth; over what grows out of its ground
// (frames of the tileset, src/woods.js dress); leafy: leaves along its boughs; fore: what passes nearest the eye
// (src/world.js drawFore), or none where the country is open.
const ST = {
  1: { e: 'a', fill: 'fill', tufts: ['tf'], den: 0.3, roots: 1, leafy: true, tw: 34 },
  2: { e: 'b', fill: 'fill1', tufts: ['fn', 'fn', 'tf'], den: 0.6, roots: 2, leafy: true, fore: { s: 'woods_fore', p: 1.35 }, tw: 40 },
  3: { e: 'c', fill: 'fill2', tufts: ['tf', 'rd', 'tf'], den: 0.6, roots: 1, leafy: true, fore: { s: 'woods_fore3', p: 1.2 }, tw: 30 },
  4: { e: 'd', fill: 'fillrock', tufts: ['og', 'ht', 'ht'], den: 0.5, roots: 0, leafy: false, tw: 36 },
  5: { e: 'e', fill: 'fill', tufts: ['dg'], den: 0.6, roots: 1, leafy: true, tw: 40 },
  6: { e: 'f', fill: 'fillchar', tufts: ['cs'], den: 0.4, roots: 0, leafy: false, tw: 26 },
};
// The night behind each stretch (src/world.js drawSky; pictures from tools/art/woods_sky.mjs), far to near. p: how fast a
// layer slides, y: its top above the foot of the view. `moon` stands the moon: fx across the view, y down it. A room may
// take its own moon or its own list (wsky in the recipe), so the moon is never in the same place twice.
const SKY = {
  1: [{ s: 'woods_moon', moon: 1, fx: 0.78, y: 70 }, { s: 'clouds2', p: 0.03, y: 356, drift: 0.02 }, { s: 'woods_s1far', p: 0.06, y: 196 }, { s: 'woods_mist', p: 0.1, y: 120, drift: 0.05 }, { s: 'woods_s1mid', p: 0.18, y: 230 }, { s: 'woods_s1near', p: 0.4, y: 306 }],
  2: [{ s: 'woods_moon', moon: 1, fx: 0.5, y: 56 }, { s: 'woods_s2far', p: 0.06, y: 338 }, { s: 'woods_mist', p: 0.1, y: 130, drift: 0.05 }, { s: 'woods_s2mid', p: 0.18, y: 360 }, { s: 'woods_mist2', p: 0.24, y: 120, drift: 0.08 }, { s: 'woods_s2near', p: 0.4, y: 380 }],
  3: [{ s: 'woods_moonL', moon: 1, fx: 0.5, y: 168 }, { s: 'woods_s3far', p: 0.06, y: 182 }, { s: 'woods_mist', p: 0.1, y: 112, drift: 0.05 }, { s: 'woods_s3mid', p: 0.18, y: 266 }, { s: 'woods_mist2', p: 0.24, y: 120, drift: 0.08 }, { s: 'woods_s3near', p: 0.4, y: 350 }],
  4: [{ s: 'woods_moon', moon: 1, fx: 0.26, y: 96 }, { s: 'clouds2', p: 0.03, y: 356, drift: 0.05 }, { s: 'clouds', p: 0.05, y: 250, drift: 0.09 }, { s: 'woods_s4far', p: 0.06, y: 220 }, { s: 'woods_s4mid', p: 0.18, y: 258 }, { s: 'woods_s4near', p: 0.4, y: 388 }],
  5: [{ s: 'woods_moonV', moon: 1, fx: 0.6, y: 64 }, { s: 'woods_s5far', p: 0.06, y: 244 }, { s: 'woods_mist', p: 0.1, y: 130, drift: 0.05 }, { s: 'woods_s5mid', p: 0.18, y: 294 }, { s: 'woods_fog', p: 0.26, y: 110, drift: 0.06 }, { s: 'woods_s5near', p: 0.4, y: 350 }, { s: 'woods_fog', p: 0.46, y: 84, dx: 256, drift: 0.1 }],
  6: [{ s: 'woods_moonS', moon: 1, fx: 0.56, y: 58 }, { s: 'woods_glow2', right: 1, y: 216 }, { s: 'woods_s6far', p: 0.06, y: 234 }, { s: 'woods_smoke', p: 0.12, y: 150, drift: 0.04 }, { s: 'woods_s6mid', p: 0.18, y: 288 }, { s: 'woods_s6near', p: 0.4, y: 350 }],
};
const sky = (st, o = {}) => { const L = SKY[st].filter((l) => !(o.drop || []).includes(l.s)).map((l) => (l.moon ? { ...l, ...(o.moon || {}) } : o.glow && /^woods_glow/.test(l.s) ? { ...l, s: 'woods_glow' + o.glow } : l));
  for (const a of o.add || []) L.splice(L.findIndex((l) => l.s === a.after) + 1, 0, a); return L; };
// where a set piece burns: the game's own flame stands there (src/world.js), over its foot at (dx, dy)
const FLAMES = { firering: [[0, -10]], crook: [[18, -104]], crookW: [[-18, -104]], burnhut: [[34, -55]], pier6: [[22, -76]], plamp: [[0, -27]] };
// pictures every stretch shares (the tileset's own atlas); every other picture is in the stretch's atlas
const COMMON = /^(shaft|rk\d|sk\d|cr\d|lg|lp|fg|pk|eave|ld[LMR]|ub|fglow|mistf|bank|cf\d|tf|fn|rd|ht|dg|cs|og|lr|lt|ec|es|er|bl)/;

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
  r.bars = []; r.liquids = []; r.rings = []; r.feats = []; r.spawns = []; r.boughs = []; r.canopies = []; r.trunks = []; r.surf = new Array(W).fill(H - 2); r.slope = new Array(W).fill(0);
  const inb = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const set = (x, y, t) => r.set(x, y, t), mark = (x, y, v) => { if (inb(x, y)) r.bm[y * W + x] = v; };
  const solid = (x0, y0, x1, y1) => r.solid(x0, y0, x1, y1), air = (x0, y0, x1, y1) => r.air(x0, y0, x1, y1);
  // a picture in the room at pixel (px, py): on the back layer (behind him), `over` the ground's lip, or in `front` of
  // everyone; z orders the back layer (far first). In the cave rooms pictures are the tileset's own furnishings.
  const feat = (k, px, py, o = {}) => { const f = { k, x: Math.round(px), y: Math.round(py), ...o }; if (!cave) { f.atlas = COMMON.test(k) ? 'tiles_woods' : own; f.z = o.z ?? 0; if (FLAMES[k]) f.flame = FLAMES[k]; } else if (COMMON.test(k)) { f.atlas = 'tiles_woods'; f.z = o.z ?? 0; } r.feats.push(f); return f; };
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
    },
    // something solid he stands on that the tileset does not paint (a boulder, a log, a woodpile): its own picture
    block(x0, x1, y0, y1, pic, o = {}) {
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { set(x, y, T.SOLID); mark(x, y, 1); }
      if (pic) feat(pic, x0 * TILE, (y1 + 1) * TILE, { z: 8, ...o });
    },
    // a boulder of w columns standing on the ground (or the bed) with its top on row y0
    // (in a river it is a stepping stone, capped with moss, its foot under the water: sk<w>x<h>)
    rock(x0, w, y0, foot) { const f = foot ?? Math.max(...Array.from({ length: w }, (_, i) => r.surf[x0 + i])); const h = Math.min(6, f - y0), wet = r.liquids.some((l) => x0 >= l.x0 && x0 + w - 1 <= l.x1); k.block(x0, x0 + w - 1, y0, f - 1, `${wet ? 'sk' : 'rk'}${w}x${h}`); if (wet) r.feats[r.feats.length - 1].y -= 5;   /* a stepping stone's crown is round: lifted so his boots meet it (its foot is under the water) */ for (let x = x0; x < x0 + w; x++) if (f - y0 > 6) solid(x, y0 + 6, x, f - 1); },
    // the hill's rock standing out of the turf in ledges: w columns, h rows, its foot on the ground
    crag(x0, w, h) { const f = Math.max(...Array.from({ length: w }, (_, i) => r.surf[x0 + i])); k.block(x0, x0 + w - 1, f - h, f - 1, `cr${w}x${h}`); },
    // a fallen trunk lying on the ground, two rows high (solid), or spanning a gap as a one-way way across; `giant`: the
    // fallen oak itself, one row to walk and forty pixels deep
    log(x0, x1, y0, span = false) {
      const p = span === 'giant' ? 'fg' : span ? 'lp' : 'lg';
      if (span) { for (let x = x0; x <= x1; x++) { set(x, y0, T.PLAT); mark(x, y0, 5); } }
      else for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x1; x++) { set(x, y, T.SOLID); mark(x, y, 1); }
      const bot = (y0 + (span ? 1 : 2)) * TILE, o = { z: 8 };
      feat(p + 'L', x0 * TILE, bot, o); for (let x = x0 + 1; x < x1; x++) feat(p + 'M' + ((x * 7 + x0) % 3), x * TILE, bot, o); feat(p + 'R', x1 * TILE, bot, o);
    },
    // a bough: a one-way ledge (the tileset paints it as a branch of this stretch's trees)
    bough(x0, x1, y) { for (let x = x0; x <= x1; x++) if (r.at(x, y) === T.AIR) set(x, y, T.PLAT); r.boughs.push([x0, x1, y]); },
    // a post-and-rail fence along the road from column x0 to x1 (tools/art/woods_props.mjs fencePiece): a piece a column,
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
    // planks (the lookout's deck, the lodge's porch roof): one-way, painted by their own pictures
    planks(x0, x1, y, pic = 'pk') { for (let x = x0; x <= x1; x++) { set(x, y, T.PLAT); mark(x, y, 5); feat(pic + ((x * 5) % 3), x * TILE, (y + 1) * TILE, { z: 9 }); } },
    // a tree he can climb: its trunk from the ground at column x up out of the top of the room (or to o.top, where it
    // is broken off), a crown on it unless o.crown is false (o.crownY its row, o.crownK which of the six): a crown is only
    // ever hung on a trunk, its limbs met on the bole. Every bough must spring from one (tools/check_woods.mjs).
    tree(x, o = {}) {
      // (the bole goes on up through its crown, a tall tree's lower limbs: boughs are carried in the crowns, over its fork)
      const crowned = o.top === undefined && o.crown !== false, hang = (o.crownY ?? (H <= CH ? 2 : 4)) * TILE;
      const g = o.foot ?? r.surf[x], cx = x * TILE + 8, v = o.v ?? (x % 3), top = o.top !== undefined ? o.top * TILE : -40;
      r.trunks.push([x, o.top ?? 0, g, true]);   // (true: a bole of the stretch's own trunk set, which has the joints and limbs for it)
      feat('tkB' + v, cx, g * TILE, { z: 2 });
      let y = g * TILE - 44, n = 0; for (; y - 32 > top; y -= 32, n++) feat('tkM' + ((n + x) % 3), cx, y, { z: 2 });
      if (o.top !== undefined) feat('tkT', cx, y, { z: 2 });
      else if (crowned) feat('crown' + (o.crownK ?? hashStr(r.id + x) % 6), cx, hang, { z: 3 });
    },
    // the canopy along the top of the room (the deep oakwood): leaf masses, light coming down between them. A mass's
    // belly stays six rows over anything he can stand on under it.
    canopy(y = 5, gap = 0.5, o = {}) { r.canopies.push([y, gap, o]); },   // laid once the room is built (it must see the boughs)
    canopyNow(y, gap, o) {
      const D = [84, 104, 130];
      if (r.st === 2) for (let px = o.x0 ?? -40; px < (o.x1 ?? W * TILE + 40); px += 96 + Math.floor(Rn() * 60)) {
        const v = Math.floor(Rn() * 6); let py = y * TILE + Math.floor(Rn() * 20) - 10, top = H; const half = [76, 95, 118][v % 3];
        for (let c = Math.max(0, Math.floor((px - half) / TILE)); c <= Math.min(W - 1, Math.floor((px + half) / TILE)); c++) for (let yy = Math.max(0, Math.floor(py / TILE)); yy < H; yy++) if (r.at(c, yy) !== T.AIR) { top = Math.min(top, yy); break; }
        if (py + D[v % 3] > top * TILE - 96) { if (o.lower) continue; py = top * TILE - 96 - D[v % 3]; }
        feat('cn' + v, px, py, { z: 4 });
      }
      for (let px = (o.x0 ?? 0) + 60; px < (o.x1 ?? W * TILE); px += 200 + Math.floor(Rn() * 160)) if (Rn() < gap) feat('shaft' + Math.floor(Rn() * 2), px, (y + 1) * TILE, { z: -0.5 });
    },
    // a picture standing on the ground at column x (its foot on the surface, two pixels into the lip)
    stand(pic, x, o = {}) { return feat(pic, x * TILE + (o.dx ?? 8), (o.foot ?? r.surf[x]) * TILE + (o.dy ?? 2), { z: o.z ?? 5, ...(o.layer ? { layer: o.layer } : {}), ...(o.flip ? { flip: true } : {}) }); },
    // the dark behind a hole in the ground (so the sky does not show through it)
    backfill(x0, y0, x1, y1) { for (let y = y0 * TILE; y < (y1 + 1) * TILE; y += 64) for (let x = x0 * TILE; x < (x1 + 1) * TILE; x += 64) feat('ub', x, y, { z: -9 }); },
    ent: (type, x, y, o) => r.ent(type, x, y, o),
    // a foe set in the room; o.lv sets it above the room's level (an elite), o.opt goes to its family (a lycan's perch)
    foe(kind, x, y, o = {}) { if (KINDS[kind]) r.ents.push({ type: 'foe', kind, x: x * TILE + 8, y: y * TILE, ...o }); },
    sign(x, text, y) { r.ent('sign', x, y ?? k.top(x), { text }); },
    // a foe set by hand at column x, standing on row y (its ground by default): it holds that place (src/enemies.js
    // makeSlots: r.spawns), wakes when seen, comes back only when the room is entered again. The risen dead (walker,
    // mourner) lie under their place and claw up out of the earth as he comes near; a flier hangs where it is put.
    spot(kind, x, y, o = {}) { const z = kind === 'walker' || kind === 'mourner' || kind === 'ashrisen'; r.spawns.push({ kind, x: x * TILE + 8, y: (y ?? k.top(x)) * TILE, ...(z ? { sp: 'earth' } : {}), lv: r.lv, ...o }); },
    // a piece of the Gallowswood's own art library (assets/woods/, docs/WOODS_CATALOG.md) set in the room: its foot at
    // column x on the ground (o.foot a row of its own), on the back layer at depth z among the room's set pieces
    lib(ref, x, o = {}) { const f = { k: ref, lib: ref, x: Math.round(x * TILE + (o.dx ?? 8)), y: Math.round((o.foot ?? r.surf[Math.max(0, Math.min(W - 1, Math.floor(x)))]) * TILE + (o.dy ?? 2)), z: o.z ?? 5, ...(o.layer ? { layer: o.layer } : {}), ...(o.flip ? { flip: true } : {}), ...(o.dim ? { dim: o.dim } : {}) }; r.feats.push(f); return f; },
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
  // 1. THE WOOD'S EDGE. Purpose: TEACH, safely. The Long Road leaves Bellmourn's last fields: a rutted track by a
  // hedgerow, a field gate, a scarecrow in the stubble, the wayside cross where the trees begin, hazel coppice, and the
  // first oaks (two to climb, a chest in the crown for the curious). Three foes, one at a time, each on its own ground:
  // the dead claw up past the log he has just jumped, a footpad holds the boulder, a crow watches from the oak.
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
    for (const [x, v] of [[23, 0], [50, 2], [70, 1], [78, 0]]) k.stand('hazel' + v, x, { z: 1 });
    k.stand('oakB', 65, { z: 0, dx: 0 }); k.stand('oakA', 97, { z: 0 }); k.stand('oakB', 116, { z: 0 });   // the first oak whole on its level (columns 60 to 69), the boulder before its west roots
    k.tree(88); k.tree(106);
    k.log(40, 45, 16);
    k.rock(62, 3, 17); k.rock(30, 2, 17);   // the second a boulder in the road, three screens before the first foe: the first thing he has to jump
    k.lib('scenery/cart_wheel_broken', 18, { z: 6 }); k.lib('scenery/wolf_skull_stake', 56, { z: 4 });   // a carter who did not get through; the woodsmen's warning at the trees' edge
    k.bough(85, 88, 18); k.bough(83, 89, 14); k.bough(89, 96, 11); k.bough(100, 107, 14); k.bough(106, 112, 10);   // the first a low limb to step up by: no bough hangs at the height of his head
    k.ent('chest', 108, 10, { item: 'gold', id: 'woods_0:gold' });
    // the lesson, one foe at a time (no lycan on the first road: a pack comes at Gallows Hill)
    k.spot('walker', 50); k.spot('footpad', 70); k.spot('crow', 92, 11);
  },
  // THE ELDER OAKS. Purpose: VERTICAL EXPLORATION. The road passes the feet of four great oaks. The west one stands on
  // the mound of its own roots: up the root ramp, onto its limbs, which climb ever eastward round the bole and on along
  // the middle oak's long limb to the walk through the crowns (a chest where it ends). High over it all, in the owl's
  // hollow of the middle crown, a lantern marks the life vessel only a leap reaches: seen from the road.
  woods_1(k) {
    k.ground([['f', 8], ['u', 6], ['f', 7], ['d', 6], ['f', 10], ['u', 1], ['f', 10], ['d', 1], ['f', 12], ['u', 1], ['f', 8], ['d', 1]], 45);
    k.tree(18, { crownY: 4 }); k.tree(38, { crownY: 2 }); k.tree(51, { crownY: 6 }); k.tree(64, { crownY: 3 });
    for (const [x, v] of [[5, 0], [30, 1], [45, 2], [73, 0]]) k.stand('hazel' + v, x, { z: 1 });
    // round the west oak: a limb reaching back west over the mound, its other limb east; no limb over another
    k.bough(10, 18, 36); k.bough(18, 28, 33);
    // the middle oak: a limb west to meet it, and its long limb east, and from it the east oak's crown walk
    k.bough(30, 38, 30); k.bough(38, 50, 27); k.bough(51, 58, 24);
    k.ent('chest', 56, 24, { item: 'gold', id: 'woods_1:gold' });
    // the east oak: one low limb over the road to drop by (no ladder back down: he drops to the road)
    k.bough(60, 68, 31);
    // high in the east-middle oak's crown, out of reach of anything that only jumps: a life vessel in the owl's hollow, its lantern a hint from below
    k.bough(51, 57, 7); k.ent('vessel', 54.5, 7, { what: 'life', id: 'woods_vessel_elm' }); k.stand('plamp', 57, { foot: 7, dx: 4, dy: 0 });
    k.lib('scenery/owl_hole', 52, { foot: 11, dx: 8, z: 2.5 });
    k.lib('scenery/bracket_fungus_trio', 18, { foot: 41, dx: 18, z: 2.5 });
    // two of the dead on the road either side of the mound, a wolf on the glade under the crowns, a wisp along the crown walk
    k.spot('walker', 30); k.spot('walker', 62); k.spot('wolf', 46); k.spot('willowisp', 40, 21);
  },
  // 2. THE OLD OAKWOOD. THE BLACKBROOK RAVINE. Purpose: SPLIT, HIGH AND LOW. The brook has cut a ravine under the oaks; a
  // giant came down across it long ago and lies whole from brink to brink: the high road, quick, and held. Under it the
  // brook runs over gravel he wades, and in the middle sinks to a black pool where the grindylows keep what the
  // Tidebreath alone brings up.
  woods_2(k) {
    k.ground([['f', 14], ['u', 1], ['f', 8], ['u', 2], ['f', 12], ['s', 4], ['f', 49], ['s', -4], ['f', 10], ['d', 3]], 20);
    k.water(36, 57, 20, 21, { wade: true }); k.water(58, 67, 20, 24); k.water(68, 84, 20, 21, { wade: true });
    k.rock(62, 2, 20, 24);   // a stone in the pool: the low road's one hop
    k.canopy(4, 0.5);
    k.stand('oakH', 9, { z: 0 }); k.stand('oakA', 100, { z: 0 }); k.tree(28, { v: 3 }); k.tree(112); k.stand('stump2', 20); k.stand('stump0', 92);
    k.feat('rootplate', 36 * TILE, 17 * TILE, { layer: 'over' });   // at the brink, over the ground and the trunk's end
    k.stand('fbole', 7, { layer: 'front' }); k.stand('fbole', 113, { layer: 'front' });   // a bole near the eye, at the room's ends only
    k.log(36, 84, 17, 'giant');   // the fallen giant, brink to brink
    k.lib('scenery/fungus_stub', 33, { z: 6 }); k.lib('scenery/rotten_log', 88, { z: 6 });
    k.ent('chest', 65, 24, { item: 'arms', id: 'woods_2:arms' });
    k.spot('hedgeknife', 58, 17); k.spot('crow', 76, 17);                    // the high road's toll
    k.spot('grindylow', 59, 24); k.spot('grindylow', 66, 24);               // the pool's keepers
  },
  // THE POACHERS' CAMP. Purpose: AMBUSH FROM ABOVE. The thieves of the road have a clearing: a lean-to open to the fire,
  // and over it their watch platform on two trimmed poles, its end over the woodpile; game hung out of a fox's reach,
  // hides curing, snares. A footpad at the fire, a bowman on the platform, a knife waiting behind the hide frame.
  woods_3(k) {
    k.ground([['f', 21], ['u', 1], ['f', 39], ['d', 1]], 20);
    k.canopy(4, 0.8);
    k.stand('oakH', 5, { z: 0 }); k.stand('oakA', 75, { z: 0 }); k.tree(63);
    k.stand('fbole', 6, { layer: 'front' }); k.stand('fbole', 74, { layer: 'front' });
    k.stand('bender', 12); k.stand('trap', 19, { z: 7 }); k.stand('chop', 24);
    k.stand('leanto', 35); k.stand('firering', 39, { dx: 8 }); k.feat('fglow', 39 * TILE + 8, 19 * TILE, { layer: 'over' });
    k.stand('gamepole', 47);
    k.block(52, 56, 16, 18, 'woodpile');
    // the watch platform: two trimmed oak poles, a deck of planks from over the lean-to out toward the woodpile
    k.tree(31, { top: 14, v: 1 }); k.tree(46, { top: 14, v: 2 }); k.planks(30, 47, 14);
    k.lib('scenery/tripod_pot', 42, { z: 6 }); k.lib('scenery/bedroll', 30, { z: 6 }); k.lib('scenery/fish_rack', 58, { z: 4 }); k.lib('scenery/poacher_tallies', 63, { foot: 17, z: 2.5 });
    k.stand('hideframe', 68); k.stand('snare', 71, { z: 7 });
    k.bough(57, 63, 13); k.bough(64, 70, 9);
    k.ent('chest', 67, 9, { item: 'gold', id: 'woods_3:gold' });   // the thieves' takings, up where the climb off the woodpile ends
    k.spot('footpad', 36); k.spot('poacher', 38, 14); k.spot('hedgeknife', 66);
  },
  // 3. THE RIVER. ROOTFALL HOLLOW. Purpose: DESCENT, AND A HIDDEN WAY. The ground falls away in terraces of root and bank
  // to the hollow's floor; under the west bank's roots a low way to a sett; at the east bank's foot the old drain, a
  // culvert under the river to the mill (barred from the mill's side until he has come round and drawn its bolt).
  woods_4(k) {
    k.ground([['f', 5], ['d', 5], ['f', 3], ['s', 3], ['f', 4], ['d', 4], ['f', 2], ['s', 4], ['f', 3], ['d', 3], ['f', 2], ['s', 3], ['f', 6], ['s', 3],
      ['f', 14], ['u', 5], ['f', 2], ['s', -3], ['f', 3], ['u', 4], ['f', 1], ['s', -3], ['f', 2], ['u', 4], ['f', 1], ['s', -3], ['f', 2], ['u', 3]], 20);
    // the sett's way in: two rows high, under the roots of the west bank (only the Low Road goes in)
    k.carve(0, 41, 3, 44); k.carve(4, 43, 36, 44); k.backfill(0, 41, 36, 44);
    // the drain: a sunk culvert mouth at the east end of the hollow's floor, under the east bank to the sluice
    k.carve(54, 45, 79, 48); for (let x = 54; x <= 79; x++) { k.r.surf[x] = Math.max(k.r.surf[x], 45); } k.backfill(54, 45, 79, 48);
    k.lib('extras/root_arch_frame', 57, { foot: 49, dx: 0, dy: 0, z: -7 });
    k.stand('oakA', 2, { z: 0, foot: 20, dx: 4 }); k.stand('alderF', 25, { foot: k.top(25), z: 0, dx: 0 }); k.stand('willow0', 40, { z: 0 }); k.tree(46, { crownY: 6 });
    k.stand('alder1', 59, { z: 0, foot: 40 }); k.stand('pollard0', 15, { dx: 0 }); k.stand('pollard1', 34);   // each on a level of the bank
    k.bough(46, 52, 37); k.bough(40, 45, 34); k.ent('chest', 42, 34, { item: 'gold', id: 'woods_4:gold' });   // off the east bank's shelf, over the hollow: seen on the way down, reached on the way up
    for (const [px, v] of [[78, 2], [121, 0], [171, 4], [236, 1], [262, 5], [331, 3], [392, 0], [447, 2], [476, 4], [541, 1], [583, 3]]) k.feat('rooth' + v, px, 43 * TILE, { z: -8 });   // the roots through the crawl's roof, no two spaced alike
    for (const x of [38, 43, 49]) k.stand('rush' + (x % 3), x, { z: 7 });
    k.spot('mireghoul', 45); k.spot('rootgnawer', 51); k.spot('woodwraith', 30, 34);
  },
  // THE SALLOWRUN AND THE MILL. Purpose: THE SIGNATURE RIVER (the wood's one crossing by stones). The packhorse bridge
  // fell long ago: one arch of it stands, half fallen, on the islet under the willow; its stones are the way over, a
  // no two gaps alike. On the far bank the mill, its wheel stopped: up onto the wheel's staging and
  // the porch roof, and down through the hoist hatch in its floor to the sluice under the river.
  woods_5(k) {
    k.ground([['f', 8], ['u', 1], ['f', 107], ['d', 1]], 20);
    k.water(22, 97, 20, 24);
    for (let x = 70; x <= 78; x++) { k.solid(x, 19, x, 24); k.r.surf[x] = 19; }
    k.stand('alder0', 4, { z: 0 }); k.stand('pollard0', 12); k.stand('parapet', 16, { dx: 0 }); k.feat('abut', 22 * TILE, 19 * TILE, { layer: 'over' });
    k.stand('pier', 72, { foot: 19 }); k.stand('willow0', 76, { foot: 19, z: 4, dx: 4 });
    k.lib('bgobj/bridge_piers_arch', 50, { foot: 21, dy: 0, z: -4, dim: 0.35 });   // what is left of the packhorse bridge, behind the stones
    k.feat('abutE', 98 * TILE, 19 * TILE, { layer: 'over' });
    k.stand('mill', 107, { z: 1 }); k.stand('millwheel', 97, { foot: 21, z: 2, dy: 0 }); k.stand('alder1', 118, { z: 0 });
    k.stand('weir', 87, { foot: 20, z: 1, dy: 0 }); k.stand('punt', 10, { z: 6, dy: -6 });
    k.lib('scenery/net_creel', 19, { z: 5 }); k.lib('scenery/hoist_beam', 112, { foot: 13, z: 2 });
    for (const x of [19, 20, 21, 70, 78, 99]) k.stand('rush' + (x % 3), x, { z: 7 });
    // the stones: every one three wide, no two gaps alike in a row
    k.rock(24, 3, 19); k.rock(30, 3, 18); k.rock(37, 3, 19); k.rock(42, 3, 18); k.rock(47, 2, 19); k.rock(52, 3, 18); k.rock(57, 3, 18);
    k.rock(63, 3, 19); k.rock(82, 3, 18); k.rock(88, 3, 19); k.rock(93, 3, 18);
    k.r.trunks.push([76, 0, 19]); k.bough(76, 79, 17); k.bough(71, 77, 14);   // the islet's willow: a low limb, and the bough the carrier's box was thrown up into
    k.ent('chest', 73, 14, { item: 'gold', id: 'woods_5:gold' });
    // the mill: the wheel's staging, the porch roof over its door, and the hoist hatch in its floor (down to the sluice)
    k.planks(94, 98, 17); k.planks(100, 106, 15, 'eave');
    k.carve(104, 19, 109, 24); k.backfill(104, 19, 109, 24); k.planks(104, 109, 24);
    k.spot('grindylow', 31, 24); k.spot('grindylow', 50, 24); k.spot('nix', 66, 24); k.spot('weirwarden', 86, 24);
  },
  // 4. GALLOWS HILL. Purpose: PREDATOR AMBUSH, AND THE WAY INTO THE CROWNS. The hanging tree, the pack waiting along its
  // limbs; under the hill's brow the hunter's lodge, and from its porch roof the boughs climb to his lookout (woods_lookout)
  woods_6(k) {
    k.ground([['f', 10], ['u', 2], ['f', 14], ['d', 1], ['f', 20], ['u', 1], ['f', 12], ['d', 2]], 20);
    k.stand('thorn0', 4, { z: 0 }); k.stand('hangTree', 20, { dx: 0, z: 1 }); r(k).trunks.push([19, 0, 18], [20, 0, 18]);
    // a pack in the tree: still till he passes under, then down on him (src/foes/lycans.js perched)
    k.foe('lycan', 16, 13, { opt: { perch: { range: 56 } } }); k.foe('lycanwhelp', 13, 13, { opt: { perch: { range: 40 } } }); k.foe('lycanwhelp', 23, 10, { opt: { perch: { range: 72 } } });
    k.perch(12, 19, 13); k.perch(20, 26, 10);   // its two perches, painted in the tree (tools/art/woods_trees.mjs hangTree)
    k.stand('lodge', 37, { z: 3 }); k.stand('porchpost', 30, { z: 4, dx: 6 }); k.stand('porchpost', 44, { z: 4, dx: 10 });
    k.planks(30, 44, 14, 'eave'); k.feat('fglowW', 37 * TILE + 8 + 58, 19 * TILE, { layer: 'over' });   // the lit window's share of the ground
    k.block(28, 29, 17, 18, 'barrels');
    k.tree(50, { crown: false, v: 3 });
    k.bough(45, 51, 11); k.bough(51, 58, 7); k.bough(45, 52, 3);
    k.stand('peltrack', 24, { z: 2 }); k.stand('trophy', 47, { foot: 19 }); k.stand('cairn', 67); k.stand('thorn1', 73, { z: 0 });
    k.lib('scenery/claw_gashes', 50, { foot: 17, z: 2.5 });
    k.foe('moonhowler', 58, 18);   // on the brow of the hill, alone
  },
  // THE LOOKOUT. Purpose: REWARD AND LAUNCH. Up in the crowns over the lodge: the hunter's platform, a perch only the
  // Raven Step reaches, and east along a limb the start of the canopy walk (woods_canopy)
  woods_lookout(k) {
    // the crowns of the wood below him: those further off a step down, then the near ones, each its own width apart
    for (let x = -20, i = 0; x < k.W * TILE + 60; i++) { k.feat('cnd' + (i % 3), x, k.H * TILE + 4, { z: 6 }); x += 74 + ((i * 53) % 37); }
    for (let x = 30, i = 0; x < k.W * TILE + 80; i++) { k.feat('cnc' + ((i * 3) % 4), x, k.H * TILE + 14, { z: 7 }); x += 96 + ((i * 71) % 43); }
    for (const [x, cy, ck] of [[11, 3, 1], [20, 1, 3], [28, 3, 2], [36, 1, 5], [52, 2, 0], [58, 1, 4], [66, 3, 2], [76, 2, 1]]) k.tree(x, { foot: 26, crownY: cy, crownK: ck });
    k.bough(40, 55, 24); k.bough(32, 39, 21); k.bough(24, 31, 18); k.bough(15, 24, 15);
    k.planks(60, 72, 17, 'pk'); k.bough(56, 61, 21); k.bough(73, 79, 17);   // the deck, and the limb on east out of it
    k.stand('lookout', 66, { foot: 18, dx: 0, dy: 0 });
    k.ent('vessel', 69.5, 17, { what: 'mana', id: 'woods_vessel_lookout' });   // the hunter's own: what the climb is for
    k.bough(8, 14, 7); k.ent('chest', 11, 7, { item: 'arms', id: 'woods_lookout:arms' }); k.stand('plamp', 14, { foot: 7, dx: 4, dy: 0 });
    k.spot('willowisp', 30, 18);
  },
  // THE CANOPY WALK. Purpose: THE TREETOP BYPASS. The crowns run on east from the lookout over the crossroads: up and
  // down from crown to crown, a gap over the gibbet to look down through (and drop into the crossroads by), and on over
  // the Barrows, where the last limb ends high over the ford and its warden: he drops onto the Barrows' high road.
  woods_canopy(k) {
    for (let x = -20, i = 0; x < k.W * TILE + 60; i++) { k.feat('cnd' + ((i + 1) % 3), x, k.H * TILE + 4, { z: 6 }); x += 70 + ((i * 59) % 41); }
    for (let x = 10, i = 0; x < k.W * TILE + 80; i++) { if (x < 960 || x > 1100) k.feat('cnc' + ((i * 3 + 1) % 4), x, k.H * TILE + 14, { z: 7 }); x += 92 + ((i * 67) % 47); }   // (none under the gap over the gibbet: he sees down through it)
    for (const [x, cy, ck] of [[6, 2, 4], [17, 1, 0], [29, 3, 2], [42, 1, 5], [55, 2, 3], [72, 1, 1], [84, 3, 0], [96, 1, 2]]) k.tree(x, { foot: 26, crownY: cy, crownK: ck });
    k.bough(0, 10, 17); k.bough(12, 19, 14); k.bough(21, 33, 11); k.bough(37, 47, 15); k.bough(49, 61, 16);   // a climb, a long drop across, a low limb
    // the gap: columns 62 to 66, open to the crossroads
    k.bough(67, 77, 14); k.bough(79, 86, 16); k.bough(88, 101, 13);
    k.ent('chest', 99, 13, { item: 'gold', id: 'woods_canopy:gold' });   // where the walk ends, before the drop
    k.lib('scenery/tree_lantern', 42, { foot: 15, dx: 22, z: 2.5 });       // the hunters' mark: this way
    k.spot('crow', 44, 15); k.spot('willowisp', 84, 12);
  },
  // THE SHRINE OF THE FOUR WATCHES. Purpose: REST, AND A TRIAL FOR WHO WANTS ONE. The crossroads on the hill's crown: the
  // wayside shrine on its plinth with its four watch-candles, and beside it a Heartfont; the gibbet over the road east.
  // While its bell rang, the dead of the wood kept their beds. Strike the bell and the Four Watches are kept again:
  // two waves of the hill's dead, and the shrine's thanks.
  woods_7(k) {
    k.ground([['f', 12], ['u', 1], ['f', 30], ['d', 1], ['f', 14], ['u', 1], ['f', 10], ['d', 1]], 20);
    k.stand('thorn0', 2, { z: 0 }); k.stand('cairn', 8);
    k.block(17, 26, 18, 18, null); k.stand('shrine', 22, { foot: 18, dx: 0, dy: 0 }); k.feat('plinth', 17 * TILE, 19 * TILE, { z: 6 });
    k.ent('candle', 16, 19); k.ent('candle', 18, 18); k.ent('candle', 25, 18); k.ent('candle', 27, 19);   // the four watches
    k.ent('bell', 21.5, 17.2, { id: 'woods_7:bell', w: 40, h: 60, on: 'watches' });   // the shrine's bell (painted in the shrine): struck, it tolls
    k.sign(13, 'A SHRINE OF THE FOUR WATCHES. WHILE ITS BELL RANG, THE DEAD OF THE WOOD KEPT THEIR BEDS.');
    k.ent('save', 33.5, 19, { id: 'woods_7' });
    k.lib('scenery/antler_ward', 8, { foot: 16, z: 2 }); k.lib('scenery/trunk_shrine', 46, { z: 3 });
    k.stand('gibbet', 60, { dx: 12, z: 2 }); k.stand('cairn', 70);
  },
  // 5. THE BARROWS. Purpose: THE WARDEN'S ARENA, SEEN FROM ABOVE FIRST. The old people's dead lie under the hill: stones on
  // its crown, and down its cut side the dolmen terraces they built, step by step to the valley floor; under the
  // terraces the barrow's passage to its door at their foot (the crypt behind its grate, through the west). Birch and
  // yew, mist, and the ford where the Moonhowler waits. Over it all the high road of boughs (and from the canopy walk,
  // the drop onto it).
  woods_8(k) {
    k.ground([['f', 14], ['d', 3], ['f', 4], ['s', 3], ['f', 3], ['d', 4], ['f', 3], ['s', 3], ['f', 4], ['d', 4], ['f', 2], ['s', 3], ['f', 3], ['s', 5],
      ['f', 51], ['u', 4], ['f', 2], ['s', -3], ['f', 2], ['u', 3], ['f', 2], ['s', -3], ['f', 1], ['u', 3], ['f', 1], ['s', -3], ['f', 1], ['u', 3], ['s', -3]], 20);
    k.carve(0, 41, 43, 44); for (let x = 0; x <= 43; x++) k.r.surf[x] = Math.min(k.r.surf[x], 40);   // the barrow's passage, under the terraces, from the crypt's door to the barrow's door
    k.backfill(0, 41, 43, 44); for (const px of [0, 64, 128, 192, 256, 320, 384, 448, 512, 576, 640]) k.feat('ortho', px, 45 * TILE, { z: -8 });
    k.stand('portal', 44, { foot: 45, dx: -24, z: 1.5 });
    k.block(46, 48, 42, 44, null); k.stand('men3', 47, { foot: 45, z: 1 }); k.lib('scenery/small_bones', 52, { z: 6 });   // a fallen capstone at the door: the step back up
    // the stones on the barrow's crown
    k.stand('mound', 6, { z: -2 }); k.stand('men0', 2, { z: 1 }); k.stand('trili', 8, { z: 2 }); k.stand('men2', 12, { z: 1 });
    k.stand('men1', 22, { z: 1 }); k.stand('recum', 29, { z: 6 }); k.stand('men0', 33, { z: 1 });   // one stone a terrace, fallen and standing
    k.water(58, 69, 45, 46, { wade: true }); for (const x of [56, 64, 74]) k.feat('mistf', x * TILE, 45 * TILE + 8, { layer: 'front' });
    // the yew on the terraces, the high road through the crowns of four trees over the ford and its warden
    k.tree(22, { crownY: 14 }); k.tree(40, { crownY: 5 }); k.tree(65, { crownY: 6 }); k.tree(80, { crownY: 9 }); k.tree(100, { crownY: 13 });
    k.bough(23, 28, 19); k.bough(30, 50, 18); k.bough(56, 68, 18); k.bough(71, 80, 21); k.bough(80, 89, 24); k.bough(94, 107, 26);
    k.ent('chest', 61, 18, { item: 'arms', id: 'woods_8:arms' });
    for (const [x, v] of [[36, 0], [53, 1], [58, 2], [92, 2]]) k.stand('birch' + v, x, { z: 0 });
    k.stand('yew0', 86, { z: -1 }); k.stand('men3', 76); k.stand('men1', 110, { z: 1 });
    k.rock(70, 3, 43); k.log(84, 90, 43);
    k.spot('mireghoul', 54); k.spot('willowisp', 46, 15);
    k.foe('moonhowler', 78, 45, { lv: 2 });   // the ford's warden: a Moonhowler above the wood's own level, on the east bank
  },
  // 6. THE BLIGHTED WOOD. Purpose: THE CHARCOAL GAUNTLET. The charcoal burners' fires got into the pines; their trenches
  // still smoulder. Two burnt-timber bridges over the ash troughs give way if he dawdles (the trough is no death: a
  // climb out, under the foes). Over it all their watch-crane, a charred mast and jib, keeps what only a second jump reaches.
  woods_9(k) {
    k.ground([['f', 8], ['u', 1], ['f', 12], ['d', 1], ['f', 6], ['s', 4], ['f', 10], ['s', -4], ['f', 10], ['u', 2], ['f', 8], ['d', 2], ['f', 6], ['s', 4], ['f', 12], ['s', -4]], 20);
    const r = k.r, bridges = [];
    for (const [x0, x1] of [[28, 37]]) { for (let x = x0; x <= x1; x++) { k.set(x, 20, T.SOLID); k.mark(x, 20, 3); } bridges.push({ x0: x0 * TILE, x1: (x1 + 1) * TILE, y: 20 * TILE, pic: ['tiles_woods', 'pk'] }); k.backfill(x0, 21, x1, 23); }
    r.bridge = bridges;
    k.stand('clamp', 32, { foot: 24, z: 1 });   // the smouldering clamp in the first trough, under its burnt bridge
    // the second trough has no bridge left: its clamp burnt through and fell in, and a boulder the burners built against stands proud of the ash
    // in the middle of it; two hops over the embers, or down into the ash and out up the stone
    k.backfill(66, 21, 77, 23); k.rock(70, 4, 20); k.lib('scenery/log_stack', 75, { foot: 24, z: 1 });
    k.stand('cord', 1, { dx: 0 }); k.stand('burnt0', 10, { z: 0 }); k.stand('burnt3', 18, { z: 0 });
    k.stand('burnt1', 40, { z: 0 }); k.stand('burnt2', 56, { z: 0 }); k.stand('burnt0', 84, { z: 0 });
    // the watch-crane: a charred mast, its jib a deck of planks eight rows over the ground
    k.planks(38, 46, 12);   // (spiked to the burnt pine at column 40, its mast)
    k.ent('chest', 44, 12, { item: 'arms', id: 'woods_9:arms' });
    k.stand('fbole', 9, { layer: 'front' }); k.stand('fbole', 116, { layer: 'front' });
    k.stand('burnhut', 100); k.stand('sacks', 104); k.stand('burnt2', 96, { z: 0 }); k.stand('burnt3', 112, { z: 0 }); k.stand('stump1', 108); k.stand('stump1', 4);
    k.lib('scenery/log_stack', 89, { z: 5 }); k.lib('scenery/sack_heap', 16, { z: 5 });
    k.spot('lycan', 53, 18); k.spot('ashrisen', 68, 24); k.spot('ashrisen', 98); k.spot('firenewt', 104);   // the burnt ground's own: the ash-risen clawing up, and past them a fire newt in the embers
  },
  // THE WAYRING SANCTUARY. Purpose: CALM BEFORE THE ROAD'S END. A clearing the fire never crossed: in the dell to the west
  // a ring of old stones with the Heartfont, lanterns on their iron crooks; on the knoll to the east the trilithon of the
  // Wayring; over the burnt pines ahead, the glow of Phobos. Nothing hostile.
  woods_rest(k) {
    k.ground([['f', 7], ['d', 2], ['f', 22], ['u', 2], ['f', 8], ['u', 3], ['f', 16], ['d', 3], ['f', 21]], 20);
    k.stand('burnt0', 3, { z: 0 }); k.stand('burnt2', 36, { z: 0 }); k.stand('stump1', 33); k.stand('burnt1', 62, { z: 0 }); k.stand('burnt3', 76, { z: 0 });
    k.stand('men3', 6, { z: 3 }); k.stand('ringst0', 13, { z: 4 }); k.stand('ringst2', 26, { z: 4 }); k.stand('ringst1', 30, { flip: true }); k.stand('recum', 22, { z: 1, dx: 0 });
    k.stand('crook', 10, { z: 6 }); k.stand('crookW', 28, { z: 6 });   // (its crook reaching west; never a mirrored post, lit from the wrong side)
    k.ent('save', 19.5, 22, { id: 'woods_rest' });
    k.stand('trili', 48, { dx: 16, z: 1 }); k.stand('men1', 42, { z: 2 }); k.stand('men2', 55, { z: 2 }); k.stand('men0', 58, { z: 2 });
    k.ent('warp', 48.5, 17, { id: 'woods_rest:warp' });
    k.sign(35, 'THE HEARTFONT. THE OLD STONES KEPT THE FIRE FROM THIS GROUND. REST: PHOBOS IS A MILE ON.');
  },
  // THE TOLL BAR. Purpose: THE CLIMAX, AND THE FIRST SIGHT OF PHOBOS. The road out of the trees, paved again: boundary
  // piers with their lamps lit, the last milestone, a carter's wain overturned across the verge (its bed a place to
  // stand), the iron toll bar raised; the city's walls and the castle over the last of the wood. The thieves of the road
  // hold it: THE LAST TOLL.
  woods_end(k) {
    k.ground([['f', 14], ['d', 1], ['f', 4], ['u', 1], ['f', 8], ['u', 1], ['f', 10], ['u', 3], ['f', 14], ['d', 3], ['f', 6], ['d', 1], ['f', 54]], 20);   // up out of the last of the wood to the crest where the city is first seen, and down to the toll bar
    k.stand('burnt0', 6, { z: 0 }); k.stand('burnt2', 24, { z: 0 }); k.stand('burnt3', 12, { z: 0 }); k.stand('stump1', 31); k.stand('stump0', 46);
    k.log(35, 40, 17);
    k.stand('pier6', 44); k.stand('pier6', 64);
    k.lib('bgobj/wagon_wreck', 84, { z: 3 }); k.planks(79, 88, 16, 'pk');   // the wain on its side: its bed a step up off the road
    k.stand('cart', 55);
    k.stand('pier6', 96); k.stand('milestone', 99); k.sign(101, 'PHOBOS. THE CITY STATE KEEPS ITS GATES, AND ITS GATES KEEP THE WOOD OUT.');
    k.stand('tollbar', 106); k.lib('bgobj/last_waystone_lamp', 114, { z: 2 });
    const at = (kind, x, o) => ({ kind, x: x * TILE + 8, y: k.top(x) * TILE, ...o });
    k.r.scen = { type: 'ambush', title: 'THE LAST TOLL', text: 'THE ROAD IS HELD AT THE TOLL BAR. CUT DOWN THE THIEVES OF THE ROAD.',
      waves: [[at('footpad', 58), at('footpad', 100)], [{ kind: 'poacher', x: 84 * TILE + 8, y: 16 * TILE }, at('hedgeknife', 70), at('footpad', 104)], [at('waylayer', 92, { elite: true }), at('footpad', 50)]] };
  },
  // THE SLUICE. Purpose: THE SHORT WAY ROUND (a loop). The culvert that drained Rootfall Hollow under the Sallowrun to the
  // mill's race: a long low vault of stone with the leat running along its floor, and the mill's hoist shaft up through its
  // roof. Its sluice gate at the west end is bolted from this side: drawn, the hollow and the mill are one short walk apart.
  woods_sluice(k) {
    k.ground([['f', 120]], 20); k.water(30, 92, 20, 21, { wade: true });   // the leat (laid first: a river opens its columns to the sky)
    k.solid(0, 0, 119, 14); k.carve(1, 15, 118, 19);
    k.carve(48, 10, 74, 14);   // the culvert's one tall bay, where the leat was let down from the hollow
    k.carve(104, 0, 109, 14);   // the hoist shaft, up under the mill's floor
    for (const y of [17, 14, 11, 8, 5, 2]) k.planks(104, 109, y);   // its landings, one a stage
    for (let y = 16; y <= 19; y++) { k.set(8, y, T.SOLID); k.mark(8, y, 1); }
    k.r.bars.push({ kind: 'grate', x0: 8, y0: 16, x1: 8, y1: 19, needs: (s) => s.opened.includes('woods_sluice:latch'), text: 'THE SLUICE GATE. IT IS BOLTED FROM THE FAR SIDE.' });
    k.ent('bell', 9.6, 20, { id: 'woods_sluice:latch', w: 18, h: 64, side: 1, snd: 'lever', text: 'THE BOLT IS DRAWN. THE WAY TO THE HOLLOW IS OPEN.' });   // the bolt: struck back from this side only
    k.ent('chest', 22, 20, { item: 'gold', id: 'woods_sluice:gold' });
    for (const x of [14, 26, 100, 112]) k.ent('candle', x, 20);
    k.sign(12, 'THE SLUICE BOLT. STRUCK BACK FROM THIS SIDE, IT OPENS THE WAY TO ROOTFALL HOLLOW.');   // the thieves' stubs by their cache and the hoist's foot
    k.spot('mireghoul', 40); k.spot('rootgnawer', 78);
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
  woods_0: () => sky(1), woods_1: () => sky(1, { moon: { fx: 0.4, y: 96 }, drop: ['woods_s1near'], add: [{ s: 'woods_s2mid', p: 0.24, y: 360, after: 'woods_s1mid' }] }),
  woods_2: () => sky(2), woods_3: () => sky(2, { drop: ['woods_moon'] }),   // the canopy closes over the camp: no moon, only its light coming down through the leaves
  woods_4: () => sky(3, { moon: { fx: 0.72, y: 120 } }), woods_5: () => sky(3),
  woods_6: () => sky(4), woods_lookout: () => sky(4, { moon: { fx: 0.5, y: 120 } }), woods_7: () => sky(4, { moon: { fx: 0.82, y: 84 } }),
  woods_8: () => sky(5), woods_9: () => sky(6, { glow: 1, moon: { fx: 0.56, y: 58 } }), woods_rest: () => sky(6, { moon: { fx: 0.68, y: 54 }, glow: 2 }), woods_canopy: () => sky(4, { moon: { fx: 0.66, y: 110 } }), woods_sluice: () => [],
  // the trek's end: the moon over the gate of Phobos, the dead pines standing back from the middle of the view
  woods_end: () => sky(6, { glow: 3, moon: { fx: 0.7, y: 60 }, drop: ['woods_s6mid', 'woods_s6near'], add: [{ s: 'woods_city', slide: 0.12, y: 224, p: 0.1, after: 'woods_s6far' }, { s: 'woods_endwood', right: 1, y: 298, after: 'woods_city' }] }),
};

// ------------------------------------------------------------------------------------------------ dressing the ground
// What breaks the ground up, laid over it on the tiles layer (r.over, src/world.js; frames in tools/art/woods.mjs): what
// grows in this stretch standing over the lip (grass, fern, reed, heather, burnt stubble), stones and roots breaking it,
// stones and roots bedded in the earth under it, and leaves along every bough where the trees still have them. Seeded
// by the room, never in a doorway or a river, and only where the earth is whole.
const OVER = { tf: [6, 18], fn: [6, 50], rd: [6, 24], ht: [6, 32], dg: [6, 24], cs: [6, 24], og: [6, 24], lr: [3, 20], lt: [3, 34], ec: [4, 48], er: [3, 56], bl: [4, 34], es: [6, 24] };   // variants, widest px
function dress(k) {
  const r = k.r, W = k.W, H = k.H, R = rng(hashStr(r.id + ':dress')), out = (r.over = []), S = ST[r.st], paved = r.edgeF === 'g';
  const pick = (t) => t + Math.floor(R() * OVER[t][0]) + (r.fillF === 'fillchar' && (t === 'es' || t === 'ec') ? 'k' : ''), half = (t) => Math.ceil(OVER[t][1] / 2 / TILE);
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
  // where the ground steps straight up or down (a bank two rows high or more), its face is dressed whole from brow to
  // foot: roots out of the cut earth, or the hill's rock (tools/art/woods.mjs bankFace). One picture a bank (a face over
  // six rows in lengths of four), and no picture twice in a room while there are others
  const NV = { tf: 3, t: 2, '': 3, f: 2 }, used = {};
  for (let x = 3; x < W - 4; x++) { const a = k.top(x), b = k.top(x + 1); if (Math.abs(a - b) < 2 || wet(x) || wet(x + 1)) continue;
    const east = a < b, hi = east ? x : x + 1, lo = east ? x + 1 : x, y0 = Math.min(a, b), y1 = Math.max(a, b); let d = 0;
    while (y0 + d < y1 && earth(hi, y0 + d) && r.at(lo, y0 + d) === T.AIR && !r.bm[(y0 + d) * W + lo]) d++;
    if (d < 2) continue;
    const pre = (r.fillF === 'fillrock' ? 'cf' : 'bank') + (east ? 'E' : 'W'), foot = y0 + d === y1;
    const put = (rows, tf, y) => { const n = used[rows + tf] = (used[rows + tf] ?? -1) + 1; out.push({ k: `${pre}${rows}${tf}_${n % NV[tf]}`, x: (x + 1) * TILE, y: y * TILE }); };
    if (d <= 6) { put(d, foot ? 'tf' : 't', y0); continue; }
    put(4, 't', y0); let y = y0 + 4; while (y0 + d - y >= (foot ? 6 : 4)) { put(4, '', y); y += 4; } if (foot) put(y0 + d - y, 'f', y); }
  if (!paved) for (let x = 5 + Math.floor(R() * 10); x < W - 3; x += 12 + Math.floor(R() * 18)) { const t = S.roots && R() < 0.3 * S.roots ? 'lt' : 'lr', h = half(t); if (flat(x - h, x + h)) out.push({ k: pick(t), x: x * TILE + 8, y: r.surf[x] * TILE }); }
  for (let x = 4 + Math.floor(R() * 8); x < W - 3; x += 7 + Math.floor(R() * 12)) { const t = !S.roots || R() < 0.55 ? 'ec' : 'er', h = half(t), d = 1 + Math.floor(R() * 5), y = r.surf[x] + d;
    if (solidBox(x - h, x + h, y - 1, y + 2)) out.push({ k: pick(t), x: x * TILE + Math.floor(R() * 16), y: y * TILE + Math.floor(R() * 8) }); }
  // small stones scattered through the whole depth of the earth, each at its own seeded place (never in rows)
  for (let x = 3 + Math.floor(R() * 4); x < W - 3; x += 2 + Math.floor(R() * 5)) for (let d = 1 + Math.floor(R() * 2); d < 9; d += 2 + Math.floor(R() * 4)) { const y = r.surf[x] + d;
    if (R() < 0.6 && solidBox(x - 1, x + 1, y, y + 1)) out.push({ k: pick('es'), x: x * TILE + Math.floor(R() * 16), y: y * TILE + Math.floor(R() * 12) }); }
  if (S.leafy && r.st !== 5) for (const [a, b, y] of r.boughs) for (let px = a * TILE + 10 + Math.floor(R() * 8); px < (b + 1) * TILE - 12; px += 18 + Math.floor(R() * 14)) if (r.at(Math.floor(px / TILE), y) === T.PLAT) out.push({ k: pick('bl'), x: px, y: y * TILE });
}

// ------------------------------------------------------------------------------------------------ building a room
function build(r) {
  const k = kit(r), W = r.w, H = r.h, S = ST[r.st];
  k.liquid = (x0, x1) => { k.water(x0, x1, 20, 21, { wade: true }); };   // the ford's shallows: a row of water over the gravel
  k.bar = (x, y0, y1) => r.bars.push({ kind: 'grate', x0: x, y0, x1: x, y1, ...GATES.grate });
  r.air(0, 0, W - 1, H - 1);
  (BUILD[r.id] || ((kk) => kk.ground([['f', W]], 20)))(k);
  // a bough that stands well clear of the ground shows the limb that carries it, from its trunk out to its underside
  if (S && r.st !== 4 && r.st !== 6) for (const [a, b, y] of r.boughs) { const t = r.trunks.find(([x, top, g]) => x >= a - 1 && x <= b + 1 && y < g - 6 && y >= top); if (!t) continue; const cx = t[0] * TILE + 8;
    if (b - t[0] >= 3) k.feat('br', cx, y * TILE + 1, { z: 1.9 }); if (t[0] - a >= 3) k.feat('br', cx, y * TILE + 1, { z: 1.9, flip: true }); }
  // Every bough grows out of its bole: the bole is drawn again over the bough's root (src/world.js r.reback: the bole
  // and whatever stands in front of it, the leaves along the bough hidden behind it), all but the limb's top two rows,
  // which run on across the face (what he stands on there), so the limb comes out of its side; the bough's end there is
  // joined (its tile runs on full thick to the bark, where a free end would taper: src/world.js reads r.bj); and over
  // that the joint (tools/art/woods_trees.mjs bjX, bjE, bjE1, bjW, bjW1): the limb's swelling where it leaves the bole,
  // no two sides alike.
  r.bj = {}; r.reback = [];
  if (S) for (const [a, b, y] of r.boughs) for (const [x, top, g, own] of r.trunks) { if (!own || x < a - 1 || x > b + 1 || y >= g || y < top) continue;
    const cx = x * TILE + 8, hw = Math.round(S.tw / 2), Y = y * TILE;
    r.reback.push([cx - hw - 1, Y + 2, hw * 2 + 2, Math.min(22, g * TILE - 10 - Y)]);   // (from the limb's third row: its top two run on across the face, his footing; never down over the ground's lip)
    if (x <= a) r.bj[y * W + a] = 'l'; else if (x >= b) r.bj[y * W + b] = 'r';
    k.feat(x === a ? 'bjE' : x < a ? 'bjE1' : x === b ? 'bjW' : x > b ? 'bjW1' : 'bjX', cx, Y, { layer: 'over' }); }
  // each limb grown out of a bole is deep at its root and thins a pixel a piece toward its tip, where it splits
  // (tools/art/woods_ground.mjs grownSet): r.bk names the piece at each column; a bough across a bole is two limbs, one
  // out of each side (the bole drawn over where they'd cross)
  r.bk = {};
  if (S) for (const [a, b, y] of r.boughs) { const xs = r.trunks.filter(([x, top, g, own]) => own && x >= a - 1 && x <= b + 1 && y < g && y >= top).map(([x]) => x); if (!xs.length) continue;
    for (let x = a; x <= b; x++) { const xt = xs.reduce((m, q) => (Math.abs(q - x) < Math.abs(m - x) ? q : m)), dir = x >= xt ? 'E' : 'W', Lr = Math.max(7, 13 - Math.max(1, Math.abs(x - xt)));
      const free = (dir === 'E' && x === b && xt < b && !xs.some((q) => q >= b)) || (dir === 'W' && x === a && xt > a && !xs.some((q) => q <= a));
      if (free) r.bk[y * W + x] = 'pe' + dir + Lr; else if (Lr > 7) r.bk[y * W + x] = 'pt' + dir + (Lr - 1); } }
  // and no bole stands a bare pole between its boughs: a length of it with none takes a limb, too steep and thin to stand
  // on, rising from behind its edge (lb0, lb1), on the side away from the last; never at his head's height over the
  // ground, nor up under its crown's fork (tools/art/woods.mjs crowns: 123 or 162 px)
  if (S) for (const [x, top, g, own] of r.trunks) { if (!own) continue; const half = S.tw / 2, cr = r.feats.find((f) => /^crown\d$/.test(f.k) && f.x === x * TILE + 8);
    const busy = r.boughs.filter(([a, b]) => x >= a - 1 && x <= b + 1).map(([, , y]) => y), hi = Math.max(top + 3, cr ? Math.ceil((cr.y + (+cr.k.slice(5) < 3 ? 123 : 162)) / TILE) + 4 : 3), lo = g > H ? H - 3 : g - 6;
    let last = 1e9, side = x & 1 ? 1 : -1;
    for (let y = lo; y >= hi; y--) { if (busy.some((by) => by >= y - 5 && by <= y + 3) || last - y < 8) continue;
      k.feat('lb' + ((x + y) & 1), x * TILE + 8 + side * (half - 3), y * TILE, { z: 1.9, ...(side < 0 ? { flip: true } : {}) }); last = y; side = -side; } }
  for (const [y, gap, o] of r.canopies) k.canopyNow(y, gap, o);
  // the doorways: at the foot of each end of the room, four rows clear over the floor; in the open wood a way on has no frame
  for (const l of r.links) {
    if (l.dir !== 'W' && l.dir !== 'E') continue;
    const f = l.j * CH + l.f, e = l.dir === 'W', x = e ? 0 : W - 1, tr = ROOMS[l.to];
    r.air(x, f - 4, x, f - 1);
    r.doors.push({ x: e ? 0 : (W - 1) * TILE, y: (f - 4) * TILE, w: TILE, h: 4 * TILE, to: l.to, tx: e ? tr.w * TILE - 24 : 24, ty: (l.tj * CH + l.tf) * TILE, ...(S ? { bare: true } : {}) });
  }
  if (S) {
    r.edgeF = r.id === 'woods_end' ? 'g' : r.id === 'woods_rest' ? 'e' : r.id === 'woods_8' ? 'e' : S.e; r.lipN = 6;
    r.fillF = r.id === 'woods_8' ? 'fillrock' : r.id === 'woods_end' ? 'fill2' : S.fill; r.atl = ['tiles_woods' + r.st];
    r.wsky = { L: (WSKY[r.id] || (() => sky(r.st)))(), up: r.id === 'woods_lookout' || r.id === 'woods_canopy' ? 420 : 0 }; r.wfore = S.fore || null;
    r.feats.sort((a, b) => (a.z ?? 0) - (b.z ?? 0));
    dress(k);
  }
  if (r.theme === 'woodsc') r.lipN = 6;   // the burrows' floors too, in six variants laid in no order
  if (r.id === 'woods_crypt' || r.id === 'woods_sluice') { r.backF = 'backS'; r.edgeF = 's'; }   // the barrow's chamber: orthostats and corbelling behind, flags underfoot
  if (r.id === 'woods_0') seam(r, WEST, true, 20);
  if (r.id === 'woods_end') seam(r, EAST, false, 20);
}
export { R as WOODS };

// The Four Watches (woods_7): the shrine's bell, struck for the first time, keeps the watches again. Two waves of the
// hill's dead come up round the plinth; cut down, the shrine gives the warden's ring and its offerings, and the
// crossroads are quiet after (the bell remembers it was rung: src/bells.js).
BELL_HOOKS.watches = async (e, first) => {
  if (!first) return;
  const [{ startScenario }, { G }, { grant }] = await Promise.all([import('./scenario.js'), import('./state.js'), import('./magic.js')]);
  const r = G.room, at = (kind, x, o) => ({ kind, x: x * TILE + 8, y: 20 * TILE, ...o });
  startScenario({ type: 'ambush', title: 'THE FOUR WATCHES', text: 'THE BELL HAS RUNG. KEEP THE WATCHES UNTIL THE DEAD LIE DOWN.',
    waves: [[{ kind: 'gallowshade', x: 10 * TILE, y: 14 * TILE }, at('mourner', 40, { rise: true })], [at('mourner', 8, { rise: true }), { kind: 'gallowshade', x: 44 * TILE, y: 13 * TILE }, at('mourner', 50, { rise: true })]],
    onDone: () => { grant('ironband'); for (let i = 0; i < 12; i++) G.drops.push({ type: 'coin', x: e.x + (i - 6) * 4, y: e.y - 40, vx: (i - 6) / 5, vy: -3, t: 0, rest: false, v: 9 }); } });
  void r;
};
