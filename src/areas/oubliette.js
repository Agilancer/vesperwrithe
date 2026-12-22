// The Oubliette, room by room: the castle's gaol, under the Ossuary, read the way a prisoner was taken down through
// it. He comes in through the gaol gate from the Ossuary's crypts into the turnkeys' lodge, where the keys hang and the
// grate in the floor is the mouth of the oubliette itself; west of it the Well of Cells (the wing's hub), the tiers of
// cells round an open well; the pit under the lodge, the winch shaft and the pit foot under it, the forgotten gaol cut in
// the rock; the guard tower, the gaoler's walk and the cell block over the question room; the treadwheel hall and the
// hoist down into the gibbet yard; the guardroom, the condemned cell, the Hall of Judgement, the cistern; and the pit-
// mouth where the Gaoler waits.
// Its ways up are stairs, each its own shape: the well's long flight across its floor and the flights between its
// galleries, the winch shaft's stack, the tower's stone stair, the pit foot's one long run up its wall, the cistern's
// and the walk's turning climbs to their hatches, the hall's straight down its wall with a half-landing, the yard's up
// to its gibbet walk, the short flights over the treadwheel's plinth and onto the walk's dais. The Wall Kick
// climbs the oubliette's throat back up into the lodge; the grapple's rings hang under the traps that are only ever
// fallen through (the hoist, the pit-mouth, the cell block's, the question room's, the cistern's broken floor), but not
// under the guardroom's: nobody let down into the condemned cell climbed out. The Grave Dive breaks the cistern's
// rotten floor into the forgotten gaol. The Lantern is the prize: a veil of black stands inside the cistern's door from the
// guardroom, the stair up to the well seen past it, and only a light passes it (the short way from the gibbet yard
// back to the well and the lodge).
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Every room but the Gaoler's pit is painted whole (tools/art/castle/oubliette.mjs,
// its pieces tools/art/castle/gaol.mjs); the pit keeps the old library (assets/oubliette/). A lamp is painted where a way needs one.
import { TILE, ROOMS, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, GATES } from '../castle.js';
import { kit } from '../areakit.js';
import { cellarDeep, gaolDeep } from '../nightsky.js';

// what is seen beyond a room's arches: tier over tier of cells, or (`wet`) the cisterns
const beyond = (r, o = {}) => { r.wsky = o.wet ? cellarDeep(o) : gaolDeep(o); if (o.wet) r.drift = 'spores'; };
const open = (r, K, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); if (r.after) { r.after(); delete r.after; } };
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// the grapple's rings over a hatch, its middle at column cx (a tile edge: the hatch's six columns either side of it)
const ring = (r, cx, ...ys) => { for (const y of ys) r.rings.push({ x: Math.round(cx * TILE), y: y * TILE }); };
// The solid foot of a flight that stands on a floor (foot column fx, row fy, climbing toward d): the dead space under its
// first three steps built up in masonry. It makes the flight a bridge (src/rooms.js flightAt): walked onto from its foot.
const base = (K, fx, fy, d) => { for (let k = 1; k <= 3; k++) K.solid(fx + d * k, fy - k + 1, fx + d * k, fy); return K; };
// a flight up from the floor of row f at column fx toward d, n steps, on its solid foot
const rise = (K, fx, f, d, n) => { (d > 0 ? K.up(fx, f - 1, n) : K.down(fx - n + 1, f - n, n)); return base(K, fx, f - 1, d); };
// a flight built solid under every step down to the floor of row f (a stair in the masonry: a ramp)
const ramp = (K, fx, f, d, n) => { (d > 0 ? K.up(fx, f - 1, n) : K.down(fx - n + 1, f - n, n)); for (let k = 1; k < n; k++) K.solid(fx + d * k, f - k, fx + d * k, f - 1); return K; };
// a veil of black one column wide (src/castle.js GATES.dark): only a light goes through it
const veil = (r, x, y0, y1) => { r.bars.push({ kind: 'dark', x0: x, y0, x1: x, y1, ...GATES.dark }); for (let y = y0; y <= y1; y++) r.bm[y * r.w + x] = 1; };
// A rotten slab: six tiles of floor the Grave Dive breaks for good (src/enemies.js plungeLand), over a way only fallen through
const slab = (r, x0, y0) => { r.after = () => { r.solid(x0, y0, x0 + 5, y0 + 1); for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x0 + 5; x++) r.bm[y * r.w + x] = 4; r.crack = { x0, y0, x1: x0 + 5, y1: y0 + 1 }; }; };

const ROOM = {
  // ARRIVE, REST. The Turnkeys' Lodge: where a prisoner was signed in, the keys on their board behind the desk, the ledger
  // on its stand, the font by the door to the well. In the floor the grate over the oubliette's mouth: what was put down
  // it was forgotten, and he goes down it the same way (the throat under it is climbed back only by the Wall Kick).
  // Nothing waits here.
  oubliette_8k(r, K) {
    beyond(r, { dx: 60 }); K.air(1, 2, 38, 22).solid(1, 2, 6, 8).solid(33, 2, 38, 8);
    K.candles(23, 13, 27);
    K.ent('save', 9, 23, { id: r.id }).ent('sign', 31, 23, { text: 'THE GAOL OF THE CASTLE. WHAT GOES DOWN THE OUBLIETTE IS FORGOTTEN: THE WORD MEANS IT. THE KEYS HANG ON THE BOARD. THE LIGHT WENT DOWN WITH THE GAOLER.' });
    r.noGarrison = true;
  },
  // The Oubliette: the bottle dungeon under the lodge, a narrow throat through the rock opening into a corbelled pit with
  // an earth floor, the names and the days scratched on its walls. Fallen into from the lodge's grate; the throat's smooth
  // cheeks are climbed back only by the Wall Kick. A low door west into the well's foot, a door east into the winch shaft.
  // Nothing lives in it: what was put down it was forgotten, and its bones are all that is left.
  oubliette_8m(r, K) {
    K.air(1, 2, 38, 22);
    K.solid(1, 2, 16, 13).solid(23, 2, 38, 13);   // the rock round the throat, its cheeks smooth down to row 13
    K.solid(1, 14, 10, 15).solid(29, 14, 38, 15).solid(1, 16, 4, 17).solid(35, 16, 38, 17);   // the bottle's corbelled shoulders
    r.noGarrison = true;
  },
  // SET PIECE, THE HUB. The Well of Cells: three tiers of cells round an open well, the turnkeys' galleries along its
  // walls. One long flight crosses the well from its floor up to the lodge's gallery; from there a flight back over it to
  // the tower's catwalk, and one more up to the top tier, where the wayring's door is. In the floor the trap down into the
  // cistern; the doors to the question room and the oubliette at the foot. A turnkey walks the catwalk, the first.
  oubliette_8l(r, K) {
    beyond(r, { up: -400 }); K.air(1, 2, 38, 72);
    rise(K, 6, 73, 1, 25).solid(31, 48, 38, 49);   // the long flight across the well to the lodge's gallery
    K.down(27, 39, 9).solid(1, 39, 8, 40).plat(9, 26, 39);   // back over it to the tower's catwalk
    K.up(10, 38, 16).solid(26, 23, 38, 24);   // up to the top tier and the wayring's door
    K.candles(73, 3, 35, 17); K.candles(39, 4);
    K.foe('turnkey', 18, 39);   // on the catwalk over the well, alone: the first
    K.foe('chatterskull', 25, 53).foe('chatterskull', 21, 57).foe('fettered', 18, 28);   // on the long flight; in the well's air
    r.debut = 'turnkey';
    r.calm = [[1, 58, 38, 73], [22, 31, 38, 48], [1, 31, 17, 39], [26, 15, 38, 23]];   // the well's floor (three ways in); the lodge's gallery and the catwalk's east end; the tower's catwalk; the top tier
  },
  // A SHAFT, three storeys. The Winch Shaft: the cage hoist's shaft from the oubliette's level down to the pit foot, the
  // winch house at its head, the cage hung in the open east half. Its stair turns three times, landing to landing on the
  // cage frame, from the trap at its foot to the grating under the winch. Convicts still wind it, the first.
  oubliette_8n(r, K) {
    beyond(r, { dx: 220, up: -420 }); K.air(1, 2, 38, 72);
    rise(K, 14, 73, 1, 12).plat(26, 29, 61);
    K.down(13, 48, 13).plat(9, 12, 48).up(13, 47, 12).plat(25, 28, 36).down(12, 23, 13);
    K.solid(1, 23, 11, 24).plat(13, 18, 23).solid(19, 23, 38, 24);   // the winch house's floor, the grating over the stair's head
    K.candles(23, 30); K.candles(73, 13, 18);
    K.foe('convict', 34, 73);   // at the cage's foot, alone: the first
    K.foe('knitbones', 10, 48).foe('knitbones', 27, 61).foe('chatterskull', 31, 73);
    r.debut = 'convict';
    r.calm = [[1, 14, 38, 23], [1, 64, 13, 73]];   // the pit's door; the secret's; the trap from the pit foot
  },
  // The Pit Foot: where the cage came down, the spoil of the shaft tipped along the floor; one long stair straight up the
  // pit's wall from the far end to the shaft's trap (the shaft above turns on its landings; here the way up is a single
  // run, nowhere to stop on it). A starveling crouches in the spoil at the stair's foot, the first.
  oubliette_8r(r, K) {
    beyond(r, { dx: 480 }); K.air(1, 2, 38, 22);
    rise(K, 27, 23, -1, 21).plat(6, 6, 2);   // the long stair up the wall to the trap
    K.candles(23, 4);
    K.foe('starveling', 32, 23);   // in the spoil by the stair's foot, alone: the first
    K.foe('rat', 37, 23).foe('grub', 30, 23);
    r.debut = 'starveling';
    r.calm = [[1, 2, 10, 23], [3, 2, 14, 13]];   // the gaol's door; under the trap
  },
  // The Forgotten Gaol: three screens of cells cut in the living rock and given up when the shaft was sunk, an earth floor,
  // the sump in its middle, the dripstone grown over the cell fronts. A rock shelf with a stair to it; the cistern's rotten
  // floor over the east end (dived through: the grapple's rings under it the way back up). The first time the dark comes
  // up out of the earth and its braziers must be lit. A wraith drifts through the cells, the first.
  oubliette_8s(r, K) {
    beyond(r, { wet: 1, dx: 200 }); K.air(1, 2, 118, 22);
    K.up(17, 22, 2).solid(19, 21, 26, 22).down(27, 21, 2); K.up(53, 22, 3).solid(56, 20, 61, 22).down(62, 20, 3);   // the rock humps of the old floor, steps cut to each
    K.up(30, 22, 6).solid(36, 17, 50, 18);   // the rock shelf over the west cells
    K.air(70, 23, 82, 23); r.liquids.push({ kind: 'water', wade: true, x0: 70, y0: 23, x1: 82, y1: 23 });   // the sump
    ring(r, 91, 14, 7, 1);
    K.ent('brazier', 23, 21, { kindle: true }).ent('brazier', 46, 17, { kindle: true }).ent('brazier', 66, 23, { kindle: true });
    K.foe('wraith', 54, 9);   // over the humps, alone: the first
    K.foe('knitbones', 44, 17).foe('shroud', 100, 2).foe('sporepod', 60, 20).foe('knitbones', 106, 23);
    r.debut = 'wraith';
    r.calm = [[1, 2, 12, 23], [82, 2, 100, 23], [106, 2, 118, 23]];   // the hall's door; under the cistern's floor; the pit foot's door
    r.scen = { type: 'kindle', title: 'THE FORGOTTEN GAOL', text: 'NO ONE HAS LIT A FIRE DOWN HERE SINCE THE SHAFT WAS SUNK, AND THE DARK HAS COME UP OUT OF THE EARTH. KINDLE EVERY BRAZIER.', note: 'KINDLE THE BRAZIERS', won: 'THE GAOL IS LIT',
      zone: [42, 2, 50, 22], pool: ['knitbones', 'shroud', 'knitbones'], max: 3, every: 130 };
  },
  // A SHAFT, three storeys. The Guard Tower: the turnkeys' stone stair up the tower's wall from the guard floor (the well's
  // door) to the gaoler's walk, and on up the tower past a landing to the top, where a door opens on a dark closet. A
  // crossbowman holds the landing, the first; a bone serpent coils in the tower's air.
  oubliette_8p(r, K) {
    K.air(1, 2, 38, 63);
    ramp(K, 21, 64, -1, 16).solid(1, 48, 5, 63);   // the stone stair up the tower's wall to the walk's door
    K.up(4, 47, 12).plat(16, 20, 36).up(21, 35, 13).solid(34, 23, 38, 24);   // up the tower past its landing to the top
    K.candles(64, 24); K.candles(23, 36);
    K.foe('boltwarden', 18, 36);   // on the landing, alone: the first
    K.foe('boneserpent', 30, 42);
    r.debut = 'boltwarden';
    r.calm = [[22, 54, 38, 64], [1, 40, 5, 48], [30, 15, 38, 23]];   // the well's door; the walk's; the closet's
  },
  // The Question Room: where the turnkeys put their questions, the brand hearths along the back wall, the maiden open in
  // the corner, the cage on its tripod. Between the well's foot and the treadwheel hall; the cell block's trap overhead
  // (fallen through: the grapple's rings under it the way back up). An inquisitor keeps it, the first.
  oubliette_8v(r, K) {
    beyond(r, { dx: 420 }); K.air(1, 2, 78, 22);
    K.up(38, 22, 2).solid(40, 21, 52, 22).down(53, 21, 2);   // the hearth's dais, two steps up to it either side
    ring(r, 20, 14, 7, 1);
    K.candles(23, 5, 74);
    K.foe('inquisitor', 46, 21);   // at the hearths, alone: the first
    K.foe('flagellant', 34, 23).foe('knitbones', 58, 23);
    r.debut = 'inquisitor';
    r.calm = [[1, 2, 9, 23], [10, 2, 30, 23], [60, 2, 78, 23]];   // the treadwheel's door; under the cell block's trap; the well's door
  },
  // The Treadwheel Hall: hard labour, the great wheel up on its plinth that wound the hoist down into the gibbet yard, the
  // cranks, the tally of turns. The plinth stands across the hall a man and a half high, a short stair at either end, so
  // the way from the question room's door to the hoist goes up over the wheel and down again. A dead end, but the
  // hoist's well is in its floor (fallen through into the yard; the rings under it bring him back), and the warders' pay
  // chest stands on the plinth. A brute treads the wheel, the first.
  oubliette_8w(r, K) {
    beyond(r, { dx: 700 }); K.air(1, 2, 78, 22);
    K.solid(30, 18, 66, 22);   // the wheel's plinth
    rise(K, 71, 23, -1, 5); rise(K, 25, 23, 1, 5);   // its stairs: up from the question room's side, down to the hoist's
    K.candles(18, 44, 62);
    K.ent('chest', 58, 18, { item: 'gold', id: r.id });
    K.foe('brute', 50, 18);   // on the wheel's plinth, alone: the first
    K.foe('knitbones', 40, 18).foe('chatterskull', 44, 18);   // on the treadwheel's plinth
    r.debut = 'brute';
    r.calm = [[60, 2, 78, 23], [1, 2, 30, 23]];   // the question room's door; the door and the hoist's well
  },
  // The Cell Block: two tiers of cells along the block, the upper tier's walk on its brackets over the lower, reached by a
  // flight at either end; the warders' purse in the end cell of the upper tier. The walk's trap drops into it at the west
  // end, and its own trap drops on into the question room (the rings under each the way back up); the font's door west.
  // An iron widow keeps the block, the first.
  oubliette_8x(r, K) {
    beyond(r); K.air(1, 2, 158, 22);
    K.up(37, 22, 9).plat(46, 100, 14).down(101, 14, 9);   // the upper tier's walk, a flight at either end
    ring(r, 7, 14, 7, 1);
    K.candles(23, 6, 130, 135); K.candles(14, 60, 94);
    K.ent('chest', 96, 14, { item: 'gold', id: r.id });
    K.foe('ironwidow', 80, 23);   // at the foot of the block, alone: the first
    K.foe('fettered', 64, 9).foe('flagellant', 96, 23).foe('knitbones', 60, 14).foe('knitbones', 112, 23);
    r.debut = 'ironwidow';
    r.calm = [[1, 2, 18, 23], [120, 2, 158, 23]];   // the font's door and under the walk's trap; over the question room's
  },
  // The Gaoler's Walk: the catwalk the gaolers walked over the cell block, on trestles, their lanterns hung along it; the
  // tower's door east, a dark closet west; the chapel's trap overhead, its stair up from the walk's floor turning on a
  // landing; the trap down into the cell block at the west end, under the gaolers' dais that the catwalk's stair rises from. The warders' wages in the middle of the catwalk. A
  // spithead hangs over the east end, the first.
  oubliette_8y(r, K) {
    beyond(r, { dx: 300 }); K.air(1, 2, 158, 22);
    rise(K, 100, 23, -1, 10).plat(87, 90, 13).up(91, 12, 11).plat(102, 102, 2);   // the chapel's stair
    K.up(11, 22, 3).solid(14, 20, 29, 22).up(29, 19, 5).plat(34, 74, 15).down(75, 15, 8);   // the gaolers' dais; the catwalk on its trestles
    K.candles(23, 10, 152); K.candles(15, 44, 66);
    K.ent('chest', 56, 15, { item: 'gold', id: r.id });
    K.foe('spithead', 134, 10);   // over the east end, alone: the first
    K.foe('flagellant', 45, 23).foe('knitbones', 60, 15).foe('knitbones', 30, 23);
    r.debut = 'spithead';
    r.calm = [[1, 2, 16, 23], [84, 2, 114, 23], [144, 2, 158, 23]];   // the closet's door and the cell block's trap; the chapel's stair; the tower's door
  },
  // The Guardroom: the watch's room between the gibbet yard and the cistern, the racks, the bunks, the alarm bell on its
  // frame; in the floor the trap the condemned were let down through. Its east door is the cistern's, a veil of black
  // inside it. A brander heats his irons at the brazier, the first.
  oubliette_8q(r, K) {
    beyond(r, { dx: 520 }); K.air(1, 2, 38, 22);
    K.plat(15, 23, 16);   // the bunks over the trap
    K.candles(23, 15, 25);
    K.foe('brander', 18, 23);   // at the brazier by the trap, alone: the first
    K.foe('knitbones', 21, 16);   // asleep on the bunks
    r.debut = 'brander';
    r.calm = [[1, 2, 38, 15], [1, 17, 38, 23]];   // the floor between the doors: the watch stand only on their bunks
  },
  // The Condemned Cell: where they waited for the morning, the manacles in their alcove, the straw, the last bread; let
  // down into it through the guardroom's floor (no way back up: nobody let down here ever climbed out), the door out to
  // the Hall of Judgement. The first time, the condemned come out of the walls for him.
  oubliette_8z(r, K) {
    K.air(1, 2, 38, 22);
    K.plat(28, 35, 17);   // the plank bed on its chains
    K.candles(23, 34);
    K.foe('fettered', 31, 8);
    r.calm = [[1, 2, 10, 23], [12, 2, 28, 23]];   // the hall's door; under the trap
    r.scen = { type: 'ambush', title: 'THE CONDEMNED', text: 'THE CONDEMNED WAITED HERE FOR THE MORNING, AND IT NEVER CAME. THE DOOR IS SHUT ON YOU: PUT THEM DOWN.', won: 'THE CELL IS QUIET',
      waves: [[at('knitbones', 34, 23), at('fettered', 31, 9)], [at('flagellant', 35, 23), at('chatterskull', 30, 23), at('fettered', 33, 9)], [at('flagellant', 34, 23, { elite: true }), at('knitbones', 30, 23)]] };
  },
  // A BIG HALL IN TWO TIERS. The Hall of Judgement: the judges' gallery along the east wall over the hall, the headsman's
  // block on its scaffold on the floor; the condemned cell's door off the gallery; the gibbet yard's trap over the west end
  // with its stair down to the gallery, straight down the wall with a half-landing in it; the grand flight across the hall from the floor up to the gallery; the wayring's
  // door and the forgotten gaol's at the floor's ends. The headsman waits at his block, the first.
  oubliette_90(r, K) {
    beyond(r, { dx: 160, up: -200 }); K.air(1, 2, 78, 47);
    K.up(7, 47, 25).solid(32, 23, 78, 24);   // the grand flight; the judges' gallery
    rise(K, 58, 23, -1, 9).plat(46, 49, 14).down(35, 2, 12).plat(34, 34, 2);   // up from the gallery to the yard's trap
    K.up(44, 47, 2).solid(46, 46, 64, 47).down(65, 46, 2);   // the scaffold, two steps up to it either side
    K.candles(48, 14, 34); K.candles(23, 62, 74);
    K.foe('headsman', 55, 46);   // at his block, alone: the first
    K.foe('knitbones', 44, 23).foe('flagellant', 34, 48).foe('lanternghost', 18, 20);
    r.debut = 'headsman';
    r.calm = [[1, 30, 20, 48], [68, 40, 78, 48], [64, 15, 78, 23], [30, 2, 44, 23]];   // the wayring's door; the gaol's; the cell's; the yard's stair
  },
  // A LONG YARD IN TWO TIERS, five screens. The Gibbet Yard: the open yard where the hanged were shown, and over it the
  // gibbet walk the hangman crosses on, the scaffold on its posts, the planks hung on chains, the roofs of the cages. The
  // hoist from the treadwheel comes down onto the walk over the yard's middle (the rings over it the way back up); he
  // crosses west over the gallows and comes down the stair in the west third to the yard's floor, the trap down to the
  // pit-mouth where the Gaoler waits, and the undercroft's passage at the west end. East, under the walk's end, the
  // guardroom's door and the trap down to the Hall of Judgement. The hangman walks his gibbets, the first.
  oubliette_8t(r, K) {
    beyond(r, { dx: 90 }); K.air(1, 2, 198, 22);
    rise(K, 30, 23, 1, 10);   // the stair up to the walk's west end
    K.plat(40, 72, 13).plat(73, 128, 13).plat(129, 165, 13);   // the gibbet walk: the scaffold on its posts, the planks on chains, the cage roofs
    ring(r, 93, 7, 1);
    K.candles(23, 15, 25, 112, 150, 186);
    K.foe('hangman', 118, 13);   // on the walk by the great gibbet, alone: the first
    K.foe('knitbones', 62, 13).foe('flagellant', 140, 23).foe('flagellant', 172, 23).foe('knitbones', 40, 23);
    r.debut = 'hangman';
    r.calm = [[1, 2, 30, 23], [76, 2, 110, 23], [146, 2, 162, 23], [182, 2, 198, 23]];   // the passage's door and the pit-mouth's trap; under the hoist, on the walk and below it; the hall's trap; the guardroom's door
  },
  // THE CALM BEFORE THE LORD. The Pit-Mouth: the gaol's last room, the great iron door to the Gaoler's pit at its west end,
  // the font's door at its east; fallen into from the yard's trap, the rings of the old hoist under it the way back up.
  // Its floor steps down two flags to the lord's door. Nothing lives here.
  oubliette_8u(r, K) {
    beyond(r, { dx: 640 }); K.air(1, 2, 78, 22);
    K.up(8, 22, 2).solid(10, 21, 78, 22);   // the hall's floor, two steps over the lord's door
    ring(r, 20, 13, 7, 1);
    K.candles(23, 5); K.candles(21, 30, 62, 74);
    r.noGarrison = true;
  },
  // The Cistern: the gaol's water under a vaulted arcade, a walkway along its upper storey from the guardroom's door, the
  // stair up from it to the well's trap, the black water below; a long flight down to the cistern floor, and in it the
  // rotten slab over the forgotten gaol (the Grave Dive's). A veil of black stands in the guardroom's door: with a light
  // it is the short way from the gibbet yard back to the well. A tar lies in the shallows, the first.
  oubliette_8o(r, K) {
    beyond(r, { wet: 1, up: -200 }); K.air(1, 2, 78, 47);
    K.solid(1, 23, 46, 24).solid(1, 2, 8, 17); veil(r, 6, 18, 22);   // the walkway; the low door from the guardroom, the veil in it
    rise(K, 10, 23, 1, 11).plat(21, 24, 12).down(11, 2, 10).plat(10, 10, 2);   // up to the well's trap
    K.down(47, 23, 25);   // down to the cistern floor
    K.air(6, 48, 40, 48); r.liquids.push({ kind: 'water', wade: true, x0: 6, y0: 48, x1: 40, y1: 48 });   // the shallows
    slab(r, 48, 48);
    K.candles(23, 30); K.candles(48, 56);
    K.foe('tar', 26, 49);   // in the shallows, alone: the first
    K.foe('slime', 64, 48).foe('acidjelly', 60, 30).foe('slime', 36, 23);
    r.debut = 'tar';
    r.calm = [[1, 14, 12, 23], [8, 2, 28, 23], [42, 40, 60, 48]];   // the guardroom's door; the stair under the well's trap; over the slab
  },
};
// The Gaoler's pit is the lord's, and keeps the gaol's old library.
const STONE = ['#8f98b5', '#6a7095', '#4c4f76', '#353558', '#24223f'];
const pit = (K) => K.skin('rock_hewn', 'bone_dust', 'groin_rough', 2, 0.28).fog('#0b0a16').tone(0.7, STONE).wall('rock_hewn', 0, 0, K.W - 1, K.H - 1, 0.72).band('shackle_wall', 1, K.W - 2, K.H - 2, { dim: 0.48 }).platKind('rubbleshelf');

// The small rooms (the gaol gate, the fonts, the wayrings, the relic's alcove, the secrets) are laid out by the plan itself.
export function buildOubliette(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r); if (r.kind === 'boss') return pit(kit(r)); r.noPlate = true; beyond(r, { dx: r.id.charCodeAt(r.id.length - 1) * 70 % 900 });
}

// a way between a and b only ever fallen through (no way up is built under it)
const drop = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) ROOMS[p].links.filter((l) => l.to === q && (l.dir === 'N' || l.dir === 'S')).forEach((l) => { l.drop = true; }); };
// The gaol's own changes to the castle's plan. The falls: the lodge's grate into the oubliette (the Wall Kick's throat
// back up), the guardroom's trap into the condemned cell, the walk's into the cell block and the cell block's into the
// question room, the yard's into the pit-mouth (the grapple's rings under each but the guardroom's). The new ways: the treadwheel's hoist
// down into the yard (the rings again), the cistern's rotten floor into the forgotten gaol (the Grave Dive's), the
// forgotten gaol's door into the Hall of Judgement. The tower's door on the well raised to its catwalk; the well's trap
// moved over the cistern's stair; the winch shaft's trap over the pit foot's stair; the yard's trap over the hall's; the walk's trap to the
// wall's foot, clear of its flight.
export function planOubliette({ relink, join }) {
  const O = (s) => 'oubliette_' + s;
  drop(O('8k'), O('8m')); drop(O('8q'), O('8z')); drop(O('8y'), O('8x')); drop(O('8x'), O('8v')); drop(O('8t'), O('8u'));
  join(O('8w'), 25, 7, O('8t'), 25, 8, { hx: 10, drop: true });
  join(O('90'), 27, 10, O('8s'), 28, 10);
  join(O('8o'), 30, 9, O('8s'), 30, 10, { hx: 8, drop: true });
  relink(O('8l'), O('8p'), { fa: 14, fb: 14 });
  relink(O('8l'), O('8o'), { hx: 10 });
  relink(O('8n'), O('8r'), { hx: 6 });
  relink(O('8t'), O('90'), { hx: 34 });
  relink(O('8y'), O('8x'), { hx: 4 });
  relink(O('8u'), O('dc'), { fa: 21 });
}
