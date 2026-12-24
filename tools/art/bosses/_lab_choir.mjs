import {bench} from './_relics.mjs';
// The Homunculus Choir: the boss of the Alchemist's Laboratory (src/bosses/lab.js), atlas boss_lab.
// The alchemist's great work, left running. A cucurbit of green glass as broad as a cart, three and more times
// Straker's height on its legs: its liquor lit from within, its lees dark in the bottom, the window of the laboratory
// bent across its shoulder. Three homunculi hang in it on their cords, and they are not alike: the BASS, a bloated old
// thing with a frog's mouth, low in the middle; the TENOR, gaunt and long-skulled, at the back; the SOPRANO, a mite
// with great wet eyes, up at the front. The glass sits in a riveted bronze collar with two straps over its shoulders,
// a pan of coals hung under it on chains; on its neck a copper alembic helm (seamed, weeping verdigris, a sight-glass
// in its face, a valve at the back, and the castle's bell for a finial), and from the helm a jointed brass beak that
// ends in a horn. It walks on three bronze legs like a retort stand that learned to.
//
// Nothing here is a man, so the "kinetic chain" is the vessel's own: the legs (a puppet the game sets each tick: thigh
// and shin drawn at 64 headings from the planted foot up, a cogged knee, a ball in the collar's socket, a three-taloned
// foot), the glass rocking in its collar (`tilt`: neck, helm, straps, reflections and cracks turn with it, each part in
// its own snapped frame, while the liquor stays level and slops after it), the beak in three joints with the horn
// lagging and whipping (a hard smear on the frames it moves too fast to draw), the coals and the finial bell swinging
// a beat behind, and inside it the three: who leads a song presses to the glass, and the horn shows which note it is.
// Every pose is painted whole; what the cracking of the glass changes is a small frame beside it (<frame>k) laid over
// the same picture. Built with the forge (tools/art/bosses/_forge.mjs): master ramps only, one light, no bitmap turned
// or scaled.
import { Img, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, cyl, dir, add, sub, len } from '../rig.mjs';
import { BOSSES_2 as B2, BOSSES_3 as B3, ENV, FOES_GARRISON as FG, FOES_ELEMENTS as FE, PHOBOS as PH, HERO, INK } from '../palette.mjs';
import { contact } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, rivets, along, engrave, chain, smear, rim, despeckle, audit, flattest, ON, hole } from './_forge.mjs';

const LQ = B2.liquor, HM = B2.homun, HM2 = FE.homun, VS = B2.vessel, BL = B2.blind, LN = B2.lens;
const BZ = ENV.bronze, BS = B3.brass, CU = FG.copper, VG = ENV.verdigris, IR = ENV.iron, FL = ENV.flame, CH = ENV.iron.slice(1), SMR = PH.smear, HS = HERO.smear;
// the far leg: the same metals a step and more into the dark
const BZF = [BZ[0], BZ[0], BZ[1], BZ[2], BZ[3], BZ[4], BZ[4]], BSF = [BS[0], BS[0], BS[1], BS[2], BS[3], BS[3], BS[4]], IRF = [IR[0], IR[0], IR[1], IR[2], IR[2], IR[3]];
export const THIGH = 58, SHIN = 66, NA = 64;             // leg lengths, and how many headings each segment is drawn at
export const HIPS = { front: [34, 24], back: [-34, 24], mid: [4, 30] };   // sockets on the collar, from the belly's centre (facing right)
export const RB = 46, RV = 41;                            // the belly's half width and half height
const metal = (bevel, base = 0.5, o = {}) => ({ bevel, base, contrast: 0.52, spec: true, specAt: 0.8, core: true, ...o });
const P2 = (q) => [Math.round(q[0]), Math.round(q[1])];
// an ellipse in a part's own frame (rs along its axis, rt across) as a mask
const ell = (M, J, s0, t0, rs, rt) => { const c = J.at(s0, t0), r = Math.ceil(Math.max(rs, rt)) + 1; for (let y = Math.floor(c[1]) - r; y <= c[1] + r; y++) for (let x = Math.floor(c[0]) - r; x <= c[0] + r; x++) { const [s, t] = J.st(x, y); if (((s - s0) / rs) ** 2 + ((t - t0) / rt) ** 2 <= 1) M.px(x, y, ON); } };

// ================================================================================================ the vessel
const FW = 300, FH = 262, FOX = 134, FOY = 168;
const BASE = { tilt: 0, lvl: -19, slope: 0, ph: 0, amp: 1.2, chop: 0, bub: 0.4, glow: 0, beak: [100, 84, 76], swell: [0, 0, 0], bell: 0, port: 0, steam: 0, sway: 0, fin: 0, ember: 1, neck: 0, cr: 0, drops: 0, H: {} };
const HOME = { b: [2, 3], t: [-21, -4], s: [24, -8] }, ORDER = ['t', 'b', 's'];

// ---------------------------------------------------------------- the liquor and the dark glass behind it
function inside(L, V, p, surf, surfB) {
  const [cx, cy] = V.o, hot = p.glow || 0;
  for (let y = cy - RB - 2; y <= cy + RB + 2; y++) for (let x = cx - RB - 2; x <= cx + RB + 2; x++) {
    const [s, t] = V.st(x, y), u = t / RB, v = -s / RV, m2 = u * u + v * v; if (m2 > 1) continue;
    const m = Math.sqrt(m2), wx = x + 0.5 - cx, wy = y + 0.5 - cy, sf = surf(wx), sb = surfB(wx); let c;
    if (wy < sb) c = m > 0.8 || (m > 0.54 && m < 0.7 && u < -0.1 && v < -0.2) ? VS[1] : VS[0];                        // the empty glass, its far wall catching a little
    else if (wy < sf) c = wy < sb + 1.1 ? LQ[3] : Math.sin(wx * 0.5 + p.ph * 2) > 0.5 && wy > sb + 1.8 && wy < sf - 0.6 ? LQ[6] : LQ[5];   // the surface, seen a little from above
    else if (wy < sf + 1.3) c = LQ[6];                                                                                // the meniscus on the near glass
    else {
      const depth = (wy - sf) / (RV - p.lvl); let val = 0.62 - m2 * 0.3 - depth * 0.18 + hot * 0.09 + (wy < sf + 4.2 ? 0.1 : 0);
      const k = Math.sin(wx * 0.19 + p.ph * 0.7) * Math.sin(wy * 0.27 - p.ph * 0.5 + wx * 0.05); if (k > 0.68) val += 0.15; else if (k < -0.8) val -= 0.1;
      let i = clamp(Math.floor(val * 6.99), 1, hot > 2 ? 6 : 5); if (m > 0.9) i = Math.max(1, i - 1);
      const lees = 32 + Math.sin(wx * 0.27 + 1) * 1.6; if (wy > lees && hot < 3) i = wy > lees + 1.2 ? 1 : 2;       // the lees
      c = LQ[i];
    }
    L.px(x, y, c);
  }
}
// ---------------------------------------------------------------- the three
// Each is built of its own forms about the middle of its head (whole pixels: they drift by whole pixels and never
// swim). o: pose 'curl' | 'press' | 'up' | 'ears' | 'limp' | 'point' (pa: where), mouth 0 shut 1 an o 2 a scream,
// eyes 'dark' | 'lit' | 'blaze' | 'shut' | 'wide' | 'x'
const CHAR = { b: { R: HM, rx: 9.5, ry: 8.5, sh: [-2, 8], arm: 9, w: 3.4, navel: [3, 17] }, t: { R: HM2, rx: 6, ry: 8, sh: [-2, 10], arm: 11, w: 2.3, navel: [2, 16] }, s: { R: HM, rx: 6.8, ry: 6.4, sh: [-1, 7], arm: 6, w: 2.1, navel: [1, 10] } };
function eye(L, x, y, k, w, h, R) {
  if (k === 'shut') { L.hline(x, x + w - 1, y + h - 1, R[1]); return; }
  if (k === 'x') { for (const [i, j] of [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]]) L.px(x + i, y + j, R[0]); return; }
  if (k === 'wide') { L.rect(x - 1, y - 1, w + 1, h + 1, R[5]); L.rect(x, y, 1, 1, R[0]); L.px(x + w - 1, y + h - 1, R[3]); return; }
  if (k === 'lit') { L.rect(x, y, w, h, LN[2]); L.px(x, y, LN[4]); L.hline(x, x + w - 1, y - 1, R[1]); return; }
  if (k === 'blaze') { L.rect(x, y, w, h, LN[3]); L.rect(x, y, w, 1, LN[4]); L.hline(x - 1, x + w, y + h, LN[1]); return; }
  L.rect(x, y, w, h, R[0]); L.px(x, y, w > 2 ? R[5] : R[3]); if (w > 2) L.px(x + 1, y, R[4]);
}
function mouthOf(L, x, y, w, m, R) {
  if (m === 0) { L.hline(x, x + w - 1, y, R[1]); return; }
  if (m === 1) { const a = x + (w >> 1) - 1; L.rect(a, y - 1, 2, 2, R[0]); L.hline(a, a + 1, y + 1, R[2]); return; }
  L.rect(x, y - 1, w, w > 3 ? 4 : 3, R[0]); L.px(x, y - 1, R[2]); L.px(x + w - 1, y - 1, R[2]); if (w > 3) { L.hline(x + 1, x + w - 2, y + 2, R[2]); L.px(x, y + 2, R[1]); L.px(x + w - 1, y + 2, R[1]); }
}
function limbOf(L, pts, w, R, bias = 0, palm = 0) {
  ribbon(L, pts, [w, w, w * 0.8], cyl(R, { bias }));
  const e = P2(pts[pts.length - 1]); if (palm) { L.rect(e[0], e[1] - 2, 2, 5, R[4]); L.px(e[0] + 1, e[1] - 2, R[5]); L.px(e[0], e[1] + 2, R[2]); } else { L.rect(e[0] - 1, e[1] - 1, 3, 3, R[bias < 0 ? 3 : 4]); L.px(e[0] + 1, e[1] + 1, R[2]); }
}
function armsOf(k, hx, hy, o) {
  const K = CHAR[k], S = [hx + K.sh[0], hy + K.sh[1]], l = K.arm, rx = Math.round(K.rx), ry = Math.round(K.ry), a = (x, y) => [S[0] + x, S[1] + y];
  switch (o.pose) {
    case 'press': return { near: [S, a(l * 0.55, 1), a(l + 2, -1)], far: [a(1, -1), a(l * 0.5, -4), a(l + 1, -6)], palm: 1 };
    case 'up': return { near: [S, [hx + rx + 2, hy + 2], [hx + rx + 1, hy - ry + 1]], far: [a(-3, 0), [hx - rx - 2, hy + 2], [hx - rx - 1, hy - ry + 1]] };
    case 'ears': return { near: [S, [hx + rx + 1, hy + 5], [hx + rx - 2, hy]], far: [a(-3, 0), [hx - rx - 2, hy + 5], [hx - rx + 1, hy - 1]] };
    case 'limp': return { near: [S, a(2, 5), a(1, l)], far: [a(-3, 0), a(-5, 5), a(-4, l - 1)] };
    case 'point': { const d = dir(o.pa ?? 60); return { near: [S, a(d[0] * l * 0.8, d[1] * l * 0.8), a(d[0] * l * 1.6, d[1] * l * 1.6)], far: [a(-2, 1), a(1, 4), a(3, 2)] }; }
    default: return { near: [S, a(4, 3), a(6, 0)], far: null };
  }
}
function homun(L, k, c, o) {
  const K = CHAR[k], R = K.R, hx = Math.round(c[0]), hy = Math.round(c[1]), A = armsOf(k, hx, hy, o), sk = (b, x = {}) => ({ bevel: 3.2, base: b, contrast: 0.5, dome: 0.24, ...x });
  if (A.far) limbOf(L, A.far, K.w, R, -0.16, A.palm);
  if (k === 'b') {
    // the Bass: a sack of a belly, a wide jowled head, a frog's mouth
    limbOf(L, [[hx - 2, hy + 21], [hx + 5, hy + 23], [hx + 9, hy + 20]], 3.8, R, -0.1);
    const bd = sculpt(L, (M) => M.ellipse(hx - 2, hy + 14, 8.6, 7.6, ON), R, sk(0.5, { bevel: 4 })); engrave(L, [[hx - 7, hy + 16], [hx - 2, hy + 18], [hx + 3, hy + 16]], R, bd, { dark: 1, light: 3 }); L.rect(hx + 3, hy + 16, 2, 2, R[1]);
    const hd = sculpt(L, (M) => { M.ellipse(hx, hy, 9.5, 8.5, ON); M.ellipse(hx + 1, hy + 5, 9, 5.6, ON); }, R, sk(0.64, { bevel: 4 }));
    engrave(L, [[hx - 3, hy - 5], [hx + 2, hy - 6], [hx + 6, hy - 5]], R, hd, { dark: 2, lip: false }); L.hline(hx, hx + 9, hy - 3, R[2]);                // the brow
    engrave(L, [[hx - 6, hy + 4], [hx - 4, hy + 8], [hx, hy + 9]], R, hd, { dark: 2, lip: false });                                                           // the jowl
    eye(L, hx + 1, hy - 2, o.eyes, 2, 2, R); eye(L, hx + 6, hy - 2, o.eyes, 2, 2, R); mouthOf(L, hx + 1, hy + 4, 8, o.mouth, R);
  } else if (k === 't') {
    // the Tenor: a long skull drawn back, hollow cheeks, a rack of ribs, long shanks
    limbOf(L, [[hx - 3, hy + 21], [hx + 4, hy + 18], [hx + 2, hy + 25]], 2.6, R, -0.1);
    const bd = sculpt(L, (M) => M.ellipse(hx - 3, hy + 15, 4.6, 7.4, ON), R, sk(0.48, { bevel: 2.6 })); for (const j of [12, 15, 18]) engrave(L, [[hx - 5, hy + j], [hx, hy + j - 1]], R, bd, { dark: 1, lip: false });
    limbOf(L, [[hx - 1, hy + 6], [hx - 2, hy + 9], [hx - 2, hy + 10]], 3, R, -0.05);
    const hd = sculpt(L, (M) => { M.ellipse(hx, hy, 6, 8, ON); M.ellipse(hx - 3, hy - 5, 5.8, 5.6, ON); }, R, sk(0.62));
    engrave(L, [[hx - 6, hy - 6], [hx - 2, hy - 9], [hx + 2, hy - 8]], R, hd, { dark: 2, lip: false }); L.rect(hx + 1, hy + 3, 2, 2, R[2]); L.hline(hx, hx + 5, hy - 2, R[2]);
    eye(L, hx + 1, hy - 1, o.eyes, 2, 2, R); eye(L, hx + 4, hy - 1, o.eyes, 2, 2, R); mouthOf(L, hx + 1, hy + 6, 4, o.mouth, R);
  } else {
    // the Soprano: all head, great wet eyes, a comma of a body
    limbOf(L, [[hx - 3, hy + 12], [hx + 1, hy + 14], [hx + 3, hy + 12]], 2.4, R, -0.1);
    sculpt(L, (M) => M.ellipse(hx - 2, hy + 9, 3.8, 4.4, ON), R, sk(0.5, { bevel: 2.2 }));
    sculpt(L, (M) => M.ellipse(hx, hy, 6.8, 6.4, ON), R, sk(0.66));
    L.rect(hx - 2, hy - 8, 2, 2, R[2]); L.rect(hx - 1, hy - 9, 2, 1, R[3]);                                                                                  // a wisp on the crown
    eye(L, hx, hy - 1, o.eyes, 3, 3, R); eye(L, hx + 4, hy - 1, o.eyes, 3, 3, R); mouthOf(L, hx + 2, hy + 4, 3, o.mouth, R);
  }
  limbOf(L, A.near, K.w, R, 0.04, A.palm);
}
// a cord: twisted, from the navel up to the neck of the glass
function cord(L, a, b, sag) {
  const m = [lerp(a[0], b[0], 0.45) + sag, lerp(a[1], b[1], 0.55)];
  ribbon(L, [a, m, b], [2.2, 2, 2], (s, u) => ((Math.floor(u / 3) & 1) ? HM2[2] : HM[1]), { flat: true });
}
function bubbles(L, O, p, surf) {
  const n = Math.round(3 + p.bub * 6), big = p.bub > 2 ? 1 : 0;
  for (let i = 0; i < n; i++) {
    const col = Math.floor(hash(i, 4) * 5), x = [-27, -9, 12, 31, -34][col] + Math.sin(p.ph * 1.7 + i) * 2, top = surf(x) + 5, span = 30 - top, y = top + (((hash(i, 9) * span - p.ph * 6.2 - i * 3) % span) + span) % span;
    if ((x / RB) ** 2 + (y / RV) ** 2 > 0.74) continue; const r = (hash(i, 2) > 0.55 ? 2.6 : 1.6) + big * (i & 1), X = Math.round(O[0] + x), Y = Math.round(O[1] + y);
    if (r < 2) { L.rect(X, Y, 2, 2, LQ[5]); L.px(X, Y, LQ[6]); } else L.ellipse(X + 0.5, Y + 0.5, r, r, (px, py, u, v) => { const q = u * u + v * v; return q < 0.36 ? 0 : u + v < -0.3 ? LQ[6] : LQ[4]; });
  }
  // the boil breaking the surface
  for (let i = 0; i < Math.floor(p.bub) * 3; i++) { const x = -34 + hash(i, 13) * 68 + Math.sin(p.ph * 2 + i * 2) * 2, r = 2 + hash(i, 5) * 2.2, X = O[0] + x, Y = O[1] + surf(x) - 1; L.ellipse(X, Y, r, r, (px, py, u, v) => (v > 0.35 ? 0 : u * u + v * v > 0.5 ? LQ[6] : LQ[5])); }
}
// ---------------------------------------------------------------- the near wall of the glass
function glassFront(L, V, p, surfB) {
  const [cx, cy] = V.o, em = p.ember || 0;
  for (let y = cy - RB - 2; y <= cy + RB + 2; y++) for (let x = cx - RB - 2; x <= cx + RB + 2; x++) {
    const [s, t] = V.st(x, y), u = t / RB, v = -s / RV, m2 = u * u + v * v; if (m2 > 1) continue;
    const m = Math.sqrt(m2), ndl = u * 0.61 - v * 0.79, th = (Math.atan2(-v, u) * 180) / Math.PI; let c = 0;
    if (m > 0.93) { let i = ndl > 0.5 ? 5 : ndl > 0.1 ? 4 : ndl > -0.5 ? 3 : ndl > -0.88 ? 2 : 3; if (m > 0.972 && i > 2 && i < 5) i--; c = VS[i];
      if (em && m > 0.95 && v > 0.84 && Math.abs(u - 0.02) < 0.2) c = FL[em > 1 && Math.abs(u - 0.02) < 0.1 ? 2 : 1]; }                                   // the coals under it
    else if (m > 0.885 && ndl < -0.15) c = VS[1];                                                                                                           // the wall's own thickness
    else if (m > 0.895 && ndl > 0.35) c = VS[3];
    else if (m > 0.56 && m < 0.86 && th > 39 && th < 75) {                                                                                                  // the laboratory's window, bent across its shoulder
      const mr = Math.abs(m - 0.725) < 0.022, mt = Math.abs(th - 57) < 2.6, cut = (m > 0.82 || m < 0.6) && (th < 43 || th > 71);
      if (!mr && !mt && !cut) c = m > 0.725 ? VS[5] : VS[4]; }
    else if (m > 0.78 && m < 0.86 && th < -122 && th > -156) c = VS[3];                                                                                     // the moon's bounce low on the far side
    else if (m > 0.85 && m < 0.885 && th > -42 && th < 12 && !(th > -20 && th < -13)) c = VS[4];
    if (c) L.px(x, y, c);
  }
  const dry = (q) => { const wx = q[0] + 0.5 - cx, wy = q[1] + 0.5 - cy; return wy < surfB(wx) - 1; };
  // graduations etched up the far shoulder, and the damp that gathers under the neck
  for (let k = 0; k < 6; k++) { const y = -34 + k * 5, n = k & 1 ? 4 : 7; for (let i = 0; i < n; i++) { const q = P2(V.at(-y, -31 + i + k * 0.6)); if (dry(q)) L.px(q[0], q[1], VS[2]); } }
  for (const [x, y] of [[-13, -34], [5, -36], [-22, -25], [17, -35]]) { const q = P2(V.at(-y, x)); if (dry(q) && dry([q[0], q[1] + 1])) { L.rect(q[0], q[1], 2, 2, VS[2]); L.px(q[0], q[1], VS[4]); } }
}
// the cracks: stars where it was struck and the lines that run from them, bright with a dark lip; the liquor weeps from
// the low ones. level 1 the breaking at half its life, 2 and 3 the death.
function crackLine(L, V, x, y, a, n, seed, ok) {
  let an = a; const pts = [[x, y]];
  for (let i = 0; i < n; i += 3) { an += (hash(i, seed, 3) - 0.5) * 76; x += Math.sin((an * Math.PI) / 180) * 3; y += Math.cos((an * Math.PI) / 180) * 3; pts.push([x, y]); an += (a - an) * 0.5;
    if (i > 5 && hash(i, seed, 9) < 0.24) crackLine(L, V, x, y, an + (hash(i, seed, 5) < 0.5 ? 55 : -55), Math.round((n - i) * 0.5), seed + i + 7, ok); }
  for (let i = 0; i + 1 < pts.length; i++) { const A = V.at(-pts[i][1], pts[i][0]), B = V.at(-pts[i + 1][1], pts[i + 1][0]), k = Math.max(1, Math.ceil(len(sub(B, A))));
    for (let j = 0; j <= k; j++) { const X = Math.round(lerp(A[0], B[0], j / k)), Y = Math.round(lerp(A[1], B[1], j / k)); if (!ok(X, Y)) continue; L.px(X, Y, VS[5]); if (ok(X, Y + 1) && L.get(X, Y + 1) !== VS[5]) L.px(X, Y + 1, VS[0]); } }
}
function cracks(L, V, p) {
  const [cx, cy] = V.o, ok = (x, y) => { const [s, t] = V.st(x, y); return (t / RB) ** 2 + (s / RV) ** 2 < 0.9; }, lv = p.cr;
  const star = (x, y, rays, seed) => { rays.forEach(([a, n], i) => crackLine(L, V, x, y, a, n, seed + i * 11, ok)); const q = P2(V.at(-y, x)); L.rect(q[0] - 1, q[1] - 1, 3, 3, VS[5]); L.px(q[0], q[1], VS[0]); };
  const weep = (x, y, n) => { const q = P2(V.at(-y, x)); for (let j = 0; j < n; j++) if (ok(q[0], q[1] + j)) { L.px(q[0], q[1] + j, j < 2 ? LQ[6] : LQ[5]); L.px(q[0] + 1, q[1] + j, LQ[4]); } };
  star(-25, 3, [[200, 14], [250, 18], [330, 22], [20, 20], [100, 12]], 3); weep(-21, 30, 6); weep(-30, 12, 5);
  if (lv > 1) { star(14, -21, [[60, 16], [150, 20], [230, 26], [310, 14]], 21); crackLine(L, V, -25, 3, 118, 44, 40, ok); weep(8, 30, 5); }
  if (lv > 2) { star(22, 9, [[10, 18], [90, 14], [170, 24], [260, 22]], 57); star(-6, -30, [[80, 18], [200, 16], [280, 20]], 71); weep(26, 24, 7); weep(-8, 32, 5);
    for (const [x, y, w, h] of [[-12, -6, 7, 5], [20, -4, 6, 6], [-30, -12, 5, 4]]) { const q = P2(V.at(-y, x)); for (let j = 0; j < h; j++) for (let i = 0; i < w - Math.abs(j - (h >> 1)); i++) if (ok(q[0] + i, q[1] + j)) L.px(q[0] + i, q[1] + j, j === 0 ? VS[5] : VS[0]); }   // chips gone
    for (const [x, y, a] of [[-40, 6, -70], [38, 16, 70], [30, -26, 120]]) { const q = V.at(-y, x), d = dir(a - p.tilt); ribbon(L, [q, add(q, d, 7), add(add(q, d, 12), [0, 1], 4)], [3, 2.4, 1.6], (s) => (s < -0.2 ? LQ[6] : LQ[5]), { flat: true }); } }   // it jets
  void cx; void cy;
}
// the two straps that hold the glass down on its collar: over its shoulders to the neck ring
function straps(L, V) {
  for (const lon of [-60, 60]) { const sp = Math.sin((lon * Math.PI) / 180), a = [], b = [], mid = [];
    for (let la = -34; la <= 66; la += 6) { const lr = (la * Math.PI) / 180, s = RV * Math.sin(lr), t = RB * sp * Math.cos(lr); a.push(V.at(s, t - 1.7)); b.push(V.at(s, t + 1.7)); mid.push(V.at(s, t)); }
    const m = sculpt(L, [...a, ...b.reverse()], BZ, { bevel: 1.3, base: 0.56, contrast: 0.5, spec: true });
    rivets(L, [mid[4], mid[9], mid[14]].map((q) => [q[0] - 1, q[1] - 1]), BS, m); }
}
// the pan of coals under it, on its chains
function burner(L, T, p) {
  const sx = Math.round(p.sway), c = (x, y) => T([x + 1 + sx, y]), em = p.ember || 0;
  for (const [ax, bx] of [[-26, -10], [28, 10]]) chain(L, T([ax, 29]), c(bx, 49), CH, { pitch: 4, w: 1 });
  // the coals, and the flame off them
  for (const [x, y, r] of [[-6, 47.5, 3.4], [5.5, 47.5, 3.2], [0, 46.4, 3.6]]) { const q = c(x, y); L.ellipse(q[0], q[1], r, r * 0.8, (px, py, u, v) => (v < -0.2 && em ? (u * u + v * v < 0.3 ? FL[em > 1 ? 4 : 3] : FL[2]) : v < 0.3 ? FL[1] : FL[0])); }
  if (em > 1) { const q = c(0, 44); L.poly([[q[0] - 4, q[1] + 1], [q[0] - 2, q[1] - 4], [q[0] + (em > 2 ? 2 : -1), q[1] - 8 - (em > 2 ? 3 : 0)], [q[0] + 3, q[1] - 3], [q[0] + 5, q[1] + 1]], FL[3]); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 3, 3, 4, FL[4]); }
  sculpt(L, [c(-12, 50), c(12, 50), c(10, 55), c(5, 58.6), c(-5, 58.6), c(-10, 55)], BZ, metal(2, 0.44));
  sculpt(L, [c(-13.4, 48.6), c(13.4, 48.6), c(13.4, 51), c(-13.4, 51)], BS, metal(1.2, 0.62, { core: false }));
  const f = c(0, 60.4); sculpt(L, (M) => M.ellipse(f[0], f[1], 2.6, 2.6, ON), BZ, metal(1.2, 0.5));
}
// the collar the glass sits in, and the two near sockets the legs hang from
function collar(L, T) {
  const yc = (x) => 18.5 + 10.5 * Math.sqrt(Math.max(0, 1 - (x / 47) ** 2)), top = [], bot = [], mid = [];
  for (let x = -47; x <= 47; x += 2) { top.push(T([x, yc(x) - 3.2])); bot.push(T([x, yc(x) + 3.8])); mid.push(T([x, yc(x) + 0.6])); }
  for (const k of ['back', 'front']) { const h = T(HIPS[k]); sculpt(L, [[-11, -9], [11, -9], [12, 2], [7, 10], [-7, 10], [-12, 2]].map((q) => add(h, q)), BZ, metal(2.2, 0.4, { spec: false })); }
  const m = sculpt(L, [T([-48.6, 16.6]), ...top, T([48.6, 16.6]), T([48.6, 21]), ...bot.slice().reverse(), T([-48.6, 21])], BZ, metal(2.4, 0.5));
  engrave(L, top.map((q) => [q[0], q[1] + 2.2]), BZ, m, { dark: 2, light: 5 });
  rivets(L, along(mid, 9, 5).map((q) => [q[0] - 1, q[1]]), BS, m);
  for (const k of ['back', 'front']) { const h = P2(T(HIPS[k]));
    sculpt(L, (M) => { M.ellipse(h[0], h[1], 8.6, 8.2, ON); hole(M, h[0], h[1], 5.4, 5.2); }, BS, metal(2.2, 0.56));
    L.ellipse(h[0], h[1], 5.4, 5.2, (x, y, u, v) => (v < -0.3 ? BZ[0] : BZ[1])); }
}
// the neck of the glass and the helm on it
const DOME = [[54, 13], [56.5, 17.6], [60, 19.6], [65, 20.2], [70.5, 19.2], [75.5, 16.4], [79.5, 12.4], [83, 7.6], [85.5, 3.6]];
const domeW = (s) => { for (let i = 0; i + 1 < DOME.length; i++) if (s <= DOME[i + 1][0]) return lerp(DOME[i][1], DOME[i + 1][1], clamp((s - DOME[i][0]) / (DOME[i + 1][0] - DOME[i][0]))); return 3; };
function helm(L, V, p) {
  // the neck: glass, the liquor climbing in it when it means to spit
  const nk = sculpt(L, V.pts(lathe([[RV - 6, 14], [RV + 1, 11.4], [RV + 8, 9.8], [RV + 14, 9.8]])), VS, { bevel: 3.4, base: 0.36, contrast: 0.62 });
  if (p.neck) inlay(L, nk, (t) => t.poly(V.pts([[RV - 6, -8], [RV + 14, -6], [RV + 14, 5.4], [RV - 6, 7]]), (x, y) => { const q = V.st(x, y); return q[1] > 3.4 ? LQ[6] : q[1] > -3 ? LQ[5] : LQ[4]; }));
  engrave(L, [V.at(RV - 2, 7.8), V.at(RV + 12, 6.2)], VS, nk, { dark: 5, lip: false }); engrave(L, [V.at(RV - 1, 5.6), V.at(RV + 7, 4.6)], VS, nk, { dark: 4, lip: false });
  engrave(L, [V.at(RV + 4.4, -11), V.at(RV + 4.4, 11)], VS, nk, { dark: 1, light: 3 }); engrave(L, [V.at(RV - 3, -7), V.at(RV + 3, -6.4)], VS, nk, { dark: 2, lip: false });
  // the valve at the back of the dome, and what it lets go
  const Jv = joint(V.at(76, -14.5), V.a + 42, 1); sculpt(L, Jv.pts(lathe([[-2, 2.6], [5, 2.6], [5.6, 3.8], [8.4, 3.8]])), BS, metal(1.4, 0.52));
  { const a = P2(Jv.at(6, 3)), b = P2(Jv.at(9, 9)); L.line(a[0], a[1], b[0], b[1], IR[3]); L.rect(b[0] - 1, b[1] - 1, 2, 2, IR[5]); }
  for (let i = 0; i < p.steam; i++) { const q = Jv.at(13 + i * 7, -1 + (i & 1 ? 3 : -2)), r = 2.6 + i * 1.3; L.ellipse(q[0], q[1], r, r * 0.86, (x, y, u, v) => (u * 0.6 - v * 0.8 > 0.25 ? VS[5] : VS[4])); }
  // the dome: copper, seamed and riveted, green where the seams have wept
  const dm = sculpt(L, V.pts(lathe(DOME)), CU, { bevel: 5.5, base: 0.5, contrast: 0.56, dome: 0.2, spec: true, specAt: 0.82, core: true });
  for (const k of [-0.6, 0.02, 0.6]) { const ln = []; for (let s = 59; s <= 84; s += 2.5) ln.push(V.at(s, k * domeW(s))); engrave(L, ln, CU, dm, { dark: 1, light: 4 }); rivets(L, along(ln, 6, 2).map((q) => [q[0] + 1, q[1]]), CU, dm); }
  engrave(L, [V.at(62, -20), V.at(62.6, 20)], CU, dm, { dark: 1, light: 4 });
  inlay(L, dm, (t) => { for (const [s, x, n] of [[73, -11.5, 7], [69, 11, 5], [79, -4, 5], [66, -16, 5]]) { const q = P2(V.at(s, x)); t.rect(q[0], q[1], 2, n, VG[1]); t.rect(q[0], q[1], 2, 2, VG[2]); t.px(q[0] + 1, q[1] + n, VG[1]); } });
  // the rolled gutter round its foot and the luted ring that seats it on the neck
  const gu = sculpt(L, V.pts(lathe([[53.6, 13], [55, 18.8], [58.4, 19.4], [60, 17.8]])), BS, metal(1.6, 0.58));
  inlay(L, gu, (t) => { for (const x of [-15, 11]) { const q = P2(V.at(57, x)); t.rect(q[0], q[1], 2, 3, VG[1]); t.px(q[0], q[1], VG[2]); } });
  const ring = sculpt(L, V.pts([[49.4, -11.6], [54, -12.4], [54, 12.4], [49.4, 11.6]]), BZ, metal(1.6, 0.5)); rivets(L, [V.at(52, -7), V.at(52, -1), V.at(52, 6)], BS, ring);
  // the sight-glass in its face
  const pc = P2(V.at(70, 4));
  sculpt(L, (M) => { M.ellipse(pc[0], pc[1], 6.4, 6.4, ON); hole(M, pc[0], pc[1], 3.7, 3.7); }, BS, metal(1.8, 0.6));
  L.ellipse(pc[0], pc[1], 3.7, 3.7, (x, y, u, v) => { const lit = u * 0.6 - v * 0.8; return p.port > 1 ? (lit > 0.1 ? LN[4] : LN[3]) : p.port ? (lit > 0.3 ? LN[3] : LN[2]) : lit > 0.45 ? LQ[6] : lit > -0.3 ? LQ[4] : LQ[2]; });
  // the flange the beak leaves by
  sculpt(L, (M) => ell(M, V, 68, 17.5, 7.6, 4), BZ, metal(2, 0.5));
  // the finial: the castle's bell on a stem, rocking a beat behind the glass
  sculpt(L, V.pts(lathe([[85, 2.6], [90.4, 1.8]])), BS, metal(1, 0.56));
  const Jb = joint(V.at(89.6, 0), V.a + p.fin, 1); { const q = P2(Jb.at(-0.6, p.fin * 0.12)); L.rect(q[0] - 1, q[1] - 1, 3, 2, BZ[1]); }                                    // the clapper
  const bm = sculpt(L, Jb.pts(lathe([[0, 7.4], [1.2, 7.2], [2.6, 5.2], [5, 4.4], [8, 3.8], [10.4, 2.6], [11.6, 1.2]])), BS, metal(2.2, 0.6));
  engrave(L, [Jb.at(2.4, -7), Jb.at(2.4, 7)], BS, bm, { dark: 2, light: 6 }); { const q = P2(Jb.at(13, 0)); L.rect(q[0] - 1, q[1] - 1, 3, 3, BS[4]); L.px(q[0] - 1, q[1] - 1, BS[6]); L.px(q[0] + 1, q[1] + 1, BS[2]); }
}
// the beak: three joints of brass and the horn at the end of it. Returns where the horn's mouth is
function beak(L, V, p) {
  const a = p.beak.map((x) => x - p.tilt), root = V.at(68, 19), J1 = joint(root, a[0], 2), e1 = J1.at(24, 0), J2 = joint(e1, a[1], 2), e2 = J2.at(20, 0), J3 = joint(e2, a[2], 2), [b0, b1, b2] = p.swell;
  const m1 = sculpt(L, J1.pts(lathe([[-3, 5.4], [5, 5.2 + b0], [12, 5 + b0 * 1.7], [19, 4.7 + b0], [25, 4.5]])), BS, metal(2.4, 0.5));
  for (const s of [7, 17]) engrave(L, [J1.at(s, -8), J1.at(s, 8)], BS, m1, { dark: 2, light: 5 });
  const m2 = sculpt(L, J2.pts(lathe([[-1, 4.5], [5, 4.3 + b1], [10, 4.1 + b1 * 1.7], [15, 3.9 + b1], [21, 3.7]])), BS, metal(2.2, 0.5));
  engrave(L, [J2.at(10, -7), J2.at(10, 7)], BS, m2, { dark: 2, light: 5 });
  // the horn: a throat, a flare, a rolled lip, and the dark (or the kindled note) in its mouth
  const m3 = sculpt(L, J3.pts(lathe([[-1, 3.7], [4, 4 + b2], [8, 4.9 + b2], [11, 6.6 + b2 * 0.5], [13.4, 8.8], [15.2, 11.2], [16.4, 12.4]])), BS, metal(2.4, 0.52));
  engrave(L, [J3.at(8, -8), J3.at(8, 8)], BS, m3, { dark: 2, light: 5 }); rivets(L, [J3.at(5, -1.5)], BS, m3);
  const lip = sculpt(L, (M) => ell(M, J3, 16.8, 0, 3.4, 13.2), BS, metal(1.4, 0.66, { core: false }));
  const g = p.bell; inlay(L, lip, (t) => { const M = new Img(L.w, L.h); ell(M, J3, 17.2, 0, 2.1, 11.2); for (let i = 0; i < M.d.length; i++) if (M.d[i]) { const x = i % L.w, y = (i / L.w) | 0, [s, tt] = J3.st(x, y), k = Math.abs(tt) / 11.2; t.px(x, y, g > 1 ? (k < 0.5 ? LN[4] : LN[3]) : g ? (k < 0.45 ? LN[3] : LN[2]) : k < 0.5 && s < 17.4 ? BZ[0] : BZ[1]); } });
  for (let i = 0; i < p.drops; i++) { const q = P2(add(J3.at(17, 6 - i * 5), [0, 6 + i * 5])); L.rect(q[0], q[1], 2, 3, LQ[5]); L.px(q[0], q[1], LQ[6]); }
  // the knuckles over the joints
  for (const [e, r] of [[e1, 6.2], [e2, 5.2]]) { const q = P2(e), km = sculpt(L, (M) => M.ellipse(q[0], q[1], r, r, ON), BZ, metal(2.2, 0.5, { dome: 0.2 })); rivets(L, [[q[0] - 1, q[1] - 1]], BS, km); }
  return J3.at(19, 0);
}
const GLOWS = new Set([...LN, ...FL, ...SMR, LQ[6], LQ[5], VS[5], HM[5], HM[0], HM2[0], BS[6], BZ[6], CU[5]]);
export function drawBody(pose) {
  const p = { ...BASE, ...pose }, F = new Frame(FW, FH, FOX, FOY), T = (q) => F.P(q), O = T([0, 0]), V = joint(O, 180 - p.tilt, 1);
  const surf = (wx) => p.lvl + p.slope * wx + Math.sin(wx * 0.21 + p.ph) * p.amp + (p.chop ? Math.sin(wx * 0.8 + p.ph * 3) * p.chop * 0.6 : 0);
  const HWS = RB * Math.sqrt(Math.max(0.05, 1 - (p.lvl / RV) ** 2)), surfB = (wx) => surf(wx) - 4.2 * Math.sqrt(Math.max(0, 1 - (wx / HWS) ** 2));
  F.part((L) => inside(L, V, p, surf, surfB));
  // the three on their cords
  const top = V.at(RV - 7, 0), at = {};
  for (const [i, k] of ORDER.entries()) { const h = { pose: 'curl', mouth: 0, eyes: 'dark', ...(p.H[k] || {}) }, b = h.at || HOME[k], d = h.fix ? [0, 0] : [Math.sin(p.ph + i * 2.1) * 1.3, Math.cos(p.ph + i * 1.7) * 1.6]; at[k] = { h, c: [Math.round(O[0] + b[0] + d[0]), Math.round(O[1] + b[1] + d[1])] }; }
  F.part((L) => { for (const [i, k] of ORDER.entries()) { const q = at[k]; cord(L, add(q.c, CHAR[k].navel), [top[0] + (i - 1) * 3, top[1]], (i - 1) * 3 + Math.sin(p.ph + i) * 2); } });
  for (const k of ORDER) F.part((L) => homun(L, k, at[k].c, at[k].h), { sep: LQ[1], sepAll: true });
  F.part((L) => bubbles(L, O, p, surf));
  F.part((L) => { glassFront(L, V, p, surfB); if (p.cr) cracks(L, V, p); });
  F.part((L) => straps(L, V), { sep: VS[1] });
  F.part((L) => burner(L, T, p), { sep: INK });
  // Two flexible capillaries hang from the brass collar and return
  // to the glass. Their check valves lag the tilt of the retort.
  F.part(L=>{
    for(const side of [-1,1]){
      const root=V.at(38,side*21);
      const port=V.at(-6,side*44);
      const bend=V.at(20+Math.sin(p.ph)*3,side*(52+Math.sin(p.ph+side)*3));
      const nodes=[root,add(root,[side*19,-2]),bend,port];
      for(const [w,c] of [[6,INK],[4,BZ[2]],[2,BS[4]]])ribbon(L,nodes,[w,w,w,w],()=>c);
      bench(L,bend).jewel(0,0,5,BS)
    }
  });
  F.part((L) => collar(L, T), { sep: BZ[0], sepAll: true });
  F.part((L) => helm(L, V, p), { sep: BZ[0], sepAll: true });
  let mouth; F.part((L) => { mouth = beak(L, V, p); }, { sep: BZ[0], sepAll: true });
  rim(F.img, { up: 1, peak: true, keep: (c) => GLOWS.has(c) });
  despeckle(F.img, { keep: (c) => GLOWS.has(c) || c === VS[4] || c === VS[2] || c === BS[5] || c === CU[4] });
  if (p.smear) { const L = F.layer(); smear(L, p.smear.pts.map(T), p.smear.w || 9, SMR, { side: p.smear.side ?? 1 }); F.img.blit(L, 0, 0, { under: true }); }
  const au = pose.audit ? { ...audit(F.img), flat: flattest(F.img)[1] } : null;   // before the outline goes on (its lit side is a tint of what it borders)
  F.finish();
  return { img: F.img, ox: F.ox, oy: F.oy, mouth: [mouth[0] - F.ox, mouth[1] - F.oy], au };
}

// ================================================================================================ the legs
// A segment is drawn from its lower end along the heading (rig degrees: 0 down, 90 forward): the shin from the ankle to
// the knee, the thigh from the knee to the hip. One picture for each of 64 headings, each rasterised at its own angle.
function thigh(deg, far) {
  const l = THIGH, F = new Frame(2 * l + 30, 2 * l + 30, l + 15, l + 15), J = joint([F.ox, F.oy], deg, 0), R = far ? BZF : BZ, S = far ? BSF : BS, I = far ? IRF : IR, sp = !far;
  F.part((L) => {   // the ram under it: a sleeve by the knee, a steel rod to a lug by the hip
    sculpt(L, J.pts([[6, -9], [12, -9], [12, -3], [6, -3]]), R, metal(1.4, 0.4, { spec: false })); sculpt(L, J.pts([[45, -10], [51, -10], [51, -3], [45, -3]]), R, metal(1.4, 0.4, { spec: false }));
    ribbon(L, [J.at(28, -8.4), J.at(49, -8.4)], [2.4, 2.4], cyl(I, { bias: 0.12 }), { flat: true });
    sculpt(L, J.pts([[8, -11], [30, -11], [30, -5.8], [8, -5.8]]), S, metal(1.8, 0.5, { spec: sp }));
  });
  F.part((L) => {
    const m = sculpt(L, J.pts(lathe([[-1, 4.8], [10, 4.7], [30, 5.1], [48, 5.7], [l + 1, 5.3]])), R, metal(2.6, 0.5, { spec: sp }));
    engrave(L, [J.at(19, 2.2), J.at(36, 2.6)], R, m, { dark: 2, light: 5 });
    if (!far) inlay(L, m, (t) => { const q = J.at(25, -1.6); t.ellipse(q[0], q[1], 3.2, 2.2, VG[1]); t.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 2, VG[2]); });
    for (const s of [14, 42]) { const b = sculpt(L, J.pts([[s - 2.6, -6.6], [s + 2.6, -6.6], [s + 2.6, 6.8], [s - 2.6, 6.8]]), S, metal(1.4, 0.58, { spec: sp })); rivets(L, [add(J.at(s, -3), [-1, -1]), add(J.at(s, 3), [-1, -1])], S, b); }
  }, { sep: R[0], sepAll: true });
  if (!far) rim(F.img, { up: 1 }); F.finish(); return F;
}
function shin(deg, far) {
  const l = SHIN, F = new Frame(2 * l + 30, 2 * l + 30, l + 15, l + 15), J = joint([F.ox, F.oy], deg, 0), R = far ? BZF : BZ, S = far ? BSF : BS, I = far ? IRF : IR, sp = !far;
  F.part((L) => { ribbon(L, [J.at(6, -3), J.at(24, -8.6), J.at(47, -5)], [2.6, 2.6, 2.6], cyl(I, { bias: 0.1 }), { flat: true }); sculpt(L, J.pts([[44, -8], [50, -8], [50, -3], [44, -3]]), R, metal(1.4, 0.4, { spec: false })); });   // the spring behind it
  F.part((L) => {
    const m = sculpt(L, J.pts(lathe([[0, 3.1], [10, 3.3], [36, 4.3], [58, 4.9], [l + 1, 4.7]])), R, metal(2.3, 0.5, { spec: sp }));
    engrave(L, [J.at(12, -1.4), J.at(28, -1.8)], R, m, { dark: 2, light: 5 });
    const g = sculpt(L, J.pts([[27, 0.4], [30, 6.6], [59, 7.6], [63, 1]]), S, metal(1.7, 0.58, { spec: sp }));                                           // the greave down its front
    engrave(L, [J.at(33, 4.2), J.at(57, 4.8)], S, g, { dark: 2, light: 5 }); rivets(L, [add(J.at(31.5, 2.6), [-1, -1]), add(J.at(59.5, 3.4), [-1, -1])], S, g);
    sculpt(L, J.pts([[5, -4.6], [9.4, -4.8], [9.4, 4.8], [5, 4.6]]), S, metal(1.4, 0.58, { spec: sp }));
  }, { sep: R[0], sepAll: true });
  if (!far) rim(F.img, { up: 1 }); F.finish(); return F;
}
function knee(far) {
  const F = new Frame(26, 26, 13, 13), R = far ? BZF : BZ, S = far ? BSF : BS;
  F.part((L) => { for (let i = 0; i < 8; i++) { const a = ((i * 45 + 22) * Math.PI) / 180; L.rect(Math.round(13 + Math.cos(a) * 8.4 - 1.5), Math.round(13 + Math.sin(a) * 8.4 - 1.5), 3, 3, R[Math.sin(a) < -0.2 ? 4 : 2]); }
    const m = sculpt(L, (M) => M.ellipse(13, 13, 7.8, 7.8, ON), R, metal(2.6, 0.5, { dome: 0.2, spec: !far }));
    sculpt(L, (M) => { M.ellipse(13, 13, 4.4, 4.4, ON); hole(M, 13, 13, 2.2, 2.2); }, S, metal(1.2, 0.58, { spec: !far })); L.rect(12, 12, 2, 2, R[1]); void m; });
  if (!far) rim(F.img, { up: 1 }); F.finish(); return F;
}
function hipBall() { const F = new Frame(22, 22, 11, 11); F.part((L) => { const m = sculpt(L, (M) => M.ellipse(11, 11, 7.2, 7.2, ON), BS, metal(2.8, 0.52, { dome: 0.26 })); engrave(L, [[5, 12], [17, 12]], BS, m, { dark: 2, light: 5 }); }); F.finish(); return F; }
// the foot: an ankle cup and three cast talons (origin at the ankle; the boards are 10 px under it). Planted, or lifted
// with the talons hanging
function foot(up, far) {
  const F = new Frame(76, 42, 34, 14), R = far ? BZF : BZ, S = far ? BSF : BS, I = far ? IRF : IR, q = (pts) => pts.map((p) => F.P(p)), o = metal(2.4, 0.5, { spec: !far });
  const toes = up ? { back: [[-3, -3], [-8, 2], [-11, 9], [-10, 15], [-6, 17], [-6, 10], [-2, 5], [1, 3]], front: [[-1, -4], [6, -3], [11, 3], [13, 10], [12, 15], [8, 17], [8, 11], [5, 6], [-2, 3]], mid: [[-3, 0], [4, 1], [6, 8], [5, 15], [1, 17], [0, 10], [-4, 5]], tips: [[[-10.4, 13], [-7, 19.4], [-5.6, 13]], [[12.4, 13], [9, 19.4], [7.6, 13]], [[5.4, 13], [2, 19.4], [0.6, 13]]], kn: [[9, 4], [12, 9]] }
    : { back: [[-2, -3], [-8, 0], [-15, 5], [-20, 9], [-21, 10], [-12, 10], [-6, 7], [0, 4]], front: [[-2, -5], [5, -4], [12, -1], [19, 3.4], [24, 7.4], [27, 10], [15, 10], [10, 7.4], [3, 6.6], [-3, 3]], mid: [[-4, 0], [4, 1], [9, 5], [12, 8.6], [13, 10], [2, 10], [-2, 7.4], [-5, 4]], tips: [[[-17, 7.4], [-23.4, 10], [-15, 10]], [[22, 7], [29.6, 10], [20, 10]], [[9, 7.6], [14.8, 10], [8, 10]]], kn: [[9, 1], [17, 5]] };
  F.part((L) => { sculpt(L, q(toes.back), R, { ...o, base: 0.42 }); L.poly(q(toes.tips[0]), I[4]); });
  F.part((L) => { const m = sculpt(L, q(toes.front), R, o); L.poly(q(toes.tips[1]), I[5]); for (const k of toes.kn) { const c = F.P(k); engrave(L, [[c[0] - 2, c[1] - 4], [c[0] + 1, c[1] + 4]], R, m, { dark: 2, light: 5 }); } rivets(L, [F.P(up ? [5, 1] : [5, -1])], S, m); }, { sep: R[0], sepAll: true });
  F.part((L) => { sculpt(L, q(toes.mid), S, { ...o, base: 0.56 }); L.poly(q(toes.tips[2]), I[5]); }, { sep: R[0], sepAll: true });
  F.part((L) => { const m = sculpt(L, (M) => M.ellipse(F.ox, F.oy, 6.6, 6.2, ON), S, metal(2.4, 0.54, { dome: 0.24, spec: !far })); rivets(L, [[F.ox - 1, F.oy - 1]], S, m); }, { sep: R[0], sepAll: true });
  if (!up) for (let y = F.oy + 10; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.d[y * F.w + x] = 0;
  if (!far) rim(F.img, { up: 1 }); F.finish(); return F;
}

// ================================================================================================ what it throws, and what is left of it
// shape space: x forward, y down; turned to the heading (the geometry turns, never a bitmap)
function construct(L, q, r, deg, fn) { const a = (-deg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a); for (let py = -r; py < r; py++) for (let px = -r; px < r; px++) { const wx = px + 0.5, wy = py + 0.5, c = fn(wx * ca - wy * sa, wx * sa + wy * ca); if (c) L.px(Math.round(q[0]) + px, Math.round(q[1]) + py, c); } }
// a glob of liquor in flight at each of 16 headings: a bright head, a tail drawn out behind
function glob(deg) {
  const F = new Frame(34, 34, 17, 17), u = dir(deg);
  F.part((L) => construct(L, [17, 17], 15, 0, (x, y) => { const s = x * u[0] + y * u[1], t = x * -u[1] + y * u[0], r = s > 0 ? 4.6 : 4.6 + s * 0.4; if (s < -11 || Math.abs(t) > r || (s * s + t * t > 26 && s > 0)) return 0;
    return s > 0.6 && t * (u[0] >= 0 ? 1 : -1) < -0.4 && s * s + t * t < 14 ? LQ[6] : s > -2.4 ? LQ[5] : s > -6.4 ? LQ[4] : LQ[3]; }));
  F.finish({ selout: false, color: LQ[0] }); return F;
}
// a puddle of it burning on the boards, in two flickers (origin at its middle, on the surface)
function puddle(k, f) {
  const w = [16, 22, 12][k], img = new Img(2 * w + 6, 14), y0 = 10;
  img.ellipse(w + 3, y0, w, 3.2, (x, y, u, v) => (v < -0.35 ? LQ[5] : Math.hypot(u, v) > 0.8 ? LQ[3] : LQ[4]));
  for (let i = 0; i < 3 + (k === 1 ? 1 : 0); i++) { const x = 5 + Math.floor(hash(k, i) * (2 * w - 8)), h = 3 + ((i + f) & 1) * 3 + (hash(k, i, 3) > 0.5 ? 1 : 0); img.poly([[x - 1.5, y0 - 1], [x + 0.6 + (f ? 1 : -1), y0 - 1 - h], [x + 3, y0 - 1]], LQ[5]); img.rect(x, y0 - 3, 2, 2, LQ[6]); }
  img.outline(LQ[1]); return img;
}
// the low note: a crescent of sound running along the boards, three arcs with the leading one brightest (origin at its foot)
function wave(k) {
  const img = new Img(36, 46), cy = 22;
  for (let r = 2; r >= 0; r--) { const cx = 7 - r * 2, rx = 21 - r * 6 + k, ry = 19 - r * 3, th = r ? 2 : 3;
    for (let a = -84; a <= 84; a += 1.5) { const x = Math.round(cx + rx * Math.cos((a * Math.PI) / 180)), y = Math.round(cy + ry * Math.sin((a * Math.PI) / 180)); if (r === 2 && bayer(x, y) < 0.45) continue;
      for (let w = 0; w < th; w++) img.px(x - w, y, r === 0 ? (w === 0 ? BL[4] : w === 1 ? BL[3] : BL[2]) : r === 1 ? (w ? BL[2] : BL[3]) : BL[2]); } }
  for (let y = 42; y < 46; y++) for (let x = 0; x < 36; x++) img.d[y * 36 + x] = 0;
  img.outline(BL[0]); return img;
}
// the high note: a hoop of sound on edge, flying at a standing man's chest, two more behind it
function hoop(k) {
  const img = new Img(34, 32), cy = 16;
  for (let r = 2; r >= 0; r--) { const cx = 24 - r * 8, rx = 5.4 - r * 1.2 + (k === 1 ? 0.8 : 0), ry = 12.4 - r * 2.6 + (k === 2 ? 0.8 : 0);
    for (let a = 0; a < 360; a += 2) { const ca = Math.cos((a * Math.PI) / 180), sa = Math.sin((a * Math.PI) / 180), x = Math.round(cx + rx * ca), y = Math.round(cy + ry * sa); if (r === 2 && bayer(x, y) < 0.5) continue;
      const c = r === 0 ? BL[4] : r === 1 ? (ca > 0 ? BL[3] : BL[2]) : BL[2], d = ca > 0 ? 1 : -1; img.px(x, y, c); if (r < 2) img.px(x - d, y, r === 0 ? (ca > 0.1 ? BL[4] : BL[3]) : BL[2]); if (r === 0) img.px(x - 2 * d, y, ca > 0.1 ? BL[3] : BL[2]); } }
  img.outline(BL[0]); return img;
}
function puff(k) { const img = new Img(12, 12); for (let a = -70; a <= 70; a += 4) { const x = Math.round(3 + (4 + k * 2) * Math.cos((a * Math.PI) / 180)), y = Math.round(6 + (4 + k) * Math.sin((a * Math.PI) / 180)); img.px(x, y, BL[4]); img.px(x - 1, y, BL[2]); } img.outline(BL[0]); return img; }
// the chorus: a pillar of sound out of the boards (0 rising, 1 and 2 standing, 3 going), and the mark that comes first
function pillar(k) {
  const h = [64, 200, 200, 200][k], img = new Img(36, 208), by = 205;
  for (let y = 0; y < h; y++) { const yy = by - y, ph = y * 0.16 + (k === 2 ? 1.6 : 0), a = Math.sin(ph) * 7, b = -a, fa = Math.cos(ph) > 0;
    if (k === 3 && (y % 16) > 6) continue;
    for (const [x, front] of fa ? [[b, 0], [a, 1]] : [[a, 0], [b, 1]]) { const X = Math.round(18 + x); img.rect(X - 1, yy, 3, 1, front ? BL[3] : BL[1]); if (front) img.px(X - 1, yy, BL[4]); } }
  for (let j = 6 + (k === 2 ? 7 : 0); j < h; j += 14) { const yy = by - j, wide = j % 28 < 14; if (k === 3 && wide) continue;
    img.ellipse(18, yy, wide ? 15 : 12, 3.4, (x, y, u, v) => { const m = u * u + v * v; return m < 0.5 ? 0 : v > 0 ? (m > 0.8 ? BL[4] : BL[3]) : BL[2]; }); }
  img.ellipse(18, by - 1, 16, 3, (x, y, u, v) => (u * u + v * v > 0.4 ? (v < 0 ? BL[4] : BL[3]) : BL[2]));
  img.outline(BL[0]); return img;
}
function mark(k) { const img = new Img(42, 12); img.ellipse(21, 6, 18, 3.8, (x, y, u, v) => { const m = u * u + v * v; return m > 0.56 ? (k ? BL[4] : BL[2]) : m > 0.2 && m < 0.34 ? (k ? BL[2] : BL[1]) : 0; }); for (const x of [8, 21, 34]) img.rect(x - 1, 5 - (k ? 2 : 0), 2, 2 + (k ? 2 : 0), k ? BL[3] : BL[2]); img.outline(BL[0]); return img; }
// the coals let go: a jet of fire from the pan straight down onto the boards (origin at its foot, on the boards)
function flare(k) {
  const img = new Img(34, 78), by = 76;
  for (let y = 0; y < 72; y++) { const yy = by - y, t = y / 72, w = (t < 0.14 ? lerp(15, 8, t / 0.14) : lerp(8, 4.4, (t - 0.14) / 0.86)) + Math.sin(y * 0.5 + k * 2.1) * 1.3, cx = 17 + Math.sin(y * 0.23 + k * 1.9) * 1.4;
    for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) { const m = Math.abs(x + 0.5 - cx) / w; img.px(x, yy, m < 0.3 ? FL[4] : m < 0.58 ? FL[3] : m < 0.84 ? FL[2] : FL[1]); } }
  for (const [x, h] of [[4 + k * 2, 9], [28 - k * 2, 7], [10, 5]]) img.poly([[x - 2, by], [x + (x < 17 ? -3 : 3), by - h], [x + 2, by]], FL[2]);
  img.outline(FL[0]); return img;
}
// a shard of the glass at 8 turns
function shard(deg) { const F = new Frame(22, 22, 11, 11), u = dir(deg); F.part((L) => construct(L, [11, 11], 10, 0, (x, y) => { const s = x * u[0] + y * u[1], t = x * -u[1] + y * u[0]; if (s < -6 || s > 7 || Math.abs(t) > (7 - s) * 0.42) return 0; return t < -1 ? VS[5] : t < 0.6 ? VS[4] : t < 2 ? VS[3] : VS[2]; })); F.finish({ selout: false }); return F; }
// the liquor let out of the glass: a burst (0, 1) falling back (2)
function splash(k) {
  const F = new Frame(130, 84, 65, 78);
  F.part((L) => { const n = 11; for (let i = 0; i < n; i++) { const a = -80 + (160 * i) / (n - 1) + (hash(i, 3) - 0.5) * 10, r = [26, 44, 34][k] * (0.6 + hash(i, 7) * 0.5), d = dir(180 - a), base = [F.ox + (i - 5) * 5, F.oy - 4], tip = add(base, d, r), drop = k === 2 ? 10 : 0;
      ribbon(L, [base, add(base, d, r * 0.55), [tip[0], tip[1] + drop]], [7 - k, 4.6 - k, 2], (s, u2) => (u2 > r * 0.8 ? LQ[6] : s < -0.2 ? LQ[5] : s < 0.5 ? LQ[4] : LQ[3]));
      if (k) { const q = P2([tip[0] + d[0] * 5, tip[1] + d[1] * 5 + drop * 1.6]); L.rect(q[0], q[1], 3, 3, LQ[5]); L.px(q[0], q[1], LQ[6]); } }
    L.ellipse(F.ox, F.oy - 3, 30 + k * 9, 5, (x, y, u, v) => (v < -0.3 ? LQ[6] : Math.hypot(u, v) > 0.8 ? LQ[3] : LQ[4])); });
  F.finish({ color: LQ[1] }); return F;
}
// one of the three fallen out of it: tumbling, sprawled, melting, a stain
function fallen(c, k) {
  const F = new Frame(48, 34, 24, 29), K = CHAR[c], R = K.R, big = c === 'b' ? 1.25 : c === 't' ? 1 : 0.8, T = (q) => F.P(q);
  F.part((L) => {
    if (k === 3) { L.ellipse(F.ox, F.oy - 1, 15 * big, 2.6, (x, y, u, v) => (v < -0.3 ? R[2] : LQ[3])); L.rect(F.ox - 4, F.oy - 3, 5, 2, R[3]); return; }
    if (k === 0) { homun(L, c, [F.ox, F.oy - 18], { pose: 'up', mouth: 2, eyes: 'wide' }); return; }
    const melt = k === 2 ? 2.2 : 0, hr = [K.rx * 0.95, K.ry * 0.8 - melt], hc = [F.ox + 8 * big, F.oy - hr[1] - 0.4];
    if (melt) L.ellipse(F.ox, F.oy - 1, 17 * big, 2.4, (x, y, u, v) => (v < -0.2 ? LQ[4] : LQ[3]));
    limbOf(L, [T([-3 * big, -3]), T([-11 * big, -2]), T([-16 * big, -1])], K.w, R, -0.1);
    sculpt(L, (M) => M.ellipse(F.ox - 5 * big, F.oy - 3.4 + melt * 0.3, 7.4 * big, Math.max(2, 4.4 * big - melt * 0.5), ON), R, { bevel: 2.6, base: 0.5 - melt * 0.04, contrast: 0.5, dome: 0.2 });
    limbOf(L, [T([-2 * big, -5]), T([3 * big, -1]), T([7 * big, -1])], K.w, R, 0);
    sculpt(L, (M) => M.ellipse(hc[0], hc[1], hr[0], Math.max(2.4, hr[1]), ON), R, { bevel: 3, base: 0.62 - melt * 0.04, contrast: 0.5, dome: 0.22 });
    const ex = Math.round(hc[0] + 1), ey = Math.round(hc[1] - 1); eye(L, ex, ey, melt ? 'shut' : 'x', 2, 2, R); eye(L, ex + 4, ey, melt ? 'shut' : 'x', 2, 2, R); mouthOf(L, ex + 1, ey + 4, 3, 1, R);
  });
  for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.d[y * F.w + x] = 0;
  F.finish(); return F;
}
// what stands when the glass is gone: the collar on its legs, a ring of broken glass in it (origin where the belly's middle was)
function collarWreck() {
  const F = new Frame(120, 60, 60, 16), T = (q) => F.P(q);
  F.part((L) => { for (let i = 0; i < 11; i++) { const x = -40 + i * 8 + hash(i, 2) * 3, h = 4 + Math.floor(hash(i, 5) * 11), y = 18 + 9 * Math.sqrt(Math.max(0, 1 - (x / 47) ** 2)) - 2; sculpt(L, [T([x - 3, y]), T([x - 1 + hash(i, 8) * 3, y - h]), T([x + 4, y])], VS, { bevel: 1.2, base: 0.5 + (i & 1) * 0.16, contrast: 0.6 }); } });
  F.part((L) => { burner(L, T, { sway: 0, ember: 0 }); }, { sep: INK });
  F.part((L) => collar(L, T), { sep: BZ[0], sepAll: true });
  rim(F.img, { up: 1 }); F.finish(); return F;
}
// the helm, fallen: turning in the air (0), and lying on its side on the boards with the beak under it (1)
function helmDown(k) {
  const F = new Frame(120, 70, 50, 64), O = F.P([0, k ? -19 : -30]), V = joint(O, k ? 96 : 140, 1), p = { ...BASE, tilt: 0, steam: 0, fin: k ? 30 : -20, beak: k ? [186, 174, 150] : [150, 130, 110] };
  const Vs = { ...V, at: (s, t) => V.at(s - 66, t), st: (x, y) => { const q = V.st(x, y); return [q[0] + 66, q[1]]; }, pts: (l) => l.map((q) => V.at(q[0] - 66, q[1])) };
  F.part((L) => helm(L, Vs, p), { sep: BZ[0], sepAll: true });
  F.part((L) => { const pb = { ...p, tilt: 180 - V.a }; beak(L, Vs, { ...pb, beak: p.beak.map((a) => a + pb.tilt) }); }, { sep: BZ[0], sepAll: true });
  if (k) for (let y = F.oy + 1; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.d[y * F.w + x] = 0;
  rim(F.img, { up: 1 }); F.finish(); return F;
}
// a leg rung by his blade: the hum round the shin, three strengths as it dies away; and the spark where the blade met it
function hum(k) {
  const img = new Img(30, 22), n = k + 1;
  for (let r = 0; r < n; r++) for (const sx of [-1, 1]) for (let a = -62; a <= 62; a += 4) { const x = Math.round(15 + sx * (6 + r * 4) * Math.cos((a * Math.PI) / 180)), y = Math.round(11 + (5 + r * 2.4) * Math.sin((a * Math.PI) / 180)); img.px(x, y, r === 0 ? HS[3] : r === 1 ? HS[2] : HS[1]); img.px(x - sx, y, r === 0 ? HS[2] : HS[1]); }
  img.outline(HS[0]); return img;
}
function ting(k) { const img = new Img(22, 22), r = k ? 9 : 6; for (let i = -r; i <= r; i++) { const c = Math.abs(i) < 3 ? HS[3] : HS[2]; img.px(11 + i, 11, c); img.px(11, 11 + i, c); if (Math.abs(i) < r * 0.6) { img.px(11 + i, 11 + i, HS[2]); img.px(11 + i, 11 - i, HS[2]); } } img.rect(10, 10, 3, 3, HS[3]); img.outline(HS[0]); return img; }
// the discord itself: a ring thrown off the glass
function ringBurst(k) { const r = [34, 54, 72][k], img = new Img(2 * r + 8, 2 * r + 8), c = r + 4; for (let a = 0; a < 360; a += 0.6) { if (k === 2 && Math.floor(a / 12) & 1) continue; const ca = Math.cos((a * Math.PI) / 180), sa = Math.sin((a * Math.PI) / 180); for (let w = 0; w < 3 - k * 0.5; w++) img.px(Math.round(c + (r - w) * ca), Math.round(c + (r - w) * 0.92 * sa), w === 0 ? HS[3] : w === 1 ? HS[2] : HS[1]); } img.outline(HS[0]); return img; }

// ================================================================================================ poses (ticks)
const H = (b, t, s) => ({ b: b || {}, t: t || {}, s: s || {} });
const all = (o) => H(o, o, o);
const f = (dur, p) => ({ dur, p });
// where the horn's mouth is in a pose (for the smear between two)
const mouthAt = (p) => { const q = { ...BASE, ...p }, V = joint([0, 0], 180 - q.tilt, 1), a = q.beak.map((x) => x - q.tilt), J1 = joint(V.at(68, 19), a[0], 2), J2 = joint(J1.at(24, 0), a[1], 2), J3 = joint(J2.at(20, 0), a[2], 2); return J3.at(14, 0); };
function whip(p0, p1, o = {}) { const n = 8, pts = []; for (let i = 0; i <= n; i++) { const t = i / n, q = { tilt: lerp(p0.tilt ?? 0, p1.tilt ?? 0, t), beak: (p0.beak || BASE.beak).map((a, j) => lerp(a, (p1.beak || BASE.beak)[j], t)) }; pts.push(mouthAt(q)); } return { pts, w: o.w || 11, side: o.side ?? 1 }; }
export function anims() {
  const A = {}, TAU = Math.PI * 2;
  // ---- at rest: the liquor breathes, the three drift on their cords, the horn nods, the coals and the bell swing a beat behind
  A.idle = { loop: true, frames: [0, 1, 2, 3, 4, 5].map((i) => f(10, { ph: (i * TAU) / 6, tilt: [0, 0, 1, 1, 0, -1][i], beak: [[100, 84, 76], [100, 85, 77], [101, 86, 79], [101, 86, 79], [100, 85, 77], [99, 84, 76]][i], sway: [0, 1, 1, 0, -1, -1][i], fin: [0, 3, 4, 0, -3, -4][i], ember: 1 + (i & 1), H: H({}, { eyes: i === 4 ? 'shut' : 'dark' }, { mouth: i === 2 || i === 3 ? 1 : 0 }) })) };
  // ---- the walk: the game picks the frame (which leg is in the air, the jolt as a foot comes down); the glass rocks
  // away from the lifted leg and the liquor slops after it
  const W = (o) => ({ ph: 1, bub: 0.6, ...o });
  A.walk = { loop: true, frames: [f(6, W({ tilt: -4, slope: 0.07, sway: -2, fin: -5, beak: [103, 88, 80] })), f(6, W({ tilt: 0, lvl: -20, ph: 2.4, sway: 0, fin: 2, beak: [100, 85, 78] })), f(6, W({ tilt: 4, slope: -0.07, ph: 3.6, sway: 2, fin: 5, beak: [97, 81, 73] })), f(6, W({ ph: 5, sway: 1, fin: -2 })),
    f(6, W({ tilt: 1, ph: 0.4, chop: 2.4, amp: 2, sway: 3, fin: 9, beak: [96, 79, 70], H: H({ at: [2, 5], eyes: 'shut' }, { at: [-21, -2] }, { at: [24, -6], eyes: 'wide' }) }))] };
  // ---- THE NOTE (low): rocked back with the horn lifted, the Bass comes to the glass; then pitched forward and the
  // horn hooked down at the boards and kindled
  const sg0 = { tilt: -5, beak: [112, 100, 92], ph: 1, port: 1, H: H({ at: [12, 3], mouth: 1 }, { mouth: 1 }, { at: [10, -10], mouth: 1 }) };
  const sg1 = { tilt: -9, beak: [124, 114, 106], ph: 1.8, port: 1, steam: 1, slope: 0.06, fin: -8, sway: -2, H: H({ at: [20, 1], pose: 'press', mouth: 1, eyes: 'lit', fix: 1 }, { mouth: 1, pose: 'up' }, { at: [1, -11], mouth: 1 }) };
  const sg3 = { tilt: 9, beak: [72, 44, 22], ph: 3, port: 2, bell: 1, slope: -0.05, fin: 6, sway: 2, H: H({ at: [21, 2], pose: 'press', mouth: 2, eyes: 'blaze', fix: 1 }, { mouth: 1, pose: 'up', eyes: 'lit' }, { at: [0, -11], mouth: 1 }) };
  const sg2 = { tilt: 4, beak: [88, 62, 44], ph: 2.4, port: 2, slope: -0.1, fin: 12, sway: 3, H: sg3.H, smear: whip(sg1, { tilt: 4, beak: [88, 62, 44] }, { side: 1 }) };
  A.sing = { loop: false, frames: [f(7, sg0), f(7, sg1), f(4, sg2), f(8, sg3)] };
  const so = (i) => ({ ...sg3, tilt: 9 + i, beak: [72 - i, 44 - i, 22 - i], bell: 2, chop: 1.6, ph: 3.4 + i * 1.5, glow: 1, fin: i ? 3 : -3, H: H({ at: [21 + i, 2], pose: 'press', mouth: 2, eyes: 'blaze', fix: 1 }, { mouth: 2, pose: 'up', eyes: 'lit' }, { at: [0, -11], mouth: i ? 1 : 2, eyes: 'lit' }) });
  A.song = { loop: true, frames: [f(5, so(0)), f(5, so(1))] };
  // ---- THE DESCANT (high): it dips first, then stretches up with the horn thrust out level and the Soprano at the glass
  const ds1 = { tilt: 6, beak: [86, 66, 52], ph: 1.6, port: 1, slope: -0.06, fin: 6, sway: 2, H: H({ mouth: 1 }, { mouth: 1 }, { at: [28, -8], pose: 'press', mouth: 1, eyes: 'lit', fix: 1 }) };
  const ds3 = { tilt: -8, beak: [80, 68, 60], ph: 3, port: 2, bell: 1, slope: 0.05, fin: -6, sway: -2, H: H({ mouth: 1, eyes: 'lit' }, { mouth: 1, pose: 'up' }, { at: [29, -9], pose: 'press', mouth: 2, eyes: 'blaze', fix: 1 }) };
  A.descant = { loop: false, frames: [f(7, { tilt: 3, beak: [96, 78, 66], ph: 1, port: 1, H: H({ mouth: 1 }, {}, { at: [27, -8], mouth: 1, fix: 1 }) }), f(7, ds1), f(4, { ...ds3, tilt: -4, beak: [92, 80, 70], bell: 0, fin: -12, sway: -3, smear: whip(ds1, { tilt: -4, beak: [92, 80, 70] }, { side: -1 }) }), f(8, ds3)] };
  const dso = (i) => ({ ...ds3, tilt: -8 - i, bell: 2, chop: 1.6, ph: 3.4 + i * 1.5, glow: 1, fin: i ? -3 : 3, H: H({ mouth: i ? 2 : 1, eyes: 'lit' }, { mouth: 2, pose: 'up', eyes: 'lit' }, { at: [29, -9 - i], pose: 'press', mouth: 2, eyes: 'blaze', fix: 1 }) });
  A.descantSong = { loop: true, frames: [f(5, dso(0)), f(5, dso(1))] };
  // the canon: from one note to the other without a breath
  A.canonUp = { loop: false, frames: [f(4, { ...dso(0), tilt: 0, beak: [78, 58, 44], bell: 1, fin: -12, smear: whip(so(0), { tilt: 0, beak: [78, 58, 44] }, { side: -1 }) }), f(5, dso(0))] };
  A.canonDown = { loop: false, frames: [f(4, { ...so(0), tilt: 2, beak: [76, 54, 36], bell: 1, fin: 12, smear: whip(dso(0), { tilt: 2, beak: [76, 54, 36] }, { side: 1 }) }), f(5, so(0))] };
  A.recover = { loop: false, frames: [f(6, { tilt: -3, beak: [108, 94, 84], ph: 4, fin: 8, sway: -2, slope: 0.05, H: all({ mouth: 1 }) }), f(6, { tilt: 1, beak: [98, 82, 74], ph: 5, fin: -4, sway: 1 })] };
  // ---- THE SPIT: the coals blaze and the liquor boils up the neck; rocked far back, the beak lifts and a swelling
  // climbs it; then the whole glass snaps forward and it is spat
  const sp2 = { tilt: -13, bub: 3, beak: [130, 126, 124], swell: [0.6, 1.9, 1], port: 1, steam: 2, glow: 1, lvl: -24, ember: 3, neck: 1, ph: 2.6, slope: 0.1, fin: -10, sway: -3, H: H({ eyes: 'shut', at: [2, 6] }, { at: [-4, -9], pose: 'point', pa: 150, mouth: 2, eyes: 'lit', fix: 1 }, { eyes: 'wide', mouth: 1 }) };
  A.spit = { loop: false, frames: [f(8, { tilt: -4, bub: 1.6, beak: [108, 96, 90], swell: [1.2, 0, 0], steam: 1, lvl: -20, ember: 2, ph: 1, H: H({ mouth: 0 }, { at: [-12, -6], pose: 'up', mouth: 1, fix: 1 }, { mouth: 1 }) }),
    f(8, { tilt: -9, bub: 2.4, beak: [120, 112, 108], swell: [1.7, 1, 0], steam: 1, lvl: -22, ember: 3, neck: 1, ph: 1.8, slope: 0.06, fin: -6, sway: -2, H: H({ eyes: 'shut', at: [2, 5] }, { at: [-7, -8], pose: 'up', mouth: 1, eyes: 'lit', fix: 1 }, { eyes: 'wide' }) }), f(10, sp2)] };
  const st0 = { tilt: 7, bub: 1.2, beak: [125, 129, 133], swell: [0, 0, 2.2], lvl: -15, slope: -0.14, chop: 2, ph: 3.4, fin: 14, sway: 4, ember: 2, H: H({ mouth: 2, at: [5, 3] }, { at: [-2, -7], pose: 'point', pa: 130, mouth: 2, eyes: 'lit', fix: 1 }, { mouth: 2, eyes: 'wide', at: [27, -7] }) };
  A.spat = { loop: false, frames: [f(4, { ...st0, smear: whip(sp2, st0, { side: 1, w: 9 }) }), f(6, { tilt: -6, beak: [114, 104, 96], lvl: -16, slope: 0.1, steam: 3, drops: 2, ph: 4.2, fin: -10, sway: -3, H: all({ mouth: 1 }) }), f(8, { tilt: -1, beak: [102, 86, 78], lvl: -17, ph: 5, drops: 1, fin: 3, sway: 1 })] };
  // ---- THE STAMP: it leans its weight off the leg it lifts, and the three watch where the foot will fall
  const lf = (t, pa, i) => ({ tilt: t + (t < 0 ? -i : i), slope: -t * 0.012, ph: 1 + i * 2, beak: t < 0 ? [106, 92, 82] : [94, 76, 66], fin: (t < 0 ? -6 : 6) + i * 3, sway: t < 0 ? -3 : 3, port: 1, H: H({ pose: 'point', pa, eyes: 'lit', mouth: 1 }, { pose: 'point', pa, eyes: 'lit' }, { pose: 'point', pa, eyes: 'lit', mouth: i }) });
  A.liftF = { loop: true, frames: [f(6, lf(-7, 50, 0)), f(6, lf(-7, 50, 1))] };
  A.liftB = { loop: true, frames: [f(6, lf(7, -50, 0)), f(6, lf(7, -50, 1))] };
  A.brace = { loop: false, frames: [f(10, { lvl: -25, chop: 3, amp: 2.4, ph: 2, bub: 1.6, steam: 2, fin: 15, sway: 4, beak: [90, 70, 58], H: H({ at: [2, 8], eyes: 'shut', mouth: 2, fix: 1 }, { at: [-21, 1], eyes: 'shut', mouth: 2, fix: 1 }, { at: [24, -3], eyes: 'wide', mouth: 2, fix: 1 }) }),
    f(30, { lvl: -18, chop: 1, ph: 3.2, fin: -5, sway: -1, beak: [102, 88, 82], H: H({ eyes: 'shut', mouth: 1 }, { eyes: 'x' }, { eyes: 'shut', mouth: 1 }) })] };
  // ---- at half its life: the glass cracks and they shriek, the horn flung straight up
  const scream = (i) => ({ tilt: i ? 1 : -1, beak: [170 + i * 2, 178 + i * 2, 184 + i * 2], bell: 2, port: 2, glow: 1, chop: 2, ph: 1 + i * 2.2, steam: 3, fin: i ? 8 : -8, sway: i ? 2 : -2, H: all({ pose: 'up', mouth: 2, eyes: 'blaze' }) });
  A.shriek = { loop: false, frames: [f(6, { tilt: -7, beak: [116, 108, 104], ph: 0.6, slope: 0.12, fin: -12, sway: -3, steam: 2, H: all({ eyes: 'wide', mouth: 1 }) }), f(5, { tilt: 5, beak: [84, 64, 52], ph: 1.4, slope: -0.12, fin: 10, sway: 3, H: all({ pose: 'ears', eyes: 'wide', mouth: 2 }) }),
    f(4, { ...scream(0), beak: [150, 160, 170], bell: 1, smear: whip({ tilt: 5, beak: [84, 64, 52] }, { tilt: -1, beak: [150, 160, 170] }, { side: -1 }) }), f(6, scream(0))] };
  A.shriekLoop = { loop: true, frames: [f(5, scream(1)), f(5, scream(0))] };
  // ---- THE CHORUS: arms up, eyes lit, the horn straight up at the vault
  const ch = (i) => ({ tilt: 0, beak: [170 - i, 178 - i, 184 - i], bell: 2, port: 2, glow: 1, chop: 1.5, ph: 2 + i * 2, fin: i ? 4 : -4, H: all({ pose: 'up', mouth: 2 - (i & 1), eyes: 'blaze' }) });
  const ch0 = { tilt: -4, beak: [128, 136, 144], ph: 1, port: 1, slope: 0.05, fin: -6, H: all({ pose: 'up', mouth: 1, eyes: 'lit' }) };
  A.chorus = { loop: false, frames: [f(8, ch0), f(5, { ...ch(0), beak: [160, 170, 178], bell: 1, glow: 0, smear: whip(ch0, { tilt: 0, beak: [160, 170, 178] }, { side: -1, w: 8 }) }), f(6, ch(0))] };
  A.chorusLoop = { loop: true, frames: [f(6, ch(1)), f(6, ch(0))] };
  // ---- struck hard: knocked back in its collar, the three thrown against the far glass
  A.hurt = { loop: false, frames: [f(4, { tilt: -10, slope: 0.2, chop: 2, ph: 2, beak: [118, 108, 104], fin: -15, sway: -4, steam: 2, H: H({ at: [-3, 3], eyes: 'shut', mouth: 2 }, { at: [-25, -4], eyes: 'shut', mouth: 2 }, { at: [19, -8], eyes: 'wide', mouth: 2 }) }),
    f(5, { tilt: 4, slope: -0.1, chop: 1, ph: 3, beak: [92, 72, 62], fin: 9, sway: 3, H: all({ eyes: 'shut', mouth: 1 }) }), f(6, { tilt: -1, ph: 4, beak: [102, 86, 78], fin: -3, sway: -1 })] };
  // ---- a leg rung by his blade: the brass hums up through the collar and they clap their hands to their heads
  A.wince = { loop: true, frames: [f(5, { tilt: 1, chop: 2.2, ph: 1, beak: [98, 80, 72], fin: 6, sway: 1, H: all({ pose: 'ears', eyes: 'shut', mouth: 1 }) }), f(5, { tilt: -1, chop: 2.2, ph: 2.6, beak: [101, 84, 76], fin: -6, sway: -1, H: H({ pose: 'ears', eyes: 'shut', mouth: 2 }, { pose: 'ears', eyes: 'wide', mouth: 1 }, { pose: 'ears', eyes: 'shut', mouth: 1 }) })] };
  // ---- THE DISCORD: all three legs ringing at once. The song is drowned: it lurches, the horn falls, and it hangs
  // slumped on its legs with the three floating senseless, until they come to and scream it upright again
  const limp = (i) => ({ tilt: 14 - i, beak: [52 + i * 3, 24 + i * 3, 6 + i * 3], ph: 1 + i * 3, chop: 1, steam: 1, fin: i ? 5 : -5, sway: i ? 2 : -2, bub: 0.2, ember: 1, H: H({ at: [0, -3 - i], pose: 'limp', eyes: 'x', mouth: 1, fix: 1 }, { at: [-22, -9 + i], pose: 'limp', eyes: 'x', mouth: 1, fix: 1 }, { at: [23, -10 - i], pose: 'limp', eyes: 'x', mouth: 1, fix: 1 }) });
  A.discord = { loop: false, frames: [f(5, { tilt: -8, beak: [128, 120, 116], chop: 3, amp: 2.4, ph: 1, steam: 3, fin: -15, sway: -4, slope: 0.14, H: all({ pose: 'ears', eyes: 'wide', mouth: 2 }) }),
    f(6, { tilt: 10, beak: [72, 50, 36], chop: 3, ph: 2.4, steam: 2, fin: 15, sway: 4, slope: -0.16, H: all({ pose: 'ears', eyes: 'shut', mouth: 2 }), smear: whip({ tilt: -8, beak: [128, 120, 116] }, { tilt: 10, beak: [72, 50, 36] }, { side: 1 }) }), f(8, { ...limp(0), tilt: 15, beak: [58, 30, 10], fin: 8 })] };
  A.discordLoop = { loop: true, frames: [f(10, limp(0)), f(10, limp(1))] };
  A.rouse = { loop: false, frames: [f(6, { tilt: 7, beak: [78, 58, 46], ph: 1, chop: 1.5, H: all({ eyes: 'wide', mouth: 1 }) }), f(7, { tilt: -6, beak: [122, 114, 110], ph: 2.2, port: 2, steam: 2, fin: -10, sway: -3, slope: 0.08, H: all({ pose: 'up', eyes: 'blaze', mouth: 2 }) }), f(7, { tilt: 0, beak: [102, 86, 78], ph: 3.4, fin: 4, sway: 1, H: all({ mouth: 1 }) })] };
  // ---- the end: the cracks run all over it, it thrashes in its collar, the liquor goes out of it in jets and what is
  // left blazes white. (The game bursts it on the last frame.)
  const pan = (m) => all({ pose: 'press', eyes: 'wide', mouth: m });
  A.death = { loop: false, own: true, frames: [f(8, { cr: 2, tilt: -9, beak: [132, 122, 112], chop: 3, amp: 2.2, ph: 1, steam: 3, fin: -15, sway: -4, slope: 0.16, bub: 2, H: pan(2) }), f(8, { cr: 2, tilt: 9, beak: [70, 48, 36], chop: 3, ph: 2.4, steam: 3, fin: 15, sway: 4, slope: -0.16, bub: 2.4, H: all({ pose: 'ears', eyes: 'wide', mouth: 2 }) }),
    f(8, { cr: 3, tilt: -6, beak: [118, 104, 92], lvl: -10, chop: 3, ph: 3.6, steam: 3, fin: -12, sway: -3, bub: 3, glow: 1, ember: 3, H: pan(2) }), f(8, { cr: 3, tilt: 5, beak: [64, 38, 16], lvl: -5, chop: 2, ph: 4.8, steam: 2, fin: 10, sway: 3, bub: 3, glow: 2, ember: 3, H: all({ pose: 'up', eyes: 'blaze', mouth: 2 }) }),
    f(6, { cr: 3, tilt: -2, beak: [60, 32, 10], lvl: -2, chop: 3, ph: 6, steam: 3, bub: 3, glow: 3, ember: 3, port: 2, H: all({ pose: 'up', eyes: 'blaze', mouth: 2 }) }), f(6, { cr: 3, tilt: 2, beak: [58, 30, 8], lvl: 0, chop: 3, ph: 7.2, steam: 3, bub: 3, glow: 3, ember: 3, port: 2, fin: 8, H: all({ pose: 'ears', eyes: 'blaze', mouth: 2 }) })] };
  return A;
}

export function bake() {
  const atlas = new Atlas(2048), A = anims(), meta = { kinds: { lab: {} } }, seen = new Map(), preview = []; let n = 0;
  const still = (name, src, group, ox, oy) => { const img = src.img || src, X = src.img ? src.ox : ox, Y = src.img ? src.oy : oy; atlas.add(name, img, { ox: X, oy: Y }); preview.push({ img, ox: X, oy: Y, anim: group || name, i: '' }); };
  const mouths = {};
  for (const [name, an] of Object.entries(A)) {
    const m = (meta.kinds.lab[name] = { frames: [], dur: an.frames.map((q) => q.dur), loop: !!an.loop });
    an.frames.forEach((fr, i) => {
      const key = JSON.stringify(fr.p); let hit = seen.get(key);
      if (!hit) {
        const r = drawBody(fr.p), k = `ch_${n++}`; atlas.add(k, r.img, { ox: r.ox, oy: r.oy }); hit = { key: k, img: r.img, ox: r.ox, oy: r.oy, mouth: r.mouth };
        if (!an.own) { const c = drawBody({ ...fr.p, cr: 1 }), ov = new Img(r.img.w, r.img.h); for (let j = 0; j < ov.d.length; j++) if (c.img.d[j] !== r.img.d[j] && c.img.d[j] >>> 24) ov.d[j] = c.img.d[j]; atlas.add(k + 'k', ov, { ox: r.ox, oy: r.oy }); hit.crk = c.img; }
        seen.set(key, hit);
      }
      m.frames.push(hit.key); preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: name, i }); if (hit.crk && i === 0) preview.push({ img: hit.crk, ox: hit.ox, oy: hit.oy, anim: name + ' cracked', i });
      (mouths[name] || (mouths[name] = [])).push(hit.mouth.map(Math.round));
    });
  }
  // where the horn's mouth is when each note leaves it (the game reads these as it did before)
  meta.kinds.lab.mouth = { spit: mouths.spat[0], song: mouths.song[0], descant: mouths.descantSong[0], chorus: mouths.chorusLoop[0] };
  for (const far of [false, true]) { const nm = far ? 'F' : '';
    for (let i = 0; i < NA; i++) { still(`thigh${nm}_${i}`, thigh((360 * i) / NA, far), 'thigh' + nm); still(`shin${nm}_${i}`, shin((360 * i) / NA, far), 'shin' + nm); }
    still('knee' + nm, knee(far), 'joints'); still('foot' + nm, foot(false, far), 'joints'); still('footUp' + nm, foot(true, far), 'joints'); }
  still('hip', hipBall(), 'joints');
  for (let i = 0; i < 16; i++) still('glob_' + i, glob((360 * i) / 16), 'glob');
  for (let k = 0; k < 3; k++) for (const fl of [0, 1]) { const img = puddle(k, fl); still(`pud_${k}${fl ? 'b' : ''}`, img, 'puddles', img.w >> 1, 10); }
  for (let k = 0; k < 3; k++) { still('wave_' + k, wave(k), 'note', 6, 42); still('hoop_' + k, hoop(k), 'note', 20, 16); }
  for (let k = 0; k < 2; k++) { still('puff_' + k, puff(k), 'note', 6, 6); still('mark_' + k, mark(k), 'chorus', 21, 7); still('ting_' + k, ting(k), 'discord', 11, 11); }
  for (let k = 0; k < 4; k++) still('pillar_' + k, pillar(k), 'chorus', 18, 206);
  for (let k = 0; k < 3; k++) { still('flare_' + k, flare(k), 'flare', 17, 77); still('hum_' + k, hum(k), 'discord', 15, 11); const rb = ringBurst(k); still('ring_' + k, rb, 'discord', rb.w >> 1, rb.h >> 1); still('splash_' + k, splash(k), 'death'); }
  for (let i = 0; i < 8; i++) still('shard_' + i, shard((360 * i) / 8), 'shards');
  for (const c of ['b', 't', 's']) for (let k = 0; k < 4; k++) still(`hom${c}_${k}`, fallen(c, k), 'fallen');
  still('wreck', collarWreck(), 'death'); still('helm_0', helmDown(0), 'death'); still('helm_1', helmDown(1), 'death');
  return { atlas, meta, preview };
}

// node tools/art/bosses/lab.mjs [clip prefix | 'parts'] [scale]   (OUT=<dir>): a contact sheet of the poses, and the audit
if (process.argv[1] && process.argv[1].endsWith('bosses/lab.mjs')) {
  const out = process.env.OUT || '/tmp/out/', only = process.argv[2], sc = +(process.argv[3] || 2), { preview, atlas } = bake();
  const body = preview.filter((p) => p.i !== ''), parts = preview.filter((p) => p.i === '');
  if (only === 'parts') { let k = 0; contact(parts.filter((p) => !/thigh|shin/.test(p.anim) || k++ % 8 === 0), { cols: 10, cell: [150, 230], origin: [75, 210], title: 'THE CHOIR: PARTS' }).save(out + 'boss_lab_parts.png', sc); }
  else { const fr = body.filter((p) => (only ? p.anim.startsWith(only) : !/cracked/.test(p.anim))); contact(fr, { cols: 6, cell: [250, 240], origin: [112, 150], title: 'THE HOMUNCULUS CHOIR' }).save(out + 'boss_lab' + (only ? '_' + only.replace(/\W/g, '') : '') + '.png', sc); console.log(fr.length, 'frames'); }
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  const au = Object.values(anims()).flatMap((an) => an.frames.map((q) => drawBody({ ...q.p, audit: 1 }).au)); console.log('audit of', au.length, 'poses before the outline: off the master ramps', au.reduce((n, q) => n + q.off, 0), [...new Set(au.flatMap((q) => q.offs))].join(' '), '| soft', au.reduce((n, q) => n + q.soft, 0), '| orphan pixels, worst pose', Math.max(...au.map((q) => q.orphan)), '| largest flat run', Math.max(...au.map((q) => q.flat)), 'px');
}
