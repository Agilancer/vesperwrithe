// Mages' Rise parallax, part C: five interiors (roster in _parallax_a.mjs). Inside, depth fogs toward the dark of the room (deep ramp), not the night; the only
// light is the moon through the openings and a few cold ward-orbs, never a lamp brighter than the stone it hangs on.
import * as P from './_parallax_kit.mjs';
import { paving } from './_parallax_a.mjs';
const { K, W, strip, at, hash, pn, Dp, St, Cd, Sk, Pl, Mb, Ir, Gv, Gl, Ic, Bk, Wd, Go, Bz } = P;
const IN = Dp[1];

// a WARD-NICHE in a wall: a pointed recess under ablaq voussoirs, its sill a lit block, holding a crystal grown on a plinth or a capped ward-stone
export function wardNiche(B, cx, yb, o = {}) { const w = o.w ?? 40, ys = yb - (o.hJ ?? 60), A = K.voussoirs(B, cx, ys, w, { t: 7, n: 11, hs: 4, inset: 2, r: w * 0.85, keyRune: false, soffit: true, soffitW: 1.8 }); K.recess(B, A, yb - 8);
  for (let x = Math.round(cx - w / 2 - 3); x < cx + w / 2 + 3; x++) for (let j = 0; j < 8; j++) B.px(x, yb - 8 + j, at(Mb, 2.6 + (j === 0 ? 1.2 : j === 7 ? -1.2 : 0) + (x >= cx + w / 2 ? 0.5 : 0)));
  if (o.stone) K.wardStone(B, cx, yb - 8, Math.round((yb - ys) * 0.7), 12, { kind: o.stone, seed: o.seed ?? 3, small: true });
  else { for (let y = yb - 18; y < yb - 8; y++) for (let x = cx - 7; x < cx + 7; x++) B.px(x, y, at(Pl, 2.2 + (x >= cx + 4 ? 0.8 : x < cx - 5 ? -0.8 : 0) + (y === yb - 18 ? 1 : 0)));
    K.cluster(B, cx, yb - 18, Math.round(w * 0.8), { n: 5, seed: o.seed ?? 3, spread: 0.9, R: Gv, b: 1.0, wk: 0.2 }); }
  return A; }
// a GLYPH PANEL: a tall field of dressed ward-stone in a moulded frame (lit on its top and right), carved in rows of runes between ruled grooves, a pointed head;
// the runes old and dull (their cut's glow glassV 1, the brighter step only where a few live strokes cross), a third of the strokes worn off in chunks, now and
// then a rune spalled away whole, so the panel reads as weathered carving and never as a table of text
export function glyphPanel(B, cx, y0, yb, w, sd = 1) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, A = K.archShape(cx, y0 + Math.round(w * 0.5), w, { hs: 3, inset: 1, r: w * 0.85 }), inn = (x, y) => y < yb && (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw));
  for (let y = Math.floor(A.apex) - 3; y < yb + 3; y++) for (let x = x0 - 3; x < x1 + 3; x++) { const i0 = inn(x, y), near = inn(x - 3, y) || inn(x + 3, y) || inn(x, y - 3) || inn(x, y + 3) || inn(x - 2, y - 2) || inn(x + 2, y - 2); if (i0) continue; if (near) B.px(x, y, at(Mb, 2.6 + (x > cx ? 0.8 : -0.6) + (y < A.yc && x > cx ? 0.4 : 0))); }
  for (let y = Math.floor(A.apex); y < yb; y++) for (let x = x0; x < x1; x++) if (inn(x, y)) B.px(x, y, at(Pl, 2 + (!inn(x, y - 1) || !inn(x - 1, y) ? -0.8 : 0)));
  const face = at(Pl, 2), cut = new Set([Gv[1], Gv[2]]), ya = Math.round(A.yc) + 2;
  let k = 0; for (let y = ya; y + 6 < yb - 2; y += 12, k++) { let n = 0; for (let x = x0 + 4; x + 5 <= x1 - 3; x += 8, n++) { if (hash(n, k, sd * 7 + 3) < 0.12) continue;   // spalled away
      K.rune(B, x, y, (k * 5 + n) * 7 + sd * 13 + k, { c: Gv[1], core: hash(n, k, sd * 7 + 4) < 0.3 ? Gv[2] : Gv[1] }); }
    if (k % 2) for (let x = x0 + 2; x < x1 - 2; x++) { B.px(x, y + 8, Dp[0]); B.px(x, y + 9, at(Pl, 2.8)); } }
  const box = [x0 + 3, ya, x1 - 2, yb - 2], isCut = (x, y) => cut.has(B.get(x, y));
  for (let y = box[1]; y < box[3]; y++) for (let x = box[0]; x < box[2]; x++) if (isCut(x, y) && hash(Math.floor(x / 2), Math.floor(y / 3), sd * 7 + 5) < 0.34) B.px(x, y, face);   // worn
  for (let pass = 0; pass < 2; pass++) for (let y = box[1]; y < box[3]; y++) for (let x = box[0]; x < box[2]; x++) if (isCut(x, y) && !isCut(x - 1, y) && !isCut(x + 1, y) && !isCut(x, y - 1) && !isCut(x, y + 1)) B.px(x, y, face); }
// C1: inside a reading hall of the Rise (not a library): bays under horseshoe arches, a tall jali window onto the night in each, and under it by turns a
// ward-niche (a crystal on its plinth, a ward-stone) or a panel carved with rows of glyphs; a rune frieze
export const glyphHall = strip(256, { interior: true }, [
  { t: 0.5, target: IN, fn: (B, H) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Pl, 1 + (y < 40 ? -0.5 : 0))); K.ablaq(B, 0, 0, W, H, { ref: H, seed: 4 }); } },
  { t: 0.14, target: IN, fn: (B, H) => { const gy = H - 10, p = 128;
      for (let i = 0; i < 4; i++) { const cx = 64 + i * p; // the window onto the night over the press: sky, then the jali over it
        const wx0 = cx - 22, wx1 = cx + 22, wy0 = 24, wy1 = 112, A = K.archShape(cx, wy0 + 26, 44, { hs: 4, inset: 2, r: 44 * 0.86 }), inn = (x, y) => y < wy1 && (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw));
        for (let y = Math.floor(A.apex); y < wy1; y++) for (let x = wx0 - 2; x < wx1 + 2; x++) if (inn(x, y)) B.px(x, y, at(Sk, 2.4 + (y - A.apex) / (wy1 - A.apex) * 1.4));
        K.lattice(B, wx0 - 2, Math.floor(A.apex), wx1 + 2, wy1, inn, { p: 16, ox: cx - 8, oy: wy1, b: 2.4 });
        K.voussoirs(B, cx, wy0 + 26, 44, { t: 7, n: 13, hs: 4, inset: 2, r: 44 * 0.86, keyRune: i + 2 }); for (let x = wx0 - 4; x < wx1 + 4; x++) { B.px(x, wy1, Mb[5]); B.px(x, wy1 + 1, Mb[3]); B.px(x, wy1 + 2, Mb[1]); }
        if (i % 2 === 0) wardNiche(B, cx, gy, { w: 40, hJ: 66, stone: i === 2 ? 'capped' : null, seed: i + 5 }); else glyphPanel(B, cx, gy - 104, gy - 6, 44, i + 2); }
      // the piers between bays: paired colonnettes carrying the frieze, the frieze of rune groups between nails
      for (let i = 0; i < 4; i++) { const px = i * p; K.ablaq(B, px - 12, 0, px + 12, gy, { ref: gy, seed: 9 + i }); K.colonnette(B, px, 128, gy, { pair: true, sw: 4 }); }
      K.stringCourse(B, 0, W, 128 - 12, { h: 10, seed: 3, span: 128, off: 52 }); K.stringCourse(B, 0, W, 8, { h: 8, runes: false });
      paving(B, gy, H, { b: 1.7 }); } },
]);

// C2: inside the belfry gallery: bell frames of graded ward-bells (one design with mrb_bell_frame), the gallery's open arches to the night behind them
export const bellGallery = strip(208, { stars: [90, 16] }, [
  { t: 0.6, fn: (B) => { for (const [x, h] of [[60, 0], [190, 26], [330, 10], [460, 30]]) K.wardTower(B, x, 230 + h, { w: 56, h: 196, cap: 64, storeys: [96], wins: [], door: false, seed: x, ring: 8, ringW: 9 }); } },
  { t: 0.18, fn: (B, H) => { const gy = H - 10, front = new K.Cv(W, H, true); K.ablaq(front, 0, 0, W, gy, { ref: gy, seed: 12 });
      for (let i = 0; i < 4; i++) { const cx = 64 + i * 128, A = K.archShape(cx, 70, 76, { hs: 10, inset: 3, r: 76 * 0.86 }); for (let y = Math.floor(A.apex); y < gy - 30; y++) for (let x = cx - 40; x < cx + 40; x++) if (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw)) front.px(x, y, 0); }
      for (let i = 0; i < front.d.length; i++) if (front.d[i] >>> 24) B.d[i] = front.d[i];
      for (let i = 0; i < 4; i++) { const cx = 64 + i * 128; K.voussoirs(B, cx, 70, 76, { t: 9, n: 15, hs: 10, inset: 3, r: 76 * 0.86, keyRune: i, soffit: true }); for (let x = cx - 44; x < cx + 44; x++) { B.px(x, gy - 30, Mb[5]); B.px(x, gy - 29, Mb[3]); } }
      K.stringCourse(B, 0, W, 2, { h: 8, runes: false }); } },
  { t: 0.04, fn: (B, H) => { const gy = H - 10; K.bellFrame(B, 0, W, gy, 170, { posts: [0, 128, 256, 384, 512], rows: [gy - 162, gy - 110], seed: 4, bb: 2.3,
      bells: [[44, 34, 0], [100, 24, 0], [170, 30, 0], [222, 20, 0], [300, 36, 0], [356, 22, 0], [430, 28, 0], [486, 18, 0], [30, 14, 1], [84, 16, 1], [150, 12, 1], [204, 15, 1], [282, 13, 1], [330, 17, 1], [412, 14, 1], [462, 12, 1]] });
      for (let y = gy; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, K.pmod(x, 24) === 0 ? Bk[1] : at(Wd, 1.6 + (y === gy ? 1.2 : 0))); } },
]);

// a SPIRAL STAIR in elevation: wedge steps winding round a newel (cx), each step a slab from the newel to the drum's wall (R), its tread lit, its riser a step darker;
// one turn climbs `turn` px. part 'back' paints the steps behind the newel (cos < 0), 'front' those before it; the newel is painted between
function spiral(B, cx, yb, R, r0, turn, n, part, o = {}) { const per = 16, d = (Math.PI * 2) / per, rise = turn / per, ph = o.ph ?? 0, dir = o.dir ?? 1;
  for (let k = 0; k < n; k++) { const th0 = ph + dir * k * d, ty = Math.round(yb - (k + 1) * rise), mid = th0 + dir * d / 2, c = Math.cos(mid); if ((part === 'back') !== (c < 0)) continue;
    let xa = 1e9, xb = -1e9; for (let i = 0; i <= 8; i++) { const phi = th0 + dir * d * i / 8; for (const rr of [r0, R]) { const x = cx + rr * Math.sin(phi); xa = Math.min(xa, x); xb = Math.max(xb, x); } }
    const lead = cx + R * Math.sin(th0), b = part === 'back' ? 1.6 : 2.7;
    for (let y = ty; y < ty + 9; y++) for (let x = Math.round(xa); x < Math.round(xb); x++) { const dd = y - ty, nearLead = Math.abs(x + 0.5 - lead) < 3 && Math.abs(Math.sin(th0)) > 0.3; B.px(x, y, dd === 0 ? at(Mb, b + 1.6) : dd === 1 ? at(Mb, b + 0.8) : dd >= 7 ? at(Mb, b - 1.2) : at(Mb, b - (nearLead ? 0.8 : 0) + (c > 0.7 ? 0.3 : 0))); } } }
// C3: inside a stair tower: two drums cut open (we look in through their missing near halves), each with its stair winding round its newel, slits in the far wall
export const towerSpiral = strip(256, { interior: true }, [
  { t: 0.45, target: IN, fn: (B, H) => { K.ablaq(B, 0, 0, W, H, { ref: H, seed: 21 }); for (const cx of [128, 384]) { const R = 84; for (let y = 0; y < H; y++) for (let x = cx - R; x < cx + R; x++) { const u = (x + 0.5 - cx) / R, C = K.courseAt(H - y, K.ABLAQ.chs), pale = (C.row & 1) === 0; B.px(x, y, C.ry === 0 ? Dp[0] : at(pale ? Mb : Pl, (pale ? 1.8 : 1.2) - K.drumShade(-u) * 0.7)); }
      for (let i = 0; i < 4; i++) { const th = Math.PI + (i - 1.5) * 0.6, x = cx + Math.sin(th) * (R - 8), y = 40 + i * 52 + (cx > 200 ? 26 : 0); K.slit(B, x, y, Math.max(3, Math.round(6 * Math.abs(Math.cos(th)))), 18); } } } },
  { t: 0.22, target: IN, fn: (B, H) => { for (const [cx, dir, ph] of [[128, 1, 0.3], [384, -1, 2.2]]) spiral(B, cx, H + 40, 78, 9, 128, 40, 'back', { dir, ph }); } },
  { t: 0.08, target: IN, fn: (B, H) => { for (const cx of [128, 384]) for (let y = 0; y < H; y++) for (let x = cx - 8; x < cx + 8; x++) { const u = (x + 0.5 - cx) / 8; B.px(x, y, K.pmod(H - y, 32) < 2 ? Mb[1] : at(Pl, 2.4 + K.drumShade(u))); } } },
  { t: 0.02, target: IN, fn: (B, H) => { for (const [cx, dir, ph] of [[128, 1, 0.3], [384, -1, 2.2]]) spiral(B, cx, H + 40, 78, 9, 128, 40, 'front', { dir, ph });
      for (const cx of [0, 256]) { K.ablaq(B, cx - 44, 0, cx + 44, H, { ref: H, seed: 30 + cx }); for (let y = 0; y < H; y++) { const C = K.courseAt(H - y, K.ABLAQ.chs), long = (C.row & 1) === 0, j = C.ry === 0;
          // the jambs of the cut: a 4 px return on each side (the right one turned to the moon, the left one in shade), its stones long and short by turns
          for (let i = 0; i < 4; i++) { B.px(cx + 40 + i, y, j ? Mb[1] : at(Mb, 3 + (i === 0 ? -0.6 : 0) + (long ? 0.3 : 0))); B.px(cx - 44 + i, y, j ? Dp[0] : at(Pl, 1.4 + (i === 3 ? 0.5 : 0))); }
          if (long && !j) { B.px(cx + 39, y, at(Mb, 2.4)); B.px(cx - 40, y, at(Pl, 1.6)); } } } } },
]);

// C4: inside an ablaq hall: deep bays under tall horseshoe arches, a lancet onto the night in each bay's back wall, blue ward-eye banners hung high off the
// frieze before the piers, a ward-orb on a bracket in each bay (dim: cold glass, not a lamp)
export const ablaqHall = strip(224, { interior: true }, [
  // each bay's back wall its own: a lancet onto the night, a ward-niche with its crystal, a glyph panel, a pair of slits over a ward-stone
  { t: 0.5, target: IN, fn: (B, H) => { K.ablaq(B, 0, 0, W, H, { ref: H, seed: 31 }); const gy = H - 10; for (let i = 0; i < 4; i++) { const cx = 64 + i * 128;
      if (i === 0) { K.lancet(B, cx, 60, 24, 36, { grille: false }); for (let y = 66; y < 94; y++) for (let x = cx - 9; x < cx + 9; x++) { const c = B.get(x, y); if (c === Dp[1] || c === Dp[0]) B.px(x, y, at(Sk, 2.5)); } }
      else if (i === 1) wardNiche(B, cx, gy - 40, { w: 36, hJ: 64, seed: 7 });
      else if (i === 2) glyphPanel(B, cx, 58, gy - 44, 40, 5);
      else { for (const dx of [-12, 12]) K.slit(B, cx + dx, 62, 5, 30); K.wardStone(B, cx, gy - 40, 44, 14, { kind: 'needle', seed: 9, small: true }); } } } },
  { t: 0.12, target: IN, fn: (B, H) => { const gy = H - 10, front = new K.Cv(W, H, true); K.ablaq(front, 0, 0, W, gy, { ref: gy, seed: 32 });
      for (let i = 0; i < 4; i++) { const cx = 64 + i * 128, A = K.archShape(cx, 100, 96, { hs: 12, inset: 4, r: 96 * 0.86 }); for (let y = Math.floor(A.apex); y < gy; y++) for (let x = cx - 50; x < cx + 50; x++) if (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw)) front.px(x, y, 0); }
      for (let i = 0; i < front.d.length; i++) if (front.d[i] >>> 24) B.d[i] = front.d[i];
      for (let i = 0; i < 4; i++) { const cx = 64 + i * 128; K.voussoirs(B, cx, 100, 96, { t: 11, n: 19, hs: 12, inset: 4, r: 96 * 0.86, keyRune: i + 1, soffit: true, soffitW: 1.8 }); K.colonnette(B, cx - 52, 112, gy, { sw: 5 }); K.colonnette(B, cx + 52, 112, gy, { sw: 5 }); }
      K.stringCourse(B, 0, W, 4, { h: 10, seed: 5, span: 128, off: 116 });
      for (let i = 0; i < 4; i++) { const px = i * 128; K.banner(B, px - 9, 18, 18, 62, { ph: i, device: true }); }
      paving(B, gy, H, { b: 1.8 }); } },
  { t: 0.1, target: IN, fn: (B, H) => { for (const i of [0, 2]) { const cx = 64 + i * 128 + 30; for (let x = cx - 8; x < cx + 1; x++) B.px(x, 104, Ir[2]); B.px(cx - 8, 105, Ir[1]); K.orb(B, cx, 105, 5, { lit: i === 2 }); } } },
]);

// C5: the end of a hall: a great jali screen of eight-point stars set in three pointed arches, open night behind the whole screen (its bars 2 px, lit on their
// right and top edges by the moon), a dais before it
export const latticeScreen = strip(192, { stars: [150, 40], top: 0.6, bot: 3.4 }, [
  { t: 0.1, fn: (B, H) => { const gy = H - 22, front = new K.Cv(W, H, true); K.ablaq(front, 0, 0, W, gy, { ref: gy, seed: 41 }); const cs = [85, 256, 427], aw = 118, ys = 96;
      for (const cx of cs) { const A = K.archShape(cx, ys, aw, { hs: 10, inset: 5, r: aw * 0.7 }); for (let y = Math.floor(A.apex); y < gy; y++) for (let x = cx - aw / 2 - 2; x < cx + aw / 2 + 2; x++) if (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw)) front.px(x, y, 0); }
      for (let i = 0; i < front.d.length; i++) if (front.d[i] >>> 24) B.d[i] = front.d[i];
      for (const cx of cs) { const A = K.voussoirs(B, cx, ys, aw, { t: 12, n: 23, hs: 10, inset: 5, r: aw * 0.7, keyRune: 5 }), inn = (x, y) => y < gy && (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw));
        K.lattice(B, cx - aw / 2 - 2, Math.floor(A.apex), cx + aw / 2 + 2, gy, inn, { p: 32, ox: cx - 16, oy: gy, b: 2.4, edge: true }); for (let x = cx - aw / 2; x < cx + aw / 2; x++) { B.px(x, gy - 1, Mb[2]); } } } },
  { t: 0.02, fn: (B, H) => { const gy = H - 22; for (const [y0, b] of [[gy, 2.6], [gy + 7, 2.3], [gy + 14, 2]]) for (let y = y0; y < y0 + 7; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Mb, b + (y === y0 ? 1.2 : 0) - (K.pmod(x + y0 * 3, 48) === 0 ? 1.2 : 0))); } },
]);

export const ITEMS = [
  { k: 'par_glyph_hall', title: 'Inside a reading hall: bays under horseshoe arches, jali windows onto the night, ward-niches with crystals and stones, glyph-carved panels, a rune frieze', paint: glyphHall },
  { k: 'par_bell_gallery', title: 'Inside the belfry gallery: frames of graded bronze ward-bells, the gallery\'s open arches to the night and the towers behind', paint: bellGallery },
  { k: 'par_tower_spiral', title: 'Inside the stair towers: each drum cut open, its stair winding round the newel, near steps over it and far steps darker behind', paint: towerSpiral },
  { k: 'par_ablaq_hall', title: 'Inside an ablaq hall: tall horseshoe arches over deep bays each with its own back wall (lancet, niche, glyph panel, slits), ward-eye banners, dim ward-orbs', paint: ablaqHall },
  { k: 'par_lattice_screen', title: 'The end of a hall: a great jali screen of eight-point stars in three pointed arches, open night through the whole screen, a dais before it', paint: latticeScreen },
];
