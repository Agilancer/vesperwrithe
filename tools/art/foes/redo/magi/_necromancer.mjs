// The Necromancer's figure: the old wizard of the old atlas, drawn again. A thin bent old man in a big robe: a cap of bone, the
// brow and crown of a small horned skull, over long grey hair; a hooked nose in its shadow, one green eye, a thin grey beard in
// three strands; ribs of bone over the near shoulder; a green robe to the ankles with one pale band down it, a brown belt with
// a pale clasp and a jar on it; a long darker cape with a thin pale hem; and in his far hand a dark staff taller than he is with
// a small skull on it. His light is spring green.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key; clips: every key of every clip
// Built on the robbers' body (../rogues/_men.mjs) by way of _robes.mjs. The light is upper front.
import { lay, face, shape, tube, leg, finish, stamp, mk, key, down, add, sub, dir, clamp, lerp, R, Img, INK, PAL, at, quarter, walkKey, puff, sweep } from '../rogues/_men.mjs';
import { rigOf, sleeve, sprung } from './_robes.mjs';
const { PHOBOS: PH, ARMS, FOES_DEAD: FD } = PAL;
export const K = { w: 8, h: 56 }, B = { TH: 15.6, SH: 13.8, UA: 10.2, FA: 10 }, D = { sn: [-2.8, 11.8], sf: [5, 12], nk: [3.2, 15.6], sl: 30, hem: 2.4 };
export const ROBE = PH.forest, CAPE = PH.forest, BONE = PH.bone, IVORY = ARMS.ivory, HAIR = ARMS.ray, SKIN = FD.skin, BELT = PH.leather, SHOE = PH.leather, WOOD = PH.rag, SOUL = PH.necro;
const HP = { k: INK, ...key({ abcde: [IVORY, 0] }), ...key({ 12345: [HAIR, 0] }), s: SKIN[0], t: SKIN[1], u: SKIN[2], v: SKIN[3], w: SKIN[4], G: SOUL[5] };
// the head: the bone cap with its two horns, the hair out from under it, the nose; the beard hangs from the chin (beard())
export const HEAD = {
  level: mk(`
    ................e..
    ...............de..
    ........cddd..cde..
    ...e...bcddee.cd...
    ...de.bccddeeeddd..
    ....cdbccdddeeeed..
    .....cdbccdddeeee..
    ......abcccddddddd.
    ......aabbbcccccccd
    .....22aaaabbaaaab.
    ....223skkkkkkkkk..
    ....2233skkkGkkku..
    ...22232ttkkkkuuv..
    ...2223.sttuuuuvvv.
    ...223..st3344u.vv.
    ..2223...3344433...
    ..223....s34443....
    ..223..............
    .223...............
    .22................
    ..2................`, HP, [7, 14]),
  // bowed: the cap comes forward and down over the eye, the hair falls past his cheek
  down: mk(`
    ........ccdd.........
    ......bccddde......e.
    ..e...bccdddee....de.
    ..de.bbccddddee..cde.
    ...cdcbbcccdddeeccd..
    ....cdabbcccdddddd...
    .....2aabbbcccddddd..
    ....223aaabbbcccccdd.
    ....2233skkaaabbbccc.
    ...22233tkkkkkaaab...
    ...2223.ttkkGkkku....
    ...2223.sttkkkuuv....
    ...223...sttuuuuvv...
    ..2223....33344uvv...
    ..223.....334443.v...
    ..223......34443.....
    ..223................
    ...22................
    ...2.................`, HP, [7, 13]),
  // thrown back
  up: mk(`
    ..............e.....
    .............de.....
    ......ccdd..cde.....
    ....bccddee.cd......
    ....bccddeeedd......
    ...bbccdddeeee......
    .cdcbbccdddeeee.....
    de..abbcccddddddd...
    e...aabbcccccccdd...
    ....2aaabbbbaaabc...
    ...223kkkkkkkkkk.v..
    ...223stkkGkkkuuvv..
    ..2223sttkkkuuuvv...
    ..223..sttuuuu......
    ..223...s334443.....
    .223....3344433.....
    .223.....s3443......
    223.................
    22..................
    .2..................`, HP, [6, 14]),
};
HEAD.level.chin = [4.6, 1]; HEAD.down.chin = [5.6, 2]; HEAD.up.chin = [5, 2];
const shut = (h) => { const img = Img.from(h.img); for (let i = 0; i < img.d.length; i++) if (img.d[i] === SOUL[5]) img.d[i] = SKIN[1]; return { ...h, img }; };
HEAD.wince = shut(HEAD.up); HEAD.spent = shut(HEAD.down); HEAD.out = shut(HEAD.level);
// ---- his beard: three uneven strands from the chin to their points, each swung a little by its spring
const STRAND = [[-2, 6, 2.2], [3, 7.4, 2.2], [0.6, 11, 3.6]];
function beard(L, q, bd, turn = 0) {
  for (const [x0, n, w] of STRAND) for (let y = 0; y < n; y++) { const v = y / n, hw = Math.max(0.5, (w / 2) * (1 - Math.pow(v, 1.6))), sx = Math.tan((clamp(lerp(bd[0], bd[1], v), -40, 40) * Math.PI) / 180) * y, xc = x0 * (1 - 0.3 * v) + sx;
    for (let x = Math.round(xc - hw); x < Math.round(xc + hw) || x === Math.round(xc - hw); x++) { const c = HAIR[x < xc - 0.2 || v > 0.86 ? 2 : 3]; if (turn) L.px(R(q[0] + y), R(q[1] - x), c); else L.px(R(q[0] + x), R(q[1] + y), c); } }
}
// ---- his shoulder: three ribs of bone come over it from the back and close on his arm, the cloth showing between them
export const RIBS = mk(`
    ..e..............
    ..de.e...........
    ..cddceeee.......
    .bccddddddee.....
    .abcc..bbcdde....
    ..bd......bcd....
    ..cdeeee...bd....
    .bccdddeee..c....
    .abcc.bbccde.....
    ..bd.....bcd.....
    ..cdeee...bd.....
    ..bccddee..b.....
    ...abb.ccd.......
    ........bc.......
    .........b.......`, HP, [5, 5]);
const SKP = { k: INK, K: IVORY[0], ...key({ 12345: [IVORY, 0] }), g: SOUL[3], G: SOUL[4], W: SOUL[5], D: SOUL[2] };
export const SKULL = [0, 1, 2].map((n) => { const e = n > 1 ? 'G' : 'k', c = n > 1 ? 'W' : n ? 'g' : 'k', o = n > 1 ? 'G' : n ? 'G' : 'k'; return mk(`
    ..34555..
    .3344555.
    334455555
    234445555
    23k${e}45k${e}5
    22kk44kk4
    .2334k44.
    ..2344454
    ..${o}${c}4${o}4${c}.
    ..${c}${o}${c}${o}${c}..
    ..22334..`, SKP, [4, 10]); });
// the same skull set level: it looks along the staff
export const LEVEL = SKULL.map((g) => ({ img: g.img, piv: [0, 5] })), LAID = SKULL.map((g) => ({ img: g.img, piv: [0, 9] }));
const HD = { k: INK, ...key({ 12345: [SKIN, 1] }) };
export const HAND = {
  // closed about an upright shaft: four knuckles one over the other, the thumb behind
  grip: mk(`
    .344.
    23455
    23344
    23455
    12344
    .233.`, HD, [2, 3]),
  rest: mk(`
    .344..
    23445.
    234454
    .23445
    .2.345
    ...2.4`, HD, [1, 1]),
  // the open hand, fingers spread forward; the palm shown, fingers up; let hang
  open: mk(`
    .....4..
    .4..45..
    .44445..
    .3444555
    234444..
    .2333445
    ..12....`, HD, [1, 4]),
  halt: mk(`
    ...4.4.
    .4.4545
    .454545
    4.44545
    4534445
    .344445
    ..23344
    ...222.`, HD, [3, 6]),
  limp: mk(`
    .344..
    23445.
    .23445
    .23.45
    ..2.34
    ....3.`, HD, [2, 0]),
  fist: mk(`
    .344.
    34455
    23344
    23434
    .223.`, HD, [2, 2]),
};
export const JAR = mk(`
    .bbb.
    .1ab.
    acdec
    acded
    aacdc
    .aac.`, { b: BONE[2], c: PH.ochre[1], d: PH.ochre[2], e: PH.ochre[3], a: PH.ochre[0], 1: PH.leather[1] }, [2, 1]);
// ---- the staff: q0 its foot, a its way (180 up), n to the skull's foot; a dark shaft, lit on one edge, two bindings, an iron shoe
export const SN = 60, GRIP = 34;
export function staff(L, q0, a, glow = 1) {
  const u = dir(a), w = [u[1], -u[0]], s0 = w[0] < 0 ? -1 : 1;
  for (let y = Math.floor(q0[1] - 66); y < q0[1] + 4; y++) for (let x = Math.floor(q0[0] - 66); x < q0[0] + 66; x++) { const e = [x + 0.5 - q0[0], y + 0.5 - q0[1]], s = e[0] * u[0] + e[1] * u[1], t = (e[0] * w[0] + e[1] * w[1]) * s0; if (s < 0 || s > SN + 1) continue;
    const knot = Math.abs(s - 20.5) < 1.2 || Math.abs(s - 47) < 1.6, bind = (s > 53 && s < 58), h = s > 57.5 ? 2 : knot || bind ? 1.6 : 1.1; if (Math.abs(t) > h) continue;
    L.px(x, y, s < 4 ? PH.plate[t > 0 ? 4 : 2] : bind ? (Math.floor(s) % 2 ? BONE[t > 0 ? 4 : 2] : BONE[1]) : at(WOOD, (t > 0 ? 4 : 2) + (knot && t > 1 ? 1 : 0))); }
}
const LEG = { cloth: ROBE, ci: 2, thigh: [[0, 3.6, 3.6], [1, 3, 3]], calf: [[0, 3, 3], [1, 2.4, 2.4]], boot: SHOE, bi: 3, top: 0.4, shaft: [[0, 3, 2.8], [1, 2.6, 2.5]], cuff: 0 };
export const rig = rigOf(B, D);
export const LITJAR = { img: (() => { const o = Img.from(JAR.img), M = new Map([[PH.ochre[0], SOUL[1]], [PH.ochre[1], SOUL[2]], [PH.ochre[2], SOUL[3]], [PH.ochre[3], SOUL[5]]]); for (let i = 0; i < o.d.length; i++) if (M.has(o.d[i])) o.d[i] = M.get(o.d[i]); return o; })(), piv: JAR.piv };
export const IDLE = { hip: [0, 32.4], lean: 7, curl: 13, head: 'level', an: [11, 28.6], nh: 'rest', st: 180, af: [25, 34], fn: [5, 0, 0], ff: [-4, 0, 0], sa: 0, cape: [-24, -22, -19, -16], sw: 0, tw: 0, bd: [0, 0], glow: 1 };
// ---- his light on the ground: a flat pool, hard-edged, its heart where the staff stands in it
export function pool(L, x, y, w) { for (const [k, h, c] of [[1, 2.6, 1], [0.86, 2.2, 2], [0.62, 1.7, 3], [0.4, 1.2, 4], [0.2, 0.7, 5]]) for (let i = -Math.ceil(w); i <= w; i++) for (let j = -3; j <= 3; j++) if (((i + 0.5) / (w * k)) ** 2 + (j / h) ** 2 <= 1) L.px(R(x + i), R(y - 3 + j), SOUL[c]); }
const DUST = [PH.ash[1], PH.ash[2], PH.ash[3]];
// ---- a green light in the skull's mouth: one disc, hard-edged
export function orb(L, q, r) { for (const [k, c] of [[1, 1], [0.86, 2], [0.66, 3], [0.44, 4], [0.24, 5]]) for (let y = Math.floor(q[1] - r - 1); y <= q[1] + r + 1; y++) for (let x = Math.floor(q[0] - r - 1); x <= q[0] + r + 1; x++) if (Math.hypot(x + 0.5 - q[0], y + 0.5 - q[1]) <= r * k) L.px(x, y, SOUL[c]); }
const mote = (L, q, n) => { const X = R(q[0]), Y = R(q[1]); L.rect(X, Y - n, 1, n, SOUL[3]); L.rect(X - 1, Y, 2, 2, SOUL[4]); L.px(X, Y + 2, SOUL[2]); };
// ---- what takes the blow for him: a winding-sheet that stands up out of the ground with a green light in its hood. up: how much
// of it is out; cut: it slides apart along the stroke; its foot at (x, 0)
function shade(st, x, up, cut, sunk = 0) {
  const ox = st.frame.ox, oy = st.frame.oy, T = new Img(st.frame.w, st.frame.h + 60), F = (a, b) => [ox + x + a, oy - b + (1 - up + sunk) * 50], LIN = BONE;
  shape(T, F, [[-8, 0, 1], [-9.4, 14], [-7.6, 28], [-7.8, 36], [-5, 45], [0.6, 49.6], [5.6, 46], [7.4, 38], [6.6, 30], [8.4, 16], [9, 0, 1], [5.4, 3, 1], [3, -1, 1], [-1, 3.4, 1], [-4.4, 0, 1], [-6, 3, 1]], LIN, 3, { planes: [[2, [[-10, 0], [-10, 16], [-8.4, 30], [-8.6, 38], [-5, 46], [-3.4, 40], [-5, 28], [-5.6, 14], [-4, 0]]], [4, [[2, 47], [6, 45.6], [8, 38], [7, 30], [9, 16], [9.4, 0], [6.6, 0], [6.2, 16], [4.6, 30], [5.4, 40]]], [2, [[-1.6, 30], [-0.4, 30], [0.6, 14], [2.4, 0], [-0.6, 0], [-1.2, 14]]], [1, [[-0.8, 20], [0, 20], [0.8, 0], [-0.4, 0]]], [2, [[3.4, 22], [4, 22], [5.4, 0], [4, 0]]]], lines: [[1, [[-7.8, 30], [-2, 28.4], [6.6, 31]]], [2, [[-7.6, 27.6], [-2, 26], [6.4, 28.6]]], [1, [[-8.6, 18], [0, 15.6], [8, 18.6]]], [2, [[-8.4, 15.6], [0, 13.2], [8, 16.2]]]], top: 1, back: -1, under: 0, front: 1 });
  shape(T, F, [[0, 44.4], [4, 44.6], [6.2, 40.6], [5.4, 35.6], [2, 34], [-0.6, 37]], SOUL, 0, { top: 0, front: 0, back: 0, under: 0 }); shape(T, F, [[1.4, 41], [5.6, 41], [5.6, 36.6], [2.4, 35.4]], SOUL, 1, { top: 0, front: 0, back: 0, under: 0 });
  { const a = F(2.4, 41), b = F(5.4, 41); T.rect(R(a[0]), R(a[1]), 2, 1, SOUL[5]); T.rect(R(b[0]), R(b[1]), 1, 1, SOUL[5]); }
  lay(st, (L) => { for (let y = 0; y < L.h; y++) for (let X = 0; X < L.w; X++) { const c = T.get(X, y); if (!c) continue; if (!cut) { L.px(X, y, c); continue; } const e = (oy - y) - (27 - (X - ox - x) * 0.7); if (Math.abs(e) < 0.8 * cut) continue; const k = e > 0 ? [R(3 * cut), R(3.4 * cut)] : [R(-1.6 * cut), 0]; L.px(X + k[0], Math.min(oy, y + k[1]), Math.abs(e) < 0.8 * cut + 1.4 ? SOUL[4] : c); } }, { sep: INK });
}
const RAG = (st, x, h = 1) => lay(st, (L) => { const F = (a, b) => [st.frame.ox + x + a / Math.sqrt(h), st.frame.oy - b * h]; shape(L, F, [[-13, 0, 1], [-11, 4.6], [-5, 3.4], [-1, 7.6], [4, 5], [8, 6.4], [11, 2.4], [15, 0, 1]], BONE, 3, { planes: [[2, [[-13, 0], [-9, 2.6], [-2, 2], [3, 3], [9, 1.4], [14, 0]]], [4, [[-3, 6], [-1, 8], [4, 5.6], [2, 4.6]]]], lines: h > 1 ? [[1, [[-6, 3], [-4, 0]]], [1, [[3, 5], [4.6, 0]]], [1, [[8, 5.6], [7.4, 3], [9.4, 0]]]] : [], top: 1, under: 0, back: -1 }); if (h > 1) shape(L, F, [[-3, 3.8], [1, 4.4], [4, 3.6], [3, 2], [-1.6, 2]], SOUL, 0, { top: 0, front: 0, back: 0, under: 0 }); }, { sep: INK });
const DARK = { sep: INK };
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, ox = st.frame.ox, oy = st.frame.oy, u = dir(p.st), W = (q) => [q[0] - ox, q[1] - oy], F0 = (a, b) => [ox + a, oy - b], tw = p.tw;
  if (p.sf) p.af = [p.sf[0] + u[0] * GRIP, p.sf[1] - u[1] * GRIP]; const hf0 = P([p.af[0], -p.af[1]]), foot = p.stick ? P([p.stick[0], -p.stick[1]]) : add(hf0, u, -GRIP), su = p.stick ? dir(p.stick[2]) : u, sa = p.stick ? p.stick[2] : p.st, top = add(foot, su, SN);
  if (p.two) { const h2 = add(foot, su, p.two); p.an = [h2[0] - ox, oy - h2[1]]; }
  const g = rig(p, P), { m, sk, cp, aN, aF } = g, flat = p.sa < -40, dead = flat && p.lie, hx = p.hip[0], hy = p.hip[1];
  if (flat) lay(st, (L) => shape(L, F0, [[-52, 0, 1], [-49, 1.6, 1], [-51.4, 2.8, 1], [-44, 3.8], [-30, 4.6], [-12, 4], [-2, 2.8, 1], [-5, 1.4, 1], [1, 0, 1]].map(([x, y, c]) => [hx + 10 + (x < -30 ? -30 + (x + 30) * (p.spread ?? 1) : x), y, c]), CAPE, 2, { planes: [[1, [[-52, 1.4], [-30, 1.6], [4, 1.2], [4, -1], [-54, -1]].map(([x, y]) => [hx + 10 + x, y])]], lines: [[4, [[-51, 0.4], [-48.6, 1.6], [-50.6, 2.6]].map(([x, y]) => [hx + 10 - 30 + (x + 30) * (p.spread ?? 1), y]), BONE]], top: 1, under: 0 }), DARK);
  // the cape: over the round of his back and down behind him, broad at the hem, a thin pale edge along it
  else lay(st, (L) => shape(L, cp, [[1, 0], [-5.4, 0.6], [-8, 6], [-8.8, 13], [-9.8, 22], [-11.8, 34.4, 1], [-8.8, 35.6], [-5.6, 34.6], [-2, 36, 1], [2, 18]], CAPE, 2, {
    planes: [[1, [[-10.6, 16], [-9, 16], [-9.6, 26], [-10.4, 37], [-14, 37]]], [3, [[-8, 4], [-6.2, 3], [-7.4, 14], [-7.8, 24], [-8.4, 37], [-10.4, 37], [-9.2, 22], [-8.4, 12]]], [1, [[-4.8, 9], [-3.8, 8], [-5, 20], [-4.6, 37], [-7.4, 37], [-6.4, 22]]], [0, [[-2.6, 6], [2, 6], [2, 37], [-2, 37], [-1.6, 20]]]],
    lines: [[1, [[-11.8, 32.4], [-8.8, 33.6], [-5.6, 32.6], [-2, 34]]], [4, [[-12.2, 33.6], [-8.8, 34.8], [-5.6, 33.8]], BONE], [3, [[-5.6, 33.8], [-2, 35.2]], BONE]], top: 1, back: 0, under: 0, front: 0 }));
  const SL = { trim: [ROBE, 5], skin: SKIN, in: 0 }, stave = () => lay(st, (L) => { staff(L, foot, sa); const lv = sa > 60 && sa < 128, G = p.stick && lv ? LAID : lv ? LEVEL : SKULL; if (p.orb) orb(L, add(top, lv ? [7, 3] : [1, -2]), p.orb + 2.4); stamp(L, G[p.glow], top); if (p.orb) orb(L, add(top, lv ? [7, 3] : [1.4, -1]), p.orb); }, DARK);
  lay(st, (L) => sleeve(L, aF, down(ROBE, 1), 3, { ...SL, trim: [ROBE, 4] }), DARK);
  stave(); lay(st, (L) => stamp(L, HAND[p.stick ? p.fh || 'open' : 'grip'], p.stick ? aF.wr : hf0), DARK);
  lay(st, (L) => leg(L, g.lF, LEG, 1), DARK); lay(st, (L) => leg(L, g.lN, LEG, 0), DARK);
  // on his back, a knee up: the robe goes over the knee in one lit fold, its hem slants from there to the floor
  if (dead) lay(st, (L) => { const kx = g.lN.kn[0] - ox, ky = oy - g.lN.kn[1];
    shape(L, F0, [[hx - 2, 1, 1], [hx - 2, hy + 5, 1], [hx + 4, hy + 4.4], [kx - 3, ky + 1.8], [kx, ky + 3], [kx + 2.6, ky + 1.6, 1], [kx + 5, ky - 4], [kx + 9, 0.6, 1], [kx + 4, 0, 1]], ROBE, 2, { planes: [[3, [[hx - 3, hy + 5.6], [hx + 4, hy + 5], [kx, ky + 3.6], [kx + 1, ky - 1], [hx + 4, hy + 0.6], [hx - 3, hy + 1.6]]], [4, [[hx + 2, hy + 5.2], [kx - 2, ky + 3], [kx + 2.4, ky + 2], [kx + 0.4, ky + 0.4], [kx - 3, ky], [hx + 3, hy + 3]]], [3, [[kx + 1, ky + 1], [kx + 4, ky], [kx + 11, 0], [kx + 6, 0]]], [1, [[hx + 3, hy - 2.4], [kx - 2, ky - 5], [kx + 1, 0], [hx + 1, 0]]]], lines: [[1, [[kx - 1.6, ky - 1], [kx + 1, ky - 7], [kx + 2, 0]]], [4, [[hx + 1, hy + 2.4], [kx - 4, ky - 0.4], [kx - 1, ky - 1]], BONE], [3, [[hx + 1, hy + 1.4], [kx - 4, ky - 1.4], [kx - 1, ky - 2]], BONE]], top: 1, front: 0, back: 0, under: 0 }); }, DARK);
  // the robe: the far half turned to the light, the near half in folds of unlike width, the pale band where they meet
  else lay(st, (L) => {
    shape(L, sk, [[1, 2, 1], [4.6, 2, 1], [6.8, -8], [7.8, -18], [8.6, -29.6, 1], [5, -30, 1], [1, -29, 1]], ROBE, 3, { planes: [[4, [[3.8, 3], [6, 2], [7.6, -8], [9, -18], [10, -31], [7, -31], [6.6, -12]]], [2, [[2, -12], [5.6, -13], [6.2, -31], [2, -31]]]], top: 0, front: 1, under: -1, back: 0 });
    shape(L, sk, [[-4.6, 2.4, 1], [2.4, 2.4, 1], [3.2, -9], [4, -29, 1], [0.6, -30], [-4, -29.2], [-7.8, -30, 1], [-6.6, -14]], ROBE, 3, { planes: [[2, [[-6, 3], [-3, 3], [-3.8, -8], [-3.6, -18], [-5, -31], [-11, -31]]], [1, [[-5.6, -8], [-4.8, -8], [-5.8, -31], [-10, -31]]], [4, [[-2.4, 1.6], [-0.2, 1.8], [-1.2, -8], [-2.6, -19], [-3.4, -17], [-2.8, -6]]], [2, [[0.2, -6], [0.9, -6], [1, -16], [1.6, -31], [-2.4, -31], [-0.8, -17]]], [1, [[0.2, -13], [0.7, -13], [0.8, -31], [-1.2, -31]]]], lines: [[1, [[-9, -29.4], [-4, -28.6], [0.6, -29.4], [5, -28.4]]]], top: 0, front: 0, under: 0 });
    shape(L, sk, [[2, 2, 1], [4.2, 2, 1], [5.6, -9], [6.6, -25.6, 1], [3.6, -25.6, 1], [3, -9]], BONE, 4, { planes: [[3, [[1.6, 2], [2.8, 2], [3.9, -10], [4.6, -27], [3, -27], [2.4, -9]]]], lines: [[1, [[3.6, -25.4], [6.6, -25.4]]], [2, [[3.8, -23.6], [6.4, -23.6]]]], top: 0, front: 1, under: 0, back: -1, sharp: 1 });
  }, DARK);
  // the breast, the band going up it; the belt and its clasp; a jar hung from it
  lay(st, (L) => shape(L, m, [[-5, 13], [0, 14.4], [5, 13], [6.2, 9], [5.4, 5], [4.6, 1, 1], [-4.6, 1, 1], [-5.6, 7]], ROBE, 3, { planes: [[2, [[-8, 15], [-2, 15], [-2.2, 0], [-8, 0]]], [4, [[4.6, 13], [7, 9], [6, 0], [4.2, 0], [4.8, 7]]], [4, [[2.4, 14], [4.8, 13], [4.2, 0], [2, 0]], BONE], [3, [[2, 14], [3.2, 14], [2.8, 0], [1.6, 0]], BONE]] }), DARK);
  lay(st, (L) => { shape(L, m, [[-4.8, 3, 1], [5.2, 2.6, 1], [5.4, -0.2, 1], [-4.8, 0.2, 1]], BELT, 3, { sharp: 1, top: 1, under: -1 }); const b = m(3, 1.3), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 4, BONE[4]); L.hline(x, x + 3, y, BONE[5]); L.hline(x, x + 3, y + 3, BONE[2]); L.rect(x + 1, y + 1, 2, 2, BELT[1]); }, DARK);
  if (!p.jar && !p.jarOff) lay(st, (L) => stamp(L, JAR, m(-3, -0.6)), DARK);
  // the cape's neck over both shoulders; the thin neck comes out of it forward, in the dark
  lay(st, (L) => { const a = m(0.4, 12), n = add(g.nk, [0.6, -2]); tube(L, a, n, [[0, 3, 2.6], [1, 2.4, 2.4]], down(SKIN, 1), 1, { cap0: 1, cap1: 1 }); }, DARK);
  lay(st, (L) => shape(L, m, [[-4.4, 13.8], [-1.6, 14.4], [2.4, 13.6], [6.2, 12], [7.4, 9, 1], [4.2, 9.6], [0.4, 7.8], [-4, 6], [-8.6, 5.2, 1], [-8.6, 8.8], [-7.2, 11.8]], ROBE, 3, { planes: [[4, [[-5, 14.4], [0, 14.6], [6, 12.6], [3, 11.4], [-2, 12], [-7, 11.4]]], [2, [[-9, 7.6], [-4, 8.2], [1, 9.6], [5, 11], [8, 9.6], [4, 8.6], [-4, 4.6]]]], top: 1, back: -1, under: -1 }), DARK);
  const H = HEAD[p.head];
  if (p.hq) { lay(st, (L) => stamp(L, quarter(H, p.hq), g.nk), DARK); lay(st, (L) => beard(L, add(g.nk, [1, -5]), [-16, -26], 1), DARK); }
  else { face(st, H, g.nk, DARK); lay(st, (L) => beard(L, [R(g.nk[0]) + H.chin[0], R(g.nk[1]) + H.chin[1]], p.bd), { sep: INK, cast: 0 }); }
  const near = () => { lay(st, (L) => sleeve(L, aN, ROBE, 3, SL), DARK); if (p.jar) lay(st, (L) => { const q = add(aN.wr, [0.6, -7]); stamp(L, p.jar > 1 ? LITJAR : JAR, q); }, DARK); lay(st, (L) => stamp(L, HAND[p.two ? 'grip' : p.nh], aN.wr), DARK); };
  near(); lay(st, (L) => stamp(L, RIBS, m(-3.6 + tw, 10.4)), DARK);
  if (p.jar > 1) lay(st, (L) => { for (const [x, y, n] of [[-6, -3, 2], [5, -6, 2], [8, 1, 1]]) mote(L, add(aN.wr, [x, y - 7 - (p.jar > 2 ? 2 : 0)]), n); });
  if (p.rise) lay(st, (L) => { for (const [x, y, n] of p.rise) mote(L, P([x, -y]), n); });
  if (p.flash) lay(st, (L) => { const q = add(top, [9, 3]); for (const [dx, dy, w, h, c] of [[-1, -2, 5, 5, 3], [4, -1, 5, 3, 3], [0, -1, 6, 3, 4], [1, 0, 3, 1, 5], [-1, -7, 2, 3, 3], [4, -6, 2, 2, 3], [-1, 6, 2, 3, 3], [4, 5, 2, 2, 3]]) L.rect(R(q[0] + dx), R(q[1] + dy), w, h, SOUL[c]); });
  if (p.shade) shade(st, 30, p.shade[0], p.shade[1], p.sunk); if (p.rags) RAG(st, p.rags, p.heap);
  const GL = new Set(SOUL.slice(2)), lv = sa > 60 && sa < 128;
  return finish(st, { foot: 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => GL.has(c), tip: W(add(top, lv ? [8, 1] : [1, -6])), anch: { crepe: W(add(g.nk, [-4, 3])), tailN: W(flat ? F0(hx - 38, 2) : cp(-10.6, 34)), tailF: W(flat ? F0(hx - 34, 2) : cp(-4, 34)), strip: W(m(3.4, -0.4)) },
    air: p.pool || p.dust || p.smear ? (L) => { if (p.smear) sweep(L, hf0, 35, p.smear[0], p.smear[1], 2.2, [SOUL[3], SOUL[4]]); if (p.pool) pool(L, ox + (p.poolAt ?? W(add(foot, su, (oy - foot[1]) / (su[1] || -1)))[0]), oy, p.pool); for (const [x, r] of p.dust || []) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
// ---------------------------------------------------------------- every clip, key by key
const spring = sprung(rig, IDLE, { cape: [-24, -21, -18, -15] }), k = (dur, p) => ({ dur, p }), EIGHT = [0, 1, 2, 3, 4, 5, 6, 7], WK = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6];
// bent over the staff he has driven into the earth, both hands on it; the staff laid back over his shoulder, the other hand out before
// him; the jar up behind his head; the shade called up under his palm
const PLANT = { hip: [-4, 28.6], lean: 27, curl: 15, head: 'down', sf: [21, -5], st: 176, two: 24, fn: [9, 0, 0], ff: [-10, 0, 14], ca: 8 };
const BACK = { hip: [-2, 31.4], lean: -3, curl: 9, af: [2, 50], st: 220, an: [18, 43], nh: 'open', fn: [6.4, 0, 0], ff: [-5.6, 0, 0], ca: 6 };
const LOFT = { hip: [-2.6, 31.4], lean: -8, curl: 8, sf: [24, 0], an: [-13, 57], nh: 'fist', bn: -1, fn: [6, 0, 0], ff: [-6, 0, 0], ca: 8, jarOff: 1 };
const CALL = { hip: [-2.4, 31.6], lean: -5, curl: 8, sf: [-12, 0], st: 183, an: [21, 46], nh: 'halt', fn: [6, 0, 0], ff: [-6, 0, 0], ca: 8 };
const OPEN = { hip: [-3, 26.6], lean: 25, curl: 17, head: 'spent', sf: [26, 0], an: [7, 17], nh: 'limp', fn: [6, 0, 0], ff: [-7, 0, 6] };
const DEAD = { lean: -88, curl: 0, head: 'out', hq: 3, sa: -86, stick: [22, 1, 90], bn: 1, bf: 1, lie: 1, nh: 'limp', hx: -1.4, glow: 0, cape: [0, 0, 0, 0], fn: [8.4, 0, 0], ff: [20, 0, -74] };
export const clips = {
  // bent over his staff, breathing slowly, the free hand's fingers working
  idle: { loop: 1, keys: spring(EIGHT.map((j) => { const b = [0, 0.3, 0.7, 1, 1, 0.6, 0.2, 0][j]; return k(7, { hip: [0, 32.4 - b * 0.7], curl: 13 + b * 1.8, tw: b * 0.5, hy: [0, 0, -0.3, -0.7, -0.7, -0.3, 0.1, 0][j], an: [11 + b * 0.4, 28.6 - b * 0.9] }); }), true) },
  // the staff goes down with the near foot and he walks up to it
  walk: { loop: 1, keys: spring(EIGHT.map((j) => { const c = WK[j] / 2, fx = [29, 26, 23, 20, 17, 19.6, 24, 28][j], fy = [0, 0, 0, 0, 0, 3, 4, 2][j], hx = 23.4 + c * 1.4; return k(5, { ...walkKey(j, 3, 0.8, -0.6, 0.85), hip: [0, 32.2 + [-0.8, 0, 0.7, 0.4, -0.8, 0, 0.7, 0.4][j]], lean: 10, curl: 13, tw: -c * 1.2, hx: [0.4, 0.2, -0.3, 0, 0.4, 0.2, -0.3, 0][j], hy: [0, -0.8, -0.4, 0, 0, -0.8, -0.4, 0][j], sf: [fx, fy], st: 180 + (Math.atan2(fx - hx, GRIP) * 180) / Math.PI, an: [9.4 - c * 3.4, 28.4 + Math.abs(c) * 0.6] }); }), true, { ca: -10 }) },
  // the staff laid back over his shoulder, a green light swelling in its skull (held); levelled in both hands, and the wisp goes
  cast: { ev: { 6: 'wisp' }, keys: spring([
    k(3, { hip: [-0.6, 32], lean: 4, sf: [23, 3], st: 187, an: [13, 32] }), k(3, { hip: [-1.2, 31.8], lean: 0, curl: 11, af: [14, 43], st: 202, an: [15, 37], nh: 'open', fn: [5.6, 1, -6], glow: 1, orb: 1.6 }),
    k(4, { ...BACK, af: [4, 49.6], st: 218, an: [17, 41.6], glow: 2, orb: 2.8 }), k(9, { ...BACK, glow: 2, orb: 3.8 }), k(9, { ...BACK, hip: [-2.6, 30.8], curl: 11, af: [1, 49.4], st: 222, an: [18, 41.6], glow: 2, orb: 4.8 }),
    k(3, { hip: [-0.6, 31], lean: 3, curl: 10, af: [9, 49], st: 156, an: [4, 34], nh: 'grip', fn: [9.4, 2, -12], ff: [-8.4, 0, 0], glow: 2, orb: 4.4, smear: [214, 172], ca: -12 }),
    k(3, { hip: [-5, 30.6], lean: -5, curl: 7, head: 'up', af: [15, 40.6], st: 93, two: 18, bn: 1, fn: [7.4, 0, 0], ff: [-10, 0, 0], glow: 2, flash: 1, ca: -14 }), k(3, { hip: [-5, 30], lean: -3, curl: 9, af: [12.6, 41], st: 98, two: 18, bn: 1, fn: [7.4, 0, 0], ff: [-10, 0, 0], glow: 1, ca: -8 }),
    k(4, { hip: [-2.4, 28.6], lean: 16, curl: 14, head: 'down', af: [17, 34], st: 104, two: 18, bn: 1, fn: [7.4, 0, 0], ff: [-9, 0, 4], glow: 0 }), k(4, { hip: [-0.4, 29], lean: 17, curl: 14, head: 'down', af: [20, 34], st: 132, an: [8, 24], fn: [8.6, 0, 0], ff: [-7, 0, 6], glow: 0 }),
    k(4, { hip: [1.2, 31.2], lean: 11, sf: [25, 2], st: 172, an: [10.4, 27], fn: [8, 1.6, -8], ff: [-5.4, 0, 0] }), k(4, { hip: [0.4, 32.2], lean: 8, sf: [25, 0], st: 179, fn: [5.8, 0, 0], ff: [-4.2, 0, 0] }),
  ]) },
  // the staff lifted in both hands and driven into the earth, the green going out from its foot (held); then wrenched up as they rise
  summon: { ev: { 6: 'call' }, keys: spring([
    k(3, { hip: [-0.6, 32.2], lean: 5, sf: [24, 3], st: 181, two: 22 }), k(4, { hip: [-1.4, 32.6], lean: -2, curl: 9, sf: [20.4, 9], st: 184, two: 22, fn: [5.4, 0, 0], ff: [-5, 0, 0] }),
    k(6, { hip: [-2, 33], lean: -8, curl: 7, head: 'up', sf: [18, 14.4], st: 186, two: 22, fn: [5.6, 0, 0], ff: [-5.6, 0, 0], glow: 2 }),
    k(4, { ...PLANT, hip: [-3.6, 27.4], lean: 31, glow: 2, pool: 8, dust: [[13, 3.4], [29, 4]] }), k(9, { ...PLANT, glow: 2, pool: 15, rise: [[32, 9, 2], [10, 5, 1]] }), k(9, { ...PLANT, hip: [-4.2, 28], lean: 29, glow: 2, pool: 19, rise: [[34, 16, 3], [11, 11, 2], [41, 6, 2]] }),
    k(5, { hip: [-3, 30.4], lean: 8, curl: 10, sf: [22, 5], st: 181, two: 22, fn: [9, 0, 0], ff: [-9, 0, 8], glow: 2, pool: 22, poolAt: 22, rise: [[33, 22, 3], [12, 18, 3], [42, 12, 2]], dust: [[20, 3]] }),
    k(5, { hip: [-2.6, 32.4], lean: -6, curl: 8, head: 'up', sf: [19.4, 12], st: 185, two: 22, fn: [8, 0, 0], ff: [-8, 0, 4], glow: 2, pool: 17, poolAt: 22, rise: [[34, 29, 2], [43, 19, 2]] }),
    k(4, { hip: [-1.6, 32], lean: 0, curl: 10, sf: [21, 8], st: 183, two: 22, fn: [7, 0, 0], ff: [-6.6, 0, 0], glow: 1, pool: 10, poolAt: 22 }), k(4, { hip: [-0.8, 31.2], lean: 8, curl: 14, head: 'down', sf: [24, 1], st: 180, an: [15, 27], fn: [6, 0, 0], ff: [-5.4, 0, 0] }),
    k(4, { hip: [-0.2, 31.6], lean: 9, curl: 14, sf: [25, 0], an: [12, 26.6] }), k(4, { hip: [0, 32.2], lean: 7, sf: [25, 0], an: [11.2, 28] }),
  ]) },
  // a small jar off his belt, shaken by his ear till it glows (held); lobbed, and the hand feels for the next one
  toss: { ev: { 6: 'jar' }, keys: spring([
    k(3, { hip: [-0.4, 32], lean: 6, sf: [25, 0], an: [0, 29.6], nh: 'fist', bn: 1 }), k(3, { hip: [-1, 32], lean: 2, curl: 11, sf: [25, 0], an: [-5, 37], nh: 'fist', bn: -1, jar: 1, jarOff: 1 }),
    k(4, { ...LOFT, hip: [-1.8, 31.8], lean: -4, an: [-13, 50], jar: 1 }), k(9, { ...LOFT, jar: 2 }), k(9, { ...LOFT, hip: [-3.2, 31], lean: -10, an: [-13.6, 58.4], jar: 3 }),
    k(3, { hip: [2.4, 30.8], lean: 5, curl: 8, sf: [25, 0], an: [1, 65], nh: 'fist', bn: 1, jar: 3, jarOff: 1, fn: [11, 2, -12], ff: [-6.6, 0, 8] }),
    k(3, { hip: [4.4, 30], lean: 5, curl: 9, sf: [26, 0], an: [25, 41], nh: 'open', bn: 1, jarOff: 1, fn: [13, 0, 0], ff: [-8.4, 0, 20] }), k(3, { hip: [4.6, 29.4], lean: 12, curl: 11, sf: [26, 0], an: [24.4, 33.6], nh: 'open', jarOff: 1, fn: [13, 0, 0], ff: [-8.4, 0, 22] }),
    k(4, { hip: [4, 28.6], lean: 21, curl: 14, head: 'down', sf: [26, 0], an: [18, 21.6], nh: 'limp', jarOff: 1, fn: [12.6, 0, 0], ff: [-8, 0, 16] }), k(4, { hip: [2.6, 29.8], lean: 17, curl: 14, head: 'down', sf: [25.6, 0], an: [10, 23], nh: 'limp', jarOff: 1, fn: [11, 0, 0], ff: [-6.6, 0, 8] }),
    k(4, { hip: [1, 31.4], lean: 10, sf: [25, 0], an: [0, 28.4], nh: 'fist', jarOff: 1, fn: [8, 1.6, -8], ff: [-5.4, 0, 0] }), k(4, { hip: [0.4, 32], lean: 8, sf: [25, 0], an: [4, 28.4], nh: 'rest', fn: [5.8, 0, 0], ff: [-4.2, 0, 0] }), k(4, { hip: [0, 32.3], lean: 7, sf: [25, 0], an: [9.4, 28.6] }),
  ]) },
  // the staff set behind him, the free hand raised, and a shade stands up under it; it is cut in two, and he hangs on his staff
  shroud: { keys: spring([
    k(3, { hip: [-0.8, 32], lean: 3, sf: [18, 4], st: 188, an: [14, 33], nh: 'open' }), k(4, { ...CALL, hip: [-1.6, 32], af: [6, 40], st: 200, sf: 0, an: [18, 41], shade: [0.12, 0], dust: [[22, 2.6], [38, 3]] }), k(5, { ...CALL, shade: [0.45, 0], dust: [[20, 2.6], [41, 2.6]] }),
    k(5, { ...CALL, shade: [0.82, 0] }), k(6, { ...CALL, hip: [-2.8, 31.2], lean: -7, shade: [1, 0] }), k(6, { ...CALL, hip: [-3.6, 30.8], lean: -10, head: 'wince', an: [16, 45], shade: [1, 1] }),
    k(10, { ...OPEN, hip: [-3.6, 28], lean: 18, sf: [18, 0], st: 178, rags: 33, heap: 2.7, dust: [[18, 3], [46, 3.4]] }), k(10, { ...OPEN, rags: 33 }), k(6, { hip: [-1, 31], lean: 12, curl: 14, head: 'down', sf: [24.4, 0], an: [10, 25], fn: [5.6, 0, 0], ff: [-5, 0, 0] }),
  ]) },
  hurt: { keys: spring([
    k(3, { hip: [-3, 32], lean: -10, curl: 4, tw: -2, head: 'wince', sf: [23, 0], st: 184, an: [14, 39], nh: 'open', fn: [5.4, 3, -16], ff: [-7, 0, 0], ca: -4 }), k(4, { hip: [-5, 30.6], lean: -16, curl: 2, tw: 0.6, head: 'wince', sf: [23, 0], st: 190, an: [13, 44], nh: 'open', fn: [3, 5, -24], ff: [-10, 0, 0] }),
    k(5, { hip: [-4, 28.6], lean: 14, curl: 17, head: 'spent', sf: [23, 0], st: 183, an: [9, 32], nh: 'fist', fn: [3.6, 0, 0], ff: [-10, 0, 4] }), k(5, { hip: [-1.6, 30.6], lean: 12, curl: 15, head: 'down', sf: [24.4, 0], st: 181, an: [10.4, 27], fn: [4.8, 0, 0], ff: [-6, 0, 0] }),
  ]) },
  // struck through: he hangs on the staff, it goes from him, and he sits down backwards and is laid at his length on his cape,
  // a knee up, the cap on him, the light gone out of the skull
  death: { keys: spring([
    k(4, { hip: [-3, 32], lean: -12, curl: 3, tw: -2, head: 'wince', sf: [23, 0], st: 185, an: [14, 41], nh: 'open', fn: [5.4, 2, -12], ff: [-7, 0, 0] }), k(5, { hip: [-4, 29], lean: 14, curl: 17, head: 'spent', sf: [22, 0], st: 181, an: [9, 32], nh: 'fist', fn: [5, 0, 0], ff: [-9, 0, 4] }),
    k(5, { hip: [-5, 23], lean: 20, curl: 19, head: 'spent', stick: [22, 0, 166], af: [24, 26], fh: 'open', an: [8, 24], nh: 'fist', fn: [6, 0, 0], ff: [-9, 0, 20], glow: 0 }), k(5, { hip: [-8, 17.4], lean: 2, curl: 14, head: 'spent', stick: [23, 0, 138], af: [16, 20], fh: 'limp', an: [4, 20], nh: 'fist', fn: [8, 0, 0], ff: [-4, 0, 20], glow: 0 }),
    k(5, { hip: [-10, 11.6], lean: -34, curl: 4, head: 'wince', stick: [23, 0.6, 108], glow: 0, af: [-2, 30], fh: 'open', an: [-24, 6], bn: -1, nh: 'limp', fn: [9, 0, 0], ff: [4, 2, -20], sa: -30, cape: [-14, -22, -62, -90] }),
    k(5, { ...DEAD, hip: [-12, 8.2], lean: -62, sa: -72, an: [-6, 16], nh: 'open', af: [-12, 26], fh: 'open', fn: [9.4, 0, 0], ff: [16, 3, -40], spread: 0.7, dust: [[60, 3], [78, 3.4]] }),
    k(5, { ...DEAD, hip: [-12, 7.4], an: [-6, 13], nh: 'fist', af: [-14, 18], fh: 'open', dust: [[-52, 4], [-58, 2.6]], spread: 0.9 }), k(6, { ...DEAD, hip: [-12, 8.8], lean: -87, an: [-6, 12.4], nh: 'fist', af: [-20, 14.6], fh: 'fist' }),
    k(7, { ...DEAD, hip: [-12, 7.9], an: [-6, 11.4], nh: 'fist', af: [-20, 13.8], fh: 'fist' }), k(17, { ...DEAD, hip: [-12, 7.6], an: [-6, 11], nh: 'fist', af: [-20, 13.4], fh: 'fist' }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-0.6, 26.4], lean: 20, curl: 15, head: 'down', sf: [25, 0], st: 184, an: [10, 20], fn: [6, 0, 0], ff: [-6, 0, 12] }), k(8, { hip: [0, 34.4], lean: 5, curl: 9, sf: [23, 8], st: 186, an: [9, 25], fn: [5, 6, 12], ff: [-5, 3, 38], ca: 10 }),
    k(8, { hip: [0, 33.6], lean: 4, curl: 11, sf: [25, 9], st: 177, an: [-9, 37], bn: -1, nh: 'open', fn: [7, 4, -10], ff: [-4, 8, 18], ca: -28 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 24.4], lean: 26, curl: 16, head: 'down', sf: [25, 0], st: 183, an: [10, 17], fn: [8, 0, 0], ff: [-8, 0, 12], ca: -24, dust: [[-15, 3], [16, 3]] }), k(6, { hip: [-0.4, 30], lean: 13, curl: 14, sf: [25, 0], an: [11, 24.4], fn: [6, 0, 0], ff: [-5, 0, 0], ca: -6 }),
  ]) },
};
export const POSES = { IDLE: {}, TELL: { ...PLANT, cape: [-38, -20, -10, -12], glow: 2, pool: 19, rise: [[33, 15, 3], [40, 7, 2]] }, BACK: { ...BACK, glow: 2, orb: 4 }, LOFT: { ...LOFT, jar: 2 }, CALL: { ...CALL, shade: [1, 0] }, OPEN, DEAD: { ...DEAD, hip: [-12, 7.6], an: [-5, 3.4], af: [-20, 13.4], fh: 'rest' } };
