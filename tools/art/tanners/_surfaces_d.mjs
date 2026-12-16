// Tanners' Steps surfaces, part D: ceilings, the soffit seen side-on (roster in _surfaces_a.mjs). The engine shows only the BOTTOM 32
// rows of a ceiling (rows 96..127) under the masonry, so each one's subject is drawn whole in that band, its foot facing the room;
// the rows over it go on up into the roof (boards, purlins, more of the same at other offsets), never one stamp repeated.
//  tn_ceil_loft_hides | tn_ceil_skein_poles | tn_ceil_louvre_roof | tn_ceil_steam_vault | tn_ceil_watch_beams
import { P, G, idx, hash, lift, soak, mkI, rect, fit, rubbleMap, paintCells, cid, skein, blot, MI, LS, ST, WD, EA, BK, IR, LM, BN, FC, GM, LT, DT, RB, CP, CPP, GL, PO, GD, HL, SK, DP } from './_surfaces_kit.mjs';

const S = 128;
// a round pole along the whole width at row y (3 rows: lit, body, shade), iron hangers up to the boards at the given xs
function poleRow(im, y, hx, top = 0) {
  for (let x = 0; x < S; x++) [3.2, 2.4, 1.2].forEach((t, j) => P(im, x, y + j, idx(WD, t)));
  for (const x of hx) for (let yy = top; yy < y; yy++) { P(im, x, yy, idx(IR, 1.4)); P(im, x + 1, yy, idx(IR, 2.8)); }
}
// a hide thrown over a pole, hair side out, its top rolled over the pole (a lit roll, a shadow under it); it widens a little as it falls
// and ends in a skin's outline: hung by the back (neck true) a blunt shank at each corner and the neck between, the belly edges riding up
// a few rows between them; hung by the flank, a fore shank and a hind shank at the corners and the belly sagging between; two folds wander
// down it (a dark crease, a lit ridge beside it); lit on its east edge, darker on its west and at its foot
function hide(im, x0, y0, w, len, R, b, sd, neck) {
  const W = w + 4, cn = Math.floor(W / 2) + Math.round((hash(sd, 3, 5) - 0.5) * 6), dl = hash(sd, 4, 5) < 0.5 ? 0 : 2, dr = hash(sd, 5, 5) < 0.5 ? 1 : 3;
  const tip = [2, 1, 0, 0, 1];
  const foot = (k) => {                                                  // the hide's length in column k (0..W-1 of its widest row)
    if (k < 5) return len - dl - tip[k];
    if (k >= W - 5) return len - dr - tip[W - 1 - k];
    if (neck) { if (Math.abs(k - cn) <= 4) return len - 1 - [3, 1, 1, 0, 0, 0, 1, 1, 3][k - cn + 4];
      const [g0, g1] = k < cn ? [5, cn - 5] : [cn + 5, W - 6], t = (k - g0 + 0.5) / (g1 - g0 + 1); return len - 5 - Math.round(Math.sin(t * Math.PI) * 2); }
    const t = (k - 4.5) / (W - 10); return len - 3 - dl - Math.round(Math.sin(t * Math.PI) * 3 + 1);
  };
  const f1 = Math.round(W * 0.3), f2 = Math.round(W * 0.68);
  for (let j = 0; j < len; j++) { const lo = 2 - Math.min(2, Math.floor(j / 8)), hi = W - 3 + Math.min(2, Math.floor(j / 9));
    for (let k = lo; k <= hi; k++) { const L = foot(k); if (j >= L) continue;
      const wan = (j > 12 ? 1 : 0) - (j > 21 ? 1 : 0);
      let t = b;
      if (j === 0) t += 1.2; else if (j === 1) t += 0.6; else if (j === 3) t -= 0.7;
      else if (j > 3) { if (k === f1 + wan || k === f2 - wan) t -= 0.8; else if (k === f1 + wan + 1 || k === f2 - wan + 1) t += 0.5; }
      if (k === hi || foot(k + 1) <= j) t += 0.5; else if (k === lo || foot(k - 1) <= j) t -= 0.7;
      if (j === L - 1) t -= 0.9;
      P(im, x0 - 2 + k, y0 + j, idx(R, t)); } }
}

export const ITEMS = [
  // 18. a drying loft seen from under its floor: the boards, and three poles let down on iron hangers, each with three or four whole
  //     hides thrown over it to dry, hair side out: every skin its own size and drop (28..32 long), its neck and shanks hanging lower
  //     than its belly edges, folded where it hangs; each pole's hides at their own places
  { k: 'tn_ceil_loft_hides', title: 'Drying-loft poles, whole hides thrown over them', kind: 'ceiling', paint() {
    const im = mkI(S, EA, 0.4);
    const ROWS = [[10, [[4, 21, 30, FC, 1.6, 1], [46, 23, 31, LT, 2.4, 0], [88, 20, 28, GM, 1.2, 1]], [35, 78, 119]],
                  [53, [[24, 22, 31, GM, 1.4, 0], [66, 20, 29, FC, 2.2, 1], [106, 21, 32, LT, 2.2, 1]], [56, 96, 12]],
                  [97, [[10, 20, 31, LT, 2.6, 1], [52, 22, 30, FC, 2.2, 0], [92, 21, 31, GM, 1.2, 1]], [41, 83, 122]]];
    ROWS.forEach(([py, , hx], r) => { for (const x of hx) for (let yy = r === 0 ? 0 : ROWS[r - 1][0] + 3; yy < py; yy++) { P(im, x, yy, idx(IR, 1.4)); P(im, x + 1, yy, idx(IR, 2.8)); } });
    ROWS.forEach(([py, H], r) => { poleRow(im, py, []); H.forEach(([x, w, len, R, b, nk], k) => hide(im, x, py - 1, w, len, R, b, r * 7 + k, nk)); });
    return im;
  } },
  // 19. under a dye-house roof: boards and purlins, and skein poles hung from them on iron hangers; over each pole the hanks are
  //     looped in bunches of one dye (madder, woad, weld, undyed), each hank twisted and hanging 28..32, the bunches set differently
  //     on every pole; the lowest pole's hanks fill the soffit
  { k: 'tn_ceil_skein_poles', title: 'Skein poles under a dye-house roof, long hanks in bunches', kind: 'ceiling', paint() {
    const im = mkI(S, EA, 0.5);
    for (let x = 0; x < S; x++) for (let j = 0; j < 4; j++) P(im, x, j, idx(BK, [2, 2.6, 2.2, 1.2][j] + (x % 19 === 0 ? -1 : 0)));
    for (let x = 0; x < S; x++) for (let j = 0; j < 6; j++) P(im, x, 50 + j, idx(WD, [2.8, 2.4, 2.2, 2, 1.6, 1][j] + (hash(x >> 3, j, 3) < 0.15 && j > 0 && j < 5 ? -0.6 : 0)));   // a purlin
    const D = [[CPP[0], CPP[1], CPP[2]], [GL[0], GL[1], PO[3]], [GD[0], RB[2], RB[3]], [EA[2], GM[0], GM[1]], [HL[2], HL[3], HL[4]]];
    for (const [py, sd, hx] of [[12, 3, [20, 84]], [96, 7, [40, 104]]]) {
      poleRow(im, py, hx, py === 12 ? 4 : 56);
      let x = 2 + sd, bi = sd; while (x < S - 8) { const n = 3 + Math.floor(hash(x, sd, 4) * 3), d = D[bi % D.length];
        for (let k = 0; k < n && x < S - 7; k++) { if (hx.some((h) => x + 6 > h - 1 && x < h + 3)) { x += 3; continue; } const len = (py > 90 ? 27 : 28) + Math.floor(hash(x, sd, 5) * 4); skein(im, x, py + 1, 6, len, d, { twist: 5, flip: k % 2 === 1, seed: x + sd }); x += 7; }
        x += 4 + Math.floor(hash(x, sd, 6) * 6); bi += 1 + Math.floor(hash(x, sd, 7) * 2); }
      poleRow(im, py, []);
    }
    return im;
  } },
  // 20. the louvred ridge of a drying loft seen from inside: slats 4..5 px set slanting (a lit edge, the slat, its shadow, the night
  //     through a dark gap), running unbroken over the tile's edges; purlins across at uneven spacings and rafters down at uneven ones
  { k: 'tn_ceil_louvre_roof', title: 'Louvred roof from inside: slanting slats, purlins and rafters', kind: 'ceiling', paint() {
    const im = mkI(S, SK, 1);
    // slats rising one in two to the east, 8 rows apart (128 / 8 and 64 / 8 whole, so they run on over both edges): a lit edge,
    // three rows of face, a shadow under, then the night through the gap
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = (((y + (x >> 1)) % 8) + 8) % 8;
      P(im, x, y, u === 0 ? idx(WD, 3.4) : u < 4 ? idx(WD, [0, 2.6, 2.3, 1.9][u]) : u === 4 ? idx(WD, 1) : u === 5 ? idx(EA, 0.5) : idx(SK, u === 6 ? 1.2 : 1.8)); }
    // two rafters behind the purlins, 61 and 67 apart
    for (const [x0, w] of [[37, 7], [98, 5]]) for (let y = 0; y < S; y++) for (let i = 0; i < w; i++) P(im, x0 + i, y, idx(WD, (i === w - 1 ? 3 : i === 0 ? 1 : i === 1 ? 1.6 : 2.2) + (y % 41 === 7 && i > 0 && i < w - 1 ? -0.8 : 0)));
    // purlins across, nearer than the rafters, at uneven heights and of uneven size, each casting a shadow row on the slats under it
    for (const [y0, h, sc] of [[9, 4, 70], [50, 7, 14], [104, 6, 62]]) { for (let x = 0; x < S; x++) { for (let j = 0; j < h; j++) P(im, x, y0 + j, idx(WD, j === 0 ? 3.2 : j === h - 1 ? 0.8 : j === h - 2 ? 1.6 : 2.4 - (j === 1 ? 0 : 0.2)));
        lift(im, x, y0 + h, -1); }
      for (let j = 1; j < h - 1; j++) { P(im, sc, y0 + j, idx(WD, 0.8)); P(im, sc + 1, y0 + j, idx(WD, 3)); }      // a butt joint
      for (const bx of [sc - 4, sc + 4]) { P(im, bx, y0 + 2, idx(IR, 3)); P(im, bx + 1, y0 + 2, idx(IR, 4)); P(im, bx, y0 + 3, idx(IR, 2)); P(im, bx + 1, y0 + 3, idx(IR, 3)); } }
    return im;
  } },
  // 21. a dye cellar's barrel vault of rubble, lampstone and a few cold stones in rough rings; damp-dark; where the boilers' steam
  //     meets it, it blooms in pale clusters from the crown and rolls along the soffit, lime streaks dried under it
  { k: 'tn_ceil_steam_vault', title: "Dye cellar's rubble barrel vault, steam blooming from the crown", kind: 'ceiling', paint() {
    const im = mkI(S, EA, 0.6);
    // the courses close up toward the crown (row 99) as the vault turns away overhead, and open again below it toward the springing
    const hs = [7, 10, 11, 10, 11, 10, 9, 8, 7, 6, 5, 4, 4, 5, 7, 14];
    const { M } = rubbleMap(S, { hs, seed: 53, pin: 0.35, pinW: 22, drop: 0.45, round2: 0.45, wob: 0.4, w: (n, q, r) => (hs[r] < 6 ? 12 : 6) + Math.floor(q * (hs[r] < 6 ? 18 : 20)) });
    const ys = []; hs.reduce((y, h) => { ys.push([y, h]); return y + h; }, 0);
    const course = (y) => ys.find(([y0, h]) => y >= y0 && y < y0 + h) || ys[0];
    paintCells(im, M, (k) => { const q = hash(k, 1, 54), cool = hash(k, 2, 54) < 0.16; return { R: cool ? ST : LS, t: (cool ? [1.8, 2.2, 2.5] : [2, 2.4, 2.8])[q < 0.34 ? 0 : q < 0.7 ? 1 : 2] }; }, { J: [EA, 0.5], hi: 0.8, lo: 0.9, e: 0.4 });
    for (let y = 0; y < S; y++) { const h = course(y)[1]; if (h < 8) for (let x = 0; x < S; x++) lift(im, x, y, -(8 - h) * 0.16); }   // the turned-away courses darker
    // steam: three blooms of their own widths, hanging from the underside of the crown course (a flat top on its joint line, row 97)
    // and billowing DOWN in broad rounds of 4..6 px, its foot a row of uneven lobes; the mist ramp's middle, never brighter: the body
    // MI 2, the lower rims and the flat top (in the course's shadow) MI 1
    const TOP = 98, mask = new Int8Array(S * S), on = (x, y) => y >= TOP && y < S && mask[y * S + (((x % S) + S) % S)] === 1;
    const round = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const Y = cy + y; if (Y >= TOP && Y < S && x * x + y * y <= r * r + r * 0.5) mask[Y * S + (((cx + x) % S) + S) % S] = 1; } };
    for (const [x0, w, sd] of [[6, 36, 1], [55, 18, 2], [86, 26, 3]]) {
      const n = Math.max(2, Math.round((w - 4) / 7)); for (let q = 0; q < n; q++) { const x = x0 + 4 + Math.round(q * (w - 8) / (n - 1)), r = 4 + Math.floor(hash(q, sd, 57) * 3); round(x, TOP + r - 2 + Math.floor(hash(q, sd, 58) * 4), r); }
      for (let x = x0 + 1; x < x0 + w - 1; x++) for (let y = TOP; y < TOP + 3; y++) mask[y * S + (((x % S) + S) % S)] = 1; }
    for (let y = TOP; y < S; y++) for (let x = 0; x < S; x++) if (on(x, y)) P(im, x, y, y === TOP || !on(x, y + 1) || !on(x, y + 2) && !on(x - 1, y + 1) || (!on(x - 1, y) && y > TOP + 2) ? MI[1] : MI[2]);
    return im;
  } },
  // 22. the Lantern Watch house's ceiling: tarred boarding above, joists running into the room (their sawn ends in a row at 21..22 px
  //     centres, the lower arrises chamfered and the chamfers painted oxblood), sitting on the summer beam that runs across under
  //     them; iron lantern hooks under the beam, each a 2 px bar turned up at its foot
  { k: 'tn_ceil_watch_beams', title: 'Watch-house joists on the summer beam, oxblood chamfers, lantern hooks', kind: 'ceiling', paint() {
    const im = mkI(S, IR, 0.6);
    // the tarred boarding of the floor above: boards 8 high, their butts staggered, a little lighter where the lanterns' smoke is not
    for (let y = 11; y < 100; y++) { const bd = Math.floor((y - 11) / 8), j = (y - 11) % 8, bt = Math.floor(hash(bd, 1, 31) * 64);
      for (let x = 0; x < S; x++) { const u = (x - bt + 128) % 64; P(im, x, y, j === 7 ? IR[0] : u === 0 && j > 0 ? IR[0] : u === 1 && j > 0 ? IR[2] : idx(IR, j === 0 ? 1.8 : 1.2)); } }
    // the floor's edge board over the joists, lit
    for (let x = 0; x < S; x++) [2.6, 2, 1.6, 1].forEach((t, j) => P(im, x, 96 + j, idx(IR, t)));
    // joist ends at 21..22 px centres, 10 wide: sawn ends lit on top and east, the two lower arrises chamfered and painted oxblood
    for (const x0 of [3, 24, 46, 67, 88, 110]) for (let j = 0; j < 11; j++) for (let i = 0; i < 10; i++) {
      const cl = j - 9 - i, cr = j - 9 - (9 - i);                       // the chamfers: 2 px at 45 degrees off each lower corner
      if (cl > 0 || cr > 0) continue;
      P(im, x0 + i, 100 + j, cl === 0 ? CP[1] : cr === 0 ? CP[1] : idx(IR, 2 + (j === 0 ? 0.8 : 0) + (i === 9 ? 0.6 : i === 0 ? -0.6 : 0) + (j > 0 && i > 2 && i < 6 && j % 4 === 2 ? -0.3 : 0))); }
    // the summer beam under them, 9 high: a lit top, its lower arrises chamfered oxblood; iron straps with two bolts
    for (let x = 0; x < S; x++) for (let j = 0; j < 9; j++) P(im, x, 111 + j, j === 8 ? CP[0] : j === 7 ? CP[1] : idx(IR, [3, 2.5, 2.2, 2, 1.8, 1.6, 1.3][j]));
    for (const x0 of [14, 78]) { for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) P(im, x0 + i, 111 + j, idx(IR, 3 + (i === 3 ? 0.6 : 0))); for (const by of [113, 116]) { P(im, x0 + 1, by, idx(IR, 4)); P(im, x0 + 2, by, idx(IR, 5)); } }
    // lantern hooks under the beam: a 2 px bar 7 long from a small plate, its foot turned up 3 px
    for (const hx of [36, 99]) { for (let j = 0; j < 3; j++) for (let i = -1; i < 3; i++) P(im, hx + i, 117 + j, idx(IR, j === 0 ? 4 : i === 2 ? 3.4 : 2.6));
      P(im, hx, 120, idx(IR, 2.2)); P(im, hx + 1, 120, idx(IR, 3.6));
      for (let j = 0; j < 6; j++) { P(im, hx, 121 + j, idx(IR, 2.2)); P(im, hx + 1, 121 + j, idx(IR, 3.6)); }
      for (let i = 2; i < 4; i++) { P(im, hx + i, 125, idx(IR, 3.4)); P(im, hx + i, 126, idx(IR, 2.2)); } for (const yy of [123, 124]) { P(im, hx + 3, yy, idx(IR, 3.4)); P(im, hx + 4, yy, idx(IR, 2.6)); } }
    return im;
  } },
];
