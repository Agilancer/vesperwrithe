// More faces on Lord Straker's skull (see _visage.mjs, which says how one is built): the castle's servants, its casters and the people of the gaol.
//   poses(V, { name: [hold, face, tilt, how] }, [ox, oy]) -> { name: { g, piv, pivot, tilt } }   how: 1 face down on the floor, -1 on his back;  ox, oy: where the neck goes in
import { visage, lying, eyes } from './_visage.mjs'; import * as PAL from '../../palette.mjs';
const { HERO } = PAL; export { eyes };
export const poses = (V, T, [ox, oy] = [0, 0]) => Object.fromEntries(Object.entries(T).map(([k, [hold, f = 'n', tilt = 0, how = 0]]) => { let h = V(hold, f); if (how) h = lying(h, how); const piv = [h.piv[0] + (how ? 0 : ox), h.piv[1] + (how ? 0 : oy)]; return [k, { g: h.g, piv, pivot: piv, tilt }]; }));
const five = (r) => (r.length > 5 ? r.slice(1, 6) : r);
const mk = (id, entry, look) => (skin, more = {}) => visage(id, entry, { skin: five(skin), brow: HERO.hair[0], lip: five(skin)[1], ...look, ...more });
// ---- the servants
export const BUTLER = mk('butler', { px: `
  ......mlllLl.....
  ....smlllLLLLl...
  ...asmllLLLLLl...
  ...23smlllllllm..
  ..2453smmmmmrrrr.
  ..3554slLmmmweL..
  ..2454asmmmmllLLl
  ...343asmmmmlllL.
  ....2.aassmsNMm..
  ......aaassmml...
  .....BCCaassmBC..
  ....BCDEEDDDEEDC.
  ....ABCDEEEDDCB..` });
const herald = (cheek) => ({ rise: 3, px: `
  ....BCCDDDCC.....
  ..BCDDEDDDEDDC...
  .BCDDDDEDDDDEDDC.
  .ABCCDDDDCDDDDCB.
  ..ABBCCCCCCCCCB..
  ..TTTTTTTTTTTTT..
  ...2343mmmmlll...
  ...2454smmmmrrrr.
  ...3454slLmmweL..${cheek}` });
export const HERALD = mk('herald', herald(`
  ...2443asmmmllLl.
  ...3454asppmmll..
  ...2443aassmNMm..
  ....343aaassmml..
  .....2.aaassm....
  .......aassmm....
  .......aassmm....`), {});
export const HERALD_BLOW = mk('heraldblow', herald(`
  ...2443asmllLLll.
  ...3454aplLLLLll.
  ...2443apmlLLlNM.
  ....343aapmmllm..
  .....2.aaassm....
  .......aassmm....
  .......aassmm....`), {});
export const MAID = mk('maid', { rise: 3, px: `
  .....BDDEEDC.....
  ...BCDEEEEEDDC...
  ..BCDEEEDEEEEDC..
  ..ABCDDDDDDDDDCB.
  ..TTTTTTTTTTTTTT.
  .BDCBDCBDCBDCBDC.
  ..23443smmmlll...
  ..34554smmmmrrrr.
  ..24543slLmmweL..
  ...2443asmmmllLLl
  ....232asmsmmlLl.
  .......aassmNMm..
  .......aaassmmm..
  ........aaassm...
  ........aassm....` });
export const SEAMSTRESS = mk('seamstress', { rise: 2, px: `
  .J..232..........
  ..J3443.2333.....
  .2345443444432...
  .23454234544443..
  .1234323455443m..
  ..12212344332mm..
  ....122332mmrrrr.
  .....1232ttTweT..
  .....23lLmmmTTlLl
  .....12slsmsmmLl.
  ......1aasmsNMm..
  .......aaassmmm..
  ........aaassm...
  ........aassm....` });
export const VALET = mk('valet', { rise: 1, px: `
  ......3444432....
  ....344555544....
  ...34455544443...
  ...3455444332l...
  ...2344332lmmll..
  ..34433221mmrrrr.
  ..45542slLmmweL..
  ..23321asmmmllLl.
  ..45542asmmmmll..
  .T23321aassmNMm..
  TTTT.2.aaassmml..
  .T.....aaassm....
  ..TTT...aasm.....` });
// ---- the casters
export const APPRENTICE = mk('apprentice', { px: `
  ....23344432.....
  ...2344554443....
  ..234454444443...
  ..23444343434ll..
  ..2343232sssrrl..
  ..2332slLsmmweL..
  ...232slsmmmweLl.
  ....2.asmmmmlll..
  ......aasmmsNMm..
  .......aasmmml...
  ........aassm....
  ........aasm.....` });
export const STORMCALLER = mk('stormcaller', { rise: 1, px: `
  .4..3.44.34......
  ..34.4455443.....
  4.23445544443....
  .34344544333ml...
  ..2344433mmmmll..
  4323443smmmmrrrr.
  .34432slLmmmweL..
  ..2343slmmmmllLl.
  .432.1UsmmVVVlL..
  ...3.UuvvVVVNMV..
  .....UuvVvVvVVv..
  ....UuvVvvuvVu...
  ...UuvvuUuvvv....
  ....Uuu..Uuu.....` });
export const HAEMO = mk('haemo', { px: `
  .....233332......
  ...2344554332....
  ..234554443322l..
  ..2344433221mll..
  .J23332211mmrrrr.
  .JK2321slLmmweL..
  JK.221.asmmmllLl.
  .J..2..assammll..
  .......aassmNMm..
  ........aassml...
  ........aaasm....
  ........aasm.....` });
// ---- the gaol
export const BOLTWARDEN = mk('boltwarden', { rise: 2, px: `
  ......BCDDCB.....
  ....BCDEEDDCB....
  ...BCDEEDDDDCB...
  ...BCDDDDDDDCB...
  .BCDDEEDDDDDDDDCB
  ..AAAAAAAAAAAAA..
  ....2asmmmmmrrrr.
  ....21slLmmmweL..
  ....1aslmmmmllLl.
  .....aasmmmmsll..
  .....aaasmmsNMm..
  ...UuuvvvvvvVV...
  ..UuuvvvVvvvvV...
  ...UUuuvvvvuu....` });
export const CONVICT = mk('convict', { px: `
  ......mllLl......
  ....ssmllJJLl....
  ...ssmmllJJLLl...
  ...assmmllllll...
  ...aassmmmmmrrrr.
  ...aaslLmmmmweL..
  ....aslsmmmmllLl.
  ....aaasmmmmmll..
  .....aassmmsNMm..
  .....aaassmmmll..
  ......aaasssmm...
  .......aaassm....
  ........aasm.....` });
export const BRUTE = mk('brute', { rise: 1, px: `
  .....smmllLl.....
  ...ssmmlllLLLl...
  ..assmmmllllLLl..
  ..assmmmmlllllll.
  ..aassmmmmmmmlll.
  ..aassmmmmmrrrrr.
  ..aaslLmmmmmweLl.
  ..aaslsmmmmmllLLl
  ..aaasmmsmmmmlLl.
  ..TTTTTTTTTTTTTT.
  ..tttttttttttttt.
  ..TTTTTTTTTTTTTT.
  ...aassmmmmmllll.
  ...aaassmmmmmll..
  ....aaassmmmml...` });
export const TURNKEY = mk('turnkey', { rise: 1, px: `
  .....ABCDDC......
  ...ABCDEEDDCB....
  ..ABCDEEDDDDCB...
  ..ABCDDDDDDDDCB..
  ..TTTTTTTTTTTTT..
  ..ABC1smmmmmrrrr.
  ..ABCslLmmmmweL..
  ..ABCslsmmmmllLLl
  ..AB.asmmUuvmlLl.
  ..AB.aUuuvvvNMv..
  ...A..UuuvvvVv...
  ......UUuuvvvv...
  .......aaUuuv....` });
export const FLAGELLANT = mk('flagellant', { px: `
  ......smllLl.....
  ....ssmllLLLl....
  ...2233smlll332..
  ..234443322333m..
  ..2343322mmmrrrr.
  ..2332slLammweL..
  ...22asslammllLl.
  .....aassaammll..
  .....aaassasNMm..
  ......aaassmml...
  .......aaasm.....
  ....T.tTTTTTTt.T.
  ......tTTTTTT....
  ....T..tTTTT..T..` });
export const PILLORY = mk('pillory', { rise: 1, px: `
  .....233332......
  ...2344444332....
  ..234454443443...
  ..2344443334433..
  .1234443322mmll..
  .2344332mmmmrrrr.
  .1234321lLmmweL..
  .2343321smmmllLl.
  ..234321asmmsll..
  ..12332UuvvvNMv..
  ...2321UuuvvVvv..
  ...1232.UuuvVv...
  ....121..UUuv....` });
// ---- of the pit
export const TEMPTRESS = mk('temptress', { rise: 6, px: `
  ...CB.......CB...
  ..DC.......DC....
  .ED.......ED.....
  .EDC......EDC....
  .BEDC..3..BEDC...
  ..BEDC4543.CDC3..
  ...2345544332C...
  ..23455443344432.
  .2344543323smm32.
  .234443.2smmmlll.
  ..34554smmmmrrrl.
  ..24543slLmmweL..
  ..23443asmmmllLLl
  ..2344.asmsmmlLl.
  ..2344.aassmNMm..
  ..2343.aaassmmm..
  ..2343..aaassm...
  ..1232..aassm....` });
// ---- the castle's dead
export const COURTIER = mk('courtier', { rise: 1, px: `
  .....3444433.....
  ...2344555443....
  ..23455544554433.
  ..234445544333m..
  ..12343.3smmmlll.
  ..34432.2smmrrrr.
  TT23443slLmmweL..
  .T.3443asmmmllLLl
  .TT2332asmsmmlLl.
  .T..11.aassmNMm..
  .t.....aaassmmm..
  .t......aaassm...
  ........aassm....` });
// ---- the winds: an old man's face with its hair and beard blown back off it; the second with his cheeks full
const wind = (cheek) => ({ rise: 1, px: `
  ..3.34.344433....
  33.4455555444....
  .344555444444ll..
  4344444333smmll..
  .33443332smmmmll.
  4333432ssmmmrrrr.
  .344332slLmmweL..${cheek}` });
export const WIND = mk('wind', wind(`
  33.3321asmmmllLl.
  .33.2.1ssmmmlll..
  ..3.Uuvvsm.VNMV..
  ....UuvVvuvVVVv..
  ..UuuvVvuvVvVv...
  .UuuvvuUuvVvv....
  ..UUu.Uuuvvu.....`), {});
export const WIND_BLOW = mk('windblow', wind(`
  33.3321asmmLLLll.
  .33.2.1smlLLLLLll
  ..3.Uuvasm LLLlNM`.replace(' L', 'l') + `
  ....UuvVvsmlllmV.
  ..UuuvVvuvVssVv..
  .UuuvvuUuvVvv....
  ..UUu.Uuuvvu.....`), {});
const weather = (top, rise) => ({ rise, px: top + `
  .34453.smmmmrrrr.
  .23443slLmmmweL..
  ..2343slmmmmllLl.
  ..232.1UsmmVVVlL.
  ......UuvvVVVNMV.
  ......UuvVvVvVVv.
  .....UuvVvvuvVu..
  .....UuvvuUuvVv..
  ......UuvvuvVv...
  .......UuvvVu....
  ........Uuvu.....` });
export const STORMHERALD = mk('stormherald', weather(`
  .....BCDDCB......
  ....BCDEEDDCB....
  ....BCDEDDDDCB...
  ...BCDDDDDDDDCB..
  ...tTTtTTTTtTTt..
  BCDEEEEEEEEEEEDCB
  .AABBBBBBBBBBAAA.
  ...3443smmmmml...`, 4));
export const STORMHERALD_BARE = mk('stormheraldbare', weather(`
  .....23443.......
  ...2344554432....
  ..234454443432...
  .23445443332mll..
  .3443433.smmmll..`, 1));
// a soldier of the air: his own face under a hawk's, the beak of it for a peak
const hawk = (id, foot) => mk(id, { rise: 3, px: `
  .....BCDDDCB.....
  ...BCDEEDDDCB....
  ..BCDEEDDDDDCB...
  ..BCDEDDDDTADDCB.
  .ABCDDDDDDAADDDDC
  .ABCDDDCCCBBBCDEE
  .ABCDDCBAsmmmABDE
  .ABCDDCBsmmmrrrBD
  .ABCDDCBLmmmweL.C
  .ABCDDCBsmmmmlLLl
  ..BCDDCBsmmmmllL.
  ..BCDDDCBsmsNMm..
  ...BCDDCCassmml..
  ....BCCDCBassm...${foot}` });
export const SKYLANCER = hawk('skylancer', `
  .......BCCCCB....`);
