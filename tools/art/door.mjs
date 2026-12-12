// The castle's doors: oak leaves the game turns in 3D on their hinges (src/doors.js), as the doors of the
// genre's PlayStation benchmark did. This file paints their faces flat, from the master ramps, the same way
// every other surface is painted; the game only maps them onto a slab and picks a band by how the face is turned.
//
// Each leaf is a slab D px deep (the depth of the doorway: when it is shut it runs from the wall plane straight
// back into the screen), H px tall and T px thick. Five pictures make it: the face the room sees (`in`), the face
// the passage sees (`out`), the free edge and the hinge edge (`edge`) and the top and bottom (`cap`). Each comes in
// four light bands (0 deep shade, 1 shade, 2 as painted, 3 lit), every pixel moved along its OWN ramp, so a door
// turning in the light never leaves the palette. u = 0 is always the hinge side; light falls from the upper front.
import { Img, Atlas } from './px.mjs';
import { ENV as E } from './palette.mjs';
import { idx, shifter, bellDevice } from './env.mjs';

const Wd = E.wood, I = E.iron, BZ = E.bronze;
export const LEAF = { D: 30, T: 5 };

// a dome rivet: two by two, lit corner up and to the west
const rivet = (img, x, y) => { img.px(x, y, I[5]); img.px(x + 1, y, I[4]); img.px(x, y + 1, I[3]); img.px(x + 1, y + 1, I[1]); };

// a strap hinge: a bar from the hinge edge that splits into a spear point near the free edge
function strap(img, y, len, w) {
  for (let u = 0; u < len; u++) {
    const tip = u > len - 6, half = tip ? Math.max(0, 2 - (u - (len - 6)) / 2) : 2;   // the point narrows to one pixel
    for (let j = -2; j < 2; j++) { if (j < -half || j >= half) continue; img.px(u, y + j, I[j === -2 ? 4 : j === 1 ? 1 : (u % 7 === 3 ? 4 : 3)]); }
    if (!tip) img.px(u, y + 2, Wd[1]);                                                                    // the strap's shadow on the planks
  }
  for (let j = -3; j < 3; j++) { img.px(len - 7, y + j, I[j === -3 ? 4 : j === 2 ? 1 : 3]); img.px(len - 8, y + j, I[j === 2 ? 1 : 2]); } // the collar before the point
  for (let u = 3; u < len - 9; u += 7) rivet(img, u, y - 1);
}

// the face the room sees: a framed leaf of four planks, two strap hinges, a barred grille, the house bell in
// bronze under it and an iron ring on the free side
function faceIn(D, H) {
  const img = new Img(D, H), PL = 6, F = 3;
  for (let y = 0; y < H; y++) for (let u = 0; u < D; u++) {
    const edge = y === 0 || u === 0 || y === H - 1 || u === D - 1, frame = y < F + 1 || y >= H - F - 1 || u < F + 1 || u >= D - F - 1;
    let c;
    if (edge) c = Wd[0];
    else if (frame) c = idx(Wd, (y === 1 || u === 1) ? 5 : (y === H - 2 || u === D - 2) ? 2 : (y === F || u === F) && !(y >= H - F - 1 || u >= D - F - 1) ? 2 : 4);   // stiles and rails: lit top and west arrises
    else { const k = (u - F - 1) % PL; c = k === PL - 1 ? Wd[1] : k === 0 ? Wd[4] : Wd[3];                                                // planks: a seam, then a lit edge
      const g = (u * 13 + Math.floor(y / 9) * 7) % 23; if (k > 1 && k < PL - 2 && g < 3 && (y + u) % 9 < 4) c = Wd[2]; }                  // grain runs in short streaks, never single pixels
    img.px(u, y, c);
  }
  // the grille: a dark slot behind three bars, in an iron frame
  const gx = Math.round(D / 2) - 6, gy = 15, gw = 12, gh = 13;
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const fr = i === 0 || j === 0 || i === gw - 1 || j === gh - 1; img.px(gx + i, gy + j, fr ? I[j === 0 || i === 0 ? 4 : 1] : j < 3 ? I[0] : Wd[0]); }
  for (const bx of [gx + 3, gx + 6, gx + 9]) for (let j = 1; j < gh - 1; j++) { img.px(bx, gy + j, I[j === 1 ? 5 : 3]); img.px(bx + 1, gy + j, I[1]); }
  bellDevice(img, Math.round(D / 2), gy + gh + 4, BZ, 4);
  // two strap hinges and a ring on the free side, at the height of a hand
  strap(img, 8, D - 3, D); strap(img, H - 10, D - 3, D);
  const ry = Math.round(H * 0.6), rx = D - 8;
  for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) if ((i === 0 || i === 6 || j === 0 || j === 6) && !((i === 0 || i === 6) && (j === 0 || j === 6))) img.px(rx - 3 + i, ry + j, I[j < 2 || i < 2 ? 5 : j > 4 || i > 4 ? 2 : 3]);
  for (let j = -2; j < 1; j++) for (let i = -1; i < 2; i++) img.px(rx + i, ry + j - 1, I[i < 0 || j < -1 ? 4 : 2]);   // the boss it hangs from
  return img;
}

// the face the passage sees: the backs of the planks, held by three ledges and a brace
function faceOut(D, H) {
  const img = new Img(D, H), PL = 6;
  for (let y = 0; y < H; y++) for (let u = 0; u < D; u++) { const k = u % PL; img.px(u, y, y === 0 || u === 0 || y === H - 1 || u === D - 1 ? Wd[0] : k === PL - 1 ? Wd[1] : k === 0 ? Wd[3] : Wd[2]); }
  const ledges = [7, Math.round(H / 2) - 3, H - 13];
  for (const ly of ledges) for (let j = 0; j < 6; j++) for (let u = 1; u < D - 1; u++) img.px(u, ly + j, idx(Wd, j === 0 ? 4 : j === 5 ? 1 : 3));
  for (let s = 0; s < 2; s++) { const y0 = ledges[s] + 6, y1 = ledges[s + 1]; for (let y = y0; y < y1; y++) { const u = Math.round(D - 6 - ((y - y0) * (D - 8)) / (y1 - y0)); for (let i = 0; i < 4; i++) img.px(u + i, y, idx(Wd, i === 0 ? 4 : i === 3 ? 1 : 3)); } }   // each brace's foot is on the hinge side
  for (const ly of ledges) for (const u of [3, Math.round(D / 2) - 1, D - 5]) rivet(img, u, ly + 2);
  return img;
}

// the edges: end grain between two faces, the straps' ends wrapping round the hinge edge
function edge(T, H, D) {
  const img = new Img(T, H), straps = [8, H - 10];
  for (let y = 0; y < H; y++) for (let i = 0; i < T; i++) { const s = straps.some((sy) => y >= sy - 2 && y < sy + 2); img.px(i, y, i === 0 || i === T - 1 || y === 0 || y === H - 1 ? Wd[0] : s ? I[y === straps.find((sy) => y >= sy - 2 && y < sy + 2) - 2 ? 4 : 2] : idx(Wd, 2 + (i === 1 ? 1 : 0) - ((y >> 2) % 5 === 4 && i === 2 ? 1 : 0))); }
  return img;
}
function cap(D, T) { const img = new Img(D, T); for (let j = 0; j < T; j++) for (let u = 0; u < D; u++) img.px(u, j, j === 0 || j === T - 1 || u === 0 || u === D - 1 ? Wd[0] : u % 6 === 5 ? Wd[1] : Wd[j === 1 ? 3 : 2]); return img; }

const shift = shifter([Wd, I, BZ]);
const banded = (img, d) => { const o = new Img(img.w, img.h); for (let i = 0; i < img.d.length; i++) { const c = img.d[i]; o.d[i] = c >>> 24 ? shift(c, d) : 0; } return o; };

// One leaf per door that has one: frames door<n>_<part>_<band>; meta doors[room][doorIndex] = { n, D, T, H }.
export function bakeDoors(rooms, atlas = new Atlas(512)) {
  const meta = { doors: {} }; let n = 0; const done = new Map();
  for (const [id, room] of Object.entries(rooms)) room.doors.forEach((d, k) => {
    if (!d.leaf) return; const H = d.y + d.h - d.leaf.top, { D, T } = LEAF;
    let m = done.get(H);
    if (!m) { m = n++; done.set(H, m); const parts = { in: faceIn(D, H), out: faceOut(D, H), edge: edge(T, H, D), cap: cap(D, T) };
      for (const [p, img] of Object.entries(parts)) for (let b = 0; b < 4; b++) atlas.add(`door${m}_${p}_${b}`, banded(img, b - 2), { ox: 0, oy: 0 }); }
    (meta.doors[id] ||= {})[k] = { n: m, D, T, H };
  });
  return { atlas, meta };
}

// preview: node tools/art/door.mjs [out.png]  (every band of one leaf, side by side, x4)
if (import.meta.url === `file://${process.argv[1]}`) {
  const H = 80, { D, T } = LEAF, parts = [faceIn(D, H), faceOut(D, H), edge(T, H, D)], S = 4, W = (D * 2 + T + 8) * 4 + 8, out = new Img(W * S, (H + 4) * S);
  let x0 = 2; for (let b = 0; b < 4; b++) { for (const p of parts) { const im = banded(p, b - 2); for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const c = im.get(x, y); if (c >>> 24) out.rect((x0 + x) * S, (2 + y) * S, S, S, c); } x0 += p.w + 2; } x0 += 2; }
  out.save(process.argv[2] || '/tmp/door.png'); console.log('wrote', process.argv[2] || '/tmp/door.png');
}
