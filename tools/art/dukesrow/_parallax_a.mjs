// Dukes' Row parallax, part A. THE ROSTER (22: 14 opaque, 8 silhouettes; 512 wide, wrapping; drawn with the bgobj painters so each landmark is one design):
//   opaque (a whole night behind a room, sky to floor line)
//    A  par_roofline_moon      THE MOON (the only one), over the near roof: a balustraded parapet, urns, chimney stacks smoking left, a lantern; far roofs
//    A  par_mansion_row        the street front of two great houses at life size: vermiculated ground, piano nobile, dim lit panes, a lamp on the party wall
//    A  par_garden_wall        warm narrow brick with espaliered pears between capped piers, a clairvoyée (iron grille in the wall) onto pleached limes
//    A  par_parterre_terrace   over a terrace balustrade with planted urns: the parterre's box cones and balls, the long garden front of the house beyond
//    B  par_topiary_walk       yew hedges with arches cut through them, hounds and peacocks clipped on the top, cones in Versailles boxes
//    B  par_lime_allee         two ranks of pleached limes (a near one, a far one) on their stilts, the vista down the middle to an urn
//    B  par_boiserie_salon     inside: gilt boiserie panels and plum damask between tall night windows, pier glasses, a dark landscape in a gilt frame
//    B  par_coach_yard         the coach-house range: wide arches (coaches dim inside), a clock turret, a pump, the stable doors
//    C  par_orangery           the orangery front: tall round-headed sashes with trees inside, orange trees set out in boxes along the walk
//    C  par_stair_hall         inside: an imperial stair rising both ways under a lantern, gilt rail, grey stone, niches with bronze urns
//    C  par_grotto             a rusticated grotto wall: tufa arches, shells, a gilt mask spouting into a long trough
//    D  par_gazebo_terrace     a terrace of lead-domed garden pavilions with trellised sides, linked by a balustrade, urns
//    D  par_duke_garden        the Duke's hunt in yew: clipped hounds running along a long hedge top after a clipped stag
//    D  par_terraces           the hanging gardens: terraces stepping up and away, each with its wall, flight and cones
//   silhouettes (alpha sky, an opaque foot)
//    D  par_sil_topiary_skyline  balls, cones, spirals and a peacock on the line of a hedge
//    E  par_sil_yews            tall clipped yews: Irish columns and cones, near and far
//    E  par_sil_belvedere       the belvedere on its mound (the bgobj's own design) among clipped cones
//    E  par_sil_velscour        THE CASTLE (the only one), far over the rooftops of the Row
//    E  par_sil_lime_rows       ranks of pleached limes going away
//    E  par_sil_dovecote_vane   the dovecote and its gilt dove vane (the bgobj's design) over a garden wall
//    E  par_sil_fountain_jets   the canal's jets rising and falling into their basins, a balustrade along the foot
//    E  par_sil_chimneys        the Row's roof line: chimney stacks, pots, parapets, smoke leaning left
import * as P from './_parallax_kit.mjs';
const { K, W, Tx, strip, wm, smoke, at, hash, pn, Ls, DR, STU, St, Gd, Ir, Dp, Cd, Sk, Bk, Gr, Fc, Fs, YEW, BOX, Lm, Hl, GG, Pl, Wd } = P;

// the stack of a great house: stucco shaft, a moulded cap, its pots in a row (lit right), from yb up h
function stack(B, cx, yb, h, w = 22, pots = 3, sd = 1) { K.chimney(B, cx, yb, w, h, { b: 2.6 }); const x0 = Math.round(cx - w / 2); for (let j = 0; j < 4; j++) for (let x = x0 - 2; x < x0 + w + 2; x++) B.px(x, yb - h - 4 + j, at(DR, 2.6 + (j === 0 ? 1 : j === 3 ? -1 : 0) + (x === x0 + w + 1 ? 0.6 : 0)));
  for (let i = 0; i < pots; i++) { const px = Math.round(x0 + (i + 0.5) * w / pots), ph = 7 + ((i + sd) % 2) * 2; for (let y = yb - h - 4 - ph; y < yb - h - 4; y++) for (let x = px - 2; x < px + 2; x++) B.px(x, y, at(Fc, 1.6 + (x === px + 1 ? 0.8 : x === px - 2 ? -0.7 : 0) + (y === yb - h - 4 - ph ? 0.6 : 0))); B.px(px - 1, yb - h - 4 - ph, Dp[0]); B.px(px, yb - h - 4 - ph, Dp[0]); }
  return yb - h - 13; }
// a lantern over a stair (a square open turret with arched lights, a lead ogee cap, a ball): the dovecote's glover writ large
function lantern(B, cx, yb, w = 30, h = 24) { const x0 = Math.round(cx - w / 2); for (let y = yb - h; y < yb; y++) for (let x = x0; x < x0 + w; x++) { const lx = x - x0, op = [[4, 11], [w - 11, w - 4]].some(([a, b2]) => lx >= a && lx < b2), oy = y - (yb - h); let c = at(DR, 2.5 + (lx >= w - 2 ? 0.8 : lx < 2 ? -0.7 : 0) + (oy === 0 ? 1 : 0)); if (op && oy > 5 && oy < h - 3) { const oc = lx < w / 2 ? 7.5 : w - 7.5, ry = oy - 9; if (!(ry < 0 && (lx + 0.5 - oc) ** 2 + (ry * 1.1) ** 2 > 12.5)) c = Dp[0]; } B.px(x, y, c); }
  const ch = 20; for (let j = 0; j < ch; j++) { const y = yb - h - 1 - j, hw = (w / 2 + 3) * K.ogeeW(j / ch) + 1; for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; B.px(x, y, at(Ir, 2 + (u > 0.2 ? 1 : u < -0.45 ? -1 : 0) + (j === 0 ? -1 : 0))); } }
  K.ballFinial(B, cx, yb - h - ch, 7, { gilt: true }); }
// a far block of the Row (the top of a house over the near roofs): stucco with a cornice, attic sashes (a few lit), a parapet or balustrade, stacks behind
function farBlock(B, x0, w, top, H, o = {}) { const sd = o.seed ?? x0 + 3; if (o.stacks) for (const [dx, h] of o.stacks) stack(B, x0 + dx, top, h, 18, 2, sd + dx);
  K.stucco(B, x0, top + 6, x0 + w, H, { b: 2.6, seed: sd, ox: x0 }); K.band(B, x0, x0 + w, top, 'cornice', { ov: 2, seed: sd });
  if (o.bal) K.balustrade(B, x0, x0 + w, top, { h: 26, dw: 10, n: 4, pitch: 7, seed: sd }); else for (let y = top - 10; y < top; y++) for (let x = x0; x < x0 + w; x++) B.px(x, y, at(DR, 2.4 + (y === top - 10 ? 1.1 : 0) + (x === x0 + w - 1 ? 0.6 : 0)));
  for (let i = 0; i < w / 64; i++) { const cx = x0 + 32 + i * 64; K.sash(B, cx, top + 18, 22, 34, { head: 'key', lit: hash(cx, 2, sd) > 0.62, seed: sd + i }); } }

// 1: THE MOON over the near roof. The near parapet's dies fall every 64 (urns on every other, so 128), the stacks every 256; the far roofs are five blocks of
// 64..128 that close the 512 ring; smoke leans left off both stacks
const roofline = strip(256, { moon: [384, 60, 17], clouds: [[100, 6, 3, 270, 220], [146, 9, 5, 0, 512]], nStars: 26, starY: 130, seed: 4 }, [
  { t: 0.62, fn: (B, H) => { for (const [x0, w, top, o] of [[0, 128, 166, { bal: true, stacks: [[24, 26]] }], [128, 64, 150, { stacks: [[44, 30]] }], [192, 128, 172, { bal: true }], [320, 96, 158, { stacks: [[20, 22], [70, 28]] }], [416, 96, 168, { bal: true }]]) farBlock(B, x0, w, top, H, o); } },
  { t: 0.14, fn: (B, H) => { const yC = 228;
    for (const cx of [96, 352]) stack(B, cx, yC - 30, 48, 26, 3, cx); lantern(B, 224, yC - 30, 34, 26);
    K.stucco(B, 0, yC + 8, 512, H, { b: 2.8, seed: 41 }); for (let i = 0; i < 8; i++) K.sash(B, 32 + i * 64, yC + 20, 24, 40, { head: i & 1 ? 'seg' : 'tri', lit: i === 2 || i === 5, seed: 40 + i });
    K.band(B, -4, 516, yC, 'cornice', { ov: 3, seed: 42 }); const dies = K.balustrade(B, -3, 515, yC - 2, { h: 32, dw: 14, n: 6, pitch: 8, seed: 43 }); dies.forEach((dx, i) => { if (i % 2 === 0) K.urn(B, dx, yC - 34, 18, {}); });
    K.moss(B, 0, yC - 36, 512, yC - 28, 0.04, 9); } },
  { post: (T) => { smoke(T, 88, 143, 80, { seed: 2 }); smoke(T, 344, 143, 64, { seed: 5 }); } },
]);

// 2: THE STREET FRONT of two great houses, 256 each on 64 bays: left, vermiculated with arched ground windows and a pedimented doorcase; right, plain
// rusticated, a pediment over its middle bays; the party wall falls on 256 and the seam on 0, both on quoins. Through the left house's balusters, far roofs
const mansionRow = strip(256, { nStars: 10, starY: 18, seed: 7, bot: 3.2, y1: 60 }, [
  { t: 0.58, fn: (B, H) => { for (const [x0, w, top, o] of [[0, 192, 14, { stacks: [[30, 14], [150, 12]] }], [192, 128, 6, {}], [320, 192, 12, { stacks: [[100, 10]] }]]) farBlock(B, x0, w, top, H, o); } },
  { t: 0.1, fn: (B, H) => {
    K.mansion(B, { x0: 0, w: 256, yb: H, bays: 4, st: [92, 100, 0], door: 1, doorKind: 'aedicule', lit: ['0,1', '3,1', '2,0'], heads: ['tri', 'seg'], crown: 'balustrade', bh: 28, uh: 14, bn: 4, chim: [[34, 22, 16], [222, 22, 16]], seed: 11, steps: 2 });
    K.mansion(B, { x0: 256, w: 256, yb: H, bays: 4, st: [92, 100, 0], door: 2, doorKind: 'gibbs', rust: 'plain', lit: ['1,1', '0,0'], heads: ['key', 'key'], crown: 'cornice', ped: [1, 2], chim: [[20, 30, 16]], seed: 23, steps: 2 });
    // the lamp on the party wall: an iron bracket at 104 over the walk, a lantern hung from it, its glass dim (a lamp, kept low)
    const ly = H - 112; for (let x = 256; x < 272; x++) { B.px(x, ly, Ir[2]); B.px(x, ly + 1, Ir[1]); } for (let k = 0; k < 8; k++) B.px(258 + k, ly + 2 + Math.round(k * 0.8), Ir[2]); B.px(271, ly + 2, Ir[3]);
    for (let y = ly + 3; y < ly + 15; y++) for (let x = 267; x < 275; x++) { const e = x === 267 || x === 274 || y === ly + 3 || y === ly + 14; B.px(x, y, e ? (x === 274 ? Ir[3] : Ir[1]) : y < ly + 8 ? GG[1] : GG[0]); } for (let x = 266; x < 276; x++) B.px(x, ly + 2, Ir[2]); B.px(270, ly + 1, Gd[1]); B.px(271, ly + 1, Gd[2]); } },
]);

// 3: THE GARDEN WALL: narrow warm brick 112 high on a stone plinth, a stone coping, brick piers every 128 with stone caps and balls (the seam falls on a pier);
// candelabrum pears trained on it; at 320 a clairvoyée, an iron grille in a stone frame, through which the pleached limes and their walk; over the wall,
// the lime screen on its stilts and clipped cones, and far off a house's top
const gardenWall = strip(224, { nStars: 18, starY: 80, seed: 9 }, [
  { t: 0.62, fn: (B, H) => { farBlock(B, 64, 192, 42, H, { stacks: [[40, 18], [150, 22]], bal: true }); farBlock(B, 384, 128, 54, H, {}); } },
  { t: 0.3, fn: (B, H) => { const g = H - 2; for (let x = 0; x < 512; x++) for (let y = g - 6; y < H; y++) B.px(x, y, y === g - 6 ? St[3] : ((x * 5 + y * 3) % 8) < 3 ? St[2] : St[1]);
    for (let cx = 32; cx < 512; cx += 64) K.limeStem(B, cx, g - 6, 80, { w: 6, reach: 0 }); K.limeBox(B, -2, 514, 44, 38, { seed: 31, b: 1.7, clusters: true, cell: [4, 3], tiers: 12 });
    const M = wm(H); for (const cx of [192, 448]) K.shapes.cone(M, cx, 112, 26, 88); K.clipped(B, M, 0, 10, 512, 116, { b: 1.8, seed: 33 });
    { const cx = 320, pt = g - 36; for (let y = pt; y < g - 6; y++) for (let x = cx - 7; x < cx + 7; x++) B.px(x, y, at(DR, 2.2 + (x === cx + 6 ? 0.8 : x === cx - 7 ? -0.6 : 0) + (y === pt ? 1 : 0))); K.urn(B, cx, pt, 16, { b: 2.2 }); } } },
  { t: 0, fn: (B, H) => { const top = H - 120, cop = top - 6, cv = { x0: 290, x1: 350, y0: H - 104 };
    K.brick(B, 0, top, 512, H - 8, { seed: 5, ref: H - 8 }); for (let y = H - 8; y < H; y++) for (let x = 0; x < 512; x++) B.px(x, y, at(DR, 2.4 + (y === H - 8 ? 1 : 0)));
    for (let y = H - 22; y < H - 8; y++) for (let x = 0; x < 512; x++) { const c = B.get(x, y); if (pn(x, 16, 3) > 0.35 + (H - 8 - y) * 0.03) B.px(x, y, K.lit(c, -1)); }
    K.coping(B, 0, 512, cop, { b: 2.6 }); K.moss(B, 0, cop - 1, 512, cop + 3, 0.08, 4);
    for (const cx of [64, 192, 448]) K.espalier(B, cx, H - 10, 92, 104, { seed: cx, tiers: 3 });
    for (let x = cv.x0; x < cv.x1; x++) for (let y = cv.y0; y < H - 8; y++) B.px(x, y, 0);
    for (const px of [0, 128, 256, 384]) { const pw = 22; K.brick(B, px - pw / 2, top - 10, px + pw / 2, H - 8, { seed: px + 7, ref: H - 8, ox: 3 }); for (let y = top - 10; y < H - 8; y++) { B.px(px + pw / 2 - 1, y, K.BRK[4]); B.px(px - pw / 2, y, K.BRK[1]); }
      for (let j = 0; j < 7; j++) for (let x = px - pw / 2 - 2; x < px + pw / 2 + 2; x++) B.px(x, top - 17 + j, at(DR, 2.6 + (j === 0 ? 1.2 : j === 6 ? -1.2 : j === 3 ? -0.6 : 0) + (x === px + pw / 2 + 1 ? 0.6 : 0))); K.ballFinial(B, px, top - 17, 10, {}); K.castShadow(B, px - pw / 2 - 2, px + pw / 2 + 2, top - 10, 2); }
    // the clairvoyée: stone jambs and a lintel with a keystone, the grille of spear bars and gilt collars, a scrolled cresting with the coronet
    for (const [a, b2] of [[cv.x0 - 8, cv.x0], [cv.x1, cv.x1 + 8]]) for (let y = cv.y0 - 8; y < H - 8; y++) for (let x = a; x < b2; x++) B.px(x, y, at(DR, 2.6 + (x === b2 - 1 ? 0.7 : x === a ? -0.7 : 0) + (((y - cv.y0) % 16) === 0 ? -1 : 0)));
    for (let y = cv.y0 - 16; y < cv.y0 - 8; y++) for (let x = cv.x0 - 10; x < cv.x1 + 10; x++) B.px(x, y, at(DR, 2.6 + (y === cv.y0 - 16 ? 1.1 : y === cv.y0 - 9 ? -1 : 0)));
    for (let y = cv.y0 - 18; y < cv.y0 - 6; y++) for (let x = 315; x < 325; x++) B.px(x, y, at(DR, 3 + (x === 324 ? 0.8 : 0) + (y === cv.y0 - 18 ? 1 : 0)));
    K.railing(B, cv.x0 + 3, cv.x1 - 1, H - 8, 92, { pitch: 6, std: 0 }); K.coronet(B, 320, cv.y0 - 20, 7); } },
]);

// 4: THE PARTERRE from its terrace: the terrace balustrade at the foot (dies every 64, a planted campana urn on every other), below and beyond it the box
// parterre (low hedges, cones and balls on 64), and across it the long garden front of the house, 8 bays of 64 with a pediment over the middle two
const parterre = strip(224, { nStars: 20, starY: 70, seed: 12, clouds: [[58, 6, 8, 0, 512]] }, [
  { t: 0.66, fn: (B, H) => { K.mansion(B, { x0: 0, w: 512, yb: H - 26, bays: 16, st: [54, 60, 0], win: [14, 22], nh: 26, dw: 0, door: -1, ch: 10, bl: 32, lit: ['3,1', '12,1', '7,1', '8,0'], heads: ['tri', 'seg'], crown: 'balustrade', bh: 18, uh: 10, bn: 3, ped: [7, 8], seed: 51 }); } },
  { t: 0.3, fn: (B, H) => { const g = H - 30, M = wm(H);
    for (let x = 0; x < 512; x++) for (let y = g; y < H; y++) B.px(x, y, at(St, 1.4 + (y === g ? 1 : 0)));
    K.hedgeMask(M, -2, 514, g, 14); for (let i = 0; i < 8; i++) { const cx = 32 + i * 64; if (i & 1) K.shapes.ball(M, cx, g - 22, 10); else K.shapes.cone(M, cx, g - 12, 22, 52); }
    K.clipped(B, M, 0, g - 70, 512, g, { R: BOX, b: 1.7, seed: 53, marks: 0.5 }); } },
  { t: 0.04, fn: (B, H) => { const dies = K.balustrade(B, -3, 515, H, { h: 36, dw: 14, n: 6, pitch: 8, seed: 55 }); dies.forEach((dx, i) => { if (i % 2 === 0) K.urn(B, dx, H - 36, 22, { kind: 'campana', plant: true }); else K.ballFinial(B, dx, H - 36, 10, {}); }); K.moss(B, 0, H - 40, 512, H - 30, 0.05, 6); } },
]);

export const ITEMS = [
  { k: 'par_roofline_moon', title: 'The moon over the near roof: a balustraded parapet with urns, chimney stacks smoking left, a lead-capped lantern, far roofs', paint: roofline },
  { k: 'par_mansion_row', title: 'The street front of two great houses: vermiculated ground storeys, a piano nobile with dim lit panes, a lamp on the party wall', paint: mansionRow },
  { k: 'par_garden_wall', title: 'A garden wall of warm narrow brick with espaliered pears, capped piers, a clairvoyée onto the pleached limes beyond', paint: gardenWall },
  { k: 'par_parterre_terrace', title: 'Over the terrace balustrade and its planted urns: the box parterre and the long garden front of the house', paint: parterre },
];
