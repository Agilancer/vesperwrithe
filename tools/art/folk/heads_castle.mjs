// The faces of those he meets inside the castle (tools/art/castle_people.mjs), pixelled by hand to the rules at the head of
// heads.mjs, and what each is coloured with (look.mjs). Laid into the two tables there, so that makeHead() finds them.
import { C } from '../px.mjs';
import { FOLK as F, HERO as H, ARMS as A, ENV as E } from '../palette.mjs';
import { HEADS } from './heads.mjs';
import { LOOK, RAVEN, GREY } from './look.mjs';

const GOLD = E.gold, SILV = A.silver;
Object.assign(HEADS, {
  // Lord Peregrine Ormolu: hair that has a man of its own to see to it, swept up off the brow and flicked out at the nape, a gilt circlet
  // laid in it, the chin well up
  ormolu: { rise: 3, px: `
    ..........2455...
    ......2445554543.
    ....2455554555554
    ...245543445545555
    ...35543233455444.
    ...355432234454434
    ..23TTtTTTtTTTJT4.
    ..2454324llmrrr4.
    ..3543254lLmweL3.
    ..3543245mmmllLl.
    .245432434mmmlll.
    .354324332smmNMl.
    .35432432.ssmmjl.
    .24543232..smmll.
    2.2454322..smm...
    54.24543.........
    .4524432.........
    ...2332..........`,
    faces: { sad: [9, 7, `
        lmmrr.
        lLswe.` ], shut: [9, 7, `
        llmmm.
        lLsaaL` ] } },
  // Pomfret: bald on top, white whiskers down to the jaw, and one eyebrow that has said all there is to say for forty years
  pomfret: { px: `
    .......smmll.....
    .....asmmmlLLl...
    .....asmmmmlLLl..
    ....34smmmmmlLL..
    ....345mmmmm444..
    ....3454sLmmweL..
    ....2454ssmsllLl.
    .....345asmmmlLLl
    .....2445asmmNM..
    ......244.asmjm..
    .......2..asmml..
    ..........asm....` },
  // Ansgar Pike, surveyor: a flat wide hat, spectacles of iron wire, a moustache he chews when a wall is out of true
  pike: { rise: 2, px: `
    ......BCCCDD.....
    .....BCCCCCDE....
    .....BCCCCCDD....
    .....tTTTTTTT....
    ..AABBBBBCCCCDDD.
    .....122ssmmll...
    .....12smmmrrr...
    .....1liiiqweL...
    .....1slsmmilLl..
    ......1assm3454L.
    .......aas3454M4.
    ........asm3jm44.
    ........asmmml.3.
    .........asm.....` },
  // Bettany Locke: a charcoal hood lined with oxblood, a lock of red hair that will not stay in it, a sharp nose, a sharper grin
  bettany: { rise: 1, px: `
    ......BCCCDD.....
    ..BBCCCCCCCDDE...
    .ABCCCCCCCCCDDE..
    ..ABCCCCooO4454..
    ...BCCCoo34543l..
    ...BCCCoO354rrr..
    ...BCCCoOl44weL..
    ...BBCCosm34llLL.
    ...ABCCoasm3mll..
    ....BCCo.asmmNM..
    ....ABCCo.asmjl..
    .....BBCCoosml...
    ......ABBCCCC....` },
  // Corin Lark, ballad-maker: a broad wine hat cocked over one eye, an ivory plume that starts at the band and goes all the way round
  // the back of him, dark curls to the collar, a moustache and a pointed beard that he keeps for the ladies in the front row
  lark: { rise: 7, dx: 5, px: `
    .......gfFFFf..........
    ....gfFFFFFFFFf........
    ...fFFFfffFFFFFf.......
    ..fFFf..ggfffFFFfDD....
    ..FFf....BCCCgfFFfDDE..
    .fFf....BBCCCCgfFFDDDE.
    .gFf....BBBCCCCgfFDDDD.
    ..fF.BC.tTTTTTTTfFTTTT.
    ..gfBCCCBBBBCCCCCCDDDDD
    ...gBBCCCCCBBBCCCCCCDDDE
    .....ABBBBBBBCCCCCDDD..D
    .......2343ABBBBBrrr.B..
    .....23432343321mmweL...
    ....2343423443321mmllLl.
    ....343.234323321m4443..
    ....23.34321.221asmNM...
    .....2.232.21.aasm4j3...
    .......12......aas4433..
    ................as.343..
    ................sm..3...` },
  // Sir Odo the Imminent: a mail coif, brows like two white moths, and a beard he has had time to grow
  odo: { rise: 1, px: `
    ......CDDC.......
    ....CDDCDDCD.....
    ...CCDDCDDCDD....
    ...DCCDDCCmlL....
    ...CDCCDasm4555..
    ...CCDCCssm4445..
    ...CDCCDlLmmweL..
    ...CCDCCssmmllLl.
    ...CDCCD3444555L.
    ...CCDCD34444NM5.
    ..CDCCDC3444j455.
    ..CCDCCDC23444455
    .CDCCDCCDC234444.
    .........2344445.
    ..........234445.
    ..........23445..
    ..........2344...
    ...........234...
    ...........23....` },
  // Pip Carrow: ten or eleven, ears, freckles, and hair somebody else cut
  pip: { rise: 1, px: `
    .......3444......
    .....34445444....
    ....3444544445...
    ...34445444444...
    ...2344433443l...
    ...2343322ll2rr..
    ...223lL22mmweL..
    ....22slsmmmweLL.
    .....11asmpmpllL.
    .......aasmmmNM..
    ........asmmmjL..
    ........aassmm...
    .........asmm....` },
  // Jory Tallis of the armoury: a quartermaster's flat cap, an ear that sticks out from under it, a nose somebody once met with a gauntlet
  tallis: { px: `
    .....BCCCDD......
    ...BBCCCCCDDDE...
    ...BCCCCCCCCDDDE.
    ...ABBBBBBBBBAAAA
    ....122smmmrrr...
    ....12lLsmmweLL..
    ....12llmsmmlLLl.
    ....112lsssmmlLl.
    ......1assssmNM..
    ......aasssmjml..
    .......aasssmm...
    .......aasmmm....` },
  // Ondine, who sang in the Sanctuary: dark hair parted and drawn back (the plait of it is laid over her shoulder by her painter), a
  // brow that goes up in the middle, a face used to being quiet
  ondine: { px: `
    ......23443......
    ....2344555432...
    ...234555434432..
    ...2345432mmmmr..
    ...2344322lmrrl..
    ...2344312lLmweL.
    ...23443.asssmLl.
    ...23443.asmmlll.
    ...12343.aasmNM..
    ....12343.asmjl..
    .....12343.sml...
    ......1234.sm....` },
  // Harke: a helmet with a nasal and a dent in it, pulled well down; a red beard
  harke: { rise: 1, px: `
    ......BCDE.......
    ....BCCCDDEE.....
    ...BCCCCDDDEE....
    ...BCCBBCDDDE....
    ...tTTTTTTTTTTT..
    ....22aaassrrrTt.
    ....221lLmmmweT..
    ....112slsmmlLTt.
    ....111asmmm3344.
    .....122334443M4.
    .....1123344N444.
    ......11233j444..
    ......1123344433.
    .......11223343..
    ........1122233..` },
  // Nell: fair hair tied back out of the way, a scar through one eyebrow, the look of somebody who has the map
  nell: { px: `
    .......34443.....
    .....3445554432..
    ....344555444443.
    .2334444433mlL...
    234.3444332mrLr..
    34..2343lLmmweL..
    34...232ssmmllLl.
    23....1.asmmmll..
    .32.....aasmmNM..
    .........asmmjl..
    .........aasml...
    .........asmm....` },
});
Object.assign(LOOK, {
  ormolu: { skin: H.skin, hair: F.blonde.slice(1), trim: [GOLD[4], GOLD[3]], jewel: [A.jade[4], A.jade[2]], brow: F.blonde[2] },
  pomfret: { skin: H.skin, hair: [E.marble[3], E.marble[4], E.marble[5], E.marble[6], E.marble[7]], brow: E.marble[6] },
  pike: { skin: H.skin, hair: [E.wood[1], E.wood[2], E.wood[3], A.linen[2], A.linen[3]], hat: F.olive, trim: [H.leather[4], H.leather[2]], brow: E.wood[2], ink: { i: E.iron[3], q: A.silver[3] } },
  bettany: { skin: H.skin, hair: [E.carpet[1], A.copper[1], A.copper[2], A.copper[3], A.copper[4]], hat: [F.black[1], F.black[2], F.black[3], F.black[4], F.grey[3]], brow: A.copper[1], ink: { o: E.carpet[1], O: E.carpet[2] } },
  lark: { skin: H.skin, hair: H.hair, hat: A.crimson, trim: [GOLD[4], GOLD[2]], brow: H.hair[1], lip: H.hair[2], ink: { F: A.ivory[4], f: A.ivory[3], g: A.ivory[2] } },
  odo: { skin: H.skin, hair: [E.marble[4], E.marble[5], E.marble[6], E.marble[7], A.ivory[4]], hat: H.iron, brow: E.marble[7] },
  pip: { skin: H.skin, hair: [E.wood[1], E.wood[2], E.wood[3], E.wood[4], E.wood[5]], brow: E.wood[2], nose: H.skin[1] },
  tallis: { skin: H.skin, hair: GREY, hat: E.wood.slice(1), brow: GREY[1] },
  ondine: { skin: H.skin, hair: RAVEN, brow: F.black[1], trim: [A.linen[4], A.linen[2]] },
  harke: { skin: H.skin, hair: [A.copper[0], A.copper[1], A.copper[2], A.copper[3], A.copper[4]], hat: H.iron, trim: [H.iron[4], H.iron[2]], brow: A.copper[1], lip: A.copper[2] },
  nell: { skin: H.skin, hair: F.blonde.slice(1), brow: F.blonde[1] },
});
void C; void SILV;
