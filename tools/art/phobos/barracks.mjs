// The Barracks Ward of Phobos (src/areas/barracks.js), every room painted whole on the mason (tools/art/mason.mjs). The one
// quarter of the city where everything is square: cold slate-blue ashlar in even courses, whitewash over a band of oxblood
// with a black line ruled between them, scrubbed deal, doors and shutters the colour of old blood, and whatever a soldier
// owns set out in a row at its proper distance. Red glass in the curfew lamps, and thin rain on the yard and the wall.
import * as Z from '../mason.mjs';
import { Mason, chain, pier, bay, vault, beams, M, ST, OAK, IR, GD, BZ, E, F, A, Img, hash, clamp, vnoise, lerp, inPoly, quad, disc, inRect, arch, ring, TILE, C, string, quoins, loop } from '../mason.mjs';
import { cask, crate, sackOn, bucketOn, bench, stool, table, turn, wheel, hay, bale, broom, barrel } from '../town_goods.mjs';
import { horseHead, tools as toolsOn } from '../town_yards.mjs';
import * as W0 from './works.mjs';
import { lantern } from '../town_build.mjs';
import { banner as vBanner, shield, LIVERY } from '../heraldry.mjs';
import { statueKnight, stand as standStatue } from '../panels/_statue.mjs';
import { CLOTH } from '../cloth.mjs';
import { warms, colds, inLamp, SLATE } from '../town_light.mjs';
import { LR, glassLamp, lettering, staple, castBell, drawers, BRASS, wallTie } from './market.mjs';
import { limed, shingles, chim, pits } from './perch.mjs';
import { armsRack, shot, pavise, windDrum, treadwheel, grid, hearth, ballista, ledgers, strongbox, weight } from './barbican.mjs';
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI } = Math, LS = E.lampstone, FS = E.firestone, box = (cx, cy, r) => [cx - r, cy - r, cx + r, cy + r];

// ---------------------------------------------------------------- its stuffs
const RED = [E.firestone[0], A.crimson[0], E.carpet[0], E.carpet[1], E.glassR[1], E.carpet[2], E.glassR[2], E.carpet[3], E.glassR[3]];   // what a curfew lamp (key 3) does to a wall
const SQ = colds(warms([SLATE[0], SLATE[1], SLATE[2], SLATE[3], SLATE[4], SLATE[5], SLATE[6], ST[7]], LS, undefined, [SLATE[0], E.hall[1], E.hall[2], E.hall[3], SLATE[4], SLATE[5], SLATE[6], ST[7]]), RED);
const WALLQ = { ...C.shade, R: SQ, b: 1.75, amp: 1.9 }, TRIMQ = { ...C.trim, R: SQ, b: 3.5, amp: 2.8, rim: SQ[6] }, NEARQ = { ...C.near, R: SQ, b: 2.55, amp: 2.4 }, DEEPQ = { ...C.deep, R: SQ, b: 1.05 }, FACE = { ...C.tower, R: SQ, b: 2.35, amp: 2.4 };
const WASH = { R: colds(warms([E.marble[0], F.grey[1], E.marble[2], F.grey[3], F.grey[4], A.linen[2], A.linen[3]], LS.slice(1), FS.slice(1)), [E.firestone[0], A.crimson[0], E.hall[2], E.hall[3], E.glassR[1], E.carpet[2], E.carpet[3], E.carpet[4]]), b: 2.74, amp: 2, tex: 'wash' };
const OXR = colds(warms([A.crimson[0], E.carpet[0], A.crimson[1], E.carpet[1], A.crimson[2], E.carpet[3]], [FS[0], FS[1], FS[2], FS[3], FS[4], FS[5]]), [A.crimson[0], E.carpet[1], E.glassR[1], E.carpet[2], E.glassR[2], E.carpet[3]]), OX = { R: OXR, b: 1.95, amp: 2.2, tex: 'wash' }, OXW = { R: OXR, b: 2.5, amp: 2.8, tex: 'wood' };
const BLK = { ...M.iron, b: 0.6, amp: 1 }, WOOL = { R: F.slate, b: 2.3, amp: 2.3, tex: 'cloth' }, REDW = { R: E.carpet, b: 2.1, amp: 2.3, tex: 'cloth' }, LINEN = { R: A.linen, b: 2.7, amp: 2.2, tex: 'cloth' };
const PLR = [SLATE[0], SLATE[1], SLATE[2], SLATE[3], SLATE[4], SLATE[5]];
const GRQ = (() => { const R = [...C.shade.R]; return { ...C.shade, R: colds(warms(R, inLamp(C.shade.R)), RED) }; })();   // the city's own granite, where the gate's red lamp reaches it
const S0 = { floor: 'flags', stair: 'stone', under: 'arches', rail: 'iron', plat: 'boards', wall: WALLQ, trim: TRIMQ, near: NEARQ, ch: [16, 16], cl: [30, 32], fade: [26, 70], calm: 0.85, tone: 0.55, moon: 0.4 };
const DEAL = { ...S0, floor: 'boards', stair: 'timber', under: 'posts', rail: 'timber', timberAt: undefined };
const air = (B, o = {}) => ({ moths: B.P.lights.filter((l) => l.lamp === 1).map((l) => [l.x, l.y]), ...o });
const fires = (B) => B.P.lights.filter((l) => l.lamp === 2);

// a wall of the ward: square stones in even courses
const ashlar = (K, x0, y0, x1, y1, o = {}) => K.stones(o.in || inRect(x0, y0, x1 - x0, y1 - y0), [x0, y0, x1, y1], o.mt || WALLQ, { ch: o.ch || [16, 16], cl: o.cl || [30, 32], z: o.z ?? -14, seed: o.seed ?? round(x0 + y0 * 3), tone: o.tone ?? 0.55, calm: o.calm ?? 0.85, gone: 0, jit: 0.4, roll: o.roll ?? 1.2 });
// whitewash down to the shoulder of a man sitting, oxblood under it, a black line ruled between; f the floor
function wash(K, x0, y0, x1, f, o = {}) { const z = o.z ?? -11, D = o.d ?? 56, t = f - D, sd = o.seed ?? round(x0 + f), IN = o.in || (() => true), all = (x, y) => x >= x0 && x < x1 && IN(x, y); K.erase((x, y) => all(x, y) && y < f, [x0, y0, x1, f]);
  if (o.sound) limed(K, (x, y) => all(x, y) && y < t, [x0, y0, x1, t], { z, seed: sd, sound: o.sound, mt: WASH });
  // brushed on every spring, coat over coat: broad quiet sweeps, a tide of damp up under the ceiling, never a blotch
  else K.field([x0, y0, x1, t], (x, y) => all(x, y) && y < t, () => z, WASH, { t: (x, y) => { const d = clamp((y0 + 16 + 20 * vnoise(x / 22, 1, sd + 2) - y) / 14), b = vnoise(x / 4, y / 60, sd + 4); return -d * 0.8 - (b > 0.8 && y < y0 + 30 + 70 * hash(x >> 4, 3, sd) ? 0.7 : 0); } });
  K.field([x0, t + 3, x1, f], (x, y) => all(x, y) && y >= t + 3, () => z + 0.4, OX, { t: (x, y) => { const k = clamp((y - f + 12) / 12), s = vnoise(x / 15, y / 6, sd + 3); return -(k > 0 && s < 0.25 + 0.5 * k ? 0.9 : 0); } }); K.field([x0, t, x1, t + 3], (x, y) => all(x, y) && y >= t && y < t + 3, () => z + 0.8, BLK, {}); }
// a half pier against a washed wall, foot to head: what keeps a long room in step
const pil = (K, x, y0, f, w = 14) => { K.stones(inRect(x - w / 2, y0, w, f - y0), [x - w / 2, y0, x + w / 2, f], TRIMQ, { ch: [16, 16], cl: [w, w], z: -5, seed: round(x), tone: 0.4, calm: 0.9, gone: 0, jit: 0, roll: 1.2 }); K.slab(quad(x - w / 2 - 4, f - 9, w + 8, 9), TRIMQ, { z: 0, bev: 1.8, h: 2.6 }); K.slab(quad(x - w / 2 - 4, y0, w + 8, 7), TRIMQ, { z: 0, bev: 1.8, h: 2.6 }); K.slab(quad(x - w / 2 - 2, y0 + 7, w + 4, 4), TRIMQ, { z: -3, bev: 1.4, t: -0.5 }); };
// greatcoats on a rail of pegs, all of one cut, their buttons all shut; a cap over each
function coats(K, x0, x1, y, n, o = {}) { K.slab(quad(x0, y - 4, x1 - x0, 7), M.pale, { z: -3, bev: 1.6, h: 2.2 }); for (let i = 0; i < n; i++) { const x = round(x0 + ((x1 - x0) * (i + 0.5)) / n), mt = { R: o.blue ? F.slate : E.carpet, b: o.blue ? 2 : 1.9, amp: 2.8, tex: 'cloth' }; if (o.gone === i) { K.slab(disc(x, y, 2), M.iron, { box: box(x, y, 3), z: 4, bev: 1.4 }); continue; } K.field([x - 11, y - 1, x + 11, y + 56], (a, b) => { const v = (b - y) / 54, w = v < 0.12 ? 3 + v * 46 : 8.4 + v * 1.8; return v >= 0 && v < 1 - 0.02 * ((a >> 1) & 1) && abs(a + 0.5 - x) < w; }, (a, b) => { const u = a + 0.5 - x, v = (b - y) / 54; return 3 + 4 * sqrt(max(0, 1 - (u / 11) ** 2)) + (v > 0.42 ? 1.1 * sin(u * 1.15) * min(1, (v - 0.42) * 5) : 0) + (abs(u) > 6.2 && v > 0.12 && v < 0.62 ? 1.4 : 0); }, mt, { t: (a, b) => (abs(a + 0.5 - x) < 0.6 && b > y + 4 ? -1.3 : 0) + (abs(b - y - 25) < 2 ? -1.6 : 0) }); K.slab([[x - 6, y - 3], [x + 6, y - 3], [x + 7.5, y + 3], [x - 7.5, y + 3]], { R: F.black, b: 2.4, amp: 2, tex: 'cloth' }, { z: 10, bev: 2, h: 3 }); K.after.push((I) => { for (const v of [9, 14, 19, 31]) { I.px(x + 2, y + v, GD[4]); I.px(x + 2, y + v + 1, GD[2]); } I.px(x - 1, y + 24, GD[4]); I.px(x, y + 24, GD[4]); I.px(x - 1, y + 25, GD[3]); I.px(x, y + 25, GD[2]); }); } }
// a board on the wall with a word on it, black on lime or red on lime
const plaque = (K, s, cx, y, c = SLATE[1], z = 0) => { const w = s.length * 6 + 12; K.slab(quad(cx - w / 2 - 2, y - 2, w + 4, 17), M.oak, { z, bev: 1.6, h: 2.2 }); K.slab(quad(cx - w / 2, y, w, 13), LINEN, { z: z + 2, bev: 0.8 }); num(K, s, cx - w / 2 + 6, y + 3, c); };
// a stencilled number, black on the wash
const num = (K, s, x, y, c = SLATE[1]) => lettering(K, s, round(x), round(y), c, null);
// a lamp of red glass on its chain: the curfew's colour
function redLamp(K, x, y0, y, o = {}) { glassLamp(K, x, y0, y, A.crimson, { s: o.s ?? 1, k: 0, r: 1 }); K.P.lamps.push({ x: K.ox + x, y: K.oy + y + 4, z: o.z ?? 16, r: o.r ?? 84, k: o.k ?? 0.95, key: 3 }); }
// ... or on a bracket from the wall
const redBracket = (K, x, y, side, o = {}) => { K.timber(x - side * 13, y - 14, x + side * 2, y - 14, 3, M.iron, { z: 12, wob: 0, rough: 0 }); K.timber(x - side * 13, y + 2, x - side * 3, y - 13, 2, M.iron, { z: 11, wob: 0, rough: 0 }); K.slab(quad(x - side * 13 - 2, y - 19, 4, 26), M.iron, { z: 9, bev: 1.4 }); redLamp(K, x, y - 13, y, o); };
// a barred window deep in the wall, the night in it; o.lit 1 a lamp's light behind it
function barred(K, cx, yb, w, h, o = {}) { const x0 = round(cx - w / 2), y0 = yb - h, G = inRect(x0, y0, w, h), z = o.z ?? -10; K.erase(G, [x0, y0, x0 + w, yb]);
  K.glow(G, [x0, y0, x0 + w - 1, yb - 1], (a, b) => { const i = a - x0, j = b - y0, e = i < 2 || j < 3; if (o.lit) return e ? FS[1] : FS[clamp(floor(3 + (j / h) * 2.4 + (hash(floor(i / 5), floor(j / 6), cx) - 0.5) * 1.6), 2, 6)]; return e ? ST[0] : SQ[clamp(floor(2.3 - (j / h) * 1.7 + (vnoise(a / 9, b / 7, 3) - 0.5) * 1.2), 0, 2)]; }, z - 6);
  const n = max(1, round(w / 8) - 1); for (let i = 1; i <= n; i++) K.slab(quad(round(x0 + (w * i) / (n + 1)) - 1, y0, 2, h), M.iron, { z: z - 1, bev: 0.7, t: -0.2 }); K.slab(quad(x0, y0 + round(h * 0.45), w, 2), M.iron, { z, bev: 0.7 });
  K.slab((a, b) => inRect(x0 - 5, y0 - 5, w + 10, h + 5)(a, b) && !G(a, b), TRIMQ, { box: [x0 - 6, y0 - 6, x0 + w + 6, yb + 1], z: z + 4, bev: 1.6, h: 2.2, t: (a, b) => ((b - y0 + 80) % 14 === 0 && (a < x0 || a >= x0 + w) ? -1.4 : 0) }); K.slab(quad(x0 - 8, yb, w + 16, 5), TRIMQ, { z: z + 8, bev: 1.6, h: 2.4 });
  if (o.shut) for (const s of [-1, 1]) { const W2 = round(w * 0.56), X = s < 0 ? x0 - 6 - W2 : x0 + w + 6, off = o.shut === 2 && s > 0 ? 4 : 0; K.slab(quad(X, y0 - 3 + off, W2, h + 5), OXW, { z: z + 5, bev: 1.2, h: 1.8, uv: (a, b) => [b, a], t: (a) => ((round(a - X) % 5) === 4 ? -1.3 : 0) }); for (const y of [y0 + 4 + off, yb - 9 + off]) K.slab(quad(X, y, W2, 3), M.iron, { z: z + 7, bev: 1 }); } if (o.lit) K.P.lamps.push({ in: [y0 - 50, yb + 70], x: cx, y: yb - h * 0.4, z: 12, r: 30 + w * 1.4, k: 0.8, key: 1, rake: 1 }); }
// a door of the ward: planks the colour of old blood, black straps, a square head; o.n its number over it, o.v a V cut through it
function oxDoor(K, cx, f, w = 36, h = 74, o = {}) { const x0 = round(cx - w / 2), y0 = f - h, z = o.z ?? -8, G = inRect(x0, y0, w, h); K.erase(G, [x0, y0, x0 + w, f]); K.slab(G, OXW, { box: [x0, y0, x0 + w, f], z: z - 1, bev: 1.2, uv: (a, b) => [b, a], t: (a, b) => ((a - x0) % 7 === 6 ? -1.5 : 0) - (b > f - 8 ? 0.7 : 0) }); for (const y of [y0 + 11, f - 18]) { K.slab(quad(x0 + 1, y, w - 7, 4), M.iron, { z: z + 3, bev: 1.3 }); for (let i = 0; i < 3; i++) K.slab(disc(x0 + 6 + i * 9, y + 2, 1.5), M.iron, { box: box(x0 + 6 + i * 9, y + 2, 3), z: z + 5, bev: 1.2, t: 0.7 }); } K.slab((a, b) => { const d = hypot(a + 0.5 - x0 - w + 7, b + 0.5 - f + 34); return d < 4 && d > 1.8; }, M.iron, { box: box(x0 + w - 7, f - 34, 5), z: z + 5, bev: 1 });
  K.slab((a, b) => inRect(x0 - 8, y0 - 9, w + 16, h + 9)(a, b) && !G(a, b), TRIMQ, { box: [x0 - 9, y0 - 10, x0 + w + 9, f], z: z + 5, bev: 2, h: 2.8, t: (a, b) => ((a < x0 || a >= x0 + w) && (f - b) % 18 === 0 ? -1.5 : 0) }); K.slab(quad(x0 - 11, y0 - 14, w + 22, 6), TRIMQ, { z: z + 9, bev: 2, h: 2.6 }); if (o.n) { K.slab(quad(cx - 11, y0 - 30, 22, 13), LINEN, { z: z + 6, bev: 1 }); num(K, o.n, cx - o.n.length * 3 + (o.n.length > 1 ? 1 : 0), y0 - 27); } if (o.step !== false) K.slab(quad(x0 - 12, f - 5, w + 24, 5), TRIMQ, { z: z + 13, bev: 1.8, h: 2.4 }); }
// what hangs in the ward: blood red, or the war colours, black with a red V
function flag(P, layer, cx, y, w, h, o = {}) { if (CLOTH.bare && o.out) return; const I = new Img(w + 30, h + 16); vBanner(I, { w, len: h, ...o, livery: o.war ? 'war' : o.livery || 'red' }); P[layer].blit(I, round(cx - w / 2 - 15), y - 4); }

// ---------------------------------------------------------------- what a soldier owns
// a helm, plain, its slit to the front; y its rim's foot
function helm(K, x, y, z = 8) { K.field([x - 7, y - 14, x + 7, y], (a, b) => { const u = (a + 0.5 - x) / 6.4, v = (y - b - 0.5) / 13.5; return abs(u) < 1 && v > 0 && v < 0.35 + 0.65 * sqrt(max(0, 1 - u * u)); }, (a, b) => z + 6 * sqrt(max(0, 1 - ((a + 0.5 - x) / 6.6) ** 2)), M.iron, { t: (a, b) => (abs(b - y + 8) < 1 && abs(a + 0.5 - x) < 5 ? -3 : abs(a + 0.5 - x) < 0.6 && b > y - 7 ? -1.2 : 0) }); K.slab(quad(x - 7.5, y - 2, 15, 2.4), M.iron, { z: z + 7, bev: 0.9, t: 0.5 }); }
// a pair of boots, heels together
const boots = (K, x, f, z = 8) => { for (const s of [0, 1]) K.slab([[x + s * 7 - 4, f - 15], [x + s * 7 + 1, f - 15], [x + s * 7 + 1, f - 5], [x + s * 7 + 5, f - 3], [x + s * 7 + 5, f], [x + s * 7 - 4, f]], { R: F.apron, b: 1.7, amp: 2.4, tex: 'cloth' }, { z: z - s * 2, bev: 1.8, h: 2.4 }); };
// a blanket folded square, its folds to the front
const folded = (K, x, y, w, mt, z = 10) => { K.slab(quad(x, y - 9, w, 9), mt, { z, bev: 2, h: 2.4, t: (a, b) => ((y - b) % 3 === 0 ? -1.1 : 0) }); };
// a bed made up: straw tick, sheet turned down, the blanket squared at its foot, a bolster
function bed(K, x, y, w, k = 0, z = 4) { K.field([x + 3, y - 7, x + w - 3, y], (a, b) => a > x + 3 && a < x + w - 4 && b >= y - 6 - 0.8 * vnoise(a / 9, k, 3), (a, b) => z + 4 + (b - y + 7) * 0.4, k % 3 ? WOOL : REDW, { t: (a) => (a > x + w - 24 ? 0.4 : 0) }); K.slab(quad(x + w - 26, y - 8, 8, 8), LINEN, { z: z + 6, bev: 1.4 }); K.slab((a, b) => a >= x + w - 18 && a < x + w - 5 && b >= y - 11 && b < y - 3, LINEN, { box: [x + w - 19, y - 12, x + w - 4, y - 2], z: z + 8, bev: 2.8, h: 3.2 }); folded(K, x + 6, y - 6, 16, k % 3 ? REDW : WOOL, z + 8); }
// three beds one over the other on their posts, ys their boards; the last is by the floor
function tiers(K, x, w, f, ys, n) { for (const a of [x + 3, x + w - 3]) { K.timber(a, ys[0] - 30, a, f, 6, M.pale, { sq: 1, z: 6, wob: 0 }); K.slab(disc(a, ys[0] - 32, 3.4), M.pale, { box: box(a, ys[0] - 32, 5), z: 10, bev: 2.4, h: 3 }); } ys.forEach((y, i) => { if (i === ys.length - 1) K.slab(quad(x, y, w, 5), M.pale, { z: 11, bev: 1.4 }); else K.slab(quad(x + 3, y + 6, w - 6, 5), M.oak, { z: 5, bev: 1.4 }); bed(K, x + 3, y, w - 6, n * 3 + i); }); K.slab(quad(x + 9, ys[0] - 26, 15, 11), LINEN, { z: 2, bev: 1 }); num(K, String(n), x + 14, ys[0] - 24); helm(K, x + w - 22, ys[0] - 18, 4); K.timber(x + w - 34, ys[0] - 17, x + w - 9, ys[0] - 17, 3, M.oak, { sq: 1, z: 6, wob: 0 }); boots(K, x + 14, f, 9); K.slab(quad(x + 32, f - 12, 34, 12), M.oak, { z: 10, bev: 1.8, h: 2.4 }); K.slab(quad(x + 46, f - 11, 6, 5), M.iron, { z: 13, bev: 1 }); }
// a shelf on iron brackets, and what stands along it in its row: each fn(x)
const shelf = (K, x0, x1, y, n, put, z = 2) => { K.timber(x0, y + 2, x1, y + 2, 4, M.pale, { sq: 1, z: z + 9, wob: 0, rough: 0 }); for (const a of [x0 + 7, x1 - 7]) { K.timber(a, y + 4, a, y + 14, 2, M.iron, { z: z + 2, wob: 0, rough: 0 }); K.timber(a, y + 14, a + 5, y + 4, 2, M.iron, { z: z + 3, wob: 0, rough: 0 }); } for (let i = 0; i < n; i++) put(round(x0 + ((x1 - x0) * (i + 0.5)) / n), i); };
// a kitbag, tied at the neck, its number on it
const kitbag = (K, x, f, s = '', z = 8) => { sackOn(K, x, f, F.cream, { h: 27, hw: 9 }); if (s) num(K, s, x - 2, f - 15, A.crimson[1]); };
// a pell: the post a man learns his cuts on, wrapped in sacking, an old helm on it and a board for a shield
function pell(K, x, f, k = 0) { K.timber(x, f, x, f - 62, 10, M.oak, { sq: 1, z: 6, wob: 0.2, rough: 0.08 }); for (const s of [-1, 1]) K.timber(x + s * 17, f - 1, x + s * 3, f - 15, 5, M.oak, { sq: 1, z: 7, wob: 0 }); K.field([x - 8, f - 52, x + 8, f - 24], (a, b) => abs(a + 0.5 - x) < 7.4 + vnoise(b / 3, k, 2), (a) => 12 + 5 * sqrt(max(0, 1 - ((a + 0.5 - x) / 8.4) ** 2)), M.sack, { t: (a, b) => ((b - f + 80) % 7 === 0 ? -1.4 : 0) + (hash(a >> 1, b >> 2, k) > 0.93 ? -1.6 : 0) }); K.timber(x - 20, f - 49, x + 18, f - 47, 5, M.oak, { sq: 1, z: 15, wob: 0.3 }); helm(K, x, f - 57, 9); K.slab([[x - 28, f - 56], [x - 11, f - 56], [x - 11, f - 40], [x - 19.5, f - 31], [x - 28, f - 40]], k % 2 ? OXW : { R: A.linen, b: 1.9, amp: 2.6, tex: 'wood' }, { z: 19, bev: 1.8, h: 2.6 }); for (let i = 0; i < 3; i++) K.timber(x - 26 + i * 4, f - 52 + i * 3, x - 21 + i * 4, f - 48 + i * 4, 1.4, BLK, { z: 24, wob: 0, rough: 0 }); }
// a gun of the wall: bronze, hooped, on a two-wheeled carriage; d the way it looks
function gun(K, x, f, d = 1, up = 0.12) { const c = cos(up), s = sin(up), p = (u, v = 0) => [x + d * (c * u - s * v), f - 34 - (s * u + c * v)], GM = { ...M.bronze, b: 2.2, amp: 3.2 }; K.timber(x - d * 52, f - 4, x + d * 4, f - 30, 8, M.oak, { sq: 1, z: 4, wob: 0 }); K.timber(...p(-34), ...p(62), 17, GM, { z: 14, r1: 0.62, wob: 0, rough: 0 }); for (const [u, w, h] of [[-33, 6, 20], [-6, 4, 18], [24, 4, 15], [60, 6, 15]]) K.timber(...p(u - w / 2), ...p(u + w / 2), h, GM, { sq: 1, z: 17, wob: 0, rough: 0, t: 0.4 }); K.slab(disc(...p(-41), 4), GM, { box: box(...p(-41), 6), z: 16, bev: 2.6, h: 3.4 }); K.slab(disc(...p(66), 3.6), M.void, { box: box(...p(66), 5), z: 26, bev: 1 }); wheel(K, x, f - 20, 20, { z: 24 }); }
// a drum, its cords in a zigzag, its sticks across the head
function drum(K, x, f, r = 11, h = 20) { W0.cylinder(K, x, f - h, f, r, { R: OXR, b: 2.3, amp: 2.8, tex: 'wood' }, { ch: h, n: 1, z: 12, d: 0.7 }); for (const y of [f - h, f - 4]) W0.hoop(K, x, y, 4, r + 1.5, 14, { arc: 0, mat: BRASS }); K.after.push((I) => { for (let j = 5; j < h - 4; j++) for (let k = -2; k <= 2; k++) { const q = (j - 5) / (h - 9), X = round(x + (k + (k % 2 ? 1 - q : q) - 0.5) * r * 0.42); if (abs(X - x) < r - 1) I.px(X, f - h + j, A.linen[3]); } }); for (const s of [-1, 1]) K.timber(x - 9 * s, f - h - 1, x + 11 * s, f - h - 4, 1.8, M.pale, { z: 26, wob: 0, rough: 0 }); }
// a keg of powder: copper hoops, never iron
const keg = (K, cx, f, w = 24, h = 28) => cask(K, cx, f, w, h, { hoop: { ...M.bronze, b: 2.8 } });
// the board the watch is written on: chalk on black, in columns
function roster(K, x, y, w, h, head) { K.slab(quad(x - 3, y - 3, w + 6, h + 6), M.oak, { z: -4, bev: 1.8, h: 2.4 }); K.slab(quad(x, y, w, h), BLK, { z: -3, bev: 0.6 }); num(K, head, x + (w - head.length * 6) / 2 + 1, y + 4, A.linen[3]); K.after.push((I) => { for (let j = 0; j * 6 + 18 < h; j++) for (let c = 0; c < floor(w / 26); c++) { let a = x + 5 + c * 26; const e = a + 9 + floor(hash(j, c, x) * 9); for (; a < e; a++) if (hash(a, j, c) > 0.16) I.px(a, y + 16 + j * 6, A.linen[hash(a, j) > 0.5 ? 3 : 2]); if (hash(c, j, 7) > 0.35) for (let k = 0; k < 3; k++) I.px(e + 3 + k, y + 17 + j * 6 - k, A.linen[4]); } for (let c = 1; c < floor(w / 26); c++) for (let j = 14; j < h - 2; j++) I.px(x + c * 26 + 1, y + j, A.linen[1]); }); }
// a front of the ward toward the open: a plinth, square stones, a string at each floor, brackets under what is over it
function front(K, x0, x1, y0, f, o = {}) { ashlar(K, x0, y0, x1, f, { mt: FACE, z: -12, seed: o.seed ?? 5, tone: 0.7, calm: 0.8 }); ashlar(K, x0, f - 32, x1, f, { mt: { ...FACE, b: 2 }, z: -8, seed: 8 }); K.slab(quad(x0, f - 35, x1 - x0, 4), TRIMQ, { z: -5, bev: 1.6 }); for (const y of o.strings || []) { K.slab(quad(x0, y, x1 - x0, 5), TRIMQ, { z: -5, bev: 1.8, h: 2.4, t: (a) => ((a - x0) % 32 === 31 ? -1.4 : 0) }); K.slab(quad(x0, y + 5, x1 - x0, 3), TRIMQ, { z: -9, bev: 1.2, t: -1 }); } for (const [x, s] of o.ends || []) quoins(K, x, y0, f, s, -5, { h: 16, mat: { ...TRIMQ, rim: undefined } }); W0.weather(K, (x, y) => x >= x0 && x < x1 && y > y0, y0, f, { seed: o.seed ?? 5, wet: 30 }); }
const brackets = (K, x0, x1, y, step = 32) => { for (let x = x0 + step / 2; x < x1; x += step) for (let j = 0; j < 3; j++) K.slab(quad(x - 5 + j, y + j * 6, 10 - j * 2, 6), TRIMQ, { z: 7 - j * 3, bev: 1.7, h: 2.4, t: -0.2 - j * 0.3 }); };
// rain lying on the flags of a floor at y: a dark skin of water with the sky along it
const puddle = (T, x0, x1, y) => T.after.push((I) => { for (let x = x0; x < x1; x++) { const e = min(x - x0, x1 - 1 - x), d = 1 + (e > 3 ? 1 : 0) + (e > 9 ? 1 : 0); for (let j = 0; j < d; j++) if (I.a(x, y + j)) I.px(x, y + j, j === 0 ? (hash(x >> 2, y, 3) > 0.45 ? E.water[3] : E.pool[4]) : hash(x >> 3, j, 5) > 0.7 ? E.water[2] : E.water[1]); } });

// ================================================================ the Curfew Gate
function curfewGate(r) {
  const f = 368, B = new Mason(r, { ...S0, moon: 0.4 }), K = B.K, P = B.P;
  B.torch(330, 236, { r: 130 }).torch(566, 236, { r: 130 }).torch(1130, 250, { r: 150 });
  // without: the city's own rough granite, under two bays of vault. Within: square, washed, ruled
  K.stones(inRect(0, 0, 640, 400), [0, 0, 640, 400], GRQ, { ch: [11, 15], cl: [16, 36], z: -14, seed: 4, tone: 1, calm: 0.5, gone: 0 }); for (const [a, b] of [[80, 336], [336, 608]]) vault(K, a, b, 216, 124, 96, { trim: C.trim, mt: C.shade }); pier(K, 336, 214, f, 18, { mt: C.trim });
  ashlar(K, 672, 0, 1280, f + 32); wash(K, 672, 32, 1264, f, { seed: 21 }); B.dusk(16, 1264, 96, 150, 0.9);
  // the timetable of the ward, and a box for the man who reads it
  K.slab(quad(404, 176, 116, 52), M.oak, { z: -2, bev: 2.2, h: 3 }); K.slab(quad(409, 181, 106, 42), BLK, { z: 0, bev: 0.8 }); num(K, 'CURFEW AT EIGHT', 418, 187, A.crimson[3]); num(K, 'GATES SHUT', 432, 200, A.linen[3]); num(K, 'NO EXCUSES', 432, 211, A.linen[2]); redBracket(K, 700, 262, 1, { r: 110 }); pil(K, 1262 - 6, 128, f);
  sentry(K, 500, f); redBracket(K, 588, 268, -1); cask(K, 400, f, 26, 32); crate(P, 372, f, 24, 22, 3);
  // the gate itself: the ward's grid drawn up in the wall between, the drum it hangs from in the guardroom over it
  windDrum(K, 740, 92, 70, 14, 6); for (const s of [-1, 1]) K.timber(740 + s * 47, 60, 740 + s * 47, 126, 8, M.oak, { sq: 1, z: 4, wob: 0 }); K.timber(676, 124, 804, 124, 8, M.oak, { sq: 1, z: 5, wob: 0 }); chain(K, 700, 34, 84, { big: 1 });
  barred(K, 1010, 190, 34, 46, { z: -9 }); barred(K, 1090, 190, 34, 46, { z: -9 }); roster(K, 1140, 158, 92, 60, 'WATCH'); armsRack(K, 1160, f, 7, -6, 92); coats(K, 1010, 1106, 236, 4, { gone: 2 });
  B.more = [(T) => { grid(T, 640, 200, 300, { teeth: 1 }); }];
  B.back(); bench(P, 1112, f, { w: 44 }); flag(P, 'back', 910, 70, 60, 150, { war: 1, tail: 'point' }); B.masonry(); shield(P.tiles, 640, 130, { w: 40, h: 46 }); return B.done({ air: air(B) });
}
// a box a man stands his watch in: boards, a little pent roof, black and red
function sentry(K, x, f) { const w = 40, h = 86; K.slab(quad(x, f - h, w, h), OXW, { z: 2, bev: 1.6, uv: (a, b) => [b, a], t: (a) => ((round(a - x) % 8) === 7 ? -1.4 : 0) }); const G = arch(x + w / 2, f, 24, 66, 0.5); K.erase(G, [x + 7, f - 67, x + w - 7, f]); K.glow(G, [x + 7, f - 67, x + w - 8, f - 1], (a, b) => (b > f - 4 ? OAK[1] : a < x + 12 ? OAK[0] : hash(a >> 3, b >> 4, 2) > 0.7 ? OAK[1] : ST[0]), -8); K.slab([[x - 7, f - h + 4], [x + w / 2, f - h - 20], [x + w + 7, f - h + 4]], M.slate, { z: 9, bev: 2.6, h: 3.4, uv: (a, b) => [a, b] }); K.slab(quad(x - 8, f - h + 3, w + 16, 5), M.oak, { z: 12, bev: 1.6 }); K.slab(disc(x + w / 2, f - h - 21, 3.2), BRASS, { box: box(x + w / 2, f - h - 21, 5), z: 14, bev: 2, h: 3 }); K.timber(x + w / 2 + 7, f - 2, x + w / 2 + 9, f - 74, 2.2, M.pale, { z: 0, wob: 0, rough: 0 }); }

// ================================================================ the Drill Yard
function drillYard(r) {
  const f = 368, W = 2560, B = new Mason(r, { ...S0, floor: 'flags', moon: 0.95, trim: { ...TRIMQ, b: 3.2 } }), K = B.K, P = B.P;
  // the lamps first: red over every door, a lantern on each stair
  // ---- the two barrack fronts
  front(K, 16, 976, 32, f, { seed: 5, strings: [168], ends: [[976, 1]] }); front(K, 1584, 2544, 32, f, { seed: 9, strings: [168], ends: [[1584, -1]] }); brackets(K, 16, 976, 32); brackets(K, 1584, 2544, 32);
  // two rows of windows, every one of a size and at its distance: lights out has been called, and not everyone has heard
  for (let i = 0; i < 12; i++) for (const m of [0, 1]) for (const j of [0, 1]) { const x0 = 56 + i * 80, x = m ? 2560 - x0 : x0; if ((x0 > 440 && x0 < (j ? 770 : 690)) || x0 === 216) continue; barred(K, x, j ? 226 : 128, 24, j ? 34 : 38, { lit: hash(i, j, 5 + m * 6) > 0.62, shut: i === 4 + m * 5 && !j ? 2 : 1 }); }
  // the doors of the companies at the street, each with its number and its lamp, a barred light between
  for (const [x, n, s] of [[56, 'I', 1], [438, 'II', -1], [886, 'III', 1], [1674, 'IV', -1], [2196, 'V', 1], [2504, 'VI', -1]]) { oxDoor(K, x, f, 38, 72, { n }); redBracket(K, x + s * 40, 292, s, { r: 110 }); } for (const x of [284, 816, 1744, 2276]) barred(K, x, 322, 24, 30, { lit: x === 284 || x === 2276 });
  lantern(K, 716, 300, { side: 1, r: 90 }); lantern(K, 1844, 300, { side: -1, r: 90 });
  // ---- between them, the yard's own wall, and over it nothing but the night
  ashlar(K, 976, 250, 1584, f, { mt: { ...FACE, b: 1.9 }, z: -44, seed: 14 }); K.slab(quad(976, 246, 608, 6), TRIMQ, { z: -38, bev: 1.8, h: 2.4 }); W0.merlons(K, 984, 1576, 246, { w: 22, gap: 14, h: 18, z: -42, mat: FACE, slits: false }); K.tint((x, y, z) => (z < -36 ? -0.4 - 0.5 * clamp((y - 300) / 60) : 0));
  for (const x of [1032, 1528]) bay(K, x, f, 60, 78, { in: 'deep', z: -34, trim: TRIMQ, mt: DEEPQ, p: 0.3 });
  // the rostrum: the standard on its staff, the drum and the lectern the curfew is read from
  K.timber(1280, 336, 1280, 26, 7, M.pale, { z: 4, wob: 0, rough: 0 }); K.slab(disc(1280, 22, 6), M.gilt, { box: box(1280, 22, 8), z: 8, bev: 3, h: 4 }); K.slab(quad(1268, 324, 24, 12), TRIMQ, { z: 8, bev: 2, h: 3 }); K.timber(1246, 52, 1314, 52, 4, M.iron, { z: 8, wob: 0, rough: 0 }); drum(K, 1212, 336, 12, 22); drum(K, 1240, 336, 10, 18);
  K.timber(1338, 336, 1338, 300, 5, M.oak, { sq: 1, z: 8, wob: 0 }); K.slab(quad(1330, 331, 16, 5), M.oak, { z: 10, bev: 1.6 }); K.slab([[1322, 300], [1354, 292], [1354, 297], [1322, 305]], M.pale, { z: 14, bev: 1.4 }); K.slab([[1326, 296], [1350, 290], [1350, 293], [1326, 300]], LINEN, { z: 17, bev: 1 });
  for (const [x, k] of [[1004, 0], [1112, 1], [1456, 0], [1560, 1]]) pell(K, x, f, k); 
  B.more = [(T) => { for (const [a, b] of [[60, 104], [540, 640], [966, 990], [1080, 1160], [1398, 1440], [1590, 1622], [1976, 2040], [2480, 2520]]) puddle(T, a, b, f); }];
  pits(B); B.back(); flag(P, 'back', 1280, 54, 66, 168, { war: 1, out: 1, tail: 'swallow', rod: null }); for (const x of [216, 2344]) flag(P, 'back', x, 66, 40, 150, { out: 1, tail: 'swallow' }); P.air = {}; B.masonry(); return B.done({ air: air(B, { rain: [[16, W - 16]], crows: [[1040, 226, 1]] }) });
}

// ================================================================ the Parade Gate
function paradeGate(r) {
  const f = 368, B = new Mason(r, { ...S0, stair: 'iron', under: 'none', rail: 'iron', plat: 'iron' }), K = B.K, P = B.P; B.torch(168, 236, { r: 130 }).torch(500, 220, { r: 150 });
  ashlar(K, 0, 0, 640, 400); vault(K, 16, 320, 208, 112, 80, { mt: WALLQ, trim: TRIMQ }); vault(K, 320, 624, 208, 112, 80, { mt: WALLQ, trim: TRIMQ }); pier(K, 320, 206, f, 20, { mt: TRIMQ }); B.dusk(16, 624, 80, 130, 0.9);
  bay(K, 420, f, 96, 104, { in: 'deep', trim: TRIMQ, mt: DEEPQ, p: 0.45, z: -4 }); bay(K, 232, f, 96, 104, { in: 'deep', trim: TRIMQ, mt: DEEPQ, p: 0.45, z: -4 });
  windDrum(K, 420, 178, 84, 15, 8); for (const s of [-1, 1]) K.timber(420 + s * 54, 150, 420 + s * 54, 240, 8, M.oak, { sq: 1, z: 6, wob: 0 }); chain(K, 392, 194, 240, { big: 1 }); chain(K, 448, 194, 240, { big: 1 }); K.timber(470, 178, 600, 128, 3, M.sack, { z: 10, wob: 0, rough: 0 });
  redBracket(K, 566, 266, 1); B.more = [(T) => { grid(T, 616, 200, 300, { teeth: 1 }); }];
  B.back(); const st = statueKnight({ H: 84, R: SQ.slice(1), seed: 4, stance: 'sword', plinth: { h: 14, R: PLR } }); standStatue(P.back, st, 232, f); standStatue(P.back, statueKnight({ H: 84, R: SQ.slice(1), seed: 7, side: -1, stance: 'sword', plinth: { h: 14, R: PLR } }), 420, f); flag(P, 'back', 552, 96, 40, 118, { war: 1 }); B.masonry(); return B.done({ air: air(B) });
}

// ================================================================ the Charnel Postern: the open head of the bell tower, and the bell
function postern(r) {
  const f = 368, B = new Mason(r, { ...S0, moon: 0.8, under: 'corbels' }), K = B.K, P = B.P; B.lamp(420, 300, { r: 120, k: 0.5 });
  const G = [[136, 176, 250], [330, 116, 250], [500, 116, 250]].map(([x, w, h]) => [x, w, h, arch(x, 300, w, h, 0.62)]); ashlar(K, 0, 0, 640, 400, { mt: { ...WALLQ, b: 2.05 }, in: (x, y) => !G.some((g) => g[3](x, y)) }); for (const [x, w, h] of G) { ring(K, x, 300, w, h, 0.62, 0, 9, 0, 16, TRIMQ); K.slab(quad(x - w / 2 - 6, 300, w + 12, 7), TRIMQ, { z: 6, bev: 2, h: 3 }); }
  // a rail of iron along the sills, the frame the great bell swings in, its wheel and its rope
  for (const [x, w] of G) { for (let a = x - w / 2 + 6; a < x + w / 2; a += 11) K.timber(a, 272, a, 301, 2, M.iron, { z: -2, wob: 0, rough: 0 }); K.timber(x - w / 2, 272, x + w / 2, 272, 3, M.iron, { z: 0, wob: 0, rough: 0 }); }
  K.timber(40, 88, 232, 88, 14, M.oak, { sq: 1, z: 10, wob: 0.1 }); for (const x of [54, 218]) { K.timber(x, 88, x, 300, 10, M.oak, { sq: 1, z: 8, wob: 0.1 }); K.timber(x, 136, x + (x < 100 ? 34 : -34), 96, 7, M.oak, { sq: 1, z: 9, wob: 0 }); } K.slab(quad(112, 78, 48, 16), M.oak, { z: 17, bev: 2.4, h: 3 }); for (const s of [-1, 1]) K.slab(quad(136 + s * 17 - 3, 74, 6, 30), M.iron, { z: 20, bev: 1.4 }); castBell(K, 136, 102, 104, 12, {});
  K.after.push((I) => { for (let y = 212; y < f; y++) for (const [i, c] of [[0, 3], [1, 2]]) I.px(136 + i, y, A.linen[y % 4 ? c : c - 1]); });
  sackOn(K, 584, f, F.cream, { h: 26, hw: 11 }); sackOn(K, 562, f, F.cream, { h: 22, hw: 10 }); toolsOn(K, 590, 316, 2, 3); pits(B); B.back(); B.masonry(); const c = fires(B); return B.done({ air: air(B, { rain: [[72, 200], [272, 388], [442, 558]], crows: [[252, 300, -1], [444, 268, 1]] }) });
}

// ================================================================ the General's Door
function generalsDoor(r) {
  const f = 368, B = new Mason(r, { ...S0 }), K = B.K, P = B.P; B.torch(460, 236, { r: 150 }).torch(540, 236, { r: 150 }); ashlar(K, 0, 0, 640, 400); wash(K, 16, 32, 624, f, { seed: 31 }); B.dusk(16, 624, 32, 90, 1);
  K.slab(quad(330, 128, 294, 6), TRIMQ, { z: 0, bev: 2, h: 2.6 }); lettering(K, 'THE IRON WARD', 440, 112, A.crimson[1], null, 'display');
  redLamp(K, 300, 32, 96, { r: 150, k: 1.5 }); B.back(); standStatue(P.back, statueKnight({ H: 112, R: E.bronze, seed: 9, stance: 'sword', plinth: { h: 20, R: PLR } }), 64, f); flag(P, 'back', 420, 158, 56, 150, { war: 1, tail: 'swallow' }); flag(P, 'back', 500, 158, 56, 150, { war: 1, tail: 'swallow' }); flag(P, 'back', 580, 158, 56, 150, { war: 1, tail: 'swallow' }); B.masonry(); return B.done({ air: air(B) });
}

// ================================================================ the Long Barrack Room
function barrackRoom(r) {
  const f = 368, B = new Mason(r, { ...DEAL }), K = B.K, P = B.P; for (const k of [43, 53, 63]) B.ledges[k + ',19'] = B.ledges[k + ',15'] = 'bare';
  for (const x of [612, 836, 996, 1156]) lantern(K, x, x < 640 ? 190 : 176, { free: 1, r: 130, k: 1.15 }); B.lamp(560, 330, { r: 130, k: 1.3, key: 2, z: 26 });
  ashlar(K, 0, 0, 1280, 400); wash(K, 16, 32, 640, f, { seed: 41 }); wash(K, 640, 128, 1264, f, { seed: 42 }); beams(K, 656, 1264, 128, [], {}); beams(K, 16, 640, 32, [240, 440, 632], { gaps: [[64, 128]] }); B.dusk(16, 640, 32, 90, 1); B.dusk(640, 1264, 128, 170, 0.9);
  for (const x of [612, 836, 996, 1156]) chain(K, x, x < 640 ? 50 : 146, x < 640 ? 186 : 172);
  for (const [x, i] of [[688, 1], [848, 2], [1008, 3]]) tiers(K, x, 112, f, [240, 304, 350], i); for (const x of [824, 984]) barred(K, x, 226, 24, 34, { z: -10 });
  // the far end: what they fall in with. By the stair, the stove they dry their boots at
  shelf(K, 1140, 1256, 216, 7, (x) => helm(K, x, 216, 6)); armsRack(K, 1160, f, 8, -6, 96);
  { const x = 560; K.slab(quad(x - 19, f - 52, 38, 44), M.iron, { z: 14, bev: 3, h: 4 }); K.slab(quad(x - 23, f - 56, 46, 6), M.iron, { z: 18, bev: 1.8, h: 2.4 }); for (const s of [-1, 1]) K.timber(x + s * 15, f, x + s * 15, f - 10, 4, M.iron, { sq: 1, z: 12, wob: 0 }); K.slab(quad(x - 11, f - 40, 22, 16), M.void, { z: 19, bev: 1 }); K.glow(inRect(x - 9, f - 38, 18, 12), [x - 9, f - 38, x + 8, f - 27], (a, b) => FS[clamp(3 + floor((b - f + 38) / 3), 3, 7)], 22); for (let i = 0; i < 4; i++) K.timber(x - 9 + i * 6, f - 40, x - 9 + i * 6, f - 25, 1.6, M.iron, { z: 24, wob: 0, rough: 0 }); W0.cylinder(K, x, 50, f - 56, 6, { ...M.iron, b: 2 }, { ch: 48, n: 1, z: 6, d: 0.7 }); for (const y of [120, 200, 280]) W0.hoop(K, x, y, 5, 8, 8, { arc: 0, mat: M.iron }); }
  barred(K, 372, 132, 36, 54, { z: -10 }); barred(K, 492, 132, 36, 54, { z: -10 }); roster(K, 46, 214, 78, 66, 'ORDERS'); shelf(K, 336, 528, 204, 9, (x) => helm(K, x, 204, 6)); coats(K, 336, 528, 224, 8, { gone: 5 }); for (let i = 0; i < 8; i++) boots(K, 346 + i * 24, f, 6); for (const x of [150, 640 - 8]) pil(K, x, 32, f); for (let i = 0; i < 4; i++) kitbag(K, 60 + i * 26, f, String(i + 1));
  B.back(); bench(P, 596, f, { w: 44 }); B.masonry(); return B.done({ air: air(B) });
}

// ================================================================ the Mess Hall
function messHall(r) {
  const f = 368, d = 336, B = new Mason(r, { ...DEAL }), K = B.K, P = B.P; B.ledges['20,16'] = 'boards'; for (const x of [180, 300]) lantern(K, x, 176, { free: 1, r: 130, k: 1.1 }); for (const x of [700, 1020, 1190]) lantern(K, x, 250, { free: 1, r: 130, k: 1.15 });
  ashlar(K, 0, 0, 1280, 400); wash(K, 16, 32, 1264, f, { seed: 51 }); beams(K, 16, 1264, 32, [120, 360, 660, 900], { gaps: [[1152, 1216]] }); B.dusk(16, 1264, 32, 100, 1); for (const x of [180, 300]) chain(K, x, 50, 172); for (const x of [700, 1020, 1190]) chain(K, x, 50, 246);
  for (const x of [120, 360, 586, 820]) pil(K, x, 50, x < 200 ? 312 : f); hearth(B, 444, f, 84, 62, { top: 262, r: 170 }); for (const g of B.late0) g();
  // the officers' end: a cloth on the board, their colours behind them, three tall lights
  for (const x of [176, 304]) barred(K, x, 160, 34, 74, { z: -10 }); table(K, 148, d, 168, 30); K.field([144, d - 32, 320, d - 8], (x, y) => y < d - 14 + 3 * sin((x - 144) / 5.6), (x) => 19 + 1.4 * sin(x * 0.6), REDW, { t: (x, y) => (y < d - 28 ? 0.6 : 0) }); for (let i = 0; i < 4; i++) { const x = 168 + i * 42; turn(K, x, d - 44, d - 32, (v) => (v < 0.45 ? 4 : v < 0.75 ? 1.4 : 3.6), BRASS, { z: 24 }); K.slab(quad(x + 8, d - 35, 15, 3), { ...M.iron, b: 3.4 }, { z: 23, bev: 1 }); }
  const men = (K) => { table(K, 880, f, 330, 32); for (let i = 0; i < 13; i++) { const x = 896 + i * 24; K.field([x, f - 38, x + 13, f - 32], (a, b) => abs(a + 0.5 - x - 6.5) < 6.5 - (b - f + 38) * 0.55, (a) => 22 + 3 * sqrt(max(0, 1 - ((a - x - 6) / 7) ** 2)), { ...M.iron, b: 3.2 }, { t: (a, b) => (b === f - 38 ? 1 : 0) }); K.timber(x + 16, f - 33, x + 21, f - 33, 1.4, M.pale, { z: 22, wob: 0, rough: 0 }); } K.timber(872, f - 17, 1218, f - 17, 5, M.pale, { sq: 1, z: 24, wob: 0, rough: 0 }); for (const x of [886, 1000, 1110, 1204]) K.timber(x, f - 15, x, f, 5, M.oak, { sq: 1, z: 22, wob: 0 }); };
  // the cook's corner under the pipers' gallery, the ale over by the stair's foot, the grace on the wall
  for (let i = 0; i < 3; i++) cask(K, 678 + i * 25, f, 24, 32); cask(K, 690, f - 32, 24, 28); cask(K, 716, f - 32, 24, 28);
  lettering(K, 'Eat. Stand. March.', 640, 116, A.crimson[1], null, 'display'); roster(K, 960, 96, 110, 66, 'RATIONS'); shelf(K, 1090, 1240, 160, 9, (x, i) => turn(K, x, 146, 160, (v) => (v < 0.15 ? 5 : 4.4), { ...M.iron, b: 3 }, { z: 14 }));
  B.back(); for (const x of [150, 222, 290]) stool(P, x, d, 18); flag(P, 'back', 240, 66, 52, 170, { war: 1, tail: 'swallow' }); { const T = new Z.Town(P, 0, 0, P.W, P.H); men(T); T.put('back', { moon: 0.4 }); } B.masonry(); return B.done({ air: air(B, { steam: [[444, 320, 20]] }) });
}

// ================================================================ the Curtain Walk
function curtainWalk(r) {
  const f = 368, W = 2560, B = new Mason(r, { ...S0, moon: 0.95, trim: { ...TRIMQ, b: 3.2 } }), K = B.K, P = B.P; B.ledges['102,14'] = B.ledges['105,10'] = 'bare';
  // the barracks' own roofs beyond the wall's head: one ridge, and a stack every forty feet
  shingles(K, 0, W, () => 286, () => 372, { z: -90, seed: 3 }); for (let x = 90; x < W; x += 170) if (!(x > 780 && x < 1340)) chim(K, x, 246, 306, 26, -84, {}); K.tint((x, y, z) => (z < -60 ? -0.8 : 0));
  // the wall's head
  const par = (a, b) => { ashlar(K, a, 334, b, f, { mt: FACE, z: -8, seed: a }); K.slab(quad(a, 330, b - a, 5), TRIMQ, { z: -3, bev: 1.8, h: 2.4 }); W0.merlons(K, a + 4, b - 4, 330, { w: 26, gap: 18, h: 22, z: -7, mat: FACE }); }; par(16, 800); par(1328, 2544);
  // the bell tower, whose foot stands on the walk
  front(K, 800, 1328, 0, f, { seed: 17, strings: [210], ends: [[800, -1], [1328, 1]] }); brackets(K, 800, 1008, 32, 26); brackets(K, 1120, 1328, 32, 26); oxDoor(K, 1236, f, 40, 78, { n: 'IX' }); loop(K, 880, 96, 32, -8, {}); loop(K, 1236, 96, 32, -8, { lit: 3 }); loop(K, 1160, 300, 28, -8, {}); redBracket(K, 1284, 284, 1); W0.cresset(K, 850, 262, 1, -6, { r: 120 });
  // the bastion the siege broke, and the masons' staging on it: poles, boards, the wheel that lifts their stone
  for (const [x, y0] of [[1636, 128], [1684, 96], [1740, 96], [1788, 128]]) { K.timber(x, 288, x, y0, 6, M.pale, { z: 4, wob: 0.4 }); } for (const [a, b, y] of [[1632, 1792, 224], [1680, 1744, 160]]) { K.timber(a - 6, y + 9, b + 6, y + 9, 4, M.oak, { z: 7, wob: 0.3 }); } K.timber(1636, 284, 1684, 230, 4, M.oak, { z: 2, wob: 0.3 }); K.timber(1788, 284, 1740, 230, 4, M.oak, { z: 2, wob: 0.3 }); for (const [x, y] of [[1636, 224], [1788, 224], [1684, 224], [1740, 224], [1684, 160], [1740, 160]]) K.slab(quad(x - 4, y + 5, 9, 8), M.sack, { z: 12, bev: 2, t: (a, b) => ((round(a + b) % 3) === 0 ? -1 : 0) });
  treadwheel(K, 1866, 232, 46); for (const s of [-1, 1]) K.timber(1866 + s * 34, 288, 1866 + s * 4, 226, 8, M.oak, { sq: 1, z: 30, wob: 0 }); K.timber(1800, 292, 1762, 84, 8, M.oak, { sq: 1, z: 12, wob: 0 }); K.timber(1762, 86, 1860, 190, 2, M.sack, { z: 8, wob: 0, rough: 0 }); K.timber(1762, 88, 1762, 128, 2, M.sack, { z: 14, wob: 0, rough: 0 }); K.slab(quad(1750, 128, 24, 18), NEARQ, { z: 14, bev: 2.4, h: 3.4 });
  for (const [x, y, w] of [[1562, 288, 32], [1596, 288, 32], [1579, 270, 32]]) K.slab(quad(x, y - 18, w, 18), NEARQ, { z: 8, bev: 2.4, h: 3.4 });
  // the watch's platforms, the guns, the fires
  for (const [a, b] of [[320, 480], [2176, 2336]]) { for (const x of [a + 8, (a + b) / 2, b - 8]) K.timber(x, 308, x, f, 7, M.oak, { sq: 1, z: 4, wob: 0.1 }); K.timber(a + 8, f - 6, (a + b) / 2, 314, 4, M.oak, { sq: 1, z: 2, wob: 0 }); K.timber(b - 8, f - 6, (a + b) / 2, 314, 4, M.oak, { sq: 1, z: 2, wob: 0 }); } gun(K, 660, f, -1, 0.18); shot(K, 726, f, 3, 6); ballista(K, 1420, f); gun(K, 2080, f, 1, 0.18); shot(K, 2010, f, 3, 6); for (const x of [200, 2420]) { sentry(K, x - 20, f); redBracket(K, x + (x < 1000 ? 40 : -40), 290, x < 1000 ? 1 : -1); }
  B.more = [(T) => { for (const [a, b] of [[250, 300], [500, 580], [1344, 1380], [1470, 1510], [2110, 2170], [2350, 2390]]) puddle(T, a, b, f); puddle(T, 1810, 1850, 288); }];
  pits(B); B.back(); for (const x of [856, 1272]) flag(P, 'back', x, 44, 44, 150, { war: 1, out: 1, tail: 'swallow' }); B.masonry(); const c = fires(B); return B.done({ smoke: [90, 430, 600, 1450, 1960, 2300].map((x) => [x + 13, 240]), air: air(B, { fires: c.map((l) => [l.x, l.y, 1]), rain: [[16, W - 16]], crows: [[108, 308, 1], [1980, 308, -1]] }) });
}

// ================================================================ the Bell Tower
function bellTower(r) {
  const f0 = 368, f = 768, B = new Mason(r, { ...S0 }), K = B.K, P = B.P; B.torch(50, 236, { r: 130 }).torch(486, 560, { r: 150 }).torch(612, 226, { r: 130 });
  ashlar(K, 0, 0, 640, 800, { mt: { ...WALLQ, b: 2 } }); wash(K, 16, 32, 624, f0, { seed: 61 }); B.dusk(16, 624, 32, 90, 1); B.dusk(16, 624, 400, 450, 1); for (const [x, y] of [[74, 150], [452, 500]]) barred(K, x, y, 26, 52, { z: -10 });
  // the ringing chamber: three ropes down through the floor above and on through this one, their grips of red wool at a man's
  // height; the board of who rang, and how long
  const ropes = [526, 556, 586]; K.after.push((I) => { for (const x of ropes) { for (let y = 32; y < f0; y++) { const s = y > 232 && y < 268; for (let i = s ? -2 : 0; i < (s ? 4 : 2); i++) I.px(x + i, y, s ? E.carpet[clamp(4 - ((i + 2) >> 1) - (y % 4 === 0 ? 1 : 0), 1, 4)] : A.linen[(y + i) % 4 ? 3 - i : 1]); } for (let y = 400; y < 640; y++) for (let i = 0; i < 2; i++) I.px(x + i, y, A.linen[(y + i) % 4 ? 3 - i : 1]); } });
  for (const x of ropes) for (const y of [34, f0 - 3, 404]) K.slab((a, b) => { const d = hypot(a + 0.5 - x - 1, (b + 0.5 - y) * 1.6); return d < 7 && d > 3; }, M.iron, { box: box(x + 1, y, 8), z: 6, bev: 1.2 }); roster(K, 380, 110, 82, 74, 'RUNG BY');
  // below: the weights on their ropes over a box of sand, and the ladders, tallow and spare ropes a tower wants
  for (const [x, h] of [[526, 46], [556, 34], [586, 54]]) { chain(K, x + 1, 600, 632, { big: 1 }); W0.cylinder(K, x + 1, 636, 640 + h, 11, { ...M.iron, b: 2.3, amp: 3 }, { ch: 60, n: 1, z: 8, d: 0.7 }); for (const y of [636, 634 + h]) W0.hoop(K, x + 1, y, 5, 12.5, 11, { arc: 0, mat: M.iron }); } K.slab(quad(514, f - 16, 84, 16), M.oak, { z: 14, bev: 2, h: 3 }); K.slab(quad(519, f - 18, 74, 5), { R: F.ochre, b: 2, amp: 2, tex: 'cloth' }, { z: 12, bev: 1.4 }); for (const [x, y] of [[80, 560], [108, 566]]) { staple(K, x, y); for (let i = 0; i < 3; i++) K.slab((a, b) => { const d = hypot(a + 0.5 - x, (b + 0.5 - y - 18 - i * 3) * 0.86); return d < 11 && d > 7; }, M.sack, { box: box(x, y + 18 + i * 3, 14), z: 8 + i * 2, bev: 1.8 }); }
  plaque(K, 'STRIKE EIGHT AND STAND', 150, 470, A.crimson[1]); B.back(); crate(P, 380, f, 26, 24, 4); B.masonry(); return B.done({ air: air(B) });
}

// ================================================================ the Stables
function stables(r) {
  const f = 368, L = 256, B = new Mason(r, { ...DEAL, floor: 'setts', floorAt: (x, y) => (y < 20 ? 'boards' : 'setts'), timberAt: (x, y) => y >= 16 && y <= 17 && x >= 45 && x <= 73 }), K = B.K, P = B.P; for (const x of [600, 1210]) lantern(K, x, 210, { free: 1, r: 140, k: 1.2 }); for (const x of [976, 1052]) lantern(K, x, 300, { free: 1, r: 90, k: 1 }); for (const x of [752, 856, 1120]) B.lamp(x, 312, { r: 70, k: 0.9 }); lantern(K, 940, 150, { free: 1, r: 130, k: 1 });
  ashlar(K, 0, 0, 1280, 400, { mt: { ...WALLQ, b: 1.9 } }); wash(K, 16, 32, 640, f, { seed: 71 }); pil(K, 640, 50, f, 18); pil(K, 250, 50, f); beams(K, 16, 1264, 32, [250, 660, 940, 1230], { gaps: [[448, 528]] }); B.dusk(16, 1264, 32, 110, 1.1); for (const x of [600, 1210, 940]) chain(K, x, 50, (x === 940 ? 150 : 210) - 4);
  // the stalls under the loft, each with its number and the head that goes with it
  const ST3 = [[728, 'I'], [832, 'II'], [1096, 'III']]; for (const [x, n] of ST3) { K.glow(inRect(x, 290, 88, 78), [x, 290, x + 87, f - 1], (a, b) => (b > f - 6 ? OAK[1] : hash(a >> 4, b >> 5, 3) > 0.7 ? OAK[1] : OAK[0]), -20); for (const a of [x, x + 88]) { K.slab(quad(a - 5, 286, 10, f - 286), M.oak, { z: 10, bev: 2, h: 3, uv: (p, q) => [q, p] }); K.slab(disc(a, 330, 3), BRASS, { box: box(a, 330, 5), z: 16, bev: 2, h: 2.6 }); } }
  // tack along the washed wall, the farrier's tools, the water
  for (const [i, x] of [[0, 330], [1, 380], [2, 430]]) { const LE = { R: F.apron, b: 2.2, amp: 3, tex: 'cloth' }, c = x + 9; K.timber(c, 254, c, 268, 7, M.oak, { sq: 1, z: 2, wob: 0 }); for (const s of [-1, 1]) K.timber(c + s * 7, 268, c + s * 7, 288, 1.6, LE, { z: 8, wob: 0, rough: 0 });
    K.slab([[c - 11, 255], [c + 9, 254], [c + 12, 268], [c + 8, 281], [c - 5, 281], [c - 12, 270]], { ...LE, b: 1.8 }, { z: 8, bev: 2, h: 3 }); K.field([c - 17, 242, c + 17, 262], (a, b) => { const u = (a + 0.5 - c) / 16; return abs(u) < 1 && b > 251 - 8 * max(0, -u - 0.45) * 1.6 - 9 * max(0, u - 0.6) * 1.8 && b < 259 - 3 * u * u; }, (a, b) => 13 + 3 * sqrt(max(0, 1 - ((a + 0.5 - c) / 16) ** 2)), { ...LE, b: 2.8 }, {}); for (const s of [-1, 1]) K.slab((a, b) => { const d = hypot(a + 0.5 - c - s * 7, (b + 0.5 - 292) * 0.9); return d < 4.6 && d > 2.6; }, M.iron, { box: box(c + s * 7, 292, 6), z: 9, bev: 1 }); num(K, ['I', 'II', 'III'][i], x + 7, 230); } toolsOn(K, 482, 286, 4, 3); for (const x of [760, 1100]) barred(K, x, 130, 34, 46, { z: -10 }); roster(K, 570, 88, 76, 60, 'HORSE');
  B.back();
  { const T = new Z.Town(P, 0, 0, P.W, P.H); for (const [x, n] of ST3) { for (let i = 0; i < 9; i++) T.slab(quad(x + 5 + i * 8.7, 330, 8.7, 38), OXW, { z: 14, bev: 0.9, uv: (a, b) => [b, a], t: hash(i, x) - 0.5 }); for (const y of [331, 362]) T.timber(x + 4, y, x + 84, y, 5, M.oak, { sq: 1, z: 18, wob: 0 }); T.slab(quad(x + 36, 340, 16, 13), LINEN, { z: 20, bev: 1 }); num(T, n, x + 44 - n.length * 3 + 1, 343); } T.put('back', { moon: 0.4 }); }
  for (const [x, w] of [[752, 40], [800, 36], [1060, 40]]) bale(P, x, L, w, 22); bale(P, 776, L - 22, 38, 22); hay(P, 880, L); crate(P, 44, f, 28, 26, 3); bale(P, 560, f, 38, 22); bale(P, 566, f - 22, 34, 20); broom(P, 640, f);
  B.masonry(); return B.done({ air: air(B, { horses: ST3.map(([x]) => [x + 24, 290]) }) });
}

// ================================================================ the Quartermaster's Stores
function stores(r) {
  const f = 368, B = new Mason(r, { ...S0, stair: 'iron', under: 'posts', rail: 'iron', wood: undefined }), K = B.K, P = B.P; for (const k of ['58,19', '68,19', '63,15', '5,19']) B.ledges[k] = 'bare'; for (const x of [250, 640]) lantern(K, x, 170, { free: 1, r: 150, k: 1.2 }); for (const x of [900, 1070, 1230]) lantern(K, x, 176, { free: 1, r: 110, k: 1.1 });
  ashlar(K, 0, 0, 1280, 400, { mt: { ...WALLQ, b: 1.9 } }); vault(K, 16, 340, 150, 64, 32, { mt: WALLQ, trim: TRIMQ, rib: 14 }); vault(K, 556, 896, 150, 64, 32, { mt: WALLQ, trim: TRIMQ, rib: 14 }); wash(K, 16, 150, 1264, f, { seed: 81, d: 40 }); beams(K, 896, 1264, 128, [], {}); B.dusk(16, 896, 32, 90, 1); for (const x of [250, 640]) chain(K, x, 66, 166); for (const x of [900, 1070, 1230]) chain(K, x, 146, 172);
  // the counter, and his pigeonholes behind it: a ticket to every man
  drawers(K, 560, 330, 150, 130, 15, 12, M.oak, {}); { const x = 548; K.slab(quad(x, f - 34, 176, 34), M.oak, { z: 16, bev: 2, h: 3, uv: (a, b) => [a, b], t: (a) => ((round(a - x) % 44) < 2 ? -1.4 : 0) }); K.slab(quad(x - 5, f - 39, 186, 6), M.pale, { z: 22, bev: 1.8, h: 2.4 }); ledgers(K, x + 12, f - 40, 44, 3, 20); K.slab(quad(x + 120, f - 42, 34, 4), LINEN, { z: 26, bev: 1 }); }
  // the racks: helms by the dozen, blankets squared, boots by the pair, shields face to face
  const rack = (x0, x1, y, n, put) => { for (const a of [x0 + 3, x1 - 3]) K.timber(a, y - 40, a, f, 5, M.pale, { sq: 1, z: 2, wob: 0 }); K.timber(x0, y + 8, x1, y + 8, 4, M.oak, { sq: 1, z: 5, wob: 0 }); for (let i = 0; i < n; i++) put(round(x0 + 8 + ((x1 - x0 - 16) * (i + 0.5)) / n), y, i); };
  rack(928, 1056, 304, 7, (x, y) => helm(K, x, y, 6)); rack(1088, 1216, 304, 6, (x, y, i) => { folded(K, x - 8, y, 17, i % 2 ? REDW : WOOL, 6); folded(K, x - 8, y - 9, 17, i % 2 ? REDW : WOOL, 6); folded(K, x - 8, y - 18, 17, i % 2 ? REDW : WOOL, 6); }); rack(1008, 1136, 240, 6, (x, y) => boots(K, x - 3, y, 6)); rack(80, 224, 304, 5, (x, y, i) => { kitbag(K, x, y, String(i + 1)); });
  for (let i = 0; i < 4; i++) pavise(K, 946 + i * 28, f, i % 2, 4); for (let i = 0; i < 3; i++) for (let j = 0; j < 2 - (i === 2 ? 1 : 0); j++) K.slab(quad(1096 + i * 36, f - 24 - j * 24, 34, 24), M.pale, { z: 8, bev: 2, h: 3, uv: (a, b) => [a, b] }); armsRack(K, 88, f, 12, -4, 56);
  B.back(); crate(P, 300, f, 30, 28, 5); crate(P, 332, f, 28, 26, 8); crate(P, 316, f - 28, 26, 24, 2); flag(P, 'back', 480, 190, 36, 100, {}); for (const [x, y] of [[1113, f - 9], [1149, f - 9], [1185, f - 9], [1113, f - 33], [1149, f - 33]]) shield(P.back, x, y - 12, { w: 12, h: 14 }); B.masonry(); return B.done({ air: air(B) });
}

// ================================================================ the Powder Cellar
function powderCellar(r) {
  const f = 368, B = new Mason(r, { ...S0, under: 'wall' }), K = B.K, P = B.P; B.ledges['33,19'] = 'bare'; ashlar(K, 0, 0, 640, 400, { mt: { ...WALLQ, b: 1.6 } }); vault(K, 16, 480, 190, 60, 32, { mt: WALLQ, trim: TRIMQ, round: 1, rib: 16 }); B.dusk(16, 480, 32, 150, 1.2);
  // one light, behind glass, in the wall itself, where no spark can come of it
  { const G = arch(420, 262, 26, 36, 0.4); K.erase(G, [406, 225, 434, 262]); K.glow(G, [406, 225, 433, 261], (a, b) => { const d = hypot(a + 0.5 - 420, (b + 0.5 - 250) * 0.8); return (a - 420) % 9 === 0 || (b - 226) % 12 === 0 ? FS[1] : FS[clamp(round(7 - d * 0.32), 2, 7)]; }, -14); ring(K, 420, 262, 26, 36, 0.4, 0, 6, 2, 10, TRIMQ); B.lamp(420, 248, { r: 170, k: 1.35 }); plaque(K, 'NO FLAME', 560, 236, A.crimson[1]); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5 - j; i++) keg(K, 300 + i * 27 + j * 13.5, f - j * 27, 26, 28); for (let i = 0; i < 2; i++) keg(K, 40 + i * 27, f, 26, 28); keg(K, 53, f - 27, 26, 28); for (const x of [548, 576, 604]) keg(K, x, 304, 24, 26); for (const x of [534, 614]) K.timber(x, 306, x, f, 6, M.oak, { sq: 1, z: 4, wob: 0 }); K.timber(528, 313, 624, 313, 4, M.oak, { sq: 1, z: 5, wob: 0 }); shot(K, 224, f, 4, 7); B.back(); B.masonry(); return B.done({ air: air(B, { drips: [[190, 74, f]] }) });
}

// ================================================================ the General's Stair
function generalsStair(r) {
  const f0 = 368, f = 768, B = new Mason(r, { ...S0 }), K = B.K, P = B.P; B.torch(420, 226, { r: 140 }).torch(88, 588, { r: 140 }).torch(590, 600, { r: 130 });
  ashlar(K, 0, 0, 640, 800); wash(K, 16, 32, 624, f0, { seed: 91 }); wash(K, 16, 400, 624, f, { seed: 92 }); B.dusk(16, 624, 32, 90, 1); B.dusk(16, 624, 400, 460, 1); redLamp(K, 120, 32, 130, { r: 160, k: 1.6 }); redLamp(K, 400, 400, 470, { r: 130, k: 1.5 });
  for (const y of [204, 604]) K.slab(quad(16, y, 608, 4), BLK, { z: -8, bev: 1 });
  B.back(); const S = (x, y, o) => standStatue(P.back, statueKnight({ H: 96, R: SQ.slice(1), plinth: { h: 16, R: PLR }, ...o }), x, y); S(560, f0, { seed: 3, side: -1 }); S(60, f, { seed: 6 }); S(150, f, { seed: 8 }); for (let i = 0; i < 2; i++) flag(P, 'back', 520 + i * 66, 70, 46, 128, { war: i, tail: 'swallow' }); for (let i = 0; i < 3; i++) flag(P, 'back', 430 + i * 66, 420, 46, 130, { war: i !== 1, tail: 'swallow' }); B.masonry(); return B.done({ air: air(B) });
}

// ================================================================ the small rooms
function strongroom(r) {   // what General Varkoth kept: other men's colours, struck and hung head down, and the pay of the ward
  const f = 368, B = new Mason(r, { ...S0, stair: 'iron', under: 'none' }), K = B.K, P = B.P; B.torch(60, 240, { r: 130 }).torch(590, 240, { r: 150 }); ashlar(K, 0, 0, 640, 400); wash(K, 16, 32, 624, f, { seed: 101 }); B.dusk(16, 624, 32, 100, 1); K.slab(quad(104, f - 8, 64, 8), TRIMQ, { z: 10, bev: 2, h: 3 }); bay(K, 136, f - 8, 74, 130, { in: 'deep', trim: TRIMQ, mt: DEEPQ, z: -4 });
  strongbox(K, 440, f, 62, 40); strongbox(K, 510, f, 50, 34); strongbox(K, 566, f, 44, 30); shelf(K, 436, 560, 262, 1, () => ledgers(K, 444, 262, 108, 5, 12));  const flags = [[230, F.teal], [272, A.ochre], [314, F.slate]]; for (const [x, R] of flags) { K.timber(x, 40, x, 178, 3, M.pale, { z: 4, wob: 0, rough: 0 }); K.field([x - 16, 96, x + 16, 176], (a, b) => abs(a + 0.5 - x) < 5 + 9 * clamp((b - 96) / 60) + 1.5 * sin(b / 5) && b < 168 + 7 * vnoise(a / 3, x, 4), (a) => 8 + 2.4 * sin(a * 0.8 + x), { R, b: R.length * 0.42, amp: 2.6, tex: 'cloth' }, {}); }
  B.back(); B.masonry(); return B.done({ air: air(B) });
}
const cell = (o) => (r) => { const f = 368, B = new Mason(r, { ...S0, under: 'posts' }), K = B.K, P = B.P, top = o.top; o.light(B, K, P, f); ashlar(K, 0, 0, 640, 400, o.dark ? { mt: { ...WALLQ, b: 1.5 } } : {}); o.wall(B, K, P, f, top); B.dusk(16, 624, top, top + 50, 1); B.back(); o.goods?.(B, K, P, f); B.masonry(); o.last?.(B, K, P, f); return B.done({ air: air(B, o.air?.(B, f) || {}) }); };
const ROOM = {
  barracks_1: curfewGate, barracks_2: drillYard, barracks_3: paradeGate, barracks_4: postern, barracks_5: generalsDoor, barracks_6: barrackRoom, barracks_7: messHall, barracks_8: curtainWalk, barracks_9: bellTower, barracks_a: stables, barracks_b: stores, barracks_c: powderCellar, barracks_d: generalsStair, barracks_f: strongroom,
  // the signal loft over the gatehouse: shuttered lamps, and the book of who answered
  barracks_g: cell({ top: 112, light: (B, K) => { redLamp(K, 200, 112, 170, { r: 140, k: 1.5 }); redLamp(K, 440, 112, 170, { r: 140, k: 1.5 }); B.lamp(320, 330, { r: 120, k: 0.6 }); }, wall: (B, K, P, f) => { wash(K, 16, 112, 624, f, { seed: 111 }); for (const x of [120, 520]) barred(K, x, 246, 60, 70, {}); shelf(K, 236, 404, 214, 5, (x, i) => { glassLamp(K, x, 214, 204, [A.crimson, F.teal, A.ochre, A.crimson, F.teal][i], { k: 0, r: 1 }); }); plaque(K, 'ONE FIRE TWO FLOOD THREE FOE', 320, 236); table(K, 470, f, 84, 30); ledgers(K, 480, f - 31, 36, 3, 14); } }),
  // the ward's chapel: a font, and kneelers in two ranks
  barracks_h: cell({ top: 80, light: (B, K) => { B.torch(150, 236, { r: 130 }).torch(490, 236, { r: 130 }); }, wall: (B, K, P, f) => { wash(K, 16, 80, 624, f, { seed: 121 }); vault(K, 16, 624, 176, 104, 80, { mt: WALLQ, trim: TRIMQ, round: 1 }); bay(K, 320, f, 120, 170, { in: 'deep', trim: TRIMQ, mt: DEEPQ, z: -4 }); lettering(K, 'He counts us', 274, 136, A.crimson[1], null, 'display'); for (const x of [90, 550]) barred(K, x, 270, 26, 50, {}); }, goods: (B, K, P, f) => { for (const x of [40, 96, 400 + 10]) bench(P, x, f, { w: 46 }); } }),
  // under the General's wayring: his runners' room
  barracks_i: cell({ top: 112, light: (B, K) => { B.torch(130, 236, { r: 130 }); redLamp(K, 430, 112, 176, { r: 140, k: 1.5 }); }, wall: (B, K, P, f) => { wash(K, 16, 112, 624, f, { seed: 131 }); roster(K, 250, 168, 140, 74, 'ORDERS'); for (let i = 0; i < 4; i++) { const x = 60 + i * 0; } shelf(K, 440, 600, 252, 6, (x) => helm(K, x, 252, 6)); }, goods: (B, K, P, f) => { bench(P, 60, f, { w: 60 }); bench(P, 140, f, { w: 60 }); } }),
  // the font under it, the stair
  barracks_j: cell({ top: 32, light: (B, K) => { B.torch(90, 240, { r: 130 }).torch(590, 240, { r: 150 }); }, wall: (B, K, P, f) => { wash(K, 16, 32, 624, f, { seed: 141 }); bay(K, 500, f, 110, 150, { in: 'deep', trim: TRIMQ, mt: DEEPQ, z: -4 }); barred(K, 520, 170, 30, 60, {}); } }),
  // the lock-up, bricked shut with what was in it
  barracks_k: cell({ dark: 1, top: 112, light: (B, K) => { B.lamp(300, 300, { r: 150, k: 0.5 }); lantern(K, 330, 208, { free: 1, r: 130, k: 1 }); }, wall: (B, K, P, f) => { wash(K, 16, 112, 624, f, { seed: 151, sound: 0.7 }); chain(K, 330, 112, 204); for (let i = 0; i < 9; i++) K.timber(200 + i * 13, 160, 200 + i * 13, f, 4, M.iron, { z: 2, wob: 0, rough: 0 }); for (const y of [162, 250, 350]) K.timber(196, y, 310, y, 5, M.iron, { sq: 1, z: 4, wob: 0, rough: 0 }); K.timber(40, f - 26, 130, f - 26, 6, M.oak, { sq: 1, z: 6, wob: 0 }); for (const x of [44, 126]) chain(K, x, f - 60, f - 26); K.after.push((I) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) for (let k = 0; k < 7; k++) I.px(50 + i * 6 + (i % 5 === 4 ? -k * 3 + 8 : 0), 210 + j * 14 + k, SLATE[2]); }); }, air: (B, f) => ({ drips: [[420, 114, f]] }) }),
  // the bell-ringer's hole behind the tower, unlit
  barracks_l: cell({ dark: 1, top: 112, light: (B, K) => { B.lamp(140, 320, { r: 130, k: 0.6 }); }, wall: (B, K, P, f) => { castBell(K, 420, f - 78, 72, 6, { crack: 1, mute: 1 }); K.slab(quad(376, f - 7, 88, 7), M.oak, { z: 4, bev: 1.8 }); for (const x of [210, 250]) { staple(K, x, 200); chain(K, x, 206, 280); } cask(K, 540, f, 26, 32); } }),
  // the drummers' den, up over the ringing floor
  barracks_m: cell({ dark: 1, top: 80, light: (B, K) => { lantern(K, 420, 196, { free: 1, r: 140, k: 1.1 }); }, wall: (B, K, P, f) => { wash(K, 16, 80, 624, f, { seed: 171, sound: 0.8 }); beams(K, 16, 624, 80, [], {}); chain(K, 420, 98, 192); drum(K, 90, f, 13, 24); drum(K, 122, f, 11, 20); drum(K, 104, f - 24, 11, 18); barred(K, 180, 210, 26, 44, {}); plaque(K, 'LEFT RIGHT LEFT', 520, 236); }, goods: (B, K, P, f) => { stool(P, 460, f); crate(P, 540, f, 28, 26, 4); } }),
};
export const has = (r) => !!ROOM[r.id], paint = (r) => ROOM[r.id](r);
