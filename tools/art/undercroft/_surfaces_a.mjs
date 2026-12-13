// The Undercroft's surfaces, part A: walls 1 to 6 (the barrel wall, the cask-head wall, the herringbone vault, wine plaster, saltpetre limestone, soot on limewash).
//
// ROSTER (30 surfaces; each 64 x 64, wraps both ways; the Undercroft's own families: staves and hoops, brick vault, sacking, lees, bottle glass, cooper's oak)
//  extras (_surfaces_e): walls cheese_racks, gnawed_boards, onion_plaits, tasting_slates | ceiling lath_plaster | stair stair_stave (36 in all: 16 walls)
//  walls (12)   barrel_stack 2 casks high, bulging staves, four hoops | cask_heads round cask ends on a baulk, a bell brand | vault_herring right-angle herringbone brick, wine run
//               wine_plaster a burst-cask stain and drips on plaster, a hole to the rubble | saltpetre limestone, tall and short courses, white bloom at the foot of each | soot_limewash whitewash over brick, flaked, a candle plume
//               bottle_ends glass bases in lime between brick courses | root_earth strata with tree roots | ham_boards smoked boards, a rail, hams, sausages, a flitch
//               chalk_boards horizontal oak boards, cooper's chalk tallies | sack_stack grain sacks four high | amphora_rack upright amphorae in a shelved rack
//  floors (8)   wine_flags | rut_earth cart ruts and bedding straw | shavings the cooper's curls | lees_runnel brick-lined runnel with lees | end_grain block paving | edge_brick basketweave brick with cask rings | trap_planks a hatch in the boards | skid_rails cask skids over sand
//  ceilings (5) brick_barrel_vault | groin_rough | joist_hooks | cobweb_timber | underfloor (the boards of the floor above, a trap and its ring)
//  stairs (5)   stair_cellar_stone | stair_ladder_oak (open treads) | stair_brick_wine | stair_cask_runners (oak skids) | stair_sack_runner
import { Img, hash, idx, E, HL, ST, DP, WD, IR, CP, GD, EA, BN, BK, RU, GR, LF, GL, GG, GRd, VG, RG, WX, LE, FB, FC, GM, DT, M, P, Gt, rect, canvas, shift, box, streaks, rv, blob, glyph, poly, line, sd, vein, masonry, planH, wear, pn, ball, stroke } from './_surfaces_kit.mjs';

const D2 = (x, y, a, b) => Math.hypot(x - a, y - b);

export const WALLS_A = [
  // 1. Upright casks two high, in running bond: staves bow with the belly, four iron hoops, a bung and its wine run, a chalk tally, a burnt bell
  { k: 'barrel_stack', title: 'Casks stacked two high, staves and hoops', kind: 'wall', paint() {
    const im = canvas(DP, 1);
    rect(im, 0, 0, 64, 64, (i, j) => (i % 16 === 8 && j % 4 < 3 ? DP[0] : DP[1]));
    const cask = (cx, y0, seed, o = {}) => {
      const hw = (y) => { const t = (y - 15.5) / 16; return 11.6 + 3.6 * (1 - t * t); };
      const hoopsY = [4 + (o.h || 0), 11, 19, 26 - (o.h || 0)];
      for (let y = 0; y < 32; y++) {
        const w = hw(y);
        for (let x = Math.floor(cx - w); x <= Math.ceil(cx + w); x++) {
          const u = (x + 0.5 - cx) / w; if (Math.abs(u) >= 1) continue;
          const st = Math.floor((Math.asin(u) + Math.PI / 2) / (Math.PI / 7)), stp = Math.floor((Math.asin(Math.max(-0.999, (x - 0.5 - cx) / w)) + Math.PI / 2) / (Math.PI / 7));
          const hv = hash(st, seed, 7), sv = hv < 0.22 ? -1 : hv > 0.8 ? 1 : 0;
          let t = 3 + (o.t || 0) + (u > 0.85 ? 0 : u > 0.42 ? 1 : u > -0.2 ? 0 : u > -0.62 ? -1 : -2) + sv;
          if (st !== stp && Math.abs(u) < 0.94) t -= 2;               // the seam between two staves
          if (y < 2) t = y === 0 ? 5 : 4; else if (y === 2) t = 2;      // the chime
          if (y >= 30) t = y === 30 ? 2 : 1;
          let c = idx(WD, t);
          for (const hy of hoopsY) if (y === hy || y === hy + 1) { const ht = 2 + (u > 0.42 ? 1 : 0) + (u < -0.6 ? -1 : 0) + (y === hy ? 1 : -1); c = idx(IR, ht); }
          P(im, x, y0 + y, c);
        }
        P(im, Math.round(cx - w) - 1 + 0, y0 + y, DP[0]);          // dark west flank (shadow between casks)
      }
      if (o.bung) { const bx = cx + 3, by = y0 + 14; rect(im, bx, by, 3, 2, WD[0]); P(im, bx + 1, by, WD[1]); P(im, bx + 2, by + 1, WD[4]); rect(im, bx + 1, by + 2, 2, 8, CP[1]); P(im, bx + 2, by + 3, CP[2]); P(im, bx + 2, by + 4, CP[2]); rect(im, bx + 1, by + 10, 2, 1, CP[2]); P(im, bx + 1, by + 11, CP[1]); }
      if (o.chalk) { const bx = cx - 6, by = y0 + 13; for (let k = 0; k < 3; k++) rect(im, bx + k * 3, by, 1, 4, BN[2]); line(im, bx - 1, by + 7, bx + 2, by + 10, BN[2]); line(im, bx + 2, by + 7, bx - 1, by + 10, BN[2]); rect(im, bx + 5, by + 7, 4, 1, BN[1]); }
      if (o.bell) { const bx = cx - 1, by = y0 + 13; glyph(im, bx, by, '..xx..|.xxxx.|.xxxx.|xxxxxx|xxxxxx|......|..xx..', { x: WD[1] }); }
    };
    cask(16, 0, 1, { bung: 1 }); cask(48, 0, 2, { chalk: 1, h: 1 }); cask(0, 32, 3, { bell: 1, t: 1 }); cask(32, 32, 4, { t: -1 });
    return im;
  } },

  // 2. The ends of casks laid lengthwise in a rack: iron chime hoop, four head boards, a baulk under each rank; a tap, a chalk mark, a burnt bell, a stain
  { k: 'cask_heads', title: 'Cask ends on a baulk, tap and brand', kind: 'wall', paint() {
    const im = canvas(DP, 0);
    for (const by of [31, 63]) rect(im, 0, by, 64, 3, (i, j) => idx(WD, j === 0 ? 3 : j === 1 ? 2 : 1));
    for (let x = 6; x < 64; x += 16) { P(im, x, 32, WD[0]); P(im, x + 1, 32, WD[0]); P(im, x + 40 > 63 ? x - 24 : x + 40, 0, WD[0]); }
    const head = (cx, cy, kind) => {
      for (let y = -15; y <= 15; y++) for (let x = -15; x <= 15; x++) {
        const d = Math.hypot(x + 0.5, y + 0.5); if (d > 14) continue; const dx = x + 0.5, dy = y + 0.5, lit = dx * 0.55 - dy * 0.62;
        let c;
        if (d > 12.2) c = idx(IR, 2 + (lit > 0.45 * d ? 2 : lit > 0 ? 1 : lit < -0.5 * d ? -1 : 0));
        else if (d > 11) c = idx(WD, 3 + (lit > 0.3 * d ? 2 : lit > -0.3 * d ? 1 : 0));
        else {
          const pl = Math.floor((dx + 11) / 5.5), seam = Math.abs(((dx + 11) % 5.5)) < 0.9 && pl > 0 && pl < 4, hv = hash(pl, kind, 31);
          let t = 3 + (kind === 3 ? 1 : 0) + (hv < 0.3 ? -1 : hv > 0.75 ? 1 : 0); if (seam) t = 1;
          if (d > 9.8 && lit > 0.25 * d) t = Math.min(t, 2) - 0;                   // the chime shades the lit side of the head
          if (d > 9.8 && lit < -0.3 * d) t += 1;
          c = idx(WD, t);
        }
        P(im, cx + x, cy + y, c);
      }
      if (kind === 0) { rect(im, cx - 1, cy + 5, 3, 3, WD[0]); rect(im, cx, cy + 5, 2, 2, WD[1]); rect(im, cx - 4, cy + 7, 8, 2, IR[3]); P(im, cx + 3, cy + 7, IR[5]); rect(im, cx - 1, cy + 9, 2, 2, IR[2]); rect(im, cx, cy + 11, 2, 2, CP[2]); P(im, cx, cy + 13, CP[1]); }
      if (kind === 1) { for (let k = 0; k < 3; k++) rect(im, cx - 5 + k * 3, cy - 4, 1, 5, BN[2]); line(im, cx - 5, cy + 3, cx - 2, cy + 6, BN[2]); line(im, cx - 2, cy + 3, cx - 5, cy + 6, BN[2]); rect(im, cx + 1, cy + 4, 5, 1, BN[1]); }
      if (kind === 2) glyph(im, cx - 3, cy - 4, '...xx...|..xxxx..|..xxxx..|.xxxxxx.|.xxxxxx.|xxxxxxxx|xxxxxxxx|........|...xx...', { x: WD[1] });
      if (kind === 3) { for (let j = -11; j < 4; j++) for (let i = -11; i < 12; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d < 10.4 && j + 0.5 < -3 + 4 * Math.sin((i + 3) * 0.6) + 5) shift(im, cx + i, cy + j, -1); } rect(im, cx - 3, cy - 10, 2, 9, CP[1]); rect(im, cx + 3, cy - 10, 3, 13, CP[1]); P(im, cx + 3, cy + 3, CP[2]); }
    };
    head(16, 16, 0); head(48, 16, 1); head(0, 48, 2); head(32, 48, 3);
    return im;
  } },

  // 3. A vault laid in right-angle herringbone: bricks 16 x 8, a header lying beside a stretcher stood on end; lime mortar, a wine run down the brick, white lime at its tip
  { k: 'vault_herring', title: 'Brick vault, right-angle herringbone', kind: 'wall', paint() {
    const im = canvas(ST, 3);
    for (let cy = 0; cy < 8; cy++) for (let cx = 0; cx < 8; cx++) {
      const m = (((cx - cy) % 4) + 4) % 4, hor = m === 0, ver = m === 3; if (!hor && !ver) continue;
      const x0 = cx * 8, y0 = cy * 8, w = hor ? 16 : 8, h = hor ? 8 : 16, hv = hash(cx, cy, 71), v = hv < 0.14 ? -1 : hv > 0.9 ? 1 : hv < 0.2 ? 2 : 0, glaze = hash(cx, cy, 72) < 0.1;
      for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
        let t = 4 + v; if (j === 0) t += 1; else if (j === h - 2) t -= 1; if (i === w - 2) t += 1; else if (i === 0) t -= 0;
        if (glaze) t = 2 + (j === 0 ? 1 : 0) + (i === w - 2 ? 1 : 0);
        P(im, x0 + i, y0 + j, idx(HL, t));
      }
      if (hash(cx, cy, 73) < 0.5) { const px = x0 + 2 + Math.floor(hash(cx, cy, 74) * (w - 7)), py = y0 + 2 + Math.floor(hash(cx, cy, 75) * (h - 6)); rect(im, px, py, 2, 2, idx(HL, 2)); P(im, px + 2, py + 1, idx(HL, 3)); }
    }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const c = Gt(im, x, y); if (c === ST[3] && (Gt(im, x, y + 1) !== ST[3])) P(im, x, y, ST[2]); }
    // the wine run: dark through the brick down a stepped column, ending in a lime crust
    const run = (x0, y0, len, w) => { for (let j = 0; j < len; j++) { const k = j > 10 && j % 7 < 3 ? 1 : 0; for (let i = 0; i < w; i++) { const c = Gt(im, x0 + i + k, y0 + j); const R = [HL, ST].find((r) => r.includes(c)); if (c === ST[3] || c === ST[2]) P(im, x0 + i + k, y0 + j, EA[2]); else if (R === HL) P(im, x0 + i + k, y0 + j, idx(EA, HL.indexOf(c) - 1)); } }
      rect(im, x0 + 1, y0 + len, w - 1, 2, BN[1]); rect(im, x0 + 1, y0 + len + 2, w - 2, 1, BN[0]); };
    run(41, 2, 32, 5); run(11, 36, 16, 3);
    return im;
  } },

  // 4. Lime plaster flooded with wine: a tide band that dried to a crust, drips below it, a hole where the plaster let go
  { k: 'wine_plaster', title: 'Plaster drenched with wine, drips, a hole', kind: 'wall', paint() {
    const im = new Img(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const n = pn(x, y, 5, 8), n2 = pn(x + 5, y, 9, 16); let t = 2 + (n > 0.62 ? 1 : n < 0.3 ? -1 : 0) + (n2 > 0.7 ? 1 : 0); im.d[y * 64 + x] = idx(FB, t); }
    for (let k = 0; k < 6; k++) { const y = 3 + k * 10 + Math.floor(hash(k, 1, 9) * 4); for (let x = 0; x < 64; x++) if (hash(Math.floor(x / 9), k, 3) > 0.3) shift(im, x, y, -1); }   // trowel courses
    // the tide: top edge wanders, a pale lime crust above it
    // two spills of different length, one high and one low, and an older tide beneath
    const band = (xa, xb, yb, th0, drips) => { for (let x = xa; x <= xb; x++) { const e = Math.min(x - xa, xb - x), th = e < 5 ? Math.ceil((e + 1) / 1.6) : th0, y0 = yb + Math.round(1.6 * Math.sin(x * 0.23 + yb) + 1.2 * Math.sin(x * 0.51));
        for (let y = y0 - 2; y < y0; y++) P(im, x, y, FB[y === y0 - 1 ? 4 : 3]);
        for (let y = y0; y < y0 + th; y++) P(im, x, y, idx(E.glassV, y === y0 ? 2 : y < y0 + 5 ? 0 + (hash(x >> 2, y >> 2, 4) > 0.7 ? 1 : 0) : 1 - (hash(x >> 2, 4, 4) > 0.5 ? 1 : 0)));
        const dr = drips.find(([dx, w]) => x >= dx && x < dx + w);
        if (dr) { const [dx, w, len] = dr; for (let y = y0 + th; y < y0 + th + len; y++) { const ee = Math.min(x - dx, dx + w - 1 - x); if (ee === 0 && y > y0 + th + len - 3) continue; P(im, x, y, idx(E.glassV, x === dx + w - 1 ? 1 : 0)); } if (x === dx + 1) P(im, x, y0 + th + len, E.glassV[0]); } } };
    band(3, 33, 8, 7, [[6, 4, 14], [16, 5, 22], [26, 3, 8]]);
    band(30, 60, 27, 5, [[36, 4, 7], [47, 5, 15], [56, 3, 6]]);
    // the fallen patch: a ragged hole to the rubble, a raised lip all round
    const hole = (x, y) => { const dx = (x - 14) / 11, dy = (y - 52) / 7; return dx * dx + dy * dy < 1 + 0.18 * Math.sin(x * 0.9) + 0.14 * Math.sin(y * 1.3); };
    for (let y = 38; y < 62; y++) for (let x = 0; x < 30; x++) if (hole(x, y)) { const j = hole(x, y - 1) ? 0 : 1, e = !hole(x + 1, y) ? 1 : 0; P(im, x, y, idx(HL, 2 + (((x >> 3) + (y >> 2)) % 3 === 0 ? 1 : 0) - (j ? 1 : 0) + (e ? 1 : 0))); }
    for (let y = 37; y < 63; y++) for (let x = -1; x < 31; x++) if (!hole(x, y)) { if (hole(x, y + 1) || hole(x - 1, y + 1)) P(im, x, y, FB[1]); else if (hole(x - 1, y) && !hole(x, y - 1)) P(im, x, y, FB[4]); else if (hole(x, y + 1) === false && hole(x + 1, y)) P(im, x, y, FB[1]); }
    for (let x = 4; x < 24; x += 7) rect(im, x, 47 + ((x >> 2) % 2), 6, 1, HL[1]);
    for (let y = 44; y < 58; y += 4) for (let x = 0; x < 30; x++) if (hole(x, y) && hole(x, y + 1) && hash(x, y, 6) > 0.8) P(im, x, y, HL[1]);
    // a crack
    vein(im, 50, 36, 22, 5, FB[1], 3);
    return im;
  } },

  // 5. Pale limestone in tall and short courses; saltpetre grows at the foot of every block, a white crust with a feathered edge, a yellow stain below
  { k: 'saltpetre_lime', title: 'Limestone furred with saltpetre', kind: 'wall', paint() {
    const { im, blocks } = masonry(planH([16, 8, 16, 8, 16], 14, 28, 83), GM, { base: 2, joint: 0, top: 1, east: 1, foot: 1, chip: 0.2, seed: 84, vary: (x, y, h) => (h < 0.25 ? -1 : h > 0.8 ? 1 : 0), face: (i, j, w, h, bx, by) => (pn(bx + i, by + j, 12, 8) > 0.66 ? 1 : pn(bx + i, by + j, 13, 8) < 0.28 ? -1 : 0) });
    // spalling: scaly patches that have lost their skin
    for (const [x, y, w, h] of blocks) { if (hash(x, y, 90) > 0.42 || w < 12) continue; const px = x + 2 + Math.floor(hash(x, y, 91) * (w - 11)), py = y + 1 + Math.floor(hash(x, y, 92) * Math.max(1, h - 7)); blob(im, px, py, '.xxxx.|xxxxxx|xxxxx.|.xxx..', GM[1]); blob(im, px + 1, py + 3, 'xxx', GM[0]); }
    // saltpetre: a crust along the foot of each block, rising in tufts
    for (const [x, y, w, h] of blocks) { if (hash(x, y, 95) > 0.8) continue; const x0 = x + 1 + Math.floor(hash(x, y, 96) * 4), len = Math.min(w - 4, 8 + Math.floor(hash(x, y, 97) * (w - 7))), yb = y + h - 2;
      for (let i = 0; i < len; i++) { const hh = 2 + ((i >> 1) % 3 === 1 ? 1 : 0) + (i < 2 || i > len - 3 ? -1 : 0) + (hash(x + (i >> 1), y, 98) > 0.7 ? 1 : 0); for (let j = 0; j < hh; j++) P(im, x0 + i, yb - j, j === hh - 1 ? BN[3] : j === 0 ? BN[1] : BN[2]); }
      if (hash(x, y, 99) < 0.6) { const sx = x0 + 2 + Math.floor(hash(x, y, 100) * Math.max(1, len - 6)); rect(im, sx, yb + 1, 2, 3 + Math.floor(hash(x, y, 101) * 3), GM[2]); P(im, sx, yb + 1, BN[1]); } }
    return im;
  } },

  // 6. Whitewash lime over brick: the brick shows as ghost courses, flaked to the red in patches, a black candle plume climbing from a scorch
  { k: 'soot_limewash', title: 'Limewash over brick, flaked, candle soot', kind: 'wall', paint() {
    const rows = Array.from({ length: 8 }, (_, i) => [8, [16, 16, 16, 16], (i % 2) * 8 + (i >= 4 ? 3 : 0)]);
    const { im, blocks } = masonry(rows, FB, { base: 2, joint: 1, top: 1, east: 1, foot: 1, seed: 21, vary: (x, y, h) => (h < 0.2 ? -1 : h > 0.85 ? 1 : 0) });
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (pn(x, y, 31, 16) > 0.7) shift(im, x, y, -1);
    // the flake: where the lime has gone, brick (with mortar) shows
    const flake = (x, y) => { const a = pn(x + 3, y, 41, 16) * 0.7 + pn(x, y + 9, 42, 8) * 0.3; return a > 0.67; };
    const f = []; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) f[y * 64 + x] = flake(x, y);
    const F = (x, y) => f[M(y) * 64 + M(x)];
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (F(x, y)) { const mortar = Gt(im, x, y) === FB[1]; const cell = (y % 8 === 7) || ((x + (Math.floor(y / 8) % 2) * 8) % 16 === 15); P(im, x, y, cell ? ST[2] : idx(HL, 3 + (hash(x >> 3, y >> 3, 51) < 0.3 ? 1 : 0) + (y % 8 === 0 ? 1 : 0))); void mortar; }
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (!F(x, y)) { if (F(x - 1, y + 1) || F(x, y + 1)) P(im, x, y, FB[1]); else if (F(x - 1, y) && !F(x, y - 1)) P(im, x, y, FB[4]); }
    // the candle plume: a scorch at the foot, soot widening upward, a thin grey fringe
    const plume = (bx, by, hgt, w0) => { for (let j = 0; j < hgt; j++) { const y = by - j, hw = w0 + j * 0.3 + 0.8 * Math.sin(j * 0.55 + bx); const fade = j / hgt;
      for (let x = Math.floor(bx - hw - 2); x <= Math.ceil(bx + hw + 2); x++) { const dx = Math.abs(x + 0.5 - bx); let s = 0; if (dx < hw * 0.55 && fade < 0.8) s = 3; else if (dx < hw * (fade > 0.7 ? 0.7 : 1)) s = 2; else if (dx < hw + 1.6 && fade < 0.85) s = 1; if (s) shift(im, x, y, -s); } } };
    plume(21, 61, 30, 1.6); plume(50, 22, 15, 1.2);
    rect(im, 19, 60, 5, 2, ST[0]); rect(im, 20, 59, 3, 1, ST[1]); rect(im, 48, 21, 4, 2, ST[0]);
    return im;
  } },
];
