// THE MARBLE CLOISTER: parallax roster (30 strips, 512 wide; each its own construction; the garden is moonlit, cool, overgrown)
//  1 twin_bays        232  cloister walk seen across the garth: pointed bays of twin lights under a relieving arch, an oculus in each (trefoil, quatrefoil, sexfoil, plain), the last bay fallen
//  2 romanesque_walk  216  the older range: round arches on single stout columns with cushion capitals, a carved-lozenge frieze, the court beyond
//  3 traceried_lights 240  a chapter-house flank: three tall windows of geometric tracery (a rose in the head), moon-blue glass, ivy down the buttresses
//  4 blind_trefoil    216  a blind arcade of trefoil-cusped arches on a wall of dark Belgian marble, a lily-stalk frieze above
//  5 niche_statues    232  a gallery wall of shell-headed niches, a different statue in each, wreaths and name plaques between
//  6 wisteria_trellis 224  a timber trellis wall hung with wisteria in the moon, marble piers, lanterns on iron brackets
//  7 pergola_lawn     224  a pergola walk of marble piers and oak rafters, wisteria curtains, the lawn and a far fountain beyond
//  8 ruined_range     240  a roofless range: lancet bays, a floor line of fallen joist-holes, the sky through the broken gable, ivy and a lime sapling
//  9 rose_briar_wall  208  a garden wall of cut marble under a briar of white and red roses, urns on the coping, an iron gate in a pier
// 10 lily_frieze      224  pilastered wall under a carved frieze of lilies and bells, a mourning row of wall tablets, two candle sconces
// 11 mausoleum_row    232  a street of family tombs: pedimented fronts, bronze doors, cypress between (far)
// 12 reflecting_rill  224  a long rill court at night: the arcade and a bridge mirrored in still water
// 13 terrace_balusters 224 a terrace wall of balusters, urns and a flight of steps down to the lawn
// 14 lunette_frescoes 224  a vaulted walk: faded frescoed lunettes in ribbed bays, the paint flaking, a damp bloom
// 15 bell_gable       240  a belfry gable wall: three bells in arches, a rope falling, ivy, a stair turret
// 16 chapter_front    232  a polygonal chapter-house front: a traceried door, flanking lights, a niche with a saint
// 17 cypress_yews     176  far cypress and yew silhouettes against the moon-glow (alpha)
// 18 campanile_sky    256  far campanile and cloister roofs: lead roofs, a belfry, pinnacles (alpha)
// 19 broken_arches    224  moon-lit sky band with ruined arches and a lone column silhouetted (alpha)
// 20 cupola_domes     208  far domes: a mausoleum cupola, a lantern turret, a spire with a gilded bell (alpha)
// 21 parapet_statues  208  statues, urns and obelisks on a long parapet against the sky (alpha)
// 22 obelisk_topiary  192  garden skyline: obelisks, clipped cones, spirals and balls on the lawn terrace (alpha)
// 23 far_colonnade    208  a broken colonnade of different heights, a fallen architrave (alpha)
// 24 willow_row       224  weeping willows and a footbridge (alpha)
// 25 terrace_steps    208  stepped garden terraces: retaining walls, hedges, flights (alpha)
// 26 clipped_hedges   176  tall clipped hedges with arched gaps and peacock topiary (alpha)
// 27 moon_clouds      176  a pure sky band: moon, thin cloud, high stars (alpha-free)
// 28 iron_railings    192  wrought railings with lily finials and a gate before a far hedge
// 29 chapel_buttress  256  the chapel flank: buttresses, pinnacles, a lit rose, flying arches under ivy (alpha)
// 30 lantern_walk     192  a promenade: lantern posts with candles along a low wall, cypress behind
import { Tx, W, at, hash, E, Mb, Sk, Dp, Lf, Gs, Bk, Vd, PO, GV, Mo, Bz, Fl, Gd, Gl, GR, GG, Wd, Ir, Cl, Mi, Wt, Ea,
  lily, lancet, roundArch, ring, shaft, plinth, cornice, quarry, flame, bell, chainV, inside, lit, pool, shade, sink, marble, veins, foilP, foilR, rimmed, crown, cypress, hedge, ivy, raceme, sprig, balusters, skyBands, moon, water, figure, paste, garden, ashlar, brighten, rimLight, cutAbove, planksH, beam, post, brace, spr } from './_parallax_kit.mjs';

const mid = (a, b) => (a + b) >> 1;
// a recessed carving: dark top-right inner edge, lit lower-left, the body one tone down
function carve(T, pred, x0, y0, x1, y1, base) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!pred(x, y)) continue; let t = base - 1.2; if (!pred(x, y - 1) || !pred(x + 1, y)) t = base - 2.4; else if (!pred(x - 1, y) || !pred(x, y + 1)) t = base + 0.6; if (!pred(x - 1, y) && !pred(x, y + 1)) t = base - 0.4; T.px(x, y, at(Mb, t)); } }
const fillP = (T, pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) T.px(x, y, fn(x, y)); };
const rectP = (x0, y0, x1, y1) => (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1;
const ruinLine = (T, x0, x1, y, amp, sd, step = 4) => { const base = []; for (let x = x0; x < x1; x++) { const k = Math.floor((x - x0) / step); const hv = hash(k, 3, sd), hv2 = hash(k + 1, 3, sd), f = ((x - x0) % step) / step; base.push(Math.round(y + (hv < 0.5 ? 0 : amp * hv) * (1 - f) + (hv2 < 0.5 ? 0 : amp * hv2) * f)); } for (let x = x0; x < x1; x++) for (let yy = 0; yy < base[x - x0]; yy++) T.px(x, yy, 0); };

// 1. twin bays
export function twinBays() { const H = 232, T = new Tx(H), PY = 206;
  marble(T, 0, 6, W, H, 3, { seed: 3 });
  const G = new Tx(H); const bays = [0, 1, 2, 3];
  bays.forEach((k) => { const cx = 64 + 128 * k, rel = lancet(cx, 118, 52);
    // recessed tympanum wall, set back one tone
    const S = new Tx(H); marble(S, cx - 56, 20, cx + 57, PY, 2, { seed: 20 + k }); paste(T, S, rel, cx - 56, 20, cx + 57, PY);
    for (let x = cx - 51; x < cx + 52; x++) if (rel(x, 148)) { T.px(x, 148, at(Mb, 4.6)); T.px(x, 149, at(Mb, 2.4)); }
    // garden through the two lights
    garden(G, cx - 48, 100, cx + 49, PY, { hz: 176, seed: 4 + k, v: [3, 1, 2, 0][k], pose: k === 2 ? 'robed' : undefined });
    for (const s of [-1, 1]) { const lx = cx + s * 23, lp = lancet(lx, 150, 18); paste(T, G, lp, lx - 19, 100, lx + 19, PY); ring(T, 'lancet', lx, 150, 18, 4, PY, Mb, 4, { seed: 7 + k }); }
    // the oculus: a foil of open sky inside a foil of stone
    const n = [3, 4, 6, 0][k], oy = 70;
    if (n) { const o1 = foilP(cx, oy, 19, n), o2 = foilP(cx, oy, 15, n); fillP(T, o1, cx - 24, oy - 24, cx + 25, oy + 24, (x, y) => at(Mb, 4 + (x > cx + 4 ? 0.6 : 0) - (!o1(x - 1, y) || !o1(x, y + 1) ? 1.4 : 0)));
      const S2 = new Tx(H); garden(S2, cx - 20, oy - 20, cx + 21, oy + 21, { hz: oy + 12, seed: k, v: -1 }); paste(T, S2, o2, cx - 20, oy - 20, cx + 21, oy + 21); }
    else { for (let y = oy - 17; y <= oy + 17; y++) for (let x = cx - 17; x <= cx + 17; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - oy); if (d < 17 && d >= 12) T.px(x, y, at(Mb, 4 + (x > cx && y < oy ? 0.8 : -0.5) - (d > 15.4 ? 0.8 : 0))); else if (d < 12) T.px(x, y, at(Sk, 2 + Math.floor((y - oy + 12) / 8))); } for (let i = -12; i <= 12; i++) { T.px(cx + i, oy, at(Mb, 3.4)); T.px(cx, oy + i, at(Mb, 3.4)); } }
    // relieving arch ring and the colonnette between the lights
    ring(T, 'lancet', cx, 118, 52, 6, PY, Mb, 4, { seed: 30 + k, n: 9 });
    shaft(T, cx, 116, PY, 8, Mb, 3, { cap: 6, base: 0 });
    });
  // the parapet: coping, blind quatrefoils in panels, a plinth
  for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; let t = 3.6; if (j === 0) t = 5; else if (j === 1) t = 4.2; else if (j === 2) t = 2; else if (y >= H - 4) t = j === H - 4 - PY ? 4 : 2.6; else t = 3.2 + (x % 32 === 0 ? -1.2 : 0); T.px(x, y, at(Mb, t)); }
  for (let px = 16; px < W; px += 32) { const f = foilP(px, PY + 13, 8, 4, Math.PI / 4); carve(T, f, px - 9, PY + 3, px + 10, PY + 23, 3.4); }
  // piers: a clustered shaft and a buttress behind, carrying the capital where the arches spring
  for (let k = 0; k < 4; k++) { const px = k * 128; for (let y = 22; y < PY; y++) for (let x = px - 8; x < px + 8; x++) { const u = (x - px + 8) / 16; T.px(x, y, at(Mb, 3 + (u < 0.15 ? -1.2 : u > 0.85 ? -0.6 : u > 0.55 ? 1 : 0))); }
    shaft(T, px, 104, PY, 12, Mb, 3, { cap: 10, base: 8 }); for (let x = px - 8; x < px + 8; x++) { T.px(x, 22, at(Mb, 5)); T.px(x, 23, at(Mb, 2)); } }
  T.poly([[-7, 22], [7, 22], [0, 4]], (x) => at(Mb, 4.6 + (x > 0 ? 0.6 : -0.3))); T.rect(-1, 0, 3, 5, at(Mb, 5));
  // the last bay is fallen: the arch and gable lost, an ivy mantle on what stands
  ruinLine(T, 392, 504, 78, 26, 5, 5); ruinLine(T, 270, 300, 20, 10, 6, 6);
  cornice(T, 6, Mb, 4);
  // the cornice is lost where the bay fell
  for (let y = 0; y < 30; y++) for (let x = 404; x < 500; x++) if (y < 78 - 4 + Math.floor(hash(Math.floor(x / 5), 3, 5) * 20)) T.px(x, y, 0);
  ivy(T, 392, 70, 500, 150, { seed: 9, dens: 0.9 }); ivy(T, 248, 30, 270, 110, { seed: 4 }); ivy(T, 100, 150, 128, 205, { seed: 12, dens: 0.6 });
  pool(T, 64, 150, 60, 60, 1); brighten(T, 1); return T; }

// 2. romanesque walk: round arches on stout single columns, cushion capitals, a lozenge frieze
export function romanesqueWalk() { const H = 216, T = new Tx(H), PY = 190;
  marble(T, 0, 0, W, H, 2.6, { seed: 21 });
  const hwid = 40, ys = 112;
  for (let k = 0; k < 6; k++) { const cx = 43 + k * 85 + (k > 2 ? 1 : 0); }
  const bay = 512 / 6, cxs = [0, 1, 2, 3, 4, 5].map((k) => Math.round(bay * k + bay / 2));
  const G = new Tx(H);
  cxs.forEach((cx, k) => { const hw = 31, open = roundArch(cx, ys, hw); garden(G, cx - hw - 1, 70, cx + hw + 2, PY, { hz: 156, seed: 20 + k, v: [4, 0, 5, 1, 6, 2][k] }); paste(T, G, open, cx - hw - 1, 70, cx + hw + 2, PY); ring(T, 'round', cx, ys, hw, 7, PY, Mb, 4, { seed: 25 + k, n: 7 }); });
  // single stout columns between arches, cushion capitals carved with a lozenge, bases with a plinth
  const bounds = cxs.map((c, k) => Math.round(bay * k));
  for (const bx of bounds) { for (let y = ys - 2; y < PY; y++) for (let x = bx - 6; x < bx + 7; x++) { const u = (x - bx + 6) / 13; T.px(x, y, at(Mb, 3.2 + (u < 0.2 ? -1 : u < 0.45 ? 0 : u < 0.72 ? 1 : u < 0.9 ? 1.8 : 0.6))); }
    for (let j = 0; j < 11; j++) { const hw = 6 + Math.round(Math.sin(j / 10 * Math.PI * 0.5) * 4); for (let x = -hw; x <= hw; x++) T.px(bx + x, ys - 12 + j, at(Mb, 3 + (j < 2 ? 1.4 : 0) + (x > hw * 0.4 ? 0.9 : x < -hw * 0.5 ? -1 : 0) - (j > 9 ? 1.2 : 0))); }
    T.rect(bx - 2, ys - 8, 5, 5, at(Mb, 2)); for (let i = 0; i < 3; i++) { T.px(bx - i, ys - 5 + i - 2, at(Mb, 4)); T.px(bx + i, ys - 5 + i - 2, at(Mb, 4)); }
    for (let j = 0; j < 8; j++) for (let x = -8; x <= 8; x++) T.px(bx + x, PY - 8 + j, at(Mb, 3 + (j === 0 ? 1.5 : j > 5 ? -1 : 0) + (x > 3 ? 0.8 : 0))); }
  // the frieze: a band of carved lozenges with a bud in each, over a moulded string course
  for (let x = 0; x < W; x++) for (let y = 26; y < 50; y++) { const j = y - 26; let t = 3; if (j < 3) t = 4.4 - j * 0.4; else if (j > 20) t = 2.2 - (j - 21) * 0.4; else t = 2.8; T.px(x, y, at(Mb, t)); }
  for (let cx = 8; cx < W; cx += 16) { const lz = (x, y) => Math.abs(x + 0.5 - cx) + Math.abs(y + 0.5 - 38) < 9; carve(T, lz, cx - 10, 28, cx + 10, 48, 3.4); T.rect(cx - 1, 37, 3, 3, at(Mb, 5)); T.px(cx, 36, at(Mb, 5.6)); }
  for (let x = 0; x < W; x++) { T.px(x, 50, at(Mb, 5)); T.px(x, 51, at(Mb, 4.2)); T.px(x, 52, at(Mb, 1.6)); }
  // a parapet wall with chamfered coping across the whole front
  for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; T.px(x, y, at(Mb, j === 0 ? 5 : j === 1 ? 4.2 : j === 2 ? 2 : y === H - 1 ? 2 : 3.2 + (x % 32 === 0 ? -1.2 : 0))); }
  ivy(T, 30, 54, 160, 120, { seed: 31, dens: 0.4 }); ivy(T, 300, 54, 430, 150, { seed: 32, dens: 0.7 });
  for (const k of [1, 4]) pool(T, cxs[k], 150, 34, 50, 1); shade(T, 0, 0, W, 14, 1); brighten(T, 1); return T; }

// 3. traceried lights: a chapter-house flank, four windows each with its own tracery
export function tracerLights() { const H = 240, T = new Tx(H), PY = 214;
  marble(T, 0, 0, W, H, 3.4, { seed: 41 });
  const spec = [{ lights: 2, head: 'six' }, { lights: 3, head: 'tri2' }, { lights: 2, head: 'rose' }, { lights: 2, head: 'trefoils' }];
  spec.forEach((sp, k) => { const cx = 64 + 128 * k, hw = 26, ys = 108, win = lancet(cx, ys, hw);
    for (let y = 40; y <= PY - 14; y++) for (let x = cx - hw; x <= cx + hw; x++) if (win(x, y)) T.px(x, y, at(Mb, 3 + (x > cx + 8 ? 0.5 : 0) - (y < 70 ? 0.4 : 0)));
    const glass = (pred, x0, y0, x1, y1, sd, pick) => quarry(T, pred, x0, y0, x1, y1, Gl, 2, { seed: sd, p: 6, light: (x, y) => (x > cx + 3 ? 1 : 0) + (y < 90 ? 0.4 : 0), pick });
    const lightsX = sp.lights === 2 ? [cx - 12.5, cx + 12.5] : [cx - 17, cx, cx + 17], lw = sp.lights === 2 ? 10.5 : 7;
    lightsX.forEach((lx, i) => { glass(lancet(lx, 120, lw), Math.floor(lx - lw - 1), 90, Math.ceil(lx + lw + 1), PY - 14, 5 + k * 3 + i); });
    const oy = sp.lights === 2 ? 83 : 88; let head;
    if (sp.head === 'six') head = foilP(cx, oy, 12, 6); else if (sp.head === 'tri2') head = foilP(cx, oy - 1, 11, 3); else if (sp.head === 'rose') head = (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - oy) < 11; else head = foilP(cx, oy, 11, 4, Math.PI / 4);
    glass(head, cx - 14, oy - 14, cx + 15, oy + 14, 20 + k, (x, y) => (k === 0 && Math.hypot(x - cx, y - oy) < 4 ? GG : k === 2 && Math.hypot(x - cx, y - oy) < 5 ? GR : null));
    if (sp.head === 'rose') { for (let a = 0; a < 6; a++) { const an = a * Math.PI / 3 + 0.3; for (let r = 0; r < 11; r++) T.px(Math.round(cx + Math.cos(an) * r), Math.round(oy + Math.sin(an) * r), at(Mb, 3.4)); } }
    if (sp.head === 'tri2') for (const s of [-1, 1]) glass(foilP(cx + s * 17, 100, 5, 3), cx + s * 17 - 6, 93, cx + s * 17 + 7, 108, 33 + s);
    if (sp.head === 'trefoils') for (const s of [-1, 1]) glass(foilP(cx + s * 12.5, 100, 6, 3), cx + s * 12.5 - 7, 92, cx + s * 12.5 + 8, 108, 40 + s);
    ring(T, 'lancet', cx, ys, hw, 7, PY, Mb, 4.2, { seed: 50 + k, n: 9 });
    // the sill and the apron under it
    for (let x = cx - hw - 6; x <= cx + hw + 6; x++) { T.px(x, PY - 14, at(Mb, 5)); T.px(x, PY - 13, at(Mb, 4.4)); T.px(x, PY - 12, at(Mb, 2)); } });
  // buttresses with two set-offs and a gablet cap
  for (let k = 0; k < 4; k++) { const bx = k * 128; for (const [w, y0, y1] of [[18, 44, 120], [22, 120, 175], [26, 175, PY]]) for (let y = y0; y < y1; y++) for (let x = bx - w / 2; x < bx + w / 2; x++) { const u = (x - bx + w / 2) / w; let t = 3.4 + (u < 0.14 ? -1.2 : u > 0.8 ? 0.6 : 0.2); if (y === y0) t = 5; else if (y === y0 + 1) t = 2; T.px(x, y, at(Mb, t)); }
    T.poly([[bx - 9, 44], [bx + 9, 44], [bx, 28]], (x) => at(Mb, 4.6 + (x > bx ? 0.6 : -0.6))); marble(T, bx - 9, 44, bx + 9, 120, 3.4, { seed: 60 + k, vn: 1 }); }
  for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; T.px(x, y, at(Mb, j === 0 ? 5 : j === 1 ? 3.6 : y > H - 3 ? 2 : 3.2 + (x % 32 === 0 ? -1.1 : 0))); }
  // a corbel table under a lead gutter: round arched corbels
  for (let x = 0; x < W; x++) for (let y = 0; y < 14; y++) { const cxx = (x % 16) - 7.5, arc = Math.sqrt(Math.max(0, 7.5 * 7.5 - cxx * cxx)); T.px(x, y, at(Mb, y < 3 ? 5 - y * 0.4 : y < 7 ? 3.4 : (y - 7) < arc * 0.9 ? 2.4 + (cxx > 0 ? 0.5 : 0) : 3.6)); }
  for (let x = 0; x < W; x++) T.px(x, 14, at(Mb, 1.4));
  ivy(T, 100, 60, 140, 212, { seed: 3, dens: 0.8 }); ivy(T, 356, 60, 396, 150, { seed: 8, dens: 0.6 });
  brighten(T, 1); shade(T, 0, 0, W, 6, 1); return T; }

// 4. blind trefoil arcade on dark Belgian marble with white veins and a lily-stalk frieze
export function blindTrefoil() { const H = 216, T = new Tx(H), PY = 190;
  marble(T, 0, 0, W, H, 1.6, { seed: 71, vn: 0 }); veins(T, 0, 0, W, H, { seed: 72, n: 90, d: 2 });
  // frieze: lilies of five kinds on stalks
  for (let y = 16; y < 62; y++) for (let x = 0; x < W; x++) { const j = y - 16; T.px(x, y, at(Mb, j < 2 ? 4.4 : j < 4 ? 3 : j > 41 ? (j < 43 ? 4 : 1.4) : 2)); }
  for (let x = 0; x < W; x += 1) { T.px(x, 12, at(Mb, 1)); } for (let x = 0; x < W; x++) for (let y = 0; y < 16; y++) T.px(x, y, at(Mb, y < 2 ? 4.6 : y < 5 ? 3.2 : y < 12 ? (((x >> 2) & 1) ? 2.6 : 2.0) : 1.6));
  for (let i = 0; i < 24; i++) { const cx = 9 + i * 21.33 + (i % 3 - 1), kinds = [0, 1, 0, 2, 0, 1][Math.floor(hash(i, 4, 7) * 6)]; lily(T, Math.round(cx), 58, 28 + Math.floor(hash(i, 5, 7) * 4), kinds, Mb, 4.4, { seed: i, lean: Math.floor(hash(i, 6, 7) * 3) - 1 }); }
  for (let x = 0; x < W; x++) { T.px(x, 62, at(Mb, 5)); T.px(x, 63, at(Mb, 3.4)); T.px(x, 64, at(Mb, 0.6)); }
  // the arcade: eight pointed arches in a pale ring on slim colonnettes; the recess dark, a cusp each side; a lily in alternate recesses
  for (let k = 0; k < 8; k++) { const cx = 32 + 64 * k, hw = 22, ys = 110, open = lancet(cx, ys, hw);
    fillP(T, open, cx - hw, 60, cx + hw + 1, PY, (x, y) => at(Mb, 2.4 + (x > cx + 11 ? 0.7 : x < cx - 13 ? -0.7 : 0))); ring(T, 'lancet', cx, ys, hw, 5, PY, Mb, 4.6, { seed: 80 + k, n: 8 });
    for (const s of [-1, 1]) { const px0 = cx + s * 9, c0 = cx - s * hw, ay = Math.round(ys - Math.sqrt(Math.max(0, 4 * hw * hw - (px0 - c0) * (px0 - c0)))); for (let j = 0; j < 7; j++) for (let i = -((6 - j) >> 1); i <= ((6 - j) >> 1); i++) T.px(px0 + i, ay + 4 + j, at(Mb, 4.4 + (i > 0 ? 0.4 : -0.4))); }
    if (k % 2 === 0) lily(T, cx, PY - 4, 74, [0, 0, 2, 0][k >> 1], Mb, 4.6, { seed: k, lean: [0, 3, -2, 1][k >> 1] }); else lily(T, cx, PY - 4, 44, 1, Mb, 4.6, { seed: k, lean: k % 3 - 1 });
    for (const s of [-1, 1]) { const x0 = cx + s * (hw + 4) - 2; for (let y = ys; y < PY; y++) for (let x = x0; x < x0 + 4; x++) T.px(x, y, at(Mb, 3.6 + (x === x0 ? -1 : x === x0 + 3 ? 1.2 : 0.2))); } }
  for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; T.px(x, y, at(Mb, j === 0 ? 5 : j === 1 ? 4 : j < 3 ? 2 : 2.6 + (x % 32 === 0 ? -1 : 0))); }
  ivy(T, 0, 62, 60, 140, { seed: 5, dens: 0.4 }); brighten(T, 0); shade(T, 0, 0, W, 10, 1); return T; }

// 5. niche statues: shell-headed niches, a different statue in each, wreaths, name plaques
export function nicheStatues() { const H = 232, T = new Tx(H), PY = 210;
  marble(T, 0, 0, W, H, 3.2, { seed: 91 });
  const poses = ['robed', 'book', 'urn', 'spear', 'orant', 'mourn', 'sword', 'angel'];
  poses.forEach((pose, k) => { const cx = 32 + 64 * k, hw = 22, ys = 96, open = (x, y) => (y >= ys ? Math.abs(x + 0.5 - cx) < hw : Math.hypot(x + 0.5 - cx, y + 0.5 - ys) < hw);
    fillP(T, open, cx - hw, 60, cx + hw + 1, 186, (x, y) => at(Mb, 0.8 + (x > cx + 12 ? 0.8 : 0) + (y > 170 ? -0.5 : 0) + (x < cx - 15 ? -0.4 : 0)));
    // the head of the niche: a scallop shell (even) or a trefoil (odd)
    if (k % 2 === 0) { for (let y = 60; y < ys; y++) for (let x = cx - hw; x <= cx + hw; x++) if (open(x, y)) { const a = Math.atan2(ys - y - 0.5, x + 0.5 - cx), r = Math.hypot(x + 0.5 - cx, y + 0.5 - ys), rib = Math.floor(a / (Math.PI / 9)); T.px(x, y, at(Mb, 2.4 + (rib & 1 ? 0.8 : -0.2) + (r > hw - 3 ? 0.6 : 0) + (x > cx ? 0.4 : 0))); } }
    else { for (let y = 60; y < ys; y++) for (let x = cx - hw; x <= cx + hw; x++) if (open(x, y)) { const r = Math.hypot(x + 0.5 - cx, y + 0.5 - ys); T.px(x, y, at(Mb, 2.2 + (r < 5 ? 1.6 : 0) + (Math.floor(r / 6) % 2 ? 0.6 : 0) + (x > cx ? 0.3 : 0))); } }
    ring(T, 'round', cx, ys, hw, 4, 186, Mb, 4.4, { seed: 100 + k, n: 6 });
    // statue on a plinth with a name plaque
    for (let y = 170; y < 186; y++) for (let x = cx - 14; x <= cx + 14; x++) T.px(x, y, at(Mb, y === 170 ? 5.2 : y > 183 ? 2.4 : 3.8 + (x > cx + 8 ? 0.8 : x < cx - 10 ? -0.8 : 0)));
    figure(T, cx, 170, 64, { pose, b: 5, seed: k });
    // plaque and the wreath over the niche
    for (let y = 192; y < 200; y++) for (let x = cx - 10; x < cx + 11; x++) T.px(x, y, at(Mb, y === 192 ? 4.6 : y === 199 ? 2 : 2.6)); for (const [dy, w] of [[194, 14], [197, 9]]) T.rect(cx - (w >> 1), dy, w, 1, at(Mb, 4.6));
    for (let a = 0; a < 20; a++) { const an = a / 20 * Math.PI * 2, lx = Math.round(cx + Math.cos(an) * 6), ly = Math.round(26 + Math.sin(an) * 6); T.rect(lx - 1, ly - 1, 3, 2, at(Lf, 2 + ((a & 1) ? 1 : 0) + (Math.cos(an) > 0.3 ? 1 : 0))); } T.rect(cx - 2, 33, 5, 3, at(E.carpet, 1.4)); T.rect(cx - 4, 35, 3, 6, at(E.carpet, 1.2)); T.rect(cx + 2, 35, 3, 6, at(E.carpet, 2)); });
  // pilasters between niches, a dado of panels, a cornice
  for (let k = 0; k < 8; k++) { const px = 64 * k; for (let y = 52; y < 188; y++) for (let x = px - 6; x < px + 7; x++) { const u = (x - px + 6) / 13; T.px(x, y, at(Mb, 3.4 + (u < 0.16 ? -1.2 : u < 0.5 ? 0 : u < 0.8 ? 0.8 : -0.2))); } for (let j = 0; j < 6; j++) for (let x = px - 8; x < px + 9; x++) T.px(x, 52 + j, at(Mb, 4.4 - (j > 3 ? 1.4 : 0) + (x > px + 3 ? 0.5 : 0))); }
  for (let x = 0; x < W; x++) for (let y = 186; y < H; y++) { const j = y - 186; T.px(x, y, at(Mb, j < 2 ? 4.6 - j : j > 22 ? 2 : 3 + (x % 64 > 6 && x % 64 < 58 && j > 6 && j < 20 ? -0.6 : 0))); }
  cornice(T, 38, Mb, 4);
  for (let x = 0; x < W; x++) for (let y = 0; y < 38; y++) T.px(x, y, at(Mb, y < 2 ? 4.4 : 3 + (((x >> 3) + (y >> 3)) % 2 ? 0 : -0.3)));
  for (let k = 0; k < 8; k++) T.rect(64 * k - 1, 3, 3, 31, at(Mb, 4.4));
  ivy(T, 280, 40, 340, 150, { seed: 14, dens: 0.5 }); brighten(T, 0); return T; }

// 6. wisteria trellis: oak lattice over a dark leafy back, marble piers, wisteria in the moon, lanterns on iron arms
export function wisteriaTrellis() { const H = 224, T = new Tx(H), PY = 160;
  for (let y = 14; y < PY; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Lf, 0.6 + (hash(x >> 3, y >> 3, 2) > 0.7 ? 0.8 : 0)));
  for (let y = 14; y < PY; y++) for (let x = 0; x < W; x++) { const a = (x + y) % 8, b = ((x - y) % 8 + 8) % 8; if (a < 3 || b < 3) T.px(x, y, at(Wd, 1.6 + (a === 0 || b === 0 ? 0.8 : 0) + (a === 2 || b === 2 ? -0.5 : 0))); }
  for (let y = 16; y < 24; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y === 16 ? 4 : y > 21 ? 1.6 : 3));
  for (let y = PY - 6; y < PY; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y === PY - 6 ? 4 : y === PY - 1 ? 1.6 : 3));
  // stout stems twisting up the lattice
  const stem = (x0, sd) => { let x = x0; for (let y = PY - 7; y > 20; y--) { x += Math.round(Math.sin(y / 11 + sd) * 0.75 + (hash(y, sd, 3) - 0.5) * 0.7); for (let i = 0; i < 3; i++) T.px(x + i, y, at(Bk, i === 0 ? 1.4 : i === 1 ? 2.2 : 3)); if (y % 23 === 0) sprig(T, x + 3, y, 1, 4, Gs, 2); if (y % 23 === 11) sprig(T, x - 1, y, -1, 4, Lf, 3); } };
  [34, 118, 205, 299, 372, 450].forEach((x, i) => stem(x, i + 1));
  // leaf mats along the top rail and racemes hanging in uneven families
  for (let k = 0; k < 40; k++) { const x = Math.round(hash(k, 1, 9) * W), y = 24 + Math.floor(hash(k, 2, 9) * 46); crown(T, x, y, 7 + Math.floor(hash(k, 3, 9) * 6), 4 + Math.floor(hash(k, 4, 9) * 3), hash(k, 7, 9) > 0.55 ? Gs : Lf, 2.4, { seed: k, sc: 0.12 }); }
  for (let k = 0; k < 70; k++) { const grp = [40, 118, 205, 300, 372, 450][k % 6], x = grp + Math.round((hash(k, 5, 4) - 0.5) * 90), len = 22 + Math.floor(hash(k, 6, 4) * 44); raceme(T, x, 26 + Math.floor(hash(k, 8, 4) * 30), len, 6 + (k % 3) * 2, k); }
  // marble piers carrying the rail, each with a capital and a ball finial
  for (let k = 0; k < 4; k++) { const px = 128 * k; for (let y = 6; y < PY + 40; y++) for (let x = px - 9; x < px + 9; x++) { const u = (x - px + 9) / 18; T.px(x, y, at(Mb, 3.4 + (u < 0.14 ? -1.2 : u < 0.5 ? 0 : u < 0.82 ? 0.9 : 0.1))); }
    for (let x = px - 11; x < px + 11; x++) { T.px(x, 6, at(Mb, 5)); T.px(x, 7, at(Mb, 3.4)); T.px(x, 8, at(Mb, 1.8)); }
    T.ellipse(px, 0, 5, 5, (x, y, u, v) => at(Mb, 4.4 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : u * 0.5 - v * 0.7 < -0.4 ? -1 : 0))); }
  // lanterns: an iron arm out of the pier, a chain, a cage of bars round a candle, its pool of light
  [[0, 70], [1, 86], [3, 74]].forEach(([k, yy]) => { const px = 128 * k + 9; for (let i = 0; i < 14; i++) T.px(px + i, yy - 12, at(Ir, 3.4)); for (let i = 0; i < 4; i++) T.px(px + 3 + i, yy - 11 + i, at(Ir, 2.8)); const lx = px + 13; chainV(T, lx, yy - 11, yy, Ir, 3); T.rect(lx - 3, yy, 7, 2, at(Ir, 2.8)); for (let j = 0; j < 10; j++) for (let i = -2; i <= 2; i++) T.px(lx + i, yy + 2 + j, Math.abs(i) === 2 || j === 9 ? at(Ir, 2 + (i > 0 ? 1 : 0)) : at(E.wax, j > 5 ? 1.5 : 1)); T.rect(lx, yy + 2, 1, 1, at(Ir, 2)); flame(T, lx, yy + 7, 5, 1); pool(T, lx, yy + 6, 34, 30, 2); });
  // the dado: raised panels in marble under the trellis
  for (let y = PY; y < H; y++) for (let x = 0; x < W; x++) { const j = y - PY; let t = 3.2; if (j === 0) t = 5; else if (j === 1) t = 4; else if (j === 2) t = 1.8; else if (y >= H - 6) t = y === H - 6 ? 4 : 2.4; else if (x % 64 < 3 || x % 64 > 60) t = 2.4; else if (j === 4 || y === H - 9) t = 2.6; T.px(x, y, at(Mb, t)); }
  veins(T, 0, PY, W, H, { seed: 12, n: 20 }); shade(T, 0, 0, W, 10, 1); return T; }

// 7. pergola lawn: marble columns, an oak beam with rafter ends, wisteria curtains, the moonlit lawn and a fountain beyond
export function pergolaLawn() { const H = 224, T = new Tx(H), BY = 96, G = new Tx(H);
  [1, 3, 4, 2].forEach((v, k) => garden(G, 128 * k + 6, BY + 12, 128 * k + 122, H, { hz: 186, seed: 30 + k, v }));
  for (let k = 0; k < 4; k++) paste(T, G, (x, y) => y >= BY + 12, 128 * k + 6, BY + 12, 128 * k + 122, H);
  for (let x = 0; x < W; x++) for (let y = H - 6; y < H; y++) T.px(x, y, at(Mb, y === H - 6 ? 4.4 : 3));
  // the beam: a marble architrave, over it the oak rafter ends in a row
  for (let x = 0; x < W; x++) for (let y = BY; y < BY + 12; y++) { const j = y - BY; T.px(x, y, at(Mb, j === 0 ? 5 : j === 1 ? 4 : j > 9 ? 1.6 : 3.4 + (x % 64 === 0 ? -1.2 : 0))); }
  for (let x = 0; x < W; x += 16) for (let y = BY - 14; y < BY; y++) for (let i = 0; i < 6; i++) T.px(x + 5 + i, y, at(Wd, i === 0 ? 1.4 : i === 5 ? 2.8 : y === BY - 14 ? 3 : 2.2)); 
  for (let x = 0; x < W; x++) for (let y = BY - 18; y < BY - 14; y++) T.px(x, y, at(Wd, y === BY - 18 ? 4 : 2.4));
  // the columns
  for (let k = 0; k < 4; k++) { const cx = 128 * k; shaft(T, cx, BY, H - 6, 14, Mb, 3.6, { cap: 8, base: 9 }); }
  // wisteria: a heavy mat over the rafters, racemes of every length curtaining the bays, vines up the columns
  for (let k = 0; k < 64; k++) { const x = Math.round(hash(k, 1, 5) * W), y = BY - 14 - Math.floor(hash(k, 2, 5) * 22); crown(T, x, y, 10 + Math.floor(hash(k, 3, 5) * 8), 7 + Math.floor(hash(k, 4, 5) * 5), hash(k, 7, 5) > 0.5 ? Gs : Lf, 2.4, { seed: k + 5, sc: 0.14 }); }
  for (let k = 0; k < 44; k++) { const x = 10 + Math.round(hash(k, 5, 6) * 490), len = 18 + Math.floor(hash(k, 6, 6) * 56), y = BY + 10 + (hash(k, 7, 6) > 0.5 ? 0 : -2); if (Math.abs(((x + 64) % 128) - 64) < 9) continue; raceme(T, x, y, len, 5 + (k % 4) * 2, k); }
  for (let k = 0; k < 4; k++) for (let y = BY + 14; y < H - 16; y++) { const x = 128 * k - 9 + Math.round(Math.sin(y / 9 + k * 2) * 2.5); T.px(x, y, at(Bk, 2.4)); T.px(x + 1, y, at(Bk, 3)); if (y % 15 === k) sprig(T, x + 2, y, 1, 3, Gs, 2.6); }
  pool(T, 192, 170, 80, 50, 1); shade(T, 0, BY - 18, W, BY - 14, 1); return T; }

// 8. a roofless range: ragged top, lancet bays, joist sockets, a hearth hanging in the wall, a lime sapling
export function ruinedRange() { const H = 240, T = new Tx(H), PY = 216;
  const pts = [[0, 40], [60, 40], [100, 44], [150, 104], [175, 92], [200, 98], [226, 64], [280, 28], [330, 60], [352, 72], [372, 128], [420, 120], [440, 132], [470, 100], [500, 56], [512, 40]];
  const seg = (x) => Math.floor(x / 9); const top = (x) => { for (let i = 0; i < pts.length - 1; i++) if (x >= pts[i][0] && x <= pts[i + 1][0]) { const f = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]), y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, intact = pts[i][1] <= 44 && pts[i + 1][1] <= 44; return intact ? 40 : Math.min(150, Math.floor((y + (Math.floor(hash(seg(x), 3, 8) * 4) - 1) * 6 + 4) / 4) * 4); } return 40; };
  const Wl = new Tx(H); marble(Wl, 0, 0, W, H, 3.4, { seed: 110 }); for (let x = 0; x < W; x++) for (let y = top(x); y < H; y++) T.px(x, y, Wl.get(x, y));
  // joist sockets: a line of square holes where the upper floor was, a charred stub in two of them
  for (let x = 8; x < W; x += 16) if (top(x) < 114) { T.rect(x, 118, 5, 6, at(Mb, 0.6)); T.rect(x, 118, 5, 1, at(Mb, 0.2)); if (hash(x, 1, 3) > 0.8) { T.rect(x + 1, 120, 3, 4, at(Wd, 0.8)); T.rect(x + 1, 119, 3, 1, at(Wd, 1.6)); } }
  const hole = (pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y) && y >= top(x)) T.px(x, y, fn(x, y)); };
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k;
    // lower lancet: a dark interior with a glimpse of the far wall
    const lw = lancet(cx, 178, 15); hole(lw, cx - 16, 140, cx + 17, 206, (x, y) => at(Dp, 0.8 + (((y >> 3) + (x >> 4)) % 3 === 0 ? 0.5 : 0) + (x > cx + 6 ? 0.4 : 0))); ring(T, 'lancet', cx, 178, 15, 5, 206, Mb, 4.4, { seed: 120 + k, n: 6 });
    for (let x = cx - 21; x <= cx + 21; x++) { T.px(x, 206, at(Mb, 5)); T.px(x, 207, at(Mb, 2)); }
    // upper lancet where the wall still stands: open to the sky (clear the pixels)
    if (k !== 2 && top(cx) < 76) { const up = lancet(cx, 80, 15); for (let y = 36; y < 112; y++) for (let x = cx - 15; x <= cx + 15; x++) if (up(x, y) && y > top(x) + 4) T.px(x, y, 0); ring(T, 'lancet', cx, 80, 15, 5, 112, Mb, 4.6, { seed: 130 + k, n: 6 });
      for (let x = cx - 21; x <= cx + 21; x++) { T.px(x, 112, at(Mb, 5)); T.px(x, 113, at(Mb, 2)); } for (let y = 40; y < 112; y++) T.px(cx, y, 0); } }
  // the hearth in bay 2: a blackened breast, a mantel on jambs, the flue scar climbing; a chimney stack above the broken wall
  { const hx = 256; for (let y = 62; y < 122; y++) for (let x = hx - 14; x < hx + 15; x++) if (y >= top(x) || true) { const dd = Math.abs(x - hx) / 14; if (y >= top(x)) T.px(x, y, at(Dp, 1.6 + (x > hx + 6 ? 0.6 : 0) - (y < 90 ? 0.6 : 0))); }
    for (let y = 100; y < 122; y++) for (let x = hx - 8; x < hx + 9; x++) T.px(x, y, at(Dp, 0.4)); for (let x = hx - 14; x < hx + 15; x++) { T.px(x, 98, at(Mb, 5)); T.px(x, 99, at(Mb, 3)); } for (const x of [hx - 10, hx + 9]) for (let y = 100; y < 122; y++) { T.px(x, y, at(Mb, 4)); T.px(x + 1, y, at(Mb, 3)); } for (let y = 0; y < 62; y++) for (let x = hx - 9; x < hx + 10; x++) if (y > 18) T.px(x, y, at(Mb, 3.4 + (x > hx + 3 ? 0.9 : x < hx - 5 ? -1 : 0) + (y % 8 === 7 ? -1.2 : 0))); for (let x = hx - 11; x < hx + 12; x++) for (let y = 14; y < 20; y++) T.px(x, y, at(Mb, y === 14 ? 5 : 3)); }
  // a lime sapling rooted in the fallen wall-head, ivy over the broken ends
  { const sx = 410, sy = top(sx); for (let y = sy - 28; y < sy; y++) { T.px(sx + Math.round(Math.sin(y / 6) * 1.2), y, at(Bk, 3)); T.px(sx + 1 + Math.round(Math.sin(y / 6) * 1.2), y, at(Bk, 2)); } crown(T, sx, sy - 32, 16, 12, Gs, 2.4, { seed: 7 }); crown(T, sx + 12, sy - 20, 9, 7, Lf, 3, { seed: 8 }); }
  ivy(T, 100, 100, 196, 210, { seed: 21, dens: 0.9 }); ivy(T, 330, 70, 380, 200, { seed: 22, dens: 0.8 }); ivy(T, 436, 120, 508, 214, { seed: 23, dens: 0.6 });
  for (let y = PY; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Mb, y === PY ? 4.6 : y === PY + 1 ? 3.4 : 2.4));
  brighten(T, 0); pool(T, 256, 120, 50, 60, 1); return T; }

// 9. rose briar wall: cut marble under a briar of white and red roses, urns on the piers, an iron gate
export function roseBriarWall() { const H = 208, T = new Tx(H), PY = 96;
  // the cypresses standing behind the wall
  for (const [x, h, w] of [[30, 76, 14], [88, 52, 11], [170, 84, 15], [236, 48, 10], [330, 70, 13], [400, 56, 11], [468, 80, 14]]) cypress(T, x, PY + 20, h, w, Lf, 1.8, { seed: x });
  const Wl = new Tx(H); marble(Wl, 0, 0, W, H, 3.5, { seed: 140 }); for (let y = PY; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, Wl.get(x, y));
  for (let x = 0; x < W; x++) for (let y = PY; y < PY + 8; y++) { const j = y - PY; T.px(x, y, at(Mb, j === 0 ? 5.4 : j === 1 ? 4.4 : j < 5 ? 3.6 : j === 5 ? 2.2 : 3.2)); }
  // piers every 128 with a cap and an urn of a different kind each
  for (let k = 0; k < 4; k++) { const px = 128 * k + 64, wd = 24; for (let y = PY - 20; y < H; y++) for (let x = px - wd / 2; x < px + wd / 2; x++) { const u = (x - px + wd / 2) / wd; T.px(x, y, at(Mb, 3.6 + (u < 0.12 ? -1 : u > 0.82 ? 0.7 : u > 0.5 ? 0.4 : 0))); if ((y - (PY - 20)) % 8 === 7) T.px(x, y, at(Mb, 2.4)); }
    for (let x = px - 15; x < px + 15; x++) for (let j = 0; j < 4; j++) T.px(x, PY - 24 + j, at(Mb, [5.2, 4, 2.4, 3][j] + (x > px + 6 ? 0.4 : 0)));
    const uy = PY - 24; const prof = [[[2, 4], [4, 3], [6, 2], [7, 3], [6, 5], [4, 3], [3, 2], [3, 1]], [[1, 2], [3, 3], [5, 4], [6, 4], [5, 4], [3, 3], [3, 2], [4, 2]], [[2, 3], [2, 4], [4, 3], [5, 4], [5, 3], [3, 3], [3, 2], [4, 2]], [[0, 1], [3, 2], [5, 5], [6, 3], [5, 3], [4, 3], [3, 2], [5, 3]]][k];
    let y = uy; for (const [hw, n] of prof.slice().reverse()) for (let j = 0; j < n; j++) { for (let x = -hw; x <= hw; x++) T.px(px + x, y - 1 - j, at(Mb, 4 + (x > hw * 0.3 ? 1 : x < -hw * 0.4 ? -1 : 0) + (j === n - 1 ? 0.6 : 0))); } 
    const tot = prof.reduce((a, b) => a + b[1], 0); if (k === 0) { for (let j = 0; j < 9; j++) { const hw = Math.max(0, 3 - (j >> 1)); for (let x = -hw; x <= hw; x++) T.px(px + x, uy - tot - 1 - j, at(Mb, 4.4 + (x > 0 ? 1 : -0.4) - j * 0.05)); } }
    else if (k === 1) T.ellipse(px, uy - tot - 3, 4, 4, (x, y, u, v) => at(Mb, 4.4 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : -0.5))); else if (k === 3) for (let i = 0; i < 4; i++) T.rect(px - 4 + i * 2, uy - tot - 6 + (i & 1), 2, 6, at(Lf, 2.6 + (i === 2 ? 1 : 0))); else crown(T, px, uy - tot - 4, 8, 5, Gs, 2.2, { seed: 9 }); }
  // the iron gate in the bay at 256 .. between piers, kept shut: bars, rails, spear tips
  { const x0 = 196, x1 = 316; for (let y = PY + 10; y < H - 6; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(Dp, 0.8)); for (let x = x0 + 3; x < x1 - 3; x += 6) for (let y = PY + 6; y < H - 8; y++) { T.px(x, y, at(Ir, 2.6)); T.px(x + 1, y, at(Ir, 3.6)); if (y < PY + 12) { T.px(x, y - 1 + 6 - (y - PY - 6), 0); } }
    for (let x = x0 + 3; x < x1 - 3; x += 6) { T.px(x, PY + 4, at(Ir, 4)); T.px(x + 1, PY + 4, at(Ir, 4.6)); T.px(x, PY + 5, at(Ir, 3)); T.px(x + 1, PY + 5, at(Ir, 3.6)); }
    for (const y of [PY + 24, PY + 84]) for (let x = x0; x < x1; x++) { T.rect(x, y, 1, 3, at(Ir, 3.2)); T.px(x, y, at(Ir, 4.4)); } for (let i = 0; i < 2; i++) { const cx = (x0 + x1) / 2 + (i ? 0 : -1); T.rect(cx, PY + 6, 2, H - PY - 14, at(Ir, i ? 3.8 : 2.4)); } T.ellipse(256, PY + 52, 6, 6, (x, y, u, v) => at(Ir, Math.hypot(u, v) > 0.6 ? 3.6 : 0.2)); }
  // the briar: canes arching over the wall, thorned, in leaf, in rose (white and red)
  let rr = 0; const rose = (x, y, white) => { const R = white ? Mb : E.carpet, b = white ? 6 : 2.2; T.rect(x - 1, y - 1, 4, 3, at(R, b - 0.6)); T.rect(x, y - 2, 2, 5, at(R, b)); T.rect(x - 2, y, 6, 1, at(R, b - 0.2)); T.px(x + 1, y - 1, at(R, b + 0.8)); T.px(x, y, at(white ? Gd : Gd, 2)); };
  for (let c = 0; c < 22; c++) { let x = (c * 23.3 + 7) % W, y = H - 12 - Math.floor(hash(c, 1, 6) * 20), dx = 1, dy = -0.2; const white = hash(c, 9, 6) > 0.42;
    for (let i = 0; i < 90; i++) { dy = -0.45 + Math.sin(i / 9 + c) * 0.6 + (y < PY - 8 ? 0.5 : 0); x += dx * (0.8 + hash(c, i, 7) * 0.4) * (c % 2 ? 1 : -1); y += dy; if (y > H - 10) y = H - 10; T.px(x, y, at(Bk, 2.6)); T.px(x + 1, y, at(Bk, 3.4)); if (i % 6 === 0) { const s = hash(c, i, 8) > 0.5 ? 1 : -1; T.px(x + s, y - 2, at(Bk, 4)); }
      if (i % 5 === 2) { const lx = x + (i % 10 < 5 ? 3 : -3); T.rect(lx - 1, y - 1, 4, 2, at(Gs, 2 + (hash(c, i, 9) > 0.6 ? 1 : 0))); T.rect(lx, y - 2, 2, 1, at(Lf, 3)); T.rect(lx - 1, y + 1, 3, 1, at(Lf, 2)); }
      if (i % 11 === 6 && rr < 46) { rose(Math.round(x), Math.round(y) - 3, white ? hash(c, i, 4) > 0.15 : hash(c, i, 4) > 0.9); rr++; } } }
  pool(T, 256, 140, 60, 40, 1); brighten(T, 0); return T; }

// 10. lily frieze: a pilastered wall, a carved frieze of lilies and bells, wall tablets, two candle sconces
export function lilyFrieze() { const H = 224, T = new Tx(H), PY = 192;
  marble(T, 0, 0, W, H, 3.5, { seed: 150 });
  for (let x = 0; x < W; x++) for (let y = 0; y < 10; y++) T.px(x, y, at(Mb, y < 2 ? 5 : y < 4 ? 3.8 : y < 8 ? ((x >> 2) & 1 ? 3 : 1.8) : 2.4));
  for (let x = 0; x < W; x++) for (let y = 10; y < 56; y++) T.px(x, y, at(Mb, y < 12 ? 4.4 : y > 52 ? 2 : 2.8 + (x > 0 ? 0 : 0)));
  // the frieze: lilies and bells in an order that never repeats evenly
  for (let i = 0; i < 28; i++) { const cx = 9 + Math.round(i * 18.286), r = hash(i, 5, 3); const bx = cx + Math.floor(hash(i, 1, 3) * 2);
    if (r < 0.28) { bell(T, bx, 24, Mb, 0.7); T.rect(bx, 20, 1, 4, at(Mb, 4)); T.rect(bx - 2, 18, 5, 2, at(Mb, 4.6)); } else lily(T, bx, 52, 28 + Math.floor(hash(i, 6, 3) * 4), r < 0.7 ? 0 : (r < 0.86 ? 1 : 2), Mb, 4.0, { seed: i, lean: Math.floor(hash(i, 8, 3) * 3) - 1 }); }
  for (let x = 0; x < W; x++) { T.px(x, 56, at(Mb, 5)); T.px(x, 57, at(Mb, 3.8)); T.px(x, 58, at(Mb, 2.2)); T.px(x, 59, at(Mb, 1.4)); }
  // pilasters with a lily-leaf capital
  for (let k = 0; k < 4; k++) { const px = 128 * k; for (let y = 60; y < PY; y++) for (let x = px - 9; x < px + 9; x++) { const u = (x - px + 9) / 18; T.px(x, y, at(Mb, 3.6 + (u < 0.12 ? -1.2 : u < 0.4 ? 0 : u < 0.8 ? 0.9 : 0)) - 0); if ((u > 0.28 && u < 0.34) || (u > 0.58 && u < 0.64)) T.px(x, y, at(Mb, 2.8)); }
    for (let j = 0; j < 12; j++) { const hw = 9 + Math.round(j * 0.35); for (let x = -hw; x <= hw; x++) { const leaf = j > 3 && j < 11 && Math.abs(((x + 20) % 6) - 3) < 2.2 - (j - 3) * 0.12; T.px(px + x, 60 + j, at(Mb, 3.6 + (leaf ? 1 : -0.3) + (x > hw * 0.4 ? 0.8 : 0) + (j < 2 ? 1 : 0))); } } }
  // the tablets: four different wall tablets in moulded frames, one per bay
  const frame = (x0, y0, w, h, rounded) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const e = Math.min(x - x0, x0 + w - 1 - x, y - y0, y0 + h - 1 - y); T.px(x, y, at(Mb, e === 0 ? (y === y0 || x === x0 + w - 1 ? 5 : 2) : e < 3 ? 3.8 : 2.8)); } };
  frame(84, 76, 88, 100); for (const [yy, ww] of [[100, 50], [108, 56], [116, 44], [124, 52], [132, 36]]) T.rect(128 - (ww >> 1) + 0, yy, ww, 2, at(Mb, 4.4)); T.rect(120, 86, 16, 3, at(Mb, 4.6)); lily(T, 128, 98, 16, 1, Mb, 4.8);
  frame(212, 90, 80, 70); const urn = [[3, 3], [5, 3], [6, 4], [4, 3], [3, 3], [5, 2]]; let uy = 148; for (const [hw, n] of urn) for (let j = 0; j < n; j++) { for (let x = -hw; x <= hw; x++) T.px(256 + x, uy - j, at(Mb, 4.6 + (x > hw * 0.3 ? 1 : -0.6))); uy -= 0; } 
  frame(340, 70, 88, 110); T.ellipse(384, 118, 22, 22, (x, y, u, v) => at(Bz, Math.hypot(u, v) > 0.88 ? 4.2 : Math.hypot(u, v) > 0.8 ? 1.6 : 2.4 + (u * 0.5 - v * 0.7 > 0.4 ? 0.8 : 0))); bell(T, 384, 110, Bz, -0.6); for (let a = 0; a < 16; a++) { const an = a / 16 * 6.283; T.rect(Math.round(384 + Math.cos(an) * 26) - 1, Math.round(118 + Math.sin(an) * 26) - 1, 3, 2, at(Lf, 2.4 + (Math.cos(an) > 0 ? 1 : 0))); }
  frame(448, 96, 40, 64); for (let i = 0; i < 4; i++) T.rect(454, 106 + i * 8, 28 - (i & 1) * 8, 2, at(Mb, 4.4)); T.rect(458, 150, 20, 2, at(Mb, 4.6));
  // sconces: a bronze arm out of the wall, a cup, a wax candle, its flame and pool of light
  for (const sx of [192, 316]) { for (let i = 0; i < 6; i++) T.px(sx + i, 108 + (i > 3 ? 1 : 0), at(Bz, 4 - i * 0.1)); T.rect(sx + 3, 106, 6, 2, at(Bz, 4.4)); T.rect(sx + 5, 98, 2, 8, at(E.wax, 2)); T.px(sx + 5, 98, at(E.wax, 1)); flame(T, sx + 6, 98, 5, 1); T.rect(sx - 1, 106, 3, 8, at(Bz, 3)); pool(T, sx + 6, 100, 30, 28, 2); }
  for (let x = 0; x < W; x++) for (let y = PY; y < H; y++) { const j = y - PY; T.px(x, y, at(Mb, j === 0 ? 5.2 : j === 1 ? 4 : j < 4 ? 2.4 : y > H - 4 ? 2 : 3 + (x % 32 === 0 ? -1 : 0))); }
  ivy(T, 440, 60, 510, 160, { seed: 33, dens: 0.5 }); brighten(T, 0); return T; }
