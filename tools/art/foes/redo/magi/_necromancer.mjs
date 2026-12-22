// The Necromancer's figure: the old wizard of the old atlas, drawn again. Stooped, patient, learned: a crown of bone with two
// blunt horns over long white hair, a face in its shadow and a white beard to his breast; ribs of bone over the near
// shoulder; a green robe to the ankles with one pale band down it, a brown belt with a pale clasp and a jar on it; a long
// darker cape with a thin pale hem; and a dark staff taller than he is with a small skull on it. His light is spring green.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key
// Built on the robbers' body (../rogues/_men.mjs) by way of _robes.mjs. The light is upper front.
import { lay, face, shape, tube, leg, finish, stamp, mk, key, down, add, sub, dir, clamp, lerp, R, Img, INK, PAL, at, puff } from '../rogues/_men.mjs';
import { rigOf, sleeve } from './_robes.mjs';
const { PHOBOS: PH, ARMS, FOES_DEAD: FD } = PAL;
export const K = { w: 8, h: 56 }, B = { TH: 15.6, SH: 13.8, UA: 10.2, FA: 10 }, D = { sn: [-2.8, 11.8], sf: [5, 12], nk: [1, 14.6], sl: 30, hem: 2.4 };
export const ROBE = PH.forest, CAPE = PH.forest, BONE = PH.bone, IVORY = ARMS.ivory, HAIR = ARMS.ray, SKIN = FD.skin, BELT = PH.leather, SHOE = PH.leather, WOOD = PH.rag, SOUL = PH.necro;
const HP = { k: INK, K: PH.black[1], ...key({ abcde: [IVORY, 0] }), ...key({ 12345: [HAIR, 0] }), s: SKIN[0], t: SKIN[1], u: SKIN[2], v: SKIN[3], w: SKIN[4], G: SOUL[5], g: SOUL[4] };
export const HEAD = {
  level: mk(`
    ..ee.................
    ..dde................
    ...cde...........ee..
    ...bcde..ee.....cde..
    ...bcdde.cde...cdde..
    ....bcdd4cdd4c4dde...
    ....bccddeeeeeeedd...
    ...abccddeeeeeeedde..
    ...abckddkddkddkddd..
    ...aabccccccccccddd..
    ...22aaaaaaaaaaaaab..
    ..2344kkkkkkkkkkkk...
    ..23444skkGGkkkGGk...
    ..234443ssttkkuukk..
    ..2344444tttuuuuvvw..
    ..23344444ttuuuvvvww.
    ..2234444435555uu.vw.
    ...22344434555555v..
    ...223444345554555..
    ....22343455545554..
    .....2223455545554..
    .......23455545554..
    .......23345545554..
    ........2345545554..
    ........2334555455..
    .........234554554..
    ..........23455454..
    ..........23345545..
    ...........2334555..
    .............23455..
    ..............23455.
    ................345.`, HP, [6, 15]),
  // bowed: the crown comes forward and down over the eyes, the hair falls past his cheek, the beard on his breast
  down: mk(`
    ....ee...............
    ....dde..............
    .....cde.............
    .....bcde.ee......ee.
    .....bcdde.cde...cde.
    ....33bcdd4cdd4c4dde.
    ....33bccddeeeeeedde.
    ....33abckddeeeeeede.
    ...2334aabcckddkddkde
    ...23344aaabbccccdddd
    ..223444422aaaabbbcc.
    ..2344444432kkkkaaaab
    ..23344444432skkGGkk.
    ..223444444432sttkkk.
    ...22344444443tttuvvw
    ....2233444344555uvww
    .....222344345555555.
    .......2233455545555.
    .........23345554555.
    ..........2334555455.
    ...........233455455.
    ............23345545.
    .............2334555.
    ..............233455.
    ...............2345..`, HP, [6, 14]),
};
// ---- his shoulder: three ribs of bone come over it from the back and close on his arm, the cloth showing between them
export const RIBS = mk(`
    .e................
    .de..e............
    ..de.de...........
    ..cddcdeeee.......
    .bccddddddeee.....
    .abcc..bbccdee....
    ..bd......bcde....
    ..cdeeee...bcd....
    .bccdddeeee.bc....
    .abcc.bbccde......
    ..bd.....bcde.....
    ..cdeee...bcd.....
    ..bccddeee.b......
    ..abb.bccde.......
    ........bcd.......
    .........b........`, HP, [5, 6]);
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
  open: mk(`
    .......4.
    ..4..445.
    ..344544.
    .23444555
    2344443..
    .2333.45.
    ..12.....`, HD, [1, 3]),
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
export const IDLE = { hip: [0, 32.4], lean: 7, curl: 13, head: 'level', an: [11.4, 28], nh: 'rest', st: 180, af: [25, 34.6], fn: [5, 0, 0], ff: [-4, 0, 0], sa: 0, cape: [-26, -24, -20, -17], sw: 0, tw: 0, glow: 1 };
// ---- his light on the ground: a flat pool, hard-edged, its heart where the staff stands in it
export function pool(L, x, y, w) { for (const [k, h, c] of [[1, 2.6, 1], [0.86, 2.2, 2], [0.62, 1.7, 3], [0.4, 1.2, 4], [0.2, 0.7, 5]]) for (let i = -Math.ceil(w); i <= w; i++) for (let j = -3; j <= 3; j++) if (((i + 0.5) / (w * k)) ** 2 + (j / h) ** 2 <= 1) L.px(R(x + i), R(y - 3 + j), SOUL[c]); }
const DUST = [PH.ash[1], PH.ash[2], PH.ash[3]];
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, cp, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], tw = p.tw, u = dir(p.st), hf = P([p.af[0], -p.af[1]]), foot = add(hf, u, -GRIP), top = add(foot, u, SN);
  if (p.two) { const h2 = add(foot, u, p.two); Object.assign(aN, rig({ ...p, an: [h2[0] - ox, oy - h2[1]] }, P).aN); }
  // the cape: over the round of his back and down behind him, broad at the hem, a thin pale edge along it
  lay(st, (L) => shape(L, cp, [[1, 0], [-5.8, 0.6], [-8.6, 6], [-9.4, 13], [-10.4, 22], [-12.4, 34.4, 1], [-9.4, 35.4], [-6, 34.6], [-2.4, 36], [1, 35.4, 1], [2, 18]], CAPE, 2, {
    planes: [[1, [[-10.6, 16], [-9.4, 16], [-10, 26], [-11, 36], [-14, 36]]], [3, [[-8.8, 4], [-6.8, 3], [-8, 14], [-8.6, 24], [-9.4, 36], [-11, 36], [-9.8, 22], [-9, 12]]], [1, [[-5.4, 9], [-4.4, 8], [-5.6, 20], [-5.4, 37], [-8, 37], [-7, 22]]], [0, [[-3, 6], [2, 6], [2, 37], [-2.6, 37], [-2, 20]]]],
    lines: [[1, [[-12.4, 32.4], [-9.4, 33.4], [-6, 32.6], [-2.4, 34], [1, 33.4]]], [4, [[-12.8, 33.6], [-9.4, 34.6], [-6, 33.8]], BONE], [3, [[-6, 33.8], [-2.4, 35.2], [1, 34.6]], BONE]], top: 1, back: 0, under: 0, front: 0 }));
  const SL = { trim: [ROBE, 5], skin: SKIN, in: 0 };
  lay(st, (L) => sleeve(L, aF, down(ROBE, 1), 3, { ...SL, trim: [ROBE, 4] }), { sep: INK });
  lay(st, (L) => { staff(L, foot, p.st); stamp(L, SKULL[p.glow], top); }, { sep: INK }); lay(st, (L) => stamp(L, HAND.grip, hf), { sep: INK });
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK }); lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the robe: the far half turned to the light, the near half in folds of unlike width, the pale band where they meet
  lay(st, (L) => {
    shape(L, sk, [[1, 2, 1], [5.6, 2, 1], [7.6, -8], [8.4, -18], [8.8, -27.6, 1], [5, -28, 1], [1, -27, 1]], ROBE, 3, { planes: [[4, [[4.6, 3], [7, 2], [8.4, -8], [9.6, -18], [10, -29], [7.2, -29], [7, -12]]], [2, [[2, -12], [6.2, -13], [6.6, -29], [2, -29]]]], top: 0, front: 1, under: -1, back: 0 });
    shape(L, sk, [[-6, 2.4, 1], [3.4, 2.4, 1], [3.8, -9], [4.2, -27, 1], [0.6, -28], [-4, -27.2], [-8, -28, 1], [-7, -13]], ROBE, 3, { planes: [[2, [[-7, 3], [-4.2, 3], [-4.8, -8], [-4.4, -18], [-5.4, -29], [-11, -29]]], [1, [[-6.8, -8], [-5.8, -8], [-6.4, -29], [-10, -29]]], [4, [[-3.4, 1.6], [-0.8, 1.8], [-1.8, -8], [-3, -19], [-4, -17], [-3.6, -6]]], [2, [[-0.2, -6], [0.6, -6], [1, -16], [1.6, -29], [-2.6, -29], [-1, -17]]], [1, [[0, -13], [0.5, -13], [0.6, -29], [-1.4, -29]]]], lines: [[1, [[-9, -27.4], [-4, -26.6], [0.6, -27.4], [5, -26.4]]]], top: 0, front: 0, under: 0 });
    shape(L, sk, [[2.8, 2, 1], [5.4, 2, 1], [6.2, -9], [6.8, -24, 1], [3.8, -24, 1], [3.6, -9]], BONE, 4, { planes: [[3, [[2.4, 2], [3.6, 2], [4.5, -10], [4.9, -25], [3.6, -25], [3.2, -9]]]], lines: [[1, [[3.8, -23.8], [6.8, -23.8]]], [2, [[4, -22], [6.6, -22]]]], top: 0, front: 1, under: 0, back: -1, sharp: 1 });
  }, { sep: INK });
  // the breast, the band going up it; the belt and its clasp; a jar hung from it
  lay(st, (L) => shape(L, m, [[-5.4, 13], [0, 14.6], [5.4, 13], [7, 9], [6.6, 5], [6, 1, 1], [-5.8, 1, 1], [-6.4, 7]], ROBE, 3, { planes: [[2, [[-8, 15], [-2.4, 15], [-2.8, 0], [-8, 0]]], [4, [[5, 13], [7.6, 9], [7, 0], [5.4, 0], [5.6, 7]]], [4, [[2.6, 14], [5.2, 13], [5.2, 0], [2.8, 0]], BONE], [3, [[2.2, 14], [3.4, 14], [3.6, 0], [2.4, 0]], BONE]] }), { sep: INK });
  lay(st, (L) => { shape(L, m, [[-6, 3, 1], [6.6, 2.6, 1], [6.8, -0.4, 1], [-6, 0, 1]], BELT, 3, { sharp: 1, top: 1, under: -1 }); const b = m(4, 1.2), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 4, BONE[4]); L.hline(x, x + 3, y, BONE[5]); L.hline(x, x + 3, y + 3, BONE[2]); L.rect(x + 1, y + 1, 2, 2, BELT[1]); }, { sep: INK });
  if (!p.jarOff) lay(st, (L) => stamp(L, JAR, m(-3.2, -0.6)), { sep: INK });
  // the cape's neck, rolled over both shoulders
  lay(st, (L) => shape(L, m, [[-3.6, 15], [-1, 16.2], [3.6, 15.6], [6.8, 12.8], [7.8, 9.4, 1], [4.4, 10], [0.4, 8.2], [-4, 6.4], [-9.2, 5.6, 1], [-9, 9], [-7.4, 12.4]], ROBE, 3, { planes: [[4, [[-4, 15.4], [2, 16.4], [6.6, 13.2], [3, 12.4], [-2, 13], [-7, 12]]], [2, [[-9.6, 8], [-4, 8.6], [1, 10], [5, 11.4], [8, 10], [4, 9], [-4, 5]]]], top: 1, back: -1, under: -1 }), { sep: INK });
  face(st, HEAD[p.head], g.nk, { sep: INK });
  lay(st, (L) => sleeve(L, aN, ROBE, 3, SL), { sep: INK }); lay(st, (L) => stamp(L, HAND[p.two ? 'grip' : p.nh], aN.wr), { sep: INK });
  lay(st, (L) => stamp(L, RIBS, m(-3.2 + tw, 11.4)), { sep: INK });
  if (p.rise) lay(st, (L) => { for (const [x, y, n] of p.rise) { const q = P([x, -y]), X = R(q[0]), Y = R(q[1]); L.rect(X, Y - n, 1, n, SOUL[3]); L.rect(X - 1, Y, 2, 2, SOUL[4]); L.px(X, Y + 2, SOUL[2]); } });
  const GL = new Set(SOUL.slice(2));
  return finish(st, { foot: 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => GL.has(c), tip: W(top), anch: {}, air: p.pool || p.dust ? (L) => { if (p.pool) { const e = add(foot, u, (oy - foot[1]) / (u[1] || -1)); pool(L, e[0], oy, p.pool); } for (const [x, r] of p.dust || []) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
export const POSES = {
  IDLE: {},
  // the staff driven in, both hands on it, all of him over it: held
  TELL: { hip: [-3, 22.4], lean: 27, curl: 15, head: 'down', af: [30.4, 27], st: 171, two: 26, fn: [12, 0, 0], ff: [-14, 0, 26], cape: [-40, -40, -39, -41], glow: 2, pool: 19, rise: [[38, 15, 3], [45, 7, 2]] },
};
