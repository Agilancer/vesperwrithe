// The Foundry's ledges, part C (roster in _plats_a.mjs): the five that hang on the room's iron chains (eye plates at x 2..5 and
// W-6..W-3, just under the walking row). Each is flat-bottomed: nothing hangs below it.
import { mk, OL, P, lift, variant, bevel, body, ends, bolt, eyes, oakGrain, rc, roleOf, hash, E, Z, H, IR, BZ, OK } from './_plats_kit.mjs';
const ix = (R, t) => R[Math.max(0, Math.min(R.length - 1, Math.round(t)))];
const hang = (o) => ({ chain: true, ...o });

export const ITEMS = [
  // the ladle bail's platform: iron deck plates (lapped at their own places) on a deep side channel riveted along its top and foot at
  // its own pitch, the bail's bosses under the eyes, the hook boss in the middle frame; a flat foot angle
  mk('fop_ladle_bail', "Ladle-bail platform: iron deck plates on a riveted channel, the bail's bosses under the eyes", 18, OL, (img, n, W, T) => {
    const BI = [E.deep[0], E.iron[0], E.iron[1], E.iron[2], E.iron[3], E.iron[4]];
    bevel(img, W, BI, 4.4, { lip: 1.4 });
    body(img, 0, W, 3, 15, BI, (x, y) => (y === 3 ? 3 : y < 14 ? 2.2 : 3.2)); body(img, 0, W, 15, 18, BI, (x, y) => (y === 15 ? 2.6 : y === 16 ? 1.8 : 1.2));
    T((x0, r, t) => { const v = variant(t, n);
      for (const i of [[3, 12], [7], [5, 10]][v]) { P(img, x0 + i, 5, BI, 3.8); P(img, x0 + i, 6, BI, 1.4); P(img, x0 + i, 12, BI, 3.6); P(img, x0 + i, 13, BI, 1.4); }
      const lap = x0 + [10, 2, 13][v]; P(img, lap, 0, BI, 3.2); P(img, lap, 1, BI, 2.2);
      if (r === 'w' || r === 'e' || r === 's' || r === 'c') { const cx = r === 'w' ? x0 + 4 : r === 'e' ? x0 + 11 : x0 + 8, cy = 9;
        for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j); if (d < 3.3) P(img, cx + i, cy + j, BI, d < 1.2 ? 1.2 : 2.8 + (i - j > 1 ? 0.9 : i - j < -2 ? -0.8 : 0)); }
        if (r === 'c') { P(img, cx, cy, E.deep, 0); P(img, cx + 1, cy, E.deep, 0); } } });
    eyes(img, W, 1); ends(img, W, 3, 18);
  }, hang()),

  // a hung pattern board: two thick deal boards edge-joined (the joint a dark line at its own height), chamfered below, a batten's
  // nail heads in the middle frame, the spindle hole in the west end frame, and the strickle's profile cut on its east end
  mk('fop_pattern_board', 'Hung pattern board: thick deal edge-joined, chamfered, a strickle profile cut on its east end', 14, OL, (img, n, W, T) => {
    const PB = [E.bronze[0], Z.boot[1], Z.boot[2], Z.boot[3], Z.boot[4]];
    bevel(img, W, PB, 4, { lip: 1.6 });
    body(img, 0, W, 3, 14, PB, (x, y) => 2.6 + (y === 3 ? 0.4 : y === 7 ? -1.6 : y === 8 ? 0.4 : y === 12 ? -0.6 : y === 13 ? -1.4 : 0)); oakGrain(img, 0, W, 4, 12, 101, -0.6);
    T((x0, r, t) => { if (r === 'c') for (const [i, j] of [[5, 5], [10, 10]]) { P(img, x0 + i, j, IR, 3); P(img, x0 + i + 1, j, IR, 2); }
      if (r === 'w' || r === 's') { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (Math.hypot(i - 1.5, j - 1.5) < 2) P(img, x0 + 6 + i, 8 + j, E.deep, 0); P(img, x0 + 8, 12, PB, 3.6); } });
    for (let y = 4; y < 14; y++) { const cut = Math.round(3 * Math.sin(((y - 4) / 9) * Math.PI)); for (let k = 0; k < cut; k++) img.px(W - 1 - k, y, 0); if (cut > 0) P(img, W - 1 - cut, y, PB, 3.6); }
    eyes(img, W, 1); ends(img, W, 3, 14, -1, 0);
  }, hang()),

  // a charging bucket: a riveted iron bucket, its sides tapering in toward its foot at both ends of the run, a rolled rim band lit along
  // its top, a foot band; the bail's trunnion bosses (a round boss with its pin) in the end frames, rust run from the rim rivets, and in
  // the middle frame the drop-bottom's latch (a hinged bar caught under a hook) on the foot band
  mk('fop_charging_bucket', 'Charging bucket: a riveted iron bucket tapering to its foot, trunnion bosses, a drop-bottom latch', 30, OL, (img, n, W, T) => {
    const DR = [E.deep[0], Z.helm[0], Z.helm[1], Z.helm[2], Z.helm[3], Z.helm[4]], RU = [E.deep[1], Z.rust[0], Z.rust[1], Z.rust[2]];
    bevel(img, W, DR, 4.2, { lip: 1.2 }); body(img, 0, W, 3, 6, DR, (x, y) => [3, 2.6, 1.4][y - 3]);
    body(img, 0, W, 6, 25, DR, (x, y) => 1.8 + (y === 6 ? -0.6 : 0)); body(img, 0, W, 25, 30, DR, (x, y) => [1.4, 3, 2.6, 2, 1.2][y - 25]);
    T((x0, r, t) => { const v = variant(t, n), rv = x0 + [4, 11, 8][v]; P(img, rv, 4, DR, 4); P(img, rv, 5, DR, 1); for (let j = 0; j < 4 + v * 2; j++) P(img, rv, 6 + j, RU, 2 - j * 0.15);
      if (r === 'w' || r === 'e' || r === 's') { const cx = r === 'e' ? x0 + 10 : x0 + 6, cy = 12;
        for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j); if (d < 3.3) P(img, cx + i, cy + j, DR, d < 1.2 ? 4.4 : 2.8 + (i - j > 1 ? 0.9 : i - j < -2 ? -0.8 : 0)); }
        for (let j = 16; j < 22; j++) P(img, cx, j, RU, 1.6); }
      if (r === 'c' || r === 's') { const lx = x0 + 3; for (let i = 0; i < 10; i++) { P(img, lx + i, 26, DR, 4); P(img, lx + i, 27, DR, 1.6); } rc(img, lx - 1, 25, 3, 4, (i, j) => DR[i === 2 ? 4 : 2]); for (let j = 22; j < 27; j++) P(img, lx + 9, j, DR, j === 22 ? 4 : 2.6); P(img, lx + 10, 22, DR, 3); }
      // the taper: the bucket narrows toward its foot at the run's ends (alone, at both)
      for (let y = 7; y < 30; y++) { const k = Math.round((y - 7) * 0.22); for (let i = 0; i < k; i++) { if (r === 'w' || r === 's') img.px(x0 + i, y, 0); if (r === 'e' || r === 's') img.px(x0 + 15 - i, y, 0); }
        if (r === 'w' || r === 's') lift(img, x0 + k, y, -1); if (r === 'e' || r === 's') lift(img, x0 + 15 - k, y, 1); } });
    eyes(img, W, 1);
  }, hang()),

  // a hoisted bell's headstock: dark oak, its lower arrises chamfered and its ends shaped up toward the gudgeons (each an iron pin in a
  // round boss, strapped round the end); in the middle frame the canon straps: two iron straps bolted down its face where the bell hung
  mk('fop_bell_yoke', "Bell's headstock: shaped oak, gudgeons at its ends, canon straps bolted down its middle", 24, OL, (img, n, W, T) => {
    const YK = [E.bronze[0], E.wood[0], E.wood[1], E.wood[2], E.wood[3]];
    bevel(img, W, YK, 3.8, { lip: 0.8 });
    body(img, 0, W, 3, 24, YK, (x, y) => 2 + (y === 3 ? 0.6 : y === 21 ? -0.6 : y === 22 ? -1.2 : y === 23 ? -2 : 0)); oakGrain(img, 0, W, 5, 21, 111, -0.8);
    T((x0, r, t) => { const v = variant(t, n); if (r === 'm' && v === 1) for (let i = 4; i < 12; i++) lift(img, x0 + i, 14, -1);
      if (r === 'c' || r === 's') for (const sx0 of [x0 + 2, x0 + 10]) { for (let y = 3; y < 24; y++) for (let i = 0; i < 3; i++) P(img, sx0 + i, y, IR, 2 + (i === 2 ? 0.8 : i === 0 ? -0.6 : 0) + (y === 3 ? 0.8 : 0) - (y === 23 ? 0.8 : 0)); for (const y of [7, 13, 19]) { P(img, sx0 + 1, y, IR, 4); P(img, sx0 + 1, y + 1, IR, 1); } }
      if (r !== 'w' && r !== 'e') return; const east = r === 'e', at = (i) => (east ? x0 + 15 - i : x0 + i);
      // the end shaped up toward the gudgeon: the foot rises over the outer 10 px
      for (let i = 0; i < 10; i++) { const cut = Math.round((10 - i) * 0.8); for (let y = 24 - cut; y < 24; y++) img.px(at(i), y, 0); if (cut) { lift(img, at(i), 23 - cut, -1.2); lift(img, at(i), 22 - cut, -0.6); } }
      // the strap round the end, and the gudgeon's boss and pin
      for (let y = 4; y < 16; y++) for (let i = 0; i < 6; i++) P(img, at(i), y, IR, 2 + ((east ? i === 0 : i === 5) ? 0.8 : 0) + (y === 4 ? 0.8 : 0) - (y === 15 ? 0.8 : 0));
      const cx = at(3), cy = 10; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const d = Math.hypot(i, j); if (d < 2.4) P(img, cx + i, cy + j, IR, d < 1 ? 4.4 : 3 + (i - j > 0 ? 0.6 : -0.6)); }
      bolt(img, at(east ? 2 : 1) - (east ? 1 : 0), 5, IR, 2.6); });
    ends(img, W, 3, 22); eyes(img, W, 1);
  }, hang()),

  // a chain-slung plank: one oak plank, an iron stirrup bent round each end (its eye at the top), the plank's ends in their own light
  mk('fop_slung_plank', 'Chain-slung plank: one oak plank in an iron stirrup at each end', 10, OL, (img, n, W, T) => {
    const SP = [E.bronze[0], Z.rust[0], E.wood[3], E.wood[4], E.wood[5]];
    bevel(img, W, SP, 3.6, { lip: 1.4 }); body(img, 0, W, 3, 10, SP, (x, y) => 2.2 + (y === 9 ? -1.4 : y === 8 ? -0.5 : 0)); oakGrain(img, 0, W, 4, 8, 121, -0.7);
    T((x0, r, t) => { const v = variant(t, n); if (r === 'm' || r === 'c') { P(img, x0 + [5, 10, 7][v], 5, SP, 1); P(img, x0 + [5, 10, 7][v] + 1, 5, SP, 1); } });
    for (const x of [1, W - 7]) for (let y = 1; y < 10; y++) for (let i = 0; i < 6; i++) { if (y < 5 && i > 0 && i < 5) continue; P(img, x + i, y, IR, 2 + (i === 5 ? 0.8 : i === 0 ? -0.6 : 0) + (y === 9 ? -0.8 : 0)); }
    eyes(img, W, 1); ends(img, W, 3, 10);
  }, hang()),
];
