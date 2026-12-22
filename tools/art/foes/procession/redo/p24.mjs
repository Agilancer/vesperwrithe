// The Rat King (Black Procession 24, the Oubliette). There is no king: a rotten coronation robe, ermine at the neck and
// down its open front, and rats standing on one another inside it. The head is one huge albino with a crown too big for
// it; the arm that holds the sceptre is rats with one another's tails in their teeth; it goes about on the boil of
// knotted tails under the hem. The sceptre's head is a gin trap, set. Faces right, soles on y = 0. Painted on the redo
// stage (_stage.mjs) with the forge; heads, paws, crown and trap are hand-pixelled grids; nothing is turned or scaled
// as a bitmap.
import { stage, joint, sculpt, chain, smear, arc, angOf, add, dir, at, mix, dim, grid, clamp, lerp, hash, R, sin, abs, min, max, floor, PI, PAL, Img, ON } from './_stage.mjs';
import { ribbon } from '../../../rig.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_DEAD: D, FOES_GARRISON: GA, ENV, GORE } = PAL;
const POR = D.porcelain, PINK = Z.pink, MAR = D.marrow, BLOOD = GORE.blood, BR = GA.brass, IRON = ENV.iron, PAR = D.parch;
const SKIN = [D.skin[0], D.skin[1], PINK[2], PINK[3], PINK[4], PINK[5]], SKF = dim(SKIN, 1), SACK = D.sack, W = Z.wolf, RT = Z.rat, ROBE = D.hood;
const LINING = [GA.wine[0], GA.wine[0], GA.wine[1], D.hood[2], GA.wine[2]];                      // the inside of the robe: plum satin
const KEEP = new Set([BLOOD[3], BLOOD[4], POR[5], BR[6], BR[5], PAR[0], W[6], IRON[5]]);

const LEG = {
  o: POR[0], a: POR[1], b: POR[2], c: POR[3], d: POR[4], e: POR[5],                        // the albino's coat, blue in the hollows
  P: PINK[1], p: PINK[2], q: PINK[3], r: PINK[4], s: PINK[5],                              // bare skin: ear, nose, lip, paw
  K: MAR[0], M: MAR[1], m: MAR[2], n: MAR[3],                                              // the mouth, the socket
  B: BLOOD[1], R: BLOOD[3], H: BLOOD[4], w: POR[5],                                        // the eye
  u: BR[3], t: BR[5], T: BR[6],                                                            // teeth: yellow
  1: W[0], 2: W[1], 3: W[2], 4: W[3], 5: W[4], 6: W[5], 7: W[6],                           // the grey rats
  A: BR[0], C: BR[1], D: BR[2], E: BR[3], F: BR[4], G: BR[5], I: BR[6],                    // the crown
  g: IRON[0], h: IRON[1], i: IRON[2], j: IRON[3], k: IRON[4], l: IRON[5],                  // the trap
};
// the same body in the brown rats' coat
const GREY = { ...LEG, a: W[0] }, TAN = { ...LEG, a: SACK[0], 1: SACK[0], 2: SACK[1], 3: SACK[2], 4: SACK[3], 5: SACK[4], 6: SACK[5], 7: PAR[4] }, BROWN = { ...LEG, a: RT[0], 1: RT[0], 2: RT[1], 3: RT[2], 4: RT[3], 5: RT[4], 6: RT[5], 7: PAR[3] };
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal) => ({ ...o, img: grid(rows(o.px), pal) });

// the king's own head: a long wedge of a skull, a ruby bead of an eye under a heavy lid, the lip drawn off the teeth.
// pivot: the base of the skull; crown, ear: where they sit on it; maw: for the game
const HEAD_PX = { pivot: [5, 12], crown: [11, 0], ear: [4, 6], maw: [26, 12], pad: [23, 10], px: `
  ......ccdddd..................
  ....ccddddeeeee...............
  ...ccdddddddeeeeee............
  ..bccddddddddddeeeee..........
  ..bccdddddcbbbbcddeeeee.......
  .bbccddddcbaaaaabcddeeeee.....
  .bccddddccaBRRHaabcdddeeeeee..
  bbccddddccaBRRRHabccdddddeeess
  bcccdddddcbaBBBBabccccddddddrss
  .bcccdddddcbaaaabcccbbbccdddqrs
  .bbccccddddccbbbccddccbbccccPqr
  ..bbcccccdddddccbccddccbbbcmPP.
  ..abbccccccddddcbmmmnnnccccM...
  ...aabbcccccccccbMKKKKKKmmmTt..
  ..aaaaabbbccccccbbpqqpKKKKKTt..
  ......aaabbbccccbbbpqrqqp.TTu..
  .........aaabbbbbbbbbbbb..Tt...
  ............aaaaaaa......Tu....` };
const HEAD = mk(HEAD_PX, LEG);
const EAR = mk({ pivot: [6, 10], px: `
  ...rrs......
  ..qrrss.rs..
  .pqrqqrs.rs.
  .pqqpPqrrrs.
  pqqpPPPqqrrs
  pqqpPPPPpqrs
  pqrqpPPPpqrr
  .pqrqpPPpqrq
  .Ppqrqpppqq.
  ..Ppqqqqqqp.
  ...PPpppPP..` }, LEG);
// ... laid back: it flicks
const EARB = mk({ pivot: [8, 9], px: `
  .rrs........
  qrrrss......
  qrqqrrss....
  pqpPqrrrs...
  .pqpPPqrrs..
  .PqqpPPpqrs.
  ..PqqpPPpqr.
  ...PpqqppqrP
  ....PppqqqqP
  ......PPPPP.` }, LEG);
const CROWN = mk({ pivot: [12, 14], px: `
  .........GI.............
  .........EG.............
  ..GI.....FG......GI.....
  ..EG.....FI......EG.....
  ...F....EFGI.....FG...GI
  ...FG...EFGI....EFI...EG
  E..EFG.EFGGI...EFGI..FG.
  FG.DEFGEFGGIF.EFFGI.EFI.
  .FGDDEFFFGGGIFFFGGIEFGI.
  .EFGDDEEFFGGGFFFGGIFFGI.
  .DEFCCDDEFFFFFFGGGGFFG..
  .CDEFFEDDDEEEFFFFFFFGG..
  .CDDEFGGFEEDDDEEEFFFEF..
  ..CDDEEFGAAGFFEEDDDDDE..
  ...CCDDEEAAFGGAAGFFEEE..
  .....CCDDDEEEFAAFGGGGF..
  .......ACCCDDDDEEEEEEE..` }, LEG);
// the rats that show their faces: one snarling, one with its teeth shut
const SNARL = { pivot: [2, 7], maw: [12, 8], px: `
  ...rrs..........
  ..qrrss.66......
  ..qppqs5667.....
  .3qPpr556667....
  233pp4aaa5667...
  23344aBRHa5667..
  23344aBBRa45667r
  .2334445444455rs
  .23334445mmKKTqr
  ..2233344nKKKTT.
  ...2233345mm.Tt.
  .....2223344.u..
  .......2222.....` };
const SLY = { pivot: [2, 6], maw: [13, 7], px: `
  ..rrs..........
  .qrrss.66......
  .qppqs55667....
  .3Ppr4455667...
  2333aaa445667..
  233aBRHa4556677.
  2334aBBa445566rs
  .233344444455qrs
  .2233334444mmPp.
  ...2222333444Tt.
  ......22223..Tu.` };
const RATA = mk(SNARL, GREY), RATB = mk(SLY, BROWN);
// the rats of the arm: a head at three tilts, its mouth shut on the next one's tail
const NIP = {
  level: { pivot: [2, 5], maw: [9, 6], px: `
    ..rs.....
    .qrrs66..
    .qPr5667.
    2344BR567.
    23344B4567r
    .23344455rs
    ..2233mTTq.
    ....222.t..` },
  up: { pivot: [2, 8], maw: [8, 1], px: `
    .......rs.
    .....67qr.
    .rs.667Tm.
    qrrs5R5T..
    qPr5B556..
    .345555...
    234455....
    23445.....
    .2334.....
    ..22......` },
  down: { pivot: [2, 3], maw: [8, 8], px: `
    ..rrs.....
    .qrrs66...
    .qPr5667..
    234445BR..
    2334445B7.
    .233444567.
    ..2233445qr
    ....223mTqs
    ......2.Tt.` },
};
const NIPA = Object.fromEntries(Object.entries(NIP).map(([k, v]) => [k, mk(v, GREY)])), NIPB = Object.fromEntries(Object.entries(NIP).map(([k, v]) => [k, mk(v, TAN)]));
const PAW = mk({ pivot: [1, 1], px: `
  .qrs.
  pqrrs
  Pqqpr
  .P..q` }, LEG);
// the rat that has the sceptre: it hangs on the haft by its paws and its teeth. pivot: its grip; rump: where its tail begins
const CLING = mk({ pivot: [15, 11], rump: [5, 23], px: `
  ........rrs........
  .......qPrrs.......
  .......pPPrs666....
  ......22pr446666...
  .....2224444aBR66..
  ....222244444aa666.
  ...2222444444446qrs
  ...222224444442mqPq
  ..2222246664422mTT.
  ..222244666642.qrrT
  .2222444466644pqrrs
  .22222444466422Ppqr
  .2222224444422..pq.
  ..222222444422.....
  ..22224422442......
  ..2222444222.......
  ..22224422442......
  .222224466644......
  .2222446666664.....
  .22224466666644....
  .222244466666444qr.
  ..2222444466644pqrs
  ...22222444422.Ppqr
  ....qr222222....P.q
  ...qr..............` }, BROWN);
const FOOT = mk({ pivot: [2, 1], px: `
  .qr...
  pqrss.
  Ppqrrss
  ..Pp.qr` }, LEG);
const TRAP = mk({ pivot: [10, 17], px: `
  .....jkl.....lkj.....
  ...hjkl.......lkkj...
  ..hjkTt.......tTlkj..
  .hjk.............kkj.
  .jkTt...........tTlk.
  hjk...............kkj
  jkTTt.....s.....tTTlk
  jk.......rs........lk
  jkTTt....FI.....tTTlk
  hjk......rs........kj
  .jkTt....qr.....tTlk.
  .hjk....jkkl.....kkj.
  ..hjkl.hhikklhh.ljk..
  .hhhjkkkkkllllkkkkjhh
  hjkhhhjjjjjjjjjhhhkkh
  hkkh...hiikkkih..hjkh
  .hh.....hjkkih....hh.
  .........hkki........` }, LEG);
// thrown back and shrieking (he shrieks before the rats go, and when he is hurt)
const HEAD_UP = { pivot: [6, 17], crown: [6, 5], ear: [3, 12], maw: [20, 7], px: `
  ...................rs......
  ..................erss.....
  .................eeerqT....
  ................eeedPPTT...
  ...............eeedbmKTt...
  ......cdd.....eeeddbmKK....
  ....ccdddee..eeeeddbmKK....
  ...ccdddeeeeeeeeddcbmKK..T.
  ..ccdddddeeeeeeddccbmKK.TT.
  ..cddddddbbbbeddcccbmKKqTt.
  .bcddddcbaaaabcddccbmKqqqu.
  .bcddddcaBRRaabcdccbmKqqc..
  bbcddddcaBRRHabcccccbmqcc..
  bccdddddcaBBBabbccccbmccb..
  bccddddddcbaabbccccccccbb..
  .bccdddddddcbbccccccccbb...
  .bbccddddddddcccccccccb....
  ..bbcccdddddddccccccbb.....
  ..abbcccccdddddcccbbb......
  ...aabbbccccccccbbb........
  ....aaabbbbbbbbbbb.........
  ......aaaaaaaa.............` };
// bowed, biting down
const HEAD_DOWN = { pivot: [5, 9], crown: [14, 1], ear: [4, 4], maw: [20, 17], px: `
  ......cddddd..............
  ....ccdddddeeee...........
  ...ccdddddddeeeee.........
  ..bccdddddddddeeee........
  .bccddddddcbbbcdeeee......
  .bccdddddcbaaaabddeee.....
  bbcddddddcaBRRHabddeeee...
  bccdddddddcaBRRabcddeeee..
  bccddddddddcaaabccdddeeee.
  bbccdddddddccbbcccddddeee.
  .bccccddddddddccbccddddeee
  .bbcccccddddddccbbccdddders
  ..bbccccccddddcccbbccddcrss
  ..abbccccccccccmcbbccccbqrr
  ...abbccccccccmKmcbbcccmPqq
  ....aabbcccccbmKKmmcccmTPP.
  .....aabbbccccbmKKKmmmKTt..
  .......aaabbcccbqpKKKKKTt..
  ..........aabbccbqqpKK.Tu..
  ............aabbbbqqrq.t...
  ..............aaabbbbb.....` };
const HEADS = { level: HEAD, up: mk(HEAD_UP, LEG), down: mk(HEAD_DOWN, LEG) };
// the crown at its other tilts: thrown back, nodding forward, on its side
const CROWNS = { level: CROWN, back: mk({ pivot: [11, 15], px: `
  .......GI..............
  .......EG........GI....
  ........FG.......EG....
  ..GI....EFG......FG....
  ..EG....EFGI....EFGF...
  ...FG...DFGGI...FGGFG..
  ...EFG..EFGGGI.FFGGFF..
  G...EFG.EFFGGGFFGGFEF..
  EG..DEFGDFFGGGFFGFEEF..
  .FG.DEFFGFFFGFFEEDFGF..
  .EFGDDEFFFFFEEDDFGGFE..
  ..EFFDDEFFEEDDFGAAFE...
  ..DEFFCDDEDDFGGAAEE....
  ...DEFEDDFAAGGFEEE.....
  ...CDEFFGGAAFEEE.......
  ....CDEGGFFEED.........
  .....CDEFEED...........
  ......CDDD.............` }, LEG), fore: mk({ pivot: [12, 13], px: `
  ...............GI.......
  .....GI........EG.......
  .....EG.......FG........
  .....FG......EFG....GI..
  ....FEFG....EFGI....EG..
  ...EFEFG...EFGGI...FG...
  ...EEEFFG.FFGGGI..EFG...
  ...DEDEFFGFFGGGI.EFGI..G
  ...DEEDEFFFFGGGIEFGGI.EG
  ...CEFEDDEFFFGGFFFGGIFG.
  ....DEFFEDDEEFFFFFGGFFG.
  .....DEFGFEEDDEEFFFGFG..
  ......CDEFAAGFEEDDEFFG..
  .......CDEEAAFGFFEDDEF..
  .........CDEFFFAAGFEED..
  ...........CDEFFAAGGF...
  .............CDEEFFGF...
  ...............CCDEE....` }, LEG), side: mk({ pivot: [6, 14], px: `
  ...CDDEE............
  ..CDEFFGEE.......G..
  ..DEFGFFFFFG...FGGI.
  .CDEFFEEFFFFFFFGG...
  .DEFAAEDDEEFFF......
  .DEFAAEDDDEFFFG.....
  .DEFFGEDCCDEEFFFFGGI
  .DEFGGEDCCDEFFFFGG..
  .DEFAAEDCCDEFF......
  .DEFAAEDDDEFFFFG....
  .CDEFFEDDDEEFFFFFGGI
  .CDEFFFEEEFFFFG.....
  ..CDEFFFFEEE........
  ..CCDEEFEED.........
  ....CCDDD...........` }, LEG) };
// a rat's face with the mouth as wide as it goes
const SHRIEK = { pivot: [2, 8], maw: [14, 6], px: `
  ...rrs.....56....
  ..qrrss..5667..r.
  ..qPPrs.55667.qrs
  .2qPPr4555667mqr.
  23pp344aa5566mTT.
  2334444BRHa5mKT..
  2334445aBRa5mKK..
  23344455aa45mKK.T
  .2334444554mKqKTT
  .22333444444mqqq.
  ..2223344444445..
  ....222333344....
  .......22222.....` };
const SHRA = mk(SHRIEK, GREY), SHRB = mk(SHRIEK, BROWN);
// rats at a run, four keys of a gallop. pivot: under the belly, on the floor; root: where the tail begins
const RUN = [[0, 4, `
  ...............rs...
  .....55666677.qrr66.
  ...4455556666776BR67
  ..34444555556666567r
  .2334444444555554mTq
  .233.2333333344.mT..
  qr.....222...pq.....
  r.............qr....`], [2, 4, `
  ......5666..........
  ....455666677..rs...
  ...44555566677qrr66.
  ..344445555666776BR7
  ..33444445555566667r
  ..2334444444455.mTTq
  ...2qr33333.pqr.....
  ....qq......pq......`], [3, 4, `
  .......5667.........
  .....4556666.rs.....
  ....44555566qrr666..
  ...34445555666BR667.
  ...334444555556667rs
  ...2334444444555mTq.
  ....2qrq3pq32.......
  ......qrr.qr........`], [2, 4, `
  ...............rs...
  ......5566677.qrr66.
  ....45555666776BR67.
  ...344455555666667rs
  ..2334444455555mTTq.
  ..2233344444455.....
  .qr..22222...pqr....
  qq.............qr...`]].map(([rx, ry, px]) => ({ root: [rx, ry], pivot: [9, 7], g: mk({ px }, GREY).img, b: mk({ px }, BROWN).img }));
// the trap as it flies along the floor: its jaws laid open, and shut on what it has caught. pivot: where the chain is made fast
const TRAPV = mk({ pivot: [1, 7], px: `
  l...................l.
  ll.T.............T.ll.
  .llTT...........TTll..
  ..lljT.T.......TTjll..
  ...lljTT..qrs..TTjll..
  ....lljT..FI..Tjll....
  ..hhjllllllllllllljhh.
  .hlkkhjjiiiijjjhkkjkh.
  ..hhh..hhhhhhh..hhhh..` }, LEG);
const TRAPX = mk({ pivot: [1, 10], px: `
  .......jkkkkl.......
  .....jkkklllkkl.....
  ....jkkTkkTkkTkl....
  ...jkkTKTTKTTKTkl...
  ...jTTKKTKKTKKTTl...
  ...jkTTKTTKTTKTkl...
  ....jkkTkkTkkTkl....
  .....jjkkkkkkkj.....
  ..hhhhjjkkkkjjhhhh..
  .hjkkhhiiiiiihhjkkh.
  .hkjjh.hhhhhh.hkjjh.` }, LEG);
export const PARTS = { UP: HEADS.up, DOWN: HEADS.down, CB: CROWNS.back, CF: CROWNS.fore, CS: CROWNS.side, SHRA, R0: { img: RUN[0].g }, R1: { img: RUN[1].b }, R2: { img: RUN[2].g }, R3: { img: RUN[3].b }, TRAPV, TRAPX, CLING };

// ---------------------------------------------------------------- the clips
export const plan = {
  stride: 3, classes: { snare: 'heavy' }, distances: { vermin: 0, carpet: 30, swarm: 0, snare: 0 },
  clips(make) {
    // his guard: the pile bursts from under the blow, runs along the floor and heaps itself up again a step away
    make('scatter', 14, [2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 5, 4], (j) => ({ scatter: j, adv: [0, 0, -9, -10, -10, -10, -10, -9, -4, 0, 0, 0, 0, 0][j] }));
    make('haul', 11, [2, 3, 4, 4, 4, 4, 3, 3, 4, 4, 4], (j) => ({ haul: j }));   // the snare has caught him
  },
};

// every move, key by key (14 keys: 0-2 the gather, 3-4 the held tell, 5 the release, 6-8 the blow, 9-13 the recovery)
const MOVES = {
  // the pile draws itself up on its tails, the sleeve thrown up over the crown; then the whole of it comes down on him,
  // and the sleeve cracks a rope of rats out at his chest
  vermin: {
    T: [0, 0, 9, 18, 19, 20, 9, 0, 0, 0, 0, 0, 0, 0], S: [5, 11, 3, 0, 0, 0, 5, 15, 16, 14, 11, 7, 3, 0], lean: [-1, -3, -4, -5, -6, 1, 13, 17, 16, 13, 9, 5, 2, 0],
    head: ['level', 'level', 'up', 'up', 'up', 'level', 'down', 'down', 'down', 'level', 'level', 'level', 'level', 'level'], tilt: [0, 0, 'back', 'back', 'back', 0, 'fore', 'fore', 'fore', 0, 0, 0, 0, 0],
    cr: [[0, 1], [0, 2], [0, -1], [0, 0], [0, 0], [-1, -4], [-1, -6], [0, -3], [0, 1], [0, 2], [0, 1], [0, 0], [0, 0], [0, 0]],
    cuff: [0, [-26, -44], [-24, -78], [-17, -95], [-18, -96], [-2, -100], [24, -44], [25, -39], [24, -36], [22, -21], [15, -20], 0, 0, 0],
    rope: [0, 0, [[-37, -88], [-50, -78]], [[-29, -107], [-46, -106]], [[-31, -108], [-48, -109]], [[9, -113], [26, -113]], [[40, -42], [56, -41]], [[40, -41], [55, -40]], [[39, -40], [54, -39]], [[37, -11], [53, -7]], [[28, -9], [42, -7]], 0, 0, 0],
  },
  // he goes down flat, crown and all, and the robe rolls out over the floor with the rats running under it
  carpet: {
    S: [6, 17, 27, 33, 34, 31, 30, 31, 32, 30, 24, 15, 7, 0], wide: [0, 0.08, 0.2, 0.3, 0.32, 0.36, 0.42, 0.44, 0.4, 0.3, 0.2, 0.1, 0.04, 0], lean: [0, -1, -3, -5, -6, -5, -8, -9, -7, -4, -1, 0, 0, 0], rear: [0, 0, 0, 0, 0, 8, 15, 9, -3, -5, -2, 0, 0, 0],
    roll: [0, 0, 0, 0, 0, 0.5, 0.95, 1.15, 1, 0.6, 0.25, 0, 0, 0], cr: [[0, 0], [0, -2], [0, -2], [0, 1], [0, 1], [0, -3], [0, -1], [0, -2], [0, 0], [0, 1], [0, 1], [0, 0], [0, 0], [0, 0]],
    fx: [36, 36, 36, 36, 36, 28, 21, 13, 6, 6, 14, 26, 35, 36], fy: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -5, -6, -2, 0],
  },
  // the robe flung wide on both sides and every head in it shrieking; three of them leave
  swarm: {
    S: [5, 8, 2, -3, -4, 2, 5, 4, 4, 3, 2, 1, 0, 0], open: [0, 0.2, 0.62, 1, 1.04, 0.9, 1.06, 1, 0.96, 0.86, 0.66, 0.4, 0.1, 0], lean: [2, 4, 0, -4, -5, 3, 6, 5, 4, 3, 2, 1, 0, 0],
    head: ['level', 'down', 'level', 'up', 'up', 'up', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level'], tilt: [0, 'fore', 0, 'back', 'back', 'back', 0, 0, 0, 0, 0, 0, 0, 0],
    cr: [[0, 1], [0, 0], [0, -3], [0, 0], [0, 0], [0, -2], [0, -3], [0, -1], [0, 1], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    gone: [0, 0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 2, 1, 0], fx: [36, 38, 43, 47, 47, 46, 45, 45, 45, 44, 42, 39, 37, 36],
  },
  // the sceptre hauled back over his hump with the trap gaping, brought over, and the trap let fly along the floor on
  // its chain: it shuts at the end of it
  snare: {
    S: [3, 7, 6, 5, 5, 0, 6, 8, 8, 6, 5, 3, 1, 0], lean: [1, -3, -6, -8, -9, 3, 12, 13, 12, 4, 0, -2, -1, 0], head: ['level', 'level', 'level', 'level', 'level', 'level', 'down', 'level', 'level', 'level', 'level', 'level', 'level', 'level'], tilt: [0, 0, 0, 0, 0, 0, 'fore', 0, 0, 0, 0, 0, 0, 0],
    cr: [[0, 0], [0, -1], [0, 0], [0, 1], [0, 1], [0, -4], [-1, -4], [0, -2], [0, 0], [0, -2], [0, 0], [0, 1], [0, 0], [0, 0]],
    // the haft: [foot x, foot y, angle, how far up it the paws are]
    pole: [[35, -4, 176, 0.5], [34, -19, 186, 0.42], [24, -38, 216, 0.84], [18, -40, 236, 0.74], [17, -40, 238, 0.74], [36, -38, 170, 0.3], [24, -38, 68, 0.3], [26, -36, 74, 0.28], [26, -36, 76, 0.28], [24, -36, 86, 0.3], [24, -34, 106, 0.3], [28, -20, 138, 0.36], [34, -6, 166, 0.52], [36, -1, 174, 0.56]],
    fly: [0, 0, 0, 0, 0, 0, 0, [107, -8, 0], [121, -8, 1], [104, -8, 1], [84, -9, 1], [65, -40, 1], 0, 0], jaw: ['set', 'set', 'open', 'open', 'open', 'open', 'open', 'none', 'none', 'none', 'none', 'none', 'shut', 'set'],
  },
  // it has him: he leans on the haft and hauls, hand over hand (2 to 5 go round while there is chain to take in: the trap
  // and the chain are drawn live, at the ankle they are shut on); then the trap lets go and swings up to its place
  haul: {
    S: [6, 9, 5, 9, 4, 8, 6, 5, 3, 1, 0], lean: [11, 3, -6, 4, -7, 2, -5, -3, -2, 0, 0], head: ['level'], tilt: [0], cr: [[0, -2], [0, 0], [0, -3], [0, 1], [0, -3], [0, 1], [0, -2], [0, 0], [0, 1], [0, 0], [0, 0]],
    pole: [[26, -36, 84, 0.28], [23, -36, 102, 0.3], [20, -34, 124, 0.34], [25, -36, 110, 0.28], [19, -34, 134, 0.36], [24, -36, 116, 0.28], [21, -32, 130, 0.32], [25, -25, 136, 0.34], [29, -14, 148, 0.42], [34, -5, 168, 0.52], [36, -1, 174, 0.56]],
    fly: [0, 0, 0, 0, 0, 0, 0, [52, -34, 1], 0, 0, 0], jaw: ['none', 'none', 'none', 'none', 'none', 'none', 'none', 'none', 'shut', 'shut', 'set'],
  },
};
const fromPole = ([x, y, a, g], n = 68) => { const u = dir(a); return { staff: [x, y, x + u[0] * n, y + u[1] * n], grip: g }; };

// the pose. S, T: px he sinks, px his tails lift him; lean: px his shoulders go forward; wide: how far the skirts
// spread; heave: the pile stirring under the robe; hd, cr: the head and the crown after it; staff: [foot x, y, head x, y];
// ra, bk, slv: the face at his breast, the one in the torn back, the sleeve; open: the robe flung wide (0..1)
function poseOf(f) {
  const a = f.a, j = f.j, K = (v) => v[min(j, v.length - 1)];
  const p = { hx: 0, hy: 0, up: 0, S: 0, T: 0, lean: 0, wide: 0, heave: 0, head: 'level', tilt: 0, hd: [0, 0], cr: [0, 0], ear: 0, staff: [36, 0, 41, -68], grip: 0.56, jaw: 'set', fly: 0, ra: [0, 0], cry: 0, bk: [0, 0], arm: 0, slv: [0, 0], cuff: 0, rope: 0, open: 0, gone: 0, roll: 0, rear: 0, grab: 0, lunge: 0, train: 0, w: a, legs: 'still', eyes: 1 };
  const M = MOVES[f.name];
  if (M) {
    for (const q of ['S', 'T', 'lean', 'wide', 'head', 'tilt', 'cr', 'cuff', 'rope', 'open', 'gone', 'roll', 'fly', 'jaw', 'rear']) if (M[q]) p[q] = K(M[q]);
    if (M.fx) p.staff = [K(M.fx), M.fy ? K(M.fy) : 0, K(M.fx) + 5, -68 + (M.fy ? K(M.fy) : 0)];
    if (M.pole) Object.assign(p, fromPole(K(M.pole)));
    p.w = j * 0.8; p.cry = j > 1 && j < 9 ? 1 : 0; p.legs = p.T > 3 ? 'tall' : p.S > 14 ? 'low' : 'still'; p.heave = K([0, 1, -1, 1, -1, 0, 1, 0, 0, 1, 0, 1, 0, 0]) * 1.4; p.ear = j > 2 && j < 9 ? 1 : 0;
    if (j === 3 || j === 4) p.hd = [j - 3, 0];
    p.slv = [0, 0]; if (f.name === 'snare') p.grab = j > 1 && j < 5 ? 2 : j > 4 && j < 12 ? 1 : 0; if (f.name === 'haul') p.grab = j < 9 ? 1 : 0; if (f.name === 'swarm') p.lunge = K([0, 0, 0, 0, 0, 0.4, 1, 0.92, 0.7, 0.3, 0, 0, 0, 0]); return p;
  }
  if (f.name === 'idle') {
    // a crowd: the breast rises, the skirts heave after it, one face ducks in as another looks out
    p.up = R(sin(a) * 1.3); p.heave = sin(a - 2) * 1.7; p.hd = [K([0, 0, 1, 1, 1, 0, 0, 0]), -R(sin(a - 0.8) * 1.3)]; p.cr = [0, -R(sin(a - 1.7) * 1.2)]; p.ear = K([0, 0, 0, 0, 1, 0, 0, 0]);
    p.ra = [K([1, 1, 0, -3, -7, -8, -4, 0]), K([0, 0, 0, 1, 2, 2, 1, 0])]; p.cry = j < 2 ? 1 : 0; p.bk = [K([-7, -7, -6, -3, 0, 1, 0, -4]), K([1, 1, 0, 0, 0, 0, -1, 0])];
    p.arm = -R(sin(a - 1.4) * 1.2); p.slv = [K([0, 1, 2, 2, 1, 0, -1, -1]), -R(sin(a - 1.5) * 1.1)]; p.eyes = j === 6 ? 0 : 1;
  } else if (f.walk) {
    // over the planted tails and down between them, his shoulders going from side to side, the sceptre every other beat
    p.legs = 'walk'; p.T = 5 + R(abs(sin(a)) * 2); p.lean = R(3 + sin(a) * 2.4); p.hx = R(sin(a - 0.6)); p.up = 0; p.heave = sin(a * 2 - 1) * 1.6; p.hd = [R(sin(a - 0.8)), R(sin(a * 2 - 1.2))]; p.cr = [0, -R(sin(a * 2 - 2.2) * 1.2)];
    p.ra = [K([0, 1, 1, 0, -2, -3, -2, -1]), 0]; p.bk = [K([0, 0, -2, -4, -4, -2, 0, 1]), 0]; p.slv = [R(-sin(a - 0.9) * 2.6), 0]; p.train = R(sin(a * 2) * 2); p.arm = R(sin(a * 2 - 1.4)); p.ear = j === 4 ? 1 : 0;
    p.staff = [K([42, 39, 36, 33, 30, 34, 40, 43]), K([0, 0, 0, 0, 0, -5, -6, -3]), K([43, 43, 43, 43, 42, 42, 42, 43]), K([-68, -68, -68, -68, -67, -72, -73, -71])];
  } else if (f.name === 'hurt') {
    const h = f.hurt; p.legs = 'still'; p.lean = -9 * h; p.S = R(5 * h); p.head = h > 0.5 ? 'up' : 'level'; p.tilt = h > 0.5 ? 'back' : 0; p.cr = [K([0, -2, -2, 0, 0]), K([-3, -9, -7, 0, 1])]; p.heave = 3 * h; p.cry = 1; p.ra = [K([2, 3, -5, -7, -3]), 0]; p.bk = [K([0, -8, -8, -5, -1]), 0];
    p.slv = [R(-5 * h), R(-4 * h)]; p.arm = R(-3 * h); Object.assign(p, fromPole([36 - 3 * h, 0, 176 + 9 * h, 0.56])); p.w = a * 2; p.eyes = 0; p.ear = 1;
  } else if (f.name === 'dodge') {
    p.S = K([7, 16, 12, 7, 6, 13, 7, 0]); p.wide = K([0, 0.1, 0.05, 0, 0, 0.12, 0.05, 0]); p.lean = K([3, 6, -6, -9, -8, -3, 0, 0]); p.legs = p.S > 14 ? 'low' : j > 1 && j < 5 ? 'hop' : 'still'; p.T = K([0, 0, 9, 12, 8, 0, 0, 0]);
    p.cr = K([[0, 1], [0, 0], [1, -5], [1, -6], [1, -4], [0, -1], [0, 1], [0, 0]]); p.heave = K([0, 1, 2, -1, 1, 2, 0, 0]); p.train = K([0, 2, 8, 12, 10, 4, 1, 0]); p.slv = K([[0, 0], [1, 1], [5, -2], [7, -3], [6, 0], [2, 2], [0, 1], [0, 0]]);
    const up = K([0, 0, -8, -10, -6, 0, 0, 0]); p.staff = [K([36, 36, 34, 33, 34, 36, 36, 36]), up, K([42, 44, 42, 40, 39, 40, 41, 41]), up - 68]; p.cry = j > 0 && j < 6 ? 1 : 0; p.w = a;
  } else if (f.name === 'death') {
    p.S = K([4, 3, 14]); p.lean = K([-8, -10, -6]); p.head = 'up'; p.tilt = 'back'; p.cr = K([[-1, -6], [-2, -12], [-3, -17]]); p.heave = K([2.5, -2.5, 2]); p.cry = 1; p.open = K([0, 0.42, 0.3]); p.ra = [3, 0]; p.bk = [1, 0]; p.eyes = 0; p.gone = K([0, 0, 2]); p.w = a * 3; p.legs = K(['still', 'still', 'low']);
    Object.assign(p, fromPole(K([[36, 0, 172, 0.5], [38, 0, 160, 0.4], [40, 0, 134, 0.3]]))); p.jaw = K(['set', 'open', 'open']); p.slv = K([[-5, -5], [-3, -7], [-2, 0]]);
  } else if (f.scatter !== undefined) {
    // (only its ends: the pile giving way, and heaping up again)
    p.S = j ? K([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 7, 0]) : 13; p.wide = j ? K([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.18, 0.05, 0]) : 0.1; p.legs = p.S > 14 ? 'low' : 'still'; p.cry = 1; p.heave = j ? (j & 1 ? 2 : -1) : 3; p.open = j ? 0 : 0.36; p.head = j ? 'level' : 'up'; p.tilt = j ? 0 : 'back';
    p.cr = j === 11 ? [0, -4] : j === 12 ? [0, -3] : j ? [0, 1] : [0, -9]; p.w = j; p.lean = j ? K([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -2, 1, 0]) : -5; p.eyes = 0;
    if (j === 11) { p.staff = [30, 0, 50, -64]; p.grip = 0.42; }
  }
  return p;
}

// ---------------------------------------------------------------- the parts
const spline = (P, n = 6) => { const o = []; for (let i = 0; i + 1 < P.length; i++) { const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))); } } o.push(P[P.length - 1]); return o; };
// a rat's tail: bare skin in rings, thick at the root, a whip at the tip
function tail(st, L, pts, w0, w1, Rp, o = {}) {
  const Q = spline(pts.map(([x, y]) => [x, min(y, -w1 / 2)])).map(st.P), n = Q.length - 1;
  ribbon(L, Q, Q.map((_, i) => max(1, lerp(w0, w1, i / n))), (s, u, x, y, nx, ny) => {
    let v = (o.base ?? 0.52) + ((nx * 0.48 + ny * -0.62) * s) * 0.55;
    if (floor(u) % 5 === 4 && v < 0.72) v -= 0.17;
    return Rp[clamp(floor(clamp(v) * Rp.length), 0, Rp.length - 1)];
  });
}
// cloth cut in folds by hand: each fold is a line down the cloth [[x, y], ...] (world), its lit side to the right of the
// valley; w px wide, k deep; it opens from nothing at its head
const foldsOf = (st, list) => { const F = list.map((q) => ({ ...q, p: q.p.map(st.P) })); return (x, y, v) => {
  for (const q of F) { const p = q.p, y0 = p[0][1], y1 = p[p.length - 1][1]; if (y < y0 || y > y1) continue; let xc = p[0][0]; for (let i = 0; i + 1 < p.length; i++) if (y >= p[i][1] && y <= p[i + 1][1]) { xc = lerp(p[i][0], p[i + 1][0], (y - p[i][1]) / (p[i + 1][1] - p[i][1] || 1)); break; }
    const t = (y - y0) / (y1 - y0 || 1), w = q.w * min(1, 0.35 + t * 1.3), dx = x + 0.5 - xc; if (dx >= -w && dx < 0) v -= q.k * (1 + dx / w * 0.6); else if (dx >= 0 && dx < w * 0.8) v += q.k * 0.75 * (1 - dx / (w * 1.1)); }
  return v; }; };
// the black tips sewn into ermine: a drop with a split head
const TIPV = [
  [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [0, 3], [1, 3], [-1, 4], [0, 4], [-1, 5]],          // lying back
  [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [1, 3], [1, 4]],                                  // hanging
  [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [2, 2], [2, 3], [3, 3], [3, 4]],                          // turned to the front
];
const spot = (L, q, m, v = 0) => { const [x, y] = q.map(R); for (const [i, j] of [[[1, 0], [0, 1], [1, 1], [0, 2]], [[0, 0], [1, 0], [0, 1], [1, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [1, 2]]][((v % 3) + 3) % 3]) if (!m || m.a(x + i, y + j)) L.px(x + i, y + j, PAR[0]); };
const tip = (L, q, m, v = 1) => { for (const [i, j] of TIPV[v]) if (m.a(q[0] + i, q[1] + j)) L.px(q[0] + i, q[1] + j, PAR[0]); };
// the haft of the sceptre: three clean pixels wide at any angle, rosewood, brass rings and a brass shoe
const HAFT = [BR[1], BR[2], BR[3]], RING = [BR[2], BR[4], BR[6]];
function pole(L, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], up = abs(dy) >= abs(dx), n = Math.round(up ? abs(dy) : abs(dx)), l = Math.hypot(dx, dy);
  for (let i = 0; i <= n; i++) { const t = i / n, s = t * l, x = R(a[0] + dx * t), y = R(a[1] + dy * t) - 1, on = s < 4 || s > l - 3 || [0.34, 0.68].some((q) => abs(s - q * l) < 1.6), C = on ? RING : HAFT, wide = min(abs(dx), abs(dy)) / (max(abs(dx), abs(dy)) || 1) > 0.42; for (const e of wide ? [-1, 0, 1, 2] : [-1, 0, 1]) { const c = C[wide ? [0, 1, 1, 2][up ? e + 1 : 2 - e] : up ? e + 1 : 1 - e]; up ? L.px(x + e, y, c) : L.px(x, y + e, c); } if (on && abs(s - l * 0.34) >= 1.6 && s > 4) up ? (L.px(x - 2, y, RING[0]), L.px(x + 2, y, RING[1])) : (L.px(x, y - 2, RING[1]), L.px(x, y + 2, RING[0])); }
}
// the fur of a rat in clumps that lie along its body
const furFn = (J, k = 0.16) => (x, y, v) => { const [s, t] = J.st(x, y), h = hash(floor((s + abs(t) * 0.8) / 3), floor((t + 20) / 2), 7); return v + (h < 0.24 ? -k : h > 0.82 ? k * 0.8 : 0); };
function ratBody(st, L, a, b, w0, w1, Rp) { const J = joint(st.P(a), angOf(st.P(a), st.P(b)), 3); st.limb(L, a, b, w0, w1, Rp, { belly: 0.3, at: 0.35, bevel: 2.6, base: 0.42, contrast: 0.5, fn: furFn(J) }); }
// what a fast thing leaves behind it: the kit's hard smear, thin, in the thing's own colours; and it is a blow all along
const FURX = [W[3], W[4], W[5], W[6]], STEEL = [IRON[3], IRON[4], IRON[4], IRON[5]];
function swish(st, c, r, a0, a1, w, C) {
  const Q = arc(st.P(c), r, a0, a1, 14), n = Q.length - 1, O = st.P([0, 0]); st.part((L) => { smear(L, Q, w, C, { side: -1, hard: true }); });
  for (let i = 3; i <= n; i += 4) st.hit([Q[i][0] - O[0], Q[i][1] - O[1]], undefined, max(3, w >> 1));
}
// a small head at whichever tilt lies nearest a rig angle, facing the way it points
const NIPS = { g: NIPA, b: Object.fromEntries(Object.entries(NIP).map(([k, v]) => [k, mk(v, BROWN)])) };
function nip(st, L, q, ang, c) { const a = ((ang % 360) + 360) % 360, left = a > 185, m = left ? 360 - a : a, G = NIPS[c][m > 118 ? 'up' : m < 62 ? 'down' : 'level']; st.stamp(L, G.img, G.pivot, q, left); }
// a rope of rats, each with the next one's tail in its teeth
function ratRope(st, pts, hold) {
  for (let i = pts.length - 2; i >= 0; i--) { const a = pts[i], b = pts[i + 1], an = angOf(a, b), u = dir(an), n = Math.hypot(b[0] - a[0], b[1] - a[1]), c = i & 1 ? 'b' : 'g', last = i === pts.length - 2, k = n < 14 ? 5.5 : 7;
    st.part((L) => {
      tail(st, L, [add(a, u, -2), add(a, u, 1), add(a, u, 5)], 2, 2, SKIN); ratBody(st, L, add(a, u, 3), add(b, u, -k), 3.8, 3, c === 'b' ? RT : W);
      for (const s of hold || n < 14 ? [0.36] : [0.4, 0.66]) { const q = add(a, u, n * s); st.stamp(L, PAW.img, PAW.pivot, at(q, u[0] < 0 && hold ? -3 : u[1] * 3, abs(u[0]) * 4), u[0] < 0); }
      if (last && !hold && an > 45 && an < 135) { const g = c === 'b' ? SHRB : SHRA; st.stamp(L, g.img, g.pivot, add(b, u, -7)); } else nip(st, L, add(b, u, -k), an, c);
      if (last && hold) { st.stamp(L, PAW.img, PAW.pivot, at(b, -1, 0), u[0] < 0); st.stamp(L, PAW.img, PAW.pivot, at(add(b, dir(hold), -5), -1, 0), u[0] < 0); }
    }, { sep: MAR[0] }); }
}
const run = (st, L, x, y, ph, c = 'g', flip = false) => { const r = RUN[((R(ph) % 4) + 4) % 4], d = flip ? -1 : 1, b = [x + (r.root[0] - r.pivot[0]) * d, y - (r.pivot[1] - r.root[1])]; tail(st, L, [b, at(b, -5 * d, 1), at(b, -11 * d, -1 + (ph & 1) * 2), at(b, -17 * d, -2 + ((ph + 1) & 1) * 3)], 2, 1.2, SKF); st.stamp(L, r[c], r.pivot, [x, y - 1], flip); };
// the white one out of the robe: a rat the size of a hog
function albino(st, x, ph, flip, cape) {
  const d = flip ? -1 : 1, X = (a, y) => [x + a * d, y], b = [0, -2, -1, 1][ph & 3], s = [0, 3, 1, -3][ph & 3];
  st.part((L) => { tail(st, L, [X(-17, -8), X(-25, -4), X(-34, -5 + b), X(-43, -2)], 4.4, 1.4, SKF); });
  st.part((L) => { for (const [a, k] of [[-11, s], [9, -s]]) { st.limb(L, X(a, -8), X(a + k, -2), 3, 1.8, dim(POR, 2), { bevel: 1.6 }); st.stamp(L, PAW.img, PAW.pivot, X(a + k + 1, -2), flip); } });
  st.part((L) => { sculpt(L, [X(-20, -7), X(-19, -13 + b), X(-13, -19 + b), X(-4, -20 + b), X(6, -17 + b), X(14, -15 + b), X(17, -9 + b), X(12, -4), X(2, -3), X(-8, -3), X(-16, -3)].map(st.P), POR, { bevel: 6, base: 0.6, contrast: 0.42, dome: 0.24 });
    for (const [a, k] of [[-14, -s], [6, s]]) { st.limb(L, X(a, -9 + b), X(a + k, -2), a < 0 ? 4.6 : 3.4, 2, POR, { bevel: 2, base: 0.5 }); st.stamp(L, PAW.img, PAW.pivot, X(a + k + 1, -2), flip); } }, { sep: POR[0] });
  if (cape) cape(X, b);
  const h = X(9, -13 + b); st.part((L) => { st.stamp(L, HEAD.img, HEAD.pivot, h, flip); }, { sep: POR[0] }); const q = [h[0] + (HEAD.ear[0] - HEAD.pivot[0]) * d, h[1] + HEAD.ear[1] - HEAD.pivot[1]];
  st.part((L) => { st.stamp(L, EAR.img, EAR.pivot, q, flip); }, { sep: MAR[0] }); return { h, q };
}
const TIPS = [[-7, -64], [-15, -59], [-3, -57], [-10, -51], [-20, -50], [-2, -46], [-16, -42], [7, -46]];   // where the black tips are sewn
const LOCKS = [[-11, -61, 5, 3], [-18, -54, 6, 2], [-6, -51, 6, 3], [-22, -45, 5, 1], [-13, -47, 5, 2], [-8, -42, 6, 2], [3, -47, 5, 3], [2, -41, 4, 2]];   // the few locks that part: x, y, px long, its shadow's step
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3], SK3 = dim(SKIN, 2);
// where a tail that walks is set down: x is its own place under the hem, ph its turn (keys)
const foot = (f, x, ph) => { const q = (f.j + ph) % 8; return [x + f.stride * STEP[q], -1.5 - LIFT[q], LIFT[q]]; };
const TRAPS = { set: TRAP, open: mk({ pivot: [10, 11], px: `
  l...................l
  ll.................ll
  .ll.T...........T.ll.
  .llTT...........TTll.
  ..lljT.T..s..T.Tjll..
  ..lljTTT..rs.TTTjll..
  ...lljjT..FI.Tjjll...
  ..hhllljj.rs.jjlllhh.
  .hlkhjlllllllllljhkkj
  .hkkhhhjjjjjjjjhhhkjh
  ..hhh..hhkkkkihh.hhh.
  ........hhkkihh......` }, LEG), shut: { ...TRAPX, pivot: [9, 10] }, none: null };

// the robe lying empty: h px high at its middle, the mantle on it, the haft fallen across behind
function rag(st, h, lump, stf) {
  if (stf) st.part((L) => { pole(L, st.P(stf[0]), st.P(stf[1])); const g = TRAPS.shut, q = st.P(stf[1]).map(R); L.blit(g.img, q[0] - 6, q[1] - 9); }, { sep: IRON[0] });
  st.part((L) => {
    const m = st.form(L, [[-39, -1], [-36, -h * 0.4 - 2], [-26, -h * 0.75 - 2], [-14, -h - lump], [-3, -h * 0.92 - 1], [8, -h * 0.9 - lump * 0.6], [18, -h * 0.55 - 2], [28, -h * 0.35 - 2], [35, -1], [22, 0], [6, 0], [-14, 0], [-28, 0]], ROBE, { bevel: 4, base: 0.46, contrast: 0.42, dome: 0.12, fn: foldsOf(st, [{ p: [[-24, -h - 2], [-30, 0]], w: 4, k: 0.28 }, { p: [[14, -h - 2], [20, 0]], w: 4, k: 0.28 }, { p: [[22, -h], [28, 0]], w: 3, k: 0.24 }]) });
  });
  st.part((L) => {
    const m = new Img(L.w, L.h); m.poly([[-23, -h * 0.55], [-19, -h - 2], [-11, -h - 5 - lump], [-2, -h - 3 - lump], [7, -h - 4], [14, -h * 0.7 - 1], [17, -h * 0.3 - 1], [13, -3], [10, -h * 0.35], [6, -2], [2, -h * 0.4], [-3, -2], [-7, -h * 0.4], [-11, -2], [-15, -h * 0.4], [-19, -2]].map(st.P), ON);
    sculpt(L, m, PAR, { bevel: 5, base: 0.66, contrast: 0.4, dome: 0.2 }); for (const [x, k] of [[-15, 0.75], [-7, 1.1], [1, 0.8], [9, 0.9]]) tip(L, st.P([x, -h * k - 1]).map(R), m, x < -10 ? 0 : x < 0 ? 1 : 2);
  }, { sep: MAR[0] });
}

// a band of ermine along the edge of the robe
function hemOf(st, L, pts, m, wd = 5) {
  const Q = spline(pts, 5).map(st.P), t = new Img(L.w, L.h); ribbon(t, Q, Q.map(() => wd), (s, u, x, y, nx, ny) => PAR[clamp(floor((0.66 + (nx * 0.48 - ny * 0.62) * s * 0.3) * 6), 1, 5)]);
  for (let i = 0; i < t.d.length; i++) if (t.d[i] >>> 24) L.d[i] = t.d[i];
  for (let i = 3; i < Q.length - 1; i += 4) spot(L, [Q[i][0] - 1, Q[i][1] - 1], t, i >> 2);
}
// the robe flung open: its near side out behind him like a wing, a rat at each corner of it, and the crowd that was inside
function flung(st, p, M, o, w) {
  const Wg = [-47 + p.lean * 0.6, -58 - o * 2 + p.S], C = [-54, -21], X = (a, b) => mix(M(...a), b, o);
  st.part((L) => {
    const e = [X([4, -48], at(Wg, 25, 4)), X([11, -46], Wg), X([12, -34], at(Wg, -3, 18)), X([10, -20], C)], h = [X([9, -11], at(C, 6, 13)), X([1, -9], [-40, -10]), X([-5, -8], [-33, -3]), X([-14, -7], [-25, -7]), X([-20, -3], [-17, -2]), M(-9, -7)];
    const m = st.form(L, [M(-3, -51), ...e, ...h, M(-4, -28)], LINING, { bevel: 5, base: 0.5, contrast: 0.42, dome: 0.1, fn: foldsOf(st, [{ p: [M(-14, -48), X([-12, -26], [-24, -28]), X([-14, -8], [-26, -7])], w: 4.5, k: 0.3 }, { p: [M(-18, -50), X([-2, -30], [-36, -32]), X([-3, -9], [-40, -10])], w: 4, k: 0.28 }, { p: [M(-7, -44), X([-14, -20], [-13, -24]), M(-14, -4)], w: 4, k: 0.24 }]) });
    hemOf(st, L, [...e, h[0]], m, 5.5);
  }, { sep: MAR[0] });
  // the crowd: the last to come are the first to go
  const crowd = [['s', 11, -41, 0, 'g'], ['s', -4, -38, 1, 'b'], ['n', 17, -13, 0, 'b'], ['n', -12, -15, 1, 'g'], ['s', 1, -15, 0, 'b'], ['s', -5, -26, 1, 'g'], ['s', 13, -27, 0, 'g']];
  crowd.slice(0, crowd.length - p.gone).reverse().forEach(([kind, x, y, fl, c], i) => {
    const q = add(M(x * (0.55 + 0.45 * o) + 2, y), [w(i) * (fl ? -1 : 1), w(i + 3)]), d = fl ? -1 : 1;
    st.part((L) => { const g = kind === 's' ? (c === 'b' ? SHRB : SHRA) : (c === 'b' ? NIPS.b : NIPS.g).level; st.stamp(L, g.img, g.pivot, q, !!fl); st.stamp(L, PAW.img, PAW.pivot, at(q, 6 * d, 5), !!fl); }, { sep: MAR[0] });
  });
  // the two that have the corners in their teeth
  if (o > 0.5) {
    const a = at(X([11, -46], Wg), 4, 5), b = [44 + p.lean - 5, -61 - o * 2 + p.S + 6];
    for (const [q, d, c, an] of [[a, -1, W, 215], [b, 1, RT, 145]]) st.part((L) => { tail(st, L, [at(q, -8 * d, 10), at(q, -9 * d, 16), at(q, -6 * d + w(3), 20), at(q, -8 * d + w(4, 2), 25)], 2.4, 1.2, SKF); ratBody(st, L, at(q, -8 * d, 9), at(q, -1 * d, 1), 3.4, 2.8, c); st.stamp(L, FOOT.img, FOOT.pivot, at(q, -9 * d, 11), d < 0); st.stamp(L, PAW.img, PAW.pivot, at(q, -1 * d, 5), d < 0); nip(st, L, q, an, c === W ? 'g' : 'b'); }, { sep: MAR[0] });
  }
}
// the sleeve reached out to a cuff anywhere: cloth from the shoulder, the ermine at its mouth
function sleeveTo(st, s, c, rope) {
  const a = angOf(s, c), u = dir(a), n = [-u[1], u[0]], l = Math.hypot(c[0] - s[0], c[1] - s[1]), Q = (d, t) => [s[0] + u[0] * d + n[0] * t, s[1] + u[1] * d + n[1] * t];
  if (!rope) st.part((L) => { nip(st, L, add(c, u, 4), a, 'b'); }, { sep: MAR[0] });
  st.part((L) => {
    const lv = abs(u[0]) > 0.6, sg = lv ? 5 : 0, dn = n[1] > 0 ? 1 : -1, E = (d, t) => at(Q(d, t), 0, t * dn > 0 ? sg : 0);   // (reached out level, the cloth hangs under the arm)
    st.form(L, [Q(-5, -6), E(l * 0.4, -5.4), E(l - 6, -7), Q(l, -8), Q(l, 8), E(l - 6, 8), E(l * 0.45, 7), Q(-5, 7)], ROBE, { bevel: 4, base: 0.5, contrast: 0.5, dome: 0.1, fn: foldsOf(st, lv ? [0.28, 0.55, 0.8].map((t, i) => { const c = Q(l * t, 0); return { p: [at(c, 2, -8), at(c, i - 2, 13)], w: 4, k: 0.3 }; }) : [{ p: [Q(u[1] < 0 ? l - 3 : 2, 0), Q(u[1] < 0 ? 2 : l - 3, 1)], w: 3, k: 0.24 }]) });
    const m = st.form(L, [Q(l - 3, -8.6), Q(l + 2, -9), Q(l + 3, -3), Q(l + 2, 3), Q(l + 3, 9), Q(l - 3, 9.4), Q(l - 2, 2), Q(l - 3, -3)], PAR, { bevel: 2, base: 0.68, contrast: 0.42 });
    [-6, 0, 6].forEach((t, i) => spot(L, st.P(Q(l - 0.5, t - 1)), m, i));
  }, { sep: MAR[0] });
  return c;
}
// the robe rolled out along the floor and reared up at its edge like a wave about to break, the pack under the curl of it
function rolling(st, p, f, w) {
  const r = p.roll, e = min(1, r), x1 = 14 + r * 30, H = 7 + 16 * e, ph = f.j, X = (t, y) => [lerp(-2, x1, t), y];
  if (r > 0.4) { st.part((L) => { run(st, L, x1 - 2, -1, ph + 1, 'b'); }); st.part((L) => { st.form(L, [[x1 - 22, -8], [x1 - 6, -H + 4], [x1 + 2, -H + 6], [x1, -4], [x1 - 6, 0], [x1 - 22, 0]], [MAR[0], MAR[0], MAR[1]], { bevel: 3, base: 0.3 }); }); }
  if (r > 0.4) for (const [dx, y, c] of [[-13, -6, 'b'], [-5, -11 - (ph & 1), 'g'], [-3, -4, 'b']]) st.part((L) => { const g = c === 'b' ? SHRB : SHRA; st.stamp(L, g.img, g.pivot, [x1 + dx - 6, y]); }, { sep: MAR[0] });
  st.part((L) => {
    const lip = r > 0.4 ? [[x1 - 5, -H], [x1 + 2, -H + 1], [x1 + 6, -H + 5], [x1 + 5, -H + 9], [x1 + 1, -H + 6], [x1 - 6, -H + 6], [x1 - 13, -H + 11], [x1 - 17, -6], [x1 - 17, 0]] : [[x1, -5], [x1 + 1, -1], [x1 - 4, 0]];
    const m = st.form(L, [[-4, -9], X(0.15, -11 - 1.5 * sin(ph * 1.6)), X(0.32, -8 - 2 * e), X(0.48, -9 - 3 * e), X(0.64, -11 - 6 * e), X(0.8, -H + 2), ...lip, X(0.55, -1), X(0.35, 0), X(0.15, -1), [-4, 0]], ROBE, { bevel: 5, base: 0.52, contrast: 0.46, fn: foldsOf(st, [[0.2, 10], [0.42, 12], [0.6, 17]].map(([t, h]) => ({ p: [X(t + 0.1, -h - 4), X(t, 0)], w: 4, k: 0.28 }))) });
    hemOf(st, L, r > 0.4 ? [[x1 + 0, -H + 2], [x1 + 4, -H + 5], [x1 + 2, -H + 7], [x1 - 6, -H + 6], [x1 - 13, -H + 11], [x1 - 16, -5], [x1 - 17, -2]] : [[x1 - 1, -4], [x1 - 1, -2], [x1 - 5, -2]], m, 4.4);
  }, { sep: MAR[0] });
}
const crownAt = (st, x, y, kind, flip) => { const c = CROWNS[kind]; st.part((L) => { st.stamp(L, c.img, c.pivot, [x, y], flip); }, { sep: BR[0] }); };
// the rats leave: the robe goes down as they run out of it, the crown rolls down it and lies on the fur
function dying(st, k, f, keep) {
  const j = f.j, h = [0, 0, 0, 27, 20, 15, 12, 10, 9, 8][j], lump = [0, 0, 0, 4, 4, 3, 3, 2, 1, 0][j], w = (i) => R(sin(j * 2 + i * 1.9));
  // the haft goes over and lies behind
  const s = j === 3 ? [[34, -2], [94, -34]] : j === 4 ? [[26, -1], [93, -11]] : [[22, -2], [90, -3]];
  if (j < 6) st.part((L) => { tail(st, L, [[-20, -5], [-32, -2], [-42, -4 + w(1)], [-46, -9 + w(2)]], 4, 1.4, SKF); tail(st, L, [[18, -5], [28, -2], [38, -3 + w(3)], [43, -8 + w(4)]], 4, 1.4, SKF); });
  if (j === 3) st.part((L) => { sculpt(L, [[-4, -10], [0, -28], [10, -33], [20, -30], [25, -20], [22, -8], [10, -4]].map(st.P), POR, { bevel: 7, base: 0.5, contrast: 0.42, dome: 0.24 }); });
  rag(st, h, lump, s);
  if (j === 3) {   // the white one shoulders out of the neck of it
    st.part((L) => { st.stamp(L, HEAD.img, HEAD.pivot, [16, -22]); st.stamp(L, PAW.img, PAW.pivot, [21, -9]); st.stamp(L, PAW.img, PAW.pivot, [25, -5]); }, { sep: POR[0] });
    st.part((L) => { st.stamp(L, EAR.img, EAR.pivot, [15, -28]); }, { sep: MAR[0] });
  }
  if (j === 4) st.part((L) => { run(st, L, 24, -1, 1, 'b'); }, { sep: MAR[0] });
  if (j < 6) for (const [x, y, fl, c, from] of [[-27, -9, 1, 'g', 3], [-16, -15, 1, 'b', 3], [22, -6, 0, 'g', 4], [-24, -5, 1, 'b', 4]]) if (from <= j && !(j === 5 && y < -7)) st.part((L) => { const g = c === 'b' ? SHRB : SHRA; st.stamp(L, g.img, g.pivot, [x, y - (j === 3 ? 3 : 0)], !!fl); }, { sep: MAR[0] });
  if (j === 6 || j === 7) st.part((L) => { st.stamp(L, NIPA.level.img, NIPA.level.pivot, [j === 6 ? -22 : -26, -5], true); st.stamp(L, PAW.img, PAW.pivot, [j === 6 ? -26 : -30, -2], true); }, { sep: MAR[0] });   // the last to go
  if (j === 7 || j === 8) st.part((L) => { tail(st, L, [[-24, -3], [-31, -2], [-38 - (j - 7) * 3, -3], [-43 - (j - 7) * 3, -6]], 2.4, 1.2, SKF); });
  const [cx, cy, ck, fl] = [0, 0, 0, [-3, -48, 'back'], [2, -27, 'fore'], [14, -14, 'side'], [17, -15, 'fore'], [10, -11, 'side', 1], [3, -10, 'back'], [3, -9, 'fore']][j]; crownAt(st, cx, cy, ck, fl);
  st.aim([0, -10]);
  return st.done({ body: [-30, -max(10, h + 6), 60, max(10, h + 6)], anch: { ch: [s[1][0] - 4, s[1][1]], bt: [-24, -4], rb: [-26, -5], ct: [-8, -6] }, keep });
}
// the pile apart and running: the white one under the mantle with the crown on, the rest about him, the robe and the haft
// dragged after. They run away from the blow, tails to it
function running(st, k, f, keep) {
  const j = f.scatter, ph = j;
  if (j === 1) {
    rag(st, 24, 5, null); st.part((L) => { pole(L, st.P([26, -3]), st.P([66, -56])); const g = TRAPS.set, q = st.P([66, -56]).map(R); L.blit(g.img, q[0] - g.pivot[0], q[1] - g.pivot[1]); }, { sep: IRON[0] });
    for (const [x, y, fl, c] of [[-20, -16, 1, 'g'], [-8, -27, 1, 'b'], [12, -26, 0, 'g'], [22, -12, 0, 'b']]) st.part((L) => { const g = c === 'b' ? SHRB : SHRA, d = fl ? -1 : 1; ratBody(st, L, [x - 9 * d, y + 5], [x + 2 * d, y + 1], 4.6, 4.2, c === 'b' ? RT : W); st.stamp(L, g.img, g.pivot, [x, y], !!fl); st.stamp(L, PAW.img, PAW.pivot, [x + 8 * d, y + 5], !!fl); }, { sep: MAR[0] });
    crownAt(st, -2, -56, 'back');
  } else if (j > 8) {   // run together again: the mound, then his head up through the fur of it, the crown never far from where it was
    const up = j === 10, sf = up ? [[30, -2], [66, -58]] : [[22, -3], [82, -34]];
    st.part((L) => { pole(L, st.P(sf[0]), st.P(sf[1])); const g = up ? TRAPS.set : TRAPS.shut, q = st.P(sf[1]).map(R); L.blit(g.img, q[0] - g.pivot[0], q[1] - g.pivot[1]); }, { sep: IRON[0] });
    if (up) { st.part((L) => { st.stamp(L, HEAD.img, HEAD.pivot, [-1, -33]); }); st.part((L) => { st.stamp(L, EARB.img, EARB.pivot, [-2, -39]); }, { sep: MAR[0] }); }
    rag(st, up ? 27 : 23, up ? 2 : 5, null);
    for (const [x, y, fl, c] of up ? [[-19, -10, 0, 'g'], [15, -12, 0, 'b']] : [[-24, -8, 0, 'g'], [-14, -22, 0, 'b'], [10, -21, 1, 'g'], [24, -8, 1, 'b']]) st.part((L) => { const g = c === 'b' ? SHRB : SHRA; st.stamp(L, g.img, g.pivot, [x, y], !!fl); st.stamp(L, PAW.img, PAW.pivot, [x + (fl ? -8 : 8), y + 5], !!fl); }, { sep: MAR[0] });
    st.part((L) => { tail(st, L, [[-24, -4], [-33, -2], [-41, -4], [-45, up ? -10 : -6]], 4, 1.4, SKF); tail(st, L, [[20, -4], [29, -2], [36, -3], [40, up ? -9 : -6]], 4, 1.4, SKF); });
    crownAt(st, up ? 5 : -9, up ? -45 : -35, up ? 'level' : 'fore', !up);
  } else {
    const e = j === 8 ? 0.55 : 1, hop = [0, 2, 3, 1][ph & 3];
    st.part((L) => { run(st, L, 30 * e, -1, ph + 1, 'b', true); }); st.part((L) => { run(st, L, 58 * e, -1, ph + 3, 'g', true); });
    st.part((L) => { const a = st.P([4, -9 - hop]), b = st.P([70, -10 - (hop >> 1)]); pole(L, a, b); const g = TRAPS.shut; L.blit(g.img, R(b[0]) - 5, R(b[1]) - 7); }, { sep: IRON[0] });
    const robe = (X) => {   // over his back and away behind
      st.part((L) => { st.form(L, [X(6, -20), X(-8, -23 - (hop >> 1)), X(-20, -17), X(-30, -9 + hop), X(-40, -7 - hop), X(-50, -1), X(-38, 0), X(-28, -1), X(-18, -3), X(-6, -8), X(4, -10)].map(([x, y]) => [x, min(y, 0)]), ROBE, { bevel: 4, base: 0.5, contrast: 0.42, fn: foldsOf(st, [{ p: [X(-10, -22), X(-16, -3)], w: 4, k: 0.28 }, { p: [X(-24, -14), X(-32, 0)], w: 4, k: 0.26 }]) }); }, { sep: MAR[0] });
      st.part((L) => { const m = new Img(L.w, L.h); m.poly([X(12, -18), X(6, -24 - (hop >> 1)), X(-4, -27 - (hop >> 1)), X(-14, -23), X(-22, -14), X(-18, -12), X(-15, -8), X(-11, -11), X(-7, -6), X(-3, -10), X(2, -6), X(6, -10), X(11, -8)].map(st.P), ON); sculpt(L, m, PAR, { bevel: 6, base: 0.66, contrast: 0.4, dome: 0.24 }); [[-12, -19], [-3, -22], [5, -18], [-5, -13]].forEach((q, i) => tip(L, st.P(X(...q)).map(R), m, i % 3)); }, { sep: MAR[0] });
    };
    const { h } = albino(st, -4, ph, true, robe); crownAt(st, h[0] - (HEAD.crown[0] - HEAD.pivot[0]), h[1] + HEAD.crown[1] - HEAD.pivot[1] - [0, 3, 1, 0][ph & 3], ['fore', 'level', 'back', 'level'][ph & 3], true);
    st.part((L) => { run(st, L, -46 * e, -1, ph, 'g', true); }, { sep: MAR[0] }); st.part((L) => { run(st, L, 20 * e, 0, ph + 2, 'g', true); }, { sep: MAR[0] }); st.part((L) => { run(st, L, 44 * e, 0, ph, 'b', true); }, { sep: MAR[0] });
  }
  st.aim([0, -14]);
  return st.done({ body: j === 1 || j > 8 ? [-24, -30, 48, 30] : [-34, -19, 52, 19], anch: { ch: [66, -8], bt: [14, -8], rb: [16, -10], ct: [10, -8] }, keep });
}

export function draw(k, f) {
  const st = stage(k, f), p = poseOf(f), keep = (c) => KEEP.has(c);
  if (f.name === 'death' && f.j > 2) return dying(st, k, f, keep);
  if (f.scatter > 0 && f.scatter < 11) return running(st, k, f, keep);
  // the warp of the whole pile: his feet stay, his shoulders sink, lean and heave
  const M = (x, y) => { const q = clamp(-y / 46), s = (x + 5) * (1 + p.wide * (1 - q * 0.45)) - 5; return [s + p.hx + p.lean * (-y / 46) + (x < -4 ? -1 : 1) * p.heave * sin(PI * q), y + p.hy - p.T + (p.S - p.up) * q]; };
  const w = (i, s = 1) => R(sin(p.w + i * 1.9) * s * 1.2), G = (x, y) => [x + p.hx, y];   // G: on the ground
  const op = p.open;
  // the far side of the robe, and the dark inside it
  const W2 = [44 + p.lean, -61 - op * 2 + p.S], C2 = [51, -24];
  st.part((L) => {
    if (op > 0.05) {
      const a = mix(M(21, -45), W2, op), c = mix(M(27, -13), C2, op), m = st.form(L, [M(12, -50), mix(M(17, -48), at(W2, -14, 3), op), a, mix(M(25, -30), at(C2, -1, -18), op), c, mix(M(23, -9), at(C2, -9, 13), op), mix(M(18, -8), [26, -5], op), M(10, -26)], LINING, { bevel: 4, base: 0.5, contrast: 0.4, fn: foldsOf(st, [{ p: [M(16, -46), mix(M(20, -28), [30, -30], op), mix(M(21, -9), [37, -8], op)], w: 4, k: 0.26 }, { p: [M(18, -48), mix(M(23, -30), [38, -36], op), mix(M(24, -12), [46, -16], op)], w: 3.4, k: 0.24 }]) });
      hemOf(st, L, [mix(M(17, -48), at(W2, -14, 3), op), a, mix(M(25, -30), at(C2, -1, -18), op), c, mix(M(23, -9), at(C2, -9, 13), op)], m);
    } else {
      st.form(L, [M(14, -50), M(21, -45), M(25, -30), M(27, -13), M(23, -9), M(16, -8), M(14, -30)], dim(ROBE, 1), { bevel: 4, base: 0.34, contrast: 0.4, fn: foldsOf(st, [{ p: [M(20, -44), M(22, -26), M(23, -9)], w: 3, k: 0.2 }]) });
      for (const q of [[25, -11], [22, -10], [19, -9]]) { const c = st.P(M(...q)).map(R); L.rect(c[0], c[1], 2, 3, 0); }
    }
    st.form(L, [M(4 - op * 18, -52), M(16, -49), mix(M(19, -32), [25 + p.lean * 0.5, -30], op), mix(M(21, -9), [28, -6], op), M(2 - op * 24, -5)], [MAR[0], MAR[0], MAR[1], MAR[2]], { bevel: 3, base: 0.3, contrast: 0.35 });
    if (p.eyes) for (const q of [[15, -20], [17, -13]]) { const c = st.P(M(...q)).map(R); L.rect(c[0], c[1], 1, 2, BLOOD[3]); L.rect(c[0] + 3, c[1], 1, 2, BLOOD[3]); }
  });
  // the tails behind
  st.part((L) => {
    tail(st, L, [M(-14, -6), [-22 - p.rear * 0.4, -7 + w(1)], [-32 - p.rear, -2], [-39 - p.train - p.rear, -4 + w(1)], [-41 - p.train - p.rear, -10 + w(2, 2)]], 4, 1.6, SKF);
    if (p.legs === 'still') tail(st, L, [M(4, -10), [-4, -3], [-14, -2], [-22, -4 + w(3)]], 4.5, 3, SKF);
    if (p.legs === 'walk') { for (let i = 0; i < 5; i++) { const x = -15 + i * 8 + R(sin(p.w + i * 1.3) * 2), h = 3 + 2.4 * (1 + sin(p.w * 1 - i * 1.25)); tail(st, L, [[x - 7, -2], [x - 3, -h - 2], [x + 3, -h - 1], [x + 7, -2]], 4, 4, SK3); } }   // the mass that rolls along under him
    if (p.legs === 'tall') for (const [a, x] of [[-12, -16], [4, 3], [12, 19]]) tail(st, L, [M(a, -13), mix(M(a, -9), [x, -4], 0.5), [x, -2], [x + 6, -1.5]], 4.4, 2, SK3);
  });
  // the sceptre
  const s0 = [p.staff[0], p.staff[1]], s1 = [p.staff[2], p.staff[3]], pa = angOf(s0, s1), tr = TRAPS[p.jaw], over = p.grab === 1;
  const sceptre = () => {
    if (p.fly) { const [x, y, shut] = p.fly, a = st.P(s1), b = st.P([x + (y < -20 ? 8 : -1), y + (y < -20 ? -6 : 3)]); st.part((L) => { chain(L, a, b, IRON, { sag: shut ? 2 : 5, w: 1, pitch: 4 }); }); st.part((L) => { const g = shut ? TRAPX : TRAPV; st.stamp(L, g.img, g.pivot, [x, y + 5]); }, { sep: IRON[0] }); }
    st.part((L) => { pole(L, st.P(s0), st.P(s1)); const q = st.P(s1).map(R); if (tr) L.blit(tr.img, q[0] - tr.pivot[0], q[1] - tr.pivot[1]); }, { sep: IRON[0] });
  };
  if (!over) sceptre();
  // the arm: two rats, the one with the other's tail in its teeth, and the second has the sceptre
  const hnd = mix(s0, s1, p.grip), sh = M(8, -31), el = at(M(23, -26), 0, p.arm), rump = at(hnd, CLING.rump[0] - CLING.pivot[0], CLING.rump[1] - CLING.pivot[1]), up = abs(((pa + 360) % 360) - 180) < 17 && !(f.scatter < 12) && f.name !== 'death', near = up && p.S < 14 && p.roll < 0.1;
  const theArm = () => {
    if (p.grab) { if (p.grab === 1) { const a = M(9, -36); ratRope(st, [a, at(mix(a, hnd, 0.5), 0, 2), hnd], pa); } return; }
    if (up) st.part((L) => {
      if (near) tail(st, L, [at(rump, 1, 0), at(rump, -2, 5), at(mix(rump, el, 0.6), 0, 7), at(mix(rump, el, 0.8), 0, 5), at(el, 2, 1)], 2.6, 1.8, SKIN); else tail(st, L, [at(rump, 1, 0), at(rump, -4, 5), at(rump, -9, 3), at(rump, -12, 6 + w(3))], 2.6, 1.4, SKIN);
      st.stamp(L, CLING.img, CLING.pivot, hnd);
    }, { sep: MAR[0] });
    if (op < 0.3 && p.S < 24) st.part((L) => {
      ratBody(st, L, sh, at(el, -4, -1), 4.2, 3.2, W);
      st.stamp(L, NIPA.level.img, NIPA.level.pivot, at(el, -6, -1));
      st.stamp(L, PAW.img, PAW.pivot, at(el, -8, 4));
    }, { sep: MAR[0] });
  };
  if (!over) theArm();
  // the snarling one under his chin, its paws over the ermine
  const ra = add(M(9, -39), p.ra);
  if (op < 0.3 && p.S < 26) st.part((L) => { ratBody(st, L, at(ra, -8, 6), at(ra, 4, 1), 4.6, 4.4, W); const g = p.cry ? SHRA : RATA; st.stamp(L, g.img, g.pivot, ra); }, { sep: MAR[0] });

  if (op >= 0.3) flung(st, p, M, op, w);
  else {
    // the near side of the robe
    st.part((L) => {
      const m = new Img(L.w, L.h), hem = [M(9, -11), M(7, -8), M(4, -11), M(1, -9), M(-2, -6), M(-5, -9), M(-9, -5), M(-14, -7), M(-17, -3), M(-21, -4), M(-24, -1), M(-29, -2), at(M(-35, -0.5), -p.train, 0)].map(([x, y]) => [x, min(y, 0)]);
      m.poly([M(-17, -52), M(6, -52), M(11, -46), M(12, -36), M(10, -24), ...hem, at(M(-31, -7), -p.train * 0.6, 0), M(-26, -18), M(-23, -30), M(-22, -44)].map(st.P), ON);
      sculpt(L, m, ROBE, { bevel: 6, base: 0.5, contrast: 0.34, dome: 0.2, fn: foldsOf(st, [
        { p: [M(-17, -42), M(-19, -28), M(-24, -12), M(-30, -1)], w: 4, k: 0.24 }, { p: [M(-13, -40), M(-15, -26), M(-17, -13), M(-20, -3)], w: 4.5, k: 0.26 },
        { p: [M(-8, -28), M(-9, -18), M(-11, -5)], w: 4, k: 0.24 }, { p: [M(2, -44), M(1, -30), M(0, -18), M(-1, -7)], w: 4, k: 0.26 }, { p: [M(6, -30), M(5, -18), M(5, -8)], w: 3, k: 0.2 }]) });
    }, { sep: MAR[0] });
    // the tear in the back of the robe and the one that looks out of it
    if (p.S < 20) st.part((L) => {
      const q = M(-18, -26); st.form(L, [at(q, -3, -7), at(q, 2, -5), at(q, 4, 0), at(q, 3, 6), at(q, -2, 7), at(q, -4, 3)], [MAR[0], MAR[0], MAR[1]], { bevel: 2, base: 0.3 });
      if (p.bk[0] > -7) { st.stamp(L, NIPA.level.img, NIPA.level.pivot, at(q, -1 - p.bk[0], -1 + p.bk[1]), true); st.stamp(L, PAW.img, PAW.pivot, at(q, -2, 5), true); }
    }, { sep: ROBE[4] });
    // its ermine facing, from the throat to the hem
    st.part((L) => {
      const m = st.form(L, [M(5, -50), M(11, -47), M(14, -37), M(13, -26), M(12, -18), M(12, -11), M(10, -8), M(7, -9), M(6, -12), M(7, -20), M(8, -28), M(8, -37), M(6, -44)], PAR, { bevel: 2, base: 0.66, contrast: 0.42 });
      [[9, -42], [11, -33], [9, -25], [10, -17], [8, -12]].forEach((q, i) => spot(L, st.P(M(...q)), m, i));
    }, { sep: MAR[0] });
  }
  // the robe rolling out over the floor, the rats under it at its edge
  if (p.roll) rolling(st, p, f, w);
  // the tails in front: the knot he goes about on
  const T = (list, w0, w1, sep = MAR[1], Rp = SKIN) => st.part((L) => { tail(st, L, list, w0, w1, Rp); }, { sep });
  if (p.legs === 'walk') {
    for (const [hip, x, ph, w0, Rp] of [[13, 15, 5, 4.6, SKF], [-12, -8, 3, 4.6, SKF], [7, 5, 1, 5.4, SKIN], [-9, -20, 7, 5.4, SKIN]]) {   // each stands under its own part of the hem and bears it
      const g = foot(f, x, ph), air = g[2] > 0, b = M(hip, -14); T([b, at(mix(b, g, 0.45), 2.5, 0), [g[0] - 1, g[1] - 4], [g[0] + 1, g[1] - 0.5], [g[0] + 6, g[1] + (air ? 1.5 : 0)], [g[0] + 9, g[1] + (air ? 2 : -2)]], w0, 2.2, MAR[0], Rp);
    }
  } else if (p.legs === 'tall') {
    T([M(8, -12), M(11, -4), [12, -8], [10, -2], [16, -1.5], [22, -4 + w(4)]], 5, 2); T([M(-6, -12), M(-9, -3), [-8, -8], [-10, -2], [-16, -1.5], [-22, -5 + w(5)]], 5, 2); T([M(0, -11), M(4, -2), [-1, -8], [1, -2], [7, -1.5], [11, -4]], 5, 2.4);
  } else if (p.legs === 'hop') {
    T([M(8, -12), M(12, -5), at(M(18, 1), 6, 0), at(M(22, 0), 14, 2 + w(4))], 5, 1.6); T([M(-6, -11), M(-2, -3), at(M(6, 2), 4, 0), at(M(12, 1), 12, w(5))], 5, 1.6); T([M(0, -11), M(1, -2), at(M(-4, 3), 2, 0), at(M(-10, 3), 0, w(6))], 5, 1.8);
  } else if (p.legs === 'low') {
    const e = p.wide * 22; if (!p.roll) T([M(6, -7), [16 + e, -3], [25 + e, -2], [32 + e, -5 + w(4)], [33 + e, -10 + w(5)]], 4.4, 1.4); T([M(-6, -6), [-16 - e - p.rear * 0.5, -4], [-26 - e - p.rear, -2], [-34 - e - p.rear, -4 + w(6)]], 4.2, 1.6); T([M(10, -6), [4, -3], [-8, -2], [-15, -5 + w(8)], [-11, -7 + w(8)]], 4, 1.8);
  } else {
    st.part((L) => { tail(st, L, [M(2, -9), G(8, -3), G(17, -2), G(25, -4 + w(4)), G(31, -9 + w(4)), G(29 + w(5), -16 + w(5)), G(24 + w(5), -17 + w(5, 2))], 4.6, 1.4, SKIN); tail(st, L, [M(12, -10), G(18, -8), G(21, -3), G(15, -2), G(8, -4), G(4, -8 + w(6))], 4, 3, SKIN); }, { sep: MAR[1] });
    T([M(0, -8), G(-6, -5), G(-10, -2), G(-3, -2), G(4, -5), G(10, -8 + w(7)), G(15, -5), G(12, -2)], 4.4, 2.6);
    T([M(8, -11), G(5, -5), G(0, -2), G(-9, -2), G(-17, -2), G(-24, -4 + w(8)), G(-23 + w(9), -9 + w(9)), G(-18, -8 + w(9))], 4.2, 1.4);
  }

  if (p.lunge) for (const [x0, y0, x1, y1, c, i] of [[8, -24, 35, -25, 'b', 1], [6, -38, 43, -41, 'g', 0]]) {
    const a = M(x0, y0), b = mix(a, [x1, y1], p.lunge), C = c === 'b' ? RT : W, r = [max(a[0] + 2, b[0] - 17), b[1] + 3 + i];
    st.part((L) => {
      tail(st, L, [at(a, -4, 2), at(mix(a, r, 0.5), 0, 5 - i * 2), at(r, -2, 1), at(r, 2, 0)], 2.4, 2.4, SKIN);
      st.stamp(L, FOOT.img, FOOT.pivot, at(r, -1, 5), true);
      const J = joint(st.P(r), 90, 3); st.form(L, [at(r, -3, -1), at(r, 1, -5), at(r, 7, -5), at(b, 0, -5), at(b, 4, 0), at(b, 2, 4), at(r, 9, 3), at(r, 4, 5), at(r, -1, 4)], C, { bevel: 3, base: 0.46, contrast: 0.5, fn: furFn(J, 0.2) });
      const g = c === 'b' ? SHRB : SHRA; st.stamp(L, PAW.img, PAW.pivot, at(b, -4, 6)); st.stamp(L, g.img, g.pivot, b); st.stamp(L, PAW.img, PAW.pivot, at(b, 6, 6));
    }, { sep: MAR[0] });
  }
  // the sleeve, and the rat that is its hand
  let cu = add(M(-5, -23), p.slv);
  if (p.cuff) cu = sleeveTo(st, f.j > 5 ? M(0, -40) : M(-11, -44), p.cuff, p.rope);
  else if (op < 0.3 && p.S < 26) {
    st.part((L) => { st.stamp(L, RATB.img, RATB.pivot, at(cu, 2 + (p.slv[0] >> 1), 1)); st.stamp(L, PAW.img, PAW.pivot, at(cu, 5, 6)); st.stamp(L, PAW.img, PAW.pivot, at(cu, 1, 8)); }, { sep: MAR[0] });
    st.part((L) => {
      st.form(L, [M(-18, -46), M(-6, -46), at(cu, -5, -9), at(cu, 1, -7), at(cu, 1, 5), at(cu, -5, 8), at(cu, -12, 5), M(-21, -31)], ROBE, { bevel: 4, base: 0.5, contrast: 0.4, dome: 0.1, fn: foldsOf(st, [{ p: [M(-12, -44), M(-13, -34), at(cu, -8, 5)], w: 3, k: 0.26 }]) });
      const m = st.form(L, [at(cu, 0, -8), at(cu, 4, -6), at(cu, 4, 3), at(cu, 0, 8), at(cu, -5, 10), at(cu, -7, 6), at(cu, -2, 2), at(cu, -1, -4)], PAR, { bevel: 2, base: 0.66, contrast: 0.42 });
      spot(L, st.P(at(cu, 1, -4)), m, 1); spot(L, st.P(at(cu, 0, 2)), m, 0); spot(L, st.P(at(cu, -4, 6)), m, 2);
    }, { sep: MAR[0] });
  }

  if (over) { sceptre(); theArm(); }

  // the mantle on his hump: white fur gone yellow, in locks that lie down and back, the black tips sewn in rows
  st.part((L) => {
    const m = new Img(L.w, L.h), n = st.P(M(-4, -66)), e = st.P(M(8, -49));
    m.poly([M(2, -60), M(0, -65), M(-4, -68), M(-5, -67), M(-10, -69), M(-15, -66), M(-16, -64), M(-20, -60), M(-20, -57), M(-24, -52), M(-23, -50), M(-26, -44), M(-26, -40), M(-23, -41), M(-22, -37), M(-19, -39), M(-16, -35), M(-13, -38), M(-9, -34), M(-7, -37), M(-3, -35), M(-1, -38), M(3, -37), M(5, -40), M(9, -40), M(10, -43), M(14, -44), M(14, -51), M(10, -57)].map(([x, y]) => st.P([x, min(y, -1)])), ON);
    sculpt(L, m, PAR, { bevel: 8, base: 0.66, contrast: 0.36, dome: 0.3, fn: (x, y, v) => (x > n[0] && x < e[0] && y > n[1] && y < e[1] ? v - 0.17 : v) });   // (in the shadow of his head)
    for (const [x, y, len, c] of LOCKS) { const q = st.P(M(x, y)).map(R); for (let i = 0; i < len; i++) for (let e = 0; e < 4; e++) { const X = q[0] - (i * 0.6 | 0) + e, Y = q[1] + i - (e > 1 ? 1 : 0); if (m.a(X, Y) && !(e === 0 && i < 1) && !(e === 3 && i > len - 3)) L.px(X, Y, PAR[e < 2 ? c : min(5, c + 2)]); } }
    for (const [x, y] of TIPS) tip(L, st.P(M(x, y)).map(R), m, x < -12 ? 0 : x < -5 ? 1 : 2);
  }, { sep: MAR[0] });
  const lv = f.live && f.j;
  if (p.grab === 2) { const a = M(5, -44); ratRope(st, [a, at(mix(a, hnd, 0.5), f.j === 2 ? -9 : -2, f.j === 2 ? 3 : 2), hnd], pa); }   // back over the ermine to the haft, clear of the crown
  // the head, the crown on it and the ear the crown bends
  const H = HEADS[p.head], h = add(M(4, -56), p.hd), sk = (q) => at(h, q[0] - H.pivot[0], q[1] - H.pivot[1]), cr = CROWNS[p.tilt || 'level'];
  st.part((L) => { st.stamp(L, H.img, H.pivot, h); }, { sep: MAR[0] });
  st.part((L) => { st.stamp(L, cr.img, cr.pivot, add(sk(H.crown), p.cr)); }, { sep: BR[0] });
  st.part((L) => { const g = p.ear ? EARB : EAR; st.stamp(L, g.img, g.pivot, sk(H.ear)); }, { sep: MAR[0] });
  if (lv === 6 && f.name === 'vermin') swish(st, [10, -44], 50, 124, 80, 7, FURX); if (lv === 7 && f.name === 'vermin') swish(st, [10, -42], 54, 106, 66, 6, FURX);
  if (p.rope) ratRope(st, [add(p.cuff, dir(angOf(p.cuff, p.rope[0])), 1), ...p.rope]);

  // where the blow is
  st.aim(sk(H.maw));
  if (f.name === 'vermin') {
    if (p.rope) st.aim(p.rope[p.rope.length - 1]);
    if (lv) { st.hit(at(p.cuff, 6, 0), at(p.rope[1], 2, 0), 5); cutTo(st, f, { low: -35 }); st.hit([13, -41], at(p.cuff, 6, 0), 7); cutTo(st, f, { top: -60, low: -24, far: 63 }); }   // (sleeve and rats, at the height of his chest: they fall to the floor when it is spent)
  } else if (f.name === 'swarm') { if (lv) { st.hit([26 + p.lean, -41], [52, -41], 6); cutTo(st, f, { near: 36 }); } }
  else if (f.name === 'carpet') { const x = 14 + p.roll * 30; if (lv) st.hit([14, -9], [x - 1, -10], 8); else st.aim(at(sk(H.maw), 0, 0)); }
  else if (f.name === 'snare') {
    if (lv === 6) { swish(st, [24, -38], 66, 146, 78, 7, STEEL); st.hit(at(s1, -3, -3), at(s1, 3, -3), 8); }
    else if (lv) st.hit([p.fly[0] + 8, -8], [p.fly[0] + (p.fly[2] ? 11 : 13), -8], 8); else st.aim(at(s1, 0, -6));
    if (f.j < 5) st.aim(at(s1, 0, -6));
  }
  // the box: the robe and the mantle, not the head, the tails or the sceptre
  const bx = [M(-22, -30), M(-23, -46), M(16, -30), M(14, -47)].map((q) => q[0]), x0 = min(...bx), x1 = max(...bx) + 2, y0 = M(-8, -69)[1] + 1;
  const tq = add(s1, [-8, -3]);
  return st.done({ body: [x0, y0, x1 - x0, -y0], anch: { ht: s1, tr: p.fly ? [p.fly[0] + 10, p.fly[1]] : at(s1, 0, -8), ch: tq, bt: M(-24, -20), rb: M(-21, -41), ct: p.cuff ? at(p.cuff, -2, 4) : at(cu, -3, 7) }, keep });
}

export function props(atlas, k) {
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint) => { const st = stage(k, { live: 0 }); paint(st); const d = st.done({ keep: (c) => KEEP.has(c) }), I = d.F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = PAL.INK; atlas.add(name, I, { ox: d.F.ox, oy: d.F.oy }); };
  // the rats by themselves: what the swarm throws (grey, brown), and with the white one all that leaves him when he dies
  const low = (name, y, paint) => { frame(name, paint); const it = atlas.items[atlas.items.length - 1]; if (it.name !== name) throw Error('atlas order'); it.oy -= y; };
  frame('gin', (st) => st.part((L) => { st.stamp(L, TRAPX.img, [9, 10], [0, -1]); }));   // shut on his ankle, while he is hauled in
  for (let i = 0; i < 4; i++) { low('shot' + i, 5, (st) => st.part((L) => run(st, L, 0, -1, i))); low('shob' + i, 5, (st) => st.part((L) => run(st, L, 0, -1, i, 'b'))); frame('alb' + i, (st) => albino(st, 0, i, false)); }
}
