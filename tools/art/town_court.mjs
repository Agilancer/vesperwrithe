// The Pilgrims' Court in Bellmourn's market: the town's way ring and the first Weeping Sun, in a place made for the two of them.
// It is older than the street: a chapel of Tessariel's that lost its roof before anyone's grandmother was born, and the market
// grew up on either side of it. Its east end still stands, a pointed arch of two orders under what is left of its gable, and the
// font is where it always was, under the arch. From there the wall comes down in broken courses, past a lancet with some of her
// blue glass still in its head, to nothing: behind the way ring there is only the night. One pier of the west door is left, with
// the first few stones of its arch. The town keeps candles burning on the sill, and that is all it has done to the place.
//   courtLights(P)  its lights: the cold one of the way-stones, the sun's red one, the candles
//   court(P)        the walls, laid on P.back
//   flags(P)        its paving, laid over the street's own
// Where the ring and the font stand is COURT in src/town.js.
import { Town, SUN, M, ST, IR, E, F, A, MOSS, hash, vnoise, lerp, clamp, still, reds, warms, colds, inLamp } from './town_light.mjs';
import { inPoly, rect as quad, disc, worn, ivy, foot } from './woods_works.mjs';
import { backRow } from './town_street.mjs';
import { stand } from './town_goods.mjs';
import { pinnacle } from './town_minster.mjs';
import { SHRINE, restingSun } from './weeping_sun.mjs';
import { FONT as HF, body, guard } from './heartfont.mjs';
import { WAY, wayFrames, fxFrames, bandAt } from './wayring.mjs';
import { TILE } from '../../src/rooms.js';
import { COURT } from '../../src/town.js';
const { sin, cos, abs, max, min, floor, round, sqrt, hypot, PI, atan2 } = Math;
const X0 = COURT.x0 * TILE + 6, X1 = (COURT.x1 + 1) * TILE - 10, RING = COURT.ring * TILE + 8, FONT = COURT.font * TILE + 8, W = X1 - X0;   // 694 to 1094
// its stone is the town's, on ramps of its own so that the sun's red (key 5) falls on this place and on nothing else in Bellmourn
const CR = E.carpet, HL = E.hall, RS = reds([...ST], [ST[0], ST[1], CR[0], CR[1], CR[1], CR[2], HL[5], HL[6]]), RM = reds([...MOSS], [CR[0], CR[0], CR[1], CR[1], CR[2]]);
warms(RS, inLamp(ST)); colds(RS, [...ST.slice(0, 3), E.pool[3], E.pool[4], E.pool[5], E.pool[6], E.pool[7]]);
const mossy = (cut, low = 0.1) => [{ R: RM, b: 1.9, cut, up: 0.66, sc: 11, low }];
const WALL = { ...M.mossy, R: RS, b: 2.7, over: mossy(1.17) }, DEEP = { ...M.dark, R: RS, b: 1.9, amp: 2.2 }, CUT = { ...M.dressed, R: RS, b: 3.4, amp: 3, rim: ST[7], over: mossy(1.3, 0.05) }, TOOL = { ...still(M.dressed), R: RS, b: 3.5, amp: 3.2 }, PAVE = { ...M.mossy, R: RS, b: 3.7, amp: 2.4, over: mossy(1.36, 0) };
const WAX = { R: [A.linen[1], A.linen[2], A.linen[3], A.linen[4]], b: 2, amp: 2, tex: 'none' };
const SILL = [866, 34];   // the candles' ledge under the broken lancet: its middle, and how high over the floor

export function courtLights(P) { P.lamps.push({ x: RING, y: P.FLY - 30, z: 26, r: 78, k: 1, key: 3 }, { x: FONT, y: P.FLY - 72, z: 26, r: 96, k: 1.35, key: 5 }, { x: SILL[0], y: P.FLY - SILL[1] - 14, z: 14, r: 44, k: 0.6 }); }

// how high the wall still stands at x (room px): down from the arch in broken courses to a kerb behind the ring
const TOP = [[694, 0], [812, 0], [813, 22], [826, 24], [827, 38], [838, 40], [839, 74], [846, 76], [847, 118], [856, 122], [868, 128], [880, 146], [892, 150], [900, 166], [1036, 166], [1046, 150], [1060, 148], [1061, 130], [1072, 128], [1073, 104], [1086, 100], [1096, 96]];
const topAt = (x) => { for (let i = 1; i < TOP.length; i++) if (x < TOP[i][0]) { const [a, h] = TOP[i - 1], [b, k] = TOP[i]; return h + (k - h) * clamp((x - a) / (b - a)); } return 0; };

export function court(P) {
  const y0 = P.FLY, HT = 252, K = new Town(P, X0, y0 - HT, W + 4, HT), X = (x) => x - X0, Y = (v) => HT - v;
  // the next street's roofs, down the hill, so that over the ring there is mostly sky
  backRow({ ...P, FLY: y0 + 62 }, X0 - 6, X1 + 8, { seed: 17, lo: 96, hi: 170, sink: 70, dark: 1 });
  const cx = X(FONT), R0 = 53, SP = 88, Q = R0 * 0.42, arc = (r) => (x, y) => { const d = abs(x + 0.5 - cx), v = HT - y - 0.5; return v < SP ? d < r : hypot(d + Q, v - SP) < r + Q; }, top = (r) => SP + sqrt((r + Q) ** 2 - Q ** 2), out = R0 + 15;
  // ---- the wall, course on course, bitten off along its top; a plinth to it, and the low kerb that is all there is behind the ring
  const bite = (x) => topAt(x + X0) + (hash((x + 400) / 9 | 0, 31) - 0.5) * 7, inW = (x, y) => HT - y - 0.5 < bite(x) && !arc(R0)(x, y), WX = X(838);
  K.stones(inW, [X(812), Y(170), W + 3, HT], WALL, { ch: [9, 12], cl: [13, 24], seed: 23, tone: 1.3, z: 0, jit: 1.4 });
  K.stones((x, y) => x >= X(836) && HT - y < 15 && !arc(R0)(x, y), [X(836), Y(15), W + 3, HT], CUT, { ch: [14, 14], cl: [18, 28], z: 4, seed: 9, tone: 0.8, gone: 0, roll: 0 });
  // the footings of the wall that is gone, from the pier to where it still stands: he steps down on the other side, to the back lanes
  K.stones((x, y) => HT - y < 11 + (hash((x + 40) / 13 | 0, 61) < 0.4 ? -4 : 0) + (hash((x + 40) / 13 | 0, 62) < 0.25 ? 4 : 0), [X(716), Y(16), X(840), HT], WALL, { ch: [6, 8], cl: [12, 22], seed: 57, tone: 1.2, z: 2 });
  // ---- the gable over the arch: two raking copings; the left one is broken short, the right goes up to the stump of its cross
  const gx = cx, gb = 164, gt = 218, half = 74; K.stones((x, y) => { const v = HT - y - 0.5, d = x + 0.5 - gx, k = (gt - v) / (gt - gb) * half; return v >= gb && v < gt && abs(d) < k && !arc(out - 4)(x, y) && (d > -26 + (hash(floor(v / 7), 3) - 0.5) * 12 || v < 178 + (hash(floor((d + 90) / 8), 5) - 0.5) * 9); }, [gx - half, Y(gt), gx + half, Y(gb)], WALL, { ch: [8, 11], cl: [12, 20], seed: 41, tone: 1.2, z: 1 });
  { const n = 7; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.94) / n, p = (t) => [gx + 6 + (half - 2) * (1 - t), Y(gb + (gt - gb) * t)]; const [ax, ay] = p(a), [bx, by] = p(b); K.slab([[ax + 3, ay + 3], [ax + 3, ay - 5], [bx + 3, by - 5], [bx - 3, by + 2]], CUT, { z: 9, bev: 1.8, h: 2.6, t: 0.3 + (hash(i, 8) - 0.5) * 0.8 }); } }
  K.slab([[gx - 5, Y(gt - 9)], [gx + 13, Y(gt - 9)], [gx + 11, Y(gt + 3)], [gx - 3, Y(gt + 3)]], CUT, { z: 10, bev: 2, h: 3 }); K.slab(quad(gx + 1, Y(gt + 17), 5, 15), CUT, { z: 11, bev: 1.6, h: 2.6 }); K.slab([[gx - 1, Y(gt + 13)], [gx + 13, Y(gt + 14)], [gx + 14, Y(gt + 9)], [gx - 1, Y(gt + 9)]], CUT, { z: 11, bev: 1.6, h: 2.6 });
  // ---- within the arch: the east wall in its own shade, the arch of a walled-up window on it, and nothing else, for the sun hangs before it
  K.stones(arc(R0), [cx - R0, Y(top(R0)) - 1, cx + R0, HT], DEEP, { ch: [10, 12], cl: [15, 22], z: -20, seed: 77, tone: 0.8, gone: 0, jit: 0.8, roll: 0, bev: 1.2 });
  { const w = (r) => (x, y) => { const d = abs(x + 0.5 - cx), v = HT - y - 0.5; return v > 20 && (v < 96 ? d < r : hypot(d + r * 0.5, v - 96) < r * 1.5); }; K.slab((x, y) => w(37)(x, y) && !w(33.5)(x, y), { ...TOOL, b: 2.6 }, { box: [cx - 39, Y(150), cx + 39, Y(19)], z: -17, bev: 1.2, h: 2 }); K.slab(quad(cx - 41, Y(22), 82, 4), { ...TOOL, b: 2.8 }, { z: -15, bev: 1.4, h: 2 }); }
  K.tint((x, y, z) => (z < -12 && arc(R0)(x, y) ? (x + 0.5 - cx) / R0 * 0.6 - (HT - y > SP ? (HT - y - SP) / 70 : 0) - 0.2 - 1.3 * clamp(1.6 - hypot((x + 0.5 - cx) / 25, (HT - y - 72) / 30)) : 0));   // (darkest just behind the sun)
  // ---- the arch: two orders of cut stones; its shafts, their bases and capitals; the hood with a head at either foot
  const orders = [[R0, R0 + 7, 3], [R0 + 7, out, 9]]; orders.forEach(([a, b, z], k) => { const I = arc(a), O = arc(b); for (let n = -8; n <= 8; n++) { const ang = (n / 7.5) * 1.32, sect = (x, y) => { const t = atan2(x + 0.5 - cx, HT - y - SP + 8); return (t >= ang - 0.088 || n === -8) && (t < ang + 0.088 || n === 8); }; K.slab((x, y) => Y(SP) > y && O(x, y) && !I(x, y) && sect(x, y), CUT, { box: [cx - b - 2, Y(top(b)) - 3, cx + b + 2, Y(SP)], z: z - (hash(n + 9, k, 3) < 0.16 ? 2 : 0), bev: 1.6, h: 2.6, t: (hash(n + 9, k, 5) - 0.5) + (n > 0 ? 0.3 : -0.2) }); }
    for (const s of [-1, 1]) { const x = cx + s * ((a + b) / 2), l = min(cx + s * a, cx + s * b); K.stones(inPoly(quad(l, Y(SP), b - a, SP)), [l, Y(SP), l + b - a, HT], CUT, { ch: [13, 16], cl: [9, 9], z: z - 3, seed: 5 + k, tone: 0.9, gone: 0, jit: 0.5, roll: 0 });
      K.timber(x, Y(SP - 8), x, Y(13), 5.6, TOOL, { z, wob: 0, rough: 0, t: s * 0.3 }); K.slab(quad(x - 4, Y(13), 8, 4), TOOL, { z: z + 4, bev: 1.3, h: 2 }); K.slab(quad(x - 5, Y(9), 10, 9), CUT, { z: z + 5, bev: 1.6, h: 2.4, t: 0.2 });
      K.slab([[x - 3, Y(SP - 10)], [x + 3, Y(SP - 10)], [x + 5, Y(SP - 1)], [x - 5, Y(SP - 1)]], TOOL, { z: z + 4, bev: 1.4, h: 2.4 }); for (const q of [-2.6, 2.6]) K.slab(disc(x + q, Y(SP - 4), 2.4, 2), TOOL, { box: [x + q - 4, Y(SP), x + q + 4, Y(SP - 8)], z: z + 7, bev: 1.6, h: 2, t: 0.3 }); K.slab(quad(x - 5.5, Y(SP + 1), 11, 3), CUT, { z: z + 8, bev: 1, h: 1.6, t: 0.4 }); } });
  { const a = out, b = a + 4; K.slab((x, y) => y < Y(SP - 1) && arc(b)(x, y) && !arc(a)(x, y), CUT, { box: [cx - b - 2, Y(top(b)) - 2, cx + b + 2, Y(SP - 1)], z: 13, bev: 1.6, h: 2.6 }); for (const s of [-1, 1]) { const x = cx + s * (a + 2); K.slab(disc(x, Y(SP - 4), 5, 6), CUT, { box: [x - 6, Y(SP + 3), x + 6, Y(SP - 11)], z: 15, bev: 3, h: 4.4 }); K.after.push((I) => { for (const d of [-2, 1]) { I.px(round(x + d), Y(SP - 3), ST[1]); I.px(round(x + d), Y(SP - 2), ST[2]); } I.px(round(x - 1), Y(SP - 7), ST[1]); I.px(round(x), Y(SP - 7), ST[1]); }); } }
  // the keystone: her flame, cut in the stone and still a little gilt
  { const ky = Y(top(R0 + 7)) - 5; K.slab([[cx - 7, ky - 7], [cx + 7, ky - 7], [cx + 5, ky + 11], [cx - 5, ky + 11]], CUT, { z: 15, bev: 1.8, h: 3, t: 0.3 }); K.after.push((I) => { const G = E.gold, f = ['...a...', '..ab...', '..abb..', '.abcb..', '.abccb.', 'abccdb.', 'abcddb.', '.abcb..', '..aa...']; f.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') I.px(cx - 3 + i, ky - 4 + j, G['abcd'.indexOf(c) + 1]); })); }); }
  // ---- the lancet beside it, its left side gone with the wall: the jamb, half its tracery, and the glass that has stayed in
  { const wx = X(SILL[0] + 4), yb = Y(SILL[1] + 8), w = 34, h = 84, G = (r) => (x, y) => { const d = abs(x + 0.5 - wx), v = yb - y - 0.5, s = h * 0.56; return v > 0 && (v < s ? d < r : hypot(d + r * 0.9, v - s) < r * 1.9); }, IN = G(w / 2 - 4), OUT = G(w / 2); K.slab((x, y) => OUT(x, y) && !IN(x, y) && HT - y < bite(x) + 5 && (x > wx - 8 || yb - y < 34 + hash(y >> 3, 6) * 6), CUT, { box: [wx - w / 2 - 1, yb - h - 2, wx + w / 2 + 1, yb], z: 5, bev: 1.8, h: 2.8 });
    K.erase((x, y) => IN(x, y), [wx - w / 2, yb - h, wx + w / 2, yb - 1]); K.timber(wx, yb, wx, yb - 46, 3.4, CUT, { z: 1, wob: 0, rough: 0.05 }); K.slab([[wx - 1.6, yb - 44], [wx + 1.6, yb - 44], [wx + 8, yb - 58], [wx + 12, yb - 66], [wx + 9, yb - 66], [wx + 4, yb - 56]], CUT, { z: 1, bev: 1.2, h: 2 });
    const BL = [E.glass[0], E.glass[1], E.glass[2], E.glass[3], E.glass[4]], GG = [E.gold[1], E.gold[2], E.gold[3]], lead = (x, y) => { const a = (x - wx) / 5 + (yb - y) / 7, b = (x - wx) / 5 - (yb - y) / 7; return abs(a - round(a)) < 0.12 || abs(b - round(b)) < 0.12; }, held = (x, y) => { const v = yb - y; return IN(x, y) && x > wx + 1 && v > 20 && v > 26 + (x - wx > 7 ? -7 : 5) + (hash(x >> 2, y >> 2, 7) - 0.5) * 10; };
    K.glow(held, [wx, yb - h, wx + w / 2, yb], (x, y) => { if (lead(x, y)) return IR[0]; const c = hash(round((x - wx) / 5 + (yb - y) / 7), round((x - wx) / 5 - (yb - y) / 7), 9), l = (yb - y) / h; return c > 0.78 ? GG[c > 0.9 ? 1 : 0] : BL[clamp(round(1.2 + l * 2 + (c - 0.4) * 1.6), 0, 4)]; }, -6);
    // the sill, and the town's candles on it
    K.slab(quad(wx - 25, yb - 1, 48, 7), CUT, { z: 9, bev: 2, h: 3, t: 0.4 }); K.slab(quad(wx - 21, yb + 6, 40, 4), CUT, { z: 6, bev: 1.4, h: 2 }); [[-20, 6], [-15, 10], [-9, 5], [-4, 8], [8, 11], [13, 6], [18, 8]].forEach(([dx, n], i) => { K.slab(quad(wx + dx - 1.5, yb - 1 - n, 3, n), WAX, { z: 14, bev: 1, h: 1.6 }); if (i % 2 || i === 4) (P.court ||= []).push([X0 + wx + dx, y0 - HT + yb - 1 - n]); }); }
  // ---- the buttress at its east corner, and the wall going down behind the neighbour
  { const bx = X(1042); for (const [w, v0, v1, z] of [[24, 0, 62, 12], [19, 62, 112, 9], [14, 112, 142, 6]]) { K.stones(inPoly(quad(bx, Y(v1), w, v1 - v0)), [bx, Y(v1), bx + w, Y(v0)], CUT, { ch: [11, 14], cl: [12, 16], z, seed: v0 + 3, tone: 1, jit: 0.8, gone: 0, roll: 0 }); K.slab([[bx - 1, Y(v1 - 3)], [bx + w + 2, Y(v1 - 3)], [bx + w - 5, Y(v1 + 8)], [bx - 1, Y(v1 + 8)]], CUT, { z: z + 3, bev: 2, h: 3, t: 0.6 }); } K.slab(quad(bx - 1, Y(9), 28, 9), CUT, { z: 15, bev: 2, h: 3 }); }
  // ---- the one pier left of the west door: four shafts about a core, its capital, and the first stones of an arch that goes nowhere
  { const px = X(709), hh = 104; K.slab(quad(px - 15, Y(7), 30, 7), CUT, { z: 6, bev: 2, h: 3 }); K.slab(quad(px - 13, Y(14), 26, 7), CUT, { z: 5, bev: 2, h: 3, t: 0.2 }); K.stones(inPoly(quad(px - 8, Y(hh), 16, hh - 13)), [px - 8, Y(hh), px + 8, Y(13)], CUT, { ch: [12, 15], cl: [16, 16], z: 0, seed: 14, gone: 0, jit: 0.4, roll: 0 }); for (const [d, z] of [[-9, 2], [9, 2], [0, 6]]) { K.timber(px + d, Y(hh - 7), px + d, Y(17), 6.4, TOOL, { z, wob: 0, rough: 0, t: d > 0 ? 0.4 : d < 0 ? -0.3 : 0 }); K.slab(quad(px + d - 4.5, Y(18), 9, 5), TOOL, { z: z + 3, bev: 1.6, h: 2.4 }); K.slab([[px + d - 3.4, Y(hh - 9)], [px + d + 3.4, Y(hh - 9)], [px + d + 5.4, Y(hh)], [px + d - 5.4, Y(hh)]], TOOL, { z: z + 3, bev: 1.6, h: 2.6 }); }
    K.slab(quad(px - 16, Y(hh + 5), 32, 6), CUT, { z: 12, bev: 1.8, h: 2.8, t: 0.4 });
    // (its arch would have sprung to the right, over the ring: five stones of it are up there still, the last one hanging by its moss)
    const ax = px + 58, ay = Y(hh + 5), r0 = 50, r1 = 66; for (let i = 0; i < 5; i++) { const a0 = PI - i * 0.17, a1 = a0 - 0.162, p = (a, r) => [ax + cos(a) * r, ay - sin(a) * r]; K.slab(worn(inPoly([p(a0, r0), p(a0, r1 - (i === 4 ? 4 : 0)), p(a1, r1 - (i === 4 ? 6 : 0)), p(a1, r0 + (i === 4 ? 3 : 0))]), i + 3, i > 2 ? 0.7 : 0.3), CUT, { box: [px - 14, ay - 62, px + 40, ay + 2], z: 8 - (i === 4 ? 1.5 : 0), bev: 1.8, h: 2.8, t: (hash(i, 77) - 0.5) * 0.9 }); }
    K.stones((x, y) => { const v = HT - y - 0.5; return x >= px - 15 && x < px - 4 && v >= hh + 5 && v < hh + 26 - (x - px + 15) * 0.4; }, [px - 15, Y(hh + 27), px - 3, Y(hh + 5)], WALL, { ch: [7, 9], cl: [9, 12], z: 5, seed: 8, jit: 1 }); }
  // ---- what has come down, where it lay: a drum of the pier and two stones of the wall, grown into the grass
  for (const [x, w, h, z, s] of [[823, 20, 11, 9, 1], [840, 13, 8, 12, 2], [1072, 17, 10, 17, 3]]) K.slab(worn(inPoly(quad(X(x), Y(h), w, h)), s * 7, 0.8), WALL, { box: [X(x) - 3, Y(h) - 3, X(x) + w + 3, HT], z, bev: 3, h: 3.4, t: 0.2 });
  // ivy over the broken shoulder of the wall and up the pier; grass along every foot
  K.after.push((I) => { I.g = HT; ivy(I, X(705), HT, 84, 10, 5, { n: 2 }); ivy(I, X(1083), HT, 96, 16, 12, { n: 2 }); foot(I, 2, X(FONT - 44), 41, E.grass, 8, 0.42); foot(I, X(FONT + 44), W, 43, E.grass, 9, 0.46); });
  K.put();
  if (SUN.on) byDay(P); else for (const [x, y] of P.court || []) P.lights.push({ x, y }); delete P.court;
}
// in the epilogue's morning (town_dawn.mjs) nobody rests and nobody travels, so the two of them are painted in: the ring asleep, the font standing open to the sun
function byDay(P) { const y0 = P.FLY, at = (im, ox, oy, x, y) => SUN.blit(P, im, x - ox, y - oy);
  const W0 = Object.fromEntries([...wayFrames('town'), ...fxFrames()].map((f) => [f.name, f])), lay = (n, x, y) => { const f = W0[n]; if (f) at(f.img, f.ox || 0, f.oy || 0, x, y); }, t = y0 - WAY.TREAD; lay('table_0', RING, t); for (const [x, n, w] of bandAt(0)) lay(`sign_${n}_${w}_0`, RING + x, t + WAY.BAND); lay('clasp_0', RING, t); lay('seat_0', RING, y0);
  for (const im of [body('town', 0), guard('town', HF.OPEN - 1, -1)]) at(im, HF.W / 2, HF.H, FONT, y0); at(restingSun(HF.LIP.town[0]), SHRINE, SHRINE, FONT, y0 - HF.SUN); at(guard('town', HF.OPEN - 1, 1), HF.W / 2, HF.H, FONT, y0); }

// the court's paving: great worn flags, moss in the joints, a cut kerb at either end, and one ring of darker setts where the way ring stands
export function flags(P) { const x0 = X0 + 4, w = X1 - X0 - 12, K = Object.assign(new Town(P, x0, P.FLY, w, 13), { ground: 7 }); for (let x = 0, k = 0; x < w; k++) { const end = !k || x > w - 30, L = end ? 12 : 27 + floor(hash(k, 51) * 15), r = min(L, w - x); K.slab((a, b) => a >= x && a < x + r - 1 && b >= 0 && b < 11 - (end ? 0 : floor(hash(k, 52) * 2)), end ? CUT : PAVE, { box: [x, 0, x + r, 12], z: end ? 3 : 2, bev: 2.2, h: 2.2, dome: 0.5, t: (hash(k, 53) - 0.5) * 0.9 }); x += L; }
  K.after.push((I) => { for (let x = 0; x < w; x++) for (let y = 0; y < 11; y++) if (!(I.get(x, y) >>> 24)) I.px(x, y, y < 3 ? E.grass[3] : y < 7 ? E.grass[2] : ST[0]); }); K.put('tiles', { line: false, tidy: false }); }
