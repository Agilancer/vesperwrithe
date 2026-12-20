// Roster
// ex_leak · Louvre leak · 57x34 · damp trails from a sill
// ex_bank · Settled dust · 56x12 · wood and steel filings
// ex_arc · Wear arc · 59x20 · the bob passed here
// ex_door · Chapter gate · 72x129 · a dial above clear jambs
// ex_fret · Brass grille · 84x28 · pierced sound fret
// ex_skirt · Case skirting · 83x19 · waxed walnut moulding
// ex_course · Hour course · 89x28 · carved stone numerals
// ex_bracket · Iron cornice · 40x43 · bolted quadrant support
// ex_tenon · Tenon · 39x31 · oak peg through a steel strap
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_leak', 'Louvre leak — damp trails from a sill', 57, 34, 'decal', ({ box, S, each, dice, poly, line, ball }) => {
    box(1, 1, 53, 4, S, 1);
    each(6, (i) => {
      let x = 5 + i * 8,
        y = dice(11, 30);
      poly(S[1], x - 5, 4, x + 5, 4, x + 1, y, x - 1, y);
      line(x, 4, x, y, S[2]);
      ball(x, y, 2, S, 1);
    });
  }),

  extra('ex_bank', 'Settled dust — wood and steel filings', 56, 12, 'floor', ({ each, rect, dice, S }) => {
    each(26, (i) => rect(dice(2, 48), dice(5, 8), 5, 3, S[dice(1, 2)]));
  }),

  extra('ex_arc', 'Wear arc — the bob passed here', 59, 20, 'decal', ({ rim, S, I }) => {
    rim(29, -23, 39, S, 4, 0.81, 2.33);
    rim(29, -23, 35, I, 2, 1.2, 2.31);
  }),

  extra('ex_door', 'Chapter gate — a dial above clear jambs', 72, 129, 'floor', ({ arch, S, dial, box, I }) => {
    arch(36, 51, 24, 76, S, 0);
    dial(36, 19, 17, false);
    box(29, 33, 14, 7, I);
  }),

  extra('ex_fret', 'Brass grille — pierced sound fret', 84, 28, 'wall', ({ fret, pin }) => {
    fret(2, 3, 80, 22);
    pin(7, 5);
    pin(76, 5);
  }),

  extra('ex_skirt', 'Case skirting — waxed walnut moulding', 83, 19, 'floor', ({ box, O, E, line, B }) => {
    box(2, 3, 79, 13, O);
    box(3, 10, 77, 5, E.bark);
    line(3, 6, 79, 6, B[3]);
  }),

  extra('ex_course', 'Hour course — carved stone numerals', 89, 28, 'wall', ({ each, box, S, numerals }) => {
    each(3, (i) => {
      box(2 + 28 * i, 3, 28, 22, S);
      numerals(16 + i * 28, 14, 12, i + 9);
    });
  }),

  extra('ex_bracket', 'Iron cornice — bolted quadrant support', 40, 43, 'wall', ({ bracket, rim, I }) => {
    bracket(7, 7, 31);
    rim(17, 16, 7, I);
  }),

  extra('ex_tenon', 'Tenon — oak peg through a steel strap', 39, 31, 'wall', ({ box, O, plate, I, pin, B }) => {
    box(3, 3, 32, 25, O);
    plate(9, 5, 19, 21, I);
    box(13, 10, 11, 11, O);
    pin(18, 15, B);
  }),
];
