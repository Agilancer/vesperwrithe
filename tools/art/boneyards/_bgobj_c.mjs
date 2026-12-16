// Bone Yards bgobj, part C (roster in _bgobj_a.mjs): the grave-diggers' shed and spoil tip, the bier-house, the sexton's bell tower.
import * as K from './_bgobj_kit.mjs';
const { mk, shed, bierHouse, bellTower, turf, mound, graveboard, at, Lm, Ir, Wd, Dp } = K;

export const ITEMS = [
  { k: 'byb_digger_shed', title: "The grave-diggers' shed and spoil tip", paint: () => mk(270, 120, (T, W, H) => { const yb = H - 2;
    shed(T, 10, yb, { w: 124, h: 84, ow: 58, ox: 14, tipX: 200, tipW: 120, tipH: 48 });
    // a ladder against the shed end, its foot on the ground (rails and rungs)
    for (const lx of [136, 145]) for (let y = yb - 70; y < yb; y++) T.px(lx + Math.round((yb - y) * 0.06), y, at(Wd, lx > 140 ? 2.6 : 1.6)); for (let y = yb - 66; y < yb - 2; y += 9) for (let x = 137; x < 145; x++) T.px(x + Math.round((yb - y) * 0.06), y, Wd[2]); } ) },
  { k: 'byb_bier_house', title: 'The bier-house with the wheeled bier inside', paint: () => mk(130, 160, (T, W, H) => { const yb = H - 2;
    bierHouse(T, W / 2, yb, { w: 108, h: 94, dw: 58, dh: 80 }); } ) },
  { k: 'byb_bell_tower', title: "The sexton's bell tower", paint: () => mk(110, 340, (T, W, H) => { const yb = H - 2;
    bellTower(T, W / 2, yb, { w: 80, h: 290 }); } ) },
];
