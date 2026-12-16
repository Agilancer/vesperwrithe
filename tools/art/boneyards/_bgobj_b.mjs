// Bone Yards bgobj, part B (roster in _bgobj_a.mjs): the lych-gate, the round watch tower, the columbarium wall, the obelisk memorial, the dead-house.
import * as K from './_bgobj_kit.mjs';
const { mk, lychgate, watchTower, columbarium, obelisk, deadHouse, railing, turf, mound, headstone, graveboard, ironCross, lantern, at, hash, Lm, Ir, Wd, Dp, St } = K;

export const ITEMS = [
  { k: 'byb_lychgate', title: 'The lych-gate, side-on (he walks through it)', paint: () => mk(170, 160, (T, W, H) => { const yb = H - 2;
    lychgate(T, W / 2, yb, { bays: 2, bw: 60, tb: 100, rr: 34 }); } ) },
  { k: 'byb_watch_tower', title: "The grave-robbers' round watch tower", paint: () => mk(120, 230, (T, W, H) => { const yb = H - 2;
    watchTower(T, W / 2, yb, { d: 74, h: 152, cap: 46, lit: true });
    // the Watch lantern on its iron crook by the door, lowest edge at 96
    const px = W / 2 + 46; T.rect(px - 37, yb - 128, 2, 4, Ir[2]); for (let i = 0; i < 9; i++) T.px(px - 36 + i, yb - 126, Ir[2]); T.rect(px - 28, yb - 126, 1, 8, Ir[2]); lantern(T, px - 28, yb - 116, { lit: true }); } ) },
  { k: 'byb_columbarium', title: "The Ashwardens' columbarium wall of urn niches", paint: () => mk(340, 180, (T, W, H) => { const yb = H - 2;
    columbarium(T, 8, W - 8, yb, { tiers: 4, bayW: 80 }); } ) },
  { k: 'byb_obelisk', title: 'Obelisk memorial on a stepped base, railed', paint: () => mk(120, 270, (T, W, H) => { const yb = H - 2;
    obelisk(T, W / 2, yb, 250, { bw: 96, steps: 3, b: 2.6, R: K.St }); railing(T, 6, W - 4, yb, 22, { pitch: 6 });
    // the hourglass carved on the die: two cones meeting at a waist, the sand fallen
    const cx = Math.round(W / 2), y0 = yb - 60; for (let j = 0; j < 18; j++) { const hw = Math.round(Math.abs(j - 8.5) * 0.55) + 1; for (let x = cx - hw; x <= cx + hw; x++) T.px(x, y0 + j, j === 0 || j === 17 ? St[5] : x === cx + hw ? St[4] : (j > 12 && j < 17 && x > cx - hw + 1 && x < cx + hw - 1) ? St[4] : St[1]); } } ) },
  { k: 'byb_dead_house', title: 'The dead-house with its hand-bell', paint: () => mk(240, 150, (T, W, H) => { const yb = H - 2;
    deadHouse(T, 12, yb, { w: 214, h: 108, rr: 26, hip: 14 }); } ) },
];
