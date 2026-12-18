// The Gallery of Mirrors' surfaces, part b: the other six walls (roster of the group at the top of _surfaces_a.mjs).
//  mi_smoked_mosaic     256  mirror-work of flat smoked-glass pieces (7 px on an 8 px grid of black mastic) in irregular zones of
//                            deep smoke, smoke, clearer glass and still-silvered drifts, a few pieces fallen to the grey setting bed
//  mi_lacquer_panels 128x256  black lacquer panelling: stiles and rails round tall panels and a low dado of short ones, a silver bead mitred round each
//                            field, one frieze to the 256, the windows' gloss on two fields only, each its own length, crazing, rubbed arrises
//  mi_etched_venetian 128x256  Venetian glass: a dark centre plate framed by border plates etched with a frosted running scroll, glass
//                            rope mouldings between, a faceted glass rosette where the borders cross
//  mi_veiled_crape  128x256  mirrors veiled for a death: black crape in five broad three-tone folds, seamless top to bottom (the
//                            room's cornice carries the rod), parted once in the 256 on a narrow slit of the dark glass
//  mi_velvet_capitonne  128  deep-buttoned violet-black velvet: diamond cushions near black where they turn away, dark violet to the
//                            moon, the bright violet only on each tuft's ridge; black pleats into silver-capped buttons
//  mi_boiserie_tarnish 128x256  boiserie: black lacquer stiles and rails, tall narrow panels in carved silver mouldings round fielded
//                            panels of silver leaf gone grey, the tarnish in solid grey-black clusters; one dado rail to the 256
import { Cv, field, blot, line, poly, clus, scatter, glint, fox, crack, recess, rng, hash,
  DP, MIR, SV, TN, LQ, VV, CRP, SKY, FOX, STN, BRZ, MB, PL, HIR, CLD } from './_surfaces_kit.mjs';
const m = (a, n) => ((a % n) + n) % n;

export const ITEMS = [
  // 6. smoked-glass mosaic, mirror-work: flat square pieces (7 px on an 8 px grid, 1 px of black mastic), laid in irregular zones
  // as the smoke took them: deep smoke, smoke, clearer glass and a few drifts of still-silvered pieces, each zone a flat value with a
  // piece here and there a step off; a few pieces fallen to the grey setting bed, grime in the mastic where it is dirtiest
  { k: 'mi_smoked_mosaic', title: 'Smoked-glass mirror-work: flat square pieces in black mastic, smoked in irregular drifts', kind: 'wall', paint() {
    const S = 256, N = 32, cv = new Cv(S), dirt = field(703, S, S, 3, 1, 2), wob = field(705, S, S, 6, 3, 2), O = 3;
    // the zones: seeds on the tile's torus, each its own kind; a piece joins the nearest seed (the distance wobbled, so no straight edges)
    const Z = []; for (let k = 0; k < 14; k++) Z.push([hash(k, 1, 731) * N, hash(k, 2, 731) * N, [0, 1, 2, 1, 0, 3, 1, 2, 0, 1, 2, 1, 3, 0][k]]);
    Z[5] = [6, 5, 3]; Z[12] = [22, 20, 3];                                                         // the two silvered drifts: small, apart, never in line
    const V = [[SKY, 2], [SKY, 3], [SKY, 4], [SV, 2]];                                              // deep smoke, smoke, clearer, silvered (held a step down)
    cv.fill(LQ, 0.6);
    for (let cy = 0; cy < N; cy++) for (let cx = 0; cx < N; cx++) { const x0 = cx * 8 + O, y0 = cy * 8 + O;
      let best = 1e9, z = 0; Z.forEach(([zx, zy, kz], k) => { const dx = Math.min(Math.abs(cx - zx), N - Math.abs(cx - zx)), dy = Math.min(Math.abs(cy - zy), N - Math.abs(cy - zy)), d = Math.hypot(dx, dy) * (kz === 3 ? 1.7 : 1) + wob(x0, y0) * 3 + (kz === 3 ? (k === 5 ? 1 : -0.5) * (dx > dy ? 1 : 0) : 0); if (d < best) { best = d; z = kz; } });
      let [R, t] = V[z]; const q = hash(cx, cy, 711);
      if (q < 0.04) { for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) cv.set(x0 + i, y0 + j, STN, j === 0 ? 1 : 2); continue; }   // fallen to the bed
      if (q > 0.8) { if (R === SV) t -= 1; else t += q > 0.92 ? -1 : 1; }                                   // a piece a step off its zone
      for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) cv.set(x0 + i, y0 + j, R, t); }
    scatter(0, 0, S, S, 420, 725, (x, y) => { if (dirt(x, y) > 0.15 && cv.ramp(x, y) === LQ) cv.set(x, y, LQ, 2.2); }, { kinds: 3 });
    return cv.toImg();
  } },

  // 7. black lacquer panelling: stiles at 30 and 94, rails at 20 and 102 (the tile's edges fall in a field); a silver bead mitred round
  // each field; the windows' gloss on two fields only, each its own length; crazing in nets; arrises rubbed bright or chipped black
  { k: 'mi_lacquer_panels', title: 'Black lacquer panelling with silver beads: gloss bands, crazing, rubbed arrises', kind: 'wall', paint() {
    const S = 128, H = 256, cv = new Cv(S, H), STI = [30, 94], RAI = [[20, 6], [196, 6]], cz = field(801, S, H, 4, 2, 3), r = rng(803);   // the dado rail low at 196
    const isSt = (x) => STI.some((s) => m(x - s, S) < 6), isRa = (y) => RAI.some(([s, h]) => m(y - s, H) < h);
    // the fields: panel boxes between stiles and rails
    const boxes = []; for (const [sx, nx] of [[36, 94], [100, 158]]) for (const [sy, ny] of [[26, 196], [202, 250]]) boxes.push([sx, sy, nx - sx, ny - sy]);
    for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) cv.set(x, y, LQ, 1.6 + (m(y - 250, H) < 26 && m(y - 250, H) > 0 ? 0.5 : 0));   // a plain skirting and frieze across the tile's foot and head
    const GL = [null, [34, 3, 0, 22], [70, 9, 24, 150], null];                                    // the gloss in two fields only: [start, width, from j, to j]
    boxes.forEach(([x0, y0, w, h], k) => { const g = GL[k];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i + j; let t = 1.6;
        if (g && j >= g[2] && j < g[3] && u >= g[0] && u < g[0] + g[1]) t += u === g[0] || u === g[0] + g[1] - 1 ? 0.8 : 1.4;   // the windows' gloss, its own length in each
        cv.set(x0 + i, y0 + j, LQ, t); }
      // the silver bead mitred round the field, 3 px in from the frame: lit on its top and east, dark on its foot and west
      const bx = x0 + 3, by = y0 + 3, bw = w - 6, bh = h - 6;
      for (let i = 0; i < bw; i++) { cv.set(bx + i, by, SV, 3.6); cv.set(bx + i, by + 1, SV, 1.4); cv.set(bx + i, by + bh - 2, SV, 2.4); cv.set(bx + i, by + bh - 1, SV, 1); }
      for (let j = 0; j < bh; j++) { cv.set(bx, y0 + 3 + j, SV, 1.6); cv.set(bx + 1, by + j, SV, 2.6); cv.set(bx + bw - 2, by + j, SV, 3); cv.set(bx + bw - 1, by + j, SV, 4); }
      cv.set(bx + bw - 1, by, SV, 5); cv.set(bx + bw - 2, by, SV, 4.4);                                                       // the mitre catches the moon
      for (let i = 0; i < w; i++) { cv.add(x0 + i, y0, -0.8); cv.add(x0 + i, y0 + 1, -0.4); } for (let j = 0; j < h; j++) cv.add(x0 + w - 1, y0 + j, -0.8);   // the frame's shadow into the field
    });
    // stiles and rails: lacquer a step up, lit on their top and east arris; a scratch of the brown ground where the arris is rubbed
    for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) { if (!isSt(x) && !isRa(y)) continue; const sx = STI.map((s) => m(x - s, S)).find((d) => d < 6), ry = RAI.map(([s]) => m(y - s, H)).find((d, i) => d < RAI[i][1]);
      let t = 2.3; if (sx !== undefined && !isRa(y)) t += sx === 5 ? 1.2 : sx === 0 ? -0.9 : 0; if (ry !== undefined && (sx === undefined || isRa(y))) t += ry === 0 ? 1.4 : ry === 5 ? -1 : 0;
      cv.set(x, y, LQ, t); }
    scatter(0, 0, S, H, 92, 807, (x, y) => { if (cv.ramp(x, y) === LQ && (cv.tone(x, y) > 3 || cv.tone(x, y) < 1.5) && (isSt(x) || isRa(y))) cv.set(x, y, LQ, cv.tone(x, y) > 3 ? 5 : 0); }, { kinds: 5 });   // rubbed arrises: worn bright, or chipped black
    // crazing: a net of short broken lines in the old lacquer, only where the field cz says it has crazed
    for (let k = 0; k < 180; k++) { const x = Math.floor(r() * S), y = Math.floor(r() * H); if (cz(x, y) < 0.15 || cv.ramp(x, y) !== LQ) continue; const a = r() * 6.28, len = 2 + Math.floor(r() * 4);
      line(x, y, x + Math.cos(a) * len, y + Math.sin(a) * len, (X, Y) => { if (cv.ramp(X, Y) === LQ) cv.add(X, Y, cv.tone(X, Y) > 2.5 ? -1 : 0.9); }); }
    return cv.toImg();
  } },

  // 8. Venetian mirror panels: a dark centre plate in border plates etched with a frosted running scroll (a stem, leaves at its crests,
  // a small flower now and then), twisted glass ropes between the plates, a faceted glass rosette where a vertical border meets the
  // horizontal one
  { k: 'mi_etched_venetian', title: 'Etched Venetian glass: frosted scroll borders round dark plates, glass ropes and rosettes', kind: 'wall', paint() {
    const S = 128, H = 256, cv = new Cv(S, H), HB = 196, OX = 34;                                              // the horizontal border at y 30..43; panels start at x 34, 98
    const across = (x) => m(x - OX, 64), down = (y) => m(y - HB, H);                              // where in its panel a pixel is
    const zone = (x, y) => { const a = across(x), d = down(y); const v = a < 2 ? 'rope' : a < 11 ? 'bord' : a < 13 ? 'rope' : a < 49 ? 'plate' : a < 51 ? 'rope' : a < 60 ? 'bord' : a < 62 ? 'rope' : 'joint';
      if (v === 'plate' || v === 'bord') { if (d < 2 || (d >= 11 && d < 13)) return 'hrope'; if (d < 11) return v === 'bord' ? 'cross' : 'hbord'; } return v; };
    for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) { const z = zone(x, y), a = across(x), d = down(y), pn = m(x - OX, 128) >> 6;
      if (z === 'joint') { cv.set(x, y, LQ, a === 62 ? 0 : 1); continue; }
      if (z === 'rope' || z === 'hrope') { const along = z === 'rope' ? y : x, acr = z === 'rope' ? a : d; cv.set(x, y, HIR, m(along + acr, 4) < 2 ? 2.4 : 1); continue; }   // a twisted glass rope
      if (z === 'plate') { let t = 1.7; const u = x + y - 100; if (pn === 0 && y < 120 && u >= 0 && u < 12) t += u === 0 || u === 11 ? 0.5 : 0.9;   // the window's glare, on one plate only const g = a - 13 - (pn ? 22 : 9); if (g >= 0 && g < 6) t -= g === 0 ? 0.9 : 0.6;
        if (a === 13 || d === 13) t -= 0.7; if (a === 48) t += 0.6; cv.set(x, y, PL, t); continue; }
      cv.set(x, y, STN, 1.3 + (z === 'cross' ? 0.3 : 0)); }                                      // border glass, greyer than the plate
    // the etched scroll along each border (frosted, a step or two paler than its glass): the stem a wave, a leaf at each crest, flowers
    const etch = (len, at, dir) => { for (let s = 0; s < len; s++) { const w = Math.round(Math.sin(s * 6.2832 / 20) * 2.2), [x, y] = at(s, w); if (!['bord', 'hbord'].includes(zone(x, y))) continue; cv.set(x, y, STN, 2.6);
        if (m(s, 20) === 3 || m(s, 20) === 13) { const side = m(s, 20) === 3 ? 1 : -1; for (const [p, q] of [[1, 1], [2, 1], [2, 2], [3, 2], [3, 3]]) { const [lx, ly] = at(s + q, w + side * p); if (['bord', 'hbord'].includes(zone(lx, ly))) cv.set(lx, ly, STN, q === 2 ? 3.4 : 2.8); } }
        if (m(s, 40) === 9) { const [fx, fy] = at(s, -w); for (const [p, q, t] of [[0, 0, 4], [1, 0, 3], [-1, 0, 3], [0, 1, 3], [0, -1, 3]]) { const [lx, ly] = at(s + q, -w + p); if (['bord', 'hbord'].includes(zone(lx, ly))) cv.set(lx, ly, STN, t); } } } };
    for (const bx of [OX + 2, OX + 51, OX + 66, OX + 115]) etch(H, (s, w) => [bx + 4 + w, s], 1);
    etch(S, (s, w) => [s, HB + 6 + w], 0);
    // a faceted glass rosette where the borders cross, and bevel light along the plates' inner edges
    for (const cx of [OX + 6, OX + 55, OX + 70, OX + 119]) { const cy = HB + 6; for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i, j); if (d > 4.3) continue;
      const a = Math.atan2(j, i), facet = m(Math.floor((a + 3.1416) / 0.785), 2); cv.set(cx + i, cy + j, HIR, d < 1.2 ? 0.6 : d > 3.5 ? (i - j > 0 ? 2.6 : 1) : facet ? 2.4 : 1.6); }
      cv.set(cx + 1, cy - 2, HIR, 3); cv.set(cx + 2, cy - 2, HIR, 3); }
    // the moon on the other plate: one glint and its echo
    for (const [x, y, l] of [[8, 172, 6], [12, 175, 3]]) glint(cv, x, y, l, { ok: (X, Y) => zone(X, Y) === 'plate', t: l > 5 ? 2 : 1 });
    return cv.toImg();
  } },

  // 9. mirrors veiled for a death no one mourned: black crape falling in five broad folds, each three tones (the west flank in
  // shadow, the crown, the east flank to the moon), the folds wandering and the troughs between them breathing wider and narrower,
  // seamless top to bottom (the rod and rings are the room's cornice's to carry); once in the 256 two folds part on a narrow,
  // irregular slit of the dark glass behind, its silver frame edge catching the moon
  { k: 'mi_veiled_crape', title: 'Veiled mirrors: black crape in broad folds, parted once on a slit of the glass', kind: 'wall', paint() {
    const W = 128, H = 256, cv = new Cv(W, H), TAU = 6.2832;
    const T = [3, 28, 55, 79, 104];                                                                   // where each trough hangs
    const wander = (k, y) => Math.round(1.3 * Math.sin(y * TAU / H * 2 + k * 1.9) + 0.6 * Math.sin(y * TAU / H * 3 + k * 0.7));
    const half = (k, y) => 1 + Math.round(1 + Math.sin(y * TAU / H + k * 2.3));                       // a trough's half-width, 1..3
    const slit = (y) => { const u = (y - 118) / 84; if (u <= 0 || u >= 1) return 0; return Math.max(0, Math.round(4.2 * Math.sin(Math.PI * u) + Math.sin(y * 0.22) * 0.9 - 0.6)); };   // the parting at the trough T[3]
    for (let y = 0; y < H; y++) for (let k = 0; k < T.length; k++) { const a = T[k] + wander(k, y), b = (T[k + 1] ?? T[0] + W) + wander((k + 1) % T.length, y), fw = b - a, ha = half(k, y), hb = half((k + 1) % T.length, y);
      for (let x = a; x < b; x++) { const i = x - a, f = i / fw; let t;
        if (i < ha || fw - i <= hb) t = 0;                                                               // the trough
        else if (f < 0.34) t = 2; else if (f < 0.64) t = 3; else t = 5;                                  // west flank, crown, east flank lit
        cv.set(x, y, CRP, t); } }
    // the slit: the glass between two folds, the east fold's edge lit where it turns, the west fold's edge in shadow over it
    for (let y = 0; y < H; y++) { const g = slit(y); if (!g) continue; const c = T[3] + wander(3, y);
      for (let d = -g; d <= g; d++) { const x = c + d; cv.set(x, y, d === -g ? MIR : MIR, d === -g ? 0 : d === g ? 3 : 2); }       // dark glass, the frame's silver edge east
      cv.set(c - g - 1, y, CRP, 1); cv.set(c + g + 1, y, CRP, 6); }                                      // the folds' edges either side
    glint(cv, T[3] + wander(3, 160), 162, 3, { ok: (x, y) => cv.ramp(x, y) === MIR && cv.tone(x, y) >= 1.5, t: 1 });
    return cv.toImg();
  } },

  // 10. deep-buttoned velvet: diamond cushions (32 px) pleated into buttons capped in silver; the half of each cushion turned away near
  // black, the half turned up to the moon dark violet, the brighter violet only along the tuft's lit ridge; black in its pleats; a few
  // cushions crushed flat to one value, a button or two lost to its hole
  { k: 'mi_velvet_capitonne', title: 'Deep-buttoned black velvet: diamond cushions, black pleats and silver-capped buttons', kind: 'wall', paint() {
    // 32 px diamonds (buttons every 32 across, rows 16 apart, set 8 in so the tile's edges cross cushions)
    const S = 128, cv = new Cv(S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const U = (x - 8 + y - 8) / 32, V = (x - 8 - y + 8) / 32, cu = Math.floor(U), cvv = Math.floor(V), fu = U - cu, fv = V - cvv;
      const hu = Math.sin(Math.PI * fu), hv = Math.sin(Math.PI * fv), du = Math.cos(Math.PI * fu) * hv, dv = Math.cos(Math.PI * fv) * hu;   // the puff's slope along U (down-east) and V (up-east)
      const e = Math.min(fu, 1 - fu, fv, 1 - fv), q = hash(m(cu, 8), m(cvv, 8), 1005), sag = (hash(m(cu, 8), m(cvv, 8), 1003) - 0.5) * 0.5;
      if (e < 0.05) { cv.set(x, y, DP, 0); continue; }                                                // the pleat between buttons: a fold of black
      const L = 0.35 * du - dv + sag * 0.4;                                                          // how far the pile turns up and east, to the moon
      if (q < 0.1) { cv.set(x, y, VV, 0); continue; }                                                // a cushion crushed flat: one value
      if (L <= 0.05) cv.set(x, y, DP, 1);                                                            // the half turned away: near black
      else cv.set(x, y, VV, L > 1.05 ? 2 : L > 0.7 ? 1 : 0); }                                       // the lit half dark violet, the tuft's ridge lit
    // the buttons, capped in silver (2 x 2, lit upper right) in a dark dimple with four short creases pulled into it; two lost
    for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const bx = i * 32 + (j % 2 ? 16 : 0) + 8 - 1, by = j * 16 + 8 - 1;
      for (let d = 2; d < 5; d++) for (const [p, q] of [[-d, 0], [d + 1, 1], [0, -d], [1, d + 1]]) { const o = d < 4 ? 0 : 0.6; cv.set(bx + p, by + q, DP, o); }
      for (const [p, q] of [[-1, 0], [2, 0], [0, -1], [1, -1], [-1, 1], [2, 1], [0, 2], [1, 2]]) cv.set(bx + p, by + q, DP, 0);
      if (hash(i, j, 1007) < 0.08) { cv.set(bx, by, DP, 0); cv.set(bx + 1, by + 1, DP, 0); cv.set(bx + 1, by, DP, 1); cv.set(bx + 2, by + 2, VV, 1.4); cv.set(bx + 2, by + 3, VV, 1.2); continue; }
      cv.set(bx, by, SV, 3.2); cv.set(bx + 1, by, SV, 4.6); cv.set(bx, by + 1, SV, 1.6); cv.set(bx + 1, by + 1, SV, 3); }
    return cv.toImg();
  } },

  // 11. boiserie: black lacquer stiles and rails, tall narrow panels (24 x 160) framed in a carved silver moulding (a quirk, a lit
  // roll, a hollow) round a fielded panel of silver leaf gone grey; the tarnish grey-black in solid clusters where it gathers (the
  // hollows, the fields' lower corners, under the rails); one dado rail to the 256 with a silver bead, the low panels under it
  { k: 'mi_boiserie_tarnish', title: 'Tarnished silver boiserie: tall narrow silver-framed panels on black lacquer', kind: 'wall', paint() {
    const S = 128, H = 256, cv = new Cv(S, H), tz = field(1101, S, H, 5, 2, 4), r = rng(1107);
    const ROWS = [[10, 160], [184, 54]];                                                             // the tall panels; the dado panels under the rail
    // lacquer everywhere first: stiles (8 px, the east arris lit), rails lit along their tops, the dado rail with its silver bead
    for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) { const sx = m(x, 32); let t = 1.2;
      if (sx === 0) t = 0.4; else if (sx === 7) t = 2.8;
      if (y === 1 || y === 184 - 14) t = 3; else if (y === 0 || y === 9 || y === 183 || y === 238) t = 0.6;   // row 0 the joint under the skirting above
      cv.set(x, y, LQ, t); }
    for (let x = 0; x < S; x++) { [4.6, 3.4, 1.4].forEach((t, j) => cv.set(x, 175 + j, SV, t)); cv.set(x, 174, LQ, 0.4); cv.set(x, 178, LQ, 0.4);   // the dado rail's bead
      [3.6, 1.2].forEach((t, j) => cv.set(x, 240 + j, SV, t)); }                                    // the skirting's bead
    for (let c = 0; c < 4; c++) for (const [y0, h] of ROWS) { const x0 = c * 32 + 8, w = 24;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = Math.min(i, j, w - 1 - i, h - 1 - j), lit = j < h - 1 - j ? j <= Math.min(i, w - 1 - i) || w - 1 - i < i : w - 1 - i < Math.min(j, h - 1 - j);
        let R = SV, t;
        if (d === 0) { R = TN; t = 0; }                                                              // the quirk
        else if (d === 1) t = lit ? 5 : 3;                                                           // the roll
        else if (d === 2) t = lit ? 3.6 : 2;
        else if (d === 3) { R = TN; t = 1; }                                                         // the hollow
        else if (d === 4) { R = TN; t = lit ? 4 : 2; }                                               // the field's chamfer
        else { R = TN; t = 3; }                                                                      // the fielded panel, silver leaf gone grey
        cv.set(x0 + i, y0 + j, R, t); }
      // the tarnish in solid clusters: along the hollow and the quirk, thick at the panel's foot; in the field's lower corners; a front
      // creeping up the field where tz is high
      for (let k = 0; k < 26; k++) { const foot = r() < 0.55, i = foot ? 2 + Math.floor(r() * (w - 4)) : r() < 0.5 ? 2 + Math.floor(r() * 2) : w - 4 + Math.floor(r() * 2), j = foot ? h - 4 + Math.floor(r() * 2) : 4 + Math.floor(r() * (h - 8));
        clus(x0 + i, y0 + j, Math.floor(r() * 8), (X, Y) => { const R = cv.ramp(X, Y); if (R === SV || R === TN) cv.set(X, Y, TN, R === SV ? 1 : 0); }); }
      for (const ci of [5, w - 7]) blot(x0 + ci + 1, y0 + h - 8, 3, 3, c * 7 + y0, (X, Y) => { if (cv.ramp(X, Y) === TN && cv.tone(X, Y) > 2.5) cv.set(X, Y, TN, 1); }, 0.2);
      for (let k = 0; k < (h > 100 ? 3 : 1); k++) { const bx = x0 + 7 + Math.floor(hash(c, k, 1103) * 10), by = y0 + 12 + Math.floor(hash(c, k + 5, 1103) * (h - 30));   // the front: a few solid patches
        blot(bx, by, 3 + hash(c, k, 1104) * 3, 5 + hash(c, k, 1105) * 9, c * 13 + k + y0, (X, Y, e) => { if (cv.ramp(X, Y) === TN && cv.tone(X, Y) > 2.5) cv.set(X, Y, TN, e < 0.5 ? 1 : 2); }, 0.25); }
    }
    // dust in clusters on the rails' lit tops, the lacquer rubbed bright at a few arrises
    scatter(0, 0, S, H, 30, 1109, (X, Y) => { if (cv.ramp(X, Y) === LQ && cv.tone(X, Y) > 2.5) cv.set(X, Y, LQ, 4); }, { kinds: 3 });
    return cv.toImg();
  } },
];
