// Bone Yards parallax, part D (roster in _parallax_a.mjs): the eight silhouettes. Each is a wrapping mask in three depth values (2 far, 1 middle, 3 near) with a cold
// moon rim on tops and right edges, the sky left transparent, the foot opaque. They carry the yards' own landmarks in outline (the pyre stacks with their corbelled caps,
// the chapel's west gable and bell-cote, the yews, the Watch's crook lanterns), and Castle Velscour only once, in the far castle strip, drawn from the city's one emblem.
import * as P from './_parallax_kit.mjs';
import { farCastle } from '../env.mjs';
const { K, W, silStrip, slit, pn, hash, at, Dp, St, Lm, Wd, As, Fl } = P;

// ---- outline builders (masks only) -----------------------------------------------------------------------------------------------------------------------------------
// an English yew in outline: a short fluted bole and a broad dome built of layered tiers of sprays, the lowest tier sweeping out widest
function yewPads(S, cx, yb, w, h, v, sd) { const tb = Math.round(h * 0.26), lean = (hash(cx, 5, sd) - 0.5) * w * 0.2;
  S.rect(cx - w * 0.06, yb - tb - 6, cx + w * 0.06, yb, v); for (let j = 0; j < 5; j++) S.rect(cx - w * 0.06 - (5 - j), yb - j - 1, cx + w * 0.06 + (5 - j), yb - j, v); // the bole, its flare
  S.seg(cx, yb - tb * 0.55, cx - w * 0.2, yb - tb - 6, 3, v); S.seg(cx, yb - tb * 0.45, cx + w * 0.22, yb - tb - 3, 3, v); // the low forks
  const tiers = h > 100 ? 5 : 4; for (let t = 0; t < tiers; t++) { const q = t / (tiers - 1), ty = yb - tb - (h - tb) * (0.1 + q * 0.68), tw = w * (0.52 - q * 0.32), ox = cx + lean * q, n = 4 + Math.round((1 - q) * 4);
    for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1, rx = 6 + hash(i, t, sd) * 7 + (1 - q) * 5, x = ox + u * tw + (hash(i, t + 3, sd) - 0.5) * 8, y = ty - (1 - u * u) * 7 + (hash(i, t + 9, sd) - 0.5) * 6;
      S.ell(x, y, rx, rx * 0.5, v); for (let d = 0; d < 3; d++) { const dx = x + (hash(i, d, sd + t) - 0.5) * rx * 1.4; S.rect(dx, y + rx * 0.4, dx + 2, y + rx * 0.4 + 2 + d, v); } } } // flat sprays in tiers, needle tufts under each
  S.ell(cx + lean, yb - h + w * 0.1, w * 0.13, w * 0.08, v); }
// an Irish yew: a tall upright column of sprays, lumpy at the edge with spray tips standing out, a rounded crown
// a YEW in outline: a dense dome of a few big lobes on a short bole, its edge broken into clumps of 2..3 px (the outline evaluated on a jittered 3 x 2 grid), no drips
function yewDome(S, cx, yb, w, h, v, sd) { const tb = Math.round(h * 0.16), ch = h - tb, by = yb - tb, L = [], n = 3 + Math.floor(hash(cx, 1, sd) * 3);
  S.rect(cx - w * 0.06, by - 4, cx + w * 0.06, yb, v); for (let j = 0; j < 4; j++) S.rect(cx - w * 0.06 - (4 - j), yb - j - 1, cx + w * 0.06 + (4 - j), yb - j, v);
  for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1; L.push([cx + u * w * 0.28 + (hash(i, 2, sd) - 0.5) * 10, by - ch * (0.36 + (1 - u * u) * 0.24 + hash(i, 3, sd) * 0.08), w * (0.22 + hash(i, 4, sd) * 0.08), ch * (0.34 + hash(i, 5, sd) * 0.1)]); }
  const inside = (x, y) => { if (y > by + 1) return false; const bu = (x - cx) / (w * 0.48), bv = (by + 1 - y) / (ch * 0.62); if (bu * bu + bv * bv < 1) return true; return L.some(([lx, ly, rx, ry]) => ((x - lx) / rx) ** 2 + ((y - ly) / ry) ** 2 < 1); };
  for (let y = yb - h - 4; y <= by + 1; y++) for (let x = Math.floor(cx - w / 2 - 6); x < cx + w / 2 + 6; x++) { const gy = Math.floor(y / 2), gx = Math.floor((x + (gy & 1) * 1.5) / 3), jx = gx * 3 + 1.5 + (hash(gx, gy, sd) - 0.5) * 4, jy = gy * 2 + 1 + (hash(gx, gy, sd + 1) - 0.5) * 3.5; if (inside(jx, jy)) S.set(x, y, v); } }
// an IRISH YEW in outline: an upright column, not quite straight (it leans and bellies), its edge in clumps of irregular height, a blunt crown
function yewColumn(S, cx, yb, w, h, v, sd) { const lean = (hash(cx, 6, sd) - 0.5) * 6; let y = yb - h, eL = 0, eR = 0;
  while (y < yb) { const blk = 2 + Math.floor(hash(y, 1, sd) * 4); eL = Math.round((hash(y, 2, sd) - 0.5) * 6); eR = Math.round((hash(y, 3, sd) - 0.5) * 6);
    for (let yy = y; yy < Math.min(yb, y + blk); yy++) { const q = (yb - yy) / h, prof = q < 0.07 ? 0.22 : q < 0.14 ? 0.22 + (q - 0.07) * 10 : q < 0.7 ? 0.9 + Math.sin(q * 7 + sd) * 0.08 : Math.sqrt(Math.max(0, 1 - ((q - 0.7) / 0.3) ** 2)), c = cx + lean * q;
      if (prof <= 0) continue; S.rect(c - w / 2 * prof - (q > 0.14 ? eL : 0), yy, c + w / 2 * prof + (q > 0.14 ? eR : 0), yy + 1, v); } y += blk; } }
// a bare English elm: a tall bole that runs on up as a leader, limbs leaving it at different heights left and right and climbing, so the crown is taller than wide and
// lobed, not a fan; fine twigs ending in 2 px clusters; rooks' nests sat in the first forks of the limbs, where there is sky round them
function elm(S, cx, yb, h, v, sd, nests = 2) { const tw = Math.max(3, Math.round(h * 0.045)), fy = yb - h * 0.3, forks = [];
  const br = (x0, y0, a, len, w, d) => { const x1 = x0 + Math.cos(a) * len, y1 = y0 - Math.sin(a) * len; S.seg(x0, y0, x1, y1, Math.max(2, Math.round(w)), v); if (d === 0 || len < 5) { S.rect(x1 - 1, y1 - 1, x1 + 1, y1 + 1, v); if (hash(Math.round(x1), Math.round(y1), sd) > 0.6) S.rect(x1 - 2, y1 - 3, x1, y1 - 1, v); return; } // twig ends in 2 px clusters
    if (d === 3) forks.push([x1, y1]); const n = 2 + (d < 3 && hash(Math.round(x1), Math.round(y1), sd) > 0.6 ? 1 : 0); for (let i = 0; i < n; i++) { const da = (i - (n - 1) / 2) * (0.3 + hash(i, d, sd) * 0.18) + (hash(Math.round(x1), i, sd) - 0.5) * 0.24 + 0.05, pull = (Math.PI / 2 - a) * 0.22; // limbs keep climbing; the wind from the right combs the crown a little to the left
      br(x1, y1, a + da + pull, len * (0.7 + hash(i, Math.round(x1), sd) * 0.14), w * 0.66, d - 1); } };
  const lt = yb - h * 0.5, lx = cx + (hash(cx, 2, sd) - 0.5) * 6; S.rect(cx - tw / 2, fy, cx + tw / 2, yb, v); S.seg(cx, fy + 2, lx, lt, Math.max(2, Math.round(tw * 0.75)), v); for (let j = 0; j < 6; j++) S.rect(cx - tw / 2 - (6 - j) * 0.6, yb - j - 1, cx + tw / 2 + (6 - j) * 0.6, yb - j, v); // the bole, its leader, the root flare
  br(lx, lt, Math.PI / 2 + (hash(cx, 3, sd) - 0.5) * 0.2, h * 0.16, tw * 0.55, 4);
  const m = 3 + (hash(cx, 1, sd) > 0.5 ? 1 : 0), s0 = hash(cx, 4, sd) > 0.5 ? 1 : -1; for (let i = 0; i < m; i++) { const t = i / (m - 1), sg = i % 2 ? -s0 : s0, y0 = fy + 2 - (fy - lt) * t * 0.85, x0 = cx + (lx - cx) * t * 0.85;
    br(x0, y0, Math.PI / 2 - sg * (0.72 - t * 0.3 + (hash(i, 5, sd) - 0.5) * 0.14), h * (0.27 - t * 0.07) * (0.9 + hash(i, 6, sd) * 0.2), tw * (0.7 - t * 0.15), 3); }
  forks.sort((a, b) => a[1] - b[1]); const used = []; for (const [nx, ny] of forks) { if (used.length >= nests) break; if (used.some(([ux, uy]) => Math.abs(ux - nx) < 20 && Math.abs(uy - ny) < 14)) continue; used.push([nx, ny]); // a rook's nest: a dark wad of sticks in the fork, sticks bristling from its rim
    S.ell(nx, ny - 1, 5.5, 3.6, v); S.rect(nx - 6, ny - 2, nx + 6, ny + 1, v); S.rect(nx - 3, ny + 1, nx + 3, ny + 3, v); S.seg(nx - 6, ny - 5, nx - 2, ny - 2, 2, v); S.seg(nx + 6, ny - 6, nx + 2, ny - 2, 2, v); S.seg(nx - 1, ny - 7, nx, ny - 3, 2, v); } }
// a pyre-house stack in outline: the square shaft, its freestone band, the corbelled cap (two courses out, one back)
function stackSil(S, cx, yb, w, h, v) { const x0 = cx - w / 2, x1 = cx + w / 2, top = yb - h; S.rect(x0, top, x1, yb, v); S.rect(x0 - 2, top - 3, x1 + 2, top, v); // the short stack and its cap course
  const lw = w + 4, ly = top - 3 - 14; S.rect(cx - lw / 2, ly, cx - lw / 2 + 3, top - 3, v); S.rect(cx + lw / 2 - 3, ly, cx + lw / 2, top - 3, v); for (let y = ly; y < top - 3; y += 4) S.rect(cx - lw / 2, y + 2, cx + lw / 2, y + 4, v); // the lantern: posts and louvre boards, sky between
  S.rect(cx - lw / 2 - 2, ly - 2, cx + lw / 2 + 2, ly, v); S.poly([[cx - lw / 2 - 3, ly - 2], [cx, ly - 2 - Math.round(lw * 0.42)], [cx + lw / 2 + 3, ly - 2]], v); S.rect(cx - 1, ly - 2 - Math.round(lw * 0.42) - 5, cx + 1, ly - 2 - Math.round(lw * 0.42), v); return ly - 2 - Math.round(lw * 0.42); }
// a flat gable end (one triangle), optionally with kneelers and a finial cross
function gableSil(S, x0, x1, yb, h, v, o = {}) { const cx = (x0 + x1) / 2; S.poly([[x0, yb], [cx, yb - h], [x1, yb]], v); if (o.kneel) { S.rect(x0 - 2, yb - 5, x0 + 4, yb, v); S.rect(x1 - 4, yb - 5, x1 + 2, yb, v); }
  if (o.cross) { S.rect(cx - 1, yb - h - 12, cx + 2, yb - h + 1, v); S.rect(cx - 4, yb - h - 9, cx + 5, yb - h - 6, v); } }
// the mortuary chapel's west end in outline (the bgobj's design): nave roof, the west gable with its bell-cote (bell in its arch), the porch gable, a buttress
function chapelSil(S, x0, yb, v, o = {}) { const nw = o.nw ?? 120, nh = o.nh ?? 60, rr = o.rr ?? 24; S.rect(x0, yb - nh, x0 + nw, yb, v); S.poly([[x0 - 3, yb - nh], [x0 + 6, yb - nh - rr], [x0 + nw - 6, yb - nh - rr], [x0 + nw + 3, yb - nh]], v);
  const bx = x0 + 6; S.rect(bx - 9, yb - nh - rr - 22, bx + 9, yb - nh - rr + 2, v); gableSil(S, bx - 11, bx + 11, yb - nh - rr - 21, 9, v, { cross: true }); for (let y = yb - nh - rr - 17; y < yb - nh - rr - 5; y++) for (let x = bx - 4; x < bx + 4; x++) { const dx = x + 0.5 - bx; if (y > yb - nh - rr - 13 || dx * dx + (y - (yb - nh - rr - 13)) ** 2 < 17) S.set(x, y, 0); }
  S.ell(bx, yb - nh - rr - 9, 3, 3.5, v); S.rect(bx - 4, yb - nh - rr - 7, bx + 4, yb - nh - rr - 5, v); // the bell in its open arch
  const px = x0 + nw * 0.45; S.rect(px - 16, yb - 40, px + 16, yb, v); gableSil(S, px - 19, px + 19, yb - 40, 16, v, { kneel: true, cross: true });
  for (const bt of [x0 + nw * 0.72, x0 + nw - 4]) { S.rect(bt - 4, yb - nh + 8, bt + 4, yb, v); S.poly([[bt - 4, yb - nh + 8], [bt, yb - nh + 2], [bt + 4, yb - nh + 8]], v); }
  return { bx, top: yb - nh - rr - 21 }; }
const ground = (S, v, base, amp, sd, sc = 96) => S.ridge(base, amp, v, sd, sc);

// 15: great yews and Irish yews against the sky, a far line of yews on the rise, graves at their feet
export const silYews = silStrip(224, (S, T, H) => {
  ground(S, 2, H - 44, 10, 3); for (let k = 0; k < 9; k++) { const x = k * 57 + hash(k, 1, 3) * 20; if (k % 3 === 1) yewColumn(S, x, H - 46, 14, 50 + hash(k, 2, 3) * 20, 2, k); else yewDome(S, x, H - 46, 54 + hash(k, 3, 3) * 20, 40 + hash(k, 4, 3) * 16, 2, k); }
  ground(S, 1, H - 24, 6, 5); yewDome(S, 70, H - 24, 150, 132, 1, 11); yewColumn(S, 186, H - 24, 28, 168, 1, 12); yewColumn(S, 222, H - 24, 24, 128, 1, 13); yewDome(S, 338, H - 24, 132, 116, 1, 14); yewColumn(S, 448, H - 24, 30, 172, 1, 15);
  ground(S, 3, H - 10, 3, 7); for (let x = 6; x < W; x += 22 + Math.floor(hash(x, 1, 9) * 18)) { const k = hash(x, 2, 9); if (k < 0.45) S.stone(x, H - 10, 8, 12 + k * 10, 3, Math.round((hash(x, 3, 9) - 0.5) * 3), k < 0.2 ? 'gothic' : 'round'); else if (k < 0.75) S.cross(x, H - 10, 16 + k * 6, 3, Math.round((hash(x, 4, 9) - 0.5) * 3)); else S.board(x, H - 10, 16, 10, 3); }
}, { base: Dp[2], base2: St[2] });

// 16: the Ashwardens' pyre houses with their short stacks and lantern ventilators, the smoke leaning LEFT on the one wind from the right, pale ash against the night
// 16: the Ashwardens' three pyre stacks over the yard roofs, their smoke leaning away on the wind, pale ash against the night
export const silPyreSmoke = silStrip(256, (S, T, H) => { const mouths = [];
  ground(S, 2, H - 52, 6, 21); for (let x = 0; x < W; x += 64) { const w = 40 + hash(x, 1, 2) * 20, h = 16 + hash(x, 2, 2) * 12; S.rect(x, H - 60 - h, x + w, H - 40, 2); if (hash(x, 3, 2) > 0.5) gableSil(S, x + w - 30, x + w, H - 60 - h, 14, 2); }
  ground(S, 1, H - 34, 4, 23); for (const [x, w, cxs, sh] of [[20, 150, 146, 34], [236, 120, 330, 28], [388, 140, 404, 40]]) { const yE = H - 34 - 54; S.rect(x, yE, x + w, H - 20, 1); S.rect(x - 4, yE - 18, x + w + 4, yE, 1); // the low pyre house, its slate band
      mouths.push([cxs, stackSil(S, cxs, yE - 16, 20, sh, 1)]); }
  ground(S, 3, H - 12, 3, 25); for (const [x, w] of [[0, 90], [90, 120], [210, 70], [280, 130], [410, 102]]) { S.rect(x + w - 10, H - 34, x + w, H, 3); gableSil(S, x + w - 12, x + w + 2, H - 34, 6, 3); S.rect(x, H - 24, x + w, H, 3); }
  return (T2) => { for (const [cx, my] of mouths) K.smoke(T2, cx, my + 2, 120, { drift: -1, r0: 4, r1: 17, seed: cx, b: 1.8 }); };
}, { base: Dp[2], base2: St[2] });

// 17: a ridge of crooked grave boards, leaning stones and iron crosses, a dead thorn bent by the wind, the far rows faint behind
export const silHeadboards = silStrip(192, (S, T, H) => {
  ground(S, 2, H - 52, 8, 31); for (let x = 3; x < W; x += 14 + Math.floor(hash(x, 1, 31) * 12)) { const yb = H - 52 - Math.round(8 * pn(x, 96, 31)) + 2, k = hash(x, 2, 31); if (k < 0.5) S.cross(x, yb, 12 + k * 8, 2, Math.round((k - 0.25) * 6)); else S.stone(x, yb, 6, 10 + k * 6, 2, 0, 'round'); }
  ground(S, 1, H - 30, 7, 33); const gy = (x) => H - 30 - Math.round(7 * pn(x, 96, 33)) + 3;
  for (let x = 8; x < W; x += 26 + Math.floor(hash(x, 1, 33) * 22)) { if (x > 268 && x < 330) continue; const yb = gy(x), k = hash(x, 2, 33);
    if (k < 0.4) S.board(x, yb, 26 + Math.round(k * 24), 20 + Math.round(k * 12), 1); else if (k < 0.7) S.stone(x + 7, yb, 13, 26 + k * 14, 1, Math.round((hash(x, 3, 33) - 0.5) * 8), k < 0.55 ? 'gothic' : 'round'); else S.cross(x + 5, yb, 30 + k * 14, 1, Math.round((hash(x, 4, 33) - 0.5) * 8)); }
  // the dead thorn at 300: a bole leaning from the wind, crooked limbs all streaming one way, their twigs combed back
  const tx = 300, ty = gy(300); S.seg(tx, ty, tx - 3, ty - 20, 6, 1); S.seg(tx - 3, ty - 20, tx - 10, ty - 44, 4, 1);
  for (const [a, l, w] of [[2.25, 46, 3], [2.7, 36, 2], [1.85, 40, 3], [3.0, 30, 2], [1.45, 28, 2], [2.0, 22, 2]]) { const bx = tx - 10, by = ty - 44 + (l < 30 ? 14 : 0), x1 = bx + Math.cos(a) * l, y1 = by - Math.sin(a) * l * 0.75; S.seg(bx, by, x1, y1, w, 1);
    for (let i = 1; i <= 3; i++) { const mx = bx + (x1 - bx) * i / 3, my = by + (y1 - by) * i / 3; S.seg(mx, my, mx - 9 - i * 2, my - 4 + (hash(l, i, 5) - 0.5) * 8, 1, 1); } }
  ground(S, 3, H - 8, 3, 35);
}, { base: Dp[2], base2: St[2] });

// 18: a far grave row at night with the Watch's crook lanterns strung along it (dim, warm), a watch lodge with a lit slit, the near bank dark
function crook(S, x, yb, v, lights) { S.rect(x, yb - 46, x + 2, yb, v); S.rect(x - 2, yb - 3, x + 4, yb, v); S.seg(x + 1, yb - 46, x + 5, yb - 48, 2, v); S.seg(x + 5, yb - 48, x + 8, yb - 46, 1, v); S.rect(x + 7, yb - 45, x + 9, yb - 42, v); // the post, its crook, the hook
  S.rect(x + 5, yb - 42, x + 12, yb - 40, v); S.rect(x + 6, yb - 40, x + 11, yb - 33, v); S.rect(x + 5, yb - 33, x + 12, yb - 32, v); lights.push([x + 7, yb - 39]); }
export const silLanterns = silStrip(192, (S, T, H) => { const L = [];
  ground(S, 2, H - 48, 6, 41); for (let x = 4; x < W; x += 12 + Math.floor(hash(x, 1, 41) * 10)) { const yb = H - 48 - Math.round(6 * pn(x, 96, 41)) + 2; if (hash(x, 2, 41) < 0.5) S.stone(x, yb, 5, 8 + hash(x, 3, 41) * 5, 2); else S.cross(x, yb, 10 + hash(x, 3, 41) * 5, 2); }
  ground(S, 1, H - 28, 4, 43); for (const x of [40, 150, 262, 470]) crook(S, x, H - 28 - Math.round(4 * pn(x, 96, 43)) + 1, 1, L);
  const lx = 330, lb = H - 28 - Math.round(4 * pn(330, 96, 43)) + 1; S.rect(lx, lb - 46, lx + 56, lb, 1); S.poly([[lx - 4, lb - 46], [lx + 60, lb - 46], [lx + 60, lb - 54], [lx - 4, lb - 62]], 1); S.rect(lx + 40, lb - 72, lx + 48, lb - 54, 1); S.rect(lx + 39, lb - 74, lx + 49, lb - 71, 1); // the watch lodge: a pent roof, its stack
  slit(S, lx + 12, lb - 34, 3, 8); slit(S, lx + 34, lb - 34, 3, 8); for (let x = 70; x < 140; x += 7) { const yb = H - 28 - Math.round(4 * pn(x, 96, 43)) + 1; S.board(x, yb, 6, 8 + (x % 3) * 2, 1); }
  for (let x = 180; x < 250; x += 11) { const yb = H - 28 - Math.round(4 * pn(x, 96, 43)) + 1; S.stone(x, yb, 7, 12 + (x % 4) * 2, 1, (x % 3) - 1); }
  ground(S, 3, H - 10, 3, 45);
  return (T2) => { for (const [x, y] of L) { T2.rect(x, y, 3, 5, Wd[3]); T2.rect(x, y + 3, 3, 2, Wd[2]); T2.px(x + 1, y + 1, Wd[4]); } };
}, { base: Dp[2], base2: St[2] });

// 19: CASTLE VELSCOUR far over the yards, the city's one emblem (env.mjs, its own haze tones, the Bell Tower's bell in its belfry); the chapel's west gable and bell-cote
// and the yews dark on the rise before it, the near graves
export const silCastle = silStrip(256, (S, T, H) => { const fc = farCastle(280, 160); T.blit(fc, 116, -8); // the city's one emblem, its spire the strip's top point, cut where its own rock begins
  const crag = new Array(W); { let y = 150; for (const [sx, dir] of [[262 - 116, -1], [262 + 116, 1]]) { let x = sx, yy = 150, k = 0; while (x >= 0 && x < W) { const run = 6 + Math.floor(hash(k, 1, 59 + dir) * 12), drop = 6 + Math.floor(hash(k, 2, 59 + dir) * 12); for (let i = 0; i < run && x >= 0 && x < W; i++, x += dir) crag[x] = yy + Math.round(i * drop / run * (hash(k, 3, 59 + dir) > 0.5 ? 1 : 0.35)) + (hash(x, 4, 59) > 0.75 ? 1 : 0); yy += drop; k++; } }
    for (let x = 0; x < W; x++) if (crag[x] === undefined) crag[x] = 150 + Math.round(pn(x, 16, 58) * 3); }
  for (let x = 0; x < W; x++) for (let y = Math.min(crag[x], H - 40); y < H; y++) S.set(x, y, 2); // the dark crag under it
  ground(S, 1, H - 26, 3, 51); for (const [x, w, h, col] of [[40, 40, 30, 0], [78, 12, 36, 1], [190, 44, 32, 0], [236, 10, 34, 1], [330, 38, 28, 0], [372, 12, 36, 1], [452, 46, 34, 0], [500, 10, 30, 1]]) { if (col) yewColumn(S, x, H - 26, w, h, 1, x); else yewDome(S, x, H - 26, w, h, 1, x); }
  for (let x = 100; x < 180; x++) S.set(x, H - 27, 1), S.set(x, H - 28, 1); S.rect(110, H - 36, 118, H - 26, 1); S.rect(160, H - 36, 168, H - 26, 1); // the churchyard wall and its gate piers
  ground(S, 3, H - 12, 3, 57); for (let x = 10; x < W; x += 26 + Math.floor(hash(x, 1, 57) * 20)) { if (hash(x, 2, 57) < 0.5) S.cross(x, H - 12, 12 + hash(x, 3, 57) * 5, 3); else S.stone(x, H - 12, 7, 10, 3); }
}, { base: Dp[2], base2: St[2] });

// 20: a ruined chapel: its west gable still standing with the empty Y-traceried window (two lights, the mullion forking into the head), a stump of arcade, the side
// walls broken down in steps, a yew grown up in the nave; rubble on the near bank
export const silRuinedGable = silStrip(240, (S, T, H) => {
  ground(S, 2, H - 48, 8, 61); for (let x = 6; x < W; x += 30 + Math.floor(hash(x, 1, 61) * 24)) { const yb = H - 48 - Math.round(8 * pn(x, 96, 61)) + 2; S.cross(x, yb, 10 + hash(x, 2, 61) * 6, 2); }
  ground(S, 1, H - 26, 4, 63); const yb = H - 24, gx = 170, gw = 104, gh = 120, ga = 54; const snap = S.m.slice();
  yewPads(S, 300, yb, 120, 132, 1, 64); // the yew in the nave, behind the broken walls
  S.rect(gx, yb - gh, gx + gw, yb, 1); S.poly([[gx - 3, yb - gh], [gx + gw / 2, yb - gh - ga], [gx + gw + 3, yb - gh]], 1); // the west gable
  for (let x = gx + gw / 2 + 6; x < gx + gw + 4; x++) { const cut = yb - gh - ga + (x - gx - gw / 2) * ga / (gw / 2); const brk = Math.min(cut + 30, yb - gh + 4) - Math.round(pn(x * 3, 24, 65) * 18); for (let y = yb - gh - ga - 4; y < brk; y++) S.set(x, y, snap[(y * W + ((x % W) + W) % W)] || 0); } // its right shoulder broken away
  S.rect(gx - 8, yb - 70, gx, yb, 1); S.poly([[gx - 8, yb - 70], [gx - 4, yb - 76], [gx, yb - 70]], 1); S.rect(gx + gw, yb - 56, gx + gw + 8, yb, 1); // the angle buttresses
  // the window: a pointed opening 48 x 92, its mullion forking into a Y at the head (two pointed lights under a plain spandrel); sky shows through
  const wx = gx + gw / 2, wy = yb - 104, ww = 48, wh = 92, tf = K.archTop('pointed', wx, ww / 2, wy + 34, { k: 0.82 });
  for (let y = wy; y < wy + wh; y++) for (let x = wx - ww / 2; x < wx + ww / 2; x++) { if (y < tf(x)) continue; const dx = x + 0.5 - wx, yy = y - (wy + 34), mul = y > wy + 30 ? Math.abs(dx) < 1.6 : Math.abs(Math.abs(dx) - (wy + 30 - y) * 0.55) < 1.4;
    if (!mul) S.set(x, y, snap[(y * W + ((Math.floor(x) % W) + W) % W)] || 0); }
  S.rect(wx - ww / 2 - 2, wy + wh, wx + ww / 2 + 2, wy + wh + 3, 1);
  // the side walls stepping down eastward, and two piers of the arcade with the springing of an arch
  for (let x = gx + gw + 8; x < gx + gw + 150; x++) { const t = (x - gx - gw - 8) / 142, h = Math.max(10, Math.round(70 * (1 - t) - pn(x * 2, 32, 66) * 26)); for (let y = yb - h; y < yb; y++) S.set(x, y, 1); }
  for (const px of [gx + gw + 60, gx + gw + 118]) { S.rect(px - 5, yb - 96, px + 5, yb, 1); S.rect(px - 7, yb - 98, px + 7, yb - 94, 1); }
  for (let x = gx + gw + 60; x < gx + gw + 84; x++) { const u = (x - gx - gw - 60) / 29; const y = yb - 98 - Math.round(Math.sqrt(Math.max(0, 1 - (1 - u) ** 2)) * 14); S.rect(x, y - 7, x + 1, y + 1, 1); }
  for (let x = gx - 120; x < gx - 8; x++) { const h = Math.max(6, Math.round(28 - Math.abs(x - gx + 64) * 0.3 - pn(x * 2, 24, 67) * 16)); for (let y = yb - h; y < yb; y++) S.set(x, y, 1); } // the north wall's stump
  ground(S, 3, H - 8, 3, 69); for (let x = 20; x < W; x += 34 + Math.floor(hash(x, 1, 69) * 30)) { S.rect(x, H - 13, x + 9 + hash(x, 2, 69) * 8, H - 8, 3); S.rect(x + 3, H - 16, x + 8, H - 13, 3); } // fallen ashlar
}, { base: Dp[2], base2: St[2] });

// 21: tall bare elms with rooks' nests in their crowns, over the yards' coped flint boundary wall and its piers
export const silElms = silStrip(256, (S, T, H) => {
  ground(S, 2, H - 40, 6, 71); for (const [x, h] of [[60, 120], [196, 104], [300, 130], [430, 112]]) elm(S, x, H - 40, h, 2, x, 1);
  ground(S, 1, H - 28, 3, 73); for (const [x, h] of [[120, 214], [250, 186], [380, 222], [500, 176]]) elm(S, x, H - 28, h, 1, x + 3, 3);
  S.rect(0, H - 34, W, H, 3); S.rect(0, H - 37, W, H - 34, 3); for (const [x, pw, ph] of [[34, 14, 8], [176, 18, 14], [262, 12, 6], [404, 20, 16]]) { S.rect(x, H - 37 - ph, x + pw, H, 3); S.rect(x - 2, H - 40 - ph, x + pw + 2, H - 37 - ph, 3); gableSil(S, x - 2, x + pw + 2, H - 40 - ph, 7, 3); } for (let x = 300; x < 380; x++) S.set(x, H - 38 - Math.round(pn(x, 16, 77) * 3), 3); // piers at uneven spacing; a stretch where the coping has sunk
}, { base: Dp[2], base2: St[2] });

// 22: the city of the dead on its rise: temple and dome and pyramid mausolea, obelisks on stepped pedestals, urns on pedestals, crosses; an iron railing on the near kerb
function obeliskSil(S, cx, yb, h, w, v) { S.rect(cx - w / 2 - 5, yb - 5, cx + w / 2 + 5, yb, v); S.rect(cx - w / 2 - 3, yb - 9, cx + w / 2 + 3, yb - 5, v); S.rect(cx - w / 2 - 1, yb - 24, cx + w / 2 + 1, yb - 9, v); S.rect(cx - w / 2 - 2, yb - 26, cx + w / 2 + 2, yb - 24, v);
  const sh = h - 26 - w * 0.7; S.poly([[cx - w / 2, yb - 26], [cx + w / 2, yb - 26], [cx + w * 0.33, yb - 26 - sh], [cx - w * 0.33, yb - 26 - sh]], v); S.poly([[cx - w * 0.33, yb - 26 - sh], [cx, yb - h], [cx + w * 0.33, yb - 26 - sh]], v); }
function urnSil(S, cx, yb, v) { S.rect(cx - 5, yb - 16, cx + 5, yb, v); S.rect(cx - 6, yb - 18, cx + 6, yb - 16, v); S.rect(cx - 2, yb - 21, cx + 2, yb - 18, v); S.ell(cx, yb - 25, 5, 4.5, v); S.rect(cx - 3, yb - 31, cx + 3, yb - 28, v); S.ell(cx, yb - 32, 1.5, 1.5, v); }
export const silObelisks = silStrip(224, (S, T, H) => {
  ground(S, 2, H - 50, 5, 81); for (let x = 0; x < W; x += 40) { const k = hash(x, 1, 81), yb = H - 50; if (k < 0.3) obeliskSil(S, x + 20, yb, 50 + k * 60, 8, 2); else if (k < 0.6) { S.rect(x + 6, yb - 24, x + 34, yb, 2); S.poly([[x + 4, yb - 24], [x + 20, yb - 34], [x + 36, yb - 24]], 2); } else if (k < 0.8) S.cross(x + 20, yb, 22, 2); else urnSil(S, x + 20, yb, 2); }
  ground(S, 1, H - 26, 3, 83); const yb = H - 26;
  S.rect(20, yb - 60, 84, yb, 1); S.poly([[16, yb - 60], [52, yb - 76], [88, yb - 60]], 1); for (const ax of [16, 52, 88]) S.rect(ax - 2, (ax === 52 ? yb - 76 : yb - 60) - 6, ax + 3, (ax === 52 ? yb - 76 : yb - 60) + 1, 1); // a temple, its acroteria
  obeliskSil(S, 124, yb, 150, 14, 1); S.rect(150, yb - 58, 214, yb, 1); S.rect(146, yb - 62, 218, yb - 58, 1); S.ell(182, yb - 62, 26, 24, 1); S.rect(180, yb - 92, 185, yb - 84, 1); S.ell(182, yb - 94, 3, 3, 1); // a domed mausoleum, its lantern
  urnSil(S, 238, yb, 1); S.rect(262, yb - 50, 322, yb, 1); S.poly([[258, yb - 50], [292, yb - 104], [326, yb - 50]], 1); // a pyramid tomb
  urnSil(S, 344, yb, 1); obeliskSil(S, 372, yb, 118, 12, 1); S.cross(404, yb, 34, 1); S.rect(424, yb - 44, 474, yb, 1); for (let j = 0; j < 8; j++) S.rect(424 - Math.round(j * j * 0.08) - 1, yb - 45 - j, 474 + Math.round(j * j * 0.08) + 1, yb - 44 - j, 1); // an Egyptian tomb, its cavetto
  obeliskSil(S, 496, yb, 96, 10, 1);
  ground(S, 3, H - 8, 2, 85); for (let x = 0; x < W; x += 4) { S.rect(x, H - 26, x + 1, H - 8, 3); S.rect(x - 1 + 0, H - 28, x + 2, H - 26, 3); S.set(x, H - 29, 3); } S.rect(0, H - 22, W, H - 21, 3); S.rect(0, H - 12, W, H - 11, 3); // the iron railing, spear-headed
}, { base: Dp[2], base2: St[2] });

export const ITEMS = [
  { k: 'par_sil_yews', title: 'Yews against the night (silhouette)', paint: silYews },
  { k: 'par_sil_pyre_smoke', title: 'The pyre stacks and their smoke (silhouette)', paint: silPyreSmoke },
  { k: 'par_sil_headboards', title: 'A ridge of grave boards and a dead thorn (silhouette)', paint: silHeadboards },
  { k: 'par_sil_lanterns', title: 'The Watch lanterns along a far row (silhouette)', paint: silLanterns },
  { k: 'par_sil_castle', title: 'Castle Velscour over the yards (silhouette)', paint: silCastle },
  { k: 'par_sil_ruined_gable', title: 'A ruined chapel gable (silhouette)', paint: silRuinedGable },
  { k: 'par_sil_elms', title: 'Bare elms with rooks’ nests (silhouette)', paint: silElms },
  { k: 'par_sil_obelisks', title: 'The city of the dead (silhouette)', paint: silObelisks },
];
