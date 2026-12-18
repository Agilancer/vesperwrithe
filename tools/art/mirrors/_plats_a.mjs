// The Gallery of Mirrors ledges, part a (SURF builder). Roster of the group (18 kinds, keys mip_):
//  held (13), every support in an end frame or the single frame, landing on the bottom row
//   a  mip_mirror_cornice      silver cornice over a mirror-glass frieze, on tapered silver consoles seated on bolted tarnished plates
//   a  mip_lacquer_shelf       a black lacquer shelf with a silver inlay line on open braced brackets standing on lacquer blocks
//   a  mip_bridge_deck         the bridge's surviving paved deck on stepped stone corbels, four courses, one corner chipped
//   a  mip_balustrade          silvered handrail over vase balusters and a bottom rail, held at its ends by panelled pedestals
//   a  mip_frame_top           the top of a great mirror frame: rail, stiles running down with the crest glass, a transom; the bell
//                              device (12 px) on the glass
//   a  mip_window_seat         a window seat: buttoned velvet cushion on a lacquer box, panels in silver beads, end boards, a plinth
//   a  mip_console_table       a pier-glass console table top: marble over a lacquer frieze, on carved ebonised brackets (a silver
//                              roll, a leaf) tapering to lacquer wall plates
//   b  mip_glass_block_balcony an iron-framed slab of glass blocks on iron knee brackets riveted to foot plates
//   b  mip_maze_capping        a mirror-maze partition's lacquer capping, the mirror panes under it to the foot of the frame
//   b  mip_niche_ledge         a niche's stone sill with a cyma under it, on corbels that roll back to a small course
//   b  mip_fallen_frame        a fallen mirror frame lying on its back edge, its glass shattered, wedged on rubble heaps
//   b  mip_bridge_stub         a timber bridge stub: deck boards on a stringer, a post with a curved knee brace on a stone corbel at
//                              the west end, the east end broken off in splinters
//   b  mip_crape_cornice       a lacquer cornice with black crape swagged under it in bows, the tails draped over its lacquer consoles
//  on chains (5, ENV.iron chains to eye plates at x 2..5 and W-6..W-3; flat undersides)
//   c  mip_chain_chandelier_ring  a chandelier's corona seen side-on: two silver bands, clusters of crystal drops strung between
//   c  mip_chain_hung_frame       a small hung mirror: silver frame, dark glass with a dim, cool, inverted ghost of the floor
//   c  mip_chain_glass_shelf      a thick glass shelf in silver clamp shoes
//   c  mip_chain_lantern_gallery  an iron grating gallery with cold smoked-glass lanterns seated on its bottom rail
//   c  mip_chain_bridge_segment   a slung bridge segment: deck boards end-on on a stringer, a timber truss under it, iron straps
import { mkL, rows, walk, endShade, plate, taper, head, m, hash, DP, MIR, SV, TN, LQ, VV, STN, MB, IRN, CLD, E } from './_plats_kit.mjs';

const cxOf = (q) => q.x0 + (q.r === 'w' ? 7 : q.r === 'e' ? 8 : 8);

export const ITEMS = [
  // 1. silver cornice over a mirror frieze, on tapered consoles: each console capped wide under the cornice, a rib down its face,
  // narrowing on a quarter round to its neck, which sits on a tarnished wall plate bolted on the bottom rows
  mkL('mip_mirror_cornice', 'Silver cornice over a mirror frieze on tapered consoles', 28, (cv, L) => {
    const { W } = L; walk(cv, W, SV, 5, 1.2);
    rows(cv, 0, W, 3, 8, SV, (x, y) => [3.2, 3.6, 3, 2.4, 1.6][y - 3] + ((x & 15) >= 4 && (x & 15) < 9 && y === 4 ? 0.4 : 0));
    rows(cv, 0, W, 8, 9, SV, 1); rows(cv, 0, W, 9, 10, SV, 3.4);
    rows(cv, 0, W, 10, 13, MIR, (x, y) => 2 + (m(x + y, 16) < 3 ? 1.2 : 0) - (y === 12 ? 0.4 : 0));
    rows(cv, 0, W, 13, 14, SV, 2.2); rows(cv, 0, W, 14, 15, LQ, 2); rows(cv, 0, W, 15, 16, LQ, 0.6);
    for (const q of L.sup) { const cx = cxOf(q);
      plate(cv, cx, 24, 7, 4, TN, 2.4);                                                                  // the wall plate, bolted
      taper(cv, cx, 16, 9, 10, 3, SV, 3.4, { f: (dx, j) => (j > 0 && j < 7 && dx === 0 ? 1 : j > 0 && j < 7 && dx === -1 ? -0.8 : 0) });   // the console, narrowing to its neck, a rib down its face
      for (let i = -5; i < 5; i++) cv.set(cx + i, 16, SV, i === 4 ? 4.6 : i === -5 ? 2 : 3.8); }        // its cap under the cornice
    endShade(cv, W, 3, 16);
  }),

  // 2. a black lacquer shelf, a silver inlay line along its edge, on open brackets: a frame of lacquer strips braced across by a raking
  // strip (the wall shows through), standing on a lacquer block on the bottom row
  mkL('mip_lacquer_shelf', 'Black lacquer shelf on open braced brackets', 16, (cv, L) => {
    const { W } = L; walk(cv, W, LQ, 5, 1);
    rows(cv, 0, W, 3, 4, LQ, 2.8); rows(cv, 0, W, 4, 5, SV, 2.2); rows(cv, 0, W, 5, 6, LQ, 0.8);
    for (const q of L.sup) { const cx = cxOf(q), x0 = cx - 5;
      for (let y = 6; y < 14; y++) { cv.set(x0, y, LQ, 1.2); cv.set(x0 + 1, y, LQ, 2); cv.set(x0 + 8, y, LQ, 2.8); cv.set(x0 + 9, y, LQ, 3.6); }   // the frame's uprights
      for (let i = 2; i < 8; i++) cv.set(x0 + i, 6, LQ, 1);                                                                                     // its head, in shadow
      for (let k = 0; k < 7; k++) { const x = x0 + 7 - k, y = 7 + k; cv.set(x, y, LQ, 2.6); cv.set(x - 1, y, LQ, 1.6); }                         // the raking brace across it
      for (let i = 0; i < 10; i++) { cv.set(x0 + i, 14, LQ, i === 9 ? 4 : 3.2); cv.set(x0 + i, 15, LQ, i === 0 ? 1 : 1.8); } }                  // the block
    endShade(cv, W, 3, 6);
  }),

  // 3. the bridge's surviving deck: paving lit and worn on top, its joints open a hair, on stepped stone corbels (four courses, each
  // narrower, the last landing flat on the bottom row), one corbel's lower corner chipped away
  mkL('mip_bridge_deck', 'The bridge\'s surviving paved deck on stepped stone corbels', 30, (cv, L) => {
    const { W } = L; walk(cv, W, STN, 4.6, 1.2);
    rows(cv, 0, W, 3, 7, STN, (x, y) => { const i = x & 15; return i === 13 ? 1.2 : i === 14 ? 3.2 : 2.6 + (y === 3 ? 0.3 : 0) - (i > 3 && i < 8 && y === 6 ? 0.5 : 0); });
    rows(cv, 0, W, 7, 8, STN, 1.2); rows(cv, 0, W, 8, 9, STN, 0.5);
    for (const q of L.sup) { const cx = cxOf(q); [[14, 9, 5], [11, 14, 5], [8, 19, 5], [6, 24, 6]].forEach(([w, y0, hh], s) => { const xa = cx - (w >> 1);
      for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { let t = 2.4 - s * 0.15; if (j === 0) t -= 0.9; else if (i === w - 1) t += 0.8; else if (i === 0) t -= 0.6; if (j === hh - 1 && s < 3) t -= 0.4;
        if (s === 1 && q.r !== 's' && i < 2 && j > 2) continue;                                                     // the chipped corner
        cv.set(xa + i, y0 + j, STN, t); } }); }
    endShade(cv, W, 3, 9);
  }),

  // 4. a silvered stone balustrade: the handrail's top leafed in silver, vase balusters one to a frame, a bottom rail; held at its ends
  // by panelled pedestals standing on the bottom rail's line
  mkL('mip_balustrade', 'Silvered stone balustrade on vase balusters between panelled pedestals', 40, (cv, L) => {
    const { W, T } = L; walk(cv, W, SV, 5, 1.2, MB);
    rows(cv, 0, W, 3, 5, MB, (x, y) => (y === 3 ? 3.2 : 2.6)); rows(cv, 0, W, 5, 6, MB, 1);
    rows(cv, 0, W, 35, 36, MB, 3.2); rows(cv, 0, W, 36, 39, MB, 2.2); rows(cv, 0, W, 39, 40, MB, 1);
    const prof = (j) => j < 3 ? 3 : j < 6 ? 1.5 : j < 9 ? 2 : j < 22 ? 2 + Math.sin(((j - 9) / 13) * Math.PI) * 1.4 : j < 25 ? 1.5 : 3;   // half-widths down the baluster
    for (const q of T) { const ped = q.r !== 'm' && q.r !== 'c';
      if (ped) { const x0 = q.x0 + 2; for (let y = 6; y < 35; y++) for (let i = 0; i < 12; i++) { const pan = i > 2 && i < 9 && y > 10 && y < 30, rim = pan && (i === 3 || y === 11 || i === 8 || y === 29);
        cv.set(x0 + i, y, MB, y === 6 ? 1.4 : i === 11 ? 3 : i === 0 ? 1.4 : pan ? (rim ? (i === 3 || y === 11 ? 1.2 : 3) : 1.8) : 2.4); } continue; }
      const cx = q.x0 + 8; for (let j = 0; j < 29; j++) { const hw = prof(j), xa = Math.round(cx - hw), xb = Math.round(cx + hw); for (let x = xa; x < xb; x++) cv.set(x, 6 + j, MB, j === 0 ? 1.2 : x === xb - 1 ? 3.2 : x === xa ? 1.4 : 2.3); } }
    endShade(cv, W, 3, 40);
  }),

  // 5. the top of a great mirror frame, its silver tarnished grey-black: the top rail (bevel, ovolo, fillet and cavetto), the stiles
  // running down 21 px with the crest glass between them, dusty and dark low where it shows the floor, to the transom rail on the bottom
  // rows; on the crest glass in the middle frame the bell device, 12 px (crown, waist, flared lip, the clapper's ball)
  mkL('mip_frame_top', 'The top of a great mirror frame: the rail, the stiles and crest glass, the bell on it', 36, (cv, L) => {
    const { W, T } = L; walk(cv, W, TN, 5.2, 1.2);
    rows(cv, 0, W, 3, 5, TN, (x, y) => (y === 3 ? 4 : 3.4)); rows(cv, 0, W, 5, 6, TN, 2); rows(cv, 0, W, 6, 9, TN, (x, y) => 1.4 + (y - 6) * 0.8); rows(cv, 0, W, 9, 10, TN, 4); rows(cv, 0, W, 10, 11, TN, 0.8);
    rows(cv, 0, W, 11, 32, CLD, (x, y) => (y === 11 ? 0.4 : y >= 25 ? 1 : 1.6));                       // the crest glass: the rail's shadow, the floor's dark low in it
    rows(cv, 0, W, 32, 33, TN, 4); rows(cv, 0, W, 33, 35, TN, (x, y) => (y === 33 ? 3 : 2.2)); rows(cv, 0, W, 35, 36, TN, 0.8);   // the transom rail
    for (const q of T) { const st = []; if (q.r === 'w' || q.r === 's') st.push(q.x0); if (q.r === 'e' || q.r === 's') st.push(q.x0 + 11);
      for (const x0 of st) { rows(cv, x0, x0 + 5, 11, 32, TN, (x) => [1.2, 2.4, 3, 2.4, 4][x - x0]); rows(cv, x0 + 5, x0 + 6, 12, 32, CLD, 0.4); }   // a stile, its shadow on the glass
      if (q.r === 'c') { const cx = q.x0 + 8, y0 = 14;
        const bell = ['....ab....', '...abbc...', '..abbbbc..', '..abbbec..', '..abbbec..', '..abbbec..', '.abbbbbec.', '.abbbbbec.', 'abbbbbbbec', 'dddddddddd', '....ff....', '....ff....'], pal = { a: 2, b: 3, c: 4.6, d: 1.2, e: 4, f: 2.6 };
        bell.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') cv.set(cx - 5 + i, y0 + j, SV, pal[r[i]]); }); } }
    endShade(cv, W, 3, 36);
  }),

  // 6. a window seat: the cushion buttoned in violet velvet (row 0 its lit crown, dipping at each seam), a silver cord, the seat's
  // edge, a lacquer front in panels beaded with silver, end boards, a plinth flat on the bottom row
  mkL('mip_window_seat', 'A window seat: velvet cushion on a panelled lacquer box with end boards', 26, (cv, L) => {
    const { W, T } = L;
    for (let x = 0; x < W; x++) { const i = x & 15, dip = i === 0 || i === 15; cv.set(x, 0, VV, dip ? 1.6 : 2.2); cv.set(x, 1, VV, dip ? 1 : 1.5); cv.set(x, 2, VV, 0.4); cv.set(x, 3, VV, 0.2); cv.set(x, 4, SV, i === 7 ? 3.4 : 2.6); }
    rows(cv, 0, W, 5, 6, LQ, 4); rows(cv, 0, W, 6, 7, LQ, 1.6);
    rows(cv, 0, W, 7, 23, LQ, (x, y) => { const i = x & 15, j = y - 7; if (i < 2) return i ? 2.8 : 2; if (j < 2 || j > 13) return 2.4 - (j === 15 ? 0.6 : 0);
      if (i === 2 || j === 2) return 1; if (i === 15 || j === 13) return 3; return 1.6; });
    for (let x = 0; x < W; x++) for (let y = 9; y < 21; y++) { const i = x & 15; if ((i === 3 || i === 14) && y > 9 && y < 20 || (y === 10 || y === 19) && i > 2 && i < 15) cv.set(x, y, SV, i === 3 || y === 10 ? 1.6 : 2.6); }   // the silver bead
    rows(cv, 0, W, 23, 24, LQ, 3.2); rows(cv, 0, W, 24, 25, LQ, 2); rows(cv, 0, W, 25, 26, LQ, 0.8);
    for (const q of T) { if (q.r === 'w' || q.r === 's') rows(cv, q.x0, q.x0 + 4, 5, 23, LQ, (x) => (x === q.x0 ? 1.2 : x === q.x0 + 3 ? 3.4 : 2.4));   // end boards
      if (q.r === 'e' || q.r === 's') rows(cv, q.x0 + 12, q.x0 + 16, 5, 23, LQ, (x) => (x === q.x0 + 12 ? 1.4 : x === q.x0 + 15 ? 3.8 : 2.8)); }
    endShade(cv, W, 3, 26);
  }),

  // 7. a pier-glass console table top: marble with a moulded edge over a lacquer frieze with a silver line; held at its ends on carved
  // ebonised brackets, wide under the frieze with a silver roll at the head and a silver leaf down the face, tapering to a lacquer
  // wall plate with silver bolt heads on the bottom rows
  mkL('mip_console_table', 'A pier-glass console table top on carved brackets tapering to wall plates', 30, (cv, L) => {
    const { W } = L; walk(cv, W, MB, 4.4, 1.4);
    rows(cv, 0, W, 3, 4, MB, 0.8); rows(cv, 0, W, 4, 5, SV, 2.8);
    rows(cv, 0, W, 5, 10, LQ, (x, y) => (y === 6 || y === 8 ? 2.6 : 1.6) + (y === 5 ? -0.4 : 0));
    for (let x = 0; x < W; x++) { cv.set(x, 6, SV, 1.6); }
    rows(cv, 0, W, 10, 11, SV, 2.2); rows(cv, 0, W, 11, 12, LQ, 0.6);
    for (const q of L.sup) { const cx = cxOf(q);
      plate(cv, cx, 26, 9, 4, LQ, 2, false); head(cv, cx - 3, 27, SV, 2.6); head(cv, cx + 2, 27, SV, 2.6);   // the wall plate, its bolts silver
      taper(cv, cx, 12, 14, 11, 4, LQ, 2.6, { f: (dx, j) => (dx === 0 && j > 4 && j < 12 ? 1.4 : 0), R2: SV, g: (dx, j) => dx === 0 && j > 4 && j < 12 });   // the bracket, its leaf
      for (let i = -5; i < 6; i++) { cv.set(cx + i, 12, SV, i === 5 ? 4.6 : i === -5 ? 1.6 : 3.6); cv.set(cx + i, 13, SV, i === 5 ? 3.4 : i === -5 ? 1 : 2.2); }   // the roll at its head
      cv.set(cx + 5, 14, SV, 2.6); cv.set(cx - 5, 14, SV, 0.8); }                                         // the roll's ends turning under
    endShade(cv, W, 3, 12);
  }),
];
