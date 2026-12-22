// The Jester (the Household), remade from scratch on the Household's shared body (_body.mjs). A lean, sour fool nobody
// has laughed at in a hundred years: faded wine-and-bone motley counter-changed limb by limb, a dagged skirt, a ruff, a
// two-horned cap (the bells on its tails are cloth the game hangs on him: src/foes/redo/jester.js), a painted half
// mask whose grin curls up the cheek over a real scowl, and a bauble stick with his own head on it. He stands low and
// springy, knees bent, the bauble cocked. He faces right, soles on y = 0.
import { clip, joint, sculpt, smear, add, mix, dim, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { tube, T, walkFeet, plankHip, figure, laid } from './_body.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D } = PAL;
const WINE = G.wine, BONE = D.bone, SKIN = D.skin, BRASS = G.brass, STEEL = G.steel, DARK = G.black, HIDE = G.hide, MASK = D.porcelain, RED = G.motley;
const WINE_F = dim(WINE, 1), BONE_F = dim(BONE, 2), SKIN_F = dim(SKIN, 2);

const HEAD_ROWS = `
  ...kkkk.......kkkk....
  ..kBBBBkk...kkWWWWk...
  .kBBkkBBBk.kWWWkkWWk..
  .kBk..kbBBkWWWk..kWk..
  .kBk...kbBBWWwk..kWk..
  ..k....kbbBWWwwk..k...
  .......kgGgggGgggk....
  .......kdMMMMMMMMk....
  .......kdMMkkMMMMk....
  .......kdMMMMkkMMRRk..
  .......kdMMMMMMMMRRk..
  ......kkdMMMMMMMMMkk..
  ......kkkTTkTTkTTkTTk.
  .......kkkkkkkkkkkSk..
  ........kkdSSooSSk....
  .........kkddSSkk.....
  .......kfFfFfFfFfk....
  ......kFfFfFfFfFfFk...`;
const HPAL = { k: DARK[0], B: BONE[4], b: BONE[2], W: WINE[3], w: WINE[1], g: BRASS[4], G: BRASS[6], M: MASK[5], m: MASK[3], r: RED[4], R: RED[3], T: BONE[5], P: MASK[5], S: SKIN[3], d: SKIN[1], n: SKIN[4], o: SKIN[0], f: BONE[5], F: BONE[3] };
const HEAD = grid(HEAD_ROWS, HPAL), HEADI = grid('\n' + HEAD_ROWS.split('\n').filter((r) => r.trim()).reverse().join('\n'), HPAL);   // (as he is when he is heels over head)
// the little head on his bauble
const MINI = grid(`
  .kkkkk.
  kPPPPPk
  kkkPkkk
  kkkPkkk
  kPPPPPk
  .kPkPk.`, HPAL);

// a pointed slipper, its toe curled up with a bell on it
const slipper = (ramp) => (L, q, up, far) => {
  sculpt(L, [add(q, [-2.6, -1.6]), add(q, [2.2, -1.8]), add(q, [5.6, 1 - up * 0.3]), add(q, [8, 3]), add(q, [7, 4]), add(q, [-2.6, 4])], ramp, { bevel: 1.4, base: 0.6, contrast: 0.7 });
  L.rect(R(q[0] + 7), R(q[1] + 1), 2, 2, ramp[3]); L.rect(R(q[0] + 8), R(q[1] - 1), 2, 2, far ? BRASS[3] : BRASS[5]);
};
function bauble(L, c, ang) {
  const Jb = joint(c.P(c.TN), ang, 2);
  tube(L, [Jb.at(-5, 0), Jb.at(14, 0)], 1.6, HIDE, 3); const a = Jb.at(13, 0).map(R); L.rect(a[0] - 1, a[1] - 1, 3, 3, BRASS[4]);
  c.st.stamp(L, MINI, [3, 3], c.W(Jb.at(17, 0)));
  const h = Jb.at(0, 0).map(R); L.rect(h[0] - 1, h[1] - 1, 3, 3, SKIN[4]); L.rect(h[0] - 1, h[1] + 1, 3, 1, SKIN[2]);
  c.bHand = c.W(Jb.at(4, 0)); c.bTip = c.W(Jb.at(20, 0));
}
const LOOK = {
  torso: 17, sep: WINE[0], headSep: DARK[0],
  armN: { coat: WINE, cuff: BONE, glove: SKIN, l1: 9.5, l2: 9.5, w: [3.4, 2.8, 2.8, 2.4] },
  armF: { coat: BONE_F, cuff: WINE_F, glove: SKIN_F, l1: 9.5, l2: 9.5, w: [3.4, 2.8, 2.8, 2.4] },
  legN: { ramp: BONE, base: 0.62, bend: -1, l: 12.5, w: [3.6, 3, 2.8, 2.2], crease: false, foot: slipper(WINE) },
  legF: { ramp: WINE_F, bend: -1, l: 12.5, w: [3.6, 3, 2.8, 2.2], foot: slipper(BONE_F) },
  // the doublet: wine behind, bone before, brass buttons down the seam, a dagged skirt in the other colour
  trunk(L, JT) {
    for (const [t, Rp] of [[-3.2, BONE], [-1, BONE], [1.4, WINE], [3.6, WINE]]) L.poly(JT.pts([[1, t - 1.4], [1, t + 1.4], [-4.6, t]]), Rp[t < -2 || t > 3 ? 2 : 3]);
    const m = sculpt(L, JT.pts([[-1.4, -3.6], [6, -4.2], [12, -4.6], [16, -4], [17.6, -1], [17, 3], [13, 4.6], [6, 4.2], [0, 3.8], [-1.4, 1]]), WINE, { bevel: 2.2, base: 0.62, contrast: 0.62 });
    L.poly(JT.pts([[17.4, 0.4], [17, 3.4], [13, 5], [6, 4.6], [-1.4, 4.2], [-1.4, 0.4]]), (x, y) => (m.a(x, y) ? (JT.st(x, y)[1] > 3 ? BONE[5] : JT.st(x, y)[1] > 1.4 ? BONE[4] : BONE[3]) : 0));
    for (const s of [3, 7.6, 12]) { const q = JT.at(s, 0.4).map(R); if (m.a(q[0], q[1])) L.rect(q[0], q[1], 2, 2, BRASS[5]); }
    const a = JT.at(0.6, -3.8).map(R), b = JT.at(0.6, 4.2).map(R); L.line(a[0], a[1], b[0], b[1], DARK[1]);
  },
  head(L, N, c) { c.st.stamp(L, HEAD, [12, 17], add(N, [1 + (c.p.nod || 0), -3])); },
  farHand(L, J, c) {   // a fan of knives in the far hand
    for (let k = 0; k < (c.p.knives || 0); k++) { const t = (k - 1) * 4.6; L.poly([J.at(2, t * 0.3 - 1), J.at(11, t), J.at(2, t * 0.3 + 1)], STEEL[5]); const q = J.at(10, t).map(R); L.px(q[0], q[1], STEEL[6]); const h = J.at(2, t * 0.3).map(R); L.px(h[0], h[1], STEEL[2]); }
  },
  nearHand(L, J, c) { if (c.p.ba !== undefined) bauble(L, c, c.p.ba); },
  coat: WINE, leg: BONE, shoe: WINE, arm: WINE, glove: SKIN,
  laidFront(L, m, X, u) { L.poly([X(-7, -5 - u), X(-28, -5.4 - u), X(-28, 0), X(-7, 0)], (x, y, q) => (m.a(x, y) ? BONE[(q = X(0, -2.6 - u)[1]) && y > q ? 3 : 4] : 0)); },
  laidFoot(L, q, far) { slipper(far ? BONE_F : WINE)(L, add(q, [0, -3]), 0, far); },
  laidHead(L, c, u) {   // his head on the floor, face up: the mask, the nose, the cap's two horns gone slack
    sculpt(L, [add(c, [-4.6, -2]), add(c, [-2, -4.6]), add(c, [3, -4.4]), add(c, [4.6, -1]), add(c, [4.4, 3.6]), add(c, [-3.6, 4])], MASK, { bevel: 1.8, base: 0.8, contrast: 0.5 });
    L.rect(R(c[0] + 1), R(c[1] - 7), 2, 3, MASK[5]); L.rect(R(c[0] - 1), R(c[1] - 3), 2, 1, DARK[0]); L.rect(R(c[0] + 2), R(c[1] - 1), 1, 3, RED[3]);
    L.poly([add(c, [-4, -4]), add(c, [-12, -3]), add(c, [-13, 0]), add(c, [-5, 1])], WINE[3]); L.poly([add(c, [-4, 0]), add(c, [-11, 3.6]), add(c, [-10, 5]), add(c, [-4, 4.6])], BONE[3]);
    L.rect(R(c[0] + 4), R(c[1] + 1), 2, 4, BONE[5]);
  },
};

const base = () => ({ hip: [-1, -25], lean: 12, near: [10, 5], ba: 150, far: [-5, 9], bendF: 1, feet: [6, 0, -6, 0], knives: 0 });
function paint(st, f, p) {
  const c = figure(st, f, p, LOOK), { P } = st;
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), p.arcW || 7, p.arcC || [WINE[1], WINE[2], BONE[3], BONE[5]], { side: p.arcSide || -1 }));
  if (f.live && c.bTip) { st.hit(c.bHand, c.bTip, 7); st.hit(c.bTip, add(c.bTip, [4, 6]), 6); }
  st.aim(p.aim || (p.knives ? c.W(c.JF.at(8, 0)) : c.bTip || add(c.N, [8, -6])));
  return st.done({ anch: { hornA: add(c.N, [7 + (p.nod || 0), -15]), hornB: add(c.N, [-9 + (p.nod || 0), -15]) } });
}
// heels over head in the air: a tucked ball of motley
function ball(st, f) {
  const { P } = st, cx = -5, cy = -40, e = (rx, ry, n = 14) => Array.from({ length: n }, (_, i) => P([cx + Math.cos((i / n) * 6.2832) * rx, cy + Math.sin((i / n) * 6.2832) * ry]));
  st.under((L) => smear(L, [[10, -34], [8, -48], [-2, -56], [-14, -52]].map(P), 8, [WINE[1], WINE[2], BONE[3], BONE[5]], { side: 1 }));
  st.part((L) => st.stamp(L, HEADI, [12, 0], [cx - 5, cy + 4]), { sep: DARK[0] });
  st.part((L) => {
    const m = sculpt(L, e(9, 8), WINE, { bevel: 2.4, base: 0.62, contrast: 0.62 }), c0 = P([cx, cy]);
    L.poly([P([cx, cy - 9]), P([cx + 10, cy - 9]), P([cx + 10, cy + 9]), P([cx, cy + 9])], (x, y) => (m.a(x, y) ? (x - c0[0] > 5 ? BONE[3] : BONE[4]) : 0));
  }, { sep: WINE[0] });
  st.part((L) => {
    tube(L, [P([cx + 2, cy + 5]), P([cx + 10, cy]), P([cx + 5, cy - 9])], [3.4, 3.2, 2.6], BONE, 3); slipper(WINE)(L, P([cx + 3, cy - 12]), 0, 0);
    tube(L, [P([cx - 4, cy - 3]), P([cx + 4, cy + 1]), P([cx + 9, cy - 3])], [3, 2.8, 2.4], WINE, 3); const h = P([cx + 9, cy - 4]).map(R); L.rect(h[0], h[1], 3, 3, SKIN[4]);
    tube(L, [P([cx + 9, cy - 4]), P([cx + 16, cy - 12])], 1.6, HIDE, 3); st.stamp(L, MINI, [3, 3], [cx + 18, cy - 15]);
  }, { sep: BONE[0] });
  return st.done({ anch: { hornA: [cx - 9, cy + 19], hornB: [cx + 4, cy + 19] } });
}
function heap(st, f, o) {
  laid(st, o, LOOK); const { P } = st, u = o.up || 0;
  st.part((L) => { tube(L, [P([-31, -1.6]), P([-8, -12.6 - u])], 1.6, HIDE, 3); st.stamp(L, MINI, [3, 3], [-5, -15 - u]); }, { sep: HIDE[0] });   // the bauble fallen across him
  return st.done({ anch: { hornA: [-42, -2], hornB: [-38, -2] } });
}

const STRIDE = 2.9;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { const b = T([0, 1, 2, 2, 1, 0], j); p.hip = [-1, -25 + b]; p.near = [10, 5 + b * 0.5]; p.ba = T([150, 152, 156, 155, 151, 148], j); p.nod = j === 3 ? 1 : 0; }
  else if (name === 'walk') { const b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -25 + b]; p.lean = 16; p.feet = walkFeet(j, STRIDE, 2, -2, 1.7); p.ba = 146 + b * 4; p.far = [-5 + b * 2, 9]; }
  else if (name === 'fan') {   // the far hand to his belt, back behind his head with three knives in it (held), and whipped out
    p.far = T([[2, 8], [-6, -2], [-9, -13], [-10, -13], [15, -3], [13, 5], [4, 8], [-5, 9]], j); p.knives = j >= 1 && j <= 3 ? 3 : 0; p.bendF = j >= 4 && j <= 5 ? -1 : 1;
    p.lean = T([12, 4, -6, -8, 22, 18, 14, 12], j); p.hip = [-1 + T([0, -1, -2, -3, 3, 2, 1, 0], j), -25 + T([0, 0, 1, 1, 2, 1, 0, 0], j)]; p.near = T([[9, -3], [11, 0], [13, 2], [13, 2], [4, 6], [5, 5], [8, -1], [9, -3]], j); p.ba = T([166, 140, 112, 110, 190, 186, 172, 166], j);
    if (j === 4) { p.arc = [[-12, -56], [0, -62], [12, -56], [18, -44]]; p.arcW = 5; p.arcC = [STEEL[2], STEEL[4], STEEL[5], STEEL[6]]; p.aim = [16, -44]; }
  } else if (name === 'flip') {   // down, off his toes backward, over (ball()), and down again
    p.hip = T([[-1, -20], [-5, -34], 0, [-2, -33], [-1, -19], [-1, -23]], j); p.lean = T([20, -34, 0, 26, 24, 16], j); p.feet = T([[6, 0, -6, 0], [8, 7, 3, 10], 0, [-3, 4, -8, 6], [7, 0, -7, 0], [6, 0, -6, 0]], j);
    p.near = T([[8, 6], [6, -14], 0, [8, -12], [10, 6], [9, 0]], j); p.far = T([[-4, 9], [2, -13], 0, [10, -6], [-8, 6], [-6, 8]], j); p.ba = T([120, 190, 0, 200, 130, 150], j);
  } else if (name === 'bauble') {   // the bauble shaken high behind him, sunk on his haunches (held); a spring, and it comes down
    p.hip = T([[-1, -23], [-2, -22], [-3, -21], [-3, -21], [3, -30], [8, -23], [8, -21], [4, -23], [-1, -25]], j); p.lean = T([14, 8, 2, 2, 6, 30, 34, 22, 12], j);
    p.near = T([[4, -8], [-3, -13], [-6, -13], [-6, -14], [3, -17], [15, 3], [13, 8], [11, 4], [9, -3]], j); p.ba = T([180, 205, 222, 212, 186, 84, 64, 100, 166], j);
    p.far = T([[2, 8], [9, 3], [11, 1], [11, 1], [-6, -4], [-9, 2], [-8, 6], [-6, 8], [-5, 9]], j); p.feet = T([[6, 0, -6, 0], [6, 0, -6, 0], [7, 0, -6, 0], [7, 0, -6, 0], [9, 5, -1, 7], [15, 0, -1, 0], [15, 0, -1, 0], [10, 0, -4, 0], [6, 0, -6, 0]], j);
    if (j === 5) { p.arc = [[2, -62], [16, -60], [28, -48], [32, -32]]; p.arcW = 9; }
  } else if (name === 'hurt') { p.hip = [-1 - T([2, 4, 2], j), -25 + T([0, 1, 0], j)]; p.lean = T([-8, -16, -4], j); p.near = T([[6, -10], [3, -14], [8, -6]], j); p.ba = T([200, 226, 180], j); p.far = T([[-8, 2], [-10, -4], [-6, 6]], j); p.feet = [6 - T([1, 3, 1], j), 0, -6 - T([0, 2, 1], j), 0]; p.nod = -1; }
  else if (name === 'death') { const th = T([6, 24, 48, 72], j); p.hip = plankHip(th, 27); p.lean = -th; p.flat = th > 50; p.feet = [-2, 0, -3, 0]; p.near = T([[6, -12], [9, -14], [10, -12], [9, -9]], j); p.ba = T([200, 150, 120, 100], j); p.far = T([[-6, -8], [2, -14], [6, -12], [8, -10]], j); p.bendF = -1; }
  else if (name === 'jump') { p.hip = [-1, T([-20, -28, -26], j)]; p.lean = T([22, 6, 12], j); p.feet = T([[6, 0, -6, 0], [3, 5, -3, 3], [7, 2, -5, 6]], j); p.near = T([[9, 2], [8, -10], [9, -6]], j); p.ba = T([140, 190, 176], j); }
  else if (name === 'land') { p.hip = [-1, T([-19, -23], j)]; p.lean = T([24, 16], j); p.feet = [7, 0, -7, 0]; p.near = T([[10, 5], [9, 0]], j); p.ba = T([130, 150], j); }
  return p;
}
const key = (st, f) => (f.name === 'flip' && f.j === 2 ? ball(st, f) : paint(st, f, poseOf(f)));
// a thrown knife, drawn as it lies at each of sixteen angles
function knifeShot(i) {
  const im = new Img(15, 15), a = (i / 16) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]], at = (s, t) => [7.5 + u[0] * s + n[0] * t, 7.5 + u[1] * s + n[1] * t];
  im.poly([at(-1, -1.3), at(6.4, 0), at(-1, 1.3)], (x, y) => ((x + 0.5 - 7.5) * n[0] + (y + 0.5 - 7.5) * n[1] < 0 === n[1] > 0 ? STEEL[6] : STEEL[4]));
  im.poly([at(-5.6, -0.9), at(-1, -0.9), at(-1, 0.9), at(-5.6, 0.9)], HIDE[2]); const g = at(-1.4, 0).map((v) => Math.floor(v)); im.px(g[0], g[1], BRASS[5]);
  im.outline(INK); return { img: im, ox: 7, oy: 7 };
}
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 4, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      fan: clip(K, 'fan', 8, [4, 4, 7, 7, 3, 5, 8, 6], key, { ev: { 4: 'fan' } }),
      flip: clip(K, 'flip', 6, [4, 4, 4, 4, 5, 6], key, { ev: { 4: 'land' } }),
      bauble: clip(K, 'bauble', 9, [3, 4, 8, 8, 3, 3, 5, 6, 5], key, { live: [5, 6] }),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [4, 4, 4, 4, 5, 6, 7, 17], (st, f) => (f.j < 4 ? key(st, f) : heap(st, f, { up: [3, 0, 1, 0][f.j - 4] }))),
    },
    shots: { knife: Array.from({ length: 16 }, (_, i) => knifeShot(i)) },
  };
}
