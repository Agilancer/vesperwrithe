// The Gallowswood: the long trek east from Bellmourn's gate to the walls of Phobos, through a night forest too thick for
// the moon. A place of its own on the map grid (x -66 to -39), laid out here room by room, by hand, with the castle's
// pieces (src/castle.js): rooms are CastleRooms whose tiles this module lays out (`build`), joined by the castle's links,
// painted at run time from the 'woods' tileset (tools/art/woods.mjs) and its props (tools/art/deco/woods.mjs).
//
// The way runs west to east on map row 0: the Gallows Road under the first elms, the Blackbrook (a rope bridge, half
// fallen), the Woodcutters' Camp, Rootfall Hollow, the Sallowrun (stepping stones and a fallen trunk), the Hunter's Hut
// with its lookout in the crowns above, a wayside shrine of the Four Watches, the Twisted Grove (a ravine), the Grey Ford
// on the Leat, a place to rest, a warp stone, and the road out of the trees to the gates of Phobos (`phobos_gate`).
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
// the trek, west to east
const R = {
  w0: room('woods_0', -66, 0, 3, 1, { lv: 0 }),
  w1: room('woods_1', -63, -1, 2, 2, { lv: 0 }),
  w2: room('woods_2', -61, 0, 3, 1, { lv: 0 }),
  w3: room('woods_3', -58, 0, 2, 1),
  w4: room('woods_4', -56, 0, 2, 2),
  s1: room('woods_sett', -57, 1, 1, 1, { kind: 'secret', theme: 'woodsc', gate: 'slide' }),
  w5: room('woods_5', -54, 0, 3, 1),
  w6: room('woods_6', -51, 0, 2, 1),
  w6c: room('woods_lookout', -51, -1, 2, 1),
  w7: room('woods_7', -49, 0, 1, 1),
  w8: room('woods_8', -48, 0, 3, 2),
  s2: room('woods_crypt', -49, 1, 1, 1, { kind: 'secret', theme: 'woodsc', gate: 'grate' }),
  w9: room('woods_9', -45, 0, 3, 1),
  sv: room('woods_rest', -42, 0, 1, 1, { kind: 'save' }),
  wp: room('woods_warp', -41, 0, 1, 1, { kind: 'warp' }),
  end: room('woods_end', -40, 0, 2, 1),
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

// A door across a seam: its far side is another land's room, which may not be built yet (the game holds him back with
// "THE WAY ON IS NOT OPEN YET"). Where he comes out is read from that room's own door back here, when he walks through.
function seam(r, to, west, f) {
  const d = { x: west ? 0 : (r.w - 1) * TILE, y: (f - 4) * TILE, w: TILE, h: 4 * TILE, to, seam: true };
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
  const W = r.w, H = r.h, Rn = rng(hashStr(r.id + ':woods'));
  r.bars = []; r.liquids = []; r.rings = []; r.feats = []; r.surf = new Array(W).fill(H - 2); r.slope = new Array(W).fill(0);
  const inb = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
  const set = (x, y, t) => r.set(x, y, t), mark = (x, y, v) => { if (inb(x, y)) r.bm[y * W + x] = v; };
  const solid = (x0, y0, x1, y1) => r.solid(x0, y0, x1, y1), air = (x0, y0, x1, y1) => r.air(x0, y0, x1, y1);
  const feat = (k, px, py, o = {}) => r.feats.push({ k, x: Math.round(px), y: Math.round(py), ...o });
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
      r.liquids.push({ kind: 'water', x0, y0: top, x1, y1: bed - 1, ...o });
    },
    // something solid he stands on that the tileset does not paint (a boulder, a log, a woodpile): its own picture
    block(x0, x1, y0, y1, pic, o = {}) {
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { set(x, y, T.SOLID); mark(x, y, 1); }
      if (pic) feat(pic, x0 * TILE, (y1 + 1) * TILE, o);
    },
    // a boulder of w columns standing on the ground (or the bed) with its top on row y0
    rock(x0, w, y0, foot) { const f = foot ?? Math.max(...Array.from({ length: w }, (_, i) => r.surf[x0 + i])); const h = Math.min(6, f - y0); k.block(x0, x0 + w - 1, y0, f - 1, `rk${w}x${h}`); for (let x = x0; x < x0 + w; x++) if (f - y0 > 6) solid(x, y0 + 6, x, f - 1); },
    // a fallen trunk lying on the ground, two rows high (solid), or spanning a gap as a one-way way across
    log(x0, x1, y0, span = false) {
      if (span) { for (let x = x0; x <= x1; x++) { set(x, y0, T.PLAT); mark(x, y0, 5); } }
      else for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x1; x++) { set(x, y, T.SOLID); mark(x, y, 1); }
      const p = span ? 'lp' : 'lg', bot = (y0 + (span ? 1 : 2)) * TILE;
      feat(p + 'L', x0 * TILE, bot); for (let x = x0 + 1; x < x1; x++) feat(p + 'M' + ((x * 7 + x0) % 3), x * TILE, bot); feat(p + 'R', x1 * TILE, bot);
    },
    // a bough: a one-way ledge (the tileset paints it as a branch)
    bough(x0, x1, y) { for (let x = x0; x <= x1; x++) if (r.at(x, y) === T.AIR) set(x, y, T.PLAT); },
    // planks (bridges, the hut's porch, the lookout): one-way, painted by their own pictures
    planks(x0, x1, y, pic = 'pk') { for (let x = x0; x <= x1; x++) { set(x, y, T.PLAT); mark(x, y, 5); feat(pic + ((x * 5) % 3), x * TILE, (y + 1) * TILE); } },
    // a great tree: its trunk from the ground at column x up out of the top of the room, the crown over it
    tree(x, o = {}) {
      const g = o.foot ?? r.surf[x], cx = x * TILE + 8, v = o.v ?? (x % 3);
      feat('tkB' + v, cx, g * TILE);
      for (let y = g * TILE - 30, n = 0; y > -40; y -= 32, n++) feat('tkM' + ((n + x) % 3), cx, y);
      if (o.crown !== false) feat('crown' + (x % 3), cx, (o.crownY ?? 5) * TILE);
    },
    // a thin tree or a sapling (no boughs), further back
    sapling(x, o = {}) { const g = o.foot ?? r.surf[x]; feat('sap' + (x % 3), x * TILE + 8, g * TILE); },
    // the canopy along the top of the room: leaf masses, light coming down between them
    canopy(y = 5, gap = 0.5) { for (let px = -40; px < W * TILE + 40; px += 88 + Math.floor(Rn() * 40)) feat('cn' + Math.floor(Rn() * 4), px, y * TILE + Math.floor(Rn() * 20) - 10); for (let px = 60; px < W * TILE; px += 200 + Math.floor(Rn() * 160)) if (Rn() < gap) feat('shaft' + Math.floor(Rn() * 2), px, (y + 1) * TILE); },
    // a picture standing on the ground at column x (its foot on the surface): huts, stones, tents, the shrine
    stand(pic, x, o = {}) { feat(pic, x * TILE + (o.dx ?? 8), (o.foot ?? r.surf[x]) * TILE + (o.dy ?? 0)); },
    ent: (type, x, y, o) => r.ent(type, x, y, o),
    foe(kind, x, y) { if (KINDS[kind]) r.ents.push({ type: 'foe', kind, x: x * TILE + 8, y: y * TILE }); },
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
  // the Gallows Road leaves the town: the trees thin to the west, a waystone, a gibbet, the first elms
  woods_0(k) {
    k.ground([['f', 10], ['u', 2], ['f', 9], ['d', 1], ['f', 14], ['u', 1], ['f', 12], ['d', 2], ['f', 8], ['u', 1], ['f', 10], ['d', 1], ['f', 9], ['u', 1], ['f', 3], ['d', 1]], 20);
    k.canopy(4, 0.7);
    for (const x of [58, 86, 104, 116]) k.tree(x);
    for (const x of [22, 46, 70, 95, 111]) k.sapling(x);
    k.stand('waystone', 6); k.sign(6, 'THE GALLOWS ROAD. BELLMOURN BEHIND, PHOBOS THROUGH THE WOOD TO THE EAST.');
    k.stand('gibbet', 16);
    k.log(40, 45, 16);
    k.rock(62, 3, 17);
    k.bough(83, 89, 15); k.bough(90, 96, 11); k.bough(100, 107, 14); k.bough(106, 112, 10);
    k.ent('chest', 108, 10, { item: 'gold', id: 'woods_0:gold' });
    k.zones(48, 118, ['walker', 'footpad', 'crow', 'bramble', 'lycan'], { max: 2, every: 260 });
    k.air(30, 110, 19, ['willowisp']);
  },
  // the Elder Elms: two great trees, the way along their feet and a climb up their boughs into the crowns
  woods_1(k) {
    k.ground([['f', 8], ['u', 1], ['f', 6], ['u', 1], ['f', 10], ['d', 2], ['f', 12], ['u', 1], ['f', 8], ['d', 1]], 45);
    k.canopy(2, 0.6);
    k.tree(20, { crownY: 4 }); k.tree(60, { crownY: 3 }); k.tree(38, { crownY: 2 }); for (const x of [8, 48, 74]) k.sapling(x);
    // up the west elm
    k.bough(22, 27, 40); k.bough(15, 20, 36); k.bough(22, 28, 32); k.bough(14, 20, 28); k.bough(21, 29, 24);
    // the walk through the crowns, a perch with a chest, and the east elm's boughs back down
    k.bough(30, 44, 21); k.bough(46, 56, 17); k.bough(55, 63, 21);
    k.bough(62, 68, 25); k.bough(56, 61, 29); k.bough(63, 69, 33); k.bough(57, 62, 37); k.bough(64, 70, 41);
    k.ent('chest', 51, 17, { item: 'gold', id: 'woods_1:gold' });
    // high in the west crown, out of reach of anything that only jumps: a life vessel
    k.bough(34, 40, 5); k.ent('vessel', 36.5, 5, { what: 'life', id: 'woods_vessel_elm' });
    k.zones(2, 77, ['walker', 'wolf', 'mourner', 'sporepod', 'tick'], { max: 2 });
    k.air(10, 70, 45, ['willowisp']); k.air(20, 66, 21, ['willowisp']);
  },
  // the Blackbrook: a rope bridge, half of it fallen in; under it a chest on the bed that only the Tidebreath reaches
  woods_2(k) {
    k.ground([['f', 14], ['u', 1], ['f', 8], ['u', 2], ['f', 61], ['d', 3]], 20);
    k.water(36, 84, 19, 24);
    k.canopy(4, 0.4);
    k.tree(10); k.tree(27); k.tree(96); k.tree(112); k.sapling(104); k.sapling(18);
    k.stand('post', 35, { dx: 4, foot: 17 }); k.stand('post', 85, { dx: 12, foot: 17 });
    k.planks(36, 49, 17); k.planks(55, 67, 17); k.planks(72, 84, 17);
    k.feat('pkbrR', 50 * TILE, 18 * TILE); k.feat('pkbrL', 71 * TILE, 18 * TILE);
    for (let x = 36; x <= 84; x++) if ((x < 50 || x > 54) && (x < 68 || x > 71)) k.feat('rope' + ((x * 3) % 2), x * TILE, (17 - 2) * TILE + 2 + Math.round(Math.sin(((x - 35) / 50) * Math.PI) * 10));
    k.rock(76, 2, 21, 24); k.rock(44, 3, 22, 24);
    k.ent('chest', 61, 24, { item: 'arms', id: 'woods_2:arms' });
    for (const x of [42, 58, 70, 80]) k.foe(x === 70 ? 'grindylow' : x === 58 ? 'nix' : 'grindylow', x, 24);
    k.foe('hedgeknife', 101, 20);
    k.zones(2, 34, ['walker', 'footpad', 'crow']); k.zones(86, 118, ['footpad', 'boar', 'walker']);
    k.air(30, 90, 17, ['willowisp']);
  },
  // the Woodcutters' Camp, taken over by the road's thieves
  woods_3(k) {
    k.ground([['f', 31], ['u', 1], ['f', 29], ['d', 1]], 20);
    k.canopy(4, 0.8);
    k.tree(8); k.tree(70); k.sapling(60); k.sapling(30);
    k.stand('tent', 18); k.stand('tent', 46);
    k.stand('fire', 37, { foot: 19 });
    k.block(52, 56, 16, 18, 'woodpile');
    k.stand('stump', 28); k.stand('sawbuck', 63);
    k.bough(57, 63, 13); k.bough(64, 70, 9);
    k.ent('chest', 41, 19, { item: 'gold', id: 'woods_3:gold' });
    k.foe('hedgeknife', 54, 16); k.foe('footpad', 32, 19);
    k.zones(2, 77, ['footpad', 'waylayer', 'hedgeknife', 'poacher'], { max: 2, every: 240, not: [[50, 58]] });
  },
  // Rootfall Hollow: the ground falls away into a sinkhole and climbs out again; a low way under the roots to a sett
  woods_4(k) {
    k.ground([['f', 5], ['d', 5], ['f', 3], ['s', 3], ['f', 4], ['d', 4], ['f', 2], ['s', 4], ['f', 3], ['d', 3], ['f', 2], ['s', 3], ['f', 6], ['s', 3],
      ['f', 14], ['u', 5], ['f', 2], ['s', -3], ['f', 3], ['u', 4], ['f', 1], ['s', -3], ['f', 2], ['u', 4], ['f', 1], ['s', -3], ['f', 2], ['u', 3]], 20);
    // the sett's way in: two rows high, under the roots of the west bank (only the Low Road goes in)
    k.carve(0, 41, 3, 44); k.carve(4, 43, 36, 44);
    k.canopy(3, 0.9);
    k.tree(46, { crownY: 4 }); k.tree(24, { foot: k.top(24) }); k.sapling(68); k.sapling(54);
    k.bough(46, 52, 37); k.bough(40, 45, 33);
    k.stand('roots', 36, { foot: 42 });
    k.zones(37, 52, ['mireghoul', 'walker', 'rootgnawer', 'mourner', 'centipede'], { max: 3, every: 200 });
    k.zones(2, 30, ['walker', 'mandrake', 'shroom']); k.zones(53, 79, ['mireghoul', 'tick']);
    k.air(20, 60, 45, ['woodwraith']);
  },
  // the Sallowrun: stepping stones, a fallen trunk laid over two of them, an islet with a dead willow
  woods_5(k) {
    k.ground([['f', 8], ['u', 1], ['f', 101], ['d', 1]], 20);
    k.water(22, 97, 20, 24);
    for (let x = 70; x <= 78; x++) { k.solid(x, 19, x, 24); k.r.surf[x] = 19; }
    k.canopy(4, 0.5);
    k.tree(12); k.tree(104); k.tree(116); k.sapling(74, { foot: 19 }); k.sapling(4);
    k.rock(26, 3, 19); k.rock(33, 2, 18); k.rock(39, 3, 19); k.rock(43, 3, 18); k.rock(57, 3, 18); k.log(46, 56, 18, true);
    k.rock(64, 2, 19); k.rock(83, 2, 18); k.rock(89, 3, 19); k.rock(94, 2, 18);
    k.stand('willow', 74, { foot: 19 });
    for (const x of [31, 50, 61, 81, 87]) k.foe(x === 61 ? 'weirwarden' : x === 50 ? 'nix' : 'grindylow', x, 24);
    k.zones(2, 20, ['walker', 'bramble']); k.zones(99, 118, ['lycan', 'footpad', 'boar']);
    k.air(20, 100, 19, ['willowisp']);
  },
  // the Hunter's Hut: his porch roof and the boughs over it climb to the lookout in the crowns (woods_lookout)
  woods_6(k) {
    k.ground([['f', 10], ['u', 2], ['f', 14], ['d', 1], ['f', 20], ['u', 1], ['f', 12], ['d', 2]], 20);
    k.canopy(1, 0.3);
    k.tree(50); k.tree(16); k.tree(70); k.sapling(5);
    k.stand('hut', 37, { foot: 19, dx: 0 });
    k.planks(30, 44, 14, 'eave');
    k.block(28, 29, 17, 18, 'barrels');
    k.bough(45, 51, 11); k.bough(52, 58, 7); k.bough(45, 52, 3);
    k.bough(12, 19, 14); k.bough(20, 26, 10);
    k.stand('rack', 24); k.stand('lantern', 46, { foot: 18 });
    k.zones(2, 77, ['lycan', 'lycanwhelp', 'wolf'], { max: 2, every: 240 });
    k.foe('moonhowler', 64, 18);
  },
  // the lookout, up in the crowns over the hut: a hunter's platform, and a perch only the Raven Step reaches
  woods_lookout(k) {
    for (let x = 0; x < k.W; x++) k.feat('cnb' + (x % 3), x * TILE + 8, k.H * TILE + 8);
    k.bough(40, 55, 24); k.bough(32, 39, 21); k.bough(24, 31, 18); k.bough(15, 24, 15);
    k.planks(60, 72, 17, 'pk'); k.bough(56, 61, 21);
    k.stand('lookout', 66, { foot: 18, dx: 0 });
    k.ent('chest', 69, 17, { item: 'gold', id: 'woods_lookout:gold' });
    k.bough(8, 14, 7); k.ent('chest', 11, 7, { item: 'arms', id: 'woods_lookout:arms' });
    k.tree(28, { foot: 26, crown: false }); k.tree(52, { foot: 26, crown: false });
    for (const [x, y] of [[4, 6], [30, 3], [60, 5], [76, 8], [46, 9]]) k.feat('cn' + (x % 4), x * TILE, y * TILE);
    k.air(10, 70, 21, ['willowisp'], { max: 2 });
  },
  // a wayside shrine of the Four Watches: its bell-cote stands, its bell has not rung in forty years
  woods_7(k) {
    k.ground([['f', 12], ['u', 1], ['f', 14], ['d', 1]], 20);
    k.canopy(3, 1);
    k.tree(5); k.tree(35);
    k.block(15, 24, 18, 18, null); k.stand('shrine', 20, { foot: 18, dx: 0 }); k.feat('plinth', 15 * TILE, 19 * TILE);
    k.ent('candle', 14, 19); k.ent('candle', 25, 19);
    k.sign(19, 'A SHRINE OF THE FOUR WATCHES. WHILE ITS BELL RANG, THE DEAD OF THE WOOD KEPT THEIR BEDS.', 18);
    k.zones(2, 38, ['mourner', 'walker'], { max: 1, every: 300 });
    k.air(2, 38, 19, ['woodwraith', 'gallowshade']);
  },
  // the Twisted Grove: a ravine, a cave at its foot that leads to the shrine's crypt, a hanging tree over it
  woods_8(k) {
    k.ground([['f', 19], ['s', 25], ['f', 76], ['u', 4], ['f', 2], ['s', -3], ['f', 2], ['u', 3], ['f', 2], ['s', -3], ['f', 1], ['u', 3], ['f', 1], ['s', -3], ['f', 1], ['u', 3], ['s', -3]], 20);
    k.carve(0, 41, 18, 44);                  // the cave to the crypt
    k.bough(21, 24, 41); k.bough(19, 22, 37); k.bough(23, 26, 33); k.bough(19, 22, 29); k.bough(23, 26, 25); k.bough(19, 21, 22);
    k.water(52, 63, 45, 46, { wade: true });
    k.canopy(3, 0.6);
    k.tree(40, { crownY: 4 }); k.tree(8); k.tree(80, { crownY: 6 }); k.sapling(66); k.sapling(30); k.sapling(118);
    k.bough(30, 50, 18); k.bough(44, 50, 26); k.bough(36, 42, 30);
    k.stand('gallows', 12);
    k.stand('cave', 18, { foot: 45, dx: 0 });
    k.rock(70, 3, 43); k.log(84, 90, 43);
    k.zones(20, 94, ['mireghoul', 'lankghast', 'walker', 'rootgnawer', 'shroom', 'treant'], { max: 3, every: 200 });
    k.zones(1, 18, ['lycan', 'footpad', 'mandrake']);
    k.foe('lycan', 76, 45);
    k.air(20, 100, 45, ['woodwraith', 'willowisp'], { max: 2 }); k.air(1, 18, 20, ['willowisp']);
  },
  // the Grey Ford on the Leat: shallows over the gravel, three deep runs to jump, the old ferry sunk at its post
  woods_9(k) {
    k.ground([['f', 6], ['u', 1], ['f', 16], ['d', 2], ['f', 72], ['u', 2], ['f', 14], ['d', 1]], 20);
    const runs = [[42, 46], [62, 66], [82, 86]];
    // the shallows, a gravel bar (dry: he gets his breath, and the wood remembers where he stood) before each deep run
    let a = 23; for (const [x0, x1] of runs) { k.liquid(a, x0 - 4); k.water(x0, x1, 20, 24); a = x1 + 1; } k.liquid(a, 98);
    k.canopy(4, 0.4);
    k.tree(10); k.tree(110); k.sapling(16); k.sapling(104);
    k.stand('willow', 56, { foot: 21 }); k.bough(52, 58, 17); k.stand('willow', 92, { foot: 21 });
    k.stand('ferrypost', 30, { foot: 21 }); k.stand('raft', 72, { foot: 21 });
    for (const [x0, x1] of runs) k.foe(x0 === 62 ? 'weirwarden' : x0 === 82 ? 'nix' : 'grindylow', (x0 + x1) >> 1, 24);
    k.zones(2, 22, ['lycan', 'walker', 'wolf']); k.zones(99, 118, ['lycan', 'hedgeknife', 'poacher']);
    k.air(20, 100, 20, ['willowisp']);
  },
  // a place to rest before the city: a stone of the Watches in a clearing
  woods_rest(k) {
    k.ground([['f', 40]], 20); k.canopy(3, 1); k.tree(4); k.tree(35);
    k.ent('save', 19.5, 20, { id: 'woods_rest' }); k.ent('candle', 13, 20); k.ent('candle', 26, 20);
  },
  // the warp stone, in a ring of old standing stones
  woods_warp(k) {
    k.ground([['f', 40]], 20); k.canopy(3, 1); k.tree(5); k.tree(34);
    for (const x of [9, 14, 25, 30]) k.stand('standing' + (x % 2), x);
    k.ent('warp', 19.5, 20, { id: 'woods_warp' });
  },
  // the road out of the trees: paved again, a milestone, the city's walls over the last of the wood
  woods_end(k) {
    k.ground([['f', 18], ['u', 1], ['f', 30], ['d', 1]], 20);
    k.canopy(3, 0.4);
    k.tree(6); k.tree(30); k.sapling(44); k.sapling(60);
    k.stand('milestone', 66); k.sign(66, 'PHOBOS. THE CITY STATE KEEPS ITS GATES, AND ITS GATES KEEP THE WOOD OUT.');
    k.stand('cart', 52);
    k.zones(2, 70, ['footpad', 'waylayer'], { max: 1, every: 320 });
  },
  // the sett under the roots of Rootfall Hollow: what the badgers left, and what the thieves hid
  woods_sett(k) {
    k.ground([['f', 40]], 20); k.solid(0, 0, 39, 9); k.solid(0, 10, 4, 15); k.solid(33, 10, 39, 13);
    k.ent('vessel', 9.5, 20, { what: 'mana', id: 'woods_vessel_sett' }); k.ent('chest', 18, 20, { item: 'gold', id: 'woods_sett:gold' });
    k.stand('bones', 25); k.stand('rootcurtain', 30, { foot: 14 });
  },
  // the crypt under the shrine: a grate a few steps in, a life vessel on the founder's tomb
  woods_crypt(k) {
    k.ground([['f', 40]], 20); k.solid(0, 0, 39, 11);
    k.solid(28, 12, 31, 14); for (let y = 15; y <= 19; y++) { k.set(29, y, T.SOLID); k.mark(29, y, 1); }
    k.bar(29, 15, 19);
    k.block(10, 15, 18, 19, 'tomb'); k.ent('vessel', 12.5, 18, { what: 'life', id: 'woods_vessel_crypt' }); k.ent('candle', 6, 20); k.ent('candle', 19, 20);
  },
};

// ------------------------------------------------------------------------------------------------ building a room
function build(r) {
  const k = kit(r), W = r.w, H = r.h;
  k.liquid = (x0, x1) => { k.water(x0, x1, 20, 21, { wade: true }); };   // the ford's shallows: a row of water over the gravel
  k.bar = (x, y0, y1) => r.bars.push({ kind: 'grate', x0: x, y0, x1: x, y1, ...GATES.grate });
  r.air(0, 0, W - 1, H - 1);
  (BUILD[r.id] || ((kk) => kk.ground([['f', W]], 20)))(k);
  // the doorways: at the foot of each end of the room, four rows clear over the floor
  for (const l of r.links) {
    if (l.dir !== 'W' && l.dir !== 'E') continue;
    const f = l.j * CH + l.f, e = l.dir === 'W', x = e ? 0 : W - 1, tr = ROOMS[l.to];
    r.air(x, f - 4, x, f - 1);
    r.doors.push({ x: e ? 0 : (W - 1) * TILE, y: (f - 4) * TILE, w: TILE, h: 4 * TILE, to: l.to, tx: e ? tr.w * TILE - 24 : 24, ty: (l.tj * CH + l.tf) * TILE });
  }
  if (r.id === 'woods_0') seam(r, WEST, true, 20);
  if (r.id === 'woods_end') seam(r, EAST, false, 20);
}
export { R as WOODS };
