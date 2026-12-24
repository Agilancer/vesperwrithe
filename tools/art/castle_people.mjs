// Those Lord Straker meets inside the castle who are not trying to kill him (src/castlescenes.js): the rival lord and his man, five
// or six who came in for reasons of their own, and Master Pell's household. Each is a spec on the bones of the folk of Bellmourn
// (tools/art/folk_people.mjs), so they are of one make with them and with him. All face right. Look with
//   node tools/art/castle_people.mjs <out.png> [who ...] [clip=idle|talk|...|all] [scale=5]
// Baked by tools/art/packs/castlefolk.mjs into three lazy packs: `rival`, `wanderers`, `household`.
import { clamp, lerp, Img, grid } from './px.mjs';
import { FOLK as F, HERO as H, ARMS as A, ENV as E } from './palette.mjs';
import { B0, G, ANK, peel, mat, solve, surf, drawRings, rimOf, frameOf, drawWrap } from './folk/body.mjs';
import './folk/heads_castle.mjs';
import { IT, stamp, bar, snap } from './folk/props.mjs';
import { held, slung } from './folk/lute.mjs';
import { clip, idle } from './folk/moves.mjs';
import { person as make, M, drape, pin, buttons, words } from './folk_people.mjs';
import { dir, add } from './rig.mjs';

const GOLD = E.gold, IRON = E.iron, WOOD = E.wood, SILV = A.silver, LIN = A.linen, rnd = Math.round;
export const WHO = {};
const person = (id, S) => make(id, S, { into: WHO, free: true });
const way = (a) => dir(snap(a));

// ---------------------------------------------------------------- what they carry
// NOONDAY: Lord Ormolu's sword. White steel drawn out to a needle, a gilt guard like a rising sun, an emerald the size of an egg in the pommel. It has a
// name because it was sold with one. The grip goes through his fist: his fingers are laid over it
IT.noonday = (V, h0, z, o) => { const h = [rnd(h0[0]), rnd(h0[1])], u = way(o.a ?? 0), n = [-u[1], u[0]], k = n[0] * 0.5 - n[1] * 0.8 > 0 ? 1 : -1, gd = add(h, u, 3.2), tip = add(h, u, 36), sh = add(h, u, 25), sq = Math.min(Math.abs(u[0]), Math.abs(u[1])) < 0.1;   // (sq: lying square to the pixels, its point is stepped by hand)
  bar(V, add(h, u, -5), gd, 2, 2, z + 1.1, (s, uu) => (Math.floor(uu / 1.6) & 1 ? A.jade[3] : A.jade[1]));
  V.poly([add(gd, n, 2.3), add(sh, n, 1.7), ...(sq ? [add(add(tip, u, -8), n, 1.6), add(add(tip, u, -5.4), n, 1.5), add(add(tip, u, -5.4), n, 1.1), add(add(tip, u, -2.8), n, 1), add(add(tip, u, -2.8), n, 0.5), add(tip, n, 0.5), add(tip, n, -0.5), add(add(tip, u, -2.8), n, -0.5), add(add(tip, u, -5.4), n, -0.6), add(add(tip, u, -8), n, -1.5)] : [add(tip, n, 0.45), add(tip, n, -0.45)]), add(sh, n, -1.7), add(gd, n, -2.3)], z - 0.2, (x, y) => { const q = [x - gd[0], y - gd[1]], uu = q[0] * u[0] + q[1] * u[1], s = (q[0] * n[0] + q[1] * n[1]) / 2.2; return Math.abs(s) < 0.24 && uu < 14 ? GOLD[4] : s * k > 0 ? A.ivory[4] : uu > 25 ? A.ivory[3] : SILV[3]; }, G.prop);
  bar(V, add(gd, n, -5.6), add(gd, n, 5.6), 2.2, 2.2, z + 1.2, (s, uu) => (uu < 1.8 || uu > 9.4 ? GOLD[3] : GOLD[4])); stamp(V, ['.G.', 'GwG', '.G.'], { G: GOLD[4], w: GOLD[5] }, gd[0], gd[1], z + 1.4, G.prop);
  const pm = add(h, u, -6.6); stamp(V, ['.gg.', 'gJWg', 'gjJg', '.gg.'], { g: GOLD[4], J: A.jade[4], j: A.jade[3], W: A.ivory[4] }, pm[0], pm[1], z + 1.3, G.prop); if (o.fist !== 0) stamp(V, ['HHh', 'hhd'], { H: A.ivory[3], h: A.ivory[2], d: WHT[1] }, h[0], h[1], z + 1.6, G.prop); return tip; };
// a surveyor's board with the sheet pinned on it, and the pencil for it
const BOARD = grid(['LLLLLLLLLLLLLd', 'LkkkkkLLLLLLLd', 'LkLLLkkkkkkLLd', 'LkLLLLLLLLkLLd', 'LkkLkkLLrLkLLd', 'LLLLLkLrrrkLLd', 'LkkkkkLLrLkLLd', 'LkLLLkkkkLkLLd', 'LLLLLLLLLLLLLd', 'dddddddddddddd'], { L: LIN[4], k: WOOD[3], r: A.crimson[3], d: WOOD[3] });
IT.board = (V, h, z, o) => { const x = rnd(h[0] + (o.dx ?? -7)), y = rnd(h[1] + (o.dy ?? -10)); V.sprite(BOARD, x, y, o.z ?? z - 0.8, G.prop); stamp(V, ['HHh', 'hhd'], { H: H.skin[4], h: H.skin[3], d: H.skin[2] }, x + 7.5, y + 9.4, (o.z ?? z) + 0.4, G.small); return null; };   // (his hand is behind it: his fingers come up over the foot of it)
// the map itself, off its board: the ends of it curl, it sags, and it has been folded down the middle in a wet pocket
const MAP = grid(['.pp.........pp', 'pPPp......pPPq', 'pPPPPPpqPPPPPq', '.PkkkkpqPPPPq.', '.PkPPkkkkPPPq.', '.PkkkPpqkPPPq.', '.PPPkPpqkkrPq.', '.PPPkkpqPrrrq.', '.pPPPPpqPPrPq.', '..pppPpqPPqq..', '.....ppqq.....'], { P: F.cream[4], p: F.cream[3], q: F.cream[2], k: WOOD[2], r: A.crimson[3] });
IT.map = (V, h, z, o) => { V.sprite(MAP, rnd(h[0] + (o.dx ?? -1)), rnd(h[1] + (o.dy ?? -6)), z - 0.8, G.prop); return null; };
// a fat book, shut
const TOME = grid(['bbbbbbbbb.', 'bRRRRRRRRb', 'bRGRRRRGRb', 'bRRRRRRRRb', 'dLLLLLLLLd', 'dlllllllld', 'bbbbbbbbbb'], { b: H.leather[1], R: H.leather[4], G: GOLD[3], L: LIN[4], l: LIN[2], d: H.leather[2] });
IT.tome = (V, h, z, o) => { V.sprite(TOME, rnd(h[0] + (o.dx ?? -7)), rnd(h[1] + (o.dy ?? -4)), z - 0.8, G.prop); return null; };
// a psalter, shut on her thumb
const PSALTER = grid(['bRRRRRd', 'bRgggRd', 'bRgRgRL', 'bRgggRL', 'bRRRRRL', 'bRgRgRL', 'bRRRRRd', 'bLLLLLL', '.dddddd'], { b: H.leather[1], R: H.leather[3], g: GOLD[2], L: LIN[4], d: H.leather[2] });
IT.psalter = (V, h, z, o) => { V.sprite(PSALTER, rnd(h[0] + (o.dx ?? -2)), rnd(h[1] + (o.dy ?? -6)), z - 0.8, G.prop); return null; };
IT.pencil = (V, h, z, o) => { const u = way(o.a ?? 150); bar(V, add(h, u, -2), add(h, u, 5), 1.2, 1.2, z + 0.4, () => GOLD[3]); return null; };
// a cow's horn: the mouthpiece at h, down, along, and the bell of it curling UP, bound with brass
IT.horn = (V, h, z, o) => { const x = h[0] + (o.dx ?? 0), y = h[1] + (o.dy ?? 0), P = [[0, 0], [2.4, 3.4], [6.6, 6], [11.4, 5.4], [14.8, 1.8], [16.2, -3]].map((q) => [x + q[0], y + q[1], z + 0.8]);
  V.tube(P, [0.8, 1.25, 1.8, 2.4, 3, 3.7], (q) => (q.q < 0.07 ? GOLD[4] : q.q > 0.88 ? (q.q > 0.95 ? GOLD[4] : GOLD[2]) : q.q > 0.6 && q.q < 0.66 ? GOLD[3] : q.ny < -0.3 ? A.ivory[3] : q.ny < 0.42 ? A.horn[4] : A.horn[2]), G.prop, { flat1: true }); return null; };
// ninety-four keys, or as many as will show: a hoop you could put a dog through, and keys as long as a hand
const HOOP = grid(['...iIIIi...', '..i.....I..', '.i.......I.', 'i.........I', 'i.........I', 'i.........I', '.i.......I.', '..i.....I..', '...iiIII...'], { i: IRON[3], I: IRON[5] });
const KEY = (R, w) => grid(w ? ['.SS.', 'S..s', 'S..s', '.Ss.', '.Ss.', '.Ss.', '.Ssb', '.Ss.', '.Sbb'] : ['.SS.', 'S..s', '.Ss.', '.Ss.', '.Ss.', '.Ss.', '.Sbb', '.Ss.', '.Ssb'], { S: R[1], s: R[0], b: R[0] }), KEYS = [KEY([SILV[1], SILV[3]], 1), KEY([GOLD[2], GOLD[4]], 0), KEY([IRON[3], IRON[5]], 1), KEY([A.copper[2], A.copper[4]], 0), KEY([SILV[1], SILV[2]], 0)];
IT.keys = (V, h, z, o) => { const x = rnd(h[0] - 5), y = rnd(h[1] + (o.dy ?? -2)), sw = o.sw || 0; V.sprite(HOOP, x, y, z - 0.6, G.prop); [[-3, 5, 0], [1, 8, 1], [5, 8, 2], [9, 5, 3]].forEach(([dx, dy, k]) => V.sprite(KEYS[k], x + dx - 1 + sw, y + dy, z - 0.5 + (k & 1) * 0.05, G.prop)); return null; };
// a sack that clinks: somebody's candlestick stands out of it, and the edge of somebody's plate
const SACK = grid(['....g..........', '...gGg.........', '....G...pPp....', '....G..pPWPp...', '...gGg.PPPPp.t.', '..sSGssSpPp.tT.', '.sSSSSSSsssttT.', '.SSSSSSSSsssT..', 'sSSSsSSSSsssd..', 'sSSSSsSSSssddd.', 'sSSSSSSSssssdd.', 'sSSSSSsSsssddd.', 'sSSsSSSssssddd.', '.sSSSSsssssdd..', '.ssSSsssssddd..', '..dsssssdddd...', '...dddddddd....'], { s: A.ash[2], S: A.ash[3], d: A.ash[1], t: A.ash[3], T: A.ash[1], g: GOLD[2], G: GOLD[4], p: SILV[2], P: SILV[3], W: SILV[4] });
IT.sack = (V, h, z, o) => { const x = rnd(h[0] + (o.dx ?? -21)), y = rnd(h[1] + (o.dy ?? -10)); V.sprite(SACK, x, y, o.zz ?? -8, G.back); bar(V, [x + 11.5, y + 5.5], [h[0] + 0.6, h[1] + 0.4], 3.4, 2.6, z - 0.4, (q) => A.ash[q > 0.2 ? 1 : q > -0.4 ? 2 : 3]); stamp(V, ['.s', 'sS', 'Sd'], { s: A.ash[2], S: A.ash[3], d: A.ash[1] }, h[0] + 1.6, h[1] + 2.6, z - 0.3, G.prop); return null; };
// a wood axe that has been used on other things
IT.axe = (V, h, z, o) => { const u = way(o.a ?? 180), n = [-u[1], u[0]], tp = add(h, u, o.len ?? 16), s = o.side ?? 1; bar(V, add(h, u, -(o.butt ?? 9)), tp, 2, 2, z - 0.5, (q) => A.ash[q > 0 ? 3 : 2]);
  const c = add(tp, u, -4), Q = (a, b) => add(add(c, n, a * s), u, b); V.poly([Q(-3.6, 2.4), Q(0, 3), Q(8.2, 5.6), Q(9.8, 0.6), Q(8.8, -8), Q(6.4, -7.4), Q(4, -3.6), Q(0, -3), Q(-3.6, -2.4)], z, (x, y) => { const d = ((x - c[0]) * n[0] + (y - c[1]) * n[1]) * s, e = (x - c[0]) * u[0] + (y - c[1]) * u[1]; return d > 7 ? SILV[4] : d > 5.4 ? SILV[3] : d < -1.2 ? IRON[d < -2.6 ? 5 : 3] : e < -2 ? IRON[3] : d > 3 ? SILV[1] : IRON[4]; }, G.prop); return tp; };
// a spear he has leaned on so long that it has a dip in it where his hands go. A leaf of steel with a rib down it, gone at the edges; a rag tied under it
IT.spear = (V, h, z, o) => { const u = way(180 - (o.a ?? 0)), k = -(h[1] + 1.4) / u[1], bt = [h[0] + u[0] * k, -1.4 - (o.up || 0)], tp = add(h, u, o.len ?? 20), n = [-u[1], u[0]], X = rnd(tp[0]), Y = rnd(tp[1]); bar(V, bt, tp, 2, 2, z - 0.6, (q) => A.ash[q > 0 ? 3 : 1]);
  if (Math.abs(u[0]) < 0.1) V.sprite(grid(['...S...', '...S...', '..SSs..', '..SDs..', '.SSDss.', '.SSDrs.', 'SSSDrrs', 'SSSDsrs', 'RSSDsss', 'RrSDss.', '.rSDss.', '..SDs..', '..iIi..', '..iIi..', '.ccCc..', 'c.cc...'], { S: SILV[4], s: SILV[2], D: SILV[1], R: H.rust[2], r: H.rust[1], i: IRON[3], I: IRON[5], c: A.crimson[1], C: A.crimson[2] }), X - 3, Y - 14, z - 0.3, G.prop);
  else V.poly([add(tp, n, 1.2), add(add(tp, u, 5), n, 3.2), add(tp, u, 14), add(add(tp, u, 5), n, -3.2), add(tp, n, -1.2)], z - 0.4, (x, y) => { const q = (x - tp[0]) * n[0] + (y - tp[1]) * n[1]; return Math.abs(q) < 0.5 ? SILV[1] : q > 0 ? SILV[2] : SILV[4]; }, G.prop); return tp; };
// a gold piece, held up to be seen
IT.coin = (V, h, z, o) => { stamp(V, ['.wg.', 'wGGg', 'gGgd', '.gd.'], { w: GOLD[5], G: GOLD[4], g: GOLD[3], d: GOLD[1] }, h[0] + (o.dx ?? 2), h[1] + (o.dy ?? -4), z + 1, G.prop); return null; };
// a letter
IT.letter = (V, h, z, o) => { stamp(V, ['LLLLLL', 'LkkklL', 'LlkkkL', 'LkklrL', 'llllll'], { L: LIN[4], l: LIN[3], k: WOOD[2], r: A.crimson[3] }, h[0] + (o.dx ?? 3), h[1] + (o.dy ?? -2), z + 0.5, G.prop); return null; };

// a sheet on the knee, half written; and what it is being written with
const SHEET = grid(['....LLLLLLL', '...LkkkkLLl', '..LkkkLLLl.', '.LkkkkkLl..', 'LLLLLLLl...', '.lllllll...'], { L: LIN[4], l: LIN[2], k: LIN[1] });
IT.sheet = (V, h, z, o) => { V.sprite(SHEET, rnd(h[0] + (o.dx ?? -3)), rnd(h[1] + (o.dy ?? -3)), z + 0.6, G.prop); return null; };
IT.quill = (V, h, z, o) => { const u = way(o.a ?? 160); bar(V, add(h, u, -2.4), add(h, u, 11), 1.1, 1.1, z + 0.8, (s, uu) => (uu < 2.4 ? WOOD[2] : A.ivory[2])); V.poly([add(h, u, 3), add(add(h, u, 5), [-u[1], u[0]], 2.4), add(add(h, u, 10.6), [-u[1], u[0]], 1.8), add(h, u, 12.4), add(add(h, u, 9), [u[1], -u[0]], 1), add(h, u, 4)], z + 1, (x, y) => (((x + y) | 0) % 4 === 0 ? A.ivory[2] : A.ivory[4]), G.prop); return null; };

// ---------------------------------------------------------------- LORD PEREGRINE ORMOLU
// The best that can be bought: white enamel over steel, every edge of it gilt, a cape in the house's emerald to the heel with ermine at the neck, a
// falcon on the shoulder. (Ormolu is gilt that is not gold.) He stands as if somebody were painting him, his hand on the hilt so that it is noticed
const WHT = [E.marble[2], E.marble[4], E.marble[5], E.marble[6], E.marble[7]], ENAM = mat(WHT, 2, [0.24, 0.5, 0.78]), CUIR = mat(WHT, 1, [0.1, 0.5, 0.86]), PEA = mat(A.jade, 2), PEAD = mat(A.jade, 1), GAUNT = [A.ivory[0], WHT[1], A.ivory[2], A.ivory[3], A.ivory[4]];
const HIP = (g) => { const q = surf(g, 2, 112, 1.4); return [q[0], q[1], q[2]]; };   // where the scabbard's mouth is
const scab = (V, g) => { const q = HIP(g), a = [q[0] - 1, q[1] + 1.5], b = [q[0] - 17, q[1] + 25.5], z = q[2] + 2.4; bar(V, a, b, 3.4, 2.6, z, (s, uu, l) => (uu > l - 3.4 || uu < 2.4 || (uu > 9 && uu < 10.4) ? GOLD[s > 0 ? 3 : 4] : s > 0.1 ? A.jade[1] : A.jade[3]), G.small); };
const hilt = (V, g, over) => { const q = HIP(g), z = q[2] + (over ? 9 : 3); stamp(V, ['....gg.', '...gJWg', '...gjJg', '...tgg.', '..tT...', 'g.Tt...', 'GGt....', '.GGG...', '...GG..'], { g: GOLD[4], J: A.jade[4], j: A.jade[3], W: A.ivory[4], t: A.jade[1], T: A.jade[3], G: GOLD[4] }, q[0] + 2.4, q[1] - 3.2, z, G.small); if (over) stamp(V, ['.HH', 'HHh', 'hhd', '.d.'], { H: A.ivory[4], h: A.ivory[3], d: A.ivory[2] }, q[0] + 2, q[1] - 2.6, z + 0.2, G.small); };
const ERM = { w: A.ivory[4], W: A.ivory[3], d: A.ivory[2], k: F.black[2] };
const DUKE = { ...B0, torso: 17.6, shr: 8.2, cw: 1.04, cd: 1, ww: 0.84, wd: 0.88, arm: 1, leg: 0.98, thi: 16.8, shi: 16 }, onHilt = (p) => { const q = HIP(solve(p, DUKE)); p.hn = [rnd(q[0] + 0.4), rnd(q[1] - 3.4)]; return p; };
person('ormolu', {
  B: { torso: 17.6, shr: 8.2, cw: 1.04, cd: 1, ww: 0.84, wd: 0.88, arm: 1, leg: 0.98, thi: 16.8, shi: 16 }, skin: M.skin, neck: 2.5, maneZ: 12.6, front: true,
  legs: { R: PEAD, boot: ENAM, kind: 'greave' },
  arm: { S: PEAD, kind: 'full', hand: GAUNT, plate: ENAM, plateTrim: GOLD, plateK: 0.98 }, armF: { plateK: 0.92, plateDy: 2 },
  cloth: {
    cape: { n: 9, kn: 9, a0: -70, a1: 84, u: 15.4, rf: 5.6, rs: 7.8, fl: 0.62, off: 1.6, chest: true, drop: (a) => 45 - Math.abs(a) * 0.02, floor: 1.4, group: G.cape, bias: -1.4, skip: (p) => p.pool, paint: (q) => (q.back ? (q.end < 1.7 ? GOLD[2] : q.end < 2.8 ? A.jade[0] : A.jade[(q.jj * 1.1) % 1 < 0.42 ? 1 : 2]) : drape(PEA, { hem: [1.7, GOLD], pl: 2.2 })(q)) },
    tasset: { n: 5, kn: 4, a0: 60, a1: 132, u: 3.6, rf: 5, rs: 6.6, fl: 0.7, off: 1.4, stiff: 2, drop: () => 9, group: G.skirt, bias: 1, paint: (q) => (q.back ? WHT[1] : q.end < 1 ? GOLD[q.v > 0.4 ? 4 : 3] : Math.abs((q.end % 2.9) - 0.4) < 0.45 ? WHT[1] : ENAM(q.v)) },
    front: { n: 6, kn: 5, a0: 140, a1: 224, u: 3.4, rf: 5.4, rs: 6.6, fl: 0.4, off: 1, drop: () => 14, group: G.apron, bias: 0.8, paint: (q) => (!q.back && q.edge < 0.3 ? GOLD[q.v > 0.4 ? 4 : 3] : drape(PEA, { hem: [1.2, GOLD], pl: 2.4, off: 0.3 })(q)) },
  },
  trunk: ({ u, s, as, v }) => { if (u > 3.4 && u < 5.2) return as < 1.7 ? GOLD[5] : GOLD[v > 0.6 ? 4 : v > 0.25 ? 3 : 2]; if (u <= 3.4) return as < 4 ? PEAD(v) : Math.abs(((u + 8) % 2.3) - 0.4) < 0.42 ? WHT[1] : CUIR(v);
    if (u > 15.4) return GOLD[v > 0.5 ? 4 : 2]; if (u > 5.2 && u < 6.2) return WHT[0]; if (as < 0.55 && u < 12) return WHT[4]; const e = 8.4 - (u - 6) * 0.1; if (as > e && as < e + 0.9) return GOLD[v > 0.5 ? 4 : 3]; return CUIR(v); },
  collar: (V, g) => { drawRings(V, g, [[13.4, 5.6, 7.2, 0.4], [16.4, 5, 6.2, 0], [18.4, 4, 4.8, 0]], (q) => A.ivory[q.v > 0.6 ? 4 : q.v > 0.16 ? 3 : 2], G.collar, { bias: 8 }); for (const [d, u] of [[92, 14.4], [122, 15.4], [152, 14.2], [186, 15.2]]) { const q = surf(g, u, d, 1); stamp(V, ['k', 'k'], ERM, q[0], q[1], 19, G.small); } },
  extra: (V, g, p) => { // the falcon, stooping: his father's, and his father bought it
    const sN = g.armN.sh, up = g.armN.el[1] < sN[1] + 3; if (!up) stamp(V, ['g.......g', 'Gg..W..gG', '.GgGGGgG.', '..GGGGG..', '...gGg...', '...g.g...'], { G: GOLD[4], W: GOLD[5], g: GOLD[3] }, sN[0] + 0.4, sN[1] + 1.6, 15.4, G.small);
    pin(V, g, 14, 174, ['.g.', 'gJg', '.g.'], { g: GOLD[4], J: A.jade[4] }, { z: 13 }); if (!p.noScab) { scab(V, g); if (!p.drawn) hilt(V, g, p.onHilt); }
    if (p.pool) { const y = -1, x = g.hip[0], n = g.at(15, -6, 0), m = g.at(8, -7, 0); V.poly([[n[0], n[1]], [n[0] + 6, n[1] + 1], [x + 2, y - 6], [x - 12, y - 1], [x - 12.4, y - 5], [m[0] - 1.4, m[1] + 2]], -9, (px, py) => A.jade[((px + py * 0.35 + 60) % 4.4) < 1.5 ? 1 : 2], G.back); V.poly([[x - 13, y], [x - 9, y - 5.5], [x - 4, y - 8.6], [x + 2, y - 9.4], [x + 7, y - 7.4], [x + 9, y - 2], [x + 10, y]], 12.6, (px, py) => (py > -2.6 ? GOLD[px < x ? 3 : 4] : A.jade[((px - x + py * 0.7 + 40) % 5) < 1.6 ? 1 : py < -6.6 ? 3 : 2]), G.small); }   // sat down in it: the cape is all round the seat of him
    if (p.hurt) pin(V, g, 6.6, 128, ['.rR.', 'rRRr', 'RRrr', '.RRr', '.rR.', '..R.', '..r.', '..r.'], { R: E.blood[2], r: E.blood[1] }, { z: 14 }); },
  pose: { hip: [-1.6, 0.2], lean: -4, yaw: 46, yawP: 20, hn: [7.4, -38.6], elN: 1, handN: 'fist', onHilt: true, hf: [12, -34], handF: 'fist', fn: [-5.6, ANK, 0], ff: [8, ANK, 0], hd: -8 },
  idle: { sway: 1.4, rise: 1, hold: onHilt },
  walk: { tw: 10, roll: 9, lean: -1, bob: 1.5, lift: 1.2, heel: 1.2, cw: 15, sw: 18, hold: (o, i, c) => { delete o.hf; o.af = [14 + c * 18, 26 + c * 10]; o.handF = 'open'; onHilt(o); } },
  // out it comes, up it goes, and he holds it there until it has been seen
  gesture: (b, P) => { const S = (a, o) => P({ drawn: true, onHilt: false, holdN: { k: 'noonday', a }, elN: 1, ...o }); return [[b, 5, 1], [P({ hf: [6, -30], hn: [9, -37], elN: 1, lean: 3, hd: 8, yaw: 26 }), 7, 0], [S(70, { hn: [12, -38], lean: 0, yaw: 44, zN: 2 }), 3, 0], [S(150, { hn: [15, -52], lean: -5, sy: 2, yaw: 52, hip: [-2, 0.4], af: [-20, -30], hf: undefined, face: 'smile' }), 4, 0], [S(168, { hn: [14, -58], lean: -7, sy: 2, yaw: 54, hip: [-2.4, 0.4], hf: [4, -33], face: 'smile' }), 40, 0], [S(168, { hn: [14, -58], lean: -7, sy: 2, yaw: 54, hip: [-2.4, 0.4], hf: [4, -33], face: 'blink' }), 5, 0], [S(168, { hn: [14, -58], lean: -7, sy: 2, yaw: 54, hip: [-2.4, 0.4], hf: [4, -33], face: 'grin' }), 30, 0], [S(110, { hn: [16, -44], lean: -1, yaw: 40 }), 5, 0], [P({ hf: [6, -30], hn: [9, -36], elN: 1, lean: 3, hd: 8, yaw: 26 }), 8, 1], [b, 12, 0]]; },
  talk: (b, P) => [[P({ face: 'talk', hf: [16, -42], handF: 'open', lean: -3 }), 5, 0], [P({ face: 'wide', hf: [19, -47], handF: 'open', lean: -5, sy: 1 }), 7, 0], [P({ face: 'smile', hf: [17, -43], handF: 'cup', lean: -3 }), 5, 0], [P({ face: 'wide', hf: [14, -39], handF: 'point', lean: -2, yaw: 40 }), 7, 0], [P({ face: 'talk', hf: [17, -45], handF: 'open', lean: -5, yaw: 50 }), 6, 0], [P({ face: 'smile', hf: [13, -36], handF: 'open' }), 9, 1, { tb: 4 }], [b, 6, 0]],
  more: (b, P) => { const at = (k, o = {}) => clip(k, { tb: 3, ...o });
    // a hand on the falcon, the other thrown out at posterity
    const boast = at([[b, 3, 0], [P({ onHilt: false, hn: [7, -44], elN: 1, handN: 'open', hf: [13, -42], handF: 'open', lean: -3, face: 'talk' }), 5, 0], [P({ onHilt: false, hn: [6, -45], elN: 1, handN: 'open', hf: [23, -55], handF: 'splay', lean: -8, sy: 1, face: 'wide', yaw: 54 }), 12, 0], [P({ onHilt: false, hn: [6, -45], elN: 1, handN: 'open', hf: [23, -56], handF: 'splay', lean: -8, sy: 1, face: 'talk', yaw: 54 }), 7, 0], [P({ onHilt: false, hn: [6, -45], elN: 1, handN: 'open', hf: [22, -54], handF: 'open', lean: -7, sy: 1, face: 'wide', yaw: 52 }), 12, 0], [P({ onHilt: false, hn: [6, -44], elN: 1, handN: 'open', hf: [18, -44], handF: 'open', lean: -4, face: 'smile' }), 14, 1], [b, 8, 0]]);
    const ha = (l, y) => P({ face: 'laugh', lean: l, hip: [-2.2, y], hd: -8, hf: [10, -37], handF: 'open', sy: 1 }), laugh = at([[b, 3, 0], [ha(-8, 0.2), 6, 0], [ha(-11, 0.4), 6, 0], [ha(-8, -0.4), 5, 0], [ha(-11, 0.4), 6, 0], [ha(-8, -0.4), 5, 0], [ha(-10, 0.2), 7, 0], [P({ face: 'smile', lean: -5 }), 10, 0]]);
    // when it has all been taken off him: nothing on his hip but his hand, looking at the floor
    const low = { onHilt: false, hn: undefined, hf: undefined, an: [-4, 16], af: [10, 18], elN: 1, handN: 'open', handF: 'open', lean: 5, hd: 8, face: 'sad', hip: [-0.6, -0.6], yaw: 34 }, L = (o) => { const q = P({ ...low, ...o }); for (const k of ['hn', 'hf']) if (q[k] === undefined) delete q[k]; return q; };
    const sad = idle(L({}), { sway: 0.6, rise: 0.6 }), murmur = at([[L({ face: 'sadtalk' }), 6, 0], [L({ face: 'sadwide', lean: 4 }), 6, 0], [L({ face: 'sad', lean: 5 }), 7, 0], [L({ face: 'sadtalk', lean: 4, hd: 0 }), 7, 0], [L({}), 12, 0]]);
    // sat on the floor with his back against whatever is behind him, his knees up; the sword across them. The cape is under him
    const SIT = { onHilt: false, pool: true, hip: [-8, -28.6], lean: -13, yaw: 40, yawP: 26, fn: [10, ANK, -6], ff: [16.5, ANK, -2], hn: [7, -17], hf: [13, -19], elN: 1, handN: 'open', handF: 'open', hd: 0, noScab: true, face: 'n', cw: 0 }, T = (o) => P({ ...SIT, ...o }), Q = { hn: [6, -20], handN: 'open', holdN: { k: 'sheet', dx: 0, dy: -2 }, hf: [15, -23], handF: 'pinch', holdF: { k: 'quill', a: 207 }, zF: 4, hd: 8 }, Y = (o) => T({ ...Q, ...o });
    const sit = idle(Y({}), { sway: 1, shift: 0, rise: 1 }), sittalk = at([[Y({ face: 'talk', hf: [16, -26], hd: 0 }), 6, 0], [Y({ face: 'wide', hf: [18, -29], hd: -8, lean: -12 }), 7, 0], [Y({ face: 'n', hf: [16, -26], hd: 0 }), 6, 0], [Y({ face: 'talk', hf: [15, -24], hd: 0 }), 7, 0], [Y({}), 9, 0]]);
    // and at the end of it
    const D = { hurt: true, face: 'sad', hn: [3.4, -13.4], handN: 'open', zN: 5, hf: [13, -4], handF: 'open', lean: -18, fn: [15, ANK, -6], ff: [22.6, ANK + 1, -72], yaw: 44 }, U = (o) => { const q = T({ ...D, ...o }), w = surf(solve(q, DUKE), 6.4, 132); if (!o.hn) q.hn = [w[0] + 1, w[1] + 1]; return q; };
    const dying = { ...idle(U({ face: 'sad' }), { sway: 2.2, shift: 0, rise: 1.4 }) }, dytalk = at([[U({ face: 'sadtalk' }), 7, 0], [U({ face: 'sadwide', hd: 0 }), 7, 0], [U({ face: 'sad' }), 8, 0], [U({ face: 'sadtalk', hd: 0 }), 8, 0], [U({}), 14, 0]]), dysmile = at([[U({ face: 'sad' }), 8, 0], [U({ face: 'fond', hd: 0 }), 60, 0]]);
    const still = at([[U({ face: 'fond' }), 14, 0], [U({ face: 'shut', hd: 0 }), 18, 1], [U({ face: 'shut', hd: 9, hold: 'down', lean: -16, hn: [3, -14], handN: 'open', sy: -1.4 }), 30, 0]]);
    // with the letter in his hand
    const R = (o) => L({ hf: [13, -35], handF: 'pinch', holdF: { k: 'letter' }, hd: 9, ...o }), read = idle(R({}), { sway: 0.5, rise: 0.5 }), readtalk = at([[R({ face: 'sadtalk', hd: 8 }), 7, 0], [R({ face: 'sadwide', hd: 0 }), 7, 0], [R({ hd: 8 }), 8, 0], [R({ face: 'sadtalk', hd: 8 }), 8, 0], [R({}), 14, 0]]);
    // a gold piece between two fingers, at arm's length
    const offer = idle(P({ hf: [20, -41], handF: 'pinch', holdF: { k: 'coin' }, lean: 1, hd: -8, face: 'smile' }), { sway: 0.6, rise: 0.6 });
    // NOONDAY OUT. ready: on guard, as he was taught it. swing: as he does it, round the houses, his elbow in the next room. thrust: as he was told to: the elbow in, and in a straight line
    const W = (a, o) => P({ onHilt: false, drawn: true, holdN: { k: 'noonday', a }, elN: 1, zN: 2, hf: [2, -36], handF: 'open', ...o }), on = { hn: [10.6, -36.6], lean: 2, yaw: 40, fn: [-9, ANK, 0], ff: [9, ANK, 0], hip: [-1, -1.6] };
    const ready = idle(W(104, on), { sway: 0.8, shift: 0.6, rise: 0.4 }), swing = at([[W(104, on), 4, 0], [W(166, { ...on, hn: [-13, -66], elN: -1, zN: -14, lean: -9, yaw: 58, face: 'wide', hf: [16, -46], handF: 'splay' }), 7, 0], [W(212, { ...on, hn: [-17, -58], elN: -1, zN: -14, lean: -12, yaw: 62, face: 'wide', hf: [18, -48], handF: 'splay' }), 4, 0], [W(120, { ...on, hn: [18, -46], lean: 6, yaw: 26, face: 'talk' }), 2, 0], [W(66, { ...on, hn: [18, -34], lean: 14, yaw: 20, hip: [1.4, -2.4], hf: [-7, -42], face: 'wide' }), 8, 0], [W(86, { ...on, hn: [16, -34], lean: 8 }), 6, 0], [W(104, on), 8, 0]]);
    const thrust = at([[W(104, on), 5, 0], [W(92, { ...on, hn: [-6, -36], elN: -1, hip: [-3.4, -3], lean: -3, yaw: 52, hf: [12, -40], face: 'n' }), 12, 0], [W(91, { ...on, hn: [18, -38.6], elN: -1, hip: [5, -5.4], lean: 12, yaw: 18, fn: [-12, ANK, 8], ff: [19, ANK, 0], hf: [-9, -34], face: 'talk' }), 3, 0], [W(90, { ...on, hn: [21, -38.8], elN: -1, hip: [7, -6.4], lean: 14, yaw: 14, fn: [-13, ANK, 10], ff: [21, ANK, 0], hf: [-11, -33], face: 'n' }), 34, 0]]);
    // and what it cost him: he stands a moment, looks down at himself, and sits
    const HU = { hurt: true, pool: false, holdN: undefined, drawn: true }, fall = at([[W(80, { ...on, ...HU, hn: [6, -30], handN: 'open', hf: [4, -33], handF: 'open', lean: 4, hip: [-1.6, -1], face: 'wide', yaw: 40 }), 26, 0], [W(0, { ...HU, hn: [5, -30], handN: 'fist', hf: [9, -28], handF: 'open', lean: 10, hip: [-3, -6], fn: [-4, ANK, 0], ff: [9, ANK, 0], face: 'sad', hd: 9, yaw: 36 }), 16, 0], [U({ pool: false, hip: [-6, -19], lean: 0, fn: [8, ANK, 0], ff: [16, ANK, -8], face: 'wide' }), 6, 0], [U({ hip: [-8, -29], lean: -22, face: 'shut', hd: -8 }), 10, 0], [U({ face: 'n' }), 30, 0]]);
    return { boast, laugh, offer, sad, murmur, sit, sittalk, read, readtalk, ready, swing, thrust, fall, dying, dytalk, dysmile, still }; },
});

// ---------------------------------------------------------------- POMFRET
// Lord Ormolu's man: forty years in the house, a tail coat of the house's green gone soft at the elbows, and on his back in a long
// leather bag the seven swords his lordship might want. They are numbered.
const bag = (V, a, b, z) => { const L = H.leather, d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]), u = [d[0] / l, d[1] / l], n = [u[1], -u[0]];   // from its mouth a to its foot b; n is the way his back is
  bar(V, a, b, 10, 7, z, (s, uu) => (uu < 2 || (uu > 11 && uu < 13) || (uu > 24 && uu < 25.4) ? GOLD[s > 0.3 ? 2 : 3] : s > 0.74 ? L[1] : s > 0.1 ? L[2] : s > -0.6 ? L[3] : L[4]), G.back);
  [[-3.6, 6.4, GOLD[4], A.jade[3], A.jade[4]], [0, 13, SILV[3], A.crimson[2], SILV[4]], [3.6, 9, A.copper[3], F.black[3], GOLD[5]]].forEach(([s, h, g, t, w], i) => { const f = add(add(a, n, s), u, 1), gd = add(f, u, -h + 4), top = add(f, u, -h - 1); bar(V, f, gd, 2, 2, z - 0.4, SILV[i & 1 ? 2 : 3], G.back); bar(V, gd, top, 2, 2, z + 0.2 + i * 0.1, t, G.back); bar(V, add(gd, n, -2.8), add(gd, n, 2.8), 1.6, 1.6, z + 0.3 + i * 0.1, g, G.back); stamp(V, ['gwg', 'ggg', '.g.'], { g, w }, top[0], top[1] - 0.6, z + 0.5 + i * 0.1, G.back); }); };
person('pomfret', {
  B: { torso: 16.6, thi: 15.8, shi: 15.2, shr: 7, cw: 0.92, cd: 0.96, ww: 0.9, wd: 0.94, arm: 0.86, leg: 0.84, hunch: 3.6, foot: 0.96 }, skin: M.skin, front: true, neck: 2.2,
  legs: { R: M.coal, boot: mat(F.black, 2), kind: 'shoe' },
  arm: { S: PEAD, kind: 'full', cuff: PEA, trim: GOLD, under: M.white, hand: [LIN[1], LIN[2], LIN[3], LIN[4], A.ivory[4]] },
  cloth: { coat: { n: 12, kn: 8, a0: -128, a1: 118, u: 4.2, rf: 4.4, rs: 5.8, fl: 0.6, off: 0.8, vent: 5, sew: 2, drop: (a) => 25 - (Math.abs(a) / 128) ** 2 * 7, rip: 0.8, paint: (q) => (!q.back && q.edge < 0.32 ? GOLD[2] : drape(PEAD, { pl: 2, line: mat(A.ivory, 1) })(q)) } },
  trunk: ({ u, s, as, v }) => { const op = lerp(1.4, 4.2, clamp((u - 4) / 12)); if (as < op) return u > 12.6 ? LIN[v > 0.5 ? 4 : 3] : as < 0.5 ? A.ivory[1] : mat(A.ivory, 2)(v); if (as < op + 1.1) return A.jade[v > 0.5 ? 3 : 1]; return PEAD(v); },
  collar: (V, g) => { const c = surf(g, 15.6, 178, 1); stamp(V, ['Ww.wW', '.WwW.', 'WwwwW', '..d..'], { W: LIN[4], w: LIN[3], d: LIN[2] }, c[0], c[1], c[2] + 2); },
  extra: (V, g, p) => { buttons(V, g, [6.4, 8.6, 10.8], 160, GOLD[4], GOLD[2]); if (!p.noCloth) { const a = g.armN, c = [lerp(a.el[0], a.hand[0], 0.52), lerp(a.el[1], a.hand[1], 0.52)]; stamp(V, ['.WWWWW.', 'WWWwWWw', 'WWwWWWw', 'WWwWWwd', 'WWwWWwd', 'WwwWWwd', 'WWwWwd.', 'ww.wd..'], { W: A.ivory[4], w: A.ivory[3], d: A.ivory[2] }, c[0], c[1] + 2.6, 13, G.small); } if (p.bagDown) bag(V, [-34, -5.4], [-8, -4.6], -9); else { const n = g.at(13, -6, 0); bag(V, [n[0] - 8.6, n[1] - 5], [n[0] - 3, n[1] + 24], -9); const a = surf(g, 14.6, 128, 1), b = surf(g, 6, 200, 1); for (let i = 0; i <= 9; i++) stamp(V, ['ll'], { l: H.leather[i & 1 ? 3 : 2] }, lerp(a[0], b[0], i / 9), lerp(a[1], b[1], i / 9), 9, G.small); } },
  pose: { hip: [-1.4, -0.2], lean: 8, yaw: 40, hn: [9.4, -36.4], elN: 1, handN: 'fist', hf: [-3, -33], elF: -1, handF: 'fist', zF: -4, fn: [-4, ANK, 0], ff: [4.6, ANK, 0] },
  idle: { shift: 0.4, sway: 0.5, rise: 0 },
  walk: { tw: 3, roll: 5, lean: 3, bob: 0.6, lift: 0.7, knee: 0.8, cw: 8, cx: 0.3 },
  // the bag comes round, a hilt is offered over the forearm, the eyes stay front
  gesture: (b, P) => { const S = { k: 'noonday', a: 98 }, o = (q) => P({ noCloth: true, hn: [15, -38], handN: 'cup', hf: [20, -39], elF: 1, zF: 0, handF: 'cup', holdN: S, lean: 11, yaw: 30, ...q }); return [[b, 6, 1], [P({ noCloth: true, hn: [-6, -46], elN: -1, handN: 'open', lean: 4, hd: 0, yaw: 54 }), 10, 1], [P({ noCloth: true, hn: [6, -44], holdN: { k: 'noonday', a: 150 }, lean: 6 }), 6, 1], [o({}), 30, 0], [o({ lean: 14, hd: 8, face: 'blink' }), 20, 0], [o({ hd: 0 }), 16, 1], [P({ noCloth: true, hn: [4, -42], holdN: { k: 'noonday', a: 170 }, lean: 6 }), 8, 1], [b, 10, 0]]; },
  talk: words({ lean: 9, hf: [14, -40], elF: 1, zF: 0, handF: 'open' }, { lean: 7, hf: [13, -38], elF: 1, zF: 0, handF: 'cup' }, { lean: 8, face: 'n' }),
  more: (b, P) => ({
    bow: clip([[b, 4, 0], [P({ lean: 18, hd: 8, hold: 'down', hip: [-2.4, -0.6] }), 7, 1], [P({ lean: 27, hd: 9, hold: 'down', face: 'blink', hip: [-3.4, -1] }), 24, 1], [P({ lean: 16, hold: 'down' }), 7, 1], [b, 8, 0]], { tb: 3 }),
    // by the one he looked after: on one knee, his head down
    kneel: { ...idle(P({ hip: [-2, -12.4], lean: 17, hd: 9, hold: 'down', face: 'blink', fn: [-9, ANK + 1.6, 42], ff: [8, ANK, 0], kn: -1, hn: [12, -14], hf: [15, -16], elF: 1, zF: 0, handN: 'open', handF: 'open', bagDown: true, noCloth: true }), { shift: 0, sway: 0.8, rise: 0 }) },
    // an envelope, from an inside pocket
    letter: clip([[b, 5, 0], [P({ noCloth: true, hn: [6, -42], handN: 'fist', hd: 8 }), 9, 1], [P({ noCloth: true, hn: [15, -40], handN: 'pinch', holdN: { k: 'letter' }, lean: 10 }), 40, 0]], { tb: 3 }) }),
});

// ---------------------------------------------------------------- those who came in for reasons of their own
// ANSGAR PIKE, surveyor (src/charts.js): he drew the woods, the city and the castle, and was paid for it, and has not been able to leave
const OLIVE = mat(F.olive, 3), COCOA = mat(WOOD, 3);
// the case he keeps his rolls in: a tube of hide slung across his back, two of them standing out of it
const tube = (V, g) => { const n = g.at(13, -5, 0), a = [n[0] - 8, n[1] + 16], b = [n[0] - 4, n[1] - 5], L = H.leather; for (const [d, l, c] of [[-1.7, 6, LIN[4]], [1.5, 3.6, LIN[3]]]) bar(V, [b[0] + d, b[1] + 1], [b[0] + d + l * 0.19, b[1] - l], 3, 3, -8.4, (s, uu, q) => (uu > q - 1.1 ? LIN[1] : s > 0.3 ? LIN[2] : c), G.back); bar(V, a, b, 7, 7, -8, (s, uu, l) => (uu < 2 || uu > l - 2 || (uu > 9 && uu < 10.4) ? L[1] : s > 0.5 ? L[2] : s > -0.4 ? L[3] : L[4]), G.back); };
person('pike', {
  B: { torso: 16.8, thi: 16, shi: 15.4, shr: 7.4, cw: 0.96, ww: 0.98, belly: 1.2, arm: 0.92, leg: 0.9, hunch: 2.2 }, skin: M.skin, front: true,
  legs: { R: M.brownD, boot: M.hide, kind: 'tall' },
  arm: { S: COCOA, kind: 'full', cuff: mat(F.olive, 2), under: M.cream, hand: H.skin, cape: { S: COCOA, l: 6, w: 4.4, hem: [WOOD[1], WOOD[1], WOOD[2], WOOD[4]] } },
  cloth: { coat: { n: 13, kn: 8, a0: -150, a1: 146, u: 4.2, rf: 4.7, rs: 6.2, fl: 0.8, off: 0.8, vent: 6, sew: 3, drop: (a) => 27 - (Math.abs(a) / 150) ** 2 * 3, rip: 1, paint: (q) => (!q.back && q.edge < 0.34 ? WOOD[4] : !q.back && q.end < 1.4 ? WOOD[1] : drape(COCOA, { pl: 2, line: OLIVE })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3 && u < 4.8) return M.hide(v, 0); const op = lerp(0.6, 3.4, clamp((u - 5) / 10)); if (u > 4.8 && as < op) return u > 13 ? M.cream(v) : OLIVE(v); if (u > 4.8 && as < op + 1.1) return WOOD[4]; return COCOA(v); },
  collar: (V, g) => drawWrap(V, g, F.olive, { h: 0.2 }),
  extra: (V, g, p) => { tube(V, g); const a = surf(g, 15.8, 148, 1), b = [g.armF.hand[0] - 5, g.armF.hand[1] - 9]; if (!p.noStrap) for (let i = 0; i <= 10; i++) stamp(V, ['h'], { h: H.leather[i & 1 ? 4 : 3] }, lerp(a[0], b[0], i / 10), lerp(a[1], b[1], i / 10), 10, G.small);
    const q = surf(g, 3.6, 104, 1); stamp(V, ['c', 'c', 'c', 'c', 'c', 'c', 'c'], { c: LIN[2] }, q[0], q[1] + 3.5, 12, G.small); stamp(V, ['.g.', 'gGg', 'gGg', 'gGd', '.g.', '.d.'], { g: GOLD[2], G: GOLD[4], d: GOLD[1] }, q[0], q[1] + 10, 12, G.small); },
  pose: { hip: [-1, 0], lean: 6, yaw: 40, hf: [12.6, -32], handF: 'fist', zF: -7, holdF: { k: 'board', z: 9 }, hn: [11, -44], handN: 'pinch', holdN: { k: 'pencil', a: 40 }, hd: 8 },
  idle: { shift: 0.7 }, walk: { tw: 6, roll: 7, lean: 2, bob: 0.9, cw: 10 },
  // one eye shut, a thumb held up to the wall; then he writes it down
  gesture: (b, P) => { const th = { hn: [20, -55], handN: 'fist', holdN: { k: 'pencil', a: 178 }, lean: -2, hd: 0, face: 'squint', yaw: 30, hf: [11, -31] }; return [[b, 5, 1], [P({ hn: [14, -46], hd: 0, lean: 2 }), 5, 0], [P(th), 34, 0], [P({ ...th, hn: [21, -53] }), 20, 0], [P({ ...th, hn: [20, -55], face: 'blink' }), 6, 0], [P({ hn: [12, -46], hd: 8, lean: 7 }), 7, 0], [P({ hn: [14, -44], hd: 8, lean: 7 }), 5, 0], [P({ hn: [11, -44], hd: 8, lean: 7 }), 5, 0], [P({ hn: [14, -43], hd: 8, lean: 7 }), 5, 0], [b, 14, 0]]; },
  talk: words({ hd: 0, lean: 3, hn: [16, -47], holdN: { k: 'pencil', a: 150 } }, { hd: 0, lean: 1, hn: [14, -43], holdN: { k: 'pencil', a: 120 } }, { hd: 0, lean: 3 }),
});

// BETTANY LOCKE, burglar: dark hose, a short hooded cloak, soft boots, a sack that clinks, and picks where another woman has a brooch
const NIGHT = mat([F.black[1], F.black[2], F.black[3], F.black[4], F.grey[3]], 2), OXBLOOD = mat(E.carpet, 1), DUSK = mat(F.grey, 2);
person('bettany', {
  B: { torso: 15.8, thi: 15.6, shi: 15, shr: 6.8, shu: 2.3, cw: 0.9, cd: 0.9, ww: 0.76, wd: 0.82, hipw: 0.98, hipd: 1, bust: 1.3, arm: 0.84, leg: 0.86, hr: 2.9, foot: 0.9, ua: 8.6, fa: 8.1 }, skin: M.skin, front: true, neck: 2,
  legs: { R: DUSK, boot: mat(F.black, 2), kind: 'tall' },
  arm: { S: DUSK, kind: 'full', cuff: M.hide, hand: H.glove, strap: M.hide },
  cloth: { cloak: { n: 9, kn: 7, a0: -116, a1: 112, u: 15, rf: 5, rs: 7.4, fl: 0.5, off: 1.2, chest: true, drop: (a) => 23 - Math.abs(a) * 0.03, group: G.cape, bias: -0.6, paint: drape(NIGHT, { pl: 2.2, line: OXBLOOD }) }, skirt: { n: 10, kn: 4, a0: -160, a1: 160, u: 4, rf: 4.8, rs: 6, fl: 0.7, off: 1, drop: () => 7.5, paint: (q) => (q.end < 1 ? F.black[1] : drape(DUSK, { pl: 2 })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3.2 && u < 5) return as < 1.4 ? SILV[3] : M.hide(v, 0); if (as < 0.5 && u > 5) return H.leather[4]; if (u > 6 && as < 2.4 && Math.floor(u) % 2 === 0) return H.leather[3]; return M.hideD(v, u > 6 ? 0 : 0); },
  collar: (V, g) => drawRings(V, g, [[14.6, 5, 7.4, 0], [17, 4.4, 5.4, 0], [19, 4, 4.4, 0]], (q) => (q.back ? E.carpet[1] : NIGHT(q.v)), G.collar, { a0: -150, a1: 150, bias: 0.4 }),
  extra: (V, g) => { pin(V, g, 2.6, 150, ['S..s....', 's..s..S.', 'sd.s.ds.', 'sddsddsd', 'hhhhhhhh', 'HHHHHHHH', 'hdhhdhhd'], { s: IRON[4], S: SILV[3], H: H.leather[4], h: H.leather[3], d: H.leather[1] }, { z: 12 }); },
  pose: { hip: [-1.4, -1.2], lean: 6, yaw: 36, hn: [4.6, -45], elN: 1, handN: 'fist', holdN: { k: 'sack' }, af: [8, 46], handF: 'fist', fn: [-5, ANK, 0], ff: [6, ANK, 0] },
  idle: { shift: 1.2 }, walk: { tw: 6, roll: 7, lean: 5, bob: 0.7, lift: 1.3, knee: 1.6, cw: 10 },
  // ears first, then round behind her, then a coin out of nowhere
  gesture: (b, P) => { const c = (y, edge) => ({ k: 'coin', at: [14, y], edge }); return [[b, 5, 1], [P({ hip: [-2, -3], lean: 10, hd: -8, af: [20, 80], handF: 'open' }), 26, 1], [P({ hip: [-1, -1], lean: 2, hf: [13, -40], handF: 'cup', holdF: c(-46, false) }), 5, 0], [P({ hip: [-1, -0.6], lean: 0, hf: [13, -42], handF: 'cup', holdF: c(-60, true), hd: -8 }), 6, 0], [P({ hip: [-1, -0.6], lean: 0, hf: [13, -42], handF: 'cup', holdF: c(-63, false), hd: -8 }), 5, 0], [P({ hip: [-1, -0.8], lean: 1, hf: [13, -41], handF: 'cup', holdF: c(-52, true) }), 5, 0], [P({ hf: [12, -39], handF: 'fist', face: 'grin' }), 22, 1], [b, 8, 0]]; },
  talk: words({ lean: 8, hf: [14, -40], handF: 'open', hd: 0 }, { lean: 5, hf: [13, -37], handF: 'cup' }, { lean: 6, face: 'grin' }),
});

// CORIN LARK, ballad-maker (after the bard of the owner's other game): the great hat and its plume, a shirt open at the throat and blown out at the
// sleeves, a laced jerkin, trunk hose in wine and gold, a velvet cloak thrown back off the arm he plays with, and the lute (folk/lute.mjs). The lute is
// slung on him: it goes where his chest goes, and both his hands go to it. He was not there, and tells it very well
const WINE = mat(A.crimson, 2), WINED = mat(A.crimson, 1), BARK = mat(E.wood, 1), SHIRT = mat(A.ivory, 3, [0.24, 0.66, 0.95]);
const LARK = { ...B0, torso: 16.6, thi: 16.4, shi: 15.8, shr: 7.4, cw: 0.94, ww: 0.84, wd: 0.88, arm: 0.86, leg: 0.8 };
// where the rose of it is, in the picture, for a pose; his hands set to it: st the stroke (px across the strings), off: the hand is off it (it goes where hn says), fr: how far up the neck the left one is
const toLute = (p, st = 0, off = false, fr = 24.5) => { const g = solve(p, LARK), q = g.at(5.6, 6.6, 1.2), r = [rnd(q[0]), rnd(q[1])], h = held.on(8.4, st), f = held.on(fr, 2.2); p.lute = r; if (!off) { p.hn = [r[0] + h[0] - 2, r[1] + h[1] - 1.4]; p.handN = 'pinch'; } p.hf = [r[0] + f[0], r[1] + f[1] + 1]; p.handF = 'open'; return p; };
person('lark', {
  B: LARK, skin: M.skin, neck: 2.2,
  legs: { R: mat(F.black, 3), boot: M.brown, kind: 'short', slop: { S: [mat(A.crimson, 2), mat(GOLD, 3)], band: BARK } },
  arm: { S: SHIRT, kind: 'puff', cuff: SHIRT, trim: GOLD, hand: H.skin },
  cloth: {
    cape: { n: 8, kn: 8, a0: -96, a1: 34, u: 15.4, rf: 5, rs: 7.6, fl: 0.7, off: 1.4, chest: true, drop: (a) => 37 - Math.abs(a) * 0.02, floor: 2, group: G.cape, bias: -1.2, paint: (q) => (q.back ? (q.end < 1.9 ? GOLD[1] : q.end < 2.9 ? A.crimson[0] : A.crimson[Math.floor(q.jj * 0.8) & 1 ? 1 : 2]) : drape(WINE, { hem: [1.9, GOLD], pl: 2.2 })(q)) },
    peplum: { n: 14, kn: 3, ring: true, u: 3.4, rf: 5, rs: 6.4, fl: 0.9, off: 1.4, drop: () => 4.4, paint: (q) => (q.end < 1 ? GOLD[q.v > 0.4 ? 3 : 2] : Math.floor(q.jj) & 1 ? WOOD[1] : BARK(q.v, 1)) },
  },
  trunk: ({ u, s, as, v }) => { if (u > 2.6 && u < 4.4) return as < 1.4 ? GOLD[4] : M.hide(v, 0);
    const op = lerp(0, 3.6, clamp((u - 9) / 7)); if (u > 9 && as < op) return u > 12.6 ? M.skin(v - 0.1, -0) : SHIRT(v); if (u > 9 && as < op + 1.4) return SHIRT(v + 0.2);
    if (u > 4.4 && as < 2.6 && u < 12) return as < 0.5 ? WOOD[0] : Math.floor(u / 1.4) & 1 ? GOLD[3] : BARK(v); return BARK(v, u > 13 ? 1 : 0); },
  collar: (V, g) => drawRings(V, g, [[15.4, 4.8, 6.6, 0.4], [17.4, 4.2, 5, 0.2], [18.8, 4.2, 4.8, 0]], (q) => SHIRT(q.v), G.collar, { a0: -148, a1: 148, bias: 0.3 }),
  extra: (V, g, p) => {
    pin(V, g, 15.6, 150, ['.gG.', 'gRrG', 'Grrd', '.dd.'], { g: GOLD[4], G: GOLD[3], d: GOLD[2], R: A.crimson[4], r: A.crimson[3] }, { z: 12 });
    if (p.slung) { const q = g.at(-5, -11, 0); V.sprite(slung.im, rnd(q[0]) - slung.at[0], rnd(q[1]) - slung.at[1], -9, G.back); const a = surf(g, 14.6, 128, 1), b = surf(g, 4, 196, 1); for (let i = 0; i <= 10; i++) stamp(V, ['lh'], { l: H.leather[3], h: H.leather[4] }, lerp(a[0], b[0], i / 10), lerp(a[1], b[1], i / 10), 9, G.small); return; }
    const [x, y] = p.lute, J = held.on(19, -1.4), a = surf(g, 16, 168, 1), b = [x + J[0], y + J[1]]; for (let i = 0; i <= 8; i++) stamp(V, ['lh', 'lh'], { l: H.leather[2], h: H.leather[4] }, lerp(b[0], a[0], i / 8), lerp(b[1], a[1], i / 8), 8.2, G.small);
    V.sprite(held.im, x - held.at[0], y - held.at[1], 8.8, G.prop);
    const f = held.on(24.5, 0), K = { h: H.skin[3], d: H.skin[2] }; stamp(V, ['h.h', 'd.d'], K, x + f[0] + 0.6, y + f[1] + 0.4, 10, G.small); },
  pose: { hip: [-1.2, 0.2], lean: -3, yaw: 40, handN: 'pinch', handF: 'open', zF: -4, elF: 1, hn: [1, -35], hf: [16, -43], fn: [-5, ANK, 0], ff: [8, ANK, 0] },
  idle: { shift: 1.2, sway: 1.2, hold: (o, i) => { toLute(o, [-1, 0, 1, 1, 1, 0, -1, -1][i]); } },
  walk: { tw: 8, roll: 8, lean: 1, bob: 1.6, lift: 1.2, cw: 12, sw: 16, hold: (o, i, c) => { o.slung = true; delete o.hf; delete o.hn; o.an = [-6 - c * 16, 26]; o.af = [12 + c * 16, 24]; o.handN = o.handF = 'open'; } },
  // a chord, another, the big one; and his hand flung off the end of it
  gesture: (b, P) => { const S = (st, o) => toLute(P(o), st); return [[S(0, {}), 4, 1], [S(-4, { face: 'wide', lean: -6, hd: -8 }), 6, 0], [S(4, { face: 'wide', lean: -6, hd: -8 }), 14, 0], [S(-4, { face: 'talk', lean: -2 }), 6, 0], [S(4, { face: 'talk', lean: -2 }), 14, 0], [S(-5, { face: 'wide', lean: -9, hd: -8, sy: 1 }), 7, 0], [S(5, { face: 'wide', lean: -9, hd: -8, sy: 1 }), 12, 0], [toLute(P({ hn: [-17, -50], handN: 'splay', face: 'wide', lean: -9, hd: -8, sy: 1, elN: 1, zN: 3 }), 0, true), 26, 0], [toLute(P({ hn: [-14, -42], handN: 'open', face: 'grin', lean: -5, sy: 1, zN: 3 }), 0, true), 12, 1], [S(0, {}), 8, 0]]; },
  // (what he says with it he says behind him: there is a lute where another man would put his hand)
  talk: (b, P) => { const W = (o) => toLute(P({ zN: 3, elN: 1, ...o }), 0, true), up = (o) => { const q = toLute(P(o), -7); q.handN = 'open'; return q; }; return [[up({ face: 'talk', lean: -2 }), 5, 0], [W({ face: 'wide', hn: [-14, -43], handN: 'open', lean: -4, hd: -8 }), 7, 0], [W({ face: 'n', hn: [-12, -40], handN: 'cup', lean: -3 }), 5, 0], [W({ face: 'wide', hn: [-16, -45], handN: 'splay', lean: -5, yaw: 44 }), 7, 0], [W({ face: 'talk', hn: [-12, -39], handN: 'open', lean: -3 }), 6, 0], [up({ face: 'smile' }), 8, 1, { tb: 4 }], [toLute(P({}), 0), 6, 0]]; },
  more: (b, P) => { const S = (st, o) => toLute(P(o), st), loop = (k) => clip(k, { loop: true });
    // playing: four strokes, his foot and his head going
    const play = loop([[S(-3, { hd: 0, lean: -3 }), 9, 0], [S(3, { hd: 0, lean: -2, hip: [-1, -0.2] }), 9, 0], [S(-3, { hd: 8, lean: -1, hip: [-0.8, -0.4], ff: [8, ANK, -12] }), 9, 0], [S(3, { hd: 8, lean: 0, hip: [-0.8, -0.6] }), 9, 0], [S(-3, { hd: 0, lean: -2, fr: 0 }), 9, 0], [S(3, { hd: 0, lean: -3 }), 9, 0], [S(-3, { hd: -8, lean: -5, face: 'blink', ff: [8, ANK, -12] }), 9, 0], [S(3, { hd: -8, lean: -5, face: 'blink' }), 9, 0]]);
    const sing = loop([[S(-3, { hd: -8, lean: -5, face: 'wide' }), 10, 0], [S(3, { hd: -8, lean: -6, face: 'wide' }), 12, 0], [S(-3, { hd: -8, lean: -4, face: 'talk', ff: [8, ANK, -12] }), 9, 0], [S(3, { hd: 0, lean: -3, face: 'wide' }), 11, 0], [S(-3, { hd: 0, lean: -3, face: 'talk' }), 8, 0], [S(3, { hd: -8, lean: -6, face: 'wide', ff: [8, ANK, -12] }), 16, 0]]);
    // the hat off, and down with it
    return { play, sing }; },
});

// SIR ODO THE IMMINENT: mail that has rusted into one piece, a surcoat of no colour now, a beard to the belt, a spear he means to
// use. He has been about to storm the throne room for forty years
const RUST = mat([H.iron[1], H.iron[2], H.iron[3], H.iron[4], H.iron[4]], 2), DUST = mat(LIN, 2);
const link = (S) => ({ x, y, v, p }) => { const r = Math.floor(y + p.hip[1] + 200), k = (Math.floor(x - rnd(p.hip[0]) + 60) + (r & 1 ? 1 : 0) + (r & 2 ? 1 : 0)) % 3; return S(v, k === 0 ? -1 : 0); };   // mail: links two pixels long, laid like bricks
const SHAFT = (x, y) => ({ hf: [x, y], hn: [x - 0.6, y + 10], handN: 'fist' });   // both his hands on it, one under the other
person('odo', {
  B: { torso: 16.4, thi: 15, shi: 14.4, shr: 7.8, cw: 1, ww: 1.06, wd: 1.04, belly: 2, arm: 0.94, leg: 0.92, hunch: 4.4 }, skin: M.skin, front: true,
  legs: { R: RUST, boot: mat(H.iron, 3), kind: 'greave' },
  arm: { S: RUST, kind: 'full', hand: H.glove, plate: mat(H.iron, 3), plateTrim: H.rust.concat(H.rust), plateOnly: true, plateK: 0.8, strap: M.hideD },
  cloth: { coat: { n: 16, kn: 7, ring: true, u: 4, rf: 4.8, rs: 6.6, fl: 0.6, off: 1, drop: (a) => 21 + Math.cos(a * 0.2) * 1.4, rip: 0.8, paint: (q) => (q.end < 1.6 + (Math.floor(q.jj * 1.7) & 1) * 1.2 && !q.back ? LIN[1] : drape(DUST, { pl: 2, line: RUST })(q)) } },
  trunk: (q) => { const { u, s, as, v } = q; if (u > 3.2 && u < 5) return as < 1.3 ? IRON[5] : M.hideD(v, 0); if (u > 15.4) return link(RUST)(q); if (as < 7.4) return as > 6.4 ? LIN[1] : Math.abs(((s + 20) % 4.6) - 1) < 0.5 && u < 11 ? LIN[2] : DUST(v); return link(RUST)(q); },
  extra: (V, g, p) => { pin(V, g, 10.4, 158, ['..R..', '..R..', 'rRRRr', '..R..', '..R..', '..r..', '..r..'], { r: A.crimson[1], R: A.crimson[2] }, { z: 9 });
    if (!p.noWeb) { const e = g.armN.el, x = g.armN.hand[0] - 7, y = Math.min(g.armN.hand[1], e[1]) - 1; stamp(V, ['w......', '.w..www', '..ww..w', '..w.w.w', '.w...w.', '.w.www.', 'w.w...w'], { w: A.ash[3] }, x + 2.6, y + 9, 6, G.back); } },
  pose: { hip: [-1.6, -0.6], lean: 9, yaw: 38, ...SHAFT(15, -45), handF: 'fist', holdF: { k: 'spear', a: 0 }, fn: [-5, ANK, 0], ff: [6, ANK, 0], zF: 0 },
  idle: { shift: 0.8, sway: 1.4, rise: 0.6 }, walk: { st: 2, tw: 3, roll: 6, lean: 2, bob: 0.8, lift: 0.6, knee: 1.2, cw: 8, hold: (o, i) => { o.noWeb = true; o.holdF = { k: 'spear', a: 0, up: [0, 2, 3, 2, 0, 2, 3, 2][i] }; } },
  // NOW! …and his back goes
  gesture: (b, P) => [[b, 5, 1], [P({ noWeb: true, hip: [-2, 0.4], lean: 0, hd: -8, sy: 2, ...SHAFT(15, -52), face: 'wide' }), 8, 1], [P({ noWeb: true, hip: [1, -1.8], lean: 12, hf: [17, -52], hn: [22, -47], handN: 'point', face: 'wide' }), 40, 0], [P({ noWeb: true, hip: [1, -2], lean: 13, hf: [17, -51], hn: [20, -42], handN: 'open', face: 'n' }), 24, 0], [P({ noWeb: true, hip: [-1, -2.4], lean: 20, hd: 8, hf: [16, -46], hn: [-6, -34], elN: -1, handN: 'open', face: 'squint' }), 44, 1], [P({ noWeb: true, hip: [-1.6, -1], lean: 13, hn: [2, -33], handN: 'open' }), 12, 1], [b, 10, 0]],
  talk: words({ lean: 7, noWeb: true, hn: [18, -42], handN: 'open' }, { lean: 5, noWeb: true, hn: [19, -46], handN: 'point', hd: -8 }, { lean: 8 }),
});

// HARKE and NELL: two of a trade. He carries the axe; she carries the map, the lamp and the conversation
const WOLF = mat([LIN[0], LIN[1], LIN[2], LIN[3], LIN[3]], 2);
person('harke', {
  B: { torso: 17.8, thi: 16.8, shi: 16, shr: 9.2, cw: 1.16, cd: 1.12, ww: 1.1, wd: 1.06, belly: 2, arm: 1.2, leg: 1.08, ua: 9.6, hunch: 1.6 }, skin: M.skin, front: true, neck: 3,
  legs: { R: M.brownD, boot: M.hideD, kind: 'tall' },
  arm: { S: M.grey, kind: 'rolled', roll: 0.52, skin: M.skin, hand: H.skin, strap: M.hideD },
  cloth: { kilt: { n: 14, kn: 5, ring: true, u: 4, rf: 5.2, rs: 7, fl: 0.7, off: 1, drop: () => 12, paint: (q) => (q.end < 1.2 ? H.leather[1] : drape(M.hide, { pl: 2 })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3 && u < 5.2) return as < 2 ? IRON[5] : M.hideD(v, 1); if (as > 2.4 && as < 3.6) return H.leather[2]; return u > 5.2 ? M.hide(v) : M.brownD(v); },
  // the wolf he wears: over both shoulders, in tufts, each tuft lit down the side the light is on
  collar: (V, g) => { drawRings(V, g, [[12.4, 7.8, 11.4, 0], [14.6, 7.2, 11, 0], [16.6, 5.8, 8.4, 0], [18.6, 4.2, 5, 0]], (q) => WOLF(q.v, q.i < 1.7 && ((q.a + 720) / 17) % 1 > 0.66 ? -1 : 0), G.collar, { bias: 5 }); for (let d = 86, i = 0; d < 215; d += 23, i++) { const q = surf(g, 12.6 - (i & 1), d, i ? 5.2 : 4); if (q[2] < -3) continue; stamp(V, ['wWWs', 'wWss', '.Ws.', '.s..'], { W: LIN[3], w: LIN[2], s: LIN[1] }, q[0], q[1] + 1.4, q[2] + 9, G.collar); } },
  extra: (V, g) => { buttons(V, g, [6.6, 8.8], 158, IRON[5], IRON[3]); },
  pose: { hip: [-1.4, 0], lean: 3, yaw: 40, hn: [7.2, -32], handN: 'fist', holdN: { k: 'axe', a: 153.5, len: 28, side: 1 }, hf: [13, -43.6], handF: 'fist', fn: [-6, ANK, 0], ff: [7.6, ANK, 0] },
  idle: { shift: 1.2 }, walk: { tw: 9, roll: 10, lean: 3, bob: 1.2, cw: 10 },
  // the axe let down, and he works his beard with the other hand, which means that he is thinking
  gesture: (b, P) => { const C = (hf, o) => P({ hf, handF: 'cup', zF: 8, elF: 1, hn: [4, -27], holdN: { k: 'axe', a: 118, len: 24, side: 1 }, hd: 8, lean: 5, ...o }); return [[b, 5, 1], [C([9, -48.6], { face: 'squint' }), 10, 0], [C([9.6, -46.8], { face: 'squint' }), 6, 0], [C([9, -48.6], {}), 6, 0], [C([9.6, -46.8], {}), 16, 1], [b, 14, 0]]; },
  talk: words({ lean: 5, hf: [16, -26], handF: 'open' }, { lean: 2, hf: [17, -29], handF: 'splay' }, { lean: 3 }),
});
person('nell', {
  B: { torso: 15.4, thi: 14.8, shi: 14.2, shr: 6.7, shu: 2.3, cw: 0.92, cd: 0.92, ww: 0.8, wd: 0.86, hipw: 1.02, hipd: 1.04, bust: 1.5, arm: 0.86, leg: 0.88, hr: 2.9, foot: 0.9, ua: 8.4, fa: 7.9 }, skin: M.skin, front: true, neck: 2,
  legs: { R: M.slate, boot: M.brown, kind: 'tall' },
  arm: { S: M.linen, kind: 'rolled', skin: M.skin, hand: H.skin, strap: M.hide },
  cloth: { coat: { n: 12, kn: 6, a0: -150, a1: 150, u: 4.2, rf: 4.6, rs: 6, fl: 0.7, off: 0.8, drop: () => 15, rip: 1, paint: (q) => (!q.back && q.edge < 0.34 ? F.slate[4] : drape(M.slate, { pl: 2, line: M.brown })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3.2 && u < 5) return as < 1.4 ? GOLD[3] : M.hide(v, 0); if (u > 5 && as < lerp(1, 3.4, clamp((u - 5) / 9))) return M.linen(v); return M.slate(v, as < 4.4 && u > 5 ? 1 : 0); },
  collar: (V, g) => drawWrap(V, g, A.crimson, { h: 0.2 }),
  extra: (V, g) => { const q = surf(g, 4, 84, 1); stamp(V, ['.bb.', 'bBBb', 'bBBb', 'bbbb'], { b: H.leather[3], B: H.leather[4] }, q[0], q[1] + 2, q[2] + 2);
    const h = surf(g, 6.4, 34, 1.4); stamp(V, ['....wh', 'sSSSwh', 'WSSswh', 'WSs.wh', '.W..wh', '....wh', '....wh', '....wh', '...wh.', '...wh.', '...wh.', '..Hh..'], { W: SILV[4], S: SILV[2], s: IRON[4], w: A.ash[3], h: A.ash[1], H: A.ash[2] }, h[0] - 3, h[1] + 1, h[2] + 1.4, G.back); },
  pose: { hip: [-1, 0], lean: 2, yaw: 40, hn: [9.6, -34], handN: 'fist', holdN: { k: 'lantern' }, hf: [14, -43], handF: 'fist', holdF: { k: 'map' }, zF: -1 },
  idle: { hold: (o, i, b, s) => { o.holdN = { k: 'lantern', sw: rnd(s * 0.6) }; } },
  walk: { tw: 7, roll: 7, lean: 3, bob: 1, cw: 11, hold: (o, i) => { o.holdN = { k: 'lantern', sw: [1, 0, -1, 0, 1, 0, -1, 0][i] }; } },
  gesture: (b, P) => [[b, 5, 1], [P({ hf: [12, -50], hd: 8, face: 'squint', holdF: { k: 'map' } }), 26, 0], [P({ hf: [11, -48], hd: 8, face: 'squint', holdF: { k: 'map' } }), 20, 0], [P({ hf: [15, -43], hd: -8, lean: -2 }), 16, 1], [b, 12, 0]],
  talk: words({ lean: 4, hf: [15, -45] }, { lean: 0, hf: [16, -42], hd: -8 }, { lean: 2, hf: [14, -44] }),
});

// ---------------------------------------------------------------- Master Pell's household (src/lore.js PELL)
// PIP CARROW, who keeps the horn by the door: one blast if they come. He has never had to blow it
const PIP = { torso: 13.6, thi: 12, shi: 11.6, ua: 7.4, fa: 6.9, shr: 6.2, cw: 0.84, cd: 0.9, ww: 0.84, wd: 0.88, arm: 0.8, leg: 0.84, foot: 0.96, hr: 2.6 };
person('pip', {
  B: PIP, skin: M.skin, front: true, neck: 2,
  legs: { R: M.brown, boot: M.hideD, kind: 'short' },
  arm: { S: M.cream, kind: 'rolled', skin: M.skin, hand: H.skin },
  cloth: { shirt: { n: 14, kn: 4, ring: true, u: 4, rf: 4.6, rs: 5.8, fl: 0.7, off: 0.8, drop: () => 7.4, paint: (q) => (q.end < 1 ? F.cream[1] : drape(M.cream, { pl: 2 })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3 && u < 4.6) return M.hideD(v, 0); if (u > 4.6 && u < 15.6 && !(u > 11 && as < (u - 11) * 0.9)) return as < 0.5 ? F.olive[1] : OLIVE(v); return M.cream(v); },
  extra: (V, g, p) => { const a = surf(g, 14.6, 128, 1), hip = p.hang && g.at(1.2, 1, 6), h = p.blow || (hip ? [hip[0] - 4, hip[1] + 1] : [g.armN.hand[0] - 3, g.armN.hand[1] - 3]), b = p.blow ? [h[0] + 2, h[1] + 3] : h; for (let i = 0; i <= 10; i++) stamp(V, ['r'], { r: H.leather[i & 1 ? 4 : 3] }, lerp(a[0], b[0], i / 10), lerp(a[1], b[1], i / 10), 9, G.small); if (hip) IT.horn(V, h, 9.4, {}); buttons(V, g, [6.4, 8.8], 172, GOLD[4], GOLD[2]); },
  pose: { hip: [-1, 0], lean: 3, yaw: 38, hn: [1.4, -24], handN: 'open', holdN: { k: 'horn', dx: -4, dy: -3 }, hf: [9.4, -31], handF: 'fist', holdF: { k: 'tome' }, fn: [-4, ANK, 0], ff: [5, ANK, 0] },
  idle: { shift: 1.3 }, walk: { tw: 8, roll: 7, lean: 3, bob: 1.6, lift: 1.3, cw: 9 },
  gesture: (b, P) => { const T = (o) => { const p = P({ handN: 'fist', hd: -8, zN: 3, ...o }), g = solve(p, { ...B0, ...PIP }), m = [g.neck[0] + 3.4, g.neck[1] - 5.4]; p.blow = m; p.hn = [m[0] + 5, m[1] + 6]; p.holdN = { k: 'horn', dx: -5, dy: -6 }; return p; }; return [[b, 4, 1], [T({ lean: -3, sy: 1 }), 8, 0], [T({ lean: -6, sy: 2, face: 'squint', hip: [-1.6, 0.4] }), 46, 0], [P({ lean: 2, face: 'grin' }), 14, 1], [b, 8, 0]]; },
  talk: words({ lean: 4, hn: [15, -36], elN: 1, zN: 3, handN: 'splay', holdN: undefined, hang: 1, hd: -8 }, { lean: 1, hn: [14, -33], elN: 1, zN: 3, handN: 'open', holdN: undefined, hang: 1 }, { lean: 3, face: 'grin' }),
});
// JORY TALLIS, keeper of the armoury's keys. He took them with him
person('tallis', {
  B: { torso: 17, thi: 15.4, shi: 14.8, shr: 8.4, cw: 1.1, cd: 1.08, ww: 1.16, wd: 1.12, belly: 6, arm: 1.06, leg: 1.02, hr: 3.4 }, skin: M.skin, front: true, neck: 2.9, headF: 0.3,
  legs: { R: M.slate, boot: mat(F.black, 2), kind: 'tall' },
  arm: { S: mat(LIN, 1), kind: 'rolled', skin: M.skin, hand: H.skin, strap: M.hide },
  cloth: { apron: { n: 9, kn: 6, a0: 108, a1: 250, u: 4, rf: 7.6, rs: 8, fl: 0.3, off: 0.8, f0: 0.3, drop: () => 19, group: G.apron, bias: 0.6, paint: (q) => (q.back ? H.leather[1] : q.edge < 0.24 || q.end < 1 ? H.leather[2] : drape(M.hide, { pl: 3, off: 1, from: 0.3 })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3 && u < 5) return M.hideD(v, 1); if (u > 5 && u < 13 && as < lerp(6.6, 4.4, clamp((u - 5) / 8))) return M.hide(v, u > 12 ? 1 : 0); if (u >= 13 && as > 3 && as < 4.6) return M.hide(v, 0); return M.linen(v); },
  // the other hoop goes over his shoulder, and the keys of it hang down his back
  extra: (V, g, p) => { const a = surf(g, 16.4, 60, 1.4), k = g.at(10, -7.6, 0), sw = p.swingN > 1 ? 1 : 0; bar(V, [a[0], a[1]], [k[0] - 1, k[1] - 1], 1.6, 1.6, 12, IRON[5], G.small); [[-5, 0, 0], [-2, 2, 1], [1, 3, 2]].forEach(([dx, dy, i]) => V.sprite(KEYS[i], rnd(k[0]) + dx - sw, rnd(k[1]) + dy - 2, -8 + i * 0.1, G.back)); },
  pose: { hip: [-1.6, 0], lean: 0, yaw: 42, hf: [18, -42], handF: 'fist', holdF: { k: 'keys' }, hn: [1, -32], elN: 1, zN: 6, handN: 'fist', fn: [-5, ANK, 0], ff: [6.6, ANK, 0] },
  idle: { hold: (o, i, b, s) => { o.holdF = { k: 'keys', sw: rnd(s * 0.7) }; } },
  walk: { tw: 8, roll: 10, lean: 2, bob: 1, lift: 0.8, cw: 9, hold: (o, i) => { o.holdF = { k: 'keys', sw: [1, 0, -1, 0, 1, 0, -1, 0][i] }; } },
  gesture: (b, P) => { const K = (x, y, o) => P({ hf: [18, -47], hn: [x, y], handN: 'pinch', zN: 3, hd: 8, face: 'squint', ...o }); return [[b, 5, 1], [K(16, -36), 12, 0], [K(18, -34), 9, 0], [K(15, -35), 9, 0], [K(19, -35), 12, 0], [P({ hf: [18, -51], hd: 0, face: 'smile' }), 22, 1], [b, 8, 0]]; },
  talk: words({ lean: 3, hf: [18, -44] }, { lean: 0, hf: [19, -42] }, { lean: 1 }),
});
// ONDINE, who sang in the Sanctuary once, and still dresses for it: a white surplice with bell sleeves over a wine cassock, a plait to the waist, a
// psalter she knows by heart and holds shut, and one hand at her throat, where the singing was
const CASSOCK = mat(A.crimson, 1, [0.2, 0.7, 0.95]), LAWN = mat([LIN[1], LIN[2], A.ivory[2], A.ivory[3], A.ivory[4]], 3, [0.16, 0.56, 0.86]);
const plait = (V, g) => { const a = surf(g, 16.6, 116, 1), m = surf(g, 13, 146, 1.4), b = surf(g, 3.6, 150, 2), P = { L: F.grey[4], l: F.grey[3], d: F.black[2] }; for (let i = 0; i < 8; i++) { const t = i / 7, q = t < 0.3 ? [lerp(a[0], m[0], t / 0.3), lerp(a[1], m[1], t / 0.3)] : [lerp(m[0], b[0], (t - 0.3) / 0.7), lerp(m[1], b[1], (t - 0.3) / 0.7)]; stamp(V, i & 1 ? ['lL.', 'dlL', '.dl'] : ['.Ll', 'Lld', 'ld.'], P, q[0], q[1], 12.4 + i * 0.05, G.small); } stamp(V, ['WWW', 'ldl', '.l.', '.d.'], { ...P, W: LIN[4] }, b[0], b[1] + 3, 13, G.small); };
person('ondine', {
  B: { torso: 16, thi: 15.4, shi: 14.8, shr: 6.6, shu: 2.3, cw: 0.88, cd: 0.9, ww: 0.76, wd: 0.84, hipw: 1, hipd: 1.02, bust: 1.5, arm: 0.84, leg: 0.84, ua: 8.5, fa: 8, foot: 0.88, hr: 2.7 }, skin: M.skin, robe: true, front: true, neck: 2, maneZ: 12,
  legs: { R: CASSOCK, boot: mat(F.black, 2), kind: 'shoe' },
  arm: { S: LAWN, kind: 'wide', mouth: 4, fall: 8.4, under: CASSOCK, hand: H.skin },
  cloth: { gown: { n: 18, kn: 8, ring: true, u: 4, rf: 4.6, rs: 5.9, fl: 0.7, open: 2, off: 1.2, drop: () => 31.6, rip: 1, floor: 1.6, paint: (q) => drape(CASSOCK, { pl: 2, folds: true, hem: [1, [A.crimson[0], A.crimson[1], A.crimson[1], A.crimson[2], A.crimson[2]]] })(q) },
    surplice: { n: 18, kn: 6, ring: true, u: 4.4, rf: 5.2, rs: 6.5, fl: 0.9, off: 1.4, drop: () => 15.4, rip: 1, bias: 5, paint: (q) => (q.back ? LIN[1] : q.end > 1.2 && q.end < 2.2 ? A.ivory[2] : drape(LAWN, { pl: 2 })(q)) } },
  trunk: ({ u, v }) => (u > 15 && u < 16 ? A.ivory[2] : LAWN(v)),
  collar: (V, g) => drawRings(V, g, [[15.6, 4.2, 5.4, 0.2], [17.4, 3.8, 4.4, 0.2], [18.4, 3.4, 3.8, 0.4]], (q) => (q.back ? A.crimson[0] : CASSOCK(q.v)), G.collar, { a0: -150, a1: 150, bias: 0.6 }),
  extra: (V, g) => plait(V, g),
  pose: { hip: [-0.8, 0], lean: 1, yaw: 38, hn: [4.4, -45.4], elN: 1, handN: 'open', hf: [11.4, -34], handF: 'fist', holdF: { k: 'psalter' }, fn: [-3.6, ANK, 0], ff: [5, ANK, 0] },
  idle: { shift: 0.7, sway: 0.7 }, walk: { st: 2, tw: 3, roll: 4, lean: 1, bob: 0.4, lift: 0.7, cw: 11, cx: 0.3 },
  gesture: (b, P) => [[b, 6, 1], [P({ hn: [10, -44], lean: -1, hd: -8, face: 'talk', sy: 1 }), 14, 1], [P({ hn: [16, -47], handN: 'cup', lean: -4, hd: -8, face: 'wide', sy: 1 }), 50, 0], [P({ hn: [17, -49], handN: 'cup', lean: -5, hd: -8, face: 'talk', sy: 1 }), 26, 0], [P({ hn: [17, -49], handN: 'cup', lean: -5, hd: -8, face: 'wide', sy: 1 }), 50, 0], [P({ hn: [10, -44], lean: 1, hd: 0 }), 16, 1], [b, 14, 0]],
  talk: words({ lean: 2, hn: [14, -42], handN: 'open' }, { lean: 1, hn: [13, -40], handN: 'cup' }, { lean: 2, face: 'n' }),
});
export const PACKS = { rival: ['ormolu', 'pomfret'], wanderers: ['pike', 'bettany', 'lark', 'odo', 'harke', 'nell'], household: ['pip', 'tallis', 'ondine'] };
void add; void peel; void frameOf; void rimOf; void SILV;
