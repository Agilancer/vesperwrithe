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
// a SQUARE brick stack: a squat shaft under a flat oversailing crown (two corbel courses), no pots; its moonward face is lit by the post (sface)
function sstack(S, x, w, top, base, v) { S.rect(x, top + 4, x + w, base, v); S.rect(x - 1, top + 2, x + w + 1, top + 4, v); S.rect(x - 2, top, x + w + 2, top + 2, v); }
// the square stack's two faces: its right ~40% a step lighter (the face turned to the moon), split hard, so it never reads as a round chimney
const sface = (T, x, w, top, base) => { for (let y = top; y < base; y++) for (let xx = x + Math.round(w * 0.6); xx < x + w + 2; xx++) if (T.get(xx, y) === Dp[1]) T.px(xx, y, Dp[2]); };
// a louvred drying loft: gable to us, or its long side with ridge ventilators and a hoist beam out of the gable end; louvres kept for the post
function loft(S, x0, w, top, H, v, o = {}) { S.rect(x0, top, x0 + w, H, v); const L = S.louv;
  if (o.gable) { const r = o.rise ?? Math.round(w * 0.45), cx = x0 + w / 2; S.poly([[x0 - 3, top + 1], [cx, top - r], [x0 + w + 3, top + 1]], v);
    S.rect(cx - 2, top - r + 4, cx + 2, top - r + 9, v); L.push([x0 + 3, top + 4, x0 + w - 3, top + (o.lh ?? 40), o.post ?? 11, 4]);
    if (o.lucam) { S.rect(cx - 5, top - 2, cx + 5, top + 9, v); S.poly([[cx - 7, top - 1], [cx, top - 6], [cx + 7, top - 1]], v); } }
  else { const r = o.rise ?? 12, hp = Math.round(r * 0.9); S.poly([[x0 - 3, top + 1], [x0 + hp, top - r], [x0 + w - hp, top - r], [x0 + w + 3, top + 1]], v);
    for (const f of o.vents ?? [0.5]) { const cx = Math.round(x0 + w * f), vw = o.vw ?? 12, vy = top - r; S.rect(cx - vw / 2, vy - 6, cx + vw / 2, vy, v); S.poly([[cx - vw / 2 - 2, vy - 5], [cx - vw / 2 + 2, vy - 10], [cx + vw / 2 - 2, vy - 10], [cx + vw / 2 + 2, vy - 5]], v); L.push([cx - vw / 2 + 1, vy - 5, cx + vw / 2 - 1, vy, 99, 2]); }
    L.push([x0 + 3, top + 3, x0 + w - 3, top + (o.lh ?? 40), o.post ?? 12, 4]);
    if (o.hoist) { const sg = o.hoist, e = sg > 0 ? x0 + w - 2 : x0 + 2, by = top - r + 1, rx = e + sg * 9, rope = o.rope ?? 18; S.rect(Math.min(e, e + sg * 11), by, Math.max(e, e + sg * 11), by + 2, v); S.rect(rx, by + 2, rx + 1, by + 2 + rope, v); S.rect(rx - 1, by + 2 + rope, rx + 2, by + 3 + rope, v); S.set(rx - 1 + (sg > 0 ? 0 : 2), by + 1 + rope, v); } } }
// louvres let into a loft's flat mask: per 4 rows a lit slat edge, the slat, its shadow; posts every `p`; a few slats gone
function louv(T, z, sd) { const [x0, y0, x1, y1, p, per] = z, base = Dp[1];
  for (let y = y0; y < y1; y++) { const r = (y - y0) % per, n = Math.floor((y - y0) / per); for (let x = x0; x < x1; x++) { if (T.get(x, y) !== base || (x - x0) % p < 2) continue;
    if (per === 2) { T.px(x, y, r ? Dp[0] : Dp[2]); continue; } const gone = hash(n, Math.floor((x - x0) / 6), sd) < 0.035;
    if (gone && r > 0 && r < 3) T.px(x, y, Dp[0]); else if (r === 0) T.px(x, y, Dp[2]); else if (r === 3) T.px(x, y, Dp[0]); } } }

// 13: louvred lofts against the sky, steep gables to us (one with its lucam), a long side under a hipped roof with a ridge ventilator and hoist, square stacks
const silLofts = silStrip(192, (S, T, H) => { S.louv = [];
  for (let x = 0; x < W; x++) S.rect(x, 150 - Math.round(fb(x, 21) * 20), x + 1, H, 4);
  roofs(S, 4, 128, 16, H, 7, { wmin: 14, wmax: 34, stacks: 0.5 });
  roofs(S, 2, 140, 16, H, 9, { wmin: 22, wmax: 52 });
  loft(S, 18, 60, 66, H, 1, { gable: true, rise: 32, lh: 56, lucam: true });
  loft(S, 112, 36, 96, H, 1, { gable: true, lh: 32, lucam: true });
  sstack(S, 156, 16, 66, H, 1);
  loft(S, 196, 76, 50, H, 1, { vents: [0.5], vw: 16, hoist: 1, lh: 66, rise: 26 });
  loft(S, 302, 44, 82, H, 1, { gable: true, rise: 22, lh: 42 });
  sstack(S, 354, 16, 80, H, 1);
  loft(S, 386, 62, 62, H, 1, { gable: true, rise: 30, lh: 50 });
  loft(S, 472, 28, 104, H, 1, { gable: true, lh: 24 });
  roofs(S, 3, 172, 8, H, 11, { wmin: 16, wmax: 40, stacks: 0.25 });
  slit(S, 64, 160, 3, 4); slit(S, 430, 158, 3, 4);
  return (T) => { let i = 0; for (const z of S.louv) louv(T, z, 3 + i++); sface(T, 156, 16, 66, H); sface(T, 354, 16, 80, H); }; });

// a terraced hillside cut into `hill`: platforms at the levels `lv`, each retaining wall faced to us (value vw) from its coping down,
// houses (value vh) packed along every platform; returns each column's top platform (or -1 where the hill is uncut)
function terraced(S, hill, lv, sd, o = {}) { const vw = o.vw ?? 2, vh = o.vh ?? 1, k0 = new Int8Array(W).fill(-1);
  for (let x = 0; x < W; x++) { const k = lv.findIndex((l, j) => l > hill(x) + (o.inset ?? 3) + (o.jit ? (pn(x, 32, sd + j) - 0.5) * o.jit : 0)); if (k < 0) continue; k0[x] = k; S.rect(x, lv[k], x + 1, S.h, vw); }
  const up = (k, x) => { const q = k0[((x % W) + W) % W]; return q >= 0 && q <= k; };
  for (let k = 0; k < lv.length; k++) for (let i = 0, x = Math.round(hash(k, 0, sd) * 12); x < W; i++) { const w = 8 + Math.round(hash(k, i, sd + 1) * (o.wv ?? 10)), h = 6 + Math.round(hash(k, i, sd + 2) * (o.hv ?? 7)), y = lv[k];
    if (up(k, x) && up(k, x + w) && hash(k, i, sd + 3) < (o.dens ?? 0.75) && !(o.keep && o.keep(x, w, k))) { S.rect(x, y - h, x + w, y, vh); const r = hash(k, i, sd + 5);
      if (r < 0.6) S.poly([[x - 1, y - h + 1], [x + w / 2, y - h - Math.round(w * 0.4)], [x + w + 1, y - h + 1]], vh); else if (r < 0.9) S.rect(x - 1, y - h - 2, x + w + 1, y - h, vh); else S.rect(x + 1, y - h - 4, x + w - 1, y - h, vh);
      if (hash(k, i, sd + 6) < 0.3) S.rect(x + w - 4, y - h - 6, x + w - 1, y - h + 1, vh); if (hash(k, i, sd + 7) < (o.lit ?? 0.06)) slit(S, x + 3, y - h + 3, 2, 3); }
    x += w + 1 + Math.round(hash(k, i, sd + 4) * (o.gap ?? 8)); }
  return k0; }
// a flight as a ribbon of steps across a wall face, from (xa, ya) up to (xb, yb): every tread lit, the stringer under it
function ribbon(S, xa, ya, xb, yb, v, rise = 3, th = 4) { const n = Math.max(1, Math.round((ya - yb) / rise)), go = (xb - xa) / n; for (let i = 0; i < n; i++) { const x0 = Math.round(xa + go * i), x1 = Math.round(xa + go * (i + 1)), ty = Math.round(ya - (ya - yb) * (i + 1) / n); S.rect(Math.min(x0, x1), ty, Math.max(x0, x1) + (i === n - 1 ? 0 : 1), ty + th, v); } }
// copings drawn across the wall faces (a lit top, its shadow under), and here and there a weep-hole's dye run down the face
function copings(T, k0, lv, base, top, sd, weeps = true) { const D = [Cp[0], Gl[0], Po[1], Rb[0]];
  for (let x = 0; x < W; x++) { if (k0[x] < 0) continue; for (let k = k0[x] + 1; k < lv.length; k++) { const y = lv[k]; if (T.get(x, y) === base) T.px(x, y, top); if (T.get(x, y + 1) === base) T.px(x, y + 1, Dp[0]);
    if (weeps && hash(x >> 1, k, sd) < 0.022) { const c = D[Math.floor(hash(x, k, sd + 1) * 4)], l = 3 + Math.round(hash(x, k, sd + 2) * 5); for (let j = 3; j < 3 + l; j++) if (T.get(x, y + j) === base) T.px(x, y + j, c); } } } }

// 14: the terraces climbing the hill to the castle on its crag: walls faced to us with lit copings, houses packed along them, flights up the faces
const silCastle = silStrip(240, (S, T, H) => { const cx = 352, dist = (x) => { let d = (((x - cx) % W) + W) % W; if (d > W / 2) d -= W; return d; };
  // the crag is ROCK, not a cone: a long broken left flank of ledges and short cliffs, a steeper right flank dropping in two cliffs, the crown a knuckle of
  // outcrops the castle sits on; linear between the breaks, roughened at two scales
  const CR = [[-256, 206], [-200, 200], [-168, 184], [-140, 178], [-132, 160], [-104, 150], [-86, 134], [-70, 130], [-64, 112], [-50, 100], [-44, 86], [-30, 80], [-8, 76], [14, 79], [36, 77], [46, 84], [52, 108], [70, 114], [80, 120], [84, 142], [112, 150], [124, 166], [150, 172], [178, 192], [210, 198], [256, 206]];
  const prof = (d) => { for (let i = 1; i < CR.length; i++) if (d <= CR[i][0]) { const [a, ya] = CR[i - 1], [b, yb2] = CR[i]; return ya + (yb2 - ya) * (d - a) / (b - a); } return 206; };
  const hill = (x) => prof(dist(x)) + (pn(x, 32, 31) - 0.5) * 10 + (pn(x, 8, 32) - 0.5) * 5;
  for (let x = 0; x < W; x++) S.rect(x, 176 - Math.round(fb(x, 37) * 34), x + 1, H, 4);
  for (let x = 0; x < W; x++) S.rect(x, Math.round(hill(x)), x + 1, H, 2);
  const c = cx; S.rect(c - 44, 58, c + 44, 82, 2); for (let x = c - 44; x < c + 44; x += 6) S.rect(x, 54, x + 3, 58, 2);
  S.rect(c - 52, 38, c - 37, 86, 2); S.poly([[c - 55, 39], [c - 44.5, 18], [c - 34, 39]], 2);
  S.rect(c - 16, 22, c + 18, 80, 2); S.rect(c - 18, 20, c + 20, 24, 2); for (let x = c - 18; x < c + 20; x += 5) S.rect(x, 16, x + 3, 20, 2);
  for (const bx of [c - 21, c + 17]) { S.rect(bx, 12, bx + 6, 26, 2); S.poly([[bx - 1, 13], [bx + 3, 2], [bx + 7, 13]], 2); }
  S.rect(c + 22, 44, c + 40, 62, 2); S.poly([[c + 20, 45], [c + 31, 32], [c + 42, 45]], 2); S.poly([[c + 28.5, 38], [c + 31, 8], [c + 33.5, 38]], 2);
  S.rect(c + 42, 36, c + 54, 84, 2); for (let x = c + 42; x < c + 54; x += 4) S.rect(x, 32, x + 2, 36, 2);
  slit(S, c - 2, 34, 2, 5); slit(S, c + 8, 48, 2, 4); slit(S, c - 46, 50, 2, 4);
  // the town on the slopes below the crag: lengths of terrace wall (lit copings) with houses packed on them, gaps of bare hill between,
  // a flight up beside each wall's end; the right flank left to the rock
  const lv = [116, 130, 144, 158, 172, 186, 200, 214], inT = (x, k) => { const d = dist(x); return hill(x) + 6 + (d > 24 ? (d - 24) * 0.7 : 0) < lv[k]; };
  for (let k = 0; k < lv.length; k++) for (let i = 0, x = Math.round(hash(k, 0, 61) * 40); x < W; i++) { const len = 24 + Math.round(hash(k, i, 62) * 56), wh = 11 + Math.round(hash(k, i, 66) * 5), y = lv[k];
    if (inT(x, k) && inT(x + len, k)) { S.rect(x, y, x + len, y + wh, 1);
      for (let j = 0, hx = x + 1; hx < x + len - 6; j++) { const w = 7 + Math.round(hash(hx, k, 67) * 9), h = 6 + Math.round(hash(hx, k, 68) * 7); if (hx + w > x + len) break; if (hash(hx, k, 69) < 0.82) { S.rect(hx, y - h, hx + w, y, 3); const r = hash(hx, k, 70); if (r < 0.6) S.poly([[hx - 1, y - h + 1], [hx + w / 2, y - h - Math.round(w * 0.42)], [hx + w + 1, y - h + 1]], 3); else S.rect(hx - 1, y - h - 2, hx + w + 1, y - h, 3); if (hash(hx, k, 71) < 0.3) S.rect(hx + w - 4, y - h - 6, hx + w - 1, y - h + 1, 3); if (hash(hx, k, 72) < 0.07) slit(S, hx + 3, y - h + 3, 2, 3); } hx += w + Math.round(hash(hx, k, 73) * 4); }
      const sg = dist(x) < 0 ? -1 : 1, fx = sg < 0 ? x : x + len; if (hash(k, i, 74) < 0.6) ribbon(S, fx + sg * -0 + (sg < 0 ? -16 : 16), y + wh, fx + (sg < 0 ? -1 : 1), y, 3); }
    x += len + 6 + Math.round(hash(k, i, 63) * 34); }
  roofs(S, 3, 226, 8, H, 15, { wmin: 22, wmax: 50, stacks: 0.25, gaps: 0.2 });
  const k0 = new Int8Array(W).fill(-1);
  return (T) => { copings(T, k0, lv, Dp[1], Dp[2], 7, false);
    for (const [x, y, l] of [[c - 40, 90, 16], [c - 22, 86, 22], [c + 6, 84, 26], [c + 30, 88, 18], [c + 47, 92, 14]]) for (let j = 0; j < l; j++) { const xx = x + (j > l * 0.45 ? 1 : 0); if (T.get(xx, y + j) === Dp[2]) T.px(xx, y + j, Dp[1]); if (j < l - 3 && T.get(xx + 1, y + j) === Dp[2]) T.px(xx + 1, y + j, Dp[3]); } }; });

// skeins dyed dark in the silhouette: madder, woad, weld, murrey or undyed by batch
const HANK = [Cp[0], Gl[0], Rb[0], Po[1], null];
function hank(S, x, y, len, v) { S.rect(x, y - 1, x + 4, y + 2, v); for (let j = 2; j < len; j++) { const yy = y + j; let a = x, b = x + 4; if (j < len - 1 && j % 4 === 1) a++; if (j < len - 1 && j % 4 === 3) b--; S.rect(a, yy, b, yy + 1, v); } }
// a skein frame: two posts, one or two poles across, braces, a batch of hanks on each pole
function sframe(S, x0, x1, y, tiers, H, v, sd) { S.rect(x0, y - 3, x0 + 2, H, v); S.rect(x1 - 2, y - 3, x1, H, v); S.rect(x0 - 1, y - 4, x0 + 3, y - 2, v); S.rect(x1 - 3, y - 4, x1 + 1, y - 2, v);
  for (let t = 0; t < tiers; t++) { const py = y + t * 26, dye = Math.floor(hash(x0, t, sd) * HANK.length), len = 12 + Math.round(hash(x0, t + 7, sd) * 8);
    S.rect(x0 - 3, py, x1 + 3, py + 2, v); S.seg(x0 + 2, py + 9, x0 + 8, py + 2, 1, v); S.seg(x1 - 3, py + 9, x1 - 9, py + 2, 1, v);
    for (let x = x0 + 5; x + 4 < x1 - 3; x += 6) { if (hash(x, t + 3, sd) < 0.12) continue; const l = len + Math.round((hash(x, t, sd) - 0.5) * 3); hank(S, x, py + 1, l, v); S.hk.push([x, py + 2, l, HANK[dye]]); } } }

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

// a rolling bank of steam: flattened lobes along a line, a thin moonlit crescent on each upper right rim, dark undersides
function bank(T, x0, x1, y, sd, b = 2.4) { const L = []; for (let x = x0, i = 0; x < x1; i++) { const r = 6 + hash(i, 1, sd) * 8; L.push([x, y + (hash(i, 2, sd) - 0.5) * 8 - r * 0.25, r * 1.35, r]); x += r * (1.0 + hash(i, 3, sd) * 0.6); }
  L.sort((p, q) => p[1] - q[1]); for (const [cx, cy, rx, ry] of L) for (let yy = Math.floor(cy - ry); yy <= cy + ry; yy++) for (let xx = Math.floor(cx - rx); xx <= cx + rx; xx++) { const u = (xx + 0.5 - cx) / rx, v = (yy + 0.5 - cy) / ry, d = u * u + v * v; if (d > 1 || yy < 6) continue;
    const e = Math.hypot(u + 0.22, v - 0.22), k = e > 0.98 && u - v > 0.25 ? 1 : v > 0.55 ? -1 : 0; T.px(xx, yy, at(St, b + k)); } }
// a dye house's open boiler shed: a roof on posts, coppers in their brick settings under it, a louvred ridge
function boilerShed(S, x0, w, top, base, v) { S.poly([[x0 - 4, top + 2], [x0 + 2, top - 8], [x0 + w - 2, top - 8], [x0 + w + 4, top + 2]], v); S.rect(x0 + 10, top - 14, x0 + w - 10, top - 8, v); S.poly([[x0 + 7, top - 13], [x0 + 12, top - 18], [x0 + w - 12, top - 18], [x0 + w - 7, top - 13]], v);
  for (let x = x0; x <= x0 + w - 3; x += Math.round((w - 3) / 4)) S.rect(x, top + 2, x + 3, base, v);
  const n = Math.max(2, Math.round(w / 30)); for (let i = 0; i < n; i++) { const cx = x0 + (w / n) * (i + 0.5); S.rect(cx - 9, base - 12, cx + 9, base, v); S.ell(cx, base - 12, 8, 5, v); S.rect(cx - 9, base - 13, cx + 9, base - 11, v); S.rect(cx + 6, base - 24, cx + 8, base - 14, v); }
  S.vents.push([x0 + 11, top - 13, x0 + w - 11, top - 9]); }

// 17: the Dye Works roofscape: open boiler sheds with coppers under them, louvred lofts, square stacks, plumes into rolling banks of steam
const silSteam = silStrip(208, (S, T, H) => { S.st = []; S.vents = []; S.pl = []; S.louv = [];
  roofs(S, 4, 146, 16, H, 71, { wmin: 14, wmax: 34, stacks: 0.4 });
  for (const [x0, w, top] of [[0, 70, 132], [262, 92, 138], [440, 60, 128]]) { S.rect(x0, top, x0 + w, H, 2); S.poly([[x0 - 3, top + 1], [x0 + 4, top - 9], [x0 + w - 4, top - 9], [x0 + w + 3, top + 1]], 2);
    S.rect(x0 + 12, top - 15, x0 + w - 12, top - 9, 2); S.poly([[x0 + 9, top - 14], [x0 + 14, top - 19], [x0 + w - 14, top - 19], [x0 + w - 9, top - 14]], 2); S.vents.push([x0 + 13, top - 14, x0 + w - 13, top - 10]); S.pl.push([x0 + w / 2, top - 20, 0.6]); }
  boilerShed(S, 92, 116, 124, 186, 1); S.pl.push([150, 104, 1]);
  boilerShed(S, 372, 62, 134, 186, 1); S.pl.push([403, 114, 0.8]);
  loft(S, 226, 34, 92, H, 1, { gable: true, lh: 40 });
  for (const [x, w, top] of [[46, 20, 86], [204, 18, 76], [348, 18, 94], [468, 20, 100]]) { sstack(S, x, w, top, H, 1); S.st.push([x, w, top]); }
  roofs(S, 3, 186, 8, H, 77, { wmin: 18, wmax: 44, stacks: 0.2 });
  slit(S, 300, 160, 3, 4); slit(S, 20, 156, 3, 4);
  return (T) => { let q = 0; for (const z of S.louv) louv(T, z, 9 + q++);
    for (const [x0, y0, x1, y1] of S.vents) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y); if ((x - x0) % 7 !== 0 && (c === Dp[2] || c === Dp[1])) T.px(x, y, y === y0 ? (c === Dp[2] ? Dp[1] : Dp[0]) : Dp[0]); }
    for (const [x, w, top] of S.st) { sface(T, x, w, top, H); for (const by of [top + 14]) for (let xx = x; xx < x + w; xx++) if (T.get(xx, by) === Dp[1] || T.get(xx, by) === Dp[2]) T.px(xx, by, Dp[0]); }
    bank(T, 150, 320, 30, 3); bank(T, 392, 490, 24, 5, 2.1);
    S.st.forEach(([x, w, top], i) => steam(T, x + w / 2, top - 4, Math.max(20, top - 34), { seed: 11 + i, drift: -0.4, r0: 3, r1: 8, base: 2.6, step: 6, R: St }));
    S.pl.forEach(([x, y, s], i) => steam(T, x, y, 26 * s + 10, { seed: 31 + i, drift: -0.3, r0: 3 * s + 1, r1: 9 * s + 2, base: 2.4, step: 5, R: St })); }; });

// 18: a far hillside of terrace walls faced to us stepping in toward two crests, flights zig-zagging up across their faces, houses along every coping, nearer roofs
// the hill rises to two crests (wrapping distance, so it tiles) and the terraces are cut into it at UNEVEN heights (16..28), so each platform is shorter than
// the one under it and the walls step in toward the crests: never a shelf of equal lines across the strip
const crest = (x, c, sl, sr) => { let d = x - c; if (d > W / 2) d -= W; if (d < -W / 2) d += W; const dd = d / (d < 0 ? sl : sr); return Math.exp(-dd * dd); };
const silStairhill = silStrip(224, (S, T, H) => { const hill = (x) => 184 - 136 * crest(x, 150, 128, 64) - 108 * crest(x, 396, 58, 104) + (pn(x, 64, 52) - 0.5) * 22 + (pn(x, 16, 54) - 0.5) * 7, lv = [44, 66, 92, 108, 132, 150, 170, 192];
  for (let x = 0; x < W; x++) S.rect(x, Math.round(Math.max(24, hill(x))), x + 1, H, 4);
  const fl = [];
  for (const [x, sg] of [[96, 1], [196, -1], [372, 1], [440, -1]]) { let sx = x, s = sg; for (let k = lv.length - 1; k > 0; k--) { if (hill(sx) > lv[k - 1] - 8 || hill(sx + s * 26) > lv[k - 1] - 8) break; const ex = sx + s * 24; fl.push([sx, lv[k], ex, lv[k - 1]]); sx = ex + s * 3; s = -s; } }
  const keep = (x, w, k) => fl.some(([a, ya, b, yb]) => (ya === lv[k] || yb === lv[k]) && x + w > Math.min(a, b) - 3 && x < Math.max(a, b) + 3);
  const k0 = terraced(S, hill, lv, 81, { vw: 2, vh: 1, keep, dens: 0.72, gap: 10, lit: 0.04, jit: 16 });
  for (const [xa, ya, xb, yb] of fl) ribbon(S, xa, ya, xb, yb, 1);
  roofs(S, 3, 206, 8, H, 93, { wmin: 20, wmax: 50, stacks: 0.3, gaps: 0.15 });
  return (T) => copings(T, k0, lv, Dp[2], Dp[3], 9, false); });

export const ITEMS = [
  { k: 'par_sil_lofts', title: 'Silhouette: louvred drying lofts against the sky, ridge ventilators, hoist beams out of the gable ends, square stacks', paint: silLofts },
  { k: 'par_sil_castle', title: 'Silhouette: the terraces climbing the hill to the castle on its crag, a flight up every retaining wall', paint: silCastle },
  { k: 'par_sil_skeins', title: 'Silhouette: skein frames over the rooftops, twisted hanks hung in batches, their dyes just showing in the dark', paint: silSkeins },
  { k: 'par_sil_lanterns', title: "Silhouette: the Lantern Watch's galleried towers over the roofs, each lantern room a dim warm cage, great lanterns on crooks", paint: silLanterns },
  { k: 'par_sil_steam', title: 'Silhouette: the Dye Works roofscape, open boiler sheds with coppers under them, a loft and square stacks, plumes into rolling banks of steam', paint: silSteam },
  { k: 'par_sil_stairhill', title: 'Silhouette: a far hillside of terrace walls faced to us, flights zig-zagging up across their faces, houses along every coping', paint: silStairhill },
];
