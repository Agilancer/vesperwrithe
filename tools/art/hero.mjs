// The hero: Straker ("Lord Straker"). A stubbled swordsman with a man's build: dark brown hair scraped back to a small
// bun at the back of the crown over a shaved undercut, a heavy brow and a square jaw, a long dark coat buttoned to the
// breastbone with a gold hem, tall oxblood boots and a purple scarf wound close at the neck (the wrap and knot are drawn
// here; the tails are simulated in the game). Faces right; feet on y = 0; units are pixels.
// Heads and hands are pixelled by hand as character grids; everything else is rasterised at the angle each frame needs.
import { Img, C, grid, clamp, lerp, Atlas, sheet } from './px.mjs';
import { Frame, ribbon, dir, add, sub, vlerp, blend, len, LIGHT, ikp, band, clipBelow } from './rig.mjs';
import { HERO as P, INK, ENV as ENVP } from './palette.mjs';
import { WEAPONS as ARMS } from '../../src/arms.js';
import POSES from './hero_poses.mjs';
import { supplemental, decorate } from './stride.mjs';

// The build: the same head on the same 64 px a doorway clears, with a pixel moved from the trunk to the legs: the hip
// stands at 32.5 and the trunk is short and square. Every pose is still keyed in the old figure's numbers, where a
// standing hip is 31.5: solve() lifts hip heights by HIP_K, so the keys, the animator's saves (hero_poses.mjs) and the
// stride lengths all stand as they were written.
const TORSO = 16, UA = 8.5, FA = 7.5, TH = 15.5, SH = 15, ANK = 3;
export const STAND_H = 31.5, S = 1, HIP_K = 32.5 / 31.5;
const COAT = 5.5, TK = 17 / TORSO;   // the length of one of the coat's five spans; the trunk's painter keeps its old measure
const rb = ribbon, rnd = Math.round, mixv = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

// ---------------------------------------------------------------- hand-pixelled heads
// Five angles of the one head, redrawn pixel by pixel: thrown back, level, nodding, tucked, and lying face-up.
// w e = eye (white, pupil), N M = mouth (corner, front): the expressions repaint those four pixels.
const HEADS = {
  back: { pivot: [10.5, 12], bun: [2, 4, 4, 6], px: `
    .........344......
    .......344443.....
    ......234443m.....
    .....t34443mlL....
    ...34t3422m111....
    ..245t12yzmweL....
    ...21xyyLylllLl...
    .....xyllyUmlvv...
    .....xxsmUulMu....
    ......xxaUuNvuv...
    .......aUuuuuuv...
    ........aUUuuu....
    ........asmms.....` },
  level: { pivot: [10, 11], bun: [3, 1, 5, 3], px: `
    ........12333...
    ....34t2344443..
    ...245t234443mL.
    ....21x12221mlL.
    ......xyyyyz111.
    ......xylLylweL.
    ......xxslymllLl
    ......xxamUmlvv.
    .......aUummNMu.
    .......aUuuuuuv.
    ........aUUuuuv.
    ........asmms...` },
  nod: { pivot: [9, 11], bun: [2, 0, 4, 2], px: `
    ...34..12333......
    ..245t2344444.....
    ...21t2344433m....
    .....x1222333m....
    .....xyyyzmmlL....
    .....xylLyl111....
    .....xxslymweL....
    ......xamUmllLl...
    ......aUumllvv....
    .......aUuuNMu....
    .......aUUuuuv....
    .......asmmsU.....` },
  tuck: { pivot: [7.5, 12], bun: [2, 0, 4, 2], px: `
    ...34............
    ..245t34554......
    ...21t3455543....
    .....x1234443....
    ....xyy223333....
    ....xylLzmmlL....
    ....xxslyl111....
    ....xxamUmweL....
    .....aUmvmllL....
    .....aUmmlvvl....
    ......UuuNMu.....
    .....aaUuuuv.....
    ......smmsuv.....` },
  lie: { pivot: [16, 6.5], bun: [1, 7, 4, 9], px: `
    ..........l.....
    ......mL1LLuvv..
    ....354l1elvMvu.
    ....454m1wllNuu.
    ....4543mlmmUvus
    ....3432zyyUuuUm
    ....3432yLlmuuas
    ..34t332ylsaUa.a
    .2454t31yyxxa...
    ..22..ttxxxx....` },
};
const HP = {
  1: P.hair[0], 2: P.hair[1], 3: P.hair[2], 4: P.hair[3], 5: P.hair[4], x: P.buzz[0], y: P.buzz[1], z: P.buzz[2],
  a: P.skin[0], s: P.skin[1], m: P.skin[2], l: P.skin[3], L: P.skin[4], U: P.stubble[0], u: P.stubble[1], v: P.stubble[2], t: P.leather[1],
};
const FACES = {
  n: { w: C('#f4f0ff'), e: C('#1b1024'), N: P.skin[3], M: P.skin[0] },
  blink: { w: P.skin[1], e: P.skin[0], N: P.skin[3], M: P.skin[0] },
  atk: { w: P.skin[1], e: C('#1b1024'), N: P.skin[0], M: C('#fbfcff') },      // brow down, teeth set
  hurt: { w: P.skin[0], e: P.skin[0], N: C('#7a2f38'), M: P.hair[0] },        // eyes screwed shut, mouth open
  dead: { w: P.skin[1], e: P.skin[0], N: P.skin[3], M: P.skin[0] },
};
const headRows = (k) => HEADS[k].px.split('\n').map((r) => r.trim()).filter(Boolean);
const HEAD = {};
for (const k of Object.keys(HEADS)) { HEAD[k] = {}; const rows = headRows(k); let eye = null; rows.forEach((r, y) => { const x = r.indexOf('w'); if (x >= 0) eye = [x, y, r.indexOf('e') - x, 0]; }); if (k === 'lie') eye = null; HEADS[k].eye = eye; for (const [f, map] of Object.entries(FACES)) HEAD[k][f] = grid(rows, { ...HP, ...map }); }
const headFor = (a) => (a < -60 ? 'lie' : a < -11 ? 'back' : a < 9 ? 'level' : a < 22 ? 'nod' : 'tuck');

// ---------------------------------------------------------------- hand-pixelled hands
// Gloved hands in four shapes. Each is drawn pointing down, level and on the diagonal; the other directions are
// mirror images (never rotations). H h d = lit, mid and shaded leather; the far hand sits a step down the ramp.
const HANDS = {
  fist: { d: ['.Hh.', 'Hhhd', 'hhdd', '.dd.'], r: ['.HH.', 'Hhhh', 'hhdd', '.dd.'], dr: ['.Hh.', 'Hhhh', 'hhdd', '.dd.'] },
  open: { d: ['Hhd', 'Hhd', 'hhd', 'hhd', '.d.'], r: ['HHHh.', 'hhhhd', 'ddd..'], dr: ['Hh..', 'hHh.', '.hhd', '..dd'] },
  splay: { d: ['.Hh.', 'Hhhd', 'h.hd', 'h.d.d'], r: ['.H.H', 'Hhh.', 'hhhh', 'dd.d'], dr: ['Hh.H', 'hhh.', '.hhd', 'H.d.d'] },
};
HANDS.grip = HANDS.fist;
const flipRows = (rows, fx, fy) => { let r = rows.map((s) => (fx ? [...s].reverse().join('') : s)); if (fy) { r = r.reverse().map((s) => s.replace(/[Hd]/g, (c) => (c === 'H' ? 'd' : 'H'))); } return r; };
function handImg(shape, ux, uy, far) {
  const a = (Math.atan2(uy, ux) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, H = HANDS[shape] || HANDS.fist; // 0 = right, 2 = down, 4 = left, 6 = up
  const rows = [flipRows(H.r, 0, 0), flipRows(H.dr, 0, 0), H.d, flipRows(H.dr, 1, 0), flipRows(H.r, 1, 0), flipRows(H.dr, 1, 1), flipRows(H.d, 0, 1), flipRows(H.dr, 0, 1)][o], G = P.glove;
  return grid(rows, far ? { H: G[2], h: G[1], d: G[0] } : { H: G[3], h: G[2], d: G[1] });
}

// ---------------------------------------------------------------- skeleton
// Pose fields: hip [x, height], lean (deg, + forward), tw (chest twist, + turns the chest to the camera),
// fn / ff near and far foot [x, ankle height, pitch (+ = toes down)], an / af arm angles [upper, bend] or hn / hf hand
// targets relative to the shoulder, both (far hand grips at near hand + offset), sy shoulder lift, br breath,
// open (0..1.5: the chest swung square to the camera: the shirt front slides to the middle, the far lapel and shoulder come into view),
// hd head angle offset, face, handN / handF, cw coat sweep, w weapon angle (0 = level ahead, 90 = straight up).
const footNeed = (p) => { const r = (p * Math.PI) / 180, s = Math.sin(r), c = Math.cos(r); return Math.max(-2.6 * s + 3 * c, 6.2 * s + 3 * c, 1.4 * c + 6.4 * s) ; };
export function solve(p) {
  const hip = [p.hip[0], -p.hip[1] * HIP_K], up = dir(180 - p.lean), fr = [-up[1], up[0]], tw = p.tw || 0, sy = p.sy || 0, op = p.open || 0;
  const neck = add(hip, up, TORSO), shN = add(add(neck, up, -2.4 + sy), fr, -4.6 - tw * 1.6 - op * 0.8), shF = add(add(neck, up, -2.6 + sy * 0.7), fr, 5.2 + tw * 1.4 + op * 1.5);
  const floor = (q, m = 1.6) => (p.air ? q : [q[0], Math.min(q[1], -m)]);
  const arm = (sh, a, tgt, flip) => {
    if (tgt) { const r = ikp(sh, add(sh, tgt), UA, FA, flip ? -1 : 1); return { sh, el: floor(r.mid), hand: floor(r.end) }; }
    const el = floor(add(sh, dir(a[0]), UA)), hand = floor(add(el, dir(a[0] + a[1]), FA)); return { sh, el, hand };
  };
  const armN = arm(shN, p.an, p.hn, p.elN), armF = p.both ? arm(shF, null, sub(add(armN.hand, p.both), shF), p.elF) : arm(shF, p.af, p.hf, p.elF);
  const leg = (root, f, kb) => { const pitch = f[2] || 0, h = p.air ? f[1] : Math.max(f[1], footNeed(pitch)), r = ikp(root, [f[0], -h], TH, SH, kb ?? -1); return { root, knee: floor(r.mid, 2.4), ankle: r.end, pitch }; };
  return { hip, up, fr, neck, tw, armN, armF, legN: leg(add(hip, fr, 0.8), p.fn, p.kn), legF: leg(add(hip, fr, -0.6), p.ff, p.kf) };
}

// ---------------------------------------------------------------- drawing
const CO = P.coat, far1 = { hi: 0.55, lo: 0.3 };
// The cloth map: beside every frame, where on the coat each of its pixels lies, for the game to lay a worn harness's
// colours and patterns along the cloth (src/coat.js). One word a pixel, as a colour: red = which piece (CLOTH), green =
// how far along it (0 at the hip or shoulder, 255 at the hem or cuff; the trunk runs belt to collar), blue = across it
// (0 the back edge, 254 the leading edge). Whatever is drawn later over a pixel takes it, as in the picture itself.
// His boots are mapped the same way: a shaft runs knee (0) to ankle (255), blue 0 at the calf and 254 down the shin;
// a foot runs heel (0) to toe (255), blue 0 on top and 254 at the sole.
export const CLOTH = { tail: 1, near: 2, far: 3, trunk: 4, sleeveN: 5, sleeveF: 6, bootN: 7, bootF: 8, footN: 9, footF: 10 };
let TAP = null, TAPW = 0, TAPPED = null;
// every part is drawn on its own layer: whatever it lays down without a place on the map wipes the map under it
const mapped = (draw) => (L, T) => { if (!TAP) return draw(L, T); TAPPED = new Uint8Array(TAP.length); draw(L, T); for (let k = 0; k < TAP.length; k++) if (L.d[k] >>> 24 && !TAPPED[k]) TAP[k] = 0; TAPPED = null; };
const COSET = new Set(CO);
const tap = (x, y, part, t, f) => { if (TAP && x >= 0 && y >= 0 && x < TAPW && y * TAPW + x < TAP.length) { if (TAPPED) TAPPED[y * TAPW + x] = 1; TAP[y * TAPW + x] = (0xff000000 | (Math.round(clamp((f + 1) / 2) * 254) << 16) | (Math.round(clamp(t) * 255) << 8) | part) >>> 0; } };
const tapped = (shade, part, tOf, fOf = (s) => s) => (s, u, x, y, nx, ny) => { const c = shade(s, u, x, y, nx, ny); if (c) tap(x, y, part, tOf(u), fOf(s, nx)); return c; };
const dot = (L, q, c) => { if (L.a(q[0] | 0, q[1] | 0)) L.px(q[0], q[1], c); };

function drawLeg(L, T, g, f) {
  const TR = P.trouser, BT = P.leather, d = sub(g.ankle, g.knee), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], n = [-u[1], u[0]], bk = n[0] <= 0 ? 1 : -1; // bk: which way along n is the back of the leg
  rb(L, [T(g.root), T(vlerp(g.root, g.knee, 0.45)), T(g.knee)], [6.8, 6, 4.9], band(TR, f ? 1 : 2, { hi: 0.45, lo: 0.4 }));
  // tall boot: a turned cuff under the knee, a calf that swells to the back, a narrow ankle
  const at = (t, back = 0) => T(add(vlerp(g.knee, g.ankle, t), n, bk * back));
  rb(L, [at(-0.04), at(0.14, 0.2), at(0.4, 0.7), at(0.78, 0.2), at(1)], [5.6, 5.8, 5.2, 3.9, 3.7], tapped(band(BT, f ? 2 : 3, { hi: 0.42, lo: 0.36 }), f ? CLOTH.bootF : CLOTH.bootN, (q) => q / (dl * 1.04), (s, nx) => (s * (nx * n[0] >= 0 ? 1 : -1)) * -bk));
  const a = (g.pitch * Math.PI) / 180, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], Q = (x, y) => T(add(add(g.ankle, fa, x), fb, y));
  L.poly([Q(-2.4, -1.2), Q(2.2, -1.4), Q(6.4, 1.3), Q(6.6, 3), Q(-2.7, 3)], (x, y) => { const w = sub([x + 0.5, y + 0.5], T(g.ankle)), lx = w[0] * fa[0] + w[1] * fa[1], ly = w[0] * fb[0] + w[1] * fb[1]; tap(x, y, f ? CLOTH.footF : CLOTH.footN, (lx + 2.7) / 9.3, (ly + 1.4) / 2.2 - 1); return ly > 2 ? BT[f ? 0 : 1] : lx > 3 && ly < 1.9 ? BT[f ? 3 : 4] : BT[f ? 2 : 3]; });
  // cuff lip, ankle strap and buckle
  const mark = (t, col, from, to) => { for (let s = from; s <= to; s += 0.5) dot(L, T(add(vlerp(g.knee, g.ankle, t), n, s)), col); };
  mark(0.02, BT[f ? 3 : 4], -3, 3); mark(0.13, BT[f ? 1 : 2], -3, 3); mark(0.8, BT[f ? 1 : 2], -2, 2);
  if (!f) {
    dot(L, T(add(vlerp(g.knee, g.ankle, 0.8), n, -bk * 1.2)), P.gold[3]); dot(L, T(add(g.knee, n, -bk * 1.5)), TR[3]);
    // the moon on oiled leather: a run of light down the front of the shin (a cluster, never single pixels)
    for (let t = 0.2; t <= 0.62; t += 0.035) dot(L, T(add(vlerp(g.knee, g.ankle, t), n, -bk * 1.7)), BT[4]);
  }
}
function drawArm(L, T, g, f, shape = 'fist') {
  const R = CO, i = f ? 1 : 2, d = sub(g.hand, g.el), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], n = [-u[1], u[0]];
  // sleeve: a full shoulder, tapering to the elbow; the forearm tapers to a turned-back cuff
  const part = f ? CLOTH.sleeveF : CLOTH.sleeveN;
  rb(L, [T(add(g.sh, [0, 0.3])), T(vlerp(g.sh, g.el, 0.4)), T(g.el)], [f ? 5 : 6.6, f ? 4.6 : 5.4, f ? 3.8 : 4.2], tapped(band(R, i, f ? far1 : { hi: 0.6, lo: 0.34 }), part, (q) => (q / UA) * 0.5));
  rb(L, [T(g.el), T(add(g.hand, u, -2.2))], [f ? 3.8 : 4.2, f ? 3.2 : 3.4], tapped(band(R, i, f ? far1 : { hi: 0.6, lo: 0.34 }), part, (q) => 0.5 + (q / FA) * 0.5));
  rb(L, [T(add(g.hand, u, -2.4)), T(add(g.hand, u, -0.6))], [f ? 4 : 4.6, f ? 4 : 4.6], band(f ? P.shirt.slice(0, 3) : P.shirt.slice(1), 1, { hi: 0.3, lo: 0.3 }), { flat: true });
  const hi = handImg(shape, u[0], u[1], f), hc = T(add(g.hand, u, shape === 'open' || shape === 'splay' ? 1.6 : 1.2));
  L.blit(hi, rnd(hc[0] - hi.w / 2), rnd(hc[1] - hi.h / 2));
  if (!f) {
    // the moon on the shoulder: a hard rim over the crown of the sleeve, and a shorter one where the forearm faces up
    const ud = sub(g.el, g.sh), ul = len(ud) || 1, uu = [ud[0] / ul, ud[1] / ul], un = [-uu[1], uu[0]], side = un[0] * LIGHT[0] + un[1] * LIGHT[1] >= 0 ? 1 : -1;   // the edge of the upper arm that faces the light (upper front), never the one turned from it
    for (let t = -0.4; t <= 2; t += 0.4) dot(L, T(add(add(g.sh, uu, t), un, side * 2.5)), R[4]);                       // a short run over the shoulder cap
    dot(L, T(add(g.sh, [0.5, -2.2])), R[5]); dot(L, T(add(g.sh, [1.5, -2.2])), R[5]);
    const fs = n[0] * LIGHT[0] + n[1] * LIGHT[1] >= 0 ? 1 : -1; if (Math.abs(u[0]) > 0.5) for (let t = 1.6; t <= 3.6; t += 0.4) dot(L, T(add(add(g.el, u, t), n, fs * 1.3)), R[4]);
    dot(L, T(add(add(g.hand, u, -3.4), n, 1.2)), P.gold[3]);   // a cuff button
  }
}
// cloth chain: nodes hang from an anchor at the given angles (deg from straight down, + = streaming behind)
const chain = (a, angs, seg) => { const pts = [a]; let p = a; for (const g of angs) { p = add(p, dir(-g), seg); pts.push([p[0], Math.min(p[1], -1.2)]); p = pts[pts.length - 1]; } return pts; };
// a skirt panel, built from a few large planes instead of lines: the shaded back edge, the body, the lit plane along
// the leading edge with its rim, and fold wedges [u0, u1, f at top, f at hem, width at top, width at hem, ramp step]
// that open towards the hem (f runs -1 at the back edge to +1 at the leading edge, u is pixels down the cloth).
function panel(L, T, pts, ws, o = {}) {
  const base = o.base ?? 1, N = pts.length, dk = CO[Math.max(0, base - 1)], CL = COAT * 5 - 0.5;
  ws = ws.map((w, i) => (pts[i][1] > -1.6 ? Math.min(w, 3.4) : w)); // cloth lying on the floor is seen edge-on
  let total = 0; for (let i = 0; i + 1 < N; i++) total += len(sub(pts[i + 1], pts[i]));
  const note = (sh) => (s, u, x, y, nx, ny) => { const c = sh(s, u, x, y, nx, ny); if (c) tap(x, y, o.part || CLOTH.tail, u / (total || 1), nx > 0 ? s : -s); return c; };
  rb(L, pts.map(T), ws, note((s, u, x, y, nx, ny) => {
    const f = nx > 0 ? s : -s; // + = towards the leading (front) edge
    if (o.wedges) for (const [u0, u1, fa, fb, wa, wb, c] of o.wedges) { if (u < u0 || u > u1) continue; const t = (u - u0) / (u1 - u0); if (Math.abs(f - lerp(fa, fb, t)) < lerp(wa, wb, t) / 2) return CO[clamp(base + c, 0, 5)]; }
    if (o.lit) { const l0 = lerp(o.lit[0], o.lit[1], clamp(u / CL)); if (f > l0) return CO[base + (f > l0 + (o.rim ?? 9) && u < (o.rimTo ?? 99) ? 2 : 1)]; }
    const bk = o.back ?? -0.6; if (f < (Array.isArray(bk) ? lerp(bk[0], bk[1], clamp(u / CL)) : bk)) return dk; // the shadow mass along the back edge; given two values it opens on a diagonal towards the hem
    return CO[base];
  }), { flat: true });
  // hem: gold braid, with the plum lining showing where the cloth lifts
  const e = pts[N - 1], d = sub(e, pts[N - 2]), dl = len(d) || 1, u = [d[0] / dl, d[1] / dl], n = [-u[1], u[0]], hw = ws[N - 1] / 2;
  for (let s = -hw; s <= hw; s += 0.4) { dot(L, T(add(add(e, n, s), u, -0.6)), o.far ? P.gold[1] : P.gold[Math.abs(Math.round(s)) % 3 === 0 ? 3 : 2]); dot(L, T(add(add(e, n, s), u, -1.6)), o.far ? P.gold[0] : P.gold[1]); if (o.lining) dot(L, T(add(add(e, n, s), u, 0.4)), P.lining[s > 0 ? 2 : 1]); }
}

// ---------------------------------------------------------------- torso and neck wrap (the build of the man)
// The torso in three-quarter view, in its own space: u up the spine from the hip, v towards the chest. A man's trunk:
// the back and the front run straight from the belt to square shoulders (the belt does not pinch it in), the chest is
// one flat plane facing the light, and the coat is buttoned to the breastbone, with only a short collar of shirt at the throat.
function drawTorso(L, F, g, p) {
  const T = (q) => F.P(q), tw = g.tw, br = p.br || 0, op = p.open || 0, SHt = P.shirt, c0 = T(add(g.hip, g.up, 8));
  const edge = (u) => lerp(2.5, 1.5, clamp((u - 5) / 11)) + tw * 1.1 - op * 1.5;   // where the near front of the coat overlaps the far: straight, near-vertical
  const uv = (x, y) => { const w = [x + 0.5 - F.ox - g.hip[0], y + 0.5 - F.oy - g.hip[1]]; return [(w[0] * g.up[0] + w[1] * g.up[1]) * TK, w[0] * g.fr[0] + w[1] * g.fr[1]]; };
  const note = (sh) => (x, y) => { const c = sh(x, y); if (c && COSET.has(c)) { const [u, v] = uv(x, y); tap(x, y, CLOTH.trunk, u / 17.6, v / 8); } return c; };
  L.fill(c0[0] - 16, c0[1] - 16, c0[0] + 16, c0[1] + 16, note((x, y) => {
    const [u, v] = uv(x, y);
    if (u < -1.6 || u > 17.6) return 0;
    const sh = 6.6 + tw * 0.8 + br * 0.4 + op * 1.1;                                 // the front at the far shoulder
    const back = u < 4 ? -4.6 : u < 11 ? lerp(-4.6, -6, (u - 4) / 7) : u < 13 ? lerp(-6, -7.4 - tw * 0.6, (u - 11) / 2) : u < 15.8 ? -7.4 - tw * 0.6 : lerp(-7.4 - tw * 0.6, -3.6, (u - 15.8) / 1.8);   // square shoulders a touch wider than the hips, the yoke sloping up to the neck
    const front = u < 4 ? 4.2 : u < 13 ? lerp(4.2, 5.4 + br * 0.4 + op * 0.6, (u - 4) / 9) : u < 15.8 ? lerp(5.4 + br * 0.4 + op * 0.6, sh, (u - 13) / 2.8) : lerp(sh, 4, (u - 15.8) / 1.8);
    if (v < back || v > front) return 0;
    if (u >= 3.2 && u < 5) return v > 1.4 + tw && v < 3.2 + tw ? P.gold[u > 4 ? 3 : 2] : P.leather[v < back + 1.6 ? 1 : u > 4.2 ? 3 : 2];        // belt and buckle
    const e = edge(u), sw = u > 13.6 ? lerp(0.5, 2.4 + op * 0.6, (u - 13.6) / 4) : 0;
    if (u >= 5 && v > e && v < e + sw) return SHt[v < e + 0.9 ? 1 : 2];                                                                     // the shirt, only at the throat
    if (u >= 5 && v >= e) return u > 16.4 ? CO[4] : u > 15.9 ? CO[3] : u > 13.6 && v > front - 1.4 ? CO[3] : v > front - 0.9 && u < 13.6 ? CO[1] : CO[2];   // the far front: one flat lit plane, the shoulder's crest above it and the moon along its top
    // the lapel: the near front turns back under the collar, a wedge of lit cloth with a hard rim, closing at the top button
    const lp = u > 11.6 ? Math.min(2.6, (u - 11.6) * 0.62) : 0;
    if (lp && v > e - 1.1 - lp && v <= e - 1.1) return v < e - 0.6 - lp ? CO[4] : CO[3];
    if (u >= 5.6 && v > e - 1.1) return u > 11.6 ? CO[4] : CO[3];                                                                             // the near front's lit edge, brightest at the collar
    if (u > 16.5) return CO[4];                                                                                                              // the moon along the top of the shoulder
    if (u > 16) return CO[3];
    if (v < back + 1.7 || (u < 3.2 && v < -1)) return CO[0];
    if (u >= 5.6 && v > e - 2.6) return CO[2];                                                                                               // the near front facing the light, an even band
    return CO[1];
  }));
  // buttons down the near front, to the breastbone
  for (const u of [6.8, 9.4, 12]) dot(L, T(add(add(g.hip, g.up, u), g.fr, edge(u) - 1.8)), P.gold[2]);
}
// the wrap: one close turn of the scarf round the neck, from the collar to under the jaw, and the knot behind the neck
// that the tails fly from. Only the scarf's own ramp is used here (the game recolours it when he wears another).
function drawWrap(L, F, g, nk, kn) {
  const SC = P.scarf, T = (q) => F.P(q), c0 = T(nk);
  L.fill(c0[0] - 9, c0[1] - 8, c0[0] + 9, c0[1] + 8, (x, y) => {
    const w = [x + 0.5 - F.ox - nk[0], y + 0.5 - F.oy - nk[1]], u = w[0] * g.up[0] + w[1] * g.up[1], v = w[0] * g.fr[0] + w[1] * g.fr[1];
    if (v < -3.8 || v > 4.4) return 0;
    let top = 3 - 0.12 * (v + 4), bot = -0.4 - 0.12 * (v + 4);
    if (v < -3) { const k = (-3 - v) * 0.9; top -= k; bot += k; } if (v > 3.4) { const k = (v - 3.4) * 1.2; top -= k; bot += k * 0.6; }
    if (u > top || u < bot) return 0;
    const t = (u - bot) / (top - bot);
    if (t > 0.72) return SC[3];
    if (t < 0.28) return SC[1];
    return SC[2];
  });
  const k = T(add(kn, g.fr, 0.8)); L.ellipse(k[0], k[1], 1.9, 2.1, (x, y, a, b) => SC[b < -0.3 ? 3 : b > 0.4 ? 1 : 2]);
  dot(L, T(add(add(nk, g.fr, 2.2), g.up, 2.4)), SC[4]);
}

export function drawHero(p, o = {}) {
  const F = p.effect ? new Frame(248, 200, 112, 148) : new Frame(208, 172, 96, 140), g = solve(p), T = (q) => F.P(q), tw = g.tw, br = p.br || 0, op = p.open || 0;
  TAP = F.cloth = new Uint32Array(F.w * F.h); TAPW = F.w;
  const coatA = p.coatA || [3, 4, 5, 5, 5], panA = p.panA || [1, 2, 2, 2, 2];
  // cwid: a pose may gather the skirts (the wind draws them out into a streamer): six factors, hip to hem, on their widths,
  // either one list for all three panels or a list each for [back skirt, near skirt, far skirt]. clen: how much of each
  // of those three is paid out (a skirt blown up against him is seen foreshortened; one streaming free is at full stretch).
  const each = Array.isArray(p.cwid && p.cwid[0]), cwid = (ws, k) => (p.cwid ? ws.map((w, i) => Math.max(2.2, w * (each ? p.cwid[k] : p.cwid)[i])) : ws), clen = (k) => COAT * (p.clen ? p.clen[k] : 1);
  const tail = chain(add(add(g.hip, g.fr, -2), g.up, 2.5), coatA, clen(0)), pan = chain(add(add(g.hip, g.fr, 0.3), g.up, 2.2), panA, clen(1)), panF = chain(add(add(g.hip, g.fr, 3.4), g.up, 2), p.panFA || panA.map((a) => a * 0.7 - 2), clen(2));
  const farArm = (L) => drawArm(L, T, g.armF, true, p.handF || 'open');
  if (!p.afFront) F.part(mapped(farArm));
  F.part(mapped((L) => panel(L, T, panF, cwid([3, 3.6, 4.2, 4.8, 5.4, 5.8], 2), { base: 1, back: -0.2, far: true, part: CLOTH.far })));
  // the scabbard rides the far hip under the coat; its chape shows below the hem and swings a beat behind the cloth
  // The scabbard is strapped under the back skirt and goes where it goes: it lies along the line from the hip to the
  // skirt's hem, so the cloth covers it and only its chape shows, just past the hem, in every pose (never a bare pole).
  // (Where the wind draws the skirts out into streamers, `cwid`, only its throat is drawn: the rest is behind his hip.)
  F.part(mapped((L) => { const a0 = add(add(g.hip, g.fr, -2.5), g.up, 3), e = tail[p.cwid ? 2 : tail.length - 1], cd = sub(e, a0), cl = len(cd) || 1, sd = [cd[0] / cl, cd[1] / cl], a1r = add(a0, sd, p.cwid ? 13 : Math.min(31, cl + 2.5)), a1 = p.air ? a1r : [a1r[0], Math.min(a1r[1], -2)]; rb(L, [T(a0), T(a1)], [3, 2.4], band(P.leather, 3, { hi: 0.3, lo: 0.4 }), { flat: true }); for (let k = 0; k < 3; k++) { const t = T(add(a1, sd, -k)); dot(L, t, P.gold[3 - k]); dot(L, [t[0] + 1, t[1]], P.gold[2 - (k > 0 ? 1 : 0)]); } }), { sep: P.leather[0] });
  // the skirts: close at the hip, opening all the way down to a wide hem (the back vent carries most of the flare)
  F.part(mapped((L) => panel(L, T, tail, cwid([7, 7.6, 8.6, 9.8, 11, 11.8], 0), { base: 1, back: [-0.8, -0.42], wedges: [[14, 28, 0.5, 0.62, 0.1, 0.5, -1], [17, 28, -0.2, -0.28, 0.08, 0.34, -1]], lining: true })), { sep: CO[0] });
  F.part(mapped((L) => drawLeg(L, T, g.legF, true)), { sep: P.trouser[0] });
  F.part(mapped((L) => drawLeg(L, T, g.legN, false)), { sep: P.trouser[0] });
  F.part(mapped((L) => drawTorso(L, F, g, p)), { sep: CO[0] });
  F.part(mapped((L) => panel(L, T, pan, cwid([7.2, 7.4, 8, 8.8, 9.6, 10], 1), { base: 1, back: [-0.86, -0.52], lit: [0.1, 0.5], rim: 0.5, rimTo: 15, part: CLOTH.near, wedges: [[1.5, 9, 0.8, 0.0, 0.36, 0.1, -1], [17, 26.4, -0.52, -0.62, 0.1, 0.42, 0]] })), { sep: CO[0] });
  if (p.afFront) F.part(mapped(farArm), { sep: CO[0], sepAll: true });
  // head: one of the five hand-pixelled angles; the bun can ride a pixel behind the skull
  const hk = p.headK || headFor(p.ha ?? p.lean * 0.6 + (p.hd || 0)), HM = HEADS[hk], him = HEAD[hk][p.face || 'n'], hb = T(add(add(g.neck, g.up, 3.3), g.fr, 0.6)), hx = rnd(hb[0] - HM.pivot[0]), hy = rnd(hb[1] - HM.pivot[1] + (p.hy || 0));
  F.part(mapped((L) => { const bd = p.bun || 0, [bx0, by0, bx1, by1] = HM.bun; for (let y = 0; y < him.h; y++) for (let x = 0; x < him.w; x++) { const c = him.d[y * him.w + x]; if (!(c >>> 24)) continue; const inBun = x >= bx0 && x <= bx1 && y >= by0 && y <= by1; L.px(hx + x, hy + y + (inBun ? bd : 0), c); } }), { sep: P.skin[0] });
  // scarf: the wrap at the neck and the knot behind it the tails fly from (drawWrap; the tails are simulated in the game)
  const nk = add(g.neck, g.up, 0.6), kn = add(add(nk, g.fr, -5.4), g.up, 1.2);
  F.part(mapped((L) => drawWrap(L, F, g, nk, kn)), { sep: P.scarf[0] });
  if (!o.noArm) F.part(mapped((L) => drawArm(L, T, g.armN, false, p.handN || 'grip')), { sep: CO[0] });
  if (!p.air) clipBelow(F.img, F.oy);
  { const im = F.img, w = im.w, h = im.h, set = new Set(CO), src = Uint32Array.from(im.d);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const c = src[y * w + x]; if (!set.has(c)) continue; const nb = [src[y * w + x - 1], src[y * w + x + 1], src[(y - 1) * w + x], src[(y + 1) * w + x]]; if (nb.includes(c)) continue;
      const tones = nb.filter((q) => set.has(q)); if (tones.length < 3) continue; const best = tones.sort((a, b) => tones.filter((q) => q === b).length - tones.filter((q) => q === a).length)[0]; im.d[y * w + x] = best; } }
  F.finish(); TAP = null;
  const R2 = (q) => q.map((v) => rnd(v)), fd = sub(g.armN.hand, g.armN.el), fl = len(fd) || 1;
  const fdF = sub(g.armF.hand, g.armF.el), flF = len(fdF) || 1, hN = add(add(g.armN.hand, fd, 1.2 / fl), p.wo || [0, 0]), hF = add(add(g.armF.hand, fdF, 1.2 / flF), p.wo || [0, 0]);
  F.anchors = { scarf: R2(add(kn, g.fr, -1.4)), hand: p.bowFar ? hF : hN, sh: R2(g.armN.sh), eye: HM.eye ? [hx + HM.eye[0] - F.ox, hy + HM.eye[1] - F.oy] : null, head: hk };
  // hand: where the weapon's grip sits (wo nudges it off the fist; tools/animator)
  F.anchors.handF = p.bowFar ? g.armN.hand : g.armF.hand;   // arms: the other hand, which draws a bow's string (tools/art/packs/arms.mjs)
  return F;
}

// ---------------------------------------------------------------- animation
// Every frame below is a drawn key or a named breakdown with its own duration (ticks at 60/s). Nothing is resampled.
const ST = STAND_H, rad = (d) => (d * Math.PI) / 180;
const base = { hip: [0, ST], lean: 2, tw: 0, fn: [6, ANK, 0], ff: [-6, ANK, 0], an: [-8, 12], af: [9, 14], hd: 0, face: 'n', handN: 'open', handF: 'open', cw: 2, w: 24 };
const P_ = (o) => ({ ...base, ...o });
// a planted foot whose heel peels: the toe stays where it stood (x0 = ankle x when flat)
const peel = (x0, p) => { const r = rad(p); return [x0 + 6.4 - (6.4 * Math.cos(r) - 3 * Math.sin(r)), footNeed(p), p]; };

// Weapons are only ever drawn at these angles, where a line steps evenly across the grid (slopes of 1:4, 1:3, 1:2, 2:3, 1:1 ...).
const RATIOS = [[1, 0], [4, 1], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [1, 4]];
export const ANGLES = []; for (let q = 0; q < 4; q++) for (const [x, y] of RATIOS) { const v = [[x, y], [-y, x], [-x, -y], [y, -x]][q], l = Math.hypot(v[0], v[1]); ANGLES.push({ deg: (Math.atan2(v[1], v[0]) * 180) / Math.PI, u: [v[0] / l, -v[1] / l] }); }
export const snapA = (deg) => { let b = 0, bd = 999; ANGLES.forEach((a, i) => { const d = Math.abs(((deg - a.deg + 540) % 360) - 180); if (d < bd) { bd = d; b = i; } }); return b; };

// coat: every frame carries a sweep `cw` (deg the cloth streams behind; negative = thrown forward). Nodes further down
// the cloth answer later and a ripple runs along it, so hem and scabbard drag behind the body and settle after it.
const OPEN = [1, 4, 7, 8, 8];
function coats(frames, loop, o = {}) {
  const n = frames.length, lag = o.lag ?? 0.8, rip = o.rip ?? 2, freq = o.freq ?? 1;
  const at = (k) => { if (loop) { const a = ((k % n) + n) % n, i = Math.floor(a), f = a - i; return lerp(frames[i].cw, frames[(i + 1) % n].cw, f); } const a = clamp(k, 0, n - 1), i = Math.floor(a), f = a - i; return lerp(frames[i].cw, frames[Math.min(n - 1, i + 1)].cw, f); };
  frames.forEach((p, k) => {
    const t = k / n, w = (i) => Math.sin((t * freq - i * 0.17) * Math.PI * 2) * rip * (0.3 + i * 0.25);
    if (!p.coatA) p.coatA = [0, 1, 2, 3, 4].map((i) => at(k - i * lag) * (0.42 + i * 0.17) + w(i));
    // (the near skirt hangs a little behind the lead leg, so the coat stands open below the belt and the boot is seen to the knee)
    if (!p.panA) p.panA = [0, 1, 2, 3, 4].map((i) => at(k - i * lag) * (0.3 + i * 0.12) + w(i) * 0.6 - (p.pk || 0) * (0.5 + i * 0.12) + (p.air ? 0 : OPEN[i]));
    if (p.scab === undefined) p.scab = at(k - 2.5 * lag) * 0.45;
  });
}
// Hand-keyed overrides from the animator (tools/animator, docs/ANIMATOR.md) replace a whole animation's frames here.
export const A = {}, RAW = {}, ORIG = {};
function def(name, frames, o = {}) {
  ORIG[name] = { f: frames, o };
  const ov = POSES.anims && POSES.anims[name];
  if (ov) { frames = ov.frames.map((f) => ({ ...f })); if (ov.loop !== undefined) o = { ...o, loop: !!ov.loop }; }
  RAW[name] = { f: frames, o };
  A[name] = prepAnim(frames, o);
}
// raw keyed frames -> the frames as drawn: base fields filled in, head lag, weapon angle, two-hand grip, coat
export function prepAnim(frames, o = {}) {
  const fs = frames.map((f) => P_(f)), n = fs.length;
  fs.forEach((f, i) => {
    // the head follows the spine at six tenths, one frame late, plus whatever the key asks for
    const prev = o.loop ? fs[(i + n - 1) % n] : fs[Math.max(0, i - 1)]; if (f.ha === undefined) f.ha = prev.lean * 0.6 + (f.hd || 0);
    f.wi = snapA(f.w); if (f.grip2) { const u = ANGLES[f.wi].u; f.both = [-u[0] * 5.4, -u[1] * 5.4]; f.handF = 'fist'; }
  });
  coats(fs, !!o.loop, o.coat);
  return { frames: fs, dur: fs.map((f) => f.d), loop: !!o.loop };
}

export function buildAnims() {
  for (const k of Object.keys(A)) delete A[k];
  // idle: on guard. Twelve frames, three seconds a breath; the breath lives in the chest and shoulders, hem and scabbard follow late.
  def('idle', Array.from({ length: 12 }, (_, i) => { const ph = (i / 12) * Math.PI * 2, b = Math.sin(ph), l2 = Math.sin(ph - Math.PI / 3); return { d: 15, hip: [-0.6, ST - 0.3], lean: 2 - b * 0.7, sy: b > 0.3 ? 1 : 0, br: (b + 1) / 2, fn: [6.5, ANK, 0], ff: [-6, ANK, 0], an: [-8 - b * 1.5, 12 + b * 2], af: [9 + b * 1.5, 14], cw: 3 + l2 * 5, scab: Math.sin(ph - Math.PI * 0.6) * 3, w: 24 }; }), { loop: true, coat: { rip: 1.7, freq: 2 } });   // the hem never hangs dead: a slow draught runs along it twice a breath

  // run: 16 frames, 2 ticks each. Each foot stands for 6 frames (travelling 4 px a frame = 2 px a tick, the speed he runs at) and swings for 10,
  // so two frames in every step are flight. The body is lowest as the weight lands and highest in the air.
  const RF = [[12, ANK, -14], [8, ANK, 0], [4, ANK, 0], [0, ANK, 0], [-4, ANK, 8], [-8, 4.2, 26], [-12.8, 5.5, 55], [-13.5, 10, 75], [-11, 13.5, 80], [-6, 14, 70], [-0.5, 12.5, 55], [5, 11, 35], [9.5, 10, 15], [13, 8.5, -5], [14.5, 6.5, -18], [13.5, 4.6, -20]];
  const runFoot = (k) => RF[((k % 16) + 16) % 16];
  def('run', Array.from({ length: 16 }, (_, i) => { const t = i / 16, th = t * Math.PI * 2, c = Math.cos(th);
    return { d: 2, hip: [0, 28.8 + 2.1 * Math.cos((t + 0.07) * Math.PI * 4)], lean: 16 + Math.sin(t * Math.PI * 4) * 1.5, hd: -4, tw: 0.55 * c, fn: runFoot(i), ff: runFoot(i + 8), an: [-10 - 38 * c, 50 - 20 * c], af: [-6 + 34 * c, 55 + 18 * c], handN: 'fist', handF: 'fist', cw: 62 - 12 * Math.cos(th * 2 - 0.9), pk: Math.max(0, -Math.cos(th - 0.5)) * 16, bun: i % 8 === 4 || i % 8 === 5 ? 1 : 0, w: RUNW - 6 * Math.cos(th * 2 - 0.6) }; }), { loop: true, coat: { rip: 6, freq: 2 } });
  def('runStart', [
    { d: 2, hip: [1.5, 29.2], lean: 9, fn: [6, ANK, 0], ff: peel(-6, 24), an: [-14, 38], af: [-8, 40], cw: 10, w: -45 },
    { d: 2, hip: [2.5, 29.4], lean: 15, fn: [10, 7, -12], ff: peel(-8, 44), an: [-32, 28], af: [20, 60], handF: 'fist', cw: 30, w: -120 },
  ]);
  def('idleTurn', [{ d: 2, hip: [0, 30.6], lean: 0, tw: 1, fn: [3.5, ANK, 0], ff: [-3, ANK, 0], an: [-10, 30], af: [16, 20], cw: -30, w: 45 }], { coat: { lag: 0.4 } });
  // the pivot when he reverses at a run: the rear leg braces, the coat and scarf carry on the old way and whip through
  def('turn', [
    { d: 2, hip: [-1, 27.4], lean: 5, tw: 0.9, hd: -6, fn: [3, ANK, 0], ff: [-13, ANK, -10], an: [-52, 24], af: [-34, 30], cw: -64, w: -100 },
    { d: 2, hip: [0, 28.4], lean: 12, tw: 0.4, fn: [5, ANK, 0], ff: peel(-12, 26), an: [-36, 36], af: [-6, 44], cw: -34, w: -130 },
    { d: 2, hip: [1.5, 29.2], lean: 14, tw: 0, fn: [10, 6.5, -12], ff: peel(-11, 46), an: [-36, 26], af: [18, 58], handF: 'fist', cw: 8, w: RUNW },
  ], { coat: { lag: 0.5, rip: 3 } });
  // skid: heel dug in, then the counter-lean and the coat's overshoot, then the settle
  def('stop', [
    { d: 3, hip: [-2.5, 28.2], lean: -10, hd: 8, fn: [10.5, ANK, -18], ff: [-3, ANK, 0], an: [30, 68], af: [-20, 44], cw: 22, w: -18 },
    { d: 2, hip: [0, 29.4], lean: 6, fn: [8.5, ANK, 0], ff: [-4.5, ANK, 0], an: [14, 48], af: [0, 28], cw: -22, w: 0 },
    { d: 3, hip: [-0.3, 30.8], lean: 1, fn: [7.5, ANK, 0], ff: [-5.5, ANK, 0], an: [-2, 34], af: [8, 16], cw: 9, w: 18 },
    { d: 3, hip: [-0.6, ST - 0.3], lean: 2, fn: [6.5, ANK, 0], ff: [-6, ANK, 0], cw: 1, w: 24 },
  ], { coat: { rip: 1.5 } });

  // jump: launch, then a long stretch held all the way up; a four-frame tuck over the top; a fall that reaches for the floor
  // The coat tells the whole jump: it flares out round him as he leaves the ground (the cloth is left behind, hanging
  // long and wide), billows up as he floats over the top, and stands straight up over his shoulders as he drops.
  def('jump', [
    { d: 2, air: true, hip: [1.5, ST - 1.4], lean: 10, hd: 4, fn: [5, 5.4, 8], ff: [-6.5, 2.6, 48], an: [18, 36], af: [-26, 44], handF: 'fist', cw: 14, pk: 10, w: -8 },                 // push-off: chest low, the rear leg driving
    { d: 3, air: true, hip: [0.8, ST + 0.4], lean: 3, hd: -4, fn: [6.5, 8, 14], ff: [-6.5, 4.5, 50], an: [-12, 30], af: [20, 34], handF: 'open', cw: 30, pk: 18, w: -45 },          // breakdown: the lead knee starts up, the arms change over, the skirts open
    { d: 99, air: true, hip: [0, ST + 1], lean: -6, hd: -10, fn: [7.5, 11.5, 20], ff: [-7.5, 7, 62], an: [-30, 34], af: [24, 36], handF: 'open', coatA: [10, 22, 32, 38, 42], panA: [-8, -16, -22, -20, -16], scab: 10, cw: 34, w: -135 }, // the rise: lead knee high, the trailing boot folded up inside the hem, the skirts split and dragging down and back
  ], { coat: { rip: 2, lag: 1 } });
  def('apex', [
    { d: 5, air: true, hip: [0, ST + 0.5], lean: 3, fn: [5, 9, 24], ff: [-4, 8, 55], an: [-28, 56], af: [22, 30], cw: 34, pk: 20, w: 6 },
    { d: 5, air: true, hip: [0, ST], lean: 5, fn: [6.5, 12.5, 16], ff: [-3, 10, 58], an: [-38, 58], af: [26, 30], cw: 52, pk: 8, w: 30 },
    { d: 5, air: true, hip: [0, ST], lean: 5, fn: [6.5, 12, 12], ff: [-3.5, 9.5, 56], an: [-46, 58], af: [30, 28], cw: 72, w: 44 },
    { d: 99, air: true, hip: [0, ST], lean: 4, fn: [5.5, 9, 4], ff: [-5, 8, 46], an: [-52, 54], af: [32, 26], cw: 92, w: 52 },
  ], { coat: { rip: 4 } });
  def('fall', [0, 1, 2, 3].map((i) => { const b = Math.sin((i / 4) * Math.PI * 2), c = Math.cos((i / 4) * Math.PI * 2);   // the skirts are two tails whipped up behind his hips, one a beat behind the other: a swallowtail, never a ring
    return { d: 3, air: true, hip: [0, ST + 0.5], lean: 5, hd: 8, fn: [5, 2, -8], ff: [-6.5, 9.5, 52], an: [-66 + b * 6, 42], af: [16 - b * 5, 58], handF: 'splay', cw: 120,
      coatA: [62, 96, 120, 136, 146].map((a, k) => a + b * (1 + k * 2.5)), panA: [44, 74, 98, 116, 128].map((a, k) => a + c * (1 + k * 2.5)), cwid: [1, 1, 0.9, 0.74, 0.56, 0.4], w: 62 }; }), { loop: true });
  def('preland', [{ d: 99, air: true, hip: [0, ST], lean: 6, hd: 8, fn: [5.5, 2.6, -12], ff: [-4.5, 3.2, 12], an: [-58, 46], af: [36, 28], handF: 'splay', cw: 110, scab: 4, w: 50 }]);
  def('land', [
    { d: 3, hip: [0.5, 23.6], lean: 18, hd: 12, bun: 1, fn: [7, ANK, 0], ff: peel(-7, 14), an: [6, 46], af: [-18, 50], cw: 84, w: -8 },
    { d: 2, hip: [0.5, 24.4], lean: 16, hd: 6, fn: [7, ANK, 0], ff: peel(-7, 10), an: [4, 44], af: [-14, 46], cw: -12, w: -4 },
    { d: 3, hip: [0, ST + 0.6], lean: 0, fn: [6.5, ANK, 0], ff: [-6, ANK, 0], an: [-8, 30], af: [12, 12], cw: 6, w: 30 },
    { d: 4, hip: [-0.6, ST - 0.3], lean: 2, fn: [6.5, ANK, 0], ff: [-6, ANK, 0], cw: 1, w: 24 },
  ], { coat: { rip: 1.5 } });
  def('landSoft', [
    { d: 3, hip: [0.3, 28.2], lean: 9, hd: 4, fn: [6.8, ANK, 0], ff: [-6, ANK, 0], an: [0, 40], af: [-4, 34], cw: 22, w: 8 },
    { d: 3, hip: [0, 30.6], lean: 4, fn: [6.5, ANK, 0], ff: [-6, ANK, 0], an: [-4, 36], af: [8, 18], cw: -5, w: 20 },
  ]);
  def('landRun', [
    { d: 2, hip: [1, 25.6], lean: 20, hd: 6, fn: [9, ANK, -6], ff: [-8, 7, 56], an: [-38, 36], af: [28, 62], handF: 'fist', cw: 62, w: RUNW },
    { d: 2, hip: [1, 27.4], lean: 16, fn: [4, ANK, 0], ff: [-3, 12.5, 72], an: [-34, 30], af: [24, 66], handF: 'fist', cw: 56, w: RUNW },
  ]);

  // crouch: the back knee to the stone, the toe tucked on the floor (never under it)
  // (he is folded down over the front knee, the chin kept up: about 44 px, so little of him stands over the 34 px he can be struck in)
  const CR = (b = 0) => ({ hip: [-2.6, 15.8], lean: 32 - b * 0.6, hd: -18, sy: b > 0.3 ? 1 : 0, br: (b + 1) / 2, fn: [8, ANK, 0], ff: [-15.5, 6.9, 62], an: [10, 60], af: [20, 52], cw: 22, coatA: [10, 36, 72, 88, 90], w: 14 });   // (the back skirt runs out along the stone behind him: a pool of hem, not a curtain)
  def('crouchIn', [{ d: 2, hip: [-1, 24.4], lean: 16, fn: [7, ANK, 0], ff: peel(-10, 30), an: [6, 44], af: [18, 30], cw: -8, w: 20 }, { d: 3, ...CR(), cw: 30 }], { coat: { rip: 1 } });
  def('crouch', Array.from({ length: 6 }, (_, i) => ({ d: 14, ...CR(Math.sin((i / 6) * Math.PI * 2)), cw: 22 + Math.sin((i / 6 - 0.2) * Math.PI * 2) * 2 })), { loop: true, coat: { rip: 0.6 } });
  def('crouchOut', [{ d: 2, hip: [-1, 22.4], lean: 18, fn: [7.5, ANK, 0], ff: peel(-11, 34), an: [8, 46], af: [20, 32], cw: 26, w: 18 }, { d: 2, hip: [-0.5, 29.5], lean: 4, fn: [6.5, ANK, 0], ff: peel(-6.5, 8), an: [-2, 38], af: [10, 18], cw: -6, w: 22 }]);

  // backdash: a hop. Push-off stamp, two frames with both heels off the floor, the rear heel catches, recover.
  // He goes back LOW, a glide more than a hop: the lead leg thrown out straight with its heel skimming, the rear knee
  // folded under him, the trunk laid back away from the danger and the chin kept on it; coat and scarf are left behind
  // in front of him and whip there until the rear heel catches.
  def('dash', [
    { d: 2, hip: [1, 27.4], lean: 6, hd: 4, fn: [7, ANK, 0], ff: peel(-5.5, 30), an: [-6, 50], af: [16, 40], cw: -6, w: 30 },
    { d: 6, hip: [-3.5, 23.6], lean: -18, hd: 14, fn: [18, 4.4, -18], ff: [-7, 8, 36], an: [44, 12], af: [-62, 22], handF: 'splay', cw: -64, coatA: [-16, -34, -48, -56, -60], panA: [-28, -56, -78, -92, -102], cwid: [1, 1, 0.92, 0.8, 0.66, 0.52], w: -14 },
    { d: 6, hip: [-5, 22], lean: -24, hd: 20, fn: [19.5, 3.8, -10], ff: [-8.5, 7, 22], an: [54, 8], af: [-76, 16], handF: 'splay', cw: -84, coatA: [-22, -44, -60, -70, -76], panA: [-36, -66, -90, -106, -118], cwid: [1, 1, 0.92, 0.8, 0.66, 0.52], w: -10 },
    { d: 4, hip: [-4, 23.8], lean: 2, hd: 6, fn: [10, ANK, -12], ff: [-10.5, ANK, 0], an: [26, 34], af: [-30, 44], cw: -56, w: 6 },
    { d: 4, hip: [-1.2, 30.2], lean: 2, fn: [6.5, ANK, 0], ff: [-6.5, ANK, 0], an: [2, 36], af: [4, 20], cw: -12, w: 20 },
  ], { coat: { rip: 4, freq: 2, lag: 0.6 } });

  // slide: the low kick. He drops onto his hip and goes in boot first: the lead leg out straight with the heel leading,
  // the other knee up, one hand skimming the stone behind him, the trunk laid right back. Nothing of him stands above
  // 30 px, so he fits the two-tile gaps the slide is for. The coat and scabbard trail flat along the floor.
  const SLD = (cw, b = 0) => ({ hip: [-5, 8.6], lean: -60 + b, headK: 'level', fn: [25.5, 4.6 + b * 0.2, -34], ff: [9, ANK, 6], kf: -1, hn: [-3.5, 13.5], handN: 'open', af: [58 + b * 2, 16], handF: 'fist', face: 'atk', cw, scab: 62 });
  def('slide', [
    { d: 2, hip: [-4.2, 9.6], lean: -56, headK: 'level', fn: [24, 5, -30], ff: [5, ANK, 8], kf: -1, an: [24, 44], af: [46, 30], handF: 'fist', face: 'atk', cw: 50 },   // already under 32 px on the way down
    { d: 5, ...SLD(84) }, { d: 5, ...SLD(92, 1.5) }, { d: 5, ...SLD(86) }, { d: 99, ...SLD(92, 1.5) },
  ], { coat: { rip: 3, freq: 2, lag: 0.5 } });
  // dive: the plunge. A tuck, then he drives straight down with his boots together and leading, toes pointed, both arms
  // swept back behind him, and the coat streaming straight up past his head like a flame.
  // The whole coat is still on him, as three tongues of one flame rooted at his belt: the back skirt, as wide there as
  // his back, stands up behind the trunk and is drawn out to a point well over his head (clen: the wind has it at full
  // stretch and more), the far skirt a second tail beside it, the near skirt a shorter one against his back to the
  // shoulder. The boots are staggered so both legs are read.
  const DV = (b) => ({ air: true, hip: [0, ST], lean: 11, hd: 12, fn: [4.5, -3, 66], ff: [-4.5, 5.5, 48], an: [-56 + b * 4, 12], af: [-38 - b * 4, 16], handN: 'open', handF: 'open', face: 'atk', cw: 170,
    coatA: [100, 142, 174, 192, 168].map((a, k) => a + b * k * 3.5), panA: [114, 150, 171, 181, 172].map((a, k) => a - b * k * 2), panFA: [90, 122, 150, 166, 186].map((a, k) => a - b * k * 3.5),
    cwid: [[1.5, 1.42, 1.16, 0.8, 0.46, 0.18], [1, 1, 0.9, 0.7, 0.48, 0.26], [1.9, 1.8, 1.4, 0.95, 0.6, 0.36]], clen: [1.46, 0.92, 1.1] });
  def('dive', [
    { d: 3, air: true, hip: [0, ST + 1], lean: 14, hd: 10, fn: [6, 12, 30], ff: [0, 13, 60], an: [-60, 70], af: [-30, 80], handN: 'fist', handF: 'fist', face: 'atk', cw: 100 },
    { d: 3, ...DV(0) }, { d: 3, ...DV(1) }, { d: 3, ...DV(0) }, { d: 99, ...DV(-1) },
  ], { coat: { rip: 8, freq: 2, lag: 0.5 } });
  // grapple: hauled to the briar by one hand: the near arm straight up the vine, the body hanging long under it and
  // swinging through, the legs trailing, the free arm out for balance
  def('grapple', [   // (the far arm takes the vine: it rises behind his head, so the face is never covered; `hf` is that hand)
    { d: 3, air: true, hip: [0, ST], lean: 6, hd: -14, fn: [5, 6, 30], ff: [-4, 4, 50], an: [-10, 40], hf: [5, -14.5], handN: 'open', handF: 'fist', cw: 20, hfOut: 1 },
    { d: 99, air: true, hip: [0, ST], lean: -8, hd: -16, fn: [1.5, 2.5, 46], ff: [-6, 5, 64], an: [-38, 24], hf: [3, -15.8], handN: 'splay', handF: 'fist', cw: 44, pk: -10, hfOut: 1 },
  ], { coat: { rip: 4, lag: 0.7 } });

  // hurt: the hips go first and the chin drops, then the head whips back as the sword arm is flung up and the other
  // folds across the gut; one knee comes up, the other leg trails
  def('hurt', [
    { d: 3, air: true, hip: [2.5, 29.6], lean: -13, hd: 22, face: 'hurt', fn: [7.5, 6, 8], ff: [-4.5, 2.6, 32], an: [-46, 56], afFront: true, hf: [-3.6, 9.6], handF: 'fist', cw: -26, w: 70 },
    { d: 4, air: true, hip: [1.5, 30.2], lean: -22, hd: -12, face: 'hurt', fn: [8.5, 11, 18], ff: [-7, 2, 52], an: [-122, 28], afFront: true, hf: [-4.4, 9], handF: 'fist', cw: -56, w: 118 },
    { d: 99, air: true, hip: [1, 30], lean: -17, hd: -6, face: 'hurt', fn: [7.5, 8.5, 22], ff: [-6.5, 1.6, 46], an: [-104, 40], afFront: true, hf: [-4, 9.4], handF: 'fist', cw: -40, w: 96 },
  ], { coat: { rip: 3 } });
  def('hurtLand', [
    { d: 4, hip: [-1, 25.5], lean: 15, hd: 4, face: 'hurt', fn: [6.5, ANK, 0], ff: peel(-8, 14), an: [22, 30], af: [-10, 50], cw: 30, w: -30 },
    { d: 4, hip: [-0.8, 29.4], lean: 6, fn: [6.5, ANK, 0], ff: [-6.5, ANK, 0], an: [4, 36], af: [4, 26], cw: -8, w: 8 },
  ]);
  def('flinch', [
    { d: 3, hip: [-2, 30.2], lean: -10, hd: 20, face: 'hurt', fn: [5, ANK, -10], ff: [-8.5, ANK, 0], an: [34, 84], afFront: true, hf: [-3, 8], handF: 'fist', cw: -16, w: 80 },
    { d: 4, hip: [-2.4, 30.4], lean: -7, hd: -6, face: 'hurt', fn: [5, ANK, 0], ff: [-8.5, ANK, 0], an: [26, 76], afFront: true, hf: [-2, 9], handF: 'fist', cw: -22, w: 66 },
    { d: 4, hip: [-1.4, 30.8], lean: 0, fn: [6, ANK, 0], ff: [-7, ANK, 0], an: [6, 50], af: [6, 24], cw: -6, w: 40 },
  ]);

  // death: thrown back and held in the air until the floor arrives; then the landing is played on the stone:
  // shoulders hit with the legs still up, a small bounce, the legs drop one after the other, the arm flops, the head
  // rolls, and the coat settles last. His hands are empty: no weapon falls with him.
  def('deathAir', [   // he turns over slowly along the whole arc (4 + 4 + 7 ticks rising, the rest falling); the limbs are left behind, low on the way up and high on the way down
    { d: 4, air: true, hip: [2, 28], lean: -22, hd: -14, face: 'hurt', fn: [10.5, 8, 4], ff: [-1, 2.6, 38], an: [-128, 22], af: [58, 28], handF: 'splay', cw: -50, scab: -30, w: 126 },
    { d: 4, air: true, hip: [2.5, 24], lean: -37, hd: -16, face: 'hurt', fn: [15, 10.5, -6], ff: [5, 3.6, 28], an: [-150, 30], af: [74, 22], handF: 'splay', cw: -68, scab: -50, w: 150 },
    { d: 7, air: true, hip: [3, 19.5], lean: -50, hd: -18, face: 'hurt', fn: [18.5, 13, -14], ff: [10.5, 6, 16], an: [176, 26], af: [90, 18], handF: 'splay', cw: -84, scab: -70, w: 124 },
    { d: 5, hip: [3, 15.5], lean: -63, headK: 'back', face: 'hurt', fn: [20.5, 19, -26], ff: [15, 11.5, 2], an: [150, 16], af: [106, 16], handF: 'splay', cw: -96, scab: -90, w: 108 },
    { d: 5, hip: [3.2, 12], lean: -76, headK: 'lie', face: 'hurt', fn: [20, 22.5, -40], ff: [16.5, 16, -14], an: [140, 4], af: [122, 14], handF: 'splay', cw: -104, scab: -100, w: 96 },
    { d: 99, hip: [3.6, 9.6], lean: -90, headK: 'lie', face: 'hurt', fn: [18.5, 25, -52], ff: [16, 19.5, -24], an: [146, -10], af: [130, 10], handF: 'splay', cw: -108, scab: -104, w: 108 },
  ], { coat: { rip: 2, lag: 0.6 } });
  const LIE = { hip: [3, 4.8], lean: -90, headK: 'lie', face: 'hurt', handN: 'open', handF: 'open', scab: -106 }, flat = [-82, -88, -90, -90, -90];
  def('deathLand', [
    { d: 2, ...LIE, hip: [4, 9.5], lean: -106, fn: [19, 21, -30], ff: [15, 14, -6], an: [150, -30], af: [96, 30], handF: 'splay', coatA: [-60, -70, -76, -80, -84], panA: [-40, -52, -62, -70, -76], w: 110 },
    { d: 3, ...LIE, hip: [3.4, 7.8], fn: [21, 15, -24], ff: [17, 10, -4], an: [120, -20], af: [84, 36], handF: 'splay', coatA: [-70, -80, -86, -90, -92], panA: [-52, -64, -74, -80, -84], w: 45 },
    { d: 4, ...LIE, fn: [30.5, 3.1, -80], ff: [18, 10.5, -8], an: [100, -8], af: [80, 40], coatA: flat, panA: [-64, -76, -82, -86, -88], w: -18 },
    { d: 4, ...LIE, fn: [30.5, 3.1, -80], ff: [27.5, 3.3, -62], an: [88, 4], af: [82, 44], coatA: flat, panA: [-74, -82, -86, -88, -90], w: 14 },
    { d: 5, ...LIE, fn: [30.5, 3.1, -80], ff: [27.5, 3.3, -62], an: [84, 8], afFront: true, hf: [9, 0.6], coatA: flat, panA: [-80, -86, -88, -90, -90], w: 0 },
    { d: 6, ...LIE, face: 'dead', hy: 2, fn: [30.5, 3.1, -80], ff: [27.5, 3.3, -62], an: [84, 8], afFront: true, hf: [9, 0.6], coatA: flat, panA: [-84, -88, -90, -90, -90], w: 0 },
    { d: 99, ...LIE, face: 'dead', hy: 2, fn: [30.5, 3.1, -80], ff: [27.5, 3.3, -62], an: [84, 8], afFront: true, hf: [9, 0.6], coatA: flat, panA: [-88, -90, -90, -90, -90], w: 0 },
  ]);

  // ---- attacks. Upper bodies are keyed per class (hn = sword hand from the shoulder, w = blade angle); the legs and
  // pelvis are keyed per stance and act under every one of them. smear = the one frame where a crescent replaces the blade.
  const LG = {
    stand: (hips, feet) => (k, i) => ({ hip: hips[i], ...(feet[i] || {}) }),
    crouch: () => (k) => ({ hip: [-1 + (k.lean - 10) * 0.18, 16.8 - Math.max(0, k.lean - 10) * 0.05], lean: Math.max(22, k.lean + 9), hd: (k.hd || 0) - 8, fn: [8, ANK, 0], ff: [-15.5, 6.9, 62], coatA: [10, 36, 72, 88, 90] }),   // every crouched blow is struck from the same fold
    air: (feet) => (k, i) => ({ hip: [0, ST], air: true, cw: k.cw + 40, ...feet[i] }),
  };
  const atk = (name, U, legs, o = {}) => def(name, U.map((k, i) => ({ handN: 'grip', ...k, ...legs(k, i), face: i < U.length - 2 ? 'atk' : 'n', ...(o.grip2 ? { grip2: true } : {}) })), { coat: { rip: 1.5, lag: 0.7 } });
  const F0 = { fn: [6, ANK, 0], ff: [-6, ANK, 0] };

  // slash: the one-handed sword. A short wind-up with the blade raised over his shoulder behind his head, one smear
  // as it whips over the top, and the extreme HELD: the arm at full stretch and the blade straight out level in front of
  // him at chest height (low enough to meet a hunched corpse), carrying the arm on, its whole length reaching ahead. Then it draws back to guard (21 ticks).
  // The grip runs through his fist with the blade out of the thumb side, so the blade is only ever the forearm carried on,
  // give or take what a wrist can bend: never hanging down out of the bottom of the fist, never jabbed downward.
  const SL = [
    { d: 3, hn: [-4, -11], w: 135, lean: -6, tw: 0.5, open: 0.4, af: [34, 40], cw: -10 },                                // wound up: the hand by his ear, the blade up and back over the shoulder
    { d: 2, hn: [1, -13], w: 115, lean: -2, tw: 0.3, open: 1, af: [16, 44], cw: -4 },                                    // the elbow leads forward, the blade still raised
    { d: 2, hn: [15, 1], w: 0, lean: 12, tw: 0.3, open: 1.4, hd: 8, af: [-18, 44], cw: 8, smear: [115, 0], hit: 1 },      // it whips over the top
    { d: 4, hn: [14.5, 6], w: -4, lean: 14, tw: 0.2, open: 0.8, hd: 6, af: [-38, 38], cw: 18, hit: 1, rem: 1 },          // EXTREME, held: arm at full stretch, the blade level at his chest, straight out ahead
    { d: 3, hn: [14, 7.5], w: -10, lean: 15, tw: 0.3, open: 0.5, hd: 6, af: [-44, 34], cw: 24, hit: 1 },                  // a hair of overshoot
    { d: 3, hn: [12, 7.5], w: -6, lean: 12, tw: 0.4, open: 0.2, af: [-38, 36], cw: 18 },                                 // still out, and it starts to draw back
    { d: 2, hn: [9, 7], w: 10, lean: 8, tw: 0.3, af: [-18, 30], cw: 10 },
    { d: 2, hn: [5, 7], w: 30, lean: 4, tw: 0.1, af: [2, 20], cw: 4 },                                                   // back to guard; then his hand is empty again
  ];
  // crush: the one-handed mace, swung the same way as the sword with more heave: raised over his shoulder behind his head,
  // over the top, and HELD out at full stretch with the head just under level where the weight of it pulls; then drawn back
  const CRU = [
    { d: 5, hn: [-4.5, -10.5], w: 140, lean: -10, tw: 0.7, open: 0.6, af: [38, 40], cw: -14 },
    { d: 3, hn: [1, -13], w: 118, lean: -5, tw: 0.4, open: 1, af: [20, 44], cw: -8 },
    { d: 2, hn: [15, 1], w: -8, lean: 13, tw: 0.3, open: 1.4, hd: 8, af: [-18, 44], cw: 8, smear: [118, -8], hit: 1 },
    { d: 4, hn: [14.5, 6], w: -10, lean: 16, tw: 0.2, open: 0.8, hd: 6, af: [-38, 38], cw: 18, hit: 1, rem: 1 },
    { d: 4, hn: [14, 7.5], w: -16, lean: 18, tw: 0.3, open: 0.5, hd: 8, af: [-46, 34], cw: 28, hit: 1 },             // the weight of the head carries it a touch lower
    { d: 3, hn: [12, 8], w: -12, lean: 14, tw: 0.4, af: [-38, 36], cw: 20 },
    { d: 3, hn: [9, 7.5], w: 6, lean: 9, tw: 0.3, af: [-18, 30], cw: 10 },
    { d: 3, hn: [5, 7], w: 26, lean: 4, tw: 0.1, af: [2, 20], cw: 4 },
  ];
  atk('slash_stand', SL, LG.stand([[-2, 30.6], [-0.5, 30.8], [5.5, 28.8], [6, 28.4], [6.4, 28.2], [5.5, 28.8], [2.5, 30.2], [0.5, 31]],
    [F0, F0, { fn: [9, 4.4, -8], ff: peel(-6, 18) }, { fn: [10, ANK, 0], ff: peel(-6, 26) }, { fn: [10, ANK, 0], ff: peel(-6, 30) }, { fn: [10, ANK, 0], ff: peel(-6, 24) }, { fn: [8, 3.6, 0], ff: peel(-6, 8) }, F0]));   // a half step into the cut, and back
  atk('slash_air', SL, LG.air([{ fn: [6, 11, 22], ff: [-4, 8.5, 56] }, { fn: [6.5, 12, 18], ff: [-4.5, 9, 58] }, { fn: [9, 6, -6], ff: [-8, 7, 64] }, { fn: [10.5, 3.5, -14], ff: [-10, 8, 70] }, { fn: [10, 3, -12], ff: [-10.5, 8.5, 70] }, { fn: [9, 4, -8], ff: [-9, 8, 64] }, { fn: [7, 6.5, 6], ff: [-6.5, 8, 58] }, { fn: [6, 8.5, 16], ff: [-5, 8, 54] }]));
  atk('crush_stand', CRU, LG.stand([[-2, 30.6], [-0.5, 30.8], [5.5, 28.8], [6, 28.4], [6.4, 28.2], [5.5, 28.8], [2.5, 30.2], [0.5, 31]],
    [F0, F0, { fn: [9, 4.4, -8], ff: peel(-6, 18) }, { fn: [10, ANK, 0], ff: peel(-6, 26) }, { fn: [10, ANK, 0], ff: peel(-6, 30) }, { fn: [10, ANK, 0], ff: peel(-6, 24) }, { fn: [8, 3.6, 0], ff: peel(-6, 8) }, F0]));
  atk('crush_air', CRU, LG.air([{ fn: [6, 11, 22], ff: [-4, 8.5, 56] }, { fn: [6.5, 12, 18], ff: [-4.5, 9, 58] }, { fn: [9, 6, -6], ff: [-8, 7, 64] }, { fn: [10.5, 3.5, -14], ff: [-10, 8, 70] }, { fn: [10, 3, -12], ff: [-10.5, 8.5, 70] }, { fn: [9, 4, -8], ff: [-9, 8, 64] }, { fn: [7, 6.5, 6], ff: [-6.5, 8, 58] }, { fn: [6, 8.5, 16], ff: [-5, 8, 54] }]));
  // crouching: the same swing kept low: raised over the shoulder, over the top and held out level at knee height
  const SLC = [
    { d: 3, hn: [-3, -9], w: 135, lean: 2, tw: 0.7, af: [34, 40], cw: 10 },
    { d: 2, hn: [2, -10.5], w: 115, lean: 6, tw: 0.4, af: [20, 44], cw: 12 },
    { d: 2, hn: [15, 1], w: 0, lean: 15, tw: 0.4, af: [-10, 50], cw: 22, smear: [115, 0], hit: 1 },
    { d: 3, hn: [15, 3.5], w: -4, lean: 17, tw: 0.4, af: [-30, 44], cw: 28, hit: 1, rem: 1 },
    { d: 3, hn: [14.6, 4.5], w: -8, lean: 18, tw: 0.4, af: [-36, 40], cw: 30, hit: 1 },
    { d: 3, hn: [12.5, 5], w: -5, lean: 16, tw: 0.4, af: [-30, 42], cw: 26 },
    { d: 2, hn: [9, 5], w: 12, lean: 13, tw: 0.2, af: [-6, 44], cw: 20 },
    { d: 2, hn: [5, 6], w: 28, lean: 11, tw: 0, af: [14, 44], cw: 17 },
  ];
  atk('slash_crouch', SLC, LG.crouch());
  atk('crush_crouch', SLC.map((k, i) => ({ ...k, d: [5, 3, 2, 2, 5, 4, 3, 3][i] })), LG.crouch());

  // heavy: two hands on the claymore. Up on the toes with it raised over his head, the stomp, the blade brought over the
  // top and down in front of him, a bounce, and back to guard (31 ticks)
  const HV = [
    { d: 4, hn: [-2, 3], w: 142, lean: -3, tw: 0.4, cw: -6 },                                                           // both hands haul it up off the hip
    { d: 6, hn: [-6.5, -8.5], w: 162, lean: -15, tw: 0.9, open: 0.8, hd: 6, cw: -18 },                                   // COILED: the hilt by his rear ear, the blade laid back behind the shoulder, the weight on the back foot
    { d: 2, hn: [12.5, -1.5], w: -26, lean: 14, tw: 0, open: 1.3, hd: 10, cw: 4, smear: [162, -26], hit: 1 },              // over the top: the whole half circle in one frame
    { d: 3, hn: [13.5, 10], w: -56, lean: 35, tw: -0.6, open: 0.5, hd: -8, cw: 44, hit: 1, rem: 1 },                    // it LANDS, the point down at the stone: the trunk drops after it, the coat is thrown up behind
    { d: 5, hn: [13, 6.5], w: -38, lean: 31, tw: -0.6, hd: -10, cw: 64, hit: 1 },                                         // and rebounds off it a hand's breadth, where he holds it                                                   // HELD, bowed over the blade
    { d: 5, hn: [11.5, 8.5], w: -46, lean: 22, tw: -0.5, cw: 30 },                                                       // the weight of it: he is slow to come off it
    { d: 4, hn: [7.5, 9], w: -14, lean: 11, tw: -0.2, cw: 14 },
    { d: 3, hn: [4.5, 9], w: 18, lean: 4, tw: 0.2, cw: 4 },
  ];
  atk('heavy_stand', HV, LG.stand([[-1.5, 31], [-5, 29.4], [3.5, 29.4], [7, 23.2], [7.2, 24], [5, 26], [2.2, 29.4], [0.5, 31]],
    [F0, { fn: peel(6, 20), ff: [-9, ANK, 0] }, { fn: [12, 6.5, -12], ff: peel(-9, 16) }, { fn: [15, ANK, 0], ff: peel(-9, 34) }, { fn: [15, ANK, 0], ff: peel(-9, 36) }, { fn: [15, ANK, 0], ff: peel(-9, 24) }, { fn: [10, 4.4, 0], ff: [-8, 4.4, 12] }, { fn: [7, ANK, 0], ff: [-6, ANK, 0] }]), { grip2: true });   // back onto the rear foot, a full step into the blow, and the rear heel comes off the stone as it lands
  atk('heavy_air', HV, LG.air([{ fn: [6, 10, 20], ff: [-4, 8.5, 56] }, { fn: [7, 14, 14], ff: [-2, 12, 60] }, { fn: [9, 10, 0], ff: [-4, 9, 52] }, { fn: [10.5, 8.5, -6], ff: [-4.5, 10.5, 58] }, { fn: [10.5, 8, -4], ff: [-5, 10.5, 60] }, { fn: [9, 7.5, 4], ff: [-4.5, 9.5, 54] }, { fn: [7, 7, 10], ff: [-4.5, 8, 50] }, { fn: [6, 8.5, 16], ff: [-5, 8, 54] }]), { grip2: true });   // the knees drawn up under the blow
  atk('heavy_crouch', [
    { d: 5, hn: [5, 1], w: 56, lean: 8, tw: 0.3, cw: 12 },
    { d: 4, hn: [1.5, -5], w: 80, lean: 2, tw: 0.5, cw: 8 },
    { d: 2, hn: [11, 2], w: -6, lean: 14, tw: -0.2, cw: 16, smear: [80, -6], hit: 1 },
    { d: 2, hn: [13, 7.5], w: -14, lean: 22, tw: -0.6, cw: 24, hit: 1, rem: 1 },
    { d: 5, hn: [12.6, 8.6], w: -16, lean: 24, tw: -0.6, cw: 30, hit: 1 },
    { d: 4, hn: [12.6, 7.8], w: -12, lean: 21, cw: 24 },
    { d: 4, hn: [10.5, 8.5], w: 2, lean: 15, cw: 20 },
    { d: 4, hn: [8.6, 10], w: 14, lean: 11, cw: 17 },
  ], LG.crouch(), { grip2: true });

  // thrust: a true lunge. The rear foot never moves; the hips travel, the front foot flies out and lands, and he
  // recovers back along the same line to en garde (20 ticks)
  const TU = [
    { d: 4, hn: [3, 8], w: 6, lean: -9, tw: 0.9, af: [34, 58], handF: 'open', cw: -12 },                                  // en garde, sat back on the rear leg: the hilt at his hip, the point lined up, the free hand out over it
    { d: 2, hn: [11, 3.4], w: 0, lean: 12, tw: -0.6, af: [-62, 26], cw: 12, smear: 1, hit: 1 },
    { d: 5, hn: [15.8, 2.4], w: 0, lean: 24, tw: -1.1, hd: -10, af: [-100, 6], handF: 'open', cw: 30, hit: 1, rem: 1 },   // THE LUNGE, held: the trunk in profile behind the point, the rear arm thrown straight back
    { d: 3, hn: [15.6, 2.8], w: 0, lean: 22, tw: -1.1, hd: -8, af: [-96, 8], handF: 'open', cw: 22, hit: 1 },
    { d: 4, hn: [9, 4.4], w: 2, lean: 9, tw: -0.2, af: [-44, 38], cw: 8 },
    { d: 4, hn: [4, 6.4], w: 10, lean: 1, tw: 0.4, af: [-10, 40], cw: 2 },
  ];
  atk('thrust_stand', TU, LG.stand([[-4.5, 29.4], [4, 27.8], [14.5, 21], [14.7, 20.6], [7, 26.4], [1, 30.6]],
    [{ fn: [7, ANK, 0], ff: [-6, ANK, 0] }, { fn: [15, 5.2, -14], ff: [-6, ANK, 0] }, { fn: [25, ANK, 0], ff: [-6, ANK, 0] }, { fn: [25, ANK, 0], ff: [-6, ANK, 0] }, { fn: [16, 7, -12], ff: [-6, ANK, 0] }, { fn: [8, ANK, 0], ff: [-6, ANK, 0] }]));   // the front knee bends deep over the boot, the rear leg is a straight line to the planted foot
  atk('thrust_air', TU, LG.air([{ fn: [6, 10, 20], ff: [-4, 8.5, 56] }, { fn: [3, 7, 40], ff: [-7, 9, 66] }, { fn: [-2, 5.5, 58], ff: [-11, 9.5, 78] }, { fn: [-2.5, 5.5, 60], ff: [-11.5, 9.5, 78] }, { fn: [2, 6.5, 40], ff: [-8, 9, 66] }, { fn: [5.5, 8.5, 18], ff: [-5, 8, 54] }]));
  atk('thrust_crouch', [
    { d: 4, hn: [-3, 9], w: 2, lean: 6, tw: 0.8, af: [30, 44], cw: 12 },
    { d: 2, hn: [11, 8], w: 0, lean: 18, tw: -0.5, af: [-10, 50], cw: 20, smear: 1, hit: 1 },
    { d: 5, hn: [15.6, 7], w: 0, lean: 27, tw: -1, af: [-92, 10], handF: 'open', cw: 30, hit: 1, rem: 1 },
    { d: 3, hn: [15.4, 7.4], w: 0, lean: 26, tw: -1, af: [-88, 12], handF: 'open', cw: 26, hit: 1 },
    { d: 4, hn: [10, 8.6], w: 4, lean: 16, tw: -0.2, af: [-10, 46], cw: 20 },
    { d: 4, hn: [8.6, 10], w: 12, lean: 11, tw: 0, af: [16, 44], cw: 17 },
  ], LG.crouch());

  // stab: no wind-up to speak of (one tick), the shoulder driven in behind the fist, the other hand kept up at the jaw; 11 ticks
  const SB = [
    { d: 1, hn: [1, 4], w: 8, lean: 2, tw: 0.4, af: [30, 110], handF: 'fist', cw: 0 },
    { d: 2, hn: [12, 2.6], w: 0, lean: 12, tw: -0.6, af: [26, 116], handF: 'fist', cw: 10, smear: 1, hit: 1 },
    { d: 3, hn: [15.6, 2.4], w: 0, lean: 17, tw: -1, hd: -4, af: [22, 120], handF: 'fist', cw: 16, hit: 1, rem: 1 },
    { d: 2, hn: [9, 3.8], w: 6, lean: 8, tw: -0.2, af: [26, 112], handF: 'fist', cw: 8 },
    { d: 3, hn: [5, 5.4], w: 20, lean: 2, tw: 0.2, af: [10, 40], cw: 3 },
  ];
  atk('stab_stand', SB, LG.stand([[0, 30.4], [2.6, 28.6], [4.4, 27.6], [2.2, 29.6], [0.5, 31]], [F0, { fn: [9, 4.2, -8], ff: peel(-6, 10) }, { fn: [10.5, ANK, 0], ff: peel(-6, 22) }, { fn: [10.5, ANK, 0], ff: peel(-6, 8) }, { fn: [7, 3.5, 0], ff: [-6, ANK, 0] }]));
  atk('stab_air', SB, LG.air([{ fn: [6, 11, 22], ff: [-4, 8.5, 56] }, { fn: [8, 7, 0], ff: [-7, 8, 62] }, { fn: [9.5, 4.5, -10], ff: [-9.5, 8.5, 70] }, { fn: [8, 6, 0], ff: [-7.5, 8, 62] }, { fn: [6, 8.5, 16], ff: [-5, 8, 54] }]));
  atk('stab_crouch', [
    { d: 1, hn: [0, 9], w: 10, lean: 8, tw: 0.5, af: [28, 44], cw: 14 },
    { d: 2, hn: [11, 8], w: 0, lean: 15, tw: -0.4, af: [0, 50], cw: 20, smear: 1, hit: 1 },
    { d: 3, hn: [15.2, 7.4], w: 0, lean: 20, tw: -0.8, af: [-30, 44], cw: 24, hit: 1, rem: 1 },
    { d: 2, hn: [10, 8.6], w: 6, lean: 14, af: [0, 46], cw: 20 },
    { d: 3, hn: [8.6, 10], w: 14, lean: 11, af: [16, 44], cw: 17 },
  ], LG.crouch());

  // whip: the arm is cocked back behind his head with the trunk coiled away and the lash hanging down his back; it comes
  // over, and SNAPS out dead level and taut with a crack at the tip; a wave runs back down it, and it falls.
  // `lash` = points from the hand as fractions of the whip's length (x ahead, y down).
  const WH = (dy) => [
    { d: 3, hn: [-7, -9 + dy], w: 150, lean: -12, tw: 0.8, open: 0.6, hd: 6, af: [40, 44], cw: -14, lash: [[-0.1, 0.05], [-0.22, 0.22], [-0.26, 0.42], [-0.2, 0.56]] },
    { d: 2, hn: [-1, -13 + dy], w: 95, lean: -5, tw: 0.4, open: 1, af: [22, 44], cw: -8, lash: [[-0.14, -0.18], [-0.38, -0.2], [-0.56, -0.04], [-0.62, 0.16]] },      // the stock is over his head, the lash still behind
    { d: 2, hn: [9, -8 + dy], w: 40, lean: 8, tw: 0.3, open: 1.3, hd: 8, af: [-14, 44], cw: 8, lash: [[0.1, -0.26], [0.4, -0.4], [0.74, -0.3], [0.93, -0.1]], hit: 1 },  // it comes OVER in a high arc
    { d: 2, hn: [15.2, 1 + dy], w: 0, lean: 17, tw: -0.6, open: 0.4, hd: -4, af: [-70, 22], handF: 'open', cw: 22, lash: [[0.25, 0], [0.5, 0], [0.75, 0], [1, 0]], crack: 1, streak: 1, hit: 1 },   // THE SNAP: the arm thrown out straight, the lash one taut level streak of light, the crack at its tip
    { d: 2, hn: [15, 1.2 + dy], w: 0, lean: 16, tw: -0.6, open: 0.4, hd: -4, af: [-66, 24], handF: 'open', cw: 20, lash: [[0.25, 0], [0.5, 0], [0.75, 0], [1, 0]], crack: 1, hit: 1 },             // held taut a moment: the lash itself, the star dying at its tip
    { d: 3, hn: [14.6, 1.6 + dy], w: 0, lean: 15, tw: -0.5, af: [-56, 30], handF: 'open', cw: 16, lash: [[0.22, 0.05], [0.46, -0.06], [0.7, 0.07], [0.92, 0.01]], hit: 1 },             // the wave runs back along it
    { d: 3, hn: [10, 7 + dy], w: -50, lean: 12, tw: 0.2, af: [-30, 36], cw: 12, lash: [[0.2, 0.14], [0.42, 0.34], [0.58, 0.52], [0.64, 0.66]] },                          // and it falls
    { d: 3, hn: [3, 10.5 + dy], w: -100, lean: 6, tw: 0.2, af: [-4, 24], cw: 6, lash: [[0.05, 0.12], [0.12, 0.24], [0.14, 0.36]] },
  ];
  const H6 = [[-2, 30.6], [-0.5, 30.8], [5, 29], [5.6, 28.6], [3, 30], [0.5, 31]], FT6 = [F0, F0, { fn: [9, 4.4, -8], ff: peel(-6, 18) }, { fn: [10, ANK, 0], ff: peel(-6, 26) }, { fn: [8, 3.6, 0], ff: peel(-6, 8) }, F0];
  const AIR6 = [{ fn: [6, 11, 22], ff: [-4, 8.5, 56] }, { fn: [6.5, 12, 18], ff: [-4.5, 9, 58] }, { fn: [9, 6, -6], ff: [-8, 7, 64] }, { fn: [10, 3.5, -12], ff: [-10, 8, 70] }, { fn: [8, 5.5, 0], ff: [-7.5, 8, 62] }, { fn: [6, 8.5, 16], ff: [-5, 8, 54] }];
  const H7 = [[-3, 30.4], [-1, 30.8], [4.5, 29], [7, 27.4], [7, 27.4], [6.6, 27.8], [3, 30], [0.5, 31]], FT7 = [{ fn: peel(6, 12), ff: [-6, ANK, 0] }, F0, { fn: [9.5, 4.6, -8], ff: peel(-6, 16) }, { fn: [12, ANK, 0], ff: peel(-6, 30) }, { fn: [12, ANK, 0], ff: peel(-6, 30) }, { fn: [12, ANK, 0], ff: peel(-6, 26) }, { fn: [8.5, 4.4, 0], ff: peel(-6, 8) }, F0];
  const AIR7 = [AIR6[0], AIR6[1], AIR6[2], AIR6[3], AIR6[3], { fn: [10, 4, -10], ff: [-9.5, 8, 68] }, AIR6[4], AIR6[5]];
  atk('whip_stand', WH(0), LG.stand(H7, FT7)); atk('whip_air', WH(0), LG.air(AIR7));
  atk('whip_crouch', WH(6).map((k) => ({ ...k, lean: k.lean + 8, cw: k.cw + 12 })), LG.crouch());
  // throw: wound up over the shoulder with the free hand out at the mark, over the top, and it leaves the hand in front
  // of his chest on the third frame (`gone`): the game flies it from there. The arm carries on down across the body and
  // the shoulders turn right through after it.
  const TH = (dy) => [
    { d: 3, hn: [-7, -7 + dy], w: 140, lean: -10, tw: 0.7, open: 0.6, af: [66, 14], handF: 'open', cw: -12 },
    { d: 2, hn: [0, -12.5 + dy], w: 100, lean: -3, tw: 0.3, open: 1, af: [40, 30], handF: 'open', cw: -4 },
    { d: 2, hn: [15.8, 0.5 + dy], w: 0, lean: 16, tw: -1.7, open: 0.6, hd: -2, af: [-52, 30], handN: 'open', cw: 12, hit: 1, gone: 1 },   // the RELEASE: the arm at full stretch from a shoulder turned right round to the front
    { d: 4, hn: [11, 11 + dy * 0.5], w: -30, lean: 23, tw: -1.9, hd: 6, af: [-76, 16], handN: 'open', cw: 26, gone: 1 },                 // it carries on down across his body, the shoulders turned through
    { d: 3, hn: [6, 11 + dy * 0.4], w: -60, lean: 11, tw: -0.4, af: [-30, 30], handN: 'open', cw: 10, gone: 1 },
    { d: 3, hn: [2, 10 + dy * 0.4], w: -80, lean: 4, tw: 0.1, af: [2, 20], cw: 4, gone: 1 },
  ];
  const H6T = [[-4.5, 29.6], [-2.5, 30.2], [6, 28.4], [7.4, 27], [3, 29.8], [0.5, 31]], FT6T = [{ fn: peel(6, 14), ff: [-9, ANK, 0] }, { fn: [6, ANK, 0], ff: [-9, ANK, 0] }, { fn: [10, 4.4, -8], ff: peel(-9, 20) }, { fn: [11.5, ANK, 0], ff: peel(-9, 32) }, { fn: [8.5, 3.6, 0], ff: [-8, 4.4, 12] }, F0];   // the rear foot goes back under the wind-up and is drawn home at the end
  atk('throw_stand', TH(0), LG.stand(H6T, FT6T)); atk('throw_air', TH(0), LG.air(AIR6));
  atk('throw_crouch', TH(6).map((k) => ({ ...k, lean: k.lean + 8, cw: k.cw + 12 })), LG.crouch());
  // shoot: the duellist. He turns side-on, the pistol arm comes up dead straight and level from the shoulder, the other
  // fist behind his back; it fires on the third frame, the muzzle kicks up and his shoulders go back with it, and he
  // brings it level again before it comes down. (The ball leaves at the height of his hand: src/magic.js loose.)
  const SH = (dy) => [
    { d: 4, hn: [8, 4 + dy], w: -30, lean: 0, tw: 0.2, af: [10, 20], cw: 2 },
    { d: 4, hn: [15.5, 0.5 + dy], w: 0, lean: -2, tw: -1.8, hd: 2, hf: [-4.5, 10.5], handF: 'fist', cw: 4 },
    { d: 2, hn: [14.6, -0.6 + dy], w: 10, lean: -5, tw: -1.7, hd: 0, hf: [-4.5, 10.5], handF: 'fist', cw: -4, hit: 1 },   // it FIRES: the muzzle has already begun to jump (the game lays the flash on it)
    { d: 4, hn: [11.5, -5 + dy], w: 30, lean: -11, tw: -1.3, hd: -8, hf: [-4, 10.5], handF: 'fist', cw: -16 },          // the kick: the barrel up, the shoulders rocked back over the rear foot
    { d: 6, hn: [15, 0.5 + dy], w: 4, lean: -2, tw: -1.5, hf: [-4.5, 10.5], handF: 'fist', cw: 0 },
    { d: 5, hn: [4, 8 + dy], w: -70, lean: 2, tw: 0.1, af: [8, 16], cw: 2 },
  ];
  const FB = { fn: [8.5, ANK, 0], ff: [-12, ANK, 0] }, H6S = [[-1, 30.8], [-2, 29.4], [-2.4, 29.4], [-4.4, 29.2], [-2.4, 29.6], [-1, 30.6]], FT6S = [{ fn: [6, ANK, 0], ff: [-9, 4.6, 10] }, FB, FB, { fn: [8.5, ANK, -14], ff: [-12, ANK, 0] }, FB, { fn: [7, ANK, 0], ff: [-9, 4.6, 10] }];   // a duellist's feet: the rear one set well back as the arm comes up, the front toe lifting with the kick
  atk('shoot_stand', SH(0), LG.stand(H6S, FT6S)); atk('shoot_air', SH(0), LG.air(AIR6));
  atk('shoot_crouch', SH(5).map((k) => ({ ...k, lean: k.lean + 12, cw: k.cw + 12 })), LG.crouch());
  // bow: braced, the feet wide and the weight back. The bow hand comes up with an arrow laid on and goes out straight;
  // the far hand draws the string back to the corner of his jaw and holds, looses (the string snaps forward, the hand
  // flies open behind his ear), and the bow is a while coming down. The bake draws the bow and its string to the far hand
  // on every frame (tools/art/packs/arms.mjs).
  const BW = (dy) => [   // bowFar: the bow is in the lead (far) hand, which `hd` then marks; the near hand is the one on the string (`hf`)
    { d: 4, hf: [6, 7 + dy], w: -22, lean: 2, tw: 0.2, hn: [12.5, 7.5 + dy], elN: true, handF: 'fist', cw: 2, bow: 'nock', bowFar: 1 },
    { d: 6, hf: [15.5, 0.5 + dy], w: 0, lean: -7, tw: -0.3, hd: 2, hn: [8.5, -3.6 + dy], elN: true, handF: 'fist', cw: -4, bow: 'draw', bowFar: 1 },
    { d: 2, hf: [15.5, 0.5 + dy], w: 0, lean: -8, tw: -0.3, hd: 2, hn: [7, -3.8 + dy], elN: true, handN: 'open', handF: 'fist', cw: -8, hit: 1, bow: 'rest', bowFar: 1 },   // LOOSED: the string is forward, the arrow gone, the hand open at his jaw
    { d: 4, hf: [15, 0 + dy], w: 4, lean: -10, tw: -0.1, hd: -2, hn: [1.5, -4 + dy], elN: true, handN: 'open', handF: 'fist', cw: -12, bow: 'rest', bowFar: 1 },
    { d: 6, hf: [13, 3 + dy], w: 0, lean: -2, tw: 0.3, an: [-14, 34], handN: 'open', handF: 'fist', cw: 0, bow: 'rest', bowFar: 1 },
    { d: 5, hf: [5, 9 + dy], w: -60, lean: 2, tw: 0.1, an: [-8, 16], handN: 'open', handF: 'fist', cw: 2, bow: 'rest', bowFar: 1 },
  ];
  atk('bow_stand', BW(0), LG.stand(H6S, FT6S)); atk('bow_air', BW(0), LG.air(AIR6));
  atk('bow_crouch', BW(5).map((k) => ({ ...k, lean: k.lean + 12, cw: k.cw + 12 })), LG.crouch());

  // casting: the far hand is thrown out open, the near arm back for balance (the game holds this while a spell leaves
  // him). He can cast wherever he can stand, crouch, run or jump, so the same arms are keyed over each: `cast` standing,
  // `castCrouch` on one knee, `castAir` in the air and `castRun` over the run cycle frame for frame (his stride is not broken).
  const CA = [{ an: [8, 96], af: [14, 118], handN: 'fist', handF: 'fist' }, { an: [-44, 22], af: [82, 10], handN: 'fist', handF: 'splay' }];   // both hands gathered at the breastbone, then the palm thrown out
  def('cast', [
    { d: 3, hip: [-1, 30.2], lean: -3, tw: 0.5, fn: [6.5, ANK, 0], ff: [-6, ANK, 0], ...CA[0], cw: -4 },
    { d: 99, hip: [1.6, 29.4], lean: 11, tw: 0.8, hd: -4, fn: [8, ANK, 0], ff: peel(-6.5, 12), ...CA[1], cw: 22 },
  ], { coat: { rip: 1.5 } });
  def('castCrouch', [{ d: 3, ...CR(), ...CA[0], lean: 18, cw: 16 }, { d: 99, ...CR(), ...CA[1], lean: 26, cw: 28 }], { coat: { rip: 1 } });
  def('castAir', [
    { d: 3, air: true, hip: [0, ST], lean: -4, tw: 0.5, fn: [6, 10, 20], ff: [-4, 8.5, 56], ...CA[0], cw: 40 },
    { d: 99, air: true, hip: [0, ST], lean: 8, tw: 0.8, hd: -4, fn: [7, 8, 8], ff: [-6.5, 9, 64], ...CA[1], cw: 66 },
  ], { coat: { rip: 3 } });
  def('castRun', RAW.run.f.map((f) => ({ ...f, ...CA[1], tw: 0.7, hd: -6 })), { loop: true, coat: { rip: 6, freq: 2 } });
  // No weapon is carried in the hand: it is drawn only for the length of an attack, as in the games this one answers to.
  return A;
}
const RUNW = -152; // at a run the blade trails low behind him

// ---------------------------------------------------------------- weapons
// Each weapon is rasterised straight onto the grid at every allowed angle, grip at the origin. u runs hilt to tip,
// n is the back of the blade (the cutting edge is on the other side). k scales the design (used for the menu icons).
const STL = P.steel, GD = P.gold, IR = P.iron, E_WOOD = ENVP.wood;
function blade(L, h, u, n, o) {
  const pts = [], ws = [], N = 12;
  for (let i = 0; i <= N; i++) { const t = i / N, d = lerp(o.from, o.to, t), rem = o.to - d; pts.push(add(add(h, u, d), n, (o.curve || 0) * t * t)); ws.push(rem < o.tip ? lerp(o.point ?? 0.9, o.w, rem / o.tip) : o.w); }
  rb(L, pts, ws, (s, uu, x, y, nx, ny) => {
    if (o.single) { if (s > 0.25) return STL[4]; if (o.fuller && s < -0.05 && s > -0.6 && uu < o.fuller) return STL[1]; return s < -0.55 ? STL[2] : STL[3]; }
    if (o.fuller && Math.abs(s) < 0.24 && uu < o.fuller) return STL[1];
    const lit = (nx * LIGHT[0] + ny * LIGHT[1]) * s; return lit > 0.1 ? STL[4] : lit < -0.1 ? STL[o.dark ?? 2] : STL[3];
  }, { flat: true });
}
const bar = (L, a, b, w, R, i = 2) => rb(L, [a, b], [w, w], band(R, i, { hi: 0.2, lo: 0.2 }), { flat: true });
const knob = (L, c, r, R, i = 2) => L.ellipse(c[0], c[1], r, r, (x, y, a, b) => R[clamp(i + (a * 0.5 - b * 0.7 > 0.3 ? 1 : a * 0.5 - b * 0.7 < -0.45 ? -1 : 0), 0, R.length - 1)]);
export const WEAPONS = {
  // plain road steel: brass cross, worn leather, a nick in the edge
  shortsword: { cls: 'slash', reach: 33, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -2.6 * k), add(h, u, 2.4 * k), 2 * k, P.leather, 3); knob(L, add(h, u, -3.8 * k), 1.5 * k, GD, 2);
    blade(L, h, u, n, { from: 3.2 * k, to: 33 * k, w: 3.3 * k, tip: 6 * k }); bar(L, add(add(h, u, 2.8 * k), n, -3.8 * k), add(add(h, u, 2.8 * k), n, 3.8 * k), 1.9 * k, GD, 2);
    L.px(...add(add(h, u, 19 * k), n, -1.6 * k), STL[1]); } },
  // the gallery sabre: a curved single edge with a dark fuller and a brass D-guard over the knuckles
  saber: { cls: 'slash', reach: 39, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -2.6 * k), add(h, u, 2.2 * k), 2 * k, P.leather, 2);
    blade(L, h, u, n, { from: 3 * k, to: 39 * k, w: 3 * k, tip: 8 * k, curve: 5.2 * k, single: true, fuller: 24 * k, point: 0.7 });
    const g0 = add(add(h, u, 2.8 * k), n, 1.6 * k), g1 = add(add(h, u, 2.8 * k), n, -3.4 * k), g2 = add(add(h, u, -0.6 * k), n, -4.2 * k), g3 = add(add(h, u, -3.4 * k), n, -1.4 * k);
    rb(L, [g0, g1, g2, g3], [1.8 * k, 1.8 * k, 1.5 * k, 1.5 * k], band(GD, 2, { hi: 0.2, lo: 0.2 }), { flat: true }); knob(L, add(h, u, -3.4 * k), 1.3 * k, GD, 3); } },
  // the mourner's mace: black iron flanges on an oxblood haft, two cold highlights and a bloom of rust
  mace: { cls: 'slash', anim: 'crush', reach: 34, head: 29, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -3 * k), add(h, u, 26 * k), 2 * k, P.leather, 3); knob(L, add(h, u, -3.6 * k), 1.3 * k, IR, 3); bar(L, add(h, u, 24.4 * k), add(h, u, 25.8 * k), 3 * k, IR, 3);
    const c = add(h, u, 29 * k);
    for (const a of [0, 60, 120, 180, 240, 300]) { const r = rad(a), d = [u[0] * Math.cos(r) - u[1] * Math.sin(r), u[1] * Math.cos(r) + u[0] * Math.sin(r)], lit = d[0] * LIGHT[0] + d[1] * LIGHT[1]; rb(L, [add(c, d, 1.5 * k), add(c, d, 4.6 * k)], [3 * k, 2 * k], () => IR[lit > 0.35 ? 3 : lit > -0.2 ? 2 : 1], { flat: true }); if (lit > 0.5) L.px(...add(c, d, 4.2 * k), IR[4]); }
    L.ellipse(c[0], c[1], 2.7 * k, 2.7 * k, (x, y, a, b) => IR[a * 0.5 - b * 0.7 > 0.25 ? 2 : 1]); L.px(c[0] + 0.8 * k, c[1] - 1.2 * k, IR[4]); L.px(c[0] - 1.4 * k, c[1] + 1.4 * k, P.rust[1]); L.px(c[0] - 0.4 * k, c[1] + 2.2 * k, P.rust[0]);
    bar(L, add(h, u, 33.4 * k), add(h, u, 34.6 * k), 1.6 * k, IR, 3); } },
  // the vesper rapier: a needle of a blade behind a gilt cup, straight quillons and a knuckle bow
  rapier: { cls: 'thrust', reach: 45, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -2.6 * k), add(h, u, 2 * k), 1.8 * k, IR, 2); knob(L, add(h, u, -3.8 * k), 1.5 * k, GD, 3);
    blade(L, h, u, n, { from: 3.6 * k, to: 45 * k, w: 1.9 * k, tip: 13 * k, point: 0.8 });
    bar(L, add(add(h, u, 1.9 * k), n, -4.6 * k), add(add(h, u, 1.9 * k), n, 4.6 * k), 1.2 * k, GD, 2);
    rb(L, [add(add(h, u, 2.4 * k), n, -3.2 * k), add(add(h, u, -1 * k), n, -4 * k), add(add(h, u, -3.6 * k), n, -1.2 * k)], [1.2 * k, 1.2 * k, 1.2 * k], band(GD, 2, { hi: 0.2, lo: 0.2 }), { flat: true });
    rb(L, [add(add(h, u, 3 * k), n, -3.4 * k), add(h, u, 4.4 * k), add(add(h, u, 3 * k), n, 3.4 * k)], [2.2 * k, 3.4 * k, 2.2 * k], (s, uu, x, y, nx, ny) => GD[s > 0.2 ? 4 : s < -0.5 ? 2 : 3], { flat: true }); } },
  // the undercroft claymore: a long grip in oxblood leather, down-swept iron quillons, a blunt ricasso, a fuller
  claymore: { cls: 'heavy', reach: 56, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -7 * k), add(h, u, 2.4 * k), 2.3 * k, P.leather, 3); for (let d = -5.5; d < 2; d += 2.5) L.px(...add(h, u, d * k), P.leather[1]); knob(L, add(h, u, -8.4 * k), 2 * k, IR, 3);
    blade(L, h, u, n, { from: 3 * k, to: 9 * k, w: 3 * k, tip: 0.01, dark: 1 }); blade(L, h, u, n, { from: 8.6 * k, to: 56 * k, w: 5 * k, tip: 9 * k, fuller: 29 * k });
    for (const s of [-1, 1]) { const e = add(add(h, u, 5.6 * k), n, s * 6 * k); rb(L, [add(add(h, u, 2.8 * k), n, s * 0.6 * k), e], [2.4 * k, 1.8 * k], band(IR, 3, { hi: 0.2, lo: 0.2 }), { flat: true }); knob(L, e, 1.3 * k, IR, 3); }
    L.px(...add(h, u, 2.8 * k), IR[4]); } },
  // the gravedigger's bodkin: a narrow spike on a green-bronze hilt
  dagger: { cls: 'stab', reach: 21, draw: (L, h, u, n, k = 1) => {
    bar(L, add(h, u, -2.4 * k), add(h, u, 1.8 * k), 1.9 * k, P.leather, 2); knob(L, add(h, u, -3.3 * k), 1.4 * k, P.verdigris, 1);
    blade(L, h, u, n, { from: 2.6 * k, to: 21 * k, w: 2.8 * k, tip: 12 * k, point: 0.6 }); bar(L, add(add(h, u, 2.2 * k), n, -2.6 * k), add(add(h, u, 2.2 * k), n, 2.6 * k), 1.7 * k, P.verdigris, 1); } },
  // whips: only the stock is rigid; the lash is painted per frame by the bake (see `lash`)
  lash: { cls: 'whip', reach: 6, lash: { len: 64, R: P.leather, a: 4, b: 2 }, draw: (L, h, u) => { bar(L, add(h, u, -2.6), add(h, u, 4), 2, P.leather, 3); knob(L, add(h, u, -3.6), 1.4, GD, 2); } },
  thornchain: { cls: 'whip', reach: 6, lash: { len: 70, R: IR, a: 4, b: 2, barb: 1 }, draw: (L, h, u) => { bar(L, add(h, u, -2.6), add(h, u, 4), 2.2, P.leather, 2); knob(L, add(h, u, -3.6), 1.5, IR, 3); } },
  scourge: { cls: 'whip', reach: 6, lash: { len: 76, R: GD, a: 3, b: 1, bob: 1 }, draw: (L, h, u) => { bar(L, add(h, u, -2.6), add(h, u, 4.4), 2.2, P.lining, 2); knob(L, add(h, u, -3.8), 1.6, GD, 3); } },
  // boomerangs, as they sit in the hand before the throw
  crossblade: { cls: 'throw', reach: 7, draw: (L, h, u, n) => { const c = add(h, u, 4); bar(L, add(c, u, -5), add(c, u, 5), 2, STL, 3); bar(L, add(c, n, -5), add(c, n, 5), 2, STL, 2); knob(L, c, 1.6, GD, 2); } },
  ravenwing: { cls: 'throw', reach: 8, draw: (L, h, u, n) => { const c = add(h, u, 3); bar(L, c, add(add(c, u, 6), n, 2), 2.4, IR, 3); bar(L, c, add(add(c, u, -3), n, 6), 2.4, IR, 2); L.px(...add(add(c, u, 6), n, 2), STL[3]); } },
  // pistols: a short barrel on a curved stock, the lock on top
  flintlock: { cls: 'shoot', reach: 9, draw: (L, h, u, n) => { bar(L, add(h, n, -3), add(h, u, 1), 2.4, E_WOOD, 3); bar(L, add(h, u, 1), add(h, u, 9.5), 2, IR, 3); knob(L, add(add(h, u, 2), n, 1.6), 1.1, GD, 2); } },
  twinbore: { cls: 'shoot', reach: 10, draw: (L, h, u, n) => { bar(L, add(h, n, -3.4), add(h, u, 1), 2.6, E_WOOD, 2); bar(L, add(add(h, u, 1), n, 0.9), add(add(h, u, 10.5), n, 0.9), 1.6, STL, 2); bar(L, add(add(h, u, 1), n, -0.9), add(add(h, u, 10.5), n, -0.9), 1.6, IR, 3); knob(L, add(add(h, u, 2), n, 2), 1.1, GD, 3); } },
};
// a weapon as an image with its grip at (ox, oy). gloved = lay the knuckles of the sword hand over the grip.
export function weaponImg(id, ai, o = {}) {
  const F = new Frame(144, 144, 72, 72), a = ANGLES[ai], u = a.u, n = [u[1], -u[0]], h = [F.ox + 0.5, F.oy + 0.5], k = o.k || 1;
  F.part((L) => { WEAPONS[id].draw(L, h, u, n, k); if (o.gloved !== false) { const G = P.glove; for (const [s, c] of [[1.3, G[3]], [0.3, G[3]], [-0.7, G[2]], [-1.7, G[1]]]) L.px(...add(add(h, n, s), u, 0.2), c); L.px(...add(add(h, n, 0.4), u, 1.2), G[2]); L.px(...add(add(h, n, 0.4), u, -0.9), G[2]); } });
  F.finish({ selout: false });
  return F;
}

// menu and pickup icons: every weapon laid on the same diagonal and scaled to the same span, so they sit on one grid
const SPAN = { shortsword: 37, saber: 46.5, mace: 39.5, rapier: 49, claymore: 64.5, dagger: 24.6 };
for (const id of Object.keys(SPAN)) WEAPONS[id].icon = () => { const F = weaponImg(id, 5, { k: clamp(23.5 / SPAN[id], 0.5, 1.35), gloved: false }), b = F.img.bounds(); return { img: F.img, ox: b.x - 1, oy: b.y + b.h + 1 }; };

// ---- smears: what the eye is given instead of the blade on the one frame it moves too fast to draw
export const TR = P.smear; const dseg = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1, t = clamp(((px - a[0]) * dx + (py - a[1]) * dy) / l2); return Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t); };
function sweepPath(T, h0, h1, a0, a1, reach, sq = 1, N = 40) { const pts = []; for (let s = 0; s <= N; s++) { const t = s / N, a = rad(lerp(a0, a1, t)), h = mixv(h0, h1, Math.min(1, t * 1.15)), u = [Math.cos(a), -Math.sin(a) * sq]; pts.push({ t, h: T(h), u, tip: T(add(h, u, reach)) }); } return pts; }
// A crescent in four hard tones. Along the sweep it is nothing where the blade began, fullest three quarters of the way
// round and a little leaner at the blade itself; across it, a white rim on the outside (where the point went), a pale
// band, the blue body, and a dithered fringe on the inside. The first third of the sweep is only its tail: the rim
// alone, broken into slivers and then into a dither. `solid(x, y)` is told every pixel of the part that is whole
// (the tail is not): that part, and the blade, are where the blow lands (the hit box is their bounds).
const TAIL = 0.3;
function crescent(img, path, reach, o = {}) {
  const N = path.length - 1, th = (t) => 1 + reach * (o.thick ?? 0.38) * Math.pow(Math.sin((Math.min(1, t / 0.76) * Math.PI) / 2), 1.5) * (t > 0.76 ? 1 - (t - 0.76) * 1.1 : 1), inner = path.map((p) => add(p.tip, p.u, -th(p.t))), last = path[N], solid = o.solid || (() => {});
  img.poly([...path.map((p) => p.tip), ...inner.slice().reverse()], (x, y) => {
    const px = x + 0.5, py = y + 0.5; let best = 0, bd = Infinity; for (let s = 0; s <= N; s++) { const d = dseg(px, py, inner[s], path[s].tip); if (d < bd) { bd = d; best = s; } }
    const p = path[best], t = p.t, dout = Math.hypot(px - p.tip[0], py - p.tip[1]), f = dout / th(t);
    if (t < TAIL) { if (dout > 2.6 || (t < 0.1 ? (x + y) & 1 : Math.floor(t * 34) % 3 === 0)) return 0; return TR[t > 0.2 ? 1 : 0]; }   // the tail: slivers of the rim, then a dither
    solid(x, y);
    if (dout < 1.7) return TR[t > 0.42 ? 3 : 2];                                    // the rim: where the point went
    if (f < 0.4) return TR[t > 0.62 ? 2 : 1];
    if (f < 0.78) return TR[t > 0.86 ? 2 : t > 0.5 ? 1 : 0];
    return (x + y) & 1 ? 0 : TR[t > 0.7 ? 1 : 0];                                   // the inside edge frays into a dither
  });
  // two loose wisps thrown off the outside of the arc, behind the blade
  for (const [t0, t1, off] of [[0.5, 0.62, 2.6], [0.68, 0.76, 3.6]]) for (const p of path) if (p.t >= t0 && p.t <= t1) { const q = add(p.tip, p.u, off); img.px(Math.floor(q[0]), Math.floor(q[1]), TR[1]); }
  // the blade on this frame: a bare white streak, no hilt detail
  const sh = (x, y, nx, ny) => { solid(x, y); return TR[3]; };
  rb(img, [add(last.h, last.u, 3), add(last.tip, last.u, -0.5)], [2, 2], (s_, u_, x, y) => sh(x, y), { flat: true });
  rb(img, [add(last.h, last.u, 1), add(last.h, last.u, 3)], [2, 2], () => TR[2], { flat: true });
}
const remnant = (img, path, from = 0.4) => { for (const p of path) { if (p.t < from) continue; const x = Math.floor(p.tip[0]), y = Math.floor(p.tip[1]); if (p.t > 0.78 || ((x + y) & 1) === 0) img.px(x, y, TR[p.t > 0.78 ? 1 : 0]); } };
// the mace: a round-headed comet
function comet(img, path, head, solid = () => {}) {
  const N = path.length - 1, c = path.map((p) => add(p.h, p.u, head)), r = (t) => 0.5 + 3.4 * Math.pow(t, 0.85), end = c[N], b = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
  for (const q of c) { b.x0 = Math.min(b.x0, q[0] - 6); b.y0 = Math.min(b.y0, q[1] - 6); b.x1 = Math.max(b.x1, q[0] + 6); b.y1 = Math.max(b.y1, q[1] + 6); }
  img.fill(b.x0, b.y0, b.x1, b.y1, (x, y) => {
    const px = x + 0.5, py = y + 0.5, de = Math.hypot(px - end[0], py - end[1]); if (de < 4.3) solid(x, y); if (de < 2.6) return TR[3]; if (de < 4.3) return TR[2];
    let best = -1, bm = 1; for (let s = 0; s <= N; s++) { const m = Math.hypot(px - c[s][0], py - c[s][1]) / r(path[s].t); if (m < bm) { bm = m; best = s; } }
    if (best < 0) return 0; const t = path[best].t;
    if (t < 0.5 && ((bm > 0.35 && bm < 0.7) || (t < 0.22 && ((x + y) & 1)))) return 0;
    if (t >= TAIL) solid(x, y);
    return TR[t > 0.8 ? (bm < 0.5 ? 3 : 2) : t > 0.5 ? (bm < 0.45 ? 2 : 1) : t > 0.25 ? 1 : 0];
  });
  rb(img, [add(path[N].h, path[N].u, 2), add(end, path[N].u, -3)], [1.4, 1.4], () => TR[1], { flat: true });
}
// thrust and stab: a needle along the line of the blade, from the fist to just past the point. A white core its whole
// length inside a pale edge, the blue only at the fist end where it breaks into a dither; two short streaks beside it,
// and at the point a gleam drawn out along the thrust (longer for a stab: the whole blow is that one flash).
function spike(img, p0, p1, o = {}) {
  const d = sub(p1, p0), l = len(d) || 1, u = [d[0] / l, d[1] / l], n = [-u[1], u[0]], hw = (e) => lerp(o.w ?? 2, 0.5, Math.pow(e, 0.8));
  const poly = []; for (let i = 0; i <= 8; i++) poly.push(add(add(p0, u, (l * i) / 8), n, hw(i / 8))); for (let i = 8; i >= 0; i--) poly.push(add(add(p0, u, (l * i) / 8), n, -hw(i / 8)));
  img.poly(poly, (x, y) => { const w = sub([x + 0.5, y + 0.5], p0), e = (w[0] * u[0] + w[1] * u[1]) / l, s = Math.abs(w[0] * n[0] + w[1] * n[1]); if (e < 0.12 && ((x + y) & 1)) return 0; return s < 0.62 ? TR[e > 0.22 ? 3 : 2] : TR[e > 0.5 ? 2 : e > 0.2 ? 1 : 0]; });
  for (const [e, off, ln, c] of [[0.1, 3, 0.22, 0], [0.3, -3, 0.26, 1], [0.56, 3, 0.12, 1]]) rb(img, [add(add(p0, u, l * e), n, off), add(add(p0, u, l * (e + ln)), n, off)], [1, 1], () => TR[c], { flat: true });
  const g = o.gleam ?? 3, c = [Math.floor(p1[0]), Math.floor(p1[1])];
  for (let k = -g; k <= g + 2; k++) img.px(c[0] + k, c[1], Math.abs(k) < g ? TR[3] : TR[2]);
  for (let k = -2; k <= 2; k++) if (k) img.px(c[0], c[1] + k, Math.abs(k) < 2 ? TR[3] : TR[2]);
  for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) img.px(c[0] + i, c[1] + j, TR[2]);
}
// the glint a blade catches as it settles: a small four-pointed star
function glint(img, c) { const cx = Math.floor(c[0]), cy = Math.floor(c[1]); for (let k = -3; k <= 3; k++) { const col = TR[Math.abs(k) < 2 ? 3 : 2]; img.px(cx + k, cy, col); img.px(cx, cy + k, col); } for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) img.px(cx + i, cy + j, TR[1]); }
function flash(img, c, r) { const cx = Math.floor(c[0]), cy = Math.floor(c[1]); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const m = Math.abs(x) + Math.abs(y); if (m <= r) img.px(cx + x, cy + y, m < r ? TR[3] : TR[2]); } }

// the lash of a whip on one frame: a smoothed line from the hand through the keyed points, two pixels thick inside an
// ink edge, never below the floor; on the crack frame a small star at the tip
export function lashCells(h, pose, len, floorY) {
  let pts = [[h[0], h[1]], ...pose.lash.map(([x, y]) => [h[0] + x * len, Math.min(pose.air ? 1e9 : floorY, h[1] + y * len)])];
  for (let k = 0; k < 2; k++) { const q = [pts[0]]; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } q.push(pts[pts.length - 1]); pts = q; }
  const cells = []; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let k = 0; k < n; k++) cells.push([Math.floor(a[0] + ((b[0] - a[0]) * k) / n), Math.floor(a[1] + ((b[1] - a[1]) * k) / n)]); }
  return cells;
}
function lashOn(img, h, pose, W, floorY) {
  let pts = [[h[0], h[1]], ...pose.lash.map(([x, y]) => [h[0] + x * W.len, Math.min(pose.air ? 1e9 : floorY, h[1] + y * W.len)])];
  for (let k = 0; k < 2; k++) { const q = [pts[0]]; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1]; q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } q.push(pts[pts.length - 1]); pts = q; }
  const cells = []; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let k = 0; k < n; k++) cells.push([Math.floor(a[0] + ((b[0] - a[0]) * k) / n), Math.floor(a[1] + ((b[1] - a[1]) * k) / n)]); }
  for (const [x, y] of cells) for (let j = -1; j <= 2; j++) for (let i = -1; i <= 1; i++) img.px(x + i, y + j, INK);
  cells.forEach(([x, y], k) => { img.px(x, y, W.R[W.a]); img.px(x, y + 1, W.R[W.b]); if (W.barb && k % 7 === 5) { img.px(x, y - 1, W.R[W.a + 1] || W.R[W.a]); img.px(x, y + 2, W.R[W.b]); } });
  const [tx, ty] = cells[cells.length - 1];
  if (W.bob) for (let j = -1; j <= 2; j++) for (let i = -1; i <= 2; i++) img.px(tx + i, ty + j, (i === -1 || i === 2) && (j === -1 || j === 2) ? 0 : i + j < 1 ? W.R[4] : W.R[2]);
  if (pose.crack) for (const [i, j, c] of [[2, 0, 3], [3, 0, 3], [4, 0, 2], [1, -2, 2], [2, -3, 1], [1, 2, 2], [2, 3, 1], [5, 0, 1], [0, 0, 3]]) img.px(tx + i, ty + j, TR[c]);
}
// A whip at the snap (`streak`): for those two ticks the lash is not seen, only the light it leaves: a white core its
// whole length inside a pale edge, thickest in the middle and tapering to the stock, and a burst at the tip where it cracks.
// Laid over the lash by the arms packs (cells = lashCells()).
export function lashStreak(img, cells) {
  const N = cells.length - 1;
  cells.forEach(([x, y], k) => { const t = k / N; if (t < 0.1) return; if (t < 0.24) { if ((x + y) & 1) img.px(x, y, TR[1]); return; }
    img.px(x, y, TR[3]); img.px(x, y + 1, TR[t > 0.4 ? 3 : 2]); if (t > 0.34) { img.px(x, y - 1, TR[t > 0.6 ? 2 : 1]); img.px(x, y + 2, TR[t > 0.6 ? 2 : 1]); } });
  const [tx, ty] = cells[N];
  for (let k = -6; k <= 6; k++) { const c = TR[Math.abs(k) < 3 ? 3 : Math.abs(k) < 5 ? 2 : 1]; img.px(tx + k, ty, c); img.px(tx + k, ty + 1, c); if (Math.abs(k) < 5) { img.px(tx, ty + k, c); img.px(tx + 1, ty + k, c); } }
  for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (let k = 1; k <= 3; k++) img.px(tx + (i > 0 ? 1 : 0) + i * k, ty + (j > 0 ? 1 : 0) + j * k, TR[k < 3 ? 2 : 1]);
}
export const boxOf = (img, F, pad = 0) => { const b = img.bounds(); return b ? [b.x - F.ox - pad, b.y - F.oy - pad, b.w + pad * 2, b.h + pad * 2] : null; };
const union = (a, b) => { if (!a) return b; if (!b) return a; const x0 = Math.min(a[0], b[0]), y0 = Math.min(a[1], b[1]); return [x0, y0, Math.max(a[0] + a[2], b[0] + b[2]) - x0, Math.max(a[1] + a[3], b[1] + b[3]) - y0]; };
// the weapon angle for a blade of this reach: the keyed angle, or the nearest allowed angle that keeps the point off the floor
// (pad: how far over the floor the point must stay. Heads are wider than blades: floorPad() below.)
export function floorSafe(pose, hand, reach, pad = 1) {
  if (pose.air || hand[1] + ANGLES[pose.wi].u[1] * reach <= -pad) return pose.wi;
  let b = pose.wi, bd = 999; ANGLES.forEach((a, i) => { if (hand[1] + a.u[1] * reach > -pad) return; const d = Math.abs(((ANGLES[pose.wi].deg - a.deg + 540) % 360) - 180); if (d < bd) { bd = d; b = i; } }); return b;
}
// The frames of every attack with the striking hand, the far hand and the angle the weapon is held at for a short,
// medium and long reach (34 / 45 / 56). The arms packs (tools/art/packs/arms.mjs) draw each weapon at just these angles.
export const ATTACK = /^(slash|crush|thrust|heavy|stab|whip|throw|shoot|bow)_/;
let ATK = null;
// A mace, a hammer or an axe carries a head some 5 px round its line: those swings keep it that far off the stone. Of
// the great weapons a sword may bring its point right down to the floor, but a great axe or great hammer (HEADED) has
// a head as wide again, so the heavy swing has a second list of angles for them (`wh` in the atlas, `angH` here).
export const HEADED = new Set(['greataxe', 'greathammer']);
export const floorPad = (name, type) => (/^crush_/.test(name) ? 6 : /^heavy_/.test(name) && HEADED.has(type) ? 13 : 1);
const atkFrame = (pose, F, name) => { const hand = F.anchors.hand, hid = pose.smear || pose.gone; return { pose, F: { ox: F.ox, oy: F.oy, w: F.w, h: F.h }, hand, handF: F.anchors.handF, ang: [34, 45, 56].map((r) => (hid ? -1 : floorSafe(pose, hand, r, floorPad(name)))), angH: /^heavy_/.test(name) ? (hid ? -1 : floorSafe(pose, hand, 60, floorPad(name, 'greataxe'))) : undefined }; };
export function attackFrames() {
  if (ATK) return ATK; ATK = {};
  for (const [name, an] of Object.entries(buildAnims())) if (ATTACK.test(name)) ATK[name] = an.frames.map((pose) => atkFrame(pose, drawHero(pose), name));
  return ATK;
}
// Smears and hit boxes come in trail sets: one per way of swinging and length of reach (src/arms.js tsetOf), shared by
// every weapon that swings so. The weapons themselves are drawn in the arms packs, not here.
// His six flourishes (tools/art/stride.mjs) are drawn on a sheet of their own, hero_moves: a lazy atlas the game fetches
// when it wants one (src/player.js accent(): until it is in, the stock pose plays). Their anims stay in the hero's
// table with `pack` naming the sheet their frames are on. Both sheets stay at most 2048 px on a side.
export const MOVES = ['doubleJump', 'silverToss', 'bellguard', 'gallowsHeel', 'murderStep', 'vesperOath'], MOVES_PACK = 'hero_moves';
export function bakeHero() {
  const stock = buildAnims(), AN = { ...stock, ...supplemental(stock, HIP_K, solve) }, atlas = new Atlas(2048), moves = new Atlas(2048), anims = {}, preview = [], tsets = {}, drawn = {}; ATK = {};
  for (const [name, an] of Object.entries(AN)) {
    const out = (anims[name] = { frames: [], dur: an.dur, loop: !!an.loop, sc: [], sh: [], hd: [], wa: [], wm: [], wl: [], ey: [] }); drawn[name] = [];
    if (an.offset) out.offset = an.offset;
    const sheet = MOVES.includes(name) ? moves : atlas; if (sheet === moves) out.pack = MOVES_PACK;
    if (ATTACK.test(name)) ATK[name] = [];
    an.frames.forEach((pose, i) => {
      const F = drawHero(pose), key = `${name}_${i}`;
      if (pose.effect) decorate(F, pose, solve(pose), stock, HIP_K, solve);
      sheet.add(key, F.img, { ox: F.ox, oy: F.oy });
      const hand = F.anchors.hand;
      out.frames.push(key); out.sc.push(F.anchors.scarf); out.sh.push(F.anchors.sh); out.hd.push([Math.floor(hand[0]), Math.floor(hand[1])]); for (const [k, reach] of [['wa', 34], ['wm', 45], ['wl', 56]]) out[k].push(pose.smear || pose.gone || !ATTACK.test(name) ? -1 : floorSafe(pose, hand, reach, floorPad(name))); if (/^heavy_/.test(name)) (out.wh = out.wh || []).push(pose.smear || pose.gone ? -1 : floorSafe(pose, hand, 60, floorPad(name, 'greataxe'))); out.ey.push(pose.face === 'n' ? F.anchors.eye : null);
      if (pose.bow || pose.hfOut) { (out.hf = out.hf || []).push([Math.floor(F.anchors.handF[0]), Math.floor(F.anchors.handF[1])]); }
      if (ATTACK.test(name)) ATK[name].push(atkFrame(pose, F, name));
      drawn[name].push({ F, pose, hand }); preview.push({ img: F.img, ox: F.ox, oy: F.oy, name, i, pose, F });
    });
  }
  // the blink: two pixels laid over the eye by the game at random
  { const b = new Img(2, 1); b.px(0, 0, FACES.blink.w); b.px(1, 0, FACES.blink.e); atlas.add('blink', b, { ox: 0, oy: 0 }); }
  const sets = new Map(); for (const w of Object.values(ARMS)) if (w.tset && !sets.has(w.tset)) sets.set(w.tset, w);
  for (const [tk, wp] of [...sets].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
    const out = (tsets[tk] = { trails: {}, hit: {} });
    for (const st of ['stand', 'crouch', 'air']) {
      const name = `${wp.anim}_${st}`, D = drawn[name]; out.trails[name] = {}; out.hit[name] = {};
      const lastHit = D.reduce((m, f, i) => (f.pose.hit ? i : m), -1);
      D.forEach(({ F, pose, hand }, i) => {
        const T = (q) => [q[0] + F.ox, q[1] + F.oy], hc = [Math.floor(hand[0]) + 0.5, Math.floor(hand[1]) + 0.5], u = ANGLES[floorSafe(pose, hand, wp.reach > 45 ? 56 : wp.reach > 34 ? 45 : 34, floorPad(name))].u, tip = add(hc, u, wp.reach), thr = wp.anim === 'thrust' || wp.anim === 'stab';
        const wbox = [Math.min(hc[0], tip[0]) - 3, Math.min(hc[1], tip[1]) - 3, Math.abs(tip[0] - hc[0]) + 6, Math.abs(tip[1] - hc[1]) + 6].map(Math.round);
        if (!thr && wbox[3] < 16) { wbox[1] = Math.round(wbox[1] + wbox[3] / 2 - 8); wbox[3] = 16; } // a swung blade held level still strikes a band, not a line
        let img = null, hot = null;   // hot: the part of a smear that is whole (not its dithered tail): the blow lands there and nowhere else
        if (pose.smear) {
          img = new Img(F.w, F.h); hot = new Img(F.w, F.h); const prev = D[i - 1] || D[i], h0 = [Math.floor(prev.hand[0]) + 0.5, Math.floor(prev.hand[1]) + 0.5], solid = (x, y) => hot.px(x, y, TR[3]);
          if (thr) { const n = [-u[1], u[0]]; spike(img, T(add(hc, u, -1)), T(add(hc, u, wp.reach + 3)), { w: wp.anim === 'stab' ? 1.7 : 2.1, gleam: wp.anim === 'stab' ? 4 : 3 });   // from inside the fist: a needle never runs back through his own body, nor floats ahead of his knuckles
            rb(img, [T(add(add(hc, u, 2.2), n, -3.2)), T(add(add(hc, u, 2.2), n, 3.2))], [2, 2], () => TR[2], { flat: true }); hot = img; }                                    // and a bar of light where the guard is
          else { const [a0, a1] = Array.isArray(pose.smear) ? pose.smear : [prev.pose.w, pose.w], path = sweepPath(T, h0, hc, a0, a1, wp.reach, pose.sweep || 1); if (wp.head) comet(img, path, wp.head, solid); else crescent(img, path, wp.reach, { thick: wp.cls === 'heavy' ? 0.36 : 0.4, solid }); }
        } else if (pose.rem && i >= 2 && D[i - 1].pose.smear) {   // a remnant only follows a smear
          img = new Img(F.w, F.h); const pp = D[i - 1], p0 = D[i - 2], h0 = [Math.floor(p0.hand[0]) + 0.5, Math.floor(p0.hand[1]) + 0.5], h1 = [Math.floor(pp.hand[0]) + 0.5, Math.floor(pp.hand[1]) + 0.5];
          if (thr) { flash(img, T(add(hc, u, wp.reach + 1)), 1); const a = T(add(hc, u, 4)), b = T(add(hc, u, wp.reach - 4)); for (let x = Math.floor(a[0]); x < b[0]; x += 2) img.px(x, Math.floor(a[1]) + 2, TR[0]); }
          else { const [a0, a1] = Array.isArray(pp.pose.smear) ? pp.pose.smear : [p0.pose.w, pp.pose.w], path = sweepPath(T, h0, h1, a0, a1, wp.head || wp.reach, pp.pose.sweep || 1); remnant(img, path, 0.45); }
        } else if (wp.anim === 'slash' && i === lastHit + 1 && !pose.smear) {   // the settle: the blade catches the light once, near its point
          img = new Img(F.w, F.h); glint(img, T(add(hc, u, wp.reach * 0.8)));
        }
        if (img && img.bounds()) { const key = `t_${tk}_${st}_${i}`; atlas.add(key, img, { ox: F.ox, oy: F.oy }); out.trails[name][i] = key; }
        if (pose.hit) out.hit[name][i] = pose.smear && hot && hot.bounds() ? boxOf(hot, F) : wbox;
      });
    }
  }
  // the cloth map as a picture laid out exactly like the built atlas (frame for frame, pixel for pixel)
  const clothMap = (built) => { const im = new Img(built.img.w, built.img.h);
    for (const p of preview) { const f = built.frames[`${p.name}_${p.i}`]; if (!f) continue; const dx = p.ox - f.ox, dy = p.oy - f.oy, w = p.F.w;   // (the frames on this sheet)
      for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) { const c = p.F.cloth[(y + dy) * w + x + dx]; if (c && built.img.d[(f.y + y) * built.img.w + f.x + x] >>> 24) im.d[(f.y + y) * im.w + f.x + x] = c; } }
    return im; };
  return { atlas, moves, anims, tsets, preview, clothMap };
}
// Bake both sheets into data.atlases (assets/art.json) and out/sprites: each picture an indexed PNG (a hundred-odd
// colours), each beside its cloth map (RGBA: its channels are numbers, not colours, and stay exact).
export function writeHero(data, out = 'assets') {
  const h = bakeHero(), built = {};
  for (const [name, atlas, extra] of [['hero', h.atlas, { anims: h.anims, tsets: h.tsets }], [MOVES_PACK, h.moves, { lazy: true }]]) {
    const b = (built[name] = atlas.build()); if (b.img.w > 2048 || b.img.h > 2048) throw new Error(`${name} is ${b.img.w} x ${b.img.h}: keep every image at most 2048 px on a side`);
    b.img.saveIndexed(`${out}/sprites/${name}.png`); h.clothMap(b).save(`${out}/sprites/${name}_cloth.png`);
    data.atlases[name] = { src: `sprites/${name}.png`, frames: b.frames, ...extra, cloth: `sprites/${name}_cloth.png` };
    console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  }
  return { ...h, built };
}

// preview: node tools/art/hero.mjs [anim prefix] [cols] [trail set] [bg]   (OUT=..., SC=3, HITS=1)
if (process.argv[1] && process.argv[1].endsWith('hero.mjs')) {
  const { preview, atlas, tsets } = bakeHero(), built = atlas.build();
  const only = process.argv[2] || '', cols = +(process.argv[3] || 8), ts = tsets[process.argv[4]], bg = process.argv[5];
  const fr = (k) => { const f = built.frames[k]; return [built.img.crop(f.x, f.y, f.w, f.h), f]; };
  const list = preview.filter((p) => p.name.startsWith(only)).map((p) => {
    const img = new Img(p.img.w + 80, p.img.h), ox = p.ox + 40; img.blit(p.img, 40, 0);
    const tk = ts && ts.trails[p.name] && ts.trails[p.name][p.i]; if (tk) { const [im, f] = fr(tk); img.blit(im, ox - f.ox, p.oy - f.oy); }
    if (process.env.HITS && ts && ts.hit[p.name] && ts.hit[p.name][p.i]) { const h = ts.hit[p.name][p.i]; for (let x = 0; x < h[2]; x++) { img.px(ox + h[0] + x, p.oy + h[1], C('#ff3060')); img.px(ox + h[0] + x, p.oy + h[1] + h[3] - 1, C('#ff3060')); } for (let y = 0; y < h[3]; y++) { img.px(ox + h[0], p.oy + h[1] + y, C('#ff3060')); img.px(ox + h[0] + h[2] - 1, p.oy + h[1] + y, C('#ff3060')); } }
    return { img, ox, oy: p.oy };
  });
  const cell = [+(process.env.CW || 112), +(process.env.CH || 92)];
  sheet(list, { cols, cell, origin: [+(process.env.OX || 46), cell[1] - 8], bg: bg === 'hall' ? ['#3a2030', '#4a2a3c'] : bg === 'night' ? ['#17152a', '#1f1d36'] : undefined }).save(process.env.OUT || '/tmp/out/hero_sheet.png', +(process.env.SC || 3));
  console.log('frames', preview.length, 'atlas', built.img.w, built.img.h, 'sprites', Object.keys(built.frames).length, 'trail sets', Object.keys(tsets).length);
}
