// The Clockwork Tower (src/areas/clock.js), every room but the Pendulum Knight's painted whole on the mason (tools/art/mason.mjs): the house's plum
// stone and oak and blue glass (spirework.mjs), and the castle's great clock standing in it (clockparts.mjs). What goes, goes: the wheels, weights and
// pendulums are only listed here (`works`), and src/clockair.js runs them on one beat.
import * as Z from './clockparts.mjs';
import * as CW from './clockwork.mjs';
import * as Q from './skywork.mjs';
import * as S from './stackwork.mjs';
import * as BK from './books.mjs';
import * as X from './wallworks.mjs';
import * as W2 from './wallgear.mjs';
import * as G2 from './gaol.mjs';
import * as L from './labwork.mjs';
import * as C from './marble.mjs';
import * as K2 from './keepparts.mjs';
import * as S2 from './spireparts.mjs';
import { DEEPB } from './spirework.mjs';
import { fin, clearOf, free, own, W } from './spire.mjs';
import { Mason, FB, velv, GIL, GILD, course, dado, ribs, colonnade, pier, niche, louvre, storm, chain, brazier, branch, cloths, mk, stains, M, E, F, A, GD, IR, hash, clamp, vnoise, lerp, quad, disc, inRect, arch, ring, TILE, mod, box } from './spirework.mjs';
import { statueKnight, stand } from '../panels/_statue.mjs';
import { vee as veeOf } from '../heraldry.mjs';
import { hearth } from '../phobos/barbican.mjs';
import { glassLantern } from '../phobos/mansion.mjs';
import { keg } from '../phobos/barracks.mjs';
import { T as TI } from '../../../src/rooms.js';
const { sin, cos, asin, abs, max, min, floor, ceil, round, sqrt, hypot, PI } = Math, f = 368, { IRL } = S, R1 = { g60: 105, g32: 56, g24: 42, g16: 28, g10: 17.5 };

const veeOn = (I, x, y, n) => veeOf(I, x, y, n, E.gold.slice(1), { ink: velv.R[0] });

// ---------------------------------------------------------------- how a room is begun, and ended
const room = (r, o = {}) => { const B = mk(r, { floor: 'flags', plat: 'timber', under: 'corbels', fade: [8, 150], deep: 2.2, uch: [23, 26], ucl: [44, 84], ...o }); if (o.wall !== false) W(B, 0, { mt: { ...FB.HW, b: FB.HW.b - 0.2 } }); B.works = []; walls(B); if (o.doors !== false) doorLamps(B, r); return B; }, over = (B, fn) => (B.more ||= []).push(fn);
const pool = (B, x, y, o = {}) => { B.P.lamps.push({ in: o.in || B.storey(x, y), x, y: y + 2, z: 40, r: o.r ?? 176, k: (o.k ?? 1.9) * 0.78, rake: o.rake ?? 1, free: 1 }); return B; }, lit = (B) => { const l = B.P.lamps[B.P.lamps.length - 1]; if (l) l.free = 1; };
const cool = (B, x, y, o = {}) => { B.P.lamps.push({ in: o.in || B.storey(x, y), x, y, z: 60, r: o.r ?? 170, k: o.k ?? 0.6, key: 3, rake: 1, free: 1 }); return B; };
// the lamps: brass on the walls, a lantern on its chain, green shades over what is read, iron where the work is
const walls = (B) => { const brass = B.torch; B.torch = (x, y, q = {}) => { brass.call(B, x, y, { z: q.z, r: 150 }); lit(B); return pool(B, x, y, q); }; return B; };
const iron = (B, x, y, o = {}) => { Mason.prototype.torch.call(B, x, y, { r: 190, k: 2.6, ...o }); lit(B); return B; }, lamp = (B, x, y, top, o = {}) => { C.lantern(B, x, y, top, { r: 150, ...o }); lit(B); return pool(B, x, y + 8, { r: 190, k: 2, ...o }); }, green = (B, x, y, top, o = {}) => { S.hangLamp(B.K, x, y, top); return pool(B, x, y + 14, { r: 170, k: 1.9, ...o }); };
const dusk = (B, L, k = 1.3) => { for (const [y0, y1] of L) B.dusk(16, B.P.W - 16, y0, y1, k); };
const window_ = (B, x, foot, w, h, o = {}) => storm(B.K, x, foot, w, h, { n: w < 54 ? 1 : w < 84 ? 2 : 3, r: 150, ...o });
const go = (B, ...L) => { for (const q of L) if (Array.isArray(q[0])) B.works.push(...q); else B.works.push(q); return B; };
// a lantern on a bracket by every door in an end wall: where there is a way out there is a light. It hangs clear of the
// doorway's crown, which stands 36 px out from the room's end and 116 over the floor at most (tools/art/doors/frames.mjs):
// the bracket is made fast to the wall over the crown and reaches out past it, held up by a stay from above; where a ledge
// comes over the place, it hangs from the ledge. Bracket and lantern go up last (K.hung), before whatever the room has
// behind them; and where the room's own light turns out to burn there already, that is the door's light and none is hung.
const BRK = { ...IRL, b: 1.1, amp: 1.8, rim: undefined, tex: 'none' }, LAMP = { near: 30, over: 60 };
function doorLamps(B, r) {
  const { K, P } = B, said = (why, e, F) => { if (process.env.LAMPS) console.log(why, r.id, e > 0 ? 'west' : 'east', F); };
  for (const d of r.doors || []) {
    const F = d.y + d.h, e = d.x > 0 ? -1 : 1, w = e > 0 ? 16 : P.W - 16, x = w + e * 34, y = F - 102, air = (X, a, b) => { for (let j = a >> 4; j <= b >> 4; j++) if (B.at(X >> 4, j) !== TI.AIR) return false; return true; };
    const arm = y > 60 && clearOf(B, min(w, x + e * 12), y - 44, max(w, x + e * 12), y + 14, 4) && air(w + e * 8, y - 45, y + 12) && air(x, y - 45, y + 12);
    const over = [1, 2, 3].map((k) => (y >> 4) - k).find((j) => B.at(x >> 4, j) !== TI.AIR), ledge = !arm && y > 60 && over && B.at(x >> 4, over) === TI.PLAT && over * TILE + 14 < y - 8 && air(x, y - 8, y + 12) && clearOf(B, x - 12, y - 16, x + 12, y + 14, 4);
    if (!arm && !ledge) { said('no lamp', e, F); continue; }
    const n = P.lamps.length; P.lamps.push({ x, y: y + 12, z: 34, r: 120, k: 2, key: 1, rake: 1, free: 1, door: 1, in: B.storey(x, y) }); pool(B, x + e * 2, y + 10, { r: 130, k: 1.7 }); const mine = P.lamps.slice(n);
    K.hung.push(() => {
      const by = (q) => abs(q.x - x) < LAMP.near && abs(q.y - y) < LAMP.over; if (P.lights.some(by) || P.lamps.some((q) => q.z === 34 && !q.door && by({ x: q.x, y: q.y - 12 }))) { for (const q of mine) P.lamps.splice(P.lamps.indexOf(q), 1); said('lit already', e, F); return; }
      if (arm) { K.timber(w, y - 25, x + e * 5, y - 25, 3.4, BRK, { z: 24, wob: 0, rough: 0, sq: 1 }); K.timber(w + e, y - 41, x - e * 5, y - 26, 2.4, BRK, { z: 23, wob: 0, rough: 0 }); K.slab(quad(e > 0 ? w : w - 4, y - 44, 4, 25), BRK, { z: 25, bev: 1.4 }); }
      chain(K, x, arm ? y - 24 : over * TILE + 2, y - 2); glassLantern(K, x, y, { z: 26 }); });
  } }
// (the rails of a flight go up in front of whatever turns behind it)
const end = (B, air = {}) => { if (B.works.length && B.flights.length) over(B, (G) => { const K0 = B.K; B.K = G; for (const q of B.flights) B.under(q, 1); B.K = K0; }); return end0(B, air); };
const end0 = (B, air = {}) => fin(B, { fires: [...B.hearths.filter((h) => !h.won).map((h) => [h.x, h.y - 6, 1]), ...B.P.lights.filter((l) => l.lamp === 2).map((l) => [l.x, l.y, 0])].slice(0, 9), works: B.works, ...(B.works.some((q) => q[1] === 'g60' || (q[0] === 'pen' && q[4] > 30) || (q[0] === 'wt' && q[5] === 'g')) ? { great: 1 } : {}), ...(B.r.kind === 'save' || B.r.kind === 'warp' || B.r.kind === 'secret' ? {} : { tick: 1 }), ...air });
// the angle that sets a wheel dy lower than the one it turns with, to its right (d 1) or left (-1)
const to = (a, b, dy, d = 1) => { const e = asin(clamp(dy / (R1[a] + R1[b]), -1, 1)); return d > 0 ? e : PI - e; };
const chainOf = (x, y, k0, L, o) => { let p = k0; return CW.train(x, y, k0, L.map(([k, dy, d = 1, tone, from]) => { const q = [k, to(from !== undefined ? (from === 0 ? k0 : L[from - 1][0]) : p, k, dy, d), tone, from]; p = k; return q; }), o); };
const DARK = { ...IRL, b: 1.25, amp: 2 }, walks = (B, fn) => { for (let j = 3; j < B.r.h - 3; j++) { let a = null; for (let i = 0; i <= B.r.w; i++) { const p = i < B.r.w && B.at(i, j) === TI.PLAT; if (p && a === null) a = i; if (!p && a !== null) { if (i - a > 9) fn(a * TILE, i * TILE, j * TILE); a = null; } } } };
const dims = (T) => T.map((w) => [...w.slice(0, 6), 'dim', w[7]]);   // a train far back in the dark
// what a train's arbors turn in: a stay behind each, from rail to rail
const stays = (K, T, y0, y1, o = {}) => { for (const [, k, x, y] of T) Z.stay(K, x, typeof y0 === 'function' ? y0(x, y) : y0, typeof y1 === 'function' ? y1(x, y) : y1, [y], { w: k === 'g60' ? 15 : k === 'g32' ? 10 : 7, ...o }); };
const deep = (B, x0, x1, y0, y1, o = {}) => { const { K } = B, w = x1 - x0, cx = (x0 + x1) / 2; niche(K, cx, y1, w, y1 - y0, { p: 0.72, mt: NAVY, ...o }); }, NAVY = { ...DEEPB, R: E.sky.slice(1, 8), b: 1.5, amp: 3 };
const plinth = (K, x0, x1, y) => { K.slab(quad(x0, y - 26, x1 - x0, 5), FB.HTL, { z: -4, bev: 1.8, h: 2.6 }); K.stones(inRect(x0, y - 21, x1 - x0, 21), [x0, y - 21, x1, y], FB.HT, { ch: [21, 21], cl: [34, 58], z: -8, seed: x0 + y, tone: 0.6, gone: 0, roll: 0.6 }); };
const can = (K, x, y, z = 14) => { K.slab([[x - 6, y], [x + 6, y], [x + 4, y - 9], [x + 1.5, y - 12], [x - 1.5, y - 12], [x - 4, y - 9]], Q.BRASS, { z, bev: 2.4, h: 3.4 }); K.timber(x + 3, y - 8, x + 15, y - 17, 1.8, Q.BRASSL, { z: z + 1, wob: 0, rough: 0 }); K.timber(x - 5, y - 3, x - 9, y - 8, 1.6, Q.BRASSD, { z, wob: 0, rough: 0 }); };
const JK = new Map(), jackman = (P, x, y, o = {}) => { const k = JSON.stringify(o); if (!JK.has(k)) JK.set(k, statueKnight({ H: 116, R: E.bronze, age: E.verdigris, helm: 'horned', stance: 'sword', weather: 0.35, plinth: { h: 18, R: E.hall, vee: false }, ...o })); stand(P.back, JK.get(k), x, y, { sx: 5, sy: 3 }); };

// ---------------------------------------------------------------- 6x  the Going Train: three great wheels in a row behind the drive walk, the iron bed they stand on, what lets them go at one end and what drives them at the other
const goingTrain = (r) => { const B = room(r), K = B.K, P = B.P; free(B);
  const T1 = chainOf(600, 176, 'g60', [['g32', 124], ['g16', 4], ['g32', 0], ['g60', -124], ['g24', 124], ['g10', 4], ['g32', -4], ['g60', -124]], { d: 1 }), T2 = chainOf(600, 176, 'g60', [['g24', -34, -1], ['g32', -26, -1], ['g10', 8, -1, 'dim']], { d: 1 }).slice(1), T3 = chainOf(2010, 214, 'g60', [['g32', 84, -1], ['g16', 6, -1], ['g24', -8, -1], ['g10', 6, -1]], { d: -1 });
  const xs = [16, 268, 506, 789, 1168, 1428, 1690, 1908, 2136, 2360, 2544]; for (let i = 0; i < xs.length - 1; i++) ribs(K, xs[i], xs[i + 1], 118, 82, { foot: f });
  for (const [a, b] of [[520, 776], [802, 1155], [1181, 1415], [1922, 2122]]) deep(B, a + 8, b - 8, 70, f, { p: b - a > 300 ? 0.9 : 0.72 }); for (const x of xs.slice(1, -1)) pier(K, x, 60, f, { w: 20 });
  deep(B, 96, 248, 62, f - 50, { p: 0.8 }); window_(B, 2456, 246, 70, 176);
  // the bed
  Z.bed(K, 512, 1424, 236, f, [520, 789, 1100, 1416], { mt: DARK }); stays(K, T1.filter((w) => w[1] !== 'g60'), 247, f - 15); for (const w of T1.filter((q) => q[1] === 'g60')) { Z.stay(K, w[2], 60, 240, [w[3]], { w: 17 }); Z.arm(K, w[2] - 112, w[2] + 112, w[3], { z: -1 }); }
  Z.bed(K, 1590, 1916, 236, f, [1600, 1744, 1906], { mt: DARK }); stays(K, T3.slice(1), 247, f - 15); 
  // what drives it: a drum of cable end on behind the last great wheel, its fall gone up over the sheaves and through the wall to the well
  { const [, , x, y] = T3[0]; Z.stay(K, x, 60, f, [y], { w: 19 }); K.slab(disc(x, y, 72), { ...M.oak, b: 1.8 }, { box: box(x, y, 73), z: 3, bev: 3, h: 4 }); for (let q = 64; q > 30; q -= 7) K.slab((a, b) => { const d = hypot(a + 0.5 - x, b + 0.5 - y); return d < q && d > q - 5; }, { ...M.pale, b: 1.6 }, { box: box(x, y, q + 1), z: 5, bev: 2, h: 2.4 }); for (const X1 of [x + 72, 2360]) { X.pulley(K, X1, 62, 13, 8); } K.timber(x + 72, 49, 2544, 49, 3, { ...M.pale, b: 2 }, { z: 6, wob: 0, rough: 0 }); go(B, ['ch', x + 85, 62, y, -2]); }
  // what lets it go
  for (const w of T2) Z.stay(K, w[2], 32, 178, [w[3]], { w: 8 }); { const x = 172, y = 128; Z.stay(K, x, 32, 176, [y, y - 54], { w: 12 }); Z.arm(K, x, 268, y, {}); go(B, ['pen', x, y - 54, 214, 18, 24, 120, 0, 5], ['esc', x, y, 120]); }
  { const D1 = dims(chainOf(1138, 94, 'g24', [['g10', 40]])), D2 = dims(chainOf(772, 98, 'g16', [['g10', 26]])); stays(K, [...D1, ...D2], 32, (x, y) => y + 16, { w: 8 }); go(B, D1, D2, T1, T2, T3); } over(B, (G) => walks(B, (x0, x1, y) => Z.joist(G, x0, x1, y)));
  // the keepers' end of it: the regulator it is set by, the table with the week's rates
  go(B, Z.regulator(K, 2196, f, 164, { hr: 11, mn: 52 })); S.table(K, 2238, 2338, f, [['lamp', 0.24], ['open', 0.62, 1], ['ink', 0.9]]); S.chair(K, 2300, f, -1); S.chart(K, 2250, 210, 76, 50, 2); S.planChest(K, 2376, 2436, f, 40, 6); can(K, 2392, f - 40); 
  dado(K, 16, 254, f, 48); dado(K, 282, 500, f, 48); dado(K, 1440, 1588, f, 48); dado(K, 2148, 2540, f, 48); for (const x of [72, 98]) can(K, x + 160, f); keg(K, 1470, f - 15, 15);
  B.torch(268, 210, { z: 40 }).torch(789, 180, { z: 40 }).torch(1428, 180, { z: 40 }).torch(1690, 176, { z: 40 }).torch(2360, 214, { z: 40 }); lamp(B, 1120, 250, 208, { k: 1.8 }); pool(B, 1000, 90, { k: 1.4, r: 150 }); pool(B, 640, 90, { k: 1.4, r: 150 }); pool(B, 2010, 120, { k: 1.3, r: 150 }); 
  dusk(B, [[32, 96]]); B.back(); return end(B, { motes: [[300, 1500, 60, 340, 16], [1900, 2400, 60, 340, 8]] }); };

// ---------------------------------------------------------------- 6u  the Bell Chamber: the top of the tower, open on the burning city between its oak, the hour bell on its stage and the two bronze men who stand by it
const bellChamber = (r) => { const B = room(r), K = B.K, P = B.P, G = 320; free(B);
  for (const [x, w, h, p] of [[744, 236, 262, 0.8], [1832, 236, 262, 0.8], [1288, 344, 286, 0.9]]) louvre(K, x, x === 1288 ? 304 : 322, w, h, { gap: 9999, p, r: 260, k: 1.3 }); for (const x of [200, 484, 1036, 1540, 2092, 2376]) louvre(K, x, x === 1036 || x === 1540 ? 296 : 306, 118, 214, { gap: 21, r: 170 });
  for (const x of [64, 336, 620, 1956, 2230, 2496]) pier(K, x, 60, f, { w: 20 }); for (const x of [900, 1152, 1424, 1676]) pier(K, x, 60, x > 960 && x < 1600 ? G : f, { w: 20 });
  for (const [a, b, y] of [[16, 612, f], [628, 892, f], [1684, 1948, f], [1964, 2544, f]]) plinth(K, a, b, y); plinth(K, 964, 1596, G);
  // the cage: a tie from pier to pier, great posts under it, and the peal hung in its bays
  Z.beam(K, 16, 2544, 74, 20, { z: 16, straps: [336, 620, 900, 1152, 1424, 1676, 1956, 2230] }); for (const x of [620, 868, 1708, 1956]) Z.post(K, x, 74, f, { z: 14, w: 17, br: x === 620 || x === 1708 ? [1] : [-1], r: 40 }); for (const x of [336, 2230]) for (const s of [-1, 1]) K.timber(x + s * 12, 132, x + s * 58, 84, 11, M.oak, { sq: 1, z: 12, wob: 0, rough: 0.03 });
  for (const [x, w, h] of [[420, 46, 50], [484, 38, 42], [540, 32, 36], [2036, 32, 36], [2092, 38, 42], [2156, 46, 50]]) { K.timber(x, 84, x, 106, 4, IRL, { z: 15, wob: 0, rough: 0 }); S2.bell(K, x, 116, w, h, { z: 14, vee: 7, whole: 1, clap: 5, cast: (x < 1000 ? Z.BELL : Z.VERD).R, mt: x < 1000 ? Z.BELL : Z.VERD }); }
  // the hours: one to each side, and the hour itself
  for (const x of [744, 1832]) { const [hx, hy] = Z.hung(K, x, f, 104, 104, { mt: Z.BELL, z: 18, vee: 23, whole: 1, gap: 28 }); Z.stay(K, hx, f - 96, f, [hy], { w: 9, z: 20 }); go(B, ['ham', hx, hy, 1, 8, x > 999 ? 4 : 0]); }
  { const [hx, hy] = Z.hung(K, 1288, G, 158, 152, { mt: Z.BELL, z: 20, vee: 39, gap: 24, side: 26 }); Z.stay(K, hx - 6, G - 104, G, [hy - 6], { w: 11, z: 24 }); Z.stay(K, 2576 - hx + 6, G - 104, G, [hy - 6], { w: 11, z: 24 }); go(B, ['ham', hx - 4, hy - 6, 1, 4], ['ham', 2580 - hx, hy - 6, -1, 4, 2]); }
  // the ropes, and where the ringers hang their coats
  for (const x of [140, 164, 188]) S2.rope(K, x, 84, f - 66 - (x % 3) * 6, {}); K.slab(quad(116, 300, 96, 4), M.oak, { z: 4, bev: 1.4 }); FB.hungCoat(K, 2300, f - 104, 56, A.plum, 1, 4, 3); BK.readDesk(K, 2330, f, 3);
  iron(B, 336, 226, { z: 34 }); iron(B, 2230, 226, { z: 34 }); lamp(B, 1010, 196, 84, { z: 26 }); lamp(B, 1566, 196, 84, { z: 26 }); 
  dusk(B, [[32, 84]], 1); B.back(); for (const [x, s] of [[1086, 1], [1490, -1]]) jackman(P, x, G, { side: s, seed: s + 3 }); return end(B, { feathers: [[620, 1960, 320]], motes: [[1000, 1600, 60, 300, 8]] }); };

// ---------------------------------------------------------------- 77  the Dial Gallery: the great dial from behind, the night's light coming through it, the hands' shadow going the wrong way round
const dialGallery = (r) => { const B = room(r), K = B.K, P = B.P, cx = 1600, cy = 196, R = 146; free(B);
  const xs = [16, 220, 424, 628, 832, 1036, 1240, 1420], x2 = [1780, 1960, 2164, 2368, 2572, 2776, 2980, 3184]; for (const L0 of [xs, x2]) for (let i = 0; i < 7; i++) ribs(K, L0[i], L0[i + 1], 118, 82, { foot: f }); for (const x of [...xs.slice(1), ...x2.slice(0, -1)]) pier(K, x, 60, f, { w: x === 1420 || x === 1780 ? 26 : 20 });
  Z.backDial(K, cx, cy, R, { z: -4 }); for (const [y, r1, k] of [[cy, 330, 1.7], [330, 250, 1.1]]) P.lamps.push({ x: cx - 10, y, z: 120, r: r1, k, key: 3, free: 1, in: [32, 400] });
  // its hub: the iron bridge the motion work rides on, dark against the glass
  Z.arm(K, cx - 168, cx + 168, cy, { z: 10, mt: { ...IRL, b: 1 } }); go(B, ['hand', cx, cy, 128, 9, 1], ['hand', cx, cy, 88, 12, 0]); { const T = chainOf(cx, cy, 'g24', [['g16', 0, 1, 'dim'], ['g10', 0, 1, 'dim']], { tone: 'dim' }); go(B, T); }
  // the leading-off work, west: from the train under the floor to the dial, along the wall
  const T = chainOf(880, 244, 'g60', [['g24', -40, -1], ['g32', 38, -1], ['g16', -10, -1], ['g10', 10, -1]], { d: 1 }); stays(K, T, 60, f); for (const [, , x, y] of T) Z.arm(K, x - 34, x + 34, y, { z: -2 }); go(B, T); Q.lineShaft(K, 880, 1420, 132, [], { step: 170 }); 
  // the setters' end, east: panes for the dial in their rack, hands that were taken down, the lamps that stand behind the glass on a dark night
  Z.panes(K, 1986, f, 5); Z.spareHand(K, 2866, f, 214, 26, { gilt: 1, w: 13 }); Z.spareHand(K, 2918, f, 164, -14, { gilt: 1, w: 15 }); K2.settle(K, 2806, 2850, f); Z.casting(K, 366, f, 'III', 44); W2.crate(K, 688, f, 64, 32); W2.crate(K, 688, f - 32, 32, 32); lamp(B, 2674, 120, 32, { k: 1.5 }); for (const [x, s, h] of [[452, 'VII', 58], [520, 'II', 50], [566, 'IX', 62]]) Z.casting(K, x, f, s, h); Z.lampRow(K, 1082, 1226, f); pool(B, 640, 120, { k: 1.3 });
  S.table(K, 2192, 2336, f, [['lamp', 0.2], ['open', 0.5, 2], ['ink', 0.8]], { h: 32 }); S.chart(K, 2206, 196, 116, 78, 1); S.steps(K, 2290, f, 1, 4); Q.slate(K, 2590, 178, 150, 84, 1); S.planChest(K, 2600, 2720, f, 46, 6); can(K, 2624, f - 46); go(B, Z.regulator(K, 2402, f, 164, { hr: 11, mn: 57 })); S.steps(K, 2548, f, 1, 3);
  window_(B, 118, 262, 72, 190); window_(B, 3082, 262, 72, 190); window_(B, 2062, 236, 60, 150, { r: 110 });
  for (const [a, b] of [[16, 206], [234, 410], [438, 614], [1794, 1946], [1974, 2150], [2178, 2354], [2382, 2558], [2586, 2762], [2790, 2966], [2994, 3184]]) dado(K, a, b, f, 48); plinth(K, 1440, 1760, f); for (const s of [-1, 1]) branch(K, cx + s * 150, f, 84);
  B.torch(424, 216, { z: 40 }).torch(1036, 216, { z: 40 }).torch(2164, 216, { z: 40 }).torch(2572, 216, { z: 40 }).torch(2980, 216, { z: 40 }).torch(1960, 216, { z: 40 }); 
  dusk(B, [[32, 96]]); B.back(); cloths(P, [[322, 92, 42, 126], [526, 88, 38, 100]]); return end(B, { motes: [[1440, 1760, 50, 340, 18], [300, 1000, 60, 340, 8]], beams: [[1650, 80, f, 90, 2]], }); };

// ---------------------------------------------------------------- 75  the Pendulum Pit: three storeys of nothing, and what swings in it
const pendulumPit = (r) => { const B = room(r), K = B.K, P = B.P, F0 = 1168, X0 = 320; free(B);
  // a shaft of deep bays, storey over storey, a lit loop on the turn of each
  for (const [a, b] of [[f + 48, 768], [816, F0], [32, f]]) { for (const [x0, x1] of [[16, 196], [196, 444], [444, 624]]) ribs(K, x0, x1, a + 82, 62, { foot: b }); for (const x of [196, 444]) pier(K, x, a + 24, b, { w: 20 }); course(K, 16, 624, b + 46); }
  deep(B, 212, 428, 456, 768 - 2); deep(B, 212, 428, 852, F0 - 2); for (const [x, y, o] of [[106, 660, {}], [534, 268, {}], [534, 1040, {}]]) window_(B, x, y, 76, 190, o);
  // the cock it hangs from: a beam of iron bedded in the two walls, the escapement over it
  K.slab(quad(196, 46, 248, 14), IRL, { z: 14, bev: 3, h: 5 }); for (const x of [204, 436]) K.slab([[x - 14, 60], [x + 14, 60], [x + (x < 320 ? -8 : 8), 98], [x + (x < 320 ? -14 : 14), 98]], IRL, { z: 12, bev: 2.4, h: 3.4 }); K.slab(quad(X0 - 26, 40, 52, 26), Q.BRASS, { z: 20, bev: 3, h: 5 }); Z.stay(K, X0, 60, 176, [136], { w: 12 }); Z.arm(K, 196, 444, 176, { z: 2 });
  go(B, ['pen', X0, 82, 992, 46, 104, 480, 0, 19], ['esc', X0, 136, 480]); { const T = chainOf(X0, 136, 'g10', [['g24', 40, -1], ['g32', 30, -1]], { d: 1 }).slice(1); for (const [, , x, y] of T) Z.stay(K, x, 32, f, [y], { w: 9 }); go(B, T); }
  // the arc it is read on, let into the wall behind its bob
  K.slab((x, y) => { const d = hypot(x + 0.5 - X0, y + 0.5 - 82); return d > 1046 && d < 1056 && abs(x - X0) < 128; }, Q.BRASSL, { box: [X0 - 130, 1100, X0 + 130, F0], z: 4, bev: 1.8, h: 2.6 }); for (let i = -12; i <= 12; i++) { const e = i * 0.0098, l = i % 4 ? 7 : 13; K.timber(X0 + sin(e) * 1040, 82 + cos(e) * 1040, X0 + sin(e) * (1040 - l), 82 + cos(e) * (1040 - l), i % 4 ? 1.6 : 2.6, Q.BRASSL, { z: 3, wob: 0, rough: 0 }); }
  // each storey its own keeper's things
  dado(K, 460, 620, F0, 48); dado(K, 20, 182, F0, 48); dado(K, 460, 620, 768, 48); dado(K, 460, 620, f, 48); dado(K, 20, 182, f, 48); S.planChest(K, 470, 540, F0, 40, 6); can(K, 486, F0 - 40); BK.readDesk(K, 566, 768, 2); over(B, (G) => { Z.slot(G, 284, 356, f); Z.slot(G, 242, 398, 768); }); 
  B.torch(444, 236, { z: 40 }).torch(444, 620, { z: 40 }).torch(196, 1010, { z: 40 }); pool(B, 540, 900, { k: 1.2 }); pool(B, X0, 1080, { r: 150, k: 1.2 }); 
  dusk(B, [[32, 90], [416, 470], [816, 870]]); B.back(); return end(B, { motes: [[200, 440, 60, 1100, 22]] }); };


// ---------------------------------------------------------------- 6q  the Bearing Furnace: where the tower's bearings were cast; three taps still running into the pit
const FL = E.flame, tap = (B, x, y0, y1) => { const { K, P } = B; niche(K, x, y1 + 40, 92, 148, { p: 0.6 }); Z.tapHole(K, P, x, y0, y1, FL); P.lamps.push({ x, y: y0 + 18, z: 50, r: 170, k: 1.7, key: 1, free: 1 }, { x, y: y0 - 34, z: 40, r: 70, k: 1.3, key: 1, free: 1 }); };
const bearingFurnace = (r) => { const B = room(r), K = B.K, P = B.P, D = 320, taps = [330, 640, 950];
  const xs = [16, 176, 484, 796, 1104, 1264]; for (let i = 0; i < 5; i++) ribs(K, xs[i], xs[i + 1], 118, 82, { foot: f }); for (const x of xs.slice(1, -1)) pier(K, x, 60, x < 200 || x > 1100 ? D : f, { w: 22 }); for (const x of taps) tap(B, x, 206, 322);
  // over the pit: the ladles on their chains, the shaft that worked the bellows
  Q.lineShaft(K, 190, 1090, 74, [], { step: 150 }); for (const [x, y] of [[214, 178], [446, 150], [834, 164], [1066, 184]]) { chain(K, x, 78, y - 22, { z: 8 }); K.slab([[x - 19, y - 14], [x + 19, y - 14], [x + 14, y + 18], [x - 14, y + 18]], IRL, { z: 14, bev: 4, h: 7 }); K.slab(quad(x - 21, y - 17, 42, 5), IRL, { z: 20, bev: 1.6 }); for (const s of [-1, 1]) K.timber(x + s * 19, y - 14, x + s * 2, y - 26, 2.4, IRL, { z: 15, wob: 0, rough: 0 }); if (x < 500 && x > 300) K.glow((a, b) => b >= y - 13 && b < y - 11 && abs(a + 0.5 - x) < 15, [x - 16, y - 14, x + 16, y - 10], () => FL[1], 22); }
  for (const c of [562, 716]) { K.slab(quad(c - 26, 176, 52, 40), IRL, { z: 2, bev: 3, h: 4 }); for (let i = 0; i < 4; i++) K.slab(quad(c - 20 + i * 11, 184, 7, 28), { ...IRL, b: 1 }, { z: 6, bev: 1 }); }
  // the founders' two shores: moulds and boxes on this one, what came out of them on the other
  W2.crate(K, 84, D, 56, 30); Z.stood(K, 'g16', 134, D, { tone: 'lit' }); S.wallClock(K, 96, 150, 15, { hr: 11, mn: 53 }); L.apron(K, 60, 196); for (const [x, y] of [[1150, D], [1176, D], [1163, D - 15]]) { K.slab(disc(x, y - 8, 8), Q.BRASS, { box: box(x, y - 8, 9), z: 12, bev: 2.6, h: 4 }); K.slab(disc(x, y - 8, 3.4), { ...IRL, b: 0.7 }, { box: box(x, y - 8, 4), z: 17, bev: 1 }); } W2.crate(K, 1222, D, 48, 30); 
  for (const x of [230, 420, 640, 860, 1050]) P.lamps.push({ x, y: 352, z: 60, r: 170, k: 1.25, key: 1, free: 1 }); iron(B, 118, 214); iron(B, 1186, 200);
  dusk(B, [[32, 110]]); B.back(); return end(B, { pours: taps.map((x) => [x, 206, 330, 9]), motes: [[200, 1080, 60, 300, 8]], embers: [[170, 1110, 330]], steam: [[1010, 326, 20]] }); };

// ---------------------------------------------------------------- 6r  the Tower Door: the porter's lodge at the foot of the stair
const towerDoor = (r) => { const B = room(r), K = B.K, P = B.P; free(B); ribs(K, 16, 178, 140, 96, { foot: f }); ribs(K, 178, 400, 140, 100, { foot: f }); ribs(K, 400, 624, 140, 100, { foot: f }); for (const x of [178, 400]) pier(K, x, 60, f, { w: 20 });
  niche(K, 252, f, 104, 196, { p: 0.72 }); window_(B, 252, f - 70, 48, 110, { r: 90 }); dado(K, 190, 390, f, 46); dado(K, 16, 166, f, 46); G2.keyBoard(K, 316, 172, 60, 54, 3); S.wallClock(K, 104, 166, 17, { hr: 11, mn: 52 }); Z.chalk(K, 440, 120, 88, 58, 0);
  S.longcase(K, 356, f, 88, { hr: 11, mn: 52 }); K2.settle(K, 416, 456, f); for (const [x, c, k] of [[28, A.plum, 1], [50, F.slate, 0]]) FB.hungCoat(K, x + 14, f - 110, 52, c, k, 4, x);
  B.torch(178, 232, { z: 40 }).torch(400, 206, { z: 40 }); go(B, ['pen', 104, 186, 34, 4, 7, 60, 0, 3]); dusk(B, [[32, 100]]); B.back(); return end(B, { motes: [[190, 400, 80, 340, 7]] }); };

// ---------------------------------------------------------------- the Weight Sump: the oil that runs down the chains has to run somewhere
const sump = (r) => { const B = room(r), K = B.K, P = B.P; free(B); const xs = [16, 330, 660, 962, 1264]; for (let i = 0; i < 4; i++) ribs(K, xs[i], xs[i + 1], 122, 86, { foot: f }); for (const x of xs.slice(1, -1)) pier(K, x, 60, f, { w: 24 });
  deep(B, 352, 640, 74, f, { p: 0.8 }); Z.sandbox(K, 390, 476, f, 24, 4); Z.sandbox(K, 516, 602, f, 24, 4); go(B, ['wt', 432, 32, 92, 120, 'g', 46], ['wt', 560, 32, 128, 90, 'g', 46, 0.45]);
  // the drip pans, and the pipes that take it to the tuns
  for (const x of [432, 560]) for (const s of [-1, 1]) K.slab(quad(x + s * 44 - 2, 60, 4, f - 86), { ...IRL, b: 1.6 }, { z: -2, bev: 1 }); for (const x of [432, 560]) K.slab([[x - 40, 300], [x + 40, 300], [x + 34, 308], [x - 34, 308]], { ...IRL, b: 1.7 }, { z: -4, bev: 2, h: 3 }); Z.pipe(K, [[396, 304], [250, 304], [250, 318]]); K2.cradle(K, 196, 322, f, 27, 1); Z.pipe(K, [[596, 304], [662, 304], [662, 268], [712, 268], [712, f - 72]]); Z.oilTank(K, 736, f, 112, 74); keg(K, 44, f, 26, 34); keg(K, 92, f, 24, 30); for (const x of [128, 146]) can(K, x, f);
  // the oilers' end
  S.table(K, 996, 1062, f, [['lamp', 0.3]], { h: 28 }); can(K, 1044, f - 28, 30); Z.press(K, 1210, 1262, f, 104, 3, (y, a, b, n) => { for (let i = 0; i < 2; i++) if ((i + n) % 4) can(K, a + 8 + i * 17, y, 4); });
  iron(B, 330, 214, { z: 40 }); iron(B, 962, 250, { z: 40 }); B.torch(120, 216); lamp(B, 660, 210, 32, { z: 40 }); lamp(B, 1150, 120, 32);
  dusk(B, [[32, 100]]); B.back(); return end(B, { drips: [[252, 306, f - 60], [432, 60, f - 28], [560, 60, f - 28], [866, 60, f], [40, 60, f]], motes: [[360, 640, 60, 340, 8]] }); };

// ---------------------------------------------------------------- 6s  the Lower Stair: a bronze man who struck his last hour stands under it
const lowerStair = (r) => { const B = room(r), K = B.K, P = B.P, F0 = 768; free(B); course(K, 16, 624, 414); for (const [a, b, y0, f0] of [[16, 300, 128, 408], [300, 624, 128, 408], [16, 300, 500, F0], [300, 624, 500, F0]]) ribs(K, a, b, y0, 82, { foot: f0 }); pier(K, 300, 60, 408, { w: 20 }); pier(K, 300, 440, F0, { w: 20 });
  window_(B, 120, 316, 92, 220, { r: 180 }); deep(B, 482, 622, 66, 408, { p: 0.8 }); deep(B, 500, 596, F0 - 190, F0); dado(K, 16, 288, F0, 46);
  // the striking train's drive goes up the tower's east side, storey after storey
  const T = chainOf(560, 180, 'g32', [['g24', 86, -1], ['g16', 66, 1, '', 1], ['g32', 72, 1]], { d: 1 }); stays(K, T, 60, (x, y) => (y < 380 ? 402 : y + 52), { w: 9, cor: 1 }); for (const [, , x, y] of T) Z.arm(K, x, 624, y, { z: -2 }); go(B, T);
  for (const x of [52, 88]) keg(K, x, F0, 22, 28); W2.crate(K, 152, F0, 56, 30); B.torch(120, 640); B.torch(424, 292); B.torch(396, 640); 
  dusk(B, [[32, 90], [420, 480]]); B.back(); jackman(P, 548, F0, { age: E.verdigris, weather: 0.8, seed: 9, stance: 'rest' }); return end(B, { motes: [[320, 610, 60, 700, 14]] }); };

// ---------------------------------------------------------------- 6t  the Upper Stair: the small dial that told the ringers when
const upperStair = (r) => { const B = room(r), K = B.K, P = B.P, F0 = 1168; free(B); for (const y of [f, 768]) course(K, 16, 624, y + 46); for (const [y0, f0] of [[128, f], [510, 768], [910, F0]]) { ribs(K, 16, 210, y0, 80, { foot: f0 }); ribs(K, 210, 430, y0, 84, { foot: f0 }); ribs(K, 430, 624, y0, 80, { foot: f0 }); for (const x of [210, 430]) pier(K, x, y0 - 66, f0, { w: 20 }); }
  // the top deck: its own face, seen from behind
  Z.backDial(K, 320, 194, 92, { z: 0, mx: -0.3 }); P.lamps.push({ x: 320, y: 206, z: 90, r: 220, k: 1.5, key: 3, free: 1, in: [32, 400] }); Z.arm(K, 212, 428, 194, { z: 12, mt: { ...IRL, b: 1 } }); go(B, ['hand', 320, 194, 80, 6, 1], ['hand', 320, 194, 54, 8, 0], chainOf(320, 194, 'g16', [['g10', 0, 1, 'dim']], { tone: 'dim' }));
  // the first floor: the rod that drives it, and the train at the rod's foot
  const T = chainOf(136, 560, 'g32', [['g16', 66, 1], ['g24', -10, -1, 'dim', 0]], { d: 1 }); stays(K, T, 456, 768); go(B, T); window_(B, 536, 616 + 0, 70, 160, { r: 130 }); go(B, Z.regulator(K, 470, 768, 150, { hr: 11, mn: 54 })); dado(K, 500, 566, 768, 46);
  // the foot: ropes, and the ringers' bench
  window_(B, 524, 1040, 96, 206, { r: 190 }); K2.settle(K, 330, 410, F0); dado(K, 474, 620, F0, 46); for (const x of [36, 58, 80]) S2.rope(K, x, 774, F0 - 70 - (x % 3) * 8, {}); W2.crate(K, 120, F0, 60, 32); keg(K, 178, F0, 22, 28); G2.tally(K, 250, 990, 24);
  B.torch(430, 1050, { z: 40 }).torch(430, 606, { z: 40 }).torch(80, 236).torch(560, 236); lamp(B, 330, 500, 380, { k: 1.7 }); dusk(B, [[32, 84], [420, 470], [820, 870]]); B.back(); return end(B, { motes: [[220, 420, 60, 1100, 16]] }); };

// ---------------------------------------------------------------- 6v  the Weight Well: the drop of the tower, and three weights he can stand on
const weightWell = (r) => { const B = room(r), K = B.K, P = B.P, F0 = 1168; for (const k of ['16,26', '27,41', '3,55']) own(B, k);
  for (const y of [360, 700, 1010]) course(K, 16, 624, y); for (const [y0, f0] of [[130, 360], [470, 700], [800, 1010]]) for (const [a, b] of [[16, 218], [218, 422], [422, 624]]) { ribs(K, a, b, y0, 76, { foot: f0 }); } for (const x of [218, 422]) { pier(K, x, 60, 360, { w: 20 }); pier(K, x, 392, 700, { w: 20 }); pier(K, x, 732, F0, { w: 20 }); }
  window_(B, 526, 330, 70, 190, { r: 150 }); for (const [a, b] of [[66, 358], [398, 698], [738, F0]]) deep(B, 234, 406, a, b, { p: 0.8 }); louvre(K, 118, 660, 84, 180, { gap: 21, r: 120 });
  // the head of the well: the sheaves they hang over
  Z.beam(K, 16, 624, 52, 22, { z: 10, straps: [218, 422] }); for (const [x, y] of [[96, 880], [304, 416], [480, 656]]) { chain(K, x, 70, y - 18, { z: 10 }); K.slab((a, b) => { const d = hypot(a + 0.5 - x, b + 0.5 - y + 11); return d < 11 && d > 5; }, IRL, { box: box(x, y - 11, 12), z: 12, bev: 2.4, h: 4 }); X.pulley(K, x, 66, 14, 16); }
  over(B, (G) => { Z.greatWeight(G, 256, 352, 416, 132); Z.greatWeight(G, 432, 528, 656, 132); Z.greatWeight(G, 48, 144, 880, 132); });
  go(B, ['wt', 184, 60, 180, 560, 'b', 24], ['wt', 384, 60, 640, 420, 'a', 30, 0.3], ['wt', 592, 60, 420, 560, 'b', 24, 0.62], ['ch', 402, 60, F0 - 24, 3]);
  Z.sandbox(K, 440, 552, F0, 30, 10); Z.sandbox(K, 40, 150, F0, 30, 10); W2.coil(K, 590, F0, 46, 24); for (const [y, n] of [[300, 1], [640, 2], [960, 3]]) W2.numeral(K, n > 1 ? 554 : 60, n === 2 ? 560 : y - 40, n); B.torch(422, 236, { z: 40 }).torch(422, 580, { z: 40 }).torch(218, 960, { z: 40 });
  dusk(B, [[32, 110]]); B.back(); return end(B, { motes: [[60, 600, 60, 1100, 20]], drips: [[304, 552, F0], [480, 792, F0]] }); };

// ---------------------------------------------------------------- 6w  the Weights' Pit: where they come down past the gallery
const weightsPit = (r) => { const B = room(r), K = B.K, P = B.P, F0 = 768; free(B); course(K, 16, 624, 414); for (const [y0, f0] of [[128, f], [510, F0]]) for (const [a, b] of [[16, 224], [224, 430], [430, 624]]) ribs(K, a, b, y0, 80, { foot: f0 }); for (const x of [224, 430]) { pier(K, x, 60, f, { w: 20 }); pier(K, x, 440, F0, { w: 20 }); }
  deep(B, 60, 172, 470, F0); window_(B, 328, 304, 74, 190, { r: 150 }); deep(B, 446, 620, 66, f + 40, { p: 0.8 }); Z.sandbox(K, 72, 160, F0, 28, 4); for (const s of [-1, 1]) K.slab(quad(116 + s * 44 - 3, 60, 6, F0 - 90), { ...IRL, b: 1.6 }, { z: -1, bev: 1.4 }); X.pulley(K, 116, 60, 16, 12);
  go(B, ['wt', 116, 60, 440, 150, 'g', 28, 0.3], ['wt', 588, 60, 90, 190, 'b', 40, 0.4], ['wt', 498, 60, 150, 90, 'a', 60, 0.2]); 
  Z.slugs(K, 556, F0, 5); Z.slugs(K, 596, F0, 3, 30); over(B, (G) => Z.slot(G, 64, 168, f)); keg(K, 470, F0, 23, 30); W2.coil(K, 404, F0, 50, 24); dado(K, 236, 420, f, 44); B.torch(224, 236, { z: 40 }).torch(430, 236, { z: 40 }).torch(566, 640); lamp(B, 262, 520, 380, { k: 1.8 });
  dusk(B, [[32, 90], [420, 470]]); B.back(); return end(B, { motes: [[60, 420, 60, 740, 14]] }); };

// ---------------------------------------------------------------- 6y  the Striking Train: the barrel that counts the hours out, and the bells in the loft that say them
const strikingTrain = (r) => { const B = room(r), K = B.K, P = B.P, F0 = 768, D = 720; free(B); for (const [a, b] of [[16, 224], [224, 430], [430, 624]]) { ribs(K, a, b, 128, 80, { foot: f }); ribs(K, a, b, 520, 84, { foot: F0 }); } course(K, 16, 624, 414); for (const x of [224, 430]) { pier(K, x, 60, 408, { w: 20 }); pier(K, x, 440, x === 224 ? D : D, { w: 20 }); }
  // the barrel on its bed, the great wheel over it
  const T = chainOf(140, 306, 'g60', [['g32', -58, 1], ['g16', -14, 1]], { d: 1 }); deep(B, 26, 212, 66, 408, { p: 0.8 }); Z.stay(K, 140, 74, 408, [306], { w: 17 }); stays(K, T.slice(1), 74, (x, y) => y + 22); go(B, T); const y = D - 66; K.timber(210, 408, 210, y - 8, 4, IRL, { z: 14, wob: 0, rough: 0 }); for (const q of [440, y - 40]) K.slab(quad(202, q, 16, 7), Q.BRASS, { z: 18, bev: 2 }); Z.feet(K, [218, 422], y, D, 26); go(B, Z.barrel(K, 232, 408, y, 44, { z: 14 }));
  // the lifting pieces go up from it to three bells over the loft's head
  for (let i = 0; i < 6; i++) K.timber(252 + i * 27, 96, 252 + i * 27, y - 46, 1.4, { ...IRL, b: 2.2 }, { z: 2, wob: 0, rough: 0 }); Z.beam(K, 16, 624, 66, 18, { z: 14, straps: [224, 430] }); [[96, 78, 76], [262, 62, 60], [390, 50, 48]].forEach(([x, w, h], i) => { K.slab(quad(x - 5, 72, 10, 34), IRL, { z: 16, bev: 1.4 }); S2.bell(K, x, 118, w, h, { z: 14, vee: i ? 11 : 15, whole: 1, clap: 7, cast: Z.BELL.R, mt: Z.BELL }); const hx = x + w / 2 + 42; Z.stay(K, hx, 76, 118 + h + 26, [118 + h - 8], { w: 7, z: 10 }); go(B, ['ham', hx, 118 + h - 8, -1, 6, i * 2]); });
  dado(K, 460, 612, f, 44); louvre(K, 560, 300, 84, 180, { gap: 21, r: 110 }); deep(B, 40, 184, 470, F0, { p: 0.8 }); keg(K, 60, F0, 24, 32); S.table(K, 500, 590, F0, [['lamp', 0.3], ['open', 0.7, 1]]); can(K, 470, F0); K2.settle(K, 540, 610, f, 16);
  B.torch(486, 640); lamp(B, 486, 220, 76); pool(B, 320, 640, { k: 1.7, r: 170 }); pool(B, 150, 180, { k: 1.4 }); dusk(B, [[32, 84], [420, 480]]); B.back(); return end(B, { motes: [[200, 460, 80, 700, 12]] }); };

// ---------------------------------------------------------------- 6z  the Governor Room: two fans to eat the strike's haste, and the balls that watch them
const governorRoom = (r) => { const B = room(r), K = B.K, P = B.P, D = 320; const xs = [16, 270, 566, 862, 1264]; for (let i = 0; i < 4; i++) ribs(K, xs[i], xs[i + 1], 118, 82, { foot: i < 3 ? f : D }); for (const x of xs.slice(1, -1)) pier(K, x, 60, f, { w: 22 });
  // each fan in its collar, let into the wall
  for (const [i, x] of [418, 714].entries()) { deep(B, x - 82, x + 82, 62, f - 74, { p: 0.7 }); K.slab(quad(x - 92, f - 74, 184, 8), FB.HTL, { z: 3, bev: 2.2, h: 3 }); K.slab((a, b) => { const d = hypot(a + 0.5 - x, b + 0.5 - 186); return d < 62 && d >= 52; }, Q.BRASS, { box: box(x, 186, 63), z: -8, bev: 2.6, h: 4 }); for (let k = 0; k < 8; k++) { const e = (k + 0.5) / 8 * PI * 2; K.slab(disc(x + cos(e) * 57, 186 + sin(e) * 57, 2), Q.BRASSL, { box: box(x + cos(e) * 57, 186 + sin(e) * 57, 3), z: -4, bev: 1.2 }); } Z.stay(K, x, 62, f - 74, [186], { w: 8, z: -12 }); go(B, ['fly', x, 186, i ? 5 : 3]); }
  // the governor on its own pillar, the train that turns it
  const x = 1066, T = chainOf(x - 96, 214, 'g32', [['g16', 20, 1], ['g24', -86, -1, 'dim', 0]], { d: 1 }); stays(K, T, 60, (q) => (q < 930 ? f : D)); go(B, T); K.slab(quad(x - 34, D - 10, 68, 10), FB.HTL, { z: 12, bev: 2.4, h: 4 }); K.slab(quad(x - 27, D - 54, 54, 44), FB.HT, { z: 9, bev: 3, h: 5 }); K.slab(quad(x - 33, D - 62, 66, 9), Q.BRASS, { z: 14, bev: 2.6, h: 4 }); shield2(K, x, D - 48); go(B, ['gov', x, D - 60, 4]); K.slab((a, b) => { const X = (a + 0.5 - x) / 66, Y = (b + 0.5 - D + 100) / 12, d = hypot(X, Y); return d < 1 && d > 0.9; }, Q.BRASSL, { box: [x - 68, D - 114, x + 68, D - 86], z: 4, bev: 1 });
  window_(B, 142, 280, 76, 196, { r: 150 }); window_(B, 1196, 250, 60, 170, { r: 120 }); dado(K, 16, 256, f, 46); plinth(K, 284, 850, f); L.gauge(K, 566, 268, 9, 0.7, { z: 40 }); L.gauge(K, 862, 268, 9, 0.5, { z: 40 }); S.longcase(K, 226, f, 88, { hr: 11, mn: 54 });
  B.torch(270, 212, { z: 40 }).torch(566, 204, { z: 40 }).torch(862, 216, { z: 40 }); lamp(B, 1140, 120, 32); dusk(B, [[32, 96]]); B.back(); return end(B, { motes: [[320, 820, 60, 340, 10], [960, 1200, 60, 300, 6]] }); };
const shield2 = (K, x, y) => { K.slab([[x - 12, y], [x + 12, y], [x + 12, y + 14], [x, y + 28], [x - 12, y + 14]], { R: [...velv.R], b: 1.9, amp: 2.4, tex: 'none' }, { z: 16, bev: 2.4, h: 3.4 }); K.after.push((I) => veeOn(I, x, y + 5, 11)); };

// ---------------------------------------------------------------- 70  the Winding Room: twelve men and a capstan, every day of the year
const windingRoom = (r) => { const B = room(r), K = B.K, P = B.P, D = 320; const xs = [16, 252, 506, 790, 1074, 1470, 1690, 1904]; for (let i = 0; i < 7; i++) ribs(K, xs[i], xs[i + 1], 118, 82, { foot: xs[i] === 1074 ? D : f }); for (const x of xs.slice(1, -1)) pier(K, x, 60, f, { w: 20 });
  // the engine on its floor: two drums of cable, the falls gone up over the sheaves to the pit
  const [ex, ey] = Z.windEngine(K, 1262, D, { z: 12 }), T = chainOf(1404, 196, 'g60', [['g24', 60, 1], ['g16', -34, 1]], { d: -1 }); Z.stay(K, 1404, 60, D, [196], { w: 15, z: -4 }); stays(K, T.slice(1), 60, f); go(B, T); for (const x of [1200, 1308]) { X.pulley(K, x, 62, 14, 8); K.timber(x, ey - 40, x, 62, 2.6, { ...M.pale, b: 2.2 }, { z: 6, wob: 0, rough: 0 }); } K.timber(1200, 48, 1904, 48, 3, { ...M.pale, b: 2 }, { z: 6, wob: 0, rough: 0 });
  // the capstan's bay (the capstan itself is the game's): the cable from it, over its sheave and along
  deep(B, 526, 770, 66, f, { p: 0.86 }); X.pulley(K, 648, 66, 16, 8); go(B, ['ch', 648, 66, 346, 2]); K.timber(648, 50, 1200, 50, 3, { ...M.pale, b: 2 }, { z: 5, wob: 0, rough: 0 });
  // what the men had: bars in their rack, coats, a bench, the days chalked up
  Z.barRack(K, 836, f, 6); Z.chalk(K, 316, 150, 126, 86, 1); G2.tally(K, 966, f - 90, 36); for (const [x, c, k] of [[96, A.plum, 1], [122, F.slate, 0], [148, F.teal, 1], [174, E.carpet, 0]]) FB.hungCoat(K, x, f - 112, 56, c, k, 4, x); K2.settle(K, 86, 190, f, 17); W2.coil(K, 470, f, 60, 28); W2.coil(K, 292, f, 48, 22); keg(K, 1036, f, 24, 32); 
  window_(B, 1800, 268, 78, 196, { r: 150 }); W2.coil(K, 1740, f, 54, 26); keg(K, 1846, f, 24, 32); dado(K, 1484, 1892, f, 46); dado(K, 264, 494, f, 46);
  B.torch(252, 212, { z: 40 }).torch(790, 208, { z: 40 }).torch(1074, 190, { z: 40 }).torch(1690, 212, { z: 40 }); iron(B, 506, 212, { z: 40 }); lamp(B, 1262, 124, 32); dusk(B, [[32, 96]]); B.back(); cloths(P, [[134, 92, 44, 128]]); return end(B, { motes: [[520, 780, 60, 340, 10], [1120, 1460, 60, 300, 10]] }); };

// ---------------------------------------------------------------- 71  the Counterweight Well
const counterWell = (r) => { const B = room(r), K = B.K, P = B.P, F0 = 768; free(B); course(K, 16, 624, 414); for (const [y0, f0] of [[128, 408], [510, F0]]) for (const [a, b] of [[16, 224], [224, 424], [424, 624]]) ribs(K, a, b, y0, 78, { foot: f0 }); for (const x of [224, 424]) { pier(K, x, 60, 408, { w: 20 }); pier(K, x, 440, F0, { w: 20 }); }
  deep(B, 56, 184, 452, F0); deep(B, 240, 408, 66, 408, { p: 0.8 }); louvre(K, 540, 262, 100, 180, { gap: 21, r: 170 }); Z.beam(K, 16, 624, 50, 18, { z: 10, straps: [224, 424] });
  const L = [[84, 200, 330, 'b', 26, 0], [120, 430, 200, 'a', 40, 0.4], [156, 300, 280, 'b', 26, 0.7], [300, 90, 90, 'a', 60, 0.2], [356, 380, 170, 'b', 40, 0.5], [478, 60 + 40, 60, 'c', 60, 0.1], [596, 560, 100, 'a', 60, 0.3]]; for (const [x, y, H, k, v, ph] of L) { X.pulley(K, x, 58, k === 'c' ? 7 : 11, 12); go(B, ['wt', x, 58, y, H, k, v, ph]); }
  Z.sandbox(K, 60, 142, F0, 26, 4); over(B, (G) => { Z.slot(G, 340, 374, 304); Z.slot(G, 580, 612, 528); }); keg(K, 214, F0, 22, 28); for (const x of [250, 268]) can(K, x, F0); Z.slugs(K, 372, F0, 5); Z.slugs(K, 412, F0, 3, 30); B.torch(424, 250, { z: 40 }).torch(224, 600, { z: 40 }); lamp(B, 200, 330, 60, { k: 1.4 }); dusk(B, [[32, 90], [420, 470]]); B.back(); return end(B, { motes: [[60, 600, 60, 740, 14]] }); };

// ---------------------------------------------------------------- 72  the Regulators' Hall: every clock in the castle is set by these
const regulatorsHall = (r) => { const B = room(r, { floor: 'inlay' }), K = B.K, P = B.P, F0 = 768; free(B); course(K, 16, 624, 414); for (const [a, b] of [[16, 218], [218, 422], [422, 624]]) { ribs(K, a, b, 128, 82, { foot: f }); ribs(K, a, b, 512, 84, { foot: F0 }); } for (const x of [218, 422]) { pier(K, x, 60, f, { w: 20 }); pier(K, x, 440, F0, { w: 20 }); }
  S.panelling(K, 16, 206, F0 - 84, F0, { z: -9 }); go(B, Z.regulator(K, 122, F0, 296, { w: 88, hr: 11, mn: 55, bob: 18, amp: 13, T: 180, z: 6 })); BK.readDesk(K, 196, F0, 3); S.wingChair(K, 256, F0, E.carpet, 14);
  for (const [i, x] of [118, 270, 370, 522].entries()) go(B, Z.regulator(K, x, f, i % 3 ? 158 : 178, { hr: 11, mn: 55, wood: i % 3, ph: i * 0.8, T: 120 })); S.portrait(K, 320, 186, 1, { rx: 24, ry: 31 }); dado(K, 16, 88, f, 46); dado(K, 552, 620, f, 46); window_(B, 528, 640, 78, 190, { r: 150 });
  B.torch(218, 220, { z: 40 }).torch(422, 220, { z: 40 }).torch(218, 600, { z: 40 }); lamp(B, 372, 560, 380, { k: 1.8 }); green(B, 320, 110, 32, { k: 1.4 }); dusk(B, [[32, 84], [420, 470]]); B.back(); cloths(P, [[56, 84, 38, 120], [584, 84, 38, 120]]); return end(B, { motes: [[60, 220, 460, 740, 8], [230, 420, 60, 340, 8]] }); };

// ---------------------------------------------------------------- 73  the Carillon Loft: one man, two fists and forty bells; and the barrel that played when he was dead
const carillon = (r) => { const B = room(r), K = B.K, P = B.P, D = 320; const xs = [16, 288, 624, 784, 1264]; ribs(K, 16, 288, 122, 84, { foot: f }); ribs(K, 288, 624, 122, 88, { foot: D }); ribs(K, 624, 784, 122, 84, { foot: f }); ribs(K, 784, 1264, 122, 90, { foot: f }); for (const x of xs.slice(1, -1)) pier(K, x, 60, f, { w: 20 });
  louvre(K, 152, 292, 128, 214, { gap: 21, r: 170 }); window_(B, 704, 262, 66, 176, { r: 130 });
  // the bells, great to small along their beam, and the wires that come down from them
  Z.beam(K, 288, 1264, 58, 16, { z: 14, straps: [624, 784, 1024] }); let n = 0; for (const [x0, x1, w0, w1] of [[326, 588, 36, 22], [874, 1180, 40, 15]]) { let x = x0; while (x < x1) { const w = round(lerp(w0, w1, (x - x0) / (x1 - x0))), h = round(w * 1.05); K.timber(x, 64, x, 80, 3, IRL, { z: 14, wob: 0, rough: 0 }); S2.bell(K, x, 84, w, h, { z: 14, vee: w > 24 ? 7 : 0, loop: 1, whole: 1, clap: max(3, w / 9), cast: Z.BELL.R, mt: n++ % 5 === 3 ? Z.VERD : Z.BELL }); K.timber(x, 86 + h, x, x0 < 600 ? 154 : f - 170, 1.2, { ...IRL, b: 2.3 }, { z: 2, wob: 0, rough: 0 }); x += w + 12; } } K.slab(quad(308, 152, 296, 5), M.oakD, { z: 6, bev: 1.4 }); for (const x of [312, 596]) K.timber(x, 64, x, 154, 5, M.oakD, { z: 4, wob: 0, rough: 0 });
  Z.clavier(K, 456, D, { z: 8, down: [3, 7, 10], wy: 156 }); K2.settle(K, 428, 486, D, 15); 
  // the barrel, its keys, the wheel that turns it
  const y = f - 104; Z.feet(K, [846, 1184], y, f, 6); go(B, Z.barrel(K, 868, 1162, y, 50, { z: 8, hoops: [1012], n: 210 })); K.slab(quad(862, y - 67, 322, 6), { ...M.oakD, b: (M.oakD.b ?? 2) - 0.5 }, { z: 16, bev: 1 }); for (let i = 0; i < 20; i++) { K.timber(878 + i * 14.4, y - 61, 878 + i * 14.4, y - 51, 2.4, Q.BRASSD, { z: 17, wob: 0, rough: 0 }); } 
  const T = chainOf(1206, y, 'g24', [['g16', 60, -1, 'dim']], { d: 1 }); go(B, T); BK.pile(K, 330, D, 4, 3, 10); S.rolls(K, 590, D, 5, 2); dado(K, 16, 276, f, 46); dado(K, 638, 772, f, 46); dado(K, 1190, 1260, f, 46);
  S.standard(K, 372, D, { h: 84 }); B.torch(288, 214, { z: 40 }).torch(784, 214, { z: 40 }); lamp(B, 824, 190, 66, { k: 1.8 }); pool(B, 1010, 130, { k: 1.5 }); pool(B, 456, 210, { k: 1.8, r: 170 }); dusk(B, [[32, 72]]); B.back(); return end(B, { motes: [[330, 600, 100, 300, 8], [820, 1240, 60, 340, 10]] }); };

// ---------------------------------------------------------------- 74  the Motion Works: the wheels between the clock and its hands
const motionWorks = (r) => { const B = room(r), K = B.K, P = B.P; free(B); const xs = [16, 436, 690, 1078, 1264]; ribs(K, 16, 436, 122, 88, { foot: f }); ribs(K, 436, 690, 118, 82, { foot: f }); ribs(K, 690, 1078, 122, 88, { foot: f }); ribs(K, 1078, 1264, 118, 80, { foot: f }); for (const x of xs.slice(1, -1)) pier(K, x, 60, f, { w: 20 });
  // the plate: a sheet of iron as tall as the room, its train running before it
  Z.plate(K, 32, 44, 420, 346); for (const [x, y] of [[56, 68], [396, 68], [56, 322], [396, 322]]) { K.slab(disc(x, y, 9), Q.BRASS, { box: box(x, y, 10), z: -2, bev: 3, h: 5 }); K.slab(disc(x, y, 3), { ...IRL, b: 0.7 }, { box: box(x, y, 4), z: 4, bev: 1 }); }
  const T = chainOf(196, 190, 'g60', [['g16', 10, 1], ['g32', 60, 1, '', 1], ['g24', -90, 1, '', 1], ['g10', -30, -1]], { d: 1 }); go(B, dims(chainOf(90, 300, 'g24', [['g16', -10]])), T); 
  // the setting dial, and what is waiting to go back up
  S.dial(K, 562, 172, 44, 11, 55, 8); K.slab((x, y) => { const d = hypot(x + 0.5 - 562, y + 0.5 - 172); return d < 56 && d >= 47; }, M.oak, { box: box(562, 172, 57), z: 6, bev: 2.6, h: 4 }); Z.arm(K, 436, 520, 172, { z: 2 }); Z.spareHand(K, 726, f, 212, 26, { gilt: 1, w: 12 }); Z.spareHand(K, 782, f, 156, -12, { gilt: 1, w: 13 }); S.table(K, 448, 576, f, [['lamp', 0.84], ['open', 0.56, 1], ['ink', 0.12]], { h: 32 }); 
  Q.slate(K, 1116, 150, 110, 74, 1); S.planChest(K, 1120, 1216, f, 48, 6); can(K, 1190, f - 40); dado(K, 1092, 1252, f, 46); Z.casting(K, 838, f, 'X', 48); Z.casting(K, 884, f, 'II', 48); Z.casting(K, 962, f, 'V', 40); 
  B.torch(436, 146, { z: 40 }).torch(690, 210, { z: 40 }).torch(1078, 210, { z: 40 }); lamp(B, 404, 84, 32, { k: 1.1 }); lamp(B, 770, 116, 32, { k: 1.7 }); dusk(B, [[32, 84]]); B.back(); return end(B, { motes: [[40, 420, 60, 340, 12]] }); };

// ---------------------------------------------------------------- 76  the Clockmaker's Bench: he had every hour there is on his wall, and all of them were right
const clockmaker = (r) => { const B = room(r, { floor: 'inlay' }), K = B.K, P = B.P, D = 320; K2.roof(K, [60, 206, 480, 596], 32); S.panelling(K, 16, 624, 60, f, { z: -9 });
  // the wall of clocks
  const CL = [[118, 116, 15, 2], [166, 182, 12, 0], [96, 200, 13, 1], [232, 106, 13, 1], [286, 126, 19, 0], [344, 104, 12, 2], [396, 128, 16, 1], [452, 108, 13, 0], [250, 178, 12, 2], [420, 190, 12, 0], [506, 142, 17, 1], [552, 196, 13, 2]]; CL.forEach(([x, y, q, w], i) => { S.wallClock(K, x, y, q, { hr: 11, mn: 55, wood: w }); go(B, ['pen', x, y + q - 1, 19 + (i % 3) * 5, 4, 5 + (i % 2) * 2, [48, 60, 40][i % 3], i * 1.7, 3]); });
  // his bench: the balances under their glasses, the lamp, his glass on its arm; the lathe and the cutting engine
  S.things(K, 236, 456, D, [['lamp', 0.16], ['open', 0.4, 2]], 16); over(B, (G) => Z.benchFront(G, 224, 464, D, f)); for (const [i, x] of [382, 414].entries()) { K.slab(quad(x - 17, D - 6, 34, 6), M.oak, { z: 14, bev: 1.6 }); K.slab(quad(x - 2, D - 20, 4, 14), Q.BRASS, { z: 13, bev: 1.2 }); go(B, ['bal', x, D - 24, 7 + i * 2]); L.glass(K, (a, b) => b < D - 6 && b > D - 46 && ((a + 0.5 - x) / 16) ** 2 + (max(0, D - 30 - b) / 16) ** 2 < 1, [x - 17, D - 48, x + 17, D - 6], { z: 18 }); }
  Q.lap(K, 100, f, 1); Z.stood(K, 'g16', 540, f, { tone: 'lit' }); Z.stood(K, 'g10', 574, f, { tone: 'lit', a: 0.5 }); S.planChest(K, 484, 516, f, 38, 4); go(B, chainOf(196, 262, 'g16', [['g10', 14, -1]], {})); Z.stay(K, 196, 232, D, [262], { w: 6 }); L.goggles(K, 310, D - 2); 
  green(B, 300, 226, 32, { k: 2.1, r: 190 }); lamp(B, 560, 96, 32, { k: 1.5 }); lamp(B, 60, 130, 32, { k: 1.6 }); dusk(B, [[32, 70]]); B.back(); return end(B, { motes: [[240, 460, 80, 310, 8]] }); };

// ---------------------------------------------------------------- the small rooms
const chamber = (fn, o = {}) => (r) => { const B = room(r, o.S), K = B.K, P = B.P; if (!o.bare) { ribs(K, 16, 176, 160, 100, { foot: f }); ribs(K, 176, 464, 160, 118, { foot: f }); ribs(K, 464, 624, 160, 100, { foot: f }); for (const x of [176, 464]) pier(K, x, 160, f, { w: 20 }); dado(K, 16, 624, f, 44); } const D = fn(B, K, P) || {}; dusk(B, [[32, 100]]); B.back(); (B.then || []).forEach((g) => g(P)); return end(B, D); }, lampsAt = (B, ...L) => { for (const x of L) B.torch(x, 230, { z: 32 }); };
// (the blood font's own booth stands in the middle, 110 wide and 200 high: all else keeps clear of it)
const midFont = chamber((B, K) => { window_(B, 96, 288, 74, 180); go(B, Z.regulator(K, 548, f, 164, { hr: 11, mn: 54 })); lampsAt(B, 176, 464); return { motes: [[480, 610, 90, 340, 6]] }; });
const calmFont = chamber((B, K) => { window_(B, 544, 288, 78, 184); go(B, Z.regulator(K, 92, f, 170, { hr: 11, mn: 56, wood: 1 })); lampsAt(B, 176, 464); return { motes: [[40, 160, 90, 340, 6]] }; });
// the wayrings: a train far back on either hand, nothing behind the stone
const ringA = chamber((B, K) => { for (const [x, d] of [[100, 1], [540, -1]]) { deep(B, x - 70, x + 70, 70, f - 60, { p: 0.72 }); K.slab(quad(x - 78, f - 60, 156, 8), FB.HTL, { z: 3, bev: 2.2, h: 3 }); const T = chainOf(x + d * 4, 142, 'g32', [['g16', 72, -d], ['g10', 14, d]], { d }); stays(K, T, 72, f - 59); go(B, T); } lampsAt(B, 176, 464); });
const ringB = chamber((B, K) => { louvre(K, 96, 296, 104, 200, { gap: 21, r: 150 }); louvre(K, 544, 296, 104, 200, { gap: 21, r: 150 }); for (const x of [96, 544]) { K.timber(x, 100, x, 128, 3, IRL, { z: 6, wob: 0, rough: 0 }); S2.bell(K, x, 134, 46, 48, { z: 8, vee: 11, whole: 1, clap: 6, cast: Z.VERD.R, mt: Z.VERD }); } lampsAt(B, 176, 464); });
// the Spire Leap: the great spring that was made for it
const springCell = chamber((B, K) => { const In = arch(320, f, 236, 306, 0.6); niche(K, 320, f, 236, 306, { p: 0.6 }); Z.mainspring(K, 320, 188, 76, { z: -4 }); Z.arm(K, 212, 328, 183, { z: 14 }); K.slab(quad(316, 32, 8, 70), IRL, { z: -2, bev: 1.6 }); for (const x of [176, 464]) pier(K, x, 60, f, { w: 22 }); ribs(K, 16, 176, 150, 90, { foot: f }); ribs(K, 464, 624, 150, 90, { foot: f }); dado(K, 16, 166, f, 46); dado(K, 474, 624, f, 46); window_(B, 96, 288, 70, 176); W2.crate(K, 560, f, 58, 32); lampsAt(B, 176, 464); pool(B, 320, 190, { r: 170, k: 1.8 }); return { motes: [[220, 420, 70, 350, 10]] }; }, { bare: 1 });
// past the Pendulum Knight: his own small dial, and the night behind it
const dialCell = chamber((B, K, P) => { Z.backDial(K, 320, 176, 104, { z: -2, dark: 1.1, gone: (n, ri, X, Y) => hash(n, ri, 9) > (Y > -20 && X > -40 ? 0.42 : 0.86) }); P.lamps.push({ x: 320, y: 190, z: 90, r: 240, k: 0.8, key: 3, free: 1 }); for (const [x, w, h] of [[352, 13, 9], [372, 9, 13], [392, 15, 7], [284, 10, 8]]) K.slab([[x, f], [x + w, f], [x + w * 0.7, f - h], [x + w * 0.2, f - h * 0.6]], { R: E.stone.slice(2, 8), b: 3, amp: 2, tex: 'none' }, { z: 8, bev: 1 }); Z.arm(K, 200, 440, 176, { z: 10, mt: { ...IRL, b: 1 } }); go(B, ['hand', 320, 176, 90, 7, 1], ['hand', 320, 176, 60, 9, 0], chainOf(320, 176, 'g16', [['g10', 0, -1, 'dim']], { tone: 'dim' })); for (const x of [166, 474]) pier(K, x, 60, f, { w: 22 }); ribs(K, 16, 166, 150, 90, { foot: f }); ribs(K, 474, 624, 150, 90, { foot: f }); dado(K, 16, 156, f, 46); dado(K, 484, 624, f, 46); plinth(K, 180, 460, f); go(B, Z.regulator(K, 92, f, 160, { hr: 11, mn: 55 })); B.torch(166, 236, { z: 40 }).torch(474, 236, { z: 40 }); return { motes: [[220, 420, 60, 340, 12]], beams: [[350, 90, f, 70, 2]] }; }, { bare: 1 });
// what the clockmaker made for nobody: a bird that sings on the hour, a knight a foot high that will walk if he is wound
const toyRoom = chamber((B, K) => { K2.roof(K, [60, 230, 410, 580], 32); S.panelling(K, 16, 624, 200, f, { z: -9 }); C.aviary(K, 110, f, 84, 150, 4); S.table(K, 452, 560, f, [['lamp', 0.24], ['open', 0.6, 2]], { h: 28 }); S.chair(K, 566, f, -1); for (const [x, y, q] of [[180, 116, 12], [226, 146, 15], [424, 122, 14]]) { S.wallClock(K, x, y, q, { hr: 11, mn: 55, wood: x % 3 }); go(B, ['pen', x, y + q - 1, 22, 4, 6, 48, x, 3]); } go(B, ['bal', 500, 172, 9]); K.slab(quad(476, 190, 48, 5), M.oak, { z: 6, bev: 1.4 }); K.slab(quad(498, 176, 4, 14), Q.BRASS, { z: 4, bev: 1 }); Z.stood(K, 'g16', 220, f, { tone: 'lit' }); Z.stood(K, 'g10', 258, f, { tone: 'lit' }); green(B, 320, 104, 32, { k: 1.8 }); lamp(B, 560, 110, 32); B.torch(180, 220); return { motes: [[260, 380, 100, 220, 6]] }; }, { bare: 1 });
// the ringers' own: the handbells they practised on when the tower had to be quiet
const handbells = chamber((B, K) => { K2.roof(K, [60, 230, 410, 580], 32); Z.press(K, 452, 590, f, 132, 3, (y, a, b, n) => { for (let i = 0; i < 5; i++) { const w = 21 - n * 3 - (i % 2); S2.bell(K, a + 11 + i * 25, y - w - 1, w, w, { z: 6, vee: 0, loop: 1, whole: 1, clap: 1, cast: Z.BELL.R, mt: (i + n) % 4 === 2 ? Z.VERD : Z.BELL }); } }); K2.settle(K, 282, 366, f, 17); window_(B, 130, 272, 74, 176); for (const x of [210, 230]) S2.rope(K, x, 40, f - 80, {}); keg(K, 70, f, 23, 30); W2.crate(K, 120, f, 52, 30); FB.hungCoat(K, 412, f - 104, 54, F.teal, 1, 4, 3); B.torch(430, 206); }, { bare: 1 });
// the clock that was put away behind a gaoler's gate, for being right
const gaoledClock = chamber((B, K) => { louvre(K, 268, f - 124, 46, 92, { gap: 15, r: 110 }); G2.straw(K, 40, 200, f, 8); S.longcase(K, 172, f, 92, { hr: 12, mn: 0 }); Z.bound(K, 172, f, 88); G2.tally(K, 330, f - 70, 42); keg(K, 580, f, 22, 28); iron(B, 344, 222); B.torch(566, 226); pool(B, 100, 250, { k: 1.3 }); }, { bare: 1 });
// the old way round to the pit, given over to what was worn out
const wornOut = (r) => { const B = room(r), K = B.K, P = B.P; const xs = [16, 210, 410, 640, 870, 1070, 1264]; for (let i = 0; i < 6; i++) ribs(K, xs[i], xs[i + 1], 118, 80, { foot: f }); for (const x of [210, 410, 870, 1070]) pier(K, x, 60, f, { w: 20 });
  Z.stood(K, 'g60', 306, f, { tone: 'dim', z: 2 }); Z.stood(K, 'g32', 436 + 40, f, { tone: 'dim', z: 8 }); Z.stood(K, 'g24', 540, f, { tone: 'lit', z: 10 }); for (const [k, x] of [['g16', 842], ['g32', 1186]]) Z.stood(K, k, x, f); Z.spareHand(K, 166, f, 160, 14, { w: 11 }); Z.press(K, 700, 800, f, 112, 3, (y, a, b, n) => { for (let i = 0; i < 4; i++) if ((i + n * 2) % 5) can(K, a + 8 + i * 22, y, 4); }); window_(B, 112, 256, 70, 180); window_(B, 972, 256, 74, 184); S.longcase(K, 1118, f, 90, { hr: 4, mn: 12 }); 
  dado(K, 16, 198, f, 46); B.torch(410, 212, { z: 40 }).torch(870, 212, { z: 40 }); lamp(B, 210, 150, 60, { z: 40, k: 1.5 }); lamp(B, 1160, 150, 32); cool(B, 640, 320, { r: 150, k: 1.1 }); dusk(B, [[32, 96]]); B.back(); return end(B, { motes: [[220, 600, 60, 340, 10]], drips: [[560, 60, f]] }); };

// ---------------------------------------------------------------- 78  the Knight's Hour, the Pendulum Knight's: the great dial over him with the night behind it, the works that drive it in a bay each side, his men of bronze by the weight's well
// (what goes there is his own: two pendulums at 440 and 840, three wheels and the driving weight down the middle: src/bosses/clock.js)
const knightsHour = (r) => { const B = room(r, { doors: false }), K = B.K, P = B.P, F0 = 768, cx = 640, cy = 226, R = 172; free(B);
  for (const [a, b] of [[16, 216], [216, 408], [872, 1064], [1064, 1264]]) { ribs(K, a, b, 130, 88, { foot: 474 }); ribs(K, a, b, 566, 62, { foot: F0 }); } ribs(K, 408, 872, 600, 88, { foot: F0 });
  for (const [a, b, y0] of [[228, 396, 508], [884, 1052, 508], [420, 860, 522]]) deep(B, a, b, y0, F0 - 1, { p: b - a > 300 ? 0.42 : 0.62 }); course(K, 16, 1264, 480);
  for (const x of [216, 1064]) { pier(K, x, 60, 474, { w: 20 }); pier(K, x, 496, F0, { w: 20 }); } for (const x of [408, 872]) pier(K, x, 60, F0, { w: 26 });
  Z.backDial(K, cx, cy, R, { z: -4 }); for (const [y, r1, k] of [[cy, 380, 1.5], [430, 300, 0.9], [650, 260, 0.6]]) P.lamps.push({ x: cx - 10, y, z: 120, r: r1, k, key: 3, free: 1, in: [32, F0 + 8] }); go(B, ['hand', cx, cy, 150, 9, 1], ['hand', cx, cy, 102, 12, 0]);
  // what the weight runs down between: two rails with the hours of its run cut on them, and the sand it would land in
  Z.stay(K, 596, 470, F0, [500, 734], { w: 12, z: 2 }); Z.stay(K, 684, 470, F0, [500, 734], { w: 12, z: 2 }); for (let i = 0; i < 12; i++) for (const s of [-1, 1]) K.slab(quad(cx + s * 44 - (s > 0 ? 9 : 5), 520 + i * 18, i % 3 ? 9 : 14, 3), Q.BRASSL, { z: 8, bev: 1 }); Z.sandbox(K, 588, 692, F0, 26, 10);
  // the going work in the west bay, the striking work in the east: each its own train, back in the dark
  const T1 = chainOf(312, 622, 'g60', [['g24', -34, -1], ['g16', 30, -1], ['g32', -96, 1]], { d: 1 }), T2 = chainOf(968, 622, 'g60', [['g24', -34, 1], ['g16', 30, 1], ['g32', -96, -1]], { d: -1 }); stays(K, T1, 508, F0); stays(K, T2, 508, F0); go(B, T1, T2);
  Z.bed(K, 232, 392, 734, F0, [250, 312, 374]); Z.bed(K, 888, 1048, 734, F0, [906, 968, 1030]);
  // the outer bays: a light each, and what the clock is kept with
  window_(B, 116, 424, 78, 230); window_(B, 1164, 424, 78, 230); go(B, Z.regulator(K, 66, F0, 164, { hr: 11, mn: 57 }), Z.regulator(K, 1214, F0, 164, { hr: 11, mn: 57 })); Z.casting(K, 130, F0, 'XI', 60); Z.casting(K, 186, F0, 'V', 44); Z.casting(K, 1150, F0, 'XII', 60); can(K, 1096, F0);
  for (const [a, b] of [[230, 396], [884, 1050]]) dado(K, a, b, 474, 46);
  for (const x of [216, 1064]) B.torch(x, 640, { z: 40 }).torch(x, 300, { z: 40 }); for (const x of [408, 872]) B.torch(x, 600, { z: 44 });
  dusk(B, [[32, 110], [500, 560]]); B.back(); for (const [x, face] of [[512, 1], [768, -1]]) jackman(P, x, F0, { face, H: 104, R: [E.bronze[0], ...E.bronze.slice(0, -1)], plinth: { h: 58, R: E.hall.slice(0, -1), vee: false } }); cloths(P, [[312, 200, 50, 164], [968, 200, 50, 164]]); return end(B, { motes: [[470, 810, 60, 740, 26]], beams: [[700, 110, F0, 120, 3]] }); };

const R = { clock_78: knightsHour, clock_6x: goingTrain, clock_6u: bellChamber, clock_77: dialGallery, clock_75: pendulumPit, clock_6q: bearingFurnace, clock_6r: towerDoor, clock_sump: sump, clock_6s: lowerStair, clock_6t: upperStair, clock_6v: weightWell, clock_6w: weightsPit, clock_6y: strikingTrain, clock_6z: governorRoom, clock_70: windingRoom, clock_71: counterWell, clock_72: regulatorsHall, clock_73: carillon, clock_74: motionWorks, clock_76: clockmaker,
  clock_cp: midFont, clock_cq: calmFont, clock_cn: ringA, clock_co: ringB, clock_ah: springCell, clock_79: dialCell, clock_cr: toyRoom, clock_ct: handbells, clock_cs: gaoledClock, clock_a8: wornOut };
export const has = (r) => !!R[r.id];
export const paint = (r) => R[r.id](r);
export { room, deep, plinth, can, lamp, iron, green, cool, pool, dusk, window_, over, jackman };   // (the Foundry's rooms are begun and lit as these are: foundry.mjs)
