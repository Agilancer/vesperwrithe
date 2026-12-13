// The Undercroft's parallax strips, part B: workshops and halls under the castle. ROSTER
//   cooperage_loft  224 opaque  oak frame with herringbone brick nogging: stave bundles, a cask being raised over a fire, a shaving horse, hung hoops and heads
//   cistern_arches  224 opaque  a groin-vaulted cistern: stone columns standing in black water, two depths of arches, drips and reflections
//   pier_hall       240 opaque  a hall of piers in three depths: near bell-capitalled piers, mid groin-rib arches, a far arcade
//   vista_vaults    240 opaque  plaster wall with three arched openings, each looking down a receding run of vaults to a different far thing
//   hatch_light     240 opaque  a trap-hatch in the plank ceiling lets moonlight fall in slanted shafts across brick, casks and a flight of steps
//   pipework_wall   224 opaque  the racking room: a bronze header pipe, valves and gauges, drop-pipes into the bungs of casks lying on cradles
import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Fl, Ea, Bz, Bn, Rg, Mb, Lt, Mi, Gl, bayer, shade, sink, pool, beam, post, brace, strap, inside, flame, chainV, flemish, brickArch, segPred, barrel, caskEnd, bottleBase, ham, sack, crock, candle, lantern, chalk, stain, floorLine, Gn, Wxx, ashlar, boards, planksH, bell, plaster, ladder, hoopFace, jug, darkFloor, rim, moonLift, mirrorWater, roundArch, lancet, ring, shaft, drape, Vg, Wt, mod } from './_parallax_kit.mjs';

// herringbone brick nogging: 8 px cells, the brick stripes lean one way, then the other
export function herring(T, x0, y0, x1, y1, R, base, o = {}) { const sd = o.seed || 3;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const xx = mod(x), cx = xx >> 3, cy = (y - y0) >> 3, lx = xx & 7, ly = (y - y0) & 7, dir = (cx + cy) & 1, u = dir ? lx + ly : lx - ly + 8, st = u % 5, k = Math.floor(u / 5), hv = hash(cx * 3 + k, cy, sd);
    let t = base + (hv < 0.2 ? -1 : hv > 0.82 ? 1 : 0); if (st === 0) t = base - 2; else if (st === 4 && dir === 0) t += 0.6; T.px(x, y, at(R, t)); } }

// 6. the cooperage loft
export function cooperageLoft() { const H = 224, T = new Tx(H), FL = 214;
  herring(T, 0, 0, W, H, Hl, 2.2, { seed: 5 }); shade(T, 0, 0, W, 60, 1);
  const pb = (cx, y0, y1, n, b = 3) => { const w = n * 7; for (let y = y0; y < y1; y++) { const sp = (y < y0 + 10 || y > y1 - 10) ? 1 : 0; for (let i = 0; i < n; i++) { const x = cx - w / 2 + i * 7 - (i < n / 2 ? sp : 0) + (i >= n / 2 ? sp : 0); for (let q = 0; q < 7; q++) T.px(Math.round(x + q), y, at(Wd, b + (q === 0 ? -1.4 : q === 6 ? 0.8 : 0) + ((i % 3) === 0 ? 0.5 : (i % 3) === 1 ? -0.3 : 0))); } } for (const hy of [y0 + 22, y1 - 22]) for (let x = cx - w / 2 - 1; x < cx + w / 2 + 1; x++) { T.px(x, hy, at(Ir, 3.4)); T.px(x, hy + 1, at(Ir, 2.4)); T.px(x, hy + 2, at(Ir, 1.4)); } };
  // bay 0: bundles of staves standing against the wall
  pb(30, 150, 212, 4, 2.8); pb(76, 156, 212, 3, 3.2); pb(106, 146, 212, 3, 2.6);
  for (let i = 0; i < 5; i++) { T.rect(8, 58 + i * 5, 108, 4, at(Wd, 2.2 + (i % 3) * 0.5)); T.rect(8, 58 + i * 5, 108, 1, at(Wd, 3.6)); T.rect(8, 61 + i * 5, 108, 1, at(Wd, 1)); } for (const bx of [24, 96]) { T.rect(bx, 52, 6, 36, at(Ir, 2.2)); T.rect(bx, 52, 6, 2, at(Ir, 3.6)); }
  // bay 1: a cask being raised: staves splayed from the foot hoop, a fire basket inside, a truss hoop, a windlass rope; a shaving horse and a bench beside it
  const rx = 190, rb = FL; for (let k = 0; k < 11; k++) { const u = (k - 5) / 5, x = Math.round(rx + u * 15), xt = Math.round(rx + u * 26); for (let j = 0; j < 40; j++) { const t = j / 40, xx = Math.round(x + (xt - x) * t * t), c = k === 0 || k === 10 ? at(Wd, 2.2) : at(Wd, (k % 2 ? 2.8 : 3.4) + (u > 0.3 ? 0.8 : u < -0.5 ? -0.8 : 0)); T.px(xx, rb - 4 - j, c); T.px(xx + 1, rb - 4 - j, c); if (k > 0 && k < 10 && j < 34 && j > 3) { } } }
  for (let x = rx - 16; x <= rx + 17; x++) { T.px(x, rb - 8, at(Ir, 3)); T.px(x, rb - 7, at(Ir, 2)); } T.rect(rx - 16, rb - 46, 34, 1, at(Wd, 1)); inside(T, (x, y) => y < rb - 12 && y > rb - 42 && Math.abs(x - rx) < 10 + (rb - 12 - y) * 0.22, rx - 22, rb - 42, rx + 24, rb - 12, (x, y) => (y > rb - 22 ? at(E.flame, 0.6 + (hash(x, y, 2) < 0.3 ? 1 : 0)) : at(Dp, 0.4)));
  flame(T, rx - 3, rb - 22, 9, 2); flame(T, rx + 5, rb - 22, 7, 1); pool(T, rx, rb - 30, 44, 50, 3, { up: 1 });
  // the windlass rope: a loop round the staves' tops, run to a peg
  for (let x = rx - 26; x < rx + 28; x++) T.px(x, rb - 44 + (Math.abs(x - rx) > 22 ? 1 : 0), at(Rg, 3)); T.line(rx + 27, rb - 43, rx + 52, rb - 68, at(Rg, 3)); T.rect(rx + 52, rb - 70, 6, 3, at(Wd, 3.4));
  // shaving horse: plank seat, splayed legs, the head-clamp on its pivot
  const sh = 252; T.rect(sh, rb - 22, 46, 4, at(Wd, 3.6)); T.rect(sh, rb - 22, 46, 1, at(Wd, 4.6)); T.poly([[sh + 4, rb - 18], [sh + 8, rb - 18], [sh + 2, rb], [sh - 2, rb]], at(Wd, 2.6)); T.poly([[sh + 38, rb - 18], [sh + 42, rb - 18], [sh + 48, rb], [sh + 44, rb]], at(Wd, 3)); T.rect(sh + 30, rb - 44, 4, 22, at(Wd, 3)); T.rect(sh + 27, rb - 44, 14, 4, at(Wd, 3.6)); T.rect(sh + 12, rb - 34, 3, 14, at(Wd, 2.6)); T.rect(sh + 4, rb - 24, 18, 3, at(Wd, 2.4)); T.rect(sh + 33, rb - 30, 22, 2, at(Wd, 3)); T.rect(sh + 55, rb - 48, 3, 18, at(Wd, 3.6));
  // bay 2: hoops hung face on, a stack of heads (round lids), a hoop pile on the floor
  T.rect(300, 40, 100, 4, at(Wd, 3)); T.rect(300, 40, 100, 1, at(Wd, 4)); [[318, 20], [350, 16], [378, 12]].forEach(([cx, r], i) => { T.rect(cx - 1, 44, 3, 4, at(Ir, 2)); hoopFace(T, cx, 48 + r, r, 2, Ir, 2.8 + (i % 2) * 0.4); });
  for (let i = 0; i < 5; i++) caskEnd(T, 320 + i * 10, 150 + (i % 2) * 6, 17, { b: 2.4 + (i % 3) * 0.3, seed: i + 30, hoop: false, bung: false });
  for (let i = 0; i < 9; i++) { const w = 46 - i; T.rect(342 - Math.floor(w / 2) + (i % 3), FL - 3 - i * 3, w, 3, at(Ir, 1.8 + (i % 2) * 0.6)); T.rect(342 - Math.floor(w / 2) + (i % 3), FL - 3 - i * 3, w, 1, at(Ir, 3.6)); }
  // bay 3: seasoning stack of boards on stickers (end on), a leaning ladder, tools on a rail
  for (let r = 0; r < 12; r++) { for (let c = 0; c < 4; c++) { const x = 396 + c * 22, y = FL - 9 - r * 7; T.rect(x, y, 20, 5, at(Wd, 2.4 + ((r + c) % 3) * 0.4)); T.rect(x, y, 20, 1, at(Wd, 3.8)); T.rect(x, y + 4, 20, 1, at(Wd, 1)); T.rect(x + 2, y + 5, 3, 2, at(Wd, 1.4)); T.rect(x + 15, y + 5, 3, 2, at(Wd, 1.4)); } }
  ladder(T, 486, 40, FL, 16); T.rect(484, 36, 2, 6, at(Ir, 2)); 
  // the oak frame over it all
  for (let k = 0; k < 4; k++) { const px = 128 * k; post(T, px - 6, 0, FL + 4, 12, Wd, 3.2); } T.rect(0, FL - 8, W, 12, at(Wd, 2.4)); beam(T, 0, 0, W, 16, Wd, 3.4); beam(T, 0, 128, W, 6, Wd, 2.6);
  for (const [bx, dir] of [[6, 1], [134, -1], [262, 1], [390, -1]]) brace(T, bx + (dir > 0 ? 6 : 116), 16, bx + (dir > 0 ? 40 : 82), 48, 6, Wd, 3);
  floorLine(T, FL, Ea, 3); darkFloor(T, FL, H); lantern(T, 254, 50, { len: 30, h: 9, w: 7 }); T.rect(251, 14, 7, 4, at(Ir, 2.4)); pool(T, 254, 66, 34, 40, 2, { up: 1 }); return T; }

// 7. the cistern
export function cisternArches() { const H = 224, T = new Tx(H), WY = 172, L = new Tx(H);
  // the far arcade (behind the near arches): a dim second row of narrow arches on thin columns, offset by half a pitch
  flemish(L, 0, 0, W, H, Dp, 1.4, { seed: 70 });
  for (let k = 0; k < 8; k++) { const c = 32 + 64 * k; inside(L, segPred(c, 104, 17, 12), c - 17, 90, c + 17, WY, (x, y) => at(Dp, 0.1 + (y > 150 ? 0.3 : 0))); brickArch(L, c, 104, 17, 12, 5, Dp, 2.8, { seed: 7 + k, layers: 1 }); for (let y = 104; y < WY; y++) { L.rect(c - 21, y, 4, 1, at(Dp, 2.4)); L.rect(c + 17, y, 4, 1, at(Dp, 1.8)); } }
  pool(L, 224, 130, 40, 40, 2, { up: 1 }); candle(L, 224, 150, 4, 3);
  flemish(T, 0, 0, W, H, Hl, 2.2, { seed: 91 }); for (let k = 0; k < 4; k++) stain(T, 128 * k + 20, 0, 128 * k + 108, 40, 1, { seed: 3 + k, dens: 0.5 });
  for (let k = 0; k < 4; k++) { const c = 64 + 128 * k; inside(T, segPred(c, 84, 52, 26), c - 54, 50, c + 54, WY, (x, y) => lit(L.get(x, y) || at(Dp, 0.4), -1)); }
  for (let k = 0; k < 4; k++) brickArch(T, 64 + 128 * k, 84, 52, 26, 9, Hl, 4, { seed: 20 + k, layers: 2 });
  for (let k = 0; k < 4; k++) { const c = 128 * k; shaft(T, c, 78, WY, 22, St, 3.2, { cap: 10, base: 8 }); }
  for (let x = 0; x < W; x++) { T.px(x, 0, at(St, 4)); T.px(x, 1, at(St, 3)); T.px(x, 2, at(St, 1.6)); }
  // a punt moored under the second arch: a flat-bottomed boat, a pole across it, a lantern at the bow
  const bx = 218, by = WY - 2; T.poly([[bx, by - 7], [bx + 70, by - 7], [bx + 62, by + 3], [bx + 8, by + 3]], (x, y) => at(Wd, 1.6 + (y < by - 5 ? 1.6 : 0) + (x > bx + 40 ? 0.6 : 0))); T.rect(bx, by - 8, 70, 1, at(Wd, 3.6)); T.line(bx + 10, by - 9, bx + 68, by - 24, at(Wd, 3)); T.rect(bx + 4, by - 16, 2, 9, at(Wd, 2.6)); lantern(T, bx + 5, by - 24, { len: 0, h: 5, w: 5 }); pool(T, bx + 5, by - 18, 22, 22, 2, { up: 1 });
  mirrorWater(T, WY, H, { dark: 3, sq: 1 }); for (let k = 0; k < 4; k++) { const c = 128 * k; T.rect(c - 14, WY - 6, 28, 6, at(St, 2.6)); T.rect(c - 14, WY - 6, 28, 1, at(St, 4)); }
  for (const [x, y] of [[90, 12], [284, 8], [470, 14]]) { T.rect(x, y, 1, 24, at(Mi, 1)); T.px(x, y + 28 + (x % 3), at(Mi, 2)); }
  for (const [x, y] of [[96, 190], [214, 204], [350, 188], [476, 204], [160, 212]]) { T.rect(x - 4, y, 9, 1, at(Wt, 3)); T.rect(x - 2, y + 1, 5, 1, at(Wt, 2.4)); } return T; }

// 8. a hall of piers in three depths
export function pierHall() { const H = 240, T = new Tx(H), FL = 226;
  // far: a plain arcade of small round arches and a dim wall of tiny bricks
  flemish(T, 0, 0, W, H, Dp, 1.6, { seed: 3, bh: 4 }); for (let k = 0; k < 8; k++) { const c = 32 + 64 * k; inside(T, segPred(c, 112, 22, 22), c - 22, 88, c + 22, FL, (x, y) => at(Dp, 0.2 + (y > 200 ? 0.4 : 0))); brickArch(T, c, 112, 22, 22, 5, Dp, 2.6, { seed: 4 + k, layers: 1 }); T.rect(c - 26, 112, 4, FL - 112, at(Dp, 2.4)); T.rect(c + 22, 112, 4, FL - 112, at(Dp, 1.8)); }
  // mid: squat stone piers with a groin-rib springer, joined by pointed ribs
  const M = new Tx(H); for (let k = 0; k < 4; k++) { const c = 64 + 128 * k; shaft(M, c, 70, FL, 26, St, 2.8, { cap: 14, base: 10 });
    for (let j = 0; j < 4; j++) for (let x = -3 - j; x <= 3 + j; x++) M.px(c + x, 56 + j + 0, at(St, 3.2 - j * 0.3)); }
  for (let k = 0; k < 4; k++) { const c = 128 * k; const o = (x, y) => { const dx = Math.abs(x + 0.5 - c); return dx < 64 && y + 0.5 > 40 + Math.pow(dx / 64, 2) * 34 + 0 && y + 0.5 < 40 + Math.pow(dx / 64, 2) * 34 + 8; }; for (let y = 36; y < 100; y++) for (let x = c - 64; x < c + 64; x++) if (o(x, y)) M.px(x, y, at(St, 3 + (x > c ? 0.8 : 0) + (y === Math.floor(40 + Math.pow(Math.abs(x - c) / 64, 2) * 34) ? 1 : 0))); }
  for (let i = 0; i < M.d.length; i++) if (M.d[i] >>> 24) T.d[i] = M.d[i];
  T.map(0, 0, W, 44, (c) => lit(c, -1));
  // near: two vast piers with bell capitals, each a drum of ashlar courses, a cast shadow to the lower left of each
  const N = new Tx(H); for (const c of [96, 352]) { ashlar(N, c - 24, 0, c + 24, FL - 12, St, 3.8, { seed: c, ws: [48, 24, 24] }); shade(N, c - 24, 0, c - 14, FL, 1);
    for (let j = 0; j < 22; j++) { const hw = 24 + Math.round(Math.pow(1 - j / 22, 1.5) * 16); for (let x = -hw; x < hw; x++) N.px(c + x, 26 + j - 22 + 0, at(St, 3.6 + (x > hw * 0.4 ? 1 : x < -hw * 0.5 ? -1 : 0) - (j / 22) * 0.4)); }
    for (let j = 0; j < 12; j++) for (let x = -34; x < 34; x++) N.px(c + x, FL - 12 + j, at(St, [5, 4.4, 4, 3.6, 3.2, 3, 2.6, 2.4, 2, 1.6, 1.2, 1][j] - (x < -14 ? 0.8 : 0)));
    for (let x = -26; x < 26; x++) { N.px(c + x, 14, at(St, 1.4)); N.px(c + x, 15, at(St, 1.4)); } bell(N, c, 36, Bz, -1); }
  T.lay(N, { dx: -5, dy: 3, d: 1 }); floorLine(T, FL, St, 2.6); darkFloor(T, FL, H);
  pool(T, 224, 150, 56, 80, 2, { up: 1 }); pool(T, 470, 150, 46, 70, 2, { up: 1 }); return T; }

// 9. three vaulted vistas
export function vistaVaults() { const H = 240, T = new Tx(H), FL = 226;
  ashlar(T, 0, 0, W, H, Hl, 2.4, { seed: 11, ws: [24, 32, 40], v: 0.8 }); T.map(0, 0, W, 110, (c) => lit(c, -1));
  stain(T, 0, 10, W, 190, 1, { seed: 8, dens: 0.25 });
  const cfg = [{ c: 70, hw: 46, rise: 22, far: 'door' }, { c: 256, hw: 52, rise: 30, far: 'cask' }, { c: 440, hw: 40, rise: 40, far: 'stair' }];
  for (const [i, o] of cfg.entries()) { const { c, hw, rise } = o, ys = 120; const pr = segPred(c, ys, hw, rise);
    // concentric receding vaults, each smaller and darker, the vanishing point a little off centre
    const vp = [c + (i - 1) * 8, FL - 54];
    for (let n = 0; n < 8; n++) { const s = 1 - n * 0.12, cx = c + (vp[0] - c) * (1 - s), cy0 = ys + (vp[1] - ys) * (1 - s) * 0.0; const h2 = Math.round(hw * s), r2 = Math.round(rise * s), ys2 = Math.round(vp[1] + (ys - vp[1]) * s - 4), fl2 = Math.round(vp[1] + (FL - vp[1]) * s);
      const p2 = segPred(Math.round(cx), ys2, h2, Math.max(4, r2)); const tone = 0.3 + n * 0.22;
      inside(T, (x, y) => p2(x, y) && y < fl2 && (n === 0 || true), Math.round(cx) - h2, ys2 - r2 - 1, Math.round(cx) + h2 + 1, fl2, (x, y) => { const edge = !p2(x - 1, y) || !p2(x + 1, y) || !p2(x, y - 1); return at(n < 3 ? Hl : Dp, (n < 3 ? 2.6 - n * 0.7 : 1.8 - (n - 3) * 0.3) + (edge ? -0.8 : 0) + (x > Math.round(cx) + h2 * 0.5 ? 0.5 : 0)); });
      // floor band of that depth
      inside(T, (x, y) => p2(x, y) || y >= ys2, Math.round(cx) - h2, fl2 - 2, Math.round(cx) + h2 + 1, fl2 + 1, () => at(Ea, 1.6 - n * 0.15)); }
    // what waits at the end
    const f = Math.round(vp[1] - 4); if (o.far === 'door') { for (let y = f - 12; y < f + 8; y++) for (let x = vp[0] - 6; x < vp[0] + 6; x++) if (segPred(vp[0], f - 4, 5, 6)(x, y)) T.px(x, y, at(E.flame, 1.4 + (y > f ? 0.8 : 0))); pool(T, vp[0], f, 18, 20, 3, { up: 1 }); }
    if (o.far === 'cask') { caskEnd(T, vp[0], f + 2, 10, { b: 1.4, seed: 4 }); } if (o.far === 'stair') { for (let s = 0; s < 6; s++) T.rect(vp[0] - 9 + s, f - 2 - s * 2 + 8, 18 - s * 2, 2, at(St, 1.4 + s * 0.3)); }
    // the opening's own ring of brick, drawn over, and plinth stones
    brickArch(T, c, ys, hw, rise, 9, Hl, 4, { seed: 30 + i, layers: 2 }); for (let y = ys; y < FL; y++) { for (let k = 0; k < 9; k++) { const left = k < 0; T.px(c - hw - 1 - k, y, at(Hl, 3.6 + ((y >> 2) % 2 ? 0.6 : -0.4) - (k === 8 ? 1.6 : 0) - (((y >> 2) % 2) && k % 5 === 4 ? 1.2 : 0))); T.px(c + hw + k, y, at(Hl, 4 + ((y >> 2) % 2 ? -0.4 : 0.6) - (k === 8 ? 1.4 : 0) + (k === 0 ? 0.4 : 0))); } } }
  // a rushlight on a bracket between the openings: a small orange pool
  for (const x of [162, 346]) { T.rect(x, 96, 2, 10, at(Ir, 2.4)); T.rect(x - 2, 104, 6, 2, at(Ir, 3.2)); candle(T, x, 96, 5, 4); pool(T, x, 100, 26, 30, 2, { up: 1 }); }
  floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

// 10. moonlight through the hatch
export function hatchLight() { const H = 240, T = new Tx(H), FL = 226;
  flemish(T, 0, 0, W, H, Hl, 2, { seed: 17 }); T.map(0, 0, W, H, (c, x, y) => lit(c, y < 70 ? -1 : 0));
  // the plank ceiling at the top, one gap: the hatch, open to a night sky with a moon and a rook's branch
  planksH(T, 0, 0, W, 34, Wd, 2, { ph: 8, seed: 5 }); beam(T, 0, 30, W, 6, Wd, 3, {}); const hx = 372, hw = 60;
  T.rect(hx - 2, 0, hw + 4, 30, at(Wd, 1)); for (let y = 0; y < 30; y++) for (let x = 0; x < hw; x++) T.px(hx + x, y, at(E.sky, 3 + (y < 12 ? 0.4 : 0) + (hash(x >> 2, y >> 2, 3) < 0.05 ? 1 : 0)));
  T.ellipse(hx + 40, 12, 6, 6, (x, y, u, v) => at(E.moon, 1.6 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : 0))); T.ellipse(hx + 43, 10, 5, 5, (x, y) => at(E.sky, 3.4)); // a crescent: a bite out of the disc
  T.line(hx, 22, hx + 26, 12, at(Dp, 0)); T.line(hx + 12, 17, hx + 18, 8, at(Dp, 0)); T.line(hx + 20, 14, hx + 30, 17, at(Dp, 0));
  T.rect(hx - 3, 30, hw + 6, 3, at(Wd, 4)); T.rect(hx - 3, 33, 4, 3, at(Wd, 2)); // the hatch's frame, its raised flap on a hinge strap
  T.poly([[hx - 2, 0], [hx - 24, 2], [hx - 26, 4], [hx - 2, 5]], at(Wd, 3.4));
  // casks and sacks below, a flight of cellar steps down from the right edge of the light
  for (let i = 0; i < 3; i++) barrel(T, 40 + i * 44, FL - 36, 34, 36, { R: Wd, b: 2.2 + i * 0.3, seed: i + 1 }); for (let i = 0; i < 2; i++) barrel(T, 62 + i * 44, FL - 70, 34, 34, { R: Wd, b: 2.4, seed: i + 8 });
  for (let i = 0; i < 6; i++) { const y = FL - 12 - i * 12, x0 = 250 + i * 10; flemish(T, x0, y, 350, y + 12, Hl, 2.4, { seed: 40 + i }); T.rect(x0, y, 350 - x0, 2, at(Hl, 6.4)); T.rect(x0, y + 2, 350 - x0, 1, at(Hl, 5)); T.rect(x0, y + 11, 350 - x0, 1, at(Dp, 0.4)); }
  T.rect(250 + 5 * 8 + 6, FL - 10 - 5 * 12 - 4, 4, 4, at(Ir, 2));
  for (let i = 0; i < 4; i++) crock(T, 440 + i * 20, FL, 16, 16 + (i % 2) * 5, Ea, 2.6); sack(T, 400, FL, 24, 28, { R: Rg, b: 1.6 }); sack(T, 424, FL, 24, 26, { R: Rg, b: 1.2 }); barrel(T, 410, FL - 64, 30, 36, { R: Wd, b: 2.6, seed: 5, axis: 'v' });
  // the shafts: the light is from the upper right, so they fall to the lower left in cold bands (the hall's blue light ramp)
  for (const [sx, w, run, k] of [[hx + 4, 20, -150, 2], [hx + 28, 24, -150, 1]]) T.map(sx - 170, 36, sx + w + 4, H, (c, x, y) => { const xa = sx + (y - 36) * (run / (FL - 36)), u = (x + 0.5 - xa) / w; if (u < 0 || u > 1) return c; const d = Math.min(u, 1 - u) * 2; if (d < 0.2 && bayer(x, y) < 0.5) return c; if (d < 0.12) return c; return moonLift(c, d > 0.5 ? k + 1 : k); });
  floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); return T; }

// 11. the racking room's pipework
export function pipeworkWall() { const H = 224, T = new Tx(H), FL = 212;
  ashlar(T, 0, 0, W, H, Hl, 2.4, { seed: 5, ws: [24, 32, 40], v: 0.8 }); T.map(0, 0, W, 60, (c) => lit(c, -1)); stain(T, 0, 40, W, 150, 1, { seed: 3, dens: 0.2 });
  const HY = 52; // the header: a bronze main, flanged every 64, hung from the wall on iron straps
  for (let x = 0; x < W; x++) { const f = (x + 30) % 64; for (let j = 0; j < 10; j++) { let t = [4.6, 4.2, 3.4, 3, 2.6, 2.2, 1.8, 1.4, 1, 0.6][j]; T.px(x, HY + j, at(Bz, t)); } if (f < 5) for (let j = -3; j < 13; j++) T.px(x, HY + j, at(Bz, f === 0 ? 3.4 : f === 4 ? 1.4 : 2.6 + (j < 0 ? 0.6 : 0))); }
  for (let x = 20; x < W; x += 64) { T.rect(x, HY - 8, 4, 8, at(Ir, 2.6)); T.rect(x - 2, HY - 10, 8, 3, at(Ir, 3)); }
  // drops: a vertical pipe with a cock (brass tap with a quarter-turn handle) and a leather hose ending over a bung
  const drops = [{ x: 62, kind: 'cock' }, { x: 190, kind: 'cock' }, { x: 318, kind: 'cock' }, { x: 446, kind: 'cock' }];
  drops.forEach((d, i) => { for (let y = HY + 10; y < 112; y++) for (let q = 0; q < 6; q++) T.px(d.x + q, y, at(Bz, [1.2, 2.4, 3.4, 4, 3.2, 1.6][q])); for (let j = 0; j < 3; j++) T.rect(d.x - 2, 112 + j * 3, 10, 3, at(Bz, j === 0 ? 4 : j === 1 ? 3 : 2)); T.rect(d.x - 1, 94, 8, 4, at(Bz, 3.6)); T.rect(d.x + 6, 94, 14, 3, at(Bz, 4.2)); T.rect(d.x + 18, 90, 4, 12, at(Ir, 2.6)); T.rect(d.x - 3, 112, 12, 3, at(Bz, 4)); T.rect(d.x + 1, 123, 4, 20, at(Rg, 2 + (i % 2) * 0.5)); T.rect(d.x + 1, 123, 1, 20, at(Rg, 1.2)); });
  // valve wheels, a pressure gauge (a dial with a needle), a sight-glass: on the header
  for (const x of [120, 376]) { hoopFace(T, x, HY - 18, 9, 2, Ir, 2.8); for (let a = 0; a < 4; a++) { const an = a * Math.PI / 4; T.line(x - Math.cos(an) * 8, HY - 18 - Math.sin(an) * 8, x + Math.cos(an) * 8, HY - 18 + Math.sin(an) * 8, at(Ir, 2.4)); } T.rect(x - 1, HY - 9, 3, 9, at(Bz, 3)); }
  const gx = 250, gy = HY - 24; T.ellipse(gx, gy, 12, 12, (x, y, u, v) => { const d = Math.hypot(u, v); if (d > 0.82) return at(Bz, 3.6 + (u * 0.5 - v * 0.7 > 0.2 ? 1 : -1)); return at(Bn, 2 + (u > 0.4 ? 0.6 : 0)); }); T.line(gx, gy, gx + 6, gy - 5, at(Dp, 0)); T.px(gx, gy, at(Ir, 3)); for (let a = 0; a < 7; a++) { const an = Math.PI * (0.85 + a * 0.22); T.px(Math.round(gx + Math.cos(an) * 8), Math.round(gy + Math.sin(an) * 8), at(Dp, 1)); } T.rect(gx - 2, gy + 12, 5, HY - gy - 12, at(Bz, 3));
  // verdigris where the joints weep
  for (const x of [34, 98, 162, 226, 290, 354, 418, 482]) for (let j = 0; j < 12; j++) for (let q = 0; q < 6; q++) if (hash(q, j, x) < 0.45) T.px(x - 1 + q, HY - 1 + j, at(Vg, 0.8 + hash(j, q, 3) * 1.6));
  // casks lying on cradles under each drop: bung on top, chime hoops, the hose end in the bung
  drops.forEach((d, i) => { const cl_ = d.x - 24 + (i % 2 ? 4 : 0), cw = 84, chh = 54, cy0 = FL - chh - 14; barrel(T, cl_, cy0, cw, chh, { axis: 'h', R: Wd, b: 2.6 + (i % 2) * 0.4, seed: i + 5, bulge: 0.14, hoops: [0.1, 0.24, 0.76, 0.9], hw: 1.5, sw: 5 }); T.rect(d.x - 1, cy0 - 1, 8, 4, at(Dp, 0.4)); T.rect(d.x, cy0 - 2, 6, 2, at(Wd, 2)); T.rect(cl_ + 8, FL - 14, 12, 14, at(Wd, 2.6)); T.rect(cl_ + cw - 20, FL - 14, 12, 14, at(Wd, 2.6)); T.rect(cl_ + 6, FL - 14, 16, 2, at(Wd, 3.8)); T.rect(cl_ + cw - 22, FL - 14, 16, 2, at(Wd, 3.8)); });
  floorLine(T, FL, St, 2.6); darkFloor(T, FL, H); pool(T, 250, 130, 100, 70, 2, { up: 1 }); return T; }
