// What each head of heads.mjs is coloured with: skin, hair, beard, hat, brow, eye. Master ramps only.
import { C } from '../px.mjs';
import { FOLK as F, HERO as H, ARMS as A, ENV as E } from '../palette.mjs';

export const RAVEN = [F.black[1], F.black[2], F.black[3], F.black[4], F.grey[4]];        // black hair with a cold sheen
export const GREY = [E.marble[2], E.marble[3], E.marble[4], E.marble[5], E.marble[6]];   // an old head
const GOLD = E.gold, SILV = A.silver;
export const LOOK = {
  garrick: { skin: H.skin, hair: RAVEN, beard: [F.black[1], F.black[2], F.black[3], F.black[4]], brow: F.black[1], lip: F.black[2] },
  stevie: { skin: H.skin, hair: E.wood.slice(1), brow: E.wood[0], lipN: H.skin[1], lipM: A.crimson[3], eye: [C('#f4f0ff'), F.olive[4]], ink: { g: F.olive[4], b: E.wood[2], t: C('#f2e6d0'), D: C('#2a0d14'), p: H.skin[2], K: A.crimson[3], R: A.crimson[4] } },
  lily: { skin: H.skin, hair: E.wood.slice(1), eye: [C('#f4f0ff'), E.glass[4]], hat: F.indigo, trim: [SILV[3], SILV[2]], veil: [F.indigo[4], F.indigo[5], A.obsidian[4]], brow: E.wood[1] },
  wren: { skin: H.skin, hair: GREY, brow: GREY[1], lip: H.skin[1] },
  zafir: { skin: F.skinD, hair: RAVEN, beard: [F.black[1], F.black[2], F.black[3], F.black[4]], hat: F.teal, trim: [GOLD[4], GOLD[3]], jewel: [E.glassR[4], E.glassR[3]], brow: F.black[0], lip: F.black[2] },
  jamie: { skin: H.skin, hat: E.wood, beard: [E.marble[3], E.marble[4], E.marble[6], E.marble[7]], brow: E.marble[4], lip: E.marble[5] },
  fortunato: { skin: H.skin, hair: RAVEN, beard: [F.black[1], F.black[2], F.black[3], F.black[3]], trim: [GOLD[4], GOLD[3]], brow: F.black[1] },
  malakor: { skin: F.skinP, brow: F.skinP[0], eye: [C('#c2e2ff'), C('#141828')] },
  bram: { skin: H.skin, hair: GREY, brow: GREY[2], nose: H.skin[2] },
  jory: { skin: H.skin, hair: H.hair, beard: [...H.stubble, H.stubble[2]], hat: F.slate, brow: H.hair[1], lip: H.stubble[1] },
  silas: { skin: A.ivory, hair: RAVEN, hat: [F.black[1], F.black[2], F.black[3], F.black[4], F.grey[4]], trim: [A.plum[3], A.plum[2]], brow: F.black[1] },
  dusty: { skin: H.skin, hair: F.blonde.slice(1), brow: F.blonde[2] },
};
