// The winch-house's back wall, whole: 1248 x 336, painted block by block for this room alone (nothing in it repeats),
// and the paving under it, 1280 x 32. What it has to say: a fortress wall two men thick, pierced for the city's gate
// (the west portal, the wide engine arch on the east), held by piers, tied with iron, mended once; and along the lower
// half of it, at the height of a great beast's flank and horns, ten years of one animal going round and round.
import { Img, clamp, hash, fbm, F, E, ST, BROWN, DEEP, IRON, at, dk, dkBox, plan, block, lay, run, score, crack, putlog, iron, stud, cut, stoneIds, slabId, mortar, stoneLight, lampStep, RW, RH, FLOOR, TOP } from './_arena_kit.mjs';

// ---------------------------------------------------------------- where things stand (room px)
export const AX = 872;                                                // the capstan's axle: the middle of the gap between the galleries
export const ENGINE = { cx: AX, hw: 124, spring: 180, ring: 15, sill: 240, lo: [816, 928] };   // the engine arch: wide over the galleries, a man's passage under them
export const PORTAL = { cx: 408, hw: 56, spring: 150, ring: 14 };      // the gate's own mouth, seen from its back
export const LAMP = { x: 955, y: 357, light: { a: 13, b: 25, rim: 42, warm: 17, sy: 1.35, jit: 14, seed: 611 } };   // the crew's lantern, set down by the machine's foot, and how its light takes the stones round it (stoneLight)
export const SLOTS = [[279, 24, 66, 226], [564, 24, 70, 226]];         // the shafts the gate's counterweights run in: x, width, head, sill
const PIERS = [[100, 28, 0], [320, 32, 0], [464, 32, 0], [628, 28, 0], [784, 32, 236], [928, 32, 236], [1152, 32, 0]];   // x, width, its head (0: up to the vault)
// the galleries he lays (src/bosses/barbican.js BEAMS), only for the shade they throw on the wall
const BEAMS = [[9, 13, 4], [17, 20, 4], [30, 33, 4], [38, 41, 4], [46, 49, 4], [59, 62, 4], [66, 70, 4], [8, 21, 8], [29, 50, 8], [58, 71, 8]];
export const inEngine = (x, y) => { const { cx, hw, spring, sill, lo } = ENGINE; if (y >= sill) return x >= lo[0] && x < lo[1] ? Math.min(x - lo[0] + 1, lo[1] - x) : 0; const dx = Math.abs(x + 0.5 - cx); return y >= spring ? Math.max(0, hw - dx) : Math.max(0, hw - Math.hypot(dx, y + 0.5 - spring)); };
export const inPortal = (x, y) => { const { cx, hw, spring } = PORTAL, dx = Math.abs(x + 0.5 - cx); return y >= spring ? Math.max(0, hw - dx) : Math.max(0, hw - Math.hypot(dx, y + 0.5 - spring)); };

// the light on the wall, in half steps of the stone: it comes in high from the east and dies toward the vault and the west
function field(x, y) {
  let v = 4;
  const fall = 1.25 - Math.hypot((x - 1080) / 190, (y - 172) / 92), fall2 = 0.9 - Math.hypot((x - 236) / 150, (y - 170) / 80), fall3 = 0.8 - Math.hypot((x - 716) / 90, (y - 190) / 60);
  v += clamp(fall * 1.5, 0, 1) + clamp(fall2 * 1.3, 0, 0.7) + clamp(fall3 * 1.2, 0, 0.5);
  if (y < 240) v -= 0.95; if (y < 92) v -= 0.6; if (y < 60) v -= 0.8; if (y > 344) v -= 0.7;
  v += (fbm(x / 120, y / 70, 5, 2) - 0.5) * 2.1;
  return v;
}
// the arch ring's voussoirs, each its own block: dressed, its step from which way it looks at the light
function voussoirs(img, o) {
  const { cx, hw, spring, ring } = o, n = o.n, sd = o.seed;
  for (let y = spring - hw - ring - 3; y < spring; y++) for (let x = cx - hw - ring - 3; x < cx + hw + ring + 3; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - spring, r = Math.hypot(dx, dy), a = Math.atan2(-dy, dx) / Math.PI * n, k = Math.floor(a), key = Math.abs(k - (n - 1) / 2) < 0.6, out = hw + ring + (key ? 3 : hash(k, sd, 1) < 0.35 ? 1 : 0); if (r < hw || r >= out) continue;
    const f = (a - k) * Math.PI / n * r, w = Math.PI / n * r, lit = (dx * 0.6 - dy * 0.75) / r, lvl = hash(k, sd, 2) < 0.25 ? -1 : hash(k, sd, 2) > 0.8 ? 1 : 0;
    let t = o.b + lvl; if (f < 1) t = 1.6; else if (r > out - 1.4) t = lit > 0.1 ? t + 2 : t; else if (r < hw + 1.3) t = lit > 0.2 ? t - 2 : t + 1; else if (r < hw + 3.4) t -= 1; else if (w - f < 1.2 && lit > 0) t += 1; else if (hash(Math.floor(f / 4), Math.floor(r / 3) + k * 9, sd) < 0.06) t -= 1;
    img.px(x, y, at(ST, t));
  }
  // its shadow on the wall outside it, down the west haunch
  for (let y = spring - hw - ring; y < spring; y++) for (let x = cx - hw - ring - 6; x < cx; x++) { const r = Math.hypot(x + 0.5 - cx, y + 0.5 - spring); if (r >= hw + ring + 1 && r < hw + ring + 5) dk(img, x, y, 1); }
}
// a pier standing out of the wall: long and short blocks, lit down its east arris, its shadow thrown west; a chamfered foot
function pier(img, x, w, head, sd) {
  const y0 = head || TOP; dkBox(img, x - 7, y0 + 6, x, FLOOR, 1); dkBox(img, x - 4, y0 + 4, x, FLOOR, 2);
  let y = y0, r = 0; while (y < 338) { let h = 15 + Math.floor(hash(r, x, sd) * 12); if (338 - y - h < 9) h = 338 - y; const split = hash(r, x, sd + 1) < 0.4 ? Math.round(w * (0.35 + hash(r, x, sd + 2) * 0.3)) : 0, b = Math.round(clamp(field(x + w / 2, y + h / 2), 3, 5.4)) + 1;
    for (const [p, q] of split ? [[0, split], [split, w]] : [[0, w]]) block(img, { x: x + p, y, w: q - p, h, id: r * 2 + (p ? 1 : 0) + x }, ST, b + (hash(r, p + x, sd + 3) < 0.25 ? -1 : 0), { seed: sd, plain: 0.45 }); y += h; r++; }
  for (let j = y0; j < 338; j++) { img.px(x + w - 1, j, at(ST, hash(j >> 3, x, sd) < 0.2 ? 5 : j < 90 ? 6 : 7)); dk(img, x + w - 2, j, hash(j >> 2, x, sd + 4) < 0.5 ? -1 : 0); dk(img, x, j, 1); }
  // the foot: a weathered slope, then a plinth of two great stones
  for (let j = 338; j < FLOOR; j++) { const sp = j < 344 ? Math.round((j - 338) * 0.67) : 4; for (let i = -sp; i < w + sp; i++) { const e = i >= w + sp - 1, l = i === -sp; let t = j < 340 ? 6 : j < 344 ? 5 : j === 344 ? 2 : 4; if (j > 346 && Math.abs(i - Math.round(w * 0.42) - (j >> 4)) < 1) t = 2; if (j > 356) t -= hash(i >> 2, j >> 2, sd) < 0.5 ? 1 : 0; if (e) t = Math.max(t, 6) - (j > 356 ? 1 : 0); if (l) t = 2; img.px(x + i, j, at(ST, t)); } }
  dkBox(img, x - 10, 346, x - 4, FLOOR, 2);
  slabId(img, x - 4, 338, x + w + 4, 344); slabId(img, x - 4, 345, x + Math.round(w * 0.42), FLOOR); slabId(img, x + Math.round(w * 0.42) + 1, 345, x + w + 4, FLOOR); mortar(img, x - 4, 344, x + w + 4, 345);
  if (!head) for (let j = TOP; j < TOP + 22; j++) { const sp = j < TOP + 8 ? 9 : j < TOP + 15 ? 5 : 2; for (let i = -sp; i < w + sp; i++) img.px(x + i, j, at(ST, (j === TOP + 7 || j === TOP + 14 || j === TOP + 21) ? 1 : i >= w + sp - 1 ? 5 : i === -sp ? 2 : j === TOP + 8 || j === TOP + 15 ? 2 : 3)); }
}
// a wall anchor: the round iron plate on the face of a wall that a tie-rod from the far side is keyed through
function anchor(img, cx, cy, r = 8) {
  for (let j = -r; j <= r + 3; j++) for (let i = -r - 3; i <= r; i++) { const h = Math.hypot(i + 2.5, j - 2.5); if (h < r) dk(img, cx + i, cy + j, 2); }
  for (let j = -r; j < r; j++) for (let i = -r; i < r; i++) { const x = i + 0.5, y = j + 0.5, h = Math.hypot(x, y); if (h >= r) continue; const lit = (x * 0.6 - y * 0.78) / (h || 1), rim = h > r - 2; let t = rim ? (lit > 0.35 ? 4 : lit > -0.3 ? 3 : 1) : h > r - 3 ? 1 : 2; img.px(cx + i, cy + j, at(IRON, t)); }
  img.rect(cx - 2, cy - 2, 4, 4, at(IRON, 1)); img.rect(cx - 2, cy - 2, 4, 1, at(IRON, 4)); img.rect(cx + 1, cy - 2, 1, 3, at(IRON, 4)); img.rect(cx - 1, cy, 2, 1, at(IRON, 0));   // the key driven through the rod's eye
  run(img, cx - 3, cy + r, 24, 4, 1, 5); run(img, cx + 1, cy + r, 13, 2, 1, 9);
}

export function wall() {
  const img = stoneIds(new Img(RW, RH)), solid = (x, y) => !inEngine(x, y) && !inPortal(x, y);
  // ---- the masonry: courses of dressed granite over the galleries, great rough blocks under them
  const hs = [18, 14, 17, 20, 15, 13, 18, 16, 21, 14, 17, 15, 19]; lay(img, plan({ x0: 0, x1: RW, y0: 26, rows: hs, min: 22, max: 58, seed: 31, jump: 0.09 }), { seed: 31, least: 2, field, ok: solid, plain: 0.38, brown: 0.02 });
  lay(img, plan({ x0: 0, x1: RW, y0: 243, rows: [22, 27, 24, 28, 26], min: 34, max: 84, seed: 47, jump: 0.07 }), { seed: 47, least: 3, field: (x, y) => field(x, y) - 0.2, ok: solid, plain: 0.6, brown: 0.035 });
  // the set-back between the two: the lower wall is a hand thicker, its weathered shoulder in shade (never a lit edge: it is not a ledge)
  for (let x = 0; x < RW; x++) if (solid(x, 244)) { for (let y = 240; y < 247; y++) dk(img, x, y, y < 243 ? 2 : 1); }

  // ---- the blocked way in the east bay: an older door, its head still in the wall, filled with whatever came to hand
  const D = { cx: 1046, hw: 38, spring: 292, foot: FLOOR }, inD = (x, y) => { const dx = Math.abs(x + 0.5 - D.cx); return y >= D.spring ? D.hw - dx : D.hw * 1.35 - Math.hypot(dx, (y + 0.5 - D.spring) * 1.5 - D.hw * 0.9) - 0.01; };
  const inDoor = (x, y) => { const dx = Math.abs(x + 0.5 - D.cx); return dx < D.hw && (y >= D.spring || (D.spring - y) < 17 * Math.sqrt(1 - (dx / D.hw) ** 2)); };
  lay(img, plan({ x0: D.cx - D.hw, x1: D.cx + D.hw, y0: 274, rows: [11, 9, 12, 10, 13, 9, 11, 10, 12], min: 10, max: 27, seed: 77, jump: 0.12 }), { seed: 77, field: (x, y) => 3.2 + (fbm(x / 30, y / 26, 9, 2) - 0.5) * 2, ok: inDoor, plain: 0.5, brown: 0.3, joint: 1 });
  for (let k = 0; k < 9; k++) { const a0 = Math.PI * (k / 9), a1 = Math.PI * ((k + 1) / 9); for (let y = 262; y < D.spring; y++) for (let x = D.cx - 52; x < D.cx + 52; x++) { const dx = x + 0.5 - D.cx, dy = (D.spring - y - 0.5) * (D.hw / 17), a = Math.atan2(dy, dx); if (a < a0 || a >= a1 || inDoor(x, y)) continue; const dd = Math.hypot(dx / (D.hw + 11), (D.spring - y - 0.5) / 28); if (dd > 1) continue; const e = a - a0 < 0.03 ? 1.5 : dd > 0.95 ? 5.6 : 4 + (hash(k, 3, 8) < 0.4 ? 1 : 0); img.px(x, y, at(ST, e)); } }
  for (let y = 274; y < FLOOR; y++) for (let x = D.cx - D.hw; x < D.cx + D.hw; x++) if (inDoor(x, y)) { if (!inDoor(x, y - 3) || !inDoor(x + 4, y)) dk(img, x, y, 1); if (!inDoor(x - 1, y)) dk(img, x, y, -1); }

  // ---- the engine arch: the deep place the drum turns in; its back wall in the damp dark, lighter toward the floor
  lay(img, plan({ x0: 740, x1: 1004, y0: 50, rows: [16, 19, 15, 18, 21, 16, 19, 17, 22, 20, 18, 21, 19, 22, 24, 26, 25], min: 24, max: 56, seed: 91, jump: 0.05 }), { seed: 91, R: DEEP, field: (x, y) => 2.2 + clamp((y - 150) / 110, 0, 1) * 1.9 + clamp((x - 800) / 260, 0, 0.6) + (fbm(x / 60, y / 40, 3, 2) - 0.5), ok: (x, y) => inEngine(x, y) > 0, plain: 0.85, brown: 0, joint: 0.6 });
  for (let y = 50; y < FLOOR; y++) for (let x = 740; x < 1004; x++) { const d = inEngine(x, y); if (!d) continue; const low = y >= ENGINE.sill, w0 = low ? ENGINE.lo[0] : ENGINE.cx - ENGINE.hw, e0 = low ? ENGINE.lo[1] : ENGINE.cx + ENGINE.hw;
    if (y < ENGINE.spring) { if (d < 9) dk(img, x, y, d < 5 ? 3 : 2); continue; }
    if (x - w0 < 6) img.px(x, y, at(ST, x - w0 < 1 ? 7 : x - w0 < 5 ? (hash(Math.floor((y + 5) / 17), 4, low ? 8 : 9) < 0.4 ? 5 : 4) - (((y + 5) % 17) === 0 ? 2 : 0) : 1));             // the west reveal looks into the light
    else if (e0 - x < (low ? 22 : 16)) dk(img, x, y, e0 - x < (low ? 12 : 9) ? 2 : 1); }                                                                        // the east jamb's shadow lies across the recess
  voussoirs(img, { ...ENGINE, n: 25, b: 5, seed: 6 });
  for (const s of [-1, 1]) for (let y = ENGINE.spring, r = 0; y < ENGINE.sill; r++) { const h = Math.min([19, 22, 21][r % 3], ENGINE.sill - y), w = ENGINE.ring + (r % 2 ? 7 : 0), x = s < 0 ? ENGINE.cx - ENGINE.hw - w : ENGINE.cx + ENGINE.hw; block(img, { x, y, w, h, id: 700 + r + s }, ST, 5, { seed: 6, plain: 0.6 }); y += h; }

  // the drum's shadow in the arch, and the axle's: down and to the west
  for (let y = 120; y < 262; y++) for (let x = 750; x < 960; x++) { const u = (x + 15 - AX) / 101; if (inEngine(x, y) > 0 && Math.abs(u) < 1 && y < 212 + 6 * Math.sqrt(1 - u * u) - (Math.abs(u) > 0.9 ? 6 : 0) && y > 120) dk(img, x, y, 1); }
  dkBox(img, AX - 32, 212, AX - 12, FLOOR, 1, (x, y) => inEngine(x, y) > 0); dkBox(img, AX - 58, 262, AX - 20, FLOOR - 6, 1, (x, y) => inEngine(x, y) > 0);

  // ---- the gate's mouth: cut clean through; what hangs in it is a piece of its own
  for (let y = 80; y < FLOOR; y++) for (let x = 340; x < 476; x++) { const d = inPortal(x, y); if (!d) continue; const w0 = PORTAL.cx - PORTAL.hw, e0 = PORTAL.cx + PORTAL.hw; let t = 1; if (y >= PORTAL.spring && x - w0 < 7) t = x - w0 < 1 ? 7 : x - w0 < 6 ? ((y + 3) % 19 === 0 ? 2 : 4) : 0; else if (y >= PORTAL.spring && e0 - x < 5) t = 2; else if (y < PORTAL.spring && d < 6) t = 2; img.px(x, y, at(ST, t)); }
  voussoirs(img, { ...PORTAL, n: 13, b: 5, seed: 12 });

  // ---- the piers, and the irons keyed through them
  PIERS.forEach(([x, w, head], i) => pier(img, x, w, head, 100 + i * 7));
  for (const [x, y, r] of [[642, 116, 9], [336, 196, 8], [1168, 150, 9], [480, 188, 8], [114, 168, 7]]) anchor(img, x, y, r);
  for (const [x, w] of [[784, 32], [928, 32]]) for (let j = 0; j < 14; j++) { const sp = j < 5 ? 6 : j < 9 ? 3 : 1; for (let i = -sp; i < w + sp; i++) img.px(x + i, 234 + j, at(ST, j === 4 || j === 8 || j === 13 ? 1 : i >= w + sp - 1 ? 6 : i === -sp ? 2 : j === 0 ? 5 : 4)); }   // the caps that carry the galleries' ends

  // ---- the loop in the east bay: the one opening on the night, high up; the light in the room comes in by it
  { const cx = 1224, y0 = 112, y1 = 196; for (let y = y0 - 9; y < y1 + 8; y++) for (let x = cx - 19; x < cx + 19; x++) { const dx = x + 0.5 - cx, top = y0 + 5 - Math.sqrt(Math.max(0, 1 - (dx / 13) ** 2)) * 10, inn = Math.abs(dx) < 13 && y >= top && y < y1, ring = !inn && Math.abs(dx) < 18 && y >= y0 - 8 && y < y1 + 5;
      if (inn) { const e = Math.abs(dx), slit = e < 3.2 && y > y0 + 6 && y < y1 - 7, bar1 = (y - y0) % 23 === 14; if (slit) img.px(x, y, bar1 ? E.iron[1] : y < y0 + 26 ? E.sky[6] : y < y0 + 50 ? E.sky[5] : E.sky[4]); else { let t = dx < 0 ? 6 - (e > 11 ? 1 : 0) : 2 + (e > 9 ? 0 : 0); if (y > y1 - 8) t = dx < 0 ? 7 : 5; if ((y - y0) % 17 === 0 && y < y1 - 8) t -= 2; if (y < top + 4) t = 1; img.px(x, y, at(ST, t)); } }
      else if (ring) { const j = Math.floor((y - y0) / 19), jt = (y - y0 + 190) % 19 === 0; img.px(x, y, at(ST, jt ? 2 : Math.abs(dx) > 17 ? (dx > 0 ? 7 : 2) : y === y0 - 8 ? 7 : 5 - (hash(j, dx > 0 ? 1 : 2, 5) < 0.4 ? 1 : 0))); } } dkBox(img, cx - 23, y0 - 4, cx - 18, y1 + 8, 1); dkBox(img, cx - 18, y1 + 5, cx + 16, y1 + 9, 2); run(img, cx - 6, y1 + 8, 40, 5, 1, 4); run(img, cx + 7, y1 + 8, 24, 3, 1, 8); }

  // ---- the shafts of the two counterweights: slots a man wide in the wall, a great lintel over each, chain-worn on one lip
  for (const [x, w, y0, y1] of SLOTS) {
    dkBox(img, x - 9, y0 + 2, x - 4, y1 + 6, 1);
    for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) { const X = x + i; let t = i < 4 ? (i === 0 ? 6 : 4) - ((y + 7) % 21 === 0 ? 2 : 0) : i > w - 3 ? 1 : y < y0 + 12 ? 0 : 1; if (i > 3 && i <= w - 3 && (y % 23) === 5 && y > y0 + 14) t = 0; img.px(X, y, at(i < 4 ? ST : DEEP, t)); }
    for (let y = y0 + 40; y < y1; y++) if (hash(y >> 2, x, 5) < 0.6) img.px(x + w, y, at(ST, 3));
    block(img, { x: x - 11, y: y0 - 17, w: w + 21, h: 17, id: 900 + x }, ST, 5, { seed: 8, plain: 0.8 });
    block(img, { x: x - 6, y: y1, w: w + 13, h: 8, id: 940 + x }, ST, 4, { seed: 8, plain: 1 });
  }
  // ---- the trough: a low arch in the wall's foot, its stone lip flush with the wall and in shade (never a step), the wet under it
  { const cx = 184, hw = 33, sp = 336, wet = 343, top = (x) => sp - 13 * Math.sqrt(Math.max(0, 1 - ((x + 0.5 - cx) / hw) ** 2)); dkBox(img, cx - hw - 9, 324, cx - hw, FLOOR, 1);
    for (let y = 312; y < FLOOR; y++) for (let x = cx - hw - 9; x < cx + hw + 9; x++) { const dx = Math.abs(x + 0.5 - cx), t0 = top(x), inn = dx < hw && y >= t0, dd = Math.hypot(dx / (hw + 9), Math.max(0, sp - y) / 22), a = Math.atan2(sp - y, x + 0.5 - cx) / Math.PI * 9;
      if (!inn) { if (y < sp && dd < 1) img.px(x, y, at(ST, a % 1 < 0.09 ? 1.6 : dd > 0.93 ? 5 : 4 - (hash(Math.floor(a), 6, 3) < 0.4 ? 1 : 0))); else if (y >= sp && dx < hw + 9) img.px(x, y, at(ST, (y - sp) % 15 === 0 ? 1.6 : x === cx + hw + 8 ? 5 : 3)); continue; }
      const lip = 349 + (dx < 15 ? Math.round(3 * Math.cos(dx / 15 * Math.PI / 2)) : 0);                                    // the lip, worn down in the middle by one throat after another
      if (y < wet) img.px(x, y, at(DEEP, y < t0 + 3 ? 0 : x - cx < -hw + 5 ? 4 : 2));
      else if (y < lip) { const g = hash(x >> 2, y, 9); img.px(x, y, y === wet ? E.sky[g < 0.7 ? 5 : 4] : E.sky[g < 0.24 ? 5 : g < 0.6 ? 4 : 3]); }                                             // the water, with the night off the gate in it
      else { let t = y === lip ? 5.6 : y === lip + 1 ? 5 : 4.4 - (hash((x + y) >> 2, y >> 1, 12) < 0.2 ? 1 : 0); if (Math.abs(x - cx - 15) < 1 && y > lip + 2 && y < 362) t = 2; if (y > 361) t -= 1.4; if (dx > hw - 2) t -= 1; img.px(x, y, at(ST, t)); } }
    run(img, cx - 5, 354, 13, 8, 1, 3); }
  // the ring he was tied to beside it, and what is left of the tether
  { const x = 236, y = 318; dkBox(img, x - 8, y - 1, x + 2, y + 16, 1); iron(img, x - 3, y - 4, 7, 7, 3); for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2, X = Math.round(x + 0.5 + Math.cos(a) * 6.4), Y = Math.round(y + 8 + Math.sin(a) * 6.6); img.px(X, Y, at(IRON, a > Math.PI && a < 6 ? 3 : 4)); img.px(X, Y + 1, at(IRON, 2)); } iron(img, x - 1, y - 1, 3, 4, 4); }

  // ---- the tally: a stroke for every year he walked, four and a bar, the last five never closed. Cut by the men, at a man's reach off the gallery
  { let n = 0; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++, n++) { const x0 = 663 + c * 20 + [0, 2, 1, 3][r], y0 = 181 + r * 13 + (c === 1 ? 1 : 0), m = n === 11 ? 3 : 4; for (let k = 0; k < m; k++) for (let j = 0; j < 9 - (hash(n, k, 4) < 0.3 ? 1 : 0); j++) { const x = x0 + k * 4 + (j > 5 && hash(n, k, 6) < 0.4 ? 1 : 0); img.px(x, y0 + j, at(ST, 1)); img.px(x + 1, y0 + j, at(ST, 7)); } if (m === 4) for (let i = -2; i < 15; i++) { const y = y0 + 7 - Math.round(i * 0.42); img.px(x0 + i, y, at(ST, 1)); img.px(x0 + i, y + 1, at(ST, 7)); } } }

  // ---- the scaffolders' holes, and what the years have done: cracks from where the roof bears, damp from the irons and the arches
  for (const [x, y] of [[150, 96], [258, 104], [540, 176], [610, 92], [700, 98], [1108, 101], [1022, 205], [40, 142]]) putlog(img, x, y);
  crack(img, 616, 60, 1.75, 60, { seed: 4 }); crack(img, 1098, 40, 1.9, 58, { seed: 9 }); crack(img, 262, 44, 1.9, 58, { seed: 13 }); crack(img, 36, 60, 1.5, 50, { seed: 15, w: 1 });
  for (const [x, y, l, w] of [[212, 34, 96, 7], [298, 34, 60, 5], [584, 34, 120, 6], [676, 34, 70, 9], [1070, 34, 60, 6], [1136, 34, 110, 7], [72, 34, 84, 6], [520, 196, 60, 5], [990, 250, 50, 4], [712, 250, 44, 5], [180, 250, 58, 6], [1200, 210, 60, 4]]) run(img, x, y, l, w, 1, x);

  // ---- the beast's own mark on it. At his flank's height the stone is rubbed smooth and dark-shining, its joints filled
  // with grease and hair; over that, what his horns have scored; at the foot, what his feet have thrown up
  const behind = (x) => PIERS.some(([a, w]) => x >= a - 4 && x < a + w + 4) || (x >= 816 && x < 928) || (x >= 352 && x < 464);
  for (let x = 20; x < 1262; x++) { if (behind(x)) continue; const wob = Math.sin(x / 47) * 4 + Math.sin(x / 19 + 2) * 2, a = 300 + wob, b = 332 + wob * 0.6; for (let y = 292; y < 342; y++) { const in1 = y > a && y < b; if (!in1) continue; const c = img.get(x, y), i = ST.indexOf(c), core = y > a + 6 && y < b - 7; if (i < 0) continue; if (core && i !== 4) img.px(x, y, at(ST, 4)); if (core && hash(Math.floor(x / 11), Math.floor(y / 3), 71) < 0.14) dk(img, x, y, 1);
      const sh = Math.round(y - a); if ((sh === 8 || sh === 9) && hash(x >> 4, 3, 72) < 0.72) img.px(x, y, at(ST, sh === 8 ? 6 : 5)); else if (sh === 14 && hash(x >> 4, 5, 73) < 0.4) img.px(x, y, at(ST, 5)); else if (Math.round(b - y) < 7) dk(img, x, y, 1); } }
  for (const [x0, x1, y, sd] of [[24, 92, 288, 1], [38, 96, 293, 2], [134, 226, 284, 3], [176, 300, 291, 4], [204, 262, 296, 5], [500, 596, 286, 6], [536, 622, 292, 7], [560, 612, 281, 8], [662, 758, 283, 9], [690, 780, 289, 10], [708, 752, 295, 11], [964, 1008, 285, 12], [1090, 1148, 283, 13], [1100, 1146, 290, 14], [1188, 1250, 286, 15], [1192, 1238, 294, 16]]) { score(img, x0, x1, y, { seed: sd, deep: 3 }); if (sd % 3 === 0) score(img, x0 + 9, x1 - 12, y + 3, { seed: sd + 40, deep: 2 }); }
  for (let x = 16; x < 1264; x++) { const h = 6 + Math.round(fbm(x / 26, 1, 8, 2) * 17 + (hash(x >> 2, 5, 5) < 0.3 ? 3 : 0)); for (let y = FLOOR - h; y < FLOOR; y++) if (hash(x >> 1, y >> 1, 17) < 0.5 + (y - FLOOR + h) / h * 0.5) dk(img, x, y, 1); }

  // ---- the shade the galleries and the low beams throw, down and to the west
  for (const [x0, x1, up] of BEAMS) { const y = FLOOR - up * 16; dkBox(img, x0 * 16 - 5, y + 6, (x1 + 1) * 16 - 5, y + 13, 1); dkBox(img, x0 * 16 - 9, y + 13, (x1 + 1) * 16 - 9, y + 18, 1, (x, yy) => yy < y + 16 || (x >> 2) & 1); }
  // what hangs in front of it throws its shade down and to the west: the two banners, the haul chain, the yoke
  dkBox(img, 1023, 128, 1032, 193, 2); dkBox(img, 1032, 162, 1060, 186, 1); dkBox(img, 173, 136, 182, 199, 2);
  // and the room closes in at its corners
  dkBox(img, 16, TOP, 1264, 44, 2); dkBox(img, 16, 44, 1264, 54, 1); for (let y = TOP; y < FLOOR; y++) { for (let x = 16; x < 24; x++) dk(img, x, y, 2); for (let x = 1256; x < 1264; x++) dk(img, x, y, 1); }
  F.despeckle(img, {});
  // the lantern by the machine: its light on the stones of the pier, the reveal behind the barrel, and the wall beyond
  for (let y = LAMP.y - 50; y < FLOOR; y++) for (let x = LAMP.x - 50; x < LAMP.x + 50; x++) { const q = stoneLight(img.ids, x, y, LAMP.x, LAMP.y, LAMP.light); if (q) img.px(x, y, lampStep(img.get(x, y), q.k, q.warm)); }
  return Object.assign(cut(img, 16, TOP, RW - 32, FLOOR - TOP), { ids: img.ids });   // (ids: room px, for the candles' light)
}

// ---------------------------------------------------------------- the paving
// Great flags laid on edge over a second course, 1280 x 32. The lip he walks on is the brightest line in the wall's
// colours; under it a hand's breadth of the tread is seen, and in the tread the ring the beast has worn round the
// capstan: two troughs, one for each side of him, coming together where the path turns.
// a small flame on the paving is only seen on its worn lip, in broken runs, in the stone's own cold: never a warm patch on
// the floor, which is what his burning leaves there
export const glintAt = (x, y, cx) => { const d = Math.abs(x + 0.5 - cx), v = hash(Math.floor((x + 3) / 7), 5, 612); return y === 0 ? d < 9 ? v < 0.86 : d < 25 && v < 0.62 - d * 0.012 : y === 1 && d < 13 && v < 0.5; };
const glint = (img, cx, y0) => { for (let y = 0; y < 2; y++) for (let x = Math.floor(cx) - 26; x < cx + 26; x++) if (glintAt(x, y, cx)) img.px(x, y0 + y, lampStep(img.get(x, y0 + y), 1, 0)); };
export function floor() {
  const W = RW, H = 32, img = new Img(W, H), R0 = 206, slabs = []; let x = 0, n = 0; while (x < W) { let w = 44 + Math.floor(hash(n, 2, 61) * 58); if (W - x - w < 30) w = W - x; slabs.push([x, w, n++]); x += w; }
  const under = []; x = -18; n = 0; while (x < W) { const w = 58 + Math.floor(hash(n, 5, 67) * 66); under.push([x, w, n++]); x += w; }
  const near = (X) => clamp(1.3 - Math.abs(X - AX) / 330, 0, 1);                                   // how much of his weight has gone over it
  for (const [a, w, k] of under) for (let y = 21; y < H; y++) for (let i = 0; i < w; i++) { const X = a + i; if (X < 0) continue; const lvl = hash(k, 1, 68) < 0.3 ? -1 : 0; let t = 4 + lvl - (y > 26 ? 1 : 0); if (i === 0) t = 1; else if (y === 21) t = 1; else if (y === 22) t = hash(X >> 3, k, 5) < 0.45 ? 5 : 4; else if (i === w - 1) t += 1; if (y === 29 && hash(X >> 2, k, 9) < 0.3) t -= 1; img.px(X, y, at(ST, t)); }
  for (const [a, w, k] of slabs) {
    const lvl = hash(k, 1, 62) < 0.28 ? -1 : hash(k, 1, 62) > 0.8 ? 1 : 0, c0 = 1 + Math.floor(hash(k, 3, 62) * 3), c1 = 1 + Math.floor(hash(k, 4, 62) * 3), foot = 20 + (hash(k, 6, 62) < 0.3 ? 1 : 0);
    for (let y = 0; y < Math.min(H, foot + 1); y++) for (let i = 0; i < w; i++) { const X = a + i, wear = near(X); let t;
      if (y === 0) t = hash(X >> 3, k, 63) < 0.24 ? 9 : 10; else if (y === 1) t = 8;                 // the lip
      else if (y < 8) t = 7 - (hash(X >> 3, y >> 1, 64 + k) < 0.2 ? 1 : 0) - (y === 2 ? 1 : 0);   // the tread, seen along
      else if (y === 8) t = 9 - (hash(X >> 2, k, 65) < 0.3 + wear * 0.4 ? 2 : 0);                     // the nosing's lower arris, bruised where he has trodden
      else { t = 6 + lvl - (y > 14 ? 1 : 0); if (hash(Math.floor((X + y * 2) / 5), y >> 1, 66 + k) < 0.09) t -= 1; if (y === foot - 1) t -= 1; if (i === w - 2 && y > 9 && y < 17) t += 1; }
      if (i === 0) t = y < 2 ? 7 : y < 8 ? Math.min(t, 5) : 2; if (y === foot) t = 1;
      if (y >= 8 && (i - 1 + (y - 8) < c0 || w - 1 - i + (y - 8) < c1)) t = 2;
      img.px(X, y, at(ST, t)); }
    // a flag in some has broken under him: a jagged line down its face, and a flake gone from its nosing
    if (hash(k, 8, 62) < 0.3 + near(a + w / 2) * 0.3) { let cx2 = a + Math.floor(w * (0.3 + hash(k, 9, 62) * 0.4)); for (let y = 8; y < foot; y++) { if (y % 3 === 0) cx2 += hash(k, y, 70) < 0.5 ? -1 : 1; img.px(cx2, y, at(ST, 1)); if (y > 8) img.px(cx2 - 1, y, at(ST, 7)); } const f = 5 + Math.floor(hash(k, 10, 62) * 7); for (let j = 0; j < 4; j++) for (let i = j; i < f - j; i++) img.px(cx2 + i, 8 + j, at(ST, j === 3 || i === f - j - 1 ? 7 : 3)); }
    // and an iron cramp run in with lead ties it to its neighbour, here and there
    if (hash(k, 11, 62) < 0.34) { for (let i = -7; i < 8; i++) { img.px(a + i, 12, at(IRON, 4)); img.px(a + i, 13, at(IRON, 2)); } for (const s of [-8, 6]) { img.rect(a + s, 11, 3, 5, at(IRON, 2)); img.rect(a + s, 11, 3, 1, at(IRON, 4)); img.rect(a + s, 15, 3, 1, at(IRON, 0)); } }
  }
  // his ring. Between its two turns the flags are paler, rubbed smooth and dished: each one's lip sinks toward its middle,
  // and the polished tread shows over it. Where he turns, and once where he always set his weight, a hoof has gone in deep.
  const src = Img.from(img), sag = (X) => { const s2 = slabs.find(([a, w]) => X >= a && X < a + w), e = 1 - Math.min(1, Math.max(0, (Math.abs(X - AX) - (R0 - 40)) / 44)); return s2 ? Math.round(Math.sin(Math.PI * (X + 0.5 - s2[0]) / s2[1]) * 2.6 * e) : 0; };
  for (let X = AX - R0; X < AX + R0; X++) { const g = sag(X), e = Math.abs(X - AX) > R0 - 26 ? 0 : 1; for (let y = 19; y >= 0; y--) { const c = src.get(X, Math.max(0, y - (y < 12 ? g : 0))), i = ST.indexOf(c); if (i < 0) { img.px(X, y, c); continue; } let t = i; if (y < g) t = y === 0 ? 7 : 8; else if (y < 8 + g && y > 1 + g) t = Math.max(i, 7 + e) - (i < 4 ? 3 : 0); else if (y < 17 && e && i >= 5 && i < 8) t = i + 1; img.px(X, y, at(ST, t)); } }
  for (const [c, w, d] of [[690, 27, 6], [1052, 27, 6], [1024, 20, 4]]) for (let i = 0; i < w; i++) { const X = c - (w >> 1) + i, u = (i + 0.5) / w * 2 - 1, depth = Math.max(1, Math.round(d * Math.pow(1 - u * u, 0.42) - (Math.abs(u) < 0.12 ? 1.6 : 0))); for (let y = 0; y <= depth + 1; y++) img.px(X, y, at(ST, y > depth ? (u > -0.4 ? 9 : 8) : y === 0 ? 7 : y === 1 ? 2 : u > 0.45 ? 5 : y >= depth - 1 ? 5 : 3)); }
  F.despeckle(img, {});
  glint(img, LAMP.x, 0); return img;
}
