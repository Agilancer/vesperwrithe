import { dress } from './_gateward.mjs';
import {dressWharf} from './_wharf.mjs';
import {ward,graveMask} from './_ward.mjs';
import { dressMarket } from './_market.mjs';
// The dead of Phobos (atlas foe_citydead; behaviour src/foes/citydead.js): the risen of the Bone Yards and the Cinder
// Quarter, who only ever claw up out of earth (the rise is clipped at the floor: the hands first, then the head, the
// shoulders, a knee), plague-dead in the Tanners' Row, hanged men cut down from the gibbets of the Barracks Ward, burnt
// walkers still alight, the drowned of the Wharf and the sewers, charnel knights in their rusted harness, and the
// grave-hounds that run the Bone Yards (a dog's body of its own, below).
import { PH, ENV, Z, BUILD, hipH, headPal, bakeFamily, add, sub, ball, glow, seg, band, metal, solid, R, D2R, VOID, bayer, hash } from './_phobos.mjs';
import * as M from './_moves.mjs';
import { Frame, ikp, ribbon } from '../rig.mjs';
import { Img } from '../px.mjs';
import { bakePlated, unplated, keepTone } from './_plated.mjs';
import { kinds as PANOPLY } from './panoply/index.mjs';

// plague bile: the sick olive of the plague-flesh into the grave-light green
const BILE = [PH.plague[1], PH.plague[3], PH.necro[2], PH.necro[3], PH.necro[4]];
const P = (st, d) => ({ ...st, ...d });
function dead(o) {
  const b = { ...BUILD[o.build || 'lean'], ...(o.b || {}) }, skin = o.skin || Z.flesh;
  return { b, skin, head: o.head || 'rotten', headPal: headPal({ cloth: o.hood || Z.rag, skin, hair: o.hair || [Z.hair[0], Z.hair[1], Z.hair[2]], eye: o.eye ?? Z.eyeGlow?.[0], eye2: o.eye2, metal: o.metal, acc: o.acc, lip: o.lip, lip2: o.lip2 }),
    torso: { R: o.shirt || Z.rag, i: 2 }, chest: o.chest, arm: o.sleeve || skin, armI: 2, sleeve: o.sleeveLen ?? 'short', leg: o.legR || Z.hose, legI: 2,
    boot: o.boot || skin, bootKind: o.bootKind || 'bare', bootTop: 0.3, belt: o.belt, buckle: o.buckle, belly: o.belly, skirt: o.skirt, tabard: o.tabard, cloak: o.cloak,
    wpn: o.wpn, wpnF: o.wpnF, armMetal: o.armMetal, glove: o.glove, pauldron: o.pauldron, smearR: PH.smear, over: o.over, mid: o.mid, sep: o.sep };
}
const stand = (b, o = {}) => ({ hip: [0, -hipH(b, o.bend ?? 0.93)], lean: o.lean ?? 12, fn: [5, 0], ff: [-5, 0], hn: [8, 6], hf: [5, 9], hand: 'claw', handF: 'claw', nod: 1, cape: 6, ...o.p });
// a lurch: short dragging steps, the arms out ahead
const lurch = (b, st, o = {}) => M.walk(b, st, { stride: o.stride ?? 10, dur: o.dur ?? 7, lift: 2, bob: 1.6, lean: st.lean, cape: 6, freeN: false,
  pose: (q, i, sw) => ({ ...q, hn: [st.hn[0] + sw * 2, st.hn[1] - Math.abs(sw)], hf: [st.hf[0] - sw * 2, st.hf[1]], nod: 1 + (i & 1) * 0.5, ...(o.pose ? o.pose(i) : {}) }) });
// both arms up and back (held: the tell), raked down across him
function claw(st, o = {}) {
  const h = st.hip, l = st.lean || 0;
  return { frames: [
    [6, P(st, { hip: [h[0] - 1, h[1]], lean: l - 6, hn: [2, -11], hf: [0, -12], nod: -1 })],
    [o.hold ?? 12, P(st, { hip: [h[0] - 2, h[1] - 0.5], lean: l - 12, hn: [-1, -16], hf: [-3, -15], nod: -1, eb: 1, ebf: 1 }), { tell: 1 }],
    [3, P(st, { hip: [h[0] + 3, h[1] + 1], lean: l + 14, fn: [st.fn[0] + 5, 0], hn: [16, 2], hf: [14, 0] }), { hit: [2, -54, 26, 46] }],
    [6, P(st, { hip: [h[0] + 4, h[1] + 1.5], lean: l + 20, fn: [st.fn[0] + 6, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: [12, 13], hf: [10, 14] }), { hit: [2, -44, 24, 40] }],
    [10, P(st, { hip: [h[0] + 2, h[1] + 1], lean: l + 12, fn: [st.fn[0] + 4, 0], hn: [9, 12], hf: [7, 13] })],
  ] };
}
// up out of the earth: a hand, both hands, the head and shoulders hauled up, a knee, standing
function rise(b, st) {
  const T = b.T, s = (lean, hy) => [Math.sin(lean * D2R) * T, hy - Math.cos(lean * D2R) * T];
  const at = (hipY, lean, hx, o = {}) => { const S = s(lean, hipY); return P(st, { hip: [hx, hipY], lean, fn: [4, hipY + 14], ff: [-4, hipY + 14], rise: 0, nod: 2, ...o, hn: o.hn || [6, -S[1] - 0.5], hf: o.hf || [3, -S[1] - 0.5] }); };
  return { frames: [
    [8, at(28, 8, 2, { hn: [3, -20], hf: [-2, 16], hand: 'claw', gone: true })],
    [6, at(26, 8, 2, { hn: [4, -19], hf: [1, -18], hand: 'claw', handF: 'claw', gone: true })],
    [6, at(21, 20, 1, { hn: [10, -14], hf: [7, -13], hand: 'open', handF: 'open', gone: true })],
    [8, at(14, 34, 0, { hn: [10, -1], hf: [7, -1], hand: 'open', handF: 'open', nod: 1, gone: true })],
    [8, at(6, 42, -1, { hn: [9, 10], hf: [6, 11], hand: 'open', handF: 'open', nod: 1 })],
    [8, at(-4, 34, -1, { fn: [7, 0], ff: [-6, 6], hn: [10, 12], hf: [7, 14] })],
    [8, P(st, { hip: [0, st.hip[1] + 6], lean: 26, fn: [7, 0], ff: [-8, 0, 'tip'], hn: [9, 10], hf: [6, 12] })],
    [6, P(st, { hip: [0, st.hip[1] + 2], lean: (st.lean || 0) + 6 })],
  ] };
}
// tongues of fire licking up off the head, the shoulders and the back (a flicker between two sets)
const flames = (k, big = 1) => (k > 0.5 ? [[-1, -5, 2.6], [-6, 2, 2.2], [3, 3, 1.8], [-4, 10, 1.8]] : [[1, -4, 2.2], [-5, 0, 2.6], [2, 6, 1.6], [-6, 9, 2]])
  .map(([x, y, r], i) => ({ k: 'glow', at: i ? 'chest' : 'head', r: r * big, R: ENV.flame, off: [x, y - (i ? 6 : 0)], sy: 2.3 }));

export const DEFS = (() => {
  const D = {};
  // ---- the risen of the Bone Yards: grave-clothes, grey flesh, a lurch
  { const L = dead({ head: 'rotten', skin: Z.flesh, shirt: Z.shroud, legR: Z.hose, belt: Z.rope || PH.rope }), b = L.b, st = stand(b);
    D.risen = { look: L, anims: { rise: rise(b, st), idle: M.idle(st, { d: 14, d2: 10 }), walk: lurch(b, st), attack: claw(st), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the ash-risen of the Cinder Quarter: charred black, the embers still in the cracks
  { const L = dead({ head: 'burnt', skin: PH.char, shirt: PH.ash, legR: PH.char, acc: [PH.ember[3], PH.ember[4]] }), b = L.b, st = stand(b, { lean: 10 });
    const emb = (k) => ({ fx: [{ k: 'glow', at: 'chest', r: 2 + k, R: PH.ember, off: [1, 2] }] });
    D.ashrisen = { look: L, anims: { rise: rise(b, P(st, emb(0))), idle: M.idle(st, { extra: emb }), walk: lurch(b, st, { pose: (i) => emb(i & 1) }), attack: claw(st, { hold: 11 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the plague-dead of the Tanners' Row: swollen, boils, it spews
  { const L = dead({ build: 'big', head: 'plague', skin: PH.plague, shirt: Z.ragB || Z.rag, legR: Z.hose, belly: 5, eye: PH.boil[3] }), b = L.b, st = stand(b, { lean: 6, bend: 0.95, p: { hn: [5, 12], hf: [3, 13] } }), h = st.hip;
    const bile = (r) => ({ k: 'glow', at: 'head', r, R: BILE, off: [6, 3] });
    D.plaguedead = { look: L, anims: { idle: M.idle(st, { d: 16, d2: 10 }), walk: lurch(b, st, { stride: 9, dur: 8 }),
      attack: { frames: [[8, P(st, { hip: [h[0] - 2, h[1]], lean: -8, nod: -2, hy: -1, hn: [2, 6], hf: [0, 6] })], [14, P(st, { hip: [h[0] - 3, h[1] - 0.5], lean: -14, nod: -2, hy: -1.5, hn: [0, 2], hf: [-2, 3], fx: [bile(2)] }), { tell: 1 }],
        [3, P(st, { hip: [h[0] + 3, h[1] + 1], lean: 22, nod: 2, hn: [6, 12], hf: [4, 13], fx: [bile(4)] }), { rel: 'head' }], [10, P(st, { hip: [h[0] + 3, h[1] + 1], lean: 24, nod: 2, hn: [6, 13], hf: [4, 14], fx: [bile(3)] })], [10, st]] },
      hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the hanged man: cut down from the gibbet, the rope still round his neck (the rope above is drawn in play)
  { const L = dead({ head: 'hanged', skin: Z.fleshC || Z.flesh, shirt: PH.bone, legR: PH.hose, acc: [PH.rope[2], PH.rope[3]], sleeveLen: 'long', sleeve: PH.bone, eye: VOID }), b = L.b, st = stand(b, { lean: 8 });
    const hang = (k) => P(st, { hip: [0, -hipH(b, 1)], lean: 2 + k, fn: [1, 0, 'tip'], ff: [-1, 1, 'tip'], hn: [1, 18], hf: [0, 18], hand: 'open', handF: 'open', nod: 0, cape: 0 });
    D.hanged = { look: L, anims: { hang: { frames: [[16, hang(0)], [16, hang(2)], [16, hang(0)], [16, hang(-2)]], loop: true },
      twitch: { frames: [[3, P(hang(0), { hn: [6, 8], hf: [4, 9], hand: 'claw', handF: 'claw', fn: [4, -4, 'tip'] })], [3, P(hang(0), { hn: [3, 4], hf: [6, 3], hand: 'claw', handF: 'claw', fn: [-2, -2, 'tip'] })]], loop: true },
      fall: { frames: [[4, P(hang(0), { hn: [8, -6], hf: [4, -8], hand: 'open', handF: 'open', fn: [4, -3, 'tip'], ff: [-3, -2, 'tip'] })]], loop: true },
      land: { frames: [[10, P(st, { hip: [0, st.hip[1] + 10], lean: 36, fn: [8, 0], ff: [-9, 0, 'tip'], hn: [12, 14], hf: [9, 15] })], [8, P(st, { hip: [0, st.hip[1] + 4], lean: 20 })]] },
      idle: M.idle(st), walk: lurch(b, st, { stride: 11 }),
      attack: { frames: [[6, P(st, { hn: [6, 2], hf: [4, 1], hand: 'open', handF: 'open' })], [12, P(st, { hip: [st.hip[0] - 2, st.hip[1]], lean: 2, hn: [10, -4], hf: [8, -5], hand: 'open', handF: 'open' }), { tell: 1 }],
        [3, P(st, { hip: [st.hip[0] + 6, st.hip[1] + 1], lean: 22, fn: [13, 0], ff: [-4, 0, 'tip'], hn: [17, -3], hf: [16, -5], hand: 'claw', handF: 'claw' }), { hit: [8, -54, 22, 22] }],
        [10, P(st, { hip: [st.hip[0] + 6, st.hip[1] + 1], lean: 24, fn: [13, 0], ff: [-4, 0, 'tip'], hn: [16, -1], hf: [15, -3], hand: 'fist', handF: 'fist' }), { hit: [8, -54, 22, 22] }], [10, st]] },
      hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the burnt walker: still alight, it comes on with its arms wide
  { const L = dead({ head: 'burnt', skin: PH.char, shirt: PH.char, legR: PH.ash, acc: [PH.ember[3], PH.ember[4]] }), b = L.b, st = stand(b, { lean: 6, p: { hn: [9, -2], hf: [7, -1] } });
    D.burnt = { look: L, anims: { idle: M.idle(st, { extra: (k) => ({ fx: flames(k) }) }), walk: lurch(b, st, { stride: 11, dur: 6, pose: (i) => ({ fx: flames((i % 3) / 2) }) }),
      attack: { frames: claw(st, { hold: 10 }).frames.map(([d, p, e], i) => [d, P(p, { fx: flames(i & 1, 1.2) }), e]) }, hurt: M.hurt(st), death: M.death(b, st, { map: (p) => (p.dissolve ? p : P(p, { fx: flames(0.5, 0.8) })) }) } }; }
  // ---- the drowned of the Wharf and the sewers: blue-grey, waterlogged, weed in the hair
  { const L = dead({ head: 'drowned', skin: PH.drowned, shirt: PH.forest.slice(0, 4).concat([PH.drowned[3]]), legR: PH.drowned, hair: [PH.forest[0], PH.forest[1], PH.forest[2]] }), b = L.b, st = stand(b, { lean: 14 });
    D.drowned = { look: L, anims: { idle: M.idle(st), walk: lurch(b, st, { stride: 9, dur: 8 }), attack: claw(st, { hold: 13 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the grave-hound
  D.gravehound = hound();
  for (const id of ["ashrisen"]) dressMarket(D[id].look, id);
  for (const id of ["hanged"]) ward(D[id].look,id);
  for (const id of ["drowned","plaguedead"]) dressWharf(D[id].look,id);
  // the walking dead climb and drop too, slack and heavy: they barely spring; the hanged man keeps his own landing
  M.traverse(D, [], { risen: { k: 0.8, arms: false }, ashrisen: { k: 0.8, arms: false }, plaguedead: { k: 0.6, arms: false }, hanged: { k: 0.8, arms: false }, burnt: { k: 0.8, arms: false }, drowned: { k: 0.7, arms: false } });
  return D;
})();

// ------------------------------------------------------------------------------------------------ the grave-hound
// A carrion dog of the Bone Yards, its hide half gone: the ribs and the spine show. Its own body: a spine from hip to
// shoulder (pose.body is the middle of the back, pose.tilt the spine's pitch, + nose down), four legs to foot
// targets (fn ff front near and far, rn rf rear), a neck to the head, a tail.
function hound() {
  const sk = Z.flesh, hide = PH.black, bone = PH.bone;
  const look = { headPal: headPal({ skin: sk, hair: [hide[1], hide[2], hide[3]], eye: PH.necro[5], eye2: PH.necro[4], lip: Z.rot[1], lip2: Z.rot[2] }) };
  const LEG = { f: [9, 9], r: [10, 10] };
  const paint = (Lk, p) => {
    const F = new Frame(140, 100, 70, 90), T = (q) => F.P(q), t = (p.tilt || 0) * D2R, ax = [Math.cos(t), Math.sin(t)], up = [Math.sin(t), -Math.cos(t)];
    const B = p.body, sh = add(B, ax, 10), hp = add(B, ax, -10), shJ = add(sh, up, -5), hpJ = add(hp, up, -4);
    const leg = (L, root, foot, bend, lens, d, w0) => { const r = ikp(root, foot, lens[0], lens[1], bend);
      seg(L, T(root), T(r.mid), w0, w0 * 0.6, band(sk, 2 + d)); seg(L, T(r.mid), T(r.end), 2.6, 2, band(sk, 1 + d));
      ball(L, T(add(r.end, [1, -0.5])), 1.6, sk.slice(0 + Math.max(0, d + 1)), { sx: 1.3, sy: 0.8 }); };
    // far legs (a step darker), then the body, then the near legs
    F.part((L) => { leg(L, add(shJ, ax, -1), p.ff, -1, LEG.f, -1, 4.4); leg(L, add(hpJ, ax, 1), p.rf, 1, LEG.r, -1, 6); }, { sep: VOID });
    const tailA = (p.tail ?? 20) * D2R, tail = [hp, add(hp, [-Math.cos(tailA) * 7, -Math.sin(tailA) * 7]), add(hp, [-Math.cos(tailA * 0.6) * 13, -Math.sin(tailA * 1.3) * 12])];
    F.part((L) => ribbon(L, tail.map(T), [5, 3, 1], band(hide, 2)), { sep: VOID });
    F.part((L) => {
      // the trunk: a deep chest, a tucked waist, the haunch; the hide over the back, the flesh beneath
      ribbon(L, [T(add(hp, ax, -3)), T(add(hp, ax, 2)), T(B), T(add(sh, ax, -2)), T(add(sh, ax, 4))], [10, 10, 8, 14, 11], band(sk, 2));
      ribbon(L, [T(add(add(hp, ax, -3), up, 2.5)), T(add(B, up, 2.5)), T(add(add(sh, ax, 3), up, 3))], [4.5, 3.5, 5], band(hide, 2));
      for(let j=0;j<5;j++){
        const a=add(add(sh,ax,2-j*3),up,3);
        seg(L,T(a),T(add(add(a,up,7-j*.7),ax,-5)),4.6,1,band(hide,4-j%2));
        seg(L,T(a),T(add(add(a,up,4-j*.5),ax,-3)),2,1,band(bone,3));
      }
      // ribs: bone arcs down the flank, the spine ridge
      for (let k = 0; k < 4; k++) { const c = add(add(sh, ax, -2 - k * 3), up, 0.5); const a = T(c), z = T(add(add(c, up, -5 + k * 0.6), ax, -1.5)); L.line(R(a[0]), R(a[1]), R(z[0]), R(z[1]), bone[k & 1 ? 2 : 3]); }
      for (let k = -2; k <= 2; k++) { const q = T(add(add(B, ax, k * 3.4), up, 4.5)); L.px(R(q[0]), R(q[1]), bone[3]); }
      // a raw wound on the haunch
      const w = T(add(add(hp, ax, 1), up, -1)); L.rect(R(w[0]) - 1, R(w[1]), 3, 2, Z.rot[1]); L.px(R(w[0]), R(w[1]), Z.rot[2]);
    }, { sep: VOID });
    // the neck and the head
    const nk = add(add(sh, ax, 4), up, 3), hd = add(nk, p.neck || [5, -3]);
    F.part((L) => { seg(L, T(nk), T(hd), 5, 4, band(hide, 2)); graveMask(L,T(hd),p.head); }, { sep: VOID });
    F.part((L) => { leg(L, add(shJ, ax, 1), p.fn, -1, LEG.f, 0, 4.6); leg(L, add(hpJ, ax, -1), p.rn, 1, LEG.r, 0, 6.4); }, { sep: VOID });
    if (p.rise !== undefined) for (let y = F.oy + p.rise; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
    if (p.dissolve) for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) if (bayer(x >> 1, y >> 1) * 0.6 + hash(x >> 2, y >> 2, 3) * 0.4 < p.dissolve) F.img.px(x, y, 0);
    F.finish(); F.g = { N: hd }; return F;
  };
  const S = (o) => ({ body: [0, -20], tilt: 0, fn: [12, 0], ff: [9, 0], rn: [-8, 0], rf: [-11, 0], tail: 20, neck: [5, -3], ...o });
  // a gallop: gathered, pushing off, flying, reaching
  const gal = [
    S({ body: [0, -19], tilt: 4, fn: [4, 0], ff: [8, -1], rn: [-2, -2], rf: [0, 0], tail: 10, neck: [5, -1] }),
    S({ body: [0, -21], tilt: -3, fn: [10, -4], ff: [6, -6], rn: [-10, 0], rf: [-6, 0], tail: 25, neck: [6, -3] }),
    S({ body: [0, -23], tilt: -6, fn: [18, -5], ff: [15, -7], rn: [-17, -3], rf: [-14, -2], tail: 35, neck: [6, -4], head: 'open' }),
    S({ body: [0, -21], tilt: 2, fn: [16, 0], ff: [12, -2], rn: [-12, -5], rf: [-8, -7], tail: 25, neck: [6, -2] }),
  ];
  const crouch = S({ body: [-2, -15], tilt: -10, fn: [12, 0], ff: [9, 0], rn: [-6, 0], rf: [-9, 0], tail: -5, neck: [5, 1], head: 'open' });
  const leap = S({ body: [4, -30], tilt: -8, fn: [22, -18], ff: [19, -20], rn: [-18, -16], rf: [-15, -18], tail: 40, neck: [7, -2], head: 'open' });
  const bite = S({ body: [8, -18], tilt: 8, fn: [20, 0], ff: [16, 0], rn: [-4, 0], rf: [-8, -2], tail: 15, neck: [7, 2], head: 'open' });
  const lie = S({ body: [0, -7], tilt: 2, fn: [16, 0], ff: [13, 0], rn: [-16, 0], rf: [-13, 0], tail: 0, neck: [6, 3], head: 'flat' });
  return { look, paint, anims: {
    idle: { frames: [[14, S({})], [10, S({ body: [0, -19.5] })], [14, S({ body: [0, -19], neck: [5, -2] })], [10, S({ body: [0, -19.5] })]], loop: true },
    walk: { frames: gal.map((p) => [4, p]), loop: true, speed: 2.6 },
    rise: { frames: [[8, S({ body: [2, 8], tilt: -30, fn: [12, -2], ff: [10, -4], rn: [-6, 20], rf: [-6, 20], neck: [5, -5], rise: 0 })], [8, S({ body: [0, 0], tilt: -22, fn: [12, 0], ff: [10, 0], rn: [-8, 12], rf: [-8, 12], neck: [5, -4], rise: 0 })], [8, S({ body: [0, -12], tilt: -10, rn: [-8, 0], rf: [-10, 0], rise: 0 })], [6, S({})]] },
    attack: { frames: [[14, crouch, { tell: 1 }], [5, leap], [3, bite, { hit: [8, -30, 26, 22] }], [8, P(bite, { head: 'level' }), { hit: [8, -30, 26, 22] }], [8, S({ body: [4, -19] })]] },
    hurt: { frames: [[4, S({ body: [-3, -18], tilt: -8, neck: [4, -5], tail: -5, rn: [-10, 0] })], [8, S({ body: [-2, -19], tilt: -3 })]] },
    // over a gap or up a ledge: it bunches with the hind feet under it, stretches out off them (the forelegs folded, the
    // hind ones trailing), reaches down with the forefeet, and takes the landing in its shoulders
    jump: { frames: [
      [6, S({ body: [-1, -14], tilt: -6, fn: [10, 0], ff: [7, 0], rn: [-3, 0], rf: [-5, 0], tail: 0, neck: [5, 0] })],
      [8, S({ body: [2, -23], tilt: -12, fn: [15, -12], ff: [12, -13], rn: [-19, -4], rf: [-16, -7], tail: 38, neck: [7, -4], head: 'open' })],
      [8, S({ body: [1, -21], tilt: 8, fn: [17, -2], ff: [13, -4], rn: [-8, -9], rf: [-5, -10], tail: 30, neck: [6, -1] })],
    ] },
    land: { frames: [
      [4, S({ body: [2, -14], tilt: 7, fn: [15, 0], ff: [12, 0], rn: [-9, 0], rf: [-12, 0], tail: 5, neck: [6, 1] })],
      [6, S({ body: [1, -18], tilt: 2, tail: 14 })],
    ] },
    death: { frames: [[5, S({ body: [-3, -17], tilt: -10, neck: [4, -6], tail: -5 })], [6, S({ body: [-1, -12], tilt: 6, fn: [14, 0], ff: [10, 0], rn: [-10, 0], rf: [-13, 0], neck: [6, 2] })], [20, lie],
      [5, P(lie, { dissolve: 0.3 })], [5, P(lie, { dissolve: 0.56 })], [5, P(lie, { dissolve: 0.8 })]] },
  } };
}

dress(DEFS.burnt, 'burnt');

// the city's dead painted on the plate rig (see _plated.mjs): `PLATE.<id> = kind()`
export const PLATE = {};
PLATE.charnelknight = PANOPLY.charnelknight();

export function bake() {
  return bakeFamily('cd', unplated(DEFS, PLATE), (atlas, meta) => {
    bakePlated('cd', PLATE, atlas, meta);
    const shots = {};
    // a gout of plague bile, and its splash where it lands
    shots.bile = []; for (let i = 0; i < 3; i++) { const L = new Img(20, 16); glow(L, [11, 8], 4.6 + (i & 1), BILE, { k: 1.3 }); glow(L, [6, 9 - i], 2.4, BILE, { min: 1 }); shots.bile.push('cd_bile_' + i); atlas.add('cd_bile_' + i, L, { ox: 11, oy: 8 }); }
    shots.splash = []; for (let i = 0; i < 4; i++) { const L = new Img(36, 14); for (let k = 0; k < 4; k++) glow(L, [6 + k * 8, 12 - ((k + i) % 3)], 3 + ((k * 7 + i) % 3) - i * 0.4, BILE, { sy: 0.8 }); L.rect(3, 12, 30, 2, BILE[0]); shots.splash.push('cd_splash_' + i); atlas.add('cd_splash_' + i, L, { ox: 18, oy: 13 }); }
    meta.shots = shots; keepTone(meta);   // new clips do not retone the old frames (_plated.mjs)
    meta.rope = [PH.rope[1], PH.rope[2], PH.rope[3]].map((c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join(''));
  }, 1536);   // a fixed width: the sheet grows down as plate-rig kinds join it
}
