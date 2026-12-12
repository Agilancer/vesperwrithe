// Velscour, the Dark Lord, boss of the Throne Spire: the last fight. Two bodies.
// The Lord: half as tall again as a man and more, in black-violet plate, a violet velvet cloak edged with gold, long
// silver hair, grey-violet skin, two black horns sweeping back and up from his temples (as his statue in the spire has
// them), and a long black sword with a gold hilt and an edge of violet fire. He waits on his throne with the sword
// planted between his knees and his hands on its pommel; standing, he plants it before him the same way.
// The Unbound: when his body can no longer hold what is in him the throne bursts and he rises out of a column of violet
// fire behind the dais, a giant of black glass: a faceted torso with violet veins and a heart of fire, the gold of his
// collar fused into it, the rags of his cloak behind; a horned head with a crown sunk into the brow; two great hands, each
// bound to its shoulder by a chain of glass lumps held in fire. The torso, the head, the hands, the arm lumps and the
// fire are separate pieces the game moves; all of them face the viewer, so a hand on the left is the right one mirrored.
// Missiles and fire: glass shards (16 headings), pillars of violet fire and the rune under each, a shockwave of glass,
// the beam's beads and the flame where it strikes, burning stones falling slantwise, the fire along the floor's edges,
// chips of glass, a glint, a puff of shade, and the sword left planted in the floor when he is gone.
//   node tools/art/bosses/spire.mjs [outDir]   writes the contact sheet
import { Img, C, clamp, lerp, hash, bayer, Frame, ribbon, LIGHT, ikp, add, sub, len, tone, lit, unit, perp, mid, seg, rib, orb, plate, glow, DIRS, dissolve, Pack } from './_kit4.mjs';
import { ENV as E, BOSSES_4 as B4 } from '../palette.mjs';

const ID = 'spire', GOLD = E.gold, ARM = B4.velArmour, CLK = B4.velCloak, SKIN = B4.velSkin, HAIR = B4.velHair, VF = B4.violetFire, OBS = B4.obsidian, INK = E.sky[0];
const K = 1.5, AR = ARM.slice(0, 6);   // the Lord's size against the herald rig of the keep
const rot = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const heading = (deg) => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
const ridged = (R, b = 0, step = 3) => (s, u) => tone(R, ((Math.floor(u / step) & 1) ? 0.58 : 0.44) - s * 0.22 + b);
const mask = (draw, w, h) => { const M = new Img(w, h); draw(M); return M; };

// black glass: the shape (a mask) cut into facets round seeded points, each tipped its own way off the shape's bulge;
// the seams between facets catch the light, and some of them are veins with the fire showing through.
function facets(L, M, R, o = {}) {
  const cs = o.cell || 12, seed = o.seed || 1, cells = new Map(), key = (gx, gy) => gx * 4096 + gy;
  const at = (gx, gy) => { const k = key(gx, gy); let s = cells.get(k); if (!s) { s = { x: (gx + 0.15 + hash(gx, gy, seed) * 0.7) * cs, y: (gy + 0.15 + hash(gx, gy, seed + 5) * 0.7) * cs, nx: (hash(gx, gy, seed + 31) - 0.5) * 1.1, ny: (hash(gx, gy, seed + 37) - 0.5) * 1.1, vein: hash(gx, gy, seed + 41) < (o.veins ?? 0.25) }; cells.set(k, s); } return s; };
  const b = M.bounds(); if (!b) return;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!M.a(x, y)) continue; const gx = Math.floor(x / cs), gy = Math.floor(y / cs); let s1 = null, s2 = null, d1 = 1e9, d2 = 1e9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const s = at(gx + i, gy + j), d = Math.hypot(x + 0.5 - s.x, y + 0.5 - s.y); if (d < d1) { d2 = d1; s2 = s1; d1 = d; s1 = s; } else if (d < d2) { d2 = d; s2 = s; } }
    const g = o.norm ? o.norm(x, y) : [0, 0], nx = clamp(g[0] + s1.nx * 0.6, -0.95, 0.95), ny = clamp(g[1] + s1.ny * 0.6, -0.95, 0.95), nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
    const v = ((nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]) + 0.3) / 1.28 + (o.bias || 0);
    let c = tone(R, v);
    if (d2 - d1 < 1.15) c = s1.vein && s2.vein ? VF[o.hot ?? 2] : s1.nx * LIGHT[0] + s1.ny * LIGHT[1] > s2.nx * LIGHT[0] + s2.ny * LIGHT[1] ? tone(R, v + 0.3) : R[0];
    L.px(x, y, c);
  }
}
// glowing cracks run over the opaque pixels of an image: random walks two pixels a step from seeded starts
function cracks(img, n, seed, R = [VF[3], VF[4]], area) {
  const b = area || img.bounds(); if (!b) return;
  for (let i = 0; i < n; i++) {
    let x = b.x + b.w * (0.2 + 0.6 * hash(i, seed, 3)), y = b.y + b.h * (0.15 + 0.7 * hash(i, seed, 4)), a = hash(i, seed, 5) * Math.PI * 2;
    for (let k = 0; k < 9 + (i % 5) * 3; k++) {
      a += (hash(i, k, seed) - 0.5) * 1.4; const nx = x + Math.cos(a) * 2, ny = y + Math.sin(a) * 2;
      const steps = 3; for (let t = 0; t <= steps; t++) { const px = Math.round(lerp(x, nx, t / steps)), py = Math.round(lerp(y, ny, t / steps)); if (img.a(px, py)) img.px(px, py, R[k < 3 ? 1 : 0]); }
      x = nx; y = ny;
    }
  }
}

// ------------------------------------------------------------------------------------------------ the sword
// h: where the near hand holds it; d: the way the blade points. Pommel, grip, gold guard, a black blade with its edge in
// violet fire. Lengths in rig units (times K).
const BLADE = 47;
function sword(L, T, W, h, d) {
  const n = perp(d), Q = (a, b = 0) => T(add(add(h, d, a), n, b));
  ribbon(L, [Q(4), Q(BLADE - 8), Q(BLADE)], [W(3.6), W(3), W(0.5)], (s, u) => (s > 0.45 ? VF[u > W(BLADE - 14) ? 4 : 3] : s < -0.62 ? OBS[5] : Math.abs(s) < 0.14 ? OBS[0] : OBS[2]), { flat: true });
  ribbon(L, [Q(-6), Q(2.4)], [W(2.2), W(2.2)], (s, u) => ((Math.floor(u / 3) & 1) ? GOLD[2] : OBS[s < 0 ? 4 : 2]), { flat: true });
  ribbon(L, [Q(3.6, -6.5), Q(2.8, 0), Q(3.6, 6.5)], [W(2), W(2.8), W(2)], (s) => GOLD[s < 0 ? 4 : 2]);
  orb(L, ...Q(-7.4), W(2.1), W(2.1), GOLD, 0.05); const g = Q(-7.4); L.rect(Math.round(g[0]) - 1, Math.round(g[1]) - 1, 2, 2, VF[4]);
}

// ------------------------------------------------------------------------------------------------ the Lord
// p: hip / cr / lean / st, g (the near hand on the hilt) + wpn (the blade's heading, deg: 0 forward, 90 down), one (the
// far hand free: aF), swF (the far hand holds the sword, the near one free: aN), back (the sword behind him), kN kF / fN fF
// (knees and feet set by hand), flare (the cloak blown back), wrap (the cloak drawn round him), hd (head offset), arc
// ([a0, a1]: the smear of a cut), aura, crk (cracks of fire), eyes ('hot'), nosword, plant (the point in the floor), dis
function lord(p) {
  const F = new Frame(300, 270, 150, 250), T = (q) => F.P([q[0] * K, q[1] * K]), W = (w) => w * K;
  const cr = p.cr || 0, st = p.st || 0, fl = p.flare || 0, lean = p.lean || 0;
  const hip = p.hip || [0, -40 + cr], B = (v) => add(hip, rot(v, lean)), Bo = (base, v) => add(base, rot(v, lean));
  const chest = B([2, -22]), neck = B([3, -34]), head = add(B([4, -42]), p.hd || [0, 0]);
  const shN = B([5, -30]), shF = B([-4, -31]), d = heading(p.wpn ?? 90), g = p.g || [16, -48];
  const arm = (sh, tgt, bend) => { const r = ikp(sh, tgt, 13, 13, bend); return { sh, el: r.mid, wr: r.end, u: unit(r.mid, r.end) }; };
  const hN = p.swF || p.nosword ? p.aN || g : g, hF = p.swF ? g : p.one || p.nosword ? p.aF || [-6, -46] : add(g, d, -4);
  const aN = arm(shN, hN, p.bN ?? 1), aF = arm(shF, hF, p.bF ?? 1), grip = p.swF ? aF.wr : aN.wr;
  const legOf = (side) => {
    const hj = add(hip, [side > 0 ? 3 : -3, 1]), s = side * st, foot = (side > 0 ? p.fN : p.fF) || [s * 10 + (side > 0 ? 2 : -3), -Math.max(0, -s) * 4], kn = side > 0 ? p.kN : p.kF;
    if (kn) return { hj, kn, an: add(foot, [0, -2]), foot };
    const r = ikp(hj, add(foot, [0, -2]), 20, 19, -1); return { hj, kn: r.mid, an: r.end, foot };
  };
  const lN = legOf(1), lF = legOf(-1);
  const pl = (R, b = 0) => (s, u, x, y, nx, ny) => tone(R, lit(s, nx, ny) + b + (Math.abs(s) < 0.18 ? 0.12 : 0), s > 0.7 ? -1 : 0);
  const leg = (L, l, far) => { const b = far ? -0.24 : -0.02; seg(L, T(l.hj), T(l.kn), W(12), W(10), AR, b); orb(L, ...T(l.kn), W(5.2), W(4.8), OBS, b + 0.25); seg(L, T(l.kn), T(l.an), W(9.5), W(7.5), AR, b);
    ribbon(L, [T(add(l.an, [-3, -1])), T(add(l.foot, [8, 0]))], [W(8), W(5)], pl(AR, b)); const q = T(add(l.an, [0, -3])); L.rect(Math.round(q[0] - W(4)), Math.round(q[1]), Math.round(W(8)), 2, GOLD[far ? 1 : 2]); };
  const fist = (L, a, far) => { const c = T(add(a.wr, a.u, 1.5)); orb(L, c[0], c[1], W(4.3), W(4.3), AR, far ? -0.16 : 0.04); const q = T(add(a.wr, a.u, -2.5)); orb(L, q[0], q[1], W(3.6), W(3.6), GOLD, far ? -0.3 : -0.05); };
  // the cloak, behind everything: from the shoulders to the hem, blown back by `flare`
  const cTop = Bo(neck, [-3, 3]), cMid = add(hip, [-8 - fl * 12, -2 - fl * 8]), cHem = [hip[0] - 13 - fl * 30, Math.min(-1, -1 - fl * 22)], Lc = (len(sub(cTop, cMid)) + len(sub(cMid, cHem))) * K;
  const cloakS = (s, u, x, y, nx, ny) => (u > Lc - 3 ? GOLD[s < 0 ? 3 : 2] : s > 0.88 ? GOLD[1] : tone(CLK, lit(s, nx, ny) * 0.85 + Math.sin(s * 3 * Math.PI + u * 0.07) * 0.14 - 0.02));
  F.part((L) => ribbon(L, [T(cTop), T(cMid), T(cHem)], [W(18), W(28), W(38 + fl * 8)], cloakS, { flat: true }));
  F.part((L) => { leg(L, lF, true); orb(L, ...T(Bo(shF, [0, -1])), W(6), W(5), OBS, -0.15); seg(L, T(aF.sh), T(aF.el), W(8.5), W(7.5), AR, -0.26); seg(L, T(aF.el), T(aF.wr), W(7.5), W(6), AR, -0.26); fist(L, aF, true); }, { sep: INK });
  if (!p.nosword && p.back) F.part((L) => sword(L, T, W, grip, d), { sep: INK });
  F.part((L) => {   // the hair down his back
    ribbon(L, [T(add(head, [-2, -5])), T(add(head, [-7, 1])), T(Bo(neck, [-8 - fl * 4, 8 - fl * 3])), T(Bo(chest, [-12 - fl * 8, 13 - fl * 6]))], [W(9), W(10), W(8), W(3)], (s, u, x, y, nx, ny) => tone(HAIR, lit(s, nx, ny) * 0.9 + Math.sin(s * 7 + u * 0.16) * 0.1 + 0.04));
  }, { sep: INK });
  F.part((L) => {   // the tassets, the breastplate, the gold of the belt and gorget, the violet stone on his breast
    ribbon(L, [T(B([1, -3])), T(B([2, 13]))], [W(19), W(25)], (s, u, x, y, nx, ny) => (u > W(15) ? GOLD[s < 0 ? 3 : 2] : u % W(4) < 1.2 ? ARM[1] : tone(AR, lit(s, nx, ny) - 0.02)), { flat: true });
    ribbon(L, [T(B([0, 2])), T(chest), T(neck)], [W(17), W(22), W(15)], pl(AR, -0.02));
    ribbon(L, [T(B([-7, 0])), T(B([7, -1]))], [W(2.6), W(2.6)], (s) => GOLD[s < 0 ? 4 : 2], { flat: true });
    ribbon(L, [T(Bo(neck, [-4, 3])), T(Bo(neck, [4, 1]))], [W(3.2), W(3.2)], (s) => GOLD[s < 0 ? 4 : 2]);
    orb(L, ...T(Bo(chest, [3, 0])), W(2.2), W(2.4), VF, 0.15);
  }, { sep: INK });
  F.part((L) => leg(L, lN, false), { sep: INK });
  F.part((L) => {   // the head in profile: the far horn, the face, the silver hair over the crown, the ear, the near horn
    const R = (v) => T(add(head, rot(v, p.hl ?? lean * 0.4)));
    ribbon(L, [[3, -5], [5.5, -10], [6, -16], [3.5, -22]].map(R), [W(3.4), W(3), W(2), W(0.6)], ridged(OBS, -0.2, 3));   // the far horn, rising up and out
    orb(L, ...R([0, 0]), W(5.6), W(6.6), SKIN, 0.04);
    ribbon(L, [R([0, 3]), R([5, 5.4])], [W(7), W(3.4)], (s, u, x, y, nx, ny) => tone(SKIN, lit(s, nx, ny) - 0.06));
    L.poly([R([5, -2]), R([6.8, 1.4]), R([5, 1.8])], SKIN[3]);
    ribbon(L, [R([1, -6.6]), R([-2.4, -6.6]), R([-5.8, -2.6]), R([-6.4, 3])], [W(3.2), W(6), W(7.2), W(6.4)], (s, u, x, y, nx, ny) => tone(HAIR, lit(s, nx, ny) + Math.sin(u * 0.5) * 0.08));
    L.poly([R([-1, -1]), R([-6.5, -4.2]), R([-1.2, 2])], SKIN[2]);
    const e = R([3, -1.2]); L.rect(Math.round(e[0]), Math.round(e[1]), 3, 2, p.eyes === 'hot' ? VF[5] : VF[4]); const br = R([2.4, -2.8]); L.rect(Math.round(br[0]), Math.round(br[1]), 4, 1, SKIN[0]);
    ribbon(L, [[0.5, -5], [-4, -8], [-8, -13], [-8.6, -20], [-5.6, -26]].map(R), [W(3.8), W(3.4), W(2.8), W(1.8), W(0.6)], ridged(OBS, 0.04, 3));   // the near horn, swept back then up
  }, { sep: INK, sepAll: true });
  F.part((L) => {   // the near pauldron: a black glass shell with two spikes, a gold rim under it
    const c = Bo(shN, [-1, -1]); orb(L, ...T(c), W(7.6), W(6), OBS, 0.12);
    for (const [a, b2, e2] of [[[-5, -3], [-9, -12], [-1, -5]], [[0, -5], [-1, -13], [4, -5]]]) L.poly([T(Bo(c, a)), T(Bo(c, b2)), T(Bo(c, e2))], OBS[3]);
    ribbon(L, [T(Bo(c, [-6, 4.6])), T(Bo(c, [6, 4.6]))], [W(2), W(2)], (s) => GOLD[s < 0 ? 4 : 2], { flat: true });
  }, { sep: INK, sepAll: true });
  if (p.arc) F.part((L) => {   // the smear of a cut: a band of violet in dither along the arc the blade swept
    const c = T(grip), [a0, a1] = p.arc, lo = Math.min(a0, a1), hi = Math.max(a0, a1), r0 = W(24), r1 = W(BLADE + 2);
    for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) { const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r < r0 || r > r1) continue; const a = (Math.atan2(dy, dx) * 180) / Math.PI; if (a < lo || a > hi) continue;
      const t = a1 > a0 ? (a - lo) / (hi - lo) : (hi - a) / (hi - lo); if (bayer(x >> 1, y >> 1) > t * 1.1) continue; L.px(x, y, VF[r > r1 - 3 ? 4 : r > (r0 + r1) / 2 ? 3 : 2]); }
  });
  F.part((L) => { seg(L, T(aN.sh), T(aN.el), W(8.5), W(7.5), AR, 0); orb(L, ...T(aN.el), W(4.4), W(4), OBS, 0.3); seg(L, T(aN.el), T(aN.wr), W(7.5), W(6), AR, 0); fist(L, aN, false); }, { sep: INK, sepAll: true });
  if (!p.nosword && !p.back) F.part((L) => sword(L, T, W, grip, d), { sep: INK, sepAll: true });
  if (p.wrap) F.part((L) => ribbon(L, [T(Bo(shN, [2, -2])), T(B([12, -4])), T([12 + st * 4, -2])], [W(16), W(26), W(30)], cloakS, { flat: true }), { sep: INK, sepAll: true });
  F.finish();
  if (p.plant) for (let y = F.oy + 2; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  if (p.crk) cracks(F.img, p.crk, 7, [VF[3], VF[5]]);
  if (p.aura) glow(F.img, ...T(Bo(chest, [0, 4])), W(34), [VF[0], VF[1], VF[2]], { k: 0.5, ry: W(46) });
  if (p.cast) glow(F.img, ...T(add(aN.wr, aN.u, 2)), W(11), [VF[1], VF[2], VF[3], VF[4]], { k: 0.8 });
  if (p.dis) dissolve(F.img, p.dis, 13);
  const S = (q) => [q[0] * K, q[1] * K];
  Object.assign(F, { hand: S(p.swF ? aN.wr : grip), tip: S(add(grip, d, BLADE)), head: S(head) });
  return F;
}

// the throne: a tall slab of black stone with a pointed top and horns at its shoulders, violet velvet in its back with
// his mark in gold, a seat at the height of his knees, arms with gold knobs, a stepped plinth
const MARK = ['..x...x..', '.x.....x.', '..xxxxx..', '.x..x..x.', 'x...x...x', '.x..x..x.', '..xxxxx..', '....x....', '...xxx...'];
function throne() {
  const F = new Frame(130, 200, 65, 192), T = (q) => F.P(q);
  F.part((L) => {
    for (const s of [-1, 1]) ribbon(L, [T([s * 22, -140]), T([s * 32, -150]), T([s * 35, -166]), T([s * 29, -180])], [8, 6.5, 4, 1], ridged(OBS, 0.05, 4));
    plate(L, [T([-26, -34]), T([26, -34]), T([26, -140]), T([0, -170]), T([-26, -140])], OBS, 3);
  });
  F.part((L) => {
    plate(L, [T([-18, -40]), T([18, -40]), T([18, -132]), T([0, -154]), T([-18, -132])], GOLD, 1, { up: 1, down: 0 });
    plate(L, [T([-15, -42]), T([15, -42]), T([15, -131]), T([0, -150]), T([-15, -131])], CLK, 3, { fn: (x, y, c) => ((x + y) % 10 === 0 ? CLK[2] : c) });
    const o = T([0, -112]); MARK.forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] === 'x') L.rect(o[0] - 9 + i * 2, o[1] - 9 + j * 2, 2, 2, GOLD[i > 4 ? 3 : 4]); });
  });
  F.part((L) => {
    plate(L, [T([-30, 0]), T([30, 0]), T([28, -24]), T([-28, -24])], OBS, 2);
    plate(L, [T([-34, -24]), T([34, -24]), T([34, -34]), T([-34, -34])], OBS, 4);
    ribbon(L, [T([-34, -25]), T([34, -25])], [2, 2], (s) => GOLD[s < 0 ? 3 : 2], { flat: true });
    for (const s of [-1, 1]) { plate(L, [T([s * 30 - 3, -34]), T([s * 30 + 3, -34]), T([s * 30 + 3, -56]), T([s * 30 - 3, -56])], OBS, 3); orb(L, ...T([s * 30, -58]), 4.5, 4.5, GOLD, 0); }
    ribbon(L, [T([-24, -8]), T([24, -8])], [2, 2], (s) => GOLD[2], { flat: true });
  }, { sep: INK });
  F.finish(); return F;
}

// ------------------------------------------------------------------------------------------------ the Unbound
// the torso, from the waist (the origin) to the collar: crack 0 whole, 1 split (his last quarter), 2 breaking (dying)
function torso(pulse, crack) {
  const F = new Frame(270, 200, 135, 176), O = [F.ox, F.oy], P = (x, y) => [O[0] + x, O[1] + y];
  // the rags of his cloak behind the shoulders, torn, the fire lifting them
  F.part((L) => { for (const s of [-1, 1]) ribbon(L, [P(s * 64, -98), P(s * 86, -50), P(s * 96 + pulse * s * 2, 4)], [26, 34, 38], (q, u, x) => (u > 96 - ((hash(x >> 1, 3) * 20) | 0) ? 0 : tone(CLK, 0.32 - q * s * 0.18 + Math.sin(q * 6 + u * 0.1) * 0.1)), { flat: true }); });
  const M = mask((m) => { m.poly([P(-44, 0), P(44, 0), P(56, -44), P(74, -86), P(52, -106), P(-52, -106), P(-74, -86), P(-56, -44)], INK); for (const s of [-1, 1]) m.ellipse(...P(s * 78, -92), 30, 24, INK); m.rect(...P(-20, -124), 40, 22, INK); }, F.w, F.h);
  F.part((L) => {
    facets(L, M, OBS, { cell: 19, seed: 11, veins: 0.5, hot: 2 + pulse + (crack ? 1 : 0), norm: (x, y) => { const dx = x - O[0], dy = y - O[1]; for (const s of [-1, 1]) { const u = (dx - s * 78) / 32, v = (dy + 92) / 26; if (u * u + v * v < 1) return [u * 0.9, v * 0.8]; } return [clamp(dx / 95, -0.85, 0.85), clamp((dy + 70) / 120, -0.7, 0.7)]; }, bias: -0.1 });
    // the heart: the fire showing through his breast, his mark burnt into it
    orb(L, ...P(0, -62), 11, 12, VF, pulse ? 0.12 : 0, (x, y, u, v, c) => (Math.abs(u) < 0.14 || Math.abs(v + 0.1) < 0.1 ? VF[5] : c));
    // the gold of his collar, sunk into the glass
    ribbon(L, [P(-32, -106), P(0, -100), P(32, -106)], [6, 7, 6], (s, u) => GOLD[s < 0 ? 4 : (Math.floor(u / 5) & 1) + 1]);
    for (const s of [-1, 1]) ribbon(L, [P(s * 82, -108), P(s * 94, -128), P(s * 98, -148)], [13, 8, 1], ridged(OBS, 0.08, 4));
  });
  F.finish();
  if (crack) { cracks(F.img, crack > 1 ? 34 : 14, 23, crack > 1 ? [VF[4], VF[5]] : [VF[3], VF[4]]); if (crack > 1) glow(F.img, ...P(0, -62), 60, [VF[1], VF[2], VF[3]], { k: 0.6 }); }
  return F;
}
// the head, seen from the front (its centre the origin): k 'idle' | 'glow' | 'roar'; ph (the fire of his hair), crack
function head(k, ph, crack) {
  const F = new Frame(170, 160, 85, 100), P = (x, y) => [F.ox + x, F.oy + y], jaw = k === 'roar' ? 9 : 0;
  F.part((L) => {   // his hair become pale fire, streaming up behind the horns
    for (let i = 0; i < 7; i++) { const x = -18 + i * 6, sw = Math.sin(ph * 1.9 + i * 1.3) * 7, h = 40 + ((i * 7) % 5) * 5;
      ribbon(L, [P(x, -12), P(x + sw * 0.5, -12 - h * 0.5), P(x + sw, -12 - h)], [8, 5, 1], (s, u, X, Y) => (u > h * 0.55 && bayer(X >> 1, Y >> 1) < (u - h * 0.55) / (h * 0.5) ? 0 : u > h * 0.6 ? VF[3] : u > h * 0.3 ? VF[2] : HAIR[1 + (s > 0 ? 1 : 0)])); }
    for (const s of [-1, 1]) ribbon(L, [P(s * 20, -18), P(s * 40, -28), P(s * 54, -46), P(s * 55, -68), P(s * 47, -86)], [14, 13, 10, 6, 1], ridged(OBS, s > 0 ? 0.06 : -0.04, 5));
  });
  const M = mask((m) => { m.poly([P(-21, -28), P(21, -28), P(26, -8), P(17, 18), P(0, 26), P(-17, 18), P(-26, -8)], INK); if (jaw) { m.poly([P(-15, 12), P(15, 12), P(12, 26 + jaw), P(0, 32 + jaw), P(-12, 26 + jaw)], INK); } }, F.w, F.h);
  F.part((L) => {
    facets(L, M, OBS, { cell: 11, seed: 5, veins: 0.2, hot: 3, norm: (x, y) => [clamp((x - F.ox) / 30, -0.8, 0.8), clamp((y - F.oy + 4) / 36, -0.7, 0.7)], bias: 0 });
    // the brow, heavy over the eyes; the eyes, two slits of fire slanting up and out
    for (const s of [-1, 1]) { L.poly([P(s * 4, -10), P(s * 22, -14), P(s * 22, -10), P(s * 5, -7)], OBS[1]); L.poly([P(s * 5, -5), P(s * 17, -9), P(s * 17, -6), P(s * 6, -3)], k === 'glow' ? VF[5] : VF[4]); }
    if (jaw) { L.poly([P(-12, 10), P(12, 10), P(10, 22 + jaw), P(-10, 22 + jaw)], INK); for (let x = -10; x <= 8; x += 4) { L.poly([P(x, 10), P(x + 3, 10), P(x + 1.5, 14)], OBS[6]); L.poly([P(x, 22 + jaw), P(x + 3, 22 + jaw), P(x + 1.5, 18 + jaw)], OBS[5]); } L.rect(...P(-7, 16), 14, 3 + jaw - 4, VF[3]); L.rect(...P(-4, 17), 8, 2, VF[5]); }
    else L.rect(...P(-8, 15), 16, 2, VF[1]);
    // the crown sunk into his brow: a band of gold with three points
    ribbon(L, [P(-22, -24), P(0, -17), P(22, -24)], [4, 4, 4], (s) => GOLD[s < 0 ? 4 : 2]);
    for (const x of [-12, 0, 12]) L.poly([P(x - 3, -18 - (x ? 3 : 0)), P(x, -30 - (x ? 0 : 4)), P(x + 3, -18 - (x ? 3 : 0))], GOLD[x > 0 ? 2 : 3]);
  });
  F.finish();
  if (crack) cracks(F.img, crack > 1 ? 16 : 7, 41, crack > 1 ? [VF[4], VF[5]] : [VF[3], VF[4]], { x: F.ox - 24, y: F.oy - 26, w: 48, h: 50 });
  if (k === 'glow') for (const s of [-1, 1]) glow(F.img, F.ox + s * 11, F.oy - 6, 13, [VF[1], VF[2], VF[3]], { k: 0.7, ry: 8 });
  return F;
}
// a hand, the right one, front on (its origin where it meets the floor); k 'open' (hovering, the claws down), 'fist'
// (clenched, the knuckles down), 'flat' (spread on the floor). wrist: how far above the origin the arm comes in
export const WRIST = { open: 82, fist: 60, flat: 40 };   // (x 1.35 of the numbers below)
function hand(k) {
  const Z = 1.35, F = new Frame(150, 120, 75, 112), P = (x, y) => [F.ox + x * Z, F.oy + y * Z], cuff = (y) => { ribbon(F.img, [P(-15, y), P(15, y)], [7 * Z, 7 * Z], (s, u) => GOLD[s < 0 ? 4 : 2 + (Math.floor(u / 6) & 1)], { flat: true }); };
  const glass = (draw, seed, cell = 9) => { const M = mask(draw, F.w, F.h); F.part((L) => facets(L, M, OBS, { cell, seed, veins: 0.22, hot: 3, norm: (x, y) => [clamp((x - F.ox) / 54, -0.8, 0.8), clamp((y - F.oy + 54) / 80, -0.7, 0.7)], bias: 0.02 }), { sep: INK }); };
  const claw = (L, a, b, w) => { ribbon(L, [a, b], [w, 1], (s) => (s > 0.3 ? VF[4] : OBS[s < -0.4 ? 5 : 3])); };
  if (k === 'open') {
    glass((m) => { for (const [x0, x1, l] of [[-15, -19, 24], [-5, -6, 28], [5, 6, 27], [14, 19, 22]]) ribbon(m, [P(x0, -34), P(x1, -34 + l)], [9 * Z, 6 * Z], () => INK); ribbon(m, [P(-19, -46), P(-30, -26)], [10 * Z, 6 * Z], () => INK); }, 9, 6);
    glass((m) => m.poly([P(-19, -60), P(19, -60), P(22, -34), P(16, -26), P(-16, -26), P(-22, -34)], INK), 3);
    F.part((L) => { for (const [x1, l] of [[-19, 24], [-6, 28], [6, 27], [19, 22]]) claw(L, P(x1, -36 + l), P(x1 + Math.sign(x1) * 1, -26 + l), 5 * Z); claw(L, P(-30, -28), P(-33, -20), 5 * Z); });
    cuff(-58);
  } else if (k === 'fist') {
    glass((m) => { m.poly([P(-24, -44), P(22, -44), P(26, -12), P(22, 0), P(-22, 0), P(-26, -12)], INK); }, 7, 11);
    F.part((L) => { for (let i = 0; i < 4; i++) { const x = -18 + i * 12; orb(L, ...P(x, -6), 7 * Z, 6 * Z, OBS, 0.1); const q = P(x - 5, -14); L.rect(Math.round(q[0]), Math.round(q[1]), Math.round(10 * Z), 1, OBS[0]); } ribbon(L, [P(-26, -26), P(-6, -18)], [10 * Z, 8 * Z], (s, u, x, y, nx, ny) => tone(OBS, lit(s, nx, ny))); }, { sep: INK });
    cuff(-44);
  } else {
    glass((m) => { m.ellipse(...P(0, -12), 30 * Z, 12 * Z, INK); for (const [x, y] of [[-40, -4], [-24, -1], [24, -1], [40, -4]]) ribbon(m, [P(x * 0.5, -10), P(x, y)], [9 * Z, 6 * Z], () => INK); for (const x of [-12, 12]) ribbon(m, [P(x, -20), P(x, -32)], [26 * Z, 28 * Z], () => INK); }, 13, 11);
    F.part((L) => { for (const [x, y] of [[-40, -4], [-24, -1], [24, -1], [40, -4]]) claw(L, P(x, y), P(x + Math.sign(x) * 6, y + 1), 5 * Z); });
    cuff(-30);
  }
  F.finish(); return F;
}
// a lump of the arm: glass in a ring of fire
function lump(r, seed) { const F = new Frame(r * 2 + 16, r * 2 + 16, r + 8, r + 8), M = mask((m) => m.ellipse(F.ox, F.oy, r, r * 0.86, INK), F.w, F.h); F.part((L) => facets(L, M, OBS, { cell: Math.max(5, r * 0.6), seed, veins: 0.3, hot: 3, norm: (x, y) => [(x - F.ox) / r * 0.7, (y - F.oy) / r * 0.7], bias: 0.08 })); F.finish(); glow(F.img, F.ox, F.oy, r + 7, [VF[0], VF[1], VF[2]], { k: 0.55, ph: seed }); return F; }
// the column of fire he rises out of: narrow at the waist, wide on the floor, tongues licking up his belly
function skirt(f) {
  const w = 200, h = 118, img = new Img(w, h), cx = w / 2;
  for (let x = 0; x < w; x++) {
    const top = 4 + 34 * (0.5 + 0.5 * Math.sin(x * 0.19 + f * 1.6)) * (0.5 + 0.5 * Math.sin(x * 0.053 - f * 0.7 + 1)) + hash(x >> 2, f, 3) * 8;
    for (let y = Math.floor(top); y < h; y++) { const t = y / (h - 1), half = lerp(46, 96, t * t * 0.7 + t * 0.3), q = Math.abs(x + 0.5 - cx) / half; if (q > 1) continue;
      const heat = (1 - q) * Math.min(1, (y - top) / 34) + Math.sin(x * 0.45 + y * 0.09 - f * 2.2) * 0.12, fade = Math.min(1, (y - top) / 10, (1 - q) * 5);
      if (bayer(x >> 1, (y + f * 2) >> 1) > fade * 1.1) continue;
      img.px(x, y, VF[heat > 0.78 ? 5 : heat > 0.58 ? 4 : heat > 0.38 ? 3 : heat > 0.2 ? 2 : 1]); } }
  return img;
}
// a pillar of violet fire out of the floor: k 0 bursting, 1 2 full, 3 dying
function pillar(k) {
  const w = 40, h = 150, img = new Img(w, h), cx = w / 2, top = k === 0 ? h - 50 : k === 3 ? 30 : 6;
  for (let y = top; y < h; y++) { const t = (y - top) / (h - top), half = (k === 3 ? 7 : 12) + t * 4 + Math.sin(y * 0.25 + k * 2) * 2;
    for (let x = 0; x < w; x++) { const q = Math.abs(x + 0.5 - cx) / half; if (q > 1) continue; const f = Math.min(1, (y - top) / 16, (1 - q) * 3); if (bayer(x >> 1, (y + k * 3) >> 1) > f * 1.2) continue;
      img.px(x, y, VF[q < 0.3 ? 5 : q < 0.6 ? 4 : 3 - (k === 3 ? 1 : 0)]); } }
  for (let i = 0; i < 5; i++) { const x = Math.round(cx + (hash(i, k, 9) - 0.5) * 30), y = Math.round(top + hash(i, k, 8) * (h - top) * 0.6); img.rect(x, y, 2, 2, VF[4]); }
  return img;
}
function rune(f) { const img = new Img(40, 12), R = f ? [VF[3], VF[5]] : [VF[1], VF[3]]; img.ellipse(20, 6, 18, 5, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.78 ? R[1] : d > 0.6 ? 0 : Math.abs(u) < 0.08 || Math.abs(v) < 0.18 ? R[0] : 0; }); return img; }
// a shard of black glass flying along u: a long diamond, its edge in fire, a short trail of sparks behind it
function shard(u) { const img = new Img(36, 36), c = [18, 18], n = perp(u), Q = (a, b) => [c[0] + u[0] * a + n[0] * b, c[1] + u[1] * a + n[1] * b];
  img.poly([Q(13, 0), Q(1, 4), Q(-8, 0), Q(1, -4)], OBS[3]); img.poly([Q(13, 0), Q(1, 4), Q(-8, 0)], OBS[(n[0] * LIGHT[0] + n[1] * LIGHT[1]) > 0 ? 6 : 4]); img.line(...Q(13, 0).map(Math.round), ...Q(3, 0).map(Math.round), VF[5]);
  img.outline(INK); glow(img, ...Q(-4, 0), 10, [VF[0], VF[1], VF[2]], { k: 0.5 }); for (const a of [-12, -16]) { const q = Q(a, 0); img.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 2, VF[a === -12 ? 4 : 3]); } return img; }
// the shock of a fist on the flags: a crest of glass spikes driven up out of the floor, fire at their roots
function crest(f) { const img = new Img(36, 30); for (let x = 2; x < 34; x += 4) { const h = Math.round((f ? 24 : 16) * Math.sin(((x + 2) / 38) * Math.PI) * (0.65 + 0.35 * hash(x, f, 4))); img.poly([[x, 29], [x + 2, 29 - h], [x + 4, 29]], OBS[x < 18 ? 5 : 3]); img.line(x + 2, 29 - h, x + 2, 29 - h + 3, OBS[6]); }
  img.outline(INK); for (let x = 0; x < 36; x += 2) if (hash(x, f, 7) > 0.35) img.rect(x, 27, 2, 3, VF[3 + (x & 2 ? 1 : 0)]); return img; }
function bead(k) { const r = [2, 3, 5][k], img = new Img(r * 2 + 2, r * 2 + 2); img.ellipse(r + 1, r + 1, r, r, (x, y, u, v) => (u * u + v * v < 0.3 ? VF[5] : VF[k ? 4 : 3])); return img; }
function flame(f, w = 26, h = 36) { const img = new Img(w, h), cx = w / 2; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const t = y / h, half = (w / 2 - 2) * Math.min(1, t * 1.5) * (0.8 + 0.2 * Math.sin(y * 0.4 + f * 2.1 + x * 0.1)), q = Math.abs(x + 0.5 - cx) / Math.max(0.5, half); if (q > 1) continue; if (bayer(x >> 1, (y + f) >> 1) > Math.min(1, t * 2.4) * 1.1) continue; img.px(x, y, VF[q < 0.3 && t > 0.5 ? 5 : q < 0.6 ? 4 : 3]); } return img; }
// a stone of his tower torn loose and burning, falling slantwise down and right (mirrored for the other way)
function meteor(f) { const F = new Frame(56, 64, 34, 46), u = unit([0, 0], [0.42, 0.91]); const M = mask((m) => m.ellipse(F.ox, F.oy, 9, 8, INK), F.w, F.h); F.part((L) => facets(L, M, OBS, { cell: 6, seed: 3 + f, veins: 0.4, hot: 4, bias: 0.15 })); F.finish();
  for (let i = 0; i < 26; i++) { const t = i / 26, q = [F.ox - u[0] * (10 + i * 1.3), F.oy - u[1] * (10 + i * 1.3)], r = 7 * (1 - t) + 1; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const X = Math.round(q[0] + x), Y = Math.round(q[1] + y); if (F.img.a(X, Y) || x * x + y * y > r * r || bayer(X >> 1, (Y + f * 2) >> 1) > (1 - t) * 1.1) continue; F.img.px(X, Y, VF[t < 0.25 ? 5 : t < 0.55 ? 4 : 3]); } }
  return F; }
function chip(k) { const s = [5, 7, 9, 11][k], img = new Img(s + 4, s + 4); img.poly([[2, 2 + s * 0.3], [2 + s * 0.6, 2], [2 + s, 2 + s * 0.5], [2 + s * 0.4, 2 + s]], OBS[3]); img.poly([[2, 2 + s * 0.3], [2 + s * 0.6, 2], [2 + s * 0.5, 2 + s * 0.5]], OBS[5]); img.line(2 + s, 2 + s * 0.5 | 0, 2 + s * 0.4 | 0, 2 + s, VF[4]); return img; }
function star(f) { const img = new Img(17, 17), a = f ? 8 : 5; img.rect(8 - a, 8, a * 2 + 1, 1, VF[4]); img.rect(8, 8 - a, 1, a * 2 + 1, VF[4]); img.rect(7, 7, 3, 3, VF[5]); return img; }
function puff(r, f) { const img = new Img(r * 2 + 4, r * 2 + 4), c = r + 2; img.ellipse(c, c, r, r, (x, y, u, v) => (bayer(x + f, y) > (1 - Math.hypot(u, v)) * 1.7 ? 0 : (v < -0.3 ? VF[1] : OBS[2]))); return img; }
// the sword left standing in the floor: its point under the flags (the origin is where the blade goes in)
function plantedSword(dis) { const F = new Frame(60, 110, 30, 100), T = (q) => F.P([q[0] * K, q[1] * K]), W = (w) => w * K; F.part((L) => sword(L, T, W, [0, -BLADE + 3], [0, 1])); F.finish(); for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0); if (dis) dissolve(F.img, dis, 5); return F; }

// ------------------------------------------------------------------------------------------------ poses
const fr = (p, dur) => { const F = lord(p); return { F, dur, hand: F.hand, tip: F.tip, head: F.head }; };
export function build() {
  const P = new Pack(ID), keys = ['hand', 'tip', 'head'];
  const STAND = { g: [16, -48], wpn: 90, plant: true };
  P.anim('seat', [0, 1].map((i) => fr({ hip: [0, -25 + i * 0.5], kN: [18, -26], fN: [20, 0], kF: [16, -27], fF: [15, 0], g: [22, -42 + i * 0.5], wpn: 90, plant: true, hd: [0, i * 0.5], flare: -0.1 }, 24)), true, keys);
  P.anim('rise', [fr({ hip: [3, -30], lean: 16, fN: [13, 0], fF: [7, 0], g: [24, -40], wpn: 90, plant: true, eyes: 'hot' }, 14), fr({ hip: [2, -37], lean: 6, fN: [8, 0], fF: [2, 0], g: [20, -46], wpn: 90, plant: true, eyes: 'hot', flare: 0.15 }, 14)], false, keys);
  P.anim('idle', [0, 1].map((i) => fr({ ...STAND, cr: i, g: [16, -48 + i], flare: i * 0.06 }, 20)), true, keys);
  P.anim('walk', [0, 1, 2, 3].map((i) => { const s = Math.sin((i / 4) * Math.PI * 2); return fr({ st: s * 0.9, cr: (i & 1) * 1.5, one: true, g: [7, -46 + (i & 1)], wpn: 152, aF: [-3 - s * 4, -46], flare: 0.12 + (i & 1) * 0.06 }, 9); }), true, keys);
  P.anim('float', [0, 1].map((i) => fr({ hip: [0, -44 + i], fN: [5, -2], fF: [-2, -5], one: true, g: [6, -48], wpn: 140, aF: [-8, -48], flare: 0.5 + i * 0.1 }, 12)), true, keys);
  P.anim('wrap', [0.4, 1].map((w, i) => fr({ ...STAND, wrap: true, flare: 0.3 - i * 0.2, cr: i * 2 }, 6)), false, keys);
  P.anim('fade', [0.3, 0.6, 0.85].map((d) => fr({ ...STAND, wrap: true, cr: 2, dis: d }, 4)), false, keys);
  P.anim('appear', [0.85, 0.6, 0.3].map((d) => fr({ ...STAND, wrap: true, cr: 2, dis: d, plant: false }, 4)), false, keys);
  P.anim('tellL', [0, 1].map((i) => fr({ cr: 7 + i, lean: -4, st: 0.9, g: [-3, -42], wpn: 0, flare: 0.25 + i * 0.05, eyes: 'hot' }, 8)), true, keys);
  P.anim('lunge', [0, 1].map((i) => fr({ cr: 8, lean: 18, st: 1.4, g: [24, -46], wpn: 0, flare: 0.9 + i * 0.1, arc: i ? null : null }, 5)), true, keys);
  P.anim('raise', [0, 1].map((i) => fr({ g: [8, -84 - i * 2], wpn: 90, bN: -1, bF: -1, lean: -4, flare: 0.2, aura: i === 1, eyes: 'hot' }, 9)), true, keys);
  P.anim('plant', [fr({ cr: 10, lean: 10, g: [19, -40], wpn: 90, plant: true, flare: 0.35, aura: true, eyes: 'hot' }, 12), fr({ cr: 9, lean: 8, g: [19, -41], wpn: 90, plant: true, flare: 0.25 }, 14)], false, keys);
  P.anim('cast', [0, 1].map((i) => fr({ swF: true, back: true, g: [-6, -46], wpn: 115, aN: [16, -94 - i * 2], bN: -1, lean: -6, flare: 0.3 + i * 0.1, cast: true, eyes: 'hot' }, 8)), true, keys);
  P.anim('tellC', [0, 1].map((i) => fr({ g: [-5, -80 - i], wpn: -150, back: true, lean: -8, st: -0.5, flare: 0.15, eyes: 'hot' }, 8)), true, keys);
  P.anim('cut1', [fr({ g: [18, -74], wpn: -50, lean: 4, st: 0.4, arc: [-150, -50], flare: 0.3 }, 3), fr({ g: [24, -50], wpn: 40, lean: 16, cr: 6, st: 0.8, arc: [-60, 40], flare: 0.45 }, 12)], false, keys);
  P.anim('cut2', [fr({ g: [22, -46], wpn: 60, lean: 12, cr: 4, st: 0.8 }, 4), fr({ g: [16, -80], wpn: -70, lean: -6, st: 0.6, arc: [-70, 60], flare: 0.4 }, 12)], false, keys);
  P.anim('hurt', [fr({ lean: -14, one: true, g: [4, -46], wpn: 130, aF: [-9, -52], flare: 0.4, hd: [-1, 0] }, 10)], false, keys);
  const KNEEL = { hip: [0, -22], lean: 10, fN: [14, 0], kF: [-6, -2], fF: [-22, 0], g: [25, -36], wpn: 90, plant: true, hd: [1, 2] };
  P.anim('kneel', [0, 1].map((i) => fr({ ...KNEEL, cr: i, hip: [0, -22 + i * 0.6], flare: 0.1 }, 16)), true, keys);
  P.anim('burst', [0, 1].map((i) => fr({ hip: [0, -41], aN: [18, -92 - i * 2], aF: [-14, -90 - i * 2], bN: -1, bF: 1, nosword: true, lean: -10, hd: [-1, -1], aura: true, crk: 6 + i * 6, flare: 0.8 + i * 0.1, eyes: 'hot' }, 8)), true, keys);
  P.anim('crumble', [0, 0.35, 0.6, 0.85].map((dd, i) => fr({ ...KNEEL, nosword: true, aN: [24, -36], aF: [20, -38], hd: [2, 3], crk: i ? 0 : 8, dis: dd || undefined }, i ? 14 : 30)), false, keys);
  P.frame('throne', throne(), 'throne');
  P.frame('sword', plantedSword(0), 'sword'); P.frame('swordD0', plantedSword(0.4), 'sword'); P.frame('swordD1', plantedSword(0.75), 'sword');
  // the Unbound
  P.frame('t0', torso(0, 0), 'torso'); P.frame('t1', torso(1, 0), 'torso'); P.frame('tc', torso(1, 1), 'torso'); P.frame('td', torso(1, 2), 'torso');
  for (const [n, k, ph, c] of [['h0', 'idle', 0, 0], ['h1', 'idle', 1, 0], ['hg', 'glow', 2, 0], ['hr', 'roar', 1, 0], ['hc0', 'idle', 0, 1], ['hc1', 'idle', 1, 1], ['hcg', 'glow', 2, 1], ['hcr', 'roar', 1, 1], ['hd', 'roar', 2, 2]]) P.frame(n, head(k, ph, c), 'head');
  for (const k of ['open', 'fist', 'flat']) P.frame('hand_' + k, hand(k), 'hands');
  [14, 11, 8].forEach((r, i) => P.frame('lump' + i, lump(r, i + 2), 'arm'));
  for (let f = 0; f < 4; f++) { const im = skirt(f); P.put('fire' + f, im, im.w >> 1, im.h - 1, 'fire'); }
  // missiles and fire
  for (let k = 0; k < 4; k++) { const im = pillar(k); P.put('pillar' + k, im, im.w >> 1, im.h - 1, 'pillars'); }
  for (let f = 0; f < 2; f++) P.put('rune' + f, rune(f), 20, 6, 'pillars');
  DIRS(16).forEach((u, i) => P.put('gs' + i, shard(u), 18, 18, 'shards'));
  for (let f = 0; f < 2; f++) P.put('crest' + f, crest(f), 18, 29, 'shock');
  for (let k = 0; k < 3; k++) { const im = bead(k); P.put('bead' + k, im, im.w >> 1, im.h >> 1, 'beam'); }
  for (let f = 0; f < 3; f++) { const im = flame(f); P.put('burn' + f, im, im.w >> 1, im.h - 1, 'beam'); }
  for (let f = 0; f < 2; f++) P.frame('meteor' + f, meteor(f), 'meteor');
  for (let f = 0; f < 3; f++) { const im = flame(f + 3, 34, 30); P.put('edge' + f, im, 17, 29, 'edge'); }
  for (let k = 0; k < 4; k++) P.put('chip' + k, chip(k), 4, 4, 'chips');
  for (let f = 0; f < 2; f++) P.put('glint' + f, star(f), 8, 8, 'chips');
  [6, 10].forEach((r, i) => { for (let f = 0; f < 2; f++) { const im = puff(r, f); P.put(`puff${i}_${f}`, im, im.w >> 1, im.h >> 1, 'puff'); } });
  return P;
}

if (process.argv[1] && process.argv[1].endsWith('spire.mjs')) {
  const out = (process.argv[2] || '/tmp/claude-0/s/590596291414/scratchpad/bosses_4').replace(/\/$/, ''), P = build();
  console.log(ID, P.sheet(`${out}/sheet_${ID}.png`, 2));
}
export const bake = () => build().bake();
