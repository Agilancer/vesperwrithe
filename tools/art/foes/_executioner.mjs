// The Executioner Knight (kind `executioner`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs), in the
// armiger's harness (tools/art/foes/_armiger.mjs). The headsman, the broadest of the garrison: a hood of heavy crimson
// wool, its brow folded down over two slits with the light banked low in them, tied at the throat with a turn of hemp
// cord, its long point fallen back and hanging down behind him; steel spaulders, a hide jerkin strapped across the chest
// over black mail, a leather apron and torn coat-tails, black steel legs. He rests the heading axe's head on the floor
// before him: a dark haft as long as he is tall and a crescent as broad as his chest, bearded, pierced, engraved and
// stained. He hauls it along the flags behind him at a trot (drag); one chop from the full height of his arms that
// bites the floor (chop), and a long wrench to lever it free (wrench). The clips' timing and events are the old clips'
// to the tick (src/foes/knights.js); the two blows' boxes are drawn round the crescent and the blade.
import { armiger, TONES as AT } from './_armiger.mjs';
import { helmOf } from './_drape.mjs';
import { FOES_DEAD as DEAD, PHOBOS as PH } from '../palette.mjs';
import { plateRig, fanOf, drawFan, scaled, shear, grid, FG, ENV, GD, WD, O, SM, L2, VOID, bayer, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, on, blend, snapU, litSide, unit, dot2 } from './_plate.mjs';

const BK = FG.black, HD = FG.hide, WN = FG.wine, ST = FG.steel, AP = FG.apron, SN = ENV.stone, MT = FG.motley;
// breeches, bracers, gloves and boots: near-black leather (the apron's darkest browns over the steel's blacks), lit
// tan only along the edge the light finds (the shins, the boot fronts, the bracers' tops, the knuckles). rim 5: the lit
// edge is AP[3], the glint AP[4]; the far limbs a step darker
const LEA = [BK[0], BK[1], AP[0], AP[1], AP[2], AP[3], AP[4]];

// heavy boots, dark, a thick sole, a mid leather down the shaft's front and a crest of tan over the toe
const BOOTS = {
  flat: { at: [2, 1], g: ['.2344.....', '.2334455..', '.23333445.', '.011111110'] },
  tip: { at: [2, 1], g: ['.244.....', '.2344....', '.23345...', '.123345..', '..01234..', '....0111.'] },
  heel: { at: [2, 1], g: ['.244...45', '.2333345.', '.233334..', '.01111...'] },
};

// ---- the heading axe, in its own space from the near fist: a along the haft (+ toward the head), b across it (+ the
// edge side). A dark haft lit along one side, an iron shoe at the butt, iron langets up to the head and an iron cap over
// its end. The head is the whole of him: a crescent as broad as his chest, its toe rising past the end of the haft and
// its long beard swept down toward his hands; a burnished edge, a line engraved a finger in from it, a lozenge pierced
// through the cheek, and the old stain of its work gone dark along the beard.
const BUTT = 12, HEAD = 40, TOPA = 4, HS = 1.2, BLD = PH.blood;
export const AXE_HEAD = HEAD;
const eC = [-3.6, -8.6], eR = 19.8;                                            // the edge: an arc of this circle (in the blade's own units, HS px each)
const edgeB = (a) => eC[1] + Math.sqrt(Math.max(0, eR * eR - (a - eC[0]) ** 2));
const topA = (b) => 2.4 + (b - 1.3) * 0.62;                                   // the head's upper edge, out to the toe
const botA = (b) => -2.4 - 10.5 * clamp((b - 1.3) / 8) ** 1.6;               // the beard's inner sweep
// what the head is at (a, b) from its eye: 0 nothing, 1 the poll, 2 the eye round the haft, else the blade as
// [px in from the edge, a, b in its own units]
function headAt(a, b) {
  if (b < -3.4) return 0;
  if (b < -1.4) return Math.abs(a) < 1.8 ? 1 : 0;
  if (b < 1.6) return Math.abs(a) < 2.8 ? 2 : 0;
  const A = a / HS, B = b / HS, e = edgeB(A); if (B > e || A > topA(B) || A < botA(B)) return 0;
  if (Math.abs(A + 1.4) + Math.abs(B - 5.4) < 1.3) return 0;                    // the lozenge pierced through it
  return [(e - B) * HS, A, B];
}
// the lowest point of the head from its eye (screen: x, y down), for a haft along u with its edge toward n: where to
// hold it so its edge (or its toe) is on the floor, and where that touches
const headLow = (u, n) => { let m = [0, 0]; for (let a = -18; a <= 12; a += 0.5) for (let b = -3.4; b <= 15; b += 0.5) if (headAt(a, b)) { const y = a * u[1] + b * n[1]; if (y > m[1]) m = [a * u[0] + b * n[0], y]; } return m; };
function axe(L, h, u, p = {}) {
  // (p.edge -1: the head turned over in his fists, its edge to the other side: hauled behind him it rides on its toe)
  const n0 = p.lying && !p.upright ? [u[1], -u[0]] : perp(u), n = p.edge < 0 ? [-n0[0], -n0[1]] : n0, lit = litSide(n), dm = p.far ? 1 : 0;
  const W = (i) => WD[clamp(i - dm, 0, 5)], S = (i) => ST[clamp(i - dm, 0, 6)], K = (i) => BK[clamp(i - dm, 0, 6)];
  if (p.lying && p.flatAxe) return flatAxe(L, h, u, W, S, K);
  // the haft: two pixels, the lit side and the dark one; the iron shoe at the butt; the langets under the head. A head
  // bitten into the floor keeps its own angle (headW) while he levers the haft about it, so it stays on its pixels
  const stuck = p.headW !== undefined;
  bar(L, h, u, -BUTT, stuck ? HEAD - 2.5 : HEAD + TOPA, 0.95, (t, s) => {
    if (t < -BUTT + 2) return K(s > 0 ? 4 : 2);
    if (t > HEAD - 9) return K(s > 0 ? 4 : 2);
    return s > 0 ? W(3) : W(1);
  });
  const c = add(h, u, HEAD), uh = stuck ? snapU(dir(p.headW)) : u, nh = stuck ? perp(uh) : n, lt = stuck ? litSide(nh) : lit;
  local(L, c, uh, nh, 26, (a, b) => {
    const q = headAt(a, b); if (!q) return 0;
    if (q === 1) return K(b < -2.6 ? 2 : 3);                                       // the poll behind the eye
    if (q === 2) return K(Math.abs(a) > 2 ? 2 : 3);                                // the eye round the haft
    const [de, A, B] = q;
    if (de < 1) return S(6);                                                       // the burnished edge
    if (de < 2.5) return A < -4.4 ? BLD[A < -9.4 ? 1 : 2] : S(5);                  // the band behind it, stained dark along the beard
    if ((Math.abs(a - 0.8) < 0.7 || Math.abs(a + 1.4) < 0.7) && b > 2.4 && b < 3.4) return Math.abs(a - 0.8) < 0.7 ? S(5) : S(1);   // two rivets
    if (b < 3) return S(2);
    if (de >= 4.6 && de < 5.6) return S(2);                                        // the engraved line
    if (topA(B) - A < 0.9) return lt > 0 ? S(4) : S(2);
    if (A - botA(B) < 0.9) return lt > 0 ? S(2) : S(4);
    return S(A * lt > 1.5 ? 4 : A * lt < -5 ? 2 : 3);                              // the flat: lit toward the light
  });
}

// his near fist, a heavy glove closed round the haft (4 x 4, the haft passing through it): knuckles lit on top and
// toward the front, the heel of the hand in shadow
const FIST = ['.456', '3455', '2344', '.233'];
// face down, his boots stand on their toes at the end of him, heels up, the thick soles turned to you
const SOLE = ['.44345.', '42233455', '442334.', '422335.', '44234..', '4223...', '.11....'];
let FISTIM, SOLEIM;
function soles(L, T, g) {
  SOLEIM ||= RIG.G(SOLE);
  for (const lg of [g.legF, g.legN]) { const q = T(lg.ankle); L.blit(SOLEIM, Math.round(q[0] - 4), Math.round(q[1] - 4)); }
}
function fist(L, h) { FISTIM ||= RIG.G(FIST); L.blit(FISTIM, Math.round(h[0] - 2), Math.round(h[1] - 2)); }

// the axe lying on its flat on the floor, seen edge on: the haft, the eye standing up round it, the blade a thin bar of
// steel along the floor with its burnished edge toward you
function flatAxe(L, h, u, W, S, K) {
  bar(L, h, u, -BUTT, HEAD + TOPA, 0.95, (t, s) => (t < -BUTT + 2 || (t > HEAD - 9 && t < HEAD + TOPA - 0.5) ? K(s > 0 ? 4 : 2) : s > 0 ? W(3) : W(1)));
  const c = add(h, u, HEAD), up = [0, -1];
  local(L, c, u, up, 16, (a, b) => {
    const lo = -1.4;
    if (Math.abs(a) < 2.8 && b > lo && b < 2.4) return b > 1.4 ? K(4) : K(Math.abs(a) > 2 ? 2 : 3);           // the eye
    if (a > -15 && a < 7 && b > lo && b < 0.6) return b > -0.4 ? S(a > -10 && a < 4 ? 6 : 5) : S(3);            // the blade, edge on
    return 0;
  });
}

// the axe torn out of the floor throws up clods of it where it came out (at: where it bit, world px): three broken
// corners of a flag, each a cluster lit on top
function drawClods(L, at, T) {
  for (const [dx, h, w] of [[-5, 8, 3], [3, 13, 2], [9, 5, 2]]) {
    const q = T([at[0] + dx, at[1] - h]), x = Math.round(q[0]), y = Math.round(q[1]);
    for (let j = 0; j < 2; j++) for (let i = 0; i < w; i++) L.px(x + i, y + j, SN[j ? 3 : i ? 4 : 5]);
  }
}

// the near leg painted again over the rig's (same bones, same plates' outline), so it stands off the near-black far
// leg and a dark room: a mid leather down the front of the thigh and the shin, tan only as a one-pixel crest down the
// shin, a leather cop at the knee, and the boot laid back over the shin's foot
const limbFront = (a, m, b, fb) => { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); };
const BOOTIM = {};
function nearLeg(L, T, lg) {
  const wd = WIDE, hip = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = limbFront(lg.root, lg.knee, lg.ankle, [1, 0]);
  const body = (dl, dd) => (dd < 1 ? 1 : dd < 2.1 ? 2 : 3);
  RIG.piece(L, hip, kn, fr, (t) => [lerp(3.1, 2.4, t) * wd, (-lerp(3.5, 2.5, t) - Math.sin(t * Math.PI) * 0.5) * wd], { a0: -1.5,
    extra: (a, b, t, dl, dd, l) => (a > l - 2.4 && a < l - 1.4 ? (dl < 1 ? 4 : 1) : dl < 2 ? 4 : body(dl, dd)) });
  RIG.piece(L, kn, an, fr, (t) => [lerp(2.7, 1.9, t) * wd, -(lerp(2.5, 1.9, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.6) * wd], { a1: 0.9,
    extra: (a, b, t, dl, dd, l) => (a < 1.2 ? (dl < 1.5 ? 4 : 1) : a > l - 0.4 ? 1 : dl < 1 ? 5 : dl < 2.6 ? 4 : body(dl, dd)) });
  { // the cop over the knee: dark leather, its crown in the mid step, one glint of tan
    const ut = unit(hip, kn), us = unit(kn, an), ax = unit([0, 0], add(ut, us)), n0 = perp(ax), n = dot2(n0, fr) >= 0 ? n0 : [-n0[0], -n0[1]], lf = dot2(n, L2) > -0.2 ? 1 : -1;
    local(L, add(kn, n, 0.9 * wd), ax, n, 5, (a, b) => {
      const e = (a / (2.8 * wd)) ** 2 + (b / (2.1 * wd)) ** 2; if (e > 1) return 0;
      const v = -a / (2.8 * wd) * 0.7 + (b / (2.1 * wd)) * lf * 0.7;
      return LEA[v > 0.45 && e < 0.3 ? 5 : v > 0 ? 4 : v > -0.6 ? 3 : 1];
    });
  }
  const key = lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', B = BOOTS[key]; BOOTIM[key] ||= RIG.G(B.g);
  L.blit(BOOTIM[key], Math.round(an[0] - B.at[0]), Math.round(an[1] - B.at[1]));
}

const K0 = 1.06, WIDE = 1.16, CHEST = 1.34, BELT = [4.2, 7], HIP = 31.5;
let RIG;
// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'executioner', drop: ['skirt'], Z: 1.42, M: AT.FG.black, legLift: 1, trim: AT.FG.hide, cloth: AT.FG.motley, headLast: true, hf: 3, chest: 1.15, pauld: { k: 'lames', s: 1 },
  coat: { k: 'jack', ramp: AT.FG.hide.slice(0, 5) }, mailArm: true, softLeg: AT.PH.hose,
  // over the jerkin's breast: the hood's shadow under its hem, and a broad strap of black leather across the chest, an
  // iron buckle at its front
  breast: ({ u, df }) => (u > 15.9 ? undefined : u > 14.3 ? HD[df < 1 ? 3 : 2] : u > 10.9 && u < 12.6 ? (df > 0.9 && df < 3.6 && u > 11.2 && u < 12.3 ? ST[df < 2.2 ? 5 : 3] : AP[df < 1 ? 2 : 1]) : undefined),
  // the apron before him (straight-sided leather) and the coat's tail behind, cut narrow to its torn hem and a tone down
  tabard: { ramp: AT.FG.hide, len: 19, w: 9, w0: 9.5, n: 6, scallop: 0.1 },
  tail: { ramp: [AT.FG.hide[0], AT.FG.hide[0], AT.FG.hide[1], AT.FG.hide[2], AT.FG.hide[3], AT.FG.hide[4]], len: 24, w: 5, w0: 8.5, n: 7, torn: true },
  // the headsman's hood: heavy crimson wool, 15 wide. Its point has fallen back off the crown (the liripipe is hung from
  // `mt` and simulated); the cloth bunches in a fold over the brow and throws a band of shadow across the flat of the
  // face, and the two slits are cut in that shadow (k: the light in them is laid on by the glow hook, SLITPAL below, so it
  // can smoulder, flare and go out); two long folds run down the side from the point; it is tied in at the throat with
  // a turn of hemp cord, the end hanging, and flares onto the shoulders under it
  helmGrid: { at: [7, 13], mt: [3, 1], g: [
    '...abc.........',
    '..abccd........',
    '..abcccdd......',
    '..abccccdd.....',
    '.abbccbccdd....',
    '.abcccbcccddd..',
    '.abccbbccddddee',
    'aabccbccaaaaaa.',
    'aabccbcbakkakk.',
    'aabcbbccbbbbbb.',
    'aabcbcccccccdc.',
    '.abcbccccccddc.',
    '.aabbccbcccccb.',
    '..hjjhjjhjjhj..',
    '.abbcccbcchjb..',
    'abbccbcccddccb.',
    'aabbccbbcccbbaa'] } };
// the hood as the skin turns it (its rows slid: nodding, thrown back), and the light in its slits in the same grids: at
// rest a dim ash of it (p the corner of a slit, q its middle; eye 5 as he breathes), flaring to the oath's own cold
// fire on the wind-up and all through the drag (eye 1), failing (2, 3) and out (4, the bare slits)
const HOODG = ARMS.helmGrid, ASH = DEAD.boneAsh;
const slits = { ...HOODG, g: HOODG.g.map((r) => r.replace(/[^k]/g, '.').replace(/kk/g, 'pq')) };
const HOODV = { level: HOODG, nod: shear(HOODG, 0.2), back: shear(HOODG, -0.2) }, SLITV = { level: slits, nod: shear(slits, 0.2), back: shear(slits, -0.2) };
const SLITPAL = { 0: { p: ASH[2], q: ASH[3] }, 1: { p: O[3], q: O[4] }, 2: { q: ASH[2] }, 3: { q: ASH[1] }, 5: { p: ASH[3], q: ASH[3] } };   // (5: a breath of it, at rest)
const hoodKey = (p) => { const d = (p.ht || 0) + 0.4 * ((p.lean || 0) + (p.curl || 0)); return d > 9 ? 'nod' : d < -9 ? 'back' : 'level'; };
// where the skin sets the hood's grid in a pose (its corner, world px) and where its point is rooted; `raw`: a pose as
// keyed (the nudges of the head not yet grown)
const hoodAt = (g, p, Rg, raw) => {
  if (p.helm === 'flat') { const x = Math.round(g.neck[0] + 3 * Rg.Z), y = -FLATG.g.length; return { key: 'flat', x, y, mt: [x + FLATG.mt[0] + 0.5, y + FLATG.mt[1] + 0.5] }; }
  const S = p.helm === 'slump' ? SLUMP : null, key = S ? 'slump' : hoodKey(p), H = S || HOODV[key], hm = helmOf(g, Rg, ARMS, raw ? { ...p, hx: (p.hx || 0) * Rg.Z, hy: (p.hy || 0) * Rg.Z } : p, S || HOODG), dx = S ? 0 : HOODG.at[0] - H.at[0];
  return { key, x: hm.x + dx, y: hm.y, mt: [hm.x + dx + H.mt[0] + 0.5, hm.y + H.mt[1] + 0.5] }; };
// the hood with nothing in it: caved in onto its cord to half its height, the fold over the brow fallen across the dark
// slits; and lying on the flags beyond his shoulders, a flat fold of wool with the slits still cut in its upper side
const SLUMP = { at: [7, 6], mt: [3, 0], g: [
  '...abcc........',
  '.abbccddcdd....',
  'aabccbccddcdde.',
  'aabcbbcaaaaaaa.',
  'aabccbcbakkakk.',
  '.abbccbbbbbbb..',
  '..hjjhjjhjjhj..',
  '.abbcccbcchjb..',
  'abbccbcccddccb.'] };
const FLATG = { mt: [1, 2], g: [
  '..abcdddddd....',
  '.abccdcckkdde..',
  'aabccbcdcckkdd.',
  'abbccbccbbccdcb',
  '.aabbbbccbbbaa.'] };
const HOODPAL = { a: MT[0], b: MT[1], c: MT[2], d: MT[3], e: MT[4], f: MT[4], h: HD[2], j: HD[4], k: VOID }, FALLEN = {};
function fallenHood(F, { T, g, p, R: Rg }) {
  const h = hoodAt(g, p, Rg), o = T([h.x, h.y]);
  FALLEN[h.key] ||= grid((h.key === 'flat' ? FLATG : SLUMP).g, HOODPAL);
  F.part((L) => L.blit(FALLEN[h.key], o[0], o[1]), { sep: MT[0], sepAll: true });
}
// ---- the liripipe: the hood's long point, fallen back off the crown and hanging behind him. A chain of six points is
// hung from just behind the crown and carried through every clip tick by tick, as tools/art/foes/_drape.mjs carries his
// coat (gravity, drag against still air, a constant length, the floor; root motion and all; a loop run until it
// repeats): pose field lp, where each point stands from the root. It is drawn as one curve through them, 4 px of wool
// at the crown drawn out to a single pixel, lit along the side the light finds
const TAIL = 15.5;
const tailRoot = (g, p, Rg, raw) => { const h = hoodAt(g, p, Rg, raw), m = h.mt; return h.key === 'flat' || h.key === 'slump' ? [m[0] - 3, Math.min(-1.5, m[1] + 1.5)] : [m[0] - 8, m[1] + 3.5]; };
const r1 = (v) => Math.round(v * 10) / 10;
function hang(an, Rg) {
  const frames = an.frames, n = frames.length, Z = Rg.Z, m = 6, seg = (TAIL * Z) / (m - 1), G = 0.17, drag = 0.9, vm = 2.2;
  let x0 = 0; const key = frames.map((fr) => { const r = { at: tailRoot(Rg.solve(fr.p), fr.p, Rg, true), x0, dur: fr.dur }; x0 += (fr.adv || 0) * Z; return r; }), cycle = x0;
  const pos = Array.from({ length: m }, (_, i) => [key[0].at[0] - i * 0.4, key[0].at[1] + i * seg]), prev = pos.map((q) => [...q]);
  const step = (A) => {
    for (let i = 1; i < m; i++) { const q = pos[i], vx = clamp((q[0] - prev[i][0]) * drag, -vm, vm), vy = clamp((q[1] - prev[i][1]) * drag, -vm, vm); prev[i] = [q[0], q[1]]; q[0] += vx; q[1] += vy + G; }
    pos[0] = [A[0], A[1]];
    for (let it = 0; it < 4; it++) for (let i = 1; i < m; i++) { const a = pos[i - 1], b = pos[i], d = sub(b, a), l = len(d) || 0.001, k = (l - seg) / l; b[0] -= d[0] * k; b[1] -= d[1] * k; if (b[1] > -1) b[1] = -1;
      if (b[1] > A[1] - 1 && b[0] > A[0] + 2) b[0] = A[0] + 2; }   // (it lies down the back of the hood, never across its face)
  };
  for (let t = 0; t < 120; t++) step(key[0].at);
  const out = new Array(n), laps = an.loop ? 3 : 1;
  for (let lap = 0; lap < laps; lap++) {
    if (lap) for (let i = 0; i < m; i++) { pos[i][0] -= cycle; prev[i][0] -= cycle; }
    for (let i = 0; i < n; i++) {
      const a = key[i], b = an.loop ? key[(i + 1) % n] : key[Math.min(n - 1, i + 1)], bx = an.loop && i === n - 1 ? cycle : b.x0, at = Math.min(a.dur - 1, Math.floor(a.dur * 0.3));
      for (let t = 0; t < a.dur; t++) { const s = t / a.dur, A = [lerp(a.at[0] + a.x0, b.at[0] + bx, s), lerp(a.at[1], b.at[1], s)]; step(A); if (t === at && lap === laps - 1) out[i] = pos.slice(1).map((q) => [r1(q[0] - A[0]), r1(q[1] - A[1])]); }
    }
  }
  frames.forEach((fr, i) => { fr.p = { ...fr.p, lp: out[i] }; });
  return an;
}
// a smooth curve through points (Catmull-Rom), n steps a span
const through = (P, n = 6) => { const out = [], at = (i) => P[clamp(i, 0, P.length - 1)];
  for (let i = 0; i + 1 < P.length; i++) for (let j = 0; j < n; j++) { const t = j / n, a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
    out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - 3 * c[k] + d[k] - a[k]) * t * t * t))); }
  out.push(P[P.length - 1]); return out; };
function liripipe(L, { T, g, p, R: Rg }) {
  if (!p.lp) return;
  const A = tailRoot(g, p, Rg), top = hoodAt(g, p, Rg).mt, pts = through([top, [(top[0] + A[0]) / 2 - 0.5, (top[1] + A[1]) / 2 - 0.85], A, ...p.lp.map((d) => add0(A, d))], 4).map(T);
  let tot = 0; for (let i = 1; i < pts.length; i++) tot += len(sub(pts[i], pts[i - 1]));
  const u0 = tot - p.lp.reduce((s, d, i) => s + len(sub(d, i ? p.lp[i - 1] : [0, 0])), 0), wAt = (u) => lerp(4.2, 1, clamp((u - u0 * 0.5) / (tot - u0 * 0.5)));   // (its full 4 px over the crown, then drawn out evenly to the tip)
  scaled(1, () => { let acc = 0; const ws = pts.map((q, i) => { if (i) acc += len(sub(q, pts[i - 1])); return wAt(acc); });
    ribbon(L, pts, ws, (s, u, x, y, nx, ny) => { const w = wAt(u), k = nx * L2[0] + ny * L2[1], q = s * (Math.abs(k) < 0.15 ? Math.sign(nx || 1) : Math.sign(k));
      if (w < 1.8) return MT[3]; if (w < 2.8) return MT[q > 0 ? 3 : 2];
      return MT[q > 0.3 ? 3 : q < -0.4 ? 1 : 2]; }); });
}
const add0 = (a, b) => [a[0] + b[0], a[1] + b[1]];
const SLITIM = {};
function slitLight(L, { T, g, p, R: Rg }) {
  const e = p.eye || 0; if (p.helmOff || !SLITPAL[e]) return;   // (a fallen hood is dark)
  const h = hoodAt(g, p, Rg), o = T([h.x, h.y]); SLITIM[h.key + e] ||= grid(SLITV[h.key].g.map((r) => (SLITPAL[e].p ? r : r.replace(/p/g, '.'))), SLITPAL[e]); L.blit(SLITIM[h.key + e], o[0], o[1]);
}
const HARNESS = armiger(ARMS);
const R = RIG = plateRig({
  M: LEA, k: K0, B: { T: 20, TH: 14.6, SH: 14.2 }, wide: WIDE, chest: CHEST, armW: 1.04, mail: BK, pauldron: 0, helm: { ...HOODG, shear: 0.2, pal: HOODPAL }, sab: BOOTS, neck: 0.4, rim: 5,
  stand: { hip: [0, HIP], lean: 3, curl: 2, anT: [11.7, 37.3], w: 45, both: -9, fn: [8, 0, 0], ff: [-7, 0, 0], hn: 'none' },
  wlen: HEAD,
  springs: { sk: ['hip', 0.08, 0.2, 1.4, 0.6] },
  weapon: (L, h, u, p) => axe(L, h, u, p),
  // what the head leaves in the air (the two frames of the chop, the tearing free) goes behind him and his axe, so the
  // head is never lost in it; and the clods the floor gives up
  back: (L, { T, p }) => {
    if (p.fanB) scaled(1, () => drawFan(L, { ...p.fanB, hard: 1 }, T));   // (one hard two-tone crescent, the rig's own: 9 px at its widest, a pixel at both ends)
    if (p.clods) drawClods(L, p.clods, T);
  },
  // (the bare rig's own trunk and skirts, as he was first painted: the harness paints over both, `drop` above)
  // the jerkin: buff hide in three broad bands, lit down the front, a seam under the arm; the broad belt at the waist
  // with its iron buckle; under the belt the jerkin's skirts (the skirt hook)
  torso: ({ u, v, df, db }) => {
    if (u < BELT[0]) return 0;
    if (u < BELT[1]) {
      if (v > 1.4 && v < 3.6) { const r = u > BELT[0] + 0.8 && u < BELT[1] - 0.8 && v > 2 && v < 3; return r ? BK[1] : ST[u > BELT[1] - 1.2 ? 5 : v > 3 ? 4 : 3]; }   // the iron buckle
      return u < BELT[0] + 0.7 || db < 1 ? BK[0] : u > BELT[1] - 0.9 ? BK[3] : BK[1];
    }
    if (u > 16.3) return WN[0];
    if (db < 1) return HD[1];
    if (u < BELT[1] + 0.7) return HD[2];                                          // the shadow the belt casts
    if (Math.abs(v + 2.2) < 0.5 && u < 14.6) return HD[2];                        // the seam under the arm
    if (df < 1) return HD[4];
    if (df < 2.6 && u > 10.4 && u < 14.2) return HD[u > 11.4 && u < 13.4 && df > 1 ? 5 : 4];
    if (v < -2.6) return HD[2];
    return HD[3];
  },
  // under the jerkin: the mail shirt's hem in rows of links, and over it the jerkin's skirts to mid-thigh, split at
  // the front, swinging a beat behind the hips
  skirt: (L, { T, g, p }) => {
    nearLeg(L, T, g.legN);
    // it hangs straight down, or lies along his thighs when he is down on his face
    const dn = p.prone ? unit([0, 0], add(sub(g.legN.knee, g.legN.root), sub(g.legF.knee, g.legF.root))) : [0, 1];
    const sw = clamp(p.sk || 0, -6, 9), a = g.at(BELT[0] * RIG.B.T / 18 + 0.4, 0.2), ln = 15.5, jk = 7, b = add(a, [-sw * 0.6 + dn[0] * ln, dn[1] * ln]), m = add(a, [-sw * 0.2 + dn[0] * ln * 0.55, dn[1] * ln * 0.55]);
    ribbon(L, [T(a), T(m), T(b)], [15, 17.4, 21], (s, uu, x, y) => {
      // the mail below the hem, flaring out: rows of links that dip a pixel across the middle of his side as they go
      // round him, lit toward the front and going dark toward the back
      if (uu > jk) {
        if (uu > ln - 0.8) return (x % 3) ? BK[1] : 0;
        const yy = y + (Math.abs(s + 0.1) < 0.42 ? 1 : 0), bk = s > 0.6 ? 2 : s > 0.2 ? 1 : 0;
        if (yy & 1) return BK[bk ? 0 : 1];
        return (x + 2 * ((yy >> 1) & 1)) % 3 === 2 ? BK[bk > 1 ? 0 : 1] : BK[[s < -0.35 ? 5 : 4, 3, 2][bk]];
      }
      if (uu > jk - 1) return HD[1];
      if (Math.abs(s - 0.3) < 0.1 && uu > 2) return HD[1];                          // the split
      if (s > 0.62) return HD[1];
      if (s < -0.66) return HD[4];
      return HD[uu < 1.4 ? 2 : 3];
    }, { flat: true });
  },
  skirtSep: HD[0],
  // over the near arm: the hood's point (and the fallen hood, when he is down), and the fist on the haft
  front: (L, ctx) => {
    ctx.F.part((L1) => liripipe(L1, ctx), { sep: MT[0], sepAll: true });   // the hood's point, down his back (the hood itself is laid last, over its root)
    if (ctx.p.helmOff) fallenHood(ctx.F, ctx);
    if (ctx.p.prone && ctx.p.lean > 70) soles(L, ctx.T, ctx.g);
    if (ctx.p.hn === 'none' && ctx.p.wn !== null) fist(L, ctx.T(ctx.g.armN.hand));
  },
  // the light in the slits of the hood, laid on after the outline
  glow: (L, ctx) => slitLight(L, ctx),
  ...HARNESS,
  // the cloth the harness hangs on him is simulated by it (his coat); the hood's point by this file, after it
  sim: (an, name, Rg) => hang(HARNESS.sim(an, name, Rg), Rg),
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const ZX = R.Z;   // (he stands taller than the clips were keyed: what is measured from the solved hand grows with him)
const tip = (p) => add(solve(p).armN.hand, snapU(dir(p.w)), HEAD * ZX);
const TOPR = 7;   // the head's outer path: past the end of the haft, through the root of the toe
const tipE = (p) => add(solve(p).armN.hand, snapU(dir(p.w)), (HEAD + TOPR) * ZX);
// how high to hold the eye of the head so that its edge (edge -1: its toe, turned over) is just in the floor, the haft at w
const lowOf = (w, edge = 1) => { const u = snapU(dir(w)), n = perp(u); return headLow(u, edge < 0 ? [-n[0], -n[1]] : n); };
const restH = (w, edge = 1) => lowOf(w, edge)[1] - 0.5;
// the crescent the head leaves between two frames: the arc through where the top of the head was (ta) and where it is
// (tb), about the point of their bisector nearest c0 (his fists, his shoulder), so it starts and ends on the head's own
// path whatever his hands did between; d +1 over the top and forward, -1 the other way
const sweepOf = (ta, tb, c0, d = 1, sweep = 1.6) => { const m = [(ta[0] + tb[0]) / 2, (ta[1] + tb[1]) / 2], n = perp(unit(ta, tb)), c = add(m, n, dot2(sub(c0, m), n)); return fanOf(c, ta, tb, d, sweep, 0.5); };
// the same through three points of the head's path (where it was, where it passed, where it is): about their circumcentre
const arc3 = (ta, tm, tb, d = 1, sweep = 1.6) => { const ax = ta[0], ay = ta[1], bx = tm[0], by = tm[1], cx = tb[0], cy = tb[1], D = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  if (Math.abs(D) < 1) return sweepOf(ta, tb, tm, d, sweep);
  const c = [((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / D, ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / D];
  return fanOf(c, ta, tb, d, sweep, 0.5); };
// the near fist that puts the axe's head at q (feet-relative, y up) along the snapped angle w
const gripFor = (q, w) => { const u = snapU(dir(w)); return [q[0] - u[0] * HEAD, q[1] + u[1] * HEAD]; };

function anims() {
  // rest: the axe's head on the floor in front of him, on its edge, the haft in his near fist at the hip, the arm
  // hanging straight from the shoulder in its mail; the far arm hangs behind him. He breathes, and the light in the
  // slits comes and goes
  const REST = [40.5, restH(53)], rest = (dh = 0, o = {}) => P({ hip: [0, 31], lean: 7, curl: 0, anT: gripFor([REST[0], REST[1] + dh], 53), w: 53, both: undefined, af: [-4, 14], ...o });
  const idle = { loop: true, frames: [f(16, rest()), f(16, rest(0, { hy: -1, eye: 5 })), f(16, rest(0, { hy: -1, eye: 5, lean: 8 })), f(16, rest(0, { lean: 8 }))] };
  // walk: a heavy tread, each foot planted half the cycle; the head of the axe carried a hand off the floor ahead of
  // him, rising and dipping with his step, the skirts and the cape a beat behind
  const W = { adv: 2, x0: 9, n: 8, pl: 6, lift: [4.2, 3] };
  // (a planted foot stays on its pixel of the floor: it is set back by what he has gained; on the frame its heel peels
  // the ankle goes forward and up about the toe)
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < W.pl - 1 ? [W.x0 - W.adv * j, q[1], q[2]] : j === W.pl - 1 ? [q[0] + 2, q[1], q[2]] : q; };
  const bob = [-1, -1, 0, 0, -1, -1, 0, 0], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(8, P({
    hip: [0, HIP - 0.3 + bob[i]], lean: 9, curl: 0, tw: roll[i], fn: plant(i), ff: plant(i + 4), both: undefined, af: [-6 - roll[i] * 20, 14],
    anT: gripFor([REST[0] - 1 + roll[i] * 2, REST[1] + 3 + bob[(i + 7) % 8]], 53), w: 53, ht: bob[i] ? 2 : 0,
  }), { adv: 2 })) };
  // the chop: he dips and heaves the axe up off the floor; hangs it back over his hood at the full height of his arms,
  // his back arched, his weight on the rear leg and the front foot light (the long hold, the light flaring in the
  // slits); over the top in one stroke as the front foot goes out; and down into the floor a long pace in front of him,
  // his whole weight after it in a lunge, the rear heel torn up off the flags: the edge bitten in, the poll and the top
  // of the blade standing out of it (BITE: where it stays until it tears free)
  const BITE = [47, 3.5], STEP = [16, 0, 0], TOE = [-6.5, 3, 32];
  const BTOP = add([BITE[0] * ZX, -BITE[1] * ZX], snapU(dir(45)), TOPR * ZX);   // the top of the head as it stands in the floor (world px)
  // (bitten in, the head keeps its own angle and its pixels: only the haft's angle about it and his body change)
  const stuck = (w, o) => P({ fn: STEP, ...o, w, headW: 45, both: -9, anT: gripFor(BITE, w) });
  const c0 = P({ hip: [0, 29.5], lean: 8, curl: 2, anT: [11, 45], w: 135, both: -9, ht: 2 });
  const c1 = P({ hip: [-4, 30], lean: -13, curl: -9, tw: -0.5, anT: [-5, 64], w: 225, both: -9, fn: [8, 2, -14], ff: [-8, 0, 0], ht: -10, eye: 1, pz: 0.8 });
  const c2 = P({ hip: [3, 31.5], lean: 10, curl: 2, tw: 0.5, anT: [9, 64.5], w: 150, both: -9, fn: [12, 2.5, -10], ff: [-6, 2, 16], ht: 0, pz: 0.8 });
  const c3 = stuck(63, { hip: [5, 23.5], lean: 34, curl: 10, tw: 0.8, ff: TOE, ht: 6 });
  const headAt = (a, b) => tipE(blend(a, b, 0.5));
  const chop = { loop: false, frames: [
    f(8, c0), f(20, c1),
    f(3, { ...c2, fanB: arc3(tipE(c1), headAt(c1, c2), tipE(c2), 1, 1.5) }, { hit: [-27, -113, 70, 71] }),
    f(3, { ...c3, fanB: arc3(tipE(c2), headAt(c2, c3), BTOP, 1, 1.5) }, { hit: [17, -84, 51, 84], ev: 'bite', pt: [BITE[0], -4] }),
  ] };
  // the wrench: the head stays where it bit, on the same pixels. His weight settles onto it; he heaves the haft up, and
  // it holds; throws himself down on it, levering the other way; hauls it up and back with his legs and his back, and
  // it tears free of the flags, climbing in front of him (a crescent off the head, clods of the floor after it); its
  // weight brings it down to rest on the floor again
  const w0 = stuck(63, { hip: [5, 22.5], lean: 37, curl: 12, tw: 0.8, ff: TOE, ht: 10 });
  const w1 = stuck(56, { hip: [6, 25], lean: 18, curl: 4, tw: 0.4, ff: TOE, ht: -2 });
  const w2 = stuck(72, { hip: [1, 15.5], lean: 24, curl: 8, tw: 0.6, ff: [-8, 0, 0], ht: 8, eye: 1 });
  const w3 = stuck(45, { hip: [11, 28], lean: 2, curl: -6, tw: 0.2, ff: TOE, ht: -8, eye: 1 });
  const w4 = P({ hip: [1, 30], lean: -10, curl: -6, anT: [6, 41], w: 116.6, both: -9, fn: [13, 2, -8], ff: [-8, 0, 0], ht: -8 });
  const w5 = rest(0, { lean: 8 });
  const wrench = { loop: false, frames: [f(16, w0), f(10, w1), f(8, w2), f(10, w3), f(4, { ...w4, fanB: arc3(BTOP, headAt(w3, w4), tipE(w4), -1, 1.5), clods: [BITE[0] * ZX, 0] }, { ev: 'free', pt: [4, -59] }), f(12, w5)] };
  // the drag (a loop, root motion): the axe hauled along the flags behind him at a heavy trot before the chop. Both fists
  // on the end of the haft at his hip, the head turned edge down and riding on its toe a long pace behind his heels,
  // bumping a pixel over the joints of the flags; he is pitched forward into it, driving off each planted foot (it goes
  // back under him by exactly what he gains, 3.4 px a frame), the hood's point and his coat streaming. The toe is on
  // the floor at each footfall: `step` there (the game's sparks)
  const DG = { adv: 3.4, x0: 9 }, DSW = [[-7.5, 5.5, 44], [0, 6.5, 14], [7, 3, -12]];
  const dfoot = (i) => { const j = ((i % 8) + 8) % 8; return j < 4 ? [DG.x0 - DG.adv * j, 0, 0] : j === 4 ? [DG.x0 - DG.adv * 4 + 2, 2.2, 18] : DSW[j - 5]; };
  const dhip = [27, 26.5, 27.5, 28, 27, 26.5, 27.5, 28], dlift = [0, 0, 0.8, 0, 0, 0, 0.8, 0], droll = [0.3, 0.4, 0.1, -0.2, -0.3, -0.4, -0.1, 0.2];
  const DU = snapU(dir(-63.43)), DH = restH(-63.43, -1) + DU[1] * HEAD;   // (the fists' height that sets the trailing head's toe on the floor)
  const TOEX = Math.round(0.5 + DU[0] * HEAD + lowOf(-63.43, -1)[0]);   // where that toe rides, from his feet
  const drag = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(4, P({
    hip: [0, dhip[i]], lean: 20 + droll[i] * 4, curl: 6, tw: droll[i], fn: dfoot(i), ff: dfoot(i + 4), anT: [0.5, DH + (dhip[i] - 27) * 0.4 + dlift[i]], w: -63.43, edge: -1, both: -9, ht: 6, eye: 1,
  }), i % 4 === 0 ? { adv: DG.adv, ev: 'step', pt: [TOEX, -1] } : { adv: DG.adv })) };
  // hurt: rocked back on his heels, the hood snapped up, the axe's head dragged back along the floor a beat behind; a
  // step to find his feet
  const u0 = P({ hip: [-3, 31.5], lean: -10, curl: -6, anT: gripFor([35, REST[1]], 53), w: 53, both: undefined, af: [-14, 20], ht: -12, fn: [8, 2, -14], ff: [-7, 0, 0] });
  const u1 = P({ hip: [-2, 30.5], lean: 2, curl: 0, anT: gripFor([37.5, REST[1]], 53), w: 53, both: undefined, af: [-8, 16], ht: -4, fn: [5, 0, 0], ff: [-8, 2, 16] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, rest(0, { lean: 8, fn: [7, 0, 0], ff: [-7, 0, 0], ht: -2 }))] };
  // death: the blow rocks him back, the axe's head lagging low; his knees give and he goes down onto both of them, as
  // a man kneels at the block, his hands slack on the haft. The hood sags in on nothing and the axe falls flat to the
  // floor in front of his knees (the clang); the light climbs out of the holes; he pitches forward full length and lies
  // face down, the soles of his boots at one end, the mail along his thighs, the empty hood a fold at the other
  const open = { hn: 'open', hf: 'open' };
  const KN = { fn: [-11, 0.2, 72], ff: [-13, 0.2, 72] };
  const lean = (dh, o) => P({ ...open, ...o, anT: gripFor([39, restH(63) + dh], 63), w: 63, both: -6 });
  const kneel = lean(0, { ...KN, hip: [-1, 16], lean: 4, curl: 8, ht: 18, eye: 2 });
  const flat = { wn: null, ...open, floorW: [20, 1.6, 90], floorBack: 1, flatAxe: 1, slack: 1, helmOff: { x: 0, h: -99 } };   // (helmOff: the harness leaves the head to this file, which lays the fallen hood)
  const s0 = P({ ...flat, ...KN, hip: [-1, 15.5], lean: 10, curl: 10, an: [10, 6], af: [18, 6], ht: 14, helm: 'slump', eye: 3 });
  const s1 = P({ ...flat, prone: 1, hip: [6, 12], lean: 52, curl: 8, an: [60, 6], af: [64, 6], fn: [-12, 0.2, 76], ff: [-14, 0.2, 76], helm: 'slump', eye: 4 });
  const heap = P({ ...flat, prone: 1, hip: [15, 5.5], lean: 86, curl: 2, an: [-84, 0], af: [-80, 0], fn: [-12, 0.6, 84], ff: [-15, 0.6, 84], helm: 'flat', eye: 4 });
  // the light climbs out of the holes and rises; it thins as it goes but never breaks into a dotted line
  const wisp = (k) => ({ wisp: { at: [6 + Math.round(k * 3), -Math.round(44 + k * 22)], t: Math.min(0.44, k * 0.5) } });
  const death = { loop: false, frames: [
    f(4, P({ hip: [-3, 31.5], lean: -13, curl: -8, anT: gripFor([34, REST[1] + 0.5], 53), w: 53, both: undefined, af: [-16, 22], ht: -14, fn: [8, 2.5, -16], ff: [-7, 0, 0] })),
    f(7, P({ hip: [-2, 29], lean: 2, curl: 4, anT: gripFor([38, REST[1]], 53), w: 53, both: undefined, af: [-2, 12], ht: 8, fn: [7, 0, 0], ff: [-9, 0, 0], eye: 2 })),
    f(5, lean(3, { hip: [-1, 22], lean: 2, curl: 6, fn: [4, 0, 0], ff: [-12, 1, 60], ht: 12, eye: 2 })),
    f(10, kneel),
    f(4, { ...s0, ...wisp(0) }, { ev: 'clang', pt: [14, -14] }),
    f(4, { ...s1, ...wisp(0.18) }),
    f(4, { ...heap, ...wisp(0.36) }, { ev: 'heap', pt: [30, -11] }),
    f(5, { ...heap, ...wisp(0.55) }),
    f(6, { ...heap, ...wisp(0.74) }),
    f(8, { ...heap, ...wisp(0.9) }),
    f(30, heap),
    ...[0.3, 0.55, 0.8].map((d) => f(5, heap, { o: { dissolve: d } })),
  ] };
  return { idle, walk, drag, chop, wrench, hurt, death };
}
// (the rig's own table of helms is asked for these two by name: the same grids)
R.HELMS.slump = SLUMP; R.HELMS.flat = { ...FLATG, at: [0, 0] };
// the finishing pass (tools/art/foes/_polish.mjs) keeps his tones as painted: its spread would climb the hood's lit
// plane to the bright wine and read raspberry, and he is lit enough not to want the dark-kind lift
// the air (jump: crouch, rising, falling; land: squash, recover), over the walk's carry on the rig's own timing, as the
// family file would give it him (tools/art/foes/knights.mjs AIR: it finds these and leaves them). Here because of the
// axe: where he sinks (the crouch, the squash, the recovery) the head would be driven through the flags, so the haft is
// let down flatter in his fist and the head stays on its edge on the floor
const AIRW = [63.43, null, null, 63.43, 56.31];
const airAxe = (i, q) => { const w = AIRW[i]; if (w === null) return {}; const u = snapU(dir(w)); return { w, anT: [q.anT[0], restH(w) + 0.8 + u[1] * HEAD] }; };
export const kind = () => R.air({ ...R.kindOf(anims), extra: (atlas, meta) => { meta.kinds.executioner._polish = { lift: 0, spread: false }; } }, { tuck: 0.42, sq: 0.8, w: [0, 26, 20, 0, 0], each: airAxe });
export const rig = R;
