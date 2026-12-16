// The Bone Yards ledges, part a. Roster of the group (18 kinds, keys byp_):
//  held at the wall (13)
//   a  byp_ledger_corbels    slate ledger with a plain chamfered edge, on stepped freestone corbels
//   a  byp_memento_cornice   freestone cornice of a mausoleum: cyma, a frieze carved with a bell and crossed spade and mattock
//   a  byp_lych_tiebeam      oak tie-beam of a lych-gate, raised lettering, carried on two flat-soffit wall corbels
//   a  byp_charnel_loft      the charnel-loft gallery: boards on joist ends housed in a plain oak fascia, square stone corbels
//   a  byp_slate_pent        slate pent of the watch-house: lit lead roll, three courses of slates, oak fascia, square corbels
//   a  byp_flushwork_offset  set-off: freestone weathering, a flint-and-freestone chequer, a roll, two plain offset courses
//   a  byp_pyre_grate        riveted iron pyre grate under a bed of ash and charcoal, on square fire-blackened corbels
//   b  byp_tile_creasing     clunch coping, two courses of tile creasing, a closed corbel table springing from square corbels
//   b  byp_interlace_lintel  a reused cross-shaft as a lintel: a sharp two-strand interlace, square corbels
//   b  byp_hourglass_frieze  limewashed shelf, its frieze carved with winged hourglasses between sunk roundels, square corbels
//   b  byp_cast_balcony      Gothic cast-iron catacomb gallery: pierced quatrefoil fascia, openwork scroll brackets
//   b  byp_flint_corbelling  worn freestone capping over three oversailing courses of knapped flint
//   b  byp_chalk_shelf       a ledge of bedrock chalk over a band of grave earth in a cut: flint seam, straight underside, dark lip
//  on chains (5, ENV.iron chains to eye plates at x 2..5 and W-6..W-3)
//   c  byp_chain_watch_gantry  the Watch's lantern gantry: an oak deck in iron hangers, one unlit dark-glass lantern under it
//   c  byp_chain_lid_hoist   a freestone coffin lid hoisted in iron clamp shoes, nailhead along its edge
//   c  byp_chain_coffin_cradle  an elm coffin in an iron cradle: lid moulding, iron grips, a tin breastplate at the head
//   c  byp_chain_grave_boards   two weathered deal grave boards in iron stirrups, hoop-iron end bands, clay
//   c  byp_chain_spoil_skip  a riveted iron spoil skip for deep graves: rolled rim, cover straps, dried clay
import { mk, gl, hash, idx, LM, BN, EA, WD, AS, IR, BK, ST, DP, OL, variant, letters, sqCorbel, bevel } from './_plats_kit.mjs';
export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));

// a stepped corbel seen front-on, centred on cx: each step narrower, its top row in the shadow of the step above, lit east
export function stepCorbel(img, cx, y, R, b, widths = [12, 9, 6], sh = 4) {
  widths.forEach((w, s) => { const x0 = cx - (w >> 1);
    for (let j = 0; j < sh; j++) for (let i = 0; i < w; i++) { let t = b - s * 0.2; if (j === 0) t -= 0.8; else if (j === sh - 1) t -= 0.4; if (i === w - 1 && j > 0) t += 0.7; else if (i === 0 && j > 0) t -= 0.5; P(img, x0 + i, y + s * sh + j, R, t); } });
}
// a 2 px tool drawn as a line in low relief: the upper pixel lit, the lower in shadow
const rod = (img, xa, ya, xb, yb, R, hi, lo) => { const n = Math.max(Math.abs(xb - xa), Math.abs(yb - ya)); for (let k = 0; k <= n; k++) { const x = Math.round(xa + ((xb - xa) * k) / n), y = Math.round(ya + ((yb - ya) * k) / n); P(img, x, y, R, hi); P(img, x, y + 1, R, lo); } };

export const ITEMS = [
  // 1 -- a slate ledger slab set out on stepped corbels, its edge a plain chamfer
  mk('byp_ledger_corbels', 'slate ledger with a plain chamfered edge on stepped freestone corbels', 21, OL, (img, n, W, T) => {
    const tone = [5, 3.4, 3.1, 3, 2.8, 2.1, 1.9, 0.8];
    for (let x = 0; x < W; x++) for (let y = 0; y < 8; y++) { let t = tone[y]; const i = x & 15;
      if (y === 5 || y === 6) t += hash(i >> 2, y, 3) < 0.35 ? -0.45 : 0;
      if (y > 0 && x === 0) t -= 1.2; if (y > 0 && x === W - 1) t += 0.5; P(img, x, y, IR, t); }
    T((x0, r, t) => {
      if (hash(t, 7, 5) < 0.5 && r !== 's') { const cx = x0 + 4 + Math.floor(hash(t, 8, 5) * 8); P(img, cx, 6, IR, 1); P(img, cx + 1, 6, IR, 1); P(img, cx + 1, 5, IR, 3.4); }
      if (r === 'w' || r === 'e' || r === 'c' || r === 's') stepCorbel(img, r === 'w' ? x0 + 6 : r === 'e' ? x0 + 9 : x0 + 8, 8, LM, 1.1);
    });
  }),

  // 2 -- the cornice of a mausoleum front: top fillet, cyma, a frieze carved with a bell and a crossed spade and mattock, a bed mould
  mk('byp_memento_cornice', 'freestone cornice, frieze carved with a bell and a crossed spade and mattock', 23, OL, (img, n, W, T) => {
    const tone = [3, 1.5, 0.3, 0.4, 1.1, 0.4, 0.1];
    for (let x = 0; x < W; x++) { tone.forEach((t, y) => P(img, x, y, LM, t + (y > 0 && x === 0 ? -0.5 : 0)));
      for (let y = 7; y < 17; y++) { const i = x & 15; let t = 0.4; if (y === 7) t = 0.1; if (y === 16) t = 0.1; if (i === 15 && y > 7 && y < 16) t = 0; if (i === 0 && y > 7 && y < 16) t = 0.9;
        if (x === W - 1 && y > 7) t += 0.6; P(img, x, y, LM, t); } }
    T((x0, r, t) => { const v = variant(t, n), L = (x, y, tt) => P(img, x0 + x, y, LM, tt);
      if (r === 'c' || r === 's') gl(img, x0 + 5, 8, '...bh..|..bbbh.|..bbbh.|.bbbbbh|sbbbbbh|ssssssh|...sb..', { h: idx(LM, 1.8), b: idx(LM, 1), s: idx(LM, 0) });   // the bell
      else if (v === 1 || r === 'e') {                                                                                                 // spade and mattock, crossed
        rod(img, x0 + 3, 8, x0 + 11, 13, LM, 1.6, 0); rod(img, x0 + 12, 8, x0 + 4, 13, LM, 1.6, 0);
        gl(img, x0 + 10, 12, 'hhh|bbh|sss', { h: idx(LM, 1.8), b: idx(LM, 1), s: idx(LM, 0) }); gl(img, x0 + 1, 13, 'hhhhh|sssss', { h: idx(LM, 1.8), s: idx(LM, 0) });
        L(2, 8, 1.6); L(4, 8, 1.6); L(11, 8, 1.6); L(13, 8, 1.6); }
      else for (let y = 9; y < 15; y++) for (let x = 3; x < 13; x++) L(x, y, y === 9 || x === 3 ? 0 : y === 14 || x === 12 ? 1 : 0.3);   // a sunk panel
      // the bed mould: a cavetto and a roll, returned at the ends by a step or two (flat underneath, never a point)
      [[0.1, 0], [0.4, 0], [0.8, 1], [1.1, 1], [0.4, 2], [0.1, 2]].forEach(([tt, ins], j) => { for (let i = 0; i < 16; i++) { if ((r === 'w' || r === 's') && i < ins) continue; if ((r === 'e' || r === 's') && i > 15 - ins) continue; L(i, 17 + j, tt); } });
    });
  }),

  // 3 -- the tie-beam of a lych-gate with its text in raised letters, carried at its ends on two flat-soffit wall corbels
  mk('byp_lych_tiebeam', 'oak lych-gate tie-beam, raised lettering, carried on two flat-soffit wall corbels', 18, OL, (img, n, W, T) => {
    const tone = [5, 4, 2.7, 2.6, 2.6, 2.5, 2.4, 2.3, 1.7, 1];
    for (let x = 0; x < W; x++) for (let y = 0; y < 10; y++) { const i = x & 15; let t = tone[y];
      if (y === 6 && (i < 12 || i > 13)) t -= 0.5; if (y === 2 && i > 3 && i < 9) t -= 0.4;
      if (y > 0 && x === 0) t -= 1; if (y > 1 && x === W - 1) t += 0.6; P(img, x, y, WD, t); }
    T((x0, r, t) => { const v = variant(t, n);
      if (r === 'm' || (r === 'e' && n > 2) || v === 1) {
        const lx = r === 'e' ? x0 + 1 : x0 + 2, lw = r === 'e' ? 7 : 12, hi = idx(WD, 3.8); letters(img, lx, 3, lw, hi, 50 + t * 5 + v);
        for (let y = 5; y >= 3; y--) for (let x = lx + lw; x >= lx; x--) if (img.get(x, y) === hi && img.get(x - 1, y + 1) !== hi) P(img, x - 1, y + 1, WD, 1.8); }
      if (r === 'c') gl(img, x0 + 5, 2, '..hh..|.hbbh.|hbddbh|hbddbs|.sbbs.|..ss..', { h: idx(WD, 4), b: idx(WD, 3), d: idx(WD, 1.4), s: idx(WD, 1.6) });
      if (r === 'w') sqCorbel(img, x0 + 6, 10, 10, 8, LM, 1.1); if (r === 'e') sqCorbel(img, x0 + 9, 10, 10, 8, LM, 1.1); if (r === 's') sqCorbel(img, x0 + 8, 10, 10, 8, LM, 1.1);
    });
  }),

  // 4 -- the charnel-loft gallery: floor boards on joists whose ends are housed in a plain oak fascia, the fascia on square stone corbels
  mk('byp_charnel_loft', 'charnel-loft gallery: boards on housed joist ends, plain oak fascia, square corbels', 22, OL, (img, n, W, T) => {
    bevel(img, W, WD, 5, 1);
    for (let x = 0; x < W; x++) { const i = x & 15, a = x & 7;
      for (let y = 3; y < 9; y++) { const inJ = a >= 2 && a <= 6 && y >= 4 && y <= 8; let t = 0.6;                            // the joist band: dark between, the ends housed
        if (inJ) t = y === 4 ? 3.2 : a === 6 ? 3 : y === 8 ? 1.6 : a === 2 ? 2 : 2.5; P(img, x, y, WD, t + (x === 0 && !inJ ? -0.6 : 0)); }
      for (let y = 9; y < 16; y++) { let t = y === 9 ? 1.6 : y === 15 ? 1 : 2.3; if (y === 12 && (i < 3 || i > 6)) t -= 0.4; if (x === 0 && y > 9) t -= 0.7; if (x === W - 1 && y > 9 && y < 15) t += 0.5; P(img, x, y, WD, t); } }
    T((x0, r) => { if (r === 'w') sqCorbel(img, x0 + 6, 16, 9, 6, LM, 1.1); if (r === 'e') sqCorbel(img, x0 + 9, 16, 9, 6, LM, 1.1); if (r === 'c' || r === 's') sqCorbel(img, x0 + 8, 16, 9, 6, LM, 1.1); });
  }),

  // 5 -- the pent roof of the watch-house the watchers kept against body-snatchers: a lit lead roll, slates, an oak fascia, square corbels
  mk('byp_slate_pent', 'slate pent: lit lead roll, three courses of long slates, oak fascia, square corbels', 24, OL, (img, n, W, T) => {
    bevel(img, W, IR, 5, 1);
    for (let x = 0; x < W; x++) { P(img, x, 3, IR, 0.8);
      for (let c = 0; c < 3; c++) { const y0 = 4 + c * 4, a = (x + (c % 2 ? 8 : 0)) & 15, tn = (hash(c, (x + (c % 2 ? 8 : 0)) >> 4 & 1, 17) - 0.5) * 0.4;
        for (let j = 0; j < 4; j++) { let t = [1, 2.9, 2.6, 2.2][j] + (j ? tn : 0); if (a === 15 && j > 0) t = j === 3 ? 0.9 : 1.6; if (a === 0 && j === 3) t = 1.2; if (a === 14 && j > 0 && j < 3) t += 0.4;
          if (j === 3 && hash(c, a >> 2, 23) < 0.2) t -= 0.5; if (x === 0) t -= 0.7; P(img, x, y0 + j, IR, t); } }
      [0.6, 2.3, 2.9, 1.3].forEach((t, j) => P(img, x, 16 + j, j === 0 ? IR : WD, t + (j > 0 && x === 0 ? -0.6 : 0))); }
    T((x0, r) => { if (r === 'w') sqCorbel(img, x0 + 5, 20, 8, 4, LM, 1.1); if (r === 'e') sqCorbel(img, x0 + 10, 20, 8, 4, LM, 1.1); if (r === 'c' || r === 's') sqCorbel(img, x0 + 8, 20, 8, 4, LM, 1.1); });
  }),

  // 6 -- a set-off on a church buttress: freestone weathering, a band of flint and freestone chequer, a roll, two plain offset courses
  mk('byp_flushwork_offset', 'freestone weathering, flint and freestone chequer, roll, two plain offset courses', 29, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { [3, 1.4, 1, 0.7, 0.2].forEach((t, y) => P(img, x, y, LM, t + (y > 0 && x === 0 ? -0.5 : y > 0 && x === W - 1 ? 0.4 : 0)));
      [1.4, 0.9, 0.5, 0.2].forEach((t, j) => P(img, x, 17 + j, LM, t + (j > 0 && x === 0 ? -0.4 : 0))); }
    const free = (x0, y0, sd) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { let t = 0.8; if (i === 7 || j === 5) t = 0.1; else if (j === 0) t = 1.4; else if (i === 6) t = 1.2; else if (i === 0) t = 0.5; P(img, x0 + i, y0 + j, LM, t); } };
    const flint = (x0, y0, sd) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { if (i === 7 || j === 5) { P(img, x0 + i, y0 + j, LM, 0.1); continue; }
      const s = (i / 7) * 0.9 - (j / 5) * 0.8 + (hash(sd, 1, 9) - 0.5) * 0.3; let t = 1.2 + (s > 0.4 ? 1.4 : s > 0.15 ? 0.7 : s < -0.45 ? -0.6 : 0); if (j === 0) t += 0.4; if (i === 0) t -= 0.4; P(img, x0 + i, y0 + j, hash(sd, 2, 9) < 0.5 ? DP : ST, t + 0.3); }
      P(img, x0 + 4, y0 + 1, ST, 5); P(img, x0 + 5, y0 + 1, ST, 5); P(img, x0 + 5, y0 + 2, ST, 4); };
    T((x0, r, t) => { free(x0, 5, t); flint(x0 + 8, 5, t * 2); flint(x0, 11, t * 2 + 1); free(x0 + 8, 11, t + 3);
      if (r === 'e' || r === 's') for (let y = 5; y < 17; y++) P(img, x0 + 15, y, LM, 1.1);
      // two plain offset courses, each set back at the returned ends, level soffits
      [[21, 2], [25, 4]].forEach(([y0, ins]) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 16; i++) { if ((r === 'w' || r === 's') && i < ins) continue; if ((r === 'e' || r === 's') && i > 15 - ins) continue;
        let tt = j === 0 ? 0.3 : j === 3 ? 0.1 : 0.8; if (j > 0 && j < 3 && i === 15) tt = 0.2; if ((r === 'e' || r === 's') && i === 15 - ins && j > 0 && j < 3) tt = 1.3; P(img, x0 + i, y0 + j, LM, tt); } });
    });
  }),

  // 7 -- the grate of the pyre ground: a riveted iron rail under a bed of ash and charcoal, on square fire-blackened stone corbels
  mk('byp_pyre_grate', 'riveted iron pyre grate under a bed of ash and charcoal, square fire-blackened corbels', 20, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const i = x & 15;
      [2.8, 2.2, 1.8, 1.4, 0.7].forEach((t, y) => P(img, x, y, AS, t + (y > 0 && x === 0 ? -0.7 : 0)));
      [3.1, 2.1, 1.7, 1.8, 1.9, 1.5, 0.6].forEach((t, j) => P(img, x, 5 + j, IR, t + (x === 0 && j > 0 ? -0.8 : 0) + (j > 0 && j < 3 && hash(i >> 2, j, 61) < 0.4 ? -0.5 : 0))); }
    T((x0, r, t) => { const v = variant(t, n);
      const ck = [['.hh..|bbbbs|.sss.', 2 + v * 2, 2], ['hb.|bbs', 11 - v, 2], ['.hhb|bbbs|.ss.', 7, 2]][(t + v) % 3];
      gl(img, x0 + ck[1], ck[2], ck[0], { h: idx(BK, 3), b: idx(BK, 1.5), s: idx(BK, 0) });
      for (const rx of [x0 + 1, x0 + 9]) { P(img, rx, 8, IR, 2.6); P(img, rx + 1, 8, IR, 4); P(img, rx, 9, IR, 1.2); P(img, rx + 1, 9, IR, 2.6); }
      if (r === 'w' || r === 'e' || r === 'c' || r === 's') sqCorbel(img, r === 'w' ? x0 + 6 : r === 'e' ? x0 + 9 : x0 + 8, 12, 9, 8, ST, 3.4);
    });
  }),
];
