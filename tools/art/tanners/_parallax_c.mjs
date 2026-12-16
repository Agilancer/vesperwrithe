// Tanners' Steps parallax, part C: the six silhouettes (roster in _parallax_a.mjs). Alpha sky above an opaque foot; mask values by depth
// (4 far and palest, 2, 1, 3 nearest and darkest), the moon catching tops and right edges. Only louvres, twisted hanks, the Watch's lit cages
// and the boilers' steam are let into the flat masks: the district's own voices, said once each.
import * as P from './_parallax_kit.mjs';
const { W, silStrip, slit, pn, fb, hash, at, St, Dp, Wd, Cd, Cp, Gl, Po, Rb, Fl, steam } = P;

// a run of roofs across [x0, x1): houses 'wmin'..'wmax' wide, gables, sloped eaves or parapets, a stack now and then
function roofs(S, v, yTop, vary, H, sd, o = {}) { let x = o.x0 ?? 0, i = 0; const x1 = o.x1 ?? W, a = o.wmin ?? 18, b = o.wmax ?? 46;
  while (x < x1) { const w = Math.round(a + hash(i, 1, sd) * (b - a)), top = Math.round(yTop + hash(i, 2, sd) * vary), k = hash(i, 3, sd);
    S.rect(x, top, x + w, H, v);
    if (k < 0.42) { const r = Math.max(4, Math.round(w * (0.26 + hash(i, 4, sd) * 0.14))); S.poly([[x - 1, top + 1], [x + w / 2, top - r], [x + w + 1, top + 1]], v); }
    else if (k < 0.82) { const r = 3 + Math.round(hash(i, 4, sd) * 5); S.poly([[x - 2, top + 1], [x + 3, top - r], [x + w - 3, top - r], [x + w + 2, top + 1]], v); }
    else S.rect(x, top - 2, x + w, top, v);
    if (hash(i, 5, sd) < (o.stacks ?? 0.4)) { const sx = x + 3 + Math.round(hash(i, 6, sd) * (w - 10)), sh = 7 + Math.round(hash(i, 7, sd) * 8); S.rect(sx, top - sh, sx + 4, top, v); S.rect(sx - 1, top - sh - 1, sx + 5, top - sh + 1, v); }
    x += w + (hash(i, 8, sd) < (o.gaps ?? 0.3) ? 2 + Math.round(hash(i, 9, sd) * 6) : 0); i++; } }
// a square brick stack with a corbelled crown and two pots
function sstack(S, x, w, top, base, v) { S.rect(x, top + 4, x + w, base, v); S.rect(x - 1, top + 2, x + w + 1, top + 4, v); S.rect(x - 2, top, x + w + 2, top + 2, v); S.rect(x + 1, top - 3, x + 4, top, v); if (w >= 10) S.rect(x + w - 4, top - 2, x + w - 1, top, v); }
// a louvred drying loft: gable to us, or its long side with ridge ventilators and a hoist beam out of the gable end; louvres kept for the post
function loft(S, x0, w, top, H, v, o = {}) { S.rect(x0, top, x0 + w, H, v); const L = S.louv;
  if (o.gable) { const r = o.rise ?? Math.round(w * 0.45), cx = x0 + w / 2; S.poly([[x0 - 3, top + 1], [cx, top - r], [x0 + w + 3, top + 1]], v);
    S.rect(cx - 2, top - r + 4, cx + 2, top - r + 9, v); L.push([x0 + 3, top + 4, x0 + w - 3, top + (o.lh ?? 40), o.post ?? 11, 4]);
    if (o.lucam) { S.rect(cx - 5, top - 2, cx + 5, top + 9, v); S.poly([[cx - 7, top - 1], [cx, top - 6], [cx + 7, top - 1]], v); } }
  else { const r = o.rise ?? 12; S.poly([[x0 - 3, top + 1], [x0 + 2, top - r], [x0 + w - 2, top - r], [x0 + w + 3, top + 1]], v);
    for (const f of o.vents ?? [0.5]) { const cx = Math.round(x0 + w * f), vw = o.vw ?? 12, vy = top - r; S.rect(cx - vw / 2, vy - 6, cx + vw / 2, vy, v); S.poly([[cx - vw / 2 - 2, vy - 5], [cx - vw / 2 + 2, vy - 10], [cx + vw / 2 - 2, vy - 10], [cx + vw / 2 + 2, vy - 5]], v); L.push([cx - vw / 2 + 1, vy - 5, cx + vw / 2 - 1, vy, 99, 2]); }
    L.push([x0 + 3, top + 3, x0 + w - 3, top + (o.lh ?? 40), o.post ?? 12, 4]);
    if (o.hoist) { const sg = o.hoist, e = sg > 0 ? x0 + w - 2 : x0 + 2, by = top - r + 1, rx = e + sg * 9, rope = o.rope ?? 18; S.rect(Math.min(e, e + sg * 11), by, Math.max(e, e + sg * 11), by + 2, v); S.rect(rx, by + 2, rx + 1, by + 2 + rope, v); S.rect(rx - 1, by + 2 + rope, rx + 2, by + 3 + rope, v); S.set(rx - 1 + (sg > 0 ? 0 : 2), by + 1 + rope, v); } } }
// louvres let into a loft's flat mask: per 4 rows a lit slat edge, the slat, its shadow; posts every `p`; a few slats gone
function louv(T, z, sd) { const [x0, y0, x1, y1, p, per] = z, base = Dp[1];
  for (let y = y0; y < y1; y++) { const r = (y - y0) % per, n = Math.floor((y - y0) / per); for (let x = x0; x < x1; x++) { if (T.get(x, y) !== base || (x - x0) % p < 2) continue;
    if (per === 2) { T.px(x, y, r ? Dp[0] : Dp[2]); continue; } const gone = hash(n, Math.floor((x - x0) / 5), sd) < 0.06;
    if (gone && r < 3) T.px(x, y, Dp[0]); else if (r === 0) T.px(x, y, Dp[2]); else if (r === 3) T.px(x, y, Dp[0]); } } }

// 13: louvred lofts against the sky, long sides with ridge ventilators and hoist beams, gables, square stacks, a near band of roofs
const silLofts = silStrip(192, (S, T, H) => { S.louv = [];
  for (let x = 0; x < W; x++) S.rect(x, 150 - Math.round(fb(x, 21) * 20), x + 1, H, 4);
  roofs(S, 4, 128, 16, H, 7, { wmin: 14, wmax: 34, stacks: 0.5 });
  roofs(S, 2, 140, 16, H, 9, { wmin: 22, wmax: 52 });
  loft(S, 18, 60, 66, H, 1, { vents: [0.28, 0.72], hoist: -1, lh: 56 });
  loft(S, 112, 36, 96, H, 1, { gable: true, lh: 32, lucam: true });
  sstack(S, 160, 12, 52, H, 1);
  loft(S, 196, 76, 50, H, 1, { vents: [0.5], vw: 20, hoist: 1, lh: 66, rise: 14 });
  loft(S, 302, 44, 82, H, 1, { gable: true, rise: 22, lh: 42 });
  sstack(S, 358, 10, 72, H, 1);
  loft(S, 386, 62, 62, H, 1, { vents: [0.3, 0.74], hoist: -1, lh: 50, rope: 24 });
  loft(S, 472, 28, 104, H, 1, { gable: true, lh: 24 });
  roofs(S, 3, 172, 8, H, 11, { wmin: 16, wmax: 40, stacks: 0.25 });
  slit(S, 64, 160, 3, 4); slit(S, 430, 158, 3, 4);
  return (T) => { let i = 0; for (const z of S.louv) louv(T, z, 3 + i++); }; });

// 14: the terraces climbing the hill to the castle on its crag: stepped retaining walls, a flight against each, houses on every platform
const silCastle = silStrip(240, (S, T, H) => { const cx = 352, dist = (x) => { let d = (((x - cx) % W) + W) % W; if (d > W / 2) d -= W; return d; };
  const hill = (x) => { const d = dist(x); return 216 - 128 * Math.exp(-((d / 124) ** 2)) + (fb(x, 31) - 0.5) * 12; };
  for (let x = 0; x < W; x++) { const d = dist(x); let t = hill(x) - 18 * Math.exp(-((d / 40) ** 2)); if (Math.abs(d) < 46) t = Math.min(t, 76 + (pn(x, 8, 33) - 0.5) * 8 + Math.abs(d) * 0.12); S.rect(x, Math.round(t), x + 1, H, 4); }
  // the castle: curtain wall, round tower, keep with bartizans, the chapel spire, a square tower
  const c = cx; S.rect(c - 44, 58, c + 44, 80, 4); for (let x = c - 44; x < c + 44; x += 6) S.rect(x, 54, x + 3, 58, 4);
  S.rect(c - 52, 38, c - 37, 84, 4); S.poly([[c - 55, 39], [c - 44.5, 18], [c - 34, 39]], 4);
  S.rect(c - 16, 22, c + 18, 80, 4); S.rect(c - 18, 20, c + 20, 24, 4); for (let x = c - 18; x < c + 20; x += 5) S.rect(x, 16, x + 3, 20, 4);
  for (const bx of [c - 21, c + 17]) { S.rect(bx, 12, bx + 6, 26, 4); S.poly([[bx - 1, 13], [bx + 3, 2], [bx + 7, 13]], 4); }
  S.rect(c + 22, 44, c + 40, 60, 4); S.poly([[c + 20, 45], [c + 31, 32], [c + 42, 45]], 4); S.poly([[c + 28.5, 38], [c + 31, 8], [c + 33.5, 38]], 4);
  S.rect(c + 42, 36, c + 54, 82, 4); for (let x = c + 42; x < c + 54; x += 4) S.rect(x, 32, x + 2, 36, 4);
  slit(S, c - 2, 34, 2, 5); slit(S, c + 8, 48, 2, 4); slit(S, c - 46, 50, 2, 4);
  // terraces (value 2): the smooth hill cut into platforms, each retaining wall faced downhill
  const lv = [108, 126, 144, 162, 180, 198, 216], top2 = new Int16Array(W);
  for (let x = 0; x < W; x++) { const h = hill(x) + 10; top2[x] = lv.find((l) => l >= h) ?? H; if (top2[x] < H) S.rect(x, top2[x], x + 1, H, 2); }
  // houses on each platform run, a flight up each wall
  let run = 0;
  for (let x = 1; x <= W; x++) { const a = top2[x - 1], b = top2[x % W];
    if (a !== b) { const len = x - run;
      for (let hx = run + 6, i = 0; hx + 12 < x - 18; i++) { const w = 9 + Math.round(hash(run, i, 61) * 12), h = 7 + Math.round(hash(run, i, 62) * 7); if (a < H) { S.rect(hx, a - h, hx + w, a, 2); if (hash(run, i, 63) < 0.55) S.poly([[hx - 1, a - h + 1], [hx + w / 2, a - h - Math.round(w * 0.4)], [hx + w + 1, a - h + 1]], 2); else S.rect(hx - 1, a - h - 2, hx + w + 1, a - h, 2); if (hash(run, i, 64) < 0.12) slit(S, hx + 3, a - h + 3, 2, 3); } hx += w + 4 + Math.round(hash(run, i, 65) * 10); }
      if (a < H && b < H && len > 4) { if (b < a) S.steps(x - 16, a, x, b, 3, a, 1); else S.steps(x + 16, b, x, a, 3, b, 1); }
      run = x; } }
  roofs(S, 1, 206, 12, H, 13, { wmin: 18, wmax: 44, stacks: 0.35 });
  roofs(S, 3, 226, 6, H, 15, { wmin: 22, wmax: 50, stacks: 0.2, gaps: 0.1 }); });

// skeins dyed dark in the silhouette: madder, woad, weld, murrey or undyed by batch
const HANK = [Cp[0], Gl[0], Rb[0], Po[1], null];
function hank(S, x, y, len, v) { S.rect(x, y - 1, x + 4, y + 2, v); for (let j = 2; j < len; j++) { const yy = y + j; if (j === 3) { S.rect(x + 1, yy, x + 3, yy + 1, v); continue; } let a = x, b = x + 4; if (j % 4 === 1) a++; if (j % 4 === 3) b--; if (j >= len - 2) { a = x + 1; b = x + 3; } S.rect(a, yy, b, yy + 1, v); } }
// a skein frame: two posts, one or two poles across, braces, a batch of hanks on each pole
function sframe(S, x0, x1, y, tiers, H, v, sd) { S.rect(x0, y - 3, x0 + 2, H, v); S.rect(x1 - 2, y - 3, x1, H, v); S.rect(x0 - 1, y - 4, x0 + 3, y - 2, v); S.rect(x1 - 3, y - 4, x1 + 1, y - 2, v);
  for (let t = 0; t < tiers; t++) { const py = y + t * 26, dye = Math.floor(hash(x0, t, sd) * HANK.length), len = 12 + Math.round(hash(x0, t + 7, sd) * 8);
    S.rect(x0 - 3, py, x1 + 3, py + 2, v); S.seg(x0 + 2, py + 9, x0 + 8, py + 2, 1, v); S.seg(x1 - 3, py + 9, x1 - 9, py + 2, 1, v);
    for (let x = x0 + 5; x + 4 < x1 - 3; x += 6) { const l = len + Math.round((hash(x, t, sd) - 0.5) * 3); hank(S, x, py + 1, l, v); S.hk.push([x, py + 2, l, HANK[dye]]); } } }

// 15: skein frames over the rooftops, hanks hung in batches (their dye just showing in the dark), a line strung across the lane
const silSkeins = silStrip(176, (S, T, H) => { S.hk = [];
  roofs(S, 4, 110, 18, H, 41, { wmin: 16, wmax: 36, stacks: 0.5 });
  roofs(S, 2, 124, 20, H, 43, { wmin: 24, wmax: 54 });
  for (const [x0, x1, y, t] of [[8, 96, 52, 2], [122, 178, 74, 1], [206, 318, 38, 2], [348, 410, 66, 1], [432, 500, 48, 2]]) sframe(S, x0, x1, y, t, H, 1, 5);
  // a line between two roof posts across the lane, hanks along it
  S.rect(178, 92, 180, H, 1); S.rect(204, 86, 206, H, 1); S.cat(180, 93, 204, 87, 3, 1, 1); for (const [x, y] of [[184, 95], [192, 94], [198, 92]]) { hank(S, x, y, 12, 1); S.hk.push([x, y + 1, 12, Cp[0]]); }
  S.rect(410, 84, 412, H, 1); S.rect(430, 78, 432, H, 1); S.cat(412, 85, 430, 79, 2, 1, 1); for (const x of [415, 422]) { hank(S, x, 85 - (x - 412) / 3, 13, 1); S.hk.push([x, 86 - (x - 412) / 3, 13, Gl[0]]); }
  roofs(S, 3, 158, 8, H, 47, { wmin: 18, wmax: 42, stacks: 0.3 });
  slit(S, 96, 146, 3, 4); slit(S, 334, 140, 3, 4);
  return (T) => { for (const [x, y, l, c] of S.hk) if (c) for (let j = 0; j < l; j++) for (let i = 0; i < 4; i++) if (T.get(x + i, y + j) === Dp[1]) T.px(x + i, y + j, c); }; });

// a Lantern Watch tower: tarred body (planks), a gallery on corbels, the lantern room lit dim warm between oxblood posts, a pyramid roof and finial
function wtower(S, x, w, top, H, v, o = {}) { S.rect(x, top, x + w, H, v); S.rect(x - 2, top - 2, x + w + 2, top + 1, v); for (let i = x - 2; i < x + w + 2; i += 3) S.rect(i, top + 1, i + 1, top + 3, v);
  const lx0 = x + 3, lx1 = x + w - 3, lh = o.lh ?? 16, ly0 = top - 2 - lh, ly1 = top - 2, rf = o.roof ?? 14; S.rect(lx0, ly0, lx1, ly1, v);
  S.poly([[lx0 - 4, ly0 + 1], [(lx0 + lx1) / 2, ly0 - rf], [lx1 + 4, ly0 + 1]], v); S.rect((lx0 + lx1) / 2 - 0.5, ly0 - rf - 5, (lx0 + lx1) / 2 + 1.5, ly0 - rf + 1, v);
  S.tw.push([x, w, top + 4, H]);
  S.lights.push((T) => { const n = Math.max(2, Math.round((lx1 - lx0) / 6)), pw = (lx1 - lx0) / n;
    for (let yy = ly0 + 1; yy < ly1; yy++) for (let xx = lx0; xx < lx1; xx++) { const u = Math.abs((xx + 0.5 - (lx0 + lx1) / 2) / ((lx1 - lx0) / 2)), vv = (yy - ly0) / lh; T.px(xx, yy, at(Wd, 3.3 - u * 1.3 - Math.abs(vv - 0.6) * 1.2)); }
    for (let k = 0; k <= n; k++) { const px = Math.round(lx0 + k * pw) - (k === n ? 1 : 0); for (let yy = ly0; yy < ly1; yy++) T.px(px, yy, k === 0 || k === n ? Cp[0] : Dp[0]); }
    T.hline(lx0, lx1 - 1, ly0, Cp[0]); T.hline(lx0 - 2, lx1 + 1, ly1 - 5, Dp[0]); for (let xx = lx0 - 2; xx <= lx1 + 1; xx += 3) T.vline(xx, ly1 - 5, ly1 - 1, Dp[0]);
    const fx = Math.round((lx0 + lx1) / 2) - 1, fy = ly0 + Math.round(lh * 0.45); T.rect(fx, fy, 2, 3, Wd[4]); T.px(fx, fy - 1, Wd[4]); T.px(fx + 1, fy + 1, Fl[3]); }); }
// a great lantern on a crook: arm out of a face or a post, a curled end, a brace, the cage hung from it
function gcrook(S, x, y, sg, v, reach = 16) { const e = x + sg * reach; S.rect(Math.min(x, e), y, Math.max(x, e) + 1, y + 2, v); S.seg(x, y + 11, x + sg * 9, y + 2, 1, v); S.rect(e - (sg > 0 ? 0 : 2), y - 3, e + (sg > 0 ? 3 : 1), y - 1, v); S.set(e + sg * 2, y - 1, v);
  const lx = e - sg * 4; S.rect(lx, y + 2, lx + 1, y + 5, v); S.poly([[lx - 4, y + 7], [lx + 0.5, y + 4], [lx + 5, y + 7]], v); S.rect(lx - 3, y + 7, lx + 4, y + 17, v); S.rect(lx - 2, y + 17, lx + 3, y + 19, v);
  S.lights.push((T) => { for (let yy = y + 8; yy < y + 16; yy++) for (let xx = lx - 2; xx < lx + 3; xx++) T.px(xx, yy, at(Wd, 3.2 - Math.abs(xx - lx) * 0.6 - Math.abs(yy - y - 12) * 0.25)); T.vline(lx, y + 8, y + 15, Cp[0]); T.hline(lx - 2, lx + 2, y + 11, Dp[0]); T.px(lx + 1, y + 13, Wd[4]); }); }

// 16: the Lantern Watch's towers over the roofs: tarred, galleried, each lantern room a dim warm cage; great lanterns out on crooks
const silLanterns = silStrip(240, (S, T, H) => { S.tw = [];
  roofs(S, 4, 160, 18, H, 51, { wmin: 14, wmax: 34, stacks: 0.5 });
  wtower(S, 150, 12, 130, H, 4, { lh: 9, roof: 8 });
  roofs(S, 2, 168, 20, H, 53, { wmin: 22, wmax: 52 });
  // the Watch house under the tall tower: a long tarred body, its gable, a crook lantern each side
  S.rect(226, 150, 316, H, 1); S.poly([[222, 151], [230, 136], [312, 136], [320, 151]], 1);
  wtower(S, 254, 30, 60, H, 1, { lh: 20, roof: 18 }); gcrook(S, 254, 104, -1, 1, 18); gcrook(S, 284, 116, 1, 1, 16);
  wtower(S, 62, 22, 92, H, 1, { lh: 15, roof: 13 }); gcrook(S, 84, 128, 1, 1, 14);
  wtower(S, 420, 20, 112, H, 1, { lh: 14, roof: 12 });
  // a lantern post in the street: a tarred pole, its crook and cage
  S.rect(170, 118, 173, H, 1); S.rect(169, 116, 174, 119, 1); gcrook(S, 172, 120, 1, 1, 14);
  S.rect(372, 132, 375, H, 1); S.rect(371, 130, 376, 133, 1); gcrook(S, 373, 134, -1, 1, 14);
  roofs(S, 3, 206, 8, H, 57, { wmin: 18, wmax: 44, stacks: 0.25 });
  return (T) => { for (const [x, w, y0, y1] of S.tw) for (let yy = y0; yy < y1; yy++) for (let xx = x + 3; xx < x + w - 1; xx += 4) if (T.get(xx, yy) === Dp[1]) T.px(xx, yy, Dp[0]); }; });

// a rolling bank of steam: lobes along a line, lit from the moon's side, dark undersides
function bank(T, x0, x1, y, sd, b = 2.2) { const L = []; for (let x = x0, i = 0; x < x1; i++) { const r = 7 + hash(i, 1, sd) * 9; L.push([x, y + (hash(i, 2, sd) - 0.5) * 8 - r * 0.3, r]); x += r * (0.9 + hash(i, 3, sd) * 0.5); }
  L.sort((p, q) => p[1] - q[1]); for (const [cx, cy, r] of L) for (let yy = Math.floor(cy - r); yy <= cy + r; yy++) for (let xx = Math.floor(cx - r); xx <= cx + r; xx++) { const u = (xx + 0.5 - cx) / r, v = (yy + 0.5 - cy) / r, d = u * u + v * v; if (d > 1 || yy < 6) continue;
    const l = u * 0.6 - v * 0.8; T.px(xx, yy, at(Cd, b + (l > 0.45 && d < 0.7 ? 1.1 : l > -0.2 ? 0.3 : v > 0.45 ? -0.9 : -0.4))); } }

// 17: boiler houses and their square stacks, plumes rising into the banks of steam that roll over the works
const silSteam = silStrip(208, (S, T, H) => { S.st = [];
  roofs(S, 4, 146, 16, H, 71, { wmin: 14, wmax: 34, stacks: 0.4 });
  for (const [x0, w, top] of [[10, 110, 140], [150, 140, 128], [322, 96, 146], [436, 70, 136]]) { S.rect(x0, top, x0 + w, H, 2); S.poly([[x0 - 3, top + 1], [x0 + 4, top - 9], [x0 + w - 4, top - 9], [x0 + w + 3, top + 1]], 2);
    S.rect(x0 + 14, top - 15, x0 + w - 14, top - 9, 2); S.poly([[x0 + 11, top - 14], [x0 + 16, top - 19], [x0 + w - 16, top - 19], [x0 + w - 11, top - 14]], 2); S.vents = (S.vents || []).concat([[x0 + 15, top - 14, x0 + w - 15, top - 9]]); }
  for (const [x, w, top] of [[40, 14, 66], [118, 10, 96], [214, 16, 44], [270, 12, 80], [352, 12, 70], [460, 14, 58]]) { sstack(S, x, w, top, H, 1); S.st.push([x, w, top]); }
  roofs(S, 3, 182, 8, H, 77, { wmin: 18, wmax: 44, stacks: 0.2 });
  slit(S, 60, 160, 3, 4); slit(S, 200, 150, 3, 4); slit(S, 372, 164, 3, 4);
  return (T) => { for (const [x0, y0, x1, y1] of S.vents) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if ((x - x0) % 8 > 1 && T.get(x, y) === Dp[2]) T.px(x, y, (y - y0) % 2 ? Dp[0] : Dp[1]);
    for (const [x, w, top] of S.st) for (const by of [top + 12, top + 28]) for (let xx = x; xx < x + w; xx++) if (T.get(xx, by) === Dp[1]) T.px(xx, by, Dp[0]);
    bank(T, 150, 330, 34, 3); bank(T, 360, 500, 26, 5, 2.0); bank(T, 30, 96, 30, 7, 1.9);
    S.st.forEach(([x, w, top], i) => steam(T, x + w / 2, top - 4, top - 36, { seed: 11 + i, drift: -0.45, r0: 3, r1: 10, base: 2.5, step: 6 })); }; });

// 18: a far hillside of stairs zig-zagging up between terrace walls, houses along every wall, nearer roofs at its foot
const silStairhill = silStrip(224, (S, T, H) => { const hill = (x) => 46 + fb(x, 51) * 62, lv = [84, 106, 128, 150, 172, 194];
  for (let x = 0; x < W; x++) S.rect(x, Math.round(hill(x)), x + 1, H, 4);
  const on = (k, x) => hill(x) < lv[k] - 8 && pn(x, 64, 80 + k) > 0.36;
  lv.forEach((y, k) => { for (let x = 0; x < W; x++) if (on(k, x)) S.rect(x, y - 3, x + 1, y + 2, 2);
    for (let i = 0, x = Math.round(hash(k, 0, 81) * 20); x < W; i++) { const w = 8 + Math.round(hash(k, i, 82) * 12), h = 6 + Math.round(hash(k, i, 83) * 6); if (on(k, x) && on(k, x + w) && hash(k, i, 84) < 0.7) { S.rect(x, y - 3 - h, x + w, y - 3, 2); if (hash(k, i, 85) < 0.5) S.poly([[x - 1, y - 2 - h], [x + w / 2, y - 3 - h - Math.round(w * 0.38)], [x + w + 1, y - 2 - h]], 2); else S.rect(x - 1, y - 5 - h, x + w + 1, y - 3 - h, 2); if (hash(k, i, 86) < 0.1) slit(S, x + 3, y - h, 2, 3); } x += w + 3 + Math.round(hash(k, i, 87) * 16); } });
  for (const [x, dir] of [[58, 1], [212, -1], [338, 1], [452, -1]]) { let sx = x, sg = dir; for (let k = lv.length - 1; k > 0; k--) { if (hill(sx) > lv[k - 1] - 10) break; const ex = sx + sg * 20;
    for (let xx = Math.min(sx, ex) - 6; xx < Math.max(sx, ex) + 6; xx++) { S.rect(xx, lv[k] - 3, xx + 1, lv[k] + 2, 2); S.rect(xx, lv[k - 1] - 3, xx + 1, lv[k - 1] + 2, 2); }
    S.steps(sx, lv[k] - 3, ex, lv[k - 1] - 3, 3, lv[k] - 3, 1); sx = ex + sg * 3; sg = -sg; } }
  roofs(S, 1, 196, 10, H, 91, { wmin: 18, wmax: 46, stacks: 0.35 });
  roofs(S, 3, 212, 6, H, 93, { wmin: 22, wmax: 50, stacks: 0.2, gaps: 0.1 }); });

export const ITEMS = [
  { k: 'par_sil_lofts', title: 'Silhouette: louvred drying lofts against the sky, ridge ventilators, hoist beams out of the gable ends, square stacks', paint: silLofts },
  { k: 'par_sil_castle', title: 'Silhouette: the terraces climbing the hill to the castle on its crag, a flight up every retaining wall', paint: silCastle },
  { k: 'par_sil_skeins', title: 'Silhouette: skein frames over the rooftops, twisted hanks hung in batches, their dyes just showing in the dark', paint: silSkeins },
  { k: 'par_sil_lanterns', title: "Silhouette: the Lantern Watch's galleried towers over the roofs, each lantern room a dim warm cage, great lanterns on crooks", paint: silLanterns },
  { k: 'par_sil_steam', title: 'Silhouette: boiler houses and square stacks, plumes rising into rolling banks of steam', paint: silSteam },
  { k: 'par_sil_stairhill', title: 'Silhouette: a far hillside of stairs zig-zagging up between terrace walls, houses along every wall', paint: silStairhill },
];
