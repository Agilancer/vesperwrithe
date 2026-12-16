// The Black Knight (kind `blackknight`, atlas foe_lords) on the plate rig (tools/art/foes/_plate.mjs). The Duke's own
// champion and a legend of the court: a head taller than a man, in fluted black plate edged with dull gold; a great
// bascinet with a hound's-snout visor and two short horns curving forward off the crown, an ember in the sight (not the
// garrison's cold oath-light: he is a man's will in the plate, not an oath); a torn black cloak lined blood-red; and a
// great axe as tall as he is, a broad crescent of black steel with a honed edge, a back fluke and a spike, on a long haft
// shod in gilt. Bones are the hero's grown by a tenth. Timing, boxes and events are the old clips' to the tick
// (src/foes/lords.js reads them); the walk's and the charge's root motion only plants the feet.
import { plateRig, fanOf, FG, GD, WD, f, add, dir, perp, lerp, clamp, ribbon, local, bar, blend, snapU, litSide, dot2, L2 } from './_plate.mjs';
import { bayer } from './_garrison.mjs';

const BK = FG.black, EM = FG.ember, TL = FG.tails, PL = FG.plume, K = 1.1, WIDE = 1.22;
// dull gold: the rig's trims take their 3 and 4; here those are the gilt's middle tones
const DG = [GD[0], GD[0], GD[1], GD[2], GD[3], GD[3]];

// ---- the great bascinet: 0-6 black steel; g G dull gilt (the visor's rim, the pivot); k the dark of the sight and the
// breaths; R r the ember in the sight (the dim states swap them, see EMBER). Two short horns off the crown, curving
// forward, the far one behind and darker; the skull falls away behind to the neck; the visor runs out to a snout
const BASCINET = { at: [9, 21], mt: [9, 6], shear: 0.18, g: [
  '..........2..4',
  '.........12..34',
  '........012.24',
  '......0122.134',
  '.....012.1134',
  '....01101134',
  '....0011346',
  '...3012445566',
  '..201244444556',
  '..101243444456',
  '.12gGGg33444446',
  '.02222233334445',
  '.01222223333445',
  '.0112222ggggGGG',
  '.0111222g555555',
  '.01gG222gkkkrR5',
  '.0111122g223334',
  '..011112g222334',
  '...01112g222k3k',
  '....0111g222233',
  '.....011g22221',
  '......0001111'] };
// the ember's states: lit (as drawn), flared, guttering, all but out, out
const EMBER = { f: { r: 'R', k: 'k' }, 1: { R: 'r', r: 'q' }, 2: { R: 'q', r: 'Q' }, 3: { R: 'Q', r: 'k' }, x: { R: 'k', r: 'k' } };
const swapRows = (rows, m) => rows.map((row) => [...row].map((c) => m[c] ?? c).join(''));
// sabatons cut for his foot
const SAB = {
  flat: { at: [2, 2], g: ['.3443.......', '.244551.....', '.23445565...', '.233445566..', '123344556665'] },
  tip: { at: [2, 1], g: ['.343.......', '.24451.....', '.234451....', '.2344515...', '.123345565.', '...1234566.', '.....12345.'] },
  heel: { at: [2, 2], g: ['.343....56', '.24451.56.', '.2344565..', '.233445...', '.12334....'] },
};

// ---- the great axe, measured from the butt: HL to the middle of the head, the spike past it. The near fist holds it
// `grip` up from the butt (p.grip; 10 for a blow, high under the head when it stands on its butt)
const HL = 50, SPK = 13, GRIP = 10;
// the head, in its own frame (a along the haft toward the spike, b across it toward the edge): a crescent between two
// circles whose horns sweep back toward the haft, a fluke behind, the eye round the haft
const bo = (a) => -1 + Math.sqrt(Math.max(0, 90.25 - a * a));        // the edge
const bi = (a) => -12 + Math.sqrt(Math.max(0, 225 - a * a));         // the back of the blade
function greataxe(L, h, u, p) {
  const n = p.flip ? [-perp(u)[0], -perp(u)[1]] : perp(u), lit = litSide(n), g = p.grip ?? GRIP;
  const butt = add(h, u, -g), c = add(butt, u, HL);
  // the haft: dark wood, two pixels, the lit side and the dark one; a gilt shoe at the butt, a gilt collar where the
  // steel langets begin under the head
  bar(L, butt, u, 0, HL + 2, 0.95, (t, s) => {
    if (t < 2.2) return GD[s > 0 ? 3 : 1];
    if (t > HL - 10.5 && t < HL - 9) return GD[s > 0 ? 3 : 2];
    if (t > HL - 9) return BK[s > 0 ? 4 : 2];
    return s > 0 ? WD[3] : WD[1];
  });
  // the spike: a narrow blade of black steel out past the head, one bright edge
  bar(L, add(c, u, 2.4), u, 0, SPK, 1.4, (t, s) => { const hw = 1.4 * (1 - t / SPK) + 0.35; if (Math.abs(s) > hw) return 0; return s > hw - 0.8 ? BK[6] : s > 0 ? BK[4] : BK[2]; });
  local(L, c, u, n, 13, (a, b) => {
    // the eye round the haft and its gilt rivet
    if (Math.abs(a) < 2.8 && Math.abs(b) < 1.9) return Math.abs(a) < 0.8 && Math.abs(b) < 0.8 ? DG[4] : BK[Math.abs(a) > 2 ? 2 : 3];
    // the fluke: a hooked spike behind, falling toward the butt, lit along its upper edge
    if (b < -1.8) {
      const d = -b - 1.8; if (d > 6.2) return 0;
      const ac = -d * 0.55 - d * d * 0.05, hw = 1.5 * (1 - d / 6.2) + 0.35;
      if (Math.abs(a - ac) > hw) return 0;
      return a - ac > hw - 0.9 ? BK[5] : BK[2];
    }
    // the crescent
    const e = bo(a), inner = Math.max(bi(a), 1.3);
    if (b > e || b < 1.6 || (b < inner && Math.abs(a) > 2.3)) return 0;
    const de = e - b;
    if (de < 1) return BK[6];                                                             // the honed edge
    if (de < 2) return BK[5];
    if (b - inner < 1 && Math.abs(a) > 2.3) return DG[3];                                 // a gilt line along its back
    const q = add([0, 0], add([u[0] * a, u[1] * a], [n[0] * b, n[1] * b])), v = dot2(q, L2) / 7;
    return BK[v > 0.25 ? 4 : v < -0.45 ? 2 : 3];
  });
}
// where the axe's head is in a pose (world space, y down), and where its spike ends
const headOf = (p, extra = 0) => { const g = R.solve(p); return add(g.armN.hand, g.wu, HL - (p.grip ?? GRIP) + extra); };

// ---- the cloak: black wool from the back of the shoulders, torn at the hem, lined with blood-red that shows along
// its front edge and wherever it is thrown back. Hangs in six lengths bending back as he moves (the spring `cl`)
const CLN = 6, CSEG = 6, CLEN = CLN * CSEG, CW0 = [8, 10, 11.5, 13, 14, 14.5, 15], RAG = [0, 3.5, 1, 5, 0.5, 3, 1.5, 4.5, 0.5];
function cloakPts(a, sw, o = {}) {
  const pts = [a]; let q = a; const fw = o.fwd || 0;
  for (let i = 0; i < CLN; i++) {
    const ang = -((o.base ?? 3) + i * (2 + Math.abs(sw) * 0.5) + sw * (1.8 + i * 0.6)) + fw * (0.8 + i * 0.6);
    q = add(q, dir(ang), CSEG); if (q[1] > -1) q = [q[0] - (q[1] + 1) * 0.9, -1];   // what reaches the floor lies along it
    pts.push(q);
  }
  return pts;
}
function cloakDraw(L, pts, o = {}) {
  const show = o.lining ?? 0;   // how much of the lining shows along the front edge (0 a thread, 1 the edge turned back)
  ribbon(L, pts, o.w || CW0, (s, u) => {
    const sq = clamp((s + 1) / 2, 0, 0.999), r = RAG[Math.floor(sq * RAG.length)];
    if (u > CLEN - r) return 0;
    if (u > CLEN - 8 + Math.abs(s - 0.3) * 28) return 0;                                     // the tear
    if (u > 4 && s < -0.86 + show * 0.3) return PL[u > CLEN - r - 2 ? 1 : s < -0.93 ? 1 : 2];   // the lining
    if (u > CLEN - r - 1.2) return TL[1];                                                        // the frayed hem
    if (u < 3.5) return s < -0.2 ? TL[4] : TL[3];                                               // over the shoulders
    if (Math.abs(s - 0.46) < 0.12 || Math.abs(s + 0.26) < 0.1) return TL[1];                    // two folds
    if (s > 0.8) return TL[1];
    if (Math.abs(s - 0.08) < 0.16 && u > 5) return TL[4];                                       // a ridge catching the light
    return TL[2];
  }, { flat: true });
}
// the cloak settled over the heap: across his back and down onto the floor behind
function cloakHeap(L, T, g) {
  const a = g.at(16.5, -5.6 * WIDE), b = add(a, [-8, 8]), c = [b[0] - 6, -1], d = [c[0] - 12, -1];
  cloakDraw(L, [a, add(a, [-3, 4]), b, add(b, [-3, 6]), c, add(c, [-6, 0]), d].map(T), { w: [8, 10, 12, 13, 9, 7, 6], lining: 0 });
}

// ---- the ember leaving: a thread of dark smoke out of the sight, lit from inside at its root
function smoke(L, q, t) {
  const h = lerp(6, 13, t), x0 = Math.floor(q[0]), y0 = Math.floor(q[1]);
  for (let y = 0; y < h; y++) {
    const k = y / h, x = x0 + Math.round(1 + k * 3 + Math.sin(y * 0.6 + t * 5) * 1.4 * k), w = k < 0.45 ? 2 : 1;
    if (k > 0.5 && bayer(x, y0 - y) < (k - 0.5) * 1.9) continue;
    for (let i = 0; i < w; i++) L.px(x + i, y0 - y, y === 0 ? EM[4] : y === 1 ? EM[3] : k < 0.55 ? TL[5] : TL[4]);
  }
}

const R = plateRig({
  M: BK, k: K, wide: WIDE, rim: 5, armW: 0.8, pauldron: 1.15, farPauldron: 0.9, neck: 0.4,
  helm: { ...BASCINET, pal: { g: GD[2], G: GD[3], R: EM[5], r: EM[4], q: EM[3], Q: EM[2] } }, sab: SAB, trim: DG, pauldronTrim: DG,
  stand: { hip: [0, 34], lean: 4, curl: 1, anT: [13, 37], w: 117, grip: 20, both: -12, hf: 'fist', fn: [7, 0, 0], ff: [-6, 0, 0] },
  wlen: HL - GRIP,
  springs: { cl: ['neck', 0.07, 0.16, 0.5, 0.4] },
  weapon: greataxe,
  // fluted: two flutes running up the breastplate, splaying from the waist; the belt is not worn (no sword), the faulds
  // run on under it; the lowest lame edged in gilt
  torso: ({ u, v, df, db }) => {
    const S = BK;
    if (u < 5.2) {
      if (u < 0.7) return DG[df < 2 ? 4 : 3];
      const fl = ((5.2 - u) / 2.6) % 1; if (fl < 0.34) return S[db < 1 ? 0 : 1]; if (fl > 0.7 && df < 5) return S[df < 1 ? 2 : 3]; return S[db < 1 ? 1 : 2];
    }
    if (u > 16.3 && u < 17) return DG[df < 2 ? 4 : 3];                                     // the gorget's gilt rim
    const pk = 7.2 + Math.max(0, v) * 0.32;
    if (u > pk + 1.4 && u < 16) for (const [v0, sl] of [[3.3, 0.1], [0.2, 0.24]]) {
      const vf = v0 + (u - 12) * sl;
      if (v > vf - 0.3 && v < vf + 0.45) return S[1];                                       // the groove
      if (v > vf + 0.45 && v < vf + 1.2 && df > 1) return S[4];                             // the ridge lit beside it
    }
    return undefined;
  },
  back: (L, { T, g, p }) => { if (p.heap) return; cloakDraw(L, cloakPts(g.at(16.5, -5.6 * WIDE), clamp(p.cl || 0, -6, 8), { fwd: p.clF }).map(T), { lining: p.lining }); },
  backSep: BK[0],
  over: (L, { T, g, p }) => { if (p.heap) cloakHeap(L, T, g); },
  overSep: BK[0],
  glow: (L, { T, p, head }) => { if (p.smoke && head) smoke(L, [head.x + 13, head.y + 15], p.smoke); },
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// the ember's state is a helm of its own at the angle the rig would choose
for (const [s, m] of Object.entries(EMBER)) for (const key of ['level', 'nod', 'back']) R.HELMS[key + s] = { ...R.HELMS[key], g: swapRows(R.HELMS[key].g, m) };
const helmKey = (p) => { const d = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0)); return d > 9 ? 'nod' : d < -9 ? 'back' : 'level'; };
const withEmber = (A) => { for (const an of Object.values(A)) for (const fr of an.frames) if (fr.p.ember !== undefined && !fr.p.helm) fr.p.helm = helmKey(fr.p) + fr.p.ember; return A; };
// the blow's smear: the sector the head swept about the near fist
const fan = (a, b, d = 1, sweep = 0.9) => fanOf(solve(b).armN.hand, headOf(a, 7), headOf(b, 7), d, sweep, 0.68);

function anims() {
  // idle: the axe stood on its butt at his side, his near hand resting high on the haft under the head, the far fist at
  // his hip; the cloak hangs still. Only the helm and the ember move
  const idle = { loop: true, frames: [f(16, P({})), f(10, P({ hy: -1, anT: [13, 36] })), f(16, P({ hy: -1, ht: 3, anT: [13, 36], ember: 'f' })), f(10, P({ ht: 3 }))] };
  // walk: the axe carried across him at the port, the head up before his helm; long, heavy steps, the shoulders rolling
  // over the planted leg and the cloak a beat behind
  const W = { adv: 3, x0: 7, lift: [3, 5, 2.6] }, bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const plant = (i) => { const j = i % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const port = (o = {}) => ({ anT: [11, 40], w: 135, grip: 26, both: -13, hf: 'fist', ...o });
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(7, P({ ...port({ anT: [11 + roll[i] * 2, 40 + bob[(i + 7) % 8]] }), hip: [0, 34 + bob[i]], lean: 6 + roll[i] * 3, tw: roll[i], fn: plant(i), ff: plant(i + 4), ht: i % 4 === 0 ? 3 : 0 }), { adv: 3 })) };
  // the blow: the axe heaved up off the port and hung back over his helm, held there (the ember flares); it comes over
  // the top as he steps in, through where you stand at the end of his arms, and bites the floor in front of him (the
  // floor shakes); he wrenches it out and comes back up to the port
  const a0 = P({ hip: [-1, 34], lean: 0, ...port({ anT: [8, 50], w: 165, grip: 12, both: -10 }), ht: -3 });
  const a1 = P({ hip: [-3, 33], lean: -12, curl: -8, tw: -0.6, anT: [-8, 63], w: 225, grip: 10, both: -8, fn: [9, 0, 0], ff: [-8, 0, 0], ht: -10, ember: 'f' });
  const a2 = P({ hip: [0, 34], lean: 4, tw: 0.2, anT: [7, 63], w: 166, grip: 10, both: -9, fn: [11, 1, -6], ff: [-8, 0, 8], ht: -4, ember: 'f' });
  const a3 = P({ hip: [2, 32], lean: 14, curl: 4, tw: 0.8, anT: [22, 45], w: 90, grip: 10, both: -9, fn: [11, 0, 0], ff: [-11, 1.5, 18], ht: 4 });
  const a4 = P({ hip: [0, 27], lean: 24, curl: 8, tw: 1, anT: [21, 23], w: 72, grip: 10, both: -9, fn: [11, 0, 0], ff: [-13, 2, 26], ht: 10 });
  const a5 = P({ ...a4, hip: [0, 26], lean: 26, anT: [20, 22], ht: 12 });
  const a6 = P({ hip: [1, 32], lean: 10, curl: 3, tw: 0.4, ...port({ anT: [14, 40], w: 117, grip: 18, both: -11 }), fn: [10, 0, 0], ff: [-9, 0, 8], ht: 4 });
  const a7 = { ...mix(a6, P({ hip: [0, 34], lean: 6, ...port() }), 0.6), w: 135, grip: 26, both: -13, fn: [8, 0, 0], ff: [-7, 0, 0] };
  const attack = { loop: false, frames: [
    f(5, a0), f(16, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, smear: fan(a1, a2, 1, 1.3) }),
    f(2, { ...a3, smear: fan(a2, a3, 1, 1.25) }, { hit: [36, -45, 39, 15] }),
    f(7, { ...a4, smear: fan(a3, a4, 1, 0.6) }, { ev: { shake: 1 }, hit: [36, -38, 36, 24] }),
    f(4, a5), f(7, a6), f(5, a7),
  ] };
  // the charge: the axe levelled high before him at the height of a man's head, held there through long, low, fast
  // strides; the cloak streams out behind with its lining turned up
  const C = { adv: 5.5, x0: 11 };
  const runFoot = (i) => {
    const j = ((i % 8) + 8) % 8;
    if (j < 3) return [C.x0 - Math.round(C.adv * j), 0, j === 2 ? 14 : 0];
    return [[-8, 4, 34], [-10, 9, 20], [-3, 11, -4], [6, 8, -14], [11, 3, -10]][j - 3];
  };
  const rb = [-1, -2, -1, 1, -1, -2, -1, 1], carry = (i) => ({ anT: [17, 47 + rb[(i + 7) % 8] * 0.5], w: 117, grip: 24, both: -12, hf: 'fist' });
  const charge = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(3, P({ ...carry(i), hip: [1, 33 + rb[i]], lean: 18, curl: 2, tw: 0.3, fn: runFoot(i), ff: runFoot(i + 4), ht: 6, lining: 1, ember: 'f' }),
    { adv: 5.5, hit: i === 2 || i === 6 ? [23, -66, 35, 25] : [23, -65, 35, 25] })) };
  // the brace: set low, feet wide, the axe coming up off the port into his hands for the charge; the ember flares
  const brace = { loop: false, frames: [f(14, P({ hip: [-2, 26], lean: 22, curl: 4, tw: 0.4, anT: [9, 34], w: 112, grip: 22, both: -12, hf: 'fist', fn: [12, 0, 0], ff: [-12, 0, 0], ht: 10, ember: 'f' }), { ev: { tell: 1 } })] };
  // hurt: rocked back on his heels, the helm snapped up, the axe thrown up at the port; then he settles back into it
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 34], lean: -10, curl: -6, ...port({ anT: [8, 44], w: 150 }), ht: -14, fn: [6, 2, -12], ember: 1 })),
    f(8, P({ hip: [-2, 34], lean: -3, curl: -2, ...port({ anT: [10, 41], w: 140 }), ht: -5 })),
  ] };
  // death: the blow staggers him and he sets the axe on its butt to stand by it. He does not fall: he stands while the
  // ember gutters in the sight and smoke climbs out of it; then the plate goes down where it stands, sitting back on its
  // heels with the helm bowed over the knees, the cloak settling over it. The axe stands a moment alone and topples
  const stood = { grip: 44, w: 180 }, AX = 15;                               // where its butt stands
  const leanOn = (o = {}) => P({ ...stood, anT: [AX, 44], tw: 0.6, af: [10, 24], hf: 'fist', fn: [6, 0, 0], ff: [-7, 0, 0], ...o });
  const alone = (w, o = {}) => { const u = snapU(dir(w)), q = add([AX, 0], [u[0], -u[1]], 44); return { wn: null, hn: 'open', hf: 'open', floorW: [q[0], q[1], w], grip: 44, ...o }; };
  const slump = { hip: [-4, 11], lean: 52, curl: 22, an: [10, 4], af: [18, 4], fn: [-10, 1, 70], ff: [-12, 1, 70], ht: 16, hx: 3, hy: -5, heap: 1 };
  const death = { loop: false, frames: [
    f(5, P({ hip: [-3, 34], lean: -12, curl: -7, ...port({ anT: [7, 45], w: 156 }), ht: -14, fn: [6, 2.5, -16], ember: 'f' })),
    f(6, leanOn({ hip: [-1, 34], lean: 1, ht: -3, ember: 'f' })),
    f(7, leanOn({ hip: [-1, 34], lean: 2, ht: -1, ember: 1, smoke: 0.15 })),
    f(5, leanOn({ hip: [-1, 33], lean: 3, curl: 2, ht: 0, ember: 3, smoke: 0.55 })),
    f(3, P({ ...alone(180), hip: [-2, 22], lean: 22, curl: 10, an: [30, 10], af: [40, 10], fn: [7, 0, 0], ff: [-8, 2, 30], ht: 14, ember: 'x', smoke: 0.85 })),
    f(18, P({ ...alone(180), ...slump, ember: 'x' })),
    f(5, P({ ...alone(158), ...slump, ember: 'x' })),
    f(5, P({ ...alone(104), ...slump, ember: 'x' })),
    f(5, P({ ...alone(104), ...slump, ember: 'x' }), { o: { dissolve: 0.45 } }),
  ] };
  return withEmber({ idle, walk, attack, charge, brace, hurt, death });
}
export const kind = () => R.kindOf(anims);
export const rig = R;
