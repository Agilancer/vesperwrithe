// The Laboratory's ledge kit: the Keep's plats kit (mk, slab, fillR, rc, gl ...) plus copper, glass vessels, rivets, chain eyes.
// Walking rows are always quiet metal, stone, slate or oak (never gold, red or a bright liquid); glass and liquids live BELOW the walking line.
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, gl, rc, idx, hash, E, Z, HP } from '../keep/_plats_kit.mjs';
import { rng } from '../px.mjs';
export { rng };
export const WD = E.wood, BZ = E.bronze, IR = E.iron, HL = E.hall, ST = E.stone, GR = E.grass, VG = E.verdigris, DP = E.deep, EA = E.earth, WX = E.wax, CU = Z.rust, SL = E.glassG, GN = E.grass, IC = E.ice, GV = E.glassV, GB = E.glass, MB = E.marble, BN = Z.bone, DT = Z.dirt, RG = Z.ragB, GM = Z.gambeson, FL = E.flame;
// chain eyes where the chains meet the ledge (iron-bronze rings)
export const eyes = (img, W, y = 1) => { for (const x of [2, W - 6]) { rc(img, x, y, 4, 3, BZ[3]); img.px(x + 1, y, BZ[5]); img.px(x + 2, y, BZ[5]); img.px(x + 1, y + 1, BZ[0]); img.px(x + 2, y + 1, BZ[0]); img.px(x, y + 2, BZ[1]); img.px(x + 3, y + 2, BZ[2]); } };
// a rivet / bolt head (2 x 2), lit from the upper right
export const bolt = (img, x, y, R = IR, b = 4) => { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 1)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); };
// a ball lit from the upper right; f(l, d) -> colour
export const ball = (img, cx, cy, r, f) => { for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > r + 0.3) continue; img.px(cx + i, cy + j, f(((i + 0.5) * 0.6 - (j + 0.5) * 0.6) / (r + 0.3), d / (r + 0.3), i, j)); } };
// a horizontal cylinder (a pipe, a rod) lying from x0 to x1, d tall, brightest a quarter of the way down, the lower side in shade
export const cylH = (img, x0, x1, y0, d, R, b, endcap = true) => { for (let j = 0; j < d; j++) { const f = j / Math.max(1, d - 1), t = f < 0.15 ? b + 1 : f < 0.38 ? b + 2 : f < 0.62 ? b + 0.6 : f < 0.85 ? b - 0.8 : b - 1.8; for (let x = x0; x < x1; x++) img.px(x, y0 + j, idx(R, t)); } if (endcap) { for (let j = 0; j < d; j++) { img.px(x1 - 1, y0 + j, idx(R, b + (j < d / 2 ? 0.4 : -1.2))); } } };
// a vertical cylinder (a rod, a post), x0 left, w wide: light on the right of centre
export const cylV = (img, x0, y0, w, h, R, b) => { for (let i = 0; i < w; i++) { const f = i / Math.max(1, w - 1), t = f < 0.15 ? b - 1.6 : f < 0.4 ? b - 0.4 : f < 0.65 ? b + 1 : f < 0.85 ? b + 2 : b + 0.6; for (let y = y0; y < y0 + h; y++) img.px(x0 + i, y, idx(R, t)); } };
// a glass jar standing with its foot at row yb: body w x h, liquid R/t filling to `fill` (0..1), a bronze lid; liquid is small and never bright
export function jar(img, x, yb, w, h, R, t, fill = 0.7, o = {}) {
  const y0 = yb - h + 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const edge = i === 0 || i === w - 1 || j === h - 1, top = j < 2;
    let c; const liq = j >= (h - 1) - Math.round((h - 3) * fill);
    if (j === h - 1) c = GN[0]; else if (i === 0) c = GN[1]; else if (i === w - 1) c = liq ? idx(R, t + 1) : GN[3]; else if (top) c = GN[2]; else if (liq) c = idx(R, t + (j === h - 1 - Math.round((h - 3) * fill) ? 0.8 : i === w - 2 ? 0.6 : -0.4)); else c = GN[1];
    img.px(x + i, y0 + j, c); }
  rc(img, x - 1, y0 - 1, w + 2, 2, (i, j) => (j === 0 ? BZ[4] : BZ[2])); if (o.glint !== false) img.px(x + w - 2, y0 + 3, GN[5]);
}
// a bottle lying on its side seen from the end-on side is a ring; standing it is a body and a neck: foot at yb
export function bottle(img, x, yb, w, h, R, t) {
  const nk = Math.max(2, w >> 1), nx = x + ((w - nk) >> 1), bh = Math.round(h * 0.6);
  for (let j = 0; j < bh; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - j, i === 0 ? idx(R, t - 1.2) : i === w - 1 ? idx(R, t + 1) : j === 0 ? idx(R, t - 1.4) : idx(R, t + (i === w - 2 && j > 1 ? 0.8 : -0.2)));
  for (let j = bh; j < h; j++) for (let i = 0; i < nk; i++) img.px(nx + i, yb - j, i === 0 ? idx(R, t - 1) : i === nk - 1 ? idx(R, t + 1) : idx(R, t - 0.4)); img.px(nx, yb - h + 1, BN[1]); img.px(nx + nk - 1, yb - h + 1, BN[2]);
}
export const OLd = EA[0];
