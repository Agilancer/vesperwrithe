// Rimeglaive. A hounskull of rimed steel with a beak for a visor and a crown of ice spines, an indigo cloak hemmed in white
// fur, and a silver glaive on an ebony staff: a long reaping sweep from behind him, or a vault over the gap
// that comes down blade first and sets the frost running out along the flags.
// He stands in the armiger's harness (tools/art/foes/_armiger.mjs): its plate in his ice, a step down the ramp so the
// rime on it is the palest thing he wears (crusted on the breast and hanging off it in teeth), the cloak and the belt
// cloth simulated (tools/art/foes/_drape.mjs), the cloak's fur painted here along the hem the simulation leaves.
import { armiger, CHAINS } from './_armiger.mjs';
import { plateRig, collapse, arcOf, f, add, perp, neg, unit, dot2, L2, local, litSide, bar, FG, ENV, HERO } from './_plate.mjs';
import { ARMS, PHOBOS, BOSSES_4 } from '../palette.mjs';
import { swinger, sealed } from './_oathkit.mjs';

const I = ENV.ice, S = ARMS.silver, C = BOSSES_4.seerRobe.slice(0, 6), W = PHOBOS.bone, E = ARMS.ebony, F = FG.frost;
// the plate a step down its ramp, deep and blue, so the palest ice is kept for the rime that lies on it
const M = [I[0], I[1], I[1], I[2], I[3], I[4], I[5]];
const LIGHT = F.slice(1), CAPE = [40, 17];   // (the cloak: how long, how broad at the hem; the fur is cut to it)
// ---- the hounskull: 0-6 rimed steel, r s S W the silver of its brow and collar, k the sight and the breaths, c e E the
// light in it. The crown of ice (a b d f w, dark to white) is stamped into the same grid, so it nods and falls with him.
const SKULL = [
  '........2334455.............',
  '.....122334455666...........',
  '....12233445556666..........',
  '...1223344555666666.........',
  '..12233445556666666.........',
  '..122334455666666666........',
  '..122334rrsssssssSSSW.......',
  '..1223344kkkkkkceEEkk.......',
  '..12233445566666666665......',
  '..1223344W556666666555554...',
  '..122334425555555555544444..',
  '..1223344555554444433332....',
  '...122334455444333322.......',
  '...1223334444333322.........',
  '....rsSSWSSWSSWSSr..........',
  '.....122222222221...........',
];
// each spine: where it roots [x, row], how tall, how far its point leans, how broad at the root
const SPINES = [[3.5, 14, 6, -2.5, 3], [6.5, 12, 8, -2.5, 3.4], [10.5, 11, 11, -1.5, 4], [14.5, 11, 8, 0.5, 3.4], [17.5, 13, 6, 2, 3]];
function crowned(skull, spines, top) {
  const w = Math.max(...skull.map((r) => r.length)), g = [...Array.from({ length: top }, () => ''), ...skull].map((r) => [...r.padEnd(w, '.')]);
  for (const [x0, y0, h, lean, w0] of spines) for (let i = 0; i <= h; i++) {
    const t = i / h, y = y0 - i, hw = (w0 * (1 - t)) / 2, cx = x0 + lean * t, xa = Math.round(cx - hw), xb = Math.max(xa, Math.round(cx + hw) - 1);
    for (let x = xa; x <= xb; x++) if (g[y] && g[y][x] === '.') g[y][x] = i >= h - 1 ? 'w' : x === xb ? 'f' : x === xa && xb - xa >= 2 ? (i < 2 ? 'a' : 'b') : 'd';
  }
  return g.map((r) => r.join(''));
}
const helm = { at:[9,24], shear:.15, pal:{ a:F[1], b:F[2], d:F[3], f:F[4], w:F[5], r:S[1], s:S[2], S:S[3], W:S[4] }, g:crowned(SKULL, SPINES, 11) };

// The glaive, staff in the fist at h, blade along u: an ebony staff banded in silver with a spiked ferrule, a socket
// collar, and a long single-edged blade whose edge bellies out toward the point (on the +n side, the side that leads an
// overhead blow) with a hooked fluke on its back. o.rime: frost has run out along the edge (it glints). o.flip: he has
// rolled the staff in his fists, so the edge leads a cut that comes from under. LEN is the clips' reach, fist to point;
// the head is half as long again as it was and its belly a third broader, grown back down the staff from the same point.
const LEN = 64, HEAD = 35;
function glaive(L, h, u, o = {}) {
  const n0 = perp(u), n = o.flip || o.lying ? neg(n0) : n0, lit = litSide(n), sq = o.lying ? 0.5 : 1;
  bar(L, h, u, -24, HEAD + 1, 1.3, (t, s) => {
    if (t < -20.5) return Math.abs(s) < 1.4 - (-20.5 - t) * 0.38 ? (s > 0.2 ? S[3] : S[1]) : 0;
    if ([-19.5, -12, 9, 25].some((b) => Math.abs(t - b) < 0.9)) return s > 0.2 ? S[4] : S[2];
    return s > 0.45 ? E[4] : s > -0.5 ? E[3] : E[1];
  });
  local(L, add(h, u, 50), u, n, 21, (a0, b0) => {
    const a = a0 + 50, b = b0 / sq, s = b0 * lit;
    if (a < HEAD - 2.5 || a > LEN) return 0;
    // the socket: a collar of two rolls
    if (a < HEAD + 2) return Math.abs(b0) < 2.3 ? (Math.abs(a - HEAD + 0.3) < 0.6 ? S[1] : s > 0.5 ? S[4] : s > -0.7 ? S[3] : S[2]) : 0;
    const t = (a - HEAD - 2) / (LEN - HEAD - 2), tip = 0.5;
    const edge = t < 0.58 ? 2.6 + 6.3 * Math.sin((t / 0.58) * Math.PI / 2) : tip + (8.9 - tip) * Math.cos(((t - 0.58) / 0.42) * Math.PI / 2) ** 0.75;
    const back = t < 0.66 ? -2.5 : -2.5 + (tip + 2.5) * ((t - 0.66) / 0.34) ** 1.7;
    // the fluke: a hooked spike off the back, raked toward the staff
    const d = -b - 2.5;
    if (d > 0 && d < 7.4 && a > HEAD + 9.5 - d * 0.55 && a < HEAD + 15 - d * 1.15) return d > 6 ? S[1] : s > 0 ? S[3] : (a < HEAD + 11.4 - d * 0.75 ? S[1] : S[2]);
    if (b <= back || b >= edge) return 0;
    if (b > edge - 1.3 / sq) return o.rime && t > 0.3 && t < 0.8 ? F[5] : S[4];              // the ground edge
    if (b > edge - 2.7 / sq) return S[3];                                                    // its bevel
    if (b < back + 1.1 / sq) return s > 0 ? S[3] : S[1];                                     // the spine
    if (t > 0.08 && t < 0.72 && b > -0.5 && b < 0.9) return o.rime ? F[4] : F[3];             // the fuller, rime in it
    if (b < 1.6 && t < 0.2 && t > 0.02) return F[4];                                         // rime crusted in the angle by the socket
    return S[2];
  });
  if (o.rime && !o.lying) {
    const t = add(add(h, u, 54), n, 7.5);
    for (const [x, y] of [[4, 0], [0, 4]]) L.line(Math.round(t[0] - x), Math.round(t[1] - y), Math.round(t[0] + x), Math.round(t[1] + y), F[4]);
    L.rect(Math.round(t[0]) - 1, Math.round(t[1]) - 1, 2, 2, F[5]);
  }
}

// rime on the breast: a crust lying on its upper plate from the roped neckline down, hanging off it in teeth of unequal
// length (icicles), lit where the plate faces the light and blue where it turns away
const TEETH = [3.4, 1.5, 2.6, 4.0, 1.9, 3.0], CRUST = 14.2;
function breast({ u, v, df, db, keel }) {
  if (u > 15.9 || u < 9.6) return undefined;
  const side = v < keel - 1.6, sd = side ? 1 : 0;
  if (u >= CRUST) return db < 1.3 ? F[2] : df < 1.1 ? F[4] : u < CRUST + 0.7 ? F[3 - sd] : F[(df < 5 ? 5 : 4) - sd];
  const cell = (v + 20) / 2.4, i = Math.floor(cell), k = cell - i - 0.5, len = TEETH[((i % 6) + 6) % 6], d = CRUST - u;
  if (d > len || Math.abs(k) > 0.46 * (1 - d / len) + 0.04) return undefined;
  return F[(d > len - 1 ? 4 : k > 0.1 ? 5 : k > -0.16 ? 4 : 3) - sd];
}

const A = armiger({ id:'rimeglaive', Z:1.1, M, trim:S, cloth:C, legLift:1, chest:1.04, pauld:{ k:'dome', s:1 },
  cape:{ ramp:C, len:CAPE[0], w:CAPE[1], n:9, hem:W }, tabard:{ ramp:C, len:16, w:8, hem:S }, breast });
// his arms are the harness's, with the rime that has settled on each shoulder: a cap of frost along the top of the
// pauldron, hanging over it in teeth two pixels broad and of unequal length (the far one thinner and a step down)
const RIME = [2, 3, 2, 4, 3, 2, 5, 3];
const skin = (Fr, g, p, T, ctx) => {
  const s = A.skin(Fr, g, p, T, ctx), arm0 = s.arm, z = ctx.R.k;
  return { ...s, arm(L, a, far) {
    arm0(L, a, far); if (!a || Math.abs(p.lean || 0) > 60) return;
    const sh = T(a.sh), k = far ? 0.8 : 1, cx = Math.round(sh[0]), y1 = Math.round(sh[1] + 1);
    for (let x = Math.round(sh[0] - 8.5 * z * k); x <= Math.round(sh[0] + 6.5 * z * k); x++) {
      let y = y1 - Math.round(14 * z); while (y <= y1 && !L.a(x, y)) y++;
      const th = RIME[((((x - cx) >> 1) % 8) + 8) % 8] - (far ? 1 : 0);
      for (let j = 0; j < th && y + j <= y1 && L.a(x, y + j); j++) L.px(x, y + j, F[far ? (j === 0 ? 4 : 3) : j === 0 ? 5 : j < th - 1 ? 4 : 3]);
    }
  } };
};
export const rig = plateRig({
  k:1.4, wide:1.6, shN:-4, shF:4, neck:3.4, helm, wlen:LEN,
  stand:{ hip:[0,41], lean:5, fn:[11,0,0], ff:[-11,0,0], anT:[12,44], w:172, both:13 },
  weapon:(L, h, u, p) => glaive(L, h, u, p),
  hand:(L, at, u) => farFist(L, at, u),
  // behind him: the fur of his cloak (along the hem, where the simulation has left the cloth); and where
  // he lies, the cloak fallen in a heap on the flags, the fur furthest out
  back(L, { T, g, p, R }) {
    const down = Math.abs(p.lean || 0) > 60;
    if (!down && p.sim && p.sim.cape) fur(L, T, CHAINS.cape.anchor(g, R), p.sim.cape, R.k);
    if (!p.heap || !down) return;
    const Z = R.Z, fl = (x, y) => T([x * Z, -y * Z]);
    L.poly([fl(-46, 0), fl(-41, 5), fl(-30, 8), fl(-20, 6), fl(-10, 10), fl(0, 7), fl(4, 0)], C[2]);
    L.poly([fl(-40, 0), fl(-32, 5), fl(-24, 2), fl(-14, 7), fl(-6, 3), fl(-2, 0)], C[1]);
    L.poly([fl(-30, 8), fl(-20, 6), fl(-10, 10), fl(-12, 8), fl(-20, 4.5), fl(-29, 6.5)], C[3]);
    L.poly([fl(-48, 0), fl(-46, 3), fl(-41, 6.5), fl(-37, 5), fl(-40, 2), fl(-41, 0)], W[3]);
    L.poly([fl(-47, 2), fl(-45.5, 4), fl(-41, 6.5), fl(-39, 5.5), fl(-43, 3)], W[4]);
  },
  ...A, skin,
});
// The far fist closed round the staff: the harness's own far gauntlet (a step down, in the shade), laid again over the
// weapon it holds. (The rig's stock grid is a man's hand; his is half as big again.)
function farFist(L, at, u) {
  const z = rig.k, n0 = perp(u), n = dot2(n0, L2) >= 0 ? n0 : neg(n0), hw = 3 * z, t = (i) => M[Math.max(0, i - 1)];
  local(L, at, u, n, 5 * z, (a, s) => {
    if (a < -z || a > 2.2 * z || Math.abs(s) > hw || (a > 2.2 * z - 1.2 && Math.abs(s) > hw - 1.2)) return 0;
    if (a < 1 - z) return t(1);
    if (a > 0.5 * z && a < 0.5 * z + 1.2) return t(s > 0 ? 6 : 4);
    if (a > 0.5 * z + 1.2 && Math.abs((s + hw) % (1.5 * z) - 0.5) < 0.4) return t(1);
    return t(s > hw - 1 ? 4 : s > 0 ? 3 : s < 1 - hw ? 1 : 2);
  });
}
// The cloak's fur, where the simulation has left the cloth (A its pin at the collar, offs the chain from it): a thick
// roll along the hem, combed in locks of unequal length. One light:
// the top of a roll is the palest bone, its body a step down, the under side and the partings between locks grey.
function fur(L, T, A, offs, z) {
  const n = offs.length, a = T([A[0] + offs[n - 2][0], A[1] + offs[n - 2][1]]), b = T([A[0] + offs[n - 1][0], A[1] + offs[n - 1][1]]);
  const u = unit(a, b), n0 = perp(u), ac = n0[0] <= 0 ? n0 : neg(n0), hw = (CAPE[1] * z) / 2, LOCK = [1.2, 0, 1.8, 0.5, 1.4];
  local(L, b, u, ac, hw + 5, (t, s) => {
    if (Math.abs(s) > hw) return 0;
    const q = (s + 60) / 3.6, i = Math.floor(q), k = q - i, low = 1.6 + LOCK[i % 5] - Math.abs(k - 0.5) * 2.2;
    if (t < -3.8 || t > low) return 0;
    if (k < 0.16 && t > -1.2) return W[2];                                          // the parting between two locks
    return t < -2.6 ? W[5] : t < -0.2 ? W[4] : t < low - 1 ? W[3] : W[2];
  });
}

const { P, stepFoot } = rig;
const swing = swinger(rig);
// A stroke that goes round him level, as a scythe's does: from the side its point runs out from behind him, low along
// the flags across his shins and out in front, so its smear is the near half of that flat ring (its foot 2 px clear of
// the floor), not a wheel turned through the ground.
function ring(from, to, w = 26, sy = 0.32) {
  const a = rig.tipOf(from), b = rig.tipOf(to), h = Math.abs(b[0] - a[0]) / 2, yb = Math.max(a[1], b[1]), clear = Math.max(2, -2 - yb);
  const D = Math.max(0, ((h * sy) ** 2 - clear * clear) / (2 * clear));
  return arcOf([(a[0] + b[0]) / 2, yb - D], a, b, w, 0.3, -1, sy);
}
const key = (d, o = {}, more) => f(d, P(o), more);
const clip = (...frames) => ({ loop:false, frames });
function clips() {
  const idle = { loop:true, frames:[key(13), key(11, { hy:1, anT:[12,45], eye:1 }), key(12, { hy:1, w:175 }), key(11, { ht:2 })] };
  const foot = (i) => stepFoot(i, { adv:4, x0:8, lift:[3,6,3] });
  const walk = { loop:true, frames:Array.from({ length:8 }, (_, i) => key(6, {
    hip:[0, [40,41,42,41][i % 4]], fn:foot(i), ff:foot(i + 4), lean:8, tw:[.5,.2,0,-.2,-.5,-.2,0,.2][i],
    anT:[12 + Math.round(3 * Math.cos(i * Math.PI / 4)), 44], w:[150,152,154,152,150,148,146,148][i], both:12,
  }, { adv:4 })) };

  // The reap: the glaive is drawn round behind him, low, then sweeps under and out in front at the height of a man.
  // (he rolls the staff in his fists as he draws it back, so the edge leads the cut that comes from under)
  const wind = P({ hip:[-5,37], lean:-8, tw:-1, anT:[-16,37], w:292, both:12, eye:1, rime:1, flip:1 });
  const low = P({ hip:[2,34], lean:12, anT:[5,33], w:430, both:12, flip:1 });
  const out = P({ hip:[6,36], lean:20, tw:1, anT:[19,41], w:468, both:12, flip:1 });
  const reap = clip(
    key(6, { hip:[-1,40], lean:2, anT:[3,42], w:200 }),
    key(7, { hip:[-4,38], lean:-6, tw:-1, anT:[-12,38], w:262, flip:1 }),
    f(14, wind),
    f(3, { ...low, smear: ring(wind, low) }, { hit:[-20,-40,90,40] }),
    swing(4, low, out, -1, [10,-82,74,62]),
    key(12, { ...out, w:498, smear:undefined }),
    key(9, { hip:[2,39], lean:10, anT:[12,42], w:180 }),
    key(7));

  // The vault: down on his haunches, up and over with the blade cocked behind his crown, and down onto the flags with it.
  const crouch = P({ hip:[-3,29], lean:18, fn:[13,0,0], ff:[-12,0,0], anT:[2,36], w:222, both:12 });
  const rise = P({ hip:[2,54], lean:6, fn:[12,12,14], ff:[-8,16,-6], anT:[2,76], w:206, both:12 });
  const apex = P({ hip:[4,62], lean:0, fn:[15,24,10], ff:[-4,28,-8], anT:[0,84], w:214, both:12, eye:1, rime:1 });
  const fall = P({ hip:[6,48], lean:18, fn:[16,12,0], ff:[-6,15,-4], anT:[22,60], w:128, both:12 });
  const bite = P({ hip:[6,30], lean:34, curl:4, fn:[15,0,0], ff:[-11,0,0], anT:[22,30], w:66, both:12, flare:4 });
  const vault = clip(
    key(7, { hip:[-1,39], lean:6, anT:[4,44], w:196 }),
    f(10, crouch),
    f(4, rise, { adv:10 }), f(5, apex, { adv:10 }),
    swing(3, apex, fall, 1, [16,-128,62,74], { adv:8 }),
    swing(3, fall, bite, 1, [18,-78,62,78], { adv:3, ev:'thud', pt:[70,-1] }),
    f(16, { ...bite, rime:1 }),
    key(9, { hip:[2,36], lean:18, anT:[16,38], w:120 }),
    key(8, { hip:[0,39], lean:9, anT:[12,43], w:160 }));

  const reel = P({ hip:[-6,38], lean:-21, ht:-14, anT:[-8,50], w:150, eye:2, flare:-6, fn:[12,0,0], ff:[-13,0,0] });
  const hurt = clip(f(4, reel), key(6, { hip:[-3,39], lean:-10, anT:[2,46], w:160, flare:-3 }), key(5, { lean:2, w:168 }));
  const heap = P({ wn:null, both:undefined, hn:'open', heap:1, hip:[0,7], lean:85, an:[-68,18], af:[70,12], fn:[-18,3,-66], ff:[-29,2,-70], floorW:[-6,4,95] });
  const death = collapse({
    reel, stagger:P({ hip:[0,33], lean:8, anT:[6,40], w:140 }), buckle:P({ hip:[0,23], lean:24, anT:[12,32], w:110 }),
    kneel:P({ ...heap, hip:[0,15], lean:38, floorW:[0,5,95], helmOff:{ x:9, h:48, k:'air' } }),
    sink:[{ ...heap, lean:61, hip:[0,12] }, { ...heap, lean:73 }], heap,
    helm:[[-8,32,'air'],[-23,10,'side'],[-33,0,'side'],[-36,4,'rest'],[-38,0,'rest']], wisp:[13,12], pts:[[0,-15],[30,-8]],
  });
  return { idle, walk, reap, vault, hurt, death };
}

const kind = rig.air(rig.kindOf(clips), { tuck:.55 });
export const rimeglaive = sealed(kind, LIGHT, [I, S, C, W, E, F, PHOBOS.leather, HERO.smear, Object.values(FG).flat()]);
