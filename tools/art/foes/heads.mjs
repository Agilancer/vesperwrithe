// The Severed Choir (src/foes/heads.js, atlas foe_heads): heads without bodies, each its own thing. A gorgon's head in
// stone and snakes, a burning skull, a weeping mask, a bell with a face cast in it, a bloated head, a chattering skull
// that hops, a plague doctor's beak, a two-faced Janus, a cyclops's head and its gaze, a cherub, a dead king's head
// and its crown, and a marble bust that rolls. Everything that turns (the beak's dive, the bust's roll, the bell's
// swing, the crown) is drawn at each angle from its shapes; no bitmap is turned or scaled.
//   node tools/art/foes/heads.mjs [outDir] [kind] [scale]
import os from 'node:os';
import { Pack, Frame, Img, ribbon, dir, add, clamp, lerp, hash, bayer, INK, ENV, ZOMBIE, HERO, GORE, FD, tone, lit, bar, ball, dot, dissolve, kf, unit, perp, rot, headings, puff, flame, LIGHT } from './_dead.mjs';
import { model, shape, stamp, trace, despeckle } from './_craft.mjs';

const BR = ENV.bronze, VG = ENV.verdigris, GO = ENV.gold, MB = ENV.marble, IC = ENV.ice, FL = ENV.flame, PO = FD.porcelain, SN = FD.snake, SG = FD.stoneG, BO = FD.boneOld, SO = FD.soul, GZ = FD.gaze;
const mv = (v, k) => [v[0] * k, v[1] * k];
const R2 = (q, c, deg) => add(c, rot([q[0] - c[0], q[1] - c[1]], deg));   // a point turned about c (shapes turn, never bitmaps)
const rnd = (v) => Math.round(v);
// a tongue of fire from c along u (up is [0, -1]), flickering with phase k
export function tongue(L, c, u, h, w, k = 0, R = FL) {
  const n = perp(u), pts = [], ws = []; for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push(add(add(c, u, t * h), n, Math.sin(t * 3.1 + k * 6.28) * w * 0.3 * t)); ws.push(w * (1 - t * 0.85) * (0.9 + 0.1 * Math.sin(k * 6.28 + t * 4))); }
  ribbon(L, pts, ws, (s, uu) => { const t = uu / h, cs = Math.abs(s); return t > 0.8 && cs > 0.4 ? 0 : R[clamp(Math.round((R.length - 1) * (1 - t * 0.75 - cs * 0.45)), 0, R.length - 1)]; });
}
// break a finished picture into n wedges about (cx, cy) and move them apart (spread) and down (drop); the pieces keep
// their pixels, only moved whole (a death that shatters). floor (a frame row, optional): a piece that would fall below
// it comes to rest on it instead, its lowest pixel on that row
export function shatter(F, cx, cy, n, spread, drop, seed = 1, floor = null) {
  const src = F.img, out = new Img(src.w, src.h), a0 = hash(seed, 9) * 6.28, moved = [], low = new Array(n).fill(-1e9);
  for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) {
    const c = src.d[y * src.w + x]; if (!(c >>> 24)) continue;
    const i = Math.floor(((((Math.atan2(y - cy, x - cx) - a0) / 6.283) % 1) + 1) % 1 * n), am = a0 + ((i + 0.5) / n) * 6.283, k = 0.6 + hash(i, seed) * 0.8;
    const X = rnd(x + Math.cos(am) * spread * k), Y = rnd(y + Math.sin(am) * spread * k * 0.6 + drop * (0.6 + hash(i, seed + 3) * 0.8));
    if (floor === null) out.px(X, Y, c); else { moved.push([X, Y, c, i]); if (Y > low[i]) low[i] = Y; }
  }
  for (const [X, Y, c, i] of moved) out.px(X, Y - Math.max(0, low[i] - floor), c);
  F.img = out; return F;
}
// dark cracks run out from (cx, cy) along the wedge seams shatter() will break along
export function cracks(F, cx, cy, n, r, c = INK, seed = 1) {
  const a0 = hash(seed, 9) * 6.28; for (let i = 0; i < n; i++) { const a = a0 + (i / n) * 6.283; let x = cx, y = cy; for (let s = 0; s < r; s++) { x += Math.cos(a + Math.sin(s * 1.7 + i) * 0.4); y += Math.sin(a + Math.sin(s * 1.7 + i) * 0.4); if (F.img.a(rnd(x), rnd(y))) F.img.px(rnd(x), rnd(y), c); } }
  return F;
}
const done = (F, o = {}) => { F.finish(o); if (o.fade) dissolve(F.img, o.fade, 2, 4); return F; };

// ------------------------------------------------------------------------------------------------ Gorgon's Head
// a woman's face gone half to stone, eyes still burning, a crown of snakes that writhe as she comes in her wave
// p: k (writhe phase), hiss (0..1: snakes rear forward, the mouth opens), stone (snakes turned too), cr (cracks)
function gorgon(p) {
  const F = new Frame(56, 50, 28, 44), T = (q) => F.P(q), c = [0, -13], k = p.k || 0, hs = p.hiss || 0, SR = p.stone ? SG : SN;
  const snake = (L, j, far) => {
    const a = [-170, -140, -112, -84, -58, 160][j] * Math.PI / 180, root = [c[0] + Math.cos(a) * 5, c[1] + Math.sin(a) * 5.6];
    let d = unit([0, 0], [Math.cos(a) - 0.7 + hs * 1.6, Math.sin(a) - 0.3 - hs * 0.3]); const len = 11 + (j % 3) * 2, pts = [], ws = [];
    for (let i = 0; i <= 5; i++) { const t = i / 5, w = Math.sin(t * 5 + k * 6.283 + j * 1.3) * 2.6 * t * (1 - hs * 0.5); pts.push(T(add(add(root, d, t * len), perp(d), w))); ws.push(3.2 - t * 1.2); }
    const R = far ? SR.map((_, i) => SR[Math.max(0, i - 1)]) : SR;
    ribbon(L, pts, ws, (s, u, x, y, nx, ny) => (s > 0.45 ? R[Math.min(R.length - 1, 4)] : tone(R, lit(s, nx, ny) * 0.9 + 0.05, (((u + j) | 0) % 4 === 0) ? -1 : 0)));
    const hd = pts[5], hu = unit(pts[4], pts[5]); ball(L, hd[0] + hu[0], hd[1] + hu[1], 2.2, 1.8, R, { lo: 1 }); if (!p.stone) dot(L, add(hd, hu, 1.6), GZ[4]);
  };
  F.part((L) => { for (const j of [0, 2, 4]) snake(L, j, true); });
  F.part((L) => { // the neck, cut and gone to stone, and the head
    ribbon(L, [T([-1, -6]), T([-2, -1]), T([-2.5, 0])], [6, 6, 5], (s, u, x, y, nx, ny) => (u > 5 ? SG[1] : tone(SG, lit(s, nx, ny) * 0.8)));
    ball(L, ...T(c), 6.2, 6.8, SG); ribbon(L, [T([2, -14]), T([4.6, -9]), T([3.6, -6.4])], [7, 6, 3.4], (s, u, x, y, nx, ny) => tone(SG, lit(s, nx, ny) * 0.9 + 0.1));
    dot(L, T([6.2, -12.6]), SG[3], 1, 2); dot(L, T([6.8, -11.2]), SG[2]);                                  // the nose
    L.rect(rnd(T([3.2, -15.6])[0]), rnd(T([3.2, -15.6])[1]), 3, 1, SG[1]);                                 // the brow
    L.rect(rnd(T([3.6, -14.4])[0]), rnd(T([3.6, -14.4])[1]), 2, 1, GZ[4]); dot(L, T([5.2, -14.4]), GZ[5]);  // the eye still alight
    if (hs > 0.3) { L.rect(rnd(T([4, -9.6])[0]), rnd(T([4, -9.6])[1]), 3, 2 + rnd(hs), INK); dot(L, T([5.4, -9.6]), PO[5]); dot(L, T([4.2, -9.6]), PO[5]); }
    else L.rect(rnd(T([4.2, -9.4])[0]), rnd(T([4.2, -9.4])[1]), 2, 1, SG[1]);
  }, { sep: INK, sepAll: true });
  F.part((L) => { for (const j of [1, 3, 5]) snake(L, j, false); }, { sep: INK });
  done(F); if (p.cr) cracks(F, ...T([1, -12]), 5, 6 + p.cr * 4, SG[0], 3); return F;
}

// ------------------------------------------------------------------------------------------------ Burning Skull
// a charred skull with its fire in it: p.k flicker, p.big the flare, p.dash the flames streaming back, p.jaw, p.out
function emberskull(p) {
  const F = new Frame(64, 44, 34, 38), T = (q) => F.P(q), c = [0, -12], k = p.k || 0, B = FD.boneAsh;
  if (!p.out) F.part((L) => { // the fire behind and above it
    const n = p.dash ? 5 : 4; for (let i = 0; i < n; i++) {
      const a = p.dash ? [-1, -0.08 + i * 0.05] : [-0.35 + i * 0.22, -1], u = unit([0, 0], a), base = add(T(c), [-2 + i * 1.5, -2 + (p.dash ? i * 2 - 3 : 0)]);
      tongue(L, base, u, (p.dash ? 22 : 13 + (i & 1) * 4) * (p.big ? 1.35 : 1), (p.dash ? 8 : 7) * (p.big ? 1.25 : 1), k + i * 0.27);
    }
  });
  F.part((L) => {
    ball(L, ...T(c), 6.4, 5.8, B, { lo: 1 }); ribbon(L, [T([2.5, -11]), T([5.4, -8.6]), T([5, -6.6])], [7, 6, 4], (s, u, x, y, nx, ny) => tone(B, lit(s, nx, ny) * 0.85 + 0.1));
    const j = p.jaw || 0, hg = T([-1, -8]), jw = R2(T([4.6, -5.2]), hg, j * 14); ribbon(L, [hg, R2(T([2, -5.2]), hg, j * 14), jw], [3, 3, 2.6], (s, u, x, y, nx, ny) => tone(B, lit(s, nx, ny) * 0.7 + 0.05));
    for (let i = 0; i < 3; i++) dot(L, R2(T([2.6 + i * 1.1, -6.4]), hg, j * 14), B[5]);
    for (let i = 0; i < 3; i++) dot(L, T([2.6 + i * 1.1, -7.6]), B[5]);
    L.ellipse(...T([2.6, -12.6]), 1.9, 1.9, () => INK); if (!p.out) { dot(L, T([2.4, -12.8]), FL[3], 2, 1); dot(L, T([2.6, -12.6]), FL[5]); }
    dot(L, T([5.2, -10]), INK, 1, 2);
    L.line(rnd(T([-4, -16])[0]), rnd(T([-4, -16])[1]), rnd(T([-1, -13])[0]), rnd(T([-1, -13])[1]), B[0]);     // a burned seam
  }, { sep: INK, sepAll: true });
  done(F, { selout: false }); return F;
}

// ------------------------------------------------------------------------------------------------ Weeping Mask
// a white lacquered tragedy mask with gilt brows and crimson ribbons; struck, it turns to the laughing face.
// p: w (ribbon wave), well (tears welling), wail (mouth wide), laugh, split (death: halves apart), cr
function mask(p) {
  const F = new Frame(52, 50, 26, 44), T = (q) => F.P(q), c = [0.5, -16], w = p.w || 0, RB = FD.hood;
  // the ribbons: two broad crimson silk tails off a bow knotted at the side of the mask, each twisting as it streams
  // (the face of the silk lit, its back a tone under, the tone flipping at each twist), swallow-cut at the ends
  F.part((L) => { const CR = ENV.carpet, r0 = T([c[0] - 6.2, c[1] - 1]);
    for (const sd of [-1, 1]) { const pts = [r0, add(r0, [-5, 1 + sd * 3 + w]), add(r0, [-10, 3 + sd * 5 - w]), add(r0, [-15, 5 + sd * 6 + w * 1.4]), add(r0, [-19, 7 + sd * 7 - w * 0.6])];
      ribbon(L, pts, [3.6, 4, 3.4, 3.6, 2.2], (s, u) => { const tw = Math.floor(u / 7 + (sd > 0 ? 0.5 : 0) + w * 0.3) % 2; return CR[clamp((sd > 0 ? 2 : 3) + (tw ? 1 : -1) + (s > 0.5 ? 1 : 0), 0, CR.length - 1)]; }); }
    ball(L, r0[0], r0[1], 2.6, 2.4, CR, { lo: 1 });   // the knot
  }, { sep: INK });
  F.part((L) => {
    ball(L, ...T(c), 7.4, 9.4, PO, { lo: 1 });
    const E = (x, y) => T([c[0] + x, c[1] + y]);
    for (const sx of [-2.8, 2.8]) { // the eyes: sad ones slant down outward, the laughing ones curve up
      const e = E(sx + 1, -2), o = sx > 0 ? 1 : -1;
      if (p.laugh) { L.line(rnd(e[0] - 2), rnd(e[1] + 0.5), rnd(e[0]), rnd(e[1] - 1), INK); L.line(rnd(e[0]), rnd(e[1] - 1), rnd(e[0] + 2), rnd(e[1] + 0.5), INK); }
      else { L.poly([[e[0] - 2, e[1] - 0.2 - (o < 0 ? 1.2 : 0)], [e[0] + 2, e[1] - 0.2 - (o > 0 ? 1.2 : 0)], [e[0] + 1.4, e[1] + 1.6], [e[0] - 1.4, e[1] + 1.6]], INK); }
      L.line(rnd(e[0] - 2), rnd(e[1] - 3 - (p.laugh ? 1 : o < 0 ? 1 : 0)), rnd(e[0] + 2), rnd(e[1] - 3 - (p.laugh ? 1 : o > 0 ? 1 : 0)), GO[3]);   // gilt brows
      if (p.well) { dot(L, [e[0], e[1] + 2.4], GZ[3]); if (p.well > 1) L.vline(rnd(e[0]), rnd(e[1] + 2), rnd(e[1] + 2 + p.well * 2), GZ[2]); }
    }
    const m = E(1, 4.4);
    if (p.laugh) { L.poly([[m[0] - 3.4, m[1] - 1], [m[0] + 3.4, m[1] - 1], [m[0] + 2, m[1] + 2], [m[0] - 2, m[1] + 2]], INK); L.rect(rnd(m[0] - 2), rnd(m[1] - 1), 5, 1, PO[5]); }
    else { const o = p.wail ? 1.6 : 0.8; L.poly([[m[0] - 3.2, m[1] + 1.6], [m[0], m[1] - o], [m[0] + 3.2, m[1] + 1.6], [m[0], m[1] + o * 0.8]], INK); }
    dot(L, E(-3.6, -5.6), PO[5], 2, 1);
  }, { sep: INK, sepAll: true });
  done(F); if (p.cr) cracks(F, ...T(c), 2, 12, PO[0], 5);
  if (p.split) shatter(F, ...T(c), 2, p.split, p.split * 1.4, 5);
  return F;
}

// ------------------------------------------------------------------------------------------------ Bell-Head
// a bronze bell, green where the rain ran, with a stern face cast in its side; it swings (sw: degrees about its crown)
// and the clapper strikes (cl: the clapper's swing), the face's mouth opening (toll) and its eyes lit (lit0)
function bell(p) {
  const F = new Frame(60, 56, 30, 48), T = (q) => F.P(q), sw = p.sw || 0, top = [0, -26], u = rot([0, 1], -sw), n = perp(u);
  const W = (t) => (t < 0.1 ? 3.6 : t < 0.3 ? lerp(5.4, 6.2, (t - 0.1) / 0.2) : t < 0.62 ? 6.4 : lerp(6.4, 11.4, ((t - 0.62) / 0.38) ** 1.6));
  const at = (t, s = 0) => add(add(top, u, 3 + t * 22), n, s);
  F.part((L) => { const a = T(at(1.02)), cl = rot(u, -(p.cl || 0)); bar(L, a, add(a, cl, 3.5), 1.4, ENV.iron, 2); ball(L, ...add(a, cl, 4.6), 2, 2, ENV.iron); });
  F.part((L) => {
    const r = T(add(top, u, 0.6)); L.ellipse(r[0], r[1], 2.6, 2.6, (x, y, uu, vv) => (uu * uu + vv * vv < 0.3 ? 0 : vv < 0 ? BR[5] : BR[3]));   // the crown loop
    const side = (sd) => { const q = []; for (let i = 0; i <= 12; i++) { const t = i / 12; q.push(T(at(t, sd * W(t)))); } return q; }, o0 = T(at(0));
    L.poly([...side(-1), ...side(1).reverse()], (x, y) => { // the body: cylinder light across it, two raised bands, verdigris runs
      const d = [x + 0.5 - o0[0], y + 0.5 - o0[1]], t = clamp((d[0] * u[0] + d[1] * u[1] - 3) / 22), sv = clamp((d[0] * n[0] + d[1] * n[1]) / W(t), -1, 1);
      const v = lit(sv, n[0], n[1]) * 0.95 + 0.05, g = hash(rnd(sv * 9), 4) > 0.72 && t > 0.15 && t < 0.2 + hash(rnd(sv * 9), 5) * 0.6;
      return g ? VG[clamp(Math.floor(v * 4), 1, 4)] : tone(BR, v, Math.abs(t - 0.62) < 0.035 || Math.abs(t - 0.88) < 0.03 ? 1 : 0); });
    L.ellipse(...T(at(1, 0)), 10.6, 1.6, () => BR[0]);                                                        // the mouth of the bell
    // The bronze crown, pierced arcade and chased rim use the bell's swinging frame.
    for(const s of [-1,1]){
      bar(L,T(at(.26,s*4)),T(at(-.03,s*7)),2.8,BR,3);
      bar(L,T(at(-.03,s*7)),T(at(.14,s*8)),1.6,VG,3);
      for(let j=0;j<3;j++){
        const a=T(at(.2+j*.11,s*5.6));
        dot(L,a,GO[4],1,2);
      }
    }
    for(let i=-3;i<=3;i++){
      const a=T(at(.91,i*2.5));
      bar(L,a,T(at(.82,i*2.15)),1.6,VG,2);
      dot(L,a,GO[4],2,1);
    }
    bar(L,T(at(.27,-5)),T(at(.27,5)),1.6,GO,3);
    // the face, cast on the side toward the way it faces
    const fx = 1.1, E = (t, s) => T(at(t, s + fx));
    const br = E(0.38, -2.4), br2 = E(0.38, 2.4); L.line(rnd(br[0] - 2), rnd(br[1]), rnd(br2[0] + 2), rnd(br2[1]), BR[6]);
    for (const s of [-2.4, 2.6]) { const e = E(0.46, s); if (p.lit0) { dot(L, [e[0] - 1, e[1]], FL[3], 3, 2); dot(L, e, FL[5]); } else { L.rect(rnd(e[0] - 1), rnd(e[1]), 3, 2, BR[0]); dot(L, [e[0] - 1, e[1] - 1], BR[6], 3, 1); } }
    for(const s of [-1,1]){
      bar(L,E(.36,0),E(.29,s*4),1.6,GO,4);
      bar(L,E(.54,s*4),E(.64,s*2),1.6,BR,1);
    }
    const ns = E(0.52, 0.2), ne = E(0.62, 0.6); L.line(rnd(ns[0]), rnd(ns[1]), rnd(ne[0]), rnd(ne[1]), BR[5]);
    const m = E(0.72, 0.2); if (p.toll) L.ellipse(m[0], m[1], 2.2, 1.2 + p.toll, () => INK); else L.rect(rnd(m[0] - 2), rnd(m[1]), 5, 1, BR[0]);
  }, { sep: INK, sepAll: true });
  done(F); if (p.cr) cracks(F, ...T(at(0.6, 2)), 3, 6 + p.cr * 6, BR[0], 7); if (p.split) shatter(F, ...T(at(0.6)), 3, p.split, p.split * 1.6, 7);
  return F;
}

// ------------------------------------------------------------------------------------------------ Bloated Head
// A drowned man's head, swollen to bursting and floating at the height of a man's: grey-green and marbled with the dark
// of the veins under the skin, the eyes buried in puffed lids, a broad flat nose, the lips swollen and blue, a few wet
// strands of hair plastered over the crown, a puffed ear; under it the neck ends in a torn stump, ragged flesh and a
// vertebra and a hanging vein, dripping. It fills its cheeks (the tell), they swell past the jaw, and the lips burst
// open on a gob of bile. Dying, it swells past bearing and bursts. Drawn with the craft (_craft.mjs): the head is one
// outline (cranium, the cheek, the jowl, the chin) that the puff pushes out, modelled in the drowned flesh; the face is
// laid on it in hand-pixelled stamps. p.puff (the cheeks), p.gape (the mouth), p.bob, p.swell (dying), p.burst
const FLESH = ZOMBIE.flesh, VEIN = FD.rosy, LIP = FD.ghost;
function bloated(p) {
  const F = new Frame(64, 60, 32, 52), R = FLESH, G = GORE.blood, pf = (p.puff || 0) * 0.6 + (p.swell || 0) * 0.9, gp = p.gape || 0, tb = p.tb || 0;
  // p.tb tips the head back (+, the face up) or pitches it forward (-) about its middle; p.lag ([x, y]) is how far the
  // hanging things (the wet hair, the vein and the tendon under the stump) trail where the head was a frame before
  const C0 = [0, -19 + (p.bob || 0)], at = (q) => F.P(add(C0, rot(q, -tb))), on = (m) => (x, y) => m.a(x, y), lag = p.lag || [0, 0];
  const hang = (q, k) => add(at(q), lag, k);
  // the torn neck: ragged flesh round a vertebra, a vein and a tendon hanging, a drip of blood
  F.part((L) => {
    const st = shape(L, [[-4.6, 7.4], [3.6, 8.2], [4.4, 10.4], [2.6, 12.2], [1, 11.2], [-0.4, 13], [-2, 11.6], [-3.6, 12.6], [-5, 10.4]].map(at));
    model(L, st, G, { depth: 0.6, lo: 1, hi: 3, blur: 0, amb: 0.3 });
    stamp(L, ['bb', 'bB'], { b: FD.boneOld[3], B: FD.boneOld[4] }, at([-1.2, 10.4]), [0, 0]);
    trace(L, [at([1.6, 11.6]), hang([2.2, 14], 0.6), hang([1.6, 16.4], 1)], G[2]);
    trace(L, [at([-3, 12]), hang([-3.4, 14.6], 1)], FLESH[1]);
    if (!p.burst) stamp(L, ['d', 'D'], { d: G[2], D: G[3] }, hang([0.6, 18.2 - (p.bob || 0) * 0.5], 1), [0, 0]);
  }, { sep: INK });
  // the head
  F.part((L) => {
    const cheek = 2.2 + pf * 2.2, jowl = 1.6 + pf * 1.4;
    const pts = [[-10.4, -1], [-9.4, -6.6], [-5.8, -10.4], [0, -11.6], [5.4, -10.2], [8.8, -7], [10, -3.4], [10.8 + cheek * 0.3, -0.6], [10.6 + cheek * 0.8, 2.6], [9 + cheek * 0.9, 5.8 + jowl * 0.4], [7.6 + cheek * 0.65, 7.7 + jowl * 0.48], [5.2 + cheek * 0.3, 8.6 + jowl * 0.5], [0.4, 8.8 + jowl * 0.4], [-5.4, 7.4], [-9, 4]];
    const m = shape(L, pts.map(at));
    const res = model(L, m, R, { depth: 0.95, lo: 1, hi: 4, gamma: 1, rim: 1, rimW: 1.1, blur: 2, amb: 0.25 });
    // the cheek and the jowl: flat flesh a step down from the lit brow, the cheek under the eye bags, the jowl hanging
    // under the jaw with its lower edge dark, rounded where it meets the cheek; they swell as it fills
    const flat = (mm, c, bot) => { for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (mm.a(x, y) && m.a(x, y)) L.px(x, y, bot && !mm.a(x, y + 1) ? bot : c); };
    const ck = shape(L, [[2.2, -2.4], [8.4, -2.8], [9.6 + cheek * 0.5, -0.4], [9.8 + cheek * 0.8, 3.2], [8 + cheek * 0.6, 5.8 + jowl * 0.3], [4.4, 6.2], [1.6, 2.6]].map(at));
    flat(ck, R[2], null);
    const jw = shape(L, [[-1.6, 6.6], [3, 6.4 + jowl * 0.2], [8.2 + cheek * 0.55, 6.2 + jowl * 0.4], [7.6 + cheek * 0.65, 7.7 + jowl * 0.48], [5.2 + cheek * 0.3, 8.6 + jowl * 0.5], [0.4, 8.8 + jowl * 0.4], [-3.4, 8]].map(at));
    flat(jw, R[2], R[1]);
    // the marbling: dark blotches under the skin on the shadowed side and over the crown
    for (const [x, y, g] of [[-7.4, 1.6, ['bb.', '.bb']], [-5, -6.6, ['.bb', 'bb.']], [-8.6, -3, ['b', 'b']]]) stamp(L, g, { b: R[2] }, at([x, y]), [0, 0], { only: (x2, y2) => m.a(x2, y2) && res.f.d(x2, y2) > 1.2 });
    for (const [x, y] of [[-3.4, -8.2], [-8, 4]]) stamp(L, ['vv'], { v: VEIN[1] }, at([x, y]), [0, 0], { only: (x2, y2) => m.a(x2, y2) && res.f.d(x2, y2) > 1.2 });
    // the ear, puffed, at the back of the jaw
    const ear = shape(L, [[-3.8, -1.6], [-1.8, -2.8], [-0.8, -0.4], [-1.6, 2.4], [-3.4, 2]].map(at));
    model(L, ear, R, { depth: 0.7, lo: 1, hi: 4, blur: 0, rim: 1 });
    stamp(L, ['k', 'k'], { k: R[1] }, at([-2.2, -0.6]), [0, 0], { only: on(ear) });
    // the crown's wet glint, back on the crown clear of the face; then the skin's own specks cleaned before the face
    // goes on (its features are laid pixel by pixel and stay as laid)
    if (res.peak) stamp(L, ['hh.', '.hh'], { h: R[4] }, res.peak, [1, 0], { only: (x, y) => m.a(x, y) && y < at([0, -5])[1] && x < at([1, 0])[0] });
    despeckle(L, { keep: (c) => c === R[1] });
    const face0 = Img.from(L);
    // the face turned three-quarters to him: the brow ridge lit over the sockets; each eye a puffed lid lit along its
    // crest over a dark slit, a dark bag swollen under it and a step of shade under that; the near eye wide, the far one narrower beyond the bridge
    trace(L, [at([1.2, -8.6]), at([9.4, -8.2])], R[4], { only: on(m) });
    stamp(L, ['.sss.', 'sLHHs', 'sKKKs', '.bbb.', '.sbbs', '..ss.'], { s: R[2], L: R[3], H: R[4], K: INK, b: R[1] }, at([2.6, -7.8]), [2, 0], { only: on(m) });
    stamp(L, ['sss', 'LHs', 'KKs', 'bb.', 'ss.'], { s: R[2], L: R[3], H: R[4], K: INK, b: R[1] }, at([7.2, -7.4]), [1, 0], { only: on(m) });
    // the nose: its bridge lit down from between the eyes to a broad flat tip standing two pixels proud of the cheek,
    // the nostril dark under it
    const nx = 10.4 + cheek * 0.3, nose = shape(L, [[nx - 1.4, -1.6], [nx + 1.4, -1.2], [nx + 2.6, 0.2], [nx + 2.2, 1.8], [nx - 1, 1.8]].map(at));
    trace(L, [at([8.4, -4.8]), at([nx - 0.6, -1.8])], R[3], { only: on(m) });
    model(L, nose, R, { depth: 0.8, lo: 2, hi: 4, blur: 0, rim: 1, amb: 0.3 });
    stamp(L, ['kk'], { k: R[1] }, at([nx + 0.4, 1.4]), [0, 0], { only: on(nose) });
    // the mouth: swollen blue lips pursed shut, or burst open on the bile (gape 2: five pixels by four)
    const mo = at([7.2 + cheek * 0.6, 3.8 + jowl * 0.25]);
    if (gp > 0.4) {
      const h = 1 + Math.round(gp), w = gp > 1.5 ? 5 : 4, x0 = rnd(mo[0]) - (w >> 1), y0 = rnd(mo[1]);
      for (let y = 0; y < h + 1; y++) for (let x = 0; x < w; x++) { if ((y === 0 || y === h) && (x === 0 || x === w - 1)) continue; L.px(x0 + x, y0 + y, y === h ? FD.bile[3] : y === h - 1 && x > 0 && x < w - 1 ? FD.bile[4] : INK); }
      for (let x = 1; x < w - 1; x++) { L.px(x0 + x, y0 - 1, LIP[3]); L.px(x0 + x, y0 + h + 1, LIP[2]); }
      L.px(x0, y0 - 1 + 1, LIP[2]); L.px(x0 + w - 1, y0, LIP[3]);
    } else stamp(L, ['.VVV', 'kkkk', '.vvv'], { V: LIP[3], k: LIP[1], v: LIP[2] }, mo, [2, 1], { only: on(m) });
    // the cheeks' sheen, stretched tight as they fill; the crown's wet glint
    if (pf > 0.2) stamp(L, ['hh', 'h.'], { h: R[4] }, at([5.4 + cheek * 0.7, 0.6]), [0, 0], { only: on(m) });
    // the wet strands of hair plastered over the crown and hanging down behind, past the ear; their ends trail
    for (const h of [[[-1, -11], [-5, -10], [-8.6, -7], [-10.6, -2], [-11, 3], [-10.4, 7.4]], [[2, -10.6], [-2.4, -9.6], [-6.6, -7.2], [-8.4, -3], [-8.6, 1.4]], [[-3, -10.4], [-7.4, -8.6], [-9.8, -5], [-12, 0.6], [-12.4, 5]]]) trace(L, h.map((q) => hang(q, clamp((q[1] + 3) / 10, 0, 1))), ZOMBIE.hair[2], { only: (x, y) => !(ear.a(x, y)) });
    despeckle(L, { keep: (c, x, y) => c === ZOMBIE.hair[2] || L.get(x, y) !== face0.get(x, y) });   // only the skin's specks: the face stays as laid
  }, { sep: INK, sepAll: true });
  done(F); if (p.burst) { shatter(F, ...at([0, 0]), 7, p.burst, p.burst * 1.2, 11); dissolve(F.img, Math.min(0.85, p.burst / 14), 2, 6); }
  return F;
}

// ------------------------------------------------------------------------------------------------ Chattering Skull
// A man's skull at his own size (eleven pixels from crown to chin where Straker's head is ten), old ossuary bone
// stained with the earth, turned three-quarters toward him so it shows what makes a skull: two deep sockets with a point
// of grave light in each, the nasal hole between them, a row of upper teeth, and under them a separate lower jaw hinged
// below the cheekbone that chatters and bites with its own row of teeth. Drawn with the craft (_craft.mjs): the vault
// and the jaw are outlines turned by the tilt and modelled from the one light; the sockets, the nose and the teeth are
// hand-pixelled stamps set on points of the skull, so they ride the tilt without a bitmap ever being turned. p.tilt
// (deg, + nose up), p.jaw (open), p.lift (off the ground), p.cr (cracked .. shattered), p.big (the light flares)
const SKULL = [[-5.4, -0.6], [-4.9, -3.4], [-2.6, -5.3], [0.8, -5.6], [3.6, -4.6], [5.1, -2.6], [5.4, -0.4], [5.2, 1.6], [4.7, 3.1], [0.4, 3.2], [-1.8, 2.2], [-3.8, 1.8], [-5.0, 1.0]];
const JAW = [[-2.4, 1.4], [-0.8, 2.5], [4.4, 2.6], [4.9, 4.0], [3.8, 5.2], [0.2, 4.9], [-1.9, 3.9]];
const HINGE = [-1.8, 1.8];
function chatter(p) {
  const F = new Frame(40, 40, 20, 36), B = BO, jo = p.jaw || 0, jaw = jo * 16, fwd = p.fwd || 0;
  let tl = -(p.tilt || 0), lift = p.lift || 0;
  const ground = !lift;
  if (ground && jo > 0.2) tl -= jo * 14;   // on the floor a gaping jaw tips the skull up about its chin
  const geo = (tl, lift) => { const C0 = [fwd, -5.3 - lift], at = (q) => R2(add(C0, q), C0, tl); return { at, jt: (q) => at(R2(q, HINGE, jaw)) }; };
  let g = geo(tl, lift);
  if (ground) { let low = -1e9; for (const q of SKULL) low = Math.max(low, g.at(q)[1]); for (const q of JAW) low = Math.max(low, g.jt(q)[1]); lift += low + 0.1; g = geo(tl, lift); }   // its lowest point on the flags
  const at = (q) => F.P(g.at(q)), jt = (q) => F.P(g.jt(q));
  const glow = SO[p.big ? 5 : 4], keep = (c) => c === glow || c === B[5] || c === B[1] || c === INK;
  const pal = { k: INK, g: glow, t: B[5], n: B[1] };
  // the mouth's dark: a wedge from the hinge between the upper teeth and the jaw, laid first so the teeth go over it
  if (jo > 0.2) F.part((L) => { L.poly([at(HINGE), at([4.8, 2.4]), at([4.8, 3.2]), jt([4.6, 3.0]), jt([4.4, 2.4])], INK); });
  // the lower jaw, under the vault: its body and chin, and its teeth along the top
  F.part((L) => {
    const m = shape(L, JAW.map(jt));
    model(L, m, B, { depth: 0.6, lo: 2, hi: 4, gamma: 0.8, amb: 0.4, rim: 1, blur: 0 });
    stamp(L, ['tntnt'], pal, jt([0.6, 2.7]), [0, 0], { only: (x, y) => m.a(x, y) });
    despeckle(L, { keep });
  });
  // the vault, and what is set in it
  F.part((L) => {
    const m = shape(L, SKULL.map(at));
    const res = model(L, m, B, { depth: 0.9, lo: 2, hi: 5, gamma: 0.8, amb: 0.3, rim: 0, blur: 1 });
    const on = (x, y) => m.a(x, y);
    // the sockets: turned three-quarters toward him, the near one (back from the face's edge) round and deep, the far
    // one by the edge narrowed by the turn; a point of grave light low in each
    stamp(L, ['.kk', 'kkk', 'kgk', '.k.'], pal, at([-2.0, -2.0]), [0, 0], { only: on });
    stamp(L, ['kk', 'gk', 'k.'], pal, at([2.3, -1.8]), [0, 0], { only: on });
    // the nasal hole between them toward the face's edge, the cheekbone lit under the far socket
    stamp(L, ['k', 'k'], pal, at([1.2, 0.4]), [0, 0], { only: on });
    trace(L, [at([2.6, 1.0]), at([4.6, 0.7])], B[5], { only: (x, y) => on(x, y) && res.f.d(x, y) > 0.6 && L.get(x, y) !== INK });
    // the upper teeth along the bottom of the face
    stamp(L, ['tntnt', 'nnnnn'], pal, at([0.4, 1.7]), [0, 0], { only: on });
    despeckle(L, { keep });
  });
  // the snap: the teeth's arc swept ahead of the face on the bite (light, so it carries no ink line)
  if (p.snap) { const a = at([5.6, -1.6]), b = at([7.2, 1.0]), c = at([5.8, 3.4]); trace(F.img, [a, b, c], B[5]); trace(F.img, [[a[0] + 1, a[1]], [b[0] + 1, b[1]], [c[0] + 1, c[1]]], B[4]); }
  done(F);
  if (p.cr) { cracks(F, ...at([0, -1]), 4, 6, B[0], 9); if (p.cr > 1) shatterOnFloor(F, ...at([0, 0]), 4, p.cr * 2, p.cr * 2, 9); }
  return F;
}
// shatter() with the pieces coming to rest on the floor (the frame's floor row, F.oy): none sinks under it
function shatterOnFloor(F, cx, cy, n, spread, drop, seed = 1) {
  const src = F.img, out = new Img(src.w, src.h), a0 = hash(seed, 9) * 6.28, pieces = new Map();
  for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) { const c = src.d[y * src.w + x]; if (!(c >>> 24)) continue; const i = Math.floor(((((Math.atan2(y - cy, x - cx) - a0) / 6.283) % 1) + 1) % 1 * n); if (!pieces.has(i)) pieces.set(i, []); pieces.get(i).push([x, y, c]); }
  for (const [i, px] of pieces) {
    const am = a0 + ((i + 0.5) / n) * 6.283, k = 0.6 + hash(i, seed) * 0.8; let low = 0; for (const q of px) low = Math.max(low, q[1]);
    const dx = Math.round(Math.cos(am) * spread * k), dy = Math.min(Math.round(Math.sin(am) * spread * k * 0.6 + drop * (0.6 + hash(i, seed + 3) * 0.8)), F.oy - low);
    for (const [x, y, c] of px) out.px(x + dx, y + dy, c);
  }
  F.img = out; return F;
}
const R0h = (q) => [Math.round(q[0]), Math.round(q[1])];

// ------------------------------------------------------------------------------------------------ Plague Beak
// a plague doctor's head: a black leather hood, a brimmed hat, round red glass eyes and a long waxed beak. Drawn by its
// heading u (it aims and dives beak first); its crown stays up whichever way it points. p.glint, p.streak, p.hatOff
function beak(p) {
  const F = new Frame(56, 56, 28, 40), T = (q) => F.P(q), u = p.u || [1, 0], up = u[0] >= 0 ? [u[1], -u[0]] : [-u[1], u[0]], c = T([0, -12]), LE = HERO.leather, EB = FD.ebony, PA = FD.parch;
  if (p.streak) F.part((L) => { for (const s of [-3, 0, 3]) { const a = add(add(c, u, -9), up, s), b = add(a, u, -10 + Math.abs(s)); L.line(rnd(a[0]), rnd(a[1]), rnd(b[0]), rnd(b[1]), FD.ghost[3]); } });
  F.part((L) => {
    ball(L, c[0] - u[0] * 0.5, c[1] - u[1] * 0.5, 6.6, 6.6, EB, { lo: 1 });
    const b0 = add(add(c, u, 4), up, -0.6), b1 = add(add(c, u, 11), up, -1.6), b2 = add(add(c, u, 17), up, -3.4);
    ribbon(L, [b0, b1, b2], [6.4, 3.6, 0.8], (s, uu, x, y, nx, ny) => tone(PA, lit(s, nx, ny) * 0.9 + 0.08, ((uu | 0) % 4 === 3) ? -1 : 0));
    const e = add(add(c, u, 2.6), up, 1.6); ball(L, e[0], e[1], 2.2, 2.2, FD.gaze, { lo: 1, hi: 4 }); dot(L, add(e, up, 0.8), p.glint ? PO[5] : GZ[4]);
    L.ellipse(e[0], e[1], 2.8, 2.8, (x, y, a, b) => (a * a + b * b > 0.62 ? LE[3] : 0));
    if (!p.hatOff) { const h = add(c, up, 5.2); ribbon(L, [add(h, u, -9), add(h, u, 9)], [2.2, 2.2], (s) => (s * (up[1] < 0 ? 1 : -1) < 0 ? EB[3] : EB[1]), { flat: true }); const hc = add(h, up, 3.4); ribbon(L, [add(add(hc, u, -4.6), up, -3), add(add(hc, u, -4), up, 1.6), add(add(hc, u, 4), up, 1.6), add(add(hc, u, 4.6), up, -3)], [1, 6, 6, 1], () => EB[2]); }
  }, { sep: INK, sepAll: true });
  done(F); if (p.fade) dissolve(F.img, p.fade, 2, 3); return F;
}

// ------------------------------------------------------------------------------------------------ Janus
// the god of doors: one head, two faces, back to back: a fire face (front, the way it faces) with flames for hair and
// an ice face (back) with a beard of icicles. yaw turns the head (0: fire face to the front; 90: fire face to you).
// p.mF / p.mB open the fire / ice mouth
// the icicles off the ice face's jaw: the near ones over the head, the far ones (still hanging below the chin as it turns
// away) behind it, so they never wink out mid-turn
function icicles(L, face, base, near) { for (let i = -2; i <= 2; i++) { const b = face(base + i * 0.24, 0.72); if ((b.z >= 0) !== near) continue; ribbon(L, [b.q, add(b.q, [0, 4 + (i & 1) * 3 + (2 - Math.abs(i))])], [2, 0.6], (s) => (s > 0 ? (near ? IC[6] : IC[4]) : (near ? IC[4] : IC[3])), { flat: true }); } }
function janus(p) {
  const F = new Frame(60, 56, 30, 48), T = (q) => F.P(q), c = [0, -16], r = 7.6, yw = ((p.yaw || 0) * Math.PI) / 180, k = p.k || 0, FS = FD.skinR;
  const face = (az, el = 0, out = 0) => { const x = Math.cos(az) * Math.cos(el), z = Math.sin(az) * Math.cos(el); return { q: T([c[0] + x * (r + out), c[1] + Math.sin(el) * r]), z }; };
  F.part((L) => { // the flames of the fire face's hair rise from its side of the crown; icicles hang from the ice face's jaw
    icicles(L, face, yw + Math.PI, false);
    for (let i = 0; i < 4; i++) { const f = face(yw + (0.5 + i * 0.45) * (Math.PI / 2) * -1 + Math.PI * 0.15, -1.05); tongue(L, f.q, unit([0, 0], [Math.cos(yw) * 0.4 - (i - 1.5) * 0.15, -1]), 8 + (i & 1) * 3, 5, k + i * 0.3); }
  });
  F.part((L) => {
    L.ellipse(...T(c), r, r + 0.6, (x, y, uu, vv) => { const w = Math.sqrt(Math.max(0, 1 - uu * uu - vv * vv)), az = Math.atan2(w, uu); const fire = Math.cos(az - yw) > 0; const R = fire ? FS : IC; const d = uu * LIGHT[0] + vv * LIGHT[1] + w * LIGHT[2]; return tone(R, (d + 0.25) / 1.15); });
    for (const [base, R, mo, ice] of [[yw, FS, p.mF, 0], [yw + Math.PI, IC, p.mB, 1]]) {
      if (ice) icicles(L, face, base, true);
      const nose = face(base, 0.05, 1.4); if (nose.z < -0.15) continue;
      for (const s of [-0.42, 0.42]) { const e = face(base + s, -0.22); if (e.z > 0.05) { L.rect(rnd(e.q[0] - 1), rnd(e.q[1]), 2, 1, ice ? IC[6] : FL[4]); dot(L, [e.q[0], e.q[1] - 1], R[1], 2, 1); } }
      ball(L, nose.q[0], nose.q[1], 1.3, 1.6, R, { lo: 2 });
      const m = face(base, 0.42, 0.2); if (mo) L.ellipse(m.q[0], m.q[1], 1.6, 1 + mo, () => INK); else L.rect(rnd(m.q[0] - 1), rnd(m.q[1]), 3, 1, R[1]);
    }
    const n0 = T([c[0] - 2.4, c[1] + r - 0.4]); L.rect(rnd(n0[0]), rnd(n0[1]), 6, 3, GO[2]); L.rect(rnd(n0[0]), rnd(n0[1]), 6, 1, GO[4]);   // a gilt collar under the neck
  }, { sep: INK, sepAll: true });
  done(F); if (p.cr) cracks(F, ...T(c), 4, 8, INK, 13); if (p.split) shatter(F, ...T(c), 2, p.split, p.split * 1.6, 13);
  return F;
}

// ------------------------------------------------------------------------------------------------ the Gaze
// a bald, grey cyclops's head with one great eye, its mouth sewn shut. p.open (0 shut .. 1 wide), p.look (iris x),
// p.blaze (the beam in the eye), p.burst (death)
function gaze(p) {
  const F = new Frame(60, 56, 30, 48), T = (q) => F.P(q), c = [0, -16], R = ZOMBIE.fleshB, o = p.open ?? 0.7;
  F.part((L) => { const n = T([-1, -6]); for (const [dx, ln] of [[-2, 6], [0.5, 8], [2.6, 5]]) ribbon(L, [add(n, [dx, 0]), add(n, [dx - 1, ln * 0.6]), add(n, [dx, ln])], [2.2, 1.6, 0.6], (s) => (s > 0.2 ? GZ[2] : GZ[1])); });
  F.part((L) => {
    ball(L, ...T(c), 8.4, 8.8, R); ribbon(L, [T([2, -22]), T([7.4, -20]), T([8.6, -17])], [3.4, 3.6, 2.4], (s, u, x, y, nx, ny) => tone(R, lit(s, nx, ny) * 0.8 + 0.1));   // the brow ridge
    const e = T([4.6, -15.4]); ball(L, e[0], e[1], 4.2, 4.2, p.burst ? GZ : PO, { lo: 2 });
    if (!p.burst) { const ix = e[0] + 1 + (p.look || 0) * 1.4; ball(L, ix, e[1], 2.4, 2.6, GZ, { lo: p.blaze ? 3 : 1, hi: 5 }); dot(L, [ix, e[1]], p.blaze ? PO[5] : INK, p.blaze ? 2 : 1, p.blaze ? 2 : 1); }
    const lid = (1 - o) * 8.4; if (lid > 0.2) L.ellipse(e[0], e[1] - 4.4 + lid / 2, 4.6, lid / 2 + 0.3, (x, y, uu, vv) => (vv > 0.5 ? R[1] : R[3]));
    if (lid > 0.2 || true) { const lo = (1 - o) * 3; L.ellipse(e[0], e[1] + 4.4 - lo / 2, 4.4, lo / 2 + 0.8, (x, y, uu, vv) => (vv < -0.4 ? R[1] : R[2])); }
    const m = T([6.6, -9.2]); L.rect(rnd(m[0] - 2), rnd(m[1]), 4, 1, R[0]); for (let i = 0; i < 3; i++) L.vline(rnd(m[0] - 2 + i * 1.6), rnd(m[1] - 1), rnd(m[1] + 1), FD.parch[3]);
    dot(L, T([-2.4, -16]), R[1], 2, 3);
  }, { sep: INK, sepAll: true });
  done(F); if (p.burst) dissolve(F.img, p.burst, 2, 8); return F;
}

// ------------------------------------------------------------------------------------------------ Cherub
// a plaster cherub's head off a chapel arch, come alive: round rosy cheeks, gilt curls, little wings under its chin.
// p.wa (the wings' beat, degrees: + up), p.tuck (wings swept back), p.o (mouth: 0 smile, 1 'O'), p.stone, p.split
function cherub(p) {
  const F = new Frame(64, 52, 32, 44), T = (q) => F.P(q), c = [0, -16], S = p.stone ? MB : FD.rosy, G = p.stone ? MB : GO, W = p.stone ? MB : PO, wa = p.wa ?? 20;
  const wing = (L, far) => {
    const root = T([far ? 1 : -2, -9]), a = far ? 180 + wa * 0.8 - (p.tuck ? 30 : 0) : 180 - wa + (p.tuck ? 30 : 0), sx = far ? 1 : -1, u0 = p.tuck ? unit([0, 0], [-1, far ? 0.25 : 0.05]) : unit([0, 0], [Math.cos((a * Math.PI) / 180) * sx * -1 - 0.4, -Math.sin((wa * Math.PI) / 180) * 0.9]);
    const R = far ? W.map((_, i) => W[Math.max(0, i - 1)]) : W;
    for (let f = 0; f < 4; f++) { const fu = unit([0, 0], add(u0, perp(u0), (f - 1.5) * 0.28 * (p.tuck ? 0.5 : 1))); ribbon(L, [root, add(root, fu, 6), add(root, fu, 11 - Math.abs(f - 1) * 1.5)], [4.4, 3.4, 1.2], (s) => R[s > 0.1 ? 4 : s < -0.5 ? 2 : 3]); }
  };
  F.part((L) => wing(L, true), { sep: INK });
  F.part((L) => {
    ball(L, ...T(c), 6.8, 6.6, S, { lo: 1 }); ball(L, ...T([3.4, -13.4]), 3.2, 2.8, S, { lo: 2 });                     // the head, a plump cheek
    for (const [x, y, r0] of [[-4.6, -21], [-1, -22.6], [2.6, -21.8], [-6.4, -17.4], [-5.6, -13.6]]) ball(L, ...T([x, y]), r0 === undefined ? 2.4 : 2.4, 2.2, G, { lo: 1 });   // gilt curls
    if (!p.stone) dot(L, T([3.6, -13]), FD.rosy[4], 2, 1);
    L.line(rnd(T([3, -17.2])[0]), rnd(T([3, -17.2])[1]), rnd(T([5, -17.2])[0]), rnd(T([5, -17.2])[1]), p.stone ? MB[2] : INK);   // a shut, happy eye
    dot(L, T([6.6, -15.6]), S[4]); const m = T([5.4, -12]); if (p.o) L.ellipse(m[0], m[1], 1.2, 1.4, () => (p.stone ? MB[1] : INK)); else dot(L, m, S[1], 2, 1);
  }, { sep: INK, sepAll: true });
  F.part((L) => wing(L, false), { sep: INK });
  done(F); if (p.cr) cracks(F, ...T(c), 4, 9, MB[1], 15); if (p.split) shatter(F, ...T(c), 4, p.split, p.split * 1.8, 15);
  return F;
}

// ------------------------------------------------------------------------------------------------ the Dead King's Head
// a gaunt grey king's head, a long white beard that sways under it, a heavy gold crown he throws; p.tilt (deg, + back),
// p.crown (on), p.sway (beard), p.jaw
function king(p) {
  const F = new Frame(60, 60, 30, 52), T = (q) => F.P(q), c = [0, -22], tl = p.tilt || 0, P = (q) => T(R2(add(c, q), c, -tl)), S = ZOMBIE.fleshB, PA = FD.parch, sw = p.sway || 0;
  F.part((L) => { // the beard: locks from the jaw and chin, forking at their ends, swaying under him
    for (const [x0, y0, ln, w0, ph] of [[-1.6, 4, 12, 5, 0], [1.6, 5.6, 17, 5.4, 1], [4.4, 5, 13, 4, 2]]) { const a = P([x0, y0]), wv = (t) => Math.sin(t * 3 + ph) * 1.4 + sw * t * 1.2;
      ribbon(L, [a, add(a, [-1 + wv(0.3), ln * 0.35]), add(a, [-2 + wv(0.7), ln * 0.7]), add(a, [-3.4 + wv(1), ln])], [w0, w0 * 0.9, w0 * 0.6, 1], (s, u, x, y, nx, ny) => tone(PO, lit(s, nx, ny) * 0.8 + 0.15, Math.abs(s) > 0.55 && s > 0 ? -1 : 0)); }
  }, { sep: INK });
  F.part((L) => {
    ball(L, ...P([-0.4, 0]), 6.6, 7.6, S); ribbon(L, [P([2, -2]), P([5, 1.6]), P([4, 5.6])], [6, 6, 4], (s, u, x, y, nx, ny) => tone(S, lit(s, nx, ny) * 0.8 + 0.05));
    dot(L, P([3.6, 2]), S[1], 2, 2);                                                                                      // the sunken cheek
    L.ellipse(...P([3, -2.2]), 1.8, 1.4, () => INK); dot(L, P([3.4, -2.2]), GO[4]); dot(L, P([6.4, -0.6]), S[3], 1, 2);   // the eye's pin of light, the nose
    const j = p.jaw || 0; L.rect(rnd(P([3.6, 4.4])[0]), rnd(P([3.6, 4.4])[1]), 3, 1 + j, j ? INK : S[1]);
    ribbon(L, [P([1, 3]), P([4.6, 3.6]), P([6, 5])], [1.6, 2, 1.2], () => PA[4]);                                       // moustache
    if (p.crown) {
      const b0 = P([-6.6, -5.4]), b1 = P([5.6, -5.4]), up = rot([0, -1], -tl); ribbon(L, [b0, b1], [3.4, 3.4], (s) => (s < -0.2 ? GO[4] : s > 0.5 ? GO[1] : GO[3]), { flat: true });
      for (let i = 0; i < 5; i++) { const b = add(b0, sub2(b1, b0), (i + 0.5) / 5), tip = add(b, up, 5 + (i & 1) * -1.4); ribbon(L, [add(b, up, 1), tip], [3, 0.6], (s) => (s < 0 ? GO[5] : GO[2]), { flat: true }); dot(L, add(tip, up, -0.4), GO[5]); }
      dot(L, add(add(b0, sub2(b1, b0), 0.5), up, 0), GZ[3], 2, 1); dot(L, add(add(b0, sub2(b1, b0), 0.2), up, 0), SO[4], 1, 1);
    } else { dot(L, P([-2, -7]), S[4], 3, 1); }
  }, { sep: INK, sepAll: true });
  done(F); if (p.fade) dissolve(F.img, p.fade, 2, 17); return F;
}
const sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]];
// the crown on its own, spinning in its own plane like a wheel (a: degrees)
function crownSpin(L, c, a) {
  const R0 = 5.4; L.ellipse(c[0], c[1], R0 + 0.8, R0 + 0.8, (x, y, uu, vv) => { const d = uu * uu + vv * vv; return d < 0.5 ? 0 : (uu * LIGHT[0] + vv * LIGHT[1] < 0 ? GO[4] : GO[2]); });
  for (let i = 0; i < 5; i++) { const u = rot([0, -1], a + i * 72), b = add(c, u, R0 + 0.4); ribbon(L, [b, add(b, u, 4)], [2.6, 0.6], (s) => (s < 0 ? GO[5] : GO[2]), { flat: true }); }
  dot(L, add(c, rot([0, -1], a + 36), R0), GZ[3]); dot(L, add(c, rot([0, -1], a + 216), R0), SO[4]);
}

// ------------------------------------------------------------------------------------------------ Marble Bust
// a noble's bust on its socle that knocks itself over and rolls at you. p.a turns the whole bust about its middle
// (the roll; drawn from its shapes at that angle), p.glare (eyes lit), p.cr / p.split (death)
function bust(p) {
  const F = new Frame(64, 64, 32, 56), T = (q) => F.P(q), a = p.a || 0, piv = [0, -14 - (p.lift || 0)], up = !a, P = (q) => T(R2([q[0], q[1] - (p.lift || 0)], piv, a)), M = MB;
  F.part((L) => {
    L.poly([P([-7.5, 0]), P([7.5, 0]), P([6, -3]), P([4.4, -6]), P([-4.4, -6]), P([-6, -3])], (x, y) => { const q = [x - T(piv)[0], y - T(piv)[1]], r = rot(q, -a); return r[1] > -14 + 0.5 - 3 + 1.5 ? M[3] : M[5]; });   // the socle
    L.poly([P([-11, -8]), P([-9, -13]), P([-4, -15.4]), P([4.4, -15.4]), P([9.4, -13]), P([11, -8]), P([7, -6]), P([-7, -6])], (x, y) => { const q = rot([x - T(piv)[0], y - T(piv)[1]], -a); return q[1] < -0.6 ? M[6] : q[1] < 4 ? (q[0] > 3 ? M[5] : M[4]) : M[3]; });   // the chest
    ribbon(L, [P([0.4, -14]), P([1.2, -18.6])], [6, 5.4], (s, u, x, y, nx, ny) => tone(M, lit(s, nx, ny) * 0.8 + 0.1));
    ball(L, ...P([1.4, -23]), 5.8, 6, M, { lo: 2 });
    ribbon(L, [P([4, -24.4]), P([6.6, -22]), P([5.4, -19])], [5, 5, 3], (s, u, x, y, nx, ny) => tone(M, lit(s, nx, ny) * 0.85 + 0.15));
    dot(L, P([7.4, -22.4]), M[6], 1, 2); dot(L, P([6.4, -19.6]), M[2], 2, 1);                                           // nose, lips
    const e = P([4.4, -24]); dot(L, [e[0] - 0.5, e[1] - 1.2], M[3], 3, 1); if (p.glare) { dot(L, e, GZ[4], 2, 1); dot(L, [e[0] + 1, e[1]], GZ[5]); } else dot(L, e, M[1], 2, 1);
    ribbon(L, [P([-4.6, -21]), P([-4, -27]), P([0.4, -29.2]), P([4.6, -27.6])], [3.4, 4, 3.4, 2], (s, u, x, y, nx, ny) => tone(M, lit(s, nx, ny) * 0.7 + 0.15, ((u | 0) % 3 === 2) ? -1 : 0));   // the cap of curls
    for (const [x, y] of [[-4.6, -25], [-1.6, -28.4], [-4.4, -21.4]]) dot(L, P([x, y]), M[6], 1, 1);
    // A broken laurel, ringlets and a brooch revolve about the original pivot.
    for(let i=0;i<5;i++){
      const x=-5+i*2,y=-26-Math.sin(i*.8)*2;
      bar(L,P([x,y]),P([x-1,y-3]),2.1,GO,3);
      dot(L,P([x-1,y-3]),GO[4]);
    }
    for(const [x,y] of [[-5,-24],[-6,-21],[-5,-18],[-3,-20]]){
      ball(L,...P([x,y]),2.3,2.4,M,{lo:2});
      dot(L,P([x,y]),M[2],2,1);
    }
    bar(L,P([1,-25]),P([6,-26]),1.4,M,3);
    bar(L,P([2,-22]),P([4,-21]),1.3,M,3);
    for(let i=0;i<3;i++){
      const q=[P([-9+i,-13+i*2]),P([-2,-9+i]),P([7,-14+i*2])];
      ribbon(L,q,[2,2,1],s=>M[s<0?5:2]);
    }
    ball(L,...P([-6,-11]),2.7,2.7,GO);
    dot(L,P([-6,-11]),GZ[4],2,2);
    bar(L,P([-5,-3]),P([5,-3]),1.6,M,2);
  }, { sep: INK, sepAll: true });
  done(F); if (p.cr) cracks(F, ...P([0, -16]), 5, 6 + p.cr * 5, M[1], 19); if (p.split) shatter(F, ...P([0, -14]), 6, p.split, p.split * 1.4, 19);
  return F;
}

// ------------------------------------------------------------------------------------------------ the kinds
const KINDS = {
  gorgon: { name: "Gorgon's Head", draw: gorgon, anims() {
    const A = {}, w = (n, d, x = {}) => [0, 1, 2, 3].slice(0, n).map((i) => kf(d, { k: i / n, ...x }));
    A.idle = { loop: true, frames: w(4, 6) }; A.walk = { loop: true, frames: w(4, 4) };
    // the snakes rear forward and the mouth opens on its fangs (the tell); the venom flies
    A.hiss = { fire: 3, at: [10, -10], frames: [kf(5, { k: 0.1, hiss: 0.4 }), kf(8, { k: 0.2, hiss: 0.8 }), kf(6, { k: 0.3, hiss: 1 }), kf(3, { k: 0.4, hiss: 1 }), kf(8, { k: 0.6, hiss: 0.5 })] };
    A.hurt = { frames: [kf(3, { k: 0.5, hiss: 0.6 }), kf(5, { k: 0.7 })] };
    A.death = { blink: 20, frames: [kf(4, { k: 0.5, hiss: 0.7 }), kf(5, { k: 0.5, hiss: 0.7, stone: 1 }), kf(6, { k: 0.5, hiss: 0.7, stone: 1, cr: 1 }), kf(24, { k: 0.5, hiss: 0.7, stone: 1, cr: 2 })] };
    return A; } },
  emberskull: { name: 'Burning Skull', draw: emberskull, anims() {
    const A = {}; A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(4, { k: i / 4 })) }; A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(3, { k: i / 4, jaw: i & 1 })) };
    // it hangs back and blazes up, jaw dropping (the tell), then comes in a straight rush, the flames streaming
    A.flare = { frames: [kf(4, { k: 0, big: 1, jaw: 0.5 }), kf(4, { k: 0.33, big: 1, jaw: 1 }), kf(4, { k: 0.66, big: 1, jaw: 1 }), kf(4, { k: 0.9, big: 1, jaw: 1 })] };
    A.dash = { loop: true, frames: [kf(3, { k: 0, dash: 1, jaw: 1 }), kf(3, { k: 0.5, dash: 1, jaw: 1 })] };
    A.hurt = { frames: [kf(3, { k: 0.2, jaw: 1 }), kf(5, { k: 0.6 })] };
    A.death = { blink: 24, frames: [kf(4, { k: 0.1, big: 1, jaw: 1 }), kf(4, { k: 0.5, jaw: 1 }), kf(30, { out: 1, jaw: 1 })] };
    return A; } },
  wailmask: { name: 'Weeping Mask', draw: mask, anims() {
    const A = {}; A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(8, { w: Math.sin(i * 1.57) * 2 })) }; A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(5, { w: Math.sin(i * 1.57) * 3 })) };
    // its eyes fill, the mouth opens on a wail (the tell), and the tears of blood fall
    A.weep = { fire: 3, at: [1, -8], frames: [kf(6, { well: 1 }), kf(10, { well: 2, wail: 1 }), kf(6, { well: 3, wail: 1, w: 2 }), kf(4, { well: 4, wail: 1, w: -2 }), kf(10, { well: 2, wail: 1 }), kf(6, { well: 1 })] };
    // struck, it turns to the laughing face
    A.hurt = { frames: [kf(3, { laugh: 1, w: 2 }), kf(8, { laugh: 1, w: -2 }), kf(3, {})] };
    A.death = { blink: 20, frames: [kf(4, { laugh: 1 }), kf(6, { cr: 1, wail: 1 }), kf(4, { cr: 1, wail: 1, split: 2 }), kf(5, { cr: 1, wail: 1, split: 5 }), kf(24, { cr: 1, wail: 1, split: 8 })] };
    return A; } },
  bellhead: { name: 'Bell-Head', draw: bell, anims() {
    const A = {}; A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(10, { sw: Math.sin(i * 1.57) * 5, cl: -Math.sin(i * 1.57) * 4 })) }; A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(7, { sw: -6 + Math.sin(i * 1.57) * 4, cl: 6 })) };
    // it swings far back, eyes kindling (the tell), and swings through: the clapper strikes and the toll goes out
    A.toll = { fire: 3, frames: [kf(6, { sw: -14, cl: 10, lit0: 1 }), kf(14, { sw: -26, cl: 18, lit0: 1 }), kf(3, { sw: 8, cl: 10, lit0: 1, toll: 1 }), kf(4, { sw: 24, cl: -12, lit0: 1, toll: 2 }), kf(6, { sw: 14, cl: -20, toll: 2 }), kf(6, { sw: -8, cl: 6, toll: 1 }), kf(6, { sw: 4, cl: -2 })] };
    A.hurt = { frames: [kf(3, { sw: 16, cl: -14, toll: 1 }), kf(5, { sw: -10, cl: 10 }), kf(4, { sw: 4 })] };
    A.death = { blink: 24, frames: [kf(4, { sw: 18, cl: -16, toll: 2 }), kf(6, { sw: -10, cr: 1, toll: 2 }), kf(6, { sw: -4, cr: 2, toll: 2 }), kf(4, { cr: 2, split: 3 }), kf(28, { cr: 2, split: 7 })] };
    return A; } },
  spithead: { name: 'Bloated Head', draw: bloated, anims() {
    // it bobs; the wet hair and the hanging vein trail the bob by a frame
    const bobs = [0, 1, 0, -1], float = (i) => ({ bob: bobs[i], lag: [0, bobs[(i + 3) % 4] - bobs[i]] });
    const A = {}; A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(9, float(i))) }; A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, float(i))) };
    // the cheeks fill and fill as the head tips back (the tell), then it snaps forward, the mouth bursts open and out it
    // comes, the hair flung after it
    A.spit = { fire: 3, at: [11, -15], frames: [kf(6, { puff: 0.8, tb: 6 }), kf(8, { puff: 1.6, tb: 12, lag: [1, 1] }), kf(8, { puff: 2.2, bob: -1, tb: 16, lag: [1, 0] }), kf(3, { gape: 2, tb: -10, lag: [-2, -2] }), kf(8, { gape: 1.4, tb: -4, lag: [-1, -1] }), kf(6, float(0))] };
    A.hurt = { frames: [kf(3, { gape: 1, bob: 1, tb: 10, lag: [1, -1] }), kf(6, float(3)), kf(3, float(0))] };
    // the blow lands, it swells past bearing and bursts
    A.death = { blink: 20, frames: [kf(5, { gape: 1, bob: 1, tb: 10, lag: [1, -1] }), kf(5, { swell: 2, gape: 2 }), kf(3, { swell: 2, burst: 4 }), kf(4, { swell: 2, burst: 9 }), kf(20, { swell: 2, burst: 13 })] };
    return A; } },
  chatterskull: { name: 'Chattering Skull', draw: chatter, anims() {
    const A = {}; A.idle = { loop: true, frames: [kf(6, { jaw: 0 }), kf(3, { jaw: 0.6 }), kf(4, { jaw: 0 }), kf(3, { jaw: 0.8 })] };
    // a hop: down on its jaw, up nose first, through the air, down
    A.walk = { loop: true, frames: [kf(4, { tilt: -10, jaw: 0 }), kf(3, { tilt: 14, jaw: 0.4, lift: 3 }), kf(4, { tilt: 6, jaw: 0.8, lift: 6 }), kf(4, { tilt: -6, jaw: 0.3, lift: 3 })] };
    // it rocks back gaping (the tell) and springs at your hand, jaw snapping shut: on the two biting frames it is flung
    // out ahead of its own spot, the face reaching the blow's box, and comes back to it as it lands
    A.leap = { hit: [3, 4], box: [0, -22, 14, 18], frames: [kf(5, { tilt: 18, jaw: 1 }), kf(8, { tilt: 24, jaw: 1.2 }), kf(4, { tilt: -12, jaw: 0, lift: 2 }), kf(4, { tilt: 30, jaw: 1.4, lift: 8, fwd: 5 }), kf(4, { tilt: 10, jaw: 0, lift: 10, fwd: 5, snap: 1 }), kf(6, { tilt: -10, jaw: 0.2, lift: 4, fwd: 2 }), kf(5, { tilt: 0 })] };
    A.hurt = { frames: [kf(3, { tilt: 30, jaw: 1 }), kf(6, { tilt: -6 })] };
    // jump (the core's hops and drops): down on its jaw, up nose first gaping, nose down for the floor; land: a clack
    A.jump = { frames: [kf(6, { tilt: 20, jaw: 1 }), kf(6, { tilt: 26, jaw: 1.2, lift: 8 }), kf(6, { tilt: -12, jaw: 0.5, lift: 4 })] };
    A.land = { frames: [kf(4, { tilt: -16, jaw: 0 }), kf(6, { tilt: 4, jaw: 0.6 })] };
    A.death = { blink: 24, frames: [kf(4, { tilt: 30, jaw: 1.4, lift: 2 }), kf(5, { tilt: -20, jaw: 0.4, cr: 1 }), kf(4, { tilt: -20, cr: 2 }), kf(28, { tilt: -20, cr: 3 })] };
    return A; } },
  plaguebeak: { name: 'Plague Beak', draw: beak, anims() {
    const A = {}, H = (i, x = {}) => ({ u: [Math.cos((i / 8) * Math.PI * 2), Math.sin((i / 8) * Math.PI * 2)], ...x });
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(8, { u: unit([0, 0], [1, Math.sin(i * 1.57) * 0.12]), glint: i === 1 })) };
    A.walk = { loop: true, frames: [0, 1].map((i) => kf(6, { u: unit([0, 0], [1, 0.12 - i * 0.24]) })) };
    // aim: the beak swings round to point at you, the glass eyes glint (one frame per eighth of a turn); dive: beak first
    A.aim = { angles: 8, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => kf(4, H(i, { glint: 1 }))) };
    A.dive = { angles: 8, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => kf(4, H(i, { streak: 1 }))) };
    A.hurt = { frames: [kf(3, { u: unit([0, 0], [1, -0.6]) }), kf(6, { u: [1, 0] })] };
    A.death = { blink: 24, frames: [kf(4, { u: unit([0, 0], [1, -0.7]), hatOff: 1 }), kf(5, { u: unit([0, 0], [1, 0.5]), hatOff: 1 }), kf(5, { u: unit([0, 0], [0.3, 1]), hatOff: 1, fade: 0.3 }), kf(24, { u: unit([0, 0], [0.3, 1]), hatOff: 1, fade: 0.6 })] };
    return A; } },
  janus: { name: 'Janus Head', draw: janus, anims() {
    const A = {}; A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { k: i / 4 })) }; A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(4, { k: i / 4 })) };
    // the face toward you draws breath (the tell) and lets it go: fire from the front, frost from the back
    A.breathF = { fire: 3, at: [10, -12], frames: [kf(5, { k: 0, mF: 1 }), kf(8, { k: 0.25, mF: 1.6 }), kf(4, { k: 0.5, mF: 0.4 }), kf(16, { k: 0.75, mF: 2.4 }), kf(6, { k: 0 })] };
    A.breathI = { fire: 3, at: [-10, -12], frames: [kf(5, { k: 0, mB: 1 }), kf(8, { k: 0.25, mB: 1.6 }), kf(4, { k: 0.5, mB: 0.4 }), kf(16, { k: 0.75, mB: 2.4 }), kf(6, { k: 0 })] };
    // it turns about, the other face coming round (the game turns it about at the end)
    A.turn = { frames: [30, 60, 90, 120, 150].map((y, i) => kf(4, { yaw: y, k: i / 5 })) };
    A.hurt = { frames: [kf(3, { yaw: 15, mF: 1, mB: 1 }), kf(6, { yaw: -10 }), kf(3, {})] };
    A.death = { blink: 24, frames: [kf(4, { yaw: 40, mF: 2, mB: 2 }), kf(5, { yaw: 90, mF: 2, cr: 1 }), kf(4, { yaw: 90, mF: 2, cr: 1, split: 3 }), kf(28, { yaw: 90, mF: 2, cr: 1, split: 7 })] };
    return A; } },
  gazehead: { name: 'Cyclops Head', draw: gaze, anims() {
    const A = {}; A.idle = { loop: true, frames: [kf(20, { look: 0 }), kf(10, { look: -1 }), kf(3, { open: 0.1 }), kf(16, { look: 0.6 })] }; A.walk = { loop: true, frames: [kf(8, { look: 0.8 }), kf(8, { look: 0.4 })] };
    // the eye opens wide and wider and its iris kindles (the tell; the game draws the sight line); then the beam
    A.stare = { frames: [kf(8, { open: 0.9, look: 1 }), kf(10, { open: 1, look: 1 }), kf(10, { open: 1, look: 1, blaze: 1 })] };
    A.beam = { loop: true, frames: [kf(2, { open: 1, look: 1, blaze: 1 }), kf(2, { open: 0.95, look: 1, blaze: 1 })] };
    A.shut = { frames: [kf(4, { open: 0.4 }), kf(30, { open: 0 }), kf(6, { open: 0.4 })] };
    A.hurt = { frames: [kf(3, { open: 0 }), kf(8, { open: 0.2 })] };
    A.death = { blink: 20, frames: [kf(4, { open: 1, look: -1 }), kf(5, { open: 1, burst: 0.01 }), kf(5, { open: 1, burst: 0.4 }), kf(20, { open: 1, burst: 0.7 })] };
    return A; } },
  putto: { name: 'Gilded Putto', draw: cherub, anims() {
    const A = {}, beat = [44, 14, -16, 14]; A.idle = { loop: true, frames: beat.map((wa) => kf(4, { wa })) }; A.walk = { loop: true, frames: beat.map((wa) => kf(3, { wa })) };
    // it climbs, wings wide, and giggles (the tell), then folds its wings and swoops
    A.rear = { frames: [kf(6, { wa: 50, o: 1 }), kf(6, { wa: -10, o: 1 }), kf(6, { wa: 56, o: 1 }), kf(4, { wa: 30, o: 1 })] };
    A.swoop = { loop: true, frames: [kf(4, { tuck: 1, o: 1 }), kf(4, { tuck: 1, o: 0 })] };
    A.hurt = { frames: [kf(3, { wa: -20, o: 1 }), kf(6, { wa: 40 })] };
    A.death = { blink: 22, frames: [kf(4, { wa: -20, o: 1 }), kf(5, { wa: 0, o: 1, stone: 1 }), kf(5, { wa: 0, o: 1, stone: 1, cr: 1 }), kf(4, { wa: 0, o: 1, stone: 1, cr: 1, split: 4 }), kf(24, { wa: 0, o: 1, stone: 1, cr: 1, split: 9 })] };
    return A; } },
  crownhead: { name: "Dead King's Head", draw: king, anims() {
    const A = {}; A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(9, { crown: 1, sway: Math.sin(i * 1.57) * 2 })) }; A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { crown: 1, sway: 2 + Math.sin(i * 1.57) * 2, tilt: -4 })) };
    // the head tips back (the tell) and nods hard: the crown flies spinning, and comes round again
    A.throw = { fire: 3, at: [2, -32], frames: [kf(6, { crown: 1, tilt: 12, sway: -1 }), kf(12, { crown: 1, tilt: 22, sway: -2, jaw: 1 }), kf(3, { crown: 1, tilt: 4, sway: 1, jaw: 1 }), kf(4, { tilt: -18, sway: 3, jaw: 1 }), kf(8, { tilt: -6, sway: 2 })] };
    A.bare = { loop: true, frames: [0, 1].map((i) => kf(10, { sway: Math.sin(i * 3.14) * 2, jaw: i })) };
    A.catch = { frames: [kf(3, { crown: 1, tilt: -10, sway: 2 }), kf(8, { crown: 1, tilt: 4 }), kf(4, { crown: 1 })] };
    A.hurt = { frames: [kf(3, { crown: 1, tilt: 16, jaw: 1 }), kf(6, { crown: 1, tilt: -4 })] };
    A.hurtB = { frames: [kf(3, { tilt: 16, jaw: 1 }), kf(6, { tilt: -4 })] };
    A.death = { blink: 24, frames: [kf(4, { tilt: 20, jaw: 1, sway: -3 }), kf(5, { tilt: 30, jaw: 1, sway: -4, fade: 0.2 }), kf(5, { tilt: 40, jaw: 1, sway: -4, fade: 0.45 }), kf(24, { tilt: 50, jaw: 1, sway: -5, fade: 0.7 })] };
    return A; } },
  rollingbust: { name: 'Marble Bust', draw: bust, anims() {
    const A = {}; A.idle = { loop: true, frames: [kf(30, {}), kf(6, { glare: 1 })] };
    // it shuffles: a little rock forward onto the front of its socle and down
    A.walk = { loop: true, frames: [kf(5, { a: 6, lift: 1 }, { adv: 4 }), kf(4, { a: 0 }), kf(5, { a: -4 }, { adv: 3 }), kf(4, { a: 0 })] };
    // its eyes light and it rocks back (the tell), then throws itself down and rolls
    A.tip = { frames: [kf(6, { glare: 1, a: -8 }), kf(10, { glare: 1, a: -14 }), kf(3, { glare: 1, a: 20 }), kf(3, { glare: 1, a: 60 })] };
    A.roll = { loop: true, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => kf(3, { glare: 1, a: 90 + i * 45, lift: -3 })) };
    A.rise = { frames: [kf(4, { a: 60 }), kf(4, { a: 24 }), kf(4, { a: -6 }), kf(6, { a: 0 })] };
    A.hurt = { frames: [kf(3, { a: -10 }), kf(6, { a: 4 }), kf(3, {})] };
    // jump: marble barely leaves the floor: it rocks back, heaves up off its socle, tips forward to come down; land
    A.jump = { frames: [kf(6, { a: -8 }), kf(6, { a: 4, lift: 3, glare: 1 }), kf(6, { a: 8, lift: 2 })] };
    A.land = { frames: [kf(4, { a: -5, glare: 1 }), kf(6, { a: 2 })] };
    A.death = { blink: 24, frames: [kf(4, { a: -12, cr: 1 }), kf(6, { a: -6, cr: 2 }), kf(4, { cr: 2, split: 3 }), kf(28, { cr: 2, split: 7 })] };
    return A; } },
};

// ------------------------------------------------------------------------------------------------ bake
export const CRAFTED = ['spithead', 'chatterskull'];
const NAMES = { spithead: 14, chatterskull: 24 };   // the frame names the first painters took
export function bake(only = null) {
  const pack = new Pack('foe_heads');
  for (const [id, K] of Object.entries(KINDS)) {
    if (only && id !== only) continue; pack.name(id, K.name);
    const A = K.anims(), cache = new Map(), render = (fr) => { const key = JSON.stringify(fr.p); let F = cache.get(key); if (!F) { F = K.draw(fr.p); cache.set(key, F); } return F; }, n0 = pack.n;
    for (const [name, an] of Object.entries(A)) { const { frames, ...extra } = an; pack.anim(id, name, frames.map((fr) => ({ dur: fr.dur, F: render(fr), adv: fr.adv })), extra); }
    // a repainted kind takes as many frame names as its old painter did, so every later kind keeps its own
    if (NAMES[id] && !only) { if (pack.n - n0 > NAMES[id]) throw new Error(`${id}: ${pack.n - n0} frames, more than the ${NAMES[id]} names it may take`); pack.n = n0 + NAMES[id]; }
  }
  // the gorgon's venom; the skull's embers; tears of blood; the toll (a ring that widens); bile and its puddle; the
  // gaze's sight line, beam and burst; a ball of fire and a shard of ice (sixteen headings); the crown spinning; dust
  pack.fx('venom', headings(16, 16, (L, u, n, c) => { ribbon(L, [add(c, u, -5), add(c, u, -1), add(c, u, 3)], [0.8, 3, 3.6], (s) => (s > 0.2 ? SN[5] : SN[3])); }), { angles: 16 });
  pack.fx('ember', [0, 1, 2, 3].map((i) => puff(10, (L, c) => { dot(L, [c[0] - 1, c[1] - 1 + (i & 1)], FL[i < 2 ? 4 : 3], 2, 2); if (i < 3) dot(L, [c[0] - 1, c[1] + 2], FL[1]); })), { dur: 4 });
  pack.fx('tear', [0, 1].map((i) => puff(10, (L, c) => { L.ellipse(c[0], c[1] + 1, 1.6, 2.2 + i * 0.4, (x, y, uu, vv) => (vv < -0.2 && uu < 0.2 ? GZ[4] : GZ[2])); dot(L, [c[0] - 0.5, c[1] - 3 - i], GZ[2]); }, { outline: 1 })), { dur: 4 });
  pack.fx('toll', [0, 1, 2, 3, 4, 5].map((i) => puff(84, (L, c) => { const r = 8 + i * 6.4; L.ellipse(c[0], c[1], r, r * 0.8, (x, y, uu, vv) => { const d = Math.sqrt(uu * uu + vv * vv); if (d < 1 - 3 / r) return 0; if (i > 2 && bayer(x, y) < (i - 2) * 0.22) return 0; return d > 1 - 1.2 / r ? BR[6] : vv < 0 ? GO[4] : BR[5]; }); })), { dur: 4 });
  pack.fx('bile', [0, 1, 2, 3].map((i) => puff(14, (L, c) => { L.ellipse(c[0], c[1], 2.8 + (i & 1) * 0.6, 2.8 - (i & 1) * 0.6, (x, y, uu, vv) => (uu > 0.1 && vv < -0.1 ? FD.bile[5] : vv > 0.4 ? FD.bile[2] : FD.bile[3])); dot(L, [c[0] - 3 - (i >> 1), c[1] + 1], FD.bile[3]); }, { outline: 1 })), { dur: 3 });
  pack.fx('puddle', [0, 1, 2, 3, 4, 5].map((i) => puff(32, (L, c) => { const w = 5 + Math.min(i, 3) * 3; L.ellipse(c[0], c[1] + 7, w, 2.2, (x, y, uu, vv) => (i > 3 && hash(x >> 1, y, i) < (i - 3) * 0.35 ? 0 : vv < -0.3 ? FD.bile[4] : FD.bile[2])); if (i < 3) for (const s of [-1, 1]) dot(L, [c[0] + s * (4 + i * 3), c[1] + 4 - i * 2], FD.bile[3], 2, 2); }, { oy: 24, outline: 1 })), { dur: 10 });
  pack.fx('sight', [0, 1].map((i) => { const F = new Frame(16, 4, 0, 2); F.part((L) => { for (let x = i * 2; x < 16; x += 4) L.rect(x, 1, 2, 1, GZ[3]); }); return F; }), { dur: 3 });
  pack.fx('beam', [0, 1].map((i) => { const F = new Frame(16, 12, 0, 6); F.part((L) => { for (let x = 0; x < 16; x++) { const h = 3 + ((x + i * 3) % 6 < 3 ? 1 : 0); L.vline(x, 6 - h, 6 + h - 1, GZ[2]); L.vline(x, 6 - h + 1, 6 + h - 2, GZ[4]); L.vline(x, 5, 6, PO[5]); } }); return F; }), { dur: 2 });
  pack.fx('flash', [0, 1, 2].map((i) => puff(24, (L, c) => { L.ellipse(c[0], c[1], 7 - i * 1.6, 7 - i * 1.6, (x, y, uu, vv) => { const d = uu * uu + vv * vv; return d < 0.3 ? PO[5] : d < 0.65 ? GZ[4] : bayer(x, y) < 0.5 ? GZ[2] : 0; }); })), { dur: 2 });
  pack.fx('fireball', [0, 1, 2, 3].map((i) => puff(24, (L, c) => { tongue(L, [c[0] + 3, c[1] + 2], [-1, -0.25], 12, 9, i / 4); ball(L, c[0] + 3, c[1] + 1, 3.6, 3.4, [FL[2], FL[3], FL[4], FL[5]]); })), { dur: 3 });
  pack.fx('shard', headings(16, 18, (L, u, n, c) => { ribbon(L, [add(c, u, -6), add(c, u, 1), add(c, u, 6)], [0.8, 4, 0.6], (s) => (s * (n[1] < 0 ? 1 : -1) < 0 ? IC[6] : IC[3])); }), { angles: 16 });
  pack.fx('crown', [0, 1, 2, 3, 4, 5, 6, 7].map((i) => puff(26, (L, c) => crownSpin(L, c, i * 9), { outline: 1 })), { dur: 2 });
  pack.fx('dust', [0, 1, 2, 3, 4].map((i) => puff(28, (L, c) => { for (let j = 0; j < 5; j++) { const a = j * 1.26 + 0.4, r = 3 + i * 2.6; if (i > 2 && hash(j, i) < (i - 2) * 0.35) continue; ball(L, c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r * 0.6 - i, 2.6 - i * 0.35, 2.2 - i * 0.3, MB, { lo: 3 }); } })), { dur: 4 });
  pack.keepTones();
  // the kinds drawn with the craft (_craft.mjs) keep their tones, clusters and glints as painted: the finishing pass
  // (tools/art/foes/_polish.mjs) and the relief engrave (_relief.mjs) leave them alone; each painter cleans its own specks
  for (const id of CRAFTED) if (pack.meta.kinds[id]) Object.assign(pack.meta.kinds[id], { _polish: { lift: 0, glint: false, spread: false, clean: false }, _relief: false });
  return { ...pack.bake(), pack };
}

if (process.argv[1] && process.argv[1].endsWith('heads.mjs')) {
  const out = process.argv[2] || os.tmpdir() + '/foes_dead/sheets', only = process.argv[3] || null;
  const { pack } = bake(only); const b = pack.atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  console.log(pack.sheets(out, +(process.argv[4] || 3)).join('\n'));
}
