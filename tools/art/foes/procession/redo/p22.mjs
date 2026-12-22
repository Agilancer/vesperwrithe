// Nine-Nail Jack (Black Procession 22, the Gallowswood): a carpenter they nailed to a fence, who tore it out of the ground.
// A very long, thin dead man in the rags of a work coat, bent forward under what he was nailed to: four split palings,
// sharp-topped and crooked, stand up off his back like the tail of a cockerel, the earth still on their feet, two
// strands of rusted wire strung across them and one trailing loose. Nine square-headed coffin nails go through him:
// four stand out of him (the hat, the far wrist, the hip, the near shin), five are driven home (the shoulder, the
// breast, the elbow, the far knee, the foot), rust weeping from every one. A sackcloth face with a driftwood splinter
// for a nose, a claw hammer hung head down from his long hand. Faces right, soles on y = 0. Painted on the redo stage
// (_stage.mjs) with the forge; the head, hat, hands, boots and hammer are hand-pixelled grids; nothing is turned or
// scaled as a bitmap. The loose wire and the coat's hanging rags are runtime cloth (src/foes/procession_arts/p22.js):
// draw() only says where they hang.
import { stage, joint, sculpt, smear, angOf, ikp, add, sub, dir, len, at, mix, dim, grid, Img, clamp, lerp, hash, R, sin, cos, abs, min, max, floor, ceil, PI, PAL, LIGHT } from './_stage.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_DEAD: D, FOES_GARRISON: G, BOSSES_1: B1, BOSSES_2: B2, ZOMBIE: ZB, HERO: H, ENV, PHOBOS: PH, ARMS } = PAL;
const COAT = Z.root, COATF = dim(COAT, 2);                                                 // bark-brown wool, plum in its folds
const LINE = [B2.oxblood[0], B2.oxblood[1], B2.oxblood[2], B2.oxblood[3], B2.oxblood[4]];   // its lining: old oxblood
const WOOD = [Z.ape[0], Z.ape[1], Z.ape[2], Z.ape[3], Z.ape[4], Z.ape[5], Z.wolf[6]];      // the palings: weathered grey oak, flakes of old limewash
const IRON = [H.iron[1], H.iron[2], H.iron[3], H.iron[4], H.steel[3], H.steel[4]];         // the nails, the hammer
const RUST = ZB.rust, FELT = G.tails, SACK = [D.sack[0], D.sack[1], D.sack[2], D.parch[2], D.parch[3], D.parch[4], D.parch[5]];
const SKIN = B1.sexSkin, HOSE = ZB.hose, BOOT = PH.leather, HEMP = D.hemp, ASH = ARMS.ash, EYE = Z.iris;
const KEEP = new Set([EYE[2], EYE[3], EYE[4], IRON[5], ...RUST.slice(2)]);
// what a blow leaves in the air is the colour of what struck
const STEELY = [IRON[1], IRON[3], IRON[4], IRON[5]], WIRY = [RUST[1], RUST[2], RUST[3], RUST[4]], BOOTY = [BOOT[3], BOOT[5], SKIN[4], SKIN[5]], WOODY = [WOOD[2], WOOD[4], WOOD[5], WOOD[6]];
const keep = (c) => KEEP.has(c);

// ---------------------------------------------------------------- hand-pixelled parts
const LEG = {
  1: FELT[0], 2: FELT[1], 3: FELT[2], 4: FELT[3], 5: FELT[4], 6: FELT[5],
  a: SACK[0], b: SACK[1], c: SACK[2], d: SACK[3], e: SACK[4], f: SACK[5], g: SACK[6],
  x: B1.hollow[0], k: PAL.INK, Y: EYE[4], y: EYE[3], r: EYE[2],
  l: WOOD[2], m: WOOD[3], n: WOOD[4], o: WOOD[5], p: WOOD[6],
  H: HEMP[5], h: HEMP[4], i: HEMP[3], j: HEMP[2], J: HEMP[1],
  s: SKIN[0], t: SKIN[1], u: SKIN[2], v: SKIN[3], w: SKIN[4], W: SKIN[5],
  A: BOOT[1], B: BOOT[2], C: BOOT[3], D: BOOT[4], E: BOOT[5],
  q: IRON[1], Q: IRON[2], z: IRON[3], Z: IRON[4], S: IRON[5],
  '!': RUST[1], '@': RUST[2], '#': RUST[3], $: RUST[4],
};
const FAR = { ...LEG, t: SKIN[0], u: SKIN[1], v: SKIN[2], w: SKIN[3], W: SKIN[3], B: BOOT[1], C: BOOT[2], D: BOOT[3], E: BOOT[4] };
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, img: grid(rows(v.px), pal) }]));

// the head: a flour sack drawn tight over a skull, its brow in the brim's shadow, the mouth torn long and laced across
// with cord: level, thrown back, pitched forward. Bare: the hat is a thing of its own. pivot: the base of the skull;
// eye, maw: for the game; gape: the row of the mouth that repeats as the jaw drops
const FACE_PX = {
  level: { pivot: [8, 11], eye: [13, 6], maw: [17, 14], gape: 13, px: `
    ...........bccb...........
    .........bccddddcb........
    ........bccdeeeeddc.......
    .......bccdeeeeeeedd......
    .......abbabaaaaaaaaa.....
    ......abcxbbaaabbaxb......
    ......abdxxxbbbcxxxd......
    ......abddxxyYxcxYxen.....
    ......abddexxxxexxxfoon...
    .......bcdeexxdefxfgefnop.
    .......abcdeeffgggfed.lnoo
    ........abcdeefffffe....lm
    ........abxaeeaefed......l
    ........abxxixxaeeed......
    .........abxixxixxad......
    .........abdxxxixxix......
    ..........abeixxxixx......
    ..........aabdeixxd.......
    ...........aabcdee........` },
  up: { pivot: [5, 14], eye: [9, 8], maw: [15, 14], gape: 15, px: `
    ....................o.
    ......bccb........onn.
    ....bccdddb......onm..
    ...bcdeeedcxx..onnm...
    ..bcdeeeedxxYcnnnm....
    .bcdeeeddcxxxcdnl.....
    .bcdeedccccxxdefe.....
    bccdddcxxxxcddefgf....
    bccddcxxYyxxdeffgge...
    bccdddxxxxxddefffgfe..
    abcdddcxxxddeefffffe..
    abccdddcccdeefeeafea..
    .abccdddddeeaeexxixx..
    .aabccdddeaxxixxxixx..
    ..abbccdaxxixxxixxi...
    ...aabcdxxixxxixxi....
    ....aabcdxxxixxxie....
    .....aabcddxxxixed....
    ......aabbcdddeedc....
    ........aaabbccb......` },
  down: { pivot: [1, 8], eye: [5, 7], maw: [8, 14], gape: 15, px: `
    .....bccb.......
    ...bccdddcb.....
    ..bccdeeeddc....
    .abcdeeeeeddc...
    .abccdeeeeeddb..
    .bcxxcddeeeedd..
    .bcxxxccdddddd..
    .bdxxYxccccddd..
    .bdexxxxcxxxd...
    abcxexxeexYxxe..
    abxxaefdexxxxef.
    abxixaeffexxdfn.
    abxxixaeffggffo.
    .bxixxxaefffe.no
    .abixxixxaed..nn
    .aadxxixxxad..mn
    ..accixxixx....m
    ...ddeixxx.....l
    ....ddeee.......` },
};
FACE_PX.front = { pivot: [7, 11], eye: [4, 7], maw: [7, 14], gape: 14, px: `
    .....bccb......
    ...bccddddb....
    ..bcdeeeeddc...
    ..bcdeeeeeddc..
    ..aabaaaaabaa..
    .abxxbbabbxxba.
    .abxxxbcbxxxda.
    .abxYxxdxxYxda.
    .abxxxcnncxxxd.
    ..bcdccomcddec.
    ..abcdeooleedc.
    ..abceeomeeec..
    ...abxeelexdc..
    ...abxixxixxd..
    ...aabxixixxe..
    ....abxixixd...
    ....aabcddc....
    .....aabbc.....` };
const FACE = mk(FACE_PX, LEG), jaws = new Map();
// the mouth dropped open by n px: past one the cords part, and a single strand still holds
function faceOf(tk, n) {
  const F = FACE[tk]; if (!n) return F.img; const id = tk + n; if (jaws.has(id)) return jaws.get(id);
  const r = rows(FACE_PX[tk].px), g = FACE_PX[tk].gape, tear = r[g].replace(/i/g, 'x'), one = r[g].lastIndexOf('i'), img = grid([...r.slice(0, g + 1), ...Array.from({ length: n }, (_, i) => (n < 2 ? r[g] : tear.slice(0, one - (i & 1)) + 'i' + tear.slice(one - (i & 1) + 1))), ...r.slice(g + 1)], LEG); jaws.set(id, img); return img;
}
// the hat, by itself. pivot: where the base of the skull is under it; nail: where the ninth goes in, and its slope
const HAT_PX = {
  level: { pivot: [8, 19], nail: [13, 1], slope: 0, px: `
    ......34455...............
    .....23344566.............
    .....222334556............
    .....2222334445...........
    .....22122333455..........
    .....JjiJhiJhhJHH.........
    .5...JjjJiiJihJhH.........
    4555..222222333445........
    .34455555444444445666.....
    ..223344555555555555666...
    ....11222334444455555566..
    .........11122233444455...` },
  up: { pivot: [13, 17], nail: [8, 1], slope: 45, px: `
    ...............5666..
    ...4555.....5566665..
    ..344555HH55666655...
    .3334445hJ4555555....
    .222334JhJ344455.....
    .22223JiJ344443......
    ..1222iJJ34443.......
    ...12JjJ34432........
    ....JJ345432.........
    .....35543.1.........
    .5.35554311..........
    5555554311...........
    .5544311.............
    ..111................` },
  down: { pivot: [0, 17], nail: [13, 5], slope: -45, px: `
    .......344........
    ......2334455.....
    .....22233455.....
    5....122234556....
    55..JJj1223445....
    3554.hJJj22345....
    .24555iJhj2334....
    ..24555ihJi345....
    ...2255443hJHH....
    ....2255544hHhH...
    .....2244554445...
    ......1224455545..
    ........22445556..
    ..........2345556.
    ...........1244556
    .............12456
    ...............156` },
};
HAT_PX.front = { pivot: [11, 19], nail: [11, 1], slope: 0, px: `
    .........44555.........
    ........2334456........
    ........2233345........
    ........22333445.......
    ........22333344.......
    .......JjihJhihHJ......
    .......JjjiJihJhH......
    .....2223333334445.....
    .23344555555555556665..
    2344555444444455555566.
    .12233333444444445555..
    ....1122222333333......` };
const HAT = mk(HAT_PX, LEG);
// a fist about a haft (the haft passes under the fingers), and the far hand, long-fingered, reaching
const FIST = grid(rows(`
  .uwwv.
  uvwWWv
  vwtuuW
  uwWWvW
  uvwwvw
  .tuuv.`), LEG), FISTF = grid(rows(`
  .uwwv.
  uvwWWv
  vwtuuW
  uwWWvW
  uvwwvw
  .tuuv.`), FAR);
const OPEN = grid(rows(`
  .........vw.
  ......vwwu..
  ..uvwwvt....
  .uvwvtt..vw.
  uvwvuvwwwu..
  uvwvtttt....
  tuvvwwvv....
  .ttuuttuww..
  ...tuvt..tu.
  .....uvt....`), FAR);
// the claw hammer hung head down (the poll toward him, the claw out in the air, curling back up). pivot: the fist
const HAMMER = grid(rows(`
  ....jhH...........
  ....jhH...........
  ....jhH...........
  ....jhH...........
  ....jhH...........
  ....jhH...........
  ....jhH...........
  ....jhH...........
  ....jhH...........
  ....jhH...........
  ....jhH...........
  ....jhH..........S
  ....jhH.........ZS
  ...qQhH.........zZ
  ZZZ.QzzZZ......zZ.
  QzZZQzzzZZZZ..QzZ.
  QzzzzzzzzzzZZZzZ..
  QzzzQQzzzzzzzzz...
  qQQQ.qQQQzzzzQ....
  qqq...qqqqqqq.....`), { ...LEG, q: IRON[0], Q: IRON[1], z: IRON[2], Z: IRON[3], S: IRON[4], H: ASH[4], h: ASH[3], j: ASH[1] });
// the boots: flat, and rolled up on the toe. pivot: the ankle
const BOOT_PX = {
  flat: { pivot: [4, 0], px: `
    .BCDDE.....
    .BCCDE.....
    .ABCDDE....
    .BBCCDDEE..
    .BBCCCDDDEE
    ABBBCCCCCDD
    AAAA.AAAAAA` },
  toe: { pivot: [3, 0], px: `
    BCDDE.....
    BCDDDE....
    ABCCDDE...
    .BBCCDDE..
    ..ABBCDDDE
    ...AABBCDD
    .....AAAAA` },
};
BOOT_PX.air = BOOT_PX.flat;
BOOT_PX.kick = { pivot: [1, 7], px: `
    ....DEA
    ...CDEA
    ...CDDA
    ..BCDDA
    ..BCDA.
    ABCCDDA
    BCCCDDA
    BCCCDDA
    ABBCCDA
    .ABBCCA
    ..AAAA.` };
BOOT_PX.back = { pivot: [3, 1], px: `
    .BCDE...
    ABCDDE..
    ABCCDE..
    .BCCDDE.
    .ABBCDDE
    ..ABCCDD
    ...ABCCD
    ....AABC
    ......AA` };
const BOOTS = mk(BOOT_PX, LEG), BOOTSF = mk(BOOT_PX, FAR);

// ---------------------------------------------------------------- the clips
// the walk, key by key: 0 the far leg, stiff as a stilt, comes down before him and everything in him catches; 1-3 it gives,
// and he goes over the top of it, the near leg swung through; 4 down on the near leg, its knee taking it; 5-7 the far hip
// hiked to carry the stiff leg by, its boot scuffing. adv: px the root goes on; fN, fF: the ankles (a planted one goes back adv)
const WALK = {
  adv: [3, 8, 6, 4, 3, 6, 7, 5],
  fN: [[-15, 0, 'toe'], [-14, 6, 'air'], [-3, 9, 'air'], [8, 5, 'air'], [6, 0, 'flat'], [0, 0, 'flat'], [-7, 0, 'flat'], [-12, 0, 'flat']],
  fF: [[9, 0, 'flat'], [1, 0, 'flat'], [-5, 0, 'flat'], [-9, 0, 'flat'], [-12, 0, 'flat'], [-13, 1, 'flat'], [-3, 2, 'flat'], [11, 2, 'flat']],
};
const UA = 17, FA = 20, TH = 19, SK = 23;    // upper arm, forearm, thigh, shank: a long man, longest at the ends
const FN = -18, FF = 11;                     // where his ankles stand
const STILT = Math.hypot(13, 38);            // his far leg, hip to ankle, with the nail through its knee
const DEATH_D = [3, 4, 5, 5, 4, 4, 4, 4, 4, 5, 5, 5, 6, 24];
export const plan = {
  classes: { drive: 'heavy', wire: 'sweep' }, distances: { kick: 26, drive: 0, nail: 0 },
  clips(make, k, clips) {
    // he walks on one good knee: the far one has a nail through it and never bends. The catch is held, and then it gives
    make('march', 8, [8, 2, 3, 4, 5, 3, 3, 4], (j) => ({ walk: true, adv: WALK.adv[j] }), true);
    make('fence', 10, [2, 2, 3, 6, 7, 7, 3, 3, 4, 4], (j) => ({ live: j === 6 ? 1 : 0 }));   // he turns his back: the palings take the blow
    make('death', DEATH_D.length, DEATH_D, (j) => ({ death: j / (DEATH_D.length - 1) }));
    // all of it over again with the ninth nail gone from his hat (he has thrown it: it stays gone until he hammers in another)
    for (const [n, c] of Object.entries(clips)) if (!n.endsWith('2')) clips[n + '2'] = { loop: c.loop, frames: c.frames.map((f) => ({ ...f, second: true })) };
  },
};

// ---------------------------------------------------------------- the pose
// hx, hy: the hip; lean, curl: the spine; neck: forward; tk: the head (level, up, down); jaw: px open; hat: [px, px] it
// is lifted off; hn: px the hat's nail stands out (null: gone); aN, aF: where each wrist is from its shoulder; bN, bF:
// which way the elbow goes; ham: the hammer's angle (0: hung straight down); fN, fF: [ankle x, lift, how the boot is
// held]; tw: the near shoulder brought forward, the far one back; tail: the coat's skirt; br, hd: px the shoulders and the
// head ride up; held: the angle of a nail in the far hand; grab: that hand is on the hat's nail; spk: px the nails are
// driven out through him; turn: 1 his back to you, 0.5 on the way round
const BASE = { hx: -5, hy: -45, lean: 18, curl: 24, neck: 76, tk: 'level', jaw: 0, hat: [0, 0], hn: 6, aN: [18, 29], aF: [31, 7], bN: -1, bF: 1, ham: 0, fN: [FN, 0, 'flat'], fF: [FF, 0, 'flat'], tw: 0, br: 0, hd: 0, held: null, grab: 0, spk: 0, turn: 0, strike: 0, wire: null };
const N0 = [FN, 0], F0 = [FF, 0], I = 'level', U = 'up', D_ = 'down', X = null;
// his joints catch, and then they give: a key held, then two at once
const CLIPS = {
  idle: {
    br: [0, -1, -1, -2, -2, -2, 1, 0], hd: [0, 0, 0, -1, -1, -1, 0, 1], lean: [18, 18, 19, 20, 20, 20, 16, 18], hx: [-5, -5, -5, -4, -4, -4, -5, -5], jaw: [0, 0, 0, 0, 0, 0, 1, 0],
    aN: [[18, 29], [18, 30], [18, 30], [19, 30], [19, 30], [19, 30], [17, 28], [18, 28]], aF: [[31, 7], [31, 7], [31, 8], [31, 9], [31, 9], [31, 9], [31, 5], [31, 6]],
  },
  march: {
    hx: [-4, -4, -4, -4, -5, -5, -5, -4], hy: [-43, -46, -47, -45, -43, -45, -47, -46], lean: [29, 23, 13, 17, 24, 20, 12, 18], br: [-3, -2, 2, 1, -1, 0, 1, 1], hd: [0, -2, -1, 1, 0, -1, 0, 1], neck: [80, 82, 74, 72, 77, 76, 72, 74], jaw: [1, 0, 0, 0, 0, 0, 0, 0], tw: [-2, -1, 1, 2, 2, 0, -1, -2],
    aN: [[20, 29], [23, 26], [20, 29], [14, 31], [10, 33], [12, 32], [17, 30], [20, 28]], ham: [0, 15, 0, 0, -15, 0, 0, 0], aF: [[30, 10], [30, 11], [32, 5], [33, 3], [33, 4], [32, 6], [31, 6], [30, 7]],
  },
  hurt: {
    hx: [-6, -9, -9, -7, -5], hy: [-45, -44, -44, -43, -45], lean: [4, -16, -13, 8, 17], curl: [10, -10, -8, 14, 23], neck: [58, 30, 34, 64, 75], tk: [I, U, U, I, I], jaw: [1, 2, 1, 1, 0], hat: [[0, -1], [1, -4], [0, -3], [0, -1], [0, 0]],
    aN: [[23, 21], [27, 4], [25, 10], [20, 26], [18, 29]], bN: [1, 1, 1, -1, -1], aF: [[28, -8], [17, -29], [20, -25], [30, 0], [31, 6]], ham: [20, 60, 45, 10, 0], fN: [N0, [-21, 3, 'air'], [-24, 0], [-21, 2, 'air'], N0],
  },
  dodge: {
    hx: [-5, -7, -12, -12, -10, -8, -5, -5], hy: [-42, -39, -47, -52, -50, -44, -40, -44], lean: [24, 30, 4, -8, -4, 10, 28, 19], curl: [24, 26, 10, 0, 6, 16, 26, 24], neck: [76, 80, 58, 48, 54, 70, 82, 76], hat: [[0, 0], [0, 0], [0, -1], [0, -3], [0, -4], [0, -3], [0, 0], [0, 0]],
    aN: [[17, 29], [14, 28], [24, 14], [28, 2], [27, 8], [22, 22], [16, 29], [18, 29]], bN: [-1, -1, 1, 1, 1, 1, -1, -1], aF: [[30, 8], [28, 12], [31, -8], [26, -20], [28, -14], [32, 0], [30, 10], [31, 7]], ham: [0, 0, 40, 70, 55, 25, 0, 0],
    fN: [N0, N0, [-13, 0, 'toe'], [-6, 9, 'air'], [-6, 12, 'air'], [-14, 4, 'air'], N0, N0], fF: [F0, F0, [16, 0, 'toe'], [22, 7, 'air'], [22, 10, 'air'], [16, 5, 'air'], F0, F0],
  },
  // the hat's nail wrenched out of his own skull and thrown overarm
  nail: {
    hx: [-5, -5, -5, -6, -7, -2, 2, 4, 3, 1, -1, -3, -5, -5], hy: [-44, -43, -42, -43, -43, -45, -43, -41, -41, -42, -43, -44, -45, -45],
    lean: [16, 14, 12, -26, -30, 8, 34, 42, 40, 40, 28, 22, 17, 18], curl: [22, 20, 20, -8, -10, 10, 20, 26, 26, 26, 24, 24, 24, 24], neck: [72, 68, 66, 12, 8, 56, 76, 84, 84, 84, 78, 76, 76, 76],
    tk: [I, I, I, U, U, I, I, D_, D_, I, I, I, I, I], jaw: [0, 1, 0, 2, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0], hat: [[0, 0], [0, 0], [0, -2], [0, -3], [0, -2], [-1, -4], [-1, -5], [0, -2], [0, 0], [0, 0], [0, -1], [0, 0], [0, 0], [0, 0]],
    hn: [6, 6, 8, X, X, X, X, X, X, X, X, X, X, X], grab: [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], held: [X, X, X, 90, 90, 90, X, X, X, X, X, X, X, X],
    aF: [[24, -16], [7, -30], [7, -31], [21, -28], [19, -29], [26, -24], [35, 9], [34, 11], [33, 12], [25, 25], [28, 16], [31, 10], [31, 7], [31, 7]], bF: [1, 1, 1, -1, -1, -1, 1, 1, 1, 1, 1, 1, 1, 1],
    aN: [[18, 29], [19, 28], [20, 27], [22, 26], [21, 27], [6, 33], [-14, 31], [-22, 25], [-20, 27], [-16, 30], [4, 33], [14, 31], [18, 29], [18, 29]], bN: [-1, -1, -1, -1, -1, 1, 1, 1, 1, 1, 1, -1, -1, -1], ham: [0, 0, 0, 0, 0, -15, -45, -60, -45, -30, 0, 0, 0, 0],
    fF: [F0, F0, F0, F0, F0, [16, 5, 'air'], [20, 0], [20, 0], [20, 0], [20, 0], [15, 4, 'air'], F0, F0, F0],
  },
  // a strand hooked off the palings with the claw, drawn out between his hands, and its loop thrown
  wire: {
    hx: [-5, -6, -7, -4, -4, -1, 3, 4, 4, 1, -1, -3, -5, -5], hy: [-45, -44, -43, -47, -47, -45, -42, -41, -41, -42, -43, -44, -45, -45],
    lean: [12, 4, 2, 4, 2, 20, 38, 42, 42, 32, 26, 21, 17, 18], curl: [18, 12, 10, 10, 8, 18, 26, 28, 28, 24, 24, 24, 24, 24], neck: [68, 58, 56, 62, 60, 72, 82, 84, 84, 78, 76, 76, 76, 76], tk: [I, I, I, I, I, I, D_, D_, D_, I, I, I, I, I], jaw: [0, 0, 0, 2, 3, 2, 0, 0, 0, 0, 0, 0, 0, 0],
    aN: [[-20, 20], [-10, -32], [-9, -32], [-5, -36], [-8, -35], [-16, -30], [-28, -14], [-29, 6], [-28, 8], [-18, 28], [4, 34], [16, 31], [18, 29], [18, 29]], bN: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, -1, -1, -1], ham: [-75, 210, 210, 165, 165, 195, -120, -90, -75, -30, -15, 0, 0, 0],
    aF: [[32, 5], [32, 1], [33, 1], [34, -10], [35, -8], [35, -6], [33, 12], [30, 18], [30, 18], [30, 14], [31, 10], [31, 7], [31, 7], [31, 7]],
    fN: [N0, N0, N0, [FN + 1, 1, 'toe'], [FN + 1, 1, 'toe'], N0, N0, N0, N0, N0, N0, N0, N0, N0], wire: [X, 'hook', 'hook', 'taut', 'taut', 'fling', 'gone', 'slack', X, X, X, X, X, X],
  },
  // stiff-legged from the hip, the whole trunk thrown back against it
  kick: {
    hx: [-4, -2, -1, 2, 3, 2, 0, -2, -2, -4, -5, -5, -5, -5], hy: [-45, -45, -45, -46, -46, -47, -46, -46, -46, -45, -44, -44, -43, -45],
    lean: [20, 28, 30, 46, 49, 16, -18, -32, -30, -10, 14, 27, 23, 18], curl: [24, 22, 20, 12, 12, 10, -4, -10, -8, 6, 22, 28, 26, 24], neck: [76, 78, 80, 90, 92, 70, 40, 24, 28, 50, 72, 82, 78, 76], tk: [I, I, I, I, I, I, I, U, U, I, I, D_, I, I], jaw: [0, 0, 0, 1, 2, 2, 2, 3, 2, 1, 0, 0, 0, 0],
    aN: [[18, 28], [21, 26], [22, 25], [27, 23], [28, 21], [14, 32], [-14, 28], [-27, 18], [-26, 20], [-12, 31], [10, 33], [18, 30], [18, 29], [18, 29]], bN: [-1, -1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, -1, -1], ham: [0, 0, 0, 75, 90, 0, -45, -90, -75, -30, 0, 0, 0, 0],
    aF: [[31, 7], [28, 12], [26, 14], [10, 30], [8, 31], [26, 12], [31, -14], [27, -23], [28, -21], [32, -6], [32, 4], [31, 10], [31, 8], [31, 7]],
    fN: [N0, [FN, 1, 'toe'], [FN, 1, 'toe'], [-34, 22, 'back'], [-36, 24, 'back'], [18, 4, 'air'], [36, 39, 'kick'], [38, 44, 'kick'], [38, 43, 'kick'], [30, 16, 'air'], [4, 4, 'air'], N0, N0, N0],
    fF: [F0, F0, F0, F0, F0, [4, 0], [-2, 0], [-9, 0], [-15, 0], [-15, 0], [-15, 0], [-15, 0], [-1, 5, 'air'], F0],
  },
  // the hammer brought down on the nail in his own skull: every nail in him leaps out at once
  drive: {
    hx: [-5, -5, -5, -5, -6, -5, -4, -4, -4, -4, -5, -5, -5, -5], hy: [-44, -42, -41, -40, -40, -42, -37, -36, -36, -39, -42, -44, -46, -45],
    lean: [16, 12, 10, 6, 4, 8, 16, 18, 18, 17, 17, 18, 17, 18], curl: [22, 18, 16, 12, 10, 14, 24, 26, 26, 24, 24, 24, 24, 24], neck: [72, 66, 64, 58, 56, 62, 76, 80, 80, 76, 76, 76, 76, 76], jaw: [0, 0, 0, 1, 1, 1, 4, 4, 3, 2, 1, 0, 0, 0],
    aN: [[4, 34], [-22, 20], [-20, -26], [-6, -35], [-8, -35], [-5, -35], [0, -34], [0, -34], [-7, -35], [-22, -24], [-25, 16], [-4, 34], [12, 33], [18, 29]], bN: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, -1, -1], ham: [-15, -75, -150, 180, 180, 150, 90, 90, 135, -165, -75, -15, 0, 0], strike: [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    grab: [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], aF: [X, X, X, X, X, [28, -20], [33, 0], [34, 4], [34, 4], [33, 6], [31, 8], [31, 7], [31, 7], [31, 7]], hn: [6, 6, 6, 6, 6, 6, 1, 1, 1, 2, 3, 4, 6, 6], spk: [0, 0, 0, 0, 0, 0, 14, 24, 22, 8, 0, 0, 0, 0],
  },
  // his back turned: the blow goes into the fence
  fence: {
    hx: [-4, -2, -3, -3, -3, -3, -2, -5, -5, -5], hy: [-42, -42, -39, -38, -38, -38, -43, -44, -45, -45], lean: [26, 2, 34, 40, 40, 38, 0, 8, 20, 18], curl: [22, 4, 28, 30, 30, 30, 2, 14, 26, 24], neck: [78, 14, 88, 92, 92, 90, 10, 62, 78, 76], tk: [I, 'front', D_, D_, D_, D_, 'front', I, I, I], jaw: [0, 1, 0, 0, 0, 0, 2, 1, 0, 0], turn: [0, 0.5, 1, 1, 1, 1, 0.5, 0, 0, 0],
    aN: [[14, 28], [-7, 31], [12, 28], [13, 27], [13, 27], [12, 28], [-14, 29], [22, 24], [19, 28], [18, 29]], bN: [-1, 1, -1, -1, -1, -1, 1, -1, -1, -1], ham: [0, 0, 0, 0, 0, 0, -30, 30, 0, 0], aF: [[28, 12], [9, 32], [18, 24], [18, 25], [18, 25], [18, 24], [22, 25], [33, -4], [31, 6], [31, 7]],
    fN: [N0, [-11, 0], N0, N0, N0, N0, [-12, 0], N0, N0, N0], fF: [F0, [6, 0], F0, F0, F0, F0, [7, 0], F0, F0, F0],
  },
  // the blow, the catch, and the first three nails (what comes after is the fall itself, below)
  death: {
    hx: [-7, -9, -9, -8], hy: [-45, -45, -45, -43], lean: [2, -8, -4, 6], curl: [8, -4, 0, 10], neck: [52, 34, 40, 66], tk: [U, U, U, I], jaw: [2, 3, 3, 2], hat: [[0, -2], [0, -3], [0, -2], [0, -3]],
    aN: [[23, 20], [25, 14], [22, 20], [18, 26]], aF: [[27, -10], [26, -16], [28, -8], [26, 6]], ham: [20, 40, 20, 0], fN: [N0, N0, N0, N0],
  },
};
function base(name, j) {
  const p = { ...BASE }, M = CLIPS[name]; if (!M) return p;
  for (const q of Object.keys(M)) { const v = M[q][min(j, M[q].length - 1)]; if (v !== undefined && !(v === null && q === 'aF')) p[q] = v; }
  if (name === 'march') { p.fN = WALK.fN[j]; p.fF = WALK.fF[j]; }
  return p;
}
const trunkA = (p) => p.lean + p.curl * 0.5;
// what hangs on him goes on after he has stopped: a spring run through the clip's own keys up to this one (a loop has been
// running a while). -> degrees behind his back, for each paling and for the skirt
function lags(name, j) {
  const loop = name === 'idle' || name === 'march', q0 = loop ? -16 : 0, S = [[0.42, 0.5], [0.55, 0.46], [0.7, 0.42], [0.95, 0.34], [0.5, 0.4]].map(([k, d]) => ({ k, d, x: trunkA(base(name, loop ? (q0 + 800) % 8 : 0)), v: 0 }));
  for (let q = q0; q <= j; q++) { const T = trunkA(base(name, loop ? (q + 800) % 8 : q)); for (const o of S) { o.v = o.v * o.d + (T - o.x) * o.k; o.x += o.v; } }
  const T = trunkA(base(name, j)); return S.map((o) => o.x - T);
}
function poseOf(f) {
  const p = base(f.name, f.j), L = lags(f.name, f.j);
  p.rat = [0, 1, 2, 3].map((i) => clamp(L[i] * [0.8, 0.7, 0.6, 0.5][i], -13, 13)); p.tail = -8 - p.lean * 0.1 + clamp(-L[4] * 0.9, -22, 22) + (f.walk ? -5 : 0);
  if (f.second) { if (f.name === 'drive') { if (f.j < 1) p.hn = null; } else { p.hn = null; if (p.hat[1] === 0 && f.name === 'idle') p.hat = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, -1], [0, 0], [0, -2]][f.j]; else if (f.walk) p.hat = [[0, 0], [0, 0], [0, -1], [0, -2], [0, 0], [0, 0], [0, -1], [0, -2]][f.j]; } }
  if (p.fN.length < 3) p.fN = [...p.fN, 'flat']; if (p.fF.length < 3) p.fF = [...p.fF, 'flat'];
  return p;
}

// ---------------------------------------------------------------- the skeleton
// the four palings, from the farthest out to the one along his back: [foot], [top] (px up his back from the waist, px
// before it), half-width, how it ends
const PALES = [[[-11, -3], [2, -33], 2.2, 'burst'], [[-16, -3], [20, -34], 2.7, 'point'], [[-21, -2], [29, -21], 2.5, 'burst'], [[-31, -6], [43, -11], 2.8, 'point']];
const spin = ([x, y], a) => { const c = cos(a * PI / 180), s = sin(a * PI / 180); return [x * c - y * s, x * s + y * c]; };   // clockwise on the screen: forward
const reachOf = (s, e, w) => { const u = sub(w, e), l = len(u) || 1; return { s, e, w, u: [u[0] / l, u[1] / l] }; };
const hatNail = (nk, tk, hat, out) => { const H = HAT[tk]; return add(at(nk, H.nail[0] - H.pivot[0] + hat[0], H.nail[1] - H.pivot[1] + hat[1]), dir(H.slope), -out); };
function solve(p) {
  const hip = [p.hx, p.hy], wst = add(hip, dir(180 - p.lean * 0.6), 9), A = trunkA(p), sh = at(add(wst, dir(180 - A), 14.5), 0, -p.br);
  const nk = at(add(sh, dir(180 - p.neck), 7), 0, -p.hd);
  const arm = (s, t, bend) => { const q = ikp(s, add(s, t), UA, FA, bend); return reachOf(s, q.mid, q.end); };
  const leg = (h, [x, up, mode]) => { const q = ikp(h, [x, -up - 7 - (mode === 'toe' ? 2 : 0)], TH, SK, -1); return { h, k: q.mid, a: q.end, mode }; };
  // the far leg, a nail through its knee: always as long as it is when he stands. Planted, the hip goes up (or down) for it;
  // in the air it swings from the hip as one piece
  const stilt = ([hx, hy], [x, up, mode]) => {
    let a = [x, -up - 7]; const d = x - hx; let h = [hx, a[1] - Math.sqrt(max(4, STILT * STILT - d * d))];
    if (abs(h[1] - hy) > 11) { h = [hx, hy]; a = add(h, sub(a, h), STILT / len(sub(a, h))); }
    const q = ikp(h, a, TH, SK, -1); return { h, k: q.mid, a: q.end, mode };
  };
  const G = joint([0, 0], 180 - p.lean * 0.7, 1), sq = p.turn === 0.5 ? 0.16 : 1, pq = ([u, t]) => { const v = G.at(u, t * sq); return at(wst, v[0], v[1]); };
  const pales = PALES.map(([a, b], i) => { const q = pq(a); return [q, add(q, spin(sub(pq(b), q), p.rat ? p.rat[i] : 0))]; });
  const sN = at(sh, -2 + p.tw, 3), sF = at(sh, 4 - p.tw, 3);
  let aF = p.aF, aN = p.aN; const hn = hatNail(nk, p.tk, p.hat, p.hn ?? 6);
  if (p.grab) aF = sub(at(hn, 1, 3), sF); if (p.strike) aN = sub(at(hn, -17, -6), sN);
  return { hip, wst, sh, nk, A, tk: p.tk, jaw: p.jaw, hat: p.hat, hn: p.hn, ham: p.ham, tail: p.tail ?? -8, aN: arm(sN, aN, p.bN), aF: arm(sF, aF, p.bF), lN: leg(at(hip, -1, 1), p.fN), lF: stilt(at(hip, 3, 0), p.fF), pales, held: p.held, grab: p.grab, spk: p.spk, turn: p.turn, wire: p.wire };
}
const REST = solve({ ...BASE });
// ---------------------------------------------------------------- the parts
const litSide = (J) => (J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1);
// a split paling from its foot a to its top b (world), w its half-width: a flat board seen a little from the side, its
// lit face and the dark of its edge, the grain in long broken runs, limewash left in flakes; top: 'point' or 'burst'
function pale(st, L, a, b, w, top, sd) {
  const A = st.P(a), B = st.P(b), J = joint(A, angOf(A, B), 3), n = Math.hypot(B[0] - A[0], B[1] - A[1]), lit = litSide(J), W = (t) => t * lit;
  const e = top === 'point' ? [[n - 6, -w], [n + 1, -w * 0.1], [n - 5, w]] : [[n - 5, -w], [n + 2, -w * 0.7], [n - 3, -w * 0.2], [n + 4, w * 0.3], [n - 1, w * 0.6], [n - 2, w]];
  const M = sculpt(L, J.pts([[0, W(-w)], [n * 0.52, W(-w)], [n * 0.55, W(-w + 1)], [n * 0.6, W(-w)], ...e.map(([s, t]) => [s, W(t)]), [n * 0.42, W(w)], [n * 0.38, W(w - 1)], [n * 0.34, W(w)], [0, W(w)]]), WOOD, { bevel: 1, base: 0.5, contrast: 0, fn: (x, y) => {
    const [s, t] = J.st(x, y), k = t * lit, q = floor(k + 20), h = hash(q, floor((s + q * 5.3) / 9), sd);
    let v = k < -w + 1.6 ? 2 : k > w - 1 ? 5 : 4;
    if (k >= -w + 1.6) { v += h < 0.24 ? -1 : 0; if (s > n * 0.42 && h > 0.62) v += 1; } else if (h < 0.3) v -= 1;
    if (top === 'point' && s > n - 5 && k > 0) v = 6;   // the axe's cut
    return (clamp(v, 0, 6) + 0.5) / 7;
  } });
  return { J, n, M };
}
// the earth still on a paling's foot
function clod(st, L, q, sd) {
  const c = st.P(q).map(R); sculpt(L, [[-4, -3], [-1, -5], [3, -4], [5, -1], [3, 3], [1, 2], [-1, 5], [-3, 2], [-5, 1]].map(([x, y]) => [c[0] + x, c[1] + y]), ZB.dirt, { bevel: 2, base: 0.62, contrast: 0.7, fn: (x, y, v) => v + (hash(floor(x / 2), floor(y / 2), sd) < 0.25 ? -0.2 : 0) });
  L.px(c[0] - 1, c[1] + 6, ZB.dirt[3]); L.px(c[0] - 2, c[1] + 7, ZB.dirt[3]); L.px(c[0] + 2, c[1] + 4, ZB.dirt[3]);
}
// a strand of rusted wire through world points, sagging between them, a barb every few px
function wire(st, L, pts, sag, off = 3, th = 0) {
  let run = off;
  for (let i = 0; i + 1 < pts.length; i++) { const A = st.P(pts[i]), B = st.P(pts[i + 1]), n = ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1]), 1));
    for (let q = 0; q <= n; q++) { const t = q / n, x = R(lerp(A[0], B[0], t)), y = R(lerp(A[1], B[1], t) + 4 * sag * t * (1 - t)); if (th) L.px(x - 1, y + 1, RUST[1]), L.px(x, y + 1, RUST[2]); L.px(x, y, RUST[3]); if (++run % 7 === 0) { L.px(x, y - 1, RUST[4]); L.px(x + 1, y + 1, RUST[4]); L.px(x, y, RUST[4]); } } }
}
// the nails. A nail lies on one of sixteen clean slopes; its shank is two px thick, lit above and dark beneath, and
// its square head stands across it. c: where it goes in (world); a: the angle it was driven at (from the head to the point)
const NCH = { S: IRON[5], Z: IRON[4], z: IRON[3], Q: IRON[2], q: IRON[1] };
const NHEAD = {   // the heads, by slope (across, down): [grid, where the shank leaves it]
  '1,0': [grid(rows(`
    .SS
    zZS
    zZZ
    QzZ
    QQz
    qQQ`), NCH), [3, 2]],
  '0,1': [grid(rows(`
    ZZSSSS.
    zzZZZZS
    qQQQzzz`), NCH), [2, 3]],
  '1,1': [grid(rows(`
    ....SS.
    ...ZSZQ
    ..ZZzQ.
    .ZZzQ..
    zZzQ...
    QzQ....
    .q.....`), NCH), [4, 4]],
  '2,1': [grid(rows(`
    ..SS..
    .zZSZ.
    .zZZQ.
    zZZQ..
    QzZQ..
    QzQ...
    .q....`), NCH), [4, 3]],
  '1,2': [grid(rows(`
    ...SSS.
    .ZZZSSZ
    zZZzzQQ
    QzQQQ..
    .q.....`), NCH), [3, 4]],
};
const SLOPES = [[0, 1], [1, 2], [1, 1], [2, 1], [1, 0]];   // from straight down round to level
const slopeOf = (a) => { const u = dir(a), sx = u[0] < 0 ? -1 : 1, sy = u[1] < -0.17 ? -1 : 1, t = Math.atan2(abs(u[0]), abs(u[1])) * 180 / Math.PI, i = [0, 26.6, 45, 63.4, 90].reduce((b, v, n, A) => (abs(v - t) < abs(A[b] - t) ? n : b), 0); return { s: SLOPES[i], sx, sy }; };
// the shank from q (frame px, whole) for n px along its slope; point: it tapers to one px
function shank(L, q, S, n, point) {
  const { s, sx, sy } = S, N = R(n * max(s[0], s[1]) / len(s)), lit = (x, y) => L.px(q[0] + x * sx, q[1] + y * sy, IRON[3]), dk = (x, y) => L.px(q[0] + x * sx, q[1] + y * sy, IRON[1]);
  const up = sy < 0, A = up ? dk : lit, B = up ? lit : dk;
  for (let i = 0; i < N; i++) {
    const last = point && i > N - 3;
    if (!s[1]) { L.px(q[0] + i * sx, q[1], IRON[3]); if (!last) L.px(q[0] + i * sx, q[1] + 1, IRON[1]); }
    else if (!s[0]) { L.px(q[0], q[1] + i * sy, last ? IRON[4] : IRON[1]); if (!last) L.px(q[0] + 1, q[1] + i * sy, IRON[3]); }
    else if (s[0] === s[1]) { A(i + 1, i); if (!last) B(i, i); }
    else if (s[0] > s[1]) { A(i, i >> 1); if (!last) B(i, (i >> 1) + 1); }
    else { A((i >> 1) + 1, i); if (!last) B(i >> 1, i); }
  }
}
const eighth = (a) => R(a / 45) * 45;   // a nail in a limb that turns keeps to the clean slopes
const rustRun = (L, q, n, weep) => { for (let i = 0; i < n; i++) for (const dx of i < n * 0.65 ? [0, 1] : [0]) { const x = q[0] + dx, y = q[1] + i; if (weep || L.a(x, y)) L.px(x, y, RUST[i < 1 ? 1 : dx ? (i < n * 0.4 ? 3 : 2) : i < n * 0.5 ? 2 : i > n - 2 ? 1 : 2]); } };
function nail(st, L, c, a, out, o = {}) {
  const S = slopeOf(a), { s, sx, sy } = S, q = st.P(c).map(R), k = out / len(s);
  if (o.rust !== 0) rustRun(L, [q[0] - (s[0] ? 0 : 0), q[1] + 1], o.rust ?? 6, true);
  // back along the slope to where the head stands, then the shank over it
  const h = [q[0] - sx * R(s[0] * k), q[1] - sy * R(s[1] * k)];
  shank(L, h, S, out + 1.5, false);
  headAt(L, h, S);
}
function headAt(L, h, { s, sx, sy }) {
  const [G2, p] = NHEAD[s.join(',')], X = h[0] - (sx < 0 ? G2.w - 1 - p[0] : p[0]);
  if (sy > 0) L.blit(G2, X, h[1] - p[1], { flip: sx < 0 });
  else for (let y = 0; y < G2.h; y++) for (let x = 0; x < G2.w; x++) { const v = G2.get(x, y); if (v >>> 24) L.px(X + (sx < 0 ? G2.w - 1 - x : x), h[1] + p[1] - y, v); }
}
// a nail driven home: its square head face on, four px of rusted iron with one lit corner, its shadow under it, turned with
// the limb it is in (square, a little over, cornerwise)
const HOMECH = { S: IRON[4], Q: IRON[2], q: IRON[1], '@': RUST[2], '!': RUST[1], k: PAL.INK };
const HOME = [grid(rows(`
  .QSQQ.
  .QQQqk
  .QQ@qk
  .q@qqk
  ..kkkk`), HOMECH), grid(rows(`
  ..QSQ.
  .QQQQk
  .QQQ@q
  .q@Qqk
  ..kqk.`), HOMECH), grid(rows(`
  ...S..
  ..QQQ.
  .QQQ@q
  ..Q@qk
  ...qk.`), HOMECH)];
function home(st, L, c, n = 6, a = 0) {
  const q = st.P(c).map(R), v = ((R(a / 22.5) % 4) + 4) % 4, g = HOME[v === 3 ? 1 : v];
  for (let i = 0; i < n; i++) { L.px(q[0], q[1] + 2 + i, RUST[i < n * 0.6 ? 2 : 1]); if (i < n * 0.4) L.px(q[0] - 1, q[1] + 2 + i, RUST[1]); }
  L.blit(g, q[0] - 3, q[1] - 2, { flip: v === 3 });
}
// ---- cloth
// the folds of a hanging panel, read across it (u 0 back .. 1 front) and down it (s): broad, a hard groove, a lit
// ridge that comes and goes in long runs, the back of it turned from the light
function folds(u, s, n, F, o = {}) {
  const q = u * F + 0.16 * sin(s * 0.17 + (o.ph || 0)) + (o.ph || 0) * 0.1, i = floor(q), fr = q - i, run = hash(i, floor((s + i * 4) / 9), 22 + (o.seed || 0));
  let v = 3 + (o.up || 0) + (fr < 0.16 ? -2 : fr < 0.4 ? -1 : fr < 0.82 ? 1 : 0);
  if (fr > 0.62 && fr < 0.86 && run < 0.42) v += 1;
  if (u < 0.24) v -= 1; if (s < 4 && fr < 0.6) v -= 1; if (s > n - 6 && hash(floor(u * F * 2), floor(s / 4), 5) < 0.45) v -= 1;
  return v;
}
// a skirt of the coat: hung at q (world), `a` the angle it falls at, [half back, half front] at the top and at the hem,
// n its length, its hem in long torn tongues
function skirt(st, L, q, a, [b0, f0], [b1, f1], n, Rp, o = {}) {
  const J = joint(st.P(q), a, 3), cut = o.cut || [0, -5, 1, -7, -2, 2, -6, 0], m = cut.length, P = [[-1, b0], [0, 0], [-1, -f0], [n * 0.5, -lerp(f0, f1, 0.42)]];
  for (let i = 0; i < m; i++) { const u = i / (m - 1); P.push([n + cut[i], -lerp(f1, -b1, u)]); }
  P.push([n * 0.55, lerp(b0, b1, 0.6)]);
  const M = sculpt(L, J.pts(P), Rp, { bevel: 1.2, base: 0.5, contrast: 0.2, fn: (x, y, vv) => {
    const [s, t] = J.st(x, y), k = clamp(s / n), lo = -lerp(f0, f1, k), hi = lerp(b0, b1, k), u = clamp((hi - t) / (hi - lo)); let v = folds(u, s, n, o.F ?? 3.2, o);
    if (vv > 0.62) v += 1; else if (vv < 0.36) v -= 1;
    return (clamp(v, 0, 6) + 0.5) / 7;
  } });
  return { J, M };
}
// a patch let into the cloth: another stuff, its stitches along its edge
function patch(L, J, M, s, t, w, h, Rp, thr) {
  const ps = J.pts([[s, t], [s + h, t + 0.6], [s + h - 0.5, t + w], [s + 0.6, t + w - 0.4]]), T = L; const m = sculpt(T, ps, Rp, { bevel: 1.2, base: 0.62, contrast: 0.45 });
  for (let i = 0; i <= h; i += 3) for (const tt of [t - 0.6, t + w - 0.2]) { const q = J.at(s + i, tt).map(R); if (M.a(...q)) L.px(q[0], q[1], thr); }
  for (let i = 1; i < w; i += 3) { const q = J.at(s + h, t + i).map(R); if (M.a(...q)) L.px(q[0], q[1], thr); }
  return m;
}
// an arm in its two pieces: the sleeve to the elbow; the torn cuff, the withered forearm and the hand
const wool = (J) => (x, y, v) => { const [s, t] = J.st(x, y), k = t * litSide(J), c = (s + abs(t) * 0.6 + 40) % 6; return v + (k > -0.6 && c < 1.2 ? -0.16 : k > 0.4 && c > 2.6 && c < 4.6 ? 0.1 : 0) - (s < 3 ? 0.08 : 0); };   // the creases about the arm
function sleeve(st, L, s, e, far) { const Rp = far ? COATF : COAT; st.limb(L, s, e, 3.2, 2.4, Rp, { belly: 0.08, base: 0.52, contrast: 0.6, fn: wool(joint(st.P(s), angOf(s, e), 3)) }); }
function forearm(st, L, e, w, far) {
  const Rp = far ? COATF : COAT, Sk = far ? dim(SKIN, 1) : SKIN, c = mix(e, w, 0.36);
  st.limb(L, mix(e, w, 0.2), w, 2.3, 1.5, Sk, { belly: 0.25, at: 0.3, bevel: 1.6, base: 0.54, contrast: 0.8 });
  const sl = st.limb(L, e, c, 2.5, 2.9, Rp, { belly: 0, base: 0.54, contrast: 0.6, fn: wool(joint(st.P(e), angOf(e, c), 3)) });
  for (const [t, n] of [[-2.8, 3], [0.6, 2], [2.2, 3]]) for (let i = 0; i < n; i++) { const z = sl.J.at(sl.n + i, t).map(R); L.px(z[0], z[1], Rp[3]); L.px(z[0] + 1, z[1], Rp[2]); }
}
// the long far hand: reaching (hand-pixelled), shut on something, or its fingers fanned at any other angle
function hand(st, L, w, u, far, shut) {
  if (shut) { st.stamp(L, far ? FISTF : FIST, [2, 2], w); return; }
  const a = angOf([0, 0], u); if (a > 68 && a < 118) { st.stamp(L, OPEN, [1, 5], w); return; }
  const Sk = far ? dim(SKIN, 1) : SKIN, J = joint(st.P(w), a, 15);
  sculpt(L, J.pts([[-1.5, -2], [2.5, -2.8], [5, -2.4], [5, 2.4], [2.5, 2.8], [-1.5, 2]]), Sk, { bevel: 1.5, base: 0.6, contrast: 0.6 });
  for (const [da, t0, lg] of [[-22, -2.2, 7], [-6, -0.6, 8], [10, 1, 7.5], [48, 2.4, 5]]) {
    const q = J.at(4.5, t0), d = dir(J.a + da), n = ceil(lg), sx = abs(d[0]) > abs(d[1]);
    for (let i = 0; i <= n; i++) { const x = R(q[0] + d[0] * i), y = R(q[1] + d[1] * i); if (i < n * 0.6) L.px(sx ? x : x - 1, sx ? y + 1 : y, Sk[2]); L.px(x, y, i === R(n * 0.5) ? Sk[5] : Sk[4]); }
  }
}
// a leg in its two pieces: the hose to the knee; the ragged hem of it, the long bare shin and the boot
function thigh(st, L, h, k, far) { st.limb(L, h, k, 3.8, 2.6, far ? dim(HOSE, 1) : HOSE, { belly: 0.12, bevel: 2.4, base: 0.5, contrast: 0.62 }); }
function shin(st, L, k, a, mode, far) {
  const Rp = far ? dim(HOSE, 1) : HOSE, Bt = (far ? BOOTSF : BOOTS)[mode], Sk = far ? dim(SKIN, 1) : SKIN;
  st.limb(L, mix(k, a, 0.1), at(a, 0, mode === 'kick' ? 0 : 1), 2.5, 1.6, Sk, { belly: 0.3, at: 0.28, bevel: 1.5, base: 0.54, contrast: 0.7 });
  const c = mix(k, a, 0.2), sl = st.limb(L, k, c, 2.7, 2.7, Rp, { belly: 0.1, bevel: 2, base: 0.52, contrast: 0.62 });
  for (const [t, n] of [[-2.2, 4], [0.2, 2], [1.8, 5]]) for (let i = 0; i < n; i++) { const z = sl.J.at(sl.n + i, t).map(R); L.px(z[0], z[1], Rp[1]); L.px(z[0] + 1, z[1], Rp[i ? 1 : 2]); }
  st.stamp(L, Bt.img, Bt.pivot, a);
}
// the claw hammer, from the fist along `a`: hung straight down it is the hand-pixelled one; at any other angle the same
// tool is built in the haft's own frame (the poll before it, the claw behind, curling back toward the hand)
function hammer(st, w, a) {
  const an = R(a / 15) * 15;
  st.part((L) => {
    if (an === 0) { st.stamp(L, HAMMER, [5, 0], w); return; }
    const J = joint(st.P(w), a, 15), S = (P, Rp, o) => sculpt(L, J.pts(P), Rp, o);
    S([[-4, -1.3], [17, -1.3], [17, 1.3], [-4, 1.3]], ASH, { bevel: 1.2, base: 0.6, contrast: 0.8 });
    S([[15, 2], [15.6, 3.4], [14, 4], [14, 7], [19.6, 7], [19.6, 4], [18.6, 3.4], [20, 1], [20.4, -3], [19.6, -6.4], [17.6, -9.4], [14.6, -11.8], [11, -13], [13.6, -10.4], [15.4, -7.4], [16, -4], [14.6, -2], [14.4, 1]], IRON.slice(0, 5), { bevel: 2, base: 0.5, contrast: 0.8 });
  }, { sep: IRON[0], sepAll: true });
  return add(w, dir(an), 17);
}
// a nail in the air or on the ground: its middle at c, `a` from its head to its point
function loose(st, L, c, a, n = 11) {
  const S = slopeOf(a), u = [S.s[0] * S.sx, S.s[1] * S.sy], l = len(u), h = st.P(add(c, u, -n * 0.42 / l)).map(R);
  shank(L, h, S, n, true); headAt(L, h, S);
}
// a nail's point driven out through him: three px at the root, one at the end, its upper edge lit
function point(L, q, S, n) {
  const { s, sx, sy } = S, N = R(n * max(s[0], s[1]) / len(s)), flat = s[0] >= s[1];
  for (let i = 0; i < N; i++) {
    const x = q[0] + sx * R(flat ? i : (i * s[0]) / s[1]), y = q[1] + sy * R(flat ? (i * s[1]) / (s[0] || 1) : i), t = i / N, w = t < 0.42 ? 3 : t < 0.78 ? 2 : 1;
    for (let k = 0; k < w; k++) L.px(flat ? x : x + k, flat ? y + k : y, t > 0.86 ? IRON[5] : [IRON[4], IRON[2], IRON[1]][flat ? k : 2 - k - (3 - w)] ?? IRON[4]);
  }
}
// barbed wire thrown: a loop of it, seen from four sides as it turns; and the same lying, and drawn shut
function ring(st, L, c, rx, ry, o = {}) {
  const q = st.P(c), n = ceil(2 * PI * max(rx, ry) * 1.6); let last = null, run = 0;
  for (let i = 0; i <= n; i++) { const t = i / n * 2 * PI, x = R(q[0] + cos(t) * rx + sin(t * 3) * (o.kink ?? 0.6)), y = R(q[1] + sin(t) * ry), id = x + ',' + y; if (id === last) continue; last = id; const near = sin(t) > 0; L.px(x, y, near ? RUST[3] : RUST[2]); if (++run % 7 === 3) { const ux = cos(t) * 2, uy = sin(t) * 2; L.px(x + R(ux), y + R(uy), RUST[4]); L.px(x - R(ux * 0.6), y - R(uy * 0.6), RUST[4]); L.px(x, y, RUST[4]); } }
}

// what is left in the air behind a blow: a thin bright line, broken twice, solid only where the thing now is
function streak(L, pts, tones, side) { const n = pts.length; smear(L, pts.slice(R(n * 0.5)), 3, tones, { side, hard: true }); const a = pts.slice(R(n * 0.24), R(n * 0.4) + 1), b = pts.slice(0, max(2, R(n * 0.12))); if (a.length > 1) smear(L, a, 2, tones.slice(1).concat(tones[3]), { side, hard: true }); if (b.length > 1) smear(L, b, 1, [tones[1], tones[1], tones[2], tones[2]], { side, hard: true }); }
const fine = (pts, m = 4) => pts.flatMap((p, i) => (i + 1 < pts.length ? Array.from({ length: m }, (_, k) => mix(p, pts[i + 1], k / m)) : [p]));

// ---------------------------------------------------------------- a key
// the head and what is on it
function head(st, sk) {
  const F = FACE[sk.tk], img = faceOf(sk.tk, sk.tk === 'level' ? sk.jaw : min(1, sk.jaw)), hp = (q) => at(sk.nk, q[0] - F.pivot[0], q[1] - F.pivot[1]);
  st.part((L) => { st.stamp(L, img, F.pivot, sk.nk); }, { sep: SACK[0] });
  if (sk.hat) hat(st, sk.nk, sk.tk, sk.hat, sk.hn);
  return { eye: hp(F.eye), maw: hp(F.maw) };
}
function hat(st, nk, tk, off, out) {
  const H = HAT[tk], q = at(nk, off[0], off[1]);
  st.part((L) => { st.stamp(L, H.img, H.pivot, q); }, { sep: FELT[0] });
  const c = at(q, H.nail[0] - H.pivot[0], H.nail[1] - H.pivot[1]);
  st.part((L) => { if (out == null) { const z = st.P(c).map(R); rustRun(L, [z[0], z[1] + 1], 6, true); L.rect(z[0], z[1], 2, 2, PAL.INK); } else nail(st, L, c, H.slope, out, { rust: 5 }); });   // or the hole it left
}
// the coat, the collar, the skirt: all from the frame of his trunk, so they go over with him
function trunk(st, sk, seat) {
  const rel = sk.A - REST.A, o = (x, y) => spin([x, y], rel), Jc = joint(st.P(sk.wst), 180 - sk.A, 3), w = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], anch = {};
  st.part((L) => {
    const M = sculpt(L, Jc.pts([[-3, -3], [-3, 4.4], [4, 5], [9, 6], [13, 5], [15, 2], [14, -4], [4, -4]]), SKIN, { bevel: 2, base: 0.44, contrast: 0.5 });
    for (let i = 0; i < 4; i++) for (let t = -1; t < 7; t += 0.5) { const q = Jc.at(12 - i * 3 - t * 0.35, t).map(R); if (M.a(...q)) { L.px(q[0], q[1], SKIN[4]); if (M.a(q[0], q[1] + 1)) L.px(q[0], q[1] + 1, SKIN[1]); } }
  });
  st.part((L) => {
    const k = skirt(st, L, add(sk.wst, o(-2, 3)), sk.tail, [4.5, 5], [7, 3], 28, COAT, { F: 1.9, seed: 1, cut: [-13, -6, -10, -1, -6, 4, -5] });
    patch(L, k.J, k.M, 11, -2, 5, 6, D.sack, SACK[5]);
    anch.ragA = w(k.J.at(25, 5)); anch.ragB = w(k.J.at(20, 0));
  }, { sep: COAT[0] });
  st.part((L) => {
    sculpt(L, Jc.pts([[-3, -5.6], [3, -5], [9, -6.4], [13, -6.4], [16.4, -3.6], [16.6, 1], [13, 3.4], [8, 2.4], [3, 2.6], [-3, 4]]), COAT, { bevel: 2.6, base: 0.42, contrast: 0.44, fn: (x, y, v) => {
      const [s, t] = Jc.st(x, y), q = (t + 8 - s * 0.42) / 3.8, i = floor(q), fr = q - i, run = hash(i, floor((s + t) / 7), 8);
      return v + (fr < 0.24 ? -0.18 : fr < 0.5 ? 0 : run < 0.6 ? 0.13 : 0);
    } });
    sculpt(L, Jc.pts([[-3, 2.6], [3, 1.4], [8, 1.2], [13, 2], [15.6, 3.6], [11, 5.6], [8, 4.4], [3, 4.2], [-3, 5.4]]), LINE, { bevel: 1.4, base: 0.6, contrast: 0.6 });   // the turned edge of the coat: its oxblood lining
  }, { sep: COAT[0] });
  if (seat.breast) st.part((L) => { home(st, L, w(Jc.at(-0.5, 2)), 7, sk.A - REST.A); });
  // the coat's collar, standing up behind his neck, oxblood within; the rope at his throat, cut short
  st.part((L) => {
    const n = sk.nk, h = sk.sh, H = (x, y) => add(h, o(x, y)), N = (x, y) => add(n, o(x, y));
    const dl = clamp((rel - 14) / 34); st.form(L, [H(1, 4), H(-3, -3), N(...mix([-9, -8], [-6, -1], dl)), N(...mix([-4, -6], [-3, -2], dl)), N(2, 0), N(4, 6), H(7, 7)], LINE, { bevel: 1.4, base: 0.42 });
    st.limb(L, H(2, 0), N(1, 1), 3, 2.8, dim(SACK, 2), { belly: 0 });
    const J = joint(st.P(N(-1, 2)), 60 - rel, 15); for (let t = -4.4; t <= 4.4; t += 0.5) for (const [s, c] of [[0, 5], [1, 3], [2, 4], [3, 2]]) { const q = J.at(s, t).map(R); L.px(q[0], q[1], HEMP[clamp(c - (floor(t + 9) % 3 === 0 ? 1 : 0), 0, 5)]); }
    const dn = clamp((rel - 14) / 34), up2 = (a, b) => mix(a, b, dn);
    st.form(L, [H(-5, 2), H(-6, -4), N(...up2([-11, -9], [-8, -1])), N(...up2([-7, -3], [-6, 0])), H(1, 1), H(6, 7), H(1, 8)], COAT, { bevel: 1.8, base: 0.56, contrast: 0.6 });
  }, { sep: COAT[0] });
  return anch;
}
const at2 = (pales, i, t) => mix(pales[i][0], pales[i][1], t);
function fence(st, pales, o = {}) {
  pales.forEach(([a, b], i) => { if (o.only && !o.only(i)) return; const [, , wd, top] = PALES[i]; st.part((L) => { if (i === 3 || i === 1) clod(st, L, a, i); pale(st, L, a, b, wd, top, i * 7 + 3); }, { sep: WOOD[0] }); });
  if (o.bare) return;
  st.part((L) => { wire(st, L, [[0, 0.86], [1, 0.62], [2, 0.62], [3, 0.66]].map(([i, t]) => at2(pales, i, t)), 1.6); wire(st, L, [[1, 0.82], [2, 0.88], [3, 0.86]].map(([i, t]) => at2(pales, i, t)), 1.4, 1); });
}
// the whole of him. S: which of his nine nails and which of his pieces he still has
const WHOLE = { wrist: 1, elbow: 1, knee: 1, shinN: 1, hip: 1, foot: 1, shoulder: 1, breast: 1, fa: 1, na: 1, fs: 1 };
function figure(st, sk, S = WHOLE, behind = null) {
  const anch = {};
  fence(st, sk.pales);
  if (sk.wire !== 'slack') { const q = at2(sk.pales, 0, 0.86); st.part((L) => { wire(st, L, [q, at(q, -4, 2), at(q, -6, 6)], 0, 5); }); anch.wire = at(q, -6, 6); } else anch.wire = at2(sk.pales, 0, 0.86);
  // the far arm, a nail clean through its wrist
  st.part((L) => { sleeve(st, L, sk.aF.s, sk.aF.e, true); if (S.fa) forearm(st, L, sk.aF.e, sk.aF.w, true); }, { sep: COAT[0] });
  if (S.fa) {
    const fa = mix(sk.aF.e, sk.aF.w, 0.7), a = angOf(sk.aF.e, sk.aF.w) - angOf(REST.aF.e, REST.aF.w);
    st.part((L) => { const shut = sk.held != null || sk.grab; if (!shut) hand(st, L, sk.aF.w, sk.aF.u, true, 0); if (S.wrist) { const S2 = slopeOf(eighth(a)), z = st.P(fa).map(R); shank(L, z, S2, 7, true); nail(st, L, at(fa, 0, -1), eighth(a), 6, { rust: 3 }); } });
    if (sk.held != null) st.part((L) => { loose(st, L, add(sk.aF.w, dir(sk.held), 3), sk.held, 18); }, { sep: IRON[0], sepAll: true });
    if (sk.held != null || sk.grab) st.part((L) => { hand(st, L, sk.aF.w, sk.aF.u, true, 1); }, { sep: SKIN[0] });
  }
  // the far leg, the near
  st.part((L) => { thigh(st, L, sk.lF.h, sk.lF.k, true); if (S.fs) shin(st, L, sk.lF.k, sk.lF.a, sk.lF.mode, true); }, { sep: HOSE[0] });
  st.part((L) => { if (S.knee) home(st, L, sk.lF.k, 6, angOf(REST.lF.k, REST.lF.a) - angOf(sk.lF.k, sk.lF.a)); if (S.foot && S.fs) { const kick = sk.lF.mode === 'kick'; nail(st, L, at(sk.lF.a, 4, kick ? -4 : 2), 0, 1, { rust: 3 }); } });
  st.part((L) => { thigh(st, L, sk.lN.h, sk.lN.k, false); shin(st, L, sk.lN.k, sk.lN.a, sk.lN.mode, false); }, { sep: HOSE[0] });
  if (S.shinN) { const a = 90 + angOf(sk.lN.k, sk.lN.a) - angOf(REST.lN.k, REST.lN.a); st.part((L) => { nail(st, L, mix(sk.lN.k, sk.lN.a, 0.62), abs(a - 90) < 38 ? 90 : eighth(a), 6, { rust: 6 }); }); }
  Object.assign(anch, trunk(st, sk, S));
  if (S.hip) { const d = (sk.A - REST.A) * 0.6; st.part((L) => { nail(st, L, add(sk.hip, spin([-6, 2], d)), eighth(90 - d), 8, { rust: 7 }); }); }   // the hip's, standing out behind
  if (behind) behind();
  Object.assign(anch, head(st, sk));
  // the near arm and the hammer
  let tip = sk.aN.e; if (S.na) tip = hammer(st, sk.aN.w, sk.ham);
  st.part((L) => { sleeve(st, L, sk.aN.s, sk.aN.e, false); if (S.na) forearm(st, L, sk.aN.e, sk.aN.w, false); }, { sep: COAT[0], sepAll: true });
  if (S.na) st.part((L) => { hand(st, L, sk.aN.w, sk.aN.u, false, 1); }, { sep: SKIN[0] });
  st.part((L) => { if (S.shoulder) home(st, L, at(sk.aN.s, 0, -1), 7, angOf(REST.aN.s, REST.aN.e) - angOf(sk.aN.s, sk.aN.e)); if (S.elbow) home(st, L, mix(sk.aN.e, sk.aN.w, 0.08), 6, angOf(REST.aN.e, REST.aN.w) - angOf(sk.aN.e, sk.aN.w)); });
  return { anch, tip };
}
const keepB = (sk) => { const cx = (sk.hip[0] + sk.nk[0]) / 2, top = min(sk.nk[1] - 16, sk.sh[1] - 8); return [cx - 11, top, 26, -top]; };

// ---------------------------------------------------------------- the end of him
// every piece a rod with two ends and a length, let go of when its nail goes, falling as it will (a tick at a time), so that
// nothing stretches and nothing jumps: the far hand, the hammer arm, the far shin; then all the rest, the palings outward,
// and last the hat, down on its nail
const T0 = DEATH_D.reduce((a, d) => [...a, a[a.length - 1] + d], [0]);
const falls = new Map();
function fall(second) {
  if (falls.has(second)) return falls.get(second);
  const P = {}, G = 0.3, start = (j) => solve(poseOf({ name: 'death', j, second }));
  const rod = (id, a, b, va, vb, ra = 2, rb = ra, o = {}) => { P[id] = { a: [...a], b: [...b], pa: sub(a, va), pb: sub(b, vb), n: len(sub(b, a)), ra, rb, ...o }; };
  const nl = (id, c, a, v, w) => { const u = dir(a); rod('n:' + id, add(c, u, -5), add(c, u, 6), add(v, u, -w), add(v, u, w), 2.4, 1); };
  const snaps = [], live = {};
  for (let t = 0; t <= T0[T0.length - 1]; t++) {
    if (t === T0[1]) { const s = start(1); rod('fa', s.aF.e, s.aF.w, [0.3, -0.4], [1.1, -0.2], 2.4, 2.4); nl('wrist', mix(s.aF.e, s.aF.w, 0.7), 0, [1.3, -3.4], 0.5); }
    if (t === T0[2]) { const s = start(2); rod('na', s.aN.e, s.aN.w, [0.4, -0.6], [0.9, 0], 2.4, 3); rod('ham', s.aN.w, add(s.aN.w, dir(s.ham), 17), [0.8, -0.2], [1.3, 0.2], 1.4, 7); nl('elbow', s.aN.e, 60, [1.9, -3], -0.6); }
    if (t === T0[3]) { const s = start(3); rod('fs', s.lF.k, s.lF.a, [1, -0.6], [-0.2, 0], 2.8, 7); nl('knee', s.lF.k, 90, [2.4, -2.6], 0.5); }
    if (t === T0[4]) {
      const s = start(3); live.s = s;
      rod('tr', s.hip, s.sh, [-0.1, 0.4], [0.5, 0], 6, 6.5); rod('tN', s.lN.h, s.lN.k, [-0.1, 0.4], [0.5, 0], 5, 3); rod('tF', s.lF.h, s.lF.k, [-0.1, 0.4], [0.9, 0], 4, 3); rod('uN', s.aN.s, s.aN.e, [0.5, 0], [0.9, 0.4], 5, 3); rod('uF', s.aF.s, s.aF.e, [0.5, 0], [1.3, 0.2], 4, 3);
      rod('sN', s.lN.k, s.lN.a, [-0.9, -0.3], [-0.2, 0], 2.8, 7); rod('nk', s.sh, s.nk, [0.5, 0], [0.9, -0.4], 6, 8);
      s.pales.forEach(([a, b], i) => rod('p' + i, a, b, [[-0.5, -0.3, 0.1, 0.5][i], -0.3], [[-1.5, -1.5, -1.1, 1.3][i], -0.5], 2.2));
      nl('shin', mix(s.lN.k, s.lN.a, 0.62), 90, [-2.2, -2.8], 0.4); nl('hip', at(s.hip, -10, 2), 90, [-2.6, -2.2], -0.4); nl('foot', at(s.lF.a, 4, 2), 0, [0.9, -2.8], 0.5); nl('shoulder', s.sh, 300, [0.7, -3.6], 0.5); nl('breast', at(s.wst, 4, -4), 90, [2.9, -2.4], 0.3);
    }
    for (const [id, r] of Object.entries(P)) {
      for (const [q, pq, rr] of [[r.a, r.pa, r.ra], [r.b, r.pb, r.rb]]) { const vx = (q[0] - pq[0]) * 0.992, vy = (q[1] - pq[1]) * 0.992; pq[0] = q[0]; pq[1] = q[1]; q[0] += vx; q[1] += vy + G; if (q[1] > -rr) { q[1] = -rr; pq[0] = q[0] - vx * 0.45; pq[1] = q[1] + (id[0] === 'n' && vy > 2.2 ? vy * 0.32 : 0); } }
    }
    for (let it = 0; it < 6; it++) {
      if (P.tr) { const pin = (x, k) => { const m = mix(x, k, 0.5); for (const n of [0, 1]) { x[n] = m[n]; k[n] = m[n]; } }; pin(P.tr.a, P.tN.a); pin(P.tr.a, P.tF.a); pin(P.tr.b, P.uN.a); pin(P.tr.b, P.uF.a); pin(P.tr.b, P.nk.a); }
      for (const r of Object.values(P)) { const d = sub(r.b, r.a), l = len(d) || 1, k = (l - r.n) / l / 2; r.a[0] += d[0] * k; r.a[1] += d[1] * k; r.b[0] -= d[0] * k; r.b[1] -= d[1] * k; r.a[1] = min(r.a[1], -r.ra); r.b[1] = min(r.b[1], -r.rb); }
    }
    snaps.push(Object.fromEntries(Object.entries(P).map(([id, r]) => [id, [[...r.a], [...r.b]]])));
  }
  falls.set(second, snaps); return snaps;
}
const flatArm = (a, b) => reachOf(a, b, add(b, sub(b, a), 1));
function dying(st, f) {
  const j = f.j, t = min(T0[T0.length - 1], T0[j] + (DEATH_D[j] >> 1)), Q = fall(!!f.second)[t], has = (id) => Q[id];
  const bits = () => {
    st.part((L) => { for (const [id, [a, b]] of Object.entries(Q)) if (id[0] === 'n' && id !== 'nk' && id !== 'na') loose(st, L, mix(a, b, 0.5), angOf(a, b)); });
  };
  const farHand = () => { const [a, b] = Q.fa, u = sub(b, a), l = len(u); st.part((L) => { forearm(st, L, a, b, true); hand(st, L, b, [u[0] / l, u[1] / l], true, 0); }, { sep: COAT[0] }); };
  const farShin = () => { st.part((L) => { shin(st, L, Q.fs[0], Q.fs[1], boot(Q.fs), true); }, { sep: HOSE[0] }); };
  const hamArm = () => { hammer(st, Q.ham[0], angOf(Q.ham[0], Q.ham[1])); st.part((L) => { forearm(st, L, Q.na[0], Q.na[1], false); hand(st, L, Q.na[1], [0, 1], false, 1); }, { sep: COAT[0] }); };
  if (j < 4) {
    const p = poseOf(f), sk = solve(p), fig = figure(st, sk, { ...WHOLE, wrist: j < 1, fa: j < 1, elbow: j < 2, na: j < 2, knee: j < 3, fs: j < 3, foot: 1 });
    if (has('fs')) farShin(); if (has('fa')) farHand(); if (has('na')) hamArm(); bits();
    return { anch: fig.anch, sk, body: keepB(sk) };
  }
  // ---- let go of altogether
  const [hip, sh] = Q.tr, A = 180 - angOf(hip, sh), nk = Q.nk[1], s0 = T0[4];
  const Ad = A > 180 ? A - 360 : A, sk = { hip, sh, wst: add(hip, sub(sh, hip), 0.38), A: Ad, nk, tk: j < 6 ? 'up' : j < 8 ? 'level' : 'down', jaw: j < 7 ? 3 : 1, hat: null, tail: -8 - clamp(Ad, 0, 100) * 0.8 };
  const pal = [0, 1, 2, 3].map((i) => Q['p' + i]), anch = {};
  fence(st, pal, { bare: j > 5, only: (i) => i < 3 });
  farShin();
  st.part((L) => { sleeve(st, L, Q.uF[0], Q.uF[1], true); }, { sep: COAT[0] }); farHand();
  st.part((L) => { thigh(st, L, Q.tF[0], Q.tF[1], true); }, { sep: HOSE[0] });
  st.part((L) => { shin(st, L, Q.sN[0], Q.sN[1], boot(Q.sN), false); }, { sep: HOSE[0] }); st.part((L) => { thigh(st, L, Q.tN[0], Q.tN[1], false); }, { sep: HOSE[0] });
  Object.assign(anch, trunk(st, sk, {}));
  head(st, sk);
  st.part((L) => { sleeve(st, L, Q.uN[0], Q.uN[1], false); }, { sep: COAT[0] });
  hamArm();
  fence(st, pal, { bare: 1, only: (i) => i === 3 });
  bits();
  // the hat: a leaf, from side to side, and down on its nail
  { const s = live0(!!f.second), u = clamp((t - s0) / (T0[12] - s0)), x = lerp(s.nk[0], 24, u) + sin(u * 9) * 7 * (1 - u), y = lerp(s.nk[1] - 5, 4, u * 0.55 + u * u * 0.45) - sin(min(1, u * 5) * PI) * 5, tk = u >= 1 ? 'level' : ['level', 'up', 'level', 'down', 'level', 'up', 'level', 'down', 'level'][min(8, floor(u * 9))]; if (u >= 1 && !f.second) st.part((L) => { const c = [x + 5, -6]; shank(L, st.P(c).map(R), slopeOf(0), 6, true); }); hat(st, [x, f.second && u >= 1 ? y + 4 : y], tk, [0, 0], f.second ? null : 6); }
  anch.wire = at2(pal, 0, 0.86); anch.ragA ??= hip; anch.ragB ??= hip;
  return { anch, sk, body: [min(hip[0], sh[0]) - 8, min(hip[1], sh[1], nk[1]) - 8, 30, -min(hip[1], sh[1], nk[1]) + 8] };
}
const live0 = (second) => solve(poseOf({ name: 'death', j: 3, second }));
const boot = ([k, a]) => { const an = angOf(k, a); return abs(an) < 40 ? 'flat' : an > 0 ? 'kick' : 'back'; };
// the path a point swept about c from q0 to q1, the way round given by `over`
function sweep(c, q0, q1, n = 12) { let a0 = angOf(c, q0), a1 = angOf(c, q1); const r0 = len(sub(q0, c)), r1 = len(sub(q1, c)); if (a1 - a0 > 180) a1 -= 360; if (a1 - a0 < -180) a1 += 360; return Array.from({ length: n + 1 }, (_, i) => add(c, dir(lerp(a0, a1, i / n)), lerp(r0, r1, i / n))); }
const mirror = (img, ox) => { const o = new Img(img.w, img.h); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = img.d[y * img.w + x]; if (c) { const u = 2 * ox - x; if (u >= 0 && u < img.w) o.d[y * img.w + u] = c; } } return o; };

// where the nails come out of him: [from, angle, how far, behind his head?]
const burst = (sk) => [[at(sk.wst, 4, 1), 90, 1.05], [at(sk.wst, 2, 5), 63, 0.95], [at(sk.lF.k, 1, -1), 90, 0.95], [at(sk.hip, -4, -3), 270, 1], [at(mix(sk.lN.k, sk.lN.a, 0.5), -1, -1), 270, 0.9], [at(sk.sh, -3, 0), 207, 1.5, 1], [at(sk.sh, -6, 0), 243, 0.9, 1]];

export function draw(k, f, prev) {
  const st = stage(k, f), name = f.name, j = f.j;
  if (name === 'death') { const d = dying(st, f); st.aim([10, -40]); return st.done({ body: d.body, anch: d.anch, keep }); }
  const p = poseOf(f), sk = solve(p), SP = p.spk ? burst(sk) : [], thrust = (list) => st.part((L) => { for (const [q, a, m] of list) point(L, st.P(q).map(R), slopeOf(a), p.spk * m + 6); }, { sep: IRON[0] });
  const fig = figure(st, sk, WHOLE, p.spk ? () => thrust(SP.filter((q) => q[3])) : null), anch = fig.anch, was = j ? solve(poseOf({ ...f, j: j - 1 })) : sk, back = (q) => at(q, -(f.adv || 0), 0);
  st.aim(name === 'march' || name === 'idle' ? fig.tip : anch.eye);
  if (name === 'nail') {
    if (j < 5) st.aim(sk.held != null ? add(sk.aF.w, dir(sk.held), 9) : hatNail(sk.nk, sk.tk, sk.hat, 8));
    if (j === 6) { const W = sweep(sk.aF.s, was.aF.w, add(sk.aF.w, sk.aF.u, 3)).slice(4); st.part((L) => { streak(L, W.map(st.P), STEELY, -1); }); }
    if (j >= 5) st.aim(add(sk.aF.w, sk.aF.u, j === 5 ? 6 : 0));
    if (j >= 6 && j <= 8) { st.hit(mix(sk.aF.e, sk.aF.w, 0.25), add(sk.aF.w, sk.aF.u, 8), 5); cutTo(st, f, { top: -62, low: -36, near: 34, far: 67 }); }   // (the arm and the claw, level with his breast; the arc behind them hurts nobody)
  } else if (name === 'wire') {
    const h = add(sk.aN.w, dir(R(sk.ham / 15) * 15), 18), w = sk.aF.w, hk = at2(sk.pales, 3, 0.86);
    if (p.wire === 'hook') st.part((L) => { wire(st, L, [hk, h], j === 1 ? 3 : 0.5, 1, 1); });
    if (p.wire === 'taut') { st.part((L) => { wire(st, L, [h, add(w, sk.aF.u, 3)], 0, 1, 1); wire(st, L, [add(w, sk.aF.u, 3), at(w, 6, 10)], 0, 2); ring(st, L, at(w, 7, 17), 5.5, 7.5); }); }
    if (p.wire === 'fling') st.part((L) => { wire(st, L, [h, w, at(w, 8, -8)], 1, 1); ring(st, L, at(w, 14, -12), 8, 4.5); });
    if (p.wire === 'gone') { const W = sweep(sk.aF.s, at(was.aF.w, 6, -4), at(sk.aF.w, 6, 1)).slice(4); st.hit(W[1], W[W.length - 1], 5); st.part((L) => { streak(L, W.map(st.P), WIRY, -1); wire(st, L, [w, at(w, 9, 3)], 1, 2, 1); }); }
    if (p.wire === 'slack') st.part((L) => { wire(st, L, [w, at(w, 9, 1), at(w, 13, 7)], 0, 2); });
    st.aim(j < 5 ? at(w, 7, 8) : at(w, 8, 2)); if (j >= 6 && j <= 8) st.hit(mix(sk.aF.e, w, 0.4), j === 8 ? add(w, sk.aF.u, 5) : at(w, 5, j === 6 ? 2 : 4), 5);
  } else if (name === 'kick') {
    const sole = (s) => add(s.lN.a, dir(angOf(s.lN.k, s.lN.a)), 5), b = sole(sk), hb = back(sole(was));
    if (j === 6 || j === 7) { const W = sweep(sk.hip, hb, at(b, 0, 2)).slice(j === 6 ? 3 : 0); st.under((L) => { streak(L, W.map(st.P), BOOTY, 1); }); }
    if (j >= 6 && j <= 8) { st.hit(mix(sk.lN.k, sk.lN.a, 0.3), b, 6); cutTo(st, f, { top: -69, low: -36, near: 36, far: 77 }); }   // (the leg is up before it can hurt: a man who crouches is under it)
    if (j < 6) st.aim(sk.lN.a); else st.aim(b);
  } else if (name === 'drive') {
    const n = p.spk;
    if (j === 6) { const W = sweep(sk.aN.s, add(was.aN.w, dir(150), 19), add(sk.aN.w, dir(90), 19), 14); st.part((L) => { streak(L, W.map(st.P), STEELY, -1); }); st.hit(W[8], W[13], 4); }
    if (n) {
      thrust(SP.filter((q) => !q[3]));
      if (j >= 6 && j <= 8) for (const [q, a, m, b] of SP) { if (b) continue; const sl = slopeOf(a), u = [sl.s[0] * sl.sx, sl.s[1] * sl.sy], l = len(u); st.hit(add(q, u, 6 / l), add(q, u, (n * m + 3) / l), 3); }
      // rust shaken off the points: a fleck here, a flake there, falling as the keys go by
      if (j < 9) st.part((L) => { SP.forEach(([q, a, m], i) => { const u = dir(a); for (let k = 0; k <= i % 3; k++) { const h = hash(i, k, 7), g = hash(k, i, 3), c = st.P(add(q, u, n * m + 6 + h * 9)).map(R); L.rect(c[0] + R(u[1] * (g * 12 - 6)), c[1] - R(u[0] * (g * 12 - 6)) + (j - 6) * 3 * k, 1 + ((i + k) % 3), 1, RUST[2 + ((i + k) % 3)]); } }); });
    }
    st.aim(j < 6 ? hatNail(sk.nk, sk.tk, sk.hat, 8) : at(sk.wst, 20, -6));
  } else if (name === 'fence' && j === 6) {
    const o = at2(sk.pales, 1, 0.8); st.part((L) => { streak(L, fine([[-4, -50], [8, -46], [22, -49], [38, -62]]).map(st.P), WOODY, -1); });
    st.hit([4, -48], [33, -56], 6); st.aim(at(o, 0, 0));
  }
  const d = st.done({ body: keepB(sk), anch, keep });
  if (p.turn === 1) { d.F.img = mirror(d.F.img, d.F.ox); for (const q of Object.keys(anch)) anch[q] = [-anch[q][0], anch[q][1]]; d.body = [-d.body[0] - d.body[2], d.body[1], d.body[2], d.body[3]]; d.tip = [-d.tip[0], d.tip[1]]; }
  return d;
}

// ---------------------------------------------------------------- what he throws
export function props(atlas, k) {
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint, oy = 0) => { const st = stage(k, { live: 0 }); paint(st); const d = st.done({ keep }), I = d.F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = PAL.INK; atlas.add(name, I, { ox: d.F.ox, oy: d.F.oy + oy }); };
  // the nail from his skull, at the nine slopes it may fly on (up, level, down)
  for (const [n, a] of [['nlu4', 180], ['nlu3', 153], ['nlu2', 135], ['nlu1', 117], ['nl0', 90], ['nld1', 63], ['nld2', 45], ['nld3', 27], ['nld4', 0]]) frame(n, (st) => st.part((L) => loose(st, L, [0, -40], a, 15)), -40);
  for (let i = 0; i < 3; i++) frame('shot' + i, (st) => st.part((L) => loose(st, L, [0, -40], 90, 15)), -40);
  [[8, 5], [8.5, 3], [8, 1.4], [8.5, 3]].forEach(([rx, ry], i) => frame('loop' + i, (st) => st.part((L) => { ring(st, L, [0, -40], rx, ry); ring(st, L, [0, -39], rx - 3, max(1, ry - 1.4), { kink: 0.2 }); }), -40));
  for (const i of [0, 1]) frame('snare' + i, (st) => st.part((L) => { ring(st, L, [0, -5], 16, 4, { kink: 1 + i * 0.4 }); ring(st, L, [1, -5], 11, 2.6, { kink: -1 }); ring(st, L, [-1, -8 + i], 13, 3, { kink: 1.4 }); }), 0);
  frame('snare2', (st) => st.part((L) => { ring(st, L, [0, -6], 17, 3.6); ring(st, L, [1, -12], 15, 3, { kink: -1 }); ring(st, L, [-1, -18], 16, 2.8); ring(st, L, [0, -24], 14, 2.6, { kink: -1 }); }), 0);
}
