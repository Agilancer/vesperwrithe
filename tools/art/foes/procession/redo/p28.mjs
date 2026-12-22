// The Leech Duelist (Black Procession 28, the Drowned Aqueduct). The finest blade in the city went down into the water
// and something came back up in his clothes: a fencer's costume, slashed and paned, soaked through and sagging, still
// perfectly en garde; and out of the ruff, under the good hat, a fat ringed leech with a round mouth of hooked teeth.
// The basket of the rapier has grown into the wrist that holds it. Two forms: the fencer; and the leech out of him,
// the empty suit slumped like a coat off its peg and the long banded body reared out of its collar.
// Faces right, chest to us, soles on y = 0. Painted on the redo stage (_stage.mjs) with the forge; the hat, the ruff,
// the mouth, the hands, the hilt and the feet are hand-pixelled grids; nothing is turned or scaled as a bitmap.
import { stage, joint, sculpt, smear, arc, angOf, ikp, add, sub, dir, len, at, mix, dim, grid, clamp, lerp, hash, R, sin, cos, abs, min, max, floor, PI, PAL, LIGHT } from './_stage.mjs';
import { ribbon } from '../../../rig.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_ELEMENTS: EL, FOES_DEAD: D, FOES_GARRISON: GA, BOSSES_1: B1, BOSSES_2: B2, BOSSES_3: B3, GORE, PHOBOS: PH, ENV, ARMS, ZOMBIE: ZB } = PAL;
const CL = [ARMS.plum[0], ARMS.plum[1], ARMS.plum[2], ARMS.plum[2], ARMS.plum[3], ARMS.plum[4]];   // the doublet and hose: drowned plum satin
const CLF = dim(CL, 1);
const FELT = Z.tar;                                                                  // the hat
const RED = [GORE.blood[0], GORE.blood[1], GORE.blood[2], GORE.blood[3], GORE.blood[4]];   // the lining in the slashes
const LACE = [B2.ossein[1], B2.ossein[2], B2.ossein[3], B2.ossein[4], B2.ossein[5], B2.ossein[6]];
const BR = B3.brass, LT = PH.leather, BUFF = D.sack, ST = B2.plate, MAR = D.marrow;
const LCH = [MAR[0], MAR[1], MAR[2], PH.blood[2], PH.blood[3], PH.blood[4], PH.blood[5]];   // the leech: black to wet red
const BEL = [MAR[1], MAR[2], ZB.gut[1], ZB.gut[2], ZB.gut[3], Z.pink[5]];             // its paler underside, and the lip
const EM = [Z.iris[1], Z.iris[2], Z.iris[3]];                                         // the ember stripe down its flank
const COLD = [EL.storm[3], EL.storm[4], EL.storm[5]];                                 // the moon down the edge of wet satin
const STEEL = [ST[3], ST[4], ST[6], ST[7]], LASH = [LCH[2], LCH[4], LCH[5], LCH[6]];   // the streak of the rapier; the crack of the leech
const GLINT = D.gaze[5], WET = EL.lilac[5], SLIME = [EL.grem[3], EL.grem[4], EL.grem[5], D.bile[5]];
const SKIN = ZB.fleshB;                                                              // what is left of his own hand
const KEEP = new Set([GLINT, WET, ...SLIME, ST[7], B2.ossein[7], LACE[5]]);

const LEG = {
  o: MAR[0], a: LCH[1], b: LCH[2], c: LCH[3], d: LCH[4], e: LCH[5], f: LCH[6], g: GLINT,         // the leech
  p: BEL[1], q: BEL[2], r: BEL[3], s: BEL[4], S: BEL[5],                                         // its lip
  M: GORE.blood[0], m: GORE.blood[1], n: GORE.blood[2], T: B2.ossein[7], t: B2.ossein[5], u: B2.ossein[4],   // its mouth and teeth
  0: FELT[0], 1: FELT[1], 2: FELT[2], 3: FELT[3], 4: FELT[4], 5: FELT[5], 6: FELT[6], 7: WET,    // felt
  z: LACE[0], y: LACE[1], x: LACE[2], w: LACE[3], v: LACE[4], V: LACE[5],                        // lace
  A: BR[0], B: BR[1], D: BR[2], E: BR[3], F: BR[4], G: BR[5], I: BR[6],                          // brass
  C: SKIN[1], Z: SKIN[2], '+': SKIN[3], '*': SKIN[4],                                             // the sword hand
  h: BUFF[1], i: BUFF[2], j: BUFF[3], k: BUFF[4], l: BUFF[5],                                    // the glove
  P: LT[0], Q: LT[1], R: LT[2], U: LT[3], W: LT[4], X: LT[5], Y: EL.horn[3],                     // boot leather
  K: MAR[0], L: ST[3], N: ST[4], O: ST[5], H: ST[6], J: ST[7],                                    // steel
};
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal = LEG) => ({ ...o, img: grid(rows(o.px), pal) });

// ---------------------------------------------------------------- hand-pixelled parts
// the leech's mouth: the neck itself flares into it (`worm`, o.flare), and these are the open end of the flare, a lip and
// what is in it: seven or eight hooks, no two of a length. pivot: the middle of it; d: the way it faces; w: how wide the
// flare is behind it
const MOUTH = {
  level: mk({ pivot: [6, 9], d: [1, 0], w: 16, px: `
    ....rsSSs....
    ..qrssssSSs..
    .qrtTmmmmtTS.
    .qrTTKmmKTTsS
    qrmuTKKKKuTrS
    qrKKTKKKKKKrs
    ptTKKKooKKtTs
    ptTTKoooKtTTs
    puTTKooMMKuTs
    pqKKoMMMMoKrs
    pqmKooMMooKms
    pqKKKoooKKtTs
    ptTTKKoKKtTTr
    .uTTTKKKKKuTr
    .pquKtKKtKrr.
    ..pqTTKmTTr..
    ...pTTqmtr...
    .....pqqq....` }),
  down: mk({ pivot: [7, 7], d: [0.72, 0.68], w: 15.5, px: `
    .....rsSSs.....
    ...qrsssSSSs...
    ..qrtTmmtTmsS..
    .qrmTTKKTTKmsS.
    .qtTKTKKKuKtTsS
    qrTTTKKoooKTTTs
    qrmuKKooMooKuTs
    pqKKKoMMMMoKKrs
    pqtTKooMMMoKmrs
    .pTTTKooMooKtTs
    .pquuKKoooKtTTr
    ..pqmtKKKKKuTr.
    ...pqTTKtTKrr..
    ....pqTTuTrr...
    ......ppqqr....` }),
  up: mk({ pivot: [7, 7], d: [0.66, -0.75], w: 15.5, px: `
    ......rsSSs....
    ....qrssSSSSs..
    ...qrTTmtTmsSS.
    ..qrmTTKTTKmsS.
    .qrtTuKKKuKtTsS
    .qrTTTKooooKTTs
    .pqTuKooMMooKus
    pqrKKoMMMMoKKms
    pqrmKooMMooKtTr
    pqtTTKoooKKtTTr
    .puTTtKKKKKuTr.
    .pqquTTKtTKmr..
    ..ppqTTuTTqr...
    ....ppquqq.....
    ......pp.......` }),
  wide: mk({ pivot: [7, 10], d: [1, 0], w: 18.5, px: `
    .....rsSSSs....
    ...qrsssssSSs..
    ..qrtTTmmtTTsS.
    .qrmuTTKmTTuKsS
    .qrKKTTKKTuKKrS
    qrmKKuTKKKKKtTs
    qtTKKKKooKKtTTs
    ptTTTKooooKuTTs
    puTTuKoMMooKKus
    pqKKKoMMMMoKKms
    pqKKooMnnMooKrs
    pqmKKoMMMMoKKms
    ptTTKooMMooKtTs
    ptTTTKooooKtTTs
    puTTuKKooKKuTTr
    .quKKKKKKKKKuTr
    .pqmKtTKKKtKKr.
    ..pqmTTKKTTmrr.
    ...pqTTtmTTrr..
    ....pquuqtqr...
    ......ppqqq....` }),
  shut: mk({ pivot: [3, 5], d: [1, 0], w: 11, px: `
    ..qrrs.
    .qrmrss
    qrqrmrs
    qmrrqmr
    prqmmrs
    pmrmKmr
    pqmKmrs
    prrqmmr
    pqmrqrr
    .pqrmr.
    ..pqq..` }),
};
const dirOf = (kind) => (kind === 'dback' ? [-MOUTH.down.d[0], MOUTH.down.d[1]] : MOUTH[kind].d);
// the neck run on into the flare behind a mouth of that kind
const flared = (S, kind) => { const M = MOUTH[kind === 'dback' ? 'down' : kind], d = dirOf(kind), e = S[S.length - 1], w = e[2]; return [...S, ...[[2.6, 0.26], [5, 0.62], [7, 0.94]].map(([k, t]) => [e[0] + d[0] * k, e[1] + d[1] * k, lerp(w, M.w, t)])]; };
// the hat: a wide felt brim that the water has pulled down, a dented crown, the band gone green. Worn, it is tipped
// back on the crest of the neck, its front brim to the sky; level, when the head stoops or is not there to wear it
const HAT = {
  tip: mk({ pivot: [12, 13], plume: [4, 7], px: `
    ....3444.................
    ..233455543..............
    .12334576543.............
    .122334556554.........55.
    .1122334455554......45566
    .1112233445BDE.....344556
    ..112233BDDEFG....3344551
    ..1ABBDDEEDEFE..23344511.
    ...ABDBDEEFDB..23344511..
    ....ABDDDBB1223344511....
    ..12211112223344451......
    .123333333333444511......
    1233444444444451.........
    122333333333311..........
    01122222222111...........
    .00111111100.............` }),
  level: mk({ pivot: [12, 9], plume: [7, 5], px: `
    ...........344...........
    .......23445653..........
    ......1234457653.........
    .....12233445554.........
    .....11222333455......56.
    .....BDDEDEFEDFGE...4456.
    ....1ABDBDEEDBDEF.34455..
    .12222111AABBDD333455....
    1233333322211223344455...
    122334444444444444444....
    .111222222333333333......
    .00.11111112222211.......
    ..0....000000............` }),
};
// the ruff: two tiers of pleats, soaked, down at the back
const RUFF = mk({ pivot: [10, 4], px: `
  ....vV.vVV.vVV.vV..
  .vVwvVVwvVVwvVVwvV.
  wvVwyvVwywVwywVyvwV
  wvyzwvyzwvyzwvyzwvv
  xwyzywwzywwzywwzyww
  .xxyzxwyzxwyzxwyzx.
  ...yxxy.yxxy.yxxy..` });
// ... and slipped off one shoulder, when there is nobody under it to wear it straight
const RUFFS = mk({ pivot: [10, 4], px: `
  ..............vV.v.
  ..........vVV.VVwvV
  ......vVV.VVwvwVywV
  ..vV..VVwvwVywvyzwv
  .vVwVVwVywvyzwwzyww
  wvVywVvyzwwzywwyxz.
  wvyzwvwzywwyxz.xy..
  xwyzywwyxz.xyy.....
  .xxyzx.xyy.........
  ...yxxy............` });
// a boot thrown down on its back, toe in the air; and one that has gone over on its instep
const FELL = {
  back: mk({ pivot: [7, 11], px: `
    ...YXX..........
    ..PXWWX.........
    .RPWUWWX........
    RQPWUUWX....XY..
    RQPXUUWX...WWWX.
    RQPXRUUWXXWWPPWX
    KRPWRUUWWWUUPPUW
    .KPGFRUUUUURPPUW
    RRPFGRRRUURRPPRU
    RQPDERRRRRQRPPRU
    RQPPQQQQQQQQPPQR
    QQ...QQQQQ..QQQ.` }),
  over: mk({ pivot: [7, 13], px: `
    ...XYX..........
    .WWWPPWX........
    WWPPPPUWX.......
    WUPPPPUWWX......
    .RUPPRUUWX......
    ..RRRRUUWX......
    ...QRRUUWX......
    ...QRRUUWWX.....
    ...QRRRUUWWWX...
    ..GGFRRRUUUWWXY.
    .GF.DERRRRUUUWWX
    ...PUUUUUWWWWWWX
    ...RRR.KRRRRRRRR
    ...RQQ..QQQQQQR.` }),
};
// the hand that let go of the hat: flat on the floor, palm down; and the cuff it lies in, on its edge
const GLOVEF = mk({ pivot: [9, 4], px: `
  .....kkl..
  ..kkjkkkl.
  .jjkijkkkl
  jihjihijjk
  hh.hh.hhhh` }), CUFFF = mk({ pivot: [0, 5], px: `
  .vV.
  vVvV
  wvVv
  xwvw
  yxwx
  .yx.` });
// the rear hand in its glove: open, fingers up (at the brim of his hat, or flung out); pivot: the wrist
const GLOVE = mk({ pivot: [5, 11], px: `
  ....k......
  .j..kl.l...
  .jk.kl.kl..
  .ijkjl.kl..
  ..ijkkjkl.l
  ..iijkkkl.k
  ..iijjkkkkl
  ..hijjkkkk.
  ..hiijkkj..
  ...hijkk...
  ..hiijkkl..
  ..hijjkkll.` });
// ... en garde: the wrist high and the hand let droop from it, as he was taught
const GLOVED = mk({ pivot: [8, 8], px: `
  .....jkl...
  ...jkkkll..
  ..ijkkkkkl.
  .ijkkijkkl.
  .ijk.ijkkk.
  ij.ij.hjkk.
  ij.ij..hjk.
  i..i...hijk
  ......hhijk` });
// ... thrown down and back behind the lunge
const GLOVET = mk({ pivot: [8, 0], px: `
  ......hjkl
  .....hijkk
  ...hijjkk.
  ..ijjkjk..
  .ijkijk...
  ijk.ij....
  ij.ij.....
  i..i......` });
// ... and hanging off an empty sleeve, still holding the hat it took off by the brim; pivot: the wrist
const GLOVEH = mk({ pivot: [4, 0], px: `
  .hijkkl.
  .hijjkkl
  hhijkkkl
  hijkjkkl
  hiijijkk
  .hihijk.
  ..h.hi..` });
// the basket hilt, and the red flesh that has gone through its bars and round the wrist; the blade leaves at `out`
const HILT = mk({ pivot: [2, 5], out: [12, 5], px: `
  .......GI....
  ......FGE....
  ...GGGEF.....
  .Z+*EFGGFG...
  Z+**rDrGFEGG.
  C+*+sDrEGDFGI
  rZ++rrsEFEDGG
  srrZsrqDFGDF.
  .qsrqrrEFEFE.
  ..qErqDFEFE..
  ...EFFFEEE...
  .....DEED....` });
// ... turned to point its blade up, and down
const HILTU = mk({ pivot: [5, 11], out: [5, 0], px: `
  .....GI.....
  ....EFGE....
  .GI.EFGF.GI.
  .EFGFFGFGFE.
  ..EDFGFEDE..
  .DrE+*GrEFE.
  .EsZ+**rsFE.
  .DrsZ++srEF.
  .EFrsqrrsFE.
  ..EFrrsrFE..
  ...DFFFFE...
  ....sZ+r....
  ....rsZs....` });
const HILTD = mk({ pivot: [2, 1], out: [10, 9], px: `
  ..Z+*.......
  .rZ+**GI....
  rsrZ+*FGE...
  .rsrsGEDFG..
  ..rEqsrDEFG.
  ..GFEqrEDFF.
  ..EGFDEFEFE.
  ...EFGDFEFG.
  ....EFFFEFE.
  .....DEEFG..` });
// the hat, held down by the brim: the brim edge-on, the crown behind it. pivot: where the glove has it
const HATB = mk({ pivot: [13, 2], plume: [2, 9], px: `
  ............455.
  ..........344554
  .........2334554
  ..3445..BD13444.
  .344556.DE13334.
  2344555DEF12334.
  2334455DEE12334.
  1233444DDE012334
  .123344BDE012333
  ..112333BD012233
  ....1122B.012223
  ..........001223
  ...........00122
  .............00.` });
const FOOT = {
  side: mk({ pivot: [4, 1], px: `
    .QRUWX......
    .QRUWWX.....
    .QRRUWWXY...
    QQRRRUUWWX..
    QQQRRRUUUWXY
    PQQQQRRRRUUWX
    PP..PPPPPPPPP` }),
  toe: mk({ pivot: [3, 1], px: `
    ..QRUWX....
    .QRRUWWX...
    .QRRUUWWX..
    .QQRRRUUWX.
    ..QQRRRUUWX
    ...PQQRRUUW
    ....PQQRRUX
    ......PPQP.` }),
  heel: mk({ pivot: [5, 1], px: `
    ...QRUWX...XX
    ..QRUWWX.WXX.
    ..QRRUWWWXX..
    .QQRRUUWWX...
    .QQRRRUUW....
    .PQQRRRU.....
    .PPQQQP......` }),
  front: mk({ pivot: [4, 1], px: `
    .QRUWX..
    .QRUWXX.
    QQRUUWX.
    QRRUWXY.
    QRRUWWX.
    QQRRUUW.
    PQQRRUR.
    .PPPPPP.` }),
};

// the boots with nobody in them: the shaft folded down on itself
const SLACK = {
  side: mk({ pivot: [5, 11], px: `
    ..WWXXX.......
    .QUWWWXXX.....
    QQRUUWWWXW....
    PQQRRUUUWWR...
    .PPQQRRRRQQ...
    ..PPPQRUWQ....
    ..QQPPQRRUX...
    ..QRRQPPRUWX..
    .QQRRUUUWWXXY.
    .QQQRRRRUUWWXX
    PQQQQQQRRRRUUW
    PP..PPPPPPPPPP` }),
  front: mk({ pivot: [5, 11], px: `
    ..WWXX.....
    .QUWWXXX...
    QQRUUWWXXW.
    PQRRRUUWWR.
    .PQQRRRRQ..
    ..PPQRUWP..
    ..QQPQRRU..
    ..QRRQPUW..
    .QQRRUUWXY.
    .QRRRUUWWX.
    .PQQRRUUWR.
    ..PPPPPPPP.` }),
};

// ---------------------------------------------------------------- the clips
export const plan = {
  stride: 4,
  classes: { spring: 'heavy' },
  distances: { fence: 10, spring: 0 },
  clips(make, k, clips) {
    // the blade is out in front of him from key 4: held back five ticks longer and shown out for five fewer, so that it does
    // not stand through a man before it hurts him (the blow still lands on tick 31)
    clips.fence.frames[3].d = 17; clips.fence.frames[4].d = 3;
    // struck from the front: the blow turned on the forte of his blade (or, the leech out, let go by over an empty
    // collar), and the answer to it
    make('riposte', 14, [4, 3, 3, 16, 12, 2, 2, 2, 3, 9, 7, 5, 4, 4], (j) => ({ tip: j === 3 || j === 4, live: j >= 6 && j <= 8 ? 1 : 0, adv: [0, 0, 0, 0, 0, 2, 3, 3, 0, 0, 0, 0, 0, 0][j] }));
    make('await', 6, [9, 8, 9, 9, 8, 9], () => ({}), true);                          // nobody in the collar: he waits for it to come back
    make('catch', 7, [5, 5, 5, 4, 4, 4, 4], () => ({}));                             // ... and it has
    make('doff', 16, [4, 5, 6, 6, 5, 12, 10, 3, 4, 7, 8, 7, 6, 5, 5, 5], () => ({}));   // he takes off his hat to you, and it comes out
    make('bare', 10, [4, 5, 8, 5, 5, 5, 5, 6, 7, 17], (j) => ({ death: j / 9 }));    // struck down while it was away
  },
};
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3];
const TH = 15.5, SK = 14, ANK = 6, UA = 10, FA = 10, BLADE = 38;
const FF = 10, FB = -15;                                 // where its ankles stand
const catmull = (pts) => {
  const sm = []; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], a0 = pts[max(0, i - 1)], b1 = pts[min(pts.length - 1, i + 2)], n = max(2, Math.ceil(len(sub(b, a)))); for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; sm.push(a.map((_, q) => 0.5 * (2 * a[q] + (b[q] - a0[q]) * t + (2 * a0[q] - 5 * a[q] + 4 * b[q] - b1[q]) * t2 + (3 * a[q] - a0[q] - 3 * b[q] + b1[q]) * t3))); } }
  sm.push(pts[pts.length - 1]); return sm;
};
// two of its bodies (lists of [x, y, width]) blended, point by point along their length
const blend = (A, B, t) => { const at1 = (P, u) => { const x = u * (P.length - 1), i = min(P.length - 2, floor(x)); return P[i].map((v, q) => lerp(v, P[i + 1][q], x - i)); }, n = max(A.length, B.length); return Array.from({ length: n }, (_, i) => { const a = at1(A, i / (n - 1)), b = at1(B, i / (n - 1)); return a.map((v, q) => lerp(v, b[q], t)); }); };
const pick = (T, j) => Object.fromEntries(Object.entries(T).map(([k, v]) => [k, v[min(j, v.length - 1)]]));

// ---------------------------------------------------------------- the fencer, key by key
// the neck between the ruff and the mouth, from the middle of the ruff: [x, y, width]
const NK = {
  idle: [[0, -2, 11], [-4, -8, 11.5], [-3, -16, 11.5], [4, -18, 11], [12, -11, 10.5]],
  back: [[0, -2, 11], [-5, -8, 12], [-7, -16, 12], [-2, -22, 11.5], [5, -17, 10.5]],                // drawn back behind the blade
  hide: [[0, -2, 11.5], [-6, -7, 12.5], [-10, -15, 12.5], [-6, -21, 12], [1, -17, 11]],            // ... and further, to strike with it
  lean: [[0, -2, 11], [-1, -8, 11.5], [4, -15, 11.5], [12, -15, 11], [19, -9, 10.5]],               // half a beat ahead of the sword
  crane: [[0, -2, 11], [0, -9, 11.5], [6, -15, 11], [15, -14, 10.5], [23, -9, 10]],
  rear: [[0, -2, 12], [-7, -8, 14], [-12, -19, 14], [-7, -30, 13], [2, -30, 11.5]],                 // latch: reared, high and back
  rear2: [[0, -2, 12.5], [-8, -6, 14.5], [-15, -16, 14.5], [-11, -28, 13], [-1, -31, 11.5]],
  shoot: [[0, -2, 11], [3, -9, 11], [13, -13, 10], [24, -10, 10]],
  bite: [[0, -2, 11], [5, -7, 9.5], [18, -9, 7], [32, -7, 7], [43, -4, 9.5]],
  suck: [[0, -2, 11], [6, -6, 9], [18, -5, 8], [32, -4, 8.5], [43, -3, 9.5]],
  drink: [[0, -2, 11], [6, -7, 9], [16, -8, 12], [28, -6, 8], [39, -4, 9]],
  gorge: [[0, -2, 11], [3, -9, 14], [11, -13, 11.5], [20, -11, 10], [27, -7, 10]],
  coil: [[0, -2, 11], [-1, -15, 12], [-12, -29, 12], [-25, -30, 11], [-34, -19, 10.5]],             // whip: thrown out behind him over the bow
  coil2: [[0, -2, 11], [-3, -14, 12], [-16, -26, 12], [-30, -25, 11], [-38, -12, 10.5]],
  over: [[0, -2, 11], [-3, -16, 11.5], [-6, -32, 11], [2, -45, 10.5], [14, -47, 10]],
  lash1: [[0, -2, 11], [5, -13, 10], [19, -20, 8], [36, -19, 7], [52, -11, 9]],
  lash2: [[0, -2, 11], [13, -11, 9], [36, -14, 7], [59, -8, 7], [77, 0, 9]],
  lash3: [[0, -2, 11], [15, -5, 9], [36, 5, 7.5], [56, 23, 7.5], [68, 33, 9]],
  slack: [[0, -2, 11], [13, -6, 10], [28, 4, 9], [42, 20, 9], [52, 32, 9.5]],
  squat: [[0, -1, 14], [-6, -4, 17], [-4, -10, 17], [5, -8, 14]],                                   // spring: pressed down into the ruff
  squat2: [[0, 0, 15], [-7, -2, 18.5], [-4, -7, 18.5], [5, -5, 15]],
  pop: [[0, -2, 10], [0, -11, 9.5], [7, -19, 10], [17, -21, 10.5]],
  whipl: [[0, -2, 11], [-6, -6, 11.5], [-13, -13, 11.5], [-15, -22, 11]],                            // struck: snapped back
  stiff: [[0, -2, 11], [-2, -12, 11.5], [-2, -24, 11.5], [1, -34, 10.5]],
  waver: [[0, -2, 11], [-3, -12, 11.5], [1, -24, 11.5], [11, -28, 11], [19, -22, 10.5]],
  flop: [[0, -2, 11], [6, -9, 11], [17, -6, 11], [22, 8, 11], [25, 22, 10.5]],
  swell: [[0, -2, 14], [-5, -10, 16.5], [-4, -23, 16], [6, -29, 14], [16, -23, 12]],
};
const EASY = { hx: -3, hy: -28, lean: 1, br: 0, sword: [15, 3], blade: 97, off: [-13, -9], hand: 'open', fF: [FF, 0], fB: [FB, 0], neck: NK.idle, sway: [0, 0], mouth: 'level', hat: [-4, -20], hatK: 'tip', plume: 0 };
const r = (v, n) => Array(n).fill(v);
// she comes out of his collar like a wet stocking, and lies where she fell
const FALLEN = [[[-2, -52, 9], [6, -50, 10], [15, -38, 10.5], [21, -20, 10.5], [32, -7, 10.5], [45, -6, 10]], [[13, -15, 6], [17, -7, 9.5], [27, -6, 10.5], [38, -6, 10.5], [48, -6, 10]], [[13, -6, 5], [19, -5, 9.5], [29, -5.5, 10.5], [40, -5.5, 10.5], [50, -6, 10]]];
const MOVES = {
  // the salute, by the book; en garde; the lunge, the back leg straight and its heel down; the recovery. The leech is
  // already there
  fence: {
    hx: [-5, -8, -10, -10, 0, 1, 2, 4, 4, 4, 2, -1, -2, -3], hy: [-30, -33, -34, -34, -24, -24, -23, -22, -22, -22, -24, -26, -27, -28], lean: [0, -2, -3, -4, 9, 10, 11, 13, 13, 12, 9, 5, 2, 1],
    sword: [[14, 1], [17, -2], [19, -3], [19, -4], [20, -1], [20, 0], [20, 1], [19, 1], [19, 1], [19, 3], [17, 4], [16, 4], [15, 3], [15, 3]], blade: [118, 150, 177, 180, 91, 91, 90, 90, 90, 86, 88, 94, 97, 97],
    off: [[-15, -3], [-12, 14], [-7, 18], [-7, 18], [-13, -10], [-15, -6], [-18, 7], [-16, 11], [-16, 11], [-16, 10], [-17, 3], [-14, -6], [-13, -9], [-13, -9]], hand: ['open', 'hang', 'hang', 'hang', 'open', 'open', 'trail', 'trail', 'trail', 'trail', 'trail', 'open', 'open', 'open'],
    fF: [[3, 4], [-4, 2], [-5, 0], [-5, 0], [12, 3, 'heel'], [13, 5, 'heel'], [24, 3, 'heel'], [22, 0], [20, 0], [20, 0], [17, 2, 'heel'], [12, 1], [10, 0], [10, 0]],
    fB: [...r([-15, 0], 5), [-18, 0], [-20, 0], [-23, 0], [-25, 0], [-25, 0], [-25, 0], [-21, 3], [-16, 1], [-15, 0]],
    neck: [NK.idle, NK.back, NK.back, NK.back, NK.crane, NK.crane, NK.lean, NK.crane, NK.crane, NK.lean, NK.lean, NK.idle, NK.idle, NK.idle], mouth: ['level', 'shut', 'shut', 'level', 'wide', 'wide', 'wide', 'wide', 'level', 'down', 'down', 'level', 'level', 'level'],
    hat: [[-4, -21], [-6, -22], [-8, -21], [-8, -21], [0, -19], [1, -20], [-2, -20], [0, -18], [2, -18], [2, -18], [0, -19], [-3, -20], [-4, -20], [-4, -20]], plume: [0, 1, 2, 0, -2, -1, 1, 3, 2, 1, 0, 0, 0, 0],
  },
  // it goes for you over his shoulder, and he is hauled along after it
  latch: {
    hx: [-4, -6, -8, -9, -10, -5, 1, 3, 3, 1, -1, -2, -3, -3], hy: [-28, -28, -29, -29, -28, -28, -26, -24, -24, -25, -26, -27, -28, -28], lean: [-3, -9, -14, -16, -18, 2, 20, 27, 25, 18, 10, 5, 2, 1],
    sword: [[14, 6], [12, 11], [9, 15], [8, 16], [7, 17], [9, 16], [10, 14], [7, 15], [8, 14], [11, 12], [13, 9], [15, 5], [15, 3], [15, 3]], blade: [88, 72, 64, 63, 63, 70, 86, 84, 80, 78, 84, 92, 97, 97],
    off: [[-13, -9], [-15, -9], [-13, -13], [-12, -15], [-12, -14], [-16, -6], [-18, 4], [-17, 8], [-17, 8], [-17, 6], [-16, -2], [-13, -8], [-13, -9], [-13, -9]], hand: ['open', 'up', 'up', 'up', 'up', 'up', 'trail', 'trail', 'trail', 'trail', 'open'],
    fF: [...r([10, 0], 5), [10, 0], [10, 0], [10, 0], [10, 0]], fB: [...r([-15, 0], 6), [-14, 0], [-14, 0], [-14, 0], [-15, 0]],
    neck: [NK.back, NK.back, NK.rear, NK.rear, NK.rear2, NK.shoot, NK.bite, NK.suck, NK.drink, NK.gorge, NK.lean, NK.idle, NK.idle, NK.idle], mouth: ['level', 'shut', 'wide', 'wide', 'wide', 'wide', 'wide', 'shut', 'shut', 'shut', 'shut', 'down', 'level', 'level'],
    hat: [[-8, -20], [-10, -20], [-15, -29], [-16, -29], [-20, -25], [-9, -27], [-9, -29], [-7, -24], [-4, -15], [-4, -14], [-3, -18], [-4, -20], [-4, -20], [-4, -20]], hatK: [...r('tip', 5), 'tip', 'level', 'level', 'level', 'level', 'tip'], plume: [0, 1, 2, 1, 2, 4, 4, -3, -3, 0, 1, 0],
  },
  // he makes you his bow, hat and all, and behind the bow it is drawn back like a whip; then it cracks
  whip: {
    hx: [-5, -8, -10, -12, -13, -10, -5, -2, -1, -2, -3, -4, -3, -3], hy: [-29, -27, -25, -24, -23, -25, -26, -25, -24, -25, -26, -27, -28, -28], lean: [6, 24, 46, 58, 62, 50, 36, 32, 34, 30, 22, 12, 4, 1],
    sword: [[13, 7], [4, 16], [-9, 15], [-15, 12], [-16, 10], [-15, 9], [-12, 11], [-9, 13], [-7, 15], [2, 17], [10, 13], [14, 7], [15, 3], [15, 3]], blade: [84, 66, -66, -80, -84, -86, -80, -74, -70, 66, 74, 86, 97, 97],
    off: [[-8, -17], [-10, -17], [-17, -5], [-17, -4], [-18, -5], [-17, -6], [-17, 0], [-16, 3], [-16, 4], [-15, -5], [-10, -17], [-8, -17], [-12, -12], [-13, -9]], hand: ['up', 'hat', 'hat', 'hat', 'hat', 'hat', 'hat', 'hat', 'hat', 'hat', 'hat', 'up', 'open', 'open'],
    fF: [[10, 0], [12, 0], [13, 0, 'heel'], [13, 0, 'heel'], [13, 0, 'heel'], [13, 0, 'heel'], [13, 0], [13, 0], [13, 0], [13, 0], [12, 2], [10, 0]], fB: [[-15, 0], [-17, 2], [-18, 0], [-18, 0], [-18, 0], [-18, 0], [-18, 0], [-18, 0], [-18, 0], [-18, 0], [-18, 0], [-16, 2], [-15, 0]],
    neck: [NK.idle, NK.stiff, blend(NK.stiff, NK.coil, 0.7), NK.coil, NK.coil2, NK.over, NK.lash1, NK.lash2, NK.lash3, NK.slack, NK.gorge, NK.idle, NK.idle, NK.idle], mouth: ['level', 'up', 'dback', 'dback', 'dback', 'up', 'wide', 'down', 'wide', 'shut', 'down', 'down', 'level', 'level'],
    hat: [[-4, -21], ...r(null, 10), [-4, -20], [-4, -20], [-4, -20]], plume: [1, 2, 3, 1, 2, 3, 1, -2, 0, 1, 2, 1],
  },
  // both hands to the sword and the sword to the floor; down it goes into the ruff like a cork, and out
  spring: {
    hx: [-4, -5, -6, -6, -6, -4, -6, -8, -8, -7, -5, -4, -4, -4], hy: [-27, -23, -20, -19, -18, -29, -32, -30, -29, -30, -31, -31, -31, -31], lean: [4, 10, 14, 16, 19, 4, -12, -16, -12, -7, -3, 0, 1, 1],
    sword: [[15, 5], [16, 8], [17, 8], [17, 8], [17, 8], [18, 6], [17, 3], [15, 6], [14, 9], [13, 13], [12, 15], [12, 16], [12, 16], [12, 16]], blade: [80, 64, 60, 59, 60, 68, 82, 74, 68, 64, 62, 61, 61, 61],
    off: [[-13, -8], [-15, 8], [-12, 12], [-12, 12], [-12, 13], [-18, -4], [-17, -9], [-15, -13], [-14, -14], [-17, -5], [-17, 4], [-14, 10], [-12, 12], [-12, 12]], hand: ['open', 'hang', 'hang', 'hang', 'hang', 'up', 'up', 'up', 'up', 'hat', 'hat', 'hat', 'hat', 'hat'],
    fF: [...r([10, 0], 6), [10, 0, 'heel'], [8, 2, 'heel'], [7, 0], [6, 0]], fB: [...r([-15, 0], 6), [-15, 0], [-15, 0], [-15, 0], [-14, 0]],
    neck: [NK.back, NK.squat, NK.squat, NK.squat, NK.squat2, NK.pop, null], mouth: ['level', 'level', 'level', 'level', 'wide', 'wide', 'wide'],
    hat: [[-6, -20], [-7, -16], [-7, -15], [-7, -15], [-7, -11], [-6, -30], [-8, -32], [-11, -31], [-14, -26], null, null, null, null, null], hatK: [...r('tip', 5), 'tip', 'level', 'level', 'tip'], plume: [0, -1, -2, -2, -3, -4, 3, 4, 3, 1, 0],
  },
  // quarte: the blow taken on the forte and carried by; the point brought round over his head; the answer, from above
  riposte: {
    hx: [-6, -7, -7, -8, -9, -4, 1, 3, 3, 3, 2, 0, -2, -3], hy: [-28, -29, -31, -32, -32, -28, -24, -22, -22, -22, -22, -24, -27, -28], lean: [-6, -8, -6, -6, -8, 6, 16, 20, 22, 24, 20, 12, 4, 1],
    sword: [[13, -7], [14, -10], [14, -14], [14, -15], [12, -17], [16, -11], [20, 0], [19, 4], [18, 8], [15, 12], [15, 12], [16, 8], [15, 4], [15, 3]], blade: [142, 160, 112, 72, 70, 76, 80, 76, 72, 66, 66, 78, 92, 97],
    off: [[-14, -8], [-13, -10], [-13, -10], [-13, -9], [-13, -8], [-15, -4], [-18, 7], [-16, 11], [-16, 11], [-14, 13], [-14, 13], [-17, 3], [-13, -7], [-13, -9]], hand: ['open', 'open', 'open', 'open', 'open', 'open', 'trail', 'trail', 'trail', 'trail', 'trail', 'open'],
    fF: [[10, 0], [10, 0], [9, 0], [7, 0, 'heel'], [7, 0, 'heel'], [12, 4, 'heel'], [21, 3, 'heel'], [19, 0], [19, 0], [19, 0], [19, 0], [15, 2], [10, 0], [10, 0]], fB: [...r([-15, 0], 5), [-17, 0], [-20, 0], [-23, 0], [-23, 0], [-23, 0], [-23, 0], [-23, 0], [-18, 2], [-15, 0]],
    neck: [NK.back, NK.back, NK.back, NK.back, NK.hide, NK.back, NK.crane, NK.crane, NK.crane, NK.crane, NK.lean, NK.idle, NK.idle, NK.idle], mouth: ['shut', 'shut', 'level', 'level', 'wide', 'wide', 'wide', 'wide', 'down', 'down', 'down', 'level', 'level', 'level'],
    hat: [[-10, -22], [-9, -23], [-8, -21], [-8, -21], [-11, -20], [-8, -21], [-1, -22], [1, -20], [3, -17], [3, -17], [1, -18], [-3, -20], [-4, -20], [-4, -20]], plume: [2, 1, 0, 0, -1, -2, 2, 3, 1, 0, 0, 0],
  },
  doff: {
    hx: [-5, -8, -9, -9, -10, -12, -12], hy: [-31, -35, -35, -35, -31, -25, -24], lean: [0, -2, -2, 0, 26, 54, 50],
    sword: [[14, 5], [9, 16], [9, 17], [9, 17], [-10, 14], [-14, 12], [-13, 13]], blade: [84, 64, 62, 62, -66, -80, -76],
    off: [[-13, -12], [-8, -17], [-10, -17], [-18, -8], [-19, 3], [-17, 7], [-16, 9]], hand: ['up', 'up', 'hat', 'hat', 'hat', 'hat', 'hat'],
    fF: [[4, 3], [-4, 0], [-4, 0], [-4, 0], [6, 2], [13, 0, 'heel'], [13, 0, 'heel']], fB: [[-15, 0], [-15, 0], [-15, 0], [-15, 0], [-15, 0], [-18, 0], [-18, 0]],
    neck: [NK.idle, NK.back, NK.idle, NK.lean, NK.lean, NK.idle, NK.swell], mouth: ['level', 'level', 'up', 'level', 'level', 'level', 'wide'], hat: [[-4, -20], [-8, -21], null, null, null, null, null], plume: [0, 1, 3, 2, 3, 1, -1],
  },
  // the leech dies first, long and slack; he straightens, relieved of it, and salutes (the rest is `puppet`)
  death: {
    hx: [-7, -8, -7, -6, -7, -8], hy: [-28, -30, -31, -31, -33, -32], lean: [-14, -10, -4, 4, -1, 2],
    sword: [[13, -4], [14, 4], [14, 8], [13, 11], [17, 3], [19, -2]], blade: [122, 104, 92, 82, 128, 172], off: [[-14, -14], [-13, -14], [-16, -6], [-17, 4], [-16, 8], [-13, 12]], hand: ['up', 'up', 'up', 'hat', 'hat', 'hat'],
    fF: [[10, 0, 'heel'], [9, 0], [8, 0], [8, 0], [6, 2], [5, 0]], fB: [[-15, 0], [-15, 0], [-15, 0], [-15, 0], [-14, 0], [-13, 0]],
    neck: [NK.whipl, NK.stiff, NK.waver, NK.flop, null], fallen: [0, 0, 0, 0, FALLEN[0], FALLEN[1]], mouth: ['up', 'up', 'level', 'down', 'shut'], hat: [[-14, -24], [-20, -28], [-22, -14], null], hatK: ['tip', 'level', 'tip'], plume: [3, 3, -2, 0, 1, 0],
  },
  bare: {
    hx: [-8, -8, -8, -8], hy: [-29, -32, -33, -30], lean: [-12, -4, -2, 6], sword: [[13, 6], [15, 8], [19, -3], [16, 8]], blade: [88, 100, 180, 104], off: [[-16, 0], [-15, 8], [-13, 12], [-14, 12]], hand: r('hat', 4),
    fF: [[7, 0, 'heel'], [6, 0], [5, 0], [5, 0]], fB: r([-13, 0], 4), neck: [null], mouth: ['shut'], hat: [null], plume: [2, 1, 0, 0],
  },
};
function poseOf(f) {
  const j = f.j, a = f.a, p = { ...EASY }; let up = 0, bob = 0;
  if (MOVES[f.name]) {
    Object.assign(p, pick(MOVES[f.name], j));
    if ((j === 3 || j === 4) && f.tip) bob = j === 4 ? 1 : 0;
  } else if (f.name === 'idle') {
    const s = sin(a), s2 = sin(a - 0.8), s3 = sin(a - 1.6);
    p.hy += R(s * 0.8); p.br = R(max(0, -s2)); p.sway = [sin(a + 0.4) * 2.8, cos(a + 0.4) * 1.3]; p.hat = [-4 + R(s3 * 0.8), -20 - R(s2 * 0.6)]; p.sword = [15 + R(s2 * 0.8), 3 + R(s3)]; p.blade = 97 + s2 * 3; p.off = [-13, -9 + R(s3)]; p.plume = sin(a - 2.4) * 1.2;
  } else if (f.walk) {
    // the advance, foot after foot and never crossed: hips down on the spread, up on the gather; the shoulders turn
    // against them; the leech has gone on ahead a key before, and the hat comes a key after
    const n = (j + 4) % 8, S4 = f.stride;
    p.fF = [11 + S4 * STEP[j], LIFT[j], ['', '', '', '', '', 'toe', 'toe', 'heel'][j]]; p.fB = [-15 + S4 * STEP[n], LIFT[n]];
    p.hy = -28 + [2, 1, 0, -1, -1, -1, 0, 1][j]; p.hx = -3 + [1, 0, 0, -1, -1, 0, 1, 1][j]; p.lean = 4 + [3, 2, 0, -2, -3, -2, 0, 2][j];
    p.sword = [15 + [1, 1, 0, -1, -2, -1, 0, 1][j], 3 + [1, 0, -1, -1, 0, 0, 1, 1][j]]; p.blade = 97 + [-2, -1, 1, 3, 2, 0, -1, -2][j]; p.off = [-13 + [-1, 0, 1, 1, 1, 0, -1, -1][j], -9 + [2, 2, 1, -1, -1, -1, 0, 1][j]];
    p.neck = blend(NK.idle, j > 1 && j < 6 ? NK.back : NK.lean, [0.3, 0, 0.35, 0.6, 0.45, 0.1, 0.35, 0.6][j]); const hq = [2, 0, -2, -4, -3, -1, 1, 3][j]; p.hat = [-4 + hq, -20 + [0, 1, 0, -1, -1, 0, 1, 0][j]]; p.plume = [-1, 0, 2, 2, 1, -1, -2, -2][j]; p.mouth = j === 6 || j === 7 ? 'down' : 'level';
  } else if (f.name === 'hurt') {
    const K = (v) => v[j];
    p.hx = K([-5, -8, -8, -5, -4]); p.hy = K([-28, -27, -27, -28, -28]); p.lean = K([-10, -17, -13, -5, 0]); p.sword = K([[14, -2], [11, -9], [12, -6], [14, 1], [15, 3]]); p.blade = K([112, 136, 126, 106, 98]); p.off = K([[-15, -10], [-11, -16], [-13, -13], [-13, -8], [-13, -9]]); p.hand = K(['up', 'up', 'up', 'open', 'open']);
    p.neck = K([blend(NK.idle, NK.whipl, 0.6), NK.whipl, blend(NK.whipl, NK.back, 0.4), NK.back, NK.idle]); p.mouth = K(['up', 'up', 'up', 'shut', 'level']); p.hat = K([[-10, -23], [-16, -31], [-17, -31], [-10, -22], [-5, -20]]); p.hatK = K(['tip', 'level', 'level', 'tip', 'tip']); p.fF = K([[10, 0], [10, 0, 'heel'], [10, 0, 'heel'], [10, 0], [10, 0]]); p.plume = K([2, 3, -1, -2, 0]);
  } else if (f.name === 'dodge') {
    // the retreat: sprung off the front foot, both off the floor, down on the back one and en garde again
    const K = (v) => v[j];
    p.hx = K([-3, -5, -8, -8, -7, -6, -6, -4]); p.hy = K([-25, -26, -32, -35, -35, -31, -25, -27]); p.lean = K([5, 0, -6, -9, -8, -2, 7, 2]); p.fF = K([[10, 0], [10, 0], [6, 5, 'toe'], [2, 9, 'toe'], [2, 9, 'toe'], [6, 5, 'heel'], [10, 0], [10, 0]]); p.fB = K([[-15, 0], [-15, 0], [-17, 3], [-17, 8], [-17, 8], [-16, 4], [-15, 0], [-15, 0]]);
    p.sword = K([[14, 4], [15, 3], [16, -1], [17, -2], [17, -1], [16, 2], [14, 5], [15, 3]]); p.blade = K([97, 100, 108, 110, 108, 100, 90, 96]); p.off = K([[-13, -7], [-13, -9], [-12, -13], [-11, -14], [-11, -14], [-13, -10], [-14, -6], [-13, -9]]);
    p.neck = K([NK.back, NK.idle, NK.lean, NK.lean, NK.idle, NK.back, NK.back, NK.idle]); p.mouth = K(['shut', 'shut', 'level', 'level', 'level', 'level', 'down', 'level']); p.hat = K([[-8, -20], [-4, -20], [0, -22], [1, -24], [-2, -25], [-7, -25], [-9, -19], [-4, -20]]); p.plume = K([0, -1, -3, -4, -3, 1, 3, 1]);
  } else if (f.name === 'await') {
    // headless, the hat held out for it, leaning on his sword and perfectly patient
    const s = sin(a), q = [0, 0, 1, 1, 0, -1][j];
    Object.assign(p, { hx: -4, hy: -31 + R(s * 0.6), lean: 1 + q * 2, sword: [12 - q, 16 - R(s * 0.6)], blade: 61, off: [-12 - q, 12 - q], hand: 'hat', fF: [6, 0], fB: [-14, 0], neck: null, hat: null, plume: s });
  } else if (f.name === 'catch') {
    const K = (v) => v[j];
    p.hx = K([-5, -6, -6, -5, -4, -3, -3]); p.hy = K([-30, -30, -28, -26, -27, -28, -28]); p.lean = K([6, 2, -6, -8, -2, 1, 1]); p.sword = K([[13, 15], [14, 12], [15, 8], [15, 5], [15, 4], [15, 3], [15, 3]]); p.blade = K([62, 70, 82, 92, 98, 97, 97]);
    p.off = K([[-12, 12], [-15, 8], [-17, 2], [-10, -16], [-9, -17], [-11, -14], [-13, -9]]); p.hand = K(['hat', 'hat', 'hat', 'hat', 'up', 'open', 'open']); p.fF = K([[6, 0], [6, 0], [7, 2], [10, 0], [10, 0], [10, 0], [10, 0]]);
    p.neck = K([null, null, NK.squat, NK.pop, NK.back, NK.idle, NK.idle]); p.mouth = K(['shut', 'shut', 'up', 'up', 'level', 'level', 'level']); p.hat = K([null, null, null, null, [-9, -20], [-4, -21], [-4, -20]]); p.climb = K([[[30, -5, 9], [18, -6, 10], [11, -12, 11], [9, -22, 10.5], [8, -31, 10]], [[13, -14, 9], [10, -26, 11], [8, -36, 11], [4, -46, 10.5], [2, -54, 10]], null, null, null, null, null]);
  }
  p.hy += bob; if (bob && f.name !== 'spring') p.fix = 1;
  return p;
}

// ---------------------------------------------------------------- the skeleton of the fencer
function solve(p) {
  const hip = [p.hx, p.hy], ax = dir(180 - p.lean), ac = dir(90 - p.lean), up = (s, t) => add(add(hip, ax, s), ac, t);
  const sF = at(up(17, 6), 0, -p.br), sB = at(up(18, -6), 0, -p.br), neck = at(up(20, 0), 0, -p.br);
  const wF = add(sF, p.sword), eF = ikp(sF, wF, UA, FA, p.sword[0] < -4 ? -1 : 1), wB = add(sB, p.off), eB = ikp(sB, wB, UA, FA, p.off[1] > 9 || p.off[1] < -3 ? -1 : 1);
  const leg = (h, [x, lift], bend) => { const an = [x, -ANK - lift], q = ikp(h, an, TH, SK, bend); return { h, k: q.mid, a: q.end }; };
  return { hip, up, sF, sB, neck, aF: { s: sF, e: eF.mid, w: eF.end }, aB: { s: sB, e: eB.mid, w: eB.end }, lF: leg(at(hip, 3, 1), p.fF, -1), lB: leg(at(hip, -3, 1), p.fB, 1) };
}

// ---------------------------------------------------------------- the leech's body
// a length of it along world points [x, y, width]: rings `pitch` px long, each with a dark crease before it, a wet
// light on its crown, a broken ember stripe down its flank and a paler belly on side `belly` (+1 / -1 across the line)
function worm(st, L, pts, o = {}) {
  const sm = catmull(pts), pitch = o.pitch ?? 4, off = o.off ?? 0, bs = o.belly ?? 1; let u = 0; const W = sm.map((q, i) => { if (i) u += len(sub(q, sm[i - 1])); const fr = (((u + off) % pitch) + pitch) % pitch; return q[2] - (fr < 1.1 ? 2 : 0); }), dk = o.dark || 0;
  const tot = u;
  ribbon(L, sm.map((q) => st.P(q)), W, (s, u, x, y, nx, ny) => {
    if (o.cut && u > tot - 0.02) return 0;                                                   // (the mouth is flat across the end of the flare)
    const fr = (((u + off + s * s * 1.3) % pitch) + pitch) % pitch, k = s * bs, v = (nx * LIGHT[0] + ny * LIGHT[1]) * s + Math.sqrt(max(0, 1 - s * s)) * LIGHT[2] - dk;
    if (k > 0.56) { if (fr < 1) return BEL[0]; return BEL[clamp(floor(0.8 + v * 3.2), 0, 3)]; }
    if (fr < 1) return v > 0.7 ? LCH[2] : LCH[v > 0.25 ? 1 : 0];
    if (!o.plain && k > -0.12 && k < 0.2 && fr > 1.4 && fr < pitch - 0.4) return v > 0.62 ? EM[2] : v > 0.3 ? EM[1] : EM[0];
    if (v > 0.9 && fr >= 1 && fr < 2.4 && !o.dull) return GLINT;
    return LCH[clamp(floor(0.7 + v * 4.6), 1, 5)];
  }, { flat: false });
}
// the mouth at the end of it, `kind` as the grids name it ('dback': stooped and facing behind); returns the throat and the lip a string hangs from
function mouth(st, q, kind) {
  const flip = kind === 'dback', M = MOUTH[flip ? 'down' : kind], d = dirOf(kind), c = [R(q[0] + d[0] * 7.4), R(q[1] + d[1] * 7.4)];
  st.part((L) => st.stamp(L, M.img, M.pivot, c, flip));
  return { maw: c, lip: at(c, 0, M.img.h - M.pivot[1] - 1), tip: at(c, M.img.w - M.pivot[0] - 1, 0) };
}

// ---------------------------------------------------------------- the parts of the suit
// a paned sleeve or leg of the hose: strips of cloth down its length with the red lining showing between them. `cold`:
// the moon down its lit edge
const chill = (d, v, t = 0.76) => (d < 1.4 && v > t ? { c: v > 0.95 ? COLD[2] : COLD[1] } : null);
function paned(st, L, a, b, w0, w1, Rp, o = {}) {
  const A = st.P(a), B = st.P(b), J = joint(A, angOf(A, B), 3), n = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const gaps = o.gaps || [-2.6, 1.4], hot = o.cold ? 1 : 0;
  return st.limb(L, a, b, w0, w1, Rp, { belly: 0.26, at: 0.42, bevel: 2.4, base: 0.5, contrast: 0.56, ...o, fn: (x, y, v, d) => {
    const [s, t] = J.st(x, y), e = sin(clamp(s / n, 0, 1) * PI), q = t / (0.55 + e * 0.5);
    if (o.cold && s > 1) { const c = chill(d, v, o.cold === 2 ? 0.66 : 0.76); if (c) return c; }
    if (s > 2 && s < n - 2) for (const g of gaps) { const d = q - g; if (abs(d) < 0.62 + hot * 0.25) return { c: (o.red || RED)[v > 0.6 - hot * 0.2 ? 3 : v > 0.38 - hot * 0.2 ? 2 : 1] }; if (d >= 0.62 && d < 1.5) return v - 0.2; }
    if (o.sag && s > n - 3.4) return v - 0.16;
    return v;
  } });
}
const sleeve = (st, L, e, w, base) => st.limb(L, e, w, 3.4, 2.6, CL, { belly: 0.2, bevel: 2.2, base, contrast: 0.6, fn: (x, y, v, d) => chill(d, v) || v });
function boot(st, L, k, a, foot, o = {}) {
  const Rp = o.far ? dim(LT, 1) : LT, top = mix(k, a, 0.16);
  st.stamp(L, FOOT[foot].img, FOOT[foot].pivot, a);
  st.limb(L, top, at(a, 0, 1), 3.2, 2.3, Rp, { belly: 0.12, bevel: 2.2, base: 0.44, contrast: 0.62, fn: (x, y, v) => { const J = joint(st.P(top), angOf(st.P(top), st.P(a)), 3), [s, t] = J.st(x, y); const c = s + t * 0.7; return (abs(c - 6) < 0.6 || (abs(c - 9.4) < 0.6 && t > -0.5)) ? v - 0.26 : v; } });
  // wet light down the shin, a spur strap over the instep
  const Js = joint(st.P(top), angOf(st.P(top), st.P(a)), 3), n = len(sub(a, top)), lt = Js.n[0] * LIGHT[0] + Js.n[1] * LIGHT[1] > 0 ? 1 : -1;
  for (let i = 0; i < 4; i++) { const [x, y] = Js.at(n * 0.42 + i, 1.7 * lt).map(R); if (L.a(x, y)) L.px(x, y, i === 1 ? EL.horn[3] : Rp[5]); }
  const [ax, ay] = st.P(a).map(R); if (foot !== 'front') { L.rect(ax - 3, ay, 7, 1, Rp[1]); L.px(ax + 1, ay, BR[5]); L.px(ax - 4, ay, BR[4]); L.px(ax - 5, ay - 1, BR[5]); L.px(ax - 5, ay + 1, BR[3]); } else { L.rect(ax - 2, ay, 6, 1, Rp[1]); L.px(ax + 1, ay, BR[4]); }
  // the bucket top: a wide funnel of wet hide, its mouth dark, its lip bright, a fold's shadow under it
  const J = joint(st.P(mix(k, a, 0.02)), angOf(st.P(k), st.P(a)), 3);
  sculpt(L, J.pts([[-1, -4.4], [0.6, 5], [5.4, 3.6], [6.4, 0], [5.6, -3.4]]), Rp, { bevel: 1.8, base: 0.6, contrast: 0.56 });
  for (let t = -3; t <= 3; t++) { const [x, y] = J.at(6.6 - abs(t) * 0.25, t).map(R); if (L.a(x, y)) L.px(x, y, Rp[0]); }
  L.line(...J.at(-0.4, -3.6), ...J.at(1, 4.2), Rp[5]); L.line(...J.at(-1.4, -3), ...J.at(-0.2, 3.4), Rp[0]);
}

function torso(st, sk, p) {
  const J = joint(st.P(sk.hip), 180 - p.lean, 3), b = p.br;
  st.part((L) => {
    // the skirt of the doublet: tabs, each with its lining turned out at the corner
    for (const [t0, t1, d] of [[-6.8, -3, 5], [-3.4, 0.2, 6], [-0.2, 3.6, 6.4], [3.2, 7, 5]]) {
      const m = sculpt(L, J.pts([[2.4, t0 + 1], [2.4, t1 - 0.4], [-d, t1 + 0.6], [-d - 0.8, (t0 + t1) / 2], [-d + 0.8, t0 - 0.6]]), CL, { bevel: 2, base: 0.46, contrast: 0.56 });
      for (let s = -d - 1; s < -d + 2; s++) for (let t = t0 - 1; t <= t1 + 1; t += 0.5) { const [x, y] = J.at(s, t).map(R); if (m.a(x, y) && !m.a(x, y + 1)) L.px(x, y, RED[2]); }
    }
    const hwB = (s) => -(4.8 + 2.8 * clamp(s / 13, 0, 1) ** 1.3), hwF = (s) => 5.4 + 2.6 * sin(clamp((s + 2) / 22, 0, 1) * PI);
    const M = sculpt(L, J.pts([[0, -4.8], [6, -5.6], [13, -7.6], [17 + b, -8], [19.6 + b, -5.6], [20.4 + b, 0], [19 + b, 5], [16 + b, 7], [11, 7.6], [5, 7.2], [1, 6], [-1.4, 3]]), CL, { bevel: 3.6, base: 0.54, contrast: 0.56, dome: 0.2, fn: (x, y, v, d) => chill(d, v) || v });
    // the slashes: two long leaf-shaped cuts that follow the swell of the chest, the red lining bellying out of each
    const cut = (s0, s1, fr, w) => { for (let s = s0; s <= s1; s += 0.5) { const e = sin(((s - s0) / (s1 - s0)) * PI), t = lerp(hwB(s), hwF(s), fr), h = w * e; for (let q = -h - 1; q <= h + 1; q += 0.5) { const [x, y] = J.at(s + (s > 8 ? b : 0), t + q).map(R); if (!M.a(x, y)) continue; L.px(x, y, q < -h ? CL[0] : q > h ? CL[5] : q > h * 0.35 ? RED[4] : s < s0 + 2 ? RED[2] : RED[3]); } } };
    cut(4, 16, 0.18, 1); cut(3, 17, 0.45, 1.3);
    // the opening: a line of buttons down the peak of it
    for (let s = 1; s < 19 + b; s++) { const [x, y] = J.at(s, lerp(hwB(s), hwF(s), 0.72)).map(R); if (M.a(x, y)) { L.px(x - 1, y, CL[1]); L.px(x, y, s % 3 === 1 ? BR[5] : s % 3 === 2 ? BR[3] : CL[1]); } }
    // the sword belt
    for (let t = -6; t < 7; t++) { const [x, y] = J.at(1.4 - abs(t) * 0.05, t).map(R); L.px(x, y, LT[t > 3 ? 5 : t > -3 ? 4 : 3]); L.px(x, y + 1, LT[2]); L.px(x, y + 2, LT[1]); }
    const q = J.at(1.4, 3.6).map(R); L.rect(q[0] - 1, q[1] - 1, 4, 4, BR[4]); L.rect(q[0], q[1], 2, 2, BR[1]); L.px(q[0] + 2, q[1] - 1, BR[6]);
  }, { sep: CL[0] });
}
// the shoulder wing: a roll of cloth over the head of the sleeve, one slash in it, the moon along its top
function wing(st, c, sg) {
  st.part((L) => { const P = st.P(c); const m = sculpt(L, (M) => M.ellipse(P[0], P[1], 4.6, 3.6, 0xffffffff), CL, { bevel: 2.4, base: 0.56, contrast: 0.56, dome: 0.2, fn: (x, y, v, d) => chill(d, v) || v }); for (let i = -1; i < 3; i++) { const x = R(P[0] - 0.6 + sg * abs(i) * 0.3), y = R(P[1] + i); if (m.a(x, y)) { L.px(x, y, RED[i < 1 ? 4 : 3]); L.px(x + 1, y, RED[3]); } } }, { sep: CL[0] });
}
const FRILL = mk({ pivot: [3, 2], px: `
  ..vVv.
  .wVVvV.
  wvVwVvw
  xwvxvwx
  .xwyxw.
  ..x.x..` });
const lace = (st, L, w) => st.stamp(L, FRILL.img, FRILL.pivot, w);

// the rapier: two pixels of steel that taper to one, the light along its upper edge
function rapier(st, L, o, deg, n) {
  const u = dir(deg), A = st.P(o); let prev = null;
  for (let i = 0; i <= n; i++) { const x = R(A[0] + u[0] * i), y = R(A[1] + u[1] * i); if (prev && prev[0] === x && prev[1] === y) continue; prev = [x, y]; const xm = abs(u[0]) >= abs(u[1]);
    L.px(x, y, i > n - 3 ? ST[7] : i % 11 < 4 ? ST[7] : ST[6]); if (i < n * 0.72) L.px(xm ? x : x - 1, xm ? y + 1 : y, i < n * 0.4 ? ST[4] : ST[3]); }
  return add(o, u, n);
}
// the hilt that suits the way the blade points; `out`: where the steel leaves it
function hiltAt(w, deg) {
  const back = deg < -30 || deg > 235, H = back ? HILT : deg > 124 ? HILTU : deg < 60 ? HILTD : HILT, sg = back ? -1 : 1;
  return { H, back, out: at(w, sg * (H.out[0] - H.pivot[0]), H.out[1] - H.pivot[1]) };
}
// the thrust: the steel's own streak, from where the point was to where it is
const streak = (st, tip, deg, n, w) => st.part((L) => { const u = dir(deg), P = [1, 0.66, 0.33, 0].map((k) => st.P(at(add(tip, u, -n * k), 0, 0.5))); smear(L, P, w, STEEL, { side: -1, hard: true }); });

// ---------------------------------------------------------------- the hat's plume: a wet feather, broken at the quill
// the quill and the first sweep of it are painted; the drowned end is runtime cloth. returns where that hangs
function plume(st, L, q, lag) {
  const C = [[1, 0, 2], [-3, -4, 5], [-8, -6 + lag * 0.4, 6.6], [-14, -5 + lag * 0.8, 6.8], [-18.5, -1 + lag * 1.1, 5.8], [-20.6, 4 + lag * 1.2, 4.6]].map(([x, y, w]) => [q[0] + x, q[1] + y, w]);
  feather(st, L, C, (v) => (v > 0.25 ? 3 : v > -0.1 ? 2 : 1)); return at(C[5], 0, 0);
}
function feather(st, L, C, lit) {
  const sm = catmull(C);
  ribbon(L, sm.map((c) => st.P(c)), sm.map((c) => c[2]), (s, u, x, y, nx, ny) => { const barb = floor(u + abs(s) * 4) % 4; if (abs(s) < 0.18) return LACE[u < 12 ? 4 : 3]; if (abs(s) > (u > 14 ? 0.4 : 0.62) && barb === 0) return 0; return RED[clamp(lit(s * (nx * LIGHT[0] + ny * LIGHT[1])) - (barb === 1 ? 1 : 0), 0, 4)]; });
}
// the hat carried by its brim, the feather hanging from it to the floor
function hatInHand(st, gl, lag) {
  const hb = at(gl, 0, 6), q = at(hb, HATB.plume[0] - HATB.pivot[0], HATB.plume[1] - HATB.pivot[1]);
  const C = [[2, 0, 2], [-3, 0, 4], [-7, 4 + lag * 0.6, 5.4], [-11, 7 + lag * 0.6, 5]].map(([x, y, w]) => [q[0] + x, min(-2.6, q[1] + y), w]);
  st.part((L) => { feather(st, L, C, (v) => (v > 0 ? 3 : 2)); st.stamp(L, HATB.img, HATB.pivot, hb); }, { sep: FELT[0] });
  return { pl: at(C[3], 0, 0), brim: at(hb, 0, 9) };
}
// wet light on satin: a short bright dash along a limb, `k` of the way down it on its lit side
function shine(st, L, a, b, k, t, n = 3) { const J = joint(st.P(a), angOf(st.P(a), st.P(b)), 3), l = len(sub(b, a)), lit = J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1] > 0 ? 1 : -1; for (let i = 0; i < n; i++) { const [x, y] = J.at(l * k + i, t * lit).map(R); if (L.a(x, y)) L.px(x, y, WET); } }
// the ruff, and (with nobody in it) the hole in the middle of it
function ruff(st, n, empty, slip) {
  const G = slip ? RUFFS : RUFF;
  st.part((L) => {
    st.stamp(L, G.img, G.pivot, n); if (!empty) return; const [x, y] = st.P(n).map(R);
    if (!slip) { L.rect(x - 6, y - 3, 12, 2, RED[1]); L.rect(x - 5, y - 4, 10, 1, RED[2]); L.rect(x - 5, y - 2, 11, 1, MAR[0]); L.rect(x - 4, y - 3, 9, 1, MAR[0]); return; }
    for (let i = -6; i <= 6; i++) { const q = y - 1 - R(i * 0.42), e = abs(i) > 4 ? 1 : 0; L.rect(x + i, q - 2 + e, 1, 3 - e, MAR[0]); L.px(x + i, q - 3 + e, RED[i > 1 ? 3 : 2]); if (!e) L.px(x + i, q - 2, RED[1]); }
  }, { sep: LACE[0] });
}

const corpse = (st, S) => { const e = S[S.length - 1]; st.part((L) => worm(st, L, flared(S, 'shut'), { pitch: 3.6, belly: 1, off: 2, dull: 1, dark: 0.14, cut: 1 }), { sep: MAR[0] }); mouth(st, [R(e[0]), R(e[1])], 'shut'); };

// ---------------------------------------------------------------- the first form
function fencer(st, f, p) {
  const sk = solve(p), n = sk.neck, anch = {}, hatHand = p.hand === 'hat';
  if (hatHand) { const h = hatInHand(st, at(sk.aB.w, 0, -1), p.plume); anch.pl = h.pl; anch.sB = h.brim; }
  // the rear arm, up and back as he was taught it
  st.part((L) => {
    if (p.hand === 'up') st.stamp(L, GLOVE.img, GLOVE.pivot, at(sk.aB.w, 0, -1));
    if (p.hand === 'open') st.stamp(L, GLOVED.img, GLOVED.pivot, at(sk.aB.w, 0, -2));
    if (p.hand === 'trail') st.stamp(L, GLOVET.img, GLOVET.pivot, at(sk.aB.w, -1, 1));
    paned(st, L, sk.aB.s, sk.aB.e, 4.4, 3.6, CL, { cold: 1, gaps: [-0.4] });
    sleeve(st, L, sk.aB.e, sk.aB.w, 0.56); lace(st, L, sk.aB.w);
    if (p.hand === 'hang' || hatHand) st.stamp(L, GLOVEH.img, GLOVEH.pivot, sk.aB.w);
  }, { sep: CL[0] });
  anch.sC = at(sk.aB.w, 0, 3);
  // the legs
  st.part((L) => { boot(st, L, sk.lB.k, sk.lB.a, 'front'); paned(st, L, sk.lB.h, sk.lB.k, 4.6, 3.4, CLF, { sag: 1, gaps: [0.6] }); }, { sep: CL[0] });
  st.part((L) => { boot(st, L, sk.lF.k, sk.lF.a, p.fF[2] || 'side'); paned(st, L, sk.lF.h, sk.lF.k, 4.9, 3.6, CL, { sag: 1, cold: 1, base: 0.54, gaps: [0.7] }); }, { sep: CL[0] });
  torso(st, sk, p);
  wing(st, sk.sB, -1);
  // the leech: up out of the ruff in a snake's S, and over
  let m = null, head = null;
  if (p.neck) {
    const N = p.neck.length - 1, S = p.neck.map(([x, y, w], i) => { const t = (i / N) ** 1.4; return [n[0] + x + p.sway[0] * t, n[1] + y + p.sway[1] * t, w]; });
    head = [R(S[N][0]), R(S[N][1])]; S[N][0] = head[0]; S[N][1] = head[1];
    st.part((L) => worm(st, L, flared(S, p.mouth), { pitch: 3.6, belly: 1, off: 2, cut: 1 }), { sep: MAR[0] });
    ruff(st, n);
    m = mouth(st, head, p.mouth); anch.sA = m.lip;
  } else { ruff(st, n, true); anch.sA = at(n, 6, 3); }
  if (p.climb) st.part((L) => worm(st, L, flared(p.climb, 'up'), { pitch: 3.6, belly: 1, off: 2, cut: 1 }), { sep: MAR[0] });
  if (p.climb) { const c = p.climb[p.climb.length - 1]; m = mouth(st, c, 'up'); anch.sA = m.lip; ruff(st, n, c[1] > n[1]); }
  if (p.fallen) corpse(st, p.fallen);
  if (p.hat) {
    const H = HAT[p.hatK], hq = at(n, p.hat[0], p.hat[1]);
    st.part((L) => { anch.pl = plume(st, L, at(hq, H.plume[0] - H.pivot[0], H.plume[1] - H.pivot[1]), p.plume); st.stamp(L, H.img, H.pivot, hq); }, { sep: FELT[0] });
    anch.sB = at(hq, -10, 2);
  }
  // the sword arm
  const w = sk.aF.w, H = hiltAt(w, p.blade), u = dir(p.blade), tip = add(H.out, u, BLADE);
  if (p.streak) streak(st, tip, p.blade, p.streak, 5);
  st.part((L) => {
    rapier(st, L, H.out, p.blade, BLADE);
    sleeve(st, L, sk.aF.e, w, 0.54);
    paned(st, L, sk.aF.s, sk.aF.e, 4.6, 3.8, CL, { cold: 1, base: 0.54, gaps: [0.2] });
    lace(st, L, at(w, H.back ? 1 : -1, 0));
    st.stamp(L, H.H.img, H.H.pivot, w, H.back);
  }, { sep: CL[0] });
  wing(st, sk.sF, 1);
  const top = min(68, max(30, R(-n[1] + (p.neck ? 16 : 0))));
  return { sk, n, m, head, tip, out: H.out, arm: sk.sF, anch, body: [R((p.hx + n[0]) / 2) - 12, -top, 28, top] };
}

// ---------------------------------------------------------------- the second form: the leech out of him
// the empty suit: a doublet with nothing in it but the coils, hung on them; the sleeves straight down; the boots
// folded at the ankle; the rapier trailing from the hand that cannot let it go, the hat still in the other
const SD = [[0, 3, 13], [-4, -6, 16], [-8, -18, 17], [-5, -32, 15], [7, -39, 12.5], [17, -34, 10.5]];                  // reared, at rest: from the collar
const W2 = {
  recoil: [[0, 3, 13], [-7, -6, 16], [-19, -14, 16.5], [-30, -26, 14.5], [-29, -39, 12.5], [-21, -46, 10.5]],
  haul: [[0, 3, 13], [-9, -6, 15.5], [-21, -14, 15.5], [-31, -24, 14], [-34, -36, 12.5], [-25, -43, 10.5]],
  reach: [[0, 3, 13], [-1, -8, 15.5], [2, -20, 15.5], [11, -28, 14], [22, -28, 12.5], [31, -20, 10.5]],
  stoop: [[0, 3, 13], [-3, -8, 15], [2, -20, 14.5], [14, -21, 13], [20, -8, 11.5], [13, 9, 10.5]],
  hoist: [[0, 3, 13], [-9, -5, 15.5], [-16, -17, 15.5], [-13, -31, 14], [-1, -35, 12.5], [7, -20, 10.5]],
  stab: [[0, 3, 13], [-6, -8, 14.5], [-3, -21, 14.5], [8, -26, 13], [18, -19, 11.5], [22, -6, 10.5]],
  viper: [[0, 3, 14], [-11, 1, 17], [-24, 6, 17.5], [-33, -3, 16.5], [-27, -14, 15], [-14, -13, 13]],
  viper2: [[0, 4, 14], [-12, 3, 18], [-26, 10, 18.5], [-37, 1, 18], [-33, -11, 16.5], [-20, -12, 13.5]],
  dart: [[0, 3, 13], [8, -8, 11], [20, -13, 8.5], [31, -13, 8], [41, -11, 9.5]],
  drink: [[0, 3, 13], [7, -8, 11], [18, -12, 13], [30, -11, 8.5], [40, -9, 9.5]],
  gorge: [[0, 3, 13], [-1, -10, 17], [6, -20, 14], [17, -22, 12], [27, -15, 10.5]],
  throwb: [[0, 3, 13], [-6, -10, 15.5], [-17, -24, 15.5], [-29, -34, 14], [-41, -34, 12], [-48, -25, 10.5]],
  cast: [[0, 3, 13], [-6, -10, 15.5], [-20, -20, 15], [-34, -20, 13.5], [-44, -10, 12], [-47, 3, 10.5]],
  cast2: [[0, 3, 13], [-8, -8, 15.5], [-23, -16, 15], [-38, -14, 13.5], [-48, -3, 12], [-50, 11, 10.5]],
  over: [[0, 3, 13], [-4, -14, 14.5], [-9, -32, 13.5], [-6, -48, 12], [6, -56, 11], [17, -53, 10]],
  lash1: [[0, 3, 13], [4, -12, 12.5], [18, -21, 10], [36, -20, 8.5], [55, -12, 9.5]],
  lash2: [[0, 3, 13], [10, -11, 11.5], [36, -18, 9], [62, -13, 8.5], [84, -5, 9.5]],
  lash3: [[0, 3, 13], [12, -6, 11.5], [34, 0, 9.5], [56, 15, 9], [73, 26, 10]],
  limp: [[0, 3, 13], [12, -4, 13], [28, 6, 12], [42, 20, 11.5], [55, 29, 10.5]],
  tuck: [[0, 3, 13], [-3, -4, 15], [1, -10, 14]],
  peep: [[0, 6, 13], [0, 0, 13.5]],
  peep2: [[0, 8, 13], [0, 3, 13.5]],
  burst: [[0, 3, 13], [2, -8, 12], [6, -20, 11], [14, -28, 10.5]],
  jab1: [[0, 3, 13], [4, -10, 11.5], [14, -23, 9.5], [27, -31, 9], [40, -31, 9.5]],
  jab2: [[0, 3, 13], [8, -9, 11.5], [24, -16, 9.5], [40, -14, 9], [51, -5, 9.5]],
  stiff: [[0, 3, 13], [-2, -10, 15], [-3, -24, 15], [-2, -38, 13.5], [1, -50, 12], [3, -58, 10.5]],
  tall: [[0, 3, 13], [-3, -12, 16], [-5, -28, 16], [-2, -43, 14], [2, -56, 11.5]],
  gape: [[0, 3, 13], [-6, -10, 16], [-10, -25, 16.5], [-5, -40, 14.5], [6, -47, 12.5], [15, -42, 10.5]],
  waver: [[0, 3, 13], [-5, -10, 15], [-6, -25, 15], [0, -39, 13.5], [11, -47, 12], [21, -44, 10.5]],
  topple: [[0, 3, 13], [2, -10, 14], [12, -21, 14], [27, -22, 13], [39, -13, 12], [46, 2, 10.5]],
};
const REST = { cx: -6, cy: -35, br: [0, 0], w: [13, -13], blade: 73, gl: [-23, -22], lag: 0, dF: 0, dB: 0, lF: 0, lB: 0, tilt: 0, fat: 0, S: SD, mouth: 'down' };
const SCUFF = { dF: [0, 0, 0, 0, 0, -3, -5, -8, -10, -10, -5, 0, 0, 0], lF: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0], dB: [0, 0, 0, 0, 0, -3, -5, -8, -10, -10, -10, -10, -5, 0], lB: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0] };
const MOVES2 = {
  // it stoops for his sword hand, hauls the arm up by the wrist, and fences with that
  fence: {
    ...SCUFF, cx: [-6, -5, -7, -8, -9, -5, -2, -1, -1, -2, -4, -5, -6, -6], cy: [-34, -34, -36, -38, -38, -37, -36, -35, -34, -34, -34, -34, -35, -35], tilt: [6, 8, 2, -3, -5, 6, 14, 18, 18, 14, 8, 4, 0, 0],
    w: [[14, -13], [15, -15], [14, -36], [4, -54], [2, -54], [16, -46], [32, -38], [33, -37], [33, -37], [30, -30], [24, -20], [18, -14], [13, -13], [13, -13]], blade: [74, 76, 84, 80, 78, 86, 90, 90, 90, 82, 76, 73, 73, 73],
    S: [W2.stoop, W2.stoop, W2.hoist, W2.hoist, W2.hoist, W2.hoist, W2.stab, W2.stab, W2.stab, W2.stab, W2.stoop, W2.reach, SD, SD], grab: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0], lag: [0, 1, 2, 1, 1, -1, -2, 2, 2, 1, 0, 0],
  },
  latch: {
    cx: [-6, -7, -8, -9, -10, -4, 0, 1, 1, -1, -3, -5, -6, -6], cy: [-34, -32, -30, -29, -27, -32, -35, -34, -34, -34, -34, -35, -35, -35], tilt: [-3, -8, -12, -13, -16, 4, 16, 20, 19, 13, 7, 3, 0, 0],
    w: [[13, -13], [13, -12], [12, -12], [12, -12], [12, -12], [14, -14], [16, -18], [18, -16], [18, -14], [17, -13], [15, -13], [13, -13], [13, -13], [13, -13]], blade: [73, 74, 75, 75, 75, 72, 80, 76, 73, 73, 73, 73, 73, 73],
    S: [blend(SD, W2.viper, 0.5), W2.viper, W2.viper, W2.viper, W2.viper2, blend(W2.viper, W2.dart, 0.55), W2.dart, W2.drink, blend(W2.drink, W2.gorge, 0.2), W2.gorge, blend(W2.gorge, SD, 0.5), SD, SD, SD], mouth: ['level', 'shut', 'wide', 'wide', 'wide', 'wide', 'wide', 'shut', 'shut', 'shut', 'shut', 'down', 'down', 'down'], lag: [0, 0, 1, 1, 2, -1, -3, 1, 2, 1, 0],
  },
  whip: {
    cx: [-6, -7, -9, -11, -12, -8, -4, -2, -1, -2, -4, -5, -6, -6], cy: [-35, -36, -36, -36, -35, -37, -37, -35, -33, -33, -34, -35, -35, -35], tilt: [0, -5, -10, -13, -15, -2, 10, 16, 18, 14, 8, 3, 0, 0],
    w: [[13, -13], [14, -15], [13, -20], [11, -23], [10, -23], [14, -20], [15, -16], [15, -13], [16, -12], [16, -12], [15, -13], [13, -13], [13, -13], [13, -13]], blade: [73, 78, 88, 94, 95, 86, 76, 72, 71, 71, 73, 73, 73, 73],
    S: [blend(SD, W2.recoil, 0.6), W2.throwb, W2.cast, W2.cast, W2.cast2, W2.over, W2.lash1, W2.lash2, W2.lash3, W2.limp, blend(W2.limp, W2.reach, 0.6), blend(W2.reach, SD, 0.6), SD, SD], mouth: ['up', 'dback', 'dback', 'dback', 'dback', 'up', 'wide', 'down', 'wide', 'shut', 'shut', 'down', 'down', 'down'], lag: [0, 1, 2, 2, 2, -2, -3, 1, 3, 1, 0],
  },
  // wound down on his shoulders like a clock spring; and it goes
  spring: {
    cx: [-6, -6, -6, -6, -6, -6, -8, -9, -8, -7], cy: [-34, -33, -32, -31, -28, -36, -32, -25, -19, -17], tilt: [0, 0, 0, 0, 0, 0, -10, -8, -4, 0],
    w: [[13, -13], [13, -12], [13, -12], [13, -12], [13, -12], [14, -15], [12, -14], [12, -11], [13, -9], [14, -8]], blade: [73, 74, 74, 74, 74, 72, 74, 78, 80, 82], gl: [[-23, -22], [-23, -21], [-22, -21], [-22, -21], [-22, -20], [-24, -25], [-25, -25], [-25, -20], [-24, -18], [-23, -17]],
    S: [blend(SD, W2.gorge, 0.7), null], coil: [0, 0.2, 0.45, 0.6, 1, -0.5, 0], bare: [0, 0, 0, 0, 0, 0, 1], mouth: ['level', 'level', 'level', 'level', 'wide', 'wide'], lag: [0, 0, 0, 0, 0, 2, 3, -2, -1, 0],
  },
  // its guard: down inside the collar, and the blow goes through where it was; it looks out; and out again at your face
  riposte: {
    cx: [-7, -8, -7, -6, -6, -5, -4, -3, -2, -2, -3, -4, -5, -6], cy: [-31, -27, -26, -28, -24, -33, -36, -35, -34, -33, -33, -34, -35, -35], tilt: [-5, -6, -2, 0, 0, 2, 6, 12, 16, 16, 12, 6, 2, 0], fat: [0.1, 0.2, 0.3, 0.32, 0.42, 0.1, 0, 0, 0, 0, 0, 0, 0, 0],
    w: [[13, -14], [13, -12], [14, -11], [14, -12], [15, -10], [14, -16], [14, -17], [15, -14], [16, -13], [16, -12], [15, -12], [14, -13], [13, -13], [13, -13]],
    S: [W2.tuck, null, null, W2.peep, W2.peep2, W2.burst, W2.jab1, W2.jab2, blend(W2.jab2, W2.limp, 0.4), W2.limp, W2.limp, blend(W2.limp, W2.reach, 0.6), blend(W2.reach, SD, 0.6), SD], bare: [0, 1, 1, 0], mouth: ['shut', 'shut', 'shut', 'up', 'up', 'up', 'wide', 'down', 'down', 'shut', 'shut', 'down', 'down', 'down'], lag: [1, 0, 0, 0, 0, -2, -2, 1, 2, 0],
  },
  catch: {
    cx: [-7, -7, -6, -6, -6, -6, -6], cy: [-17, -19, -25, -32, -37, -36, -35], w: [[14, -8], [14, -9], [13, -11], [13, -13], [13, -15], [13, -14], [13, -13]], blade: [82, 80, 76, 73, 72, 73, 73], gl: [[-23, -17], [-23, -18], [-23, -20], [-23, -22], [-23, -24], [-23, -23], [-23, -22]], fat: [0.1, 0.25, 0.3, 0.15, 0, 0, 0],
    S: [null, null, W2.tuck, W2.burst, W2.tall, W2.gape, SD], abs: [1, 1, 0, 0, 0, 0, 0], mouth: ['shut', 'shut', 'up', 'up', 'up', 'level', 'down'], climb: [[[52, -7, 12], [38, -8, 14], [24, -8, 14], [13, -16, 13], [2, -21, 12]], [[30, -7, 12], [20, -8, 14], [12, -14, 14], [5, -22, 13], [-4, -23, 12]], null],
  },
  doff: {
    cx: [-1, -4, -5, -6, -6, -6, -6, -6, -6], cy: [-38, -34, -36, -36, -35, -34, -35, -35, -35], tilt: [14, 4, 0, 0, 0, 0, 0, 0, 0], w: [[8, -20], [12, -14], [13, -16], [13, -15], [13, -14], [13, -13], [13, -13]], blade: [65, 72, 74, 74, 73, 73, 73], gl: [[-20, -24], [-22, -22], [-24, -25], [-24, -24], [-23, -22]],
    S: [blend(W2.burst, W2.tall, 0.5), W2.tall, W2.stiff, blend(W2.tall, W2.gape, 0.7), W2.gape, blend(W2.gape, SD, 0.4), blend(W2.gape, SD, 0.8), SD, SD], mouth: ['up', 'up', 'up', 'wide', 'wide', 'wide', 'level', 'down', 'down'], lag: [-2, 2, 2, 1, 0, 0, 0],
  },
};
// it lies as it fell, all along the floor before him: absolute, key by key from its touching down
const DEAD2 = [[[-6, -31, 13], [2, -41, 14], [14, -37, 13], [25, -22, 12.5], [37, -9, 12], [49, -7, 11]], [[-5, -30, 13], [3, -35, 13.5], [15, -23, 13], [27, -9, 12.5], [42, -7, 12], [56, -6.5, 11]], [[-4, -25, 13], [5, -26, 13], [16, -14, 13], [29, -7, 12.5], [44, -6.5, 12], [58, -6, 11]], [[-4, -19, 13], [6, -19, 13], [16, -9.5, 12.5], [29, -6.5, 12], [44, -6.5, 12], [58, -6, 11]], [[-4, -14, 13], [6, -14, 12.5], [16, -8, 12], [29, -6.5, 12], [44, -6.5, 12], [58, -6, 11]], [[-4, -12, 12.5], [6, -12, 12], [16, -7, 12], [29, -6.5, 12], [44, -6.5, 12], [58, -6, 11]]];
const HEAP = { cy: [-33, -25, -18, -15], w: [[15, -13], [16, -10], [16, -8], [16, -8]], blade: [76, 80, 82, 82], gl: [[-23, -21], [-23, -18], [-22, -16], [-22, -15]], lag: [1, -1, 0, 0] };
function puppetPose(f) {
  const j = f.j, a = f.a, q = { ...REST }, sec = f.second;
  if (!sec) {
    if (f.name === 'doff') Object.assign(q, pick(MOVES2.doff, j - 7));
    else { Object.assign(q, pick(HEAP, j - 6 + (f.name === 'bare' ? 2 : 0)), { cx: -7 }); if (f.name === 'bare') { const u = max(0, j - 4); Object.assign(q, pick({ cy: [-34, -27, -21, -17, -16, -15], w: [HEAP.w[0], HEAP.w[1], HEAP.w[1], HEAP.w[2], HEAP.w[3], HEAP.w[3]], blade: [76, 79, 81, 82, 82, 82], gl: [HEAP.gl[0], HEAP.gl[1], HEAP.gl[1], HEAP.gl[2], HEAP.gl[3], HEAP.gl[3]] }, u)); } else q.fallen = FALLEN[2]; q.bare = 1; }
    return q;
  }
  if (MOVES2[f.name]) { Object.assign(q, pick(MOVES2[f.name], j)); return q; }
  if (f.name === 'idle') {
    const s1 = sin(a), s2 = sin(a - 0.9), s3 = sin(a - 1.8);
    q.br = [R(s1 * 0.6), R(s1 * 0.7)]; q.w = [13, -13 + R(s2 * 0.6)]; q.gl = [-23, -22 + R(s2 * 0.7)]; q.lag = s3; q.off = s1 * 0.6;
    q.S = SD.map(([x, y, w], i) => [x + [0, 0, s1, s2 * 1.6, s3 * 2, s3 * 2.4][i], y + [0, 0, 0, s1, s2, s3 * 1.4][i], w]);
  } else if (f.walk) {
    // the worm goes first: it reaches, takes hold of the air, and hauls; the suit comes lurching after, and the boots
    // shuffle to keep under it
    const n = (j + 7) % 8, S4 = f.stride, K = (...v) => v[j], rc = K(0.5, 1, 1.15, 0.8, 0.35, 0.05, 0, 0.15);
    q.dF = S4 * STEP[j] + 1; q.dB = S4 * STEP[n] + 3; q.lF = LIFT[j] > 1 ? 1 : 0; q.lB = LIFT[n] > 1 ? 1 : 0;
    q.S = blend(SD, W2.reach, min(1, rc)).map(([x, y, w], i) => [x + (i > 2 ? max(0, rc - 1) * 14 : 0), y, w]); q.cx = -6 + K(-1, -2, -3, -1, 2, 4, 3, 1); q.cy = -35 + K(1, 0, 0, -3, -2, 0, 2, 1); q.tilt = K(0, -4, -6, 12, 20, 15, 8, 3); q.off = -j * 0.56 * 4;
    q.w = [13 + K(0, -2, -3, 0, 4, 5, 3, 1), -13 + K(0, 0, 0, -2, -1, 0, 1, 0)]; q.blade = 73 + K(0, 1, 2, 2, 0, -1, -1, 0); q.gl = [-23 + K(1, -1, -2, -2, 1, 4, 4, 2), -22 + K(1, 0, 0, -2, -2, -1, 1, 1)]; q.lag = K(0, 1, 1, 2, -2, -3, -1, 0); q.mouth = rc > 0.7 ? 'level' : 'down';
  } else if (f.name === 'hurt') {
    const h = f.hurt; q.S = blend(SD, W2.recoil, h); q.mouth = h > 0.5 ? 'up' : 'level'; q.cx = -6 - 3 * h; q.tilt = -9 * h; q.w = [13 - 2 * h, -13 - 6 * h]; q.blade = 73 + 22 * h; q.gl = [-23 - h, -22 - 4 * h]; q.lag = [1, 3, -1, -2, 0][j];
  } else if (f.name === 'dodge') {
    const d = f.dodge, up = [0, 0, 2, 5, 5, 2, 0, 0][j]; q.S = blend(SD, W2.haul, d); q.mouth = d > 0.3 ? 'level' : 'down'; q.cx = -6 - 5 * d; q.cy = -35 - up * 0.6; q.tilt = -13 * d; q.lF = up; q.lB = max(0, up - 1); q.dF = -3 * d; q.dB = -4 * d; q.w = [13 - d, -13 - up]; q.gl = [-23 - d, -22 - up * 0.6]; q.blade = 73 + d * 6; q.lag = [0, -1, -3, -3, 1, 3, 2, 0][j];
  } else if (f.name === 'await') { Object.assign(q, { cx: -7, cy: -17, w: [14, -8], blade: 82, gl: [-23, -17], bare: 1, br: [0, [0, 0, 1, 1, 0, 0][j]] }); }
  else if (f.name === 'bare') { const K = (v) => v[min(j, v.length - 1)]; Object.assign(q, { cx: -7, cy: K([-20, -18, -17, -16, -15]), w: K([[14, -10], [15, -9], [16, -8], [16, -8]]), blade: K([80, 81, 82, 82]), gl: K([[-23, -19], [-23, -17], [-22, -16], [-22, -15]]), bare: 1, lag: K([2, -1, 0, 0]) }); if (j === 9) q.cy = -14; }
  else if (f.name === 'death') {
    const K = (v) => v[min(j, v.length - 1)];
    q.cx = K([-8, -7, -6, -5, -5, -6, -7]); q.cy = K([-35, -37, -36, -35, -34, -33, -28, -21, -17, -15]); q.tilt = K([-9, -2, 0, 8, 10, 4, 0]); q.w = K([[12, -18], [13, -17], [13, -15], [15, -14], [16, -13], [16, -13], [16, -11], [16, -9], [16, -8], [16, -8]]); q.blade = K([90, 80, 74, 73, 74, 76, 79, 81, 82, 82]); q.gl = K([[-24, -26], [-24, -26], [-23, -23], [-22, -22], [-23, -21], [-23, -21], [-23, -19], [-23, -17], [-22, -16], [-22, -15]]); q.lag = K([3, 1, -1, 0, 1, 0]);
    q.S = j < 4 ? [W2.recoil, W2.stiff, W2.waver, W2.topple][j] : DEAD2[j - 4]; q.abs = j > 3 ? 1 : 0; q.mouth = K(['up', 'up', 'wide', 'down', 'level', 'shut']); q.dead = j > 4 ? 1 : 0;
  }
  return q;
}
// slack satin: creased on the slant, the moon along the lit edge of it
const slack = (n, k) => (x, y, v, d) => { const c = chill(d, v, 0.66); if (c) return c; const q = ((x + y * k) % n + n) % n; return v - (q < 1 ? 0.24 : q > n - 1.2 ? -0.1 : 0); };
// a leg of the hose with no leg in it: it has come down in rolls over the boot, each fallen its own way
const ROLL = [[-1, 0.1], [-0.8, -0.6], [-0.2, -0.85], [0.45, -0.75], [0.95, -0.2], [1, 0.4], [0.5, 0.95], [-0.25, 1], [-0.85, 0.7]];
function rolls(st, hip, foot, Rp, kk, seed) {
  const N = 3;
  for (let i = N - 1; i >= 0; i--) {
    const t = i / (N - 1), c = [lerp(hip[0], foot[0], t * t * 0.4 + t * 0.6) + [0.6, -1.8, 1.2][(i + seed) % 3], lerp(hip[1], foot[1], t)], w = [7, 8.6, 10][i], h = 4.4 * lerp(0.7, 1, kk), a = ([13, -11, 7][(i + seed) % 3] * PI) / 180, C = Math.cos(a), S = sin(a);
    st.part((L) => {
      const m = st.form(L, ROLL.map(([x, y]) => [c[0] + x * w * C - y * h * S, c[1] + x * w * S + y * h * C]), Rp, { bevel: 3, base: 0.6, contrast: 0.6, fn: (x, y, v, d) => chill(d, v, 0.8) || v });
      // the slash in it, gaping, dragged round
      const q = c[0] + w * ([0.2, -0.45, 0.3][(i + seed) % 3]), [x0, y0] = st.P([q, c[1] - h * 0.5]).map(R);
      for (let k = 0; k < 5; k++) for (let n = 0; n < (k === 0 || k === 4 ? 2 : 3); n++) { const x = x0 + n - (k >> 1), y = y0 + k; if (m.a(x, y) && m.a(x, y + 1) && m.a(x + 1, y)) L.px(x, y, RED[k < 2 ? 3 : 2]); }
    }, { sep: Rp[0] });
  }
}
// all of it down, and nobody in it: the hose flat, a boot flung each way, the doublet dropped on top with its front
// open, the hat where the hand let go of it. `hh`: how high it still stands, 1 when it has settled
function heap(st, q, hh) {
  const X = q.cx + 7, Y = (y) => (y > -5 ? y : -5 + (y + 5) * hh), pl = [X - 54, -7], anch = {};
  const C = [[2, 0, 2], [-3, -3, 4.4], [-8, -2, 6], [-12, 3, 5.4]].map(([x, y, w]) => [pl[0] + x, min(-2.6, pl[1] + y), w]);
  st.part((L) => { feather(st, L, C, (v) => (v > 0 ? 3 : 2)); st.stamp(L, HAT.level.img, HAT.level.pivot, [X - 49, -3]); }, { sep: FELT[0] });
  anch.pl = at(C[3], 0, 0);
  const fold = (pts, Rp, n, k, o = {}) => st.part((L) => st.form(L, pts.map(([x, y]) => [X + x, Y(y)]), Rp, { bevel: 2.6, base: 0.58, contrast: 0.62, fn: slack(n, k), ...o }), { sep: CL[0] });
  // the far sleeve, flat and empty, and at the end of it the hand, palm down, still out toward the hat
  fold([[-28, -1], [-28.6, -4], [-24, -6], [-17, -9], [-9, -13], [-7, -8], [-12, -1]], CL, 6, 0.5);
  st.part((L) => { st.stamp(L, GLOVEF.img, GLOVEF.pivot, [X - 33, -1]); st.stamp(L, CUFFF.img, CUFFF.pivot, [X - 33, -1]); }, { sep: CL[0] });
  anch.sC = [X - 31, -4];
  // the doublet
  fold([[-12, -8], [-13, -12], [-9, -15.6], [-3, -16], [1, -14], [-1, -10], [-5, -6.6], [-10, -5.6]], CL, 6, -0.7);
  st.part((L) => { L.poly([[X - 3, -15], [X + 3, -15], [X + 4, -9], [X - 2, -6], [X - 6, -7]].map(([x, y]) => st.P([x, Y(y)])), RED[1]); L.poly([[X - 3, -14], [X, -14], [X - 1, -9], [X - 5, -7]].map(([x, y]) => st.P([x, Y(y)])), RED[3]); L.poly([[X, -14], [X + 3, -14], [X + 2, -9], [X - 1, -8]].map(([x, y]) => st.P([x, Y(y)])), MAR[0]); });
  fold([[1, -15.6], [6, -15], [10, -11], [9.4, -7], [5, -5], [0, -5.6], [2, -10]], CL, 5, 0.7);
  st.part((L) => { for (const [x, y] of [[2.4, -12.6], [2.6, -9.8], [1.6, -7]]) { const [a, b] = st.P([X + x, Y(y)]).map(R); L.px(a, b, BR[5]); L.px(a, b + 1, BR[3]); } });
  // the belt, still through one loop of it
  st.part((L) => { const P = [[-9, -11], [-4, -10], [0, -10.4]].map(([x, y]) => st.P([X + x, Y(y)]).map(R)); for (let i = 0; i < 2; i++) { L.line(...P[i], ...P[i + 1], LT[4]); L.line(P[i][0], P[i][1] + 1, P[i + 1][0], P[i + 1][1] + 1, LT[2]); } const [x, y] = P[2]; L.rect(x, y - 1, 4, 4, BR[4]); L.rect(x + 1, y, 2, 2, BR[1]); L.px(x + 3, y - 1, BR[6]); });
  const front = () => {
    // the hose: two flat folds of it, run out of the coat into a boot lying on its side with the sole to us
    st.part((L) => st.stamp(L, FELL.back.img, FELL.back.pivot, [X - 15, -1]), { sep: CL[0] });
    const roll = { fn: (x, y, v, d) => chill(d, v, 0.93) || v, contrast: 0.7, base: 0.54 };
    fold([[-8, -4], [-7, -7], [-2, -9.4], [3, -8.6], [4, -5], [-2, -3]], CL, 9, 0, roll);
    st.part((L) => { const y = -6; for (let x = -7; x <= 4; x++) { const [a, b] = st.P([X + x, y + (x < -4 ? 1 : 0)]).map(R); L.px(a, b, x > -4 && x < 2 ? RED[2] : CL[0]); L.px(a, b - 1, x > -3 && x < 2 ? RED[3] : CL[1]); L.px(a, b + 1, CL[0]); } });
    fold([[-7, -1], [-7.4, -3], [-3, -4.6], [3, -4.6], [6, -3], [5, -1]], CL, 9, 0, roll);
    st.part((L) => st.stamp(L, FELL.over.img, FELL.over.pivot, [X + 9, -1]), { sep: CL[0] });   // the other boot, tipped over against it
  };
  return { anch, front, col: [R(X - 1), R(Y(-16.4))] };
}
function puppet(st, f, q) {
  const kk = -q.cy / 35, sh = (q.cx + 6) * 0.6, jo = [q.cx + 1, -20 * kk], J = joint(st.P(jo), 183 - q.tilt, 3), u = dir(183 - q.tilt);
  let front = null, anch = {}, col = [R(jo[0] + u[0] * 15 * kk) + q.br[0], R(jo[1] + u[1] * 15 * kk) + q.br[1]];
  if (kk < 0.62) { const h = heap(st, q, clamp(kk / 0.43 + q.br[1] * 0.11, 1, 1.45)); anch = h.anch; col = h.col; front = h.front; }
  else {
  // the far sleeve; the glove on the end of it still holds the hat he took off to us, the feather on the floor
  const gl = at(q.gl, 0, 4 * clamp((kk - 0.6) / 0.3, 0, 1)), h = hatInHand(st, gl, q.lag); anch.pl = h.pl;
  st.part((L) => { const s = at(col, -8, 9 * kk); limp(st, L, s, at(mix(s, gl, 0.5), -1, -1), at(gl, 0, -1)); lace(st, L, at(gl, 0, -1)); st.stamp(L, GLOVEH.img, GLOVEH.pivot, at(gl, 0, 1)); }, { sep: CL[0] });
  anch.sC = at(gl, -1, 3);
  // the boots, and the hose slid down over them till only the toes are out
  const { dF, dB } = q;
  st.part((L) => { st.stamp(L, SLACK.front.img, SLACK.front.pivot, [-13 + dB, -1 - q.lB]); st.stamp(L, SLACK.side.img, SLACK.side.pivot, [5 + dF, -1 - q.lF]); });
  rolls(st, [-7 + sh, -18.6 * kk], [-13 + dB, -8 - q.lB], CLF, kk, 1);
  rolls(st, [1 + sh, -18.6 * kk], [3 + dF, -7.6 - q.lF], CL, kk, 0);
  // what fills it: a coil, seen where the doublet has burst; or nothing at all
  if (q.bare || q.dead) st.part((L) => { L.poly(J.pts([[-3 * kk, -3], [14 * kk, -4], [15 * kk, 6], [0, 6], [-3 * kk, 4]]), MAR[0]); L.poly(J.pts([[-2 * kk, -1], [6 * kk, -2], [8 * kk, 3], [-1, 3]]), RED[0]); });
  else st.part((L) => worm(st, L, [[jo[0] - 3, jo[1] + 1, 13], [jo[0], jo[1] - 7 * kk, 14], [col[0], col[1] - 2, 14]], { pitch: 4, belly: 1, off: 2 }), { sep: MAR[0] });
  const T = (pts) => J.pts(pts.map(([s, t]) => [s * kk, t * (1 + q.fat)]));
  st.part((L) => {
    // the back of it has slipped, shoulder and all; the front still hangs from the ruff
    const cs = (k) => (x, y, v, d) => { const e = chill(d, v, 0.66); if (e) return e; const [s, t] = J.st(x, y), c = (s + t * k + 40) % 5; return v - (c < 1.1 ? 0.22 : c > 4 ? -0.08 : 0); };
    const back = sculpt(L, T([[-5, -9], [-1, -11], [4, -12.4], [8.4, -12], [10.4, -9], [13, -5], [14.4, -2.4], [9, -3.4], [3, -2], [-4, -1.6]]), CL, { bevel: 3, base: 0.48, contrast: 0.64, fn: cs(0.9) });
    const front = sculpt(L, T([[-5, 4], [2, 2.6], [9, 4.4], [15, 4], [16, 7.6], [13, 10], [6, 9.4], [0, 10.4], [-5, 8.6]]), CL, { bevel: 2.4, base: 0.52, contrast: 0.64, fn: cs(-0.7) });
    // the torn edges of it, lined in red
    for (const [m, d] of [[back, 1], [front, -1]]) { const b = m.bounds(); if (!b) continue; for (let y = b.y + 1; y < b.y + b.h - 1; y++) { let x = d > 0 ? b.x + b.w - 1 : b.x; while (!m.a(x, y) && x > b.x - 1 && x < b.x + b.w) x -= d; if (!m.a(x, y)) continue; L.px(x, y, RED[3]); L.px(x - d, y, RED[2]); } }
    for (const s of [2, 5, 8, 11]) { const [x, y] = J.at(s * kk, 5.6 * (1 + q.fat)).map(R); L.px(x, y, BR[5]); L.px(x, y + 1, BR[3]); }
    // the belt hangs open
    for (let i = 0; i < 9; i++) { const [x, y] = J.at(-2 - i * 0.2, -9.6 + i).map(R); L.px(x, y, LT[4]); L.px(x, y + 1, LT[2]); }
    const [bx, by0] = J.at(-4, 6).map(R), by = min(by0, st.P([0, -13])[1]); L.line(bx, by, bx + 2, by + 8, LT[3]); L.line(bx + 1, by, bx + 3, by + 8, LT[4]); L.rect(bx + 1, by + 8, 4, 4, BR[4]); L.rect(bx + 2, by + 9, 2, 2, BR[1]); L.px(bx + 4, by + 8, BR[6]);
  }, { sep: CL[0] });
  }
  // the long body, reared
  let m = null, hd = null; const wo = { pitch: 4.5, belly: 1, off: 2 + (q.off || 0), dark: q.dead ? 0.16 : 0, dull: q.dead };
  if (q.coil && !q.bare) {
    const lift = 8.4 - q.coil * 2.2; let y = col[1] - 2;
    for (const hw of [15, 14, 11.5]) { const Y = y; st.part((L) => worm(st, L, [[hw, Y, 9], [hw * 0.5, Y - 4, 9], [-hw * 0.5, Y - 4, 9], [-hw, Y, 9]].map(([x, yy, w]) => [col[0] + x, yy, w]), { pitch: 4.5, belly: -1, off: 2, dark: 0.3, dull: 1, plain: 1 }), { sep: MAR[0] }); st.part((L) => worm(st, L, [[-hw, Y, 9.5], [-hw * 0.5, Y + 3.4, 10], [hw * 0.5, Y + 3.4, 10], [hw, Y, 9.5]].map(([x, yy, w]) => [col[0] + x, yy, w]), { pitch: 4.5, belly: 1, off: 2 }), { sep: MAR[0] }); y -= lift; }
    hd = [R(col[0] + 3), R(y + 1)]; const H2 = hd, qm = q.mouth; st.part((L) => worm(st, L, [[col[0] - 10, y + 8, 9.5], [col[0] - 7, y, 11], [H2[0], H2[1], 11]].reduce((S, q, i, A) => (i === 2 ? flared(A, qm) : S), null), { pitch: 4.5, belly: 1, off: 2, cut: 1 }), { sep: MAR[0] }); m = mouth(st, hd, q.mouth);
  } else if (q.climb) { st.part((L) => worm(st, L, q.climb, wo), { sep: MAR[0] }); const c = q.climb[0]; hd = c; }
  else if (q.S && !q.bare) {
    const S = q.S.map(([x, y, w]) => (q.abs ? [x, y, w] : [col[0] + x, col[1] + y, w])), N = S.length - 1;
    if (q.grab) { S[N][0] = q.w[0] - 5; S[N][1] = q.w[1] - 5; }
    hd = [R(S[N][0]), R(S[N][1])]; S[N][0] = hd[0]; S[N][1] = hd[1];
    st.part((L) => worm(st, L, flared(S, q.mouth), { ...wo, cut: 1 }), { sep: MAR[0] });
    m = mouth(st, hd, q.mouth);
  }
  ruff(st, at(col, 0, 1), q.bare || q.climb, 1);
  anch.sA = m ? m.lip : at(col, 7, 5); anch.sB = at(col, -8, 6);
  if (q.fallen) corpse(st, q.fallen);
  // the sword arm, hung
  const w = q.w.map(R); if (kk < 0.62) { w[0] += 4; w[1] += 1; } const H = hiltAt(w, q.blade), s = at(col, 8, 5 * kk), e = ikp(s, w, 10.2, 10.4, 1).mid, tip = add(H.out, dir(q.blade), BLADE);
  if (q.streak) streak(st, tip, q.blade, q.streak, 5);
  st.part((L) => { rapier(st, L, H.out, q.blade, BLADE); limp(st, L, s, e, w); lace(st, L, at(w, -1, 0)); st.stamp(L, H.H.img, H.H.pivot, w); }, { sep: CL[0] });
  if (front) front();
  if (q.grab && m) mouth(st, hd, 'down'), st.part((L) => { st.stamp(L, H.H.img, H.H.pivot, w); }, { sep: MAR[0] });
  const top = q.bare || q.abs ? max(16, R(-q.cy + 4)) : 68;
  return { col, m, head: hd, tip, out: H.out, arm: s, anch, body: [-16, -top, 30, top] };
}
// an empty sleeve: flat, creased, narrower than an arm
function limp(st, L, s, e, w) {
  st.limb(L, e, w, 2.9, 2.6, CL, { belly: 0, bevel: 1.8, base: 0.42, contrast: 0.62, fn: (x, y, v, d) => chill(d, v, 0.66) || ((x + y * 2) % 7 < 1 ? v - 0.24 : v) });
  paned(st, L, s, e, 3.8, 3, CL, { belly: 0.1, base: 0.46, gaps: [-1.6, 1.4], cold: 2 });
}

// ---------------------------------------------------------------- the drawing
const keep = (c) => KEEP.has(c);
// the crack: three px of its own red in the air, laid down after the ink so that it has none, and never touching the head
function lash(F, C, head) {
  const I = F.img, D = I.d.slice(), solid = (x, y, r) => { for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) if (u * u + v * v <= r * r + 1 && x + u >= 0 && y + v >= 0 && x + u < I.w && y + v < I.h && D[(y + v) * I.w + x + u]) return true; return false; };
  const P = catmull(C.map((q) => [...F.P(q), 1])), h = F.P(head), ok = P.map(([x, y]) => Math.hypot(x - h[0], y - h[1]) > 16 && !solid(R(x), R(y), 2)); let a = 0, b = 0;
  for (let i = 0, s = 0; i <= ok.length; i++) if (i === ok.length || !ok[i]) { if (i - s > b - a) { a = s; b = i; } s = i + 1; }
  for (let i = a; i < b; i++) {
    const [x, y] = P[i], q = P[min(b - 1, i + 2)], o = P[max(a, i - 2)], n = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1, nx = (q[1] - o[1]) / n, ny = -(q[0] - o[0]) / n, u = (i - a) / max(1, b - a - 1), w = u < 0.3 ? 0 : 1;
    for (let k = -w; k <= (u < 0.12 ? 0 : 1); k++) { const X = R(x + nx * k), Y = R(y + ny * k); if (X >= 0 && Y >= 0 && X < I.w && Y < F.oy && !I.d[Y * I.w + X]) I.px(X, Y, LASH[k > 0 ? 3 : k === 0 ? 2 : 1]); }
  }
}
const inPuppet = (f) => f.second || (f.name === 'doff' && f.j >= 7) || (f.name === 'death' && f.j >= 6) || (f.name === 'bare' && f.j >= 4);
export function draw(k, f, before) {
  const st = stage(k, f), name = f.name, j = f.j;
  if (f.second && name === 'doff') { st.part((L) => L.rect(138, 200, 4, 4, FELT[2])); return st.done({ anch: { pl: [0, -4], sA: [0, -4], sB: [0, -4], sC: [0, -4] } }); }   // (never played: it is out once)
  const pup = inPuppet(f), p = pup ? puppetPose(f) : poseOf(f), fig = (g) => (pup ? puppet(st, g, p) : fencer(st, g, p));
  // the steel's streak goes under the blade that makes it
  if (name === 'fence' || (name === 'riposte' && !f.second)) p.streak = j === 6 ? 30 : j === 7 ? 15 : 0;
  // the crack of the whip: where the mouth has been since the key before, in its own reds (only drawn: the blow is the
  // neck and the mouth, so that it can be jumped)
  let crack = null;
  if (name === 'whip' && (j === 6 || j === 7)) {
    const ghost = (g) => { const s2 = stage(k, { ...g, live: 0 }), r = f.second ? puppet(s2, g, puppetPose(g)) : fencer(s2, g, poseOf(g)); return r.head; }, a = ghost({ ...f, j: j - 1 }), b = ghost(f);
    const c = j === 6 ? [mix(a, b, 0.6)[0], min(a[1], b[1]) - 9] : [b[0] + 4, a[1] + 2];
    crack = Array.from({ length: 13 }, (_, i) => { const t = 0.12 + (i / 12) * 0.88, m = (n) => (1 - t) ** 2 * a[n] + 2 * t * (1 - t) * c[n] + t * t * b[n]; return [m(0) + 5, m(1) - 2]; });
  }
  const r = fig(f);
  if (name === 'fence' || (name === 'riposte' && !f.second)) { if (f.live) st.hit(mix(r.arm, r.out, 0.35), add(r.tip, dir(p.blade), -5), 6); st.aim(r.tip); }
  else if (name === 'latch') { if (f.live) st.hit(pup ? at(r.col, 13, -8) : at(r.n, 10, -5), at(r.head, 8, 0), 7); st.aim(r.m ? r.m.maw : r.tip); }
  else if (name === 'whip') { if (f.live) { const m = r.head, c = pup ? r.col : r.n; const q = at(m, -14, [0, -5, -9][j - 6]); st.hit(at(c, 20, [-16, -11, -6][j - 6]), q, 6); st.hit(q, at(m, 8, 1), 7); cutTo(st, f, j === 8 ? { near: 62, far: 90 } : { top: -62, low: -35, near: 39, far: 103 }); } else st.aim(r.m ? r.m.maw : r.tip); if (f.live) st.aim(r.m.maw); }
  else if (name === 'riposte') { if (f.live) { st.hit(at(r.col, 13, -10), at(r.head, -12, j === 6 ? 2 : -7), 6); st.hit(at(r.head, 5, 2), at(r.head, 7, 2), 7); } st.aim(r.m ? r.m.maw : at(r.col, 0, -4)); }
  else if (name === 'spring') { if (j < 6) st.aim(r.m ? r.m.maw : r.tip); else st.aim(pup ? [16, -54] : at(r.n, 24, -12)); }
  else st.aim(r.m ? r.m.maw : r.tip);
  const d = st.done({ body: r.body, anch: r.anch, keep }); if (crack) lash(d.F, crack, r.m.maw); return d;
}

// ---------------------------------------------------------------- the leech by itself
export function props(atlas, k) {
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint, oy) => { const st = stage(k, { live: 0 }); paint(st); const d = st.done({ keep }), I = d.F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = PAL.INK; atlas.add(name, I, { ox: d.F.ox, oy: d.F.oy + oy }); };
  for (const [big, fly, crawl, lie] of [[0, 'lee', 'inch', 'lees'], [1, 'wor', 'winch', 'wors']]) {
    const W = big ? 13 : 10.5, n = big ? 58 : 34, pitch = big ? 4.5 : 3.6;
    // in the air: the mouth first and wide, the rest of it streaming after in a wave
    const air = (i) => (st) => { const ph = i * 1.57, C = [0, 0.25, 0.5, 0.75, 1].map((t, q) => [-9 - n * t, -40 + sin(ph - q * 1.25) * (1 + t * 4), W * [0.86, 1.04, 1, 0.8, 0.5][q]]); st.part((L) => worm(st, L, flared([...C.slice(1).reverse(), [-8, R(C[0][1]), C[0][2]]], i & 1 ? 'level' : 'wide'), { pitch, belly: 1, off: i, cut: 1 }), { sep: MAR[0] }); mouth(st, [-8, R(C[0][1])], i & 1 ? 'level' : 'wide'); };
    for (let i = 0; i < 4; i++) frame(fly + i, air(i), -40);
    if (!big) for (let i = 0; i < 3; i++) frame('shot' + i, air(i), -40);
    // along the floor, home: it stretches, takes hold, and humps the rest of itself up after
    const inch = (i) => (st) => { const h = [0, 0.55, 1, 0.5][i] * (big ? 16 : 11), l = n * [1, 0.84, 0.66, 0.82][i], y = -W / 2 + 0.2, C = [[-l, y, W * 0.62], [-l * 0.74, y - h * 0.5, W * 0.95], [-l * 0.48, y - h, W], [-l * 0.2, y - h * 0.4, W], [0, y, W * 0.9]]; st.part((L) => worm(st, L, flared(C, 'shut'), { pitch, belly: 1, off: 2, cut: 1 }), { sep: MAR[0] }); mouth(st, [0, -5], 'shut'); };
    for (let i = 0; i < 4; i++) frame(crawl + i, inch(i), -5);
    frame(lie, (st) => { const y = -W / 2 + 0.4; st.part((L) => worm(st, L, flared([[-n * 0.9, y, W * 0.6], [-n * 0.6, y, W], [-n * 0.3, y - 1, W], [0, y, W * 0.9]], 'shut'), { pitch, belly: 1, off: 2, dull: 1, dark: 0.12, cut: 1 }), { sep: MAR[0] }); mouth(st, [0, -5], 'shut'); }, -5);
  }
}
