// The Funeral Acrobat (Black Procession 35, the clock tower): the star of a circus that performs at gravesides. A lean
// tumbler in a satin mourning leotard with a skeleton picked out on it in tarnished silver, a hearse horse's ostrich
// panache on his skullcap, his face in white greasepaint with one painted tear. He stands on ONE hand on a giant's skull
// that rolls under him, folded back on himself like a scorpion, and keeps three skull-lanterns in a true cascade between
// the sole of his foot and his free palm. Second form (while the skull is away from him): bent over backward on both
// hands and one foot, belly up, his face upside down, one leg to the sky: a candelabrum. Faces right, soles (and the
// skull) on y = 0. Painted on the redo stage (_stage.mjs) with the forge; heads, hands, slippers, plumes and lanterns are
// hand-pixelled grids. In the game the skull is drawn live, so that it has rolled exactly as far as it has travelled
// (props great0..23, the points `sk`), the ropes of his trapeze go on up out of sight, the lanterns burn (`fl`) and his
// crape is cloth: src/foes/procession_arts/p35.js.
import { stage, joint, sculpt, smear, angOf, ikp, add, sub, dir, at, mix, dim, grid, clamp, lerp, R, sin, cos, abs, min, max, floor, ceil, PI, PAL } from './_stage.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_DEAD: D, FOES_GARRISON: GR, BOSSES_1: B1, BOSSES_2: B2, ENV, ARMS, PHOBOS } = PAL;
const SAT = GR.black, SATF = dim(SAT, 2);                                                            // the leotard: black satin with a blue sheen
const SIL = ARMS.silver, SILF = [SIL[0], SIL[0], SIL[1], SIL[2], SIL[3]];                            // the skeleton on it
const SKIN = [D.skin[1], D.skin[2], D.skin[3], D.skin[4], D.skin[5], D.parch[5]], SKINF = dim(SKIN, 2);
const CHK = B1.porcelain, OSS = B2.ossein, RED = ENV.carpet, FL = ENV.flame, PLU = D.boneAsh, HEMP = D.hemp;
const LEGSMEAR = [SAT[2], SAT[3], SAT[4], SIL[3]], FIRESMEAR = [FL[0], FL[1], FL[2], FL[4]];
const KEEP = new Set([...FL, RED[4], SAT[5], SAT[6], HEMP[0]]);

// ---------------------------------------------------------------- hand-pixelled parts
const LEG = {
  k: SAT[0], b: SAT[2], B: SAT[4], s: SIL[1], S: SIL[3], Z: SIL[4], z: SIL[4],
  h: CHK[1], g: CHK[2], w: CHK[3], W: CHK[4], t: SAT[1], r: RED[2], q: RED[3],
  1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], 6: SKIN[5],
  m: RED[1], n: RED[2], o: RED[3], O: RED[4], p: RED[5],
  u: OSS[2], v: OSS[3], x: OSS[4], y: OSS[5], Y: OSS[6], T: OSS[7], j: OSS[0], J: OSS[1],
  a: FL[1], c: FL[2], d: FL[3], f: FL[4], e: HEMP[0],
};
const FARP = { ...LEG, 1: SKIN[0], 2: SKIN[0], 3: SKIN[1], 4: SKIN[2], 5: SKIN[3], 6: SKIN[4], m: RED[0], n: RED[1], o: RED[2], O: RED[3], p: RED[4] };
const OUTP = { ...LEG, a: OSS[0], c: OSS[0], d: OSS[1], f: OSS[1] };                                 // a lantern with its light out
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, img: grid(rows(v.px), pal) }]));

// the head, a fifth of him: a black skullcap with a horse's silver frontlet, a chalk face, kohl, one painted tear. level;
// under: hanging crown down, the throat running into the jaw, the chin small and uppermost, the nostrils and the bow of the
// lips read from below; up: thrown back, the jaw dropped; down: the chin tucked; cheek: fallen, his face to us, one cheek on
// the floor, the eyes shut; ...O: the mouth open. pivot: the nape; crown: the socket of the plumes; pl: how they stand on
// it; eye: for the game
const HEAD_PX = {
  level: { pivot: [2, 8], crown: [5, 0], pl: 'up', eye: [7, 7], px: `
    ...kbbbk.....
    .kbbBBBbbk...
    kbbBBbbbbbbk.
    kbbBbbbbszSs.
    kkbbszSsskkk.
    .kbsskkgwWWw.
    .khhgwkkWWkw.
    ..hgwkkfkWfk.
    ..hggwktWWWWW
    ..khgwwtwWWw.
    ...khgwwqqqr.
    ...khhgwwWw..
    ....khhgww...` },
  levelO: { pivot: [2, 8], crown: [5, 0], pl: 'up', eye: [7, 7], px: `
    ...kbbbk.....
    .kbbBBBbbk...
    kbbBBbbbbbbk.
    kbbBbbbbszSs.
    kkbbszSsskkk.
    .kbsskkwWWWw.
    .khhgwkkWWkk.
    ..hgwkkfkWfk.
    ..hggwktWWWWW
    ..khgwwtwWWw.
    ...khgwqqqr..
    ...khhgqjjr..
    ....khhgqjr..
    .....khhgww..` },
  under: { pivot: [2, 3], crown: [6, 14], pl: 'down', eye: [7, 9], px: `
    3455..........
    .34556.wWWw...
    ..3455hwWWWw..
    ...23hgWqqqqW.
    ...khgwrrWrrr.
    ..khggwWeWeWW.
    ..khgwwtWWWWW.
    ..hggwktWWWWWW
    .khgwkkfkWfk..
    .kkggwkkWWkw..
    kbsskkgwWWWw..
    kbbszsskkkkk..
    kbbBbbszSSss..
    .kbbBBBbbbbk..
    ...kkbbbbk....` },
  underO: { pivot: [2, 3], crown: [6, 15], pl: 'down', eye: [7, 10], px: `
    3455..........
    .34556..wWWw..
    ..3455hgwWWw..
    ...23hgWqqqqW.
    ...khgwqjjjjq.
    ...khgwqjjjjq.
    ..khggwrrWrrr.
    ..khgwwtWeWeW.
    ..hggwktWWWWWW
    .khgwkkfkWfk..
    .kkggwkkWWkw..
    kbsskkgwWWWw..
    kbbszsskkkkk..
    kbbBbbszSSss..
    .kbbBBBbbbbk..
    ...kkbbbbk....` },
  up: { pivot: [7, 9], crown: [0, 4], pl: 'back', eye: [6, 2], px: `
    .....wW..WW...
    ..kSwWWk.WWW..
    .kbSWkkfkWWWw.
    kbbsZwkkkWWqq.
    kbBbszwkWWqjjr
    kbBbbskttWWqjr
    kbbbbbsgwttWqr
    .kbbbbkhgwwWWW
    .kkbbbbkhhggwW
    ...kkkkk.hhgg.` },
  down: { pivot: [3, 2], crown: [12, 3], pl: 'front', eye: [6, 7], px: `
    ....kkkkkk...
    ..kkbBBBbbk..
    .hkbbbBBbbbk.
    hhgkbbbbbbbbk
    hggwkssSsbbbk
    .ggwwkkkSZsbk
    .gwwtkkkwkSsk
    .gwttkfkWwkkk
    ..gqwwwWWkkw.
    ..grqwWWkfk..
    ...gqwWWWk...
    .....wWw.....` },
  cheek: { pivot: [14, 7], crown: [0, 5], pl: 'lie', eye: [8, 5], px: `
    ...kkbbk.......
    .kbbBBSkwWw....
    kbBBBbSkwWWWw..
    kbBBbbzkkkWWWw.
    kbBbbbSkhkWWWw.
    kbbbbbSwWWwkqqw
    kbbbbbswWWWwwrw
    kbbbbbskkkwkqqg
    kkbbbbskhktwwg.
    .kkbbbskkgttgg.
    ..kkkkkkhhgg...` },
};
const HEAD = mk(HEAD_PX, LEG);
// hands. plant: flat on the skull (pivot: the wrist); cup: palm up, the arm coming from the right; floor: flat on the
// ground, fingers forward; reach: stretched out forward; hang: fallen from the wrist; fist: closed on an ankle or a bar
const HAND_PX = {
  plant: { pivot: [3, 0], px: `
    ..4555...
    .3455654.
    2445556554
    245.65.565
    3.4.4..3.4` },
  cup: { pivot: [6, 2], px: `
    5.....
    455.556
    3455554
    .23443.` },
  floor: { pivot: [2, 1], px: `
    .4552..
    34555554
    2344.4.55` },
  reach: { pivot: [0, 2], px: `
    ..5..55.
    45556...
    355555556
    24444...
    ..3.445.` },
  hang: { pivot: [2, 0], px: `
    .455.
    34555
    34555
    24.45
    2.4.5
    ..4..` },
  fist: { pivot: [1, 1], px: `
    .455.
    34556
    24455
    .233.` },
};
const HAND = mk(HAND_PX, LEG), HANDF = mk(HAND_PX, FARP);
const FLATP = `
  .no...
  noO...
  noOO..
  mnooOo.
  .mnnooO`;
const FLAT = grid(rows(FLATP), LEG), FLATF = grid(rows(FLATP), FARP);
// the lanterns: a small skull, its candle's light in its sockets: level, tipped back, tipped forward, turned over
const LAMP_PX = {
  level: { pivot: [4, 8], wick: [4, 0], px: `
    ..xyYYy...
    .xyYTTTYy.
    vxyYTYYYYy
    vxyyjcyjcy
    vxyyadxjdj
    .vxyxxycjx
    ..uvxyYyYy
    ...uTjTjT.
    ...uxuxu..` },
  back: { pivot: [4, 8], wick: [2, 1], px: `
    ...yYYYy..
    ..yYTTYjcy
    .xyYTYYadjy
    vxyYYyyxcyj
    vxyYYyxyYjT
    vxxyyyxYTjT
    .vvxxyxTjT.
    ..uvvxxuT..
    ....uu....` },
  fore: { pivot: [4, 8], wick: [6, 1], px: `
    ...xyYYy..
    ..xyYTTYy.
    .xyyYTYYYy
    .vxyyYYyyy
    .vxxyyjcyy
    ..vxyyadjc
    ...uxTxjdj
    ....uTjyx.
    .....uTjT.` },
  over: { pivot: [4, 8], wick: [4, 8], px: `
    ...xyxyx..
    ...yTjTjT.
    ..vxyYyYy.
    .vxyxyycjx
    vxyyadxjdj
    vxyyjcyjcy
    vxxyyYYYyy
    .vvxxyyyx.
    ...uvvxx..` },
};
const LAMP = mk(LAMP_PX, LEG), LAMPX = mk(LAMP_PX, OUTP);
// the flame on a lantern's crown: standing (four licks), streaming to the left and to the right behind a lantern that
// flies, drawn out tall over one that falls. foot: where it sits on the crown
const FLAME = Object.fromEntries(Object.entries({
  up: [[2, 6], `
    ..a..
    ..c..
    .aca.
    .cdc.
    acdca
    cdfdc
    .dfd.`, `
    .a...
    .ac..
    ..ca.
    .cdc.
    acddc
    cdfda
    .dfd.`, `
    ...a.
    ..a..
    .ac..
    .cdca
    acddc
    cdfdc
    .dfd.`, `
    ...a.
    ..ca.
    .ac..
    .cdc.
    cddca
    adfdc
    .dfd.`],
  left: [[7, 4], `
    aa.......
    .aca.....
    ..accca..
    a.acdddc.
    ..accdffd
    ....ccdd.`, `
    .a.......
    aaca.a...
    ..acccc..
    ..acdddca
    .aaccdffd
    ....acdd.`],
  right: [[1, 4], `
    .......aa
    .....aca.
    ..accca..
    .cdddca.a
    dffdcca..
    .ddcc....`, `
    .......a.
    ...a.acaa
    ..cccca..
    acdddca..
    dffdccaa.
    .ddca....`],
  tall: [[2, 9], `
    ..a..
    ..a..
    .ac..
    ..ca.
    .aca.
    .cdc.
    .cdc.
    acddc
    cdfdc
    .dfd.`, `
    .a...
    ..a..
    ..ca.
    .aca.
    .cc..
    .cdca
    .cdc.
    cddca
    cdfdc
    .dfd.`],
}).map(([n, [foot, ...g]]) => [n, { foot, g: g.map((s) => grid(rows(s), LEG)) }]));
// the panache of a hearse horse: three ostrich plumes in one silver socket. up; down (hung from a head that is upside
// down, brushing the floor); back (streaming off a head thrown back); front (its mirror). sway leans the free ends
const PLP = { 1: PLU[0], 2: PLU[1], 3: PLU[2], 4: PLU[3], 5: PLU[4] };
const PLUME = {
  up: { pivot: [6, 11], px: `
    .....455......
    .54.45554.55..
    5445444344555.
    54334433443454.
    43223332332234455
    3.21223211122334
    2..112211..12.234
    ....1221....2..3.
    ....1231....1....
    .....1221........
    ......21.........
    ......21.........` },
  down: { pivot: [7, 0], px: `
    .......21........
    .......21........
    ......1221.......
    .2....1231....2..
    .32...1331....23.
    432..122321..1234
    4321122432112234.
    .443223443322344.
    ..4433444433445..
    ....44.4554.44...
    ........44.......` },
  back: { pivot: [12, 4], px: `
    .....445.....
    ..45544445...
    .443333334...
    4322222223332
    33.1111122221
    55444433211..
    4333322221...
    322.11111....
    .44433221....
    433.221......
    .2..1........` },
  lie: { pivot: [14, 0], px: `
    ...........4421
    .....44554433211
    ..4455444332221.
    .454433332211...
    45433222233321..
    433211.322211...` },
};
for (const q of Object.values(PLUME)) q.g = rows(q.px);
// the giant's skull come to rest, facing us
const GFRONT = grid(rows(`
  .......xyyYYyyx........
  .....xyyYYTTYYyyx......
  ...vxyyYTTTTYYYyyxv....
  ..vxyyYTTTTTYYYYyyxv...
  ..xyyYYTTTTYYYYYyyxxv..
  .vxyyYYYYYYYYYYYyyyxv..
  .vxyyYYYYYxYYYYYyyyxvu.
  .vxyyyYYYYvYYYYYyyyxvu.
  .vxyvvvuYYxYYuvvvyxxvu.
  .vxvuuuuuYYYuuuuuvxxvu.
  .vxuJjjjJuYuJjjjJuxxvu.
  .vxuJjjjJuYuJjjjJuxxv..
  .vxuJjjjJuYuJjjjJuxvv..
  ..xvuJjJuyYyuJjJuvxvu..
  ..vxvuuuyyYyyuuuvxvu...
  ..vvxxyyyjYjyyyxxvvu...
  ...vvxyyyjjjyyyxvvu....
  ....vvxyyjujyyxvvu.....
  ....uvxyyyyyyyxvu......
  ....uuTuTuTuTuTuu......
  .....uTuTuTuTuTu.......
  .....uYuYuYuYuYu.......`), LEG);
// ... and the moment before, still turning to us
const GTURN = grid(rows(`
  ......xxyyYYYyyx.......
  ....xxyyYYTTTYYyyx.....
  ..vxxyyYTTTTTYYYyyxv...
  .vxxyyYTTTTTTYYYYyyxv..
  .vxxyyYYTTTTYYYYYYyyx..
  vxxyyyYYYYYYYYYYYYyyyx.
  vxxyyyYYYYYYYYYxYYyyyx.
  vxxyyyyYYYYYYYYvYYYyyx.
  vvxxyyyyyvvvuYYxYuvvvx.
  vvxxyyyyvuuuuuYYuuuuuv.
  uvxxyyyxuJjjjJuYJjjjJv.
  uvxxyyyxujjjjjuYjjjjju.
  uvvxxyyxuJjjjJuyJjjjJu.
  .uvxxyyxvuJjJuyYuJjJv..
  .uvvxxxxyvuuuyYyyuuv...
  ..uvvxxxyyyyyyjYjyyx...
  ..uuvvxxyyyyyjjjjyyv...
  ...uuvvxxyyyyyjuyyx....
  ....uuvvxxyyyyyyyyv....
  .....uuuuTuTuTuTuTu....
  .......uuTuTuTuTuTu....
  ........uYuYuYuYuY.....`), LEG);

// ---------------------------------------------------------------- the clips
const BR = 72 / (2 * PI);                                         // the giant's skull: it has rolled once round in 72 px
const DUR = { cortege: [4, 4, 5, 16, 11, 3, 3, 3, 3, 4, 4, 4, 4, 4] };
const ADV = { cortege: [0, 0, 0, 0, 0, 6, 20, 24, 18, 8, 3, 0, 0, 0], sleight: [0, 0, -4, -6, -6, -4, 0, 0, 0, 0], cortege2: [0, 0, 0, 0, 0, 6, 20, 24, 18, 20, 16, 0, 0, 0], sleight2: [0, -7, -7, 0, 0, 0, 0, 0, 0, 0], dodge: [0, 0, -5, -10, -10, -6, -2, 0], trapeze: [0, 0, 0, 0, 0, 6, 6, 5, 6, 0, 0, 0, 0, 0] };
export const plan = {
  stride: 3, classes: { cortege: 'sweep' }, distances: { juggle: 0, bowl: 0, cortege: 79 },
  clips(make, k, clips) {
    make('march', 24, 4, () => ({ walk: true, adv: 3 }), true);                                      // three hops of his hand to one turn of the skull
    for (let j = 9; j < 14; j++) clips.bowl.frames[j].d = 4;                                         // he is off the skull: the bow (takebow) follows at once
    clips.cortege?.frames.forEach((f, j) => { f.d = DUR.cortege[j]; f.adv = ADV.cortege[j]; });
    make('death', 16, [4, 4, 11, 5, 4, 4, 3, 3, 4, 4, 5, 6, 7, 8, 9, 20], (j, a, t) => ({ death: t }));   // the last trick, and how it fails
    make('takebow', 11, [3, 3, 4, 9, 6, 4, 4, 4, 4, 4, 4], () => ({}));                              // off the skull: his bow, and over backward (its second: up on to the skull again)
    make('sleight', 10, [2, 2, 3, 3, 3, 3, 6, 8, 6, 4], (j) => ({ adv: ADV.sleight[j] }));           // his guard: the blow meets nobody
  },
};
const UA = 9, FA = 8.5, TH = 16, SK = 15, FT = 8, CH = 9.5, WA = 9.5;   // upper arm, forearm, thigh, shin, the pointed foot, ribs, waist

// ---------------------------------------------------------------- the poses
// S: the shoulders; ch, wa: the way the ribs and the waist run from them; N, F: each leg's [thigh, shin, foot], or fN, fF:
// [x, y] a foot planted flat; hN, hF: each wrist, gN, gF: how the hand is held (a leading - mirrors it); hd: which head, ho:
// its shift; pl: the plumes' lean; sd: which side his belly is on (-1 he faces right when he stands, +1 left); sk: the skull's
// x (null: it is not under him); bar: the trapeze; L: the three lanterns: on the near sole N, the far sole F, in the far palm H,
// the near palm h, on the belly B, on the far knee K, or [x, y] in the air (a third entry 'out': gone out), or null
const HS = { S: [2, -44], ch: 220, wa: 188, N: [146, 100, 66], F: [174, 140, 112], fN: null, fF: null, hN: [0, -25], hF: [-18, -46], gN: 'plant', gF: 'cup', bN: 1, bF: -1, hd: 'level', ho: [0, 0], pl: 0, sd: -1, sk: 0, bar: null, L: [[12, -102], 'H', [31, -94]] };
const BG = { S: [12, -20], ch: 228, wa: 254, N: [180, 168, 146], F: [0, 0, 0], fN: null, fF: [-12, 0], hN: [7, -3], hF: [14, -3], gN: 'floor', gF: 'floor', bN: 1, bF: 1, hd: 'under', ho: [0, 0], pl: 0, sd: 1, sk: null, bar: null, L: ['B', 'K', 'N'] };
const UP = { S: [-1, -53], ch: 356, wa: 362, fN: [3, 0], fF: [-10, 0], hN: [-15, -41], hF: [13, -65], gN: 'cup', gF: '-cup', bN: -1, bF: 1, hd: '-level', ho: [0, 0], pl: 0, sd: 1, sk: null, bar: null, L: ['H', 'h', [-3, -98]] };   // on his feet, his back to him: arms up to the gallery
// hung by the knees from a bar at B: th, wa, ch the way thigh, waist and ribs run; the shins folded over it
const hang = (B, th, wa, ch, o = {}) => { const hip = add(B, dir(th), -TH), S = add(add(hip, dir(wa), -WA), dir(ch), -CH); return { S, ch, wa, N: [th, 286, 306], F: [th - 5, 278, 298], fN: null, fF: null, bar: B, sd: 1, hd: 'under', ...o }; };
// tucked in the air about c, turned so that the spine runs along u; r: which way he faces
const tuck = (c, u, sd, open = 0, o = {}) => ({ S: add(c, dir(u), -9), ch: u + 20 * sd, wa: u - 20 * sd, N: [u - (120 - open) * sd, u + (15 - open * 0.4) * sd, u - 10 * sd], F: [u - (108 - open) * sd, u + (24 - open * 0.4) * sd, u], fN: null, fF: null, hN: add(add(c, dir(u), 3), dir(u - 90 * sd), 9), hF: add(add(c, dir(u), 5), dir(u - 90 * sd), 7), gN: 'fist', gF: 'fist', sd, ...o });
// bent right round, belly outward, his hands on his ankles: a hoop WR px in radius from its middle to the middle of his
// limbs, with daylight through it, rolled forward by a (degrees) about (x, -WC). Where the bones come on it, from the
// shoulder round (degrees, before it rolls); how the head hangs outside it as it goes; and where its nape is from the shoulder
const WR = 11.65, WC = 16, HOOP = [34, 82, 130, 216, 296];
const HEADS = [[25, 'under', 5, 0], [75, 'under', 4, 3], [135, '-down', -1, 2], [215, '-level', -4, -3], [262, '-level', -1, -4], [335, '-up', 8, 1], [361, 'under', 6, -1]];
const wheel = (x, a, o = {}) => {
  const q = HOOP.map((h) => { const r = ((h - a) * PI) / 180; return [x + WR * cos(r), -WC - WR * sin(r)]; }), g = (i) => angOf(q[i], q[(i + 1) % 5]), w = ((a % 360) + 360) % 360, H = HEADS.find((e) => w <= e[0]), S = q[0];
  const shin = g(3), n = add(q[3], dir(shin), SK), m = H[1][0] === '-' ? -1 : 1, off = { level: [6, -3], under: [6, 0], up: [2, -5], down: [4, 0] }[H[1].replace('-', '')];
  return { S, ch: g(0), wa: g(1), N: [g(2), shin, shin + 40], F: [g(2) - 6, shin - 5, shin + 34], fN: null, fF: null, hN: add(n, sub(S, n), 0.06), hF: add(n, sub(S, n), 0.14), gN: 'fist', gF: 'fist', bN: 1, bF: 1, hd: H[1], ho: [H[2] - off[0] * m, H[3] - off[1]], sd: 1, sk: null, ...o };
};

const Z = 360;   // a whole turn more: a body that has gone right over
const over = (p) => ({ ...p, ch: p.ch + Z, wa: p.wa + Z, N: p.N.map((v) => v + Z), F: p.F.map((v) => v + Z) });
const TRACKS = {
  // the trebuchet: his legs drawn back behind him till he is a bow bent the other way, a lantern on either sole and one in
  // the palm; then both over his head at once, and the skull jolted back under him
  juggle: [[0, HS],
    [2, { S: [4, -41], ch: 206, wa: 182, N: [170, 152, 132], F: [184, 168, 152], hF: [-17, -42], L: [[4, -106], 'H', 'N'] }],
    [3, { S: [4, -43], ch: 188, wa: 174, N: [204, 216, 206], F: [180, 186, 176], hF: [-16, -37], pl: -1, L: ['F', 'H', 'N'] }],
    [4, { S: [5, -41], ch: 186, wa: 168, N: [209, 224, 214], F: [184, 191, 181], hF: [-17, -34], pl: -3 }],
    [5, { S: [3, -45], ch: 206, wa: 178, N: [186, 194, 188], F: [168, 166, 156], hF: [-20, -40], pl: -3, sk: 1 }],
    [6, { S: [-1, -43], ch: 226, wa: 188, N: [132, 88, 62], F: [158, 124, 98], hF: [-21, -51], pl: 3, hd: 'levelO', sk: -2, L: [null, null, null] }],
    [7, { S: [-2, -42], ch: 230, wa: 192, N: [127, 80, 52], F: [152, 114, 86], hF: [-20, -54], sk: -4 }],
    [8, { S: [-1, -42], ch: 228, wa: 190, N: [131, 85, 57], F: [156, 118, 90], hF: [-20, -52], pl: 2, sk: -3 }],
    [9, { S: [1, -43], ch: 222, wa: 188, N: [143, 98, 68], F: [169, 135, 108], hF: [-13, -57], pl: 0, hd: 'level', sk: -1, L: [null, null, 'H!'] }],
    [10, { S: [3, -43], ch: 217, wa: 186, N: [154, 110, 78], F: [181, 150, 124], hF: [-20, -48], pl: -1, sk: 0, L: [null, null, [-12, -90]] }],
    [11, { S: [3, -44], ch: 218, wa: 187, N: [150, 104, 70], hF: [-13, -57], L: [null, 'H!', [8, -112]] }],
    [12, { S: [2, -44], ch: 220, wa: 188, N: [145, 98, 64], F: [173, 139, 111], hF: [-20, -49], pl: 0, L: [[-13, -88], null, [22, -98]] }],
    [13, { ...HS, hF: [-14, -54], L: [[8, -114], 'H!', 'N'] }]],
  // the bier: he lowers himself till he lies out flat on the air over the skull, three lights along his back; then the skull is
  // shoved out from under him, and he goes over backward off it on to his feet
  bowl: [[0, HS],
    [1, { S: [6, -42], ch: 226, wa: 212, N: [196, 188, 178], F: [208, 202, 194], hF: [-4, -30], gF: 'plant', bF: 1, L: [[14, -98], [-24, -64], 'N'] }],
    [2, { S: [11, -39], ch: 248, wa: 246, N: [240, 240, 236], F: [248, 248, 244], hN: [2, -25], hF: [-1, -25], L: [[4, -70], [-20, -60], 'N'] }],
    [3, { S: [14, -38], ch: 266, wa: 273, N: [273, 271, 268], F: [267, 265, 261], hN: [3, -25], hF: [0, -25], pl: -2, L: ['B', 'T', 'S'] }],
    [4, { S: [16, -36], ch: 268, wa: 276, N: [276, 274, 271], F: [270, 268, 264], hN: [4, -25], hF: [2, -24], pl: -3, sk: -2 }],
    [5, { S: [14, -42], ch: 264, wa: 282, N: [298, 306, 300], F: [290, 298, 292], hN: [7, -25], hF: [5, -24], pl: 3, sk: 2, L: [[2, -64], [-17, -68], [-34, -58]] }],
    [6, { S: [8, -44], ch: 286, wa: 308, N: [334, 306, 290], F: [320, 296, 280], hN: [21, -33], hF: [18, -29], gN: 'reach', gF: 'reach', bN: -1, hd: 'levelO', sk: null, L: [[0, -88], [-17, -96], [-34, -82]] }],
    [7, tuck([-3, -46], 366, -1, 0, { hd: 'level', bN: -1, bF: -1, L: [[0, -104], [-16, -116], [-32, -100]] })],
    [8, tuck([-9, -52], 455, -1, 0, { hd: 'up', L: [[2, -114], [-13, -130], [-30, -112]] })],
    [9, tuck([-12, -48], 542, 1, 10, { hd: 'under', L: [[6, -118], [-10, -136], [-28, -116]] })],
    [10, tuck([-12, -40], 632, 1, 60, { hd: '-up', bN: 1, bF: 1, L: [[10, -114], [-7, -132], [-26, -110]] })],
    [11, { S: [5, -44], ch: 696, wa: 690, fN: [3, 0], fF: [-10, 0], hN: [-10, -34], hF: [18, -40], gN: 'cup', gF: '-cup', bN: -1, bF: 1, hd: '-level', pl: 3, L: [[16, -98], [-4, -120], [-24, -94]] }],
    [12, { S: [-3, -43], ch: 726, wa: 716, hN: [-19, -36], hF: [12, -50], pl: -2, L: [[17, -76], [-2, -108], [-24, -72]] }],
    [13, { ...UP, ch: 716, wa: 722, L: ['H', [-1, -96], 'h'] }]],
  // two ropes and a bar let down out of the dark: hung from it by his knees he is drawn back, a lantern cocked in either hand;
  // then the whole of him goes through, and the skull has to run to be under him when he lets go
  trapeze: [[0, HS],
    [1, { S: [2, -45], ch: 204, wa: 184, N: [176, 174, 172], F: [182, 184, 182], bar: [-4, -124], L: [[10, -107], [-20, -58], [4, -82]] }],
    [2, hang([-10, -100], 176, 172, 168, { hN: [-14, -44], hF: [-20, -46], gN: 'cup', gF: 'cup', bN: 1, bF: 1, L: [[-16, -112], 'H', 'h'] })],
    [3, hang([-16, -101], 167, 160, 144, { hN: [-40, -47], hF: [-45, -66], pl: -2, L: ['N', 'H', 'h'] })],
    [4, hang([-18, -102], 163, 154, 136, { hN: [-46, -50], hF: [-49, -70], pl: -3 })],
    [5, hang([-11, -96], 182, 184, 190, { hN: [-20, -40], hF: [-27, -52], pl: -4 })],
    [6, hang([-4, -92], 196, 203, 216, { hN: [23, -48], hF: [18, -62], gN: '-cup', gF: '-cup', bN: -1, bF: -1, hd: 'underO', pl: -4 })],
    [7, hang([-4, -94], 203, 212, 226, { hN: [25, -54], hF: [20, -68], pl: -2 })],
    [8, hang([-5, -93], 198, 205, 216, { hN: [23, -51], hF: [17, -64], pl: 0, hd: 'under' })],
    [9, hang([-6, -97], 184, 188, 194, { hN: [8, -44], hF: [2, -42], pl: 3 })],
    [10, { ...hang([-4, -92], 178, 182, 186), hN: [2, -36], hF: [-10, -40], gN: 'plant', gF: 'cup', bN: 1, L: [[-22, -108], [-22, -62], [20, -92]] }],
    [11, { ...HS, S: [1, -43], ch: 212, wa: 186, N: [166, 140, 116], F: [180, 166, 148], hF: [-16, -40], bar: [-2, -122], pl: 2, L: [[-4, -122], 'H', [25, -88]] }],
    [12, { S: [2, -43], ch: 219, wa: 188, N: [150, 104, 70], F: [175, 142, 114], hF: [-18, -45], bar: [0, -150], pl: 1, L: [[12, -122], 'H', 'N'] }],
    [13, { ...HS, L: [[21, -106], 'H', 'N'] }]],
  // on his feet on the skull, one leg a lantern's arm behind him, his face to the roof: the introduction. Then the skull is
  // kicked away down the floor and he dives after it, and rides it home on his hands
  cortege: [[0, HS],
    [1, { S: [1, -45], ch: 226, wa: 230, N: [252, 268, 262], F: [262, 282, 280], hF: [-6, -30], gF: 'plant', bF: 1, L: [[22, -94], [-22, -70], [3, -104]] }],
    [2, { S: [3, -61], ch: 340, wa: 376, N: [298, 214, 200], F: [0, 0, 0], fF: [-1, -22], hN: [15, -50], hF: [14, -58], gN: '-cup', gF: '-cup', bN: -1, bF: -1, L: [[20, -76], [6, -104], [-24, -84]] }],
    [3, { S: [-3, -73], ch: 352, wa: 356, N: [250, 214, 198], F: [360, 360, 90], fF: [-3, -22], hN: [14, -72], hF: [10, -58], hd: 'up', ho: [0, 0], pl: 0, sk: -4, L: ['h', 'H', 'N'] }],
    [4, { S: [-7, -72], ch: 348, wa: 352, N: [254, 219, 202], fF: [-8, -22], hN: [10, -73], hF: [6, -58], pl: 2, sk: -9 }],
    [5, { S: [5, -74], ch: 326, wa: 322, N: [282, 268, 258], F: [354, 338, 322], fF: null, hN: [21, -76], hF: [18, -82], gN: '-cup', hd: 'level', pk: 'back', pl: 1, sk: 1, L: [[24, -86], [12, -102], [-26, -84]] }],
    [6, { S: [16, -60], ch: 284, wa: 272, N: [264, 258, 252], F: [280, 274, 266], hN: [27, -47], hF: [23, -45], gN: 'plant', gF: 'plant', bN: 1, bF: 1, hd: 'levelO', pl: -2, sk: 8, L: [[16, -98], [-4, -110], [-28, -90]] }],
    [7, { S: [18, -43], ch: 240, wa: 224, N: [216, 208, 200], F: [232, 228, 216], hN: [17, -25], hF: [13, -25], pl: 2, hd: 'level', sk: 16, L: [[10, -116], [-14, -120], [-38, -92]] }],
    [8, { S: [12, -44], ch: 206, wa: 190, N: [184, 172, 162], F: [200, 194, 186], hN: [11, -25], hF: [6, -25], sk: 10, pk: null, pl: -3, L: [[6, -130], [-22, -104], [-10, -114]] }],
    [9, { S: [5, -44], ch: 218, wa: 184, N: [158, 124, 94], F: [182, 156, 130], hN: [3, -25], hF: [-12, -38], gF: 'cup', bF: -1, sk: 3, pl: 3, L: [[0, -134], [-22, -78], [14, -108]] }],
    [10, { S: [1, -43], ch: 225, wa: 190, N: [140, 88, 52], F: [167, 126, 96], hN: [0, -25], hF: [-19, -48], sk: 0, pl: 2, L: [[-2, -124], 'H', [24, -92]] }],
    [11, { S: [3, -43], ch: 218, wa: 187, N: [150, 105, 72], F: [177, 144, 118], hF: [-18, -45], pl: -1, L: [[8, -120], 'H', 'N'] }],
    [13, { ...HS, L: [[21, -106], 'H', 'N'] }]],
  // the blow meets nobody: he has gone over backward and come down on his other hand, and has to find his balance on it
  sleight: [[0, HS],
    [1, { S: [3, -39], ch: 212, wa: 184, N: [156, 120, 90], F: [184, 160, 140], pl: 1, L: [[8, -120], [-22, -62], [24, -92]] }],
    [2, tuck([0, -64], 226, -1, 40, { hd: 'level', L: [[2, -132], [-22, -88], [22, -108]] })],
    [3, tuck([-1, -73], 316, -1, 0, { hd: 'down', L: [[0, -142], [-22, -110], [22, -122]] })],
    [4, tuck([-1, -73], 406, -1, 0, { hd: 'level', L: [[0, -146], [-21, -118], [21, -128]] })],
    [5, tuck([-1, -66], 496, -1, 20, { hd: 'up', L: [[2, -142], [-21, -110], [22, -122]] })],
    [6, over({ ...HS, S: [-4, -43], ch: 208, wa: 196, N: [176, 142, 110], F: [204, 186, 164], hF: [-1, -25], gF: 'plant', bF: 1, hN: [12, -56], gN: '-cup', bN: -1, hd: 'levelO', pl: -3, sk: -2, L: [[6, -134], [-23, -94], [24, -110]] })],
    [7, over({ ...HS, S: [6, -42], ch: 230, wa: 180, N: [130, 76, 40], F: [156, 108, 76], hF: [1, -25], gF: 'plant', bF: 1, hN: [22, -34], gN: '-cup', bN: -1, hd: 'levelO', pl: 3, sk: 2, L: [[10, -120], [-23, -64], [28, -88]] })],
    [8, over({ ...HS, S: [2, -43], ch: 216, wa: 188, N: [148, 104, 70], F: [174, 142, 114], hF: [-14, -38], hN: [2, -27], pl: 0, sk: 0, L: [[14, -118], 'H', 'N'] })],
    [9, over({ ...HS, L: [[21, -106], 'H', 'N'] })]],
  // off the skull and on his feet with his back to the house: the bow, deep, to somebody else; then back, and back, until his
  // face comes down on this side the wrong way up
  takebow: [[0, UP],
    [1, { S: [1, -54], ch: 350, wa: 360, hN: [-13, -43], hF: [15, -66], pl: 1 }],
    [2, { S: [-8, -46], ch: 397, wa: 393, hN: [-15, -27], hF: [6, -61], L: ['H', 'h', [-4, -73]] }],
    [3, { S: [-17, -37], ch: 444, wa: 426, hN: [-14, -20], hF: [-14, -54], gN: '-cup', gF: 'cup', bN: -1, bF: 1, hd: '-down', pl: 2, L: ['H', 'h', [4, -39]] }],
    [4, { S: [-18, -35], ch: 448, wa: 428, hN: [-15, -18], hF: [-16, -52], pl: 3, L: ['H', 'h', [3, -38]] }],
    [5, { S: [-10, -47], ch: 404, wa: 392, hN: [-24, -34], hF: [5, -56], gN: 'cup', gF: '-cup', bN: -1, hd: '-level', pl: -2, L: ['H', 'h', [-2, -76]] }],
    [6, { S: [2, -53], ch: 348, wa: 356, hN: [-13, -42], hF: [18, -60], hd: '-level', pl: -3, L: ['H', 'h', [0, -98]] }],
    [7, { S: [11, -48], ch: 312, wa: 326, hN: [16, -65], hF: [28, -50], gN: '-cup', hd: '-up', pl: 0, L: [[26, -72], [-14, -62], [4, -108]] }],
    [8, { S: [18, -33], ch: 274, wa: 284, hN: [22, -17], hF: [28, -20], gN: 'floor', gF: 'floor', bN: 1, bF: 1, hd: 'under', L: [[16, -58], [-20, -44], [4, -104]] }],
    [9, { ...BG, S: [13, -18], ch: 236, wa: 258, N: [238, 236, 222], pl: 2, L: [[4, -40], 'K', [0, -86]] }],
    [10, { ...BG, N: [198, 188, 168], pl: 1, L: ['B', 'K', [-2, -74]] }]],
  hurt: [[0, { ...HS, S: [0, -42], ch: 212, wa: 180, N: [164, 140, 118], F: [190, 170, 152], hd: 'levelO', pl: -2, L: [[26, -106], [-21, -58], [10, -98]] }],
    [1, { S: [-5, -40], ch: 200, wa: 168, N: [182, 204, 198], F: [204, 220, 212], hF: [-14, -58], pl: -4, sk: -4, L: [[27, -104], [-25, -70], [4, -106]] }],
    [2, { S: [-4, -40], ch: 203, wa: 171, N: [178, 192, 184], F: [199, 210, 200], hF: [-17, -56], pl: -2, sk: -5, L: [[27, -106], [-25, -68], [8, -104]] }],
    [3, { S: [4, -42], ch: 226, wa: 184, N: [140, 92, 56], F: [168, 128, 98], hF: [-19, -44], pl: 3, sk: -2, hd: 'level', L: [[14, -114], 'H', [24, -88]] }],
    [4, { ...HS, S: [3, -43], ch: 222, L: [[18, -108], 'H', 'N'] }]],
  dodge: [[0, HS],
    [1, { S: [5, -40], ch: 224, wa: 198, N: [160, 118, 84], F: [186, 156, 130], pl: 1, L: [[20, -108], 'H', 'N'] }],
    [2, { S: [8, -42], ch: 216, wa: 180, N: [130, 86, 54], F: [160, 120, 92], hN: [5, -24], hF: [-8, -32], gF: 'plant', bF: 1, pl: 4, L: [[14, -116], [-16, -60], [30, -82]] }],
    [3, { S: [8, -43], ch: 212, wa: 176, N: [124, 80, 50], F: [154, 114, 86], hN: [-4, -25], hF: [4, -24], pl: 4, L: [[10, -118], [-12, -76], [32, -84]] }],
    [4, { S: [6, -43], ch: 212, wa: 178, N: [130, 88, 58], F: [160, 122, 96], hN: [4, -24], hF: [-4, -25], pl: 3, L: [[10, -116], [-14, -80], [30, -84]] }],
    [5, { S: [-1, -43], ch: 218, wa: 194, N: [160, 118, 84], F: [188, 158, 130], hN: [-1, -25], hF: [-14, -40], gF: 'cup', bF: -1, pl: -2, L: [[14, -114], [-19, -68], [25, -84]] }],
    [6, { S: [0, -42], ch: 222, wa: 192, N: [152, 108, 74], F: [180, 148, 120], hF: [-18, -44], hN: [0, -25], pl: -2, L: [[17, -108], 'H', 'N'] }],
    [7, HS]],
  // the last trick. He is struck, gathers himself, and draws the one perfect line of his life; it leans, and goes on leaning. The
  // skull is out from under him before he is down. One, two, three, the lanterns come after him, and go out
  death: [[0, { ...HS, S: [-3, -40], ch: 204, wa: 170, N: [178, 196, 190], F: [200, 214, 206], hF: [-14, -58], hd: 'levelO', pl: -3, sk: -3, L: [[25, -100], [-22, -66], [6, -104]] }],
    [1, { S: [1, -43], ch: 196, wa: 182, N: [174, 172, 168], F: [184, 186, 182], hF: [-17, -44], pl: 0, sk: -1, hd: 'level', L: [[20, -124], [-18, -96], [4, -106]] }],
    [2, { S: [1, -45], ch: 182, wa: 180, N: [180, 180, 179], F: [183, 181, 179], hF: [-17, -49], pl: 0, sk: 0, L: [[1, -141], [1, -123], 'N'] }],
    [3, { S: [3, -45], ch: 177, wa: 174, N: [172, 171, 169], F: [176, 174, 170], hF: [-15, -50], pl: 1, sk: 0, L: [[2, -143], [4, -124], [14, -104]] }],
    [4, { S: [7, -43], ch: 168, wa: 164, N: [160, 156, 150], F: [168, 164, 158], hF: [-9, -51], pl: 2, sk: -2, hd: 'levelO', L: [[4, -143], [9, -124], [27, -101]] }],
    [5, { S: [11, -40], ch: 154, wa: 150, N: [142, 134, 124], F: [154, 150, 142], hN: [-1, -27], hF: [-2, -50], pl: 3, sk: -6, L: [[6, -140], [15, -121], [40, -92]] }],
    [6, { S: [13, -33], ch: 138, wa: 134, N: [122, 110, 96], F: [138, 132, 124], hN: [0, -24], hF: [4, -46], gN: '-floor', sk: -15, L: [[8, -134], [21, -115], [48, -76]] }],
    [7, { S: [11, -21], ch: 128, wa: 126, N: [108, 92, 76], F: [130, 122, 112], hN: [-4, -14], hF: [2, -37], hd: 'up', pl: 0, sk: -25, L: [[10, -126], [27, -108], [53, -54]] }],
    [8, { S: [5, -8], ch: 112, wa: 116, N: [94, 68, 40], F: [122, 106, 92], hN: [-11, -5], hF: [-2, -24], gN: '-hang', gF: 'hang', sk: -34, L: [[11, -108], [31, -90], [56, -26]] }],
    [9, { S: [1, -6], ch: 98, wa: 104, N: [96, 42, 30], F: [112, 82, 60], hN: [-14, -3], hF: [-4, -18], sk: -42, L: [[12, -84], [34, -64], [57, 0]] }],
    [10, { S: [0, -6], ch: 92, wa: 92, N: [112, 320, 296], F: [92, 86, 72], hN: [2, -20], hF: [-14, -10], gN: 'hang', gF: '-floor', pl: 3, sk: -49, L: [[12, -56], [35, -30], [59, -3, 'out']] }],
    [11, { S: [0, -5], ch: 90, wa: 89, N: [118, 312, 292], F: [90, 87, 78], hN: [13, -9], hF: [-17, -4], gN: 'floor', bN: -1, hd: 'cheek', ho: [0, -1], pl: 0, sk: -55, L: [[12, -26], [36, 0], [60, 0, 'out']] }],
    [12, { S: [0, -5], N: [116, 312, 292], hN: [16, -3], ho: [0, 0], sk: -60, L: [[8, -11], [38, -2, 'out'], [60, 0, 'out']] }],
    [13, { sk: -64, N: [110, 304, 286], L: [[8, -12], [39, 0, 'out'], [60, 0, 'out']] }],
    [14, { sk: -66, N: [106, 300, 284], L: [[8, -11], [39, 0, 'out'], [60, 0, 'out']] }],
    [15, { sk: -66, L: [[8, -11, 'out'], [39, 0, 'out'], [60, 0, 'out']] }]],
};
const TRACKS2 = {
  // the leg let down behind him till it lies along the floor with the lights on it; then up and over
  juggle: [[0, BG],
    [2, { S: [13, -18], ch: 233, wa: 257, N: [226, 226, 216], L: ['B', [-20, -34], 'N'] }],
    [3, { S: [14, -17], ch: 237, wa: 262, N: [256, 263, 256], pl: 1, L: ['T', 'S', 'N'] }],
    [4, { S: [15, -15], ch: 240, wa: 266, N: [261, 269, 262], pl: 2 }],
    [5, { S: [13, -20], ch: 228, wa: 252, N: [222, 236, 232], pl: -2, L: [[-14, -52], [-26, -54], 'N'] }],
    [6, { S: [11, -21], ch: 224, wa: 247, N: [152, 106, 78], pl: -3, hd: 'underO', L: [null, null, null] }],
    [7, { S: [10, -20], ch: 226, wa: 249, N: [144, 95, 64] }],
    [8, { S: [11, -20], ch: 227, wa: 251, N: [148, 101, 72], pl: 1 }],
    [9, { S: [12, -20], ch: 227, wa: 252, N: [157, 124, 96], hF: [9, -33], gF: '-cup', bF: -1, hd: 'under', pl: 2, L: ['H!', null, null] }],
    [10, { S: [12, -20], ch: 228, wa: 254, N: [166, 146, 120], hF: [3, -36], L: ['B', 'H!', null] }],
    [11, { N: [174, 156, 132], hF: [10, -35], L: ['B', [-10, -48], 'H!'] }],
    [12, { N: [179, 165, 142], hF: [17, -18], gF: 'hang', pl: 1, L: ['B', 'K', [13, -66]] }],
    [13, { ...BG, L: ['B', 'K', [8, -84]] }]],
  // up on his feet with his back to you, and down again: he looks at you between his own knees, and bowls a light through them
  bowl: [[0, BG],
    [1, { S: [16, -38], ch: 292, wa: 304, fN: [8, 0], hN: [14, -54], hF: [28, -46], gN: 'cup', gF: '-cup', bN: -1, bF: 1, hd: '-up', L: [[18, -66], [-14, -52], [2, -84]] }],
    [2, { S: [-8, -42], ch: 398, wa: 390, fN: [16, 0], fF: [-12, 0], hN: [-23, -31], hF: [6, -51], gF: '-cup', bF: 1, hd: '-level', L: [[-4, -74], 'h', 'H'] }],
    [3, { S: [-4, -13], ch: 550, wa: 500, fN: [18, 0], fF: [-14, 0], hN: [-19, -26], hF: [-21, -11], gF: 'cup', bN: 1, bF: 1, hd: 'under', ho: [-3, -5], L: [[2, -34], 'h', 'H'] }],
    [4, { S: [-5, -12], ch: 552, wa: 502, hN: [-20, -25], hF: [-22, -13], pl: 1, L: [[1, -33], 'h', 'H'] }],
    [5, { S: [-4, -14], ch: 548, wa: 500, hN: [-19, -27], hF: [-8, -4], gF: '-floor', pl: 2, L: [[2, -37], 'h', [-4, -3]] }],
    [6, { S: [-2, -14], ch: 545, wa: 498, hN: [-18, -28], hF: [13, -6], gF: 'reach', hd: 'underO', pl: -3, L: [[3, -37], 'h', null] }],
    [7, { S: [-2, -14], hF: [14, -9], hN: [-19, -28], pl: -2, L: [[3, -36], 'h', null] }],
    [8, { S: [-3, -14], hF: [12, -8], pl: 0, L: [[2, -35], 'h', null] }],
    [9, { S: [-13, -33], ch: 450, wa: 432, fN: [14, 0], fF: [-12, 0], hN: [-24, -24], hF: [-8, -52], gN: 'cup', gF: 'cup', hd: '-down', ho: [0, 0], L: [[4, -50], 'h', 'H!'] }],
    [10, { S: [0, -51], ch: 356, wa: 360, fN: [6, 0], hN: [-15, -40], hF: [15, -60], gF: '-cup', bN: -1, bF: 1, hd: '-level', L: ['H', 'h', [-2, -98]] }],
    [11, { S: [15, -42], ch: 296, wa: 308, hN: [14, -58], hF: [30, -40], hd: '-up', fN: [3, 0], L: [[20, -64], [-16, -66], [2, -96]] }],
    [12, { ...BG, S: [14, -20], ch: 240, wa: 262, N: [232, 230, 216], pl: 2, L: [[4, -44], [-18, -34], [0, -84]] }],
    [13, { ...BG, N: [188, 176, 154], L: ['B', 'K', [2, -74]] }]],
  trapeze: [[0, BG],
    [1, { S: [8, -29], ch: 190, wa: 184, N: [180, 180, 180], F: [189, 190, 188], fF: null, hN: [7, -12], hF: [13, -13], gN: 'hang', gF: 'hang', bar: [-4, -114], pl: 3, L: [[-18, -88], [-24, -56], [18, -60]] }],
    [2, hang([-8, -96], 178, 176, 172, { hN: [-10, -40], hF: [-17, -42], gN: 'cup', gF: 'cup', L: [[-16, -108], 'H', 'h'] })],
    [3, hang([-16, -101], 167, 160, 144, { hN: [-40, -47], hF: [-45, -66], pl: -2, L: ['N', 'H', 'h'] })],
    [4, hang([-18, -102], 163, 154, 136, { hN: [-46, -50], hF: [-49, -70], pl: -3 })],
    [5, hang([-11, -96], 182, 184, 190, { hN: [-20, -40], hF: [-27, -52], pl: -4 })],
    [6, hang([-4, -92], 196, 203, 216, { hN: [23, -48], hF: [18, -62], gN: '-cup', gF: '-cup', bN: -1, bF: -1, hd: 'underO', pl: -4 })],
    [7, hang([-4, -94], 203, 212, 226, { hN: [25, -54], hF: [20, -68], pl: -2 })],
    [8, hang([-5, -93], 198, 205, 216, { hN: [23, -51], hF: [17, -64], pl: 0, hd: 'under' })],
    [9, hang([-6, -92], 184, 188, 194, { hN: [8, -40], hF: [2, -42], gN: 'floor', gF: 'floor', bN: 1, bF: 1, pl: 3, L: [[-24, -100], [-16, -60], [20, -72]] })],
    [10, hang([-4, -78], 178, 186, 196, { hN: [6, -24], hF: [10, -26], pl: 1, L: [[-6, -98], [-22, -58], [18, -90]] })],
    [11, hang([-4, -64], 178, 194, 210, { hN: [7, -10], hF: [12, -10], L: [[4, -72], [-22, -44], [12, -94]] })],
    [12, { ...BG, S: [12, -22], ch: 224, wa: 246, N: [184, 180, 172], bar: [-4, -104], L: [[4, -44], 'K', [2, -84]] }],
    [13, { ...BG, L: ['B', 'K', [4, -72]] }]],
  // up off the floor on to the skull that has come back to him: one straight line, held, and the old pose out of it
  takebow: [[0, BG],
    [1, { S: [12, -21], ch: 212, wa: 220, N: [194, 190, 182], F: [226, 236, 222], fF: null, L: [[6, -52], [-22, -50], 'N'] }],
    [2, { S: [8, -42], ch: 188, wa: 188, N: [184, 182, 180], F: [192, 192, 186], hN: [4, -25], hF: [8, -24], gN: 'plant', gF: 'plant', L: [[14, -92], [-18, -80], 'N'] }],
    [3, { ...HS, S: [1, -45], ch: 182, wa: 180, N: [180, 180, 178], F: [183, 182, 179], hF: [4, -24], gF: 'plant', bF: 1, L: [[20, -112], [-18, -100], 'N'] }],
    [4, { S: [2, -44], ch: 188, wa: 180, N: [178, 176, 172], F: [186, 186, 182], hF: [3, -24], pl: 1, L: [[22, -118], [-20, -104], 'N'] }],
    [5, { S: [2, -43], ch: 200, wa: 184, N: [168, 154, 136], F: [184, 176, 164], hF: [-6, -32], pl: 2, L: [[20, -122], [-22, -98], 'N'] }],
    [6, { S: [2, -43], ch: 212, wa: 188, N: [154, 122, 92], F: [180, 156, 134], hF: [-14, -42], gF: 'cup', bF: -1, L: [[14, -126], [-22, -80], 'N'] }],
    [7, { S: [1, -43], ch: 224, wa: 192, N: [140, 90, 54], F: [168, 130, 100], hF: [-18, -47], pl: -1, L: [[12, -128], 'H', 'N'] }],
    [8, { S: [2, -44], ch: 222, wa: 189, N: [144, 97, 62], F: [172, 137, 108], hF: [-18, -45], L: [[14, -124], 'H', 'N'] }],
    [10, { ...HS, L: [[21, -106], 'H', 'N'] }]],
  // he is not there: flat on the floor from his toes to his fingers, and the blow goes over him
  sleight: [[0, BG],
    [1, { S: [16, -14], ch: 244, wa: 262, N: [226, 240, 232], hN: [14, -3], hF: [21, -3], L: [[4, -44], [-18, -34], [2, -72]] }],
    [2, { S: [15, -7], ch: 267, wa: 272, N: [270, 270, 266], F: [274, 272, 270], fF: null, hN: [31, -3], hF: [27, -3], hd: '-up', pl: 1, L: [[4, -56], [-20, -46], [2, -76]] }],
    [4, { S: [15, -6], ch: 268, wa: 272, N: [272, 271, 268], F: [275, 273, 271], hN: [32, -2], pl: 2, L: [[5, -60], [-19, -52], [3, -78]] }],
    [5, { S: [15, -7], ch: 266, wa: 270, N: [268, 268, 264], F: [274, 280, 280], L: [[5, -56], [-19, -46], [3, -74]] }],
    [6, { S: [14, -13], ch: 246, wa: 262, N: [250, 254, 246], F: [282, 336, 300], hN: [10, -3], hF: [17, -3], hd: 'under', pl: -1, L: [[4, -44], [-19, -34], [2, -72]] }],
    [7, { ...BG, S: [14, -17], ch: 236, wa: 258, N: [214, 222, 214], hN: [8, -3], pl: -2, hd: 'underO', L: ['B', 'K', [-2, -72]] }],
    [8, { ...BG, S: [11, -20], N: [172, 152, 126], L: ['B', 'K', [6, -74]] }],
    [9, BG]],
  hurt: [[0, { ...BG, S: [14, -17], ch: 238, wa: 262, N: [198, 206, 196], hd: 'underO', pl: 2, L: [[3, -40], [-20, -28], [-6, -76]] }],
    [1, { S: [16, -14], ch: 246, wa: 270, N: [214, 232, 226], pl: 3, L: [[4, -50], [-21, -36], [-14, -78]] }],
    [2, { S: [15, -15], ch: 243, wa: 267, N: [209, 224, 216], pl: 2, L: [[4, -48], [-21, -34], [-10, -80]] }],
    [3, { ...BG, S: [12, -19], N: [176, 156, 130], pl: -1, L: [[3, -38], 'K', [6, -76]] }],
    [4, BG]],
  // a hop, backward, on all he has
  dodge: [[0, BG],
    [1, { S: [13, -16], ch: 238, wa: 262, N: [188, 176, 152], pl: 1 }],
    [2, { S: [12, -26], ch: 224, wa: 248, N: [196, 184, 166], F: [236, 316, 330], fF: null, hN: [12, -9], hF: [18, -9], gN: 'hang', gF: 'hang', pl: 3, L: [[2, -48], [-20, -34], 'N'] }],
    [3, { S: [12, -31], ch: 222, wa: 246, N: [198, 188, 170], F: [232, 308, 326], hN: [14, -14], hF: [20, -14], pl: 3, L: [[3, -54], [-20, -42], 'N'] }],
    [4, { S: [12, -29], ch: 224, wa: 248, N: [194, 184, 164], F: [232, 312, 320], hN: [11, -12], hF: [18, -11], pl: 2, L: [[3, -50], [-20, -38], 'N'] }],
    [5, { ...BG, S: [12, -17], ch: 236, wa: 260, N: [180, 166, 142], pl: -2, L: ['B', 'K', 'N'] }],
    [7, BG]],
  // the same trick with less of him left: the leg goes up as straight as it will go, the arms fold, and it comes down the long way
  death: [[0, { ...BG, S: [15, -15], ch: 243, wa: 267, N: [208, 222, 214], hd: 'underO', pl: 3, L: [[4, -50], [-20, -36], [-8, -80]] }],
    [1, { ...BG, S: [12, -20], N: [186, 182, 176], pl: 0, L: [[3, -42], 'K', [-6, -76]] }],
    [2, { ...BG, S: [12, -21], ch: 226, wa: 252, N: [180, 180, 179], L: ['B', 'K', 'N'] }],
    [3, { S: [13, -20], ch: 229, wa: 255, N: [184, 183, 181], pl: 1 }],
    [4, { S: [13, -18], ch: 233, wa: 258, N: [191, 188, 184], hd: 'underO', pl: 1, L: ['B', 'K', [-9, -72]] }],
    [5, { S: [14, -16], ch: 238, wa: 262, N: [200, 196, 190], L: [[3, -34], 'K', [-20, -70]] }],
    [6, { S: [15, -13], ch: 246, wa: 266, N: [212, 208, 200], F: [282, 340, 300], fF: null, hN: [12, -4], hF: [20, -4], gN: 'hang', gF: 'hang', L: [[4, -42], [-22, -30], [-32, -60]] }],
    [7, { S: [16, -9], ch: 257, wa: 268, N: [228, 224, 216], F: [286, 352, 296], hN: [21, -3], hF: [27, -4], gN: 'floor', gF: 'floor', hd: '-up', L: [[6, -54], [-24, -34], [-43, -40]] }],
    [8, { S: [16, -7], ch: 266, wa: 270, N: [240, 238, 230], F: [284, 6, 296], hN: [27, -3], L: [[8, -60], [-26, -30], [-50, -14]] }],
    [9, { S: [16, -7], ch: 268, wa: 271, N: [251, 250, 244], F: [276, 20, 300], hN: [30, -2], hF: [24, -8], L: [[9, -58], [-29, -18], [-53, 0]] }],
    [10, { S: [16, -6], ch: 270, wa: 271, N: [262, 262, 256], F: [262, 34, 306], hN: [16, -20], hF: [31, -8], gN: '-hang', pl: -3, L: [[9, -48], [-32, -7], [-55, -3, 'out']] }],
    [11, { S: [16, -5], ch: 270, wa: 271, N: [271, 271, 266], F: [252, 44, 312], hN: [3, -9], hF: [33, -4], gN: '-floor', bN: 1, hd: '-cheek', ho: [0, -1], pl: 0, L: [[7, -34], [-33, -12], [-57, 0, 'out']] }],
    [12, { N: [272, 272, 268], F: [250, 46, 312], hN: [0, -3], ho: [0, 0], L: [[7, -11], [-34, -8, 'out'], [-57, 0, 'out']] }],
    [13, { L: [[7, -12], [-35, -8, 'out'], [-57, 0, 'out']] }],
    [14, { L: [[7, -11], [-35, -8, 'out'], [-57, 0, 'out']] }],
    [15, { L: [[7, -11, 'out'], [-35, -8, 'out'], [-57, 0, 'out']] }]],
};
// the wheel: he takes hold of his ankles, rocks back, and goes once over
const WX = [0, 0, -5, -13, -14, -6, 0, 0, 0, 0, 0], total = (nm, j) => (ADV[nm] || []).slice(0, j + 1).reduce((a, v) => a + v, 0);
{
  const at5 = (j, L, o) => wheel(WX[j], ((total('cortege2', j) + WX[j]) / WC) * (180 / PI), { L, ...o });
  // the lights go up out of his way before he rocks back. From then on it is one true throw: up 8 px
  // over his bare face, over the top, and down behind him all the while he rolls, on to belly, knee and sole where he opens
  // (keys 3 and 4 stand at the foot of the throw; the game draws the lights there live, tick by tick: the points lt0..2)
  TRACKS2.cortege = [[0, BG], [1, { S: [13, -18], ch: 236, wa: 268, N: [224, 280, 292], pl: 1, L: [[6, -43], [-22, -40], [0, -69]] }],
    [2, at5(2, [[8, -50], [-25, -48], [-5, -71]], { pl: 2 })], [3, at5(3, [[9, -57], [-28, -56], [-10, -76]], { pl: -1 })], [4, at5(4, [[9, -57], [-28, -56], [-10, -76]], { pl: 1 })],
    [5, at5(5, [[5, -61], [-31, -60], [-13, -80]], { pl: -2 })], [6, at5(6, [[-5, -59], [-39, -58], [-23, -78]], { pl: -3 })], [7, at5(7, [[-10, -56], [-43, -55], [-29, -75]], { pl: -3 })], [8, at5(8, [[-10, -52], [-41, -51], [-30, -71]], { pl: -2 })], [9, at5(9, [[-9, -48], [-37, -47], [-32, -67]], { pl: 0 })],
    [10, at5(10, [[-3, -42], [-29, -41], [-34, -61]], { pl: 2 })],
    [11, { ...BG, S: [12, -21], ch: 222, wa: 258, N: [214, 256, 262], pl: -2, L: [[4, -35], [-20, -33], 'N'] }], [12, { ...BG, N: [198, 194, 176], pl: -1, L: ['B', 'K', 'N'] }], [13, BG]];
}

// ---------------------------------------------------------------- the skeleton
function solve(p) {
  const S = p.S, mid = add(S, dir(p.ch), CH), hip = add(mid, dir(p.wa), WA), hd = p.hd.replace('-', ''), fl = p.hd[0] === '-', off = { level: [6, -3], levelO: [6, -3], under: [6, 0], underO: [6, 0], up: [2, -5], down: [4, 0], cheek: [-4, 1] }[hd];
  const nk = add(at(S, off[0] * (fl ? -1 : 1), off[1]), p.ho);
  const arm = (s, w, b) => { const q = ikp(s, w, UA, FA, b); return { s, e: q.mid, w: q.end }; };
  const leg = (h, a, foot) => {
    if (foot) { const q = ikp(h, [foot[0], foot[1] - 4], TH, SK, p.sd); return { h, k: q.mid, n: q.end, t: foot, flat: foot, a: [angOf(h, q.mid), angOf(q.mid, q.end), 90 * -p.sd] }; }
    const k = add(h, dir(a[0]), TH), n = add(k, dir(a[1]), SK); return { h, k, n, t: add(n, dir(a[2]), FT), a };
  };
  return { S, mid, hip, nk, aN: arm(at(S, 0, 1), p.hN, p.bN), aF: arm(at(S, -1, 0), p.hF, p.bF), lN: leg(hip, p.N, p.fN), lF: leg(at(hip, -1, 0), p.F, p.fF) };
}
// where a lantern sits on him
const palm = (w, g) => at(w, g[0] === '-' ? 4 : -4, -1);
function seat(q, p, sk) {
  if (typeof q === 'string' && q.endsWith('!')) return [...seat(q.slice(0, -1), p, sk), 'out'];
  if (Array.isArray(q) || !q) return q;
  if (q === 'N' || q === 'F') { const l = q === 'N' ? sk.lN : sk.lF; return at(mix(l.n, l.t, 0.85), 0, -2); }
  if (q === 'H') return palm(sk.aF.w, p.gF); if (q === 'h') return palm(sk.aN.w, p.gN);
  if (q === 'B') return at(mix(sk.mid, sk.hip, 0.25), 0, -5); if (q === 'K') return at(sk.lF.k, -1, -3);
  if (q === 'T') return at(mix(sk.lN.h, sk.lN.k, 0.5), 0, -3); if (q === 'S') return at(mix(sk.lN.k, sk.lN.n, 0.55), 0, -2);
  throw Error('no seat ' + q);
}
// every key pose filled in from the one before it, its legs as angles, its lanterns as places
const near = (a, b) => b + 360 * Math.round((a - b) / 360);
function fill(track) {
  let prev = null; return track.map(([j, q]) => {
    const p = { ...(prev || HS), ...q }; if (q.N && !q.fN) p.fN = null; if (q.F && !q.fF) p.fF = null;
    const s = solve(p); p.Na = p.fN ? s.lN.a : p.N; p.Fa = p.fF ? s.lF.a : p.F; p.Lp = p.L.map((l) => seat(l, p, s)); prev = p; return [j, p];
  });
}
const FILLED = [TRACKS, TRACKS2].map((T) => Object.fromEntries(Object.entries(T).map(([n, t]) => [n, fill(t)])));
const lp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
function sample(track, j) {
  let i = 0; while (i + 2 < track.length && track[i + 1][0] <= j) i++;
  const [j0, a] = track[i], [j1, b] = track[min(track.length - 1, i + 1)], t = clamp((j - j0) / (j1 - j0 || 1)), late = t > 0.5 || t === 1; if (t <= 0) return a;
  const q = { ...(late ? b : a) }, c = t >= 1 ? b : null; if (c) return b;
  q.S = lp2(a.S, b.S, t); q.ch = lerp(a.ch, near(a.ch, b.ch), t); q.wa = lerp(a.wa, near(a.wa, b.wa), t); q.pl = lerp(a.pl, b.pl, t); q.ho = lp2(a.ho, b.ho, t);
  const lg = (f0, f1, A, B) => (f0 && f1 ? { f: lp2(f0, f1, t) } : { a: A.map((v, n) => lerp(v, near(v, B[n]), t)) });
  const n = lg(a.fN, b.fN, a.Na, b.Na), f = lg(a.fF, b.fF, a.Fa, b.Fa); q.fN = n.f || null; q.N = n.a || a.Na; q.fF = f.f || null; q.F = f.a || a.Fa;
  q.hN = lp2(a.hN, b.hN, t); q.hF = lp2(a.hF, b.hF, t); q.sk = a.sk === null || b.sk === null ? (late ? b : a).sk : lerp(a.sk, b.sk, t); q.bar = a.bar && b.bar ? lp2(a.bar, b.bar, t) : a.bar || b.bar;
  // a lantern that stays where he holds it goes with him; one in the air falls true between two places
  q.L = a.L.map((l, m) => { const A = a.Lp[m], B = b.Lp[m], out = (Array.isArray(l) && l[2]) || undefined; if (typeof l === 'string' && l === b.L[m]) return l; if (!A || !B) return !A && B ? (t > 0.4 ? [B[0], B[1] - 34 * (1 - t)] : null) : null; const w = lp2(A, B, t); return out ? [...w, out] : w; });
  return q;
}
// the cascade (v: keys through a loop of eight). Each lantern is seven keys in the palm, six in the air, six on the sole and
// five in the air again, so that the next is always on its way down before the last has left: at the palm (key 3) and at
// the sole (keys 7 and 0) one goes up inside as the other comes down outside it, over an empty hand
function cascade(v) {
  const L = [null, null, null], fly = (s, x0, x1, y0, y1, h) => [lerp(x0, x1, s), lerp(y0, y1, s) - 4 * h * s * (1 - s)];
  for (let i = 0; i < 3; i++) { const q = (v + 4 + i * 8) % 24;   // 0..6 in the palm, 7..12 up to the sole, 13..18 on it, 19..23 back to the palm
    L[i] = q < 7 ? 'H' : q < 13 ? fly((q - 6.6) / 6, -14, 36, -51, -78, 52) : q < 19 ? 'N' : fly((q - 18.6) / 5.3, 21, -34, -78, -50, 42); }
  return L;
}
// the hop of his hand over the rolling skull: it is carried forward on the crown, 3 px a key, and thrown back over it
const HOPX = [-6, -3, 0, 3, 6, 5, 0, -5], HOPY = [0, 0, 0, 0, 0, 3, 5, 3], top = (x) => -BR - Math.sqrt(max(0, BR * BR - x * x)) - 2;
function poseOf(f) {
  const j = f.j, a = f.a, two = f.second, T = FILLED[two ? 1 : 0];
  if (T[f.name]) return sample(T[f.name], j);
  const p = { ...(two ? BG : HS) };
  if (f.name === 'idle' && !two) {
    const b = sin(a), b1 = sin(a - 0.8), b2 = sin(a - 1.7), b3 = sin(a - 2.6);
    p.sk = R(b * 1.2); p.S = [2 + R(b * 1.4), -44 - (b1 > 0.4 ? 1 : 0)]; p.ch += b1 * 3; p.wa += b1 * 4; p.N = [146 + b2 * 4, 100 + b2 * 6, 66 + b3 * 8]; p.F = [174 + b1 * 4, 140 + b2 * 5, 112 + b3 * 8];
    p.ho = [0, b2 > 0.5 ? -1 : 0]; p.pl = b3 * 1.6; p.hN = [p.sk, -25]; const g = [0, 0, -2, 4, 3, 1, 0, 0][j]; p.hF = at(p.S, -20, -2 + g); p.N[2] += [-6, -12, -5, 0, 0, 2, 12, 6][j];   // the palm gives as it catches and throws; so does the foot
    p.L = cascade(j);
  } else if (f.walk && !two) {
    const c = j % 8, w = (c / 8) * 2 * PI, air = c > 4;
    p.hN = [HOPX[c], top(HOPX[c]) - HOPY[c]]; p.S = [1 + R(HOPX[c] * 0.45), -44 + [2, 1, 0, 0, 1, -2, -4, -2][c]];
    p.ch += [8, 4, 0, -3, -6, -4, 2, 7][c]; p.wa += [-6, -2, 2, 4, 6, 2, -4, -8][c];
    p.N = [146 + sin(w - 0.6) * 9, 100 + sin(w - 1.2) * 13, 66 + sin(w - 1.9) * 16]; p.F = [174 - sin(w - 0.4) * 9, 140 - sin(w - 1) * 13, 112 - sin(w - 1.7) * 16];
    p.hF = at(p.S, -20, -2 + [0, 0, -2, 4, 3, 1, 0, 0][c]); p.N[2] += [-6, -12, -5, 0, 0, 2, 12, 6][c]; p.ho = [0, [1, 1, 0, 0, 0, -1, -1, 0][c]]; p.pl = [-1, -2, -3, -2, -1, 0, 2, 1][c]; p.hd = 'level';
    p.L = cascade(c);
  } else if (f.name === 'idle') {
    const b = sin(a), b1 = sin(a - 0.8), b2 = sin(a - 1.7), b3 = sin(a - 2.6);
    p.S = [12, -20 - (b > 0.4 ? 1 : 0)]; p.ch += b1 * 3; p.wa += b1 * 3; p.N = [180 + b1 * 3, 168 + b2 * 5, 146 + b3 * 9]; p.ho = [0, b2 > 0.4 ? 1 : 0]; p.pl = b3 * 1.6;
  } else if (f.walk) {
    // three points on the floor, one of them always moving: near hand, foot, far hand
    const g = (o) => { const q = (j + o) % 8; return q < 6 ? [7.5 - 3 * q, 0] : q === 6 ? [-3, 4] : [3, 3]; }, w = ((j % 8) / 8) * 2 * PI, u = g(0), v = g(3), h = g(5);
    p.hN = [7 + u[0], -3 - u[1]]; p.fF = [-12 + v[0], -v[1]]; p.hF = [14 + h[0], -3 - h[1]]; p.S = [12 + R(sin(w + 2) * 1.6), -18 - (cos(w * 2 - 1) > 0.2 ? 1 : 0)];
    p.ch += sin(w) * 5; p.wa += sin(w - 0.8) * 6; p.N = [178 + sin(w - 0.4) * 9, 164 + sin(w - 1.1) * 13, 144 + sin(w - 1.8) * 16]; p.ho = [0, sin(w - 1) > 0.4 ? 1 : 0]; p.pl = sin(w * 2 - 1) * 2;
  }
  return p;
}

// ---------------------------------------------------------------- the parts
// the moon on black satin: the upper and the outward edge of a limb goes to cold blue, and it reads against a dark room
function moon(L, far) {
  const b = L.bounds(); if (!b) return; const src = L.d.slice(), g = (x, y) => (L.in(x, y) ? src[y * L.w + x] : 0);
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { const i = SAT.indexOf(g(x, y)); if (i < 0) continue; const up = !g(x, y - 1), lf = !g(x - 1, y); if (up) L.px(x, y, SAT[far ? min(4, max(i + 1, 4)) : min(6, max(i + 1, 5))]); else if (lf) L.px(x, y, SAT[far ? min(3, i + 1) : min(5, max(i + 1, 4))]); }
}
// a bare arm in the lamplight: deltoid, the cut between biceps and triceps, a corded forearm, a band of crape at the wrist
function arm(st, A, far, grip) {
  const Rp = far ? SKINF : SKIN, fl = grip[0] === '-', H = (far ? HANDF : HAND)[fl ? grip.slice(1) : grip];
  st.part((L) => {
    st.limb(L, A.s, A.e, 2.8, 2, Rp, { belly: 0.24, at: 0.36, base: 0.6, contrast: 0.55 });
    const Q = st.limb(L, A.e, A.w, 2.3, 1.5, Rp, { belly: 0.34, at: 0.26, base: 0.6, contrast: 0.55 });
    const P0 = st.P(A.s), J = joint(P0, angOf(P0, st.P(A.e)), 3), c0 = J.at(4, 0.4), c1 = J.at(8, 0.4); L.line(c0[0], c0[1], c1[0], c1[1], Rp[1]);   // the cut of the triceps
    for (const s of [Q.n - 2.4, Q.n - 1.2]) { const a = Q.J.at(s, -1.8), b = Q.J.at(s, 1.8); L.line(a[0], a[1], b[0], b[1], far ? SAT[1] : SAT[2]); }
    st.stamp(L, H.img, H.pivot, A.w, fl);
  }, { sep: SKIN[0] });
}
// a bone of tarnished silver sewn down a limb: a slim shaft and two knuckled ends
function bone(L, J, s0, s1, w, Rp) {
  const pr = [[s0, w * 0.8], [s0 + 1.4, w * 1.6], [s0 + 3, w * 0.7], [s1 - 3, w * 0.7], [s1 - 1.4, w * 1.6], [s1, w * 0.8]];
  sculpt(L, J.pts([...pr.map(([s, h]) => [s, -h]), ...pr.slice().reverse().map(([s, h]) => [s, h])]), Rp, { bevel: 1.4, base: 0.62, contrast: 0.4 });
}
function leg(st, G, far, sd) {
  const Rp = far ? SATF : SAT, B = far ? SILF : SIL;
  st.part((L) => {
    const T = st.limb(L, G.h, G.k, 4.3, 2.8, Rp, { belly: 0.2, at: 0.34, base: 0.42, contrast: 0.5 }), S = st.limb(L, G.k, G.n, 2.8, 1.7, Rp, { belly: 0.36, at: 0.28, base: 0.42, contrast: 0.5 });
    moon(L, far);
    bone(L, T.J, 2, T.n - 1, 0.85, B); bone(L, S.J, 1.6, S.n - 1, 0.8, B);
    if (G.flat) st.stamp(L, far ? FLATF : FLAT, [2, 4], [G.flat[0], G.flat[1] - 1], sd > 0);
    else {
      const F = joint(st.P(G.n), G.a[2], 6);
      sculpt(L, F.pts([[-1.4, -1.6], [1, -2.2], [4, -1.9], [7, -1.2], [8.6, -0.2], [8.2, 0.8], [5, 1.2], [2, 1.9], [-1.4, 1.8]]), far ? dim(RED, 1) : RED, { bevel: 1.6, base: 0.62, contrast: 0.5 });
      const a = F.at(-0.6, -2), b = F.at(-0.6, 2); L.line(a[0], a[1], b[0], b[1], far ? RED[1] : RED[2]);
    }
  }, { sep: SAT[0] });
}
// the trunk: the cage of the ribs, the waist drawn in, the hips; a sash of crimson about it
function trunk(st, sk, p) {
  const sd = p.sd, k = CH / 11, Jc = joint(st.P(sk.S), p.ch, 3), Jw = joint(st.P(sk.mid), p.wa, 3), q = (l) => l.map(([s, t]) => [s * k, t * sd]);
  st.part((L) => {
    sculpt(L, Jw.pts(q([[-3, -4.6], [3, -3.6], [8, -4.8], [12, -5.2], [14.5, -3], [14.5, 2], [12, 4.2], [6, 3.6], [-1, 5.2], [-3, 4]])), SAT, { bevel: 2.6, base: 0.4, contrast: 0.4 });
    const M = sculpt(L, Jc.pts(q([[-3, -1.5], [-1.5, -4.6], [3, -5.4], [8, -5], [12, -4.2], [12.4, 3.4], [9, 6.4], [4, 7.2], [-0.5, 5.8], [-3, 2.6]])), SAT, { bevel: 2.4, base: 0.32, contrast: 0.4 });
    moon(L, false);
    // the ribs, sewn in silver: a breastbone one px wide, and four that curve away off it to the back, each shorter than the last
    const cut = (l, c) => { for (let n = 0; n + 1 < l.length; n++) { const A = l[n], B = l[n + 1], m = max(1, ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1])))); for (let i = 0; i <= m; i++) { const x = R(lerp(A[0], B[0], i / m)), y = R(lerp(A[1], B[1], i / m)); if (M.a(x, y)) L.px(x, y, c(n)); } } };
    const T4 = (l) => q(l).map(([s, t]) => Jc.at(s, t));
    for (let i = 0; i < 4; i++) { const s0 = 1.4 + i * 3.4, e = [-4.4, -3.6, -1.8, 0.4][i]; cut(T4([[s0, 3], [s0 - 1.3, lerp(3, e, 0.45)], [s0 - 0.6, lerp(3, e, 0.8)], [s0 + 0.9, e]]), (n) => SIL[n ? 2 : 3]); if (i < 3) cut(T4([[s0, 3], [s0 - 0.6, 5.4 - i * 0.4]]), () => SIL[2]); }
    cut(T4([[0, 3], [8.6, 3]]), () => SIL[3]);
    sculpt(L, Jw.pts(q([[7.4, -4], [9.6, -4.4], [12, -3], [11.4, 0], [12, 2.4], [9.6, 2.8], [8.8, 0]])), SIL, { bevel: 1.2, base: 0.55, contrast: 0.45 });   // the haunch bone
  }, { sep: SAT[0] });
  st.part((L) => { const c = q([[1.4, -4.6], [4.6, -5.2], [6.4, 0], [5.6, 5], [3, 5], [3, 0]]); sculpt(L, Jw.pts(c), RED, { bevel: 1.4, base: 0.52, contrast: 0.6 }); const a = Jw.at(2.8, 3 * sd), b = Jw.at(3.5, -3 * sd); L.line(a[0], a[1], b[0], b[1], RED[1]); });
  return { Jc, Jw };
}
function head(st, sk, p) {
  const fl = p.hd[0] === '-', H = HEAD[p.hd.replace('-', '')], m = fl ? -1 : 1, c = at(sk.nk, (H.crown[0] - H.pivot[0]) * m, H.crown[1] - H.pivot[1]), low = H.pl === 'down';
  // the neck, and the folds of the skin at the nape where the head is bent back on it
  st.part((L) => {
    const b = at(sk.nk, m * (low ? 2 : 1), low ? 1 : 0), N = st.limb(L, at(sk.S, 0, 0), b, 3, 2.6, SKIN, { belly: 0.05, base: 0.5 }), side = p.sd > 0 ? -1 : 1;
    if (/level|under/.test(p.hd) && !fl) for (const s of [0.2, 0.52, 0.84]) { const a = N.J.at(N.n * s, side * 0.2), e = N.J.at(N.n * s + 0.8, side * 3); L.line(a[0], a[1], e[0], e[1], SKIN[1]); }
  }, { sep: SKIN[0] });
  // how the plumes go: as the head has them, or (pk) laid back by the wind of his going
  const pl = p.pk && H.pl === 'up' ? p.pk : H.pl, P = PLUME[pl === 'front' ? 'back' : pl], side = pl === 'back' || pl === 'front' || pl === 'lie', pf = (pl === 'front') !== fl && side;
  st.part((L) => {
    const o = st.P(at(c, side ? (pf ? 1 : -1) : 0, low ? 1 : side ? 0 : -1)).map(R), dn = fl && !side ? -1 : 1;
    P.g.forEach((r, y) => { const far = side ? 0 : abs(y - P.pivot[1]) / 10, dx = R(p.pl * far); for (let x = 0; x < r.length; x++) if (r[x] !== '.') { const u = x - P.pivot[0], dy = side ? R((p.pl * abs(u)) / 11) : 0; L.px(o[0] + (side ? (pf ? -u : u) : u * dn) + dx, o[1] + y - P.pivot[1] + dy, PLP[r[x]]); } });
  }, { sep: SAT[0] });
  st.part((L) => { const q = st.P(c).map(R); if (side) { L.rect(q[0] - 1, q[1] - 2, 3, 4, SIL[1]); L.rect(q[0] - 1, q[1] - 2, 1, 4, SIL[3]); L.rect(q[0], q[1] - 1, 1, 2, RED[4]); } else { L.rect(q[0] - 2, q[1] - 1, 4, 3, SIL[1]); L.rect(q[0] - 2, q[1] - 1, 4, 1, SIL[3]); L.rect(q[0] - 1, q[1], 2, 1, RED[4]); } });
  st.part((L) => { st.stamp(L, H.img, H.pivot, sk.nk, fl); }, { sep: SAT[0] });
  return at(sk.nk, (H.eye[0] - H.pivot[0]) * m, H.eye[1] - H.pivot[1]);
}

// ---- the giant's skull: its outline and its features in its own frame (x forward, y down, from its middle), turned with it;
// the light on it does not turn
const CRAN = [[-11, -1], [-10.4, -5], [-8, -8.4], [-4, -10.6], [1, -11], [5.6, -9.4], [8.4, -6.4], [9, -3.4], [10.4, -1.4], [9.6, 1], [11, 4], [10, 5.4], [10.4, 8.6], [8.6, 10.4], [2.4, 10.6], [0, 8.4], [-3, 8.6], [-5.6, 9.6], [-8, 7.6], [-10, 4]];
function great(st, x, roll) {
  const q = ((R(roll / 15) * 15) % 360 + 360) % 360, J = joint(st.P([x, -BR]), 90 - q, 1), PT = (l) => J.pts(l);
  st.part((L) => {
    const M = sculpt(L, PT(CRAN), OSS, { bevel: 7, base: 0.58, contrast: 0.46, dome: 0.16 });
    const dark = (l, c2) => L.poly(PT(l), (px, py) => (M.a(px, py) ? c2 : 0)), cut = (l, c2) => { for (let i = 0; i + 1 < l.length; i++) { const a = J.at(...l[i]), b = J.at(...l[i + 1]), m = max(1, ceil(max(abs(b[0] - a[0]), abs(b[1] - a[1])))); for (let n = 0; n <= m; n++) { const X = R(lerp(a[0], b[0], n / m)), Y = R(lerp(a[1], b[1], n / m)); if (M.a(X, Y)) L.px(X, Y, c2); } } };
    dark([[-6, 0], [-3.6, -2.6], [-0.6, -1.6], [0.4, 2], [0.4, 4], [-4, 4]], OSS[3]);                             // the hollow of the temple
    dark([[-5, 3.6], [1, 3.4], [7, 4.4], [6, 6], [1, 5.6], [-4.6, 5.6]], OSS[6]);                                  // the cheekbone, lit
    dark([[-4.6, 5.6], [1, 5.6], [5, 6.4], [3, 7.6], [-3, 7.4]], OSS[2]);
    dark([[1.4, -4.6], [6, -5.6], [8.8, -4], [8.4, -2.8], [5, -3.8], [1.4, -2.8]], OSS[6]);                       // the brow
    dark([[2.6, -3], [5.4, -3.8], [7.8, -2.6], [8, 0.4], [6.4, 2.8], [3.6, 3], [1.6, 1.2], [1.4, -1.4]], OSS[1]);  // the socket
    dark([[3, -2.4], [5.6, -3], [7, -1.8], [6.8, 0.2], [5.4, 1.8], [3.4, 1.8], [2.2, 0.4]], OSS[0]);
    dark([[8.8, 0.8], [11, 4.4], [8.6, 5], [7.8, 3.6]], OSS[0]);                                                   // the nose
    dark([[1.6, 7.4], [10.6, 7], [10.4, 10.8], [2.4, 11]], OSS[6]);                                                // the teeth
    for (const t of [3.2, 5.2, 7.2, 9]) cut([[t, 7.6], [t, 11]], OSS[1]);
    cut([[1.4, 7.2], [10, 6.8]], OSS[3]);
    cut([[-1, -11], [-2, -9], [-1, -7], [-3, -5.4], [-2.4, -3]], OSS[2]); cut([[-10, -3], [-8, -3.4], [-6.6, -1.6]], OSS[2]);   // its seams
  });
}
const front = (st, x, turning) => st.part((L) => st.stamp(L, turning ? GTURN : GFRONT, [11, 21], [x, -1]));

// ---- the lanterns. v: how it is moving (px a key): the flame lags, and streams out behind it
function lamp(st, [x, y, out], v, lick, tilt, seated) {
  const held = seated || abs(v[0]) + abs(v[1]) < 5, t = tilt || (held ? 'level' : v[0] > 3 ? 'back' : v[0] < -3 ? 'fore' : 'level'), K = (out ? LAMPX : LAMP)[t], q = [R(x), R(y)], w = at(q, K.wick[0] - K.pivot[0], K.wick[1] - K.pivot[1]);
  const m = seated ? 9 : 6, fk = v[0] > m ? 'left' : v[0] < -m ? 'right' : v[1] > 7 ? 'tall' : 'up', S = FLAME[fk], g = S.g[lick % S.g.length];
  st.part((L) => { if (!out && t !== 'over') st.stamp(L, g, S.foot, at(w, 0, 0)); st.stamp(L, K.img, K.pivot, q); }, { sep: SAT[0], sepAll: true });
  return out ? null : at(w, 0, -3);
}
// a wisp off a wick that has just gone out
const wisp = (st, x, y, n) => st.part((L) => { const c = st.P([x, y]).map(R); for (const [dx, dy, w] of [[[0, 0, 2], [1, -3, 2], [0, -6, 3]], [[1, -4, 2], [2, -8, 3]], [[2, -10, 2]]][min(2, n)]) L.rect(c[0] + dx, c[1] + dy, w, 2, PLU[dy < -5 ? 2 : 3]); });

// ---- the trapeze: two ropes out of the dark and a bar between them, seen from the end of it. Their upper ends are cut at
// ROPE px over the floor: the game draws them on from there (the points tpN, tpF and the bar)
const ROPE = -152, HANG = -430;
function ropes(st, B) {
  const top = (dx, dy) => { const y0 = B[1] + dy, t = (y0 - ROPE) / (y0 - HANG); return [lerp(B[0] + dx, 0, t), ROPE]; }, tN = top(3, 1), tF = top(-3, -1);
  for (const [dx, dy, tp, near] of [[-3, -1, tF, 0], [3, 1, tN, 1]]) if (B[1] + dy > ROPE + 2) st.part((L) => { const n = R(B[1] + dy - ROPE); for (let i = 0; i <= n; i++) { const c = st.P([lerp(tp[0], B[0] + dx, i / n), ROPE + i]).map(R), q = floor((c[1] + 400) / 2) % 3; L.px(c[0], c[1], HEMP[near ? [5, 4, 3][q] : [3, 3, 2][q]]); L.px(c[0] + 1, c[1], HEMP[near ? [4, 3, 2][q] : [2, 2, 1][q]]); } });
  st.part((L) => { const a = st.P(at(B, -5, -2)).map(R); for (let i = 0; i < 11; i++) { const y = a[1] + R(i * 0.4); L.px(a[0] + i, y, SIL[i > 8 || i < 2 ? 4 : 3]); L.px(a[0] + i, y + 1, SIL[1]); } }, { sep: SAT[0] });
  return { tpN: tN, tpF: tF, brN: at(B, 3, 1), brF: at(B, -3, -1) };
}

// ---------------------------------------------------------------- a key
const rollAt = (f, p) => { const x = (p.sk || 0) + (f.walk ? 3 * f.j : ADV[f.name] && !(f.name === 'cortege' && f.second) ? total(f.name, f.j) : 0); return (x / BR) * (180 / PI); };
const keep = (c) => KEEP.has(c);
export function draw(k, f) {
  if (f.second && ADV[f.name + '2']) f.adv = ADV[f.name + '2'][f.j];   // his second form's own steps: the guard's are all in the shove off his hands, the wheel rolls on past where it struck
  const st = stage(k, f), p = poseOf(f), sk = solve(p), w = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], nm = f.name, j = f.j, fl = [];
  // the key before (round a loop): what the lanterns and the limbs are moving from
  const loop = nm === 'idle' || f.walk ? 8 : 0, pj = loop ? (j % 8 + 7) % 8 : j - 1, q0 = pj < 0 ? p : poseOf({ ...f, j: pj, a: (pj * 2 * PI) / (loop && f.walk ? 24 : 8) }), s0 = solve(q0), dx0 = (f.adv || 0) * (loop ? 0 : 1);
  const L1 = p.L.map((l) => seat(l, p, sk)), L0 = q0.L.map((l) => seat(l, q0, s0)), prevL = loop && j % 8 === 0 ? [L0[2], L0[0], L0[1]] : L0;
  let an = {}, body, hits = null;
  if (p.bar) Object.assign(an, ropes(st, p.bar));
  if (p.sk !== null) { if (nm === 'death' && j >= 13) front(st, p.sk, j === 13); else great(st, p.sk, rollAt(f, p)); }
  arm(st, sk.aF, true, p.gF);
  leg(st, sk.lF, true, p.sd);
  const J = trunk(st, sk, p);
  leg(st, sk.lN, false, p.sd);
  const eye = head(st, sk, p);
  arm(st, sk.aN, false, p.gN);
  if (p.sd < 0 && /^level/.test(p.hd) && cos((p.ch * PI) / 180) < -0.35) {   // his head bent right back on an upside-down neck: the folds of the nape
    const I = st.frame.img, n = st.P(sk.nk).map(R), ok = (x, y) => SKIN.indexOf(I.get(x, y)) > 1;
    for (const l of [[[-6, 0], [-6, 1], [-5, 2]], [[-4, -1], [-4, 0], [-3, 1], [-3, 2]], [[-2, -2], [-2, -1], [-1, 0], [-1, 1]]]) for (const [x, y] of l) { if (ok(n[0] + x, n[1] + y)) I.px(n[0] + x, n[1] + y, SKIN[1]); if (ok(n[0] + x + 1, n[1] + y)) I.px(n[0] + x + 1, n[1] + y, SKIN[4]); }
  }
  // ---- the blows: each smear lies on the way its thing has come, and the blow along it
  const path = (c, a, b, n = 10) => { let a0 = angOf(c, a), a1 = near(a0, angOf(c, b)); const r0 = Math.hypot(a[0] - c[0], a[1] - c[1]), r1 = Math.hypot(b[0] - c[0], b[1] - c[1]); return Array.from({ length: n + 1 }, (_, i) => add(c, dir(lerp(a0, a1, i / n)), lerp(r0, r1, i / n))); };
  if (nm === 'juggle' && f.live) {
    if (j === 6) { const P = path(sk.hip, at(s0.lN.t, 0, 0), sk.lN.t, 14).slice(f.second ? 8 : 6), z = P.length - 1; st.under((L) => smear(L, P.map(st.P), 4.5, LEGSMEAR, { side: -1, hard: true })); st.hit(P[1], P[z >> 1], 4); st.hit(P[z >> 1], P[z], 4); st.hit(mix(sk.lN.k, sk.lN.n, 0.5), at(sk.lN.t, -1, 0), 5); }
    else st.hit(mix(sk.lN.k, sk.lN.n, 0.5), at(sk.lN.t, -1, 0), 5);
    st.aim(sk.lN.t);
  } else if (nm === 'juggle') st.aim(j < 5 && L1[2] ? at(L1[2], 0, -4) : sk.lN.t);
  else if (nm === 'bowl') st.aim(f.second ? (j < 6 ? at(L1[2] || p.hN, 0, -4) : [16, -6]) : j < 6 ? eye : [12, -11]);
  else if (nm === 'trapeze' && f.live) {
    // the lantern in his near hand draws an arc of fire after it, before his body and up to the lantern itself
    const a = L1[2];
    if (j === 6) { const q0 = at(L0[2], -dx0, -2), P = path([p.bar[0], p.bar[1] + 14], q0, at(a, -2, -3), 16).slice(5), z = P.length - 1; st.part((L) => smear(L, P.map(st.P), 5, FIRESMEAR, { side: 1, hard: true })); st.hit(P[1], P[z], 4); }
    st.hit(mix(sk.aN.e, sk.aN.w, 0.6), at(a, 0, -4), 5); cutTo(st, f, { top: -62, near: 12, far: 51 });   // (the near hand's lantern; the other hangs higher than a jump may be caught)
    st.aim(at(a, 0, -4));
  } else if (nm === 'trapeze') st.aim(j < 6 && L1[2] ? at(L1[2], 0, -4) : eye);
  else if (nm === 'cortege' && f.live) {
    if (!f.second) { const x = p.sk; st.hit([x - 2, -11], [x + 1, -11], 10); st.aim([x + 6, -11]); }
    else { const P = Array.from({ length: 9 }, (_, i) => add([0, -16], dir((j === 6 ? 290 : 214) - i * 12), 19)); st.under((L) => smear(L, P.map(st.P), 4.5, LEGSMEAR, { side: -1, hard: true })); st.hit([-9, -15], [2, -15], 11); st.aim([10, -15]); }
  } else st.aim(eye);
  // ---- the lanterns, over everything; one that has just gone out smokes
  const live = nm === 'cortege' && f.second && (j === 3 || j === 4); if (live) L1.forEach((l, i) => { an['lt' + i] = l; });   // these the game draws, tick by tick
  L1.forEach((l, i) => {
    if (!l) return; const o = prevL[i], v = o ? [l[0] - o[0] + (loop ? 0 : dx0 * 0.5), l[1] - o[1]] : [0, 12], res = nm === 'death' && (l[1] > -13 || l[2]);
    const gone = l[2] === 'out', c = lamp(st, l, res ? [0, 0] : v, j + i, nm === 'death' && gone && i === 2 ? 'back' : nm === 'death' && gone && i === 1 ? 'fore' : undefined, typeof p.L[i] === 'string');
    if (c) { if (!live) fl.push(c); } else if (nm === 'death') { let n = 0; const T = FILLED[f.second ? 1 : 0].death; while (n < 4 && sample(T, j - n - 1).L[i]?.[2] === 'out') n++; if (n < 2) wisp(st, l[0], l[1] - 11, n); }
  });
  const ys = [sk.S, sk.mid, sk.hip, sk.nk, sk.lN.k, sk.lF.k], x0 = min(...ys.map((q) => q[0])) - 4, x1 = max(...ys.map((q) => q[0]), sk.nk[0] + (p.hd[0] === '-' ? 0 : 7)) + 3, y0 = min(...ys.map((q) => q[1]), sk.lN.n[1], sk.lF.n[1]) - 3, low = p.sk !== null && abs(p.sk) < 14 ? 0 : min(0, max(sk.aN.w[1] + 4, sk.aF.w[1] + 4, sk.lN.t[1], sk.lF.t[1], sk.S[1] + 8));
  body = [max(-30, x0), max(-88, y0), min(46, x1 - x0), max(9, low - max(-88, y0))];
  const palmF = at(sk.aF.w, 0, 1), sash = w(J.Jw.at(3, -4.4 * p.sd));
  Object.assign(an, { wrF: palmF, wrN: at(sk.aN.w, 0, -1), anN: sk.lN.n, sash, eye, great: p.sk === null ? [0, 99] : [p.sk, -BR] });
  return st.done({ body, anch: an, fl, keep });
}

// ---------------------------------------------------------------- what he throws, and what the game draws for him
export function props(atlas, k) {
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint, oy = 0) => { const st = stage(k, { live: 0 }); paint(st); const d = st.done({ keep }), I = d.F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = PAL.INK; atlas.add(name, I, { ox: d.F.ox, oy: d.F.oy + oy }); };
  // a lantern in flight, turning over, its fire behind it
  ['back', 'over', 'fore', 'level'].forEach((t, i) => frame('shot' + i, (st) => lamp(st, [0, -40], t === 'level' ? [0, 0] : [9, 0], i, t), -44));
  // a lantern going straight up and straight down (his wheel's tell), its flame's four licks
  for (let i = 0; i < 4; i++) frame('lamp' + i, (st) => lamp(st, [0, -40], [0, 0], i), -40);
  // the skull at each of its twenty-four turns, and come to rest, facing us
  for (let i = 0; i < 24; i++) frame('great' + i, (st) => great(st, 0, i * 15)); frame('greatT', (st) => front(st, 0, true)); frame('greatF', (st) => front(st, 0));
}
