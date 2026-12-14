// Cinder surfaces, part A: the walls of fired and cast things.
//  ci_clinker_signature (128) | ci_clinker_english (128) | ci_slag_blocks (128) | ci_charred_planks (128) | ci_ribbed_plate (128) | ci_sheet_iron (128) | ci_arch_springers (128) | ci_chimney_breast (128)
import { P, idx, hash, lift, cloud, mkI, brickWall, blk, blister, soot, plate, bolt, rust, chip, charBoard, rect, fit, DP, EA, BK, IR, HL, AS, CH, OB, EB, WD } from './_surfaces_kit.mjs';

export const PART_A = [
  // 1. the signature wall: soot-black clinker in even 8 px courses, ash-grey mortar, a few blistered faces and soot streaks
  { k: 'ci_clinker_signature', title: 'Soot-black clinker brick with vitrified blisters', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 2);
    brickWall(im, { R: EA, tones: [1.2, 1.9, 2.6], MR: AS, m: 1.6, rows: 8, bw: [15, 16, 14, 16, 15, 17], seed: 3, blister: 0.12 });
    for (const [x, y] of [[22, 6], [88, 40], [50, 78], [110, 100], [6, 108]]) soot(im, x, y, 22, 4, -0.9);
    return im;
  } },
  // 2. English bond: a course of stretchers, a course of headers; the headers are the burnt ends and sit a shade darker
  { k: 'ci_clinker_english', title: 'Clinker brick in English bond, ash-grey joints', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 2);
    brickWall(im, { R: EA, tones: [1.1, 1.8, 2.5], MR: AS, m: 1.6, rows: 8, bw: (k, q, r) => (r % 2 ? [8, 8] : [16, 16])[k % 2], off: (r) => (r % 2 ? 4 : 0) + (r % 4 > 1 ? 8 : 0), seed: 9, lit: 0.9,
      shade: (x, y) => (Math.floor(y / 8) % 2 ? -0.4 : 0) });
    soot(im, 64, 20, 28, 5, -0.9); soot(im, 12, 84, 24, 4, -0.9);
    return im;
  } },
  // 3. cast slag blocks: grey-blue iron slag poured in a box, 16 x 10 to 12, each with a glazed upper face of black glass
  { k: 'ci_slag_blocks', title: 'Cast slag blocks with glazed faces', kind: 'wall', paint() {
    const S = 128, im = mkI(S, IR, 1), hs = [11, 11, 10, 10, 11, 11, 11, 11, 10, 10, 11, 11], F = cloud(5, S, 5, 3);
    let y = 0;
    hs.forEach((h, r) => { const w = fit(S, [16, 24, 16, 12, 16, 20], r * 5 + 2); let x = -Math.floor(hash(r, 1, 6) * 20);
      w.forEach((ww, n) => { const q = hash(n, r, 6), t = q < 0.34 ? 1.2 : q < 0.7 ? 1.7 : 2.2;
        blk(im, x, y, ww, h, IR, t, EA, 0.6, { lit: 0.8 });
        if (hash(n, r, 7) < 0.7 && ww > 10) { const gw = 5 + Math.floor(hash(n, r, 8) * (ww - 9)), gx = x + 3 + Math.floor(hash(n, r, 9) * Math.max(1, ww - gw - 5));
          for (let j = 0; j < 3; j++) for (let i = 0; i < gw; i++) P(im, gx + i, y + 2 + j, idx(OB, 1.6 + (j === 0 ? 1.2 : j === 2 ? -0.5 : 0) + (i > gw - 3 ? 0.5 : 0))); }
        x += ww; });
      y += h; });
    soot(im, 40, 10, 30, 4, -0.8);
    return im;
  } },
  // 4. a wall of upright boards burnt black: each board 8 wide with its char checks, the butts staggered, nail pairs at the rails
  { k: 'ci_charred_planks', title: 'Upright charred boards with split checks', kind: 'wall', paint() {
    const S = 128, im = mkI(S, BK, 2);
    for (let c = 0; c < 16; c++) { const ys = Math.floor(hash(c, 2, 4) * 5) * 16 + 8, tone = [2, 2.6, 3.1][Math.floor(hash(c, 5, 4) * 3)];
      charBoard(im, c * 8, 0, 8, S, BK, tone, { seed: c * 7 + 3, checks: 3 });
      for (let i = 0; i < 8; i++) P(im, c * 8 + i, ys, idx(BK, 0.6)); }
    for (const y of [24, 88]) for (let c = 0; c < 16; c++) { bolt(im, c * 8 + 3, y, EB, 3); }
    return im;
  } },
  // 5. ribbed cast-iron plate: plates 40 high with plain upright ribs every 16, the seams between plates dark, rust run below each seam
  { k: 'ci_ribbed_plate', title: 'Ribbed cast-iron plate wall, plain ribs', kind: 'wall', paint() {
    const S = 128, im = mkI(S, IR, 1), hs = [48, 40, 40];
    let y = 0;
    hs.forEach((h, r) => { const t = 1.8;
      for (let j = 0; j < h; j++) for (let x = 0; x < S; x++) { const xi = x % 16; let v = t;
        if (xi < 2) v = t - 1.2; else if (xi < 4) v = t + 1.4; else if (xi === 4) v = t + 0.4; else if (xi > 12) v = t - 0.6;
        if (j === 0) v = t + 1.4; else if (j === h - 1) v = 0.6; else if (j === h - 2) v = t - 1;
        P(im, x, y + j, idx(IR, v)); }
      y += h; });
    for (const [x, yy] of [[20, 44], [70, 88], [100, 6], [4, 92]]) rust(im, x, yy, 14, 3);
    return im;
  } },
  // 6. overlapping corrugated sheets: 8 px corrugations, sheets 32 wide with a one-ridge side lap, a lap every 32 rows, rust below the laps
  { k: 'ci_sheet_iron', title: 'Overlapping corrugated sheet-iron cladding', kind: 'wall', paint() {
    const S = 128, im = mkI(S, IR, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const sh = Math.floor(y / 32), lx = (x + sh * 16) % 8, sx = (x + sh * 16) % 32, jy = y % 32;
      let v = [1, 1.6, 2.4, 3][sh % 4] - 0; v = 1.7 + (sh % 2 ? 0.4 : 0);
      v += lx === 0 ? -1 : lx < 3 ? 0.3 : lx === 3 ? 1.3 : lx === 4 ? 0.8 : lx < 7 ? -0.5 : -0.9;
      if (sx < 2) v -= 1; if (sx === 2 && false) v += 0;
      if (jy === 0) v = 3.8; else if (jy === 1) v = 3; else if (jy > 29) v -= 1.4;
      P(im, x, y, idx(IR, v));
    }
    for (let sh = 0; sh < 4; sh++) for (const o of [10, 50, 90]) rust(im, (o + sh * 23) % 120, sh * 32 + 2, 12 + (sh % 3) * 3, 3);
    return im;
  } },
  // 7. the springers of heat-cracked firebrick arches: a row of blind segmental arches in a clinker wall, voussoirs of smoked firebrick, a crack through each crown
  { k: 'ci_arch_springers', title: 'Clinker wall with blind firebrick arches, heat-cracked', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 2);
    brickWall(im, { R: EA, tones: [1.2, 1.9, 2.6], MR: AS, m: 1.6, rows: 8, bw: [16, 15, 16, 17], seed: 12 });
    for (let row = 0; row < 2; row++) for (let a = 0; a < 4; a++) { const cx = a * 32 + 16 - (row ? 16 : 0) + 0.5, sy = row * 64 + 30, r0 = 10, r1 = 15;
      for (let y = row * 64 + 8; y < row * 64 + 60; y++) for (let x = a * 32 + (row ? -16 : 0) + 2; x < a * 32 + (row ? -16 : 0) + 31; x++) {
        const dx = x - cx, dy = y - sy;
        if (dy < 0) { const d = Math.hypot(dx, dy * 1.0);
          if (d > r1) continue;
          if (d >= r0) { const ang = Math.atan2(dy, dx), seg = Math.floor(((ang + Math.PI) / Math.PI) * 6), edge = Math.abs(((ang + Math.PI) / Math.PI) * 6 - Math.round(((ang + Math.PI) / Math.PI) * 6)) < 0.11;
            const t = edge ? 0.6 : 2 + (seg % 3) * 0.6 + (dx > 0 && d > r1 - 1.6 ? 0.8 : 0) - (d < r0 + 1.4 ? 0.6 : 0); P(im, x, y, idx(HL, t)); }
          else P(im, x, y, idx(EA, 0.9 + (dx > 6 ? 0.5 : 0))); }
        else { if (Math.abs(dx) <= r0) P(im, x, y, idx(EA, 0.9 + (dx > r0 - 3 ? 0.6 : 0))); else if (Math.abs(dx) <= r1 && dy < 12) P(im, x, y, idx(HL, (dy < 3 ? 2.6 : 2 + (dx > 0 ? 0.6 : 0)) - (Math.abs(dx) <= r0 + 1 ? 0.6 : 0))); }
      }
      // the crack: a stepped dark line through the crown, 1 px wide, 12 long, ending short of the springers
      let cxx = Math.round(cx) + 1; for (let k = 0; k < 7; k++) { P(im, cxx, sy - 15 + k * 2, idx(OB, 0.8)); P(im, cxx, sy - 14 + k * 2, idx(OB, 0.8)); cxx += (k % 2 ? 1 : -1); } }
    return im;
  } },
  // 8. the breast of a smelter chimney seen flat: 64 wide stack faces, banded brick dark to lit across each (the roundness is the value, never a far side), an iron hoop every 32
  { k: 'ci_chimney_breast', title: 'Banded chimney-stack brick with iron hoops', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 2), bands = [-1.8, -1, -0.2, 0.6, 1.3, 0.9];
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const cx = x % 64, band = bands[Math.min(5, Math.floor(cx / 10.7))];
      const r = Math.floor(y / 6), bw = 12, off = (r % 2) * 6 + Math.floor(hash(r, 1, 21) * 3), bx = (cx + off) % bw, jy = y % 6;
      let v = 2.1 + band + (hash(Math.floor((cx + off) / bw), r, 21) < 0.3 ? -0.5 : hash(Math.floor((cx + off) / bw), r, 22) > 0.75 ? 0.4 : 0);
      if (jy === 5 || bx === 0) P(im, x, y, idx(AS, 1 + (band > 0.3 ? 0.4 : 0))); else P(im, x, y, idx(EA, v + (jy === 0 ? 0.6 : 0)));
    }
    // iron hoops: 4 high bands with a lit top and a dark foot, a lug where each hoop is drawn tight
    for (const y of [14, 78]) { plate(im, 0, y, S, 4, 2.6, IR); for (let cx = 0; cx < 128; cx += 64) { rect(im, cx + 30 + 0, y - 1, 4, 6, (i, j) => idx(IR, 2.4 + (i === 3 ? 1.2 : i === 0 ? -0.8 : 0) + (j === 0 ? 0.8 : 0))); bolt(im, cx + 31, y + 1, IR, 4); } }
    for (const [x, y] of [[10, 18], [74, 82], [40, 50]]) soot(im, x, y, 20, 4, -0.8);
    return im;
  } },
];
