// The Bellows Butcher (Black Procession 12, the Foundry). A mountain of a slaughterman, wider than he is tall. Where a
// man has ribs he has a smith's bellows: two oak boards bound in iron, one on his spine and one on his breast, and
// between them a barrel of scorched hide in five great pleats. When he fills himself the boards swing apart and the
// pleats open on the forge he keeps inside: the light in the slits is his tell and his weak place. It draws through
// two iron flues on his hump, which burn, and blows through a nozzle of cast bronze strapped where his mouth was.
// Scalded flesh above and at the arms, a mail glove and a flaying hook in the near hand, an apron stiff with blood,
// and in the far hand a cleaver as big as a door, its edge molten and dripping.
// Faces right, soles on y = 0. Painted on the redo stage (_stage.mjs). The trunk is painted pixel by pixel in its own
// frame (the pleats are meridians between two rigid boards, so a breath opens them and nothing swims); the head, the
// nozzle, the hands, the boots and the fires are hand-pixelled grids.
import { stage, joint, Img, sculpt, rivets, engrave, trim, drape, haft, smear, angOf, ikp, add, sub, dir, at, mix, dim, grid, clamp, lerp, hash, LIGHT, R, sin, cos, abs, min, max, floor, ceil, PI, PAL, INK } from './_stage.mjs';
import { lungeFoot } from '../timing.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_GARRISON: G, ENV, BOSSES_1: B1, FOES_DEAD: D, ZOMBIE: Z, FOES_BEASTS: BE } = PAL;
const FL = [D.skinR[0], D.skinR[1], D.skinR[2], B1.meat[3], B1.meat[4], B1.meat[5]];          // scalded flesh: plum, wine, raw, blush, pale
const FLF = dim(FL, 1), HIDE = G.hide, CHAR = B1.apron, OAK = ENV.lampstone, IRON = B1.plate, BRONZE = ENV.bronze, BRASS = G.brass;
const LINEN = Z.gambeson, BLOOD = ENV.blood, FIRE = ENV.flame, BREECH = G.black.slice(0, 6), BREECHF = dim(G.black, 2), BOOTR = BE.bear;
const SMEAR = [FIRE[0], FIRE[1], FIRE[2], FIRE[3]], STEEL = [IRON[2], IRON[4], IRON[5], IRON[6]];
const HOT = new Set([FIRE[1], FIRE[2], FIRE[3], FIRE[4], FIRE[5]]);
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);

export const plan = {
  classes: { brand: 'sweep' }, distances: { brand: 10 },
  clips(make) {
    make('slab', 9, [3, 3, 4, 6, 6, 6, 4, 3, 3], (j) => ({ guard: [0.3, 0.75, 1, 1, 1, 1, 0.7, 0.35, 0][j] }));   // his ward: the blade stood up like a door
    make('struck', 5, [2, 4, 3, 3, 3], () => ({}));                                                               // a blow has just rung off it
    make('spent', 8, [6, 7, 8, 8, 8, 7, 6, 4], () => ({}));                                                       // emptied by the furnace: dark, hanging on his cleaver
  },
};

// ---------------------------------------------------------------- hand-pixelled parts
const PX = {
  a: FL[0], b: FL[1], c: FL[2], d: FL[3], e: FL[4], f: FL[5],                    // flesh
  k: IRON[0], 1: IRON[1], 2: IRON[2], 3: IRON[3], 4: IRON[4], 5: IRON[5], 6: IRON[6],   // iron and mail
  A: BRONZE[1], B: BRONZE[2], C: BRONZE[3], D: BRONZE[4], E: BRONZE[5], F: BRONZE[6], G: BRASS[6],   // cast bronze
  m: CHAR[0], n: CHAR[1], o: CHAR[2], p: CHAR[3], q: CHAR[4],                     // strap leather
  h: BOOTR[0], i: BOOTR[1], j: BOOTR[2], J: BOOTR[3], l: BOOTR[4], L: BOOTR[5],   // boot leather
  r: FIRE[0], s: FIRE[1], t: FIRE[2], y: FIRE[3], Y: FIRE[4], W: FIRE[5],         // fire
  v: BLOOD[1], V: BLOOD[2],
};
const cache = new Map();
const made = (id, px, pal = PX) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(rows(px), pal))); return g; };
const FARPX = { ...PX, a: FL[0], b: FL[0], c: FL[1], d: FL[2], e: FL[3], f: FL[4], l: BOOTR[3], L: BOOTR[4], J: BOOTR[2], j: BOOTR[1], i: BOOTR[0], 4: IRON[3], 5: IRON[4], 6: IRON[5] };

// the head: a brute's small scalded skull on a heavy jowl, a scar, a brow like a ledge with one coal of an eye under
// it, a torn ear; an iron muzzle riveted over the jaw and strapped behind, the short cast nozzle flanged like a pig's
// snout, the forge glowing in its bore. pivot: where the neck takes it; bore: the mouth of the nozzle
const HEAD = { pivot: [9, 16], bore: [28, 12], px: `
    ......bddeed.................
    .....cdeeffeed...............
    ....cdeeeffffee..............
    ...bcdeceeeffeed.............
    ...bcddbdeeeeeeed............
    ..abccddbdeeeeddeed..........
    ..abcdccdcbbbbbbbccd.........
    .abefdbccbaaaYyaaabce........
    .acfbfecbccbaarrabcde........
    .adfabeacdddccbkkkkk.....EE..
    .abeebacdeeddk355554k...EFkE.
    .mnoppqppppppk245665kCDDEkrkE
    ..mnnnonnnnnnk244554kDEEEkstE
    ..abccdddeedck234464kCDDEkstD
    ..abbccdeeeddk233443kBCCDkrtD
    ..aabbccddddcck23333kABBCDkkC
    ...aabbccccccbk11222k.kk.CDC.
    ....aaabbbbbbbakkkkk......k..
    ......aaaaaaaaa..............` };

// ... thrown back (a breath drawn, a blow taken) and hung forward (spent; the blast held in)
const HEADU = { pivot: [9, 17], bore: [24, 6], px: `
    .....beeeed..................
    ...bdefffeeed.........EE.....
    ..cdeffffeeeed.......EFkE....
    .bcdeeceeeeedccd.....EkrkE...
    .bcddebdeeedbbbcd...DEkstE...
    bccdddbdeebbaaabce.CDEkstD...
    bcccdcdcbaaYyaabkkkCDEkrtD...
    abcddcccbbarraa54kDEEDkkC....
    abefcbcdddccbk5565kDDCCDC....
    acfbfbcddddck244564kCBBk.....
    adfabeacdeedk244443kAAk......
    aabeebacppppnk233434k........
    .mnoppqqnnnnk1223332k........
    .mnnnnnddeedck12222k.........
    ..abccddeeeddckk11k..........
    ..abbccdddddccbbkk...........
    ...aabbccccccbba.............
    ....aaabbbbbbaa..............
    ......aaaaaaa................` };
const HEADD = { pivot: [8, 15], bore: [25, 18], px: `
    .......bcdeed..............
    .....bcdeeffed.............
    ....bcdeeefffed............
    ...bcdddceeeffed...........
    ..abccdddbdeeeeed..........
    ..abccdddbeeeeeeed.........
    .abefdcccdbbdddedd.........
    .acfbdbccbbaabbbced........
    .adfafebcccaaYyabced.......
    .mneebbcddcbaarraabcd......
    .mnoppqacdddccbbaabcd......
    .aannnqppdeeddcckkkbc......
    ..abbcdnnppqpck3555kk......
    ..abbccddnnnnk35665k.......
    ..aabccdeeddck345654kDD....
    ...aabccdddck2345543CDE.EE.
    ....aabbcccck234443kDEDEFkE
    .....aaabbbbk12333kCDECEkrk
    .......aaaaakk2233kBCDDkstE
    .............kk11kkABCDkstE
    ...............kkk.kABDkrtD
    ....................kCCkkD.
    ......................CDC..` };
// the near hand: a butcher's glove of mail, hanging, raised, and flung out behind
const GLOVE = { pivot: [5, 2], px: `
    ...4554...
    ..245665..
    .25465465.
    2456456554
    1345645645
    25k54k54k5
    14k43k43k4
    13k32k32k3
    .2k21k21k.
    ..kk.kk...` };
const GLOVEU = { pivot: [5, 8], px: `
    ..kk.kk...
    .k45k45k5.
    25k65k65k5
    24k54k54k4
    2k43k43k43
    1455645645
    1345564554
    .23454543.
    ..123332..
    ...1221...` };
const GLOVEO = { pivot: [8, 4], px: `
    ..kk45542.
    .k45655453
    k54k645654
    .k43k54543
    k45k654434
    .k43k54332
    k44k543322
    .k32k3221.
    ..kk.11...` };
// the far hand, bare, knuckles forward on a haft
const FIST = { pivot: [4, 4], px: `
    ..cddec..
    .cdeeefd.
    cdedefded
    cddcddcdd
    bcdbcdbcd
    bccbccbcc
    .bbabbab.` };
// the boots: a turned-down cuff, a buckled strap, an iron toe; flat, and rolled up onto it. pivot: under the ankle
const BOOT = { pivot: [7, 12], px: `
    .hJJlLLLLljjh........
    .hjJllLLlJJjh........
    .mnnnonnnnnnm........
    ..hijJllLljih........
    ..hijJllLljjh........
    ..hmnpqEFqpnm........
    ..hijJJllLljjh.......
    .hhijjJJllLLljj......
    .hiijjjJJllLlj4566...
    .hiijjjjJJllj4456665.
    hhiiijjjjjjj234455554
    hhiiiijjjjj2334444443
    mmmmmmmmmmmm111111111` };
const BOOTT = { pivot: [7, 14], px: `
    .hJJlLLLLljjh......
    .hjJllLLlJJjh......
    .mnnnonnnnnnm......
    ..hijJllLljjh......
    ..hijJllLljjjh.....
    ..hmnpqEFqpnmh.....
    ..hhijJJllLljjh....
    .hhijjJJllLLljj....
    .hiijjjJJllLlj45...
    .hhiijjjJJllj4566..
    .mhhiiijjjjj44566..
    ..mmhhiiijj2345566.
    ....mmmhhii2334565.
    .......mmmm1223445.
    ...........111111..` };
// ... coming down on its heel, and tucked on its toes behind a man on one knee (pivot: where the shin goes in)
const BOOTH = { pivot: [7, 12], px: `
    .hJJlLLLLljjh........
    .hjJllLLlJJjh........
    .mnnnonnnnnnm........
    ..hijJllLljih........
    ..hijJllLljjh.4566...
    ..hmnpqEFqpnmj456655.
    ..hijJJllLljjl4456654
    .hhijjJJllLLljl344443
    .hiijjjJJllLljl23443.
    .hiijjjjJJllljj2222..
    hhiiijjjjjjjjm111....
    hhiiijjjjmmmm........
    mmmmmmmmm............` };
const BOOTK = { pivot: [11, 5], px: `
    ...hhhh.........
    .mhiijjhnhJJjh..
    mmhiijJjoohJLLlh
    mhiijjJJnqoJlLLj
    mhiijJJlnEoJlLlj
    mhiijJJlnFoJllJj
    mhiijjJJnqoJjJjh
    .mhiijjJjnohjjh.
    .mhiijjJJjhhhh..
    ..mhiijjJJh.....
    ..mhiijjjJh.....
    ..m1234jjjh.....
    ..11234553......
    ...12344555.....
    ...1112344455...` };
// the fires on the flues, four licks of each
const LICK = [`
    ......s.....
    .....st.....
    .....sts....
    ..s..stts...
    ..ts.styt...
    ..tt.tyyts..
    .stysyYyts..
    .styyyYYyt.s
    s.tyYYWYyt.t
    ts.tYWWWYyst
    tystYWWWWYyt
    .tyyYWWWWYyt
    .styYWWWWYts
    ..styYWWYyt.`, `
    .......s....
    ......st....
    ...s..tts...
    ...ts.tyt...
    ..sts.styts.
    ..tyt..tyyt.
    .styts.tyYts
    .tyyyt.tYYyt
    .tyYyytyYWyt
    s.tYWYyYWWYt
    t.tYWWWWWWyt
    tstyYWWWWWyt
    .tyyYWWWWYyt
    ..tyyYWWYyt.`, `
    ....s.......
    ....ts......
    ....tts..s..
    ...styt..t..
    ..styyt.st..
    ..tyYyt.tyt.
    .styYYyttyt.
    .tyYYYyytyt.
    .tyYWYYyyyts
    styYWWYYyyt.
    tyyYWWWYYyt.
    tyYWWWWWYyts
    .tyYWWWWYyt.
    ..tyYWWWYts.`, `
    ....s.......
    ...ts....s..
    ...tts..st..
    ..styt..tt..
    ..tyyt.styts
    s.tyYyttyyts
    t.tYYyytyYyt
    tstYWYyyYYyt
    .tyYWWYYYWyt
    .tyYWWWWWWyt
    styYWWWWWYyt
    tyyYWWWWWYt.
    .tyYYWWWYyt.
    ..tyyYWWyt..`];
// ... drawn down to a blue bud of themselves while he breathes in
const BUD = [`
    ....s...
    ...st...
    ..stys..
    .styYts.
    .tyYYyt.`, `
    ...s....
    ...ts...
    ..styt..
    .styYys.
    .tyYYyt.`];
// a puff of smoke, three ages
const PUFF = [`
    .34.
    3553
    2443
    .22.`, `
    ..344..
    .345543
    3455443
    2344432
    .22322.`, `
    ..33...33.
    .3443.3443
    344433443.
    234432.332
    .222...22.`];
// embers thrown off them: [x, y] from the flue's mouth, key by key
const EMBER = [[-5, -15], [-7, -18], [-8, -21], [5, -14], [7, -17], [8, -20], [-3, -14], [-4, -15]];

// ---------------------------------------------------------------- the missile: a gobbet of clinker off the forge
const GOBS = [`
    ..........
    .....cdc..
    .a.abcddc.
    aabbccdddc
    .aabbcddc.
    ...a.bcc..
    ..........`, `
    ..........
    .a...cdc..
    aa.bbcddc.
    .abbccdddc
    aabbbcddc.
    .....bcc..
    ..........`, `
    ..........
    .....cdc..
    aa.bbcddc.
    aabbccdddc
    .abbbcddc.
    .a...bcc..
    ..........`];
const GP = { a: FIRE[0], b: FIRE[1], c: FIRE[2], d: FIRE[4] };
export function props(atlas) {
  GOBS.forEach((px, i) => atlas.add('shot' + i, grid(rows(px), GP), { ox: 6, oy: 3 }));
  // the flaying hook that hangs on his chain, at five tilts (from -40 to 40 degrees): the game sets it at the chain's end
  for (let i = 0; i < 5; i++) { const g = new Img(34, 26); meathook(g, [17, 3], -40 + i * 20); g.outline(INK); atlas.add('hook' + i, g, { ox: 17, oy: 3 }); }
  { const g = new Img(34, 26); meathook(g, [17, 20], 90); g.outline(INK); atlas.add('hook5', g, { ox: 17, oy: 20 }); }   // ... and lying on the floor
}

// ---------------------------------------------------------------- the pose of a key
// Everything runs on breath. open: how far the boards stand apart (0 shut .. 1.4 full, below 0 he is empty); heat: how
// hot it is between the pleats (0 orange .. 2 white); coal: 1 alight, 0 out; sway, sag: the belly arriving after the
// rest of him; hip: the belt's middle; lean; nh, fh: the wrists from their shoulders; ca, hot, flip: the cleaver's angle,
// its edge, which way it is turned; nf, ff: [x, lift, 'toe'] of a boot; hd: the head's own shift, tilt 'up' | 'down';
// sn, sf: the shoulders' own shift; roar: the flues (0 a bud, 1 as they burn, 2..3 roaring); jet: fire out of the snout
const NF = -19, FF = 17;
const REST = () => ({ hip: [-2, -33], lean: 8, open: 0.35, heat: 0, coal: 1, sway: 0, sag: 0, rise: 0, nh: [-18, 30], fh: [17, 24], ca: 66, hot: 2, flip: 0, nf: [NF, 0], ff: [FF, 0], hd: [0, 0], tilt: 0, sn: [0, 0], sf: [0, 0], ap: 0, roar: 1, breath: 0, jet: 0, smoke: 0, fw: 0, hw: 8, blow: 0, rent: 0, two: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 7, 4];
const same = (v, n) => Array(n).fill(v), U = 'up', DN = 'down';
const MOVES = {
  // inhale: he breathes out, then in, and goes on breathing in: he comes up onto his toes, the boards creak open to
  // their last pleat, the hide goes white between the ribs, the flues are sucked down to a bud and the room comes to him.
  // He holds himself against it on the cleaver, its corner driven into the floor
  inhale: {
    hx: [-2, -2, -4, -6, -7, -6, -6, -6, -6, -6, -4, -3, -2, -2], hy: [-32, -30, -33, -36, -37, -37, -37, -37, -37, -36, -34, -31, -32, -33],
    lean: [10, 15, 6, -6, -8, -5, -4, -3, -4, -2, 2, 9, 9, 8], open: [0.3, 0.05, 0.45, 0.95, 1.1, 1.25, 1.36, 1.42, 1.36, 1.22, 0.9, 0.5, 0.4, 0.4], heat: [0, 0, 0.3, 0.8, 1.1, 1.7, 2, 2.3, 2, 1.5, 0.8, 0.2, 0, 0],
    tilt: [0, DN, 0, U, U, U, U, U, U, U, 0, 0, 0, 0], nh: [[-17, 31], [-13, 33], [-24, 20], [-33, 2], [-34, -4], [-34, -6], [-33, -8], [-34, -7], [-33, -5], [-31, 4], [-27, 17], [-21, 28], [-18, 31], [-18, 30]],
    fh: [[17, 24], [17, 25], [20, 23], [22, 22], [22, 22], [22, 22], [22, 22], [22, 22], [22, 22], [21, 23], [20, 23], [18, 24], [17, 24], [17, 24]], ca: [62, 48, 30, 16, 14, 14, 14, 14, 14, 16, 28, 48, 62, 66],
    roar: [1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 1], breath: [1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3],
    sag: [1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 1, 0], ap: [0, 1, 0, 1, 2, 2, 1, 2, 1, 2, 0, -1, 0, 0], sn: [[0, 1], [1, 2], [0, 0], [-1, -2], [-1, -3], [-1, -3], [-1, -4], [-1, -4], [-1, -4], [-1, -3], [0, -1], [0, 1], [0, 1], [0, 0]],
  },
  // cleave: both fists on the haft, the great door of a blade up behind him, what runs off it running back along his
  // arms; then the whole belly comes down behind it, into the floor
  cleave: {
    hx: [-2, -4, -7, -9, -10, -6, -1, 1, 1, 1, 0, -1, -2, -2], hy: [-32, -30, -33, -36, -37, -37, -31, -26, -25, -26, -28, -31, -32, -33],
    lean: [10, 14, 4, -3, -5, 6, 23, 36, 38, 35, 28, 18, 12, 8], open: [0.3, 0.2, 0.7, 1, 1.05, 0.9, 0.2, -0.3, -0.4, -0.2, 0.05, 0.2, 0.3, 0.35], heat: [0, 0, 0.2, 0.5, 0.7, 0.4, 0, 0, 0, 0, 0, 0, 0, 0],
    hd: [[0, 0], [0, 1], [2, 1], [5, 1], [6, 2], [3, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]], tilt: [0, DN, 0, 0, 0, 0, 0, DN, DN, DN, 0, 0, 0, 0], fh: [[16, 23], [14, 16], [0, -20], [-17, -25], [-19, -24], [0, -31], [21, -11], [19, 17], [18, 19], [18, 20], [18, 22], [19, 23], [18, 24], [17, 24]],
    ca: [70, 88, 146, 208, 214, 168, 104, 54, 51, 52, 55, 60, 64, 66], hot: [2, 2, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2], two: [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    nh: [[-17, 29], [-10, 27], [-4, -30], [0, 0], [0, 0], [4, -32], [-10, 26], [-30, 10], [-31, 8], [-29, 14], [-26, 20], [-22, 26], [-19, 29], [-18, 30]],
    roar: [1, 1, 1, 0, 0, 1, 2, 3, 3, 2, 1, 1, 1, 1], sway: [0, -1, -2, -2, -3, -2, 1, 4, 3, 1, 0, 0, 0, 0], sag: [0, 1, 0, 0, 0, 0, 0, 4, 3, 2, 1, 0, 0, 0], ap: [0, 0, -1, -2, -2, 1, 4, 3, 1, 0, -1, 0, 0, 0], breath: [0, 0, 0, 0, 0, 0, 1, 2, 3, 0, 0, 0, 0, 0],
  },
  // furnace: the breath he took, let go. He sinks back and holds it, head down over his own snout, the hide white; the
  // boards slam, it goes out of him through the bronze and throws his head back; and then there is nothing left in him
  furnace: {
    hx: [-2, -4, -7, -9, -10, -6, -8, -9, -9, -6, -4, -3, -2, -2], hy: [-33, -35, -30, -26, -25, -31, -28, -27, -27, -30, -31, -30, -30, -31],
    lean: [6, 0, 4, 9, 9, 14, 12, 8, 6, 2, 9, 15, 17, 16], open: [0.6, 0.95, 1.1, 1.25, 1.3, 0.4, -0.4, -0.8, -0.8, -0.8, -0.7, -0.8, -0.7, -0.75], heat: [0.2, 0.8, 1.2, 1.8, 2.2, 1.2, 0, 0, 0, 0, 0, 0, 0, 0], coal: [1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    tilt: [0, U, 0, DN, DN, DN, DN, DN, DN, U, 0, DN, DN, DN], nh: [[-18, 28], [-24, 22], [-22, 24], [-17, 29], [-16, 29], [-27, 14], [-30, 8], [-32, 10], [-30, 14], [-24, 24], [-17, 31], [-13, 33], [-11, 34], [-12, 34]],
    fh: [[17, 24], [18, 22], [10, 27], [2, 30], [1, 30], [14, 25], [18, 20], [18, 19], [18, 21], [16, 25], [15, 27], [14, 28], [14, 28], [14, 28]], ca: [64, 58, 30, 2, -2, 40, 58, 60, 58, 54, 50, 47, 46, 46],
    hot: [2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 0, 0], roar: [1, 0, 0, 0, 0, 2, 3, 3, 2, 1, 0, 0, 0, 0], jet: [0, 0, 0, 0, 0, 5, 12, 11, 7, 0, 0, 0, 0, 0], breath: [0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 0, 2, 3], smoke: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 1, 2],
    sag: [0, 0, 1, 2, 3, 0, 0, 0, 0, 1, 1, 1, 1, 1], ap: [0, 0, 0, -1, -1, 2, 3, 2, 1, 0, 0, 0, 0, 0], sn: [[0, 0], [0, -2], [0, 0], [2, 2], [2, 2], [0, 0], [-1, 0], [-2, 0], [-1, 0], [0, 1], [1, 2], [1, 2], [1, 3], [1, 2]],
  },
  // the brand: the blade laid flat before his own snout, the bellows pumped on it twice until it is white from edge to
  // spine; he drops under it, and it comes up from the floor to over his head
  brand: {
    hx: [-2, -4, -6, -7, -7, -3, 2, 3, 2, 1, 0, -1, -2, -2], hy: [-33, -34, -30, -33, -30, -25, -30, -36, -38, -37, -36, -34, -33, -33],
    lean: [8, 4, 10, 4, 8, 28, 12, -3, -9, -7, 0, 5, 8, 8], open: [0.5, 1, 0.2, 1, 0.3, 0.1, 0, -0.2, -0.3, -0.1, 0.1, 0.2, 0.3, 0.35], heat: [0, 0.8, 0, 0.9, 0.2, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    tilt: [0, 0, 0, 0, 0, DN, 0, U, U, U, 0, 0, 0, 0], fh: [[18, 20], [20, 4], [18, -4], [18, -3], [18, -4], [15, 27], [22, 9], [19, -20], [10, -29], [11, -29], [16, -20], [23, 2], [20, 18], [17, 24]],
    ca: [72, 88, 94, 94, 94, 20, 88, 146, 192, 190, 164, 112, 82, 66], flip: [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0], hot: [2, 3, 3, 4, 4, 4, 4, 4, 4, 3, 3, 2, 2, 2],
    nh: [[-18, 29], [-22, 24], [-24, 22], [-25, 18], [-24, 22], [-31, 14], [-24, 24], [-16, 32], [-20, 30], [-22, 28], [-21, 28], [-20, 29], [-18, 30], [-18, 30]],
    roar: [1, 0, 2, 0, 2, 1, 2, 2, 1, 1, 1, 1, 1, 1], jet: [0, 0, 11, 6, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0], sway: [0, 0, 1, 0, 1, 2, 0, -2, -2, 1, 1, 0, 0, 0], sag: [0, 0, 2, 0, 2, 3, 0, 0, 0, 1, 2, 1, 0, 0], ap: [0, 0, 0, 1, 0, -1, 3, 3, 1, -1, -1, 0, 0, 0],
  },
  // spent: his legs go. Down on one knee, both hands on the haft of the cleaver stood on its corner, head hung over them,
  // the belly in empty folds on his thigh; two breaths that find nothing; a coal takes, and he hauls himself up the haft
  spent: {
    hx: [-2, -3, -3, -3, -3, -3, -2, -2], hy: [-26, -19, -17, -18, -17, -20, -27, -33], lean: [18, 21, 24, 21, 24, 19, 14, 9], open: [-0.8, -0.8, -0.8, -0.6, -0.8, -0.4, 0.05, 0.3], coal: [0, 0, 0, 0, 0, 1, 1, 1],
    tilt: [DN, DN, DN, DN, DN, DN, DN, 0], nh: [[10, 24], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 30], [-16, 31]], fh: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [16, 22], [17, 24]], fw: [[34, -30], [33, -24], [33, -24], [33, -24], [33, -24], [33, -24], 0, 0], hd: [[0, 0], [2, -2], [3, -1], [2, -3], [3, -1], [1, -2], [0, 0], [0, 0]], two: [0, 1, 1, 1, 1, 1, 0, 0],
    ca: [24, 17, 18, 17, 18, 17, 36, 60], hot: [0, 0, 0, 0, 0, 1, 1, 2], roar: [0, 0, 0, 0, 0, 0, 1, 1], smoke: [3, 1, 2, 3, 1, 2, 0, 0], breath: [2, 0, 2, 3, 0, 2, 1, 2], sag: [2, 5, 6, 4, 6, 4, 2, 0], sway: [1, 3, 2, 1, 2, 1, 0, 0],
    nf: [[NF - 1, 4, 'toe'], [NF - 2, 0, 'kneel'], [NF - 2, 0, 'kneel'], [NF - 2, 0, 'kneel'], [NF - 2, 0, 'kneel'], [NF - 2, 0, 'kneel'], [NF - 1, 3, 'toe'], [NF, 0]],
    sn: [[1, 2], [2, 2], [2, 3], [2, 1], [2, 3], [1, 1], [0, 1], [0, 0]], sf: [[0, 1], [0, 1], [0, 2], [0, 0], [0, 2], [0, 1], [0, 0], [0, 0]],
  },
  hurt: {
    hx: [-6, -10, -9, -5, -3], hy: [-32, -31, -32, -32, -33], lean: [-1, -13, -9, 2, 7], open: [1.1, 1.3, 0.7, 0.4, 0.35], heat: [1.2, 1.6, 0.5, 0, 0], tilt: [U, U, U, 0, 0],
    nh: [[-6, 30], [6, 26], [0, 29], [-11, 32], [-17, 31]], fh: [[16, 16], [24, 2], [23, 8], [19, 19], [17, 24]], ca: [80, 104, 94, 76, 68], roar: [2, 3, 2, 1, 1], jet: [6, 4, 0, 0, 0], breath: [0, 0, 2, 3, 0],
    nf: [[NF, 0], [NF - 3, 4, 'toe'], [NF - 6, 0], [NF - 3, 3], [NF, 0]], sway: [-3, -4, 1, 2, 0], sag: [0, 0, 2, 1, 0], ap: [2, 4, 2, 0, 0], hd: [[-1, 0], [-2, 0], [-1, 0], [0, 0], [0, 0]],
  },
  // dodge: he drops on the belly, and the breath squeezed out of the snout throws him back
  dodge: {
    hx: same(-2, 8), hy: [-32, -25, -34, -40, -39, -29, -29, -33], lean: [10, 19, 0, -8, -3, 17, 14, 9], open: [0.7, 1, 0.1, -0.4, -0.3, 0, 0.2, 0.35], heat: [0.4, 1.2, 0, 0, 0, 0, 0, 0], tilt: [0, DN, 0, U, 0, DN, 0, 0],
    nh: [[-18, 30], [-26, 22], [-12, 30], [-2, 32], [-8, 32], [-28, 20], [-22, 28], [-18, 30]], fh: [[17, 24], [15, 25], [24, 10], [25, 6], [24, 10], [19, 22], [17, 25], [17, 24]], ca: [64, 50, 78, 92, 88, 60, 60, 66],
    nf: [[NF, 0], [NF, 0], [NF + 4, 3, 'toe'], [NF + 2, 9, 'toe'], [NF - 1, 7], [NF - 2, 0], [NF, 0], [NF, 0]], ff: [[FF, 0], [FF, 0], [FF - 2, 7, 'toe'], [FF - 4, 12, 'toe'], [FF - 3, 7], [FF - 2, 0], [FF, 0], [FF, 0]],
    roar: [1, 0, 3, 3, 2, 1, 1, 1], jet: [0, 0, 11, 8, 3, 0, 0, 0], sag: [1, 3, 0, 0, 0, 5, 3, 1], sway: [0, 0, 3, 3, 1, -2, 1, 0], ap: [0, 0, 4, 5, 4, -2, -1, 0],
  },
  // death: every pleat opens at once and the hide tears; the fire goes out through the rent. His legs give, he sits down
  // into himself, the boards slide apart like the poles of a tent, and he comes down on the last of his breath. (from
  // key 4 he is the heap: tent, the boards' angle; ember, how alive the coals are)
  death: {
    hx: [-5, -8, -6, -4, 0, 0, 0, 0, 0, 0], hy: [-33, -33, -25, -14, 0, 0, 0, 0, 0, 0], lean: [-6, -14, -6, 2, 6, 10, 14, 16, 12, 16], open: [1.2, 1.4, 1.3, 1.15, 1, 1, 1, 1, 1, 1], heat: [1.6, 2, 1, 0.3, 0, 0, 0, 0, 0, 0],
    tilt: [U, U, U, 0, 0, DN, DN, DN, 0, DN], rent: [0.45, 0.8, 1, 1, 0, 0, 0, 0, 0, 0], blow: [0, 24, 27, 12, 6, 0, 0, 0, 0, 0], tent: [0, 0, 0, 0, 42, 54, 63, 67, 64, 68], ember: [5, 5, 5, 5, 4, 4, 3, 2, 2, 0],
    nh: [[-22, 18], [-28, -10], [-30, 2], [-29, 17], [-31, 14], [-33, 9], [-34, 6], [-34, 5], [-34, 7], [-34, 5]], sn: [[0, 0], [0, 0], [0, 0], [-1, 0], [-3, 1], [-6, 3], [-8, 4], [-9, 4], [-9, 4], [-9, 4]], fh: [[20, 12], [24, -8], [27, 4], [26, 16], [27, 12], [28, 10], [28, 9], [28, 9], [28, 10], [28, 9]],
    ca: [84, 116, 104, 92, 88, 86, 85, 85, 85, 85], hot: [2, 2, 2, 2, 2, 1, 1, 1, 0, 0], roar: [3, 3, 3, 2, 1, 0, 0, 0, 0, 0], smoke: [0, 0, 0, 0, 0, 1, 2, 3, 1, 3], breath: [0, 0, 0, 0, 0, 0, 0, 0, 2, 3],
    nf: [[NF, 0], [NF, 0], [NF, 0], [NF, 0], ...same([NF, 0], 6)], sag: [0, 0, 1, 2, 0, 0, 0, 0, 0, 0], ap: [1, 3, 2, 0, 0, 0, 0, 0, 0, 0],
  },
};
function pose(f) {
  const p = REST(), { name, j } = f; p.lick = j; p.j = j;
  const M = MOVES[name];
  if (M) {
    for (const q of Object.keys(M)) if (q !== 'hx' && q !== 'hy') p[q] = M[q][j];
    p.hip = [M.hx[j], M.hy[j]]; if (name === 'death') p.dead = j;
    if (name === 'cleave' || name === 'brand') { const a = lungeFoot(f, 1), b = lungeFoot(f, -1); p.ff = [FF + a[0], a[1]]; p.nf = [NF + b[0], b[1], b[1] > 3 ? 'toe' : '']; }
  } else if (name === 'idle') {
    // four keys to fill, four to empty: the boards swing, the shoulders ride up on the breath, arms and head after it
    p.open = [0.42, 0.54, 0.68, 0.8, 0.84, 0.7, 0.54, 0.44][j]; p.rise = [0, 0, 1, 1, 2, 1, 1, 0][j];
    p.lean = [9, 8, 7, 6, 5, 7, 9, 10][j]; p.hd = [[0, 1], [0, 0], [0, 0], [-1, 0], [-1, 0], [0, 0], [1, 1], [1, 1]][j];
    p.nh = [[-18, 30], [-18, 30], [-18, 29], [-19, 29], [-19, 29], [-19, 29], [-18, 30], [-18, 30]][j]; p.fh = [[17, 24], [17, 24], [17, 23], [18, 23], [18, 23], [18, 24], [17, 24], [17, 24]][j];
    p.ap = [0, 0, 0, 1, 1, 1, 0, 0][j]; p.breath = [0, 0, 0, 0, 0, 1, 2, 3][j]; p.ca = [60, 63, 66, 66, 69, 69, 66, 60][j]; p.sag = [1, 0, 0, 0, 0, 0, 1, 1][j];
  } else if (f.walk) {
    // side to side: he drops onto each foot, the belly and the head a key behind the feet, a grunt of fire at every fall
    const n = j, r = (j + 4) % 8, md = (q) => ['', '', '', '', 'toe', 'toe', 'toe', 'heel'][q];
    p.hw = 8; p.nf = [-12 + STEP[n] * f.stride, LIFT[n], md(n)]; p.ff = [11 + STEP[r] * f.stride, LIFT[r], md(r)];
    p.hip = [[-1, -1, -2, -3, -3, -2, -2, -1][j], [-34, -32, -35, -37, -34, -32, -35, -37][j]]; p.lean = [15, 17, 13, 9, 12, 15, 12, 10][j]; p.open = [0.5, 0.28, 0.22, 0.4, 0.55, 0.3, 0.24, 0.4][j];
    p.sway = [-1, 2, 3, 1, -1, 2, 3, 1][j]; p.sag = [0, 2, 1, 0, 0, 2, 1, 0][j]; p.sn = [[-2, 0], [-2, 1], [-1, 1], [1, 0], [2, 0], [2, 1], [1, 1], [-1, 0]][j]; p.sf = [[2, 0], [2, 1], [1, 1], [-1, 0], [-2, 0], [-2, 1], [-1, 1], [1, 0]][j];
    p.nh = [[-22, 28], [-21, 29], [-17, 31], [-12, 32], [-9, 33], [-11, 33], [-15, 32], [-20, 30]][j]; p.fh = [[16, 23], [15, 26], [17, 25], [20, 21], [18, 22], [17, 26], [18, 24], [20, 21]][j]; p.ca = [66, 57, 60, 72, 69, 57, 60, 72][j];   // the tip drops a key after the stomp, then swings on ahead of him
    p.hd = [[0, 0], [1, 1], [1, 2], [0, 0], [0, 0], [1, 1], [1, 2], [0, 0]][j]; p.ap = [-1, 0, 2, 2, 1, -1, -2, -2][j]; p.breath = [0, 1, 2, 0, 0, 1, 2, 0][j]; p.roar = [1, 2, 1, 1, 1, 2, 1, 1][j];
  } else if (name === 'slab') {
    // the ward: he drops in behind the blade and stands it up between them, the hot edge outward, his glove braced
    // against its spine and his whole forearm shut across the fire
    const g = f.guard; p.fh = mix([17, 24], [14, 17], g); p.ca = lerp(66, 177, g); p.lean = 8 + 17 * g; p.hip = [-2 - 5 * g, -33 + 8 * g]; p.open = lerp(0.35, -0.2, g); p.nh = mix([-18, 30], [27, 15], g); p.tilt = g > 0.6 ? DN : 0; p.sag = R(3 * g); p.roar = g >= 1 ? [0, 0, 2, 1][(j - 2) & 3] : 1; p.hot = g >= 1 ? 3 : 2;
    if (j >= 2 && j <= 5) { const q = [[2, -2, -1], [0, 0, 0], [-1, 1, 0], [0, 0, 1]][j - 2]; p.fh = add(p.fh, [q[0], q[1]]); p.hip = add(p.hip, [0, q[2]]); p.hd = [[0, 0], [0, 0], [-1, 1], [0, 0]][j - 2]; }
  } else if (name === 'struck') {
    // a blow rings off it: the blade is driven back on him, he gives at the knees, and shoves it out again
    const q = [1, 0.7, 0.2, -0.4, 0][j]; p.fh = [14 - 5 * q, 17 - q]; p.ca = 177 + 9 * q; p.lean = 25 - 9 * q; p.hip = [-7 - 3 * q, -25 + 2 * max(0, q)]; p.open = -0.2; p.nh = [27 - 5 * q, 15]; p.tilt = DN; p.hd = [-R(2 * q), 0]; p.sag = [3, 5, 4, 2, 3][j]; p.sway = [-3, -1, 3, 1, 0][j]; p.ap = [-2, 0, 2, 1, 0][j]; p.roar = [2, 2, 1, 0, 0][j]; p.hot = 3; p.breath = [1, 2, 3, 0, 0][j];
  }
  return p;
}

// ---------------------------------------------------------------- the trunk: boards, pleats, fire
const curve = (K, s) => {   // a smooth profile through [s, w] knots
  let i = 0; while (i < K.length - 2 && s > K[i + 1][0]) i++;
  const p0 = K[max(0, i - 1)], p1 = K[i], p2 = K[i + 1], p3 = K[min(K.length - 1, i + 2)], u = clamp((s - p1[0]) / (p2[0] - p1[0]));
  const m1 = (p2[1] - p0[1]) / ((p2[0] - p0[0]) || 1) * (p2[0] - p1[0]), m2 = (p3[1] - p1[1]) / ((p3[0] - p1[0]) || 1) * (p2[0] - p1[0]);
  return (2 * u ** 3 - 3 * u * u + 1) * p1[1] + (u ** 3 - 2 * u * u + u) * m1 + (3 * u * u - 2 * u ** 3) * p2[1] + (u ** 3 - u * u) * m2;
};
const H = 38, FRONT = [[-9, 13], [-6, 18], [-2, 22], [3, 25.5], [8, 27], [13, 26.5], [20, 24], [27, 19], [33, 14.5], [38, 10]], BACK = [[-9, -6], [-6, 1], [-2, 12], [3, 18], [9, 21], [16, 23], [23, 24.5], [29, 23.5], [34, 18], [38, 12]];
const FB = 8, BB = 6, N = 5, STRAPS = [[6, 10], [24, 28]], S0 = -9;
const shape = (o) => (typeof o === 'number' ? { o, sway: 0, sag: 0, heat: 0, coal: 1 } : o), drop = (s, b) => (b.sag && s < 14 ? s + (b.sag * (14 - s)) / 23 : s), bump = (s) => max(0, 1 - abs(s - 6) / 20);
const swing = (s) => clamp((H + 2 - s) / 36);                         // how far a board has swung out, by height (they hinge at the nozzle)
const front = (s, b) => curve(FRONT, drop(s, b)) + 4 * b.o * swing(s) + b.sway * bump(s), back = (s, b) => curve(BACK, drop(s, b)) + 3 * b.o * swing(s) - b.sway * 0.7 * bump(s);
function trunk(L, J, b) {
  const o = max(0, b.o), S1 = S0 - b.sag;
  const c = J.at(18, 0), x0 = floor(c[0] - 46), x1 = ceil(c[0] + 46), y0 = floor(c[1] - 46), y1 = ceil(c[1] + 46), belly = (s) => sin(PI * clamp((s + 8) / (H + 5)));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const [s, t] = J.st(x, y); if (s < S1 || s > H) continue; const wf = front(s, b), wb = back(s, b), st = STRAPS.findIndex(([a, b]) => s >= a && s < b), pr = st >= 0; if (t > wf || t < -wb) continue;
    const hgt = clamp(s / H), fr = t > 0;
    if (pr && (t > wf - FB || t < -wb + BB)) {
      // the iron that binds the boards: a dark strap with one lit row, a brass nail in it, brightest where it turns the edge
      const q = floor(s - STRAPS[st][0]), k = floor(fr ? t - wf + FB : -t - wb + BB), W0 = fr ? FB : BB; let i = [1, 2, 3, 4][q]; if (k === 0) i = 0; if (k === W0 - 1 && fr) i += 1; if (!fr) i -= 1;
      L.px(x, y, (q === 1 || q === 2) && (k === 3 || k === 4) ? BRASS[q === 2 ? 6 : 3] : IRON[clamp(i, 0, 6)]); continue;
    }
    if (t > wf - FB || t < -wb + BB) {
      // an oak board, its edge and a little of its face: two planks, long grain, a black gasket within
      const k = fr ? t - wf + FB : -t - wb + BB, col = floor(k); if (col <= 0) { L.px(x, y, CHAR[0]); continue; }
      let i = fr ? [0, 4, 5, 5, 2, 5, 6, 7][min(7, col)] : [0, 2, 3, 1, 3, 3][min(5, col)];
      const g = floor((s + col * 4.3) / 9), h = hash(g, col + (fr ? 3 : 11), 7);                        // a dark fleck of grain, long and one plank-line wide
      if (h < 0.24 && i > 2) i -= 2; if (s < 5) i -= s < -2 ? 2 : 1; if (st < 0 && STRAPS.some(([a]) => s >= a - 1.2 && s < a)) i -= 2;   // the straps throw a shadow
      L.px(x, y, OAK[clamp(i, 1, 7)]); continue;
    }
    // ---- the hide: five pleats, meridians from the nozzle to the belt
    const tl = -wb + BB, tr = wf - FB, W = tr - tl, bl = belly(s); let near = 1e9, ni = 0, k = 0; const edge = [];
    for (let i = 0; i <= N; i++) edge.push(tl + W * lerp((1 - cos((PI * i) / N)) / 2, i / N, 0.4));
    for (let i = 0; i <= N; i++) { const q = abs(t - edge[i]); if (q < near) { near = q; ni = i; } }
    for (let i = 0; i < N; i++) if (t >= edge[i]) k = i;
    // how wide each slit stands: as far as the breath opens it, but the hide between two is never thinner than a fold
    const rib = (i) => edge[i + 1] - edge[i], fold = (i) => min(4.6, rib(i) * 0.52), g0 = (0.3 + o * 0.5) * bl ** 0.8, g1 = max(0.4, min((0.5 + o * 2) * bl ** 0.8, rib(0) - g0 - fold(0), rib(1) * 0.32)), g2 = max(0.4, min((0.5 + o * 2.8) * bl ** 0.8, rib(1) - g1 - fold(1), (rib(2) - fold(2)) / 2)), HW = [g0, g1, g2, g2, g1, g0], hw = HW[ni];
    if (near < hw) {
      // the slit, and the forge in it: a bed of coals white at the bottom, flame over it, dull red at the ends and lips; the
      // grate's bars cross behind, bowed with the belly
      const q = 1 - near / hw, mt = (t - (tl + tr) / 2) / (W / 2), sb = s + mt * mt * 2.4, hot = b.heat > 0.3, wave = 1.6 * sin(s * 0.7 + ni * 2.1 + b.j * 1.7), low = s + wave < 11.5, midh = s + wave < 21;
      let h = q * hw * 1.1 + (hw > 1.1 ? 0.8 : 0) + (0.5 - abs(hgt - 0.36)) * 1.8 * o + b.heat * (low ? 0.9 : midh ? 0.35 : 0.1), c;
      if (b.coal < 1) c = hash(floor(s / 4), ni, 3) < 0.45 && bl > 0.6 ? FIRE[0] : CHAR[0];
      else if (hw > 1.5 && [8, 16, 24].includes(floor(sb))) c = hot ? IRON[1] : FIRE[0];                                    // a bar
      else if (hot && hw > 1.5 && [7, 15, 23].includes(floor(sb))) c = FIRE[1];                                            // its lit underside
      else { c = FIRE[clamp(floor(h), 0, hot ? (low ? 5 : midh ? 3 : 2) : 4)];
        if (hot && hw > 1.7 && s < 13) { const row = floor((s + 9) / 3), lump = hash(floor((t + (row & 1) * 1.5 + 60) / 3), row, 17); if (lump < 0.46) c = (s + 9) % 3 > 1.7 ? FIRE[2] : lump < 0.2 ? FIRE[0] : FIRE[1]; } }   // a coal, lit along its top
      L.px(x, y, c); continue;
    }
    if (near < hw + 1 && bl > 0.25) { L.px(x, y, b.coal < 1 ? CHAR[t < edge[ni] ? 1 : 0] : b.heat > 0.7 ? (t < edge[ni] ? BE.slag[4] : FIRE[0]) : t < edge[ni] ? FIRE[0] : CHAR[1]); continue; }          // its lips: one lit red, one charred
    // a pleat: a rounded fold lit from the front, dark on the side turned away, creased where it gathers
    const e0 = edge[k] + HW[k], e1 = edge[k + 1] - HW[k + 1], u = clamp((t - e0) / (e1 - e0)); let v = u < 0.22 ? 1 : u < 0.46 ? 2 : u < 0.7 ? 3 : 4;
    if (hgt > 0.3 && hgt < 0.75 && u >= 0.7 && u < 0.92 && k > 0) v = 5; if (k === 0) v -= 1; if (hgt < 0.14) v -= 1; if (hgt < 0.04) v -= 1; if (b.coal < 1) v -= 1;
    const w = s + (u - 0.5) * 6 + k * 5.3, pit = b.coal < 1 ? 6 : 9, cr = floor(w / pit), cs = w - cr * pit;                              // a crease across the fold, here and there
    if (hash(cr, k, 5) < (b.coal < 1 ? 0.95 : 0.62) && u > 0.2) { if (cs < 1.1) v -= 2; else if (cs < 2.2) v += 1; }
    L.px(x, y, HIDE[clamp(v, 0, 5)]);
  }
}
// the studs that nail the hide to the boards
function studs(L, J, b) {
  for (const s of [2, 13, 19, 32]) for (const fr of [1, 0]) { const q = J.at(s, fr ? front(s, b) - FB - 0.5 : -back(s, b) + BB + 0.5); rivets(L, [[R(q[0]) - 1, R(q[1]) - 1]], fr ? BRASS : dim(BRASS, 1)); }
}
// hard clusters only: a pixel three of whose four neighbours agree on another tone takes theirs (no chequers in a form)
function settle(L, m) {
  const b = m.bounds(); if (!b) return m;
  for (let n = 0; n < 2; n++) { const S = Img.from(L); for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { if (!m.a(x, y)) continue; const c = S.get(x, y), q = [S.get(x - 1, y), S.get(x + 1, y), S.get(x, y - 1), S.get(x, y + 1)]; for (const v of q) if (v !== c && v >>> 24 && q.filter((w) => w === v).length >= 3) { L.px(x, y, v); break; } } }
  return m;
}
// a lobe of muscle laid on what is there: a dark groove on its shadow side (behind and below), then the form
function lobe(L, J, pts, Rp, q = {}) {
  const m = new Img(L.w, L.h); m.poly(J.pts(pts), 0xffffffff); const b = m.bounds(); if (!b) return m;
  for (let y = b.y - 1; y <= b.y + b.h; y++) for (let x = b.x - 1; x <= b.x + b.w; x++) if (!m.a(x, y) && L.a(x, y) && (m.a(x + 1, y) || m.a(x, y - 1) || (q.ring && (m.a(x - 1, y) || m.a(x, y + 1))))) L.px(x, y, Rp[q.groove ?? 1]);
  return settle(L, sculpt(L, m, Rp, { bevel: 4, base: 0.56, contrast: 0.6, dome: 0.14, ...q }));
}

// ---------------------------------------------------------------- the cleaver
const BL = 36;
function cleaver(L, o, ca, hot, flip, j) {
  const J = joint(o, ca, 3), u = flip ? -1 : 1, Q = (pts) => J.pts(pts.map(([s, t]) => [s, t * u])), ST = (x, y) => { const q = J.st(x, y); return [q[0], q[1] * u]; };
  haft(L, J, -8, 8, 1.8, ENV.wood, { bands: [-7, 6], bandR: BRASS });
  const m = sculpt(L, Q([[7, -4], [10, -5.6], [BL - 6, -6.6], [BL + 1, -8], [BL + 1.6, -3], [BL, 10], [BL - 4, 14], [16, 14.6], [9, 13], [7, 8]]), IRON, { bevel: 2, base: 0.4, contrast: 0.6, fn: (x, y, v) => {
    const [s, t] = ST(x, y); if (t < -3.4) return 0.99; if (t < -2.4) return 0.8; if (t < -1.4) return 0.2;     // the spine and the cut under it
    const g = s + t * 0.8; if (g > 13 && g < 19) return 0.78; if (g > 20.5 && g < 22) return 0.62; if (g > 34) return v - 0.12; return v;   // the sheen across its flat
  } });
  // its edge: iron going from dull red to white over a hand's breadth, a wave in it where it has run
  const lip = [11, 9.2, 8, 6, 2.4][hot], TN = hot ? FIRE : [FIRE[0], FIRE[0], FIRE[0], FIRE[1], FIRE[1], FIRE[2]];
  for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) { if (!m.a(x, y)) continue; const [s, t0] = ST(x, y), t = t0 + (sin(s * 0.55) > 0.2 ? 0.8 : 0); if (t < lip) continue; const q = (t - lip) / (14 - lip); L.px(x, y, q < 0.2 ? TN[0] : q < 0.42 ? TN[1] : q < 0.62 ? TN[2] : q < 0.82 ? TN[3] : TN[5]); }
  // what runs off it: while the edge looks down each drop swells and stretches (the game lets it fall); turned up, it
  // runs back across the flat
  const down = J.n[1] * u;
  if (hot && down > 0.3) for (const [s, ph] of [[13, 0], [19, 5], [24, 2], [30, 6]]) {
    const q = J.at(s, 13.4 * u), x = R(q[0]), y = R(q[1]), n = (j + ph) & 7, h = [2, 3, 5, 7, 9, 4, 2, 1][n], y1 = min(L.h - 17, y + h);
    if (y1 > y) { L.rect(x - 1, y, 4, 1, FIRE[3]); L.rect(x, y, 2, y1 - y, FIRE[3]); L.rect(x, y, 1, max(1, (y1 - y) >> 1), FIRE[4]); if (h > 4) L.rect(x, y1 - 2, 2, 2, FIRE[2]); }
  } else if (hot && down < -0.1) for (const [s, ph] of [[13, 0], [20, 3], [27, 5]]) {
    const q = J.at(s, (lip + 1) * u), x = R(q[0]), y = R(q[1]), h = 5 + ((j * 3 + ph) % 8);
    for (let i = 0; i < h; i++) for (const d of [0, 1]) if (m.a(x + d, y + i)) L.px(x + d, y + i, i > h - 3 ? FIRE[d ? 1 : 2] : FIRE[d ? 2 : 3]);
  }
  const e = J.at(BL - 4, 0); L.rect(R(e[0]) - 1, R(e[1]) - 1, 3, 3, IRON[0]); L.rect(R(e[0]) - 1, R(e[1]) + 1, 3, 1, IRON[5]);   // the hanging hole
  L.poly(Q([[22, -1], [27, 0], [26, 4], [28, 6], [25, 8], [21, 4]]), (x, y) => (m.a(x, y) && !HOT.has(L.get(x, y)) ? BLOOD[2] : 0));
  L.poly(Q([[24, 1], [26, 2], [25, 6], [23, 4]]), (x, y) => (m.a(x, y) && !HOT.has(L.get(x, y)) ? BLOOD[1] : 0));
  return J;
}
// the flaying hook: the iron curling forward to a bright point
function meathook(L, q, a) {
  const J = joint(q, a, 5), P0 = [[0, 0], [5, 1], [9, 0], [12, -3], [12, -7], [9, -10], [6, -10]].map(([s, t]) => J.at(s, t));
  for (let i = 0; i + 1 < P0.length; i++) { const A = P0[i], B = P0[i + 1], n = ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1]))) || 1; for (let w = 0; w <= n; w++) { const x = R(lerp(A[0], B[0], w / n)), y = R(lerp(A[1], B[1], w / n)); L.rect(x, y, i > 4 ? 1 : 2, 2, IRON[i > 2 ? 5 : 4]); L.px(x + (i > 4 ? 0 : 1), y, IRON[6]); } }
}

// ---------------------------------------------------------------- fire, smoke, wreck
const JET = [FIRE[1], FIRE[2], FIRE[3], FIRE[4]], ASH = PAL.BOSSES_2.ash;
// a gout of fire from q along rig angle a: four hard tongues one inside the other, bent and ragged by `seed`, torn off at the end
function gout(L, q, a, len, w, seed = 0) {
  if (len < 2) return; const J = joint(q, a, 5);
  JET.forEach((c, i) => {
    const Ln = len * [1, 0.84, 0.64, 0.4][i], kw = w * [1, 0.74, 0.5, 0.26][i], hi = [], lo = [];
    for (let n = 0; n <= 9; n++) { const u = n / 9, sh = u < 0.34 ? lerp(0.5, 1, u / 0.34) : ((1 - u) / 0.66) ** 0.75, b = sin(u * 5.2 + seed * 1.7) * w * 0.3 * u, r = 1 + 0.3 * sin(u * 15 + seed * 2.3); hi.push([Ln * u, b - kw * sh * r]); lo.push([Ln * u, b + kw * sh * (2 - r)]); }
    L.poly(J.pts([...hi, ...lo.reverse()]), c);
  });
  if (len > 10) for (const [s, t, n] of [[1.06, -0.35, 3], [1.16, 0.3, 2]]) { const e = J.at(len * s, w * t + sin(seed * 3) * 2); L.rect(R(e[0]), R(e[1]), n, 2, FIRE[2]); L.rect(R(e[0]), R(e[1]), 1, 1, FIRE[3]); }
}
const puff = (L, q, n) => { const g = made('puff' + n, PUFF[n]); L.blit(g, R(q[0]) - (g.w >> 1), R(q[1]) - (g.h >> 1)); };
// the rent in the hide (s, t of the trunk), k how far it has torn
const RENT = [[31, 2], [25, -4], [21, 0], [15, -8], [9, -3], [3, -8], [0, 3], [6, 9], [11, 5], [17, 12], [24, 6]];
function rent(L, J, k, seed) {
  const at0 = (m) => J.pts(RENT.map(([s, t], i) => [16 + (s - 16) * m, 2 + (t - 2) * m * (1 + 0.12 * sin(i * 2.2 + seed))]));
  [[1.16, CHAR[0]], [1, FIRE[1]], [0.82, FIRE[2]], [0.62, FIRE[3]], [0.4, FIRE[5]]].forEach(([m, c]) => L.poly(at0(m * k), c));
}
// the trunk come down like a tent: the two boards slid apart from the nozzle that hinges them, the hide sagging between, a
// bed of coals in the tear
const TL = 42;
function tent(L, A, ang, ember, tick) {
  const Jf = joint(A, ang, 2), Jb = joint(A, -ang, 2), h = L.h - 16 - A[1], th = ang * PI / 180, tn = Math.tan(th), ed = Array.from({ length: N + 1 }, (_, i) => (1 - cos((PI * i) / N)) / 2);
  const co = [[ASH[3], ASH[2], ASH[1]], [FIRE[0], ASH[2], ASH[1]], [FIRE[1], FIRE[0], ASH[1]], [FIRE[2], FIRE[1], FIRE[0]], [FIRE[3], FIRE[2], FIRE[1]], [FIRE[4], FIRE[3], FIRE[2]]][ember];
  for (let y = A[1] + 1; y < L.h - 16; y++) for (let x = floor(A[0] - h * tn - 2); x <= A[0] + h * tn + 2; x++) {
    const dy = y - A[1], w = 2 * dy * tn, u = (x - A[0]) / (w || 1) + 0.5; if (u < 0 || u > 1) continue; const v = dy / h;
    // the tear, wide at the floor, its lips curled and black
    const c0 = 0.52 + 0.05 * sin(v * 7), tw = max(0, v - 0.24) * 0.3 + (((floor(y / 3) * 7) % 3) - 1) * 0.012, d = abs(u - c0) - tw;
    if (d < 0 && v > 0.26) { const c = hash(floor((x + (y >> 1)) / 3), floor(y / 2), 5 + (ember > 2 ? tick % 3 : 0)), top = v < 0.45; L.px(x, y, top ? CHAR[0] : co[c < 0.34 ? 0 : c < 0.7 ? 1 : 2]); continue; }
    if (d * w < 1.6 && v > 0.22) { L.px(x, y, CHAR[u < c0 ? 1 : 0]); continue; }
    let k = 0; for (let i = 0; i < N; i++) if (u >= ed[i]) k = i; const e = (u - ed[k]) / (ed[k + 1] - ed[k]); let t = e < 0.14 ? 0 : e < 0.4 ? 1 : e < 0.66 ? 2 : e < 0.9 ? 3 : 2;
    const cr = v * 7 + k * 0.6 + (e - 0.5) * 1.4, cf = cr - floor(cr); if (cf < 0.2) t -= 1; else if (cf < 0.42 && t < 4) t += 1;     // the hide, slack: folds across it
    if (v > 0.84) t -= 1; L.px(x, y, HIDE[clamp(t, 0, 5)]);
  }
  for (const [J, sg, fr] of [[Jb, 1, 0], [Jf, -1, 1]]) {
    const w = fr ? FB : BB; for (let y = floor(A[1] - 12); y < L.h - 15; y++) for (let x = floor(A[0] - 52); x <= A[0] + 52; x++) {
      const [s, t0] = J.st(x, y), t = t0 * sg + 2, k = floor(t); if (s < 0 || s > TL || t < 0 || t >= w) continue; const hs = H - s, q = STRAPS.findIndex(([a, b]) => hs >= a && hs < b);
      if (q >= 0) { const r = floor(hs - STRAPS[q][0]); L.px(x, y, (r === 1 || r === 2) && (k === 3 || k === 4) ? BRASS[r === 2 ? 5 : 2] : IRON[clamp([1, 2, 3, 4][r] - (fr ? 0 : 1), 0, 6)]); continue; }
      let i = k === 0 ? 0 : fr ? [0, 3, 4, 5, 2, 5, 5, 6][min(7, k)] : [0, 2, 3, 1, 4, 5][min(5, k)]; if (hash(floor((hs + k * 4.3) / 9), k + (fr ? 3 : 11), 7) < 0.24 && i > 2) i -= 2; if (s > TL - 2) i -= 1; L.px(x, y, OAK[clamp(i, 1, 7)]);
    }
  }
}

// ---------------------------------------------------------------- one key
const HEADS = { 0: HEAD, up: HEADU, down: HEADD };
const COLD = { ...PX, r: CHAR[0], s: FIRE[0], t: FIRE[1], Y: FIRE[1], y: FIRE[0] }, HOTX = { ...PX, r: FIRE[2], s: FIRE[3], t: FIRE[4], Y: FIRE[5], y: FIRE[4] }, GONE = { ...PX, r: CHAR[0], s: CHAR[0], t: CHAR[1], Y: FL[0], y: FL[0] };
export function draw(k, f) {
  const st = stage(k, f), { P } = st, p = pose(f), { name, j } = f, W = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], b = { o: p.open, sway: p.sway, sag: p.sag, heat: p.heat, coal: p.coal, j }, o = p.open;
  let apex = null;
  if (p.tent) { const y = -TL * cos(p.tent * PI / 180) - 2, a = p.lean * PI / 180; apex = [0, y]; p.hip = [-H * sin(a), y + H * cos(a)]; }
  const Jt = joint(P(p.hip), 180 - p.lean, 3), up = (s, t) => W(Jt.at(s, t)), lift = p.rise, floorY = (q) => [q[0], min(-4, q[1])];
  const nsh = add(add(up(32, -12), [0, -lift]), p.sn), fsh = add(add(up(28, 15), [0, -lift]), p.sf), nk = add(add(up(37, 8), [0, -lift]), mix(p.sn, p.sf, 0.5)), hq = add(nk, p.hd);
  const deg = (a, c) => angOf(P(a), P(c));
  // the far arm; if the blade would go through the floor the hand is held higher (sunk: how deep it bites)
  if (p.fw) p.fh = sub(p.fw, fsh);
  let fa = ikp(fsh, floorY(add(fsh, p.fh)), 16, 15, p.fh[1] < -8 ? 1 : -1); const sunk = p.dead >= 3 ? 5 : name === 'cleave' ? 3 : name === 'inhale' ? 3 : name === 'spent' ? (j && j < 6 ? 7 : 2) : name === 'furnace' ? 2 : 0;   // spent: his weight has driven the corner between the flags
  for (let n = 0; n < 3; n++) { const J = joint(fa.end, p.ca, 3), u = p.flip ? -1 : 1, y = max(...[[BL, 10], [BL - 4, 14], [16, 14.6], [BL + 1, -8]].map(([s, t]) => J.at(s, t * u)[1])) - sunk; if (y <= 0) break; fa = ikp(fsh, add(fa.end, [0, -y]), 16, 15, p.fh[1] < -8 ? 1 : -1); }
  const na = ikp(nsh, p.two ? add(fa.end, dir(p.ca), -6) : floorY(add(nsh, p.nh)), 19, 18, 1);

  // ---- a leg: a thigh like a side of beef in striped breeches, a bronze cop, the boot
  const BT = { toe: BOOTT, heel: BOOTH, kneel: BOOTK };
  const boot = (L, foot, far) => { const m = foot[2] || 'flat', B = BT[m] || BOOT; st.stamp(L, made(m + far, B.px, far ? FARPX : PX), B.pivot, [foot[0], m === 'kneel' ? -10 : -foot[1]]); };
  const leg = (L, root, foot, far) => {
    const m = foot[2], kneel = m === 'kneel', Rp = far ? BREECHF : BREECH, ank = kneel ? [foot[0], -9] : [foot[0] + (m === 'toe' ? 1 : m === 'heel' ? -1 : 0), -11 - foot[1] - (m === 'toe' ? 2 : 0)], q = kneel ? { mid: [foot[0] + 15, -7] } : ikp(root, ank, 14, 12, -1), kn = q.mid, Jk = joint(P(root), deg(root, kn), 3);
    settle(L, st.limb(L, kn, add(ank, [0, kneel ? 0 : 2]), 7.8, 6.4, Rp, { belly: 0.12, base: 0.5, contrast: 0.55 }).mask);
    settle(L, st.limb(L, root, kn, 11, 8.2, Rp, { belly: 0.12, base: far ? 0.5 : 0.6, contrast: 0.6, bevel: 6, fn: (x, y, v) => { const [s, t] = Jk.st(x, y), c = (((s * 0.6 + t) % 6) + 6) % 6; return s > 6 && c < 1 ? v - 0.2 : s > 6 && c < 2 ? v + 0.1 : v; } }).mask);
    const c = P(kn), cop = sculpt(L, [[c[0] - 4, c[1] - 5], [c[0] + 3, c[1] - 6], [c[0] + 7, c[1] - 2], [c[0] + 6, c[1] + 4], [c[0] + 1, c[1] + 6], [c[0] - 4, c[1] + 3]], far ? dim(BRONZE, 2) : BRONZE, { bevel: 2.4, base: 0.56, contrast: 0.8, dome: 0.2 }); rivets(L, [[c[0] + 1, c[1] - 1]], far ? dim(IRON, 2) : IRON, cop);
    boot(L, foot, far);
  };

  // ---- behind him: the flues (and what burns or smokes in them), the far leg, the far arm
  const wicks = [];
  const flue = (L, q, a, h, w, n) => {
    const J = joint(P(q), a, 9), bx = J.at(h / 2, 0), r = h / 2 + w + 4;
    const M = J.at(h, 0), mx = R(M[0]), my = R(M[1]), up9 = abs(a - 189) < 5;
    if (p.roar > 1) gout(L, [mx, my - 6], 180 + (p.tent ? 10 : -p.lean * 0.4 + 4), p.roar > 2 ? 27 - n * 5 : 19 - n * 3, w + 3, j * 1.3 + n * 2);
    for (let y = floor(bx[1] - r); y <= bx[1] + r; y++) for (let x = floor(bx[0] - r); x <= bx[0] + r; x++) {
      const [s, t0] = J.st(x, y), t = t0 * (J.n[0] >= 0 ? 1 : -1); if (s < 0 || s > h + 0.5) continue; const lip = s > h - 3, W0 = w + (lip ? 1.5 : 0.5); if (abs(t) > W0) continue; const q2 = t / w;
      let i = q2 < -0.8 ? 1 : q2 < -0.3 ? 2 : q2 < 0.3 ? 3 : q2 < 0.8 ? 5 : 3; for (const bs of [h - 7, floor(h * 0.4)]) { if (s >= bs && s < bs + 1) i = 1; else if (s >= bs + 1 && s < bs + 2) i = q2 > 0 ? 6 : 4; } if (lip) i = q2 > 0 ? 5 : 2;
      L.px(x, y, s > h - 0.6 ? (p.roar ? FIRE[abs(t) < w ? 3 : 1] : IRON[1]) : IRON[i]);
    }
    if ((p.coal || p.roar) && !(p.dead >= 5)) {   // (the flues go on roaring for a moment after he is empty)
      if (p.roar >= 1) { const i = (p.lick + n) % 4, g = made('lick' + i, LICK[i]); L.blit(g, mx - 6, my - g.h + 1); if (!p.dead && up9) { const e = EMBER[(p.lick + n * 3) % 8]; L.rect(mx + e[0], my + e[1], 1, 2, FIRE[3]); L.px(mx + e[0] + 1, my + e[1] + 1, FIRE[1]); } }
      else { const i = (p.lick + n) & 1, g = made('bud' + i, BUD[i]); L.blit(g, mx - 4, my - g.h + 1); }
      wicks.push(W([mx, my - 3]));
    }
    if (p.smoke) { const a2 = (p.smoke + n) % 3; puff(L, [mx - a2 * 2, my - 6 - a2 * 6], a2); }
  };
  st.part((L) => {
    if (apex) { const B = joint(P(apex), -p.tent, 2), a = [0, 0, 0, 0, 196, 207, 220, 234, 230, 234][j]; flue(L, W(B.at(22, 4)), a, 15, 3, 1); flue(L, W(B.at(14, 5)), a, 22, 4, 0); }
    else { const d = 189 - R((p.lean - 8) / 9) * 9; flue(L, up(18, -27), d, 15, 3, 1); flue(L, up(21, -19), d, 22, 4, 0); }
  });
  if (!apex) st.part((L) => leg(L, add(p.hip, [p.hw - 1, 2]), p.ff, 1));
  const ha = Jt.st(...P(fa.end)), across = !apex && ha[0] > -6 && ha[0] < 36 && ha[1] < front(max(-8, ha[0]), b) + 3;   // his hand is before his belly
  const farUpper = (L) => { const Ju = joint(P(fsh), deg(fsh, fa.mid), 3);
    lobe(L, Ju, [[5, 0], [6, 6.4], [13, 7], [18, 4], [18, 0]], FLF, { base: 0.42 });
    lobe(L, Ju, [[4, -5], [11, -6.6], [17, -4.6], [18.6, 0], [12, 1.4], [4, 2]], FLF, { base: 0.6 });
    lobe(L, Ju, [[-7, -4], [-3, -8.4], [4, -8.4], [10, -4.6], [12, 0], [5, 4.6], [-4, 5]], FLF, { base: 0.6 }); };
  const farFore = (L) => { const Jf = joint(P(fa.mid), deg(fa.mid, fa.end), 3);
    lobe(L, Jf, [[-3, 0], [-1, 6.6], [4, 7.4], [10, 5], [15, 4], [15, 0]], FLF, { base: 0.44 });
    lobe(L, Jf, [[-5, -1], [-2, -6.8], [4, -7.6], [10, -5.4], [15, -4], [15, 1], [6, 1.4], [-2, 2.6]], FLF, { base: 0.62 });
    const mb = lobe(L, Jf, [[6.5, -6.6], [13, -5.2], [13, 5.2], [6.5, 6.4]], CHAR, { bevel: 2, base: 0.66, groove: 0 }); rivets(L, [Jf.at(9.5, -3.4), Jf.at(9.5, 0.6)].map((q) => [q[0] - 1, q[1] - 1]), BRASS, mb);
    // what runs off the lifted blade runs back along his arm
    if (name === 'cleave' && j >= 2 && j <= 5) for (const [s, n] of [[2, 0], [9, 4]]) { const q = Jf.at(14 - ((s + j * 4 + n) % 15), -4), x = R(q[0]), y = R(q[1]); L.rect(x, y, 2, 4, FIRE[2]); L.rect(x, y, 1, 3, FIRE[3]); L.rect(x, y + 4, 1, 2, FIRE[1]); } };
  st.part((L) => { farUpper(L); if (!across) farFore(L); }, { sep: FL[0] });

  // ---- the near leg, the apron, the belt and what hangs from it
  const apron = (top, hem, folds, soakH) => st.part((L) => {
    const m = drape(L, top, hem, LINEN, { folds, depth: 0.5, base: 0.56, phase: 0.05, rag: 2, seed: 4 }), x0 = hem[0][0], x1 = hem[2][0], yb = hem[1][1], X = (u) => R(lerp(x0, x1, u)), fold = (x) => ((x - R(x0)) % 9 + 9) % 9;
    // blood soaked up from the hem, its folds a step darker, and two runs of it down from the belt
    const soak = (x, y) => (m.a(x, y) ? BLOOD[fold(x) < 3 ? 1 : 2] : 0), h = soakH;
    L.poly([[X(-0.1), yb - h * 0.5], [X(0.14), yb - h * 0.76], [X(0.26), yb - h * 0.5], [X(0.44), yb - h * 0.9], [X(0.58), yb - h * 0.4], [X(0.76), yb - h * 0.66], [X(1.1), yb - h], [X(1.1), yb + 3], [X(-0.1), yb + 3]], soak);
    if (soakH > 8) { L.poly([[X(0.36), yb - 22], [X(0.52), yb - 22], [X(0.5), yb - 9], [X(0.42), yb - 8]], (x, y) => (m.a(x, y) ? BLOOD[2] : 0)); L.poly([[X(0.8), yb - 22], [X(1), yb - 22], [X(1), yb - 10], [X(0.86), yb - 12]], (x, y) => (m.a(x, y) ? BLOOD[1] : 0)); }
  }, { sep: BREECH[0] });
  if (!apex) {
    const h = p.hip, hy = min(-2, h[1] + 24); apron([[-1, -1], [8, 1], [18, -1]].map((q) => P(add(h, q))), [[h[0] - 2 + p.ap, hy - 1], [h[0] + 9 + p.ap * 1.4, hy], [h[0] + 20 + p.ap * 1.7, hy - 2]].map(P), 2.2, 11);
    st.part((L) => leg(L, add(p.hip, [-p.hw, 2]), p.nf, 0), { sep: BREECH[0] });
    st.part((L) => {
      const q0 = P(h), x = R(q0[0]), y = R(q0[1]);
      for (let i = -18; i <= 19; i++) { const d = R(-abs(i) * 0.09); for (let q = 0; q < 6; q++) L.px(x + i, y + d + q - 2, CHAR[q === 0 ? 4 : q < 3 ? 3 : q === 3 ? 2 : 0]); }
      sculpt(L, [[x + 3, y - 3], [x + 11, y - 3], [x + 11, y + 5], [x + 3, y + 5]], IRON, { bevel: 1.5, base: 0.6 }); L.rect(x + 5, y - 1, 4, 4, CHAR[0]); L.rect(x + 7, y - 1, 1, 4, BRASS[5]);
      // the sharpening steel, hung at the front hip
      const a = R(p.ap * 0.5); L.rect(x + 17, y + 2, 3, 5, ENV.wood[4]); L.rect(x + 19, y + 2, 1, 5, ENV.wood[2]); L.rect(x + 17, y + 7, 3, 1, BRASS[5]); for (let i = 0; i < 10; i++) { const d = R((a * i) / 9); L.px(x + 18 + d, y + 8 + i, IRON[5]); L.px(x + 19 + d, y + 8 + i, IRON[3]); }
    }, { sep: BREECH[0] });
  }

  // ---- the bellows that are his trunk (or, at the end, what is left standing of it)
  if (apex) {
    st.part((L) => tent(L, P(apex).map(R), p.tent, p.ember, j), { sep: CHAR[0] });
    if (p.blow) st.part((L) => { gout(L, P([4, -10]), 150, p.blow * 2, 5, 2); });
    st.part((L) => { boot(L, [NF, 0], 0); boot(L, [FF, 0], 1); }, { sep: CHAR[0] });
    apron([[13, -9], [20, -8], [28, -5]].map(P), [[10, 0], [22, 0], [36, 0]].map(P), 3, 6);
  } else {
    st.part((L) => { trunk(L, Jt, b); studs(L, Jt, b); if (p.rent) rent(L, Jt, p.rent, j); }, { sep: CHAR[0] });
    if (p.blow) st.part((L) => { const n = p.blow; gout(L, Jt.at(17, 6), 84, n, 8, j); gout(L, Jt.at(22, 2), 132, n * 0.9, 6, j + 2); gout(L, Jt.at(10, 4), 48, n * 0.8, 6, j + 4); gout(L, Jt.at(18, -4), 236, n * 0.6, 5, j + 1); });
  }

  // ---- the flesh that hangs over it: a yoke of shoulder and neck, stapled to the hide
  st.part((L) => {
    const Y = [[36, -21], [42, -17], [45, -8], [46, 0], [47, 8], [42, 13], [37, 12], [36, 5], [33, 0], [31, -7], [32, -15]].map(([s, t]) => { const sh = mix(p.sn, p.sf, (t + 21) / 34); return add(add(Jt.at(s, t), [0, -lift]), sh); });
    const m = sculpt(L, Y, FL, { bevel: 6, base: 0.56, contrast: 0.6, dome: 0.25 });
    for (const [a, c] of [[[41, 12], [44, 1]], [[38, 10], [41, 0]]]) { const A = Jt.at(...a), B = Jt.at(...c), M = mix(A, B, 0.5); engrave(L, [A, [M[0], M[1] + 1], B], FL, m, { dark: 1, light: 4 }); }   // the rolls of his neck
    for (const [s, t] of [[34, 6], [32, 0]]) { const q = add(Jt.at(s, t), [0, -lift]); L.rect(R(q[0]), R(q[1]) - 2, 1, 5, IRON[5]); L.rect(R(q[0]) + 1, R(q[1]) - 1, 1, 3, IRON[1]); }   // staples
  }, { sep: CHAR[0] });
  const hk = HEADS[p.tilt], hs = p.dead >= 7 ? 'gone' : p.coal < 1 ? 'cold' : p.heat > 1 ? 'hot' : '';
  st.part((L) => st.stamp(L, made('head' + p.tilt + hs, hk.px, { gone: GONE, cold: COLD, hot: HOTX, '': PX }[hs]), hk.pivot, hq), { sep: FL[0] });
  const bore = add(hq, [hk.bore[0] - hk.pivot[0], hk.bore[1] - hk.pivot[1]]), out = p.tilt === U ? 122 : p.tilt === DN ? (name === 'furnace' ? 50 : 62) : 86;

  if (across) st.part(farFore, { sep: FL[0], sepAll: true });   // round in front of the board, into the fist

  // ---- the near arm: a ball of shoulder in three heads, two bellies above the elbow, a ham of a forearm, the glove of
  // mail (t < 0 is the front of a hanging arm)
  const nearArm = () => st.part((L) => {
    const Ju = joint(P(nsh), deg(nsh, na.mid), 3), fd = deg(na.mid, na.end), Jf = joint(P(na.mid), fd, 3), ud = deg(nsh, na.mid), Jd = joint(P(nsh), ud * (abs(ud) > 110 ? 0.85 : 0.6), 3);
    lobe(L, Ju, [[2, 0], [2, 7], [8, 9.4], [14, 8.4], [21, 5], [21, 0]], FL, { base: 0.44 });                                          // triceps
    lobe(L, Ju, [[5, -8], [11, -9], [17, -7], [21, -3], [21, 1], [14, 1.6], [6, 1]], FL, { base: 0.6 });                            // biceps
    lobe(L, Jf, [[-3, 1], [-3, 6], [2, 8.6], [7, 8.4], [12, 6], [18, 4.4], [18, 0], [8, -1]], FL, { base: 0.46 });                  // flexors
    const mf = lobe(L, Jf, [[-5, -2], [-2, -8], [4, -9], [10, -7], [18, -4.4], [18, 0.6], [11, 1.4], [5, 3], [-2, 3.4]], FL, { base: 0.62, bevel: 4.6 });   // the ham of it
    lobe(L, Jf, [[-4, 2], [-3.4, 6], [0, 7], [2.4, 4.4], [0, 1.6]], FL, { base: 0.5, bevel: 2 });                                    // the elbow
    // a burn, shiny where it healed; hair on the outside of it
    L.poly(Jf.pts([[4, -5], [8, -5.4], [10, -2], [7, 0], [4, -1.6]]), (x, y) => (mf.a(x, y) ? D.skinR[3] : 0)); for (const [s, tt] of [[5, -4], [8, -3]]) { const q = Jf.at(s, tt); L.rect(R(q[0]), R(q[1]), 2, 1, FL[5]); }
    for (const [s, tt] of [[4, 5], [8, 5]]) { const q = Jf.at(s, tt), x = R(q[0]), y = R(q[1]); L.rect(x, y, 1, 2, FL[1]); L.rect(x - 1, y + 2, 1, 2, FL[1]); }
    const mc = lobe(L, Jf, [[12, -6.6], [17, -5.6], [17, 5.6], [12, 6.8]], CHAR, { bevel: 2, base: 0.66, groove: 0 }); rivets(L, [Jf.at(14, 3.4), Jf.at(14, -0.4), Jf.at(14, -4)].map((q) => [q[0] - 1, q[1] - 1]), BRASS, mc);
    const G0 = abs(fd) > 122 ? [GLOVEU, 'gu'] : abs(fd) > 62 ? [GLOVEO, 'go'] : [GLOVE, 'gd']; st.stamp(L, made(G0[1], G0[0].px), G0[0].pivot, na.end, G0[1] === 'go' && fd > 0);
    // the shoulder: three heads of muscle run down to one point, each an egg with its own light on it: the back one in
    // shade, the front one full in the light, the great one over them both
    const egg = (pts, cs, ct, rs, rt, base, ring) => lobe(L, Jd, pts, FL, { ring, fn: (x, y) => { const [s, t] = Jd.st(x, y), a = clamp((s - cs) / rs, -1, 1), c = clamp((t - ct) / rt, -1, 1), nx = Jd.u[0] * a + Jd.n[0] * c, ny = Jd.u[1] * a + Jd.n[1] * c, z = Math.sqrt(max(0, 1 - min(1, a * a + c * c))); return clamp(base + (nx * LIGHT[0] + ny * LIGHT[1]) * 0.66 + (z - 0.6) * 0.16, 0.02, 0.98); } });
    egg([[-8, 3], [-6, 8.4], [0, 11.8], [6, 11], [12, 6.8], [15, 3], [9, 2.6], [0, 2]], 2, 6.4, 13, 7, 0.4);
    egg([[-8, -3], [-6, -8.4], [0, -11.8], [7, -10.6], [12, -6], [15.4, -0.6], [9, -1.4], [1, -2.4]], 2, -6.4, 13, 7, 0.56);
    const top = egg([[-11, -2], [-10, 3], [-5, 5.6], [3, 5.4], [10, 3.4], [16, 0.8], [11, -2.2], [4, -4.4], [-4, -5], [-9, -4.4]], 0, 0.4, 15, 7, 0.55, true);
    // the two furrows beside the great head are shallower where they cross the light (else they read as seams on a ball)
    if (name === 'idle' || name === 'march') { const b = top.bounds(), S = Img.from(L), lit = (x, y) => FL.indexOf(S.get(x, y)) >= 4; for (let y = b.y - 1; y <= b.y + b.h; y++) for (let x = b.x - 1; x <= b.x + b.w; x++) if (!top.a(x, y) && S.get(x, y) === FL[1] && [[-1, 0], [1, 0], [0, -1], [0, 1]].some(([u, v]) => top.a(x + u, y + v)) && [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]].some(([u, v]) => lit(x + u, y + v))) L.px(x, y, FL[2]); }
    // the forge lights the side of the arm that hangs by it
    if (p.coal && !apex) for (let yy = R(P(nsh)[1]) + 4; yy < R(P(na.end)[1]) - 6; yy++) for (let xx = L.w - 1; xx > 0; xx--) if (L.a(xx, yy)) { if (FL.includes(L.get(xx, yy))) { L.px(xx, yy, o > 0.6 ? BE.slag[6] : BE.slag[5]); for (let n = 1; n < (p.heat > 1 ? 4 : 2); n++) if (FL.includes(L.get(xx - n, yy))) L.px(xx - n, yy, n > 1 ? D.skinR[4] : o > 0.6 ? BE.slag[5] : D.skinR[4]); } break; }
  }, { sep: FL[0], sepAll: true });
  // ---- the cleaver, the far fist closed on it
  const trails = [];
  let Jc; const blade = () => { st.part((L) => { Jc = cleaver(L, P(fa.end), p.ca, p.hot, p.flip, j); }, { sep: IRON[0] }); st.part((L) => st.stamp(L, made('fist', FIST.px), FIST.pivot, fa.end), { sep: FL[0] }); };
  if (p.two) { blade(); nearArm(); } else { nearArm(); blade(); }

  // ---- breath: a spit of fire and smoke off the snout; a blast of it
  if (p.breath || p.jet) st.part((L) => {
    const q = P(bore), d = dir(out);
    if (p.breath === 1) gout(L, q, out, 9, 2.6, j); else if (p.breath) { const n = p.breath; puff(L, [q[0] + d[0] * (3 + n * 4), q[1] + d[1] * (3 + n * 4) - n * 2], n - 2); }
    if (p.jet) gout(L, q, out, p.jet * (name === 'brand' ? 2.7 : 1.5), 4 + p.jet * 0.32, j * 1.9);
  });

  // ---- what the blow is, and where
  const bl = (s, t) => W(Jc.at(s, t * (p.flip ? -1 : 1)));
  // the path a point of the blade took to reach this key from the last, for its smear
  const from = (s, t, way, u0 = 0, n = 10) => { const a = draw.tip(k, { ...f, j: j - 1 }), d = dir(a.ca), fl = a.f ? -1 : 1, A = [a.h[0] + d[0] * s - d[1] * t * fl - f.adv, a.h[1] + d[1] * s + d[0] * t * fl], B = bl(s, t), c = add(fsh, [-2, 2]), r = (q) => Math.hypot(q[0] - c[0], q[1] - c[1]); let a0 = angOf(c, A), a1 = angOf(c, B); if (way > 0) while (a1 < a0) a1 += 360; else while (a1 > a0) a1 -= 360; return Array.from({ length: n + 1 }, (_, i) => { const u = lerp(u0, 1, i / n); return add(c, dir(lerp(a0, a1, u)), lerp(r(A), r(B), u)); }); };
  // three streaks off the molten edge, from its heel, its middle and its corner: each longer than the last
  const streaks = (way) => { let out1; for (const [s, w, u0] of [[13, 3, 0.62], [23, 4, 0.48], [BL - 4, 5, 0.34]]) trails.push([out1 = from(s, 12, way, u0), w, -way]); return out1; };
  if (name === 'cleave') {
    if (j === 6 || j === 7) { streaks(-1); }
    if (j === 7 || j === 8) st.part((L) => { const q = P([bl(BL - 6, 12)[0], 0]), n = j === 7 ? 13 : 8; for (const [a, m] of [[226, 1], [200, 1.3], [172, 1.2], [140, 0.9]]) gout(L, [q[0], q[1] - 1], a, n * m, 2.6, a + j); });   // the floor answers
    st.hit(bl(j === 6 ? -5 : 9, 4), bl(BL - 2, 5), 7); if (f.live) cutTo(st, f, { top: -62, near: 43, far: 94 });   // (the streaks off the edge only burn the eye)
  } else if (name === 'brand') {
    if (j === 6 || j === 7) { const path = streaks(1); for (let i = 3; i < path.length - 1; i += 2) st.hit(path[i], path[i + 1], 3); }
    st.hit(bl(9, 4), bl(BL - 5, 5), 7);
  } else if (name === 'inhale') { const y = -47; st.hit([8, y], [24, y], 5); st.aim(add(bore, [4, 0])); }
  else if (name === 'furnace') { const d = dir(50); if (p.jet) st.hit(add(bore, d, 1), add(bore, d, p.jet * 1.5 - 5), 6); st.aim(add(bore, d, 6)); }
  else st.aim(add(bore, [4, 0]));
  const keep = (c) => HOT.has(c);
  const done = st.done({ keep, fl: wicks, anch: { tie: add(p.hip, [-16, 1]), hook: add(na.end, abs(deg(na.mid, na.end)) > 62 ? [-1, 4] : [1, 7]), ward: bl(20, 8), drip: bl(24, 14), bore, belly: up(15, 6), foot: [p.nf[0] + 5, 0], foot2: [p.ff[0] + 5, 0] } });
  // a lone pixel of flesh that stands up through the line that rims him, and the bump of line over it: the line runs straight on
  { const I = st.frame.img, skin = (x, y) => FL.includes(I.get(x, y)); for (let y = 2; y < I.h - 1; y++) for (let x = 1; x < I.w - 1; x++) if (skin(x, y) && !skin(x - 1, y) && !skin(x + 1, y) && I.a(x - 1, y) && I.a(x + 1, y) && I.a(x, y - 1) && !skin(x, y - 1) && !I.a(x, y - 2) && !I.a(x - 1, y - 1) && !I.a(x + 1, y - 1)) { I.px(x, y, I.get(x, y - 1)); I.px(x, y - 1, 0); } }
  for (const [path, w, side] of trails) { const L = st.frame.layer(); smear(L, path.map(P), w, SMEAR, { side, hard: true }); for (let y = st.frame.oy; y < L.h; y++) for (let x = 0; x < L.w; x++) L.px(x, y, 0); st.frame.img.blit(L, 0, 0, { under: true }); }
  return done;
}
// where the cleaver was held at a key (for the path of a smear)
draw.tip = (k, f) => {
  const p = pose(f), Jt = joint([p.hip[0], p.hip[1]], 180 - p.lean, 3), fsh = add(add(Jt.at(28, 15), [0, -p.rise]), p.sf); let fa = ikp(fsh, [fsh[0] + p.fh[0], min(-4, fsh[1] + p.fh[1])], 16, 15, p.fh[1] < -8 ? 1 : -1);
  return { h: fa.end, ca: p.ca, f: p.flip };
};
