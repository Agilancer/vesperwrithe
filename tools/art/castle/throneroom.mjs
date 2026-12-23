// Velscour's throne room (spire_a3, 80 x 50), the stage of the last fight, painted whole on the mason. The hall of a vain
// man: black-violet porphyry on the crag's black basalt, colossal, a storm outside, and behind the throne the one great
// window of the castle, an eclipse in leaded glass. The throne is no part of it: it is a thing of the fight, live, and
// stands on the dais at x 640. A STAGE FIRST: all of the wall is dark, cool and low, the glass alone a little brighter;
// what is made here is made in the shade of its own stone, and nothing looks like a ledge that is none.
// Where things stand (px): the floor 768, the dais 544-736 at 736; the window 482-798 wide, 180-700, its eclipse about
// (640, 552); piers at 236, 424 | 856, 1044; the vault springs at 258 and is closed at 52. The two halves are not a mirror:
//   west   the lord in stone on a plinth he can be stood beside (the ledge at 688); five portraits, all of him, each
//          frame bigger than the last, up the wall from a hand's breadth to the height of the hall
//   east   a knight in a tabernacle on two shafts (its cornice the ledge at 624); a second lord in bronze, for whom the string
//          course was cut and the window over him made short, because the first was not tall enough
//   and    by the throne the steps he gets up to it by; on the wall by the east pier his height, and over it his height
import * as SW from './spirework.mjs';
import { TRIMB, WALLB, NEARB, VEL, velv, GLT, spike, horns, corona, coronaLamp, mk, standStatue, statueKnight, relief, vee, Img, IR, BZ, E, hash, clamp, vnoise, quad, disc, arch, box } from './spirework.mjs';
import { warms, colds } from '../town_light.mjs';
import { PHOBOS as PH } from '../palette.mjs';
import { banner } from '../heraldry.mjs';
import { gateParts } from '../packs/gatescene.mjs';
const { sin, cos, abs, max, min, floor, round, sqrt, hypot, PI, atan2 } = Math, mod = SW.mod;

// ---------------------------------------------------------------- the stuffs
// porphyry: the black of the crag gone violet. Its own steps by the candles, and by the cold of the great window
const BK = PH.black, AS = PH.ash, LS = E.lampstone, PO = E.pool;
const PORR = colds(warms([BK[0], BK[1], BK[2], BK[3], BK[4], BK[5], AS[4], AS[5]], [LS[0], LS[0], LS[1], LS[2], LS[3], LS[4], LS[5], LS[6]], [LS[0], LS[0], LS[1], LS[2], LS[3], LS[4], LS[5], LS[6]]), [BK[0], PO[0], PO[1], PO[2], PO[3], PO[4], PO[5], PO[6]]);
const WALL = { ...WALLB, R: PORR, b: 2.3, amp: 2.1 }, DEEP = { R: PORR, b: 1.2, amp: 1.7, tex: 'ashlar' }, WEB = { R: PORR, b: 1.9, amp: 2, tex: 'ashlar' };
const P1 = { R: PORR, b: 3.2, amp: 2.9, tex: 'none', rim: PORR[5] }, P2 = { R: PORR, b: 2.4, amp: 2.6, tex: 'none' }, P3 = { R: PORR, b: 1.6, amp: 2.2, tex: 'none' }, PB = { R: PORR, b: 2.9, amp: 2.6, tex: 'cloth', rim: PORR[5] };
const GLD = { R: GLT, b: 2, amp: 2.2, tex: 'none' };   // gilt that has not been in the light for two hundred years

// ---------------------------------------------------------------- mouldings that follow a pointed arch
// how far a point lies outside the opening (inside it: below nothing), and how far round it, from the springing up
const geo = (cx, yb, w, h, p) => { const R = w * p, sp = yb - h + sqrt(max(0, R * R - (R - w / 2) ** 2)); return { cx, yb, w, h, p, R, sp, at: (x, y) => { const a = x + 0.5 - cx, b = y + 0.5 - sp, s = a < 0 ? -1 : 1; if (b >= 0) return [abs(a) - w / 2, -b, s]; const dx = a - s * (w / 2 - R), d = hypot(dx, b); if (dx * s < 0) return [hypot(0, b) - sqrt(R * R - (R - w / 2) ** 2), R, s]; return [d - R, R * atan2(-b, s * dx), s]; } }; };
// one order of it, from a to b px outside the opening. z(d): its section; t(d, s, side): its tone; foot: where its jambs stop
const order = (K, g, a, b, z, mt, t = () => 0, foot = g.yb, only = () => true) => { const up = sqrt(max(0, (g.R + b) ** 2 - (g.R - g.w / 2) ** 2)); K.field([g.cx - g.w / 2 - b - 1, g.sp - up - 2, g.cx + g.w / 2 + b + 1, foot - 1], (x, y) => { if (y >= foot || !only(x, y)) return false; const [d] = g.at(x, y); return d >= a && d < b; }, (x, y) => z(g.at(x, y)[0]), mt, { t: (x, y) => t(...g.at(x, y)) }); };
const roll = (a, b, z, k = 1) => (d) => { const u = (d - (a + b) / 2) / ((b - a) / 2); return z + k * ((b - a) / 2) * sqrt(max(0, 1 - u * u)); };
const joints = (L, dk = -1.3, v = 0.5) => (d, s, g) => { const q = s < 0 ? -s : s, i = floor(q / L); return (mod(q, L) < 1 ? dk : 0) + (hash(i + (s < 0 ? 90 : 0), g + 3, 7) - 0.5) * v; };
const inside = (g) => (x, y) => y < g.yb && g.at(x, y)[0] < 0;
// a round shaft, its drums; and what it stands on and carries
const rod = (K, cx, y0, y1, r, z, mt = P1, t = 0) => K.field([cx - r - 1, y0, cx + r + 1, y1 - 1], (x, y) => abs(x + 0.5 - cx) < r && y >= y0 && y < y1, (x) => z + r * sqrt(max(0, 1 - ((x + 0.5 - cx) / r) ** 2)), mt, { t: (x, y) => { const v = mod(y1 - y, 52), k = floor((y1 - y) / 52); return (v < 1 ? -1.1 : v >= 51 ? 0.4 : 0) + (hash(k, round(cx), 3) - 0.5) * 0.35 + t; } });
const band = (K, cx, y, w, h, z, mt = P1, t = 0) => K.slab(quad(cx - w / 2, y, w, h), mt, { z, bev: min(h / 2, 2.2), h: min(h * 0.6, 3), t });

// ---------------------------------------------------------------- a clustered pier, floor to vault
// w its breadth; rings: the rows it is bound at
function pier(K, cx, y0, y1, w, o = {}) { const z = o.z ?? 8, big = w >= 50, h = w / 2, B = big ? 46 : 34, yb = y1 - B, L = big ? [[0, 0.19, 9], [-0.27, 0.12, 5], [0.27, 0.12, 5], [-0.44, 0.075, 0], [0.44, 0.075, 0]] : [[0, 0.23, 7], [-0.34, 0.14, 2], [0.34, 0.14, 2]];
  K.slab(quad(cx - h, y0 + 10, w, yb - y0 - 4), P3, { z: z - 4, bev: 2, h: 3 }); for (const [u, r, zz] of L) rod(K, cx + u * w, y0 + 16, yb + 2, r * w, z + zz);
  for (const y of o.rings || []) { band(K, cx, y, w + 7, 3, z + 21, P1, -0.2); band(K, cx, y + 3, w + 10, 4, z + 23, GLD); band(K, cx, y + 7, w + 7, 3, z + 21, P1, -0.6); }
  // its foot: a block a man could lie on, a hollow, two rolls
  band(K, cx, y1 - 12, w + 18, 12, z + 24, PB); K.slab(quad(cx - h - 6, yb + 12, w + 12, B - 23), PB, { z: z + 19, bev: 2, h: 3, t: -0.35 }); band(K, cx, yb + 9, w + 14, 4, z + 23, P1); band(K, cx, yb + 5, w + 6, 4, z + 17, P2, -0.8); band(K, cx, yb, w + 9, 5, z + 21, P1);
  if (big) { const a = round(cx - h), q = w; K.carve(quad(a, yb + 17, q, B - 34), 2.2, { t: 0.7 }); }
  // its head: the thorns of the house's crown, and the stone they carry
  const T = y0 + 22; K.slab([[cx - h + 1, T + 1], [cx + h - 1, T + 1], [cx + h + 7, y0 + 8], [cx - h - 7, y0 + 8]], P3, { z: z + 16, bev: 2, h: 3 }); band(K, cx, T, w + 5, 4, z + 20, GLD, 0.3);
  const n = big ? 7 : 5; for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1; spike(K, cx + u * h * 0.92, T + 1, i % 2 ? 13 : 18, u * 8, big ? 8 : 7, i % 2 ? { ...GLD, b: 1.6 } : { ...GLD, b: 2.6 }, z + 19 + (i % 2 ? 0 : 2)); }
  band(K, cx, y0 + 4, w + 13, 4, z + 24, P2); band(K, cx, y0 - 3, w + 18, 7, z + 27, P1); }

// ---------------------------------------------------------------- one bay of the vault between the faces of two piers
function vaultBay(K, x0, x1, sp, crown, o = {}) { const cx = (x0 + x1) / 2, w = x1 - x0, h = sp - crown, p = max(0.5, (h * h + (w * w) / 4) / (w * w)), g = geo(cx, sp + 0.01, w, h, p), top = 32, z = -2;
  // the webs over the wall's arch, in small stones; they go up into the dark
  K.stones((x, y) => x >= x0 && x < x1 && y >= top && y < sp && g.at(x, y)[0] >= 11, [x0, top, x1, sp], WEB, { ch: [10, 10], cl: [18, 32], z: z - 5, seed: round(cx), tone: 0.5, calm: 0.8, gone: 0, roll: 0.4, jit: 0.6 });
  order(K, g, 0, 7, roll(0, 7, z + 1), P1, joints(24)); order(K, g, 7, 9, () => z - 3, P3, () => -1); order(K, g, 9, 14, roll(9, 14, z), P2, joints(24, -1));
  // the ribs that part them: out of the pier's head, each its own way to the ridge
  for (const s of [-1, 1]) { const X = s < 0 ? x0 : x1; for (const [u, q, r] of o.ribs || [[0.13, 1.15, 5], [0.3, 1.35, 6]]) SW.FB.rib(K, X - s * 1, sp + 4, X - s * w * u * 1.04, 18, r, z + 5, { mt: P1, sq: q }); }
  K.tint((x, y, zz) => (zz < 6 && x >= x0 && x < x1 && y < 150 ? -0.9 * clamp((150 - y) / 110) : 0)); }
// the stone at a vault's crown, his mark on it
const keystone = (K, x, y, r) => { K.slab(disc(x, y, r), P1, { box: box(x, y, r + 1), z: 12, bev: 3, h: 5 }); K.carve(disc(x, y, r - 3), 2.4, { box: box(x, y, r), t: -0.6 }); for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2 + PI / 6, q = r * 0.42; K.slab(disc(x + cos(a) * q, y + sin(a) * q, r * 0.25), P1, { box: box(x + cos(a) * q, y + sin(a) * q, r * 0.4), z: 13, bev: 1.6, h: 2.4 }); } K.slab(disc(x, y, r * 0.24), GLD, { box: box(x, y, r * 0.4), z: 16, bev: 1.6, h: 2.4 }); };

// ---------------------------------------------------------------- the great window
const WX = 640, WY = 552, W0 = 316, WF = 700, WH = 520;   // its middle, the eclipse's row, its breadth, its sill, its height
const LEAD = IR[0], LEAD2 = IR[1];
function greatWindow(K) { const g = geo(WX, WF, W0, WH, 0.78), IN = inside(g), z = -6, bx = [WX - W0 / 2 - 1, WF - WH - 1, WX + W0 / 2 + 1, WF - 1], M = [-79, 0, 79], RO = 137, RI = 127, ex = 640, ey = 234, er = 25;
  K.erase(IN, bx);
  // the lights over the eclipse: four, their heads pointed under the arch; one small eye over all
  const heads = [[-118.5, 71, 306], [-39.5, 71, 262], [39.5, 71, 262], [118.5, 71, 306]].map(([c, w, y]) => ({ c: WX + c, w, y, G: arch(WX + c, WF + 40, w, WF + 40 - y, 0.95), g: geo(WX + c, WF + 40, w, WF + 40 - y, 0.95) }));
  const D = (x, y) => hypot(x + 0.5 - WX, y + 0.5 - WY), eye = (x, y) => hypot(x + 0.5 - ex, y + 0.5 - ey), light = (x, y) => (y < WF - 5 && D(x, y) >= RO ? heads.find((l) => l.G(x, y)) : null), mou = (x, y) => MOU.some(([a, b, q]) => hypot(x + 0.5 - WX - a, y + 0.5 - b) < q), open = (x, y) => D(x, y) < RI || eye(x, y) < er || mou(x, y) || !!light(x, y);
  K.glow((x, y) => IN(x, y) && glass(x, y, D(x, y), eye(x, y), light(x, y)) !== null, bx, (x, y) => glass(x, y, D(x, y), eye(x, y), light(x, y)), z - 12);
  // the stone that holds it
  K.slab((x, y) => IN(x, y) && !open(x, y), P1, { box: bx, z: z - 4, bev: 2.6, h: 4.4 });
  for (const [cx, cy, a, b] of [[WX, WY, RI - 1, RO + 2], [ex, ey, er - 1, er + 6], ...MOU.map(([u, v, q]) => [WX + u, v, q - 1, q + 4])]) K.field(box(cx, cy, b + 1), (x, y) => { const d = hypot(x + 0.5 - cx, y + 0.5 - cy); return IN(x, y) && d >= a && d < b; }, (x, y) => roll(a, b, z - 1, 0.9)(hypot(x + 0.5 - cx, y + 0.5 - cy)), P1, { t: (x, y) => { const s = mod((atan2(y + 0.5 - cy, x + 0.5 - cx) / PI) * (b > 60 ? 16 : 4), 1); return s < (b > 60 ? 0.035 : 0.1) ? -1.2 : 0.1; } });
  order(K, g, -12, -7.5, roll(-12, -7.5, z - 2, 0.9), P2, joints(26), 330, (x, y) => !open(x, y) && !heads.some((l) => l.g.at(x, y)[0] < 5)); K.field(bx, (x, y) => IN(x, y) && y < 470 && D(x, y) > RO + 2 && g.at(x, y)[0] < -7 && !open(x, y) && eye(x, y) > er + 6 && !MOU.some(([a, b, q]) => hypot(x + 0.5 - WX - a, y + 0.5 - b) < q + 4) && heads.some((l) => { const d = l.g.at(x, y)[0]; return d >= 0 && d < 4.5; }), (x, y) => roll(0, 4.5, z - 2, 0.9)(min(...heads.map((l) => { const d = l.g.at(x, y)[0]; return d < 0 ? 99 : d; }))), P1, {});
  K.tint((x, y) => (IN(x, y) && y < 330 && !open(x, y) && g.at(x, y)[0] < -13 && (mod(y, 31) < 1 || (mod(x + floor(y / 31) * 23, 46) < 1)) && eye(x, y) > er + 7 && !heads.some((l) => l.g.at(x, y)[0] < 5) ? -0.9 : 0));
  // its reveal, order in order out to the face of the wall, and the hood that keeps the rain of two hundred years off nobody
  order(K, g, -4, 0, () => z - 6, P3, (d, s, q) => (q > 0 ? 0.2 : -0.7)); order(K, g, 0, 5, (d) => z - 6 + d, P2, joints(26)); order(K, g, 5, 7, () => z - 6, P3, () => -1.4); order(K, g, 7, 14, roll(7, 14, z, 1.2), P1, joints(26)); order(K, g, 14, 16, () => z - 3, P3, () => -1.4); order(K, g, 16, 25, (d) => z + 6 + min(2, d - 16, 25 - d), PB, joints(26, -1.5, 0.8)); order(K, g, 25, 30, roll(25, 30, z + 9), P1, joints(39), g.sp);
  // the sill, and the wall's own foot under it
  K.slab([[WX - 176, WF], [WX + 176, WF], [WX + 182, WF + 8], [WX - 182, WF + 8]], P1, { z: 8, bev: 2.4, h: 3.4 }); band(K, WX, WF + 8, 352, 4, 5, P2, -0.8); return g; }
// what is in it, at (x, y): d from the eclipse's middle, e from the small eye's, l the light it is in. null: clear glass, the storm
const CLEAR = null, HALO = [PO[1], PO[2], PO[3], PO[4], PO[5], PO[6], PO[7]], VIO = PH.violet, NR = 36, RAY = [122, 86, 104, 80, 114, 92];   // NR: the corona's tongues; RAY: how far out each comes, by turns
function glass(x, y, d, e, l) { const X = x + 0.5 - WX, Y = y + 0.5 - WY;
  if (d < 127) { const a = mod(atan2(Y, X) / (PI * 2) + 1, 1), up = (X * 0.6 - Y * 0.8) / (d + 0.01);   // up: which way round it is lit, 1 to the upper right
    if (d < 54) { const k = mod(a * 12, 1), wd = 0.5 / (d * 2 * PI / 12 + 0.01); if (d > 52.4 || abs(d - 27) < 0.6 || (d > 27 && min(k, 1 - k) < wd * 1.2)) return BK[0]; return d > 42 && up > 0.35 ? BK[2] : BK[1]; }
    if (d < 60) return HALO[clamp(round(3.6 + up * 1.6 - (d > 58.6 ? 1 : 0) + (up > 0.985 ? 1 : 0)), 2, 6)]; if (d < 61.2) return LEAD;
    // the corona: tongues of cut glass, two facets each, close at their roots and drawn out thin, each leaning a little the way the sun turns
    const q = (a + 0.00066 * (d - 61)) * NR + 0.5, i = mod(floor(q), NR), off = mod(q, 1) - 0.5, len = RAY[i % 6] + (hash(i, 4, 9) - 0.5) * 7, v = (d - 61) / (len - 61), half = v < 1 ? 0.5 * (1 - v) ** 0.82 : -1, arc = (d * PI * 2) / NR;
    if (half > 0 && abs(off) < half) { if ((half - abs(off)) * arc < 1) return LEAD; if (len > 98 && mod(v * 3, 1) < 0.045 && v > 0.1) return LEAD; const t = 3.1 - v * 2.7 + up * 0.8 + (off > 0 ? 0.35 : -0.45); return i % 6 === 1 || i % 6 === 3 ? VIO[clamp(round(t + 0.2), 1, 3)] : HALO[clamp(round(t), 0, 4)]; }
    if (d > 124.6 || abs(d - 100) < 0.6) return LEAD; const sp = mod(a * 18 + 0.5, 1); if (min(sp, 1 - sp) * (d * PI * 2) / 18 < 0.6) return LEAD; const c = mod(floor(a * 18 + 0.5), 18); return d < 100 ? PO[hash(c, 3, 8) > 0.5 ? 1 : 0] : c > 9 ? CLEAR : PO[c % 2]; }
  if (e < 25) { const q = hypot(x + 0.5 - 634, y + 0.5 - 238); return e > 23.6 ? LEAD : q < 16 ? (q > 14.8 ? LEAD : BK[1]) : HALO[clamp(round(2.2 + (X - (y + 0.5 - 234)) / 24), 1, 4)]; }
  const m = MOU.find(([a, b, r]) => hypot(X - a, y + 0.5 - b) < r); if (m) { const q = hypot(X - m[0], y + 0.5 - m[1]); return q > m[2] - 1.2 || (q > m[2] * 0.36 && min(abs(X - m[0]), abs(y + 0.5 - m[1])) < 0.9) ? LEAD : q < m[2] * 0.36 ? E.glassR[1] : PO[X > m[0] ? 3 : 2]; }
  if (!l) return LEAD; const dd = -l.g.at(x, y)[0], u = x + 0.5 - l.c, v = WF - y - 0.5; if (dd < 1.2) return LEAD; if (dd < 5.4) return dd > 4.4 || mod(v, 22) < 1 ? LEAD : floor(v / 22) % 5 === 2 ? E.glassR[u > 0 ? 1 : 0] : PO[u > 0 ? 2 : 1]; if (mod(v, 66) < 2) return LEAD2; const p = u / 13 + v / 17, r = u / 13 - v / 17, f = (k) => abs(k - round(k)); if (f(p) < 0.045 || f(r) < 0.045) return LEAD; const k = hash(floor(p), floor(r), round(l.c)); const low = clamp((y - 440) / 220) * 0.42; return k > 0.91 + low * 0.12 ? PO[2] : k > 0.72 - low ? PO[k * 977 % 1 > 0.5 ? 1 : 0] : CLEAR; }   // (toward its foot more of it is stained: what stands before it is read against that)
// the small round lights in its head: x from the middle, y, half their breadth
const MOU = [[-86, 262, 11.5], [86, 262, 11.5], [-50, 224, 8], [50, 224, 8]];

// ---------------------------------------------------------------- the lesser windows: two lights and an eye, clear but for their borders
function lancet(K, cx, foot, w, h, o = {}) { const g = geo(cx, foot, w, h, 1.05), IN = inside(g), z = -9, bx = [cx - w / 2 - 1, foot - h - 1, cx + w / 2 + 1, foot - 1], lw = w / 2, er = w * 0.17, ey = g.sp - w * 0.36, L = [-1, 1].map((s) => ({ c: cx + s * lw / 2, G: geo(cx + s * lw / 2, foot, lw - 5, foot - g.sp + lw * 0.42, 0.95) })); K.erase(IN, bx);
  const lit = (x, y) => L.find((l) => y < foot && l.G.at(x, y)[0] < 0), E1 = (x, y) => hypot(x + 0.5 - cx, y + 0.5 - ey), c = (x, y) => { const l = lit(x, y), e = E1(x, y); if (!l && e >= er) return LEAD; if (!l) return e > er - 1.2 ? LEAD : e < 3.4 ? E.glassR[1] : mod((atan2(y + 0.5 - ey, x + 0.5 - cx) / PI) * 3 + 0.5, 1) < 0.1 ? LEAD : PO[y + 0.5 < ey ? 2 : 1]; const dd = -l.G.at(x, y)[0], u = x + 0.5 - l.c, v = foot - y - 0.5; if (dd < 1.1) return LEAD; if (dd < 4) return dd > 3.1 || mod(v, 18) < 1 ? LEAD : PO[floor(v / 18) % 4 === 0 ? 2 : 1]; if (mod(v, 54) < 2) return LEAD2; const p = u / 11 + v / 14.5, r = u / 11 - v / 14.5, f = (k) => abs(k - round(k)); return f(p) < 0.055 || f(r) < 0.055 ? LEAD : hash(floor(p), floor(r), round(l.c)) > 0.84 ? PO[1] : CLEAR; };
  K.glow((x, y) => IN(x, y) && (lit(x, y) || E1(x, y) < er) && c(x, y) !== null, bx, c, z - 10); K.slab((x, y) => IN(x, y) && !lit(x, y) && E1(x, y) >= er, P2, { box: bx, z: z - 4, bev: 2, h: 3.4 });
  order(K, g, 0, 5, () => z - 3, P3, joints(24)); order(K, g, 5, 10, roll(5, 10, z, 1), P2, joints(24)); order(K, g, 10, 16, (d) => z + 3 + min(1.6, d - 10, 16 - d), { ...PB, b: 2.4 }, joints(24, -1.3, 0.7)); order(K, g, 16, 20, roll(16, 20, z + 5), P2, joints(36), g.sp);
  K.slab([[cx - w / 2 - 17, foot], [cx + w / 2 + 17, foot], [cx + w / 2 + 21, foot + 7], [cx - w / 2 - 21, foot + 7]], PB, { z: z + 12, bev: 2, h: 3 }); band(K, cx, foot + 7, w + 34, 4, z + 8, P2, -0.8); if (o.lamp !== false) K.P.lamps.push({ x: cx, y: foot - h * 0.4, z: 40, r: o.r ?? 150, k: 0.5, key: 3, free: 1 }); }

// ---------------------------------------------------------------- niches and who stands in them
function niche(K, cx, foot, w, h, o = {}) { const g = geo(cx, foot, w, h, o.p ?? 0.9), IN = inside(g), z = o.z ?? -7, bx = [cx - w / 2 - 1, foot - h - 1, cx + w / 2 + 1, foot - 1]; K.erase(IN, bx);
  // its back is a hollow half-round: dark to the west of it, a little light come round on the east
  K.field(bx, IN, (x) => z - 8 - 16 * sqrt(max(0, 1 - ((x + 0.5 - cx) / (w / 2)) ** 2)), DEEP, { t: (x, y) => { const v = (foot - y) / 26, u = (x + 0.5 - cx) / (w / 2); return (mod(foot - y, 26) < 1 ? -0.9 : 0) + (abs(mod(asin1(u) * 2.2 + (floor(v) % 2) * 0.5, 1)) < 0.05 ? -0.8 : 0) + (u > 0.55 ? 0.8 : u < -0.3 ? -0.4 : 0) - 0.9 * clamp(1 - (y - foot + h) / (h * 0.5)); } });
  order(K, g, 0, 4, (d) => z - 3 + d, P3, joints(20)); order(K, g, 4, 9, roll(4, 9, z + 1), P2, joints(20)); order(K, g, 9, 15, (d) => z + 4 + min(1.6, d - 9, 15 - d), { ...PB, b: 2.5 }, joints(20, -1.3, 0.7)); return g; }
const asin1 = (u) => Math.asin(clamp(u, -1, 1));
// the block he stands on: what holds the ledge of its cornice up. (x0, x1) the ledge, y its row, f the floor
function plinth(K, x0, x1, y, f) { const w = x1 - x0, c = (x0 + x1) / 2; K.slab(quad(x0 + 7, y + 10, w - 14, f - y - 10), { ...PB, rim: undefined }, { z: 14, bev: 2, h: 3 }); K.slab(quad(x0 + 3, y + 12, w - 6, 5), P2, { z: 17, bev: 2, h: 3 }); band(K, c, f - 11, w, 11, 21, PB); band(K, c, f - 16, w - 7, 5, 18, P1, -0.2);
  const a = y + 23, h = f - 22 - a; K.carve(quad(x0 + 15, a, w - 30, h), 3, { t: 0.9 }); K.slab(quad(x0 + 18, a + 3, w - 36, h - 6), { ...PB, b: 2.2, rim: undefined }, { z: 12.4, bev: 1.4, h: 1.6 }); K.after.push((I) => relief(I, c, round(a + h / 2 - 7), 15, PORR, 3, { raised: true })); }

// ---------------------------------------------------------------- the lower wall
// blind arcading along the foot of it, low and in shade
function arcade(K, x0, x1, y0, y1) { const n = max(1, round((x1 - x0) / 25)), p = (x1 - x0) / n, z = -10; K.slab(quad(x0, y0, x1 - x0, y1 - y0), { ...PB, b: 2, rim: undefined }, { z, bev: 1 }); for (let i = 0; i < n; i++) { const c = x0 + (i + 0.5) * p, g = arch(c, y1 - 10, p - 8, y1 - y0 - 18, 0.72); K.carve(g, 3.4, { box: [c - p / 2, y0, c + p / 2, y1 - 9], t: 0.9 }); } K.slab(quad(x0, y0 - 4, x1 - x0, 6), P2, { z: z + 6, bev: 1.8, h: 2.6, t: (a) => (mod(a - x0, 50) < 1 ? -1.3 : 0) }); K.slab(quad(x0, y1 - 8, x1 - x0, 8), P2, { z: z + 5, bev: 2, h: 3, t: -0.3 }); }
const course = (K, x0, x1, y) => { K.slab(quad(x0, y, x1 - x0, 6), P1, { z: -3, bev: 2, h: 3, t: (x) => (mod(round(x), 54) < 1 ? -1.3 : -0.3) }); K.slab(quad(x0, y + 6, x1 - x0, 4), P3, { z: -7, bev: 1.2, t: -0.6 }); };
// what carries a ledge that stands out from a pier: a quarter of a stone wheel under it, its corner pierced. (x, y) the corner under the
// ledge at the pier's face, out by L toward s, D deep; holes: [across, down, half its breadth] each, from that corner
function bracket(K, x, y, L, D, s, holes, z = 18) { const cx = x + s * L, cy = y + D, U = (a) => (a + 0.5 - cx) / L, V = (b) => (b + 0.5 - cy) / (D - 7), d = (a, b) => hypot(U(a), V(b)), on = (a, b) => (a + 0.5 - x) * s >= 0 && (cx - a - 0.5) * s >= 0 && b >= y && b < cy, bx = [min(x, cx) - 1, y - 1, max(x, cx) + 1, cy + 1], k = 9 / min(L, D), hole = (a, b, g = 0) => holes.some(([h, v, r]) => hypot((a + 0.5 - x) * s - h, b + 0.5 - y - v) < r + g);
  K.slab((a, b) => on(a, b) && d(a, b) >= 1 + k * 0.5 && !hole(a, b), { ...PB, b: 2.3, rim: undefined }, { box: bx, z, bev: 1.6, h: 2.4 }); for (const [h, v, r] of holes) K.field(box(x + s * h, y + v, r + 4), (a, b) => on(a, b) && hole(a, b, 3) && !hole(a, b), () => z + 2, P1, { t: -0.5 });
  K.field(bx, (a, b) => on(a, b) && d(a, b) >= 1 && d(a, b) < 1 + k, (a, b) => z + 3 + 3 * sqrt(max(0, 1 - ((d(a, b) - 1 - k / 2) / (k / 2)) ** 2)), P1, { t: (a, b) => (mod((atan2(V(b), U(a) * s) / PI) * 18, 1) < 0.07 ? -1.2 : 0) });
  K.slab(quad(min(x, cx), y, L, 5), P1, { z: z + 4, bev: 1.6, h: 2.4, t: -0.5 }); K.slab([[cx - s * 9, y + 4], [cx, y + 4], [cx, y + 9], [cx - s * 4, y + 15], [cx - s * 9, y + 9]], P1, { z: z + 6, bev: 2, h: 3 });
  for (const [w, h, v] of [[13, 7, 0], [10, 6, 7], [6, 6, 13]]) K.slab(quad(s > 0 ? x - 2 : x + 2 - w, cy + v - 4, w, h), P1, { z: z + 5 - v * 0.2, bev: 2, h: 3, t: -v * 0.03 }); }

// ---------------------------------------------------------------- him, in oils
// the ramp of an old varnished picture: what was flesh is ash, what was violet nearly black
const OIL = [BK[1], BK[1], BK[2], BK[3], AS[2], AS[3]];
function frame(K, x, y, w, h, t = 5) { K.slab((a, b) => a >= x - t && a < x + w + t && b >= y - t && b < y + h + t && !(a >= x && a < x + w && b >= y && b < y + h), GLD, { box: [x - t - 1, y - t - 1, x + w + t + 1, y + h + t + 1], z: 4, bev: t / 2, h: t * 0.7 }); if (t > 3) for (const [a, b] of [[x - t / 2, y - t / 2], [x + w + t / 2, y - t / 2], [x - t / 2, y + h + t / 2], [x + w + t / 2, y + h + t / 2]]) K.slab(disc(a, b, t * 0.62), GLD, { box: box(a, b, t), z: 7, bev: 2, h: 2.4, t: 0.4 }); K.glow((a, b) => a >= x && a < x + w && b >= y && b < y + h, [x, y, x + w - 1, y + h - 1], () => BK[1], 0); }
let HEAD = null; const headOf = () => { if (HEAD) return HEAD; const h = gateParts().head, I = new Img(184, 270); for (const p of [h.back, h.jaw, h.top, h.eyes.calm]) I.blit(p, 0, 0); return (HEAD = I); };
// the last and largest: his face alone, for there was no room for more of him (his sending's own head, at its own size)
const colossal = (I, x, y, w, h) => { const H = headOf(), C = E.carpet, ox = 24, oy = 84; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = H.get(i + ox, j + oy), k = C.indexOf(c); I.px(x + i, y + j, H.a(i + ox, j + oy) ? (k >= 0 ? OIL[k] : GLT[4]) : BK[(i + j * 0.6 > w * 0.9 ? 1 : 0) + (vnoise(i / 19, j / 23, 5) > 0.6 ? 1 : 0)]); } };

// the four before it, each in its own measure (x, y from the picture's corner). First a little prince; then a king's head; then as
// much of the sword as would go in; then the whole of him, and his court, who come up to his knee
const fill = (I, X, Y, W, H, pts, c) => { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = min(y0, p[1]); y1 = max(y1, p[1]); } for (let y = max(0, floor(y0)); y < min(H, y1); y++) { const xs = []; for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length], q = y + 0.5; if (ay <= q !== by <= q) xs.push(ax + ((q - ay) * (bx - ax)) / (by - ay)); } xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = max(0, round(xs[i])); x < min(W, round(xs[i + 1])); x++) I.px(X + x, Y + y, c); } };
const SIT = {
  // [colour, points...]: b ground, h hair, f flesh, s its shade, l its light, k cloth, m a fold of it, g gilt, d gilt in shade, r red, i steel, j its shade
  1: [['h', 7, 8, 14, 8, 16, 12, 16, 21, 6, 21, 6, 12], ['k', 3, 26, 4, 21, 8, 19, 14, 19, 17, 22, 18, 26], ['s', 8, 17, 12, 17, 12, 21, 8, 21], ['f', 6, 10, 12, 10, 12, 16, 9, 19, 7, 18, 6, 15, 5, 14], ['s', 10, 13, 12, 13, 12, 17, 10, 18], ['x', 7, 12, 9, 12, 9, 13, 7, 13], ['g', 5, 7, 15, 7, 15, 9, 5, 9], ['g', 5, 4, 7, 7, 5, 7], ['g', 9, 3, 11, 7, 9, 7], ['g', 13, 4, 15, 4, 15, 7, 13, 7], ['d', 11, 8, 15, 8, 15, 9, 11, 9], ['r', 8, 20, 11, 20, 11, 22, 8, 22]],
  2: [['h', 9, 11, 19, 10, 22, 15, 23, 31, 7, 31, 8, 20], ['k', 2, 36, 4, 29, 11, 26, 20, 26, 25, 30, 27, 36], ['m', 15, 27, 21, 27, 25, 31, 26, 36, 17, 36], ['s', 11, 22, 16, 22, 16, 28, 11, 28], ['f', 8, 13, 15, 13, 16, 21, 13, 25, 10, 25, 9, 22, 6, 19, 8, 17], ['s', 13, 17, 16, 17, 16, 22, 13, 25], ['x', 9, 16, 12, 16, 12, 17, 9, 17], ['x', 9, 21, 12, 21, 12, 22, 9, 22], ['h', 15, 12, 18, 12, 19, 31, 15, 31], ['g', 7, 10, 20, 10, 20, 13, 7, 13], ['d', 14, 11, 20, 11, 20, 13, 14, 13], ['g', 7, 6, 9, 10, 7, 10], ['g', 11, 5, 13, 10, 11, 10], ['g', 16, 6, 18, 6, 18, 10, 16, 10], ['j', 19, 11, 24, 8, 24, 3, 20, 1, 20, 0, 24, 1, 27, 5, 26, 10, 21, 13], ['r', 10, 28, 13, 28, 13, 31, 10, 31]],
  3: [['h', 13, 12, 24, 11, 27, 16, 28, 33, 12, 32, 13, 20], ['k', 3, 52, 4, 34, 13, 28, 25, 28, 34, 33, 36, 52], ['m', 22, 30, 28, 30, 34, 35, 35, 52, 24, 52], ['s', 15, 23, 21, 23, 21, 30, 15, 30], ['f', 12, 14, 20, 14, 21, 22, 18, 27, 14, 27, 13, 24, 10, 20, 12, 18], ['s', 18, 18, 21, 18, 21, 23, 18, 27, 17, 25], ['x', 13, 17, 17, 17, 17, 18, 13, 18], ['x', 13, 23, 16, 23, 16, 24, 13, 24], ['h', 20, 13, 23, 13, 25, 33, 21, 33], ['g', 11, 11, 25, 11, 25, 14, 11, 14], ['d', 19, 12, 25, 12, 25, 14, 19, 14], ['g', 11, 6, 13, 11, 11, 11], ['g', 16, 5, 18, 11, 16, 11], ['g', 22, 6, 24, 6, 24, 11, 22, 11], ['j', 24, 12, 30, 9, 30, 4, 25, 1, 25, 0, 30, 1, 33, 5, 32, 11, 26, 15], ['d', 6, 35, 16, 31, 27, 32, 33, 36, 33, 37, 26, 34, 16, 33, 6, 37], ['i', 17, 42, 19, 42, 19, 52, 17, 52], ['j', 19, 42, 20, 42, 20, 52, 19, 52], ['g', 12, 40, 25, 40, 25, 42, 12, 42], ['d', 17, 34, 20, 34, 20, 40, 17, 40], ['g', 17, 32, 20, 32, 20, 35, 17, 35], ['s', 15, 36, 21, 36, 22, 40, 15, 40], ['f', 15, 36, 18, 36, 18, 39, 15, 39]],
  4: [['m', 0, 66, 58, 62, 58, 76, 0, 76], ['k', 17, 68, 18, 40, 21, 23, 36, 22, 42, 34, 48, 69], ['m', 34, 24, 37, 24, 42, 36, 48, 69, 38, 69], ['h', 23, 9, 32, 8, 35, 13, 35, 27, 23, 26, 23, 16], ['i', 22, 25, 34, 25, 35, 37, 33, 44, 23, 44, 21, 37], ['j', 29, 25, 34, 25, 35, 37, 33, 44, 29, 44], ['i', 17, 26, 22, 23, 24, 28, 20, 33, 16, 31], ['j', 33, 24, 39, 27, 39, 32, 34, 32], ['i', 23, 44, 27, 44, 26, 66, 21, 67, 22, 56], ['j', 29, 44, 33, 44, 34, 66, 29, 66], ['f', 22, 11, 29, 11, 29, 17, 27, 21, 24, 21, 23, 18, 21, 16, 22, 14], ['s', 27, 14, 29, 14, 29, 18, 27, 21, 26, 20], ['x', 23, 13, 26, 13, 26, 14, 23, 14], ['h', 28, 10, 31, 10, 32, 26, 29, 26], ['g', 21, 8, 32, 8, 32, 10, 21, 10], ['g', 21, 5, 23, 8, 21, 8], ['g', 25, 4, 27, 8, 25, 8], ['g', 30, 5, 32, 5, 32, 8, 30, 8], ['j', 31, 9, 36, 7, 36, 3, 32, 1, 32, 0, 36, 1, 39, 4, 38, 9, 33, 12], ['g', 23, 43, 34, 43, 34, 45, 23, 45], ['i', 16, 31, 19, 31, 15, 41, 12, 39], ['s', 11, 38, 14, 38, 14, 41, 11, 41], ['i', 11, 43, 13, 43, 13, 68, 12, 70, 11, 68], ['g', 7, 41, 17, 41, 17, 43, 7, 43], ['g', 11, 36, 13, 36, 13, 38, 11, 38], ['h', 3, 60, 6, 60, 8, 70, 1, 70], ['s', 3, 57, 6, 57, 6, 60, 3, 60], ['h', 50, 58, 53, 58, 56, 69, 48, 69], ['s', 50, 55, 53, 55, 53, 58, 50, 58], ['h', 42, 62, 45, 62, 48, 72, 40, 72], ['s', 42, 59, 45, 59, 45, 62, 42, 62]] };
const INK = { b: BK[1], h: BK[0], f: AS[3], s: AS[2], l: AS[4], k: PH.violet[1], m: PH.violet[2], g: GLT[3], d: GLT[2], r: PH.blood[2], i: BK[4], j: BK[3], x: BK[0] };
const sit = (I, n, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) I.px(x + i, y + j, BK[1 + (hypot(i - w * 0.35, (j - h * 0.4) * 0.8) < w * 0.42 ? 1 : 0)]); for (const [c, ...q] of SIT[n]) { const p = []; for (let i = 0; i < q.length; i += 2) p.push([q[i], q[i + 1]]); fill(I, x, y, w, h, p, INK[c]); } for (let i = 0; i < w; i++) { I.px(x + i, y, BK[0]); if (i < h) I.px(x, y + i, BK[0]); } for (let j = w; j < h; j++) I.px(x, y + j, BK[0]); };

// ---------------------------------------------------------------- the dais
const NEAR = { ...NEARB, R: PORR }, TRIM = { ...TRIMB, R: PORR, b: 3.3 };
// the front of the dais: a frieze of sunk panels between two mouldings, and over the middle of it the end of the carpet his throne stands on
function dais(K, x0, x1, y, f) { K.slab(quad(x0, y + 11, x1 - x0, f - y - 11), { ...NEAR, b: 1.7, tex: 'cloth', rim: undefined }, { z: 6, bev: 1 }); K.slab(quad(x0, f - 6, x1 - x0, 6), TRIM, { z: 12, bev: 2, h: 3, t: -0.6 }); K.slab(quad(x0, y + 11, x1 - x0, 3), TRIM, { z: 9, bev: 1.4, t: -1 }); const n = 8, p = (x1 - x0) / n, m = (y + 14 + f - 6) / 2; for (let i = 0; i < n; i++) { const a = x0 + (i + 0.5) * p; K.carve(quad(a - 10, y + 15.5, 20, f - y - 23), 2, { t: 0.7 }); K.slab([[a, m - 4], [a + 7, m], [a, m + 4], [a - 7, m]], { ...P2, b: 2.7 }, { z: 6.4, bev: 1.6, h: 2 }); }
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const a = s < 0 ? x0 - 32 + k * 8 : x1 + 24 - k * 8, t = f - 4 - k * 8; K.slab(quad(a, t, 8, f - t), { ...TRIM, rim: undefined, b: 2.5 }, { z: 17 + k * 0.4, bev: 1.2, h: 1.6, t: -0.3 }); K.slab(quad(s < 0 ? a - 2 : a, t, 10, 4), TRIM, { z: 21, bev: 1.2, h: 1.8 }); K.after.push((I) => { for (let x = s < 0 ? a - 2 : a; x < (s < 0 ? a + 8 : a + 10); x++) I.px(x, t, PO[5]); }); }
  const c = (x0 + x1) / 2, w = 46; K.after.push((I) => { const V = VEL; for (let j = 0; j < f - y - 3; j++) for (let i = 0; i < w; i++) { const e = min(i, w - 1 - i), X = c - w / 2 + i, Y = y + j; let k = e === 0 ? V[0] : e === 3 || e === 2 ? GLT[e === 2 ? 3 : 2] : V[j < 1 ? 3 : j < 4 ? 2 : j < 7 ? 1 : abs(mod(i + 5, 14) - 7) < 1.5 ? 0 : 1]; if (j > f - y - 7) k = j === f - y - 6 ? GLT[3] : i % 3 === 2 ? 0 : GLT[j > f - y - 5 ? 2 : 3]; if (k) I.px(X, Y, k); } vee(I, c, y + 9, 15, GLT.slice(1, 5), { b: 2 }); }); }
// the steps he gets up to it by: a page's work, and he has never spoken of them
const steps = (K, x, y) => { const O = { R: SW.M.oakD.R, b: 2, amp: 2.4, tex: 'none' }; for (let i = 2; i >= 0; i--) { const h = 24 - i * 8, a = x + i * 10; K.slab(quad(a, y - h, 10, h), O, { z: 12 - i, bev: 1, h: 1.4, t: -0.5 }); K.carve(quad(a + 2.4, y - h + 6, 5.2, h - 8), 1.4, { t: 0.5 }); K.slab(quad(a - (i ? 0 : 1), y - h, i ? 12 : 13, 3), { ...O, b: 3.2 }, { z: 17 - i, bev: 1, h: 1.4 }); K.slab(quad(a + 1, y - h - 1.2, 8, 2), { ...velv, b: 1.8 }, { z: 18 - i, bev: 0.8 }); } };

// ================================================================ the room
export const throneRoom = (r) => { const B = mk(r, { house: 0, royal: 1, floor: 'state', plat: 'stone', rail: 'none', wall: WALL, near: NEAR, trim: TRIM }), K = B.K, P = B.P, F = 768; for (const k of ['6,43', '17,39', '27,35', '47,35', '57,39', '68,43']) B.ledges[k] = 'slab';
  P.lamps.push({ x: WX, y: WY - 10, z: 90, r: 430, k: 0.7, key: 3, free: 1 });
  SW.jetWall(K, 16, 1264, 32, F, { mt: WALL, h: 24, cl: [44, 76], tone: 0.5, calm: 0.8 });
  // the vault, bay by bay
  const SP = 258, CR = 52, BAY = [[36, 216], [256, 394], [886, 1024], [1064, 1244]]; for (const [a, b] of BAY) vaultBay(K, a, b, SP, CR); vaultBay(K, 454, 826, SP, CR, { ribs: [[0.08, 1.1, 7], [0.17, 1.3, 8], [0.3, 1.5, 8]] }); for (const [x, q] of [[126, 10], [325, 9], [640, 14], [955, 9], [1154, 10]]) keystone(K, x, CR, q);
  // the lower wall
  for (const [a, b] of BAY) { arcade(K, a, b, 716, F); course(K, a, b, 512); } arcade(K, 454, 826, 724, F);
  lancet(K, 126, 500, 92, 316, { lamp: false }); lancet(K, 955, 500, 84, 316); lancet(K, 1154, 392, 92, 206, { lamp: false });
  greatWindow(K);
  // over it, his: the horns and the letter
  horns(K, WX, 124, 46, 58, P1, 8, { boss: P1 }); K.slab(disc(WX, 118, 17), P1, { box: box(WX, 118, 18), z: 14, bev: 4, h: 6 }); K.carve(disc(WX, 118, 12), 3, { box: box(WX, 118, 13), t: 0.6 }); K.after.push((I) => relief(I, WX, 111, 15, GLT, 2, { raised: true }));
  niche(K, 144, 688, 100, 162); niche(K, 1136, 688, 112, 250); niche(K, 960, F, 66, 126);
  // the piers
  for (const x of [30, 1250]) pier(K, x, SP, F, 28, { z: 2, rings: [500] }); for (const x of [236, 1044]) pier(K, x, SP, F, 40, { rings: [420, 580] }); for (const x of [424, 856]) pier(K, x, SP, F, 60, { rings: [360, 520] });
  // what holds the ledges up
  plinth(K, 96, 192, 688, F); plinth(K, 1088, 1184, 688, F); for (const s of [-1, 1]) bracket(K, WX + s * 186, 571, 74, 78, -s, [[14, 17, 9], [33, 12, 5.5], [10, 38, 4.5]], 22); bracket(K, 256, 635, 112, 56, 1, [[14, 16, 8], [34, 12, 5.5], [52, 10, 3.6], [9, 33, 3.6]], 14);
  for (const x of [918, 1002]) { rod(K, x, 650, F - 12, 5, 8); band(K, x, F - 12, 18, 12, 18, PB); band(K, x, 640, 17, 10, 17, P1); band(K, x, 650, 13, 3, 15, GLD); }
  // his height, on the wall by the pier; and his height, by his own hand
  K.after.push((I) => { const cut = (x0, x1, y) => { for (let x = x0; x < x1; x++) { I.px(x, y, BK[0]); I.px(x, y + 1, AS[3]); } }; for (let y = 696; y > 640; y -= 8) cut(893, 896, y); cut(893, 902, 706); cut(890, 908, 634); vee(I, 899, 623, 7, [AS[1], AS[2], AS[3], AS[4]]); });
  // the pictures
  frame(K, 269, 306, 112, 168, 8); frame(K, 288, 532, 58, 76, 5); frame(K, 344, 668, 38, 52, 4); frame(K, 304, 678, 28, 36, 3); frame(K, 272, 686, 20, 26, 2);
  for (const [x, w, y, h] of [[325, 112, 298, 24], [317, 58, 527, 11]]) K.after.push((I) => { for (let i = 4; i <= w * 0.36; i++) for (const q of [-1, 1]) { const Y = round(y - h + (h * i) / (w * 0.36)); I.px(x + q * i, Y, GLT[2]); I.px(x + q * i, Y + 1, BK[0]); } for (let j = 0; j < 4; j++) for (let i = -3; i < 4; i++) if (abs(i) + abs(j - 1.5) < 4) I.px(x + i, y - h - 1 + j, GLT[j === 0 ? 4 : i > 1 ? 1 : 3]); });   // (each of the two great ones on its cord and its hook)
  for (const [x, y] of [[126, 316], [1154, 250]]) { corona(K, x, y, 34, 58, { n: 7 }); coronaLamp(P, x, y, 34, { k: 0.7, r: 140 }); }
  steps(K, 700, 736); B.more = [(G) => dais(G, 544, 736, 736, F), (G) => G.after.push((I) => { for (const a of [432, 752]) for (let x = a - 2; x < a + 98; x++) if (PO.indexOf(I.get(x, 560)) < 6) I.px(x, 560, PO[5]); })];   // (the two ledges before the window: their lip is lit whole, against the glass)
  B.dusk(16, 1264, 32, 180, 1.2); B.back(); colossal(P.back, 269, 306, 112, 168); sit(P.back, 4, 288, 532, 58, 76); sit(P.back, 3, 344, 668, 38, 52); sit(P.back, 2, 304, 678, 28, 36); sit(P.back, 1, 272, 686, 20, 26);
  // his standards, black and old gold. There is no wind in his hall: they are laid as part of the wall, so nothing lifts them (a `cloths` banner would be cut out by the bake and waved)
  for (const x of [424, 856]) { const I = new Img(66, 150); banner(I, { w: 36, len: 134, bare: false, livery: { field: BK.slice(0, 5), metal: GLT.slice(1, 6), ink: BK[0] } }); P.back.blit(I, x - 33, 368); }
  const knight = (o) => statueKnight({ helm: 'horned', crest: 'crown', weather: 0.3, stance: 'sword', cape: true, plinth: false, ...o }), OLD = [GLT[1], GLT[2], GLT[3], GLT[4]];
  standStatue(P.back, knight({ H: 138, R: [BK[0], BK[1], BK[2], BK[3], BK[4], BK[5]], gilt: OLD, seed: 7 }), 144, 688, { sx: 7, sy: 4 });
  standStatue(P.back, knight({ H: 214, R: [BK[0], BK[1], BZ[0], BZ[1], BZ[2], BZ[3]], gilt: OLD, stance: 'rest', seed: 12 }), 1136, 688, { sx: 9, sy: 5 });
  standStatue(P.back, knight({ H: 92, R: PORR.slice(0, 5), stance: 'halberd', crest: 'none', cape: false, weather: 0.5, seed: 31, plinth: { h: 18, R: PORR.slice(0, 4), vee: false } }), 960, F, { sx: 4, sy: 3 });
  const D = (B.masonry(), B.done({ air: { rain: [[0, 1280, 1]], motes: [[460, 820, 240, 700, 12], [60, 220, 380, 700, 5], [1060, 1220, 380, 700, 5]] } })); SW.leave(); return D; };
