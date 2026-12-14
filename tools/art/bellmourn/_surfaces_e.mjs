// Bellmourn surfaces, part E: six ceilings (seen from below).
//  oak_joist_plaster | thatch_underside | stable_rafters | cathedral_rib_vault | loft_plank_underside | canopy_boarding   (all 128)
import { mkI, P, G, rect, field, idx, hash, lift, beam, runs, split, blot, stone, disc, ST2, WO, HA, EAR, DE, IRN, GRS, BK, E } from './_surfaces_kit.mjs';

export const PART_E = [
  // 24. a parlour ceiling: oak joists every 32 px with a chamfer, a heavy summer beam across them, lime plaster between, smoke-browned where the hearth sits
  { k: 'oak_joist_plaster', title: 'Oak joists and summer beam over lime plaster', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, HA, 5), F = field(301, S, 5, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y); P(im, x, y, idx(HA, 5 - (f > 0.45 ? 0.9 : 0))); }
    for (const y0 of [8, 40, 72, 104]) { // the joists; each casts a shadow on the plaster below it (the lamp is under the floor)
      for (let x = 0; x < S; x++) { lift(im, x, y0 + 10, -1.6); lift(im, x, y0 + 11, -0.9); }
      beam(im, 0, y0, S, 10, { seed: y0, b: 2.6 }); for (let x = 0; x < S; x++) { P(im, x, y0 + 1, idx(WO, 3.6)); P(im, x, y0 + 9, idx(WO, 1)); } // the chamfers: a lit arris above, a dark one below
      for (let x = 5; x < S; x += 32) { P(im, x, y0 + 4, WO[1]); P(im, x + 1, y0 + 4, WO[4]); } }
    // the summer beam runs across the joists at right angles and is let over them
    for (let j = 0; j < 14; j++) for (let y = 0; y < S; y++) { const g = hash(j, (y / 9) | 0, 7); let t = [3.2, 3.8, 3.4, 3.2, 3, 3, 3, 3, 3, 2.8, 2.6, 2.2, 1.6, 1.2][j] + (g < 0.2 ? -0.6 : g > 0.88 ? 0.5 : 0); P(im, 100 + j, y, idx(WO, t)); }
    for (let y = 0; y < S; y++) { lift(im, 114, y, -1.6); lift(im, 115, y, -0.9); lift(im, 99, y, -1); }
    for (let y = 6; y < S; y += 32) { P(im, 106, y, WO[0]); P(im, 107, y, WO[1]); P(im, 106, y + 1, WO[5]); }
    return im;
  } },
  // 25. the underside of thatch: rafter poles round and rough, hazel purlins lashed across them with tarred cord, reed butts hanging between, soot-black
  { k: 'thatch_underside', title: 'Sooted thatch under its rafters and purlins', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, BK, 2), F = field(311, S, 6, 4);
    for (let x = 0; x < S; x += 2) { let y = 0; while (y < S) { const seg = 5 + Math.floor(hash(x, y, 5) * 8), g = hash(x >> 1, y + 7, 9); for (let j = y; j < Math.min(S, y + seg); j++) for (let i = 0; i < 2; i++) P(im, x + i, j, idx(BK, 2 + (g < 0.3 ? -0.8 : g > 0.8 ? 0.8 : 0) + (F(x, j) < -0.35 ? -0.8 : 0) + (i ? 0.3 : -0.3))); y += seg; } }
    for (const y0 of [18, 82]) { // purlins: hazel rods
      for (let x = 0; x < S; x++) { for (let j = 0; j < 6; j++) P(im, x, y0 + j, idx(WO, [3.2, 3.6, 2.8, 2.2, 1.6, 1][j])); lift(im, x, y0 + 6, -1.4); }
      for (let x = 4; x < S; x += 16) { for (let j = -1; j < 7; j++) { P(im, x, y0 + j, WO[0]); P(im, x + 1, y0 + j, j % 2 ? WO[2] : WO[1]); P(im, x + 2, y0 + j, WO[1]); } } // the lashings
    }
    for (const x0 of [26, 90]) { for (let j = 0; j < S; j++) for (let i = 0; i < 12; i++) { const g = hash(j >> 3, i, 12); const t = [1.4, 2.4, 3, 3.4, 3.6, 3.8, 3.8, 3.4, 3, 2.4, 1.6, 0.8][i] + (g < 0.2 ? -0.5 : 0); P(im, x0 + i, j, idx(WO, t)); } for (let j = 0; j < S; j++) { lift(im, x0 - 1, j, -1.2); lift(im, x0 + 12, j, -1.2); } }
    return im;
  } },
  // 26. stable roof from inside: oak rafters 6 wide every 32, battens across every 8, the slates' backs between them pargetted (torched) with pale lime and a collar tie
  { k: 'stable_rafters', title: 'Rafters, battens and torched slate backs', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, ST2, 2), F = field(321, S, 7, 5);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y); P(im, x, y, idx(ST2, 2 + (f > 0.5 ? 0.8 : f < -0.5 ? -0.8 : 0))); }
    for (let r = 0; r < 16; r++) for (let x = 0; x < S; x++) { const y = r * 8, jj = ((x + (r % 2) * 7) % 14); if (jj === 0) { for (let j = 0; j < 8; j++) P(im, x, y + j, ST2[1]); } if (jj > 0 && jj < 13) P(im, x, y + 7, ST2[1]); P(im, x, y, idx(ST2, 3)); }
    // torching: lime daubed between and over the joins of the slates, in ragged hard-edged patches
    blot(im, 20, 40, 14, 9, 2, (x, y, e) => P(im, x, y, idx(HA, e > 0.75 ? 3 : 4)), 0.3); blot(im, 76, 100, 18, 10, 5, (x, y, e) => P(im, x, y, idx(HA, e > 0.75 ? 3 : 4)), 0.3); blot(im, 110, 24, 10, 7, 9, (x, y, e) => P(im, x, y, idx(HA, e > 0.7 ? 3 : 4)), 0.3);
    for (let r = 0; r < 16; r++) for (let x = 0; x < S; x++) { P(im, x, r * 8 + 5, idx(WO, 2.4)); P(im, x, r * 8 + 6, idx(WO, 1.6)); P(im, x, r * 8 + 4, idx(WO, 3.4)); P(im, x, r * 8 + 7, WO[0]); } // battens: 3 px, lit above
    for (const x0 of [12, 44, 76, 108]) { for (let j = 0; j < S; j++) for (let i = 0; i < 8; i++) { const g = hash(j >> 3, i + x0, 3); P(im, x0 + i, j, idx(WO, [1.5, 2.8, 3.2, 3.4, 3.4, 3.2, 3.8, 1.2][i] + (g < 0.2 ? -0.5 : 0))); } for (let j = 0; j < S; j++) { lift(im, x0 - 1, j, -1.3); lift(im, x0 + 8, j, -1); } }
    for (const y0 of [60]) { beam(im, 0, y0, S, 9, { seed: 4, b: 2.4 }); for (let x = 0; x < S; x++) lift(im, x, y0 + 9, -1.5); for (const x0 of [12, 44, 76, 108]) { rect(im, x0 + 3, y0 + 3, 2, 2, IRN[4]); } } // the collar tie, pegged at each rafter
    return im;
  } },
  // 27. a rib vault: four webs of dressed stone with their courses running parallel to the wall they spring from, crossing ribs on the diagonals, transverse ribs at the bay edges, a carved boss with a bell
  { k: 'cathedral_rib_vault', title: 'Rib vault bay with a bell boss', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, HA, 4), F = field(331, S, 6, 4), c = 64;
    const cell = (x, y) => { const u = ((x + 64) % S) - 64, v = ((y + 64) % S) - 64; return Math.abs(u) > Math.abs(v) ? (u > 0 ? 'e' : 'w') : (v > 0 ? 's' : 'n'); }; // bay centred on (0, 0) of the torus
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = ((x + 64) % S) - 64, v = ((y + 64) % S) - 64, k = cell(x, y), horiz = k === 'n' || k === 's';
      const dist = horiz ? Math.abs(v) : Math.abs(u), along = horiz ? u : v, course = Math.floor(dist / 8), cj = dist % 8, off = (course % 2) * 12, jn = ((along + off + 640) % 24 === 0);
      const hh = hash(course, Math.floor((along + off + 640) / 24), 7); let t = 4.4 + (hh - 0.5) * 1.1 - (dist < 6 ? 0.6 : 0) + (F(x, y) > 0.5 ? 0.5 : 0);
      if (cj === 0) t -= 1.2; else if (cj === 1) t += 0.5; if (jn && cj > 0) t -= 1.2; P(im, x, y, idx(HA, t)); }
    // the ribs: a roll moulding, lit on its crown, shadowed down both flanks
    const rib = (d, w) => { const a = Math.abs(d); if (a > w) return null; const f = a / w; return f < 0.2 ? 6.4 : f < 0.5 ? 5.2 : f < 0.8 ? 3.6 : 2; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = ((x + 64) % S) - 64, v = ((y + 64) % S) - 64; let t = null;
      for (const [d, w] of [[(u - v) * 0.7071, 4.4], [(u + v) * 0.7071, 4.4], [u, 3.6], [v, 3.6]]) { const r = rib(d, w); if (r !== null && (t === null || r > t)) t = r; }
      if (t !== null) P(im, x, y, idx(HA, t)); else { // a soft shadow on the web beside every rib
        for (const [d, w] of [[(u - v) * 0.7071, 4.4], [(u + v) * 0.7071, 4.4], [u, 3.6], [v, 3.6]]) { if (Math.abs(d) > w && Math.abs(d) < w + 2 && (d > 0 ? false : true)) lift(im, x, y, -1); } } }
    // the boss: a round block over the crossing, carved with a bell
    disc(im, 0, 0, 12, (l, d) => idx(HA, 4 + (d > 0.85 ? -1.6 : l > 0.4 ? 1.6 : l < -0.4 ? -0.8 : 0.6)));
    const bell = ['..XXXX..', '.XXXXXX.', '.XXXXXX.', '.XXXXXX.', 'XXXXXXXX', 'XXXXXXXX', '.XXXXXX.', '...XX...'];
    bell.forEach((r, j) => { for (let i = 0; i < 8; i++) if (r[i] === 'X') P(im, -4 + i, -4 + j, idx(HA, i > 5 ? 5.2 : i < 2 ? 2.4 : 3.6)); }); P(im, 0, 0, HA[1]);
    return im;
  } },
  // 28. the underside of a loft floor: boards running across, nails pointing through at every joist, joists running up and down, cobwebs gathered in the corners, dust on the ledges
  { k: 'loft_plank_underside', title: 'Loft floor from below: boards, joists, nail points', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, WO, 2), F = field(341, S, 6, 4);
    for (let r = 0; r < 16; r++) { const y0 = r * 8; let x = -Math.floor(hash(r, 3, 17) * S); runs(S, [40, 56, 72, 48], 41 + r * 3, 12).forEach((w, n) => { const hh = hash(r, n, 5);
      for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { const g = hash(((x + i) / (7 + j)) | 0, y0 + j, 8); let t = 1.8 + (hh - 0.5) * 0.9 + (g < 0.2 ? -0.5 : g > 0.9 ? 0.5 : 0) + (j === 0 ? 0.6 : j === 7 ? -1 : 0); if (i === w - 1) t = 0.4; P(im, x + i, y0 + j, idx(WO, t)); } x += w; }); }
    for (const x0 of [18, 82]) { for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) { const g = hash((y / 10) | 0, i, 9); P(im, x0 + i, y, idx(WO, [3.4, 3.8, 3.2, 3, 3, 3, 3, 3, 2.8, 2.4, 1.8, 1][i] + (g < 0.2 ? -0.6 : 0))); } for (let y = 0; y < S; y++) { lift(im, x0 - 1, y, -1.4); lift(im, x0 + 12, y, -1.2); }
      for (let y = 4; y < S; y += 16) { P(im, x0 + 3, y, IRN[4]); P(im, x0 + 8, y + 8, IRN[4]); P(im, x0 + 3, y + 1, IRN[2]); P(im, x0 + 8, y + 9, IRN[2]); } } // nail points
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (F(x, y) > 0.62 && G(im, x, y) !== WO[0]) lift(im, x, y, -1);
    return im;
  } },
  // 29. a porch canopy's underside: painted boarding in beaded planks, slate-blue paint flaked back to oak, cross-rails with iron straps, a ring-bolt for a lantern hook
  { k: 'canopy_boarding', title: 'Painted canopy boarding with lantern ring-bolt', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, ST2, 3), F = field(351, S, 8, 6);
    for (let p = 0; p < 16; p++) { const x0 = p * 8, hh = hash(p, 2, 3);
      for (let y = 0; y < S; y++) for (let i = 0; i < 8; i++) { let R = ST2, t = 3 + (hh < 0.3 ? -0.5 : hh > 0.7 ? 0.4 : 0) + (i === 7 ? 0.6 : 0); if (i === 0) t = 1; else if (i === 1) t = 4; if (F(x0 + i, y) > 0.62 && i > 1) { R = WO; t = 2.2 + (i === 7 ? 0.5 : 0); } P(im, x0 + i, y, idx(R, t)); } }
    for (const y0 of [0, 64]) { beam(im, 0, y0, S, 10, { seed: y0 + 3, b: 2.4, R: WO }); for (let x = 0; x < S; x++) { P(im, x, y0, idx(WO, 3.6)); lift(im, x, y0 + 10, -1.6); lift(im, x, y0 + 11, -0.9); } for (let x = 6; x < S; x += 16) { P(im, x, y0 + 4, IRN[4]); P(im, x + 1, y0 + 4, IRN[2]); P(im, x, y0 + 5, IRN[2]); } }
    // the ring-bolt: an iron plate with a ring hanging from it, for the porch lantern
    rect(im, 60, 28, 9, 9, (i, j) => IRN[(i === 0 || j === 0) ? 2 : (i === 8 || j === 8) ? 4 : 3]); for (const [x, y] of [[62, 30], [66, 30], [62, 34], [66, 34]]) P(im, x, y, IRN[5]);
    for (let a = 0; a < 24; a++) { const t = (a / 24) * 6.2832; P(im, 64 + Math.cos(t) * 3.4, 32 + Math.sin(t) * 3.4, IRN[a < 8 ? 5 : a < 16 ? 3 : 2]); }
    return im;
  } },
];
