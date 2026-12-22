// The knight lords on Lord Straker's own bones: the panoply (tools/art/foes/panoply/, the thirty-five knights' rig) brought
// up to a lord's size. A lord is two and three times a man, so a plate that is five pixels on a knight is fifteen here, and
// fifteen pixels want their own work: `gothic()` is that finer hand, laid in the picture's own pixels, never a scaled one.
// `Lord` bakes a suit's clips the way the game's boss modules read them (frames, dur, loop, pt.hand / tip / head / chest /
// hip, and the lists of frames a module asks for by name).
import { V3, lum, step, nq, clamp, lerp, PAL, Ctx, shiftTone, finishPixels, outline, blend } from '../foes/panoply/body.mjs';
import { Forge } from '../foes/panoply/vol.mjs';
import { hang, strand } from '../foes/panoply/cloth.mjs';
import { PLUME } from '../foes/panoply/plume.mjs';
import { Atlas, Img } from '../px.mjs';
import { Frame } from '../rig.mjs';
import { contact } from './_pk.mjs';
import { pathToFileURL } from 'node:url';
export * from '../foes/panoply/body.mjs';
export { haft, blade, hilt, edgeOf, axe, spike, facet } from '../foes/panoply/arms.mjs';
export { HUNG, horn } from '../foes/panoply/plume.mjs';
export { knight, march, f } from '../foes/panoply/rig.mjs';
export { contact, PLUME };
const { add } = V3, R = Math.round;

// ---------------------------------------------------------------- the finer hand
// A rivet: two pixels of light with their own shadow under them. (x, y) from its middle, in px -> +2, -2 or 0
const rivet = (x, y) => (x * x + y * y < 1.5 ? 2 : (x - 0.7) ** 2 + (y - 0.9) ** 2 < 2.3 ? -2 : 0);
const wrap = (v, m) => ((v % m) + m) % m;
// a running scroll in a band `h` px high: a vine that turns back on itself, a leaf in every bend
const vine = (u, v, h, p = 13) => { const a = (u / p) * Math.PI * 2, y = Math.sin(a) * h * 0.3; if (Math.abs(v - y) < 0.62) return 1; const c = wrap(u + p / 4, p / 2) - p / 4, s = Math.cos(a - Math.PI / 2) > 0 ? 1 : -1; return Math.hypot(c - 0.8, v + s * h * 0.1) < 1.15 ? 1 : 0; };
// o: etch (a gilt vine in the bands of the great plates: 0 none), strap (the leather of the greaves' buckles), rivets, flute
// (px between the flutes, 0 none), T (what the etching is gilt with)
export const gothic = (o = {}) => (c, part, shade, rk, rows) => {
  const m = /^(thigh|shin|uarm|farm|cuff|tasset|pauld|gorget|faulds)([NF])?$/.exec(part); if (!m) return shade;
  const what = m[1], far = m[2] === 'F', k = c.k, T = o.T || c.T || PAL.ENV.gold, etch = o.etch ?? 1, fl = o.flute ?? 5, d = far ? 1 : 0, r = rk ? Math.max(...rk) * k : 0;
  const gilt = (n, e = 0) => T[clamp(step(lum(n), [0.05, 0.5, 0.88]) + 1 - d + e, 0, T.length - 1)], hold = new Set(c.T || []);
  return (q) => {
    const b = shade(q); if (!b) return b; const n = nq(q);
    if (rows) {   // the lames that go round him: a rivet at every few px along each
      if (what === 'faulds') { const e = q.i % 3, w = wrap(q.j * 1.9 * k * 0.55, 9) - 4.5; if (!q.back && e > 1.0 && e < 2.0 && !hold.has(b)) { const x = rivet(w, (e - 1.5) * 1.6 * k); if (x) return shiftTone(b, x); } }
      return b; }
    if (hold.has(b)) return b; const ax = Math.asin(clamp(q.s, -1, 1)) * r, u = q.u, L = q.q > 1e-3 ? u / q.q : 1, end = L - u;
    if (what === 'pauld') {   // the crown fluted like a shell from under its hem, the hem's own row of rivets on every lame
      if (q.q > 0 && end > 1.5) { const x = rivet(wrap(ax + 40, 9) - 4.5, end - L * 0.3 - 3.2); return x && L > 12 ? shiftTone(b, x) : b; }
      if (q.q > 0 || !fl) return b; const e = Math.sqrt(1 - q.nz * q.nz), w = wrap((Math.atan2(q.ny, q.nx) * 180) / Math.PI + 400, 17) - 8.5, px = (w * Math.PI / 180) * e * r; if (e < 0.34 || e > 0.95) return b; if (Math.abs(px) < 0.75) return shiftTone(b, -2); if (px > 0 && px < 1.9 && lum(n) > 0.25) return shiftTone(b, 1); return b; }
    if (what === 'shin') {
      for (const t of [0.3, 0.7]) { const e = u - L * t; if (Math.abs(e) < 2.4 && q.s * (q.nx > 0 ? 1 : -1) < 2) { const S = o.strap || PAL.HERO.leather, bk = Math.abs(ax - r * 0.1) < 2.6; if (bk) return Math.abs(e) < 1 && Math.abs(ax - r * 0.1) < 1.3 ? S[0] : gilt(n); return S[clamp((e < -1.2 ? 3 : e > 1.2 ? 1 : 2) - d, 0, 4)]; } if (Math.abs(e - 3) < 0.8) return shiftTone(b, -2); }
      if (etch && u > L * 0.36 && u < L * 0.64) { const v = ax + r * 0.62; if (Math.abs(v) < 3.6) { if (Math.abs(v) > 2.6) return gilt(n, -1); return vine(u, v, 5) ? gilt(n, 0) : shiftTone(b, -2); } } return b; }
    if (what === 'thigh') { if (u < L * 0.62) { const fan = ax / (0.5 + 0.5 * q.q), w = wrap(fan + 60, 9); if (fl && u > L * 0.2) { if (w < 1.1) return shiftTone(b, -1); if (w < 2.2 && lum(n) > 0.4) return shiftTone(b, 1); } return b; } const x = rivet(wrap(ax + 40, 8) - 4, u - L * 0.68); return x ? shiftTone(b, x) : b; }
    if (what === 'farm' || what === 'uarm') { if (etch && what === 'farm' && u > L * 0.2 && u < L * 0.62) { const v = ax - r * 0.42; if (Math.abs(v) < 3.4) { if (Math.abs(v) > 2.4) return gilt(n, -1); return vine(u, v, 5) ? gilt(n, 0) : shiftTone(b, -2); } } const x = rivet(wrap(ax + 40, 8) - 4, what === 'uarm' ? u - L * 0.62 : u - L * 0.8); return x ? shiftTone(b, x) : b; }
    if (what === 'cuff') { const x = rivet(wrap(ax + 40, 7) - 3.5, u - L * 0.36); if (x) return shiftTone(b, x); const w = wrap(ax + 60, 6); return fl && u > L * 0.7 && w < 1.1 ? shiftTone(b, -1) : b; }
    if (what === 'tasset') { const x = rivet(wrap(ax + 40, 9) - 4.5, wrap(u - 5, L * 0.27) - 2); if (x && u < L * 0.86) return shiftTone(b, x); const w = wrap(ax + 60, 10); if (fl && Math.abs(w - 5) < 0.6) return shiftTone(b, -1); }
    return b; };
};

// ---------------------------------------------------------------- a great panache: ostrich feathers, each with its quill,
// its barbs in fine lines and its curled soft edge. o as PLUME's (ramp dark to light, n, w ...)
export const PANACHE = (o) => { const p = PLUME(o), id = o.id || 'plume'; p.draw = (c, N) => { const M = o.ramp, W = o.w || [1, 2.6, 2.4, 0.5]; c.soft.add(c.G(id)); N.forEach((th, j) => { const P = strand(th, 4), rr = P.map((_, i) => { const t = (i / (P.length - 1)) * (W.length - 1), a = Math.min(W.length - 2, Math.floor(t)); return lerp(W[a], W[a + 1], t - a) * (1 - 0.12 * (j % 2)); }), top = Math.max(...rr) * c.k;
    c.V.tube(P, rr.map((v) => v * c.k), (q) => { const a = Math.abs(q.s), ax = a * top, u = q.u + j * 3.1; if (q.q > 0.08) { const cut = 0.8 - 0.3 * Math.abs(Math.sin((u - ax * 1.4) * 0.62 + j)) ; if (a > cut + 0.2) return 0; } if (a * top < 0.62 && q.q < 0.9) return M[Math.min(M.length - 1, 4)];
      const b = wrap(u - ax * 1.5, 4.6), i = step(lum(nq(q)), [-0.05, 0.3, 0.7]) + 1; return M[clamp(b < 1.1 ? i - 1 : b < 2.2 && a > 0.3 ? i + 1 : i, 0, M.length - 1)]; }, c.G(id + (j % 3))); c.soft.add(c.G(id + (j % 3))); }); }; return p; };

// ---------------------------------------------------------------- the bake
// A lord's frames are big and of every shape: set edge to edge (the free rectangles kept, each frame where its short side
// fits closest) they take a sixth less than in rows, and what a sheet weighs is what a phone must hold.
class Tight extends Atlas {
  build() {
    const its = [...this.items].sort((a, b) => Math.max(b.img.w, b.img.h) - Math.max(a.img.w, a.img.h) || b.img.w * b.img.h - a.img.w * a.img.h), W = this.maxW, G = 1, lay = (H) => { let free = [[0, 0, W + G, H + G]]; const pos = new Map();
      for (const it of its) { const w = it.img.w + G, h = it.img.h + G; let best = null; for (const [x, y, fw, fh] of free) if (w <= fw && h <= fh) { const s = Math.min(fw - w, fh - h), l = Math.max(fw - w, fh - h); if (!best || s < best[0] || (s === best[0] && l < best[1])) best = [s, l, x, y]; } if (!best) return null; const [, , x, y] = best; pos.set(it, [x, y]); const out = [];
        for (const r of free) { const [a, b, fw, fh] = r; if (x >= a + fw || x + w <= a || y >= b + fh || y + h <= b) { out.push(r); continue; } if (x > a) out.push([a, b, x - a, fh]); if (x + w < a + fw) out.push([x + w, b, a + fw - x - w, fh]); if (y > b) out.push([a, b, fw, y - b]); if (y + h < b + fh) out.push([a, y + h, fw, b + fh - y - h]); }
        free = out.filter((r, i) => !out.some((q, j) => j !== i && q[0] <= r[0] && q[1] <= r[1] && q[0] + q[2] >= r[0] + r[2] && q[1] + q[3] >= r[1] + r[3] && (j < i || q[2] !== r[2] || q[3] !== r[3] || q[0] !== r[0] || q[1] !== r[1]))); }
      return pos; };
    const area = its.reduce((s, it) => s + (it.img.w + G) * (it.img.h + G), 0); let H = Math.max(Math.ceil(area / W), its[0] ? Math.max(...its.map((it) => it.img.h)) : 1), pos = null; while (!(pos = lay(H))) H += 24; let w = 0, h = 0; for (const [it, [x, y]] of pos) { w = Math.max(w, x + it.img.w); h = Math.max(h, y + it.img.h); }
    const img = new Img(w, h), frames = {}; for (const it of this.items) { const [x, y] = pos.get(it); img.blit(it.img, x, y); const m = { ...it.meta }; delete m.ox; delete m.oy; frames[it.name] = { x, y, w: it.img.w, h: it.img.h, ox: it.ox, oy: it.oy, ...m }; } return { img, frames }; }
}
const off = (F, q) => [R(q[0]), R(q[1])];
export class Lord {
  constructor(id, W = 2048) { this.id = id; this.atlas = new Tight(W); this.meta = { kinds: { [id]: {} } }; this.seen = new Map(); this.preview = []; this.n = 0; }
  // o.pts(F, g, p) -> { name: [x, y] in px from his feet }: more points a module wants of every key
  // clips: { name: { loop, frames: [f(dur, pose, { on: 1 | ['name', ...], share: ['clip', i], ... })] } } of one rig; on: the lists
  // of frames the module asks for (1: 'hit'); share: this key is that key of another clip of the same sheet, picture and all (the
  // way back to his guard is one way back, whichever blow it follows)
  add(rig, clips, o = {}) {
    // the rig gives any man with an `idle` a hop of its own, over his `jump` and `land`: a lord's are his own
    const C = { ...(typeof clips === 'function' ? clips() : clips) }, own = C.idle; delete C.idle; if (own) C[' idle'] = own; for (const n of Object.keys(C)) if (o.only && !o.only(n.trim())) delete C[n];
    const A = Object.fromEntries(Object.entries(rig.kindOf(C).anims()).map(([n, a]) => [n.trim(), a])), kind = this.meta.kinds[o.kind || this.id] || (this.meta.kinds[o.kind || this.id] = {});
    const late = [];
    for (const [name, a] of Object.entries(A)) {
      const m = (kind[(o.pre || '') + name] = { frames: [], dur: a.frames.map((q) => q.dur), loop: !!a.loop }), pt = { hand: [], tip: [], head: [], chest: [], hip: [], far: [] };
      a.frames.forEach((q, i) => {
        if (q.share) { late.push([m, pt, i, q.share]); m.frames.push(null); for (const n of Object.keys(pt)) pt[n].push(null); return; }
        const p = q.p, key = (o.pre || '') + rig.suit.id + JSON.stringify(p, (_, v) => (typeof v === 'function' ? String(v) : typeof v === 'number' ? Math.round(v * 20) / 20 : v)); let hit = this.seen.get(key);
        if (!hit) { const F = rig.figure(p), b = F.img.bounds() || { x: 0, y: 0, w: 1, h: 1 }; if (b.x < 1 || b.y < 1 || b.x + b.w >= F.w - 1) throw new Error(`${this.id} ${name} ${i}: the figure runs off its sheet (${b.x},${b.y} ${b.w} x ${b.h} of ${F.w} x ${F.h})`);
          const img = F.img.crop(b.x, b.y, b.w, b.h), ox = F.ox - b.x, oy = F.oy - b.y, nm = `${this.id}_${this.n++}`; this.atlas.add(nm, img, { ox, oy }); const g = F.g;
          hit = { nm, img, ox, oy, pt: { hand: off(F, g.armN.hand), tip: off(F, F.tipAt), head: off(F, F.headAt || g.neck), chest: off(F, g.at(11, 3, 0)), hip: off(F, g.hip), far: off(F, g.armF.hand), ...(o.pts ? o.pts(F, g, p) : {}) } }; this.seen.set(key, hit); }
        m.frames.push(hit.nm); for (const n of Object.keys(hit.pt)) (pt[n] || (pt[n] = [])).push(hit.pt[n]); this.preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: (o.pre || '') + name, i, d: q.dur, hit: q.hit });
        for (const n of q.on ? [].concat(q.on === 1 ? 'hit' : q.on) : []) (m[n] || (m[n] = [])).push(i);
        if (Array.isArray(q.hit)) (m.box || (m.box = new Array(a.frames.length).fill(0)))[i] = q.hit; });
      m.pt = pt;
      // the way a walk goes in one cycle, as it was keyed: the game reads it off the soles (strideOf in src/assets.js) where a clip does not say
      if (a.loop && /^walk/.test(name)) { const S = a.frames.reduce((n, q) => n + (q.adv || 0), 0); if (S > 0) m.stride = Math.round(S * 10) / 10; } }
    for (const [m, pt, i, [c, j]] of late) { const w = kind[(o.pre || '') + c]; if (o.loose && (!w || !w.frames[j])) continue; if (!w || !w.frames[j]) throw new Error(`${this.id}: no key ${j} of ${c} to share`); m.frames[i] = w.frames[j]; for (const n of Object.keys(pt)) pt[n][i] = w.pt[n][j]; }
    return this; }
  still(name, img, ox, oy) { this.atlas.add(name, img, { ox, oy }); this.preview.push({ img, ox, oy, anim: name, i: '' }); return this; }
  build() { for (const k of Object.values(this.meta.kinds)) k._relief = false; return { atlas: this.atlas, meta: this.meta }; }
}
// ---------------------------------------------------------------- blows the sweep of a rig cannot show
// A blow that goes round him, seen from the side, is a flat ring on the floor: a crescent along it, its outer edge the
// brightest, drawn out behind to nothing. o: c [x, h] the ring's middle, rx, ry (ry: how far it comes toward us), a0 -> a1
// (0 ahead, 90 nearest us, 180 behind him) its tail and its head, w how wide it is at its head (a share of the radius), R
// (as thick where it turns the end of its ring as along the side of it, and drawn out to a point at both ends)
export const swath = (o) => { const fn = (F, c) => { const k = c.k, R = o.R || PAL.HERO.smear, cx = o.c[0] * k, cy = -o.c[1] * k, rx = o.rx * k, ry = o.ry * k, sg = Math.sign(o.a1 - o.a0), sp = Math.abs(o.a1 - o.a0);
    for (let y = Math.floor(cy - ry) - 1; y <= cy + ry + 1; y++) { if (y > -1) break; for (let x = Math.floor(cx - rx) - 1; x <= cx + rx + 1; x++) { const u = (x - cx) / rx, v = (y - cy) / ry, r = Math.hypot(u, v); if (r > 1) continue; const a = (Math.atan2(v, u) * 180) / Math.PI, t = ((((a - o.a0) * sg) % 360) + 360) % 360 / sp; if (t < 0.06 || t > 1) continue; const w = (o.w ?? 0.4) * Math.pow(t, 0.9) * (t > 0.84 ? Math.pow((1 - t) / 0.16, 0.55) : 1) * Math.pow(Math.min(1, (ry * Math.hypot(u / rx, v / ry)) / Math.max(r, 1e-3)), 0.62), e = (1 - r) / Math.max(w, 1e-3); if (e > 1) continue; F.img.px(x + F.ox, y + F.oy, R[e < 0.24 ? 3 : e < 0.5 ? 2 : e < 0.78 ? 1 : 0]); } } }; fn.toString = () => 'swath' + JSON.stringify(o); return fn; };
// A thrust: the air split before the point, a long hard wedge, bright along its heart, and lines drawn out along the haft. L:
// how far along the weapon the point is
export const lunge = (L, o = {}) => { const fn = (F, c) => { const g = c.g, U = g.U, h = g.armN.hand, k = c.k, n = [-U[1], U[0]], R = o.R || PAL.HERO.smear, W = o.w ?? 5.4, at = (s, q) => [Math.round(h[0] + (U[0] * s + n[0] * q) * k) + F.ox, Math.round(h[1] + (U[1] * s + n[1] * q) * k) + F.oy];
  for (const [q, a, b, t] of [[-6, 30, 8, 1], [-4.4, 44, 18, 2], [-3, 50, 30, 3], [4.6, 40, 12, 2], [6.4, 48, 28, 1]]) { if (L - a < 0) continue; const A = at(L - a, q), B = at(L - b, q); for (const e of [0, 1]) F.img.line(A[0], A[1] + e, B[0], B[1] + e, R[t]); }
  for (let s = -40; s <= 7; s += 0.16) { const t = (s + 40) / 47, w = t < 0.72 ? W * (t / 0.72) ** 1.5 : W * ((1 - t) / 0.28) ** 0.8; if (L + s < 0) continue; for (let q = -w; q <= w; q += 0.16) { const e = Math.abs(q) / Math.max(w, 0.1); if (t < 0.6 && Math.abs(q) < 1.6) continue; const [x, y] = at(L + s, q); if (!(F.img.get(x, y) >>> 24) || t > 0.86) F.img.px(x, y, R[e > 0.74 ? 1 : e > 0.4 ? 2 : 3]); } } }; fn.toString = () => 'lunge' + L + JSON.stringify(o); return fn; };
// ---------------------------------------------------------------- the ways every lord goes and stands
// A great man's walk over his own stance S: eight keys, each foot down for five of them going back as fast as he comes on, the
// shoulders turned against the hips, his arms a key late. o: adv (px of a man's a key), dur, h (his hip), x (it leans ahead),
// x0 (how far out a foot is set), lift, lean, turn, hip (how much his hips turn), arm (how far his arms go)
export const tread = (S, o) => { const A = o.adv, X0 = o.x0 ?? 11, L = o.lift || [4.6, 6, 2.8], bob = [-0.9, -1.4, 0, 0.8], sway = [1, 0.8, 0.3, -0.5, -1, -0.8, -0.3, 0.5], y0 = o.yaw ?? S.yaw, ar = o.arm ?? 1.2;
  const st = (e) => { e = wrap(e, 8); if (e < 5) return e === 4 ? [X0 - A * e, 1.4, 18] : [X0 - A * e, 0, e === 0 ? -8 : 0]; const t = (e - 4) / 4; return [X0 - A * 4 + A * 4 * t, L[e - 5], [34, 8, -14][e - 5]]; };
  return { loop: true, frames: sway.map((q, i) => { const b = bob[i % 4], late = bob[(i + 3) % 4], r = { ...S, hip: [o.x ?? 1, o.h + b], lean: o.lean ?? S.lean, fn: st(i), ff: st(i + 4), yaw: y0 - q * (o.turn ?? 8), yawP: y0 * 0.55 + q * (o.hip ?? 7) }; if (S.hn) r.hn = [S.hn[0] - q * ar, S.hn[1] + late, S.hn[2]]; if (S.hf && S.both === undefined) r.hf = [S.hf[0] + q * ar, S.hf[1] + late, S.hf[2]]; if (S.w !== undefined) r.w = S.w - q * (o.w ?? 2); return { dur: o.dur, p: r, adv: A }; }) }; };
// standing, breathing: four keys, the last the second come back to (its picture shared). o: name (the clip's own), up (how much his
// shoulders rise)
export const breathing = (S, dur, o = {}) => { const u = o.up ?? 1; return { loop: true, frames: dur.map((d, i) => { const q = [0, 0.5, 1, 0.5][i], l = [0, 0.2, 1.5, 1.3][i], p = { ...S, hip: [S.hip[0], S.hip[1] - q * 0.9], curl: (S.curl || 0) + q * 2.4 * u, sy: (S.sy || 0) + q * 0.7 * u, syF: (S.syF || 0) + q * 0.7 * u, ha: (S.ha || 0) + q * 3 }; if (S.hn) p.hn = [S.hn[0] - q * 0.4, S.hn[1] - l, S.hn[2]]; if (S.hf && S.both === undefined) p.hf = [S.hf[0] - q * 0.3, S.hf[1] - l * 0.8, S.hf[2]]; if (S.w !== undefined) p.w = S.w - [0, 0.4, 1.8, 1.4][i] * (o.w ?? 1); return i === 3 ? { dur: d, p, share: [o.name || 'idle', 1] } : { dur: d, p }; }) }; };
// a thing by itself (a planted standard, a dropped shield), wrought with the same forge and finished the same way.
// draw(c, V): c is a context with no man in it. -> { img, ox, oy }
export function piece(s, FR, draw, o = {}) {
  const F = new Frame(...FR), V = new Forge(...FR), k = s.k, g = { k, p: {}, hip: [0, -1e4], armN: { hand: [0, 0, 0] }, U: [0, -1, 0] }, c = new Ctx(V, g, { ...s, grand: null }, { cloth: {} }); c.F = F; c.o = {}; draw(c, V);
  const r = V.resolve(0.5); F.img = r.img; finishPixels(F.img, r.grp, r.dep, c); outline(F, s); if (o.floor !== false) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.d[y * F.w + x] = 0;
  const b = F.img.bounds(); return { img: F.img.crop(b.x, b.y, b.w, b.h), ox: F.ox - b.x, oy: F.oy - b.y }; }
// cloth by itself through n keys of a slow wind: pins(t) -> threads; -> the threads at each key
export const blown = (n, dur, k, spec, pins) => hang(Array.from({ length: n }, (_, i) => ({ g: { k, i, t: i / n, hip: [0, -1e4] }, d: dur, adv: 0, air: true })), true, { ...spec, body: false, pins: (g) => pins(g.t, g) });
export const tween = (a, b, t) => blend(a, b, t);
// the contact sheet of a painter run by itself: node tools/art/bosses/<area>.mjs <out.png> [clip | clip:3,5 ...]  (S scale, COLS
// across). make(only) -> a Lord with the clips only() keeps
export function show(url, make) {
  if (!process.argv[1] || url !== pathToFileURL(process.argv[1]).href) return; const w = process.argv.slice(3).map((v) => { const [n, i] = v.split(':'); return { n, i: i && i.split(',').map(Number) }; }), B = make(w.length ? (n) => w.some((v) => v.n === n) : null);
  const im = B.preview.filter((q) => !w.length || w.some((v) => (v.n === q.anim || (v.n === 'props' && q.i === '')) && (!v.i || v.i.includes(q.i)))); console.log(im.length, 'pictures'); contact(im, { cols: +process.env.COLS || 6 }).save(process.argv[2], +process.env.S || 1); }
