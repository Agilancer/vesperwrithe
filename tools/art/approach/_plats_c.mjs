// Castle Approach ledges, part C (hung on chains, made fast in eye plates at x 2..5 and W-6..W-3):
//  app_chain_bridge_leaf | app_chain_hoist_cage | app_chain_banner_gallery | app_chain_gibbet_floor
import { kind, oak, butt, eyes, bolt, rh, hornsAt, wetTop, BAS, OAK, IR, RED } from './_plats_kit.mjs';

// the sawn ends of cross planks under a lit top row: gaps at the given tile-local columns, one tone per plank and tile
function plankEnds(T, x0, role, gaps, y0 = 1, y1 = 3) {
  for (let i = 0; i < 16; i++) { const p = gaps.filter((g) => g <= i).length, q = rh(role, p, 20);
    for (let y = y0; y <= y1; y++) T.set(x0 + i, y, OAK, gaps.includes(i) ? 0.7 : 3.0 + (q - 0.5) * 0.8 + (y === y0 ? 0.5 : 0) + (gaps.includes(i + 1) ? 0.6 : 0) - (y === y1 ? 0.5 : 0) + (q > 0.7 && y > y0 && i === Math.max(...gaps.filter((g) => g <= i), -1) + 2 ? -1.1 : 0)); }
}

export const ITEMS = [
  // 11. the leaf of a lifting bridge, let down level on its chains: cross planks on a squared bearer, an iron edge band, U-straps; the
  // heel turns on a pinned iron knuckle and the toe is shod with iron where it lands on the far side
  kind('app_chain_bridge_leaf', 'Lifting bridge leaf on chains', 13, (T, n, W, each) => {
    wetTop(T, W, false); for (let x = 0; x < W; x++) T.set(x, 4, OAK, 1.0);
    each((x0, role) => plankEnds(T, x0, role, [0, 5, 10], 2, 3));
    oak(T, 0, W, 5, [3.4, 3.0, 2.8, 2.6, 1.4], 21);
    for (let x = 0; x < W; x++) [3.0, 2.2, 1.2].forEach((v, j) => T.set(x, 10 + j, IR, v + ((x & 15) === 15 ? 0.5 : 0)));
    each((x0, role) => {
      for (const bx of [3, 11]) bolt(T, x0 + bx, 11);
      if (role !== 'w' && role !== 'e' && role !== 's') { T.rect(x0 + 7, 4, 2, 9, IR, (i, j) => 1.8 + (i ? 1.0 : 0) + (j === 0 ? 0.8 : 0)); bolt(T, x0 + 7, 7); }
      if (role === 'w' || role === 's') { for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const dx = i - 3.5, dy = j - 3.5, d = Math.hypot(dx, dy); if (d > 3.9) continue; T.set(x0 + i, 4 + j, IR, d < 1.2 ? 0.6 : d > 2.9 ? (dx - dy > 1.5 ? 4.2 : dx - dy < -1.5 ? 1.2 : 2.6) : 2.2 + (dx - dy > 0 ? 0.6 : 0)); }   // the heel knuckle round its pin
        for (let i = 8; i < 14; i++) { T.set(x0 + i, 7, IR, 3.2); T.set(x0 + i, 8, IR, 1.8); } bolt(T, x0 + 11, 7); }
      if (role === 'e' || role === 's') { T.rect(x0 + 12, 1, 4, 12, IR, (i, j) => 2.4 + (i === 3 ? 1.0 : i === 0 ? -0.8 : 0) + (j === 0 ? 0.9 : 0) - (j === 11 ? 1 : 0)); bolt(T, x0 + 13, 3); bolt(T, x0 + 13, 8); }   // the toe shoe
    });
    eyes(T, W, 1);
  }),

  // 12. the floor of the cliff hoist's cage: an iron frame of top and bottom angles with a riveted lattice between them (the cage's planks
  // dark behind it), corner angles at the ends, and the hoist's riveted bridle plate in the middle
  kind('app_chain_hoist_cage', 'Cliff hoist cage floor in an iron lattice frame', 14, (T, n, W, each) => {
    for (let x = 0; x < W; x++) { [4.0, 3.0, 1.6].forEach((v, j) => T.set(x, j, IR, v)); [3.2, 2.4, 1.2].forEach((v, j) => T.set(x, 11 + j, IR, v)); }
    each((x0, role) => {
      for (let i = 0; i < 16; i++) for (let y = 3; y < 11; y++) { const a = (i + y) & 7, b = (i - y + 64) & 7, up = a < 2, dn = b < 2;
        T.set(x0 + i, y, up && dn ? IR : up || dn ? IR : OAK, up && dn ? 4.0 : up ? (a === 0 ? 3.4 : 2.4) : dn ? (b === 1 ? 2.8 : 1.8) : 1.4 + (y === 3 ? 0.4 : 0) + (y === 7 ? -0.4 : 0)); }
      for (let i = 0; i < 16; i += 4) { T.set(x0 + i + 1, 1, IR, 2.2); T.set(x0 + i + 3, 12, IR, 1.6); }   // the rivet rows
      if (role === 'w' || role === 's') T.rect(x0, 0, 3, 14, IR, (i, j) => 2.6 + (i === 2 ? 1.0 : i === 0 ? -0.8 : 0) + (j === 0 ? 0.8 : 0));
      if (role === 'e' || role === 's') T.rect(x0 + 13, 0, 3, 14, IR, (i, j) => 2.6 + (i === 2 ? 1.0 : i === 0 ? -0.8 : 0) + (j === 0 ? 0.8 : 0));
      if (role === 'c') { T.rect(x0 + 4, 3, 8, 8, IR, (i, j) => 2.8 + (j === 0 ? 1.0 : 0) + (i === 7 ? 0.8 : i === 0 ? -0.8 : 0) - (j === 7 ? 1 : 0)); for (const [bx, by] of [[5, 4], [9, 4], [5, 9], [9, 9]]) bolt(T, x0 + bx, by);
        T.rect(x0 + 7, 6, 2, 2, IR, (i, j) => 0.6 + (i && j ? 0.6 : 0)); }
    });
    eyes(T, W, 1);
  }),

  // 13. a plank gallery hung from the rock with the garrison's red valance under it: one cloth the length of the gallery on rings along
  // a rod, its folds flat bands lit on their right, a black band at the head, and the hem cut in shallow swags rising to each ring line
  // (nothing points down, no end caps); the flame horns on the middle
  kind('app_chain_banner_gallery', 'Hung plank gallery with a red valance on rings', 27, (T, n, W, each) => {
    wetTop(T, W); oak(T, 0, W, 3, [3.0, 2.8, 2.6, 2.6, 1.2], 24);
    for (let x = 0; x < W; x++) { T.set(x, 9, IR, 3.0); T.set(x, 10, IR, 1.6); }   // the rod
    const FB = { m: [0, 0, -1, 1, 1, 0, 0, -1, -1, 1, 0, 0, -1, 1, 0, 0], a: [0, -1, -1, 1, 1, 0, -1, 1, 0, 0, -1, -1, 1, 1, 0, 0], c: [0, 0, -1, 1, 0, -1, -1, 1, 1, 0, -1, 1, 1, 0, 0, 0],
      w: [-1, 0, -1, 1, 1, 0, 0, -1, 1, 1, 0, -1, -1, 1, 0, 0], e: [0, 0, -1, 1, 1, 0, -1, -1, 1, 0, 0, -1, 1, 1, 0, 1], s: [-1, 0, -1, 1, 1, 0, -1, 1, 1, 0, -1, -1, 1, 0, 0, 1] };
    each((x0, role) => {
      if (role === 'm') butt(T, x0 + 12, 3, 5);
      for (let i = 0; i < 16; i++) { const hem = 23 + Math.round(2 * Math.sin(Math.PI * (i + 0.5) / 16)), f = FB[role][i];
        for (let y = 11; y <= hem; y++) { let R = RED, v = 3.4 + f * 0.9;
          if (y < 13 || y >= hem - 1) { R = BAS; v = 1.4 + (f > 0 ? 0.7 : f < 0 ? -0.4 : 0); }
          if (y === hem) v -= 0.8; if ((role === 'w' || role === 's') && i === 0 || (role === 'e' || role === 's') && i === 15) v -= 0.6; T.set(x0 + i, y, R, v); } }
      for (const rx of [3, 11]) { T.set(x0 + rx, 8, IR, 2.0); T.set(x0 + rx + 1, 8, IR, 3.6); T.set(x0 + rx - 1, 9, IR, 2.0); T.set(x0 + rx + 2, 9, IR, 3.2); T.set(x0 + rx, 11, IR, 1.6); T.set(x0 + rx + 1, 11, IR, 2.6); }   // the rings over the rod
      if (role === 'c' || role === 's') hornsAt(T, x0 + 8, 14, 's', (x, y, lit) => [BAS, lit ? 2.2 : 1.0]);
    });
    eyes(T, W, 1);
  }),

  // 14. the platform a gibbet hung from, empty now: plank floor on a heavy sill, iron-strapped at the corners; in the middle a trap in
  // the floor on strap hinges with its sliding bolt, and under the sill the staple and ring the cage hung from
  kind('app_chain_gibbet_floor', 'Empty gibbet platform with a trap', 18, (T, n, W, each) => {
    oak(T, 0, W, 0, [4.4, 3.4, 3.2, 3.0], 25); wetTop(T, W); oak(T, 0, W, 4, [3.4, 3.0, 2.8, 2.8, 2.8, 2.6, 2.4, 1.2], 26);
    each((x0, role) => {
      if (role === 'm') butt(T, x0 + 9, 2, 3);
      if (role === 'm' || role === 'a') { T.rect(x0 + 6, 4, 2, 8, IR, (i, j) => 1.8 + (i ? 1.0 : 0) + (j === 0 ? 0.8 : 0)); bolt(T, x0 + 6, 6); bolt(T, x0 + 6, 9); }
      if (role === 'w' || role === 's') { T.rect(x0, 4, 2, 8, IR, (i) => 2.2 + i); T.rect(x0, 10, 6, 2, IR, (i, j) => 2.4 + (j === 0 ? 0.8 : -0.6)); bolt(T, x0 + 3, 10); }
      if (role === 'e' || role === 's') { T.rect(x0 + 14, 4, 2, 8, IR, (i) => 2.2 + i); T.rect(x0 + 10, 10, 6, 2, IR, (i, j) => 2.4 + (j === 0 ? 0.8 : -0.6)); bolt(T, x0 + 11, 10); }
      if (role === 'c' || role === 's') {
        for (const gx of [2, 13]) for (let y = 2; y < 4; y++) T.set(x0 + gx, y, OAK, 0.7);   // the trap's edges in the floor
        for (let i = 3; i < 10; i++) { T.set(x0 + i, 2, IR, 3.2); T.set(x0 + i, 3, IR, 1.8); } T.rect(x0 + 1, 1, 2, 3, IR, (i, j) => 2.4 + (i ? 1.2 : 0) - (j === 2 ? 0.8 : 0));   // a strap hinge, its knuckle
        for (let i = 9; i < 14; i++) T.set(x0 + i, 6, IR, i === 13 ? 4.0 : 2.8); T.rect(x0 + 10, 5, 2, 3, IR, (i, j) => 1.8 + (i ? 0.8 : 0) + (j === 0 ? 0.6 : 0));   // the sliding bolt in its keeper
        T.rect(x0 + 6, 12, 4, 1, IR, (i) => 2.0 + (i === 3 ? 1 : 0));   // the staple
        for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const d = Math.hypot(i - 2.5, j - 2); if (d < 1.4 || d > 2.7) continue; T.set(x0 + 5 + i, 13 + j, IR, i - j > 0 ? 3.4 : 1.8); }   // the ring
      }
    });
    eyes(T, W, 1);
  }),
];
for (const k of ITEMS) k.chain = true;
