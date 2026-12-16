// Bone Yards bgobj, part C (roster in _bgobj_a.mjs): the grave-diggers' shed and spoil tip, the bier-house, the sexton's bell tower.
import * as K from './_bgobj_kit.mjs';
const { mk, shed, bierHouse, bellTower, turf, mound, graveboard, at, Lm, Ir, Wd, Dp } = K;

export const ITEMS = [
  { k: 'byb_digger_shed', title: "The grave-diggers' shed and spoil tip", paint: () => mk(296, 120, (T, W, H) => { const yb = H - 2;
    shed(T, 10, yb, { w: 124, h: 84, ow: 58, ox: 14, tipX: 228, tipW: 120, tipH: 48 });
    // a ladder leaning on the shed end: its feet out on the ground, its head resting against the wall under the eave (rails and rungs)
    const L0 = [156, yb], L1 = [134, yb - 76]; for (const off of [0, 9]) { const n = 80; for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(L0[0] + off + (L1[0] - L0[0]) * t), y = Math.round(L0[1] + (L1[1] - L0[1]) * t); T.px(x, y, at(Wd, off ? 2.6 : 1.6)); T.px(x + 1, y, at(Wd, off ? 1.8 : 2.2)); } }
    for (let r = 1; r < 9; r++) { const t = r / 9, x = Math.round(L0[0] + (L1[0] - L0[0]) * t), y = Math.round(L0[1] + (L1[1] - L0[1]) * t); for (let i = 2; i < 9; i++) T.px(x + i, y, Wd[2]); T.px(x + 2, y + 1, Wd[1]); }
} ) },
  { k: 'byb_bier_house', title: 'The bier-house with the wheeled bier inside', paint: () => mk(130, 160, (T, W, H) => { const yb = H - 2;
    bierHouse(T, W / 2, yb, { w: 108, h: 94, dw: 58, dh: 80 }); } ) },
  { k: 'byb_bell_tower', title: "The sexton's bell tower", paint: () => mk(110, 340, (T, W, H) => { const yb = H - 2;
    bellTower(T, W / 2, yb, { w: 80, h: 290 }); } ) },
];
