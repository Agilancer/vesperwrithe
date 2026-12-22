// The False Door (Black Procession 16, the Castle Keep). A way through that never went anywhere: it stands by itself in
// the middle of the floor with the piece of wall it tore out of the keep still on its back, a lantern lit over it and a
// strip of the castle's red carpet laid out over the sill. The oak has been broken across the middle, and the ends of the
// boards are its teeth; the carpet is its tongue; something looks out through the bars of the judas window. The jambs are
// a pair of stone arms. Two forms: the door, rooted and nearly shut; and the door up on its lion's feet.
// Faces us, going right; soles on y = 0. Painted on the redo stage (_stage.mjs) with the forge; the hands, the feet, the
// lantern, the eyes and the ironwork are hand-pixelled grids; nothing is turned or scaled as a bitmap.
import { stage, joint, sculpt, smear, arc, trim, engrave, crack, angOf, ikp, add, sub, dir, len, at, mix, dim, grid, clamp, lerp, hash, Img, ON, INK, R, sin, cos, abs, min, max, floor, PI, PAL, LIGHT } from './_stage.mjs';
import { ribbon, clipBelow } from '../../../rig.mjs';
import { rim, despeckle } from '../../../bosses/_forge.mjs';
import { lungeFoot } from '../timing.mjs';

const { FOES_DEAD: D, FOES_GARRISON: GA, FOES_BEASTS: Z, BOSSES_2: B2, GORE, PHOBOS: PH, ENV, ARMS } = PAL;
const ST = ENV.marble, MARBLE = ST;                                                               // the marble its arms are cut from
const FR = ENV.hall.slice(1);                                                        // the frame, its capitals, its sill and its carving: the Keep's own rose stone
const WL = ENV.hall;                                                                 // ... and the wall it brought with it, a step darker (see block)
const OAK = [ENV.wood[0], ENV.wood[1], ENV.wood[2], ENV.wood[3], ENV.wood[4], ENV.wood[5]];
const RAW = [GA.birch[2], GA.birch[3], GA.birch[4], GA.birch[5], D.bone[4], D.bone[5]];   // the broken ends of the boards: raw oak to bone
const IR = PH.plate, AU = ENV.gold, RUG = ENV.carpet, FL = ENV.flame, MAR = D.marrow;
const GUT = [MAR[0], MAR[1], GORE.blood[1], MAR[3], PH.blood[3], PH.blood[4]];        // the way in
const KEEP = new Set([FL[3], FL[4], FL[5], D.bone[5], AU[5]]);

const LEG = {
  0: ST[0], 1: ST[1], 2: ST[2], 3: ST[3], 4: ST[4], 5: ST[5], 6: ST[6], 7: ST[7],     // stone
  a: IR[0], b: IR[1], c: IR[2], d: IR[3], e: IR[4], f: IR[5], g: IR[6],              // iron
  R: FL[0], r: FL[1], o: FL[2], y: FL[3], w: FL[4], W: FL[5],                        // fire
  K: MAR[0], k: MAR[1],
  A: AU[1], B: AU[2], C: AU[3], E: AU[4],
};
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal = LEG) => ({ ...o, img: grid(rows(o.px), pal) });
const ROSE = Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((i) => [i, ENV.hall[i]]));      // digits, in the frame's stone
// a hand-pixelled piece of the marble, n steps down its ramp
const inShade = (g, n) => { if (!n) return g; const i = Img.from(g.img); for (let q = 0; q < i.d.length; q++) { const t = ST.indexOf(i.d[q]); if (t > 0) i.d[q] = ST[max(0, t - n)]; } return { ...g, img: i }; };

// ---------------------------------------------------------------- hand-pixelled parts
// its hands: stone, a hand cut by a mason who gave it a joint too many. pivot: the wrist. L the one on our left (in the
// light), R the other
const FIST = {
  L: mk({ pivot: [6, 0], px: `
    ...566543...
    ..46665432..
    .4567654432.
    456666554321
    567556455343
    662551441331
    651541431321
    651540430320
    640530420210
    530420310200` }),
  R: mk({ pivot: [6, 0], px: `
    ...455432...
    ..45554321..
    .4565543321.
    355655443321
    456445344232
    551440330221
    541430330210
    541430320210
    530420310200
    420310210100` }),
};
// ... taking hold of an edge from below (the fingers up over it) and from above (hooked down over it)
const GRIP = {
  up: mk({ pivot: [5, 11], px: `
    ..56.55.44..
    .565.54.43.3
    .651551441.4
    .651541431.3
    6641541431.3
    665155144132
    566655554432
    456666554431
    .4566655432.
    ..45665432..
    ...566543...
    ...455432...` }),
  down: mk({ pivot: [6, 0], px: `
    ...455432...
    ..56665432..
    .5667655432.
    566676654432
    771661551441
    761651541431
    651650540430
    650540540430
    540540430320
    .4..4..3..2.` }),
};
// ... flung out at somebody, the fingers going first (pivot: the wrist, at our left), and shut on what it has caught
const CLAW = mk({ pivot: [0, 6], px: `
  ....566.........
  ..5665566.......
  .56654.4566.....
  .5654565.4554...
  566655456...43..
  6666554.4566....
  66665566..4555..
  5665544566...43.
  5665565.4455....
  466554556..443..
  .44554.455...3..
  ..3443...44.....
  ..........3.....` });
// ... and flung wide, the palm to us (pivot: the wrist, below)
const REACH = mk({ pivot: [8, 14], px: `
  ......55...44....
  ..55..66..554....
  ..66..66..544..4.
  ..665.66..54..44.
  ...66.65.554.443.
  5..666655544443..
  65..56665554443..
  .65.55665554433..
  .5665566555443...
  ..566566555443...
  ...56655554433...
  ....566555443....
  .....56554443....
  .....45554432....` });
const CLENCH = mk({ pivot: [6, 11], px: `
  ..566.55.44...
  .56655544443..
  .5665155144332
  56651651441332
  56651651441331
  66655665544331
  .7766665544332
  .5667765544321
  ..5555665432..
  ...45565432...
  ....455432....` });
// what hangs at the back of the throat: the bell the castle hangs everywhere
const BELL = grid(['..CB..', '.ECBA.', '.ECBA.', 'EECBBA', 'CBBAAA', '..B...'], LEG);
// a lion's foot, as under a throne: toes to the front
const PAW = mk({ pivot: [6, 0], px: `
  ...455432...
  ..45665432..
  .4566654332.
  456655544322
  771661551441
  761651541431
  651650540430
  540540430320
  76.76.65.54.` });
// the lantern: a watchman's, iron, and what burns in it (0 low, 1 up, 2 the lure thrown away: red). pivot: its ring
const LAMP = [0, 1, 2].map((i) => mk({ pivot: [5, 0], px: [`
  ....ddd....
  ....d.c....
  .....d.....
  ...cefdc...
  ..defeddcb.
  .cbbbbbbba.
  ..dRrorRb..
  ..droyorb..
  ..droyyrb..
  ..droworb..
  ..drywyrb..
  ..droyorb..
  .cefeddcba.
  ..bcddcba..
  ....bcb....`, `
  ....ddd....
  ....d.c....
  .....d.....
  ...cefdc...
  ..defeddcb.
  .cbbbbbbba.
  ..droyorb..
  ..droywrb..
  ..dowwyrb..
  ..dywWyob..
  ..dywWwob..
  ..doywyrb..
  .cefeddcba.
  ..bcddcba..
  ....bcb....`, `
  ....ddd....
  ....d.c....
  .....d.....
  ...cefdc...
  ..defeddcb.
  .cbbbbbbba.
  ..dowwyob..
  ..dywWwyb..
  ..dwWWWwb..
  ..dwWWWyb..
  ..dywWwyb..
  ..doywyob..
  .cefeddcba.
  ..bcddcba..
  ....bcb....`][i] }));
// ... and where it came to rest, on its side and out
LAMP.push(mk({ pivot: [3, -7], px: `
  .......c.f.c...
  ddd.cedcdcdced.
  d.dcfe.b...bfe.
  .d.eed.bRR.bed.
  ..ddbb.a.R.abcb
  ...cbb.a...abb.
  ....ba.bbabbba.
  .......a...a...` }));
// what is behind the bars: the dark, and in it two eyes, very small and very bright, that are not quite level. `pass` is what
// is seen of it once in a long while when it is shut
const EYES = {
  pass: grid(['....kkkk......', '...kkkkkk.....', '...kRrkkk.....', '...kkkkkkk....', '....kkkkkk....'], LEG),
  low: grid(['..............', '..............', '....yw........', '.........wy...', '..............'], LEG),
  open: grid(['..............', '....RR........', '...RywR..RR...', '....RR..RywR..', '.........RR...'], LEG),
  wide: grid(['....rr........', '...rwwr..rr...', '...ywWy.rwwr..', '....rr..ywWy..', '.........rr...'], LEG),
  hurt: grid(['..............', '...y..........', '....yr...ry...', '...y......y...', '..............'], LEG),
};
// ---- the crest: every piece set by hand at each angle it is seen at (13, 25 and 45 degrees each way, and lying), the lamp
// always at the upper left. (Which one: `crestAt`)
// a leaf hooked off the back of the arch, going up it to the left (and, `R`, down it on the right)
const CROCK = { L: { '0': mk({ pivot: [5, 4], px: `
  .565..
  56554.
  5.4554
  ..3443
  ...332` }, ROSE), '-84': mk({ pivot: [4,1], px: `
  ...665
  ..6654
  .65443
  6543..
  643...
  554...
  .544..` }, ROSE), '-45': mk({ pivot: [5,1], px: `
  .666665
  6555554
  5433443
  53.....
  44.....` }, ROSE), '-25': mk({ pivot: [6,2], px: `
  .66666..
  .6455555
  64334454
  45...443` }, ROSE), '-13': mk({ pivot: [6,3], px: `
  ..66....
  .65555..
  64345555
  .5..4454
  .....443` }, ROSE), '13': mk({ pivot: [5,4], px: `
  .665...
  644555.
  53.555.
  ...5554
  ....554
  ....443` }, ROSE), '25': mk({ pivot: [4,5], px: `
  .665..
  5555..
  43555.
  ..5544
  ...554
  ...554
  ...443` }, ROSE), '45': mk({ pivot: [3,5], px: `
  6555.
  43454
  ..654
  ..654
  ..654
  ..654
  ..443` }, ROSE) }, R: { '0': mk({ pivot: [0, 4], px: `
  ..454.
  .34443
  3433.2
  2332..
  122...` }, ROSE), '-84': mk({ pivot: [2,5], px: `
  .5554.
  .4434.
  543.42
  543...
  4443..
  .443..
  .332..` }, ROSE), '-45': mk({ pivot: [1,4], px: `
  ..555.
  .54344
  543233
  543.53
  543...
  332...` }, ROSE), '-25': mk({ pivot: [1,3], px: `
  ..5554.
  .544344
  5532353
  542.542
  332..2.` }, ROSE), '-13': mk({ pivot: [1,3], px: `
  ...55..
  .55444.
  5543344
  5432.53
  332.53.` }, ROSE), '13': mk({ pivot: [1,2], px: `
  ..55...
  555445.
  5433343
  332.543
  ....543
  ....22.` }, ROSE), '25': mk({ pivot: [1,1], px: `
  55554..
  544344.
  3323342
  ....542
  ...443.` }, ROSE), '45': mk({ pivot: [1,1], px: `
  5555..
  54444.
  333444
  ...443
  ..5542
  ..333.` }, ROSE) } };
// what stands on the point: a lily of three lobes
const FLEUR = { '0': mk({ pivot: [4, 7], px: `
  ....6....
  ...565...
  .6.564.5.
  56.564.54
  565564454
  .5556443.
  ..56544..
  ...443...` }, ROSE), '13': mk({ pivot: [5, 6], px: `
  ......65....
  ..6..6653...
  .655.6553...
  64555643.65.
  ..555546655.
  ...555454354
  ...555543.4.
  ...6653.....
  ...6543.....
  ....43......` }, ROSE), '25': mk({ pivot: [4, 6], px: `
  ......665..
  .65..6653..
  64546653...
  ..546543...
  ..55653.66.
  ..555465554
  ..655544354
  ..65433..4.
  ..5443.....
  ...33......` }, ROSE), '45': mk({ pivot: [3, 6], px: `
  ..66.......
  6544...665.
  .554.66553.
  ..5466553..
  ..546543...
  ..54543....
  .665555554.
  66544444533
  .543....54.
  ..3.....3..` }, ROSE), '-13': mk({ pivot: [6, 6], px: `
  ....665.....
  ....5554.66.
  ....5554655.
  .65.55465454
  .555554643..
  644555553...
  .3.445543...
  .....5544...
  .....5543...
  ......43....` }, ROSE), '-25': mk({ pivot: [6, 6], px: `
  ...665.....
  ...5554.55.
  ...55446555
  ...655464..
  .66555454..
  655555543..
  644445544..
  .3..34554..
  .....5543..
  ......43...` }, ROSE), '-45': mk({ pivot: [6, 6], px: `
  ......66..
  .665..5554
  .45566.54.
  ..555554..
  ..555554..
  ...45554..
  655555555.
  6544445543
  .5....443.
  .3.....3..` }, ROSE), '-84': mk({ pivot: [7, 5], px: `
  ....654....
  ...6555....
  ....555....
  ...66555...
  65555655665
  .4444455554
  ...43654443
  ....6543.3.
  ...6533....
  ...555.....
  ....43.....` }, ROSE) };
// his arms on the keystone: Velscour's V, gold on blood red (docs/HERALDRY.md): two strokes, the left the lit one, and a
// thread of red all round it inside the rim, whichever way it leans
const HV = { E: AU[4], C: AU[3], B: AU[2], e: AU[4], c: AU[3], r: GORE.blood[2], R: GORE.blood[1] };
const SHIELD = { '0': mk({ pivot: [5, 5], px: `
  CEEEEEEEECB
  CrrrrrrrrrB
  CreerrrccrB
  CreerrrccrB
  CrreerccrRB
  .CreerccRB.
  .CrreecrRB.
  ..CreecRB..
  ..CrreRRB..
  ...CRRRB...
  ....CBB....` }, HV), '13': mk({ pivot: [5, 7], px: `
  .EE.........
  .EEEEEE.....
  .ErrrrEEEEE.
  .EreerrrrrEB
  ErreerrrccRB
  ErreerrrccRB
  ErrreerccrRB
  EErreeccrRB.
  .CrreeccrRB.
  .CRreecrrRB.
  ..CReeRRrB..
  ..CRRRRRB...
  ...CRRBB....
  ....BB......` }, HV), '25': mk({ pivot: [4, 7], px: `
  ..EE.........
  .ErEEE.......
  .ErrrEEE.....
  EEreerrrEE...
  ErreerrrrrEE.
  ErreerrrccRRB
  ErreerrcccRB.
  ErreerccrRRB.
  CrreeccrRRB..
  CRReccrrRBB..
  CRReerrRBB...
  .CRRRRRBB....
  .CCRBBB......
  ..BBB........` }, HV), '45': mk({ pivot: [4, 8], px: `
  ....EC.......
  ...EECC......
  ..EErrCC.....
  .EErrrrCC....
  .ErreerrCC...
  EErreerrrCC..
  ErreeerrrrCC.
  ErreerrrccrCC
  ERreecccccRRB
  EReeccccrRRB.
  CReccrrrRRB..
  CRRRRrrRRB...
  CBRRRRBBB....
  ..BBBB.......` }, HV), '-13': mk({ pivot: [6, 6], px: `
  ......EEEEEB.
  ..EEEEErrRRB.
  CErrrrrrccRB.
  CrreerrrccRB.
  CrreerrrccRRB
  .CrreerccrRRB
  .CrreeeccrRB.
  .CrrreeccrrB.
  ..CrrreecRRB.
  ...BrReeeRB..
  ....BRRRRRB..
  .....BBRRB...
  .......BB....` }, HV), '-25': mk({ pivot: [7, 7], px: `
  .........EE..
  .......EEERB.
  .....EEErRRB.
  ...EErrrccRBB
  .EErrrrrccRRB
  CrreerrrccrRB
  .CreeerrccrRB
  .CrrreeeccrrB
  ..CrrreeccrrB
  ..CCrrreecRRB
  ...CCrrreeRRB
  ....CBRRRRRB.
  ......BBBRBB.
  ........BBB..` }, HV), '-45': mk({ pivot: [8, 7], px: `
  .......EC.....
  ......EERC....
  .....EErRRC...
  ....EErccRRC..
  ...EErrccrRRB.
  ..EErrrrccrRB.
  .EErrrrrccrrB.
  EEreeeerccrrRB
  CCrreeeeeccRRB
  .CCrrreeeecRRB
  ..CCrrrrreeRRB
  ...CBBrrRRRRB.
  .....BBBBBBBB.` }, HV), '-84': mk({ pivot: [6, 5], px: `
  .EEEEECC.....
  .ERRRRRCC....
  .ErccrRRRCC..
  .ErcccrrrRCC.
  .ErrccccrRRC.
  .ErrrrccceRRC
  .ErreeeeeeeRC
  EreeeeeeeRRBB
  EreeeerrrRBB.
  ErrrrrrrrBB..
  EBrrrrrBB....
  ..BBBBB......` }, HV) };
const crestAt = (set, a) => set[a > 35 ? 45 : a > 19 ? 25 : a > 7 ? 13 : a > -7 ? 0 : a > -19 ? -13 : a > -35 ? -25 : a > -60 ? -45 : -84];
// a fist flung straight out behind it, the forearm level (pivot: the wrist, at our right): the knuckles go first
const FLUNG = mk({ pivot: [11, 5], px: `
  ...5566554..
  ..566666554.
  .57766665544
  .55115666544
  .67661566543
  .54410565443
  .66551556433
  .43310455432
  .55441454332
  ..3320344321
  ...22122221.` });
// a hand hooked round the edge of a jamb, the four fingers over the front of it (pivot: the wrist, at our left)
const HOOK = mk({ pivot: [1, 6], px: `
  ...45565443...
  ..566666655443
  .5666111111111
  56667666655432
  56677555544431
  5667611111111.
  56667666555432
  4566655555443.
  45661111111...
  .4556665554432
  ..445555544331
  ...3444.......` });
// the lantern flung back over the arch on its chain (pivot: its ring, at our right)
const LAMPBACK = mk({ pivot: [15, 7], px: `
  ....dcb.........
  ...ddwwdcb......
  ..edwWWwwocb....
  .bcyWWWWwyddb...
  .bcowWWWwwdfeb..
  ..ccyywWwydeedd.
  ...cbboyyodcb.dd
  .....bbbddbb..dd
  ........cbb.....` });
// a splinter's worth of its carving, its bricks and its boards: what flies off it when it goes over (four ways round, and lying)
const SHARD = {
  lump: [mk({ pivot: [4, 4], px: `
  ..5665..
  .566654.
  56655443
  55544432
  44443321
  .433221.
  ..2211..` }), mk({ pivot: [4, 4], px: `
  ...665..
  .566554.
  .6655443
  56554432
  55444321
  .443321.
  ..3221..` }), mk({ pivot: [4, 3], px: `
  .56665..
  56665544
  55554432
  54444321
  .3332211
  ...211..` }), mk({ pivot: [4, 4], px: `
  ..665...
  .56654..
  5665543.
  .5554432
  .4443321
  ..332211
  ...221..` })],
  brick: [mk({ pivot: [5, 3], px: `
  .56666665.
  4555455543
  4454444432
  4443344332
  .32222221.` }, ROSE), mk({ pivot: [4, 4], px: `
  .665.....
  56655....
  .5555554.
  ..4544443
  ..4443332
  ....33221
  ......21.` }, ROSE), mk({ pivot: [3, 5], px: `
  .5665.
  565554
  555443
  545443
  554432
  444432
  444332
  443322
  .3221.` }, ROSE), mk({ pivot: [4, 4], px: `
  .....566.
  ...566554
  .56655543
  555544432
  4444433..
  443322...
  .222.....` }, ROSE)],
};
// ---------------------------------------------------------------- the clips
// shut: the disguise; nothing moves but the light in the lantern, and once in three seconds something behind the bars. close:
// back into it. wake: the lantern, the eyes, the mouth (wake2: up off the floor on to its feet). ajar: the leaf swings out of
// the blow's way and the blow goes through a doorway with nothing in it. trap: an arm down its own throat
export const plan = {
  stride: 2,
  classes: {},
  distances: { trap: 0 },
  clips(make) {
    make('shut', 12, [16, 12, 14, 9, 9, 14, 12, 26, 6, 30, 9, 21], () => ({}), true);
    make('close', 8, [8, 9, 8, 9, 8, 9, 8, 9], () => ({}));
    make('wake', 10, [3, 3, 3, 3, 3, 3, 3, 3, 3, 4], () => ({}));
    make('ajar', 10, [2, 2, 3, 4, 3, 2, 4, 5, 5, 5], () => ({}));
  },
};

// ---------------------------------------------------------------- poses
// x, y: where the middle of the sill is (y: how far it is off the floor); lean: forward; up, dn: how far the two halves of
// the leaf are drawn back into the frame; whole: 2 plain boards, 1 the boards with the break showing; swing: how far the
// leaf has swung out on its hinges (degrees); eyes; lamp: [how lit, how far it has swung]; tongue: { l } how much of it is
// out, { to, roll } run out to there, { ball } rolled up in the mouth; aL, aR: the hands { h: [x, y] or (W) => [x, y],
// g: which hand, bend, l: the two bones }; feet: null while it is rooted. bow: how far the arch is pushed forward over the
// man, the jambs bending to it; rise: how far its shoulders stand up over the lintel's ends (0: shut); post: a door's
// pilasters where its arms are; shade: its marble so many steps down; sink: how far it is down behind its own sill;
// crane: how far out the lantern's bracket stands (it swings on a pin); fling: the lantern thrown back over the arch
const STAND = { x: 0, y: 0, lean: 0, up: 0, dn: 0, eyes: 'open', look: 0, lamp: [1, 0], tongue: null, aL: null, aR: null, feet: null, swell: 0, whole: 0, swing: 0, bow: 0, rise: 1, post: 0, shade: 0, sink: 0, crane: 37, fling: 0 };
const REST = { L: { h: [-22, -9.6], g: 'fist', bend: 1 }, R: { h: [27, -9.6], g: 'fist', bend: -1 } };
const REST2 = { L: { h: [-31, -23], g: 'fist', bend: 1 }, R: { h: [39, -32], g: 'claw', bend: 1 } };
const JAMB = { L: { h: [-21, -9.6], g: 'fist', bend: 1, l: [18.4, 18.2] }, R: { h: [21, -9.6], g: 'fist', bend: -1, l: [18.4, 18.2] } };
const lerpArm = (a, b, t, g) => ({ h: mix(a.h, b.h, t), g: g || (t < 0.5 ? a.g : b.g), bend: t < 0.5 ? a.bend : b.bend, l: t < 0.5 ? a.l : b.l });
const FEET = [[-13, 0], [11, 0]];
const stepOf = (j) => { const q = ((j % 8) + 8) % 8; return [2 * [2, 1, 0, -1, -2, -1.4, 0.1, 1.5][q], -[0, 0, 0, 0, 0, 4, 6, 3][q]]; };

function poseOf(f) {
  const a = f.a || 0, j = f.j, two = f.second || f.name === 'march' || f.name === 'dodge', y0 = two ? 9 : 0, S = two ? REST2 : REST;
  const LEAN = two ? 5 : 0, BOW = two ? 6 : 9, p = { ...STAND, y: y0, lean: LEAN, bow: BOW, feet: two ? FEET.map((q) => q.slice()) : null, aL: { ...S.L }, aR: { ...S.R }, tongue: { l: 1, g: 0, c: 0 } }, set = (o) => Object.assign(p, o), k = (list) => list[min(j, list.length - 1)];
  const settle = (t) => { p.up = R(lerp(p.up, 1, t)); p.dn = R(lerp(p.dn, 1, t)); };
  if (f.name === 'idle') {
    const b = (1 - cos(a)) / 2, late = (1 - cos(a - 0.8)) / 2;                          // the breath, and what comes after it
    set({ up: R(b * 3), dn: R(b * 4), eyes: b > 0.4 ? 'open' : 'low', lamp: [b > 0.3 ? 1 : 0, R(sin(a) * 1.4)], tongue: { l: 1, g: b * 4, c: late * 3 }, swell: b > 0.5 ? 1 : 0 });
    if (b > 0.5) p.bow += 1; if (two) { set({ y: 9 + (b > 0.5 ? 1 : 0), lean: LEAN + 1.6 * sin(a) }); p.aL.h = [-31 - b, -23 + b * 3]; p.aR.h = [38 + late * 2, -30 - late * 5]; }
    return p;
  }
  if (f.name === 'march') {
    // the wardrobe walk: it rocks from one foot to the other, and the arms go against the feet
    const u = sin((j + 0.5) * PI / 4), v = cos((j + 0.5) * PI / 4), r = stepOf(j), l = stepOf(j + 4);
    set({ x: R(-u * 2), y: 9 + (j % 4 === 2 || j % 4 === 3 ? 2 : j % 4 === 0 ? -1 : 0), lean: 5 - u * 6, up: [0, 1, 3, 2, 0, 1, 3, 2][j], dn: [1, 3, 4, 2, 1, 3, 4, 2][j], lamp: [1, R(u * 3)], look: v > 0.5 ? 1 : 0, feet: [[-12 + l[0], l[1]], [11 + r[0], r[1]]], tongue: { l: 0.86 + 0.08 * u, g: 2, c: 2 + 2 * v } });
    p.aL.h = [-30 + R(v * 7), -23 - R(abs(v) * 3)]; p.aR.h = [37 - R(v * 5), -32 + R(v * 6)];
    return p;
  }
  if (f.name === 'hurt') {
    const h = f.hurt; set({ x: -R(3 * h), lean: LEAN * (1 - h) - 11 * h, bow: R(BOW * (1 - h)), up: R(6 * h), dn: R(3 * h), eyes: h > 0.3 ? 'hurt' : 'open', lamp: [h > 0.7 ? 2 : 1, R(-4 * h)], tongue: { l: 1 - 0.35 * h, g: 3, c: 9 * h } });
    if (two) { p.aL.h = [-32 - 8 * h, -25 - 12 * h]; p.aL.g = h > 0.5 ? 'open' : 'fist'; p.aR = h > 0.3 ? { h: [40 + 6 * h, -40 - 22 * h], g: 'open', bend: -1 } : p.aR; p.y = 9 - R(3 * h); } else p.aR = h > 0.5 ? { h: [36 + 4 * h, -24 - 6 * h], g: 'open', bend: -1 } : p.aR;
    return p;
  }
  if (f.name === 'dodge') {
    // down on its haunches, and back over the floor in one hop with the sill clear of it
    const air = k([0, 0, 5, 11, 9, 3, 0, 0]);
    set({ y: k([7, 5, 15, 20, 18, 11, 6, 9]), lean: k([6, 11, -4, -11, -8, 3, 9, 5]), bow: k([6, 6, 3, 0, 1, 4, 6, 6]), up: k([1, 0, 0, 3, 5, 3, 0, 1]), dn: k([1, 0, 0, 3, 4, 5, 0, 1]), lamp: [1, k([0, -1, 3, 5, 3, -3, -2, 0])], eyes: k(['open', 'open', 'wide', 'wide', 'wide', 'open', 'low', 'open']), tongue: { l: k([0.9, 0.7, 0.6, 0.62, 0.66, 0.8, 0.9, 1]), g: 0, c: k([0, 0, 6, 12, 10, 4, 0, 0]) }, feet: [[-13 + k([0, -1, 3, 1, -2, -3, -1, 0]), -air], [11 + k([0, 1, 4, 5, 2, 0, 0, 0]), -k([0, 0, 3, 9, 10, 4, 0, 0])]] });
    p.aL.h = k([[-30, -22], [-34, -26], [-36, -46], [-34, -62], [-34, -60], [-34, -42], [-31, -22], [-31, -25]]); p.aL.g = j > 1 && j < 5 ? 'open' : 'fist'; p.air = max(0, p.y - 11);
    p.aR.h = k([[34, -34], [32, -26], [40, -40], [42, -56], [42, -56], [40, -42], [34, -30], [35, -38]]);
    return p;
  }
  if (f.name === 'shut') return set({ y: 0, lean: 0, bow: 0, rise: 0, post: 2, feet: null, whole: 2, eyes: j === 8 ? 'pass' : 'none', lamp: [k([0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0]), k([0, 1, 1, 0, 0, -1, -1, 0, 0, 0, 0, -1])], tongue: null }), p;
  if (f.name === 'close') {
    // back to being a door: down off its feet (or, rooted, straight up out of its stoop), the mouth to, the light down, the arms gone to pilasters
    set({ lean: two ? k([3, -2, 1, 0, 0, 0, 0, 0]) : k([-3, -2, 0, 0, 0, 0, 0, 0]), bow: k([5, 3, 1, 0, 0, 0, 0, 0]), rise: k([1, 1, 0.8, 0.5, 0.2, 0, 0, 0]), up: k([2, 4, 5, 3, 1, 0, 0, 0]), dn: k([2, 5, 6, 3, 1, 0, 0, 0]), whole: k([0, 0, 0, 0, 0, 1, 2, 2]), eyes: k(['open', 'open', 'low', 'low', 'low', 'low', 'none', 'none']), lamp: [k([1, 1, 1, 1, 0, 1, 0, 0]), k([1, -2, 1, -1, 1, 0, 0, -1])], tongue: j < 5 ? { l: k([1, 0.86, 0.66, 0.46, 0.3]), g: 0, c: 0 } : null, post: j > 5 ? 2 : 0, shade: j === 5 ? 1 : 0 });
    if (two) { p.y = k([7, 4, 1, 0, 0, 0, 0, 0]); p.feet = j < 2 ? p.feet : null; const t = k([0.2, 0.6, 1]); p.aL = lerpArm(REST2.L, REST.L, t); p.aR = lerpArm(REST2.R, REST.R, t, j ? 'fist' : 'claw'); if (j === 1) p.aR.bend = -1; }
    if (j > 3) { p.aL = { ...JAMB.L }; p.aR = { ...JAMB.R }; }
    return p;
  }
  if (f.name === 'wake' && !two) {
    set({ whole: k([2, 2, 2, 1, 1, 0, 0, 0, 0, 0]), lean: k([0, 0, 0, 0, 1, -2, -5, -4, 0, 1]), bow: k([0, 0, 0, 0, 0, 0, 1, 3, 7, 10]), rise: k([0, 0, 0, 0, 0.4, 0.8, 1, 1, 1, 1]), post: j < 3 ? 2 : 0, shade: j === 3 ? 1 : 0, up: k([0, 0, 0, 0, 0, 3, 8, 9, 5, 2]), dn: k([0, 0, 0, 0, 0, 4, 9, 9, 6, 2]), lamp: [k([1, 2, 2, 2, 2, 1, 1, 1, 1, 1]), k([0, 0, 1, -1, 1, -2, -3, 0, 2, 1])], eyes: k(['none', 'none', 'low', 'low', 'open', 'open', 'wide', 'wide', 'wide', 'open']), tongue: j < 6 ? null : { l: k([0, 0, 0, 0, 0, 0, 0.3, 0.56, 0.84, 1]), g: 3, c: k([0, 0, 0, 0, 0, 0, 0, 8, 6, 2]) } });
    const o = k([0, 0, 0, 0, 0.1, 0.6, 1, 0.8, 0.3, 0]);
    if (j < 4) { p.aL = { ...JAMB.L }; p.aR = { ...JAMB.R }; } else { p.aL.h = [-22 - 12 * o, -9.6 - 14 * o]; p.aR.h = [k([0, 0, 0, 0, 22, 23, 24, 25, 26, 27]) + 12 * o, -9.6 - 14 * o]; }
    return p;
  }
  if (f.name === 'wake') {
    // it leans on its fists, gets its feet under the sill, and is up
    const y = k([0, 0, 1, 4, 8, 12, 12, 9, 8, 9]);
    set({ y, lean: k([2, 6, 8, 5, 0, -6, -5, 2, 6, 5]), bow: k([9, 9, 9, 8, 6, 2, 2, 4, 6, 6]), feet: j < 3 ? null : p.feet, up: k([2, 0, 0, 1, 2, 5, 6, 3, 1, 1]), dn: k([2, 0, 0, 1, 3, 6, 6, 3, 1, 1]), eyes: k(['open', 'low', 'low', 'open', 'open', 'wide', 'wide', 'wide', 'open', 'open']), lamp: [1, k([0, 1, 2, 1, -1, -4, -2, 2, 2, 0])], tongue: { l: k([1, 0.9, 0.8, 0.8, 0.85, 0.8, 0.86, 1, 1, 1]), g: 0, c: k([0, 0, 0, 2, 4, 8, 6, 0, 0, 0]) } });
    if (j < 5) { const o = k([0, 1, 2, 2, 1]); p.aL = { h: [-24 - o, -9.6], g: 'fist', bend: 1 }; p.aR = { h: [28 + o, -9.6], g: 'fist', bend: -1 }; } else { const t = k([0, 0, 0, 0, 0, 0.3, 0.7, 1, 1, 1]); p.aL.h = mix([-36, -30], REST2.L.h, t); p.aR.h = mix([40, -28], REST2.R.h, t); }
    if (j === 6) p.feet[1] = [12, -3];
    return p;
  }
  if (f.name === 'ajar') {
    // the leaf is out of the way before the blow is there; then it has to be shut again, and it shuts on its own fingers
    set({ swing: k([34, 78, 112, 122, 108, 0, 0, 0, 0, 0]), lean: k([0, -2, -4, -4, -3, 5, 3, -3, 2 + LEAN / 2, LEAN]), bow: k([2, 0, 0, 0, 0, 2, 4, 3, 6, BOW]), eyes: k(['open', 'wide', 'wide', 'wide', 'wide', 'hurt', 'hurt', 'hurt', 'low', 'open']), look: k([0, -1, -1, -1, -1, 0, 0, 0, 0, 0]), up: k([0, 0, 0, 0, 0, 0, 4, 1, 3, 1]), dn: k([0, 0, 0, 0, 0, 0, 5, 1, 3, 1]), lamp: [k([1, 1, 1, 1, 1, 2, 1, 1, 1, 1]), k([0, 1, 2, 1, 0, -4, -3, 3, -2, 1])], tongue: j < 6 ? null : { l: k([0, 0, 0, 0, 0, 0, 0.42, 0.6, 0.8, 1]), g: 0, c: k([0, 0, 0, 0, 0, 0, 7, 2, 4, 0]) } });
    if (j < 5) { const o = k([0.3, 0.8, 1, 1, 0.8]); p.aL = { h: mix(p.aL.h, [-40, two ? -94 : -86], o), g: o > 0.5 ? 'open' : 'fist', bend: o > 0.5 ? -1 : 1 }; p.aR = { h: mix(p.aR.h, [39, two ? -96 : -88], o), g: o > 0.5 ? 'open' : p.aR.g, bend: o > 0.5 ? 1 : -1 }; }
    else if (j < 9) { const s = k([0, 0, 0, 0, 0, 0, 1, -1, 0]); p.aL = { h: (W) => W(70 + s, -21), g: 'up', bend: -1 }; p.aR = { h: (W) => W(70 - s, 21), g: 'up', bend: 1 }; }   // holding its head
    if (two) p.y = k([9, 9, 10, 10, 9, 5, 7, 9, 8, 9]);
    return p;
  }
  if (f.name === 'tongue') {
    // in: the carpet goes back up into the mouth and is rolled; held between the teeth, the door squared up and sunk on its
    // sill with the elbows flung out as wide as the lintel. Out: flat and taut at the height of a man's chest, the roll
    // leading (a slide goes under it); then it falls, flops on the floor and is drawn in
    if (j < 6) {
      const deep = k([1, 3, 4, 5, 5, 2]);
      set({ x: -k([0, 2, 3, 4, 4, 0]), lean: k([LEAN * 0.6, 1, 0, 0, 0, 6]), bow: k([BOW * 0.6, 2, 0, 0, 0, 2]), sink: two ? 0 : deep, up: k([2, 4, 5, 6, 7, 8]), dn: k([2, 4, 6, 7, 7, 8]), eyes: k(['open', 'low', 'wide', 'wide', 'wide', 'wide']), fling: j > 4 ? 1 : 0, lamp: [1, k([-1, -2, 1, 0, -1, 4])], tongue: k([{ l: 0.7, g: 0, c: 4 }, { l: 0.36, g: 0, c: 2 }, { ball: 8 }, { ball: 9 }, { ball: 10 }, { fly: 40, roll: 11 }]) });
      const s = k([0.4, 0.8, 1, 1, 1, 1]), q = j === 4 ? 1 : 0;
      p.aL = j < 1 ? { h: mix(p.aL.h, [-36, -28], s), g: p.aL.g, bend: 1 } : { h: (W) => W(lerp(28, 42, s) - q, -28), g: 'hook', bend: 1 }; p.aR = j < 1 ? { h: mix(p.aR.h, [36, -28], s), g: 'fist', bend: -1 } : { h: (W) => W(lerp(28, 42, s) - q, 28), g: 'hook', bend: -1 };
      if (two) { p.y = j === 5 ? 12 : 9 - deep; p.feet[0][0] = -15; p.feet[1][0] = 13; }
      return p;
    }
    set({ x: k([0, 0, 0, 0, 0, 0, 2, 3, 2, 1, 0, 0, 0, 0]), lean: k([0, 0, 0, 0, 0, 0, 9, 11, 10, 7, 4, LEAN, LEAN, LEAN]), bow: k([0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 4, 5, BOW, BOW]), up: k([0, 0, 0, 0, 0, 0, 7, 6, 6, 4, 2, 0, 2, 1]), dn: k([0, 0, 0, 0, 0, 0, 7, 6, 6, 5, 3, 1, 2, 1]), eyes: j < 9 ? 'wide' : 'open', fling: j < 9 ? 1 : 0, lamp: [1, k([0, 0, 0, 0, 0, 0, 0, 0, 2, 4, -2, 1, 1, 0])],
      tongue: k([0, 0, 0, 0, 0, 0, { fly: 64, roll: 11 }, { fly: 75, roll: 10 }, { fly: 71, roll: 10, sag: two ? 0 : 2 }, { path: two ? [[24, -43, 11], [38, -39, 10], [50, -28, 9], [59, -13, 8]] : [[24, -34, 11], [38, -31, 10], [50, -22, 9], [59, -10, 8]] }, { floor: [[8, -3, 8.5], [18, -5, 6.5], [27, -3, 6], [36, -7, 6], [44, -3, 6]] }, { floor: [[7, -4, 8.5], [16, -3, 6], [24, -5, 6.5], [32, -4, 6]] }, { l: 1, g: 0, c: 3 }, { l: 1, g: 0, c: 1 }]) });
    const t = k([0, 0, 0, 0, 0, 0, 0, 0, 0, 0.3, 0.7, 1, 1, 1]); p.aL.h = mix(two ? [-40, -36] : [-38, -14], p.aL.h, t); p.aR = lerpArm({ h: two ? [38, -20] : [40, -9.6], g: 'fist', bend: -1 }, p.aR, t);
    if (two) { p.y = k([0, 0, 0, 0, 0, 0, 14, 15, 14, 12, 10, 9, 9, 9]); p.feet[1][0] = 13; }                       // it comes up on its toes to spit
    return p;
  }
  if (f.name === 'jaws') {
    // it takes its own mouth in both hands, thrown right back, and hauls it open; then the whole door comes down on you and shuts
    if (j < 5) {
      set({ x: -k([1, 4, 7, 9, 9]), lean: k([-3, -12, -18, -22, -22.6]), bow: k([BOW * 0.4, 0, 0, 0, 0]), up: k([3, 7, 9, 9, 9]), dn: k([4, 6, 9, 9, 10]), eyes: j ? 'wide' : 'open', lamp: [k([1, 1, 1, 2, 2]), k([-1, -3, -4, -2, 0])], tongue: null, coil: 1 });
      if (j === 0) { p.tongue = { l: 0.6, g: 0, c: 0 }; p.aL.h = mix(p.aL.h, [-12, -30], 0.5); p.aR.h = mix(p.aR.h, [14, -30], 0.5); } else { p.aL = { h: (W) => W(28 - p.dn, -9), g: 'down', bend: 1 }; p.aR = { h: (W) => W(28 - p.dn, 9), g: 'down', bend: -1 }; }
      if (two) { p.y = k([8, 10, 12, 13, 14]); p.feet = [[-15 - (j > 1 ? 2 : 0), 0], [12, 0]]; } else p.y = R(23 * sin(-p.lean * PI / 180)) * 0.92;   // rooted, it tips back on the corner of its own sill
      return p;
    }
    const L = k([0, 0, 0, 0, 0, 5, 23, 28, 26, 25, 17, 8, max(3, LEAN), LEAN]);
    set({ lean: L, bow: k([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, BOW * 0.8, BOW]), x: k([0, 0, 0, 0, 0, 0, 1, 4, 3, 3, 2, 1, 0, 0]), up: k([0, 0, 0, 0, 0, 9, 3, 0, 0, 2, 0, 3, 2, 1]), dn: k([0, 0, 0, 0, 0, 10, 3, 0, 0, 3, 0, 4, 2, 1]), coil: j < 6 ? 1 : 0, eyes: j < 9 ? 'wide' : j < 11 ? 'low' : 'open', lamp: [j < 8 ? 2 : 1, k([0, 0, 0, 0, 0, 5, 6, 3, -3, -5, -3, 2, 1, 0])], tongue: j < 11 ? null : { l: k([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.6, 0.85, 1]), g: 0, c: 3 } });
    const down = (g) => ({ h: g, g: 'fist', bend: -1 }), t = k([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.3, 0.7, 1, 1]);
    p.aL = t >= 1 ? p.aL : { h: mix(j === 5 ? [-34, -62] : [-36, two ? -66 : -58], p.aL.h, t), g: j === 5 ? 'up' : t < 0.5 ? 'flung' : 'fist', bend: 1 }; p.aR = t >= 1 ? p.aR : lerpArm(down([34, -9.6]), p.aR, t);
    if (two) { p.y = k([0, 0, 0, 0, 0, 10, 12, 12, 12, 12, 11, 9, 9, 9]); p.feet = [[-13, 0], [k([0, 0, 0, 0, 0, 15, 20, 20, 20, 20, 17, 12, 11, 11]), j === 5 ? -4 : 0]]; } else p.y = R(23 * sin(max(0, L) * PI / 180)) * 0.92;
    return p;
  }
  if (f.name === 'crawl') {
    // both hands over its head; then it falls on them, right and left, and drags itself after
    const step = two ? [lungeFoot(f, -1), lungeFoot(f, 1)] : null;
    set({ lean: k([-2, -5, two ? -5 : -8, two ? -6 : -10, two ? -7 : -11, 6, 15, 18, 17, 14, 9, LEAN, LEAN, LEAN]), bow: k([BOW * 0.4, 1, 0, 0, 0, 1, 2, 2, 2, 2, 3, 5, BOW, BOW]), crane: k([37, 37, 37, 37, 37, 28, 19, 19, 22, 30, 37, 37, 37, 37]), x: k([-1, -3, -4, -5, -5, 0, 4, 5, 4, 3, 1, 0, 0, 0]), up: k([1, 3, 4, 5, 5, 6, 6, 4, 2, 1, 1, 2, 2, 1]), dn: k([1, 3, 5, 6, 6, 7, 7, 4, 2, 1, 1, 2, 2, 1]), eyes: j < 9 ? 'wide' : 'open', lamp: [j > 2 && j < 8 ? 2 : 1, k([-1, -3, -3, -1, 0, -3, -9, -8, -4, 1, 4, 2, 1, 0])], tongue: { l: k([0.8, 0.5, 0.36, 0.34, 0.34, 0.4, 0.5, 0.6, 0.6, 0.7, 0.8, 0.9, 1, 1]), g: 0, c: k([2, 4, 4, 5, 6, 8, 6, 3, 0, 0, 0, 2, 2, 1]) } });
    const L = [[-32, -40], [-35, -70], [-26, -92], [-22, -95], [-23, -96], [-20, -90], [-33, -76], [-41, -56], [-43, -42], [-40, -34], [-36, -28], [-32, -25]], Q = [[36, -46], [38, -74], [26, -96], [18, -99], [17, -100], [46, -84], [51, -54], [60, -44], [57, -29], [50, -20], [42, -22], [36, -30]];
    if (two) for (let i = 1; i < 6; i++) { L[i] = [L[i][0] - 7, L[i][1] - 9]; Q[i] = [Q[i][0] + 3, Q[i][1] - 5]; }
    Q[6] = [53, -37]; Q[7] = [60, -32]; Q[8] = [58, -24];
    if (j < 12) { p.aL = { h: L[j], g: j ? (j < 10 ? 'open' : 'fist') : 'fist', bend: j > 0 && j < 6 ? -1 : 1 }; p.aR = { h: Q[j], g: j === 0 ? 'claw' : j < 6 ? 'open' : j < 9 ? 'claw' : two ? 'claw' : 'down', bend: j > 0 && j < 6 ? 1 : j > 8 ? 1 : -1 }; }
    if (two) { p.y = k([9, 11, 13, 14, 14, 11, 9, 7, 7, 8, 9, 9, 9, 9]); p.feet = [[-13 + step[0][0], -step[0][1]], [11 + step[1][0], -step[1][1]]]; } else p.y = j > 1 && j < 6 ? 3 : 0;
    return p;
  }
  if (f.name === 'trap') {
    // one hand on top of its head, the other arm down its own throat to the elbow and feeling about for you
    const deep = k([0, 0.4, 0.8, 1, 1, 1, 1, 1, 1, 0.8, 0.3, 0, 0, 0]);
    set({ lean: k([4, 8, 13, 17, 18, 20, 22, 18, 20, 13, 5, -4, LEAN * 0.6, LEAN]), bow: k([BOW * 0.7, 5, 3, 3, 3, 2, 2, 2, 2, 3, 3, 2, BOW * 0.7, BOW]), x: k([0, 1, 2, 3, 3, 4, 5, 4, 4, 3, 1, 0, 0, 0]), up: k([4, 8, 8, 7, 8, 9, 9, 8, 9, 7, 8, 4, 1, 1]), dn: k([4, 8, 7, 6, 7, 5, 4, 6, 5, 7, 8, 4, 1, 1]), eyes: k(['open', 'wide', 'low', 'low', 'low', 'hurt', 'wide', 'wide', 'wide', 'low', 'open', 'open', 'open', 'open']), lamp: [k([1, 1, 0, 0, 0, 2, 2, 2, 2, 1, 1, 1, 1, 1]), k([0, 1, 2, 1, 2, 4, 3, 1, 2, -2, -3, -1, 1, 0])], tongue: j > 0 && j < 11 ? null : { l: k([0.5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.5, 0.9, 1]), g: 0, c: 2 }, coil: deep > 0 ? 1 : 0 });
    if (deep > 0) { p.gulp = 1; p.aR = { h: (W) => W(lerp(38, 28, deep), lerp(13, 1, deep) + (j === 4 || j === 7 ? 2 : 0)), g: null, bend: -1 }; } else if (j === 0) p.aR = { h: [24, -46], g: 'claw', bend: -1 };
    else if (j === 11) p.aR = { h: [38, -30], g: 'down', bend: -1 };
    p.aL = j > 10 ? p.aL : j === 0 ? { h: [-34, -60], g: 'up', bend: 1 } : { h: (W) => W(j === 5 || j === 7 ? 79 : 81, -12), g: 'down', bend: -1 };
    if (two) { p.y = k([9, 9, 8, 7, 7, 5, 4, 6, 5, 8, 9, 10, 9, 9]); p.feet = [[-16, 0], [14, 0]]; }
    return p;
  }
  if (f.name === 'death') return deathPose(f, p, two, k, set);
  settle(1); return p;
}
// it goes over backward on the corner of its sill, out of the wall it brought, and lies there on its side: whole, and a door
function deathPose(f, p, two, k, set) {
  const j = f.j, th = k([5, 12, 9, 18, 31, 47, 66, 84, 81, 84]), slip = k([0, 0, 1, 2, 6, 12, 18, 23, 24, 24]), s = sin(th * PI / 180), c = cos(th * PI / 180), lift = two ? k([8, 9, 5, 3, 1, 0, 0, 0, 0, 0]) : 0;
  set({ bow: 0, lean: -th, x: -23 + slip + 23 * c - (j < 3 ? 0 : 0), y: lift + 23 * s * k([0.5, 0.6, 0.9, 1, 1, 1, 1, 1, 1, 1]), up: k([5, 8, 4, 6, 8, 9, 8, 3, 4, 4]), dn: k([4, 8, 4, 6, 8, 8, 7, 2, 4, 4]), eyes: k(['hurt', 'wide', 'hurt', 'wide', 'wide', 'wide', 'low', 'hurt', 'low', 'none']), lamp: [k([2, 2, 1, 2, 2, 1, 1, 1, 0, 3]), k([-3, 3, -2, -4, -5, -4, -3, 0, 0, 0])], tongue: null, fall: j, feet: null, stub: two ? 1 : 0 });
  if (two && j < 4) { p.stub = 0; p.feet = [[-14 + k([0, 0, 0, 1]), 0], [11, -k([0, 3, 0, 6])]]; }
  const drop = (a, b) => ({ L: a, R: b });
  const A = k([drop([-36, -44], [34, -60]), drop([-40, -62], [36, -72]), drop([-38, -34], [28, -58]), drop([-46, -40], [22, -70]), drop([-52, -26], [10, -80]), drop([-56, -12], [2, -78]), drop([-62, -8], [-8, -66]), drop([-72, -8], [-30, -30]), drop([-72, -8], [-26, -14]), drop([-72, -8], [-24, -12])]);
  p.aL = { h: A.L, g: 'open', bend: 1 }; p.aR = { h: A.R, g: j > 6 ? 'down' : 'open', bend: j > 6 ? 1 : -1 };
  if (j > 6) p.tongue = { lie: k([0, 0, 0, 0, 0, 0, 0, 0.5, 0.85, 1]) };
  return p;
}

// ---------------------------------------------------------------- masks
const poly = (L, pts) => { const m = new Img(L.w, L.h); m.poly(pts, ON); return m; };
const minus = (A, B) => { const m = Img.from(A); for (let i = 0; i < m.d.length; i++) if (B.d[i] >>> 24) m.d[i] = 0; return m; };
const both = (A, B) => { const m = Img.from(A); for (let i = 0; i < m.d.length; i++) if (!(B.d[i] >>> 24)) m.d[i] = 0; return m; };
const paint = (L, m, fn) => { const b = m.bounds(); if (!b) return m; for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) if (m.a(x, y)) { const c = fn(x, y); if (c) L.px(x, y, c); } return m; };

// ---------------------------------------------------------------- the door, in its own frame: s up from the sill, t across (+ to the right)
const OUTER = [[0, 23], [50, 22], [56, 21], [62, 18.6], [68, 15], [74, 10.4], [80, 5], [85, 0.8]], INNER = [[4, 14], [50, 14], [55, 13], [61, 10], [66, 6], [71, 0.6]];
// the frame bent: its courses stay level and each is pushed further forward than the one under it, so the arch hangs over the man
const bowed = (J, b) => { if (!b) return J; const off = (s) => b * (s / 70) * abs(s / 70), at = (s, t = 0) => J.at(s, t + off(s)); return { ...J, at, st: (x, y) => { const [s, t] = J.st(x, y); return [s, t - off(s)]; }, pts: (l) => l.flatMap((p, i) => { const q = l[(i + 1) % l.length], n = max(1, floor(abs(q[0] - p[0]) / 8)); return Array.from({ length: n }, (_, k) => at(lerp(p[0], q[0], k / n), lerp(p[1], q[1], k / n))); }), line: (L, a, b2, c) => { const n = max(1, floor(abs(b2[0] - a[0]) / 8)); for (let i = 0; i < n; i++) L.line(...at(lerp(a[0], b2[0], i / n), lerp(a[1], b2[1], i / n)), ...at(lerp(a[0], b2[0], (i + 1) / n), lerp(a[1], b2[1], (i + 1) / n)), c); } }; };
const lineOn = (L, J, a, b, c) => (J.line ? J.line(L, a, b, c) : L.line(...J.at(...a), ...J.at(...b), c));
const sym = (half) => [...half.map(([s, t]) => [s, -t]), ...half.slice().reverse()];
// the boards of the leaf: where each begins, how dark it is, and how its broken end runs: its upper and its lower tip [s, its place across, 1: a tooth snapped off short]
const BOARD = [
  { t: -14, w: 6, k: 3, u: [31, 0.4], l: [32, 0.75] },
  { t: -8, w: 5, k: 4, u: [27, 0.6], l: [25, 0.3, 1] },
  { t: -3, w: 6, k: 3, u: [33, 0.3], l: [31, 0.6] },
  { t: 3, w: 5, k: 3, u: [26, 0.4, 1], l: [24, 0.6] },
  { t: 8, w: 6, k: 2, u: [31, 0.7], l: [30, 0.35] },
];
const KNOTS = [[62, -5], [48, -12], [60, 9], [5, 6], [5, -9]];
const grainOf = (n, b, s, u) => { let i = b.k + (u < 1 ? 1 : 0); if (s > 63 || s < 7) i -= 1; const c = floor((s + n * 5) / 8), run = hash(c, n + 40, 7); if (u >= 2 && u < 3 && run > 0.45) i -= 1; return clamp(i, 1, 5); };   // under the arch and behind the sill darker; the grain, in long dashes
const knots = (L, J, sh, clip, ok) => { for (const [s, t] of KNOTS) if (ok(s)) { const c = J.at(s + sh, t).map(R); if (!clip.a(...c)) continue; L.rect(c[0], c[1] - 1, 2, 3, OAK[0]); L.px(c[0] - 1, c[1], OAK[1]); L.rect(c[0], c[1] - 2, 2, 1, OAK[4]); } };
// a half of the leaf (+1 the upper, -1 the lower), moved `off` along the frame
function half(L, J, which, off, clip) {
  const sh = which > 0 ? off : -off;
  for (const [n, b] of BOARD.entries()) {
    const [tip0, k, snap] = which > 0 ? b.u : b.l, tip = tip0 + (snap ? which * 5 : 0), root = (which > 0 ? 40 : 15) + [1, -1, 1.6, -0.6, 0.4][n], end = which > 0 ? 73 : 3, t0 = b.t, t1 = b.t + b.w, tt = lerp(t0, t1, k), sg = which > 0 ? 1 : -1;
    const m = both(poly(L, J.pts([[end + sh, t0], [root + sh, t0], [lerp(root, tip, 0.55) + sh, lerp(t0, tt, 0.42)], ...(snap ? [[tip + sh, lerp(t0, tt, 0.5)], [tip + which * 2.4 + sh, tt], [tip + which * 0.6 + sh, lerp(t1, tt, 0.5)]] : [[tip + sh, tt - 0.3], [tip + sh, tt + 0.6]]), [lerp(root, tip, 0.5) + sh, lerp(t1, tt, 0.4)], [root + sh, t1], [end + sh, t1]])), clip);
    paint(L, m, (x, y) => {
      const [s0, t] = J.st(x, y), s = s0 - sh, u = t - t0, near = (s - tip) * sg, up = (s - root) * sg, wob = [0, 1.6, 0.6, 2.4, 1, 3][clamp(floor(u), 0, 5)];
      if (up < 1 + wob) {                                                                           // the broken end: raw oak going to bone at the point, one side of it in the light
        const lit = t < tt + 0.2, old = n !== 1 && up > -2.2 + wob * 0.7;
        if (old) return GORE.blood[lit && n !== 3 ? 1 : 0]; if (n === (which > 0 ? 0 : 4) && u >= 2 && u < 3.1 && near > 4) return GORE.blood[1];   // old blood, dried at the roots; and run down a groove in one above and one below
        if (snap) return RAW[near < 1.6 ? 4 : lit ? 2 : 1]; if (near < 4.6) return RAW[lit ? 5 : 3]; return RAW[lit ? 4 : 2];
      }
      if (u >= b.w - 1) return OAK[0];
      return OAK[grainOf(n, b, s, u)];
    });
  }
  knots(L, J, sh, clip, (s) => (which > 0 ? s > 38 : s < 24));
}
// the leaf whole: five boards from sill to arch, and nothing the matter with it (but for the break, if you know: `seam`)
function boards(L, J, clip, seam) {
  for (const [n, b] of BOARD.entries()) paint(L, both(poly(L, J.pts([[3, b.t], [73, b.t], [73, b.t + b.w], [3, b.t + b.w]])), clip), (x, y) => { const [s, t] = J.st(x, y), u = t - b.t; return u >= b.w - 1 ? OAK[0] : OAK[grainOf(n, b, s, u)]; });
  knots(L, J, 0, clip, () => true);
  if (!seam) return;
  const z = [[31, -14], [29, -11.6], [33, -9.8], [26, -5], [31, -3], [32, -1], [25, 5], [27, 8], [31, 12], [29, 14]];   // where it will come apart
  for (let i = 0; i + 1 < z.length; i++) { const a = J.at(...z[i]).map(R), b = J.at(...z[i + 1]).map(R); L.line(a[0], a[1] - 1, b[0], b[1] - 1, OAK[4]); L.line(...a, ...b, MAR[0]); L.line(a[0], a[1] + 1, b[0], b[1] + 1, GUT[2]); }
}
// a strap of iron across a half: s its middle, from t0 to t1, a forged lily at the far end
function strap(L, J, s, t0, t1, clip) {
  const m = both(poly(L, J.pts([[s - 2, t0], [s + 2.2, t0], [s + 2.2, t1 - 8], [s + 4.4, t1 - 7.4], [s + 4.4, t1 - 5], [s + 2, t1 - 4], [s + 0.6, t1], [s - 0.6, t1], [s - 2, t1 - 4], [s - 4.4, t1 - 5], [s - 4.4, t1 - 7.4], [s - 2, t1 - 8]])), clip);
  paint(L, m, (x, y) => { const [u] = J.st(x, y), v = u - s; if (!m.a(x, y - 1)) return IR[5]; if (!m.a(x, y + 1)) return IR[1]; return IR[v > 0.2 ? 4 : 3]; });
  for (let t = t0 + 2; t < t1 - 7; t += 7) { const [x, y] = J.at(s + 0.4, t).map(R); if (!clip.a(x, y)) continue; L.rect(x, y - 1, 2, 1, IR[6]); L.rect(x, y, 2, 1, IR[5]); L.rect(x, y + 1, 2, 1, IR[0]); }
}
// the way in: a passage of ribbed arches going back into the red
function gullet(L, J, clip, o = {}) {
  paint(L, clip, (x, y) => {
    const [s, t] = J.st(x, y), dx = abs(t - 1) / 15, dy = (s - 28) / (s > 28 ? 30 : 26), r = Math.hypot(dx, dy) + (s > 28 ? dx * 0.16 : 0);
    const w = r * 5.2, i = floor(w), q = w - i;
    if (o.deep) return GUT[r < 0.9 ? 0 : 1];                             // shut: only the red of it, low
    if (r < 0.44 || q < 0.45) return GUT[r < 0.8 ? 0 : 1]; return GUT[clamp(i - 2 + (t < 0 ? 1 : 0), 1, 3)];
  });
}
// the judas window: a frame of iron, the dark, the eyes, the bars. Leaning, it is drawn along the leaf, and each eye keeps its feet under it
function judas(L, J, p, off, tilt) {
  const [cx, cy] = J.at(55 + off, 0).map(R), pair = EYES[p.eyes];
  if (!tilt) {
    L.rect(cx - 9, cy - 5, 18, 10, IR[3]); L.rect(cx - 9, cy - 5, 18, 1, IR[5]); L.rect(cx - 9, cy - 4, 1, 9, IR[5]); L.rect(cx - 8, cy + 4, 17, 1, IR[1]); L.rect(cx + 8, cy - 4, 1, 8, IR[1]);
    L.rect(cx - 8, cy - 4, 16, 8, MAR[0]); if (pair) L.blit(pair, cx - 7 + p.look, cy - 3);
    for (const i of [-5, 0, 4]) L.rect(cx + i, cy - 4, 1, 8, IR[i === 4 ? 3 : 4]);
    return;
  }
  const s = 55 + off, m = poly(L, J.pts([[s - 5, -9], [s + 5, -9], [s + 5, 9], [s - 5, 9]])), h = poly(L, J.pts([[s - 4, -8], [s + 4, -8], [s + 4, 8], [s - 4, 8]]));
  paint(L, m, (x, y) => (h.a(x, y) ? MAR[0] : !m.a(x, y - 1) || !m.a(x - 1, y) ? IR[5] : !m.a(x, y + 1) ? IR[1] : IR[3]));
  if (pair) for (const d of [0, 1]) { const g = pair.crop(d ? 7 : 2, 0, 6, 5), q = J.at(s, d ? 3 : -2.4).map(R), l = new Img(L.w, L.h); l.blit(g, q[0] - 3 + p.look, q[1] - 2); paint(L, both(l, h), (x, y) => l.get(x, y)); }
  for (const t of [-4.4, 0, 4.4]) L.line(...J.at(s - 3.6, t).map(R), ...J.at(s + 3.6, t).map(R), IR[t > 0 ? 3 : 4]);
}
// how far the frame leans at the height s of it, bow and all
const leanAt = (p, s) => p.lean + Math.atan(p.bow * 2 * s / 4900) * 180 / PI;
// his arms on the keystone, in the grid that was set for that lean
function arms(st, W, p) { const g = crestAt(SHIELD, leanAt(p, 75)); st.part((L) => st.stamp(L, g.img, g.pivot, W(75.5, 0)), { sep: FR[0] }); }

// a block of the wall: s0..s1, t0..t1, tone k. A block sits square on the grid (the courses step over a small lean); thrown over, it goes with the door
function block(L, J, s0, s1, t0, t1, k, tilt, Rp = WL) {
  if (tilt) { const m = poly(L, J.pts([[s0, t0], [s1, t0], [s1, t1], [s0, t1]])); paint(L, m, (x, y) => { let v = k; if (!m.a(x, y - 1) || !m.a(x + 1, y - 1)) v += 2; else if (!m.a(x, y + 1)) v -= 2; else if (!m.a(x - 1, y)) v += 1; else if (!m.a(x + 1, y)) v -= 1; else { const [s, t] = J.st(x, y), q = hash(floor(t / 3) + s0, floor(s / 2) + t0, 5); v += q > 0.82 ? 1 : q < 0.2 ? -1 : 0; } return Rp[clamp(v, 0, 7)]; }); return; }
  const c = J.at((s0 + s1) / 2, (t0 + t1) / 2), w = R(t1 - t0), h = R(s1 - s0); slab(L, R(c[0] - w / 2), R(c[1] - h / 2), w, h, k, s0, t0, Rp);
}
function slab(L, x0, y0, w, h, k, s0, t0, Rp = WL) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    if ((j === 0 || j === h - 1) && (i === 0) && hash(s0, t0, 3) > 0.3) continue;                   // a corner knocked off
    let v = k; if (j === 0) v += 2; else if (j === h - 1) v -= 2; else if (i === 0) v += 1; else if (i === w - 1) v -= 1;
    else { const q = hash(floor(i / 3) + s0, floor(j / 2) + t0, 5); v += q > 0.82 ? 1 : q < 0.2 ? -1 : 0; }
    L.px(x0 + i, y0 + j, Rp[clamp(v, 0, 7)]);
  }
}
// the piece of wall on its back: its courses broken off at every length: [s0, s1, t0, t1, tone]
const WALL = [
  [1, 7, -29, -20, 3], [7, 13, -26, -18, 4], [13, 19, -33, -24, 3], [13, 19, -24, -18, 4], [19, 25, -28, -18, 3], [25, 31, -35, -27, 4], [25, 31, -27, -18, 3],
  [31, 37, -29, -19, 4], [37, 43, -34, -25, 3], [37, 43, -25, -18, 4], [43, 49, -30, -20, 3], [49, 55, -36, -27, 4], [49, 55, -27, -18, 3], [55, 61, -28, -17, 4], [61, 67, -24, -13, 3],
  [55, 61, 14, 26, 3], [61, 66, 12, 21, 4],
];
// where each block of it lies when the door has gone over, [x, y] its top left corner, and the key it lets go on: a heap, and the door on it
const HEAP = [[-22, -6, 4], [-31, -6, 4], [-40, -6, 3], [-34, -11, 3], [-50, -6, 4], [-60, -6, 3], [-44, -11, 4], [-69, -6, 3], [-79, -6, 2], [-56, -11, 3], [-66, -12, 3], [-88, -6, 2], [-75, -12, 2], [-97, -5, 2], [-84, -12, 3], [9, -6, 3], [20, -5, 2]];

// one of the stone arms, its muscles cut by a mason: from the shoulder under its capital to the wrist
function arm(st, a, h, o) {
  const q = ikp(a, h, ...(o.l || [24.5, 23]), o.bend), e = q.mid, end = q.end, base = o.base ?? 0.5, ST = dim(MARBLE, o.shade || 0);
  if (o.rise) st.part((L) => sculpt(L, Array.from({ length: 18 }, (_, i) => { const c = st.P(a), t = i * PI / 9; return [c[0] + 7 * cos(t), c[1] - 1 + 6.4 * sin(t)]; }), ST, { bevel: 4.4, base: base + 0.02, contrast: 0.62, dome: 0.16 }), { sep: ST[0] });   // the round of the shoulder, up over the end of the lintel
  st.part((L) => {
    const f = st.limb(L, a, e, 5.4, 4.2, ST, { belly: 0.3, at: 0.4, bevel: 3.6, base, contrast: 0.6, dome: 0.12 }), J = f.J, n = f.n;
    for (const w of [[[4, 1.4], [n * 0.45, 2.4], [n - 5, 0.4]], [[n * 0.3, -2.2], [n * 0.62, -1.6]]]) engrave(L, w.map(([s, t]) => J.at(s, t)), ST, f.mask, { dark: 3, lip: false });
    crack(L, J.at(n * 0.62, 4.4), J.a - 70, 6, ST, f.mask, { seed: o.seed + 3, fork: false, dark: 1, light: 6 });
  }, { sep: ST[0] });
  st.part((L) => {
    const f = st.limb(L, e, end, 5, 3.4, ST, { belly: 0.3, at: 0.26, bevel: 3.2, base, contrast: 0.6, dome: 0.12 }), J = f.J, n = f.n;
    engrave(L, [J.at(3, 1.6), J.at(n * 0.5, 1.2), J.at(n - 6, 0)], ST, f.mask, { dark: 3, lip: false });
    crack(L, J.at(n * 0.5, -4), J.a + 64, 6, ST, f.mask, { seed: o.seed, fork: false, dark: 1, light: 6 });
    // the pin its elbow turns on
    const c = J.at(1.5, 0).map(R); L.rect(c[0] - 1, c[1] - 1, 4, 4, IR[1]); L.rect(c[0] - 1, c[1] - 1, 3, 3, IR[4]); L.rect(c[0] - 1, c[1] - 1, 2, 2, IR[6]);
    // an iron cuff at the wrist: what held the frame to the wall
    cuff(L, J, n);
  }, { sep: ST[0] });
  return { e, end };
}
// what they are while it is a door: a pilaster on a plinth, square and plain, a course line where the elbow is and three
// flutes in the foot of it
function pilaster(st, J, d, n) {
  const Q = dim(MARBLE, n), t = (v) => d * v, box = (s0, s1, a, b) => J.pts([[s0, t(a)], [s1, t(a)], [s1, t(b)], [s0, t(b)]]), base = d < 0 ? 0.56 : 0.46;
  st.part((L) => {
    const m = sculpt(L, box(8, 47, 14.6, 25.4), Q, { bevel: 2.2, base, contrast: 0.5 });
    for (const [a, b] of [[12, 24], [30, 42]]) for (const v of [18, 22]) { const x = R(J.at(a, t(v))[0]), y0 = R(J.at(b, 0)[1]), y1 = R(J.at(a, 0)[1]); L.rect(x, y0, 1, y1 - y0, Q[2]); L.rect(x + 1, y0, 1, y1 - y0, Q[5]); }
    engrave(L, [J.at(27, t(15.4)), J.at(27, t(25))], Q, m, { dark: 1, light: 6 });
  }, { sep: FR[0] });
  st.part((L) => {
    sculpt(L, box(0, 7.6, 13.8, 26.6), Q, { bevel: 1.8, base: base + 0.04, contrast: 0.5 }); sculpt(L, box(7.6, 10, 13.2, 27.2), Q, { bevel: 1.2, base: base + 0.12, contrast: 0.5 });
    for (const v of [17.2, 20.2, 23.2]) { const [x, y] = J.at(6, t(v)).map(R); L.rect(x, y, 1, 5, Q[1]); }
  }, { sep: Q[0] });
}
function cuff(L, J, n) { const m = poly(L, J.pts([[n - 5, -4.8], [n - 1, -5], [n - 1, 5], [n - 5, 4.8]])); paint(L, m, (x, y) => { const [s, t] = J.st(x, y), u = s - (n - 5), k = -t * (J.n[0] < 0 ? -1 : 1); return IR[clamp((u < 1.1 ? 4 : u < 2.8 ? 3 : 1) + (k > 2 ? 1 : k < -2 ? -1 : 0), 0, 6)]; }); }

const halfW = (P, s) => { for (let i = 0; i + 1 < P.length; i++) if (s >= P[i][0] && s <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (s - P[i][0]) / (P[i + 1][0] - P[i][0])); return s < P[0][0] ? P[0][1] : 0; };
const GROOVE = [[0, 19], [50, 18.4], [56, 17.6], [62, 15.2], [67, 12.2], [72, 8.6], [77, 4], [79, 1.4]];
// the leaf swung out of the way, on its hinges at our left: narrower as it turns, its free edge nearer us and so taller; past square we see the back of it
function swung(L, J, deg) {
  const c = cos(deg * PI / 180), z = sin(deg * PI / 180) * 0.13, M = ([s, t]) => { const u = (t + 14) / 28; return J.at(30 + (s - 30) * (1 + z * u), -14 + 28 * u * c); };
  const pts = []; for (let i = 0; i <= 14; i++) { const t = -14 + 2 * i; pts.push([halfAt(t), t]); } for (let i = 14; i >= 0; i--) pts.push([3, -14 + 2 * i]);
  const m = poly(L, pts.map(M)), back = c < 0;
  paint(L, m, (x, y) => {
    const [s1, t1] = J.st(x, y), u = clamp((t1 + 14) / (28 * c || 0.01), 0, 1), t = -14 + 28 * u, s = 30 + (s1 - 30) / (1 + z * u), n = max(0, BOARD.findIndex((b) => t < b.t + b.w)), b = BOARD[n], v = t - b.t;
    if (abs(s - 55) < 4 && abs(t) < 8) return abs(abs(t) - 4) < 2.6 && abs(s - 55) < 2 ? (abs(s - 55) < 1 ? FL[4] : FL[2]) : MAR[0];
    if (abs(s - 55) < 5.4 && abs(t) < 10) return IR[4];
    if (back) for (const q of [13, 46]) if (abs(s - q) < 3.2) return OAK[s > q + 1.6 ? 5 : s < q - 2 ? 1 : 4];                      // the ledges it is nailed to
    if (back && abs(s - (13 + 33 * u)) < 3) return OAK[3];                                                                       // and the brace
    if (!back) for (const q of [9.5, 45]) if (abs(s - q) < 2.2) return IR[s > q + 1 ? 5 : s < q - 1.2 ? 1 : 3];
    if (v > b.w - 1.2) return OAK[0]; return OAK[clamp(b.k - (back ? 1 : 0), 1, 4)];
  });
  const a = M([4, 14]), b = M([49, 14]); for (const [d, q] of [[0, OAK[5]], [-1, OAK[2]]]) L.line(R(a[0]) + d, R(a[1]), R(b[0]) + d, R(b[1]), q);   // the edge of it, a board's thickness
}
const halfAt = (t) => { const q = abs(t); for (let i = INNER.length - 1; i > 0; i--) if (q >= INNER[i][1] && q <= INNER[i - 1][1]) return lerp(INNER[i][0], INNER[i - 1][0], (q - INNER[i][1]) / ((INNER[i - 1][1] - INNER[i][1]) || 1)); return 50; };

function door(st, p) {
  const J = bowed(joint(st.P([p.x, -p.y + p.sink]), 180 - p.lean, 1), p.bow), W = (s, t) => { const q = J.at(s, t); return [q[0] - st.frame.ox, q[1] - st.frame.oy]; }, tilt = abs(p.lean) > 12.5;
  // ---- the wall on its back
  st.part((L) => { for (const [n, [s0, s1, t0, t1, k]] of WALL.entries()) {
    if (p.fall === undefined || p.fall < HEAP[n][2]) { block(L, J, s0, s1, t0, t1, k - 1, tilt); continue; }
    const [hx, hy, at0] = HEAP[n], a = W(s1, t0), t = min(1, (p.fall - at0 + 1) / 2.4), q = [lerp(a[0], hx, t), lerp(a[1], hy, t * t)].map(R), P = st.P(q); slab(L, P[0], P[1], R(t1 - t0), R(s1 - s0), k - 1, s0, t0);
  } });
  // ---- its feet
  if (p.feet) for (const [i, [x, y]] of p.feet.entries()) st.part((L) => {
    st.limb(L, W(2, i ? 13 : -13), [x, y - 7], 6, 3.8, ST, { belly: 0.1, bevel: 3, base: i ? 0.46 : 0.58, contrast: 0.54 }); st.stamp(L, PAW.img, PAW.pivot, [x, y - 9]);
  }, { sep: ST[0] });
  if (p.stub) for (const t of [-12, 12]) st.part((L) => {                                               // ... and gone over, the soles of them
    sculpt(L, J.pts([[3, t - 5], [-5, t - 3.6], [-9, t - 6], [-12, t - 5], [-12, t + 5], [-9, t + 6], [-5, t + 3.6], [3, t + 5]]), ST, { bevel: 2.4, base: t > 0 ? 0.6 : 0.42, contrast: 0.56 }); for (const d of [-2.4, 1, 4]) L.line(...J.at(-9, t + d).map(R), ...J.at(-11.6, t + d).map(R), ST[1]);
  }, { sep: ST[0] });
  // ---- the frame: a ring of dressed stone with a hollow run round it, and a gilt fillet about the way in
  const outer = poly(st.frame.layer(), J.pts(sym(OUTER))), inner = poly(st.frame.layer(), J.pts(sym(INNER)));
  st.part((L) => {
    for (const [s, t] of [[59, 19.6], [68, 14.8], [77, 7.6]]) for (const d of [-1, 1]) { if (d < 0 && s < 60) continue; const g = crestAt(d < 0 ? CROCK.L : CROCK.R, leanAt(p, s)); st.stamp(L, g.img, g.pivot, W(s, t * d)); }
    const g = crestAt(FLEUR, leanAt(p, 83)); st.stamp(L, g.img, g.pivot, W(83, 0));
  });
  st.part((L) => {
    const ring = minus(outer, inner), seat = (s, t) => (s < 50 ? floor(s / 13) : 4 + floor(Math.atan2(s - 50, abs(t)) / 0.36));
    sculpt(L, ring, FR, { bevel: 2.6, base: 0.55, contrast: 0.5, fn: (x, y, v) => { const [s, t] = J.st(x, y), n = seat(s, t) * 2 + (t > 0 ? 1 : 0); return v + (hash(n, 4, 9) - 0.5) * 0.16 + (hash(floor(s / 2), floor((t + 40) / 3), 6) > 0.86 ? -0.13 : 0); } });
    for (const d of [-1, 1]) {
      for (const s of [13, 26, 39]) engrave(L, [J.at(s, 14 * d), J.at(s, 22 * d)], FR, ring, { dark: 0, light: 5 });
      for (const [a, b] of [[[50, 14], [50, 22.6]], [[55.4, 12.8], [59, 20.6]], [[60.6, 10.4], [67, 16.6]], [[65, 7], [73.6, 11.2]]]) L.line(...J.at(a[0], a[1] * d), ...J.at(b[0], b[1] * d), FR[0]);
      for (let i = 0; i + 1 < GROOVE.length; i++) { const a = GROOVE[i], b = GROOVE[i + 1]; lineOn(L, J, [a[0], a[1] * d], [b[0], b[1] * d], FR[d < 0 ? 1 : 0]); lineOn(L, J, [a[0], (a[1] - 1) * d], [b[0], (b[1] - 1) * d], FR[d < 0 ? 4 : 5]); }
    }
    paint(L, ring, (x, y) => { const [s, t] = J.st(x, y), e = abs(t) - halfW(INNER, s); if (s < 5 || s > 74 || e > 2.2 || (s > 70.6 && abs(t) > 2.6)) return 0; if (hash(floor(s / 5), t > 0 ? 1 : 0, 3) < 0.12) return 0; return AU[e > 1.1 ? (t < 0 ? 4 : 2) : (t < 0 ? 2 : 3)]; });
  }, { sep: WL[0] });
  // ---- the way in, and the leaf across it: whole, in its two halves, or swung aside and nothing there at all
  const leaf = (which) => (L) => { if (which <= 0) half(L, J, -1, p.dn, inner); if (which >= 0) half(L, J, 1, p.up, inner); if (which <= 0) strap(L, J, 9.5 - p.dn, -14, 13, inner); if (which >= 0) { strap(L, J, 45 + p.up, -14, 13, inner); judas(L, J, p, p.up, tilt); } };
  if (!p.swing) st.part((L) => {
    if (p.whole) { boards(L, J, inner, p.whole === 1); strap(L, J, 9.5, -14, 13, inner); strap(L, J, 45, -14, 13, inner); judas(L, J, p, 0, tilt); return; }
    gullet(L, J, inner, { deep: !p.coil });
    if (p.coil && !p.gulp && !tilt) { const c = J.at(41, 1).map(R); L.rect(c[0], c[1] - 9, 1, 9, AU[1]); L.blit(BELL, c[0] - 3, c[1]); }
    leaf(0)(L);
  });
  // ---- his arms on the keystone; the sill; the capitals over the arms
  arms(st, W, p);
  const u = p.sink, sill = (L) => sculpt(L, J.pts([[u, -23], [5 + u, -23], [5 + u, -9], [4.2 + u, 0], [5 + u, 9], [5 + u, 23], [u, 23]]), FR, { bevel: 1.8, base: 0.62, contrast: 0.5 }); st.part(sill, { sep: OAK[0] });
  if (p.swing) st.part((L) => swung(L, J, p.swing), { sep: FR[0] });
  const caps = () => { for (const d of [-1, 1]) st.part((L) => {
    sculpt(L, J.pts([[46, d * 15.6], [50, d * 14.6], [50, d * 25.4], [46, d * 24]]), FR, { bevel: 1.6, base: d < 0 ? 0.56 : 0.46, contrast: 0.5 });
    sculpt(L, J.pts([[50, d * 13.6], [53.4, d * 13.6], [53.4, d * 26.4], [50, d * 26.4]]), FR, { bevel: 1.4, base: d < 0 ? 0.68 : 0.56, contrast: 0.5 });
  }, { sep: FR[0] }); };
  return { J, W, caps, leaf, inner, sill };
}

// the carpet: it comes down out of the throat, behind the upper teeth. A runner of the castle's red between two gilt borders, wet where it has been in the mouth. pts [x, y, half
// width]; ph: how far along its pattern begins
const smooth = (pts) => { const sm = []; for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k < 6; k++) { const t = k / 6, a = pts[max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[min(pts.length - 1, i + 2)]; sm.push(b.map((_, q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))); } sm.push(pts[pts.length - 1]); return sm; };
const along = (sm) => { let n = 0; for (let i = 1; i < sm.length; i++) n += len(sub(sm[i], sm[i - 1])); return n; };
const upTo = (sm, l) => { const o = [sm[0]]; let n = 0; for (let i = 1; i < sm.length; i++) { const d = len(sub(sm[i], sm[i - 1])); if (n + d >= l) { o.push(sm[i - 1].map((v, q) => lerp(v, sm[i][q], (l - n) / (d || 1)))); return o; } o.push(sm[i]); n += d; } return o; };
function runner(st, sm, o = {}) {
  const tot = along(sm), dark = o.dark || 7; let mask = null;
  st.part((L) => { ribbon(L, sm.map((q) => st.P(q)), sm.map((q) => q[2]), (s, u, x, y, nx, ny) => {
    const v = 0.5 + (nx * LIGHT[0] + ny * LIGHT[1]) * s * 0.4, e = abs(s);
    if (u < dark) return u < dark * 0.34 ? GUT[0] : u < dark * 0.66 || e > 0.7 ? RUG[0] : RUG[1];                               // where it is rooted: up in the dark, no border to be seen
    if (!o.open && u > tot - 2) return AU[v > 0.5 ? 4 : 2];
    if (e > 0.62 && e < 0.86) return AU[v > 0.55 ? 4 : v > 0.42 ? 3 : 2];
    if (e >= 0.86) return RUG[v > 0.55 ? 3 : 1];
    const m = ((u + 3 + (o.ph || 0)) % 10) - 5; if (abs(m) + e * 5 < 2.2) return AU[v > 0.5 ? 4 : 3];
    return RUG[clamp(floor(1.4 + v * 3.4), 1, 4)];
  }, { flat: true }); mask = Img.from(L); }, { sep: MAR[0] });
  return Object.assign(sm[sm.length - 1].slice(), { mask });
}
// the carpet rolled up, seen from the end of the roll: turn on turn of red with the gilt of its border between
// (dim: held back in the throat, two steps down, with the light on its upper edge and nowhere else)
function roll(st, c, r, ph, dim) {
  st.part((L) => {
    const C = st.P(c).map(R), m = new Img(L.w, L.h); m.circle ? m.circle(C[0], C[1], r, ON) : m.poly(Array.from({ length: 28 }, (_, i) => [C[0] + r * cos(i * PI / 14), C[1] + r * sin(i * PI / 14)]), ON);
    paint(L, m, (x, y) => { const dx = x - C[0], dy = y - C[1], q = Math.hypot(dx, dy), g = (q + (Math.atan2(dy, dx) / (2 * PI)) * 3.4 + ph + 34) % 3.4, up = -dy * 0.8 - dx * 0.5; if (dim) { if (q > r - 1.3) return RUG[up > r * 0.45 ? 3 : 0]; if (q < 1.3) return MAR[0]; return g < 1.05 ? AU[up > r * 0.4 ? 2 : 1] : g < 1.9 ? MAR[0] : RUG[up > r * 0.4 ? 1 : 0]; } if (q > r - 1.1) return RUG[up > r * 0.3 ? 4 : up < -r * 0.3 ? 1 : 2]; if (q < 1.3) return MAR[0]; return g < 1.05 ? AU[up > 0 ? 4 : 2] : g < 1.9 ? RUG[0] : RUG[up > r * 0.35 ? 4 : up < -r * 0.2 ? 2 : 3]; });
  }, { sep: MAR[0] });
}
// where the tongue goes: down out of the throat, over the lower lip and the sill and along the floor (l: how much of it is
// out); { fly }: flat out at a man's chest, the roll leading; { path }: falling, and drawn in. Returns its end
const FLY = -35.5, FLY2 = -45;           // ... rooted; and on its feet, where a man who ducks is under it
function tongue(st, W, p) {
  const T = p.tongue, y = p.y, g = T.g || 0, FY = p.feet ? FLY2 : FLY, root = [[...W(38.4 + p.up * 0.7, 0.6), 5], [...W(33 + p.up * 0.3, 0.8), 7.5], [...W(28 - g * 0.3, 1.2), 9.5]], mouth = [...root, [...W(22, 2), 11], [...W(14, 3), 11.5], [...W(7, 6), 11]], x0 = mouth[5][0];
  if (T.ball) { const c = W(28, 1.5); roll(st, c, T.ball, T.ball, true); return null; }
  if (T.lie) {                                                                                        // dead: it slides out over the lip and down on to the floor
    const a = [[...W(33, 1), 6], [...W(27, 1), 8], [...W(26, -6), 8], [...W(23, -11), 7], [W(20, 0)[0] + 3, -6, 6], [W(20, 0)[0] + 13, -3, 5], [W(20, 0)[0] + 23, -3, 5]], sm = smooth(a); return runner(st, upTo(sm, along(sm) * T.lie));
  }
  if (T.fly) {
    const E = T.fly, r = T.roll, d = T.sag || 0, a = W(31, 5), q = runner(st, smooth([root[0], [...W(34 + p.up * 0.3, 1.4), 9], [a[0], FY + 0.5, 12], [a[0] + 9, FY, 12.5], [lerp(a[0] + 9, E - r, 0.5), FY + d * 0.6, 12], [E - r, FY + d, 12]]), { open: true, ph: E, dark: 19 });
    roll(st, [E - r, FY + d], r, E * 0.7); return Object.assign([E - 2, FY, 4], { mask: q.mask });
  }
  if (T.path) return runner(st, smooth([root[0], root[1], ...T.path]), { dark: 15 });
  if (T.floor) return runner(st, smooth([...mouth, ...T.floor.map(([x, v, w]) => [x0 + x, v, w])]));
  const c = T.c || 0, v = p.air || 0, sm = smooth([...mouth, [x0 + 6, -4 - y * 0.42, 8.5], [x0 + 15, -3 - v, 6], [x0 + 23, -4 - v - c * 0.3, 6.5], [x0 + 28, -5 - v - c, 6.5], [x0 + 31, -7 - v - c * 1.6, 6]]);
  return runner(st, T.l < 1 ? upTo(sm, along(sm) * T.l) : sm);
}
// the bracket and the lantern
function lantern(st, W, p) {
  const out = p.crane, a = W(63, 18), b = W(66, out);
  st.part((L) => {
    const A = st.P(a).map(R), B = st.P(b).map(R), C0 = st.P(W(53, 20)).map(R);
    if (out < 24) return;                                                                              // swung round behind the arm: only the lantern is seen
    for (const [o, c] of [[1, IR[1]], [0, IR[3]], [-1, IR[5]]]) L.line(A[0], A[1] + o, B[0], B[1] + o, c);
    const q = [C0, st.P(W(55, lerp(20, 27, clamp((out - 20) / 17)))), st.P(W(60, min(30, out - 2))), st.P(W(64.5, min(30, out - 2)))].map((v) => v.map(R)); for (let i = 0; i < 3; i++) { L.line(...q[i], ...q[i + 1], IR[4]); L.line(q[i][0], q[i][1] + 1, q[i + 1][0], q[i + 1][1] + 1, IR[2]); }
    L.rect(B[0] - 1, B[1] - 3, 3, 3, IR[4]); L.px(B[0] - 1, B[1] - 3, IR[6]); L.rect(B[0] - 1, B[1], 1, 3, IR[3]);
  }, { sep: INK });
  if (p.fling) {
    // thrown back on its chain, over the arch
    const ring = at(b, -7, -3), A = st.P(at(b, -1, 0)).map(R), B2 = st.P(ring).map(R);
    st.part((L) => { for (let i = 0; i <= A[0] - B2[0]; i++) L.rect(A[0] - i, R(lerp(A[1], B2[1], i / max(1, A[0] - B2[0]))), 1, 2, IR[i % 3 === 1 ? 2 : 5]); }); st.part((L) => st.stamp(L, LAMPBACK.img, LAMPBACK.pivot, ring), { sep: INK });
    return { clear: () => 0, hook: at(b, -1, 2), ring, wick: at(ring, -9, -3), lit: true };
  }
  let ring = at(b, -1 + p.lamp[1], 7);
  if (p.fall > 4) ring = [[10, -46], [22, -28], [30, -15], [31, -15], [31, -15]][p.fall - 5]; else ring[1] = min(ring[1], -15);
  const hung = p.fall === undefined || p.fall < 5, hook = at(b, -1, 2), box = (q) => { const c = st.P(ring).map(R), o = []; for (let y = -7; y < 17; y++) for (let x = -7; x < 8; x++) o.push(q.get(c[0] + x, c[1] + y) >>> 0); return o; };
  const was = box(st.frame.img).slice(15 * 7).some((c) => c >>> 24);                                   // is anything else painted where it hangs? (the module hangs a live one there if there is not)
  if (hung) st.part((L) => { const A = st.P(hook).map(R), B2 = st.P(ring).map(R); for (let i = 0; i <= B2[1] - A[1]; i++) { const x = R(lerp(A[0], B2[0], i / max(1, B2[1] - A[1]))); L.px(x, A[1] + i, IR[i % 3 === 1 ? 2 : 5]); } });
  const g = LAMP[p.lamp[0]]; st.part((L) => st.stamp(L, g.img, g.pivot, ring), was ? { sep: INK } : {}); const now = box(st.frame.img);
  return { clear: () => (hung && !was && box(st.frame.img).every((c, i) => c === now[i]) ? 1 : 0), hook, ring, wick: at(ring, 0, 9), lit: p.lamp[0] < 3 };
}

// the stage's own finish, but the moon lies only on ledges two pixels wide or more: on the steep outside of an arm it came out as beads
function done(st, { body, anch, fl }) {
  const F = st.frame, keep = (c) => KEEP.has(c); despeckle(F.img, { keep });
  const src = Img.from(F.img), open = (x, y) => src.a(x, y) && !src.a(x, y - 1);
  rim(F.img, { cap: 1, keep: (c) => c === INK || keep(c), only: (x, y) => open(x - 1, y) || open(x + 1, y) });
  F.finish({}); clipBelow(F.img, F.oy);
  return { F, boxes: st.boxes, tip: (st.tip || [0, -40]).map(R), body: body.map(R), anch, fl: fl.map((q) => q.map(R)) };
}

const HAND = { up: GRIP.up, down: GRIP.down, claw: CLAW, wide: REACH, flung: FLUNG, hook: HOOK };
// an open hand goes on the way the forearm goes: up, down, or out to a side
const openHand = (e, w) => { const [x, y] = sub(w, e); return abs(x) > abs(y) * 1.15 ? ['claw', x < 0] : [y < 0 ? 'wide' : 'down', false]; };
const dim2 = (a, r) => dir(a).map((v) => v * r);
export function draw(k, f) {
  const l0 = LIGHT[0]; LIGHT[0] = -abs(l0);                                          // one lamp, upper left (the kit's stands to the right): put back below
  try {
    const st = stage(k, f), hit = st.hit; st.hit = (a, b = a, r = 6) => { st.tip = b; hit(a, b, r); }; st.aim = (q) => { st.tip = q; };
    const p = poseOf(f), j = f.j, D = door(st, p), { W, J, caps } = D, seam = { sep: ST[0] }, sL = W(46 + 8 * p.rise, -20 - 2 * p.rise - p.swell), sR = W(46 + 8 * p.rise, 20 + 2 * p.rise + p.swell), front = p.fall === undefined && !p.fling;          // (the bracket stands out toward us: the lantern hangs in front of the arm)
    let lamp = front ? null : lantern(st, W, p); const to = (q) => (typeof q.h === 'function' ? q.h(W) : q.h);
    let tipR = null, end = null;
    const limb = (q, sh, side) => {
      const a = arm(st, sh, to(q), { bend: q.bend, l: q.l, seed: side ? 9 : 5, base: side ? 0.42 : 0.52, shade: p.shade, rise: p.rise > 0.5 });
      if (q.g === 'fist') { const g = inShade(side ? FIST.R : FIST.L, p.shade); st.part((L) => st.stamp(L, g.img, g.pivot, [R(a.end[0]), R(a.end[1])]), seam); }
      else if (q.g) { const [n, fl] = q.g === 'open' ? openHand(a.e, a.end) : [q.g, q.g === 'hook' && side > 0], g = HAND[n]; st.part((L) => st.stamp(L, g.img, g.pivot, a.end, fl), seam); }
      return a.end;
    };
    if (p.tongue && p.tongue.ball) tongue(st, W, p);
    if (p.rise > 0.5) caps();
    if (p.gulp) { tipR = limb(p.aR, sR, 1); st.part((L) => { const c = st.P(tipR).map(R), m = both(poly(L, [[-6, -5], [-2, -7], [2, -6], [3, -2], [2, 3], [3, 6], [-2, 7], [-6, 5], [-8, 0]].map(([x, y]) => [c[0] + x, c[1] + y])), D.inner); paint(L, m, () => GUT[0]); }); st.part(D.leaf(-1)); st.part(D.sill, { sep: OAK[0] }); limb(p.aL, sL, 0); }
    else if (p.post) for (const d of [-1, 1]) pilaster(st, J, d, p.post);
    else { limb(p.aL, sL, 0); const was = Img.from(st.frame.img); tipR = limb(p.aR, sR, 1); st.arm = (i) => st.frame.img.d[i] !== was.d[i]; }
    if (p.rise <= 0.5) caps();
    if (front) lamp = lantern(st, W, p);
    if (p.tongue && !p.tongue.ball) {
      end = tongue(st, W, p);                                                          // ... and the upper teeth come down again in front of the root of it
      const m = end.mask, T = new Img(m.w, m.h); if (!p.whole && p.fall === undefined) { half(T, J, 1, p.up, D.inner); st.part((L) => paint(L, both(T, m), (x, y) => T.get(x, y))); }
    }
    const body = blows(st, f, p, W, tipR, end);
    const anch = { lamp: lamp.hook, bulb: lamp.ring, lit: [p.lamp[0], lamp.clear()], hang: W(56, -34) }; if (end && !p.tongue.fly && p.tongue.lie === undefined) anch.tip = [end[0] - 3, end[1]];
    if (st.tip) anch.hot = st.tip;
    return done(st, { body, anch, fl: lamp.lit ? [lamp.wick] : [] });
  } finally { LIGHT[0] = l0; }
}
// what each move strikes with, and where; its tell's glint; the body's box
function blows(st, f, p, W, hand, end) {
  const j = f.j, two = f.second, top = two ? 80 : 71; let body = [-19, -top, 38, 69];
  if (f.name === 'tongue') {
    if (j < 5) st.aim(W(31, p.tongue && p.tongue.ball ? p.tongue.ball + 1 : 8));
    else if (j < 9) { const E = p.tongue.fly, y = two ? FLY2 : FLY, r = two ? 11 : 11.5; if (j === 5) st.aim([E - 6, y]); else { st.hit([18, y], [E - 23, y], 6.5); st.hit([E - r, y], [E - r, y], r); } }
  } else if (f.name === 'jaws') {
    if (j < 6) st.aim(W(35 + p.up, 1));
    else if (j < 9) {
      // two jaws, each a chain of its own, open toward him: as high, as low and as far as they always were (on foot and rooted)
      const [E, u0, u1, l0, l1] = (two ? [[36, -53, -61, -37, -29], [45, -52, -65, -36, -23], [43, -51, -63, -35, -23]] : [[36, -40, -48, -30, -22], [45, -43, -56, -27, -14], [43, -42, -54, -28, -16]])[j - 6]; st.hit([10, u0], [E, u1], 5); st.hit([10, l0], [E, l1], 5);
      if (j === 6) st.part((L) => { for (const [s, t, a] of [[30, -9, 1], [31, 0, 0], [28, 8, 1]]) { const c = st.P(W(s, t)).map(R); L.rect(c[0] - 3, c[1], 7, 1, RAW[5]); L.rect(c[0] - 1, c[1] - 2 - a, 2, 5 + a, FL[5]); } });
    }
    if (j > 6 && j < 11) body = [-10, -76, 44, 76]; else if (j < 5) body = [-29, -top, 40, 69];
  } else if (f.name === 'crawl') {
    if (j < 6) st.aim(at(hand, 3, -9)); else if (j < 9) {
      const c = at(hand, 7, 0); st.hit(...[[[50, -56], [59, -36]], [[56, -51], [68, -32]], [[55, -44], [66, -24]]][j - 6], 7);
      // three thin streaks, one behind each finger, and the air between them
      if (j < 8) st.part((L) => { const S = W(54, 22), q = at(hand, 13, -6), a1 = angOf(S, q), r = len(sub(q, S)); for (const i of [0, 1, 2]) {
        const n = 16, from = (j === 6 ? [112, 104, 92] : [84, 76, 66])[i], to = [8, 10, 14][i], P = Array.from({ length: n + 1 }, (_, m) => st.P(add(S, dim2(a1 + lerp(from, to, m / n), r - 3 - i * 5))));
        ribbon(L, P, P.map((_, m) => lerp(1, 2.6, m / n)), (t, uu) => { const k = uu / along(P.map((z) => [...z])); return MARBLE[k > 0.44 ? 7 : k > 0.2 ? 5 : 4]; }, { flat: true }); } if (st.arm) for (let i = 0; i < L.d.length; i++) if (L.d[i] && st.arm(i)) L.d[i] = 0; });      // (they pass behind the arm)
    }
    if (j > 5 && j < 11) body = [-12, -top - 2, 42, 71];
  } else if (f.name === 'trap') { st.aim(W(34, 2)); if (j > 0 && j < 10) body = [-14, -top, 42, 69]; }
  else if (f.name === 'death') { const c = W(42, 0); body = j < 4 ? [-24, -72, 40, 70] : [c[0] - 30, min(-24, c[1] - 26), 60, max(24, -(c[1] - 26))]; }
  else if (f.name === 'dodge') body = [-19, -top - 10, 38, 69];
  return body;
}

// ---------------------------------------------------------------- what the module hangs and opens: the live lantern (lamp0..2), the trapdoor
// under his feet (lid0..3: the light in the seams, the lids going up, open) and the hand that comes up through it (grab0..3)
export function props(atlas, k) {
  const l0 = LIGHT[0]; LIGHT[0] = -abs(l0);
  try {
    const piece = (name, fn, w = 64, h = 96) => { const st = stage(k, { name, j: 0 }, { w, h, ox: w / 2 }); fn(st); const F = st.frame; despeckle(F.img, { keep: (c) => KEEP.has(c) }); F.finish({}); clipBelow(F.img, F.oy); atlas.add(name, F.img, { ox: F.ox, oy: F.oy }); };
    for (const i of [0, 1, 2]) piece('lamp' + i, (st) => st.part((L) => st.stamp(L, LAMP[i].img, LAMP[i].pivot, [0, -40])), 40, 72);
    // the light under the floor before the lid lifts: glow0..4 as the crack runs out to either side (forty-six px in all),
    // glow5..7 while it hunts for him, glow8..10 when it has stopped under him and is about to open, glow11 the seam that is
    // left after. A crack two px deep, broken at the joints of the boards, white there and nowhere else; and the light that
    // stands up out of it in a few flat-topped shafts, gold, then orange, then deep red. (Its top row is the floor's own: the
    // module sets it two px down, and behind him)
    const SPREAD = [6, 11, 16, 20, 23], JOINTS = [-15, -4, 6, 16], SHAFTS = [[-20, 2, 8], [-13, 3, 12], [-2, 3, 14], [10, 3, 13], [18, 2, 9]], FLICK = [[0, -1, 0, 1, -1], [1, 0, -2, -1, 0], [0, -2, -1, 0, -2]];
    for (let i = 0; i < 12; i++) {
      const im = new Img(52, 24), cx = 26, cy = 24, hw = i < 5 ? SPREAD[i] : 23, hot = i > 7 && i < 11, last = i === 11;
      if (last) { for (let x = -22; x < 22; x++) if (!JOINTS.includes(x)) im.rect(cx + x, cy - 2, 1, 2, FL[abs(x) < 15 ? 2 : 1]); }
      else {
        for (const [n, [x, w, h]] of SHAFTS.entries()) {
          if (x < 2 - hw || x + w > hw - 1 || (!hot && (n === 0 || n === 4))) continue; const H = max(6, R(h * (hot ? 1 : 0.78)) + FLICK[i % 3][n]), a = max(2, R(H * 0.3)), b = max(a + 2, R(H * 0.64));
          im.rect(cx + x, cy - 2 - H, w, H - b, FL[1]); im.rect(cx + x, cy - 2 - b, w, b - a, FL[2]); im.rect(cx + x, cy - 2 - a, w, a, FL[3]);
          im.rect(cx + x - 1, cy - 4, w + 2, 1, FL[2]); im.rect(cx + x, cy - 4, w, 1, FL[hot ? 4 : 3]); im.rect(cx + x - 2, cy - 3, w + 4, 1, FL[3]); im.rect(cx + x, cy - 3, w, 1, FL[4]);
        }
        for (let x = -hw; x < hw; x++) { if (JOINTS.includes(x)) { im.rect(cx + x, cy - 2, 1, 2, FL[1]); continue; } im.rect(cx + x, cy - 2, 1, 2, FL[abs(x + 0.5) / hw > 0.92 ? 3 : 5]); if (!(im.get(cx + x, cy - 3) >>> 24)) im.rect(cx + x, cy - 3, 1, 1, FL[hot ? 2 : 1]); }
      }
      atlas.add('glow' + i, im, { ox: cx, oy: cy });                                                    // (straight in: `piece` would put a line round it)
    }
    // what flies off it when it goes over: its carving, its bricks, its boards (four ways round; a splinter lies long ways)
    for (const [n, list] of Object.entries(SHARD)) list.forEach((g, i) => piece(n + i, (st) => st.part((L) => st.stamp(L, g.img, g.pivot, [0, -g.img.h + g.pivot[1]]), { sep: INK }), 40, 40));
    for (const [i, [a, b]] of [[[-7, -7], [7, -3]], [[-5, -11], [5, -1]], [[0, -14], [1, 0]], [[5, -11], [-5, -1]]].entries()) piece('splinter' + i, (st) => st.part((L) => { const A = st.P(a), B = st.P(b), d = sub(B, A), n = len(d), J = joint(A, angOf(A, B)), m = poly(L, J.pts([[0, -0.4], [n * 0.3, -2], [n, -1.8], [n - 2, 0.2], [n, 1.8], [n * 0.36, 1.6]])); paint(L, m, (x, y) => { const [u, t] = J.st(x, y); return u < 3 || u > n - 2 ? RAW[4] : OAK[t * (J.at(0, 1)[1] - A[1] || 1) < 0 ? 5 : 3]; }); }, { sep: OAK[0] }), 40, 40);
    for (const [i, a] of [0, 26, 62, 104].entries()) piece('lid' + i, (st) => {
      st.part((L) => { const [x, y] = st.P([0, 0]).map(R); L.rect(x - 14, y - 2, 28, 2, MAR[0]); L.rect(x - 13, y - 2, 26, 1, [FL[1], FL[2], FL[2], GUT[2]][i]); if (!i) { L.rect(x - 1, y - 3, 2, 2, FL[4]); L.rect(x - 14, y - 3, 1, 3, IR[4]); L.rect(x + 13, y - 3, 1, 3, IR[3]); } });
      if (i && i < 3) st.part((L) => { const [x, y] = st.P([0, 0]).map(R), h = i === 1 ? 5 : 9; L.poly([[x - 11, y - 2], [x + 11, y - 2], [x + 11 - h * 0.6, y - 2 - h], [x - 11 + h * 0.6, y - 2 - h]], FL[1]); L.poly([[x - 7, y - 2], [x + 7, y - 2], [x + 4, y - h], [x - 4, y - h]], FL[2]); L.rect(x - 4, y - 4, 8, 2, FL[4]); });
      if (i === 3) st.part((L) => { const [x, y] = st.P([0, 0]).map(R); L.poly([[x - 12, y - 2], [x + 12, y - 2], [x + 11, y - 6], [x + 5, y - 9], [x - 1, y - 7], [x - 6, y - 10], [x - 11, y - 6]], FL[1]); L.poly([[x - 9, y - 2], [x + 9, y - 2], [x + 6, y - 5], [x - 1, y - 4], [x - 6, y - 6]], FL[2]); L.rect(x - 6, y - 3, 12, 1, FL[4]); });
      for (const d of [-1, 1]) st.part((L) => {                                                         // a lid each side, three boards and a strap, up on its hinge
        const q = joint(st.P([14 * d, -2]), d > 0 ? 270 - a : 90 + a, 1), m = poly(L, q.pts([[0, -1.6], [13, -1.6], [13, 1.6], [0, 1.6]]));
        paint(L, m, (x, y) => { const [s, t] = q.st(x, y); if (s > 3 && s < 5.4) return IR[t * d < 0 ? 5 : 2]; if (s > 11.6) return IR[3]; return OAK[t * d < 0 ? 5 : 2]; });
      }, { sep: OAK[0] });
    }, 72, 60);
    const palm = (name, top, g, sway = 0) => piece(name, (st) => {
      st.part((L) => { const n = top, f = st.limb(L, [0, 4], [sway, -n + 10], 5.2, 3.8, ST, { belly: 0.24, at: 0.4, bevel: 3.2, base: 0.58, contrast: 0.6 }); if (n > 24) { cuff(L, f.J, f.n - 1); engrave(L, [f.J.at(6, 1.5), f.J.at(f.n - 8, 0.4)], ST, f.mask, { dark: 3, lip: false }); } }, { sep: ST[0] });
      const G = g === 'fist' ? CLENCH : g === 'wide' ? REACH : GRIP.up; st.part((L) => st.stamp(L, G.img, G.pivot, [sway, -top + 11]), { sep: ST[0] });
    }, 64, 96);
    palm('grab0', 16, 'up'); palm('grab1', 40, 'wide', 1); palm('grab2', 36, 'fist', 0); palm('grab3', 20, 'fist', -1);
  } finally { LIGHT[0] = l0; }
}
