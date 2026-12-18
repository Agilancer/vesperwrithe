// The Foundry's surfaces, part B: walls of cast bronze, loam render, scrap and rammed sand (roster in _surfaces_a.mjs).
import { CU, roll, settle, Cv, SO, LO, STR, BZ, VG, E, Z, H, hash, rng, field, blot, fit, clusters, courses, recess, crack, bolt, despeckle } from './_surfaces_kit.mjs';

// moulding sand, rammed (its own ramp: the facing sand a dark green-brown); the scrap's bronze, duller than the cast plates'
const MS = [E.bronze[0], Z.rag[0], E.earth[2], Z.ragB[1], E.lampstone[2], Z.fleshC[1], Z.rag[2], E.lampstone[3]];
// the rammed sand's own: a khaki green-sand, a step-for-step ramp
const RSD = [E.bronze[0], Z.ragB[0], Z.ragB[1], E.creamH[0], Z.ragB[2], E.creamH[1]];
const SBZ = [E.bronze[0], H.hair[1], H.hair[2], E.bronze[3], H.hair[3], E.bronze[4]];
// a raised moulding line across a plate: lit top, its shadow under (a bell's waist is ringed with these)
function moulding(cv, x, y, w, b, n = 1) { for (let q = 0; q < n; q++) for (let i = 0; i < w; i++) { cv.add(x + i, y + q * 2, b); cv.add(x + i, y + q * 2 + 1, -1); } }
// a verdigris streak run down from (x, y): 2 px at its head where the water stood, 1 px below, broken near its foot
function streak(cv, x, y, len, seed) { for (let j = 0; j < len; j++) { const f = j / len; if (f > 0.75 && hash(j, x, seed) < 0.35) continue; cv.set(x, y + j, VG, f < 0.4 ? 2 : 1, 70); if (f < 0.35) cv.set(x + 1, y + j, VG, 1, 70); } }

export const ITEMS = [
  // 4. cast bronze plates: three courses of their own heights, plates of four widths breaking joint, each plate its own casting (a
  // border fillet; a pair of moulding lines, a single one, or none, each at its own height); no lettering. Dull brown bronze, a lit edge
  // only on raised things (p90 under 90); verdigris in streaks run down from the top bolts and the lap over each plate, never mounds.
  { k: 'fo_bronze_panels', title: 'Cast bronze plates of four widths, each with its own mouldings, verdigris streaked down from the bolts', kind: 'wall', paint() {
    const S = 128, cv = new Cv(S);
    const rows = [[0, 38], [38, 49], [87, 41]];
    rows.forEach(([y0, h], ri) => { const ws = fit(S, (k, q) => [26, 38, 47, 58][Math.floor(q * 4)], ri * 11 + 5, 22); let x = -Math.floor(hash(ri, 1, 3) * 30);
      ws.forEach((w, pi) => { const sd = ri * 10 + pi, b = 2 + (hash(sd, 1, 4) - 0.5) * 0.6;
        cv.rect(x, y0, w, h, BZ, (i, j) => { let t = b; if (j < 2 || i >= w - 2) t += 0.6; else if (j >= h - 3 || i < 2) t -= 0.4; if (j === h - 1 || i === 0) t = 0.6; else if (j === 0) t = i > w * 0.35 ? 5 : 4; else if (i === w - 1) t = 4.2; else if (j === 1 && i > w * 0.5) t += 0.6; return t; }, sd);
        const plan = hash(sd, 2, 5), my = y0 + 5 + Math.floor(hash(sd, 3, 5) * (h - 16));
        if (plan < 0.35) { moulding(cv, x + 3, my, w - 6, 1, 2); moulding(cv, x + 3, my + 7 + Math.floor(hash(sd, 4, 5) * 5), w - 6, 1, 1); }
        else if (plan < 0.7) moulding(cv, x + 3, my, w - 6, 1, 1 + Math.floor(hash(sd, 6, 5) * 2));
        // bolts: the corners and, on wide plates, one more at its own place along the top
        const bp = [[3, 3], [w - 5, 3], [3, h - 5], [w - 5, h - 5]]; if (w > 40) bp.push([9 + Math.floor(hash(sd, 7, 5) * (w - 20)), 3]);
        for (const [bx, by] of bp) { bolt(cv, x + bx, y0 + by, BZ, 2.6); if (by === 3 && hash(sd + bx, by, 6) < 0.55) streak(cv, x + bx + 1, y0 + by + 2, 6 + Math.floor(hash(sd, bx, 7) * 16), sd + bx); }
        // the lap over the plate's head: water ran out of it in one or two places
        if (hash(sd, 8, 5) < 0.6) streak(cv, x + 6 + Math.floor(hash(sd, 9, 5) * (w - 12)), y0 + 1, 8 + Math.floor(hash(sd, 10, 5) * 14), sd * 3);
        x += w; }); });
    return settle(despeckle(cv).img());
  } },

  // 5. a casting pit's wall (256 x 128): loam rendered over brick in one coat, swept with the trowel in arcs of its own sizes, crazed
  // where it dried fast (two zones), fallen away in one small place to the brick under it (its ragged edge stands proud: a shadow under
  // the render's top edge, the broken lip lit along the hole's foot, straw ends in the break); the larger falls are the decal
  // ex_render_fall (_extras_e), laid by the room at its own places
  { k: 'fo_loam_pit', title: 'Loam render over brick (256 x 128): trowel arcs, crazing, one small fall showing the brick', kind: 'wall', paint() {
    const W = 256, S = 128, cv = new Cv(W, S), r = rng(47);
    const LR = [E.bronze[0], Z.dirt[1], Z.rag[1], Z.dirt[2], Z.rag[2], Z.dirt[3], Z.dirt[4]];
    const RB = [E.bronze[0], H.glove[0], Z.boot[1], H.glove[1], H.glove[2]];
    cv.each((x, y) => cv.set(x, y, LR, 3, 10));
    // the render laid on in trowel-loads: patches of their own shapes a half step lighter or darker, swept flat
    for (let k = 0; k < 14; k++) { const d = k % 3 === 0 ? -0.6 : 0.6; blot(r() * W, r() * S, 18 + r() * 24, 3 + r() * 4, k * 3 + 1, (x, y) => cv.add(x, y, d), 0.2); }
    // trowel arcs: a lit crest over a dark trough, each a piece of a circle of its own radius, here and there across the face
    for (let k = 0; k < 34; k++) { const cx = r() * W, cy = r() * S, R = 9 + r() * 16, a0 = r() * 6.28, span = 0.6 + r() * 0.9;
      for (let a = a0; a < a0 + span; a += 0.7 / R) { const x = Math.round(cx + Math.cos(a) * R), y = Math.round(cy + Math.sin(a) * R * 0.55); cv.add(x, y, 0.9); cv.add(x, y + 1, -0.8); } }
    // crazing where it dried fast: a polygon net of cracks, cells about 7 px, inside two zones of its own shapes
    const seeds = []; for (let k = 0; k < 260; k++) seeds.push([r() * W, r() * S]);
    const near = (x, y) => { let a = 1e9, b = 1e9; for (const [sx, sy] of seeds) { const dx = Math.min(Math.abs(x - sx), W - Math.abs(x - sx)), dy = Math.min(Math.abs(y - sy), S - Math.abs(y - sy)), d = dx * dx + dy * dy; if (d < a) { b = a; a = d; } else if (d < b) b = d; } return Math.sqrt(b) - Math.sqrt(a); };
    for (const [cx, cy, rx, ry, sd] of [[70, 40, 36, 20, 1], [196, 92, 30, 24, 2]]) blot(cx, cy, rx, ry, sd, (x, y, e) => { if (near(x + 0.5, y + 0.5) < (e < 0.6 ? 0.9 : 0.55)) { cv.add(x, y, -1.4); cv.add(x, y + 1, 0.5); } }, 0.35);
    // the falls: the brick under (a common red brick, 6 px courses), a shadow under the render's top edge, its broken foot lit
    for (const [cx, cy, rx, ry, sd] of [[139, 30, 10, 6, 4]]) {
      const ins = (x, y) => { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, a = Math.atan2(dy, dx); return Math.hypot(dx, dy) * (1 + 0.22 * Math.sin(a * 3 + sd) + 0.12 * Math.sin(a * 7 + sd * 2)) < 1; };
      for (let y = cy - ry - 4; y <= cy + ry + 4; y++) for (let x = cx - rx - 4; x <= cx + rx + 4; x++) { if (!ins(x, y)) continue; const row = Math.floor(y / 6), jx = ((x + (row % 2) * 7 + 64) % 14) === 0, jy = ((y % 6) + 6) % 6 === 5;
        cv.set(x, y, RB, jx || jy ? 1 : 3 - ((y % 6 + 6) % 6 === 4 ? 0.7 : 0) + ((y % 6 + 6) % 6 === 0 ? 0.6 : 0), 20);
        if (!ins(x, y - 1) || !ins(x, y - 2)) cv.add(x, y, -1.4); else if (!ins(x + 1, y)) cv.add(x, y, -0.8); }
      for (let y = cy - ry - 4; y <= cy + ry + 4; y++) for (let x = cx - rx - 4; x <= cx + rx + 4; x++) { if (ins(x, y)) continue; if (ins(x, y - 1) || ins(x - 1, y)) cv.add(x, y, 1.2); else if (ins(x, y + 1)) cv.add(x, y, -0.6); }
      for (let q = 0; q < 3; q++) { const a = 0.3 + q * 1.1 + sd, x = Math.round(cx + Math.cos(a) * rx * 1.02), y = Math.round(cy + Math.sin(a) * ry * 1.02); cv.set(x, y, STR, 2, 21); cv.set(x + 1, y, STR, 3, 21); } }
    // straw in the face: a few 2..3 px stalks lying along the sweep
    clusters(26, 49, W, S, (x, y, sh, rr) => { if (cv.tg(x, y) !== 10) return; const L = 2 + Math.floor(rr() * 2); for (let i = 0; i < L; i++) cv.set(x + i, y, STR, i === 0 ? 1 : 2, 11); });
    return despeckle(cv).img();
  } },

  // 6. the scrap wall (256 x 128): the melt's charge heaped against the wall, every piece at its own place and angle, the later ones
  // in front: pigs side-on (10..24 long, tapered ends, a lit top), a third end-on (their trapezoid sections) or tilted; two broken
  // bell-mouth sherds (an arc of the lip, its soundbow rim lit, the fractures bright) and a bell's crown broken off with its canons,
  // all wedged in the heap; copper pigs and bronze pigs, verdigris on the old bell metal; the black only in chinks
  { k: 'fo_scrap_bronze', title: 'Scrap-bronze heap (256 x 128): pigs side-on, end-on and tilted at their own places, two bell-lip sherds and a crown with canons. LAY only in stretches at most 256 x 128 (one crown on screen); larger runs alternate with fo_bronze_panels or fo_firebrick_glaze, or a large/bgobj covers every second copy; never a full-room fill', kind: 'wall', paint() {
    const W = 256, S = 128, cv = new Cv(W, S), r = rng(53);
    cv.rect(0, 0, W, S, SO, 0.4, 0);
    let id = 1;
    // a pig lying side-on, level or tilted (slope px per px), its ends tapered over the top two rows
    const pig = (x0, y0, L, h, slope, R, b) => { const sd = id++;
      for (let i = 0; i < L; i++) { const c = Math.round(slope * (i - L / 2)); for (let j = 0; j < h; j++) { const inset = j === 0 ? 2 : j === 1 ? 1 : 0; if (i < inset || i >= L - inset) continue;
        cv.set(x0 + i, y0 + j + c, R, b + (j === 0 ? 1.3 : j === 1 ? 0.5 : j === h - 1 ? -1 : 0) + (i === inset ? -0.7 : i === L - 1 - inset ? 0.7 : 0), sd); } }
      const px = x0 + 3 + Math.floor(hash(sd, 1, 5) * (L - 7)), c = Math.round(slope * (px - x0 - L / 2)); cv.add(px, y0 + 3 + c, -1); cv.add(px + 1, y0 + 3 + c, -0.6); };
    // a pig seen end-on: its trapezoid section, lit on top and east, a cast skin pitted here and there
    const endOn = (x0, y0, w, h, R, b) => { const sd = id++;
      for (let j = 0; j < h; j++) { const inset = j === 0 ? 2 : j === 1 ? 1 : 0; for (let i = inset; i < w - inset; i++) cv.set(x0 + i, y0 + j, R, b + (j === 0 ? 1.4 : j === h - 1 ? -1 : 0) + (i === w - 1 - inset ? 0.8 : i === inset ? -0.6 : 0) + (j > 1 && j < h - 2 && i > inset && i < w - 1 - inset && hash(i >> 1, j >> 1, sd) < 0.16 ? -0.7 : 0), sd); } };
    const piece = (x, y, q) => { const R = hash(id, 7, 9) < 0.45 ? CU : SBZ, b = 2 + (r() - 0.5) * 0.7;
      if (q < 0.22) endOn(x, y, 10 + Math.floor(r() * 4), 8 + Math.floor(r() * 3), R, b);
      else pig(x, y, 10 + Math.floor(r() * 15), 7 + Math.floor(r() * 2), q < 0.4 ? (r() < 0.5 ? 1 : -1) * (0.1 + r() * 0.08) : 0, R, b); };
    // the heap: a staggered scatter (each place jittered well off any course), laid in a shuffled order so the later sit in front
    const spots = []; for (let gy = 0; gy < S; gy += 10) { const off = Math.floor(hash(gy, 1, 57) * 24); for (let gx = 0; gx < W; gx += 24) spots.push([gx + off + Math.floor(r() * 16) - 8, gy + Math.floor(r() * 7) - 3, r()]); }
    spots.sort((a, b) => a[2] - b[2]).forEach(([x, y]) => piece(x, y, r()));
    // a dark 1 px gap round a sherd, so it stands clear of the pigs it is wedged among
    const ring = (sd) => { const px = []; cv.each((x, y) => { if (cv.tg(x, y) === sd) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (cv.tg(x + i, y + j) !== sd) px.push([x + i, y + j]); }); for (const [x, y] of px) cv.set(x, y, SO, 0.3, 0); };
    // the chinks packed: any hole wider than a few px gets a small end-on pig pushed into it
    for (let pass = 0; pass < 1; pass++) for (let y = 0; y < S; y += 3) for (let x = (y * 7) % 5; x < W; x += 4) { if (cv.tg(x, y) !== 0) continue; let e = 0; for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) if (cv.tg(x + i, y + j) === 0) e++;
      if (e >= 20) endOn(x - 1, y - 1, 8 + Math.floor(r() * 2), 6 + Math.floor(r() * 2), r() < 0.5 ? CU : SBZ, 1.6 + r() * 0.6); }
    // a sherd of a bell's mouth: an arc broken out of the lip, lying in front of the heap; the soundbow (its thick outer edge) lit along
    // the top, a moulding line inside it, the inner edge in shadow, both fractures fresh and bright, the old face green in places
    const sherd = (cx, cy, R, a0, a1, th, old) => { const sd = id++;
      for (let a = a0; a <= a1; a += 0.3 / R) for (let d = 0; d < th; d += 0.5) { const x = Math.round(cx + Math.cos(a) * (R - d)), y = Math.round(cy - Math.sin(a) * (R - d) * 0.8), di = Math.floor(d), fr = Math.min(a - a0, a1 - a) * R; let Rr = SBZ, t;
        if (fr < 1.5 + hash(di, sd, 3) * 1.5) t = 4.2; else if (di === 0) t = Math.cos(a) > -0.4 ? 4 : 3; else if (di === 1) t = 3; else if (di === th - 1) t = 0.9; else if (di === th - 3) t = 1.4;
        else { t = 2.2 + Math.cos(a) * 0.6; if (old && hash(Math.round(a * R / 2), di >> 1, sd) < 0.3) { Rr = VG; t = 1.6; } }
        cv.set(x, y, Rr, t, sd); }
      ring(sd); };
    sherd(40, 76, 24, 0.3, 2.6, 8, true); sherd(192, 54, 20, 0.55, 2.75, 7, false);
    // a bell's crown broken from its waist: the dome with a ring moulding, three canons (the loops it hung by) standing on it, the
    // fracture along its foot fresh and bright, verdigris on the old metal
    { const cx = 124, cy = 114, rx = 20, ry = 15, sd = id++;
      for (let x = -rx; x <= rx; x++) { const hgt = Math.round(ry * Math.sqrt(Math.max(0, 1 - (x / (rx + 0.5)) ** 2))), foot = hash(x >> 1, 1, sd) < 0.5 ? 0 : 1;
        for (let y = cy - hgt; y <= cy + foot; y++) { const u = (cy - y) / ry; let t = 2.2 + (x > rx * 0.25 ? 0.8 : x < -rx * 0.45 ? -0.7 : 0) + (y === cy - hgt ? 1.1 : 0);
          if (y >= cy + foot - 1) t = 4; else if (Math.abs(u - 0.42) < 0.05) t += 1; else if (Math.abs(u - 0.36) < 0.05) t -= 0.9;
          if (y < cy + foot - 1 && hash((x + 40) >> 1, y >> 1, sd) < 0.2 && x < rx * 0.3) cv.set(cx + x, y, VG, 1.8, sd); else cv.set(cx + x, y, SBZ, t, sd); } }
      for (const [ox, w, h] of [[-11, 7, 7], [-4, 8, 9], [4, 7, 7]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.hypot((i + 0.5 - w / 2) / (w / 2), (j + 0.5 - h) / h); if (e > 1.02 || e < 0.45) continue;
        cv.set(cx + ox + i, cy - ry - h + j + 1, SBZ, 2.4 + (i >= w / 2 ? 1 : -0.6) + (j === 0 ? 0.6 : 0), sd); } ring(sd); }
    cv.each((x, y) => { if (cv.tg(x, y) === 0 && cv.tg(x, y - 1) > 0) cv.add(x, y, -0.4); });
    return despeckle(cv).img();
  } },

  // 7. rammed moulding sand (256 x 256): lifts of 12..16 px rammed one on another, each topped by the straight line its shuttering
  // left, the line stepping a px or two where the boards butted (at their own x in each lift), a board seam printed part way up each
  // board at its own height; the face beaten with the rammer in rows of overlapping round dents (a dark upper-left crescent, a lit
  // lower-right lip); wire vents in a few lifts; the facing sand darker in some lifts
  { k: 'fo_rammed_sand', title: 'Rammed moulding sand (256 x 256): 12..16 px lifts under straight shuttering lines stepped at the board butts, seams, overlapping rammer dents', kind: 'wall', paint() {
    const S = 256, cv = new Cv(S, S), r = rng(59), hs = fit(S, (k, q) => 12 + Math.floor(q * 5), 61, 12), n = hs.length, ys = [];
    { let a = 0; for (const h of hs) { ys.push(a); a += h; } }
    const segs = hs.map((h, k) => { let x = Math.floor(hash(k, 1, 66) * S); return fit(S, [44, 58, 72, 90, 66, 52, 80], 67 + k, 30).map((w, i) => { const s = [x, w, [0, 1, -1, 0, 1, 0][Math.floor(hash(k, i, 68) * 6)], 0.3 + hash(k, i, 69) * 0.4]; x += w; return s; }); });
    const segAt = (k, x) => { for (const s of segs[k]) if ((((x - s[0]) % S) + S) % S < s[1]) return s; return segs[k][0]; };
    const top = (k, x) => { const kk = ((k % n) + n) % n; return ys[kk] + Math.floor(k / n) * S + segAt(kk, x)[2]; };
    const tone = hs.map((h, k) => 2.3 + (hash(k, 2, 62) - 0.5) * 0.24 - (hash(k, 1, 62) < 0.3 ? 0.15 : 0));
    const liftOf = (x, y) => { let k = -1; for (let q = 0; q <= n; q++) if (y >= top(q, x)) k = q; return k; };
    cv.each((x, y) => { const k = liftOf(x, y), j = y - top(k, x), h = top(k + 1, x) - top(k, x); cv.set(x, y, RSD, tone[((k % n) + n) % n] - (j > h - 3 ? 0.3 : 0), 10 + ((k + n) % n)); });
    clusters(900, 63, S, S, (x, y, sh, rr) => { const d = rr() < 0.55 ? -0.7 : 0.6; for (const [i, j] of sh.slice(0, 2 + (rr() < 0.5 ? 1 : 0))) cv.add(x + i, y + j, d); });
    hs.forEach((h, k) => segs[k].forEach((s) => {
      // the board's seam, part way up, in broken lengths: a fine lit ridge over its shadow
      if (hash(k, s[0], 72) < 0.5) return; const sy = Math.round(h * s[3]); let x = s[0] + 2 + Math.floor(hash(k, s[0], 70) * 6); const end = s[0] + s[1] - 3;
      while (x < end) { const L = Math.min(end - x, 10 + Math.floor(r() * 16)); for (let i = 0; i < L; i++) { const y = top(k, x + i) + sy; cv.add(x + i, y, 0.8); cv.add(x + i, y + 1, -0.7); } x += L + 3 + Math.floor(r() * 6); } }));
    hs.forEach((h, k) => segs[k].forEach((s) => {
      // the butt between two boards: a short dark crack down from the lift line, its east lip lit
      const bl = 4 + Math.floor(hash(k, s[0], 71) * 6); for (let j = 1; j < bl; j++) { cv.add(s[0], top(k, s[0]) + j, -1.2); cv.add(s[0] + 1, top(k, s[0]) + j, 0.5); } }));
    // the rammer: rows of overlapping round dents, the later blows cutting the earlier, each lit on its lower right
    const base = Float32Array.from(cv.v);
    // the rammer's blows: dents of their own sizes in clusters where the face was beaten hardest, overlapping, the later cutting the
    // earlier; each a shallow cup, its upper-left wall in shadow and its lower-right wall and lip lit
    hs.forEach((h, k) => { const nc = 5 + Math.floor(hash(k, 3, 62) * 3);
      for (let c = 0; c < nc; c++) { const gx = Math.floor((c + r() * 0.8) * S / nc), cnt = 3 + Math.floor(r() * 5);
        for (let m = 0; m < cnt; m++) { const x = gx + Math.floor((r() - 0.5) * 22), t0 = top(k, x), hi = top(k + 1, x), R = 2.4 + r() * 1.6, cy = t0 + 2 + Math.round(R) + Math.floor(r() * Math.max(1, hi - t0 - 4 - 2 * R));
          for (let jj = -6; jj <= 6; jj++) for (let ii = -6; ii <= 6; ii++) { const d = Math.hypot(ii, jj), y = cy + jj; if (y <= t0 + 1 || y >= hi - 1) continue; const i = cv.ix(x + ii, y), sh = (ii + jj) / Math.max(1, d) / 1.414;
            if (d <= R) cv.v[i] = base[i] + (sh < -0.45 && d > R - 1.3 ? -1 : sh > 0.45 && d > R - 1.5 ? 0.9 : -0.3);
            else if (d <= R + 1 && sh > 0.6) cv.v[i] = base[i] + 0.45; } } } });
    // wire vents pricked through a few lifts
    hs.forEach((h, k) => { if (hash(k, 5, 62) < 0.3) for (let vx = Math.floor(r() * 30); vx < S; vx += 30 + Math.floor(r() * 40)) { const vy = top(k, vx) + 3 + Math.floor(r() * (h - 6)); cv.set(vx, vy, RSD, 0, 12); cv.set(vx, vy + 1, RSD, 0.6, 12); cv.add(vx, vy + 2, 1); } });
    // the shuttering lines: straight, a dark parting over the lit struck edge of the lift beneath, stepping where the boards butt
    for (let x = 0; x < S; x++) for (let k = 0; k < n; k++) { const y = top(k, x), b = tone[k]; cv.set(x, y, RSD, b - 1.3, 13); cv.set(x, y + 1, RSD, b + 1.4, 13); }
    return despeckle(cv).img();
  } },
];
