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
  ormolu: { fold: -1, jaw: 9, rise: 3, px: `
    .......344554....
    .....3455554443..
    ....345544433345.
    ...3445433223445.
    ...3445433223445.
    ..23445433223332.
    ..2344543tTTTJT..
    ..234454321mrrr..
    ..344543221lweL..
    ..344432231mllLl.
    ...4543223amllm..
    ...443223asmNMl..
    ...344321asmmlL..
    ..3444321asmmml..
    .345432.asmms....
    .2443............`,
    faces: { sad: [11, 7, `
        mmrr
        rseL
        ....
        ....
        mmMl
        malL` ], sadtalk: [11, 7, `
        mmrr
        rseL
        ....
        ....
        ma#l
        mmlL` ], sadwide: [11, 7, `
        mmrr
        rseL
        ....
        ....
        m##l
        ma#L` ], fond: [11, 7, `
        mmrr
        rseL
        ....
        a...
        maal
        mmlL` ], shut: [11, 7, `
        mmrr
        saaL
        ....
        a...
        maal
        mmlL` ], laugh: [10, 10, `
        .....
        .a**l
        .m##l
        .m##L
        ..sm.` ] } },
  // Pomfret: bald on top, white whiskers down to the jaw, and one eyebrow that has said all there is to say for forty years
  pomfret: { jaw: 8, px: `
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
  pike: { fold: -1, jaw: 9, rise: 2, px: `
    .......CCDDD.....
    ......BCCCDDE....
    ......BCCCCDD....
    ......tTTTTTTT...
    ...ABBBBBCCCCDDD.
    ......1122ssmml..
    ......1223smrrr..
    ......12liiiweq..
    ......11sl2miiLl.
    .......1am24555..
    .......asmm4NMl..
    .......asmmmmll..
    ........assmmml..
    ........asmms....`,
    down: `
    ........CCDDD....
    .......BCCCDDE...
    .......BCCCCDD...
    ......tTTTTTTT...
    ...ABBBBBBCCCCD..
    ......1122BCCCDDD
    ......1223ssmml..
    ......1223smrrr..
    ......12liiiweq..
    ......11slmmiiLl.
    .......1asm4555..
    .......asmm4NMl..
    .......asmmmmll..
    ........asmms....` },
  // Bettany Locke: a charcoal hood lined with oxblood, a lock of red hair that will not stay in it, a sharp nose, a sharper grin
  bettany: { jaw: 9, rise: 1, px: `
    ......BCCCDD.....
    ....BBCCCCCDDD...
    ..BBCCCCCCCCDDD..
    .ABBCCCCCooO454..
    ..ABCCCCoO3445l..
    ...BCCCCoO34rrr..
    ...BCCCCoO3lweL..
    ...BCCCCoO3mllLl.
    ...BBCCCoasmllm..
    ....BBCCoasmNMl..
    ....ABCCoasmmml..
    .....ABBCoasmm...
    ......ABBCCCC....` },
  // Corin Lark, ballad-maker: a broad wine hat cocked over one eye, an ivory plume that starts at the band and goes all the way round
  // the back of him, dark curls to the collar, a moustache and a pointed beard that he keeps for the ladies in the front row
  lark: { jaw: 13, plumb: 1, rise: 7, dx: 5, px: `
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
    .....ABBBBBBBCCCCCDDD...
    ......234323421mmrrr....
    .....2344322341mlweL....
    .....3443233421mmllLl...
    .....343223432asm3454...
    .....23.234431asmNMl....
    ......23.2343asmm345....
    .......2.232.assm234....
    .............asmm.34....
    ...................3....` },
  // Sir Odo the Imminent: a mail coif, brows like two white moths, and a beard he has had time to grow
  odo: { jaw: 8, plumb: 1, rise: 1, px: `
    ......CDDEE......
    ....CCDDDEEDD....
    ...BCCDDDDDEED...
    ...BBCCCDDDEEmL..
    ...BCCBCCDEmmlL..
    ...BBCCBCDE4rrr..
    ...BCCBCCDElweL..
    ...BBCCBCCDmllLl.
    ...BCCBCC2344555.
    ..BBCCBC2344NM55.
    ..BCCBCC23445555.
    .BBCCBC.12344555.
    .........12344555
    .........12344555
    ..........123454.
    ..........12344..
    ...........1234..
    ...........123...
    ............12...` },
  // Pip Carrow: ten or eleven, ears, freckles, and hair somebody else cut
  pip: { jaw: 8, px: `
    .......3444......
    .....23444544....
    ....2344555444...
    ....23444444443..
    ....2334433334l..
    ....2233lLmmrrr..
    ....1222lLmlweL..
    .....122slmmllLl.
    .......aasplpmm..
    .......asmmmNMl..
    ........asmmml...
    .........asmm....` },
  // Jory Tallis of the armoury: a quartermaster's flat cap, an ear that sticks out from under it, a nose somebody once met with a gauntlet
  tallis: { fold: -1, jaw: 9, px: `
    .....BCCCDDD.....
    ....BCCCCCDDDE...
    ....BBCCCCCCDDDE.
    ....ABBBBBBBBAAAA
    ......1223smrrr..
    ......12lL2lweLl.
    ......12sl2mllLl.
    .......1as2mlmm..
    .......asmmmNMl..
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
    .......asmmmNMl..
    .......assmmmll..
    ........asmms....` },
  // Ondine, who sang in the Sanctuary: dark hair parted and drawn back (the plait of it is laid over her shoulder by her painter), a
  // brow that goes up in the middle, a face used to being quiet
  ondine: { jaw: 8, px: `
    .......23443.....
    .....2344554432..
    ....234554433mL..
    ....2345433smlL..
    ....2344332lrrL..
    ....2343lLmlweL..
    ....1233slsmllLl.
    .....233asmmllm..
    .....123asmmNMl..
    ......121asmmll..
    .......121asmm...
    ........21asmm...` },
  // Harke: a helmet with a nasal and a dent in it, pulled well down; a red beard
  harke: { fold: -1, jaw: 9, rise: 1, px: `
    .......BCDD......
    .....BCCDDDE.....
    ....BCCCCDDDE....
    ....BCBBCCDDDE...
    ....tTTTTTTTTTT..
    ......1223smrrT..
    ......12lL2lweT..
    ......12sl3mllTl.
    ......11a2334455.
    .......12334NM44.
    .......122334454.
    .......112233444.
    ........11223344.
    ........1122334..
    .........112233..`,
    down: `
    ........BCDD.....
    ......BCCDDDE....
    .....BCCCCDDDE...
    .....BCBBCCDDDE..
    ....tTTTTCCDDDE..
    ......12TTTTTTT..
    ......1223smrrT..
    ......12lLsmweT..
    ......12slmmllTl.
    ......11a2334455.
    .......12334NM45.
    .......122334454.
    .......112233444.
    ........1122334..
    .........11223...` },
  // Nell: fair hair tied back out of the way, a scar through one eyebrow, the look of somebody who has the map
  nell: { jaw: 8, px: `
    .......23444.....
    .....2344555443..
    .23.234455443mL..
    .344t2344332lsL..
    2344..233322rrr..
    234...22lLmlweL..
    23....12slsmlsLl.
    23......asmmllm..
    .2......asmmNMl..
    ........asmmmll..
    .........asmmm...
    .........asmm....` },
});
// a smile: a corner of the mouth goes up and there are teeth; those with a beard show the teeth alone; the two old men keep theirs to themselves
for (const [k, how] of Object.entries({ ormolu: 'open', bettany: 'open', nell: 'open', pip: 'open', tallis: 'open', ondine: 'open', pike: 'beard', lark: 'beard', harke: 'beard', pomfret: 'shut', odo: 'shut' })) {
  const h = HEADS[k], R = h.px.split('\n').map((r) => r.trim()).filter(Boolean), y = R.findIndex((r) => r.includes('NM')), x = R[y].indexOf('NM') - (h.dx || 0);
  const look = how === 'open' ? [x - 1, y - 1, 'a..\n.MM\n.ss'] : how === 'beard' ? [x, y, 'MM'] : [x - 1, y - 3, '.s.\n...\na..\n.aa']; h.faces = { smile: look, grin: look, ...h.faces };
}
Object.assign(LOOK, {
  ormolu: { skin: H.skin, lipN: H.skin[1], hair: F.blonde.slice(1), trim: [GOLD[4], GOLD[3]], jewel: [A.jade[4], A.jade[2]], brow: F.blonde[2] },
  pomfret: { skin: H.skin, lipN: H.skin[1], hair: [E.marble[3], E.marble[4], E.marble[5], E.marble[6], E.marble[7]], brow: E.marble[6] },
  pike: { skin: H.skin, lipN: H.skin[1], hair: [E.wood[1], E.wood[2], E.wood[3], A.linen[2], A.linen[3]], hat: F.olive, trim: [H.leather[4], H.leather[2]], brow: E.wood[2], ink: { i: E.iron[3], q: A.silver[3] } },
  bettany: { skin: H.skin, lipN: H.skin[1], hair: [E.carpet[1], A.copper[1], A.copper[2], A.copper[3], A.copper[4]], hat: [F.black[1], F.black[2], F.black[3], F.black[4], F.grey[3]], brow: A.copper[1], ink: { o: E.carpet[1], O: E.carpet[2] } },
  lark: { skin: H.skin, lipN: H.skin[1], hair: H.hair, hat: A.crimson, trim: [GOLD[4], GOLD[2]], brow: H.hair[1], lip: H.hair[2], ink: { F: A.ivory[4], f: A.ivory[3], g: A.ivory[2] } },
  odo: { skin: H.skin, lipN: E.marble[5], lip: E.marble[5], hair: [E.marble[4], E.marble[5], E.marble[6], E.marble[7], A.ivory[4]], hat: H.iron, brow: A.ivory[4] },
  pip: { skin: H.skin, lipN: H.skin[1], hair: [E.wood[1], E.wood[2], E.wood[3], E.wood[4], E.wood[5]], brow: E.wood[3], nose: H.skin[2] },
  tallis: { skin: H.skin, lipN: H.skin[1], hair: GREY, hat: E.wood.slice(1), brow: GREY[1] },
  ondine: { skin: H.skin, lipN: H.skin[1], hair: RAVEN, brow: F.black[3], trim: [A.linen[4], A.linen[2]] },
  harke: { skin: H.skin, lipN: A.copper[1], hair: [A.copper[0], A.copper[1], A.copper[2], A.copper[3], A.copper[4]], hat: H.iron, trim: [H.iron[4], H.iron[2]], brow: A.copper[1], lip: A.copper[2] },
  nell: { skin: H.skin, lipN: H.skin[1], hair: F.blonde.slice(1), trim: [A.crimson[3], A.crimson[2]], brow: F.blonde[1] },
});
void C; void SILV;
