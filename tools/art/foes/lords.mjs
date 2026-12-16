import {dressCourt} from './_court.mjs';
import {dressWharf} from './_wharf.mjs';
import {ward} from './_ward.mjs';
import { dressMarket } from './_market.mjs';
// The great of Phobos (atlas foe_lords; behaviour src/foes/lords.js): knight-captains of Velscour's blood-red host in
// full plate with the two-handed sword, the duellist duke of the Duke's Row with rapier and dagger, the standard-bearer
// of General Varkoth's Iron Ward (grey and gold) who plants the standard and rallies the Ward round it, a lich in robes
// and rot who floats above the ground, the black knight with a great axe, the Chain Duke's champion with ball and
// chain, and the skull knights of the Ossuary Guard in white plate.
import { PH, ENV, HERO, Z, W, BUILD, hipH, headPal, bakeFamily, gait, add, ball, glow, seg, band, metal, solid, R, D2R, VOID } from './_phobos.mjs';
import { soldier, LIVERY } from './soldiery.mjs';
import * as M from './_moves.mjs';
import { Img } from '../px.mjs';
import { bakeFamily as bakePlate } from './_garrison.mjs';

const P = (st, d) => ({ ...st, ...d }), GOLD = ENV.gold;
const h0 = (b, k = 0.96) => -hipH(b, k);
// a charge: head down, the weapon levelled ahead, long fast strides; every frame strikes
const charge = (b, st, o = {}) => { const g = gait(b, { stride: o.stride ?? 22, n: 8, dur: 3, lift: 5, bob: 1.6, lean: 18, cape: 34, bend: 0.92,
  pose: (p, i, sw) => ({ ...st, ...p, hn: o.hn || [12, 4], w: o.w ?? 6, cape: 30 }) });
  return { ...g, frames: g.frames.map(([d, p]) => [d, p, { hit: true }]) }; };
const plate = (R0, o = {}) => ({ chest: { R: R0, d: o.d }, greave: R0, kneeCop: true, glove: R0, armMetal: true, arm: R0, boot: R0, bootKind: 'sabaton', bootTop: 0.4 });

export const DEFS = (() => {
  const D = {};
  // ---- the knight-captain: blood-red tabard over plate, a great helm crested red, the two-handed sword
  { const L = soldier({ livery: 'blood', head: 'greathelm', build: 'knight', metal: PH.plate, wpn: W.great({ len: 44 }), greave: true, tab: 15, cloak: { R: PH.blood, len: 30, inner: PH.blood[1] }, more: plate(PH.plate) });
    const b = L.b, st = { hip: [0, h0(b)], lean: 4, fn: [6, 0], ff: [-7, 0], hn: [7, 8], w: 60, grip2: true, cape: 6 };
    D.knightcaptain = { look: L, anims: { idle: M.idle(st), walk: M.walk(b, st, { stride: 13, dur: 6 }), attack: M.chop(st, { hold: 14, heave: 1.2 }),
      charge: charge(b, { ...st, grip2: true }, { hn: [11, 6], w: 4 }), brace: { frames: [[14, P(st, { hip: [-2, st.hip[1] + 3], lean: 12, fn: [8, 0], ff: [-10, 0], hn: [9, 6], w: 6 }), { tell: 1 }]] },
      hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the duellist duke: a slashed doublet in violet and gold, a coronet, rapier and main-gauche, a short black cloak
  { const L = soldier({ head: 'duke', build: 'man', wpn: W.rapier({ len: 40, guard: GOLD }), wpnF: W.dagger({ len: 13, guard: GOLD }), pauldron: false, mailArms: false, glove: PH.leather,
      more: { tabard: null, torso: { R: PH.violet, i: 2 }, arm: PH.violet, armI: 2, collar: PH.bone, sash: GOLD, cuff: PH.bone, leg: PH.black, boot: PH.black, bootKind: 'boot', bootTop: 0.7,
        headPal: headPal({ hair: [PH.black[1], PH.black[2], PH.black[3]], trim: GOLD }), cloak: { R: PH.black, len: 22, flare: 4, inner: PH.violet[2] } } });
    const b = L.b, st = { hip: [0, h0(b, 0.92)], lean: 4, fn: [8, 0], ff: [-7, 0], hn: [10, 5], w: 8, hf: [6, 1], wf: 62, handF: 'fist', cape: 8 };
    const lunge = M.thrust(st, { hold: 7, reach: 1.6, wHit: 0 });
    D.duellistduke = { look: L, anims: { idle: M.idle(st, { d: 10, d2: 8 }), walk: M.walk(b, st, { stride: 14, dur: 4 }), attack: lunge,
      parry: { frames: [[2, P(st, { hf: [13, -4], wf: 82, hn: [4, 7], w: 30 })], [10, P(st, { hf: [14, -6], wf: 86, hn: [3, 7], w: 34, lean: 0 }), { parry: 1 }], [3, st]] },
      riposte: { frames: [[3, P(st, { hip: [st.hip[0] + 2, st.hip[1]], hn: [4, 6], w: 4 })], [2, P(st, { hip: [st.hip[0] + 8, st.hip[1] + 2.5], lean: 16, fn: [18, 0], ff: [-6, 0, 'tip'], hn: [16, -2], w: 0, streak: 1 }), { hit: true }],
        [7, P(st, { hip: [st.hip[0] + 8, st.hip[1] + 2.5], lean: 16, fn: [18, 0], ff: [-6, 0, 'tip'], hn: [16.5, -1.5], w: 0 }), { hit: true }], [6, P(st, { hip: [st.hip[0] + 2, st.hip[1] + 1] })]] },
      hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the standard-bearer of the Iron Ward: grey and gold, the standard on a spear; he plants it and the Ward rallies
  { const flag = (L0, h, u, n, tip, p) => { const top = add(tip, u, -10), wv0 = (p.flap ?? 0);
      // the cross-bar and the banner hanging from it, a little stirred
      const a = add(top, n, 1), c = add(top, n, 13), pts = [a, c, add(c, [wv0, 17]), add(mid2(a, c), [wv0 * 0.5, 21]), add(a, [0, 17])];
      seg(L0, add(top, n, -1), add(top, n, 14), 1.4, 1.4, solid(ENV.wood[3]));
      // Paint only inside the cloth. The cross-bar is nearly vertical in a thrust.
      L0.poly(pts, (x,y)=>{
        const width=c[0]-a[0];
        if(Math.abs(width)<8)return PH.grey[3];
        const t=(x-a[0])/width, row=R(y-a[1]-t*(c[1]-a[1]));
        const col=R(12*(x-a[0]-wv0*Math.max(0,row)/34)/width)-6;
        if(row>=1&&row<=16){
          if(Math.abs(col)===5)return GOLD[col<0?2:4];
          if(row>=3&&row<=14&&col===0)return GOLD[3];
          if((row===4||row===12)&&Math.abs(col)<=2)return GOLD[3];
          if(row>=6&&row<=9&&Math.abs(col)===9-row)return GOLD[4];
        }
        return PH.grey[col>2?2:col>-3?3:4];
      });
      const v=mid2(a,c);
      L0.line(R(a[0]),R(a[1]+17),R(v[0]+wv0*.5),R(v[1]+21),GOLD[3]);
      L0.line(R(v[0]+wv0*.5),R(v[1]+21),R(c[0]+wv0),R(c[1]+17),GOLD[3]);
    };
    const L = soldier({ livery: 'gilt', head: 'sallet', build: 'knight', wpn: W.pole({ head: 'spear', len: 52, back: 16, grip2: 12, draw: flag }), greave: true, more: plate(PH.grey, { d: 0 }) });
    const b = L.b, st = { hip: [0, h0(b)], lean: 3, fn: [5, 0], ff: [-6, 0], hn: [6, 6], w: 84, grip2: true, cape: 6 };
    const plant = P(st, { hip: [1, st.hip[1] + 2], lean: 8, hn: [9, 10], w: 88, fn: [8, 0], ff: [-8, 0] });
    D.standardbearer = { look: L, anims: { idle: M.idle(st, { extra: (k) => ({ flap: k * 2 }) }), walk: M.walk(b, st, { stride: 12, dur: 6, pose: (q, i) => ({ ...q, flap: (i % 4) - 1 }) }),
      attack: M.thrust({ ...st, w: 10, hn: [7, 8] }, { hold: 12 }),
      rally: { frames: [[6, P(st, { hn: [5, -4], w: 86 })], [10, P(st, { hn: [4, -10], w: 88, lean: -4, flap: 3 }), { tell: 1 }], [4, P(plant, { flap: -2 }), { shake: 1, plant: 1 }], [24, P(plant, { flap: 2, fx: [{ k: 'ring', at: 'head', off: [4, -4], r: 6, R: GOLD }] }), { call: 1 }], [8, st]] },
      hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the lich: a crowned skull, robes gone to rot, floating a hand's breadth off the ground; a staff of bone
  { const L = soldier({ head: 'skull', build: 'lean', wpn: W.staff({ len: 30, back: 20, wood: PH.bone, top: (L0, t, u) => { const c = add(t, u, 2); glow(L0, c, 4, PH.necro, { min: 1 }); ball(L0, c, 2.2, PH.necro.slice(2), {}); } }), pauldron: false, mailArms: false,
      more: { tabard: null, torso: { R: PH.grave, i: 2 }, arm: PH.grave, robe: { R: PH.grave, trim: Z.rot[1], trim2: Z.rot[2], front: PH.necro[1], noFeet: true, lift: 0 }, skin: PH.bone, glove: null, sleeve: undefined,
        headPal: headPal({ trim: GOLD, eye: PH.necro[5], eye2: PH.necro[4] }), cloak: { R: PH.black, len: 34, flare: 7, inner: Z.rot[1] } } });
    L.leg = Z.shroud; const b = L.b, fl = (k) => ({ hip: [0, h0(b) - 6 - k * 2], fn: [3, -6 - k * 2, 'tip'], ff: [-4, -5 - k * 2, 'tip'] });
    const under = { k: 'glow', at: [0, -1], r: 9, R: PH.necro.slice(0, 4), sy: 0.3 };
    const st = { ...fl(0), lean: 2, hn: [7, 8], w: 92, hf: [6, 6], handF: 'claw', hand: 'fist', cape: 14, fx: [under] };
    const cast = M.cast(st, { R: PH.necro, hold: 14 }).frames.map(([d, p, e]) => [d, P(p, { fn: st.fn, ff: st.ff, hip: [p.hip[0], Math.min(p.hip[1], st.hip[1])], fx: p.fx && p.fx.includes(under) ? p.fx : [under, ...(p.fx || [])] }), e]);
    D.lich = { look: L, anims: { idle: { frames: [0, 0.5, 1, 0.5].map((k) => [12, P(st, fl(k))]), loop: true }, walk: { frames: [0, 0.5, 1, 0.5].map((k) => [8, P(st, { ...fl(k), lean: 10, cape: 30 })]), loop: true, speed: 0.9 },
      attack: { frames: cast }, summon: { frames: [[8, P(st, { hn: [4, -12], w: 96, hf: [10, 10], handF: 'claw' })], [14, P(st, { hn: [3, -16], w: 96, hf: [12, 12], handF: 'open', fx: [{ k: 'glow', at: 'tip', r: 6, R: PH.necro }] }), { tell: 1 }], [16, P(st, { hn: [3, -16], w: 96, hf: [12, 12], handF: 'open', fx: [{ k: 'glow', at: 'tip', r: 7, R: PH.necro }, { k: 'glow', at: [24, -1], r: 10, R: PH.necro, sy: 0.35 }] }), { call: 1 }], [8, st]] },
      hurt: M.hurt(st), death: { frames: [[6, P(st, { lean: -12, hn: [2, -4], hf: [0, -4] })], [8, P(st, { hip: [0, h0(b) + 8], lean: 4, fn: [4, 0, 'tip'], ff: [-4, 0, 'tip'], hn: [8, 10], hf: [6, 12], gone: true, cape: 6 })],
        [10, P(st, { hip: [0, h0(b) + 18], lean: 8, fn: [5, 0, 'tip'], ff: [-5, 0, 'tip'], hn: [9, 6], hf: [7, 8], gone: true, nod: 3, cape: -4 })], [16, P(st, { hip: [0, h0(b) + 24], lean: 30, fn: [5, 0, 'tip'], ff: [-6, 0, 'tip'], hn: [10, 3], hf: [8, 4], gone: true, nod: 4, cape: -20 })],
        [5, P(st, { hip: [0, h0(b) + 24], lean: 30, fn: [5, 0, 'tip'], ff: [-6, 0, 'tip'], hn: [10, 3], hf: [8, 4], gone: true, nod: 4, cape: -20, dissolve: 0.35 })], [5, P(st, { hip: [0, h0(b) + 24], lean: 30, fn: [5, 0, 'tip'], ff: [-6, 0, 'tip'], hn: [10, 3], hf: [8, 4], gone: true, nod: 4, cape: -20, dissolve: 0.7 })]] } } }; }
  // ---- the black knight: black plate, a horned helm, the great axe brought over the top with both hands
  { const L = soldier({ head: 'horned', build: 'knight', metal: PH.black, wpn: W.axe({ len: 42, bh: 12, spike: true }), greave: true, tab: 0, cloak: { R: PH.black, len: 34, inner: PH.blood[1] }, more: { ...plate(PH.black), tabard: null } });
    const b = L.b, st = { hip: [0, h0(b)], lean: 5, fn: [6, 0], ff: [-7, 0], hn: [6, 7], w: 70, grip2: true, cape: 6 };
    D.blackknight = { look: L, anims: { idle: M.idle(st, { d: 16, d2: 10 }), walk: M.walk(b, st, { stride: 12, dur: 7 }), attack: M.chop(st, { hold: 16, heave: 1.3 }),
      charge: charge(b, st, { hn: [10, 5], w: 30 }), brace: { frames: [[14, P(st, { hip: [-2, st.hip[1] + 3], lean: 14, fn: [8, 0], ff: [-10, 0], hn: [9, 5], w: 30 }), { tell: 1 }]] },
      hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the Chain Duke's champion: a huge bare-armed man in a mail shirt, the ochre sash, an iron ball on a chain
  { const L = soldier({ head: 'kettle', build: 'big', metal: ENV.iron, wpn: W.chain({ len: 30, ball: 4.5 }), mailArms: false, pauldron: false, glove: PH.leather,
      more: { tabard: null, torso: { R: ENV.iron, i: 2 }, sash: PH.ochre, arm: HERO.skin, sleeve: 'short', belly: 3, leg: PH.leather, bootKind: 'boot', bootTop: 0.6 } });
    const b = L.b, st = { hip: [0, h0(b)], lean: 6, fn: [6, 0], ff: [-7, 0], hn: [6, 10], w: -80, reel: 0.5, sag: 1, hf: [4, 13], cape: 6 }, h = st.hip;
    const whirl = (a, hn) => P(st, { hip: [h[0] - 2, h[1]], lean: -2, hn, w: a, reel: 0.75, sag: 2 });
    D.chainchampion = { look: L, anims: { idle: M.idle(st, { d: 14 }), walk: M.walk(b, st, { stride: 12, dur: 6 }),
      attack: { frames: [[5, whirl(110, [1, -9])], [5, whirl(170, [-3, -13]), { tell: 1 }], [5, whirl(60, [2, -15]), { tell: 1 }], [5, whirl(160, [-3, -13]), { tell: 1 }], [5, whirl(50, [2, -15]), { tell: 1 }],
        [2, P(st, { hip: [h[0] + 2, h[1] + 1], lean: 10, fn: [10, 0], hn: [8, -12], w: 80, reel: 1, sag: 0 })],
        [3, P(st, { hip: [h[0] + 5, h[1] + 3], lean: 22, fn: [12, 0], ff: [-6, 0, 'tip'], hn: [15, 2], w: -30, reel: 1, sag: 0, smear: [80, -30] }), { hit: true, shake: 1 }],
        [10, P(st, { hip: [h[0] + 5, h[1] + 3.5], lean: 24, fn: [12, 0], ff: [-6, 0, 'tip'], hn: [14, 6], w: -45, reel: 1, sag: 2 }), { hit: true }], [10, P(st, { hip: [h[0] + 2, h[1] + 1], lean: 12, hn: [9, 9], w: -60, reel: 0.7, sag: 3 })], [6, st]] },
      hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the skull knight of the Ossuary Guard: white plate, a skull on the shield, sword over the shoulder
  { const L = soldier({ livery: 'bone', head: 'greathelm', build: 'knight', metal: PH.bone, wpn: W.sword({ len: 30 }), wpnF: W.shield({ kind: 'kite', R: PH.bone, rim: ENV.iron, device: 'skull', devR: LIVERY.bone.devR }), greave: true, tab: 14, more: plate(PH.bone) });
    const b = L.b, st = { hip: [0, h0(b)], lean: 5, fn: [6, 0], ff: [-6, 0], hn: [3, 10], w: 52, hf: [14, 7], wf: 90, cape: 6 };
    D.skullknight = { look: L, anims: { idle: M.idle(st), walk: M.walk(b, st, { stride: 12, dur: 6 }), attack: M.swing(st, { hold: 10 }),
      block: { frames: [[6, P(st, { hf: [12, 4], lean: 8, hip: [1, st.hip[1] + 2], fn: [8, 0], ff: [-8, 0] })]], loop: true }, hurt: M.hurt(st), death: M.death(b, st) } }; }
  for (const id of ["chainchampion"]) dressMarket(D[id].look, id);
  for (const id of ["knightcaptain","standardbearer","lich"]) ward(D[id].look,id);
  for (const id of ["skullknight"]) dressWharf(D[id].look,id);
  for(const id of ['blackknight','duellistduke']) dressCourt(D[id].look,id);
  return D;
})();
function mid2(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }

// Lords painted on the garrison's plate rig (tools/art/foes/_plate.mjs; one file each, `PLATE.<id> = kind()`) bake
// into this atlas through the garrison's bakeFamily, and their clips are put in this family's form: events are objects
// ({ tell: 1 }, { shake: 1 }...), a missile's point is `rel` (the frame option `rel: [x, y]`), the walk's pace is
// `speed` (root motion `adv` may be used to plant the feet, but is not kept), and there is no `pt`.
export const PLATE = {};
function bakePlated(atlas, meta) {
  if (!Object.keys(PLATE).length) return;
  const r = bakePlate('lo', PLATE, atlas);
  for (const [id, clips] of Object.entries(r.meta.kinds)) {
    const anims = PLATE[id].anims();
    for (const [name, m] of Object.entries(clips)) {
      delete m.pt; delete m.adv; if (!m.speed) delete m.speed;
      anims[name].frames.forEach((fr, i) => { if (fr.rel) (m.rel || (m.rel = {}))[i] = fr.rel; });
    }
    meta.kinds[id] = clips;
  }
}

export function bake() {
  const defs = Object.fromEntries(Object.entries(DEFS).filter(([id]) => !PLATE[id]));
  return bakeFamily('lo', defs, (atlas, meta) => {
    bakePlated(atlas, meta);
    const shots = {};
    // the lich's bolt: a skull in grave-light
    shots.skull = []; for (let i = 0; i < 4; i++) { const L = new Img(30, 22); glow(L, [12, 11], 7 + (i & 1), PH.necro, { min: 1 }); ball(L, [18, 10], 4.4, PH.bone, { min: 1 }); L.rect(17, 10, 2, 2, VOID); L.rect(20, 10, 1, 2, VOID); L.hline(16, 20, 14, PH.bone[2]); L.outline(VOID, { only: (x) => x > 13 }); atlas.add('lo_skull_' + i, L, { ox: 18, oy: 11 }); shots.skull.push('lo_skull_' + i); }
    meta.shots = shots;
  });
}
