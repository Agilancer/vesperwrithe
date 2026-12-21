// The Gaoler, boss of the Oubliette. The keeper of the pit, grown huge and bent down there in the dark: a hunched
// giant in a leather hood with two slits of fire for eyes, sallow arms as thick as a man, iron cuffs and broken
// chain on his wrists, a ring of keys at his belt, a leather apron, and where his belly was an iron furnace grate with
// the coals glowing through its bars. In his fist the chain of a great iron lantern that he swings like a flail; it is
// the only light he brings (it and the fire in his gut), so it is drawn apart from him and the game swings it.
// About 130 px tall bent over (he would stand half as tall again).
//   node tools/art/bosses/oubliette.mjs [outDir]   writes the contact sheet
import { Img, C, clamp, lerp, hash, bayer, Frame, ribbon, LIGHT, ikp, add, sub, len, tone, lit, unit, perp, mid, seg, rib, orb, plate, glow, DIRS, dissolve, Pack } from './_kit4.mjs';
import { ENV as E, BOSSES_4 as B4 } from '../palette.mjs';

const ID = 'oubliette', SKIN = B4.gaolSkin, HIDE = B4.gaolHide, IRON = E.iron, FIRE = E.flame, BRASS = E.bronze, BONE = E.wax;
const FW = 210, FH = 180, OX = 100, OY = 168;
const rot = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };

// a fist at the wrist w, the forearm running along u: a big knuckled lump, the thumb over it, an iron cuff behind it
function fist(L, T, w, u, far, open) {
  const R = far ? SKIN.slice(0, 4) : SKIN.slice(1), n = perp(u), c = add(w, u, 6);
  orb(L, ...T(c), 9, 8, R, -0.12);
  if (open) for (let k = -1; k <= 1; k++) seg(L, T(add(c, n, k * 3.4)), T(add(add(c, u, 9), n, k * 4.4)), 3.4, 2.6, R, 0);
  else { for (let k = -1; k <= 1; k++) { const q = T(add(add(c, u, 5), n, k * 3)); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 1, R[0]); } seg(L, T(add(c, n, -5)), T(add(add(c, u, 4), n, -3)), 4, 3, R, 0.1); }
}
function cuff(L, T, w, u, far) { const n = perp(u); seg(L, T(add(w, u, -7)), T(add(w, u, -1)), 13, 13, far ? IRON.slice(0, 4) : IRON, -0.1); const q = T(add(w, u, -4)); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 2, IRON[far ? 3 : 5]); return add(add(w, u, -2), n, 7); }
// a chain of round links from a to b, sagging by sag px, links every 5 px
function chain(L, T, a, b, sag, far) {
  const l = len(sub(b, a)), n = Math.max(2, Math.round(l / 5)), R = far ? IRON.slice(0, 4) : IRON;
  for (let i = 0; i <= n; i++) { const t = i / n, q = T(add(mid(a, b, t), [0, Math.sin(t * Math.PI) * sag])), x = Math.round(q[0]), y = Math.round(q[1]);
    if (i & 1) { L.rect(x - 1, y - 2, 2, 4, R[2]); L.px(x - 1, y - 2, R[4]); } else { L.rect(x - 2, y - 1, 4, 2, R[2]); L.px(x - 2, y - 1, R[4]); } }
}

// ------------------------------------------------------------------------------------------------ the figure
// pose: cr (crouch px), lean (deg), hd ([x, y] head off its place), aN / aF (hand targets), oN / oF (open hands), st (stride
// -1..1; lf, where in the step: a foot is up while it goes forward, so a walk lifts each foot on its way forward), grate (0 dim .. 1 white hot, 'open' thrown open), eyes ('lit' | 'wide' | 'dim'), keys (swing px), dis (dissolve)
function gaoler(p) {
  const F = new Frame(FW, FH, OX, OY), T = (q) => F.P(q), cr = p.cr || 0, st = p.st || 0;
  const hip = [0, -54 + cr], B = (v) => add(hip, rot(v, p.lean || 0));
  const chest = B([12, -44]), neck = B([20, -60]), hump = B([0, -58]), shN = B([12, -54]), shF = B([-2, -56]);
  const head = add(B([34, -52]), p.hd || [0, 0]);
  const arm = (sh, tgt, bend) => { const r = ikp(sh, tgt, 34, 32, bend); return { sh, el: r.mid, wr: r.end, u: unit(r.mid, r.end) }; };
  const aN = arm(shN, p.aN || [34, -40], p.bN ?? 1), aF = arm(shF, p.aF || [10, -36], p.bF ?? 1);
  // legs: short, bowed, iron-shod
  const legPts = (side) => { const s = side * st, hj = add(hip, [side > 0 ? 6 : -8, 2]), foot = [s * 16 + (side > 0 ? 6 : -10), -Math.max(0, p.lf === undefined ? -s : side * p.lf) * 6], r = ikp(hj, add(foot, [-2, -7]), 26, 24, -1); return { hj, kn: r.mid, an: r.end, foot }; };
  const lN = legPts(1), lF = legPts(-1);
  const legDraw = (L, l, far) => { const R = far ? HIDE.slice(0, 4) : HIDE, b = far ? -0.2 : 0;
    seg(L, T(l.hj), T(l.kn), 24, 19, R, b); seg(L, T(l.kn), T(l.an), 18, 14, R, b);
    ribbon(L, [T(add(l.an, [-5, -3])), T(add(l.an, [3, 3])), T(add(l.foot, [14, 0]))], [16, 14, 11], (s, u, x, y, nx, ny) => tone(far ? IRON.slice(0, 4) : IRON, lit(s, nx, ny) + b - 0.1, s > 0.6 ? -1 : 0));
    const sole = T(add(l.foot, [-4, 0])); L.rect(Math.round(sole[0]), Math.round(sole[1]) - 1, 22, 2, IRON[0]); };
  const armDraw = (L, a, far, open) => { const R = far ? SKIN.slice(0, 5) : SKIN, b = far ? -0.24 : 0;
    orb(L, ...T(add(a.sh, [2, 2])), 13, 12, R, b - 0.2); seg(L, T(a.sh), T(a.el), 21, 15, R, b - 0.2); seg(L, T(a.el), T(a.wr), 17, 12, R, b - 0.2);
    for (const t of [0.35, 0.6]) { const q = T(mid(a.sh, a.el, t)); L.rect(Math.round(q[0]) - 3, Math.round(q[1]), 6, 1, R[far ? 0 : 1]); }   // the cords of the arm
    const hang = cuff(L, T, a.wr, a.u, far); fist(L, T, a.wr, a.u, far, open); chain(L, T, hang, add(hang, [-2, 13]), 1, far); };
  F.part((L) => { legDraw(L, lF, true); armDraw(L, aF, true, p.oF); }, { sep: HIDE[0] });
  F.part((L) => {
    // the hump of his back and the barrel of his body
    orb(L, ...T(add(hump, [-2, -2])), 21, 16, SKIN, -0.3);
    ribbon(L, [T(add(hip, [-4, 4])), T(add(hip, [2, -8])), T(chest), T(neck)], [42, 50, 52, 34], (s, u, x, y, nx, ny) => tone(SKIN, lit(s, nx, ny) - 0.24 - (s > 0.55 ? 0.12 : 0), s < -0.86 ? 1 : 0));
    // the harness strap across him, iron-riveted
    const a = B([-6, -50]), b = B([24, -12]); ribbon(L, [T(a), T(b)], [7, 7], (s) => HIDE[s < 0 ? 3 : 2], { flat: true });
    for (let t = 0.1; t < 1; t += 0.22) { const q = T(mid(a, b, t)); L.rect(Math.round(q[0]), Math.round(q[1]) - 1, 2, 2, IRON[5]); }
    // the furnace in his gut: an iron frame, bars, and the coals between them (white-hot when he vents it)
    const g = B([20, -24]), gr = p.grate === 'open' ? 1 : p.grate || 0.3, G0 = T(g);
    L.ellipse(G0[0], G0[1], 11, 15, (x, y, u, v) => { const d = Math.hypot(u, v); if (d > 0.82) return IRON[u > 0.2 || v < -0.5 ? 4 : 2];
      if (p.grate === 'open') return FIRE[clamp(Math.round(5 - d * 3), 2, 5)];
      if (Math.abs(((x - G0[0] + 40) % 5) - 2) < 1) return IRON[v < -0.4 ? 3 : 1];
      return FIRE[clamp(Math.round(gr * 4.2 + 1.2 - d * 1.6 + (hash(x >> 1, y >> 1, 3) - 0.5) * 1.2), 0, 5)]; });
    if (p.grate === 'open') { const d = T(B([31, -34])); L.poly([[G0[0] + 6, G0[1] - 13], [d[0], d[1] - 6], [d[0] + 3, d[1] + 10], [G0[0] + 8, G0[1] + 2]], IRON[3]); }   // the grate door swung out
    // the belt and the ring of keys at his hip, the apron below
    ribbon(L, [T(B([-24, 6])), T(B([28, 2]))], [9, 9], (s) => HIDE[s < 0 ? 4 : 2], { flat: true });
    const bk = T(B([20, 2])); L.rect(Math.round(bk[0]) - 3, Math.round(bk[1]) - 3, 6, 6, BRASS[5]); L.rect(Math.round(bk[0]) - 1, Math.round(bk[1]) - 1, 2, 2, HIDE[1]);
  }, { sep: HIDE[0] });
  F.part((L) => {   // the apron: leather to the knee, stiff with old stains
    const top = [B([-6, 6]), B([30, 4])], bot = [add(lN.kn, [-10, 8]), add(lN.kn, [16, 6])];
    L.poly([T(top[0]), T(top[1]), T(bot[1]), T(bot[0])], (x, y) => { const q = T(top[0]), k = (y - q[1]) / 40; return HIDE[clamp(Math.round(3.4 - k * 1.6 + (hash(x >> 2, y >> 2, 9) > 0.8 ? -1 : 0) + ((x - q[0]) > 26 ? 1 : 0)), 1, 5)]; });
    // keys on their ring, swinging at his near hip
    const kr = add(B([-12, 12]), [p.keys || 0, 0]), K = T(kr); L.ellipse(K[0], K[1], 6, 6, (x, y, u, v) => (Math.hypot(u, v) > 0.66 ? BRASS[u + v < 0 ? 5 : 3] : 0));
    for (let i = 0; i < 4; i++) { const a = 60 + i * 22, d = rot([1, 0], a), q = add(kr, d, 6), e = add(q, d, 11); ribbon(L, [T(q), T(e)], [2, 2], () => BRASS[i & 1 ? 4 : 3], { flat: true }); const w = T(e); L.rect(Math.round(w[0]) - 1, Math.round(w[1]) - 1, 3, 3, BRASS[4]); }
  }, { sep: HIDE[0] });
  F.part((L) => legDraw(L, lN, false), { sep: HIDE[0] });
  F.part((L) => {   // the head in its hood: the point flopped back, two slits of fire, a heavy jaw under the hem
    const c = T(head); ribbon(L, [T(add(head, [-4, -10])), T(add(head, [-16, -18])), T(add(head, [-26, -14]))], [16, 9, 3], (s, u, x, y, nx, ny) => tone(HIDE, lit(s, nx, ny) + 0.04));
    orb(L, c[0] + 2, c[1] + 9, 10, 7, SKIN, -0.24);                                                                 // the jaw
    L.rect(Math.round(c[0]) + 4, Math.round(c[1]) + 12, 8, 1, SKIN[0]);                                              // the set mouth
    orb(L, c[0], c[1] - 2, 13, 12, HIDE, -0.1, (x, y, u, v, col) => (v > 0.62 && hash(x >> 1, 3) > 0.5 ? 0 : col));     // the hood
    const ey = p.eyes || 'lit', y0 = Math.round(c[1] - 2), col = ey === 'dim' ? FIRE[1] : FIRE[ey === 'wide' ? 5 : 4];
    L.rect(Math.round(c[0]) + 5, y0, 7, 2, HIDE[0]); L.rect(Math.round(c[0]) + 6, y0, 5, 1, col); L.rect(Math.round(c[0]) - 3, y0, 5, 2, HIDE[0]); L.rect(Math.round(c[0]) - 2, y0, 3, 1, col);
    if (ey === 'wide') { L.rect(Math.round(c[0]) + 6, y0 + 1, 5, 1, FIRE[3]); }
    for (let k = -1; k <= 1; k++) L.px(Math.round(c[0] + k * 5), Math.round(c[1] - 13), IRON[4]);                 // the hood's stitched crown
  }, { sep: HIDE[0], sepAll: true });
  F.part((L) => armDraw(L, aN, false, p.oN), { sep: HIDE[0], sepAll: true });
  F.finish();
  const gc = T(B([20, -24])); if (p.grate === 'open' || (p.grate || 0) > 0.7) glow(F.img, gc[0] + 10, gc[1], 14, [FIRE[1], FIRE[2], FIRE[3]], { k: 0.7 });
  if (p.dis) dissolve(F.img, p.dis, 7);
  Object.assign(F, { hand: add(aN.wr, aN.u, 8), handF: add(aF.wr, aF.u, 8), belly: B([30, -24]), eyes: add(head, [8, -2]) });
  return F;
}

// ------------------------------------------------------------------------------------------------ what he swings, throws and drops
// the lantern: an iron cage with a horn window and the flame in it, hung from its ring along the chain (8 headings
// of the chain, 2 flickers). a = the chain's heading from the hand (deg, y down); the lantern hangs on along it.
function lantern(a, f, out) {
  const img = new Img(40, 40), c = [20, 20], u = rot([1, 0], a), n = perp(u), at = (x, y) => add(add(c, u, x), n, y);
  const body = [at(-2, -7), at(-2, 7), at(14, 8), at(16, 0), at(14, -8)];
  img.poly(body, (x, y) => { const q = sub([x + 0.5, y + 0.5], c), s = q[0] * n[0] + q[1] * n[1], t = q[0] * u[0] + q[1] * u[1];
    if (Math.abs(s) > 5.5 || t < 1 || t > 13) return IRON[(s * (n[0] * LIGHT[0] + n[1] * LIGHT[1])) > 0 ? 4 : 2];
    if (out) return IRON[1]; const d = Math.hypot(s / 5, (t - 7) / 6); return FIRE[clamp(Math.round(5 - d * 3 + (f ? 0.4 : 0)), 1, 5)]; });
  for (const k of [-3, 3]) { const p0 = at(2, k), p1 = at(12, k); if (!out) img.line(Math.round(p0[0]), Math.round(p0[1]), Math.round(p1[0]), Math.round(p1[1]), IRON[2]); }
  const r = at(-4, 0); img.ellipse(r[0], r[1], 2.6, 2.6, (x, y, uu, v) => (Math.hypot(uu, v) > 0.5 ? IRON[4] : 0));
  img.outline(E.sky[0]); if (!out) glow(img, ...at(7, 0), 13, [FIRE[0], FIRE[1], FIRE[2]], { k: 0.5, ph: f });
  return img;
}
// a chain link seen at four slants
function link(k) { const img = new Img(8, 8), a = (k * 45 * Math.PI) / 180, u = [Math.cos(a), Math.sin(a)]; img.ellipse(4, 4, 3.6, 3.6, (x, y, uu, v) => { const s = uu * u[0] + v * u[1], t = -uu * u[1] + v * u[0], d = Math.hypot(s, t * 1.9); return d < 1 && d > 0.45 ? IRON[t < 0 ? 4 : 2] : 0; }); return img; }
// the hook: a meat hook, point first along u, its eye trailing
function hook(u) {
  const img = new Img(30, 30), c = [15, 15], n = perp(u), at = (a, b) => add(add(c, u, a), n, b), H = new Img(30, 30);
  ribbon(H, [at(-10, 0), at(2, 0), at(8, 3), at(9, 8), at(5, 10), at(2, 8)], [3, 3, 3, 3, 2.4, 1], (s) => IRON[s * (n[0] * LIGHT[0] + n[1] * LIGHT[1]) > 0 ? 5 : 3]);
  H.ellipse(...at(-11, 0), 2.6, 2.6, (x, y, a, b) => (Math.hypot(a, b) > 0.45 ? IRON[4] : 0)); H.outline(E.sky[0]); img.blit(H, 0, 0); return img;
}
// a gibbet cage: iron hoops and bars, the bones of the last one in it, a stub of candle that still burns
function cage(f, down) {
  const F = new Frame(48, 64, 24, 60), T = (q) => F.P(q);
  F.part((L) => {
    for (const [x, y] of [[-6, -14], [2, -16], [-3, -8]]) { const q = T([x, y]); L.rect(Math.round(q[0]), Math.round(q[1]), 4, 2, BONE[x & 2 ? 2 : 1]); }
    const s = T([-4, -26]); orb(L, s[0], s[1], 4.5, 4.5, BONE, -0.1); L.rect(Math.round(s[0]) - 2, Math.round(s[1]), 2, 2, IRON[0]); L.rect(Math.round(s[0]) + 1, Math.round(s[1]), 2, 2, IRON[0]);
    const cd = T([8, -6]); L.rect(Math.round(cd[0]), Math.round(cd[1]) - 5, 3, 6, BONE[2]); L.rect(Math.round(cd[0]), Math.round(cd[1]) - 9 + f, 3, 3 - f, FIRE[4]); L.px(Math.round(cd[0]) + 1, Math.round(cd[1]) - 10 + f, FIRE[5]);
  });
  F.part((L) => {
    for (const x of [-15, -8, 0, 8, 15]) { const a = T([x * 0.9, -44]), b = T([x, -4]); ribbon(L, [a, b], [2, 2], () => IRON[x > 0 ? 4 : x < -10 ? 2 : 3], { flat: true }); }
    for (const y of [-44, -24, -3]) { const a = T([-16, y]), b = T([16, y]); ribbon(L, [a, b], [3, 3], (s) => IRON[s < 0 ? 4 : 2], { flat: true }); }
    const top = T([0, -46]); L.ellipse(top[0], top[1] - 4, 4, 4, (x, y, u, v) => (Math.hypot(u, v) > 0.5 ? IRON[4] : 0));
    if (down) { const q = T([-20, 0]); L.rect(Math.round(q[0]), Math.round(q[1]) - 1, 40, 2, IRON[1]); }
  });
  F.finish(); glow(F.img, ...T([9, -14]), 12, [FIRE[0], FIRE[1]], { k: 0.4, ph: f }); return F;
}
// burning oil on the flags: a low, wide lick of flame
function oil(f) { const img = new Img(40, 20); for (let x = 0; x < 38; x += 2) { const t = x / 38, h = (3 + 9 * Math.sin(t * Math.PI) * (0.55 + 0.45 * hash(x >> 2, f, 1))) * (0.8 + 0.2 * Math.sin(f * 1.9 + x * 0.6)); for (let y = 0; y < h; y++) img.rect(x + 1, 17 - y, 2, 1, FIRE[clamp(Math.floor((1 - y / h) * 4.4), 0, 5)]); img.rect(x + 1, 18, 2, 1, (x >> 1) & 1 ? E.earth[1] : FIRE[0]); } return img; }
function puff(r, f) { const S = r * 2 + 6, img = new Img(S, S), c = S / 2; img.ellipse(c, c, r, r, (x, y, u, v) => { const d = Math.hypot(u, v) + (hash(x >> 1, y >> 1, f) - 0.5) * 0.3; return d > 1 ? 0 : FIRE[clamp(Math.floor((1 - d) * 6), 0, 5)]; }); return img; }
function mark(f) { const img = new Img(34, 8); img.ellipse(17, 4, 16, 3.4, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.55 + f * 0.15 && d < 1 && bayer(x, y) < 0.7 ? FIRE[2 + f] : 0; }); return img; }
function shards(f) { const img = new Img(40, 16); for (const [x, y, w] of [[4, 12, 4], [12, 9, 3], [20, 13, 5], [27, 10, 3], [33, 13, 4]]) img.rect(x + f * (x > 20 ? 2 : -2), y - f * 3, w, 2, IRON[x & 4 ? 4 : 2]); return img; }

// ------------------------------------------------------------------------------------------------ poses
const REST = { cr: 0, lean: 8, aN: [36, -46], aF: [8, -40], grate: 0.35, eyes: 'lit' };
const S = (o) => ({ ...REST, ...o });
const fr = (p, dur) => { const F = gaoler(p); return { F, dur, hand: F.hand, handF: F.handF, belly: F.belly, eyes: F.eyes }; };

export function build() {
  const P = new Pack(ID), keys = ['hand', 'handF', 'belly', 'eyes'];
  P.anim('idle', [0, 1, 2, 3].map((i) => fr(S({ cr: (i & 1) * 2, aN: [36, -46 + (i & 1) * 2], aF: [8, -40 + (i & 1)], grate: 0.3 + (i & 1) * 0.1, keys: i === 1 ? 1 : i === 3 ? -1 : 0 }), 12)), true, keys);
  P.anim('walk', [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * Math.PI * 2; return fr(S({ st: Math.sin(a), lf: Math.cos(a), cr: Math.abs(Math.cos(a)) * 3, lean: 12, aN: [38 - Math.sin(a) * 6, -46], aF: [8 + Math.sin(a) * 6, -40], keys: Math.sin(a) * 2 }), 7); }), true, keys);
  // the whirl: the chain hand up over his head, turning (the game swings the lantern round it)
  P.anim('whirl', [0, 1, 2, 3].map((i) => { const a = (i / 4) * Math.PI * 2; return fr(S({ lean: 2, cr: 2, aN: [16 + Math.cos(a) * 8, -134 + Math.sin(a) * 5], bN: -1, aF: [30, -50], oF: true, eyes: 'wide' }), 4); }), true, keys);
  // the slam: the hand thrown down and out before him; then hauling it back
  P.anim('slam', [fr(S({ lean: -4, aN: [10, -140], bN: -1, aF: [20, -60], eyes: 'wide' }), 4), fr(S({ lean: 26, cr: 10, aN: [62, -40], aF: [10, -30] }), 18), fr(S({ lean: 18, cr: 6, aN: [46, -36], aF: [8, -34] }), 12)], false, keys);
  // the hook: drawn back behind him, then thrown at his chest
  P.anim('wind', [0, 1].map((i) => fr(S({ lean: 0, aF: [-30, -86 - i * 2], bF: -1, aN: [30, -54], eyes: 'wide' }), 6)), true, keys);
  P.anim('throw', [fr(S({ lean: 20, aF: [60, -72], aN: [20, -40], oF: true }), 10), fr(S({ lean: 14, aF: [50, -60], aN: [22, -40], oF: true }), 14)], false, keys);
  P.anim('haul', [0, 1].map((i) => fr(S({ lean: -6 - i * 2, cr: 4, aF: [22 - i * 4, -66], aN: [26, -44], st: -0.3 }), 6)), true, keys);
  // the vault chains: both hands up on a chain from the dark above, and the yank
  P.anim('reach', [fr(S({ lean: -8, aN: [22, -150], aF: [14, -146], bN: -1, bF: -1, oN: true, oF: true }), 10)], true, keys);
  P.anim('yank', [fr(S({ lean: 4, cr: 8, aN: [24, -102], aF: [16, -98], bN: -1, bF: -1, eyes: 'wide' }), 8), fr(S({ lean: -8, aN: [22, -150], aF: [14, -146], bN: -1, bF: -1 }), 8)], true, keys);
  // the furnace (second phase): the grate thrown open, fire belched along the flags
  P.anim('stoke', [0, 1].map((i) => fr(S({ lean: -10, cr: 4, aN: [-6, -70], aF: [-14, -66], grate: 0.8 + i * 0.2, eyes: 'wide' }), 5)), true, keys);
  P.anim('vent', [0, 1].map((i) => fr(S({ lean: -4, cr: 6, aN: [-8, -64 - i], aF: [-16, -60], grate: 'open', eyes: 'wide', st: 0.3 }), 4)), true, keys);
  // the lantern smashed (half his life): the arm brought down with all he has
  P.anim('smash', [fr(S({ lean: -8, aN: [6, -146], bN: -1, aF: [24, -70], eyes: 'wide' }), 16), fr(S({ lean: 30, cr: 14, aN: [54, -14], aF: [20, -24], grate: 0.8 }), 26)], false, keys);
  P.anim('hurt', [fr(S({ lean: -6, hd: [-4, -2], aN: [26, -60], aF: [0, -50], eyes: 'wide' }), 10)], false, keys);
  // falling: to his knees, the furnace going out, face down on the flags; then gone to ash and iron
  const die = [fr(S({ lean: -10, hd: [-4, -2], aN: [30, -70], aF: [-4, -60], eyes: 'wide', grate: 0.9 }), 10), fr(S({ lean: 20, cr: 26, aN: [44, -12], aF: [24, -14], oN: true, oF: true, eyes: 'dim', grate: 0.6 }), 16),
    fr(S({ lean: 48, cr: 40, aN: [56, -6], aF: [36, -6], oN: true, oF: true, eyes: 'dim', grate: 0.3 }), 20), fr(S({ lean: 62, cr: 48, aN: [64, -4], aF: [44, -4], oN: true, oF: true, eyes: 'dim', grate: 0.1 }), 40)];
  P.anim('die', die, false, keys);
  P.anim('ash', [0.3, 0.6].map((d) => fr(S({ lean: 62, cr: 48, aN: [64, -4], aF: [44, -4], oN: true, oF: true, eyes: 'dim', grate: 0, dis: d }), 14)), false, keys);
  for (let k = 0; k < 8; k++) for (let f = 0; f < 2; f++) P.put(`lan${k}_${f}`, lantern(k * 45, f), 20, 20, 'lantern');
  P.put('lanOut', lantern(90, 0, true), 20, 20, 'lantern');
  for (let k = 0; k < 4; k++) P.put('link' + k, link(k), 4, 4, 'chain');
  DIRS(16).forEach((u, i) => P.put('hook' + i, hook(u), 15, 15, 'hook'));
  for (let f = 0; f < 2; f++) P.frame('cage' + f, cage(f, false), 'cages');
  for (let f = 0; f < 2; f++) P.frame('cageDown' + f, cage(f, true), 'cages');
  for (let f = 0; f < 4; f++) P.put('oil' + f, oil(f), 20, 18, 'burning oil');
  [4, 7, 10].forEach((r, i) => { for (let f = 0; f < 2; f++) { const im = puff(r, f); P.put(`puff${i}_${f}`, im, im.w >> 1, im.h >> 1, 'fire'); } });
  for (let f = 0; f < 2; f++) P.put('mark' + f, mark(f), 17, 4, 'marks');
  for (let f = 0; f < 2; f++) P.put('shards' + f, shards(f), 20, 14, 'marks');
  return P;
}

if (process.argv[1] && process.argv[1].endsWith('oubliette.mjs')) {
  const out = (process.argv[2] || process.env.OUT || '/tmp/out').replace(/\/$/, ''), P = build();
  console.log(ID, P.sheet(`${out}/sheet_${ID}.png`, 2));
}
export const bake = () => build().bake();
