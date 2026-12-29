// The City State of Phobos: the last city before the castle, inside its twelve-sided wall. Eleven districts laid out on
// the map grid west of the Vesper Road (map x -36 to -1, y -14 to 14), the way the city stands: the gate and the
// Barbican at the west, its wings around it, the Castle Approach climbing at the far east to the Castle Gate, which
// opens onto the road.
//
// The rooms are the castle's (src/castle.js: CastleRoom, link, buildRoom...), with a builder of the city's own for its
// streets: open to the sky, the district's house fronts along the back, its own furniture in the way (stalls, canals,
// stepped terraces, pitched roofs), the dead clawing up out of the earth only in the Bone Yards. Indoors (houses,
// towers, halls, gatehouses, the boss's room) is the castle's builder in the district's own tileset.
//
// The way through needs no relic (his first, the Raven Step, lies in the castle hall beyond): the city's own things
// gate its districts. A winch in the Barbican raises its inner gates; each district's lord, once dead, gives up a key,
// a seal or a lever that opens the next; the Castle Gate answers when seven of the eleven lords are dead. Secrets
// behind the castle's relics pay off on the way back. tools/check_phobos.mjs walks it all.
import { Room, ROOMS, TILE, T } from './rooms.js';
import { AREA, ABILITIES, GATES, NEEDS, CastleRoom, link, canLink, occ, K, fits, cellsOf, depths, buildRoom, rng, hashStr, addPlace, relink, join, shuffled, CW, CH, FL, DX, DY, OPP } from './castle.js';
import { KINDS, kindsFor } from './foes/index.js';
import { bookRoom } from './encounters/index.js';
import './woods.js';   // (the wood stands before the city: the Whispering Mines go down from it)
import { DESIGNED, PLANS, SIDES, HANDS } from './areas/index.js';
import { NIGHT, sky, smokes, vesperSky } from './nightsky.js';
import { BOSSES, SHAPES as ARENAS } from './bosses/index.js';

export const LAND = 'City State of Phobos';
const MID = CW / 2, HX = MID - 3;

// ---------------------------------------------------------------- the districts
// box: [x, y, w, h] on the map; target: cells to grow; lv: what lives there; gives: what its lord's room holds
// shapes: [w, h, weight] of the rooms it grows (streets are one storey and long, towers one cell wide and tall)
const STREETS = [[3, 1, 5], [4, 1, 4], [2, 1, 3], [5, 1, 1], [1, 1, 3], [1, 2, 2], [1, 3, 1], [2, 2, 1]];
export const DISTRICTS = [
  { id: 'barbican', name: 'The Barbican', lv: 1, box: [-33, -2, 6, 7], target: 6, gives: 'ph_winch', hub: [4, 1], shapes: STREETS },
  { id: 'chainmarket', name: 'The Chainmarket', lv: 2, box: [-27, -3, 8, 8], target: 36, gives: 'ph_curfew', hub: [4, 2], shapes: STREETS },
  { id: 'cinder', name: 'The Cinder Quarter', lv: 2, box: [-34, -13, 11, 11], target: 41, gives: 'ph_pennyless', hub: [3, 2], shapes: STREETS },
  { id: 'rookeries', name: 'The Rookeries', lv: 2, box: [-34, 5, 11, 10], target: 36, gives: 'ph_rook', hub: [3, -2], shapes: [[3, 1, 4], [4, 1, 3], [2, 1, 2], [1, 2, 3], [1, 3, 3], [1, 4, 1], [2, 2, 2], [1, 1, 1]] },
  { id: 'barracks', name: 'Barracks Ward', lv: 3, box: [-19, -4, 9, 9], target: 9, gives: 'ph_parade', hub: [4, 1], shapes: STREETS },
  { id: 'boneyards', name: 'The Bone Yards', lv: 3, box: [-23, -14, 10, 10], target: 10, gives: 'ph_charnel', hub: [4, 1], shapes: [[3, 1, 5], [4, 1, 4], [5, 1, 2], [2, 1, 3], [1, 1, 3], [1, 2, 2], [2, 2, 1]] },
  { id: 'wharf', name: 'The Drowned Wharf', lv: 3, box: [-23, 5, 10, 4], target: 6, gives: 'ph_sluice', hub: [3, 1], shapes: [[3, 1, 5], [4, 1, 3], [2, 1, 3], [5, 1, 1], [1, 1, 2], [1, 2, 1]] },
  { id: 'tanners', name: "Tanners' Steps", lv: 4, box: [-23, 9, 10, 6], target: 8, gives: 'ph_quiet', hub: [3, 1], shapes: STREETS },
  { id: 'magesrise', name: "Mages' Rise", lv: 4, box: [-13, -14, 11, 10], target: 10, gives: 'ph_wards', hub: [3, 1], shapes: [[3, 1, 4], [2, 1, 3], [4, 1, 2], [1, 3, 3], [1, 4, 2], [1, 2, 2], [2, 2, 1], [1, 1, 2]] },
  { id: 'dukesrow', name: "Dukes' Row", lv: 4, box: [-13, 5, 12, 10], target: 11, gives: 'ph_gilded', hub: [4, 1], shapes: STREETS },
  { id: 'approach', name: 'The Castle Approach', lv: 5, box: [-10, -4, 9, 9], target: 8, gives: null, hub: [3, 1], shapes: [[3, 1, 3], [2, 1, 3], [4, 1, 2], [1, 2, 3], [2, 2, 3], [1, 3, 1], [3, 2, 1]] },
];
// Places of the city that are no district: no lord keeps them, no gate of the city's shuts them, and they are laid whole by hand
// (HANDS in src/areas/index.js) once the districts stand, off rooms those already have. after: the district they come after on the journey.
export const EXTRAS = [
  { id: 'mines', name: 'The Whispering Mines', lv: 2, box: [-51, 1, 17, 6], after: 'barbican', gives: 'ph_break' },
  { id: 'gardens', name: 'The Hanging Gardens', lv: 3, box: [-34, 9, 11, 5], after: 'rookeries', gives: 'ph_spring' },
  { id: 'sunken', name: 'The Drowned Quarter', lv: 4, box: [-28, 13, 19, 5], after: 'tanners', gives: 'ph_skim' },
  { id: 'carnival', name: 'The Carnival of Ash', lv: 3, box: [-51, -6, 17, 6], after: 'cinder', gives: 'ph_tumble' },
  { id: 'inverted', name: 'The Inverted Keep', lv: 26, k: 21, box: [38, 11, 13, 11], after: 'spire', land: 'Under the Black Water', gives: 'ph_twin' },   // (no place of the city's: the castle's own reflection, under it. It opens when the journey is done)
];
// Where each district is entered from and through what: a gatehouse of two cells with the city's gate across it. A
// room of the district it is entered from (a stub, set down before anything grows) opens into it through a side door
// (E, W) or up or down a hatch (N, S); the gatehouse runs on east (1) or west (-1) to the new district's first room, its
// hub, `hub` cells wide. Laid out by hand so the city stands the way it is drawn: map x, y of the stub (and, for a hatch, the column it stands at).
const JOINS = [
  ['barbican', 'chainmarket', 'ph_winch', [-28, 1], 'E', 1], ['barbican', 'cinder', 'ph_winch', [-30, -2], 'N', -1], ['barbican', 'rookeries', 'ph_winch', [-30, 4], 'S', -1],
  ['chainmarket', 'barracks', 'ph_curfew', [-20, 1], 'E', 1], ['cinder', 'boneyards', 'ph_pennyless', [-24, -9], 'E', 1], ['rookeries', 'wharf', 'ph_rook', [-24, 6], 'E', 1],
  ['wharf', 'tanners', 'ph_sluice', [-18, 8], 'S', 1, { hx: 22 }], ['boneyards', 'magesrise', 'ph_charnel', [-14, -9], 'E', 1], ['tanners', 'dukesrow', 'ph_quiet', [-14, 11], 'E', 1],
  ['barracks', 'approach', 'ph_parade', [-11, 1], 'E', 1],
];
// Second ways between neighbours, opened by the same keys, laid out the same way (the far end opens into a room of the
// other district, not its hub): the warded and the gilded gates onto the Approach, a lane from the market down to the
// wharf, the curfew wall into the Bone Yards, the parade's back gate onto Dukes' Row, a burnt alley into the Cinder.
const PASSES = [
  ['magesrise', 'approach', 'ph_wards', [-6, -5], 'S', 1], ['dukesrow', 'approach', 'ph_gilded', [-5, 5], 'N', 1], ['chainmarket', 'wharf', 'ph_rook', [-21, 4], 'S', 1],
  ['barracks', 'boneyards', 'ph_charnel', [-16, -4], 'N', 1], ['barracks', 'dukesrow', 'ph_quiet', [-12, 4], 'S', 1], ['chainmarket', 'cinder', 'ph_winch', [-26, -3], 'N', -1],
];

// the keys and levers the lords keep (relics of the city: found once, kept, counted among the relics)
Object.assign(ABILITIES, {
  ph_winch: { name: 'The Barbican Winch', text: 'THE INNER GATES OF THE BARBICAN ARE UP.' },
  ph_curfew: { name: 'The Curfew Pass', text: 'THE CURFEW GATE OF BARRACKS WARD WILL OPEN.' },
  ph_pennyless: { name: 'The Pennyless Mark', text: 'THE PENNYLESS TAKE YOU FOR A FRIEND. THEIR WAY UNDER THE CINDER QUARTER IS OPEN TO YOU.' },
  ph_rook: { name: 'The Rook Key', text: 'IT UNLOCKS THE LOW ROAD GATES.' },
  ph_parade: { name: "Varkoth's Seal", text: 'THE PARADE GATE WILL OPEN TO THE CASTLE APPROACH.' },
  ph_charnel: { name: 'The Charnel Key', text: 'THE ASHWARDENS\' KEY, TAKEN BACK. IT OPENS THE CHARNEL GATES.' },
  ph_sluice: { name: 'The Sluice Wheel', text: 'THE LOCK DRAINS. THE WAY TO TANNERS\' STEPS IS OPEN.' },
  ph_quiet: { name: 'The Quiet Word', text: 'THE QUIET WATCH GIVE YOU THEIR WORD. THE GARDEN GATES OF DUKES\' ROW WILL OPEN.' },
  ph_wards: { name: 'The Ward-Breaker', text: 'THE WARDED GATE FALLS OPEN BEFORE YOU.' },
  ph_gilded: { name: 'The Gilded Key', text: 'IT OPENS THE DUKES\' REDOUBT ON THE CASTLE APPROACH.' },
  ph_spring: { name: 'The Springheel Irons', text: 'THE HEEL THROWS YOU HALF AS HIGH AGAIN. KEEP JUMP HELD AS IT LANDS.' },
  ph_skim: { name: 'The Skimming Irons', text: 'THE HEEL SPRINGS OFF WATER AS IT DOES OFF A SKULL.' },
  ph_twin: { name: 'His Own Reflection', text: 'IT COMES AWAY WITH YOU. WHATEVER YOU STRIKE, IT STRIKES A MOMENT AFTER.' },
  ph_tumble: { name: "The Tumbler's Sash", text: 'THE DODGE, IN THE AIR: HEAD OVER HEELS THE WAY YOU HOLD, ONCE A LEAP.' },
  ph_break: { name: 'The Breaker Irons', text: 'THE HEEL GOES THROUGH ROTTEN BOARDS AND CRACKED FLOORS.' },
});
// each gate: what opens it, what it says, and the frame it is drawn with (atlas `phobos`, tools/art/packs/phobos.mjs)
const PHG = {
  ph_winch: ['THE INNER PORTCULLIS IS DOWN. ITS WINCH IS IN THE BARBICAN, AND SOMEONE GUARDS IT.', 'gWinch'],
  ph_curfew: ['THE CURFEW GATE. NO ONE PASSES AFTER THE BELL WITHOUT A PASS FROM THE CHAIN DUKE.', 'gCurfew'],
  ph_pennyless: ['A CELLAR DOOR UNDER THE BURNT CHANDLERY. THE PENNYLESS OPEN IT TO A FRIEND WHO SHOWS THEIR MARK.', 'gCellar'],
  ph_rook: ['THE LOW ROAD GATE IS LOCKED FROM THE ROOFS. THE ROOF KING KEEPS ITS KEY.', 'gRook'],
  ph_parade: ['THE PARADE GATE. IT WANTS GENERAL VARKOTH\'S SEAL.', 'gParade'],
  ph_charnel: ['THE CHARNEL GATE. THE ASHWARDENS WOULD OPEN IT FOR YOU, BUT THEIR KEY WAS TAKEN FROM THEM.', 'gCharnel'],
  ph_sluice: ['THE LOCK IS FULL AND ITS GATE SHUT. SOMEONE MUST TURN THE GREAT SLUICE WHEEL.', 'gSluice'],
  ph_quiet: ['A GARDEN GATE, BARRED FROM WITHIN. THE QUIET WATCH WILL GIVE A FRIEND THE WORD.', 'gGarden'],
  ph_wards: ['A WARDED GATE. ITS WARDS HOLD WHILE THEIR WARDEN LIVES.', 'gWard'],
  ph_gilded: ['THE DUKES\' REDOUBT. ITS GILDED LOCK WANTS A GILDED KEY.', 'gGilded'],
};
for (const [g, [text, look]] of Object.entries(PHG)) { GATES[g] = { needs: g, text, look }; NEEDS[g] = [g]; }
// The Castle Gate: the city's lords hold it shut between them; it opens when seven of the eleven are dead.
export const LORDS = DISTRICTS.map((d) => d.id), LORDS_NEEDED = 7;
// a stone for each of them in the band over its passage (src/gatestones.js lights them; tools/art/phobos/approach.mjs lays the cups): the middles of the eleven cups, how far down the room they are, and the bolt after the seventh
export const STONES = { x: [261, 273, 285, 297, 309, 321, 333, 359, 371, 383, 395], y: 263, bolt: 346 };
export const lordsDown = (save) => LORDS.filter((id) => save && save.bosses && save.bosses[id]).length;
const castleNeeds = (save) => lordsDown(save) >= LORDS_NEEDED || !!(save && save.gateOpen);   // gateOpen: a journey begun beyond it (src/secrets.js)
const castleText = (save) => { const n = LORDS_NEEDED - lordsDown(save); return 'A STONE FOR EVERY LORD OF THE CITY. THE BOLT LIFTS AT SEVEN. ' + (n === 1 ? 'ONE MORE.' : ['', '', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN'][n] + ' MORE MUST FALL.'); };

// what a street of each district has in it (src/phobos.js buildStreet); the art is tools/art/phobos/
const STYLE = {
  barbican: { steps: 0.35, balc: 0.4, walk: 0.5 },
  chainmarket: { stalls: 0.8, balc: 0.5, steps: 0.2 },
  cinder: { steps: 0.3, balc: 0.3, rubble: 0.6, lot: 0.6, door: 0.5 },
  rookeries: { roofs: 0.9, balc: 0.7, door: 0.45 },
  barracks: { steps: 0.3, walk: 0.6 },
  boneyards: { earth: true, steps: 0.4, balc: 0.2 },
  wharf: { canal: 0.9, balc: 0.4 },
  tanners: { steps: 0.9, balc: 0.4, lot: 0.6, door: 0.4 },
  magesrise: { steps: 0.5, balc: 0.5, lot: 0.55 },
  dukesrow: { steps: 0.4, hedge: 0.6, balc: 0.4 },
  approach: { steps: 1, hill: true, balc: 0.3, walk: 0.4 },
};
// the width in tiles of each house front (feats h0..h5 of a district's tileset) and of its landmark (feat 'mark')
export const HOUSE_W = [6, 8, 7, 9, 5, 10], MARK_W = 16;

for (const [i, D] of DISTRICTS.entries()) {
  const B = BOSSES[D.id];
  addPlace({ id: D.id, name: D.name, order: 10 + i, lv: D.lv, k: D.lv + 2, boss: (B && B.name) || D.name, gives: D.gives, land: LAND, build: buildPhobos, box: D.box, target: D.target, phobos: true });
}

for (const D of EXTRAS) addPlace({ id: D.id, name: D.name, order: AREA[D.after].order + 0.5, lv: D.lv, k: D.k ?? D.lv + 2, gives: D.gives, land: D.land || LAND, build: buildPhobos, box: D.box, phobos: true, extra: true });

// ---------------------------------------------------------------- the plan
const inBox = (A, x, y, m = 0) => x >= A.box[0] - m && y >= A.box[1] - m && x < A.box[0] + A.box[2] + m && y < A.box[1] + A.box[3] + m;
const counter = {};
// a room of district A at map (x, y), named for its district (so the names do not move when other lands are added)
function put(A, x, y, cw, ch, kind, style, as) {   // as: a name of its own, where a hand-laid plan keeps the ones it had
  const n = as ? 0 : (counter[A.id] = (counter[A.id] || 0) + 1), r = new CastleRoom(A.id + '_' + (as || n.toString(36)), A, x, y, cw, ch, kind);
  r.style = style || (kind === 'room' && ch === 1 && cw >= 2 ? 'street' : 'in');
  for (const [cx, cy] of cellsOf(r)) occ.set(K(cx, cy), r.id);
  ROOMS[r.id] = r; A.rooms.push(r); return r;
}
function pickShape(list, R) { const s = list.reduce((a, x) => a + x[2], 0); let v = R() * s; for (const x of list) if ((v -= x[2]) < 0) return x; return list[0]; }
function grow(A, R, shapes) {
  let cells = A.rooms.reduce((s, r) => s + r.cw * r.ch, 0);
  for (let tries = 0; tries < 9000 && cells < A.target; tries++) {
    const src = A.rooms[Math.floor(R() * A.rooms.length)]; if (src.kind !== 'room') continue;
    const i = Math.floor(R() * src.cw), j = Math.floor(R() * src.ch), dir = 'EEWWNS'[Math.floor(R() * 6)];
    if (!canLink(src, i, j, dir)) continue;
    const nx = src.mapX + i + DX[dir], ny = src.mapY + j + DY[dir]; if (!inBox(A, nx, ny) || occ.has(K(nx, ny))) continue;
    let [w, h] = pickShape(shapes, R); if ((dir === 'N' || dir === 'S') && h === 1 && R() < 0.4) [w, h] = [1, 2];
    const opts = []; for (let oy = 0; oy < h; oy++) for (let ox = 0; ox < w; ox++) if (fits(nx - ox, ny - oy, w, h, (x, y) => inBox(A, x, y))) opts.push([nx - ox, ny - oy]);
    if (!opts.length) continue;
    const [x, y] = opts[Math.floor(R() * opts.length)], r = put(A, x, y, w, h, 'room');
    link(src, src.mapX + i, src.mapY + j, r, nx, ny); cells += w * h;
  }
  A.cells = cells;
}
// a one-cell room off a side of r (a place to rest, a warp stone, a secret)
function annex(A, r, kind, ok, R) {
  const opts = [];
  for (const [cx, cy] of cellsOf(r)) for (const dir of 'EW') { const i = cx - r.mapX, j = cy - r.mapY, nx = cx + DX[dir]; if (!canLink(r, i, j, dir) || occ.has(K(nx, cy)) || !ok(nx, cy)) continue; opts.push([cx, cy, nx, dir]); }
  if (!opts.length) return null;
  const [cx, cy, nx, dir] = opts[Math.floor(R() * opts.length)], s = put(A, nx, cy, 1, 1, kind);
  link(r, cx, cy, s, nx, cy); s.side = OPP[dir]; return s;
}
// A gatehouse between P and C, as JOINS lays it out: the stub of P, the gatehouse, the hub of C
function gatehouse(P, C, g, [sx, sy], dir, ext, hw, pass = false, hh = 1, o) {   // (hh: how many storeys the hub has, the way in on its lowest; less than nought, on its highest)
  const ex = sx + DX[dir], ey = sy + DY[dir], x0 = ext > 0 ? ex : ex - 1, far = ext > 0 ? x0 + 1 : x0, fx = far + ext, hx = ext > 0 ? fx : fx - hw + 1, hy = hh < 0 ? ey : ey - hh + 1, HH = Math.abs(hh);
  const stub = ROOMS[occ.get(K(sx, sy))] || put(P, sx, sy, 1, 1, 'room');
  if (stub.area !== P.id || !fits(x0, ey, 2, 1, () => true) || !fits(hx, hy, hw, HH, () => true)) throw new Error('the gate from ' + P.id + ' into ' + C.id + ' does not fit');
  const v = put(C, x0, ey, 2, 1, 'vest'); v.gate = 'seal'; v.ph = g; v.flip = ext < 0; v.from = P.id;
  link(stub, sx, sy, v, ex, ey, o);
  const first = pass ? (ROOMS[occ.get(K(fx, ey))] || put(C, fx, ey, 1, 1, 'room')) : put(C, hx, hy, hw, HH, 'room'); if (!pass) first.hub = true; else v.pass = [P.id, C.id];
  link(v, far, ey, first, fx, ey);
  return { v, first };
}
// rooms of one district that no way joins to the rest (two seeds grew apart): join them where they touch, or lay a
// lane of one-cell rooms across the free cells between
function stitch(A, R) {
  for (let n = 0; n < 60; n++) {
    const D = depths(A), lost = A.rooms.filter((r) => !D.has(r.id)); if (!lost.length) return;
    const opts = [];
    for (const r of lost) for (const [cx, cy] of cellsOf(r)) for (const dir of 'EWNS') {
      const t = ROOMS[occ.get(K(cx + DX[dir], cy + DY[dir]))]; if (!t || t.area !== A.id || !D.has(t.id) || !t.gen) continue;
      const i = cx - r.mapX, j = cy - r.mapY, ti = cx + DX[dir] - t.mapX, tj = cy + DY[dir] - t.mapY;
      if (canLink(r, i, j, dir) && canLink(t, ti, tj, OPP[dir])) opts.push([r, cx, cy, t, cx + DX[dir], cy + DY[dir]]);
    }
    if (opts.length) { const o = opts[Math.floor(R() * opts.length)]; link(o[0], o[1], o[2], o[3], o[4], o[5]); continue; }
    // a lane: breadth first over free cells from the lost rooms to a cell beside a reached room
    const prev = new Map(), q = [];
    for (const r of lost) for (const [cx, cy] of cellsOf(r)) for (const dir of 'EW') { const nx = cx + DX[dir]; if (!occ.has(K(nx, cy)) && inBox(A, nx, cy, 1) && canLink(r, cx - r.mapX, cy - r.mapY, dir) && !prev.has(K(nx, cy))) { prev.set(K(nx, cy), [r, cx, cy]); q.push([nx, cy]); } }
    let end = null;
    while (q.length && !end) {
      const [x, y] = q.shift();
      for (const dir of 'EWNS') { const nx = x + DX[dir], ny = y + DY[dir], t = ROOMS[occ.get(K(nx, ny))];
        if (t && t.area === A.id && D.has(t.id) && t.gen && canLink(t, nx - t.mapX, ny - t.mapY, OPP[dir])) { end = [x, y, t, nx, ny]; break; }
        if (!occ.has(K(nx, ny)) && inBox(A, nx, ny, 1) && !prev.has(K(nx, ny))) { prev.set(K(nx, ny), [x, y]); q.push([nx, ny]); } }
    }
    if (!end) throw new Error('rooms of ' + A.id + ' cut off from the rest');
    const path = []; let c = [end[0], end[1]]; while (true) { path.unshift(c); const p = prev.get(K(c[0], c[1])); if (p.length === 3) { path.unshift(p); break; } c = p; }
    const [r0, cx0, cy0] = path.shift(); let last = r0, lx = cx0, ly = cy0;
    for (const [x, y] of path) { const nr = put(A, x, y, 1, 1, 'room'); link(last, lx, ly, nr, x, y); last = nr; lx = x; ly = y; }
    link(last, lx, ly, end[2], end[3], end[4]);
  }
}
// The lord's room: off the deepest room that has the space, the arena (its size is the boss's own, SHAPES in
// src/bosses/index.js), and past it the room that holds what the lord kept.
function lordRooms(A, R) {
  const D = depths(A), rooms = A.rooms.filter((r) => r.kind === 'room' && !r.hub).sort((a, b) => (D.get(b.id) || 0) - (D.get(a.id) || 0));
  const [aw, ah] = ARENAS[A.id] || [2, 1];
  for (const m of [0, 1, 2]) for (const r of rooms) for (const [cx, cy] of cellsOf(r)) for (const dir of 'EW') {
    const i = cx - r.mapX, j = cy - r.mapY, d = DX[dir]; if (j !== r.ch - 1 || !canLink(r, i, j, dir)) continue;
    const ax = d > 0 ? cx + 1 : cx - aw, ay = cy - ah + 1, relX = d > 0 ? cx + aw + 1 : cx - aw - 1, ok = (x, y) => inBox(A, x, y, m);
    if (!fits(ax, ay, aw, ah, ok) || occ.has(K(relX, cy)) || !ok(relX, cy)) continue;
    const arena = put(A, ax, ay, aw, ah, 'boss'); link(r, cx, cy, arena, cx + d, cy);
    const rel = put(A, relX, cy, 1, 1, 'relic'); link(arena, relX - d, cy, rel, relX, cy); rel.side = OPP[dir]; rel.gives = A.gives;
    A.arena = arena; A.relic = rel; A.approach = r; return;
  }
  const [bx, by, bw, bh] = A.box, rows = []; for (let y = by - 2; y < by + bh + 2; y++) { let t = ''; for (let x = bx - 2; x < bx + bw + 2; x++) { const o = occ.get(K(x, y)); t += !o ? '.' : o.startsWith(A.id) ? (ROOMS[o].kind === 'room' ? 'r' : 'x') : '#'; } rows.push(t); }
  throw new Error('no room for the lord of ' + A.id + '\n' + rows.join('\n'));
}

// The Gate of Phobos, seen from outside (a hand-made room, painted by tools/art/phobos/gate.mjs): the road out of the
// woods, the moat and the drawbridge over it, the drum towers of the gatehouse and the twelve-sided wall going up out
// of sight, then the gate passage that he walks through into the Barbican.
// The drawbridge is a leaf of oak let down from a stone pier that stands out into the moat from the gate (src/gatescene.js
// raises and lowers it): `bridge` the tiles the leaf lies on when it is down, `pier` the stone that carries its trunnion,
// `leaf` the leaf itself (its length and thickness, and the trunnion it turns on, in world px), `water` the moat's face.
export const GATE = { W: 120, H: 25, F: 21, bridge: [54, 69], pier: [70, 77], moat: [50, 81], passage: [86, 119], roof: 8,
  leaf: { L: 256, T: 16, x: 1114, y: 344 }, water: 24 };
function phobosGate() {
  const { W, H, F } = GATE;
  const r = new Room('phobos_gate', 'The Gate of Phobos', W, H, { lv: 1, theme: 'phobos_gate', music: 'road', land: LAND, start: [4 * TILE, F * TILE], mapX: -36, mapY: 1, mapW: 3, mapH: 1, wide: true, sky: 'barbican', order: 9 });
  // under the wood's last sky: the city burning over its walls, its three smokes, the moon come round behind the drum (src/world.js drawSky)
  r.wsky = { night: NIGHT[6], L: sky(6, { moon: { fx: 0.68, y: 62 }, drop: ['woods_s6near', 'woods_s6mid'], swap: { woods_s6far: 'woods_endfar', woods_s6glow: { s: 'woods_endglow', y: 302 }, smoke: { y: 270, plumes: smokes(160, 172, 1.9).map((q, i) => (i ? { ...q, h: q.h * 0.56 } : q)) } } }) };   // (only the smoke well clear of the moon climbs past it)
  r.noPlate = true;   // painted whole: nothing of the shared landmark plates stands in it
  r.solid(0, F, 49, H - 1);                     // the road from the woods, and the counterscarp
  r.solid(GATE.bridge[0], F, GATE.bridge[1], F); // the drawbridge's leaf, let down over the moat (taken up again while it stands raised: src/gatescene.js)
  r.solid(GATE.pier[0], F, GATE.pier[1], H - 1); // the stone pier it is let down from
  r.solid(50, F + 1, 53, H - 1); r.solid(78, F + 1, 81, H - 1);   // the moat's walls
  r.solid(50, F, 53, F); r.solid(78, F, W - 1, H - 1);             // the leaf's seat on the bank, and the gatehouse floor
  r.solid(GATE.passage[0], 0, W - 1, GATE.roof - 1);   // the gatehouse over the gate passage: its winch chamber, cut open
  r.pits = [[GATE.bridge[0] * TILE, (GATE.bridge[1] + 1) * TILE]];
  r.zone(6, 44, F, { kinds: ['walker', 'walker', 'mourner'], max: 2, every: 240 });   // the dead on the road, out of the fields by it
  r.ent('candle', 82, F); r.ent('candle', 117, F);
  r.ent('sign', 3, F, { text: 'THE CITY STATE OF PHOBOS' });
  r.ent('sign', 47, F, { text: 'THE GATE OF PHOBOS. OPEN FROM THE DAWN BELL TO THE DUSK BELL. THE WATCH KEEPS IT BETWEEN.' });
  // The sheriff's seizure cart. Step off the shaft onto its bound cargo.
  r.plat(19, 22, F - 2).plat(23, 28, F - 4);
  r.ent('chest', 25, F - 4, { item: 'arms', id: 'phobos_gate:gibbet' });   // under the gibbet: what the hanged man had on him
  r.zone(94, 108, F, { kinds: ['watchman'], max: 1, every: 200, lv: r.lv });   // the Lantern Watch keeps the passage
  r.door(0, F - 4, 1, 4, 'woods_end', 0, 0);    // back into the woods (src/woods.js: the end of the forest trek)
  for (const [x, y] of cellsOf({ mapX: -36, mapY: 1, cw: 3, ch: 1 })) occ.set(K(x, y), r.id);
  ROOMS[r.id] = bookRoom(r); return r;
}

// ---------------------------------------------------------------- the whole city
function layout() {
  const gate = phobosGate();
  for (const D of DISTRICTS) { const A = AREA[D.id]; A.rooms = []; A.D = D; }
  // The Barbican: its yard just inside the gate passage
  const B = AREA.barbican;
  const yard = put(B, -33, 0, 4, 2, 'room'); yard.hub = true; B.vest = yard;
  yard.links.push({ dir: 'W', i: 0, j: 1, to: gate.id, ti: 2, tj: 0, f: FL, tf: GATE.F, hx: HX, bare: true });
  gate.door(GATE.W - 1, GATE.F - 4, 1, 4, yard.id, 2, CH + FL, { leaf: false });   // the passage runs straight out into the yard: no leaf on either side
  // the top of the Approach: the Gate Captain's arena, and the Castle Gate past it (its east side on the road)
  summit(AREA.approach);
  // every gatehouse and every district's first room, set down before anything grows; then each district grows
  for (const [from, to, g, stub, dir, ext, o] of JOINS) { const C = AREA[to]; const { v } = gatehouse(AREA[from], C, g, stub, dir, ext, C.D.hub[0], false, C.D.hub[1], o); C.vest = v; C.from = from; C.gate = g; }
  for (const [a, b, g, stub, dir, ext] of PASSES) gatehouse(AREA[a], AREA[b], g, stub, dir, ext, 1, true);
  for (const D of DISTRICTS) {
    const A = AREA[D.id], R = rng(7000 + hashStr(D.id) % 997);
    // a district whose whole plan is laid by hand (src/areas/) is not grown: it sets its own rooms down, its lord's too
    if (HANDS[D.id]) { HANDS[D.id]({ A, room: (x, y, w, h, kind = 'room', o) => Object.assign(put(A, x, y, w, h, kind, undefined, o && o.as), o || {}), join, relink }); A.cells = A.rooms.reduce((n, q) => n + q.cw * q.ch, 0); continue; }
    grow(A, R, D.shapes); stitch(A, R); if (D.id !== 'approach') lordRooms(A, R);
  }
  // loops, places to rest, warp stones, secrets and chests
  const SECRETS = ['slide', 'seal', 'fake', 'grate', 'spirit', 'dark', 'gaol', 'high', 'high', 'slide'];
  for (const D of DISTRICTS) {
    const A = AREA[D.id], R = rng(7200 + hashStr(D.id) % 997), ok = (x, y) => inBox(A, x, y), D0 = depths(A);
    if (!HANDS[D.id]) for (const r of [...A.rooms]) if (r.kind === 'room') for (const [cx, cy] of cellsOf(r)) for (const dir of 'EWNS') {
      const t = ROOMS[occ.get(K(cx + DX[dir], cy + DY[dir]))]; if (!t || t === r || t.area !== A.id || t.kind !== 'room') continue;
      if (r.links.some((l) => l.to === t.id) || R() > 0.18) continue;
      const i = cx - r.mapX, j = cy - r.mapY, ti = cx + DX[dir] - t.mapX, tj = cy + DY[dir] - t.mapY;
      if (canLink(r, i, j, dir) && canLink(t, ti, tj, OPP[dir])) link(r, cx, cy, t, cx + DX[dir], cy + DY[dir]);
    }
    const deep = Math.max(...A.rooms.map((r) => D0.get(r.id) || 0)), at = (lo, hi) => shuffled(A.rooms.filter((r) => r.kind === 'room' && (D0.get(r.id) ?? 99) >= lo && (D0.get(r.id) ?? 99) <= hi), R);   // the same on every engine (a sort with a random comparator is not: the checker walked a city nobody played)
    const one = (kind, list, o = ok) => { for (const r of list) { const w = annex(A, r, kind, o, R); if (w) return w; } return null; };
    if (SIDES[D.id]) {
      // a district laid out by hand names its own side rooms (src/areas/): [kind, map x, map y, the room it opens off, gate, prize]
      for (const [kind, x, y, from, gate, prz] of SIDES[D.id]) { const f = ROOMS[from], dir = cellsOf(f).some(([cx, cy]) => cx === x + 1 && cy === y) ? 'W' : 'E', s = put(A, x, y, 1, 1, kind);
        link(f, x - DX[dir], y, s, x, y); s.side = OPP[dir]; if (kind === 'warp' && !A.warp) A.warp = s; if (kind === 'secret') { s.gate = gate; s.prize = prz; } }
    } else {
    // by the way in: a place to rest and a warp stone; a stone deep in; a place to rest at the lord's door
      A.warp = one('warp', at(0, 2)) || one('warp', at(0, 4)); one('save', at(0, 2)) || one('save', at(0, 4)); one('warp', at(Math.ceil(deep * 0.55), deep));
      if (A.approach) { const n = A.approach; if (!annex(A, n, 'save', (x, y) => inBox(A, x, y, 2), R)) one('save', at(Math.ceil(deep * 0.6), deep), (x, y) => inBox(A, x, y, 2)); }
      // secrets: behind the castle's relics, found on the way back
      for (let s = 0, n = 0; s < 60 && n < 3; s++) {
        const r = A.rooms[Math.floor(R() * A.rooms.length)]; if (r.kind !== 'room') continue;
        const sec = annex(A, r, 'secret', ok, R); if (!sec) continue;
        sec.gate = SECRETS[(n * 3 + hashStr(D.id)) % SECRETS.length]; sec.prize = n === 2 ? 'arms' : (hashStr(D.id) + n) % 2 ? 'life' : 'mana'; n++;
      }
    }
    for (const r of A.rooms) if (r.kind === 'room' && R() < 0.22) r.chest = R() < 0.3 ? 'arms' : 'gold';
  }
  for (const D of DISTRICTS) if (PLANS[D.id]) PLANS[D.id]({ relink, join });   // a designed district's own changes to the plan: door heights, hatch columns, loops
  for (const D of EXTRAS) { const A = AREA[D.id]; A.rooms = []; A.D = D; HANDS[D.id]({ A, room: (x, y, w, h, kind = 'room', o) => Object.assign(put(A, x, y, w, h, kind, undefined, o && o.as), o || {}), join, relink }); A.cells = A.rooms.reduce((n, q) => n + q.cw * q.ch, 0); }
  // the Vesper Road's west end walks into the Castle Gate (an open way off the road's edge, not a painted door)
  const cg = AREA.approach.castlegate, road = ROOMS.road;
  if (road) { road.outdoor = true; road.wsky = vesperSky(); }
  if (road && !road.doors.some((d) => d.to === cg.id)) road.door(0, 19, 1, 4, cg.id, CW - 3, FL);
}
// The Castle Approach ends at the top of the hill: the Gate Captain's arena (its size is the boss's own), and past it
// the Castle Gate itself, the last cell of the city, its east side on the road (map x 0, y 1); a room of the Approach
// below the arena's west door, that the Approach grows from.
function summit(A) {
  const [aw, ah] = ARENAS.approach || [2, 1], gx = -1, gy = 1, ax = gx - aw, ay = gy - ah + 1;
  const arena = put(A, ax, ay, aw, ah, 'boss'), cg = put(A, gx, gy, 1, 1, 'room', 'castlegate');
  cg.fixed = true; cg.lock = { needs: castleNeeds, text: castleText }; A.castlegate = cg; A.arena = arena;   // lock: what a hand-built gate (src/areas/approach.js) bars it with
  link(arena, gx - 1, gy, cg, gx, gy);
  cg.links.push({ dir: 'E', i: 0, j: 0, to: 'road', ti: 0, tj: 0, f: FL, tf: 23, hx: HX, bare: true });
  const st = put(A, ax - 1, gy, 1, 1, 'room'); link(st, ax - 1, gy, arena, ax, gy); A.approach = st;
}

// ---------------------------------------------------------------- laying out a room's tiles
// the city's foes that raise the dead (only where the dead can come up: a zone not walked into from the edge), and those
// set in place by hand (never by a zone): the wall archer on a wall-walk, the garrotter in a doorway
const RAISERS = ['necromancer', 'lich', 'bonewitch'];
const placeable = (k, area) => !!(KINDS[k] && (KINDS[k].areas || []).includes(area));
function buildPhobos(r) {
  if (DESIGNED[r.area]) DESIGNED[r.area](r, buildInside);   // a district rebuilt by hand (src/areas/)
  else if (r.style === 'street') buildStreet(r); else if (r.style === 'castlegate') buildCastleGate(r); else buildInside(r);
  // the hanged man hangs from a ceiling low enough that his feet are over a man's head: only in the gibbet rooms
  for (const z of r.zones) { if (!r.gibbet) z.kinds = z.kinds.filter((k) => k !== 'hanged'); if (z.from === 'edge') z.kinds = z.kinds.filter((k) => !RAISERS.includes(k) && !(KINDS[k] && KINDS[k].spawn === 'earth')); }
  r.zones = r.zones.filter((z) => z.kinds.length);
}
function buildInside(r) {
  // indoors: the castle's builder, in the district's tileset (its inner wall, back frame `backIn`)
  const prize = r.kind === 'secret' && r.prize === 'arms'; if (prize) r.prize = 'life';
  buildRoom(r);
  const B = BOSSES[r.area]; r.outdoor = r.kind === 'boss' && !!(B && B.outdoor); r.backF = r.outdoor ? 'back' : 'backIn';
  if (r.kind === 'vest' && r.ph) for (const b of r.bars) Object.assign(b, { kind: 'phobos', needs: r.ph, text: GATES[r.ph].text, look: GATES[r.ph].look });
  if (prize) { const v = r.ents.find((e) => e.type === 'vessel'); if (v) Object.assign(v, { type: 'chest', item: 'arms', id: r.id }); }
  // the hand-made room on the far side of a door (the gate of the city) is walked into at its own floor
  for (const d of r.doors) { const t = ROOMS[d.to]; if (t && !t.gen) { const l = r.links.find((k) => k.to === d.to); if (l) d.ty = l.tf * TILE; } }
  // indoors nobody is set in place: the archer keeps to the walls, the garrotter to the doors of the street
  r.ents = r.ents.filter((e) => !(e.type === 'foe' && (e.kind === 'wallarcher' || e.kind === 'garrotter')));
  // a gibbet room of the Barracks Ward or the Approach: its ceiling brought down to sixteen tiles over the floor, the
  // hanged men under it
  if (r.kind === 'room' && r.ch === 1 && placeable('hanged', r.area) && !r.links.some((l) => l.dir === 'N' || l.dir === 'S') && rng(hashStr(r.id + 'g'))() < 0.6) {
    const top = FL - 16, W = r.w, low = r.ents.some((e) => e.y < (top + 2) * TILE) || r.liquids.length;
    let clear = !low; for (let y = 0; clear && y < top; y++) for (let x = 0; x < W; x++) if (r.bm && r.bm[y * W + x]) { clear = false; break; }
    if (clear) { for (let y = 0; y < top; y++) for (let x = 0; x < W; x++) if (r.at(x, y) !== T.SOLID) r.set(x, y, T.SOLID);
      r.gibbet = true; r.feats = (r.feats || []).filter((f) => f.y > (top + 4) * TILE || !/^col/.test(f.k));
      const z = r.zones[0]; if (z) { if (!z.kinds.includes('hanged')) z.kinds = [...z.kinds.slice(0, 2), 'hanged']; } else r.zone(3, W - 4, FL, { kinds: ['hanged'], max: 2, every: 260, from: 'edge', lv: AREA[r.area].lv }); }
  }
}
// shared by the street and the castle gate: the doorways at the ends and the hatches, as the castle's builder makes them
function ways(r, wall) {
  const W = r.w, H = r.h;
  for (const l of r.links) {
    const f = l.j * CH + l.f;
    if (l.dir === 'W' || l.dir === 'E') {
      const e = l.dir === 'W', t = ROOMS[l.to], bare = l.bare || (t && t.gen && t.style === 'street' && r.style === 'street');
      if (bare) { if (e) r.air(0, 0, wall - 1, f - 1); else r.air(W - wall, 0, W - 1, f - 1); }
      else if (e) r.air(0, f - 4, wall - 1, f - 1); else r.air(W - wall, f - 4, W - 1, f - 1);
      const ty = t && t.gen ? l.tj * CH + l.tf : l.tf;
      r.doors.push({ x: e ? 0 : (W - 1) * TILE, y: (f - 4) * TILE, w: TILE, h: 4 * TILE, to: l.to, tx: e ? (t ? t.w : CW) * TILE - 24 : 24, ty: ty * TILE, bare });
    } else if (l.dir === 'N') {
      const x0 = l.i * CW + l.hx;
      if (!l.drop) for (let y = 2, s = 0; y <= FL - 2; y += 3, s ^= 1) { if (y === 2) r.plat(x0 + 3, x0 + 7, y); else if (s) r.plat(x0 - 2, x0 + 2, y); else r.plat(x0 + 3, x0 + 7, y); }   // a scaffold of ledges up to it
    } else { const x0 = l.i * CW + l.hx; for (let x = x0; x <= x0 + 5; x++) { r.set(x, H - 2, T.PLAT); r.set(x, H - 1, T.AIR); } }
  }
}
// A street: open to the sky, the district's house fronts along the back, its furniture in the way.
const WALL = 3;   // a closed end is the flank of a house, three tiles thick
function buildStreet(r) {
  const A = AREA[r.area], S = STYLE[A.id] || {}, R = rng(hashStr(r.id)), W = r.w, H = r.h, lv = A.lv;
  Object.assign(r, { bars: [], liquids: [], rings: [], feats: [], outdoor: true, inner: [WALL, W - WALL], earth: null, walks: null });
  r.air(WALL, 0, W - 1 - WALL, FL - 1);
  ways(r, WALL);
  // columns kept clear: the doorways, and a hatch's scaffold or trap
  const busy = new Uint8Array(W);
  const keep = (a, b) => { for (let x = Math.max(0, a); x <= Math.min(W - 1, b); x++) busy[x] = 1; };
  keep(0, WALL + 5); keep(W - WALL - 6, W - 1);
  for (const l of r.links) if (l.dir === 'N' || l.dir === 'S') keep(l.i * CW + l.hx - 4, l.i * CW + l.hx + 9);
  const free = (a, b) => { if (a < 0 || b >= W) return false; for (let x = a; x <= b; x++) if (busy[x]) return false; return true; };
  const span = (len) => { for (let t = 0; t < 30; t++) { const a = WALL + 6 + Math.floor(R() * (W - 2 * WALL - 12 - len)); if (free(a - 1, a + len)) { keep(a - 1, a + len); return a; } } return -1; };
  const cells = r.cw, hub = r.hub;
  // the landmark of the district stands in the middle of its hub
  if (hub) { const a = (W >> 1) - (MARK_W >> 1); if (free(a, a + MARK_W - 1)) { keep(a - 1, a + MARK_W); r.feats.push({ k: 'mark', x: (a + MARK_W / 2) * TILE, y: FL * TILE }); } }
  for (let c = 0; c < cells; c++) {
    // a raised terrace with stairs at both ends: the street climbs and falls (tanners' steps, the hill of the Approach)
    if (R() < (S.steps || 0)) { const h = 2 + Math.floor(R() * (S.hill ? 4 : 3)), len = 6 + Math.floor(R() * 10), a = span(len + 2 * h); if (a >= 0) {
      for (let k = 0; k < h; k++) { r.set(a + k, FL - 1 - k, T.UP); r.solid(a + k, FL - k, a + k, FL - 1); r.set(a + 2 * h + len - 1 - k, FL - 1 - k, T.DOWN); r.solid(a + 2 * h + len - 1 - k, FL - k, a + 2 * h + len - 1 - k, FL - 1); }
      r.solid(a + h, FL - h, a + h + len - 1, FL - 1); } }
    // pitched roofs to run over (the Rookeries: the street is the roofs)
    if (R() < (S.roofs || 0)) { const h = 3 + Math.floor(R() * 3), top = 1 + Math.floor(R() * 4), a = span(2 * h + top); if (a >= 0) {
      for (let k = 0; k < h; k++) { r.set(a + k, FL - 1 - k, T.UP); r.solid(a + k, FL - k, a + k, FL - 1); r.set(a + 2 * h + top - 1 - k, FL - 1 - k, T.DOWN); r.solid(a + 2 * h + top - 1 - k, FL - k, a + 2 * h + top - 1 - k, FL - 1); }
      r.solid(a + h, FL - h, a + h + top - 1, FL - 1); } }
    // a canal across the street: a quay edge, the water, a quay; some have a plank bridge
    if (R() < (S.canal || 0)) { const len = 3 + Math.floor(R() * 3), a = span(len); if (a >= 0) {
      r.air(a, FL, a + len - 1, FL); r.liquids.push({ kind: 'water', x0: a, y0: FL, x1: a + len - 1, y1: FL });
      if (R() < 0.35) r.plat(a, a + len - 1, FL - 1); } }
    // market stalls: an awning to stand on over each
    if (R() < (S.stalls || 0)) for (let n = 0; n < 2; n++) { const a = span(5); if (a >= 0) { r.plat(a, a + 4, FL - 4); r.feats.push({ k: 'stall', x: (a + 2.5) * TILE, y: FL * TILE }); } }
    // a gallery or a jettied balcony over the street, and sometimes a second over it
    if (R() < (S.balc || 0)) { const len = 4 + Math.floor(R() * 4), a = span(len); if (a >= 0) { r.plat(a, a + len - 1, FL - 4); if (R() < 0.5) { const b = a + (R() < 0.5 ? -3 : 3); if (free(b, b + len - 1) || true) r.plat(Math.max(WALL + 1, b), Math.min(W - WALL - 2, b + len - 1), FL - 8); } } }
    // a wall-walk along the ward (Barracks): a long ledge high up, stairs of ledges to it
    if (R() < (S.walk || 0)) { const len = 12 + Math.floor(R() * 8), a = span(len); if (a >= 0) { r.plat(a, a + 3, FL - 4); r.plat(a + 4, a + len - 1, FL - 8); (r.walks ||= []).push([a + 4, a + len - 1, FL - 8]); } }
    // a clipped hedge or a garden wall, low enough to vault
    if (R() < (S.hedge || 0)) { const len = 3 + Math.floor(R() * 4), a = span(len); if (a >= 0) r.solid(a, FL - 2, a + len - 1, FL - 1); }
    // fallen beams and rubble (the burnt quarter)
    if (R() < (S.rubble || 0)) { const len = 2 + Math.floor(R() * 3), a = span(len); if (a >= 0) r.solid(a, FL - 1, a + len - 1, FL - 1); }
  }
  // a lot of bare earth (a burnt plot, a physic bed, a tan-yard): the only ground the dead rise from outside the Bone Yards
  if (S.lot && R() < S.lot) { const len = 8 + Math.floor(R() * 6), a = span(len); if (a >= 0) r.earth = [[a, a + len - 1]]; }
  // the house fronts along the back, on whatever flat ground there is, alleys between some
  const floorRow = (x) => { for (let y = 1; y < H; y++) { const t = r.at(x, y); if (t !== T.AIR) return t === T.SOLID ? y : -1; } return -1; };
  for (let x = WALL + (R() < 0.5 ? 0 : 1); x < W - WALL - 2;) {
    if (r.feats.some((f) => f.k === 'mark' && Math.abs(f.x / TILE - x) < MARK_W / 2 + 0.5)) { x++; continue; }
    const k = Math.floor(R() * HOUSE_W.length), w = HOUSE_W[k], y = floorRow(x); let ok = y > 0 && x + w <= W - WALL;
    for (let i = 0; ok && i < w; i++) if (floorRow(x + i) !== y || r.feats.some((f) => f.k === 'mark' && Math.abs(f.x / TILE - (x + i)) < MARK_W / 2)) ok = false;
    if (!ok) { x++; continue; }
    r.feats.push({ k: 'h' + k, x: (x + w / 2) * TILE, y: y * TILE }); x += w + (R() < 0.3 ? 1 + Math.floor(R() * 3) : 0);
  }
  // the people of the place, and the dead. The dead only claw up out of earth: the whole street in the Bone Yards, a
  // lot of bare earth in the others that have one (a burnt plot, a physic bed, a tan-yard), and only there.
  const t = A.k - 3, earthK = (k) => KINDS[k].spawn === 'earth' || RAISERS.includes(k);
  const pool = kindsFor(A.id).filter((k) => KINDS[k].spawn !== 'ceiling' && (S.earth || KINDS[k].spawn !== 'earth'));
  const dead = t < 2 ? ['walker', 'walker', 'mourner'] : ['walker', 'mourner', 'guard'];
  const pick = (list, n) => { const o = []; for (let i = 0; i < 30 && o.length < n && list.length; i++) { const k = list[Math.floor(R() * list.length)]; if (!o.includes(k) && R() >= (KINDS[k].rare || 0)) o.push(k); } return o; };
  const kinds = pool.length ? pick(pool.filter((k) => S.earth || !RAISERS.includes(k)), 2 + Math.floor(R() * 3)) : dead;
  if (kinds.length) r.zone(WALL + 2, W - WALL - 3, FL, { kinds, max: Math.min(3, 1 + r.cw), every: Math.max(150, 260 - t * 8), from: S.earth ? undefined : 'edge', lv });
  if (r.earth) { const [a, b] = r.earth[0], ek = kindsFor(A.id).filter(earthK); if (ek.length) r.zone(a, b, FL, { kinds: pick(ek, 2), max: 2, every: Math.max(170, 280 - t * 8), lv, earth: true }); }
  const stand = (x) => r.at(x, FL) === T.SOLID && r.at(x, FL - 1) === T.AIR && r.at(x, FL - 2) === T.AIR && r.at(x, FL - 3) === T.AIR && !busy[x];
  // set in place: an archer on the wall-walk, a strangler waiting in a house door
  if (r.walks && placeable('wallarcher', A.id) && R() < 0.7) { const [a, b, y] = r.walks[0]; r.ents.push({ type: 'foe', kind: 'wallarcher', x: (R() < 0.5 ? b - 1 : a + 2) * TILE + 8, y: y * TILE }); }
  if (S.door && placeable('garrotter', A.id) && R() < S.door) for (const f of r.feats) { if (f.k[0] !== 'h') continue; const k = +f.k.slice(1), half = (HOUSE_W[k] * TILE) / 2, x = Math.round((f.x + (k % 2 ? half - 18 : 17 - half)) / TILE);
    if (x > WALL + 10 && x < W - WALL - 10 && f.y === FL * TILE && stand(x) && !r.ents.some((e) => Math.abs(e.x / TILE - x) < 3)) { r.ents.push({ type: 'foe', kind: 'garrotter', x: x * TILE + 8, y: FL * TILE }); break; } }
  if (r.chest) for (let i = 0; i < 12; i++) { const x = WALL + 4 + Math.floor(R() * (W - 2 * WALL - 8)); if (stand(x)) { r.ent('chest', x, FL, { item: r.chest === 'gold' ? 'gold' : 'arms', id: r.id }); break; } }
  for (let x = WALL + 8; x < W - WALL - 8; x += 18 + Math.floor(R() * 14)) if (stand(x) && R() < 0.6) r.ent('brazier', x, FL);   // fire baskets in the street
  if (hub) r.ent('sign', W / 2 - MARK_W / 2 - 2, FL, { text: (HUBS[A.id] || A.name).toUpperCase() });
}
// the places that matter, named where he stands in them
const HUBS = { barbican: 'Barbican Yard', chainmarket: 'The Chainmarket Square', cinder: 'The Burnt Chandlery', rookeries: 'Washing Galleries', barracks: 'The Parade Ground', boneyards: 'Lych Row', wharf: 'The Fish Quay', tanners: 'Skein Lane', magesrise: 'The Warded Tower', dukesrow: 'The Ducal Gardens', approach: 'The Switchbacks' };
// The Castle Gate: the last of the city. The arena's door at its west, the gate across the middle (it opens when
// seven of the city's lords are dead), and the road beyond at its east end.
function buildCastleGate(r) {
  const W = r.w, H = r.h;
  Object.assign(r, { bars: [], liquids: [], rings: [], feats: [], outdoor: true, inner: [WALL, W - WALL] });
  r.air(WALL, 0, W - 1 - WALL, FL - 1); ways(r, WALL);
  const g0 = MID - 2, g1 = MID + 1;
  r.solid(g0, 0, g1, FL - 6);   // the gate tower over the passage, out of sight above
  r.bars.push({ kind: 'phobos', look: 'gCastle', x0: MID, y0: FL - 5, x1: MID, y1: FL - 1, needs: castleNeeds, text: castleText });
  r.bm[(FL - 3) * W + MID] = 1; for (let y = FL - 5; y <= FL - 1; y++) r.bm[y * W + MID] = 1;
  r.feats.push({ k: 'gateL', x: g0 * TILE, y: FL * TILE }, { k: 'gateR', x: (g1 + 1) * TILE, y: FL * TILE });   // the drum towers either side of it
  r.ent('brazier', MID - 12, FL); r.ent('brazier', MID + 11, FL);
  r.ent('sign', MID - 12, FL, { text: 'THE CASTLE GATE' });
  r.spawns = [{ kind: 'vesperguard', x: (MID - 7) * TILE + 8, y: FL * TILE }];   // the gate's own warden: a Vesperguard of the Iron Garrison stands before the grid
}

layout();
export const PHOBOS_ROOMS = [...DISTRICTS, ...EXTRAS].flatMap((D) => AREA[D.id].rooms);
