// Gallowswood ledges, part D: ten hung on rope (the ropes come from the room painter, 4 px wide at x 2 and W - 6; for a single tile at x 2 and 10).
// rope_bridge | hung_plank | hung_log | rope_swing_seat | wicker_basket | iron_cage_top | hoist_plank | hung_beam | gangplank | lashed_raft
import { mk, rc, idx, hash, BK, WD, GR, LF, EA, ST, IR, WT, GL, MS, WX, VG, OL, cylT, cylBand, tubeI, postI, rope, wrapBand, moss, boards } from './_plats_kit.mjs';

// the x of each rope's foot on this tile (4 px wide): the west one at 2, the east one at 10 (a single tile) or W - 6 of the run
const feet = (x0, role) => (role === 's' ? [x0 + 2, x0 + 10] : role === 'w' ? [x0 + 2] : role === 'e' ? [x0 + 10] : []);
// a rope splice where a hanging rope meets the ledge: a knot block with a twist, 4 wide, rows y..y+h-1
const knot = (img, ex, y, h, b = 2.0) => { for (let j = 0; j < h; j++) for (let i = 0; i < 4; i++) img.px(ex + i, y + j, idx(WD, b + (((i + j) >> 1) % 2 ? 0.7 : -0.4) + (j === 0 ? 0.5 : j === h - 1 ? -1 : 0) + (i === 3 ? 0.3 : 0))); };
const OLH = BK[0];

export function partD() {
  const K = [];
  // 31. a rope bridge span: boards threaded on a foot rope, a lower guide rope with hanging loops, the rope ends knotted at the posts
  K.push(mk('rope_bridge_span', 'Rope bridge: boards on a foot rope and a guide rope', 14, OLH, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const px = x % 8; for (let j = 0; j < 4; j++) img.px(x, j, idx(WD, [3.3, 2.8, 2.2, 1.2][j] + (px === 7 ? -1.6 : px === 0 && j > 0 ? -0.3 : 0) + (hash(x >> 3, j, 4) < 0.2 ? -0.5 : 0))); }
    rope(img, 0, W, 4, WD, 3); for (let x = 3; x < W; x += 8) { img.px(x, 6, idx(WD, 3.4)); img.px(x + 1, 6, idx(WD, 2)); }
    for (let x = 0; x < W; x++) { const sag = Math.round(1.2 * Math.sin(((x % 16) / 16) * Math.PI)); rope(img, x, x + 1, 10 + sag - 1, WD, 2.4); }
    for (let x = 4; x < W; x += 8) for (let j = 6; j < 10; j++) img.px(x, j, idx(WD, 1.8 + (j % 2 ? 0.4 : 0)));
    T((x0, role) => { for (const ex of feet(x0, role)) { knot(img, ex, 0, 6, 2.0); knot(img, ex, 9, 3, 2.0); } });
  }));
  // 32. a single thick plank slung from two ropes: the ropes pass under it in a sling, the grain cracked, the ends bound with a strap
  K.push(mk('hung_plank', 'Plank slung from ropes in slings', 10, OLH, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) { const tn = [3.4, 3, 2.6, 2.3, 1.8, 1.2][j] + (hash((x + j * 5) >> 3, j, 3) < 0.2 ? -0.7 : 0) + (x > W - 4 ? 0.4 : 0); img.px(x, j, idx(WD, tn)); }
    T((x0, role, t) => { for (const ex of feet(x0, role)) rc(img, ex - 1, 0, 6, 6, (i, j) => idx(IR, j === 0 ? 4 : i === 0 ? 1.6 : i === 5 ? 4.2 : 2.8)); for (let i = 0; i < 10; i += 5) { img.px(x0 + 3 + i, 2, idx(WD, 0.6)); img.px(x0 + 4 + i, 3, idx(WD, 0.6)); }
      for (const ex of feet(x0, role)) { knot(img, ex, 0, 2, 2.0); for (let j = 2; j < 10; j++) { img.px(ex, j, idx(WD, 2)); img.px(ex + 1, j, idx(WD, 3.2)); img.px(ex + 2, j, idx(WD, 3.4 - (j > 7 ? 0.6 : 0))); img.px(ex + 3, j, idx(WD, 2.2)); } for (let i = 0; i < 4; i++) img.px(ex + i, 9, idx(WD, 1.4)); } });
  }));
  // 33. a log slung under two rope slings: the bark on, the ropes wrapped round it, their tails hanging
  K.push(mk('hung_log_slings', 'Bark-on log in two rope slings', 20, OLH, (img, n, W, T) => {
    cylBand(img, 0, W, 0, 16, BK, 3, { seed: 6, fur: 0.7, bot: (x) => (x < 2 ? 16 - (2 - x) * 3 : x > W - 3 ? 16 - (x - (W - 3)) * 3 : 16) });
    T((x0, role, t) => { if (t % 2) moss(img, x0 + 8, 1, 5); for (const ex of feet(x0, role)) { wrapBand(img, ex - 1, 0, 6, 17, WD, 2.1); for (let j = 17; j < 20; j++) { img.px(ex + 1, j, idx(WD, 3.4 - (j - 17) * 0.8)); img.px(ex + 2, j, idx(WD, 2.2)); } } });
  }));
  // 34. a swing seat: a thin board notched at both ends, the rope passing through a drilled hole and knotted under it
  K.push(mk('rope_swing_seat', 'Swing seat: board with drilled holes and knots', 12, OLH, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) { const e = Math.min(x, W - 1 - x); if (j > 0 && e < 2) continue; img.px(x, j, idx(WD, [3.5, 2.6, 1.4][j] + (hash(x >> 3, j, 2) < 0.15 ? -0.5 : 0))); }
    for (let x = 3; x < W - 3; x++) { img.px(x, 4, idx(WD, 1.2)); if (x > 5 && x < W - 6) img.px(x, 5, idx(WD, 0.8)); }
    T((x0, role) => { for (const ex of feet(x0, role)) { img.px(ex + 1, 1, idx(WD, 0.4)); img.px(ex + 2, 1, idx(WD, 0.4)); img.px(ex + 1, 2, idx(WD, 0.8)); img.px(ex + 2, 2, idx(WD, 0.8));
        for (let j = 4; j < 11; j++) { img.px(ex + 1, j, idx(WD, 3.2 - (j > 7 ? 0.6 : 0))); img.px(ex + 2, j, idx(WD, 2.2)); } rc(img, ex, 8, 4, 2, (i, j) => idx(WD, j === 0 ? 3.4 : 1.6)); } });
  }));
  // 35. a wicker basket: a withy rim to walk on, the body woven in basket-weave with upright stakes, rounded below, hung by rope bridles
  K.push(mk('wicker_basket', 'Wicker basket platform, rim and woven body', 26, OLH, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const d = Math.min(x, W - 1 - x), yb = 26 - (d < 4 ? Math.round(6 * Math.pow((4 - d) / 4, 1.4)) : 0);
      for (let j = 0; j < yb; j++) { let tn; if (j < 3) tn = [3.6, 3.2, 2.2][j] + ((x >> 2) % 2 ? 0.3 : 0); else { const cell = ((x >> 2) + (j >> 1)) % 2; tn = (cell ? 2.8 : 2.0) + (x % 4 === 3 ? 0.6 : x % 4 === 0 ? -0.5 : 0) - (j > yb - 4 ? 1 : 0) - (j > 12 ? 0.2 : 0); if (j % 2 === 0) tn -= 0.3; } img.px(x, j, idx(WD, tn)); } }
    T((x0, role) => { for (const ex of feet(x0, role)) { knot(img, ex, 0, 5, 2.0); for (let j = 5; j < 12; j++) { img.px(ex + 1, j, idx(WD, 3.4)); img.px(ex + 2, j, idx(WD, 2.4)); } } });
  }));
  // 36. the top of an iron cage: a cap plate to stand on, bars hanging from it, a hoop and a lock plate; empty
  K.push(mk('iron_cage_top', 'Iron cage top: cap plate, bars, hoop, lock plate', 22, OLH, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 4; j++) img.px(x, j, idx(IR, [4.2, 3.4, 2.6, 1.6][j] + (x % 16 === 15 ? -1 : 0)));
    for (let x = 0; x < W; x++) for (let j = 4; j < 19; j++) { const b = x % 4; if (b < 2) img.px(x, j, idx(IR, b === 0 ? 2 : 3.6 - (j > 16 ? 0.8 : 0))); }
    for (let x = 0; x < W; x++) for (let j = 19; j < 22; j++) img.px(x, j, idx(IR, [4, 3, 1.4][j - 19]));
    T((x0, role, t) => { for (const bx of [x0 + 5, x0 + 11]) { img.px(bx, 1, IR[5]); img.px(bx + 1, 1, IR[4]); img.px(bx, 20, IR[5]); }
      if (t % 2) { rc(img, x0 + 4, 8, 8, 8, (i, j) => idx(IR, j === 0 ? 4.4 : i === 0 ? 1.6 : i === 7 ? 4 : 2.6)); rc(img, x0 + 7, 11, 2, 3, IR[0]); img.px(x0 + 7, 10, IR[5]); }
      for (const ex of feet(x0, role)) { rc(img, ex, 0, 4, 3, (i, j) => idx(IR, j === 0 ? 5 : i === 3 ? 4.4 : i === 0 ? 1.4 : 3)); img.px(ex + 1, 1, IR[0]); img.px(ex + 2, 1, IR[0]); } });
  }));
  // 37. a mill hoist plank: a plank on a rope sling with a wooden pulley block and iron sheave hanging at the west end, its hook blunt and shut
  K.push(mk('hoist_plank_block', 'Hoist plank with a pulley block and hook', 14, OLH, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) img.px(x, j, idx(WD, [3.2, 2.8, 2.4, 1.9, 1.2][j] + (x % 16 === 7 ? -0.8 : 0) + (hash(x >> 3, j, 5) < 0.18 ? -0.5 : 0)));
    for (let x = 0; x < W; x++) { if (x % 16 < 3 || x % 16 > 12) { img.px(x, 5, idx(IR, 2.4)); } }
    T((x0, role) => { if (role === 'w' || role === 's') { for (let j = 5; j < 12; j++) for (let i = 0; i < 7; i++) { const d = i === 0 || i === 6; img.px(x0 + 6 + i - 1, j, idx(WD, d ? 1.2 : 2.6 + (i > 4 ? 0.6 : 0) - (j > 9 ? 0.6 : 0))); } for (let j = 7; j < 12; j++) for (let i = 0; i < 5; i++) { const dd = Math.hypot(i - 2, j - 9); if (dd < 2.6) img.px(x0 + 5 + i, j, dd > 1.7 ? idx(IR, 3.4 + (i > 2 ? 1 : 0)) : idx(IR, 1)); }
          img.px(x0 + 8, 12, idx(IR, 4)); img.px(x0 + 8, 13, idx(IR, 3)); img.px(x0 + 7, 13, idx(IR, 2)); img.px(x0 + 9, 13, idx(IR, 4)); }
      for (const ex of feet(x0, role)) { knot(img, ex, 0, 3, 2.0); } });
  }));
  // 38. a squared beam hoisted from a tree: part-bark on its upper edge, three turns of sling rope round it at each rope, tenon notch at one end
  K.push(mk('hung_beam_tree', 'Squared beam in rope slings, bark left on its edge', 18, OLH, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 14; j++) { let R = WD, tn = j < 3 ? 3 - j * 0.2 : j < 11 ? 2.2 : 1.4; if (j < 2 && hash(x >> 2, 4, 2) < 0.6) { R = BK; tn = 3.4; } if (j > 2 && j < 11 && hash((x + j * 2) >> 3, j >> 1, 5) < 0.2) tn -= 0.6; if (j === 13) tn = 0.6; img.px(x, j, idx(R, tn)); }
    T((x0, role, t) => { for (const ex of feet(x0, role)) { wrapBand(img, ex - 1, 0, 6, 15, WD, 2.1); for (let j = 15; j < 18; j++) { img.px(ex, j, idx(WD, 3 - (j - 15) * 0.7)); img.px(ex + 2, j, idx(WD, 2.2)); } }
      if (role === 'e' || role === 's') for (let j = 4; j < 10; j++) for (let i = 0; i < 3; i++) img.px(x0 + 13 + i, j, idx(WD, 0.4)); });
  }));
  // 39. a gangway: a thick board with cleats worn into its face, iron bands at the ends, a sagging bridle rope slung under it, a hook at each end
  K.push(mk('hung_gangway', 'Gangway board with cleats, bands and a bridle rope', 16, OLH, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) { const cleat = x % 6 < 2; img.px(x, j, idx(WD, [3.2 - (cleat ? 0.5 : 0), 2.8, 2.4, 2, 1.6, 1][j] + (hash(x >> 3, j, 3) < 0.16 ? -0.5 : 0))); }
    for (let x = 0; x < W; x++) { const s = Math.round(3 * Math.sin((x / (W - 1)) * Math.PI)); rope(img, x, x + 1, 8 + s - 1, WD, 2.6); }
    T((x0, role) => { for (const ex of feet(x0, role)) { rc(img, ex - 1, 0, 6, 6, (i, j) => idx(IR, j === 0 ? 4.2 : i === 0 ? 1.6 : i === 5 ? 4.4 : 2.8)); img.px(ex + 1, 2, IR[5]); img.px(ex + 2, 3, IR[1]); for (let j = 6; j < 12; j++) { img.px(ex + 1, j, idx(WD, 3 - (j - 6) * 0.2)); img.px(ex + 2, j, idx(WD, 2)); } img.px(ex + 1, 12, idx(IR, 3.4)); img.px(ex + 2, 12, idx(IR, 4)); img.px(ex + 2, 13, idx(IR, 2)); img.px(ex + 3, 13, idx(IR, 3)); img.px(ex + 3, 12, idx(IR, 2.4)); } });
  }));
  // 40. a raft of three logs hung level: peeled logs one above the other, butt joints staggered, cross lashings at the ropes and between
  K.push(mk('lashed_raft', 'Three peeled logs lashed in a raft, hung level', 26, OLH, (img, n, W, T) => {
    for (let r = 0; r < 3; r++) { const y0 = r * 8 + (r ? 1 : 0); cylBand(img, 0, W, y0, 9, WD, 2.5 - r * 0.2, { seed: 21 + r, sh: r * 7, fur: 0.35, hi: null, bot: (x) => 9 });
      const cut = (r * 29 + 19) % (W > 20 ? W - 8 : 8) + 3; if (r > 0 || W > 20) for (let j = 0; j < 9; j++) { img.px(cut, y0 + j, idx(WD, 0.4)); img.px(cut + 1, y0 + j, idx(WD, 3.6 - (j > 5 ? 1 : 0))); } }
    T((x0, role, t) => { const xs = role === 'm' || role === 'a' || role === 'c' ? [x0 + 7] : feet(x0, role).map((e) => e - 1); for (const ex of xs) { wrapBand(img, ex, 0, 6, 25, WD, 2.1); for (let j = 3; j < 25; j += 8) { img.px(ex + 1, j, idx(WD, 4)); img.px(ex + 4, j + 1, idx(WD, 1)); } } });
  }));
  return K;
}
