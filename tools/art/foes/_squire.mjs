// The Squire (kind `squire`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). A boy's harness: a
// nasal helm over a mail coif with the oath-light behind the nasal, a moss tabard over a mail shirt, small plate on the
// legs; a short sword, and a buckler of leather-faced board with a steel rim and boss on the far fist. Quick and
// nervy: he bobs on his toes, darts in behind the buckler with one stab, and hops back out of reach. Timing, steps and
// blows are the old clips' to the tick (src/foes/knights.js reads them).
import { armiger, TONES as AT } from './_armiger.mjs';
import { plateRig, FG, LE, SM, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, bayer, ribbon, local, px, blend, snapU, litSide, unit } from './_plate.mjs';

const S = FG.steel, MS = FG.moss, HD = FG.hide, L2 = [-0.6, -0.8];
// ---- the nasal helm: a cap pointed a little forward, a dark brow band, the nasal bar down over the face, the face
// itself a void with the oath-light in it; a mail coif under the cap round the back of the head, the cheek and the
// throat, its links in rows two pixels wide. 0-6 steel, m n o the coif's links, k the void, e E the oath-light
const NASAL = { at: [5, 12], shear: 0.2, pal: { m: S[3], n: S[2], o: S[1] }, g: [
  '.....34.....',
  '....2345....',
  '...123456...',
  '..11234556..',
  '..112334556.',
  '.01122334556',
  '.34444555666',
  '.00111122235',
  '.mmnnmmeEk6k',
  '.nnmmnnkkk4k',
  '.mmnnmmnkkkk',
  '..nnmmnnmm..',
  '...ooooooo..'] };
// small sabatons: a boy's feet, two pixels shorter than a knight's
const SAB = {
  flat: { at: [2, 0], g: ['.343....', '.24451..', '12334556'] },
  tip: { at: [2, 0], g: ['.343....', '.2451...', '.23451..', '..12345.', '....123.'] },
  heel: { at: [2, 0], g: ['.343..56', '.244515.', '.1233...'] },
};

// ---- the short sword, from the fist: a ball pommel, the grip in the fist, a short cross, a blade lit along its top
// and dark under, narrowing to the point
export const SWL = 15;
function sword(L, h, u, p) {
  const n = perp(u), lit = litSide(n), dm = p.far ? 1 : 0, St = (i) => S[clamp(i - dm, 0, 6)];
  local(L, h, u, n, SWL + 6, (a, b) => {
    const s = b * lit;
    if (a > -4.6 && a < -2.6 && Math.abs(b) < 1.1) return St(s > 0 ? 5 : 3);          // the pommel
    if (a > -2.6 && a < 0.4 && Math.abs(b) < 0.62) return LE[s > 0 ? 3 : 1];          // the grip
    if (a > 0.4 && a < 1.6 && Math.abs(b) < 2.7) return St(Math.abs(b) > 2 ? 2 : s > 0 ? 5 : 3);   // the cross
    const hw = a < SWL - 3.6 ? 1.02 : 1.02 * clamp((SWL - a) / 3.6);
    if (a >= 1.6 && a < SWL && Math.abs(b) < hw) return a > SWL - 1.6 ? St(6) : St(s > 0 ? 5 : 3);
    return 0;
  });
}
// ---- the buckler: a disc of board faced with hide, a steel rim and a boss. fd is the way its face looks (screen,
// unit), t how far it is turned to us (1 full face, 0 edge on): the disc is drawn as the ellipse it makes, the boss
// standing off its face toward fd. Lit from the upper left
export function buckler(L, c, fd, t, dm = 0) {
  const ax = perp(fd), r = 5.2, rb = Math.max(1.35, r * t), off = Math.sqrt(Math.max(0, 1 - t * t)) * 1.7;
  const St = (i) => S[clamp(i - dm, 0, 6)], Hd = (i) => HD[clamp(i - dm, 0, 5)];
  // the disc as the ellipse it makes, pixel by pixel; its rim is every pixel of it with a side open to the outside
  const x0 = Math.floor(c[0] - 7), y0 = Math.floor(c[1] - 7), inside = (x, y) => { const d = [x + 0.5 - c[0], y + 0.5 - c[1]], a = d[0] * ax[0] + d[1] * ax[1], b = d[0] * fd[0] + d[1] * fd[1]; return (a / r) ** 2 + (b / rb) ** 2 <= 1; };
  for (let y = y0; y < y0 + 15; y++) for (let x = x0; x < x0 + 15; x++) {
    if (!inside(x, y)) continue;
    const d = [x + 0.5 - c[0], y + 0.5 - c[1]], dl = Math.hypot(d[0], d[1]) || 1, lt = (d[0] * L2[0] + d[1] * L2[1]) / dl, up = -d[1] / dl;
    const rim = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
    if (rim) L.px(x, y, St(lt > 0.5 ? 6 : up > 0.2 ? 5 : up > -0.45 ? 3 : 2));        // steel, lit along its upper arc
    else L.px(x, y, Hd(lt > 0.55 && dl > 2 ? 2 : 1));                                     // the dark face
  }
  // the boss: two by two, lit, in a ring of dark; turned edge on it stands off the face
  const bc = add(c, fd, rb < 2.6 ? rb + 0.4 : off), bx = Math.round(bc[0] - 1), by = Math.round(bc[1] - 1);
  if (rb >= 2.6) for (let y = by - 1; y <= by + 2; y++) for (let x = bx - 1; x <= bx + 2; x++) { const edge = x === bx - 1 || x === bx + 2 || y === by - 1 || y === by + 2; if (edge && !((x === bx - 1 || x === bx + 2) && (y === by - 1 || y === by + 2)) && inside(x, y)) L.px(x, y, St(0)); }
  for (const [x, y, i] of [[bx, by, 6], [bx + 1, by, 5], [bx, by + 1, 5], [bx + 1, by + 1, 3]]) L.px(x, y, St(i));
}

const k = 0.82;
// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'squire', drop: ['back', 'skirt'], Z: 1.1, M: AT.FG.steel, trim: AT.FG.brass, cloth: AT.FG.moss, pauld: { s: 0.62 }, coat: { k: 'tabard', ramp: AT.FG.moss, device: 'pale' }, mailArm: true, softLeg: AT.PH.hose,
  tabard: { ramp: AT.FG.moss, len: 15, w: 9 }, tail: { ramp: AT.FG.moss, len: 16, w: 10 },
  helmGrid: { at: [6, 10], mt: [7, 0], g: [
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
    '.1122.1122......'] } };
const R = plateRig({
  k, wide: 0.84, chest: 0.94, armW: 0.92, shN: -1.2, shF: 1.1, pauldron: 0.56, farPauldron: 0.9, neck: 0.4,
  M: S, helm: NASAL, mail: S, sab: SAB,
  stand: { hip: [0, 26], lean: 8, curl: 2, anT: [6, 20], w: 104, afT: [12, 33], bk: [90, 0.7], fn: [5, 0, 0], ff: [-6, 0, 0] },
  wlen: SWL,
  springs: { tb: ['hip', 0.1, 0.22, 1.5, 0.7] },
  weapon: (L, h, u, p) => sword(L, h, u, p),
  // the tabard over the mail shirt: moss in flat bands, a fold down the side, a pale linen neckline
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;                                             // its skirt hangs from the belt (the skirt hook)
    if (u < bl + 0.9 || u > 16.3) return undefined;                           // the belt and the gorget are the rig's
    if (u > 15.3) return S[v > 1 ? 3 : 2];                                    // the mail shirt's collar
    if (db < 1) return MS[0];
    if (v < -2.6) return MS[1];
    if (Math.abs(v + 1.2) < 0.45 && u < 14) return MS[1];                       // the fold under the arm
    if (df < 1) return MS[3];
    if (df < 2.4 && u > 9.4) return MS[u > 11 && u < 14 ? 4 : 3];
    return MS[v > 0.6 ? 3 : 2];
  },
  // behind him: the back of the tabard; a buckler carried behind
  back: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -5, 6), a = g.at(1.2, -3), b = add(a, [-1.4 - sw * 0.45, 8.4]);
    ribbon(L, [T(a), T(b)], [4, 4.8], (s, uu) => (uu > 7.6 ? MS[1] : s > 0.4 ? MS[1] : MS[2]), { flat: true });
    if (p.bkAt && p.bkBack) buckler(L, T([p.bkAt[0], -p.bkAt[1]]), unit([0, 0], dir(p.bkAt[2])), p.bkAt[3], 1);
  },
  backSep: S[0],
  // the front of the tabard over the thighs, split up the middle, and under it the mail shirt's hem
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -6, 9), a = g.at(1.6, 0.3), ln = 9.2, b = add(a, [0.8 - sw * 0.6, ln]), m = add(a, [0.5 - sw * 0.2, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(add(b, [0, 2.6]))], [8, 8.6, 9.4], (s, uu, x) => {
      if (uu > ln + 1.6) return S[1];                                                          // the mail hem's edge
      if (uu > ln - 0.4) return ((x >> 1) + (uu > ln + 0.6 ? 1 : 0)) % 2 ? S[4] : S[2];          // two rows of links
      if (uu > ln - 2.6 && Math.abs(s + 0.05) < (uu - (ln - 2.6)) * 0.12) return 0;              // the split
      if (s > 0.7) return MS[1];
      if (s < -0.72) return MS[3];
      if (Math.abs(s - 0.18) < 0.14 && uu > 2.5) return MS[1];
      return MS[2];
    }, { flat: true });
  },
  skirtSep: MS[0],
  // the buckler on the far fist, held up in front of him (or lying where it fell)
  over: (L, { T, g, p }) => {
    if (p.bkBack) return;
    if (p.bkAt) { buckler(L, T([p.bkAt[0], -p.bkAt[1]]), unit([0, 0], dir(p.bkAt[2])), p.bkAt[3]); return; }
    if (!p.bk) return;
    const fd = unit([0, 0], dir(p.bk[0])), c = add(T(g.armF.hand), fd, 1.2);
    buckler(L, c, fd, p.bk[1]);
  },
  overSep: S[0],
  // the thrust's streak: one, laid along the top of the blade outside its ink and drawn after the outline so it reads
  // as light, not as a second blade. Two rows at the point (a white rim where the point went, a pale band), one row
  // back along the blade, and behind the cross only a broken tail
  glow: (L, { F, T, g, p }) => {
    if (!p.lines) return;
    const u = g.wu, n = perp(u), h = T(g.armN.hand), a0 = -7, a1 = SWL - 1, seen = new Set();
    for (let a = a1; a > a0; a -= 0.5) {
      const t = (a1 - a) / (a1 - a0);
      for (const [o, c] of t < 0.4 ? [[2.6, SM[2]], [3.6, SM[3]]] : [[2.6, t < 0.7 ? SM[2] : SM[1]]]) {
        const q = add(add(h, u, a), n, -o), x = Math.floor(q[0]), y = Math.floor(q[1]), id = x + ',' + y;
        if (seen.has(id) || F.img.get(x, y) >>> 24) continue; seen.add(id);
        if (t > 0.7 && bayer(x, y) > 0.5) continue;
        L.px(x, y, c);
      }
    }
  },
  ...armiger(ARMS),
});
const { P, solve, tipOf } = R;
export const rig = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

function anims() {
  // idle: up on his toes and down, the buckler up, the point twitching after the eyes; the eye flickers
  const idle = { loop: true, frames: [
    f(8, P({})),
    f(8, P({ hip: [0, 27], ht: -3, anT: [6, 21], w: 108, afT: [12, 34], bk: [94, 0.7], fn: [5, 0.6, 8], ff: [-6, 0.6, 8], eye: 1 })),
    f(8, P({ hip: [0, 26], anT: [7, 20], w: 102, ht: 2 })),
    f(8, P({ hip: [-1, 25], lean: 10, ht: 4, anT: [5, 19], w: 100, afT: [11, 32], bk: [88, 0.7] })),
  ] };
  // walk: a quick trot, each foot down two frames of six, a moment off the floor between; the buckler carried up and
  // forward, the sword low. A planted foot holds its pixel (the frames carry 4 px each, whole)
  const A = 4, X0 = 5;
  const foot = (i) => {
    const j = ((i % 6) + 6) % 6;
    if (j === 0) return [X0, 0, 0];
    if (j === 1) return [X0 - A + 1, 2, 16];                       // the heel peels about the toe (its tip on the toe's pixel)
    return [[-2, 4.4, 26], [3, 5, 2], [8, 4, -8], [10, 1.6, -14]][j - 2];
  };
  const hipH = [24, 25, 26, 24, 25, 26], sw = [1, 0, -1, -1, 0, 1];
  const walk = { loop: true, frames: Array.from({ length: 6 }, (_, i) => f(4, P({
    hip: [1, hipH[i]], lean: 14, curl: 2, tw: sw[i] * 0.2, fn: foot(i), ff: foot(i + 3),
    anT: [5 - sw[i], 18 + (hipH[i] - 24)], w: 100 + sw[i] * 6, afT: [12 + sw[i] * 0.5, 31 + (hipH[(i + 5) % 6] - 24)], bk: [92, 0.7], ht: 2,
  }), { adv: A })) };
  // the stab: drawn back behind the buckler; off the back foot with the point driven out level at the waist; held at
  // full stretch; the front foot back and the guard again. The back foot stays where it is until he draws it up
  const s0 = P({ hip: [-3, 24], lean: 2, curl: -3, tw: -0.6, anT: [-4, 24], w: 92, afT: [13, 32], bk: [90, 0.7], fn: [6, 1.6, 16], ff: [-7, 0, 0], ht: 4, eye: 1 });
  const thrust = { hip: [5, 21], lean: 26, curl: 4, tw: 1, w: 90, afT: [13, 22], bk: [96, 0.72], ht: -4 };
  const s1 = P({ ...thrust, anT: [23.5, 30], fn: [16, 1, -8], ff: [-6, 1.4, 30] });
  const s2 = P({ ...thrust, hip: [3, 21], anT: [22, 31], fn: [8, 0, 0], ff: [-15, 0, 24] });
  const s3 = P({ hip: [-4, 23], lean: 6, curl: 0, anT: [3, 18], w: 102, afT: [10, 31], bk: [90, 0.7], fn: [3, 2, -6], ff: [-15, 0, 0], ht: 2 });
  const stab = { loop: false, frames: [
    f(6, s0),
    f(3, { ...s1, lines: 1 }, { adv: 8, hit: [20, -34, 19, 8] }),
    f(10, s2, { hit: [20, -35, 17, 7] }),
    f(8, s3, { adv: -2 }),
  ] };
  // the hop: down on his knees, a spring back off both feet with the buckler up before him, and down again
  const hop = { loop: false, frames: [
    f(4, P({ hip: [-3, 18], lean: 12, curl: 4, anT: [3, 15], w: 100, afT: [10, 27], bk: [92, 0.7], fn: [5, 0, 0], ff: [-13, 0, 0], ht: 4 })),
    f(8, P({ hip: [-6, 34], lean: -2, curl: -2, anT: [-2, 26], w: 120, afT: [7, 42], bk: [100, 0.7], fn: [0, 7.4, 6], ff: [-10, 8.6, 20], ht: -2, air: 1 }), { adv: -12 }),
    f(8, P({ hip: [-2, 28], lean: 4, curl: 0, anT: [3, 22], w: 112, afT: [10, 36], bk: [94, 0.7], fn: [4, 2.6, 6], ff: [-8, 3, 12], air: 1 }), { adv: -8 }),
    f(6, P({ hip: [0, 21], lean: 12, curl: 3, anT: [5, 16], w: 102, afT: [11, 29], bk: [90, 0.7], fn: [5, 0, 0], ff: [-6, 0, 0], ht: 4 }), { ev: 'land', pt: [13, -25] }),
  ] };
  // hurt: knocked back on his heels, the sword arm flung up and the buckler out wide, the front foot off the floor; a
  // stumble; the guard again
  const u0 = P({ hip: [-3, 26], lean: -14, curl: -10, tw: -0.6, an: [-50, 40], w: 200, af: [70, 30], bk: [120, 0.7], ht: -14, fn: [6, 2.4, -18], ff: [-6, 0, 0], eye: 1 });
  const u1 = P({ hip: [-3, 25], lean: -4, curl: -4, an: [-20, 60], w: 150, af: [40, 40], bk: [100, 0.6], ht: -6, fn: [3, 0, 0], ff: [-9, 2, 18] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), fn: [4, 0, 0], ff: [-6, 0, 0], bk: [94, 0.6] })] };
  // death: the blow takes him off his feet. The helm snaps back, the sword arm is flung back and the blade slides out
  // of the opening hand behind him, and he comes down flat on his back; the buckler slips its strap, lands on its rim,
  // rolls ringing and falls flat; the sword skitters to a stop behind his head. One knee stays up a moment and falls; the light goes out behind the nasal and leaves through it
  const open = { wn: null, hn: 'open', hf: 'open', bk: null };
  const lie = { ...open, helm: 'side', hip: [-9, 4], lean: -76, curl: -10, ht: 0 };
  // the reel: the body knocked back and the arms left behind it, the fist opening and the sword sliding out of it
  const r0 = { hip: [-3, 27], lean: -18, curl: -16, tw: -0.4, an: [-56, 14], af: [130, -10], bk: [150, 0.8], ht: -20, hx: -2, fn: [7, 3, -20], ff: [-6, 0, 0], eye: 1 };
  const rh = solve(P({ ...r0, w: -70 })).armN.hand, ru = dir(-70), loose = [rh[0] + ru[0] * 2, -(rh[1] + ru[1] * 2), -70];
  const d0 = P({ ...r0, wn: null, hn: 'open', floorW: loose });
  const fists = { hn: 'fist', hf: 'fist' };
  const d1 = P({ ...open, ...fists, hip: [-8, 19], lean: -44, curl: -12, an: [-150, 24], af: [124, 30], floorW: [-20, 16, -130], bkAt: [10, 27, 120, 0.6], ht: -10, fn: [5, 8, -30], ff: [-1, 5, -20], eye: 2, air: 1 });
  const d2 = P({ ...lie, ...fists, an: [-125, 30], af: [110, 30], floorW: [-42, 3, -108], bkAt: [11, 14, 140, 0.45], fn: [0, 11, -50], ff: [-4, 8, -40], hx: -6, hy: -5, eye: 2 });
  const arms = { an: [-98, 8], af: [96, -12] };   // the near arm down along his side, the far one flung back over his head
  const d3 = P({ ...lie, ...arms, floorW: [-45, 1.2, -90], bkAt: [8, 5.2, 90, 0.95], fn: [1, 0, -10], ff: [6, 0.3, -60], hx: -6, hy: -5, eye: 3 });
  const lieN = (o) => P({ ...lie, ...arms, ff: [6, 0.3, -60], hx: -6, hy: -5, ...o });
  const ws = (t) => ({ wisp: { at: [-21 + Math.round(t * 3), -Math.round(6 + t * 26)], t } });
  const flat = [15, 1.6, 180, 0.32], heapB = { floorW: [-48, 1.2, -90], bkAt: flat, fn: [12, 0.3, -70], eye: 4 };
  const death = { loop: false, frames: [
    f(4, d0), f(7, d1), f(5, d2), f(10, d3),
    f(4, lieN({ floorW: [-47, 1.2, -90], bkAt: [12, 5.2, 90, 0.95], fn: [4, 0, -24], eye: 3, ...ws(0) }), { ev: 'clang', pt: [12, -11] }),
    f(4, lieN({ floorW: [-48, 1.2, -90], bkAt: [14, 4.2, 150, 0.68], fn: [7, 0, -40], eye: 4, ...ws(0.18) })),
    f(4, lieN({ ...heapB, bkAt: [15, 2.6, 165, 0.45], fn: [10, 0.3, -56], ...ws(0.36) }), { ev: 'heap', pt: [25, -9] }),
    f(5, lieN({ ...heapB, bkAt: [15, 1.8, 195, 0.34], ...ws(0.55) })),
    f(6, lieN({ ...heapB, ...ws(0.74) })),
    f(8, lieN({ ...heapB, ...ws(0.9) })),
    f(30, lieN(heapB)),
    ...[0.3, 0.55, 0.8].map((d) => f(5, lieN(heapB), { o: { dissolve: d } })),
  ] };
  return { idle, walk, stab, hop, hurt, death };
}
// the shield arm held out from the body: every pose that carries the shield has its far fist set that much further forward
const held = (A, dx, on) => { for (const an of Object.values(A)) an.frames = an.frames.map((fr) => (fr.p.afT && fr.p.afT[0] > 0 && on(fr.p) ? { ...fr, p: { ...fr.p, afT: [fr.p.afT[0] + dx, fr.p.afT[1]] } } : fr)); return A; };
const REACH = process.env.GRIP === '1' ? 0 : 4;
export const kind = () => R.kindOf(() => held(anims(), REACH, (p) => p.bk && !p.bkAt));
export { solve, tipOf };
