// The Menagerie scenery: CEILING pieces (roster of the group in _scenery_w). Kit: _scenery_kit2.mjs. Each hangs from its top row (a plate, an eye or a
// hook fixed to the vault); the engine keeps 96 px clear under it. Hung things are drawn at rest, plumb.
// ROSTER (key, title, size w x h px as baked, what it is and why it belongs)
//  sc_bird_cage      Bell-shaped bird cage     31x67  a ceiling eye, a chain, a wire cage built in the shape of a bell (the castle's device): a crown ring,
//                                                       wires on hoops, a turned oak base tray; its door hanging open, a swing ring and a seed cup inside
//  sc_trapeze        The trapeze               44x80  two eye plates in the vault, two ropes down to an ash bar bound in tape, the ropes whipped where they
//                                                       turn round its ends; drawn at rest
//  sc_cage_tackle    Cage-hoist tackle         21x89  a shackle plate, an iron-strapped double block, the three falls to a lower block with a forged hook,
//                                                       the hauling part down to a stopper knot
//  sc_ring_lantern   The ring lantern          19x58  a rose plate and hook, a chain, a four-sided glazed lantern under a peaked roof with a ring finial,
//                                                       the flame burning in it (flames), its fount and drip
//  sc_hay_net        Hay net                   28x60  a ceiling hook, its rope, the drawstring ring, a knotted net bag bellied full of hay, wisps out
//                                                       through the mesh, a tail of hay under it
//  sc_fire_hoop      The fire hoop             39x62  a hook, a rope to a ring, a bridle to an iron hoop bound with five wads of tow, each its own
//                                                       size, wired at both ends and charred black on the burned side (cold now)
//  sc_canvas_swag    Torn big-top canvas       62x48  a rigging rope slung between two vault eyes, a torn length of the big-top's red and ochre striped
//                                                       canvas thrown over it, folded, its long end hanging to a ragged tail
import { mk, item, over, block, bar, bolt, nail, rustRun, ring, link, chain, chainS, ceilEye, hook, path, rope, twine, pole, plank, board, solid, segD, circD, ellD, boxD, polyD, claws, scrawl,
  flameStub, bell, step, shade, H, idx, cl, lerp, LX, LY, GS, LS, I, RU, WD, BK, DP, BZ, VG, FL, ST, PA, RB, GM, FC, DT, LE, BT, CP, CPP, GD, GLs, GG, CR, LM, SN, RG, GR, LF, EA, BN, SH, FB, MB } from './_scenery_kit2.mjs';
import { vnoise } from '../px.mjs';

// ------------------------------------------------------------ sc_bird_cage
// a songbird's cage for the aviary, built in the shape of a bell: wires bent over a crown ring and set in a turned oak base, two hoops round it; its
// little door hangs open, nothing inside but the swing ring and the seed cup. On a chain from a ceiling eye
const birdCage = () => mk(32, 68, (img) => { const cx = 15.5, top = 24, base = 58;
  const y0 = ceilEye(img, 16); chain(img, 16, y0, 20, { s: 5, b: 3 }); ring(img, 16, 21.5, 0.8, 2.1, I, 3);
  // the bell's profile: crown, shoulder, waist, the flare to the lip
  const hw = (y) => { const v = (y - top) / (base - top); return v < 0.12 ? 3 + v / 0.12 * 5 : v < 0.25 ? 8 + (v - 0.12) / 0.13 * 2.5 : v < 0.75 ? 10.5 + (v - 0.25) * 1.5 : 11.2 + (v - 0.75) / 0.25 * 2.6; };
  // back wires first (half a pitch round, dark), then the front wires (lit toward the east), on the profile
  const N = 7; for (const back of [true, false]) for (let k = 0; k <= N; k++) { const u = -1 + 2 * (k + (back ? 0.5 : 0)) / N; if (back && k === N) continue; let last = null;
    for (let y = top; y <= base; y++) { const x = Math.round(cx + u * hw(y) - 0.5); if (back) { if (!img.a(x, y)) img.px(x, y, I[1]); } else img.px(x, y, I[u > 0.3 ? 4 : u < -0.6 ? 2 : 3]); last = x; } void last; }
  // the crown ring and finial, the hoops round it (an elliptical band seen side-on is a straight band), the door gap
  for (let x = Math.round(cx - 3); x <= Math.round(cx + 2); x++) { img.px(x, top, I[x > cx ? 4 : 3]); img.px(x, top + 1, I[2]); }
  for (const y of [top + 9, top + 22]) { const w = hw(y); for (let x = Math.round(cx - w); x <= Math.round(cx + w) - 1; x++) img.px(x, y, I[x > cx + w * 0.3 ? 4 : 3]); }
  // the swing ring and its perch inside, the seed cup on the base
  ring(img, cx - 2, top + 15, 3.2, 4.1, BZ, 3, { skip: (x, y) => img.get(x, y) === I[4] || img.get(x, y) === I[3] }); for (let x = Math.round(cx - 5); x <= Math.round(cx + 1); x++) img.px(x, top + 19, WD[4]);
  twine(img, [[cx - 2, top + 2], [cx - 2, top + 11]], BZ, 3);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(Math.round(cx + 5) + i, base - 3 + j, j === 0 ? ST[4] : I[i === 3 ? 4 : 2]);
  // the door: its opening cut in the front wires low on the west, the door frame hanging open from its lower hinge, out over the base
  for (let y = base - 10; y <= base - 1; y++) for (let x = Math.round(cx - 7); x <= Math.round(cx - 2); x++) { if (img.get(x, y) === I[3] || img.get(x, y) === I[2]) img.px(x, y, I[1]); }
  for (let x = Math.round(cx - 7); x <= Math.round(cx - 2); x++) img.px(x, base - 11, I[3]);
  for (let k = 0; k <= 6; k++) { img.px(Math.round(cx - 8 - k * 0.8), base + 1 + k, I[3]); img.px(Math.round(cx - 2 - k * 0.8) - 1, base + 1 + k, I[3]); } for (let i = 0; i <= 6; i++) img.px(Math.round(cx - 13.6) + i, base + 7, I[4]);
  // the base: a turned oak tray under the lip, its moulding lit, a dark bead
  for (let x = Math.round(cx - 14); x <= Math.round(cx + 13); x++) { const e = x > cx + 9; img.px(x, base + 1, e ? WD[5] : WD[4]); img.px(x, base + 2, WD[3]); img.px(x, base + 3, WD[1]); if (x > cx - 12 && x < cx + 11) img.px(x, base + 4, WD[2]); }
  return []; });

// ------------------------------------------------------------ sc_trapeze
// the trapeze of the show: two eye plates in the vault, two laid ropes down to an ash bar bound in tape; each rope turned round the bar's end and seized
// with a whipping. Drawn at rest
const trapeze = () => mk(46, 82, (img) => { const xl = 5, xr = 40, yb = 76;
  for (const x of [xl, xr]) { ceilEye(img, x, 7); rope(img, [[x, 9], [x, yb - 3]], { w: 2, R: RG, b: 3 }); for (let j = 0; j < 4; j++) { img.px(x - 1, yb - 7 + j, ST[3]); img.px(x, yb - 7 + j, ST[4]); } }
  // the bar: round ash, a leather tape wound on it in a spiral, the ends proud of the ropes with the rope's turn round them
  pole(img, xl - 3, yb, xr + 3, yb, 3, WD, 3); for (let x = xl + 3; x <= xr - 3; x++) { if ((x + 1) % 4 === 0) { img.px(x, yb - 1, LE[3]); img.px(x - 1, yb, LE[2]); img.px(x - 2, yb + 1, LE[2]); } }
  for (const x of [xl, xr]) for (let j = -1; j <= 2; j++) { img.px(x - 1, yb + j, RG[j < 1 ? 3 : 2]); img.px(x, yb + j, RG[j < 1 ? 4 : 3]); img.px(x + 1, yb + j, RG[2]); }
  return []; });

// ------------------------------------------------------------ sc_cage_tackle
// the tackle that lifts a beast's cage onto its wagon: a shackle plate bolted to the vault beam, an upper double block (oak shell, iron strap, the
// sheaves' pins), three falls of rope to the lower block and its forged hook, the hauling part let down to a stopper knot at the end
const cageTackle = () => mk(28, 90, (img) => { const cx = 12;
  block(img, cx - 6, 0, 13, 3, I, 2, { hi: 1 }); bolt(img, cx - 5, 0); bolt(img, cx + 4, 0); for (let j = 3; j < 6; j++) { img.px(cx - 1, j, I[2]); img.px(cx + 1, j, I[4]); } img.px(cx, 3, I[3]);
  // the upper block: an oak shell, rounded ends, an iron strap down each side and over the top to the shackle; the sheaves' pins
  solid(img, (X, Y) => boxD(X, Y, cx - 4.2, 9, cx + 5.2, 19) - 1.6, WD, 3, { box: [cx - 7, 6, cx + 8, 22], hw: 2.2, crown: 0.7 });
  for (let y = 6; y <= 21; y++) { img.px(cx - 6, y, I[2]); img.px(cx + 7, y, I[4]); } for (let x = cx - 6; x <= cx + 7; x++) img.px(x, 6, I[3]);
  bolt(img, cx, 13); for (const y of [9, 18]) img.px(cx, y, WD[1]);
  // the falls: three parts of rope from the block to the lower block, and the hauling part off to the east
  const ylo = 56; for (const x of [cx - 3, cx, cx + 3]) rope(img, [[x, 21], [x, ylo]], { w: 2, R: RG, b: x === cx ? 3 : 2 });
  rope(img, [[cx + 6, 20], [cx + 9, 36], [cx + 10, 60], [cx + 10.5, 80]], { w: 2, R: RG, b: 3 });
  solid(img, (X, Y) => circD(X, Y, cx + 10.6, 82, 2.2), RG, 3, { box: [cx + 7, 79, cx + 14, 86], hw: 1.4 }); rope(img, [[cx + 10.5, 84], [cx + 10, 87]], { w: 2, R: RG, b: 2 });
  // the lower block: smaller, single strap, the hook under it
  solid(img, (X, Y) => boxD(X, Y, cx - 3.2, ylo + 2, cx + 4.2, ylo + 9) - 1.4, WD, 3, { box: [cx - 6, ylo, cx + 7, ylo + 12], hw: 2, crown: 0.7 });
  for (let y = ylo; y <= ylo + 11; y++) { img.px(cx - 5, y, I[2]); img.px(cx + 6, y, I[4]); } bolt(img, cx, ylo + 5);
  for (let x = cx - 5; x <= cx + 6; x++) img.px(x, ylo + 12, I[3]); for (let j = 13; j <= 15; j++) { img.px(cx, ylo + j, I[3]); img.px(cx + 1, ylo + j, I[4]); }
  rope(img, [[cx + 0.5, ylo + 15], [cx, ylo + 20], [cx + 2, ylo + 24], [cx + 5, ylo + 23], [cx + 6, ylo + 20]], { w: 2, R: I, b: 3, lay: 99 });
  return []; });

// ------------------------------------------------------------ sc_ring_lantern
// the lantern that hung over the ring: a rose plate and hook in the vault, a chain, a four-sided glazed lantern of black iron (a peaked roof with a
// ring finial and vents, four posts, panes of glass glowing round the flame, a fount and a drip under it)
const ringLantern = () => mk(24, 60, (img) => { const cx = 11.5;
  solid(img, (X, Y) => ellD(X, Y, cx + 0.5, 0.5, 5, 2.4), I, 2, { box: [cx - 5, 0, cx + 6, 3], hw: 1.2 }); hook(img, cx, 3, 2, { b: 3 });
  chain(img, cx + 2, 8, 30, { s: 5, b: 3 }); ring(img, cx + 2, 31.5, 0.8, 2, I, 3);
  // the roof: a ring finial, a peaked roof in two planes (one light, one dark), vent slots, the eave band
  const ry = 34; for (let y = ry; y <= ry + 5; y++) { const h = 1 + (y - ry) * 1.4; for (let x = Math.round(cx + 1.5 - h); x <= Math.round(cx + 1.5 + h); x++) img.px(x, y, I[x > cx + 1.5 ? 3 : 2]); }
  for (const x of [cx - 1, cx + 3]) img.px(x, ry + 4, DP[0]); for (let x = Math.round(cx - 6); x <= Math.round(cx + 9); x++) img.px(x, ry + 6, I[x > cx + 3 ? 4 : 3]);
  // the body: four posts (two seen), glass between them glowing round the flame, a middle glazing bar
  for (let y = ry + 7; y <= ry + 18; y++) for (let x = Math.round(cx - 5); x <= Math.round(cx + 8); x++) { const post = x === Math.round(cx - 5) || x === Math.round(cx + 8) || x === Math.round(cx + 1.5); let c;
    if (post) c = I[x > cx + 6 ? 4 : x < cx - 4 ? 2 : 3]; else { const d = Math.hypot((x - cx - 1.5) * 0.85, (y - ry - 13) * 0.8); c = d < 2.4 ? GG[2] : d < 4.4 ? GG[1] : GLs[1]; if (x < cx - 2 && d > 3) c = GLs[0]; }
    img.px(x, y, c); }
  flameStub(img, Math.round(cx + 2.5), ry + 14);
  for (let x = Math.round(cx - 6); x <= Math.round(cx + 9); x++) { img.px(x, ry + 19, I[x > cx + 4 ? 4 : 3]); img.px(x, ry + 20, I[2]); }
  for (let x = Math.round(cx - 2); x <= Math.round(cx + 5); x++) img.px(x, ry + 21, I[1]); img.px(Math.round(cx + 1.5), ry + 22, I[2]);
  return [[Math.round(cx + 2.5), ry + 13]]; });

// ------------------------------------------------------------ sc_hay_net
// a loose hay net for the browsing beasts, hung from one ring: a ceiling hook, its rope to the drawstring ring, the cords fanning out of the ring
// with the wall between them, then a wide open mesh of knotted cord (8 px cells, knots at the crossings) over a lumpy belly of hay that pushes
// out through the cells in tufts and stalks past its edges; the net sags under the weight and a tail of hay hangs from its foot
const hayNet = () => mk(30, 60, (img) => { const cx = 14.5, ry = 12.5, ty = 17, by = 52;
  block(img, cx - 3, 0, 7, 2, I, 2, { hi: 1 }); hook(img, cx, 2, 2, { b: 3 }); rope(img, [[cx + 1, 6], [cx + 0.5, 10]], { w: 2, R: RG, b: 3 }); ring(img, cx + 0.5, ry, 0.6, 1.9, I, 3);
  // the net: drawn in to the ring at the top, a full belly sagging low; the hay fills it short of its edges (lumpy, never to the top), so the
  // outer cells and the cells under the ring stand open on the wall
  const net = (y) => { const v = (y - ty) / (by - ty); return v < 0 ? 0 : 12 * Math.pow(Math.sin(Math.min(1, v) * Math.PI * 0.55 + 0.03), 0.6) * (v > 0.74 ? Math.sqrt(Math.max(0, 1 - Math.pow((v - 0.74) / 0.28, 2))) : 1); };
  const hay = (y) => { const v = (y - ty) / (by - ty); return v < 0.2 ? 0 : net(y) * (0.66 + 0.3 * vnoise(y / 4, 1, 31)) * Math.min(1, (v - 0.2) * 7); };
  const inH = (x, y) => y >= ty && y <= by && Math.abs(x + 0.5 - cx) <= hay(y + 0.5);
  // the hay: clumps in three values, lit to the upper right, the shadow side and the sag dark, stalks laid in short strokes through it
  for (let y = ty; y <= by; y++) for (let x = 0; x < 30; x++) { if (!inH(x, y)) continue; const u = (x + 0.5 - cx) / Math.max(1, hay(y + 0.5)), v = (y - ty) / (by - ty), q = vnoise(x / 5, y / 4, 33);
    const t = 2 + (u > 0.2 && v < 0.6 && q > 0.45 ? 1 : 0) - (u < -0.45 || v > 0.8 || q < 0.3 ? 1 : 0); img.px(x, y, ST[t]); }
  for (let k = 0; k < 30; k++) { const y = ty + 9 + Math.floor(H(k, 1, 35) * (by - ty - 11)), hw = hay(y), x = cx + (H(k, 2, 35) * 2 - 1) * (hw - 1), a = Math.PI / 2 + (H(k, 3, 35) - 0.5) * 1.6, L = 3 + Math.floor(H(k, 4, 35) * 3), lit = x > cx;
    for (let j = 0; j < L; j++) { const X = Math.round(x + Math.cos(a) * j), Y = Math.round(y + Math.sin(a) * j * 0.8); if (inH(X, Y)) img.px(X, Y, ST[lit ? 3 : (k % 3 ? 1 : 3)]); } }
  // tufts pushed out of the hay through the open cells toward the net's edge
  for (const [y, dx, n] of [[29, 1, 4], [32, -1, 4], [36, 1, 3], [39, -1, 4], [43, 1, 4], [46, -1, 3]]) { const x = Math.round(cx + dx * (hay(y + 0.5) - 0.5) - 0.5);
    for (let k = 0; k < n; k++) img.px(x + dx * k, y - (k > 1 ? 1 : 0), ST[dx > 0 ? (k === n - 1 ? 2 : 3) : (k === n - 1 ? 1 : 2)]); }
  // the cords: two families of diagonals round the net, 1 px of hemp, pale on its lit east side and dull on the shadow side; knots at the crossings
  const pu = 1.25, pv = 0.12, cord = (x, y, u) => img.px(x, y, u > 0.25 ? RG[4] : u > -0.45 ? RG[3] : RG[2]);
  for (const sg of [1, -1]) for (let i = -6; i <= 8; i++) { let last = null;
    for (let y = ty + 1; y <= by; y++) { const hw = net(y + 0.5), u = (i - sg * (y - ty) * pv) / pu * sg; if (Math.abs(u) > 1) { last = null; continue; } const x = Math.round(cx + u * hw - 0.5);
      if (last) { const [lx] = last, st = Math.sign(x - lx); for (let xx = lx + st; st && xx !== x; xx += st) cord(xx, y - 1, u); } cord(x, y, u); last = [x, y]; } }
  for (let i = -6; i <= 8; i++) for (let j = -6; j <= 8; j++) { const u = (i + j) / 2 / pu, y = ty + (i - j) / 2 / pv; if (y < ty + 2 || y > by - 1 || Math.abs(u) > 0.97) continue; const yy = Math.round(y), x = Math.round(cx + u * net(yy + 0.5) - 0.5);
    img.px(x, yy, u > 0.25 ? RG[4] : RG[3]); img.px(x + 1, yy, u > 0.25 ? RG[3] : RG[1]); img.px(x, yy + 1, RG[1]); }
  // the cords out of the drawstring ring, the wall between them
  for (const dx of [-9.5, -5, -0.5, 4, 8.5]) { let y1 = ty; while (y1 < by && net(y1 + 0.5) < Math.abs(dx + 0.5)) y1++; const x1 = cx + dx;
    for (let k = 0; k <= 16; k++) { const t = k / 16, X = Math.round(lerp(cx, x1, t) - 0.5), Y = Math.round(lerp(ry + 2, y1, t)); img.px(X, Y, dx > 0 ? RG[4] : RG[3]); } }
  // stalks through the mesh at the foot and the tail of hay hanging under it
  for (const [x, len, d] of [[12, 5, -0.2], [14, 7, 0.2], [16, 4, 0.5], [13, 3, -0.6]]) for (let k = 0; k < len; k++) img.px(Math.round(x + d * k), by + 1 + k, ST[k > len - 2 ? 1 : 2]);
  return []; });

// ------------------------------------------------------------ sc_fire_hoop
// the tamer's fire hoop, hung up cold between shows: a hook in the vault, a rope down to a ring, a bridle of two short ropes to the hoop; an iron hoop
// bound round with pads of tow at intervals, the pads charred black where the oil burned, the iron between them blued and sooted
const fireHoop = () => mk(40, 62, (img) => { const cx = 19.5, cy = 42, r1 = 17.2, r0 = 15.4;
  block(img, cx - 3, 0, 7, 2, I, 2, { hi: 1 }); hook(img, cx, 2, 2, { b: 3 }); rope(img, [[cx + 1, 6], [cx + 0.5, 16]], { w: 2, R: RG, b: 3 }); ring(img, cx + 0.5, 18, 0.7, 2, I, 3);
  rope(img, [[cx - 1, 19.5], [cx - 7, 27]], { w: 1, R: RG, b: 3 }); rope(img, [[cx + 2, 19.5], [cx + 8, 27]], { w: 1, R: RG, b: 3 });
  ring(img, cx, cy, r0, r1, I, 2);
  // the tow pads: wads of oiled tow bound round the hoop along the arc, their fibres pale where they are dry, charred black where they burned
  // (the inner and lower faces), the binding wire across each
  // each pad its own: where on the arc, how long, how fat, how badly burned
  for (const [k, ang, half, fat, burn] of [[0, -0.55, 0.36, 3.0, 0.2], [1, 0.45, 0.42, 3.3, 0.35], [2, 1.55, 0.34, 3.4, 0.7], [3, 2.6, 0.44, 3.1, 0.55], [4, 3.65, 0.3, 2.8, 0.3]]) {
    const t0 = -Math.PI / 2 + ang, mid = (r0 + r1) / 2;
    for (let y = 0; y < 62; y++) for (let x = 0; x < 40; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), t = Math.atan2(dy, dx), dt = Math.atan2(Math.sin(t - t0), Math.cos(t - t0));
      const along = dt / half; if (Math.abs(along) > 1) continue; const th = fat * Math.sqrt(1 - along * along * 0.7) + (H(Math.round(along * 9), k, 4) - 0.5) * 0.8; if (Math.abs(d - mid) > th) continue;
      const across = (d - mid) / th, nx = dx / d, ny = dy / d, l = (nx * LX + ny * LY) * across;
      // the fibres run round the hoop: light where they face the light, their shadowed side and burned patches dark
      let c = l > 0.25 ? ST[4] : l < -0.3 ? ST[1] : ST[3]; if (H(Math.round(along * 7), Math.round(across * 2), k + 9) > 0.8) c = ST[2];
      if (across < -0.3 && H(x >> 1, y >> 1, k) < burn + 0.25 || H(x >> 1, y >> 1, k + 20) < burn * 0.45) c = H(x, y, k + 3) > 0.45 ? DP[1] : BK[1];
      // the binding wire: two turns at either end of the pad
      if (Math.abs(Math.abs(along) - 0.72) < 0.09) c = across > 0 ? I[3] : I[2]; img.px(x, y, c); } }
  return []; });

// ------------------------------------------------------------ sc_canvas_swag
// a length of the big-top's canvas, torn away in a gale, thrown over a rigging rope slung between two eyes in the vault: the stripes (dull red and
// ochre) run down the cloth, its folds in three tones, the short end over the rope on the west, the long end on the east hanging in folds to a
// ragged, tapering tail; the torn edges fray
const canvasSwag = () => mk(62, 54, (img) => {
  for (const x of [3, 57]) ceilEye(img, x, 7);
  const sag = (x) => 9 + 6 * Math.sin(Math.PI * cl((x - 3) / 54, 0, 1));
  rope(img, [[3, 9], [15, 13], [30, 15], [45, 13.5], [57, 9]], { w: 2, R: RG, b: 3 });
  // the cloth: from x 14 to 44 over the rope; the west end hangs 10 px, the east end down to a ragged tongue
  const left = 14, right = 44, fold = (x) => sag(x) - 1;
  const bottom = (x) => { const u = (x - left) / (right - left); return fold(x) + 8 + u * u * 30 + 3 * vnoise(x / 2, 4, 6) - (u > 0.86 ? (u - 0.86) * 60 : 0) - (u < 0.15 ? 2 : 0); };
  for (let x = left; x <= right; x++) { const yb = bottom(x); for (let y = Math.round(fold(x)); y <= yb; y++) { const stripe = Math.floor((x - left + 2) / 5) % 2 === 0, fx = Math.sin((x - left) * 0.62 + (y - fold(x)) * 0.05), shadeT = fx > 0.55 ? 1 : fx < -0.5 ? -1 : 0;
      let t = (stripe ? 2 : 2) + shadeT; if (y === Math.round(fold(x))) t += 1; if (y > yb - 1.2) t -= 1; img.px(x, y, stripe ? idx(CP, t) : idx([RB[0], RB[1], RB[2], RB[3], CR[2]], t + 0.5)); } }
  // frayed threads off the torn tail, and a lace eyelet torn through on the west edge
  for (const [x, y, n] of [[38, 0, 3], [41, 0, 2], [35, 0, 2]]) { const yb = Math.round(bottom(x)); for (let k = 1; k <= n; k++) img.px(x + (k > 1 ? 1 : 0), yb + k, RB[1]); void y; }
  ring(img, left + 2.5, fold(left) + 5, 0.6, 1.5, I, 3);
  return []; });

export const ITEMS = [
  item('sc_bird_cage', 'Bell-shaped bird cage', 'ceil', birdCage),
  item('sc_trapeze', 'The trapeze', 'ceil', trapeze),
  item('sc_cage_tackle', 'Cage-hoist tackle', 'ceil', cageTackle),
  item('sc_ring_lantern', 'The ring lantern', 'ceil', ringLantern),
  item('sc_hay_net', 'Hay net', 'ceil', hayNet),
  item('sc_fire_hoop', 'The fire hoop', 'ceil', fireHoop),
  item('sc_canvas_swag', 'Torn big-top canvas', 'ceil', canvasSwag),
];
