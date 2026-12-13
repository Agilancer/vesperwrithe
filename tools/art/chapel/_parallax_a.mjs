// THE ROYAL CHAPEL: parallax roster (36 strips, 512 wide; 24 opaque back walls then 12 silhouettes with alpha above). Blue-white limestone, painted plaster,
// oak, brass and gilt, leaded glass; calm, tall, vaulted, and gone sour (ravens, broken panes, flaked paint). Each strip its own construction.
//  OPAQUE
//  1 nave_elevation     256 three storeys: pier arcade over aisle windows, triforium of small arches (a different head each bay), clerestory saints
//  2 saints_clerestory  240 four great lights each with a saint, king, bishop or angel in the glass; coloured pools of glass light on the white wall
//  3 choir_stalls       224 a run of oak stalls with ogee canopies, crockets and pinnacles, a bishop's seat, ravens on the pinnacles
//  4 rood_screen        240 painted dado of saints, open tracery lights onto the dark chancel, a cresting loft with shields
//  5 chantry_bays       224 four side-chapel bays (pointed, round, ogee, flat) each with its own altar, frontal, window and lamp
//  6 lily_diaper        208 painted plaster: gold lilies on azure in a diaper, flaked to the stone, a bell-and-lily frieze, a painted hanging dado
//  7 reredos_tiers      240 a gilded reredos: three tiers of niches with saints under crocketed gablets, a predella of panels
//  8 vault_springing    224 looking along the aisle roof: pointed rib vaults painted blue with gold stars, bosses, wall-rib shafts
//  9 tomb_recesses      224 wall of canopied tomb recesses with effigies in profile, weepers, a brass on the wall
// 10 hatchment_wall     208 lozenge hatchments, funeral helms, tattered colours on rods, ledger tablets
// 11 doom_wall          240 a faded wall painting of the Last Judgement over a chancel arch: Christ in a mandorla, the scales, the hell-mouth
// 12 bell_loft          240 oak bell frame, louvres, three bells on their wheels, a rope falling to the ringers' floor
// 13 crypt_arches       192 squat round groin vaults on stout piers with scalloped capitals, bones niches, a barred door
// 14 organ_loft         240 a gallery front carved with ogee panels, an organ case of flats and towers of gilded pipes
// 15 sacristy_presses   208 plank vestment presses on iron straps, a lavabo niche, a chest, a hung chasuble
// 16 raven_clerestory   224 a clerestory of lights gone dark: panes knocked out, ravens roosting, feathers, a cold moon behind
// 17 oculi_wall         208 a wall of round lights of unlike sizes and foils, each in its own glass
// 18 candle_stands      208 tiered iron votive stands before a dark wall, wax-stained flags, a red sanctuary lamp
// 19 hammerbeam_bay     240 hammerbeam trusses with angels on the beam ends, purlins, boarded ceiling stars
// 20 royal_pew          224 the royal gallery pew: a glazed oak front, a curtain, a canopy of state, the arms
// 21 stair_turret       240 a round stair turret: spiral arrow-slits stepping up, a newel door, a lamp
// 22 apse_glass         256 five-light apse: tall lancets of a Passion cycle between shafts, an ambulatory arcade before
// 23 mosaic_apse        224 gold-ground tesserae: two angels with lilies, a blue border, a cracked patch
// 24 pew_ends           192 poppyhead pew ends before a whitewashed wall with gilt boards of the Creed and Commandments
//  SILHOUETTES (alpha above)
// 25 roof_crests        224 the chapel's roofline: crested ridge, a bellcote, gable crosses, a tall louvre
// 26 flying_buttresses  256 flying arches, pinnacles, gargoyle spouts
// 27 yew_graves         176 churchyard yews, headstones, a table tomb and a calvary
// 28 crossing_spire     256 a crossing tower with a lantern and an open-ribbed spire, corner turrets
// 29 tracery_ravens     208 empty window heads of ruined tracery with ravens perched
// 30 twin_belfries      240 two belfries of unlike make with louvres and pyramidal caps
// 31 pinnacle_forest    224 crocketed pinnacles and lily finials, a gabled porch
// 32 calvary_crosses    176 grave crosses: a high cross with a ring, a lantern cross, a plain cross, a lych gate
// 33 ruined_clerestory  208 a broken clerestory wall with empty lancets and a self-sown tree
// 34 table_tombs        176 table tombs, an angel with spread wings, an obelisk, a bell-gallows
// 35 apse_chevet        224 the east end: an apse with radiating chapels under conical roofs
// 36 gargoyle_parapet   192 a quatrefoil parapet with gargoyle spouts, pinnacles and a lily cresting
import { Tx, W, at, hash, E, Mb, St, Hl, Pl, Dp, Wd, Ir, Gd, Bz, Fl, Sk, Gl, GR, GG, lit, pool, shade, ashlar, ring, plinth, shaft, lancet, roundArch, paste, planksH,
  Glass, GPAL, lancetGlass, glassPaint, leafCap, pier, ribArc, boss, corbel, pinnacle, oak, raven, votiveStand, fleur, glassLight, toPool, fillP, rectP, ogee, block, spr } from './_parallax_kit.mjs';

const CP = E.carpet, Wx = E.wax, Vd = E.verdigris, GV = E.glassV;
// the string course across a strip: lit top, shadow under
export function stringCourse(T, y, R, b, h = 3) { for (let j = 0; j < h; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(R, b + (j === 0 ? 1.6 : j === h - 1 ? -1.6 : 0) + (x % 16 === 0 ? -0.5 : 0))); }
// a bright-from-behind lancet of glass in a marble ring with a sill: kind/seed choose the picture
export function glazed(T, cx, ys, hw, y1, kind, sd, o = {}) { lancetGlass(T, cx, ys, hw, y1, { paint: glassPaint(kind, sd), seed: sd, dim: o.dim ?? -0.4, p: o.p || 6 }); ring(T, 'lancet', cx, ys, hw, o.t ?? 5, y1, o.R || Mb, o.b ?? 4.6, { seed: sd, n: 7 });
  const sl = o.sill ?? 3; for (let j = 0; j < sl; j++) for (let x = cx - hw - (o.t ?? 5) - 2; x <= cx + hw + (o.t ?? 5) + 2; x++) T.px(x, y1 + j, at(o.R || Mb, (o.b ?? 4.6) + (j === 0 ? 1.4 : j === sl - 1 ? -1.4 : 0))); }

// ---------------------------------------------------------------- 1
export function naveElevation() { const H = 256, T = new Tx(H), FL = 232, bay = 128;
  ashlar(T, 0, 0, W, FL, St, 3.4, { seed: 11, ws: [16, 24, 32, 24] });
  const S = new Tx(H); ashlar(S, 0, 60, W, FL, E.deep, 2.7, { seed: 5, ws: [16, 24, 24] });
  const glassKinds = ['saint', 'medal', 'bishop', 'diaper'], tri = ['lancet', 'round', 'lancet', 'round'];
  for (let k = 0; k < 4; k++) { const px = k * bay, ac = px + 64, L = lancet(ac, 182, 54);
    paste(T, S, L, ac - 55, 80, ac + 55, FL);
    const aw = lancet(ac, 150, 13); lancetGlass(T, ac, 150, 13, 196, { paint: glassPaint(k % 2 ? 'bands' : 'lilies', k), seed: k, dim: -1.1 });
    ring(T, 'lancet', ac, 150, 13, 4, 196, St, 4.2, { seed: k, n: 5 }); for (let j = 0; j < 3; j++) for (let x = ac - 18; x <= ac + 18; x++) T.px(x, 196 + j, at(St, j === 0 ? 5 : j === 1 ? 4 : 2.4));
    shade(T, ac - 55, 204, ac + 55, FL, 1, L); glassLight(T, ac - 6 + (k % 2) * 10, 204, 14, 26, -0.5, -1);
    ring(T, 'lancet', ac, 182, 54, 7, 182, Mb, 4.3, { seed: k + 20, n: 9 });
    // triforium: four small heads on colonnettes, a different head each bay
    for (let j = 0; j < 4; j++) { const cx = ac - 48 + 32 * j, kind = tri[(k + j) % 4], hw = 11, ys = kind === 'lancet' ? 62 : 56, P = kind === 'lancet' ? lancet(cx, ys, hw) : roundArch(cx, ys, hw);
      fillP(T, (x, y) => P(x, y) && y < 76, cx - hw, 38, cx + hw + 1, 76, (x, y) => at(E.deep, 0.8 + (hash(x >> 2, y >> 2, k) > 0.9 ? 0.8 : 0) + (x > cx + 4 ? 0.4 : 0)));
      ring(T, kind, cx, ys, hw, 3, 76, Mb, 4.6, { seed: k * 4 + j, n: 4 }); if ((k + j) % 3 === 0) T.rect(cx + 3, 66, 1, 5, at(E.flame, 1.4)); }
    for (let j = 0; j <= 4; j++) { const sx = ac - 64 + 32 * j; if (j === 0 || j === 4) continue; shaft(T, sx, 56, 76, 3, Mb, 4, { cap: 0, base: 0 }); T.rect(sx - 2, 54, 5, 2, at(Mb, 5)); T.rect(sx - 2, 56, 5, 1, at(Mb, 2.6)); }
    // clerestory: a lancet of glass in a marble ring
    glazed(T, ac, 28, 13, 38, glassKinds[k], k + 2, { t: 5, sill: 3, dim: -0.6 });
  }
  stringCourse(T, 76, Mb, 4.4, 3); stringCourse(T, 40 - 40, Mb, 4.4, 0);
  for (let k = 0; k < 4; k++) { const px = k * bay; shaft(T, px, 12, 176, 4, Mb, 4.1, { cap: 0, base: 0 }); leafCap(T, px, 6, 11, 7, Mb, 4.5, k + 3); T.rect(px - 3, 76, 7, 3, at(Mb, 4.9)); T.rect(px - 3, 78, 7, 1, at(Mb, 2.6));
    pier(T, px, 174, FL, { R: Mb, b: 4.1, w: 8, cap: 10, bs: 8, seed: k }); }
  plinth(T, FL, H, St, 4.4, { slab: 32 }); T.map(0, FL + 3, W, H, (c, x, y) => (hash(x >> 3, y >> 3, 9) > 0.93 ? lit(c, -1) : c));
  return T; }

// ---------------------------------------------------------------- 2
export function saintsClerestory() { const H = 240, T = new Tx(H), FL = 216; ashlar(T, 0, 0, W, FL, Mb, 4.0, { seed: 21, ws: [16, 24, 32, 40], v: 0.6 });
  const kinds = ['saint', 'bishop', 'king', 'angel'];
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k, hw = 27; glazed(T, cx, 122, hw, 196, kinds[k], k * 3 + 1, { t: 8, sill: 5, dim: -0.5, p: 7 });
    // the pool the glass throws on the wall of the far side (the dado): blue, then a warmer shaft
    glassLight(T, cx - 30, 204, 28, 12, -0.6, 0);
    // label stops: carved heads at the hood ends, tiny
    for (const s of [-1, 1]) { const hx = cx + s * (hw + 9); T.rect(hx - 2, 122 + 2, 5, 5, at(Mb, 3.4 + (s > 0 ? 0.8 : 0))); T.rect(hx - 1, 122 + 3, 3, 1, at(Mb, 1.8)); }
    if (k !== 2) { shaft(T, cx + 64, 20, FL - 40, 5, Mb, 4.1, { cap: 0, base: 0 }); leafCap(T, cx + 64, 14, 12, 7, Mb, 4.4, k + 8); T.rect(cx + 60, 118, 9, 3, at(Mb, 5)); T.rect(cx + 60, 121, 9, 1, at(Mb, 2.2)); } }
  // blind lilies carved in the dado panels under the sills
  for (let k = 0; k < 8; k++) { const cx = 32 + 64 * k; if ((k & 1) === 0) continue; }
  stringCourse(T, 204, Mb, 4.6, 3); const dado = new Tx(H); ashlar(dado, 0, 207, W, FL, E.stone, 3.4, { seed: 7, bh: 8, ws: [24, 32] }); for (let y = 207; y < FL; y++) for (let x = 0; x < W; x++) T.px(x, y, dado.get(x, y));
  plinth(T, FL, H, Mb, 3.8, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 3
export function choirStalls() { const H = 224, T = new Tx(H), FL = 208; ashlar(T, 0, 0, W, FL, St, 2.8, { seed: 31, ws: [24, 32, 16] });
  // above the stalls: a painted band of the Te Deum, and two iron sconces with candles
  for (let x = 0; x < W; x++) { T.px(x, 8, at(Gd, 1.6)); T.px(x, 9, at(CP, 1.4)); for (let j = 10; j < 22; j++) T.px(x, j, at(CP, 1.2 + (x % 16 < 3 && j % 3 !== 0 ? 0.8 : 0))); T.px(x, 22, at(CP, 0.4)); T.px(x, 23, at(Gd, 1.2)); }
  let x0 = 20; const ws = []; for (let i = 0; i < 11; i++) ws.push(i < 8 ? 41 : 40); ws.splice(5, 0, 64); const edges = []; for (const w of ws) { edges.push(x0); x0 += w; }
  ws.forEach((w, i) => { const xa = edges[i], xb = xa + w, c = (xa + xb) >> 1, big = w === 64, sd = i + 3;
    // back panel with blind lights
    for (let y = FL - 104; y < FL - 18; y++) for (let x = xa + 2; x < xb - 1; x++) T.px(x, y, at(Wd, 1.6 + (((x - xa) % 5 === 0) ? -0.4 : 0) + (y === FL - 104 ? -0.6 : 0)));
    const nl = big ? 3 : 2; for (let l = 0; l < nl; l++) { const lc = Math.round(xa + 2 + (w - 3) * (l + 0.5) / nl), lw = big ? 8 : 7, L = lancet(lc, FL - 66, lw); fillP(T, (x, y) => L(x, y) && y < FL - 22, lc - lw, FL - 90, lc + lw + 1, FL - 22, (x, y) => { const edge = !L(x - 1, y) || !L(x, y - 1); return at(Wd, edge ? 0.6 : 2.2 + (x > lc + 2 ? 0.6 : 0)); }); }
    T.ellipse(c, FL - 94, 4, 4, (x, y, u, v) => at(Wd, 0.8 + (u + v < -0.5 ? 0 : 0.4)));
    // the seat (tipped up), the bench front under it with three blind arches
    for (let x = xa + 2; x < xb - 1; x++) { T.px(x, FL - 19, at(Wd, 4.6)); T.px(x, FL - 18, at(Wd, 3.4)); T.px(x, FL - 17, at(Wd, 1.4)); }
    for (let y = FL - 16; y < FL - 2; y++) for (let x = xa + 2; x < xb - 1; x++) T.px(x, y, at(Wd, 2.6 + ((x - xa) % 11 === 0 ? -0.8 : 0)));
    for (let a = 0; a < 3; a++) { const ac = Math.round(xa + 2 + (w - 3) * (a + 0.5) / 3), P = lancet(ac, FL - 8, 4); fillP(T, (x, y) => P(x, y) && y < FL - 3, ac - 4, FL - 16, ac + 5, FL - 3, (x, y) => at(Wd, !P(x - 1, y) || !P(x, y - 1) ? 0.8 : 1.8)); }
    for (let x = xa + 1; x < xb; x++) { T.px(x, FL - 2, at(Wd, 1)); T.px(x, FL - 1, at(Wd, 0.6)); }
    // canopy: a cornice with a vine frieze, then an ogee gablet pierced with a trefoil, crocketed, with a finial
    for (let x = xa; x < xb; x++) for (let j = 0; j < 8; j++) { const q = (x - xa + (j > 3 ? 2 : 0)) % 6; T.px(x, FL - 110 + j, at(Wd, [4.4, 3.4, 3, 2.4, 2.8, 2.2, 1.6, 0.8][j] + (j >= 2 && j <= 5 && q < 2 ? 0.8 : 0))); }
    const gh = big ? 62 : 24 + Math.floor(hash(i, 1, 5) * 18), apex = FL - 110 - gh, O = ogee(c, FL - 110, (w >> 1) - 1, FL - 110 - apex), tb = hash(i, 2, 3) * 0.9 - 0.4;
    fillP(T, (x, y) => O(x, y) && y < FL - 110, xa, apex - 2, xb, FL - 110, (x, y) => { const edge = !O(x - 1, y) || !O(x + 1, y) || !O(x, y - 1); const inner = O(x, y) && !(O(x - 3, y) && O(x + 3, y) && O(x, y - 3)); return at(Wd, 3.2 + tb + (x > c ? 0.7 : -0.2) + (edge ? 1.0 : inner ? 0.2 : -0.6) + (y > FL - 118 ? -0.4 : 0)); });
    // pierced trefoil in the gablet
    { const py = FL - 118 - (gh > 34 ? 8 : 0) - (big ? 12 : 0), kd = i % 3; if (kd === 0) for (const [dx, dy] of [[0, -4], [-4, 1], [4, 1]]) T.ellipse(c + dx, py + dy, 2.6, 2.6, (x, y) => at(Wd, 0.6)); else if (kd === 1) { for (const [dx, dy] of [[0, -4], [0, 4], [-4, 0], [4, 0]]) T.ellipse(c + dx, py + dy, 2.2, 2.2, (x, y) => at(Wd, 0.6)); } else for (let j = -8; j < 5; j++) T.rect(c - 1, py + j, 3 - (j < -5 ? 2 : 0), 1, at(Wd, 0.6)); }
    // crockets down both slopes
    for (let s = -1; s <= 1; s += 2) for (let q = 1; q < 4; q++) { const t = q / 4, hx = Math.round(c + s * ((w >> 1) - 2) * t * 0.9), hy = Math.round(FL - 111 - (FL - 110 - apex) * (1 - t) * 0.82 + (big ? 0 : 0)); T.px(hx + s, hy - 1, at(Wd, 4.2 + (s > 0 ? 0.6 : -0.4))); T.px(hx + s, hy, at(Wd, 3.4)); }
    if (i % 4 === 2) { T.rect(c - 1, apex - 1, 3, 3, at(Wd, 2)); } else if (i % 2) T.ellipse(c, apex - 3, 2.5, 2.5, (x, y, u, v) => at(Gd, 3 + (u - v > 0.3 ? 1 : 0))); else fleur(T, c, apex - 5, Gd, 3); });
  // posts and arms between the stalls, pinnacles on the posts
  for (let i = 0; i < ws.length; i++) { const px = edges[i]; for (let y = FL - 112; y < FL; y++) { T.px(px - 1, y, at(Wd, 2.2)); T.px(px, y, at(Wd, 3.6)); T.px(px + 1, y, at(Wd, 4.2)); T.px(px + 2, y, at(Wd, 2.6)); }
    T.rect(px - 3, FL - 50, 8, 4, at(Wd, 3.4)); T.rect(px - 3, FL - 50, 8, 1, at(Wd, 5)); T.rect(px - 2, FL - 46, 6, 1, at(Wd, 1.4));
    const ph = (i % 3 === 1 ? 44 : 34); pinnacle(T, px + 1, FL - 108, ph, 5, Wd, 3.8); }
  // ravens on two pinnacles, a sconce with candles on the wall above
  raven(T, 41 * 2 + 2, FL - 108 - 34 - 3, 2, 1); raven(T, 41 * 7 + 70, FL - 108 - 44 - 4, 2, -1);
  for (const sx of [84, 300]) { T.rect(sx - 1, 70, 3, 12, at(Ir, 3)); for (let i = -9; i <= 9; i++) T.px(sx + i, 80, at(Ir, 2.6 + (i > 0 ? 1 : 0))); for (const cx of [sx - 8, sx + 8]) { T.rect(cx - 1, 74, 3, 6, at(Wx, 1.8)); T.px(cx, 72, at(Fl, 3.2)); T.px(cx, 73, at(Fl, 2.2)); } pool(T, sx, 78, 24, 18, 3, { dither: 0.6 }); }
  plinth(T, FL, H, Wd, 3.2); return T; }

// ---------------------------------------------------------------- 4
const robes = [[CP, 2.4], [E.glass, 2.6], [Vd, 1.6], [GV, 2.6], [CP, 3.2], [E.glass, 1.8]];
function panelFig(T, cx, y0, h, k, o = {}) { const [R, b] = robes[k % robes.length], hy = y0 + Math.round(h * 0.24), sy = hy + 6, foot = y0 + h;
  T.ellipse(cx, hy, 7, 7, (x, y, u, v) => at(Gd, 2.2 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : -0.4))); T.ellipse(cx, hy, 5, 5, (x, y) => at(E.deep, 2));
  T.ellipse(cx, hy + 0.5, 3.6, 4.4, (x, y, u, v) => at(Wx, 1.4 + (u > 0.2 ? 0.7 : u < -0.3 ? -0.5 : 0) + (v > 0.6 ? -0.4 : 0))); T.rect(cx - 1, hy + 3, 3, 2, at(Wx, 0.6));
  T.px(cx - 1, hy - 1, at(E.iron, 1)); T.px(cx + 1, hy - 1, at(E.iron, 1)); T.px(cx, hy + 1, at(Wx, 0.2)); T.px(cx - 1, hy + 2, at(E.carpet, 3)); T.px(cx + 1, hy + 2, at(E.carpet, 3)); T.rect(cx - 3, hy - 3, 7, 1, at(o.hair || E.bark, 2.4));
  T.poly([[cx - 4, sy], [cx + 4, sy], [cx + 10, sy + 6], [cx + 11, foot], [cx - 11, foot], [cx - 10, sy + 6]], (x, y) => { const q = ((x - cx + 40) % 6); return at(R, b + (q < 1.4 ? -1 : q > 4.2 ? 0.8 : 0) - (y > foot - 3 ? 0.6 : 0)); });
  T.poly([[cx - 4, sy + 1], [cx - 11, sy + 8], [cx - 12, foot - 8], [cx - 7, foot - 10]], (x, y) => at(k % 2 ? Gd : E.glass, k % 2 ? 1.8 : 1.6 + (x > cx - 9 ? 0.6 : 0)));
  T.rect(cx + 4, sy + 10, 4, 3, at(Wx, 1.6)); T.rect(cx + 5, sy + 8, 2, 4, at(k % 3 ? Gd : Wx, 3)); }
export function roodScreen() { const H = 240, T = new Tx(H), FL = 216; ashlar(T, 0, 0, W, FL, E.deep, 2.4, { seed: 41, ws: [24, 32] });
  // the chancel beyond: a dark nave of shafts, a far east glass, candle glow
  const S = new Tx(H); ashlar(S, 0, 40, W, FL, E.deep, 1.4, { seed: 43, ws: [16, 24] });
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k; lancetGlass(S, cx, 120, 12, 160, { paint: glassPaint(k % 2 ? 'saint' : 'medal', k), seed: k, dim: -1.5 }); ring(S, 'lancet', cx, 120, 12, 3, 160, E.deep, 3.4, { n: 4 }); T.rect(cx - 1, 10, 1, 1, at(Ir, 2)); }
  for (let y = 40; y < FL; y++) for (let x = 0; x < W; x++) T.px(x, y, S.get(x, y));
  // loft front at the top, cresting above
  for (let y = 40; y < 76; y++) for (let x = 0; x < W; x++) { const rel = y - 40; T.px(x, y, at(Wd, rel < 2 ? 4.4 : rel > 32 ? 1.2 : rel > 29 ? 2 : 2.8 + (x % 32 === 0 || x % 32 === 31 ? -0.8 : 0))); }
  for (let k = 0; k < 16; k++) { const cx = 16 + 32 * k, c = [CP, E.glass, Gd, E.glass][k % 4]; for (let j = 0; j < 14; j++) { const hw = Math.round(8 - Math.max(0, j - 7) * 1.1); for (let i = -hw; i <= hw; i++) T.px(cx + i, 52 + j, at(c, (k % 4 === 2 ? 3 : 1.6) + (i > hw * 0.4 ? 0.6 : 0) - (j === 13 ? 0.8 : 0) - (Math.abs(i) === hw ? 0.8 : 0))); } if (k % 4 === 0) T.rect(cx - 1, 55, 3, 6, at(Gd, 3)); else if (k % 4 === 1) T.rect(cx - 5, 58, 11, 1, at(Wx, 1.4)); else if (k % 4 === 2) { T.rect(cx - 1, 54, 3, 10, at(CP, 1.6)); T.rect(cx - 4, 57, 9, 3, at(CP, 1.6)); } else T.px(cx, 58, at(Gd, 3.6)); }
  for (let x = 0; x < W; x++) { for (let j = 0; j < 4; j++) T.px(x, 36 + j, at(Wd, [4.6, 3.6, 2.4, 1.4][j])); const q = x % 8; T.px(x, 34, at(Gd, q < 2 ? 3.4 : q < 4 ? 2.2 : 0)); T.px(x, 35, at(Gd, q < 4 ? 2.4 : 1.2)); if (q < 4) T.px(x, 33, at(Gd, 3 - q * 0.5)); if (q === 1) T.px(x, 32, at(Gd, 3.6)); }
  // vine cornice, then the lights: oak mullions with ogee heads and gilded cusps
  for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) T.px(x, 76 + j, at(Wd, [4.4, 3.4, 3, 2.4, 2.8, 2.2, 1.6, 0.8][j] + (j >= 2 && j <= 5 && (x % 8) < 2 ? 0.8 : 0)));
  for (let k = 0; k < 8; k++) { const xa = 64 * k, c = xa + 32; for (let y = 84; y < 156; y++) { T.px(xa, y, at(Wd, 3.4)); T.px(xa + 1, y, at(Wd, 4.4)); T.px(xa + 2, y, at(Wd, 2.6)); T.px(xa - 1, y, at(Wd, 1.8)); }
    for (const s of [-1, 1]) { const lc = c + s * 14, O = ogee(lc, 122, 12, 30); fillP(T, (x, y) => !O(x, y) && x > lc - 13 && x < lc + 13 && y < 156, lc - 13, 84, lc + 14, 156, (x, y) => { const edge = O(x - 1, y) || O(x + 1, y) || O(x, y + 1); return at(Wd, edge ? 4.2 + (x > lc ? 0.6 : 0) : 2.6 + (x > lc ? 0.5 : -0.4)); });
      for (const dx of [-4, 4]) T.px(lc + dx, 96, at(Gd, 3.4)); T.px(lc, 91, at(Gd, 3.6)); T.px(lc, 92, at(Gd, 2.6)); }
    if (k % 3 === 1) for (let j = 0; j < 3; j++) T.px(c + (j - 1) * 14, 150, at(E.flame, 2)); }
  for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) T.px(x, 154 + j, at(Wd, [4.6, 3.6, 3, 2.4, 1.8, 1.0][j]));
  // the painted dado: a saint in each panel
  for (let y = 160; y < FL; y++) for (let x = 0; x < W; x++) { const kk = Math.floor(x * 12 / W), q = x - Math.round(kk * W / 12), hv = hash(kk, 7, 4); T.px(x, y, q < 2 ? at(Wd, 3.8) : q === 2 ? at(Wd, 1.2) : at(hv > 0.5 ? E.glass : CP, 0.6 + (y === 160 ? 0.4 : 0))); }
  for (let k = 0; k < 12; k++) { const cx = Math.round(W * (k + 0.5) / 12); panelFig(T, cx, 164, 48, k, { hair: k % 3 ? E.bark : E.wood }); }
  plinth(T, FL, H, Wd, 3.0); return T; }

// ---------------------------------------------------------------- 5
export function chantryBays() { const H = 224, T = new Tx(H), FL = 208; ashlar(T, 0, 0, W, FL, St, 3.2, { seed: 51, ws: [24, 32, 16] });
  const frontal = [[CP, 2.4, Gd], [E.glass, 2.2, Wx], [Wx, 1.6, CP], [E.iron, 1.2, Wx]], heads = ['lancet', 'round', 'ogee', 'flat'];
  for (let k = 0; k < 4; k++) { const cx = 64 + 128 * k, hw = 46, kind = heads[k], ys = 112, top = kind === 'lancet' ? ys - Math.sqrt(3) * hw : kind === 'round' ? ys - hw : kind === 'ogee' ? ys - 42 : ys - 4;
    const P = kind === 'lancet' ? lancet(cx, ys, hw) : kind === 'round' ? roundArch(cx, ys, hw) : kind === 'ogee' ? ogee(cx, ys, hw, 42) : rectP(cx - hw, ys - 6, cx + hw, FL + 5);
    // the chapel inside: a darker wall, a window with glass over the altar, a piscina niche
    const I = new Tx(H); ashlar(I, cx - hw - 2, 30, cx + hw + 2, FL, E.deep, 1.8, { seed: k, ws: [16, 24] }); paste(T, I, P, cx - hw - 1, 30, cx + hw + 1, FL);
    const wy = kind === 'flat' ? 64 : 80; lancetGlass(T, cx, wy + 30, 9, wy + 48, { paint: glassPaint(['saint', 'lilies', 'medal', 'bands'][k], k), seed: k + 4, dim: -1.1 }); ring(T, 'lancet', cx, wy + 30, 9, 3, wy + 48, E.stone, 3.6, { n: 4 });
    // the altar: slab on a stone base, hung frontal with an orphrey and fringe, two candlesticks, a cross
    const [fR, fb, orph] = frontal[k], ax = cx - 20, ay = FL - 38;
    T.rect(ax - 3, ay, 46, 3, at(Mb, 5)); T.rect(ax - 3, ay + 3, 46, 1, at(Mb, 2.6)); for (let y = ay + 4; y < FL - 2; y++) for (let x = ax; x < ax + 40; x++) { const q = (x - ax) % 6; T.px(x, y, at(fR, fb + (q < 1.4 ? -1 : q > 4 ? 0.7 : 0) - (y > FL - 5 ? 0.6 : 0))); }
    for (let x = ax; x < ax + 40; x++) { T.px(x, ay + 4, at(orph === Gd ? Gd : orph, 2.6)); T.px(x, FL - 3, at(Gd, 2 + (x % 3 === 0 ? 0.8 : 0))); }
    if (k !== 3) for (let y = ay + 8; y < FL - 6; y++) { T.px(cx - 1, y, at(orph, 2.8)); T.px(cx, y, at(orph, 3.4)); T.px(cx + 1, y, at(orph, 2.4)); } else for (let x = ax + 4; x < ax + 36; x += 8) for (let j = 0; j < 4; j++) T.px(x, ay + 8 + j * 3, at(Wx, 1.4));
    for (const dx of [-14, 14]) { T.rect(cx + dx - 1, ay - 12, 3, 12, at(Gd, 2.6)); T.rect(cx + dx - 3, ay - 2, 7, 2, at(Gd, 3)); T.rect(cx + dx - 1, ay - 17, 3, 5, at(Wx, 1.8)); T.px(cx + dx, ay - 19, at(Fl, 3.2)); T.px(cx + dx, ay - 18, at(Fl, 2.2)); }
    T.rect(cx - 1, ay - 20, 3, 20, at(Gd, 2.8)); T.rect(cx - 5, ay - 16, 11, 3, at(Gd, 2.8)); T.rect(cx - 1, ay - 20, 1, 20, at(Gd, 1.8)); T.rect(cx - 1, ay - 16, 3, 1, at(Gd, 4));
    // piscina on the right wall: a small ogee niche with a drain bowl
    const pc = cx + 33, PN = ogee(pc, 140, 6, 12); fillP(T, PN, pc - 6, 126, pc + 7, 152, (x, y) => at(E.deep, !PN(x - 1, y) || !PN(x, y - 1) ? 0.6 : 1.2)); T.rect(pc - 5, 150, 11, 3, at(Mb, 4.4)); T.rect(pc - 3, 153, 7, 3, at(Mb, 3.2));
    // pool of light on the floor from the lamp hung in front by a bracket
    if (kind === 'lancet' || kind === 'round') ring(T, kind, cx, ys, hw, 7, FL, Mb, 4.3, { seed: k, n: 8 });
    if (kind === 'flat') { for (let y = ys - 6 - 8; y < ys - 6; y++) for (let x = cx - hw - 6; x < cx + hw + 6; x++) T.px(x, y, at(Mb, y === ys - 14 ? 5.4 : y === ys - 7 ? 2.4 : 4 + (x % 24 === 0 ? -0.8 : 0))); for (const s of [-1, 1]) for (let y = ys - 6; y < FL; y++) for (let i = 0; i < 6; i++) T.px(cx + s * hw + (s > 0 ? i : -i - 1), y, at(Mb, 4 + (s > 0 ? (i > 3 ? 1 : 0) : -0.8 - (i > 3 ? 0.6 : 0)))); }
    if (kind === 'ogee') { const O2 = ogee(cx, ys, hw + 7, 49); fillP(T, (x, y) => O2(x, y) && !P(x, y) && y < ys, cx - hw - 8, ys - 52, cx + hw + 8, ys, (x, y) => at(Mb, 4.1 + (x > cx ? 0.5 : -0.2) + (!O2(x, y - 1) ? 1 : 0))); fleur(T, cx, ys - 55, Gd, 3); for (const s of [-1, 1]) for (let y = ys; y < FL; y++) for (let i = 0; i < 7; i++) T.px(cx + s * hw + (s > 0 ? i : -i - 1), y, at(Mb, 4.2 + (s > 0 ? (i > 4 ? 0.9 : 0) : -0.6 - (i > 4 ? 0.6 : 0)))); }
  }
  for (let k = 0; k < 4; k++) { const px = k * 128; shaft(T, px, 40, FL, 8, Mb, 4.2, { cap: 8, base: 8 }); }
  plinth(T, FL, H, St, 4.6, { slab: 32 }); return T; }

// ---------------------------------------------------------------- 6
const FLEUR_OLD = ['....g....', '...ggg...', '..gggg...', '..ggggg..', 'g.ggggg.g', 'gg.ggg.gg', 'ggg.g.ggg', 'gggggggg.', '.ggggggg.', '...ggg...', '..ggggg..', '...ggg...'];
const FLEUR = ['.....g.....', '....ggg....', '...ggggg...', '...ggggg...', '.gg.ggg.gg.', 'ggg.ggg.ggg', 'ggggggggggg', '.ggggggggg.', '...ggggg...', '....ggg....', '...ggggg...', '..ggg.ggg..'];
export function lilyDiaper() { const H = 208, T = new Tx(H), FL = 176, stone = new Tx(H); ashlar(stone, 0, 0, W, FL, St, 3.0, { seed: 61, ws: [16, 24, 32] });
  const flake = (x, y) => { const a = x * Math.PI * 2 / W; return Math.sin(a * 3 + y * 0.05 + 1) + Math.sin(a * 5 - y * 0.04 + 2) + 0.5 * Math.sin(a * 9 + y * 0.09 + 4) > 1.55; };
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) { let c = at(Pl, 3.0 + (hash(x >> 4, y >> 4, 2) > 0.8 ? 0.4 : 0) + (x % 64 < 2 ? -0.4 : 0)); T.px(x, y, c); }
  // the diaper: gold lilies on a lattice, 16 wide, 20 tall, every other row offset
  for (let r = 0; r * 20 < FL + 20; r++) for (let q = 0; q < 33; q++) { const x = q * 16 + (r & 1 ? 8 : 0) - 5, y = r * 20 + 4; const gone = hash(q, r, 9) > 0.9 || flake(x + 4, y + 6); if (gone) continue;
    FLEUR.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'g') T.px(x + i, y + j, at(Gd, 2.0 + (i > 6 ? 0.9 : i < 4 ? -0.3 : 0.3) + (j < 3 ? 0.5 : 0) - (j > 9 ? 0.5 : 0))); }); }
  // flaked patches show the stone, with a ragged lit rim
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) if (flake(x, y)) { const edge = !flake(x - 1, y) || !flake(x, y + 1); T.px(x, y, edge ? at(Pl, 1.6) : stone.get(x, y)); }
  // frieze: bells and lilies, dado of painted drapery, pilasters
  for (let y = 12; y < 30; y++) for (let x = 0; x < W; x++) T.px(x, y, at(CP, y === 12 || y === 29 ? 0.8 : 1.4 + (y < 14 ? 0.4 : 0)));
  for (let x = 0; x < W; x++) { T.px(x, 11, at(Gd, 2.6)); T.px(x, 30, at(Gd, 1.8)); }
  for (let k = 0; k < 26; k++) { const x = 10 + k * 19.7 | 0; if (k % 2) { for (let j = 0; j < 8; j++) { const hw = j < 2 ? 2 : j < 6 ? 3 : 4; for (let i = -hw; i <= hw; i++) T.px(x + i, 15 + j, at(Gd, 2 + (i > 0 ? 0.9 : -0.2) - (j > 6 ? 0.5 : 0))); } T.px(x, 23, at(Gd, 1)); T.px(x, 14, at(Gd, 3)); } else FLEUR.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'g' && j < 11) T.px(x - 4 + i, 15 + j - 0, at(Wx, 1.4 + (i > 5 ? 0.8 : 0))); }); }
  for (let y = FL - 52; y < FL; y++) for (let x = 0; x < W; x++) { const j = y - (FL - 52), q = x % 14, fold = q < 2 ? -1.2 : q < 5 ? 0 : q < 10 ? 0.6 : 1.4, sag = Math.round(Math.sin((x % 56) / 56 * Math.PI) * 4); if (j < 6 + sag) { T.px(x, y, at(Gd, j < 1 ? 2.8 : 1.4)); continue; } T.px(x, y, at(CP, 1.2 + fold * 0.6 + (j > 46 ? -0.4 : 0))); }
  for (let k = 0; k < 4; k++) { const px = 64 + k * 128; for (let y = 0; y < FL; y++) for (let i = 0; i < 10; i++) T.px(px - 5 + i, y, at(Mb, 4 + (i < 2 ? -1.2 : i > 7 ? 1.2 : i > 4 ? 0.6 : 0))); leafCap(T, px, 31, 13, 7, Mb, 4.4, k); for (let i = -7; i <= 7; i++) T.px(px + i, FL - 8, at(Mb, 5)); T.rect(px - 7, FL - 7, 15, 7, at(Mb, 3.4)); T.rect(px - 7, FL - 7, 15, 1, at(Mb, 5)); }
  plinth(T, FL, H, St, 4.2, { slab: 32 }); for (let y = FL + 8; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 2.4 + (hash(x >> 4, y >> 3, 5) > 0.8 ? 0.6 : 0) + (y % 8 === 0 ? -0.8 : 0)));
  return T; }
