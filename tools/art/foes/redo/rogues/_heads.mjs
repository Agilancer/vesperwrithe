// The four robbers' heads: three are faces on Straker's own skull (../_visage.mjs), level, up and down; the Poacher's hood is drawn here.
import { PAL, INK, Img, GREEN, SKIN, TEAL, RED, HAIR, PAD, key, mk, CREAM } from './_men.mjs';
const { PHOBOS: PH, HERO, FOES_GARRISON: FG, ENV } = PAL;
const FACE = { S: HERO.stubble[1], s: HERO.stubble[2], k: INK, w: HERO.steel[4], y: ENV.moon[2], M: HERO.steel[1], 1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4] };
const LEAF = [...GREEN.slice(1), PAL.FOES_BEASTS.leaf[6]];
import { FOOTPAD as VF, WAYLAYER as VW, HEDGE as VH } from '../_visage.mjs'; const seen = (V) => ({ level: V('level'), up: V('up'), down: V('down'), shut: V('up', 'strain'), out: V('level', 'blink') });
export const FOOTPAD = seen(VF), WAYLAYER = seen(VW), HEDGE = seen(VH);
// ---- the Poacher: a deep hood that comes to a soft point behind; the dark in it, the bridge of a nose, one lit eye
const PO = { k: INK, o: GREEN[0], M: HERO.steel[1], v: PH.black[1], n: SKIN[0], m: HERO.glove[1], y: ENV.gold[5], g: ENV.gold[3], ...key({ abcdef: [LEAF, 0] }) };
export const POACHER = {
  level: mk(`
    .......bccb........
    ....bcddeddcb......
    ..bccddedcbddcb....
    .bcddedcbcddeddcb..
    .cddecbacddeedddcb.
    bcdcbacddedccbbdddb
    cdcbabcddcbaaoabcdb
    dcbabcddcbaooooobcb
    cbaabcdcbaokkkkkkbb
    baabcdcbabokyyykkb.
    aabcddcbaaokkkkkb..
    .abcdcbabbaokkkob..
    .oabcdccbbaaoobcb..
    ..oabbcddccbbbcdc..
    ...ooaabbccddcbb...`, PO, [7, 11]),
  up: mk(`
    .....bcccb.........
    ...bcddeddcbb......
    ..bcddcbcdeeddcb...
    .bcddcbcddeeddddcb.
    .bcdcbacddeddcbbdcb
    bccdcbacddcbaaobbdb
    bcdcbabcdcbaooookbb
    cddcbabcdbaokkkkkob
    cdccabcdcbaokyyykb.
    bdcbabcddbaokkkkob.
    bccbabcdcbaaokkkob.
    .cbbabcddcbaaoobcb.
    .cbbaabcddcbbbbcdc.
    ..aabbcdddccccddc..
    ...oabbccddddcc....
    .....oaabbbaa......`, PO, [8, 12]),
  down: mk(`
    ......bbccb........
    ....bcdddddcb......
    ...bcddeeddddcb....
    ..bcdccdeeddcdcb...
    .bcdcbacddedddddcb.
    .bcbabbcdeeddeeddcb
    bcbaabccddedccddddb
    bccbabcddcbbbbbbdcb
    .bcabbcdcbaaaoooabb
    .abaabcdcbaokkkkkbb
    ..aabcdcbaaokyyykb.
    ...abcdcbbaaokkkkb.
    ...oabcddcbbaooob..
    ....oaabcddcbbbc...
    ......ooaabbcc.....`, PO, [7, 10]),
};

// the same hood with the eye screwed shut (struck), or gone out (lying there): only the eye's own pixels change
const shut = (h, y, x, to = SKIN[0], n = 2) => { const img = Img.from(h.img); for (let i = 0; i < n; i++) img.px(x + i, y, to); return { img, piv: h.piv }; };
POACHER.shut = shut(POACHER.up, 8, 13, PH.black[1], 3); POACHER.out = shut(POACHER.down, 10, 13, PH.black[1], 3);
