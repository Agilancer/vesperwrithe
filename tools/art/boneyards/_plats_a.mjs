// The Bone Yards ledges, part a. Roster of the group (18 kinds, keys byp_):
//  held at the wall (13)
//   a  byp_ledger_corbels    slate ledger, a marginal inscription on its chamfer, on stepped freestone corbels
//   a  byp_memento_cornice   freestone cornice of a mausoleum: cyma, frieze with a winged soul effigy, scrolled consoles
//   a  byp_lych_tiebeam      oak tie-beam of a lych-gate, raised lettering, curved brackets on short wall posts and corbels
//   a  byp_charnel_shelf     oak bone-house shelf, skulls and long-bone ends stacked in its open face, forged wall brackets
//   a  byp_slate_pent        slate pent of the watch-house: lead roll, three courses, oak fascia, forged brackets
//   a  byp_flushwork_offset  set-off: freestone weathering, a flint-and-freestone chequer, roll moulding, ballflower corbels
//   a  byp_pyre_grate        riveted iron pyre grate, ash and charcoal on its bars, solid cast brackets on wall plates
//   b  byp_tile_creasing     clunch coping, two courses of tile creasing, a round-arched clunch corbel table
//   b  byp_interlace_lintel  a reused cross-shaft as a lintel: a sharp two-strand interlace, chamfered corbels
//   b  byp_bone_frieze       limewashed ossuary shelf, skulls and crossed bones set in its frieze, bone-end corbels
//   b  byp_cast_balcony      Gothic cast-iron catacomb gallery: pierced quatrefoil fascia, openwork scroll brackets
//   b  byp_flint_corbelling  worn freestone capping over three oversailing courses of knapped flint
//   b  byp_chalk_shelf       a shelf of bedrock chalk in a grave cut, a seam of black flint nodules, blocky underside
//  on chains (5, ENV.iron chains to eye plates at x 2..5 and W-6..W-3)
//   c  byp_chain_yew_limb    a churchyard yew limb slung in iron collars, flaking fluted bark, worn top
//   c  byp_chain_coped_slab  a coped freestone coffin lid hoisted in iron clamp shoes, nailhead on its chamfer
//   c  byp_chain_coffin_cradle  an elm coffin in an iron cradle: lid moulding, iron grips, a tin breastplate at the head
//   c  byp_chain_grave_boards   two weathered deal grave boards in iron stirrups, hoop-iron end bands, clay
//   c  byp_chain_spoil_skip  a riveted iron spoil skip for deep graves: rolled rim, cover straps, dried clay
import { mk, gl, hash, idx, LM, BN, EA, WD, AS, IR, BK, ST, DP, OL, variant, letters, ironBracket } from './_plats_kit.mjs';
export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));

// a stepped corbel seen front-on, centred on cx: each step narrower, its top row in the shadow of the step above, lit east
export function stepCorbel(img, cx, y, R, b, widths = [12, 8, 5], sh = 4) {
  widths.forEach((w, s) => { const x0 = cx - (w >> 1), last = s === widths.length - 1;
    for (let j = 0; j < sh; j++) for (let i = 0; i < w; i++) { if (last && j === sh - 1 && (i === 0 || i === w - 1)) continue;
      let t = b - s * 0.3; if (j === 0) t -= 0.9; else if (j === sh - 1) t -= 0.4; if (i === w - 1 && j > 0) t += 0.7; else if (i === 0 && j > 0) t -= 0.5; P(img, x0 + i, y + s * sh + j, R, t); } });
}
// a scrolled console seen front-on: straight sides, 7 wide and 9 tall, a big roll under the cornice, a sunk leaf down its face, a smaller
// roll at a flat foot (no taper: a tapered pendant under a ledge reads as a tooth)
function consoleF(img, cx, y, R, b) {
  const x0 = cx - 3; for (let j = 0; j < 9; j++) for (let i = 0; i < 7; i++) { let t = b;
    if (j === 0) t -= 1; else if (j === 1 || j === 2) t += i === 6 ? 1 : i === 0 ? -0.4 : 0.6 - (j === 2 ? 0.6 : 0);      // the top roll
    else if (j >= 6) t += j === 6 ? 0.7 : j === 8 ? -0.7 : 0;                                                      // the foot roll
    else if (i === 3) t -= 0.8; else if (i === 4) t += 0.3;                                                        // the leaf rib
    if (i === 6 && j > 2) t += 0.5; if (i === 0 && j > 0) t -= 0.5; P(img, x0 + i, y + j, R, t); }
  for (const vx of [x0 + 1, x0 + 4]) P(img, vx + 1, y + 2, R, b - 1.1);                                       // the volute eyes
  P(img, x0 + 3, y + 7, R, b - 1);
}
// a solid cast-iron bracket: a wall plate with two bolts, a web filling the quarter-round between plate and arm, a lit rim
function castBracket(img, x, y, w, h, dir) {
  for (let j = 0; j < h; j++) { P(img, x, y + j, IR, 2.2); P(img, x + dir, y + j, IR, dir > 0 ? 3 : 1.6); }
  P(img, x, y + 2, IR, 4); P(img, x, y + h - 3, IR, 4);
  for (let j = 0; j < h - 1; j++) for (let i = 2; i < w; i++) { const fx = (i - 1) / (w - 1), fy = j / (h - 1), e = 1 - fx - fy * 0.95;
    if (e >= 0) { let t = 1.8; if (j === 0) t = 3.2; else if (e < 0.13) t = dir > 0 ? 3 : 2.6; else if (e > 0.3 && e < 0.42) t = 1.2; P(img, x + dir * i, y + j, IR, t); } }
}

export const ITEMS = [
  // 1 -- a slate ledger slab set out on corbels; its bevelled edge carries the marginal inscription the old ledgers have
  mk('byp_ledger_corbels', 'slate ledger with a lettered chamfer on stepped freestone corbels', 21, OL, (img, n, W, T) => {
    const tone = [4, 3.1, 3, 2.9, 2.8, 2.1, 1.9, 0.8];
    for (let x = 0; x < W; x++) for (let y = 0; y < 8; y++) { let t = tone[y]; const i = x & 15;
      if (y === 5 || y === 6) t += hash(i >> 2, y, 3) < 0.35 ? -0.45 : 0;
      if (y > 0 && x === 0) t -= 1.2; if (y > 0 && x === W - 1) t += 0.7; P(img, x, y, IR, t); }
    T((x0, r, t) => { const v = variant(t, n), lc = idx(IR, 1.3);
      if (r === 'w' || r === 's') { gl(img, x0 + 2, 1, '.x.|xxx|.x.', { x: lc }); letters(img, x0 + 6, 2, r === 's' ? 7 : 9, lc, 10 + t); }
      else letters(img, x0 + 2, 2, r === 'e' ? 8 : 12, lc, 30 + t * 3 + v);
      if (r !== 'w' && r !== 's') P(img, x0, 3, IR, 1.3);
      if (hash(t, 7, 5) < 0.5 && r !== 's') { const cx = x0 + 4 + Math.floor(hash(t, 8, 5) * 8); P(img, cx, 6, IR, 1); P(img, cx + 1, 6, IR, 1); P(img, cx + 1, 5, IR, 3); }
      if (r === 'w' || r === 'e' || r === 'c' || r === 's') stepCorbel(img, r === 'w' ? x0 + 6 : r === 'e' ? x0 + 9 : x0 + 8, 8, LM, 1.6);
    });
  }),

  // 2 -- the cornice of a mausoleum front: top fillet, cyma, a frieze with a winged soul effigy, consoles under it
  mk('byp_memento_cornice', 'freestone cornice, frieze with a winged soul effigy, corbelled bed mould', 24, OL, (img, n, W, T) => {
    const tone = [2.9, 2.2, 0.9, 1.2, 2.2, 1.9, 0.6];
    for (let x = 0; x < W; x++) { tone.forEach((t, y) => P(img, x, y, LM, t + (y > 0 && x === 0 ? -0.7 : y > 0 && x === W - 1 ? 0.5 : 0)));
      for (let y = 7; y < 17; y++) { const i = x & 15; let t = 1.5; if (y === 7) t = 0.9; if (y === 16) t = 0.9; if (i === 15 && y > 7 && y < 16) t = 0.9; if (i === 0 && y > 7 && y < 16) t = 1.9;
        if (x === 0) t -= 0.7; if (x === W - 1) t += 0.5; P(img, x, y, LM, t); } }
    T((x0, r, t) => { const v = variant(t, n), L = (x, y, tt) => P(img, x0 + x, y, LM, tt);
      if (r === 'c' || r === 's') {
        gl(img, x0 + 5, 8, '..hhh.|.bbbhh|bbbbbh|bddbdd|bddbdd|.bbnbb|..ttt.', { h: idx(LM, 2.6), b: idx(LM, 2), d: idx(LM, 0.4), n: idx(LM, 0.7), t: idx(LM, 1.2) });
        for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const yy = 9 + k * 2, len = 4 - k; for (let q = 0; q < len; q++) { const xx = s < 0 ? 4 - q : 11 + q; L(xx, yy, s > 0 ? 2.4 : 2.1); L(xx, yy + 1, 0.8); } }
      } else if (v === 1) {
        gl(img, x0 + 4, 8, '..dddd..|.d....d.|d.hhhh.d|d..hh..d|d..hh..d|d.hhhh.d|.d....d.|..dddd..', { d: idx(LM, 0.8), h: idx(LM, 2.3) });
        L(7, 11, 1); L(8, 12, 1);
      } else if (r === 'm') {
        for (let y = 9; y < 15; y++) for (let x = 3; x < 13; x++) L(x, y, y === 9 || x === 3 ? 0.9 : y === 14 || x === 12 ? 2 : 1.35);
      }
      // the bed mould under the frieze: a cavetto and a roll, set back step by step at the returned ends (a corbelled course, built in)
      [[0.6, 1], [1.1, 2], [1.6, 3], [2.1, 4], [1.2, 5], [0.7, 6]].forEach(([tt, inset], j) => { for (let i = 0; i < 16; i++) { if ((r === 'w' || r === 's') && i < inset) continue; if ((r === 'e' || r === 's') && i > 15 - inset) continue;
        let q = tt; if ((r === 'w' || r === 's') && i === inset) q -= 0.5; if ((r === 'e' || r === 's') && i === 15 - inset) q += 0.4; L(i, 17 + j, q); } });
    });
  }),

  // 3 -- the tie-beam of a lych-gate with its text cut in raised letters; arch braces drop to short wall posts on corbels
  mk('byp_lych_tiebeam', 'oak lych-gate tie-beam, raised lettering, curved brackets on short wall posts and corbels', 26, OL, (img, n, W, T) => {
    const tone = [4, 3.2, 2.7, 2.6, 2.6, 2.5, 2.4, 2.3, 1.7, 1.2];
    for (let x = 0; x < W; x++) for (let y = 0; y < 10; y++) { const i = x & 15; let t = tone[y];
      if (y === 6 && (i < 12 || i > 13)) t -= 0.5; if (y === 2 && i > 3 && i < 9) t -= 0.4;
      if (y > 0 && x === 0) t -= 1; if (y > 0 && x === W - 1) t += 0.6; P(img, x, y, WD, t); }
    // under each end a short wall post on a stone corbel, and a solid curved oak bracket filling the corner between post and beam
    const post = (px, dir) => {
      for (let y = 10; y < 19; y++) for (let i = 0; i < 4; i++) P(img, px + i, y, WD, i === 0 ? 1.5 : i === 3 ? 3 : 2.3 + (y === 10 ? -0.7 : 0));
      for (let j = 0; j < 8; j++) { const reach = Math.round(9 * (1 - Math.pow(j / 8, 0.8))); for (let k = 1; k <= reach; k++) { const x = dir > 0 ? px + 3 + k : px - k;
        P(img, x, 10 + j, WD, j === 0 ? 1.4 : k === reach ? (dir > 0 ? 3.1 : 1.6) : k === reach - 1 ? 2.6 : 2.1); } }
      for (let y = 19; y < 22; y++) for (let i = -2; i < 6; i++) P(img, px + i, y, LM, y === 19 ? 0.9 : i === 5 ? 2.1 : i === -2 ? 1 : 1.5);
      for (let y = 22; y < 25; y++) for (let i = -1; i < 5; i++) { if (y === 24 && (i === -1 || i === 4)) continue; P(img, px + i, y, LM, y === 22 ? 0.9 : i === 4 ? 1.9 : i === -1 ? 1 : 1.4); }
      const pg = dir > 0 ? px + 6 : px - 3; P(img, pg, 12, WD, 3.8); P(img, pg + 1, 12, WD, 1.4);
    };
    T((x0, r, t) => { const v = variant(t, n);
      if (r === 'm' || (r === 'e' && n > 2) || v === 1) {
        const lx = r === 'e' ? x0 + 1 : x0 + 2, lw = r === 'e' ? 7 : 12, hi = idx(WD, 3.8); letters(img, lx, 3, lw, hi, 50 + t * 5 + v);
        for (let y = 5; y >= 3; y--) for (let x = lx + lw; x >= lx; x--) if (img.get(x, y) === hi && img.get(x - 1, y + 1) !== hi) P(img, x - 1, y + 1, WD, 1.8); }
      if (r === 'c') gl(img, x0 + 5, 2, '..hh..|.hbbh.|hbddbh|hbddbs|.sbbs.|..ss..', { h: idx(WD, 4), b: idx(WD, 3), d: idx(WD, 1.4), s: idx(WD, 1.6) });
      if (r === 'w') post(x0 + 2, 1); if (r === 'e') post(x0 + 10, -1);
      if (r === 's') stepCorbel(img, x0 + 8, 10, LM, 1.5, [12, 8, 5], 4);
    });
  }),

  // 4 -- the bone-house shelf: an oak trough open to the front, the skulls and long-bone ends stacked in it the way charnel is kept
  mk('byp_charnel_shelf', 'oak charnel shelf, skulls and long-bone ends, forged wall brackets', 28, OL, (img, n, W, T) => {
    const top = [4, 3.1, 2.6, 1.1], bot = [3, 2.4, 2.2, 1.2];
    for (let x = 0; x < W; x++) { top.forEach((t, y) => P(img, x, y, WD, t + (y > 0 && x === 0 ? -0.8 : 0))); bot.forEach((t, y) => P(img, x, 16 + y, WD, t + (x === 0 ? -0.8 : 0)));
      for (let y = 4; y < 16; y++) P(img, x, y, EA, y === 4 ? 0 : 1 + (y > 13 ? -0.5 : 0)); }
    for (const ex of [0, W - 2]) for (let y = 1; y < 20; y++) { P(img, ex, y, WD, 1.9); P(img, ex + 1, y, WD, 3); }     // the end boards
    const skull = (x, y, turn) => gl(img, x, y, turn ? '.sbbh...|sbbbbhh.|sbbbbbh.|sdbbbddb|sbbbbdd.|.sbbbb..|..sbs...' : '..sbbh..|.sbbbhh.|sbbbbbhb|sddbbddb|sddsbdds|.sbbnbs.|..sbbs..',
      { h: idx(BN, 1.9), b: idx(BN, 1.2), s: idx(BN, 0.4), d: idx(EA, 0), n: idx(EA, 0) });
    const knob = (x, y) => gl(img, x, y, '.bh|sbb|.s.', { h: idx(BN, 1.8), b: idx(BN, 1.1), s: idx(BN, 0.3) });
    // the long bones lie with their heads out, packed across the trough floor; the skulls sit on them, a few to a tile
    T((x0, r, t) => { const v = variant(t, n), lo = r === 'w' || r === 's' ? 2 : 1, hi = r === 'e' || r === 's' ? 12 : 13;
      for (let x = lo; x + 2 <= hi; x += 3) knob(x0 + x, 13 - ((x + t) % 2));
      for (let x = lo; x + 2 <= hi; x += 3) if (hash(t * 7 + x, 3, 71) < 0.5) knob(x0 + x + 1, 10 + ((x + t) % 2));
      const sx = [3, 7, 4][v] + (r === 'w' ? 1 : r === 'e' ? -2 : 0); skull(x0 + sx, 5 + (v === 1 ? 1 : 0), v === 1 && hash(t, 9, 3) < 0.5);
      if (v === 0 && r !== 's') skull(x0 + sx + 8 > x0 + 9 ? x0 + 10 : x0 + sx + 8, 7, true);
    });
    T((x0, r) => { if (r === 'w') ironBracket(img, x0 + 2, 20, 10, 8, 1); if (r === 'e') ironBracket(img, x0 + 13, 20, 10, 8, -1);
      if (r === 'c') ironBracket(img, x0 + 4, 20, 9, 7, 1); if (r === 's') ironBracket(img, x0 + 3, 20, 10, 8, 1); });
  }),

  // 5 -- the pent roof of the watch-house the watchers kept against body-snatchers: lead roll, fishscale slates, fascia, brackets
  mk('byp_slate_pent', 'slate pent: lead roll, three courses of long slates, oak fascia, forged brackets', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [4, 3.2, 2.5, 0.8].forEach((t, y) => P(img, x, y, IR, t + (y === 2 && i % 6 === 2 ? 0.5 : 0) + (y > 0 && x === 0 ? -1 : 0)));
      for (let c = 0; c < 3; c++) { const y0 = 4 + c * 4, a = (x + (c % 2 ? 8 : 0)) & 15, tn = (hash(c, (x + (c % 2 ? 8 : 0)) >> 4 & 1, 17) - 0.5) * 0.4;
        for (let j = 0; j < 4; j++) { let t = [1, 2.9, 2.6, 2.2][j] + (j ? tn : 0); if (a === 15 && j > 0) t = j === 3 ? 0.9 : 1.6; if (a === 0 && j === 3) t = 1.2; if (a === 14 && j > 0 && j < 3) t += 0.4;
          if (j === 3 && hash(c, a >> 2, 23) < 0.2) t -= 0.5; if (x === 0) t -= 0.7; P(img, x, y0 + j, IR, t); } }
      [0.6, 2, 2.7, 1.4].forEach((t, j) => P(img, x, 16 + j, j === 0 ? IR : WD, t + (j > 0 && x === 0 ? -0.6 : 0)));
      if (i === 15) P(img, x, 18, WD, 1.8); }
    T((x0, r) => { if (r === 'w') ironBracket(img, x0 + 2, 20, 7, 4, 1); if (r === 'e') ironBracket(img, x0 + 13, 20, 7, 4, -1); if (r === 'c' || r === 's') ironBracket(img, x0 + 5, 20, 7, 4, 1);
      P(img, x0 + 8, 18, IR, 3.6); });
  }),

  // 6 -- a set-off on a church buttress: freestone weathering, a band of flushwork chequer two squares deep, a roll, chamfered corbels
  mk('byp_flushwork_offset', 'freestone weathering, flint and freestone chequer, roll moulding, chamfered corbels', 25, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { [2.8, 2.3, 2, 1.6, 0.6].forEach((t, y) => P(img, x, y, LM, t + (y > 0 && x === 0 ? -0.7 : y > 0 && x === W - 1 ? 0.4 : 0)));
      [2.2, 1.7, 0.9, 0.5].forEach((t, j) => P(img, x, 17 + j, LM, t + (j > 0 && x === 0 ? -0.6 : 0))); }
    const free = (x0, y0, sd) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { let t = 1.6; if (i === 7 || j === 5) t = 0.7; else if (j === 0) t = 2.1; else if (i === 6) t = 1.9; else if (i === 0) t = 1.3; else if ((i * 2 + j + sd) % 7 === 0) t = 1.35; P(img, x0 + i, y0 + j, LM, t); } };
    const flint = (x0, y0, sd) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { if (i === 7 || j === 5) { P(img, x0 + i, y0 + j, LM, 0.7); continue; }
      const s = (i / 7) * 0.9 - (j / 5) * 0.8 + (hash(sd, 1, 9) - 0.5) * 0.3; let t = 1.4 + (s > 0.4 ? 1.6 : s > 0.15 ? 0.8 : s < -0.45 ? -0.7 : 0); if (j === 0) t += 0.5; if (i === 0) t -= 0.4; P(img, x0 + i, y0 + j, hash(sd, 2, 9) < 0.5 ? DP : ST, t + 0.4); }
      P(img, x0 + 4, y0 + 1, ST, 5); P(img, x0 + 5, y0 + 1, ST, 6); P(img, x0 + 5, y0 + 2, ST, 4); };
    T((x0, r, t) => { free(x0, 5, t); flint(x0 + 8, 5, t * 2); flint(x0, 11, t * 2 + 1); free(x0 + 8, 11, t + 3);
      if (r === 'e' || r === 's') for (let y = 5; y < 17; y++) P(img, x0 + 15, y, LM, 1.9);
      if (r === 'w' || r === 'e' || r === 'c' || r === 's') { const cx = r === 'w' ? x0 + 6 : r === 'e' ? x0 + 9 : x0 + 8;
        for (let j = 0; j < 5; j++) { const cut = j >= 3 ? j - 2 : 0; for (let i = cut; i < 9 - cut; i++) P(img, cx - 4 + i, 21 + j, LM, j === 0 ? 0.8 : i === 8 - cut ? 2 : i === cut ? 1 : j >= 3 ? 1.2 : 1.5); } }
    });
  }),

  // 7 -- the grate of the pyre ground: a riveted iron rail, a bed of ash, charcoal and burnt bone lying on its bars, cast brackets
  mk('byp_pyre_grate', 'riveted iron pyre grate under a bed of ash, charcoal and burnt bone, solid cast brackets', 22, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [2.8, 2.3, 2, 1.7, 0.9].forEach((t, y) => P(img, x, y, AS, t + (y > 0 && x === 0 ? -0.7 : 0)));
      [3.1, 2.1, 1.7, 1.8, 1.9, 1.5, 0.6].forEach((t, j) => P(img, x, 5 + j, IR, t + (x === 0 && j > 0 ? -0.8 : 0) + (j > 0 && j < 3 && hash(i >> 2, j, 61) < 0.4 ? -0.5 : 0))); }
    T((x0, r, t) => { const v = variant(t, n);
      const ck = [['.hh..|bbbbs|.sss.', 2 + v * 2, 1], ['hb.|bbs', 11 - v, 2], ['.hhb|bbbs|.ss.', 7, 1]][(t + v) % 3];
      gl(img, x0 + ck[1], ck[2], ck[0], { h: idx(BK, 3), b: idx(BK, 1.5), s: idx(BK, 0) });
      if (hash(t, 5, 13) < 0.6) { const bx = x0 + 12 - v * 4; P(img, bx, 2, BN, 1.6); P(img, bx + 1, 2, BN, 1.9); P(img, bx + 2, 2, BN, 1.3); P(img, bx + 1, 3, BN, 0.8); }   // a burnt bone splinter
      for (const rx of [x0 + 1, x0 + 9]) { P(img, rx, 8, IR, 2.6); P(img, rx + 1, 8, IR, 4); P(img, rx, 9, IR, 1.2); P(img, rx + 1, 9, IR, 2.6); }
      if (r === 'w' || r === 'e' || r === 'c' || r === 's') { const xp = r === 'e' ? x0 + 13 : r === 'w' ? x0 + 2 : x0 + 4, dir = r === 'e' ? -1 : 1; castBracket(img, xp, 12, 10, 10, dir); }
    });
  }),
];

