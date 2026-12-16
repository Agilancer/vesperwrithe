// Drowned Wharf ledges (14): ten held up from below or from the wall, four slung on chains (ENV.iron). Keys whp_.
// ROSTER
//  A (held)   whp_pier_head        tarred deal deck, plank butts, a stringer; a bleached pile stub on a stone corbel, knee braces
//             whp_landing_stage    boards along a bearer on grown-oak knees bolted to the wall
//             whp_netloft_gallery  a narrow gallery on joist ends, a drying net swagged between them with corks
//             whp_quay_coping      a bullnosed granite coping, cramps at its joints, horn cleats on its face, a greened course under
//             whp_barge_gunwale    a moored barge's cap rail, rubbing strake and tarred clinker, copper on the bottom, ends curving up
//  B (held)   whp_crane_catwalk    iron grating on a channel, triangular iron brackets with wall plates
//             whp_crib_top         a log crib's top: squared stretchers, header ends with rubble between
//             whp_fish_crates      a stack of slatted fish crates, fish and weed in the gaps
//             whp_mooring_dolphin  a cluster of bleached piles bound with chain, barnacled and weeded below the tide line
//             whp_hull_plank       a salvaged clinker strake on iron hanging knees
//  C (chains) whp_chain_pallet     a cargo pallet in a rope sling under the hoist chains
//             whp_chain_gangplank  a gangplank slung on chains, battens under it, iron-strapped ends
//             whp_chain_sluice_leaf the top of a lifted sluice-gate leaf: iron-capped oak, iron bands, wet and weeded below
//             whp_chain_basket_rack a slatted rack with willow creels slung under it
import { mk, slab, fillR, rc, gl, idx, hash, P, h3, legRole, bolt, plate, brace, post, grain, endOn, ropeV, ropeH, barn, cylT,
  TAR, WD, GM, BL, RG, IR, RU, ST, LF, GR, SL, BN, WA, CL, CU, OL } from './_plats_kit.mjs';

export const ITEMS = [];

// 1. a pier head: the worn tops of the deck planks, their tarred butts in a row, the stringer they are spiked to; under the ends and
// the middle a cap-beam end on a bleached pile stub, two knee braces from the pile to the cap, the stub stood on a stone corbel
ITEMS.push(mk('whp_pier_head', 'Pier head: deck on a pile stub, knee braces, stone corbel', 44, OL, (img, n, W, T) => {
  fillR(img, 0, W, 0, [4.3, 3.4], WD);
  for (let x = 0; x < W; x++) { const u = x % 8, k = Math.floor(x / 8), bt = 2.1 + (h3(k, 1, 3) < 0.35 ? -0.4 : h3(k, 1, 3) > 0.8 ? 0.3 : 0);
    for (let y = 2; y < 8; y++) { let t = bt; if (y === 2) t = bt + 0.9; if (u === 7) t += 0.5; if (y === 7) t = bt - 1.1; if (u === 0) P(img, x, y, TAR, y === 2 ? 1.2 : 0.4); else P(img, x, y, WD, t); }
    if (u === 4 && h3(k, 2, 3) < 0.6) { P(img, x, 4, WD, bt - 0.9); P(img, x, 5, WD, bt - 0.9); } }
  fillR(img, 0, W, 8, [3.6, 2.6, 2.6, 2.4, 2.4, 2.2, 1.6, 0.8], TAR);
  T((x0, role, t) => { grain(img, x0 + 1, x0 + 15, 10, 14, TAR, 2.5, t * 7 + 1, 2); bolt(img, x0 + 7, 10, IR, 2.6);
    if (!legRole(role)) return;
    const cx = x0 + 8;
    endOn(img, cx - 7, 16, 14, 8, WD, 2.2, t + 3);                                                      // the cap-beam end
    post(img, cx - 4, 24, 37, 8, WD, 1.9, (i, y) => (y < 27 ? 0.3 : y > 33 ? -0.5 : 0));                // the pile stub, weathered
    for (let y = 26; y < 33; y++) if (y % 3 !== 1) { P(img, cx - 1, y, GM, 1.6); }                      // the bleached split down its face
    for (let y = 29; y < 32; y++) P(img, cx + 2, y, WD, 1);
    barn(img, cx - 3, 34, 0.6);
    brace(img, cx - 7, 24, cx - 5, 32, 2, WD, 1.7); brace(img, cx + 4, 32, cx + 6, 24, 2, WD, 2.2);    // knee braces, pile to cap
    for (let j = 0; j < 7; j++) { const ins = j < 3 ? 0 : (j - 2); for (let i = ins; i < 14 - ins; i++) P(img, cx - 7 + i, 37 + j, ST, (j === 0 ? 4.4 : j === 1 ? 3.6 : j === 6 || (j > 2 && i === ins) ? 1.4 : 3) + (i === 13 - ins ? 0.6 : 0)); } });   // the corbel, chamfered under
}));

// 2. a landing stage along the quay wall: boards laid along a tarred bearer, carried on grown-oak knees, each knee's upright arm
// bolted to the wall and its arm under the bearer, the crook between them the curve of the branch it grew from
ITEMS.push(mk('whp_landing_stage', 'Landing stage on grown-oak knees bolted to the wall', 34, OL, (img, n, W, T) => {
  slab(img, n, [4.4, 3.4, 2.8, 2.6, 2.4, 1.6], WD);
  fillR(img, 0, W, 6, [2.8, 2.2, 2, 1.8, 0.8], TAR);
  T((x0, role, t) => { const bx = x0 + 3 + Math.floor(h3(t, 1, 9) * 10); for (let y = 2; y < 6; y++) { P(img, bx, y, WD, 1); P(img, bx + 1, y, WD, 3.4); }   // a butt in the edge board
    grain(img, x0, x0 + 16, 2, 5, WD, 2.6, t + 11, 2); bolt(img, x0 + 8 - (t % 2) * 4, 7, IR, 2.4);
    if (!legRole(role)) return;
    // the knee: an upright arm (6 wide) and a top arm under the bearer, the throat a concave curve between them
    const knee = (xa, dir) => { for (let y = 11; y < 34; y++) { const v = y - 11, lim = v < 3 ? 13 : Math.round(6 + 7 * (1 - Math.min(1, (v - 3) / 15)) ** 2);
        for (let u = 0; u < lim; u++) { const x = xa + dir * u, edge = u === lim - 1, wall = u === 0; let tt = 2.2 + (v === 0 ? 0.9 : 0);
          if (dir > 0 ? edge : wall) tt += 0.7; if (dir > 0 ? wall : edge) tt -= 0.8; if (y === 33) tt = 1; if (edge && v > 2) tt += dir > 0 ? 0 : -0.3; P(img, x, y, WD, tt); } }
      for (let y = 15; y < 30; y += 5) P(img, xa + dir * (2 + (y % 2)), y, WD, 1.3);                     // the grain following the bend
      bolt(img, xa + dir * 2 - (dir < 0 ? 1 : 0), 21, IR, 2.6); bolt(img, xa + dir * 2 - (dir < 0 ? 1 : 0), 28, IR, 2.6); bolt(img, xa + dir * 9 - (dir < 0 ? 1 : 0), 11, IR, 2.6); };
    if (role === 'w') knee(x0 + 2, 1); else if (role === 'e') knee(x0 + 13, -1); else { knee(x0 + 8, 1); knee(x0 + 7, -1); } });
}));

// 3. a net-loft gallery: weathered boards on a tarred fascia, the joist ends showing under it every 16, a tarred net hung out to dry
// between them in swags with a cork at the bottom of each
ITEMS.push(mk('whp_netloft_gallery', 'Net-loft gallery on joist ends, a net hung to dry', 24, OL, (img, n, W, T) => {
  slab(img, n, [3.4, 2.4, 1.6], GM);
  fillR(img, 0, W, 3, [2.8, 2.2, 2.2, 1.8, 0.8], TAR);
  T((x0, role, t) => {
    grain(img, x0, x0 + 16, 4, 7, TAR, 2.2, t + 21, 2);
    endOn(img, x0 + 4, 8, 8, 9, WD, 2.2, t + 5);
    // the net: from this joist's end to the next one east (x0 + 12 .. x0 + 20), and arriving from the last one west (x0 - 4 .. x0 + 4)
    const swag = (x) => { const u = (((x - x0 - 12) % 16) + 16) % 16; if (u > 7) return -1; return Math.round(10 + 11 * Math.sin((Math.PI * (u + 0.5)) / 8)); };
    for (let x = x0; x < x0 + 16; x++) { const u = x - x0; if ((u > 3 && u < 12) || (u <= 3 && (role === 'w' || role === 's')) || (u >= 12 && (role === 'e' || role === 's'))) continue;
      const lo = swag(x); if (lo < 0) continue;
      for (let y = 10; y <= lo; y++) { const a = (x + y) % 3, b = (x - y + 30) % 3; if (y === lo) P(img, x, y, BL, 2.2); else if (a === 0 || b === 0) P(img, x, y, BL, a === 0 && b === 0 ? 1.8 : 1.1); } }
    if (role === 'm' || role === 'w' || role === 'c') gl(img, x0 + 14, 20, '.ab.|cdde|.ff.', { a: WD[4], b: WD[5], c: WD[2], d: WD[3], e: WD[4], f: WD[2] });
    if (role === 'm' || role === 'e' || role === 'c') gl(img, x0 - 2, 20, '.ab.|cdde|.ff.', { a: WD[4], b: WD[5], c: WD[2], d: WD[3], e: WD[4], f: WD[2] });
  });
}));

// 4. the coping of the quay wall: a bullnosed granite cap, dog-bone iron cramps let into its face across the joints, horn cleats for
// the boats' lines on the face below the walking line, and one course of the wall under it greened by the tide
ITEMS.push(mk('whp_quay_coping', 'Bullnosed quay coping with cramps and horn cleats', 22, OL, (img, n, W, T) => {
  slab(img, n, [5.6, 5, 4.2, 3.6, 3.4, 3.4, 3.2, 3.2, 3, 1.4], ST, (x, y) => (x % 16 === 0 && y > 1 && y < 9 ? -2 : x % 16 === 15 && y > 1 && y < 9 ? 0.6 : 0));
  for (let x = 0; x < W; x++) for (let y = 10; y < 21; y++) { const xi = (x + 8) % 16, q = hash(Math.floor((x + 8) / 16), 1, 31); let t = 2.6 + (q < 0.4 ? -0.3 : 0.2) + (y === 10 ? 0.6 : 0) + (xi === 15 ? 0.5 : 0);
    if (xi === 0 || y === 20) { P(img, x, y, ST, 1.2); continue; }
    const top = 15 + Math.floor(hash(x >> 2, 7, 33) * 3); if (y >= top) P(img, x, y, SL, y === top ? 1.8 : y > 18 ? 1 : 1.4); else P(img, x, y, ST, t); }
  fillR(img, 0, W, 21, [0.8], ST);
  T((x0, role, t) => {
    // a dog-bone cramp across the joint at the tile's west edge: one half in this tile, the other in the last
    const cramp = (x, half) => { for (let i = 0; i < 4; i++) { const xx = half ? x + i : x - 1 - i; P(img, xx, 3, IR, 2.6); P(img, xx, 4, IR, 1.4); } const e = half ? x + 3 : x - 4; P(img, e, 2, IR, 3); P(img, e, 5, IR, 1); };
    if (role !== 'w' && role !== 's') cramp(x0, 1); if (role !== 'e' && role !== 's') cramp(x0 + 16, 0);
    if (!legRole(role)) return;
    // a horn cleat: a base on the face, its stem, the horned bar lit on top
    const cx = x0 + 8; gl(img, cx - 5, 5, '.abbbbbbbc.|deeeeeeeeef|..gh..gh..|..ij..ij..', { a: IR[3], b: IR[4], c: IR[5], d: IR[1], e: IR[2], f: IR[3], g: IR[2], h: IR[3], i: IR[1], j: IR[2] });
    for (let j = 0; j < 5; j++) { P(img, cx + 1, 9 + j, RU, j < 3 ? 1.4 : 0.8); if (j < 3) P(img, cx, 9 + j, RU, 0.8); } });
}));

// 5. a moored barge's gunwale: an oak cap rail, the tarred sheer strake, a bleached rubbing strake, clinker strakes going down dark
// and wet, copper sheathing on the bottom; at the ends of the run the hull sweeps up into bow and stern; a rope fender hung amidships
ITEMS.push(mk('whp_barge_gunwale', 'Barge gunwale: cap rail, rubbing strake, clinker, copper bottom', 40, OL, (img, n, W, T) => {
  const bottom = (x) => { const d = Math.min(x, W - 1 - x); return d >= 16 ? 39 : Math.round(39 - 22 * ((16 - d) / 16) ** 1.6); };
  for (let x = 0; x < W; x++) { const b = bottom(x);
    for (let y = 0; y <= b; y++) { let R = TAR, t;
      if (y < 4) { R = WD; t = [4.3, 3.6, 2.8, 1.4][y]; }
      else if (y < 9) t = y === 4 ? 0.6 : y === 5 ? 3.2 : 2.4 - (y === 8 ? 0.8 : 0);
      else if (y < 13) { R = GM; t = [2.8, 3.2, 2.2, 0.9][y - 9]; }
      else { const s = (y - 13) % 6; t = s === 0 ? 0.4 : s === 1 ? 3 : 2 - (y > 24 ? 0.4 : 0); if (y > 19 && hash(x >> 2, y >> 1, 41) < 0.25 && s > 1) { R = SL; t = 1.2; } }
      if (y >= 33 || y >= b - 2) { R = CU; t = y === b ? 0 : x % 12 === 0 ? 0 : (y === 33 || y === b - 2) && x % 4 === 1 ? 1 : 0; }
      if (y === b && R !== CU) t = 0.4;
      if (x === W - 1 && y > 3) t += 0.5; if (x === 0 && y > 3) t -= 0.6;
      P(img, x, y, R, t); } }
  for (let x = 2; x < W - 2; x += 4) if (bottom(x) > 18) P(img, x, 18, IR, 2.4);                            // clench nails along a land
  T((x0, role, t) => { grain(img, x0, x0 + 16, 6, 8, TAR, 2.4, t + 31, 1); if (role === 'm' || role === 'w' || role === 'e') return;
    // a rope fender over the side: the lanyard from the rail, the fat woven fender against the strakes
    const fx = x0 + 8; for (let y = 1; y < 12; y++) { P(img, fx - 1, y, RG, 1.4 + (y % 3 === 0 ? 0.8 : 0)); P(img, fx, y, RG, 2.6); }
    for (let y = 12; y < 26; y++) { const v = y - 12, w = v < 2 || v > 11 ? 6 : 8, xs = fx - (w >> 1); for (let i = 0; i < w; i++) P(img, xs + i, y, RG, 2.1 + cylT(i, w) + (v % 3 === 2 ? -0.7 : v % 3 === 0 ? 0.3 : 0) - (v === 13 ? 1 : 0)); } });
}));
