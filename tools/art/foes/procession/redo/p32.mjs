// The Librarian's Hands (Black Procession 32, the Library stacks). Somebody still keeps the silence of the stacks, and
// all that is left to see of him is what he wore and what he worked with: two long ink-stained hands, one with its
// finger raised to lips that are not there, the other flat under a chained book whose leaves turn by themselves; the
// starched lace of his cuffs and an empty ruff; the torn ends of a black gown that trail off into nothing; and a pair of
// pince-nez hanging where a face would be, its two lenses the only light. The book's chain runs up to them. It floats.
// Faces right, floor on y = 0. Painted on the redo stage (_stage.mjs). At rest (idle, march) the hands are hand-pixelled
// grids, as are the lace, the glasses, the ruff and the gown; in every other clip a hand is drawn afresh each key from its
// own joints (p32_hands.mjs: the wrist goes first, the fingers one after another, the nails last). The bookmarks and the
// longest rags are runtime cloth (src/foes/procession_arts/p32.js): draw() only says where they hang. The chain is painted,
// for it is held at both ends.
import { stage, joint, smear, arc, angOf, dir, add, sub, grid, Img, R, sin, cos, PI, abs, min, max, floor, hypot, hash, lerp, clamp, at, mix, PAL, INK } from './_stage.mjs';
import { hand, between } from './p32_hands.mjs';
import { raster } from '../../../../../src/font.js';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first Muffler leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_DEAD: D, FOES_GARRISON: G, BOSSES_1: B1, BOSSES_2: B2, BOSSES_3: B3, BOSSES_4: B4, ARMS, HERO, ENV } = PAL;
const SKIN = D.bone, NIB = B3.shade, LACE = B1.wimple, GOWN = B4.sable, LEAF = D.parch, HIDE = ARMS.crimson, GOLD = HERO.gold, IRON = B3.brass, GLOW = G.frost, LINING = ENV.carpetPool;
const KEEP = new Set([...SKIN, ...NIB, ...LACE, ...GOLD, ...GLOW, ...LEAF, ...HIDE, ...IRON]);

// ---------------------------------------------------------------- hand-pixelled parts
const P = {
  1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], 6: SKIN[5],                 // bone-pale skin
  V: D.porcelain[2],                                                                      // a vein
  a: NIB[1], b: NIB[2], c: NIB[3], d: NIB[4], e: NIB[5], f: NIB[7],                       // ink to the second joint
  A: LACE[0], B: LACE[1], C: LACE[2], D: LACE[3], E: LACE[4],                             // starched lace
  g: GOLD[0], h: GOLD[1], i: GOLD[2], j: GOLD[3], J: GOLD[4],                             // the rims
  o: GLOW[0], p: GLOW[1], q: GLOW[2], r: GLOW[3], s: GLOW[4], S: GLOW[5], k: INK,
};
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (o, pal = P) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { ...v, img: grid(rows(v.px), pal) }]));

// the hands, one drawing to a pose. pivot: the wrist
const HANDS_PX = {
  hush: { pivot: [9, 36], px: `
    ...f
    ...fe
    ..ffe
    ..ffdb
    ..fedb
    ..fedb
    ..eddb
    ..5dcb
    ..5ddc
    ..5d43
    ..5543
    .65543
    .65542
    .43321
    .55543
    ..5542
    ..5543.6555
    ..554326554.55
    ..5543255432655
    ..5543244322554.65
    ..55422555424432655
    ..55422554325542554
    .655432554325432443
    .6654325543111132543
    .6654224311ffe12543
    566542111165fedd143
    5665416666555ddc243
    5654166655555442243
    5554666555544324432
    455566555544324432
    355555555443244322
    .4555555443324332
    .35555554V4333322
    ..3555545V444332
    ...345545V44432
    .....45545V4332
    ......5545V432
    ......554V5432
    ......554V5432
    ......55V45432
    ......55V45432` },
  carry: { pivot: [8, 13], px: `
    ...............................................f
    ..............................................fe
    .............................................fee
    ............................................5eedc
    ...........................................55ddb
    ..........................................6554cb
    ........5566..............................55432
    ......5555555544.........................65543
    ......5555555555554.....................55542
    ......55555444555555544................55543
    ......55444555544555555443...........555432
    ......4445555444554445555554443....55555432
    ......4555444455444355445555555555555554432
    ......5554444V55444332211344555555554443322
    ......55544V4455444333554422122333333322......5eeff
    ......55V4455444443322555445554433....55555554eedddfe
    ......44544444V544433222455444555555555555554ddcb
    ......4444444444333222112233444445555554443332
    ......44444444333322225544322122233333322..5eeff
    ......3344433333222222555544555443.55555554eddcf
    ........333333222222212344445555555555554ddcb
    ..........222222222111122233444444444333322` },
  thumb: { pivot: [8, 15], px: `
    .....................6fedc
    ....................65edcb
    ...................655dcb
    ..................655543
    ................6655432
    ...............6655432
    ..............655432
    .............655432
    ............655432
    ..........6555432
    ........65555432
    .......6555432
    ......655432` },
};
// a finger that taps: its last joints leaned over a pixel
const tap = (g, n, d) => { const r = rows(g.px); return { ...g, px: r.map((q, i) => (i < n ? '.'.repeat(d) + q : q)).join('\n') }; };
HANDS_PX.hushIn = tap(HANDS_PX.hush, 7, 1); const HANDS = mk(HANDS_PX);
// a drawing with its rows (dx of y) or its columns (dy of x) set over by whole pixels: how a hung cloth lags, how fingertips lift
const shift = (g, dx, dy) => { const u = g.img, M = 8, m = new Img(u.w + M * 2, u.h + M * 2); for (let y = 0; y < u.h; y++) for (let x = 0; x < u.w; x++) if (u.a(x, y)) m.px(x + M + (dx ? R(dx(y)) : 0), y + M + (dy ? R(dy(x)) : 0), u.get(x, y)); return { ...g, pivot: [g.pivot[0] + M, g.pivot[1] + M], img: m }; };
// the living fingers of the two drawn hands, key by key of a loop of eight: at the raised hand the index sways and the curled
// ones dip after one another; under the book the fingers drum, the little one's side first
const block = (m, u, x0, x1, y0, y1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) m.px(x, y, 0); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = u.get(x, y); if (!(c >>> 24)) continue; const [a, b] = f(x, y); if (a >= 0 && b >= 0) m.px(a, b, c); } };
const LEAN = [0, 0, 1, 2, 2, 1, 0, 0], DIP = [[0, 0, 0, 0, 1, 2, 1, 0], [0, 0, 0, 0, 0, 1, 2, 1], [1, 0, 0, 0, 0, 0, 1, 2]], DRUM = [[0, 1, 2, 1, 0, 0, 0, 0], [0, 0, 1, 2, 1, 0, 0, 0], [0, 0, 0, 1, 2, 1, 0, 0]];
const raised = (j, lean = 0) => { const g = shift(HANDS.hush, (y) => (y < 14 ? (LEAN[j] * (y < 5 ? 1 : y < 10 ? 0.6 : 0.2)) + lean * (14 - y) / 14 : 0)), u = Img.from(g.img), m = g.img, M = 8;
  [[7, 10, 16, 22], [12, 14, 17, 22], [16, 18, 19, 23]].forEach(([x0, x1, y0, y1], i) => { const d = DIP[i][j]; if (d) block(m, u, x0 + M, x1 + M, y0 + M, y1 + M, (x, y) => [x, y + d > y1 + M ? -1 : y + d]); }); return g; };
const resting = (j) => { const g = shift(HANDS.carry), u = Img.from(g.img), m = g.img, M = 8; [[18, 21], [14, 17], [0, 13]].forEach(([y0, y1], i) => { const d = DRUM[i][j]; if (d) block(m, u, 36 + M, m.w - 1, y0 + M, y1 + M, (x, y) => [x, y - R(d * min(1, (x - 34 - M) / 9))]); }); return g; };
const CUFF = mk({
  // the raised hand's: the ruffle opens up the wrist, the arm goes away down and back
  up: { pivot: [9, 6], px: `
    ....EE...EEE...EE
    ..E.EDEE.EDDEE.EDEE
    .EDEEDDBEEDDBEEDDBEE
    .EDDBDDBEDDCBDDCBDDE
    EDDCBDDBDDCCBDCCBDCD
    EDCCADCBDCCBACCBACCB
    .CCBACCBCCBACCBACBB
    .CBBACBBCBBACBBACB
    ..CBAABBABBAABBAB
    ...BBAAABBAAABBA` },
});
// the carrying hand's is the same ruffle laid along the arm, opening toward the fingers
{ const u = CUFF.up.img, m = new Img(u.h, u.w); for (let y = 0; y < u.h; y++) for (let x = 0; x < u.w; x++) m.px(u.h - 1 - y, x, u.get(x, y)); CUFF.flat = { pivot: [3, 9], img: m }; }
// what is left of the clothes. near: the sleeve behind the carrying hand, torn through, its plum lining showing where the
// arm is not (pivot: its wrist); mantle: the shoulders, torn off below; and the starched ruff over them, with no neck in it
const GP = { z: GOWN[0], y: GOWN[1], x: GOWN[2], w: GOWN[3], v: GOWN[4], u: GOWN[5], L: ENV.carpetPool[1], M: ENV.carpetPool[2], N: ENV.carpetPool[3], h: GOLD[1], i: GOLD[2], j: GOLD[3] };
const RUFF = mk({ on: { pivot: [12, 10], px: `
    ........EE.EE.EE.........
    .....EEDDEDDEDDEDEE......
    ...EEDCADCADCADCADCDEE...
    ..EDCADBzzLLLLzzBDACDDE..
    .EDCADCzLLMMMMLLzCDACDDE.
    .EDADDEzzzzzzzzzzEDDADDE.
    EDDAEDDEEzzzzzzEEDDEADDDE
    EDEEDDCEEDDCEEDDCEEDDCDDE
    DCEDAACEDAACEDAACEDAACEDC
    .CEDABCEDABCEDABCEDABCED.
    ..DDCCBDDCCBDDCCBDDCCBC..
    ...CCB..CCB..CCB..CCB....` } }, { ...P, ...GP });
const GOWNS = mk({
  near: { pivot: [27, 13], px: `
    .........u..................
    ......uuuvu.................
    .....uvwwwvuuu..............
    ...uuvMzwxwwwvuuu...........
    ...uMLLzvwxxxwwwvuuu........
    ..uLMMLLzvwwxxxxwwwvuuu.....
    .uzLMNMLzvvwwxxxxxwwwwvvuuu.
    .uLMNNMLLzvwwxyyxxxxwwwwwvvu
    uzLMNNMMLzxwwwxyyyxxxxxwwwww
    uLLMNNMMLzzxwwwxxyyyyxxxxxww
    uLMMNMMMLLzyxwwwxxxyyyyxxxxx
    vLMMMMMMMLzyxxvwwwxxxyyyyyxx
    vLMMMMMLMLzyyxvvwwwxxxxyyyyy
    wzLMMMLLMLzzyxxvvwwwxxxxxyyy
    wzLLMMLzLMLzyyxxvwwwwxxxxxxy
    .wzLMLLzLLLzzyyxxwwwwwwxxxxx
    .xwzLLz.zLLLzzyyxxxwwwwwxxxx
    ..xzLz...zLLLzzyyyxxxxxwwwxx
    ..xyz....xzLLzzzyyyyxxxxxxxx
    ...y......xzLLzzzyyyyyyxxxy.
    ..........xyzzz.zzzyyyyyyy..
    ...........yzz...zz.zzzyy...
    ...........yz.....z..zz.....
    ............z...............` },
  mantle: { pivot: [14, 0], px: `
    .....uuvvwwxxwwxxwwvvuu.....
    ...uuvwwxxxwwwxxxwwwxxwvu...
    .uuvwwxxyxxwwxxyxxwwxxxwwvu.
    uvwwxxxyyxxwwxxyyxxwwxyyxwvu
    uwwxxyyzyxxwwxyyzyxwwxyyyxwu
    vwxxyyzzyxxwwxyyzyxxwxyzyxwv
    vwxyyzLzyxxwxxyzzyyxwxyz.yxw
    wxxyzLMzyxwwxyyzLzyxwxxyz.yx
    wxyyz.LzyxwxxyzLMLzxwwxyz.yx
    xxyz..zyxxwxyyz.ML.zxwxyz..y
    xyyz..zyxwwxyz..L..zyxwxyz.y
    xyz...zyxwxxyz......yxwxyz.z
    yyz...zyxwxyz.......zyxxyz..
    yz.....zxwxyz........zyxyz..
    yz.....zxxyz..........zyz...
    z......zxwyz..........zyz...
    ........zxyz...........z....
    ........zxz.................
    .........z..................` },
}, GP);
// the pince-nez: two lenses, the near one round, the far one turned away, the sprung bridge between; the brow of the
// rims comes down hard, so that they glare
const SPECS = mk({
  level: { pivot: [5, 6], px: `
    ............iJi
    ....ijJi...ij.ji
    ..ijpppjJi.j...jjj
    .iprssssrpji..jpspj
    .jrSSSsssrj..jssSri
    ipsSSSsssrqi.jSSSsqj
    jpsSSsssrrqj.jSSsrqi
    jprsssssrrqi.jsssrqi
    ipqrsssrrSqh.jssrSqh
    .jqqrrrrSqi..irsSqqh
    .hpqqqqSSph...hqSqph
    ..hhppppih....hpqph
    ....hihh.......hhh` },
  // tipped forward: it looks down at him over the bridge; tipped back; knocked crooked; and broken on the floor
  down: { pivot: [5, 5], px: `
    ...........iJi
    ....ijJi..ij.ji
    ..ijkkkjJij...jjj
    .ijkppppkjji.jkkpj
    .jkprrrrqkj..jpprki
    ipqsSssrrpi.jrSsrpj
    jpsSSSssrqj.jsSSsqi
    iqrsSSsrrqh.jrSsrqh
    .iqrsssrSqi..irrSqh
    .hpqrrqSqh...hqSqph
    ..hhhhhhh.....hhhh` },
  up: { pivot: [5, 7], px: `
    ....ihhi.....hhh
    ..ijqqqqji..ijqqji
    .ijrssssrji.jrssrj
    .jrSSSssrqj.jsSSsqj
    ijsSSSSssrqijSSSsqi
    jqsSSSsssrqijSSssri
    jqssSssssrqhjssssrh
    iqrssssssrqh.jssrqh
    .iqrsssrSqi..irsSqh
    ..iqqrrSqih..hiqqi
    ...ijqqqih..j..hh
    .....hhhJi..j
    .........iJJi` },
  askew: { pivot: [5, 5], px: `
    ....iji
    ..ijpppji
    .ijrsssrpj
    .jrSSsssrqj
    ijsSSSssrrqi.ij
    jpsSSssrrSqijj.ji
    jqrssssrSqij...ijj
    .iqrrrrSqh....jqppji
    .hiqqqqph....jpsssrpj
    ...hhhhh.....jrSSssrqi
    .............iqsSssrSqh
    ..............iqrrrSqh
    ...............hiqqhh` },
  broken: { pivot: [10, 5], px: `
    ....ijjji
    ..ijo.k.oj........ijji
    .ij.q...k.j......jo..qj
    .j.oq..o.qi..iJ.jq.k..i
    .h..k.oq..hjiJ..h..oq.h
    .hi..q...ih....r.hio.ih
    q..hhhhhhh..q..qr..hhh..q` },
});
// the glasses alight before a blow, and going out
{ const tone = (u, v) => new Map(u.map((c, i) => [c, v[i]])), lit = tone([...GLOW, INK], [GLOW[2], GLOW[3], GLOW[4], GLOW[5], GLOW[5], GLOW[5], GLOW[3]]), dim = tone(GLOW, [GLOW[0], GLOW[0], GLOW[1], GLOW[1], GLOW[2], GLOW[3]]);
  for (const n of ['level', 'down', 'up', 'askew']) for (const [q, m] of [['lit', lit], ['dim', dim]]) { const g = SPECS[n].img, o = new Img(g.w, g.h); for (let i = 0; i < g.d.length; i++) o.d[i] = m.get(g.d[i]) ?? g.d[i]; SPECS[q + n] = { ...SPECS[n], img: o }; } }

// ---------------------------------------------------------------- the book: laid open on the hand, seen from a little above
// O: the foot of its spine, in frame px. leaf: how far over the turning leaf is (0 on the right .. 1 on the left; < 0: none)
const RISE = [0, 1, 1.8, 2.3, 2.6, 2.7, 2.7, 2.6, 2.5, 2.3, 2.1, 1.9, 1.7, 1.4, 1.2, 1, 0.8, 0.6];
const BW = 16, BD = 6, SK = 5;                     // a page's width, its depth on the screen, how far the head of the book leans on
function book(L, O, leaf, seed = 0) {
  const [ox, oy] = [R(O[0]), R(O[1])];
  // the boards: oxblood leather, brass at the corners
  for (let x = -BW - 2; x <= BW + 2; x++) { const u = abs(x), e = u > BW - 2;
    L.px(ox + x, oy, u < 2 ? HIDE[2] : e ? GOLD[2] : HIDE[3]); L.px(ox + x, oy + 1, u < 2 ? HIDE[1] : e ? GOLD[1] : HIDE[2]); if (u < BW + 1) L.px(ox + x, oy + 2, u < 3 || e ? HIDE[0] : HIDE[1]); }
  for (let x = -BW - 2; x <= BW + 2 + SK; x++) for (let y = 1; y <= BD + 2; y++) { const q = x - SK * y / (BD + 2); if (abs(q) > BW + 1.5) continue; const u = abs(q); if (u > BW - 1.5) L.px(ox + x, oy - y, u > BW - 0.2 && (y < 3 || y > BD - 1) ? GOLD[q < 0 ? 3 : 2] : HIDE[q < 0 ? 3 : 2]); }
  // the two banks of leaves: far edge first, then the cut edges of the leaves under the near one
  const rise = (u) => { const i = min(16, floor(u)), t = u - i; return RISE[i] * (1 - t) + RISE[min(17, i + 1)] * t; };
  for (let v = 1; v >= 0; v -= 0.05) for (let q = -BW; q <= BW; q += 0.25) { const u = abs(q), left = q < 0; if (u > BW - v * 0.6) continue;
    L.px(R(ox + q + SK * v), R(oy - 3 - rise(u) - v * BD), LEAF[left ? (u < 1.2 ? 1 : u < 2.4 ? 2 : u < 4 ? 3 : u < 13 ? 5 : 4) : (u < 0.8 ? 1 : u < 1.8 ? 3 : u < 8 ? 5 : u < 13 ? 4 : 3)]); }
  for (let x = -BW + 1; x < BW; x++) { const u = abs(x), t = R(rise(u) + 2); for (let y = 1; y <= t; y++) L.px(ox + x, oy - y, u < 1 ? LEAF[0] : LEAF[(t - y) & 1 ? (x < 0 ? 4 : 3) : 2]); }
  // the writing: lines of it, broken into words, a rubric where each page begins
  for (const s of [-1, 1]) for (let n = 0; n < 3; n++) { const v = 0.86 - n * 0.32; for (let u = 4; u < BW - 2 - (n === 2 ? 4 : 0); u++) { if (hash(u >> 1, n + seed * 7, s + 3) < 0.2) continue; const x = R(s * u + SK * v), y = R(RISE[u] + 3 + v * BD); if (!((s < 0) ? (n < 2 && u > BW - 6) : (n < 2 && u < 7))) L.px(ox + x, oy - y, LEAF[s < 0 ? 3 : 2]); } }
  for (const [q, v] of [[-BW + 3, 0.62], [3, 0.62]]) { const x = R(q + SK * v), y = R(rise(abs(q) + 1) + 3 + v * BD) + 1; L.rect(ox + x, oy - y, 3, 3, HIDE[3]); L.px(ox + x + 1, oy - y + 1, GOLD[3]); L.px(ox + x, oy - y, HIDE[4]); }
  // the leaf that turns itself
  if (leaf >= 0 && leaf <= 1) {
    // a sheet bent along its length: the free edge drags behind the turn
    const th = PI * leaf, W2 = BW - 1, E = [cos(th) * W2, 4 + sin(th) * W2 * 0.62], drag = sin(th) * 0.75, K = [cos(th - drag) * W2 * 0.62, 5 + sin(th - drag) * W2 * 0.5], pt = (t) => [2 * (1 - t) * t * K[0] + t * t * E[0], (1 - t) * (1 - t) * 4 + 2 * (1 - t) * t * K[1] + t * t * E[1]], m = new Img(L.w, L.h);
    for (let v = 1; v >= 0; v -= 0.04) for (let t = 0; t <= 1; t += 0.02) { const [x, y] = pt(t), [x2] = pt(min(1, t + 0.05)), back = x2 < x, u = t * W2; let c = back ? (t < 0.25 ? 3 : t < 0.6 ? 4 : 5) : (t < 0.2 ? 4 : t < 0.75 ? 5 : 4);
      const ln = (v > 0.16 && v < 0.9) && floor(v * 10) % 2 === 0 && u > 3 && u < W2 - 2 && hash(floor(u / 2), floor(v * 10), 9) > 0.25; if (ln) c = back ? 3 : 3; if (v < 0.04) c = max(2, c - 1); m.px(R(ox + x + SK * v), R(oy - y - v * BD), LEAF[c]); }
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (!m.a(x, y) && (m.a(x + 1, y) || m.a(x - 1, y) || m.a(x, y - 1) || m.a(x, y + 1)) && y < oy - 5) L.px(x, y, LEAF[1]);
    L.blit(m, 0, 0);
  }
}
// a chain laid along a line of points (frame px): long links face on, short ones edge on
function links(L, pts, off = 0) {
  let d = off, n = 0; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = hypot(b[0] - a[0], b[1] - a[1]) || 1; while (d < l) { const x = R(lerp(a[0], b[0], d / l)), y = R(lerp(a[1], b[1], d / l)), flat = abs(b[0] - a[0]) > abs(b[1] - a[1]);
    if (n & 1) { L.px(x, y, IRON[3]); if (flat) L.px(x + 1, y, IRON[3]); else L.px(x, y + 1, IRON[3]); }
    else if (flat) { L.px(x, y - 1, IRON[6]); L.px(x + 1, y - 1, IRON[5]); L.px(x - 1, y, IRON[5]); L.px(x + 2, y, IRON[3]); L.px(x, y + 1, IRON[3]); L.px(x + 1, y + 1, IRON[3]); }
    else { L.px(x - 1, y, IRON[6]); L.px(x - 1, y + 1, IRON[5]); L.px(x, y - 1, IRON[5]); L.px(x + 1, y, IRON[3]); L.px(x + 1, y + 1, IRON[3]); L.px(x, y + 2, IRON[3]); }
    n++; d += n & 1 ? 2.6 : 2.6; } d -= l; }
}
const curve = (a, b, c, d, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, m = 1 - t; return [0, 1].map((q) => m * m * m * a[q] + 3 * m * m * t * b[q] + 3 * m * t * t * c[q] + t * t * t * d[q]); });

// ---------------------------------------------------------------- the book in its other states
// shut, or opening like a mouth: hinge H (frame px), the lower board's lift lo and the upper one's hi (degrees above level,
// forward). Each half: a board, its leaves; seen from a little above, so its far edge leans on by DV
const DV = [4, -7];
function jaws(L, H, lo, hi, len = 19) {
  const shut = hi - lo < 75;                                                       // the upper board throws its shadow on the page
  const half = (th, up) => { const r = th * PI / 180, u = [cos(r), -sin(r)], q = up ? [-sin(r), -cos(r)] : [sin(r), cos(r)], at2 = (s, k, d = 0) => [H[0] + u[0] * s + q[0] * k + DV[0] * d, H[1] + u[1] * s + q[1] * k + DV[1] * d], quad = (k0, k1, s0, s1, c) => L.poly([at2(s0, k0), at2(s1, k0), at2(s1, k1), at2(s0, k1)], c);
    const seen = u[0] * DV[1] - u[1] * DV[0];                                        // < 0: we look on its upper face
    const face = (k, board) => { const m = new Img(L.w, L.h); m.poly([at2(0, k), at2(len, k), at2(len, k, 1), at2(0, k, 1)], HIDE[3]); const b = m.bounds(); if (!b) return;
      for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { if (!m.a(x, y)) continue; const px = x + 0.5 - H[0] - q[0] * k, py = y + 0.5 - H[1] - q[1] * k, det = u[0] * DV[1] - u[1] * DV[0] || 1, s = (px * DV[1] - py * DV[0]) / det, d = (u[0] * py - u[1] * px) / det;
        let c; if (board) { const e = min(s, len - s), f = min(d, 1 - d) * 8; c = (len - s < 4 && f < 1.7) || (len - s < 1.8 && f < 3) ? GOLD[3] : (e < 2.6 && e > 1.4) || (f < 2.6 && f > 1.6) ? HIDE[2] : s < 3 ? HIDE[2] : HIDE[3]; if (abs(s - len * 0.52) < 2.6 && abs(d - 0.5) < 0.24) c = GOLD[abs(s - len * 0.52) < 1.2 ? 3 : 2]; }
        else c = s < 2 ? LEAF[2] : (floor(d * 7) & 1) && s > 4 && s < len - 3 && hash(floor(s / 2), floor(d * 7), 4) > 0.25 ? LEAF[3] : s < 5 ? LEAF[3] : LEAF[5]; if (!board && shut && (d > 0.52 || s < 6)) c = LEAF[s < 6 || d > 0.8 ? 2 : 3];
        L.px(x, y, c); } };
    const board = () => { quad(4, 6.4, -1, len + 1.5, HIDE[up ? 3 : 2]); quad(5.6, 6.6, -1, len + 1.5, HIDE[up ? 4 : 1]); quad(4, 6.6, len - 2, len + 1.7, GOLD[up ? 3 : 2]); };
    const leaves = () => { quad(0, 4.4, 0.5, len, LEAF[4]); quad(1.2, 2, 1, len, LEAF[2]); quad(3.2, 4.2, 1, len, LEAF[3]); };
    if (up) { if (seen < 0) { leaves(); board(); face(6, true); } else { face(0, false); leaves(); board(); } } else { board(); leaves(); if (seen < 0) face(0, false); } };
  half(lo, false); half(hi, true);
  for (let k = -5; k <= 5; k++) { L.px(R(H[0] - 1), R(H[1] + k), k === -3 || k === 3 ? GOLD[2] : HIDE[2]); if (abs(k) <= 4) L.px(R(H[0] - 2), R(H[1] + k), k === -3 || k === 3 ? GOLD[3] : HIDE[3]); }
}
// shut and hanging by its chain from the head of its spine: C the staple, ang the way it hangs (rig degrees, 0 = down)
function tome(L, C, ang) {
  const J = joint(C, ang), n = 30; for (let y = R(C[1]) - n; y <= R(C[1]) + n; y++) for (let x = R(C[0]) - n; x <= R(C[0]) + n; x++) { const [s, t] = J.st(x, y); if (s < 0 || s > 23 || t > 9 || t < -12) continue;
    let c; if (t < -8) c = t < -11 ? HIDE[2] : s < 1.4 || s > 21.6 ? 0 : (floor(-t) & 1) ? LEAF[3] : LEAF[4];                       // the cut leaves, and the back board beyond them
    else { const e = min(s, 23 - s), f = min(9 - t, t + 8); c = e + f < 4.5 ? GOLD[e < 1.2 || f < 1.2 ? 3 : 2] : (e < 3 && e > 2 && f > 2) || (f < 3 && f > 2 && e > 2) ? HIDE[1] : t > 6.4 ? HIDE[2] : t < -5 ? HIDE[4] : HIDE[3];
      const dd = abs(s - 11.5) / 5 + abs(t - 0.4) / 3.6; if (dd < 1) c = dd < 0.45 ? GOLD[3] : dd < 0.8 ? GOLD[2] : HIDE[1]; }
    if (c) L.px(x, y, c); }
}

// ---------------------------------------------------------------- lace and black cloth at any angle, drawn in the arm's own frame
// the ruffle at a wrist: o the wrist, ang the way the fingers go
function ruffle(L, o, ang) {
  const J = joint(o, ang), lit = J.n[0] * -0.52 + J.n[1] * -0.72 > 0 ? 1 : -1; for (let y = R(o[1]) - 14; y <= R(o[1]) + 14; y++) for (let x = R(o[0]) - 14; x <= R(o[0]) + 14; x++) { const [s, t] = J.st(x, y), k = (s + 5) / 10, hw = 4.4 + 4.4 * clamp(k); if (k < 0 || abs(t) > hw) continue;
    const pl = (t * lit / hw + 1) / 2 * 4.7, n = floor(pl), fr = 1 - (pl - n), tip = 3.6 + 2 * sin(fr * PI); if (s > tip) continue;
    let i = fr < 0.24 ? 1 : fr < 0.56 ? 4 : fr < 0.82 ? 3 : 2; if (n === 0) i = max(1, i - 1); if (s < -1.6) i = max(0, i - 1);
    L.px(x, y, LACE[i]); }
}
// a torn sleeve: o the wrist, ang the way to the elbow, len, how wide at the cuff and at its open end; sw: the hem's lag, px
function sleeve(L, o, ang, len, w0, w1, sw = 0, seed = 1) {                      // (seed 2: the raised arm's, a stub with nothing to see in it; an arm of seed 0 has none)
  const J = joint(o, ang, 1), n = len + 8, up = J.n[0] * -0.5 + J.n[1] * -0.56 > 0 ? 1 : -1; for (let y = R(o[1]) - n; y <= R(o[1]) + n; y++) for (let x = R(o[0]) - n; x <= R(o[0]) + n; x++) {
    let [s, t] = J.st(x, y); if (s < -1 || s > len + 6) continue; const v = clamp(s / len); t -= sw * v * v * (J.n[1] >= 0 ? 1 : -1); const hw = lerp(w0, w1, v ** 0.8); if (abs(t) > hw) continue; const u = t / hw * up, tooth = 5.5 * abs(((u * 2.3 + seed * 0.37 + 9) % 1) * 2 - 1) + 3 * hash(floor(u * 2.3 + seed * 0.37 + 9), seed); if (s > len + 3 - tooth) continue;
    if (seed === 2) { const gap = 5 * abs(((u * 1.5 + 9.2) % 1) * 2 - 1); if (s > len + 1 - gap) continue; L.px(x, y, GOWN[hw - abs(t) < 1.4 && u > 0 ? 4 : u > 0.25 ? 3 : abs(u + 0.15) < 0.14 && v > 0.25 ? 0 : u > -0.45 ? 2 : 1]); continue; }
    const mouth = seed === 2 ? 9 : hypot((s - len + 2.4) / 4.4, (t + hw * 0.1 * up) / (hw * 0.62)); let c;
    if (mouth < 1 && s > len - 9) c = mouth > 0.86 ? GOWN[0] : LINING[mouth < 0.4 ? 2 : 1];
    else { const f = sin((u * 2.1 + v * 0.55 + seed) * PI); let i = f > 0.62 ? 3 : f > -0.1 ? 2 : f > -0.7 ? 1 : 0; if (u > 0.4 && f > 0.3) i++; if (u < -0.5) i--; if (hw - abs(t) < 1.3 && u > 0) i = v > 0.5 ? 5 : 4; if (s > len - 0.5 - tooth) i = min(i, 2); c = GOWN[clamp(i, 0, 5)]; }
    L.px(x, y, c); }
}
// the ruff and gown when nobody holds them up: a heap (pivot: its middle, on the floor)
const HEAP = mk({ gown: { pivot: [19, 8], px: `
    ...........uuuu.....uuu................
    .......uuuvwwwvuu.uvwwvuuu.............
    ....uuvvwxxxxwwwvvwxxxwwwvuu..uuu......
    ..uvwwxxyyxxxwwwxxxyyyxxxwwvuvwwvuu....
    .uwxxyyzMLzyyxxxxyyzzyyyxxxwwxxxwwvuu..
    uwxyyzLMMLLzyyyyyzLLzzyyyyxxxxyyxxxwvu.
    wxyzz.LLLzzzzzzzzLLMLLzzzyyyyyyyyyxxxwv
    yz..zz..zzz..zzzz..zLzz..zzzz..zzzyyyzz` } }, GP);
// a letter written on the air, in three strokes, and the ring that holds it
const RUNE = grid(rows(`
    ......S......
    .....sSs.....
    ......s......
    ..s...s...s..
    ..ss..s..ss..
    ...ssrsrss...
    .....sSs.....
    ......s......
    ...ss.s.ss...
    ..s...s...s..
    ......s......
    .....sSs.....
    ......S......`), P);
function letter(L, c, k, rad = 10) {
  for (let i = 0; i < 40 * min(1, k * 1.4); i++) { const a = -1.9 + i * PI * 2 / 40, x = R(c[0] + cos(a) * rad), y = R(c[1] + sin(a) * rad); L.px(x, y, GLOW[i % 5 ? 4 : 5]); if (i % 10 === 0) { L.px(R(c[0] + cos(a) * (rad + 2)), R(c[1] + sin(a) * (rad + 2)), GLOW[3]); L.px(R(c[0] + cos(a) * (rad + 3)), R(c[1] + sin(a) * (rad + 3)), GLOW[3]); } }
  if (k > 0.35) { const g = RUNE, h = R(g.h * min(1, (k - 0.35) / 0.55)); L.blit(g.crop(0, 0, g.w, max(1, h)), R(c[0]) - 6, R(c[1]) - 6); }
}

// a leaf torn out of the book, turning over as it goes
const TORN = [`
    .55555.
    5544455
    .53335.
    ..444..`, `
    ..55..
    .5445.
    554455
    ..55..`, `
    5....5
    454454
    .4554.`].map((g) => grid(rows(g), { 3: LEAF[2], 4: LEAF[3], 5: LEAF[5] }));

// ---------------------------------------------------------------- what the hands can do (each finger: knuckle, joint, last joint, spread)
const TH = {   // the thumb, by its points
  out: [[-4.2, 3.5, -1.6], [-10, 10, -3], [-14, 17, -4], [-16, 23, -4.2]], side: [[-4.2, 3.5, -1.6], [-9, 10.5, -3], [-9.8, 18, -4.6], [-7.6, 24, -5.4]],
  fist: [[-4.2, 3, -1.6], [-9, 8.5, -7], [-7.4, 11.4, -14.6], [-1.2, 12.4, -17.4]], pinch: [[-4.2, 3, -1.6], [-9.4, 8.4, -6.4], [-7.4, 11.6, -13], [-2.6, 12, -16.6]],
  over: [[-4.2, 3.5, -1.6], [-10, 9, -3.5], [-12.6, 14.5, -9], [-9.6, 17.6, -14.6]], quill: [[-4.2, 3, -1.6], [-10, 9, -5], [-9, 17, -11], [-5, 21.6, -14.6]],
};
const spread = [[-14, 8, 8, -12], [-16, 6, 6, -2], [-14, 8, 8, 8], [-10, 10, 10, 20]], flat = [[4, 4, 4, -3], [2, 4, 4, 0], [4, 4, 4, 3], [6, 6, 4, 7]], curled = [[26, 44, 30, -8], [22, 48, 34, 0], [28, 50, 36, 8], [34, 52, 38, 16]];
// the left hand (the one that hushes)
export const LH = {
  hush: { f: [[2, 6, 5, -1], [82, 100, 56, 0], [94, 100, 56, 0], [106, 98, 56, 0]], t: TH.fist, d: [0, 1, 0], n: [-0.62, 0.1, -0.78] },
  cock: { f: [[-8, 14, 12, -8], [60, 98, 48, 0], [16, 30, 22, 7], [6, 28, 22, 16]], t: TH.pinch, d: [0.92, 0.36, 0.12], n: [-0.3, 0.9, 0.2] },
  cocked: { f: [[-14, 12, 10, -10], [68, 100, 52, 0], [10, 26, 20, 8], [-2, 24, 20, 18]], t: TH.pinch, d: [0.88, 0.45, 0.12], n: [-0.38, 0.88, 0.2] },
  flick: { f: [[-16, 24, 20, -14], [-2, 4, 4, 0], [16, 36, 26, 9], [10, 44, 34, 19]], t: TH.out, d: [0.98, 0.16, 0.1], n: [-0.14, 0.86, 0.42] },
  flung: { f: [[-16, 14, 12, -19], [-18, 2, 2, -3], [-8, 20, 16, 12], [-8, 26, 20, 26]], t: TH.out, d: [0.88, 0.46, 0.1], n: [-0.3, 0.52, 0.78] },
  above: { f: spread, t: TH.out, d: [0.93, 0.32, 0.1], n: [-0.2, 0.55, 0.8] },
  clap: { f: flat, t: TH.side, d: [1, -0.05, 0.05], n: [0.04, 0.8, 0.6] },
  write: { f: [[22, 30, 10, -2], [42, 50, 24, 0], [60, 74, 42, 2], [66, 82, 42, 6]], t: TH.quill, d: [0.9, 0.3, 0.1], n: [-0.24, 0.78, 0.56] },
  stop: { f: [[-6, 10, 10, -9], [-8, 8, 8, -1], [-6, 10, 10, 8], [-2, 12, 12, 17]], t: TH.out, d: [0.34, 0.92, 0.1], n: [-0.72, 0.3, 0.62], gaps: [[3, 2], [2, 1]] },
  hold: { f: [[10, 22, 16, -6], [8, 24, 18, 0], [10, 26, 20, 6], [14, 28, 22, 13]], t: TH.side, d: [0.96, -0.12, 0.1], n: [0.08, 0.64, 0.74] },
  tense: { f: [[-14, 44, 36, -17], [-16, 48, 38, -3], [-12, 48, 38, 11], [-8, 46, 38, 25]], t: TH.out, d: [0.45, 0.88, 0.1], n: [-0.5, 0.26, 0.83] },
  limp: { f: [[24, 26, 16, -3], [30, 30, 18, 0], [34, 34, 20, 3], [38, 36, 22, 7]], t: TH.side, d: [0.34, -0.93, 0.1], n: [0.8, 0.3, 0.5] },
  dead: { f: curled, t: TH.side, d: [0.98, 0.1, 0.1], n: [-0.1, 0.92, 0.36] },
  dead2: { f: [[30, 52, 36, -8], [28, 56, 40, 0], [34, 58, 42, 8], [40, 60, 44, 16]], t: TH.side, d: [0.99, 0.02, 0.1], n: [-0.02, 0.92, 0.36] },
};
for (const q of Object.values(LH)) { q.left = 1; q.sc = 0.88; }
// the right hand (the one that carries)
export const RH = {
  carry: { f: [[-20, 36, 36, -5], [-24, 28, 26, 2], [-28, 22, 20, 11], [-32, 18, 18, 20]], t: TH.over, d: [1, 0, 0], n: [0, -0.74, 0.67] },
  below: { f: spread, t: TH.out, d: [0.98, 0.02, 0.1], n: [0, -0.72, 0.68] },
  clap: { f: flat, t: TH.side, d: [1, 0.05, 0.05], n: [0.04, -0.76, 0.65] },
  grip: { f: [[-4, 30, 34, -9], [-6, 32, 34, 1], [-6, 34, 34, 11], [-4, 38, 34, 21]], t: TH.over, d: [0.98, 0.02, 0.1], n: [0.02, -0.5, 0.86], nails: 1 },                       // (its nails catch the light as they come round the board)
  press: { f: [[-6, 4, 4, -4], [-7, 3, 3, 0], [-6, 4, 4, 4], [-4, 6, 4, 9]], t: TH.side, d: [1, 0.02, 0.06], n: [0, 0.77, 0.64] },       // a flat palm, pressing the noise down
  tense: { f: [[-12, 40, 38, -10], [-14, 42, 38, 1], [-12, 44, 38, 12], [-10, 46, 38, 23]], t: TH.out, d: [0.97, 0.12, 0.1], n: [0.08, -0.48, 0.87], nails: 1 },
  limp: { f: [[10, 30, 24, -5], [12, 32, 26, 1], [14, 34, 28, 7], [18, 36, 30, 14]], t: TH.side, d: [0.9, -0.4, 0.1], n: [-0.2, -0.7, 0.68] },
  dead: { f: [[34, 46, 34, -6], [42, 52, 38, 0], [50, 58, 40, 6], [58, 60, 42, 13]], t: TH.side, d: [0.97, 0.12, 0.1], n: [0.08, -0.84, 0.54] },
};
for (const q of Object.values(RH)) q.sc = 0.9;
// where a hand is between two of its poses at key j: track [[key, pose], ...]
const handAt = (set, tr, j) => { let i = 0; while (i + 1 < tr.length && tr[i + 1][0] <= j) i++; const [a, A] = tr[i]; if (i + 1 >= tr.length || a >= j) return set[A]; const [b, Z] = tr[i + 1]; return between(set[A], set[Z], (j - a) / (b - a)); };

// ---------------------------------------------------------------- the clips
export const plan = {
  classes: { flick: 'snap', clap: 'heavy', sigil: 'chant', silence: 'chant' },
  distances: { flick: 0, clap: 12, sigil: 0, silence: 0 },
  clips(make, k, clips) {
    [4, 5, 6, 7, 9, 5].forEach((d, j) => { if (clips.silence) clips.silence.frames[j].d = d; });                          // the palm pats twice before the ring goes
    make('ward', 9, [3, 3, 12, 9, 9, 9, 4, 3, 3], (j) => ({ ward: j }));                             // the book held up open at him: strike it and it shuts
    make('shut', 9, [2, 4, 5, 5, 5, 5, 6, 5, 4], (j) => ({ shut: j }));                                // it has the blow, holds it, and springs open again
  },
};

// ---------------------------------------------------------------- the pose
// L, R: the wrists; lh, rh: each hand's pose (null: the drawing of the idle); S the middle of the near lens, sk how the
// glasses look, flash; N the ruff; bk: the book's state { open: leaf } | { jaws: [H, lo, hi] } | { hang: [at, ang] }; w, fall: the cloth's lag
function poseOf(f) {
  const j = f.j, a = f.a, p = { L: [6, -33], lh: null, hh: 'hush', R: [-12, -10], rh: null, ch: 'carry', S: [-8, -77], sk: 'level', flash: 0, N: [-19, -52], bk: { open: -1 }, w: 0, fall: 0, front: 0, nl: 0 };
  const T = (list) => list[min(j, list.length - 1)];
  if (f.name === 'idle') {
    const b = sin(a), b2 = sin(a - 0.8), b3 = sin(a - 1.6);
    p.S = at(p.S, 0, R(b * 1.6)); p.L = at(p.L, 0, R(b2 * 1.8)); p.R = at(p.R, 0, R(b3 * 1.8)); p.w = b3 * 0.9; p.N = at(p.N, 0, R(sin(a - 0.5) * 1.6)); p.fall = -3 + sin(a - 2.4) * 2;
    p.fing = j; p.bk = { open: [-1, 0.08, 0.25, 0.42, 0.6, 0.8, 0.95, -1][j] }; p.sk = j === 6 || j === 7 ? 'down' : 'level';
  } else if (f.walk) {
    // it glides: the glasses go first, the hushing finger wags (no, no, no), the ruff and the book come after
    const b = sin(a), b2 = sin(a - 0.9), b3 = sin(a - 1.8), wag = [0, 2, 3, 2, 0, -2, -3, -2][j];
    p.S = at(p.S, 7 + R(b * 0.8), -1 + R(b * 1.4)); p.L = at(p.L, 7 + R(wag * 0.7), R(b2 * 1.8)); p.wag = wag; p.fing = j; p.R = at(p.R, 2 + R(b3 * 1.2), R(b3 * 1.8)); p.w = 2.2 + b3 * 1.4; p.N = at(p.N, 4 + R(b2 * 0.8), R(sin(a - 0.6) * 1.6)); p.fall = -4 + sin(a - 2.6) * 2.4; p.nl = -2 - R(b3);
    p.bk = { open: [0.1, 0.3, 0.5, 0.7, 0.9, -1, -1, -1][j] }; p.sk = j > 3 ? 'down' : 'level';
  } else if (f.name === 'flick') {
    // the hand comes down from its lips, the middle finger drawn back under the thumb, held close to him; and let go
    p.L = T([[5, -37], [2, -44], [-1, -49], [4, -46], [2, -47], [9, -44], [14, -41], [13, -42], [11, -45], [11, -46], [10, -40], [8, -34], [7, -33], [6, -33]]);
    p.lh = j > 10 ? null : handAt(LH, [[-1, 'hush'], [2, 'cock'], [4, 'cocked'], [5, 'cocked'], [6, 'flick'], [8, 'flung'], [12, 'hush']], j);
    p.S = T([[-8, -77], [-8, -76], [-8, -75], [-5, -74], [-4, -74], [-2, -74], [-1, -75], [-2, -76], [-4, -77], [-6, -78], [-7, -78], [-8, -78], [-8, -77], [-8, -77]]); p.sk = j > 1 && j < 8 ? 'down' : 'level'; p.flash = j === 4 || j === 5;
    p.N = T([[-19, -52], [-20, -52], [-21, -51], [-21, -51], [-21, -51], [-19, -51], [-15, -51], [-14, -52], [-15, -52], [-16, -53], [-17, -53], [-18, -52], [-19, -52], [-19, -52]]);
    p.R = T([[-12, -10], [-13, -10], [-14, -9], [-15, -9], [-15, -9], [-13, -10], [-10, -12], [-9, -12], [-10, -11], [-11, -10], [-12, -9], [-12, -10], [-12, -10], [-12, -10]]);
    p.w = T([0, 0, 1, 1, 0.6, 2, 4, 3, 1, -1, -1, 0, 0, 0]); p.fall = -p.w * 1.1; p.nl = T([0, 0, 1, 1, 1, -1, -3, -3, -2, -1, 0, 0, 0, 0]); p.front = j < 11;
    p.bk = { open: [-1, -1, -1, -1, -1, 0.06, 0.2, 0.4, 0.55, 0.7, 0.85, 0.95, -1, -1][j] };
  } else if (f.name === 'clap') {
    // the book let go on its chain; one hand to the ceiling, one to the floor; and shut on him
    p.L = T([[7, -38], [5, -48], [3, -57], [6, -61], [6, -63], [13, -56], [20, -42], [20, -41], [19, -45], [16, -47], [13, -44], [10, -37], [7, -33], [6, -33]]);
    p.lh = j > 11 ? null : handAt(LH, [[-1, 'hush'], [3, 'above'], [5, 'above'], [6, 'clap'], [7, 'clap'], [9, 'above'], [13, 'hush']], j);
    p.R = T([[-10, -10], [-4, -12], [2, -13], [5, -13], [5, -12], [11, -17], [16, -30], [16, -29], [14, -25], [9, -20], [1, -15], [-6, -11], [-11, -10], [-12, -10]]);
    p.rh = j > 11 ? null : handAt(RH, [[-1, 'carry'], [2, 'below'], [5, 'below'], [6, 'clap'], [7, 'clap'], [9, 'below'], [12, 'carry']], j);
    p.S = T([[-8, -77], [-9, -77], [-11, -76], [-11, -75], [-11, -75], [-7, -75], [-2, -75], [-1, -74], [-3, -75], [-5, -77], [-7, -78], [-8, -78], [-8, -77], [-8, -77]]); p.sk = T(['level', 'level', 'level', 'down', 'down', 'down', 'level', 'level', 'down', 'down', 'down', 'level', 'level', 'level']); p.flash = j === 4 || j === 5;
    p.N = T([[-19, -52], [-20, -51], [-21, -50], [-22, -50], [-22, -50], [-19, -51], [-13, -51], [-12, -51], [-13, -52], [-15, -53], [-17, -53], [-18, -52], [-19, -52], [-19, -52]]);
    p.bk = j === 0 ? { jaws: [at(p.R, 4, -12), 4, 30] } : j === 11 ? { jaws: [at(p.R, 10, -11), 2, 46] } : j === 12 ? { jaws: [at(p.R, 14, -9), 0, 112] } : j < 11 ? { hang: [T([0, [-19, -34], [-20, -31], [-20, -31], [-20, -32], [-19, -32], [-17, -33], [-16, -32], [-16, -31], [-16, -31], [-15, -32]]), T([0, 24, 9, 0, 0, -12, -33, -30, -9, 15, 30])] } : { open: -1 };
    p.w = T([0, 0, 1, 1, 0, 2, 5, 4, 1, -1, -1, 0, 0, 0]); p.fall = T([0, 2, 3, 2, 3, -2, -4, -3, 0, 2, 1, 0, 0, 0]); p.nl = T([0, 1, 1, 1, 1, -1, -4, -3, -1, 1, 1, 0, 0, 0]); p.front = j < 6 || (j > 8 && j < 12); p.palms = j > 5 && j < 9;
  } else if (f.name === 'sigil') {
    // the book raised open, and a letter written on the air over it, stroke by stroke; the palm drives it at him
    p.R = T([[-12, -12], [-11, -17], [-10, -22], [-9, -24], [-9, -25], [-9, -24], [-6, -22], [-6, -21], [-7, -20], [-8, -18], [-10, -15], [-11, -12], [-12, -10], [-12, -10]]);
    p.L = T([[5, -40], [3, -50], [2, -56], [6, -60], [3, -53], [-2, -48], [22, -41], [24, -41], [22, -42], [18, -42], [13, -38], [9, -34], [7, -33], [6, -33]]);
    p.lh = j > 10 ? null : handAt(LH, [[-1, 'hush'], [1, 'write'], [4, 'write'], [6, 'stop'], [8, 'stop'], [12, 'hush']], j);
    p.S = T([[-8, -77], [-8, -78], [-9, -79], [-8, -80], [-9, -79], [-10, -79], [-5, -78], [-4, -78], [-5, -78], [-6, -78], [-7, -78], [-8, -78], [-8, -77], [-8, -77]]); p.sk = j > 0 && j < 5 ? 'up' : 'level'; p.flash = j === 5 || j === 6;
    p.N = T([[-19, -52], [-19, -53], [-20, -54], [-20, -54], [-20, -54], [-21, -54], [-17, -53], [-16, -53], [-17, -53], [-18, -53], [-19, -53], [-19, -52], [-19, -52], [-19, -52]]);
    p.bk = { open: [0.2, 0.45, 0.7, 0.3, 0.6, 0.9, 0.4, 0.55, 0.7, 0.85, 0.95, -1, -1, -1][j] }; p.w = T([0, 0, 0.6, 0.4, 0, -1, 3, 3, 1, 0, 0, 0, 0, 0]); p.fall = T([0, 2, 3, 2, 1, 1, -1, -1, 0, 1, 1, 0, 0, 0]); p.front = j < 11;
    p.rune = [0, 0.15, 0.45, 0.75, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0][j]; p.runeAt = j < 6 ? [44, -52] : [48, -49];
    if (j > 0 && j < 5) { const t = -1.9 + min(1, p.rune * 1.4) * PI * 2, q = p.rune > 0.95 ? [0, 7] : p.rune > 0.7 ? [2, 1] : [cos(t) * 10, sin(t) * 10], n = hand(p.lh).tips[0]; p.L = [R(p.runeAt[0] + q[0] - n[0]), R(p.runeAt[1] + q[1] - n[1])]; }
  } else if (f.name === 'silence') {
    // the book clapped shut and dropped, the finger held up in his very face, the other hand pressing the noise down; then back
    // to where its lips would be, and nothing makes a sound
    p.L = T([[8, -34], [16, -35], [25, -36], [31, -37], [33, -38], [20, -36], [6, -33], [6, -32], [6, -33], [6, -33], [6, -33], [6, -33], [6, -33], [6, -33]]); p.fing = j > 6 ? (j - 6) % 8 : 0;
    p.R = T([[-8, -14], [0, -23], [4, -16], [5, -23], [5, -16], [3, -17], [1, -15], [0, -14], [0, -14], [0, -14], [-2, -14], [-6, -12], [-11, -10], [-12, -10]]);
    p.rh = j > 11 ? null : handAt(RH, [[-1, 'carry'], [1, 'press'], [10, 'press'], [12, 'carry']], j);
    p.S = T([[-6, -77], [-3, -77], [1, -76], [3, -75], [4, -75], [-1, -76], [-8, -77], [-8, -76], [-8, -77], [-8, -77], [-8, -77], [-8, -78], [-8, -77], [-8, -77]]); p.sk = j > 0 && j < 6 ? 'down' : 'level'; p.flash = j === 4 || j === 5 || j === 6;
    p.N = T([[-18, -52], [-16, -52], [-13, -51], [-11, -50], [-10, -50], [-14, -51], [-20, -52], [-21, -52], [-20, -52], [-19, -52], [-19, -52], [-19, -52], [-19, -52], [-19, -52]]);
    p.bk = j === 0 ? { jaws: [at(p.R, 6, -10), 4, 20] } : j === 11 ? { jaws: [at(p.R, 8, -11), 2, 40] } : j === 12 ? { jaws: [at(p.R, 13, -9), 0, 108] } : j < 11 ? { hang: [T([0, [-17, -34], [-16, -31], [-14, -31], [-14, -31], [-17, -32], [-20, -32], [-20, -31], [-20, -31], [-19, -31], [-19, -31], [-18, -32]]), T([0, 27, 9, -9, 0, 15, 21, 9, 0, 0, 0, 15])] } : { open: -1 };
    p.w = T([0, 1, 2, 1, 0, -2, -3, -1, 0, 0, 0, 0, 0, 0]); p.fall = T([0, 2, 0, -1, 0, 2, 3, 1, 0, 0, 0, 0, 0, 0]); p.front = j < 6; p.arm = 1;
  } else if (f.ward !== undefined || f.shut !== undefined) {
    const s = f.shut !== undefined, H = s ? T([[12, -42], [14, -41], [13, -42], [14, -41], [13, -41], [8, -43], [4, -40], [2, -33], [0, -26]]) : T([[4, -26], [8, -36], [12, -42], [12, -42], [12, -43], [12, -42], [9, -37], [5, -29], [0, -24]]);
    const g = s ? T([[2, 7], [2, 7], [7, 12], [-3, 2], [2, 8], [-24, 100], [-14, 112], [-6, 120], [0, 140]]) : T([[0, 110], [-8, 60], [-24, 38], [-26, 36], [-28, 40], [-25, 35], [-14, 44], [-4, 100], [0, 140]]);
    p.bk = { jaws: [H, ...g] };
    p.R = at(H, s ? T([-14, -14, -14, -14, -14, -18, -18, -16, -14]) : -16, s ? T([15, 15, 15, 15, 15, 17, 18, 16, 14]) : T([14, 15, 17, 17, 17, 17, 16, 14, 14])); p.rh = s ? handAt(RH, [[0, 'grip'], [4, 'grip'], [5, 'tense'], [6, 'tense'], [8, 'carry']], j) : handAt(RH, [[-1, 'carry'], [2, 'grip'], [6, 'grip'], [8, 'carry']], j); if (j === 8) p.rh = null;
    p.L = at(H, s ? T([-15, -15, -15, -15, -15, -8, -4, 4, 7]) : T([2, -5, -13, -14, -15, -14, -10, 1, 7]), s ? T([-11, -11, -13, -9, -11, -22, -18, -2, -5]) : T([-10, -11, -13, -12, -14, -12, -11, -5, -7])); p.lh = s ? handAt(LH, [[0, 'hold'], [4, 'hold'], [5, 'tense'], [6, 'tense'], [8, 'hush']], j) : handAt(LH, [[-1, 'hush'], [2, 'hold'], [6, 'hold'], [8, 'hush']], j); if (j === 8) { p.lh = null; p.L = [7, -33]; p.R = [-12, -10]; p.bk = { jaws: [at(p.R, 13, -9), 0, 130] }; }
    p.grip = s ? j < 6 : j > 0 && j < 7;
    p.S = s ? T([[-7, -75], [-6, -74], [-6, -74], [-6, -73], [-6, -74], [-14, -78], [-13, -78], [-10, -78], [-8, -77]]) : T([[-8, -77], [-9, -77], [-10, -76], [-10, -76], [-10, -77], [-10, -76], [-9, -77], [-8, -78], [-8, -77]]); p.sk = s ? T(['down', 'down', 'down', 'down', 'down', 'askew', 'askew', 'level', 'level']) : j > 1 && j < 7 ? 'down' : 'level'; p.flash = s ? j < 2 : j === 2;
    p.N = s ? T([[-18, -52], [-17, -51], [-18, -52], [-17, -51], [-18, -51], [-24, -52], [-23, -52], [-21, -52], [-19, -52]]) : T([[-19, -52], [-20, -52], [-21, -51], [-21, -51], [-21, -52], [-21, -51], [-20, -52], [-19, -52], [-19, -52]]); p.front = j === 8 ? 0 : s ? j > 4 : j > 6 || j === 0; p.w = s ? T([2, 1, 0, 1, 0, -4, -3, -1, 0]) : 0; p.nl = s ? T([-1, 0, 1, 0, 0, 3, 2, 1, 0]) : 0; p.fall = s ? T([-2, 0, 1, 0, 1, 4, 2, 0, 0]) : 1; p.scraps = s && (j === 5 || j === 6) ? j - 4 : 0;
  } else if (f.name === 'hurt') {
    // every piece is knocked a different way, and the body that is not there pulls them together again
    p.S = T([[-14, -77], [-19, -78], [-16, -79], [-11, -78], [-9, -77]]); p.sk = T(['askew', 'askew', 'askew', 'level', 'level']); p.N = T([[-22, -52], [-26, -51], [-24, -51], [-21, -52], [-20, -52]]);
    p.L = T([[2, -39], [0, -46], [1, -45], [4, -41], [6, -34]]); p.lh = handAt(LH, [[-1, 'hush'], [1, 'tense'], [2, 'tense'], [5, 'hush']], j); if (j === 4) p.lh = null; p.R = T([[-15, -12], [-20, -14], [-18, -12], [-14, -10], [-12, -10]]); p.rh = handAt(RH, [[-1, 'carry'], [1, 'tense'], [2, 'tense'], [5, 'carry']], j);
    p.bk = { jaws: [at(p.R, 6, -9 - T([2, 6, 4, 1, 0])), 0, T([120, 74, 88, 130, 150])] }; p.w = T([-2, -5, -3, 0, 1]); p.nl = T([2, 4, 2, 0, 0]); p.fall = T([3, 5, 2, -1, 0]); p.front = j < 4; p.scraps = T([0, 1, 2, 0, 0]);
  } else if (f.name === 'dodge') {
    // it shuts itself up like a book: hands in, the book clapped between them, back and away, and opens again
    const k = [0, 0.4, 0.8, 1, 1, 0.8, 0.4, 0][j], M = (u, v) => mix(u, v, k); p.S = at(M(p.S, [-12, -68]), j > 0 && j < 5 ? 2 : -1, 0); p.sk = j > 1 && j < 6 ? 'down' : 'level'; p.N = at(M(p.N, [-20, -46]), j > 4 ? -2 : 0, 0);
    p.grip = j > 1 && j < 6; p.L = M(p.L, p.grip ? [-20, -36] : [-8, -38]); p.lh = j === 0 || j > 5 ? null : handAt(LH, [[0, 'hush'], [2, 'hold'], [5, 'hold'], [7, 'hush']], j); const bk = at(M(p.R, [-15, -22]), 8, -9); p.R = at(bk, ...(p.grip ? [-14, 15] : [-8, 9]));                       // (shut, it lies in the lower hand as in 'shut': four fingers round the board, the other hand's hidden behind it)
    p.rh = j === 0 || j === 7 ? null : handAt(RH, [[0, 'carry'], [2, 'grip'], [5, 'grip'], [7, 'carry']], j);
    p.bk = j === 0 || j === 7 ? { open: -1 } : { jaws: [bk, 6, T([0, 80, 30, 12, 12, 40, 100])] }; if (p.grip) p.hide = bk[0] + 15; p.w = T([0, -1, -4, -5, -5, -3, 2, 1]); p.nl = -p.w * 0.7; p.fall = T([0, 1, 4, 5, 4, 1, -2, 0]);
  } else if (f.name === 'death') {
    // whoever it was has gone. The hands fall as hands fall; the ruff and the gown go down on themselves; the glasses hang there
    // one beat longer, are pulled down by their chain, and break; and the book, last of all, closes itself
    p.dead = 1; p.front = j < 2;
    p.S = T([[-12, -78], [-12, -78], [-11, -78], [-10, -78], [-9, -77], [-8, -76], [-8, -75], [-6, -42], [-3, -6], [-3, -5]]); p.sk = T(['askew', 'level', 'level', 'level', 'level', 'down', 'down', 'askew', 'broken', 'broken']); p.dim = j > 7 ? 2 : j > 4 ? 1 : 0;
    p.N = T([[-23, -51], [-22, -48], [-22, -40], [-23, -29], [-24, -18], [-25, -11], [-25, -10], [-25, -11], [-25, -10], [-25, -10]]); p.heap = j > 4;
    p.lh = j === 0 ? LH.tense : handAt(LH, [[0, 'tense'], [3, 'limp'], [5, 'dead'], [6, 'dead2'], [7, 'dead'], [9, 'dead']], j); p.L = T([[4, -44], [8, -46], [12, -45], [16, -37], [19, -26], [22, -14], [24, -15], [24, -13], [24, -13], [24, -13]]); p.lrest = j > 4 ? (j === 6 ? 2 : 1) : 0;
    p.rh = handAt(RH, [[-1, 'carry'], [0, 'tense'], [2, 'limp'], [4, 'dead'], [9, 'dead']], j); p.R = T([[-16, -14], [-16, -15], [-19, -13], [-22, -10], [-25, -9], [-26, -9], [-26, -9], [-26, -9], [-26, -9], [-26, -9]]); p.rrest = j > 2 ? 1 : 0;
    p.bk = { fall: T([[2, -24], [3, -22], [6, -13], [10, -5], [12, -4], [13, -5], [13, -4], [13, -4], [13, -4], [13, -4]]), hi: T([180, 180, 180, 180, 180, 180, 172, 140, 78, 7]) };
    p.w = T([-2, -1, 0, 0, 0, 0, 0, 0, 0, 0]); p.fall = T([4, 3, -4, -8, -8, -6, -6, -6, -6, -6]);
  }
  if (!p.dead && !p.rh && f.name !== 'idle' && !f.walk) p.fall = min(p.fall, 0) - 2;
  // it stands on nothing: every piece seven or eight px off the floor (the dead come down key by key, the glasses last)
  const D = p.dead, up = D ? T([7, 5, 3, 1, 0]) : 8, hi = D ? (j < 7 ? 7 : 0) : 7, li = (q, n = up) => [q[0], q[1] - n];
  p.L = li(p.L); p.R = li(p.R); p.N = li(p.N); p.S = li(p.S, hi); if (p.runeAt) p.runeAt = li(p.runeAt); const b = p.bk; if (b.jaws) b.jaws = [li(b.jaws[0]), ...b.jaws.slice(1)]; if (b.hang) b.hang = [li(b.hang[0]), b.hang[1]]; if (b.fall) b.fall = li(b.fall);
  return p;
}

export function draw(k, f) {
  const st = stage(k, f), p = poseOf(f), H = p.L, C = p.R, S = p.S, w = p.w, N = p.N, bk = p.bk, B = bk.fall || at(C, 14, -9);
  const put = (L, g, q, flip) => st.stamp(L, g.img, g.pivot, q, flip);
  // a part with its own ink line wherever it lies on what is already painted
  const inked = (fn, c = INK) => st.part((L) => { fn(L); const o = Img.from(L), F = st.frame.img; for (let y = 1; y < o.h - 1; y++) for (let x = 1; x < o.w - 1; x++) if (!o.a(x, y) && F.a(x, y) && (o.a(x - 1, y) || o.a(x + 1, y) || o.a(x, y - 1) || o.a(x, y + 1))) L.px(x, y, c); });
  const ang = (d) => angOf([0, 0], [d[0], -d[1]]);                                             // a hand's way (y up) as a rig angle
  const seen = (o) => { const r = hand(o); return { pivot: r.pivot, img: grid(r.rows, P), tips: r.tips, end: r.end, thumb: r.thumb }; };
  // a hand that lies on the floor: its lowest pixel sets the wrist
  const rest = (g, q, lift) => { let low = 0; for (let y = 0; y < g.img.h; y++) for (let x = 0; x < g.img.w; x++) if (g.img.a(x, y)) low = y; return [q[0], g.pivot[1] - low - lift]; };
  // the arm of a solved hand: sleeve, hand, lace. sh: the shoulder it would hang from
  const arm = (o, q, sh, len, w0, w1, seed) => { const g = seen(o), e = add(q, g.end), a = ang(o.d), u = dir(a), v = sub(sh, e), l = hypot(v[0], v[1]) || 1, b = p.dead ? 0.15 : l < 16 ? 0.1 : 0.5, bk2 = [-u[0] * (1 - b) + v[0] / l * b, -u[1] * (1 - b) + v[1] / l * b];
    const slope = clamp(bk2[1] / max(0.3, -bk2[0]), -0.34, 0.3);
    if (seed === 1) st.part((L) => put(L, shift(GOWNS.near, null, (x) => (27 - x) * slope + p.fall * ((27 - x) / 27) ** 1.4), add(e, u, 1)));
    else if (seed) st.part((L) => sleeve(L, st.P(add(e, u, 1)), angOf([0, 0], bk2), len, w0, w1, w * 0.7 - (p.fall || 0) * 0.5, seed));
    return { g, e, a, tips: g.tips.map((t) => at(q, t[0], t[1])), end: seed === 1 ? at(e, -23, 23 * slope + 3 + p.fall) : add(e, bk2, len - 3) }; };
  const handOn = (m, q, hide) => { inked((L) => { put(L, m.g, q); if (hide) for (let y = 0, x0 = R(st.P([hide, 0])[0]); y < L.h; y++) for (let x = x0; x < L.w; x++) L.px(x, y, 0); }); inked((L) => ruffle(L, st.P(m.e), m.a)); };
  let la = null, ra = null, lq = H, rq = C;
  if (p.lrest) lq = rest(seen(p.lh), H, p.lrest); if (p.rrest) rq = rest(seen(p.rh), C, 1);

  // the gown: the shoulders, torn off below; and the chain, behind the ruff, down to the book
  if (p.heap) st.part((L) => put(L, HEAP.gown, [N[0] - 1, 0])); else st.part((L) => put(L, shift(GOWNS.mantle, (y) => -w * (y / 18) ** 1.5 * 1.6 + p.nl * y / 18), at(N, 0, 1)));
  const staple = bk.fall ? at(B, -17, -1) : bk.hang ? bk.hang[0] : bk.jaws ? at(bk.jaws[0], -1, -4) : at(B, -18, -1), from = at(S, -5, 2);
  if (p.sk !== 'broken') { const d = hypot(from[0] - staple[0], from[1] - staple[1]), bow = Math.sqrt(max(0, 66 - d)) * 3.1; st.part((L) => links(L, curve(from, [from[0] - bow - w, from[1] + 10], [(p.dead ? staple[0] : N[0] - 8) - bow * 0.5 - w, mix(from, staple, 0.66)[1]], staple).map(st.P))); }
  else st.part((L) => links(L, [at(B, -17, -2), at(B, -26, -3), at(B, -18, 0), at(B, -9, -1), at(B, -2, 1), at(S, -5, 4)].map(st.P)));
  if (p.lh) la = arm(p.lh, lq, [-10, -46], 13, 5, 8, p.hide ? 0 : 2); else if (p.front || p.arm) st.part((L) => sleeve(L, st.P(at(H, 0, 5)), angOf([0, 0], [-0.55, 0.84]), 12, 5, 8, -w * 0.6, 2));
  st.part((L) => put(L, shift(RUFF.on, (y) => p.nl * (4 - y) / 9), N));

  const left = () => {
    if (p.lh) { handOn(la, lq, p.hide); return; }
    const g = raised(p.fing || 0, p.wag || 0); inked((L) => put(L, g, H)); inked((L) => put(L, CUFF.up, at(H, 0, 3))); la = { tips: [at(H, -3 + (p.wag || 0), -36)] }; };
  const hung = () => inked((L) => tome(L, st.P(bk.hang[0]), bk.hang[1])), palm = resting(p.fing || 0);
  if (!p.front) left();
  // the carrying arm and the book
  const over = p.grip && p.rh;                                                                  // the near hand has the book from below, its fingers round the board
  if (p.rh) { ra = arm(p.rh, rq, [-24, -40], 21, 6, 11, 1); if (bk.hang) hung(); if (!over) handOn(ra, rq); } else { st.part((L) => put(L, shift(GOWNS.near, null, (x) => p.fall * ((27 - x) / 27) ** 1.4), at(C, -2, 1))); if (bk.hang) hung(); else st.part((L) => put(L, palm, C)); }
  if (bk.open !== undefined) inked((L) => book(L, st.P(B), bk.open), SKIN[0]);
  else if (bk.fall && bk.hi >= 165) inked((L) => book(L, st.P(B), -1));
  else if (bk.fall) inked((L) => jaws(L, st.P(at(B, 0, -2)), 0, bk.hi, 17));
  else if (bk.jaws) inked((L) => jaws(L, st.P(bk.jaws[0]), bk.jaws[1], bk.jaws[2]));
  if (over) handOn(ra, rq);
  if (p.palms) { inked((L) => { const g = grid(la.g.thumb, P); L.blit(g, R(st.P(lq)[0]) - la.g.pivot[0], R(st.P(lq)[1]) - la.g.pivot[1]); }); inked((L) => { const g = grid(ra.g.thumb, P); L.blit(g, R(st.P(rq)[0]) - ra.g.pivot[0], R(st.P(rq)[1]) - ra.g.pivot[1]); }); }                              // both thumbs, over the closed palms
  if (!p.rh) { if (bk.open !== undefined) inked((L) => put(L, HANDS.thumb, C)); st.part((L) => put(L, CUFF.flat, at(C, -1, 0))); }
  if (p.rune) st.part((L) => letter(L, st.P(p.runeAt), p.rune));                               // the letter on the air
  if (p.front) left();
  if (p.sk === 'broken') inked((L) => put(L, SPECS.broken, S)); else inked((L) => put(L, SPECS[(p.flash ? 'lit' : p.dim ? 'dim' : '') + p.sk], S));
  if (p.scraps) st.part((L) => { const q = st.P(at(bk.jaws ? bk.jaws[0] : B, 10, -10)); for (let i = 0; i < 5; i++) { const x = R(q[0] - 14 + i * 9 + (hash(i, 3) - 0.5) * 8 + p.scraps * (i - 2) * 3), y = R(q[1] - 10 - hash(i, 7) * 14 - p.scraps * 5 + abs(i - 2) * 4); if (!st.frame.img.a(x + 3, y + 1)) L.blit(TORN[(i + p.scraps) % 3], x, y); } });

  // the blows. What moves too fast to draw is a thin bone-white line behind the nails that made it, laid on after the outline
  const BONES = [NIB[5], SKIN[3], SKIN[4], SKIN[5]], trails = [], trail = (c, tip, a0, over = 3) => { const r = hypot(tip[0] - c[0], tip[1] - c[1]), a1 = angOf(c, tip), u = Math.sign(a1 - a0); trails.push([arc(st.P(c), r - 1, a0, a1 - u * over, 14), u]); st.hit(add(c, dir(a0 + u * 5), r - 3), add(c, dir(a1), r - 3), 4); };
  let aim = la.tips[0];
  if (f.name === 'flick') { const tip = la.tips[1] || la.tips[0]; aim = f.tip ? at(lq, 14, 4) : tip;
    if (f.live) st.hit(at(lq, 12, -2), at(tip, -2, 1), 6); if (f.j === 6) trail(at(lq, 16, -2), tip, 38);
    if (f.j === 7) st.part((L) => { const q = st.P(tip); for (const [x, y, n] of [[3, -5, 3], [5, 0, 4], [3, 5, 3]]) L.rect(R(q[0]) + x, R(q[1]) + y, n, 1, NIB[7]); }); }
  if (f.name === 'clap' && f.tip) aim = la.tips[1];
  if (f.name === 'clap' && f.live) { const m = mix(la.tips[1], ra.tips[1], 0.5); aim = m;
    if (f.j === 7) st.part((L) => { const q = st.P(at(m, 3, 0)); for (const [dx, dy] of [[1, 0], [0.8, -0.6], [0.8, 0.6], [0.3, -1], [0.3, 1]]) for (let s = 4; s < 11; s++) { const x = R(q[0] + dx * s), y = R(q[1] + dy * s); L.px(x, y, s < 8 ? SKIN[5] : NIB[7]); if (s < 7) L.px(x, y + 1, SKIN[4]); } });
    st.hit(at(mix(lq, rq, 0.5), -4, 0), at(m, -4, 0), 9); if (f.j === 6) { trail(at(lq, -14, 2), la.tips[1], 118, 2); trail(at(rq, -14, -2), ra.tips[1], 64, 2); } cutTo(st, f, { top: -62, near: 10 }); }   // (the upper hand's trail is painted above a jump's reach)
  if (f.name === 'sigil') { aim = f.j < 6 ? p.runeAt : [48, -55]; if (f.live) { st.hit(at(lq, 2, -6), at(lq, 14, -26), 7); if (f.j === 6) { st.hit([37, -54], [43, -54], 8); } cutTo(st, f, { top: -62, near: 18, far: 48 }); } }   // (the wrist, and the rune while it still hangs there)
  if (f.name === 'silence' && f.live) aim = at(S, 7, 10);
  st.aim(aim.map(R));
  // no pinhole for the outline to run ink into
  { const F = st.frame.img, o = Img.from(F); for (let y = 1; y < o.h - 1; y++) for (let x = 1; x < o.w - 1; x++) { if (o.a(x, y)) continue; const n = [o.get(x, y - 1), o.get(x - 1, y), o.get(x + 1, y), o.get(x, y + 1)].filter((c) => c >>> 24); if (n.length === 4) F.px(x, y, n.find((c, i) => n.indexOf(c) !== i) ?? n[1]); } }
  // no single dark or red speck in the middle of a light passage
  { const F = st.frame.img, o = Img.from(F), lum = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11, red = new Set([...HIDE]);
    for (let y = 1; y < o.h - 1; y++) for (let x = 1; x < o.w - 1; x++) { const c = o.get(x, y); if (!(c >>> 24)) continue; const dark = lum(c) < 45, isRed = red.has(c); if (!dark && !isRed) continue; let kin = 0; const n = new Map(); for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { if (!a && !b) continue; const q = o.get(x + a, y + b); if (!(q >>> 24)) { kin = 9; continue; } if (isRed && !dark ? red.has(q) : lum(q) < 50) kin++; else n.set(q, (n.get(q) || 0) + 1); }
      if (kin < 1 && n.size) F.px(x, y, [...n].sort((a, b) => b[1] - a[1])[0][0]); } }
  const out = st.done({ body: p.heap ? [-26, -20, 54, 20] : [R(-17 + (N[0] + 19) * 0.5), -k.h - 6, k.w * 2, k.h], keep: (c) => KEEP.has(c), anch: {
    mark: bk.jaws ? at(bk.jaws[0], 0, 6) : bk.hang ? add(bk.hang[0], dir(bk.hang[1]), 23) : at(B, 1, 3), mark2: bk.jaws ? at(bk.jaws[0], -2, 6) : bk.hang ? add(add(bk.hang[0], dir(bk.hang[1]), 23), dir(bk.hang[1] - 90), 3) : at(B, -3, 3),
    rag: ra ? ra.end : at(C, -25, 4 + p.fall), rag2: at(N, -9, p.heap ? 4 : 13), rag3: at(N, 3, p.heap ? 6 : 17) } });
  // a lone black pixel left between two lights of skin, paper or lace is a crease, not ink
  { const F = out.F.img, o = Img.from(F), soft = new Set([...SKIN, ...LEAF, ...LACE]), lum = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
    for (let y = 1; y < o.h - 1; y++) for (let x = 1; x < o.w - 1; x++) { const c = o.get(x, y); if (!(c >>> 24) || lum(c) > 45) continue; const n = []; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (a || b) n.push(o.get(x + a, y + b)); if (n.some((q) => !(q >>> 24) || lum(q) < 50) || n.filter((q) => soft.has(q)).length < 5) continue; F.px(x, y, n.filter((q) => soft.has(q)).sort((a, b) => lum(a) - lum(b))[0]); } }
  // the far hand's knuckle, where a single pixel of it shows over the shut book: ink, and no bump in the line above it
  if (bk.jaws && f.ward === undefined) { const F = out.F.img, o = Img.from(F), skin = new Set(SKIN), lum = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
    for (let y = 2; y < o.h - 1; y++) for (let x = 1; x < o.w - 1; x++) { const c = o.get(x, y); if (!skin.has(c) || lum(c) < 150) continue; let lone = true; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if ((a || b) && lum(o.get(x + a, y + b)) > 120 && o.a(x + a, y + b)) lone = false; if (!lone) continue;
      F.px(x, y, INK); if (![-1, 0, 1].some((a) => o.a(x + a, y - 2)) && !o.a(x - 1, y - 1) && !o.a(x + 1, y - 1)) F.px(x, y - 1, 0); } }
  for (const [pts, u] of trails) { const m = new Img(out.F.img.w, out.F.img.h); smear(m, pts, 4, BONES, { side: u, hard: true }); for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y) && !out.F.img.a(x, y)) out.F.img.px(x, y, m.get(x, y)); }
  return out;
}

// ---------------------------------------------------------------- what it throws
export function props(atlas) {
  // the letter flung at him: a burning rune with its ink trailing after it (flying right)
  const RN = [`
    .......ss....
    ......sSSs...
    ..q..rsSssr..
    qp.pqrsSSSSs.
    ..pqprsSssr..
    ......sSSs...
    .......ss....`, `
    ......s......
    ....rsSs.s...
    .q.pqrsSSs...
    p.qpqrsSSSSs.
    .p..qrsSSs...
    ....rsSs.s...
    ......s......`, `
    ........s....
    .....s.sSs...
    q.p.qrsSSsr..
    .pqpqrsSSSSs.
    q.p.qrsSSsr..
    .....s.sSs...
    ........s....`];
  RN.forEach((g, i) => { const m = new Img(17, 11); m.blit(grid(rows(g), P), 2, 2); m.outline(INK); atlas.add('shot' + i, m, { ox: 10, oy: 5 }); });
  // what it asks, on a leaf of the book, in the face the game's prose is set in
  { const lines = ['Hush.', 'Be still.'], W = 52, H = 29, m = new Img(W + 4, H + 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!((x === 0 || x === W - 1) && hash(y, 3) < 0.45) && !(y === H - 1 && hash(x >> 1, 8) < 0.5)) m.px(x + 2, y + 2, LEAF[y < 1 ? 5 : x > W - 4 || y > H - 4 ? 3 : 4]);
    lines.forEach((t, i) => { const b = raster(t, 'read'), x0 = 2 + ((W - b[0].length) >> 1); b.forEach((r, y) => r.forEach((on, x) => { if (on) m.px(x0 + x, 6 + i * 12 + y, i ? NIB[2] : HIDE[2]); })); }); m.outline(INK); atlas.add('hush', m, { ox: (W + 4) >> 1, oy: H + 3 }); }
  TORN.forEach((g, i) => { const m = new Img(11, 8); m.blit(g, 2, 2); m.outline(INK); atlas.add('leaf' + i, m, { ox: 5, oy: 4 }); });
}
