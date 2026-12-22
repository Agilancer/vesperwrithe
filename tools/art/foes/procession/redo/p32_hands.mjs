// The Librarian's Hands (p32.mjs): a hand with every joint of its own. A pose names what each finger does and where the
// hand looks; the hand is solved in the round, lit by the one lamp (upper left, a little to the front) and set down in hard
// tones on whole pixels: skin, folds between the fingers, creases at the joints, tendons on the back, ink climbing
// unevenly from each long nail. Nothing is turned or scaled as a bitmap: every key is drawn afresh from its joints.
//   hand({ f: [[knuckle, joint, last joint, spread] x4], t: thumb, d, n, left, sc, w })
//     f  degrees each joint of index, middle, ring, little is bent;  t  the thumb's four points (hand space)
//     d  where the fingers point, n  where the back of the hand looks (x right, y up, z to us);  w  where the wrist's end lies
//   -> { rows, pivot, tips }: rows of characters for grid(), the wrist in them, and each fingertip from the wrist (px, y down)
const { sqrt, sin, cos, abs, min, max, PI, atan2, floor, round, hypot } = Math;
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = (a) => mul(a, 1 / (sqrt(dot(a, a)) || 1));
const turn = (v, ax, deg) => { const r = deg * PI / 180, c = cos(r), s = sin(r); return add(add(mul(v, c), mul(cross(ax, v), s)), mul(ax, dot(ax, v) * (1 - c))); };
// a bone from a to b, ra and rb thick; waist: how far it is drawn in between its knobs
const bone = (a, b, ra, rb, waist = 0) => { const e = sub(b, a), l = dot(e, e) || 1; return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2]; let h = (px * e[0] + py * e[1] + pz * e[2]) / l; h = h < 0 ? 0 : h > 1 ? 1 : h; const qx = px - e[0] * h, qy = py - e[1] * h, qz = pz - e[2] * h; return sqrt(qx * qx + qy * qy + qz * qz) - (ra + (rb - ra) * h) * (waist ? 1 - waist * sin(PI * h) : 1); }; };
const lump = (c, r) => { const m = min(r[0], r[1], r[2]); return (x, y, z) => (hypot((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]) - 1) * m; };
const smin = (a, b, k) => { const h = max(0, k - abs(a - b)) / k; return min(a, b) - h * h * k * 0.25; };
const FINGER = [ // index, middle, ring, little: the knuckle, the three bones' lengths, the joints' thickness
  { k: [-5.8, 17, 0.2], l: [12.4, 8.6, 6.6], r: [2.75, 2.35, 2.05, 1.5] },
  { k: [-1.4, 18, 0.8], l: [13.2, 9.2, 6.8], r: [2.85, 2.4, 2.1, 1.55] },
  { k: [2.9, 17, 0.4], l: [12.2, 8.6, 6.6], r: [2.75, 2.3, 2, 1.5] },
  { k: [6.8, 14.6, -0.6], l: [9.4, 6.6, 5.6], r: [2.35, 2, 1.8, 1.35] }];
const THUMB = [8.4, 7.8, 6.4], ROOT = [[-3, 1, 0], [-1, 0.6, 0.6], [1.2, 0.6, 0.6], [3.2, 1.2, 0]];
const LAMP = nrm([-0.52, 0.72, 0.46]), STEP = [0.25, 0.42, 0.58, 0.76, 0.93];

function solve(o) {
  const m = o.left ? -1 : 1, Z = (p) => [p[0], p[1], p[2] * m], parts = [], pts = [];
  FINGER.forEach((g, i) => {
    const q = o.f[i], side = turn([1, 0, 0], [0, 0, 1], -(q[3] || 0)); let d = turn([0, 1, 0], [0, 0, 1], -(q[3] || 0)), p = g.k; const J = [p];
    for (let s = 0; s < 3; s++) { d = turn(d, side, -q[s]); p = add(p, mul(d, g.l[s])); J.push(p); }
    const back = cross(side, d), T = J.map(Z), a = bone(T[0], T[1], g.r[0], g.r[1], 0.2), b = bone(T[1], T[2], g.r[1] * 1.08, g.r[2], 0.2), c = bone(T[2], T[3], g.r[2] * 1.05, g.r[3]);
    const nail = bone(Z(add(add(J[3], mul(back, 0.7)), mul(d, -1))), Z(add(J[3], mul(d, 3.6))), 1.25, 0.5);
    parts.push({ id: i + 1, T, back: Z(back), r: g.r[0] + 0.6, d: (x, y, z) => smin(smin(smin(a(x, y, z), b(x, y, z), 0.6), c(x, y, z), 0.6), nail(x, y, z), 0.4) }); pts.push(...T, Z(add(J[3], mul(d, 3.6))));
  });
  // the thumb: its points are kept a bone's length apart
  const t = [o.t[0]]; for (let i = 1; i < 4; i++) t.push(add(t[i - 1], mul(nrm(sub(o.t[i], o.t[i - 1])), THUMB[i - 1])));
  { const T = t.map(Z), e = nrm(sub(T[3], T[2])), bk = Z(nrm(o.tn || [-0.5, 0.2, 0.8])), a = bone(T[0], T[1], 3.4, 2.7, 0.12), b = bone(T[1], T[2], 2.75, 2.3, 0.18), c = bone(T[2], T[3], 2.5, 1.7), nail = bone(add(add(T[3], mul(bk, 0.8)), mul(e, -1)), add(T[3], mul(e, 3.2)), 1.4, 0.55);
    parts.push({ id: 5, T, back: bk, r: 3.6, d: (x, y, z) => smin(smin(smin(a(x, y, z), b(x, y, z), 0.8), c(x, y, z), 0.7), nail(x, y, z), 0.4) }); pts.push(...T, add(T[3], mul(e, 3.2))); }
  // the palm: its four long bones, the ball of the thumb, the heel, and on the back the tendons and the knuckles
  const w = o.w || [0, -9, 0], L = [];
  FINGER.forEach((g, i) => { L.push([bone(Z(ROOT[i]), Z(add(g.k, [0, -0.5, 0])), 2.9, 2.75), 2.6]); });
  L.push([lump(Z([-4.2, 7.5, -2.4]), [3.6, 6.5, 2.8]), 2], [lump(Z([4.8, 6.5, -2]), [3, 6.5, 2.6]), 2]);
  FINGER.forEach((g, i) => { L.push([lump(Z(add(g.k, [0, 0, 1.1])), [2.1, 2.1, 2.1]), 1]); });
  L.push([bone(Z(w), Z([0, 1, 0]), 2.7, 3), 2.4], [bone(Z(add(w, [-1.1, 0, -2.6])), Z([-2.2, 5, -3.2]), 0.5, 0.3), 0.8], [bone(Z(add(w, [1, 0, -2.6])), Z([1.2, 5, -3.2]), 0.5, 0.3), 0.8]);
  L.push([lump(Z([4.4, -1.4, 1.9]), [2, 2.4, 1.9]), 0.8]);                                     // the bone at the outside of the wrist
  parts.push({ id: 6, T: null, d: (x, y, z) => { let v = 1e9; for (const [q, k] of L) v = smin(v, q(x, y, z), k); return v; } }); pts.push(Z(w), Z([-7, 5, 0]), Z([7, 5, 0]));
  return { parts, pts };
}
const cache = new Map();
export function hand(o) {
  const id = JSON.stringify(o); if (cache.has(id)) return cache.get(id);
  const { parts, pts } = solve(o), Y = nrm(o.d), back = nrm(sub(o.n, mul(Y, dot(o.n, Y)))), ZZ = o.left ? mul(back, -1) : back, X = cross(Y, ZZ), sc = o.sc || 0.88;
  const out = (p) => [X[0] * p[0] + Y[0] * p[1] + ZZ[0] * p[2], X[1] * p[0] + Y[1] * p[1] + ZZ[1] * p[2], X[2] * p[0] + Y[2] * p[1] + ZZ[2] * p[2]], into = (x, y, z) => [X[0] * x + X[1] * y + X[2] * z, Y[0] * x + Y[1] * y + Y[2] * z, ZZ[0] * x + ZZ[1] * y + ZZ[2] * z];
  const S = pts.map(out), x0 = floor(min(...S.map((p) => p[0] * sc))) - 6, x1 = floor(max(...S.map((p) => p[0] * sc))) + 6, y0 = floor(min(...S.map((p) => p[1] * sc))) - 6, y1 = floor(max(...S.map((p) => p[1] * sc))) + 6, w = x1 - x0, h = y1 - y0, zt = max(...S.map((p) => p[2])) + 6, zb = min(...S.map((p) => p[2])) - 6;
  // which parts can lie under a pixel: their bones on the screen
  const flat = parts.map((p) => (p.T || [[-6, 16, 0], [7, 14, 0], [4, 0, 0], [-4, 2, 0], o.w || [0, -9, 0]].map((q) => q)).map(out)), near = (i, x, y) => { const T = flat[i]; if (!parts[i].T) return true; for (let n = 0; n + 1 < T.length; n++) { const ax = T[n][0], ay = T[n][1], ex = T[n + 1][0] - ax, ey = T[n + 1][1] - ay, l = ex * ex + ey * ey || 1, u = max(0, min(n === T.length - 2 ? 1.7 : 1, ((x - ax) * ex + (y - ay) * ey) / l)); if (hypot(x - ax - ex * u, y - ay - ey * u) < 5) return true; } return false; };
  const all = (p) => { let v = 1e9; for (const s of parts) v = min(v, s.d(p[0], p[1], p[2])); return v; }, map = [], SS = 3, lampIn = into(...LAMP);
  for (let py = 0; py < h; py++) { const row = []; map.push(row); for (let px = 0; px < w; px++) {
    const cx = (px + 0.5 + x0) / sc, cy = (y1 - py - 0.5) / sc, use = parts.filter((_, i) => near(i, cx, cy)); const hits = [];
    for (let s = 0; s < SS * SS; s++) { const vx = (px + (s % SS + 0.5) / SS + x0) / sc, vy = (y1 - py - (floor(s / SS) + 0.5) / SS) / sc; let z = zt, who = null, q = null;
      for (let n = 0; n < 48 && z > zb; n++) { q = into(vx, vy, z); let v = 1e9, b = null; for (const p of use) { const e = p.d(q[0], q[1], q[2]); if (e < v) { v = e; b = p; } } if (v < 0.05) { who = b; break; } z -= v * 0.92; }
      if (!who) continue;
      const e = 0.12, D = who.d, g = nrm([D(q[0] + e, q[1], q[2]) - D(q[0] - e, q[1], q[2]), D(q[0], q[1] + e, q[2]) - D(q[0], q[1] - e, q[2]), D(q[0], q[1], q[2] + e) - D(q[0], q[1], q[2] - e)]); hits.push([who, z, g, q]); }
    if (hits.length < SS * SS * 0.5) { row.push(null); continue; }
    const cnt = new Map(); for (const q of hits) cnt.set(q[0], (cnt.get(q[0]) || 0) + 1); let who = null, bn = 0; for (const [p, n] of cnt) if (n > bn) { bn = n; who = p; }
    const H = hits.filter((q) => q[0] === who), g = nrm(H.reduce((a, q) => add(a, q[2]), [0, 0, 0])), z = H.reduce((a, q) => a + q[1], 0) / H.length, q = H[H.length >> 1][3];
    let ao = 0; for (const s of [1, 2.2, 4]) ao += max(0, s - all(add(q, mul(g, s)))) / s; let sh = 1; for (let s = 1.2, n = 0; n < 10; n++) { const v = all(add(q, add(mul(lampIn, s), mul(g, 0.5)))); if (v < 0.05) { sh = 0; break; } s += max(0.5, v); }
    row.push({ who, z, q, g, v: (0.5 + 0.5 * dot(g, lampIn)) * (1 - ao * 0.18) * (0.72 + 0.28 * sh) });
  } }
  const back0 = [0, 0, o.left ? -1 : 1], wide = hypot(X[0], X[1]) * sc > 0.5, rows = [];
  for (let y = 0; y < h; y++) { let s = ''; for (let x = 0; x < w; x++) { const p = map[y][x]; if (!p) { s += '.'; continue; }
    let t = 1; for (const q of STEP) if (p.v > q) t++; if (t < 2) t = 2;
    // a fold where one finger passes before another
    let cut = 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = (map[y + b] || [])[x + a]; if (o.gaps && q && q.who.id !== 5 && p.who.id < 5) continue; if (q && q.who !== p.who && q.z > p.z + 0.9) cut = max(cut, q.z - p.z > 3 ? 2 : 1); }
    if (cut === 2) t = 1; else if (cut) t = max(2, min(3, t - 1));
    let ink = 0; if (p.who.T) { const T = p.who.T, u = sub(T[3], T[2]), k = dot(sub(p.q, T[2]), u) / dot(u, u), around = atan2(p.g[0], p.g[2]), seen = dot(p.who.back, p.g);
      if (k > 0.12 + 0.2 * sin(around * 2.4 + p.who.id * 2.1)) ink = 1;                                            // the stain climbs unevenly
      if (!ink && p.who.id < 5) for (const n of [1, 2]) if (abs(dot(sub(p.q, T[n]), nrm(sub(T[n + 1], T[n - 1])))) < 0.5) t = max(2, t - (seen > 0 ? 1 : 2));   // the creases at its joints
      if (ink) { const nail = o.nails ? k > 0.55 : k > 0.72 && seen > 0.1; t = o.nails && nail ? (t > 2 ? 6 : 5) : nail ? (t > 3 ? 6 : t > 2 ? 5 : 4) : t > 5 ? 5 : t > 3 ? 4 : t > 2 ? 3 : 2; } }
    // the back of the hand is flat skin with a wrist bone and a shaded edge below; its tendons are laid on after, as lines
    if (p.who.id === 6 && cut < 1 && dot(back0, p.g) > 0.25) { const [hx, hy] = p.q, low = lampIn[0] >= 0 ? -1 : 1, edge = low > 0 ? hx - (4.2 + hy * 0.12) : -hx - (4.6 + hy * 0.06);   // (low: the side away from the lamp)
      const wb = hypot(hx - 4.4, hy + 1.4); if (wide) t = min(t, 5); if (wb < 1.3) t = min(6, t + 1); else if (wb < 2.5 && (hx - 4.4) * low > -0.3) t = max(2, t - 1); if (edge > 0) t = min(t, 3); }
    if (o.gaps && p.who.id === 4 && !ink) t = max(4, t);                                         // (of the little finger only an edge shows)
    s += ink ? 'abcdef'[t - 1] : t; } rows.push(s); }
  // three tendons, each one unbroken line a px wide from behind its knuckle toward the wrist
  if (wide) for (const i of [0, 1, 2]) { const K = FINGER[i].k, a = [ROOT[i][0] * 1.5 + 0.6, 1.5, 3], b = [K[0] * 1.06 + 0.8, K[1], K[2] + 3], at = (u) => { const q = out([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, (a[2] + (b[2] - a[2]) * u) * (o.left ? -1 : 1)]); return [q[0] * sc - x0, y1 - q[1] * sc]; }, A = at(0.4), B = at(0.94), n = max(abs(B[0] - A[0]), abs(B[1] - A[1])) | 0;
    for (let k = 0; k <= n; k++) { const x = floor(A[0] + (B[0] - A[0]) * k / n), y = floor(A[1] + (B[1] - A[1]) * k / n), p = (map[y] || [])[x]; if (!p || p.who.id !== 6 || dot(back0, p.g) < 0.1) continue; const t = +rows[y][x]; if (t > 1) rows[y] = rows[y].slice(0, x) + max(2, t > 4 ? 4 : t - 1) + rows[y].slice(x + 1); } }
  // fingers held close and upright (o.gaps): each gap is one unbroken line from between the nails down to the knuckles
  const line = new Set(); if (o.gaps) for (const [far, by] of o.gaps) {
    const at = []; for (let y = 0; y < h; y++) for (let x = w - 2; x >= 0; x--) if (map[y][x] && map[y][x + 1] && map[y][x].who.id === far && map[y][x + 1].who.id === by) { at.push([y, x]); break; }
    const n = at.length, my = at.reduce((a, q) => a + q[0], 0) / n, mx = at.reduce((a, q) => a + q[1], 0) / n, k = at.reduce((a, q) => a + (q[0] - my) * (q[1] - mx), 0) / at.reduce((a, q) => a + (q[0] - my) ** 2, 0);
    for (let y = at[0][0]; y <= at[n - 1][0]; y++) { const x = round(mx + (y - my) * k), c = rows[y][x]; if (c === '.') continue; rows[y] = rows[y].slice(0, x) + (c >= 'a' ? 'a' : '1') + rows[y].slice(x + 1); line.add(y * w + x); } }
  // no single stray pixel: one that shares its tone with no neighbour takes the commonest beside it
  const get = (x, y) => (rows[y] && rows[y][x]) || '.', clean = rows.map((r, y) => [...r].map((c, x) => { if (c === '.' || line.has(y * w + x)) return c; const n = {}; let same = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (i || j) { const q = get(x + i, y + j); if (q === c) same++; else if (q !== '.' && !line.has((y + j) * w + x + i)) n[q] = (n[q] || 0) + 1; } if (same) return c; const b = Object.entries(n).sort((a, d) => d[1] - a[1])[0]; return b ? b[0] : '.'; }).join(''));
  const scr = (p) => { const q = out(p); return [round(q[0] * sc), round(-q[1] * sc)]; };
  const only = (id) => clean.map((r, y) => [...r].map((c, x) => (map[y][x] && map[y][x].who.id === id ? c : '.')).join(''));
  const r = { rows: clean, thumb: only(5), pivot: [-x0, y1], tips: parts.slice(0, 5).map((p) => scr(add(p.T[3], mul(nrm(sub(p.T[3], p.T[2])), 2)))), end: scr(o.w || [0, -9, 0]) };
  cache.set(id, r); return r;
}
// two poses, and how far between them (0..1): the wrist goes first, the fingers follow one after another, the nails last
export function between(A, B, u, lag = 0.1) {
  const c = (v) => max(0, min(1, v)), k = (v) => { v = c(v); return v * v * (3 - 2 * v); }, L = (a, b, t) => a + (b - a) * t, V = (a, b, t) => a.map((v, i) => L(v, b[i], t));
  if (u <= 0) return A; if (u >= 1) return B; const full = 1 + lag * 4.2, w = k(u * full);
  return { ...B, gaps: A === B ? B.gaps : 0, d: V(A.d, B.d, w), n: V(A.n, B.n, w), t: A.t.map((p, i) => V(p, B.t[i], k(u * full - lag * 0.6))), f: A.f.map((q, i) => [0, 1, 2, 3].map((j) => L(q[j] || 0, B.f[i][j] || 0, k(u * full - lag * (i + 0.6 + (j < 3 ? j * 0.55 : 0)))))), w: V(A.w || [0, -9, 0], B.w || [0, -9, 0], w) };
}
