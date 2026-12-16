// Dukes' Row extras kit: decals, trims, columns and light fixtures in the showpiece kit's materials (honey stucco and stone, vermiculation,
// dull gilt on the livery grey, painted treillage green, wrought iron). Re-exports the showpiece kit; adds the item maker and weathering.
export * from './_large_kit.mjs';
import { Img, outline, OL, H, idx, lerp, hash, settle, LS, HL, DP, GR, LF, BN, LM, CR, GD, FC } from './_large_kit.mjs';
// the brightness settles (see settle): honey stone a step down; the lit gilt edge held at gold 2; the stucco and brick of a peel a step down
export const STONE = [[LS, LS, 1]], GILT_TOP = [[[GD[3]], [GD[2]], 0]], SETTLE_PEEL = [[LS, LS, 1], [LM, LM, 1], [FC, FC, 1]];
// an item w x h painted by fn(img) (which may return a list of flame points); outlined in the area's ink unless o.ol === false (stains and
// damp are not objects: they take no outline); under 8 px tall it is set on the foot of an 8 px strip
export const D = (k, title, at, w, h, fn, extra = {}) => { const { ol = true, settle: _s, ...rest } = extra; return { k, title, at, layer: 'back', ...rest, paint: () => { let img = new Img(w, h); const r = fn(img); if (extra.settle) settle(img, extra.settle); if (ol) outline(img, OL, extra.olo || {});
  if (h < 8) { const o = new Img(w, 8); o.blit(img, 0, 8 - h); img = o; } return Array.isArray(r) ? { img, flames: r } : img; } }; };
// hang a wall piece so its lowest edge is `foot` px over the floor (the default mount is 48): the anchor point the room builder reads,
// as the district's wall builder sets it (x the middle, y measured down from the piece's top past its foot to the 48 mount)
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, foot, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)] }; }
// an irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge (the rag in 2 px steps, so the edge never frays to single pixels)
export function blob(img, cx, cy, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy - ry - 2); y <= Math.ceil(cy + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// a ragged 2-px-stepped run down from (x, y): a streak of length l, width w; fn(x, y, t) colours it (t 0 at its head .. 1 at its tail)
export function streak(img, x, y, l, w, fn) { for (let j = 0; j < l; j++) { const t = j / l, ww = Math.max(1, Math.round(w * (1 - t * t * 0.7))); for (let i = 0; i < ww; i++) fn(x + i, y + j, t); } }
