// The four robbers' heads, pixelled by hand: a level one each and the tilts they are seen at. A skull is 10 to 11 px wide
// and 12 high (Straker's); the cloth on it adds a pixel, not a second head.
import { PAL, INK, Img, GREEN, SKIN, TEAL, RED, HAIR, PAD, key, mk, CREAM } from './_men.mjs';
const { PHOBOS: PH, HERO, FOES_GARRISON: FG, ENV } = PAL;
const FACE = { S: HERO.stubble[1], s: HERO.stubble[2], k: INK, w: HERO.steel[4], y: ENV.moon[2], M: HERO.steel[1], 1: SKIN[0], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4] };
const LEAF = [...GREEN.slice(1), PAL.FOES_BEASTS.leaf[6]];
// ---- the Footpad: cloth wound round the skull and again over the nose and mouth, knotted behind; a strip of face
const FP = { ...FACE, 6: FG.moss[1], 7: FG.moss[2], 8: FG.moss[4], ...key({ abcdef: [LEAF, 0] }) };
export const FOOTPAD = {
  level: mk(`
    ...bcddc....
    .bcddedcdc..
    Mccdedcbcde.
    Mcbbbabcddd.
    Mbbcddcbabbb
    Mbcdecb1kkkk
    Mbcd23443yyk
    abcba2233344
    aabccbbaa12.
    .bacc88edcd.
    .aba7788ddb.
    ..a.67778cb.
    ....a6677b..
    .....aaab...`, FP, [5, 11]),
  up: mk(`
    ...cddcc....
    .bcdefedcd..
    bcdeddcbbdd.
    ccbbbabcdddb
    bbcdddcbabbb
    bcdedcbakkkk
    bcddcba4wk5.
    abba1344k455
    aab123445...
    .bccdba345..
    b.bcdedcb4..
    aababcddcbc.
    .a.abcccdc..
    ....abbbb...
    .....aabb...`, FP, [5, 12]),
  down: mk(`
    ....bccddc....
    ..bcdddeddc...
    .Mcddcdccbcd..
    .Mbccbbacbcdd.
    .Mbcddcbbcddd.
    .Mbcdedcbabbb.
    ..abcdcb1kkkk.
    ..bcba2443yyk.
    .aabbcc23344..
    .bacc88aa12...
    .abac778edcd..
    ..a.a6778ddb..
    .....a6677cb..
    ......aab.b...`, FP, [4, 11]),
};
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
// ---- the Waylayer: a cap-hood pushed back off a thatch of brown hair; a long nose, a sly eye, the corner of a grin
const HA = [HAIR[1], HAIR[2], HAIR[3], HAIR[4], PAL.ENV.wood[5]];
const WA = { ...FACE, ...key({ tuvxz: [TEAL, 1], hijl: [HA, 0] }), r: PH.blood[2], e: SKIN[1] };
export const WAYLAYER = {
  level: mk(`
    ....uvxxv......
    ..uvxxvvihi....
    .Mvxxvhihjiij..
    .Mvxvhhijhihii.
    Muvvhihhihhihi.
    Muvvhihhihhijh.
    Muvhihhi44444..
    .tuhh1222hh33..
    .tuvh133232h3..
    .tuvh23331yk44.
    .tuvh1223322444
    ..tuvh2k3333221
    ..tuvh2211112..
    ...tuv12223344.
    ....tuv1233344.
    .....tuv11122..`, WA, [5, 13]),
  up: mk(`
    ....uvvxvh.....
    ..uvvxxvhiji...
    .Mvxxvhhijihi..
    .Mvxvhhjiihhii.
    Muvvhihhiihh44.
    Muvvhihhih4444.
    .tuvhihh43hhh4.
    .tuvhh23h32334.
    .tuvh1333yk3444
    .tuvh1333332444
    ..tuvh12332122.
    ..tuvh12k1111..
    ...tuvh122332..
    ....tuvh1kk234.
    .....tuvv12344.
    ......ttuu122..`, WA, [6, 14]),
  down: mk(`
    ....uvxxv......
    ..uvxxxvvvi....
    .uvxxvvhiihji..
    Muvxvhhihjiihi.
    Muvvhihhihhiji.
    .tuvhihhhihhhii
    .tuvhhihhihhhh.
    .tuvh1223hhh43.
    .tuvh1223323h4.
    ..tuvh2333yk3..
    ..tuvh12233344.
    ..tuvh2k333344.
    ...tuv1111222..
    ...tuv1223344..
    ....ttv12223...
    ......tt11.....`, WA, [4, 13]),
};
// ---- the Hedge-Knife: a face all edges under the rolled brim of his red cap (the cap's fall is cloth, drawn apart)
const HK = { ...FACE, ...key({ ABCDEF: [PAL.FOES_GARRISON.ash, 0] }), e: SKIN[1], ...key({ qrstTU: [RED, 0] }), h: HAIR[1], i: HAIR[2] };
export const HEDGE = {
  level: mk(`
    ....qrsstsr....
    ..qrssTTtssr...
    .qrsTUTTtsrrs..
    .qsTTTtssrrqsr.
    .rsTtssrssrrrs.
    .qrsrrqrrrqqrr.
    .qh1122kk3321k.
    .qh233444kkk...
    .hh23344kyyk...
    .hh2234432244..
    .ABC234432134..
    ABCD1223k3111..
    ABDEC2233kkk1..
    ABCDDC233443...
    .ABCDDC233.....`, HK, [5, 13]),
  up: mk(`
    .....qrsst......
    ...qrsTTtsrr....
    ..qrTUTtssrsr...
    .qrsTTtsrrsrr...
    .qsTtssrqrrr1...
    .rsttsrrqr233k..
    .qrsrrqh2333k...
    ..qqrh1233kkk...
    ..qhh2334kyyk...
    ..qhh233443244..
    ...hh223443314..
    ...hABC22331kk..
    ...ABCDC2233k2..
    ...ABDEDC2334...
    ...ABCDDDC33....
    ....ABCCC.......`, HK, [7, 13]),
  down: mk(`
    .....qrsssr....
    ...qrssTTtssr..
    ..qrsTUTTtsrrs.
    ..qrsTTtssrrqsr
    ..qrsssrssrrrsr
    ..qhrrqqrrrsrr.
    ..qh112kkrqqrr.
    ..hh23344kk32r.
    ..hi2344kkkkk..
    .ABC2334kyyk...
    ABCD122343324..
    ABDEC12233344..
    ABCDDC12k1122..
    .ABCDDC2kk11...
    ..BCDDC2333....
    ....CC.........`, HK, [5, 13]),
};

// the same faces with the eyes screwed shut (struck), or gone out (lying there): only the eye's own pixels change
const shut = (h, y, x, to = SKIN[0], n = 2) => { const img = Img.from(h.img); for (let i = 0; i < n; i++) img.px(x + i, y, to); return { img, piv: h.piv }; };
FOOTPAD.shut = shut(FOOTPAD.up, 6, 7, INK, 3); FOOTPAD.out = shut(FOOTPAD.level, 6, 8, SKIN[1], 3);
WAYLAYER.shut = shut(WAYLAYER.up, 8, 9, INK); WAYLAYER.out = shut(WAYLAYER.level, 9, 10, SKIN[0]);
HEDGE.shut = shut(HEDGE.up, 8, 10, INK); HEDGE.out = shut(HEDGE.level, 8, 9, SKIN[0]);
POACHER.shut = shut(POACHER.up, 8, 13, PH.black[1], 3); POACHER.out = shut(POACHER.down, 10, 13, PH.black[1], 3);
