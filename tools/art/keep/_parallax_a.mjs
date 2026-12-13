// The Castle Keep's parallax strips, part A. ROSTER (the whole group is 30 strips, 512 wide; opaque walls rest on the floor line, silhouettes
// have alpha above). Real courses are 8 px; nothing coarser. Straker (64) is the yardstick: a doorway is 72, a banner hangs 80 to 120.
//   part A  (walls of the great hall)
//   hall_arcade     256  opaque  great-hall arcade: four lancet arches on clustered piers, a different aisle seen through each, banners on the piers, clerestory above
//   truss_types     240  opaque  four different roof trusses (hammer-beam, scissor, king-post, arch-braced) on a dark plaster wall, hung with lamps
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
import { E as EE } from './_parallax_kit.mjs';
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
