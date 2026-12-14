// Rookeries scenery E: ten pieces hung from the ceiling or an overhang (the engine keeps 96 px clear under them; none is taller than 100).
//  sc_c_soffit_joists | sc_c_onion_strings | sc_c_pulley_block | sc_c_cobweb_corner | sc_c_lamp_chain (flames) | sc_c_rafter_net
//  sc_c_cradle_hook | sc_c_roof_hatch | sc_c_washing_cut | sc_c_eave_drip
import { AMB, AMD, mk, item, box, boards, rimOn, post, beam, bar, rod, rope, cloth, moss, tarpaper,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, SV, TAR, LIME } from './_scenery_kit.mjs';
import { arc } from './_scenery_a.mjs';
import { chainV } from '../deco/_brush.mjs';

const soffitJoists = () => mk(72, 22, (img) => {
  // the underside of a gallery: planks of the deck above, four joist ends 6 wide hanging 9 below them, a rim board along the front edge
  boards(img, 0, 0, 72, 8, { bw: 7, vert: false, seed: 3, nonail: true });
  for (const x of [6, 22, 38, 54]) { box(img, x, 7, 7, 10, SV, 3, { hi: 0 }); for (let j = 7; j < 17; j++) img.px(x + 6, j, SV[4]); for (let i = 0; i < 7; i++) img.px(x + i, 16, SV[1]); img.px(x + 3, 12, SV[1]); img.px(x + 3, 13, SV[1]); }
  box(img, 0, 6, 72, 3, SV, 2, { hi: 0 }); moss(img, 8, 17, 50, 2, 9);
});

const onionStrings = () => mk(46, 60, (img) => {
  // two pegs in a short beam, two ropes of plaited onions hanging from them, bulbs 6 across
  beam(img, 2, 0, 42, 6, SV, 3); for (const x of [10, 32]) { post(img, x, 6, 3, 4, WD, 3, { grain: false }); }
  for (const [x, n] of [[11, 7], [33, 5]]) { rope(img, x, 8, x, 8 + n * 6, 0, { th: 2 });
    for (let k = 0; k < n; k++) { const cy = 14 + k * 6 + (k % 2) * 0, cx = x + (k % 2 ? 4 : -3); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j * 1.0); if (d > 3.3) continue; img.px(cx + i, cy + j, idx(RU, 1 + (i > 0 && j < 1 ? 1 : 0) + (d > 2.4 ? 0 : 0) - (j > 1 ? 1 : 0))); } img.px(cx, cy - 4, WD[2]); } }
});

const pulleyBlock = () => mk(30, 60, (img) => {
  // a beam end under an eave with an iron eye, a wooden block (two cheeks, a sheave) on a short chain, a rope running over it and down to an iron hook
  beam(img, 2, 0, 26, 7, SV, 3); rimOn(img, 2, 0, 26, 1, SV, true, false); post(img, 12, 7, 6, 3, I, 3, { grain: false }); arc(img, 15, 13, 3, 3, 0, Math.PI * 2, I[4], I[2]);
  chainV(img, 15, 16, 24, I);
  box(img, 9, 24, 13, 16, WD, 3, { hi: 1 }); for (let j = 0; j < 16; j++) { img.px(15, 24 + j, WD[1]); img.px(16, 24 + j, WD[1]); }
  for (let j = 0; j < 10; j++) for (let i = 0; i < 6; i++) if (Math.hypot(i - 2.5, j - 4.5) < 4.2) img.px(12 + i, 27 + j, i > 3 ? I[4] : I[3]);
  box(img, 14, 26, 3, 2, I, 3);
  rope(img, 10, 30, 10, 50, 0, { th: 2 }); rope(img, 20, 30, 20, 40, 0, { th: 2 });
  rod(img, 10, 50, 10, 53, I, 3, 2); arc(img, 10, 55, 3, 3, Math.PI * 1.5, Math.PI * 2.8, I[4], null);
});

const cobweb = () => mk(40, 36, (img) => {
  // a corner web: radial threads from the corner (top-left) and sagging arcs between them, all one pixel thin, in a dull grey
  const R = [FB[1], FB[2]]; const cx = 0, cy = 0, rays = [[39, 2], [38, 11], [31, 23], [18, 33], [5, 35]];
  for (const [ex, ey] of rays) img.line(cx, cy, ex, ey, R[0]);
  for (let k = 1; k <= 4; k++) { const f = k / 4.6; for (let r = 0; r + 1 < rays.length; r++) { const ax = Math.round(rays[r][0] * f), ay = Math.round(rays[r][1] * f), bx = Math.round(rays[r + 1][0] * f), by = Math.round(rays[r + 1][1] * f); const mx = Math.round((ax + bx) / 2 - 1), my = Math.round((ay + by) / 2 - 1); img.line(ax, ay, mx, my, R[k % 2]); img.line(mx, my, bx, by, R[k % 2]); } }
  box(img, 0, 0, 8, 3, SV, 2, { hi: 0 });
});

const lampChain = () => mk(30, 72, (img) => {
  // a hooded lantern on 40 px of chain from a beam: ring plate, chain, a round-shouldered iron hood, glass panes with a dim rush flame
  box(img, 6, 0, 18, 5, SV, 3, { hi: 1 }); bar(img, 13, 5, 4, 3, 3); chainV(img, 15, 8, 40, I);
  box(img, 8, 40, 14, 4, I, 3, { hi: 2 }); box(img, 10, 38, 10, 3, I, 4, { hi: 1 }); img.px(15, 37, I[4]); img.px(14, 37, I[3]);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 12; i++) img.px(9 + i, 44 + j, i < 1 || i > 10 ? I[2 + (i > 5 ? 1 : 0)] : j > 12 ? I[1] : i < 3 ? HL[1] : i > 8 ? HL[2] : ((j > 6 && j < 10 && i > 4 && i < 7) ? AMB : (j > 3 && j < 13 && i > 2 && i < 8) ? AMD : HL[2]));
  box(img, 8, 60, 14, 3, I, 3, { hi: 1 }); bar(img, 14, 63, 2, 2, 3);
  return [[15, 51]];
});

const rafterNet = () => mk(54, 44, (img) => {
  // two rafter ends, a rope net slung between them by loops: crossing rope runs in a diamond mesh, a sagging bottom edge
  for (const x of [1, 43]) { box(img, x, 0, 10, 8, SV, 3, { hi: 0 }); rimOn(img, x, 0, 10, 1, SV, true, false); }
  rope(img, 10, 7, 44, 7, 3, { th: 2 });
  const edge = (i) => 8 + Math.round(Math.sin((i / 36) * Math.PI) * 30), x0 = 9;
  for (let i = 0; i < 36; i++) { const e = edge(i); for (let j = 0; j < e; j++) { const a = (i + j) % 6 === 0, b = (i - j + 600) % 6 === 0; if (a || b) img.px(x0 + i, 9 + j, RG[2 + (a && b ? 1 : 0)]); } }
  for (let i = 0; i < 36; i++) img.px(x0 + i, 9 + edge(i), RG[3]);
  for (let j = 0; j < 30; j++) { img.px(x0, 9 + j < 9 + edge(0) + 3 ? 9 + j : 0, RG[2]); }
  for (const x of [11, 40]) { rope(img, x, 5, x, 12, 0, { th: 2 }); }
});

const cradleHook = () => mk(24, 40, (img) => {
  // a beam stub with a screw eye, an S hook, and a short rope loop with a knot (the cradle's hanging line)
  box(img, 3, 0, 18, 6, SV, 3, { hi: 1 }); post(img, 11, 6, 3, 4, I, 3, { grain: false }); arc(img, 12, 13, 3, 3, 0, Math.PI * 2, I[4], I[2]);
  arc(img, 12, 21, 4, 5, Math.PI * 1.5, Math.PI * 2.5, I[3], null); arc(img, 12, 28, 4, 5, Math.PI * 0.5, Math.PI * 1.5, I[3], null);
  for (let k = 0; k < 2; k++) arc(img, 12, 32, 7 - k * 2, 6 - k * 2, 0, Math.PI, RG[2 + k], null); rod(img, 5, 32, 5, 34, RG, 2, 2); rod(img, 19, 32, 19, 34, RG, 2, 2); box(img, 10, 36, 5, 3, RG, 4, { hi: 1 });
});

const roofHatch = () => mk(48, 28, (img) => {
  // a roof hatch seen from below: a framed trap in the ceiling boards, plank leaf, strap hinges at one end, an iron ring pull hanging
  boards(img, 0, 0, 48, 6, { bw: 7, vert: false, seed: 5, nonail: true });
  box(img, 6, 4, 36, 14, SV, 3, { hi: 1 }); boards(img, 8, 6, 32, 10, { bw: 5, seed: 6, nonail: true }); for (let i = 7; i < 41; i++) img.px(i, 17, SV[1]);
  bar(img, 8, 8, 8, 2, 3); bar(img, 8, 13, 8, 2, 3); bar(img, 30, 10, 8, 2, 3);
  rod(img, 32, 12, 32, 16, I, 3, 2); arc(img, 32, 21, 4, 4, 0, Math.PI * 2, I[4], I[2]);
});

const washingCut = () => mk(72, 56, (img) => {
  // a washing line from two pegs in the ceiling edge: a taut cord and two flat sheets (hung straight), their hems 12 px under the cord's low point
  for (const x of [2, 63]) { box(img, x, 0, 6, 5, SV, 3, { hi: 0 }); post(img, x + 2, 5, 3, 5, WD, 3, { grain: false }); }
  rope(img, 5, 9, 66, 9, 3, { th: 2 });
  cloth(img, 9, 12, 26, 38, GM, 1, { ph: 1 }); cloth(img, 41, 12, 20, 30, FB, 1, { ph: 4 });
});

const eaveDrip = () => mk(66, 26, (img) => {
  // the underside of an eave board with a lead lining lip, three dark rain runs and a moss patch where it drips
  boards(img, 1, 0, 64, 8, { bw: 8, vert: false, seed: 7, nonail: true }); box(img, 0, 6, 66, 3, SV, 4, { hi: 0 }); for (let i = 1; i < 65; i++) img.px(i, 9, I[2]);
  for (const [x, h] of [[12, 12], [34, 8], [50, 14]]) for (let j = 0; j < h; j++) { img.px(x, 10 + j, BK[1 + (j > h - 4 ? 1 : 0)]); img.px(x + 1, 10 + j, BK[2]); }
  moss(img, 10, 9, 8, 2, 4); moss(img, 48, 9, 8, 2, 5);
});

export const ITEMS = [
  item('sc_c_soffit_joists', 'A gallery soffit: deck planks over four joist ends', 'ceil', soffitJoists),
  item('sc_c_onion_strings', 'Two ropes of onions on pegs in a short beam', 'ceil', onionStrings),
  item('sc_c_pulley_block', 'A pulley block hung under an eave beam with a rope and hook', 'ceil', pulleyBlock),
  item('sc_c_cobweb_corner', 'A cobweb in a ceiling corner', 'ceil', cobweb),
  item('sc_c_lamp_chain', 'A hooded lantern hung on a chain from a beam', 'ceil', lampChain),
  item('sc_c_rafter_net', 'A rope net slung between two rafter ends', 'ceil', rafterNet),
  item('sc_c_cradle_hook', 'A screw eye and S hook with a rope loop', 'ceil', cradleHook),
  item('sc_c_roof_hatch', 'A roof hatch seen from below, with an iron ring', 'ceil', roofHatch),
  item('sc_c_washing_cut', 'A washing line from two ceiling pegs with two flat sheets', 'ceil', washingCut),
  item('sc_c_eave_drip', 'An eave board underside with rain runs and moss', 'ceil', eaveDrip),
];
