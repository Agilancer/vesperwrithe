// The Three Heralds and the Black Seneschal, boss of the Castle Keep. The heralds come first, three tall armoured
// criers in the keep's tabards (gules, vert and sable), plumed sallets, each with the tool of his office: the red one
// a long clarion with its banner, the green one a banner-lance, the black one a halberd. When the last falls the one
// they announced comes down: the Black Seneschal, steward of the castle, half as tall again as a man, in blued black
// plate under a black robe of office and a gold chain, a white face that is a mask, a tall black hat, and his rod of
// office: a black staff with a bell of gold for a head. Inside the armour there is nobody.
// One armoured rig serves all four (the Seneschal at 1.6 times the size); their weapons are painted in their hands.
//   node tools/art/bosses/keep.mjs [outDir]   writes the contact sheet
import { Img, C, clamp, lerp, hash, bayer, Frame, ribbon, LIGHT, ikp, add, sub, len, tone, lit, unit, perp, mid, seg, rib, orb, glow, dissolve, Pack } from './_kit4.mjs';
import { ENV as E, BOSSES_4 as B4 } from '../palette.mjs';

const ID = 'keep', GOLD = E.gold, PLATE = E.iron, BLACK = B4.blackPlate, SABLE = B4.sable, MASK = E.marble, WOOD = E.wood, VIO = E.glassV;
const HER = { red: { tab: E.carpet, plume: E.carpet }, vert: { tab: E.grass, plume: E.grass }, sable: { tab: SABLE, plume: SABLE } };
const rot = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const heading = (deg) => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];

// ------------------------------------------------------------------------------------------------ the armoured rig
// p: who ('red' | 'vert' | 'sable' | 'sen'), lean, cr (crouch), st (stride), aN / aF (hand targets), wpn (the weapon's
// heading in deg, 0 forward, -90 up), wp ('rest' etc. per weapon), mouth (the clarion to his lips), dis (dissolve), void
function armoured(p) {
  const sen = p.who === 'sen', K = sen ? 1.6 : 1, FW = sen ? 354 : 192, FH = sen ? 230 : 130, OX = FW >> 1, OY = FH - 10;
  const F = new Frame(FW, FH, OX, OY), T = (q) => F.P([q[0] * K, q[1] * K]), W = (w) => w * K;
  const PL = sen ? BLACK : PLATE, TAB = sen ? SABLE : HER[p.who].tab, cr = p.cr || 0, st = p.st || 0;
  const hip = [0, -40 + cr], B = (v) => add(hip, rot(v, p.lean || 0)), chest = B([2, -22]), neck = B([3, -34]), head = B([4, -42]);
  const shN = B([5, -30]), shF = B([-4, -31]);
  const arm = (sh, tgt, bend) => { const r = ikp(sh, tgt, 13, 13, bend); return { sh, el: r.mid, wr: r.end, u: unit(r.mid, r.end) }; };
  const aN = arm(shN, p.aN || [12, -22], p.bN ?? 1), aF = arm(shF, p.aF || [-6, -20], p.bF ?? 1);
  const legOf = (side) => { const s = side * st, hj = add(hip, [side > 0 ? 3 : -3, 1]), foot = [s * 10 + (side > 0 ? 2 : -3), -Math.max(0, -s) * 4], r = ikp(hj, add(foot, [0, -2]), 20, 19, -1); return { hj, kn: r.mid, an: r.end, foot }; };
  const lN = legOf(1), lF = legOf(-1);
  const plate = (R, b = 0) => (s, u, x, y, nx, ny) => tone(R, lit(s, nx, ny) + b + (Math.abs(s) < 0.18 ? 0.14 : 0), s > 0.7 ? -1 : 0);   // a ridge down the middle
  const leg = (L, l, far) => { const b = far ? -0.26 : 0; seg(L, T(l.hj), T(l.kn), W(12), W(10), PL, b); orb(L, ...T(l.kn), W(5.4), W(5), PL, b + 0.1); seg(L, T(l.kn), T(l.an), W(9.5), W(7.5), PL, b);
    ribbon(L, [T(add(l.an, [-3, -1])), T(add(l.foot, [8, 0]))], [W(8), W(5.6)], plate(PL, b - 0.06)); };
  const weapon = (L, far) => {
    const h = add(aN.wr, aN.u, 2), d = heading(sen ? Math.min(p.wpn ?? -80,Math.asin(clamp((-h[1]-10)/59,0,1))*180/Math.PI) : p.wpn ?? -80), n = perp(d), Pq = (a, b) => T(add(add(h, d, a), n, b));
    if (p.who === 'red') {   // the clarion: a long bell-mouthed horn, its banner hanging from it
      const a0 = -4, a1 = 30; ribbon(L, [Pq(a0, 0), Pq(a1 - 6, 0), Pq(a1, 0)], [W(2), W(2.4), W(6)], (s) => GOLD[s < 0 ? 5 : 3]);
      const top = [Pq(6, 1), Pq(22, 1)], bot = [Pq(22, 12 + (p.flap || 0)), Pq(6, 13 - (p.flap || 0))];
      L.poly([...top, ...bot], (x, y) => { const q = sub([x, y], Pq(14, 7)); return Math.abs(q[0]) < W(2.2) && Math.abs(q[1]) < W(2.2) ? GOLD[4] : TAB[(x + y) & 8 ? 3 : 4]; });
    } else if (p.who === 'vert') {   // the banner-lance: an ash shaft, a steel head, a pennon in green with a gold edge
      ribbon(L, [Pq(-18, 0), Pq(52, 0)], [W(2.6), W(2.2)], (s) => WOOD[s < 0 ? 4 : 2]);
      L.poly([Pq(52, -2), Pq(62, 0), Pq(52, 2)], PLATE[5]);
      L.poly([Pq(36, 1), Pq(48, 1), Pq(46, 9 + (p.flap || 0)), Pq(40, 6), Pq(34, 11 - (p.flap || 0))], (x, y) => TAB[(x >> 1) & 1 ? 4 : 3]);
    } else if (p.who === 'sable') {   // the halberd: an axe blade, a spike, a hook
      ribbon(L, [Pq(-14, 0), Pq(44, 0)], [W(2.6), W(2.2)], (s) => WOOD[s < 0 ? 4 : 2]);
      L.poly([Pq(36, -1), Pq(38, -9), Pq(46, -10), Pq(44, -1)], (x, y) => PLATE[5 - ((x + y) & 1)]); L.poly([Pq(44, -1), Pq(54, 0), Pq(44, 1)], PLATE[5]); L.poly([Pq(38, 1), Pq(36, 5), Pq(42, 2)], PLATE[3]);
    } else {   // the rod of office: a black staff, gilt bands, and a bell of gold for its head
      ribbon(L, [Pq(-22, 0), Pq(46, 0)], [W(2.6), W(2.4)], (s) => BLACK[s < 0 ? 5 : 2]);
      for (const a of [-12, 10, 30]) { const q = Pq(a, 0); L.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 2, 4, 4, GOLD[3]); }
      const bc = add(add(h, d, 50), [0, 0]); ribbon(L, [T(add(bc, d, -3)), T(add(bc, d, 9))], [W(5), W(11)], (s, u, x, y, nx, ny) => tone(GOLD, lit(s, nx, ny) + 0.05, u > W(10) ? -2 : 0));
    }
  };
  // order: far leg, far arm, (weapon behind when held back), body, near leg, head, near arm, weapon
  F.part((L) => { leg(L, lF, true); seg(L, T(aF.sh), T(aF.el), W(9), W(8), PL, -0.3); seg(L, T(aF.el), T(aF.wr), W(8), W(6.5), PL, -0.3); orb(L, ...T(add(aF.wr, aF.u, 2)), W(4.4), W(4.4), PL.slice(0, 4), -0.1); }, { sep: E.sky[0] });
  if (p.back) F.part((L) => weapon(L, true), { sep: E.sky[0] });
  F.part((L) => {
    if (sen) {   // the robe of office: from the shoulders to the ankles, open over the plate legs, gold at its hem
      const hem = add(hip, [-5 - st * 2, 39 - cr]); ribbon(L, [T(add(neck, [-3, 2])), T(add(hip, [-4, 0])), T(hem)], [W(24), W(32), W(46)], (s, u, x, y, nx, ny) => (u > W(70) - cr * K ? GOLD[3] : tone(BLACK, lit(s, nx, ny) + Math.sin(s * 7 + u * 0.1) * 0.12 - 0.06)), { flat: true });
    }
    // the cuirass and the tabard over it: the device of his house on the breast (the Seneschal's: a gold bell)
    ribbon(L, [T(add(hip, [0, 2])), T(chest), T(neck)], [W(19), W(23), W(17)], plate(PL, 0.02));
    ribbon(L, [T(add(hip, [0, 17])), T(add(hip, [1, 0])), T(add(chest, [1, 3]))], [W(22), W(21), W(19)], (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); return u > W(22) && hash(x >> 1, 5) > 0.6 ? 0 : tone(TAB, v - 0.04 + Math.sin(s * 5) * 0.08, s > 0.8 ? -1 : 0); }, { flat: true });
    const dv = T(add(chest, [1, 4])); if (sen) { L.ellipse(dv[0], dv[1], W(2.6), W(3), (x, y, u, v) => GOLD[u + v < 0 ? 5 : 3]); } else { L.rect(Math.round(dv[0] - W(2)), Math.round(dv[1] - W(2)), Math.round(W(4)), Math.round(W(4)), GOLD[4]); L.rect(Math.round(dv[0] - W(1)), Math.round(dv[1] - W(1)), Math.round(W(2)), Math.round(W(2)), TAB[1]); }
    ribbon(L, [T(add(hip, [-7, 0])), T(add(hip, [7, -1]))], [W(3), W(3)], (s) => (sen ? GOLD : E.wood)[s < 0 ? 4 : 2], { flat: true });   // the belt
    orb(L, ...T(add(shN, [-1, -1])), W(8), W(6.4), PL, 0.06); if (sen) { const q = T(add(shN, [-1, 4])); ribbon(L, [[q[0] - W(7), q[1]], [q[0] + W(7), q[1]]], [W(2), W(2)], (s2) => GOLD[s2 < 0 ? 4 : 2], { flat: true }); }   // the pauldron
    if (sen) for (let i = 0; i <= 6; i++) { const q = T(add(add(neck, [-6, 2]), [i * 2.2, Math.sin((i / 6) * Math.PI) * 6])); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, GOLD[i & 1 ? 3 : 5]); }   // the chain of office
  }, { sep: E.sky[0] });
  F.part((L) => leg(L, lN, false), { sep: E.sky[0] });
  F.part((L) => {
    const c = T(head);
    if (sen) {   // a deep black hood, a gold circlet, and in it a white mask with nothing behind its eyes
      ribbon(L, [T(add(neck, [-7, 4])), T(add(neck, [-9, -10]))], [W(14), W(20)], (s, u) => (u > W(12) ? GOLD[s < 0 ? 4 : 3] : tone(BLACK, 0.4 - s * 0.2)), { flat: true });   // the high collar
      orb(L, c[0], c[1], W(5.6), W(6.4), MASK.slice(2), 0.05);
      L.rect(Math.round(c[0] + W(0.6)), Math.round(c[1] - W(1.4)), Math.round(W(2.4)), 2, E.sky[0]); L.rect(Math.round(c[0] + W(3.4)), Math.round(c[1] - W(1.4)), Math.round(W(1.4)), 2, E.sky[0]);
      if (p.eyes) { L.px(Math.round(c[0] + W(1.6)), Math.round(c[1] - W(1.4)), VIO[5]); L.px(Math.round(c[0] + W(4)), Math.round(c[1] - W(1.4)), VIO[5]); }
      L.rect(Math.round(c[0] + W(1.4)), Math.round(c[1] + W(2.6)), Math.round(W(2.6)), 1, MASK[3]);
      const ring = (L2, pts, ws) => ribbon(L2, pts, ws, (s, u, x, y, nx, ny) => tone(BLACK, lit(s, nx, ny) + 0.1, s < -0.7 ? 1 : 0));
      ring(L, [T(add(head, [-6, 6])), T(add(head, [-5, -4])), T(add(head, [-9, -13])), T(add(head, [-15, -16]))], [W(12), W(15), W(9), W(2)]);   // the hood, its point falling back
      ribbon(L, [T(add(head, [-6, -6])), T(add(head, [5, -7]))], [W(2.4), W(2.4)], (s) => GOLD[s < 0 ? 5 : 3], { flat: true });              // the circlet
    } else {     // a sallet with a slit visor, a bevor, and a plume in his colours
      orb(L, c[0], c[1], W(7), W(6.4), PLATE, 0.08); ribbon(L, [T(add(head, [-6, -2])), T(add(head, [-11, 3]))], [W(6), W(3)], (s, u, x, y, nx, ny) => tone(PLATE, lit(s, nx, ny)));
      L.rect(Math.round(c[0]), Math.round(c[1] - 1), Math.round(W(6)), 2, E.sky[0]); orb(L, c[0] + W(2), c[1] + W(4), W(4), W(3), PLATE, -0.06);
      const pl = HER[p.who].plume; ribbon(L, [T(add(head, [-1, -5])), T(add(head, [-7, -13])), T(add(head, [-16, -10 + (p.flap || 0) * 0.5]))], [W(4), W(7), W(2)], (s, u) => pl[clamp(Math.round(4 - s * 1.4 - u * 0.04), 1, pl.length - 1)]);
    }
  }, { sep: E.sky[0], sepAll: true });
  F.part((L) => { seg(L, T(aN.sh), T(aN.el), W(9.5), W(8.5), PL, 0); orb(L, ...T(aN.el), W(4.6), W(4.2), PL, 0.12); seg(L, T(aN.el), T(aN.wr), W(8.5), W(7), PL, 0);
    orb(L, ...T(add(aN.wr, aN.u, 2)), W(4.6), W(4.6), PL, 0.04); }, { sep: E.sky[0], sepAll: true });
  if (!p.back) F.part((L) => weapon(L, false), { sep: E.sky[0], sepAll: true });
  F.finish();
  if (p.ring) glow(F.img, ...T(add(add(aN.wr, heading(p.wpn ?? -80), 52), [0, 0])), W(12), [GOLD[1], GOLD[2], GOLD[3]], { k: 0.6 });
  if (p.void) { const c = T(head); glow(F.img, c[0], c[1] - W(4), W(16), [VIO[0], VIO[1], VIO[2]], { k: 0.5 }); }
  if (p.dis) dissolve(F.img, p.dis, sen ? 11 : 4);
  const hd = heading(p.wpn ?? -80); Object.assign(F, { hand: [aN.wr[0] * K, aN.wr[1] * K], tip: add([aN.wr[0] * K, aN.wr[1] * K], hd, (p.who === 'red' ? 30 : p.who === 'sen' ? 52 : 54) * K), head: [head[0] * K, head[1] * K] });
  return F;
}

// ------------------------------------------------------------------------------------------------ what they send
// a blast of the clarion: three sound-arcs, the shape a ")" travelling forward
function blast(k, f) { const r = 8 + k * 5, img = new Img(r + 8, r * 2 + 8); for (let a = -70; a <= 70; a += 3) { const q = heading(a), x = Math.round(4 + q[0] * r - r * 0.55), y = Math.round(r + 4 + q[1] * r); img.rect(x, y, 2, 2, (a + f * 9) % 30 < 15 ? GOLD[5] : GOLD[3]); } return img; }
// an edict: a glyph of the castle's law burning violet, four of them
function glyph(k, f) { const img = new Img(18, 18), c = 9, R = f ? [VIO[3], VIO[5]] : [VIO[2], VIO[4]], L = (a, b, x2, y2) => img.line(a, b, x2, y2, R[1]);
  if (k === 0) { L(4, 3, 14, 3); L(9, 3, 9, 15); L(5, 15, 13, 15); } else if (k === 1) { L(4, 4, 14, 14); L(14, 4, 4, 14); L(9, 2, 9, 16); } else if (k === 2) { L(9, 2, 15, 9); L(15, 9, 9, 16); L(9, 16, 3, 9); L(3, 9, 9, 2); } else { L(3, 5, 15, 5); L(3, 13, 15, 13); L(6, 5, 12, 13); }
  const o = Img.from ? null : null; glow(img, c, c, 9, [VIO[0], VIO[1]], { k: 0.5, ph: f }); return img; }
function wave(f, dark) { const img = new Img(30, 26), R = dark ? VIO : E.stone; for (let x = 0; x < 30; x += 2) { const h = Math.round((f ? 20 : 13) * Math.sin(((x + 2) / 32) * Math.PI) * (0.7 + 0.3 * hash(x >> 1, f, 8))); for (let y = 0; y < h; y++) img.rect(x, 25 - y, 2, 1, y > h - 3 ? R[5] : R[y > h / 2 ? 3 : 2]); } img.outline(E.sky[0]); return img; }
function bellRing(r, f) { const img = new Img(r * 2 + 6, Math.round(r * 0.6) + 8), cx = r + 3, cy = Math.round(r * 0.3) + 4; for (let a = 0; a < 360; a += 2) { const q = heading(a), x = Math.round(cx + q[0] * r), y = Math.round(cy + q[1] * r * 0.3); if ((a + f * 20) % 40 < 26) img.rect(x, y, 2, 2, q[1] > 0 ? GOLD[4] : GOLD[2]); } return img; }
function puff(r, f) { const img = new Img(r * 2 + 4, r * 2 + 4), c = r + 2; img.ellipse(c, c, r, r, (x, y, u, v) => (bayer(x + f, y) > (1 - Math.hypot(u, v)) * 1.7 ? 0 : VIO[v < 0 ? 1 : 0])); return img; }
// the empty armour on the floor: plates, the mask, the hat, the rod with its bell
function heap() { const F = new Frame(200, 50, 100, 44), T = (q) => F.P(q); F.part((L) => {
  rib(L, [T([-60, -6]), T([-10, -10]), T([50, -5])], [10, 16, 9], BLACK, 0); ribbon(L, [T([-80, -3]), T([70, -3])], [4, 4], (s) => BLACK[s < 0 ? 4 : 2]); ribbon(L, [T([64, -8]), T([80, -6])], [9, 15], (s) => GOLD[s < 0 ? 4 : 2]);
  orb(L, ...T([20, -16]), 9, 8, MASK.slice(2), 0); const m = T([20, -16]); L.rect(m[0] - 4, m[1] - 2, 3, 2, E.sky[0]); L.rect(m[0] + 2, m[1] - 2, 3, 2, E.sky[0]);
  rib(L, [T([-30, -14]), T([-42, -24])], [16, 18], BLACK, 0.05); for (let i = 0; i < 8; i++) { const q = T([-20 + i * 6, -3 + (i & 1)]); L.rect(q[0], q[1], 3, 3, GOLD[i & 1 ? 3 : 5]); } }); F.finish(); return F; }

// ------------------------------------------------------------------------------------------------ poses
const fr = (p, dur) => { const F = armoured(p); return { F, dur, hand: F.hand, tip: F.tip, head: F.head }; };
export function build() {
  const P = new Pack(ID), keys = ['hand', 'tip', 'head'];
  for (const who of ['red', 'vert', 'sable']) {
    const R0 = who === 'red' ? { aN: [8, -18], wpn: -96, aF: [-5, -19] } : who === 'vert' ? { aN: [9, -22], wpn: -92, aF: [-5, -19] } : { aN: [9, -22], wpn: -94, aF: [-4, -20] };
    const H = (o) => ({ who, ...R0, ...o });
    P.anim(who + '_idle', [0, 1].map((i) => fr(H({ cr: i, flap: i * 2 }), 16)), true, keys);
    P.anim(who + '_walk', [0, 1, 2, 3].map((i) => fr(H({ st: Math.sin((i / 4) * Math.PI * 2), cr: (i & 1) * 2, flap: i & 1 ? 2 : 0 }), 8)), true, keys);
    if (who === 'red') {   // the clarion to his lips, a breath, the blast
      P.anim('red_tell', [0, 1].map((i) => fr(H({ aN: [14, -36], aF: [8, -30], wpn: -14 - i * 4, lean: -6, flap: i * 3 }), 8)), true, keys);
      P.anim('red_blast', [0, 1].map((i) => fr(H({ aN: [14, -36], aF: [8, -30], wpn: -10, lean: -2 + i * 2, flap: 4, cr: i }), 4)), true, keys);
    } else if (who === 'vert') {   // the lance lowered, a stamp; then couched for the charge
      P.anim('vert_tell', [0, 1].map((i) => fr(H({ aN: [10, -26], aF: [2, -24], wpn: -30 + i * 14, lean: 6, cr: 3, st: 0.5 }), 10)), true, keys);
      P.anim('vert_charge', [0, 1, 2, 3].map((i) => fr(H({ aN: [12, -24], aF: [4, -25], wpn: 2, lean: 16, cr: 3, st: Math.sin((i / 4) * Math.PI * 2) * 1.2, flap: i & 1 ? 4 : 0 }), 5)), true, keys);
    } else {   // the halberd drawn back high over his shoulder; then swept round low before him
      P.anim('sable_tell', [0, 1].map((i) => fr(H({ aN: [-4, -40], aF: [-2, -36], wpn: -150 - i * 4, lean: -10, back: true, st: -0.4 }), 9)), true, keys);
      P.anim('sable_sweep', [fr(H({ aN: [14, -30], aF: [6, -28], wpn: -40, lean: 4, st: 0.4 }), 3), fr(H({ aN: [16, -20], aF: [8, -20], wpn: 10, lean: 12, cr: 4, st: 0.6 }), 10), fr(H({ aN: [12, -16], aF: [6, -18], wpn: 40, lean: 10, cr: 3, st: 0.5 }), 10)], false, keys);
    }
    P.anim(who + '_hurt', [fr(H({ lean: -12, aN: [4, -16], aF: [-8, -14], wpn: -130 }), 10)], false, keys);
    P.anim(who + '_fall', [fr(H({ lean: -18, cr: 6, aN: [2, -14], aF: [-10, -12], wpn: -160 }), 8), fr(H({ lean: 30, cr: 16, aN: [16, -4], aF: [10, -4], wpn: 10 }), 10), fr(H({ lean: 70, cr: 30, aN: [22, -2], aF: [14, -2], wpn: 2, dis: 0.3 }), 10), fr(H({ lean: 80, cr: 34, aN: [24, -2], aF: [16, -2], wpn: 0, dis: 0.7 }), 12)], false, keys);
  }
  // the Seneschal
  const SR = { who: 'sen', aN: [10, -24], aF: [-6, -20], wpn: -92, eyes: true };
  const S = (o) => ({ ...SR, ...o });
  P.anim('sen_idle', [0, 1].map((i) => fr(S({ cr: i }), 18)), true, keys);
  P.anim('sen_walk', [0, 1, 2, 3].map((i) => fr(S({ st: Math.sin((i / 4) * Math.PI * 2) * 0.8, cr: (i & 1) * 1.5 }), 9)), true, keys);
  P.anim('sen_raise', [fr(S({ aN: [4, -50], aF: [2, -48], wpn: -100, lean: -8, bN: -1, bF: -1 }), 8), fr(S({ aN: [0, -52], aF: [-2, -50], wpn: -130, lean: -12, bN: -1, bF: -1, ring: true }), 10)], true, keys);
  P.anim('sen_slam', [fr(S({ aN: [16, -34], aF: [12, -34], wpn: -20, lean: 10 }), 3), fr(S({ aN: [20, -22], aF: [16, -22], wpn: 30, lean: 24, cr: 6, ring: true }), 18), fr(S({ aN: [18, -22], aF: [12, -22], wpn: 40, lean: 18, cr: 4 }), 10)], false, keys);
  P.anim('sen_wind', [0, 1].map((i) => fr(S({ aN: [-10, -26], aF: [-12, -24], wpn: 180 - i * 6, lean: -6, back: true, st: -0.5 }), 8)), true, keys);
  P.anim('sen_sweep', [fr(S({ aN: [14, -22], aF: [8, -22], wpn: -10, lean: 8, st: 0.5 }), 3), fr(S({ aN: [18, -16], aF: [12, -16], wpn: 20, lean: 14, cr: 4, st: 0.7 }), 10), fr(S({ aN: [12, -16], aF: [6, -16], wpn: 50, lean: 10, cr: 3, st: 0.6 }), 10)], false, keys);
  P.anim('sen_edict', [fr(S({ aF: [14, -40], bF: -1, aN: [10, -24], wpn: -92, lean: -4 }), 10), fr(S({ aF: [18, -34], aN: [10, -24], wpn: -92, lean: 4, ring: true }), 12)], false, keys);
  P.anim('sen_toll', [fr(S({ aN: [14, -40], aF: [10, -40], wpn: -60, bN: -1, bF: -1, lean: -4 }), 6), fr(S({ aN: [16, -16], aF: [12, -16], wpn: 88, lean: 10, cr: 4, ring: true }), 14)], false, keys);
  P.anim('sen_fade', [0.25, 0.5, 0.75].map((d) => fr(S({ dis: d, void: true }), 3)), false, keys);
  P.anim('sen_hurt', [fr(S({ lean: -10, aN: [6, -18], aF: [-8, -16], wpn: -120, void: true }), 12)], false, keys);
  P.anim('sen_die', [fr(S({ lean: -10, aN: [6, -18], aF: [-8, -16], wpn: -120, void: true }), 14), fr(S({ lean: 8, cr: 10, aN: [12, -8], aF: [4, -8], wpn: 60, void: true }), 18),
    fr(S({ lean: 20, cr: 24, aN: [16, -2], aF: [8, -2], wpn: 80, eyes: false }), 24), fr(S({ lean: 30, cr: 30, aN: [18, -2], aF: [10, -2], wpn: 86, eyes: false, dis: 0.5 }), 12)], false, keys);
  P.frame('sen_heap', heap(), 'heap');
  for (let k = 0; k < 3; k++) for (let f = 0; f < 2; f++) { const im = blast(k, f); P.put(`blast${k}_${f}`, im, 4, im.h >> 1, 'clarion'); }
  for (let k = 0; k < 4; k++) for (let f = 0; f < 2; f++) P.put(`glyph${k}_${f}`, glyph(k, f), 9, 9, 'edict');
  for (let f = 0; f < 2; f++) { P.put('wave' + f, wave(f, false), 15, 25, 'waves'); P.put('vwave' + f, wave(f, true), 15, 25, 'waves'); }
  [16, 30, 46].forEach((r, i) => { for (let f = 0; f < 2; f++) { const im = bellRing(r, f); P.put(`ring${i}_${f}`, im, im.w >> 1, im.h >> 1, 'toll'); } });
  [5, 9].forEach((r, i) => { for (let f = 0; f < 2; f++) { const im = puff(r, f); P.put(`shade${i}_${f}`, im, im.w >> 1, im.h >> 1, 'shade'); } });
  return P;
}

if (process.argv[1] && process.argv[1].endsWith('keep.mjs')) {
  const out = (process.argv[2] || process.env.OUT || '/tmp/out').replace(/\/$/, ''), P = build();
  console.log(ID, P.sheet(`${out}/sheet_${ID}.png`, 2));
}
export const bake = () => build().bake();
