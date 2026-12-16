// The Drowned Wharf parallax, 18 strips, 512 wide (12 OPAQUE architectural strips: their bottom row and top-left corner are opaque, used as r.par far layers and
// as r.bands back walls; 6 alpha SILHOUETTES over open sky, each standing on an opaque foot of still water). Roster (key, title, size, what and why):
//  A  par_drowned_row     512x256  warehouses leaning in black silt to their first-floor sills, loophole stacks, hoist ends, water mirroring them: THE wharf
//  A  par_net_lofts       512x256  tall tarred net-lofts on a shingle hard, nets drying on net-horses between them, a pulled-up punt: the fishing quarter
//  A  par_sluice_house    512x240  the sluice house: THE GREAT WHEEL (the one design) over an oak-framed storey, a crib of tarred baulks on piles, three sluices
//  A  par_water_gate      512x240  the water-gate in the city wall: oak gate-frame, portcullis raised, a boom chain on floats across still water, river towers
//  B  par_boat_shed       512x224  inside a boat-shed: a hull in frame on the stocks (keel blocks, ribs, shores), trusses, a hull-plank back wall
//  B  par_river_wall      512x192  the river wall: coping, bollards, iron rungs, fenders and cramps over a sunk barge awash at its moorings
//  B  par_warehouse_hold  512x240  inside a drowned warehouse: posts on bolsters, a trap and hoist ropes, bales, open loopholes on the moon, standing water
//  B  par_fish_market     512x208  the closed fish-market arcade: posts and arched knee braces, stall flaps down, fish boxes, a beam scale hung high
//  C  par_lock_wall       512x224  a lock wall: a stair cut into the stone, hand-hold chains in swags, a balance beam over the coping, the lock half empty
//  C  par_salt_store      512x208  inside the salt store: ranks of herring barrels on stepped stages, salt heaps and shovels, salt-bloomed sheathing
//  C  par_ropewalk        512x160  inside the long low ropewalk: strands carried on T-stakes the whole length, the jack wheel, the top, coils
//  C  par_gate_tower      512x256  inside the sluice-gate tower: oak galleries and ladders, the great chains rising to the drum, counterweight boxes
//  D  par_sil_masts       512x240  silhouette: the masts and rigging of sunk ships listing against the moon, hulls awash
//  D  par_sil_city_wall   512x224  silhouette: the city wall's river towers and water-gate, the castle on its crag far beyond
//  D  par_sil_cranes      512x224  silhouette: a treadwheel crane, a jib crane and a travelling gantry over low warehouses
//  D  par_sil_far_bank    512x176  silhouette: the far bank's roofs, a spire and a mill over a wide band of still water
//  D  par_sil_piles       512x200  silhouette: a forest of drowned piles and a broken jetty in three depths of river mist
//  D  par_sil_wheel_rim   512x256  silhouette: the great wheel's rim, pegs and spokes rising over the sluice-house roofs against the moon
// Part A: the four exterior strips that carry the district's identity.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, pwin, ember, Cv, at, hash, pn, lit, Dp, St, Cd, Sk, Mi, Wt, Mo, Ir, Bk, Ea, Wd, Lf, Gr, Rb, Rg, Bn, Sl, Dt, Ru } = P;

// copy a painted canvas into a strip, each row shifted by its height over yRef times `lean` (a racked timber frame settling in the silt)
export function shearInto(B, S, yRef, lean, dx = 0) { for (let y = 0; y < S.h; y++) { const sh = Math.round((yRef - y) * lean) + dx; for (let x = 0; x < S.w; x++) { const c = S.d[y * S.w + x]; if (c >>> 24) B.px(x + sh, y, c); } } }
// a riverside warehouse standing on yS (its first-floor sill line): storeys from the bottom up, clinker or boarded, corner posts, floor beams with joist ends,
// a loophole stack (dx), windows [[dx, storey, lit, shutter]], roof 'gable' | 'lucam' (a boxed hoist hood) | 'eave' | 'broken'; returns the canvas for shearing
export function warehouse(o) { const T = new Cv(W, o.H), { x0, w, yS } = o, x1 = x0 + w, st = o.st ?? [84, 80], F = []; let y = yS; for (const h of st) { F.push({ y0: y - h, y1: y }); y -= h + 5; } const top = F[F.length - 1].y0, sd = o.seed ?? 1;
  if (o.clad === 'boards') K.boards(T, x0, top, x1, yS, { seed: sd, bw: 7, b: 1.5 }); else K.strakes(T, x0, top, x1, yS, { seed: sd, ref: yS, b: o.b ?? 1.7 });
  for (let i = 1; i < F.length; i++) { const fy = F[i].y1; K.timber(T, x0 - 3, fy, x1 + 3, fy + 5, { R: Wd, b: 1.6, seed: sd + i, end: true }); for (let x = x0 + 8; x < x1 - 6; x += 14) { T.rect(x, fy + 1, 3, 3, Wd[3]); T.px(x + 2, fy + 1, Wd[4]); } }
  K.timber(T, x0, top, x0 + 6, yS, { R: Bk, b: 1.9, seed: sd + 5 }); K.timber(T, x1 - 6, top, x1, yS, { R: Bk, b: 1.9, seed: sd + 6 });
  if (o.lh !== undefined) { const cx = x0 + o.lh; F.forEach((f, i) => { if (i === 0 && o.lowLoop === false) return; K.loophole(T, cx, f.y1, { w: 36, h: 60, sill: 8 }); }); }
  for (const [dx, si, lt, sh] of o.wins ?? []) { const f = F[si]; pwin(T, x0 + dx, f.y1 - 42 - 30, 22, 30, { lit: lt, shutter: sh }); }
  const cx = x0 + (o.lh ?? w / 2);
  if (o.roof === 'gable') { K.gable(T, x0 - 4, x1 + 4, top, o.rise ?? 44, { fill: o.gfill ?? 'boards', seed: sd + 9 }); if (o.lh !== undefined) { const ey = top - 16; T.rect(cx - 4, ey, 9, 8, Wd[2]); T.hline(cx - 4, cx + 4, ey, Wd[4]); T.vline(cx + 4, ey + 1, ey + 7, Wd[3]); T.rect(cx - 2, ey + 2, 3, 3, Wd[1]); K.block(T, cx, ey + 8, 7); K.rope(T, cx - 1, ey + 18, cx - 1, top + 30, 0); K.rope(T, cx + 2, ey + 18, cx + 2, top + 18, 0); K.hook(T, cx - 1, top + 30); } }
  else if (o.roof === 'lucam') { K.eave(T, x0 - 6, x1 + 6, top - 6, 6); const lw = 36, lx = Math.round(cx - lw / 2), ly = top - 20; K.boards(T, lx, ly, lx + lw, top + 12, { seed: sd + 3, bw: 5, b: 1.6 }); K.timber(T, lx, ly, lx + 3, top + 12, { R: Bk, b: 1.6 }); K.timber(T, lx + lw - 3, ly, lx + lw, top + 12, { R: Bk, b: 2.2 }); K.gable(T, lx - 3, lx + lw + 3, ly, 14, { seed: sd + 4, bw: 5 }); K.timber(T, lx - 2, top + 12, lx + lw + 2, top + 16, { R: Wd, b: 2 });
    K.block(T, cx, top + 16, 7); K.rope(T, cx - 1, top + 26, cx - 1, top + 50, 0); K.rope(T, cx + 2, top + 26, cx + 2, top + 38, 0); K.hook(T, cx - 1, top + 50); }
  else if (o.roof === 'broken') { K.eave(T, x0 - 5, x1 + 5, top - 5, 5); for (let i = 0; i < 6; i++) { const rx = x0 + 10 + i * Math.round((w - 20) / 5), rh = 14 + Math.round(hash(i, 1, sd) * 26); K.brace(T, rx, top - 4, rx + (i < 3 ? 10 : -10), top - 4 - rh, 4, { R: Bk, b: 1.6 }); } K.timber(T, x0 + 6, top - 34, x0 + 40, top - 30, { R: Bk, b: 1.6 }); }
  else K.eave(T, x0 - 6, x1 + 6, top - 6, 6);
  T.top = top; T.F = F; return T; }
// far roofs across the water: small flat fronts and gables in a row, a few tiny dim panes (painted after the fog)
export function farRoofs(B, yb, o = {}) { const sd = o.seed ?? 3; let x = o.x0 ?? 0; const end = (o.x0 ?? 0) + W;
  while (x < end) { const w = 26 + Math.floor(hash(x, 1, sd) * 46), h = (o.h0 ?? 26) + Math.floor(hash(x, 2, sd) * (o.dh ?? 34)), k = hash(x, 3, sd); K.boards(B, x, yb - h, x + w, yb, { seed: x, bw: 6, b: 1.2 });
    if (k < 0.5) K.gable(B, x - 1, x + w + 1, yb - h, 10 + Math.floor(hash(x, 4, sd) * 12), { seed: x, bw: 6, finial: false, bb: 2 }); else K.eave(B, x - 2, x + w + 2, yb - h - 3, 3);
    if (hash(x, 5, sd) > 0.6) { const px = x + 6 + Math.floor(hash(x, 6, sd) * (w - 14)), py = yb - h + 8 + Math.floor(hash(x, 7, sd) * Math.max(1, h - 20)); B.L.push((T) => ember(T, px, py, 4, 6, { dim: 1 })); }
    x += w; } }
// a silt mound slumped against a wall's foot: falling to the water line at both ends from `h` over it, black-brown under a wet crest that takes the moon
// in long glints, shell clusters near the crest; no strata
export function mound(B, xa, xb, yW, h, sd = 1) { for (let x = xa; x < xb; x++) { const q = (x - xa) / (xb - xa), p = Math.pow(Math.max(0, Math.sin(q * Math.PI)), 0.55), top = yW - Math.round(h * p * (0.85 + 0.15 * pn(x, 32, sd)));
    for (let y = top; y < yW + 3; y++) { const d = y - top; B.px(x, y, d === 0 ? (pn(x, 16, sd + 2) > 0.55 ? Cd[3] : Cd[2]) : d === 1 ? Dt[1] : d < 4 ? Ea[1] : K.vnoise(x / 30, y / 9, sd) > 0.72 ? Ea[1] : Dt[0]); }
    if (hash(x >> 2, 2, sd) > 0.8 && (x & 3) === 0 && top < yW - 6) { const y = top + 3 + Math.floor(hash(x, 3, sd) * 4); B.px(x, y, Bn[1]); B.px(x + 1, y, Bn[0]); B.px(x, y + 1, Bn[0]); if (hash(x, 4, sd) > 0.5) B.px(x + 2, y + 1, Bn[1]); } } }

// 1: the drowned row: the river backed up and the silt came with it: ground storeys gone, black silt heaped to the first-floor sills, the lower loopholes half choked
export const drownedRow = strip(256, { top: 0.8, bot: 4.3, moon: [436, 36, 10], clouds: [[70, 7, 3, 300, 190], [28, 4, 8, 40, 120]], stars: [120, 26] }, [
  { t: 0.58, fn: (B, H) => farRoofs(B, 212, { seed: 4, h0: 22, dh: 30 }) },
  { mist: [212, 22, 5, 1] },
  { t: 0.16, fn: (B, H) => { const yS = 274;
    shearInto(B, warehouse({ H, x0: 6, w: 120, yS, seed: 1, lh: 64, roof: 'gable', rise: 46, wins: [[24, 0, false, -1], [104, 0, true], [24, 1, false], [104, 1, false, 1]] }), yS, 1 / 40);
    shearInto(B, warehouse({ H, x0: 142, w: 88, yS, seed: 2, lh: 44, roof: 'lucam', b: 1.5, wins: [[16, 0, false], [72, 0, false], [72, 1, false]] }), yS, -1 / 30);
    shearInto(B, warehouse({ H, x0: 246, w: 148, yS, seed: 3, st: [86, 82], clad: 'boards', lh: 100, roof: 'gable', rise: 54, gfill: 'strakes', wins: [[22, 0, false, 1], [52, 0, false], [22, 1, true], [52, 1, false], [134, 0, false], [134, 1, false]] }), yS, 1 / 64);
    shearInto(B, warehouse({ H, x0: 410, w: 94, yS, seed: 4, st: [84, 78], lh: 30, roof: 'broken', wins: [[72, 0, false, -1], [72, 1, false]] }), yS, -1 / 22); } },
  { water: { y: 214, depth: 42, seed: 3 } },
  { t: 0.1, rim: false, fn: (B, H) => { mound(B, -14, 140, 214, 24, 1); mound(B, 130, 246, 214, 20, 2); mound(B, 234, 412, 214, 24, 3); mound(B, 398, 520, 214, 21, 4);
    for (const [cx, h, s] of [[134, 46, 1], [240, 34, 2], [404, 52, 3]]) K.pile(B, cx, 214 - h, 236, { w: 8, tide: 206, top: s === 2 ? 'broken' : 'round', seed: s, b: 1.2 }); } },
]);

// net-lofts: tall narrow tarred towers on the shingle, a door 64 tall at the foot, a loft door with a davit arm, flat steep gables
function loft(B, x0, w, h, yb, o = {}) { const x1 = x0 + w, top = yb - h, sd = o.seed ?? 1; if (o.clad === 'strakes') K.strakes(B, x0, top, x1, yb, { seed: sd, sh: 8, b: 1.5 }); else K.boards(B, x0, top, x1, yb, { seed: sd, bw: 6, b: 1.4 });
  K.timber(B, x0, top, x0 + 4, yb, { R: Bk, b: 1.8 }); K.timber(B, x1 - 4, top, x1, yb, { R: Bk, b: 2 }); K.gable(B, x0 - 3, x1 + 3, top, o.rise ?? Math.round(w * 0.62), { fill: 'boards', bw: 5, seed: sd + 3 });
  const dx = x0 + (o.door ?? w / 2); K.doorway(B, dx, yb, { w: 34, h: 64, j: 5, lh: 6 });
  for (let k = 1; k <= (o.lofts ?? 1); k++) { const ly = yb - 64 - 18 - k * 66 + 66; const r = K.doorway(B, x0 + (o.ld ?? w / 2), ly, { w: 28, h: 56, j: 4, lh: 6, floor: false }); K.timber(B, r.x0 - 6, ly, r.x1 + 6, ly + 4, { R: Wd, b: 2.2 }); if (k === o.lofts && o.davit) { const ax = o.davit > 0 ? r.x1 + 4 : r.x0 - 4, d = o.davit; K.timber(B, Math.min(ax, ax + d * 22), ly - 66, Math.max(ax, ax + d * 22) + 1, ly - 62, { R: Wd, b: 1.8 }); K.brace(B, ax, ly - 40, ax + d * 14, ly - 62, 3, { R: Wd }); K.block(B, ax + d * 18, ly - 62, 6); K.rope(B, ax + d * 18, ly - 52, ax + d * 18, ly - 20, 0); K.hook(B, ax + d * 18, ly - 20); } }
  if (o.win) pwin(B, x0 + o.win[0], yb - o.win[1], 18, 26, { lit: o.win[2] }); }
// a net-horse: two poles and a cross-rail with a net draped over it
function netHorse(B, x0, x1, yb, h, sd) { for (const x of [x0, x1]) K.pole(B, x, yb - h - 6, yb, 4, { R: Rb, b: 1.4 }); K.brace(B, x0, yb - h + 14, x0 + 10, yb - h - 3, 3, { R: Rb, b: 1.4 }); K.timber(B, x0 - 5, yb - h - 6, x1 + 6, yb - h - 2, { R: Rb, b: 1.7 });
  const n = Math.max(2, Math.round((x1 - x0) / 13)); for (let i = 0; i < n; i++) { const dx = x0 + 4 + Math.round((i + 0.5) * (x1 - x0 - 8) / n), len = Math.round(h * (0.45 + 0.25 * hash(i, 2, sd))); K.drape(B, dx, yb - h - 2, 12 + (i % 2) * 4, len, { seed: sd + i, b: 1.8 }); } }
// a punt hauled up on the shingle, seen side-on: a low flat hull, raked ends, a rubbing strake
function punt(B, x0, len, yb, sd = 1) { const h = 14; for (let x = x0; x < x0 + len; x++) { const q = (x - x0) / len, rake = q < 0.12 ? (0.12 - q) / 0.12 : q > 0.88 ? (q - 0.88) / 0.12 : 0, y0 = yb - h, y1 = yb - Math.round(rake * 8); for (let y = y0; y < y1; y++) { const d = y - y0; B.px(x, y, d === 0 ? Rb[2] : d === 1 ? Wd[3] : d === 4 ? Bk[3] : at(Bk, 1.5 + (d > 9 ? -0.6 : 0))); } } }
export const netLofts = strip(256, { top: 0.8, bot: 4.2, moon: [92, 44, 9], clouds: [[64, 6, 11, 130, 220]], stars: [120, 22, 4], mist: [[226, 18, 7, 1]] }, [
  { t: 0.55, fn: (B, H) => farRoofs(B, 226, { seed: 9, h0: 34, dh: 40 }) },
  { mist: [228, 26, 4, 1] },
  { t: 0.16, fn: (B, H) => { const yb = 244;
    loft(B, 4, 72, 168, yb, { seed: 1, lofts: 1, davit: 1, door: 26, ld: 36, win: [56, 120, false] });
    netHorse(B, 96, 140, yb, 92, 3);
    loft(B, 156, 60, 196, yb, { seed: 2, lofts: 2, door: 30, ld: 30, davit: -1 });
    loft(B, 220, 86, 150, yb, { seed: 3, lofts: 1, door: 60, ld: 30, win: [64, 122, true], clad: 'strakes' });
    loft(B, 310, 54, 210, yb, { seed: 4, lofts: 2, door: 27, ld: 27, davit: 1 });
    netHorse(B, 384, 430, yb, 100, 6); punt(B, 372, 68, yb, 2);
    loft(B, 446, 62, 176, yb, { seed: 5, lofts: 1, door: 31, ld: 31 });
    K.shingle(B, 0, W, yb, H, { seed: 4 }); for (let x = 0; x < W; x++) B.px(x, yb, pn(x, 8, 2) > 0.5 ? St[3] : Ea[2]); } },
]);

// a sluice in a stone face: a recess with iron guide channels, the oak leaf shut in them (planks, straps, a lifting eye on its top rail) down into the water
// the sluice house: a crib of tarred baulks on tarred piles (weed beards, barnacles in the joints) with three sluices, their iron-bound tarred leaves in oak
// guides shod with iron, hung on chains; an oak-framed storey with iron knees and braces; and standing proud of it, THE GREAT WHEEL (K.gwWheel, the same
// design as wb_sluice_wheel): grooved tyre with the hauling chain, twelve spokes, ratchet and pawl, the drum winding the main leaf's two chains
export const sluiceHouse = strip(240, { top: 0.9, bot: 4.2, moon: [86, 36, 9], clouds: [[52, 5, 21, 0, 160]], stars: [100, 18, 6] }, [
  { t: 0.58, fn: (B, H) => { farRoofs(B, 200, { seed: 12, h0: 20, dh: 26 }); } },
  { mist: [200, 20, 9, 1] },
  { t: 0.14, fn: (B, H) => { const yW = 226, base = 150, eaveY = 62, tide = 210, cx = 256, cy = 116, R = 104, lc = cx - K.gwR(R).drum + 3;
    // the timber crib: tarred baulks laid level, butt joints staggered with iron dogs across them
    for (let r = 0, y0 = base; y0 < H; r++, y0 += 10) { K.timber(B, 0, y0, W, y0 + 10, { R: Bk, b: 1.5 + (r & 1) * 0.25, seed: r + 20 }); const off = Math.floor(hash(r, 4, 7) * 90);
      for (let x = off; x < W + off; x += 90 + Math.floor(hash(r, x, 3) * 40)) { const xx = x % W; for (let y = y0 + 1; y < y0 + 9; y++) { B.px(xx, y, Bk[0]); B.px(xx + 1, y, Bk[3]); } B.rect(xx - 3, y0 + 3, 8, 2, Ir[1]); B.px(xx - 3, y0 + 3, Ir[2]); } }
    // three sluices: the culvert dark behind, oak guide posts shod with iron, the tarred leaf bound with iron bands, its eyes on chains from the storey above
    const leaves = [[lc + 4, 64, true], [110, 46, false], [404, 46, false]];
    for (const [sx, w, main] of leaves) { const x0 = Math.round(sx - w / 2), x1 = x0 + w, lt = base + (main ? 18 : 26);
      for (let y = base + 1; y < H; y++) for (let x = x0; x < x1; x++) B.px(x, y, at(Dp, y < lt ? 0.3 : 0.6));
      for (const [gx, ix] of [[x0 - 10, 9], [x1, 0]]) { K.timber(B, gx, base - 2, gx + 10, H, { R: Wd, b: 1.3, seed: gx }); for (let y = base; y < H; y++) { B.px(gx + ix, y, Ir[2]); B.px(gx + (ix ? ix - 1 : 1), y, Ir[1]); } for (let y = base + 8; y < H; y += 16) { B.px(gx + 4, y, Ir[2]); B.px(gx + 5, y, Ir[1]); } }
      for (let y = lt; y < H; y++) for (let x = x0; x < x1; x++) { const d = (y - lt) % 8; B.px(x, y, at(Bk, 1.6 + (d === 0 ? 1 : d === 7 ? -1 : 0) + (x >= x1 - 2 ? 0.5 : 0))); }
      for (const by of [lt + 1, lt + 21, lt + 41]) { for (let x = x0; x < x1; x++) { B.px(x, by, Ir[2]); B.px(x, by + 1, Ir[1]); } for (let x = x0 + 4; x < x1 - 2; x += 10) B.px(x, by, Ir[3]); }
      for (const ex of main ? [lc, lc + 9] : [sx]) { B.rect(ex - 2, lt - 5, 5, 5, Ir[1]); B.rect(ex - 1, lt - 4, 3, 2, Dp[0]); K.chainV(B, ex, base, lt - 4, { s: 5, b: 1.3 }); } }
    // tarred piles before the crib, the tide line, weed beards, barnacles in the joints
    for (let x = 24; x < W; x += 46) { if (leaves.some(([sx, w]) => x + 8 > sx - w / 2 - 12 && x - 8 < sx + w / 2 + 12)) continue; K.pile(B, x, base - 10, H, { w: 10, tide, top: 'round', R: Bk, b: 1.7, weed: 12, seed: x }); }
    K.tideLine(B, 0, W, tide, { band: 4, salt: St[2] }); K.weed(B, 0, W, tide + 1, 9, { seed: 9, dens: 0.45 }); K.barnacles(B, 0, W, tide + 3, H, { seed: 4, dens: 0.25 });
    // the oak-framed storey
    for (let y = eaveY; y < base; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Bk, 1.3 + (((x + 3) % 7) === 0 ? -1 : ((x + 3) % 7) === 6 ? 0.6 : 0) + (K.vnoise(x / 9, y / 13, 4) > 0.74 ? -0.4 : 0)));
    K.timber(B, 0, base - 6, W, base, { R: Wd, b: 1.6, seed: 4 }); K.timber(B, 0, eaveY, W, eaveY + 6, { R: Wd, b: 1.7, seed: 5 }); K.timber(B, 0, 104, W, 109, { R: Wd, b: 1.5, seed: 6 });
    for (const px of [0, 72, 144, 360, 432]) { K.timber(B, px, eaveY + 6, px + 9, base - 6, { R: Wd, b: 1.8, seed: px }); K.knee(B, px + 9, eaveY + 6, 9, 1); K.knee(B, px - 1, eaveY + 6, 9, -1); }
    for (const [xa, xb] of [[9, 66], [144, 87], [441, 498]]) K.brace(B, xa, base - 7, xb, 110, 5, { R: Wd, b: 1.5 });
    for (const [cx, lt] of [[108, true], [396, false], [470, false]]) pwin(B, cx, 72, 20, 26, { lit: lt });
    K.doorway(B, 36, base - 6, { w: 36, h: 62, j: 5, lh: 7 });
    K.eave(B, 0, W, eaveY - 6, 6);
    // the great wheel standing proud of the storey, its foot in the pit behind the floor beam: the gate chains off the drum, the drum, the wheel, the hauling chain
    const pit = base - 12; for (const x of [lc, lc + 9]) K.chainV(B, x, cy, pit, { s: 5, b: 1.3 }); K.gwDrum(B, cx, cy, R, { clipY: pit }); K.gwWheel(B, cx, cy, R, { clipY: pit });
    for (const x of [cx - R + 3, cx + R - 4]) K.chainV(B, x, cy + 1, pit, { s: 5, b: 1.3 });
    K.timber(B, cx - R - 14, pit, cx + R + 14, base - 4, { R: Bk, b: 1.9, seed: 8, end: true }); for (const x of [cx - R + 3, cx + R - 4, lc, lc + 9]) { B.rect(x - 4, pit - 2, 9, 3, Ir[1]); B.hline(x - 4, x + 4, pit - 2, Ir[2]); } } },
  { water: { y: 226, depth: 14, seed: 4 } },
]);

// the water-gate: the city wall's great stone curtain under a tarred timber hoarding; an oak gate-frame round the waterway with the portcullis raised into its
// slot (its teeth showing under the hood); river towers with flat conical caps, slits and a forest-green pennant; the flood's tide rings stepped down the stone,
// mooring rings, a postern over a landing stage on piles; a boom chain on floats sagging across the still water
export const waterGate = strip(240, { top: 0.8, bot: 4.2, moon: [470, 18, 9], clouds: [[44, 5, 14, 350, 150]], stars: [60, 24, 9] }, [
  { t: 0.6, fn: (B, H) => { for (let x = 0; x < W; x++) { const h = 30 + Math.round(pn(x, 64, 3) * 16); for (let y = 196 - h; y < 196; y++) B.px(x, y, at(Bk, 1.3)); } farRoofs(B, 200, { seed: 15, h0: 16, dh: 18 }); } },
  { mist: [200, 24, 3, 1] },
  { t: 0.12, fn: (B, H) => { const yW = 214, wt = 70, gx = 256, gw = 120, gTop = 122;
    K.quay(B, 0, wt, W, H, { ref: H, tide: 208, fp: 0, ch: 20, bw: 52, seed: 9, R: St, b: 1.8, cdens: 0.75 });
    for (let x = 0; x < W; x++) for (let y = wt; y < wt + 3; y++) B.px(x, y, y === wt ? St[4] : St[2]);
    for (const [ty, k] of [[150, 0.5], [168, 0.7], [186, 1]]) { K.greened(B, 0, W, ty, ty + Math.round(10 * k)); K.weed(B, 0, W, ty, Math.round(4 + 4 * k), { seed: ty, dens: 0.35 + 0.3 * k }); for (let x = 0; x < W; x++) if (pn(x, 16, ty) > 0.3) B.px(x, ty, Bn[0]); }
    // patches of plank repair bolted over spalled stone
    for (const [px, py, pw, ph] of [[150, 96, 30, 22], [330, 132, 26, 30]]) { K.boards(B, px, py, px + pw, py + ph, { seed: px, bw: 5, b: 1.5 }); K.strap(B, px - 2, py + 3, px + pw + 2, py + 6, { step: 9 }); K.strap(B, px - 2, py + ph - 6, px + pw + 2, py + ph - 3, { step: 9 }); }
    for (const [rx, ry] of [[40, 176], [176, 190], [470, 182]]) K.ring(B, rx, ry, 4);
    for (const fx of [14, 222, 300, 352, 470]) K.fender(B, fx, 146, H, { tide: 208, seed: fx });
    // the hoarding
    const hy = wt - 34; K.boards(B, 0, hy, W, wt - 4, { seed: 3, bw: 6, b: 1.4 }); K.eave(B, 0, W, hy - 5, 5); K.timber(B, 0, wt - 4, W, wt, { R: Wd, b: 1.6 }); for (let x = 10; x < W; x += 22) { K.timber(B, x, wt, x + 5, wt + 9, { R: Wd, b: 2 }); B.rect(x + 7, hy + 10, 5, 12, Dp[0]); B.hline(x + 7, x + 11, hy + 9, Wd[3]); }
    // river towers
    for (const [tx, tw, th] of [[96, 70, 190], [416, 70, 196]]) { const x0 = tx - tw / 2, top = H - th; for (let y = top; y < H; y++) for (let x = x0; x < x0 + tw; x++) { const u = (x - x0 + 0.5) / tw, d = H - 1 - y, row = Math.floor(d / 16), ry = 15 - (d % 16), off = (row & 1) * 9; const j = ((x - x0 + off) % 18) === 0 || ry === 15; B.px(x, y, j ? St[0] : at(St, 1.8 + (u > 0.72 ? 0.8 : u > 0.45 ? 0.3 : u < 0.18 ? -0.8 : -0.2) + (ry === 0 ? 0.5 : 0) + (K.vnoise(x / 5, y / 7, tx) > 0.74 ? -0.6 : 0))); }
      for (const [ty, k] of [[150, 0.5], [168, 0.7], [186, 1]]) { K.greened(B, x0, x0 + tw, ty, ty + Math.round(10 * k)); for (let x = x0; x < x0 + tw; x++) B.px(x, ty, Bn[0]); } K.greened(B, x0, x0 + tw, 208, H); K.barnacles(B, x0, x0 + tw, 209, H - 6, { seed: tx });
      B.poly([[x0 - 6, top + 1], [tx, top - 58], [x0 + tw + 6, top + 1]], (x, y) => at(Bk, 1.4 + (x > tx ? 0.6 : -0.2) + ((x + y * 2) % 9 === 0 ? -0.8 : 0))); K.eave(B, x0 - 7, x0 + tw + 7, top, 4);
      K.pole(B, tx, top - 84, top - 56, 3, { R: Wd }); B.poly([[tx + 2, top - 82], [tx + 28, top - 76], [tx + 2, top - 69]], (x, y) => at(Gr, 2.2 + (y < top - 77 ? 1 : 0) + (x > tx + 19 ? -0.6 : 0)));
      for (const sy of [top + 30, top + 92]) { B.rect(tx - 2, sy, 4, 18, Dp[0]); B.vline(tx + 2, sy, sy + 17, St[4]); } }
    // a postern over a landing stage on piles: a doorway frame in the wall, a short gangway of planks on two piles
    K.doorway(B, 180, 150, { w: 34, h: 60, j: 5, lh: 7, kind: 'oak' }); K.timber(B, 150, 150, 214, 155, { R: Wd, b: 2.1, end: true }); for (const px of [154, 206]) K.pile(B, px, 155, H, { w: 7, tide: 208, top: 'cut', seed: px, b: 1.3 }); K.brace(B, 157, 190, 172, 156, 3, { R: Wd });
    // the gate
    for (let y = gTop; y < yW; y++) for (let x = gx - gw / 2; x < gx + gw / 2; x++) B.px(x, y, at(Dp, y < gTop + 20 ? 0.2 : 0.9));
    K.timber(B, gx - gw / 2 - 10, gTop, gx - gw / 2, H, { R: Wd, b: 1.6, seed: 2 }); K.timber(B, gx + gw / 2, gTop, gx + gw / 2 + 10, H, { R: Wd, b: 1.8, seed: 3 });
    for (const s of [-1, 1]) { const fx = s < 0 ? gx - gw / 2 - 10 : gx + gw / 2; K.barnacles(B, fx, fx + 10, 209, H - 4, { seed: fx, dens: 0.6 }); K.weed(B, fx, fx + 10, 208, 8, { seed: fx, dens: 0.7 }); }
    K.timber(B, gx - gw / 2 - 18, gTop - 14, gx + gw / 2 + 18, gTop, { R: Wd, b: 1.8, seed: 4, end: true }); for (const s of [-1, 1]) { const kx = s < 0 ? gx - gw / 2 : gx + gw / 2 - 1; for (let j = 0; j < 12; j++) for (let i = 0; i <= 11 - j; i++) B.px(kx - s * i, gTop + j, at(Wd, 1.6 + (j === 0 ? 0.8 : 0))); K.knee(B, s < 0 ? gx - gw / 2 - 10 : gx + gw / 2 + 10, gTop, 10, s < 0 ? -1 : 1); }
    for (let x = gx - gw / 2 + 4; x < gx + gw / 2 - 2; x += 10) { K.timber(B, x, gTop, x + 4, gTop + 14, { R: Wd, b: 1.4 }); B.poly([[x, gTop + 14], [x + 2, gTop + 22], [x + 4, gTop + 14]], Ir[3]); } K.timber(B, gx - gw / 2, gTop + 8, gx + gw / 2, gTop + 13, { R: Wd, b: 1.6 });
    for (const s of [-1, 1]) { const x = gx + s * (gw / 2 + 4); K.chainV(B, x, gTop - 46, gTop - 14, { s: 6 }); }
    K.strap(B, gx - gw / 2 - 18, gTop - 10, gx + gw / 2 + 18, gTop - 6, { step: 20 }); } },
  { water: { y: 214, depth: 26, seed: 6 } },
  { t: 0.08, rim: false, fn: (B, H) => { const y = 214; K.chainS(B, 0, y - 4, 96, y - 2, 3, { w2: true }); K.chainS(B, 131, y - 2, 381, y - 2, 4, { w2: true }); K.chainS(B, 451, y - 2, 512, y - 4, 2, { w2: true });
    for (const fx of [150, 196, 242, 290, 336]) { B.rect(fx - 4, y - 5, 9, 4, Rb[1]); B.hline(fx - 3, fx + 3, y - 6, Rb[3]); B.hline(fx - 4, fx + 4, y - 1, Wt[2]); } } },
]);

export const ITEMS = [
  { k: 'par_drowned_row', title: 'Warehouses leaning in black silt to their first-floor sills: loophole stacks, a lucam, a broken roof, still water mirroring them', paint: drownedRow },
  { k: 'par_net_lofts', title: 'Tall tarred net-lofts on a shingle hard, loft doors and davits, nets drying on net-horses, a punt hauled up', paint: netLofts },
  { k: 'par_sluice_house', title: "The sluice house: the great wheel over an oak-framed storey and a crib of tarred baulks on piles, iron-bound sluice leaves in oak guides", paint: sluiceHouse },
  { k: 'par_water_gate', title: 'The water-gate in the city wall: oak gate-frame, portcullis raised, river towers, a boom chain on floats across still water', paint: waterGate },
];
