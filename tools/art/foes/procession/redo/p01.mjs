// The Coffin Stag (Black Procession 1, Gallowswood). A great black hart half gone to bone: a bare skull, bare cannon
// bones under ragged hide, a flank fallen in on ribs with a soul-light behind them, a crimson pall over its back, and
// a rack grown like two hands round the coffin it bears, corpse-candles burning on the tines. Faces right, feet on
// y = 0. Painted on the redo stage (_stage.mjs) with the forge; nothing is turned or scaled as a bitmap.
import { stage, joint, sculpt, trim, rivets, engrave, drape, chain, smear, arc, lathe, angOf, ikp, add, dir, at, mix, dim, lift, key, grid, R, sin, cos, abs, min, max, INK, PAL, hash } from './_stage.mjs';

const { FOES_BEASTS: Z, FOES_DEAD: D, ENV, HERO, PHOBOS } = PAL;
const HIDE = Z.crow, MANE = Z.wolf, BONE = D.bone, HORN = D.boneOld, WOOD = ENV.wood, IRON = ENV.iron, GOLD = ENV.gold, PALL = ENV.carpet, SOUL = D.soul, WAX = ENV.wax, FIRE = ENV.flame;
const SMEAR = [SOUL[2], SOUL[3], SOUL[4], SOUL[5]];

// what the clips are made of beside the roster's three: the corpse-candles, the hearse (a long trampling charge) and
// the bow (antlers and coffin lowered as a ward)
export const plan = {
  classes: { wake: 'chant', hearse: 'sweep' },
  distances: { hearse: 86 },
  clips(make) { make('bow', 9, [3, 3, 4, 6, 6, 6, 4, 3, 3], (j) => ({ guard: [0.3, 0.75, 1, 1, 1, 1, 0.7, 0.35, 0][j] })); },
};

// the walk: a planted hoof goes back one stride a key (the root goes on one), then is carried forward in three
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3];

export function draw(k, f) {
  const st = stage(k, f), { P } = st;
  const { name, j, a, bob, load: u, fire: v, hurt: h, dodge: e, death: d } = f, g = f.guard || 0;
  const charge = name === 'antler', slam = name === 'bier', grab = name === 'clutch', wake = name === 'wake', rush = name === 'hearse';
  const br = f.walk ? 0 : R(bob * 0.8);
  // ---- the trunk: hip and shoulder
  let hip = [-22, -50 + (f.walk ? R(bob * 0.9) : 0)], sh = [16, -54 + br - (f.walk ? R(bob * 0.9) : 0)];
  st.part((L) => { st.form(L, [at(hip, -9, -4), at(hip, 0, -8), at(sh, -2, -9), at(sh, 9, -4), at(sh, 11, 5), at(sh, 6, 15), at(sh, -4, 18), at(hip, 12, 9), at(hip, 2, 11), at(hip, -9, 6)], HIDE, { bevel: 6, base: 0.42, contrast: 0.5, dome: 0.2 }); });
  for (const [hipJ, foot, front] of [[at(hip, -2, 4), [-26, 0], false], [at(sh, -2, 8), [18, 0], true]]) {
    const fet = at(foot, front ? -2 : -3, -5), kn = ikp(hipJ, fet, front ? 16 : 19, front ? 18 : 20, front ? -1 : 1).mid;
    st.part((L) => { st.limb(L, hipJ, kn, front ? 5 : 7, 3, HIDE); st.limb(L, kn, fet, 2.4, 1.8, BONE, { belly: 0, bevel: 1.4 }); st.limb(L, fet, foot, 2.2, 2.6, HORN, { belly: 0, bevel: 1.2 }); }, { sep: HIDE[0] });
  }
  return st.done({ body: [hip[0] - 9, sh[1] - 10, sh[0] - hip[0] + 20, -(sh[1] - 10)] });
}
