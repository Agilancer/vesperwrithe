// The Long Library: parallax roster (36 strips, 512 px wide, seamless). Parts: a (1-6) b (7-12) c (13-18) d (19-24) opaque back walls; e, f silhouettes.
// OPAQUE (24)
//  1 bay_ranks         oak bookcase bays floor to frieze, brass shelf-mark plaques, a pilaster between bays
//  2 gallery_tiers     two storeys of cases, a gallery floor on oak posts and corbels, a turned balustrade, a ladder through
//  3 rolling_ladders   cases to the cornice, a brass rail along the top, three rolling ladders hung from it
//  4 brick_alcoves     warm brick wall, round-arched deep alcoves each shelved, a bust and a lamp on brackets
//  5 pigeonholes       oak cubbies of rolled scrolls seen end-on, tied packets of papers, empty holes, brass tags
//  6 card_wall         catalogue cabinets of drawers with brass pulls and label cards, some pulled out
//  7 map_wall          dark panelling hung with maps on rods, between shelf stiles; a map chest below
//  8 leather_panels    tooled leather panels in oak frames, gilt borders, a dummy-spine frieze
//  9 carrels           reading carrels (desk, partition, green lamp, chair) before shelves
// 10 clerestory        a high band of lancets over the shelves, moonlight lying on the books below
// 11 skylight_coffers  coffered oak ceiling with iron-and-glass skylights over the top of the shelves, a hung lamp
// 12 globe_hall        three great globes of unlike size on oak stands before a map wall
// 13 heaped_archive    shelves overflowing: floor piles, crates, tied bundles, a stooped trolley
// 14 spiral_stairs     iron spiral stairs (16 px risers) climbing past the cases to a gallery
// 15 lamp_tables       long reading tables with a row of green lamps and open books, shelves behind
// 16 celestial_wall    a painted star-chart wall in bands with zodiac discs over low shelves
// 17 type_cases        printer's type cases (compartmented drawers) and a line of pulled sheets drying
// 18 bindery           bookbinder's wall: hides, boards, tools on pegs, a sewing frame, a nipping press
// 19 iron_tiers        cast-iron stacks of three storeys with glass-block floors and ladders between
// 20 record_vault      brick vault bays of tied bundles and labelled boxes on stone shelves
// 21 window_seats      tall windows with seats and drawn velvet curtains between cases
// 22 nave_arcade       round arcade of oak piers; aisles of shelves recede beyond; a rood-like clock
// 23 portrait_row      framed librarians and busts on corbels over low shelving
// 24 chained_press     medieval presses: books chained to rods, slope desks, benches
// SILHOUETTES (12, alpha above)
// 25 sil_ranks         far case tops of unlike height, books leaning, ladders against them
// 26 sil_gallery       far gallery rail with hung lamps, a stair, posts
// 27 sil_chandeliers   great hoop chandeliers on chains from a beam
// 28 sil_domes         far reading-room domes with ribs and lanterns
// 29 sil_globes        globes, armillaries, an orrery and telescopes on stands
// 30 sil_bridges       arched footbridges between gallery blocks with lamps
// 31 sil_heaps         leaning towers of books and heaps with a ladder
// 32 sil_lecterns      rows of lecterns, busts and a clock case
// 33 sil_spirals       far spiral stairs and iron stack towers
// 34 sil_ribs          pointed arch ribs and roof trusses of the aisles
// 35 sil_ladderways    tall ladders on rails and a wheeled step
// 36 sil_press         a far printing press, rolled maps, a bell on a bracket
import { Tx, W, at, hash, cl, E, lit, pool, shade, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, mod, bookcase, shelfRow, book, ladder, rail, lampG, hangLamp, girder, skirting, panels, fillBox } from './_parallax_kit.mjs';
import * as K from './_parallax_kit.mjs';

// a flat oak stile (pilaster) between cases, with a capital and a base
function stile(T, cx, y0, y1, w = 8, b = 3.2) { const x0 = cx - (w >> 1);
  for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) { const u = i / (w - 1); T.px(x0 + i, y, at(Wd, b + (u < 0.15 ? -1.2 : u < 0.5 ? -0.2 : u > 0.82 ? 1.2 : 0.5) + ((i === 2 || i === w - 3) && (y - y0) % 40 > 6 && y < y1 - 10 ? -0.5 : 0))); }
  for (const [ya, hh, g] of [[y0, 2, 1], [y0 + 2, 3, 0], [y1 - 4, 2, 0], [y1 - 2, 2, 1]]) for (let j = 0; j < hh; j++) for (let i = -g; i < w + g; i++) T.px(x0 + i, ya + j, at(Wd, b + 0.4 + (j === 0 ? 1 : 0) + (i > w / 2 ? 0.6 : -0.4))); }
// a brass plaque with a mark (dashes) cut in it
function plaque(T, cx, y, w = 14, h = 6, sd = 1) { const x0 = cx - (w >> 1);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x0 + i, y + j, at(Bz, j === 0 ? 4.6 : j === h - 1 ? 1.8 : i === 0 ? 2.2 : i === w - 1 ? 4 : 3));
  const n = 2 + Math.floor(hash(sd, 1, 4) * 3); for (let k = 0; k < n; k++) { const gx = x0 + 3 + k * 3 - Math.floor(n / 2) * 1; if (gx < x0 + w - 3) { T.rect(gx, y + 2, 1, h - 4, at(Bz, 0.8)); if (hash(sd, k, 5) > 0.5) T.px(gx + 1, y + 2, at(Bz, 0.8)); } } }

export function bayRanks() { const H = 224, T = new Tx(H);
  fillBox(T, 0, 0, W, H, () => at(Wd, 0.8));
  for (let k = 0; k < 8; k++) { const x0 = k * 64 + 4; bookcase(T, x0, 26, x0 + 56, 216, { seed: 11 + k * 5, up: 3 }); }
  for (let k = 0; k < 8; k++) stile(T, k * 64 + 1, 22, 218, 8, 3.2);
  // the frieze above: a deep oak entablature with a plaque over each bay and a dentil course
  for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) { const j = y; let t = j < 3 ? 2.2 + (j === 0 ? 1 : 0) : j < 6 ? 3.4 : j < 17 ? 2.6 + (((x >> 4) + (j >> 3)) % 5 === 0 ? -0.4 : 0) : j === 17 ? 4 : j < 20 ? 3 : 1.6; if (j >= 6 && j < 17 && x % 64 === 4) t = 1.6; T.px(x, y, at(Wd, t)); }
  for (let k = 0; k < 8; k++) plaque(T, k * 64 + 32, 9, 16, 6, k);
  for (let x = 0; x < W; x += 4) T.rect(x, 18, 2, 3, at(Wd, 2)); skirting(T, 216, 8);
  for (const [cx, d] of [[96, 34], [250, 48], [418, 40]]) { hangLamp(T, cx, 22, 22 + d, { r: 5 }); pool(T, cx, 22 + d + 14, 36, 34, 3); }
  return T; }

export function galleryTiers() { const H = 256, T = new Tx(H);
  fillBox(T, 0, 0, W, H, () => at(Wd, 0.7));
  for (let k = 0; k < 4; k++) { const x0 = k * 128 + 8; bookcase(T, x0, 6, x0 + 112, 126, { seed: 40 + k, up: 3, top: 4, plinth: 3 }); bookcase(T, x0, 134, x0 + 112, 248, { seed: 60 + k, up: 3, top: 3 }); }
  // the gallery floor: a deep oak beam, floorboards seen end-on, a lit nosing
  for (let j = 0; j < 12; j++) for (let x = 0; x < W; x++) T.px(x, 124 + j, at(Wd, j === 0 ? 4.6 : j === 1 ? 4 : j < 4 ? 2.4 : j < 10 ? 2.8 + (((x >> 4) % 3) === 0 ? -0.4 : 0) : j === 10 ? 4 : 1.2));
  // a turned balustrade along the gallery, open between the balusters so the cases show
  for (let x = 0; x < W; x += 6) { for (let j = 0; j < 30; j++) { const hw = [1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1][j]; for (let i = -hw; i <= hw; i++) T.px(x + 3 + i, 94 + j, at(Wd, 3.2 + (i > 0 ? 1.1 : i < 0 ? -0.9 : 0.2))); } }
  for (let j = 0; j < 5; j++) for (let x = 0; x < W; x++) T.px(x, 90 + j, at(Wd, [4.8, 4, 3, 2.2, 1.2][j]));
  // oak posts carry the gallery from floor to the vault, with corbels under the beam
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 2; for (let y = 0; y < H - 8; y++) for (let i = -4; i < 5; i++) { if (y > 88 && y < 136 && false) continue; T.px(cx + i, y, at(Wd, 3.2 + (i < -2 ? -1.2 : i > 2 ? 1.3 : i > 0 ? 0.5 : -0.2))); }
    for (let j = 0; j < 16; j++) for (let i = 4; i < 4 + 14 - j; i++) T.px(cx + i, 136 + j, at(Wd, 2.6 + (j === 0 ? 1 : 0) - (i === 4 + 13 - j ? 0.6 : 0))); for (let j = 0; j < 16; j++) for (let i = 4; i < 4 + 14 - j; i++) T.px(cx - i - 1, 136 + j, at(Wd, 2.2 + (j === 0 ? 1 : 0))); }
  ladder(T, 222, 250, 112, 6, { hooks: false });
  // a lamp bracket on the post and the gallery's own light
  for (const cx of [130, 386]) { for (let i = 0; i < 12; i++) T.px(cx + 4 + i, 150, at(Bz, 3)); hangLamp(T, cx + 16, 150, 154, { r: 5 }); pool(T, cx + 16, 166, 30, 22, 2); }
  skirting(T, 248, 8); return T; }

export function rollingLadders() { const H = 224, T = new Tx(H);
  fillBox(T, 0, 0, W, H, () => at(Wd, 0.8));
  for (let k = 0; k < 4; k++) { const x0 = k * 128 + 3; bookcase(T, x0, 14, x0 + 122, 216, { seed: 90 + k * 7, up: 4, top: 4, pitch: 16 }); }
  rail(T, 0, W, 40, 64);
  // three ladders hung from the rail: unlike widths and leans; hooks on the rail, a wheel at the foot
  for (const [x, dx, w] of [[70, 6, 12], [226, -4, 14], [390, 8, 12]]) { ladder(T, x, 214, 172, dx, { w, wheels: true }); T.rect(x + (dx > 0 ? dx : 0) - 1, 38, 4, 3, at(Bz, 3)); T.rect(x + (dx > 0 ? dx : 0) + w - 1, 38, 4, 3, at(Bz, 3)); }
  for (let y = 0; y < 14; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 2 ? 4 : y < 8 ? 3 : y < 11 ? 2.6 : 1.4 - (y > 12 ? 0.6 : 0)));
  for (let k = 0; k < 4; k++) for (let y = 0; y < H - 8; y++) for (let i = 0; i < 4; i++) T.px(k * 128 - 1 + i, y, at(Wd, y < 14 ? 3 : 3 + (i === 0 ? -1.4 : i === 3 ? 1 : 0)));
  skirting(T, 216, 8); return T; }

export function brickAlcoves() { const H = 224, T = new Tx(H);
  K.bricks(T, 0, 0, W, H, Hl, 2.8, { bw: 16, bh: 8, seed: 5 });
  // brick courses of 8 px with a lit top edge: bricks 16 x 8 in running bond (the wall's own course)
  const alc = (cx, sd) => { const hw = 28, ys = 74, yb = 200, S = new Tx(H); fillBox(S, cx - hw, 40, cx + hw, yb, () => at(E.earth, 0.6));
    bookcase(S, cx - hw, 40, cx + hw, yb, { seed: sd, up: 2, top: 2, plinth: 4, dim: 0.6 });
    K.paste(T, S, K.roundArch(cx, ys, hw), cx - hw, 30, cx + hw, yb);
    K.ring(T, 'round', cx, ys, hw, 9, yb, Hl, 3.6, { seed: sd });
    // the sill and a bust on a bracket beside the alcove's springing
    for (let j = 0; j < 4; j++) for (let x = cx - hw - 6; x < cx + hw + 6; x++) T.px(x, yb + j, at(Hl, [5, 4, 2.6, 1.6][j])); };
  for (let k = 0; k < 4; k++) alc(k * 128 + 40, 30 + k * 3);
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 104; // between alcoves: a bracket lamp with a green shade, on the brick, 92 px above the floor
    for (let i = 0; i < 10; i++) T.px(cx + i, 128, at(Bz, 3)); T.rect(cx + 9, 128, 2, 6, at(Bz, 2.6)); lampG(T, cx + 14, 125, { s: 0.7 }); pool(T, cx + 12, 128, 26, 24, 2, { under: true }); }
  K.cornice(T, 0, Hl, 3.6); skirting(T, 208, 16, 2.4); return T; }

export function pigeonholes() { const H = 192, T = new Tx(H);
  fillBox(T, 0, 0, W, H, () => at(Wd, 0.6));
  const cw = 16, ch = 14, oy = 8, rows = 12, cols = 32, Wxr = K.E.wax;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x0 = c * cw, y0 = oy + r * ch, hv = hash(c, r, 33), kind = hv < 0.12 ? 0 : hv < 0.55 ? 1 : hv < 0.75 ? 2 : hv < 0.9 ? 3 : 4;
    for (let y = y0 + 2; y < y0 + ch - 1; y++) for (let x = x0 + 2; x < x0 + cw - 1; x++) T.px(x, y, at(Wd, 0.1 + (y < y0 + 4 ? -0.5 : 0)));
    const base = y0 + ch - 2;
    if (kind === 1) { const n = 1 + Math.floor(hash(c, r, 34) * 3), tie = hash(c, r, 38) > 0.55;
      for (let q = 0; q < n; q++) { const cx = x0 + (n === 1 ? 8 : n === 2 ? 6 + q * 5 : 5 + q * 4), cy = base - 3 - (n === 3 && q === 1 ? 4 : 0), rr = n === 1 ? 4 : 2.6;
        T.ellipse(cx, cy, rr, rr, (x, y, u, v) => { const s2 = u * 0.5 - v * 0.6, d = Math.hypot(u, v); return at(Wxr, (d < 0.4 ? 0 : 0.7) + (s2 > 0.25 ? 0.8 : s2 < -0.3 ? -0.5 : 0)); }); if (n === 1) { T.px(cx, cy, at(Wd, 0.6)); T.px(cx + 1, cy - 1, at(Wxr, 0)); }
        if (tie && q === 0) T.rect(cx - 2, cy + 1, 4, 1, at(E.carpet, 2.3)); } }
    if (kind === 2) { for (let q = 0; q < 2; q++) { const bw = 11 + q; for (let j = 0; j < 3; j++) for (let i = 0; i < bw; i++) T.px(x0 + 3 + i + q, base - 3 - q * 3 + j, at(Wxr, j === 0 ? 1.1 : j === 2 ? 0 : 0.6)); T.px(x0 + 3 + bw + q, base - 3 - q * 3 + 1, at(Wd, 0.8)); }
      T.rect(x0 + 8, base - 7, 1, 8, at(E.carpet, 2.3)); }
    if (kind === 3) for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) T.px(x0 + 3 + i + (j > 3 ? 6 : 0), base - 7 + j, at(Wd, 2 + (j === 0 ? 1 : 0) + (i === 3 ? 0.8 : 0) - (i === 0 ? 0.6 : 0)));
    if (kind === 3) T.rect(x0 + 9, base - 3, 5, 3, at(Wd, 2.4));
    if (kind === 4) T.rect(x0 + 5, base - 1, 7, 1, at(Wxr, 0)); }
  for (let r = 0; r <= rows; r++) for (let x = 0; x < W; x++) { const y = oy + r * ch; T.px(x, y, at(Wd, 4)); T.px(x, y + 1, at(Wd, 2.4)); }
  for (let c = 0; c < cols; c++) for (let y = oy; y < oy + rows * ch; y++) { T.px(c * cw, y, at(Wd, 2.2)); T.px(c * cw + 1, y, at(Wd, 3.4)); }
  for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 2) { T.rect(c * cw + 5, oy + r * ch + ch - 1, 6, 1, at(Bz, 2.4)); }
  for (let y = 0; y < 8; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y < 2 ? 4 : y < 6 ? 3 : 1.8));
  for (let y = oy + rows * ch + 2; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y === oy + rows * ch + 2 ? 4 : y < H - 4 ? 2.4 : 1.4));
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64; hangLamp(T, cx, 8, 22, { r: 5 }); pool(T, cx, 44, 34, 30, 2); }
  K.dusk(T, 1); return T; }

export function cardWall() { const H = 192, T = new Tx(H);
  panels(T, 0, 0, W, H, 1.8, 32);
  const units = [[4, 4, 14], [78, 3, 12], [128, 5, 15], [212, 4, 11], [284, 3, 15], [334, 4, 13], [406, 5, 12], [484, 2, 10]];
  const dw = 14, dh = 10;
  units.forEach(([x0, cols, rows], u) => { const w = cols * dw + 6, ytop = 184 - rows * dh - 10;
    for (let y = ytop; y < 184; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, at(Wd, 1.2));
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = x0 + 3 + c * dw, y = ytop + 4 + r * dh, out = hash(c, r + u * 20, 51) > 0.93 ? 2 : 0;
      for (let j = 0; j < dh - 1; j++) for (let i = 0; i < dw - 1; i++) { const e = j === 0 ? 1.4 : i === dw - 2 ? 0.9 : j === dh - 2 ? -1.4 : i === 0 ? -0.8 : 0; T.px(x + i, y + j + out, at(Wd, 2.6 + e + (hash(c, r, 53 + u) < 0.2 ? -0.4 : 0))); }
      if (out) for (let i = 0; i < dw - 1; i++) { T.px(x + i, y + dh - 1 + out, at(Wd, 0.2)); T.px(x + i, y + out - 1, at(Wd, 0.6)); }
      T.rect(x + 3, y + 5 + out, 7, 1, at(Bz, 3)); T.px(x + 3, y + 5 + out, at(Bz, 2)); T.px(x + 9, y + 5 + out, at(Bz, 4.2));
      T.rect(x + 3, y + 2 + out, 7, 2, at(Wx, hash(c, r, 54 + u) > 0.5 ? 0.9 : 0.4)); T.px(x + 4, y + 3 + out, at(Wd, 0.6)); T.px(x + 7, y + 3 + out, at(Wd, 0.6)); }
    for (let j = 0; j < 5; j++) for (let x = x0 - 2; x < x0 + w + 2; x++) T.px(x, ytop - 5 + j, at(Wd, [4.4, 3.6, 2.6, 2, 1.2][j]));
    for (let j = 0; j < 6; j++) for (let x = x0 - 1; x < x0 + w + 1; x++) T.px(x, 178 + j, at(Wd, [3.4, 2.6, 2.2, 1.8, 1.4, 1][j]));
    for (const lx of [x0 - 1, x0 + w - 3]) for (let y = ytop; y < 184; y++) for (let i = 0; i < 3; i++) T.px(lx + i, y, at(Wd, 2.6 + (i === 0 ? -1 : i === 2 ? 1 : 0))); });
  // over the low units, wall lamps on brass arms; a pool of light on the drawers below
  for (const cx of [70, 202, 330, 476]) { for (let i = 0; i < 9; i++) T.px(cx + i, 40, at(Bz, 3)); T.rect(cx + 8, 40, 2, 6, at(Bz, 2.6)); lampG(T, cx + 12, 37, { s: 0.7 }); pool(T, cx + 12, 60, 30, 34, 2, { under: true }); }
  skirting(T, 184, 8); return T; }
