// The Foundry's ledges (18: 13 held up, 5 on chains), SURF builder. Roster (key, height, what holds it):
//  fop_furnace_bank_top   34  the furnace bank's top: firebrick coping in two courses; at its two ends a pier corbelled out under it
//  fop_crane_runway       30  the crane's runway: the iron rail on an oak beam, on riveted iron knee brackets bolted to wall plates
//  fop_loft_gallery       25  the pattern loft's gallery: deal boards and a moulded fascia, on iron shelf brackets (plate, arm, strut)
//  fop_pit_kerb           16  the casting pit's kerb: an iron-nosed course of firebrick soldiers on a gritstone footing, flat-bottomed
//  fop_ladle_stand        28  a ladle stand: a cast-iron box girder with trunnion seats, on cast coved consoles bolted to wall plates
//  fop_bellframe_beam     30  a bell-frame sill: heavy oak, washered bolts, a gudgeon strap, on padstones and gritstone corbels at its ends
//  fop_sand_bin           29  a sand bin: the sand struck level, the bin's boarded front down to its foot, corner posts with iron bands, a hatch
//  fop_charging_platform  31  the charging platform: iron plates on firebrick, the brick corbelled out in two long courses
//  fop_cooling_bench      30  the cooling bench: a bullnosed gritstone slab with a drip groove on coursed gritstone piers at its ends
//  fop_vent_ledge         16  a vent sill: a limewashed stone sill with a drip and lead flashing, on two iron bearers let into the wall
//  fop_drying_stage       28  the mould-drying stage: a board deck on joists, a bearer, on timber knees (wall post, raking brace)
//  fop_lathe_gantry       30  the tuning lathe's gantry: a riveted I-girder with a flat flange, on wall plates with riveted knee plates
//  fop_scrap_crown        40  a scrap heap: a plank across its crown, broken bell pieces and pigs piled under it, its flanks sloped
//  fop_ladle_bail         20  (chains) the ladle's bail platform: a riveted iron bar with the bail's bosses
//  fop_pattern_board      14  (chains) a hung pattern board: thick deal, chamfered, a strickle's profile cut on its end
//  fop_charging_bucket    30  (chains) a charging bucket: a riveted iron bucket tapering to its foot, trunnion bosses, a drop-bottom latch
//  fop_bell_yoke          24  (chains) a hoisted bell's headstock: shaped oak, gudgeons at its ends, canon straps bolted down its middle
//  fop_slung_plank        10  (chains) a chain-slung plank: oak, the iron stirrups round its ends
// Part A: the furnace bank, the crane runway, the loft gallery, the pit kerb, the ladle stand, the bell-frame beam.
import { mk, OL, P, lift, sup, sx, variant, bevel, body, ends, corbel, stepCorbel, wallPlate, bolt, oakGrain, pad, shelfBracket, rc, hash, E, Z, H, IR, BZ, OK, GS } from './_plats_kit.mjs';
import { FR, JT, RT, LW } from './_surfaces_kit.mjs';
import { BUF as FB } from './_surfaces_a.mjs';

const LG = [E.bronze[0], Z.fleshC[0], H.stubble[0], Z.fleshC[2], Z.fleshC[3]];   // grey deal of the loft

export const ITEMS = [
  // the furnace bank's top: two courses of buff firebrick breaking joint (a joint in each course of a frame, never at the same x), the
  // coping's arris lit; under each END of the run a pier corbelled out in three courses, its outer face flush with the coping's end and
  // its inner face stepping back (the bank's wall runs on under the ledge); alone (s) the pier is the coping's full width, flat-footed
  mk('fop_furnace_bank_top', 'Furnace-bank top: firebrick coping in two courses, a pier corbelled out under each end', 34, OL, (img, n, W, T) => {
    bevel(img, W, FB, 4.4, { lip: 1.2 });
    T((x0, r, t) => { const v = variant(t, n), j1 = [5, 11, 8][v], j2 = [12, 3, 1][v];
      for (let y = 3; y < 20; y++) for (let i = 0; i < 16; i++) { const x = x0 + i, row = y < 11 ? 0 : 1, jy = y === 10 || y === 19, jx = (row === 0 ? i === j1 : i === j2);
        if (jy || jx) { P(img, x, y, JT, jy ? 1.4 : 2); continue; }
        P(img, x, y, FB, 2.8 + (y === 3 || y === 11 ? 0.6 : 0) - (y === 9 || y === 18 ? 0.6 : 0) + (hash(x0 + i, row, 31) < 0.08 ? -0.6 : 0)); }
      if (r === 'c') { rc(img, x0 + 5, 5, 6, 5, (i, j) => idx2(IR, 2 + (j === 0 ? 1 : 0) + (i === 5 ? 0.6 : 0) - (j === 4 ? 0.8 : 0))); bolt(img, x0 + 7, 6, IR, 2.6); }
      if (r !== 'w' && r !== 'e' && r !== 's') return;
      // the courses of the pier: [width, joint] from the top; the outer face is the frame's outer edge
      const cs = r === 's' ? [[16, 6], [16, 10], [16, 4]] : [[14, 5], [11, 7], [9, 3]];
      cs.forEach(([w, jx], c) => { for (let j = 0; j < 5 && 20 + c * 5 + j < 34; j++) for (let i = 0; i < w; i++) { const x = r === 'e' ? x0 + 15 - i : x0 + i, y = 20 + c * 5 + j, joint = j === 4 || i === jx;
        if (joint) { P(img, x, y, JT, 1.4); continue; } let tt = 2.6 - c * 0.3 + (j === 0 ? -0.9 : 0) + ((r === 'e' ? i === 0 : i === w - 1) ? (r === 'e' ? 0.7 : -0.5) : 0); if (r === 'e' && i === w - 1) tt -= 0.5; if (r === 'w' && i === 0) tt += 0.4; P(img, x, y, FB, tt); } });
      if (r === 's') for (let i = 0; i < 16; i++) P(img, x0 + i, 33, JT, 1.4); });
    ends(img, W, 3, 20);
  }),

  // the crane's runway: the iron rail is the walking line, the oak beam under it, riveted iron knee brackets (a tapering web on a wall
  // plate, rivets down its edge) under the ends and the middle; the beam's east end lit end grain, its west end in shadow
  mk('fop_crane_runway', 'Crane runway: the iron rail on an oak beam, on riveted iron knee brackets bolted to wall plates', 30, OL, (img, n, W, T) => {
    bevel(img, W, IR, 4.2, { lip: 1.4 }); body(img, 0, W, 3, 4, IR, 2.2);
    body(img, 0, W, 4, 17, OK, (x, y) => 2.6 + (y === 4 ? 0.8 : y === 16 ? -1.2 : y === 15 ? -0.5 : 0)); oakGrain(img, 0, W, 6, 15, 41);
    T((x0, r, t) => { const v = variant(t, n); for (const cx of [[4, 11, 8][v]]) { P(img, x0 + cx, 3, IR, 3.6); P(img, x0 + cx + 1, 3, IR, 2.6); }
      if (!sup(r)) return; const cx = sx(x0, r), wTop = r === 's' ? 15 : 12;
      const px = cx - (r === 's' ? 6 : 5); wallPlate(img, px, 5, 17, 30, IR, 2);
      for (let j = 0; j < 11; j++) { const reach = Math.round((wTop - 5) * (1 - j / 11)); for (let i = 0; i < reach; i++) { const edge = i === reach - 1; P(img, px + 5 + i, 17 + j, IR, j === 0 ? 1.6 : edge ? 3.2 : 2.2); } if (j > 0 && j % 3 === 1) { const ex = px + 5 + Math.round((wTop - 5) * (1 - j / 11)) - 3; if (ex > px + 5) { P(img, ex, 17 + j, IR, 3.8); P(img, ex, 18 + j, IR, 1.2); } } } });
    for (let y = 4; y < 17; y++) { lift(img, 0, y, -1); lift(img, 1, y, -1); lift(img, W - 1, y, 1); }
    for (const y of [7, 11]) { lift(img, W - 2, y, -1); lift(img, 1, y + 1, -1); }
  }),

  // the pattern loft's gallery: the deal floor boards edge-on, a moulded fascia (a bead and a hollow); under each END an iron shelf
  // bracket in profile (a wall plate down to the bottom row, an arm under the fascia, a strut from the plate's foot up into the arm)
  mk('fop_loft_gallery', 'Pattern-loft gallery: deal boards and a moulded fascia on iron shelf brackets at its ends', 25, OL, (img, n, W, T) => {
    bevel(img, W, LG, 3.8, { lip: 0.8 });
    body(img, 0, W, 3, 7, LG, (x, y) => 2 + (y === 3 ? 0.6 : y === 6 ? -1 : 0));
    body(img, 0, W, 7, 13, LG, (x, y) => [1, 3.2, 2.2, 1.4, 2.6, 0.8][y - 7]);
    T((x0, r, t) => { const v = variant(t, n); P(img, x0 + [3, 12, 7][v], 4, LG, 0.6); P(img, x0 + [3, 12, 7][v], 5, LG, 0.6); P(img, x0 + [3, 12, 7][v] + 1, 4, LG, 3);
      if (r === 'w') shelfBracket(img, x0 + 1, 13, 25, 11, 1, IR);
      else if (r === 'e') shelfBracket(img, x0 + 12, 13, 25, 11, -1, IR);
      else if (r === 's') for (const east of [false, true]) { const at = (i) => (east ? x0 + 15 - i : x0 + i);
        for (let y = 13; y < 25; y++) for (let i = 1; i < 4; i++) P(img, at(i), y, IR, 2.2 + (i === 3 ? (east ? -0.6 : 0.8) : i === 1 ? (east ? 0.8 : -0.6) : 0) - (y === 24 ? 0.8 : 0));
        for (let j = 0; j < 5; j++) for (let k = 0; k < 4 - Math.round(j * 0.8); k++) P(img, at(4 + k), 13 + j, IR, 2 + (j === 0 ? -0.6 : 0) + (k === 3 - Math.round(j * 0.8) ? 0.8 : 0));
        P(img, at(2), 16, IR, 4); P(img, at(2), 17, IR, 1); P(img, at(2), 21, IR, 4); P(img, at(2), 22, IR, 1); } });
    ends(img, W, 3, 13);
  }),

  // the casting pit's kerb: an iron nosing that takes the knocks, firebrick on end (soldiers of unequal widths per frame), and a
  // gritstone footing course under them a pixel proud, its joints at its own places: a solid kerb, flat-bottomed, nothing under it
  mk('fop_pit_kerb', 'Pit kerb: an iron-nosed course of firebrick soldiers on a gritstone footing, flat-bottomed', 16, OL, (img, n, W, T) => {
    bevel(img, W, E.stone, 4.6, { lip: 1.6 }); body(img, 0, W, 3, 4, E.stone, 2.6);
    T((x0, r, t) => { const v = variant(t, n), js = [[0, 7], [3, 10], [0, 9]][v], fj = [11, 4, 14][v];
      for (let y = 4; y < 11; y++) for (let i = 0; i < 16; i++) { const x = x0 + i; if (js.includes(i)) { P(img, x, y, JT, 1.6); continue; }
        const next = js.includes(i + 1) || i === 15 && js.includes(0); P(img, x, y, FR, 2.8 + (y === 4 ? 0.8 : y === 10 ? -0.8 : 0) + (next ? 0.5 : 0) + (js.includes(i - 1) ? -0.4 : 0)); }
      for (let y = 11; y < 16; y++) for (let i = 0; i < 16; i++) { const x = x0 + i; if (i === fj && y > 11) { P(img, x, y, GS, 1); continue; } P(img, x, y, GS, 3 + (y === 11 ? 1.2 : y === 15 ? -0.8 : 0) + (i === fj - 1 ? 0.5 : 0)); } });
    ends(img, W, 3, 16);
  }),

  // a ladle stand: a cast-iron box girder (top flange, web, bottom flange), the ladle's trunnion seats cast in the web of the end
  // frames, a rivet line at its own places; under each END a wall plate bolted to the wall and a cast console with a concave face and a
  // raised rib filling the corner under the girder
  mk('fop_ladle_stand', 'Ladle stand: a cast-iron box girder with trunnion seats on coved cast consoles bolted to wall plates at its ends', 28, OL, (img, n, W, T) => {
    const CI = [E.deep[0], H.iron[0], H.iron[1], H.iron[2], H.iron[3], H.iron[4]];
    bevel(img, W, CI, 4.6, { lip: 1.2 });
    body(img, 0, W, 3, 16, CI, (x, y) => (y === 3 ? 2.8 : y === 4 ? 2 : y >= 14 ? (y === 14 ? 3 : 1.6) : 2.4));
    T((x0, r, t) => { const v = variant(t, n); for (const i of [[6], [10], [3, 12]][v]) { P(img, x0 + i, 8, CI, 3.6); P(img, x0 + i + 1, 8, CI, 3); P(img, x0 + i, 9, CI, 1.4); }
      if (r !== 'w' && r !== 'e' && r !== 's') return; const cx = r === 'w' ? x0 + 6 : r === 'e' ? x0 + 10 : x0 + 8;
      for (let j = 0; j < 5; j++) for (let i = -3; i < 3; i++) { if (Math.hypot(i + 0.5, j - 0.5) < 3.2) P(img, cx + i, 6 + j, CI, j === 0 ? 0.6 : i >= 1 ? 2.8 : 1); }
      // the console: a wall plate down to the bottom row at the run's end, bolted, and a cast cove filling the corner under the girder,
      // a raised rib along its curved face (alone, a plate at each side and a flat foot bar between)
      for (const east of r === 's' ? [false, true] : [r === 'e']) { const at = (i) => (east ? x0 + 15 - i : x0 + i);
        for (let y = 16; y < 28; y++) for (let i = 0; i < 4; i++) P(img, at(i), y, CI, 2.2 + ((east ? i === 0 : i === 3) ? (east ? -0.6 : 0.9) : 0) - (y === 27 ? 0.8 : 0));
        for (const y of [18, 24]) { P(img, at(1), y, CI, 4); P(img, at(1), y + 1, CI, 1.2); }
        const reach = r === 's' ? 3 : 10; for (let j = 0; j < 10; j++) { const L = Math.round(reach * (1 - Math.sqrt(1 - ((10 - j) / 10) ** 2))); for (let k = 0; k < L; k++) P(img, at(4 + k), 16 + j, CI, 2.2 + (k === L - 1 ? 1 : k === L - 2 ? -0.4 : 0) + (j === 0 ? -0.8 : 0)); } }
      });
    ends(img, W, 3, 16);
  }),

  // a bell-frame sill: heavy oak (deep, checked along the grain), square-washered bolts in the end frames, an iron gudgeon strap over the
  // middle; under each end of the run it bears on a padstone over a gritstone corbel run into the wall (the outer face flush, the inner
  // face a quarter round)
  mk('fop_bellframe_beam', 'Bell-frame sill: heavy oak, washered bolts, a gudgeon strap, on padstones and gritstone corbels at its ends', 30, OL, (img, n, W, T) => {
    const DO = [E.bronze[0], H.hair[0], H.hair[1], H.hair[2], H.hair[3]];
    bevel(img, W, DO, 4.4, { lip: 1 });
    body(img, 0, W, 3, 19, DO, (x, y) => 2.8 + (y === 3 ? 0.6 : y === 18 ? -1.2 : y === 17 ? -0.5 : 0)); oakGrain(img, 0, W, 5, 17, 61);
    T((x0, r, t) => { const v = variant(t, n);
      if (v === 0 && r !== 'w' && r !== 'e') for (let i = 3; i < 10; i++) lift(img, x0 + i, 11, -1);
      if (r === 'c') { rc(img, x0 + 4, 3, 8, 16, (i, j) => idx2(IR, 2 + (j === 0 ? 1 : 0) + (i === 7 ? 0.6 : 0) - (i === 0 ? 0.6 : 0))); bolt(img, x0 + 6, 6, IR, 2.6); bolt(img, x0 + 9, 14, IR, 2.6); return; }
      if (r !== 'w' && r !== 'e' && r !== 's') return;
      // under each end of the run a padstone and a gritstone corbel, its outer face flush with the sill's end, its inner face a quarter
      // round running back into the wall; alone, a padstone the frame's width on a corbel rounded both sides, flat at its foot
      const at = (i, east) => (east ? x0 + 15 - i : x0 + i);
      if (r === 's') { pad(img, x0, 16, 19, 22, GS, 3); corbel(img, x0 + 8, 22, 8, 16, 10, GS, 3); return; }
      const east = r === 'e'; for (let y = 19; y < 22; y++) for (let i = 0; i < 13; i++) P(img, at(i, east), y, GS, 3 + (y === 19 ? 1 : y === 21 ? -0.6 : 0) + (i === 12 ? (east ? -0.6 : 0.6) : 0));
      for (let j = 0; j < 8; j++) { const u = j / 7, w = Math.round(5 + 7 * Math.sqrt(Math.max(0, 1 - u * u))); for (let i = 0; i < w; i++) P(img, at(i, east), 22 + j, GS, 2.8 - u * 0.6 + (j === 0 ? -0.8 : 0) + (i === w - 1 ? (east ? -0.6 : 0.8) : 0) - (j === 7 ? 0.6 : 0)); }
      rc(img, east ? x0 + 9 : x0 + 3, 7, 4, 4, (i, j) => idx2(IR, 1.8 + (j === 0 || i === 3 ? 0.6 : 0))); bolt(img, east ? x0 + 10 : x0 + 4, 8, IR, 2.8); });
    for (let y = 3; y < 19; y++) { lift(img, 0, y, -1); lift(img, W - 1, y, 1); if (y % 4 === 1) lift(img, W - 2, y, 1); }
  }),
];

// a colour index on ramp R at tone t (for rc)
function idx2(R, t) { return R[Math.max(0, Math.min(R.length - 1, Math.round(t)))]; }
