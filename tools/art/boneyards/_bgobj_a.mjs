// Bone Yards bgobj, part A. ROSTER of the group (13, monumental back-layer landmarks, a step darker than what he touches; doorways 72 x 42 inside the jambs, frames only):
//   byb_mortuary_chapel  ~270 x 190  the flint mortuary chapel from the south: four bays, buttresses, lancets, the porch with its tudor door, the west BELL-COTE (bell device)
//   byb_mausoleum        ~130 x 170  a rich family's temple-front mausoleum on a flushwork podium: two columns in antis, pediment, acroteria, a BRONZE door frame
//   byb_charnel_house    ~210 x 250  the charnel house end-on: the bone-hole undercroft (grated lights at the foot), the chapel over it, a lean-to, a cross on the gable
//   byb_pyre_house       ~250 x 240  the Ashwardens' pyre house: smoke-black flint, brick dressings, two stoking arches (one with dim embers), the tall square chimney smoking
//   byb_hollow_yew       ~300 x 240  the ancient hollow yew: a fluted red-brown bole split open, a dense dark crown, two great limbs on oak crutches
//   byb_lychgate         ~150 x 140  the lych-gate side-on (he walks THROUGH it): oak posts, arch-braces, tie-beam at 100, stone-slate roof, bargeboard pendants
//   byb_watch_tower      ~100 x 210  the grave-robbers' watch tower: a small ROUND flint tower, a dim Watch light in the window over the rows, a conical slate cap
//   byb_columbarium      ~330 x 170  the Ashwardens' columbarium wall: tiers of urn niches between pilasters, lettered slate plates, a galleted flint plinth
//   byb_obelisk          ~110 x 290  an obelisk memorial on a stepped base inside spear-topped railings, an hourglass panel on the die
//   byb_dead_house       ~230 x 140  the dead-house: a long low galleted flint range, wide door under a relieving arch, slatted air vents, the hand-bell on its bracket
//   byb_digger_shed      ~260 x 110  the grave-diggers' shed of reused kerbs and broken headstones, tools on the back wall, the clay spoil tip with its plank run
//   byb_bier_house       ~120 x 150  the bier-house end-on: a round cart arch with the wheeled bier dim inside, flushwork in the gable, a date stone, a cross
//   byb_bell_tower       ~100 x 330  the sexton's bell tower: three flint stages, angle buttresses, the open belfry with its bell on the headstock wheel, flushwork battlement
// Part A: the first five.
import * as K from './_bgobj_kit.mjs';
const { mk, chapel, mausoleum, charnel, pyreHouse, yew, turf, mound, headstone, graveboard, ironCross, tableTomb, ashHeap, smoke, railing, Lm, Ir } = K;

export const ITEMS = [
  { k: 'byb_mortuary_chapel', title: 'Flint mortuary chapel with its bell-cote', paint: () => mk(300, 220, (T, W, H) => { const yb = H - 2;
    chapel(T, 14, yb, { n: 4, bw: 44, nh: 104, rr: 30, porch: 1, lit: 3, litC: -1, seed: 21 }); } ) },
  { k: 'byb_mausoleum', title: 'Temple-front mausoleum with a bronze door frame', paint: () => mk(150, 190, (T, W, H) => { const yb = H - 2;
    mausoleum(T, W / 2, yb, { kind: 'temple', w: 104, h: 116 }); } ) },
  { k: 'byb_charnel_house', title: 'Charnel house over its bone-hole undercroft', paint: () => mk(230, 270, (T, W, H) => { const yb = H - 2;
    charnel(T, 92, yb, { w: 150, h: 168, lit: true }); } ) },
  { k: 'byb_pyre_house', title: "The Ashwardens' pyre house and its chimney", paint: () => mk(280, 250, (T, W, H) => { const yb = H - 2;
    const p = pyreHouse(T, 14, yb, { w: 236, h: 90, ch: 200, cw: 24, stack: 'r' }); smoke(T, p.cxs - 2, p.cy - 1, 40, { drift: -0.35, r0: 4, r1: 9, seed: 3 });
    ashHeap(T, 34, yb, 22, 7, { seed: 4 }); } ) },
  { k: 'byb_hollow_yew', title: 'Ancient hollow yew on its crutches', paint: () => mk(320, 250, (T, W, H) => { const yb = H - 2;
    yew(T, W / 2, yb, { h: 226, w: 296, tw: 66, th: 74, seed: 9, hollow: { w: 26, h: 70 }, limbs: [[-0.62, 0.46, 10], [0.6, 0.5, 9], [-0.25, 0.92, 8], [0.22, 0.88, 8], [0.0, 1.0, 7]], crutches: [[58, yb - 94, 6], [258, yb - 98, 6]] });
    turf(T, 20, 300, yb - 1, yb + 1, { flat: true }); } ) },
];
