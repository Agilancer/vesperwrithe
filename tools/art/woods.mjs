import { relics, underwood, finish } from './woods_relics.mjs';
import { wavedAll, checkCloth } from './cloth.mjs';
// The Gallowswood (src/woods.js), painted. The trek has six stretches and each has its own ground, trees and set pieces:
//   tiles_woods     the ground of every stretch (earth fills, a lip and slopes and boughs per stretch: frames named
//                   with the stretch's suffix a..g), what breaks the ground up, boulders, fallen trunks, planks
//   tiles_woods1..6 a stretch's trees and authored set pieces (lazy: loaded when he nears a room that wants them)
//   tiles_woodsc    the sett, the barrow's chamber
//   sky/woods_*     the country behind, in three planes a stretch (tools/art/woods_sky.mjs)
// Painters: woods_ground.mjs (the earths, the lips and slopes), woods_kit.mjs (bark, limbs, leaves, stone, timber, warm
// light), woods_trees.mjs (the species),
// woods_props.mjs (the set pieces). Rules (docs/ART_BIBLE.md): master ramps only, one light (the moon, upper right),
// hard bands, clusters, nothing rotated or scaled, no blending. Warm light only at a fire or a lantern, and close to it.
import { Img, Atlas, hash, rng, clamp, fbm, bayer } from './px.mjs';
import { idx, cylTone, trunk, knot, branch, leaves, fringe, hang, boulder, drystone, logSide, logEnd, outline, veilImg,
  EA, GR, ST, WD, IR, BK, LF, RT, MO, CL, MN, FOL, OLV, BIR, YEW, CHAR, ASH, GRAVE, AUT, ROPE, GROT, BONE, RAG, FLAME, HEATH, OL, NW, E, Z } from './woods_kit.mjs';
import * as T from './woods_trees.mjs';
import { PROPS, fenceSet, woodpile } from './woods_props.mjs';
import { earth, lipTile, slopeTile, LIPN, boughSet, grownSet, dimmed, burrowFloor } from './woods_ground.mjs';
import { PACK } from './palette.mjs';
const DUN = PACK.dun;
export { bakeWoodsSky } from './woods_sky.mjs';

// ================================================================ the ground
// The earths, the lips and the slopes of the open wood are painted in woods_ground.mjs. Here: the sett's and the
// barrow's earth, and the edges every stretch shares.
const STRETCHES = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
// the sett's and the barrow's earth: the oakwood's humus (woods_ground.mjs), and behind him in the burrow the same
// earth two steps down (the roots that come down through the sett are pictures hung from its roof, rootHang, never a
// pattern in the wall)
const caveFill = () => earth(1), caveBack = () => dimmed(earth(1), 2);
// the barrow chamber's wall (128 x 128, laid from the top of the room: the chamber's eight rows take its lower half
// first): great uprights shoulder to shoulder, dry-stone corbelling over them, all two steps under the floor
function chamberBack() { const W = 128, H = 128, img = new Img(W, H); img.rect(0, 0, W, H, EA[0]);
  drystone(img, 0, 64, W, 64, 9, { b: 2 });
  // the capstones the roof of earth lies on: one course of long slabs along the top of the walling
  for (let x = 0, k = 0; x < W; k++) { const w = Math.min(W - x, 22 + Math.floor(hash(k, 7, 4) * 16)); for (let i = 0; i < w; i++) for (let j = 0; j < 7; j++) img.px(x + i, 64 + j, i === w - 1 ? ST[0] : j === 0 ? ST[4] : j === 6 ? ST[0] : idx(ST, 3 - (i < 2 ? 1 : 0) - (hash((x + i) >> 3, k, 8) > 0.75 ? 1 : 0))); x += w; }
  let x = 0, k = 0; while (x < W) { const w = Math.min(W - x, 18 + Math.floor(hash(k, 1, 4) * 14)), top = Math.floor(hash(k, 2, 4) * 7); for (let y = top; y < 64; y++) for (let i = 0; i < w; i++) img.px(x + i, y, i === w - 1 ? ST[0] : idx(ST, 2 + (i > w - 5 ? 1 : i < 2 ? -1 : 0) + (y === top ? 1 : 0) - (hash((x + i) >> 2, y >> 3, 6) > 0.8 ? 1 : 0)));
    if (k % 3 === 1) for (let j = 0; j < 3; j++) img.ellipse(x + w / 2, 18 + j * 13, 5, 4, (px, py, u, v) => (Math.abs(Math.hypot(u, v) - 0.7) < 0.25 ? ST[1] : 0)); x += w; k++; }
  return img; }
function edges(cave) {
  let eN = new Img(16, 16); const eS = new Img(16, 16), eW = new Img(16, 16), eE = new Img(16, 16);
  if (!cave) eN = lipTile('c', 0);
  else eN = burrowFloor();
  for (let x = 0; x < 16; x++) { eS.px(x, 15, EA[0]); eS.px(x, 14, EA[1]); }
  if (cave) for (const [x, h] of [[3, 3], [4, 2], [10, 4], [11, 2]]) for (let j = 0; j < h; j++) eS.px(x, 13 - j + h, RT[1]);   // (out of doors the roots under an overhang are pictures of their own: rootHang)
  for (let y = 0; y < 16; y++) { eW.px(0, y, EA[0]); eW.px(1, y, EA[1]); eE.px(15, y, EA[4]); eE.px(14, y, EA[3]); }
  const cNW = new Img(16, 16), cNE = new Img(16, 16), cSW = new Img(16, 16), cSE = new Img(16, 16);
  if (cave) { for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) { const c = eN.get(x, y); if (c >>> 24) cNW.px(x, y, c); const c2 = eN.get(15 - x, y); if (c2 >>> 24) cNE.px(15 - x, y, c2); } cNE.px(15, 0, ST[5]); }
  for (let x = 0; x < 3; x++) { cSW.px(x, 15, EA[0]); cSE.px(15 - x, 15, EA[0]); }
  return { eN, eS, eW, eE, cNW, cNE, cSW, cSE };
}
// ================================================================ what the rooms stand, common to every stretch
const F = {};
// a shaft of moonlight down through a gap in the leaves: one wedge in a flat step of the sky, a core a step up down its
// middle, its edges stepped evenly on the moon's slant (one across for three down), widening as it falls; it ends in
// two flat steps, narrower each. Laid behind the trunks and the props (src/woods.js z -0.5), so it is light in the air
// beyond them, not a band across them
for (let v = 0; v < 2; v++) F['shaft' + v] = () => { const h = 230 + v * 50, sl = 1 / 3, img = new Img(Math.ceil(h * sl) + 34, h), A = E.sky[4], B = E.sky[5], L = Math.round(h * 0.72);
  for (let y = 0; y < h; y++) { const x0 = Math.floor((h - y) * sl), ww0 = 10 + v * 4 + Math.floor(y / 30), ww = y < L ? ww0 : y < L + (h - L) / 2 ? ww0 - 4 : ww0 - 8; if (ww < 2) continue;
    for (let x = 0; x < ww; x++) { const core = y < L && Math.abs(x - ww / 2) < 1.6; img.px(x0 + x + (y < L ? 0 : y < L + (h - L) / 2 ? 2 : 4), y, core ? B : A); } }
  return [img, Math.round(h * sl) + 6, 0]; };
// boulders: rk<w>x<h>, w columns by h rows, foot on its own bottom-left corner; sk: a stepping stone, capped with moss
for (let w = 2; w <= 4; w++) for (let h = 1; h <= 6; h++) F[`rk${w}x${h}`] = () => { const img = new Img(w * 16 + 4, h * 16 + 2); boulder(img, 1, 0, w * 16 + 2, h * 16 + 2, w * 10 + h); outline(img, ST[0]); return [img, 2, h * 16 + 1]; };
for (let w = 2; w <= 4; w++) for (let h = 1; h <= 6; h++) F[`sk${w}x${h}`] = () => { const img = new Img(w * 16 + 4, h * 16 + 2); boulder(img, 1, 0, w * 16 + 2, h * 16 + 2, w * 13 + h * 3, { moss: false, b: 2, tread: true });
  const A = (x, y) => img.a(x, y) > 0;
  for (let x = 0; x < img.w; x++) { let top = -1; for (let y = 0; y < img.h; y++) if (A(x, y)) { top = y; break; } if (top < 0) continue;
    const cap = 3 + Math.floor(hash(x >> 2, 1, w + h) * 3), u = x / img.w;
    for (let j = 0; j < cap; j++) img.px(x, top + j, idx(MO, j === 0 ? (u > 0.45 ? 6 : 5) : j < cap - 1 ? (u > 0.6 ? 4 : 3) : 2));
    if (hash(x >> 1, 2, w * h) > 0.78 && u > 0.1) for (let j = cap; j < cap + 3; j++) img.px(x, top + j, MO[2]);
    for (let y = img.h - 7; y < img.h - 3; y++) if (A(x, y) && y > top + cap + 2) img.px(x, y, idx(ST, 1 + (u > 0.7 ? 1 : 0))); }
  outline(img, ST[0]); return [img, 2, h * 16 + 1]; };
// a crag: the hill's rock standing out of the turf in ledges (cr<w>x<h>), its strata level, turf on its top
for (const [w, h] of [[3, 2], [4, 3], [5, 4], [3, 4], [2, 2], [6, 2]]) F[`cr${w}x${h}`] = () => { const W = w * 16 + 6, H = h * 16 + 4, img = new Img(W, H), sd = w * 7 + h;
  for (let y = 2; y < H; y++) { const band = Math.floor((y - 2) / 9), inset = Math.round(hash(band, 1, sd) * 5) + (y < 6 ? 2 : 0), inR = Math.round(hash(band, 2, sd) * 5) + (y < 6 ? 3 : 0);
    for (let x = 1 + inset; x < W - 1 - inR; x++) { const u = (x - 1 - inset) / (W - 2 - inset - inR), k = (y - 2) % 9; let t = 3 + (u > 0.72 ? 1 : u < 0.12 ? -1 : 0) + (k === 0 ? 1 : k === 8 ? -2 : 0); if (hash((x + band * 5) >> 3, band, sd) > 0.8) t -= 1; if ((x + band * 7) % 23 === 0 && k > 0) t = 1; img.px(x, y, idx(GROT, t)); } }
  for (let x = 4; x < W - 5; x++) if (img.a(x, 2)) { img.px(x, 1, OLV[4]); img.px(x, 2, OLV[3]); if (hash(x >> 1, 3, sd) > 0.6) img.px(x, 0, OLV[5]); }
  outline(img, GROT[0]); return [img, 3, H - 1]; };
// ---------------------------------------------------------------- what breaks up the ground (src/woods.js dress)
// grass tufts (tf), ferns (fn), reeds (rd), heather (ht), frosted bents (dg), burnt stubble (cs): six of each, anchored
// on the surface at their middle
const tuft = (v, RR, o = {}) => { const w = 8 + v * 3, h = (o.h ?? 4) + ((v * 5) % 4) * (o.hs ?? 2), img = new Img(w + 6, h + 4), r = rng(500 + v + (o.seed || 0));
  const n = Math.round(w / (o.sp ?? 1.6)); for (let i = 0; i < n; i++) { const bx = 3 + Math.floor(r() * w), bh = Math.max(3, Math.round(h * (0.45 + r() * 0.55))), lean = r() < 0.6 ? 1 : -1, lit = lean > 0 && r() < 0.7;
    for (let j = 0; j < bh; j++) { const x = bx + Math.round(lean * (j / bh) * (j / bh) * 3), y = h + 1 - j, c = j > bh - 2 ? idx(RR, lit ? 5 : 3) : j > bh / 2 ? idx(RR, lit ? 4 : 3) : idx(RR, 2 + (lit ? 1 : 0));
      img.px(x, y, c); if (j < bh / 2) img.px(x + 1, y, j < 2 ? idx(RR, 2) : c); } }
  for (let x = 3; x < w + 3; x++) { img.px(x, h + 2, idx(RR, 3)); img.px(x, h + 3, idx(RR, 2)); }
  return [img, (w >> 1) + 3, h + 2]; };
for (let v = 0; v < 6; v++) { F['tf' + v] = () => tuft(v, GR); F['rd' + v] = () => tuft(v, GR, { h: 12, hs: 5, sp: 2.4, seed: 40 }); F['dg' + v] = () => tuft(v, GRAVE, { h: 5, hs: 3, seed: 80 }); F['cs' + v] = () => tuft(v, CHAR, { h: 3, hs: 2, sp: 3, seed: 120 }); F['og' + v] = () => tuft(v, OLV, { h: 3, hs: 2, seed: 160 }); }
// a fern: fronds arching from a crown, each a rib with leaflets in pairs
for (let v = 0; v < 6; v++) F['fn' + v] = () => { const n = 3 + (v % 3), L = 14 + v * 2, img = new Img(L * 2 + 8, L + 6), cx = L + 4;
  for (let k = 0; k < n; k++) { const a = -Math.PI * (0.12 + (k / (n - 1)) * 0.76), dx = Math.cos(a), lit = dx > 0.1; for (let i = 0; i < L; i++) { const q = i / L, x = cx + dx * i * 0.95, y = L + 3 + Math.sin(a) * i * 0.8 + q * q * L * 0.45, wv = Math.round((1 - q) * 3.2); img.px(x, y, FOL[lit ? 4 : 3]); if (i % 2 === 0) for (let j = 1; j <= wv; j++) { img.px(x, y - j, FOL[lit ? (j === wv ? 5 : 4) : 3]); img.px(x, y + j, FOL[2]); } } }
  return [img, cx, L + 4]; };
// heather: low cushions, purple along their crests
for (let v = 0; v < 6; v++) F['ht' + v] = () => { const w = 12 + v * 4, h = 6 + (v % 3) * 2, img = new Img(w + 4, h + 4); img.ellipse(2 + w / 2, h + 3, w / 2, h, (x, y, u, q) => (y > h + 2 ? 0 : q < -0.55 && hash(x >> 1, y >> 1, v) > 0.35 ? HEATH[u > 0 ? 5 : 4] : idx(OLV, 2 + (u > 0.3 ? 1 : 0) - (q > -0.2 ? 1 : 0)))); return [img, 2 + (w >> 1), h + 2]; };
// a stone breaking the lip, half in the ground
for (let v = 0; v < 3; v++) F['lr' + v] = () => { const w = 12 + v * 5, h = 9 + v * 2, img = new Img(w + 4, h + 4); boulder(img, 1, 1, w, h, 700 + v, { b: 2 });
  for (let x = 0; x < w + 4; x++) for (let y = Math.round(h * 0.62); y < h + 4; y++) if (img.a(x, y)) img.px(x, y, y < Math.round(h * 0.62) + 2 ? EA[0] : 0);
  outline(img, ST[0]); return [img, (w >> 1) + 2, Math.round(h * 0.62) + 1]; };
// a root arching up out of the ground and back in
// a root along the ground: up out of the soil quickly and down into it again slowly (no rocker), thick in its middle and
// tapering into the soil at both ends, its bark notched, its back in the moon's dun and its flanks the root's own browns
for (let v = 0; v < 3; v++) F['lt' + v] = () => { const w = 22 + v * 9, a = 3 + v * 2, img = new Img(w + 4, a + 10), pk = 0.22 + v * 0.05;
  for (let i = 0; i < w; i++) { const t = i / (w - 1), p = t < pk ? Math.sin((t / pk) * Math.PI / 2) : Math.cos(((t - pk) / (1 - pk)) * Math.PI / 2), y = Math.round(a + 5 - p * (a + 1)), th = Math.max(1, Math.round(Math.sin(t * Math.PI) * 3.4)), notch = hash(i >> 1, v, 97) > 0.82;
    for (let j = 0; j < th + 2; j++) { const yy = y + j; if (yy > a + 7) break; img.px(i + 2, yy, j === 0 ? (notch ? RT[1] : DUN[3]) : j === 1 ? RT[3] : j < th ? RT[2] : RT[1]); } }
  outline(img, RT[0]); return [img, (w >> 1) + 2, a + 6]; };
// stones bedded in the earth below the lip, in clusters; small ones; a root running through
// (each also in the blight's char, suffix k: cool near-black lumps lit in the ash's greys, no warm brown in that ground)
const CRK = [CHAR[0], CHAR[1], ASH[0], ASH[1], ASH[2], ASH[3]];
for (const sfx of ['', 'k']) {
for (let v = 0; v < 4; v++) F['ec' + v + sfx] = () => { const img = new Img(48, 22), r = rng(800 + v), n = 2 + (v % 3), RR = sfx ? CRK : v & 1 ? EA : ST, b0 = sfx ? 2 : v & 1 ? 4 : 2, sh = sfx ? CHAR[0] : EA[0];
  for (let i = 0; i < n; i++) { const w = 6 + Math.floor(r() * (i ? 7 : 12)), h = 4 + Math.floor(r() * (i ? 3 : 6)), sx = 4 + Math.floor(r() * (40 - w)), sy = 3 + Math.floor(r() * (17 - h));
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, q = (j + 0.5) / h * 2 - 1; if (u * u + q * q > 1) continue; img.px(sx + k, sy + j, idx(RR, b0 + (q < -0.35 && u > -0.3 ? 1 : 0) - (q > 0.4 || u < -0.6 ? 1 : 0))); }
    for (let k = 1; k < w - 1; k++) if (!img.a(sx + k, sy + h)) img.px(sx + k, sy + h, sh); }
  return [img, 24, 0]; };
for (let v = 0; v < 6; v++) F['es' + v + sfx] = () => { const img = new Img(24, 12), r = rng(900 + v), n = 1 + (v % 2), RR = sfx ? CRK : v > 3 ? EA : ST, b0 = sfx ? 2 : v > 3 ? 4 : 2, sh = sfx ? CHAR[0] : EA[0];
  for (let i = 0; i < n; i++) { const w = 4 + Math.floor(r() * (i ? 4 : 8)), h = 3 + Math.floor(r() * (i ? 2 : 3)), sx = 2 + i * 9 + Math.floor(r() * 3), sy = 2 + Math.floor(r() * (8 - h));
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const u = (k + 0.5) / w * 2 - 1, q = (j + 0.5) / h * 2 - 1; if (u * u + q * q > 1) continue; img.px(sx + k, sy + j, idx(RR, b0 + (q < -0.35 && u > -0.3 ? 1 : 0) - (q > 0.45 || u < -0.6 ? 1 : 0))); }
    for (let k = 1; k < w - 1; k++) if (!img.a(sx + k, sy + h)) img.px(sx + k, sy + h, sh); }
  return [img, 12, 0]; };
}
// a root lying in the bank: one long easy curve (no zigzag: a root bends, it does not step), thick in its middle and
// thinning to each end, its top catching the moon a step above its body, a shadow line under it; a rootlet leaves it
// in a curl that thins to a thread. Kept a step or two above the earth, never brighter than the turf over it.
for (let v = 0; v < 3; v++) F['er' + v] = () => { const w = 36 + v * 14, img = new Img(w, 18), ph = hash(v, 1, 63) * 6.28, amp = 1.6 + v * 0.6;
  const yAt = (x) => 8 + amp * Math.sin((x / w) * Math.PI * (1.2 + v * 0.3) + ph), thAt = (x) => { const u = x / (w - 1); return 1 + 2.2 * Math.sin(Math.PI * u) ** 0.6; };
  for (let x = 0; x < w; x++) { const y = Math.round(yAt(x)), th = Math.round(thAt(x));
    for (let j = 0; j < th; j++) img.px(x, y + j, j === 0 ? RT[th > 2 ? 3 : 2] : j === th - 1 && th > 1 ? RT[0] : RT[1]);
    if (th > 1 && !img.a(x, y + th)) img.px(x, y + th, EA[0]); }
  // the rootlet: off the root's underside a third of the way along, curling down and back, thinning
  const x0 = Math.round(w * (0.3 + v * 0.15)), dir = v === 1 ? -1 : 1; let px = -1, py = -1;
  for (let k = 0; k <= 14; k++) { const t = k / 14, a = 0.35 + t * 1.5, x = Math.round(x0 + dir * Math.sin(a) * 7 * t * 1.4), y = Math.round(yAt(x0) + 2 + (1 - Math.cos(a)) * 4 + t * 2);
    if (x === px && y === py) continue; px = x; py = y; if (img.a(x, y)) continue; img.px(x, y, t < 0.6 ? RT[1] : RT[0]); if (t < 0.35 && !img.a(x, y + 1)) img.px(x, y + 1, RT[0]); }
  return [img, w >> 1, 0]; };
// a spray of leaves along a bough
for (let v = 0; v < 4; v++) F['bl' + v] = () => { const w = 22 + v * 6, img = new Img(w + 8, 18);
  leaves(img, (w >> 1) + 4, 9, w / 2, 4, 600 + v, { n: Math.round(w / 3), size: 3, b: 2 }); fringe(img, (w >> 1) + 4, 9, w / 2, 4, 610 + v, { n: Math.round(w / 4), top: false });
  for (let x = 0; x < img.w; x++) for (let y = 0; y < 4; y++) if (hash(x >> 2, 0, 620 + v) < 0.7) img.px(x, y, 0);
  return [img, (w >> 1) + 4, 2]; };
// a root or a turf fillet easing the foot of a slope into the flat (laid over the tiles): v 0 rises east, 1 rises west
for (let v = 0; v < 2; v++) F['sf' + v] = () => { const img = new Img(14, 7); for (let x = 0; x < 14; x++) { const k = v ? x : 13 - x, h = Math.round((k / 13) * (k / 13) * 6); for (let j = 0; j < h; j++) img.px(x, 6 - j, j === h - 1 ? EA[4] : EA[2]); } return [img, v ? 14 : 0, 7]; };
// A bank's face, where the ground steps straight up or down two rows or more (src/woods.js dress lays one picture a
// bank, anchored on the brow's corner: no stamp is ever repeated down a face or along a room). Painted facing east and
// mirrored for a bank that faces west, which is then painted darker (the moon is in the east: a west face is in shade).
//   bank: roots out of the cut earth. Each is seen in the soil coming to the face, comes out of it, and gravity takes
//   it: a thick one is broken off short, a thin one hangs down the face and tapers out, one loops out and back in, and
//   one runs the whole way down to the lower ground and into it. Upper ones hang in front of lower ones; those close
//   under the brow are in its shadow. None stands more than nine pixels off the face.
//   cf: the hill's rock bedded in the face: level beds of different depth, some standing proud, seams of earth between,
//   the lowest bed footed on the lower ground with what has fallen from it.
// rows: the face's height; top: it begins at the brow (a sod of turf overhangs); foot: it ends on the lower ground.
function bankFace(kind, west, rows, seed, top, foot) {
  const FX = 26, AW = 14, OY = 4, h = rows * 16, img = new Img(FX + AW, h + OY + 4), r = rng(seed * 131 + rows * 17 + (west ? 53 : 0) + (top ? 7 : 0) + (foot ? 3 : 0) + (kind === 'cf' ? 900 : 0)), lit = !west;
  if (kind === 'bank') { const B = lit ? 2 : 1, R2 = (pts, w0, w1, b) => branch(img, pts.map(([x, y]) => [FX + x, OY + y]), w0, w1, { R: RT, b: Math.max(0, b) });
    const tornEnd = (x, y) => { x = Math.round(FX + x); y = Math.round(OY + y); img.px(x, y, RT[lit ? 5 : 4]); img.px(x, y + 1, RT[lit ? 4 : 3]); img.px(x - 1, y, RT[lit ? 4 : 3]); };
    if (top) { for (let i = 0; i < 4; i++) { const th = 5 - i - (hash(i, seed, 3) > 0.6 ? 1 : 0); for (let j = 0; j < th; j++) img.px(FX + i, OY + j, j === 0 ? EA[4] : j === th - 1 ? EA[1] : EA[lit ? 3 : 2]); }
      for (let j = 5; j < 12; j++) for (let i = 1; i <= 2; i++) img.px(FX - i, OY + j, EA[1]);                            // the brow's shadow on the face
      for (let i = 0; i < 3; i++) { const len = 3 + Math.floor(r() * 6), x = FX + i + (i ? 1 : 0); for (let j = 0; j < len; j++) img.px(x, OY + 4 - i + j, RT[j > len - 3 ? 1 : 2]); } }   // root hairs under the sod
    const run = foot && rows >= 3 && r() < 0.5, y0 = top ? 9 : 2, span = h - (foot ? 14 : 4) - y0, n = Math.max(2, rows - (run ? 1 : 0) - (rows > 4 ? 1 : 0) + (r() < 0.4 ? 1 : 0)), list = [];
    for (let i = 0; i < n; i++) list.push({ y: y0 + (i + 0.15 + r() * 0.7) * span / n, t: (i * 0.37 + r() * 0.5 + seed * 0.21) % 1, a: r(), c: r() });
    const inEarth = (y, a, c) => { if (a + c > 0.55) R2([[-5 - a * 7, y - 5 + c * 9], [-3, y - 1 + (c - 0.5) * 2], [-1, y]], 1.4, 2.6, 0); };   // seen in the cut, coming to the face: dark, each at its own slant
    if (run) { const ys = top ? 10 + r() * 6 : 0, bow = 2.5 + r() * 2, m = ys + (h - ys) * (0.4 + r() * 0.2); inEarth(ys, r(), 0.1);
      R2([[-1, ys], [2, ys + 2], [bow + 1, ys + (m - ys) * 0.6], [bow - 1.5, m], [bow + 0.5, m + (h - m) * 0.5], [3, h - 6], [6, h - 2], [10, h]], 4, 3, B - 1); }
    for (const q of list.reverse()) { const b = B - (top && q.y < 18 ? 1 : 0), room = h - q.y - (foot ? 5 : 1); inEarth(q.y, q.a, q.c);
      if (q.t < 0.3 || room < 14) { const e = [5 + q.a * 3, q.y + 3 + q.c * 3]; R2([[-1, q.y], [3, q.y + 0.6], e], 4.6, 3.2, b); tornEnd(e[0] + 1, e[1] - 1); }
      else if (q.t > 0.74 && room >= 26) R2([[-1, q.y], [4, q.y + 1], [7, q.y + 6], [6.5, q.y + 13], [2, q.y + 19], [-8, q.y + 23]], 4.2, 3, b);
      else { const L = Math.min(room - 2, 10 + q.a * 20), o = q.c * 3, curl = q.a > 0.5 ? -1.5 : 1.5; R2([[-1, q.y], [3 + o, q.y + 1], [5.5 + o, q.y + 5], [5 + o + curl * 0.4, q.y + L * 0.6], [4 + o + curl, q.y + L]], 3.6, 1.1, b);
        if (L > 17) R2([[5.4 + o, q.y + L * 0.4], [7.5 + o, q.y + L * 0.5], [8 + o, q.y + L * 0.5 + 5 + q.c * 5]], 1.6, 0.9, b); } }
    img.outline(RT[0], { only: (x) => x >= FX });
  } else {
    // the hill's rock breaking out of the cut in big planes, never level courses: slabs twelve to twenty-six pixels
    // deep, each leaning its own way (one that leans out as it falls faces the sky and takes the moon, one that
    // undercuts is in its own shadow), a split running down the deeper ones with the plane behind it turned from the
    // light, a ledge wherever a slab stands prouder than the one over it, a dark joint under each. It stands two to
    // eleven pixels off the cut all the way down, so a bank's edge is never a ruled line, and bites into the earth
    // behind to a ragged edge. Tones are the fill's own (GROT 1 to 4), a step up only on the ledges.
    const base = lit ? 3 : 2, slabs = []; let y = top ? 4 + Math.floor(r() * 3) : 0, k = 0, po = 3 + Math.floor(r() * 4), m0 = 0;
    while (y < h) { let bh = 13 + Math.floor(r() * 16); if (h - y - bh < 10) bh = h - y; const last = y + bh >= h, m1 = last ? 0 : (r() < 0.5 ? -1 : 1) * (0.15 + r() * 0.4);   // m: how its joints slant (the last one's foot is level: the ground, or the next picture)
      const oa = Math.max(2, Math.min(11, po + (r() < 0.5 ? -1 : 1) * (2 + Math.floor(r() * 4)))); let ob = Math.max(2, Math.min(11, oa + Math.round((r() - 0.45) * 9)));
      if (last && foot) ob = Math.min(12, Math.max(oa, ob) + 2);
      slabs.push({ y, bh, oa, ob, m0, m1, ia: 8 + Math.floor(r() * 12), ib: 8 + Math.floor(r() * 12), split: bh >= 16 && r() < 0.7 ? 0.3 + r() * 0.4 : 0, tilt: (r() - 0.5) * 0.6, chip: [r(), r(), r()], po, k, last }); po = ob; y += bh; m0 = m1; k++; }
    for (const s of slabs) for (let x = -22; x < 13; x++) { const ya = Math.round(s.y + (s.k ? s.m0 * x : 0)), yb = Math.round(s.y + s.bh + s.m1 * x), bh = yb - ya; if (bh < 2) continue;
      for (let j = 0; j < bh; j++) { const yy = ya + j; if (yy < 0 || yy >= h) continue; const u = bh > 1 ? j / (bh - 1) : 0, o = Math.round(s.oa + (s.ob - s.oa) * u), lean = s.ob - s.oa;
        const inn = Math.round(s.ia + (s.ib - s.ia) * u) - (hash(s.k * 7 + seed, yy >> 1, 31) > 0.5 ? 2 : 0); if (x < -inn || x >= o) continue;
        const sx = s.split ? Math.round(-inn + (inn + o) * (s.split + (u - 0.5) * s.tilt)) : -99;
        let t = base + (lean >= 3 ? 1 : lean <= -3 ? -1 : 0);                             // the plane's own tone, whole
        if (s.split && x < sx) t -= 1;                                                   // the plane behind the split, turned from the light
        if (s.split && x === sx && j > 1 && j < bh - 2) t = base - 2;                    // the split
        if (j <= 1 && x >= s.po - 2 && !(top && s.k === 0)) t = base + (j === 0 ? 2 : 1); // a ledge standing out from under the slab above: it takes the light
        if (x >= o - 1 && j > 1 && j < bh - 1) t += lit ? 1 : -1;                        // its outer edge: lit toward the moon, lost in the shade away from it
        if (j === bh - 1 && !s.last) t = base - 2;                                       // the joint under it
        else if (j === bh - 2 && !s.last && x >= sx) t -= 1;
        if (x < -inn + 3) t = Math.min(t, base - 1);                                     // going back into the earth
        const cx = Math.round(-inn + 4 + s.chip[0] * (inn + o - 8)), cy = Math.round(3 + s.chip[1] * (bh - 9));   // one chip a slab: a small dark plane
        if (x >= cx && x < cx + 4 && j >= cy + (x - cx) && j < cy + 4 && j > 1) t -= 1;
        img.px(FX + x, OY + yy, idx(GROT, Math.max(1, Math.min(lit ? 5 : 4, t)))); } }
    if (foot) for (const [dx, rx, ry] of [[4 + r() * 3, 4.2, 3], [11 + r() * 2, 2.4, 1.8]]) img.ellipse(FX + po + dx - 4, OY + h - ry + 0.5, rx, ry, (x, yy, u, v) => (yy >= OY + h ? 0 : idx(GROT, base + (v < -0.2 && u > -0.3 ? 1 : 0) - (v > 0.5 || u < -0.6 ? 1 : 0))));   // what has fallen from it
    img.outline(GROT[0], { only: (x, yy) => x >= FX && yy < OY + h });
  }
  return west ? [img.flipX(), AW, OY] : [img, FX, OY];
}
// every face a room may ask for: <kind><E|W><rows><t><f>_<variant> (t: from the brow; f: to the foot). A face up to six
// rows is one picture; a higher one is a top of four rows, middles of four, and a foot
export const FACES = { tf: [[2, 3, 4, 5, 6], 3], t: [[2, 3, 4, 5, 6], 2], '': [[4], 3], f: [[2, 3, 4, 5], 2] };
for (const kind of ['bank', 'cf']) for (const d of ['E', 'W']) for (const [tf, [rowsL, nv]] of Object.entries(FACES)) for (const rows of rowsL) for (let v = 0; v < nv; v++)
  F[`${kind}${d}${rows}${tf}_${v}`] = () => bankFace(kind, d === 'W', rows, v + 1, tf.includes('t'), tf.includes('f'));
// mist lying on the ford (laid in FRONT of him, a dither a few rows deep: his boots are in it)
F.mistf = () => { const W = 224, H = 36, img = new Img(W, H); for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x++) { const u = Math.abs(x - W / 2) / (W / 2), d = ((1 - u * u) * (0.95 - Math.abs(y - 20) / 20) + Math.sin(x / 17 + y / 9) * 0.1) * (y >= 24 ? 0.3 : 0.62); if (d > 0 && hash(Math.floor((x + y * 7) / 11), y, 83) < d * 1.25) img.px(x, y, y > 22 ? E.mist[0] : y > 10 ? E.mist[1] : E.mist[2]); } return [img, 0, H]; };   // (wisps drawn out level, every other row, each its own length: no checker)   // (thin at the walking line, row 28, and a step down: the ford's edge and his boots must read through it)
// fallen trunks: lg (two rows, lying on the ground), lp (one row, a way across a gap), fg (the fallen giant: one row to
// walk, 40 deep): pieces L / M0..2 / R
const LOGP = (d, end, mid, o = {}) => { const img = new Img(18, d + 2); logSide(img, end === 'R' ? 0 : end === 'L' ? 2 : 1, end === 'L' ? 18 : end === 'R' ? 17 : 17, 1, d, { moss: true, seed: o.seed });
  if (end === 'L') logEnd(img, 4, 1 + d / 2, d / 2, { k: d > 34 ? 0.34 : 0.7 }); if (end === 'R') { for (let j = 0; j < d; j++) for (let i = 0; i < 4 - (j % 3); i++) img.px(14 + i, 1 + j, RT[4 - (i > 1 ? 1 : 0)]); }
  if (mid === 1) knot(img, 8, 1 + Math.floor(d / 2)); if (mid === 2) for (let i = 0; i < 6; i++) img.px(6 + i, 1 + Math.floor(d * 0.3), BK[1]);
  if (d > 34 && mid === 0) { for (let i = 0; i < 7; i++) { img.px(5 + i, d - 9, E.verdigris ? MO[3] : MO[3]); img.px(5 + i, d - 8, MO[2]); } }
  outline(img); return img; };
const midLog = (d, m) => { const im = LOGP(d, null, m); return im.crop(1, 0, 16, d + 2); };
F.lgL = () => [LOGP(30, 'L'), 2, 32]; F.lgR = () => [LOGP(30, 'R'), 0, 32]; F.lpL = () => [LOGP(18, 'L'), 2, 17]; F.lpR = () => [LOGP(18, 'R'), 0, 17]; F.fgL = () => [LOGP(40, 'L'), 2, 17]; F.fgR = () => [LOGP(40, 'R'), 0, 17];
for (let m = 0; m < 3; m++) { F['lgM' + m] = () => [midLog(30, m), 0, 32]; F['lpM' + m] = () => [midLog(18, m), 0, 17]; F['fgM' + m] = () => [midLog(40, m), 0, 17]; }
// planks (16 wide, the deck on the top row): the lookout's boards; the lodge's porch roof (eave: shingles on a fascia)
const plank = (v, eave) => { const img = new Img(16, 16);
  if (eave) { for (let x = 0; x < 16; x++) for (let j = 0; j < 9; j++) img.px(x, j, j === 0 ? NW[5] : j < 3 ? NW[(x + v * 3) % 8 === 0 ? 2 : 4] : j === 3 ? NW[1] : j < 8 ? NW[(x + v * 5 + 4) % 8 === 0 ? 1 : 3] : NW[1]); return img; }
  // a deck of split boards on a round bearer, seen a little from above: the boards' tops in the moon, their sawn
  // fronts three pixels deep with the joints between them, the shadow under them, then the bearer, lashed. The bearer
  // and the deck's edges run on unbroken from tile to tile; the joints and each board's tone are the tile's own.
  const J = [[5, 11], [3, 9, 14], [7, 12]][v], board = (x) => J.filter((j) => j <= x).length, tone = (x) => (hash(board(x), v, 77) > 0.5 ? 1 : 0);
  for (let x = 0; x < 16; x++) { const jt = J.includes(x), t = tone(x);
    img.px(x, 0, jt ? NW[2] : NW[4 + t]); img.px(x, 1, jt ? NW[1] : NW[3 + t]);
    for (let j = 2; j < 5; j++) img.px(x, j, jt ? NW[0] : j === 4 ? NW[1] : NW[2 + (j === 2 ? t : 0)]);
    img.px(x, 5, NW[0]);
    for (let j = 6; j < 10; j++) img.px(x, j, idx(BK, [4, 3, 2, 1][j - 6] + (j === 6 && hash(x >> 2, 3, v) > 0.6 ? 1 : 0))); }
  const lx = [4, 10, 7][v]; for (let j = 4; j < 10; j++) { img.px(lx + ((j & 1) ? 1 : 0), j, ROPE[j < 6 ? 3 : 2]); img.px(lx + ((j & 1) ? 0 : 1), j, ROPE[1]); }   // the lashing round deck and bearer
  return img; };
for (let v = 0; v < 3; v++) { F['pk' + v] = () => { const i = plank(v); outline(i); return [i, 0, 16]; }; F['eave' + v] = () => [plank(v, true), 0, 16]; }
// a ledge of stone jutting from a rock face (the way up out of the ravine): L / M / R
for (const e of ['L', 'M', 'R']) F['ld' + e] = () => { const img = new Img(16, 12); for (let x = 0; x < 16; x++) { const th = e === 'L' ? Math.min(9, 4 + x) : e === 'R' ? Math.min(9, 4 + (15 - x)) : 9 - (hash(x >> 2, 1, 4) > 0.6 ? 1 : 0); for (let j = 0; j < th; j++) img.px(x, j, idx(GROT, j === 0 ? 6 : j === 1 ? 5 : j === th - 1 ? 1 : 3 - (hash(x >> 2, j >> 1, 9) > 0.7 ? 1 : 0))); } return [img, 0, 0]; };
// the dark behind a hole in the ground (the sett's crawl, the barrow's passage): packed earth, two steps under
F.ub = () => { const img = new Img(64, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) img.px(x, y, fbm(x / 14, y / 14, 33, 3) > 0.56 ? EA[1] : EA[0]); return [img, 0, 0]; };   // (no roots drawn in it: it is laid in rows, and a root would come round every 64 px)
// roots hanging from an earth roof (a crawl under a bank, the sett): a few to a picture, each its own length and
// thickness, wandering as it goes down and tapering to a thread, round (its east side lit, its west in shade, nodes
// where it thickens), root hairs off it, the end curled; earth still on it where it comes out of the roof. Hung from
// the picture's top middle. `long`: a curtain of them (the sett's), down to 60 px
function rootHang(v, long) { const r = rng(300 + v * 17 + (long ? 99 : 0)), n = long ? 7 : 2 + (v % 3), W = long ? 56 : 26, H = long ? 66 : 26, img = new Img(W, H), xs = [];
  for (let i = 0; i < n; i++) xs.push(4 + (i + 0.2 + r() * 0.6) * (W - 8) / n);
  const roots = []; for (let i = 0; i < n; i++) { const thick = r() < (long ? 0.45 : 0.4); roots.push({ x: xs[(i * 3) % n], thick, L: long ? 22 + r() * 40 : 7 + r() * (thick ? 10 : 15), w0: thick ? (long ? 4.4 : 3.4) : 2, a: 1 + r() * 2.2, f: 5 + r() * 5, ph: r() * 6.28, dr: (r() - 0.5) * 6, curl: r() < 0.5 ? (r() < 0.5 ? -1 : 1) : 0 }); }
  roots.sort((p, q) => p.w0 - q.w0);   // the thin ones behind
  for (const o of roots) { const at = (t) => o.x + o.a * Math.sin(t / o.f + o.ph) * Math.min(1, t / 6) + o.dr * t / o.L + (o.curl && t > o.L - 5 ? o.curl * Math.pow((t - (o.L - 5)) / 5, 2) * 3 : 0);
    for (let t = 0; t < o.L; t += 0.5) { const q = t / o.L, w = 1 + (o.w0 - 1) * Math.pow(1 - q, 1.4) + (Math.abs(Math.sin(t / 4.3 + o.ph)) > 0.97 && q < 0.7 ? 0.8 : 0), cx = at(t), y = Math.round(t);
      const x0 = Math.round(cx - w / 2), x1 = Math.round(cx + w / 2) - (w < 1.6 ? 1 : 0);
      for (let x = x0; x <= x1; x++) { const u = x1 > x0 ? (x - x0) / (x1 - x0) : 0.5; img.px(x, y, w < 1.6 ? RT[q > 0.8 ? 1 : 2] : u > 0.7 ? RT[3 + (o.thick && u > 0.9 && q < 0.5 ? 1 : 0)] : u < 0.25 ? RT[1] : RT[2]); }
      if (w >= 1.6) img.px(x0 - 1, y, EA[0]);
      if (t > 3 && t < o.L - 4 && Number.isInteger(t) && hash(Math.round(o.x), t, 311) > (long ? 0.86 : 0.8)) { const s = hash(t, 1, 312) > 0.5 ? 1 : -1, len = 2 + Math.floor(hash(t, 2, 312) * 4);   // a root hair
        for (let k = 1; k <= len; k++) img.px(Math.round(cx + s * (w / 2 + k * 0.8)), y + k, RT[1]); } }
    if (o.thick) img.ellipse(o.x, 0.5, o.w0 / 2 + 2, 2.4, (x, y, u, v) => (v < -0.2 ? EA[3] : hash(x, y, 313) > 0.5 ? EA[2] : EA[1])); }   // earth still on it
  return [img, W >> 1, 0]; }

// warm light on the ground by a fire: the lip and a little of the earth under it in the fire's colours, its ends
// dithered out (laid over the tiles of whatever stretch; a patch, never a glow in the air)
F.fglow = () => { const W = 120, img = new Img(W, 12); for (let x = 0; x < W; x++) { const u = Math.abs(x - W / 2) / (W / 2); for (let d = 0; d < 10; d++) { const dens = 1.15 - u * 1.1 - d * 0.05 - (hash(x >> 2, d, 23) - 0.5) * 0.25; if (dens < 0.5) continue;   /* flat, its ends stepped (no dither) */ img.px(x, d + 1, d === 0 ? (u < 0.4 ? WD[5] : WD[4]) : d < 3 ? WD[u < 0.4 ? 4 : 3] : d < 6 ? WD[2] : WD[1]); } } return [img, W >> 1, 1]; };

// lamplight out of a window on the ground under it: the lip in the lamp's colours, two hard bands, its ends stepped
F.fglowW = () => { const W = 56, img = new Img(W, 6); for (let x = 0; x < W; x++) { const u = Math.abs(((x >> 2) * 4 + 2) - W / 2), core = u < 14; if (u > 26) continue; for (let d = 0; d < (core ? 4 : 3); d++) img.px(x, d + 1, d === 0 ? WD[core ? 5 : 4] : d < 2 ? WD[core ? 4 : 3] : WD[core ? 3 : 2]); } return [img, W >> 1, 1]; };

// ================================================================ assembly
const hex = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');
const put = (a, name, img, ox = 0, oy = 0) => { a.items.push({ name, img, ox, oy, meta: {} }); };
const blank = () => new Img(1, 1);
function baseSet(a, cave) {
  const fi = cave ? caveFill() : earth(0); put(a, 'fill', fi); put(a, 'back', cave ? caveBack() : new Img(16, 16));
  const e = edges(cave); for (const k of ['eN', 'eS', 'eW', 'eE', 'cNW', 'cNE', 'cSW', 'cSE']) put(a, k, e[k], 0, k === 'eN' && !cave ? 8 : 0);
  const b = { ...boughSet({ leafy: true }), ...grownSet({ leafy: true }) }; for (const [k, im] of Object.entries(b)) put(a, k, im);   // the boughs (woods_ground.mjs): pm in three variants
  if (cave) { put(a, 'backS', chamberBack()); put(a, 'eNs', lipTile('g', 0), 0, 8);
    for (let k = 0; k < LIPN; k++) { put(a, 'eN' + k, burrowFloor(k)); put(a, 'eNs' + k, lipTile('g', k), 0, 8); }   // the floors in variants (world.js lays them in no order)
    const mk = (rise) => { const img = new Img(16, 16); for (let x = 0; x < 16; x++) { const top = rise ? 15 - x : x; for (let y = top; y < 16; y++) img.px(x, y, y - top < 2 ? ST[3] : fi.get(x, y)); } return img; }; put(a, 'up', mk(true)); put(a, 'dn', mk(false)); return; }
  // each stretch's earth, lip (LIPN variants: src/woods.js r.lipN), slopes (the earth under them is the room's fill,
  // laid by src/world.js) and boughs
  for (const k of [1, 2, 'rock', 'char']) put(a, 'fill' + k, earth(k));
  put(a, 'up', slopeTile('c', true), 0, 8); put(a, 'dn', slopeTile('c', false), 0, 8);
  for (const s of STRETCHES) {
    for (let n = 0; n < LIPN; n++) put(a, 'eN' + s + n, lipTile(s, n), 0, 8); put(a, 'eN' + s, lipTile(s, 0), 0, 8);
    put(a, 'up' + s, slopeTile(s, true), 0, 8); put(a, 'dn' + s, slopeTile(s, false), 0, 8); put(a, 'cNW' + s, blank()); put(a, 'cNE' + s, blank()); }
  for (const [s, R, leafy, LR] of [['d', BK, false], ['f', CHAR, false], ['e', BK, true, [AUT[0], AUT[1], AUT[2], AUT[3], AUT[4], AUT[5]]]]) { const bb = boughSet({ R, leafy, LR }); for (const k of ['pl', 'pr', 'p1']) put(a, k + s, bb[k]); for (const v of ['', 1, 2]) put(a, 'pm' + s + v, bb['pm' + v]); for (const [k, im] of Object.entries(grownSet({ R, leafy, LR }))) put(a, k + s, im); }
}
const addAll = (a, pics) => { for (const [k, f] of Object.entries(pics)) { const r = typeof f === 'function' ? f() : f; a.add(k, r[0], { ox: r[1], oy: r[2] }); } };
// the cave's own pictures: the sett's bones and root curtain, the barrow chamber's tomb
export const CF = {
  // the lintel over the chamber's grate: one great stone on two short jambs, the walling broken off either side of it
  lintel: () => { const img = new Img(64, 48); drystone(img, 0, 0, 64, 48, 9, { b: 2 });
    for (let y = 0; y < 48; y++) for (const [x0, s] of [[0, 1], [63, -1]]) { const n = 2 + Math.floor(hash(y >> 3, s, 12) * 5); for (let i = 0; i < n; i++) img.px(x0 + s * i, y, 0); }   // broken ends, toothed course by course
    for (let y = 26; y < 44; y++) for (let x = 5; x < 59; x++) img.px(x, y, y === 26 ? ST[6] : y === 27 ? ST[5] : y > 41 ? ST[1] : idx(ST, 4 - (x < 9 ? 1 : 0) - (hash(x >> 3, y >> 2, 3) > 0.75 ? 1 : 0) + (x > 52 ? 1 : 0)));
    for (let y = 44; y < 48; y++) for (const x0 of [8, 42]) for (let x = x0; x < x0 + 14; x++) img.px(x, y, idx(ST, x === x0 ? 2 : 3)); outline(img, ST[0]); return [img, 0, 48]; },
  beam: () => { const img = new Img(80, 12); for (let y = 0; y < 12; y++) for (let x = 0; x < 80; x++) img.px(x, y, idx(NW, 2 + (y < 3 ? 1 : y > 9 ? -1 : 0))); outline(img); return [img, 40, 0]; },
  bones: () => { const img = new Img(40, 14); for (const [x, y, n] of [[4, 10, 10], [16, 12, 12], [26, 9, 8]]) for (let i = 0; i < n; i++) { img.px(x + i, y, BONE[3]); img.px(x + i, y + 1, BONE[1]); }
    img.ellipse(12, 6, 5, 4, (x, y, u, v) => (u < -0.2 && v > -0.2 && v < 0.3 && Math.abs(u + 0.5) < 0.2 ? BONE[0] : idx(BONE, 2 + (u > 0.3 ? 1 : 0)))); outline(img); return [img, 20, 14]; },
  // The sett's chamber, behind him (laid at its top-west corner, 5 x 10 in src/woods.js; under the masonry, so where
  // it runs into the earth it is never seen): the walls and the roof of a hollow dug in the earth, rounding into one
  // another (the earth nearer him one step down from the fill, in its own grain, its edge wandering, a line of the
  // dark where it turns away), so the room's square cut is only where he stands and strikes; two runs going on into
  // the dark from its back, flat-floored and arched as a badger digs them, the spoil trodden out before them; and the
  // bedding the badgers dragged in, dead grass and bracken heaped against the back wall
  settback: () => { const W = 448, H = 160, img = new Img(W, H), near = earth(1), ea = dimmed(near, -1), RX = 80, RY = 160;   // a step over the earth of the walls, or it reads as a hole
    const wob = (a, sd, n = 6) => (Math.sin(a / 23 + sd) + 0.6 * Math.sin(a / 11.3 + sd * 2.1) + 0.3 * Math.sin(a / 5.1 + sd * 0.7) + 1.9) / 3.8 * n;   // smooth: a dug face, no drips
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const dC = y - 14 - wob(x, 501, 14), dW = y < 96 ? x - 10 - wob(y, 502, 10) * (1 - Math.max(0, (y - 70) / 26)) + Math.max(0, (y - 70) / 26) * 10 : 99, dE = y < 64 ? W - 1 - x - 9 - wob(y, 503, 9) * (1 - Math.max(0, (y - 44) / 20)) + Math.max(0, (y - 44) / 20) * 9 : 99;
      let d = Math.min(dC, dW, dE), dep = d;   // d < 0: on the nearer wall; -d how far in from its edge
      for (const [cx, R] of [[0, 84], [W, 70]]) { const qx = Math.abs(x - cx); if (qx < R && y < R) d = Math.min(d, R - Math.hypot(R - qx, R - y) - wob(x + y, 504, 8)); }   // the corners rounded
      if (d > 0) continue; const into = -d;
      // the dug face: the earth's own grain, a step down where it turns away from him (in clumps, never a checker),
      // its edge a line of the dark; scrapes of the claws across it, here and there a cut root's end
      let c = near.get((RX + x) % ea.w, (RY + y) % ea.h); const base = ea.get((RX + x) % ea.w, (RY + y) % ea.h);
      if (into > 7 || fbm(x, y, 5, 506) > 0.35 + into * 0.05) c = base;
      if (into < 1.5) c = EA[0];
      const sc = Math.sin((x * 0.9 + y * 0.5) / 7 + fbm(x, y, 18, 508) * 6); if (into > 3 && Math.abs(sc) < 0.08 && fbm(x, y, 9, 509) > 0.55) c = EA[2];
      img.px(x, y, c); }
    for (let i = 0, r0 = rng(510); i < 14; i++) { const x = r0() * W, y = r0() * 40; if (!img.a(Math.round(x), Math.round(y))) continue; img.ellipse(x, y, 1.6, 1.4, (px, py, u, v) => (u + v < -0.3 ? RT[3] : RT[2])); img.px(Math.round(x + 1), Math.round(y + 2), EA[0]); }
    // the runs going on into the dark, and the spoil before them
    for (const [cx, hw, hh] of [[136, 19, 22], [360, 16, 19]]) { const yb = H - 1;
      for (let y = yb - hh - 3; y <= yb; y++) for (let x = cx - hw - 3; x <= cx + hw + 3; x++) { const u = (x - cx) / hw, v = (yb - y) / hh, r = Math.hypot(u, Math.max(0, v - 0.35) / 0.65);
        if (r > 1.14) continue; const lit = u > 0.15 && v > 0.3;   // the chamber's light caught on the far wall of the hole
        img.px(x, y, r > 1 ? (v > 0.5 ? EA[3] : EA[2]) : r > 0.86 ? (lit ? EA[4] : EA[0]) : r > 0.7 && lit ? EA[3] : OL); }
      for (let x = cx - hw - 12; x <= cx + hw + 12; x++) { const u = (x - cx) / (hw + 12), h = Math.round((1 - u * u) * 7 + fbm(x, 0, 4, cx) * 2 - 1); for (let j = 0; j < h; j++) { const y = H - 1 - j;
        img.px(x, y, j === h - 1 ? (hash(x, 1, cx) > 0.5 ? EA[3] : GROT[3]) : hash(x, j, cx + 1) > 0.8 ? GROT[2] : j > h - 3 ? EA[2] : EA[1]); } } }
    // the bedding: dead grass and bracken drawn in in armfuls, heaped against the back wall
    const r = rng(507); for (let i = 0; i < 150; i++) { const u = r() * 2 - 1, x = 288 + u * 30, top = H - 1 - (1 - u * u) * 12 * (0.6 + r() * 0.4), L = 4 + r() * 5, a = (r() - 0.5) * 1.6, fern = r() < 0.3;
      for (let t = 0; t < L; t++) { const X = Math.round(x + Math.sin(a) * t), Y = Math.round(top + Math.cos(a) * t * 0.5 + t * 0.4); if (Y > H - 1) break; img.px(X, Y, fern ? idx(RT, 2 + (t === 0 ? 1 : 0)) : idx(DUN, 1 + (t < 2 ? 2 : 1) - (Y > H - 4 ? 1 : 0))); } }
    return [img, 0, 1]; },   // (hung a pixel under its top: src/world.js lays no two furnishings on one line over one another, and the roots hang from the roof's)
  rootcurtain: () => rootHang(1, true), ...Object.fromEntries(Array.from({ length: 6 }, (_, v) => ['rooth' + v, () => rootHang(v)])),
  tomb: () => { const img = new Img(100, 40); for (let y = 8; y < 40; y++) for (let x = 2; x < 98; x++) img.px(x, y, y === 8 ? ST[6] : y < 11 ? ST[5] : y === 39 ? ST[1] : x > 94 ? ST[5] : (x % 24 === 1 ? ST[2] : ST[4 - (hash(x >> 3, y >> 3, 3) > 0.7 ? 1 : 0)]));
    for (let x = 0; x < 100; x++) for (let j = 0; j < 4; j++) img.px(x, 4 + j, j === 0 ? ST[6] : j === 3 ? ST[2] : ST[5]);   // the lid, overhanging
    for (let k = 0; k < 3; k++) img.ellipse(26 + k * 24, 24, 6, 6, (x, y, u, v) => (Math.abs(Math.hypot(u, v) - 0.7) < 0.22 ? ST[2] : 0)); outline(img, ST[0]); return [img, 2, 40]; },
};
const many = (name, n, f) => Object.fromEntries(Array.from({ length: n }, (_, v) => [name + v, () => f(v)]));
const crowns = (R) => many('crown', 6, (v) => T.crownPic(v % 3, v < 3 ? 0.82 : 1.08, 40 + v * 11, R));
const YEWL = [YEW[0], YEW[1], YEW[2], YEW[3], YEW[4], YEW[5]], AUTL = [AUT[0], AUT[1], AUT[2], AUT[3], AUT[4], AUT[5]];
// what the lookout sees under it (the crowns' tops, lit), and its seat
const LOOK = {
  // the tops of the crowns of the wood below: each a crown of four or five lobes of its own sizes, lit as one (its
  // lobes to the moon a step up), the dark of the wood under them; cnd the crowns behind, a step down and smaller
  ...many('cnc', 4, (v) => { const W = 150, H = 62, img = new Img(W, H), r = rng(170 + v * 13), n = 4 + (v % 2), lobes = [];
    for (let x = 6; x < W - 6; x++) for (let y = 46 + Math.round(Math.sin(x / 9 + v) * 2); y < H; y++) img.px(x, y, FOL[0]);
    for (let i = 0; i < n; i++) lobes.push([22 + (i + 0.2 + r() * 0.6) * (W - 44) / n, 24 + r() * 14, 15 + r() * 12, 9 + r() * 7]);
    lobes.sort((p, q) => q[1] - p[1]);
    for (const [cx, cy, rx, ry] of lobes) leaves(img, cx, cy, rx, ry, 180 + v * 31 + Math.round(cx), { b: cy < 30 || cx > W * 0.6 ? 3 : 2 });
    return [img, W >> 1, H]; }),
  ...many('cnd', 3, (v) => { const W = 120, H = 54, img = new Img(W, H), r = rng(190 + v * 7), n = 3 + (v % 2), lobes = [];
    for (let x = 4; x < W - 4; x++) for (let y = 40; y < H; y++) img.px(x, y, FOL[0]);
    for (let i = 0; i < n; i++) lobes.push([18 + (i + 0.2 + r() * 0.6) * (W - 36) / n, 22 + r() * 12, 13 + r() * 10, 8 + r() * 6]);
    lobes.sort((p, q) => q[1] - p[1]);
    for (const [cx, cy, rx, ry] of lobes) leaves(img, cx, cy, rx, ry, 200 + v * 29 + Math.round(cx), { b: 1 });
    return [img, W >> 1, H]; }),
  lookout: () => { const img = new Img(96, 72); for (const x of [4, 90]) for (let y = 0; y < 72; y++) { img.px(x, y, NW[2]); img.px(x + 1, y, NW[3]); } for (let x = 2; x < 94; x++) { img.px(x, 46, NW[3]); img.px(x, 47, NW[1]); }
    for (let y = 0; y < 14; y++) for (let x = 2 + y; x < 94 - y; x++) img.px(x, y + 2, y === 0 ? BK[4] : idx(BK, 3 - (y > 8 ? 1 : 0))); for (let y = 54; y < 72; y++) for (let x = 60; x < 70; x++) img.px(x, y, idx(NW, 2 + (x > 66 ? 1 : 0))); outline(img); return [img, 48, 72]; },
  plamp: () => { const img = new Img(14, 34); for (let y = 8; y < 34; y++) { img.px(6, y, NW[2]); img.px(7, y, NW[3]); } for (let y = 0; y < 9; y++) for (let x = 3; x < 11; x++) img.px(x, y, x === 3 || x === 10 || y === 0 || y === 8 ? IR[3] : FLAME[y < 4 ? 4 : 3]); outline(img); return [img, 7, 34]; },
};
const STRETCH = {
  1: () => ({ ...T.trunkSet('oak', { LR: FOL }), ...crowns(FOL), ...many('hazel', 3, (v) => T.hazel(11 + v * 7, [1, 0.74, 1.24][v])), ...many('hedge', 3, (v) => T.hedge(v)), oakA: () => T.oak(3), oakB: () => T.oak(8, { h: 300, bw: 46, ext: [78, 78] }), plamp: LOOK.plamp,
    cross: PROPS[1].cross, gate5: PROPS[1].gate5, ...fenceSet(), scarecrow: PROPS[1].scarecrow, ...many('stook', 3, (v) => PROPS[1].stook(v)), waystone: PROPS[1].waystone }),
  2: () => ({ ...T.trunkSet('oak', { w: 40, wb: 58, LR: FOL }), ...crowns(FOL), ...many('cn', 6, (v) => T.canopyPic(v)), oakA: () => T.oak(3), oakH: () => T.oak(5, { hollow: true, fungus: true, bw: 66 }), rootplate: T.rootplate, fbole: () => T.foreBole([BK[0], BK[1]], CL[2]), stump0: () => T.stump(0), stump2: () => T.stump(2),
    woodpile,   // tools/art/woods_props.mjs
    leanto: PROPS[2].leanto, firering: PROPS[2].firering, gamepole: PROPS[2].gamepole, snare: PROPS[2].snare, hideframe: PROPS[2].hideframe, bender: PROPS[2].bender, chop: PROPS[2].chop, trap: PROPS[2].trap }),
  // (the hollow is all banks: its oak stands at the brow of the first slope and sends a root down it, alderF the same on
  // its ledge, alder1 keeps its west toes on its own ground)
  3: () => ({ ...T.trunkSet('alder', { w: 30, wb: 44, LR: FOL }), ...crowns(FOL), ...many('rooth', 6, (v) => rootHang(v)), oakA: () => T.oak(3, { ext: [999, 44], fall: [{ s: 1, at: 44, run: 36 }], deep: 40 }), alder0: () => T.alder(4), alder1: () => T.alder(5, { ext: [22, 999] }), alderF: () => T.alder(4, { ext: [999, 16], fall: [{ s: 1, at: 16, run: 24 }], deep: 28 }), ...many('willow', 2, (v) => T.willow(2 + v * 5)), ...many('pollard', 2, (v) => T.pollard(3 + v * 4)),
    mill: PROPS[3].mill, millwheel: PROPS[3].millwheel, abut: PROPS[3].abut, abutE: () => { const [im, ox, oy] = PROPS[3].abut(); return [im.flipX(), im.w - ox, oy]; }, parapet: PROPS[3].parapet, parapetE: () => { const [im, ox, oy] = PROPS[3].parapet(); return [im.flipX(), im.w - ox, oy]; },
    pier: PROPS[3].pier, weir: PROPS[3].weir, punt: PROPS[3].punt, ...many('rush', 3, (v) => PROPS[3].rush(v)) }),
  4: () => ({ ...T.trunkSet('oak', { w: 36, wb: 52 }), tkT: T.trunkSet('oak', { w: 36, wb: 52 }).tkT, hangTree: T.hangTree, ...many('thorn', 2, (v) => T.thorn(2 + v * 3)), ...LOOK, ...crowns(FOL),
    barrels: () => { const img = new Img(34, 34); for (const [x, y] of [[1, 3], [17, 5]]) for (let j = 0; j < 31 - y + 2; j++) for (let i = 0; i < 15; i++) { const u = (i + 0.5) / 15; img.px(x + i, y + j, j === 4 || j === 22 ? IR[2 + (u > 0.6 ? 2 : 0)] : j === 0 ? NW[5] : idx(NW, 2 + cylTone(u) - (i % 4 === 0 ? 1 : 0))); } outline(img); return [img, 1, 33]; },
    crook: PROPS[6].crook, crookW: () => PROPS[6].crook(-1),
    gibbet: PROPS[4].gibbet, gallows: PROPS[4].gallows, lodge: PROPS[4].lodge, porchpost: PROPS[4].porchpost, trophy: PROPS[4].trophy, shrine: PROPS[4].shrine, plinth: PROPS[4].plinth, cairn: PROPS[4].cairn, peltrack: PROPS[4].peltrack }),
  5: () => ({ ...T.trunkSet('yew', { w: 40, wb: 58, R: RT, b: 1, LR: YEWL }), ...crowns(YEWL), ...many('birch', 3, (v) => T.birch(3 + v * 4, [300, 250, 340][v])), yew0: () => T.yew(4),
    ...many('men', 4, (v) => PROPS[5].men(v)), trili: PROPS[5].trili, recum: PROPS[5].recum, portal: PROPS[5].portal, ortho: PROPS[5].ortho, cap: PROPS[5].cap, mound: PROPS[5].mound, offer: PROPS[5].offer }),
  6: () => ({ ...T.trunkSet('char', { w: 26, wb: 36, R: CHAR, b: 1, ol: CHAR[0] }), ...many('burnt', 4, (v) => T.burntPine(5 + v * 3, [300, 240, 340, 190][v], { ember: v === 1 })), ...many('stump', 3, (v) => T.stump(v)), willowD: () => T.willow(9, { dead: true }), fbole: () => T.foreBole([CHAR[0], CHAR[1]], E.hall[3], 7),
    clamp: PROPS[6].clamp, burnhut: PROPS[6].burnhut, cord: PROPS[6].cord, sacks: PROPS[6].sacks, ferrypost: PROPS[6].ferrypost, raft: PROPS[6].raft, crook: PROPS[6].crook, crookW: () => PROPS[6].crook(-1), ...many('ringst', 3, (v) => PROPS[6].ringst(v)),
    pier6: PROPS[6].pier6, milestone: PROPS[6].milestone, cart: PROPS[6].cart, tollbar: PROPS[6].tollbar, ...many('men', 4, (v) => PROPS[5].men(v)), trili: PROPS[5].trili, recum: PROPS[5].recum }),
};
export function bakeWoods() {
  const out = {};
  for (const [id, cave] of [['woods', false], ['woodsc', true]]) {
    const a = new Atlas(1024); baseSet(a, cave);
    if (!cave) addAll(a, F); else addAll(a, { ...CF, ...underwood() });
    finish(a, id); checkCloth(a);
    out[id] = { atlas: a, meta: { lazy: true, outdoor: !cave, fog: hex(cave ? EA[0] : E.sky[1]), lit: hex(cave ? FLAME[3] : MN[2]), feats: 0, hangs: 0 } };
  }
  for (const [n, f] of Object.entries(STRETCH)) { const a = new Atlas(1024); wavedAll(a, () => ({ ...f(), ...relics(n) })); finish(a, n); checkCloth(a); out['woods' + n] = { atlas: a, meta: { lazy: true } }; }   // (the relics' pennants cut out to wave: tools/art/cloth.mjs)
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const out = process.argv[2] || '/tmp/woods';
  const t = bakeWoods(); for (const [id, v] of Object.entries(t)) { const b = v.atlas.build(); b.img.save(`${out}_${id}.png`, 1); console.log(id, b.img.w, 'x', b.img.h, Object.keys(b.frames).length); }
}

