// The Ossuary Catacombs' surfaces, part B: the other six walls (roster in _surfaces_a.mjs).
import { mkI, P, G, rect, line, idx, hash, rng, lift, shade, field, blot, tufa, pores, pickWall, boneEnd, longBone, vertebra, marks, crack, soot, poly, glyph,
  clayLamp, tagSet, roll, TF, TG, DT, LM, CR, DP, OC, CP, CPP, HL, EA, GF, BT, BW, BB, BC, FB } from './_surfaces_kit.mjs';
import { cutNiche, gapShade } from './_surfaces_a.mjs';

// a patch of old plaster laid on the tufa: mask(x, y) true where it holds; it stands proud, so its top edge is lit and it throws a
// shadow on the rock under its foot; f(x, y) its colour
function plasterOn(im, mask, f) {
  const S = im.w;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (mask(x, y)) { P(im, x, y, f(x, y)); if (!mask(x, y - 1) || !mask(x + 1, y)) lift(im, x, y, 1); else if (!mask(x, y + 1) || !mask(x - 1, y)) lift(im, x, y, -1); } }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!mask(x, y) && (mask(x, y - 1) || mask(x + 1, y - 1))) lift(im, x, y, -1);
}
// a sacrum seen from the front (the boss a garland hangs from): a broad top tapering down, two columns of holes, 7 x 8
function sacrum(im, x, y, R = BW, b = 2.6) {
  glyph(im, x, y, ['.aabbc.', 'aabbbbc', 'akbbkbc', '.abbbc.', '.akbkc.', '..abc..', '..akc..', '...a...'], { a: idx(R, b - 1), b: idx(R, b), c: idx(R, b + 1), k: idx(R, 0) });
  P(im, x + 4, y, idx(R, b + 2)); P(im, x + 5, y + 1, idx(R, b + 2));
}

export const ITEMS = [
  // 6. vertebra garlands: a lime render on the tufa (grimed, fallen here and there), double swags of vertebrae threaded on wire and
  // slung between sacrum bosses 32 apart, two staggered rows in the tile; under each boss a short drop of vertebrae ending in a
  // finger bone. Each bead throws its shadow on the render.
  { k: 'os_vertebra_garland', title: 'Vertebra garlands: double swags slung between sacrum bosses on lime render', kind: 'wall', paint() {
    const S = 128, im = mkI(S); tufa(im, 0, 0, S, S, 2.8, 71, { pores: 4, grey: 0.2 });
    const F = field(72, S, 5, 4, 3), Fg = field(73, S, 4, 6, 2), holes = new Set(), key = (x, y) => (((x % S) + S) % S) + ',' + (((y % S) + S) % S);
    for (const [hx, hy, rx, ry, sd] of [[22, 60, 9, 5, 1], [100, 122, 11, 6, 2], [80, 50, 4, 3, 3], [46, 110, 5, 3, 4]]) blot(im, hx, hy, rx, ry, sd, (x, y) => holes.add(key(x, y)), 0.12);
    plasterOn(im, (x, y) => !holes.has(key(x, y)), (x, y) => (F(x, y) > 0.5 ? idx(CR, 0) : idx(TG, 1)));
    const rows = [[10, 0], [74, 16]];
    for (const [by, ox] of rows) for (let q = 0; q < 4; q++) { const x = ox + q * 32; for (let j = 10; j < 40 + (q % 2) * 10; j++) if (!holes.has(key(x, by + j))) { lift(im, x, by + j, -1); if (j < 30) lift(im, x + 1, by + j, -1); } }   // grime run down from each boss
    for (const [by, ox] of rows) for (let q = 0; q < 4; q++) for (const [sag, lift0] of [[15, 0], [7, 0]]) { const xa = ox + q * 32, xb = xa + 32;
      const pt = (t) => [xa + 5 + t * (xb - xa - 10), by + 4 + Math.sin(t * Math.PI) * sag];
      const beads = []; let acc = 6, last = pt(0); for (let k = 0; k <= 200; k++) { const p = pt(k / 200); acc += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; if (acc >= 5.5) { beads.push(p); acc = 0; } }
      for (let k = 0; k <= 60; k++) { const [x, y] = pt(k / 60); P(im, x, y + 2, idx(HL, 1)); }
      for (const [x, y] of beads) { for (let i = 1; i < 6; i++) lift(im, x + i - 1, y + 4, -1); lift(im, x + 4, y + 2, -1); lift(im, x + 4, y + 3, -1); }
      beads.forEach(([x, y], k) => vertebra(im, Math.round(x - 3), Math.round(y), (k + q) % 5 === 2 ? BB : BW, sag > 10 ? 3 : 2.6)); }
    for (const [by, ox] of rows) for (let q = 0; q < 4; q++) { const x = ox + q * 32 - 3;
      for (let j = 0; j < 8; j++) lift(im, x + 7, by + j + 1, -1);
      sacrum(im, x, by, BW, 3); P(im, x + 3, by - 2, idx(DT, 0)); P(im, x + 3, by - 1, idx(DT, 1));
      const n = q % 2 ? 2 : 3; for (let k = 0; k < n; k++) { for (let i = 0; i < 5; i++) lift(im, x + 2 + i, by + 13 + k * 5, -1); vertebra(im, x, by + 9 + k * 5, k === 1 ? BB : BW, 2.8); }
      glyph(im, x + 2, by + 9 + n * 5, ['ab', 'ab', 'ab', '.c'], { a: idx(BW, 2.2), b: idx(BW, 3.2), c: idx(BW, 2) }); }
    return im;
  } },

  // 7. faded fresco: catacomb painting in the linear style on flaking plaster over the tufa. Red bands frame tall panels, a green line
  // inside them; one panel holds a dove on a twig with a sprig in its beak, the next a vine scroll with dull grape clusters; a dado
  // of red-ochre wash with dark veins under it. The plaster has fallen in places to the rock.
  { k: 'os_fresco_faded', title: 'Faded fresco: red and green linear panels, a dove and a vine scroll, flaking', kind: 'wall', paint() {
    const S = 128, im = mkI(S); pickWall(im, 2.8, 81, [16, 13, 18, 14, 17, 12, 20, 18]);
    const F = field(82, S, 5, 4, 3), holes = new Set(), key = (x, y) => (((x % S) + S) % S) + ',' + (((y % S) + S) % S);
    for (const [hx, hy, rx, ry, sd] of [[28, 120, 14, 8, 1], [96, 2, 9, 5, 2], [112, 70, 5, 7, 3], [6, 40, 4, 6, 4], [70, 112, 8, 4, 5], [54, 60, 3, 2, 6]]) blot(im, hx, hy, rx, ry, sd, (x, y) => holes.add(key(x, y)), 0.15);
    const on = (x, y) => !holes.has(key(x, y));
    const dado = (y) => { const yy = ((y % S) + S) % S; return yy >= 100 && yy < 124; };
    plasterOn(im, on, (x, y) => { if (dado(y)) return idx(OC, F(x, y) > 0.35 ? 1.6 : 1.2); return F(x, y) > 0.3 ? idx(CR, 1) : idx(CR, 0.6); });
    const pt = (x, y, c) => { if (on(x, y)) P(im, x, y, c); };
    for (let x = 0; x < S; x++) { for (const y of [98, 99, 124, 125]) pt(x, y, idx(CP, 2)); pt(x, 4, idx(CP, 2)); pt(x, 5, idx(CP, 2)); }       // the red bands
    for (const vx of [0, 64]) for (let y = 4; y < 100; y++) { pt(vx, y, idx(CP, 2)); pt(vx + 1, y, idx(CP, 2)); }
    for (const vx of [6, 70]) { for (let y = 10; y < 93; y++) { pt(vx, y, idx(GF, 1.6)); pt(vx + 52, y, idx(GF, 1.6)); } for (let x = vx; x <= vx + 52; x++) { pt(x, 10, idx(GF, 1.6)); pt(x, 92, idx(GF, 1.6)); } }
    for (let k = 0; k < 9; k++) { const x0 = k * 15 + 3; for (let i = 0; i < 11; i++) pt(x0 + i, 104 + Math.round(i * 1.1 + Math.sin(i * 0.7 + k) * 1.5), idx(CP, 1.6)); }   // the dado's painted marble veins
    // the dove (side-on, facing east) on a twig, a sprig in its beak; body 11 x 7
    const dx = 22, dy = 46;
    for (let i = 0; i < 18; i++) pt(dx - 2 + i, dy + 9 + Math.round(Math.sin(i * 0.4)), idx(OC, 1));
    glyph(im, dx, dy, ['......ab..', '.....abbcd', 'aa..abbbb.', 'eabbbbbbb.', '.eeabbbbe.', '..eeeee...', '...f..f...'], { a: idx(LM, 1.4), b: idx(LM, 1.8), c: DP[1], d: idx(OC, 2), e: idx(LM, 0.6), f: idx(OC, 1) });
    for (const [i, j] of [[10, 1], [11, 1], [12, 0], [12, 2], [13, 1]]) pt(dx + i, dy + j, idx(GF, 2));
    for (const [i, j] of [[4, 2], [5, 3], [6, 3]]) pt(dx + i, dy + j, idx(LM, 1));                                                          // the wing's edge
    for (const px0 of [8, 72]) for (let x = px0; x < px0 + 50; x++) { const u = ((x - px0) % 25) / 25, y = 13 + Math.round(Math.sin(u * Math.PI) * 4); pt(x, y, idx(GF, 1.6)); if ((x - px0) % 5 === 2) { pt(x, y + 1, idx(GF, 2.2)); pt(x + 1, y + 1, idx(GF, 1.4)); } if ((x - px0) % 25 === 12) { pt(x, y + 2, idx(CP, 2)); pt(x, y + 3, idx(CP, 2)); } }   // painted festoons
    // the vine scroll: a stem rising up the panel's middle, spiral tendrils either side, leaves, dull grapes
    const vx0 = 96; for (let y = 16; y < 90; y++) { const x = vx0 + Math.round(Math.sin(y * 0.11) * 3); pt(x, y, idx(OC, 1)); pt(x + 1, y, idx(OC, 1.6)); }
    for (let k = 0; k < 5; k++) { const y0 = 22 + k * 14, sx = k % 2 ? -1 : 1, x0 = vx0 + Math.round(Math.sin(y0 * 0.11) * 3) + (sx > 0 ? 2 : -1);
      for (let a = 0; a < 15; a++) { const r = 7 - a * 0.42, t = a * 0.6; pt(x0 + sx * Math.round(4 + Math.cos(t) * r * 0.9 - 4), y0 + Math.round(-Math.sin(t) * r * 0.8), idx(GF, 1.6)); }
      glyph(im, x0 + sx * 6 - 1, y0 + 2, ['.aa.', 'abba', '.ab.'], { a: idx(GF, 1.4), b: idx(GF, 2.2) });
      if (k % 2 === 0) glyph(im, x0 - sx * 8 - 1, y0 + 3, ['ab.', 'aab', '.a.'], { a: idx(CPP, 1.4), b: idx(CPP, 2.2) }); }
    for (const [x, y, l] of [[40, 30, 14], [100, 50, 10], [16, 80, 9]]) crack(im, x, y, l, x + y, { d: -1 });
    return roll(shade(im, (x, y) => (on(x, y) ? -1 : 0)), 32);
  } },

  // 8. lamp niches: small round-headed niches cut in the tufa in staggered rows (7 wide, 10 tall), the soot of years licking up out of
  // each in a widening stain that lets the rock show through; a clay lamp left on some sills (unlit), a shard of one; each sill worn pale
  { k: 'os_lamp_niches', title: 'Lamp niches: soot-stained round-headed niches in staggered rows', kind: 'wall', paint() {
    const S = 128, im = mkI(S); pickWall(im, 3.1, 91, [12, 17, 13, 15, 12, 18, 14, 13, 14]);
    const ns = [[10, 34, 1], [44, 28, 0], [80, 36, 2], [112, 26, 0], [26, 76, 0], [62, 80, 1], [96, 70, 3], [8, 118, 0], [44, 114, 2], [78, 122, 0], [116, 108, 1]];
    for (const [x, y] of ns) { const Fs = field(x * 7 + y, S, 3, 6, 4), h = 20 + (x % 6);                                                // the soot fan: widening up, two steps low, one high
      for (let j = 0; j < h; j++) { const f = j / h, hw = 3.5 + f * (6 + (y % 3)); for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { const e = Math.abs(i + 0.5 - 0.5) / hw + Fs(x + i, y - j) * 0.25; if (e > 1) continue; lift(im, x + 3 + i, y - 10 - j, f < 0.45 && e < 0.75 ? -2 : -1); } } }
    for (const [x, y, lamp] of ns) { const w = 7, h = 10;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (j < 3 && Math.hypot(i + 0.5 - 3.5, j + 0.5 - 3.5) > 3.6) continue; P(im, x + i, y - h + j, idx(DP, j < 4 ? 0 : i < 2 ? 2 : 1)); }
      for (let j = 4; j < h; j++) { P(im, x, y - h + j, idx(TF, 2.4)); }                                                                 // the west reveal, in the niche's own light
      for (let j = 2; j < h; j++) { lift(im, x - 1, y - h + j, 1); lift(im, x + w, y - h + j, -1); }
      for (let i = -1; i <= w; i++) { P(im, x + i, y, idx(TF, 4.6)); P(im, x + i, y + 1, idx(TF, 2)); }
      if (lamp === 1) clayLamp(im, x, y - 4, 2.2);
      if (lamp === 2) glyph(im, x + 1, y - 2, ['aab.', 'bbbc'], { a: idx(BT, 3), b: idx(BT, 2), c: idx(BT, 1) });
      if (lamp === 3) clayLamp(im, x, y - 4, 1.6); }
    return shade(im, -1);
  } },

  // 9. pilgrim plaster: tufa patched with old lime plaster, the plaster scratched by pilgrims with a point: crosses of several kinds,
  // a palm branch, an anchor, a little bell (the castle's device), lines of names worn past reading. Scratches are dark with a lit lip.
  { k: 'os_pilgrim_plaster', title: 'Pilgrim plaster: crosses, palms, a bell and illegible names scratched in plaster', kind: 'wall', paint() {
    const S = 128, im = mkI(S); pickWall(im, 2.9, 101, [15, 12, 17, 14, 16, 13, 19, 22]);
    const F = field(102, S, 4, 3, 3), patches = [[30, 30, 28, 22, 1], [94, 50, 26, 30, 2], [40, 98, 30, 20, 3], [110, 116, 16, 10, 4]], on = new Set(), key = (x, y) => (((x % S) + S) % S) + ',' + (((y % S) + S) % S);
    for (const [cx, cy, rx, ry, sd] of patches) blot(im, cx, cy, rx, ry, sd, (x, y) => on.add(key(x, y)), 0.14);
    const m = (x, y) => on.has(key(x, y));
    plasterOn(im, m, (x, y) => (F(x, y) > 0.45 ? idx(CR, 1) : idx(CR, 0)));
    const sc = idx(HL, 1), lip = idx(CR, 1.6), s = (pts) => { for (let k = 0; k + 1 < pts.length; k++) line(im, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], (x, y) => { if (m(x, y)) { P(im, x, y, sc); if (m(x, y + 1) && G(im, x, y + 1) !== sc) P(im, x, y + 1, lip); } }); };
    const cross = (x, y, h, kind) => { s([[x, y], [x, y + h]]); if (kind === 'tau') s([[x - 3, y], [x + 3, y]]); else s([[x - 3, y + 2], [x + 3, y + 2]]); if (kind === 'steps') { s([[x - 3, y + h], [x + 3, y + h]]); s([[x - 5, y + h + 2], [x + 5, y + h + 2]]); } };
    cross(14, 18, 8); cross(46, 22, 7, 'tau'); cross(80, 40, 10, 'steps'); cross(110, 60, 7); cross(30, 92, 9); cross(58, 100, 6, 'tau');
    s([[96, 64], [96, 74]]); for (let k = 0; k < 4; k++) { s([[96, 65 + k * 2], [93, 63 + k * 2]]); s([[96, 65 + k * 2], [99, 63 + k * 2]]); }                       // a palm branch
    s([[24, 102], [24, 110]]); s([[21, 104], [27, 104]]); s([[19, 108], [21, 111], [27, 111], [29, 108]]);                                                                // an anchor
    s([[100, 92], [100, 90], [102, 89], [104, 90], [104, 92], [105, 95], [99, 95], [100, 92]]); s([[102, 96], [102, 97]]);                                        // a little bell
    for (const [x, y, w, n, sd] of [[12, 30, 30, 2, 1], [80, 26, 24, 2, 2], [84, 78, 30, 2, 3], [36, 88, 24, 1, 4], [36, 112, 30, 1, 5]]) marks(im, x, y, w, n, sc, lip, sd, { lh: 5, worn: 0.3 });
    for (const [x, y] of [[44, 34], [70, 58], [116, 102]]) { s([[x, y], [x + 3, y - 1]]); }                                                                       // stray scores
    return shade(im, (x, y) => (m(x, y) ? -1 : 0));
  } },

  // 10. stone ossuaries stacked as a wall: lidded limestone bone-boxes in rows of 16 (two courses), 22..34 long, a dark gap round
  // each; the lid (gabled with ear-like akroteria, vaulted, or a flat slab) overhangs its chest by a pixel and throws a shadow line;
  // the fronts plain, framed with a chip-carved zigzag, carved with a compass-drawn six-petal rosette or two, or a tabula of worn marks;
  // one lid pushed askew on its bones, a front cracked through
  { k: 'os_stone_ossuaries', title: 'Stone ossuaries stacked as a wall: lidded bone-boxes with rosettes and marks', kind: 'wall', paint() {
    const S = 128, im = mkI(S, HL, 0.6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (hash(x >> 2, y >> 1, 111) < 0.3) P(im, x, y, idx(EA, 1));
    const rosette = (cx, cy, R, b) => glyph(im, cx - 3, cy - 3, ['..ddd..', '.dl.ld.', 'd..l..d', 'dllmlld', 'd..l..d', '.dl.ld.', '..ddd..'], { d: idx(R, b - 1.2), l: idx(R, b + 1.1), m: idx(R, b - 1.2) });
    for (let r = 0; r < 8; r++) { const y = r * 16; let x = Math.floor(hash(r, 1, 112) * 14), k = 0; const xe = x + S;
      while (x < xe - 14) { const q = hash(k, r, 113), w = Math.min(22 + Math.floor(q * 13), xe - x - 1); if (w < 16) break;
        const lid = ['flat', 'gable', 'vault'][Math.floor(hash(k, r, 114) * 3)], front = Math.floor(hash(k, r, 115) * 4), b = 0.8 + hash(k, r, 116) * 0.5, R = hash(k, r, 117) < 0.15 ? CR : LM, sd = r * 31 + k;
        const ly = y + 2, by = y + 6, bh = 9, ask = hash(k, r, 118) < 0.08 ? 4 : 0;
        for (let j = 0; j < bh; j++) for (let i = 1; i < w - 1; i++) { let t = b + (i === w - 2 ? 0.6 : i === 1 ? -0.6 : 0) + (j === bh - 1 ? -0.7 : 0); if (hash((x + i) >> 2, (by + j) >> 1, sd) < 0.12) t -= 0.5; P(im, x + i, by + j, idx(R, t)); tagSet(im, x + i, by + j, 1); }
        if (front === 1) for (let i = 3; i < w - 3; i++) { P(im, x + i, by + 1 + (i % 2), idx(R, b - 1)); P(im, x + i, by + bh - 2 - (i % 2), idx(R, b - 1)); }
        if (front === 1 || front === 2) rosette(x + Math.floor(w / 2), by + 4, R, b);
        if (front === 3) { for (let j = 2; j < 7; j++) for (let i = 4; i < w - 4; i++) P(im, x + i, by + j, idx(R, b - (j === 2 || i === 4 ? 0.7 : j === 6 || i === w - 5 ? -0.5 : 0.2))); marks(im, x + 6, by + 3, w - 12, 1, idx(R, b - 1.5), undefined, sd, { worn: 0.2 }); }
        if (hash(k, r, 119) < 0.12) crack(im, x + 4 + Math.floor(q * (w - 8)), by, bh, sd, { d: -2 });
        const lx = x + ask;
        if (ask) { rect(im, x + 1, ly + 1, 5, 4, idx(DP, 0)); boneEnd(im, x + 1, ly + 1, 5, 4, 'ball', BB, 2.2, sd, { crown: false }); }
        for (let i = 0; i < w; i++) P(im, lx + i, ly + 4, idx(HL, 1));                                                                      // the lid's shadow on the chest
        if (lid === 'flat') for (let j = 1; j < 4; j++) for (let i = 0; i < w; i++) P(im, lx + i, ly + j, idx(R, b + (j === 1 ? 1.2 : j === 3 ? -0.8 : 0.2) + (i === w - 1 ? 0.5 : 0)));
        else if (lid === 'gable') { for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) { const top = Math.round(Math.max(0, 2 - Math.min(i, w - 1 - i) * 0.25)) + (i < 2 || i > w - 3 ? 0 : 0); if (j < top && !(i < 2 || i > w - 3)) continue;
            P(im, lx + i, ly + j, idx(R, b + (j === top || ((i < 2 || i > w - 3) && j === 0) ? (i >= w / 2 ? 1.4 : 0.8) : j === 3 ? -0.8 : 0))); } }
        else for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w * 2 - 1, top = Math.round(u * u * 2); if (j < top) continue; P(im, lx + i, ly + j, idx(R, b + (j === top ? (u > -0.2 ? 1.4 : 0.6) : j === 3 ? -0.8 : 0))); }
        for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) if (G(im, lx + i, ly + j) !== idx(HL, 0.6)) tagSet(im, lx + i, ly + j, 1);
        x += w + 1 + (hash(k, r, 120) < 0.3 ? 1 : 0); k++; } }
    gapShade(im);
    return shade(im, -1);
  } },

  // 11. a fall: the gallery came down and the blocks lie where they dropped: cut blocks of tufa (one face pick-dressed, the soft
  // bedding lenses tilted with each block, a broken face rough) jammed at all angles, the big ones touching, rubble and dust run into
  // the gaps, a black void where two blocks bridge
  { k: 'os_spoil_fall', title: 'A fall of tufa blocks jammed at all angles, rubble and dust in the gaps', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DT, 1.2), r = rng(121);
    const F = field(122, S, 4, 4, 4); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, F(x, y) > 0.3 ? 2 : F(x, y) < -0.4 ? 0.6 : 1.4));
    for (let k = 0; k < 220; k++) { const x = Math.floor(r() * S), y = Math.floor(r() * S), w = 2 + Math.floor(r() * 3), h = 2 + Math.floor(r() * 2), R = r() < 0.6 ? TF : TG, b = R === TF ? 2.4 : 1.6;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, idx(R, b + (j === 0 ? 1 : 0) + (i === w - 1 ? 0.5 : 0) - (j === h - 1 ? 1 : 0))); lift(im, x, y + h, -1); }
    const blocks = [[18, 16, 36, 22, 0.3], [64, 12, 30, 20, -0.15], [108, 20, 34, 24, 0.12], [38, 50, 28, 18, -0.45], [88, 58, 38, 24, 0.22], [12, 86, 30, 22, -0.12], [56, 92, 26, 16, 0.55], [104, 100, 32, 20, -0.3], [36, 120, 30, 16, 0.05], [72, 124, 18, 12, -0.6], [62, 38, 16, 11, 0.7], [120, 60, 14, 12, -0.4], [80, 92, 14, 10, 0.2], [2, 50, 16, 12, 0.5], [44, 80, 14, 9, -0.2], [118, 84, 12, 9, 0.4]];
    blocks.forEach(([cx, cy, w, h, a], q) => { const ca = Math.cos(a), sa = Math.sin(a), corner = (u, v) => [cx + u * ca - v * sa, cy + u * sa + v * ca], c1 = 2 + (q % 3) * 2, c2 = 3 + ((q + 1) % 3) * 2;
      const pts = [corner(-w / 2 + c1, -h / 2), corner(w / 2 - 1, -h / 2), corner(w / 2, -h / 2 + 2), corner(w / 2, h / 2 - c2), corner(w / 2 - c2 - 2, h / 2), corner(-w / 2, h / 2), corner(-w / 2, -h / 2 + c1)];
      poly(im, pts.map(([x, y]) => [x + 2, y + 2]), (x, y) => P(im, x, y, idx(DT, 0.3)));
      const R = q % 3 === 1 ? TG : TF, b = R === TF ? 3.1 : 2.2, Fb = field(130 + q, S, 3, 3, 3);
      poly(im, pts, (x, y, e) => { const u = (x + 0.5 - cx) * ca + (y + 0.5 - cy) * sa, v = -(x + 0.5 - cx) * sa + (y + 0.5 - cy) * ca;
        let t = b + (Fb(Math.round(u * 0.6), Math.round(v * 2.4)) > 0.38 ? 1 : Fb(Math.round(u * 0.6), Math.round(v * 2.4)) < -0.42 ? -1 : 0);
        if (e.up) t += 1.6; else if (e.rt) t += 1; else if (e.dn || e.lf) t -= 1;
        P(im, x, y, idx(R, t)); });
      for (let m = 0; m < Math.floor(w / 7); m++) { const u = -w / 2 + 4 + m * 6 + (m % 2), v = -h / 2 + 3 + (m % 3), [x, y] = corner(u, v); lift(im, x, y, -2); lift(im, x + 1, y + 1, -2); lift(im, x + 1, y + 2, -1); lift(im, x, y + 2, 1); }
      pores(im, Math.round(cx - w / 3), Math.round(cy - h / 3), Math.round(w * 0.6), Math.round(h * 0.6), 140 + q, 8); });
    for (const [x, y, w, h] of [[48, 33, 5, 3], [94, 82, 6, 3], [120, 2, 4, 3]]) rect(im, x, y, w, h, idx(DP, 0));
    return shade(im, -1);
  } },
];
