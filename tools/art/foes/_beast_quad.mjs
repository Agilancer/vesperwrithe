// The Pack's skeleton (tools/art/foes/beasts.mjs): a quadruped seen from the side, built the way the animal is.
//
//   the spine  hip -> shoulder, pitched by `sp` and bowed by `arch` (+ hunched and gathered, - hollow and stretched)
//   the trunk  one form drawn from a profile: at stations along the spine how far the back stands above it and the
//              belly hangs below (croup, loin and tuck, ribs, withers and brisket), lit once in hard bands whose edges
//              are broken into locks of coat; its light is kept (kbuf) so the muscle laid over it swells out of the
//              same light instead of sitting on it as a ball
//   a foreleg  shoulder blade (withers -> point of shoulder), upper arm back to the elbow, forearm, wrist, pastern, paw
//   a hind leg croup -> hip, thigh forward to the stifle, gaskin back to the hock, the long foot down to the paw: the Z
//   the neck, a head pixelled by hand (grids composed with ears that act, then pitched in whole-pixel steps), a tail
//
// A paw is [x, y, fold]: where its pad is (y = 0 the floor) and how far the wrist or hock has folded (0 planted,
// 1 trailing in the air). Everything is in pixels of the finished sprite. Nothing is rotated or scaled as a bitmap.
import { FOES_BEASTS } from '../palette.mjs';
import { clamp, lerp, hash, ribbon, add, sub, mid, unit, perp, dv, vlen, stamp, line, smear, ikp, LIGHT } from './_wild.mjs';

const ARC = [FOES_BEASTS.tusk[2], FOES_BEASTS.tusk[3]];
// a body breaking up as it fades: whole 3 x 3 chunks go, never lone pixels (the outline then closes round what is left)
export function crumble(F, d) { const im = F.img; for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) if (hash(Math.floor(x / 3), Math.floor((y + Math.floor(x / 3)) / 3), 7) < d) im.d[y * im.w + x] = 0; }
export const R2 = (q) => [Math.round(q[0]), Math.round(q[1])];
// The one light, as a number 0..1: how squarely the edge of a form (its normal nx, ny, at s across it) faces the lamp.
// A level back runs crest / lit / mid / shade / under from spine to belly; an upright leg lit / mid / shade front to back.
const LXY = Math.hypot(LIGHT[0], LIGHT[1]);
export const facing = (nx, ny, s) => 0.5 + (0.5 * (nx * LIGHT[0] + ny * LIGHT[1]) * s) / LXY;
// hard bands: five tones about a kind's middle tone
export const shade = (R, base, k, d = 0) => R[clamp(base + (k > 0.76 ? 2 : k > 0.57 ? 1 : k > 0.4 ? 0 : k > 0.24 ? -1 : -2) + d, 0, R.length - 1)];
// the coat: every band edge is cut into locks W px long that lie back (a slanted saw, two pixels deep: never a lone pixel)
export const furK = (u, a, W = 5, amp = 0.05) => { const q = u + a * 0.7, l = q - Math.floor(q / W) * W; return amp * (1 - (2 * l) / W); };

// ------------------------------------------------------------------------------------------------ the skeleton
export function solve(p, K) {
  const hip = p.hip, sp = p.sp || 0, fw = dv(90 + sp), dn = [-fw[1], fw[0]], arch = p.arch || 0, L = K.len - Math.abs(arch) * (K.archShort ?? 0.5);
  const tan = (t) => { const tt = clamp(t, 0, 1); return unit([0, 0], add([fw[0] * L, fw[1] * L], dn, -arch * 4 * (1 - 2 * tt))); };
  const Q0 = (t) => add(add(hip, fw, L * t), dn, -arch * 4 * t * (1 - t));
  const Q = (t) => (t < 0 ? add(Q0(0), tan(0), t * L) : t > 1 ? add(Q0(1), tan(1), (t - 1) * L) : Q0(t));
  const nrm = (t) => { const g = tan(t); return [-g[1], g[0]]; };
  const S = Q(1), f1 = tan(1), d1 = nrm(1), f0 = tan(0), d0 = nrm(0);
  const J = { hip, S, Q, tan, nrm, f1, d1, f0, d0, L, fw, dn };
  const leg = (paw, far, front, nm) => {
    const k = front ? K.fore : K.hind, fo = paw[2] || 0, off = far ? k.far || [2, -1] : [0, 0];
    const root = front ? add(add(add(S, f1, k.root[0]), d1, k.root[1]), off) : add(add(add(hip, f0, k.root[0]), d0, k.root[1]), off);
    const top = front ? add(add(add(S, f1, k.blade[0]), d1, k.blade[1] - (far ? 0 : p.scn || 0) - (far ? p.scf || 0 : 0)), off) : add(add(add(hip, f0, k.blade[0]), d0, k.blade[1]), off);
    if (p.fk && p.fk[nm]) { const a = p.fk[nm], m = add(root, dv(a[0]), k.l[0] * (a[3] ?? 0.7)), lw = add(m, dv(a[1]), k.l[1]), pd = add(lw, dv(a[2]), k.l[2]); return { top, root, mid: m, low: lw, pad: pd, toe: a[2], fold: 1, front, far }; }   // a limp leg, laid out by its angles
    const pad = [paw[0] + off[0] * 0.5, paw[1]], a3 = 180 + lerp(k.past[0], k.past[1], fo), mj = add(pad, dv(a3), k.l[2]);   // wrist or hock
    const ik = ikp(root, mj, k.l[0], k.l[1], front ? 1 : -1), end = ik.end, pd = add(end, dv(a3), -k.l[2]);
    return { top, root, mid: ik.mid, low: end, pad: pd, toe: lerp(90, k.toe ?? -55, fo), fold: fo, front, far };
  };
  J.fn = leg(p.fn, false, true, 'fn'); J.ff = leg(p.ff, true, true, 'ff'); J.bn = leg(p.bn, false, false, 'bn'); J.bf = leg(p.bf, true, false, 'bf');
  J.N0 = add(add(S, f1, K.neck.root[0]), d1, K.neck.root[1]);
  J.Hd = add(J.N0, dv(90 + (p.nk || 0)), K.neck.len * (p.nkl || 1));
  return J;
}

// ------------------------------------------------------------------------------------------------ the painter
// a limb: a ribbon through its joints. Over the trunk it takes the trunk's own light and swells out of it.
function limb(L, kb, pts, ws, R, base, o = {}) {
  const hw = Math.max(...ws) / 2, W = L.w, bt = o.blendTo ?? 0;
  ribbon(L, pts, ws, (s, u, x, y, nx, ny) => {
    const f = facing(nx, ny, s), tk = kb ? kb[y * W + x] : 0;
    if (tk > 0 && u < bt) { const m = kb.m[y * W + x]; return shade(R, base, tk, m ? m : f > (o.lit ?? 0.8) ? 1 : f < (o.dark ?? 0.24) && u > (o.creaseFrom ?? 0) && (((u + s * 4) % 6) + 6) % 6 < 3 ? -1 : 0); }   // muscle: embossed on the trunk's own light
    let k = f + (o.bias || 0); if (o.fur) k += furK(u, (s + 1) * hw, o.fur, 0.04);
    if (o.pat) { const q = o.pat(s, u, x, y, k); if (typeof q === 'number' && q > 1000) return q; if (q) return shade(R, base, k, q); }
    return shade(R, base, k);
  });
}
// a paw: toes laid out from the pad, flat when planted, hanging when the leg is folded; claws at the tip
function paw(L, T, g, K, R, base) {
  const k = g.front ? K.fore : K.hind; if (k.foot) return k.foot(L, T, g, K, R, base);
  const pw = k.paw || [5, 3], q = T(g.pad), d = dv(g.toe), a = add(q, [0, -pw[1] / 2 + (g.fold > 0.3 ? 0 : 0.2)]), b = add(a, d, pw[0] - pw[1] / 2);
  if (K.hoof) { ribbon(L, [add(a, d, -0.5), add(a, d, pw[0] - 2)], [pw[1], pw[1] - 0.4], (s) => K.hoof[g.far ? 1 : s < -0.2 ? 3 : 2], { flat: true }); return; }
  ribbon(L, [add(a, d, -1), b], [pw[1], pw[1] - 0.6], (s) => shade(R, base, s * (d[0] > 0.5 ? 1 : -1) < -0.1 ? 0.7 : 0.42));
  if (K.claw) { const t = add(b, d, pw[1] / 2 - 0.4), n = [-d[1], d[0]]; line(L, add(t, n, 0.9), add(add(t, n, 1.3), d, 1.2), K.claw[g.far ? 1 : 3]); if (!g.far && pw[0] >= 5) L.px(Math.round(t[0] - d[0] * 2 + n[0]), Math.round(t[1] - d[1] * 2 + n[1] * 1.2), R[clamp(base - 2, 0, R.length - 1)]); }
}
function foreleg(L, T, kb, g, K, R, base, p) {
  const k = K.fore, w = k.w, far = g.far, b = far ? base - 2 + (p.farD || 0) : base;
  const el = g.mid, wr = g.low, fm = mid(el, wr, 0.3);
  limb(L, far ? null : kb, [g.top, g.root, el, fm, wr, g.pad].map(T), [w[0], w[1], w[2], w[3], w[4], w[5]], k.R || R, b, { fur: far ? 0 : K.furW, blendTo: far ? 0 : vlen(sub(g.root, g.top)) + vlen(sub(el, g.root)) * 0.8, lit: k.lit, dark: k.dark, creaseFrom: vlen(sub(g.root, g.top)) * 0.6, pat: far ? null : k.pat });
  if (!far && k.elbow) lockTri(L, T(add(el, [-w[2] * 0.3, 0])), -150, k.elbow, 1.6, (k.R || R)[clamp(b - 1, 0, R.length - 1)]);
  paw(L, T, g, K, k.R || R, b + (k.pawD || 0));
}
function hindleg(L, T, kb, g, K, R, base, p) {
  const k = K.hind, w = k.w, far = g.far, b = far ? base - 2 + (p.farD || 0) : base, st = g.mid, hk = g.low, l0 = vlen(sub(g.root, g.top)), l1 = vlen(sub(st, g.root));
  limb(L, far ? null : kb, [g.top, g.root, mid(g.root, st, 0.55), st, mid(st, hk, 0.5), hk, g.pad].map(T), [w[0], w[1], w[2], w[3], w[4], w[5], w[6]], k.R || R, b, { fur: far ? 0 : K.furW, blendTo: far ? 0 : l0 + l1 * 0.8, lit: k.lit, dark: k.dark, creaseFrom: 0, pat: far ? null : k.pat });
  // the point of the hock stands out behind the joint
  const hp = T(add(hk, unit(g.pad, hk), 0.6)), bk = unit(T(st), T(hk)); if (k.hock) { const q = add(hp, [-(k.hock), -0.5]); L.rect(Math.round(q[0]), Math.round(q[1]) - 1, 2, 2, (k.R || R)[clamp(b - 1, 0, R.length - 1)]); }
  if (!far && k.britch) for (let i = 0; i < k.britch; i++) lockTri(L, T(add(mid(g.root, st, 0.15 + i * 0.3), [-w[1] * 0.42 + i * 1.2, 1 + i])), -128, 3.6 - i * 0.6, 1.7, (k.R || R)[clamp(b - 1 - (i & 1), 0, R.length - 1)]);
  paw(L, T, g, K, k.R || R, b + (k.pawD || 0));
}
// a lock of coat: a small triangle standing off the body at q, pointing along dv(ang)
export function lockTri(L, q, ang, len, w, c) { const d = dv(ang), n = [-d[1], d[0]]; L.poly([add(q, n, -w), add(q, n, w), add(q, d, len)], () => c); }

// the trunk: stations [t, top, bot] along the spine -> one ribbon; the light of every pixel is remembered in kb
function trunk(L, T, kb, J, p, K, R, base) {
  const br = p.br || 0, roll = p.roll || 0, pts = [], ws = [], st = [];
  for (const [t, top0, bot0] of K.prof) { const sw = t > 0.5 && t <= 1.05 ? br : 0, top = (top0 + sw * 0.5) * (1 - roll * 0.12), bot = (bot0 + sw * 0.7) * (1 - roll * 0.1), n = J.nrm(t), c = add(J.Q(t), n, (bot - top) / 2); pts.push(T(c)); ws.push(top + bot); st.push(t); }
  const hw = Math.max(...ws) / 2, W = L.w; let tot = 0; const cum = [0]; for (let i = 0; i + 1 < pts.length; i++) { tot += vlen(sub(pts[i + 1], pts[i])); cum.push(tot); }
  const tAt = (u) => { for (let i = 0; i + 1 < cum.length; i++) if (u <= cum[i + 1]) return lerp(st[i], st[i + 1], (u - cum[i]) / (cum[i + 1] - cum[i] || 1)); return st[st.length - 1]; };
  ribbon(L, pts, ws, (s, u, x, y, nx, ny) => {
    const t = tAt(u); let k = facing(nx, ny, s) + (K.bias || 0);
    if (K.form) k += K.form(t, s, p);
    k += furK(u, (s + 1) * hw, K.furW, K.furA ?? 0.05); kb[y * W + x] = Math.max(0.02, k);
    if (K.mark) { const q = K.mark(t, s, u, (s + 1) * hw, x, y, k, p); if (typeof q === 'number' && q > 1000) return q; if (q) { kb.m[y * W + x] = q; return shade(R, base, k, q); } }
    return shade(R, base, k);
  });
}
function neck(L, T, kb, J, p, K, R, base) {
  const nk = K.neck, a = add(J.S, J.f1, nk.in ?? -3), m = mid(J.N0, J.Hd, 0.5), W = L.w, hw = nk.w[0] / 2, R0 = nk.R || R;
  ribbon(L, [T(a), T(J.N0), T(m), T(add(J.Hd, unit(J.N0, J.Hd), nk.over ?? 1))], [nk.w[0], nk.w[1], nk.w[2], nk.w[3]], (s, u, x, y, nx, ny) => {
    let k = facing(nx, ny, s) + (K.bias || 0) + (nk.bias || 0) + furK(u, (s + 1) * hw, K.furW, K.furA ?? 0.05);
    const tk = kb[y * W + x]; if (tk > 0 && u < nk.w[0] * 0.6) k = Math.abs(tk - k) < 0.3 ? tk : lerp(tk, k, clamp(u / (nk.w[0] * 0.6)));
    kb[y * W + x] = Math.max(0.02, k);
    if (nk.mark) { const q = nk.mark(s, u, x, y, k, p); if (typeof q === 'number' && q > 1000) return q; if (q) return shade(R0, base, k, q); }
    return shade(R0, base, k);
  });
}
// locks that break the outline. Each sits at a fixed place on the body so it rides the animation.
//   [where, t, len, w, lay, d]  where: 'top' | 'bot' (along the trunk) | 'nt' | 'nb' (along the neck, t 0..1)
function locks(L, T, J, p, K, R, base) {
  const fl = p.fluff || 0;
  for (const [wh, t, len, w, lay, d] of K.locks || []) {
    let q, out, back;
    if (wh === 'top' || wh === 'bot') { const st = profAt(K.prof, t), n = J.nrm(t), g = J.tan(t); q = add(J.Q(t), n, wh === 'top' ? -st[0] + 1.2 : st[1] - 1.2); out = wh === 'top' ? [-n[0], -n[1]] : n; back = [-g[0], -g[1]]; }
    else { const g = unit(J.N0, J.Hd), n = [-g[1], g[0]], hwN = lerp(K.neck.w[1], K.neck.w[3], t) / 2; q = add(mid(J.N0, J.Hd, t), n, wh === 'nt' ? -hwN + 1.2 : hwN - 1.2); out = wh === 'nt' ? [-n[0], -n[1]] : n; back = [-g[0], -g[1]]; }
    const up = wh === 'top' || wh === 'nt', ly = up ? lerp(lay, lay * 0.35, clamp(fl)) : lay, c = Math.cos((ly * Math.PI) / 180), s2 = Math.sin((ly * Math.PI) / 180), dir = [out[0] * c + back[0] * s2, out[1] * c + back[1] * s2];
    const ln = len * (up ? 1 + fl * 0.7 : 1), tip = add(q, dir, ln);
    const RL = up && K.crestR ? K.crestR : R; L.poly([T(add(q, back, w)), T(add(q, back, -w)), T(tip)], () => RL[clamp((up && K.crestR ? K.crestTone ?? 3 : base) + d, 0, RL.length - 1)]);
  }
}
export function profAt(prof, t) { for (let i = 0; i + 1 < prof.length; i++) if (t <= prof[i + 1][0]) { const f = clamp((t - prof[i][0]) / (prof[i + 1][0] - prof[i][0])); return [lerp(prof[i][1], prof[i + 1][1], f), lerp(prof[i][2], prof[i + 1][2], f)]; } const l = prof[prof.length - 1]; return [l[1], l[2]]; }
// a tail: a chain from the rump with a width profile; tl lifts it, tc curls it, sw sways it
export function tail(L, T, J, p, K, R, base) {
  const tk = K.tail; if (!tk) return; const st = profAt(K.prof, tk.t ?? -0.08), n = J.nrm(0), root = add(J.Q(tk.t ?? -0.08), n, -st[0] * (tk.up ?? 0.45)), pts = [root], N = tk.w.length - 1;
  const sag = Math.atan2(J.f0[0], J.f0[1]) * 180 / Math.PI - 90;   // the pitch of the rump
  let a = -90 + (tk.hang || 0) - (p.tl || 0) + sag * 0.6, q = root;
  for (let i = 0; i < N; i++) { a += -(p.tc ?? tk.curl ?? 0) / N + Math.sin((i / N) * 2.6 + (p.sw || 0)) * (tk.wave || 0) * (i / N); q = add(q, dv(a), tk.len / N); pts.push(q); }
  const hw = Math.max(...tk.w) / 2, RT = tk.R || R;
  ribbon(L, pts.map(T), tk.w, (s, u, x, y, nx, ny) => { let k = facing(nx, ny, s) + (tk.bias ?? -0.03); if (tk.fur !== 0) k += furK(u, (s + 1) * hw, tk.fur || 4, 0.07); if (tk.pat) { const d = tk.pat(s, u, x, y, k); if (typeof d === 'number' && d > 1000) return d; if (d) return shade(RT, base + (tk.d || 0), k, d); } return shade(RT, base + (tk.d || 0), k); });
  if (tk.locks) for (let i = 1; i < pts.length - 1; i++) { const g = unit(pts[i - 1], pts[i]), nn = [-g[1], g[0]], sd = nn[1] > 0 ? 1 : -1; lockTri(L, T(add(pts[i], nn, sd * tk.w[i] * 0.34)), Math.atan2(g[0] + nn[0] * sd * 0.8, g[1] + nn[1] * sd * 0.8) * 180 / Math.PI, tk.locks, 1.6, RT[clamp(base - 1 - (i & 1), 0, RT.length - 1)]); }
  if (tk.tip) tk.tip(L, T(q), a, p, K);
}

// the whole animal. K.draw hooks: under(F, J, p, K) before the trunk, over(...) after the near legs, extra(...) last
export function quadruped(F, p, K) {
  const R = K.R, base = K.tone ?? R.length - 3, J = solve(p, K), kb = Object.assign(new Float32Array(F.w * F.h), { m: new Int8Array(F.w * F.h) }), sepC = R[K.sep ?? 0];
  F.part((L, T) => { foreleg(L, T, null, J.ff, K, R, base, p); });
  F.part((L, T) => { hindleg(L, T, null, J.bf, K, R, base, p); }, { sep: sepC });
  if (K.tail && !K.tail.front) F.part((L, T) => tail(L, T, J, p, K, R, base), { sep: sepC });
  if (K.under) K.under(F, J, p, K);
  F.part((L, T) => { trunk(L, T, kb, J, p, K, R, base); neck(L, T, kb, J, p, K, R, base); if (K.trunkOver) K.trunkOver(L, T, J, p, K, kb); }, { sep: sepC });
  const over = (draw) => { const L = F.layer(); draw(L, (q) => F.P(q)); const w = F.w, h = F.h, A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? L.d[y * w + x] >>> 24 : 0), c = R[K.sepLeg ?? 1];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (A(x, y) || !(F.img.d[i] >>> 24) || kb[i] > 0) continue; if (A(x + 1, y) || A(x, y - 1) || A(x - 1, y)) F.img.d[i] = c; }
    F.img.blit(L, 0, 0); };
  over((L, T) => hindleg(L, T, kb, J.bn, K, R, base, p));
  if (!p.fo) over((L, T) => foreleg(L, T, kb, J.fn, K, R, base, p));
  F.part((L, T) => { locks(L, T, J, p, K, R, base); if (K.over) K.over(L, T, J, p, K, kb); });
  if (K.tail && K.tail.front) F.part((L, T) => tail(L, T, J, p, K, R, base), { sep: sepC });
  F.part((L, T) => K.head(L, T(J.Hd), p, K, J), { sep: K.sepHead !== undefined ? R[K.sepHead] : sepC });
  if (p.fo) F.part((L, T) => { foreleg(L, T, kb, J.fn, K, R, base, p); if (K.over) K.over(L, T, J, p, K, kb); }, { sep: sepC, sepAll: true });   // a paw raised in front of the face
  if (p.sm) F.part((L, T) => { for (const [a, b, w] of p.sm) smear(L, [T(a), T(mid(a, b)), T(b)], [1, w * 0.7, w], K.smearR || R.slice(-4)); });
  if (p.arc) F.part((L, T) => ribbon(L, p.arc.map((q) => T(q)), p.arc.map((_, i) => 1 + (3 * i) / (p.arc.length - 1)), (s) => (K.arcR || ARC)[Math.abs(s) < 0.5 ? 1 : 0], { flat: true }));
  if (K.extra) K.extra(F, J, p, K);
  if (p.crumb) crumble(F, p.crumb);
  return J;
}

// ------------------------------------------------------------------------------------------------ heads
// A head is a character grid drawn level, jaws shut and jaws open; ears are their own little grids laid on it (pricked,
// or pinned back), so they act. The pitch comes from stepping the columns by whole pixels about the skull; a pose far
// from level (a howl) gets its own drawing.
const overlay = (rows, g, at, under) => { if (at[1] < 0) { g = g.slice(-at[1]); at = [at[0], 0]; } const out = rows.map((r) => r.split('')); g.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const y = at[1] + j, x = at[0] + i; if (r[i] === '.' || y < 0 || y >= out.length || x < 0 || x >= out[y].length) continue; if (under && out[y][x] !== '.') continue; out[y][x] = r[i]; } }); return out.map((r) => r.join('')); };
const tiltRows = (rows, slope, piv) => { const w = Math.max(...rows.map((r) => r.length)), dy = (x) => Math.round((x - piv[0]) * slope), pad = Math.ceil(Math.abs(slope) * w) + 1, out = Array.from({ length: rows.length + pad * 2 }, () => Array(w).fill('.')); rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== '.') out[y + pad + dy(x)][x] = r[x]; }); return { src: out.map((r) => r.join('')).join('\n'), at: [piv[0], piv[1] + pad] }; };
// the jaws opened from the shut drawing: everything of the lower jaw ahead of the hinge drops in whole-pixel column
// steps, the gap fills with the dark of the mouth and a tongue, and teeth stand along both gums.
//   o: { hinge: [x, y] (y = the lip row; the lower jaw is the rows under it), slope, ut / lt: columns of upper / lower
//        teeth, fang / lfang: columns of the long ones, tongue: [x0, x1] }
export function openJaw(rows, o) {
  const [hx, ly] = o.hinge, w = Math.max(...rows.map((r) => r.length)), ex = Math.ceil((w - hx) * o.slope) + 2, out = rows.map((r) => r.padEnd(w, '.').split(''));
  for (let i = 0; i < ex; i++) out.push(Array(w).fill('.'));
  const dy = (x) => Math.max(0, Math.round((x - hx) * o.slope));
  for (let x = hx; x < w; x++) { const d = dy(x); if (!d) continue; const col = []; for (let y = ly + 1; y < rows.length; y++) col.push(out[y][x]); if (col.every((c) => c === '.')) continue;
    for (let y = ly + 1; y < out.length; y++) out[y][x] = '.';
    col.forEach((c, j) => { if (c !== '.') out[ly + 1 + j + d][x] = c; });
    for (let y = ly + 1; y <= ly + d; y++) out[y][x] = o.tongue && x >= o.tongue[0] && x <= o.tongue[1] && y > ly + d * 0.55 ? 'M' : 'm';
    if (out[ly][x] !== '.' && out[ly + 1 + d][x] === '.') for (let y = ly + 1; y <= ly + d; y++) out[y][x] = '.';   // ahead of the chin: nothing
    if ((o.ut || []).includes(x)) out[ly + 1][x] = 't'; if ((o.fang || []).includes(x)) { out[ly + 1][x] = 't'; if (d > 2) out[ly + 2][x] = 't'; }
    if ((o.lt || []).includes(x) && d > 1) out[ly + d][x] = 't'; if ((o.lfang || []).includes(x) && d > 1) { out[ly + d][x] = 't'; if (d > 3) out[ly + d - 1][x] = 't'; } }
  while (out.length && out[out.length - 1].every((c) => c === '.')) out.pop();
  return out.map((r) => r.join(''));
}
// spec: { shut, open, ears: { up: {g, at, under}, back: {...} }, pivot, pal(p, K) -> colours, special: [[test(p), {g, pivot}]], step }
export function headSet(spec) {
  const cache = new Map();
  return (L, at, p, K) => {
    const hd = (p.hd || 0) + (spec.bias || 0), open = (p.jaw || 0) > (spec.gapeAt ?? 0.35), wide = (spec.wide || (spec.jaws && spec.jaws.wide)) && (p.jaw || 0) > 0.8, earK = (p.ear || 0) > 0.5 ? 'back' : (p.ear || 0) < -0.5 && spec.ears && spec.ears.fwd ? 'fwd' : 'up';
    for (const [test, sp] of spec.special || []) if (test(p)) { stamp(L, sp.g.join('\n'), spec.pal(p, K), sp.pivot, at); return; }
    const sl = -Math.round(clamp(Math.tan((hd * Math.PI) / 180), -(spec.max ?? 0.62), spec.max ?? 0.62) / (spec.step || 0.1)) * (spec.step || 0.1), key = `${open ? (wide ? 2 : 1) : 0}|${earK}|${sl.toFixed(2)}`;
    let g = cache.get(key);
    if (!g) { let rows = open ? (spec.jaws ? openJaw(spec.shut, { ...spec.jaws, slope: wide ? spec.jaws.wide : spec.jaws.slope }) : wide ? spec.wide : spec.open) : spec.shut; const e = spec.ears && spec.ears[earK]; if (e) rows = overlay(rows, e.g, e.at, e.under); g = tiltRows(rows, sl, spec.pivot); cache.set(key, g); }
    stamp(L, g.src, spec.pal(p, K), g.at, at);
  };
}

// ------------------------------------------------------------------------------------------------ gaits
// One leg's paw through a cycle: u = 0 the pad meets the ground; it stays planted for `duty` of the cycle, carried back
// at the ground's own speed; then it lifts, folds, swings through and reaches. Returns [x, y, fold].
export function pawAt(u, o) {
  u = ((u % 1) + 1) % 1; const { duty, x0, stride, lift } = o;
  if (u < duty - 1e-6) { const s = u / duty; return [x0 + stride / 2 - s * stride, 0, o.push && s > 0.74 ? (s - 0.74) * o.push : 0]; }
  const s = (u - duty) / (1 - duty), e = s * s * (3 - 2 * s), bump = (a, b) => (s > a && s < b ? Math.sin((Math.PI * (s - a)) / (b - a)) : 0);
  return [x0 - stride / 2 + e * stride - (o.follow || 0) * bump(0, 0.45) + (o.over || 0) * bump(0.55, 1), -lift * Math.pow(Math.sin(Math.PI * Math.pow(s, o.skew || 1)), 0.8), clamp(Math.sin(Math.PI * Math.pow(Math.min(1, s / (o.fend || 1)), o.fskew || 0.8)) * (o.fold ?? 0.9) + (o.push && s < 0.2 ? (0.26 * o.push) * (1 - s / 0.2) : 0))];
}
// a cycle of n frames. g: { n, dur, stride, duty, ph: [fn, ff, bn, bf], lift: [front, hind], rest: [fx, bx], body(t, i) }
export function gaitCycle(K, g) {
  const fr = [], [fx, bx] = g.rest || K.rest, lf = g.lift, far = g.farX ?? -1;
  for (let i = 0; i < g.n; i++) { const t = i / g.n, F = (ph, x0, hind) => pawAt(t + ph, { duty: g.duty, x0, stride: g.stride, lift: hind ? lf[1] : lf[0], push: hind ? g.push ?? 1.2 : g.pushF ?? 0.5, fold: hind ? g.foldH ?? 0.8 : g.foldF ?? 1, skew: hind ? g.skewH || 1 : g.skewF || 1, fend: hind ? g.fendH || 1 : g.fendF || 1, follow: hind ? g.followH || 0 : g.followF || 0, over: hind ? g.overH || 0 : g.overF || 0 });
    const pose = { fn: F(g.ph[0], fx, false), ff: F(g.ph[1], fx + far, false), bn: F(g.ph[2], bx, true), bf: F(g.ph[3], bx + far, true), ...g.body(t, i) };
    if (g.air) { const a = g.air[i] || 0; for (const k of ['fn', 'ff', 'bn', 'bf']) pose[k][1] -= a; }
    fr.push([Array.isArray(g.dur) ? g.dur[i] : g.dur, pose]); }
  const tot = fr.reduce((a, f) => a + f[0], 0);
  return { loop: true, frames: fr, speed: +(g.stride / (g.duty * tot)).toFixed(3) };
}

// ------------------------------------------------------------------------------------------------ stock animation
// The poses every four-footed kind shares, laid out from its own standing pose (K.base) and its size z (1 = the wolf):
// a four-beat walk, a gallop with a stretched and a gathered flight, a flinch, legs that buckle, a body that rolls on
// to its side and settles. A kind takes what it wants and keys the rest itself.
const TAU = Math.PI * 2;
export function stock(K, o = {}) {
  const B = K.base, [hx, hy] = B.hip, z = o.z ?? -hy / 27, sp0 = B.sp || 0, nk0 = B.nk || 0, hd0 = B.hd || 0;
  const at = (dx, dy, e = {}) => ({ hip: [hx + dx * z, hy + dy * z], ...e });
  const feet = (f = 0, b = 0, fo = [0, 0, 0, 0], y = [0, 0, 0, 0]) => ({ fn: [B.fn[0] + f * z, y[0], fo[0]], ff: [B.ff[0] + f * z, y[1], fo[1]], bn: [B.bn[0] + b * z, y[2], fo[2]], bf: [B.bf[0] + b * z, y[3], fo[3]] });
  const walk = (g = {}) => gaitCycle(K, { n: 8, dur: 5, stride: 20, duty: 5 / 8, ph: [0.75, 0.25, 0, 0.5], lift: [5 * z, 4 * z], ...g, body: (t, i) => ({ hip: [hx, hy - (g.bob ?? 0.8) * z * Math.cos(2 * TAU * (t - 0.31))], sp: sp0 + (g.rock ?? 1.6) * Math.cos(2 * TAU * (t - 0.06)), nk: (g.nk ?? nk0 - 12) + 2.5 * Math.cos(2 * TAU * (t - 0.14)), hd: g.hd ?? hd0 - 8, sw: t * TAU, tl: g.tl ?? 4, scn: 1.6 * z * Math.max(0, Math.cos(TAU * (t - 0.56))), scf: 1.6 * z * Math.max(0, Math.cos(TAU * (t - 0.06))), ...(g.pose ? g.pose(t, i) : {}) }) });
  // the gallop, keyed: hinds land and drive (0-2), the stretched flight (3), fores land and drive (4-6), the gathered flight (7)
  const RK = [[0, 2, 12, 3], [1, 3, 14, 1.5], [2, 1, 12, -1], [2, -4, 7, -3], [1, -2, 1, -2], [0, -2, -3, 0], [-1, -1, -2, 3], [-1, -3, 4, 5.5]];
  const run = (g = {}) => gaitCycle(K, { n: 8, dur: 3, stride: 16, duty: 0.25, ph: [3 / 8, 4 / 8, 7 / 8, 0], rest: [K.rest[0] + 4 * z, K.rest[1] + 5 * z], lift: [11 * z, 11 * z], skewF: 0.6, skewH: 0.7, followH: 10 * z, followF: 4 * z, overF: 5 * z, overH: 3 * z, push: 2, pushF: 1.4, fendF: 0.7, air: [0, 0, 0, 3, 0, 0, 0, 3], farX: -4, ...g,
    body: (t, i) => { const k = RK[i], pit = (g.pitch ?? 1), ar = (g.arch ?? 1); return { hip: [hx + k[0] * z, hy + k[1] * z], sp: sp0 + k[2] * pit, arch: k[3] * z * ar, nk: (g.nk ?? nk0 - 18) + (k[2] - 6) * 0.5, hd: (g.hd ?? hd0 - 4) - (k[2] - 6) * 0.3, ear: 1, tl: (g.tl ?? 36) + 10 * Math.cos(TAU * (t - 0.3)), tc: 10, sw: t * TAU, jaw: g.jaw ?? 0.5, farD: -1, ...(g.pose ? g.pose(t, i) : {}) }; } });
  // a blow: the head snaps away, the haunches drop, the whole body gives two pixels
  const flinch = { ...at(-3, 3), sp: sp0 + 6, arch: 1.4 * z, nk: nk0 + 4, hd: hd0 + 34, jaw: 1, eye: 0, ear: 1, tl: -34, fn: [B.fn[0] - 1 * z, 0, 0], ff: [B.ff[0] - 1 * z, 0, 0], bn: [B.bn[0] - 1 * z, 0, 0], bf: [B.bf[0] - 1 * z, 0, 0] };
  const hurt = { loop: false, frames: [[3, { ...flinch, ...(o.flinch || {}) }], [6, { ...at(-2, 1.5), sp: sp0 + 2, arch: 0.8 * z, nk: nk0 - 4, hd: hd0 + 6, ear: 1, tl: -16, jaw: 0.5 }]] };
  const lieY = -Math.max(...K.prof.map((s) => s[2])) * 0.86;
  const down = { hip: [hx, lieY], sp: 0, arch: -1 * z, roll: 1, nk: -12, hd: -14, jaw: 0.5, eye: 0, ear: 1, tl: -26, tc: 0, fk: { fn: [30, 98, 100], ff: [50, 84, 96], bn: [52, -72, -96, 0.8], bf: [72, -60, -92, 0.8] }, ...(o.down || {}) };
  const buckle = { ...at(-2, 6), sp: sp0 - 10, arch: 2 * z, nk: 0, hd: -18, jaw: 0.6, eye: 0, ear: 1, tl: -30, ...feet(4, 2, [0.2, 0, 0, 0]) };
  const death = { loop: false, frames: [[4, { ...flinch, ...at(-4, 5), nk: nk0 - 6, hd: hd0 + 40, ...(o.flinch || {}) }], [4, { ...buckle }], [4, { ...buckle, hip: [hx - 1 * z, hy * 0.45], sp: sp0, nk: -8, hd: -20, ...feet(8, 7, [0.4, 0.3, 0, 0]) }], [3, { ...down, hip: [hx, lieY - 2 * z], nk: -4, hd: -8, jaw: 1, roll: 0.4 }], [5, { ...down, tl: -34 }], [o.lie ?? 38, { ...down, jaw: 0.3 }], [5, { ...down, jaw: 0.3, crumb: 0.3 }], [5, { ...down, jaw: 0.3, crumb: 0.6 }], [5, { ...down, jaw: 0.3, crumb: 0.85 }]] };
  // the traversal leap, three drawings (the core plays them through a hop, a climb, a gap, a drop or a backstep): the
  // haunches sink and the hind feet come in under the belly (bunched); the body stretches out rising, the forelegs
  // folded up to the chest and the hind legs thrown back; falling, the nose dips and the forelegs reach down and forward
  // for the floor with the hind legs gathered under. The landing: the forehand takes it, the chest drops between the
  // shoulders and the haunches come down after; then it rises back to its stance.
  const g = o.leap || {};
  const jump = { loop: false, frames: [
    [6, { ...at(1, -hy / z * 0.3), sp: sp0 + 4, arch: 2 * z, nk: nk0 + 6, hd: hd0 - 2, ear: 1, tl: -12, br: 1, ...feet(0, 6, [0, 0, 0.1, 0.1]), ...(g.crouch || {}) }],
    [6, { ...at(0, -3), sp: sp0 + 10, arch: -2 * z, nk: nk0 + 4, hd: hd0 + 4, ear: 1, tl: 30, tc: 6, jaw: g.jaw ?? 0.5, ...feet(6, -10, [0.9, 0.9, 0.35, 0.45], [-11 * z, -9 * z, -7 * z, -9 * z]), farD: -1, ...(g.rise || {}) }],
    [6, { ...at(0, -1), sp: sp0 - 9, arch: 0.6 * z, nk: nk0 - 6, hd: hd0 - 6, ear: 1, tl: 22, jaw: g.jaw ?? 0.5, ...feet(6, 5, [0, 0.1, 0.7, 0.8], [-2 * z, -4 * z, -9 * z, -11 * z]), ...(g.fall || {}) }]] };
  const land = { loop: false, frames: [
    [4, { ...at(1, -hy / z * 0.24), sp: sp0 - 8, arch: 1.6 * z, nk: nk0 - 8, hd: hd0 - 8, ear: 1, tl: 14, ...feet(3, 4), ...(g.squash || {}) }],
    [6, { ...at(0, -hy / z * 0.07), sp: sp0 - 2, arch: 0.4 * z, nk: nk0 - 2, hd: hd0 - 3, tl: 6, ...feet(1, 1), ...(g.settle || {}) }]] };
  return { z, at, feet, walk, run, flinch, hurt, down, buckle, death, jump, land };
}
