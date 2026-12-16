// The Black Knight (kind `blackknight`, atlas foe_lords) on the plate rig (tools/art/foes/_plate.mjs). The Duke's own
// champion and a legend of the court: a head taller than a man, in fluted black plate edged with dull gold; a great
// bascinet with a flat, severe visor in a gilt frame, a bull's horn of pale bone rooted at each temple and swept back
// and up; an ember in the sight (not the garrison's cold oath-light: he is a man's will in the plate, not an oath); a
// torn black cloak lined blood-red; and a great axe as tall as he is, a broad bearded crescent of black steel with a
// honed edge on a long haft shod in gilt. Bones are the hero's grown by a tenth. Timing, boxes and events are the old
// clips' to the tick (src/foes/lords.js reads them); the walk's and the charge's root motion only plants the feet.
import { traversal } from './_plated.mjs';
import { plateRig, FG, GD, WD, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, blend, snapU, litSide, dot2, L2, LZ } from './_plate.mjs';
import { bayer, VOID } from './_garrison.mjs';
import { FOES_ELEMENTS } from '../palette.mjs';

const BK = FG.black, EM = FG.ember, TL = FG.tails, PL = FG.plume, HN = FOES_ELEMENTS.horn, K = 1.1, WIDE = 1.22;
// dull gold: the rig's trims take their 3 and 4; here those are the gilt's middle tones
const DG = [GD[0], GD[0], GD[1], GD[2], GD[3], GD[3]];

// ---- the great bascinet: 0-6 black steel; g G dull gilt (the visor's frame); k the dark of the sight and the breaths;
// R r the ember in the sight, K the sight behind it (dark, lit when the ember flares), the plate round the ember kept
// dark so it glows; z a b c d the near horn, pale bone (its root dark, its upper edge lit), rooted at the temple behind
// the visor, swept back and up past the dome's back; the far horn only a tip past the crown
const BASCINET = { at: [12, 17], shear: 0.18, g: [
  '',
  '.......a',
  '.......z455666',
  '.c....2444445566',
  'ad...133344444556',
  'ac...123333444456',
  'zbc.01223333444446',
  'zabc01122233334445',
  '.zabccccb223333445',
  '..zabbbbbaaggggGGG',
  '....zzaaazzg555225',
  '....0111111gkkKrR2',
  '....0111122g223334',
  '.....011112g222334',
  '......01112g222k3k',
  '.......0111g222233',
  '........011g22221',
  '.........0001111'] };
// the ember's states: lit (as drawn), flared (three pixels), guttering, all but out, out
const EMBER = { f: { K: 'r', r: 'R' }, 1: { R: 'r', r: 'q' }, 2: { R: 'q', r: 'Q' }, 3: { R: 'Q', r: 'k' }, x: { R: 'k', r: 'k' } };
const swapRows = (rows, m) => rows.map((row) => [...row].map((c) => m[c] ?? c).join(''));
// sabatons cut for his foot
const SAB = {
  flat: { at: [2, 2], g: ['.3443.......', '.244551.....', '.23445565...', '.233445566..', '123344556665'] },
  tip: { at: [2, 1], g: ['.343.......', '.24451.....', '.234451....', '.2344515...', '.123345565.', '...1234566.', '.....12345.'] },
  heel: { at: [2, 2], g: ['.343....56', '.24451.56.', '.2344565..', '.233445...', '.12334....'] },
};

// ---- the great axe, measured from the butt: HL to the middle of the head, the spike past it. The near fist holds it
// `grip` up from the butt (p.grip; 10 for a blow, high under the head when it stands on its butt)
const HL = 50, SPK = 2, GRIP = 10;
// the head, in its own frame (a along the haft toward the cap, b across it toward the edge): a bearded blade, its top
// square to the haft and flaring a little at the toe, the bit a long convex sweep down to the beard, which hangs
// down along the haft and curls back into it; the eye round the haft
const edgeB = (a) => 0.8 + 8 * Math.sqrt(Math.max(0, 1 - ((a + 1) / 12) ** 2));            // the bit
const backB = (a) => (a > -3 ? 1.4 : 1.4 + ((-3 - a) / 9) ** 1.6 * 2.6);                    // the beard's back, curling in
const topA = (b) => 4 + Math.max(0, b - 1.5) * 0.22;                                        // the top, flaring at the toe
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
  // the haft's iron cap: a short nub out past the head
  bar(L, add(c, u, 2.4), u, 0, SPK, 0.9, (t, s) => (s > 0.2 ? BK[5] : BK[2]));
  local(L, c, u, n, 16, (a, b) => {
    // the eye round the haft and its gilt rivet
    if (Math.abs(a) < 2.8 && Math.abs(b) < 1.9) return Math.abs(a) < 0.8 && Math.abs(b) < 0.8 ? DG[4] : BK[Math.abs(a) > 2 ? 2 : 3];
    // the blade
    if (a > topA(b) || a < -13 || b < 1.4) return 0;
    const e = edgeB(a); if (b > e || (b < backB(a) && a < -2.3)) return 0;
    const de = e - b;
    if (a > topA(b) - 0.9) return BK[de < 1 ? 6 : 4];                                     // the top's lit edge
    if (de < 1) return BK[6];                                                             // the honed edge
    if (de < 2) return BK[5];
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
    if (u > 4 && s < -0.66 + show * 0.3) return PL[s < -0.86 ? 1 : 2];                         // the lining: a band two wide
    if (u > CLEN - r - 1.2) return TL[1];                                                        // the frayed hem
    if (u < 3.5) return s < -0.2 ? TL[4] : TL[3];                                               // over the shoulders
    if (Math.abs(s - 0.46) < 0.12 || Math.abs(s + 0.26) < 0.1) return TL[1];                    // two folds
    if (s > 0.8) return TL[1];
    if (Math.abs(s - 0.08) < 0.16 && u > 5) return TL[4];                                       // a ridge catching the light
    return TL[2];
  }, { flat: true });
}
// the cloak fallen over him where he lies face down: across his back from the shoulders and down over his legs, its
// hem torn short of his heels; the lining hidden under it
function cloakProne(L, T, g) {
  const lift = (q, d) => add(q, [0, -d]);
  const pts = [lift(g.at(17, -5.4 * WIDE), 1), lift(g.at(10, -6.4 * WIDE), 1.5), lift(g.at(2, -5.4 * WIDE), 1.5), lift(lerp2(g.legN.root, g.legN.knee, 0.5), 3.5), lift(g.legN.knee, 3), lift(lerp2(g.legN.knee, g.legN.ankle, 0.55), 2.5)];
  ribbon(L, pts.map(T), [6, 7, 8, 7, 6, 4], (s2, u) => {
    if (u > 4 && u < 44 && Math.abs(s2 - 0.1) < 0.12 && u % 9 > 4) return TL[1];             // a fold lying along it
    if (s2 < -0.55) return TL[1];                                                              // tucked under, in shadow
    if (s2 > 0.5) return TL[u < 8 ? 4 : 3];                                                    // the top catching the light
    return TL[2];
  }, { flat: true });
}
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// the helm face down on the floor: its grid turned a quarter the other way (the crown forward, the visor to the floor,
// the back of it uppermost), and its steel lit again from above by where each pixel lies; nothing resampled
function faceDown(h) {
  const rows = h.g, H = rows.length, W = Math.max(...rows.map((r) => r.length)), Rw = rows.map((r) => r.padEnd(W, '.'));
  const g = Array.from({ length: W }, (_, r) => Array.from({ length: H }, (_, c) => Rw[H - 1 - c][r]));
  const steel = (ch) => ch >= '0' && ch <= '6', at = (r, c) => (g[r] && g[r][c]) || '.', open = (r, c) => at(r, c) === '.';
  let r0 = 99, r1 = -1, c0 = 99, c1 = -1;
  g.forEach((row, r) => row.forEach((ch, c) => { if (steel(ch)) { r0 = Math.min(r0, r); r1 = Math.max(r1, r); c0 = Math.min(c0, c); c1 = Math.max(c1, c); } }));
  const out = g.map((row, r) => row.map((ch, c) => {
    if (steel(ch)) {
      const v = (1 - (r - r0) / (r1 - r0)) * 0.62 + ((c - c0) / (c1 - c0)) * 0.48;
      if (open(r - 1, c)) return v > 0.85 ? '6' : v > 0.4 ? '5' : '3';                       // the rim along its top
      if (open(r + 1, c) || open(r, c - 1)) return '0';
      return String(v > 0.78 ? 4 : v > 0.5 ? 3 : v > 0.25 ? 2 : 1);
    }
    if ('zabcd'.includes(ch)) return open(r - 1, c) ? (open(r, c + 1) ? 'd' : 'c') : open(r + 1, c) ? 'z' : 'b';
    return ch;
  }).join(''));
  return { g: out, at: [H - 1 - h.at[1], h.at[0]] };
}

// where the smoke leaves the helm: just before the visor at the sight (row 11 of the grid, however the helm is slid);
// face down, from under the crown at the floor
const SIGHT = 11;
const smokeAt = (head) => {
  const g = head.H.g;
  if (head.H === R.HELMS.downx) return [head.x + g[0].length, head.y + g.length - 3];
  return [head.x + g[SIGHT].replace(/\.+$/, '').length, head.y + SIGHT];
};
// ---- the ember leaving: smoke pouring out of the sight, a column of soft puffs swelling as they climb and drift
// forward, lit on the side the light falls on and dark on the other, the ember at its root; it thins only at the top
function smoke(L, q, t) {
  const h = lerp(9, 19, clamp(t)), x0 = q[0], y0 = q[1], seen = new Set();
  for (let i = 0; i * 2.2 < h; i++) {
    const k = (i * 2.2) / h, cx = x0 + 1.5 + k * 4 + Math.sin(i * 1.3 + t * 3) * 0.9 * k, cy = y0 - 1 - i * 2.2, r = 1.3 + k * 1.6;
    for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r || seen.has(x + ',' + y)) continue;
      if (k > 0.7 && bayer(x, y) < (k - 0.7) * 2.6) continue;
      seen.add(x + ',' + y);
      const lit = (dx * L2[0] + dy * L2[1]) / r;
      L.px(x, y, lit > 0.45 ? TL[5] : lit > -0.2 ? TL[4] : TL[2]);
    }
  }
  const xr = Math.floor(x0), yr = Math.floor(y0);
  L.px(xr, yr, EM[5]); L.px(xr + 1, yr, EM[4]); L.px(xr + 1, yr - 1, EM[3]);
}

const R = plateRig({
  M: BK, k: K, wide: WIDE, rim: 5, armW: 0.8, pauldron: 1.15, farPauldron: 0.9, neck: 0.4,
  helm: { ...BASCINET, pal: { g: GD[2], G: GD[3], R: EM[5], r: EM[4], q: EM[3], Q: EM[2], K: VOID, z: HN[0], a: HN[1], b: HN[2], c: HN[3], d: HN[4] } }, sab: SAB, trim: DG, pauldronTrim: DG,
  stand: { hip: [0, 34], lean: 4, curl: 1, anT: [13, 37], w: 117, grip: 20, both: -12, hf: 'fist', fn: [7, 0, 0], ff: [-6, 0, 0] },
  wlen: HL - GRIP,
  springs: { cl: ['neck', 0.07, 0.16, 0.5, 0.4] },
  weapon: greataxe,
  // fluted: two flutes running up the breastplate, splaying from the waist; the belt is not worn (no sword), the faulds
  // run on under it; gilt only along two edges, each an unbroken line: the plackart's and the lowest lame's
  torso: ({ u, v, df, db }) => {
    const S = BK;
    if (u < 5.2) {
      if (u < 0.95) return DG[df < 2 ? 4 : 3];
      const fl = ((5.2 - u) / 2.6) % 1; if (fl < 0.34) return S[db < 1 ? 0 : 1]; if (fl > 0.7 && df < 5) return S[df < 1 ? 2 : 3]; return S[db < 1 ? 1 : 2];
    }
    const pk = 7.2 + Math.max(0, v) * 0.32;
    if (u >= pk - 0.9 && u < pk) return DG[df < 2.5 ? 4 : 3];                             // the plackart's edge: one unbroken gilt line
    if (u > pk + 1.4 && u < 16) for (const [v0, sl] of [[3.3, 0.1], [0.2, 0.24]]) {
      const vf = v0 + (u - 12) * sl;
      if (v > vf - 0.3 && v < vf + 0.45) return S[1];                                       // the groove
      if (v > vf + 0.45 && v < vf + 1.2 && df > 1) return S[4];                             // the ridge lit beside it
    }
    return undefined;
  },
  back: (L, { T, g, p }) => { if (p.heap) return; cloakDraw(L, cloakPts(g.at(16.5, -5.6 * WIDE), clamp(p.cl || 0, -6, 8), { fwd: p.clF }).map(T), { lining: p.lining }); },
  backSep: BK[0],
  over: (L, { T, g, p }) => { if (p.heap) cloakProne(L, T, g); },
  overSep: BK[0],
  glow: (L, { F, T, p, head }) => { if (p.axeFan) drawAxeFan(L, p.axeFan, T, F.img, F.oy); if (p.smoke && head) smoke(L, smokeAt(head), p.smoke); },
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// the ember's state is a helm of its own at the angle the rig would choose
for (const [s, m] of Object.entries(EMBER)) for (const key of ['level', 'nod', 'back']) R.HELMS[key + s] = { ...R.HELMS[key], g: swapRows(R.HELMS[key].g, m) };
R.HELMS.downx = faceDown(R.HELMS.levelx);
const helmKey = (p) => { const d = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0)); return d > 9 ? 'nod' : d < -9 ? 'back' : 'level'; };
const withEmber = (A) => { for (const an of Object.values(A)) for (const fr of an.frames) if (fr.p.ember !== undefined && !fr.p.helm) fr.p.helm = helmKey(fr.p) + fr.p.ember; return A; };
// the blow's smear: the sector the axe swept about his fists, from where the haft was to where it is, in the axe's own
// black steel and all of it dither: broken over the first third out from the fists, thin over the haft, densest (never
// solid) where the head went, a lit rim along the head's path over the last third of the sweep only
const fanOf = (c, ta, tb, sweep) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  while (a1 < s0) a1 += Math.PI * 2;
  return { c, a0: a1 - s0 > sweep ? a1 - sweep : s0, a1, r1 };
};
const fan = (a, b, sweep = 0.9) => fanOf(solve(b).armN.hand, headOf(a, 8), headOf(b, 8), sweep);
function drawAxeFan(L, fn, T, under, floorY) {
  const c = T(fn.c), R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (y >= floorY || under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 2) continue;
    let an = Math.atan2(dy, dx); while (an < fn.a0) an += Math.PI * 2; while (an > fn.a0 + Math.PI * 2) an -= Math.PI * 2;
    const t = (an - fn.a0) / (fn.a1 - fn.a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1.4 && t > 0.66;
    const d = rim ? 0.7 : k < 0.34 ? 0.16 * (k / 0.34) * t : k < 0.58 ? (0.08 + 0.2 * k) * t ** 1.3 : (0.22 + 0.36 * k) * t ** 1.15;
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? BK[6] : d > 0.36 ? BK[5] : BK[4]);
  }
}

function anims() {
  // idle: the axe held across him at the port; he breathes out (the shoulders and the hands sink, the ember dims), then
  // the helm turns down on you and the ember flares in the sight, and he straightens
  const idle = { loop: true, frames: [f(16, P({})), f(10, P({ hip: [0, 33], anT: [13, 36], ember: 1 })),
    f(16, P({ hip: [0, 33], anT: [13, 36], hx: 1, helm: 'nodf' })), f(10, P({ hip: [0, 34], anT: [13, 36], ember: 1 }))] };
  // walk: the axe carried across him at the port, the head up before his helm; long, heavy steps, the shoulders rolling
  // over the planted leg and the cloak a beat behind
  const W = { adv: 3, x0: 7, lift: [3, 5, 2.6] }, bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const plant = (i) => { const j = i % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const port = (o = {}) => ({ anT: [11, 40], w: 135, grip: 26, both: -13, hf: 'fist', ...o });
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(7, P({ ...port({ anT: [11 + roll[i] * 2, 40 + bob[(i + 7) % 8]] }), hip: [0, 34 + bob[i]], lean: 6 + roll[i] * 3, tw: roll[i], fn: plant(i), ff: plant(i + 4), ht: i % 4 === 0 ? 3 : 0 }), { adv: 3 })) };
  // the rear foot never leaves its place (its heel lifts in the lunge); the front one steps in and back out
  // the blow: the axe heaved up off the port and hung back over his helm, both fists behind the crown so the sight and
  // its flaring ember stay clear (the tell); it comes over
  // the top as he steps in, through where you stand at the end of his arms, and bites the floor in front of him (the
  // floor shakes); he wrenches it out and comes back up to the port
  const a0 = P({ hip: [-1, 34], lean: 0, ...port({ anT: [8, 50], w: 165, grip: 12, both: -10 }), ht: -3 });
  const a1 = P({ hip: [-3, 34], lean: -14, curl: -10, tw: -0.9, anT: [-13, 68], w: 240, grip: 3, both: 7, ht: -8, ember: 'f' });
  const a2 = P({ hip: [0, 34], lean: 4, tw: 0.2, anT: [7, 63], w: 166, grip: 10, both: -9, fn: [10, 2, -6], ht: -4, ember: 'f' });
  const a3 = P({ hip: [2, 32], lean: 14, curl: 4, tw: 0.8, anT: [22, 45], w: 90, grip: 10, both: -9, fn: [11, 0, 0], ff: [-4, 1.5, 18], ht: 4 });
  const a4 = P({ hip: [0, 27], lean: 24, curl: 8, tw: 1, anT: [21, 23], w: 72, grip: 10, both: -9, fn: [11, 0, 0], ff: [-4, 2, 26], ht: 10 });
  const a5 = P({ ...a4, hip: [0, 26], lean: 26, anT: [20, 22], ht: 12 });
  const a6 = P({ hip: [1, 32], lean: 10, curl: 3, tw: 0.4, ...port({ anT: [14, 40], w: 117, grip: 18, both: -11 }), fn: [11, 0, 0], ht: 4 });
  const a7 = { ...mix(a6, P({ hip: [0, 34], lean: 6, ...port() }), 0.6), w: 135, grip: 26, both: -13, fn: [9, 2.5, -6], ff: GUARD.ff };
  const attack = { loop: false, frames: [
    f(5, a0), f(16, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, axeFan: fan(a1, a2, 1.1) }),
    f(2, { ...a3, axeFan: fan(a2, a3, 1.25) }, { hit: [36, -45, 39, 15] }),
    f(7, { ...a4, axeFan: fan(a3, a4, 0.6) }, { ev: { shake: 1 }, hit: [36, -38, 36, 24] }),
    f(4, a5), f(7, a6), f(5, a7),
  ] };
  // the charge: the axe levelled high before him at the height of a man's head, held there through long, low, fast
  // strides; the cloak streams out behind with its lining turned up
  const C = { adv: 5.5, x0: 11 };
  const runFoot = (i) => {
    const j = ((i % 8) + 8) % 8;
    // planted two frames, then the heel peels off and the foot rolls over its toe (the toe holds its place on the floor)
    return [[C.x0, 0, 0], [C.x0 - 6, 0, 0], [2.5, 1, 16], [-3, 4, 34], [-10, 9, 20], [-3, 11, -4], [6, 8, -14], [11, 3, -10]][j];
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
  // death: the blow rocks him back; he sags, the ember dimming; he lurches a step forward and the axe's head falls to
  // the floor before him, smoke climbing out of the sight; his knees go and he lets the axe fall flat; he pitches
  // forward and lies on his face across it, the cloak over his back, the last smoke leaking from under the helm
  const AXE = { flip: 1, grip: 20 };
  const flatAxe = (x, o = {}) => ({ wn: null, floorW: [x, 1.5, 90], floorBack: 1, ...AXE, ...o });
  const prone = P({ ...flatAxe(14), hip: [-14, 6], lean: 84, curl: 3, tw: 0, anT: [21, 3], af: [74, 14], hn: 'open', hf: 'open', both: undefined,
    fn: [-44, 2, 75], ff: [-46, 1.5, 80], helm: 'downx', hx: 1, hy: -2, heap: 1, ember: 'x' });
  const death = { loop: false, frames: [
    f(5, P({ hip: [-3, 34], lean: -12, curl: -7, ...port({ anT: [7, 45], w: 156 }), ht: -14, fn: [6, 2.5, -16], ember: 'f' })),
    f(6, P({ hip: [-2, 33], lean: 6, curl: 6, ...port({ anT: [11, 36], w: 118 }), ht: 7, ember: 1, smoke: 0 })),
    f(7, P({ hip: [1, 30], lean: 16, curl: 10, tw: 0.3, anT: [15, 30], w: 58, grip: 14, both: -9, hf: 'fist', fn: [11, 3, -8], ht: 12, ember: 2, smoke: 0.35 })),
    f(5, P({ ...flatAxe(14), hip: [0, 18], lean: 26, curl: 12, an: [62, 18], af: [48, 24], hn: 'open', hf: 'open', both: undefined, fn: [14, 0, 0], ff: [-14, 0.5, 70], ht: 14, ember: 3, smoke: 0.55 })),
    f(3, P({ ...flatAxe(14), hip: [-6, 12], lean: 60, curl: 14, an: [78, 14], af: [66, 20], hn: 'open', hf: 'open', both: undefined, fn: [-6, 0.5, 72], ff: [-17, 0.5, 74], ht: 18, ember: 'x', smoke: 0.9 })),
    f(18, { ...prone, smoke: 1 }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...prone, smoke: 1 }, { o: { dissolve: d } })),
  ] };
  return withEmber({ idle, walk, attack, charge, brace, hurt, death });
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.55 }));   // jump and land: tools/art/foes/_plated.mjs
export const rig = R;
