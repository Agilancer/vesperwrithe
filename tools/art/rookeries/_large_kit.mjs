// Rookeries kit for the showpieces: board-and-batten walls with fresh patches and rain runs, a timber door frame round a 72 x 42 opening with a
// stoop OUTSIDE the jambs (the leaf comes from tools/art/door.mjs, kind `batten`), windows, eaves, tin and tarpaper roof edges, forked wash-poles.
export * from './_scenery_kit.mjs';
import { mk, item, box, boards, rimOn, post, beam, bar, rod, rope, coil, barrel, crate, sack, basket, pail, pot, heap, cloth, stoneBlock, moss, tarpaper, tin, bricks, clayPot, wheel, pigeon, litPane, ladder, patch,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, SV, TAR, LIME } from './_scenery_kit.mjs';
export { arc } from './_scenery_a.mjs';
import { arc } from './_scenery_a.mjs';
export const lg = (k, title, at, paint) => ({ k, title, at, paint });
// board-and-batten: boards 13 wide with 3 wide battens every 16, a few fresh patches (a step warmer), rain runs under `runs` x positions, moss at the foot; moon rim top and right
export function wallBB(img, x, y, w, h, o = {}) { const s = o.seed ?? 1, b = o.b ?? 3;
  for (let i = 0; i < w; i++) { const lane = (i + (o.off ?? 0)) % 16, k = Math.floor((i + (o.off ?? 0)) / 16), bat = lane >= 13, tv = [0, 1, 0, -1, 0][Math.floor(H(k, s, 1) * 5)];
    for (let j = 0; j < h; j++) { let t = b + tv + (bat ? 1 : 0); if (bat) { if (lane === 13) t = b - 1; else if (lane === 15) t = b + 2; } else if (lane === 12) t += 1;
      else if (lane > 1 && lane < 12 && j % 9 >= 2 && j % 9 <= 4 && lane === 2 + Math.floor(H(k, Math.floor(j / 9), s + 3) * 9) && H(k, Math.floor(j / 9), s + 7) > 0.45) t -= 1;
      if (bat && (j % 24 === 4 || j % 24 === 5) && lane === 14) t -= 2;     // nail pair on the batten
      img.px(x + i, y + j, idx(SV, t)); } }
  for (const [px, py, pw, ph] of o.patches || []) patch(img, x + px, y + py, pw, ph, { seed: px });
  for (const rx of o.runs || []) for (let j = 0; j < 12; j++) { if (img.a(x + rx, y + (o.runY ?? 0) + j)) { img.px(x + rx, y + (o.runY ?? 0) + j, SV[Math.max(0, 1 + (j > 8 ? 1 : 0))]); img.px(x + rx + 1, y + (o.runY ?? 0) + j, SV[1]); } }
  if (o.rim !== false) rimOn(img, x, y, w, h, SV, true, true); }
// eave: a tarpaper edge band (tp rows, overhanging 2 each side) over a plain eave board (5) whose underside is a dark line
export function eave(img, x, y, w, o = {}) { const tp = o.tp ?? 7; tarpaper(img, x - 2, y, w + 4, tp, { seed: o.seed ?? 2 }); for (let i = 0; i < w + 4; i++) img.px(x - 2 + i, y, SV[5]); for (let j = 1; j < tp; j++) img.px(x + w + 1, y + j, TAR[4]);
  box(img, x - 1, y + tp, w + 2, 5, SV, 3, { hi: 2 }); rimOn(img, x - 1, y + tp, w + 2, 1, SV, true, false); for (let i = 0; i < w + 2; i++) img.px(x - 1 + i, y + tp + 5, BK[0]); }
// a tin roof slab: corrugated tin 8 thick with a rolled drip edge, overhanging 4 each side
export function tinRoof(img, x, y, w, o = {}) { tin(img, x - 4, y, w + 8, 8, { seed: o.seed ?? 3 }); for (let i = 0; i < w + 8; i++) { img.px(x - 4 + i, y, I[5]); img.px(x - 4 + i, y + 7, I[1]); } for (let j = 0; j < 8; j++) img.px(x + w + 3, y + j, I[4]); }
// a timber door frame round an opening of 42 x 72 whose foot is at yb: jambs 7, a lintel 10 (corbel ends or arch head by kind), a dark opening, stoop steps 11 wide x 8 high OUTSIDE the jambs
export function doorFrame(img, x, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, jw = o.jw ?? 7, lh = o.lh ?? 10, y = yb - h;
  for (const jx of [x - jw, x + w]) { post(img, jx, y - lh, jw, h + lh, SV, 3, { grain: false }); if (o.rim !== false && jx > x) for (let j = 0; j < h + lh; j++) img.px(jx + jw - 1, y - lh + j, SV[5]); }
  box(img, x - jw - 2, y - lh, w + jw * 2 + 4, lh, SV, 4, { hi: 2 }); for (let i = 0; i < w + jw * 2 + 4; i++) img.px(x - jw - 2 + i, y - lh + lh - 1, BK[1]); rimOn(img, x - jw - 2, y - lh, w + jw * 2 + 4, lh, SV, true, true);
  if (o.kind === 'corbel') for (const cx of [x - jw - 2, x + w + jw - 3]) for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) if (i >= j * 0.4) img.px(cx + i, y + j, idx(SV, 3 + (i > 3 ? 1 : 0) - (j > 5 ? 1 : 0)));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j < 5 ? DP[0] : DP[1]);
  if (o.stoop !== false) for (const s of [-1, 1]) { const sx = s < 0 ? x - jw - 11 : x + w + jw; box(img, sx, yb - 8, 11, 8, SV, 3, { hi: 2 }); for (let i = 0; i < 11; i++) img.px(sx + i, yb - 1, BK[1]); rimOn(img, sx, yb - 8, 11, 1, SV, true, s > 0); }
  return { x, y, w, h }; }
// a window opening w x h with a surround 3 wide, a sill, and shutters: shut = 'left' | 'both' | 'none'; lit = a dim pane
export function win(img, x, y, w, h, o = {}) { const fl = []; box(img, x - 3, y - 3, w + 6, h + 6, SV, 3, { hi: 1 }); rimOn(img, x - 3, y - 3, w + 6, h + 6, SV, true, true);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, DP[1]);
  if (o.lit) { fl.push(litPane(img, x + 2, y + 2, w - 4, h - 4)); for (let j = 0; j < h - 4; j++) img.px(x + (w >> 1), y + 2 + j, SV[1]); for (let i = 0; i < w - 4; i++) img.px(x + 2 + i, y + (h >> 1), SV[1]); }
  const lw = Math.floor(w / 2);
  const leafAt = (lx) => { boards(img, lx, y, lw, h, { bw: 5, seed: lx, nonail: true }); box(img, lx, y + 4, lw, 3, SV, 4, { hi: 1 }); box(img, lx, y + h - 7, lw, 3, SV, 4, { hi: 1 }); rod(img, lx + 1, y + h - 5, lx + lw - 2, y + 5, SV, 3, 2); };
  if (o.shut === 'both') { leafAt(x); leafAt(x + lw); } else if (o.shut === 'left') leafAt(x);
  if (o.shut === 'open') { leafAt(x - lw - 4); }
  box(img, x - 4, y + h + 3, w + 8, 3, SV, 4, { hi: 2 }); rimOn(img, x - 4, y + h + 3, w + 8, 1, SV, true, false);
  return fl; }
// a forked wash-pole: 6 wide, h tall, two prongs 4 high at the top; x left, yb foot
export function forkPole(img, x, yb, h, o = {}) { const y = yb - h; post(img, x, y + 6, 6, h - 6, SV, o.b ?? 3); post(img, x, y, 2, 7, SV, 3, { grain: false }); post(img, x + 4, y, 2, 7, SV, 4, { grain: false }); box(img, x - 2, yb - 3, 10, 3, SV, 2, { hi: 1 }); stoneBlock(img, x - 5, yb, 6, 5, 3); stoneBlock(img, x + 5, yb, 6, 5, 4); }
// a ribbed iron fire basket is banned here; a three-stone fire:
export function stones3(img, x, yb) { stoneBlock(img, x, yb, 10, 8, 3); stoneBlock(img, x + 13, yb, 10, 8, 4); stoneBlock(img, x + 6, yb, 10, 6, 3); for (let i = 0; i < 5; i++) { img.px(x + 7 + i, yb - 2, EA[2]); } img.px(x + 9, yb - 3, FL[0]); img.px(x + 10, yb - 3, FL[0]); }
// a fish seen side-on, l long, 6 tall: dark back, paler belly, an eye, a gill line, a forked tail; the cord passes through the gill at (cx, y); dir 1 = body to the right
export function fishSide(img, cx, y, l = 16, dir = 1) { const cy = y + 3;
  for (let k = 0; k < l; k++) { const u = k / l, ht = u < 0.15 ? 4 : u < 0.7 ? 6 : Math.max(2, Math.round(6 - (u - 0.7) * 14)); const x = dir > 0 ? cx + k : cx - k;
    for (let j = 0; j < ht; j++) { const yy = cy - Math.floor(ht / 2) + j; if (u > 0.86 && Math.abs(yy - cy) < 1) continue; img.px(x, yy, idx(ST, j < ht / 3 ? 3 : j < ht * 0.66 ? 4 : 6)); } }
  img.px(dir > 0 ? cx + 2 : cx - 2, cy - 1, DP[0]); for (let j = 0; j < 4; j++) img.px(dir > 0 ? cx + 4 : cx - 4, cy - 2 + j, ST[2]); }
