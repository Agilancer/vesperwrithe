// A knight as the bake and the game's painters know one: knight(suit) -> the rig the families, the techniques and the
// death sheets use (kindOf, figure, solve, air, tipOf), on the bones of body.mjs. Clips are keyed in a man's pixels; the
// rig grows them (cfg.k), works out the cloth, the smears and the blows' boxes from where the weapon really goes.
import { Ctx } from './body.mjs';
import { solver, drawKnight, hang, sweep, V3, clamp, lerp, blend, PAL } from './body.mjs';
import { withAir } from '../_garrison.mjs';
const { add } = V3, R = Math.round;
export const f = (dur, p, x = {}) => ({ dur, p, ...x });
// a forge that draws nothing and only knows how low what it is given comes (y down, the floor at 0)
class Plumb { constructor() { this.y = -1e9; } at(y) { if (y > this.y) this.y = y; } tube(P, r) { P.forEach((q, i) => this.at(q[1] + r[i])); } ball(q, r) { this.at(q[1] + r); } panel(o, U, W, pts) { for (const [a, b] of pts) this.at(o[1] + U[1] * a + W[1] * b); } mesh(R) { for (const r of R) for (const q of r) this.at(q[1]); } poly(P) { for (const q of P) this.at(q[1]); } sprite(im, x, y) { this.at(y + im.h); } }
export function knight(s) {
  const sk = solver(s), k = sk.k, STAND = s.stand || {}; s.wlen = s.wlen || 26;
  for (const c of s.cloth || []) { c.suit = c.suit || (() => s); }
  const P = (o = {}) => { const r = { ...STAND, ...o }; if (o.both !== undefined) delete r.hf; if (o.hf) delete r.both; return r; };
  const figure = (p, o) => drawKnight(s, sk, p, o);
  // cloth, worked through the clip as it plays
  const drape = (an) => { if (!(s.cloth || []).length) return an; const fr = an.frames.map((q) => ({ g: sk.solve(q.p), d: q.dur, adv: q.adv || 0, air: q.p.air })), out = an.frames.map(() => ({}));
    for (const c of s.cloth) { const N = hang(fr, an.loop, c); N.forEach((n, i) => { out[i][c.id] = n; }); } an.frames = an.frames.map((q, i) => ({ ...q, p: { ...q.p, cloth: out[i] } })); return an; };
  // the blow's box: where the weapon was between the last key and this one, from s0 to its point, out ahead of him
  const boxOf = (poses, h) => { if (h.ball) { const b = poses[poses.length - 1].ball, r = (h.pad ?? 8), x0 = Math.max(2, b[0] - r - (h.back || 0)), y0 = b[1] + r + (h.up || 0); return [R(x0 * k), R(-y0 * k), R((b[0] + r - x0) * k), R((y0 - Math.max(0, b[1] - r - (h.down || 0))) * k)]; } if (poses.length < 2) poses = [poses[0], poses[0]]; const s0 = h.s0 ?? s.wlen * 0.45, s1 = h.s1 ?? s.wlen, w = sweep(sk, poses, s0, s1, { n: 8, from: h.from ?? 0.3, far: h.far, e1: h.e1, e0: h.e0 }), pad = (h.pad ?? 2.5) * k, xs = [], ys = []; for (const q of [...w.a, ...w.b]) { if (q[0] < (h.min ?? 2) * k) continue; xs.push(q[0]); ys.push(q[1]); } if (!xs.length) return null; const x0 = Math.max((h.min ?? 2) * k, Math.min(...xs) - pad), y0 = Math.min(...ys) - pad, x1 = Math.max(...xs) + pad, y1 = h.floor ? 0 : Math.min(0, Math.max(...ys) + pad); return [R(x0), R(y0), R(x1 - x0), R(y1 - y0)]; };
  const low = (p) => { const g = sk.solve(p), V = new Plumb(); s.weapon(new Ctx(V, g, s, p), g.armN.hand, g.U, p); return V.y; };
  const rest = (p) => { if (!s.weapon || p.wn === null || p.lying || p.w === undefined) return p; const tol = (p.embed ?? 1.5) * k; let q = p, over = low(q) - tol; if (over <= 0) return p; const a = ((q.w % 360) + 540) % 360 - 180, sg = a >= 0 ? 1 : -1; if (Math.abs(a) < 14 || Math.abs(a) > 100) return { ...q, hn: [q.hn[0], q.hn[1] + Math.min(14, over / k), q.hn[2]] }; for (let i = 0; i < 16 && over > 0 && Math.abs(q.w - p.w) < 34; i++) { q = { ...q, w: q.w + sg * 2.5 }; over = low(q) - tol; } return over > 0 ? { ...q, hn: [q.hn[0], q.hn[1] + Math.min(10, over / k), q.hn[2]] } : q; };
  // the off hand is on the haft or the bake is wrong: it is slid along the grip to where his arm can have it; a clip that
  // goes round keeps one grip. Then his chest is turned a little to help it
  const short = (p, b) => { const g = sk.solve({ ...p, both: b }); return V3.len(V3.sub(g.armF.hand, add(g.armN.hand, g.U, b * k))) / k; };
  const grips = (F, loop, two) => { if (!two) return F; const cand = (b0) => { const L = [b0]; for (let d = 1; d <= 14; d++) for (const e of [-Math.sign(b0) * d, Math.sign(b0) * d]) { const b = b0 + e; if (b * b0 > 0 && Math.abs(b) >= 3.5 && Math.abs(b) <= 20) L.push(b); } return L; };
    const seek = (Ps) => { let best = null; for (const b of cand(Ps[0].both)) { const e = Math.max(...Ps.map((p) => short(p, b))); if (e < 0.7) return [b, e]; if (!best || e < best[1] - 0.05) best = [b, e]; } return best; };
    const fit = (p) => { if (p.both === undefined || p.wn === null) return p; let [b, e] = seek([p]); if (e < 0.7) return b === p.both ? p : { ...p, both: b }; let best = [e, { ...p, both: b }]; const y0 = p.yaw ?? 32; for (const [dy, dx] of [[8, 0], [-8, 0], [16, 0], [-16, 0], [8, -3], [-8, -3], [16, -3], [24, 0], [-24, 0], [16, -6], [-16, -6], [28, -6]]) { const q = { ...p, yaw: y0 + dy, yawP: p.yawP ?? y0 * 0.55, hn: [p.hn[0] + dx * Math.sign(p.hn[0] || 1), p.hn[1], p.hn[2]] }, [b2, e2] = seek([q]); if (e2 < best[0] - 0.1) best = [e2, { ...q, both: b2 }]; if (e2 < 0.7) break; } return best[1]; };
    if (!loop) return F.map((q) => ({ ...q, p: fit(q.p) })); const Ps = F.map((q) => q.p); if (Ps.some((p) => p.both === undefined)) return F.map((q) => ({ ...q, p: fit(q.p) })); const [b, e] = seek(Ps); return e < 0.9 ? F.map((q) => ({ ...q, p: b === q.p.both ? q.p : { ...q.p, both: b } })) : F.map((q) => ({ ...q, p: fit(q.p) })); };
  // a foot that comes to stand somewhere else has been lifted on the way
  const steps = (F, loop) => (loop ? F : F.map((q, i) => { if (!i || q.p.air || q.p.lying || F[i - 1].p.air || q.hit) return q; const p = { ...q.p }; let ch = false; for (const n of ['fn', 'ff']) { const a = F[i - 1].p[n], b = p[n]; if (!a || !b || a[1] >= 1 || b[1] >= 1 || Math.abs(b[2] || 0) > 30) continue; const d = b[0] - a[0] + (F[i - 1].adv || 0); if (Math.abs(d) < 3.5) continue; ch = true; p[n] = q.dur >= 10 ? [b[0], 0.8, d < 0 ? 16 : -12] : [b[0], 2.6, d < 0 ? 18 : -14]; } return ch ? { ...q, p } : q; }));
  // what he let go comes to lie as it would: turned till it is as low as it can be, on the flags and not in them
  const lowOf = (F) => { const [x, h, a, z = 6] = F, w = (a * Math.PI) / 180, U = [Math.sin(w), Math.cos(w), 0], p = { ...STAND, lying: 1 }, V = new Plumb(); s.weapon(new Ctx(V, sk.solve(STAND), s, p), [x * k, -h * k, z], U, p); return V.y / k; };
  let laid = null; const lay = (p) => { const F = p.floorW; if (!F || !s.weapon || F[1] < -5) return p; if (F[1] >= 5) { const o = lowOf(F); return o > 0 ? { ...p, floorW: [F[0], F[1] + o, F[2], F[3]] } : p; } if (!laid) { let best = null; for (let d = -44; d <= 44; d += 2) { const h = lowOf([F[0], 0, F[2] + d, F[3]]), c = h + Math.abs(d) * 0.02; if (!best || c < best[0]) best = [c, h, F[2] + d]; } laid = best; } return { ...p, floorW: [F[0], laid[1] + 0.2, laid[2], F[3]] }; };
  const grown = (A) => { for (const an of Object.values(A)) { if (an._k) continue; an._k = 1; const F0 = steps(grips(an.frames.map((q) => { const p = lay(rest(q.p)); return p === q.p ? q : { ...q, p }; }), an.loop, !!s.weapon), an.loop); an.frames = F0.map((q, i) => { const r = { ...q }, back = q.sw ? (q.sw.back ?? 1) : 1, prev = F0.slice(Math.max(0, i - back), i + 1).map((e) => e.p); if (q.sw && q.sw.via && prev.length > 1) prev.splice(prev.length - 1, 0, { ...q.p, ...q.sw.via });
      if (q.adv) r.adv = +(q.adv * k).toFixed(3); if (Array.isArray(q.pt)) r.pt = q.pt.map((v) => R(v * k)); if (q.pt === 'tip' || q.pt === 'hand') { const g = sk.solve(q.p), t = q.pt === 'tip' ? add(g.armN.hand, g.U, s.wlen * k) : g.armN.hand; r.pt = [R(t[0]), R(t[1])]; }
      if (q.sw && prev.length > 1) r.p = { ...q.p, smear: sweep(sk, prev, q.sw.s0 ?? s.wlen * 0.4, q.sw.s1 ?? s.wlen, { R: s.smearR, front: 9, ...q.sw }) };
      if (q.hit === true || (q.hit && !Array.isArray(q.hit))) r.hit = boxOf(q.sw ? prev : F0.slice(Math.max(0, i - (q.hit.still ? 0 : 1)), i + 1).map((e) => e.p), q.hit === true ? {} : q.hit); else if (Array.isArray(q.hit)) r.hit = q.hit.map((v) => R(v * k));
      if (s.live) r.p = { ...r.p, fi: i }; delete r.sw; return r; }); if (an.meta && an.meta.hit && !an.meta.box) { const B = an.frames.map((e) => e.hit).filter(Array.isArray); if (B.length) { const x0 = Math.min(...B.map((b) => b[0])), y0 = Math.min(...B.map((b) => b[1])), x1 = Math.max(...B.map((b) => b[0] + b[2])), y1 = Math.max(...B.map((b) => b[1] + b[3])); an.meta = { ...an.meta, box: [x0, y0, x1 - x0, y1 - y0] }; } } drape(an); } return A; };
  const kindOf = (anims) => ({ look: null, anims: () => { const A = typeof anims === 'function' ? anims() : anims; if (A.idle && !A.jump) Object.assign(A, airborne(P, s.air || {})); return grown(A); }, draw: figure, extra: (atlas, meta) => { const k0 = meta.kinds[s.id]; if (k0) { k0._polish = false; k0._relief = false; } } });
  s.audit = { low, short, k };
  const rig = { cfg: { ...s, Z: k, stand: STAND }, Z: k, k, B: { ...sk.B, T: sk.B.T }, S: s.M, P, solve: sk.solve, sk, figure, kindOf, drape, tipOf: (p, l = s.wlen) => { const g = sk.solve(p); return add(g.armN.hand, g.U, l * k).slice(0, 2); }, suit: s };
  // jump and land, over his carry
  rig.air = (kd) => kd;
  return rig;
}
// a marching foot: down for pl keys of n, going back under him as fast as he goes on, then swung through low
export const stepFoot = (i, o) => { const n = o.n || 8, pl = o.pl || 5, A = o.adv, X0 = o.x0 ?? 7; i = ((i % n) + n) % n; if (i < pl) return i === pl - 1 ? [X0 - A * i, 1.4, 18] : [X0 - A * i, 0, 0]; const sw = n - pl, t = (i - pl + 1) / (sw + 1), lift = o.lift || [4.4, 5.4, 2.6], pit = [34, 8, -14]; return [lerp(X0 - A * (pl - 1), X0, t), lift[Math.min(i - pl, lift.length - 1)], pit[Math.min(i - pl, 2)]]; };
export function march(P, o) {
  const n = o.n || 8, H = o.h ?? 33.6, bob = o.bob || [-0.9, -1.4, 0, 0.8, -0.9, -1.4, 0, 0.8], sw = [1, 0.8, 0.3, -0.5, -1, -0.8, -0.3, 0.5];
  return { loop: true, frames: Array.from({ length: n }, (_, i) => { const b = bob[i % bob.length], late = bob[(i + n - 1) % bob.length], s = sw[i % sw.length]; return f(o.dur || 6, P({ hip: [0, H + b], fn: stepFoot(i, o), ff: stepFoot(i + n / 2, o), yaw: (P().yaw ?? 32) - s * (o.turn ?? 7), yawP: (P().yaw ?? 32) * 0.55 + s * (o.hipTurn ?? 6), ...(o.each ? o.each(i, { b, late, s }) : {}) }), { adv: o.adv }); }) };
}
function airborne(P, o) {
  const b = P(), H = b.hip[1], tk = o.tuck ?? 0.8, sq = o.sq ?? 1, ride = (q, dx, dh) => { const r = { ...b, ...q, hip: [b.hip[0] + dx, H + dh] }; for (const key of ['hn', 'hf']) if (b[key]) r[key] = [b[key][0] + dx + (q.arm?.[0] || 0), b[key][1] + dh + (q.arm?.[1] || 0), b[key][2]]; if (b.ball) r.ball = [b.ball[0] + dx, b.ball[1] + dh, b.ball[2]]; delete r.arm; return r; };
  const ln = b.lean || 0, w = o.w || [0, 0, 0, 0, 0], W = (i) => (b.w === undefined ? {} : { w: b.w + w[i] });
  return { jump: { loop: false, frames: [
      f(6, ride({ lean: ln + 14, curl: (b.curl || 0) + 4, fn: [6, 0, 0], ff: [-7, 1, 18], arm: [-1, 0], ...W(0) }, 1, -8.5 * sq)),
      f(8, ride({ lean: ln + 4, air: 1, fn: [8, 9 * tk + 2, -4], ff: [-8, 4 * tk + 1, 38], arm: [1, 2], ...W(1) }, 1, 1)),
      f(8, ride({ lean: ln - 2, air: 1, fn: [7, 3.5 * tk, 16], ff: [-7, 5 * tk, 20], arm: [1, 5], ...W(2) }, 0, 1))] },
    land: { loop: false, frames: [f(4, ride({ lean: ln + 18, curl: (b.curl || 0) + 6, ha: 8, fn: [7, 0, 0], ff: [-8, 0, 0], arm: [0, -1], ...W(3) }, 1.5, -11 * sq)), f(6, ride({ lean: ln + 6, fn: [6, 0, 0], ff: [-7, 0, 0], ...W(4) }, 0.5, -3 * sq))] } };
}
// the oath lets go: fourteen keys on the garrison's clock. o: reel, stagger, buckle, kneel, sink [two], heap (poses); path
// (where the loose helm passes: [x, h, turn] five times); wisp [x, h] (where the light leaves him); pts [clang, heap]
export function collapse(o) {
  const hm = (i, eye) => ({ helmOff: { x: o.path[i][0], h: o.path[i][1], r: o.path[i][2], eye } }), ws = (t) => ({ fx: [wisp(o.wisp, t, o.oath)] }), rest = hm(4, 4);
  return { loop: false, frames: [f(4, o.reel), f(7, o.stagger), f(5, o.buckle), f(10, o.kneel),
    f(4, { ...o.sink[0], ...hm(0, 1), ...ws(0) }, { ev: 'clang', pt: o.pts[0] }), f(4, { ...o.sink[1], ...hm(1, 2), ...ws(0.18) }), f(4, { ...o.heap, ...hm(2, 3), ...ws(0.36) }, { ev: 'heap', pt: o.pts[1] }),
    f(5, { ...o.heap, ...hm(3, 4), ...ws(0.55) }), f(6, { ...o.heap, ...rest, ...ws(0.74) }), f(8, { ...o.heap, ...rest, ...ws(0.9) }), f(30, { ...o.heap, ...rest }), ...[0.3, 0.55, 0.8].map((d) => f(5, { ...o.heap, ...rest }, { o: { dissolve: d } }))] };
}
// the light that walked him, going up: a flame-shaped mote, whole clusters, thinning as it climbs
const WSP = [['..1..', '..2..', '.232.', '.343.', '23432', '23432', '.232.', '..1..'], ['..1.', '.12.', '.23.', '1342', '.342', '.23.', '..1.'], ['.1.', '.2.', '232', '.3.', '.2.'], ['.1', '12', '21', '.1']];
export const wisp = (at, t, R0) => { const fn = (F, c) => { const R1 = R0 || c.s.oath || PAL.FOES_GARRISON.oath, g = WSP[Math.min(3, Math.floor(t * 4))], x = R(at[0] * c.k + Math.sin(t * 7) * 2.5) + F.ox - 2, y = R(-(at[1] + t * 30) * c.k) + F.oy; g.forEach((r, j) => [...r].forEach((q, i) => { if (q !== '.') F.img.px(x + i, y + j, R1[+q]); })); }; fn.key = 'wisp' + at + t; fn.toString = () => fn.key; return fn; };
