// The risen dead. Three kinds share one hunched skeleton: the Gravewalker (grave-green, rags), the Mourner
// (ash-violet, burial shroud, hair over the face) and the Gate Corpse (a guard still in his rusted kettle helm).
// They claw up through the floor, shamble, lunge, and sink back when cut down.
import { Img, C, grid, clamp, lerp, Atlas, sheet, hash } from './px.mjs';
import { Frame, ribbon, limb, cyl, cloth, dir, add, sub, vlerp, ik2, track, len } from './rig.mjs';
import { ZOMBIE as Z, INK, ENV } from './palette.mjs';
const E = ENV;

const S = 1.23; // same scale as the hero
const rb = (L, pts, ws, sh, o) => ribbon(L, pts, ws.map((w) => w * S), sh, o), lb = (L, a, b, w0, w1, sh, o) => limb(L, a, b, w0 * S, w1 * S, sh, o);
const TORSO = 12, UA = 7.6, FA = 7.4, TH = 10.4, SH = 10, ANK = 2.6, STAND = ANK + TH + SH - 2.2;

const KINDS = {
  walker: { flesh: Z.flesh, rag: Z.rag, skirt: 0, head: 'bald', hp: 1 },
  mourner: { flesh: Z.fleshB, rag: Z.shroud, skirt: 1, head: 'hair', hp: 1 },
  guard: { flesh: Z.flesh, rag: Z.ragB, skirt: 0, head: 'helm', hp: 2 },
};
const headPal = (k) => ({ 1: k.flesh[0], 2: k.flesh[1], 3: k.flesh[2], 4: k.flesh[3], 5: k.flesh[4], r: Z.rot[1], R: Z.rot[2], e: Z.eye, g: Z.eyeGlow, k: C('#0c0812'), b: Z.bone[2], B: Z.bone[3], h: C('#1a1420'), H: C('#2e2636'), j: C('#463c50'), s: ENV.iron[2], S: ENV.iron[3], t: ENV.iron[4], T: ENV.iron[5], o: C('#5a2c18') });
// heads face right; 9 px fills, jaw hanging open
const HEADS = {
  bald: `
    ...23443...
    ..2344554..
    .234455554.
    .2344555k4.
    12334kkk54.
    1233kkeg55.
    12334kkk5R4
    .1233445rk.
    .12233rkk..
    ..122bBbBb.
    ..11kkkkk..
    ...12bBbB..
    ....1223...`,
  hair: `
    ..hHjjH....
    .hHjHjjH...
    hHjHj3454..
    hHjh34555..
    hHh34kkk5..
    hHh3kkeg5..
    hjh34kkk54.
    hHh2334rk..
    hjH223rkk..
    hH.12bBbB..
    hH.1kkkkk..
    h..12bBbB..
    H...122....`,
  helm: `
    ....sSt....
    ...sSttT...
    ..sSSttTt..
    .sSSSttTTt.
    sSSSSttTTTt
    osSsSsototT
    .2344kkk5..
    .233kkeg5..
    .2334kkk54.
    ..1233rkk..
    ..12bBbBb..
    ..1kkkkk...
    ...12bBb...`,
};

function solve(p) {
  const hip = [p.hip[0], -p.hip[1]], up = dir(180 - p.lean), fr = [-up[1], up[0]];
  // the spine bows: the chest hangs further forward than the lean alone would put it
  const neck = add(add(hip, up, TORSO), fr, p.hunch ?? 2.5), shN = add(add(neck, up, -1.4), fr, -0.8), shF = add(add(neck, up, -1.4), fr, 1.4);
  const arm = (sh, a) => { const el = add(sh, dir(a[0]), UA), hand = add(el, dir(a[0] + a[1]), FA); return { sh, el, hand }; };
  const leg = (root, f) => { const r = ik2(root, [f[0], -f[1]], TH, SH, 1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  return { hip, up, fr, neck, armN: arm(shN, p.an), armF: arm(shF, p.af), legN: leg(add(hip, fr, 0.5), p.fn), legF: leg(add(hip, fr, -0.6), p.ff) };
}
// eat the bottom edge of a cloth layer into rags
function tatter(L, seed, depth = 3) {
  for (let x = 0; x < L.w; x++) { let y = L.h - 1; while (y >= 0 && !L.a(x, y)) y--; if (y < 0) continue; const k = Math.floor(hash(x >> 1, seed) * (depth + 1)) + (hash(x, seed + 3) > 0.7 ? 1 : 0); for (let j = 0; j < k; j++) L.px(x, y - j, 0); }
}

export function drawZombie(kind, p, o = {}) {
  const k = KINDS[kind], F = new Frame(160, 140, 70, 112), g = solve(p), T = (q) => F.P([q[0] * S, q[1] * S]), fl = k.flesh, dk = -0.24, seed = kind.length;
  const arm = (L, a, f) => {
    lb(L, T(a.sh), T(a.el), 3.4, 2.6, cyl(k.rag, { bias: f ? dk : 0 }));
    // forearm: bare, and on the far side stripped to the bone
    lb(L, T(a.el), T(a.hand), 2.5, 2, cyl(f ? Z.bone : fl, { bias: f ? -0.1 : 0 }));
    const d = sub(a.hand, a.el), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], n = [-u[1], u[0]], h = add(a.hand, u, 0.8);
    L.ellipse(T(h)[0], T(h)[1], 1.6 * S, 1.6 * S, (x, y, a, b) => fl[(f ? 1 : 2) + (b < -0.2 ? 1 : 0)]);
    for (const s of [-1.2, 0, 1.2]) { const q = T(add(add(h, u, 2.2), n, s)); L.px(q[0], q[1], fl[f ? 2 : 4]); const q2 = T(add(add(h, u, 1.4), n, s)); L.px(q2[0], q2[1], fl[f ? 1 : 3]); }
  };
  const leg = (L, a, f) => {
    lb(L, T(a.root), T(a.knee), 4.4, 3.4, cyl(k.rag, { bias: f ? dk : -0.06 }));
    lb(L, T(a.knee), T(a.ankle), 3, 2.3, cyl(fl, { bias: f ? dk : 0 }));
    const r = (a.pitch * Math.PI) / 180; rb(L, [T(add(a.ankle, [-1, 1])), T(add(a.ankle, [4 * Math.cos(r), 1.2 + 4 * Math.sin(r)]))], [2.8, 2.2], cyl(fl, { bias: f ? dk : 0 }));
  };
  F.part((L) => arm(L, g.armF, true));
  F.part((L) => leg(L, g.legF, true), { sep: k.rag[0] });
  F.part((L) => leg(L, g.legN, false), { sep: k.rag[0], sepAll: true });
  if (k.skirt) F.part((L) => { const a = add(g.hip, g.up, 1), sw = p.sway || 0; rb(L, [T(a), T(add(a, dir(-sw * 0.5), 6)), T(add(add(a, dir(-sw * 0.5), 6), dir(-sw), 9))], [7, 10, 12], cloth(k.rag, { folds: 3, depth: 0.26 }), { flat: true }); tatter(L, seed + 7, 4); }, { sep: k.rag[0] });
  // torso: bowed, a tear over the ribs
  const sp = [g.hip, add(add(g.hip, g.up, TORSO * 0.5), g.fr, 0.4), add(g.neck, g.up, -0.8)];
  F.part((L) => {
    rb(L, sp.map(T), [6.2, 7, 6.4], cloth(k.rag, { folds: 2, depth: 0.2 }));
    const put = (u, v, c) => { const q = T(add(add(g.hip, g.up, u), g.fr, v + (u / TORSO) * (p.hunch ?? 2.5))); if (L.a(q[0] | 0, q[1] | 0)) L.px(q[0], q[1], c); };
    for (let u = 4.5; u <= 8.5; u += 0.5) for (let v = 0.4; v <= 3; v += 0.5) put(u, v, (Math.round(u * 2) % 3 === 0) ? Z.bone[2] : Z.rot[u > 6.5 ? 1 : 0]);
    put(9.5, 2.4, fl[2]); put(10, 2.4, fl[3]);
    for (let u = 2.5; u <= 10.5; u += 2) { put(u, -3 - (u > 6 ? 0.6 : 0), Z.bone[3]); put(u - 0.6, -2.6 - (u > 6 ? 0.6 : 0), Z.bone[1]); } // the spine standing through the back
    for (let u = 1; u <= 11; u += 0.5) if (hash(Math.round(u * 2), seed + 20) > 0.72) put(u, -1 + hash(Math.round(u * 2), seed) * 3, k.rag[0]); // rents
    put(3.5, 1.5, E.grass[2]); put(4, 2, E.grass[3]); put(8.5, -1.5, E.grass[2]);
  }, { sep: k.rag[0], sepAll: true });
  // what hangs out of the tear, and a shackle still on the dragging ankle
  F.part((L) => { const g0 = add(add(g.hip, g.up, 4.6), g.fr, 3.2), sw = (p.sway || 0) * 0.06 + (p.lean - 16) * 0.03; for (let i = 0; i < 2; i++) { let q = add(g0, [i * 1.5, 0]); for (let j = 0; j < 5 - i * 2; j++) { q = add(q, [-sw + (j % 2 ? 0.5 : -0.3), 1]); const t = T(q); L.px(t[0], t[1], Z.rot[j % 2 ? 2 : 1]); } }
    const a = T(g.legF.ankle); for (let i = -1; i <= 2; i++) { L.px(a[0] + i, a[1] - 2, ENV.iron[4]); L.px(a[0] + i, a[1] - 1, ENV.iron[2]); } for (let i = 0; i < 3; i++) { L.px(a[0] - 2 - i * 2, a[1] + (i % 2), ENV.iron[3]); L.px(a[0] - 3 - i * 2, a[1] + 1 - (i % 2), ENV.iron[1]); } });
  if (!k.skirt) F.part((L) => { const a = add(g.hip, g.up, 2.6); rb(L, [T(add(a, g.fr, -3)), T(add(add(a, g.fr, -3.4), [0, 6]))], [3.4, 4.2], cloth(k.rag, { bias: -0.1 }), { flat: true }); rb(L, [T(add(a, g.fr, 2)), T(add(add(a, g.fr, 2.6), [0, 5]))], [3.4, 3.6], cloth(k.rag), { flat: true }); tatter(L, seed, 3); }, { sep: k.rag[0] });
  // head hangs forward off the bowed neck
  const hk = grid(HEADS[k.head], headPal(k)), hp = T(add(add(g.neck, g.up, 0.6), g.fr, 2.2 + (p.headX || 0)));
  F.part((L) => { L.blit(hk, Math.round(hp[0] - 6), Math.round(hp[1] - hk.h + 4 + (p.headY || 0))); if (p.eyeOff) L.recolor((c) => (c === Z.eye || c === Z.eyeGlow ? C('#0c0812') : c)); }, { sep: INK, sepAll: true });
  F.part((L) => arm(L, g.armN, false), { sep: k.rag[0], sepAll: true });
  // anything under the floor is still in the ground
  if (o.clip !== false) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  if (o.dissolve) { const d = o.dissolve; for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (hash(x, y, 9) < d) F.img.px(x, y, 0); }
  F.finish();
  if (o.clip !== false) for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
  return F;
}

const base = { hip: [0, STAND], lean: 16, hunch: 2.5, fn: [4, ANK, 0], ff: [-4, ANK, 0], an: [70, 24], af: [54, 30] };
const P_ = (o) => ({ ...base, ...o });
const K = (t, pose, e) => ({ t, pose: P_(pose), e });
const seq = (keys, n) => Array.from({ length: n }, (_, i) => track(keys, (i / (n - 1)) * keys[keys.length - 1].t));

export function zombieAnims() {
  const A = {};
  // rise: one hand breaks the surface, then the other, then it hauls itself out and straightens
  A.rise = { dur: 5, loop: false, frames: seq([
    K(0, { hip: [0, -16], lean: 4, an: [176, 4], af: [150, 10], fn: [3, -38, 0], ff: [-3, -38, 0], headY: 2 }),
    K(1, { hip: [0, -9], lean: 8, an: [168, -14], af: [174, 4], fn: [3, -31, 0], ff: [-3, -31, 0], headY: 1 }, 'out'),
    K(2, { hip: [1, 1], lean: 30, an: [112, 40], af: [150, -20], fn: [3, -21, 0], ff: [-3, -21, 0] }),
    K(3, { hip: [1, 9], lean: 40, an: [84, 60], af: [100, 50], fn: [5, -9, 0], ff: [-3, -12, 0] }),
    K(4, { hip: [0.5, 15], lean: 30, an: [60, 50], af: [70, 40], fn: [5, ANK, 0], ff: [-4, -4, 0] }),
    K(5, { hip: [0, STAND - 1.5], lean: 22, an: [50, 30], af: [44, 30] }, 'out'),
    K(6, {}),
  ], 12) };
  // shamble: the near leg steps, the far leg drags; arms out, head rolling
  const st = (t) => { const ph = ((t % 1) + 1) % 1; return ph < 0.6 ? [lerp(6, -5, ph / 0.6), ANK, 0] : [lerp(-5, 6, (ph - 0.6) / 0.4), ANK + Math.sin(((ph - 0.6) / 0.4) * Math.PI) * 3.4, 18]; };
  const dr = (t) => { const ph = ((t % 1) + 1) % 1; return ph < 0.55 ? [lerp(3, -7, ph / 0.55), ANK, ph > 0.35 ? 30 : 0] : [lerp(-7, 3, (ph - 0.55) / 0.45), ANK + 0.6, 42]; };
  A.walk = { dur: 7, loop: true, frames: Array.from({ length: 8 }, (_, i) => { const t = i / 8, s = Math.sin(t * Math.PI * 2), c = Math.cos(t * Math.PI * 2); return P_({ hip: [0, STAND - 0.4 + Math.cos(t * Math.PI * 4) * 0.7], lean: 17 + s * 3, fn: st(t), ff: dr(t + 0.5), an: [72 + s * 7, 22 + c * 8], af: [56 - s * 9, 30 - c * 6], headY: s > 0.5 ? 1 : 0, sway: 8 + s * 6 }); }) };
  A.attack = { dur: [6, 3, 3, 5, 5], loop: false, frames: seq([
    K(0, { lean: 6, an: [120, 30], af: [110, 34], hip: [-1.5, STAND], headY: -1 }),
    K(1, { lean: 34, an: [78, 4], af: [70, 8], hip: [3, STAND - 2.5], fn: [8, ANK, 0], headX: 1 }, 'in'),
    K(2, { lean: 40, an: [52, 10], af: [46, 14], hip: [4, STAND - 3.5], fn: [9, ANK, 0], headX: 1 }),
    K(3, { lean: 20 }),
  ], 5) };
  A.hurt = { dur: 6, loop: false, frames: [P_({ lean: -8, hunch: 0, an: [30, 60], af: [10, 70], hip: [-2, STAND - 0.5], headY: -1, headX: -2 }), P_({ lean: 2, hunch: 1, an: [50, 40], af: [36, 50], hip: [-1, STAND - 0.5], headX: -1 })] };
  // death: knocked back, folds at the knees, goes down into the floor
  A.death = { dur: 5, loop: false, frames: seq([
    K(0, { lean: -14, hunch: 0, an: [20, 70], af: [0, 80], hip: [-2, STAND], headX: -2, headY: -1 }),
    K(1, { lean: 10, an: [40, 60], af: [30, 60], hip: [-2, 13], fn: [5, ANK, 0], ff: [-6, ANK, 30] }, 'in'),
    K(2, { lean: 44, an: [30, 40], af: [24, 44], hip: [-1, 5], fn: [6, -4, 0], ff: [-5, -6, 0] }),
    K(3, { lean: 60, an: [150, 10], af: [120, 20], hip: [0, -9], fn: [4, -30, 0], ff: [-4, -30, 0] }),
    K(4, { lean: 60, an: [172, 0], af: [150, 10], hip: [0, -19], fn: [4, -40, 0], ff: [-4, -40, 0] }),
  ], 9) };
  return A;
}

export function bakeZombies(atlas = new Atlas(1024)) {
  const A = zombieAnims(), meta = {}, preview = [];
  for (const kind of Object.keys(KINDS)) {
    meta[kind] = {};
    for (const [name, an] of Object.entries(A)) {
      meta[kind][name] = { frames: [], dur: an.dur, loop: an.loop };
      an.frames.forEach((pose, i) => { const F = drawZombie(kind, { ...pose, eyeOff: name === 'death' && i > 3 }, { clip: true }), key = `z_${kind}_${name}_${i}`; atlas.add(key, F.img, { ox: F.ox, oy: F.oy }); meta[kind][name].frames.push(key); preview.push({ img: F.img, ox: F.ox, oy: F.oy, kind }); });
    }
  }
  bakeGibs(atlas, meta);
  return { atlas, meta, preview };
}

// ---- gibs: what is left when one is cut apart. Each piece is drawn fresh at eight angles (never rotated as a bitmap).
export function bakeGibs(atlas, meta) {
  const GF = () => new Frame(48, 48, 24, 24), stump = (L, q) => { L.px(q[0], q[1], Z.bone[3]); L.px(q[0] + 1, q[1], Z.rot[2]); L.px(q[0], q[1] + 1, Z.rot[1]); L.px(q[0] - 1, q[1], Z.rot[2]); };
  for (const kind of Object.keys(KINDS)) {
    const k = KINDS[kind], fl = k.flesh, hk = grid(HEADS[k.head], headPal(k)); meta[kind].gibs = {};
    const parts = {
      arm: (L, u, n, P) => { const a = P([-u[0] * 7, -u[1] * 7]), b = P([0, 0]), c = P([u[0] * 5 + n[0] * 3, u[1] * 5 + n[1] * 3]); lb(L, a, b, 3.4, 2.6, cyl(k.rag)); lb(L, b, c, 2.5, 2, cyl(fl)); L.ellipse(c[0], c[1], 1.6 * S, 1.6 * S, fl[3]); stump(L, a.map(Math.round)); },
      leg: (L, u, n, P) => { const a = P([-u[0] * 9, -u[1] * 9]), b = P([0, 0]), c = P([u[0] * 8 - n[0] * 3, u[1] * 8 - n[1] * 3]); lb(L, a, b, 4.4, 3.4, cyl(k.rag)); lb(L, b, c, 3, 2.3, cyl(fl)); rb(L, [c, [c[0] + n[0] * 3.6, c[1] + n[1] * 3.6]], [2.8, 2.2], cyl(fl)); stump(L, a.map(Math.round)); },
      torso: (L, u, n, P) => { const a = P([-u[0] * 6, -u[1] * 6]), b = P([u[0] * 6, u[1] * 6]); rb(L, [a, P([0, 0]), b], [6.2, 7, 6.4], cloth(k.rag, { folds: 2, depth: 0.2 })); for (let i = -1; i <= 1; i++) { const q = P([u[0] * 6.5 + n[0] * i * 2, u[1] * 6.5 + n[1] * i * 2]); L.px(q[0], q[1], i ? Z.rot[2] : Z.bone[3]); const r = P([-u[0] * 6.5 + n[0] * i * 2, -u[1] * 6.5 + n[1] * i * 2]); L.px(r[0], r[1], i ? Z.rot[1] : Z.bone[2]); } for (let t = -3; t <= 3; t += 2) { const q = P([u[0] * t + n[0] * 1.5, u[1] * t + n[1] * 1.5]); L.px(q[0], q[1], Z.bone[2]); } },
      chunk: (L, u, n, P) => { const c = P([0, 0]); L.ellipse(c[0], c[1], 2.6 * S, 2 * S, (x, y, a, b) => Z.rot[b < -0.3 ? 2 : b < 0.4 ? 1 : 0]); const q = P([u[0] * 2.4, u[1] * 2.4]); L.px(q[0], q[1], Z.bone[3]); },
    };
    for (const [name, draw] of Object.entries(parts)) { meta[kind].gibs[name] = []; for (let a = 0; a < 8; a++) { const F = GF(), r = (a / 8) * Math.PI * 2, u = [Math.cos(r), Math.sin(r)], n = [-u[1], u[0]]; F.part((L) => draw(L, u, n, (q) => F.P([q[0] * S, q[1] * S]))); F.finish({ selout: false }); const key = `g_${kind}_${name}_${a}`; atlas.add(key, F.img, { ox: F.ox, oy: F.oy }); meta[kind].gibs[name].push(key); } }
    // the head tumbles in quarter turns of the hand-drawn sprite
    meta[kind].gibs.head = [];
    for (let a = 0; a < 4; a++) { const F = GF(); let im = hk; for (let q = 0; q < a; q++) { const o = new Img(im.h, im.w); for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) o.d[x * o.w + (im.h - 1 - y)] = im.d[y * im.w + x]; im = o; } F.part((L) => { L.blit(im, 24 - (im.w >> 1), 24 - (im.h >> 1)); }); F.finish({ selout: false }); const key = `g_${kind}_head_${a}`; atlas.add(key, F.img, { ox: F.ox, oy: F.oy }); meta[kind].gibs.head.push(key); }
    // legs left standing for a heartbeat after the top is gone
    const lg = drawLower(kind); atlas.add(`g_${kind}_stand`, lg.img, { ox: lg.ox, oy: lg.oy }); meta[kind].gibs.stand = `g_${kind}_stand`;
  }
}
function drawLower(kind) {
  const k = KINDS[kind], F = new Frame(160, 140, 70, 112), g = solve(P_({})), T = (q) => F.P([q[0] * S, q[1] * S]), fl = k.flesh;
  const leg = (L, a, f) => { lb(L, T(a.root), T(a.knee), 4.4, 3.4, cyl(k.rag, { bias: f ? -0.24 : -0.06 })); lb(L, T(a.knee), T(a.ankle), 3, 2.3, cyl(fl, { bias: f ? -0.24 : 0 })); rb(L, [T(add(a.ankle, [-1, 1])), T(add(a.ankle, [4, 1.2]))], [2.8, 2.2], cyl(fl, { bias: f ? -0.24 : 0 })); };
  F.part((L) => leg(L, g.legF, true)); F.part((L) => leg(L, g.legN, false), { sep: k.rag[0], sepAll: true });
  F.part((L) => { const h = T(g.hip); L.ellipse(h[0], h[1] - 1, 3.6 * S, 2.4 * S, (x, y, a, b) => (b < -0.2 ? Z.rot[2] : k.rag[1])); L.px(h[0], h[1] - 3, Z.bone[3]); L.px(h[0] - 1, h[1] - 3, Z.bone[2]); L.px(h[0] + 2, h[1] - 3, Z.rot[2]); }, { sep: k.rag[0] });
  F.finish(); return F;
}

if (process.argv[1] && process.argv[1].endsWith('zombie.mjs')) {
  const { preview } = bakeZombies(); const only = process.argv[2] || 'walker';
  sheet(preview.filter((p) => p.kind === only), { cols: 12, cell: [84, 88], origin: [36, 78] }).save('/tmp/out/zombie.png', 3);
  console.log(preview.length);
}
