// The rest of the Pack (tools/art/foes/beasts.mjs): the larder rat and the rat king made of them, the quill hog, the
// barrow mole and the cage ape, on the quadruped skeleton of tools/art/foes/_beast_quad.mjs.
import { C, clamp, lerp, hash, add, sub, mid, unit, perp, dv, vlen, line, ribbon, tween, blend, Frame, ball, cycle } from './_wild.mjs';
import { quadruped, headSet, gaitCycle, lockTri, shade, R2, profAt, stock, facing, crumble } from './_beast_quad.mjs';
import { FOES_BEASTS as P, ENV, GORE, PACK } from '../palette.mjs';

const VOID = C('#0e0814'), TOOTH = P.tusk[3], TOOTH2 = P.tusk[2], RED = GORE.blood, TAU = Math.PI * 2;
const pad = (rows, w) => rows.map((r) => r.padEnd(w, '.'));
const headPal = (R, eye, more = {}) => (p) => { const shut = (p.eye ?? 1) <= 0.5, o = { k: VOID, e: shut ? R[1] : eye[1], E: shut ? R[0] : eye[0], t: TOOTH, T: TOOTH2, m: RED[1], M: RED[3], ...more }; R.forEach((c, i) => (o[i] = c)); return o; };
// on its back, legs in the air (the small ones die so)
const onBack = (K, kick = 0) => ({ hip: [K.base.hip[0], -profAt(K.prof, 0)[0] - 0.5], sp: 0, arch: -0.6, nk: 6, hd: 30, jaw: 1, eye: 0, ear: 1, tl: -20, tc: 0, flip: 1, fk: { fn: [168 + kick * 14, 190, 150, 1], ff: [150 - kick * 10, 176, 140, 1], bn: [-166 - kick * 12, 170, 200, 1], bf: [-150 + kick * 10, 186, 210, 1] } });

// ------------------------------------------------------------------------------------------------ the larder rat
// Hunched, quick, a naked tail longer than itself, pink hands, a bead of an eye.
const RAT_SHUT = pad(['', '..3445', '.34455e4', '.3344554p', '..33444t', '...33'], 10);
const RAT_EARS = { up: { at: [1, 0], g: ['.pp', 'pqp'] }, back: { at: [0, 0], g: ['', 'pp', '.pq'] } };
const ratHead = headSet({ shut: RAT_SHUT, jaws: { hinge: [4, 3], slope: 0.4, wide: 0.6, ut: [6], lt: [7] }, ears: RAT_EARS, pivot: [2, 2], max: 0.9, step: 0.25, pal: headPal(P.rat, [P.ember[3], P.ember[5]], { p: P.pink[3], q: P.pink[1] }) });
// the rat alone (not the rats of the rat king): a bead of an eye with a glint, a pale rim along the lit line of its back
const RAT_LIT = pad(['','','..2344','..344554','.23411eg4','.23445554p','..233344t','...1233'],11), RAT_RIM = P.gill[3];
const ratPalLit = (p) => ({ ...headPal(P.rat, [P.ember[3], P.ember[4]], { p: P.pink[3], q: P.pink[1] })(p), g: (p.eye ?? 1) <= 0.5 ? P.rat[1] : P.mercury[6] });
const ratHeadLit = headSet({ shut: RAT_LIT, jaws: { hinge:[4,5],slope:.4,wide:.6,ut:[6],lt:[7] }, ears:{up:{at:[0,0],g:['.111.','1ppp1','1pqq1','.121.']},back:{at:[0,1],g:['1111','1ppq1','.121']}},pivot:[2,4],max:.9,step:.25,pal:ratPalLit });
const pinkFoot = (L, T, g, K) => { const q = T(g.pad), d = dv(g.toe); line(L, add(q, [0, -1]), add(add(q, [0, -1]), d, 2.2), P.pink[g.far ? 2 : 4], 1.6); };
export const rat = {
  size: [72, 48, 36, 38], R: P.rat, tone: 3, furW: 4, furA: 0.04, len: 8, rest: [4, -5],
  prof: [[-0.2, 2.2, 2.4], [0, 3.6, 3.4], [0.5, 4, 3.6], [1, 3, 3], [1.2, 2.2, 2.2]],
  fore: { root: [0, 1.5], blade: [-1, -1], l: [2.2, 2.6, 1.2], past: [10, -90], w: [2, 3, 2.2, 1.8, 1.5, 1.4], far: [1.5, 0], foot: pinkFoot, R: P.pink },
  hind: { root: [0, 0.5], blade: [0, -1], l: [2.8, 2.8, 2.2], past: [16, -45], w: [2.4, 5, 4, 2.8, 2, 1.6, 1.4], far: [1.5, 0], foot: pinkFoot },
  neck: { root: [0, -0.4], len: 2.6, w: [6.4, 6, 5, 4.6], over: 0, mark: (s) => (s < -0.58 ? RAT_RIM : 0) },
  tail: { len: 15, w: [1.8, 1.6, 1.4, 1.2, 1, 1], hang: 14, curl: 8, wave: 16, fur: 0, R: P.pink, d: 2, up: 0 },
  head: ratHeadLit, sepLeg: 0,
  mark: (t, s, u, v) => (v < 1.3 && t > 0.02 && t < 1.08 ? RAT_RIM : 0),
  base: { hip: [-4, -5.4], sp: 0, arch: 1.2, nk: 4, hd: -8, jaw: 0, ear: 0, eye: 1, tl: 0, sw: 0, br: 0, fn: [4.5, 0, 0], ff: [3, 0, 0], bn: [-5, 0, 0], bf: [-3.6, 0, 0] },
};
// Separate profile so the rats in the King's knot keep their old anatomy.
const larder={...rat,prof:[[-.25,2,2],[0,4.4,3.5],[.4,5.1,3.7],[.8,3.8,3.1],[1.2,2.2,2.1]],
 tail:{...rat.tail,len:18,curl:15,wave:23},
 mark:(t,s,u,v)=>v<1.2?P.rat[5]:s>.42?P.pink[2]:t<.33&&s<0?P.rat[2]:0};
// The rump tangent wraps at steep pitches. Keep the lifted tail in world space.
const raisedRat={...larder,tail:null,under(F,J,p){
  F.part((L,T)=>{
    const curl=Math.min(1,p.sp/60),q=J.Q(0);
    const points=[q,add(q,[-6,2]),add(q,[-11,3]),add(q,[-15,1]),add(q,[-15+3*curl,-2]),add(q,[-11,-2])];
    for(let i=1;i<points.length;i++)line(L,T(points[i-1]),T(points[i]),P.pink[i<3?3:4],i<3?2:1);
  });
}};
rat.draw = (F,p) => quadruped(F,p.tl===30?{...p,nk:18,fn:[8,0,0]}:p,p.sp>25&&p.sp<90?raisedRat:larder);
// up on its haunches, forepaws at its chest
const ratUp = { hip: [-4, -5], sp: 52, arch: 1.6, nk: 40, hd: 10, fn: [3, -7.5, 0.7], ff: [2, -6.5, 0.7], bn: [-3, 0, 0], bf: [-1.8, 0, 0], tl: -50, tc: 40 };
{
  const B = rat.base, K = rat;
  const scurry = (t) => ({ hip: [-4, -5.4 - 0.5 * Math.abs(Math.sin(t * TAU))], arch: 1.2 + 0.8 * Math.sin(t * TAU), sp: 1.5 * Math.sin(t * TAU), nk: 0, hd: -6, sw: t * TAU, tl: 10, ear: 1 });
  const SJ = stock(K, { z: 0.35 });
  rat.anims = {
    jump: SJ.jump, land: SJ.land,
    idle: { loop: true, frames: [[8, {}], [4, { nk: 12, hd: 10 }], [5, { ...ratUp, sp: 30, nk: 30, hd: 16, fn: [4, -4, 0.6], ff: [3, -3, 0.6] }], [6, { ...ratUp }], [5, { ...ratUp, nk: 46, hd: 22, jaw: 0.5 }], [6, { ...ratUp, hd: 0 }], [6, { sw: 2, tl: 8 }]] },
    walk: gaitCycle(K, { n: 4, dur: 3, stride: 9, duty: 0.5, ph: [0, 0.5, 0.5, 0], lift: [2, 2], foldF: 0.6, foldH: 0.5, push: 0.6, pushF: 0.3, body: scurry }),
    // it sits back on its haunches, forepaws up and teeth bared (held), then darts in teeth first
    attack: { loop: false, hit: 3, frames: [[5, { ...ratUp, sp: 34, nk: 30 }], [8, { ...ratUp, sp: 58, nk: 44, hd: 20, jaw: 1 }], [3, { hip: [-1, -5], sp: -6, arch: -1, nk: -8, hd: 0, jaw: 1, ear: 1, tl: 30, fn: [10, -1, 0.3], ff: [8.5, -2, 0.3], bn: [-7, 0, 0.5], bf: [-5.6, 0, 0.4], sm: [[[-14, -6], [-5, -6], 1.6]] }], [6, { hip: [1, -5], sp: -6, arch: -1, nk: -6, hd: -6, jaw: 0, ear: 1, tl: 30, fn: [11, 0, 0], ff: [9.5, 0, 0], bn: [-5, 0, 0.3], bf: [-3.6, 0, 0] }], [5, { hip: [-2, -5.4] }]] },
    hurt: { loop: false, frames: [[3, { hip: [-5, -7], sp: 26, arch: 2, nk: 30, hd: 30, jaw: 1, eye: 0, ear: 1, tl: -30, fn: [3, -4, 0.6], ff: [2, -3, 0.6] }], [5, { hip: [-5, -5.6], sp: 8, ear: 1 }]] },
    death: { loop: false, frames: [[3, { hip: [-5, -8], sp: 40, arch: 2, nk: 40, hd: 40, jaw: 1, eye: 0, ear: 1, fn: [2, -7, 0.6], ff: [1, -6, 0.6] }], [4, { ...onBack(K, 1), hip: [-4, -5.5] }], [4, { ...onBack(K, -1) }], [4, { ...onBack(K, 1) }], [28, { ...onBack(K, 0) }], [5, { ...onBack(K, 0), crumb: 0.3 }], [5, { ...onBack(K, 0), crumb: 0.6 }], [5, { ...onBack(K, 0), crumb: 0.85 }]] },
  };
}

// ------------------------------------------------------------------------------------------------ the rat king
// Rats whose tails have grown into one knot. Each is a whole rat, drawn on the rat's own skeleton: two at the back
// pulling away from each other, two in front crouched over the knot, and on top of them the king, the biggest, reared
// up under a crown of small bones.
const ratFrame = (pose, far) => { const F = new Frame(72, 48, 36, 38), K = far ? RATS[1] : RATS[0]; quadruped(F, { ...rat.base, ...pose }, K); return F; };
const dark = (R, n = 1) => R.map((_, i) => R[Math.max(0, i - n)]);
const kingRat = { ...rat, head: ratHead, mark: null, neck: { ...rat.neck, mark: null }, tail: { ...rat.tail, d: 0 } };   // the king's rats stay as they were painted
const RATS = [kingRat, { ...kingRat, R: dark(P.rat), tail: null, fore: { ...rat.fore, R: dark(P.pink) } }, { ...kingRat, tail: null }];
function drawRatKing(F, p) {
  const h = p.heave || 0, r = p.roll || 0, open = p.open || 0, lg = p.lunge || 0, sc = (i) => Math.sin(r * TAU + i * 1.7), ink = P.rat[0], W = rat.anims.walk.frames;
  const put = (pose, x, y, flip, far) => { const f = ratFrame(pose, far); f.img.outline(ink); F.img.blit(f.img, F.ox + x - (flip ? f.w - f.ox : f.ox), F.oy + y - f.oy, { flip }); };
  const pull = (i, lean) => ({ hip: [-4 + sc(i) * 0.8, -5.4], sp: lean + sc(i) * 4, arch: 1 + sc(i) * 0.6, nk: 8 + sc(i + 1) * 8, hd: -4 + sc(i + 2) * 10, jaw: open > 0.5 && (i & 1) ? 1 : 0, ear: i & 1, fn: [4.5 + sc(i) * 2, sc(i) > 0.5 ? -1.5 : 0, sc(i) > 0.5 ? 0.5 : 0], bn: [-5 - sc(i) * 1.2, 0, 0] });
  // a rim rat scrabbling: the rat's own scurry, each on its own beat; or flung out at full stretch when the heap strikes
  const rim = (i) => (lg ? { hip: [-1, -5], sp: -6, arch: -1, nk: -8, hd: 0, jaw: 1, ear: 1, fn: [10, -1, 0.3], ff: [8.5, -2, 0.3], bn: [-7, 0, 0.5], bf: [-5.6, 0, 0.4] } : p.go ? { ...W[(Math.floor(r * 4) + i * 2 + 4) % 4][1], jaw: open > 0.5 ? 1 : 0 } : pull(i, 4));
  if (p.spill) {   // the knot has torn: the rats lie where they fell
    const sp = p.spill, dead = { hip: [-4, -3.6], sp: 0, arch: -0.6, nk: 6, hd: 30, jaw: 1, eye: 0, ear: 1, fk: { fn: [168, 190, 150, 1], ff: [150, 176, 140, 1], bn: [-166, 170, 200, 1], bf: [-150, 186, 210, 1] } };
    put(dead, -6 - sp * 12, 0, true, true); put(dead, 8 + sp * 14, 0, false, true); put({ ...dead, fk: { ...dead.fk, fn: [150, 200, 160, 1] } }, -16 - sp * 4, 0, false, false); put(dead, 2 + sp * 5, 0, true, false);
    if (p.crumb) crumble(F, p.crumb); return;
  }
  // the two at the back, straining apart, a head higher on the heap
  put(pull(0, 14 + h * 6), -9 - h, -6 - h * 2.4, true, true); put(pull(1, 10 + h * 6), 10 + h, -5 - h * 2.4, false, true);
  // the two in front, low, one each way
  put(rim(2), -15 - h * 0.6 - lg * 7, 0, true, false); put(rim(3), 16 + h * 0.6 + lg * 7, 0, false, false);
  // the knot: their tails wound into one ball, each tail running out of it with its own whip
  F.part((L, T) => { const c = T([0, -4 - h * 1.2]); for (let i = 0; i < 6; i++) { const a = -150 + i * 60 + Math.sin(r * TAU + i * 2.1) * 26, q1 = add(c, dv(a), 5), q2 = add(q1, dv(a + 50 + Math.sin(r * TAU * 2 + i) * 30), 5); ribbon(L, [c, q1, q2], [2.4, 2, 1.4], (s2) => P.pink[s2 > 0.2 ? 2 : 3]); }
    ball(L, c, 4.4, 3.8, P.pink, { plain: true }); line(L, add(c, [-3, -1]), add(c, [3, 0]), P.pink[1]); line(L, add(c, [-2, 2]), add(c, [3, 2]), P.pink[1]); line(L, add(c, [-1, -3]), add(c, [1, 3]), P.pink[1]); }, { sep: ink, sepAll: true });
  // the king on top, reared; when the heap strikes he stands a head higher with his incisors bared
  const ky = -11 - h * 3.4, kp = { ...ratUp, hip: [-3, -5], sp: 56 + h * 5, nk: 40 + sc(4) * 5 + open * 6, hd: 6 + open * 12, jaw: open > 0.3 ? 1 : 0, fn: [3.5, -8 - open * 3, 0.7], ff: [2.5, -7 - open * 2, 0.7] };
  put(kp, 0, ky, false, false);
  // his crown: a rib bone lashed across his brow, gone brown at the ends
  if (p.crown !== 0) F.part((L, T) => { const q = T([4.5, ky - 15.5 - h * 0.6]); L.rect(Math.round(q[0]) - 4, Math.round(q[1]), 9, 2, P.tusk[2]); L.rect(Math.round(q[0]) - 2, Math.round(q[1]), 4, 1, P.tusk[3]); L.rect(Math.round(q[0]) - 5, Math.round(q[1]) - 1, 2, 3, P.tusk[1]); L.rect(Math.round(q[0]) + 4, Math.round(q[1]) - 1, 2, 3, P.tusk[1]); L.rect(Math.round(q[0]), Math.round(q[1]) + 2, 2, 1, P.rat[1]); }, { sep: ink, sepAll: true });
}
export const ratking = { size: [110, 84, 55, 68], clip: true, base: { heave: 0, roll: 0, open: 0, crown: 1 }, draw: (F, p) => drawRatKing(F, p) };
ratking.anims = {
  // the knot hops as one: it squats, every rim rat flung out as it rises, and comes down in a heap that bulges out
  jump: { loop: false, frames: [[6, { heave: -0.8, roll: 0.1, open: 0.4 }], [6, { heave: 2.4, roll: 0.25, open: 1, go: 1 }], [6, { heave: 1.4, roll: 0.35, open: 1, lunge: 0.5 }]] },
  land: { loop: false, frames: [[4, { heave: -1, roll: 0.45, open: 1, lunge: 0.3 }], [6, { heave: 0.2, roll: 0.55, open: 0.4 }]] },
  idle: { loop: true, frames: cycle(6, 6, (t) => ({ roll: t, heave: 0.3 + Math.sin(t * TAU) * 0.3, open: t > 0.6 ? 0.6 : 0 })) },
  // the rim rats run, each on its own beat, and drag the rest
  walk: { loop: true, frames: cycle(8, 3, (t) => ({ roll: t, go: 1, heave: Math.abs(Math.sin(t * TAU)) * 0.5 })), speed: 0.45 },
  // the heap rears by a third and holds, every mouth open; then the rim rats are flung out and it spits one of its own
  attack: { loop: false, hit: 4, frames: [[5, { heave: 1.2, roll: 0.1, open: 0.4 }], [5, { heave: 2.6, roll: 0.2, open: 1 }], [6, { heave: 3.6, roll: 0.3, open: 1 }], [3, { heave: 4, roll: 0.35, open: 1 }], [4, { heave: 1, roll: 0.5, open: 1, lunge: 1 }], [5, { heave: 0.4, roll: 0.55, open: 1, lunge: 0.5 }], [6, { heave: 0, roll: 0.6, open: 0.4 }]] },
  hurt: { loop: false, frames: [[3, { heave: -0.6, roll: 0.5, open: 1 }], [6, { heave: 0.6, roll: 0.7, open: 0.6 }]] },
  // the knot tears apart and the rats lie where they fall
  death: { loop: false, frames: [[4, { heave: 2.6, open: 1 }], [4, { heave: 3.6, open: 1, crown: 0, roll: 0.3 }], [5, { spill: 0.4 }], [30, { spill: 1 }], [5, { spill: 1, crumb: 0.3 }], [5, { spill: 1, crumb: 0.6 }], [5, { spill: 1, crumb: 0.85 }]] },
};

// ------------------------------------------------------------------------------------------------ the quill hog
// A low round porcupine: a blunt dark face, short bowed legs, and a back that is a thicket of banded quills lying
// flat until it rattles them up into a fan.
const QUILL = P.quill;
const HOG_SHUT = pad([
  '', '',
  '....3344455',
  '...3344k005555',
  '..33445keE55555',
  '.3344555445555544',
  '.334455544444444kk',
  '.2334444kkkkkkkkk',
  '.2233444t3333',
  '..22333333',
], 18);
const HOG_EARS = { up: { at: [3, 0], g: ['.33', '3p3', '3q34'] }, back: { at: [2, 1], g: ['33', '3q3', '.334'] } };
const hogHead = headSet({ shut: HOG_SHUT, jaws: { hinge: [8, 7], slope: 0.34, wide: 0.5, ut: [10, 12], lt: [11] }, ears: HOG_EARS, pivot: [3, 5], max: 0.8, step: 0.2, pal: headPal(P.ape, [P.ember[5], P.ember[3]], { p: P.pink[2], q: P.pink[0] }) });
// the quills: nine designed spines in two ranks, each two pixels at the root and tapering, cream with a dark band and a
// pale tip; the far rank is drawn first and darker, so the near rank lies on it. `flash`: the instant they are loosed
function quills(L, T, J, p, K) {
  const fl = p.fluff || 0, shake = p.shake || 0, fx = p.flash || 0;
  for (let rank = 0; rank < 2; rank++) { const n = rank ? 5 : 4; for (let i = 0; i < n; i++) {
    const t = (rank ? -0.1 : 0.02) + i * (rank ? 0.25 : 0.27), st = profAt(K.prof, t), nr = J.nrm(t), g = J.tan(t), root = add(J.Q(t), nr, -st[0] * (rank ? 0.5 : 0.9));
    const lay = lerp(62 - rank * 8, 6 + (0.5 - t) * 80, clamp(fl)) + ((i + rank) & 1 ? shake : -shake) * 6, c = Math.cos((lay * Math.PI) / 180), s2 = Math.sin((lay * Math.PI) / 180), d = [-nr[0] * c - g[0] * s2, -nr[1] * c - g[1] * s2];
    const len = (11 + ((i * 3 + rank * 2) % 3) * 1.5 + fl * 4 + fx * 5) * (1 - Math.abs(t - 0.45) * 0.4), tip = add(root, d, len), far = !rank;
    ribbon(L, [T(root), T(mid(root, tip, 0.6)), T(tip)], [3, 2.2, 1], (s, u) => (fx ? QUILL[5] : u > len * 0.45 && u < len * 0.68 ? QUILL[far ? 0 : 1] : QUILL[clamp((far ? 2 : 3) + (s < 0 ? 1 : 0) + (u > len * 0.68 ? 1 : 0), 0, 5)]), { flat: true }); } }
}
export const quillhog = {
  size: [120, 96, 60, 72], R: P.ape, tone: 3, claw: P.claw, furW: 5, furA: 0.04, len: 13, rest: [7, -8],
  prof: [[-0.2, 3, 3.4], [0, 5.5, 5.6], [0.5, 7, 6.2], [1, 5.4, 5.6], [1.16, 3.6, 4]],
  fore: { root: [0, 3], blade: [-2, -2], l: [3.2, 3.6, 1.6], past: [8, -80], w: [3, 5, 3.8, 3.2, 2.8, 2.6], paw: [4, 2.6], far: [2, 0] },
  hind: { root: [0, 2], blade: [0, -1], l: [3.6, 3.6, 2.6], past: [10, -40], w: [3.4, 6.4, 5, 3.8, 3.2, 2.8, 2.6], paw: [4.4, 2.6], far: [2, 0] },
  neck: { root: [1, 0.5], len: 3.6, w: [10, 9.4, 8, 7] },
  over: quills, head: hogHead,
  base: { hip: [-7, -9], sp: 0, arch: 1, nk: -8, hd: -10, jaw: 0, ear: 0, eye: 1, fluff: 0, br: 0, fn: [7, 0, 0], ff: [5, 0, 0], bn: [-9, 0, 0], bf: [-7, 0, 0] },
};
quillhog.draw = (F, p) => quadruped(F, p, quillhog);
{
  const K = quillhog, S = stock(K, { z: 0.36 });
  const plant = { hip: [-7, -8], sp: -4, arch: 1.6, nk: -16, hd: -14, ear: 1, fn: [8, 0, 0], ff: [6, 0, 0], bn: [-10, 0, 0], bf: [-8, 0, 0] };
  quillhog.anims = {
    jump: S.jump, land: S.land,
    idle: { loop: true, frames: [[12, {}], [8, { br: 0.6, fluff: 0.1 }], [6, { nk: -14, hd: -20, jaw: 0.5 }], [6, { nk: -12, hd: -16 }], [10, { fluff: 0.2, br: 0.6 }]] },
    walk: S.walk({ dur: 4, stride: 10, lift: [2, 1.6], nk: -8, hd: -12, bob: 0.5, rock: 2, pose: (t) => ({ fluff: 0.1, shake: Math.sin(t * TAU * 2) * 0.4 }) }),
    // it plants itself, the quills rattle up rank by rank (held, shuddering), and they fly
    attack: { loop: false, hit: 4, frames: [[6, { ...plant, fluff: 0.4 }], [5, { ...plant, fluff: 0.8, shake: 1 }], [4, { ...plant, fluff: 1, shake: -1, hip: [-7, -7.6] }], [4, { ...plant, fluff: 1, shake: 1, hip: [-7, -7.4] }], [3, { ...plant, fluff: 1.4, hip: [-7.5, -9.4], sp: -10 }], [2, { ...plant, fluff: 1.4, flash: 1, hip: [-7.5, -9.4], sp: -10 }], [2, { ...plant, fluff: 1.2, flash: 0.5, hip: [-7.2, -9], sp: -8 }], [9, { ...plant, fluff: 0.3, hip: [-7, -8.6] }]] },
    hurt: { loop: false, frames: [[3, { fluff: 1.1, hip: [-8, -10], sp: 12, nk: 8, hd: 16, jaw: 1, eye: 0 }], [6, { fluff: 0.5 }]] },
    death: { loop: false, frames: [[3, { fluff: 1.2, hip: [-8, -11], sp: 18, nk: 14, hd: 24, jaw: 1, eye: 0 }], [4, { ...onBack(K, 1), fluff: 0.8 }], [4, { ...onBack(K, -1), fluff: 0.6 }], [36, { ...onBack(K, 0), fluff: 0.5 }], [5, { ...onBack(K, 0), fluff: 0.5, crumb: 0.3 }], [5, { ...onBack(K, 0), fluff: 0.5, crumb: 0.6 }], [5, { ...onBack(K, 0), fluff: 0.5, crumb: 0.85 }]] },
  };
}

// ------------------------------------------------------------------------------------------------ the barrow mole
// A mole the size of a hog: a velvet barrel with no neck, a pink snout that feels its way, eyes it has no use for,
// and two great pink shovels of hands, palms turned out, each claw as long as a finger.
const MOLE_SHUT = pad(['', '...2334', '..23344443', '.2334444433', '.233k4444333p.p', '.223344333333qpp', '.22333332kkkp.p', '..2223333t33', '...22222222'], 16);
const moleHead = headSet({ shut: MOLE_SHUT, jaws: { hinge: [7, 6], slope: 0.4, wide: 0.6, ut: [9, 11], lt: [10] }, pivot: [3, 5], max: 1.2, step: 0.2, pal: headPal(P.mole, [P.mole[0], P.mole[0]], { p: P.pink[3], q: P.pink[1] }) });
// a shovel hand: a broad palm turned out and five long pale claws, spread when it digs
const shovel = (L, T, g, K) => { const q = T(g.pad), d = dv(g.toe), n = [-d[1], d[0]], far = g.far, c = add(q, [0, -2.4]); ribbon(L, [add(c, d, -2), add(c, d, 2.6)], [6, 6.4], (s) => P.pink[(far ? 1 : 2) + (s < -0.2 ? 1 : 0)]); for (let i = 0; i < 4; i++) { const a = add(add(c, d, 2.4), n, -2.6 + i * 1.7); line(L, a, add(add(a, d, 6.4), n, (i - 1.5) * 1.1), P.tusk[far ? 1 : i < 2 ? 3 : 2]); } };
export const mole = {
  size: [110, 110, 55, 80], R: P.mole, tone: 3, furW: 12, furA: 0.012, len: 16, rest: [9, -9],
  prof: [[-0.2, 3.6, 4], [0, 6.4, 6.4], [0.5, 7.4, 7], [1, 6.6, 6.6], [1.2, 4.6, 5]],
  fore: { root: [1, 3], blade: [-2, -3], l: [3.6, 4.6, 1.6], past: [6, -90], w: [4, 7, 5.6, 5, 4.4, 4.2], far: [2.5, 0], foot: shovel },
  hind: { root: [0, 2], blade: [0, -1], l: [3.4, 3.4, 2], past: [8, -40], w: [3.4, 6.4, 5, 3.8, 3.2, 2.8, 2.6], far: [2, 0], paw: [4, 2.4], R: null },
  neck: { root: [2, 0.5], len: 3.4, w: [13, 12.4, 11, 9.6], over: 0 },
  tail: { len: 5, w: [2, 1.6, 1.2], hang: 20, fur: 0, R: P.pink, d: 0, up: 0.2 },
  bias: 0.06, head: moleHead,
  base: { hip: [-8, -9.5], sp: 0, arch: 0.6, nk: -4, hd: -6, jaw: 0, eye: 1, br: 0, fn: [10, 0, 0], ff: [7, 0, 0], bn: [-10, 0, 0], bf: [-8, 0, 0] },
};
// under the earth: a heap of thrown soil with clods on it; `m` how high it has heaved, `sh` its shiver
function mound(F, p) {
  const m = p.mound, E = ENV.earth, sh = p.sh || 0;
  F.part((L, T) => { const pts = [[-12 - m * 2, 0], [-9 - m, -2 - m * 1.6], [-4 + sh, -4.6 - m * 3], [2 + sh, -5.4 - m * 3.4], [7, -3.4 - m * 2], [11 + m * 2, -1.4], [13 + m * 2, 0]].map(T);
    L.poly(pts, (x, y) => { const d = (x - pts[0][0]) * 0.5 + (y - pts[3][1]); return E[d < 4 ? 5 : d < 8 ? 4 : 3]; });
    for (const [x, y, w] of [[-6 + sh, -3 - m * 2.2, 3], [3 - sh, -3.6 - m * 2.4, 4], [8, -1.6 - m, 3], [-10, -1, 3]]) { const q = T([x, y]); L.rect(Math.round(q[0]), Math.round(q[1]), w, 2, E[5]); L.rect(Math.round(q[0]), Math.round(q[1]) + 2, w, 1, E[2]); }
    line(L, T([-2 + sh, -4.4 - m * 3]), T([0, -1.6 - m]), E[2]); line(L, T([4, -4.6 - m * 3]), T([5 + sh, -2 - m]), E[2]); });
  if (p.claws) F.part((L, T) => { for (const sd of [-1, 1]) { const b = T([sd * 4 + sh, -4 - m * 3 - p.claws * 5]); for (let i = 0; i < 4; i++) line(L, add(b, [(i - 1.5) * 1.6, 3]), add(b, [(i - 1.5) * 2.4 + sd, -2 - p.claws * 3]), P.tusk[i < 2 ? 3 : 2]); L.rect(Math.round(b[0]) - 3, Math.round(b[1]) + 3, 6, 3, P.pink[2]); } }, { sep: P.mole[0] });
}
const soil = (F, k, x0 = -16) => F.part((L, T) => { for (let i = 0; i < 6; i++) { const q = T([x0 - i * 2.6 * k + (i & 1) * 3, -3 - ((i * 5) % 9) * k * 1.3]); L.rect(Math.round(q[0]), Math.round(q[1]), 2 + (i & 1), 2, ENV.earth[4 + (i & 1)]); } });
mole.draw = (F, p) => { if (p.mound !== undefined) return mound(F, p); quadruped(F, p, mole); if (p.soil) soil(F, p.soil, p.soilX); if (p.heap) mound(F, { mound: p.heap }); };
{
  const K = mole, S = stock(K, { z: 0.4 });
  // it comes up out of the ground on end, the shovels flung high
  const burst = (y, r) => ({ hip: [-2, y], sp: 82, arch: 0.6, nk: 60, hd: 20, jaw: 1, fn: [8, y - 26 - r, 0.2], ff: [2, y - 28 - r, 0.3], bn: [-4, y + 8, 0], bf: [-1, y + 8, 0], soil: 1, soilX: -8, heap: 0.4 });
  mole.anims = {
    jump: S.jump, land: S.land,
    idle: { loop: true, frames: [[8, {}], [6, { nk: 6, hd: 8, br: 0.6 }], [5, { nk: 12, hd: 18, jaw: 0.5 }], [5, { nk: 14, hd: 22 }], [5, { nk: 10, hd: 12, br: 0.6 }], [10, { nk: -8, hd: -12 }]] },
    walk: S.walk({ dur: 5, stride: 10, lift: [3, 1.6], nk: -4, hd: -6, bob: 0.4, rock: 2.4 }),
    // down into the earth: the shovels throw the soil back between its legs and it sinks out of sight
    dig: { loop: false, frames: [[5, { hip: [-8, -8], sp: -20, nk: -30, hd: -20, fn: [12, -3, 0.3], ff: [8, 1, 0], soil: 0.5 }], [5, { hip: [-6, -5], sp: -36, nk: -40, hd: -20, fn: [9, 2, 0], ff: [12, -2, 0.3], soil: 1, heap: 0.2 }], [5, { mound: 1, sh: 0 }], [5, { mound: 0.5, sh: 1 }]] },
    tunnel: { loop: true, frames: [[5, { mound: 0.3, sh: 0 }], [5, { mound: 0.45, sh: 1 }], [5, { mound: 0.3, sh: 2 }], [5, { mound: 0.45, sh: 1 }]] },
    // under him: the earth shivers and heaves (the warning), claws break the crust, and it bursts up
    attack: { loop: false, hit: 3, frames: [[5, { mound: 0.6, sh: -1 }], [5, { mound: 0.8, sh: 1 }], [5, { mound: 1, sh: -1, claws: 0.3 }], [4, { mound: 1.5, sh: 0, claws: 1 }], [5, { ...burst(-4, 4) }], [5, { ...burst(-1, 0), nk: 40, hd: 0 }], [6, { hip: [-7, -9], sp: 30, nk: 10, hd: 0, fn: [10, -6, 0.3], ff: [7, -3, 0.2], soil: 0.4, soilX: -12 }]] },
    hurt: { loop: false, frames: [[3, { hip: [-9, -10], sp: 22, nk: 20, hd: 24, jaw: 1, fn: [9, -7, 0.4], ff: [6, -5, 0.4] }], [6, { sp: 6, nk: 4 }]] },
    death: { loop: false, frames: [[3, { hip: [-9, -11], sp: 34, nk: 26, hd: 30, jaw: 1, fn: [8, -10, 0.4], ff: [5, -8, 0.4] }], [4, { ...onBack(K, 1) }], [4, { ...onBack(K, -1) }], [36, { ...onBack(K, 0) }], [5, { ...onBack(K, 0), crumb: 0.3 }], [5, { ...onBack(K, 0), crumb: 0.6 }], [5, { ...onBack(K, 0), crumb: 0.85 }]] },
  };
}

// ------------------------------------------------------------------------------------------------ the cage ape
// It goes on its knuckles: arms as long as its whole back, short bowed legs, a crest on its skull, a brow like a ledge
// over a bare dark face, a bare chest. Reared up to throw or to hammer the floor it stands as tall as he does.
const APE_SHUT = pad([
  '....33445',
  '...3344555',
  '..334455555',
  '..3444555555k',
  '.3444bbkkkkkkkk',
  '.344bbcckeEkcc',
  '.44bbccccddddc',
  '.34bbcccddkkdd',
  '.34bbccddddddd',
  '.33bbccdkkkkkk',
  '..3bbbcddtddtc',
  '..33bbbccdddc',
  '...33bbbbccc',
  '....333bbb',
], 17);
const SK = P.apeSkin;
const apeHead = headSet({ shut: APE_SHUT, jaws: { hinge: [7, 9], slope: 0.5, wide: 0.9, ut: [9, 11], fang: [13, 8], lt: [10], lfang: [12], tongue: [9, 12] }, pivot: [4, 8], pal: headPal(P.ape, [P.ember[2], P.ember[4]], { a: SK[0], b: SK[1], c: SK[2], d: SK[3] }) });
// a hand on its knuckles: a bare fist, the thumb tucked; a foot that could be a hand
const fist = (L, T, g, K) => { const q = T(g.pad), far = g.far, d = dv(g.toe), c = add(q, [0, -2.6]); ribbon(L, [add(c, d, -1.5), add(c, d, 3)], [5.6, 5.2], (s, u) => SK[clamp((far ? 1 : 2) + (s < -0.1 ? 1 : 0) - (u > 3.4 ? 1 : 0), 0, 4)]); const k = add(c, d, 1.2); line(L, add(k, [0, -1]), add(k, [0, 2]), SK[far ? 0 : 1]); };
const apeFoot = (L, T, g, K) => { const q = T(g.pad), far = g.far, d = dv(g.toe), c = add(q, [0, -1.8]); ribbon(L, [add(c, d, -3), add(c, d, 6)], [4, 3.4], (s) => SK[clamp((far ? 1 : 2) + (s < -0.1 ? 1 : 0), 0, 4)]); L.rect(Math.round(c[0] + d[0] * 4), Math.round(c[1] + d[1] * 4 + 1), 2, 1, SK[0]); };
export const ape = {
  size: [220, 190, 110, 156], R: P.ape, tone: 3, furW: 6, furA: 0.06, len: 28, rest: [20, -11],
  prof: [[-0.15, 5, 6], [0, 8, 9], [0.4, 9, 10], [0.8, 11, 11], [1, 12.5, 11], [1.12, 9, 8]],
  fore: { root: [2, 2], blade: [-3, -11], l: [20, 22, 4], past: [0, -30], w: [9, 15, 11, 9.5, 8, 7], far: [4, -1], foot: fist, elbow: 4, toe: 20 },
  hind: { root: [0, 1], blade: [0, -3], l: [9.5, 9.5, 4], past: [-8, -40], w: [8, 15, 12.5, 10, 8, 6.5, 6], far: [3, 0], foot: apeFoot, britch: 2 },
  neck: { root: [3, -3], len: 5, w: [17, 16, 14, 13] },
  // the bare chest and belly: wrinkled hide where the coat parts
  mark: (t, s, u, a, x, y, k) => (s > 0.3 && t > 0.5 && t < 1.1 ? shade(SK, 2, k + 0.2, Math.floor(u) % 5 === 0 ? -1 : 0) : 0),
  // a silver saddle across the back
  form: (t, s) => (s > 0.4 && t < 0.5 ? -0.08 : 0) + (s < 0 && t > 0.1 && t < 0.8 ? 0.14 : 0),
  locks: [['top', 0.95, 4.4, 2.4, 46, 0], ['top', 0.66, 3.6, 2.4, 54, -1], ['top', 0.36, 3.4, 2.2, 58, 0], ['top', 0.06, 3, 2.2, 62, -1], ['bot', 0.28, 4, 2.2, 50, -2], ['nt', 0.6, 3.6, 2.2, 40, 0]],
  over: (L, T, J, p, K) => { { const IR = ENV.iron, w = T(J.fn.low), d = unit(J.fn.mid, J.fn.low), n = [-d[1], d[0]], c = add(w, d, -3); line(L, add(c, n, -4.6), add(c, n, 4.6), IR[2], 4); line(L, add(add(c, n, -4), d, -1), add(add(c, n, 1), d, -1), IR[5]); let q = add(c, n, -5.4); for (let i = 0; i < 4; i++) { q = add(q, [-1.2 - Math.sin((p.sw || 0) + i) * 0.8, 2.6]); if (i & 1) L.rect(Math.round(q[0]), Math.round(q[1]), 1, 3, IR[3]); else { L.rect(Math.round(q[0]) - 1, Math.round(q[1]), 3, 2, IR[2]); L.rect(Math.round(q[0]), Math.round(q[1]), 1, 1, IR[5]); } } }   // the shackle it tore free in, four links still on it
    if (p.rock) { const q = add(T(J.fn.pad), [1, -7]); ball(L, q, 5, 4.4, ENV.stone.slice(2), { bias: 0.1, plain: true }); L.rect(Math.round(q[0]) - 2, Math.round(q[1]) + 1, 3, 1, ENV.stone[2]); } },
  extra: (F, J, p, K) => { if (p.dust) F.part((L, T) => { for (let i = -3; i <= 3; i++) { if (!i) continue; const q = T([J.fn.pad[0] - 2 + i * 6 * p.dust, -2 - Math.abs(i) * 1.2 * p.dust]); ball(L, q, 3.6 - Math.abs(i) * 0.4, 2.6, ENV.earth, { bias: 0.35, plain: true }); } }); },
  head: apeHead, sepHead: 2,
  base: { hip: [-14, -22], sp: 40, arch: 0, nk: 10, hd: -8, jaw: 0, ear: 0, eye: 1, br: 0, rock: 0, fn: [20, 0, 0], ff: [14, 0, 0], bn: [-12, 0, 0], bf: [-7, 0, 0] },
};
ape.draw = (F, p) => quadruped(F, p, ape);
{
  const K = ape, B = K.base, S = stock(K, { down: { fk: { fn: [40, 96, 100], ff: [60, 84, 96], bn: [52, -72, -96, 0.8], bf: [72, -60, -92, 0.8] } } });
  const up = { hip: [-5, -22], sp: 78, nk: 62, hd: 0, bn: [-9, 0, 0], bf: [-2, 0, 0] };
  // the knuckle-walk: an arm and the opposite leg go together; the arms plant like crutches and the hips swing through
  const kw = (t) => ({ hip: [-14 + 1.5 * Math.sin(TAU * t * 2), -22 - 2 * Math.abs(Math.sin(TAU * t))], sp: 40 + 4 * Math.cos(TAU * t * 2), nk: 8 + 3 * Math.cos(TAU * t * 2), hd: -8, sw: t * TAU, scn: 3 * Math.max(0, Math.cos(TAU * (t - 0.3))), scf: 3 * Math.max(0, Math.cos(TAU * (t - 0.8))) });
  ape.anims = {
    jump: S.jump, land: S.land,
    // it rocks on its knuckles; now and then it rises and beats its chest twice
    idle: { loop: true, frames: [[12, {}], [9, { br: 1, nk: 12, sw: 1 }], [7, { hip: [-12, -22], sp: 58, nk: 34, hd: 0, fn: [18, -26, 0.8], jaw: 0.5 }], [4, { hip: [-12, -22], sp: 60, nk: 36, hd: 2, fn: [10, -38, 0.9], ff: [16, -24, 0.8], jaw: 1 }], [4, { hip: [-12, -22], sp: 60, nk: 36, hd: 2, fn: [17, -26, 0.8], ff: [8, -36, 0.9], jaw: 1 }], [9, { br: 0.5, sp: 44, nk: 14, sw: 2 }]] },
    walk: gaitCycle(K, { n: 8, dur: 5, stride: 15, duty: 5 / 8, ph: [0, 0.5, 0.5, 0], lift: [8, 3], foldF: 0.3, body: kw }),
    // it stoops for a stone, rears back with it behind its head (held), and hurls it
    attack: { loop: false, hit: 4, frames: [[6, { hip: [-13, -20], sp: 18, nk: -8, hd: -18, fn: [24, 0, 0] }], [5, { hip: [-12, -22], sp: 44, nk: 20, hd: -4, fn: [22, -12, 0.3], rock: 1 }], [6, { ...up, fn: [-12, -78, 0.5], ff: [18, -46, 0.4], rock: 1, jaw: 1 }], [6, { ...up, hip: [-6, -22], sp: 86, nk: 72, hd: 8, fn: [-20, -72, 0.6], ff: [20, -54, 0.3], rock: 1, jaw: 1 }], [3, { hip: [-3, -22], sp: 52, nk: 30, hd: -8, fn: [34, -50, 0], ff: [8, -18, 0.6], jaw: 1, bn: [-9, 0, 0], bf: [-2, 0, 0], arc: [[-12, -80], [8, -86], [26, -74], [36, -56]] }], [10, { hip: [-8, -21], sp: 30, nk: 8, hd: -12, fn: [28, -4, 0], ff: [16, 0, 0] }]] },
    // it sinks, leaps gathered (knees tucked, back arched, both fists over its head: held at the top), and hammers the floor
    slam: { loop: false, hit: 3, frames: [[6, { hip: [-15, -16], sp: 26, arch: 2, nk: 6, hd: -14, fn: [14, 0, 0], ff: [9, 0, 0] }], [5, { hip: [-8, -34], sp: 56, arch: 4, nk: 40, hd: -4, jaw: 1, fn: [14, -84, 0.3], ff: [7, -86, 0.3], bn: [-2, -24, 0.9], bf: [3, -22, 0.9] }], [5, { hip: [-5, -38], sp: 62, arch: 5, nk: 48, hd: 0, jaw: 1, fn: [8, -92, 0.4], ff: [1, -93, 0.4], bn: [0, -29, 1], bf: [5, -27, 1] }], [3, { hip: [-6, -21], sp: 10, arch: -2, nk: -14, hd: -6, jaw: 1, fn: [30, 0, 0], ff: [24, 0, 0], bn: [-12, 0, 0], bf: [-6, 0, 0], dust: 1, arc: [[6, -84], [26, -72], [36, -46], [34, -18]] }], [12, { hip: [-6, -19], sp: 4, arch: -1, nk: -18, hd: -4, jaw: 0.5, fn: [30, 0, 0], ff: [24, 0, 0], bn: [-12, 0, 0], bf: [-6, 0, 0], dust: 1.6 }], [8, { hip: [-10, -21], sp: 28, nk: 6, fn: [24, 0, 0], ff: [18, 0, 0] }]] },
    hurt: S.hurt, death: S.death,
  };
}
