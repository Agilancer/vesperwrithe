// The Bone Yards ledge kit: the Keep's plats kit (mk, slab, fillR, rc, gl, roleOf) plus the yards' own brushes: knapped flint,
// freestone, slate, oak, iron brackets and eye plates. Row 0 is the walking line: always opaque, quiet, lit (a cool sheen or a lit
// bevel), a dark lip under it. Every ledge is held at the wall (corbels, consoles, brackets fixed with a wall plate) or hangs on
// chains (eye plates at x 2..5 and W-6..W-3). Nothing points down. One light from the upper right. Outline ink ENV.earth[0].
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, rc, gl, roleOf, Img, hash, idx, E, Z } from '../keep/_plats_kit.mjs';
export { mk, slab, fillR, rc, gl, roleOf, Img, hash, idx, E, Z };
export const ST = E.stone, DP = E.deep, LM = E.limeH, BN = Z.bone, EA = E.earth, DT = Z.dirt, GR = E.grass, RU = Z.rust, WD = E.wood, AS = Z.fleshB,
  IR = E.iron, BK = E.bark, HL = E.hall, HO = Z.hose, BZ = E.bronze, OL = E.earth[0];

// the frame a tile becomes, from its index t in a run of n: 0 for l / m tiles, 1 for a tiles (so m and a differ), 2 for c and s
export const variant = (t, n) => { const r = roleOf(t, n); return r === 'c' || r === 's' ? 2 : r === 'w' || r === 'e' ? 0 : Math.floor(t / 2) % 2; };

// a dressed block lit upper right: top +1, east +0.6, foot -1, west -0.6; f(i, j) extra tone
export function block(img, x, y, w, h, R, b, o = {}) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 1; else if (j === h - 1) t -= o.lo ?? 1; if (i === w - 1 && j > 0) t += o.e ?? 0.6; else if (i === 0 && j > 0) t -= o.wt ?? 0.6; if (o.f) t += o.f(i, j) || 0; img.px(x + i, y + j, idx(R, t)); }
}
// one knapped flint (the surfaces' nodule, painted straight onto a ledge image): facets, a cold sheen to the upper right, the rind on part
// of the rim, a 3 px glint
export function knap(img, x0, y0, w, h, sd, o = {}) {
  const q = hash(sd, 0, 5), R = o.R || (q < 0.6 ? ST : q < 0.85 ? DP : EA), b = o.b ?? (R === ST ? 2 : 3), n = 6 + Math.floor(hash(sd, 11, 7) * 3), a0 = hash(sd, 12, 7) * 6.28, pts = [];
  for (let k = 0; k < n; k++) { const a = a0 + (k / n) * 6.2832 + (hash(sd, k, 13) - 0.5) * 0.5, rr = 0.88 + hash(sd, k, 14) * 0.18; pts.push([w / 2 + Math.cos(a) * (w / 2) * rr * 1.05, h / 2 + Math.sin(a) * (h / 2) * rr * 1.08]); }
  const inn = (i, j) => { if (i < 0 || j < 0 || i >= w || j >= h) return false; const px = i + 0.5, py = j + 0.5; let c = false; for (let k = 0, l = n - 1; k < n; l = k++) { const [xa, ya] = pts[k], [xb, yb] = pts[l]; if ((ya > py) !== (yb > py) && px < ((xb - xa) * (py - ya)) / (yb - ya) + xa) c = !c; } return c; };
  const ca = -0.9 + (hash(sd, 5, 7) - 0.5) * 3, cw = (o.cortex ?? 0.3) * Math.PI;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inn(i, j)) continue;
    const up = !inn(i, j - 1), dn = !inn(i, j + 1), lf = !inn(i - 1, j), rt = !inn(i + 1, j), dx = (i + 0.5 - w / 2) / (w / 2), dy = (j + 0.5 - h / 2) / (h / 2), s = dx * 0.7 - dy * 0.75;
    let da = Math.abs(Math.atan2(dy, dx) - ca); if (da > Math.PI) da = 2 * Math.PI - da;
    if ((up || dn || lf || rt) && da < cw) { img.px(x0 + i, y0 + j, idx(BN, (up || rt ? 2 : 1.4) - (dn || lf ? 0.7 : 0))); continue; }
    let t = b + (s > 0.6 ? 2 : s > 0.28 ? 1 : s < -0.45 ? -1 : 0); if (up || rt) t += 1; else if (dn || lf) t -= 1; img.px(x0 + i, y0 + j, idx(R, t)); }
  if (o.gleam !== false && w >= 6 && h >= 5) { const gx = Math.round(w * 0.55), gy = Math.round(h * 0.25); if (inn(gx, gy) && inn(gx + 1, gy) && inn(gx, gy + 1)) { img.px(x0 + gx, y0 + gy, idx(ST, 5)); img.px(x0 + gx + 1, y0 + gy, idx(ST, 6)); img.px(x0 + gx, y0 + gy + 1, idx(ST, 4)); } }
}
// a band of knapped flint in lime, rows y0..y1 across one tile at x0; the flint straddling the tile line is the same in every frame
// (so any frame joins any other), the flints inside vary with v (0, 1, 2)
export function flintTile(img, x0, y0, y1, v, sd = 1) {
  for (let y = y0; y < y1; y++) for (let i = 0; i < 16; i++) img.px(x0 + i, y, idx(LM, 1 + (hash((x0 + i) >> 2, y >> 1, sd) < 0.2 ? -0.4 : 0)));
  const h = y1 - y0, rows = h >= 13 ? [[0, Math.floor(h / 2)], [Math.floor(h / 2), h - Math.floor(h / 2)]] : [[0, h]];
  rows.forEach(([ry, rh], r) => {
    const edge = r % 2 ? 5 : 3;                                                                     // the straddling flint's half-width
    knap(img, x0 - edge, y0 + ry + 1, edge * 2, rh - 2, sd * 31 + r, { cortex: 0.25 });             // its west half (clipped by the tile)
    knap(img, x0 + 16 - edge, y0 + ry + 1, edge * 2, rh - 2, sd * 31 + r, { cortex: 0.25 });        // and its east half, the same stone
    const inner = 16 - edge * 2 - 1, a = hash(v, r, sd + 3), w1 = Math.max(3, Math.round(inner * (0.35 + a * 0.3))), w2 = inner - w1 - 1;
    knap(img, x0 + edge + 1, y0 + ry + 1 + (a > 0.5 ? 1 : 0), w1, rh - 2 - (a > 0.5 ? 1 : 0), sd * 7 + v * 3 + r, { cortex: 0.35 });
    if (w2 >= 3) knap(img, x0 + edge + 2 + w1, y0 + ry + 1, w2, rh - 2, sd * 11 + v * 5 + r, { cortex: 0.2 });
  });
  // mortar shadow under each stone
  for (let y = y0 + 1; y < y1; y++) for (let i = 0; i < 16; i++) { const c = img.get(x0 + i, y), above = img.get(x0 + i, y - 1); if ((c === idx(LM, 1) || c === idx(LM, 0.6)) && above !== c && above !== idx(LM, 0.6) && above !== idx(LM, 1)) img.px(x0 + i, y, idx(LM, 0)); }
}
// illegible incised letters along a band (3 rows tall), dark c, glyph shapes 2..3 wide
const GLY = ['x.x|x.x|xxx', 'xx|x.|xx', 'x|x|x', 'xxx|.x.|.x.', 'x.x|xxx|x.x', 'xx|xx|x.', '.x|xx|xx', 'xxx|x..|xxx', 'x..|x..|xxx'];
export function letters(img, x, y, w, c, seed = 1) {
  let cx = x; for (let k = 0; cx < x + w; k++) { const g = GLY[Math.floor(hash(k, 1, seed) * GLY.length)].split('|'), gw = g[0].length; if (cx + gw > x + w) break;
    g.forEach((row, j) => { for (let i = 0; i < gw; i++) if (row[i] === 'x') img.px(cx + i, y + j, c); }); cx += gw + 1 + (hash(k, 2, seed) < 0.2 ? 2 : 0); }
}
// a forged iron bracket fixed to the wall: a wall plate (with two bolt heads) down the back at x, an arm under the ledge reaching w px
// toward the open side (dir +1 east, -1 west), and a diagonal stay from the plate's foot to the arm; h tall
export function ironBracket(img, x, y, w, h, dir = 1) {
  const R = IR;
  for (let j = 0; j < h; j++) { img.px(x, y + j, idx(R, 2.6)); img.px(x + dir, y + j, idx(R, dir > 0 ? 3.4 : 1.6)); }   // the wall plate
  for (const by of [y + 2, y + h - 3]) { img.px(x, by, idx(R, 4.4)); }
  for (let i = 0; i < w; i++) { img.px(x + dir * i, y, idx(R, 3.8)); img.px(x + dir * i, y + 1, idx(R, 1.8)); }                // the arm
  const n = Math.max(w, h); for (let k = 0; k <= n; k++) { const xx = x + dir * Math.round(1 + ((w - 3) * k) / n), yy = y + h - 1 - Math.round(((h - 3) * k) / n); img.px(xx, yy, idx(R, 3)); img.px(xx + dir, yy, idx(R, dir > 0 ? 3.8 : 1.6)); }
  // a scroll where the stay meets the arm
  img.px(x + dir * (w - 2), y + 2, idx(R, 3)); img.px(x + dir * (w - 3), y + 3, idx(R, 2.4));
}
// a stone corbel of `steps` courses, each `sh` deep, stepping in by `inset` on both sides, centred on cx; lit top and east
export function corbel(img, cx, y, w, R, b, steps = 3, sh = 4, inset = 2) {
  for (let s = 0; s < steps; s++) { const ww = w - s * inset * 2, x0 = cx - Math.floor(ww / 2); block(img, x0, y + s * sh, ww, sh, R, b - s * 0.3, { hi: 0.8, lo: 1, e: 0.7, wt: 0.7 }); }
}
// the eye plates the room's chains run into, at x 2..5 and W-6..W-3, set just under the walking row
export function eyes(img, W, y = 1) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : (i === 3 || j === 0) ? 4 : 3]); rc(img, x + 1, y + 1, 2, 2, IR[0]); img.px(x + 2, y + 2, IR[2]); } }
// a joint mark for a slab's top rows every 16 (a faint dark line in rows 1..2)
export const jt = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.2 : 0);

// a ramp-step shift (the surfaces' shade): every pixel moved d steps along its own master ramp, rows y0..y1 (d may be fn(x, y))
export { shade } from './_surfaces_kit.mjs';
// a square wall corbel centred on cx: its top row in the ledge's shadow, lit east, dark west, a LEVEL soffit 2 px deep (never a point)
export function sqCorbel(img, cx, y, w, h, R, b) {
  const x0 = cx - (w >> 1); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t -= 0.8; else if (j >= h - 2) t -= j === h - 1 ? 1 : 0.5;
    if (i === w - 1 && j > 0 && j < h - 2) t += 0.7; else if (i === 0 && j > 0) t -= 0.5; img.px(x0 + i, y + j, idx(R, t)); }
}
// the walking line as a 2 px lit bevel at tone `top` of its material, a 1 px dark lip under it (row 2)
export function bevel(img, W, R, top = 5, lip = 1) { for (let x = 0; x < W; x++) { img.px(x, 0, idx(R, top)); img.px(x, 1, idx(R, x === 0 ? top - 1 : top)); img.px(x, 2, idx(R, lip)); } }
