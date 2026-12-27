// What the ten of the Red Vigil that are no men share: clay (../_clay.mjs), what is laid over it without ink (../portent6/_parade.mjs), and legs with bands and claws to them.
import { clay as clay1, ball, bar, rope, join, limb, turn3, go, clamp, STUFF, S, TAU, stride, crescent, streaks, all, bit, PAL } from '../portent6/_parade.mjs';
export * from '../portent6/_parade.mjs';
export const { ENV, PHOBOS: PH, FOES_GARRISON: GA, FOES_ELEMENTS: FE, FOES_BEASTS: BE, ARMS: AR, HERO, FOLK } = PAL;
export const SMEAR = [HERO.smear[3], HERO.smear[2], HERO.smear[1]], AIR = [HERO.smear[3], HERO.smear[2], HERO.smear[1]];
// A creature modelled in the size it is easiest to think in, and grown k times before it is lit and laid in pixels (its forms grow, never a picture of them): paint = grow(k, (st, fr, p) => ...). Whatever its keys say of places
// is in the model's own size, smears and dust and the body's box with them; the TABLE's hit, go, tell and pt are the game's own pixels.
export const clay = (st) => { const c = clay1(st), k = st.grown || 1; return k === 1 ? c : { ...c, body: (o) => c.body({ ...o, at: o.at.map((v) => v * k), k: (o.k || 1) * k }), bake: (o) => { const r = c.bake(o); return { ...r, box: r.box.map((v) => v / k) }; } }; };
export const grow = (k, f) => (st, fr, p) => { const s = Object.create(st); s.grown = k; s.P = ([x, y], ...r) => st.P([x * k, y * k], ...r); const r = f(s, fr, { ...p, cuts: p.cuts && p.cuts.map(([x, u, R, ...q]) => [x, u, R * k, ...q]), rush: p.rush && p.rush.map(([x, u, l]) => [x, u, l * k]) }); return { ...r, body: r.body && r.body.map((v) => Math.round(v * k)) }; };
// (hook: one long hooked claw in place of three; kn the knee's knob; plane: the side of it away from the light goes down so many tones)
// a leg from hip A to the foot at B, a band of another metal round the shank and claws of a third: o { R, G, C, d, id, l, r, bend, M the way the foot looks, up is it off the floor }
export const pin = (c, A, B, o) => {
  const J = [], q = limb(c, A, B, o.l, o.bend, o.r, { R: o.R, d: o.d, lo: o.lo ?? 1, cap: o.cap, th: o.th || STUFF.bone, id: o.id, ramps: o.ramps, grow: 2, more: (j) => { J.push(j); return [ball(j.J, o.kn ?? o.r[1] + 0.7)]; }, tone: ({ x, y, z, nx }) => { const { J: a, B: b } = J[0], v = b.map((n, i) => n - a[i]), t = ((x - a[0]) * v[0] + (y - a[1]) * v[1] + (z - a[2]) * v[2]) / (v[0] ** 2 + v[1] ** 2 + v[2] ** 2); return t > (o.b0 ?? 0.42) && t < (o.b1 ?? 0.8) ? { R: o.G, d: o.gd || 0, th: STUFF.wet } : o.plane && nx < -0.1 ? -o.plane : 0; } });
  if (o.hook) { const q1 = o.hook; c.body({ f: rope([[-1.8, -0.9, 0], [0.4 * q1, -2.5, 0], [0.7 * q1, -2, 0], [q1, 1.3, 0]], [1.5, 1.7, 1.25, 0.3]), at: q.B, M: turn3([o.yaw || 0, o.up ? 26 : 0]), mid: [q1 / 2, -0.6, 0], r: q1, R: o.C, d: (o.d || 0) + (o.cd ?? 1), lo: o.lo ?? 1, th: STUFF.metal, id: o.id + 50, ramps: o.ramps }); return q; }
  c.body({ f: join(0, ...[-1, 0, 1].map((k) => bar([0.4, -0.4, k * 1.2], [(o.cl ?? 4) - Math.abs(k), 1.5, k * 2.4], 1.25, 0.35)), bar([0, 0, 0], [-2.4, 1.4, 0], 1.1, 0.4)), at: q.B, M: turn3([o.yaw || 0, o.up ? 30 : 0]), mid: [1, 0.5, 0], r: 6.4, R: o.C, d: (o.d || 0) + (o.cd ?? 1), lo: o.lo ?? 1, th: STUFF.metal, id: o.id + 50, ramps: o.ramps }); return q;
};
// six feet on the floor, three and three: leg i (0 front, 1 middle, 2 back), s its side
export const six = (t, R, up, on = 0.54) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5, R, up, on); return [q[0], -q[1]]; };
export const over = (st, ...F) => all(...F.map((f) => f && (Array.isArray(f) ? f : f)));
// chips of a stuff thrown up: [[x, up, which] ...]
export const chips = (st, L, C) => L && L.map(([x, up, k]) => bit(st, [x, -up], [[[0, 0, C[4]], [1, 0, C[3]], [0, 1, C[2]], [1, 1, C[2]]], [[0, 0, C[4]], [1, 1, C[3]], [0, 1, C[3]], [-1, 1, C[2]]], [[0, 0, C[5] || C[4]], [1, 0, C[4]], [2, 1, C[2]], [1, 1, C[3]]]][k % 3]));
// a wind-up held: key i of clip c stands n ticks more, a little otherwise (d), and what the clip does after it comes a key later. The star of its warning is lit as it begins to be held.
export const held = (c, i, n, d) => { const up = (m) => m && Object.fromEntries(Object.entries(m).map(([k, v]) => [+k > i ? +k + 1 : +k, v])), keys = [...c.keys]; keys.splice(i + 1, 0, [n, { ...keys[i][1], ...d }]); const o = { ...c, keys }; for (const k of ['hit', 'go', 'sfx', 'ev', 'pt']) if (c[k]) o[k] = up(c[k]); if (c.tell) o.tell = [i + 1, c.tell[1], n + (c.keys[i + 1] ? c.keys[i + 1][0] : 0), c.tell[3]]; return o; };
void [go, clamp, S, TAU, crescent, streaks];
