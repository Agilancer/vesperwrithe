// The Bone Bowman, remade: a dead forester, his head wound in green to the sockets with one slit left to aim through, a quiver of
// red hide at his back, a pouch on his belt, and a yew bow as tall as his chest.
import { BONE, DIM, cage, plate, pelvis, spine, legOn, armOn, hands, rig, lay, face, stamp, tube, rag, strand, shape, puff, onFloor, struckBox, finish, add, sub, dir, len, lerp, clamp, R, INK, PAL, at, down, mk, key, bakeClips, heads, quarter, missile } from './_skeleton.mjs';
import { k, stride, springs } from '../thieves/_thieves.mjs';
export const K = { w: 7, h: 48 };
const { PHOBOS: PH, ENV, HERO, FOLK } = PAL, GREEN = PH.forest, WOOD = ENV.wood, STEEL = HERO.steel, HIDE = FOLK.apron, CORD = PH.bone;
const HAND = hands(), FHAND = hands(DIM), FLUNG = quarter(HAND.hang, 1);   // (flung: open behind him, as the string leaves it)
const HP = { k: INK, y: ENV.moon[2], Y: ENV.flame[4], ...key({ abcdef: [GREEN, 0], 12345: [BONE, 1] }) };
const WOUND = `
  .....deeed....
  ...cdeefffed..
  ..cddeefffeed.
  .abbbbdeeeeedd
  .bcdeebbbbdddd
  abccddeeffbbbb
  aabbccdeeeefed
  bcdddbkkkkkkc.
  bccddckkkyYYc.
  abbcdck2332kb.
  .aabbbdeeedd..
  ..abccbbbbc...
  ...aabcddd....
  .....aabb.....`, UNLIT = heads(WOUND, { ...HP, 2: INK, 3: INK }, [5, 12]), HEAD = { ...heads(WOUND, HP, [5, 12]), out: UNLIT.out, shut: UNLIT.shut, slump: UNLIT.slump };   // (the light out: a plain dark slit)
// the head as it lies: rolled back on the floor, its turns along it, nothing alight in the slit
const LAIN = mk(`
  .....ddeeedd..
  ...cdeefffbbd.
  ..cdebbbbbeeed
  .bbbbdeefdkkkd
  .cddeedkkkkk2c
  bcddeekkk232dc
  bbbbbcdddeebbc
  abcdddeebbbbdc
  abccbbbbbdddc.
  .abbbccdddcb..
  ...aaabbbbb...`, HP, [15, 6]);
export const IDLE = { hip: [-1, 26.4], lean: 6, curl: 9, head: 'level', an: [7, 27], af: [17, 27], fn: [4, 0, 0], ff: [-8, 0, 0], tw: 0, bow: 14, draw: 0.35, arrow: 1, cant: 1, tails: [[-30, -26, -20, -14]] };
export const TELL = { hip: [-3, 27.4], lean: -5, curl: 4, head: 'level', hx: 0.6, an: [2.6, 43], en: [-8.4, 45.4], sn: [-1, 0], af: [22, 42.4], bf: 1, fn: [8, 0, 0], ff: [-10, 0, 0], tw: -1.2, bow: 1, draw: 1, arrow: 1, tails: [[-22, -20, -16, -10]] };
export const POSES = { IDLE, TELL };
// the bow about its grip c, its belly toward the man; a: degrees the head of it leans forward; nock: where the string is held; cant: how
// much of its height is seen when he lays it over; hum: px the string stands out as it is let go; fan: more shafts beside the first
const LONG = 25;   // px of an arrow, nock to point, on the string and in the air
function shaft(L, n, tip, red = 1) {
  const w = sub(tip, n), l = len(w) || 1, u = [w[0] / l, w[1] / l], v = [-u[1], u[0]], q = (s, t = 0) => { const e = add(add(n, u, s), v, t); return [Math.floor(e[0]), Math.floor(e[1])]; };
  L.line(...q(0), ...q(l - 2), WOOD[5]); if (red) for (let s = 1; s < 6; s++) { L.px(...q(s, -1), PH.blood[4]); L.px(...q(s, 1), PH.blood[3]); }
  for (let s = -3; s < 3; s++) { const h = s < -1 ? 1 : s < 1 ? 1 : 0; for (let t = -h; t <= h; t++) L.px(...q(l + s, t), STEEL[t < 0 ? 4 : t ? 2 : 3]); }
}
function bow(L, c, a, nock, arrow, pull, cant = 1, hum = 0, fan = 0) {
  const u = dir(180 - a), f = [-u[1], u[0]], pt = (s, t) => [c[0] + u[0] * s + f[0] * t, c[1] + u[1] * s + f[1] * t], bend = 1 + 0.7 * pull, H = (16.4 - 1.4 * pull) * cant;
  const limb = (sg) => { for (let i = 0; i <= 60; i++) { const s = (i / 60) * H, t = -bend * 5 * Math.pow(s / H, 2) + (s > H - 2.4 ? (s - H + 2.4) * 0.9 : 0), q = pt(sg * s, t), thick = s < H * 0.72 ? 2 : 1; L.rect(Math.floor(q[0]), Math.floor(q[1]), thick, thick, WOOD[s > H - 2 ? 2 : sg > 0 ? 5 : 4]); if (thick > 1) L.px(Math.floor(q[0]), Math.floor(q[1]) + 1, WOOD[3]); } };
  const e = [pt(H, -bend * 5 + 2), pt(-H, -bend * 5 + 2)], n = nock || pt(0, -bend * 5 + 1.4 + hum);
  for (const q of e) L.line(R(q[0]), Math.floor(q[1]), R(n[0]), Math.floor(n[1]), CORD[4]);
  limb(1); limb(-1); for (let s = -2; s <= 2; s++) { const q = pt(s, 0); L.rect(Math.floor(q[0]) - 1, Math.floor(q[1]), 3, 1, HIDE[s === 2 ? 4 : 2]); }
  if (arrow) { const w = sub(c, n), l = len(w) || 1, an = Math.atan2(w[1], w[0]), v = [-w[1] / l, w[0] / l]; for (const d of fan ? [-fan, fan, 0] : [0]) { const r = an + (d * Math.PI) / 180, o = add(n, v, Math.sign(d) * 2); shaft(L, o, [o[0] + Math.cos(r) * LONG, o[1] + Math.sin(r) * LONG], !d); } }
}
// both hands on the stave: the near one is ten px down it from the far
const wood = (p, w) => { const u = dir(180 - p.bow), v = [-u[1], u[0]], s = -p.both, t = -5 * Math.pow(s / 16.4, 2); return [w[0] + 2.4 + u[0] * s + v[0] * t - 1.4, -(w[1] + u[1] * s + v[1] * t)]; };
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P; if (p.both) p.an = wood(p, rig(p).aF.wr);
  const g = rig(p, P), { m, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, t = p.tails, grip = add(aF.wr, [2.4, 0]), nock = p.arrow || p.str ? add(aN.wr, [2.6, 0]) : null;
  const tail = (root, angs, l, w, folds, ends) => lay(st, (L) => { const q = onFloor(st, strand(root, angs, l)); rag(L, q, q.map((_, i) => w * [0.8, 1, 1, 0.8, 0.5][i]), GREEN, folds, ends); }, { sep: INK });
  // (dead: it lies under his shoulders with its mouth out past his head, and the shafts have slid from it)
  if (p.spill) lay(st, (L) => { for (const [x, y, d] of [[-77, 5.4, 84], [-72, 1.6, 91], [-81, 2.6, 88]]) { const n = P([x, -y - p.spill]), u = dir(d); shaft(L, n, add(n, u, LONG)); } tube(L, P([-61, -3.4 - p.spill * 0.4]), P([-36, -3]), [[0, 3.2, 3.2], [0.1, 2.8, 2.8], [1, 2.6, 2.6]], PH.ember, 2, { cap0: 0.4, cap1: 1, mark: ({ s }) => (s < 0.1 ? [HIDE, 3] : 0) }); }, { sep: INK });
  // the quiver, aslant behind the shoulder, and the fletchings over it
  if (!p.spill) lay(st, (L) => { const a = m(-10.4, 18.6), b = m(-5.4, 5.8); for (const [x, y, c] of [[-4, 6.4, 0], [0, 8.6, 1]]) { const q = add(a, [x, -y]), X = R(q[0]), Y = R(q[1]); L.px(X, Y, PH.blood[4]); L.rect(X - 1, Y + 1, 1, 4, PH.blood[2]); L.rect(X + 1, Y + 1, 1, 4, PH.blood[c ? 4 : 3]); L.rect(X, Y + 1, 1, 9, CORD[c ? 4 : 3]); } tube(L, a, b, [[0, 3.4, 3.2], [0.12, 3, 2.9], [1, 2.3, 2.3]], PH.ember, 2, { cap0: 0.4, cap1: 1.4, mark: ({ s }) => (s < 0.12 || (s > 0.6 && s < 0.7) ? [HIDE, 3] : 0) }); }, { sep: INK });
  if (!p.hq) tail(add(g.nape, [0, -1]), t[0], 3.6, 2.6, '1223', [0.8, 1, 0.9, 0.7]);
  lay(st, (L) => armOn(L, aF, DIM), { sep: INK });
  lay(st, (L) => legOn(L, g.lF, DIM), { sep: INK });
  lay(st, (L) => { spine(L, m, 2, 9); pelvis(L, m); }, { sep: INK });
  lay(st, (L) => legOn(L, g.lN), { sep: INK });
  lay(st, (L) => { spine(L, m, 17, 21, -0.6); cage(L, m); const a = m(-6, 18.6), b = m(5, 7); tube(L, a, b, [[0, 1.2, 1.2], [1, 1.2, 1.2]], HIDE, 3, { cap0: 0, cap1: 0 }); }, { sep: INK });
  // the belt, the pouch
  lay(st, (L) => { shape(L, m, [[-5.8, 6, 1], [5.6, 5.2, 1], [5.6, 2.8, 1], [-5.8, 3.4, 1]], HIDE, 2, { sharp: 1, top: 1, under: -1, back: -1 }); shape(L, m, [[-6.4, 4.8], [-1.4, 4.8], [-0.8, 1], [-2.4, -1.6], [-5.6, -1.4], [-7, 1.4]], HIDE, 3, { planes: [[2, [[-8, 5], [-4.8, 5], [-4.8, -3], [-8, -3]]]], lines: [[1, [[-6.4, 2.4], [-1.2, 2.2]]]], top: 1, under: -1, back: -1 }); const q = m(-3, 2); L.rect(R(q[0]) - 1, R(q[1]), 2, 2, ENV.gold[3]); }, { sep: INK });
  lay(st, (L) => shape(L, m, [[-3.4, 17.4], [-3, 20.4], [1.6, 21.6], [5.4, 20.2], [5.8, 17.8], [2.6, 16.4], [-0.6, 16]], GREEN, 3, { planes: [[2, [[-5, 21], [-1, 21], [-1, 15], [-5, 15]]], [4, [[1, 22], [6, 20.6], [5, 19], [1.6, 20]]]], lines: [[1, [[-1.6, 19], [4.6, 17.6]]]], top: 1, under: -1, back: -1 }), { sep: INK });
  // the bow is on his far side: raised, its string goes behind his head and never over the slit
  const stave = () => { if (p.lost) lay(st, (L) => bow(L, P([p.lost[0], -p.lost[1]]), p.lost[2], null, 0, 0), { sep: INK, cast: 0 }); else lay(st, (L) => bow(L, grip, p.bow, nock, p.arrow, p.draw, p.cant, p.hum, p.fan), { sep: INK, cast: 0 }); };
  if (p.behind) stave();
  // the cloth is tied off behind: a knot, and its two ends down his neck (dead: one of them out along the floor)
  if (p.hq) { const q = [g.nk[0], Math.min(g.nk[1], oy - 5)]; lay(st, (L) => { const e = onFloor(st, strand(add(q, [-12, 2]), [-40, -76, -90, -90], 2.4)); rag(L, e, [1, 1, 1, 0.9, 0.7], GREEN, '43', [1]); }, { sep: INK }); lay(st, (L) => stamp(L, LAIN, q), { sep: INK }); }
  else { const q = add(g.nk, [-5.4, -4.4]), w = t[0]; lay(st, (L) => { for (const [d, n, l, f] of [[-16, 3, 2.4, '232'], [10, 2, 2.6, '343']]) { const e = onFloor(st, strand(q, Array.from({ length: n }, (_, i) => w[Math.min(3, i)] + d * (1 - i * 0.3)), l)); rag(L, e, e.map((_, i) => 1.2 - i * 0.12), GREEN, f, [1]); } }, { sep: INK });
    face(st, HEAD[p.head], g.nk, { sep: INK }); lay(st, (L) => { const X = R(q[0]) - 1, Y = R(q[1]) - 1; L.rect(X, Y, 3, 3, GREEN[3]); L.rect(X + 1, Y, 2, 1, GREEN[4]); L.rect(X, Y + 2, 3, 1, GREEN[2]); L.px(X + 1, Y + 1, GREEN[1]); }, { sep: INK }); }
  if (!p.behind) stave();
  lay(st, (L) => stamp(L, FHAND[p.fh || 'grip'], aF.wr), { sep: INK });
  lay(st, (L) => armOn(L, aN), { sep: INK });
  lay(st, (L) => plate(L, add(aN.sh, [-0.6, 0]), g.tilt + (p.pl || 0)), { sep: INK });
  lay(st, (L) => stamp(L, p.nh === 'flung' ? FLUNG : HAND[p.nh || (p.arrow || p.str ? 'grip' : 'hang')], aN.wr), { sep: INK });
  return finish(st, { foot: 60, bright: 99, body: struckBox(K, st, g, HEAD[p.head]), keep: (c) => STEEL.slice(2).includes(c) || BONE.slice(4).includes(c), hold: (c) => BONE.includes(c), tip: [R(grip[0] - ox) + 8, R(grip[1] - oy)], air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, [ENV.stone[4], ENV.stone[5], ENV.stone[6]]); } : 0 });
}
// ---- what he does
const hung = springs(rig, IDLE, [{ at: 'nape', rest: IDLE.tails[0], k: 0.16, g: 0.17, c: 0.24, l: 9, f: -0.4 }]);
const UP = { hip: [-4, 27], lean: -17, curl: -2, head: 'up', an: [-4.6, 45.4], en: [-13, 40.6], sn: [-1, 0], af: [11.6, 59.6], bf: 1, fn: [9, 0, 0], ff: [-11, 0, 0], tw: -1.2, bow: -42, draw: 1, arrow: 1, behind: 1 };
const KNEEL = { hip: [-6, 14.6], lean: -12, curl: 0, head: 'up', an: [-3.4, 30], en: [-11, 23], sn: [-0.6, -1], af: [7.2, 45], bf: 1, fn: [9, 0, 0], ff: [-19, 0, 74], tw: -1, bow: -44, draw: 1, arrow: 1, cant: 0.94, fan: 15, behind: 1 };
const WARD = { hip: [-5, 21], lean: 0, curl: 13, head: 'down', hx: -2.6, sn: [1.6, 0], bn: 1, af: [19, 37], bf: 1, fn: [7, 0, 0], ff: [-14, 0, 0], tw: 2.4, bow: 7, both: 10, draw: 0, arrow: 0, nh: 'grip' };
const NONE = { arrow: 0, draw: 0 };
export const TABLE = {
  // an arrow always on the string, low; his head turns after a sound
  idle: { loop: 1, keys: hung([k(12, {}), k(8, { hip: [-1, 26], curl: 9.8, an: [7, 26.6], af: [17, 26.6] }), k(8, { hip: [-1.2, 25.8], curl: 10.2, an: [7, 26.4], af: [17, 26.4], head: 'down', bow: 15 }), k(12, { hip: [-1.2, 26], curl: 10, an: [7, 26.6], af: [17, 26.6], head: 'down', bow: 15 }), k(7, { hip: [-1, 26.4], an: [7, 27.2], af: [17, 27.2] }), k(6, { hip: [-1, 26.6], an: [7, 27.4], af: [17, 27.4] })], true) },
  walk: { loop: 1, speed: 0.5, keys: hung(stride(6, 3, 1.4, -2.2, 1, (j, a, b) => ({ hip: [-0.6 + b * 0.4, 26 + [0, -0.8, 0.6, 1.1][j % 4]], lean: 8 + [0, 2, 0, -1.4][j % 4], curl: 8.6 + a, head: j % 4 === 1 ? 'down' : 'level', tw: -b * 1.4, an: [7 - b * 0.8, 27 + a * 0.5], af: [17 - b * 0.8, 27 + a * 0.5], bow: 14 + a * 1.6 })), true) },
  // up, to the cheek, held; loosed flat
  shoot: { tell: [3, 'glint', 16], ev: { 4: 'arrow' }, pt: { 4: [30, -43] }, keys: hung([
    k(5, { hip: [-2, 26.6], lean: 2, curl: 7, an: [7, 34], af: [19, 34.6], fn: [6, 2, -8], ff: [-10, 0, 0], bow: 7, draw: 0.4 }), k(5, { hip: [-2.4, 27], lean: -2, curl: 5, an: [8.4, 41], af: [21.4, 41], fn: [8, 0, 0], ff: [-10, 0, 0], tw: -0.6, bow: 2, draw: 0.5 }),
    k(6, { ...TELL, an: [5, 43], en: [-5.6, 45], draw: 0.75 }), k(16, { ...TELL, an: [1.6, 43], en: [-9.4, 45.4] }),
    k(2, { ...TELL, ...NONE, hip: [-3.6, 27.4], lean: -7, an: [-25.4, 43], en: [-17, 37.4], af: [22.4, 42.6], hum: 3, nh: 'flung' }), k(8, { ...TELL, ...NONE, an: [-25, 40], en: [-16.6, 36], hum: 0, nh: 'flung' }),
    k(8, { hip: [-2, 26.8], lean: 0, curl: 6, an: [-9.4, 47.6], en: [-14, 40], bn: -1, af: [19, 33], fn: [6, 0, 0], ff: [-10, 0, 0], tw: -0.6, bow: 10, ...NONE, nh: 'grip' }), k(5, { hip: [-1.4, 26.4], lean: 4, an: [6, 32], af: [17, 28], fn: [5, 1.6, -6], ff: [-9, 0, 0], bow: 14, draw: 0.2 }),
  ]) },
  // leaning right back, the point at the vault: over whatever stands between
  lob: { tell: [3, 'glint', 18], ev: { 4: 'high' }, pt: { 4: [22, -66] }, keys: hung([
    k(5, { hip: [-2, 26.4], lean: -2, curl: 6, an: [6, 36], af: [18, 38], fn: [6, 2, -8], ff: [-10, 0, 0], bow: -8, draw: 0.4 }), k(5, { ...UP, hip: [-3, 26.8], lean: -9, an: [2, 47], en: [-6, 41], af: [14.4, 55], bow: -28, draw: 0.5 }),
    k(6, { ...UP, an: [-2.4, 47.4], en: [-10.6, 42.6], draw: 0.75 }), k(18, UP), k(2, { ...UP, ...NONE, an: [-30, 38.6], en: [-22, 33.6], hum: 3, nh: 'flung' }), k(8, { ...UP, ...NONE, an: [-29.6, 35.6], en: [-21.6, 32.4], nh: 'flung' }),
    k(8, { hip: [-2, 26.8], lean: -3, curl: 6, an: [-9.8, 47], en: [-14.4, 39.6], af: [18, 36], fn: [6, 0, 0], ff: [-10, 0, 0], tw: -0.6, bow: 4, ...NONE, nh: 'grip' }), k(5, { hip: [-1.4, 26.4], lean: 4, an: [6, 32], af: [17, 28], fn: [5, 1.6, -6], ff: [-9, 0, 0], bow: 14, draw: 0.2 }),
  ]) },
  // on one knee with the bow laid over and three shafts on the one string, held; they come down before you, on you and behind you
  rain: { tell: [2, 'glint', 26], ev: { 0: 'knees', 4: 'rain' }, pt: { 4: [18, -56] }, keys: hung([
    k(6, { hip: [-4, 18.6], lean: 6, curl: 10, head: 'down', an: [5, 23], af: [15, 25], fn: [8, 0, 0], ff: [-16, 0, 40], bow: 10, draw: 0.3, fan: 4 }), k(7, { ...KNEEL, lean: -4, an: [0, 30], en: [-8.4, 25.4], af: [9.6, 40], bow: -30, draw: 0.5, cant: 0.97, fan: 9 }),
    k(14, KNEEL), k(12, { ...KNEEL, hip: [-6.6, 14.2], lean: -14, an: [-4.6, 29.2], en: [-12.2, 22.2] }), k(2, { ...KNEEL, ...NONE, an: [-30, 29], en: [-22.4, 23.6], hum: 3, nh: 'flung' }), k(10, { ...KNEEL, ...NONE, an: [-30, 26], en: [-22.4, 22], nh: 'flung' }),
    k(9, { hip: [-5, 18], lean: 2, curl: 8, head: 'level', an: [0, 22], af: [14, 30], fn: [8, 0, 0], ff: [-17, 0, 44], bow: 6, ...NONE }), k(6, { hip: [-2.4, 24], lean: 5, an: [5, 27], af: [16, 27], fn: [6, 1.6, -6], ff: [-10, 0, 0], bow: 12, draw: 0.2 }),
  ]) },
  // the stave held up before him in both hands: it will turn a light blow
  guard: { keys: hung([k(4, { ...WARD, hip: [-3, 23.6], af: [17, 33], bow: 12, hx: -1 }), k(20, WARD), k(16, { ...WARD, hip: [-5.6, 20.4], af: [18.6, 36.2] }), k(6, { ...WARD, hip: [-2, 25], lean: 3, head: 'level', hx: 0, af: [17, 30], bow: 12 })]) },
  jolt: { keys: hung([k(3, { ...WARD, hip: [-9, 21], lean: -11, head: 'shut', hx: 0, af: [7.6, 38.6], bow: -4, fn: [5, 2, -12] }), k(5, { ...WARD, hip: [-8, 20.8], lean: -6, hx: -1, af: [12, 38], bow: 2 }), k(6, { ...WARD, hip: [-6, 21] })]) },
  hurt: { keys: hung([k(3, { hip: [-6, 25.6], lean: -14, curl: -4, head: 'shut', an: [3, 34], af: [14, 36], fn: [2, 3, -16], ff: [-13, 0, 0], tw: -1.4, bow: 30, ...NONE }), k(6, { hip: [-6, 23.4], lean: 8, curl: 15, head: 'slump', an: [4, 20], af: [14, 23], fn: [0, 0, 0], ff: [-13, 0, 0], tw: 0.4, bow: 34, ...NONE }), k(6, { hip: [-3, 25], lean: 8, curl: 12, head: 'down', an: [5, 23], af: [16, 25], fn: [2, 0, 0], ff: [-11, 0, 0], bow: 22, ...NONE })]) },
  jump: { keys: hung([k(6, { hip: [-2, 19.6], lean: 22, curl: 16, head: 'down', an: [8, 17], af: [18, 18], fn: [4, 0, 0], ff: [-10, 0, 16], bow: 26 }), k(6, { hip: [-1, 31], lean: 2, curl: 2, head: 'up', an: [6, 35], af: [16, 38], fn: [3, 10, 20], ff: [-10, 4, 46], bow: 6 }), k(6, { hip: [-1, 31], lean: 6, curl: 8, head: 'down', an: [7, 35], af: [17, 35], fn: [6, 7, -8], ff: [-8, 10, 12], bow: 14 })]) },
  land: { keys: hung([k(4, { hip: [-2, 18], lean: 26, curl: 18, head: 'down', an: [8, 14], af: [18, 15], fn: [5, 0, 0], ff: [-11, 0, 20], bow: 30, dust: [[-20, 3], [20, 3]] }), k(6, { hip: [-1.4, 23.4], lean: 13, curl: 13, an: [7, 22], af: [17, 22], bow: 20 })]) },
  // the bow goes out of his hand, his heels go from under him, and he lies as he fell with the shafts spilt by him
  death: { ev: { 3: 'thud', 4: 'rattle' }, keys: hung([
    k(4, { hip: [-6, 25.6], lean: -14, curl: -4, head: 'shut', an: [3, 34], af: [14, 38], fn: [2, 3, -16], ff: [-13, 0, 0], tw: -1.4, bow: 20, ...NONE }),
    k(6, { hip: [-10, 23.4], lean: -26, curl: -8, head: 'shut', an: [-2, 44], bn: -1, af: [9, 46], bf: -1, fh: 'hang', fn: [2, 5, -34], ff: [-15, 0, 0], ...NONE, lost: [24, 26, 30] }),
    k(4, { hip: [-14, 14.6], lean: -56, curl: -4, head: 'shut', an: [-13, 36], bn: -1, af: [-6, 38], bf: -1, fh: 'hang', fn: [4, 6, -40], ff: [-5, 1, -20], ...NONE, lost: [31, 12, 62] }),
    k(4, { hip: [-17, 5.6], lean: -84, curl: 0, head: 'out', hq: 3, an: [-24, 13], bn: 1, af: [-30, 14], bf: 1, fh: 'hang', fn: [6, 4, -60], ff: [2, 7, -66], ...NONE, lost: [38, 4, 90], spill: 2.4, dust: [[-46, 4], [-14, 3.6]], tails: [[-96, -92, -90, -90]] }),
    k(5, { hip: [-17, 5], lean: -88, curl: 0, head: 'out', hq: 3, an: [-20, 5], bn: 1, af: [-24, 6], bf: 1, fh: 'hang', fn: [8, 0, -80], ff: [4, 1.4, -76], ...NONE, lost: [38, 5.4, 84], spill: 0.6, tails: [[-94, -90, -90, -90]] }),
    k(46, { hip: [-17, 4.4], lean: -89, curl: 0, head: 'out', hq: 3, an: [-19.4, 3.6], bn: 1, af: [-24, 4.4], bf: 1, fh: 'hang', fn: [9, 0, -84], ff: [5, 0.6, -80], ...NONE, lost: [38, 3.6, 90], spill: 0.01, tails: [[-92, -90, -90, -90]] }),
  ]) },
};
TABLE.back = { loop: 1, keys: [4, 3, 2, 1, 0, 7, 6, 5].map((j) => ({ dur: 4, p: { ...TABLE.walk.keys[j].p, lean: 2 } })) };
for (const c of Object.values(TABLE)) if (c.tell && !c.tell[3]) { const p = { ...IDLE, ...c.keys[c.tell[0]].p }, a = add([p.an[0] + 2.6, -p.an[1]], dir(90), 0), g = rig(p), w = sub(add(g.aF.wr, [2.4, 0]), a), l = len(w), q = add(a, [w[0] / l, w[1] / l], LONG - 2); c.tell = [...c.tell.slice(0, 3), [R(q[0]), R(q[1]), 1, 1]]; }
// an arrow on its way, at sixteen angles, by its middle
const ARROW = missile(16, (L, c, a) => { const u = dir(a); shaft(L, add(c, u, -LONG / 2), add(c, u, LONG / 2)); });
export const bakeKind = () => ({ clips: bakeClips(K, paint, TABLE), shots: { arrow: ARROW } });
