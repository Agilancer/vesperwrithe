// The Gallowswood's forge: how a tree, a bough, a root and a mass of leaves are drawn, near and far.
//   Limbs  a skeleton grown bend by bend (radius shared out at each fork, the bole thrown aside by the limb it bears) is
//          laid into a buffer that knows, for every pixel, which limb it is, how far along, how far across and which way it
//          faces; only then is it lit (the moon, upper right), barked along its own length, and its colours banded.
//   Leaves hand-cut sprays (SPRAY) laid back to front over round lobes: one tone a spray, its upper edge a step up, its
//          under edge a step down, the shade under a lobe left quiet.
//   Tidy   no lone pixels: a pixel whose colour none of its neighbours share takes theirs.
// Everything is seeded; nothing is rotated, scaled or blended. Master ramps only: callers pass them.
import { Img, hash, rng, clamp, lerp, vnoise } from './px.mjs';

export const mod = (a, n) => ((a % n) + n) % n;
export const LX = 0.62, LY = -0.62, LZ = 0.48;
const { sin, cos, abs, max, min, floor, ceil, sqrt, PI, hypot, round } = Math;
export const TAU = PI * 2;
const ss = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- the buffer
export class Buf {
  constructor(w, h, wrap = false) {
    this.w = w; this.h = h; this.wrap = wrap; const n = w * h; this.id = new Int16Array(n); this.z = new Float32Array(n).fill(-1e9);
    for (const k of ['a', 's', 'r', 'nx', 'ny', 'nz']) this[k] = new Float32Array(n);
    this.limbs = [null]; this.clip = null;   // clip(x, y): false where nothing may be laid (under the ground)
  }
  at(x, y) { if (y < 0 || y >= this.h) return -1; if (this.wrap) x = mod(x, this.w); else if (x < 0 || x >= this.w) return -1; return y * this.w + x; }
  limb(o) { this.limbs.push(o); return this.limbs.length - 1; }
  // one bead of a limb: its centre, radius, heading; parent: the limb it grows from while within `collar` of its root
  bead(x, y, r, dx, dy, s, id, z, parent = 0, collar = 0) {
    const R = max(0, ceil(r - 0.5)), cx = floor(x), cy = floor(y), ex = -dy, ey = dx, rr = max(r, 0.5);
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
      const ox = cx + i + 0.5 - x, oy = cy + j + 0.5 - y; if (R && ox * ox + oy * oy > r * r) continue;
      const X = cx + i, Y = cy + j; if (this.clip && !this.clip(X, Y)) continue;
      const q = this.at(X, Y); if (q < 0) continue;
      const a = clamp((ox * ex + oy * ey) / rr, -1, 1), nz = sqrt(max(0, 1 - a * a)), nx = ex * a, ny = ey * a;
      if (parent && s < collar && this.id[q] === parent) {   // still inside the limb that bears it: the two forms run together
        const k = ss(s / collar) * (1 - hypot(ox, oy) / (rr + 0.01) * 0.6); this.nx[q] = lerp(this.nx[q], nx, k); this.ny[q] = lerp(this.ny[q], ny, k); this.nz[q] = lerp(this.nz[q], nz, k); continue;
      }
      if (z < this.z[q]) continue;
      this.id[q] = id; this.z[q] = z; this.a[q] = a; this.s[q] = s; this.r[q] = rr; this.nx[q] = nx; this.ny[q] = ny; this.nz[q] = nz;
    }
  }
}

// ---------------------------------------------------------------- growing
// limb(B, o): x, y, ang (0 east, -PI/2 up), r, r1, len; gnarl (how far it wanders off its heading, radians), kink (how
// sharply it elbows and how often: [radians, px between]), pull [angle, strength] (what it grows toward), z, parent, tex.
// The wander and the elbows are held about the heading, so a limb is crooked but never curls up. Returns its beads.
export function limb(B, R, o) {
  const id = B.limb(o), seed = o.seed ?? floor(R() * 1e6), P = []; let { x, y } = o, head = o.ang; const r0 = o.r, r1 = o.r1 ?? r0 * 0.4, L = o.len, g = o.gnarl ?? 0.2, K = o.kink, pw = o.pw ?? 1, sway = o.sway ?? 24;
  let next = K ? K[1] * (0.4 + R() * 0.8) : 1e9, side = o.side ?? (R() < 0.5 ? -1 : 1), z0 = 0, z1 = 0; o.seed = seed;
  for (let s = 0; s < L; s++) {
    const t = s / L, r = r1 + (r0 - r1) * Math.pow(1 - t, pw) + (o.swell ? o.swell(s, t) : 0);
    if (s > next) { side = -side; z1 = side * K[0] * (0.55 + R() * 0.75); next = s + K[1] * (0.6 + R() * 0.9); }
    z0 += clamp(z1 - z0, -0.16, 0.16); if (K && s > next - 4) z1 *= 0.8;
    if (o.pull) head += (mod(o.pull[0] - head + PI, TAU) - PI) * o.pull[1];
    if (o.bend) head += o.bend(s, t);
    const ang = head + (vnoise(s / sway, seed * 0.37, seed % 1013) - 0.5) * 2 * g * min(1, s / 12) + z0;
    P.push([x, y, r, ang, s]); B.bead(x, y, r, cos(ang), sin(ang), s, id, (o.z ?? 0) + (o.zt ?? 0) * t, o.parent || 0, o.collar || 0);
    x += cos(ang); y += sin(ang); if (o.stop && o.stop(x, y)) break;
  }
  P.id = id; P.o = o; return P;
}
// a limb laid along points set by hand: [[x, y, r], ...], a smooth curve through them
export function along(B, pts, o = {}) {
  const id = B.limb(o), P = [], p = (i) => pts[clamp(i, 0, pts.length - 1)]; let s = o.s0 || 0; o.seed = o.seed ?? 7;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = p(i - 1), b = p(i), c = p(i + 1), d = p(i + 2), n = max(1, ceil(hypot(c[0] - b[0], c[1] - b[1]) * 1.15)), cr = (k, t) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
    for (let k = 0; k < n; k++) { const t = k / n, x = cr(0, t), y = cr(1, t), dx = cr(0, t + 0.02) - x, dy = cr(1, t + 0.02) - y, m = hypot(dx, dy) || 1, r = max(0.4, lerp(b[2], c[2], t)) + (o.swell ? o.swell(s) : 0); P.push([x, y, r, Math.atan2(dy, dx), s]); B.bead(x, y, r, dx / m, dy / m, s, id, (o.z ?? 0) + (o.zt ?? 0) * s, o.parent || 0, o.collar || 0); s += P.length > 1 ? hypot(x - P[P.length - 2][0], y - P[P.length - 2][1]) : 0; }
  }
  P.id = id; P.o = o; return P;
}
// a branch system from a point. o.lv how many more orders of branch; returns every tip
export function branch(B, R, x, y, ang, r, len, lv, o, parent = 0, pr = 0, tips = []) {
  const P = limb(B, R, { x, y, ang, r, r1: max(0.45, r * (lv ? 0.4 : 0.2)), len, gnarl: o.gnarl, kink: o.kink && [o.kink[0], max(6, o.kink[1] * (0.4 + 0.6 * min(1, len / (o.len0 || 100))))], pull: o.pull, parent, collar: pr * 1.05, z: (o.z ?? 0) + (R() - 0.5) * 0.8, tex: o.tex, sway: max(8, min(24, len / 3)), pw: 0.9, swell: o.butt && !parent ? (s) => r * o.butt * Math.exp(-((s / (r * 2.6)) ** 1.5)) : null });
  const n = P.length; if (n < 2) return tips;
  if (lv > 0 && len > (o.minLen ?? 6)) {
    let side = R() < 0.5 ? -1 : 1; const kids = o.kids ?? 3, from = o.bare ?? 0.28;
    for (let k = 0; k < kids; k++) {
      const t = clamp(from + (1 - from) * ((k + 0.25 + R() * 0.5) / kids), 0, 0.97), q = P[floor(t * (n - 1))]; side = R() < 0.2 ? side : -side;
      branch(B, R, q[0], q[1], q[3] + side * (0.5 + R() * 0.6) * (o.spread ?? 1), max(0.5, q[2] * (0.52 + R() * 0.26)), len * (0.42 + R() * 0.32) * (1 - t * 0.35), lv - 1, o, P.id, q[2], tips);
    }
  }
  const e = P[n - 1]; tips.push({ x: e[0], y: e[1], ang: e[3], lv, r: e[2] }); if (lv === 0 && n > 14) { const m = P[floor(n * 0.55)]; tips.push({ x: m[0], y: m[1], ang: m[3], lv, r: m[2] }); }
  return tips;
}
// the roots of a bole standing at (x, g), its foot r wide each way: each leaves it above the ground, comes down its side,
// runs out over the ground with a knuckle or two, and dives. o: n how many, reach, tex, parent, ground(x)
// (o.lip: { s, at, drop }: the ground ends `at` px out on side s; a root that reaches it turns down over the edge and hugs the face)
export function rootFlare(B, R, x, g, r, o = {}) {
  const n = o.n ?? 5, tex = o.tex || 'oak', gy = o.ground || (() => g), lip = o.lip, over = (p) => { const u = lip ? (p[0] - x) * lip.s - lip.at : 0; return u > 0 ? [x + lip.s * (lip.at + min(5, u * 0.22)), p[1] + min(lip.drop, u * 1.05), p[2] * (1 - 0.3 * min(1, u / 40))] : p; };
  for (let k = 0; k < n; k++) {
    const u = n === 1 ? 0 : (k / (n - 1)) * 2 - 1 + (R() - 0.5) * 0.2, side = u < 0 ? -1 : 1, e = min(1, abs(u)), rr = r * (0.3 + 0.16 * R()) * (1.1 - e * 0.25), up = r * (0.7 + 1.1 * e + R() * 0.5), reach = r * (0.25 + e * (1.5 + R() * 1.5)) * (o.reach ?? 1);
    const X = (t) => x + u * r * 0.5 + side * reach * t, Y = (t, lift) => gy(X(t)) - lift, hump = R() * rr * 0.5;
    along(B, [[x + u * r * 0.42, g - up * 1.5, rr * 0.9], [x + u * r * 0.6, g - up * 0.8, rr], [X(0.22), Y(0.22, up * 0.32), rr * 0.95], [X(0.5), Y(0.5, rr * 0.45 + hump * 0.4), rr * 0.8], [X(0.78), Y(0.78, rr * 0.1 + hump), rr * 0.6], [X(1), Y(1, -rr * 0.5), rr * 0.4]].map(over), { z: 1.2 + (1 - e) * 0.5, parent: o.parent || 0, collar: up * 0.75, tex, seed: 40 + k * 7 + floor(R() * 99) });
    if (e > 0.5 && R() < 0.6) along(B, [[X(0.35), Y(0.35, up * 0.12 + rr * 0.3), rr * 0.55], [X(0.55), Y(0.55, rr * 0.2), rr * 0.5], [X(0.8), Y(0.8, -rr * 0.3), rr * 0.3]].map(over), { z: 1.9, tex, seed: 90 + k });
  }
}

// ---------------------------------------------------------------- bark
// steps to add to a limb's light at (s along, a across, r its radius there): fissures that run with the grain, wander,
// split and close; the plates between them broken across here and there; broad places of rest. k: the kind
const TEX = {
  oak: { w: 4.6, h: 15, core: 0.2, crack: 0.5, wob: 1.5, rest: 0.34 }, pine: { w: 5.4, h: 8, core: 0.2, crack: 1, wob: 0.8, rest: 0.2 }, yew: { w: 6.6, h: 60, core: 0.16, crack: 0, wob: 2.6, rest: 0.3 },
  thorn: { w: 3.6, h: 9, core: 0.2, crack: 0.5, wob: 1.6, rest: 0.4 }, alder: { w: 6, h: 22, core: 0.16, crack: 0.25, wob: 1.2, rest: 0.45 }, willow: { w: 4.2, h: 26, core: 0.24, crack: 0.2, wob: 2.4, rest: 0.25 }, char: { w: 5, h: 7, core: 0.18, crack: 1, wob: 0.7, rest: 0.15 }, root: { w: 3.8, h: 12, core: 0.2, crack: 0.25, wob: 1.8, rest: 0.4 },
};
export function bark(kind, s, a, r, seed) {
  const T = TEX[kind]; if (!T || r < 2.6) return 0;
  const th = Math.asin(clamp(a, -1, 1)) * r, w = min(T.w, r * 0.8), X = (th + (vnoise(s / 17, seed * 3.1, seed) - 0.5) * T.wob * 3.2 + (vnoise(s / 6.5, th / 9 + 40, seed + 5) - 0.5) * T.wob * 1.6) / w + 60, c = floor(X), f = X - c;
  const quiet = vnoise(s / 21 + 9, th / 8 + 20, seed + 9);   // where the bark lies smooth
  if (f < T.core) return quiet < T.rest ? (f < T.core * 0.55 ? -1 : 0) : f < T.core * 0.75 ? -2 : -1;
  if (T.crack) { const q = (s + hash(c, 3, seed) * T.h * 2) / (T.h * (0.7 + hash(c, 5, seed) * 0.7)), qi = floor(q), qf = (q - qi) * T.h; if (hash(c, qi, seed + 2) < T.crack && qf < 1) return -1; if (qf >= 1 && qf < 2.1 && hash(c, qi, seed + 2) < T.crack * 0.7) return 1; }
  return f > 0.72 && quiet > T.rest ? 0.75 : 0;
}

// ---------------------------------------------------------------- lighting the buffer
// skins: { tex: { R: ramp, b: base step, amp } }; o.rim: the moon's edge colour by step; o.moss: { R, amt } on upper faces
export function light(B, img, skins, o = {}) {
  const { w, h } = B, [ofx, ofy] = o.off || [0, 0], lx = o.lx ?? LX, ly = o.ly ?? LY, lz = o.lz ?? LZ;
  const on = (x, y) => { const q = B.at(x, y); return q >= 0 && B.id[q] > 0; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const q = y * w + x, id = B.id[q]; if (!id) continue; const L = B.limbs[id], S = skins[L.tex] || skins.all, r = B.r[q], a = B.a[q], N = S.R.length - 1;
    const l = B.nx[q] * lx + B.ny[q] * ly + B.nz[q] * lz; let t = S.b + (l - 0.3) * (S.amp ?? 2.6);
    if (r >= 2.6 && !S.flat) t += bark(L.tex, B.s[q], a, r, (L.seed ?? id) % 997) * (S.bark ?? 1) + (vnoise((x + ofx) / 15, (y + ofy) / 21, 77) - 0.5) * 0.9;
    // what stands nearer the moon throws its shade down on what is behind it
    if (o.cast !== false) for (let k = 2; k <= 5; k++) { const p = B.at(x + k, y - k - 1); if (p >= 0 && B.id[p] && B.id[p] !== id && B.z[p] > B.z[q] + 0.35 && B.r[p] > 1.5) { t -= 1.2; break; } }
    if (o.fade) t += o.fade(x, y);
    let c = S.R[clamp(round(t), 0, N)];
    if (o.moss && r >= 2 && L.tex !== 'char') { const up = -B.ny[q] + 0.25 * B.nx[q], m = vnoise((x + ofx) / 9, (y + ofy) / 7, 313) + up * 0.42 - (o.moss.cut ?? 0.86); if (m > 0) c = o.moss.R[clamp(round((o.moss.b ?? 2) + (l - 0.3) * 2.4 + (hash(x >> 1, y, 9) < 0.25 ? -1 : 0)), 0, o.moss.R.length - 1)]; }
    // the limb's own edges: dark away from the moon, a thin lit rim toward it
    const E = !on(x + 1, y) || !on(x, y - 1), D = !on(x - 1, y) || !on(x, y + 1);
    if (r > 1.6 && o.edge !== false && !(o.bare && o.bare(x, y))) { if (E && l > 0.35 && S.rim && !(D && l < 0.5)) c = S.rim; else if (D && l < 0.25) c = S.R[0]; }
    if (r <= 1.6) c = S.R[clamp(round(S.b - 1 + (l > 0.5 ? 1 : 0) + (o.fade ? o.fade(x, y) : 0)), 0, N)];
    // where a limb passes in front of another: a dark seam on the one behind
    if (o.seam !== false && r > 2) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = B.at(x + i, y + j); if (p >= 0 && B.id[p] && B.id[p] !== id && B.z[p] > B.z[q] + 0.5 && B.s[p] > (B.limbs[B.id[p]].collar || 0)) { c = S.R[0]; break; } }
    img.px(x, y, c);
  }
  return img;
}

// ---------------------------------------------------------------- leaves
// Sprays, cut by hand: # leaf, + the leaf's lit edge where the spray is in the light, - its under edge
const cut = (s) => { const r = s.trim().split('\n').map((l) => l.trim()); return { w: max(...r.map((l) => l.length)), h: r.length, r }; };
export const SPRAY = {
  oak: [`
    ..++.....
    .+##++.+.
    +######++
    ########+
    .#-###-#.
    ..-.--...`, `
    ....++...
    .++.##+..
    +##+####+
    -########
    .--##-##.
    ....-..-.`, `
    .++..
    +##++
    ####+
    -###.
    .--..`, `
    ...+++..
    .+####+.
    +#######
    ##-###-.
    .-..-...`, `
    ..+..
    .+#++
    +###+
    .-#-.`].map(cut),
  small: [`
    .+.
    +#+
    -#.`, `
    ++..
    ##++
    .-#.`, `
    .++
    ##+
    .-.`, `
    +.+
    ###
    .-.`].map(cut),
  birch: [`
    .+..+
    +#.+#
    .#+#.
    #.#.-
    ..-..`, `
    ..+.
    +.#+
    #+#.
    .#.#
    .-..`, `
    +..
    #+.
    .#+
    -.#`].map(cut),
  fir: [`
    .....+++.
    ..+++###+
    +#######.
    .-#-##-..
    ...-.-...`, `
    ...++++
    +++###.
    .-##-..
    ..-....`].map(cut),
  thorn: [`
    .+.+.
    +###+
    .#-#.
    -...-`, `
    +.+.
    ##++
    -#..`].map(cut),
  ivy: [`
    .+.
    +#+
    ##.
    .-.`, `
    ++.
    ##+
    .#-`].map(cut),
};
export function spray(img, S, x, y, R, t, o = {}) {
  const N = R.length - 1, c = R[clamp(t, 0, N)], hi = R[clamp(t + 1, 0, N)], lo = R[clamp(t - 1, 0, N)], x0 = round(x - S.w / 2), y0 = round(y - S.h / 2), W = o.wrap ? img.w : 0;
  for (let j = 0; j < S.h; j++) for (let i = 0; i < S.r[j].length; i++) { const k = S.r[j][o.flip ? S.w - 1 - i : i]; if (!k || k === '.') continue; let X = x0 + i; const Y = y0 + j; if (W) X = mod(X, W); if (o.clip && !o.clip(X, Y)) continue; img.px(X, Y, k === '+' ? (o.dull ? c : hi) : k === '-' ? lo : c); }
}
// A mass of leaves: lobes [{ x, y, rx, ry, z }]. Sprays cover each lobe's near face, the far lobes first, a lobe's foot
// before its head; a spray's tone is how its place on the lobe faces the moon, less what the lobe is under. o: kind,
// R (ramp), b (base), den, amp, stray (loose sprays off the edge), wrap, clip, holes (0..1: sky between the sprays)
export function leaves(img, rnd, lobes, o) {
  const K = SPRAY[o.kind || 'oak'], small = SPRAY[o.stray || 'small'], R = o.R, b = o.b ?? 2, amp = o.amp ?? 2.4, den = o.den ?? 1, items = [];
  for (const L of lobes) {
    const n = max(3, round((L.rx * L.ry * PI) / 26 * den));
    for (let k = 0; k < n; k++) {
      // spread evenly over the lobe (a sunflower's spiral), shaken
      const q = sqrt((k + 0.5) / n), th = k * 2.39996 + rnd() * 0.7, u = q * cos(th), v = q * sin(th), nz = sqrt(max(0, 1 - q * q)), x = L.x + u * L.rx, y = L.y + v * L.ry;
      if (o.holes && vnoise(x / 11, y / 8, 555) < o.holes) continue;
      const l = u * LX + v * LY * 1.15 + nz * LZ, under = clamp((v - 0.15) * 1.4); let t = b + (l - 0.32) * amp - under * 0.8 + (L.t || 0) + (rnd() - 0.5) * 0.5;
      items.push({ x, y, z: (L.z || 0) + nz * 0.5 - v * 0.55, t: round(t), l, big: q < 0.86 });
    }
    const m = round((L.rx + L.ry) * 0.16 * (o.fringe ?? 1)); for (let k = 0; k < m; k++) { const th = rnd() * TAU, e = 1.04 + rnd() * 0.16; items.push({ x: L.x + cos(th) * L.rx * e, y: L.y + sin(th) * L.ry * e, z: (L.z || 0) - 0.6, t: round(b + (cos(th) * LX + sin(th) * LY) * amp * 0.6 + (L.t || 0) - 0.4), l: 0, big: false }); }
  }
  items.sort((p, q) => p.z - q.z);
  for (const i of items) { const set = i.big ? K : small; spray(img, set[floor(rnd() * set.length)], i.x, i.y, R, i.t, { flip: rnd() < 0.5, dull: i.l < 0.05, wrap: o.wrap, clip: o.clip }); }
  return img;
}
// lobes for a crown from its tips: neighbouring tips share a lobe
export function lobesOf(tips, rnd, o = {}) {
  const out = [], min2 = (o.gap ?? 13) ** 2;
  for (const t of tips) { if (out.some((l) => (l.x - t.x) ** 2 + ((l.y - t.y) * 1.3) ** 2 < min2)) continue; const r = (o.r ?? 12) * (0.72 + rnd() * 0.62); out.push({ x: t.x, y: t.y - r * 0.2, rx: r, ry: r * (o.flat ?? 0.64), z: rnd() * 2, t: (rnd() - 0.5) * 0.7 }); }
  return out;
}

// ---------------------------------------------------------------- tidying
// plug: a gap in the leaves under n pixels is closed with c (sky through a pinhole reads as noise)
export function plug(img, n, c) { const { w, h } = img, seen = new Uint8Array(w * h); for (let p = 0; p < w * h; p++) { if (seen[p] || img.d[p] >>> 24) continue; const L = [p]; seen[p] = 1; let open = false; for (let i = 0; i < L.length; i++) { const x = L[i] % w, y = (L[i] / w) | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) { open = true; continue; } const q = Y * w + X; if (!seen[q] && !(img.d[q] >>> 24)) { seen[q] = 1; L.push(q); } } } if (!open && L.length < n) for (const q of L) img.d[q] = c; } return img; }
// crumbs: what hangs loose of everything else and is under n pixels goes (a leaf off its spray reads as dirt on the moon)
export function crumbs(img, n = 6, wrap = false) { const { w, h } = img, seen = new Uint8Array(w * h); for (let p = 0; p < w * h; p++) { if (seen[p] || !(img.d[p] >>> 24)) continue; const L = [p]; seen[p] = 1; for (let i = 0; i < L.length; i++) { const x = L[i] % w, y = (L[i] / w) | 0; for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { let X = x + k; const Y = y + j; if (wrap) X = mod(X, w); if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const q = Y * w + X; if (!seen[q] && img.d[q] >>> 24) { seen[q] = 1; L.push(q); } } } if (L.length < n) for (const q of L) img.d[q] = 0; } return img; }
// a lone pixel inside a picture takes the colour most of its neighbours have (edges and thin lines are left alone)
export function tidy(img, wrap = false, keep = null) {
  const { w, h } = img, src = img.d.slice(), get = (x, y) => (y < 0 || y >= h ? 0 : wrap ? src[y * w + mod(x, w)] : x < 0 || x >= w ? 0 : src[y * w + x]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = src[y * w + x]; if (!(c >>> 24) || (keep && keep.has(c))) continue; const n = [];
    let same = 0, solid = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (i || j) { const v = get(x + i, y + j); if (v === c) same++; if (v >>> 24) { solid++; n.push(v); } }
    if (same || solid < 7) continue; const m = new Map(); let best = 0, bc = c; for (const v of n) { const k = (m.get(v) || 0) + 1; m.set(v, k); if (k > best) { best = k; bc = v; } } img.d[y * w + x] = bc;
  }
  return img;
}
export { ss, Img, hash, rng, clamp, lerp, vnoise };

// ---------------------------------------------------------------- rock
// A body of rock: split along its joints into faces, each turned its own way to the moon, its upper edge catching the
// light and its lower one in its own shade. inside(x, y) says where it is. o: R ramp, b base, amp, cw, ch (a face's size),
// crack (how open the joints are), top (0..1 how much the light falls off down it), seed, box [x0, y0, x1, y1], quiet
export function rock(img, inside, o) {
  const [x0, y0, x1, y1] = o.box, cw = o.cw ?? 14, ch = o.ch ?? 10, sd = o.seed || 1, R = o.R, N = R.length - 1, w = x1 - x0 + 1, h = y1 - y0 + 1, own = new Int32Array(w * h).fill(-1), gap = new Float32Array(w * h), wrap = o.wrap || 0, nx = wrap ? max(1, round(wrap / cw)) : 0, CW = wrap ? wrap / nx : cw;
  const site = (i, j) => { const I = wrap ? mod(i, nx) : i; return [(i + 0.5 + (hash(I, j, sd) - 0.5) * 0.95 + (j & 1 ? 0.5 : 0)) * CW, (j + 0.5 + (hash(I, j, sd + 1) - 0.5) * 0.9) * ch, I * 131 + j * 7919]; };
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (!inside(x, y)) continue; const wx = x + (vnoise(x / 7, y / 7, sd + 7) - 0.5) * (wrap ? 0 : 5), wy = y + (vnoise((wrap ? mod(x, wrap) : x) / 6, y / 6, sd + 8) - 0.5) * 4, ci = floor(wx / CW), cj = floor(wy / ch); let a = 1e9, b = 1e9, k = 0;
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const s = site(ci + i, cj + j), dx = (wx - s[0]) / CW, dy = (wy - s[1]) / ch, d = max(abs(dx) + abs(dy) * 0.45, abs(dy) + abs(dx) * 0.35); if (d < a) { b = a; a = d; k = s[2]; } else if (d < b) b = d; }
    own[(y - y0) * w + x - x0] = k; gap[(y - y0) * w + x - x0] = b - a;
  }
  const at = (x, y) => (x < x0 || x > x1 || y < y0 || y > y1 ? -1 : own[(y - y0) * w + x - x0]);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const k = at(x, y); if (k < 0) continue; const v = (y - y0) / h, face = (hash(k, 1, sd + 3) - 0.42) * (o.amp ?? 2) - v * (o.top ?? 0.8); let t = (o.b ?? 2) + face + (vnoise(x / 19, y / 15, sd + 4) - 0.5) * 1;
    const up = at(x, y - 1), rt = at(x + 1, y), dn = at(x, y + 1), lf = at(x - 1, y), g = gap[(y - y0) * w + x - x0], open = hash(k, 5, sd) < (o.crack ?? 0.7);
    if ((up !== k || (rt !== k && hash(k, 6, sd) < 0.6)) && g < 0.3) t += up < 0 || rt < 0 ? 1.6 : 0.9;
    else if ((dn !== k || lf !== k) && open) t -= dn < 0 ? 1 : 1.7;
    else if (hash(k, 8, sd) < 0.4 && at(x, y - 2) !== k && up === k) t += 0.5;
    let c = R[clamp(round(t), 0, N)]; if (o.rim && ((up < 0 && at(x, y + 2) >= 0) || (rt < 0 && hash(y >> 2, k, 3) < 0.7))) c = o.rim; if (o.moss) { const m = o.moss.amt * 1.2 - 0.6 + vnoise(x / 8, y / 5, sd + 21) - (at(x, y - 3) === -1 ? 0 : 0.42) - v * 0.4; if (m > 0.32) c = o.moss.R[clamp(round((o.moss.b ?? 2) + (up !== k ? 1 : 0) - (dn !== k ? 1 : 0)), 0, o.moss.R.length - 1)]; }
    img.px(wrap ? mod(x, wrap) : x, y, c);
  }
  return img;
}
// a skyline for a crag w wide, h high: shoulders and ledges broken square, one head over the rest
export function cragTop(w, h, sd) { const st = []; let x = -w / 2; while (x < w / 2) { const bw = w * (0.07 + 0.13 * hash(st.length, 1, sd)), u = 1 - pow2(abs((x + bw / 2) / (w / 2) - (hash(3, 3, sd) - 0.5) * 0.5)); st.push([x, x + bw, h * clamp(u * 0.9 + (hash(st.length, 2, sd) - 0.5) * 0.34, 0.08, 1)]); x += bw; } return (X) => { const s = st.find((q) => X >= q[0] && X < q[1]); if (!s) return 0; const e = min(X - s[0], s[1] - X); return s[2] - max(0, 2 - e) * 1.2 - (vnoise(X / 3, 1, sd) - 0.5) * 2.4; }; }
const pow2 = (v) => v * v;
