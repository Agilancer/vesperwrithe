// The Valet (the Household), remade from scratch on the Household's shared body (_body.mjs): the lord's own body-servant,
// a hundred years dead and still immaculate. A long cadaverous face, the cheek fallen in, a heavy lid, powdered hair
// in two rolls over the ear and drawn back into a black ribbon queue; a high starched stock; a plum livery coat to the
// thigh, laced in tarnished gold, its back striped, a gold sash, white ruffles at the wrists; plum knee breeches, white
// clocked stockings and black buckled shoes. A leather strop swings from his sash, a thin striped towel lies over the
// far arm (what hangs of it is cloth the game hangs on him: src/foes/redo/valet.js), and his master's cut-throat razor
// stands open in his leading hand. He stands side on, slightly bowed.
import { clip, joint, sculpt, trim, rivets, add, dim, grid, R, PAL } from '../_kit.mjs';
import { T, walkFeet, figure, neckOf, swept, swivel, hang, sheet, surface } from './_body.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV, PHOBOS: PH, ARMS } = PAL;
const PLUM = PH.violet, GOLD = ENV.gold, BLACK = G.black, STEEL = G.steel, HORN = ARMS.horn, HIDE = PH.leather, SKIN = D.stoneG, POWDER = D.boneAsh, RED = PH.blood;
const LINEN = G.linen, LINEN_F = dim(LINEN, 1), SKIN_F = dim(SKIN, 1), PLUM_F = dim(PLUM, 1), BREECH = PLUM, BREECH_F = dim(PLUM, 1);

// his head, by hand at each tilt it is seen at (piv: the foot of the stock; bow: where the ribbon ties the queue)
const HP = { k: BLACK[0], P: POWDER[5], p: POWDER[4], q: POWDER[3], u: POWDER[2], S: SKIN[5], s: SKIN[4], d: SKIN[3], D: SKIN[2], i: D.porcelain[5], E: BLACK[0], o: BLACK[0], m: D.skin[1], W: G.linen[4], w: G.linen[3], b: BLACK[3], B: BLACK[4] };
const UP = `
.......kkkk......
....kkkPPPpskk...
...kPPPPPPpSSSk..
..kPPPPPPpuSSSk..`, LEVEL = `
......kkkkkk.....
....kkPPPPPpkk...
...kPPPPPPPpusk..
..kPPPPPPPpuSSk..
..kppppppquSSSSk.
..kPPPPPpkuSSSSk.`, JAW = `
..kpqqqqpksSSSSSk
kkbkuuuukssSSSSk.
kBBkbkkdsSSSSSsk.
kbBBBkddddsSmmk..
kBBkbksddddSSSk..
.kkkkkkssddsSSk..
....kwWWWWWwk....
....kWWWWWWWk....
....kwWWWWWwk....
.....kkkkkkk.....`;
const HEADS = Object.fromEntries(Object.entries({
  // bowed a little, the lid heavy over the eye; and the lid lifted: he has seen something out of its place
  calm: [LEVEL + `
..kpqqqqpkudddSk.
..kuuuuuukuDDDSk.
..kPPPPPpkSiESSSk` + JAW, [7, 15], [-7, -2]],
  hard: [LEVEL + `
..kpqqqqpkuSddDk.
..kuuuuuukuDDDDk.
..kPPPPPpkSSiESSk` + JAW, [7, 15], [-7, -2]],
  up: [UP + `
.kPPPPPpuSSSddk..
.kppppPPpusSDDSk.
kpuPPPqqkuSiESSk.
kPPpqquukusSSSSSk
kpqquuuPPkssSSSSk
.kuuuPPPqqksSSSk.
..kPPpqquukssmmk.
.kkkpquuuksddSSk.
.kBBkuukksdddSSk.
.kbBBBkssddddSsk.
.kBBkbkkkssdSSk..
..kkkkkvwkkkkkk..
....kkkWWWWwk....
......kWWWWwk....
.......kkkkk.....`.replace(/v/g, 'w'), [10, 15], [-7, -2]],
  // the jaw dropped, the eye shut
  cry: [UP + `
.kPPPPPpuSSddSk..
.kppppPPpusSSSSk.
kpuPPPqqkuSDDDSk.
kPPpqquukusSSSSSk
kpqquuuPPkssSSSSk
.kuuuPPPqqksSmmk.
..kPPpqquukdsmk..
.kkkpquuukddookk.
.kBBkuukksdddook.
.kbBBBkssddddmmsk
.kBBkbkkkssdddSSk
..kkkkkwwkkkksskk
....kkkWWWWkkkk..
......kWWWWwk....
.......kkkkk.....`, [10, 15], [-7, -2]],
  down: [`
......kkkkkk.....
....kkPPPPPPkk...
....kPPPPPPPPPk..
...kpPPPPPPPPPkk.
...kpppppPPPPPusk
...kPPPuppppppuSk
...kpqPPPuqqquSSk
...kuuqqPPpkudSSk
.kkkPPuuqqpkDDDSk
kBBkpqPPuuukSiESk
kbBBkuqqPPksSSSSk
kBBkbkuuuuksSSSSk
.kkkkkkddddsSSsk.
..kwkksddddSmmk..
..kWWWkssdsSSSk..
..kWWWWkkkSSkk...
...kwWWWwkkk.....
....kkkkkk.......`, [5, 14], [-6, -3]],
  // going over backward, and on the back of his head on the floor, not a hair out of place
  fall: [`
......kkkkkk......
....kkppSSSSk.....
..kkPPPuSSddSk....
.kPPPPPuSSDDSSk...
.kPPPPpuSSDDSSSk..
kPPPppPPusSSSSSk..
kPPppPPqkusSSSmk..
kpppPPqukPPsSSkk..
kpkPPqukPPqksdook.
kkPPqukPPqukddoomk
.kkuukPPqukddddmSk
..kkkPPqukkssddSk.
...kkkukkkksssskk.
....kBBkbBBkkkkWwk
....kkbBBBkwwWWWwk
....kBBkbkkkWWWWk.
......kk...kkwwk..
.............kk...`, [13, 13], [-7, 1]],
  floor: [`
........kkkk.........
....kkkkSSSSkk.......
...kPuSSSSSSSSk......
..kPPuSdSDSSSSmkkk...
.kPPPuSdSDSSSkmoomk..
.kPPPuuuusSsSsoooSsk.
kPPPpPPpkPPpddsssSkwk
kPPppPqukPqukddddkWWk
kPPppPqukPqukdddskWWk
kPpppPqukPqukssskkWWk
.kpppqquukqqukkkkWWwk
.kkppuuukkuukkbkkwwk.
...kkkkkkkkBBkBBkkk..
..........kbBBBbk....
..........kBBkBBk....
...........kk.kk.....`, [15, 8], [-3, 5]],
}).map(([k, [t, piv, bow]]) => [k, { g: grid(t, HP), piv, bow }]));

// the cut-throat: a short broad blade, square at its end (a dull spine, the hollow-ground dark of its face, a wide
// bright edge), standing open at an elbow to its curved horn handle, a brass pin at each end. J: the pivot, along the blade
const TIP = 12.4;
function blade(L, J, hs = 1) {
  const H = [[0, 0], [-2.2, 4], [-3.6, 7.4], [-3.6, 10.6], [-2.4, 13]].map(([s, t]) => J.at(s * 0.9, t * 0.86 * hs));   // the handle, bowed (hs -1: swung over to the back of the blade)
  for (let i = 0; i + 1 < H.length; i++) { const [a, b] = [H[i], H[i + 1]]; for (let k = 0; k <= 6; k++) { const x = R(a[0] + ((b[0] - a[0]) * k) / 6), y = R(a[1] + ((b[1] - a[1]) * k) / 6); L.rect(x - 1, y, 3, 2, HORN[2]); } }
  for (let i = 0; i + 1 < H.length; i++) { const [a, b] = [H[i], H[i + 1]]; for (let k = 0; k <= 6; k++) { const x = R(a[0] + ((b[0] - a[0]) * k) / 6), y = R(a[1] + ((b[1] - a[1]) * k) / 6); L.rect(x, y, 1, 1, HORN[4]); } }
  { const e = H[4].map(R); L.rect(e[0], e[1], 2, 1, GOLD[4]); }
  L.poly(J.pts([[0.4, -1.2], [3.4, -1.6], [3.4, 1], [0.4, 0.8]]), STEEL[4]);
  L.poly(J.pts([[2.6, -2.3], [TIP - 0.8, -2.3], [TIP, -1.4], [TIP, 2.7], [3.4, 2.7], [2.6, 1.4]]), (x, y) => { const [q, t] = J.st(x, y); return t > 0.7 ? STEEL[6] : t < -1.3 ? STEEL[3] : t < -0.3 ? STEEL[2] : q > TIP - 1.2 ? STEEL[5] : STEEL[4]; });
}
function razor(L, c, ang) {
  const J = joint(c.P(c.TN), ang, 2); blade(L, J, c.p.hs);
  const h = J.at(-0.6, 1.2).map(R); L.rect(h[0] - 1, h[1] - 2, 4, 4, SKIN[5]); L.rect(h[0] - 1, h[1] + 1, 4, 1, SKIN[3]); L.rect(h[0] - 1, h[1], 3, 1, SKIN[4]); const v = J.at(1.4, -0.4).map(R); L.rect(v[0], v[1], 2, 1, GOLD[4]);   // his fist round the tang
}
// a black court shoe: a red heel, a gold buckle; it turns about the ankle as his feet leave the ground
const shoeOf = (Rp, far) => (L, q, up, f, turn = 0) => {
  const V = swivel(q, turn), m = sculpt(L, [V(-2.6, -1.8), V(1.6, -2.2), V(3.4, -0.8), V(6, 1.2), V(7, 3), V(6.6, 4), V(-2.6, 4)], Rp, { bevel: 1.4, base: 0.42, contrast: 0.7 });
  for (const [x, y] of [[-2.4, 2.6], [-1.4, 2.6], [-2.4, 3.4], [-1.4, 3.4]]) { const a = V(x, y).map(R); if (m.a(a[0], a[1])) L.px(a[0], a[1], RED[far ? 2 : 3]); }
  const b = V(2.6, -0.6).map(R); L.rect(b[0], b[1], 2, 2, GOLD[far ? 2 : 4]); L.px(b[0] + 1, b[1] + 1, GOLD[far ? 1 : 2]);
  if (!turn) for (let y = -9; y <= -5; y++) { const a = add(q, [-0.4, y]).map(R); if (L.a(a[0], a[1])) L.px(a[0], a[1], far ? LINEN[1] : PLUM[4]); }   // the clock on the stocking
};
const garter = (Rp) => (L, kn, far) => { const x = R(kn[0]), y = R(kn[1]); L.rect(x - 2, y + 1, 5, 1, Rp[far ? 1 : 2]); L.rect(x + 1, y, 2, 2, Rp[far ? 2 : 4]); };   // the knee band and its buckle
// a strip cut from threads run through the clip (hang()): the strop at his sash, the queue
function strap(L, c, thr, paint, nv = 60) { const at = surface(Array.from({ length: thr[0].length }, (_, k) => thr.map((t) => t[k]))); sheet(L, (u, v) => c.P(at(u, v)), paint, { nu: 14, nv }); }
const strop = (u, v) => (v < 0.08 ? STEEL[5] : v > 0.9 ? GOLD[3] : v > 0.8 ? HIDE[2] : u < 0.3 ? HIDE[3] : u > 0.72 ? HIDE[5] : HIDE[4]);
const queue = (u, v) => (v < 0.3 || Math.abs(v - 0.62) < 0.08 ? BLACK[2] : u > 0.55 ? POWDER[2] : POWDER[1]);   // bound in black and in his head's own shade: a pale one streaming behind him read as a second knife

// the ruffle at his wrist, white and full, over the hand
const ruffle = (L, J, Rp) => { sculpt(L, J.pts([[-4.8, -2], [-2, -3.4], [-1, -2.4], [-1.6, -1], [-0.8, 0.2], [-1.6, 1.4], [-1, 2.6], [-2, 3.4], [-4.8, 2]]), Rp, { bevel: 1.2, base: 0.84, contrast: 0.44 }); for (const t of [-1.2, 1.4]) { const a = J.at(-3.8, t * 0.6).map(R), b = J.at(-2.2, t).map(R); L.line(a[0], a[1], b[0], b[1], Rp[2]); } };
const LOOK = {
  torso: 19, sep: PLUM[0], headSep: BLACK[0],
  armN: { coat: PLUM, cuff: LINEN, glove: SKIN, l1: 10, l2: 10, w: [2.5, 2.4, 2.3, 2], capR: 0.8,
    elbow(L, q) { const x = R(q[0]), y = R(q[1]); L.line(x - 2, y - 1, x, y - 2, PLUM[1]); L.line(x - 1, y + 1, x + 2, y, PLUM[1]); } },   // the coat sleeve, two folds in its crook
  armF: { coat: PLUM_F, cuff: LINEN_F, glove: SKIN_F, l1: 10, l2: 10, w: [2.5, 2.4, 2.3, 2] },
  legN: { ramp: BREECH, shin: LINEN, shoe: BLACK, bend: -1, l: 13.5, base: 0.72, crease: false, w: [4, 3.2, 2.5, 1.7], calf: 0.42, knee: garter(GOLD), foot: shoeOf(BLACK, 0) },
  legF: { ramp: BREECH_F, shin: LINEN_F, shoe: BLACK, bend: -1, l: 13.5, base: 0.66, crease: false, w: [4, 3.2, 2.5, 1.7], calf: 0.42, knee: garter(GOLD), foot: shoeOf(dim(BLACK, 1), 1) },
  back(c) { c.st.part((L) => strap(L, c, c.p.queueN, queue, 40)); },
  // a thin striped towel over the far forearm: the fold of it is painted, what hangs is cloth the game hangs there
  farHand(L, J, c) {
    if (c.p.noCoat) { ruffle(L, J, LINEN_F); return; } sculpt(L, J.pts([[-6, -2.9], [-1.8, -2.9], [-1.8, 3], [-6, 3]]), LINEN, { bevel: 1, base: 0.84, contrast: 0.4 }); const a = J.at(-4.8, -2.6).map(R), b = J.at(-4.8, 2.6).map(R); L.line(a[0], a[1], b[0], b[1], PLUM[4]); c.coatAt = [c.W(J.at(-3.6, 0))[0], Math.min(c.W(J.at(-3.6, -1.6))[1], c.W(J.at(-3.6, 1.6))[1])];
  },
  trunk(L, JT, c) {
    const W = JT.pts, SH = sculpt(L, JT.pts([[8, -4], [14, -4.8], [18, -4.2], [19.8, -1], [19.4, 3], [15, 4.8], [8, 4.4]]), PLUM, { bevel: 2.2, base: 0.6, contrast: 0.6 });   // the coat at the shoulder
    // the waistcoat: three tones of plum before the side seam, striped behind it, its skirts to the thigh
    const m = sculpt(L, W([[-7.2, -5.6], [0, -4.4], [8, -4.8], [15.4, -5], [17, -2.6], [16.4, 0.6], [11.6, 4.8], [6, 5], [0, 4.8], [-7, 6.4]]), PLUM, { bevel: 2.4, base: 0.62, contrast: 0.66,
      fn(x, y, v) { const [s, t] = JT.st(x, y); if (t < -1.6) return { c: PLUM[Math.max(0, (Math.floor((t + 9) / 1.3) % 2 ? 3 : 1) + (v > 0.78 ? 1 : 0))] }; if (t < -0.7) return { c: PLUM[0] }; return s < 0.4 && Math.abs(t - 1.6 + s * 0.06) < 0.6 ? 0.24 : v; } });
    trim(L, m, GOLD, { w: 1.7, base: 0.42, only: (x, y) => { const [s, t] = JT.st(x, y); return s < -4.9 || (t > 1.2 && s < 13); } });   // the lace: down the front edge and round the hem
    { const a = JT.at(-1.8, -0.4).map(R), b = JT.at(-2, 2.8).map(R); L.line(a[0], a[1], b[0], b[1], GOLD[2]); }   // the pocket
    rivets(L, [5.4, 9].map((s) => JT.at(s, 2)), [GOLD[1], GOLD[2], GOLD[3], GOLD[4]], m);
    { const J2 = sculpt(L, W([[18.4, 1.6], [18.4, 5.4], [14.6, 6.8], [11, 6], [12.4, 3.2]]), G.linen, { bevel: 1.2, base: 0.86, contrast: 0.4 }); for (const q of [16.2, 13.8]) { const a = JT.at(q, 3.2).map(R), b = JT.at(q - 0.6, 5.8).map(R); if (J2.a(b[0], b[1])) L.line(a[0], a[1], b[0], b[1], G.linen[2]); } }   // the fall of lace at his throat
    // the sash, tarnished, and its knot
    for (let t = -4.8; t <= 4.8; t += 0.5) for (const [s, g] of [[3.4, 3], [2.4, 2], [1.4, 1]]) { const q = JT.at(s, t).map(R); if (m.a(q[0], q[1])) L.px(q[0], q[1], GOLD[t < -3 ? Math.max(1, g - 1) : g]); }
    const kq = JT.at(2.8, 0.6).map(R); L.rect(kq[0] - 1, kq[1] - 1, 3, 3, GOLD[3]); L.rect(kq[0] - 1, kq[1] - 1, 2, 1, GOLD[4]); L.rect(kq[0] - 1, kq[1] + 2, 2, 2, GOLD[2]);
    strap(L, c, c.p.stropN, strop);
  },
  head(L, N, c) { const h = HEADS[c.p.hd]; c.st.stamp(L, h.g, h.piv, add(N, c.p.nod || [0, 0])); },
  nearHand(L, J, c) { ruffle(L, J, LINEN); if (c.p.ra !== null) razor(L, c, c.p.ra); else L.rect(R(J.at(3, 0)[0]) - 1, R(J.at(3, 0)[1]) - 1, 2, 2, SKIN[5]); },
};
const stropTops = (p) => { const { at } = neckOf(p, 19); return [at(1.6, -5), at(1.6, -2.4)]; };
const queueTops = (p) => { const N = add(neckOf(p, 19).N, add(HEADS[p.hd].bow, p.nod || [0, 0])); return [add(N, [-1.1, 1]), add(N, [1.1, 1])]; };

const base = () => ({ hip: [-2, -30.4], lean: 15, near: [13, 2], ra: 112, far: [-12, 11], bendF: -1, bendN: 1, feet: [4, 0, -4, 0], hd: 'calm', turn: 0 });
const handOf = (p) => add(neckOf(p, 19).S, p.near), tipOf = (p) => { const J = joint(handOf(p), p.ra, 2); return J.at(TIP, 0.4); };
// the line of light the point leaves in the air: one pixel where it began, two where it ends, no ink about it, two clear of
// all that is drawn (so that it is never a second blade), and only from the crown of his head forward: none of it lies on him or behind him
function streak(F, path, N) {
  const w = F.w, h = F.h, body = Uint8Array.from(F.img.d, (v) => (v >>> 24 ? 1 : 0)), clear = (x, y) => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) < 4 && x + i >= 0 && x + i < w && y + j >= 0 && y + j < h && body[(y + j) * w + x + i]) return false; return x > F.ox + N[0] - 3 && y < F.oy - 1; };
  const n = path.length - 1; for (let i = 0; i <= 160; i++) { const t = i / 160, m = Math.min(n - 1, Math.floor(t * n)), u = t * n - m, A = path[m], B = path[m + 1], q = [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u], d = [B[0] - A[0], B[1] - A[1]], l = Math.hypot(d[0], d[1]) || 1, up = Math.abs(d[0]) > Math.abs(d[1]);
    for (let k = 0; k < (t > 0.5 ? 2 : 1); k++) { const x = R(q[0]) + F.ox - (up ? 0 : k), y = R(q[1]) + F.oy + (up ? k : 0); if (l && clear(x, y)) F.img.px(x, y, t < 0.4 ? STEEL[4] : k ? STEEL[5] : STEEL[6]); } }
}
function paint(st, f, p, ps) {
  if (p.flung) { const [x, y, a] = p.flung; st.under((L) => { const J = joint(st.P([x, y]), a, 2); blade(L, J); const v = J.at(0.6, 0).map(R); L.rect(v[0], v[1], 2, 1, GOLD[4]); }); }
  const c = figure(st, f, p, LOOK), { P } = st;
  const J = joint(handOf(p), p.ra || 0, 2);
  if (f.live) st.hit(J.at(2, 0), J.at(TIP - 4.4, 0), 5);
  st.aim(p.ra === null ? add(c.N, [8, -6]) : J.at(TIP, 0));
  const out = st.done({ keep: (x) => x === HP.i || x === HP.E, anch: { coat: c.coatAt || add(c.TF, [2, 0]) } });
  // the blade's own path into this key (from: the pose it left, moved back by the ground he has covered since)
  if (p.trail) { const [k, dx, a, up = 0] = p.trail, from = { ...ps[k], hip: add(ps[k].hip, [-dx, 0]) }; streak(out.F, swept(tipOf, from, p, a, 12).map((q, i) => [q[0], q[1] - up * Math.sin((Math.PI * i) / 12)]), c.N); }
  if (p.rise) { const [x, y] = J.at(TIP, 0); streak(out.F, [[x + 3, y + 16], [x + 4, y + 10], [x + 4, y + 4]], [x - 60, 0]); }   // the cut back up: one line before the razor and its scales
  if (p.dart) { const [x, y] = J.at(TIP, 0); streak(out.F, [[x - 30, y - 7], [x - 3, y - 7]], [x - 60, 0]); }   // the lunge: one straight line over the razor, the way it came
  return out;
}

const STRIDE = 3, D_ = { slash: [5, 10, 17, 3, 4, 3, 3, 9, 6], fleche: [3, 4, 6, 6, 6, 3, 3, 6, 8, 6], death: [4, 4, 4, 4, 4, 3, 4, 5, 6, 13] };
function poseOf(name, j) {
  const p = base(), k = (v) => T(v, j);
  if (name === 'idle') {   // on his toes, breathing through his nose; a turn of the wrist to look along the edge
    const b = k([0, 0.6, 1, 1, 0.6, 0, 0, 0]); p.hip = [-2, -30.4 + k([0, 0, 1, 1, 1, 0, 0, 0])]; p.lean = 15 - b * 2; p.near = [13 + k([0, 0, 0, 1, 1, 0, -1, 0]), 2 - b + k([0, 0, 0, -1, -1, 0, 0, 0])]; p.ra = k([112, 114, 116, 138, 152, 126, 98, 108]); p.far = [-12, 11 - b * 0.6]; p.hd = k(['calm', 'calm', 'calm', 'down', 'down', 'calm', 'hard', 'calm']); p.turn = k([0, 0, 0.5, 1, 1, 0.5, 0, 0]);
  } else if (name === 'walk') {   // quick and level: the shoulders wind against the hips, the razor a key behind them
    const tw = k([-1.6, -1.2, 0, 1.2, 1.6, 1.2, 0, -1.2]); p.hip = [-2, -31 + k([1, 2, 1, 0, 1, 2, 1, 0]) * 0.8]; p.lean = 14 + k([1, 0, -1, 0, 1, 0, -1, 0]); p.feet = walkFeet(j, STRIDE, 0, -1, 1.2); p.turn = tw; p.near = [12 + k([0.6, -0.4, -1.4, -1, 0, 1, 1.6, 1.2]), 1 + k([0, 1, 1, 0, 0, 1, 1, 0])]; p.ra = 114 + k([4, 6, 2, -4, -6, -4, 0, 2]); p.far = [-12 - tw * 0.3, 11]; p.hd = 'hard'; p.nod = [0, k([0, 1, 0, 0, 0, 1, 0, 0])];
  } else if (name === 'back') {   // giving ground on the balls of his feet, the blade between you
    const tw = k([1, 1.4, 1, -1, -1.4, -1]), F = [[3, 0, -5, 2], [5, 0, -8, 3], [7, 0, -11, 1], [7, 2, -9, 0], [3, 3, -7, 0], [1, 1, -5, 0]][j]; p.hip = [-3, -29 + k([1, 0, 1, 1, 0, 1])]; p.lean = 5; p.feet = F; p.turn = tw; p.near = [14, 2 + k([0, 1, 0, 0, 1, 0])]; p.ra = 104 + k([0, 3, 4, 0, -3, -2]); p.far = [-12, 10 + k([0, 0, 1, 0, 0, 1])]; p.hd = 'hard';
  } else if (name === 'slash') {   // the razor lifted back over his head (held), cut down and forward, and back up across
    p.near = k([[10, -6], [-9.4, -13], [-10, -13], [16, -4], [14, 6], [6, 8], [15, -9], [14, -5], [13, 1]]); p.ra = k([156, 210, 220, 84, 44, 22, 138, 126, 112]); p.bendN = j === 1 || j === 2 ? -1 : 1;
    p.lean = k([-4, -10, -13, 17, 20, 12, 8, 4, 10]); p.hip = k([[-1, -29], [-3, -28], [-4, -28], [4, -27], [4, -26], [3, -27], [4, -28], [1, -29], [-1, -30]]); p.feet = k([[8, 0, -7, 0], [8, 0, -8, 0], [8, 0, -8, 0], [13, 0, -8, 0], [13, 0, -8, 0], [12, 0, -8, 0], [13, 0, -7, 0], [9, 0, -6, 0], [6, 0, -5, 0]]);
    p.far = k([[-11, 10], [5, 9], [8, 7], [-13, 2], [-14, 4], [-13, 7], [-13, 5], [-13, 9], [-12, 10]]); p.turn = k([-1, -2, -2.4, 2, 2.4, 1, 2, 1, 0]); p.hd = k(['up', 'up', 'up', 'hard', 'down', 'down', 'hard', 'hard', 'calm']); p.hs = j === 1 || j === 2 ? -1 : 1; p.trail = k([0, 0, 0, [2, 6, 0.42, 5], [3, 0, 0.1], 0, 0, 0, 0]); p.rise = j === 6;
  } else if (name === 'fleche') {   // the blade drawn back level behind his shoulder, the other arm thrown out before him (held); and all of him goes after its point
    p.near = k([[9, -1], [-6, -3], [-8, -3], [-9, -3], [-10, -3], [13, -3], [19, 0], [19, 1], [14, 4], [13, 1]]); p.ra = k([130, 214, 258, 262, 264, 104, 91, 90, 74, 112]); p.bendN = j >= 1 && j <= 4 ? -1 : 1;
    p.far = k([[-4, 9], [8, 6], [14, 1], [15, 0], [15, 0], [-12, 0], [-14, -3], [-14, -2], [-13, 8], [-12, 10]]); p.bendF = j >= 1 && j <= 4 ? 1 : -1; p.turn = k([0, -1, -2, -2.4, -2.4, 2, 2.4, 2.4, 1, 0]);
    p.lean = k([4, -4, -8, -9, -10, 24, 38, 38, 20, 8]); p.hip = k([[-2, -28], [-4, -26], [-5, -25], [-5, -24.6], [-6, -24.4], [4, -26], [11, -21], [11, -20.4], [5, -24], [-1, -29]]); p.feet = k([[7, 0, -6, 0], [9, 0, -8, 0], [9, 0, -9, 0], [9, 1, -9, 0], [9, 1, -9, 0], [16, 3, -8, 0], [22, 0, -12, 0], [22, 0, -12, 0], [15, 4, -9, 0], [8, 2, -6, 0]]);
    p.hd = k(['calm', 'hard', 'hard', 'hard', 'hard', 'hard', 'down', 'down', 'down', 'calm']); p.hs = j === 1 ? -1 : 1; p.turnN = j === 8 ? 14 : 0; p.dart = j === 6;
  } else if (name === 'hurt') { p.hip = [-2 - k([2, 4, 2]), -29]; p.lean = k([-8, -17, -4]); p.near = k([[12, -5], [10, -9], [12, -2]]); p.ra = k([140, 158, 126]); p.far = k([[-12, 6], [-14, 0], [-13, 8]]); p.feet = [6 - k([1, 3, 2]), k([1, 3, 0]), -5 - k([0, 3, 1]), 0]; p.hd = k(['cry', 'cry', 'up']); }
  else if (name === 'death') {   // his knees go and he sits down hard, the razor out of his fingers and turning in the air; then flat on his back
    p.hip = k([[-4, -29], [-8, -25], [-12, -19], [-14, -12], [-15, -6.4], [-16, -5.6], [-16, -5], [-16, -5.6], [-16, -5], [-16, -5]]); p.lean = k([-13, -24, -32, -40, -52, -72, -91, -87, -90, -90]);
    p.feet = k([[5, 1, -4, 0], [5, 0, -3, 0], [5, 0, -1, 0], [5, 0, 1, 0], [6, 1, 3, 2], [8, 8, 7, 9], [8, 6, 9, 5], [5, 0, 9, 0], [5, 0, 9, -1], [5, 0, 9, -1]]); p.turnN = k([12, 0, 0, 0, 20, 52, 66, 26, 26, 26]); p.turnF = k([0, 0, 0, 12, 30, 60, 74, 82, 82, 82]);
    p.near = k([[8, -11], [7, -13], [9, -12], [12, -8], [13, -3], [11, -9], [8, -10], [13, -1], [13, 1.4], [13, 1.4]]); p.far = k([[-13, 3], [-13, 4], [-12, 8], [-12, 8], [-11, 8], [-4, -10], [9, -4], [9, -2], [9, -2], [9, -2]]); p.bendF = k([-1, -1, -1, -1, -1, 1, 1, 1, 1, 1]); p.bendN = k([1, 1, 1, 1, 1, 1, 1, -1, -1, -1]);
    p.ra = j ? null : 172; p.flung = k([0, [6, -56, 206], [13, -61, 290], [20, -56, 20], [27, -42, 110], [32, -24, 200], [36, -8, 286], [38, -5, 262], [40, -2.4, 270], [40, -2.4, 270]]);
    p.hd = k(['cry', 'cry', 'cry', 'fall', 'fall', 'fall', 'floor', 'floor', 'floor', 'floor']); p.nod = [0, k([0, 0, 0, 0, 0, 0, 0, -1, 0, 0])]; p.noCoat = j >= 3;
  } else if (name === 'jump') { p.hip = [-1, T([-25, -31, -29], j)]; p.lean = T([18, 6, 10], j); p.feet = T([[6, 0, -6, 0], [4, 5, -3, 3], [8, 2, -5, 6]], j); p.near = T([[12, 3], [12, -4], [13, -2]], j); p.hd = T(['down', 'up', 'hard'], j); }
  else if (name === 'land') { p.hip = [-1, T([-24, -28], j)]; p.lean = T([20, 14], j); p.feet = [7, 0, -7, 0]; p.near = T([[12, 5], [13, 2]], j); p.hd = T(['down', 'calm'], j); }
  if (name !== 'death' && p.far[0] < 0 && p.far[1] > 7) p.bendF = 1;   // folded: the elbow stands out behind his back
  return p;
}
export function bakeKind() {
  const make = (name, n, dur, o = {}) => {
    const ps = Array.from({ length: n }, (_, j) => poseOf(name, j)), rest = poseOf('idle', 0), run = (tops, q) => hang(ps.map(tops), dur, { ...q, loop: o.loop, start: o.loop ? undefined : tops(rest) });
    const st = run(stropTops, { n: 6, seg: 2.8, g: 0.34, drag: 0.88 }), qu = run(queueTops, { n: 5, seg: 1.7, g: 0.8, drag: 0.6 }); ps.forEach((p, j) => { p.stropN = st[j]; p.queueN = qu[j]; });   // the strop and the queue swing after him
    return clip(K, name, n, dur, (st, f) => paint(st, f, ps[f.j], ps), o);
  };
  return {
    clips: {
      idle: make('idle', 8, 7, { loop: true }),
      walk: make('walk', 8, 3, { loop: true }),
      back: make('back', 6, 3, { loop: true }),
      jump: make('jump', 3, 4),
      land: make('land', 2, [4, 5]),
      slash: make('slash', 9, D_.slash, { live: [3, 4, 6] }),
      fleche: make('fleche', 10, D_.fleche, { live: [6, 7] }),
      hurt: make('hurt', 3, [3, 6, 6]),
      death: make('death', 10, D_.death),
    },
  };
}
