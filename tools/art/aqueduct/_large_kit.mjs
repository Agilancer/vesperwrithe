// The Aqueduct's showpiece kit: arch masonry, wheels with spokes, timber frames, banded water. Builds on the scenery kit.
export * from './_scenery_kit.mjs';
import { Img, Shape, render, idx, hash, cylTone, E, St, DP, GR, LF, WA, IC, MS, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, FL, HR, dn, up, ashlar, moss, bead, thread, water, tide, lime, rust, rod, ringF, rivets, postV, beamH, oak, chainV, cord, done } from './_scenery_kit.mjs';

// a semicircular arch cut through an ashlar wall: wall rect (x, y, w, h), opening centre cx, spring height `sp` (y), radius r, ring thickness t,
// the opening runs down to y+h. The ring is voussoirs (joints every ~16 degrees, alternate tones), the jambs are quoins in 8 px courses.
export function archWall(img, x, y, w, h, cx, sp, r, t, seed = 1, o = {}) {
  ashlar(img, x, y, w, h, { ch: 8, seed, b: o.b ?? 3 });
  const inside = (X, Y) => (Y >= sp ? Math.abs(X + 0.5 - cx) < r : Math.hypot(X + 0.5 - cx, Y + 0.5 - sp) < r);
  for (let Y = y; Y < y + h; Y++) for (let X = x; X < x + w; X++) if (inside(X, Y)) img.px(X, Y, 0);
  // the ring and the jambs
  for (let Y = y; Y < y + h; Y++) for (let X = x; X < x + w; X++) { if (inside(X, Y)) continue;
    if (Y < sp) { const d = Math.hypot(X + 0.5 - cx, Y + 0.5 - sp); if (d < r || d >= r + t) continue; const a = Math.atan2(Y + 0.5 - sp, X + 0.5 - cx), bin = Math.floor((a + Math.PI) / (Math.PI / 11)), ba = (a + Math.PI) / (Math.PI / 11) - bin;
      let tn = 4 + (bin % 2 ? 0 : -1) + (a > -Math.PI / 2 ? 1 : 0); if (ba < 0.08 || d >= r + t - 1) tn = 2; else if (d < r + 1.2) tn = tn + 0; if (d < r + 1) tn -= 1; img.px(X, Y, idx(St, tn)); }
    else { const dx = Math.abs(X + 0.5 - cx); if (dx < r || dx >= r + t) continue; const c = Math.floor((Y - sp) / 8), jy = (Y - sp) % 8, left = X + 0.5 < cx; let tn = 4 + (c % 2 ? 0 : 1) + (left ? -1 : 1); if (jy === 7 || (left ? X === Math.round(cx - r - t) : X === Math.round(cx + r + t) - 1)) tn = 2; if (jy === 0) tn += 1; img.px(X, Y, idx(St, tn)); } } }

// a wheel face-on: rim ring r0..r1, spokes, hub; paddles outside the rim; lit on the upper right
export function wheel(img, cx, cy0, r1, o = {}) {
  const th = o.rim ?? 4, r0 = r1 - th, sp = o.spokes ?? 8, pad = o.paddles ?? 12, pl = o.padLen ?? 9, hub = o.hub ?? 8, R = o.R || WD, b = o.b ?? 3;
  const lit = (x, y) => { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy0) || 1; return ((x + 0.5 - cx) - (y + 0.5 - cy0)) / (d * 1.41); };
  for (let y = Math.floor(cy0 - r1 - pl - 2); y <= cy0 + r1 + pl + 2; y++) for (let x = Math.floor(cx - r1 - pl - 2); x <= cx + r1 + pl + 2; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy0, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), l = lit(x, y); let c = null;
    if (d <= hub) c = idx(R, b + 1 + (l > 0.3 ? 1 : l < -0.2 ? -1 : 0));
    else if (d >= r0 && d <= r1) c = idx(R, b + (d > r1 - 1 ? 1 : d < r0 + 1 ? -1 : 0) + (l > 0.4 ? 1 : 0));
    else if (d < r0) { for (let k = 0; k < sp; k++) { const sa = k * Math.PI * 2 / sp + (o.rot ?? 0.2); let da = Math.abs(((a - sa + Math.PI * 3) % (Math.PI * 2)) - Math.PI); da = Math.PI - da; const perp = Math.sin(da) * d; if (Math.abs(perp) < 1.3 && Math.cos(da) > 0) c = idx(R, b + (l > 0.2 ? 1 : -1)); } }
    else if (d > r1 && d <= r1 + pl) { for (let k = 0; k < pad; k++) { const pa = k * Math.PI * 2 / pad + (o.rot ?? 0.2) + 0.13; let da = Math.abs(((a - pa + Math.PI * 3) % (Math.PI * 2)) - Math.PI); da = Math.PI - da; if (Math.abs(Math.sin(da) * d) < 1.8 && Math.cos(da) > 0) c = idx(R, b - 1 + (l > 0.3 ? 2 : l > -0.3 ? 1 : 0) + (d > r1 + pl - 1 ? 1 : 0)); } }
    if (c !== null) img.px(x, y, c); }
  if (o.iron) { for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2; for (let k = hub - 1; k <= hub + 1; k++) { img.px(Math.round(cx + Math.cos(an) * k), Math.round(cy0 + Math.sin(an) * k), I[an > -1.2 && an < 0.4 ? 5 : 3]); } } }
}
// a rack: a vertical iron bar with teeth on its right side
export function rack(img, x, y0, y1) { for (let y = y0; y <= y1; y++) { img.px(x, y, I[2]); img.px(x + 1, y, I[4]); img.px(x + 2, y, I[3]); if (y % 3 === 0) { img.px(x + 3, y, I[5]); img.px(x + 4, y, I[3]); } else if (y % 3 === 1) img.px(x + 3, y, I[2]); } }
// banded water over a rectangle, with a reflected thread under each x in `cols`: short stacked bands (the thread's reflection, broken)
export function pool(img, x0, x1, y, h, cols = [], seed = 1, o = {}) {
  water(img, x0, x1, y, h, seed, o);
  for (const cx of cols) for (let j = 2; j < h - 1; j += 3) { const w = 2 + ((j + cx) % 3), off = (j % 2) * 1; for (let i = 0; i < w; i++) img.px(cx - 1 + i + off, y + j, IC[j < 4 ? 5 : 4]); } }
// timber bracing: a diagonal brace of w px thick from (x0,y0) to (x1,y1) in oak
export const brace = (img, x0, y0, x1, y1, w = 3, b = 3) => rod(img, x0, y0, x1, y1, WD, b, w);
