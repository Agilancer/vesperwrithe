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
  ormolu: { fold: -1, rise: 3, px: `
    .......344554....
    .....3455554443..
    ....345544433345.
    ...34454332234453
    ...3445433223445.
    ..23445433223332.
    ..2344543tTTTJT..
    ..234454321mrrr..
    ..344543221lweL..
    ..445432231mllLl.
    ..45432231amllm..
    ..3443234asmNMl..
    ..2344344asmmlL..
    .22344543asmmml..
    2334554.asmms....
    2455443..........
    .23443...........`,
    faces: { sad: [11, 7, `
        mmrr
        sweL` ], shut: [11, 7, `
        mmrr
        saaL` ] } },
  // Pomfret: bald on top, white whiskers down to the jaw, and one eyebrow that has said all there is to say for forty years
  pomfret: { px: `
    ........smmll....
    ......asmmllLl...
    ......asmmmllLL..
    ......2ssmmmmlL..
    ......34smmm233..
    ......34lLsmweL..
    ......34sl4mllLl.
    ......23a345lmm..
    .......a3445NMl..
    .......a23445ml..
    ........assmmml..
    ........asmms....`,
    down: `
    ........smmll....
    ......asmmmllL...
    ......asmmmmlLL..
    ......2ssmmmmlL..
    ......34smmmmmL..
    ......34lLsm233..
    ......34slsmweL..
    ......23a45mllLl.
    .......a3445lmm..
    .......a2344NMl..
    ........a234mml..
    ........asmms....` },
  // Ansgar Pike, surveyor: a flat wide hat, spectacles of iron wire, a moustache he chews when a wall is out of true
  pike: { fold: -1, rise: 2, px: `
    .......CCDDD.....
    ......BCCCDDE....
    ......BCCCCDD....
    ......tTTTTTTT...
    ...ABBBBBCCCCDDD.
    ......1122ssmml..
    ......1223smrrr..
    ......12liiqweL..
    ......11sl2miiLl.
    .......1am2m3454.
    .......asmmm3M4..
    .......asmmmmll..
    ........assmmml..
    ........asmms....`,
    down: `
    ........CCDDD....
    .......BCCCDDE...
    .......BCCCCDD...
    ......tTTTTTTT...
    ...ABBBBBBCCC....
    ......1122BCCCDDD
    ......1223ssmml..
    ......1223smrrr..
    ......12liiqweL..
    ......11slmmiiLl.
    .......1asmm3454.
    .......asmmm3M4..
    .......asmmmmll..
    ........asmms....` },
  // Bettany Locke: a charcoal hood lined with oxblood, a lock of red hair that will not stay in it, a sharp nose, a sharper grin
  bettany: { rise: 1, px: `
    ......BCCCDD.....
    ....BBCCCCCDDD...
    ...BCCCCCCCCDDDE.
    ..ABCCCCCooO454..
    ...BCCCCoO3445l..
    ...BCCCCoO34rrr..
    ...BCCCCoO3lweL..
    ...BCCCCoO3mllLl.
    ...BBCCCoasmllm..
    ...ABCCCoasmNMl..
    ....ABCCoasmmlL..
    ....ABBCCoasml...
    .....ABBCCCCC....` },
  // Corin Lark, ballad-maker: a broad wine hat cocked over one eye, an ivory plume that starts at the band and goes all the way round
  // the back of him, dark curls to the collar, a moustache and a pointed beard that he keeps for the ladies in the front row
  lark: { fold: -2, rise: 7, dx: 5, px: `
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
    ......2343234321mrrr....
    .....23443223431lweL....
    .....34432334321mllLl...
    .....343.2344321m3454...
    .....23.23443.asmNMl....
    ......23.2343asmm344....
    .......2.232.assm344....
    .............asmm243....
    ..................3.....` },
  // Sir Odo the Imminent: a mail coif, brows like two white moths, and a beard he has had time to grow
  odo: { fold: 0, rise: 1, px: `
    ......CDDEE......
    ....CCDDDEEDD....
    ...BCDCDDEDDED...
    ...CBDCDDCDEEmL..
    ...BCCDCDDEmmlL..
    ...CBDCCDDE4555..
    ...BCCDBCDDlweL..
    ...CBDCCDCDmllLl.
    ...BCCDBC2344554.
    ..BCBDCC2344NM55.
    ..CBCCDB23445555.
    .BCCDBC.123445554
    .........12344554
    .........12344553
    ..........123454.
    ..........12344..
    ...........1234..
    ...........123...
    ............12...` },
  // Pip Carrow: ten or eleven, ears, freckles, and hair somebody else cut
  pip: { rise: 1, px: `
    .......3444......
    .....23444544....
    ....2344555444...
    ....23444444443..
    ....2334433334l..
    ....2233lLmmrrr..
    ....1222lLmlweL..
    .....122slsmllLl.
    .......aasmplpm..
    .......asmmmNMl..
    ........asmmmlL..
    .........assmml..
    .........asmm....` },
  // Jory Tallis of the armoury: a quartermaster's flat cap, an ear that sticks out from under it, a nose somebody once met with a gauntlet
  tallis: { fold: -1, px: `
    .....BCCCDDD.....
    ....BCCCCCDDDE...
    ....BBCCCCCCDDDE.
    ....ABBBBBBBBAAAA
    ......1223smrrr..
    ......12lL2lweLl.
    ......12sl2mllLl.
    .......1as2mlmm..
    .......asmsmNMl..
    .......assmmmll..
    ........assmmml..
    ........asmms....`,
    down: `
    .......CCDDD.....
    .....BCCCCCDDD...
    ....BCCCCCCCDDDE.
    ....ABBBBBCCDDDDE
    ......12BBBBAAAAA
    ......1223smrrr..
    ......12lLsmweLl.
    ......12slmmllLl.
    .......1ammmlmm..
    .......asmsmNMl..
    .......assmmmll..
    ........asmms....` },
  // Ondine, who sang in the Sanctuary: dark hair parted and drawn back (the plait of it is laid over her shoulder by her painter), a
  // brow that goes up in the middle, a face used to being quiet
  ondine: { px: `
    .......23443.....
    .....2344554432..
    ....234554433mL..
    ....2345433smlL..
    ....2344332lmrr..
    ....2343lLmlweL..
    ....2343slsmllLl.
    ....2343asmmllm..
    ....2343asmmNMl..
    ....1343.asmmll..
    ....12343.asmm...
    .....1234asmm....` },
  // Harke: a helmet with a nasal and a dent in it, pulled well down; a red beard
  harke: { fold: -1, rise: 1, px: `
    .......BCDD......
    .....BCCDDDE.....
    ....BCCCCDDDE....
    ....BCBBCCDDDE...
    ....tTTTTTTTTTTT.
    ......1223smrrrT.
    ......12lL2lweLT.
    ......12sl3mllLT.
    ......11a233445t.
    .......12334NM44.
    .......122334454.
    .......1122334443
    ........112233444
    ........11223344.
    .........1122334.` },
  // Nell: fair hair tied back out of the way, a scar through one eyebrow, the look of somebody who has the map
  nell: { px: `
    .......23444.....
    .....2344555443..
    .23.234455443mL..
    .344t2344332slL..
    2344..233322srr..
    234...22lLmlweL..
    23....12slsmllLl.
    23......asmmllm..
    .2......asmmNMl..
    ........asmmmll..
    .........asmmm...
    .........asmm....` },
});
Object.assign(LOOK, {
  ormolu: { skin: H.skin, lipN: H.skin[1], hair: F.blonde.slice(1), trim: [GOLD[4], GOLD[3]], jewel: [A.jade[4], A.jade[2]], brow: F.blonde[2] },
  pomfret: { skin: H.skin, lipN: H.skin[1], hair: [E.marble[3], E.marble[4], E.marble[5], E.marble[6], E.marble[7]], brow: E.marble[6] },
  pike: { skin: H.skin, lipN: H.skin[1], hair: [E.wood[1], E.wood[2], E.wood[3], A.linen[2], A.linen[3]], hat: F.olive, trim: [H.leather[4], H.leather[2]], brow: E.wood[2], ink: { i: E.iron[3], q: A.silver[3] } },
  bettany: { skin: H.skin, lipN: H.skin[1], hair: [E.carpet[1], A.copper[1], A.copper[2], A.copper[3], A.copper[4]], hat: [F.black[1], F.black[2], F.black[3], F.black[4], F.grey[3]], brow: A.copper[1], ink: { o: E.carpet[1], O: E.carpet[2] } },
  lark: { skin: H.skin, lipN: H.skin[1], hair: H.hair, hat: A.crimson, trim: [GOLD[4], GOLD[2]], brow: H.hair[1], lip: H.hair[2], ink: { F: A.ivory[4], f: A.ivory[3], g: A.ivory[2] } },
  odo: { skin: H.skin, hair: [E.marble[4], E.marble[5], E.marble[6], E.marble[7], A.ivory[4]], hat: H.iron, brow: E.marble[7] },
  pip: { skin: H.skin, lipN: H.skin[1], hair: [E.wood[1], E.wood[2], E.wood[3], E.wood[4], E.wood[5]], brow: E.wood[3], nose: H.skin[1] },
  tallis: { skin: H.skin, lipN: H.skin[1], hair: GREY, hat: E.wood.slice(1), brow: GREY[1] },
  ondine: { skin: H.skin, lipN: H.skin[1], hair: RAVEN, brow: F.black[1], trim: [A.linen[4], A.linen[2]] },
  harke: { skin: H.skin, hair: [A.copper[0], A.copper[1], A.copper[2], A.copper[3], A.copper[4]], hat: H.iron, trim: [H.iron[4], H.iron[2]], brow: A.copper[1], lip: A.copper[2] },
  nell: { skin: H.skin, lipN: H.skin[1], hair: F.blonde.slice(1), trim: [A.crimson[3], A.crimson[2]], brow: F.blonde[0] },
});
void C; void SILV;
