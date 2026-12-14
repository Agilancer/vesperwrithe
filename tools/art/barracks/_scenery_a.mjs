// Barracks scenery A: yard and drill floor pieces 1 to 10 (all scaled to Straker, 64 tall).
//  sc_f_boot_scraper    a bar-and-blade boot scraper set in a cut stone block, 17 tall
//  sc_f_boot_bench      a low scrubbed-deal cleaning bench: two boot brushes, a blacking tin, a stave pail beside it, 22 tall
//  sc_f_stone_trough    a hewn stone water trough on two stone piers, 60 long, rim at 21, moss at the feet
//  sc_f_pail_pair       two stave pails, one with a rope bail up, 13 and 12 tall
//  sc_f_kitbag_pair     two plain canvas kit-bags, one slumped, one standing, 22 tall (no figure)
//  sc_f_drill_post      a pell: a 58 timber post with a rope-bound pad and a base stone
//  sc_f_quintain        a quintain: a 108 post, a swinging arm with a plank board and a hung sandbag (lowest edges 91) and a plain plank board
//  sc_f_target_butt     a turf-and-timber target butt, 56 wide x 64 tall, face with three muted rings
//  sc_f_stave_stack     unheaded ash staves leaning against a drill post, lashed with rope, 104 tall
//  sc_f_hitch_rail      a hitching rail: two posts and a rail at 34, an iron ring on the left post
import { mk, item, box, cylV, cylH, bar, rod, rim, ashlar, boards, stoneBox, moss, gravel, pail, rope, mug, barrel, cloth, H, idx, cl,
  DP, EA, BK, I, WD, ST, LM, BN, TB, HM, RG, RP, HY, WT, GR } from './_scenery_kit.mjs';

const bootScraper = () => mk(26, 20, (img) => {
  stoneBox(img, 2, 11, 22, 8, { seed: 3 });
  for (const x of [5, 19]) { cylV(img, x, 3, 3, 9, I, 3); }
  box(img, 4, 2, 18, 4, I, 3, { hi: 2 }); for (let i = 5; i < 21; i += 5) img.px(i, 4, I[2]);
  for (let i = 3; i < 21; i += 6) { img.px(i, 17, EA[3]); img.px(i + 1, 17, EA[3]); }
});

const bootBench = () => mk(50, 24, (img) => {
  boards(img, 2, 8, 34, 4, { vert: false, bw: 4, seed: 3, b: 3 }); for (let i = 2; i < 36; i++) img.px(i, 8, WD[5]);
  for (const x of [5, 29]) { box(img, x, 12, 4, 11, WD, 2, { hi: 1 }); }
  bar(img, 7, 18, 24, 2, 2, WD);
  // two boot brushes, bristles up, and a blacking tin
  for (const x of [6, 20]) { box(img, x, 5, 10, 3, WD, 4, { hi: 1 }); for (let i = 1; i < 9; i += 2) for (let j = 0; j < 2; j++) img.px(x + i, 3 + j, RP[3 - (i % 4 === 1 ? 1 : 0)]); }
  box(img, 31, 5, 4, 3, I, 3, { hi: 1 }); img.px(32, 5, DP[1]);
  // a stave pail on the floor beside the bench
  pail(img, 43, 23, 11, 12, { water: true, bail: true });
});

const stoneTrough = () => mk(66, 28, (img) => {
  for (const x of [6, 48]) stoneBox(img, x, 16, 10, 10, { seed: x });
  box(img, 2, 5, 62, 12, ST, 3, { hi: 2 }); ashlar(img, 2, 5, 62, 12, { ch: 12, seed: 5, rim: false, b: 3 });
  for (let i = 2; i < 64; i++) { img.px(i, 5, ST[5]); img.px(i, 6, ST[4]); }
  for (let j = 6; j < 17; j++) img.px(63, j, ST[4]);
  bar(img, 2, 6, 3, 10, 2, ST); bar(img, 61, 6, 2, 10, 4, ST);
  // water stain below the rim, a lead spout at the left end, a moss foot
  for (let j = 8; j < 15; j++) { img.px(26, j, ST[2]); img.px(27, j, ST[2]); } for (let j = 8; j < 12; j++) img.px(41, j, ST[2]);
  box(img, 0, 8, 3, 3, I, 3); img.px(0, 11, WT[3]);
  moss(img, 6, 25, 10); moss(img, 48, 25, 10); gravel(img, 18, 26, 28, 2);
  for (let x = 17; x < 47; x++) img.px(x, 26, WD[0]);
});

const pailPair = () => mk(32, 18, (img) => {
  pail(img, 9, 17, 13, 13, { water: true, bail: true, R: WD, b: 3 });
  pail(img, 23, 17, 12, 12, { R: WD, b: 2 });
  rope(img, 18, 15, 19, 15);
});

const kitbagPair = () => mk(44, 26, (img) => {
  // a standing canvas kit-bag: tubular, strap and buckle; and a slumped one
  const bag = (cx, yb, w, h, slump) => { for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = w / 2 * (slump ? (0.7 + 0.3 * Math.sin(t * Math.PI * 0.8)) : 0.9 + 0.08 * Math.sin(t * Math.PI)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = 2 + Math.round(cylTn(u)); if (j < 2) tn += 1; if (j === h - 1) tn -= 1; if ((x + Math.floor(j / 6)) % 7 === 3 && j % 5 < 3) tn -= 1; img.px(x, yb - h + j, idx(LM, tn)); } } };
  bag(12, 25, 18, 24, false); bag(32, 25, 24, 14, true);
  for (const [x0, x1, y] of [[3, 21, 8], [3, 21, 18]]) for (let x = x0; x < x1; x++) img.px(x, y, RP[1]);
  bar(img, 11, 7, 3, 12, 2, WD); box(img, 10, 12, 5, 3, I, 3, { hi: 1 });
  for (let x = 22; x < 43; x += 1) if (x % 6 < 3) img.px(x, 19, RP[1]);
  rope(img, 24, 14, 29, 12);
});
const cylTn = (u) => (u < 0.1 ? -2 : u < 0.26 ? -1 : u < 0.56 ? 0 : u < 0.8 ? 1 : 2);

const drillPost = () => mk(24, 66, (img) => {
  stoneBox(img, 3, 59, 18, 6, { seed: 8 });
  cylV(img, 8, 8, 8, 52, WD, 3, { grain: true, seed: 2 });
  // the pad: a rope-bound bundle of straw and sacking at striking height (22..46 over the floor)
  for (let j = 18; j < 40; j++) { const hw = 7 - (j < 21 || j > 36 ? 1 : 0); for (let x = 12 - hw; x < 12 + hw; x++) { const u = (x + 0.5 - (12 - hw)) / (2 * hw); img.px(x, j, idx(HY, 2 + Math.round(cylTn(u)) + (j > 36 ? -1 : 0))); } }
  for (const y of [21, 26, 31, 36]) for (let x = 5; x < 19; x++) img.px(x, y, (x + y) % 4 < 2 ? RP[2] : RP[3]);
  for (let k = 0; k < 12; k++) img.px(6 + ((k * 7) % 12), 18 + ((k * 5) % 20), RP[1]);
  box(img, 6, 6, 12, 3, WD, 4, { hi: 1 }); for (let j = 4; j < 6; j++) for (let x = 8; x < 16; x++) img.px(x, j, WD[3]);
  bar(img, 7, 52, 10, 2, 3);
});

const quintain = () => mk(60, 110, (img) => {
  stoneBox(img, 8, 101, 22, 8, { seed: 9 });
  cylV(img, 14, 12, 10, 90, WD, 3, { grain: true, seed: 5 });
  box(img, 12, 10, 14, 4, WD, 4, { hi: 2 });
  // the arm: a horizontal beam pivoting on an iron pin at the post head (bottom edge 102 over the floor); a plank board on its left end, a small sandbag on a short rope at its right end (lowest edges 91 and 91)
  box(img, 2, 2, 52, 5, WD, 3, { hi: 2 }); bar(img, 17, 1, 4, 10, 3);
  box(img, 1, 4, 4, 14, WD, 4, { hi: 1 }); for (let j = 6; j < 16; j += 3) img.px(3, j, WD[2]);
  rope(img, 50, 7, 50, 10); rope(img, 51, 7, 51, 10);
  for (let j = 10; j < 19; j++) { const t = (j - 10) / 8, hw = 4.5 * (0.6 + 0.4 * Math.sin(Math.min(1, t * 1.3 + 0.1) * Math.PI * 0.6)); for (let x = Math.round(51 - hw); x < Math.round(51 + hw); x++) { const u = (x + 0.5 - (51 - hw)) / (2 * hw); img.px(x, j, idx(LM, 2 + Math.round(cylTn(u) * 0.8) - (j > 16 ? 1 : 0))); } }
  for (let x = 48; x < 55; x++) img.px(x, 12, RP[2]);
  gravel(img, 4, 108, 24, 4);
});

const targetButt = () => mk(64, 70, (img) => {
  // a stepped turf bank at the back; a timber frame; a straw-and-canvas face with three muted rings
  for (let j = 0; j < 64; j++) { const hw = 30 - Math.max(0, Math.round((j < 8 ? (8 - j) * 1.1 : 0))), x0 = 32 - hw, x1 = 32 + hw; for (let x = x0; x < x1; x++) { const grassy = j < 7 || (j < 12 && H(x >> 1, j, 4) > 0.7); img.px(x, 4 + j, grassy ? GR[1 + (H(x, j, 8) > 0.6 ? 1 : 0)] : idx(EA, 2 + (j > 52 ? -1 : 0) + (H(x >> 2, j >> 1, 3) > 0.8 ? 1 : 0))); } }
  for (let j = 3; j < 10; j++) img.px(60 - j + 3, 4 + j, GR[3]);
  for (const x of [8, 53]) { cylV(img, x, 14, 4, 54, WD, 3); }
  box(img, 7, 12, 50, 4, WD, 4, { hi: 2 }); box(img, 7, 62, 50, 4, WD, 3, { hi: 1 });
  // the face: a disc 36 across of straw rings, three bands in slate and bone
  const cx = 32, cy = 38;
  for (let y = cy - 18; y <= cy + 18; y++) for (let x = cx - 18; x <= cx + 18; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > 18) continue; const lit = (x - cx) * 0.6 - (y - cy) * 0.8; let c = d < 4 ? BN[2] : d < 7 ? HM[2] : d < 11 ? BN[1] : d < 14 ? HM[2] : d < 16.5 ? idx(HY, 2) : HY[1]; if (d > 15.6) c = RP[2]; if (lit > 12 && d > 10) c = idx([c], 0); img.px(x, y, c); }
  for (let x = cx - 18; x < cx + 18; x += 2) for (const y of [cy - 20, cy + 20]) void 0;
  rod(img, 26, 36, 38, 40, I, 3, 1);
  gravel(img, 2, 69, 60, 6);
});

const staveStack = () => mk(36, 108, (img) => {
  stoneBox(img, 2, 98, 14, 8, { seed: 3 });
  cylV(img, 5, 36, 8, 63, WD, 2, { grain: true, seed: 7 });
  box(img, 4, 34, 10, 3, WD, 3, { hi: 1 });
  // four unheaded ash staves leaning on the post in stepped runs, back to front, blunt tops; lashed with rope at 44 and 54 over the floor
  for (let k = 3; k >= 0; k--) { const yt = 6 + k * 3, xt = 11 + k * 2, xb = 17 + k * 4;
    for (let y = yt; y < 100; y++) { const t = (y - yt) / (100 - yt), x = Math.round(xt + (xb - xt) * t); img.px(x, y, WD[1]); img.px(x + 1, y, WD[k % 2 ? 3 : 2]); img.px(x + 2, y, WD[k % 2 ? 4 : 3]); img.px(x + 3, y, WD[5 - (k % 2)]); }
    for (let i = 0; i < 4; i++) img.px(xt + i, yt, WD[5]); }
  for (const y of [46, 56]) for (let x = 7; x < 26 + (y > 50 ? 1 : 0); x++) img.px(x, y, x % 3 === 0 ? RP[2] : RP[3]);
  gravel(img, 2, 106, 32, 4);
});

const hitchRail = () => mk(72, 48, (img) => {
  stoneBox(img, 3, 41, 12, 6, { seed: 2 }); stoneBox(img, 56, 41, 12, 6, { seed: 3 });
  for (const x of [6, 59]) { cylV(img, x, 14, 6, 28, WD, 3, { grain: true, seed: x }); box(img, x - 1, 12, 8, 3, WD, 4, { hi: 1 }); }
  cylH(img, 2, 28, 68, 5, WD, 3, { grain: true }); for (let x = 3; x < 70; x++) img.px(x, 28, WD[5]);
  bar(img, 5, 26, 3, 9, 3); bar(img, 58, 26, 3, 9, 3);
  // an iron ring on a staple, the leather rein-loop worn pale
  for (let j = 0; j < 7; j++) { const hw = Math.sqrt(Math.max(0, 1 - ((j - 3) / 3.4) ** 2)) * 3.4; img.px(Math.round(26 - hw), 33 + j, I[3]); img.px(Math.round(26 + hw), 33 + j, I[4]); }
  img.px(25, 32, I[3]); img.px(26, 32, I[4]); img.px(26, 40, I[3]);
});

export const ITEMS = [
  item('sc_f_boot_scraper', 'A boot scraper: an iron blade on two pins set in a cut stone block, 17 tall', 'floor', bootScraper),
  item('sc_f_boot_bench', 'A low deal cleaning bench with two boot brushes and a blacking tin, a stave pail beside it', 'floor', bootBench),
  item('sc_f_stone_trough', 'A hewn stone water trough on two stone piers, 60 long, rim at 21, a lead spout and moss at the feet', 'floor', stoneTrough),
  item('sc_f_pail_pair', 'Two stave pails, one filled, one with its bail up', 'floor', pailPair),
  item('sc_f_kitbag_pair', 'Two plain canvas kit-bags, one standing strapped, one slumped (no figure)', 'floor', kitbagPair),
  item('sc_f_drill_post', 'A drill post (pell): a 58 timber post with a rope-bound straw pad on a base stone', 'floor', drillPost),
  item('sc_f_quintain', 'A quintain: a 108 post with a swinging arm, a plank board at one end and a small sandbag hung from the other (both lowest edges 91)', 'floor', quintain),
  item('sc_f_target_butt', 'A turf-and-timber target butt, 56 wide x 64 tall, a straw face with three muted rings in slate and bone', 'floor', targetButt),
  item('sc_f_stave_stack', 'Unheaded ash staves lashed against a drill post, 104 tall', 'floor', staveStack),
  item('sc_f_hitch_rail', 'A hitching rail: two posts on stone footings, a rail at 34 and an iron ring', 'floor', hitchRail),
];
