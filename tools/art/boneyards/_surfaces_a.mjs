// The Bone Yards surfaces (25: walls 11, floors 8, ceilings 6, no stairs), SURF builder. Roster (key, size, what and why):
// WALLS (back wall behind him; each set a ramp step down so its mean stays under the floors' lit tops; no two share a fill)
//  by_flint_coursed      128  the signature: split flint nodules knapped square enough to pack close, big and pinning courses, chips in the joints
//  by_flushwork_panels   256  flushwork: one band of freestone panels (cusped blind lancets, hourglass roundels) set flush in knapped flint
//  by_flint_galleted     128  whole field flints in their grey-white skins laid UNCOURSED, the lime joints pressed with flint chips (galleting)
//  by_ledger_tablets     256  mural tablets (slate and freestone; arched, gabled, eared, oval) at staggered heights, each on a ledge, in small flint
//  by_columbarium        128  the Ashwardens' urn wall: round-headed niches in freestone, each an urn, a lettered plate, a broken plate or dark
//  by_grave_earth        256  the earth the dead claw through, cut away: strata, one grave cut, ONE coffin whose lid has fallen in, yew roots
//  by_yew_mass           128  an old yew's crown: flat sprays in drooping tiers, two fluted red-brown stems showing between
//  by_lychgate_frame     128  oak lych-gate framing laid from the floor up: posts, tie-beam 94 over the floor, tenoned arch-braces, a shingled pent
//  by_memento_frieze     256  one carved freestone frieze in relief (winged hourglass, spade and mattock, bell, bosses) across coursed flint
//  by_pyre_wall          256  pyre-house coursed flint laced with two courses of tile every 40 px, soot in three hard bands from the foot, rake scores
//  by_kerb_terrace       128  a battered terrace wall stepped back course by course, of old chamfered grave kerbs and broken headstones
// FLOORS (the ground in section: row 0 is where he walks, about the top 32 rows show)
//  by_turf_rows          128  grave rows: a turf mat of clustered tufts laid in cut turves, raw clay under it with clean spade-cut shafts
//  by_fresh_clay         128  new-dug clay: a crown of lit clods, the spoil below in sticky lumps, spade blade marks
//  by_pyre_bed           128  the pyre bed: bone-pale ash with charcoal over big irregular fired-clay slabs, scorched from above
//  by_gravel_walk        128  a gravel walk: lit gravel crown over a squared-flint kerb course, hoggin under it
//  by_ledger_floor       128  slate ledgers edge-on, 10..12 thick, worn and lettered on the edge, over a rammed chalk bed, all solid
//  by_duckboards         128  duckboards (slat ends on two butted runners) on humps of mud, rain standing level at their foot
//  by_yew_litter         128  rust-red dead yew needles and fallen sprigs over dark humus threaded by a wandering yew runner
//  by_sunken_graves      128  old graves in section: shaggy turf sagging over each shaft, a shallow lens of darker fill under it
// CEILINGS (soffits: the bottom rows meet the room's air, about the bottom 32 rows show)
//  by_ceil_lych_slates    64  the lych-gate roof from below: dark stone slates in diminishing courses over rafter feet and a moulded plate
//  by_ceil_charnel_vault 128  the charnel vault: chamfered clunch ribs, flint rubble and lime between, smoke-darkened
//  by_ceil_wagon_roof    128  the mortuary chapel's wagon roof: boarded, ribs and one purlin with bosses, arch-braces over a carved cornice
//  by_ceil_crypt_slabs   128  the crypt mouth: great slabs laid across on stepped corbels, lime run down the joints
//  by_ceil_yew_canopy    128  a yew canopy seen from below: the paler undersides of the sprays (a dark midrib), red-brown limbs crossing
//  by_ceil_smoke_hood    128  the pyre-house hood: soot-black brick, the mortar a step above it, over a heavy iron-strapped oak lip
// Part A: the first six walls.
import { shade, rubble, pinChips, settle, P, G, idx, hash, lift, field, mkI, fit, nodule, flintTone, jointShade, flintCourses, limeGround, ashlarBlock, letters, clay, pebble, root,
  tagSet, tagAt, ST, DP, LM, BN, EA, DT, RU, WD, AS, IR, BK, CR, E } from './_surfaces_kit.mjs';
import { Shape } from '../deco/_brush.mjs';

// a turned vessel standing on yb, centred on cx: prof = half-widths from the top row down; banded across its width, lit upper right
function vessel(im, cx, yb, prof, R, b, o = {}) {
  const h = prof.length;
  prof.forEach((hw, j) => { if (hw <= 0) return; const y = yb - h + j, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = b + (u < 0.18 ? -1 : u > 0.6 && u < 0.85 ? 1 : 0);
      if (j === 0 || prof[j - 1] < hw - 0.6) t += 1; if (j === h - 1) t -= 1; if (o.band && o.band.includes(j)) t -= 1;
      P(im, x, y, idx(R, t)); tagSet(im, x, y, 4); } });
}

export const ITEMS = [
  // 1. the signature: knapped flint in courses, big nodules (6..10) alternating with a course of small pinning flints (4..6), knapped
  // square enough to pack close (the lime well under half the face), the wider pockets in the joints pinned with chips of flint
  { k: 'by_flint_coursed', title: 'Coursed knapped flint: split nodules in lime, big and pinning courses', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LM, 1);
    limeGround(im, 1.1, 11);
    const rows = [10, 7, 11, 9, 6, 10, 11, 7, 10, 9, 6, 11, 10, 11];
    flintCourses(im, { rows, seed: 4, gap: 1, sq: 6, inset: () => 0, w: (k, q, r) => (rows[r] <= 7 ? 4 + Math.floor(q * 3) : 6 + Math.floor(q * 5)) });
    pinChips(im, 5);
    jointShade(im, -1);
    // lime leached out of the joints runs down over a few faces, 2 px wide
    for (const [x, y, n] of [[22, 30, 9], [87, 70, 12], [55, 108, 7]]) for (let j = 0; j < n; j++) for (let i = 0; i < 2; i++) if (tagAt(im, x + i, y + j) === 1) P(im, x + i, y + j, idx(LM, j < n - 3 ? 1 + i * 0.6 : 0.6));
    return shade(im, -1);
  } },
  // 2. flushwork: a band of freestone tracery panels set FLUSH in a wall of knapped flint, the flint dressed to fill every void of the
  // pattern; blind lancets (cusped, a transom and a quatrefoil under it) alternate with hourglass roundels over a framed panel. The
  // wall round the band is the same glassy knapped flint, faces 6..10 px, hairline joints. One band in the tile's 256 px of height.
  { k: 'by_flushwork_panels', title: 'Flushwork: freestone lancet and hourglass panels set flush in knapped flint', kind: 'wall', paint() {
    const S = 256, im = mkI(S, LM, 0.8);
    limeGround(im, 0.8, 21);
    // the wall: the yards' coursed flint; in the band, flint knapped square to fill the pattern, faces 6..10, hairline joints
    const rows = fit(S, (k, q) => (k % 2 ? 6 + Math.floor(q * 2) : 9 + Math.floor(q * 3)), 22);
    flintCourses(im, { rows, seed: 23, gap: 1, sq: 6, inset: () => 0, w: (k, q, r) => (rows[r] <= 7 ? 4 + Math.floor(q * 3) : 6 + Math.floor(q * 5)) });
    for (let y = 96; y < 176; y++) for (let x = 0; x < S; x++) { P(im, x, y, idx(LM, 0.8)); tagSet(im, x, y, 0); }
    flintCourses(im, { rows: [6, 6, 5, 6, 6, 5, 6, 6, 5, 6, 6, 5], y0: 100, seed: 25, gap: 1, sq: 8, inset: () => 0, cortex: 0, whole: 0, gl: 0.55, w: (k, q) => 6 + Math.floor(q * 5) });
    // the tracery, as a mask: 1 freestone
    const M = new Shape(S, S), Y0 = 100, Y1 = 172;
    M.rect(0, 96, S, 4, 1); M.rect(0, 172, S, 4, 1);
    for (let p = 0; p < 8; p++) { const px = p * 32, L = px + 4, R = px + 32, cx = px + 18; M.rect(px, Y0, 4, Y1 - Y0, 1);
      if (p % 2 === 0) {
        // a blind lancet: jambs and a pointed head 2 px wide, cusped, a transom, a quatrefoil below it
        const a = L + 4, b = R - 4, span = b - a, spring = 124;
        M.rect(a, spring, 2, 150 - spring, 1); M.rect(b - 2, spring, 2, 150 - spring, 1);
        for (let y = Y0 + 2; y < spring; y++) for (let x = a; x < b; x++) { const left = x + 0.5 < (a + b) / 2, d = Math.hypot(x + 0.5 - (left ? b : a), y + 0.5 - spring); if (d >= span - 2 && d < span) M.set(x, y, 1); }
        M.ell(cx - 3.5, 114, 2, 2, 1); M.ell(cx + 3.5, 114, 2, 2, 1); M.rect(cx - 1, 108, 2, 3, 1);                  // the cusps
        M.rect(a, 150, span, 2, 1); M.rect(a, 168, span, 2, 1);
        M.ring(cx, 159.5, 3, 5, 1);
        M.rect(a, 152, 2, 16, 1); M.rect(b - 2, 152, 2, 16, 1);
      } else {
        // an hourglass in a roundel: the ring 2 px, the glass in outline with its upper bulb empty and the lower full of sand
        const cy = 121; M.ring(cx, cy, 10.5, 12.6, 1);
        M.rect(cx - 6, cy - 9, 12, 2, 1); M.rect(cx - 6, cy + 7, 12, 2, 1);
        M.line(cx - 5, cy - 7, cx - 1, cy - 1, 1, 2); M.line(cx + 4, cy - 7, cx, cy - 1, 1, 2);
        M.poly([[cx - 1, cy], [cx + 1, cy], [cx + 5.5, cy + 7], [cx - 5.5, cy + 7]], 1);
        M.rect(cx - 8, cy - 8, 2, 17, 1); M.rect(cx + 6, cy - 8, 2, 17, 1);
        // a framed panel below it, with a little blind trefoil head
        M.rect(L + 3, 138, 22, 2, 1); M.rect(L + 3, 168, 22, 2, 1); M.rect(L + 3, 138, 2, 32, 1); M.rect(R - 5, 138, 2, 32, 1);
        M.ring(cx, 149, 4, 6, 1, -Math.PI, 0); M.rect(cx - 6, 149, 2, 19, 1); M.rect(cx + 4, 149, 2, 19, 1);
      } }
    // paint it: the freestone flush, only a hair lighter on its upper and east edges; a hairline of lime round every piece
    const on = (x, y) => M.get(x, y) > 0;
    for (let y = 90; y < 182; y++) for (let x = 0; x < S; x++) {
      if (on(x, y)) { const s = y < 100 || y >= 172, up = !on(x, y - 1), rt = !on(x + 1, y), dn = !on(x, y + 1);
        let t = s ? (y < 100 ? [3.2, 2.8, 2.4, 1.6][y - 96] : [3, 2.6, 2.4, 1.8][y - 172]) : 2.4 + (up || rt ? 0.4 : 0) - (dn ? 0.3 : 0) - (hash(x >> 2, y >> 2, 24) < 0.12 ? 0.4 : 0);
        P(im, x, y, idx(LM, t)); tagSet(im, x, y, 2); }
      else if (y >= 96 && y < 176 && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) { P(im, x, y, idx(LM, 1)); tagSet(im, x, y, 0); } }
    for (let x = 0; x < S; x++) lift(im, x, 100, -1);                                                                      // under the string
    jointShade(im, -1);
    return settle(shade(im, -1));
  } },
  // 3. galleting: flints islanded in wide lime joints, the joints pressed full of small dark flint chips
  { k: 'by_flint_galleted', title: 'Galleted field flint: whole cobbles laid uncoursed, the wide joints pressed full of flint chips', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LM, 1.4);
    // field flints picked off the plough, laid whole and uncoursed: rounded cobbles in their grey-white skins, a knapped scar on some
    rubble(im, { seed: 9, joint: 2, tries: 9000, w: (f, q) => Math.round((f < 0.2 ? 12 : f < 0.6 ? 8 : 5) + q * 5), h: (f, q) => Math.round((f < 0.2 ? 9 : f < 0.6 ? 6 : 4) + q * 4),
      draw: (x, y, w, h, k) => nodule(im, x, y, w, h, { ...flintTone(hash(k, 5, 9)), seed: 900 + k, whole: hash(k, 6, 9) < 0.55, cortex: 0.35 }) });
    // the gallets: slivers of flint pressed edge-out into the joints, 3 or 4 long, tilted this way and that, the upper end catching light
    const CH = [[[0, 1, 'x'], [1, 1, 'x'], [2, 0, 'X']], [[0, 0, 'x'], [1, 0, 'x'], [2, 0, 'X'], [0, 1, 'k'], [1, 1, 'k']], [[0, 0, 'X'], [1, 1, 'x'], [2, 1, 'x']],
      [[0, 0, 'X'], [0, 1, 'x'], [0, 2, 'x']], [[0, 0, 'x'], [1, 0, 'X'], [0, 1, 'x'], [1, 1, 'k']], [[0, 2, 'x'], [1, 1, 'x'], [2, 1, 'x'], [3, 0, 'X']]];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      if (hash(x, y, 77) > 0.12) continue;
      const g = CH[Math.floor(hash(x, y, 78) * CH.length)]; let ok = true, near = false;
      for (const [i, j] of g) for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) if (tagAt(im, x + i + u, y + j + v)) ok = false;
      for (const [i, j] of g) for (const [u, v] of [[0, -2], [0, 2], [-2, 0], [2, 0], [0, -3], [0, 3]]) if (tagAt(im, x + i + u, y + j + v) === 1) near = true;
      if (!ok || !near) continue;
      for (const [i, j, c] of g) { P(im, x + i, y + j, c === 'X' ? idx(ST, 4) : c === 'k' ? idx(ST, 0.6) : idx(ST, 1.6)); tagSet(im, x + i, y + j, 3); }
    }
    jointShade(im, -1);
    return shade(im, -1);
  } },
  // 4. mural ledger tablets in two rows on string courses, set into a wall of small dark flint
  { k: 'by_ledger_tablets', title: 'Mural tablets of slate and freestone on one string course, in random small flint', kind: 'wall', paint() {
    const S = 256, im = mkI(S, LM, 0.6);
    limeGround(im, 0.8, 31);
    // the wall they are set in: small dark flints laid at random, tight in the lime (not coursed)
    rubble(im, { seed: 13, tries: 30000, w: (f, q) => (f < 0.2 ? 9 : f < 0.6 ? 6 : 4) + Math.floor(q * 5), h: (f, q) => (f < 0.2 ? 7 : f < 0.6 ? 5 : 3) + Math.floor(q * 3), draw: (x, y, w, h, k) => nodule(im, x, y, w, h, { R: ST, b: 1.5, seed: 1300 + k, cortex: 0.12, gl: 0.3 }) });
    jointShade(im, -1);
    for (const ys of [196]) for (let x = 0; x < S; x++) { [3, 2.2, 1.6, 0.6].forEach((t, j) => { P(im, x, ys + j, idx(LM, t + (j === 0 && x % 32 === 31 ? -1 : 0))); tagSet(im, x, ys + j, 2); }); for (let j = 0; j < 2; j++) lift(im, x - 1, ys + 4 + j, j ? -1 : -2); }
    // a tablet standing on yb; kind: rect | arch | gable | eared | oval; mat: slate | free
    const tablet = (x, yb, w, h, kind, mat, sd) => {
      const y = yb - h, inO = (i, j) => { if (kind === 'arch' && j < w / 2) { const dx = i + 0.5 - w / 2, dy = j + 0.5 - w / 2; return dx * dx + dy * dy <= (w / 2) * (w / 2); }
          if (kind === 'gable' && j < 7) return Math.abs(i + 0.5 - w / 2) <= ((j + 1) / 7) * (w / 2); if (kind === 'eared' && (i < 2 || i >= w - 2)) return j >= 2 && j < 8; return true; };
      const fr = mat === 'slate' ? 2 : 1, inI = (i, j) => { if (!inO(i, j)) return false; if (kind === 'oval') { const u = (i + 0.5 - w / 2) / (w / 2 - 3), v = (j + 0.5 - h / 2) / (h / 2 - 3); return u * u + v * v <= 1; }
          const ii = kind === 'eared' ? 2 : 0; return i >= fr + ii && i < w - fr - ii && j >= fr + (kind === 'gable' ? 6 : kind === 'arch' ? 1 : 0) && j < h - fr - 1 && inO(i, j - fr) && inO(i - fr, j) && inO(i + fr, j); };
      const FR = mat === 'slate' ? LM : LM, fb = mat === 'slate' ? 2.2 : 2.5, FI = mat === 'slate' ? IR : LM, fi = mat === 'slate' ? 2.1 : 1.8;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inO(i, j)) continue; const X = x + i, Y = y + j;
        const up = !inO(i, j - 1), dn = j === h - 1, lf = !inO(i - 1, j), rt = !inO(i + 1, j);
        if (inI(i, j)) { const iu = !inI(i, j - 1), il = !inI(i - 1, j), ir = !inI(i + 1, j), id = !inI(i, j + 1);
          P(im, X, Y, idx(FI, fi + (iu || ir ? -0.8 : 0) + (id || il ? 0.6 : 0))); }
        else P(im, X, Y, idx(FR, fb + (up || rt ? 1 : 0) - (dn || lf ? 1 : 0)));
        tagSet(im, X, Y, 2); }
      // the inscription, illegible, in the field; on slate the cut shows pale, on freestone dark
      const lc = mat === 'slate' ? idx(ST, 3.6) : idx(LM, 0.9), top = kind === 'arch' ? Math.ceil(w / 2) - 1 : kind === 'gable' ? 9 : kind === 'oval' ? Math.round(h * 0.28) : 5;
      const lw = kind === 'oval' ? w - 12 : w - 2 * fr - 6, lx = x + Math.round((w - lw) / 2), nl = Math.max(2, Math.floor((h - top - (kind === 'oval' ? Math.round(h * 0.3) : 6)) / 5));
      letters(im, lx, y + top + 1, lw, nl, lc, undefined, sd, { centre: true });
      // a device cut at the head: an urn (free) or a winged hourglass (slate)
      if (kind === 'arch' || kind === 'gable') { const cx = x + Math.floor(w / 2), cy = y + (kind === 'arch' ? 4 : 3), dc = mat === 'slate' ? idx(ST, 3.6) : idx(LM, 0.9);
        const G1 = mat === 'slate' ? ['x...x', 'xxxxx', '.x.x.', '..x..', '.x.x.', 'xxxxx'] : ['.x.', 'xxx', '.x.', 'xxx', 'xxx', '.x.'];
        G1.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'x') P(im, cx - (row.length >> 1) + i, cy + j, dc); }); }
      for (let j = 1; j <= h; j++) for (let k = 1; k <= 2; k++) if (!tagAt(im, x - k, y + j) || tagAt(im, x - k, y + j) === 1) lift(im, x - k, y + j, k === 1 ? -1 : 0);   // the tablet's shadow on the wall, west
    };
    // one row of them on the one string course (one motif in the tile's 256 px of height)
    // set at staggered heights as they were put up over the years: those standing above the string course each sit on a small
    // freestone ledge carried by a corbel, so none is left hanging
    const ledge = (x, yb, w) => { for (let i = -1; i <= w; i++) [2.8, 2, 1].forEach((t, j) => { P(im, x + i, yb + j, idx(LM, t + (i === w ? 0.4 : i === -1 ? -0.6 : 0))); tagSet(im, x + i, yb + j, 2); });
      const cx = x + (w >> 1); for (let j = 0; j < 5; j++) for (let i = -3 + (j >> 1); i < 3 - (j >> 1); i++) { P(im, cx + i, yb + 3 + j, idx(LM, 1.8 + (i === 2 - (j >> 1) ? 0.6 : 0) - (j === 4 ? 0.8 : 0))); tagSet(im, cx + i, yb + 3 + j, 2); }
      for (let i = -1; i <= w; i++) lift(im, x + i - 1, yb + 3, -1); };
    const T = [[6, 196, 24, 36, 'gable', 'slate', 3], [38, 174, 22, 46, 'arch', 'free', 5], [68, 188, 30, 30, 'oval', 'slate', 7], [106, 168, 20, 40, 'eared', 'free', 9],
      [134, 196, 22, 30, 'arch', 'slate', 11], [164, 180, 30, 26, 'rect', 'free', 13], [202, 172, 22, 42, 'gable', 'free', 15], [230, 192, 24, 34, 'eared', 'slate', 17]];
    for (const [x, yb, w, h, kind, mat, sd] of T) { if (yb < 196) ledge(x, yb, w); tablet(x, yb, w, h, kind, mat, sd); }
    return shade(im, -1);
  } },
  // 5. the Ashwardens' columbarium: round-headed niches in a freestone wall, each with an urn or closed by a lettered plate
  { k: 'by_columbarium', title: 'Columbarium wall of round-headed urn niches', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LM, 2);
    // the freestone face in courses 16 high, joints breaking at the niche piers
    for (let r = 0; r < 8; r++) { const ws = fit(S, [32, 32], r); let x = r % 2 ? 16 : 0; ws.forEach((w, n) => { const q = hash(n, r, 61); ashlarBlock(im, x, r * 16, w, 16, LM, 1.8 + (q < 0.3 ? -0.3 : q > 0.7 ? 0.3 : 0), { tag: 0, f: (i, j) => (i === 0 || j === 15 ? -0.8 : 0) }); x += w; }); }
    const kinds = ['urnB', 'plateS', 'urnK', 'urnS', 'urnA', 'plateF', 'broken', 'urnB2', 'empty', 'urnS2', 'plateS', 'urnA2', 'urnK2', 'plateF', 'urnB', 'urnS'];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const mx = c * 32 + (r % 2 ? 0 : 0), my = r * 32, x0 = mx + 6, w = 20, y0 = my + 4, h = 22, rad = 10, kind = kinds[(r * 4 + c + r) % kinds.length];
      const inN = (i, j) => i >= 0 && i < w && j < h && (j >= rad || (i + 0.5 - w / 2) ** 2 + (j + 0.5 - rad) ** 2 <= rad * rad) && j >= 0;
      // the surround: a 1 px chamfer lit on the west and foot (a recess: light falls in from the upper right)
      for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) if (!inN(i, j) && (inN(i + 1, j) || inN(i - 1, j) || inN(i, j + 1) || inN(i, j - 1))) P(im, x0 + i, y0 + j, idx(LM, inN(i + 1, j) || inN(i, j - 1) ? 3 : 0.6));
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inN(i, j)) continue; const lf = !inN(i - 1, j) || !inN(i - 2, j), top = !inN(i, j - 2), rt = !inN(i + 1, j) || !inN(i + 2, j);
        P(im, x0 + i, y0 + j, j >= h - 3 ? idx(LM, j === h - 3 ? 1.4 : 1) : lf ? idx(LM, 1) : top || rt ? idx(DP, 0) : idx(DP, 1)); }
      // the sill: a projecting slab under every niche, lit top, its shadow on the stone below
      for (let i = -3; i < w + 3; i++) { P(im, x0 + i, y0 + h, idx(LM, 3)); P(im, x0 + i, y0 + h + 1, idx(LM, 2)); P(im, x0 + i, y0 + h + 2, idx(LM, 1)); lift(im, x0 + i - 1, y0 + h + 3, -1); lift(im, x0 + i - 1, y0 + h + 4, -1); }
      for (const [ex, n] of [[x0 - 3, 4 + Math.floor(hash(c, r, 68) * 5)], [x0 + w + 1, 3 + Math.floor(hash(c, r, 69) * 4)]]) for (let j = 0; j < n; j++) for (let i = 0; i < 2; i++) lift(im, ex + i, y0 + h + 3 + j, j < n - 1 ? -1 : 0);   // weathering run off the sill ends
      const cx = x0 + w / 2, yb = y0 + h - 2, q = hash(c, r, 67);
      if (kind === 'urnB' || kind === 'urnB2') { vessel(im, cx, yb, kind === 'urnB' ? [1, 2, 1, 3, 4, 5, 5, 5, 4, 3, 2, 2, 3] : [1, 3, 2, 4, 5, 5, 4, 4, 3, 2, 3], E.bronze, 1.5, { band: [3] });
        for (let j = 0; j < 4; j++) P(im, Math.round(cx) - 2, yb - 7 + j, idx(E.verdigris, j < 2 ? 1.6 : 1)); }
      else if (kind === 'urnK' || kind === 'urnK2') { vessel(im, cx, yb, kind === 'urnK' ? [2, 3, 2, 3, 4, 5, 5, 4, 4, 3, 2] : [3, 2, 2, 4, 5, 5, 5, 4, 3], DP, 2.2); P(im, Math.round(cx) + 2, yb - 7, idx(ST, 5)); P(im, Math.round(cx) + 2, yb - 6, idx(ST, 4)); }
      else if (kind === 'urnS' || kind === 'urnS2') { vessel(im, cx, yb, kind === 'urnS' ? [1, 1, 3, 2, 4, 5, 6, 6, 5, 4, 2, 2, 4] : [2, 4, 3, 5, 5, 6, 5, 4, 2, 4], LM, 1.1, { band: [2] }); }
      else if (kind === 'urnA' || kind === 'urnA2') { vessel(im, cx, yb, kind === 'urnA' ? [3, 3, 4, 5, 5, 5, 5, 4, 4, 3] : [2, 2, 3, 4, 5, 6, 6, 5, 4, 3], AS, 1.8, { band: [3, 6] }); }
      if (kind === 'plateS' || kind === 'plateF' || kind === 'broken') { const sl = kind === 'plateS', R = sl ? IR : LM, b = sl ? 2.2 : 2.4;
        for (let j = 0; j < h - 2; j++) for (let i = 1; i < w - 1; i++) { if (!inN(i, j) || !inN(i - 1, j) || !inN(i + 1, j)) continue; if (kind === 'broken' && j < h - 8 - Math.round(Math.abs(i - 9) * 0.6) + (i > 12 ? 3 : 0)) continue;
          P(im, x0 + i, y0 + j, idx(R, b + (j === 0 || !inN(i, j - 1) ? 1 : 0) + (i === w - 2 ? 0.6 : 0) - (i === 1 ? 0.6 : 0))); }
        if (kind !== 'broken') letters(im, x0 + 4, y0 + 7, w - 8, 3, sl ? idx(ST, 3.6) : idx(LM, 0.9), undefined, r * 4 + c, { centre: true });
        else { vessel(im, cx + 1, y0 + h - 9, [2, 3, 3, 4, 4], E.bronze, 1.9); for (let i = 1; i < w - 1; i++) if (inN(i, h - 9)) lift(im, x0 + i, y0 + h - 8 - Math.round(Math.abs(i - 9) * 0.6) + (i > 12 ? 3 : 0), 1); } }
      if (kind === 'empty') for (let i = 3; i < 9; i++) P(im, x0 + i, yb + 1 - (i > 6 ? 1 : 0), idx(AS, 1.6));   // a little spilled ash on the niche floor
      void q;
    }
    return settle(shade(im, -1));
  } },
  // 6. the grave earth cut away, 256: crisp strata (dark humus, packed chalk rubble, laminated brown clay, a flint gravel seam, grey
  // clay, dark clay), one grave cut through them and backfilled in mixed lumps, and at its foot ONE old coffin seen from its side: two
  // side planks, no fittings; its lid has broken across the middle and gone down into the box in a V, the side board rotted away above
  // it, the backfill run in over the broken boards. Yew roots of every size thread it, wandering, branching. No stone brighter than 130.
  { k: 'by_grave_earth', title: 'Grave earth cut away: strata, a coffin with its lid fallen in, yew roots', kind: 'wall', paint() {
    const S = 256, im = mkI(S, DT, 1), Wv = field(5, S, 4, 3), Wv2 = field(8, S, 5, 5);
    const tops = [0, 22, 52, 108, 126, 170], edge = (n, x) => tops[n] + (n ? Math.round(Wv(x, n * 9) * 3 + Wv2(x * 2, n) * 1.6) : 0);
    const bandAt = (x, y) => { let k = 0; for (let n = 0; n < tops.length; n++) if (y >= edge(n, x)) k = n; return k; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const k = bandAt(x, y), d = y - edge(k, x), lam = hash(Math.floor((x + y * 5) / 7), y, 31);
      let c;
      if (k === 0) c = idx(DT, 1 + (lam < 0.2 ? -0.6 : lam > 0.85 ? 0.6 : 0));
      else if (k === 1) c = idx(DT, 2);
      else if (k === 2) c = idx(EA, 3.2 + (lam < 0.22 ? -0.8 : lam > 0.86 ? 0.8 : 0));
      else if (k === 3) c = idx(DT, 1.4);
      else if (k === 4) c = idx(EA, 2.2 + (lam < 0.2 ? -0.8 : lam > 0.88 ? 0.8 : 0));
      else c = idx(DT, 1.4 + (lam < 0.18 ? 0.7 : lam > 0.9 ? -0.6 : 0));
      if (d === 0 && k > 0) c = idx(k === 2 || k === 4 ? EA : DT, k === 2 ? 4 : k === 4 ? 3 : 2.6);
      P(im, x, y, c); }
    for (let x = 0; x < S; x++) P(im, x, edge(3, x) - 1, idx(RU, 1));                                                     // iron pan at the clay's foot
    // chalk lumps packed in the rubble bed, flint pebbles in the gravel seam: whole stones, lit dull, seated
    for (let k = 0; k < 70; k++) { const x = Math.floor(hash(k, 1, 51) * S), w = 4 + Math.floor(hash(k, 2, 51) * 5), y = edge(1, x) + 2 + Math.floor(hash(k, 3, 51) * 24); if (y + 4 >= edge(2, x)) continue; pebble(im, x, y, w, 3 + Math.floor(hash(k, 4, 51) * 2), BN, hash(k, 5, 51) < 0.6 ? 0.4 : 0); }
    for (let k = 0; k < 40; k++) { const x = Math.floor(hash(k, 1, 52) * S), w = 5 + Math.floor(hash(k, 2, 52) * 4), y = edge(3, x) + 2 + Math.floor(hash(k, 3, 52) * 10); if (y + 5 >= edge(4, x)) continue; nodule(im, x, y, w, 4 + Math.floor(hash(k, 4, 52) * 2), { ...flintTone(hash(k, 5, 52)), seed: 520 + k, cortex: 0, gt: 4, tag: false }); }
    // the grave cut and its backfill: lumps of every bed thrown back mixed, a few chalk lumps in it
    const cutL = (y) => 98 + Math.round(y * 0.04), cutR = (y) => 206 - Math.round(y * 0.03), cy0 = 3, cy1 = 214, BF = field(22, S, 7, 9);
    const inCut = (x, y) => { x = ((x % S) + S) % S; return y >= cy0 && y < cy1 && x >= cutL(y) && x < cutR(y); };
    for (let y = cy0; y < cy1; y++) for (let x = cutL(y); x < cutR(y); x++) P(im, x, y, idx(DT, BF(x, y * 1.5) > 0.2 ? 1.4 : 0.8));
    rubble(im, { seed: 27, tries: 4000, joint: 1, w: (f, q) => (f ? 4 : 6) + Math.floor(q * (f ? 4 : 7)), h: (f, q) => 3 + Math.floor(q * (f ? 2 : 4)),
      draw: (x, y, w, h, k) => { const q = hash(k, 1, 28), R = q < 0.35 ? EA : DT, b = q < 0.35 ? 2.8 : q < 0.7 ? 1.7 : 1.2;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inCut(x + i, y + j) || ((i === 0 || i === w - 1) && (j === 0 || j === h - 1))) continue;
          P(im, x + i, y + j, idx(R, b + (j === 0 ? (i > w / 2 ? 0.7 : 0.3) : 0) - (j === h - 1 ? 0.7 : 0) - (i === 0 ? 0.3 : 0))); } } });
    for (let k = 0; k < 40; k++) { const y = cy0 + 4 + Math.floor(hash(k, 2, 26) * 170), x = cutL(y) + 3 + Math.floor(hash(k, 1, 26) * (cutR(y) - cutL(y) - 10)), q = hash(k, 3, 26);
      if (q < 0.4) pebble(im, x, y, 3 + Math.floor(q * 6), 2 + Math.floor(q * 3), BN, 0.3); else if (q < 0.75) pebble(im, x, y, 4 + Math.floor(q * 3), 3, EA, 3.4); else pebble(im, x, y, 5, 3, DT, 0.6, { seat: false }); }
    for (let y = cy0; y < cy1; y++) { P(im, cutL(y) - 1, y, idx(DT, 0.4)); P(im, cutL(y) - 2, y, idx(DT, 0.8)); P(im, cutR(y), y, idx(EA, 4)); P(im, cutR(y) + 1, y, idx(EA, 3)); }
    // yew roots: a great one wandering down from the humus with two branches, two middling ones, and fine rootlets, each its own path
    const walk = (x, y, n, a, sd) => { const pts = [[x, y]]; for (let k = 0; k < n; k++) { a = Math.max(-1.25, Math.min(1.25, a + (hash(k, 1, sd) - 0.5) * 1.1)); const l = 6 + hash(k, 2, sd) * 9; x += Math.sin(a) * l; y += Math.cos(a) * l * (0.55 + hash(k, 3, sd) * 0.4); pts.push([x, y]); } return pts; };
    const big = walk(30, 4, 14, 0.5, 71); root(im, big, (t) => Math.max(2, Math.round(5 - t * 3.4)), RU, [1.8, 0.8, 0.1]);
    for (const [i, a, n, sd] of [[4, -0.9, 6, 72], [9, 0.9, 5, 73]]) { const [bx, by] = big[i]; root(im, walk(bx, by, n, a, sd), (t) => (t < 0.5 ? 3 : 2), RU, [1.6, 0.8, 0]); }
    root(im, walk(228, 6, 9, -0.4, 74), (t) => (t < 0.4 ? 3 : 2), WD, [2.4, 1.4, 0.4]); root(im, walk(150, 10, 7, 0.7, 75), (t) => (t < 0.6 ? 3 : 2), RU, [1.6, 0.8, 0]);
    for (const [x, y, n, a, sd] of [[70, 14, 4, -0.6, 76], [118, 30, 3, 0.4, 77], [182, 18, 4, -0.2, 78], [246, 60, 3, 0.8, 79], [12, 120, 3, 0.3, 80], [210, 140, 3, -0.7, 81]])
    for (const [x, y, n, a, sd] of [[70, 14, 4, -0.6, 76], [118, 30, 3, 0.4, 77], [182, 18, 4, -0.2, 78], [246, 60, 3, 0.8, 79], [12, 120, 3, 0.3, 80], [210, 140, 3, -0.7, 81]]) root(im, walk(x, y, n, a, sd), 1, RU, [1.4, 1.4, 1.4]);
    // the coffin, x 104..198, y 182..207: the side in two planks on a dark foot, the lid's edge on top; the side's top rotted out over the
    // middle, and through the rot the lid's two halves gone down in a V, splintered where they broke, the backfill run in over them
    const x0 = 104, x1 = 198, yt = 182, yb = 207, mid = 152, gap = (x) => { const u = (x - mid) / 15; return Math.abs(u) < 1 ? Math.max(0, Math.round(9 * (1 - u * u) + Math.sin(x * 1.7) * 1.3)) : 0; };
    for (let x = x0 - 1; x <= x1; x++) { P(im, x, yb + 1, idx(DT, 0.4)); P(im, x, yb + 2, idx(DT, 0.8)); }
    for (let x = x0; x < x1; x++) for (let y = yt; y <= yb; y++) { const j = y - yt, g = gap(x); let t;
      if (j < g) continue;
      if (j === g && g) t = 3; else if (j < 3) t = [3.4, 2.6, 1.6][j];
      else if (j === 3 || j === 14) t = 0.8; else if (j === 15) t = 3; else if (y >= yb - 1) t = 0.8;
      else { t = 2.4; const q = hash(Math.floor((x + j * 7) / 7), j, 17); if (q < 0.16) t -= 0.8; else if (q > 0.9) t += 0.5; }
      if (x === x0) t -= 1; else if (x === x1 - 1 && j > 0) t += 0.6;
      P(im, x, y, idx(WD, t)); }
    for (let x = x0; x < x1; x++) { const g = gap(x); if (!g) continue; const lv = yt + 1 + Math.round((15 - Math.abs(x + 0.5 - mid)) * 0.55);
      for (let y = yt; y < yt + g; y++) P(im, x, y, y < lv ? G(im, x, y - 40) : y < lv + 3 ? idx(WD, [3, 2, 1.2][y - lv]) : idx(WD, 0.8)); }
    for (const [x, d] of [[x0 - 2, -1], [x0 - 1, 0], [x1, 0], [x1 + 1, -1]]) [3.4, 2.6, 1.6].forEach((t, j) => P(im, x, yt + j, idx(WD, t + d)));     // the lid's moulded edge overhangs the box
    for (const [x, d] of [[x0 - 1, -1], [x1, 0]]) { P(im, x, yb - 1, idx(WD, 1.6 + d)); P(im, x, yb, idx(WD, 0.8)); }                         // and so does its foot
    for (const [x, y, t] of [[mid - 2, 190, 3.4], [mid - 1, 191, 2.6], [mid + 1, 191, 2.6], [mid + 2, 190, 3.4]]) P(im, x, y, idx(WD, t));
    return im;
  } },
];
