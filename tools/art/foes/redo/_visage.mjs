// The faces of the ordinary folk among the foes, all on Lord Straker's skull: the owner's word, 25 December 2026 ("make sure they're built the same way").
// Each is a drawing in the grid of tools/art/folk/heads.mjs (its header has the letters): ten to twelve columns of head, the brow on row 4 (`rise` more for what
// stands over it), the white of the eye at column 12 of the row under it, the nose's tip on the next, the mouth two below that, the neck's middle under column 10.
//   visage(id, entry, look) -> (hold, face) -> { img, g, piv, pivot }   hold: level down up;  face: n blink talk wide smile grin laugh strain squint
// piv is the middle of the neck where it goes into the collar. A painter stamps it there and draws nothing else of the head.
import { HEADS, makeHead } from '../../folk/heads.mjs'; import { C, Img } from '../../px.mjs'; import * as PAL from '../../palette.mjs';
const pack = (q) => ((q.im.face = true), { img: q.im, g: q.im, piv: [q.px, q.py], pivot: [q.px, q.py] });
export const visage = (id, entry, look) => {
  const r = entry.px.split('\n').map((s) => s.trim()).filter(Boolean), b = 4 + (entry.rise || 0), dx = entry.dx || 0;
  if (!/r/.test((r[b] || '')[12 + dx] || '') || !/[wV]/.test(r[b + 1][12 + dx])) throw new Error(`visage ${id}: brow or eye off its column: "${r[b]}" "${r[b + 1]}"`);
  HEADS['v_' + id] = { ...entry, px: entry.px }; const H = makeHead('v_' + id, look); return (hold = 'level', f = 'n') => pack(H[hold][f] || H[hold].n);
};
// a head on its back (d -1: the face to the vault) or face down (d 1), turned by a quarter, pixel for pixel
export const lying = (h, d = -1) => { const { img: s, piv: [px, py] } = h, o = new Img(s.h, s.w); for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { const q = s.get(x, y); if (q >>> 24) o.px(d < 0 ? y : s.h - 1 - y, d < 0 ? s.w - 1 - x : x, q); } const p = d < 0 ? [py, s.w - 1 - px] : [s.h - 1 - py, px]; return { img: o, g: o, piv: p, pivot: p }; };
// the white of the eye and its pupil are a pixel each: a painter's `keep` must spare them, or its clean-up takes them for dirt
export const W0 = C('#f4f0ff'); const P0 = C('#1b1024'); export const eyes = (v) => v === W0 || v === P0;
const { HERO, PHOBOS: PH, FOLK, ENV, FOES_GARRISON: FG } = PAL, SK = HERO.skin, HR = HERO.hair;
export const LOOKS = { SK, tan: FOLK.skinT || SK, dark: FOLK.skinD.slice(1) };
const eye = { brow: HR[0], lip: SK[1] };
// ---- the city's thieves
const plate = PH.plate.slice(1, 6), black = [PH.black[1], PH.black[2], PH.black[3], PH.black[4]], moss = [FG.moss[1], FG.moss[2], FG.moss[3], FG.moss[4], FOLK.olive[5]], red4 = [PH.blood[1], PH.blood[2], PH.blood[3], PH.blood[4]];
export const SNATCHER = visage('snatcher', { rise: 1, px: `
  .......BCDDC.....
  .....BCDEEDDCB...
  ....BCDEEDCBBCDC.
  ...BCDEDCBBCDDDDC
  ...BCDDCBCDDDCCCB
  ...BCDCBCBmmrrrr.
  ...BCDCBAsmmweL..
  ...BCDCBAUuvvvVv.
  ...ABCCBUuvvvVVv.
  ....BCDBUuuvvvv..
  ....BCDCBUuuvv...
  ....ABCDCBUuv....
  .....ABCCB.......` }, { skin: SK, hat: plate, beard: black, ...eye });
export const KNIFEMAN = visage('knifeman', { rise: 1, px: `
  .......BCCDC.....
  .....BCDEEDDCB...
  ..BCCDEEDCCBCDC..
  .BCDDDCBABCDEEDC.
  ..ABCBABCDEEDDDCB
  ...BCBABCBmmrrrr.
  ...BCBABAsmmweL..
  ...BCCBABUuvvvVv.
  ...ABCBAUuvvVVVv.
  ....BCBAUuuvvvv..
  ....ABCBUUuuvv...
  .....ABB.aUuv....
  .........asm.....` }, { skin: SK, hat: moss, beard: red4, ...eye });
const bravoFace = `
  ...12333321mrrrr.
  ...12321lLmmweL..
  ...1221.slmmllLl.
  ....121.asmVVvl..
  ....112.assNMvV..
  ...11...aassmv...
  ...1.....asuVv...
  ..........suv....`;
export const BRAVO0 = visage('bravo', { px: `
  .......2333......
  .....23444432....
  ....2344444332...
  ....23443321mml..${bravoFace}` }, { skin: SK, hair: HR, beard: [HR[0], HR[1], HR[2], HR[2]], ...eye });
const LO = [HR[0], HR[1], HR[2], HR[3], HR[4]], BD = [HR[0], HR[1], HR[2], HR[3]], G = ENV.gold;
export const CHAIN = visage('chainman', { rise: 2, fold: -2, px: `
  ....TJ...........
  ...tJTt344.......
  ....t2344433.....
  ....234554443ll..
  ....23444433mlLL.
  ....1233321mmmlL.
  ....112221mmrrrr.
  ....11slL1mmweL..
  .....1asl1mmllLl.
  .....1UuuvVVVvll.
  .....1UuuvvvvNMv.
  ......UuuvvJvvVv.
  ......UUuuvvJuv..
  .......UUuvvvv...
  ........UUuvv....
  .........UUu.....` }, { skin: SK, hair: LO, beard: BD, trim: [G[3], G[2]], jewel: [G[4], G[5]], ...eye });
// ---- the robbers of the Barbican's back ways
const leaf = [PH.forest[1] || FG.moss[1], FG.moss[2], PAL.FOES_BEASTS.leaf[3], PAL.FOES_BEASTS.leaf[4], PAL.FOES_BEASTS.leaf[5]], teal = HERO.coat.slice(1, 6), rust = PH.blood.slice(1, 6);
export const FOOTPAD = visage('footpad', { rise: 0, px: `
  ......BCDDCB.....
  ....BCDEEDDDCB...
  ...BCDEDCBCDDDC..
  ...BCDCBCDDDCCCB.
  ..ABCCBCBBmmrrrr.
  ..BBCDCBAsmmweL..
  .BCABCBAsmmlllLl.
  ..BA.BCBUuvvvVv..
  .....ABUuvvvvVv..
  ......BUuuvvvv...
  .......UUuuvv....
  ........asmm.....` }, { skin: SK, hat: leaf, beard: [FG.moss[1], FG.moss[2], FG.moss[3], FG.moss[4]], ...eye });
export const WAYLAYER = visage('waylayer', { px: `
  .....DE4334......
  ...CDE34454433...
  ..BCD3454443443..
  ..BCD344332l33...
  ..BCD23321mmrrrr.
  ..BCD12lLmmmweL..
  ..BCC11slmmmllLLl
  ..ABCD.1asmmmlll.
  ...BCD.aasmNMml..
  ...BCDC.aassmll..
  ....BCD..aassm...
  ....ABC..asmm....` }, { skin: SK, hair: HR, hat: teal, ...eye });
export const HEDGE = visage('hedge', { rise: 1, px: `
  .......BCDDC.....
  ....BCDEEDDDCB...
  ...BCDEDDDDCDDC..
  ...ABCDDCCCCCCCB.
  ...TTTTTTTTTTTTT.
  ....233s1mmmrrrr.
  ....22lLsmmmweL..
  ....12slsmmmllLl.
  .....1.aUmmmuvl..
  .......aUumNMuv..
  .......aUuuujv...
  ........aUuuu....
  ........asmm.....` }, { skin: SK, hair: HR, hat: rust, trim: [PH.blood[4], PH.blood[3]], beard: HERO.stubble ? [HERO.stubble[0], HERO.stubble[1], HERO.stubble[2], HERO.stubble[2]] : BD, ...eye });
