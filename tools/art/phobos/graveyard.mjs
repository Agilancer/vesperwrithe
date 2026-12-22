// What the Bone Yards are built of (tools/art/phobos/boneyards.mjs): black flint knapped flat and set in pale freestone,
// chequer and lacing course; headstones, table tombs and the houses of the rich dead; yews; grave earth cut through; and the
// bone-hole's bones, sorted and stacked by people who did it with care. Green glass for a grave light, amber for a sexton's.
import { chain, M, ST, OAK, IR, GD, BZ, E, F, A, Img, hash, rng, clamp, vnoise, lerp, inPoly, quad, disc, worn, inRect, arch, ring, stand, TILE, C } from '../mason.mjs';
import { warms, colds } from '../town_light.mjs';
import { wing, moss as mossOf } from '../woods_works.mjs';
import { tree } from '../town_goods.mjs';
import { glassLamp } from './market.mjs';
import { PHOBOS as PH, PHOBOS_B2 as PB, FOES_DEAD as FD, FOES_BEASTS as FB } from '../palette.mjs';
const { sin, cos, exp, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math, LS = E.lampstone, FS = E.firestone, box = (cx, cy, r) => [cx - r, cy - r, cx + r, cy + r];

// ---------------------------------------------------------------- the stuffs, and each by lamp, by fire and by a grave light (key 3)
export const GL = PB.cold, GREEN = [GL[0], GL[1], FB.leaf[2], FB.leaf[3], FB.leaf[4], GL[4], GL[5]];
export const FREE = colds(warms([PH.ash[0], PH.ash[1], PH.ash[2], PH.ash[3], PH.ash[4], PH.ash[5], PH.bone[3]], LS.slice(0, 7), FS.slice(0, 7), [PH.ash[0], PH.ash[1], E.hall[2], E.hall[3], PH.ash[4], PH.ash[5], PH.bone[3]]), GREEN);
export const FLINT = colds(warms([PB.plate[0], PB.plate[1], PB.plate[2], PB.plate[3], PB.plate[4], PB.plate[5]], [LS[0], LS[1], LS[2], LS[3], LS[4], LS[5]], [FS[0], FS[1], FS[2], FS[3], FS[4], FS[5]], [PB.plate[0], PB.plate[1], E.hall[1], E.hall[2], PB.plate[4], PB.plate[5]]), [GL[0], GL[0], GL[1], GL[2], FB.leaf[3], GL[3]]);
export const BONE = colds(warms([PH.bone[0], PH.ash[2], PH.bone[1], PH.ash[4], PH.bone[2], PH.bone[3]], [LS[1], LS[2], LS[3], LS[4], LS[5], LS[6]], [FS[1], FS[2], FS[3], FS[4], FS[5], FS[6]]), [GL[1], GL[2], FB.leaf[3], FB.leaf[4], GL[4], GL[5]]);
export const SOIL = colds(warms([E.earth[0], E.earth[1], E.earth[2], E.earth[3], E.earth[4], E.earth[5]], [LS[0], LS[1], LS[2], LS[3], LS[4], LS[5]], [FS[0], FS[1], FS[2], FS[3], FS[4], FS[5]]), [GL[0], GL[0], GL[1], GL[2], FB.leaf[3], FB.leaf[4]]);
export const NEEDLE = colds(warms([PB.hedge[0], PB.hedge[1], PB.hedge[2], PB.hedge[3], PB.hedge[4], PB.hedge[5]], [E.leaf[1], F.olive[0], F.olive[1], F.olive[2], F.olive[3], F.olive[4]]), [GL[0], GL[1], GL[2], FB.leaf[3], FB.leaf[4], GL[4]]);
const LICHEN = { R: colds(warms([PH.grave[1], PH.grave[2], PH.grave[3], PH.grave[4], PH.grave[5]], [LS[1], LS[2], LS[3], LS[4], LS[5]]), GREEN.slice(1, 6)), b: 2.3, cut: 0.98, up: 0.75, sc: 9 };
export const WALLF = { ...C.shade, R: FREE, b: 2.1, amp: 2, tex: 'stone' }, TRIMF = { ...C.trim, R: FREE, b: 3.5, amp: 2.8, rim: FREE[6], tex: 'stone' }, NEARF = { ...C.near, R: FREE, b: 2.5, amp: 2.3 }, DEEPF = { ...C.deep, R: FREE, b: 1.2 }, OLD = { ...TRIMF, b: 3.1, over: [LICHEN] }, TOMB = { ...TRIMF, b: 2.9, amp: 3 };
export const FL = { R: FLINT, b: 1.7, amp: 2.4, tex: 'stone' }, FLD = { ...FL, b: 1.1, amp: 1.8 }, CLAY = { R: SOIL, b: 2.2, amp: 2, tex: 'none' }, BN = { R: BONE, b: 0.4, amp: 0.5, tex: 'none' }, LONG = { R: BONE, b: 3.2, amp: 2.8, tex: 'none' };

// ---------------------------------------------------------------- walls
// flint nodules struck flat and laid close, each with its own black gloss
export const flint = (K, inside, bx, o = {}) => K.stones(inside, bx, o.mt || FL, { ch: [6, 8], cl: [7, 12], z: o.z ?? -14, seed: o.seed ?? round(bx[0] + bx[1] * 3), tone: o.tone ?? 1.1, calm: o.calm ?? 0.35, roll: 1.4, jit: 1.8, gone: 0 });
// a lacing course: two rows of small dressed blocks right through the flint, to keep it standing
export const lace = (K, x0, x1, y, o = {}) => { K.stones((a, b) => a >= x0 && a < x1 && b >= y && b < y + (o.h ?? 12) && (!o.in || o.in(a, b)), [x0, y, x1, y + (o.h ?? 12)], o.mt || WALLF, { ch: [o.h ?? 12, o.h ?? 12], cl: [16, 26], z: (o.z ?? -14) + 1.4, seed: round(x0 + y), tone: 0.8, calm: 0.5, roll: 1.2, jit: 0.5, gone: 0 }); };
// flushwork: squares of flint and squares of freestone by turns, dead level with one another
export function chequer(K, x0, y0, x1, y1, o = {}) { const s = o.s ?? 16, z = o.z ?? -13, IN = o.in || (() => true), dark = (x, y) => (floor((x - x0) / s) + floor((y - y0) / s)) & 1; flint(K, (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1 && IN(x, y) && dark(x, y), [x0, y0, x1, y1], { z, seed: round(x0 + y0), mt: { ...FL, b: 1.5 } });
  K.field([x0, y0, x1 - 1, y1 - 1], (x, y) => IN(x, y) && !dark(x, y), (x, y) => { const a = (x - x0) % s, b = (y - y0) % s; return z + 0.6 - (min(a, b, s - 1 - a, s - 1 - b) < 1 ? 0.8 : 0); }, { ...WALLF, b: o.b ?? 2.6 }, { t: (x, y) => (hash(floor((x - x0) / s), floor((y - y0) / s), 5) - 0.5) * 0.8 - (min((x - x0) % s, (y - y0) % s) < 1 ? 0.7 : 0) }); }
// a wall of the yards: flint, laced every so often, on a chequered foot under a moulding
export function yardWall(K, x0, y0, x1, f, o = {}) { const z = o.z ?? -14, D = o.dado ?? 32, IN = o.in || (() => true), y1 = f - D - (D ? 6 : 0); flint(K, (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1 && IN(x, y), [x0, y0, x1, y1], { z, seed: o.seed, mt: o.mt }); for (let y = y1 - (o.gap ?? 62); y > y0 + 8; y -= o.gap ?? 62) lace(K, x0, x1, y, { z, in: IN, mt: o.lace });
  if (D) { chequer(K, x0, f - D, x1, f, { z, in: IN, b: o.b }); K.field([x0, f - D - 6, x1 - 1, f - D - 1], (x, y) => IN(x, y), (x, y) => z + 5 - abs(y - f + D + 3.5) * 0.9, TRIMF, { t: (x) => ((x - x0) % 38 === 37 ? -1.4 : -0.5) }); } }
// a half pier of long and short freestone against the flint
export const pilF = (K, x, y0, f, w = 16, o = {}) => { K.stones(inRect(x - w / 2, y0, w, f - y0), [x - w / 2, y0, x + w / 2, f], TRIMF, { ch: [12, 18], cl: [w, w], z: o.z ?? -5, seed: round(x), tone: 0.6, calm: 0.7, gone: 0, jit: 0, roll: 1.4 }); for (const [a, h, e, q] of [[f - 10, 10, 5, 4], [f - 15, 5, 3, 2], [y0, 7, 5, 4], [y0 + 7, 5, 3, 1]]) K.slab(quad(x - w / 2 - e, a, w + e * 2, h), TRIMF, { z: (o.z ?? -5) + q, bev: 1.8, h: 2.6 }); };

// ---------------------------------------------------------------- bones, sorted
const SK = [['..2333..', '.2334443', '23333444', '23333443', '20023003', '20023003', '.2303332', '..23333.', '..2.2.3.'], ['..3333..', '.3334444', '33334444', '23333444', '22002300', '22002300', '.2333033', '..22333.', '..2.3.3.'], ['..2233..', '.2333443', '22333444', '22333444', '20033004', '20023003', '.2303332', '........', '........']];
const KN = ['.33.33.', '2343344', '2333334', '.22223.'], DARK = -0.4;
// skulls and the knuckle ends of long bones, in courses, laid as bricks are. o.rows the courses from the floor up: s skulls, k knuckles
export function ossuary(K, inside, [x0, y0, x1, y1], o = {}) { const rows = o.rows || 'kkskks', sd = o.seed ?? round(x0 + y1), Y = []; let y = y1; for (let i = 0; y > y0; i++) { const q = rows[i % rows.length], h = q === 's' ? 10 : 5; y -= h; Y.push([y, h, q, i]); }
  const at = new Int8Array(ceil(y1) + 2).fill(-1); Y.forEach(([a, h], i) => { for (let k = max(0, a); k < a + h; k++) at[k] = i; });
  K.field([x0, y0, x1 - 1, y1 - 1], (x, y) => inside(x, y) && at[y] >= 0, () => o.z ?? -8, BN, { t: (x, y) => { const [a, , q, i] = Y[at[y]], w = q === 's' ? 9 : 8, X = x - x0 + 90 + floor(hash(i, sd) * w), c = floor(X / w), g = hash(c, i, sd + 2), P = q === 's' ? SK[floor(g * 3)] : KN, v = P[y - a - (q === 's' ? (g > 0.7 ? 1 : 0) : 0)]?.[X % w]; return v === undefined || v === '.' ? DARK : +v + (hash(c, i, sd + 5) - 0.5) * 0.9 - (o.dim ?? 0); } }); }
// one skull by itself, on a ledge or a lid; one long bone
export const skull = (K, x, y, k = 0, z = 14) => K.field([x - 4, y - 9, x + 3, y - 1], (a, b) => (SK[k % 3][b - y + 9]?.[a - x + 4] ?? '.') !== '.', () => z, { ...BN, b: 0.9 }, { t: (a, b) => +SK[k % 3][b - y + 9][a - x + 4] });
export const femur = (K, x0, y0, x1, y1, z = 8) => { K.timber(x0, y0, x1, y1, 2.6, LONG, { z, wob: 0.3, rough: 0 }); const d = hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d, uy = (y1 - y0) / d; for (const [x, y] of [[x0, y0], [x1, y1]]) for (const s of [-1, 1]) K.slab(disc(x - uy * s * 1.6, y + ux * s * 1.6, 2), LONG, { box: box(x, y, 5), z: z + 1, bev: 1.4 }); };
// a hoop of thigh bones on chains, a skull and a candle's stub at each of its ends: the bone-hole's own chandelier
export function boneLight(K, cx, y0, y, o = {}) { const r = o.r ?? 34; K.P.lamps.push({ x: K.ox + cx, y: K.oy + y - 6, z: 18, r: o.R ?? 150, k: o.k ?? 1.25 }); K.after.push((I) => { for (let b = round(y0); b < y - 26; b++) for (const d of [0, 1]) I.px(cx + d, b, IR[(b + d) % 5 < 1 ? 1 : d ? 2 : 4]); for (const s of [-1, 1]) for (let k = 0; k < 26; k++) I.px(round(cx + (s * r * 0.86 * k) / 26), y - 26 + k, IR[k % 4 ? 3 : 1]); });
  for (const s of [-1, 0, 1]) femur(K, cx + s * r * 0.66 - r * 0.32, y + (s ? -1 : 2), cx + s * r * 0.66 + r * 0.32, y + (s ? -1 : 2), 13); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) femur(K, cx + s * (6 + k * 9), y + 4, cx + s * (3 + k * 7), y + 15 - k * 3, 11); skull(K, cx, y + 26, 0, 14);
  for (const s of [-1, -0.36, 0.36, 1]) { const X = round(cx + s * r); K.slab(quad(X - 2, y - 10, 4, 8), { R: A.linen, b: 3, amp: 2, tex: 'none' }, { z: 16, bev: 1.4 }); K.P.lights.push({ x: K.ox + X, y: K.oy + y - 13, lamp: 3 }); } }
