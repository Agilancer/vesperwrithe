import { veeAt } from '../heraldry.mjs';
// The Blood-red Crossbowman (kind `redbow`, atlas foe_soldiery) on the garrison's plate rig (tools/art/foes/_plate.mjs),
// with limbs of his own: a crossbowman of Velscour's city line in the Barbican, in the line's blood red. An older man
// than the rest, grey in the beard: a cabasset of plain iron, its pear-shaped crown rising to a little stalk over a
// narrow brim, his face bare under it; a mail collar and mail sleeves, the blood-red tabard with the gilt V over a
// hauberk, a belt with the spanning hook hung from it and a box of bolts at his back hip; hose and brown boots. A
// crossbow with a stock of walnut, a short steel prod with a stirrup at its nose, a string of cord.
// He carries it loaded at the low ready. To shoot he drops to one knee and lays the stock along his cheek, the bolt
// under his eye, and holds (the tell); he looses, the string snapping forward and the bow kicking; then, still on his
// knee, he stands the bow on its nose before him, clear of his body, his toe in the stirrup, leans over it and catches
// the string with the claw off his belt, drawing it half way up the stock; rises off the knee with the string on the
// nut and the claw hung back, and takes another bolt from the box.
// To die, the blow jerks the bow up and it looses at the sky; his knees go, he drops onto them and falls back over his
// heels, and lies on his back with his knees drawn up, the bow fallen past his feet on its butt and one tip of its prod
// (the prod and its string still spread, so it reads as a crossbow), and the cabasset rolled off behind on its crown.
// Timing and events are the old clip's to the tick (src/foes/soldiery.js reads them; soldiery.mjs puts them in the
// family's form): the bolt leaves from rel [25, -37] on the loose.
import { traversal } from './_plated.mjs';
import { plateRig, ENV, HERO, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, px, bar, blend, litSide, bayer, unit, dot2, neg, L2, VOID, snapU, shear, quarter } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const BL = PH.blood, MT = PH.plate, LT = PH.leather, HO = PH.hose, BN = PH.bone, WD = ENV.wood, GD = ENV.gold, IR = ENV.iron, SK = HERO.skin, RP = PH.rope;
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));
const up = (u) => [u[1], -u[0]];   // the side of a weapon held level that faces the sky
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }
// mail: rows of links, a lit link on every other pixel, staggered row to row, on a ground a step darker
const mail = (x, y, lo, hi) => (((x + (y >> 1)) & 1) === 0 && (y & 1) === 0 ? hi : lo);

// ---- the head, facing forward (right): a cabasset of plain iron, its crown rising to a stalk, lit toward the front,
// over a narrow brim that throws his brow into shadow; a weathered face, a dark eye under the brim, a strong nose, a
// short grey beard and moustache; cropped grey hair at the nape over the ear. 0-6 the iron; a s S T the skin (shadow to
// lit), k the eye, h H the hair, b B W the beard (dark, mid, lit), e the ear
const HEAD = { at: [6, 15], shear: 0.2, g: [
  '......3.......',
  '.....234......',
  '....12345.....',
  '....123455....',
  '...1223455....',
  '...11233455...',
  '...11223445...',
  '.0112223334455',
  '..1000000000..',
  '..hhhaasSSTT..',
  '..hhesasSkTT..',
  '..hheaasSSSTT.',
  '..hhhaasSSS...',
  '...hhbaWWWB...',
  '...hbBWWWWWB..',
  '....bBBWWB....',
  '.....bbBb.....'] };
const HEADPAL = { a: SK[0], s: SK[1], S: SK[2], T: SK[3], k: VOID, h: BN[1], H: BN[2], e: SK[1], b: BN[1], B: BN[2], W: BN[3] };
// bare-headed, the cabasset gone: cropped grey hair over the crown
const BARE = { at: HEAD.at, shear: HEAD.shear, g: [
  '..............', '..............', '..............', '..............', '..............', '..............',
  '....hhhHH.....',
  '...hhhhHHH....',
  '..hhhhhHHHs...',
  ...HEAD.g.slice(9)] };
const HEADPALB = { ...HEADPAL, h: BN[1], H: BN[2] };
// the cabasset alone, knocked loose: as worn, tipped, and over on its crown
const HAT = { at: [7, 8], g: HEAD.g.slice(0, 9) };
const HATS = { up: HAT, tilt: shear(HAT, -0.4), over: { at: [7, HAT.g.length], g: [...HAT.g].reverse().map((r) => r.replace(/[0-6]/g, (c) => String(clamp(6 - +c, 0, 5)))) } };
const HATI = Object.fromEntries(Object.entries(HATS).map(([k, v]) => [k, grid(v.g, Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((i) => [String(i), MT[i]])))]));
function hatAt(L, T, [x, h, key]) { const S = HATS[key], q = T([x, -h]); L.blit(HATI[key], Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1])); }

// ---- gloves of brown leather pixelled as grids at eight angles
const HANDS = {
  fist: { r: ['2344.', '23443', '1233.', '.12..'], dr: ['23...', '2344.', '.2343', '..12.'], d: ['233', '234', '233', '.2.'] },
  open: { r: ['2344..', '234434', '123332', '.1....'], dr: ['23....', '2344..', '.23443', '..1.32'], d: ['233', '234', '2.3', '2.3'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = HANDS[shape] || HANDS.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-4]/g, (c) => String(clamp(5 - +c, 1, 4))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + 1 - (far ? 1 : 0), 0, 5)]]))), r = { img, c: [img.w / 2, img.h / 2] };
  HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }

// ---- the arms: mail sleeves to the wrist, a leather cuff at the glove
function arm(L, T, a, g, far, o) {
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), uf = unit(el, hd), wr = add(hd, uf, -1.4);
  const sleeve = (p0, p1, w0, w1, a0, a1) => R.piece(L, p0, p1, lit(perp(unit(p0, p1))), (t) => { const w = lerp(w0, w1, t); return [w, -w]; }, {
    far, a0, a1, extra: (aa, b, t, dl, dd) => { if (dl < 1) return 3; if (dd < 1) return 1; return 2; },
  });
  sleeve(sh, el, 2.4, 2.1, -1, 0.6); sleeve(el, wr, 2.1, 1.7, -0.6, 0.4);
  { const box = (p0, p1, w) => { const u = unit(p0, p1), n = perp(u), l = len(sub(p1, p0)); local(L, p0, u, n, l + 4, (aa, b, x, y) => (aa > 0.4 && aa < l - 0.2 && Math.abs(b) < w - 1 && L.a(x, y) && L.get(x, y) === col(MT, 2, far) ? mail(x, y, col(MT, 2, far), col(MT, 3, far)) : 0)); };
    box(sh, el, 2.2); box(el, wr, 1.9); }
  { const n = perp(uf), ls = litSide(n); local(L, wr, uf, n, 4, (aa, b) => { if (aa < -1.2 || aa > 0.8 || Math.abs(b) > 1.8 + Math.max(0, -aa) * 0.6) return 0; return col(LT, b * ls > 0.6 ? 4 : aa < -0.7 ? 1 : 3, far); }); }
  hand(L, hd, uf, o.hand, far);
}

// ---- the legs: hose of grey-violet, brown boots to under the knee with the top turned down
const BOOT = {
  flat: { at: [2, 1], g: ['.343......', '.2443.....', '.23443....', '.2334443..', '1223333444', '.11111111.'] },
  tip: { at: [2, 1], g: ['.343....', '.2443...', '.23444..', '.123444.', '..123344', '...11222'] },
  heel: { at: [2, 1], g: ['.343...4', '.2443.44', '.234444.', '.123331.', '.1111...'] },
  down: { at: [2, 2], g: ['.443', '3443', '2343', '2342', '2332', '1231', '.12.'] },
  // kneeling, the toes turned under on the floor and the sole up behind
  kneel: { at: [3, 2], g: ['....343.', '...23443', '..123344', '1122233.', '.1111...'] },
};
const BOOTI = {}; const bootImg = (key, far) => BOOTI[key + far] || (BOOTI[key + far] = grid(BOOT[key].g, Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + (far ? 0 : 1), 0, 5)]]))));
function leg(L, T, g, lg, far, p) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  R.piece(L, hp, kn, fr, (t) => [lerp(2.9, 2.2, t), -lerp(3.2, 2.3, t)], { far, ramp: HO, a0: -1.5, a1: 0.8, extra: (a, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2 ? 3 : 2) });
  R.piece(L, kn, an, fr, (t) => [lerp(2.5, 1.9, t), -(lerp(2.4, 1.8, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.0)], {
    far, ramp: LT, a0: 0.4, a1: 1,
    extra: (a, b, t, dl, dd) => (a < 2.4 ? (a < 0.9 ? 2 : dl < 1.2 ? 5 : 4) : dl < 1 ? 4 : dd < 1 ? 1 : 2),
  });
  const key = lg.pitch === 'kneel' ? 'kneel' : lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (the rig's units: up the spine 0-18, forward / back): a man in mail under a tabard
const prof = {
  front: (u) => (u < 4 ? 4.0 : u < 8 ? lerp(4.0, 4.6, (u - 4) / 4) : u < 13 ? lerp(4.6, 5.2, (u - 8) / 5) : u < 15.5 ? lerp(5.2, 4.6, (u - 13) / 2.5) : lerp(4.6, 3.2, (u - 15.5) / 2.9)),
  back: (u) => (u < 4 ? -4.4 : u < 8 ? lerp(-4.4, -4.2, (u - 4) / 4) : u < 14.5 ? lerp(-4.2, -5.4, (u - 8) / 6.5) : lerp(-5.4, -3.4, (u - 14.5) / 3.9)),
};
// Gilt horns on the breast, in the guard's local coordinates.
const device = veeAt(7, 0, 0);
const vee = (u, v) => device(Math.round(v - 2.3), Math.round(16 - u));

const R = plateRig({
  M: MT, k: 1, wide: 0.92, chest: 1, pauldron: 0, neck: 0.5, shN: -1.4, shF: 2, rim: 4,
  B: { T: 17, UA: 8.6, FA: 8, TH: 15, SH: 14.5 },
  helm: { ...HEAD, pal: HEADPAL },
  prof, arm, leg, hand,
  stand: { hip: [0, 31], lean: 3, curl: 1, anT: [4, 33], w: 80, both: 7, hn: 'fist', hf: 'fist', fn: [6, 0, 0], ff: [-6, 0, 0], bolt: 1 },
  wlen: 18,
  springs: { sk: ['hip', 0.09, 0.22, 1.3, 0.5] },
  weapon: (L, h, u, p) => crossbow(L, h, u, p),
  torso: ({ u, v, df, db, s, bl, x, y }) => {
    // the mail collar about the neck
    if (u > 16.4) return u > 17.6 ? MT[1] : mail(x, y, MT[2], MT[db < 1.5 ? 2 : 3]);
    // the belt of brown leather, its buckle gilt
    if (u > bl - 0.7 && u < bl + 0.9) { if (v > 1.6 && v < 3.2) return GD[u > bl + 0.1 ? 4 : 2]; return LT[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    if (vee(u, v)) return GD[df < 2.2 ? 4 : u > 11.6 ? 3 : 2];
    if (df < 1) return BL[4];
    if (db < 1) return BL[0];
    if (db < 2.2) return BL[1];
    return BL[s < -0.2 ? 2 : 3];
  },
  skirt: (L, { T, g, p }) => { if (!p.noSkirt) { tabardSkirt(L, T, g, p); hook(L, T, g, p); } },
  skirtSep: BL[0],
  back: (L, { T, g, p }) => boltBox(L, T, g, p),
  backSep: LT[0],
  front: (L, ctx) => { const { T, p, g } = ctx; if (p.xbAt) { const [x, h, w] = p.xbAt; crossbow(L, T([x, -h]), snapU(dir(w)), { ...p, lying: p.xbLie }); } hook(L, T, g, p, true); if (p.claw) claw(L, T([p.claw[0], -p.claw[1]])); if (p.hat) hatAt(L, T, p.hat); if (p.handBolt) handBolt(L, T(g.armN.hand), p.handBolt); },
  // the string, after the ink: one pixel, never outlined
  glow: (L, ctx) => strings(L, ctx),
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

function tabardSkirt(L, T, g, p) {
  const sw = clamp(p.sk || 0, -5, 6), a = g.at(2.0, 0.1), ln = p.skl ?? 12, dv = p.skDir || [0, 1], dn = [-dv[1], dv[0]];
  const b = add(add(a, dv, ln), dn, -(0.4 - sw * 0.5)), m = add(add(a, dv, ln * 0.5), dn, -(0.3 - sw * 0.15));
  ribbon(L, [T(a), T(m), T(add(b, dv, 1.6))], [8.6, 9.2, 9.6], (s, uu, x, y) => (uu > ln - 0.4 ? (s > 0.6 ? MT[1] : mail(x ?? 0, y ?? 0, MT[2], MT[3])) : 0), { flat: true });
  ribbon(L, [T(a), T(m), T(b)], [9, 9.6, 10.2], (s, uu) => {
    if (uu > ln - 1.2) return BL[s < -0.3 ? 2 : 1];                                   // the hem banded in dark blood
    if (s > 0.7) return BL[0];
    if (s < -0.72) return BL[4];
    if (Math.abs(s - 0.18) < 0.12 && uu > 2.5) return BL[1];                          // a fold
    return BL[s < -0.25 ? 3 : 2];
  }, { flat: true });
}
// the spanning hook: an iron claw on a short strap from the belt's front, its two tines turned up
function hook(L, T, g, p, after) {
  if (p.noHook || !!p.hookTo !== !!after) return;
  const top = T(g.at(2.4, 3.2)), dn = p.hookTo ? T([p.hookTo[0], -p.hookTo[1]]) : add(top, [0.3, 4.4]);
  ribbon(L, [top, dn], [1.2, 1.2], () => LT[p.hookTo ? 4 : 2], { flat: true });
  const q = [Math.floor(dn[0]), Math.floor(dn[1])];
  L.px(q[0], q[1], IR[3]); L.px(q[0] + 1, q[1], IR[4]); L.px(q[0] - 1, q[1], IR[2]); L.px(q[0] + 1, q[1] - 1, IR[4]); L.px(q[0] - 1, q[1] - 1, IR[2]);
}
// the box of bolts at his back hip: a squared case of leather, its flap open, the bolts' pale fletchings standing in it
function boltBox(L, T, g, p) {
  if (p.noBox) return;
  const a = T(g.at(2.6, -6.2)), ax = unit([0, 0], g.u1), n = perp(ax), ls = litSide(n), top = add(a, ax, 3.2);
  for (const [off, ln] of [[-1, 2.6], [0.6, 3.4], [2, 2.4]]) { const s0 = add(top, n, off); ribbon(L, [s0, add(s0, ax, ln)], [1.4, 1.4], (s) => BN[ln > 3 ? 4 : 3], { flat: true }); }
  ribbon(L, [add(a, ax, -6), top], [5, 5.4], (s, uu) => (uu > 8.4 ? LT[3] : uu < 1 ? LT[1] : LT[s * ls > 0.5 ? 4 : s * ls > -0.4 ? 3 : 2]), { flat: true });
}

// ---- the crossbow: a stock of walnut, deep at the butt where it lies on his cheek, the nut a pale stud on top, the long
// iron trigger under it; a short steel prod across the nose, its arms swept back, and an iron stirrup in front of it; a
// bolt laid in the groove, its head past the stirrup. h: where his near hand grips the stock's wrist; u: toward the nose.
const BUTT = 8, NOSE = 15, PROD = 13, NUT = 3, BOLT0 = 2, BOLT1 = 19;
function crossbow(L, h, u, p) {
  const n = up(u), dm = p.far ? 1 : 0, ls = litSide(n);
  // the stock: deeper at the butt, the comb lit along its top
  local(L, h, u, n, NOSE + BUTT + 2, (a, b) => {
    if (a < -BUTT || a > NOSE) return 0;
    const top = a < -3 ? 1.6 : 1.1, bot = a < -3 ? -2.2 + (a + BUTT) * 0.06 : -1.1; if (b > top || b < bot) return 0;
    const s = b * ls;
    if (a < -BUTT + 0.8) return WD[1];                                                    // the butt's end grain
    return WD[clamp((s > top - 0.7 ? 5 : s > 0 ? 4 : s > bot + 0.8 ? 3 : 2) - dm, 0, 5)];
  });
  // the trigger: a long iron lever under the stock, back toward the butt
  bar(L, add(add(h, u, -1), n, -1.8), u, -6, 0, 0.3, () => IR[2]);
  // the nut
  px(L, ...add(add(h, u, NUT), n, 1.4), BN[3]);
  // the prod, its arms swept back toward him; drawn: the arms bent back further
  const pw = 6, sp = p.lying ? 2.2 : p.loosed ? 1.2 : 2.6, pc = add(h, u, PROD), ta = add(add(pc, n, pw), u, -sp), tb = add(add(pc, n, -pw), u, -sp);
  ribbon(L, [ta, add(pc, u, 0.6), tb], [1.2, 2.2, 1.2], (s) => (s * ls > 0.2 ? MT[5] : s * ls > -0.3 ? MT[4] : MT[2]), { flat: true });
  // the stirrup in front of it
  local(L, add(h, u, NOSE + 1.6), u, n, 4, (a, b) => { const e = (a / 2.2) ** 2 + (b / 1.9) ** 2; return e < 1 && e > 0.32 ? IR[b * ls > 0 ? 4 : 2] : 0; });
  // the bolt in the groove
  if (p.bolt && !p.loosed) {
    const q0 = add(add(h, u, BOLT0), n, 1.6);
    ribbon(L, [q0, add(q0, u, BOLT1 - BOLT0 - 3)], [1, 1], () => WD[4], { flat: true });
    ribbon(L, [add(q0, u, BOLT1 - BOLT0 - 3.4), add(q0, u, BOLT1 - BOLT0)], [2.2, 0.6], (s) => (s * ls > 0 ? HERO.steel[3] : HERO.steel[1]), { flat: true });
    ribbon(L, [q0, add(q0, u, 2.2)], [2.2, 2.2], (s) => BN[s * ls > 0 ? 4 : 2], { flat: true });
  }
}
// the string: from each tip of the prod to the nut (spanned), straight across the tips (loosed), or to the hook at his
// belt (being spanned, p.spanTo [x, h]); just loosed it shivers, a broken line a pixel ahead
function strings(L, ctx) {
  const { T, g, p } = ctx; if (p.wn === null && !p.xbAt) return;
  let h, u;
  if (p.xbAt) { const [x, hh, w] = p.xbAt; h = T([x, -hh]); u = snapU(dir(w)); } else { h = T(g.armN.hand); u = g.wu; }
  const pw = 6, n = up(u), sp = p.xbLie ? 2.2 : p.loosed ? 1.2 : 2.6, pc = add(h, u, PROD), ta = add(add(pc, n, pw), u, -sp), tb = add(add(pc, n, -pw), u, -sp);
  const to = p.spanTo ? T([p.spanTo[0], -p.spanTo[1]]) : p.loosed ? null : add(add(h, u, NUT + 0.6), n, 1);
  const c = RP[4], c2 = RP[3], fl = (x, y) => y >= ctx.F.oy;
  if (to) { line1(L, ta, to, c, fl); line1(L, to, tb, c2, fl); } else line1(L, ta, tb, c, fl);
  if (p.twang) { const o = [Math.round(u[0] * 1.6), Math.round(u[1] * 1.6)]; line1(L, add(ta, o), add(tb, o), RP[2], (x, y) => fl(x, y) || (x + y) % 2 === 0); }
}
function line1(L, a, b, c, skip) {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.max(Math.abs(dx), Math.abs(dy)) | 0;
  for (let i = 0; i <= n; i++) { const x = Math.floor(a[0] + (dx * i) / Math.max(1, n)), y = Math.floor(a[1] + (dy * i) / Math.max(1, n)); if (!skip || !skip(x, y)) L.px(x, y, c); }
}
// the spanning claw in his fist: an iron shank down from the glove to a crossbar, two tines turned under the string
// (q: where the string is caught, between the tines)
function claw(L, q) {
  const x = Math.floor(q[0]), y = Math.floor(q[1]);
  for (const [dx, dy, c] of [[0, -3, IR[3]], [0, -2, IR[4]], [-1, -1, IR[2]], [0, -1, IR[3]], [1, -1, IR[4]], [-1, 0, IR[2]], [1, 0, IR[4]], [-1, 1, IR[1]], [1, 1, IR[3]]]) L.px(x + dx, y + dy, c);
}
// a bolt in his fingers, drawn from the box: [angle]
function handBolt(L, hd, [w]) { const u = snapU(dir(w)); ribbon(L, [add(hd, u, -2), add(hd, u, 9)], [1, 1], () => WD[4], { flat: true }); ribbon(L, [add(hd, u, 8.6), add(hd, u, 11)], [2, 0.6], () => HERO.steel[3], { flat: true }); ribbon(L, [add(hd, u, -2.4), add(hd, u, -0.4)], [2, 2], () => BN[3], { flat: true }); }

R.HELMS.bare = { ...BARE, pal: HEADPALB }; R.HELMS.bareBack = shear(BARE, -0.3);
{ const q = quarter(BARE.g); R.HELMS.bareLie = { g: q, at: [BARE.g.length - 2, 8] }; }

// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, 0, 0] : j === W.pl - 1 ? [x + 2, 2, 16] : q; };

// at rest and on the march his near shoulder is turned back, the elbow behind him, so the breast and its V show
const TW = -1.2;
function anims() {
  // idle: the low ready, the bow loaded and carried across his body, its nose down before him; he breathes
  const idle = { loop: true, frames: [
    f(12, P({ tw: TW })),
    f(8, P({ tw: TW, hy: -1, anT: [4, 33.5] })),
    f(12, P({ tw: TW, hip: [0, 30.5], anT: [4, 32.5], curl: 1.6 })),
    f(8, P({ tw: TW, anT: [4, 33.5] })),
  ] };
  // walk: the line's march, each foot planted five frames of eight against the pace; the bow rides the step
  const W = { adv: 3.25, x0: 6, n: 8, pl: 5, lift: [3, 5, 2.8] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(5, P({
    hip: [0, 31 + bob[i]], lean: 5 + roll[i] * 2, tw: roll[i] + TW, fn: plant(i), ff: plant(i + 4),
    anT: [4 + roll[i], 33 + bob[(i + 7) % 8]],
  }), { adv: 3.25 })) };

  // the shot: he drops to one knee, bringing the bow up; lays the stock along his cheek, the bolt under his eye, and
  // holds (the tell); looses: the string snaps forward and shivers; the bow kicks up; he gets up with it nose down
  const FN = GUARD.fn, KN = { fn: [8, 0, 0], ff: [-15, 0.4, 'kneel'], skl: 8 };
  const a0 = P({ ...KN, hip: [-1, 21], lean: 6, curl: 2, anT: [11, 30], w: 83, both: 6, ht: 2 });
  const aim = { ...KN, hip: [-1, 16], lean: 9, curl: -3, anT: [15, 35.5], w: 90, both: 5.5, ht: 3 };
  const a1 = P({ ...aim, anT: [15, 34.5], hip: [-1, 16.5] });
  const a2 = P(aim);
  const a3 = P({ ...aim, hip: [-2, 16], lean: 7, loosed: 1, twang: 1, bolt: 0 });
  const a4 = P({ ...aim, hip: [-2, 16.5], lean: 5, curl: -5, anT: [13.5, 37.5], w: 104, ht: -2, loosed: 1, bolt: 0 });
  // still on his knee he stands the bow on its nose before him, clear of his body, the toe of his front boot in the
  // stirrup; leans over it, the far hand on the butt holding it upright, and catches the string with the claw in his
  // near hand, drawn half way up the stock; then rises off the knee, the string drawn onto the nut, the claw hung back
  // on his belt, and reaches back to the box for a bolt
  const XB = [17, 18.5, 0];
  const a5 = P({ fn: [10, 1, 0], ff: [-15, 0.4, 'kneel'], skl: 8, hip: [-4, 17], lean: 52, curl: 8, wn: null, both: undefined, xbAt: XB, anT: [16.5, 15], afT: [17, 25], hn: 'fist', hf: 'fist', loosed: 0, spanTo: [17, 11.5], claw: [17, 11.5], noHook: 1, bolt: 0, ht: 12 });
  const a6 = P({ fn: [10, 1, 0], ff: [-11, 0, 0], skl: 9, hip: [-2, 25], lean: 16, curl: 4, wn: null, both: undefined, xbAt: XB, afT: [16, 25.5], anT: [-7, 22], hn: 'fist', hf: 'fist', bolt: 0, handBolt: [160], ht: 6 });
  const a7 = { ...mix(P({ bolt: 1 }), P({ hip: [-1, 30], lean: 6, anT: [6, 28], w: 60, both: 6 }), 0.4), bolt: 1, fn: [7, 2, 16], ff: GUARD.ff };
  const attack = { loop: false, frames: [
    f(6, a0), f(5, a1), f(24, a2, { ev: { tell: 1 } }), f(3, a3, { rel: [25, -37] }), f(8, a4),
    f(10, a5), f(10, a6), f(6, a7),
  ] };

  // hurt: the blow rocks him back on his heels, the bow's nose thrown up, the head snapped back; he comes back
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 31], lean: -9, curl: -6, anT: [4, 33], w: 120, ht: -12, fn: [7, 2, -14] })),
    f(8, P({ hip: [-2, 31], lean: -2, curl: -2, anT: [5, 31], w: 95, ht: -4 })),
  ] };

  // death: the blow jerks the bow up and his fingers close: it looses at the sky; his knees go and he drops onto them,
  // the bow falling from his hands; he falls back over his heels, the arms flung back, his knees jerking up as his back
  // hits the floor, and lies with them drawn up, the cabasset rolled off behind him and the bow past his feet
  const open = { hn: 'open', hf: 'open', wn: null, both: undefined };
  const d0 = P({ hip: [-3, 31], lean: -10, curl: -8, anT: [7, 38], w: 130, ht: -14, fn: [7, 2.5, -16] });
  const d1 = P({ hip: [-4, 29], lean: -14, curl: -8, anT: [8, 44], w: 150, ht: -16, loosed: 1, twang: 1, bolt: 0, fn: [7, 0, 0], ff: [-8, 0, 0], helm: 'bare', hat: [-6, 66, 'tilt'] });
  const knees = { fn: [-11, 0.4, 'kneel'], ff: [-14, 0.4, 'kneel'], skl: 8 };
  const d2 = P({ ...open, ...knees, hip: [-2, 16], lean: -12, curl: -6, an: [70, 50], af: [50, 60], ht: -10, helm: 'bare', hat: [-22, 46, 'tilt'], xbAt: [22, 20, 60], xbLie: 1, loosed: 1 });
  const d3 = P({ ...open, fn: [-11, 0.4, 'kneel'], ff: [-11.5, 0.8, 'kneel'], skl: 8, hip: [-9, 9], lean: -52, curl: -10, an: [150, 20], af: [130, 30], ht: -12, helm: 'bareBack', hat: [-36, 12, 'tilt'], xbAt: [24, 4.5, 104], xbLie: 1, loosed: 1 });
  const lie = { ...open, fn: [9, 0, 0], ff: [4, 0, 0], skl: 7, noBox: 1, hip: [-10, 5], lean: -96, curl: -4, an: [230, 20], af: [215, 30], ht: 0, helm: 'bareLie', hat: [-50, 0, 'over'], xbAt: [26, 4.5, 104], xbLie: 1, loosed: 1 };
  const d4 = P({ ...lie, hip: [-9.5, 6.5], lean: -86, fn: [-2, 1.5, 'kneel'], ff: [-5, 0.8, 'kneel'] });
  const d5 = P(lie);
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 1 }));   // jump and land: tools/art/foes/_plated.mjs
export const redbow = kind;
export const rig = R;
