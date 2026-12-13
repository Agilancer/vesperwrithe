// The Castle Keep's parallax strips, part A. ROSTER (the whole group is 30 strips, 512 wide; opaque walls rest on the floor line, silhouettes
// have alpha above). Real courses are 8 px; nothing coarser. Straker (64) is the yardstick: a doorway is 72, a banner hangs 80 to 120.
//   part A  (walls of the great hall)
//   hall_arcade     256  opaque  great-hall arcade: four lancet arches on clustered piers, a different aisle seen through each, banners on the piers, clerestory above
//   crown_posts     240  opaque  a crown-post roof over a timber arcade seen along the hall: posts on pad stones, arch braces, crown posts to a collar purlin, lamps and a banner hung from the plate
//   heraldic_glass  256  opaque  tall heraldic windows in tracery, each lancet bearing a different charge, night behind, a lit sill
//   minstrel_front  224  opaque  a minstrels' gallery front: pierced oak tracery, shields of arms, corbels, banners hung from it
//   oak_portraits   208  opaque  linenfold wainscot under a wall of portraits in gilt frames (lords of the damned court), a hung sconce between
//   screens_wall    224  opaque  the carved oak screen of the screens passage: two door arches and a serving hatch, a gallery rail over it
//   gargoyle_corbels 240 opaque  a buttressed wall where gargoyle corbels (hound, imp, bat, ram) carry a wall-arcade of the upper storey
//   chimney_breasts 240  opaque  three chimney breasts: a stone hood, a coppered hood, a mantel with a flue; fire in each, arms above
//   pillar_hall     256  opaque  a long hall of pillars in two depths, the far row dim, a lamp light between
//   timber_gallery  240  opaque  a two-storey timber gallery: posts, braces, turned balusters, doors off the upper walk
// part B (rooms of the household) and C (silhouettes) follow in _parallax_b.mjs, _parallax_c.mjs.
import { Tx, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Lt, Bn, Gl, GR, GG, Mi, bayer, ashlar, bricks, boards, planksH, beam, post, strap, brace, stroke, lancet, roundArch, segArch, inside, ring, apexY, quarry, drape, spr, bell, chainV, flame, torch, lamp, shaft, heater, plinth, cornice, pool, shade, sink, rect } from './_parallax_kit.mjs';
import { Rg, Wx, Mb } from "./_parallax_kit.mjs";
const Gn = E.grass, Ob = E.carpet;
// copy the pixels of S inside pred onto T
const copyIn = (T, S, pred, y0, y1, x0, x1) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) T.px(x, y, S.get(x, y)); };

// 1. the great hall's arcade
export function hallArcade() { const T = new Tx(256); ashlar(T, 0, 0, W, 256, Hl, 2, { seed: 2, ws: [16, 24, 32, 24, 40] });
  const far = new Tx(256); ashlar(far, 0, 0, W, 256, Dp, 2, { seed: 9, ws: [16, 24, 16, 32] });
  const ys = 140, hw = 38, t = 8, bays = [0, 1, 2, 3].map((k) => 64 + k * 128);
  bays.forEach((cx, k) => { const open = lancet(cx, ys, hw);
    copyIn(T, far, open, 40, 248, cx - hw, cx + hw + 1); inside(T, open, cx - hw, 40, cx + hw + 1, 248, (x, y) => (y > 238 ? at(Dp, 1) : T.get(x, y)));
    const P = (x, y, c) => { if (open(x, y) && y < 238) T.px(x, y, c); };
    if (k === 0) { // a moonlit lancet window on the far wall
      for (let y = 70; y < 160; y++) for (let x = cx - 9; x <= cx + 9; x++) { if (!lancet(cx, 100, 8)(x, y)) continue; const q = (x + y) % 8, r = ((x - y) % 8 + 8) % 8; P(x, y, q === 0 || r === 0 ? at(Ir, 1) : at(Gl, 2 + (x > cx + 1 ? 1 : 0) + (y < 96 ? 0 : (hash(x >> 2, y >> 3, 3) < 0.3 ? -1 : 0)))); }
      for (let y = 70; y < 160; y++) { P(cx, y, at(Ir, 1)); } ring(T, 'lancet', cx, 100, 8, 3, 160, Dp, 3, { seed: 3 }); }
    if (k === 1) { // a lit doorway in the far wall, a torch beside it
      const door = roundArch(cx - 6, 176, 13); for (let y = 150; y < 238; y++) for (let x = cx - 20; x < cx + 8; x++) if (door(x, y)) P(x, y, at(Hl, 4 + (x < cx - 12 ? -1 : 0) + (y < 160 ? -1 : 0) - (y > 226 ? 1 : 0)));
      ring(T, 'round', cx - 6, 176, 13, 5, 238, Dp, 3, { seed: 6 }); torch(T, cx + 18, 150, { h: 9 }); }
    if (k === 2) { // an inner bay: a pier, a second dark arch, a brazier on the floor
      for (let y = 120; y < 238; y++) for (let x = cx - 12; x <= cx + 12; x++) if (roundArch(cx, 172, 12)(x, y)) P(x, y, at(Dp, 0));
      ring(T, 'round', cx, 172, 12, 5, 238, Dp, 3, { seed: 7 }); for (let j = 0; j < 12; j++) for (let i = -6; i <= 6; i++) if (j < 6 || Math.abs(i) < 4) P(cx + i, 212 + j, at(Ir, 2 + (i > 1 ? 1.5 : 0) + (j === 0 ? 1 : 0))); flame(T, cx, 212, 18, 4); }
    if (k === 3) { // a wine-red curtain drawn back across the aisle
      for (let y = 84; y < 238; y++) for (let x = cx - hw; x < cx + hw; x++) { if (!open(x, y)) continue; const i = x - (cx - hw), f = ((i + Math.round(Math.sin(y / 18) * 1)) % 6 + 6) % 6; const edge = x > cx + 10 ? 0 : 1; if (x > cx + 14 + Math.round((y - 84) * 0.12)) continue; P(x, y, at(CP, 1 + (f < 2 ? -1 : f > 3 ? 1 : 0) + (y < 92 ? -1 : 0))); }
      for (let i = -hw; i < 14; i++) P(cx + i, 86 + Math.round(Math.abs(Math.sin(i / 5)) * 3), at(Gd, 2)); }
    ring(T, 'lancet', cx, ys, hw, t, 256, Hl, 3, { seed: 11 }); });
  // piers: an engaged shaft on a plinth, a moulded capital at the springing line
  for (let k = 0; k < 4; k++) { const px = k * 128; plinth(T, 236, 256, Hl, 2); shaft(T, px, ys - 4, 240, 14, Hl, 2, { cap: 8, base: 8 }); }
  // the string course and the clerestory over it
  cornice(T, 58, Hl, 3);
  bays.forEach((cx, k) => { const win = lancet(cx, 40, 9), ox = lancet(cx, 40, 9, 5); inside(T, ox, cx - 15, 0, cx + 15, 58, (x, y) => (win(x, y) ? at(Dp, 0) : at(Hl, 2)));
    quarry(T, win, cx - 10, 0, cx + 10, 58, Gl, 2 + (k === 2 ? 0 : 0), { seed: 5 + k, light: (x) => (x > cx + 2 ? 1 : 0), pick: (x, y, a, b) => (k === 1 && Math.abs(x - cx) < 5 && y > 30 && y < 48 ? GR : k === 3 && Math.abs(x - cx) < 5 && y > 20 && y < 34 ? GG : Gl) });
    ring(T, 'lancet', cx, 40, 9, 5, 58, Hl, 3, { seed: 20 + k }); for (let y = 8; y < 58; y++) T.px(cx, y, at(Ir, 1)); });
  // banners hung on the piers
  const L = new Tx(256), cols = [[CP, 2, 'a'], [Gn, 2, 'b'], [Ir, 2, 'c'], [CP, 1.6, 'a']];
  [0, 1, 2, 3].forEach((k) => { const px = k * 128, [R, b, kind] = cols[k], w = 20, h = [96, 78, 108, 88][k], x0 = px - w / 2;
    drape(L, x0, 70, w, h, R, b, { rod: true, trim: true, sides: true, hem: kind === 'b' ? 'points' : 'swallow', tail: kind === 'b' ? 6 : 8, pts: 2, seed: k + 2, dev: (i, j, ww, hh) => { if (kind === 'a' && Math.abs(i - ww / 2) < 1.4 && j > 14 && j < hh - 22) return null; return null; } });
    const my = 70 + Math.round(h * 0.34); if (kind === 'c') { for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - j; i++) { L.px(px - 1 + i - 1, my + 18 + j * 3, at(Gd, 3)); L.px(px + 1 - i, my + 18 + j * 3, at(Gd, 3)); } } bell(L, px, my, Gd, kind === 'b' ? 0 : -0.2); });
  T.lay(L, { dx: -3, dy: 3, d: 1 });
  for (const k of [1, 2]) pool(T, bays[k], 175, 40, 56, 3, { under: true }); pool(T, 128 * 2, 80, 70, 40, 1);
  sink(T, 0, 46, 2); return T; }


// 2. a crown-post roof over a timber arcade, seen along the hall: posts on pad stones, the arcade plate, arch braces, tie-beam ends,
// crown posts braced up to the collar purlin; lamps and a banner hung from the plate; the dark aisle beyond
export function crownPosts() { const T = new Tx(240); planksH(T, 0, 0, W, 120, Dp, 1, { ph: 8, seed: 4 }); ashlar(T, 0, 120, W, 240, Dp, 2, { seed: 12, ws: [16, 24, 32] });
  for (const x of [40, 190, 330, 470]) { flame(T, x, 170, 6, 2); pool(T, x, 168, 26, 24, 2); }
  const L = new Tx(240);
  beam(L, 0, 108, W, 12, Wd, 3, { s: 1 }); beam(L, 0, 42, W, 12, Wd, 2, { s: 2 });                                          // arcade plate, collar purlin
  for (let k = 0; k < 4; k++) { const px = k * 128 + 6;
    for (const s of [-1, 1]) { const pts = []; for (let a = 0; a <= 1.0001; a += 0.02) { const t = a * Math.PI / 2; pts.push([px + s * (8 + 40 * (1 - Math.cos(t))), 152 - 30 * Math.sin(t)]); } stroke(L, pts, 5, Wd, 3); }   // arch braces
    shaft(L, px, 120, 228, 14, Wd, 3, { cap: 6, base: 0 }); L.rect(px - 12, 228, 24, 12, at(Hl, 3)); L.rect(px - 12, 228, 24, 2, at(Hl, 4)); L.rect(px - 12, 238, 24, 2, at(Hl, 1));    // pad stone
    L.rect(px - 10, 92, 20, 16, at(Wd, 2)); L.rect(px - 10, 92, 20, 2, at(Wd, 4)); L.rect(px + 4, 94, 6, 14, at(Wd, 3)); for (let j = 0; j < 5; j++) L.px(px - 6 + j, 100 + (j % 2), at(Wd, 1));     // tie-beam end, its grain
    post(L, px - 4, 56, 92, 9, Wd, 3); L.rect(px - 7, 54, 15, 3, at(Wd, 3)); L.rect(px - 7, 54, 15, 1, at(Wd, 4));                                                       // crown post and its head
    for (const s of [-1, 1]) { const pts = []; for (let a = 0; a <= 1.0001; a += 0.03) pts.push([px + s * (4 + 26 * a), 82 - 28 * Math.pow(a, 0.9)]); stroke(L, pts, 4, Wd, 2); } }
  // what hangs: a lamp, a banner, a lamp on a long chain, a hanging cresset
  const hx = [70, 198, 326, 454];
  lamp(L, hx[0], 170, { len: 50 });
  drape(L, hx[1] - 9, 120, 18, 62, CP, 2, { rod: true, trim: true, hem: 'swallow', tail: 7, seed: 5 }); bell(L, hx[1], 146, Gd, -0.2);
  lamp(L, hx[2], 150, { len: 30 }); chainV(L, hx[2] - 14, 120, 134, Ir, 3); chainV(L, hx[2] + 14, 120, 134, Ir, 3);
  chainV(L, hx[3], 120, 156, Ir, 3); for (let j = 0; j < 7; j++) for (let i = -6; i <= 6; i++) if (j < 2 || Math.abs(i) < 6 - j * 0.6) L.px(hx[3] + i, 156 + j, at(Ir, 2 + (i > 1 ? 1.4 : 0) + (j === 0 ? 1 : 0))); flame(L, hx[3], 156, 12, 4);
  T.lay(L, { dx: -3, dy: 3, d: 1 });
  pool(T, hx[0], 180, 46, 60, 3, { under: true }); pool(T, hx[2], 160, 40, 50, 2); pool(T, hx[3], 160, 40, 50, 3);
  plinth(T, 228, 240, Dp, 3, { slab: 32 }); shade(T, 0, 0, W, 40, 1); sink(T, 0, 44, 2); return T; }

// ---- stained glass helpers
const bellIn = (cx, y0, h) => (x, y) => { const v = (y + 0.5 - y0) / h; if (v < 0 || v > 1) return false; const hw = v < 0.09 ? 0.07 : v < 0.2 ? 0.13 + (v - 0.09) * 0.9 : v < 0.84 ? 0.23 + Math.pow((v - 0.2) / 0.64, 1.5) * 0.25 : 0.5 + (v - 0.84) * 0.5; return Math.abs(x + 0.5 - cx) < hw * h; };
function lights(T, spec, light = (x) => 0) { for (const s of spec) { const { pred, x0, y0, x1, y1, R, base, seed } = s; quarry(T, pred, x0, y0, x1, y1, R, base, { seed, p: s.p || 8, light, pick: s.pick }); } }
// a three-lancet window under a pointed head with a roundel and two trefoils
function triple(T, cx, y1, k, ch) { const ys = 112, hw = 50, outer = lancet(cx, ys, hw);
  inside(T, lancet(cx, ys, hw, 8), cx - hw - 9, 10, cx + hw + 9, y1 + 4, (x, y) => (outer(x, y) ? at(Hl, 3) : at(Hl, 2)));
  for (let y = 14; y < y1; y++) for (let x = cx - hw; x < cx + hw; x++) if (outer(x, y)) T.px(x, y, at(Hl, 3 + (x > cx + hw - 6 ? 0 : 0) - (x < cx - hw + 5 ? 1 : 0) + ((y + x) % 24 < 1 ? -1 : 0)));
  const sx = [cx - 32, cx, cx + 32], ln = sx.map((x) => lancet(x, 140, 13)), rd = (px, py, r) => (x, y) => Math.hypot(x + 0.5 - px, y + 0.5 - py) < r;
  const items = [];
  sx.forEach((x, i) => items.push({ pred: ln[i], x0: x - 13, y0: 110, x1: x + 14, y1: y1 - 4, R: Gl, base: 2, seed: 3 + i + k * 3, pick: (px, py) => { const c = ch[i]; if (py >= c.y && py < c.y + c.h) { return c.f(px - x, py - c.y, c.h) || c.R; } return Gl; } }));
  items.push({ pred: rd(cx, 88, 12), x0: cx - 12, y0: 76, x1: cx + 12, y1: 100, R: GR, base: 2, seed: 9 + k, pick: (px, py) => (Math.hypot(px - cx, py - 88) < 5 ? GG : GR) });
  for (const s of [-1, 1]) items.push({ pred: rd(cx + s * 25, 102, 6.5), x0: cx + s * 25 - 7, y0: 95, x1: cx + s * 25 + 7, y1: 109, R: GG, base: 1, seed: 20, p: 6, pick: () => (s > 0 ? Gl : GR) });
  lights(T, items, (x) => (x > cx + 1 ? 0 : 0));
  for (const x of [cx - 16, cx + 16]) for (let y = 128; y < y1 - 2; y++) T.px(x - 1, y, at(Hl, 1)); }
const band = (R, f) => ({ R, f });
// a heraldic charge for a window: fn(u, v, h) -> a ramp where the charge is, else null; u from the lancet's axis
const CH = {
  bell: (cx0) => (u, v, h) => (bellIn(0, 2, h - 4)(u, v) ? GG : null),
  chev: (u, v, h) => (Math.abs(u) < 11 && Math.abs(Math.abs(u) * 0.8 - (h * 0.55 - v)) < 2.4 ? GG : null),
  bar: (u, v, h) => (Math.abs(v - h / 2) < 3 ? GG : null),
  cross: (u, v, h) => ((Math.abs(u) < 2 && v > 3 && v < h - 3) || (Math.abs(v - h * 0.4) < 2 && Math.abs(u) < 9) ? GG : null),
  saltire: (u, v, h) => (Math.abs(Math.abs(u) - (v - h / 2) * 0.5) < 1.6 && Math.abs(v - h / 2) < h / 2 - 3 ? GG : null),
};
// 3. tall heraldic windows in tracery
export function heraldicGlass() { const T = new Tx(256); ashlar(T, 0, 0, W, 256, Hl, 2, { seed: 15, ws: [16, 24, 32, 24] });
  const y1 = 206;
  triple(T, 102, y1, 0, [{ y: 150, h: 34, R: GR, f: CH.chev }, { y: 146, h: 40, R: GR, f: CH.bell() }, { y: 150, h: 34, R: GG, f: (u, v, h) => (Math.abs(u) < 3 || Math.abs(v - h / 2) < 3 ? GR : null) }]);
  triple(T, 358, y1, 1, [{ y: 152, h: 30, R: Gl, f: (u, v, h) => (CH.saltire(u, v, h) ? GG : null) }, { y: 146, h: 40, R: GG, f: (u, v, h) => (bellIn(0, 2, h - 4)(u, v) ? GR : null) }, { y: 152, h: 30, R: GR, f: CH.bar }]);
  // two single lancets between: one with a bell in a roundel and a red field, one a gold cross on blue
  const single = (cx, k) => { const o = lancet(cx, 120, 15, 7), g = lancet(cx, 120, 15); inside(T, o, cx - 23, 20, cx + 23, y1 + 4, (x, y) => (g(x, y) ? 0 : at(Hl, 3 - (x < cx - 15 ? 1 : 0))));
    quarry(T, g, cx - 15, 70, cx + 16, y1 - 4, Gl, 2, { seed: 30 + k, pick: (x, y) => { const u = x - cx; if (k === 0) { if (y > 138 && y < 176) return Math.hypot(u, y - 157) < 11 ? (Math.hypot(u, y - 157) < 8 && bellIn(0, 148, 18)(u, y) ? GG : GR) : GR; return Gl; } if (y > 132 && y < 184) return CH.cross(u, y - 132, 52) ? GG : Gl; return Gl; } });
    for (let y = 84; y < y1 - 4; y++) T.px(cx, y, at(Hl, 1)); };
  single(222, 0); single(478, 1);
  for (const cx of [102, 358, 222, 478]) { const w = cx < 300 && (cx === 102 || cx === 358) ? 62 : 24; for (let x = cx - w; x <= cx + w; x++) { T.px(x, y1 + 4, at(Hl, 5)); T.px(x, y1 + 5, at(Hl, 4)); T.px(x, y1 + 6, at(Hl, 2)); T.px(x, y1 + 7, at(Hl, 1)); } }
  cornice(T, 0, Hl, 3);
  plinth(T, 236, 256, Hl, 2, { slab: 48 });
  for (const cx of [102, 358]) pool(T, cx, 160, 70, 60, 1); sink(T, 0, 30, 2);
  // a wall torch between the windows with its pool
  for (const x of [226 + 0, 482]) { } return T; }

// 4. a minstrels' gallery front: oak posts, panels pierced with different tracery, shields of arms, corbels, banners
export function minstrelFront() { const T = new Tx(224); ashlar(T, 0, 0, W, 224, Hl, 1, { seed: 3 }); T.rect(0, 0, W, 66, 0);
  planksH(T, 0, 0, W, 66, Dp, 0, { ph: 8, seed: 2 }); for (let x = 0; x < W; x += 64) { beam(T, x + 20, 0, x + 28, 66, Wd, 1); }
  const L = new Tx(224);
  // the stone below, then the fascia beam with its carved running band
  for (let y = 130; y < 224; y++) for (let x = 0; x < W; x++) T.px(x, y, T.get(x, y));
  ashlar(T, 0, 134, W, 224, Hl, 2, { seed: 17 });
  beam(L, 0, 64, W, 8, Wd, 4); beam(L, 0, 114, W, 18, Wd, 3);
  for (let x = 0; x < W; x += 8) { L.rect(x + 1, 118, 6, 8, at(Wd, 2)); L.rect(x + 3, 120, 2, 4, at(Wd, 4)); L.px(x + 1, 118, at(Wd, 4)); }
  const heads = [['bell', CP, Gd], ['cross', Ir, Gd], ['chev', Gl, Gd], ['bend', Gd, CP]];
  for (let k = 0; k < 8; k++) { const px = k * 64, cx = px + 32;
    post(L, px - 3, 72, 114, 8, Wd, 3); L.rect(px - 5, 70, 12, 3, at(Wd, 4)); L.rect(px - 4, 132, 10, 3, at(Wd, 2));                       // newel
    // the stone corbel under every post: three steps
    for (let s = 0; s < 3; s++) L.rect(px - 4 - (2 - s) * 1 + 0, 135 + s * 8, 10 + (2 - s) * 2, 8, at(Hl, 4 - s * 0.6 + (s === 0 ? 0 : 0)));
    L.rect(px - 7, 135, 16, 2, at(Hl, 5));
    // the panel: even k shield, odd k pierced
    L.rect(px + 5, 76, 54, 38, at(Wd, 2)); for (let y = 76; y < 114; y++) for (let x = px + 5; x < px + 59; x++) { if (y === 76 || x === px + 5) L.px(x, y, at(Wd, 1)); else if (x === px + 58 || y === 113) L.px(x, y, at(Wd, 3)); }
    L.rect(px + 8, 79, 48, 32, at(Wd, 1));
    if (k % 2 === 1) { const pierce = (x, y) => { L.px(x, y, at(Dp, 0)); }, kind = (k - 1) / 2;
      for (let y = 80; y < 110; y++) for (let x = px + 9; x < px + 55; x++) { const u = x - cx, v = y - 94; let on = false;
        if (kind === 0) on = [[-8, 0], [8, 0], [0, -8], [0, 8]].some(([a, b]) => Math.hypot(u - a, v - b) < 6) || Math.hypot(u, v) < 7;                // quatrefoil
        if (kind === 1) on = Math.abs(u + 14) < 4 && v > -12 && v < 12 && (v > -8 || Math.hypot(u + 14, v + 8) < 4.5) || Math.abs(u - 14) < 4 && v > -12 && v < 12 && (v > -8 || Math.hypot(u - 14, v + 8) < 4.5) || Math.abs(u) < 4 && v > -4 && v < 12;     // lancets
        if (kind === 2) on = [[-10, 3], [10, 3], [0, -6]].some(([a, b]) => Math.hypot(u - a, v - b) < 6.5);                                                          // trefoil
        if (kind === 3) on = Math.hypot(u, v) < 9.5 && !(Math.hypot(u, v) < 4) || Math.abs(u) < 2 && Math.abs(v) < 13 || (Math.abs(v) < 2 && Math.abs(u) < 20);                // wheel
        if (on) pierce(x, y); }
      for (let y = 80; y < 110; y++) for (let x = px + 9; x < px + 55; x++) if (L.get(x, y) === at(Dp, 0)) { if (L.get(x - 1, y) !== at(Dp, 0)) L.px(x, y, at(Dp, 0)); } }
    else { const [dv, F, Cc] = heads[(k / 2) | 0]; heater(L, cx, 78, 22, 29, F, 2, { rim: Gd, f: (i, j, w, h) => { if (dv === 'bell') return null; if (dv === 'cross') return (Math.abs(i) < 2 || Math.abs(j - 11) < 2) ? [Gd, 3] : null; if (dv === 'chev') return Math.abs(Math.abs(i) * 0.8 - (16 - j)) < 2 ? [Gd, 3] : null; if (dv === 'bend') return Math.abs(i + (j - 14) * 0.7) < 3 ? [CP, 2] : null; return null; } }); if (dv === 'bell') bell(L, cx, 86, Gd, 0); }
  }
  // banners over the rail and torches in brackets under the beam
  drape(L, 3 * 64 + 20, 72, 20, 86, CP, 2, { rod: true, trim: true, hem: 'swallow', tail: 8, seed: 3 }); bell(L, 3 * 64 + 30, 100, Gd, -0.2);
  drape(L, 6 * 64 + 16, 72, 22, 70, Ir, 2, { rod: true, trim: true, hem: 'points', tail: 6, pts: 3, seed: 6 });
  for (const x of [128 + 32, 384 + 32]) { for (let j = 0; j < 14; j++) L.px(x, 132 + j, at(Ir, 3)); L.rect(x - 3, 146, 7, 2, at(Ir, 3)); }
  T.lay(L, { dx: -3, dy: 3, d: 1 });
  for (const x of [160, 416]) { T.rect(x - 2, 154, 5, 5, at(Lt, 1.5)); T.rect(x + 1, 154, 2, 5, at(Lt, 2.2)); flame(T, x, 154, 9, 3); pool(T, x, 170, 36, 40, 3, { under: true }); }
  plinth(T, 210, 224, Hl, 2, { slab: 40 }); sink(T, 0, 60, 2); return T; }

const SK = E.skin || undefined;
import { HP } from './_parallax_kit.mjs';
// 5. linenfold wainscot under a wall of portraits in gilt frames
function linenfold(T, x0, y0, w, h, base) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let t = base; const edge = Math.min(x, y, w - 1 - x, h - 1 - y);
  if (edge === 0) t = base - 2; else if (edge === 1) t = base + (x > w / 2 || y < 2 ? 1 : -1); else if (edge === 2) t = base - 1; else { const q = (x - 3) % 5; const cap = y < 6 || y > h - 7; t = base + (q === 0 ? -1 : q === 1 || q === 2 ? 0 : q === 3 ? 1 : 0) + (cap && (q === 2) ? -1 : 0); }
  T.px(x0 + x, y0 + y, at(Wd, t)); } }
function portrait(T, x, y, w, h, o) { const oval = o.oval, cx = x + w / 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5 - w / 2) / (w / 2), v = (j + 0.5 - h / 2) / (h / 2); if (oval && u * u + v * v > 1) continue; const e = oval ? (u * u + v * v > 0.72 ? 1 : 0) : (Math.min(i, j, w - 1 - i, h - 1 - j) < 3 ? 1 : 0);
    T.px(x + i, y + j, e ? at(Gd, (i > w / 2 || j < 2 ? 3.4 : 1.6) - (Math.min(i, j, w - 1 - i, h - 1 - j) === 2 && !oval ? 1.4 : 0)) : at(o.bg || Dp, 1 + (i > w * 0.6 ? 0.6 : 0))); }
  const ix = x + 4, iw = w - 8, hy = y + Math.round(h * 0.4), hr = Math.max(4, Math.round(w * 0.2));
  T.poly([[cx - iw * 0.42, y + h - 4], [cx - iw * 0.3, hy + hr + 3], [cx + iw * 0.3, hy + hr + 3], [cx + iw * 0.42, y + h - 4]], (px, py) => at(o.coat, 1.4 + (px > cx + 2 ? 1 : 0)));
  if (o.collar) T.rect(Math.round(cx - hr * 0.7), hy + hr, Math.round(hr * 1.4), 2, at(E.marble, 6));
  const skin = HP.skin; for (let j = -hr - 1; j <= hr + 1; j++) for (let i = -hr + 1; i < hr; i++) { const u = i / (hr - 0.5), v = j / (hr + 1.5); if (u * u + v * v > 1) continue; T.px(cx + i, hy + j, at(skin, 1.6 + (u > 0.25 ? 1.2 : u < -0.5 ? -0.7 : 0.4))); }
  T.px(cx - 2, hy - 1, at(Dp, 0)); T.px(cx + 2, hy - 1, at(Dp, 0)); T.px(cx + 1, hy + 1, at(skin, 1)); T.px(cx - 1, hy + hr - 2, at(skin, 0.6)); T.px(cx, hy + hr - 2, at(skin, 0.6));
  const k = o.kind, sty = o.sty || 0, HC = [E.bark, Rg, Bn, Ea][sty % 4], hcb = [1.4, 1.4, 2.6, 1.6][sty % 4];
  if (k !== 'helm' && k !== 'hood') { for (let j = -hr - 1; j <= 3; j++) for (let i = -hr; i <= hr; i++) { const u = i / (hr + 0.5), v = j / (hr + 1.5); if (u * u + v * v > 1.18 || (u * u + v * v < 0.72 && j > -hr * 0.5)) continue; if (j < -hr * 0.5 || (Math.abs(i) >= hr - 1 && j < 4)) T.px(cx + i, hy + j, at(HC, hcb + (i > 1 ? 0.8 : 0))); } }
  T.rect(cx - 4, hy - 3, 3, 1, at(k === 'helm' ? Ste : HC, 1)); T.rect(cx + 1, hy - 3, 3, 1, at(k === 'helm' ? Ste : HC, 1)); T.px(cx - 1, hy + 1, at(skin, 3.4)); T.rect(cx - 2, hy + hr - 3, 4, 1, at(Dp, 0));
  if (k !== 'hood' && sty % 2 === 1 || k === 'bald' || k === 'crown') for (let j = 1; j <= hr + 2; j++) { const w = Math.max(1, hr - 1 - Math.floor(j * 0.45)); for (let i = -w; i <= w; i++) if (j > 1 || Math.abs(i) > 2) { if (j === hr - 2 && Math.abs(i) < 2) continue; T.px(cx + i, hy + j + 1, at(HC, hcb + (i > 0 ? 0.6 : -0.2))); } }
  if (k === 'helm') T.rect(cx - hr, hy - hr - 1, hr * 2, hr, at(Ste, 1.6)), T.rect(cx + 1, hy - hr - 1, hr - 1, 2, at(Ste, 3)); if (k === 'crown') { T.rect(cx - hr, hy - hr - 2, hr * 2, 3, at(Gd, 3)); for (let i = -hr; i < hr; i += 3) T.rect(cx + i, hy - hr - 4, 2, 2, at(Gd, 3.6)); }
  if (k === 'horns') { for (const s of [-1, 1]) for (let j = 0; j < 5; j++) T.px(cx + s * (hr - 1 + (j > 2 ? 1 : 0)), hy - hr - j, at(Bn, 1.6 + (s > 0 ? 1 : 0))); }
  if (k === 'hood') T.poly([[cx - hr - 2, hy + 3], [cx - hr, hy - hr - 2], [cx + hr, hy - hr - 2], [cx + hr + 2, hy + 3], [cx + hr - 2, hy + 1], [cx - hr + 2, hy + 1]], at(o.coat, 0.8)); if (k === 'hair') T.rect(cx - hr + 1, hy - hr - 1, hr * 2 - 2, 3, at(E.bark, 2)); if (k === 'bald') T.rect(cx - 2, hy - hr, 4, 1, at(skin, 3)); }
export function oakPortraits() { const T = new Tx(208); ashlar(T, 0, 0, W, 152, Hl, 1, { seed: 21 }); beam(T, 0, 0, W, 10, Wd, 3); linenfold; 
  for (let x = 0; x < W; x += 32) linenfold(T, x, 158, 32, 50, 2); beam(T, 0, 148, W, 10, Wd, 4); for (let x = 0; x < W; x++) { T.px(x, 147, at(Wd, 1)); }
  const L = new Tx(208), P = [[26, 36, 50, 0, 'helm', CP, 0], [92, 26, 34, 1, 'crown', Ir, 1], [150, 44, 34, 0, 'horns', Gn, 0], [226, 34, 48, 0, 'hood', Ir, 0], [296, 30, 38, 1, 'hair', CP, 1], [356, 40, 56, 0, 'bald', Gn, 0], [424, 28, 36, 1, 'crown', CP, 0], [472, 30, 44, 0, 'horns', Ir, 1]];
  P.forEach(([x, w, h, oval, kind, coat, collar], i) => { const y = 24 + (i % 3) * 6; L.line(x + w / 2, 10, x + 3, y, at(Rg, 2)); L.line(x + w / 2, 10, x + w - 3, y, at(Rg, 2)); L.rect(x + w / 2 - 1, 10, 3, 3, at(Gd, 2)); portrait(L, x, y, w, h, { oval, kind, coat, collar, sty: i, bg: i % 2 ? Dp : Ea }); });
  for (const x of [200, 268, 452]) { const y = 96; for (let j = 0; j < 10; j++) L.px(x, y + 6 + j, at(Ir, 3)); }
  T.lay(L, { dx: -3, dy: 3, d: 1 });
  for (const x of [196, 262, 446]) { torch(T, x, 92, { h: 8 }); pool(T, x, 98, 40, 56, 3); }
  sink(T, 0, 30, 2); plinth(T, 200, 208, Wd, 2); return T; }

// 6. the carved oak screen of the screens passage: doors, a hatch, a frieze, the gallery fascia over
export function screensWall() { const T = new Tx(224); boards(T, 0, 40, W, 224, Wd, 2, { pw: 8, seed: 5 }); beam(T, 0, 0, W, 34, Wd, 2); for (let x = 0; x < W; x += 16) { T.rect(x + 2, 6, 12, 22, at(Wd, 1)); T.rect(x + 4, 8, 8, 2, at(Wd, 3)); }
  beam(T, 0, 34, W, 6, Wd, 4); beam(T, 0, 40, W, 6, Wd, 1);
  const L = new Tx(224), doors = [[48, 0], [320, 1]], hatches = [[176, 0], [432, 1]];
  for (let x = 0; x < W; x += 32) { if (doors.some(([d]) => Math.abs(x + 16 - d) < 36) || hatches.some(([d]) => Math.abs(x + 16 - d) < 28)) continue; linenfold(T, x + 1, 154, 30, 62, 2); }
  for (let x = 0; x < W; x += 16) { T.rect(x + 2, 108, 12, 14, at(Wd, 1)); T.rect(x + 4, 110, 8, 10, at(Wd, 3)); const c = (x / 16) % 4; if (c === 0) T.rect(x + 9, 112, 3, 6, at(Wd, 1)); if (c === 1) T.rect(x + 7, 114, 7, 2, at(Wd, 1)); if (c === 2) { T.rect(x + 8, 112, 4, 2, at(Wd, 1)); T.rect(x + 8, 116, 4, 2, at(Wd, 1)); } if (c === 3) T.ellipse(x + 10, 115, 3, 3, at(Wd, 1)); }
  beam(T, 0, 98, W, 8, Wd, 4); beam(T, 0, 122, W, 8, Wd, 3);
  for (const [cx, k] of doors) { const o = segArch(cx, 152, 22, 14), oo = segArch(cx, 152, 22, 14, 5); inside(L, oo, cx - 28, 130, cx + 28, 224, (x, y) => (o(x, y) ? 0 : at(Wd, 4 - (x < cx - 20 ? 2 : 0))));
    for (let y = 136; y < 218; y++) for (let x = cx - 22; x < cx + 22; x++) if (o(x, y)) L.px(x, y, ((x - cx + 22) % 7 === 0) ? at(Wd, 1) : at(Wd, 2 + ((x - cx) > 8 ? 1 : 0)));
    if (k === 0) { for (const y of [152, 190]) strap(L, cx - 22, y, cx + 22, y + 4, Ir, 2.5); L.ellipse(cx + 12, 182, 3, 3, at(Ir, 3.6)); } else { for (let y = 144; y < 216; y += 8) for (let x = cx - 18; x < cx + 20; x += 8) L.rect(x, y, 2, 2, at(Ir, 4)); L.rect(cx - 8, 160, 16, 24, at(Wd, 1)); L.rect(cx - 8, 160, 16, 2, at(Wd, 4)); L.rect(cx + 8, 186, 3, 6, at(Ir, 3)); }
    L.rect(cx - 26, 216, 52, 8, at(Hl, 2)); L.rect(cx - 26, 216, 52, 2, at(Hl, 4)); }
  for (const [cx, k] of hatches) { const hole = rect(cx - 15, 160, cx + 15, 196); inside(L, rect(cx - 19, 156, cx + 19, 200), cx - 19, 156, cx + 19, 200, (x, y) => (hole(x, y) ? at(Dp, 0) : at(Wd, 4 - (x < cx - 16 ? 2 : 0) - (y > 196 ? 1 : 0))));
    if (k === 0) { for (let j = 0; j < 4; j++) { L.px(cx - 10 + j * 7, 164, at(Ir, 3)); chainV(L, cx - 10 + j * 7, 164, 172 + j * 2, Ir, 3); } for (let i = -4; i < 6; i++) for (let j = 0; j < 7; j++) if (Math.hypot(i, j - 3) < 4) L.px(cx - 6 + i + 12, 172 + j, at(Bz, 3 + (i > 0 ? 1 : 0))); }
    else { planksH(L, cx - 15, 160, cx + 15, 192, Wd, 2, { ph: 8, seed: 3 }); L.rect(cx - 15, 160, 30, 1, at(Wd, 4)); L.rect(cx + 8, 174, 5, 2, at(Ir, 3)); } L.rect(cx - 21, 198, 42, 3, at(Wd, 5)); L.rect(cx - 21, 201, 42, 2, at(Wd, 1)); }
  for (let x = 0; x < W; x += 128) post(L, x - 5, 40, 224, 10, Wd, 3);
  T.lay(L, { dx: -2, dy: 2, d: 1 }); pool(T, 180, 170, 50, 50, 2); pool(T, 52, 190, 40, 50, 2); sink(T, 0, 40, 2); plinth(T, 218, 224, Wd, 1); return T; }

// a gargoyle's face, front on, carved of hall stone, lit from the upper right; kind: imp | hound | bat | ram
export function gargFace(T, cx, y0, kind) { const tone = (u, v) => 3 + (u > 0.3 ? 1 : u < -0.5 ? -1 : 0) + (v < -0.5 ? 1 : v > 0.6 ? -1 : 0); const put = (x, y, t) => T.px(x, y, at(Hl, t));
  const hx = kind === 'hound' ? 7 : 8, hy = 10; for (let j = -hy; j <= hy; j++) for (let i = -hx; i <= hx; i++) { const u = i / hx, v = j / hy; if (u * u + v * v > 1) continue; put(cx + i, y0 + hy + j, tone(u, v)); }
  const horn = (s, h, curl) => { for (let j = 0; j < h; j++) { const x = cx + s * (6 + Math.round(j * (curl ? 0.5 : 0.2))), y = y0 + 3 - j; put(x, y, 4 + (s > 0 ? 1 : 0)); put(x - s, y, 3); if (j < 2) put(x + s, y, 2); } };
  if (kind === 'imp') { horn(-1, 7, 1); horn(1, 7, 1); } if (kind === 'ram') for (const s of [-1, 1]) { for (let a = 0; a < 5.2; a += 0.15) { const r = 8 - a * 0.9, x = cx + s * (9 + Math.cos(a + 3.4 * 0) * r * 0.5 * 0 - 0) + s * Math.round(Math.cos(a) * r * (s) * 0 ), y = y0 + 11 + Math.round(Math.sin(a) * r * 0.9); } 
    for (let a = 0; a < 4.6; a += 0.12) { const r = 7.5 - a * 1.0 + 1.4, x = cx + s * (10 + Math.round(Math.sin(a) * r * 0.6)), y = y0 + 8 - Math.round(Math.cos(a) * r * 0.7) + 3; put(x, y, 4 + (s > 0 ? 1 : 0)); put(x, y + 1, 3); } }
  if (kind === 'bat') for (const s of [-1, 1]) for (let j = 0; j < 12; j++) for (let i = 0; i < 6 - Math.floor(j / 2.4); i++) put(cx + s * (5 + i) + (s > 0 ? 0 : -1), y0 + 2 - j + 3, 3 + (s > 0 ? 1 : -1) + (i === 0 ? -1 : 0));
  if (kind === 'hound') { for (const s of [-1, 1]) for (let j = 0; j < 11; j++) for (let i = 0; i < 4; i++) put(cx + s * (hx + i - 1) + (s < 0 ? -3 : 0), y0 + 4 + j, 2 + (s > 0 ? 1.4 : 0) - (j > 7 ? 1 : 0)); for (let j = 0; j < 9; j++) for (let i = -4; i <= 4; i++) if (Math.abs(i) < 5 - j * 0.15) put(cx + i, y0 + 11 + j, 3 + (i > 1 ? 1 : 0) + (j > 7 ? -1 : 0)); }
  const ey = y0 + (kind === 'hound' ? 8 : 9);
  for (const s of [-1, 1]) { T.rect(cx + s * 4 - 1, ey, 3, 2, at(Hl, 0)); T.px(cx + s * 4 + (s > 0 ? 0 : 0), ey + 1, at(Fl, 2)); T.px(cx + s * 4 - s, ey - 1, at(Hl, 1)); }
  const my = y0 + (kind === 'hound' ? 17 : 15); if (kind !== 'ram') { T.rect(cx - 5, my, 11, 3, at(Hl, 0)); for (const i of [-4, -1, 2, 4]) { T.rect(cx + i, my, 1, 2, at(Hl, 6)); } if (kind === 'imp') { T.rect(cx - 6, my - 1, 2, 2, at(Hl, 0)); T.rect(cx + 5, my - 1, 2, 2, at(Hl, 0)); } } else { T.rect(cx - 3, my - 1, 7, 2, at(Hl, 0)); T.rect(cx - 2, my - 5, 2, 3, at(Hl, 1)); T.rect(cx + 1, my - 5, 2, 3, at(Hl, 1)); }
  put(cx - 1, y0 + 12, 1); put(cx, y0 + 12, 1); }
// 7. a buttressed wall where gargoyle corbels carry a blind arcade of the upper storey
export function gargoyleCorbels() { const T = new Tx(240); ashlar(T, 0, 0, W, 240, Hl, 2, { seed: 31 });
  const heads = ['hound', 'imp', 'bat', 'ram'], L = new Tx(240);
  for (let k = 0; k < 4; k++) { const bx = k * 128, cx = bx + 64;
    const o = roundArch(cx, 96, 46), oo = roundArch(cx, 96, 46, 0); inside(T, o, cx - 46, 20, cx + 46, 150, (x, y) => at(Dp, 1 + (y > 120 ? 0 : 0) + (x > cx + 30 ? 0 : 0)));
    ashlar(T, cx - 46, 100, cx + 46, 150, Dp, 1, { seed: 41 + k }); inside(T, (x, y) => y < 100 && o(x, y), cx - 46, 20, cx + 46, 100, (x, y) => at(Dp, 1));
    ring(T, 'round', cx, 96, 46, 7, 126, Hl, 3, { seed: 50 + k });
    // slit lights below, shifted differently in each bay
    const sx = cx - 40 + k * 16; for (let y = 160; y < 196; y++) { T.rect(sx - 2, y, 5, 1, at(Hl, 0)); } T.rect(sx - 1, 160, 3, 36, at(k % 2 ? Gl : Dp, k % 2 ? 1 : 0)); T.rect(sx - 4, 158, 9, 2, at(Hl, 4)); T.rect(sx - 4, 196, 9, 3, at(Hl, 4)); }
  for (let k = 0; k < 4; k++) { const bx = k * 128;                                                                                                                      // buttresses (their centre lines are the springers)
    const lc = (x0, w, y0, y1, b) => { for (let y = y0; y < y1; y++) for (let x = 0; x < w; x++) { const u = x / w; T.px(bx - w / 2 + x, y, at(Hl, b + (u < 0.15 ? -1 : u > 0.75 ? 1 : 0) + (u > 0.9 ? 0 : 0) + (y === y0 ? 1 : 0) - ((y - y0) % 8 === 7 ? 2 : 0))); } };
    lc(0, 24, 100, 150, 3); lc(0, 30, 150, 200, 3); lc(0, 36, 200, 240, 3);
    for (const [y, w1, w2] of [[148, 24, 30], [198, 30, 36]]) for (let j = 0; j < 5; j++) { for (let x = 0; x < w1 + j * (w2 - w1) / 5; x++) { const xx = bx - w1 / 2 - j * (w2 - w1) / 10 + x; T.px(xx, y + j, at(Hl, j === 0 ? 5 : j < 3 ? 4 : 2)); } } }
  for (let k = 0; k < 4; k++) { const bx = k * 128; for (let j = 0; j < 16; j++) { const hw = 7 - Math.floor(j * 0.3); for (let i = -hw; i <= hw; i++) L.px(bx + i, 118 + j, at(Hl, 2.6 + (i > 2 ? 1 : 0) - (j > 11 ? 1 : 0))); } for (let j = 0; j < 6; j++) { for (let i = -10; i <= 10; i++) L.px(bx + i, 92 + j - 0, at(Hl, 4 - (j > 3 ? 1.5 : 0) + (i > 5 ? 0.5 : 0))); } gargFace(L, bx, 96, heads[k]); }
  T.lay(L, { dx: -3, dy: 4, d: 2 });
  cornice(T, 0, Hl, 3); plinth(T, 228, 240, Hl, 2, { slab: 40 }); sink(T, 0, 40, 2); sink(T, 200, 240, 1, false); return T; }

// 8. three chimney breasts: a stone hood, a coppered hood, a carved overmantel; a fire in each, arms above
export function chimneyBreasts() { const T = new Tx(240); ashlar(T, 0, 0, W, 240, Hl, 1, { seed: 61 });
  const hearths = [[80, 0], [250, 1], [420, 2]], L = new Tx(240);
  for (const [cx, k] of hearths) { const hw = 38, top = 190, fl = 234;
    // the firebox: dark brick, logs, flames
    T.rect(cx - hw, top, hw * 2, fl - top, at(Dp, 0)); bricks(T, cx - hw + 2, top + 4, cx + hw - 2, fl, Ir, 1, { bw: 12, bh: 6, seed: 4 + k }); for (let y = top + 6; y < fl; y++) for (let x = cx - hw + 2; x < cx + hw - 2; x++) { const d = Math.hypot((x - cx) / 34, (y - fl) / 40); if (d < 0.55) T.px(x, y, at(Fl, 1.2 + (0.55 - d) * 4)); }
    T.rect(cx - 26, fl - 6, 52, 6, at(Wd, 1)); T.rect(cx - 22, fl - 10, 44, 4, at(Wd, 2)); T.rect(cx - 22, fl - 10, 44, 1, at(Wd, 4)); flame(T, cx - 10, fl - 10, 26, 6); flame(T, cx + 10, fl - 10, 20, 5); flame(T, cx, fl - 10, 32, 7); for (const s of [-1, 1]) { T.rect(cx + s * 30 - 1, fl - 16, 3, 16, at(Ir, 3)); T.rect(cx + s * 30 - 2, fl - 18, 5, 3, at(Ir, 4)); }
    // jambs
    for (const s of [-1, 1]) for (let y = top - 4; y < fl + 6; y++) for (let x = 0; x < 12; x++) { const xx = s < 0 ? cx - hw - 12 + x : cx + hw + x; T.px(xx, y, k === 2 ? at(Wd, 3 + (x > 8 ? 1 : x < 2 ? -1 : 0)) : at(Hl, 3 + (x > 8 ? 1 : x < 2 ? -1 : 0) - ((y - top) % 8 === 7 ? 2 : 0))); }
    T.rect(cx - hw - 18, fl + 6 - 0, hw * 2 + 36, 6 - 0, at(Hl, 4)); T.rect(cx - hw - 18, fl + 6, hw * 2 + 36, 1, at(Hl, 6));
    if (k === 0) { for (let j = 0; j < 8; j++) L.rect(cx - hw - 12 - j, top - 12 + j - 0, hw * 2 + 24 + j * 2, 1, at(Hl, 5 - j * 0.35)); L.rect(cx - hw - 14, top - 4, hw * 2 + 28, 8, at(Hl, 4)); L.rect(cx - hw - 14, top - 4, hw * 2 + 28, 1, at(Hl, 6));
      for (let y = 100; y < top - 12; y++) { const t = (y - 100) / (top - 112), hwy = Math.round(26 + t * 30); for (let x = -hwy; x < hwy; x++) L.px(cx + x, y, at(Hl, 3 + (x > hwy - 7 ? 1 : x < -hwy + 5 ? -1 : 0) - ((y - 100) % 8 === 7 ? 2 : 0))); }
      for (let y = 0; y < 100; y++) for (let x = -22; x < 22; x++) L.px(cx + x, y, at(Hl, 3 + (x > 14 ? 1 : x < -16 ? -1 : 0) - (y % 8 === 7 ? 2 : 0))); heater(L, cx, 122, 22, 28, CP, 2, { rim: Gd }); bell(L, cx, 130, Gd, 0); }
    if (k === 1) { const f = (y) => 18 + Math.max(0, (y - 104)) * 0.75; for (let y = 0; y < top - 6; y++) { const hwy = y < 104 ? 10 : Math.round(f(y)); for (let x = -hwy; x < hwy; x++) { const u = (x + hwy) / (2 * hwy); L.px(cx + x, y, at(Bz, 2 + (u < 0.15 ? -1 : u > 0.7 ? 1.4 : u > 0.5 ? 0.6 : 0) + (y > top - 14 ? -0.4 : 0))); } }
      for (const y of [30, 70, 108, 150]) { const hwy = y < 104 ? 12 : Math.round(f(y)) + 2; strap(L, cx - hwy, y, cx + hwy, y + 4, Ir, 2); for (const s of [-1, 1]) L.rect(cx + s * (hwy - 3), y + 1, 2, 2, at(Ir, 4)); } L.rect(cx - 62, top - 8, 124, 6, at(Ir, 3)); L.rect(cx - 62, top - 8, 124, 1, at(Ir, 5)); }
    if (k === 2) { L.rect(cx - 56, top - 8, 112, 8, at(Hl, 5)); L.rect(cx - 56, top - 8, 112, 1, at(Hl, 7)); L.rect(cx - 52, top - 2, 104, 4, at(Hl, 2));
      for (let y = 112; y < top - 8; y++) for (let x = -46; x < 46; x++) { const e = Math.min(x + 46, 45 - x, y - 112); L.px(cx + x, y, at(Wd, e < 2 ? (e === 0 ? 1 : 3) : 2 + (x > 30 ? 1 : 0))); }
      for (const s of [-1, 1]) { shaft(L, cx + s * 36, 118, top - 10, 7, Wd, 3, { cap: 5, base: 4 }); } L.rect(cx - 50, 108, 100, 6, at(Wd, 4)); L.rect(cx - 50, 108, 100, 1, at(Wd, 5)); heater(L, cx, 128, 24, 30, Ir, 2, { rim: Gd, f: (i, j) => (Math.abs(i) < 2 || Math.abs(j - 12) < 2 ? [Gd, 3] : null) });
      for (let y = 0; y < 108; y++) for (let x = -30; x < 30; x++) L.px(cx + x, y, at(Hl, 3 + (x > 22 ? 1 : x < -24 ? -1 : 0) - (y % 8 === 7 ? 2 : 0))); } }
  T.lay(L, { dx: -3, dy: 3, d: 1 });
  for (const [cx] of hearths) { pool(T, cx, 200, 80, 70, 3, { under: true }); pool(T, cx, 214, 40, 30, 2); }
  plinth(T, 234, 240, Hl, 2); sink(T, 0, 40, 2); return T; }

// 9. a long hall of pillars in three depths: fluted drums under a carved architrave, a red glow far down the hall
export function pillarHall() { const T = new Tx(256); for (let y = 0; y < 256; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1 + (y > 120 ? 0.4 : 0)));
  ashlar(T, 0, 0, W, 256, Dp, 1, { seed: 71 }); for (let i = 0; i < 6; i++) { pool(T, 40 + i * 90, 190, 40, 60, 1, { up: 1 }); }
  const row = (n, w, y0, y1, base, off, dep) => { const sp = W / n; for (let k = 0; k < n; k++) { const cx = Math.round(k * sp + off);
    shaft(T, cx, y0, y1, w, Hl, base, { cap: Math.round(w * 0.45), base: Math.round(w * 0.4) }); for (let y = y0 + 8; y < y1 - 8; y++) for (let x = cx - w / 2 + 3; x < cx + w / 2 - 2; x += 5) if ((x - cx + w) % 5 === 0) T.px(x, y, at(Hl, base - 1 + (x > cx ? 0 : 0))); } 
    beam(T, 0, y0 - 14, W, 14, Hl, base + 0.4); for (let x = 0; x < W; x += 16) { T.rect(x + 2, y0 - 11, 8, 8, at(Hl, base - 1)); T.rect(x + 3, y0 - 10, 6, 6, at(Hl, base)); if (dep === 0) bell(T, x + 6, y0 - 11, Gd, -2.4); } };
  row(12, 12, 100, 214, 1, 8, 2); row(8, 18, 78, 226, 2, 24, 1);
  for (const x of [20, 150, 280, 400]) { flame(T, x, 186, 5, 2); }
  // far red glow low down the hall
  pool(T, 256, 200, 90, 30, 2, { up: 1 });
  const L = new Tx(256); const n = 4; for (let k = 0; k < n; k++) { const cx = k * 128 + 14, w = 30; shaft(L, cx, 54, 242, w, Hl, 3, { cap: 14, base: 12 }); for (let y = 70; y < 228; y++) for (const o of [-9, -3, 3, 9]) L.px(cx + o, y, at(Hl, o > 0 ? 3 : 2)); }
  beam(L, 0, 36, W, 18, Hl, 3.4); for (let x = 0; x < W; x += 16) { L.rect(x + 3, 40, 10, 10, at(Hl, 2)); L.rect(x + 4, 41, 8, 8, at(Hl, 3)); if ((x >> 4) % 4 === 1) bell(L, x + 8, 41, Gd, -1); }
  for (let k = 0; k < n; k++) { const cx = k * 128 + 14; torch(L, cx + 70, 110, { h: 9 }); }
  T.lay(L, { dx: -3, dy: 3, d: 1 }); for (let k = 0; k < n; k++) pool(T, k * 128 + 84, 120, 44, 56, 3);
  plinth(T, 244, 256, Hl, 2, { slab: 48 }); sink(T, 0, 40, 2); return T; }

// 10. a two-storey timber gallery: posts, knee braces, a jettied walk with three kinds of rail, doors off it, eaves over
export function timberGallery() { const T = new Tx(240); ashlar(T, 0, 40, W, 240, Hl, 1, { seed: 81 }); planksH(T, 0, 0, W, 40, Dp, 0, { ph: 8, seed: 7 });
  const L = new Tx(240); for (let x = 0; x < W; x += 16) brace(L, x + 4, 40, x + 8, 14, 4, Wd, 1);
  beam(L, 0, 36, W, 6, Wd, 3);
  for (let k = 0; k < 2; k++) { const cx = 70 + k * 256, win = k === 0;                                                                                                    // doors off the walk
    if (win) { const o = segArch(cx, 74, 20, 10); inside(L, segArch(cx, 74, 20, 10, 5), cx - 26, 56, cx + 26, 112, (x, y) => (o(x, y) ? at(Wd, 2 + (x > cx + 6 ? 1 : 0)) : at(Wd, 4))); for (let y = 76; y < 110; y++) if ((y - 76) % 8 === 0) for (let x = cx - 20; x < cx + 20; x++) L.px(x, y, at(Wd, 1)); L.rect(cx + 10, 92, 3, 3, at(Ir, 4)); }
    else { const o = lancet(cx, 72, 10), oo = lancet(cx, 72, 10, 4); inside(L, oo, cx - 15, 40, cx + 15, 112, (x, y) => (o(x, y) ? at(Dp, 0) : at(Hl, 4))); quarry(L, o, cx - 10, 60, cx + 10, 100, Gl, 2, { seed: 4 }); } }
  for (let k = 0; k < 8; k++) { const px = k * 64 + 12; post(L, px - 4, 40, 112, 10, Wd, 3); L.rect(px - 6, 38, 14, 3, at(Wd, 4)); }
  for (let k = 0; k < 8; k++) { const px = k * 64 + 12, t = k >> 1;
    if (t % 3 === 0) for (let x = px + 8; x < px + 56; x += 8) { L.rect(x + 1, 80, 3, 32, at(Wd, 3)); L.rect(x, 90, 5, 8, at(Wd, 3)); L.rect(x + 3, 90, 2, 8, at(Wd, 4)); L.rect(x, 90, 1, 8, at(Wd, 1)); }
    else if (t % 3 === 1) for (let x = px + 8; x < px + 56; x += 12) { L.rect(x + 1, 80, 3, 32, at(Wd, 2)); brace(L, x + 2, 82, x + 14, 110, 2, Wd, 2); }
    else for (let x = px + 8; x < px + 56; x += 6) L.rect(x, 80, 3, 32, at(Wd, 3 - (x % 12 ? 0 : 1)));
    beam(L, px + 6, 74, px + 58, 6, Wd, 4); beam(L, px + 6, 110, px + 58, 5, Wd, 2); }
  beam(L, 0, 114, W, 16, Wd, 3, { s: 3 }); for (let x = 0; x < W; x += 8) L.rect(x + 1, 118, 4, 8, at(Wd, 2)); beam(L, 0, 130, W, 3, Wd, 1);
  for (let k = 0; k < 8; k++) { const px = k * 64 + 12; post(L, px - 4, 133, 232, 10, Wd, 3); L.rect(px - 6, 232, 14, 8, at(Hl, 3)); L.rect(px - 6, 232, 14, 2, at(Hl, 5)); for (const s of [-1, 1]) { const pts = []; for (let a = 0; a <= 1.001; a += 0.04) { const t = a * Math.PI / 2; pts.push([px + 1 + s * (6 + 22 * (1 - Math.cos(t))), 164 - 30 * Math.sin(t)]); } stroke(L, pts, 4, Wd, 2.4); } }
  chainV(L, 32, 133, 168, Ir, 3); lamp(L, 32, 176, { len: 8 }); chainV(L, 288, 133, 180, Ir, 3); lamp(L, 288, 188, { len: 8 }); drape(L, 160 - 10, 134, 20, 66, CP, 2, { rod: true, trim: true, hem: 'swallow', tail: 7, seed: 2 });
  T.lay(L, { dx: -3, dy: 3, d: 1 }); pool(T, 32, 184, 44, 50, 3); pool(T, 288, 196, 44, 50, 3); plinth(T, 232, 240, Hl, 1); sink(T, 0, 36, 2); return T; }
