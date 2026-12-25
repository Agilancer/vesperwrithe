// The city's four thieves' heads. The Cutpurse's, the Knife-thrower's and the Bravo's are faces on Straker's own skull (../_visage.mjs). What each wears on it is
// his own: the Cutpurse a scarf wound close with its end down his neck, the Knife-thrower a hood that comes to a beak behind,
// the Roof-runner a cowl with nothing in it but a glint, the Bravo his face, and over it the hat.
import { PAL, INK, SKIN, Img, key, mk } from '../rogues/_men.mjs'; import { SNATCHER as VS, KNIFEMAN as VK, BRAVO0 as VB } from '../_visage.mjs';
const { PHOBOS: PH, HERO, FOES_GARRISON: FG, ENV } = PAL;
export const SCARF = PH.plate, MASK = PH.black, MOSS = [PH.forest[0], FG.moss[1], FG.moss[2], FG.moss[3], FG.moss[4], PAL.FOLK.olive[5]], TEAL = HERO.coat, PURPLE = [...PH.violet], HAIR = HERO.hair;
// the same head nodded: its rows slid whole pixels over each other and its columns a pixel or two up or down, k px at the crown
// (k > 0 looks down, k < 0 is thrown back); nothing is resampled, and a pair of eyes stays the pair it was drawn as
export const nod = (g, k, c = k * 0.7) => {
  const m = 4, W = g.img.w + 2 * m, H = g.img.h + 2 * m, a = new Img(W, H), o = new Img(W, H), [px, py] = g.piv;
  for (let y = 0; y < g.img.h; y++) for (let x = 0; x < g.img.w; x++) { const q = g.img.get(x, y); if (q >>> 24) a.px(x + m + Math.round(((py - y) / 14) * k), y + m, q); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = a.get(x, y); if (q >>> 24) o.px(x, y + Math.round(((x - px - m) / 14) * c), q); }
  return { img: o, piv: [px + m, py + m] };
};
// a man's heads: level, down, up, and struck (shut), blinking (wink), gone (out), from one drawing in three states of the eye
const heads = (g, P, piv, eyes, k = 3) => { const L = mk(g, P, piv), S = mk(g, { ...P, ...eyes.shut }, piv), O = mk(g, { ...P, ...eyes.out }, piv); return { level: L, down: nod(L, k), up: nod(L, -k), shut: nod(S, -k), wince: nod(S, k), wink: S, out: O }; };
// and those of a face from ../_visage.mjs
export const seen = (V) => ({ level: V('level'), down: V('down'), up: V('up'), shut: V('up', 'strain'), wince: V('down', 'blink'), wink: V('level', 'blink'), out: V('level', 'blink') });
const FACE = { k: INK, w: HERO.steel[4], y: ENV.moon[2], 1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4] };
export const SNATCHER = seen(VS), KNIFEMAN = seen(VK);
const RO = { ...FACE, ...key({ abcdef: [TEAL, 0], mno: [MASK, 0] }) };
export const ROOF = heads(`
    ......bcddc.....
    ....cdeeeddc....
    ..bcdeedddedcc..
    .bcdddccbcdeedc.
    .bcdccbbbbcddeec
    .bcdcbbaaabbccdc
    bcdcbbannnnaabcb
    bcdcbannmmmmmab.
    bccdcbanmmyyymm.
    .bcdcbaanmmmmmc.
    .bccdcbbacdeedd.
    ..bcdcbcdeeedcc.
    ..bbccbcdddccdc.
    ....bbbbbccccc..`, RO, [6, 11], { shut: { y: MASK[2] }, out: { y: MASK[1] } });
export const BRAVO = seen(VB);
// the hat gone: his hair, combed back and tied
BRAVO.bare = VB('level'); BRAVO.bareShut = VB('up', 'strain'); BRAVO.bareOut = VB('level', 'blink');
const HT = { k: INK, ...key({ abcdef: [PURPLE, 0], qrstu: [PH.blood, 1] }), g: ENV.gold[3], G: ENV.gold[5], o: ENV.gold[2] };
// the hat sits low on his brow and hangs back over his nape. It is stamped 8 px over the root of his neck
const HATG = mk(`
    .......bcddcc.....
    ....bcdeeeeddcc...
    ..bcdeefeeeddcddc.
    .cdeeeeddcccbbccdc
    bcdedddccbbacrrsst
    bcddccbbaqrsstttur
    bcdcbaqrssstttuuts
    abccbaqrrbccdddddc
    .abdcbabcddeeeeddc
    .abcdcb...........
    ..abcb............
    ...ba.............`, HT, [9, 8]);
export const HAT = { level: HATG, down: nod(HATG, 2), up: nod(HATG, -2), shut: nod(HATG, -2), wince: nod(HATG, 2), wink: HATG, out: HATG };
export const hatAt = { down: 2, wince: 2, up: -2, shut: -2 };   // and with his head nodded it goes with the crown of it
