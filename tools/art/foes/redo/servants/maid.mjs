// The Chambermaid (the Household), remade from scratch. An old woman who has swept this house since before it was dead,
// and is not kind: bent at the shoulders, a hooked nose and a set jaw, a black eye under the frill of her cap, an iron-grey
// bun behind it. A Delft-blue gown with full sleeves rolled above bare, reddened forearms, a pale band round its hem,
// wooden clogs under it; a white starched apron, its bow at her back. The birch besom, as long as she is, lies over
// her near shoulder; a staved pail of scalding water hangs from the far hand. She faces right, soles on y = 0. Her skirt
// drags after her, the pail and the birch twigs lag, and the apron's strings are run through each clip (hang() in _body.mjs).
import { clip, joint, sculpt, angOf, ikp, add, dir, mix, grid, Img, R, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';
import { T, walkFeet, neckOf, hang, sheet, surface, swept, swivel } from './_body.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV, PHOBOS: PH, ARMS } = PAL;
const BLUE = [...D.bookB, G.steel[5]], LINEN = D.porcelain, SKIN = D.skinR, IRONGREY = PH.ash, STRAW = D.hemp, WOOD = ENV.wood, IRON = ENV.iron, CLOG = ARMS.horn, WATER = G.linen, HOSE = LINEN;
const down = (Rp, n = 1) => Rp.map((_, i) => Rp[Math.max(0, i - n)]);
const BLUE_F = down(BLUE), SKIN_F = down(SKIN), CLOG_F = down(CLOG);
const TL = 17;

// ---------------------------------------------------------------- her head, by hand, at each tilt it is seen at
const HP = { k: SKIN[0], S: SKIN[5], s: SKIN[4], d: SKIN[3], D: SKIN[2], e: SKIN[1], H: IRONGREY[5], h: IRONGREY[4], g: IRONGREY[3], u: IRONGREY[2], W: LINEN[5], w: LINEN[4], v: LINEN[3], V: LINEN[2], B: BLUE[3], b: BLUE[2], i: LINEN[5], E: INK, M: PAL.FOES_BEASTS.pink[3] };
const face = (rows, piv, tilt) => ({ g: grid(rows, HP), piv, tilt });
const HEADS = {
  // level: a black eye on whatever has walked over her floor; the jaw working; the lid down; and the brow come down over it.
  // Under the hook of her nose there is a whole row of lit skin, and the mouth is a short dull red, never dark: dark, it is a moustache
  calm: face(`
....wWWWWw.....
...WWWWWWWWw...
..vWWWWWWWWWw..
..bbbBBBBBBBb..
.VvwWvwWvwWvw..
gHhhuvhsSSSS...
HHHhuhdsuuuS...
hHhguhdDiESs...
ghggu.ddsddSSS.
.gu...DddssSSSS
......DddsSsSSS
......dDddssSs.
.......DdsMMMS.
.......DDdssSs.
........kDdsss.`, [7, 13], 0),
  mutter: face(`
....wWWWWw.....
...WWWWWWWWw...
..vWWWWWWWWWw..
..bbbBBBBBBBb..
.VvwWvwWvwWvw..
gHhhuvhsSSSS...
HHHhuhdsuuuS...
hHhguhdDiESs...
ghggu.ddsddSSS.
.gu...DddssSSSS
......DddsSsSSS
......dDddssSs.
.......DdsMeMS.
.......DDdMMSs.
........kDdsss.`, [7, 13], 0),
  shut: face(`
....wWWWWw.....
...WWWWWWWWw...
..vWWWWWWWWWw..
..bbbBBBBBBBb..
.VvwWvwWvwWvw..
gHhhuvhsSSSS...
HHHhuhdssSSs...
hHhguhdDDDDs...
ghggu.ddsddSSS.
.gu...DddssSSSS
......DddsSsSSS
......dDddssSs.
.......DdsMMMS.
.......DDdssSs.
........kDdsss.`, [7, 13], 0),
  hard: face(`
....wWWWWw.....
...WWWWWWWWw...
..vWWWWWWWWWw..
..bbbBBBBBBBb..
.VvwWvwWvwWvw..
gHhhuvhsSSuu...
HHHhuhduuuuD...
hHhguhdDiEDs...
ghggu.ddsddSSS.
.gu...DddssSSSS
......DddsSsSSS
......dDddssSs.
.......DdsMMMS.
.......DDdssSs.
........kDdsss.`, [7, 13], 0),
  // thrown back, screeching
  cry: face(`
.....WWWw........
...WWWWWWw.......
..WWWWWWWBb......
.wWWWWWBBBww.....
wWWWBBBwWvSS.....
vbbbwwvsSSSSS....
VvwWvhsuuSSSs....
.vhhuhddDDdSSSS..
HHHhuhddssSSSSSS.
HHHgu.ddDssdd.S..
hhhg..udDMe......
.ggu...dDDeMSS...
........dDDMMSs..
.........dDddSs..
...........DDd...`, [9, 13], 20),
  // pitched forward over her work
  down: face(`
.....WWWw.....
...vWWWWWWw...
...vWWWWWWWWw.
..vbbbBWWWWWw.
.HHvwWvBBBBWw.
hHHhhuvwWvwBb.
hHhguhhsSvwWw.
ggggudsuuuSw..
.ggu.ddDiESs..
.....DddsdSSSs
.....DdsdSSSSS
.....DddsssSSS
.....DdddssSs.
......DdsMMS..
......DDdssSs.
.......kDdsss.`, [5, 13], -20),
  // bowed right down: the cap first
  bow: face(`
...VvWWWw.....
..HHVvwWWWw...
.hHHHwbbWWWw..
.hHHhhWBBWWWw.
.ggghuvwBBWWW.
..gguhhhWBBWWw
.....hdsSvBWWw
....ddDuSSwWBw
...dDdDEiSSwb.
..dDdssdSSS...
..DdssSSSs....
.DddsSSSS.....
.DdMsSSs......
.DdMMSS.......
.ddssSS.......
..sSs.........`, [1, 11], -48),
  // on her face on the floor
  floor: face(`
......ghHh.....
.....ghHHHV....
.....gghHhvbv..
......gghhwbWW.
.......uuvWbWWW
.......hhhvBWWW
...dDdddhwBWWWW
.DDDdddDssWBWWW
kDdddssDuSvBWWW
DdMsssdDuSwBWWw
dsMsSSdSSSWBWWw
.sMSsSSssSwbww.
.sSSSSSs.......
....SS.........`, [2, 7], -90),
};
// going down, the eye shut
const lidded = (h) => { const g = Img.from(h.g); for (let i = 0; i < g.d.length; i++) if (g.d[i] === HP.E) for (const n of [i, i - 1, i + 1]) if (n === i || g.d[n] === HP.i) g.d[n] = SKIN[1]; return { ...h, g }; };
HEADS.downs = lidded(HEADS.down); HEADS.bows = lidded(HEADS.bow);

// ---------------------------------------------------------------- the besom and the pail, each in a frame of its own
const BL = 59;   // the besom from its butt to the tips of the twigs
// J: at her fist, along the haft toward the twigs; gs: how far up from the butt she holds it; bend: how the twigs drag
function besom(L, J, gs, bend = 0) {
  const o = -gs, bx = (s) => bend * Math.pow(Math.max(0, (s - 38) / 20), 2);
  ribbon(L, [J.at(o, 0), J.at(o + 20, 0.4), J.at(o + 41, 0)], [2.6, 2.8, 2.4], band(WOOD, 4, { hi: 0.3, lo: 0.3 }));
  for (const s of [9, 23, 34]) { const q = J.at(o + s, 0.4).map(R); if (L.a(q[0], q[1])) L.px(q[0], q[1], WOOD[2]); }
  // the twigs: a dozen, bound tight and splayed, each its own length
  const wid = (s) => 2.6 + Math.pow((s - 38) / 17, 0.8) * 5.4, edge = [38, 42, 46, 50, 53.4]; L.poly(J.pts([...edge.map((s) => [o + s, -wid(s) + bx(s)]), ...edge.slice().reverse().map((s) => [o + s, wid(s) + bx(s)])]), STRAW[2]);
  const N = 11; for (let pass = 0; pass < 2; pass++) for (let i = 0; i < N; i++) {
    if ((i & 1) !== pass) continue; const t = (i / (N - 1)) * 2 - 1, e = 55.4 + hash(i, 3, 7) * 4.6 - Math.abs(t) * 2.4, c = STRAW[pass ? (t < -0.2 ? 5 : t < 0.5 ? 4 : 3) : t < 0 ? 3 : 2]; let q0 = null;
    for (let s = 38; s <= e; s += 1.5) { const q = J.at(o + s, t * wid(s) + bx(s)).map(R); if (q0) { L.line(q0[0], q0[1], q[0], q[1], c); if (s > 54) L.line(q0[0] + 1, q0[1], q[0] + 1, q[1], c); } q0 = q; }
  }
  for (const [s0, i] of [[38, 4], [39.4, 2], [41, 4], [42.4, 2]]) { const w = 2.4 + (s0 - 38) * 0.36, a = J.at(o + s0, -w).map(R), b = J.at(o + s0, w).map(R); L.line(a[0], a[1], b[0], b[1], BLUE[i]); }   // bound with blue cord
}
const wisp = (L, q, k, h = 7) => { let x = R(q[0]), y = R(q[1]); for (let i = 0; i < h; i += 2) { const dx = ((k + (i >> 1)) & 1) * 2 - 1; L.rect(x, y - i - 1, 1, 2, i < h - 3 ? WATER[4] : WATER[3]); x += dx; } };
function pail(L, J, k, full, steam) {
  for (const t of [-4, 4]) { const a = J.at(0, 0).map(R), b = J.at(4, t).map(R); L.line(a[0], a[1], b[0], b[1], IRON[4]); }
  const m = sculpt(L, J.pts([[3.6, -5], [3.6, 5], [12.6, 4], [12.6, -4]]), WOOD, { bevel: 1.6, base: 0.66, contrast: 0.6 });
  for (const t of [-2.4, 0.2, 2.6]) { const a = J.at(4, t).map(R), b = J.at(12, t * 0.84).map(R); if (m.a(a[0], a[1])) L.line(a[0], a[1], b[0], b[1], WOOD[2]); }
  for (const s of [5.8, 10.6]) { const a = J.at(s, -5).map(R), b = J.at(s, 5).map(R); L.line(a[0], a[1], b[0], b[1], IRON[3]); const c = J.at(s, -1).map(R); if (m.a(c[0], c[1])) L.rect(c[0], c[1], 2, 1, IRON[5]); }
  if (full) { const a = J.at(3.6, -4).map(R), b = J.at(3.6, 4).map(R); L.line(a[0], a[1], b[0], b[1], WATER[4]); }
  for (let i = 0; i < steam; i++) wisp(L, add(J.at(2, -3 + i * 3), [0, -1 - ((k + i) % 3)]), k + i, 6 + ((k + i * 2) % 3) * 2);
}

// ---------------------------------------------------------------- her limbs
const fist = (Rp) => (L, J, how) => {   // a big reddened hand: the back of it lit, four knuckles, the thumb
  if (how === 'none') return;
  if (how === 'open') { L.poly(J.pts([[-1.6, -2], [1.8, -2.4], [2.2, 2], [-1.6, 2]]), Rp[4]); for (const [t, e] of [[-1.8, 4], [-0.6, 5], [0.6, 5], [1.8, 4]]) { const a = J.at(1.4, t).map(R), b = J.at(e, t).map(R); L.line(a[0], a[1], b[0], b[1], Rp[t < 0 ? 5 : t < 1 ? 3 : 4]); } return; }
  sculpt(L, J.pts([[-1.8, -2.2], [1.6, -2.6], [3, -1.2], [3, 1.6], [1.6, 2.8], [-1.8, 2.2]]), Rp, { bevel: 1.2, base: 0.78, contrast: 0.5 });
  for (const t of [-1.6, 0, 1.6]) { const a = J.at(2.2, t).map(R), b = J.at(0.8, t).map(R); L.px(a[0], a[1], Rp[5]); L.px(b[0], b[1], Rp[2]); }
};
// ... and shut round the haft (J: the besom's own frame): four fingers over it, the light on their knuckles
function gripOn(L, J, Rp) {
  L.poly(J.pts([[-3, -2.4], [3, -2.4], [3.4, 1.4], [2.6, 2.8], [-2.6, 2.8], [-3.4, 1.4]]), Rp[4]);
  for (const s of [-1.6, 0.2, 2]) { const a = J.at(s, -0.6).map(R), b = J.at(s, 2.4).map(R); L.line(a[0], a[1], b[0], b[1], Rp[3]); } for (const s of [-2.4, -0.8, 1, 2.6]) { const a = J.at(s, -2).map(R); L.px(a[0], a[1], Rp[5]); }
}
function arm(st, L, S, Tg, far, bend, how) {
  const { P } = st, el = ikp(S, Tg, 9.4, 9.6, bend).mid, Dr = far ? BLUE_F : BLUE, Sk = far ? SKIN_F : SKIN, a = angOf(P(S), P(el)), JS = joint(P(S), a, 5);
  sculpt(L, JS.pts([[-3.4, -2.6], [-3.8, 1.4], [-1, 4], [3.6, 4.6], [7.4, 3.6], [8.8, 2.4], [8.8, -2.4], [7.4, -3.8], [3, -4.8], [-1, -4.4]]), Dr, { bevel: 2.4, base: 0.6, contrast: 0.7 });   // the sleeve, full, gathered at the elbow
  for (const [t0, t1] of [[-1.6, -1], [1.4, 1]]) { const p0 = JS.at(3.4, t0).map(R), p1 = JS.at(8, t1).map(R); L.line(p0[0], p0[1], p1[0], p1[1], Dr[2]); }
  st.limb(L, mix(el, Tg, 0.1), Tg, 2.4, 1.8, Sk, { belly: 0.2, at: 0.3, bevel: 1.4, base: 0.7, contrast: 0.6 });
  { const J = joint(P(el), a, 5); L.poly(J.pts([[-2, -3], [0.6, -3], [0.6, 3], [-2, 3]]), (x, y) => LINEN[J.st(x, y)[0] > -0.6 ? (far ? 2 : 3) : far ? 3 : 5]); }   // the roll of it, white
  const J = joint(P(Tg), angOf(P(el), P(Tg)), 5); fist(Sk)(L, J, how); return J;
}
const clog = (L, q, far, turn = 0) => {   // a wooden clog, its toe turned up
  const V = swivel(q, turn), Rp = far ? CLOG_F : CLOG, m = sculpt(L, [V(-3.4, -0.4), V(1, -1), V(4, 0.4), V(6.6, -0.4), V(7.2, 1), V(5.6, 4), V(1.2, 4), V(0.6, 3), V(-1, 3), V(-1.2, 4), V(-3.4, 4)], Rp, { bevel: 1.4, base: 0.62, contrast: 0.7 }); const g = V(3, 1.4).map(R); if (m.a(g[0], g[1])) L.rect(g[0], g[1], 2, 1, Rp[4]);
};
function shank(st, L, h, fx, up, far, turn) {   // what shows of a leg when she steps out of her skirts: a striped stocking and the clog
  const { P } = st, A = [fx, -4 - up], Kn = ikp(h, A, 13.4, 13.4, -1).mid; st.limb(L, h, Kn, 3.8, 3.2, far ? BLUE_F : BLUE, { bevel: 1.8, base: 0.4 });
  const Rp = far ? down(HOSE) : HOSE; st.limb(L, Kn, add(A, [0, -1]), 2.7, 1.9, Rp, { belly: 0.36, bevel: 1.6, base: 0.7, contrast: 0.6, fn: (x, y, v) => v }); const a = P(Kn), b = P(A); for (let t = 0.24; t < 0.95; t += 0.2) { const c = mix(a, b, t).map(R); for (let x = -3; x <= 3; x++) if (L.a(c[0] + x, c[1])) L.px(c[0] + x, c[1], BLUE[far ? 2 : 3]); }
  clog(L, P(A), far, turn); return Kn;
}

// ---------------------------------------------------------------- the gown
// the skirt: a bell of cloth from her waist to its hem in three broad folds; what she steps out with lifts the front of it,
// and the hem comes after her (p.drag, worked out for the whole clip). The apron is worn over the front of it
const kneeX = (p) => Math.max(ikp(add(p.hip, [0, 0.6]), [p.feet[0], -4 - p.feet[1]], 13.4, 13.4, -1).mid[0], ikp(add(p.hip, [1, 0.6]), [p.feet[2], -4 - p.feet[3]], 13.4, 13.4, -1).mid[0]);
function hemOf(p) {
  if (p.hem) return p.hem; const mid = p.hip[0] * 0.6 + (p.feet[0] + p.feet[2]) * 0.2, sp = p.sp, dr = p.drag || 0, y = p.hemY ?? -5, lift = Math.max(0, p.feet[0] - mid - 9);
  return [[mid - sp - 2.6 - dr, y + 0.6], [mid + sp - 0.6 - dr * 0.7 + lift * 0.4, y - lift * 0.42]];
}
function gown(L, c) {
  const { p, wT, P } = c, wb = wT(1.4, -4.6), wf = wT(0.6, 5), [hb, hf] = hemOf(p), dr = p.drag || 0, bulge = p.hem ? p.bulge ?? 2 : 0.6;
  const row = (v, e) => [add(mix(wb, hb, v), [-bulge * e, -e * (p.hem ? p.bulge ?? 0 : 0) * 0.6]), add(mix(wf, hf, v), [e * 1.4 + (p.hem ? 0 : Math.max(0, kneeX(p) + 2 - mix(wf, hf, v)[0]) * e * 0.7), 0])];
  const secs = [[wb, wf], row(0.26, 0.8), row(0.5, 1), row(0.75, 0.5), [hb, hf]], at = surface(secs.map(([b, f], k) => [0, 0.25, 0.5, 0.75, 1].map((u) => add(mix(b, f, u), [0, p.hem ? 0 : [0, 0.3, 0.6, 1, 1.4][k] * 4 * u * (1 - u)]))));
  const fold = (u, v) => Math.cos((u * 2.7 + 0.12 + v * 0.16 + dr * 0.02) * Math.PI * 2);
  sheet(L, (u, v) => P(at(u, v)), (u, v) => {
    const deep = 0.25 + v * 0.95, f = fold(u, v) * deep + (0.5 - Math.abs(u - 0.4)) * 0.9 - 0.12;
    if (v > 0.915) return v > 0.965 ? BLUE[f > -0.1 ? 3 : 2] : f > -0.35 ? BLUE[5] : BLUE[4];              // the pale band round its hem
    const a0 = 0.5 + 0.03 * Math.cos(v * 5), a1 = 0.95 - v * 0.02, end = 0.8 + 0.018 * Math.sin(u * 60);   // the apron over the front of it
    if (u > a0 && u < a1 && v < end) {
      if (v > end - 0.045) return LINEN[3]; if (u < a0 + 0.035) return LINEN[3]; const g = Math.cos((u * 4.1 + v * 0.3 + 0.3 + dr * 0.02) * Math.PI * 2) * (0.3 + v);
      return LINEN[g < -0.62 ? 3 : g < -0.2 || u > 0.9 ? 4 : 5];
    }
    if (u > a0 - 0.045 && u < a0 && v < end + 0.02) return BLUE[1];                                        // the shadow it throws
    return BLUE[f > 0.62 ? 4 : f > -0.12 ? 3 : f > -0.62 ? 2 : 1];
  }, { nu: 80, nv: 130 });
}
function bodice(L, JT, c) {
  const m = sculpt(L, JT.pts([[-0.6, -4.4], [5, -4.4], [10, -5.4], [14, -5.6], [17, -4], [18.4, -0.4], [17.4, 3.4], [12, 5.6], [6, 5.4], [-0.6, 5]]), BLUE, { bevel: 2.6, base: 0.6, contrast: 0.66 });
  L.poly(JT.pts([[-1, 0.4], [5, 0.8], [12.6, 1.6], [13, 5.8], [6, 5.8], [-1, 5.4]]), (x, y) => { if (!m.a(x, y)) return 0; const [s, t] = JT.st(x, y); return LINEN[t < 1.6 ? 3 : s > 11.4 ? 4 : t > 4.4 ? 4 : 5]; });   // the bib
  for (let t = -4.6; t <= 5.2; t += 0.5) { const q = JT.at(1.4, t).map(R); if (m.a(q[0], q[1])) { L.px(q[0], q[1], t < 0.4 ? LINEN[4] : LINEN[3]); } }   // its waistband, right round her
  { const a = JT.at(12.6, 2).map(R), b = JT.at(17, -2).map(R); L.line(a[0], a[1], b[0], b[1], LINEN[4]); }   // the strap of it over her shoulder
  const w = sculpt(L, JT.pts([[18.6, -3.4], [18.8, 3], [16.4, 5.2], [13.4, 4.8], [15, 1.6], [16.4, -3.2]]), LINEN, { bevel: 1.4, base: 0.8, contrast: 0.5 }); { const a = JT.at(17.6, 1).map(R), b = JT.at(14.6, 4).map(R); if (w.a(b[0], b[1])) L.line(a[0], a[1], b[0], b[1], LINEN[3]); }   // a kerchief crossed at her throat
}
// the apron's bow at her back: two loops, two short soft strings
const bowTops = (p) => { const { at } = neckOf(p, TL); return [at(1.8, -5.2), at(1.2, -5)]; };
function bow(L, c) {
  const q = c.P(c.wT(1.6, -5)).map(R); c.p.strN.forEach((t, i) => { let a = null; t.forEach((s, k) => { const b = c.P([s[0] - k * (0.7 + i * 0.5), s[1]]).map(R); if (a) { L.line(a[0], a[1], b[0], b[1], LINEN[i ? 3 : 4]); L.line(a[0] + 1, a[1], b[0] + 1, b[1], LINEN[i ? 3 : k > 2 ? 4 : 5]); } a = b; }); });
  for (const [x, y, w, i] of [[-5, -3, 2, 5], [-6, -2, 4, 5], [-5, -1, 4, 4], [-4, 1, 3, 4], [-5, 2, 3, 3], [-1, -1, 2, 3]]) L.rect(q[0] + x, q[1] + y, w, 1, LINEN[i]); L.px(q[0] - 3, q[1] - 2, LINEN[2]); L.rect(q[0] - 1, q[1], 2, 1, LINEN[2]);
}

// ---------------------------------------------------------------- how she stands and works
const base = () => ({ hip: [-2, -30], lean: 15, near: [4, 7], ax: 222, gs: 13, bend: 0, far: [12, 16], pa: 0, steam: 2, full: 1, sp: 10, drag: 0, feet: [4, 0, -4, 0], hd: 'calm', nod: [0, 0], turn: -0.6, bendN: 1, bendF: 1 });
const STRIDE = 8 / 3, BACK = 3;   // a third of a px a tick on, over keys of 8; half a px back, over keys of 6 (src/foes/redo/maid.js)
const D_ = { sweep: [3, 4, 6, 6, 6, 3, 4, 5, 3, 3, 3], toss: [3, 4, 7, 7, 7, 3, 3, 5, 5, 4], curtsy: [3, 6, 7, 7, 6, 3, 3, 4, 5, 4], hurt: [4, 4, 4, 4, 4], death: [4, 5, 5, 5, 5, 5, 5, 6, 7, 17] };
function poseOf(name, j) {
  const p = base(), k = (v) => T(v, j);
  if (name === 'idle') {   // she mutters: the jaw works, the shoulders come up on each breath, the besom shifts on her shoulder, the pail swings a little after
    const b = k([0, 0.5, 1, 1.4, 1.2, 0.7, 0.2, 0]); p.hip = [-2 + k([0, 0, 0, 0, 1, 1, 1, 0]), -30 + k([0, 0, 0, -1, -1, 0, 0, 0])]; p.lean = 16 - b * 2.4; p.near = [4, 7 - b]; p.ax = 222 - b * 1.6; p.far = [12 - b * 0.4, 16 - b]; p.pa = k([0, 2, 4, 5, 2, -3, -5, -3]); p.drag = k([0, 0, 0.4, 0.8, 0.4, -0.4, -0.8, -0.4]);
    p.hd = k(['calm', 'calm', 'mutter', 'calm', 'mutter', 'calm', 'shut', 'calm']); p.nod = [0, k([0, 0, 0, 0, 0, 1, 1, 0])]; p.bend = k([0, 0, 0, -1, -1, 1, 1, 0]);
  } else if (name === 'walk') {   // a quick bad-tempered shuffle: down on every step, a clog out from under the hem, everything she carries a beat behind
    const d = k([2, 2, 1, 0, 2, 2, 1, 0]), tw = k([-1.6, -1.2, 0, 1.2, 1.6, 1.2, 0, -1.2]); p.hip = [-1 + k([0, 0, 1, 1, 0, 0, 1, 1]), -31 + d]; p.lean = 19 + k([1, 2, 0, -1, 1, 2, 0, -1]); p.feet = walkFeet(j, STRIDE, 3, -2, 1.3); p.turnN = k([12, 0, 0, 0, -14, -30, -8, 16]); p.turnF = k([-14, -30, -8, 16, 12, 0, 0, 0]);
    p.turn = -0.6 + tw; p.near = [4 + tw * 0.8, 7 + k([1, 0, 0, 0, 1, 0, 0, 0])]; p.ax = 222 + k([-2, 2, 4, 1, -2, 2, 4, 1]); p.bend = k([2, 1, -1, -1, 2, 1, -1, -1]); p.far = [12 - tw * 1.2, 15]; p.pa = k([-10, -4, 6, 12, 10, 2, -6, -12]); p.drag = 1.6 + k([1.6, 0.8, -0.6, 0, 1.6, 0.8, -0.6, 0]); p.nod = [0, k([0, 1, 0, 0, 0, 1, 0, 0])]; p.sp = 10.4; p.steam = 1;
  } else if (name === 'back') { const q = 7 - j, tw = k([1.2, 1.6, 1.2, 0, -1.2, -1.6, -1.2, 0]); p.hip = [-3, -30 + k([0, 1, 1, 0, 0, 1, 1, 0])]; p.lean = 9; p.feet = walkFeet(q, BACK, 2, -2, 1.1); p.turnN = T([8, 0, 0, 0, -10, -20, -6, 10], q); p.turnF = T([-10, -20, -6, 10, 8, 0, 0, 0], q); p.turn = tw - 0.6; p.ax = 220 + k([0, 2, 3, 2, 0, 2, 3, 2]); p.pa = k([8, 12, 8, 4, 8, 12, 8, 4]); p.drag = -2 + k([0, -0.6, -0.8, 0, 0, -0.6, -0.8, 0]); p.steam = 1; }
  else if (name === 'sweep') {   // the besom hauled right back, low, behind her, her body wound after it and her weight on the back foot (held); round along the floor with all of her behind it, her fist run up the haft; and up past upright to her shoulder again
    p.near = k([[0, 11], [-6, 14], [-8, 13], [-9, 12.6], [-10, 12], [8, 14], [10, 14], [10, 14], [9, 8], [12, 4], [4, 7]]); p.ax = k([246, 274, 286, 288, 290, 412, 418, 412, 0, 0, 0]); if (j >= 8) p.ax = [122, 166, 214][j - 8]; p.gs = k([15, 20, 22, 22, 22, 26, 29, 28, 20, 16, 13]); p.bend = k([0, 2, 0, -1, 0, -4, -3, 2, 0, 0, 0]);
    p.lean = k([8, 2, -4, -6, -8, 26, 31, 28, 18, 12, 15]); p.hip = k([[-3, -30], [-4, -29], [-6, -27], [-6, -27], [-7, -27], [2, -26], [4, -25], [3, -25], [1, -28], [-1, -30], [-2, -30]]); p.turn = k([-1.6, -2.6, -3.4, -3.6, -3.8, 2, 2.6, 2.4, 0.6, 0, -0.6]);
    p.far = k([[12, 14], [14, 9], [16, 5], [16.4, 4], [16.4, 4.6], [-12, 13], [-17, 7], [-15, 10], [2, 18], [9, 17], [12, 16]]); p.pa = k([4, 14, 22, 12, 16, -30, -46, -14, 16, 14, 5]); p.drag = k([-1, -2, -1.6, -0.6, -1, 7, 6, 2, -1, -0.8, 0]); p.sp = k([10, 10, 11, 11, 11, 11, 11, 11, 10, 10, 10]);
    p.feet = k([[4, 0, -4, 0], [6, 0, -7, 0], [7, 1, -9, 0], [7, 2, -9, 0], [7, 2, -9, 0], [15, 0, -8, 0], [17, 0, -9, 0], [16, 0, -9, 0], [10, 0, -6, 0], [6, 0, -4, 0], [4, 0, -4, 0]]); p.turnN = k([0, 0, 16, 20, 20, 0, 0, 0, 0, 0, 0]); p.turnF = k([0, 0, 0, 0, 0, -30, -36, -34, 0, 0, 0]); p.hd = k(['calm', 'hard', 'hard', 'hard', 'hard', 'down', 'down', 'down', 'down', 'hard', 'mutter']); p.steam = 1;
  } else if (name === 'swat') {   // up on her toes with it right over her head (held); down flat, her fist run up the haft; and back by way of upright
    p.near = k([[3, 2], [-2, -9], [-4, -15], [-5, -16], [-5, -16], [11, -15.4], [9, 6], [9, 9], [9, 6], [12, 3], [4, 7]]); p.ax = k([214, 200, 194, 192, 196, 142, 84, 70, 124, 166, 214]); p.gs = k([14, 15, 16, 16, 16, 16, 27, 26, 20, 16, 13]); if (j === 5) p.nod = [4, 3]; p.bend = k([0, 2, 0, -1, 0, 5, 4, -2, 0, 0, 0]);
    p.lean = k([10, 0, -7, -9, -11, 14, 28, 30, 18, 12, 15]); p.hip = k([[-2, -30], [-3, -31], [-3, -33], [-3, -33], [-4, -33], [2, -29], [3, -26], [3, -25], [1, -28], [-1, -30], [-2, -30]]); p.turn = k([-0.6, -2, -3, -3, -3, 1.4, 2.4, 2.4, 0.6, 0, -0.6]);
    p.far = k([[12, 14], [13, 9], [14, 6], [14, 5], [14, 6], [-12, 13], [-17, 7], [-15, 10], [2, 18], [9, 17], [12, 16]]); p.pa = k([2, 10, 16, 6, 12, -30, -46, -14, 16, 14, 5]); p.drag = k([0, -1, -1.4, -0.4, -1, 5, 6, 2, -1, -0.8, 0]);
    p.feet = k([[4, 0, -4, 0], [5, 0, -4, 0], [6, 1, -3, 2], [6, 1, -3, 2], [6, 1, -3, 2], [12, 0, -7, 0], [15, 0, -8, 0], [15, 0, -8, 0], [9, 0, -6, 0], [6, 0, -4, 0], [4, 0, -4, 0]]); p.turnN = k([0, 0, -18, -20, -22, 0, 0, 0, 0, 0, 0]); p.turnF = k([0, 0, -26, -28, -30, -30, -36, -36, 0, 0, 0]); p.hd = k(['calm', 'cry', 'cry', 'cry', 'cry', 'down', 'down', 'down', 'down', 'hard', 'mutter']); p.steam = 1;
  } else if (name === 'toss') {   // propped on the besom, she turns away from him and swings the pail back to her shoulder, the back knee giving under it (held); and lets him have it
    p.near = k([[5, 8], [15, 7], [17, 6], [17.4, 5.4], [17.6, 5], [9, 10], [2, 12], [2, 12], [4, 9], [4, 7]]); p.ax = k([206, 172, 166, 165, 164, 192, 206, 210, 212, 218]); p.gs = k([17, 32, 33, 32.4, 32, 30, 26, 24, 18, 13]); p.headOver = j === 0 || (j > 4 && j < 9); p.bend = k([0, 0, 0, 0, 0, 1, 2, 0, 0, 0]);
    p.far = k([[8, 17], [-6, 17], [-17, 5], [-18, 1], [-18, -1], [6, 18], [17, -5], [17, -2], [15, 12], [12, 16]]); p.pa = k([0, -26, -62, -72, -76, 30, 106, 84, 26, 4]); p.steam = k([2, 3, 4, 4, 4, 2, 0, 0, 0, 1]); p.full = j < 6 ? 1 : 0; p.bendF = j >= 1 && j <= 4 ? 1 : 1;
    p.lean = k([12, 2, -9, -12, -14, 14, 24, 20, 17, 15]); p.hip = k([[-2, -30], [-3, -29], [-5, -26], [-5, -25], [-6, -25], [2, -28], [5, -28], [4, -28], [0, -29], [-2, -30]]); p.turn = k([0, 1.6, 2.8, 3, 3, -1, -2.4, -2, -1, -0.6]); p.feet = k([[4, 0, -4, 0], [6, 0, -7, 0], [8, 2, -9, 0], [9, 3, -9, 0], [9, 4, -9, 0], [13, 0, -7, 0], [16, 0, -8, 0], [15, 0, -8, 0], [8, 0, -5, 0], [4, 0, -4, 0]]);
    p.turnN = k([0, 0, 18, 22, 24, 0, 0, 0, 0, 0]); p.turnF = k([0, 0, 0, 0, 0, -20, -34, -32, 0, 0]); p.drag = k([0, -1.4, -2.4, -1, -0.6, 4, 5, 2, -1, 0]); p.hd = k(['calm', 'hard', 'hard', 'hard', 'hard', 'down', 'cry', 'cry', 'mutter', 'calm']); p.aim = [44, -56];
    if (j === 6) p.gout = [[31, -48], [37, -54], [44, -57], [53, -56]]; if (j === 7) p.gout = [[37, -47], [41, -50], [45, -50]];
  } else if (name === 'curtsy') {   // down under it: the skirts spread, the capped head bowed (held); and up, the besom first
    p.hip = k([[-2, -25], [-2, -19], [-2, -17], [-2, -17], [-2, -18], [1, -22], [4, -26], [3, -29], [0, -30], [-2, -30]]); p.sp = k([12, 15.5, 17, 17, 16.4, 13, 11, 10, 10, 10]); p.lean = k([20, 30, 34, 35, 33, 26, 14, 2, 8, 15]); p.hd = k(['down', 'bow', 'bow', 'bow', 'bow', 'down', 'hard', 'hard', 'calm', 'mutter']); p.nod = [0, k([0, 0, 1, 1, 0, 0, 0, 0, 0, 0])];
    p.near = k([[0, 10], [-8, 10], [-10, 9], [-10, 9], [-10, 8], [8, 13], [15, 8], [14, -4], [11, 1], [4, 7]]); p.ax = k([240, 258, 264, 265, 266, 416, 436, 488, 518, 572]); p.gs = k([15, 18, 19, 19, 19, 24, 20, 19, 16, 13]); p.headOver = j === 9; p.bend = k([0, 2, 1, 0, 0, -4, -5, -4, 1, 0]); p.squat = k([0.5, 1, 1, 1, 1, 0.6, 0, 0, 0, 0]);
    p.far = k([[14, 11], [16, 6], [16, 4], [16, 4], [16, 5], [2, 16], [-15, 10], [-14, 12], [4, 18], [12, 16]]); p.pa = k([4, 10, 4, 0, 4, -10, -36, -20, 14, 6]); p.feet = k([[5, 0, -5, 0], [6, 0, -8, 0], [7, 0, -9, 0], [7, 0, -9, 0], [7, 0, -9, 0], [12, 0, -8, 0], [15, 0, -8, 0], [14, 0, -7, 0], [8, 0, -5, 0], [4, 0, -4, 0]]); p.turnF = k([0, 0, 0, 0, 0, -20, -34, -24, 0, 0]); p.drag = k([0, 0, 0, 0, 0, 2, 5, 3, -1, 0]); p.turn = k([-1, -1.6, -2, -2, -2, 1, 2.4, 2, 0, -0.6]); p.steam = 1;
  } else if (name === 'hurt') {   // knocked upright and back off one foot, the pail slopping, the besom jolted off her shoulder
    p.hip = k([[-4, -31], [-7, -30], [-7, -29], [-5, -30], [-3, -30]]); p.lean = k([-4, -16, -14, -2, 10]); p.near = k([[3, 3], [0, 0], [0, 2], [3, 5], [4, 7]]); p.ax = k([230, 246, 244, 232, 224]); p.bend = k([-2, -3, 1, 1, 0]); p.far = k([[14, 11], [17, 5], [16, 8], [13, 13], [12, 16]]); p.pa = k([20, 40, 18, -10, -4]); p.hd = k(['cry', 'cry', 'cry', 'shut', 'hard']); p.drag = k([-3, -5, -2, 1, 0.6]);
    p.feet = k([[7, 3, -5, 0], [10, 7, -9, 0], [7, 2, -9, 0], [5, 0, -6, 0], [4, 0, -4, 0]]); p.turnN = k([18, 30, 14, 0, 0]); p.turn = -2; p.slop = k([1, 2, 0, 0, 0]);
  } else if (name === 'death') {   // the pail out of her hand and over, the besom off her shoulder; her knees go, and she comes down on her face in her own skirts
    p.hip = k([[-5, -30], [-4, -26], [-2, -18], [1, -14], [4, -11], [6, -8], [7, -7], [7, -8], [7, -7], [7, -7]]); p.lean = k([-12, 0, 12, 34, 62, 84, 93, 90, 92, 92]); p.sp = 14; p.hem = k([0, 0, [[-17, -1.6], [13, -1.6]], [[-19, -1.6], [11, -1.6]], [[-21, -2], [5, -1.4]], [[-23, -4], [-6, -1.4]], [[-24, -6], [-17, -1.4]], [[-24, -6.6], [-17, -1.4]], [[-24, -6], [-18, -1.4]], [[-24, -6], [-18, -1.4]]]); p.bulge = k([0, 0, 1, 2, 3, 3, 3, 3, 3, 3]);
    p.feet = k([[6, 2, -6, 0], [4, 0, -6, 0], [-8, 0, -12, 0], [-13, 0, -16, 0], [-17, 0, -19, 0], [-22, 0, -24, 0], [-25, 0, -26, 0], [-25, 0, -26, 0], [-25, 0, -26, 0], [-25, 0, -26, 0]]); p.turnN = k([14, 0, -40, -60, -66, -70, -72, -72, -72, -72]); p.turnF = k([0, 0, -40, -60, -66, -70, -72, -72, -72, -72]);
    p.near = k([[6, 0], [10, 4], [10, 11], [12, 12], [13, 8], [14, 5], [14, 4.6], [14, 5], [14, 4.6], [14, 4.6]]); p.far = k([[14, 8], [12, 6], [12, 10], [14, 11], [17, 7], [18, 5], [18, 4.6], [18, 5], [18, 4.6], [18, 4.6]]); p.handN = p.handF = j ? 'open' : 'fist'; p.turn = 0; p.hd = k(['cry', 'cry', 'shut', 'downs', 'bows', 'floor', 'floor', 'floor', 'floor', 'floor']); p.nod = k([[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, -1], [0, -1], [0, -2], [0, -1], [0, -1]]); p.floored = j >= 5;
    p.ax = 232; p.pa = 24; p.steam = 1; if (j) { p.noPail = 1; p.fb = k([0, [11, -22, 236], [4, -11, 250], [-3, -4, 262], [-6, -3, 270], [-7, -3, 268], [-7, -3, 270], [-7, -3, 270], [-7, -3, 270], [-7, -3, 270]]); p.lp = k([0, [20, -24, 20], [24, -13, 52], [31, -5, 90], [38, -5, 90], [43, -5, 90], [46, -5, 90], [47, -5, 90], [47, -5, 90], [47, -5, 90]]); p.spill = k([0, 0, 0.3, 0.7, 1, 1, 1, 1, 1, 1]); }
  } else if (name === 'jump') { p.hip = [-2, k([-25, -33, -31])]; p.lean = k([24, 8, 13]); p.feet = k([[6, 0, -6, 0], [4, 6, -3, 3], [8, 3, -5, 7]]); p.turnN = k([0, -24, 14]); p.turnF = k([0, -34, -20]); p.drag = k([0, 1.6, 3]); p.sp = k([12, 9, 12]); p.hemY = k([-5, -8, -10]); p.ax = k([226, 222, 214]); p.pa = k([6, -8, 14]); p.hd = k(['down', 'hard', 'calm']); p.bend = k([2, 3, -3]); }
  else if (name === 'land') { p.hip = [-1, k([-23, -27])]; p.lean = k([26, 19]); p.sp = k([14, 11.4]); p.feet = [7, 0, -7, 0]; p.hd = k(['down', 'mutter']); p.pa = k([-14, 8]); p.ax = k([230, 224]); p.bend = k([4, -2]); p.near = [4, k([9, 8])]; }
  return p;
}
const handOf = (p) => add(neckOf(p, TL).at(14, -1.4 + p.turn), p.near), headAt = (s) => (p) => joint(handOf(p), p.ax, 2).at(s - p.gs, p.bend * 0.6);
// thin streaks of straw along the way the twigs have come: [offset across the path, from, to (shares of it), colour]
function streaks(L, path, list) {
  const m = path.length - 1, at = (t) => { const i = Math.min(m - 1, Math.floor(t * m)); return mix(path[i], path[i + 1], t * m - i); };
  for (const [o, a, b, col, fat] of list) { let q0 = null; const n = 9; for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n, q = at(t), e = at(Math.min(1, t + 0.06)), g0 = at(Math.max(0, t - 0.06)), l = Math.hypot(e[0] - g0[0], e[1] - g0[1]) || 1, w = [R(q[0] - ((e[1] - g0[1]) / l) * o), R(q[1] + ((e[0] - g0[0]) / l) * o)]; if (q0) { L.line(q0[0], q0[1], w[0], w[1], col); if (fat && i > n * 0.6) L.line(q0[0], q0[1] + 1, w[0], w[1] + 1, col); } q0 = w; } }
}
const SWEPT = [[-6, 0.3, 0.92, STRAW[3]], [-2, 0.04, 1, STRAW[4], 1], [2, 0.2, 1, STRAW[5], 1], [6, 0, 0.94, STRAW[4]], [10, 0.4, 0.88, STRAW[3]]];
const DUST = [IRONGREY[3], IRONGREY[4]];
function puff(L, q, r, seed) { for (let i = 0; i < 5; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], DUST[0]); L.rect(x - (s >> 1), y - s, s, 1, DUST[1]); } }
function spill(L, P, x, k, j) {   // what was in the pail, let out along the floor and steaming
  const w = 26 * k, q = P([x, -0.6]); L.poly([[q[0] - 4, q[1]], [q[0], q[1] - 2], [q[0] + w * 0.5, q[1] - 2.6], [q[0] + w * 0.9, q[1] - 1.6], [q[0] + w, q[1]]], (X, Y) => (Y < q[1] - 1.4 ? WATER[4] : Y < q[1] - 0.6 ? WATER[3] : WATER[2])); for (let i = 0; i < 4 * k; i++) wisp(L, [q[0] + 2 + i * 6.4 + ((j + i) & 1), q[1] - 3], j + i, 6 + ((j * 2 + i) % 3) * 2);
}
function paint(st, f, p, ps) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 2), wT = (s, t) => W(JT.at(s, t)), SN = wT(14, -1.4 + p.turn), SF = wT(14.6, 2.4 - p.turn), low = ([x, y]) => [x, p.floored ? Math.min(-2.4, y) : y], TN = low(add(SN, p.near)), TF = low(add(SF, p.far)), N = add(wT(TL, 1.8), p.nod);
  const c = { st, f, p, P, wT, W, SN, SF, TN, TF, N, JB: joint(P(TN), p.ax, 2) }, held = !p.fb;
  if (f.name === 'land' && !j) st.part((L) => { puff(L, P([-16, -1]), 5, 2); puff(L, P([16, -1]), 5, 5); });
  if (f.name === 'death' && j === 5) st.part((L) => { puff(L, P([-20, -1]), 6, 2); puff(L, P([34, -1]), 5, 6); });
  if (f.name === 'sweep' && j === 6) st.part((L) => { const q = headAt(56)(p); puff(L, P([q[0] + 5, -1]), 4, j); puff(L, P([q[0] + 13, -4]), 3, j + 3); });
  if (p.spill) st.part((L) => spill(L, P, p.lp[0] + 8, p.spill, j));
  if (p.lp) st.part((L) => pail(L, joint(P([p.lp[0], p.lp[1]]), p.lp[2], 2), j, j < 2, j < 2 ? 2 : 0), { sep: WOOD[0] });
  if (!p.noPail) st.part((L) => { const JP = joint(P(TF), p.pa, 2); pail(L, JP, j, p.full, p.steam); if (p.slop) for (const [s, t] of [[-1, 5], [-3, 8], [1, 9], [-5, 5]].slice(0, p.slop * 2)) { const q = JP.at(s, t).map(R); L.rect(q[0], q[1], 2, 2, WATER[4]); } }, { sep: WOOD[0] });
  st.part((L) => arm(st, L, SF, TF, true, p.bendF, p.handF), { sep: BLUE[0] });
  st.part((L) => bow(L, c), { sep: BLUE[0] });
  if (p.hem) st.part((L) => { clog(L, P([p.feet[2], -4 - p.feet[3]]), true, p.turnF); clog(L, P([p.feet[0], -4 - p.feet[1]]), false, p.turnN); });
  else { st.part((L) => shank(st, L, add(p.hip, [1, 0.6]), p.feet[2], p.feet[3], true, p.turnF)); st.part((L) => shank(st, L, add(p.hip, [0, 0.6]), p.feet[0], p.feet[1], false, p.turnN), { sep: SKIN[0] }); }
  st.part((L) => gown(L, c), { sep: BLUE[0] });
  st.part((L) => bodice(L, JT, c), { sep: BLUE[0] });
  const head = () => st.part((L) => st.stamp(L, HEADS[p.hd].g, HEADS[p.hd].piv, N), { sep: BLUE[0] }), late = p.floored || p.headOver; if (!late) head();
  if (f.live) {   // the way the twigs have come
    if (f.name === 'sweep') st.part((L) => streaks(L, (j === 5 ? [[-38, -16], [-22, -9], [-4, -6], [14, -6], [30, -9]] : [[2, -7], [18, -6], [34, -7], [46, -10]]).map(P), [[-5, 0.24, 0.86, STRAW[3]], [-2, 0, 1, STRAW[4]], [1, 0.14, 1, STRAW[5]], [4, 0.34, 0.94, STRAW[4]]]));
    else { const path = swept(headAt(50), ps[j - 1], p, j === 5 || f.name === 'curtsy' ? 0.2 : 0.1, 14); st.under((L) => streaks(L, path.map(P), SWEPT)); }
  }
  if (held) st.part((L) => { besom(L, c.JB, p.gs, p.bend); }, { sep: STRAW[0] });
  else st.part((L) => besom(L, joint(P([p.fb[0], p.fb[1]]), p.fb[2], 2), 0, 0), { sep: STRAW[0] });
  if (p.headOver) head();
  st.part((L) => arm(st, L, SN, TN, false, p.bendN, held ? 'none' : p.handN), { sep: BLUE[0] });
  if (held) st.part((L) => gripOn(L, c.JB, SKIN));
  if (p.floored) head();
  if (p.gout) st.part((L) => { const q = p.gout.map(P); const n = q.length > 3 ? 3 : q.length; ribbon(L, q.slice(0, n), q.slice(0, n).map((_, i) => 2.4 + i * 1.6), band(WATER, 3, { hi: 0.3, lo: 0.3 })); const e = q[q.length - 1];
    if (n < q.length) for (const [dx, dy, w, h] of [[-3, -3, 5, 3], [-2, -4, 3, 1], [-4, 2, 4, 3], [2, 1, 4, 3], [4, -5, 3, 2]]) { L.rect(R(e[0] + dx), R(e[1] + dy), w, h, WATER[3]); L.rect(R(e[0] + dx), R(e[1] + dy), w - 1, 1, WATER[4]); } /* its far third is already breaking up */ for (const [dx, dy] of [[4, -3], [6, 1], [3, 4], [8, -1]]) L.rect(R(e[0] + dx), R(e[1] + dy), 2, 2, WATER[4]); wisp(L, add(q[1], [0, -3]), j, 6); }, { sep: WATER[0] });
  if (f.live) { const h = headAt(BL)(p), g0 = headAt(42)(p), r = 7, u = Math.hypot(h[0] - g0[0], h[1] - g0[1]), e = mix(g0, h, Math.max(0, (u - r) / u)); st.hit(g0, e, r); st.hit(headAt(p.gs + 12)(p), g0, 5); }
  st.aim(p.aim || headAt(BL)(p));
  return st.done({ keep: (x) => x === HP.i || x === HP.E });
}
function played(name, n, dur, loop) {
  const ps = Array.from({ length: n }, (_, j) => poseOf(name, j)), rest = poseOf('idle', 0), run = (tops, o) => hang(ps.map(tops), dur, { loop, start: loop ? undefined : tops(rest), ...o });
  const sn = run(bowTops, { n: 5, seg: 2.2, g: 0.36, drag: 0.86, gap: 2 }); ps.forEach((p, j) => { p.strN = sn[j]; });
  return ps;
}
// what she throws: a gout of scalding water in the air, a broken shape with its drops and its steam
function gout(v) {
  const L = new Img(20, 12);
  L.poly([[1, 6 + (v & 1)], [5, 4], [11, 3 + (v === 2 ? 1 : 0)], [16, 4], [18, 6], [15, 8], [9, 8 + (v & 1)], [4, 8]], (x, y) => (y < 5 ? WATER[4] : y < 7 ? WATER[3] : WATER[2]));
  for (const [x, y] of [[[0, 9], [3, 10], [18, 9]], [[1, 10], [6, 10], [17, 3]], [[2, 2], [8, 10], [18, 10]]][v]) L.rect(x, y, 2, 2, WATER[3]);
  for (const x of [6 + v * 2, 13 - v]) { L.rect(x, 1, 1, 2, WATER[2]); L.rect(x + 1, 0, 1, 2, WATER[2]); }
  L.outline(INK); return { img: L, ox: 10, oy: 6 };
}
// where it lands: a scalding puddle on the floor, steam standing off it in crooked streaks
function scald(v) {
  const L = new Img(34, 22);
  L.poly([[1, 21], [5, 19], [14, 18 + (v & 1)], [24, 19], [30, 19], [33, 21]], (x, y) => (y < 20 ? WATER[3] : WATER[2])); L.rect(8 + v * 3, 19, 6, 1, WATER[4]); L.rect(21 - v * 2, 20, 4, 1, WATER[4]);
  for (let i = 0; i < 5; i++) wisp(L, [4 + i * 6 + ((i + v) & 1), 17 - ((i * 2 + v) % 3)], i + v, 8 + ((i + v) % 3) * 3);
  return { img: L, ox: 17, oy: 21 };
}
export function bakeKind(only) {
  const make = (name, n, dur, o = {}) => { if (only && !only.includes(name)) return null; const ps = played(name, n, dur, o.loop); return clip(K, name, n, dur, (st, f) => paint(st, f, ps[f.j], ps), o); };
  return {
    clips: {
      idle: make('idle', 8, 9, { loop: true }),
      walk: make('walk', 8, 8, { loop: true }),
      back: make('back', 8, 6, { loop: true }),
      jump: make('jump', 3, 4),
      land: make('land', 2, [4, 5]),
      sweep: make('sweep', 11, D_.sweep, { live: [5, 6], ev: { 6: 'dust' } }),
      swat: make('swat', 11, D_.sweep, { live: [5, 6] }),
      toss: make('toss', 10, D_.toss, { ev: { 6: 'water' } }),
      curtsy: make('curtsy', 10, D_.curtsy, { live: [6, 7] }),
      hurt: make('hurt', 5, D_.hurt),
      death: make('death', 10, D_.death),
    },
    shots: { gout: [0, 1, 2].map(gout), scald: [0, 1, 2].map(scald) },
  };
}
