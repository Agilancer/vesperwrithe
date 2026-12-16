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
import { bakePlated, unplated } from './_plated.mjs';
import { kind as knightcaptain } from './_knightcaptain.mjs';
import { kind as blackknight } from './_blackknight.mjs';
import { kind as skullknight } from './_skullknight.mjs';
import { kind as chainchampion } from './_chainchampion.mjs';
import { kind as standardbearer } from './_standardbearer.mjs';
import { kind as duellistduke } from './_duellistduke.mjs';

const P = (st, d) => ({ ...st, ...d }), GOLD = ENV.gold;
const h0 = (b, k = 0.96) => -hipH(b, k);

export const DEFS = (() => {
  const D = {};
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
  return D;
})();

// Lords painted on the plate rig: see _plated.mjs
export const PLATE = {};
PLATE.knightcaptain = knightcaptain();
PLATE.blackknight = blackknight();
PLATE.skullknight = skullknight();
PLATE.chainchampion = chainchampion();
PLATE.standardbearer = standardbearer();
PLATE.duellistduke = duellistduke();
export function bake() {
  return bakeFamily('lo', unplated(DEFS, PLATE), (atlas, meta) => {
    bakePlated('lo', PLATE, atlas, meta);
    const shots = {};
    // the lich's bolt: a skull in grave-light
    shots.skull = []; for (let i = 0; i < 4; i++) { const L = new Img(30, 22); glow(L, [12, 11], 7 + (i & 1), PH.necro, { min: 1 }); ball(L, [18, 10], 4.4, PH.bone, { min: 1 }); L.rect(17, 10, 2, 2, VOID); L.rect(20, 10, 1, 2, VOID); L.hline(16, 20, 14, PH.bone[2]); L.outline(VOID, { only: (x) => x > 13 }); atlas.add('lo_skull_' + i, L, { ox: 18, oy: 11 }); shots.skull.push('lo_skull_' + i); }
    meta.shots = shots;
  }, 1536);   // the plate lords are big: a narrower sheet keeps it under 2048 on a side
}
