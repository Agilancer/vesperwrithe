import { dress } from './_gateward.mjs';
import {dressCourt} from './_court.mjs';
import {dressWharf} from './_wharf.mjs';
import { dressMarket } from './_market.mjs';
// The magi of Phobos (atlas foe_magi; behaviour src/foes/magi.js): the robed casters of Mages' Rise, the burnt
// streets and the Bone Yards. Every spell is told before it lands: the light gathers in the hands or at the staff head
// and is held there (the tell), and a spell that falls on him first marks the ground where it will fall. Fire-adepts
// throw fire; rime-magi call ice up out of the stones under him; storm-magi call the lightning down; the blinker steps
// out of the air and back into it; ward-weavers raise a ring of runes; necromancers call the dead up out of the earth;
// the bone-witch curses and clubs; the augur, blind, foretells where he will stand and burns it.
import { PH, ENV, HERO, Z, W, BUILD, hipH, headPal, bakeFamily, add, ball, glow, R, VOID, clamp, hash, bayer, seg, solid } from './_phobos.mjs';
import * as M from './_moves.mjs';
import { keepTone } from './_plated.mjs';
import { Img } from '../px.mjs';
import { ribbon } from '../rig.mjs';

const GOLD = ENV.gold;
const P = (st, d) => ({ ...st, ...d });
function mage(o) {
  const b = { ...BUILD[o.build || 'lean'], ...(o.b || {}) }, skin = o.skin || HERO.skin;
  return { b, skin, head: o.head || 'cowl', headPal: headPal({ cloth: o.hood || o.robe, mask: o.mask, skin, hair: o.hair || [Z.hair[0], Z.hair[1], Z.hair[2]], eye: o.eye, eye2: o.eye2, trim: o.trim, acc: o.acc, acc2: o.acc2, metal: o.metal }),
    torso: { R: o.robe, i: 2 }, arm: o.sleeve || o.robe, armI: 2, leg: PH.hose, legI: 1, boot: o.boot || PH.leather, bootKind: o.bootKind || 'shoe', bootTop: 0.3,
    robe: { R: o.robe, trim: o.hem, trim2: o.hem2, rope: o.rope, front: o.front, hem: o.hemW ?? 4 }, belt: o.belt, buckle: o.buckle, collar: o.collar, sash: o.sash,
    cloak: o.cloak, glove: o.glove, cuff: o.cuff, wpn: o.wpn, wpnF: o.wpnF, smearR: o.smearR || PH.smear, over: o.over, mid: o.mid };
}
const stand = (b, o = {}) => ({ hip: [0, -hipH(b, o.bend ?? 0.96)], lean: o.lean ?? 4, fn: [4, 0], ff: [-5, 0], cape: 6, ...o.p });
const glw = (at, r, Rm, off) => ({ k: 'glow', at, r, R: Rm, off });

// a staff raised and the light gathered at its head (held: the tell), then swept forward and loosed from the head
function staffCast(st, o = {}) {
  const h = st.hip, Rm = o.R, hi = o.high;
  const up = P(st, { hip: [h[0] - 1, h[1] - 1], lean: (st.lean || 0) - 8, hn: hi ? [2, -16] : [4, -9], w: hi ? 92 : 70, hf: [7, -6], handF: 'open', cape: 10 });
  return { frames: [
    [6, P(up, { hn: [up.hn[0] + 1, up.hn[1] + 5], fx: [glw('tip', 3, Rm)] })],
    [8, P(up, { fx: [glw('tip', 4.5, Rm)] }), { tell: 1 }],
    [o.hold ?? 12, P(up, { hy: -0.5, fx: [glw('tip', 6.5, Rm), { k: 'ring', at: 'tip', r: 9, R: Rm }] }), { tell: 1 }],
    [3, P(st, { hip: [h[0] + 3, h[1] + 1], lean: (st.lean || 0) + 12, fn: [st.fn[0] + 4, 0], ff: [st.ff[0] - 1, 0, 'tip'], hn: hi ? [8, -16] : [15, -3], w: hi ? 70 : 12, hf: [13, 0], handF: 'open', cape: 22, fx: [glw('tip', 5.5, Rm)] }), { rel: 'tip', ...(o.ev || {}) }],
    [8, P(st, { hip: [h[0] + 3, h[1] + 1], lean: (st.lean || 0) + 10, fn: [st.fn[0] + 4, 0], hn: hi ? [8, -13] : [13, -1], w: hi ? 72 : 8, hf: [10, 2], cape: 16 })],
    [8, P(st, { hip: [h[0] + 1, h[1] + 0.5] })],
  ] };
}
// walking in a robe: short steps, the staff planted with each
const robeWalk = (b, st, o = {}) => M.walk(b, st, { stride: o.stride ?? 11, dur: o.dur ?? 6, lift: 2.5, bob: 0.8, cape: 8, ...o });

// staff heads
const TOP = {
  ice: (L, t, u) => { const c = add(t, u, 2); L.poly([[c[0] - 2, c[1] + 2], [c[0], c[1] - 5], [c[0] + 2, c[1] + 2], [c[0], c[1] + 4]], (x) => (x < c[0] ? PH.frost[3] : PH.frost[5])); L.px(R(c[0]), R(c[1] - 2), PH.frost[5]); },
  fork: (L, t) => { L.line(R(t[0]), R(t[1]), R(t[0] - 3), R(t[1] - 5), ENV.iron[3]); L.line(R(t[0]), R(t[1]), R(t[0] + 3), R(t[1] - 5), ENV.iron[4]); L.line(R(t[0]), R(t[1]), R(t[0]), R(t[1] - 6), ENV.iron[3]); },
  skull: (L, t, u) => { const c = add(t, u, 2.5); ball(L, c, 3.2, PH.bone, { min: 1 }); L.rect(R(c[0] - 1), R(c[1]), 1, 2, VOID); L.rect(R(c[0] + 1), R(c[1]), 1, 2, VOID); L.hline(R(c[0] - 1), R(c[0] + 1), R(c[1] + 3), PH.bone[2]); },
  eye: (L, t, u) => { const c = add(t, u, 3); L.ellipse(c[0], c[1], 3.4, 3.4, (x, y, a, b) => (a * a + b * b > 0.5 ? ENV.gold[a - b > 0 ? 4 : 2] : 0)); L.rect(R(c[0] - 1), R(c[1] - 1), 2, 2, PH.rune[3]); },
  coal: (L, t, u) => { const c = add(t, u, 1.5); ball(L, c, 2.4, PH.char, { min: 1 }); L.px(R(c[0] + 1), R(c[1] - 1), PH.ember[4]); },
};

export const DEFS = (() => {
  const D = {};
  // ---- the fire-adept of the Cinder Quarter: a scorched robe, the fire held in the bare hands and thrown
  { const L = mage({ robe: PH.ember, hood: PH.char, eye: PH.ember[4], eye2: PH.ember[3], head: 'cowl', hem: PH.char[3], rope: PH.char, sleeve: PH.char }), b = L.b;
    const st = stand(b, { p: { hn: [6, 10], hf: [4, 11], hand: 'open', handF: 'fist' } });
    const flick = (k) => ({ fx: [glw('hand', 2 + k, ENV.flame, [2, -2])] });
    D.emberadept = { look: L, anims: { idle: M.idle(st, { extra: flick }), walk: robeWalk(b, st, { pose: (q, i) => ({ ...q, fx: [glw('hand', 2 + (i & 1), ENV.flame, [2, -2])] }) }),
      attack: M.cast(st, { R: ENV.flame, hold: 12 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the rime-magus of Mages' Rise: frost-blue robes, a circlet, a staff tipped with ice; the ice comes up under him
  { const L = mage({ robe: PH.frost, head: 'circlet', hair: [PH.bone[2], PH.bone[3], PH.bone[4]], trim: HERO.steel, hem: PH.bone[3], front: PH.bone[2], wpn: W.staff({ len: 24, back: 24, wood: ENV.bark, top: TOP.ice }) }), b = L.b;
    const st = stand(b, { p: { hn: [7, 9], w: 92, hf: [3, 12] } });
    D.rimemagus = { look: L, anims: { idle: M.idle(st), walk: robeWalk(b, st), attack: staffCast(st, { R: PH.frost, high: true, hold: 16, ev: { mark: 1 } }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the storm-magus: a slate robe, an iron fork on the staff; the bolt is called down where the ground is marked
  { const L = mage({ robe: PH.grey, hood: PH.storm, head: 'cowl', front: PH.spark[1], sleeve: PH.storm, eye: PH.spark[4], eye2: PH.spark[3], hem: PH.spark[2], rope: ENV.iron, wpn: W.staff({ len: 26, back: 24, wood: ENV.wood, top: TOP.fork }) }), b = L.b;
    const st = stand(b, { p: { hn: [7, 9], w: 92, hf: [3, 12] } });
    D.stormmagus = { look: L, anims: { idle: M.idle(st, { extra: (k) => ({ fx: k > 0.6 ? [glw('tip', 2, PH.spark, [0, -4])] : [] }) }), walk: robeWalk(b, st), attack: staffCast(st, { R: PH.spark, high: true, hold: 18, ev: { mark: 1 } }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the blinker: a slight thing in violet; it is gone in a fold of light and stands behind him with a knife
  // Its robe is the violet ramp with the lit half taken one step up (the shadow half as it was), so it stands off the
  // dark panelling of the Chainmarket; its knife is a broad leaf of steel with a glint down the lit edge.
  { const VL = [PH.violet[0], PH.violet[1], PH.violet[3], PH.violet[4], PH.violet[5], PH.violet[5]];
    const knife = { reach: 12, smearW: 3, draw(L, h, u) { const s = HERO.steel, n = [u[1], -u[0]];
      seg(L, add(h, u, -2.5), add(h, u, 1.5), 1.8, 1.8, solid(PH.leather[3]));
      seg(L, add(add(h, u, 2.2), n, -2.5), add(add(h, u, 2.2), n, 2.5), 1.3, 1.3, solid(ENV.iron[4]));
      ribbon(L, [add(h, u, 2.8), add(h, u, 6), add(h, u, 12)], [3.6, 4, 1.2], (sx) => (sx > 0.35 ? s[4] : sx > -0.3 ? s[3] : s[2])); } };
    const L = mage({ build: 'small', robe: VL, head: 'hood', hood: PH.violet, mask: PH.black, hem: PH.violet[5], belt: PH.leather, buckle: ENV.gold[3], wpn: knife }), b = L.b;
    const st = stand(b, { lean: 10, bend: 0.9, p: { hn: [7, 9], w: 10, hf: [4, 10], handF: 'open' } });
    const vg = (r) => [glw('chest', r, PH.violet)];
    D.blinker = { look: L, anims: { idle: M.idle(st, { d: 8, d2: 6 }), walk: robeWalk(b, st, { stride: 13, dur: 4 }),
      out: { frames: [[4, P(st, { lean: 2, hn: [3, 2], hf: [2, 1], hand: 'open', w: 80, fx: vg(6) }), { tell: 1 }], [3, P(st, { lean: 2, hn: [3, 2], hf: [2, 1], w: 80, dissolve: 0.35, fx: vg(10) })], [3, P(st, { dissolve: 0.7, fx: vg(13) })], [3, P(st, { dissolve: 0.96, fx: vg(9) })]] },
      in: { frames: [[3, P(st, { dissolve: 0.96, fx: vg(9) })], [3, P(st, { dissolve: 0.6, fx: vg(12) })], [3, P(st, { dissolve: 0.3, fx: vg(8) })], [4, P(st, { fx: vg(4) })]] },
      attack: M.thrust(st, { hold: 6, reach: 1.1 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the ward-weaver of Mages' Rise: a grey robe banded with runes; it raises a ring of them round itself
  { const L = mage({ robe: PH.bone, head: 'circlet', hair: [Z.hair[0], HERO.hair[1], HERO.hair[2]], trim: ENV.gold, hem: PH.rune[2], hem2: PH.rune[1], front: PH.rune[1], collar: PH.rune, sleeve: PH.bone }), b = L.b;
    const st = stand(b, { p: { hn: [5, 11], hf: [3, 12], hand: 'open', handF: 'open' } }), h = st.hip;
    const raise = P(st, { hip: [h[0], h[1] - 1], lean: -4, hn: [3, -18], hf: [-1, -17], hand: 'open', handF: 'open', cape: 12 });
    D.wardweaver = { look: L, anims: { idle: M.idle(st, { extra: (k) => ({ fx: [glw('hand', 1.5 + k, PH.rune)] }) }), walk: robeWalk(b, st),
      ward: { frames: [[6, P(raise, { hn: [5, -6], hf: [2, -5], fx: [glw('mid', 4, PH.rune)] })], [12, P(raise, { fx: [glw('mid', 6, PH.rune), { k: 'ring', at: 'chest', r: 15, sy: 1.5, R: PH.rune }] }), { tell: 1 }], [8, P(raise, { fx: [{ k: 'ring', at: 'chest', r: 18, sy: 1.5, R: PH.rune }] }), { ward: 1 }], [8, st]] },
      attack: M.cast(st, { R: PH.rune, hold: 10 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the necromancer of the Bone Yards: grave-green rags, a skull on a staff; the dead come up out of the earth
  { const L = mage({ robe: PH.grave, hood: PH.black, head: 'cowl', eye: PH.necro[5], eye2: PH.necro[4], hem: PH.necro[2], front: PH.black[2], rope: PH.bone, sleeve: PH.black, glove: undefined, wpn: W.staff({ len: 28, back: 22, wood: ENV.bark, top: TOP.skull }) }), b = L.b;
    const st = stand(b, { lean: 8, p: { hn: [7, 9], w: 88, hf: [4, 12], handF: 'claw' } }), h = st.hip;
    const call = P(st, { hip: [h[0] + 1, h[1] + 1], lean: 14, hn: [4, -14], w: 96, hf: [13, 12], handF: 'claw', cape: 14 });
    const pool = (r) => ({ k: 'glow', at: [22, -2], r, R: PH.necro, sy: 0.35 });
    D.necromancer = { look: L, anims: { idle: M.idle(st, { extra: (k) => ({ fx: [glw('tip', 1.5 + k * 1.5, PH.necro, [0, 2])] }) }), walk: robeWalk(b, st),
      summon: { frames: [[6, P(call, { hf: [10, 6], fx: [glw('tip', 3, PH.necro, [0, 2])] })], [10, P(call, { fx: [glw('tip', 5, PH.necro, [0, 2]), pool(6)] }), { tell: 1 }], [16, P(call, { hy: 0.5, fx: [glw('tip', 6, PH.necro, [0, 2]), pool(10)] }), { call: 1 }], [8, st]] },
      attack: staffCast(st, { R: PH.necro, hold: 12 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the bone-witch: grey hair, rag skirts, a thigh-bone club; she curses from afar and clubs up close
  { const L = mage({ build: 'small', robe: PH.rag, head: 'witch', hair: [PH.bone[1], PH.bone[2], PH.bone[3]], skin: Z.skin || HERO.skin, hem: PH.bone[2], rope: PH.bone, sleeve: PH.rag, wpn: W.bone({ len: 16 }), mid: null }), b = L.b;
    const st = stand(b, { lean: 16, bend: 0.9, p: { hn: [8, 8], w: 50, hf: [6, 10], handF: 'claw' } });
    D.bonewitch = { look: L, anims: { idle: M.idle(st, { d: 10 }), walk: robeWalk(b, st, { stride: 10, dur: 6, lean: 16 }), attack: M.smash(st, { hold: 12 }),
      curse: M.cast({ ...st, w: -60 }, { R: PH.necro, hold: 14 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the augur: blind, a gold eye on the band and on the staff; it sees where he will be and burns the place
  { const L = mage({ robe: PH.ochre, head: 'blind', hood: PH.ochre, trim: ENV.gold, hem: ENV.gold[3], front: PH.bone[3], rope: PH.leather, sleeve: PH.ochre, wpn: W.staff({ len: 28, back: 22, wood: ENV.wood, top: TOP.eye }) }), b = L.b;
    const st = stand(b, { lean: 2, p: { hn: [7, 9], w: 90, hf: [4, 12], handF: 'open' } });
    D.blindaugur = { look: L, anims: { idle: M.idle(st, { extra: (k) => ({ fx: [glw('tip', 1.5 + k, ENV.gold, [0, 3])] }) }), walk: robeWalk(b, st, { stride: 9 }), attack: staffCast(st, { R: ENV.gold, high: true, hold: 14, ev: { mark: 1 } }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the blood acolyte: a red robe, a cut palm; the blood is flung as a bolt
  { const L = mage({ robe: PH.blood, hood: PH.black, head: 'cowl', eye: PH.blood[5], eye2: PH.blood[4], hem: PH.black[3], rope: PH.black, sleeve: PH.blood, wpn: W.dagger({ len: 11 }) }), b = L.b;
    const st = stand(b, { lean: 6, p: { hn: [6, 10], w: -70, hf: [5, 9], handF: 'open' } });
    D.bloodacolyte = { look: L, anims: { idle: M.idle(st), walk: robeWalk(b, st), attack: M.cast({ ...st, w: -70 }, { R: PH.blood, hold: 10 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  for (const id of ["blinker"]) dressMarket(D[id].look, id);
  for (const id of ["rimemagus","bloodacolyte","blindaugur","wardweaver"]) dressWharf(D[id].look,id);
  for(const id of ['stormmagus']) dressCourt(D[id].look,id);
  // robed, they gather their skirts and hop; the light ones spring
  M.traverse(D, [], { blinker: { k: 1.2 }, bonewitch: { k: 0.8 } });
  return D;
})();

// ---- the spells (missiles and marks), each its own drawing
function bolt(L, x0, y0, x1, y1, seed, Rm) {
  // a jagged stroke, two pixels wide, from the sky down
  let px = x0, py = y0; const n = 10;
  for (let i = 1; i <= n; i++) { const t = i / n, x = R(x0 + (x1 - x0) * t + (i < n ? (hash(i, seed, 7) - 0.5) * 8 : 0)), y = R(y0 + (y1 - y0) * t);
    L.line(R(px), R(py), x, y, Rm[4]); L.line(R(px) + 1, R(py), x + 1, y, Rm[3]); px = x; py = y; }
}
dress(DEFS.emberadept, 'emberadept');

export function bake() {
  return bakeFamily('mg', DEFS, (atlas, meta) => {
    const shots = {}, add2 = (name, L, ox, oy) => { atlas.add('mg_' + name, L, { ox, oy }); return 'mg_' + name; };
    const ballShot = (name, Rm, r, n = 4) => { shots[name] = []; for (let i = 0; i < n; i++) { const L = new Img(28, 20); glow(L, [17, 10], r + (i & 1) * 0.8, Rm, { k: 1.25 });
      for (let k = 0; k < 3; k++) glow(L, [11 - k * 3.5, 10 + ((i + k) % 3) - 1], r * (0.55 - k * 0.13), Rm, { min: 1 }); shots[name].push(add2(`${name}_${i}`, L, 17, 10)); } };
    ballShot('fire', ENV.flame, 5.5); ballShot('rune', PH.rune, 4.5); ballShot('necro', PH.necro, 5); ballShot('blood', PH.blood.slice(1), 4.5); ballShot('curse', PH.necro, 4);
    // a skull flies with the bone-witch's curse
    shots.skull = []; for (let i = 0; i < 4; i++) { const L = new Img(28, 20); glow(L, [12, 10], 6 + (i & 1), PH.necro, { min: 1 }); ball(L, [17, 9], 4, PH.bone, { min: 1 }); L.rect(16, 9, 1, 2, VOID); L.rect(19, 9, 1, 2, VOID); L.hline(15, 19, 13, PH.bone[2]); L.px(16, 14, PH.bone[3]); L.px(18, 14, PH.bone[3]); L.outline(VOID, { only: (x) => x > 13 }); shots.skull.push(add2('skull_' + i, L, 17, 10)); }
    // the ground marked where a spell will fall: frost, storm, the augur's gold, the dead
    for (const [name, Rm] of [['markfrost', PH.frost], ['markstorm', PH.spark], ['markeye', ENV.gold], ['marknecro', PH.necro]]) { shots[name] = [];
      for (let i = 0; i < 2; i++) { const L = new Img(40, 10); L.ellipse(20, 6, 17 - i, 3.4, (x, y, a, b) => { const d = Math.sqrt(a * a + b * b); return d > 0.78 ? Rm[d > 0.92 ? 2 : 3 + i] : d < 0.35 && bayer(x, y) < 0.3 ? Rm[2] : 0; }); shots[name].push(add2(`${name}_${i}`, L, 20, 6)); } }
    // ice: a cluster of spikes breaking up out of the floor (grows over the frames)
    shots.ice = []; for (let i = 0; i < 5; i++) { const L = new Img(36, 40), gr = [0.35, 0.8, 1, 1, 0.7][i];
      for (const [x, h, w] of [[18, 30, 5], [11, 20, 4], [25, 22, 4], [6, 11, 3], [30, 13, 3]]) { const hh = h * gr; if (hh < 2) continue; L.poly([[x - w, 38], [x, 38 - hh], [x + w, 38]], (px) => PH.frost[px < x - 1 ? 3 : px < x + 1 ? 5 : 4]); L.line(x, R(38 - hh), x, 37, PH.frost[5]); }
      if (i === 4) for (let y = 0; y < 40; y++) for (let x = 0; x < 36; x++) if (bayer(x, y) < 0.45) L.px(x, y, 0);
      L.outline(PH.frost[0]); shots.ice.push(add2('ice_' + i, L, 18, 38)); }
    // the bolt from the sky, and its flash at the foot
    shots.bolt = []; for (let i = 0; i < 3; i++) { const L = new Img(30, 150); bolt(L, 15, 0, 15, 146, i + 1, PH.spark); if (i < 2) bolt(L, 15, 40, 4 + i * 20, 90, i + 9, PH.spark); glow(L, [15, 144], 8 - i * 2, PH.spark, { sy: 0.5 }); shots.bolt.push(add2('bolt_' + i, L, 15, 146)); }
    // the augur's burning: a column of gold light falling on the marked place
    shots.beam = []; for (let i = 0; i < 4; i++) { const L = new Img(30, 150), w = [3, 7, 9, 5][i]; for (let y = 0; y < 148; y++) for (let x = 0; x < 30; x++) { const d = Math.abs(x - 15) / w; if (d < 1) { const v = 1 - d; L.px(x, y, v > 0.7 ? GOLD[GOLD.length - 1] : v > 0.35 ? GOLD[GOLD.length - 2] : bayer(x, y) < v * 2.5 ? GOLD[GOLD.length - 3] : 0); } }
      glow(L, [15, 146], w + 4, GOLD, { sy: 0.4 }); shots.beam.push(add2('beam_' + i, L, 15, 146)); }
    // the ward: a ring of runes about the caster
    shots.ward = []; for (let i = 0; i < 4; i++) { const L = new Img(56, 76); L.ellipse(28, 38, 25, 35, (x, y, a, b) => { const d = Math.sqrt(a * a + b * b); return d > 0.92 ? PH.rune[d > 0.97 ? 2 : 3] : 0; });
      for (let k = 0; k < 6; k++) { const an = (k / 6 + i / 24) * Math.PI * 2, x = R(28 + Math.cos(an) * 25), y = R(38 + Math.sin(an) * 35); L.rect(x - 1, y - 2, 3, 1, PH.rune[4]); L.rect(x, y - 2, 1, 4, PH.rune[4]); }
      shots.ward.push(add2('ward_' + i, L, 28, 76)); }
    // the blinker's fold of light where it went and where it comes
    shots.blink = []; for (let i = 0; i < 4; i++) { const L = new Img(30, 60); glow(L, [15, 32], [6, 12, 10, 5][i], PH.violet, { sy: 2.2 }); shots.blink.push(add2('blink_' + i, L, 15, 56)); }
    meta.shots = shots; keepTone(meta);   // new clips do not retone the old frames (_plated.mjs)
  });
}
