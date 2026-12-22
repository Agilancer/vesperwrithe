// The Glacier Knight (kind `glacialknight`, atlas foe_frost) on the plate rig (tools/art/foes/_plate.mjs), in the
// armiger's harness (tools/art/foes/_armiger.mjs): a quarter taller than his clips were keyed, a great helm sunk between
// broad pauldrons, a deep breast, long legs in flared greaves. A knight of the frozen heights whose plate the ice has
// grown over: every plate glazed in sea-blue ice and rimmed in hoarfrost, a square great helm under a crown of ice
// shards, rime lying on its crown, one dark sight across its face with the cold light in it, a boss of violet crystal
// grown on its cheek and icicles under its chin; shards of ice and crystal standing off the near pauldron. A surcoat of
// deep rime-blue frozen stiff, its skirts' hems gone to ice and hung with icicles, and over his back a mantle white
// with frost from the hem up (cloth hung by simulation: tools/art/foes/_drape.mjs). On the far arm a kite shield of dark
// clear ice, its rim frosted, a crystal frozen in its heart; in the near hand a lance of black-blue wood bound with
// rime, a rimed cone of ice for a vamplate and a long crystal head. He stands on guard behind the shield with the lance
// slanted up past it. Near, he levels it and drives it out; further off he gathers behind the shield, lance drawn
// back, then skates at him across the floor, lance down, throwing up snow. Killed, he freezes solid and cracks, the ice
// bursts off him and the shield breaks in three, and the empty plate under it goes over on its face like a statue, the
// helm thrown off ahead to land on its side. Frame counts, timings and the clips' own fields (hit, box, at, speed) are
// the old ones (src/foes/frost.js reads them); each clip's `meta` carries them in the frost family's form
// (tools/art/foes/_plated.mjs bakePlatedAs), the box, the points and the pace grown with him (grown(), below).
import { armiger } from './_armiger.mjs';
import { helmOf, CHAINS } from './_drape.mjs';
import { plateRig, FG, ENV, O, VOID, f, add, sub, perp, lerp, clamp, local, bar, px, blend, litSide, unit, len, bayer, grid, shear, dot2, L2, scaleNow } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { FOES_ELEMENTS as E, PHOBOS } from '../palette.mjs';

const IC = ENV.ice, RC = E.rimecloth, SN = E.snow, CR = E.crys, IRON = FG.steel;
const Z = 1.25, CHEST = 1.1, PS = 1.0;
// the plate under its glaze of ice: the ice ramp, its glints stopping a step short of white (the two whitest tones are
// kept for the rime on its edges and the glint on the lance)
const ICE = [IC[0], IC[1], IC[2], IC[3], IC[4], IC[5], IC[5]];
// frozen solid: every tone a step paler again, the lit ones gone to hoarfrost
const GLAZE = [IC[1], IC[3], IC[4], SN[3], SN[4], SN[5], SN[5]];
// the hoarfrost on every rim (the armiger's trim); the helm's own colours beside its plate (the armiger's cloth letters:
// a the cloth's ink, b-e the crystal, f the white of an icicle); the surcoat's blue, and its hem gone to ice
const RIME = [SN[0], SN[1], SN[2], SN[3], SN[4], SN[5], SN[5]];
const HCL = [RC[0], CR[2], CR[3], CR[4], CR[5], IC[6]];
const SURCOAT = RC.slice(0, 5), ICEHEM = [IC[2], IC[3], IC[4], IC[4], IC[5], IC[6], IC[6]];
const HIDE = new Map(PHOBOS.leather.map((c, i) => [c, RC[Math.min(i, 3)]]));

// ---- the helm: a great helm, square: a flat crown with rime lying on it (g h i j) and three shards of ice grown up
// out of it like a crown, a straight front under a lit brow that juts a pixel, one dark sight across the front of the
// face with the cold light in it (E its core; x y where it spills along the slot, laid in by the glow), a breath ridge
// down the face below; a faceted boss of crystal grown on the cheek plate (b-e) and icicles under the chin (f). 0-6 the
// plate. Drawn in layers so the bare helm under the ice is the body alone
const HELM_BODY = [
  '.2334444455555566.',
  '12333333444445566.',
  '12333333444455566.',
  '123333344455666666',
  '12333333kkkkkykk5.',
  '1233333344kkxExk5.',
  '12333333444435544.',
  '12333333444435544.',
  '12333333444435544.',
  '12333333444435544.',
  '12333333444435544.',
  '12222222223324433.',
  '.111111111222222..'];
// (over it: a crest of three shards grown on the crown, the tallest at the back and the middle one crystal, rime
// lying between their roots; the boss on the cheek; a beard of icicles under the chin)
const HELM_ICE = [
  '.f................',
  '.5f...............',
  '..56...e..........',
  '..456..de...f.....',
  '..456.cde.i56j....',
  '.h456icdejj56jjij.',
  '..................',
  'h.................',
  '..................',
  '..................',
  '..................',
  '..................',
  '.....de...........',
  '....cdee..........',
  '....bcde..........',
  '.....bc...........',
  '..................',
  '..................',
  '..................',
  '.f........f..f.f..',
  '.f........f..f.f..',
  '.............f.f..',
  '.............f....'];
const iced = HELM_ICE.map((r, y) => { const b = HELM_BODY[y - 6]; return b ? [...b.padEnd(18, '.')].map((c, x) => (r[x] && r[x] !== '.' ? r[x] : c)).join('') : r; });
const dark = (rows) => rows.map((r) => r.replace(/[xy]/g, 'k'));
const HELM = { at: [7, 18], mt: [5, 5], g: dark(iced) }, HELM_BARE = { at: [7, 12], mt: [5, 0], g: dark(HELM_BODY) };
const GLOW = { level: { ...HELM, g: iced }, nod: shear({ ...HELM, g: iced }, 0.2), back: shear({ ...HELM, g: iced }, -0.2) };
const HPAL = { g: SN[1], h: SN[2], i: SN[4], j: SN[5], a: RC[0], b: CR[2], c: CR[3], d: CR[4], e: CR[5], f: IC[6] };
// the empty helm where it landed, on its back plate: the crown to the rear, its rim standing on end, the face turned up
// with the sight band running down from it; the neck open toward the front, dark inside, its far lip catching the light
const FALLEN = Array.from({ length: 12 }, (_, y) => Array.from({ length: 16 }, (_, x) => {
  if ((x === 0 || x >= 14) && (y === 0 || y === 11)) return '.';
  if (x === 0) return '1';
  if (x === 1) return y === 11 ? '2' : '4';
  if (x === 5 && y < 6) return 'k';
  if (x <= 12) return y === 0 ? '5' : y === 1 ? '4' : y === 2 && x > 6 ? '5' : y === 3 && x > 6 ? '2' : y === 11 ? '1' : y > 8 ? '2' : '3';
  if (x === 13) return y === 0 ? '4' : y === 11 ? '1' : '2';
  if (x === 14) return 'k';
  return y === 10 ? '3' : '5';
}).join(''));
const LPAL = { k: VOID, E: VOID, ...Object.fromEntries(IRON.map((c, i) => [String(i), c])) };
const LOOSE = { air: grid(shear(HELM_BARE, 0.5).g, LPAL), fallen: grid(FALLEN, LPAL) };
// where the helm's grid stands in a frame (as the armiger lays it), and which of its three angles
const helmAt = ({ T, g, p, R: Rg }, D) => {
  const hd = (p.ht || 0) + 0.4 * ((p.lean || 0) + (p.curl || 0)), key = hd > 9 ? 'nod' : hd < -9 ? 'back' : 'level', H = GLOW[key], hm = helmOf(g, Rg, D, p, HELM), o = T([hm.x, hm.y]);
  return { H, x: o[0] + HELM.at[0] - H.at[0], y: o[1] };
};

// ---- the kite shield of ice, three-quarters to us, drawn in its own space (a up it from the grip, b across to the
// front) so it grows with him and tips as a shield, not as a picture: its rim's thickness showing down the near edge,
// the rim lit along the front; the near plane of the face in shadow, a lit ridge, the far plane catching the light, two
// fractures running down inside the ice; a violet crystal frozen in its heart; hoarfrost crusted on the top rim.
// Held as it always was: the grip in the far hand, upright, tipped forward or back (p.sh), or cracked through
const SWD = 8.4, STOP = 11.8, SPT = -19.5, TILT = { up: 0, fwd: 8, back: -8, crack: 0 };
const half = (a) => (a > STOP - 4.2 ? SWD * Math.sqrt(Math.max(0, 1 - ((a - STOP + 4.2) / 4.8) ** 2)) : a > -1 ? SWD : SWD * ((a - SPT) / (-1 - SPT)) ** 0.85);
// the three slabs it breaks into: the head of it, and the foot split down its length
const cutOf = (a, b) => (a > 0.75 - b * 0.5 ? 0 : b < -0.5 + (1 - a) * 0.1 ? 1 : 2);
const FRACT = [[8.6, -1, -2.6, -0.5], [1, -8.6, 2.5, 0.4], [-4.5, -14, -1.5, -0.3]];   // a from, a to, b there, its slope
const TURN = process.env.GRIP === '1' ? 1 : 0.66;
function shieldI(L, c, st, o = {}) {
  const t = ((TILT[st] || 0) * Math.PI) / 180, U = [Math.sin(t), -Math.cos(t)], N = [Math.cos(t), Math.sin(t)];
  local(L, c, U, N, 21, (a, b) => {
    if (a > STOP || a < SPT) return 0;
    // turned to the man he faces: the face drawn to two thirds of its width, the slab's thickness down its trailing edge
    if (TURN < 1) { const hq = half(a) * TURN; if (b < -hq && b >= -hq - 2 && a > SPT + 6 && a < STOP - 1.5 && o.piece === undefined) return b < -hq - 1 ? IC[3] : IC[0]; b /= TURN; }
    const hw = half(a); if (Math.abs(b) > hw) return 0;
    if (o.piece !== undefined && cutOf(a, b) !== o.piece) return 0;
    if (st === 'crack' && FRACT.some(([a0, a1, b0, sl]) => a <= a0 && a >= a1 && Math.abs(b - b0 - (a0 - a) * sl) < 0.5)) return IC[0];
    const dTop = STOP - a, dIn = Math.min(hw - Math.abs(b), dTop, (half(a - 1.3) - Math.abs(b)) * 1.1 + 0.5);
    if (dIn < 1.15) {
      if (a > STOP - 4.4 && b > -4) return b > 0.5 ? SN[5] : SN[4];                               // the rimed top
      if (b < 0 && a > -12) return SN[2];                                                        // the near rim, in shadow
      return a > -7 ? IC[6] : IC[4];                                                             // the lit rim
    }
    if (dTop < 2.3 && b > -3.2 && b < hw - 1.6) return SN[b > 1.5 ? 4 : 3];                       // the crust under it
    if (dIn < 2.2) return IC[0];                                                                 // the rim's inner shadow
    const dc = Math.abs(b - 0.5) + Math.abs(a - 3.2) * 0.62;                                     // the crystal
    if (dc < 3) return b < 0.5 ? (a > 3.2 ? CR[4] : CR[2]) : a > 4.6 ? CR[5] : CR[3];
    if (Math.abs(b - 0.5) < 0.5) return a > -6 ? IC[4] : IC[3];                                   // the ridge
    if (b > 0.5) return Math.abs(b - 2.4 + (a + 1) * 0.42) < 0.45 && a < 0 && a > -10 ? IC[4] : IC[2];
    return Math.abs(b + 2.7 - (a + 2) * 0.3) < 0.45 && a < -1 && a > -9 ? IC[3] : IC[1];
  });
}
function drawShield(L, hand, p) {
  const o0 = p.so || [0, 0], o = [o0[0] + (TURN < 1 && !p.shBack ? 5 : 0), o0[1]], zk = scaleNow();   // (held out: the slab stands ahead of the fist that grips it)
  shieldI(L, [Math.round(hand[0] + o[0] * zk), Math.round(hand[1] + o[1] * zk)], p.sh);
}
// the shield bursting: the face split along its fractures into three slabs knocked apart, falling, then lying flat on the
// floor; `at` is where the shield's grip was when it burst (it stays there while he goes over)
const SHPAL = { 0: IC[0], 1: IC[1], 2: IC[2], 3: IC[3], 4: IC[4], 5: IC[6], 6: SN[5], r: SN[2], s: SN[4], t: SN[5], w: CR[2], x: CR[3], y: CR[4], z: CR[5] };
const SLAB_FLAT = [['...ssttt55...', '.r22yyxx33455', 'r1122wwx33444'], ['.r555445.', 'r1223334.'], ['.44555..', '2233444.']].map((g) => grid(g, SHPAL));
const SLAB_REST = [-17, -8, 74], SLAB_FLY = [[-5, -4], [-3, 2], [3, 4]], SLAB_BOT = [4, 19.5, 19.5];
function drawSlabs(L, T, t, at) {
  const zk = scaleNow(), c = T(at), fy = Math.round(T([0, 0])[1]);
  if (t >= 3) { SLAB_FLAT.forEach((im, k) => L.blit(im, Math.round(T([SLAB_REST[k] * zk, 0])[0]), fy - im.h)); return; }
  SLAB_FLY.forEach(([dx, dy], k) => shieldI(L, [Math.round(c[0] + dx * t * zk), Math.round(Math.min(c[1] + (dy * t + 4 * t * t) * zk, fy - 1 - SLAB_BOT[k] * zk))], 'up', { piece: k }));
}

// ---- the lance: TIP px from the fist to the point, BUTT behind it; the head HEAD long, the vamplate VA up from the fist
// (all in the man he was keyed as; the rig draws it at his scale). p.gs: the lance drawn back that far through the fist
const TIP = 50, BUTT = 16, HEAD = 17, VA = 3.4;
function lance(L, h0, u, p) {
  const zk = scaleNow(), gs = (p.gs || 0) * zk, h = [Math.round(h0[0] - u[0] * gs), Math.round(h0[1] - u[1] * gs)], n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n), hs = TIP - HEAD;
  // the shaft: black-blue wood, bound with bands of rime; an ice cap on the butt
  bar(L, h, u, -BUTT, hs + 0.5, 1.12, (t, s) => {
    if (t < -BUTT + 2.4) return IC[s > 0.3 ? 6 : s > -0.4 ? 4 : 2];
    if ((((t + 60) % 8) + 8) % 8 < 1.5 && t > VA + 5) return SN[s > 0.3 ? 4 : s > -0.4 ? 3 : 2];
    return RC[s > 0.3 ? 3 : s > -0.4 ? 2 : 1];
  });
  // the head: a collar of ice, then a long crystal, faceted: the lit facet, a glint along its shoulder, the ridge, the
  // shadowed facet, and a small crystal budded off each side of its root
  local(L, add(h, u, hs), u, n, HEAD + 3, (a, b) => {
    if (a < -0.4 || a > HEAD) return 0; const q = b * lit;
    if (a < 1.8) return Math.abs(b) < 2.3 ? IC[q > 0.5 ? 6 : q > -0.8 ? 4 : 2] : 0;
    const w = a < 5.6 ? lerp(1.5, 3.1, (a - 1.8) / 3.8) : (3.1 * (HEAD - a)) / (HEAD - 5.6) + 0.2;
    if (Math.abs(b) > w) { const bd = a < 6.4 && Math.abs(b) < 2.2 + (a - 1.8) * 0.62 && Math.abs(b) > 1.2 + (a - 1.8) * 0.5; return bd ? CR[q > 0 ? 4 : 2] : 0; }
    if (a > HEAD - 2.2) return CR[5];
    if (Math.abs(q) < 0.45 && a > 3) return CR[4];
    if (q > 0) return a > 4.4 && a < 9.4 && q > w - 1.3 ? CR[5] : CR[4];
    return q < -w + 0.95 ? CR[2] : CR[3];
  });
  if (p.gl !== undefined) { const q = add(add(h, u, hs + 5 + p.gl * 2.4), n, lit * 0.9); px(L, q[0], q[1], CR[5]); const q2 = add(q, u, 1); px(L, q2[0], q2[1], CR[5]); const q3 = add(q, u, 2); px(L, q3[0], q3[1], CR[5]); }
  // the vamplate: a cone of ice round the shaft just ahead of the fist, its lip rimed
  local(L, add(h, u, VA), u, n, 7, (a, b) => {
    if (a < -0.5 || a > 3.8) return 0; const r = lerp(5.2, 2.1, clamp(a / 3.8)); if (Math.abs(b) > r) return 0;
    const q = (b * lit) / r;
    if (a < 0.7) return q > 0.1 ? SN[q > 0.55 ? 5 : 4] : q > -0.6 ? SN[2] : IC[2];
    return IC[q > 0.6 ? 6 : q > 0.15 ? 5 : q > -0.45 ? 4 : q > -0.8 ? 3 : 2];
  });
}
// the thrust's streak: laid along the lance one row clear of its outline, from the vamplate to behind the head, in the
// crystal's own ramp: two rows deep at the head end, one behind it, breaking into dither toward the fist (drawn after
// the outline, so it has none of its own)
function streak(L, { T, g }) {
  const u = g.wu, h = T(g.armN.hand), x0 = Math.round(h[0] + (VA + 5) * Z), x1 = Math.round(h[0] + (TIP - HEAD - 1) * Z), y = Math.round(h[1]) - 4;
  if (Math.abs(u[1]) > 0.01) return;
  for (let x = x0; x <= x1; x++) {
    const k = (x1 - x) / (x1 - x0);
    if (k > 0.5 && bayer(x, y) < (k - 0.5) * 1.7) continue;
    L.px(x, y, CR[k < 0.25 ? 4 : k < 0.6 ? 3 : 2]);
    if (k < 0.3) L.px(x, y - 1, CR[k < 0.12 ? 3 : 2]);
  }
}

// ---- a crack across the frozen plate: a dark line, jagged, with a glint where it turns
function crackLine(L, pts) {
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = len(sub(b, a)), d = unit(a, b); for (let t = 0; t <= l; t += 0.5) px(L, a[0] + d[0] * t, a[1] + d[1] * t, IC[1]); }
  for (let i = 1; i + 1 < pts.length; i += 2) { px(L, pts[i][0] + 1, pts[i][1] - 1, SN[5]); px(L, pts[i][0] + 2, pts[i][1] - 1, SN[5]); }
}
function cracks(L, ctx, D) {
  const { T, g, p } = ctx;
  crackLine(L, [T(g.at(16, 3.6)), T(g.at(13.4, 1.8)), T(g.at(11.6, 3.2)), T(g.at(9.4, 1.2)), T(g.at(7.6, 2.6))]);
  crackLine(L, [T(g.at(5.6, -3)), T(g.at(4, -1)), T(g.at(2.6, -2.4))]);
  const kn = g.legN.knee, hp = g.legN.root, an = g.legN.ankle;
  crackLine(L, [T(add(hp, [2, 4])), T(add(blend(hp, kn, 0.5), [1, 0])), T(add(blend(hp, kn, 0.75), [3, 0]))]);
  crackLine(L, [T(add(blend(kn, an, 0.3), [2, 0])), T(add(blend(kn, an, 0.6), [0, 0])), T(add(blend(kn, an, 0.8), [2, 0]))]);
  if (!p.helmOff) { const hm = helmAt(ctx, D); crackLine(L, [[hm.x + 13, hm.y + 8], [hm.x + 11, hm.y + 11], [hm.x + 13, hm.y + 14], [hm.x + 11, hm.y + 18]]); }
}

// ---- the ice bursting off him: shards thrown out from where they grew, falling, then lying on the floor
const CHIP = [
  ['...5', '..54', '.543', '543.', '43..'],                      // a long splinter, falling forward
  ['5...', '45..', '345.', '.345', '..34'],                      // and back
  ['.65.', '6554', '.433', '..3.'],                              // a slab of the glaze
  ['tt.', 'tsr', '.sr'],                                         // a crust of rime
  ['.y.', 'yzx', 'yxw', '.w.'],                                  // a crystal of the crown
  ['655', '543', '.3.'],                                         // a flake
  ['..55', '.554', '5443', '43..'],                              // a plate's worth
  ['..6.', '.65.', '.654', '6543', '.43.', '.3..']];             // a shard off the shoulder
const FLAT = [['..65.', '65543'], ['tts.', 'srsr'], ['.yx', 'yxw'], ['.655', '5443'], ['654']];
const CHIPS = CHIP.map((g) => grid(g, SHPAL)), FLATS = FLAT.map((g) => grid(g, SHPAL));
// [x, h, vx, vh, chip, flat]: where it left from, how it flies (px a frame), its shape in the air and lying
const SHARDS = [[2, 60, -5, 5, 4, 2], [7, 57, 5, 6, 0, 0], [-5, 52, -7, 4, 7, 2], [10, 48, 8, 3, 6, 3], [-6, 42, -8, 2, 1, 3], [12, 40, 9, 1, 2, 4],
  [-7, 30, -7, 1, 5, 0], [4, 22, 6, 2, 0, 4], [-5, 18, -6, 2, 2, 1], [9, 14, 7, 0, 5, 3], [-2, 10, -4, 1, 6, 4], [6, 34, 4, 4, 3, 2], [-3, 64, -2, 7, 7, 0], [-9, 50, -9, 5, 3, 1]];
function shards(L, T, t) {
  const zk = scaleNow();
  for (const [x, h, vx, vh, c, fl] of SHARDS) {
    if (t >= 3) { const q = T([(x + vx * 2.4) * zk, 0]), im = FLATS[fl]; L.blit(im, Math.round(q[0]), Math.round(q[1]) - im.h); continue; }
    const hh = Math.max(1, h + vh * t - 3.2 * t * t) * zk, q = T([(x + vx * t) * zk, -hh]), im = CHIPS[c]; L.blit(im, Math.round(q[0] - im.w / 2), Math.round(q[1] - im.h / 2));
  }
}

// ---- an icicle hanging from q, l px long: two pixels at its root, one at its point, lit down its front
const icicle = (L, q, l) => { const x = Math.round(q[0]), y = Math.round(q[1]); for (let k = 0; k < l; k++) { px(L, x, y + k, IC[k < l - 1 ? 6 : 5]); if (k < l * 0.55) px(L, x - 1, y + k, IC[4]); } };

// ---- the mantle, painted along the chain the simulation left in the pose (frame space): heavy rime-blue wool in hard
// folds, a collar of rime, hoarfrost climbing it from the hem in points, the hem itself white and hung with icicles
// (bare, when the ice has burst off him: the wool alone)
const MW0 = 12.5, MW1 = 16.5, MFOLD = [RC[0], RC[1], RC[2], RC[3], RC[4]], ICIC = [[0.14, 4], [0.38, 6], [0.62, 3], [0.85, 5]];
function mantle(L, pts, T, z, bare) {
  const P2 = pts.map((q) => T(q)), n = P2.length, tot = P2.reduce((s, q, i) => (i ? s + len(sub(q, P2[i - 1])) : 0), 0) || 1; let acc = 0, last = null;
  for (let i = 0; i + 1 < n; i++) {
    const a = P2[i], b = P2[i + 1], l = len(sub(b, a)), u = unit(a, b), nn = perp(u), fr = nn[0] <= 0 ? nn : [-nn[0], -nn[1]], a0 = acc; acc += l; last = { b, u, fr };
    local(L, a, u, fr, l + 3, (t, s) => {
      if (t < -0.6 || t > l + 0.6) return 0; const tt = (a0 + clamp(t, 0, l)) / tot, hw = (lerp(MW0, MW1, tt) * z) / 2; if (Math.abs(s) > hw) return 0;
      const k = (s + hw) / (2 * hw), end = 1 - 0.035 * (0.5 - 0.5 * Math.cos(k * Math.PI * 6)); if (tt > end) return 0;
      const kk = 0.5 + (k - 0.5) * (1.12 - tt * 0.16), fold = kk < 0.13 ? 1 : kk < 0.3 ? 2 : kk < 0.38 ? 0 : kk < 0.42 ? 4 : kk < 0.61 ? 3 : kk < 0.68 ? 1 : kk < 0.84 ? 2 : kk < 0.88 ? 4 : 3;
      if (!bare) {
        if (tt < 0.09) return SN[k > 0.55 ? 4 : k > 0.25 ? 3 : 2];                                          // the collar of rime
        if (tt > end - 1.7 / tot) return SN[k > 0.4 ? 5 : 4];                                               // the hem, white
        const frost = end - 0.07 - 0.12 * (1 - Math.abs(((k * 5 + 0.3) % 1) - 0.5) * 2);                    // hoarfrost climbing in points
        if (tt > frost) return SN[fold === 0 ? 1 : fold === 1 ? 2 : fold === 2 ? 3 : 4];
      } else if (tt > end - 1.3 / tot) return RC[0];
      if (s > hw - 1.1) return RC[tt < 0.14 ? 1 : 3];
      if (s < 1.1 - hw) return RC[0];
      if (tt < 0.6 && Math.abs(k - (0.9 - tt * 1.05)) < 0.75 / (2 * hw)) return RC[0];                       // one fold pulled taut from the pin
      return MFOLD[fold];
    });
  }
  if (!bare && last) { const hw = (MW1 * z) / 2; for (const [k, l] of ICIC) icicle(L, [last.b[0] + last.fr[0] * (k - 0.5) * 2 * hw - last.u[0], last.b[1] + last.fr[1] * (k - 0.5) * 2 * hw - last.u[1]], Math.round(l * z)); }
}
// ---- rime lying along the top edge of whatever is on the layer inside a box: the palest snow in runs of four, a
// second row under the middle of each run (clusters, never a lone pixel)
function rimeTop(L, x0, x1, y0, y1, hi, lo) {
  const X0 = Math.round(x0);
  for (let x = X0; x <= Math.round(x1); x++) {
    const k = (x - X0) % 5; if (k === 4) continue;
    for (let y = Math.round(y0); y <= Math.round(y1); y++) if (L.a(x, y) && !L.a(x, y - 1)) { L.px(x, y, hi); if ((k === 1 || k === 2) && L.a(x, y + 1)) L.px(x, y + 1, lo); break; }
  }
}
// ---- the shadow the near arm and its pauldron throw on what lies under them (the breast, the shield, the lance): two
// rows of it down and back from their under edge, each pixel two steps down its own ramp, so the arm stands off him
const darker = (M) => { const m = new Map(); for (const Rm of [M, IC, RC, SN, CR]) Rm.forEach((c, i) => { if (i >= 2 && !m.has(c)) m.set(c, Rm[i - 2]); }); return m; };
function castShade(F, L, DK) {
  const w = F.w, h = F.h, d = F.img.d;
  for (let y = 2; y < h; y++) for (let x = 0; x < w - 1; x++) {
    const i = y * w + x; if (!(d[i] >>> 24) || L.d[i] >>> 24) continue;
    if (L.d[i - w] >>> 24 || L.d[i - 2 * w] >>> 24 || L.d[i - w + 1] >>> 24) { const k = DK.get(d[i]); if (k !== undefined) d[i] = k; }
  }
}
// ---- the near shoulder: crystals grown up off the pauldron's crown, chunky and faceted, each two flat planes (the
// one to the light in the palest ice, the other two steps down): three of unequal length fanning up and back, the
// tallest in the middle, the foremost of violet crystal; rime along the crown between them. The frame is the armiger's
// own pauldron's (its centre c, ax down the arm, n toward the light), in its units
function shard(L, root, d, ln, w, tn) {
  const n0 = perp(d), n = dot2(n0, L2) >= 0 ? n0 : [-n0[0], -n0[1]];
  local(L, root, d, n, ln + 2, (a, b) => {
    if (a < -1.5 || a > ln) return 0; const hw = a < ln * 0.22 ? w * (0.8 + (0.2 * Math.max(0, a)) / (ln * 0.22)) : (w * (ln - a)) / (ln * 0.78) + 0.35; if (Math.abs(b) > hw) return 0;
    return b > 0.15 || a > ln - 1.4 ? tn[1] : tn[0];
  });
}
const SH_ICE = [IC[4], IC[6]], SH_CRYS = [CR[3], CR[5]], SH_GLAZE = [SN[3], SN[5]];
const SHARD = [[-3.5, -4.3, -1.05, 8, 1.8, 0], [-4.7, -2.2, -0.55, 12, 2, 0], [-5, 0.3, -0.14, 7.5, 1.8, 1]];   // root (aa, b), its lean, length, half width, crystal?
function crystals(L, g, a, p, T, z, glaze) {
  const zz = z * PS * (p.pz || 1), sh = T(a.sh), ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 1.2, -g.u2[1] * 1.2])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : [-n0[0], -n0[1]];
  const c = add(add(sh, ax, -1.4 * zz), n, -0.6 * zz);
  rimeTop(L, c[0] - 6.5 * zz, c[0] + 6.5 * zz, c[1] - 9 * zz, c[1] - 1.5 * zz, SN[5], SN[4]);
  for (const [aa, b, ph, ln, w, cr] of SHARD) shard(L, add(add(c, ax, aa * zz), n, b * zz), [-ax[0] * Math.cos(ph) + n[0] * Math.sin(ph), -ax[1] * Math.cos(ph) + n[1] * Math.sin(ph)], ln * zz, w * zz, glaze ? SH_GLAZE : cr ? SH_CRYS : SH_ICE);
}

// ---- the breast, over the armiger's (u up the spine 6.3 .. 18, v forward): rime crusted over the shoulders of the
// surcoat and down its front edge, a clasp of crystal at the breastbone, a hard facet of glaze across the cloth, and
// the plate that shows behind the surcoat's edge cut in facets like the ice it is
function breast({ u, v, df, db, M }) {
  if (u > 15.9) return undefined;
  if (u > 14.4 + 0.55 * Math.sin(v * 2.4)) return SN[df < 2.2 ? 5 : v > 0.5 ? 4 : v > -3 ? 3 : 2];
  if (df < 1.1 && u > 8.6) return SN[u > 11 ? 5 : 4];
  const dc = Math.abs(u - 12.9) * 0.85 + Math.abs(v - 2.9); if (dc < 1.7) return CR[dc < 0.6 ? 5 : v > 2.9 ? 4 : u > 12.9 ? 3 : 2];
  if (v < -2.4 - (u - 6.3) * 0.1) { if (db < 1) return M[1]; const fa = Math.floor((u + v * 1.5 + 30) / 2.3) + Math.floor((u - v * 1.5 + 30) / 2.9); return M[fa % 2 ? 4 : db < 2.6 ? 2 : 3]; }
  if (Math.abs(u - 9.4 - (v + 1) * 0.75) < 0.42 && v > -1.6 && df > 2.4) return RC[4];
  return undefined;
}

// ---- the skates' spray: snow thrown up off the floor behind the trailing foot
function spray(L, { T, g, p }) {
  const an = T(g.legF.ankle), x0 = Math.round(an[0]) - 4, y0 = Math.round(T([0, 0])[1]) - 2;
  const clumps = p.spray ? [[-2, -1, 4], [-6, -3, 4], [-10, -2, 3], [-13, -4, 2], [-8, -6, 3]] : [[-1, -1, 4], [-4, -2, 4], [-8, -4, 3], [-11, -2, 2], [-6, -5, 3]];
  for (const [dx, dy, c] of clumps) { const x = x0 + Math.round(dx * Z), y = y0 + Math.round(dy * Z); for (let k = -1; k <= 1; k++) px(L, x + k, y, SN[c + 1]); px(L, x - 1, y + 1, SN[c]); px(L, x, y + 1, SN[c]); }
}
// ---- the cold light spilling along the sight (x beside its core, y beyond): laid in after the outline, only where the
// dark of the slot still shows; it swells with the pose's `eye`
function sight(L, ctx, D) {
  const { F, p } = ctx, e = p.eye || 0; if (p.helmOff || e > 2) return;
  const hm = helmAt(ctx, D);
  hm.H.g.forEach((row, r) => [...row].forEach((ch, c) => {
    const tone = ch === 'x' ? (e === 1 ? O[4] : e === 2 ? O[1] : O[3]) : ch === 'y' ? (e === 1 ? O[3] : e === 0 ? O[1] : 0) : 0;
    if (tone && F.img.get(hm.x + c, hm.y + r) === VOID) L.px(hm.x + c, hm.y + r, tone);
  }));
}

// ---- the three of him: glazed in ice as he lives, frozen solid as he dies, and the bare iron the ice bursts off. Each
// is the armiger's design with its own metal; the cloth's chains are the same on all three, so the one simulation
// (the living rig's) hangs the cloth on each
const design = (mode, M) => ({
  id: mode === 'ice' ? 'glacialknight' : 'glacialknight_' + mode, Z, M, trim: mode === 'bare' ? IRON : RIME, cloth: HCL, chest: CHEST, hf: 5, pauld: { k: 'dome', s: PS },
  helmGrid: mode === 'bare' ? HELM_BARE : HELM, ...(mode === 'bare' ? {} : { breast, coat: { k: 'tabard', ramp: SURCOAT } }),
  cape: { ramp: SURCOAT, len: 32, w: MW1, n: 8 },
  tabard: { ramp: SURCOAT, len: 13, w: 9, ...(mode === 'bare' ? {} : { hem: ICEHEM }) },
  tail: { ramp: SURCOAT, len: 14, w: 10, ...(mode === 'bare' ? {} : { hem: ICEHEM }) },
});
const cfg = (mode, M) => {
  const D = design(mode, M), DRESS = armiger(D), bare = mode === 'bare', DK = darker(M);
  // his own touches on the armiger's skin: the mantle, the shards on the near shoulder, icicles on the skirt's hem, and
  // the loose helm of his death
  const skin = (F, g, p, T, ctx) => {
    const s = DRESS.skin(F, g, { ...p, noCloak: 1 }, T, ctx), Rg = ctx.R, z = Rg.k, flat = Math.abs(p.lean || 0) > 60, low = -g.hip[1] < 19 * z;
    return { ...s,
      back: () => {
        if (bare) return;   // (the cloth was frozen stiff: it goes with the ice, and the plate under it stands bare)
        s.back(); if (flat || !(p.sim && p.sim.cape)) return;
        const A = CHAINS.cape.anchor(g, Rg); F.part((L) => mantle(L, p.sim.cape.map((o) => [A[0] + o[0], A[1] + o[1]]), T, z, bare), { sep: RC[0] });
      },
      // (the belt is frozen hide, not leather)
      chest: (L) => { s.chest(L); for (let i = 0; i < L.d.length; i++) { const k = HIDE.get(L.d[i]); if (k !== undefined) L.d[i] = k; } },
      arm: (L, a, far) => { s.arm(L, a, far); if (!a || far) return; if (!bare) crystals(L, g, a, p, T, z, mode === 'glaze'); castShade(F, L, DK); },
      // rime on the knee and along the instep
      leg: (L, lg, far) => {
        s.leg(L, lg, far); if (bare) return; const kn = T(lg.knee), an = T(lg.ankle), hi = SN[far ? 3 : 5], lo = SN[far ? 2 : 4];
        rimeTop(L, kn[0] - z, kn[0] + 5 * z, kn[1] - 5 * z, kn[1] + z, hi, lo); rimeTop(L, an[0] + 2 * z, an[0] + 9 * z, an[1] - 3 * z, an[1] + 2 * z, hi, lo);
      },
      skirt: () => {
        if (bare) return;
        s.skirt(); if (flat || low || !(p.sim && p.sim.tabard)) return;
        const A = CHAINS.tabard.anchor(g, Rg), pts = p.sim.tabard.map((o) => T([A[0] + o[0], A[1] + o[1]])), e = pts[pts.length - 1], u = unit(pts[pts.length - 2], e), n0 = perp(u), fr = n0[0] >= 0 ? n0 : [-n0[0], -n0[1]], hw = (9 * z) / 2;
        F.part((L) => { for (const [k, l] of [[-0.62, 3], [-0.05, 4], [0.6, 2]]) icicle(L, [e[0] + fr[0] * k * hw - u[0], e[1] + fr[1] * k * hw - u[1]], Math.round(l * z)); }, { sep: IC[1] });
      },
      loose: (L, q, key) => { const im = key === 'fallen' ? LOOSE.fallen : LOOSE.air; L.blit(im, Math.round(q[0] - im.w / 2), Math.round(q[1] - im.h + 1)); },
    };
  };
  return {
    shN: -1.2, shF: 1.6, neck: 0.9, M, helm: { ...D.helmGrid, pal: HPAL },
    stand: { hip: [0, 31], lean: 3, curl: 1, anT: [1, 30], w: 118, afT: [9, 33], fn: [5, 0, 0], ff: [-6, 0, 0], sh: 'up' },
    wlen: TIP,
    weapon: lance,
    // the shield, held as it always was: behind him when he turns it back, else before the breast
    back: (L, ctx) => { if (ctx.p.sh && ctx.p.shBack) drawShield(L, ctx.T(ctx.g.armF.hand), ctx.p); },
    backSep: IC[0],
    over: (L, ctx) => { if (ctx.p.sh && !ctx.p.shBack) drawShield(L, ctx.T(ctx.g.armF.hand), ctx.p); if (ctx.p.slabs) drawSlabs(L, ctx.T, ctx.p.slabs, ctx.p.slabAt); },
    overSep: IC[0],
    front: (L, ctx) => {
      const { F, p } = ctx;
      if (p.cracks) F.part((L1) => cracks(L1, ctx, D));
      if (p.shards) F.part((L1) => shards(L1, ctx.T, p.shards));
    },
    glow: (L, ctx) => { if (ctx.p.spray !== undefined) spray(L, ctx); if (ctx.p.thrust) streak(L, ctx); if (!bare) sight(L, ctx, D); },
    ...DRESS, skin,
    M: [M[0], M[0], ...M.slice(2)],   // (the lines that part his plates from one another: the ramp's darkest)
  };
};
const R = plateRig(cfg('ice', ICE)), RG = plateRig(cfg('glaze', GLAZE)), RB = plateRig(cfg('bare', IRON));
const RIGS = { ice: R, glaze: RG, bare: RB };
const { P, stepFoot } = R;
// the clips' numbers the game reads, in the elements' form (`meta`): the blow's box, the pace of the walk and the
// points things leave from were set for the man he was, and grow with him as the garrison's do (growClips, _plate.mjs)
const grown = (A) => { for (const an of Object.values(A)) { const m = an.meta; if (!m) continue; an.meta = { ...m, ...(m.box ? { box: m.box.map((v) => Math.round(v * Z)) } : {}), ...(m.at ? { at: m.at.map((q) => q.map((v) => Math.round(v * Z))) } : {}), ...(m.speed ? { speed: +(m.speed * Z).toFixed(3) } : {}) }; } return A; };

// a rigid figure turned forward about a point on the floor (a statue going over): the hip, the feet and every angle
// carried round together
function topple(p, th, pv = [9, 0]) {
  const c = Math.cos((th * Math.PI) / 180), s = Math.sin((th * Math.PI) / 180), rot = ([x, h]) => [pv[0] + (x - pv[0]) * c + (h - pv[1]) * s, pv[1] - (x - pv[0]) * s + (h - pv[1]) * c];
  // each foot is aimed a little past where it lands, so the leg reaches it straight, as it stood
  const hip = rot(p.hip), foot = (ft) => { const q = rot([ft[0], ft[1] + 3]), d = unit(hip, q); return [q[0] + d[0] * 2, q[1] + d[1] * 2 - 3, (ft[2] || 0) + th]; };
  const o = { ...p, hip, lean: p.lean + th, fn: foot(p.fn), ff: foot(p.ff) };
  if (p.an) o.an = [p.an[0] - th, p.an[1]]; if (p.af) o.af = [p.af[0] - th, p.af[1]];
  return o;
}

function anims() {
  // idle: on guard behind the shield, the lance slanted up past it; the plate settles a pixel and lifts, a glint runs
  // up the crystal of the head and the light in the sight swells
  const idle = { loop: true, frames: [
    f(16, P({ gl: 0 })),
    f(14, P({ hip: [0, 30], anT: [1, 29], afT: [9, 32], gl: 1 })),
    f(16, P({ hip: [0, 30], anT: [1, 29], afT: [9, 32], gl: 2, eye: 1 })),
    f(14, P({ gl: 3 })),
  ] };
  // move: a heavy march behind the shield, each foot planted six frames of eight; he drops a pixel as each comes down,
  // the shield and the lance a beat behind him
  const bob = [-1, 0, 0, 0, -1, 0, 0, 0], W = { adv: 2.247, x0: 8, n: 8, pl: 6, lift: [4, 3] };
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };
  const move = { loop: true, meta: { speed: 0.321 }, frames: Array.from({ length: 8 }, (_, i) => f(7, P({ hip: [0, 31 + bob[i]], lean: 5, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i],
    fn: plant(i), ff: plant(i + 4), anT: [2, 30 + bob[(i + 7) % 8]], afT: [10, 33 + bob[(i + 7) % 8]] }), { adv: 2.247 })) };
  // attack: he levels the lance, draws it back along his side with the weight on the back foot, the front foot lifting;
  // then one step in, the point driven out level to its full reach (it lands on the hit frame), held; he lifts the
  // front foot to bring it back
  const drive = P({ hip: [5, 28], lean: 16, curl: 3, tw: 0.8, anT: [20, 34], w: 90, afT: [3, 33], sh: 'back', shBack: 1, fn: [14, 0, 0], ff: [-6, 0, 0], ht: -2 });
  const attack = { loop: false, meta: { hit: [2, 3], box: [22, -40, 42, 14], at: [[70, -34], [70, -34]] }, frames: [
    f(10, P({ hip: [-1, 31], lean: -2, curl: -1, anT: [4, 36], w: 90, afT: [10, 35], fn: [5, 0, 0], ff: [-6, 0, 0], ht: -2, eye: 1 })),
    f(10, P({ hip: [-3, 30], lean: -6, curl: -2, tw: -0.6, anT: [-2, 35], w: 90, afT: [8, 34], fn: [7, 2.5, -14], ff: [-6, 0, 0], ht: -3, eye: 1 })),
    f(3, { ...drive, thrust: 26 }),
    f(12, drive),
    f(12, P({ hip: [1, 30], lean: 6, anT: [11, 31], w: 104, afT: [10, 33], fn: [10, 3, -14], ff: [-6, 0, 0] })),
  ] };
  // charge: low behind the shield, the lance couched level; he glides on the front foot, the back one trailing and
  // pushing off, throwing up snow
  const charge = { loop: true, meta: { hit: [0, 1], box: [14, -44, 44, 32], at: [[64, -30], [64, -29]] }, frames: [
    f(6, P({ hip: [4, 25], lean: 24, curl: 4, tw: 0.6, anT: [14, 30], w: 90, afT: [18, 34], sh: 'fwd', fn: [11, 0, 0], ff: [-15, 1.5, 22], ht: -8, spray: 0 })),
    f(6, P({ hip: [4, 24], lean: 25, curl: 4, tw: 0.6, anT: [14, 29], w: 90, afT: [18, 33], sh: 'fwd', fn: [11, 0, 0], ff: [-17, 2.5, 26], ht: -8, spray: 1 })),
  ] };
  // brace: a gather before the run: the weight sunk on the back leg, the shield raised to just under the sight, the
  // lance drawn back through the fist till its head sits by the shield's rim
  const brace = { loop: false, meta: {}, frames: [f(14, P({ hip: [-3, 28], lean: -3, curl: 3, anT: [-6, 34], w: 90, gs: 17, afT: [8, 41], fn: [8, 0, 0], ff: [-9, 0, 0], ht: 3 }))] };
  // hurt: knocked upright and back, the shield thrown wide, the lance jolted up, the front foot off the floor; then he
  // finds his feet behind the shield
  const hurt = { loop: false, meta: {}, frames: [
    f(3, P({ hip: [-2, 31], lean: -9, curl: -5, anT: [3, 36], w: 140, afT: [4, 37], sh: 'back', ht: -12, fn: [7, 2, -16], ff: [-6, 0, 0], eye: 1 })),
    f(8, P({ hip: [-1, 31], lean: -3, curl: -1, anT: [6, 32], w: 126, afT: [8, 34], fn: [4, 0, 0], ff: [-6, 0, 0] })),
  ] };
  // death: he freezes solid where he stands, the glaze gone white and cracking; the ice bursts off him, the shield
  // breaking in three and the lance let go; the empty plate under it goes over on its face in one piece, the helm
  // thrown off ahead to land on its side; the slabs of the shield and the shards lie about him
  const rigid = { hip: [0, 32], lean: -2, curl: 0, an: [6, 34], af: [34, 56], fn: [4, 0, 0], ff: [-2, 0, 0] };
  const froze = P({ ...rigid, rig: 'glaze', w: 122, sh: 'crack', ht: -6, eye: 1, cracks: 1 });
  const slabAt = R.solve(P(rigid)).armF.hand;
  const burst = P({ ...rigid, rig: 'bare', wn: null, hn: 'open', hf: 'open', floorW: [16, 14, 58], sh: null, slabs: 1, slabAt, shards: 1, eye: 4, ht: -6 });
  const going = P({ ...topple(rigid, 48, [8, 0]), rig: 'bare', wn: null, hn: 'open', hf: 'open', floorW: [16, 1.5, 90], sh: null, slabs: 2, slabAt, shards: 2, helmOff: { x: 53, h: 47, k: 'air', eye: 4 } });
  const down = P({ hip: [37, 6], lean: 90, curl: 0, an: [-70, 6], af: [-60, 14], fn: [5, 1, 88], ff: [3, 2.5, 88], rig: 'bare', wn: null, hn: 'open', hf: 'open', floorW: [16, 1.5, 90], floorBack: 1,
    sh: null, slabs: 3, slabAt, shards: 3, helmOff: { x: 66, h: 0, k: 'fallen', eye: 4 } });
  const death = { loop: false, meta: {}, frames: [
    f(5, froze), f(7, burst), f(6, going), f(30, down),
    ...[0.3, 0.55, 0.8].map((d) => f(5, down, { o: { dissolve: d } })),
  ] };
  return grown({ idle, move, attack, charge, brace, hurt, death, ...plateLeap(R.cfg.stand, P, f, { k: 0.5 }) });
}
// his plate is painted a step short of white so the whitest ice is left to his rime and his lance's glint: the
// finishing pass (tools/art/foes/_polish.mjs) must not spread his lightest tone back up a step
// the shield arm held out from the body: every pose that carries the shield has its far fist set that much further forward
const held = (A, dx, on) => { for (const an of Object.values(A)) an.frames = an.frames.map((fr) => (fr.p.afT && fr.p.afT[0] > 0 && on(fr.p) ? { ...fr, p: { ...fr.p, afT: [fr.p.afT[0] + dx, fr.p.afT[1]] } } : fr)); return A; };
const REACH = process.env.GRIP === '1' ? 0 : 7;
export const kind = () => ({ ...R.kindOf(() => held(anims(), REACH, (p) => p.sh && !p.shBack)), draw: (p, o) => RIGS[p.rig || 'ice'].figure(p, o), extra: (atlas, meta) => { meta.kinds.glacialknight._polish = { lift: 0, spread: false }; } });
export const rig = R;
