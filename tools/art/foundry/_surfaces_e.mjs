// The Foundry's surfaces, part E: the six ceilings (roster in _surfaces_a.mjs). The game shows the bottom 32 rows: each ends in a
// real underside (a beam's foot, a hood's iron-bound lip), dark, so no ceiling outshines Straker. Row 0 takes the bottom row's colours
// so a deep run meets itself (as the other areas' ceilings do).
import { H, GZ, FD, SV, TT, RT, Cv, FB, FR, JT, SB, SB2, SO, IR, OK, OKG, MN, RS, RP, E, Z, hash, rng, field, fit, courses, layBricks, bolt, plate, grain, despeckle } from './_surfaces_kit.mjs';
import { member } from './_surfaces_c.mjs';

const HB = [E.bronze[0], E.hall[0], E.hall[1], E.hall[2]];   // tarred boards
const HD = [E.bronze[0], H.leather[0], Z.boot[0], Z.boot[1], Z.boot[2], Z.boot[3]];   // soot-brown firebrick of the hood
const RU = [E.bronze[0], E.bark[1], E.bark[2], E.hall[2], H.buzz[0], E.hall[3]];   // sooted gritstone rubble of the wall head
const GLS = [E.deep[0], E.marble[0], E.marble[1], E.stone[3], E.stone[4]];   // dirty glass at night
const rebaseUp = (im) => { for (let x = 0; x < im.w; x++) im.d[x] = im.d[(im.h - 1) * im.w + x]; return im; };
const fin = (cv) => rebaseUp(despeckle(cv).img());
// a beam along x, rows y0..y0+h-1, R at b: the top arris lit, the foot dark, grain and checks along it; scarf: x of splayed scarf joints
function beamX(cv, y0, h, R, b, seed, o = {}) {
  const tag = o.tag ?? 10;
  for (let x = 0; x < cv.w; x++) for (let j = 0; j < h; j++) cv.set(x, y0 + j, R, b + (j === 0 ? 1.2 : j === 1 ? 0.4 : j === h - 1 ? -1.2 : j === h - 2 ? -0.5 : 0), tag);
  grain(cv, 0, y0 + 2, cv.w, h - 4, 'h', R, seed, { d: -0.7, knots: o.knots ?? 2, checks: o.checks ?? 2, pitch: o.pitch ?? 3 });
  for (const sx of o.scarf ?? []) for (let j = 1; j < h - 1; j++) { const xx = sx + Math.round((j - h / 2) * 0.7); cv.set(xx, y0 + j, R, b - 1.6, tag); cv.add(xx + 1, y0 + j, 0.5); }
}
// random rubble on the torus: stones of their own sizes and shapes (cells round jittered points), mortar between, each stone lit on
// its upper-east rim and dark on its lower-west, rows y0..y1
function rubble(cv, y0, y1, R, b, seed, MR = R) {
  const r = rng(seed), W = cv.w, H0 = y1 - y0, pts = [];
  for (let gy = 0; gy < H0; gy += 9) for (let gx = 0; gx < W; gx += 13) pts.push([gx + r() * 11, gy + r() * 7, 0.8 + r() * 0.5, b + (r() - 0.5) * 0.8]);
  const near = (x, y) => { let a = 1e9, a2 = 1e9, k = -1; pts.forEach(([px, py, sc], i) => { const dx = Math.min(Math.abs(x - px), W - Math.abs(x - px)), dy = Math.abs(y - py), d = Math.hypot(dx, dy * 1.3) / sc; if (d < a) { a2 = a; a = d; k = i; } else if (d < a2) a2 = d; }); return [k, a2 - a]; };
  for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const [k, g] = near(x + 0.5, y - y0 + 0.5); if (g < 1.1) { cv.set(x, y, MR, 1, 1); continue; }
    const [k2, g2] = near(x + 1.5, y - y0 - 0.5), [k3, g3] = near(x - 0.5, y - y0 + 1.5); let t = pts[k][3]; if (k2 !== k || g2 < 1.1) t += 1; else if (k3 !== k || g3 < 1.1) t -= 0.8; cv.set(x, y, R, t, 2 + k); }
}
// boarding (sarking, a loft's boards): horizontal boards of their own heights and lengths, R at about b, butt joints and lap shadows
function boards(cv, y0, y1, R, b, seed) {
  const r = rng(seed); let y = y0;
  while (y < y1) { const h = Math.min(y1 - y, 7 + Math.floor(r() * 4)); let x = -Math.floor(r() * 30); const xe = x + cv.w;
    while (x < xe) { const w = Math.min(xe - x, 22 + Math.floor(r() * 30)), bb = b + (r() - 0.5) * 0.5;
      for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) cv.set(x + i, y + j, R, i === 0 ? bb - 1 : bb + (j === 0 ? 0.5 : j === h - 1 ? -0.8 : 0), 1);
      x += w; }
    y += h; }
}
// an iron chain in a swag between (x0, y0) and (x1, y1), sagging s: links alternate face-on (3 x 2) and edge-on (2 x 1)
function chainSwag(cv, x0, y0, x1, y1, s, b = 2.6) {
  const pts = []; for (let t = 0; t <= 1.0001; t += 0.002) pts.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + s * 4 * t * (1 - t)]);
  let acc = 0, k = 0; for (let i = 1; i < pts.length; i++) { acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc < 2.6) continue; acc = 0; k++;
    const [x, y] = pts[i].map(Math.round);
    if (k % 2) { cv.set(x - 1, y, IR, b + 0.8, 8); cv.set(x, y, IR, b + 1.2, 8); cv.set(x + 1, y, IR, b, 8); cv.set(x - 1, y + 1, IR, b - 0.8, 8); cv.set(x + 1, y + 1, IR, b - 1, 8); cv.add(x, y + 2, -0.6); }
    else { cv.set(x, y, IR, b, 8); cv.set(x + 1, y, IR, b - 0.4, 8); cv.add(x, y + 1, -0.6); } }
}
// a hook on a beam face: a square plate, an eye, the hook's bend (lit on its upper right)
function hook(cv, x, y) { cv.rect(x - 1, y - 2, 4, 3, IR, (i, j) => 2 + (j === 0 ? 1 : 0) + (i === 3 ? 0.5 : 0)); cv.set(x, y + 1, IR, 2.4); cv.set(x, y + 2, IR, 2); cv.set(x + 1, y + 3, IR, 2.8); cv.set(x + 2, y + 2, IR, 3.2); }
// a hemp rope down x from y0 to y1: two columns, the lit one east, the lay twisting every three rows
function ropeV(cv, x, y0, y1, seed = 0) { for (let y = y0; y < y1; y++) { const k = (y + seed) % 3; cv.set(x, y, RP, k === 0 ? 2 : 2.8, 9); cv.set(x + 1, y, RP, k === 1 ? 2.6 : 3.6, 9); } }

export const ITEMS = [
  // 20. the travelling crane's runway (128): a built-up oak girder of two timbers breaking joint at splayed scarfs, iron flitch plates
  // bolted through both at two unequal places, the crane's iron rail on its top on clips; over it the sooted rubble of the wall head
  { k: 'fo_ceil_crane_beams', title: 'Crane runway (128): a built-up oak girder, flitch plates, the crane rail on clips, sooted brick over', kind: 'ceiling', paint() {
    const S = 128, cv = new Cv(S), F = field(201, S, 5, 3, 3);
    rubble(cv, 0, 90, RU, 2.6, 202, SO);
    for (let x = 0; x < S; x++) { cv.add(x, 88, -1); cv.add(x, 89, -0.6); }
    // the rail: head lit, web dark, its foot on clips bolted down (uneven places)
    for (let x = 0; x < S; x++) [3.4, 2.4, 1.2, 1.2, 2.4, 1.4].forEach((t, j) => cv.set(x, 90 + j, IR, t, 3));
    for (const cx of [9, 52, 97]) { cv.rect(cx, 94, 7, 2, IR, (i, j) => 2.8 - j, 3); bolt(cv, cx + 1, 94, IR, 2.6); }
    beamX(cv, 96, 14, OK, 2.4, 207, { scarf: [50], knots: 2 });
    beamX(cv, 110, 16, OK, 2.1, 208, { scarf: [108], knots: 1, checks: 3 });
    for (let x = 0; x < S; x++) cv.set(x, 109, OK, 0.8, 10);
    // flitch plates through both timbers: unequal widths and bolt patterns, rust bled down from the lower bolts
    for (const [px, pw, bs] of [[16, 9, [[2, 4], [5, 11], [2, 19], [5, 24]]], [52, 12, [[2, 3], [8, 3], [5, 14], [2, 23], [8, 23]]]]) {
      plate(cv, px, 98, pw, 27, IR, 1.8, { hi: 1 }); for (const [bx, by] of bs) bolt(cv, px + bx, 98 + by, IR, 2.8);
      for (let j = 0; j < 4; j++) cv.set(px + bs[bs.length - 1][0], 98 + bs[bs.length - 1][1] + 2 + j, RS, 2 - j * 0.3, 11); }
    for (let x = 0; x < S; x++) { cv.set(x, 126, OK, 0.8, 10); cv.set(x, 127, SO, 0.6, 10); }
    return fin(cv);
  } },

  // 21. the smoke hood (128): the hood over the furnaces corbelled out in sooted firebrick, each course of its own height stepping out
  // over the one above it (a lit nose, the shadow of the step under it), two projecting ribs of their own widths at uneven spacing (each
  // casting its shadow west, glaze run down their faces), and the hood's lip: a bullnosed course bound with an iron band, bolted
  { k: 'fo_ceil_smoke_hood', title: 'Smoke hood (128): corbelled soot-brown courses between two ribs of their own widths, a bullnosed lip bound in iron', kind: 'ceiling', paint() {
    const S = 128, cv = new Cv(S);
    const hs = [6, 7, 5, 6, 8, 6, 5, 7, 6, 7, 5, 6, 8, 6, 5, 6, 7], ys = []; let acc = 0; for (const h of hs) { ys.push(acc); acc += h; }
    hs.forEach((h, row) => { const y0 = ys[row]; if (y0 >= 112) return; const hh = Math.min(h, 112 - y0), ls = fit(S, (k, q) => 11 + Math.floor(q * 14), 213 + row * 7, 8); let x = -Math.floor(hash(row, 1, 214) * 18);
      for (const w of ls) { const q = hash(x, row, 215), b = 3 + (q - 0.5) * 0.6 - (q < 0.08 ? 0.5 : 0);
        for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { const joint = i === 0 || j === hh - 1; cv.set(x + i, y0 + j, joint ? H.leather : HD, joint ? 0.6 : b + (j === 0 ? 1.1 : j === 1 ? 0.4 : j === hh - 2 ? -0.5 : 0) + (i === w - 1 && j < 3 ? 0.5 : 0), 10 + row); }
        x += w; }
      for (let x = 0; x < S; x++) cv.add(x, y0 + hh, -0.6); });
    for (const [rx, rw, sd, gl] of [[13, 15, 1, [[4, 18, 13], [11, 64, 8]]], [70, 11, 2, [[3, 40, 17]]]]) {
      for (let y = 0; y < 112; y++) { const c = Math.floor(y / 7), j = y % 7, split = c % 2 ? Math.floor(rw / 2) + sd : -1;
        for (let i = 0; i < rw; i++) { const joint = j === 6 || i === split; cv.set(rx + i, y, joint ? H.leather : HD, joint ? 0.6 : 3.4 + (j === 0 ? 0.8 : 0) + (i === rw - 1 ? 0.8 : i === 0 ? -0.8 : 0) + (hash(c, sd, 216) < 0.3 ? -0.5 : 0), 20 + sd); }
        for (let k = 1; k <= 3; k++) cv.add(rx - k, y, k === 1 ? -1 : -0.5); }
      for (const [gx, gy, L] of gl) for (let q = 0; q < L; q++) { const w = q < L * 0.5 ? 2 : 1; cv.set(rx + gx, gy + q, GZ, 3 - (q > L - 3 ? 1 : 0), 22); if (w > 1) cv.set(rx + gx + 1, gy + q, GZ, 4.6, 22); } }
    for (let x = 0; x < S; x++) { [2.6, 3.8, 3.4, 2.6, 2, 1.4].forEach((t, j) => cv.set(x, 112 + j, HD, t, 30)); for (let j = 118; j < 125; j++) cv.set(x, j, IR, 1.8 + (j === 118 ? 1.2 : j === 124 ? -1 : 0), 31); cv.set(x, 125, IR, 0.6, 31); cv.set(x, 126, E.deep, 0.6, 31); cv.set(x, 127, E.deep, 0.4, 31); }
    for (const bx of [9, 34, 52, 81, 107]) bolt(cv, bx, 120, IR, 2.6);
    for (const jx of [6, 47, 71, 118]) for (let j = 112; j < 118; j++) cv.set(jx, j, H.leather, 0.6, 30);
    return fin(cv);
  } },

  // 22. roof trusses (128): dark sarking boards, one truss's king post and raking braces housed into its tie beam, an iron stirrup
  // strapping the king post's foot to the tie, a scarf in the tie with a strap over it; a hoist chain looped up in a swag on two
  // hooks along the tie's face
  { k: 'fo_ceil_trusses', title: 'Roof trusses (128): king post and braces on a tie beam, an iron stirrup, a hoist chain looped up', kind: 'ceiling', paint() {
    const S = 128, cv = new Cv(S);
    boards(cv, 0, S, OK, 1.3, 221);
    const face = (b, tag) => (x, y, u, v) => cv.set(x, y, TT, b + (v < -0.7 ? 0.8 : v > 0.7 ? -0.9 : 0) + (Math.sin(v * 8 + u * 30) > 0.9 ? -0.6 : 0), tag);
    member(cv, 44, 106, -4, -10, 9, face(1.8, 20));
    member(cv, 58, 106, 112, -8, 9, face(1.8, 21));
    for (let x = 45; x < 57; x++) for (let y = 0; y < 106; y++) cv.set(x, y, TT, 2.2 + (x === 56 ? 0.7 : x === 45 ? -0.9 : 0), 22);
    grain(cv, 46, 0, 10, 106, 'v', TT, 223, { d: -0.7, knots: 1, checks: 2, pitch: 3 });
    beamX(cv, 104, 22, TT, 2.3, 224, { scarf: [96], knots: 2, checks: 2 });
    for (let x = 0; x < S; x++) { cv.set(x, 126, TT, 0.8, 10); cv.set(x, 127, SO, 0.6, 10); }
    // the stirrup: a flat strap down the king post and round under the tie, bolted through both
    plate(cv, 47, 84, 8, 42, IR, 1.8, { hi: 1, tag: 30 }); for (const by of [88, 96, 110, 118]) bolt(cv, 49 + (by % 16 === 0 ? 2 : 0), by, IR, 2.6);
    plate(cv, 91, 105, 12, 20, IR, 1.6, { hi: 1, tag: 31 }); bolt(cv, 93, 108, IR, 2.4); bolt(cv, 99, 119, IR, 2.4);
    hook(cv, 66, 108); hook(cv, 120, 107); chainSwag(cv, 67, 111, 122, 110, 11);
    return fin(cv);
  } },

  // 23. the vent lantern (128): the louvred lantern on the ridge from below: dark sarking above, the lantern's head beam, its sides
  // glazed in iron frames of their own widths (dirty glass, dim and cool, sooted toward the top; a pane or two broken out to the night,
  // one boarded), an iron sill, and the oak curb it stands on
  { k: 'fo_ceil_vent_lantern', title: 'Vent lantern (128): dirty panes in iron frames on an oak curb, broken and boarded panes', kind: 'ceiling', paint() {
    const S = 128, cv = new Cv(S), F = field(231, S, 4, 3, 3);
    boards(cv, 0, 30, HB, 1.3, 232);
    beamX(cv, 30, 8, OKG, 1.6, 233, { knots: 1, checks: 1 });
    const xs = fit(S, (k, q) => 13 + Math.floor(q * 9), 234, 10), ts = [38, 60, 82, 104];
    let x = 0; xs.forEach((w, k) => { for (let t = 0; t < 3; t++) { const y0 = ts[t] + 2, h = ts[t + 1] - y0, q = hash(k, t, 235), broken = q < 0.07, boarded = q > 0.94;
        for (let i = 2; i < w; i++) for (let j = 0; j < h; j++) { const X = x + i, Y = y0 + j;
          if (boarded) { cv.set(X, Y, OKG, 2.4 + (j % 6 === 0 ? 0.6 : j % 6 === 5 ? -0.8 : 0), 40); continue; }
          if (broken && !(i + j < 6 || (w - i) + (h - j) < 7)) { cv.set(X, Y, SO, 0, 41); continue; }
          cv.set(X, Y, GLS, 2 + F(X, Y) * 0.35 - (j < 5 ? 0.8 : 0) + (q > 0.7 ? 0.4 : 0), 42); } }
      for (let y = 38; y < 106; y++) { cv.set(x, y, IR, 1.6, 43); cv.set(x + 1, y, IR, 2.6, 43); }
      x += w; });
    for (const t of ts) for (let xx = 0; xx < S; xx++) { cv.set(xx, t, IR, 2.8, 43); cv.set(xx, t + 1, IR, 1.4, 43); }
    for (let xx = 0; xx < S; xx++) { cv.set(xx, 106, IR, 3, 44); cv.set(xx, 107, IR, 1.8, 44); cv.set(xx, 108, IR, 1, 44); }
    beamX(cv, 109, 17, OKG, 2.2, 236, { scarf: [71], knots: 2 });
    for (const [px, pw] of [[22, 6], [96, 7]]) { plate(cv, px, 110, pw, 15, IR, 1.6, { hi: 1, tag: 45 }); bolt(cv, px + 2, 113, IR, 2.4); bolt(cv, px + 2, 120, IR, 2.4); }
    for (let xx = 0; xx < S; xx++) { cv.set(xx, 126, OKG, 0.8, 10); cv.set(xx, 127, SO, 0.6, 10); }
    return fin(cv);
  } },

  // 24. the pattern loft (128): the loft's boards over, its joists end-on at their own pitch (each its own depth), iron hangers down from
  // them carrying two battens, and on the battens what a founder stores flat: strickle boards (a bell's profile cut along the edge, each
  // its own) and wooden bell patterns stood mouth-down, their crowns up among the joists; the binder beam under it all
  { k: 'fo_ceil_pattern_loft', title: 'Pattern loft (128): joists at their own pitch, the boards, strickles and bell patterns stored on battens, a binder under', kind: 'ceiling', paint() {
    const S = 128, cv = new Cv(S), r = rng(241);
    const LB = [E.bronze[0], H.glove[0], H.glove[1], H.glove[2], H.glove[3]];
    // the loft's boards seen from under: long deal boards, narrow, butted at their own places
    let by = 0; const rb = rng(242); while (by < 64) { const h = Math.min(64 - by, 5 + Math.floor(rb() * 3)); let x = -Math.floor(rb() * 60); const xe = x + S;
      while (x < xe) { const L = Math.min(xe - x, 60 + Math.floor(rb() * 90)), b = 2 + (rb() - 0.5) * 0.6; for (let i = 0; i < L; i++) for (let j = 0; j < h; j++) cv.set(x + i, by + j, LB, i === 0 ? 1 : b + (j === 0 ? 0.6 : j === h - 1 ? -0.9 : 0), 1); x += L; }
      by += h; }
    for (let x = 0; x < S; x++) for (let y = 64; y < 112; y++) cv.set(x, y, SO, y < 70 ? 1 : 2, 1);
    // the joists end-on, hanging from the boards: their own places and depths, lit upper-east, their shadow west
    for (const [jx, jw, jd] of [[4, 9, 22], [37, 8, 26], [61, 10, 20], [99, 9, 24]]) { for (let y = 64; y < 64 + jd; y++) { for (let i = 0; i < jw; i++) cv.set(jx + i, y, OK, 2.6 + (i === jw - 1 ? 0.9 : i === 0 ? -0.8 : 0) + (y === 64 + jd - 1 ? -1 : 0), 10); cv.add(jx - 1, y, -0.6); }
      cv.add(jx + 3, 70, -1); cv.add(jx + 3, 71, -1); }
    for (let x = 0; x < S; x++) cv.add(x, 64, -0.8);
    // hangers down from two joists carrying the battens
    for (const hx of [8, 66, 103]) { for (let y = 84; y < 108; y++) { cv.set(hx, y, IR, 1.6, 12); cv.set(hx + 1, y, IR, 2.6, 12); } }
    for (let x = 0; x < S; x++) { cv.set(x, 106, OK, 3, 13); cv.set(x, 107, OK, 2, 13); cv.set(x, 108, OK, 1.2, 13); cv.add(x, 109, -0.6); }
    // the stored things on the battens
    const prof = (u) => 0.42 + 0.1 * Math.sin(u * 3.1) - 0.08 * u + 0.56 * Math.pow(Math.max(0, u - 0.55) / 0.45, 2);
    for (const [sx, L, hm, flip] of [[13, 34, 15, false], [72, 26, 12, true]]) for (let i = 0; i < L; i++) { const u = flip ? 1 - i / (L - 1) : i / (L - 1), h = Math.max(4, Math.round(hm * prof(u)));
      for (let j = 0; j < h; j++) cv.set(sx + i, 105 - j, RT, 2.8 + (j === h - 1 ? 1.2 : j === 0 ? -0.8 : 0) + (i === L - 1 ? 0.6 : 0), 14); }
    const bell = (cx, hw, h, R, b) => { for (let j = 0; j < h; j++) { const u = j / (h - 1), w = Math.round(hw * (0.5 + 0.1 * u + 0.4 * u ** 4)) + (j === h - 1 ? 1 : 0);
        for (let x = cx - w; x < cx + w; x++) { const e = (x + 0.5 - cx) / w; cv.set(x, 106 - h + j, R, b + (e > 0.55 ? 1 : e < -0.6 ? -1 : 0) + (j === 0 ? 0.6 : 0) + (j === h - 2 || j === Math.round(h * 0.42) ? -0.8 : 0), 15); } }
      cv.rect(cx - 2, 106 - h - 3, 4, 3, R, (i, j) => b + (j === 0 ? 1 : 0) - (i === 0 ? 0.8 : 0), 15); };
    bell(56, 7, 15, OK, 2.6); bell(112, 9, 19, Z.rag, 2.6);
    for (let x = 0; x < S; x++) cv.add(x, 110, -0.6);
    beamX(cv, 111, 15, RT, 2.2, 243, { scarf: [80], knots: 1, checks: 2 });
    for (let x = 0; x < S; x++) { cv.set(x, 126, RT, 0.8, 10); cv.set(x, 127, SO, 0.6, 10); }
    return fin(cv);
  } },

  // 25. the bell frame from below (128): the bell chamber's floor beam with iron rope bushes, the bell ropes coming down through them,
  // their woollen sallies, each rope's tail caught up in a loop and hitched to itself out of the way; a brace housed into both beams
  // behind; the frame's lower tie beam under them all
  { k: 'fo_ceil_bellframe', title: 'Bell frame (256 x 128): three ropes of their own lengths through iron bushes, sallies, a tail looped up, braced beams', kind: 'ceiling', paint() {
    const W = 256, S = 128, cv = new Cv(W, S), F = field(251, W, 4, 3, 3, S), BO = [E.bronze[0], E.bark[1], Z.dirt[1], H.buzz[0], Z.dirt[3], Z.dirt[4]];
    cv.each((x, y) => cv.set(x, y, SV, 1 + F(x, y) * 0.3, 1));
    boards(cv, 0, 18, HB, 1.3, 252);
    member(cv, 150, 106, 198, 30, 10, (x, y, u, v) => cv.set(x, y, BO, 2.2 + (v < -0.7 ? 0.8 : v > 0.7 ? -0.8 : 0), 20));
    beamX(cv, 18, 14, BO, 3, 253, { knots: 3, checks: 3 });
    beamX(cv, 106, 20, BO, 3, 254, { scarf: [76, 203], knots: 3, checks: 3 });
    for (let x = 0; x < W; x++) { cv.set(x, 126, BO, 1, 10); cv.set(x, 127, SO, 0.6, 10); }
    plate(cv, 222, 108, 7, 16, IR, 1.6, { hi: 1, tag: 31 }); bolt(cv, 224, 111, IR, 2.4); bolt(cv, 224, 119, IR, 2.4);
    // the ropes: [x, how far down, the loop (its hitch row) or none, the sally's top row or none]
    for (const [rx, down, hitch, s0, seed] of [[38, 99, 62, 40, 0], [119, 58, -1, -1, 1], [199, 84, -1, 52, 2]]) {
      cv.rect(rx - 2, 27, 6, 4, IR, (i, j) => 2 + (j === 0 ? 1 : 0) + (i === 5 ? 0.5 : 0) - (i === 0 ? 0.6 : 0), 12); cv.set(rx, 30, SO, 0, 12); cv.set(rx + 1, 30, SO, 0, 12);
      ropeV(cv, rx, 31, down, seed);
      if (hitch > 0) { ropeV(cv, rx + 6, hitch, down, seed + 1);
        for (let i = 0; i < 8; i++) { const a = Math.PI * (i / 7), xx = rx + 3 + Math.round(-Math.cos(a) * 3), yy = down + Math.round(Math.sin(a) * 3); cv.set(xx, yy, RP, 2.6 + (i > 3 ? 0.6 : 0), 9); cv.set(xx + (i < 4 ? 1 : 0), yy, RP, 2.2, 9); }
        for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) cv.set(rx - 1 + i, hitch - 2 + j, RP, 2.4 + ((i + j) % 3 === 0 ? 1 : 0) - (j === 4 ? 0.8 : 0), 9); }
      else { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (!(j === 3 && (i === 0 || i === 3))) cv.set(rx - 1 + i, down + j, RP, 2.4 + (i === 3 ? 0.8 : i === 0 ? -0.6 : 0) - (j === 3 ? 0.6 : 0), 9); }
      if (s0 > 0) for (let j = 0; j < 12; j++) { const c = [E.firestone, Z.gambeson, E.deep][Math.floor((j + seed) / 2) % 3], t = c === E.deep ? 3 : 2; cv.set(rx - 1, s0 + j, c, t - 0.6, 15); cv.set(rx, s0 + j, c, t, 15); cv.set(rx + 1, s0 + j, c, t + 0.6, 15); cv.set(rx + 2, s0 + j, c, t - 0.2, 15); }
    }
    return fin(cv);
  } },
];
