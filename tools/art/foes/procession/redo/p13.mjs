// The Glass Mother (Black Procession 13, the laboratories). The alchemists' wet-nurse, blown rather than born: a gaunt
// skeleton in an oxblood bodice who stands in a great bell jar hooped in brass (a rigid dome with an oval mouth: her
// leg bones walk inside it, and it tips as one piece when a knee pushes it), whose belly is a round flask of acid with
// a grub curled in it, and whose skull is kept under a cloche crowned with three glass spines. She leans on a lance
// that is a pipette as tall as she is, full of the same acid; its glass head is what she throws, and it grows again.
// Faces right, soles on y = 0. Her mourning veil and the sash at her back are cloth the game hangs on her
// (src/foes/procession_arts/p13.js): this painter gives their hoists (anch).
import { stage, joint, sculpt, rivets, smear, ikp, add, dir, mix, dim, grid, Img, R, sin, cos, abs, min, max, PI, hypot, lerp, ON, PAL } from './_stage.mjs';
import { ribbon, band } from '../../../rig.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_DEAD: D, FOES_GARRISON: G } = PAL;
const GL = G.frost, ACID = Z.acid, BRASS = G.brass, BONE = D.bone, WINE = G.wine, MAR = D.marrow, GRUB = Z.grub, LACE = G.linen;
const BONE_F = dim(BONE, 2), BONE_N = dim(BONE, 1), WINE_F = dim(WINE, 2), BRASS_F = dim(BRASS, 2);
const SPLASH = [ACID[3], ACID[4], ACID[5], ACID[6]];

export const plan = {
  classes: { shatter: 'heavy' },
  // the ward: the bell tipped up between them on her knee, the lance stood before her (she stands her ground)
  clips(make) { make('ward', 9, [3, 3, 4, 6, 6, 6, 4, 3, 3], (j) => ({ guard: [0.3, 0.75, 1, 1, 1, 1, 0.7, 0.35, 0][j] })); },
};

// ---------------------------------------------------------------- grids
const cache = new Map();
const made = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SK = { 1: BONE[1], 2: BONE[2], 3: BONE[3], 4: BONE[4], 5: BONE[5], m: MAR[0], n: MAR[1], g: ACID[5], h: ACID[6] }, SKD = { ...SK, g: MAR[0], h: MAR[1] };
// the skull at three tilts (level, thrown back, pitched forward): a slanted brow, the near socket deep, a light in
// each, uneven teeth; its jaw is a piece of its own and drops
const SKULLS = {
  level: [`
  ...34455...
  ..3445555..
  .344555555.
  .345555555.
  .34nm5554m.
  .3mmhm55mg.
  .34mmn555m.
  ..3445n55..
  ..2344555..`, `
  ...m5n5m5..
  ...2344m5..
  ....2334...`],
  back: [`
  ..34455555.
  .3445555555
  34455nm5555
  3455nmhm554
  3455nmmn55n
  .34555555n.
  .23445555m5
  ..2344555m5
  ...2334m5m5`, `
  ....5m5n5m.
  ....2345554
  .....23344.`],
  fwd: [`
  ...34455...
  ..3445555..
  .344555555.
  .345555555.
  .344555555.
  .34nnm55nm.
  .3mmhm55mg.
  ..3mmn555m.
  ..2344n55..`, `
  ...m5n5m5..
  ...2344m...
  ....233....`],
};
const BR = { 1: BRASS[1], 2: BRASS[2], 3: BRASS[3], 4: BRASS[4], 5: BRASS[5] }, BRF = { 1: BRASS_F[1], 2: BRASS_F[2], 3: BRASS_F[3], 4: BRASS_F[4], 5: BRASS_F[5] };
// a brass patten under each foot
const FOOT = `
  .3455..
  2345543
  1222221`;
// what she carries: curled head to tail, a dark head, a ridged back, the tail tucked under (two beats of its twitch)
const GR = { 2: GRUB[2], 3: GRUB[3], 4: GRUB[4], 5: GRUB[5], s: GRUB[2], h: GRUB[1], t: GRUB[3] };
const GRUBS = [`
  ...34554..
  ..3s55555.
  .3455..hh.
  .s45...hh.
  .345......
  .3s44.....
  ..33443t..
  ....233tt.`, `
  ...34554..
  ..3s55555.
  .3455..hh.
  .s45...hh.
  .345......
  .3s44.....
  ..33443...
  ....2334tt`];
// her missile: the lance's head, a dart of glass with the acid in it, drops trailing (it flies to the right)
const DP = { a: ACID[3], b: ACID[4], c: ACID[5], d: ACID[6], k: GL[2], g: GL[4], h: GL[5] };
const DARTS = [`
  ................
  .........kg.....
  ..a..abbckggh...
  .abbbccdddgghhh.
  ..a..abbckggh...
  .........kg.....
  ................`, `
  ................
  .a.......kg.....
  .aa...bbckggh...
  ..abbbcdddgghhh.
  ......bbckggh...
  ...a.....kg.....
  ................`, `
  ................
  ...a.....kg.....
  ......bbckggh...
  ..abbbcdddgghhh.
  .aa...bbckggh...
  .a.......kg.....
  ................`];
export function props(atlas) {
  DARTS.forEach((px, i) => { const g = grid(px, DP), im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(PAL.INK); atlas.add('shot' + i, im, { ox: 12, oy: 4 }); });
}

// ---------------------------------------------------------------- small parts
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);
const prof = (pairs) => [...pairs.map(([s, w]) => [s, -w]), ...pairs.slice().reverse().map(([s, w]) => [s, w])];
// glass: a lit rim toward the light, a dim one away from it, the dark of the room through it, one long hard streak of
// shine inside the lit edge. What is already drawn inside (bones, a skull) shows through; fill(x, y) is what it holds
function glass(L, poly, o = {}) {
  const m = new Img(L.w, L.h); m.poly(poly, ON);
  let x0 = L.w, x1 = 0, y0 = L.h, y1 = 0; for (const [x, y] of poly) { x0 = min(x0, x | 0); x1 = max(x1, Math.ceil(x)); y0 = min(y0, y | 0); y1 = max(y1, Math.ceil(y)); }
  const sp = o.spec, body = o.body ?? GL[1];
  for (let y = y0 - 1; y <= y1 + 1; y++) for (let x = x0 - 1; x <= x1 + 1; x++) {
    if (!m.a(x, y)) continue;
    const l = !m.a(x - 1, y), t = !m.a(x, y - 1), r = !m.a(x + 1, y), b = !m.a(x, y + 1);
    if (l || t) { L.px(x, y, GL[4]); continue; }
    if (r || b) { L.px(x, y, GL[3]); continue; }
    const shine = sp && y >= sp[0] && y <= sp[1] ? (!m.a(x - 2, y) ? 2 : !m.a(x - 3, y) ? 1 : 0) : 0;
    if (shine) { L.px(x, y, shine > 1 ? GL[5] : GL[3]); continue; }
    if (L.a(x, y)) continue;
    const c = o.fill && o.fill(x, y); if (c) { L.px(x, y, c); continue; }
    L.px(x, y, !m.a(x - 2, y) || !m.a(x + 2, y) ? GL[2] : body);
  }
  return m;
}
const masked = (L, m, a, b, c) => { const n = Math.ceil(max(abs(b[0] - a[0]), abs(b[1] - a[1]))) || 1; for (let i = 0; i <= n; i++) { const x = R(a[0] + ((b[0] - a[0]) * i) / n), y = R(a[1] + ((b[1] - a[1]) * i) / n); if (!m || m.a(x, y)) L.px(x, y, c); } };
const path = (L, m, pts, c, dy = 0) => { for (let i = 0; i + 1 < pts.length; i++) masked(L, m, [pts[i][0], pts[i][1] + dy], [pts[i + 1][0], pts[i + 1][1] + dy], typeof c === 'function' ? c(i / (pts.length - 1)) : c); };
const zig = (L, m, q, steps, c = GL[5]) => { let a = q; for (const d of steps) { const b = [a[0] + d[0], a[1] + d[1]]; masked(L, m, a, b, c); a = b; } };
// repaint one tone inside a shape (a reflection laid on the glass, never on what is seen through it)
const tint = (L, poly, from, to) => { const m = new Img(L.w, L.h); m.poly(poly, ON); const xs = poly.map((q) => q[0]), ys = poly.map((q) => q[1]); for (let Y = Math.floor(min(...ys)); Y <= Math.ceil(max(...ys)); Y++) for (let X = Math.floor(min(...xs)); X <= Math.ceil(max(...xs)); X++) if (m.a(X, Y) && L.get(X, Y) === from) L.px(X, Y, to); };
// a shard of glass (frame px): flying, a sliver with a lit edge and a shaded face; landed, a low chip on the floor
function shard(L, q, a, l, flat) {
  if (flat) { const x = R(q[0]), y = R(q[1]); L.rect(x, y - 1, l, 1, GL[3]); L.rect(x + 1, y - 2, max(2, l - 3), 1, GL[5]); L.px(x + l - 1, y - 1, GL[2]); return; }
  const t = add(q, dir(a), l), s = add(q, dir(a + 75), l * 0.55); L.poly([q, t, s], GL[2]); L.line(R(q[0]), R(q[1]), R(t[0]), R(t[1]), GL[5]); L.line(R(t[0]), R(t[1]), R(s[0]), R(s[1]), GL[4]);
}
// a tongue of acid standing on q (frame px)
function tongue(L, q, h, w, wob) {
  const [x, y] = q, shape = (k, c) => L.poly([[x - w * k, y], [x - w * 0.7 * k, y - h * 0.35 * k], [x - w * 0.2 * k + wob * 0.5, y - h * 0.7 * k], [x + wob, y - h * k], [x + w * 0.4 * k + wob * 0.5, y - h * 0.6 * k], [x + w * 0.9 * k, y - h * 0.25 * k], [x + w * k, y]], c);
  shape(1, ACID[4]); shape(0.7, ACID[5]); if (w > 2) shape(0.4, ACID[6]);
}
const pool = (L, P, x0, x1) => { const a = P([x0, 0]), b = P([x1, 0]), w = R(b[0] - a[0]); if (w < 4) return; L.rect(R(a[0]), R(a[1]) - 2, w, 2, ACID[4]); L.rect(R(a[0]) + 2, R(a[1]) - 3, max(1, w - 5), 1, ACID[6]); L.rect(R(a[0]) + 1, R(a[1]) - 1, w - 2, 1, ACID[3]); };

// ---------------------------------------------------------------- measures
const LEN = 70;                                           // the lance, butt to point
const ARM = [11, 10], REACH = 20.6, THIGH = 20, SHIN = 19;
const BL = 34, BELL = [[0, 4.5], [4, 8], [10, 11.5], [19, 14], [29, 15], [BL, 15]];   // the bell: depth under her hip -> half width
const bellW = (d) => { if (d <= 0) return 4.5; for (let i = 0; i + 1 < BELL.length; i++) if (d <= BELL[i + 1][0]) return lerp(BELL[i][1], BELL[i + 1][1], (d - BELL[i][0]) / (BELL[i + 1][0] - BELL[i][0])); return 15; };
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const reach = (sh, q, r) => { const dx = q[0] - sh[0], dy = q[1] - sh[1], d = hypot(dx, dy); return d > r ? [sh[0] + (dx * r) / d, sh[1] + (dy * r) / d] : q; };

// ---------------------------------------------------------------- the pose of a key
function rest() {
  return { hx: -1, hy: -42, lean: -3, bell: 0, head: 6, jaw: 0, nh: [-15, -45], la: 182, grip: 44, fh: null, nf: { x: 3, up: 0 }, ff: { x: -6, up: 0 }, glow: 1, slosh: 0, tw: 0, crack: 0, brood: 0, burst: 0, headK: 1, dome: true, dead: 0, back: false };
}
const CLIPS = {
  // the flick: the lance is laid back over her shoulder behind the cloche, the acid in it alight, and whipped over:
  // three gouts leave its point
  acid: {
    lean: [0, -4, -9, -12, -12, 2, 12, 14, 11, 7, 4, 2, 0, 0], head: [0, -4, -8, -10, -10, 0, 6, 8, 6, 4, 2, 0, 0, 0],
    nh: [[-15, -45], [-14, -52], [-12, -60], [-12, -66], [-12, -67], [0, -74], [17, -56], [19, -53], [18, -52], [10, -48], [0, -46], [-9, -45], [-14, -45], [-15, -45]],
    la: [182, 200, 228, 243, 245, 200, 106, 101, 100, 112, 140, 168, 180, 182], grip: [44, 38, 30, 24, 24, 34, 44, 44, 44, 44, 44, 44, 44, 44],
    glow: [1, 1, 2, 3, 3, 3, 2, 1, 1, 1, 1, 1, 1, 1], bell: [0, 1, 2, 3, 3, 0, -3, -3, -3, -2, -1, 0, 0, 0], back: [0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0], elbow: [1, -1, -1, -1, -1, -1, 1, 1, 1, 1, 1, 1, 1, 1], jaw: [0, 0, 0, 1, 1, 2, 2, 2, 1, 0, 0, 0, 0, 0],
  },
  // the lance: levelled at her hip like a pike, drawn back, and thrust, the shaft run out through her fist to its
  // whole length: a dart of glass leaves its point besides
  lance: {
    lean: [0, -4, -9, -13, -13, 0, 12, 15, 12, 8, 4, 1, 0, 0], head: [0, 4, 9, 14, 14, 8, 0, 0, 0, 2, 2, 0, 0, 0], hy: [0, 0, 1, 1, 1, 2, 4, 4, 3, 2, 1, 0, 0, 0],
    // she sets her near foot back under the bell, which tips back with it, and sights him along her far arm; then the foot goes in under the thrust
    hxo: [0, -1, -2, -2, -2, 0, 2, 2, 2, 1, 0, 0, 0, 0], nfup: [0, 3, 0, 0, 0, 3, 0, 0, 0, 0, 3, 0, 0, 0],
    fh: [null, [10, -52], [13, -56], [14, -58], [14, -58], [12, -52], null, null, null, null, null, null, null, null],
    nh: [[-15, -45], [-14, -43], [-11, -41], [-9, -40], [-10, -40], [2, -40], [15, -41], [17, -41], [15, -41], [8, -42], [-2, -44], [-10, -45], [-14, -45], [-15, -45]],
    la: [182, 160, 122, 96, 95, 93, 90, 90, 92, 110, 140, 166, 180, 182], grip: [44, 42, 40, 40, 40, 36, 12, 12, 14, 24, 34, 42, 44, 44],
    glow: [1, 1, 2, 2, 3, 3, 2, 1, 1, 1, 1, 1, 1, 1], nfx: [0, -3, -6, -6, -6, -2, 5, 5, 5, 5, 2, 0, 0, 0], bell: [0, -3, -8, -8, -8, 0, 4, 4, 3, 1, 0, 0, 0, 0],
    jaw: [0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0, 0, 0, 0],
  },
  // the birth: she bows over the bell with both hands on it, the lance left leaning in her shoulder, and the light
  // fills the whole glass from inside; then she throws her head back and it runs out under the lip
  birth: {
    lean: [0, 6, 15, 22, 24, 18, 6, 0, -2, -1, 0, 0, 0, 0], head: [0, 4, 10, 14, 14, 6, -8, -12, -8, -3, 0, 0, 0, 0], hy: [0, 0, 1, 2, 2, 1, -1, -2, -1, 0, 0, 0, 0, 0],
    bell: [0, 0, 0, 0, 0, -2, -5, -5, -3, -1, 0, 0, 0, 0], glow: [1, 2, 2, 3, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1], brood: [0, 1, 2, 3, 3, 3, 2, 1, 1, 0, 0, 0, 0, 0], drip: [0, 0, 0, 0, 0, 1, 2, 3, 2, 1, 0, 0, 0, 0],
    nh: [[-15, -45], [-8, -42], [3, -38], [7, -37], [7, -36], [6, -37], [-5, -42], [-15, -45], [-15, -45], [-15, -45], [-15, -45], [-15, -45], [-15, -45], [-15, -45]],
    fh: [null, null, [12, -37], [13, -36], [13, -35], [12, -36], [11, -38], null, null, null, null, null, null, null],
    // (she sets the lance a hand's breadth further back and lets it fall into her shoulder: it crosses the bell behind her)
    free: [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0], fa: [182, 178, 166, 158, 156, 159, 174, 182, 182, 182, 182, 182, 182, 182],
    fq: [null, [-17, -3], [-20, -1], [-20, -1], [-20, -1], [-20, -1], [-17, -3], null, null, null, null, null, null, null],
    tw: [0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], jaw: [0, 0, 0, 0, 0, 1, 2, 2, 1, 0, 0, 0, 0, 0],
  },
  // the shatter: the lance is turned point down and lifted high in her fist, then driven into the floor before her,
  // where its glass bursts: acid and shards over the ground at his feet
  shatter: {
    lean: [0, -3, -6, -8, -8, 4, 22, 27, 27, 23, 15, 8, 3, 0], head: [0, -4, -8, -10, -10, 0, 10, 12, 12, 8, 4, 2, 0, 0], hy: [0, -1, -2, -2, -2, 0, 3, 4, 4, 3, 2, 1, 0, 0],
    nh: [[-15, -45], [-10, -56], [6, -62], [12, -72], [12, -73], [16, -66], [22, -54], [22, -53], [22, -53], [21, -54], [12, -52], [-2, -48], [-12, -45], [-15, -45]],
    la: [182, 150, 84, 14, 8, 6, 4, 4, 4, 14, 100, 160, 180, 182], grip: [44, 38, 28, 18, 18, 18, 18, 18, 18, 22, 32, 40, 44, 44],
    glow: [1, 2, 2, 3, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1], bell: [0, 1, 2, 3, 3, 0, -3, -3, -3, -2, -1, 0, 0, 0], burst: [0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 6, 7, 0, 0],
    nfx: [0, 0, 0, 0, 0, 2, 5, 5, 5, 5, 2, 0, 0, 0], nfup: [0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 2, 0, 0, 0], headK: [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0.4, 0.7, 1, 1], jaw: [0, 0, 0, 1, 1, 1, 2, 2, 1, 0, 0, 0, 0, 0],
  },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = CLIPS[name];
  if (name === 'idle') {
    // she shifts her weight onto the lance and back: the hip goes on, the skull tips to listen to the flask, the jaw clacks
    p.hx += [0, 0, 1, 1, 1, 1, 0, 0][j]; p.hy += [0, 0, -1, -1, -1, 0, 0, 0][j]; p.head += [0, 0, 3, 6, 6, 3, 0, 0][j]; p.slosh = [0, 1, 2, 1, -1, -2, -1, 0][j]; p.tw = j === 4 || j === 5 ? 1 : 0; p.glow = j >= 2 && j <= 4 ? 2 : 1; p.bell = [0, -1, -2, -2, 0, 1, 1, 0][j]; p.jaw = j === 5 ? 1 : 0;
  } else if (f.walk) {
    p.nf.x = 1 + STEP[j] * f.stride; p.nf.up = LIFT[j]; const q = (j + 4) % 8; p.ff.x = -4 + STEP[q] * f.stride; p.ff.up = LIFT[q];
    // the hips drop on each planted foot, the shoulders turn against them, the skull nods a key late
    p.hy += [0, 1, 0, -1, 0, 1, 0, -1][j]; p.hx += [0, 0, 1, 0, 0, 0, -1, 0][j]; p.lean = 3 + [1, 2, 0, -2, -1, -2, 0, 2][j]; p.bell = -2 + [2, 0, -2, 0, 2, 0, -2, 0][j]; p.slosh = [2, 1, 0, -1, -2, -1, 0, 1][j]; p.head = 3 + [-3, 0, 3, 0, -3, 0, 3, 0][j]; p.glow = j & 2 ? 2 : 1;
    // the lance is her third foot: planted, it goes back with the floor; then it is lifted and set on
    const sq = (j + 2) % 8; p.nh = [-13 + STEP[sq] * f.stride, -47 - LIFT[sq] * 0.8]; p.la = 183 - STEP[sq] * 2; p.grip = 46;
  } else if (name === 'hurt') {
    const h = f.hurt; p.hx -= R(3 * h); p.lean = -3 - 14 * h; p.head = 6 - 16 * h; p.bell = 5 * h; p.la = 182 + 9 * h; p.nh = [-15 - 2 * h, -45 - 3 * h]; p.glow = h > 0.5 ? 3 : 2; p.crack = j < 2 ? 1 : 0; p.slosh = -2 * h; p.tw = 1; p.jaw = h > 0.5 ? 2 : 1;
  } else if (name === 'ward') {
    const g = f.guard; p.bell = 24 * g; p.lean = -3 + 3 * g; p.head = 6 + 10 * g; p.nh = mix([-15, -45], [17, -52], min(1, g * 1.4)); p.la = 182 - 2 * g; p.grip = 44 - 10 * min(1, g * 1.4); p.sheen = g >= 1 ? j : 0; p.glow = g >= 1 ? 2 : 1; p.slosh = [2, 2, 1, 0, -1, 0, -1, -1, 0][j];
    // the rear foot steps under the bell first, then the knee comes up into it
    p.ff = { x: [-1, 5, 5, 5, 5, 5, 5, 0, -6][j], up: [3, 0, 0, 0, 0, 0, 0, 2, 0][j] }; p.nf = { x: [3, 8, 12, 12, 12, 12, 8, 3, 3][j], up: [0, 5, 9, 9, 9, 9, 3, 0, 0][j] };
  } else if (name === 'dodge') {
    // a hop back of her own: she sinks, kicks off with both feet tucked up into the bell, and lands sunk
    p.hy += [0, 3, -2, -4, -3, 2, 3, 0][j]; p.lean = -3 + [0, 9, 12, 9, 6, 3, 0, 0][j]; p.head = 6 + [0, 6, -4, -8, -4, 6, 2, 0][j]; p.bell = [0, -3, 6, 8, 5, -3, -2, 0][j];
    p.nf = { x: [3, 3, 1, 0, 1, 4, 3, 3][j], up: [0, 0, 5, 7, 4, 0, 0, 0][j] }; p.ff = { x: [-6, -6, -5, -4, -5, -7, -6, -6][j], up: [0, 0, 4, 7, 5, 0, 0, 0][j] };
    p.nh = [-15, -45 + [0, 2, -4, -6, -4, 2, 2, 0][j]]; p.la = 182 + [0, -2, -5, -6, -4, 2, 0, 0][j]; p.slosh = [0, 1, 2, 2, 1, -2, -1, 0][j]; p.jaw = j >= 2 && j <= 4 ? 1 : 0; p.glow = 2;
  } else if (name === 'death') {
    // struck, the bell crazes; it bursts from the hem, her shins buckling in the open; the rest of it goes and the
    // hoop drops about her; she sits down among the shards and falls back, the cloche bursting, the lance snapping in
    // two on the floor; and last the flask on her lap cracks and runs out
    p.dead = j + 1;
    p.hy = [-42, -42, -39, -33, -25, -16, -10, -8, -8, -8][j]; p.lean = [-9, -14, -18, -28, -46, -66, -80, -86, -87, -87][j]; p.head = [-10, -14, -10, -6, 0, 0, 0, 0, 0, 0][j]; p.jaw = [2, 2, 1, 2, 2, 2, 2, 2, 2, 2][j];
    p.nh = [[-14, -50], [-13, -52], [-12, -50], [-10, -44], [-8, -34], [-8, -22], [-10, -15], [-13, -15], [-14, -15], [-14, -15]][j];
    p.fh = [null, null, null, null, null, null, [1, -7], [-2, -3], [-3, -2], [-3, -2]][j];
    p.lance = { q: [-15, -1], a: [182, 190, 204, 222, 246, 270, 270, 270, 270, 270][j] }; p.snap = j >= 5 ? j - 4 : 0; p.back = j >= 5;
    p.nf.x = [3, 3, 4, 5, 8, 16, 26, 34, 36, 37][j]; p.ff.x = [-6, -6, -5, -4, 0, 8, 18, 27, 29, 30][j];
    p.crack = j < 4 ? 1 + (j > 0) : 0; p.dome = j < 4; p.glow = [3, 3, 2, 2, 2, 1, 1, 0, 0, 0][j]; p.slosh = [-2, -1, 1, 2, 1, 0, 0, 0, 0, 0][j]; p.tw = j & 1;
  } else if (c) {
    for (const kk of ['lean', 'head', 'hy', 'bell']) if (c[kk]) p[kk] += c[kk][j];
    for (const kk of ['nh', 'la', 'grip', 'glow', 'brood', 'burst', 'tw', 'headK', 'jaw', 'drip', 'elbow']) if (c[kk]) p[kk] = c[kk][j];
    if (c.fh) p.fh = c.fh[j]; if (c.back) p.back = !!c.back[j]; if (c.nfx) p.nf.x += c.nfx[j]; if (c.nfup) p.nf.up = c.nfup[j]; if (c.hxo) p.hx += c.hxo[j];
    if (c.free && c.free[j]) { p.lance = { q: c.fq[j], a: c.fa[j] }; p.mid = true; }
    p.slosh = R((c.lean ? c.lean[j] : 0) / 6);
  }
  return p;
}
// the bones under the bell, and the tilt the bell takes so that every one of them stays inside its glass
function legsOf(p) { return [[p.ff, -2, true], [p.nf, 2, false]].map(([g, sx, far]) => { const hip = [p.hx + sx, p.hy + 2], an = [g.x, -3 - g.up], kn = ikp(hip, an, THIGH, SHIN, -1).mid; return { hip, kn, an, g, far }; }); }
function fitBell(p, legs) {
  let lo = -60, hi = 60;
  for (const l of legs) for (const q of [l.kn, l.an]) { const d = q[1] - p.hy, x = q[0] - p.hx; if (d < 8) continue; const w = bellW(min(d, BL)) - 4.5; lo = max(lo, (Math.atan((x - w) / d) * 180) / PI); hi = min(hi, (Math.atan((x + w) / d) * 180) / PI); }
  return lo > hi ? (lo + hi) / 2 : min(max(p.bell, lo), hi);
}
// everything of a key that the drawing and the smears both need: the legs, the bell's tilt, the shoulders, the hands
function solve(f) {
  const p = pose(f), up = dir(180 - R(p.lean)), fw = dir(90 - R(p.lean));
  p.lean = R(p.lean); p.T = (s, t) => [p.hx + up[0] * s + fw[0] * t, p.hy + up[1] * s + fw[1] * t];
  p.legs = legsOf(p); p.whole = p.dead < 4; if (p.whole) p.bell = R(fitBell(p, p.legs));
  p.SN = p.T(18.5, -1); p.SF = p.T(18.5, 2); p.BC = p.T(4, 9.5);
  p.nh = reach(p.SN, p.nh, REACH); p.fh = reach(p.SF, p.fh || add(p.BC, [1, -9.5]), REACH);
  p.ln = p.lance ? { q: p.lance.q, a: p.lance.a, g: 0 } : { q: p.nh, a: p.la, g: p.grip };
  p.tip = add(p.ln.q, dir(p.ln.a), LEN - p.ln.g);
  return p;
}
// the bell's glass in the death: where each piece of it is, a key after it breaks away (world)
const SHARDS = [
  [33, -13, 2, -5, -3, 7], [31, -6, 2, -2, -6, 8], [33, 1, 2, 1, -7, 7], [31, 8, 2, 3, -6, 8], [33, 14, 2, 6, -3, 7], [24, -12, 2, -6, -6, 8], [23, 0, 2, 0, -8, 6], [24, 12, 2, 7, -6, 8],
  [12, -10, 3, -5, -5, 7], [9, 0, 3, -1, -7, 6], [12, 10, 3, 5, -5, 7], [4, -5, 3, -3, -6, 5], [4, 6, 3, 4, -6, 5],
];
function flown(x0, y0, vx, vy, n) { let x = x0, y = y0; for (let i = 0; i < n; i++) { const ny = y + vy + 8 * i; if (ny >= -1) return [x + vx * 0.5, -1, true]; x += vx; y = ny; } return [x, y, false]; }

// ---------------------------------------------------------------- one key
export function draw(k, f) {
  const st = stage(k, f), { P } = st, p = solve(f), ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  const { name, j } = f, H = [p.hx, p.hy], dj = p.dead - 1;
  const JT = joint(P(H), 180 - p.lean, 1), JB = joint(P(H), 180 + p.bell, 1), wT = p.T;
  const JH = joint(JT.at(24.5, 0.5), 180 - p.lean - p.head, 1), tilt = p.lean + p.head, bc = P(p.BC);
  const arm = (L, sh, hand, far, fist = true, bend = 1) => {
    const el = ikp(sh, hand, ARM[0], ARM[1], bend).mid, Wn = far ? WINE_F : WINE, B = far ? BONE_F : BONE;
    tube(L, [P(el), P(hand)], [3, 2], B, far ? 2 : 3);
    st.limb(L, sh, el, 2.8, 2, Wn, { belly: 0.3, bevel: 1.6, base: 0.55, contrast: 0.6 });
    { const q = P(el); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 2, far ? LACE[1] : LACE[3]); L.rect(R(q[0]) - 1, R(q[1]) + 1, 3, 1, far ? LACE[0] : LACE[2]); }
    if (fist) hand4(L, hand, far);
  };
  // the hand: a small fist of bone, a lit knuckle, a dark under it
  const hand4 = (L, hand, far) => { const B = far ? BONE_F : BONE, q = P(hand), x = R(q[0]), y = R(q[1]); L.rect(x - 1, y - 2, 4, 4, B[4]); L.rect(x - 1, y - 2, 2, 1, B[5]); L.rect(x, y + 1, 3, 1, B[2]); L.px(x + 2, y - 1, B[2]); };

  // ---- the lance: a pipette of glass as tall as she is, brass at its butt and its neck, the acid in it
  const lit = p.glow > 2;
  // a length of it (s from the butt) in a frame of its own; kf: how much of its glass head has grown
  const lancePart = (L, J, g, s0, s1, kf) => {
    const Ls = (s, t = 0) => J.at(s - g, t), a = Ls(max(s0, 2)), b = Ls(min(s1, LEN - 17)), tall = abs(J.u[1]) >= abs(J.u[0]);
    for (const [o, c] of [[-1, GL[4]], [0, ACID[lit ? 6 : 5]], [1, GL[2]]]) { const d = tall ? [o, 0] : [0, o]; masked(L, null, add(a, d), add(b, d), c); }
    if (s0 <= 0) { L.poly([Ls(-0.5, -2), Ls(2.5, -2), Ls(2.5, 2), Ls(-0.5, 2)], BRASS[4]); const q = Ls(0, -1.4); L.rect(R(q[0]), R(q[1]), 1, 1, BRASS[6]); }
    else for (const [s, t] of [[s0 - 1.5, -1.4], [s0 - 3, 0.6]]) { const q = Ls(s, t); L.rect(R(q[0]), R(q[1]), 2, 1, GL[5]); }
    if (s1 < LEN - 17) { for (const [s, t] of [[s1 + 1.5, 1.2], [s1 + 3, -0.8]]) { const q = Ls(s, t); L.rect(R(q[0]), R(q[1]), 2, 1, GL[5]); } return; }
    L.poly([Ls(LEN - 18, -2.6), Ls(LEN - 15, -2.6), Ls(LEN - 15, 2.6), Ls(LEN - 18, 2.6)], (x, y) => (J.st(x, y)[1] < -0.8 ? BRASS[6] : J.st(x, y)[1] > 1 ? BRASS[2] : BRASS[4]));
    if (kf > 0) { const n = 15 * kf, w = 3.4 * (0.5 + 0.5 * kf), h0 = LEN - 15, m = glass(L, [Ls(h0, -1.6), Ls(h0 + n * 0.33, -w), Ls(h0 + n * 0.67, -w * 0.65), Ls(h0 + n, 0), Ls(h0 + n * 0.67, w * 0.65), Ls(h0 + n * 0.33, w), Ls(h0, 1.6)], { body: GL[2] }); masked(L, m, Ls(h0 + 1, 0), Ls(h0 + n - 3, 0), ACID[lit ? 6 : 5]); }
    else for (const [s, t] of [[LEN - 14, -1.6], [LEN - 12.5, 0.4], [LEN - 14, 1.8]]) { const q = Ls(s, t); L.rect(R(q[0]), R(q[1]), 1, 2, GL[4]); }
  };
  const ln = p.ln, JL = joint(P(ln.q), ln.a, 1), tip = p.tip;
  const lance = (L) => {
    if (!p.snap) { lancePart(L, JL, ln.g, 0, LEN, p.headK); return; }
    // snapped on the floor: the butt half lies where it fell, the other skips once and lies beside it
    lancePart(L, JL, 0, 0, 34, 1);
    const [q, a] = [[[-44, -12], 300], [[-36, -7], 282], [[-30, -5], 271], [[-30, -4], 270], [[-30, -4], 270]][p.snap - 1];
    lancePart(L, joint(P(q), a, 1), 34, 34, LEN, 1);
    const s = P([-52, 0]); L.rect(R(s[0]), R(s[1]) - 2, [5, 8, 10, 11, 11][p.snap - 1], 2, ACID[4]); L.rect(R(s[0]) + 2, R(s[1]) - 2, [2, 4, 5, 6, 6][p.snap - 1], 1, ACID[6]);
  };
  if (p.back) st.part(lance, { sep: GL[0] });

  // ---- the far arm (its fist is laid on the flask further down)
  st.part((L) => arm(L, p.SF, p.fh, true, false));

  // ---- the bell: a dome of glass with an oval mouth, her shins inside it, a brass hoop about it, the pattens under its lip
  const bones = (L, R1, R2, knob) => {
    const q = P([p.hx, p.hy + 2]); L.rect(R(q[0]) - 3, R(q[1]) - 1, 7, 3, R1[3]); L.rect(R(q[0]) - 3, R(q[1]) - 1, 4, 1, R1[4]); L.rect(R(q[0]) - 1, R(q[1]) + 1, 2, 1, MAR[1]);   // the pelvis
    for (const l of p.legs) { const B = l.far ? R2 : R1; tube(L, [P(l.hip), P(l.kn), P(l.an)], [3, 2, 2], B, 3, { flat: true }); const c = P(l.kn), x = R(c[0]) - 2, y = R(c[1]) - 2; L.rect(x, y, 4, 4, B[knob]); L.rect(x, y, 2, 1, B[min(5, knob + 1)]); L.rect(x + 1, y + 3, 3, 1, B[knob - 1]); }
  };
  const feet = (L) => { for (const l of p.legs) st.stamp(L, made(l.far ? 'footF' : 'foot', FOOT, l.far ? BRF : BR), [2, 2], [l.g.x, -l.g.up]); };
  const arcOf = (J, d, w, m, sgn) => { const out = []; for (let i = 0; i <= 12; i++) { const u = -1 + i / 6; out.push(J.at(-(d + sgn * m * Math.sqrt(max(0, 1 - u * u))), w * u)); } return out; };
  const brass = (u) => BRASS[u < 0.3 ? 5 : u < 0.7 ? 4 : 3];
  if (p.whole) st.part((L) => {
    const m0 = 3.5 + abs(p.bell) * 0.12, hm = 2 + abs(p.bell) * 0.08, half = p.dead === 3, dark = p.brood > 0;
    // the far lip of its mouth and the far half of the hoop, seen through the glass
    if (!half) path(L, null, arcOf(JB, BL, 13, m0, -1), dark ? ACID[2] : GL[2]);
    path(L, null, arcOf(JB, 14, bellW(14) - 1.5, hm, -1), BRASS_F[4]);
    bones(L, half ? BONE : dark ? BONE_F : BONE_N, half ? BONE_N : dark ? dim(BONE, 3) : BONE_F, dark ? 3 : 4);
    const side = half ? BELL.filter(([d]) => d < 18) : BELL;
    const outline = half
      ? [...side.map(([d, w]) => JB.at(-d, w)), ...[[19, 13.9], [15, 9], [21, 5], [16, 0], [22, -4], [15, -8], [20, -13.9]].map(([d, t]) => JB.at(-d, t)), ...side.slice().reverse().map(([d, w]) => JB.at(-d, -w))]
      : [...BELL.map(([d, w]) => JB.at(-d, w)), ...arcOf(JB, BL, 15, m0, 1).slice(1, -1).reverse(), ...BELL.slice().reverse().map(([d, w]) => JB.at(-d, -w))];
    const a0 = JB.at(-3, 0), a1 = JB.at(-(half ? 14 : BL), 0), lvl = BL * (1 - p.brood / 3) - 1;
    const m = glass(L, outline, { spec: [min(a0[1], a1[1]), max(a0[1], a1[1]) + 1], fill: (x, y) => {
      const [s, t] = JB.st(x, y), d = -s, inMouth = !half && ((d - BL) / m0) ** 2 + (t / 14.5) ** 2 < 1;
      if (dark && d > lvl) return inMouth ? ACID[6] : d > lvl + 18 ? ACID[5] : d > lvl + 8 ? ACID[4] : d > lvl + 1 ? ACID[3] : ACID[6];
      return inMouth ? GL[0] : 0;
    } });
    // two hard reflections on its shoulder, the sweep of the light across it as it is turned to him
    if (!dark) { tint(L, JB.pts([[-7, 4], [-7, 7], [-17, 6], [-17, 3]]), GL[1], GL[2]); tint(L, JB.pts([[-8, 8.4], [-8, 9.6], [-15, 8.6], [-15, 7.4]]), GL[1], GL[3]); tint(L, JB.pts([[-24, -9], [-24, -7], [-31, -8], [-31, -10]]), GL[1], GL[2]); }
    if (p.sheen > 1) { const o = [-9, -3, 3, 9][p.sheen - 2]; for (let i = 0; i < 2; i++) masked(L, m, JB.at(-5, o + i), JB.at(-30, o + i + 6), i ? GL[4] : GL[5]); }
    if (p.crack) { zig(L, m, JB.at(-8, -5), [[3, 5], [-2, 4], [4, 6], [-1, 5]]); zig(L, m, JB.at(-26, 9), [[-3, -4], [2, -4], [-3, -3]]); if (p.crack > 1) { zig(L, m, JB.at(-14, 4), [[-3, 6], [3, 5], [-2, 7]]); zig(L, m, JB.at(-22, -6), [[4, 4], [-1, 6], [3, 4]]); zig(L, m, JB.at(-30, -2), [[-4, -5], [-1, -6]]); } }
    // the near half of the hoop over all of it, the thick lip of the mouth, the brass ring it hangs from
    const hp = arcOf(JB, 14, bellW(14), hm, 1); path(L, m, hp, brass); path(L, m, hp, BRASS[2], 1);
    if (!half) { const lip = arcOf(JB, BL, 15, m0, 1); path(L, null, lip, GL[4], -1); path(L, null, lip, GL[5]); }
    L.poly(JB.pts([[1, -5.5], [1, 5.5], [-2, 6.5], [-2, -6.5]]), (x, y) => { const t = JB.st(x, y)[1]; return t < -2.5 ? BRASS[5] : t > 3 ? BRASS[2] : BRASS[4]; });
    feet(L);
  }, { sep: GL[0] });
  else st.part((L) => { bones(L, BONE, BONE_N, 4); feet(L); }, { sep: BONE[0] });
  // the bell in pieces: flung from the hem first, then the rest; each lies where it comes down, the hoop about her
  if (p.dead > 2) st.part((L) => {
    SHARDS.forEach(([d, t, born, vx, vy, sz], i) => { const n = dj - born + 1; if (n < 1) return; const [x, y, down] = flown(-1 + t, -42 + d, vx, vy, n); shard(L, P([x, y]), 130 + i * 47 + n * 55, sz, down); });
    if (dj >= 3) { const cy = [-22, -9, -2, -2, -2, -2, -2][dj - 3], J = joint(P([-1, cy]), 180, 1), m = dj < 5 ? 2.5 : 1.5; path(L, null, arcOf(J, 0, 13, m, -1), BRASS_F[4]); const fr = arcOf(J, 0, 14, m, 1); path(L, null, fr, brass); path(L, null, fr, BRASS[2], 1); }
  });

  if (p.mid) st.part(lance, { sep: GL[0] });

  // ---- the bodice: oxblood, a seam under the arm, lacing, a lace collar, a knot of the sash at her back
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -4.5], [0, 4.5], [5, 3.6], [12, 5.2], [16.5, 5], [20, 2.6], [20.5, -3.6], [16, -4.8], [10, -4], [5, -3.2]]), WINE, { bevel: 2.4, base: 0.56, contrast: 0.62 });
    L.poly(JT.pts([[1.5, -1.4], [9, -2], [15, -2.8], [15, -1.2], [9, -0.4], [1.5, 0.4]]), WINE[1]);
    L.poly(JT.pts([[16.6, -4.6], [20.2, -3.6], [20.2, -0.6], [17.4, -1.2]]), WINE[4]);
    L.poly(JT.pts([[12.5, 2.2], [16, 2.4], [16, 4.6], [12.5, 4.8]]), WINE[3]); masked(L, m, JT.at(12, 1.4), JT.at(12, 5.4), WINE[1]);
    for (const sv of [2.5, 5.5, 8.5]) { const q = JT.at(sv, 2.6); L.rect(R(q[0]), R(q[1]), 2, 1, LACE[3]); }
    rivets(L, [JT.at(15.5, 3.2)], BRASS, m);
    L.poly(JT.pts([[19.4, -4], [19.4, 3.4], [21.6, 2.6], [21.6, -3.2]]), LACE[3]); L.poly(JT.pts([[19.4, -4], [19.4, -1], [21.6, -1], [21.6, -3.2]]), LACE[4]);
    L.poly(JT.pts([[1, -6.5], [3.6, -4], [1, -4], [-1, -6]]), WINE[3]);
    tube(L, [JT.at(21, 0), JT.at(24, 0.5)], 3, BONE, 3, { flat: true });   // the bones of her neck
  }, { sep: WINE[0] });

  // ---- the flask of her belly: acid, and what is curled in it; her far hand laid on it
  const broke = p.dead > 7, drained = p.dead > 6;
  st.part((L) => {
    const r = 9, pts = []; for (let i = 0; i < 20; i++) { const a = (i / 20) * PI * 2; if (broke && sin(a) < -0.2) continue; pts.push([bc[0] + cos(a) * r, bc[1] + sin(a) * r * (broke ? 0.7 : 1)]); }
    const lv = R(bc[1]) - 2 + (drained ? 5 : 0), gi = [3, 4, 4, 5][p.glow] ?? 4;
    const m = glass(L, pts, { spec: [bc[1] - 5, bc[1] - 2], body: GL[0], fill: (x, y) => {
      if (broke) return 0;
      const dx = x - bc[0], dy = y - bc[1], rr = hypot(dx, dy) / r, top = lv + R(dx * p.slosh * 0.14) - (abs(dx) > 5.5 ? 1 : 0);   // the meniscus climbs the glass
      if (y < top) return 0; if (y === top) return ACID[6]; if (y === top + 1) return ACID[min(6, gi + 1)];
      // shaded as a ball: a dark crescent along the wall away from the light, a pale one toward it
      return rr > 0.62 && dx + dy > 3 ? ACID[gi - 2] : rr > 0.4 && dx + dy > 5 ? ACID[gi - 1] : rr > 0.55 && dx - dy * 0.3 < -3 ? ACID[min(6, gi + 1)] : ACID[gi];
    } });
    if (!broke) { const g = made('grub' + (p.tw & 1), GRUBS[p.tw & 1], GR); L.blit(g, R(bc[0]) - 5, lv + 1 + (drained ? -4 : 0)); if (p.glow > 1 && !drained) { L.rect(R(bc[0]) + 4, lv - 3 - (p.glow > 2), 2, 2, ACID[6]); if (p.glow > 2) L.rect(R(bc[0]) - 4, lv - 5, 2, 2, ACID[5]); } }
    if (p.crack || drained) zig(L, m, [bc[0] - 2, bc[1] - 6], [[2, 3], [-2, 3], [3, 3]]);
    // the brass band that girds it to her
    const b0 = JT.at(-0.5, 3.5), b1 = JT.at(11, 4.5); if (!broke) { L.line(R(b0[0]), R(b0[1]), R(b0[0]) + 2, R(b0[1]), BRASS[4]); L.line(R(b1[0]), R(b1[1]), R(b1[0]) + 2, R(b1[1]), BRASS[5]); }
    // the wrist coming over it, the fist
    const el = ikp(p.SF, p.fh, ARM[0], ARM[1], 1).mid, w0 = mix(el, p.fh, 0.5); tube(L, [P(w0), P(p.fh)], [3, 2], BONE_N, 3); hand4(L, p.fh, false);
  }, { sep: GL[0] });
  if (drained) st.part((L) => { const w = [12, 20, 26][min(2, p.dead - 7)]; pool(L, P, p.BC[0] - w * 0.4, p.BC[0] + w * 0.6); });

  // ---- the skull under its cloche, the crown of three spines
  const veil = W(JH.at(17, -5.5));
  st.part((L) => {
    L.poly(JT.pts([[22.4, -5.5], [22.4, 6.5], [24.8, 6.5], [24.8, -5.5]]), (x, y) => { const t = JT.st(x, y)[1]; return t < -2.5 ? BRASS[5] : t > 3.5 ? BRASS[2] : BRASS[4]; });
    const kind = tilt < -10 ? 'back' : tilt > 14 ? 'fwd' : 'level', S = SKULLS[kind], pal = p.dead > 6 ? SKD : SK, id = kind + (p.dead > 6 ? 'd' : '');
    const sk = JH.at(0.6, 1.6), gx = R(sk[0]) - 5, lie = p.dead > 5 ? P([0, [-6, -1, -1, -1, -1][p.dead - 6]])[1] : null, gy = (lie === null ? R(sk[1]) : R(lie)) - 12 - (lie === null ? 0 : 2);
    const jw = kind === 'back' ? max(2, p.jaw) : p.jaw;   // (a head thrown back hangs its jaw open)
    L.blit(made('skc' + id, S[0], pal), gx, gy); if (jw) L.rect(gx + (kind === 'back' ? 4 : 3), gy + 9, 6, jw, MAR[0]); L.blit(made('skj' + id, S[1], pal), gx, gy + 9 + jw);
    if (!p.dome) return;
    const m = glass(L, JH.pts(prof([[0, 7.5], [7, 8.5], [12, 8], [15.5, 6.4], [18, 3.6], [19.2, 1]])), { spec: [JH.at(13, 0)[1], JH.at(4, 0)[1]], body: GL[0] });
    if (p.crack) { zig(L, m, JH.at(15, -2), [[2, 3], [-2, 3], [3, 4], [-1, 3]]); if (p.crack > 1) zig(L, m, JH.at(10, 5), [[-3, 2], [1, 3], [-3, 3]]); }
  }, { sep: GL[0] });
  // three spines of glass, each its own: a lit flank, a shaded one, fanned
  if (p.dome) st.part((L) => {
    for (const [s, t, l, da] of [[16.4, -5.4, 8, 26], [19, 0, 12, 0], [16.4, 5.4, 8, -26]]) {
      const b = JH.at(s, t), a = JH.a + da, tp = add(b, dir(a), l), n = dir(a + 90), lo = add(b, n, 1.6), hi = add(b, n, -1.6);
      L.poly([lo, tp, hi], GL[2]); L.poly([lo[0] + lo[1] < hi[0] + hi[1] ? lo : hi, tp, b], GL[4]); L.line(R(b[0]), R(b[1]), R(tp[0]), R(tp[1]), GL[5]);
    }
  });
  // the cloche gone to pieces about her head
  if (p.dead > 4) st.part((L) => { const c0 = [-22, -52]; [[-5, -4, -4, -4, 6], [0, -8, -1, -6, 5], [5, -3, 3, -5, 6], [-3, 4, -5, -2, 5], [4, 5, 2, -3, 5], [-7, 2, -6, -5, 4]].forEach(([dx, dy, vx, vy, sz], i) => { const n = dj - 3, [x, y, down] = flown(c0[0] + dx, c0[1] + dy, vx, vy, n); shard(L, P([x, y]), 100 + i * 61 + n * 50, sz, down); }); });

  // ---- the lance before her, the near arm
  if (!p.back && !p.mid) st.part(lance, { sep: GL[0] });
  st.part((L) => arm(L, p.SN, p.nh, false, true, p.elbow || 1), { sep: WINE[0] });

  // ---- what the blow is, and where
  const sweep = (n = 8) => { const a = solve({ ...f, j: j - 1 }), out = []; for (let i = 0; i <= n; i++) { const u = i / n; out.push(add(mix(a.nh, p.nh, u), dir(lerp(a.la, p.la, u)), LEN - lerp(a.grip, p.grip, u))); } return out; };
  if (name === 'acid') {
    // (the blow lies along the shaft before her fist, at the height of his chest: the arc over it is only the acid's light)
    if (j === 6 || j === 7) { const sw = sweep(); st.under((L) => smear(L, sw.map(P), j === 6 ? 7 : 5, SPLASH, { side: 1, hard: true })); }
    st.hit(mix(p.nh, tip, 0.35), tip, 5); if (f.live) cutTo(st, f, { top: -62, low: -36, near: 29, far: 46 });
    if (j >= 5 && j <= 7) st.part((L) => { for (let i = 0; i < 3; i++) { const q = P(add(tip, dir(100 - i * 22), 5 + (j - 5) * 4 + i * 2)); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, ACID[5]); L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 1, ACID[6]); } });
    st.aim(tip);
  } else if (name === 'lance') {
    // the thrust: a hard streak along the way its point went, and the blow along the whole of the shaft before her fist
    if (j === 6) st.under((L) => smear(L, sweep().map(P), 5, [GL[2], GL[3], GL[4], GL[5]], { side: -1, hard: true }));
    st.hit(p.nh, add(tip, [-3, 0]), 5);
    st.aim(tip);
  } else if (name === 'birth') {
    if (p.drip) st.part((L) => { const q = P([p.hx + 14, 0]), d = p.drip; pool(L, P, p.hx + 6, p.hx + 10 + d * 6); tongue(L, [q[0], q[1] - 2], 3 + d * 3, 3, j & 1 ? 1 : -1); if (d > 1) tongue(L, [q[0] + 7, q[1] - 2], 2 + d * 2, 2, j & 1 ? -1 : 1); });
    st.aim([p.hx + 18, -4]);
  } else if (name === 'shatter') {
    const PX = 25.6, b = p.burst;   // where the point goes into the floor: the burst stays there whatever the lance does after
    if (j === 6) st.under((L) => smear(L, sweep().map(P), 7, [GL[3], GL[4], ACID[5], ACID[6]], { side: -1, hard: true }));
    if (b) st.part((L) => {
      const q = P([PX, 0]), sh = (list) => list.forEach(([a, r, sp, l, down], i) => shard(L, down ? [q[0] + r, q[1] - 1] : add([q[0] + 2, q[1] - 5], dir(a), r), sp + i * 40, l, down));
      if (b === 2) { pool(L, P, PX - 13, PX + 27); for (const [dx, h, w, wb] of [[-8, 12, 4, -2], [0, 30, 6, 1], [10, 20, 5, 3], [20, 9, 3, 3]]) tongue(L, [q[0] + dx, q[1] - 2], h, w, wb); sh([[120, 9, 100, 5], [150, 12, 130, 6], [180, 13, 90, 5], [210, 12, 60, 6], [240, 9, 140, 5]]); }
      else if (b === 3) { pool(L, P, PX - 14, PX + 28); for (const [dx, h, w, wb] of [[-11, 15, 4, -3], [-2, 22, 6, 2], [9, 24, 5, 4], [20, 14, 4, 4]]) tongue(L, [q[0] + dx, q[1] - 2], h, w, wb); sh([[112, 17, 150, 5], [146, 22, 40, 6], [180, 25, 120, 5], [214, 22, 10, 6], [248, 17, 80, 5]]); }
      else if (b === 4) { pool(L, P, PX - 15, PX + 29); for (const [dx, h, w, wb] of [[-10, 8, 3, -2], [0, 12, 5, 2], [11, 13, 4, 3], [22, 7, 3, 2]]) tongue(L, [q[0] + dx, q[1] - 2], h, w, wb); sh([[104, 20, 200, 5], [140, 18, 90, 6], [0, 2, 0, 5, 1], [220, 18, 60, 6], [256, 20, 130, 5]]); }
      else { const k2 = [1, 0.7, 0.4][b - 5]; pool(L, P, PX - 15 * k2, PX + 29 * k2); if (b === 5) for (const [dx, h, w, wb] of [[0, 5, 3, 1], [12, 4, 3, 2]]) tongue(L, [q[0] + dx, q[1] - 2], h, w, wb); sh([[0, -19, 0, 5, 1], [0, -9, 0, 4, 1], [0, 2, 0, 5, 1], [0, 16, 0, 4, 1], [0, 27, 0, 5, 1]].slice(0, b === 7 ? 3 : 5)); }
    });
    // (the blow lies where the acid is drawn, and no further)
    st.hit([PX - 4, -7], [PX + 18, -7], 9); st.hit(mix(ln.q, tip, 0.45), [tip[0], -5], 5);
    st.aim([PX, -4]);
  } else st.aim(tip);

  const top = W(JH.at(19, 0))[1], body = p.dead > 4 ? [R(p.hx) - 30, -24, 44, 24] : [R(p.hx) - 13, R(top), 28 + (f.guard >= 1 ? 14 : 0), -R(top)];
  const keep = (c) => c === ACID[5] || c === ACID[6] || c === GL[5];
  return st.done({ body, keep, anch: { veil: p.dome ? veil : wT(24, -3), sash: wT(1.5, -5.5) } });
}
