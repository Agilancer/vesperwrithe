// The Lantern Provost of the Lantern Watch (Velscour's curfew men), who holds Tanners' Steps against the Quiet Watch: a
// huge officer of the Watch in its black and red, the broad-brimmed hat and the muffled face, a watchman's bill his own
// size and the Watch's lantern on a crook over his back, taken down and swung to signal his men up in the drying loft.
// At half his life the Quiet Watch tip a vat of woad over him from the loft: from then on he is hatless, his lantern
// drowned, his coat and livery soaked blue. Poses only: the man is tools/art/bosses/_knight.mjs, in cloth.
// Also: the loft's vats (lime, and the woad of the ambush) upright, rocking and tipped, the pours, splashes and puddles,
// his falling hat, the dropped bill; and the yard of the Dye Works (atlas arena_tanners).
//   node tools/art/bosses/tanners.mjs [dir]   contact sheets
import { paintKnight, billPaint, lanternPaint } from './_knight.mjs';
import { Bake, keys, saveSheets, P2, HERO, ENV, INK, Img, C, dir, add, bayer, hash, clamp, lerp, axes, lit } from './_pk.mjs';
import { sky, keep, ashlar, tone, dith, R as AR, bake as bakeAtlas } from './_arena.mjs';
import { PHOBOS as PH, FOES_GARRISON_RAW as FG, FOES_DEAD_RAW as FD, FOLK } from '../palette.mjs';
import { pathToFileURL } from 'node:url';

// the woad of the ambush, in the cloth it soaks and in the vat
const WOAD = PH.royal, LIME = PH.bone;
// the poses below are keyed for a man of the full proportions; he is drawn at K of them (render scales the skeleton, not
// the picture: every part is still painted at its own size)
const K_ = 0.88, kd = (d) => Object.fromEntries(Object.entries(d).map(([k, v]) => [k, Math.round(v * K_)]));
// the black of the Watch, a step up from the darkest so that it holds against the night behind him
const BLK = FG.tails.slice(1), CLOTH = FG.tails.slice(2);   // and his coat's cloth a step lighter again than his plate
// a stroke's light: three solid arcs of pale steel, no dither (the dimmest at the inside)
const SMEAR = FG.steel.slice(-3);
export const STYLE = { plate: BLK, coat: CLOTH, red: P2.red, gold: FG.brass, skin: FD.skinR, rag: PH.rag, hat: PH.black, hair: PH.ash,
  helm: 'brim', weapon: 'bill', haft: Math.round(140 * K_), haftBack: Math.round(46 * K_), blade: Math.round(176 * K_), lantern: true, lampK: 1.8, lampHot: true, lampOver: true, lampPt: true, cape: true, capeR: PH.rag.slice(1), capeLen: 136,
  smearFn: arcBands, billR: FG.steel, billClear: true, thin: 1.02, joint: 0.55, fistK: 0.62, capTop: true, mantle: CLOTH,
  d: kd({ torso: 80, ua: 50, fa: 48, th: 60, sh: 58, ankle: 10, head: 32 }) };
// soaked: the black coat gone blue-black, the red gone to woad, the muffle and cloak dark blue; the bare head plain
export const STYLE2 = { ...STYLE, plate: FG.nightblue, coat: FG.nightblue, mantle: FG.nightblue, red: WOAD, rag: PH.storm, capeR: PH.storm,
  faceFlat: [FD.skinR[1], FD.skinR[2], WOAD[1], PH.black[0]] };
// the sweep of the bill's head between where it was (grip g0, rig angle a0) and where it is (g1, a1): three solid bands
// from r1 inward, thin at the trailing end and full at the leading one
function arcBands(L, g0, a0, g1, a1, r0, r1) {
  const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) / 7)), at = (t, r) => add([lerp(g0[0], g1[0], t), lerp(g0[1], g1[1], t)], dir(lerp(a0, a1, t)), r);
  for (let i = 1; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, w0 = (r1 - r0) * 0.3 * (0.2 + 0.8 * t0), w1 = (r1 - r0) * 0.3 * (0.2 + 0.8 * t1);
    for (let j = 0; j < 3; j++) L.poly([at(t0, r1 - (w0 * j) / 3), at(t1, r1 - (w1 * j) / 3), at(t1, r1 - (w1 * (j + 1)) / 3), at(t0, r1 - (w0 * (j + 1)) / 3)], SMEAR[2 - j]); }
}

const sp = (g, wa, o = {}) => ({ g, wa, hn: g, hf: add(g, dir(wa), -34), two: 1, bf: 1, noshield: 1, ...o });
const st = (hx, hy, lean, fn, ff, o = {}) => ({ hip: [hx, hy], lean, fn, ff, ...o });
const P = (...parts) => Object.assign({}, ...parts);
const II = { dyed: 1, bare: 1, nolamp: 1 };   // the second phase: soaked in woad, the hat gone, the lantern drowned
// keys() with labels: each entry [pose, dur, inbetweens, ease, inbetween dur, label]; at[label] = the frame index
function K(list) { const at = {}; let i = 0; for (const e of list) { i += e[2] || 0; if (e[5]) at[e[5]] = i; i++; } return { k: keys(list.map((e) => e.slice(0, 5))), at }; }

export function poses() {
  const A = {}, H = -124;
  const guard = (b, o = {}) => P(st(0, H + b, 8, [24, 0], [-24, 0]), sp([34, -112 + b], 160), { nod: 4 }, o);
  const ii = (o = {}) => ({ ...II, ...o });
  for (const [sfx, X] of [['', {}], ['2', II]]) {
    const g0 = guard(0, X);
    A['idle' + sfx] = { loop: 1, k: keys([[g0, 20], [guard(2, X), 20]]) };
    const stride = (t) => { const s = Math.sin(t * Math.PI * 2), c = Math.cos(t * Math.PI * 2), lift = (q) => Math.max(0, q) * 12;
      return P(st(4 + s * 2, H + Math.abs(s) * 3, 12, [8 + s * 30, -lift(c)], [-8 - s * 30, -lift(-c)]), { tab: -s * 5, cph: t * 6, nod: 6 }, X); };
    A['walk' + sfx] = { loop: 1, k: [0, 1, 2, 3].map((i) => ({ p: P(stride(i / 4), sp([32, -114 + (i % 2)], 160), X), d: sfx ? 9 : 12 })) };
    // the chop: the bill heaved up over his shoulder and back (the tell), brought over and down edge first: it bites
    // into the cobbles ahead and stays there while he wrenches it free (the punish)
    const fast = sfx ? 0.75 : 1, T = (n) => Math.max(1, Math.round(n * fast));
    const cw = P(st(-8, H + 4, -10, [30, 0], [-28, 0]), sp([-8, -194], 206), { nod: -6 }, X);
    const cw2 = P(st(-10, H + 6, -14, [30, 0], [-30, 0]), sp([-12, -196], 212), { nod: -8 }, X);
    const cs1 = P(st(8, H + 4, 14, [36, 0], [-28, 0]), sp([32, -180], 136), { sm: [8, -192, 176] }, X);
    const cs2 = P(st(18, H + 14, 28, [44, 0], [-32, 0]), sp([56, -124], 82), { sm: [44, -160, 112], tab: 6 }, X);
    const cs3 = P(st(22, H + 20, 36, [46, 0], [-32, 0]), sp([60, -110], 58), { tab: 8, clip: 1 }, X);
    const cw3 = P(cs3, { hip: [14, H + 12], lean: 22, g: [50, -122], hn: [50, -122], wa: 70, hf: add([50, -122], dir(70), -34), clip: 0 });
    const chop = K([[g0, 4], [cw, 10, 1, 'out', 5], [cw2, T(26)], [cs1, 3, 0, 'io', 1, 's1'], [cs2, 3, 0, 'io', 1, 's2'], [cs3, T(36), 0, 'io', 1, 'bit'], [cw3, 10, 1, 'io', 5, 'free'], [g0, 10, 1]]);
    A['chop' + sfx] = { k: chop.k, extra: { hit: [chop.at.s1, chop.at.s2], bit: [chop.at.bit] } };
    // the reap: crouched, the bill drawn back low with its hook trailing on the stones behind him (the tell), then swept
    // forward along the ground at the shins out to its full reach (jump it), and held there, overreached (the punish)
    const rb = P(st(-14, H + 26, -4, [42, 0], [-36, 0]), sp([-26, -72], 280), { nod: 8, tab: -6 }, X);
    const rb2 = P(st(-16, H + 30, -6, [42, 0], [-38, 0]), sp([-30, -66], 276), { nod: 10, tab: -8 }, X);
    const rs1 = P(st(16, H + 24, 22, [54, 0], [-34, 0]), sp([62, -60], 80), { rsm: [-180, 214, -30, 22], tab: 8 }, X);
    const rs2 = P(st(20, H + 28, 30, [58, 0], [-34, 0]), sp([70, -54], 82), { tab: 10 }, X);
    const reap = K([[g0, 4], [rb, 12, 1, 'out', 6], [rb2, T(22)], [rs1, 3, 0, 'io', 1, 's1'], [rs2, T(32), 0, 'io', 1, 'ext'], [g0, 12, 1]]);
    A['reap' + sfx] = { k: reap.k, extra: { hit: [reap.at.s1, reap.at.ext] } };
    // the hook: the bill lowered at the ledge ahead, the hook near the stones (the tell), then ripped up and over at
    // whoever stands up there, and hauled back down at him (it drags a man off his ledge); then he recovers, low (punish)
    const hk0 = P(st(-6, H + 24, 10, [40, 0], [-34, 0]), sp([44, -96], 72), { nod: 2 }, X);
    const hk1 = P(st(-10, H + 26, 6, [40, 0], [-36, 0]), sp([36, -92], 70), { nod: 0 }, X);
    const hr1 = P(st(10, H + 4, 6, [40, 0], [-30, 0]), sp([58, -150], 108), { sm: [44, -118, 86], nod: -8 }, X);
    const hr2 = P(st(14, H - 2, -2, [40, -2], [-30, 0]), sp([56, -176], 132), { sm: [58, -162, 118], nod: -12 }, X);
    const hl = P(st(-8, H + 10, -10, [36, 0], [-36, 0]), sp([18, -150], 128), { nod: -6 }, X);
    const hrec = P(st(-4, H + 16, 4, [36, 0], [-34, 0]), sp([30, -112], 132), { nod: 4 }, X);
    const hook = K([[g0, 4], [hk0, 12, 1, 'out', 6], [hk1, T(20)], [hr1, 3, 1, 'io', 2, 's1'], [hr2, 4, 0, 'io', 1, 's2'], [hl, 8, 1, 'in', 3, 'haul'], [hrec, T(28)], [g0, 10, 1]]);
    A['hook' + sfx] = { k: hook.k, extra: { hit: [hook.at.s1 - 1, hook.at.s1, hook.at.s2], haul: [hook.at.haul - 1, hook.at.haul] } };
  }
  // the signal: the bill held upright in one fist, the lantern lifted off its crook and swung over his head: his men in
  // the loft tip a vat where it points. He stands open the whole time.
  // Two: the lantern drowned, he shakes his fist up at them instead
  // (swung up and back, clear of the hat's brim, so it shows whole)
  for (const [sfx, X] of [['', {}], ['2', II]]) {
    const up = (hx, hy, o = {}) => P(st(-2, H, -4, [24, 0], [-24, 0]), { g: [38, -124], wa: 176, hn: [38, -124], hf: [hx, hy], two: 0, bf: -1, noshield: 1, hl: 1, nod: -12 }, X, o);
    const sig = K([[guard(0, X), 4], [up(-34, -284), 14, 1, 'out', 7], [up(-76, -258, { lean: -8 }), 12, 1, 'io', 6, 'sw'], [up(-30, -286, { lean: 0 }), 12, 1, 'io', 6], [up(-76, -258, { lean: -8 }), 12, 1, 'io', 6], [up(-30, -286, { lean: 0 }), 12, 1, 'io', 6], [up(-34, -284), 10, 1], [guard(0, X), 12, 1]]);
    A['signal' + sfx] = { k: sig.k, extra: { sw: [sig.at.sw] } }; }
  // the ambush: he looks up; the woad comes down on him; the hat is knocked off, the lantern drowned; he staggers, shakes
  // it off and roars, the bill up in one fist
  { const d1 = P(st(-6, H + 18, 24, [28, 0], [-26, 0]), { g: [30, -96], wa: 150, hn: [30, -96], hf: [12, -222], two: 0, bf: -1, noshield: 1, nod: 22 }, II);
    const d2 = P(st(-12, H + 14, -10, [20, 0], [-34, 0]), { g: [20, -110], wa: 168, hn: [20, -110], hf: [-40, -150], two: 0, bf: 1, noshield: 1, nod: -8 }, II);
    const d3 = P(st(4, H + 10, 18, [28, 0], [-28, 0]), { g: [32, -104], wa: 160, hn: [32, -104], hf: [-4, -120], two: 0, bf: 1, noshield: 1, nod: 18 }, II);
    const d4 = P(st(-4, H - 2, -14, [30, 0], [-30, 0]), { g: [44, -226], wa: 172, hn: [44, -226], hf: [-64, -168], two: 0, bf: -1, noshield: 1, nod: -22 }, II);
    const dz = K([[guard(0), 4], [guard(0, { nod: -20 }), 18, 1, 'out', 6, 'look'], [d1, 30, 0, 'io', 1, 'hit'], [d2, 22, 1, 'io', 6], [d3, 16, 1], [d4, 40, 1, 'out', 8, 'roar'], [guard(0, II), 12, 1]]);
    A.doused = { k: dz.k, extra: { hit: [dz.at.hit], roar: [dz.at.roar] } }; }
  // the rush (two): crouched, the bill levelled low, spike first (the tell), a run at him, and a skid that drives the
  // spike into the stones (the punish)
  { const set = P(st(-10, H + 28, 20, [40, 0], [-40, 0]), sp([34, -70], 76), { nod: 6, tab: -4 }, II);
    const set2 = P(set, { hip: [-14, H + 30], fn: [44, -8], g: [30, -68], hn: [30, -68], hf: add([30, -68], dir(76), -34) });
    A.rset = { k: keys([[guard(0, II), 3], [set, 10, 1, 'out', 5], [set2, 8], [set, 8], [set2, 8]]) };
    const run = (t) => { const s = Math.sin(t * Math.PI * 2), c = Math.cos(t * Math.PI * 2), lift = (q) => Math.max(0, q) * 18;
      return P(st(10 + s * 2, H + 14 + Math.abs(s) * 4, 26, [20 + s * 40, -lift(c)], [-4 - s * 40, -lift(-c)]), sp([40, -72 + Math.abs(s) * 3], 75), { tab: -6 - s * 4, cph: t * 6, nod: 8 }, II); };
    A.rush = { loop: 1, k: [0, 1, 2, 3].map((i) => ({ p: run(i / 4), d: 5 })) };
    const stop = P(st(18, H + 22, 32, [58, 0], [-30, 0]), sp([62, -98], 62), { tab: 10, clip: 1, nod: 10 }, II);
    const free = P(stop, { hip: [10, H + 12], lean: 18, g: [48, -116], hn: [48, -116], wa: 76, hf: add([48, -116], dir(76), -34), clip: 0 });
    const rs = K([[stop, 40, 0, 'io', 1, 'bit'], [free, 10, 1, 'io', 5], [guard(0, II), 10, 1]]);
    A.rstop = { k: rs.k, extra: { bit: [rs.at.bit] } }; }
  // death: the bill falls out of his fist, he goes down on his knees, and over on his face on the stones
  { const d1 = P(st(-12, H + 2, -16, [20, 0], [-32, 0]), { g: [26, -112], wa: 168, hn: [26, -112], hf: [4, -150], two: 0, bf: 1, noshield: 1, nod: -16 }, II);
    const d2 = P(st(-4, -80, 8, [30, 0], [-50, 0]), { hn: [44, -62], hf: [22, -70], noshield: 1, nod: 16, clip: 1 }, II);
    const d3 = P(st(0, -74, 14, [30, 0], [-52, 0]), { hn: [40, -40], hf: [20, -46], noshield: 1, nod: 30, clip: 1 }, II);
    const d4 = P(st(-12, -38, 70, [-12, 0], [-60, 0]), { hn: [96, -20], hf: [76, -10], noshield: 1, nod: 26, clip: 1 }, II);
    const d5 = P(st(-26, -18, 86, [-88, 0], [-100, 0]), { hn: [118, -8], hf: [100, -6], noshield: 1, nod: 36, clip: 1 }, II);
    const dd = K([[d1, 20, 0, 'io', 1, 'drop'], [d2, 18, 1, 'in', 6, 'knees'], [d3, 40], [d4, 6, 1, 'in', 4], [d5, 90, 0, 'io', 1, 'fall']]);
    A.death = { k: dd.k, extra: { drop: [dd.at.drop], knees: [dd.at.knees], fall: [dd.at.fall] } }; }
  return A;
}

// a pose's picture: the man in his style (soaked in two), and a reap's flat smear along the stones behind him
const sc = (q, n = 2) => q.map((v, i) => (i < n ? v * K_ : v));
function render(p) {
  p = { ...p }; for (const k of ['hip', 'fn', 'ff', 'g', 'hn', 'hf']) if (p[k]) p[k] = sc(p[k]);
  if (p.sm) p.sm = sc(p.sm); if (p.rsm) p.rsm = sc(p.rsm, 3);
  if (p.dyed) p.dye = WOAD;
  const S = p.dyed ? STYLE2 : STYLE, r = paintKnight(p, S);
  rim(r.img, S);
  if (p.rsm) {
    // three solid bands along the stones, thin at the trailing end, full at the leading one
    const [x0, x1, y, h] = p.rsm, I = r.img;
    for (let yy = Math.round(y - h / 2); yy < y + h / 2; yy++) for (let x = Math.round(x0); x < x1; x++) {
      const X = x + r.ox, Y = yy + r.oy, t = (x - x0) / (x1 - x0), v = Math.abs(yy - y) / (h / 2), w = 0.25 + t * 0.75;
      if (!I.in(X, Y) || I.a(X, Y) || Y >= r.oy || v > w || t < 1 / 3) continue;   // only the leading two thirds: the stroke reads apart from the blade
      I.px(X, Y, SMEAR[v < w / 3 ? 2 : v < (w * 2) / 3 ? 1 : 0]);
    }
  }
  return r;
}

// the night's light along his top and front edges (the light comes from the upper front): the outermost two pixels of
// his cloth and plate inside the outline, a step up the cool rim ramp (his red a step up its own)
const RIM = FG.black;
function rim(I, S) {
  const body = new Set([...S.plate, ...S.coat, ...S.rag, ...S.capeR, ...S.hat, ...(S.mantle || [])]), red = new Set(S.red), ink = INK >>> 0;
  const out = (x, y) => { if (!I.a(x, y)) return true; return I.get(x, y) >>> 0 === ink && (!I.a(x + 1, y) || !I.a(x, y - 1) || !I.a(x + 1, y - 1)); };
  const lum = (c) => (c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255), hits = [];
  for (let y = 1; y < I.h - 1; y++) for (let x = 1; x < I.w - 1; x++) {
    if (!I.a(x, y)) continue; const c = I.get(x, y) >>> 0, isR = red.has(c); if (!isR && !body.has(c)) continue;
    const d1 = out(x + 1, y) || out(x, y - 1) || out(x + 1, y - 1), d2 = !d1 && (out(x + 2, y) || out(x, y - 2) || out(x + 2, y - 2));
    if (!d1 && !d2) continue;
    const R = isR ? S.red : RIM, k = R.length - 1 - (d1 ? 0 : 1), nc = R[k];
    if (lum(nc) > lum(c)) hits.push(x, y, nc);
  }
  for (let i = 0; i < hits.length; i += 3) I.px(hits[i], hits[i + 1], hits[i + 2]);
}

// ---------------------------------------------------------------- the loft's vats, the pours, what falls and lies
const OAK = ENV.wood, HOOP = ENV.iron;
// an oak vat on the loft's boards, its iron hoops, its liquor at the brim; painted at the tilt it has (deg: + = over the
// gallery's edge, toward the yard: the vat tips forward, toward the viewer, so it leans down-right in the picture)
function vat(Lq, tilt, full = 1) {
  const w = 52, h = 46, I = new Img(96, 84), o = [48, 70], A = axes(o, 180 - tilt);   // s up the vat, t across
  A.poly(I, [[0, -w / 2 + 3], [h, -w / 2], [h, w / 2], [0, w / 2 - 3]], (s, t) => { const u = t / (w / 2), stave = Math.abs((t + 26) % 8 - 4) < 0.6; return tone(OAK, lit(u * 0.9, -0.3, Math.sqrt(Math.max(0, 1 - u * u * 0.8))) * 0.9 + 0.05 - (stave ? 0.14 : 0)); });
  for (const s0 of [6, 22, 38]) A.poly(I, [[s0, -w / 2 + 2], [s0 + 4, -w / 2 + 1], [s0 + 4, w / 2 - 1], [s0, w / 2 - 2]], (s, t) => tone(HOOP, 0.5 + (t / w) * 0.4 + (s > s0 + 2 ? 0.15 : 0)));
  // the mouth: the liquor seen at a slant (more of it the further it tips)
  const m = Math.min(14, 6 + tilt * 0.2); A.poly(I, [[h, -w / 2], [h + m * 0.5, -w / 2 + 4], [h + m * 0.5, w / 2 - 4], [h, w / 2]], (s, t) => (full ? tone(Lq, 0.55 + t * 0.008) : OAK[1]));
  A.line(I, h, -w / 2, h, w / 2, OAK[4]);
  if (full && tilt > 20) { const lip = A.at(h + 2, w / 2 - 2); for (let k = 0; k < 4; k++) I.rect(Math.round(lip[0]) - 3 + k, Math.round(lip[1]) + k * 2, 5 - k, 3, Lq[4 - (k >> 1)]); }
  I.outline(INK); return [I, o[0], o[1]];
}
// a falling sheet of liquor, a tile 34 x 32 that repeats down: hard bands, a bright core, a ragged edge (2 phases)
function pour(Lq, k) { const I = new Img(34, 32); for (let y = 0; y < 32; y++) { const e = Math.round(Math.sin((y + k * 16) * 0.45) * 2); for (let x = 3 + e; x < 31 - e; x++) { const u = (x - 17) / 14, c = Math.abs(u) < 0.25 ? 5 : Math.abs(u) < 0.6 ? 4 : 3; I.px(x, y, Lq[(y + k * 16 + (x >> 2)) % 12 < 2 ? c - 1 : c]); } } return I; }
// where it hits the stones: a burst of it, three sizes
function splash(Lq, k) { const w = 60 + k * 16, h = 18 + k * 10, I = new Img(w, h + 4);
  for (let i = 0; i < 7; i++) { const x = w / 2 + (i - 3) * (w / 8), hh = h * (1 - Math.abs(i - 3) / 4.5) * (i & 1 ? 0.7 : 1); I.poly([[x - 4, h + 2], [x + 4, h + 2], [x + (i - 3) * 2, h + 2 - hh]], (xx, yy) => Lq[yy < h - hh * 0.6 ? 5 : 3]); }
  I.ellipse(w / 2, h + 1, w / 2 - 2, 3, (x, y) => Lq[y > h ? 2 : 4]); I.outline(INK); return I; }
// a puddle left on the stones (lime steams: little clusters of white over it)
function puddle(Lq, steam, k) { const I = new Img(76, 22); I.ellipse(38, 18, 36, 4, (x, y) => tone(Lq, 0.55 - (y - 18) * 0.08 + (x < 30 ? 0.08 : 0)));
  if (steam) for (const [x, y] of [[18 + k * 4, 6 + k * 3], [40 - k * 3, 2 + ((k + 1) % 3) * 3], [56 + k * 2, 8 - k * 2]]) { I.rect(x, y, 3, 2, steam[3]); I.rect(x + 1, y - 2, 2, 2, steam[4]); }
  return I; }
// a run of liquor thrown along the stones (jump it): a low wave, two phases
// three solid arcs stacked, the brightest at the crest
function runner(Lq, k) { const I = new Img(40, 18), n = Lq.length;
  for (let j = 0; j < 3; j++) { const h = 15 - j * 4 - k * 2 * (j === 0 ? 1 : 0); I.poly([[2 + j * 4, 17], [38 - j * 2, 17], [32 - j * 2, 17 - h * 0.6], [22 - j, 17 - h], [12 + j * 2, 17 - h * 0.7]], Lq[n - 3 + j]); }
  I.outline(INK); return I; }
// his hat, tumbling (painted at each turn) and lying on the stones
function hat(turn, S = STYLE) { const I = new Img(100, 100), A = axes([50, 50], 180 - turn);
  A.poly(I, [[4, -12], [28, -11], [31, -5], [32, 5], [29, 12], [4, 14]], (s, t) => { const band = s < 11; return tone(band ? S.red : S.hat, lit(t / 12 * 0.85, -0.3, 0.7) + (band ? -0.05 : 0.02)); });
  A.poly(I, [[1, -36], [6, -36], [8, -16], [8, 16], [6, 40], [-1, 43], [0, 26], [1, 0], [0, -28]], (s, t) => tone(S.hat, lit(t / 30 * 0.5, -0.9, 0.4) + (s > 5 ? 0.12 : -0.08)));
  I.outline(INK); return I; }
// the bill where it fell, flat on the stones
function billDown(dye) { const I = new Img(300, 40), Q = (q) => [q[0] + 40, q[1] + 30]; billPaint(I, Q, { u: dir(91), g: [0, 0] }, dye ? { dye: WOAD } : {}, STYLE2); I.outline(INK); return I; }
// the drowned lantern on the stones, on its side, steaming
function lampDown() { const I = new Img(40, 26); const S = { glow: ENV.flame }; I.rect(6, 12, 26, 12, ENV.iron[1]); for (const x of [10, 16, 22, 28]) I.rect(x, 12, 2, 12, ENV.iron[3]); I.rect(4, 10, 4, 16, ENV.iron[3]); I.rect(30, 10, 4, 16, ENV.iron[3]); I.rect(12, 15, 14, 6, WOAD[1]);
  I.rect(14, 4, 3, 3, PH.storm[4]); I.rect(20, 0, 3, 3, PH.storm[4]); I.outline(INK); return I; }
// one of his men up in the loft: a hat brim and the Watch's lantern (the light shows where the vat will go)
function watchman(k) { const I = new Img(28, 40); I.poly([[2, 10], [26, 10], [22, 12], [6, 12]], PH.black[2]); I.rect(9, 2, 10, 9, PH.black[1]); I.rect(9, 8, 10, 2, P2.red[3]);
  I.rect(10, 13, 8, 10, PH.rag[1]); I.rect(4, 22, 3, 2, ENV.iron[3]); lanternPaint(I, [5, 26], {}, { glow: ENV.flame }, 0.6 + k * 0.05); I.outline(INK); return I; }

// the yard's woad vat, up on its trestle against the back wall (the Quiet Watch's blue, waiting)
function trestle() { const I = new Img(120, 94);
  for (const x of [14, 96]) { I.rect(x, 40, 8, 54, OAK[2]); I.rect(x, 40, 2, 54, OAK[3]); }
  I.rect(6, 40, 108, 7, OAK[3]); I.rect(6, 40, 108, 2, OAK[4]); I.rect(6, 46, 108, 1, OAK[1]);
  for (const [x, y] of [[20, 80], [60, 88], [98, 84]]) I.rect(x, y, 3, 2, OAK[1]);
  const [V, vx, vy] = vat(WOAD, 0); I.blit(V, 60 - vx, 40 - vy + 2); I.outline(INK); return I; }

function props() {
  const out = [];
  for (const [nm, Lq] of [['l', LIME], ['w', WOAD]]) {
    for (const [k, tl] of [[0, 0], [1, 9], [2, -6], [3, 42], [4, 70]]) out.push([`vat_${nm}${k}`, ...vat(Lq, tl)]);
    out.push([`vat_${nm}e`, ...vat(Lq, 78, 0)]);
    for (let k = 0; k < 2; k++) out.push([`pour_${nm}${k}`, pour(Lq, k), 17, 0]);
    for (let k = 0; k < 3; k++) { const I = splash(Lq, k); out.push([`splash_${nm}${k}`, I, I.w >> 1, I.h - 2]); }
    for (let k = 0; k < 3; k++) out.push([`puddle_${nm}${k}`, puddle(Lq, nm === 'l' ? LIME : null, k), 38, 20]);
    for (let k = 0; k < 2; k++) out.push([`run_${nm}${k}`, runner(Lq, k), 20, 17]);
  }
  for (const [k, t] of [[0, 0], [1, 60], [2, 130], [3, 200]]) out.push(['hat' + k, hat(t), 50, 50]);
  out.push(['hat_down', hat(176), 50, 58]);
  out.push(['bill_down', billDown(1), 40, 30]);
  out.push(['lamp_down', lampDown(), 20, 24]);
  for (let k = 0; k < 2; k++) out.push(['watch' + k, watchman(k), 14, 39]);
  return out;
}

// Two atlases: one would pass 2048 px. boss_tanners holds the man until the ambush (and the ambush itself) and every
// prop; boss_tanners2 (src: tools/art/packs/tanners.mjs) the man after it, soaked, and a set piece of the yard (the woad
// vat on its trestle) so that the arena room, which paints it, has that atlas in before the fight can need it.
export const TWO = ['idle2', 'walk2', 'chop2', 'reap2', 'hook2', 'signal2', 'rset', 'rush', 'rstop', 'death'];
function bakeMan(id, names) {
  const B = new Bake(id, render), A = poses();
  for (const n of names) B.anim(n, A[n].k, { loop: !!A[n].loop, extra: A[n].extra });
  return B;
}
export function bake() {
  const B = bakeMan('tanners', Object.keys(poses()).filter((n) => !TWO.includes(n)));
  for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy);
  return Object.assign(B.build(), { B });
}
export function bakeTwo() {
  const B = bakeMan('tanners', TWO);
  B.still('trestle', trestle(), 60, 92);
  return Object.assign(B.build(), { B });
}

// ---------------------------------------------------------------- the yard of the Dye Works (atlas arena_tanners)
// umber daub between black timbers, the drying lofts under the roofs boarded with tarred louvres, great brick stacks;
// the street's flight of steps climbing away between the houses; frames of hides drying; the tan vats along the foot of
// the walls; the loft gallery across the top where the vats stand; stone landings on arches (the ledges' undersides).
// All of it two or three steps darker than anything he can touch: it is the back wall.
const DAUB = FG.clay, TAR = PH.black, BRICK = ENV.hall, ST = AR.stone, HIDE = FG.hide;
function house(v) {
  const w = 176, h = 300, I = new Img(w, h), roof = 60 + v * 14, top = roof + 54;   // the gable's foot, the loft's foot
  // the gable roof, dark tiles in courses
  I.poly([[0, roof + 2], [w / 2, roof - 52], [w, roof + 2]], (x, y) => tone(ENV.hall, 0.16 + ((y >> 2) & 1 ? 0.04 : 0) - (x > w / 2 ? 0.05 : 0)));
  I.line(0, roof + 2, w / 2, roof - 52, ENV.hall[3]);
  // the drying loft: tarred boards in louvres, gaps of night between
  for (let y = roof + 2; y < top; y++) for (let x = 6; x < w - 6; x++) { const k = (y - roof) % 7; I.px(x, y, k < 2 ? ST[0] : tone(TAR, 0.35 + (k === 2 ? 0.2 : 0) - (x > w - 40 ? 0.1 : 0))); }
  for (const x of [6, w / 2 - 3, w - 12]) I.rect(x, roof, 6, top - roof, ENV.wood[1]);
  // the daub storeys between their timbers
  for (let y = top; y < h; y++) for (let x = 0; x < w; x++) I.px(x, y, dith(DAUB, 0.2 + (x < 10 ? 0.06 : 0) - (y - top) / (h - top) * 0.08 + (Math.sin(x * 0.13 + y * 0.05 + v) > 0.85 ? 0.05 : 0), x, y));
  const tim = (x0, y0, x1, y1) => { I.line(x0, y0, x1, y1, ENV.wood[1]); I.line(x0 + 1, y0, x1 + 1, y1, ENV.wood[1]); I.line(x0 + 2, y0, x1 + 2, y1, ENV.wood[0]); };
  for (const x of [0, 58, 116, w - 4]) tim(x, top, x, h); for (const y of [top, top + 96, h - 4]) for (let k = 0; k < 4; k++) I.line(0, y + k, w, y + k, ENV.wood[k < 1 ? 2 : 1]);
  tim(58, top + 96, 116, top + 4); tim(116, top + 96, 58, top + 4);
  // an upper window, its shutter half open on a low light; below, a door and a shuttered window
  const wx = 18 + v * 100; I.rect(wx, top + 26, 26, 34, ST[0]); I.rect(wx + 4, top + 32, 8, 12, ENV.flame[0]); I.rect(wx + 4, top + 32, 4, 6, ENV.flame[1]); I.rect(wx + 14, top + 26, 12, 34, ENV.wood[2]);
  const dx = v ? 20 : 126; I.rect(dx, h - 74, 32, 70, ENV.wood[1]); for (let y = h - 70; y < h - 4; y += 9) I.rect(dx, y, 32, 1, ENV.wood[0]); I.rect(dx + 24, h - 40, 4, 4, ENV.iron[3]);
  const sx = v ? 128 : 22; I.rect(sx, h - 66, 30, 28, ENV.wood[2]); I.rect(sx + 14, h - 66, 2, 28, ENV.wood[0]);
  // the stain the vats leave up the foot of the wall
  for (let y = h - 30; y < h; y++) for (let x = 0; x < w; x++) if (bayer(x, y) < (y - h + 30) / 40) I.px(x, y, DAUB[0]);
  return I;
}
// a great brick stack, the tanneries' flue, rising over the roofs
function stack() { const w = 34, h = 200, I = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const row = y >> 3, b = ((x + (row & 1) * 6) % 12 === 0) || (y & 7) === 0; I.px(x, y, tone(BRICK, (b ? 0.08 : 0.2) + (x < 8 ? 0.06 : 0) - (x > w - 8 ? 0.06 : 0))); } I.rect(0, 0, w, 6, BRICK[3]); I.rect(-2, 6, w + 4, 2, BRICK[1]); return I; }
// the street's flight of steps, climbing away between two houses into the dark
function steps() { const w = 140, h = 260, I = new Img(w, h);
  for (let y = 0; y < h; y++) { const k = y / h, half = 22 + k * 48, n = Math.floor(Math.pow(k, 0.7) * 26); for (let x = Math.round(w / 2 - half); x < w / 2 + half; x++) { const step = (Math.pow(k, 0.7) * 26) % 1; I.px(x, y, tone(ST, 0.06 + k * 0.22 + (step < 0.3 ? 0.1 : 0) - (x > w / 2 + half - 8 ? 0.08 : 0))); } }
  for (let y = 30; y < h; y += 2) { const k = y / h, half = 22 + k * 48; I.px(Math.round(w / 2 - half) - 3, y, ENV.iron[2]); I.px(Math.round(w / 2 + half) + 2, y, ENV.iron[2]); }
  for (let j = 0; j < 4; j++) { const y = 40 + j * 56, k = y / h, half = 22 + k * 48; I.rect(Math.round(w / 2 - half) - 4, y - 18, 2, 18, ENV.iron[2]); I.rect(Math.round(w / 2 + half) + 2, y - 18, 2, 18, ENV.iron[2]); }
  return I; }
// a frame of hides drying: two posts and two rails, the skins laced to it with cord
function rack(v) { const w = 120, h = 128, I = new Img(w, h), Wd = ENV.wood;
  for (const x of [4, w - 10]) { I.rect(x, 0, 6, h, Wd[2]); I.rect(x, 0, 2, h, Wd[3]); }
  for (const y of [8, h - 34]) { I.rect(0, y, w, 5, Wd[2]); I.rect(0, y, w, 1, Wd[3]); }
  for (let k = 0; k < 2; k++) { const x0 = 14 + k * 50, x1 = x0 + 42, y0 = 18, y1 = h - 42 - (v + k) % 2 * 8;
    const pts = [[x0, y0 + 4], [x0 + 10, y0], [x1 - 10, y0 + 2], [x1, y0 + 6], [x1 - 2, (y0 + y1) / 2], [x1 + 2, y1 - 6], [x1 - 8, y1], [x0 + 8, y1 - 2], [x0 - 2, y1 - 8], [x0 + 2, (y0 + y1) / 2]];
    I.poly(pts, (x, y) => tone(HIDE, 0.32 + Math.sin((x - x0) * 0.2 + v) * 0.06 - (x > x1 - 8 ? 0.08 : 0) + (y < y0 + 8 ? 0.06 : 0)));
    for (let y = y0 + 6; y < y1 - 4; y += 10) { I.rect(x0 - 6, y, 6, 1, FD.hemp[2]); I.rect(x1, y + 3, 6, 1, FD.hemp[2]); } }
  return I; }
// the tan vats along the foot of the walls: oak tubs, their liquor at the brim (tannin brown, lime white, dung green)
function tubs() { const w = 200, h = 40, I = new Img(w, h), L = [ENV.earth, LIME, PH.forest];
  for (let k = 0; k < 3; k++) { const x0 = 6 + k * 66, x1 = x0 + 56; for (let y = 8; y < h; y++) for (let x = x0; x < x1; x++) I.px(x, y, tone(OAK, 0.22 + ((x - x0) % 9 === 0 ? -0.08 : 0) - (x > x1 - 10 ? 0.06 : 0)));
    I.rect(x0, 14, x1 - x0, 3, HOOP[2]); I.rect(x0, 30, x1 - x0, 3, HOOP[2]); I.rect(x0 - 2, 5, x1 - x0 + 4, 4, OAK[3]); I.rect(x0 + 2, 6, x1 - x0 - 4, 2, L[k][k === 1 ? 2 : 3]); }
  return I; }
// the loft gallery across the top: a beam, braces back to the house fronts, boards with a rail
function gallery() { const w = 128, h = 76, I = new Img(w, h), Wd = ENV.wood;
  I.rect(0, 0, w, 8, Wd[2]); I.rect(0, 0, w, 2, Wd[3]);
  for (const x of [8, 72]) { for (let k = 0; k < 4; k++) I.line(x + k, 8, x + 30 + k, 58, Wd[1]); }
  for (let x = 0; x < w; x += 16) I.rect(x + 2, 22, 3, 38, Wd[1]);
  I.rect(0, 20, w, 3, Wd[2]); I.rect(0, 58, w, 8, Wd[3]); I.rect(0, 58, w, 2, Wd[4]); I.rect(0, 66, w, 2, Wd[0]);
  for (let x = 0; x < w; x += 22) I.rect(x, 66, 3, 10, Wd[1]);
  return I; }
// a stone landing on an arch: the ledge's underside, the dark of the arch under it (he walks through under it)
function landing(th) { const w = 128, h = th * 16, I = new Img(w, h);
  ashlar(I, 0, 0, w, h, ST, { v: 0.24, bw: 26, course: 13, seed: th, shade: (x, y) => (x < 8 ? 0.05 : x > w - 10 ? -0.08 : 0) });
  const aw = w - 36, ah = h - 18, ax = 18; for (let y = 0; y < ah; y++) { const k = y / ah, half = (aw / 2) * Math.sqrt(Math.min(1, (1 - k) * 2.4 > 1 ? 1 : (1 - k) * 2.4)); for (let x = Math.round(ax + aw / 2 - half); x < ax + aw / 2 + half; x++) I.px(x, h - 1 - y, tone(ST, 0.04 + (x < ax + 8 ? 0.04 : 0))); }
  I.rect(0, 0, w, 3, ST[1]);
  return I; }
export function bakeArena() {
  const list = [];
  list.push(['sky', sky(256, 420, 47), 128, 420]);
  list.push(['keep', keep(300, 230, 19), 150, 230]);
  for (const v of [0, 1]) list.push(['house' + v, house(v), 88, 300]);
  list.push(['stack', stack(), 17, 200]);
  list.push(['steps', steps(), 70, 260]);
  for (const v of [0, 1]) list.push(['rack' + v, rack(v), 60, 128]);
  list.push(['tubs', tubs(), 100, 40]);
  list.push(['gallery', gallery(), 0, 76]);
  for (const t of [4, 8]) list.push(['land' + t, landing(t), 64, t * 16]);
  return bakeAtlas(list);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = bake(), b = r.atlas.build(), r2 = bakeTwo(), b2 = r2.atlas.build(), out = process.argv[2] || '/tmp/boss_tanners';
  console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames;', 'two', b2.img.w, 'x', b2.img.h, Object.keys(b2.frames).length, 'frames');
  saveSheets(r2.B, out, [['p3', ['idle2', 'walk2', 'chop2', 'reap2', 'hook2'], 8], ['p4', ['signal2', 'rset', 'rush', 'rstop', 'death', 'trestle'], 8]], 2);
  saveSheets(r.B, out, [['p1', ['idle', 'walk', 'chop', 'reap', 'hook'], 8], ['p2', ['signal', 'doused'], 8],
    ['props', ['vat_l0', 'vat_l1', 'vat_l2', 'vat_l3', 'vat_l4', 'vat_le', 'vat_w3', 'pour_l0', 'pour_w0', 'splash_l2', 'splash_w2', 'puddle_l0', 'run_l0', 'hat0', 'hat1', 'hat2', 'hat_down', 'bill_down', 'lamp_down', 'watch0'], 10]], 2);
}
