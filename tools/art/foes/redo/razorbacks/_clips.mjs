// How the two apes are set in motion. A clip is a list of keys [ticks, pose, extra]; a pose is what differs from the ape at rest, in pixels.
// What hangs on them is not drawn by eye: the broken chain is a rope of links under gravity that drapes over the rump, drags on the floor and is
// pulled by its hold on the back; the padlock is a pendulum; the mane leans and stretches after the head. Each is run tick by tick
// through the clip, from how it hangs when the ape stands, so that it is the same at the end of one clip and the start of the next.
import { clamp, pad, boulder, PAL } from './_ape.mjs';
export const mix = (a, b, t) => (typeof a === 'number' ? a + (b - a) * t : Array.isArray(a) ? (typeof b === 'object' && b && b.length === a.length ? a.map((v, i) => mix(v, b[i], t)) : t < 0.5 ? a : b) : t < 0.5 ? a : b);
export const mixP = (a, b, t) => Object.fromEntries(Object.keys({ ...a, ...b }).map((k) => [k, k in a && k in b ? mix(a[k], b[k], t) : k in b ? b[k] : a[k]]));
// a foot in a walk, u 0..1 through its step: on the floor for `on` of it, carried back by the way he goes (span px), then up and over
export const step = (u, on, span, lift) => { u -= Math.floor(u); if (u < on) return [span / 2 - (span * u) / on, 0]; const v = (u - on) / (1 - on), s = v * v * (3 - 2 * v); return [-span / 2 + span * s, lift * Math.sin(v * Math.PI)]; };
// ---- the chain. N links of L px from the hold; w: { go: px a tick the floor runs back, g: gravity, floor: is there one, blow: what the air does to it }
const N = 13, L = 6;
export const hung = ([x, y]) => { const P = []; for (let i = 0; i <= N; i++) { const s = i * L, d = Math.max(0, -3 - y); P.push(s < d ? [x - 8 * Math.min(1, s / 20), y + s] : [x - 8 - (s - d), -3]); } return { P, V: P.map(() => [0, 0]), q: 0, qv: 0, lean: 0, len: 1, was: null }; };
function rope(S, hold, balls, w) {
  const { P, V } = S, g = w.g ?? 0.5, fl = w.floor === false ? 1e9 : -3;
  for (let i = 1; i <= N; i++) { const lies = P[i][1] >= fl - 0.6; V[i][1] += g; V[i][0] = V[i][0] * (lies ? 0.45 : 0.94) - (lies ? 0.3 * (w.go || 0) : 0); V[i][1] *= 0.94; if (w.blow) V[i][1] -= w.blow * (0.6 + 0.4 * Math.sin(i * 1.7 + (w.t || 0) * 0.5)); }
  const O = P.map((p) => [...p]); for (let i = 1; i <= N; i++) { P[i][0] += V[i][0]; P[i][1] += V[i][1]; } P[0] = [...hold];
  for (let k = 0; k < 24; k++) {
    for (let i = 1; i <= N; i++) { const a = P[i - 1], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 0.01, e = (d - L) / d; if (i === 1) { b[0] -= dx * e; b[1] -= dy * e; } else { a[0] += dx * e * 0.5; a[1] += dy * e * 0.5; b[0] -= dx * e * 0.5; b[1] -= dy * e * 0.5; } }
    for (let i = 1; i <= N; i++) { for (const [x, y, r] of balls) { const dx = P[i][0] - x - (i < 9 ? r * 0.35 : 0), dy = P[i][1] - y, d = Math.hypot(dx, dy) || 0.01; if (d < r) { P[i][0] = x + (dx / d) * r; P[i][1] = y + (dy / d) * r; } } if (P[i][1] > fl) P[i][1] = fl; }
    P[0] = [...hold];
  }
  for (let i = 1; i <= N; i++) V[i] = [clamp(P[i][0] - O[i][0], -7, 7), clamp(P[i][1] - O[i][1], -7, 7)];
}
const copy = (S) => ({ P: S.P.map((p) => [...p]), V: S.V.map((p) => [...p]), q: S.q, qv: S.qv, lean: S.lean, len: S.len, was: S.was && [...S.was] });
// A = { rest, geo(p) -> { hold, balls, head, tips, sh, body }, draw(p) }; still: how it hangs when he stands
export function settle(A, pose = {}, w = {}) { const p = { ...A.rest, ...pose }, g = A.geo(p), S = hung(g.hold); for (let i = 0; i < 260; i++) tick(S, p, g, w); return S; }
function tick(S, p, g, w) {
  rope(S, g.hold, g.balls, w); const was = S.was || g.head, vx = g.head[0] - was[0] + (w.go || 0), vy = g.head[1] - was[1]; S.was = [...g.head];
  const ax = vx - (S.vx || 0); S.vx = vx; S.qv += -0.09 * S.q - 0.13 * S.qv - ax * 0.55; S.q = clamp(S.q + S.qv, -3.4, 3.4);             // the padlock
  S.lean += (clamp(p.lean + vx * 11, -5, 42) - S.lean) * 0.2; S.len += (clamp(p.mane + vy * 0.09, 0.32, 1.9) - S.len) * 0.2;                                     // the fire: it leans away from where it goes, stands up as it drops
}
// o: loop, from: a settled state to begin in (another clip's end), and all of w; keys' extra: { hit, ev, pt, sm: 'n' | 'f' | 'nf' the hands that leave a smear, on: false keeps it off }
export function cook(A, keys, o = {}) {
  const P = keys.map((k) => ({ ...A.rest, ...k[1] })), S = copy(o.from || A.still), n = P.length, frames = [], ends = [], T0 = keys.reduce((a, k) => a + k[0], 0); let t0 = 0, prev = o.loop ? P[n - 1] : { ...A.rest, ...(o.was || {}) };
  for (let r = o.loop ? 7 : 0; r >= 0; r--) { t0 = 0; for (let i = 0; i < n; i++) { const [d, , x = {}] = keys[i], m = Math.max(1, Math.min(d - 1, x.take ?? 3)), at = !o.loop && i === n - 1 ? d - 1 : Math.floor(d * 0.55);
    for (let t = 0; t < d; t++) { const p = mixP(prev, P[i], Math.min(1, (t + 1) / m)); tick(S, p, A.geo(p), { ...o, ...(x.w || {}), t: t0 + t }); if (r === 0 && t === at) P[i] = { ...P[i], tail: P[i].tail || S.P.map((q) => [...q]), swing: Math.round(S.q), lean: S.lean, mane: S.len, ph: ((t0 + t) / (o.loop ? T0 : 38)) * Math.PI * 2 }; } t0 += d; prev = P[i]; } }
  const hit = {}, ev = {}, pt = {}; keys.forEach(([, , x = {}], i) => { if (x.hit) hit[i] = x.hit; if (x.ev) ev[i] = x.ev; if (x.pt) pt[i] = x.pt; });
  P.forEach((p, i) => { const f = A.draw(p), x = keys[i][2] || {}; if (x.sm) { const a = A.geo(P[i - 1]), b = A.geo(p); for (const k of x.sm) sweep(f, b.sh[k], x.at || a.tips[k], b.tips[k], x.dir ?? 1, x.wide ?? 6, x.tail ?? 0.8, x.tone || A.trail); } if (x.tr) tracks(f, x.tr, A.edge); if (o.top) trim(f.img, f.oy - o.top); frames.push(f); ends.push(A.geo(p).body.map(Math.round)); });
  const out = { frames, dur: keys.map((k) => k[0]), body: ends, loop: !!o.loop }; if (Object.keys(hit).length) out.hit = hit; if (Object.keys(ev).length) { out.ev = ev; out.pt = pt; } Object.defineProperty(out, 'end', { value: S, enumerable: false }); for (const k of ['go', 'shut']) if (o[k + 'K']) out[k] = o[k + 'K']; return out;
}
// the vault's underside: what is over it is in the stone; a colour the cut leaves standing alone takes its neighbour's
function trim(img, y0) { const { d, w } = img; d.fill(0, 0, y0 * w); for (let y = y0; y < y0 + 7; y++) for (let x = 1; x < w - 1; x++) { const k = y * w + x, c = d[k]; if (!c) continue; const n = new Map(); let same = 0; for (let j = y > y0 ? -1 : 0; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = d[k + j * w + i]; if (q === c) same++; else if (q) n.set(q, (n.get(q) || 0) + 1); } if (!same && n.size) d[k] = [...n].sort((a, b) => b[1] - a[1])[0][0]; } }
// what the knives leave behind them: one thin hard crescent from where the tips were to where they are, about the shoulder; nothing at its tail, broadest near its head, and never so bright or so broad that it could be a blade
const SM = PAL.PHOBOS.smear;
export function sweep(f, c, a, b, dir, w, tail, tone = SM) {
  const { img, ox, oy } = f, ra = Math.hypot(a[0] - c[0], a[1] - c[1]), rb = Math.hypot(b[0] - c[0], b[1] - c[1]), s0 = Math.atan2(a[1] - c[1], a[0] - c[0]); let s1 = Math.atan2(b[1] - c[1], b[0] - c[0]); if (dir > 0) while (s1 < s0) s1 += Math.PI * 2; else while (s1 > s0) s1 -= Math.PI * 2; if (Math.abs(s1 - s0) > 4.4) return;
  const R = Math.max(ra, rb) + 1, a0 = s0 + (s1 - s0) * tail; for (let Y = Math.max(0, Math.floor(c[1] - R + oy)); Y < Math.min(oy, c[1] + R + oy); Y++) for (let X = Math.max(0, Math.floor(c[0] - R + ox)); X < Math.min(img.w, c[0] + R + ox); X++) {
    if (img.d[Y * img.w + X]) continue; const dx = X + 0.5 - ox - c[0], dy = Y + 0.5 - oy - c[1], r = Math.hypot(dx, dy); let an = Math.atan2(dy, dx); if (dir > 0) { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; } else { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; }
    const t = (an - a0) / (s1 - a0); if (t < 0 || t > 1) continue; const q = tail + (1 - tail) * t, ro = ra + (rb - ra) * q, k = w * Math.pow(t, 0.7) * (t > 0.86 ? 1 - (t - 0.86) * 2 : 1), d = ro - r; if (d < 0 || d > k || k < 0.8) continue; img.d[Y * img.w + X] = tone[d < 1.3 ? (t > 0.55 ? 2 : 1) : t > 0.4 ? 1 : 0];
  }
}
// a rake's tracks, one thin line to a claw: { c: [x, h] the middle of the circles they lie on, t: [[radius, height it begins at, length], ...] the top claw's first }.
// Each runs up from beside its claw, two pixels broad and bright for its first seven, then the claws' middle tone, its tail in dashes, the last of them one pixel.
// It keeps two pixels clear of the ape and has no ink, so that it is air and never a blade. tone: [middle, bright]
export function tracks(f, { c: [cx, ch], t }, [mid, hi]) {
  const { img, ox, oy } = f, { w, h } = img, was = img.d.slice(), free = (X, Y) => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const a = X + i, b = Y + j; if (a >= 0 && a < w && b >= 0 && b < h && was[b * w + a]) return false; } return true; };
  const DASH = { 18: [7, 1, 5, 2, 3], 14: [7, 2, 5], 12: [7, 2, 3], 11: [6, 2, 3] };
  for (const [r, h0, l] of t) { const a0 = Math.asin((h0 - ch) / r); let at = 0; DASH[l].forEach((n, k) => { if (k % 2 === 0) for (let q = at; q < at + n - 0.01; q += 0.25) { const a = a0 + (q + 0.5) / r, X = Math.floor(cx + Math.cos(a) * r + ox), Y = Math.floor(oy - ch - Math.sin(a) * r); for (let i = 0; i < (n > 3 ? 2 : 1); i++) if (Y < oy && Y >= 0 && X - i >= 0 && X < w && free(X - i, Y)) img.d[Y * w + X - i] = k || i ? mid : hi; } at += n; }); }
}
// the stone they throw, six turns of it
export const STONE = Array.from({ length: 6 }, (_, i) => { const D = pad(1); boulder(D, [0, -40], i * 60, PAL.FOES_BEASTS.grot); const f = D.done(false); return { ...f, oy: f.oy - 40 }; });
// what both share of a walk: eight keys of five ticks, five pixels of ground to a key; what stands stays where it stands
export const gait = (f) => Array.from({ length: 8 }, (_, i) => [5, f(i / 8, (c, u, lift = 6) => { const [x, h] = step(u, 0.5, 20, lift); return [c + x, h]; })]);
// a length of chain in the fist: from (x, h) out along a0 degrees, turning to a1 by its end; flat: how round its circle looks; never through the floor
export const lash = (x, h, a0, a1, len = 66, flat = 1) => { const P = []; let X = x, Y = h; for (let i = 1; i <= 9; i++) { const a = (a0 + (a1 - a0) * (i / 9)) * Math.PI / 180; X += Math.cos(a) * len / 9; Y += Math.sin(a) * flat * len / 9; if (Y < 3) Y = 3; P.push([X, -Y]); } return P; };
