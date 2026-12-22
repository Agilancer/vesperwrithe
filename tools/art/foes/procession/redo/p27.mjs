// The Escape Artist (Black Procession 27, the oubliettes). A showman of the dungeon: a lean, double-jointed man bound
// upright in a filthy bone-canvas straitjacket, his head locked in an iron gibbet cage with a waxed moustache, a mad grin
// and one bright eye behind the bars, brass padlocks hung on him like medals, a drag of chain at his ankle with a great
// lock at the end of it. The second form is the escape: the sleeves burst, the arms out of their sockets and too long,
// low on splayed knees like a spider, the cage door hanging open, the chain and its lock his flail.
// Faces right, soles on y = 0. Painted on the redo stage (_stage.mjs). Hand-pixelled grids: the cage near upright, the
// faces, the burst torso at three angles, hands, feet and locks (a torso between its angles has its rows and columns
// slid, never a turned bitmap); drawn in their own frames: the cage thrown back or down (cageJ), the bound jacket sleeve
// over sleeve (jacket), limbs. The great lock, its chain and the loose ends of the sleeves are the game's to hang
// (src/foes/procession_arts/p27.js) wherever a swing does not hold them taut; P27_STILL=1 paints them at rest for a still.
import { stage, joint, sculpt, smear, angOf, ikp, add, sub, dir, at, mix, dim, grid, clamp, lerp, R, sin, cos, abs, min, max, floor, PAL } from './_stage.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_ELEMENTS: EL, FOES_DEAD: D, FOES_GARRISON: GA, ARMS: AR, BOSSES_1: B1, PHOBOS: PH, GORE, ZOMBIE: ZB, ENV } = PAL;
const CV = D.parch, IR = PH.plate, SK = EL.homun, LE = B1.apron, BR = GA.brass, WI = GA.wine.slice(0, 4), EYE = Z.iris, IV = AR.ivory;
const CB = [PH.bone[0], PH.bone[1], PH.bone[2], CV[3], CV[4], CV[5]], CS = [PH.bone[0], PH.bone[1], PH.bone[2], PH.bone[2], CV[3], CV[3]];   // the jacket he is bound in: the same bone, a cooler shadow; and it in shade
const FILTH = [PH.bone[1], ENV.creamH[0], ENV.creamH[1], ENV.creamH[2], ENV.creamH[2], ENV.creamH[3]];   // where years of the floor have got into it
const KEEP = new Set([EYE[0], EYE[3], EYE[4], EL.snow[5], IV[4]]);

const LEG = {
  d: ENV.creamH[1], e: ENV.creamH[2],                                                       // the filth in it
  0: CV[0], 1: CV[1], 2: CV[2], 3: CV[3], 4: CV[4], 5: CV[5],                               // canvas
  a: IR[0], A: IR[1], B: IR[2], C: IR[3], D: IR[4], E: IR[5], F: IR[6], '#': IR[0],          // iron, and the dark inside the cage
  o: SK[0], p: SK[1], q: SK[2], s: SK[3], t: SK[4], u: SK[5],                               // his skin
  j: LE[0], k: LE[1], l: LE[2], m: LE[3], n: LE[4],                                         // leather
  v: BR[0], w: BR[1], x: BR[2], y: BR[3], z: BR[4], Z: BR[5], Q: BR[6],                       // brass
  M: LE[0], h: ZB.hair[0], H: ZB.hair[1],                                                   // moustache, hair
  T: IV[4], U: IV[3], V: IV[2], G: GORE.blood[1], g: GORE.blood[2],                           // teeth, mouth
  Y: EYE[4], O: EYE[3], r: EYE[2], P: EYE[0], W: EL.snow[5],                                // the eye
};
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const g = (s, pal = LEG) => grid(rows(s), pal);

// ---------------------------------------------------------------- hand-pixelled parts
// the cage and the head locked in it (its door's bars are laid over: they go when it hangs open). pivot: the neck
const CAGE = { pivot: [7, 21], img: g(`
  ......CEED......
  .....CE..DC.....
  .....CD..CB.....
  ......CDDC......
  .....BCEFDC.....
  ...CDF#DE#DCB...
  ..DE#tuDEut#CB..
  .DE#ttuDEuut#CB.
  .E##ttuDEuuts#CB
  DEEFFFEEEEEDDDCC
  BCCCCCBBBBBBBBBA
  E##hqppppspph#CB
  E##hpWYYpttpo#CB
  E##hsYPYpstuo#CB
  D##hMsspsttuM#CB
  D##hTMsMMstMT#CB
  D##hTTMMMMMTT#CB
  D##hqTVTTVTTq#CB
  C###qsTTVTqp##BB
  C####pqstsp##BA
  DEEEDDDDCCCCCBBA
  .BCCCBBBBBBAAAA.`) };
const BARS = [[4, 11, 19], [12, 11, 19]];   // the near one beside his eye, the far one past the end of his grin
// the door swung out on its hinge, seen nearly edge on
const DOOR = { pivot: [0, 1], img: g(`
  DE.......
  CDEDC....
  B.C.DDC..
  C.C.C.DE.
  B.C.C.C.D
  C.C.C.C.C
  B.C.C.C.C
  C.C.C.C.C
  B.C.C.C.C
  CDDCC.C.B
  B..CBCDCB
  ......BBA`) };

// the jacket when it has burst: down over his knees, the canvas torn from the ribs, the straps let go. pivot: the hips
const BURST = { pivot: [6, 17], img: g(`
  .............23443322.....
  ..........2344555443321...
  ........23455555544433221.
  ......2345555444433332221.
  .....23455554433223332211.
  ....2345554433211233222110
  ...23455543322stts13332211
  ...2455543321uutssq1233221
  ..24555433210qppqqsp122211
  ..2455433321utuuttsq11211.
  ..345543321sqppppqsp0111..
  .2455433210ututttsqp10....
  .245543321sqppppqqsp......
  .345443321qtutttssq.......
  .kmnnmmllkkpqppqqsp.......
  .lmmmlllkk0qsttssq........
  .12332211000pqqqp.........
  .2344332211110............
  .234433322110.............
  ..2d4.3321.1..............
  ..2...33..................`) };

// the jacket as it comes off him, in the bound man's cooler canvas. WORN: split down the breast, the far half and the
// skirt still on him (pivot: the hips, as BURST_UP). FLAP: the near half torn away by the arm that was in it; FLAP2: the
// far half; each spread in the air, then turning over (hand-painted, not turned); SKIRT: slipping; the last three: on the floor
const JK = { ...LEG, 0: CB[0], 1: CB[1], 2: CB[2] }, jk = (px) => g(px, JK);
const WORN = { pivot: [8, 23], img: jk(`
  ...................
  .........4.........
  ..........33222....
  .........44433221..
  ..........4433322..
  .........34443322..
  ..........444332221
  .........5443322221
  ..........mmllllkkk
  .......E.nllkkkkkk.
  ......E.C.3322211..
  .........54433221..
  ..........4433322..
  .........444333221.
  ..........443332211
  .........4443332211
  ..........33322211.
  ..3......334332211.
  ..43...3.33322221..
  ..34433223332221...
  ..kmnnmmmllllkkkk..
  ..1222111111100000.
  ..2344433322233221.
  ..2454433212233221.
  .23454432112333221.
  .23454433212333221.
  .2345443321233321..
  .2d44.3321.1332.1..
  ..2d..22...12......`) };
const FLAP = { pivot: [11, 7], air: jk(`
  .......2333..............
  ....23455543322..........
  ..2345555444433221.......
  .234555543333222211......
  .3455544432kk22211.......
  2345554433nnmmlk221......
  23455443322.21mllk21.....
  .2344433221..221lkk1.....
  .12343322211...2221kk....
  ..2333222.21....2211k....
  ..12.2211........1221E...
  ...1..221..........21C...
  .......21................`), turn: jk(`
  ...23...........332......
  ..2443........234443.....
  ..34554322..23455443.....
  ...3455544334555544321...
  ....34555555554443332211.
  .E...23455554444mm322211.
  C.kkllmmnnn443322llk2211.
  .C...12334433322211.k21..
  .......1233322211........
  ........12.2221..........
  .............21..........`), floor: jk(`
  .........2333............
  ....23344554432..........
  ..2345554433nmmk3322.....
  .122333322112llk222211...`) };
const FLAP2 = { pivot: [11, 7], air: jk(`
  ............2333......
  .........34555544.....
  ......2345555443332...
  ....23455554433322211.
  ...234555444333222211.
  ...2344nnnmmmlllk2211.
  ...23443332222111kkk1.
  ..2344433222111....E..
  ..23443322111.....C...
  .2344332221...........
  .2343322.11...........
  .13322.1..............
  ..121.................`), turn: jk(`
  .............233........
  ..2332.....234443.......
  .2345543.23455443.......
  .234555443455554321.....
  ..23455555555443322211..
  ...2345555444333222111..
  ....12344mmmm33322221...
  ......1233lllkk3222.....
  ........122211kkk21.....
  ..........1.2..1kkE.....
  .................C......`), floor: jk(`
  .......2333..........
  ....34455443322......
  ..3344433llmm3332221.
  .1222211122kk2221111.`) };
const SKIRT = { pivot: [8, 2], air: jk(`
  .kmnnmmmllllkkk.
  .23444332223321.
  .23554332123321.
  234544332123322.
  234543321123332.
  .24443.321.3322.
  .2d4...22...21..`), low: jk(`
  ..mnnmmllllkk...
  .2344433322221..
  2345543322332221
  2d34433211322111`) };
// the lock on his chest and the one that shuts the cage: body, shackle, keyhole
const BIG = { pivot: [3, 0], img: g(`
  ..DEC..
  .E...C.
  .E...B.
  xzZQZyx
  yzZkzyw
  yzykyxw
  yyykyxw
  wxyyxww
  .vwwwv.`) }, BIGS = { pivot: [3, 0], img: g(`
  ..xzy..
  .z...x.
  .z...w.
  CEFFEDC
  DEEaEDB
  DEDaDCB
  DDDaDCB
  BCDDCBB
  .ABBBA.`) };
// the same burst jacket when he stands, and when he lies along the floor (lean: the angle each is painted at)
BURST.lean = 50; BURST.near = [8, -15]; BURST.far = [14, -15]; BURST.neck = [21, -12];
const BURST_UP = { lean: 12, pivot: [8, 23], near: [-3, -18], far: [6, -18], neck: [3, -21], img: g(`
  .......23443......
  .....2344554332...
  ...234555544333221.
  ..23455554443332222
  ..34555554433322221
  .234555544s32233321
  .34555543stts122331
  .3455554321uts11221
  .2455554321pqsp111.
  .345554321uuttsq10.
  .345554321sppppqs..
  .245554321tuuttsq..
  .345543321qppppqp..
  .345543321stuttsq..
  .234543321qppppqp..
  ..34543321sttusq...
  ..34443221qpppqp...
  ..23443221ssttsq...
  ..23443221qqqsqp...
  ..kmnmmllkkpqsq....
  ..lmmlllkk0pqqp....
  ..1233221100qpq....
  ..2344332211000....
  ..2344433221110....
  ..23443322111......
  ...2d4.332111......
  ...2...33..1.......
  ........2..........`) };
const BURST_FLAT = { lean: 90, pivot: [5, 6], near: [15, -2], far: [20, -2], neck: [22, 0], img: g(`
  ..........2344433322......
  ......23455555554443322...
  ...23455555554444443333221.
  .2345555443333333322222221.
  2345443k33222222111111122221
  234433ml2211sttsuttsutssp1221
  2333221l20ssptuputtputtspq121.
  .222110k0qpspqsppsppsqpsp0110
  .1.2111.0ppqsqqsqqssqsqp.11..
  ....1.1..pqqpqpqpqpqqp...1...
  ............pppp.............`) };
const LOCK = g(`
  .DED.
  .EaC.
  xzZyx
  yzkyw
  xyyxw
  .www.`), LOCKS = g(`
  .DEC.
  .EaC.
  DFFEC
  DEaDB
  CDDCB
  .BBB.`);
const GREAT = { pivot: [5, 1], img: g(`
  ...DEEDC...
  ..DE..DCB..
  ..E....CB..
  ..E....CB..
  .xyzZZzyyx.
  xyzZQZzzyxw
  xyzzkkzyyxw
  xyyzkkyyxxw
  xyyyykyyxxw
  xyyyykyxxxv
  .wxyyyxxwv.
  ..wwxxwwv..`) };
// its shackle sprung: the hook he throws
const HOOK = { pivot: [5, 1], img: g(`
  .DEEDC.....
  DE..DCB....
  E....CB....
  C....CB....
  .xyzZCByyx.
  xyzZQZzyyxw
  xyzzkkzyyxw
  xyyzkkyyxxw
  xyyyykyyxxw
  xyyyykyxxxv
  .wxyyyxxwv.
  ..wwxxwwv..`) };
const FEET = {
  flat: { pivot: [3, 4], img: g(`
    .sst......
    qsttt.....
    qssttttu..
    pqsssttuut
    .pqq.qq.q.`) },
  toe: { pivot: [5, 6], img: g(`
    .sst....
    qsttt...
    qssttt..
    pqsstts.
    .pqsstt.
    ..pqsttu
    ....qqtu`) },
};
const IRON = g(`
  DEFEDCB
  CDDDCBB
  .AAAAA.`);
// his hands, out of the sleeves: spread on the floor like a spider's, and shut on the chain
const HANDS = {
  floor: { pivot: [5, 0], img: g(`
    ....ssq.....
    ...sttsq....
    ..stuttsq...
    .stusttstq..
    .ts.ts.qtsq.
    ts..ts...tq.
    tq..tq...ts.
    u...t.....u.`) },
  // reaching, the fingers hooked; pointing him out; thrown open to the gallery
  claw: { pivot: [0, 4], img: g(`
    .......st..
    ...qsstts..
    ..sttss....
    psttttsstu.
    psstttsq.su
    .qsttsstt..
    ..qss..qtt.
    ....ss...t.`) },
  point: { pivot: [0, 3], img: g(`
    ..qst......
    .sttsq.....
    psttttttttu
    psstsqsqs..
    .qsstsps...
    ..qsts.....`) },
  palm: { pivot: [5, 7], img: g(`
    ...t.t....
    s.st.t..t.
    ts.sttt.st
    .tsttst.t.
    ..stttsst.
    ..sstttq..
    ...qssq...
    ...qsq....`) },
  grip: { pivot: [3, 6], img: g(`
    .sttst..
    sutsutq.
    tutqtqtq
    qtqtqtsp
    .pspsqq.
    ..stsq..
    ..qsp...`) },
};

// ---------------------------------------------------------------- the clips
//   slip    his guard: bound, he takes a bow so deep the blow goes over him; freed, he hauls the cage door shut
//   escape  the form he is in to the form he is: a shoulder goes, the sleeves tear, the door bangs open
export const plan = {
  classes: { butt: 'heavy', shackle: 'sweep', scramble: 'sweep', snare: 'sweep' }, distances: { butt: 0, shackle: 0, scramble: 35, snare: 0 }, stride: 3,
  clips(make) {
    make('slip', 10, [2, 2, 5, 6, 6, 5, 3, 5, 5, 5], (j) => ({ slip: j }));
    make('haul', 9, [3, 3, 4, 4, 4, 4, 4, 4, 5], (j) => ({ haul: j }));   // (freed) what he does when the snare has caught: hand over hand
    make('escape', 14, [4, 4, 5, 11, 3, 3, 4, 3, 7, 7, 4, 4, 4, 4], (j) => ({ escape: j }));
  },
};

// ---------------------------------------------------------------- setting down
// a grid set down row by row, each row slid by off(row): how the bound column bends and the cage tilts
function bent(st, L, G, q, off) {
  const [x, y] = st.P(q).map(R), I = G.img, [px, py] = G.pivot;
  for (let r = 0; r < I.h; r++) { const o = off(r), d = R(Array.isArray(o) ? o[0] : o), e = Array.isArray(o) ? o[1] : 0; for (let c = 0; c < I.w; c++) { const v = I.get(c, r); if (v >>> 24) L.px(x - px + c + d, y - py + r + e, v); } }
}
// a run of links along points (world): long and edge-on by turns, each a lit top and a dark under
function links(st, pts, o = {}) {
  const Q = []; let need = 0; const gap = o.gap ?? 3.4;
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); let t = need; while (t <= l) { const u = l ? t / l : 0; Q.push([...mix(a, b, u), abs(b[0] - a[0]) > abs(b[1] - a[1])]); t += gap; } need = t - l; }
  st.part((L) => Q.forEach(([x, y, flat], i) => {
    const [X, Y] = st.P([x, min(-2, y)]).map(R);
    if (i & 1) { if (flat) L.rect(X - 1, Y, 3, 1, IR[3]); else L.rect(X, Y - 1, 1, 3, IR[3]); L.px(X, Y, IR[2]); if (flat) L.px(X - 1, Y, IR[5]); else L.px(X, Y - 1, IR[5]); }
    else { L.rect(X - 1, Y - 1, 3, 3, IR[3]); L.px(X, Y, IR[0]); L.px(X - 1, Y - 1, IR[5]); L.px(X, Y - 1, IR[4]); L.px(X - 1, Y, IR[4]); L.px(X + 1, Y + 1, IR[2]); }
  }), { sep: IR[0] });
}

// ---------------------------------------------------------------- the parts
// the cage on its neck at q; tilt: px each row slides per row above the neck; open: the door hangs out
function cage(st, q, o = {}) {
  const tl = o.tilt || 0, off = (r) => (21 - r) * tl, [px, py] = CAGE.pivot, cell = (c, r) => at(q, c - px + R(off(r)), r - py);
  st.part((L) => {
    bent(st, L, CAGE, q, off);
    const dot = (c, r, v) => { const [x, y] = st.P(cell(c, r)).map(R); L.px(x, y, v); };
    if (!o.open) for (const [c, r0, r1] of BARS) for (let r = r0; r <= r1; r++) dot(c, r, r < r0 + 5 ? IR[4] : IR[3]);
    if (o.blink) { dot(5, 12, SK[1]); dot(6, 12, SK[1]); dot(7, 12, SK[1]); }
  }, { sep: IR[0] });
  if (o.open) st.part((L) => bent(st, L, DOOR, cell(14, 10), () => 0), { sep: IR[0] });
  return { eye: cell(6, 12), maw: cell(9, 16) };
}
// a leg: wine tights torn off below the knee, a bare shin, an ankle iron, a bare foot
// (deep: a step further into shadow, for the bound man, whose legs stand close: ink between them)
function leg(st, h, kn, an, far, mode = 'flat', deep = false) {
  const Rs = far ? dim(SK, deep ? 2 : 1) : SK, Rw = far ? dim(WI, 1) : WI, F = FEET[mode] || FEET.flat;
  st.part((L) => {
    st.stamp(L, far && deep ? shade(F.img) : F.img, F.pivot, at(an, 0, mode === 'toe' ? 5 : 4), mode === 'splay');
    st.limb(L, kn, an, 2.6, 1.5, Rs, { belly: 0.35, at: 0.3, base: 0.56, contrast: 0.55 });
    // the tights end in a ragged cuff under the knee, its edge in shadow
    const cut = mix(kn, an, 0.42), d = sub(an, kn), n = Math.hypot(...d) || 1, u = [d[0] / n, d[1] / n], c = st.P(cut);
    st.limb(L, kn, cut, 2.9, 2.6, Rw, { belly: 0, base: 0.46, contrast: 0.6, cap: 0.5 });
    st.limb(L, h, kn, 3.9, 3, Rw, { belly: 0.18, base: 0.5, contrast: 0.62 });
    for (const [t, l] of [[-2, 2], [-1, 1], [1, 1], [2, 3]]) for (let q = 0; q < l; q++) L.px(R(c[0] - u[1] * t + u[0] * q), R(c[1] + u[0] * t + u[1] * q), Rw[1]);
    st.stamp(L, far && deep ? shade(IRON) : IRON, [3, 1], at(an, 0, -1));
  }, { sep: deep ? IR[0] : SK[0], sepAll: deep && !far });
}

// ---------------------------------------------------------------- the two figures
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2], TUG = [-3, -6, -9, -5, -3, -6, -9, -5];
const knee = (h, a, l1, l2, b) => ikp(h, a, l1, l2, b).mid;
// ---- bound
// the cage at any tilt (degrees forward), drawn bar by bar in its own frame so the iron keeps its size
const FACE = {
  up: g(`
    ....qpp....
    ..qsppsts..
    .hqpWYYpstu
    .hqpYPYsstu
    .hqsOOsstuu
    .hqsstsMMMt
    .hqqsMTTTTM
    ..hqTTGGGTT
    ..hqTGGgTTq
    ...hqTTTsq.
    ....qsstq..`),
  down: g(`
    ...hqpps..
    ..hqpWYps.
    .hqspYPYst
    hqsspsOstu
    hTMspssstu
    hTTMMpsttu
    .qTTMMMsu.
    ..pTTTMMT.
    ...pqTTT..
    .....pq...`),
  side: g(`
    .hhhqqq...
    qqsppps...
    qTsssppp..
    pTMssWYp..
    pTTMsYPYs.
    qTTMsssYs.
    qTTMpstss.
    pTTMsttu..
    .TMsstuu..
    ..uuut....`),
};
const SHUT = { [EYE[0]]: SK[0], [EYE[3]]: SK[1], [EYE[4]]: SK[1], [EL.snow[5]]: SK[1] };
function cageJ(st, q, tilt, o = {}) {
  const J = joint(st.P(q), 180 - tilt, 5), up = J.a > 180, side = Math.abs(tilt) > 68;
  const ln = (L, a, b, c) => { const A = J.at(...a), B = J.at(...b); L.line(R(A[0]), R(A[1]), R(B[0]), R(B[1]), c); };
  const lit = (t) => (J.n[0] * t * -0.55 + J.n[1] * t * -0.8 > 0);
  st.part((L) => {
    L.poly(J.pts([[1, -7], [11, -8], [14, -6.5], [16.5, -3], [17, 0], [16.5, 3], [14, 6.5], [11, 8], [1, 7]]), IR[0]);
    sculpt(L, J.pts([[11, -5], [14, -4.6], [16, -2], [16.4, 0], [16, 2.4], [14, 4.6], [11, 5]]), SK, { bevel: 3, base: 0.66, contrast: 0.5 });
    const F = side ? FACE.side : tilt < 0 ? FACE.up : FACE.down, c = J.at(6.5, 0.4).map(R);
    for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) { let v = F.get(x, y); if (!(v >>> 24)) continue; if (o.shut && SHUT[v]) v = SHUT[v]; const X = c[0] - 5 + x, Y = c[1] - 5 + y, [a, b] = J.st(X, Y); if (a > 0.5 && a < 12 && abs(b) < 7) L.px(X, Y, v); }
    if (!o.open) for (const t of [-4.2, 4.8]) ln(L, [2, t], [11, t], IR[4]);
    for (const t of [-7.5, 6.8]) { const l = lit(t); ln(L, [1, t], [11, t], IR[l ? 5 : 3]); ln(L, [1, t + (t < 0 ? 1 : -1)], [11, t + (t < 0 ? 1 : -1)], IR[l ? 3 : 2]); }
    for (const t of [-6.6, -2.6, 2.4, 6]) { ln(L, [12, t], [15, t * 0.72], IR[lit(t) ? 5 : 3]); ln(L, [15, t * 0.72], [17, t * 0.15], IR[lit(t) ? 4 : 3]); }
    const hoop = (s0, w, hi, lo) => { for (let n = -w * 2; n <= w * 2; n++) { const t = n / 2, f = (t + w) / (2 * w); const a = J.at(s0 + 0.6, t), b = J.at(s0 - 0.6, t); L.px(R(b[0]), R(b[1]), IR[f < 0.5 ? lo : lo - 1]); L.px(R(a[0]), R(a[1]), IR[(lit(1) ? f > 0.55 : f < 0.45) ? hi : hi - 1]); } };
    hoop(1, 7.4, 4, 2); hoop(11.4, 8, 5, 3);
    const r = J.at(20, 0).map(R); for (const [x, y, v] of [[-1, -2, 4], [0, -2, 5], [1, -2, 4], [-2, -1, 5], [-2, 0, 4], [-2, 1, 3], [2, -1, 4], [2, 0, 3], [2, 1, 2], [-1, 2, 3], [0, 2, 3], [1, 2, 2]]) L.px(r[0] + x, r[1] + y, IR[v]);
    const cr = J.at(17.4, 0).map(R); L.rect(cr[0] - 1, cr[1] - 1, 3, 2, IR[4]); L.px(cr[0] - 1, cr[1] - 1, IR[6]);
  }, { sep: IR[0] });
  if (o.open) st.part((L) => { const h = J.at(11, 7).map(R); L.blit(DOOR.img, h[0], h[1] - 1); }, { sep: IR[0] });
  const w = (a, b) => { const v = J.at(a, b); return [v[0] - st.frame.ox, v[1] - st.frame.oy]; };
  return { eye: w(8, 0), maw: w(4, 2), top: w(20, 0), mid: w(9, 0), throat: tilt < -14 ? at(w(-1, 7), 3, 1) : w(1, 5) };   // (thrown back, the lock hangs clear of his jaw)
}
// the head on its neck: the hand-pixelled cage while it is near upright, the drawn one when it is thrown back or down
function headAt(st, q, tilt, o = {}) {
  if (abs(tilt) > 14) return cageJ(st, q, tilt, o);
  const h = cage(st, q, { tilt: Math.tan(tilt * 0.01745), blink: o.shut, open: o.open }); return { ...h, top: at(q, R(tilt * 0.35), -20), mid: at(q, R(tilt * 0.17), -10), throat: at(q, 5, 0) };
}
// a hand-pixelled part one step into shadow
const RAMPS = [SK, IR, LE, BR, CV], shadeMap = new Map(); for (const r of RAMPS) r.forEach((c, i) => shadeMap.set(c, r[max(0, i - 1)]));
const shadeC = new Map(); function shade(I) { if (!shadeC.has(I)) { const o = I.crop(0, 0, I.w, I.h); for (let n = 0; n < o.d.length; n++) if (shadeMap.has(o.d[n])) o.d[n] = shadeMap.get(o.d[n]); shadeC.set(I, o); } return shadeC.get(I); }

// the jacket, piece by piece in two frames (the skirt on the hips, the chest on the ribs): the far sleeve wraps under,
// the near one over it, a strap pulls their ends round behind him to a buckle, two straps cross on his chest
function jacket(st, p) {
  const F0 = st.frame, W = (q) => [q[0] - F0.ox, q[1] - F0.oy], r = p.roll || 0, br = p.br || 0;
  const Jh = joint(st.P([p.hx, p.hy]), 180 - p.lean, 3), J = joint(Jh.at(2.4, 0), 180 - p.lean - p.curl, 3);
  const T6 = (Rp, v) => Rp[clamp(floor(clamp(v) * 5.999), 0, 5)];
  // cloth: folds [s at t = 0, slope, depth] cut across a piece, each with a lit lip above it; filth: [s, t, rs, rt] patches
  // long: creases that run along it [t at s0, s0, s1, slope, depth]
  const cloth = (X, folds, filth, long = []) => (x, y, v) => {
    const [s, t] = X.st(x, y);
    for (const [t0, s0, s1, b, k] of long) if (s >= s0 && s < s1) { const d = t - (t0 + b * (s - s0)); if (d >= -0.5 && d < 0.5) v -= k; else if (d >= -1.5 && d < -0.5) v += k * 0.3; }
    for (const [a, b, k, t0 = -9, t1 = 9] of folds) { if (t < t0 || t > t1) continue; const d = s - (a + b * t); if (d >= 0 && d < 1) v -= k; else if (d < 0 && d >= -1) v += k * 0.4; }
    for (const [fs, ft, rs, rt] of filth || []) { const u = (s - fs) / rs, w = (t - ft) / rt; if (u * u + w * w < 1) return { c: T6(FILTH, v) }; }
    return v;
  };
  const strap = (L, a, b) => { const A = J.at(...a), B = J.at(...b), n = Math.ceil(max(abs(B[0] - A[0]), abs(B[1] - A[1]))); for (let i = 0; i <= n; i++) { const x = R(lerp(A[0], B[0], i / n)), y = R(lerp(A[1], B[1], i / n)); L.px(x, y, LE[4]); L.px(x, y + 1, LE[3]); L.px(x, y + 2, LE[1]); } };
  const sl = 14 + br, sh = [sl - 1.5 + r, -4.2], el = [2.6 + r * 0.8, -8.4 - r * 0.5], hand = [7.8 + r * 0.3, 7.4];
  const li = (a, b, w0, w1, Rp, o) => (L) => st.limb(L, W(J.at(...a)), W(J.at(...b)), w0, w1, Rp, o);
  // the skirt: short, torn, its folds hung from the waist
  st.part((L) => {
    const tk = [[-4.6, 3, 0.36], [-0.6, -1, 0.26], [2.4, 4, 0.4], [5.2, -2, 0.24]];   // [across, where it dies out, how deep]
    sculpt(L, Jh.pts([[5, -5], [5, 4.8], [1, 6], [-3, 7.4], [-6.6, 7.8], [-5.4, 5.4], [-8.4, 3.6], [-6.4, 1.4], [-7.6, -0.6], [-5.6, -2.4], [-9.4, -4.8], [-7, -7.4], [-3, -7], [1, -5.8]]), CB, { bevel: 2, base: 0.62, contrast: 0.5, dome: 0.34, fn: (x, y, v) => {
      const [s, t] = Jh.st(x, y), u = t * (1 + s * 0.035); let w = v; for (const [q, top, k] of tk) { if (s > top) continue; const d = u - q; if (abs(d) < 0.55) w -= k; else if (d > 0 && d < 2.2) w -= k * 0.35; else if (d < 0 && d > -1.2) w += k * 0.25; }
      return s < -4.6 && (t < -2 || t > 3) ? { c: T6(FILTH, w) } : w; } });
  }, { sep: CB[0] });
  // the far arm: over its shoulder and round under the other
  st.part(li([sl - 2, 4.4], [4, 8], 3, 2.8, CS, { belly: 0.1, base: 0.5 }), { sep: CB[0] });
  st.part((L) => {
    const M = sculpt(L, J.pts([[-1, -5], [4, -6], [9, -7.2], [sl - 1, -6.2], [sl + 2, -3], [sl + 2.6, 1], [sl, 5], [9.6, 6.4], [5, 6], [-1, 5]]), CB, { bevel: 3, base: 0.42, contrast: 0.5 });
    strap(L, [sl + 0.5, -4], [4, 6.4]); strap(L, [sl + 0.5, 4.6], [5, -5]);
    for (let t = -5; t <= 5; t++) { const c = J.at(-0.4, t).map(R); if (M.a(c[0], c[1])) { L.px(c[0], c[1], LE[t < -1 ? 4 : 3]); L.px(c[0], c[1] + 1, LE[1]); } }   // the waist strap
  }, { sep: CB[0] });
  st.part((L) => { const a = J.at(2.6, 8), b = J.at(0.8, -5.6), X = joint(a, angOf(a, b), 3); li([2.6, 8], [0.8, -5.6], 2.8, 2.5, CB, { belly: 0.1, base: 0.5, contrast: 0.5, fn: cloth(X, [], [[3, 1, 3.4, 2]], [[0.2, 2, 13, 0.04, 0.22]]) })(L); }, { sep: CB[0] });
  // the near arm over it: shoulder to elbow, elbow up across him to the far side
  st.part((L) => { const a = J.at(...sh), b = J.at(...el), X = joint(a, angOf(a, b), 3); li(sh, el, 3.8, 3.5, CB, { belly: 0.16, base: 0.7, contrast: 0.6, fn: cloth(X, [[9.4, 0.35, 0.3, -5, 1.5]], [[10, 1.8, 2, 1.6]], [[1.4, 1, 5, -0.1, 0.24]]) })(L);
    for (let t = -4; t <= 4; t++) for (let q = 0; q < 2; q++) { const c = X.at(6 + q, t).map(R); if (L.a(c[0], c[1])) L.px(c[0], c[1], LE[q ? 1 : t > 1 ? 2 : 4]); }   // the band round it
  }, { sep: CB[0] });
  st.part((L) => { const a = J.at(...el), b = J.at(...hand), X = joint(a, angOf(a, b), 3), n = X.st(...b)[0]; li(el, hand, 3.6, 3, CB, { belly: 0.08, base: 0.74, contrast: 0.6, cap: 2, fn: cloth(X, [], [[7.4, 2.6, 3.4, 1.2]], [[-1.4, 2, 9, 0.16, 0.26], [1.6, 1, 7, -0.12, 0.3]]) })(L);
    // the strap on the sleeve's end, and its buckle
    for (let t = -3; t <= 3; t++) for (let q = 0; q < 3; q++) { const c = X.at(n - 1.4 + q, t).map(R); L.px(c[0], c[1], q === 1 && abs(t) < 2 ? IR[t < 0 ? 6 : 4] : LE[t < -1 ? 4 : t > 1 ? 1 : 3]); }
  }, { sep: CB[0] });
  // the collar
  st.part((L) => { sculpt(L, J.pts([[sl, -5], [sl + 3.4, -4], [sl + 5, -3.6], [sl + 5, 4], [sl + 3, 4.6], [sl, 5.4]]), CB, { bevel: 1.8, base: 0.6, contrast: 0.5 }); }, { sep: CB[0] });
  return { neck: W(J.at(sl + 3.6, 1)), hang: W(J.at(5.4 + (p.reach || (p.lean + p.curl < -15 ? -3.4 : 0)), 7.6 - (p.reach ? 2 : 0))), knot: W(J.at(2, -10.6)), sh: W(J.at(sl, 0)), belly: W(J.at(4, 5)), J };
}
const HIPB = -29, tall = (y) => y - 3.4 * clamp((-y - 9) / 20);   // (the poses were keyed on shorter legs: he stands 3 px higher on these, and lies where he lay)
// a pose: hx, hy the hips; lean, curl the back (degrees forward); tilt the cage's own; aN, aF [x, px lifted, foot]; roll: the
// near shoulder working; jump: the lock on his chest thrown up; shut: his eye
const BASE = { hx: 1, hy: HIPB, lean: -9, curl: 6, tilt: -7, aN: [-4, 0, 'flat'], aF: [8, 1, 'toe'], roll: 0, jump: 0, swing: 0, br: 0 };
function boundFig(st, p) {
  p = { ...BASE, ...p };
  const hip = [p.hx, p.hy], ank = ([x, u, m]) => [x, -5 - u - (m === 'toe' ? 1 : 0)], aN = ank(p.aN), aF = ank(p.aF);
  const hN = at(hip, -1, 1), hF = at(hip, 2, 1);
  leg(st, hF, p.kF || knee(hF, aF, 14, 14, -1), aF, true, p.aF[2], true); leg(st, hN, p.kN || knee(hN, aN, 14, 14, -1), aN, false, p.aN[2], true);
  const T = jacket(st, p);
  const hd = headAt(st, T.neck, p.tilt, { shut: p.shut, open: p.open });
  if (p.throat !== 0) st.part((L) => st.stamp(L, BIGS.img, BIGS.pivot, at(hd.throat, R(p.swing * 0.6), -1)), { sep: IR[0] });
  st.part((L) => st.stamp(L, BIG.img, BIG.pivot, at(T.hang, R(p.swing), -R(p.jump))), { sep: CB[0] });
  const x0 = min(hip[0], T.sh[0]) - 8, x1 = max(hip[0], T.sh[0], hd.mid[0]) + 8, y0 = min(hd.top[1] + 4, T.sh[1] - 5, hip[1] - 7), low = min(0, max(aN[1], aF[1]) + 5);
  return { ...T, hd, aN, aF, body: [x0, y0, x1 - x0, low - y0] };
}
// a strip of canvas hanging from q: n px long, its foot carried dx aside
function drapeEnd(st, L, q, n, dx, dark) {
  const Rp = dark ? dim(CV, 1) : CV, [x, y] = st.P(q).map(R);
  for (let r = 0; r <= n; r++) { const t = r / n, o = R(dx * t * t), w = r === n ? 1 : r > n - 2 ? 2 : 4; for (let c = 0; c < w; c++) L.px(x + o + c, y + r, r < 2 ? LE[3 - (c > 2)] : r > n - 2 ? IR[c ? 3 : 5] : Rp[clamp([4, 4, 3, 2][c] - (r % 6 === 5 ? 1 : 0) - (t > 0.8 ? 1 : 0), 0, 5)]); }
}
// a sleeve torn off short: canvas from the shoulder, creased across, to a ragged mouth t of the way to the elbow
function sleeve(st, L, a, b, w0, w1, Rp) {
  const A = st.P(a), B = st.P(b), J = joint(A, angOf(A, B), 3), n = Math.hypot(B[0] - A[0], B[1] - A[1]);
  st.limb(L, a, b, w0, w1, Rp, { belly: 0.15, base: 0.5, contrast: 0.6, fn: (x, y, v) => { const [s, t] = J.st(x, y), c = (s + t * 0.7 + 40) % 7; return v + (c < 1 ? -0.24 : 0); } });
  for (const [t, l] of [[-w1, 4], [-w1 * 0.3, 2], [w1 * 0.5, 5], [w1, 2]]) { const q = J.at(n, t); L.line(R(q[0]), R(q[1]), R(q[0] + J.u[0] * l), R(q[1] + J.u[1] * l), Rp[t < 0 ? 4 : 2]); }
}
// an arm out of its socket: a short upper arm in what is left of its sleeve, a forearm twice too long, a hand
function longArm(st, s, e, w, H, far) {
  const Rs = far ? dim(SK, 1) : SK, Rc = far ? dim(CV, 1) : CV;
  st.part((L) => {
    const A = st.P(e), B = st.P(w), J = joint(A, angOf(A, B), 3), n = Math.hypot(B[0] - A[0], B[1] - A[1]), lit = J.n[0] + J.n[1] * 1.2 < 0 ? 1 : -1;
    st.stamp(L, H.img, H.pivot, w, !!H.flip);
    st.limb(L, e, w, 2.7, 1.5, Rs, { belly: 0.3, at: 0.2, base: 0.55, contrast: 0.55, fn: (x, y, v) => { const [q, t] = J.st(x, y); const k = R(t * lit); return k === 0 && q > n * 0.3 && q < n * 0.8 ? v - 0.2 : k < -1 ? v - 0.12 : k > 0 ? v + 0.1 : v; } });
    const m = st.P(mix(e, w, 0.9)).map(R); L.rect(m[0] - 2, m[1] - 1, 5, 2, LE[2]); L.rect(m[0] - 2, m[1] - 1, 2, 1, LE[4]); L.px(m[0] + 1, m[1] - 1, IR[5]);   // the strap still on his wrist
    sleeve(st, L, s, mix(s, e, 0.82), 4, 3.4, Rc);
    const q = st.P(e).map(R); L.rect(q[0] - 2, q[1] - 2, 4, 4, Rs[3]); L.rect(q[0] - 2, q[1] - 2, 3, 2, Rs[5]); L.rect(q[0] + 1, q[1] + 1, 1, 1, Rs[1]);        // the point of the elbow
  }, { sep: far ? CV[0] : SK[0] });
}
// ---- the poses
// a track: [[key, { field: value }], ...]; each field runs on its own, numbers and points easing between the keys that
// name it, everything else held. In a move that carries him the x of every point is measured from where it began (the
// feet and hands that are down stay down): `ride` takes the root's way off again
const XY = new Set(['hip', 'aN', 'aF', 'nw', 'fw', 'lk', 'kN', 'kF', 'ne', 'fe', 'via']);
const HOLD = new Set(['open', 'shut', 'back', 'nb', 'fb', 'nfoot', 'coils', 'tie']);   // these switch, they do not ease
function track(T, j) {
  const o = {}, F = new Set(T.flatMap(([, p]) => Object.keys(p)));
  for (const q of F) {
    const K = T.filter(([, p]) => q in p); let i = 0; while (i + 1 < K.length && K[i + 1][0] <= j) i++;
    const [t0, p0] = K[i], n = K[i + 1], a = p0[q]; if (!n || j <= t0 || HOLD.has(q) || a === null || n[1][q] === null) { o[q] = j < t0 ? undefined : a; if (o[q] === undefined) delete o[q]; continue; }
    const b = n[1][q], u = (j - t0) / (n[0] - t0); o[q] = typeof a === 'number' ? lerp(a, b, u) : Array.isArray(a) ? a.map((v, m) => (typeof v === 'number' ? lerp(v, b[m], u) : u > 0.5 ? b[m] : v)) : a;
  }
  return o;
}
const ridden = (f) => (f.live || f.atk >= 0 ? R((f.reach || 0) * clamp((f.j - 4) / 4)) : 0);
function ride(p, dx) { if (dx) for (const q of Object.keys(p)) if (q === 'hx') p.hx -= dx; else if (XY.has(q) && Array.isArray(p[q])) p[q] = [p[q][0] - dx, ...p[q].slice(1)]; return p; }

// ---- bound: the chain is on his near ankle
const B_IDLE = { br: [0, 0, 1, 1, 0, 0, 0, 0], roll: [0, 1, 3, 4, 1, 0, 0, 0], jump: [0, 0, 1, 4, 2, 0, 0, 0], swing: [0, 0, -1, 0, 1, 1, 0, -1], tilt: [-8, -5, 4, 9, 3, -9, -12, -10], lean: [-9, -8, -5, -3, -6, -10, -11, -10], hx: [1, 1, 0, 0, 0, 1, 1, 1], tap: [1, 1, 1, 1, 1, 4, 2, 1] };
const B_MOVES = {
  // the whole column drawn back like a bow, then the cage brought down through him
  butt: [
    [0, BASE], [1, { hy: -27, lean: 6, curl: 8, tilt: 10 }], [2, { lean: -20, curl: -8, tilt: -34 }], [3, { hx: 4, hy: -26, lean: -34, curl: -24, tilt: -66, aF: [9, 0, 'flat'], aN: [-4, 0, 'flat'], jump: 0 }], [4, { hx: 6, hy: -25, lean: -40, curl: -26, tilt: -74, jump: 2 }],
    [5, { hx: 4, hy: -29, lean: -4, curl: 4, tilt: -4, aF: [13, 5, 'toe'], aN: [-4, 0, 'flat'] }], [6, { hx: 1, hy: -25, lean: 40, curl: 26, tilt: 60, aF: [16, 0, 'flat'], aN: [-5, 0, 'toe'] }], [7, { hx: -1, hy: -24, lean: 46, curl: 28, tilt: 72, aF: [16, 0, 'flat'], aN: [-6, 1, 'toe'] }], [8, { hx: -1, hy: -24, lean: 48, curl: 27, tilt: 70, jump: 5 }],   // (it stops at the height of a man's belt: a slide goes under it)
    [9, { hx: 1, hy: -23, lean: 48, curl: 24, tilt: 56, jump: 0 }], [10, { hx: 3, hy: -25, lean: 28, curl: 18, tilt: 26, aN: [-4, 0, 'flat'] }], [11, { hx: 3, hy: -27, lean: 6, curl: 8, tilt: 0, aF: [12, 3, 'toe'] }], [12, { lean: -14, curl: 4, tilt: -14, aF: [8, 1, 'toe'] }], [13, BASE]],
  // an arabesque: one leg up behind him with the lock hung over his back, then the kick that brings it round
  shackle: [
    [0, BASE], [1, { hx: 3, hy: -29, lean: 2, curl: 6, aN: [-9, 2, 'toe'], aF: [6, 0, 'flat'] }], [2, { lean: 22, aN: [-18, 9, 'toe'], lk: [-40, -14] }], [3, { hx: 5, hy: -31, lean: 38, curl: 10, tilt: 20, aN: [-25, 17, 'toe'], lk: [-46, -42] }], [4, { lean: 42, tilt: 14, aN: [-26, 19, 'toe'], lk: [-49, -50], jump: 2 }],
    [5, { hx: 4, hy: -30, lean: 14, curl: 4, tilt: 4, aN: [-7, 3, 'toe'], lk: [-34, -13] }], [6, { hx: 2, hy: -30, lean: -16, curl: -4, tilt: -20, aN: [18, 9, 'flat'], lk: [70, -15] }], [7, { hx: 1, lean: -26, curl: -8, tilt: -34, aN: [21, 17, 'flat'], lk: [76, -28] }], [8, { lean: -28, aN: [20, 18, 'flat'], lk: [73, -42] }],
    [9, { lean: -20, curl: 0, tilt: -20, aN: [15, 10, 'toe'], lk: [58, -20] }], [10, { hx: 2, lean: -4, curl: 10, tilt: 8, aN: [6, 4, 'toe'], lk: [34, -11], jump: 4 }], [11, { hy: -26, lean: 6, tilt: 14, aN: [-2, 0, 'flat'], lk: [6, -12], jump: 0 }], [12, { lk: [-18, -12] }], [13, { ...BASE, lk: [-28, -11] }]],
  // folded down to a third of himself, and let go: the cage goes in like a ram and the rest of him behind it
  scramble: [
    [0, BASE], [1, { hy: -23, lean: 14, curl: 14, tilt: 8, aF: [7, 0, 'flat'], aN: [-4, 0, 'flat'] }], [2, { hx: -1, hy: -17, lean: 24, curl: 30, tilt: 28 }], [3, { hx: -4, hy: -13, lean: 30, curl: 42, tilt: 44 }], [4, { hx: -6, hy: -12, lean: 34, curl: 46, tilt: 40, jump: 2 }],
    [5, { hx: 8, hy: -21, lean: 60, curl: 16, tilt: 74, aN: [-5, 0, 'toe'], aF: [5, 0, 'toe'] }], [6, { hx: 17, hy: -21, lean: 84, curl: 4, tilt: 88, aN: [-10, 12, 'toe'], aF: [-3, 9, 'toe'] }], [7, { hx: 26, hy: -16, lean: 88, curl: 2, tilt: 90, aN: [-1, 11, 'toe'], aF: [6, 8, 'toe'] }], [8, { hx: 31, hy: -10, lean: 90, curl: 0, tilt: 90, aN: [5, 6, 'toe'], aF: [12, 3, 'toe'] }],
    [9, { hx: 32, hy: -9, lean: 90, curl: 0, tilt: 86, aN: [6, 1, 'toe'], aF: [13, 0, 'toe'] }], [10, { hx: 33, hy: -20, lean: 104, curl: -4, tilt: 84, aN: [19, 0, 'toe'], aF: [27, 0, 'toe'] }], [11, { hx: 32, hy: -21, lean: 58, curl: 26, tilt: 44, aN: [31, 0, 'flat'], aF: [43, 0, 'flat'] }], [12, { hx: 35, hy: -26, lean: 14, curl: 12, tilt: 4 }], [13, { hx: 36, hy: HIPB, lean: -9, curl: 6, tilt: -8, aN: [31, 0, 'flat'], aF: [43, 1, 'toe'] }]],
};
const B_CLIPS = {
  hurt: [[0, { hx: -2, hy: -28, lean: -20, curl: -6, tilt: -36, jump: 3, shut: 1, aN: [-4, 0, 'flat'], aF: [6, 3, 'toe'] }], [1, { hx: -4, lean: -32, curl: -12, tilt: -58, jump: 5, aF: [2, 6, 'toe'] }], [2, { hx: -4, hy: -27, lean: -24, curl: -8, tilt: -30, jump: 1, shut: 0, aF: [0, 3, 'toe'] }], [3, { hx: -1, hy: -27, lean: 4, curl: 10, tilt: 12, jump: 0, aF: [4, 0, 'flat'] }], [4, { hx: 0, hy: HIPB, lean: -4, curl: 8, tilt: 0, aF: [7, 1, 'toe'] }]],
  dodge: [[0, { hx: 1, hy: -24, lean: 8, curl: 14, tilt: 6, aN: [-4, 0, 'flat'], aF: [7, 0, 'flat'] }], [1, { hy: -20, lean: 18, curl: 18, tilt: 14 }], [2, { hx: -2, hy: -34, lean: 6, curl: 10, tilt: -8, aN: [0, 4, 'toe'], aF: [9, 6, 'toe'], jump: 3 }], [3, { hx: -2, hy: -40, lean: -6, curl: 14, tilt: -16, aN: [1, 12, 'toe'], aF: [10, 13, 'toe'], jump: 0 }], [4, { hx: -1, hy: -37, lean: -4, curl: 14, tilt: -10, aN: [-1, 9, 'flat'], aF: [9, 9, 'flat'] }], [5, { hx: 0, hy: -23, lean: 12, curl: 22, tilt: 18, aN: [-4, 0, 'flat'], aF: [8, 0, 'flat'], jump: 5 }], [6, { hy: -24, lean: 10, curl: 16, tilt: 12, jump: 1 }], [7, { hx: 1, hy: HIPB, lean: -4, curl: 8, tilt: -2, aF: [8, 1, 'toe'], jump: 0 }]],
  // a bow so deep that the blow goes over it, and he looks up out of it, grinning
  slip: [[0, { hx: -3, hy: -28, lean: 26, curl: 20, tilt: 30, aN: [-10, 0, 'flat'], aF: [3, 0, 'flat'] }], [1, { hx: -11, hy: -29, lean: 58, curl: 20, tilt: 70, jump: 3, reach: 5 }], [2, { hx: -16, hy: -28, lean: 70, curl: 24, tilt: 104, jump: 0, reach: 9 }], [3, { hx: -17, hy: -27, lean: 73, curl: 28, tilt: 96 }], [4, { hx: -16, hy: -28, lean: 70, curl: 28, tilt: 82, jump: 1 }], [5, { hx: -14, hy: -29, lean: 62, curl: 25, tilt: 72, jump: 0, reach: 7 }], [6, { hx: -5, hy: -29, lean: 38, curl: 16, tilt: 28, reach: 0 }], [7, { hx: 1, hy: -29, lean: -22, curl: -8, tilt: -34, aN: [-10, 0, 'flat'], aF: [9, 3, 'toe'], jump: 5 }], [8, { hx: 1, hy: -28, lean: -16, curl: 0, tilt: -20, aN: [-7, 3, 'toe'], aF: [8, 0, 'flat'], jump: 0 }], [9, { hx: 1, hy: HIPB, lean: -10, curl: 6, tilt: -10, aN: [-4, 0, 'flat'], aF: [8, 1, 'toe'] }]],
  // struck, he sways the way he always did, and this time does not come back: he goes over like a plank
  death: [[0, { hx: -2, hy: -28, lean: -18, curl: -6, tilt: -36, aN: [-4, 0, 'flat'], aF: [7, 2, 'toe'], jump: 4 }], [1, { hx: -4, hy: -28, lean: -25, curl: -10, tilt: -56, jump: 6 }], [2, { hx: -2, hy: -27, lean: -15, curl: -1, tilt: -28, jump: 0, aF: [8, 0, 'flat'] }], [3, { hx: 1, hy: -26, lean: -1, curl: 8, tilt: 14, shut: 1 }], [4, { hx: 6, hy: -26, lean: 18, curl: 10, tilt: 38, aN: [-3, 0, 'toe'], aF: [8, 0, 'toe'] }], [5, { hx: 12, hy: -23, lean: 38, curl: 8, tilt: 54, aN: [-3, 1, 'toe'], aF: [7, 0, 'toe'] }], [6, { hx: 19, hy: -17, lean: 63, curl: 4, tilt: 74, aN: [-2, 1, 'toe'], aF: [7, 0, 'toe'] }], [7, { hx: 24, hy: -9, lean: 86, curl: 0, tilt: 90, aN: [-2, 1, 'toe'], aF: [6, 0, 'toe'], jump: 3 }], [8, { hy: -11, lean: 87, tilt: 82, aN: [-2, 3, 'toe'], jump: 0 }], [9, { hx: 24, hy: -8, lean: 90, tilt: 90, aN: [-2, 0, 'toe'], aF: [6, 0, 'toe'] }]],
  escape: [[0, { hx: -2, hy: -28, lean: -22, curl: -6, tilt: -40, jump: 4, aN: [-7, 0, 'flat'], aF: [9, 0, 'flat'] }], [1, { hx: 1, hy: -25, lean: 12, curl: 20, tilt: 28, jump: 0, roll: 1 }], [2, { hx: 0, hy: -25, lean: 4, curl: 14, tilt: 24, roll: 5, jump: 4 }], [3, { hx: 2, hy: -28, lean: -12, curl: 2, tilt: 13, roll: 7, jump: 7, swing: -2 }]],
};
function boundPose(f) {
  const j = f.j, a = f.a;
  if (f.name === 'idle') { const q = B_IDLE; return { ...BASE, br: q.br[j], roll: q.roll[j], jump: q.jump[j], swing: q.swing[j], tilt: q.tilt[j], lean: q.lean[j], hx: q.hx[j], aF: [8, q.tap[j], 'toe'], hy: tall(HIPB), shut: j === 3 }; }
  if (f.walk) {
    // knees together, the shins doing the walking; the hips drop on each step, the shoulders go the other way
    const s = f.stride, pn = j, pf = (j + 4) % 8, md = (q) => (LIFT[q] ? 'toe' : 'flat');
    return { hx: 1 + R(cos(a) * 1), hy: tall(HIPB) + [1, 2, 1, 0, 1, 2, 1, 0][j], lean: -4 + sin(a - 0.5) * 6, curl: 8 - sin(a - 0.5) * 9, tilt: -5 + sin(a - 1.6) * 8, aN: [-3 + s * STEP[pn], LIFT[pn], md(pn)], aF: [5 + s * STEP[pf], LIFT[pf], md(pf)], roll: R(sin(a) * 1.4), jump: j % 4 === 2 ? 1 : 0, swing: R(sin(a - 2) * 1.6), br: 0 };
  }
  const p = { ...BASE, ...track(B_MOVES[f.name] || B_CLIPS[f.name] || [[0, BASE]], j) };
  p.hy = tall(p.hy);
  return ride(p, ridden(f));
}
const sweep = (c, q0, q1, over, n = 12) => {
  let a0 = angOf(c, q0), a1 = angOf(c, q1); const r0 = Math.hypot(q0[0] - c[0], q0[1] - c[1]), r1 = Math.hypot(q1[0] - c[0], q1[1] - c[1]);
  if (over && a0 < a1) a0 += 360; if (!over && abs(a1 - a0) > 180) a1 += a1 < a0 ? 360 : -360;
  return Array.from({ length: n + 1 }, (_, i) => add(c, dir(lerp(a0, a1, i / n)), lerp(r0, r1, i / n)));
};
const STEEL = [IR[2], IR[3], IR[5], IR[6]], HIDE = [SK[2], SK[3], SK[4], SK[5]], CLOTH = [CB[2], CB[3], CB[4], CB[5]], GILT = [BR[2], BR[3], BR[5], BR[6]];
// the great lock on the end of its chain, painted (a swing) from the hoist h through `via` to lk
function flail(st, h, lk, via, I = GREAT, back) {
  const pts = via ? [h, via, lk] : [h, lk], sm = []; for (let i = 0; i + 1 < pts.length; i++) for (let t = 0; t < 1; t += 0.25) { if (pts.length === 3) { const u = (i + t) / 2, k = 1 - u; sm.push([k * k * h[0] + 2 * k * u * via[0] + u * u * lk[0], k * k * h[1] + 2 * k * u * via[1] + u * u * lk[1]]); } else sm.push(mix(h, lk, t)); }
  sm.push(lk); links(st, sm); st.part((L) => st.stamp(L, I.img, I.pivot, lk), { sep: IR[0] });
}
// the streaks a straight thrust leaves: hard slivers behind each of the points, longest in the middle, a gap in each tail
function streaks(L, st, q, n, h, Rp, slope = 0) {
  const [x, y] = st.P(q).map(R);
  // two-pixel slivers a hand apart, the lower row a step darker and shorter
  for (let b = -h; b <= h; b += 4) { const l = R(n * (1 - (abs(b) / (h + 3)) * 0.6)); for (let q = 0; q < 2; q++) for (let i = q * 3; i < l * (q ? 0.7 : 1); i++) { if (i > l * 0.62 && i < l * 0.62 + 4) continue; L.px(x - i, y + b + q + R(slope * i), Rp[max(0, (i < l * 0.22 ? 3 : i < l * 0.5 ? 2 : i < l * 0.8 ? 1 : 0) - q)]); } }
}
// a trail in two or three shards along a path, clear of what leaves it: each wider and brighter toward it
function shards(L, st, A, cuts, w) {
  const pt = (t) => { const f = clamp(t) * (A.length - 1), i = min(A.length - 2, floor(f)); return st.P(mix(A[i], A[i + 1], f - i)); };
  cuts.forEach(([t0, t1], n) => { const W = max(1, R(w * (n + 1.4) / (cuts.length + 0.4))), Q = []; for (let t = t0; t <= t1; t += 0.01) { const q = pt(t).map(R); if (!Q.length || Q[Q.length - 1][0] !== q[0] || Q[Q.length - 1][1] !== q[1]) Q.push(q); }
    Q.forEach(([x, y], i) => { const h = i === 0 || i === Q.length - 1 ? max(1, W - 2) : W; for (let r = 0; r < h; r++) L.px(x, y - (h >> 1) + r, GILT[clamp(n + 1 - r + (cuts.length < 3 ? 1 : 0), 0, 3)]); }); });
}
// a swept arc strikes along the half of it the eye still sees
function cut(st, A, r) { const n = A.length - 1, k = R(n * 0.45); st.hit(A[k], A[R((k + n) / 2)], r); st.hit(A[R((k + n) / 2)], A[n], r); }
const STILL = !!(globalThis.process && process.env.P27_STILL);   // a still picture for a sheet: what the game hangs at run time, painted at rest
const core = (q) => at(q, 0, 6);
function bound(st, f, prev) {
  const p = { ...BASE, ...boundPose(f) }, name = f.name, j = f.j, q0 = prev && prev.name === name ? { ...BASE, ...boundPose(prev) } : null;
  const hoist = at([p.aN[0], -5 - p.aN[1]], -2, 0);
  if (p.lk) flail(st, hoist, p.lk, null);
  else if (STILL && name !== 'death') { links(st, [hoist, [hoist[0] - 5, -2], [-25, -2]]); st.part((L) => st.stamp(L, GREAT.img, GREAT.pivot, [-30, -11]), { sep: IR[0] }); }
  const F = boundFig(st, p), anch = { eye: F.hd.eye, slA: F.knot, slB: at(F.knot, 1, 1), an: hoist };
  if (STILL && abs(p.lean) < 50) { const k = F.knot, hang = (dx, n, dk) => st.under((L) => drapeEnd(st, L, at(k, dx, 0), n, -2.5, dk)); hang(-2, 15, false); hang(1, 11, true); }
  if (p.lk) anch.lk = p.lk;
  const dx = f.adv || 0;
  if (name === 'butt') {
    if (j === 6 || j === 7) { const P0 = { ...q0 }, st0 = headPt(P0); const A = sweep([p.hx, p.hy], at(st0, -dx, 0), at(F.hd.top, -3, 0), j === 6); st.part((L) => smear(L, A.map(st.P), 6, STEEL, { side: -1, hard: true })); }
    if (f.live) { st.hit(at(F.hd.mid, -11, 0), mix(F.hd.mid, F.hd.top, 0.45), 7); cutTo(st, f, { top: -62, low: -24, near: 11, far: 41 }); } else st.aim(F.hd.eye);   // (the cage and the neck behind it, not the arc it came down by)
  } else if (name === 'shackle') {
    if (j === 6) { const c = core(p.lk), A = [at(c, -32, 3), at(c, -22, 3), at(c, -11, 2), c]; st.under((L) => shards(L, st, A, [[0, 0.12], [0.24, 0.42], [0.52, 0.76]], 4)); cut(st, A, 4); }
    if (j === 7 || j === 8) { const A = sweep([p.hx, p.hy], core(q0.lk), core(p.lk), false, 10); st.under((L) => shards(L, st, A, [[0, 0.12], [0.3, 0.5]], 4)); cut(st, A, 5); }
    if (p.lk && f.live) st.hit(mix(hoist, p.lk, 0.2), core(p.lk), 6); else st.aim(p.lk ? core(p.lk) : F.hd.eye);
  } else if (name === 'scramble') {
    if (j === 6 || j === 7) st.under((L) => { const t = F.hd.mid; streaks(L, st, at(t, 4, -11), 64, 4, STEEL, j === 6 ? 0 : -0.06); streaks(L, st, at(t, 0, 9), 46, 2, STEEL); });
    st.hit(at(F.hd.mid, name === 'butt' ? -2 : -24, 0), mix(F.hd.mid, F.hd.top, 0.45), 7); if (j < 6) st.aim(F.hd.eye);
  }
  return st.done({ body: F.body, anch, keep: (c) => KEEP.has(c) });
}
// where the top of the cage is in a pose (for the smear that leaves it)
function headPt(p) { const u = (d) => [sin(d * 0.01745), -cos(d * 0.01745)], w = add([p.hx, p.hy], u(p.lean), 4), n = add(w, u(p.lean + p.curl), 20); return add(n, u(p.tilt), 20); }

// ---- freed
// a torso turned a few degrees from the angle it was painted at: rows and columns slid, no pixel lost or made
function turned(st, L, G, q, deg) {
  const [x, y] = st.P(q).map(R), I = G.img, [px, py] = G.pivot, r = (deg * Math.PI) / 180, a = -Math.tan(r / 2), b = sin(r);
  for (let v = 0; v < I.h; v++) for (let u = 0; u < I.w; u++) { const c = I.get(u, v); if (!(c >>> 24)) continue; const dy = v - py, x1 = u - px + R(a * dy), y1 = dy + R(b * x1); L.px(x + x1 + R(a * y1), y + y1, c); }
}
const spin = ([x, y], deg) => { const r = (deg * Math.PI) / 180; return [x * cos(r) - y * sin(r), x * sin(r) + y * cos(r)]; };
const FREE = { hip: [-6, -14], lean: 50, tilt: 9, open: 1, nw: [-10, -65], nH: 'grip', nb: -1, fw: [34, -8], fH: 'floor', fb: -1, aN: [-20, 0], aF: [11, 0], coils: 0, up: 0 };
const UA = 21, FA = 28;
const F_MOVES = {
  // both hands down in front of him, the body hauled back between them like a stone in a sling
  butt: [
    [0, { ...FREE }], [1, { hip: [-10, -14], nw: [6, -40], nH: 'floor', back: 1, aN: [-28, 6], aF: [11, 0] }], [2, { hip: [-17, -15], lean: 56, nw: [24, -8], aN: [-34, 0], aF: [1, 6] }], [3, { hip: [-24, -15], lean: 64, tilt: 18, nw: [24, -8], aN: [-34, 0], aF: [-8, 0] }], [4, { hip: [-28, -14], lean: 70, tilt: 12 }],
    [5, { hip: [-16, -21], lean: 64, tilt: 28, aN: [-34, 0], aF: [-10, 3] }], [6, { hip: [-5, -25], lean: 76, tilt: 60, nw: [24, -8], fw: [34, -8], aN: [-34, 2], aF: [-20, 8] }], [7, { hip: [2, -20], lean: 84, tilt: 74, aN: [-26, 5], aF: [-6, 4] }], [8, { hip: [3, -16], lean: 80, tilt: 68, nw: [24, -8], fw: [34, -8], aN: [-20, 0], aF: [11, 0] }],
    [9, { hip: [0, -15], lean: 68, tilt: 44, nw: [6, -24], fw: [30, -18], nH: 'grip', back: 0 }], [10, { hip: [-4, -14], lean: 58, tilt: 24, fw: [34, -8], nw: [-10, -46], aN: [-20, 0] }], [11, { hip: [-6, -13], lean: 48, tilt: 4, nw: [-16, -62], aN: [-20, 0], aF: [11, 0] }], [13, { ...FREE }]],
  // up on his feet for once, the lock going round over his head; then all of it down on the floor in front of him
  shackle: [
    [0, { ...FREE }], [1, { hip: [-7, -19], lean: 34, tilt: 0, nw: [-10, -74], fw: [32, -26], fH: 'claw', back: 1, aN: [-16, 5], aF: [11, 0] }], [2, { hip: [-6, -25], lean: 16, nw: [-6, -86], lk: [-46, -56], fw: [32, -38], aN: [-14, 0], aF: [8, 5] }], [3, { aF: [6, 0], hip: [-6, -29], lean: 4, tilt: -14, nw: [-2, -94], lk: [-52, -98], fw: [32, -34] }], [4, { hip: [-7, -29], lean: 0, tilt: -20, nw: [-5, -95], lk: [-56, -112], fw: [34, -38] }],
    [5, { hip: [-4, -28], lean: 12, tilt: -6, nw: [14, -92], lk: [6, -140], aF: [11, 5] }], [6, { hip: [0, -23], lean: 38, tilt: 10, nw: [42, -58], lk: [83, -44], via: null, fw: [10, -30], aF: [16, 0] }], [7, { hip: [4, -17], lean: 56, tilt: 26, nw: [46, -30], lk: [86, -11], fw: [-6, -26], aF: [16, 0] }], [8, { hip: [4, -16], lean: 58, tilt: 30, nw: [46, -28], lk: [87, -12] }],
    [9, { hip: [2, -17], lean: 50, tilt: 14, nw: [38, -40], lk: [80, -11], fw: [20, -20], back: 0, aF: [16, 0] }], [10, { hip: [-2, -18], lean: 40, tilt: 0, nw: [10, -66], lk: [48, -82], via: null, fw: [32, -12], fH: 'floor', aF: [13, 5] }], [11, { hip: [-5, -17], lean: 38, tilt: -8, nw: [-4, -76], lk: [-12, -124], fw: [34, -8], aF: [11, 0], aN: [-14, 0] }], [12, { hip: [-6, -14], lean: 48, tilt: 6, nw: [-14, -66], lk: [-50, -52], aN: [-18, 5] }], [13, { ...FREE, lk: [-36, -12] }]],
  // down flat, every limb out and bent up over his back; then across the ground at him, hands first
  scramble: [
    [0, { ...FREE }], [1, { hip: [-8, -12], lean: 62, nw: [-28, -46], aN: [-23, 5], aF: [11, 0] }], [2, { hip: [-9, -11], lean: 76, tilt: 20, nw: [-34, -8], nH: 'floor', nb: 1, fw: [46, -8], aN: [-26, 0], aF: [14, 5] }], [3, { hip: [-10, -9], lean: 88, tilt: 26, nw: [-34, -8], fw: [46, -8], aN: [-26, 0], aF: [17, 0], nb: 1 }], [4, { hip: [-13, -8], lean: 92, tilt: 18, nw: [-34, -8], fw: [46, -8], aN: [-26, 0], aF: [17, 0], nH: 'floor', fH: 'floor', nb: 1 }],
    [5, { hip: [2, -19], lean: 70, tilt: 20, nw: [-20, -46], nH: 'claw', nb: -1, back: 1, fw: [44, -34], fH: 'claw', aN: [-28, 0], aF: [10, 5] }], [6, { hip: [9, -29], lean: 74, tilt: 28, nw: [40, -60], fw: [48, -38], aN: [-12, 14], aF: [0, 10] }], [7, { hip: [16, -24], lean: 84, tilt: 40, nw: [54, -30], fw: [58, -20], aN: [-5, 12], aF: [9, 8] }], [8, { hip: [21, -14], lean: 82, tilt: 44, nw: [56, -12], fw: [61, -8], aN: [10, 0], aF: [40, 0] }],
    [9, { hip: [24, -12], lean: 74, tilt: 30, nw: [56, -8], nH: 'floor', fw: [64, -8], fH: 'floor' }], [10, { hip: [27, -13], lean: 62, tilt: 16, nw: [40, -34], nH: 'grip', back: 0, fw: [69, -12] }], [11, { hip: [29, -14], lean: 50, tilt: 2, nw: [27, -60], fw: [69, -8], aN: [13, 2], aF: [46, 0] }], [13, { hip: [29, -14], lean: 50, tilt: 9, nw: [25, -65], fw: [69, -8], aN: [15, 0], aF: [46, 0] }]],
  // "you, sir": one long finger picks him out while the other hand goes back with the chain; it comes along the floor
  snare: [
    [0, { ...FREE }], [1, { hip: [-9, -16], lean: 42, tilt: 2, nw: [-32, -50], fw: [30, -30], fH: 'claw', aN: [-24, 6], aF: [11, 0] }], [2, { hip: [-13, -19], lean: 34, nw: [-48, -34], lk: [-54, -13], fw: [38, -42], fH: 'point', aN: [-26, 0], aF: [8, 5] }], [3, { aF: [5, 0], hip: [-15, -20], lean: 28, tilt: -8, nw: [-52, -26], lk: [-60, -13], fw: [42, -44] }], [4, { hip: [-17, -19], lean: 26, tilt: -12, nw: [-54, -30], lk: [-64, -18], fw: [44, -46] }],
    [5, { hip: [-9, -16], lean: 48, tilt: 10, nw: [-18, -10], lk: [-44, -12], fw: [26, -34], fH: 'claw', aF: [11, 6] }], [6, { hip: [-2, -15], lean: 64, tilt: 26, nw: [40, -14], back: 1, lk: [88, -12], fw: [2, -34], aF: [16, 0] }], [7, { hip: [2, -14], lean: 70, tilt: 32, nw: [50, -13], lk: [110, -12], fw: [-8, -32], aF: [16, 0] }], [8, { hip: [2, -14], lean: 68, tilt: 28, nw: [51, -14], lk: [111, -12] }],
    [9, { hip: [-8, -17], lean: 44, tilt: 0, nw: [24, -34], lk: [84, -12], fw: [8, -30], aF: [14, 5], aN: [-26, 0] }], [10, { hip: [-11, -17], lean: 34, tilt: -14, nw: [-6, -56], back: 0, lk: [46, -12], fw: [26, -24], aF: [11, 0], fH: 'floor' }], [11, { nw: [-14, -62], lk: [8, -14], fw: [33, -8], aN: [-23, 5] }], [12, { nw: [-14, -64], lk: [-20, -14], aN: [-20, 0] }], [13, { ...FREE, lk: [-36, -12] }]],
};
const F_CLIPS = {
  hurt: [[0, { ...FREE, hip: [-9, -16], lean: 34, tilt: -14, shut: 1, fw: [30, -26], fH: 'claw', nw: [-22, -60] }], [1, { hip: [-13, -17], lean: 20, tilt: -40, fw: [24, -48], nw: [-50, -46], aF: [8, 4] }], [2, { hip: [-13, -16], lean: 28, tilt: -26, shut: 0, fw: [26, -36], nw: [-54, -34], aF: [5, 0] }], [3, { hip: [-9, -14], lean: 44, tilt: 4, fw: [32, -16], fH: 'floor', nw: [-38, -52], aF: [8, 3] }], [4, { hip: [-7, -14], lean: 50, tilt: 12, fw: [34, -8], nw: [-20, -62], aN: [-20, 0], aF: [11, 0] }]],
  dodge: [[0, { ...FREE, hip: [-4, -12], lean: 58, nw: [-14, -60] }], [1, { hip: [0, -10], lean: 64, tilt: 24, fw: [34, -8], nw: [-30, -40], aN: [-20, 0], aF: [11, 0] }], [2, { hip: [-4, -26], lean: 50, tilt: 6, fw: [32, -12], nw: [-22, -50], back: 1, aN: [-14, 8], aF: [10, 10], fH: 'claw' }], [3, { hip: [-6, -34], lean: 40, tilt: -8, fw: [28, -30], nw: [0, -78], aN: [-18, 20], aF: [6, 22] }], [4, { hip: [-6, -31], lean: 40, tilt: -4, fw: [28, -24], nw: [12, -74], aN: [-20, 15], aF: [9, 15] }], [5, { hip: [-6, -12], lean: 60, tilt: 24, fw: [34, -8], fH: 'floor', nw: [6, -58], aN: [-20, 0], aF: [11, 0] }], [6, { hip: [-6, -12], lean: 58, tilt: 18, fw: [34, -8], nw: [-18, -56], back: 0 }], [7, { hip: [-6, -14], lean: 50, tilt: 9, nw: [-14, -64] }]],
  // the door hauled shut and held with both hands: a blow rings on it; then it gets away from him
  slip: [[0, { ...FREE, hip: [-8, -13], lean: 56, tilt: 0, fw: [30, -34], fH: 'grip', nw: [-6, -56] }], [1, { hip: [-9, -11], lean: 62, tilt: 10, open: 0, fw: [27, -26], nw: [6, -26] }], [2, { hip: [-10, -9], lean: 66, tilt: 14, fw: [25, -22], nw: [8, -20], fb: -1 }], [3, { hip: [-11, -9], tilt: 10 }], [4, { hip: [-10, -9], tilt: 14 }], [5, { hip: [-10, -10], lean: 60, tilt: 6, fw: [25, -24], nw: [7, -24] }], [6, { hip: [-10, -18], lean: 30, tilt: -26, open: 1, fw: [34, -46], fH: 'palm', nw: [-26, -58] }], [7, { hip: [-10, -17], lean: 32, tilt: -18, fw: [34, -36], fH: 'claw', nw: [-24, -60] }], [8, { hip: [-8, -15], lean: 44, tilt: 0, fw: [34, -18], fH: 'floor', nw: [-16, -64] }], [9, { hip: [-6, -14], lean: 50, tilt: 9, fw: [34, -8], nw: [-10, -65] }]],
  // braced on both feet, hand over hand; keys 2 to 5 go round while the chain comes in; then it is let go
  haul: [[0, { ...FREE, hip: [-4, -16], lean: 54, tilt: 10, nw: [38, -22], back: 1, fw: [32, -30], fH: 'grip', aN: [-26, 0], aF: [16, 0] }], [1, { hip: [-12, -18], lean: 34, tilt: -10, nw: [18, -36], fw: [38, -27] }], [2, { hip: [-17, -18], lean: 20, tilt: -22, nw: [2, -44], fw: [34, -30] }], [3, { hip: [-14, -17], lean: 34, tilt: -6, nw: [32, -30], fw: [12, -40] }], [4, { hip: [-18, -18], lean: 18, tilt: -24, nw: [6, -42], fw: [36, -28] }], [5, { hip: [-14, -16], lean: 38, tilt: -2, nw: [34, -28], fw: [16, -38], aF: [16, 0], aN: [-26, 0] }],
    [6, { hip: [-12, -17], lean: 38, tilt: -8, nw: [-10, -56], back: 0, fw: [32, -30], fH: 'claw', aF: [13, 5], aN: [-26, 0] }], [7, { hip: [-9, -15], lean: 46, tilt: 4, nw: [-20, -60], fw: [34, -14], fH: 'floor', aF: [11, 0], aN: [-23, 5] }], [8, { hip: [-6, -14], lean: 50, tilt: 9, nw: [-12, -65], fw: [34, -8], aN: [-20, 0] }]],
  // the sleeves go, one and then the other; the door; a hand to each side of the house; and down onto all fours
  escape: [[4, { ...FREE, hip: [0, -29], lean: 0, tilt: -26, open: 0, nw: [-26, -78], nH: 'claw', fe: [14, -36], fw: [2, -34], fH: 'grip', aN: [-7, 0], aF: [9, 0], nfoot: 1 }], [5, { hip: [1, -29], lean: 8, tilt: -8, nw: [-44, -60], nH: 'claw', fe: null, fw: [40, -72], fH: 'claw' }], [6, { hip: [0, -28], lean: 10, tilt: 6, nw: [-42, -46], fw: [18, -58], fH: 'grip' }], [7, { hip: [-1, -29], lean: 0, tilt: -22, open: 1, nw: [-44, -56], nH: 'palm', fw: [42, -62], fH: 'palm' }], [8, { hip: [-1, -30], lean: -4, tilt: -10, nw: [-44, -66], fw: [44, -68] }], [9, { hip: [-1, -29], lean: -2, tilt: -4, nw: [-45, -64], fw: [45, -66], aN: [-7, 0], aF: [9, 0] }], [10, { hip: [-3, -24], lean: 20, tilt: 10, nw: [-40, -40], nH: 'claw', fw: [40, -40], fH: 'claw', aN: [-13, 6], aF: [9, 0], nfoot: 0 }], [11, { hip: [-5, -17], lean: 40, tilt: 18, nw: [-30, -16], nH: 'grip', fw: [37, -18], fH: 'floor', aN: [-20, 0], aF: [11, 0] }], [12, { hip: [-6, -13], lean: 54, tilt: 16, nw: [-18, -46], fw: [34, -8] }], [13, { ...FREE }]],
  // caught: his own chain comes round him, the arms go with it, the door shuts; and he is a bound man again, falling
  death: [
    [0, { ...FREE, hip: [-9, -18], lean: 26, tilt: -30, nw: [-24, -64], fw: [28, -46], fH: 'claw', lk: [-2, -96], via: [-26, -92] }], [1, { hip: [-9, -20], lean: 18, tilt: -38, nw: [-14, -66], fw: [30, -52], lk: [34, -58], via: [14, -90], back: 1 }],
    [2, { hip: [-8, -20], lean: 14, tilt: -16, coils: 1, back: 0, nw: [-28, -38], fw: [18, -36], fH: 'grip', lk: [-28, -26], via: [-26, -30], aN: [-20, 0], aF: [8, 0] }], [3, { hip: [-7, -19], lean: 24, tilt: 24, coils: 2, nw: [-18, -28], fw: [13, -24], lk: [17, -24], via: [10, -30], kN: [-8, -12], kF: [6, -11], aN: [-19, 0], aF: [-3, 4], foot: 'toe' }],
    [4, { hip: [-6, -17], lean: 14, tilt: 8, open: 0, coils: 3, tie: 1, lk: null, kN: [2, -3], kF: [6, -3], aN: [-17, 0], aF: [-13, 0] }], [5, { hip: [-7, -17], lean: 0, tilt: -38, swing: -3 }], [6, { hip: [-3, -17], lean: 28, tilt: 30, kN: [2, -3], kF: [6, -3], shut: 1, swing: 2 }], [7, { hip: [5, -11], lean: 70, tilt: 76, kN: [1, -3], kF: [5, -3], swing: 2 }], [8, { hip: [9, -11], lean: 82, tilt: 76, aN: [-17, 2], aF: [-13, 1], kN: [1, -4], kF: [5, -4], swing: 0 }], [9, { hip: [9, -8], lean: 88, tilt: 90, aN: [-17, 0], aF: [-13, 0], kN: [0, -3], kF: [4, -3] }]],
};
function freedPose(f) {
  const j = f.j, a = f.a;
  if (f.name === 'idle') return { ...FREE, idle: 1 };
  if (f.walk) {
    // three limbs walk and the fourth keeps the lock off the ground: near foot, hand, far foot, each down five keys in eight
    const s = f.stride, go = (x, ph) => { const q = (j + ph) % 8; return [x + s * STEP[q], LIFT[q] * (ph === 2 ? 1.6 : 1.3)]; }, N = go(-19, 0), H = go(33, 2), F = go(10, 5), hb = [0, 1, 2, 1, 0, 1, 2, 1][j];
    return { ...FREE, hip: [-6 + R(sin(a) * 1), -15 + hb], lean: 50 + sin(a - 0.6) * 5, tilt: 9 + sin(a - 1.8) * 8, aN: N, aF: F, fw: [H[0], -8 - H[1]], nw: [-12 + R(sin(a * 2 - 2.3) * 5.4), -65 + hb + R(abs(sin(a * 2 - 2.3)) * 2)], up: 0 };
  }
  const T = F_MOVES[f.name] || F_CLIPS[f.name] || [[0, FREE]];
  return ride(track(T, j), ridden(f));
}
function freedFig(st, p, f) {
  const a = f.a, idle = p.idle, br = idle ? R(0.5 + 0.5 * sin(a)) : 0, sway = idle ? sin(a - 0.7) : 0, lag = idle ? sin(a - 1.7) : 0;
  const hip = p.hip.map(R), G = p.lean < 31 ? BURST_UP : p.lean > 70 ? BURST_FLAT : BURST, dg = idle ? 0 : R((p.lean - G.lean) / 2) * 2, off = (q) => add(hip, spin(q, dg));
  const sF = idle ? at(hip, 14, -15) : off(G.far), sN = idle ? at(hip, 8, -15 - br) : off(G.near), nk = idle ? at(hip, 21 + R(sway * 0.5), -12 - br) : off(G.neck);
  // the chain has his arms: they lie along his ribs and turn with them
  const tie = p.tie, u = [sin(p.lean * 0.01745), -cos(p.lean * 0.01745)], v = [-u[1], u[0]], on = (s, t) => add(add(hip, u, s), v, t);
  if (tie) { p.ne = on(5, -9); p.nw = on(0, 5); p.fe = on(6, 10); p.fw = on(1, 1); }
  const fw = p.fw, nw = idle ? [-10 + R(sin(a - 1.5) * 2.4), hip[1] - 51 - R(br * 0.5 + sin(a - 1.5) * 0.6)] : p.nw;
  const fe = idle ? [29, hip[1] - 25 - br] : p.fe || ikp(sF, fw, UA, FA, p.fb).mid, ne = idle ? at(hip, -8, -27 - br) : p.ne || ikp(sN, nw, UA, FA, p.nb).mid;
  const an = ([x, u]) => [x, -5 - u], aN = an(p.aN), aF = an(p.aF), hF = at(hip, 4, 0), hN = at(hip, 0, 1), air = (q, d) => (p.foot || (q[1] > 3 ? 'toe' : d));
  longArm(st, sF, fe, fw, HANDS[p.fH], true);
  leg(st, hF, p.kF || knee(hF, aF, 14, 16, -1), aF, true, air(p.aF, 'flat'));
  if (p.chain) p.chain(nw);
  st.part((L) => (dg === 0 ? bent(st, L, G, hip, (r) => (idle ? [r < 12 ? R(sway * 0.5) : 0, r < 12 ? -br : 0] : 0)) : turned(st, L, G, hip, dg)), { sep: CV[0] });
  leg(st, hN, p.kN || knee(hN, aN, 14, 16, p.nfoot || p.kN ? -1 : 1), aN, false, p.nfoot ? 'flat' : air(p.aN, 'splay'));
  if (p.tear === 4) st.part((L) => bent(st, L, WORN, hip, () => 0), { sep: CB[0] });
  if (p.tear === 5 || p.tear === 6) st.part((L) => bent(st, L, { pivot: SKIRT.pivot, img: SKIRT.air }, at(hip, 0, p.tear === 5 ? 6 : 15), () => 0), { sep: CB[0] });
  const near = () => longArm(st, sN, ne, nw, HANDS[p.nH], false); if (p.back) near();   // (an arm thrown up or forward goes behind his head)
  const hd = idle ? { ...cage(st, nk, { tilt: 0.16 + 0.06 * lag, open: true }), top: at(nk, 4, -20), mid: at(nk, 2, -10) } : headAt(st, nk, p.tilt, { open: !!p.open, shut: p.shut });
  if (STILL && !p.coils) st.part((L) => drapeEnd(st, L, at(ne, 0, 2), 12, -3 + lag * 1.5, false), { sep: CV[0] });
  if (!p.back) near();
  const xs = [hip[0] - 9, hip[0] + 9, sN[0] - 4, hd.mid[0] + 7, hd.mid[0] - 7], x0 = min(...xs), x1 = max(...xs), y0 = min(hd.top[1] + 3, sN[1] - 4), low = min(0, max(aN[1], aF[1]) + 5);
  if (p.coils) coil(st, hip, p.lean, p.coils);
  if (tie) { const q = on(9, 9); q[0] += p.swing || 0; q[1] = min(-11, q[1] + 2); st.part((L) => st.stamp(L, GREAT.img, GREAT.pivot, q), { sep: IR[0] }); }
  return { hd, sN, sF, ne, fe, nw, fw, body: [x0, y0, x1 - x0, low - y0] };
}
// n turns of the chain about his chest
function coil(st, hip, lean, n) {
  const u = [sin(lean * 0.01745), -cos(lean * 0.01745)], v = [-u[1], u[0]], q = (s, t) => add(add(hip, u, s), v, t);
  // each turn sags across his front, higher at the back: a flat link, a link on edge, a flat link; canvas between the turns
  for (let i = 0; i < n; i++) st.part((L) => {
    const s0 = 4.5 + i * 5.4, P = []; for (let t = -9; t <= 9; t += 0.5) { const [x, y] = st.P(q(s0 + 2.2 * ((t - 2) / 10) ** 2 + (i & 1 ? 0.12 : -0.12) * t, t)).map(R); if (!P.length || P[P.length - 1][0] !== x || P[P.length - 1][1] !== y) P.push([x, y]); }
    P.forEach(([x, y], k) => { const m = k % 6; if (m < 4) { L.px(x, y, IR[m === 0 ? 5 : m === 3 ? 3 : 4]); L.px(x, y + 1, m === 1 || m === 2 ? IR[0] : IR[3]); L.px(x, y + 2, IR[2]); } else { L.px(x, y + 1, IR[m === 4 ? 5 : 3]); } });
  }, { sep: IR[0] });
}
const tipOf = (w, H) => (H === 'claw' ? at(w, 10, -1) : H === 'floor' ? at(w, 2, 5) : at(w, 0, -3));
function freed(st, f, prev) {
  const p = freedPose(f), name = f.name, j = f.j; if (name === 'escape') p.tear = j;
  const q0 = prev && prev.name === name && (name !== 'escape' || j > 4) ? freedPose(prev) : null, dx = f.adv || 0, hoist = (w) => at(w, -2, -4);
  if (p.lk) p.chain = (w) => flail(st, hoist(w), p.lk, p.via, name === 'snare' ? HOOK : GREAT);
  else if (STILL && name !== 'escape' && name !== 'death') p.chain = (w) => { const T = [w[0] - 24, -13]; links(st, w[1] < -40 ? [at(w, 0, -4), at(w, -8, 6), [w[0] - 17, -40], T] : [at(w, -2, 0), [w[0] - 12, -3], [w[0] - 22, -3]]); st.part((L) => st.stamp(L, GREAT.img, GREAT.pivot, T), { sep: IR[0] }); };
  const F = freedFig(st, p, f), anch = { eye: F.hd.eye, rgN: at(F.ne, 0, 2), rgF: at(F.fe, 1, 3), an: name === 'escape' && j < 11 ? at([p.aN[0], -5], -2, 0) : hoist(name === 'haul' && (j === 3 || j === 5) ? F.fw : F.nw) };
  if (p.lk) anch.lk = p.lk;
  if (name === 'butt') {
    if (j === 6 || j === 7) st.under((L) => { const t = F.hd.mid; streaks(L, st, at(t, 2, -10), 60, 6, STEEL, j === 6 ? 0.1 : -0.14); streaks(L, st, at(t, 2, 8), 30, 2, STEEL); });
    st.hit(at(F.hd.mid, name === 'butt' ? -2 : -24, 0), mix(F.hd.mid, F.hd.top, 0.45), 7); if (j < 6) st.aim(F.hd.eye);
  } else if (name === 'shackle') {
    if (j === 6 || j === 7) { const A = sweep(F.sN, core(q0.lk), core(p.lk), j === 6, 18); st.part((L) => smear(L, A.map(st.P), 6, GILT, { side: -1, hard: true })); }
    if (p.lk && f.live) { st.hit(mix(F.nw, p.lk, 0.12), core(p.lk), 6); cutTo(st, f, { top: -62, near: 46, far: 94 }); } else st.aim(p.lk ? core(p.lk) : F.hd.eye);
  } else if (name === 'scramble') {
    const c = tipOf(F.fw, p.fH), d = tipOf(F.nw, p.nH);
    if (j === 6 || j === 7) st.under((L) => { streaks(L, st, at(d, 0, -1), 50, 4, HIDE, j === 6 ? 0 : -0.3); streaks(L, st, at(c, 0, 0), 44, 4, HIDE, j === 6 ? 0.1 : -0.15); });
    st.hit(at(d, -26, 0), at(d, -2, 0), 6); st.hit(at(c, -26, 0), at(c, -4, 0), 6); if (j < 6) st.aim(F.hd.eye);
  } else if (name === 'snare') {
    if (j === 6 || j === 7) st.under((L) => { const c = core(p.lk); streaks(L, st, at(c, -4, -2), j === 6 ? 66 : 34, 4, GILT, -0.02); });
    if (p.lk && f.live) st.hit([lerp(F.nw[0], p.lk[0], 0.1), -7], at(core(p.lk), 0, -1), 5); else st.aim(j < 5 ? at(F.fw, 9, 0) : F.nw);
  } else if (name === 'escape') tear(st, F, p, j);
  return st.done({ body: F.body, anch, keep: (c) => KEEP.has(c) });
}
// what comes off him: the near half goes with the near arm, the far half with the far one, the skirt down his legs; then
// they lie where they fell (from the next clip on the game keeps them there: src/foes/procession_arts/p27.js)
export const SHED = { flapA: [-37, -1], flapB: [37, -1], skirt: [1, -1] };
function tear(st, F, p, j) {
  const rag = (G, pose, q, under) => { const put = (L) => bent(st, L, { pivot: pose === 'floor' || pose === 'low' ? [G.pivot[0], 3] : G.pivot, img: G[pose] }, q, () => 0); if (under) st.under(put); else st.part(put, { sep: CB[0] }); };
  if (j === 4) { st.part((L) => smear(L, sweep(F.sN, [-14, -30], F.nw, false, 14).map(st.P), 5, CLOTH, { side: -1, hard: true })); rag(FLAP, 'air', [-21, -44]); }
  if (j === 5) { st.part((L) => smear(L, sweep(F.sF, [10, -34], F.fw, false, 14).map(st.P), 5, CLOTH, { side: 1, hard: true })); rag(FLAP, 'turn', [-34, -47]); rag(FLAP2, 'air', [24, -42]); }
  if (j === 6) { rag(FLAP, 'air', [-38, -30], true); rag(FLAP2, 'turn', [36, -38], true); }
  if (j === 7) { rag(FLAP, 'turn', [-38, -10], true); rag(FLAP2, 'air', [38, -14], true); rag(SKIRT, 'low', SHED.skirt, true); }
  if (j > 7) { rag(FLAP, 'floor', SHED.flapA, true); rag(FLAP2, 'floor', SHED.flapB, true); rag(SKIRT, 'low', SHED.skirt, true); }
  if (j === 7) st.part((L) => { const q = st.P(at(F.hd.mid, 18, 0)).map(R); for (const [x, y, w, h] of [[0, -9, 1, 5], [0, 5, 1, 5], [4, 0, 5, 1], [3, -5, 2, 2], [3, 4, 2, 2]]) L.rect(q[0] + x, q[1] + y, w, h, IV[4]); });
  // and the locks and a strap, sprung
  const k = j - 4, bits = [[12, -50, 8, -9, 1], [4, -30, 6, -4, 2], [-6, -30, -7, -3, 3]];
  if (k < 4) st.part((L) => { for (const [x, y, vx, vy, t] of bits) { const q = st.P([x + vx * (k + 1), min(-6, y + vy * (k + 1) + 3.4 * (k + 1) * (k + 1))]).map(R);
    if (t === 1) { L.rect(q[0] - 4, q[1], 6, 2, LE[4]); L.rect(q[0] - 4, q[1] + 1, 6, 1, LE[2]); L.rect(q[0] + 2, q[1] - 1, 3, 4, IR[5]); L.px(q[0] + 3, q[1], IR[1]); } else L.blit(t === 2 ? LOCK : LOCKS, q[0] - 2, q[1] - 3); } });
}

export function draw(k, f, prev) {
  const st = stage(k, f), out = f.name === 'snare' || f.name === 'haul' || (f.name === 'escape' && f.j >= 4);   // the hook is only ever thrown by a free hand
  return out || (f.second && f.name !== 'escape') ? freed(st, f, prev) : bound(st, f, prev);
}

// ---------------------------------------------------------------- what the game hangs on him: the great lock and the links of its chain
export function props(atlas, k) {
  const put = (name, paint, oy) => { const st = stage(k, { live: 0 }); st.part((L) => paint(st, L)); const d = st.done({ keep: () => true }); atlas.add(name, d.F.img, { ox: d.F.ox, oy: d.F.oy + oy }); };
  put('glock', (st, L) => st.stamp(L, GREAT.img, GREAT.pivot, [0, -40]), -40);
  for (const [n, G, pose] of [['flapA', FLAP, 'floor'], ['flapB', FLAP2, 'floor'], ['skirt', SKIRT, 'low']]) put(n, (st, L) => bent(st, L, { pivot: [G.pivot[0], 3], img: G[pose] }, [0, -40], () => 0), -40);
  put('ghook', (st, L) => st.stamp(L, HOOK.img, HOOK.pivot, [0, -40]), -40);
}
