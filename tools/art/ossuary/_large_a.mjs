// The Ossuary Catacombs, LARGE builder. ROSTER (large 9, extras 23). Floor line = the last row; heights in px over it (Straker 64).
// LARGE (the showpieces; each a working thing at real size, the monks' bone architecture and the diggers' trade):
//  lg_bone_chandelier  ceil 104x124  a corona of bone hung on its chain: a ceiling plate and eye, a chain down to an iron crown, three
//                                    suspension chains to a ring seen edge-on (long-bone rails lashed with iron collars, a course of skulls
//                                    between them, turning away at the ends), four S-arms of long bones jointed with vertebrae, each to an
//                                    iron pan with a clay oil lamp (flames at the wicks), vertebra swags, a tapering vertebra pendant
//  lg_sarcophagus      floor 104x72  a strigilated peperino sarcophagus (84 x 32, lid 9) on a two-step plinth: fluted corner pilasters, S-flutes
//                                    meeting at a shell clipeus, a frieze lid with palmette acroteria LEVERED UP at one end by an iron bar
//                                    on a wedge (the dark inside and a bone end show in the gap); a crack, a chipped plinth, tufa crumbs
//  lg_bone_monstrance  floor 72x118  a monstrance of bone (dull, never gold) on a peperino pedestal (top 41) under a wine cloth: a pelvis
//                                    foot, a stem of vertebrae with a knop, a glass lunette with its relic in a bead ring of vertebrae, a
//                                    sunburst of long bones and ribs, a small cross of two bones
//  lg_bell_frame       (b)   the sexton's bell frame (the castle's BELL): oak posts on pad stones, sill, raking braces, a headstock in iron
//                                    bearings, a bronze bell (lip 58) with its clapper, an iron lever and the rope down to a striped sally
//  lg_ossuary_stack    (b)   a stack of lidded stone ossuaries (chip-carved rosettes, zigzag borders, gabled and vaulted lids) on bearers,
//                                    the top one open (its lid leant against the stack), long-bone ends packed inside
//  lg_arcosolium       (b)   an arcosolium cut in the tufa: a painted rim round the arch, the lunette frescoed with a kantharos, vines
//                                    and two doves (flaking), the tomb chest under it with its mensa slab (top 40), a broken hole in its front
//  lg_skull_rack       (c)   the charnel rack of named skulls: an oak rack of three shelves under a pent board, painted skulls (wreaths of
//                                    green earth, red roses, worn names on the brows), long bones stacked crosswise in its foot
//  lg_shoring_frame    (c)   a cracked tufa reinforcing arch (voussoirs, impost blocks, a dropped keystone) on rock-cut piers, held by
//                                    an oak shoring frame (sole plate, two props, head-tree, struts, folding wedges); an oil lamp hung from
//                                    a spike on a prop (lowest edge 88, flames); fallen tufa at the foot
//  lg_spoil_cart       (c)   the diggers' tipping hand-cart, parked tipped back (shafts up to 76): plank box with iron corner plates on
//                                    a solid plank wheel (iron tyre, battens, nave), the spoil spilt from the tail into a heap, a fossor's
//                                    pick leant on the wheel, a wicker basket of spoil
// EXTRAS (_extras_a..d): decals 10, trims 6, columns 5, lights 2; roster in _extras_a.mjs.
import { mk, lg, hl, vl, rc, on, box, shape, bx, cy, cH, shade, step, tufa, lump, spoil, knob, boneGrid, boneCourses, skull, skullCourse, longBone, boneCurve, vertebra, garland,
  stone, moulding, post, beam, strut, bar, rivet, ring, rust, chain, lamp, pan, bell, wicker, drape, crack, soot, chainS,
  H, cl, idx, TF, BN, DS, PL, CY, FR, OC, VG, LF, DP, WD, BK, I, BZ, FL, DT, RU, CP, E, Z, Img } from './_large_kit.mjs';

// ---------------------------------------------------------------- the bone chandelier
// one S-arm: a jointed bone scroll through pts (a knuckle at each joint), ending in a socket under an iron pan with a clay lamp on it;
// returns the flame point
function arm(img, pts, dir, b = 4) {
  boneCurve(img, pts, { w: 3, b, knuckles: true, joints: 7 });
  const [lx, ly] = pts[pts.length - 1]; boneGrid(img, ['.sx.', 'soxx', 'ssox'], lx - 2, ly - 2, { d: b - 4 }); pan(img, lx, ly - 3, 9);
  return lamp(img, lx - 4, ly - 4, { dir }); }
const chandelier = () => mk(104, 124, (img) => {
  const cx = 52, fl = [];
  // the ceiling plate and its eye; the chain down to the crown
  box(img, cx - 6, 0, 12, 3, I, 2, { hi: 1 }); rivet(img, cx - 5, 0); rivet(img, cx + 3, 0); ring(img, cx, 5, 2, I, 3);
  chain(img, cx, 8, 44);
  // the crown: an iron collar with lugs for the three suspension chains
  box(img, cx - 7, 44, 14, 4, I, 2, { hi: 2 }); hl(img, cx - 6, 47, 12, I[1]); for (const x of [cx - 7, cx + 6]) { img.px(x, 48, I[3]); img.px(x, 49, I[2]); }
  // the suspension chains: left and right to the ring's ends, the front one straight down to its middle
  chainS(img, cx - 7, 50, cx - 27, 66, I, 1); chainS(img, cx + 6, 50, cx + 26, 66, I, 1); chain(img, cx, 49, 66);
  // the corona seen edge-on: long-bone rails top and bottom, a course of skulls between, the ends curving away (the left into shade)
  const x0 = cx - 29, w = 58;
  rc(img, x0 + 1, 69, w - 2, 15, BN[1]);
  skullCourse(img, x0 + 1, 71, w - 2, { seed: 11, edgeTurn: true, gap: 1, lit: (x) => (x < x0 + 9 ? -1 : 0), crown: 0.75 });
  for (const yy of [68, 83]) { for (let k = 0; k < 4; k++) longBone(img, x0 + 3 + k * 14, yy, x0 + 13 + k * 14, yy, { w: 3, b: yy === 68 ? 4 : 3, crown: yy === 68 && k > 1 });
    for (let k = 0; k <= 4; k++) { const X = x0 + 1 + k * 14 - (k === 4 ? 1 : 0); box(img, X - 1, yy - 2, 3, 4, I, 2, { hi: 1 }); } }
  shade(img, x0, 66, 3, 22, -1);
  // the arms: the outer pair from under the ring's ends, out and up; the front pair from its foot, down, forward and up
  fl.push(arm(img, [[x0 + 5, 85], [x0 - 3, 94], [x0 - 12, 90], [x0 - 15, 79]], -1, 4));
  fl.push(arm(img, [[x0 + w - 5, 85], [x0 + w + 3, 94], [x0 + w + 12, 90], [x0 + w + 15, 79]], 1, 4));
  fl.push(arm(img, [[cx - 10, 86], [cx - 13, 97], [cx - 20, 101], [cx - 23, 94]], -1, 4));
  fl.push(arm(img, [[cx + 9, 86], [cx + 12, 97], [cx + 19, 101], [cx + 22, 94]], 1, 4));
  // the pendant: a sacrum boss under the ring, vertebrae tapering to one iron finial (one tail, nothing that reads as a figure)
  boneGrid(img, ['.sooxxx.', 'soooxxxx', '.sooxxx.', '..soox..', '...sx...'], cx - 4, 86, { d: 0 });
  let y = 91; for (const s of [0, 0, 1, 0, 1, 1]) { y += vertebra(img, cx, y, { s }); }
  bar(img, cx - 1, y, 2, 4, 3); img.px(cx, y + 4, I[2]);
  return fl.filter(Boolean); });

// ---------------------------------------------------------------- the sarcophagus
// a fluted pilaster x..x+w from y0 to y1 (the flutes dark grooves, the fillets between lit on their right)
function pilaster(img, x, y0, y1, w) { for (let j = y0; j <= y1; j++) for (let i = 0; i < w; i++) { const p = (i - 1) % 3; let t = 5; if (i === 0) t = 4; else if (i === w - 1) t = 6; else if (p === 0) t = 3; else if (p === 1) t = 4; else t = 5; if (j === y0 || j === y1) t = j === y0 ? 6 : 4; img.px(x + i, j, idx(DS, t - (j > y1 - 3 && t > 4 ? 0 : 0))); } }
// strigils: S-flutes across x0..x1 between y0 and y1, leaning toward `dir` (+1: their middles swing right), pitch 3: a dark groove, a lit ridge
function strigils(img, x0, x1, y0, y1, dir) { const hh = y1 - y0;
  for (let j = y0; j <= y1; j++) { const v = (j - y0) / hh, sh = Math.round(dir * 3.2 * Math.sin((v - 0.5) * Math.PI)), up = dir * Math.cos((v - 0.5) * Math.PI) * (v < 0.5 ? 1 : -1);
    for (let X = x0; X <= x1; X++) { const p = ((X - x0 - sh) % 3 + 3) % 3; let t = p === 0 ? 3 : p === 1 ? (v < 0.25 ? 6 : 5) : 4; if (j === y0 || j === y1) t = 4; img.px(X, j, idx(DS, t)); } } }
const sarcophagus = () => mk(104, 72, (img) => {
  const yb = 71;
  // the plinth: two steps of peperino, the lower one chipped at its left end
  stone(img, 3, 66, 98, 6, { b: 4, seed: 3 }); for (const x of [30, 62, 88]) vl(img, x, 67, 4, DS[2]);
  stone(img, 7, 61, 90, 5, { b: 4, seed: 4 }); for (const x of [40, 74]) vl(img, x, 62, 3, DS[2]);
  clr4(img, 3, 66); clr4(img, 4, 66);
  // the chest: base moulding, a field between corner pilasters, a top moulding
  stone(img, 10, 29, 84, 32, { b: 4, seed: 6, tool: false, nicks: false });
  moulding(img, 9, 55, 86, [2, 0, -1, 1, 0, -2], DS, 4);
  moulding(img, 9, 29, 86, [3, 1, -1, -2, 0], DS, 4);
  pilaster(img, 11, 34, 54, 8); pilaster(img, 85, 34, 54, 8);
  strigils(img, 20, 44, 35, 53, 1); strigils(img, 60, 84, 35, 53, -1);
  // the clipeus in the middle: a round shield with a raised rim and a scallop shell, its ribs fanning up from the hinge
  const mx = 52, my = 44;
  for (let y = my - 9; y <= my + 9; y++) for (let x = mx - 9; x <= mx + 9; x++) { const d = Math.hypot(x + 0.5 - mx, y + 0.5 - my); if (d > 8.6) continue; const l = (x + 0.5 - mx) * 0.6 - (y + 0.5 - my) * 0.8;
    if (d > 6.8) img.px(x, y, idx(DS, 5 + (l > 2 ? 1 : l < -3 ? -1 : 0) + (d > 7.8 ? -1 : 0)));
    else { const a = Math.atan2(y + 0.5 - (my + 5), x + 0.5 - mx), rib = Math.floor((a + Math.PI) / (Math.PI / 9)), ph = ((a + Math.PI) / (Math.PI / 9)) % 1; img.px(x, y, idx(DS, y > my + 4 ? 3 : ph < 0.3 ? 3 : ph > 0.7 ? 6 : 5)); } }
  for (let i = -2; i <= 2; i++) img.px(mx + i, my + 5, DS[i > 0 ? 6 : 4]);
  // under the shell, two small cornucopias spilling toward it (worn): lit curls
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) img.px(mx + s * (4 + k), 54 - Math.round(Math.sin(k / 4 * Math.PI) * 2), DS[s > 0 ? 6 : 5]);
  // weather: a crack down through the right strigils from the top moulding, the arris nicked, damp at the foot
  crack(img, 70, 30, 24, 0.3, 1, { seed: 5 });
  for (let i = 10; i < 94; i++) for (let j = 58; j < 61; j++) if (H(i >> 1, j, 9) > 0.6) on(img, i, j, step(img.get(i, j), -1));
  // the lid, levered up at its right end: drawn column by column at its own slope (a 9 px frieze with palmette acroteria at the corners)
  const lx0 = 8, lx1 = 96, lift = 7, ly = 20, yAt = (x) => Math.round(ly - (x - lx0) / (lx1 - lx0) * lift);
  // the dark gap the lift opens (the chest is open behind its top), a bone end inside, the wedge and the bar
  for (let x = lx0 + 30; x < 94; x++) { const g = 29 - (yAt(x) + 9); for (let j = 0; j < g; j++) img.px(x, 29 - 1 - j, DP[0]); }
  knob(img, 78, 25, 0, { d: -2, dim: true }); knob(img, 84, 26, 1, { d: -2, dim: true });
  for (let x = lx0; x <= lx1; x++) { const top = yAt(x); for (let j = 0; j < 9; j++) { let t = j === 0 ? 7 : j === 1 ? 5 : j === 2 ? 3 : j === 8 ? 3 : j === 7 ? 5 : 4; if (x === lx1) t += 1; if (x === lx0) t -= 1; img.px(x, top + j, idx(DS, t)); } }
  // a sunk tabula with dovetail ears in the lid's middle, its inscription worn to nothing but a few strokes
  for (let x = 40; x <= 64; x++) { const top = yAt(x); for (let j = 3; j <= 6; j++) img.px(x, top + j, idx(DS, x === 40 || j === 3 ? 2 : x === 64 || j === 6 ? 5 : 3)); }
  for (const [x, d] of [[38, -1], [66, 1]]) { const top = yAt(x); img.px(x, top + 4, DS[2]); img.px(x, top + 5, DS[2]); img.px(x + d, top + 4, DS[3]); img.px(x + d, top + 5, DS[3]); }
  for (const [x, w] of [[43, 3], [48, 4], [54, 2], [58, 3]]) { const top = yAt(x); hl(img, x, top + 4, w, DS[1]); }
  // the acroteria: a block at each end rising 4 over the lid, a palmette carved on its face
  for (const [ax, r] of [[lx0, 0], [lx1 - 9, 1]]) { const top = yAt(ax + 5) - 4; stone(img, ax, top, 10, 6, { b: 5, tool: false, nicks: false }); img.px(ax + 4, top + 1, DS[3]); img.px(ax + 5, top + 1, DS[6]); for (const s of [-1, 1]) { img.px(ax + 4 + s * 2 + (s > 0 ? 1 : 0), top + 2, DS[s > 0 ? 6 : 4]); img.px(ax + 4 + s * 3 + (s > 0 ? 1 : 0), top + 3, DS[s > 0 ? 6 : 4]); } }
  // the wedge (oak, a triangle) in the gap near the right end, the iron bar under the lid's lip, its end resting on the plinth
  shape(img, (s) => s.poly([[86, 29], [96, 29], [96, 23]], 1), { 1: bx(WD, 3, { hi: 1 }) });
  for (let k = 0; k < 26; k++) { const X = 96 + Math.round(k * 0.18), Y = 24 + k; img.px(X, Y, I[3]); img.px(X + 1, Y, I[4]); } bar(img, 95, 23, 4, 2, 3); for (let i = 0; i < 3; i++) img.px(100 + i, 50 + i, I[2]);
  // tufa crumbs at the foot of the plinth
  for (const [x, w, h, s] of [[2, 6, 2, 1], [9, 4, 2, 2], [98, 5, 3, 3]]) lump(img, x + (w >> 1), yb + 1, w, h, { seed: s, b: 4 });
});
function clr4(img, x, y) { img.px(x, y, 0); img.px(x, y + 1, 0); img.px(x + 1, y, 0); }

// ---------------------------------------------------------------- the bone monstrance
// a pelvis seen from the front as the monstrance's foot: the two iliac wings flaring, the sacrum between, the obturator holes dark
const PELVIS = [
  '.ssoox........sooxx.',
  'sooooxx......soooxx*',
  'soooooxx....sooooxxx',
  '.soooooxxssoooooxxx.',
  '..sooookhhhkooooxx..',
  '...soohkoxokhooxx...',
  '...sokksooskkoox....',
  '....sssh..hssso.....',
];
const monstrance = () => mk(72, 118, (img) => {
  const cx = 36, yb = 117;
  // the pedestal: a base block, the die with a sunk panel, a cap; peperino
  stone(img, 14, 105, 44, 13, { b: 4, seed: 2 }); moulding(img, 15, 103, 42, [1, 0, -1], DS, 5);
  stone(img, 19, 81, 34, 22, { b: 5, seed: 5 });
  for (let j = 85; j < 99; j++) for (let i = 23; i < 49; i++) img.px(i, j, idx(DS, i === 23 || j === 85 ? 3 : i === 48 || j === 98 ? 6 : 4));
  // in the panel a plain Latin cross carved in low relief, lit on its top and right edges
  box(img, 34, 86, 4, 12, DS, 5, { hi: 1 }); box(img, 30, 89, 12, 3, DS, 5, { hi: 1 });
  moulding(img, 15, 77, 42, [2, 1, -1, -2], DS, 5);
  // the cloth over the cap: wine, three tones, hanging over the front in pleats with a fringe
  drape(img, 18, 76, 36, 6, CP, 1, { p: 5, seed: 4 }); for (let i = 18; i < 54; i += 2) { img.px(i, 82, CP[1]); img.px(i, 83, CP[0]); }
  hl(img, 16, 76, 40, CP[2]);
  // the foot (a pelvis), the stem of vertebrae with a knop, a collar under the lunette's frame
  boneGrid(img, PELVIS, cx - 10, 68, { d: -1 });
  let y = 67; const stem = [1, 0, 1, 0, 'k', 0, 1, 0]; for (const s of stem) { if (s === 'k') { boneGrid(img, ['..sxx..', '.soxxx.', 'sooooxx', '.soooxx', '..sso..'], cx - 3, y - 5, { d: -1 }); y -= 5; continue; } y -= 3; vertebra(img, cx, y, { s, d: -1 }); }
  // the sunburst: straight rays of long bones and, between them, wavy rays of finger bones jointed in threes (none straight down: the stem)
  const sy = 30;
  for (let k = 1; k < 16; k++) { const a = -Math.PI / 2 + k * Math.PI / 8, ca = Math.cos(a), sa = Math.sin(a); if (sa > 0.8) continue;
    const lit = ca * 0.6 - sa * 0.8 > 0.1;
    if (k % 2 === 0) longBone(img, cx + ca * 12, sy + sa * 12, cx + ca * 23, sy + sa * 23, { w: 2, b: lit ? 4 : 3, crown: lit });
    else { const pts = []; for (let s2 = 0; s2 <= 3; s2++) { const r = 11.5 + s2 * 2.6, wob = (s2 % 2 ? 1 : -1) * 0.08; pts.push([cx + Math.cos(a + wob) * r, sy + Math.sin(a + wob) * r]); }
      boneCurve(img, pts, { w: 2, b: lit ? 4 : 3 }); for (const q of pts.slice(1, 3)) img.px(Math.round(q[0]), Math.round(q[1]), BN[2]); } }
  // the stem of the cross rising from the top of the frame
  longBone(img, cx, sy - 11, cx, sy - 15, { w: 2, b: 4, ends: false });
  // the bead ring of small vertebrae round the lunette
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2, X = Math.round(cx + Math.cos(a) * 9), Y = Math.round(sy + Math.sin(a) * 9), l = Math.cos(a) * 0.6 - Math.sin(a) * 0.8; boneGrid(img, ['so', 'sx'].map((r) => r), X - 1, Y - 1, { d: l > 0.3 ? 0 : -1 }); }
  // the lunette: a disc of dull smoky glass, a faint sheen along its upper right rim (no glint: never an eye or a gem); behind it the relic, a fragment of bone on a wine cushion
  for (let yy = sy - 7; yy <= sy + 7; yy++) for (let x = cx - 7; x <= cx + 7; x++) { const d = Math.hypot(x + 0.5 - cx, yy + 0.5 - sy); if (d > 7) continue; img.px(x, yy, d > 6 ? I[2] : d < 3.5 ? DP[2] : DP[1]); }
  rc(img, cx - 3, sy + 1, 7, 3, CP[1]); hl(img, cx - 3, sy + 1, 7, CP[2]); boneGrid(img, ['.sox', 'soxx'], cx - 2, sy - 1, { d: -1 });
  for (const [x, y] of [[cx + 2, sy - 5], [cx + 3, sy - 5], [cx + 4, sy - 4], [cx + 5, sy - 3]]) img.px(x, y, DP[3]);   // a dull sheen along the rim, no glint
  // the cross on top: two long bones, upright and across
  longBone(img, cx, sy - 27, cx, sy - 14, { w: 2, b: 4 }); longBone(img, cx - 5, sy - 23, cx + 5, sy - 23, { w: 2, b: 4 });
});

export const ITEMS = [
  lg('lg_bone_chandelier', 'The bone chandelier: a corona seen edge-on (long-bone rails lashed with iron collars round a course of skulls), hung on its chain from a ceiling eye by an iron crown and three suspension chains; four S-arms of jointed long bones carry iron pans and clay oil lamps (flames at the wicks); vertebra swags and a tapering vertebra pendant', 'ceil', chandelier),
  lg('lg_sarcophagus', 'A strigilated peperino sarcophagus on a two-step plinth: fluted corner pilasters, S-flutes meeting at a shell clipeus over two cornucopias, a frieze lid with palmette acroteria levered up at one end on an oak wedge by an iron bar (the dark inside and two bone ends show in the gap); a crack, a chipped plinth, tufa crumbs', 'floor', sarcophagus),
  lg('lg_bone_monstrance', 'A monstrance-shaped reliquary of bone (dull, never gold) on a peperino pedestal (top 41) under a fringed wine cloth: a pelvis foot, a stem of vertebrae with a knop, a dark glass lunette with its relic in a ring of vertebra beads, a sunburst of long bones and ribs, a cross of two bones; crossed bones cut shallow in the pedestal panel', 'floor', monstrance),
];
