// The Gallowswood's trees, each species a designed shape (never one trunk repeated): the coppiced hazel and hawthorn
// hedge of the wood's edge, the great oaks (open-grown, their limbs crooked out low before they climb, ivy up the shaded
// side, a hollow and bracket fungus on the oldest), the alders and weeping willows of the river, the wind-shorn thorn and
// the dead hanging tree of Gallows Hill, silver birch and an ancient yew among the barrows, the burnt pines before Phobos.
// Painted with the tree kit (woods_flora.mjs): limbs lit by their own turning, bark with a grain of its own per species,
// leaf masses shaded as forms first and bunches second. Every picture is [img, ox, oy] with its foot on the ground line.
// They stand on a room's back layer (behind him), so a crown may come down as low as it likes; the moon is upper right.
import { Img, hash, rng, clamp, lerp, idx, outline, noose, rope, branch,
  BK, LF, RT, MO, CL, GR, OLV, YEW, CHAR, AUT, EA, FUNG, CAP, EMB, ST, OL, LICH, SKY, GROT, ROPE, THATCH, HEATH } from './woods_kit.mjs';
import { limb, twigs, seg, bole, rootFlare, leafMass, ivy, selOutline, brackets, along, vn, BIRCH, CHARR } from './woods_flora.mjs';

// leaf ramps, darkest first (index 0 the night under a mass, 3 its body, 5 lit, 6 the moon on it): oak and the
// wood's trees; hazel and thorn olive; alder darker; willow grey-green; birch turned; yew all but black
const OAKL = [CL[0], LF[0], LF[1], LF[2], LF[3], LF[4], GR[5]];
const HAZL = [CL[0], OLV[0], OLV[1], OLV[2], OLV[3], OLV[4], OLV[5]];
const ALDL = [CL[0], LF[0], LF[0], LF[1], LF[2], LF[3], LF[4]];
const WILL = [CL[0], MO[0], MO[1], MO[2], MO[3], MO[4], MO[5]];
const BIRL = [SKY[2], AUT[0], AUT[1], AUT[2], AUT[3], AUT[4], AUT[5]];
const YEWL = [SKY[1], YEW[0], YEW[1], YEW[2], YEW[3], YEW[4], YEW[5]];
const THNL = [CL[0], LF[0], LF[1], LF[2], OLV[3], OLV[4], OLV[5]];
const BARE = [GROT[0], GROT[1], GROT[2], GROT[3], GROT[4], GROT[5], GROT[6]];   // wood the bark has fallen from, silvered
const R0 = (seed, k) => rng(seed * 131 + k * 17 + 5);
// a few berries in pairs and threes on the lit side of a mass (haws, arils): clusters, never a speck
function berries(img, pts, R = CAP) { for (const [x, y] of pts) for (const [i, j, t] of [[0, 0, 3], [1, 0, 4], [0, 1, 2], [1, 1, 3], [2, 1, 3], [2, 2, 2]]) if (img.a(x + i, y + j)) img.px(x + i, y + j, R[t]); }

// ---------------------------------------------------------------- climbing trunks (a tree he goes up by its boughs)
// The foot with its roots (anchor on the ground), and 32 px rounds stacked to the top of the room. The bark runs on a 96
// px cycle: round v covers rows 32v.. of it read upward, so rounds stacked 0, 1, 2, 0 ... (src/woods.js tree: the round
// over the foot is the foot's own number) never show a seam, and foot v carries the cycle down into its roots.
const BARKOF = { oak: 'oak', alder: 'alder', yew: 'yew', char: 'char', birch: 'birch', pine: 'oak' };
export function trunkSet(style, o = {}) {
  const F = {}, w = o.w ?? 34, wb = o.wb ?? 50, sty = BARKOF[style] || 'oak', R = o.R, b = o.b, ol = o.ol ?? OL, P = 96, rimC = sty === 'char' ? CL[2] : undefined;
  const mossOf = { oak: { west: 0.45, foot: 0 }, alder: { west: 0.7, foot: 0 }, yew: { west: 0.25 }, char: {}, birch: {} }[sty];
  // tkB3: a foot that keeps its toes close (a trunk at the head of a slope: the room asks for it with v: 3)
  for (let v = 0; v < 4; v++) F['tkB' + v] = () => { const img = new Img(wb + 70, 48), cx = img.w / 2, ph = 32 - 32 * (v % 3);
    rootFlare(img, cx, 44, wb, { seed: 10 + v, R: R || (sty === 'char' ? CHAR : BK), b: b ?? 2, n: 2, len: sty === 'char' ? 14 : 24, rise: 16, thick: sty === 'char' ? 7 : 10, moss: sty === 'char' ? 0 : 0.35, ...(v === 3 ? { ext: [wb / 2 + 12, wb / 2 + 12] } : {}) });
    bole(img, { y0: 0, y1: 45, cx, w: (y) => lerp(w, wb, Math.pow(y / 44, 3)) + (y > 34 ? Math.pow((y - 34) / 10, 2) * 8 : 0), style: sty, R, b, seed: 41, period: P, phase: ph, rim: rimC, moss: { ...mossOf, foot: sty === 'char' ? 0 : 18 } });
    if (sty === 'oak' && v === 1) ivy(img, [...Array(44)].map((_, y) => [y, Math.round(cx - lerp(w, wb, Math.pow(y / 44, 3)) / 2), Math.round(cx + lerp(w, wb, Math.pow(y / 44, 3)) / 2)]), { seed: 3, top: 0.8, n: 5, side: 0.2 });
    selOutline(img, ol, null); return [img, img.w >> 1, 44]; };
  for (let v = 0; v < 3; v++) F['tkM' + v] = () => { const img = new Img(w + 26, 32), cx = img.w >> 1, knots = [];
    if (v === 1 && sty !== 'birch') knots.push({ y: 15, u: sty === 'oak' ? 0.34 : 0.6, r: sty === 'yew' ? 3 : 4 });
    if (v === 2 && sty !== 'birch') limb(img, [[cx + w / 2 - 4, 20], [cx + w / 2 + 3, 16], [cx + w / 2 + 9, 13]], 7, 4, { R: R || (sty === 'char' ? CHAR : BK), b: (b ?? 2), broken: true, brokenR: sty === 'char' ? CHAR : undefined, seed: 9 });   // a broken stub
    if (sty === 'char' && v === 0) limb(img, [[cx - w / 2 + 3, 19], [cx - w / 2 - 4, 17], [cx - w / 2 - 10, 18]], 5, 3, { R: CHAR, b: 1, seed: 4, broken: true, brokenR: CHAR });
    bole(img, { y0: 0, y1: 32, cx, w, style: sty, R, b, seed: 41, period: P, phase: -32 * v, knots, rim: rimC, moss: mossOf, lichen: sty === 'oak' && v === 0 ? 2 : 0 });
    selOutline(img, ol, null, { only: (x, y) => y > 0 && y < 31 || Math.abs(x - cx) > w / 2 + 1 }); return [img, cx, 32]; };
  // a broken top, for a dead trunk that ends in the room: the bole snapped, splinters standing, the heart pale in the break
  F.tkT = () => { const img = new Img(w + 26, 40), cx = img.w >> 1, x0 = cx - Math.round(w / 2);
    const teeth = (i) => Math.floor(Math.pow(Math.sin((i / w) * Math.PI * 1.3 + 0.4), 2) * 12 + hash(i >> 1, 3, 5) * 6);
    bole(img, { y0: 4, y1: 40, cx, w, style: sty, R, b, seed: 41, period: P, phase: -64, rim: rimC, clip: (x, y) => y >= 16 - teeth(x - x0) });
    for (let i = 0; i < w; i++) { const y = 16 - teeth(i); if (y >= 4) for (let j = 0; j < 2; j++) img.px(x0 + i, y + j, RT[j ? 3 : i > w * 0.55 ? 5 : 4]); }
    selOutline(img, ol, null, { only: (x, y) => y < 39 }); return [img, cx, 40]; };
  // the limb that carries a bough: out of the bole and up to the bough's underside, 50 px out (the room lays it under a
  // bough that stands well clear of the ground, mirrored for a bough to the west: src/woods.js)
  F.br = () => { const img = new Img(56, 36); limb(img, [[2, 30], [20, 23], [36, 12], [51, 5]], 10, 5, { R: R || BK, b: b ?? 2, rim: true, moss: sty === 'char' ? 0 : 0.4, seed: 3 }); selOutline(img, ol, null); return [img, 0, 0]; };
  return F;
}
// a bole close to the eye, in front of him (14 px: narrower than a man, it never hides one), black against the wood, the
// moon down its east edge in broken lengths where the plates stand out; its foot on the ground line, its head out of the
// top of the view. Only ever at the ends of a room.
export function foreBole(NT, rim, seed = 3) { const W = 18, H = 344, img = new Img(W, H);
  for (let y = 0; y < H; y++) { const fl = y > H - 16 ? Math.round(((y - (H - 16)) / 16) ** 2 * 3) : 0, bump = Math.floor(hash(Math.floor((y + seed * 7) / 9), 1, seed) * 2), x0 = 2 - fl + (bump && y % 9 > 2 ? 0 : 1), x1 = 16 + fl - (hash(Math.floor((y + 4) / 11), 2, seed) > 0.7 ? 1 : 0);
    for (let x = x0; x < x1; x++) { const k = x - x0, plate = Math.floor((y + hash(k >> 1, 1, seed) * 30) / 13), lip = hash(k >> 1, plate, seed);
      img.px(x, y, x === x1 - 1 ? (lip > 0.3 ? rim : NT[1]) : x >= x1 - 3 && lip > 0.45 ? NT[1] : lip < 0.16 && k > 3 && k < x1 - x0 - 4 ? NT[1] : NT[0]); } }
  return [img, 9, H - 1]; }

// ---------------------------------------------------------------- crowns and canopy over the climbing trunks
// A crown over a climbing trunk (hangs from y 0; the trunk runs on up through it). Limbs spring from the trunk and carry
// lobes out on their ends; the trunk shows through the gap low in the middle. shape 0 a broad dome, 1 tiers with the
// bole between them, 2 reaching east into the moon. kind 'yew': flat dark pads instead of leaves.
export function crownPic(shape, s, seed, kind = 'oak', o = {}) {
  const yew = kind === 'yew' || (Array.isArray(kind) && kind[3] === YEW[3]), W = Math.round(300 * s), H = Math.round(150 * s), img = new Img(W, H), cx = W / 2, r = R0(seed, 1), M = [];
  const Lb = (pts, w0, w1, dark = 0) => { if (!o.free) limb(img, pts.map(([x, y]) => [cx + x * s, y * s]), w0 * s, w1 * s, { R: yew ? RT : BK, b: yew ? 1 : 2, dark, rim: !dark, moss: 0.3, seed: seed + pts.length }); };
  // a crown hung between trunks (o.free: the lookout's) has no trunk of its own: its limbs come in from either side, dark through the leaves
  if (o.free) { limb(img, [[0, 92 * s], [cx * 0.7, 74 * s], [cx * 1.2, 66 * s]], 8 * s, 3 * s, { R: BK, b: 1, seed }); limb(img, [[W, 70 * s], [cx * 1.3, 58 * s], [cx * 0.8, 44 * s]], 7 * s, 3 * s, { R: BK, b: 1, dark: 1, seed: seed + 1 }); }
  const lob = (x, y, rx, ry, z = 0) => M.push({ x: cx + (x + (r() - 0.5) * 8) * s, y: (y + (r() - 0.5) * 5) * s, rx: rx * s * (0.9 + r() * 0.2), ry: ry * s * (0.9 + r() * 0.2), z });
  if (shape === 0) { Lb([[-8, 128], [-40, 96], [-82, 70], [-104, 58]], 11, 4); Lb([[8, 122], [44, 92], [90, 76], [110, 66]], 11, 4); Lb([[-4, 100], [-20, 60], [-36, 30]], 8, 3, 1); Lb([[4, 92], [26, 54], [40, 24]], 8, 3, 1);
    lob(-60, 34, 52, 26, -1); lob(50, 30, 54, 26, -1); lob(-104, 62, 34, 26); lob(-46, 30, 40, 24); lob(16, 20, 40, 20); lob(74, 40, 42, 26); lob(110, 70, 26, 22); lob(-74, 84, 34, 18, 0.3); lob(-10, 58, 30, 20, 0.2); lob(58, 82, 36, 18, 0.3); }
  else if (shape === 1) { Lb([[-6, 134], [-50, 118], [-96, 112]], 10, 4); Lb([[6, 126], [52, 108], [98, 104]], 10, 4); Lb([[-4, 84], [-40, 66], [-70, 62]], 8, 3); Lb([[4, 76], [44, 60], [72, 54]], 8, 3);
    lob(-70, 112, 44, 16, 0.2); lob(-10, 118, 30, 12, 0.1); lob(64, 104, 46, 16, 0.2); lob(-44, 64, 40, 16); lob(46, 56, 40, 16); lob(-6, 30, 42, 20); lob(26, 18, 26, 14, -0.4); }
  else { Lb([[6, 126], [46, 104], [96, 92], [124, 74]], 12, 4); Lb([[-6, 116], [-44, 92], [-80, 82]], 9, 3); Lb([[4, 96], [24, 56], [30, 26]], 8, 3, 1);
    lob(30, 30, 58, 26, -1); lob(-60, 62, 36, 22); lob(-14, 28, 40, 22); lob(46, 34, 46, 24); lob(102, 74, 36, 24); lob(124, 92, 22, 16, 0.2); lob(70, 90, 30, 16, 0.3); lob(-34, 86, 26, 14, 0.2); }
  if (yew) leafMass(img, M, { R: YEWL, b: 3, cell: 8 * s, shape: 'pad', flat: true, seed, holes: 0, tips: 2, ao: 0.5, global: 0.7 });
  else leafMass(img, M, { R: OAKL, b: 3, cell: 10 * s, shape: 'oak', seed, holes: 0, tips: 3, crest: GR[5], ao: 0.5, global: 0.7 });
  selOutline(img, OL, null);
  return [img, Math.round(cx), 0];
}
// the canopy along the top of a room in the deep wood (hangs from y 0): the underside of the roof of leaves, dark, its
// lobes hung low and lit only where the moon gets in at their edges, a limb running through; three widths, six variants
export function canopyPic(v) {
  const s = [0.8, 1, 1.25][v % 3], W = Math.round(190 * s), H = Math.round(104 * s), img = new Img(W, H), cx = W / 2, sd = 100 + v * 9, r = R0(sd, 2), M = [];
  limb(img, [[4, 34 * s], [cx * 0.6, 44 * s + (v & 1) * 6], [cx * 1.3, 40 * s], [W - 4, 30 * s]], 9 * s, 6 * s, { R: BK, b: 1, rim: true, seed: sd });
  // the roof: lobes along its top, each wholly in the picture (its edge is a silhouette against the sky between crowns)
  const n = 3 + (v % 2); for (let k = 0; k < n; k++) M.push({ x: (k + 0.5) / n * W + (r() - 0.5) * 14 * s, y: (24 + r() * 6) * s, rx: (W / n) * (0.62 + r() * 0.12), ry: (18 + r() * 4) * s, z: -0.6 });
  // and hung under it, the lobes the moon finds at their edges
  const m = 4 + (v % 2); for (let k = 0; k < m; k++) M.push({ x: (k + 0.5) / m * W + (r() - 0.5) * 18 * s, y: (44 + r() * 18) * s, rx: (18 + r() * 10) * s, ry: (14 + r() * 7) * s, z: r() < 0.35 ? 0.3 : 0 });
  M.push({ x: cx + (r() - 0.5) * 40 * s, y: (70 + r() * 8) * s, rx: 20 * s, ry: 12 * s, z: 0.2 });
  for (const m of M) { m.rx = Math.min(m.rx, (m.x - 3) / 1.08, (W - 3 - m.x) / 1.08); m.ry = Math.min(m.ry, (m.y - 2) / 1.1, (H - 8 - m.y) / 1.1); }   // every lobe wholly in the picture
  leafMass(img, M, { R: OAKL, b: 2, cell: 9 * s, shape: 'oak', seed: sd, holes: 0, tips: 4, crest: LF[4], ao: 0.6, global: 0.4, form: { x: cx, y: 0, rx: W * 0.6, ry: H * 0.9 } });
  selOutline(img, OL, null);
  return [img, Math.round(cx), 0];
}

// ---------------------------------------------------------------- the wood's edge
// A coppiced hazel: a knuckled stool cut back for years, rods springing from it in a vase, smooth and grey-brown with
// the moon down one side of each, and the broad soft leaves in sprays along their upper lengths (about 150 tall)
export function hazel(seed, sc = 1) { const W = Math.round(150 * sc), H = Math.round(160 * sc), img = new Img(W, H), r = R0(seed, 3), cx = W / 2, n = 9 + (seed % 5), G = H - 2, M = [], rods = [];
  for (let k = 0; k < n; k++) { const a = (k / (n - 1)) * 2 - 1 + (r() - 0.5) * 0.18, h = (96 + r() * 52 - Math.abs(a) * 18) * sc, top = [cx + a * 62 * sc + (r() - 0.5) * 8, G - h], mid = [cx + a * 30 * sc, G - h * 0.5], foot = [cx + a * 14 * sc, G - 4];
    rods.push([foot, mid, top, a, h]); }
  rods.sort((p, q) => Math.abs(q[3]) - Math.abs(p[3]));
  for (const [foot, mid, top, a, h] of rods) { limb(img, [foot, mid, top], 4.2 * sc + 1, 1.6, { R: BK, b: 3, rim: true, dark: Math.abs(a) > 0.7 ? 1 : 0, seed: Math.round(top[0]) });
    for (const f of [0.5, 0.66, 0.8, 0.95]) { const p = along([foot, mid, top], f); if (f > 0.9 || r() < 0.82) M.push({ x: p.x + (r() - 0.5) * 10 * sc, y: p.y + (r() - 0.3) * 6, rx: (10 + r() * 7) * sc, ry: (8 + r() * 4) * sc, z: (f - 0.7) + (a > 0 ? 0.15 : -0.15) }); } }
  M.sort((p, q) => p.z - q.z);
  // the stool: an old knuckled crown of wood at the ground, moss on its shaded side
  img.ellipse(cx, G - 3, 17 * sc + 3, 6, (x, y, u, v) => { const l = u * 0.48 - v * 0.62; return v > 0.6 ? BK[1] : hash(x >> 2, y >> 1, seed) > 0.6 && u < 0.1 ? MO[2 + (v < 0 ? 1 : 0)] : idx(BK, 2 + (l > 0.3 ? 2 : l > -0.1 ? 1 : 0)); });
  leafMass(img, M, { R: HAZL, b: 3, cell: 7 * sc + 1, shape: 'round', seed, holes: 0, tips: 2, ao: 0.5, global: 0.6 });   // (no moon crest: it stands near the road, and the back stays darker than the ground he walks)
  // a few nuts in their pale husks, where the light is
  berries(img, M.filter((m, i) => i % 5 === 2 && m.x > cx).map((m) => [Math.round(m.x + m.rx * 0.3), Math.round(m.y + m.ry * 0.4)]), THATCH);
  selOutline(img, OL, null); return [img, cx, H - 1]; }
// a length of hawthorn hedge (96 wide) on its bank: the old laid stems slanting through its foot, a dense twiggy body of
// small leaves cut square once and grown ragged since, haws on it; v 1 has a stile in it; v 2 a sapling let grow from it
export function hedge(v) { const W = 96, H = 60, img = new Img(W, H), G = H - 1, r = R0(v + 1, 4);
  // the bank, turfed
  for (let x = 0; x < W; x++) { const top = G - 7 - Math.round(Math.sin(x / 13 + v) * 1.5 + hash(x >> 3, v, 2)); for (let y = top; y <= G; y++) { const d = y - top; img.px(x, y, d === 0 ? GR[hash(x >> 1, 0, v) > 0.5 ? 4 : 3] : d === 1 ? GR[2] : idx(EA, d > 5 ? 1 : 2 + (hash(x >> 2, d >> 1, v) > 0.7 ? 1 : 0))); } }
  // the pleachers: stems laid at a slant long ago, still alive, and the uprights grown from them
  const gap = (x) => v === 1 && x > 32 && x < 64;
  for (let k = 0; k < 6; k++) { const x0 = -10 + k * 20 + r() * 6; if (gap(x0 + 14)) continue; limb(img, [[x0, G - 8], [x0 + 16, G - 16], [x0 + 32, G - 22]], 4, 2.4, { R: BK, b: 2, seed: k, clip: (x) => !gap(x) }); }
  for (let k = 0; k < 7; k++) { const x0 = 6 + k * 13 + r() * 5; if (gap(x0)) continue; limb(img, [[x0, G - 12], [x0 + (r() - 0.5) * 6, G - 30], [x0 + (r() - 0.5) * 10, G - 44]], 2.6, 1.4, { R: BK, b: 2, seed: k + 9 }); }
  // the body: cut square once, ragged now
  const M = []; for (let x = 6; x < W; x += 13 + r() * 5) { if (gap(x) || gap(x - 8) || gap(x + 8)) continue; M.push({ x, y: G - 30 - r() * 6, rx: 12 + r() * 5, ry: 15 + r() * 4, z: (r() - 0.5) * 0.4 }); }
  leafMass(img, M, { R: THNL, b: 3, cell: 5.4, shape: 'fine', seed: v + 30, holes: 0, tips: 2, crest: OLV[5], ao: 0.6, global: 0.6, form: { x: W / 2, y: G - 34, rx: 60, ry: 22 } });
  if (v === 1) { const P = (x, top) => { for (let y = top; y < G - 5; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, idx(BK, i === 3 ? 4 : i === 0 ? 1 : 3 - (hash(i, y >> 3, x) > 0.8 ? 1 : 0))); for (let i = 0; i < 4; i++) img.px(x + i, top, BK[i > 1 ? 5 : 4]); };
    P(36, G - 40); P(58, G - 40);
    const rail = (y) => { for (let x = 34; x < 64; x++) { img.px(x, y, BK[x > 58 ? 5 : 4]); img.px(x, y + 1, BK[3]); img.px(x, y + 2, BK[1]); } }; rail(G - 34); rail(G - 24);
    for (let x = 42; x < 56; x++) { img.px(x, G - 15, BK[5]); img.px(x, G - 14, BK[3]); img.px(x, G - 13, BK[2]); img.px(x, G - 12, BK[1]); }   // the step
    for (const x of [44, 53]) for (let y = G - 11; y < G - 5; y++) { img.px(x, y, BK[2]); img.px(x + 1, y, BK[3]); } }
  if (v === 2) { limb(img, [[40, G - 8], [43, G - 40], [50, G - 58]], 4.4, 2, { R: BK, b: 3, rim: true }); leafMass(img, [{ x: 50, y: G - 56, rx: 12, ry: 8 }, { x: 60, y: G - 50, rx: 9, ry: 6, z: 0.2 }], { R: OAKL, b: 3, cell: 5.4, shape: 'oak', seed: 7, holes: 0, tips: 2, crest: GR[5] }); }
  berries(img, M.filter((m, i) => i % 2 === 1).map((m) => [Math.round(m.x + 4), Math.round(m.y - 3)]));
  selOutline(img, OL, null, { only: (x, y) => y < G - 6 }); return [img, W >> 1, H - 1]; }

// ---------------------------------------------------------------- the old oakwood
// A great oak whole (about 340 tall): open-grown, a bole a man could hide behind, buttressed into the ground, its limbs
// leaving it low and crooking out level before they climb, the crown a dome of lobes on the limbs' ends with the dark
// under it and sky between the low lobes. Ivy up its shaded side. o.hollow: a rotted hollow at its foot; o.fungus:
// bracket fungus up the bole and a dead limb out of the crown (the oldest tree). o.ext, o.fall (and o.deep, the rows
// the picture goes on under its foot): an oak at the brow of a bank (woods_flora rootFlare).
export function oak(seed, o = {}) { const W = 460, H = o.h ?? 340, img = new Img(W, H + (o.deep ?? 0)), cx = W / 2, bw = o.bw ?? 58, G = H - 2, k = H / 340, Yf = Math.round(H * 0.46), r = R0(seed, 5), alt = seed % 2;
  const lean = (y) => Math.sin(y / 70 + seed) * 3, Y = (y) => Math.round(y * k);
  const Lb = (pts, w0, w1, op = {}) => limb(img, pts, w0, w1, { R: BK, b: 2, rim: true, moss: 0.35, seed: seed + pts.length * 7 + Math.round(pts[0][0]), ...op });
  rootFlare(img, cx, G, bw * 1.45, { seed, n: 3, len: 34, rise: 22, thick: 13, ext: o.ext, fall: o.fall, moss: 0.35 });
  // the limbs, back ones first
  const f = o.fungus ? 0.74 : 1, bk = { dark: 1, broken: !!o.fungus };   // (the oldest oak's crown has died back: its leaders end short and broken)
  Lb([[cx - 8, Yf + 4], [cx - 30, Yf - Y(40)], [cx - 50, Yf - Y(70 * f)], [cx - 88, Yf - Y(112 * f)]], 21, 6, bk);
  Lb([[cx + 6, Yf - 4], [cx + 30, Yf - Y(50)], [cx + 40, Yf - Y(96 * f)], [cx + 72, Yf - Y(128 * f)]], 21, 6, bk);
  Lb([[cx, Yf + 10], [cx + 6, Yf - Y(60)], [cx - 8, Yf - Y(100 * f)], [cx - 2, Yf - Y(146 * f)]], 18, 5, bk);
  // the great low limbs, each with an elbow: out, a dip, then up into the crown
  Lb([[cx - bw * 0.2, Yf + 36], [cx - 58, Yf + 30], [cx - 96, Yf + (alt ? 22 : 12)], [cx - 122, Yf + (alt ? -4 : 6)], [cx - 150, Yf - 30], [cx - 168, Yf - 62]], 27, 7);
  Lb([[cx + bw * 0.2, Yf + 24], [cx + 70, Yf + 14], [cx + 108, Yf + (alt ? 0 : 10)], [cx + 140, Yf - 12], [cx + 172, Yf - 44], [cx + 184, Yf - 72]], 29, 7);
  Lb([[cx - 64, Yf + 28], [cx - 78, Yf - 8], [cx - 104, Yf - 46], [cx - 112, Yf - 70]], 9, 4); Lb([[cx + 112, Yf + 6], [cx + 110, Yf - 34], [cx + 128, Yf - 74]], 9, 4);
  Lb([[cx - 120, Yf + 4], [cx - 150, Yf + 6], [cx - 176, Yf - 4]], 6, 3, { twigs: 4 }); Lb([[cx + 150, Yf - 22], [cx + 182, Yf - 18], [cx + 204, Yf - 28]], 6, 3, { twigs: 4 });
  if (o.fungus) Lb([[cx + 40, Yf - Y(90)], [cx + 88, Yf - Y(122)], [cx + 122, Yf - Y(138)], [cx + 144, Yf - Y(146)]], 10, 3, { R: BARE, b: 3, broken: true, twigs: 0, moss: 0 });   // a limb dead in the crown
  // the bole
  const rows = bole(img, { y0: Yf - 6, y1: G + 1, cx: (y) => cx + lean(y), w: (y) => { const v = (y - Yf) / (G - Yf); return bw * (0.8 + 0.2 * v) + (v > 0.74 ? Math.pow((v - 0.74) / 0.26, 2.2) * bw * 0.6 : 0); }, style: 'oak', seed,
    knots: [{ y: Yf + 50, u: 0.64, r: 4 }, { y: G - 76, u: 0.32, r: 3 }], moss: { west: 0.5, foot: 44 }, lichen: 6 });
  // the fork: the bole's head parts into its two great leaders (over it, so it never shows a flat top)
  for (const [s, dx] of [[-1, 14], [1, 18]]) limb(img, [[cx + s * 6 + lean(Yf + 34), Yf + 34], [cx + s * 12, Yf - 8], [cx + s * (dx + 14), Yf - 48], [cx + s * (dx + 24), Yf - 70]], bw * 0.52, 12, { R: BK, b: 2, rim: s > 0, moss: 0.3, seed: seed + dx });
  if (o.hollow) { const hx = cx - 4, hy = G - 34, hw = 13, hh = 30, sh = (y) => hw * Math.sqrt(clamp(1 - Math.pow((y - hy) / hh, 2) * (y < hy ? 1 : 0.4), 0, 1)) * (y < hy - hh * 0.6 ? 0.8 : 1);
    for (let y = hy - hh; y < G - 2; y++) { const w = sh(y); for (let x = Math.round(hx - w - 3); x <= hx + w + 3; x++) { const d = Math.abs(x - hx) - w; if (d > 3) continue;
      img.px(x, y, d < -1 ? (x < hx - w * 0.3 && y > hy - hh * 0.5 ? BK[1] : EA[0]) : d < 0 ? (x < hx ? BK[4] : BK[1]) : x < hx ? (d < 1.5 ? BK[1] : BK[3]) : d < 1.5 ? BK[5] : BK[3]); } }   // the callus rolled round its lips, the inner west wall in the moon
    for (let k2 = 0; k2 < 3; k2++) img.px(hx - 6 + k2 * 4, G - 3, EA[2]); }
  if (o.fungus) { brackets(img, cx + Math.round(bw * 0.32), G - 70, 3, 1); brackets(img, cx + Math.round(bw * 0.24), G - 132, 2, 1); brackets(img, cx - Math.round(bw * 0.36), G - 104, 2, -1); }
  if (o.ivy !== false) ivy(img, rows, { seed: seed + 4, top: o.hollow ? 0.45 : 0.72, n: o.hollow ? 7 : 11, side: 0.18 });
  // the crown: lobes on the limbs' ends, the far side of the dome first and darker
  const M = [], lob = (x, y, rx, ry, z = 0) => M.push({ x: cx + x + (r() - 0.5) * 6, y: Y(y) + (r() - 0.5) * 4, rx: rx * (0.9 + r() * 0.2), ry: Y(ry) * (0.9 + r() * 0.2), z });
  lob(-96, 50, 60, 38, -1); lob(4, 30, 66, 30, -1); lob(104, 46, 60, 36, -1); lob(-172, Yf / k - 64, 38, 30, -1); lob(178, Yf / k - 74, 36, 30, -1);
  lob(-152, Yf / k - 70, 40, 34); lob(-110, 62, 40, 36); lob(-50, 36, 44, 32); lob(18, 20 + alt * 6, 40, 22); lob(70, 34, 42, 32); lob(134, 62, 42, 36); lob(178, Yf / k - 66, 34, 30);
  lob(-188, Yf / k - 32, 28, 24); lob(198, Yf / k - 38, 24, 22); lob(-10, 60, 36, 30, 0.2); lob(46, 74, 30, 26, 0.1); lob(-80, 92, 30, 26, 0.1);
  lob(-124, Yf / k - 28, 34, 26, 0.3); lob(-64, Yf / k - 52, 34, 28, 0.3); lob(4, Yf / k - 72, 32, 26, 0.4); lob(66, Yf / k - 56, 36, 28, 0.3); lob(134, Yf / k - 32, 34, 26, 0.3); lob(-22, Yf / k - 36, 26, 20, 0.2);
  // each oak its own crown: the oldest stag-headed, its crown thinned and dead limbs standing out of it like antlers;
  // the oak at the wood's edge lopsided, reaching out over the open field to the east and the light
  let L = M; if (o.fungus) L = M.filter((m, i) => ![1, 2, 4, 8, 13, 16].includes(i)).map((m) => ({ ...m, y: m.y + 26 }));
  else if (seed === 8) L = M.filter((m) => m.x > cx - 175).map((m) => ({ ...m, x: cx + (m.x - cx) * 0.86 + 22, y: m.y - (m.x > cx ? 8 : 0) }));
  leafMass(img, L, { R: OAKL, b: 3, cell: 12, shape: 'oak', seed, holes: 0, tips: 3, crest: GR[5], ao: 0.4, global: 0.75, clip: (x, y) => y < G - 40 });
  if (o.fungus) { const dead = new Img(img.w, img.h);
    for (const [pts, w0] of [[[[cx - 6, Yf - 30], [cx - 14, 70], [cx - 34, 30], [cx - 30, 8]], 8], [[[cx + 20, Yf - 40], [cx + 44, 60], [cx + 62, 24], [cx + 84, 12]], 7], [[[cx - 34, 30], [cx - 58, 14]], 3], [[[cx + 62, 24], [cx + 56, 6]], 3], [[[cx - 70, 90], [cx - 104, 40], [cx - 120, 30]], 5]])
      limb(dead, pts, w0, 1.6, { R: BARE, b: 3, rim: true, broken: w0 > 6, twigs: 2, twigLen: 8, seed: Math.round(pts[0][0]) });
    for (let i = 0; i < img.d.length; i++) if (dead.d[i] >>> 24 && !(img.d[i] >>> 24)) img.d[i] = dead.d[i]; }   // only where the leaves leave room: out of the top, and in the gaps
  selOutline(img, OL, null, { only: (x, y) => y < G - 1 || x < cx - bw || x > cx + bw }); return [img, cx, G]; }
// The fallen giant's root plate, at the brink of the bank it stood on (laid OVER the ground: the picture's column BX is
// the bank's edge, its row G the ground line; the room's trunk runs on east from it, 40 px deep under that line). The
// oak went over to the east and took its ground with it: a disc of earth and roots stood up on edge, taller than a man,
// its underside turned a little to the eye, the roots that held it torn off round its rim; the butt of the bole swells
// up into the back of it; and at its foot the hollow it came out of, one root still in the earth across it. The moon
// is behind it: the face is in shade, the rim and the old turf on its far edge take the light.
export function rootplate() { const K = 1.3, BX = 84, G = 96, W = 136, H = G + 42, img = new Img(W, H);
  // the design is laid out on a 64 x 72 sheet from the brink and the ground line, and rasterised K times that size
  const X = (x) => BX + (x - 64) * K, Y = (y) => G + (y - 72) * K, P = (pts) => pts.map(([x, y]) => [X(x), Y(y)]);
  const cx = X(47), cy = Y(50), RX = 17 * K, RY = 44 * K;
  const under = (x, y) => y >= G && x < BX;   // the bank itself: nothing of the plate shows in it
  // the rim is broken ground, never a drawn curve: lumps and bites round it (by angle)
  const rim = (u, v) => { const a = Math.atan2(v, u); return 1 + 0.08 * Math.sin(a * 5 + 1) + 0.06 * Math.sin(a * 9 + 2.3) + 0.08 * (hash(Math.floor((a + 4) * 3), 3, 7) - 0.5); };
  const disc = (ox, fn) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (under(x, y)) continue; const u = (x + 0.5 - cx - ox) / RX, v = (y + 0.5 - cy) / RY, e = Math.hypot(u, v) / rim(u, v); if (e <= 1) { const c = fn(x, y, u, v, e); if (c) img.px(x, y, c); } } };
  // the butt of the bole: the trunk's own bark (woods_kit logSide), its top swept up into the back of the plate
  const top = (x) => { const t = clamp((x - BX + 2) / 38, 0, 1); return Math.round(G - 36 * Math.pow(1 - t, 2.2)); };
  for (let x = BX - 6; x < W; x++) { const y0 = top(x), y1 = G + 40; for (let y = y0; y < y1; y++) { if (under(x, y)) continue; const j = y - y0, v = (j + 0.5) / (y1 - y0); let t = 3 + (v < 0.18 ? 1 : v < 0.45 ? 0 : v < 0.8 ? -1 : -2);
      if (hash(Math.floor(x / 5), (y - G + 40) >> 1, 31) < 0.18 && v > 0.15 && v < 0.85) t -= 1;
      if (x < BX + 13 - j * 0.14) t = Math.min(t, 1);   // the plate's shadow on it
      let c = idx(BK, t); if (j === 0 && x > BX + 26 && hash(x >> 2, 1, 8) > 0.35) c = idx(MO, 4); img.px(x, y, c); } }
  // the plate's thickness on its near edge (east): torn earth, moonlit, the turf it carried still on it in lengths
  disc(6, (x, y, u, v, e) => (e > 0.86 && u > 0.2 && hash(y >> 4, 2, 19) > 0.4 ? idx(MO, v < -0.3 ? 4 : 3) : idx(EA, v < -0.45 ? 4 : v > 0.3 ? 2 : 3)));
  // what the turf still grows: a few blades, hanging over now
  for (const [yy, n] of [[19, 4], [41, 5]]) { const y = Math.round(Y(yy)); let x = W - 1; while (x > 0 && !img.a(x, y)) x--; if (x > BX + 16) continue; for (let i = 1; i <= n; i++) img.px(x + i, y + (i >> 1) + (i === n ? 1 : 0), MO[i < 3 ? 3 : 4]); }
  // the face: the underside of the ground, in shade; packed earth in clods, darker down toward the hollow
  disc(0, (x, y, u, v, e) => { const clod = hash(Math.floor((x + (y >> 3) * 3) / 7), Math.floor(y / 6), 91);
    let t = v < -0.55 ? 2 : v > 0.25 ? 1 : 1 + (clod > 0.55 ? 1 : 0); if (e > 0.86 && v < -0.1 && u > -0.75) t = 3 + (v < -0.6 && u > -0.2 ? 1 : 0); else if (v < -0.55 && clod > 0.7) t = 3; else if (v > 0.25 && clod < 0.3) t = 0;
    return idx(EA, t); });
  // clods standing off the face, and two stones it kept hold of
  for (const [x, y, rx, ry] of [[37, 27, 4, 4], [36, 47, 3, 4], [57, 44, 4, 5]]) img.ellipse(X(x), Y(y), rx * K, ry * K, (px, py, u, v) => (under(px, py) ? 0 : idx(EA, 2 + (v < -0.35 ? 1 : 0) - (v > 0.4 ? 1 : 0))));
  for (const [x, y, rx, ry] of [[53, 31, 3, 2], [55, 56, 2.4, 2]]) img.ellipse(X(x), Y(y), rx * K, ry * K, (px, py, u, v) => idx(ST, 2 + (v < -0.2 && u > -0.3 ? 1 : 0)));
  // the hollow at its foot (in the ground, west of it): a dark scoop under a torn edge, its far wall catching the moon
  const hx0 = Math.round(X(4)), hx1 = Math.round(X(40)), dep = (x) => { const t = (x - hx0) / (hx1 - hx0); return Math.round(3 + 19 * Math.sin(Math.PI * 0.76 * Math.pow(t, 1.2))); };
  for (let x = hx0; x <= hx1; x++) for (let j = 0; j < dep(x); j++) { const w = x - hx0 - j * 0.5; const t = (x - hx0) / (hx1 - hx0), fl = dep(x) - j; img.px(x, G + j, w < 3 ? EA[5] : w < 6 ? EA[4] : t < 0.62 && fl <= 2 ? EA[4] : t < 0.7 && fl <= 5 ? EA[fl <= 3 || hash(x >> 2, j >> 1, 44) > 0.5 ? 3 : 2] : fl <= 2 ? EA[1] : OL); }
  // The roots, each drawn where it lies (far ones first). They leave the middle of the face thick, wind out over the
  // earth and are torn off short past the rim, a pale broken end on the big ones; gravity has every end. One still
  // holds: it bridges the hollow to the ground it grew in. The upper ones stand in the moon, the rest in shade.
  const inHollow = (x, y) => x >= hx0 && x <= hx1 && y >= G && y < G + dep(x);
  const root = (pts, w0, w1, b = 1) => { const im = new Img(W, H); branch(im, P(pts), w0 * K, w1 * K, { R: RT, b }); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = im.get(x, y); if (c >>> 24 && (!under(x, y) || inHollow(x, y))) img.px(x, y, c); } };
  const torn = (xx, yy) => { const x = Math.round(X(xx)), y = Math.round(Y(yy)); img.px(x, y - 1, RT[4]); img.px(x + 1, y - 1, RT[5]); img.px(x, y, RT[3]); img.px(x + 1, y, RT[4]); img.px(x, y + 1, RT[2]); img.px(x + 1, y + 1, RT[3]); };
  root([[36, 18], [33, 13], [29, 9], [26, 9]], 4, 2.4, 2); root([[32, 43], [27, 43], [24, 45], [22, 49]], 4, 2.4, 1); root([[22, 50], [21, 55], [21.5, 60]], 1.5, 0.9, 1);   // stubs at the rim, from the far side of it
  root([[50, 48], [52, 40], [56, 31], [57, 22], [61, 14], [66, 9]], 6, 2.8, 2); torn(66, 8.5);                        // up and over the near rim
  root([[47, 50], [44, 40], [45, 30], [43, 20], [43, 10], [40, 3]], 8, 3.2, 2); torn(39.5, 2.5);                      // up
  root([[45, 51], [40, 45], [36, 36], [30, 30], [26, 23], [20, 20], [17, 22]], 7, 2.8, 2); torn(16.5, 21.5); root([[18, 23], [17, 29], [17.5, 35]], 1.5, 0.9, 1);   // up to the west, a rootlet off its end
  root([[51, 55], [55, 60], [57, 66], [58, 72]], 5, 4, 1); root([[48, 57], [49, 62], [47, 67], [47, 72]], 8, 6, 1);   // down into the ground it stands in
  root([[46, 55], [42, 60], [40, 66], [37, 71], [35, 79]], 6, 2.8, 1); torn(34.5, 80);                               // down into the hollow, snapped there
  root([[46, 52], [40, 53], [34, 57], [27, 59], [20, 64], [13, 72], [8, 77]], 7.5, 3.4, 1);                          // the one that held
  root([[27, 60], [25, 65], [25.5, 69]], 1.5, 0.9, 1);
  // torn ends left in the hollow's far wall, and the earth heaved up at its lip
  root([[5, 76], [10, 78], [13, 81]], 2.6, 1.2, 2); root([[28, 86], [26, 83], [25, 79]], 2.2, 1, 1);
  img.ellipse(hx0 - 2, G, 6, 4, (x, y, u, v) => (y >= G + 1 ? 0 : idx(EA, v < -0.3 ? 4 : 3)));
  // its foot is bedded in the turf: the lip's own blades stand in front of its last rows
  for (let x = hx1 + 1; x < BX; x++) for (let y = G - 3; y < G; y++) if (hash(x >> 1, 9, 5) < (y - (G - 4)) * 0.22) img.px(x, y, 0);
  img.outline(OL, { only: (x, y) => !(y >= G - 1 && x < BX && !(x >= hx0 - 8 && x <= hx1 + 1)) && !(y === G - 1 && x <= hx1 + 1 && x > hx0) });
  return [img, BX, G]; }

// ---------------------------------------------------------------- the river
// An alder leaning out over the water (about 320 tall): two stems from one stool (the second younger, standing back),
// dark fissured bark with damp moss up the shaded side, a narrow crown of small dark leaves round the upper stem in an
// uneven column, last year's cones black on the bare twigs at its edges
export function alder(seed, o = {}) { const W = 200, H = 330, img = new Img(W, H + (o.deep ?? 0)), s = seed % 2 ? 1 : -1, cx = W / 2 - s * 30, G = H - 2, lean = (v) => s * (1 - v) * (1 - v) * 56, r = R0(seed, 6);
  const sx = (y, l = lean) => cx + l(clamp((y - 30) / (G - 30), 0, 1));
  rootFlare(img, cx, G, 24, { seed, n: 2, len: 18, rise: 12, thick: 8, b: 1, ext: o.ext, fall: o.fall, moss: 0.5 });
  // the second stem, back and darker
  const lean2 = (v) => -s * 8 + s * (1 - v) * (1 - v) * 20; bole(img, { y0: 90, y1: G - 4, cx: (y) => cx - s * 6 + lean2(clamp((y - 90) / (G - 90), 0, 1)), w: (y) => lerp(6, 11, Math.pow((y - 90) / (G - 90), 2)), style: 'alder', b: 0, seed: seed + 1, rim: CL[2] });
  // limbs: short, rising, all the way up the stem
  const tips = [];
  for (let kk = 0; kk < 8; kk++) { const v = 0.05 + kk * 0.085, y = 30 + (G - 32) * v, x = sx(y), sd = kk % 2 ? 1 : -1, len = (38 - kk * 2.6) * (0.8 + r() * 0.4);
    const pts = [[x, y], [x + sd * len * 0.5, y - 10], [x + sd * len, y - 14 - r() * 6]]; limb(img, pts, 4.5 - kk * 0.3, 1.6, { R: BK, b: 1, dark: sd < 0 ? 1 : 0, seed: kk }); tips.push([pts[2], sd, v]); }
  bole(img, { y0: 20, y1: G + 1, cx: (y) => sx(y), w: (y) => lerp(10, 22, Math.pow((y - 20) / (G - 20), 2.4)), style: 'alder', seed, moss: { west: 0.85, foot: 30 }, lichen: 3 });
  // the crown: a column of small lobes up the stem, the moon side fuller
  const M = [];
  for (let kk = 0; kk < 12; kk++) { const v = 0.02 + kk * 0.052 + r() * 0.02, y = 30 + (G - 32) * v, sd = kk % 2 ? 1 : -1, x = sx(y) + sd * (8 + r() * 18) + (sd > 0 ? 4 : 0);
    M.push({ x, y: y - 4, rx: 16 + r() * 10 - kk * 0.4, ry: 11 + r() * 6, z: sd > 0 ? 0.1 : -0.3 }); }
  M.push({ x: sx(30) + 2, y: 22, rx: 18, ry: 14, z: 0 }); M.sort((p, q) => p.z - q.z || p.y - q.y);
  leafMass(img, M, { R: ALDL, b: 3, cell: 7, shape: 'round', seed, holes: 0, tips: 2, crest: LF[5], ao: 0.4, global: 0.8 });
  // bare twigs at its edges, cones on them
  for (const [[x, y], sd, v] of tips) if (v > 0.25) { twigs(img, x, y, sd, -0.6, 3, { R: BK, b: 1, seed: Math.round(x), len: 11, spread: 1 }); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) img.px(x + sd * 9 + i, y - 6 + j, i + j > 1 ? BK[0] : BK[2]); }
  selOutline(img, OL, null); return [img, cx, G]; }
// A weeping willow (about 250 tall, 290 wide): a short thick bole in a braided bark, leaning, that splits into great limbs
// arching up and over; from their arches the withies hang in curtains, the back curtain dark and close, the front one in
// bunches with the dark between them, the moon down their east side and their tips ragged. o.dead: the blight's willow,
// its withies bare grey cords, broken and few.
export function willow(seed, o = {}) { const W = 290, H = 256, img = new Img(W, H), cx = 130, G = H - 2, r = R0(seed, 7), dead = !!o.dead;
  const arcs = dead ? [[-1, 118, 66], [1, 136, 60], [-1, 84, 90], [1, 98, 94], [1, 52, 108], [-1, 46, 102]] : [[-1, 112, 82], [1, 132, 70], [-1, 62, 104], [1, 82, 108], [1, 26, 122], [-1, 20, 116]];
  const arch = [];
  for (const [s, dx, up] of arcs) { const p = dead ? [[cx + 8, 126], [cx + 8 + s * dx * 0.25, 126 - up * 0.72], [cx + 8 + s * dx * 0.6, 126 - up], [cx + 8 + s * dx, 126 - up * 0.8], [cx + 8 + s * dx * 1.12, 126 - up * 0.48]] : [[cx + 8, 126], [cx + 8 + s * dx * 0.3, 126 - up * 0.8], [cx + 8 + s * dx * 0.72, 126 - up * 0.9], [cx + 8 + s * dx, 126 - up * 0.66]];
    limb(img, p, dead ? 10 : 12, dead ? 1.6 : 3, { R: BK, b: dead ? 1 : 2, rim: true, dark: dx < 60 ? 1 : 0, seed: dx, moss: dead ? 0 : 0.3, broken: dead && dx % 3 === 0 }); arch.push(p); }
  rootFlare(img, cx, G, 40, { seed, n: 2, len: 22, rise: 16, thick: 10, moss: dead ? 0 : 0.4, b: dead ? 1 : 2 });
  bole(img, { y0: 112, y1: G + 1, cx: (y) => cx + (1 - (y - 112) / (G - 112)) * 12, w: (y) => lerp(28, 42, Math.pow((y - 112) / (G - 112), 2)), style: 'willow', seed, b: dead ? 1 : 2, knots: [{ y: 182, u: 0.4, r: 4 }], moss: dead ? {} : { west: 0.6, foot: 26 } });
  // the dome the withies fall from: the arches' leafy backs, one form, the moon on its east shoulder
  const topAt = new Array(W).fill(1e9);
  if (!dead) { const M = []; for (let k = 0; k < 9; k++) { const x = cx - 112 + k * 31 + (r() - 0.5) * 8, u = (x - cx - 10) / 140; M.push({ x, y: 36 + u * u * 74 + (r() - 0.5) * 6, rx: 28 + r() * 8, ry: 22 + r() * 6 - Math.abs(u) * 6, z: k % 2 ? 0.2 : -0.2 }); }
    const lay = leafMass(img, M, { R: WILL, b: 3, cell: 6, shape: 'spray', seed, holes: 0, tips: 0, ao: 0.6, global: 0.8 });
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (lay.a(x, y)) { topAt[x] = y; break; } }
  else for (const p of arch) for (const q of [...Array(60)].map((_, i) => along(p, i / 59))) { const x = Math.round(q.x); for (let d = -2; d <= 2; d++) if (x + d >= 0 && x + d < W) topAt[x + d] = Math.min(topAt[x + d], Math.round(q.y) + 2); }
  // the withies: a strand of narrow leaves, its foot lit where it turns to the moon; in curtains, back to front
  const R = dead ? [BK[0], BK[1], BK[1], BK[2], BK[3], BK[4], BK[5]] : WILL;
  const strand = (x, y0, L, tone, step, sw) => { for (let j = 0; j < L; j++) { const v = j / L, X = Math.round(x + Math.sin(j / 15 + x) * 1.1 + sw * v * v), t = tone + (v > 0.86 ? -1 : 0); img.px(X, y0 + j, idx(R, t));
    if (!dead && j % step < 2 && j > 1 && j < L - 2) img.px(X + ((j / step) & 1 ? 1 : -1), y0 + j + 1, idx(R, t + ((j / step) & 1 ? 1 : -1))); } };
  for (const layer of dead ? [1] : [0, 1, 2]) for (let x = 10; x < W - 8; x += dead ? 5 : layer === 0 ? 2 : 3) { const top = topAt[x]; if (top > 1e8) continue; const u = Math.abs((x - cx) / (W / 2)), bunch = Math.floor((x + layer * 7) / (dead ? 9 : 7 + layer * 3));
    if (hash(bunch, layer, seed) < (dead ? 0.4 : layer === 0 ? 0.04 : 0.3)) continue;
    const L = Math.round((dead ? 30 + hash(x, 3, seed) * 60 : 96 + u * 56 + hash(bunch, 5, seed) * 40 - layer * 14) * (0.72 + hash(x, 1, seed) * 0.28)), lit = x > cx + 40 ? 1 : x < cx - 50 ? -1 : 0, y0 = top + (dead ? 0 : 6 + layer * 5 + Math.floor(hash(x, 7, seed) * 6));
    strand(x, y0, Math.min(L, G - y0 - 6), (dead ? 2 : layer === 0 ? 1 : 2 + (layer === 2 ? 1 : 0)) + lit, layer === 2 ? 3 : 4, (hash(bunch, 9, seed) - 0.5) * 6); }
  selOutline(img, OL, null, { only: (x, y) => !dead && y < 150 || y > G - 30 }); return [img, cx, G]; }
// A pollard willow on the bank (about 130 tall): cut at head height for generations, a fat hollowing stub with a swollen
// knuckled head (the bolling), the year's shoots straight up out of it in a fan, narrow leaves along them
export function pollard(seed) { const W = 120, H = 140, img = new Img(W, H), cx = 60, G = H - 2, r = R0(seed, 8), M = [];
  // the year's shoots, straight up out of the head in a fan, the narrow leaves soft along their upper lengths
  for (let kk = 0; kk < 20; kk++) { const a = -Math.PI * (0.16 + (kk / 19) * 0.68) + (r() - 0.5) * 0.06, len = 50 + r() * 34 - Math.abs(Math.cos(a)) * 12, x0 = cx + Math.cos(a) * 14, y0 = 62, ex = x0 + Math.cos(a) * len * 0.8, ey = y0 + Math.sin(a) * len;
    seg(img, [[x0, y0], [x0 + Math.cos(a) * len * 0.4, y0 + Math.sin(a) * len * 0.42], [ex, ey]], idx(BK, Math.cos(a) > 0 ? 3 : 2));
    for (const f of [0.6, 0.78, 0.94]) if (f > 0.9 || r() < 0.6) M.push({ x: x0 + (ex - x0) * f, y: y0 + (ey - y0) * f, rx: 4 + r() * 2.5, ry: 6 + r() * 3, z: (Math.cos(a) > 0 ? 0.2 : -0.2) + (f - 0.7) }); }
  M.sort((p, q) => p.z - q.z);
  leafMass(img, M, { R: WILL, b: 3, cell: 4, shape: 'spray', seed, holes: 0, tips: 2, crest: MO[6], ao: 0.4, global: 0.8 });
  bole(img, { y0: 70, y1: G + 1, cx, w: (y) => lerp(30, 38, Math.pow((y - 70) / (G - 70), 2)), style: 'willow', seed, knots: [{ y: 104, u: 0.62, r: 3 }], moss: { west: 0.6, foot: 18 } });
  // the bolling: a head of knuckles, one where each year's shoots were cut, moss in its folds
  img.ellipse(cx, 68, 21, 9, (px, py, u, v) => idx(BK, 2 + (u * 0.48 - v * 0.62 > 0.3 ? 1 : 0)));   // the head swollen over the stub
  for (const [dx, dy, rr] of [[-17, 70, 6], [17, 69, 6], [-10, 64, 6], [10, 63, 6], [0, 61, 6], [-21, 75, 4], [21, 75, 4]]) img.ellipse(cx + dx, dy, rr, rr * 0.7, (px, py, u, v) => { const l = u * 0.48 - v * 0.62, d = Math.hypot(u, v); return d > 0.8 && l < 0.1 ? BK[1] : v < -0.2 && u < 0.3 && hash(px >> 1, py >> 1, seed) > 0.45 ? MO[l > 0 ? 3 : 2] : idx(BK, 1 + (l > 0.45 ? 2 : l > -0.1 ? 1 : 0)); });
  rootFlare(img, cx, G, 38, { seed, n: 1, len: 14, rise: 10, thick: 8, moss: 0.4 });
  selOutline(img, OL, null); return [img, cx, G]; }

// ---------------------------------------------------------------- Gallows Hill
// A hawthorn shorn by the wind off the hill (about 120 tall): its stem leaning and twisted east, every limb streaming
// that way, the windward side bare twigs and the lee a dense flat-topped mass of small leaves; haws in it, lichen on it
export function thorn(seed) { const W = 170, H = 130, img = new Img(W, H), G = H - 2, r = R0(seed, 9);
  // two stems twisted round each other, leaning off the wind, every limb streaming east
  limb(img, [[34, G + 2], [36, G - 26], [48, G - 52], [70, G - 74], [102, G - 88]], 9, 4, { R: BK, b: 2, dark: 1, seed: 1 });
  limb(img, [[44, G + 2], [40, G - 22], [46, G - 44], [62, G - 66], [92, G - 80], [128, G - 92]], 11, 3, { R: BK, b: 2, rim: true, seed: 2 });
  limb(img, [[50, G - 48], [70, G - 56], [98, G - 60], [134, G - 66], [158, G - 70]], 5, 2, { R: BK, b: 2, rim: true, seed: 4 });
  limb(img, [[44, G - 40], [32, G - 60], [34, G - 82], [50, G - 96]], 5, 2, { R: BK, b: 2, seed: 3 });
  for (const [x, y, n, dx, dy] of [[50, G - 96, 3, -0.4, -1], [32, G - 72, 3, -1, -0.6], [36, G - 50, 2, -1, -0.3]]) twigs(img, x, y, dx, dy, n, { R: BK, b: 1, len: 14, seed: x + y, spread: 1.1 });   // the windward side, bare
  for (const [x, y] of [[158, G - 70], [140, G - 92], [112, G - 104]]) twigs(img, x, y, 1, -0.15, 3, { R: BK, b: 1, len: 12, seed: x, spread: 0.6 });
  // the leaves in tiers, shorn flat on top and streaming off downwind, gaps between them
  const M = [{ x: 70, y: G - 100, rx: 20, ry: 8, z: -0.4 }, { x: 102, y: G - 102, rx: 30, ry: 9, z: -0.2 }, { x: 132, y: G - 96, rx: 22, ry: 8 }, { x: 88, y: G - 88, rx: 22, ry: 8, z: 0.1 },
    { x: 124, y: G - 80, rx: 24, ry: 8, z: 0.2 }, { x: 152, y: G - 76, rx: 14, ry: 6, z: 0.3 }, { x: 108, y: G - 68, rx: 14, ry: 6, z: 0.3 }];
  leafMass(img, M, { R: THNL, b: 3, cell: 5, shape: 'fine', seed: seed + 3, holes: 0, tips: 2, crest: OLV[5], ao: 0.6, global: 0.7 });
  berries(img, [[120 + seed, G - 104], [144, G - 92], [96 - seed, G - 106], [130, G - 84]]);
  for (const [x, y] of [[40, G - 20], [44, G - 40]]) img.ellipse(x, y, 2.5, 2, (px, py, u, v) => (img.a(px, py) ? LICH[2 + (u + v < 0 ? 1 : 0)] : 0));
  selOutline(img, OL, null); return [img, 42, G]; }
// The hanging tree (about 340 tall): a dead oak, its crown long gone, the bark fallen from it in sheets so the wood shows
// silver, a lightning scar down the bole. Two heavy limbs are the pack's perches (the room lays its ledges on them: one
// west, 80 px up (clear of his head); one east, 128 px up), and a third, higher, is held out over the road, rubbed pale
// where the ropes run, with the ropes still on it. No birds (crows are foes in these woods).
export function hangTree() { const W = 400, H = 346, img = new Img(W, H), cx = 150, bw = 56, G = H - 2, T0 = G - 256;
  const D = (pts, w0, w1, op = {}) => limb(img, pts, w0, w1, { R: BK, b: 2, rim: true, seed: Math.round(pts[0][0] + pts[0][1]), ...op });
  // the bare crown: limbs elbowing out, forking, broken off
  D([[cx - 50, G - 270], [cx - 62, G - 312], [cx - 46, G - 338]], 7, 2, { twigs: 3 }); D([[cx - 88, G - 278], [cx - 124, G - 304]], 5, 2, { twigs: 3 });
  D([[cx + 10, G - 296], [cx + 44, G - 326]], 6, 2, { twigs: 3 }); D([[cx + 6, G - 280], [cx - 24, G - 322]], 6, 2, { twigs: 2 });
  D([[cx + 150, G - 206], [cx + 176, G - 250], [cx + 168, G - 290]], 8, 2, { twigs: 3 }); D([[cx + 84, G - 212], [cx + 100, G - 262], [cx + 126, G - 292]], 7, 2, { twigs: 3 });
  // the gallows limb, level over the road
  D([[cx + 8, G - 196], [cx + 70, G - 214], [cx + 150, G - 206], [cx + 226, G - 214]], 20, 7, { broken: true });
  // the perches: thick, nearly level, each with an elbow down to the bole
  D([[cx - 6, G - 56], [cx - 40, G - 72], [cx - 90, G - 72], [cx - 134, G - 74]], 18, 9, { broken: true }); D([[cx - 100, G - 72], [cx - 122, G - 100]], 5, 2, { twigs: 2 });
  D([[cx + 6, G - 100], [cx + 36, G - 120], [cx + 80, G - 120], [cx + 116, G - 122]], 18, 9, { broken: true }); D([[cx + 90, G - 120], [cx + 110, G - 150]], 5, 2, { twigs: 2 });
  rootFlare(img, cx, G, bw * 1.4, { seed: 5, n: 3, len: 30, rise: 22, thick: 13 });
  const ccx = (y) => cx + Math.sin(((y - T0) / 256) * 3) * 4;
  const rows = bole(img, { y0: T0, y1: G + 1, cx: ccx, w: (y) => { const v = (y - T0) / 256; return bw * (0.62 + 0.38 * Math.pow(v, 0.6)) + (v > 0.82 ? Math.pow((v - 0.82) / 0.18, 2) * bw * 0.5 : 0); }, style: 'oak', seed: 5, knots: [{ y: G - 80, u: 0.34, r: 4 }, { y: G - 210, u: 0.62, r: 4 }], lichen: 8 });
  // the fork: two great limbs out of the bole's head (over it, so it has no top), one snapped short
  D([[ccx(T0 + 30) - 4, T0 + 30], [cx - 12, T0 - 2], [cx - 50, G - 270], [cx - 104, G - 280]], 24, 4, { broken: true });
  D([[ccx(T0 + 30) + 6, T0 + 30], [cx + 8, T0 - 10], [cx + 12, G - 300], [cx + 2, G - 340]], 24, 4, { broken: true });
  // where the bark has gone: sheets of bare silvered wood, their lips of bark lit, and the lightning's track down the bole
  const bareAt = new Set(), mark = (x, y) => bareAt.add(y * W + x);
  for (const [y, x0, x1] of rows) { const v = (y - T0) / 256; if (v < 0.06 || v > 0.8) continue; const sc = x0 + (0.28 + 0.46 * fract(v * 1.3 + 0.2)) * (x1 - x0), j = Math.floor(y / 3);
    for (let x = Math.round(sc - 2 - hash(j, 1, 9) * 2); x <= sc + 2 + hash(j, 2, 9) * 3; x++) mark(x, y); }
  for (const [vy, vu, hw, hh] of [[0.4, 0.7, 7, 22], [0.62, 0.26, 5, 14]]) { const yc = T0 + vy * 256; for (const [y, x0, x1] of rows) { const d = (y - yc) / hh; if (Math.abs(d) > 1) continue; const xc = x0 + vu * (x1 - x0), w = hw * Math.sqrt(1 - d * d) * (0.75 + 0.5 * hash(y >> 2, 3, 7));
    for (let x = Math.round(xc - w); x <= xc + w * (0.8 + hash(y >> 1, 4, 7) * 0.4); x++) mark(x, y); } }
  for (const [y, x0, x1] of rows) for (let x = x0; x < x1; x++) { if (!bareAt.has(y * W + x)) { if (bareAt.has((y + 1) * W + x) || bareAt.has(y * W + x - 1)) img.px(x, y, BK[4]); continue; }   // the bark's broken lip, lit
    const u = (x - x0) / (x1 - x0); img.px(x, y, bareAt.has((y - 1) * W + x) && bareAt.has(y * W + x + 1) ? idx(BARE, 2 + (u > 0.62 ? 2 : u > 0.28 ? 1 : 0) - (hash(x >> 1, y >> 3, 8) > 0.86 ? 1 : 0)) : BARE[1]); }
  img.ellipse(cx + 2, G - 150, 9, 15, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.74 ? (u < 0 ? BK[4] : BK[1]) : v > 0.5 ? EA[1] : EA[0]; });   // a hollow like a mouth
  // the gallows limb rubbed pale where the ropes ran, the ropes, one cut short
  for (const [x, len] of [[cx + 110, 56], [cx + 160, 84], [cx + 206, 44]]) { for (let i = -2; i < 3; i++) img.px(x + i, G - 213 + Math.round((x - cx) * 0.01), BARE[4]); noose(img, x, G - 202, G - 202 + len); }
  for (let y = G - 204; y < G - 180; y++) { img.px(cx + 62, y, ROPE[3]); img.px(cx + 63, y, ROPE[1]); } img.px(cx + 62, G - 180, ROPE[4]); img.px(cx + 63, G - 180, ROPE[3]);
  selOutline(img, OL, null, { only: (x, y) => y < G - 1 }); return [img, cx, G]; }
const fract = (v) => v - Math.floor(v);

// ---------------------------------------------------------------- the barrows
// A silver birch (h tall): a slender stem a little sinuous, white with the lenticels across it in black dashes and the
// black diamonds under its old branch scars, its foot gone rough and black; thin limbs rising, their twigs weeping in
// fine hanging strings, small leaves turned yellow on them, sky through it everywhere
export function birch(seed, h = 300) { const W = 150, img = new Img(W, h), cx = W / 2, G = h - 2, lean = (v) => Math.sin(seed + v * 2.2) * 9 * (1 - v), r = R0(seed, 10), sx = (y) => cx + lean(clamp((y - 10) / (G - 10), 0, 1));
  const strings = [], M = [], top = Math.round(h * 0.16), n = 9 + (seed % 3);
  for (let kk = 0; kk < n; kk++) { const v = 0.05 + (kk / n) * 0.62 + (r() - 0.5) * 0.04, y = 12 + (G - 14) * v, x = sx(y), s = hash(kk, seed, 3) > (kk % 2 ? 0.25 : 0.75) ? 1 : -1, len = (24 + r() * 26) * (1 - Math.abs(v - 0.3) * 0.8);
    const pts = [[x, y], [x + s * len * 0.4, y - len * 0.45], [x + s * len, y - len * 0.3]]; limb(img, pts, 3.4 - v * 1.5, 1, { R: BK, b: 2, dark: s < 0 ? 1 : 0, seed: kk });
    for (let j = 0; j < 6; j++) { const p = along(pts, 0.3 + j * 0.13); strings.push([p.x, p.y, s, v]); }
    for (const f of [0.55, 0.95]) { const e = along(pts, f); M.push({ x: e.x + (r() - 0.5) * 6, y: e.y + 6 + r() * 6, rx: 8 + r() * 5, ry: 8 + r() * 5, z: (s > 0 ? 0.1 : -0.3) + (r() - 0.5) * 0.3 }); } }
  // the leader: the stem fines away into a whip, twigs off it
  limb(img, [[sx(top + 4), top + 4], [sx(top) + 2, top - 20], [sx(4) - 2, 4]], 7, 1.2, { R: BIRCH, b: 3, seed: 2 }); twigs(img, sx(4) - 2, 6, 0.3, -1, 3, { R: BK, b: 2, len: 9, seed: seed + 1 });
  bole(img, { y0: top, y1: G + 1, cx: sx, w: (y) => lerp(7, 15, Math.pow((y - top) / (G - top), 2)), style: 'birch', seed, foot: Math.round(h * 0.13), rim: BIRCH[5], rim2: BIRCH[4] });
  // the black diamonds under the old branch scars
  for (const [x, y] of [[sx(G * 0.5), G * 0.5], [sx(G * 0.66), G * 0.66], [sx(G * 0.34), G * 0.34]].slice(0, 2 + (seed % 2))) for (const [i, j] of [[0, 0], [-1, 1], [0, 1], [1, 1], [-2, 2], [-1, 2], [0, 2], [1, 2], [-1, 3], [0, 3]]) img.px(Math.round(x) + i, Math.round(y) + j, CHARR[1]);
  // small loose masses of yellowed leaf at the limbs' ends, the sky through them, and the weeping strings under them
  leafMass(img, M.sort((p, q) => p.z - q.z), { R: BIRL, b: 3, cell: 3.4, shape: 'spray', seed, holes: 0, tips: 4, crest: AUT[5], ao: 0.4, global: 0.9 });
  for (const [x, y, s, v] of strings) { const L = 12 + Math.floor(hash(Math.round(x), Math.round(y), seed) * 22), sw = s * (1 + hash(Math.round(y), 2, seed) * 3);
    let lx = -1, ly = -1; for (let j = 0; j < L; j++) { const X = Math.round(x + sw * Math.sin((j / L) * 1.4)), Y = Math.round(y + j); if (X !== lx || Y !== ly) { if (!img.a(X, Y)) img.px(X, Y, BK[1]); } lx = X; ly = Y;
      if (j > 1 && j % 3 === 1) { const t = 3 + (x > cx ? 1 : -1) + (hash(X, Y, seed) > 0.6 ? 1 : 0), sd = (j / 3) & 1 ? 1 : -1; img.px(X + sd, Y, idx(BIRL, t)); img.px(X + sd, Y + 1, idx(BIRL, t - 1)); img.px(X + sd * 2, Y + 1, idx(BIRL, t)); } } }
  selOutline(img, BIRCH[0], null); return [img, cx, G]; }
// An ancient yew (about 230 tall, 320 wide): a short bole of many stems grown into one, fluted and red under its flaking
// bark, hollow at the heart; a broad black crown in flat-bottomed tiers of needled sprays, a few red arils at its edge
export function yew(seed) { const W = 330, H = 236, img = new Img(W, H), cx = W / 2, G = H - 2, r = R0(seed, 11);
  for (const [s, dx, y] of [[-1, 116, 98], [1, 124, 92], [-1, 64, 62], [1, 54, 58], [-1, 150, 130], [1, 152, 124]]) limb(img, [[cx + s * 10, 160], [cx + s * dx * 0.45, y + 30], [cx + s * dx, y]], 14, 4, { R: RT, b: 2, rim: true, dark: s < 0 ? 1 : 0, seed: dx });
  rootFlare(img, cx, G, 66, { seed, n: 3, len: 28, rise: 20, thick: 12, R: RT, b: 2, moss: 0.3 });
  // the stems grown together: three boles side by side, the middle one in front
  for (const [dx, w0, w1, lean, b] of [[-20, 30, 44, -10, 0], [24, 28, 42, 12, 0], [0, 40, 60, 0, 1]]) bole(img, { y0: 112, y1: G + 1, cx: (y) => cx + dx + lean * (1 - (y - 112) / (G - 112)), w: (y) => lerp(w0, w1, Math.pow((y - 112) / (G - 112), 2)), style: 'yew', R: RT, b, seed: seed + dx, moss: { west: 0.3, foot: 16 } });
  img.ellipse(cx - 6, G - 38, 6, 16, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.72 ? (u < 0 ? RT[4] : RT[1]) : EA[0]; });   // the hollow heart
  const P = []; const tier = (x, y, rx, ry, z = 0) => P.push({ x: cx + x + (r() - 0.5) * 6, y: y + (r() - 0.5) * 3, rx, ry, z });
  tier(0, 30, 74, 22, -0.6); tier(-54, 62, 64, 20, -0.3); tier(48, 56, 70, 20, -0.3); tier(-112, 104, 56, 18); tier(112, 96, 60, 18); tier(-28, 86, 50, 16, 0.2); tier(40, 90, 52, 16, 0.2);
  tier(-140, 138, 32, 12, 0.1); tier(146, 130, 30, 12, 0.1); tier(-4, 112, 44, 12, 0.3); tier(-50, 118, 30, 10, 0.2); tier(52, 116, 32, 10, 0.2); tier(0, 14, 42, 12, -0.3);
  leafMass(img, P, { R: YEWL, b: 3, cell: 8, shape: 'pad', flat: true, seed, holes: 0, tips: 2, crest: YEW[5], ao: 0.5, global: 0.7 });
  berries(img, [[cx + 120, 98], [cx + 70, 60], [cx + 150, 134], [cx + 34, 92]]);
  selOutline(img, YEW[0], null); return [img, cx, G]; }

// ---------------------------------------------------------------- the blighted wood
// A burnt pine (h tall): a black pole checked all over like alligator hide where the fire took the bark, its limbs burnt
// back to stubs that point down, its top snapped in splinters; a fire scar open at its foot on the west; o.ember a
// seam still alight in the scar (a cluster, never a spark)
export function burntPine(seed, h = 300, o = {}) { const W = 130, img = new Img(W, h), cx = W / 2, G = h - 2, r = R0(seed, 12), top = 20 + Math.floor(r() * 20), lean = (y) => Math.sin(y / 90 + seed) * 2;
  for (let kk = 0; kk < 8; kk++) { const v = 0.06 + kk * 0.09 + r() * 0.04, y = top + (G - top) * v, s = hash(kk, seed, 1) > (kk % 2 ? 0.2 : 0.8) ? 1 : -1, len = (8 + r() * 18) * (1.2 - v * 0.6), dip = 0.3 + r() * 0.35;
    limb(img, [[cx + lean(y), y], [cx + lean(y) + s * len * 0.5, y + len * dip * 0.45], [cx + lean(y) + s * len, y + len * dip]], 6 - v * 2.4, 2, { R: CHAR, b: 1 + (s > 0 ? 1 : 0), broken: true, brokenR: CHAR, seed: kk, rim: s > 0 ? CL[2] : false }); }
  rootFlare(img, cx, G, 26, { seed, n: 1, len: 14, rise: 12, thick: 7, R: CHAR, b: 1 });
  const teeth = (i) => Math.floor(Math.pow(Math.sin(i * 0.45 + seed), 2) * 7 + hash(i >> 1, 2, seed) * 5 + (i > 9 && i < 15 ? 12 + (i === 12 ? 4 : 0) : 0));   // splinters, one standing tall
  const rows = bole(img, { y0: top - 18, y1: G + 1, cx: (y) => cx + lean(y), w: (y) => lerp(15, 26, Math.pow(clamp((y - top) / (G - top), 0, 1), 2.2)), style: 'char', seed, rim: o.rim ?? CL[2], rim2: CHAR[4], clip: (x, y) => y >= top - teeth(x - cx + 8) });
  for (const [y, x0, x1] of rows) for (let x = x0; x < x1; x++) if (img.a(x, y) && !img.a(x, y - 1) && y < top + 4) img.px(x, y, x - x0 > (x1 - x0) * 0.55 ? CHAR[4] : CHAR[3]);   // the snapped top's lit splinters
  // the fire scar: a hollow burnt up the west of its foot, its lips rolled and lit
  const fy = G - 2, fh = 46 + (seed % 3) * 8, fx = cx - 5;
  for (let y = fy - fh; y < fy; y++) { const v = (y - (fy - fh)) / fh, w = Math.round(1 + v * 7); for (let x = fx - w; x <= fx + 1; x++) img.px(x, y, x === fx - w ? CHAR[3] : x === fx + 1 ? CHAR[0] : x > fx - 2 ? CHAR[1] : CHAR[0]); }
  if (o.ember) for (const [i, j, c] of [[0, 0, 1], [1, 0, 2], [0, 1, 2], [1, 1, 3], [0, 2, 1], [1, 2, 2], [1, 3, 1], [-1, 3, 1], [-1, 4, 2], [0, 4, 3], [0, 5, 2]]) img.px(fx - 3 + i, G - 30 + j, EMB[c]);
  selOutline(img, CHAR[0], null); return [img, cx, G]; }
// a stump, cut or burnt: v 0 sawn long ago (rings, the saw's last cut and the break it left, moss over the bark), 1 broken
// and charred, 2 a wide old oak stump gone soft, fungus on it and a sprout from its side
export function stump(v) { const W = 70, H = 46, img = new Img(W, H), cx = W / 2, G = H - 2, ch = v === 1, w = v === 2 ? 40 : 26, hh = v === 2 ? 22 : 28, R = ch ? CHAR : BK;
  rootFlare(img, cx, G, w + 10, { seed: v + 2, n: 1, len: 14, rise: 10, thick: 7, R, b: ch ? 1 : 2, moss: ch ? 0 : 0.4 });
  bole(img, { y0: G - hh, y1: G + 1, cx, w: (y) => w + Math.pow((y - (G - hh)) / hh, 3) * 10, style: ch ? 'char' : 'oak', R, b: ch ? 1 : 2, seed: 9 + v, moss: ch ? {} : { west: 0.6, foot: 10 } });
  if (ch) for (let i = 0; i < w; i++) { const k = Math.floor(Math.pow(Math.sin(i * 0.6 + 1), 2) * 9 + hash(i >> 1, 1, 3) * 5); for (let j = 0; j < k; j++) img.px(cx - w / 2 + i, G - hh - j, CHAR[j === k - 1 ? (i > w * 0.6 ? 4 : 3) : i > w * 0.6 ? 2 : 1]); }
  else { img.ellipse(cx, G - hh, w / 2, 4, (x, y, u, q) => { const d = Math.hypot(u, q); return d > 0.86 ? BK[3] : idx(RT, (Math.floor(d * 5.5 + hash(x >> 2, 0, v) * 0.6) % 2 ? 3 : 4) + (u > 0.3 ? 1 : 0) - (v === 2 && d < 0.4 ? 2 : 0)); });   // the rings (soft and dark at the old one's heart)
    if (v === 0) for (let i = 0; i < 6; i++) img.px(cx + 4 + i, G - hh - 1 + (i >> 1), RT[2]);   // the hinge of wood the fall tore up
    for (let i = -w / 2; i < w / 2; i++) if (hash(i >> 2, 1, v) > 0.45) img.px(cx + i, G - hh - 4 + Math.round(4 * (1 - Math.sqrt(1 - Math.pow(i / (w / 2), 2)))), MO[4]); }
  if (v === 2) { brackets(img, cx + w / 2 - 4, G - 8, 2, 1); limb(img, [[cx - w / 2 + 3, G - hh + 6], [cx - w / 2 - 4, G - hh - 6], [cx - w / 2 - 2, G - hh - 18]], 2.4, 1.2, { R: BK, b: 3 }); leafMass(img, [{ x: cx - w / 2 - 2, y: G - hh - 20, rx: 7, ry: 5 }], { R: OAKL, b: 3, cell: 4, shape: 'oak', seed: 3, holes: 0, tips: 1, crest: GR[5] }); }
  selOutline(img, ch ? CHAR[0] : OL, null, { only: (x, y) => y < G - 1 }); return [img, cx, G]; }
