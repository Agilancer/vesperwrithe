// The Wall Archer (kind `wallarcher`, atlas foe_soldiery) on the plate rig (tools/art/foes/_plate.mjs), with limbs of
// his own: a bowman of Velscour's city line on the Barbican walls, in the city's blood red. No knight and no armour but
// his hat: a kettle hat of plain steel over a red arming hood, his face bare under its brim; a quilted gambeson of
// warm grey under a short blood-red tabard struck with the gold V of the line; hose, short boots, a leather bracer on
// the bow arm and a shooting glove on the string hand; a quiver of red-fletched arrows at his back hip. A longbow of
// yew as tall as he is to the chin, its back pale sapwood, its belly dark heartwood, horn at the nocks.
// He stands at the low ready, an arrow nocked and the bow tipped forward; to shoot he raises the bow, draws to the jaw
// and holds there (the tell), the string hand by his chin and his eye along the shaft; he looses, the string hand
// flying back past his ear and the bow arm steady, and reaches back to the quiver for the next. He dies as a man shot
// off a wall: thrown back off his feet, the bow flung from his hand, he goes over backwards and lands flat; the hat
// rolls off and lies upturned beyond his head. Timing and events are the old clip's to the tick (src/foes/soldiery.js reads them;
// soldiery.mjs puts them in the family's form): the arrow leaves from rel [15, -51] on the loose.
import { traversal } from './_plated.mjs';
import { plateRig, snapU, GD, f, add, sub, len, lerp, clamp, local, px, ribbon, unit, perp, dot2, neg, L2, VOID, litSide, shear, quarter, bayer } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH, ENV, HERO } from '../palette.mjs';

const RD = PH.blood, GW = PH.rag, HO = PH.hose, LT = PH.leather, ST = PH.plate, WD = ENV.wood, BN = PH.bone, SK = HERO.skin, GO = ENV.gold;
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }

// ---- the head, facing forward (right). A kettle hat: a round crown of plain steel, a broad brim drooping fore and aft,
// lit along its top toward the front; under it a red arming hood framing the face and falling over the neck; the face
// lean, the brow in the brim's shadow, a dark eye, a straight nose, a set mouth. 0-6 the steel; a r R the hood (dark to
// lit); p q s t the skin (shadow to lit); k the eye
const HEAD = { at: [8, 16], mt: [8, 0], shear: 0.2, g: [
  '.......1223......',
  '.....11223344....',
  '....1122334455...',
  '....1122233445...',
  '...011122233444..',
  '.00111112222334455',
  '00.a0000000000.55',
  '..aarrrRpqqqss...',
  '..arrrRRpqqkst...',
  '..arrrRRaqqqsts..',
  '..arrRRRaqqqstt..',
  '..aarrRRapqqqs...',
  '...arrRRaapqps...',
  '...aarrRRaaqq....',
  '....aarrRRRa.....',
  '....aaarrRRa.....'] };
// the hood alone, the hat gone: its crown rounded over the head
const BARE = { at: HEAD.at, shear: HEAD.shear, g: [
  '.................',
  '.................',
  '.................',
  '......aarrr......',
  '....aarrrRRR.....',
  '...aarrrRRRRR....',
  '..aarrrRRRRpqs...',
  ...HEAD.g.slice(7)] };
const HEADPAL = { a: RD[1], r: RD[2], R: RD[3], L: RD[4], p: SK[0], q: SK[1], s: SK[2], t: SK[3], k: VOID };
// the kettle hat alone, knocked loose: as worn, and turned over on its crown
const HAT = { at: [9, 6], g: HEAD.g.slice(0, 6).map((r) => r.slice(0, 17)) };
const HATS = { up: HAT, tilt: shear(HAT, -0.4), over: { at: [9, 6], g: [...HAT.g].reverse().map((r) => r.replace(/[0-6]/g, (c) => String(clamp(7 - +c - 1, 0, 6)))) } };

// ---- hands: leather gloves pixelled as grids at eight angles, the knuckles catching the light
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

// ---- the arms: the gambeson's quilted sleeves, full at the shoulder, quilted across in rows; a leather bracer laced
// over the bow arm's forearm. The string arm's elbow may be set by the pose (elN [x, h]): drawn to the jaw, its upper
// arm runs back into the picture and is seen shortened
function arm(L, T, a, g, far, o) {
  const p = o.p || {}, sh = T(a.sh), hd = T(a.hand), el = !far && p.elN ? T([p.elN[0], -p.elN[1]]) : T(a.el), ua = unit(sh, el), uf = unit(el, hd);
  if (!far && p.slim) { slimArm(L, sh, el, hd, ua, uf, o.hand); return; }
  R.piece(L, sh, el, lit(perp(ua)), (t) => { const w = 2.8 + Math.sin(Math.min(1, t * 1.3) * Math.PI) * 0.5 - t * 0.5; return [w, -w]; }, {
    far, ramp: GW, a0: -1.4, a1: 0.6,
    extra: (aa, b, t, dl, dd, l) => { if (dl < 1) return 5; if (dd < 1) return 2; if (Math.abs(aa - l * 0.5) < 0.5) return 2; return dl < 2.2 ? 4 : 3; },
  });
  const wr = add(hd, uf, -1.6), fl = len(sub(wr, el));
  R.piece(L, el, wr, lit(perp(uf)), (t) => { const w = lerp(2.3, 1.8, t); return [w, -w]; }, {
    far, ramp: GW, a0: -0.8, a1: 0.4,
    extra: (aa, b, t, dl, dd) => {
      if (far && aa > fl * 0.38) return LT[dl < 1 ? 3 : dd < 1 ? 0 : Math.abs((aa % 2) - 1) < 0.3 ? 1 : 2];   // the bracer
      return dl < 1 ? 5 : dd < 1 ? 2 : dl < 2 ? 4 : 3;
    },
  });
  hand(L, hd, uf, o.hand, far);
}

// the string arm at full draw, seen end-on behind his head: a slim forearm, three pixels, from the glove back to a
// pointed elbow, lit along its top; the upper arm angled down from the elbow to the shoulder, a dark crease inside the bend
function slimArm(L, sh, el, hd, ua, uf, shape) {
  const lu = len(sub(el, sh));
  R.piece(L, sh, el, lit(perp(ua)), (t, aa) => { const w = aa > lu - 0.6 ? lerp(1.5, 0.3, clamp((aa - (lu - 0.6)) / 1.6)) : lerp(2.0, 1.5, t); return [w, -w]; }, {
    ramp: GW, a0: -1.2, a1: 1.0,
    extra: (aa, b, t, dl, dd, l) => (dd < 1.2 && aa > l - 2.8 ? 0 : dl < 1 ? 3 : dd < 1 ? 1 : 2),
  });
  const wr = add(hd, uf, -1.6);
  R.piece(L, el, wr, lit(perp(uf)), (t, aa) => { const w = aa < 1.4 ? lerp(0.3, 1.5, clamp((aa + 1.2) / 2.6)) : 1.5; return [w, -w]; }, {
    ramp: GW, a0: -1.2, a1: 0.4,
    extra: (aa, b, t, dl, dd) => (dl < 1 ? 5 : dd < 1 ? 2 : 3),
  });
  // the crease: two dark pixels inside the bend, where the forearm folds against the upper arm
  const bis = unit([0, 0], add(unit(el, sh), unit(el, hd)));
  for (const r of [1.2, 2.2]) { const q = add(el, bis, r), x = Math.floor(q[0]), y = Math.floor(q[1]); if (L.a(x, y)) L.px(x, y, GW[1]); }
  hand(L, hd, uf, shape, false);
}

// ---- the legs: hose of dark violet-grey, short boots of brown leather turned down at the ankle
const BOOT = {
  flat: { at: [2, 1], g: ['.343......', '.2443.....', '.23443....', '.2334443..', '1223333444', '.11111111.'] },
  tip: { at: [2, 1], g: ['.343....', '.2443...', '.23444..', '.123444.', '..123344', '...11222'] },
  heel: { at: [2, 1], g: ['.343...4', '.2443.44', '.234444.', '.123331.', '.1111...'] },
  down: { at: [2, 2], g: ['.443', '3443', '2343', '2342', '2332', '1231', '.12.'] },
};
const BOOTI = {}; const bootImg = (key, far) => BOOTI[key + far] || (BOOTI[key + far] = grid(BOOT[key].g, Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + (far ? 0 : 1), 0, 5)]]))));
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  R.piece(L, hp, kn, fr, (t) => [lerp(3.0, 2.3, t), -lerp(3.3, 2.4, t)], { far, ramp: HO, a0: -1.5, a1: 0.8, extra: (aa, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2 ? 3 : 2) });
  R.piece(L, kn, an, fr, (t) => [lerp(2.4, 1.9, t), -(lerp(2.3, 1.8, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.0)], {
    far, ramp: HO, a0: -0.3, a1: 1,
    extra: (aa, b, t, dl, dd, l) => {
      if (t > 0.62) { const c = aa < l * 0.62 + 1.1; return LT[clamp((c ? (dl < 1.2 ? 4 : 3) : dl < 1 ? 4 : dd < 1 ? 1 : 2) - (far ? 1 : 0), 0, 5)]; }   // the boot and its turned top
      return dl < 1 ? 4 : dd < 1 ? 1 : 2;
    },
  });
  const key = lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (up the spine 0-18, forward / back): a padded gambeson, full in the chest, a straight back
const prof = {
  front: (u) => (u < 3 ? 4.3 : u < 7.5 ? lerp(4.3, 4.9, (u - 3) / 4.5) : u < 11.5 ? lerp(4.9, 5.7, Math.sin(((u - 7.5) / 4) * Math.PI / 2)) : u < 15.5 ? lerp(5.7, 4.9, (u - 11.5) / 4) : lerp(4.9, 3.2, (u - 15.5) / 2.9)),
  back: (u) => (u < 4 ? -4.6 : u < 8 ? lerp(-4.6, -4.4, (u - 4) / 4) : u < 15 ? lerp(-4.4, -5.6, (u - 8) / 7) : lerp(-5.6, -3.4, (u - 15) / 3.4)),
};
// the tabard over it: blood red, its front plane lit, the side in shadow; the gold V of the line across the chest; a
// leather belt slung over it with a gilt buckle; the hood's red cape over the shoulders
function torso({ u, v, df, db, bl }) {
  if (u > 15.6) return RD[df < 1.2 ? 3 : db < 1 ? 1 : 2];                                    // the hood's cape
  if (u > 15.0) return RD[0];                                                                // its hem
  if (u > bl - 0.8 && u < bl + 0.9) { if (v > 1.2 && v < 3.0) return GO[u > bl ? 4 : 2]; return LT[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
  // the V: two bands of gold from the shoulders' line down to a point low on the chest
  const vy = 9.6 + Math.abs(v - 1.6) * 1.25;
  if (u > 8.6 && u < 14.6 && u > vy - 0.55 && u < vy + 0.75) return GO[v > 1.6 ? (u > vy ? 4 : 3) : u > vy ? 3 : 2];
  if (df < 1) return RD[4];
  if (df < 2.2 && u > 6) return RD[4];
  if (db < 1) return RD[1];
  return RD[db < 2.4 ? 2 : 3];
}

// ---- the bow: a longbow of yew, LH px a limb from the grip. Each limb a constant-length arc bent back toward the
// string side, more as it is drawn (d 0 braced .. 1 full draw); its back (the side away from him) pale sapwood lit along
// its edge, its belly dark heartwood; a leather grip; horn at the nocks. at: the grip (screen), a: the bow's axis (deg
// from straight up, + its top tipped forward), nk: the nock (screen) where the string is held, or none
const LH = 22;
function limb(at, ax, bk, sgn, d) {
  const pts = [at], n = 12, TH = 0.22 + 0.62 * d; let q = at;
  for (let i = 1; i <= n; i++) { const s = i / n, ph = TH * Math.pow(s, 1.5), u = add([Math.cos(ph) * ax[0] * sgn, Math.cos(ph) * ax[1] * sgn], bk, Math.sin(ph)); q = add(q, u, LH / n); pts.push(q); }
  return pts;
}
function bowGeo(at, a, d) {
  const r = (a * Math.PI) / 180, ax = [Math.sin(r), -Math.cos(r)], bk = [-Math.cos(r), -Math.sin(r)];
  const top = limb(at, ax, bk, 1, d), bot = limb(at, ax, bk, -1, d);
  return { ax, bk, top, bot, tt: top[top.length - 1], bt: bot[bot.length - 1] };
}
function drawBow(L, B) {
  // the ribbon's s runs along the left-hand normal of each limb's way out from the grip: for the upper limb that is
  // the bow's back (away from him), for the lower its belly
  for (const [pts, sg] of [[B.top, 1], [B.bot, -1]]) {
    const w = pts.map((_, i) => lerp(2.7, 1.1, i / (pts.length - 1)));
    ribbon(L, pts, w, (s, uu) => {
      const b = s * sg;
      if (uu < 2.2) return LT[b > 0.2 ? 4 : b > -0.5 ? 3 : 2];                                // the grip's wrap
      if (uu > LH - 1.4) return BN[b > 0 ? 4 : 3];                                            // horn at the nock
      return b > 0.35 ? WD[5] : b > -0.3 ? WD[4] : WD[2];
    }, { flat: true });
  }
}

// ---- the quiver at his back hip: a leather tube slung from the belt, its mouth up and back, three red-fletched shafts
function quiver(L, T, g, p) {
  if (p.noQuiver) return;
  const b0 = T(g.at(-6.5, -4.6)), m0 = T(g.at(5.6, -7.6)), ax = unit(b0, m0), n = perp(ax), ls = litSide(n);
  for (const [off, ln] of [[-1.1, 4.4], [0.9, 5.6]].slice(0, p.qn ?? 2)) {
    const s0 = add(m0, n, off), s1 = add(s0, ax, ln);
    ribbon(L, [s0, s1], [1, 1], () => WD[3], { flat: true });
    ribbon(L, [add(s1, ax, -2.2), add(s1, ax, 0.2)], [2, 2], (s) => RD[s * ls > 0 ? 4 : 2], { flat: true });
  }
  ribbon(L, [b0, m0], [3.4, 4.2], (s, uu) => (uu > len(sub(m0, b0)) - 1.2 ? LT[s * ls > 0 ? 3 : 2] : LT[s * ls > 0.45 ? 4 : s * ls > -0.45 ? 3 : 1]), { flat: true });
}
// ---- a nocked arrow: from the nock along u, ARW long; a red fletching at the nock, a steel head at the point
const ARW = 20;
function arrow(L, nk, u, o = {}) {
  const pt = add(nk, u, o.len || ARW);
  ribbon(L, [add(nk, u, 0.5), add(pt, u, -2.4)], [1.2, 1.2], () => WD[4], { flat: true });
  ribbon(L, [add(pt, u, -3), pt], [2.4, 0.6], (s) => (s > 0 ? HERO.steel[3] : HERO.steel[1]), { flat: true });
  ribbon(L, [add(nk, u, 0.6), add(nk, u, 3.4)], [2.6, 2.6], (s) => RD[s > 0 ? 4 : 3], { flat: true });
}
// the next arrow drawn up out of the quiver: its head still inside, the shaft from the quiver's mouth to his glove, the
// red fletching above it; the glove stamped again over the shaft
function drawOut(L, { T, g, p }) {
  const m0 = T(g.at(5.6, -7.6)), hd = T(g.armN.hand), u = unit(m0, hd);
  ribbon(L, [add(m0, u, -0.5), add(hd, u, 3.6)], [1.2, 1.2], () => WD[4], { flat: true });
  ribbon(L, [add(hd, u, 0.8), add(hd, u, 3.6)], [2.6, 2.6], (s) => RD[s > 0 ? 4 : 3], { flat: true });
  hand(L, hd, unit(g.armN.el, hd), p.hn, false);
}
// arrows slid half out of the quiver's mouth as he fell, fletching first (they ride in it point down): [angle, length out]
function slidOut(L, { T, g, p }) {
  const m0 = T(g.at(5.6, -7.6));
  for (const [a, ln] of p.qOut) {
    const r = (a * Math.PI) / 180, u = snapU([Math.sin(r), -Math.cos(r)]), e = add(m0, u, ln);
    ribbon(L, [m0, add(e, u, -0.4)], [1.2, 1.2], () => WD[4], { flat: true });
    ribbon(L, [add(e, u, -3.2), e], [2.6, 2.6], (s) => RD[s > 0 ? 4 : 3], { flat: true });
  }
}
// a clean one-pixel line: one pixel to a step of its long axis, so it never doubles
function line1(L, a, b, c, skip) {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)));
  for (let i = 0; i <= n; i++) { const x = Math.floor(a[0] + (dx * i) / Math.max(1, n)), y = Math.floor(a[1] + (dy * i) / Math.max(1, n)); if (!skip || !skip(x, y)) L.px(x, y, c); }
}

const R = plateRig({
  M: ST, k: 1, wide: 1, chest: 1, pauldron: 0, neck: 0.4, shN: -1.4, shF: 1.8, rim: 4,
  B: { T: 17, UA: 8.4, FA: 7.8, TH: 15, SH: 14.5 },
  helm: { ...HEAD, pal: HEADPAL },
  prof, arm, leg, hand, torso,
  stand: { hip: [0, 32], lean: 2, curl: 1, anT: [1.5, 35], afT: [12, 33], hn: 'fist', hf: 'fist', fn: [6, 0, 0], ff: [-7, 0, 0], ba: 18, bd: 0.05, nk: 1, ar: 1 },
  springs: { sk: ['hip', 0.09, 0.22, 1.3, 0.5] },
  // the tabard's skirt: front and back panels over the thighs, red, hemmed in pale red, a beat behind the hips
  skirt: (L, { T, g, p }) => {
    if (p.noSkirt) return;
    const sw = clamp(p.sk || 0, -5, 6), a = g.at(2.0, 0.2), ln = p.skl ?? 11, dv = p.skDir || [0, 1], dn = [-dv[1], dv[0]];
    const b = add(add(a, dv, ln), dn, -(0.4 - sw * 0.5)), m = add(add(a, dv, ln * 0.5), dn, -(0.3 - sw * 0.15));
    ribbon(L, [T(a), T(m), T(b)], [9.6, 10.2, 10.8], (s, uu) => {
      if (uu > ln - 3 && Math.abs(s + 0.05) < (uu - (ln - 3)) * 0.08) return 0;
      if (uu > ln - 1) return RD[s < -0.3 ? 5 : s > 0.5 ? 2 : 4];
      if (s > 0.7) return RD[1];
      if (s < -0.62) return RD[4];
      if (Math.abs(s - 0.2) < 0.12 && uu > 2.5) return RD[2];
      return RD[s < -0.25 ? 3 : 2];
    }, { flat: true });
  },
  skirtSep: RD[0],
  back: (L, ctx) => { quiver(L, ctx.T, ctx.g, ctx.p); if (ctx.p.qOut) slidOut(L, ctx); if (ctx.p.bowBack) bowLoose(L, ctx); },
  backSep: LT[0],
  over: (L, ctx) => { const { T, g, p } = ctx; if (p.bowAt) { if (!p.bowBack) bowLoose(L, ctx); return; } if (p.ba === undefined || p.noBow) return; const B = held(ctx); drawBow(L, B); if (B.nk && p.ar) arrow(L, B.nk, snapU(unit(B.nk, B.rest))); hand(L, T(g.armF.hand), unit(g.armF.el, g.armF.hand), 'fist', true); },
  overSep: WD[0],
  front: (L, ctx) => { const { T, p } = ctx; if (p.hat) hatAt(L, T, p.hat); if (p.handArrow) drawOut(L, ctx); if (p.spill) for (const [x, h, a, ln] of p.spill) arrow(L, T([x, -h]), snapU([Math.sin((a * Math.PI) / 180), -Math.cos((a * Math.PI) / 180)]), { len: ln || 15 }); },
  // the string, after the ink: one pixel, never outlined; it passes behind his face
  glow: (L, ctx) => { const { p, F } = ctx; if (p.bowAt) { const B = looseGeo(ctx); line1(L, B.tt, B.bt, BN[2]); return; } if (p.ba === undefined || p.noBow) return; const B = held(ctx); stringOf(L, B, ctx, F.img); },
});
const { P, solve, stepFoot } = R;

// the bow as he holds it: on his far fist, its axis at p.ba, drawn p.bd; the nock on his near fist when p.nk
function held(ctx) {
  const { T, g, p } = ctx, fist = T(g.armF.hand), at = add(fist, [0, -1.5]), B = bowGeo(at, p.ba, p.bd || 0);
  B.rest = add(at, B.ax, 1.6);
  if (p.nk) { const hd = T(g.armN.hand); B.nk = p.nkAt ? T([p.nkAt[0], -p.nkAt[1]]) : hd; }
  return B;
}
function stringOf(L, B, ctx, under) {
  const c = BN[2], H = ctx.head, inHead = (x, y) => H && x >= H.x && y >= H.y && x < H.x + H.H.g[0].length && y < H.y + H.H.g.length && H.H.g[y - H.y][x - H.x] !== '.' && H.H.g[y - H.y][x - H.x] !== undefined;
  const skip = (x, y) => inHead(x, y);
  if (B.nk) { line1(L, B.tt, B.nk, c, skip); line1(L, B.nk, B.bt, c, skip); }
  else line1(L, B.tt, B.bt, c, skip);
  // just loosed, the string still shivers: a broken second line a pixel behind it
  if (ctx.p.twang) { const o = [Math.round(B.bk[0] * 1.6), Math.round(B.bk[1] * 1.6)]; line1(L, add(B.tt, o, 0.6), add(B.bt, o, 0.6), BN[1], (x, y) => skip(x, y) || (x + y) % 2 === 0 || under.a(x, y)); }
}
// the bow let go of: in the air (spinning: a its axis) or lying on the floor
const looseGeo = ({ T, p }) => { const [x, h, a, d = 0] = p.bowAt; return bowGeo(T([x, -h]), a, d); };
function bowLoose(L, ctx) { drawBow(L, looseGeo(ctx)); }
const HATI = Object.fromEntries(Object.entries(HATS).map(([k, v]) => [k, grid(v.g, { ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((i) => [String(i), ST[i]])), ...HEADPAL })]));
function hatAt(L, T, [x, h, key, ang]) { const q = T([x, -h]); if (key === 'fall') { hatFall(L, q, ang); return; } const S = HATS[key]; L.blit(HATI[key], Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1])); }
// the kettle hat knocked loose and tipping, painted at its angle (deg, + its crown tipped forward) about the middle of its
// brim: the crown a dome lit along its top toward the light, the brim a thin band under it, darker beneath; no glint
function hatFall(L, q, ang) {
  const r = (ang * Math.PI) / 180, u = [Math.cos(r), Math.sin(r)], n = [Math.sin(r), -Math.cos(r)];
  local(L, q, u, n, 10, (a, b) => {
    if (b > -0.3) {
      const e = (a / 4.8) ** 2 + (b / 5.6) ** 2; if (e > 1) return 0;
      const nx = a / 4.8, ny = b / 5.6, l = (nx * u[0] + ny * n[0]) * L2[0] + (nx * u[1] + ny * n[1]) * L2[1];
      return e > 0.7 ? ST[l > 0.3 ? 3 : 1] : ST[l > 0.3 ? 4 : l > -0.15 ? 3 : 2];
    }
    // the brim, turned down past the crown as a kettle hat's is
    const dr = Math.max(0, Math.abs(a) - 4.2) * 0.55;
    if (Math.abs(a) < 6.4 && b < -0.3 - dr + 0.6 && b > -2.0 - dr) return ST[b > -1.2 - dr ? 3 : 2];
    return 0;
  });
}

R.HELMS.bare = BARE; R.HELMS.bareNod = shear(BARE, 0.2); R.HELMS.bareBack = shear(BARE, -0.3);
{ const q = quarter(BARE.g); R.HELMS.bareLie = { g: q, at: [BARE.g.length, 8] }; }
// the back of the hood, his face turned from us (the hood's red where the face was), bowed, and laid face down
R.HELMS.bareDrop = shear(BARE, 0.45);
// his head laid face down, the crown forward, seen from behind: the back of the hood a solid dome lit along its top, an
// ink seam where it meets the shoulders, a sliver of jaw at the floor where the face turns down into it
R.HELMS.hoodDown = { at: [0, 4], g: [
  '...rrRRRr....',
  'k.rRRRLLRr...',
  'krRRRLLLLRr..',
  'krRRRRLLLRRr.',
  'krRRRRRRRRRr.',
  'krRRRRRRRRRr.',
  'krrRRRRRRRrr.',
  'k.rrRRRRRrr..',
  '..qsrrrrr....'] };

// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };

function anims() {
  const GUARD = R.cfg.stand;
  // idle: the low ready, an arrow on the string and the bow tipped forward; he breathes: the shoulders and the hands
  // lift a pixel and settle, the head after them
  const idle = { loop: true, frames: [
    f(12, P({})),
    f(8, P({ hy: -1, anT: [1.5, 35.6], afT: [12, 33.6] })),
    f(12, P({ hy: -1, anT: [1.5, 36], afT: [12, 34], curl: 1.6 })),
    f(8, P({ anT: [1.5, 35.6], afT: [12, 33.6] })),
  ] };
  // walk: the low ready carried, each foot planted five frames of eight; the bow and the hands ride the step, the
  // tabard a beat behind
  const W = { adv: 3.25, x0: 6, n: 8, pl: 5, lift: [3, 4.8, 2.4] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(5, P({
    hip: [0, 32 + bob[i]], lean: 3 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4),
    anT: [1.5 + roll[i], 35 + bob[(i + 7) % 8]], afT: [12 - roll[i], 33 + bob[(i + 7) % 8]], ba: 18 + roll[i] * 4,
  }), { adv: 3.25 })) };

  // the shot: he raises the bow and brings the arrow level; draws, the bow arm going out straight at the shoulder and
  // the string hand coming back; holds at full draw, the string hand under his jaw, the arrow under his eye (the
  // tell); looses: the string snaps straight, the string hand flies back past his ear, the bow arm holds; follows
  // through, and lowers the bow, his hand going back to the quiver
  const set = { lean: 0, curl: 0, tw: -0.5, fn: [7, 0, 0], ff: [-7, 0, 0] };
  const a0 = P({ ...set, tw: -0.2, afT: [15, 42], ba: 5, bd: 0.12, anT: [7, 43.5], ht: 1 });
  const a1 = P({ ...set, afT: [17, 45.5], ba: 2, bd: 0.22, anT: [6.5, 44.5], elN: [-0.5, 39.5], ht: 1 });
  const a2 = P({ ...set, tw: -0.7, afT: [18.5, 48.5], ba: 0, bd: 1, anT: [3.5, 51], elN: [-6.5, 52.5], slim: 1, ht: 3 });
  const a3 = P({ ...set, tw: -0.8, afT: [18.5, 48.5], ba: 5, bd: 0, nk: 0, ar: 0, twang: 1, anT: [-6, 52], hn: 'open', elN: [-11, 48.5], ht: 2 });
  const a4 = P({ ...set, tw: -0.5, afT: [18, 47.5], ba: 10, bd: 0, nk: 0, ar: 0, anT: [-4, 47], hn: 'open', elN: [-8, 43], ht: 1 });
  const a5 = P({ ...set, tw: -0.2, lean: 2, afT: [14, 39], ba: 16, bd: 0, nk: 0, ar: 0, anT: [-9, 44], handArrow: 1, ht: 0 });
  const attack = { loop: false, frames: [f(6, a0), f(6, a1), f(20, a2, { ev: { tell: 1 } }), f(3, a3, { rel: [15, -51] }), f(8, a4), f(6, a5)] };

  // hurt: struck, rocked back on his heels, the head snapped back, the bow and its arrow jolted up together; then he
  // settles back to the ready
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-2, 32], lean: -8, curl: -5, ht: -10, afT: [14, 38], ba: 4, anT: [5, 42], fn: [7, 2, -14] })),
    f(8, P({ hip: [-1, 32], lean: -2, curl: -1, ht: -3, afT: [12.5, 34], ba: 14, anT: [3.5, 39] })),
  ] };

  // death: shot through the chest. He clutches it, the string hand flat over the wound, and folds over it; the bow
  // slips from his fingers and, its lower tip on the floor, topples away from him; he sags to his knees, the hat
  // sliding off his bowed head; then he slumps over onto his side, face down and turned from us, the quiver on his back
  // spilling its arrows onto the floor before him. The Spearman beside him goes over flat on his back; he crumples
  const free = { nk: 0, ar: 0, hn: 'open', anT: [5.5, 43.5] };
  const kneel = { fn: [-8, 2.5, -80], ff: [-11, 2.5, -80] };
  const down = { ...free, noBow: 1, hf: 'open', helm: 'hoodDown', hip: [-3, 7], lean: 94, curl: 4, ht: 0, anT: [10, 2], afT: [16, 1], fn: [-24, 2, -80], ff: [-21, 4, -70], skDir: [-0.2, 1], skl: 9, bowAt: [62, 1.5, 90, 0.4], hat: [33, 0, 'up'], qn: 0, qOut: [[84, 7], [90, 10]] };
  const spilt = [[-31, 1.5, -84, 14]];
  const rest = P({ ...down, spill: spilt });
  const death = { loop: false, frames: [
    f(5, P({ ...free, hip: [1, 31], lean: 9, curl: 9, ht: 12, afT: [13.5, 37], ba: 20, bd: 0, fn: [7, 0, 0], ff: [-7, 1, 12] })),
    f(6, P({ ...free, hf: 'open', noBow: 1, bowAt: [30, 20, 25], hip: [2, 26], lean: 12, curl: 11, ht: 16, afT: [12, 30], fn: [7, 0, 0], ff: [-6, 0, 18] })),
    f(7, P({ ...free, hf: 'open', noBow: 1, bowAt: [44, 12, 60, 0.05], helm: 'bareDrop', hat: [18, 22, 'fall', 35], hip: [-1, 16], lean: 14, curl: 14, ht: 24, anT: [6, 29], afT: [10, 8], ...kneel })),
    f(5, P({ ...free, hf: 'open', noBow: 1, bowAt: [62, 1.5, 90, 0.4], helm: 'bareDrop', hat: [31, 0, 'up'], qn: 1, hip: [-4, 13], lean: 58, curl: 10, ht: 20, anT: [10, 14], afT: [16, 6], ...kneel, qOut: [[30, 5]] })),
    f(3, P({ ...down, hip: [-3, 8], lean: 90, qOut: [[80, 6], [86, 8]], spill: spilt })),
    f(18, rest),
    ...[0.3, 0.55, 0.8].map((d) => f(5, rest, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 1 }));   // jump and land: tools/art/foes/_plated.mjs
export const wallarcher = kind;
export const rig = R;
