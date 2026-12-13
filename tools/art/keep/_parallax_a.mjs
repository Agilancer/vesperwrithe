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

// 2. four kinds of roof truss, each its own bay, on a dark plaster wall; iron lamps hung between
export function trussTypes() { const T = new Tx(240); bricks(T, 0, 0, W, 240, Dp, 3, { bw: 16, bh: 8, seed: 5 });
  ashlar(T, 0, 0, W, 240, Dp, 3, { seed: 12 });
  const L = new Tx(240), WD = (a) => at(Wd, a);
  for (let k = 0; k < 4; k++) { const x0 = k * 128, cx = x0 + 64; post(L, x0 + 2, 0, 240, 10, Wd, 3);                                         // the wall post, its corbel
    L.rect(x0 - 2, 124, 18, 5, WD(3)); L.rect(x0 - 2, 124, 18, 1, WD(4)); L.rect(x0, 129, 14, 4, WD(2));
    const rafL = (t) => [x0 + 12 + 46 * t, 118 - 100 * t], rafR = (t) => [x0 + 116 - 46 * t, 118 - 100 * t];
    const stk = (f, th) => { const pts = []; for (let t = 0; t <= 1; t += 0.01) pts.push(f(t)); stroke(L, pts, th, Wd, 3); };
    if (k === 0) { // hammer-beam: short beams carry the arch ribs
      beam(L, x0 + 12, 116, x0 + 44, 7, Wd, 3); beam(L, x0 + 84, 116, x0 + 116, 7, Wd, 3);
      const ar = (s) => { const pts = []; for (let t = 0; t <= 1; t += 0.01) { const a = t * Math.PI / 2; pts.push([cx + s * (50 - 50 * Math.sin(a) * 0.0 - 50 * (1 - Math.cos(a)) * 0.0) - s * 38 * Math.sin(a) , 112 - 92 * Math.sin(a) * 0.9 - 8 * t]); } return pts; };
      for (const s of [-1, 1]) { const pts = []; for (let t = 0; t <= 1; t += 0.01) { const a = t * Math.PI / 2; pts.push([cx + s * (44 * Math.cos(a)), 114 - 94 * Math.sin(a)]); } stroke(L, pts, 5, Wd, 3); }
      beam(L, cx - 24, 52, cx + 24, 5, Wd, 3); post(L, cx - 2, 22, 52, 4, Wd, 3); post(L, x0 + 16, 123, 150, 5, Wd, 2); post(L, x0 + 107, 123, 150, 5, Wd, 2);
      for (const px of [x0 + 18, x0 + 109]) { L.rect(px - 2, 150, 7, 7, WD(3)); L.ell = L.ell; } }
    if (k === 1) { // scissor: two long braces crossing, a tie below
      beam(L, x0 + 14, 112, x0 + 114, 6, Wd, 3); brace(L, x0 + 16, 112, cx + 8, 22, 5, Wd, 3); brace(L, x0 + 112, 112, cx - 8, 22, 5, Wd, 3); brace(L, x0 + 20, 100, cx - 4, 22, 4, Wd, 2); brace(L, x0 + 108, 100, cx + 4, 22, 4, Wd, 2);
      beam(L, cx - 30, 42, cx + 30, 4, Wd, 3); }
    if (k === 2) { // king-post: a post to the ridge, two struts
      beam(L, x0 + 10, 112, x0 + 118, 7, Wd, 3); brace(L, x0 + 12, 112, cx - 1, 22, 6, Wd, 3); brace(L, x0 + 116, 112, cx + 1, 22, 6, Wd, 3); post(L, cx - 4, 22, 112, 8, Wd, 3);
      brace(L, cx - 4, 106, cx - 34, 70, 4, Wd, 2); brace(L, cx + 4, 106, cx + 34, 70, 4, Wd, 3); for (const y of [40, 90]) strap(L, cx - 5, y, cx + 5, y + 3, Ir, 2); }
    if (k === 3) { // arch-braced collar: curved braces meeting a collar, wind-braces between
      for (const s of [-1, 1]) { const pts = []; for (let t = 0; t <= 1; t += 0.01) pts.push([cx + s * (44 - 40 * Math.sin(t * Math.PI / 2) * 1.0 + 0 * t) * 1.0, 124 - 100 * t]); stroke(L, pts, 5, Wd, 3);
        const arc = []; for (let t = 0; t <= 1; t += 0.01) arc.push([cx + s * (46 - 34 * Math.sin(t * Math.PI / 2)), 126 - 56 * t]); stroke(L, arc, 4, Wd, 2); }
      beam(L, cx - 26, 64, cx + 26, 5, Wd, 3); beam(L, cx - 15, 36, cx + 15, 4, Wd, 3); }
    // the iron hung lamp, mid bay, lit
    if (k % 2 === 0) lamp(L, cx, 168 + (k === 2 ? 0 : 6), { len: 34 }); else { chainV(L, cx, 0, 160, Ir, 3); for (let i = -9; i <= 9; i++) L.px(cx + i, 160, at(Ir, 2.6)); for (const i of [-8, 0, 8]) { L.rect(cx + i - 1, 150, 3, 10, at(E.wax, 1)); } }
  }
  T.lay(L, { dx: -3, dy: 3, d: 1 });
  for (let k = 0; k < 4; k++) pool(T, k * 128 + 64, 170, 48, 56, 2, { under: true });
  plinth(T, 222, 240, Hl, 2, { slab: 40 }); sink(T, 0, 40, 2); return T; }
