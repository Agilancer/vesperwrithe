// Bone Yards parallax, part C (roster in _parallax_a.mjs): the dead-house range, the lych-gate wall, and the two interiors (the pyre house, the charnel).
import * as P from './_parallax_kit.mjs';
const { K, W, strip, room, far, Bz, graveRow, pn, fb, at, hash, flint, flush, ashlar, band, quoins, slates, gable, yew, yewCol, deadHouse, bierHouse, lychEnd, urn, turf, doorway, darkIn, archTop, brick, soot, ashHeap, lantern, headstone, ironCross, bell,
  Dp, St, Lm, Ea, Gr, Lf, Wd, Ir, Sk, Cd, Mi, As, Bn, Dt, Fl, Hl, Ru, Gb } = P;

// 11: the dead-house and the bier-house behind their yard wall with its cart arch
export const deadHouseRow = strip(224, { top: 0.7, bot: 4.2, stars: 36, wisps: [[48, 150, 300, 4]] }, (c, H) => { const yb = H - 6;
  c.layer(0.55, (B) => { yew(B, 300, yb - 20, { h: 120, w: 140, tw: 28, th: 30, seed: 6, limbs: [] }); yewCol(B, 494, yb - 20, 100, 24, { seed: 5 }); });
  c.layer(0.24, (B) => { deadHouse(B, 20, yb, { w: 196, h: 104, rr: 26, hip: 12, seed: 91, door: 78, vents: [146, 186] }); bierHouse(B, 390, yb, { w: 98, h: 90, dw: 54, dh: 76, seed: 101 });
    // the yard wall between them with a cart arch (a dark way through, 64 tall)
    const wx0 = 226, wx1 = 334; flint(B, wx0, yb - 52, wx1, yb, { seed: 7, ref: yb, gal: true }); band(B, wx0 - 1, wx1 + 1, yb - 55, 3, { b: 1.4 }); ashlar(B, 250, yb - 44, 258, yb, { ch: 8, bw: 8, b: 1.2 }); ashlar(B, 302, yb - 44, 310, yb, { ch: 8, bw: 8, b: 1.5 }); const tf = K.voussoirs(B, 280, yb - 46, 22, { vw: 7, b: 1.3 }); darkIn(B, 258, yb - 70, 302, yb, tf);
    for (const [a, b] of [[0, 20], [446, 512]]) { flint(B, a, yb - 40, b, yb, { seed: a + 3, ref: yb }); band(B, a - 1, b + 1, yb - 43, 3, { b: 1.4 }); }
    turf(B, 0, W, yb, H, { flat: true }); });
  c.mist(H - 2, 12, { k: 0.45, seed: 2 }); });

// 12: the boundary wall round the wrap: knapped flint with a FLUSHWORK frieze under its saddleback coping (pale freestone tracery set flush in black knapped flint:
// panels of two pointed lights, never a chequer), freestone piers with gableted caps, the lych-gate end-on in it (its passage dark between the posts), yews over the coping
function flushPanels(B, x0, x1, y0, y1, o = {}) { const pw = o.pw ?? 32, h = y1 - y0, sd = o.seed ?? 5, sp = 7; // lights spring 7 under the top rail
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const lx = (((x - x0) % pw) + pw) % pw, ly = y - y0, p = Math.floor((x - x0) / pw); let stone = lx < 2 || ly < 2 || ly >= h - 2 || lx === pw / 2 - 1 || lx === pw / 2;
    if (!stone) { const lc = lx < pw / 2 ? pw / 4 + 0.5 : pw * 3 / 4 + 0.5, hw = pw / 4 - 1.5, dx = Math.abs(lx + 0.5 - lc); if (ly < sp + 1) { const ay = 2 + (sp - 1) * (1 - Math.sqrt(Math.max(0, 1 - ((hw - dx) / hw) ** 2 * 0))) - 0; const top = 2 + Math.round((sp - 1) * Math.pow(dx / hw, 1.6)); if (ly < top) stone = 'sp'; else if (ly < top + 2) stone = true; } }
    let c; if (stone === true) c = at(Lm, (ly === 0 || ly === h - 2 ? 1.6 : 1.0) + (lx === 1 || lx === pw / 2 ? 0.4 : 0) - (ly === h - 1 ? 0.8 : 0));
    else { const hv = hash((x >> 2) + p * 3, y >> 2, sd), j = ((x + (y >> 2) * 3) & 3) === 0 || (y & 3) === 3; c = j ? Dp[0] : stone === 'sp' ? at(St, 1 + (hv > 0.7 ? 0.6 : 0)) : at(St, 1.2 + (hv > 0.8 ? 0.8 : hv < 0.3 ? -0.5 : 0) + ((y & 3) === 0 ? 0.6 : 0)); } // knapped flint, squared and fitted, in the lights and spandrels
    B.px(x, y, c); } }
export const lychgateWall = strip(224, { top: 0.7, bot: 4.1, stars: 40, wisps: [[30, 110, 120, 7]] }, (c, H) => { const yb = H - 4, wt = yb - 46;
  c.layer(0.6, (B) => { K.bellTower(B, 120, wt + 10, { w: 56, h: 170, seed: 4 }); });
  c.layer(0.4, (B) => { for (const [x, h] of [[40, 130], [186, 120], [330, 140], [470, 110]]) yewCol(B, x, wt + 4, h, 28, { seed: x }); yew(B, 410, wt + 4, { h: 130, w: 130, tw: 26, th: 30, seed: 9, limbs: [] }); });
  c.layer(0.12, (B) => { flint(B, 0, wt + 18, W, yb, { seed: 3, ref: yb, period: W, ch: 6 }); flushPanels(B, 0, W, wt, wt + 18, { pw: 32 });
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) B.px(x, wt - 6 + j, at(Lm, j === 0 ? 2.2 : j === 5 ? 0.3 : 1.3 + (j < 2 ? 0.4 : 0) - ((x % 32) === 31 ? 1 : 0))); // the saddleback coping in 32 px stones
    for (let x = 0; x < W; x++) B.px(x, wt, K.lit(B.get(x, wt), -1)); // its shadow on the frieze
    for (const px of [96, 224, 352, 480]) { ashlar(B, px - 7, wt - 6, px + 7, yb, { ch: 8, bw: 14, b: 1.2 }); B.rect(px - 9, wt - 12, 18, 6, (x, y) => at(Lm, y === wt - 12 ? 2.2 : 1.3 + (x === px + 8 ? 0.7 : 0))); K.flatTri(B, px - 9, px + 9, wt - 12, 8, { b: 1.3 }); }
    lychEnd(B, 288, yb, { w: 60, tb: 88, rise: 38 }); });
  c.mist(H - 2, 10, { k: 0.35, seed: 6 }); });

// 13: inside a pyre house (period 512): two broad PYRE BEDS of freestone, each under a great FLINT SMOKE HOOD on corbels that draws up into a flue out of the room; the
// left bed alight (charred billets, embers in 2 x 2 clusters on the ash), the right one raked cold (ash only); soot-black flint walls, a louvred vent, an urn shelf, the
// rake and slice stood against the wall between; ash on the stone flags. No brick.
export const pyreInterior = room(256, { t: 0 }, (T, H) => { const yb = H - 10;
  flint(T, 0, 0, W, yb, { seed: 9, ref: yb, period: W, dk: -0.6, mort: 0, damp: false }); const BLK = new Map([[Lm[0], Dp[3]], [Lm[1], Lm[0]], [Lm[2], Lm[0]], [Lm[3], Lm[1]], [Bn[0], Dp[3]], [Bn[1], Bn[0]], [Bn[2], Bn[0]], [Bn[3], Bn[0]], [St[4], St[3]], [St[5], St[3]], [St[6], St[4]], [St[7], St[4]]]); T.map(0, 0, W, yb, (cc) => BLK.get(cc)); // mortar, rinds and gleams fired black
  for (let y = 0; y < 34; y++) for (let x = 0; x < W; x++) { const e = 22 + Math.round((K.vnoise(x / 14, 0, 5) - 0.5) * 16); if (y < e) T.px(x, y, K.lit(T.get(x, y), -1)); } // the smoke that gathers under the roof
  for (const [cx, lit, sd] of [[128, true, 1], [384, false, 2]]) { const hb = yb - 92, hw0 = 98, ht = yb - 160, hw1 = 34; // the hood: from its lintel at 104 up to the flue
    const hx = (y) => hw1 + (hw0 - hw1) * (y - ht) / (hb - ht); flint(T, cx - hw1, 0, cx + hw1, ht, { seed: sd + 20, ref: ht, dk: -0.4, mort: 0, period: W }); T.map(cx - hw1, 0, cx + hw1, ht, (cc) => BLK.get(cc));
    T.clip((x, y) => Math.abs(x + 0.5 - cx) < hx(y), () => { flint(T, cx - hw0, ht, cx + hw0, hb, { seed: sd + 30, ref: hb, dk: -0.2, mort: 0 }); T.map(cx - hw0, ht, cx + hw0, hb, (cc) => BLK.get(cc)); });
    for (let y = 0; y < hb; y++) { const e = y < ht ? hw1 : hx(y), q = y < ht ? 0 : (y - ht) / (hb - ht); for (let x = Math.round(cx - e); x < cx + e; x++) T.px(x, y, K.lit(T.get(x, y), q > 0.45 || (q > 0.2 && hash(x >> 2, y >> 1, sd) < (q - 0.2) * 4) ? -2 : -1)); for (let k = 1; k <= 7; k++) { const x = Math.round(cx - e) - k; T.px(x, y, K.lit(T.get(x, y), k < 4 ? -2 : -1)); } } // the hood and flue soot-black, heaviest over the mouth, standing out from the wall (their shadow on its left)
    for (let y = 0; y < hb; y++) { const e = y < ht ? hw1 : hx(y), j = Math.floor((y + 3) / 8), qw = j % 2 ? 7 : 4; for (const s2 of [-1, 1]) for (let k = 0; k < qw; k++) { const x = Math.round(cx + s2 * e) + (s2 < 0 ? k : -1 - k); T.px(x, y, at(Lm, (s2 > 0 ? 1.2 : 0.5) + (k === 0 ? (s2 > 0 ? 0.7 : -0.5) : 0) - (y < 40 ? 0.5 : 0) - ((y + 3) % 8 === 0 || k === qw - 1 ? 0.9 : 0))); } } // freestone quoins up its edges, long and short in turn, jointed every 8
    for (let y = hb; y < hb + 8; y++) for (let x = cx - hw0 - 6; x < cx + hw0 + 6; x++) T.px(x, y, at(Lm, y === hb ? 1.6 : y === hb + 7 ? -1 : 0.7 + ((x - cx + 600) % 26 === 0 ? -0.8 : 0) + (x >= cx + hw0 + 4 ? 0.5 : 0))); // the lintel in long stones
    for (const s2 of [-1, 1]) for (let k = 0; k < 3; k++) { const x0 = s2 < 0 ? cx - hw0 - 6 + k * 2 : cx + hw0 + 6 - 8 - k * 2; T.rect(x0, hb + 8 + k * 4, 8, 4, (x, y) => at(Lm, y === hb + 8 + k * 4 ? 1.3 : 0.5)); } // the stepped corbels
    for (let y = hb + 8; y < hb + 20; y++) for (let x = cx - hw0 + 4; x < cx + hw0 - 4; x++) if (y < hb + 8 + Math.max(0, 12 - Math.abs(x - cx) * 0.02 * 0)) T.px(x, y, K.lit(T.get(x, y), y < hb + 14 ? -2 : -1)); // the hood's shadow on the wall under it
    // the bed: freestone kerb blocks 22 high, an iron grate frame on it, the pyre on the grate
    const bw = 84; ashlar(T, cx - bw, yb - 22, cx + bw, yb, { ch: 11, bw: 28, b: 0.8, seed: sd }); T.hline(cx - bw, cx + bw - 1, yb - 22, Lm[1]); T.rect(cx - bw + 2, yb - 25, bw * 2 - 4, 3, (x, y) => at(Ir, y === yb - 25 ? 2.6 : 1.4)); for (let x = cx - bw + 6; x < cx + bw - 4; x += 12) T.rect(x, yb - 28, 2, 3, Ir[2]);
    for (let x = cx - bw + 4; x < cx + bw - 4; x++) { const u = (x + 0.5 - cx) / (bw - 4), top = yb - 25 - Math.round((lit ? 16 : 9) * Math.pow(Math.max(0, 1 - Math.abs(u) ** 2), 0.7) * (0.9 + 0.1 * hash(x >> 2, 1, sd))); // the ash bed on the grate
      for (let y = top; y < yb - 25; y++) T.px(x, y, at(As, (y === top ? 2.2 : 1.4) - (y > top + 6 ? 0.6 : 0) + (u > 0.3 && y < top + 2 ? 0.4 : 0))); }
    if (lit) { for (const [dx, dy, len] of [[-58, 30, 34], [-20, 36, 40], [16, 33, 38], [44, 29, 30], [-40, 41, 28], [2, 44, 30]]) { const y = yb - dy; for (let i = 0; i < len; i++) for (let j = 0; j < 4; j++) T.px(cx + dx + i, y + j, at(Wd, j === 0 ? 1.2 : j === 3 ? 0 : 0.6)); T.rect(cx + dx + len - 2, y, 2, 4, Dp[1]); } // charred billets laid across
      T.L.push((TT) => { for (let k = 0; k < 14; k++) { const ex = cx - 66 + Math.floor(hash(k, 1, sd) * 132), ey = yb - 30 - Math.floor(hash(k, 2, sd) * 14); if (TT.get(ex, ey) >>> 24 === 0) continue; const c0 = hash(k, 3, sd) > 0.6 ? Fl[1] : Fl[0]; TT.rect(ex, ey, 2, 2, c0); if (hash(k, 4, sd) > 0.5) TT.rect(ex + 2, ey + 1, 2, 2, Hl[3]); } }); } // embers in 2 x 2 clusters
    else { const rx = cx + 60; for (let i = 0; i < 70; i++) { const x = Math.round(rx + 24 - i * 0.34), y = yb - 1 - i; T.px(x, y, at(Ir, 1.8)); T.px(x + 1, y, Ir[1]); } T.rect(rx - 4, yb - 74, 12, 2, Ir[2]); for (let i = 0; i < 4; i++) T.rect(rx - 4 + i * 3, yb - 72, 1, 3, Ir[1]); } // the cold bed's rake leant on the hood's corbel
  }
  for (const sx of [0, 256]) { for (let y = 30; y < 74; y++) for (let x = sx - 10; x < sx + 10; x++) T.px(x, y, (y - 30) % 5 < 2 ? Dp[0] : at(Wd, (y - 30) % 5 === 2 ? 1.6 : 1)); // oak louvres over the dark
    for (const s2 of [-1, 1]) ashlar(T, s2 < 0 ? sx - 15 : sx + 10, 30, s2 < 0 ? sx - 10 : sx + 15, 74, { ch: 8, bw: 5, b: 0.9, seed: s2 + 3 }); T.rect(sx - 16, 24, 32, 6, (x, y) => at(Lm, y === 24 ? 1.6 : 0.8 + (x === sx + 15 ? 0.6 : 0))); T.rect(sx - 16, 74, 32, 3, (x, y) => at(Lm, y === 74 ? 1.6 : 0.4)); }
  { const sx = 256; T.rect(sx - 22, yb - 106, 44, 4, (x, y) => at(Wd, y === yb - 106 ? 2.6 : 1.4)); for (const dx of [-17, 16]) T.rect(sx + dx - 1, yb - 102, 3, 6, Ir[2]); for (let i = 0; i < 4; i++) urn(T, sx - 15 + i * 10, yb - 106, i % 4, 1.0); }
  for (const [sx, dx, len, kind] of [[0, -6, 66, 'rake'], [0, 6, 58, 'slice']]) { const ty = yb - len; T.rect(sx + dx, ty, 2, len, at(Ir, 1.8)); T.px(sx + dx + 1, ty, Ir[3]); if (kind === 'rake') { T.rect(sx + dx - 5, ty - 2, 12, 2, Ir[2]); for (let i = 0; i < 4; i++) T.rect(sx + dx - 5 + i * 3, ty - 5, 1, 3, Ir[1]); } else T.rect(sx + dx - 3, ty - 5, 8, 5, at(Ir, 2)); } // stood on the floor, heads up
  for (let x = 0; x < W; x++) for (let y = yb; y < H; y++) T.px(x, y, y === yb ? at(St, 3) : at(St, 2 - (y - yb) * 0.12 + ((x % 31) === 30 ? -1 : 0))); // the stone flags
  for (const [x, w, h] of [[30, 26, 5], [236, 30, 6], [300, 20, 4], [488, 24, 5]]) ashHeap(T, x, yb + 1, w, h, { seed: x, b: 1.6 });
  for (const l of T.L) l(T); });

// 14: inside the charnel (period 512): a FLINT ARCADE of four bays of unequal span (152, 112, 136, 112) on freestone piers, segmental arches on imposts; in each bay an oak
// rack of three shelves with COFFINS lying on them (70 x 22: plinth, body with three drop handles, a studded lid with its name plate; a child's coffin; some under a
// black-violet pall with a braid hem), lamp smoke under the vault, a Watch lantern on one pier (dark)
function coffin(T, x, yb, len = 70, h = 22, o = {}) { const b = o.b ?? 1.4, lid = 6, sd = o.seed ?? x, head = o.head ?? (hash(sd, 1, 9) > 0.5 ? 1 : -1), drop = Math.round(h * 0.24); // the head end stands taller: the lid falls toward the foot
  const topAt = (i) => yb - h + Math.round(drop * (head > 0 ? i / (len - 1) : 1 - i / (len - 1)));
  for (let i = 0; i < len; i++) { const ty = topAt(i); for (let y = ty; y < yb; y++) { const j = y - ty, fromB = yb - 1 - y, inLid = j < lid, plinth = fromB < 3; if ((i === 0 || i === len - 1) && (j < 1 || fromB === 0)) continue; // the lid's ends and the plinth's toe are eased
      let t = b + (j === 0 ? 1.2 : j === 1 ? 0.4 : j === lid - 1 ? -1.1 : j === lid ? 0.5 : plinth ? (fromB === 2 ? 0.6 : -0.6) : 0) + (i === len - 1 ? 0.6 : i === 0 ? -0.6 : 0);
      if (!inLid && !plinth && j === lid + 6 && hash(i >> 3, 2, sd) > 0.5) t -= 0.4; T.px(x + i, y, at(Wd, t)); } } // one long grain line, never panels
  for (let i = 3; i < len - 3; i += 4) T.px(x + i, topAt(i) + 3, Bz[4]); // the lid's row of brass studs
  const pc = Math.round(len / 2), px = x + pc - 6, py = topAt(pc) + 1; T.rect(px, py, 12, 4, (xx, yy) => at(Bz, yy === py ? 4 : 3 - ((xx - px) % 3 === 1 && yy === py + 2 ? 1.5 : 0))); // the name plate on the lid, lettered
  for (const hx of [x + 8, x + pc - 2, x + len - 13]) { const hy = yb - 9; T.rect(hx, hy, 5, 1, Ir[3]); T.px(hx, hy + 1, Ir[2]); T.px(hx + 4, hy + 1, Ir[2]); T.rect(hx + 1, hy + 2, 3, 1, Ir[1]); } // the drop handles
  return topAt; }
function pall(T, x, yb, len, h, sd = 1) { const topAt = coffin(T, x, yb, len, h, { b: 1.2, seed: sd, head: 1 }); // a pall thrown over a coffin: black-violet cloth over its shoulders, falling in folds past both ends to a braided hem
  const folds = []; for (let fx = -3 + Math.floor(hash(sd, 1, 4) * 5); fx < len + 3; fx += 6 + Math.floor(hash(fx, 2, sd) * 7)) folds.push(fx);
  for (let i = -4; i < len + 4; i++) { const ty = (i < 0 ? topAt(0) + 2 - i * 2 : i >= len ? topAt(len - 1) + 2 + (i - len + 1) * 2 : topAt(i)) - 1; for (let y = ty; y < yb - 2; y++) { const fd = folds.some((f) => f === i), fl = folds.some((f) => f + 1 === i);
      T.px(x + i, y, at(As, (y === ty ? 1.2 : 0.2) + (fd ? 0 : fl ? 0.9 : 0) + (i >= len + 2 || i < -2 ? -0.4 : 0))); } }
  for (let i = -4; i < len + 4; i++) { T.px(x + i, yb - 2, Bz[3]); if (((i + 4) % 3) !== 2) T.px(x + i, yb - 1, Bz[2]); } } // the hem's braid and its fringe
export const charnelShelves = room(256, { t: 0 }, (T, H) => { const yb = H - 8, bays = [152, 112, 136, 112], ys = 92;
  flint(T, 0, 0, W, yb, { seed: 13, ref: yb, period: W, ch: 7, dk: -0.3 }); T.map(0, 0, W, yb, (cc) => (cc === Lm[1] ? Lm[0] : cc === Lm[2] ? Lm[1] : null)); // the flint, its mortar darkened by lamp smoke
  for (let y = 0; y < 44; y++) for (let x = 0; x < W; x++) if (y < 30 + (K.vnoise(x / 18, 2, 7) - 0.5) * 22) T.px(x, y, K.lit(T.get(x, y), -1)); // smoke under the vault
  let px = 0; const piers = []; for (const bw of bays) { piers.push(px); const cx = px + bw / 2, hw = bw / 2 - 12, rise = Math.round(hw * 0.42);
    for (let y = ys; y < yb; y++) for (let x = Math.round(cx - hw); x < cx + hw; x++) T.px(x, y, K.lit(T.get(x, y), x < cx - hw + 4 ? -2 : -1)); // the bay's recess in shadow, deepest under its left reveal
    const tf = archTop('round', cx, hw, ys, { rise }); for (let y = ys - rise; y < ys; y++) for (let x = Math.round(cx - hw); x < cx + hw; x++) if (y >= tf(x)) T.px(x, y, K.lit(T.get(x, y), -1)); K.voussoirs(T, cx, ys, hw, { rise, vw: 8, b: 0.6, seed: bw, sw: 9, imp: false });
    // the rack: oak uprights at the reveals and three shelves, coffins on each
    const rx0 = Math.round(cx - hw) + 3, rx1 = Math.round(cx + hw) - 3; for (const ux of [rx0, rx1 - 4]) T.rect(ux, 120, 4, yb - 120, (x) => at(Wd, 1.3 + (x === ux + 3 ? 0.9 : x === ux ? -0.6 : 0)));
    for (let s = 0; s < 3; s++) { const sy = yb - 6 - s * 36; T.rect(rx0 - 2, sy, rx1 - rx0 + 4, 4, (x, y) => at(Wd, y === sy ? 2.4 : y === sy + 3 ? 0.6 : 1.3)); const inner = rx1 - rx0 - 8, k = hash(bw, s, 3);
      const lay = inner >= 144 ? [[70, 0], [70, 74]] : inner >= 116 ? [[70, 0], [42, 74]] : [[70, Math.floor((inner - 70) * (k > 0.5 ? 1 : 0))]]; // two coffins, a coffin and a child's, or one
      lay.forEach(([len, off], i) => { const cx2 = rx0 + 4 + off, hh = len < 60 ? 16 : 22; if (len < 60 || hash(bw + i, s, 5) > 0.22) coffin(T, cx2, sy, len, hh, { b: 1.1 + hash(i, s + bw, 7) * 0.6, seed: bw * 3 + s * 7 + i }); else pall(T, cx2, sy, len, hh, bw + s); }); }
    px += bw; }
  for (const p of piers) { ashlar(T, p - 10, 0, p + 10, yb, { ch: 9, bw: 20, b: 0.4, lit: 0.7, seed: p }); for (let y = 0; y < yb; y++) { T.px(p - 10, y, Dp[2]); T.px(p + 9, y, Lm[1]); } T.rect(p - 12, ys, 24, 4, (x, y) => at(Lm, y === ys ? 1.6 : y === ys + 3 ? -1 : 0.4)); } // the piers and their imposts
  T.rect(262, 88, 4, 3, Ir[2]); T.rect(264, 91, 1, 6, Ir[2]); lantern(T, 264, 100, { lit: false });
  for (let x = 0; x < W; x++) for (let y = yb; y < H; y++) T.px(x, y, y === yb ? at(St, 3) : at(St, 1.6 + ((x % 37) === 36 ? -1 : 0) - (y - yb) * 0.1)); });

export const ITEMS = [
  { k: 'par_dead_house', title: 'The dead-house and bier-house range', paint: deadHouseRow },
  { k: 'par_lychgate_wall', title: 'The flushwork wall and its lych-gate', paint: lychgateWall },
  { k: 'par_pyre_interior', title: 'Inside a pyre house', paint: pyreInterior },
  { k: 'par_charnel_shelves', title: 'Inside the charnel: racks of coffins in a flint arcade', paint: charnelShelves },
];
