// Ossuary extras, part D: signature light fixtures, 2 (roster in _extras_a.mjs). Clay oil lamps, the catacomb's own light, carried by iron;
// each carries `flames` at its wick (the game lays its live flame there) and is lifted so its first flame burns at a set height over the floor.
import { Img, ex, hl, vl, rc, H, idx, bar, rivet, pan, lamp, longBone, I, CY, DT } from './_extras_kit.mjs';

// ---- lamp bracket: a forged wall bracket in profile: a back plate nailed to the rock, an arm of square bar run out from it and stayed by a
// scrolled brace, a drip dish riveted under its end, and a clay lamp sitting in the dish, its nozzle out over the edge
const lampBracket = (img) => {
  bar(img, 1, 6, 3, 21, 3);                                                // the back plate
  rivet(img, 1, 8); rivet(img, 1, 23);
  for (let x = 4; x < 21; x++) { img.px(x, 16, I[4]); img.px(x, 17, I[2]); }  // the arm, the dish sat on it
  rc(img, 20, 14, 2, 4, I[3]); img.px(21, 14, I[5]);                       // its end turned up as a stop
  // the scrolled brace: a quarter-round from the plate up under the arm, curling into a small roll at its foot
  for (let a = 0; a <= Math.PI / 2 + 0.01; a += 0.04) { const x = Math.round(4 + 9 * (1 - Math.cos(a))), y = Math.round(26 - 8 * Math.sin(a)); img.px(x, y, a > 0.9 ? I[4] : I[3]); img.px(x, y + 1, I[1]); }
  rc(img, 4, 25, 2, 2, I[3]); img.px(5, 25, I[4]);
  pan(img, 13, 13, 13);
  return [lamp(img, 8, 12, { dir: 1, s: 1 })];
};

// ---- bone lamp holder: a femur laid along the wall in two iron collars, each collar's strap run up into the rock and nailed; three iron
// saddles clamped over the bone, each carrying a small clay lamp, the nozzles all turned one way
const boneLampHolder = (img) => {
  const yb = img.h - 3;
  longBone(img, 3, yb - 2, img.w - 4, yb - 2, { b: 4, w: 3 });
  for (const x of [14, 28]) { bar(img, x, yb - 13, 2, 10, 3); rivet(img, x, yb - 14); rc(img, x - 1, yb - 4, 4, 5, I[2]); hl(img, x - 1, yb - 4, 4, I[3]); img.px(x + 2, yb - 3, I[4]); }
  const fl = [];
  for (const x of [3, 17, 31]) { pan(img, x + 4, yb - 5, 9); vl(img, x + 1, yb - 4, 2, I[1]); vl(img, x + 7, yb - 4, 2, I[2]); fl.push(lamp(img, x, yb - 6, { dir: 1 })); }
  return fl;
};

export const ITEMS = [
  ex('ex_lamp_bracket', 'A forged wall bracket: a nailed back plate, a square-bar arm stayed by a scrolled brace, a drip dish under its end and a clay lamp sat in it (flame 82)', 'wall', 24, 30, lampBracket, { flameAt: 82 }),
  ex('ex_bone_lamp_holder', 'A femur laid along the wall in two nailed iron collars, three iron saddles clamped over it each carrying a small clay lamp (flames 78)', 'wall', 44, 24, boneLampHolder, { flameAt: 78 }),
];
