import { dress } from './_gateward.mjs';
import {dressWharf} from './_wharf.mjs';
import { dressMarket } from './_market.mjs';
// The thieves of Phobos (atlas foe_cutpurses; behaviour src/foes/cutpurses.js): the gutter-born of the Rookeries and
// the Cinder Quarter and the Chain Duke's men of Chainmarket (an ochre sash). Snatchers who take his gold and bolt,
// knife-throwers, roof-runners who come down off the tenements feet first, garrotters waiting in doorways, bravos with
// rapier and main-gauche, the fence's bruiser with a cudgel brought down overhead, the Chain Duke's slavers with a
// weighted chain, pitch-pot lobbers in the burnt streets, and dock-hooks on the Wharf.
import { PH, ENV, HERO, Z, W, BUILD, hipH, headPal, bakeFamily, gait, add } from './_phobos.mjs';
import * as M from './_moves.mjs';
import { keepTone } from './_plated.mjs';

const GOLD = ENV.gold;
function thief(o) {
  const b = { ...BUILD[o.build || 'lean'], ...(o.b || {}) };
  return { b, skin: o.skin || HERO.skin, head: o.head || 'hood', headPal: headPal({ cloth: o.hood || PH.rag, mask: o.mask || PH.rag, hair: o.hair || Z.hair.concat([HERO.hair[2]]), skin: o.skin || HERO.skin, metal: o.metal }),
    torso: { R: o.jerkin || PH.leather, i: 2 }, arm: o.sleeve || PH.rag, armI: 2, leg: o.legR || PH.hose, legI: 2, boot: o.boot || PH.leather, bootKind: o.bootKind || 'shoe', bootTop: o.bootTop ?? 0.35,
    belt: PH.leather, buckle: o.buckle ?? ENV.iron[4], sash: o.sash, glove: o.glove, cuff: o.cuff, collar: o.collar, bandolier: o.bandolier,
    skirt: o.skirt, cloak: o.cloak, wpn: o.wpn, wpnF: o.wpnF, smearR: PH.smear, belly: o.belly, over: o.over, sleeve: o.sleeveLen };
}
const stand = (b, o = {}) => ({ hip: [0, -hipH(b, o.bend ?? 0.94)], lean: o.lean ?? 8, fn: [5, 0], ff: [-6, 0], cape: 8, ...o.p });
const run = (b, st, o = {}) => gait(b, { stride: o.stride ?? 20, n: 8, dur: o.dur ?? 3, lift: 6, bob: 1.6, lean: o.lean ?? 16, cape: 30, bend: 0.9,
  pose: (p, i, sw) => ({ ...st, ...p, hn: o.hn ? o.hn(sw) : [sw * 9, 9 - Math.abs(sw) * 4], hf: [-sw * 9, 9 - Math.abs(sw) * 4], hand: 'fist', handF: 'fist' }) });

export const DEFS = (() => {
  const D = {};
  // ---- the snatcher: a quick small thing in a hood: in, a grab at the purse, and away as fast as it came
  { const L = thief({ build: 'small', head: 'hood', hood: PH.rag, mask: PH.ochre, jerkin: PH.rag, sleeve: PH.rag, wpn: W.purse() }), b = L.b;
    const st = stand(b, { lean: 12, p: { hn: [4, 14], hf: [-2, 15] } }), withPurse = { ...st, w: -90 };
    D.snatcher = { look: L, anims: { idle: M.idle(st, { d: 9, d2: 6 }), walk: run(b, st, { stride: 18 }), flee: run(b, withPurse, { stride: 20, hn: (sw) => [sw * 6, 11 - Math.abs(sw) * 3] }),
      attack: { frames: [
        [4, { ...st, hip: [st.hip[0] - 1, st.hip[1] + 2], lean: 18, hn: [2, 10] }],
        [6, { ...st, hip: [st.hip[0] - 2, st.hip[1] + 3], lean: 22, hn: [-3, 8], hand: 'open', fn: [7, 0], ff: [-8, 0] }, { tell: 1 }],
        [3, { ...st, hip: [st.hip[0] + 6, st.hip[1] + 3], lean: 30, fn: [14, 0], ff: [-4, 0, 'tip'], hn: [16, 6], hand: 'open', hf: [-6, 10] }, { hit: [4, -34, 22, 26] }],
        [5, { ...st, hip: [st.hip[0] + 6, st.hip[1] + 3], lean: 26, fn: [14, 0], ff: [-4, 0, 'tip'], hn: [14, 8], hand: 'claw', hf: [-6, 10] }, { hit: [4, -34, 22, 26] }],
        [6, { ...withPurse, hip: [st.hip[0] + 3, st.hip[1] + 2], lean: 6, hn: [6, 10], fn: [9, 0] }],
      ] }, hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the knife-thrower: hooded, a blood-red scarf over the nose, a bandolier of knives, thrown overarm
  { const L = thief({ head: 'hood', hood: PH.rag, mask: PH.blood, jerkin: PH.leather, sleeve: PH.ochre, sash: PH.ochre, bandolier: PH.leather, wpn: W.knife({ len: 15 }) }), b = L.b;
    const st = stand(b, { p: { hn: [5, 11], w: 30, hf: [3, 12] } });
    D.knifeman = { look: L, anims: { idle: M.idle(st), walk: M.walk(b, st, { stride: 14 }), attack: M.throwArm(st, { hold: 12 }), stab: M.thrust({ ...st, hn: [6, 10], w: 6 }, { hold: 7, reach: 0.7 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the roof-runner: masked, light, down off the roofs feet first, a short blade over the shoulder
  { const L = thief({ head: 'hood', hood: PH.rag, mask: PH.rag, jerkin: PH.rag, sleeve: PH.rag, legR: PH.rag, wpn: W.dagger({ len: 15 }), cloak: { R: PH.rag, len: 20, flare: 6 } }), b = L.b;
    const st = stand(b, { lean: 14, bend: 0.86, p: { hn: [6, 10], w: 20, hf: [3, 9], handF: 'open' } }), h = st.hip;
    const crouch = { ...st, hip: [h[0] - 1, h[1] + 9], lean: 30, fn: [7, 0], ff: [-9, 0, 'tip'], hn: [9, 12], hf: [6, 14], cape: 4 };
    const tuck = { ...st, hip: [0, h[1] - 6], lean: 20, fn: [7, -14, 'air'], ff: [-4, -10, 'air'], hn: [10, 2], hf: [8, 4], cape: 50 };
    const drop = { ...st, hip: [0, h[1] - 4], lean: 6, fn: [4, -3, 'tip'], ff: [-2, -1, 'tip'], hn: [-6, -9], w: 140, hf: [8, -6], handF: 'open', cape: -20 };
    D.roofrunner = { look: L, anims: { idle: M.idle(st, { d: 8, d2: 6 }), walk: run(b, st, { stride: 20 }),
      crouch: { frames: [[8, crouch, { tell: 1 }]] }, leap: { frames: [[4, tuck], [4, { ...tuck, lean: 12, fn: [6, -12, 'air'], ff: [-6, -8, 'air'] }]], loop: true },
      drop: { frames: [[4, drop]], loop: true },
      pounce: { frames: [[3, { ...crouch, hn: [14, 4], w: -10, smear: [140, -10] }, { hit: true }], [8, { ...crouch, hn: [14, 6], w: -14 }, { hit: true }], [6, { ...st, hip: [h[0], h[1] + 4] }]] },   // down off the roofs blade first
      attack: M.swing(st, { hold: 7 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the garrotter: waits in a doorway with the wire coiled; it comes up taut between his fists, and he lunges
  { const L = thief({ head: 'hood', hood: PH.ash, mask: PH.ash, jerkin: PH.rag, sleeve: PH.ash, glove: PH.leather, cloak: { R: PH.ash, len: 30 } }), b = L.b;
    const st = stand(b, { lean: 6, p: { hn: [5, 12], hf: [4, 12] } }), h = st.hip;
    const taut = { ...st, hip: [h[0] - 2, h[1] + 1], lean: -2, hn: [6, -2], hf: [9, -4], wire: 2, cape: 4 };
    D.garrotter = { look: L, anims: { idle: M.idle({ ...st, wire: 1 }, { breath: 0.4, d: 16, d2: 12 }), walk: M.walk(b, st, { stride: 12 }),
      attack: { frames: [
        [6, { ...st, hn: [4, 4], hf: [8, 2], wire: 1 }], [14, taut, { tell: 1 }],
        [3, { ...taut, hip: [h[0] + 7, h[1] + 2], lean: 18, fn: [14, 0], ff: [-4, 0, 'tip'], hn: [17, -4], hf: [19, -6], cape: 30 }, { hit: [6, -50, 22, 26] }],
        [7, { ...taut, hip: [h[0] + 8, h[1] + 2], lean: 20, fn: [15, 0], ff: [-3, 0, 'tip'], hn: [16, -2], hf: [14, -5], cape: 24 }, { hit: [6, -50, 22, 26] }],
        [10, { ...st, hip: [h[0] + 3, h[1] + 1], lean: 8, fn: [9, 0], hn: [6, 6], hf: [8, 4], wire: 1 }],
      ] }, hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the bravo: a sellsword with rapier and main-gauche; the long blade thrusts, the dagger parries
  { const L = thief({ build: 'man', head: 'bare', hair: [Z.hair[0], HERO.hair[1], HERO.hair[3]], jerkin: PH.blood.slice(0, 5), sleeve: PH.ochre, sash: PH.ochre, collar: PH.bone, bootKind: 'boot', bootTop: 0.6,
      wpn: W.rapier({ len: 36 }), wpnF: W.dagger({ len: 12, guard: GOLD }), cloak: { R: PH.ochre, len: 18, flare: 3 } }), b = L.b;
    const st = stand(b, { lean: 4, p: { fn: [7, 0], ff: [-7, 0], hn: [9, 6], w: 6, hf: [8, 2], wf: 60 } });
    D.bravo = { look: L, anims: { idle: M.idle(st), walk: M.walk(b, st, { stride: 13 }), attack: M.thrust(st, { hold: 9, reach: 1.3, wHit: 0 }),
      parry: { frames: [[3, { ...st, hf: [13, -4], wf: 80, hn: [3, 8], w: 30 }], [10, { ...st, hf: [14, -6], wf: 84, hn: [2, 8], w: 34, lean: 0 }, { parry: 1 }], [5, st]] },
      hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the fence's bruiser: a big man, a shaven skull, a nail-studded cudgel brought down overhead
  { const L = thief({ build: 'big', head: 'bald', skin: HERO.skin, jerkin: PH.leather, sleeve: PH.leather, sleeveLen: 'short', legR: PH.hose, bootKind: 'boot', bootTop: 0.5, belly: 4,
      wpn: W.club({ len: 26, thick: 5, nails: ENV.iron }) }), b = L.b;
    const st = stand(b, { lean: 6, bend: 0.93, p: { fn: [6, 0], ff: [-7, 0], hn: [7, 12], w: 40, hf: [2, 15] } });
    D.bruiser = { look: L, anims: { idle: M.idle(st, { d: 14, d2: 10 }), walk: M.walk(b, st, { stride: 12, dur: 6 }), attack: M.smash(st, { hold: 14 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the Chain Duke's slaver: a weighted chain, whirled up behind and lashed out ahead
  { const L = thief({ build: 'man', head: 'bare', hair: [Z.hair[0], Z.hair[1], Z.hair[2]], jerkin: PH.leather, sleeve: PH.ochre, sash: PH.ochre, bootKind: 'boot', bootTop: 0.55, glove: PH.leather,
      wpn: W.chain({ len: 34 }) }), b = L.b;
    const st = stand(b, { lean: 5, p: { hn: [6, 12], w: -70, reel: 0.45, sag: 1, hf: [3, 13] } }), h = st.hip;
    D.chainman = { look: L, anims: { idle: M.idle(st), walk: M.walk(b, st, { stride: 13 }),
      attack: { frames: [
        [5, { ...st, hn: [2, -6], w: 120, reel: 0.5, sag: 3 }],
        [6, { ...st, hip: [h[0] - 2, h[1]], lean: -4, hn: [-3, -12], w: 160, reel: 0.6, sag: 6 }, { tell: 1 }],
        [6, { ...st, hip: [h[0] - 2, h[1]], lean: -4, hn: [1, -14], w: 60, reel: 0.6, sag: 6 }, { tell: 1 }],
        [6, { ...st, hip: [h[0] - 2, h[1]], lean: -6, hn: [-3, -12], w: 170, reel: 0.65, sag: 6 }, { tell: 1 }],
        [2, { ...st, hip: [h[0] + 2, h[1] + 1], lean: 8, fn: [10, 0], hn: [10, -8], w: 40, reel: 0.9, sag: 3 }],
        [3, { ...st, hip: [h[0] + 4, h[1] + 2], lean: 14, fn: [11, 0], ff: [-6, 0, 'tip'], hn: [16, 0], w: 2, reel: 1, sag: 0.5, smear: [60, 2] }, { hit: true }],
        [6, { ...st, hip: [h[0] + 4, h[1] + 2], lean: 14, fn: [11, 0], ff: [-6, 0, 'tip'], hn: [15, 3], w: -6, reel: 1, sag: 3 }, { hit: true }],
        [8, { ...st, hip: [h[0] + 2, h[1] + 1], lean: 8, fn: [8, 0], hn: [10, 8], w: -40, reel: 0.7, sag: 4 }],
        [6, st],
      ] }, hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the pitch-pot lobber of the burnt streets: a lit pot swung underhand
  { const L = thief({ head: 'hood', hood: PH.char, mask: PH.ash, jerkin: PH.ash, sleeve: PH.char, legR: PH.rag, wpn: W.pot() }), b = L.b;
    const st = stand(b, { lean: 8, p: { hn: [5, 12], w: -90, hf: [2, 13] } });
    D.pitchlobber = { look: L, anims: { idle: M.idle(st), walk: M.walk(b, st, { stride: 12 }), attack: M.lob(st, { hold: 12 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  // ---- the dock-hook: a bale hook brought over the shoulder
  { const L = thief({ build: 'man', head: 'bare', hair: [Z.hair[0], Z.hair[1], Z.hair[2]], jerkin: PH.forest.slice(0, 5), sleeve: PH.rag, sleeveLen: 'short', legR: PH.rag, bootKind: 'boot', bootTop: 0.5,
      wpn: W.hook() }), b = L.b;
    const st = stand(b, { lean: 6, p: { hn: [6, 11], w: 50, hf: [2, 14] } });
    D.dockhook = { look: L, anims: { idle: M.idle(st), walk: M.walk(b, st, { stride: 13 }), attack: M.swing(st, { hold: 9 }), hurt: M.hurt(st), death: M.death(b, st) } }; }
  for (const id of ["snatcher","bravo","chainman","roofrunner","pitchlobber","bruiser"]) dressMarket(D[id].look, id);
  for (const id of ["garrotter"]) dressWharf(D[id].look,id);
  // every one of them climbs and drops: the small quick ones spring, the bruiser barely leaves the floor
  M.traverse(D, [], { snatcher: { k: 1.25 }, roofrunner: { k: 1.3 }, garrotter: { k: 1.1 }, bruiser: { k: 0.7 } });
  return D;
})();

import { Img } from '../px.mjs';
import { ball, glow } from './_phobos.mjs';
dress(DEFS.knifeman, 'knifeman');

export function bake() {
  return bakeFamily('cp', DEFS, (atlas, meta) => {
    const shots = {};
    // a thrown knife, turning end over end (eight drawings, each its own)
    shots.knife = []; for (let i = 0; i < 8; i++) { const L = new Img(20, 20), a = (i / 8) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)];
      W.knife().draw(L, [10 - u[0] * 3, 10 - u[1] * 3], u); L.outline(Z.dirt[0]); atlas.add('cp_knife_' + i, L, { ox: 10, oy: 10 }); shots.knife.push('cp_knife_' + i); }
    // a pitch pot, its fuse burning
    shots.pot = []; for (let i = 0; i < 4; i++) { const L = new Img(16, 16); ball(L, [8, 9], 3.4, ENV.earth.slice(2), {}); L.hline(7, 9, 5, PH.rag[1]); glow(L, [8 + (i & 1), 3 - (i >> 1)], 2.4, ENV.flame.slice(2)); L.outline(Z.dirt[0], { only: (x, y) => y > 5 }); atlas.add('cp_pot_' + i, L, { ox: 8, oy: 9 }); shots.pot.push('cp_pot_' + i); }
    // burning pitch on the ground
    shots.pitch = []; for (let i = 0; i < 4; i++) { const L = new Img(28, 22); for (let k = 0; k < 4; k++) { const x = 5 + k * 6, hgt = 8 + ((i + k * 3) % 4) * 3; glow(L, [x, 20 - hgt * 0.45], hgt * 0.55, ENV.flame, { sy: 1.6 }); } L.rect(2, 19, 24, 2, PH.char[2]); atlas.add('cp_pitch_' + i, L, { ox: 14, oy: 20 }); shots.pitch.push('cp_pitch_' + i); }
    meta.shots = shots; keepTone(meta);   // new clips do not retone the old frames (_plated.mjs)
  });
}
