// The armiger: the sworn armours' harness, redrawn to the monster-art directive of 21 December 2026.
//
// A skin for the plate rig (tools/art/foes/_plate.mjs: `cfg.skin`), one for every armour that walks on it. The rig
// still owns the skeleton, the clips, the blows' boxes and the weapon in the fist; this file paints the man round
// those joints, and nothing in it is a bitmap turned or scaled:
//
//   - the build is the big armours' of the genre's benchmark: a small helm sunk between great pauldrons, a deep
//     globose breast over a narrow waist, a bell of faulds, long legs in flared greaves. `cfg.Z` (the rig's) makes him
//     that much taller than Straker with the same poses; every plate here is a contour in the space of its own bone,
//     sized by the rig's `k`, so a bigger man is drawn with more in him, at one pixel to a pixel;
//   - one light, upper front (the house light: the hero's). Plates are banded hard: the lit edge, a broken specular a
//     pixel in, the body, a core shadow, and the cold bounce along the under edge. Far limbs drop a step and lose
//     the specular;
//   - helms are pixelled by hand as grids, one per kind (each in its kind's own file; HELMS below keeps the first
//     fourteen as worked examples), nodded and thrown back by sliding their rows;
//   - cloth, plumes and pennons are not posed: tools/art/foes/_drape.mjs simulates them through every clip (chains
//     of points under gravity, pinned to the helm, the collar and the belt as those really move, root motion and
//     all) and this file only paints the chains it is handed (p.sim).
//
// armiger(design) returns what a kind spreads into its plateRig({...}): Z, the skin, the simulation and its metal.
import { FG, ENV, HERO, C, clamp, lerp, add, sub, len, unit, perp, grid, bayer } from './_garrison.mjs';
import { PHOBOS as PH, INK } from '../palette.mjs';
import { local, L2, dot2, neg, shear } from './_plate.mjs';
import { drape, CHAINS, helmOf } from './_drape.mjs';

const VOID = C('#0e0814'), O = FG.oath, R_ = Math.round;
const ix = (Rm, i) => Rm[clamp(Math.round(i), 0, Rm.length - 1)];
// a seven-tone working ramp out of a shorter master ramp (cloth, gilt): the same tones, spread
const seven = (Rm) => (Rm.length >= 7 ? Rm : [0, 1, 2, 3, 4, 5, 6].map((i) => Rm[Math.min(Rm.length - 1, Math.round((i * (Rm.length - 1)) / 6))]));

// ------------------------------------------------------------------------------------------------ the helms
// 0-6 the metal, g h i j the trim (dark to light), k the dark inside, c e E the oath-light (rim, glow, core),
// a-f cloth. `at` is the top of the neck (the helm sits on it), `mt` where a plume or crest is rooted.
export const HELMS = {
  // a sallet: the long tail over the nape, a visor with one sight, a bevor under it
  sallet: { at: [7, 14], mt: [5, 1], g: [
    '......3445554....',
    '....234455666543.',
    '...23345566665543',
    '..2233455666655443',
    '.122334455665554432',
    '.12233445555554432.',
    '1122334ghhhhhhhi43.',
    '112233kkkkkceEek4..',
    '0112233445555543...',
    '00112234kkkkkk.....',
    '.001.123344554.....',
    '.....12334455443...',
    '.....1223344543....',
    '......11223344.....',
    '.......112233......'] },
  // a great helm: the flat-topped barrel, a gilt cross on its face, the sights either side of the upright
  greathelm: { at: [6, 14], mt: [5, 0], g: [
    '...2334445554..',
    '..233445566654.',
    '.2334455666654.',
    '.23344556hi654.',
    '.2334455ghi554.',
    '.22kkkkkghceEk.',
    '.2233445ghi554.',
    '.1ghhhhhhihhhi.',
    '.1223344ghi543.',
    '.12233k4ghik43.',
    '.1223344ghi543.',
    '.11223k4ghik3..',
    '.1122334gh443..',
    '..112233gh33...',
    '...11223333....'] },
  // a bascinet: the pointed skull, a short visor, the mail aventail over the shoulders
  bascinet: { at: [7, 11], mt: [8, 0], g: [
    '.......455........',
    '.....34556654.....',
    '....3445666654....',
    '...334455666554...',
    '..2334455666655...',
    '..23344ggggghhi...',
    '.22334kkkkkceEek5.',
    '.2233445555666655.',
    '.12233445k5k5k566.',
    '.122334445555555..',
    '..12233444555.....',
    '..1122332233221...',
    '.112233223322331..',
    '.2211332211332211.',
    '11223311223311221.'] },
  // an armet: a round skull under a low comb, the visor drawn to a beak, gilt at its edges
  armet: { at: [7, 15], mt: [4, 3], g: [
    'i..............i..',
    'hi............hi..',
    'ghi....44....ghi..',
    '.ghi.345554.ghh...',
    '..gh34556665hg....',
    '..33445566665g....',
    '.233445566666554..',
    '.233445ggggghhi5..',
    '.2234kkkkkkceEek6.',
    '.12234455556666655',
    '.1223344k5k5k6654.',
    '.11223344555554...',
    '..112233ghhhii....',
    '..11223344554.....',
    '...112233443......',
    '....1122333.......'] },
  // a frog-mouthed tilting helm: the lower plate thrust forward and up to a prow, the sight a slot over it
  frog: { at: [7, 13], mt: [4, 0], g: [
    '....2334455544.....',
    '...233445566654....',
    '..23344556666554...',
    '.2233445566665544..',
    '.223344555kkceEekk.',
    '.2233445555kkkkk566',
    '.12233444555566666.',
    '.1223344455556665..',
    '.122334445555665...',
    '.11223344455554....',
    '.1122334445554.....',
    '..11223g4g4g43.....',
    '..112233444443.....',
    '...1122333333......'] },
  // a barbute: one plate to the collar, the face cut out of it as a T
  barbute: { at: [7, 13], mt: [5, 0], g: [
    '.....3445554....',
    '...33445566654..',
    '..3344556666554.',
    '.233445566665544',
    '.233445566655543',
    '.2233kkkkkceEek4',
    '.2233kkkkkkkkkk4',
    '.22334455kk55543',
    '.12233445kk5543.',
    '.12233445kk5543.',
    '.11223344kk443..',
    '.11223344kk443..',
    '..112233kk433...',
    '..1122334433....'] },
  // a morion: a tall comb, the brim swept up to a point fore and aft, nothing in the open face but the light
  morion: { at: [8, 13], mt: [8, 0], g: [
    '........4.........',
    '......34564.......',
    '.....3455665......',
    '....344566665.....',
    '...33445666654....',
    '...33445566654....',
    '5..3ghhhhhhhi4..56',
    '45.3344555554.556.',
    '.4433445555555665.',
    '..3334444555555...',
    '....12kkkceEek....',
    '....12kkkkkkk4....',
    '....112kkkkk44....',
    '.....1123344......'] },
  // the champion's low helm: one fin swept back off the crown, the light along the whole sight
  fin: { at: [9, 13], mt: [3, 2], g: [
    '3.................',
    '234...............',
    '.2345.............',
    '..23455.44555.....',
    '...2345566666654..',
    '...33445566666554.',
    '..2334455666655544',
    '..233445ccccccc554',
    '..2233kkkkkceEek45',
    '..22334455555566..',
    '..1223344k5k5k5...',
    '..112233445554....',
    '...1122334443.....',
    '....11223333......'] },
  // the headsman's hood: wool, its point fallen back, two holes and the light behind them
  hood: { at: [8, 13], mt: [2, 5], g: [
    '.......cdd.......',
    '.....bcdeedc.....',
    '....bcdeeeedc....',
    '...bcddeeffedc...',
    '..abcddeeffeedb..',
    '..abcdddeeeeedcb.',
    '.aabcdkkkkkkkedc.',
    '.aabcdkkEkkkEkdc.',
    'aabbcdkkkkkkkkdc.',
    'aabbccdkkkkkkddc.',
    'aabbbccdkkkkddcb.',
    '.aabbbccdddddcb..',
    'aaabbbbcccccccbb.',
    'aabbbcccddddccbba',
    'abbbccddddeeddcba',
    '.aabbccccddcccba.'] },
  // the herald's helm: a tall skull under a crown of points
  crown: { at: [7, 14], mt: [3, 3], g: [
    '...i..i..i..i....',
    '...hi.hi.hi.hi...',
    '..ghhihhihhihhi..',
    '..ghhhhhhhhhhhi..',
    '..233445566654...',
    '.2334455666654...',
    '.23344556666554..',
    '.2334455555544...',
    '.223kkkkkceEek5..',
    '.2233445555665...',
    '.1223344k5k5k5...',
    '.122334455554....',
    '.11223344554.....',
    '..112233443......',
    '...1122333.......'] },
  // a helm cast as a bell: the loop it hung by, the waist, the lip flared fore and aft
  bell: { at: [8, 14], mt: [7, 0], g: [
    '.......ii........',
    '......i..i.......',
    '......hiih.......',
    '.....3455654.....',
    '....344566654....',
    '...33455666554...',
    '...ghhhhhhhhii...',
    '..2334556666554..',
    '..23kkkkkkceEek..',
    '..2334455566654..',
    '.22334455566654..',
    '.223344555666554.',
    '3344455556666665.',
    'hhiiiijjjjjjjjji6',
    '.223hhhhhhiii43..'] },
  // a nasal helm over a mail coif
  nasal: { at: [6, 10], mt: [7, 0], g: [
    '.......45.......',
    '.....345664.....',
    '....34456665....',
    '...3344566654...',
    '...3344566654...',
    '..ghhhhhhhhhi...',
    '..23kkkkk6ceE...',
    '..12kkkkk5kkk...',
    '..1122kkk4k1....',
    '.112233223k3....',
    '.2211332211.....',
    '11223311223.....',
    '.1122.1122......'] },
  // the siege-breaker's great helm: two horns off the brow
  horned: { at: [8, 15], mt: [6, 5], g: [
    '.6............56..',
    '.56..........456..',
    '.456........3456..',
    '..345......3455...',
    '..2345....34554...',
    '...23444455554....',
    '...2334556666543..',
    '..233445566666543.',
    '..2334gggggghhi54.',
    '..223kkkkkkceEek5.',
    '..223344555666655.',
    '..1223344k5k5k65..',
    '..12233445555554..',
    '..1122334k5k5k4...',
    '...11223344443....',
    '....112233333.....'] },
  // a kettle hat: the wide brim, a coif of mail, the light in the dark under it
  kettle: { at: [7, 10], mt: [2, 7], g: [
    '......345654......',
    '....3445666654....',
    '...33455666655....',
    '..334455666655....',
    '.2334455566665....',
    '.233445555555566..',
    '.22334kkkkkceE....',
    '.1223kkkkkkkkk....',
    '.11223kkkkkk3.....',
    '..112233kk33......',
    '...1122333........'] },
};

// ------------------------------------------------------------------------------------------------ the designs
// Z how much taller than Straker; M the metal (seven tones); trim; cloth (the livery); build: chest (girth), pauld
// (the pauldron's size) and its kind; helm; what hangs on him (see _drape.mjs CHAINS for how each is pinned)
// a gilt harness is not brass plate: its body sits two steps up the ramp, its core shadow stays deep brown, and the top
// of it is the palest gold on the palette (all master tones)
const BRS = FG.brass, BZ = ENV.bronze;
const GILT = [BRS[0], BRS[1], BRS[2], BRS[4], BRS[5], BRS[6], ENV.gold[5]], BELLMETAL = [BZ[1], BZ[2], BZ[3], BZ[5], BZ[6], ENV.gold[4], ENV.gold[5]];
// the ramps a design is written in, for a kind's own file: `import { armiger, TONES as AT } from './_armiger.mjs'`
export const TONES = { FG, ENV, PH, HERO, GILT, BELLMETAL };
// every design in use, by kind id: a kind registers its own when its file calls armiger({ id, ... }) (the fourteen of
// the Iron Garrison keep theirs in their own files, tools/art/foes/_<kind>.mjs `ARMS`)
export const DESIGN = {};

// ------------------------------------------------------------------------------------------------ plate
// Every pixel near the bone a -> b, in its own frame: fn(t along, s across (+ toward `fr`), x, y) -> colour or 0.
function span(L, a, b, fr, ext, fn) {
  const u = unit(a, b), n0 = perp(u), n = dot2(n0, fr) >= 0 ? n0 : neg(n0), l = len(sub(b, a));
  local(L, a, u, n, l + ext, (t, s, x, y) => fn(t, s, l, x, y));
  return { u, n, l, lit: dot2(n, L2) > -0.2 ? 1 : -1 };
}
// the bands across a plate dl px from its lit edge and dd px from its dark one, w px wide; `sp` whether the specular
// runs here (it is broken along the plate so it glints instead of striping)
function band(dl, dd, w, sp, far) {
  if (far) return dl < 1 ? 5 : dl < 2.2 ? 4 : dd < 1 + w * 0.3 ? 2 : 3;
  if (dl < 1) return 4;
  if (dl < 1 + Math.max(1, w * 0.17)) return sp ? 6 : 5;
  if (dd < 1) return 2;                                  // the cold bounce on the under edge
  if (dd < 1 + Math.max(1, w * 0.24)) return 1;          // the core shadow
  return dl < w * 0.5 ? 4 : 3;
}
// a plate along a bone between the edges prof(t, a) -> [front, back]; marks(a, t, dl, dd, s) may set a tone first
function plate(L, Rm, a, b, fr, prof, o = {}) {
  const far = o.far, u = unit(a, b), n0 = perp(u), n = dot2(n0, fr) >= 0 ? n0 : neg(n0), l = len(sub(b, a)), lit = o.lit ?? (dot2(n, L2) > -0.2);
  local(L, a, u, n, l + (o.ext ?? 10), (t0, s) => {
    if (t0 < (o.a0 ?? 0) || t0 > l + (o.a1 ?? 0)) return 0; const t = clamp(t0 / l), [pf, pb] = prof(t, t0); if (s > pf || s < pb) return 0;
    const dl = lit ? pf - s : s - pb, dd = lit ? s - pb : pf - s, w = pf - pb;
    const m = o.marks && o.marks(t0, t, dl, dd, s, l); if (m !== undefined && m !== null) return m === 0 ? 0 : m > 99 ? m : ix(Rm, m - (far && m > 1 ? 1 : 0));
    return ix(Rm, band(dl, dd, w, o.spec ? o.spec(t, t0) : t > 0.18 && t < 0.62, far));
  });
}
// a domed plate (a cop, a pauldron's crown, a helm's skull) as a lit ball in hard bands; q the pixel from its centre
// over its radius
const ball = (qx, qy, far) => {
  const v = qx * L2[0] + qy * L2[1], e = qx * qx + qy * qy;
  if (far) return v > 0.45 ? 5 : v > -0.1 ? 4 : v > -0.6 ? 3 : 2;
  if (v > 0.25 && (qx - 0.36) ** 2 + (qy + 0.42) ** 2 < 0.075) return 6;
  if (v > 0.48) return 5;
  if (v > 0.05) return 4;
  if (v > -0.42) return 3;
  if (e > 0.72 && v < -0.5 && qy > 0.2) return 2;        // the bounce under it
  return v > -0.75 ? 2 : 1;
};

// a cop (the poleyn over a knee, the couter on an elbow) as a faceted plate, not a ball: a along its axis and b across
// it, each over its half-size (+b the lit side). A pointed almond, a ridge down its middle, the lit facet, the facet
// that falls away, a dark rim along the under edge. -1 outside it.
const cop = (a, b, far) => {
  const e = Math.abs(a) * 0.85 + b * b; if (e > 1) return -1;
  if (e > 0.74 && b < -0.1) return far ? 2 : 1;
  if (Math.abs(b) < 0.17 && Math.abs(a) < 0.8) return far ? 5 : 6;
  if (b > 0) return e > 0.8 ? 4 : far ? 4 : 5;
  return far ? 3 : b < -0.5 ? 2 : 3;
};
// one light from above: a metal pixel with nothing over it in its own part climbs a step (the lip every plate shows)
function rimTop(L, Rm) {
  const at = new Map(); Rm.forEach((c, i) => { if (!at.has(c)) at.set(c, i); }); const w = L.w, h = L.h, src = new Uint32Array(L.d);
  for (let y = 1; y < h - 1; y++) for (let x = 0; x < w; x++) { const c = src[y * w + x]; if (!(c >>> 24) || src[(y - 1) * w + x] >>> 24 || !(src[(y + 1) * w + x] >>> 24)) continue; const i = at.get(c); if (i !== undefined && i >= 2 && i < Rm.length - 1) L.d[y * w + x] = Rm[i + 1]; }
}
export function armigerSkin(D) {
  if (typeof D === 'string') { const id = D; D = DESIGN[id]; if (!D) throw new Error('no armiger design for ' + id); }
  const PD = typeof D.pauld === 'object' ? { k: 'dome', s: 1, ...D.pauld } : { k: 'dome', s: D.pauld || 1 };
  // (the far limbs drop a step of the ramp; D.far: 0 keeps them level, for a metal whose lower steps are too dark to read, as gilt)
  const M = seven(D.M), TR = seven(D.trim || ENV.gold), CL = D.cloth, FARD = D.far ?? 1, far1 = (Rm) => Rm.map((_, i) => Rm[Math.max(0, i - FARD)]);
  // (a design with no helm of its own keeps the helm its rig already draws: D.helmGrid is null and head() says so)
  const HG0 = D.helmGrid || HELMS[D.helm] || null, HG = HG0 || { at: [0, 0], mt: [0, 0], g: ['.'] }, HV = { level: HG, nod: shear(HG, 0.2), back: shear(HG, -0.2) }, HC = new Map();
  const helmImg = (key, eye) => {
    const idk = key + eye; if (HC.has(idk)) return HC.get(idk);
    const E = [{ c: O[2], e: O[3], E: O[4] }, { c: O[3], e: O[4], E: O[4] }, { c: O[1], e: O[2], E: O[3] }, { c: VOID, e: O[1], E: O[2] }, { c: VOID, e: VOID, E: VOID }][eye] || {};
    const pal = { k: VOID, ...E }; M.forEach((c, i) => { pal[String(i)] = c; }); [...'ghij'].forEach((ch, i) => { pal[ch] = TR[1 + i + (i > 1 ? 1 : 0)]; }); // (c and e are both an eye-light char and a cloth char: a helm of cloth, one whose grid uses a, b, d or f, reads them as cloth and lights its eyes with E alone; a helm of metal reads them as the light)
    if (CL) { const woven = HG.g.some((row) => /[abdf]/.test(row)); [...'abcdef'].forEach((ch, i) => { if (woven || (ch !== 'c' && ch !== 'e')) pal[ch] = ix(CL, i - (D.dark || 0)); }); }
    const im = grid(HV[key].g, pal); HC.set(idk, im); return im;
  };

  return function skin(F, g, p, T, ctx) {
    const z = ctx.R.k, part = (fn, sep = M[0], all = false) => F.part(fn, { sep, sepAll: all });
    F.recast = true;   // (the technique pass of tools/art/foes/_orders.mjs asks that a skin painted the frame)
    const flat = Math.abs(p.lean || 0) > 60, RG = ctx.R, hdeg = (p.ht || 0) + 0.4 * ((p.lean || 0) + (p.curl || 0)), hkey = hdeg > 9 ? 'nod' : hdeg < -9 ? 'back' : 'level';
    const HN = HG0 || RG.cfg.helm, helm = helmOf(g, RG, D, p, { at: HN.at, mt: HN.mt || [HN.at[0] - 2, 1] }), sim = {};
    for (const [c, offs] of Object.entries(p.sim || {})) { const A = c === 'plume' ? add(helm.mt, [HG0 ? HV[hkey].mt[0] - HG.mt[0] : 0, 0]) : CHAINS[c].anchor(g, RG, D, p, helm); sim[c] = offs.map((o) => add(A, o)); }
    const frontOf = (a, m, b, fb) => { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); };

    // ---- a leg: cuisse, poleyn, greave, sabaton
    function leg(L, lg, far) {
      const ML = D.legLift ? M.map((_, i) => M[Math.min(M.length - 1, i < 2 ? i : i + 1)]) : M;   // black steel below the waist sits a step up, clear of a dark wainscot
      const Rm = far ? far1(ML) : ML, hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
      // the light men wear hose or hide on the thigh, the plate only from the knee down
      if (D.softLeg) { const SL = seven(D.softLeg), Sf = far ? far1(SL) : SL; plate(L, Sf, hp, kn, fr, (t) => [lerp(3.7, 2.9, t) * z, -lerp(3.9, 2.8, t) * z], { far, a0: -2.5 * z, a1: 0.5, spec: () => false, marks: (a, t, dl, dd) => (dl < 1 ? 4 : dd < 1.2 ? 1 : Math.abs(a - 5 * z) < 0.6 && dl < 3 * z ? 2 : dl < 3 ? 4 : 3) }); }
      else
      // the cuisse: full under the faulds, its front swelling over the thigh, one lame above the knee
      plate(L, Rm, hp, kn, fr, (t) => [(lerp(4.3, 3.3, t) + Math.sin(t * Math.PI) * 0.7) * z, -lerp(4.5, 3.1, t) * z], { far, a0: -2.5 * z, a1: 0.5,
        marks: (a, t, dl, dd, s, l) => (a > l - 3.6 * z && a < l - 2.7 * z ? (dl < 1.2 ? 3 : 1) : a >= l - 2.7 * z && a < l - 1.8 * z && dl < 3 * z ? (far ? 3 : 5) : null) });
      // the greave: flared under the knee, the calf swelling behind, a narrow ankle closing over the sabaton
      plate(L, Rm, kn, an, fr, (t) => [(lerp(3.5, 2.5, t) + (t > 0.86 ? (t - 0.86) * 5 : 0)) * z, -(lerp(3.0, 2.3, t) + Math.sin(clamp(t / 0.72) * Math.PI) * 1.9) * z], { far, a1: 1,
        spec: (t) => t > 0.2 && t < 0.7, marks: (a, t, dl, dd, s, l) => (a < 1.3 ? (dl < 1.5 ? 3 : 1) : a > l - 0.6 ? 1 : null) });
      // the poleyn: a cop over the knee, lit as a ball, and its wing behind
      { const ut = unit(hp, kn), us = unit(kn, an), ax = unit([0, 0], add(ut, us)), n0 = perp(ax), n = dot2(n0, fr) >= 0 ? n0 : neg(n0), c = add(kn, n, 1.1 * z), rx = 3.7 * z, ry = 3.2 * z;
        local(L, add(kn, n, -2.2 * z), ax, n, 8 * z, (a, b) => { const r = Math.hypot(a / (3.4 * z), b / (2.6 * z)); if (r > 1 || b > 1.2 * z) return 0; return ix(Rm, r > 0.74 ? 1 : a < 0 ? 3 : 2); });
        L.fill(Math.floor(c[0] - rx - 2), Math.floor(c[1] - rx - 2), Math.ceil(c[0] + rx + 2), Math.ceil(c[1] + rx + 2), (x, y) => {
          const d = sub([x + 0.5, y + 0.5], c), tn = cop(dot2(d, ax) / (rx * 1.12), dot2(d, n) / ry, far); return tn < 0 ? 0 : ix(Rm, tn); }); }
      // the sabaton: lames over the instep to a pointed toe, pitched about the ankle
      { const pit = clamp(lg.pitch || 0, -40, 75), q = Math.round(pit / 7.5) * 7.5 * Math.PI / 180, u = [Math.cos(q), Math.sin(q)], n = [-u[1], u[0]], A = [Math.round(an[0]), Math.round(an[1])], H = 3 * ctx.R.Z;
        local(L, A, u, n, 13 * z, (a, b) => {
          const top = a < 2.2 * z ? -1.9 * z : lerp(-1.6 * z, H - 2.2, clamp((a - 2.2 * z) / (7.4 * z)) ** 1.25), toe = 9.8 * z;
          if (a < -2.9 * z || a > toe || b < top || b > H - 0.01) return 0;
          if (a > toe - 2.5 && b < H - 1 - (toe - a) * 0.9) return 0;                          // the point
          if (a < -2.9 * z + 1 && b < -0.4 * z) return 0;                                        // the heel's notch
          const dt = b - top, ds = H - b;
          for (const la of [3.3, 5.6]) { const x0 = la * z + (b - top) * 0.35; if (a > x0 && a < x0 + 1 && ds >= 1) return ix(Rm, 1); }
          if (ds < 1) return ix(Rm, far ? 0 : 1);                                                // the sole
          return ix(Rm, dt < 1 ? 5 : dt < 2.2 && a < 7 * z ? 4 : a < -1 * z ? 1 : a > 7.6 * z ? 4 : 3); }); }
      if (!far) rimTop(L, ML);
    }

    // ---- the trunk, in its own space: u up the spine from the hip (0) to the neck (18), v forward
    const cw = D.chest || 1;
    const BK = (u) => (u < 1 ? -6.1 : u < 4.8 ? lerp(-6.1, -5.0, (u - 1) / 3.8) : u < 8 ? -4.9 : u < 14.6 ? lerp(-4.9, -7.0, ((u - 8) / 6.6) ** 0.8) : lerp(-7.0, -3.9, (u - 14.6) / 3.6));
    const FR = (u) => (u < 1 ? 6.0 : u < 4.8 ? lerp(6.0, 5.0, (u - 1) / 3.8) : u < 8 ? lerp(5.0, 5.2, (u - 4.8) / 3.2) : u < 12 ? lerp(5.2, 7.9, Math.sin(((u - 8) / 4) * Math.PI / 2)) : u < 15.8 ? lerp(7.9, 5.6, ((u - 12) / 3.8) ** 1.3) : lerp(5.6, 3.6, (u - 15.8) / 2.4));
    // what he wears over the breast: a tabard (the side plate shows behind its edge), a studded brigandine, a
    // quilted jack. Cloth takes the same planes as the plate under it: the front to the light, the side, the back
    const CT = D.coat, CR = CT && CT.ramp, ct = CR ? CR.length - 1 : 0, wv0 = z * cw;
    function coat(u, v, df, db, low) {
      if (u >= 15.9) return 0;
      const tab = CT.k === 'tabard', edge = tab ? -2.4 - (u - 6.3) * 0.1 : -99; if (v < edge) return 0;
      if (tab && v < edge + 0.9 / wv0) return CR[0];
      const keel = 3.3 + (u - 12) * 0.12;
      if (!low) {
        if (CT.device === 'bell') { const bw = u > 14.2 ? 0 : u > 11.4 ? 0.6 + (14.2 - u) * 0.5 : u > 10.6 ? 2.4 : 0; if (bw && Math.abs(v - 2.2) < bw) return ix(TR, v > 2.7 ? 5 : u < 11.4 ? 3 : 4); if (u > 9.7 && u < 10.6 && Math.abs(v - 2.2) < 0.7) return ix(TR, 4); }
        if (CT.device === 'cross') { if (Math.abs(v - 2.4) < 0.85 && u > 8.8 && u < 15) return ix(TR, v > 2.4 ? 5 : 4); if (Math.abs(u - 12.6) < 0.8 && Math.abs(v - 2.4) < 2.7) return ix(TR, 4); }
        if (CT.device === 'pale' && Math.abs(v - 2.4) < 1.15) return ix(TR, v > 2.4 ? 5 : 3);
      }
      if (CT.k === 'brig') { const su = ((u + 20) % 2.3) * (g.bt / 18), sv = ((v + 20) % 2.5) * wv0; if (su < 1.2 && sv < 1.2 && db > 1.5 && df > 1.2) return ix(TR, v > 0 ? 6 : 4); }
      if (CT.k === 'quilt') { const a = ((u * 0.95 + v + 40) % 2.7) * (g.bt / 18), b = ((u * 0.95 - v + 40) % 2.7) * (g.bt / 18); if ((a < 1 || b < 1) && db > 1) return CR[1]; }
      if (CT.k === 'jack') { if (Math.abs(v - keel) < 0.55 / wv0 + 0.02) return CR[0]; if (CT.studs && Math.abs(v - keel - 1.1) < 0.6 / wv0 && ((u + 20) % 2.2) * (g.bt / 18) < 1.2) return ix(seven(CT.studs), 5); }
      if (df < 1) return CR[ct - 1];
      if (db < 1) return CR[0];
      if (v > keel) return CR[u > 11.4 && u < 14.6 && df < 3.4 ? ct : ct - 1];
      if (db < 2.8 * z) return CR[1];
      return CR[v > keel - 2.6 ? ct - 2 : 1];
    }
    function chest(L) {
      const c0 = T(g.mdl), ext = 18 * z + 4, wv = z * cw, O0 = T([0, 0]);
      L.fill(Math.floor(c0[0] - ext), Math.floor(c0[1] - ext), Math.ceil(c0[0] + ext), Math.ceil(c0[1] + ext), (x, y) => {
        const q = sub([x + 0.5, y + 0.5], O0), d0 = sub(q, g.hip); let u = dot2(d0, g.u1), v = dot2(d0, g.f1); const bt = g.bt;
        if (u > bt / 2) { const d1 = sub(q, g.mdl); u = bt / 2 + dot2(d1, g.u2); v = dot2(d1, g.f2); }
        if (u < -1.2 * z || u > bt + 1.2 * z) return 0; const up = u; u *= 18 / bt; v /= wv;
        const bk = BK(u), fr = FR(u); if (v < bk || v > fr) return 0;
        const df = (fr - v) * wv, db = (v - bk) * wv, upx = bt / 18;       // px from the front and the back edge; px per unit of u
        // a jack or a brigandine runs on below the belt as a short skirt of its own stuff
        if (u < 4.9 && CT && CT.k !== 'tabard') { if (u < 0.4) return CR[0]; const c = coat(u + 3, v, df, db, 1); return c || CR[1]; }
        // the faulds: three lames, each closing under the one above, its roll lit, a gilt hem on the last
        if (u < 4.9) {
          const fl = (4.9 - u) / 1.9, k = fl % 1, i = Math.floor(fl);
          if (u < -0.2) return ix(TR, df < 3 ? 5 : db < 2 ? 2 : 4);
          if (k < 0.2) return ix(M, db < 1.2 ? 0 : 1);
          if (k > 0.72 && df < 6 * z) return ix(M, df < 1 ? 4 : df < 3.4 ? 5 : 4);
          if (i === 0 && df > 2.2 && df < 4.6 && k > 0.36 && k < 0.62) return ix(M, 6);     // a rivet (two pixels: never a lone speck)
          return ix(M, df < 1 ? 4 : db < 1 ? 2 : db < 2.6 * z ? 1 : df < 4 * z ? 3 : 2);
        }
        // the sword belt, slung a little to the front, and its buckle
        if (u < 6.3) { if (v > 1.6 && v < 3.9) return ix(TR, u > 5.6 ? 5 : 3); return ix(PH.leather, db < 1.2 ? 1 : u > 5.8 ? 4 : df < 2 ? 3 : 2); }
        if (D.breast) { const c = D.breast({ u, v, df, db, x, y, p, keel: 3.3 + (u - 12) * 0.12, M, TR }); if (c !== undefined && c !== null) return c; }   // a kind's own breast (u 6.3 the belt .. 18 the neck, v forward; undefined = the plate's)
        if (CT) { const c = coat(u, v, df, db, 0); if (c) return c; }
        // the plackart: the lower plate, its upper edge arched to a point at the front and edged in gilt
        const pk = 8.6 + Math.max(0, v) * 0.34;
        if (u < pk) { if (u > pk - 0.75) return ix(TR, df < 3 ? 5 : db < 3 ? 2 : 4); return ix(M, df < 1 ? 4 : df < 2.2 ? 5 : db < 1 ? 2 : db < 2.4 * z ? 1 : 3); }
        if (u < pk + 0.6) return ix(M, 1);
        // the gorget and the roped neckline
        if (u > 16.7) return ix(M, db < 1.5 ? 0 : u > 17.5 ? (df < 2 ? 3 : 1) : df < 1 ? 4 : df < 2.5 ? 3 : 2);
        if (u > 15.9) return ix(TR, ((x + 2 * y) & 3) < 2 ? 5 : 3);
        // the breast: a globe. Its keel runs down the front; ahead of it the plate faces the light, behind it the side
        // falls away to the core shadow and the bounce at the back
        const keel = 3.3 + (u - 12) * 0.12;
        if (Math.abs(v - keel) < 0.5 / wv + 0.01) return ix(M, u > 10.4 && u < 15 ? 6 : 5);
        if (v > keel) { if (df < 1) return ix(M, 4); if (u > 12 && u < 14.9 && df < 3.2) return ix(M, df < 2.1 ? 6 : 5); return ix(M, u < 10.2 ? 3 : 4); }
        if (db < 1) return ix(M, 2);
        if (db < 2.8 * z) return ix(M, 1);
        if (u > 14.2) return ix(M, 4);                                       // the shoulder's top plane
        return ix(M, v > keel - 2.4 ? 3 : 2);
      });
    }

    // ---- an arm: rerebrace, couter, vambrace, the gauntlet, and over the shoulder the pauldron
    function arm(L, a, far) {
      if (!a) return; const Rm = far ? far1(M) : M, sh = T(a.sh), el = T(a.el), hd = T(a.hand), uf = unit(el, hd), ua = unit(sh, el);
      const lf = (u) => { const n0 = perp(u); return dot2(n0, L2) >= 0 ? n0 : neg(n0); };
      plate(L, Rm, sh, el, lf(ua), () => [3.1 * z, -3.1 * z], { far, a0: -1, a1: 0.8, lit: true, marks: D.mailArm ? (t0, t, dl, dd, s) => (dl < 1 ? 4 : dd < 1.2 ? 1 : ((Math.floor(t0 / 2) + Math.floor((s + 60) / 2)) & 1) ? 3 : 2) : (t0, t, dl, dd) => (Math.abs(t0 - 4.4 * z) < 0.5 ? (dl < 1.2 ? 3 : 1) : null) });
      // the vambrace, closing to the wrist, then the gauntlet's flared cuff
      const wr = add(hd, uf, -2.4 * z);
      plate(L, Rm, el, wr, lf(uf), (t) => [lerp(3.0, 2.5, t) * z, -lerp(3.0, 2.5, t) * z], { far, a0: -0.8, a1: 0.5, lit: true, spec: (t) => t > 0.25 && t < 0.8 });
      { const n = lf(uf);
        local(L, wr, uf, n, 9 * z, (t, s) => {
          if (t < -1.4 * z || t > 5.4 * z) return 0;
          if (t < 1.4 * z) { const hw = (2.5 + (t + 1.4 * z) / (2.8 * z) * 1.2) * z; if (Math.abs(s) > hw) return 0; if (t > 0.6 * z) return far ? ix(TR, 2) : ix(TR, s > 0 ? 5 : 3); if (t < -0.7 * z) return ix(Rm, 1); return ix(Rm, s > hw - 1 ? 4 : s > 0 ? 5 : s < 1 - hw ? 2 : 3); }
          const shape = p[far ? 'hf' : 'hn'] === 'open' ? 1 : 0, hw = shape ? 2.2 * z : 3.0 * z, ln = shape ? 5.4 * z : 4.6 * z;
          if (t > ln || Math.abs(s) > hw || (t > ln - 1.2 && Math.abs(s) > hw - 1.2)) return 0;
          if (t < 1.4 * z + 1) return ix(Rm, 1);                                                          // the wrist's dark lip
          if (shape) return ix(Rm, s > hw - 1 ? 5 : s > -0.5 ? 4 : 2);
          if (t > 2.9 * z && t < 2.9 * z + 1.2) return ix(Rm, s > 0 ? 6 : 4);                              // the knuckle ridge
          if (t > 2.9 * z + 1.2 && Math.abs((s + hw) % (1.5 * z) - 0.5) < 0.4) return ix(Rm, 1);           // the fingers
          return ix(Rm, s > hw - 1 ? 4 : s > 0 ? 3 : s < 1 - hw ? 1 : 2); }); }
      // the couter: a cop on the point of the elbow and its fan toward the crook
      { const kk = sub(uf, ua), out = len(kk) > 0.25 ? unit([0, 0], neg(kk)) : perp(ua), c = add(el, out, 0.9 * z), r = 2.6 * z;
        local(L, add(el, out, -0.6 * z), out, perp(out), 7 * z, (a2, b) => { const rr = Math.hypot(a2 / (3.9 * z), b / (3.3 * z)); if (rr > 1 || a2 > 0.5 * z) return 0; return ix(Rm, rr > 0.76 ? 1 : 3); });
        const cu = unit([0, 0], add(ua, uf)), cn0 = perp(cu), cn = dot2(cn0, L2) >= 0 ? cn0 : neg(cn0);
        L.fill(Math.floor(c[0] - r - 2), Math.floor(c[1] - r - 2), Math.ceil(c[0] + r + 2), Math.ceil(c[1] + r + 2), (x, y) => { const d = sub([x + 0.5, y + 0.5], c), tn = cop(dot2(d, cu) / (r * 1.15), dot2(d, cn) / r, far); return tn < 0 ? 0 : ix(Rm, tn); }); }
      pauldron(L, a, far);
      if (!far) rimTop(L, M);
    }
    // the pauldron: a great domed cop, two lames closing down the arm under it, a gilt border and a row of rivets. It
    // is carried half by the arm and half by the trunk, so it neither sticks to a raised arm nor leaves the shoulder.
    function pauldron(L, a, far) {
      const Rm = far ? far1(M) : M, zz = z * PD.s * (far ? 0.8 : 1) * (p.pz || 1), sh = T(a.sh), ua = unit(a.sh, a.el);
      const ax = unit([0, 0], add(ua, [-g.u2[0] * 1.2, -g.u2[1] * 1.2])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : neg(n0), c = add(add(sh, ax, -1.4 * zz), n, far ? 0 : -0.6 * zz);
      const RX = 5.6 * zz, RY = 6.6 * zz, LAMES = PD.s < 0.75 ? [[1.6, 4.4, 6.0]] : [[1.6, 4.6, 6.2], [4.1, 7.0, 5.5]];
      const hd = sub(T(helm.q), c), ns = dot2(hd, n) >= 0 ? 1 : -1, CM = seven(CL || M);                     // which side of it the neck is on
      local(L, c, ax, n, 14 * zz, (A0, B0, X, Y) => {
        const aa = A0 / zz, b = B0 / zz, e = (aa / 5.6) ** 2 + (b / 6.6) ** 2;
        if (PD.k === 'lames') {                                                                                // a spaulder: four lames closing down the arm, each a flat lit top, a body, a hard dark lower edge
          const LM = [[-3.8, -0.2, 5.0], [-0.6, 2.2, 5.7], [1.8, 4.4, 5.2], [4.0, 6.4, 4.3]];   // (the top lame the tallest; each lower one a tone down)
          for (let i = LM.length - 1; i >= 0; i--) { const [a0, a1, hw] = LM[i]; if (aa < a0 || aa >= a1 || Math.abs(b) > hw - Math.max(0, a0 + 1.2 - aa) * (i ? 0.5 : 1.6)) continue;
            if (aa > a1 - 0.85) return i === LM.length - 1 ? (far ? ix(TR, 2) : ix(TR, b > 0.5 ? 5 : 3)) : ix(Rm, 1);
            if (aa < a0 + 1) return ix(Rm, far ? 4 : i === 0 ? (b > -1.5 ? 6 : 5) : b > 0.5 ? 5 - Math.min(1, i - 1) : 4 - Math.min(1, i - 1));
            if (!far && i === 1 && Math.abs(b - 2.6) < 0.7 && Math.abs(aa - 0.6) < 0.7) return ix(Rm, 6);                       // a rivet
            return ix(Rm, (b > hw - 1.5 ? 4 : b > 0 ? (far ? 3 : 4) : b < 1.4 - hw ? 2 : 3) - (far ? 0 : Math.min(1, Math.max(0, i - 1)))); }
          return 0;
        }
        if (PD.k === 'mantle') {                                                                               // a wool cape over the shoulder, its hem cut in tongues
          const e2 = (aa / 7.6) ** 2 + (b / 7) ** 2; if (e2 > 1 || aa > 5.6 - (Math.abs((b + 20) % 3.2 - 1.6) < 0.8 ? 1.3 : 0)) return 0;
          const v2 = ((X + 0.5 - c[0]) * L2[0] + (Y + 0.5 - c[1]) * L2[1]) / (7 * zz); return ix(CM, (far ? (v2 > 0.2 ? 3 : 2) : aa > 4.2 ? 2 : v2 > 0.55 ? 5 : v2 > 0.1 ? 4 : v2 > -0.4 ? 3 : 2) - (D.dark || 0) * 1.4);
        }
        if (PD.k === 'haute' && !far) {                                                                        // an upright flange off the crown to guard the neck
          const bs = b * ns, top = -9.2 + Math.abs(bs - 3.2) * 0.9; if (bs > 0.8 && bs < 5.8 && aa > top && aa < -2.2 && e > 0.7) return aa < top + 0.9 ? ix(TR, 5) : bs > 4.8 ? ix(Rm, 2) : ix(Rm, bs < 2 ? 5 : aa < -6 ? 4 : 3);
        }
        if (PD.k === 'spike') {                                                                                // three spikes off the crown
          for (const b0 of [-3.4, 0.2, 3.8]) { const r = -aa - 4.4 + Math.abs(b0) * 0.25, w = Math.abs(b - b0 * (1 + Math.max(0, r) * 0.05)); if (r > 0 && r < 5.4 && w < (5.4 - r) * 0.3 + 0.25 && e > 0.8) return ix(Rm, far ? 3 : r > 3.6 ? 6 : b > b0 ? 5 : 3); }
        }
        if (e <= 1 && aa < 2.4) {
          if (e > 0.78 && aa > -3.2) return far ? ix(TR, 2) : ix(TR, b > 1 ? 5 : b > -3 ? 4 : 2);          // the gilt rim
          return ix(Rm, ball((X + 0.5 - c[0]) / RY, (Y + 0.5 - c[1]) / RY, far));
        }
        for (let i = LAMES.length - 1; i >= 0; i--) {
          const [a0, a1, hw] = LAMES[i]; if (aa < a0 || aa >= a1 || Math.abs(b) > hw - (aa - a0) * 0.22) continue;
          if (aa < a0 + 0.7) return ix(Rm, 1);
          if (i === LAMES.length - 1 && aa > a1 - 0.8) return far ? ix(TR, 2) : ix(TR, b > 0.5 ? 5 : 3);
          if (aa > a1 - 0.85 && b > -1) return ix(Rm, far ? 3 : 5);
          return ix(Rm, b > hw - 1.4 ? 4 : b > 0.4 ? (far ? 3 : 4) : b > -hw * 0.45 ? 3 : b < 1.2 - hw ? 2 : 1);
        }
        return 0;
      });
    }

    // ---- the helm on its gorget: the plume first (it springs from behind the crown), then the grid
    // (a helm drawn last, over the arms, sits in FRONT of them: right at the carry, wrong once the fists go up past it.
    // With either fist above the gorget the helm takes its own place again and the arms come over it)
    const armsUp = D.headLast && (g.armN.hand[1] < g.neck[1] - 2 || (g.armF && g.armF.hand[1] < g.neck[1] - 2));
    function head(L, q) { if (!HG0) { if (D.plume && sim.plume) feather(L, sim.plume, D.plume); return false; } if (D.headLast && !armsUp) return; headDraw(L); }
    function headDraw(L) {
      const H = HV[hkey], im = helmImg(hkey, p.eye || 0), o = T([helm.x, helm.y]), x = o[0] + HG.at[0] - H.at[0], y = o[1];
      if (D.plume && sim.plume) feather(L, sim.plume, D.plume);
      L.blit(im, x, y);
    }
    // the helm off its gorget: it keeps its plume, fallen along the floor behind it
    function loose(L, q, key, eye) {
      const im = helmImg('level', eye ?? 4), x0 = Math.round(q[0] - im.w / 2), y0 = Math.round(q[1] - im.h + 1);
      if (D.plume && !D.plume.soft) { const o = D.plume, seg = o.seg * z, root = [x0 + HG.mt[0] + 0.5, y0 + HG.mt[1] + 0.5], fl = F.oy - 1.5, pts = [root]; let a = -2.4;
        for (let i = 1; i < o.n; i++) { const pq = pts[i - 1], nx = pq[0] + Math.cos(a) * seg, ny = Math.min(fl, pq[1] + Math.sin(a) * seg); pts.push([nx, ny]); a += 0.42; if (ny >= fl) a = Math.PI; }
        featherF(L, pts, o); }
      L.blit(im, x0, y0);
    }

    // ---- cloth: painted along the chains the simulation left in the pose (frame space is T of the world points)
    // a feather plume: a tapered spray along its chain, lit along its upper edge, dark barbs under it
    function feather(L, pts, o) { featherF(L, pts.map((q) => T(q)), o); }
    function featherF(L, P2, o) {
      const Rm = o.ramp, n = P2.length;
      for (let i = 0; i + 1 < n; i++) {
        const a = P2[i], b = P2[i + 1], t0 = i / (n - 1), t1 = (i + 1) / (n - 1), w = (t) => { const k = t * (o.w.length - 1), j = Math.min(o.w.length - 2, Math.floor(k)); return lerp(o.w[j], o.w[j + 1], k - j) * z; };
        const u = unit(a, b), nn = perp(u), up = nn[1] < 0 ? nn : neg(nn), l = len(sub(b, a));
        local(L, a, u, up, l + 6 * z, (t, s) => {
          if (t < -0.5 || t > l + 0.5) return 0; const tt = lerp(t0, t1, clamp(t / l)), hw = w(tt); if (s > hw || s < -hw * 0.8) return 0;
          const dl = hw - s; if (dl < 1.1) return ix(Rm, tt > 0.25 ? 4 : 3);
          if (s < -hw * 0.8 + 1.1) return ix(Rm, 0);
          if (dl < 2.4) return ix(Rm, 3);
          return ix(Rm, s < -hw * 0.2 ? 1 : 2); });
      }
    }
    // a hanging cloth along its chain, w wide at its head and foot: folds run down it as hard bands (a fold's lit
    // side, its body, its shadow), a hem in the trim's tones
    function cloth(L, pts, o, side = 1) {
      const Rm = o.ramp, P2 = pts.map((q) => T(q)), n = P2.length; let acc = 0; const tot = P2.reduce((s2, q, i) => (i ? s2 + len(sub(q, P2[i - 1])) : 0), 0) || 1;
      for (let i = 0; i + 1 < n; i++) {
        const a = P2[i], b = P2[i + 1], l = len(sub(b, a)), u = unit(a, b), nn = perp(u), fr = nn[0] * side >= 0 ? nn : neg(nn), a0 = acc; acc += l;
        local(L, a, u, fr, l + 3, (t, s) => {
          if (t < -0.6 || t > l + 0.6) return 0; const tt = (a0 + clamp(t, 0, l)) / tot, hw = lerp(o.w0 ?? o.w * 0.8, o.w, tt) * z / 2; if (Math.abs(s) > hw) return 0;
          const k = (s + hw) / (2 * hw), top = Rm.length - 1, px1 = 1 / (2 * hw), end = 1 - (o.scallop ?? 0.05) * (0.5 - 0.5 * Math.cos(k * Math.PI * 5));
          if (tt > end) return 0;                                                                // the hem, cut in three shallow scallops
          if (o.torn && tt > 0.7 && (k * 4.3 + 0.35) % 1 < (tt - 0.7) * 2.6) return 0;            // rents up from the hem
          if (o.hem && tt > end - 2.2 / tot) return ix(seven(o.hem), s > 0 ? 5 : 3);
          if (!o.hem && tt > end - 1.3 / tot) return ix(Rm, 0);
          if (s > hw - 1.1) return ix(Rm, tt < 0.12 ? top - 2 : top - 1);                       // the lit front edge
          if (s < 1.1 - hw) return ix(Rm, 0);
          if (tt < 0.1) return ix(Rm, k > 0.5 ? top - 2 : 1);                                  // gathered where it is pinned
          if (tt < 0.62 && Math.abs(k - (0.9 - tt * 1.05)) < 0.75 * px1) return ix(Rm, 0);       // one fold pulled taut from the pin, running down and back
          // folds of unequal width, opening a little toward the hem: a deep valley, a broad lit fold, a narrow dark one, a mid, a last lit one
          const kk = 0.5 + (k - 0.5) * (1.12 - tt * 0.16);
          return ix(Rm, kk < 0.13 ? 1 : kk < 0.3 ? 2 : kk < 0.38 ? 0 : kk < 0.61 ? top - 1 : kk < 0.68 ? 1 : kk < 0.84 ? 2 : top - 1); });
      }
    }

    // kneeling or down, what hangs from the belt lies where the simulation laid it (it meets the floor); a design may
    // ask that it is not drawn then (D.lowHide: a man who kneels to shoot)
    const low = D.lowHide && -g.hip[1] < 19 * z;
    function back() {
      if (D.cape && sim.cape && !p.noCloak) part((L) => cloth(L, sim.cape, { folds: 2, line: 1, ...D.cape }, -1), CL[0]);
      if (D.tail && sim.tail && !low && !flat) part((L) => cloth(L, sim.tail, D.tail, -1), CL[0]);
    }
    function chestAll(L) {
      chest(L);
    }
    // the tabard's front, over the thighs: laid after the trunk by the rig's `after`
    function after() { if (D.headLast && !armsUp && !p.helmOff) F.part((L) => headDraw(L), { sep: CL ? CL[0] : M[0] }); }
    function skirt() { if (!flat && !low && D.tabard && sim.tabard) part((L) => cloth(L, sim.tabard, D.tabard, 1), CL[0]); }

    return { own: true, cloth: false, back, leg, chest: (L) => { chestAll(L); }, head, headNow: HG0 ? headDraw : undefined, arm, loose: HG0 ? loose : undefined, part: (fn) => F.part(fn, { sep: INK }), skirt, after, neck: T(g.neck), near: T(g.armN.sh) };
  };
}

// what a kind spreads into its plateRig({...}): armiger('axeknight') for a design in the table above, or
// armiger({ id: 'rimeglaive', Z: 1.1, M: ..., ... }) for a design kept in the kind's own file. A design:
//   id, Z (how much taller than his clips were keyed; 1 leaves him his size), M (the metal: 5 to 7 master tones, dark to
//   light), trim, cloth, legLift (1: black steel below the waist a step up), far (how many steps the far limbs drop: 1), chest (girth), hf (the helm's reach forward of
//   the neck, px), pauld { k: 'dome' | 'lames' | 'haute' | 'spike' | 'mantle', s: size }, coat { k: 'tabard' | 'brig' |
//   'quilt' | 'jack', ramp, device, studs }, mailArm, softLeg (a ramp: hose or hide on the thigh), helm (a name in HELMS)
//   or helmGrid { at, mt, g: [...] } (0-6 metal, g h i j trim, k void, c e E the oath-light, a-f cloth) or neither (he keeps
//   the helm his rig draws), headLast, breast(q) (his own breast over the plate's), and what hangs on him, simulated
//   (tools/art/foes/_drape.mjs): plume { ramp, n, seg, w: [..], rake, soft }, cape { ramp, len, w, n, torn },
//   tabard { ramp, len, w, hem }, tail { ramp, len, w, hem }; drop: the rig hooks of his that the skin replaces
//   ('back', 'skirt', 'over', 'crest', 'front').
export function armiger(idOrDesign) {
  const D = typeof idOrDesign === 'string' ? DESIGN[idOrDesign] : idOrDesign, id = typeof idOrDesign === 'string' ? idOrDesign : D.id;
  if (!D) throw new Error('no armiger design for ' + idOrDesign); if (typeof idOrDesign !== 'string') DESIGN[id] = D;
  D.helmGrid = D.helmGrid || HELMS[D.helm] || null; if (!D.helmGrid && D.hf === undefined) D.hf = 0;
  return { Z: D.Z || 1, M: D.M, drop: D.drop || [], hardSmear: D.hardSmear ?? true, skin: armigerSkin(D), sim: (an, name, R) => drape(an, name, R, id, D) };
}
// a kind's design with its helm resolved (for what draws him outside his own rig: the dismemberment sheets of
// tools/art/packs/carnage.mjs); null for a kind that is not in this harness or keeps its rig's own helm
export const designOf = (id) => { const D = DESIGN[id]; if (!D) return null; if (!D.helmGrid && D.helm) D.helmGrid = HELMS[D.helm]; return D.helmGrid ? D : null; };
export { CHAINS };
