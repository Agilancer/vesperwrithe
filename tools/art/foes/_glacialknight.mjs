// The Glacier Knight (kind `glacialknight`, atlas foe_frost) on the plate rig (tools/art/foes/_plate.mjs). A knight of
// the frozen heights whose plate the ice has grown over: every plate glazed in sea-blue ice, a square great helm with
// rime lying on its flat crown, one dark sight across its face, a boss of violet crystal grown on its cheek plate and
// icicles under its chin. A surcoat of deep rime-blue frozen stiff, its skirt's hem gone to ice and hung with
// icicles. On the far arm a kite shield of dark clear ice, its rim frosted, a crystal frozen in its heart; in the near
// hand a lance of black-blue wood bound with rime, a disc of ice for a vamplate and a long crystal head. He stands on
// guard behind the shield with the lance slanted up past it. Near, he levels it and drives it out; further off he
// gathers behind the shield, lance drawn back, then skates at him across the floor, lance down, throwing up snow.
// Killed, he freezes solid and cracks, the ice bursts off him and the shield breaks in three, and the empty plate under
// it goes over on its face like a statue, the helm thrown off ahead to land on its side. Frame counts, timings and the
// clips' own fields (hit, box, at, speed) are the old ones (src/foes/frost.js reads them); each clip's `meta` carries
// them in the frost family's form (tools/art/foes/_plated.mjs bakePlatedAs).
import { plateRig, FG, ENV, SM, f, add, sub, perp, lerp, clamp, ribbon, local, px, blend, litSide, unit, len, bayer, grid } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { FOES_ELEMENTS as E } from '../palette.mjs';

const IC = ENV.ice, RC = E.rimecloth, SN = E.snow, CR = E.crys, IRON = FG.steel;
// the plate under its glaze of ice: the ice ramp, its glints stopping a step short of white (the two whitest tones are
// kept for the rime on its edges and the glint on the lance)
const ICE = [IC[0], IC[1], IC[2], IC[3], IC[4], IC[5], IC[5]];
// frozen solid: every tone a step paler again, the lit ones gone to hoarfrost
const GLAZE = [IC[1], IC[3], IC[4], SN[3], SN[4], SN[5], SN[5]];

// ---- the helm: a great helm, square: a flat crown with rime lying on it, a straight front, one dark sight across the
// whole face with the cold light in it, a breath ridge down the face below; a faceted boss of crystal grown on the cheek
// plate and two icicles under the chin. 0-6 the plate, k the dark of the sight and e E its light; r s t rime, w x y z
// crystal, i j icicle. Drawn in layers so the bare helm under the ice is the body alone
const HELM_BODY = [
  '..............',
  '.234444445555.',
  '12333333344445',
  '12333333344445',
  '12333333344445',
  '12333333344445',
  '123333kkkkkeEk',
  '12333333344445',
  '12333333343544',
  '12333333343544',
  '12333333343544',
  '12333333343544',
  '12222222232433',
  '.111111111222.',
  '..............',
  '..............'];
const HELM_ICE = [
  '...rssttsr....',
  '..............',
  '..............',
  '..............',
  '..............',
  '..............',
  '..............',
  '..............',
  '......z.......',
  '.....xyz......',
  '......w.......',
  '..............',
  '..............',
  '..............',
  '...........i.j',
  '...........i..'];
const layer = (base, over) => base.map((r, y) => [...r].map((c, x) => (over && over[y][x] !== '.' ? over[y][x] : c)).join(''));
const HELM = { g: layer(HELM_BODY, HELM_ICE), at: [6, 13], shear: 0.16, pal: { r: SN[2], s: SN[3], t: SN[4], w: CR[2], x: CR[3], y: CR[4], z: CR[5], i: IC[4], j: IC[5] } };
const HELM_BARE = { ...HELM, g: HELM_BODY };

// ---- the kite shield of ice, three-quarters to us: its rim's thickness showing down the near edge, the rim lit along
// the top and the front; the near plane of the face in shadow, a lit ridge, the far plane catching the light, two
// fractures running down inside the ice; a violet crystal frozen in its heart; hoarfrost crusted on the top rim
const SW = 13, SH = 26, SAT = [6, 10];
function shieldRows(o = {}) {
  const hw = (y) => (y < 4 ? 6.5 * Math.sqrt(Math.max(0, 1 - ((4 - y - 0.5) / 4.6) ** 2)) : y < 11 ? 6.5 : 6.5 * ((SH - 0.5 - y) / (SH - 11.5)) ** 0.85);
  const inside = (x, y) => y >= 0 && y < SH && Math.abs(x + 0.5 - 6.5) <= hw(y);
  const rows = [];
  for (let y = 0; y < SH; y++) {
    let r = '';
    for (let x = 0; x < SW; x++) {
      if (!inside(x, y)) { r += '.'; continue; }
      const cx = x + 0.5 - 6.5, rimL = !inside(x - 1, y), rimR = !inside(x + 1, y), rimT = !inside(x, y - 1), rimB = !inside(x, y + 1);
      let c;
      if (rimT) c = y < 2 && cx > -3.5 ? (cx > 0.5 ? 't' : 's') : cx > -1 ? '5' : 'r';                    // the rimed top
      else if (rimL) c = 'r';                                                                            // the near rim, in shadow
      else if (rimR || rimB) c = y > 13 ? '4' : '5';                                                     // the lit rim
      else if (!inside(x - 2, y) || !inside(x, y + 2)) c = '1';                                          // the rim's inner shadow
      else if (y >= 4 && y <= 10 && Math.abs(cx - 0.5) < 2.9 - Math.abs(y - 7) * 0.62) c = cx < 0.5 ? (y < 7 ? 'y' : 'w') : y < 6 ? 'z' : 'x';   // the crystal
      else if (Math.abs(cx - 0.5) < 0.5) c = y < 16 ? '4' : '3';                                         // the ridge
      else if (cx > 0.5) c = (Math.abs(cx - 2.2 - (y - 11) * 0.42) < 0.5 && y > 10 && y < 19) ? '4' : '3'; // the lit plane, a fracture down it
      else c = (Math.abs(cx + 2.5 + (y - 12) * 0.3) < 0.5 && y > 11 && y < 18) ? '3' : '2';                // the near plane, another
      if (o.crack && o.crack.some(([cy, cx0, sl]) => y >= cy && Math.round(cx0 + (y - cy) * sl) === x && y < cy + 9)) c = '0';
      r += c;
    }
    rows.push(r);
  }
  return rows;
}
const SHPAL = { 0: IC[0], 1: IC[1], 2: IC[2], 3: IC[3], 4: IC[4], 5: IC[6], 6: SN[5], r: SN[2], s: SN[4], t: SN[5], w: CR[2], x: CR[3], y: CR[4], z: CR[5] };
const tilt = (rows, k) => { const n = rows.length, sh = rows.map((_, r) => Math.round((n - 1 - r) * k)), lo = Math.min(...sh), w = Math.max(...rows.map((r) => r.length)) + Math.max(...sh) - lo;
  return { g: rows.map((r, i) => ('.'.repeat(sh[i] - lo) + r).padEnd(w, '.')), at: [SAT[0] + sh[SAT[1]] - lo, SAT[1]] }; };
const CRACKS = [[2, 4, 0.5], [9, 9, -0.4], [14, 5, 0.3]];
const SHIELDS = Object.fromEntries(Object.entries({ up: tilt(shieldRows(), 0), fwd: tilt(shieldRows(), 0.14), back: tilt(shieldRows(), -0.14), crack: tilt(shieldRows({ crack: CRACKS }), 0) })
  .map(([k, v]) => [k, { im: grid(v.g, SHPAL), at: v.at, g: v.g }]));
function drawShield(L, hand, p) {
  const S = SHIELDS[p.sh], o = p.so || [0, 0];
  L.blit(S.im, Math.round(hand[0] - S.at[0] + o[0]), Math.round(hand[1] - S.at[1] + o[1]));
}
// the shield bursting: the face split along its fractures into three slabs knocked apart, falling, then lying flat on the
// floor; `at` is where the shield's grip was when it burst (it stays there while he goes over)
const SLABS = (() => { const g = SHIELDS.up.g, cut = (x, y) => (y < 9 + (x - 6) * 0.5 ? 0 : x < 6 + (y - 9) * 0.1 ? 1 : 2);
  return [0, 1, 2].map((k) => { const rows = g.map((r, y) => [...r].map((c, x) => (cut(x, y) === k ? c : '.')).join('')), bot = rows.reduce((m, r, y) => (/[^.]/.test(r) ? y : m), 0);
    return { im: grid(rows, SHPAL), bot }; }); })();
const SLAB_FLAT = [['..sst55..', '.r2yx3345', 'r1223w344'], ['.r5545', 'r12334'], ['.4555.', '233444']].map((g) => grid(g, SHPAL));
const SLAB_REST = [-17, -8, 74];
function drawSlabs(L, T, t, at) {
  const S = SHIELDS.up, c = T(at), x0 = Math.round(c[0] - S.at[0]), y0 = Math.round(c[1] - S.at[1]), fy = Math.round(T([0, 0])[1]);
  if (t >= 3) { SLAB_FLAT.forEach((im, k) => L.blit(im, Math.round(T([SLAB_REST[k], 0])[0]), fy - im.h)); return; }
  [[-5, -4], [-3, 2], [3, 4]].forEach(([dx, dy], k) => { const sl = SLABS[k]; L.blit(sl.im, x0 + Math.round(dx * t), Math.min(y0 + Math.round(dy * t + 4 * t * t), fy - sl.bot - 1)); });
}

// ---- the lance: TIP px from the fist to the point, BUTT behind it; the head HEAD long, the vamplate VA up from the fist.
// p.gs: the lance drawn back that far through the fist
const TIP = 50, BUTT = 15, HEAD = 13, VA = 3;
// a shaft two pixels thick on whatever even step it is drawn at: the lit pixel toward the light (in front, or on top),
// the under-edge behind it; tone(t, side) with t along the shaft from the fist
function shaft(L, h, u, t0, t1, tone) {
  if (Math.abs(u[1]) >= Math.abs(u[0])) {
    const ya = h[1] + u[1] * t0, yb = h[1] + u[1] * t1;
    for (let y = Math.ceil(Math.min(ya, yb) - 0.5); y <= Math.floor(Math.max(ya, yb) - 0.5); y++) {
      const t = (y + 0.5 - h[1]) / u[1], x = Math.round(h[0] + u[0] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y, a); if (b) px(L, x - 1, y, b);
    }
  } else {
    const xa = h[0] + u[0] * t0, xb = h[0] + u[0] * t1;
    for (let x = Math.ceil(Math.min(xa, xb) - 0.5); x <= Math.floor(Math.max(xa, xb) - 0.5); x++) {
      const t = (x + 0.5 - h[0]) / u[0], y = Math.round(h[1] + u[1] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y - 1, a); if (b) px(L, x, y, b);
    }
  }
}
function lance(L, h0, u, p) {
  const gs = p.gs || 0, h = [Math.round(h0[0] - u[0] * gs), Math.round(h0[1] - u[1] * gs)], n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n), hs = TIP - HEAD;
  // the shaft: black-blue wood, bound with bands of rime; an ice cap on the butt
  shaft(L, h, u, -BUTT, hs + 0.5, (t, side) => {
    if (t < -BUTT + 2) return IC[side > 0 ? 5 : 3];
    if ((((t + 60) % 8) + 8) % 8 < 1.4 && t > VA + 4) return SN[side > 0 ? 4 : 2];
    return RC[side > 0 ? 3 : 1];
  });
  // the head: a collar of ice, then a long crystal, faceted: the lit facet, a glint along its shoulder, the shadowed one
  local(L, add(h, u, hs), u, n, HEAD + 3, (a, b) => {
    if (a < -0.4 || a > HEAD) return 0; const q = b * lit;
    if (a < 1.6) return Math.abs(b) < 1.9 ? IC[q > 0.3 ? 6 : q > -0.6 ? 4 : 2] : 0;
    const w = a < 4.2 ? lerp(1.1, 2.3, (a - 1.6) / 2.6) : (2.3 * (HEAD - a)) / (HEAD - 4.2); if (Math.abs(b) > w) return 0;
    if (q > 0.2) return a > 3.6 && a < 6.6 && q > 0.9 ? CR[5] : CR[4];
    return q > -0.9 ? CR[3] : CR[2];
  });
  if (p.gl !== undefined) { const q = add(add(h, u, hs + 4 + p.gl * 2), n, lit * 0.6); px(L, q[0], q[1], CR[5]); const q2 = add(q, u, 1); px(L, q2[0], q2[1], CR[5]); }
  // the vamplate: a disc of ice round the shaft just ahead of the fist, rimed on its lit lip
  local(L, add(h, u, VA), u, n, 5, (a, b) => {
    if (a < -0.4 || a > 2.6) return 0; const r = lerp(3.4, 1.6, clamp(a / 2.6)); if (Math.abs(b) > r) return 0;
    const q = (b * lit) / r;
    if (a < 0.8) return q > 0.2 ? SN[4] : IC[2];
    return IC[q > 0.55 ? 6 : q > 0.1 ? 5 : q > -0.5 ? 4 : 2];
  });
}
// the thrust's streak: laid along the lance one row clear of its outline, from the vamplate to behind the head, in the
// crystal's own ramp: two rows deep at the head end, one behind it, breaking into dither toward the fist (drawn after
// the outline, so it has none of its own)
function streak(L, { T, g }, n) {
  const u = g.wu, h = T(g.armN.hand), x0 = Math.round(h[0] + VA + 1), x1 = Math.round(h[0] + TIP - HEAD - 1), y = Math.round(h[1]) - 3;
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
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = len(sub(b, a)); for (let t = 0; t <= l; t += 0.5) { const q = add(a, unit(a, b), t); px(L, q[0], q[1], IC[1]); } }
  for (let i = 1; i + 1 < pts.length; i += 2) px(L, pts[i][0] + 1, pts[i][1] - 1, SN[5]);
}
function cracks(L, { T, g, head }) {
  crackLine(L, [T(g.at(16, 3.6)), T(g.at(13.4, 1.8)), T(g.at(11.6, 3.2)), T(g.at(9.4, 1.2)), T(g.at(7.6, 2.6))]);
  crackLine(L, [T(g.at(5.6, -3)), T(g.at(4, -1)), T(g.at(2.6, -2.4))]);
  const kn = g.legN.knee, hp = g.legN.root, an = g.legN.ankle;
  crackLine(L, [T(add(hp, [2, 4])), T(add(blend(hp, kn, 0.5), [1, 0])), T(add(blend(hp, kn, 0.75), [3, 0]))]);
  crackLine(L, [T(add(blend(kn, an, 0.3), [2, 0])), T(add(blend(kn, an, 0.6), [0, 0])), T(add(blend(kn, an, 0.8), [2, 0]))]);
  if (head) crackLine(L, [[head.x + 11, head.y + 2], [head.x + 9, head.y + 5], [head.x + 11, head.y + 8], [head.x + 9, head.y + 11]]);
}

// ---- the ice bursting off him: shards thrown out from where they grew, falling, then lying on the floor
const CHIP = [
  ['...5', '..54', '.543', '543.', '43..'],                      // a long splinter, falling forward
  ['5...', '45..', '345.', '.345', '..34'],                      // and back
  ['.65.', '6554', '.433', '..3.'],                              // a slab of the glaze
  ['tt.', 'tsr', '.sr'],                                         // a crust of rime
  ['.y.', 'yzx', 'yxw', '.w.'],                                  // a crystal of the fin
  ['655', '543', '.3.'],                                         // a flake
  ['..55', '.554', '5443', '43..']];                             // a plate's worth
const FLAT = [['..65.', '65543'], ['tts.', 'srsr'], ['.yx', 'yxw'], ['.655', '5443'], ['654']];
const CHIPS = CHIP.map((g) => grid(g, SHPAL)), FLATS = FLAT.map((g) => grid(g, SHPAL));
// [x, h, vx, vh, chip, flat]: where it left from, how it flies (px a frame), its shape in the air and lying
const SHARDS = [[2, 60, -5, 5, 3, 1], [7, 57, 5, 6, 0, 0], [-5, 52, -7, 4, 4, 2], [10, 48, 8, 3, 6, 3], [-6, 42, -8, 2, 1, 3], [12, 40, 9, 1, 2, 4],
  [-7, 30, -7, 1, 5, 0], [4, 22, 6, 2, 0, 4], [-5, 18, -6, 2, 2, 1], [9, 14, 7, 0, 5, 3], [-2, 10, -4, 1, 6, 4], [6, 34, 4, 4, 3, 2]];
function shards(L, T, t) {
  for (const [x, h, vx, vh, c, fl] of SHARDS) {
    if (t >= 3) { const q = T([x + vx * 2.4, 0]), im = FLATS[fl]; L.blit(im, Math.round(q[0]), Math.round(q[1]) - im.h); continue; }
    const hh = Math.max(1, h + vh * t - 3.2 * t * t), q = T([x + vx * t, -hh]), im = CHIPS[c]; L.blit(im, Math.round(q[0] - im.w / 2), Math.round(q[1] - im.h / 2));
  }
}

// ---- the surcoat: deep rime-blue, frozen stiff; hoarfrost along its lit edge, its skirt's hem gone to ice and hung
// with icicles
function icicles(L, P0, P1, list) {
  const d = unit(P0, P1), n = perp(d);
  for (const [s, l] of list) {
    const q = add(add(P1, n, s), d, -0.8), x = Math.round(q[0]), y = Math.round(q[1]);
    for (let k = 0; k < l; k++) { px(L, x, y + k, IC[k < l - 1 ? 5 : 4]); if (k < l - 2) px(L, x + 1, y + k, IC[4]); }
  }
}
function skirt(L, { T, g, p }, bare) {
  const sw = clamp(p.tb || 0, -4, 6), a = g.at(1.9, 0.4), ln = 11, b = add(a, [1 - sw * 0.5, ln]), m = add(a, [0.6 - sw * 0.15, ln * 0.5]);
  const P = [T(a), T(m), T(b)];
  ribbon(L, P, [9.4, 10, 10.8], (s, u) => {
    if (u > ln - 1.2) return bare ? RC[s < -0.2 ? 2 : 1] : s < -0.2 ? IC[5] : IC[4];
    if (s > 0.7) return RC[0];
    if (s < -0.72) return u > 2 ? SN[3] : RC[3];
    if (Math.abs(s - 0.18) < 0.13 && u > 2.5) return RC[0];
    return s < -0.3 ? RC[2] : RC[1];
  }, { flat: true });
  if (!bare) icicles(L, P[1], P[2], [[-3.6, 3], [-0.6, 4], [2.6, 2]]);
}
function backPanel(L, { T, g, p }, bare) {
  const sw = clamp(p.tb || 0, -4, 5), a = g.at(1.2, -3.2), b = add(a, [-1.5 - sw * 0.6, 10]);
  const P = [T(a), T(b)];
  ribbon(L, P, [5, 6], (s, u) => (u > 9 && !bare ? IC[4] : s > 0.4 ? RC[0] : RC[1]), { flat: true });
  if (!bare) icicles(L, P[0], P[1], [[-1.4, 3], [1.6, 2]]);
}

// ---- the skates' spray: snow thrown up off the floor behind the trailing foot
function spray(L, { T, g, p }) {
  const an = T(g.legF.ankle), x0 = Math.round(an[0]) - 3, y0 = Math.round(T([0, 0])[1]) - 1;
  const clumps = p.spray ? [[-2, -1, 4], [-6, -3, 4], [-10, -2, 3], [-13, -4, 2]] : [[-1, -1, 4], [-4, -2, 4], [-8, -4, 3], [-11, -2, 2]];
  for (const [dx, dy, c] of clumps) { px(L, x0 + dx, y0 + dy, SN[c]); px(L, x0 + dx - 1, y0 + dy, SN[c]); px(L, x0 + dx - 1, y0 + dy + 1, SN[c - 1]); }
}

const cfg = (M, helm, bare) => ({
  shN: -1.2, shF: 1.6, pauldron: 0.86, farPauldron: 0.9, chest: 1.1, neck: 0.9, M, helm,
  stand: { hip: [0, 31], lean: 3, curl: 1, anT: [1, 30], w: 118, afT: [9, 33], fn: [5, 0, 0], ff: [-6, 0, 0], sh: 'up' },
  wlen: TIP,
  springs: { tb: ['hip', 0.14, 0.3, 1.2, 0.6] },
  weapon: lance,
  // the surcoat over the breastplate, frozen stiff: deep rime-blue, hoarfrost on its lit front edge, the neckline in the
  // helm's shadow; a belt of frozen hide over it, a clasp of crystal
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;
    if (u < bl + 0.9) { if (v > 1.4 && v < 3.4) return CR[u > bl ? 4 : 2]; return RC[db < 1 ? 0 : u > bl + 0.2 ? 2 : 1]; }
    if (u > 16.3) return undefined;
    if (u > 15.4 || db < 1) return RC[0];
    if (df < 1) return u > 7 ? SN[3] : RC[3];
    if (df < 2.4 && u > 9.6 && u < 15) return RC[3];
    if (Math.abs(v + 1.4) < 0.45 && u < 14) return RC[0];
    return RC[v > 0.6 ? 2 : 1];
  },
  back: (L, ctx) => { if (ctx.p.sh && ctx.p.shBack) drawShield(L, ctx.T(ctx.g.armF.hand), ctx.p); backPanel(L, ctx, bare); },
  backSep: RC[0],
  skirt: (L, ctx) => skirt(L, ctx, bare),
  skirtSep: RC[0],
  over: (L, ctx) => { if (ctx.p.sh && !ctx.p.shBack) drawShield(L, ctx.T(ctx.g.armF.hand), ctx.p); if (ctx.p.slabs) drawSlabs(L, ctx.T, ctx.p.slabs, ctx.p.slabAt); },
  overSep: IC[0],
  front: (L, ctx) => {
    const { F, p } = ctx;
    if (p.cracks) F.part((L1) => cracks(L1, ctx));
    if (p.shards) F.part((L1) => shards(L1, ctx.T, p.shards));
  },
  glow: (L, ctx) => { if (ctx.p.spray !== undefined) spray(L, ctx); if (ctx.p.thrust) streak(L, ctx, ctx.p.thrust); },
});
const R = plateRig(cfg(ICE, HELM, false)), RG = plateRig(cfg(GLAZE, HELM, false)), RB = plateRig(cfg(IRON, HELM_BARE, true));
// the empty helm where it landed, on its back plate: the crown to the rear, its rim standing on end, the face turned up
// with the sight band running down from it and the breath ridge along it; the neck open toward the front, dark inside,
// its far lip catching the light
const FALLEN = Array.from({ length: 10 }, (_, y) => Array.from({ length: 13 }, (_, x) => {
  if ((x === 0 || x >= 11) && (y === 0 || y === 9)) return '.';
  if (x === 0) return '1';
  if (x === 1) return y === 9 ? '2' : '4';
  if (x === 4 && y < 5) return y === 1 ? 'E' : y === 2 ? 'e' : 'k';
  if (x <= 9) return y === 0 ? '5' : y === 1 ? '4' : y === 2 && x > 5 ? '5' : y === 3 && x > 5 ? '2' : y === 9 ? '1' : y > 6 ? '2' : '3';
  if (x === 10) return y === 0 ? '4' : y === 9 ? '1' : '2';
  if (x === 11) return 'k';
  return y === 8 ? '3' : '5';
}).join(''));
RB.HELMS.fallen = { g: FALLEN, at: [6, FALLEN.length - 1] };
const RIGS = { ice: R, glaze: RG, bare: RB };
const { P, stepFoot } = R;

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
  return { idle, move, attack, charge, brace, hurt, death, ...plateLeap(R.cfg.stand, P, f, { k: 0.5 }) };
}
// his plate is painted a step short of white so the whitest ice is left to his rime and his lance's glint: the
// finishing pass (tools/art/foes/_polish.mjs) must not spread his lightest tone back up a step
export const kind = () => ({ ...R.kindOf(anims), draw: (p, o) => RIGS[p.rig || 'ice'].figure(p, o), extra: (atlas, meta) => { meta.kinds.glacialknight._polish = { lift: 0, spread: false }; } });
export const rig = R;
