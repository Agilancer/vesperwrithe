// The Foundry's surfaces, part C: walls of timber, patterns and vents (roster in _surfaces_a.mjs).
import { LW, roll, settle, Cv, FR, JT, SO, IR, OK, OKG, MN, RS, RT, E, Z, H, hash, rng, fit, clusters, courses, layBricks, crack, bolt, plate, grain, sootUp, despeckle } from './_surfaces_kit.mjs';

// a straight member of width w along the axis (x0, y0) -> (x1, y1), rasterised at its angle (never a turned bitmap): f(x, y, u, v)
// for each pixel inside, u 0..1 along the axis, v -1..1 across it (v -1 on the member's upper side when it runs left to right)
export function member(cv, x0, y0, x1, y1, w, f) {
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  const xa = Math.floor(Math.min(x0, x1) - w), xb = Math.ceil(Math.max(x0, x1) + w), ya = Math.floor(Math.min(y0, y1) - w), yb = Math.ceil(Math.max(y0, y1) + w);
  for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) { const px = x + 0.5 - x0, py = y + 0.5 - y0, a = px * ux + py * uy, d = px * nx + py * ny; if (a < 0 || a > L || Math.abs(d) > w / 2) continue; f(x, y, a / L, (2 * d) / w); }
}
// an oak member's face: body b, the edge toward the light lit, the other dark, grain lines along it (slow wobble, broken)
function oakFace(cv, R, b, tag, up = true) { return (x, y, u, v) => { const lit = up ? v < -0.72 : v > 0.72, dark = up ? v > 0.72 : v < -0.72; let t = b + (lit ? 1 : dark ? -1 : 0);
  const g = Math.sin(v * 9.5 + Math.sin(u * 7 + v * 3) * 1.2); if (g > 0.86 && !lit) t -= 0.7; cv.set(x, y, R, t, tag); }; }
// an upright post full height at x, w wide: lit east arris, dark west, a chamfer, grain and checks; its shadow on what is west of it
function post(cv, x, w, H0, R, b, tag, seed) { for (let y = 0; y < H0; y++) { for (let i = 0; i < w; i++) cv.set(x + i, y, R, b + (i === w - 1 ? 1.2 : i === w - 2 ? 0.5 : i === 0 ? -1.2 : 0), tag); cv.add(x - 1, y, -1); cv.add(x - 2, y, -0.5); }
  grain(cv, x + 1, 0, w - 3, H0, 'v', R, seed, { d: -0.8, knots: 2, checks: 3, pitch: 3 }); }
// a beam full width at y, h deep: lit top arris, dark foot, grain; its shadow under it
function beam(cv, y, h, R, b, tag, seed) { for (let x = 0; x < cv.w; x++) { for (let j = 0; j < h; j++) cv.set(x, y + j, R, b + (j === 0 ? 1.3 : j === 1 ? 0.5 : j === h - 1 ? -1.2 : 0), tag); cv.add(x, y + h, -1); cv.add(x, y + h + 1, -0.5); }
  grain(cv, 0, y + 2, cv.w, h - 3, 'h', R, seed, { d: -0.8, knots: 3, checks: 3, pitch: 3 }); }
// a bell: half-width at depth u (0 crown .. 1 lip) as a share of the lip's half-width
const bellHalf = (u) => 0.5 + 0.1 * u + 0.4 * u * u * u * u;
const prof = (u) => 0.42 + 0.1 * Math.sin(u * 3.1) - 0.08 * u + 0.56 * Math.pow(Math.max(0, u - 0.55) / 0.45, 2);

export const ITEMS = [
  // 8. pattern racks: an oak rack of three bays (posts at their own places, shelves at each bay's own heights) on dark boarding; on the
  // shelves wooden bell patterns stood mouth-down (crown block on top, the shoulder, the waist, the flared lip on the shelf, a moulding
  // line or two, lit on the east) and strickle boards stood on edge (a broad deal board, its straight back with the spindle hole, its
  // other edge cut to a bell's half-profile), all of their own sizes; every piece throws its shadow down-left
  { k: 'fo_pattern_racks', title: 'Pattern racks: wooden bell patterns stood mouth-down and strickle boards cut to a bell half-profile', kind: 'wall', paint() {
    const S = 128, cv = new Cv(S), r = rng(71);
    const BD = [E.bronze[0], E.bark[1], E.bark[2], E.bark[2], E.bark[3], Z.rag[1]];
    const bw = fit(S, (k, q) => 9 + Math.floor(q * 6), 73, 7); let bx = 0;
    bw.forEach((w, k) => { for (let i = 0; i < w; i++) for (let y = 0; y < S; y++) cv.set(bx + i, y, BD, i === 0 ? 2 : 3.5 + (i === w - 1 ? 0.4 : 0) + (hash(k, 1, 4) < 0.3 ? -0.5 : 0), 1); grain(cv, bx + 1, 0, w - 1, S, 'v', BD, k + 5, { d: -0.6, knots: 1, checks: 1 }); bx += w; });
    const shadow = (x, y) => { if (cv.tg(x, y) === 1) cv.add(x, y, -1.2); };
    // a pattern stood mouth-down: lip half-width hw, height h, its lip on the shelf at y
    const bell = (cx, y, hw, h, R, b) => { for (let j = 0; j < h; j++) { const u = j / (h - 1), w = Math.round(hw * bellHalf(u)) + (j === h - 1 ? 1 : 0), x0 = cx - w;
        for (let x = x0; x < cx + w; x++) { const e = (x + 0.5 - cx) / w; let t = b + (e > 0.55 ? 1 : e > 0.2 ? 0.4 : e < -0.6 ? -1 : 0); if (j === 0) t += 0.6; if (j === h - 2 || j === Math.round(h * 0.42)) t -= 0.8; if (j === h - 1) t -= 0.4; cv.set(x, y - h + j, R, t, 3); }
        shadow(x0 - 1, y - h + j + 1); shadow(x0 - 2, y - h + j + 2); }
      const cw = Math.max(2, Math.round(hw * 0.32)); cv.rect(cx - cw, y - h - 3, cw * 2, 3, R, (i, j) => b + (j === 0 ? 1 : 0) + (i === cw * 2 - 1 ? 0.6 : i === 0 ? -0.8 : 0), 3); };
    // a strickle board stood on edge: w wide at its lip end, h tall; the back (west) edge straight, the east edge the bell's profile
        // a strickle board laid on its straight back: L long, its upper edge the bell's half-profile (the crown end low, the lip end high
    // and flared, or the other way round), an iron pivot plate at the crown end
    const strickle = (x, y, L, hm, flip) => { for (let i = 0; i < L; i++) { const u = flip ? 1 - i / (L - 1) : i / (L - 1), h = Math.max(4, Math.round(hm * prof(u)));
        for (let j = 0; j < h; j++) cv.set(x + i, y - 1 - j, RT, 2.6 + (j === h - 1 ? 1.2 : j === 0 ? -0.8 : 0) + (i === L - 1 ? 0.6 : i === 0 ? -0.6 : 0), 2);
        shadow(x + i - 1, y - h); shadow(x + i - 2, y - h + 1); }
      const px = flip ? x + L - 5 : x + 1; cv.rect(px, y - 4, 4, 3, IR, (i, j) => 2 + (j === 0 ? 1 : 0) + (i === 3 ? 0.6 : 0), 2); };
    const things = (x0, x1, y, room, seed) => { const q = rng(seed); let x = x0 + 2;
      while (x < x1 - 8) { const kind = q();
        if (kind < 0.5) { const hw = 7 + Math.floor(q() * 5), h = Math.min(room - 6, 16 + Math.floor(q() * 9)); if (x + hw * 2 + 1 > x1) break; bell(x + hw + 1, y, hw, h, q() < 0.5 ? OK : Z.rag, q() < 0.5 ? 2.6 : 3); x += hw * 2 + 3 + Math.floor(q() * 3); }
        else { const L = Math.min(x1 - x - 1, 22 + Math.floor(q() * 12)), hm = Math.min(room - 3, 13 + Math.floor(q() * 6)), fl = q() < 0.5; if (L < 16) break; strickle(x, y, L, hm, fl);
          if (q() < 0.5 && room > hm + 12) { const L2 = L - 4 - Math.floor(q() * 6); strickle(x + (fl ? 0 : 4), y - Math.round(hm * 0.45), L2, Math.round(hm * 0.8), !fl); }
          x += L + 2 + Math.floor(q() * 2); } } };
    const posts = [[4, 7], [58, 6], [96, 7]], bays = [[11, 58, [34, 98]], [64, 96, [56, 118]], [103, 132, [22, 80]]];
    bays.forEach(([x0, x1, ys], k) => { ys.forEach((yr, q) => { const prev = ys[(q + ys.length - 1) % ys.length], room = ((yr - prev) % S + S) % S - 6; things(x0, x1, yr, room, k * 7 + q + 3);
      for (let x = x0 - 2; x < x1 + 2; x++) { for (let j = 0; j < 4; j++) cv.set(x, yr + j, OK, 2.8 + (j === 0 ? 1.4 : j === 3 ? -1 : 0), 5); shadow(x - 1, yr + 4); shadow(x - 2, yr + 5); } }); });
    posts.forEach(([px, w], k) => { for (let y = 0; y < S; y++) { for (let i = 0; i < w; i++) cv.set(px + i, y, OK, 2.6 + (i === w - 1 ? 1 : i === 0 ? -1 : 0), 6); shadow(px - 1, y); }
      grain(cv, px + 1, 0, w - 2, S, 'v', OK, k + 40, { d: -0.7, knots: 2, checks: 2 }); });
    bays.forEach(([x0, x1, ys]) => ys.forEach((yr) => { for (const px of [x0 - 3, x1]) { cv.set(px, yr + 1, OK, 4.6); cv.set(px + 1, yr + 1, OK, 5); cv.set(px, yr + 2, OK, 2); cv.set(px + 1, yr + 2, OK, 3); } }));
    return roll(despeckle(cv).img(), 0, 3);
  } },

  // 9. the crane's bent (256 x 256): one great squared oak post, the runway beam over it, a bolster between, two knee braces mirrored
  // from the post up into the beam (one "\", one "/"), iron straps where they are housed; tarred weatherboarding behind, lapped boards
  // of their own lengths. One bent to the 256, so it never stamps.
  { k: 'fo_crane_timber', title: 'Crane bent (256 x 256): an oak post, the runway beam, mirrored knee braces, on tarred weatherboarding', kind: 'wall', paint() {
    const W = 256, S = 256, cv = new Cv(W, S), r = rng(81);
    const WB = [E.bronze[0], E.deep[0], E.firestone[1], H.leather[2], Z.boot[2]];
    // weatherboarding: each board 9..11 tall, its lower edge lapped over the one under it (a lit lip, a shadow under it)
    let y = 0; while (y < S) { const h = Math.min(S - y, 9 + Math.floor(r() * 3)); let x = -Math.floor(r() * 40); const xe = x + W;
      while (x < xe) { const L = Math.min(xe - x, 40 + Math.floor(r() * 70)), b = 2 + (r() - 0.5) * 0.5;
        for (let i = 0; i < L; i++) for (let j = 0; j < h; j++) cv.set(x + i, y + j, WB, i === 0 ? 1.6 : b + 0.8 + (j === h - 1 ? 1 : j === 0 ? -0.8 : j < 3 ? -0.3 : 0), 1);
        x += L; }
      y += h; }
    const PX = 150, PW = 20, BY = 26, BH = 22;
    const shade = (x, y) => { const t = cv.tg(x, y); if (t === 1) cv.add(x, y, -1); };
    // the knee braces first (they run behind the straps): from the post's faces up into the beam's soffit
    member(cv, PX - 2, 118, PX - 62, BY + BH - 2, 13, oakFace(cv, OK, 2.4, 20, true));
    member(cv, PX + PW + 2, 118, PX + PW + 62, BY + BH - 2, 13, oakFace(cv, OK, 2.4, 21, false));
    cv.each((x, y) => { if (cv.tg(x, y) === 1 && (cv.tg(x + 1, y - 1) === 20 || cv.tg(x + 1, y - 1) === 21 || cv.tg(x + 2, y - 2) === 20 || cv.tg(x + 2, y - 2) === 21)) cv.add(x, y, -1); });
    post(cv, PX, PW, S, OK, 2.6, 30, 9);
    beam(cv, BY, BH, OK, 2.6, 31, 11);
    // the bolster: a short timber over the post's head, under the beam, its ends cut on a splay
    for (let j = 0; j < 8; j++) { const ext = 14 - Math.round(j * 0.9); for (let x = PX - ext; x < PX + PW + ext; x++) cv.set(x, BY + BH + j, OK, 2.4 + (j === 0 ? -0.6 : j === 7 ? -1 : 0) + (x === PX + PW + ext - 1 ? 1 : x === PX - ext ? -0.8 : 0), 32); }
    for (let x = PX - 14; x < PX + PW + 14; x++) cv.add(x, BY + BH + 8, -1);
    // iron: straps over the housings, bands on the post at their own heights, bolts with washers, rust bled under them
    for (const [x, y, w] of [[PX - 12, 104, 12], [PX + PW, 104, 12]]) { cv.rect(x, y, w, 4, IR, (i, j) => 2.4 + (j === 0 ? 1.2 : j === 3 ? -1 : 0), 33); bolt(cv, x + (w >> 1) - 1, y + 1, IR, 3); }
    for (const by of [72, 168, 214]) { for (let i = -1; i <= PW; i++) for (let j = 0; j < 4; j++) cv.set(PX + i, by + j, IR, 2.4 + (j === 0 ? 1.4 : j === 3 ? -1.2 : 0) + (i === PW ? 0.6 : i === -1 ? -0.8 : 0), 34);
      for (let i = 0; i < PW; i++) cv.add(PX + i, by + 4, -0.8); bolt(cv, PX + (PW >> 1) - 1, by + 1, IR, 3); for (let j = 5; j < 9 + (by % 5); j++) cv.set(PX + (PW >> 1), by + j, RS, j > 7 ? 1 : 2); }
    for (const bx of [PX - 46, PX + 6, PX + 64]) { bolt(cv, bx, BY + 9, IR, 3, true); for (let j = 3; j < 7; j++) cv.set(bx + 1, BY + 9 + j, RS, 1.6); }
    return settle(despeckle(cv).img());
  } },

  // 10. bell-frame oak (256 x 128): the frame's side, two different bays to the 256. Bay one: a long brace from the sill up into the
  // head, housed into both. Bay two: a post at its middle and two short braces from the sill into it, mirrored. Posts at the bay ends,
  // head and sill through all; the frame's far side, darker, seen through the gaps (its braces leaning the other way); bolts with square
  // washers, a gudgeon plate on the middle post, rust bled under the iron.
  { k: 'fo_bellframe_oak', title: 'Bell-frame oak (256 x 128): two different bays, braces housed into sill, head and posts, the far frame behind', kind: 'wall', paint() {
    const W = 256, S = 128, cv = new Cv(W, S);
    const DK = [E.bronze[0], E.deep[0], E.bark[1], E.wood[1], E.bark[2], E.wood[2]];
    // behind both frames the chamber's boarded wall, upright boards of their own widths in the dark, a girt they are nailed to
    const BK = [E.bronze[0], E.deep[0], E.deep[1], H.leather[0], E.bark[1]];
    { let x = 0; fit(W, [9, 12, 10, 14, 11, 13], 113, 8).forEach((w, n) => { const d = (hash(n, 2, 113) - 0.5) * 0.6;
        for (let i = 0; i < w; i++) for (let y = 0; y < S; y++) cv.set(x + i, y, BK, i === 0 ? 0.6 : 1.7 + d + (i === w - 1 ? 0.5 : 0) + (hash(n, y >> 3, 117) < 0.12 && i === (n * 3) % (w - 2) + 1 ? -0.7 : 0), 0);
        x += w; }); }
    for (let x = 0; x < W; x++) for (let j = 0; j < 7; j++) cv.set(x, 54 + j, BK, j === 0 ? 2.6 : j === 6 ? 0.6 : 1.9, 0);
    // the far frame: its sill, head and braces in the dark oak, lit only on its top arrises
    for (let x = 0; x < W; x++) { for (let j = 0; j < 14; j++) cv.set(x, 100 + j, DK, 2.4 + (j === 0 ? 1 : 0), 2); for (let j = 0; j < 12; j++) cv.set(x, 6 + j, DK, 2.2 + (j === 0 ? 1 : 0), 2); }
    member(cv, 14, 104, 118, 12, 11, (x, y, u, v) => cv.set(x, y, DK, 2.2 + (v < -0.7 ? 0.8 : 0), 2));
    member(cv, 142, 12, 250, 104, 11, (x, y, u, v) => cv.set(x, y, DK, 2.2 + (v > 0.7 ? 0.8 : 0), 2));
    for (const px of [60, 198]) for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) cv.set(px + i, y, DK, 2 + (i === 11 ? 0.8 : 0), 2);
    // the near frame: braces first (housed: their ends hidden under the members they meet)
    member(cv, 26, 112, 118, 22, 15, oakFace(cv, OK, 2.2, 40, true));
    member(cv, 158, 112, 184, 66, 12, oakFace(cv, OK, 2.2, 41, true));
    member(cv, 228, 112, 202, 66, 12, oakFace(cv, OK, 2.2, 42, false));
    cv.each((x, y) => { const t = cv.tg(x, y); if (t <= 2 && (cv.tg(x + 1, y - 2) >= 40 || cv.tg(x + 2, y - 3) >= 40)) cv.add(x, y, -1); });
    for (const [px, w, sd] of [[0, 20, 1], [120, 22, 2], [184, 18, 3]]) post(cv, px, w, S, OK, 2.6, 50 + sd, 90 + sd);
    for (const [y, h, sd] of [[0, 22, 4], [104, 24, 5]]) beam(cv, y, h, OK, 2.8, 60 + sd, 90 + sd);
    // a shake along the sill
    crack(cv, 60, 112, 50, 7, { dx: 1, d: -1.6 });
    // iron: washered bolts where members meet, the gudgeon plate with its bearing on the middle post, rust under them
    for (const [x, y] of [[8, 110], [128, 112], [192, 110], [30, 8], [130, 10], [244, 114], [178, 72]]) { bolt(cv, x, y, IR, 3, true); for (let j = 3; j < 7 + (x % 4); j++) cv.set(x + 1, y + j, RS, j > 5 ? 1 : 2.4); }
    cv.rect(185, 44, 16, 18, IR, (i, j) => 2.2 + (j === 0 || i === 15 ? 1.2 : 0) - (j === 17 || i === 0 ? 1 : 0), 43);
    cv.rect(188, 48, 10, 8, IR, (i, j) => 1.6 + (j === 0 ? 1 : 0) + (i === 9 ? 0.6 : 0), 43); cv.rect(190, 50, 6, 4, SO, (i, j) => (j === 0 ? 0 : 1), 43); cv.set(194, 51, IR, 4.6); cv.set(195, 51, IR, 5);
    for (const [x, y] of [[186, 45], [198, 45], [186, 58], [198, 58]]) bolt(cv, x, y, IR, 3.4);
    for (let j = 62; j < 70; j++) { cv.set(191, j, RS, j > 67 ? 1 : 2); cv.set(196, j, RS, j > 66 ? 1 : 2); }
    return roll(despeckle(cv).img(), 0, -12);
  } },

  // 11. vent louvres (256 x 128): limewashed brick in header bond (every brick end-on, each course half a header off the last), three
  // iron louvre frames of their own sizes at their own heights with soldier heads, a fourth vent bricked up in newer brick; the blades
  // face-on (a lit lip, the blade's face, the dim cool air of the night between), soot fanned up over each open vent, a stone sill and drip
  { k: 'fo_vent_louvres', title: 'Vent louvres (256 x 128): limewashed header-bond brick, three iron louvre frames and a bricked-up vent', kind: 'wall', paint() {
    const S = 128, W = 256, cv = new Cv(W, S);
    const bricks = courses(W, S, 6, () => fit(W, [8, 8, 8, 9, 7], 101, 7), (row) => (row % 2) * 4 + Math.floor(hash(row, 1, 103) * 2), 101);
    // the wash: thick and pale in patches of their own shapes where it has not flaked or sooted, its lime filling the joints there
    const WASH = (x, y) => [[44, 14, 42, 13, 1], [150, 36, 36, 12, 2], [62, 98, 32, 12, 3], [184, 96, 34, 11, 4], [238, 58, 22, 14, 5]].some(([cx, cy, rx, ry, sd]) => { let dx = x - cx, dy = y - cy; dx -= W * Math.round(dx / W); dy -= S * Math.round(dy / S); const a = Math.atan2(dy / ry, dx / rx); return Math.hypot(dx / rx, dy / ry) * (1 + 0.2 * Math.sin(a * 3 + sd) + 0.1 * Math.sin(a * 5 + sd * 2)) < 1; });
    layBricks(cv, bricks, E.lampstone, 1, (i, j, b) => [LW, (WASH(b.x + b.w / 2, b.y + 2) ? 0.9 : 0) + 3.4 + (b.q < 0.15 ? -0.7 : b.q > 0.9 ? 0.5 : 0) + (j === 0 ? 1 : 0) - (j === 4 ? 0.7 : 0) + (i === b.w - 2 && j < 3 ? 0.6 : 0)]);
    cv.each((x, y) => { if (cv.tg(x, y) < 0 && WASH(x, y)) cv.set(x, y, LW, 4.4, cv.tg(x, y)); });
    const soldiers = (x, y, w) => { for (let i = -3; i < w + 3; i++) for (let j = -9; j < -1; j++) cv.set(x + i, y + j, ((i + 3) % 5 === 0 || j === -2) ? JT : LW, ((i + 3) % 5 === 0 || j === -2) ? 1.6 : 3.6 + (j === -9 ? 1 : 0) + ((i + 3) % 5 === 4 ? 0.6 : 0), 50); };
    const sill = (x, y, w) => { cv.rect(x - 4, y, w + 8, 3, E.marble, (i, j) => 2 + (j === 0 ? 1 : 0) - (j === 2 ? 1 : 0) + (i === w + 7 ? 0.6 : 0), 53); for (let i = -3; i < w + 6; i++) cv.add(x + i, y + 3, -1); };
    const blocked = (x, y, w, h) => { for (let jj = 0; jj < h + 4; jj++) for (let ii = 0; ii < w + 4; ii++) { const yy = y - 2 + jj, xx = x - 2 + ii, c = Math.floor(jj / 6), joint = jj % 6 === 5 || (ii + c * 5) % 11 === 0; cv.set(xx, yy, joint ? E.lampstone : FR, joint ? 0.6 : 2 + (jj % 6 === 0 ? 0.8 : 0), 54); }
      soldiers(x, y, w); sill(x, y + h + 2, w); };
    const vent = (x, y, w, h) => {
      soldiers(x, y, w); for (let i = -3; i < w + 3; i++) for (let j = -9; j < -2; j++) cv.add(x + i, y + j, -0.6);
      plate(cv, x - 2, y - 2, w + 4, h + 4, IR, 2, { tag: 51 });
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = j % 5, gap = p === 4; cv.set(x + i, y + j, gap ? MN : IR, gap ? 1.6 + (i > w * 0.6 ? 0.6 : 0) : p === 0 ? 3.6 : p === 1 ? 2.4 : 1.8, 52); }
      for (let j = 0; j < h; j++) { cv.set(x, y + j, IR, 1.2, 52); cv.add(x + 1, y + j, -0.4); }
      sill(x, y + h + 2, w);
      for (let i = 0; i < 3; i++) { const dx = x + 4 + Math.floor(hash(i, x, 1) * (w - 6)); for (let j = 6; j < 10 + i * 3; j++) cv.set(dx, y + h + j, RS, j > 8 + i * 2 ? 1 : 2); } };
    // the smoke the vents breathe out stains the bricks over them, brick by brick, fading up and widening (no plume outline of its own)
    const VENTS = [[16, 20, 24, 29], [84, 78, 18, 19], [206, 30, 20, 24]];
    for (const b of bricks) { let d = 0; for (const [x, y, w] of VENTS) for (const oy of [0, S]) { const cx = b.x + b.w / 2, cy = b.y + 2 + oy, up = y - 9 - cy; let dx = cx - (x + w / 2); dx -= W * Math.round(dx / W);
        if (up < -1 || up > 46) continue; const half = w / 2 + 6 + up * 0.35; d = Math.max(d, Math.max(0, 1 - Math.abs(dx) / half) * (1 - up / 46)); }
      d *= 0.75; if (d > 0.05) for (let j = 0; j < 6; j++) for (let i = 0; i < b.w; i++) cv.add(b.x + i, b.y + j, -d); }
    for (const v of VENTS) vent(...v); blocked(150, 74, 16, 18);
    return roll(despeckle(cv).img(), 0, 3);
  } },
];
