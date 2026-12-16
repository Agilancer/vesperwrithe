import {dressCourt} from './_court.mjs';
import {ward} from './_ward.mjs';
// The great of Phobos (atlas foe_lords; behaviour src/foes/lords.js): knight-captains of Velscour's blood-red host in
// full plate with the two-handed sword, the duellist duke of the Duke's Row with rapier and dagger, the standard-bearer
// of General Varkoth's Iron Ward (grey and gold) who plants the standard and rallies the Ward round it, a lich in robes
// and rot who floats above the ground, the black knight with a great axe, the Chain Duke's champion with ball and
// chain, and the skull knights of the Ossuary Guard in white plate.
import { PH, ENV, Z, W, hipH, headPal, bakeFamily, add, ball, glow, R, VOID } from './_phobos.mjs';
import { soldier } from './soldiery.mjs';
import * as M from './_moves.mjs';
import { Img } from '../px.mjs';
import { bakeFamily as bakePlate } from './_garrison.mjs';
import { kind as knightcaptain } from './_knightcaptain.mjs';
import { kind as blackknight } from './_blackknight.mjs';
import { kind as skullknight } from './_skullknight.mjs';
import { kind as chainchampion } from './_chainchampion.mjs';
import { kind as standardbearer } from './_standardbearer.mjs';

const P = (st, d) => ({ ...st, ...d }), GOLD = ENV.gold;
const h0 = (b, k = 0.96) => -hipH(b, k);

export const DEFS = (() => {
  const D = {};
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
  for (const id of ["lich"]) ward(D[id].look,id);
  for(const id of ['duellistduke']) dressCourt(D[id].look,id);
  return D;
})();

// Lords painted on the garrison's plate rig (tools/art/foes/_plate.mjs; one file each, `PLATE.<id> = kind()`) bake
// into this atlas through the garrison's bakeFamily, and their clips are put in this family's form: events are objects
// ({ tell: 1 }, { shake: 1 }...), a missile's point is `rel` (the frame option `rel: [x, y]`), the walk's pace is
// `speed` (root motion `adv` may be used to plant the feet, but is not kept), and there is no `pt`.
export const PLATE = {};
PLATE.knightcaptain = knightcaptain();
PLATE.blackknight = blackknight();
PLATE.skullknight = skullknight();
PLATE.chainchampion = chainchampion();
PLATE.standardbearer = standardbearer();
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
  }, 1536);   // the plate lords are big: a narrower sheet keeps it under 2048 on a side
}
