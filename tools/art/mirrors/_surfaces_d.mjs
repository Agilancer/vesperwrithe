// The Gallery of Mirrors' surfaces, part D: the six ceilings. The game shows a ceiling's bottom 32 rows (its last row is the soffit),
// so each is designed from the soffit up; the rows above are the masonry it is built into, and row 0 copies the last row so a deep
// run meets itself (that row is never seen). Nothing hangs below the soffit: festoons and drops lie on the frieze's face.
//  mi_ceil_mirror_coffers    128  a coffered soffit: lacquer ribs with silver beads, each coffer backed with mirror glass (one clear,
//                                 one cracked, one foxed, one with its glass gone to the boards), an entablature over them
//  mi_ceil_crystal_festoons  128  a dark frieze swagged with festoons of crystal drops (drops in clusters, each 2 px or more), their
//                                 spans unequal, one broken and hanging from one end
//  mi_ceil_smoked_lantern     64  the lantern's smoked glazing: iron glazing bars at their own spacing, lapped panes darkening with soot
//                                 toward the kerb, the night dark behind
//  mi_ceil_painted_cracked   256  the painted ceiling (seen whole only in the mirrors): a faded sky, two unlike cloud banks and wisps
//                                 over a grey swag frieze, cracked, two patches fallen to the laths
//  mi_ceil_lacquer_beams     128  black lacquer beams: a main beam side-on with silver bosses at their own places (one lost), cross
//                                 beams end-on over it, lacquered boarding between, stone above
//  mi_ceil_collapsed_laths    64  a collapsed lath-and-plaster ceiling: plaster left in rafts, laths end-on with the gaps dark, broken
//                                 lath ends, the dark joist side-on, the boards of the floor above, the stone over them
import { Cv, field, blot, line, poly, clus, scatter, glint, crack, fox, rng, hash,
  DP, MIR, SV, TN, LQ, FOX, SHEEN, STN, WD, MB, IRN, CLD, HIR, BARK, SKY, LIME, E, Z } from './_surfaces_kit.mjs';
const m = (a, n) => ((a % n) + n) % n;
const PLANK = Z.rag;

// the masonry above a ceiling (rows y0..y1-1): 8 px courses, joints staggered by hash, dark
const above = (cv, R, b, seed, y0 = 1, y1 = 32) => { for (let c = 0; c * 8 + y0 < y1; c++) { const top = y0 + c * 8; let x = Math.floor(hash(c, 1, seed) * 20); const st = []; while (x < cv.w + (st[0] ?? x) - 6) { st.push(x); x += 14 + Math.floor(hash(c, x, seed + 1) * 18); } st.push(cv.w + st[0]);   // the last block closes on the first (no gap at the wrap)
  for (let k = 0; k + 1 < st.length; k++) { const tb = b + (hash(c, st[k], seed + 2) - 0.5) * 0.7; for (let yy = 0; yy < 8; yy++) for (let xx = st[k]; xx < st[k + 1]; xx++) { const Y = top + yy; if (Y >= y1) continue; cv.set(xx, Y, R, yy === 7 || xx === st[k + 1] - 1 ? b - 1.2 : tb + (yy === 0 ? 0.4 : 0)); } } } };
// row 0 takes the soffit's colours
const seal = (cv) => { const L = (cv.h - 1) * cv.w; for (let x = 0; x < cv.w; x++) { cv.r[x] = cv.r[L + x]; cv.t[x] = cv.t[L + x]; } return cv; };

export const ITEMS = [
  // 20. mirrored coffers
  { k: 'mi_ceil_mirror_coffers', title: 'Mirrored coffers: lacquer ribs with silver beads, mirror-backed coffers, one cracked, one gone', kind: 'ceiling', paint() {
    const W = 128, H = 64, cv = new Cv(W, H); above(cv, E.pool, 1.6, 2001);
    // the entablature over the coffers: a joint, a silver fillet, the lacquer band, its shadow
    for (let x = 0; x < W; x++) { cv.set(x, 32, DP, 0); cv.set(x, 33, SV, 3 - (hash(x >> 2, 0, 2003) < 0.2 ? 1 : 0)); for (let y = 34; y < 37; y++) cv.set(x, y, LQ, 1.8 + (y === 34 ? 0.6 : 0)); cv.set(x, 37, LQ, 0.6); }
    // ribs (6 wide) and coffers between them, each coffer its own width and its own state
    const cof = [[14, 26, 'clear'], [46, 24, 'cracked'], [76, 28, 'foxed'], [110, 26, 'gone']]; let ribs = [];   // the last coffer wraps to the first rib
    for (let i = 0; i < cof.length; i++) ribs.push(m(cof[i][0] - 6, W));
    for (const rx of ribs) for (let y = 38; y < H; y++) for (let i = 0; i < 6; i++) cv.set(rx + i, y, LQ, i === 0 ? 3 : i === 5 ? 0.8 : 2 - (y > 58 ? 0.4 : 0));
    cof.forEach(([x0, w, st], n) => { const y0 = 38, h = H - 38 - 2;
      // the stepped frame: two steps in, the west reveals lit (they face the moon), the top and east in shadow
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = y0 + j, d = Math.min(i, w - 1 - i, j, h - 1 - j);
        if (d < 2) { const west = i < 2 && i <= j && i <= h - 1 - j, top = j < 2 && j < i && j < w - 1 - i; cv.set(x, y, LQ, west ? 3.4 - d * 0.6 : top ? 0.6 + d * 0.3 : 1.3 + d * 0.3); continue; }
        if (d === 2) { cv.set(x, y, SV, i === 2 || j === h - 3 ? 1.6 : 3); continue; }                      // the silver bead round the glass
        let t = 1.6; if (j < 7) t = 2.2 - j * 0.08; const u = m(i + j * 1 - 6 - n * 5, 40); if (u < 5 && st !== 'gone') t += u === 0 || u === 4 ? 0.4 : 0.8;   // the reflected floor line high (inverted), the glare
        if (st === 'gone') { cv.set(x, y, BARK, 1.2 + (m(x - x0, 7) === 0 ? -1 : 0) + (j < 4 ? -0.4 : 0)); continue; }   // the dark deal boards behind
        cv.set(x, y, MIR, t); }
      const ok = (x, y) => { const i = x - x0, j = y - y0; return i > 3 && j > 3 && i < w - 4 && j < h - 4; };
      if (st === 'cracked') crack(cv, x0 + 5, y0 + 4, 0.7, 26, 2005, { ok, w: 0.5, pale: [MIR, 3.4] });
      if (st === 'foxed') { fox(cv, x0 + 8, y0 + 14, 5, 2007, { ok }); fox(cv, x0 + 19, y0 + 7, 3, 2009, { ok }); }
      if (st === 'clear') glint(cv, x0 + 8, y0 + 15, 5, { ok, t: 1 });
      if (st === 'gone') for (const [sx, sy] of [[x0 + 3, y0 + 3], [x0 + w - 6, y0 + h - 6]]) { cv.set(sx, sy, MIR, 2.6); cv.set(sx + 1, sy, MIR, 1.6); cv.set(sx, sy + 1, MIR, 1.6); }   // shards left in the rebate's corners
    });
    // the soffit: the ribs' silver bead along the bottom, the last row in shadow
    for (let x = 0; x < W; x++) { cv.set(x, H - 2, SV, 1.4 + (hash(x >> 1, 1, 2011) < 0.25 ? 0.8 : 0)); cv.set(x, H - 1, LQ, 0.4); }
    return seal(cv).toImg();
  } },

  // 21. crystal-drop festoons on a dark frieze
  { k: 'mi_ceil_crystal_festoons', title: 'Crystal-drop festoons swagged along a dark frieze, spans unequal, one broken and hanging', kind: 'ceiling', paint() {
    const W = 128, H = 64, cv = new Cv(W, H), nap = field(2101, W, H, 3, 2, 1); above(cv, MIR, 2.2, 2103);
    for (let x = 0; x < W; x++) { cv.set(x, 32, DP, 0); cv.set(x, 33, SV, 2.6); cv.set(x, 34, SV, 1.4); for (let y = 35; y < H; y++) cv.set(x, y, STN, 1.3 + (nap(x, y) > 0.6 ? 0.6 : 0) + (y < 37 ? -0.6 : 0)); cv.set(x, H - 2, SV, 1.6); cv.set(x, H - 1, DP, 0.4); }
    // a crystal drop: 2 x 2, its east-upper facet lit; a pear drop 2 x 3 at a swag's foot
    const drop = (x, y, pear) => { cv.set(x, y, MIR, 2.4); cv.set(x + 1, y, MIR, 3.6); cv.set(x, y + 1, MIR, 1.4); cv.set(x + 1, y + 1, MIR, 2.6); if (pear) { cv.set(x, y + 2, MIR, 2); cv.set(x + 1, y + 2, MIR, 1.4); cv.set(x, y + 3, MIR, 1); } };
    const hooks = [6, 44, 76, 110], sags = [13, 9, 15, 11];
    hooks.forEach((xa, n) => { const xb = n + 1 < hooks.length ? hooks[n + 1] : hooks[0] + W, span = xb - xa, sag = sags[n], broken = n === 2;
      // the rosette at the hook: silver, domed, lit upper right
      for (const [i, j, t] of [[0, 0, 3], [1, 0, 4.4], [-1, 1, 2], [0, 1, 3.4], [1, 1, 3], [2, 1, 2.4], [0, 2, 1.6], [1, 2, 1.4]]) cv.set(xa + i - 1, 37 + j, SV, t);
      if (broken) { for (let k = 0; k < 7; k++) drop(xa + 1 + Math.round(k * 0.4), 40 + k * 3, k === 6); return; }   // torn loose at its far end, hanging from this hook
      // the chain of drops: two strands twisted (one a row under the other), the drops at 2..3 px, a pendant cluster here and there
      let s2 = 3; while (s2 < span - 2) { const f = s2 / span, y = Math.round(39 + sag * 4 * f * (1 - f)); drop(xa + s2, y, false); if (hash(n, s2, 2105) < 0.5) drop(xa + s2 + 1, y + 2, false);
        if (hash(n, s2, 2107) < 0.12 && f > 0.2 && f < 0.8) { drop(xa + s2, y + 3, false); drop(xa + s2, y + 5, true); }
        s2 += 2 + (hash(n, s2, 2109) < 0.4 ? 1 : 0); }
      for (let k = 0; k < 2; k++) drop(xa, 40 + k * 3, k === 1); });                                     // a short tail under the rosette
    return seal(cv).toImg();
  } },

  // 22. the smoked-glass lantern
  { k: 'mi_ceil_smoked_lantern', title: 'The lantern\'s smoked glazing: iron bars, lapped panes darkening with soot toward the kerb', kind: 'ceiling', paint() {
    const W = 64, H = 64, cv = new Cv(W, H), bars = [3, 15, 28, 39, 52], soot = field(2201, W, H, 3, 3, 1);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = bars.findIndex((b, i) => x >= b && x < (bars[i + 1] ?? W + 3)), bay = k < 0 ? bars.length - 1 : k;
      const laps = [6 + bay * 5, 30 + bay * 3]; let t = 2.6 - (y / H) * 1.1 + (soot(x, 0) > 0.4 && y > 20 ? -0.4 : 0);   // darker toward the kerb, soot in drifts
      if (laps.some((l) => m(y - l, 32) === 0)) t -= 1; else if (laps.some((l) => m(y - l, 32) === 1)) t += 0.5;   // a lapped joint: the overlap dark, the next pane's edge lit
      if (hash(x >> 1, bay, 2203) < 0.08 && y > 34) t -= 0.6;                                             // a soot run down from a lap
      cv.set(x, y, SKY, t); }
    for (const b of bars) for (let y = 0; y < H; y++) { cv.set(b, y, IRN, 1); cv.set(b + 1, y, IRN, 2.2); cv.set(b + 2, y, IRN, 0.6); }
    glint(cv, 20, 26, 4, { t: 1, ok: (x) => !bars.some((b) => x >= b && x < b + 3) }); glint(cv, 44, 48, 3, { t: 0, ok: (x) => !bars.some((b) => x >= b && x < b + 3) });
    // the kerb: an iron angle along the soffit, lit along its top, a few bolt heads at their own places
    for (let x = 0; x < W; x++) { cv.set(x, H - 5, IRN, 3); cv.set(x, H - 4, IRN, 2); cv.set(x, H - 3, IRN, 1.6); cv.set(x, H - 2, IRN, 1.2); cv.set(x, H - 1, DP, 0.4); }
    for (const x of [9, 33, 58]) { cv.set(x, H - 4, IRN, 3.4); cv.set(x + 1, H - 4, IRN, 2.6); cv.set(x, H - 3, IRN, 1); cv.set(x + 1, H - 3, IRN, 0.6); }
    return seal(cv).toImg();
  } },

  // 23. the painted ceiling, cracked: 256 wide so its cloud banks never pair up: two groups unlike each other (a long low bank and a
  // tall heaped one) and a few wisps; a painted swag frieze in grey under it, each swag its own width; cracks; two patches fallen
  { k: 'mi_ceil_painted_cracked', title: 'The painted ceiling, cracked: a faded sky and cloud banks over a painted frieze, plaster fallen', kind: 'ceiling', paint() {
    const W = 256, H = 64, cv = new Cv(W, H), haze = field(2301, W, H, 4, 2, 2);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) cv.set(x, y, CLD, 1.3 + (y / H) * 0.5 + (haze(x, y) > 0.4 ? 0.4 : 0));
    // cloud banks: soft forms of overlapping lobes, lit along their tops (the painter's light, from above), grey bellies.
    // [x, y, lobes, spacing, lobe rx, lobe ry, seed]: the long low bank, the tall heap, three wisps
    for (const [cx, cy, n, sp, RX, RY, s] of [[44, 42, 7, 8, 7, 3, 2303], [170, 40, 4, 6, 6, 5, 2305], [118, 36, 2, 9, 6, 2.5, 2307], [226, 45, 2, 7, 5, 2, 2309], [10, 35, 1, 0, 6, 2, 2310]]) { const r = rng(s);
      for (let k = 0; k < n; k++) { const mid = Math.abs(k - (n - 1) / 2), lx = cx + (k - (n - 1) / 2) * sp + r() * 3, ly = cy + r() * 3 - (RY > 4 ? (n / 2 - mid) * 4 : 0), rx = RX + r() * 3, ry = RY + r() * 1.5;
        blot(lx, ly, rx, ry, s + k, (x, y, e, dx, dy) => cv.set(x, y, MB, dy < -ry * 0.4 && e > 0.5 ? 3 : dy > ry * 0.3 ? 1.6 : 2.3), 0.15); } }
    // the painted frieze: a band of faded grey garland swags, then the moulded cornice to the soffit
    for (let x = 0; x < W; x++) { cv.set(x, 50, MB, 1); for (let y = 51; y < 57; y++) cv.set(x, y, STN, 1.6 + (y === 51 ? 0.5 : 0)); cv.set(x, 57, MB, 1);
      cv.set(x, 58, STN, 3); cv.set(x, 59, STN, 2.4); cv.set(x, 60, STN, 2); cv.set(x, 61, STN, 1.6); cv.set(x, 62, STN, 1.2); cv.set(x, 63, DP, 0.6); }
    { const ed = [0, 27, 48, 80, 101, 131, 150, 178, 207, 230]; for (let k = 0; k < ed.length; k++) { const xa = ed[k], xb = ed[k + 1] ?? W, w = xb - xa; for (let i = 0; i < w; i++) { const f = i / w, d = Math.round(4 * f * (1 - f) * 4);
      for (let y = 51; y < 52 + d; y++) cv.set(xa + i, y, STN, y === 51 + d ? 1 : 3 - (y - 51) * 0.15); } } }
    // the cracks: a long one wandering across, branches; the plaster fallen in two patches to the laths
    crack(cv, 2, 30, 0.15, 60, 2311, { w: 0.5 }); crack(cv, 64, 40, -0.4, 30, 2313, { w: 0.6 }); crack(cv, 204, 30, 1.1, 16, 2315, { w: 0.4 }); crack(cv, 140, 44, -0.2, 40, 2317, { w: 0.5 });
    for (const pts of [[[26, 36], [41, 33], [44, 41], [37, 47], [24, 44]], [[196, 36], [207, 34], [209, 43], [199, 45]]]) poly(pts, (x, y, e) => { if (e.up || e.lf || e.rt || e.dn) { cv.set(x, y, MB, e.up || e.lf ? 3.2 : 0.8); return; } cv.set(x, y, BARK, m(y, 3) === 0 ? 0.2 : 2.2 - (m(y, 3) === 2 ? 0.6 : 0)); });
    return seal(cv).toImg();
  } },

  // 24. black lacquer beams with silver bosses
  { k: 'mi_ceil_lacquer_beams', title: 'Black lacquer beams: the main beam with silver bosses at their own places, cross beams end-on', kind: 'ceiling', paint() {
    const W = 128, H = 64, cv = new Cv(W, H); above(cv, DP, 1.3, 2401);
    // lacquered boarding between the cross beams: boards end-on (the joints dark), in the shadow over the main beam; stone above
    { let bx = 0; const jt = new Set(); while (bx < W) { jt.add(bx); bx += 7 + Math.floor(hash(bx, 0, 2403) * 6); } for (let x = 0; x < W; x++) for (let y = 32; y < 46; y++) cv.set(x, y, LQ, jt.has(x) ? 0 : jt.has(x - 1) ? 2 : 1.2 - (y > 42 ? 0.4 : 0) + (y === 32 ? -0.6 : 0)); }
    // the cross beams end-on: lacquer, their faces lit west, a boss on two of them
    [[6, 11], [40, 12], [71, 10], [101, 12]].forEach(([x0, w], n) => { for (let y = 32; y < 46; y++) for (let i = 0; i < w; i++) cv.set(x0 + i, y, HIR, i === 0 ? 3.2 : i === w - 1 ? 0.6 : y === 32 ? 1 : 2.2 + (i === 1 ? 0.4 : 0));
      if (n % 2 === 0) for (const [i, j, t] of [[0, 0, 3.2], [1, 0, 4.6], [0, 1, 1.8], [1, 1, 3], [-1, 0, 1], [2, 1, 1.6], [0, -1, 2], [1, -1, 2.6], [0, 2, 0.8], [1, 2, 1]]) cv.set(x0 + (w >> 1) - 1 + i, 38 + j, SV, t); });
    // the main beam side-on: its top arris lit, a gloss streak, the silver bosses, one lost to its hole; the soffit dark
    for (let x = 0; x < W; x++) for (let y = 46; y < H; y++) { let t = 2; if (y === 46) t = 0.4; else if (y === 47) t = 3.6; else if (y === 49 || y === 50) t = 2.8; else if (y >= H - 2) t = y === H - 1 ? 0.4 : 1; cv.set(x, y, HIR, t); }
    for (const [bx, lost] of [[22, false], [49, false], [85, true], [118, false]]) { const by = 55;
      if (lost) { cv.set(bx, by, DP, 0); cv.set(bx + 1, by, DP, 0); cv.set(bx, by + 1, DP, 0.5); cv.set(bx + 1, by + 1, HIR, 1); continue; }
      for (const [i, j, t] of [[0, -1, 2.6], [1, -1, 3.4], [-1, 0, 2], [0, 0, 3.6], [1, 0, 5], [2, 0, 3.2], [-1, 1, 1.4], [0, 1, 2.6], [1, 1, 3.2], [2, 1, 2], [0, 2, 1], [1, 2, 1.4]]) cv.set(bx + i, by + j, SV, t);
      cv.set(bx - 1, by + 2, HIR, 0.8); cv.set(bx + 2, by + 2, HIR, 0.8); }
    cv.each((x, y) => { if (cv.ramp(x, y) === HIR) cv.add(x, y, -0.75); });                            // lacquer: the iron-black ramp, a step down
    return seal(cv).toImg();
  } },

  // 25. the collapsed lath-and-plaster ceiling
  { k: 'mi_ceil_collapsed_laths', title: 'A collapsed lath-and-plaster ceiling: plaster in rafts, laths end-on, the joist and the boards above', kind: 'ceiling', paint() {
    const W = 64, H = 64, cv = new Cv(W, H), gr = field(2509, W, 16, 5, 5, 1); above(cv, STN, 1.7, 2501, 1, 30);
    // the floorboards of the room above (side-on, butt joints) and the joist under them
    for (let x = 0; x < W; x++) { for (let y = 30; y < 34; y++) cv.set(x, y, BARK, y === 30 ? 2.4 : y === 33 ? 0.4 : 1.6 + (m(x - 21, 37) === 0 ? -1.2 : 0));
      for (let y = 34; y < 54; y++) cv.set(x, y, BARK, y === 34 ? 0.3 : y === 35 ? 3 : 2 + (gr(x, y) > 0.45 ? 0.6 : gr(x, y) < -0.5 ? -0.6 : 0) + (y > 50 ? -0.6 : 0)); }
    for (const [x0, y, len] of [[8, 42, 20], [36, 47, 16]]) for (let i = 0; i < len; i++) { cv.set(x0 + i, y, BARK, 0.6); if (i > 1 && i < len - 2) cv.set(x0 + i, y - 1, BARK, 3); }   // shakes in the joist
    // the laths end-on (3 wide, 2 deep) with their gaps, the plaster keys squeezed up between them; the plaster left in rafts
    for (let x = 0; x < W; x++) for (let y = 54; y < 58; y++) cv.set(x, y, DP, 0.3);
    let lx = 1; const laths = []; while (lx < W - 2) { laths.push(lx); lx += 4 + (hash(lx, 1, 2503) < 0.3 ? 1 : 0) + (hash(lx, 2, 2503) < 0.12 ? 3 : 0); }
    for (const x0 of laths) { const broke = hash(x0, 3, 2505) < 0.18, dy = broke ? 2 : 0; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) cv.set(x0 + i, 56 + j + dy, BARK, j === 0 ? (i === 0 ? 3 : 2.4) : 1.6);
      if (!broke && hash(x0, 4, 2507) < 0.6) { cv.set(x0 + 3, 55, MB, 1.6); cv.set(x0 + 3, 56, MB, 1.2); } }
    const rafts = [[0, 14], [27, 19]]; for (let x = 0; x < W; x++) { const on = rafts.some(([a, w]) => x >= a && x < a + w);
      if (on) { cv.set(x, 58, MB, 1.4); cv.set(x, 59, MB, 2.2); cv.set(x, 60, MB, 2); cv.set(x, 61, MB, 1.8); cv.set(x, 62, MB, 1.4); cv.set(x, 63, DP, 0.6); }
      else { for (let y = 58; y < 63; y++) if (!cv.has(x, y) || cv.ramp(x, y) !== BARK) cv.set(x, y, DP, 0.2); cv.set(x, 63, DP, 0.2); } }
    for (const [a, w] of rafts) { cv.set(a, 58, MB, 3); cv.set(a, 59, MB, 2.8); cv.set(a + w - 1, 58, DP, 0.3); }   // the rafts' broken edges
    return seal(cv).toImg();
  } },
];
