// The Cinder Quarter's three heads, pixelled by hand on Straker's skull (10 to 11 px wide, 12 high): the burnt householder in his
// red night-cap, his beard still smouldering; the ash-risen under a shawl, a face like a cast of a face, the eyes white; and the
// Pitch-thrower's blue beak and round glasses under a grey hood.
import { INK, key, mk, COAL, FIRE, FLAME, RED, RUST, ASH, PAL } from './_cinder.mjs';
import { nod } from '../thieves/_faces.mjs';
const { PHOBOS: PH, ENV } = PAL;
const heads = (g, P, piv, eyes, k = 3) => { const L = mk(g, P, piv), S = mk(g, { ...P, ...eyes.shut }, piv), O = mk(g, { ...P, ...eyes.out }, piv); return { level: L, down: nod(L, k), up: nod(L, -k), shut: nod(S, -k), wince: nod(S, k), wink: S, out: O }; };
// 1..6 charcoal, d..i the fire's light, y Y the eye, x ember
const BU = { k: INK, 1: COAL[1], 2: COAL[2], 3: COAL[3], 4: COAL[4], 5: COAL[5], 6: COAL[6], d: FIRE[2], e: FIRE[3], f: FIRE[4], g: FIRE[5], h: FIRE[6], i: FIRE[7], x: FLAME[1], y: FLAME[2], Y: FLAME[3], a: RED[0], b: RED[1], c: RED[1], q: RED[2], r: RED[3], s: RED[4] };
export const BURNT = heads(`
    ................
    ...aqqqqa.......
    ..aqrrssrqa.....
    .aqrrssrrrqba...
    .aqrrsrrrrrqqba.
    .aqrrrrrrrqqqbba
    .abbqqqqqqqqbbba
    ..aaaaaaaaaaaaa.
    .qrssrrrrrrsrrqb
    .bqrrrrqrrxqrqba
    .1aaqb1xx11bxa1.
    ..11223444311x..
    ..1223444k54k5..
    ..122kkkk45kk5..
    ..1dekYxk5kk54..
    ..1fe33k3445445.
    ..1gfd2233k44.4.
    ..1gfd1k2334k...
    ..1he11k1kkk1...
    ...ge112k1121...
    ...xf.1k1211....
    .......1x.121...
    .......1...x....`, BU, [5, 17], { shut: { Y: FLAME[1], x: FLAME[1] }, out: { Y: INK, x: COAL[1], e: COAL[2], f: COAL[2], g: COAL[3] } });
// where the cap's tail comes away from it, from the pin of the neck
BURNT.tail = { level: [-3, -11.8], down: [-1, -12.4], wince: [-1, -12.4], up: [-5.2, -10.2], shut: [-5.2, -10.2], wink: [-3, -11.8], out: [-3, -11.8] };
// the ash-risen: a shawl drawn over the brow, and in it a face like a cast of a face: smooth, shut-lipped, the eyes white
const AS = { k: INK, ...key({ uvwxyz: [[RUST[0], RUST[1], RUST[2], RUST[3], RUST[4], RUST[4]], 0] }), 1: ASH[1], 2: ASH[2], 3: ASH[3], 4: ASH[4], 5: ASH[5], 6: ASH[6], W: PAL.HERO.smear[3] };
export const ASHEN = heads(`
    ....v33wwv......
    ..vwx322xxwwv...
    .vwxxxwwxx33wv..
    .vxwwwwwwwx2xwv.
    vwxw33xvvvvwxw..
    vwxwv2wu1123vv..
    wxwvxwu122344v..
    wxwvxwu1233455..
    xwvxwu1233445...
    xwvx2u121kk2kk..
    xvwx2u12kWWkWW..
    wvwxvu122kk3k5..
    wvxwvuu123334454
    wvxwvvu1k233445.
    vwxwvvu1k123445.
    vwxxwvvu1123kk4.
    vwwxxwvu1122344.
    uvwxxwwvu12344..
    uvwwxxxwwvvwwv..
    .uvvwwxxxxwwvu..`, AS, [7, 16], { shut: { W: ASH[1] }, out: { W: INK } });
// the shawl drawn down over the brow, and the white eyes gone out under it
ASHEN.hood = nod(mk(`
    ....v33wwv......
    ..vwx322xxwwv...
    .vwxxxwwxx33wv..
    .vxwwwwwwwx2xwv.
    vwxw33xvvvvwxwv.
    vwxwv2wvvvvvwxv.
    wxwvxwvuuuvvwwxv
    wxwvxwvu1uuuvwwv
    xwvxwvu1111uuvwv
    xwvx2vu111111uuv
    xvwx2vu11111111.
    wvwxvvu12111121.
    wvxwvvuu12223334
    wvxwvvvu1k22334.
    vwxwvvvu1k12234.
    vwxxwvvvu112kk3.
    vwwxxwvvvu12233.
    uvwxxwwvvu1233..
    uvwwxxxwwvvwwv..
    .uvvwwxxxxwwvu..`, AS, [7, 16]), 3);
// fallen shut over her head where she lies on her face, and a little of the cheek to the floor. pin: the neck, on the floor
ASHEN.mound = mk(`
    ....vvwwwwv.......
    ..vwwwx33xwwwv....
    .wwxxxxw2wwxxxwv..
    wxxwwwwwxxxwwwxwv.
    wwwwxxxxwwwwwvwwwv
    vwxxwwwwwvvwwvuwwv
    wwwwwvvwwwwvu1223.
    vvvwwwwwvvvu123344
    uvvvvvvuuvu1kk3454`, AS, [1, 9]);
// the Pitch-thrower: a grey hood wound close, a blue leather beak, round glasses in brass; the match in his hand shines in them
const PI = { k: INK, ...key({ abcdef: [PH.plate, 0], mnopqr: [PH.frost, 0] }), g: ENV.bronze[2], G: ENV.bronze[4], s: PH.frost[4], S: PH.frost[5], L: FLAME[3], M: FLAME[2], V: FIRE[4], W: FIRE[6] };
export const BEAK = heads(`
    ....cdddc.......
    ..cdeeffddc.....
    .cdeedddeddc....
    .deddccccdddc...
    cdedcbmmnooccb..
    cdedcmnnopqonc..
    cddcbnGGgoGgoo..
    cddcbGsSGpGSGpo.
    cddcbGSLGpGLgqpo
    cddcbnGGgoogoqqp
    .cddcmnnnnopoqrq
    .cdedcmmmnnnopWr
    ..cddcbmmmmmnoVW
    ..bcdedcbmmk.noV
    ...bccddccb...nV
    ....bbccccc...m.`, PI, [6, 12], { shut: { S: PH.frost[1], s: PH.frost[1], L: PH.frost[1] }, out: { S: PH.frost[1], s: PH.frost[0], L: PH.frost[0], V: PH.frost[1], W: PH.frost[2] } });
