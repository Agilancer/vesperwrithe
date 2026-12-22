// The trees of the Gallowswood, each kind grown as its kind grows (tools/art/woods_forge.mjs draws them). One function a
// kind; the same tree stands at the player's shoulder in full bark or far off in three tones of the haze, by its skins:
//   plant(kind, { h, seed, skin: { R, b, amp, rim, bark }, leaf: { R, b, amp } | null, moss, ... }) -> { img, ox, oy, tips, bole }
// (ox, oy) is the foot of the bole on the ground line. Seeded; no two seeds alike.
import { Buf, limb, along, branch, rootFlare, light, leaves, lobesOf, tidy, crumbs, spray, SPRAY, TAU, Img, rng, clamp, lerp, vnoise, hash } from './woods_forge.mjs';
const { PI, sin, cos, abs, max, min, floor, round, exp } = Math, UP = -PI / 2;

const at = (P, t) => P[clamp(floor(t * (P.length - 1)), 0, P.length - 1)];
function stage(o, wide = 1.5, over = 0.25) { const W = max(24, ceil2(o.h * wide)), G = round(o.h * (1 + over)) + 6, B = new Buf(W, G + (o.fall ? o.fall.run + 4 : o.lip ? o.lip.drop + 8 : 0)), cx = round(W / 2), f = o.fall, l = o.lip, ground = (x) => G + (f ? clamp((x - cx) * f.s - f.at, 0, f.run) : 0); B.clip = (x, y) => y < ground(x) + (l && (x - cx) * l.s > l.at - 2 ? l.drop + 6 : 0); return { B, W, G, cx, ground, R: rng(o.seed || 1) }; }
const ceil2 = (v) => Math.ceil(v / 2) * 2;

// ---------------------------------------------------------------- the kinds: each lays its limbs in B and returns { tips, bole, lob }
const KIND = {
  // short in the bole, wide in the arm: four or five great limbs that go out crooked and level before they rise
  oak(S, o) { const { B, G, cx, R } = S, h = o.h, r = h * (o.girth ?? 0.075), L = h * (o.boleLen ?? 0.36), ln = o.lean ?? (R() - 0.5) * 0.24;
    const bole = limb(B, R, { x: cx, y: G + 3, ang: UP + ln, r, r1: r * 0.62, len: L, gnarl: 0.14, kink: [0.18, max(10, h * 0.1)], pull: [UP, 0.02], z: 1, tex: 'oak', swell: (s) => r * 0.3 * exp(-s / (r * 0.7)) + r * 0.1 * exp(-((s - L * 0.55) ** 2) / (r * r * 0.3)) });
    if (o.roots !== 0) rootFlare(B, R, cx, G, r * 1.08, { ground: S.ground, lip: o.lip, n: o.roots ?? 6, parent: bole.id, reach: o.reach });
    const q = { gnarl: 0.3, kink: [0.42, max(7, h * 0.065)], len0: h * 0.36, pull: [UP, 0.004], z: 0.6, tex: 'oak', kids: 3, bare: 0.3, minLen: 7 }, tips = [], lv = o.lv ?? 3;
    for (const [t, a, k, l] of [[0.97, UP - 0.62, 0.5, 0.36], [1, UP + 0.42, 0.52, 0.4], [0.7, -0.5, 0.36, 0.37], [0.8, PI + 0.42, 0.34, 0.35], ...(o.arms || [])]) { const p = at(bole, t); branch(B, R, p[0], p[1], a + (R() - 0.5) * 0.3, r * k, h * l * (0.85 + R() * 0.3), lv, q, bole.id, p[2], tips); }
    return { bole, tips, lr: h * 0.058, gap: h * 0.055 }; },
  // tall, the limbs thrown up like a fountain, the crown in tiers with sky between
  elm(S, o) { const { B, G, cx, R } = S, h = o.h, r = h * (o.girth ?? 0.042), L = h * 0.5;
    const bole = limb(B, R, { x: cx, y: G + 3, ang: UP + (R() - 0.5) * 0.12, r, r1: r * 0.6, len: L, gnarl: 0.1, kink: [0.1, h * 0.14], pull: [UP, 0.03], z: 1, tex: 'oak', swell: (s) => r * 0.5 * exp(-s / r) });
    if (o.roots !== 0) rootFlare(B, R, cx, G, r * 1.2, { ground: S.ground, lip: o.lip, n: o.roots ?? 4, parent: bole.id });
    const q = { gnarl: 0.18, kink: [0.24, max(7, h * 0.08)], len0: h * 0.4, pull: [UP, 0.006], z: 0.6, tex: 'oak', kids: 4, bare: 0.35, spread: 0.85, minLen: 6 }, tips = [];
    for (const [t, a, k, l] of [[0.98, UP - 0.32, 0.55, 0.44], [1, UP + 0.22, 0.6, 0.48], [0.82, UP + 0.75, 0.4, 0.34], [0.72, UP - 0.85, 0.36, 0.3], [0.5, UP - 1.15, 0.2, 0.14], [0.6, UP + 1.2, 0.2, 0.15]]) { const p = at(bole, t); branch(B, R, p[0], p[1], a + (R() - 0.5) * 0.2, r * k, h * l * (0.85 + R() * 0.3), o.lv ?? 2, q, bole.id, p[2], tips); }
    return { bole, tips, lr: h * 0.056, gap: h * 0.05 }; },
  // two or three stems from one stool over the water, straight up, small in the leaf
  alder(S, o) { const { B, G, cx, R } = S, h = o.h, tips = []; let bole; const n = o.stems ?? 3;
    for (let k = 0; k < n; k++) { const u = n > 1 ? k / (n - 1) - 0.5 : 0, r = h * (o.girth ?? 0.032) * (0.8 + R() * 0.4), P = limb(B, R, { x: cx + u * h * 0.09, y: G + 3, ang: UP + u * 0.5 + (R() - 0.5) * 0.12 + (o.lean ?? 0), r, r1: r * 0.24, len: h * (0.74 + R() * 0.2 - abs(u) * 0.2), gnarl: 0.12, kink: [0.14, h * 0.12], pull: [UP + (o.lean ?? 0) * 0.6, 0.01], z: 1 - abs(u), tex: 'alder', swell: (s) => r * 0.4 * exp(-s / r) }); if (k === (n >> 1)) bole = P;
      const q = { gnarl: 0.25, kink: [0.3, h * 0.07], len0: h * 0.3, pull: [UP, 0.012], z: 0.6, tex: 'alder', kids: 2, bare: 0.4, minLen: 6 };
      for (let t = 0.34, s = 1; t < 1; t += 0.11 + R() * 0.05, s = -s) { const p = at(P, t); branch(B, R, p[0], p[1], UP + s * (1.1 - t * 0.5) + (R() - 0.5) * 0.3, max(0.6, p[2] * 0.5), h * 0.24 * (1.15 - t), 1, q, P.id, p[2], tips); } }
    if (o.roots !== 0) rootFlare(B, R, cx, G, h * 0.055, { ground: S.ground, lip: o.lip, n: o.roots ?? 4, parent: bole.id, tex: 'alder', reach: 1.4 });
    return { bole, tips, lr: h * 0.05, gap: h * 0.05 }; },
  // a hulk of a bole, split and leaning, limbs that arch over and let their withies fall to the water
  willow(S, o) { const { B, G, cx, R } = S, h = o.h, r = h * (o.girth ?? 0.085), L = h * 0.32, ln = o.lean ?? 0.16;
    const bole = limb(B, R, { x: cx, y: G + 3, ang: UP + ln, r, r1: r * 0.78, len: L, gnarl: 0.16, kink: [0.2, h * 0.12], pull: [UP + ln * 0.5, 0.02], z: 1, tex: 'willow', swell: (s) => r * 0.35 * exp(-s / (r * 0.6)) + r * 0.22 * exp(-((s - L) ** 2) / (r * r * 0.2)) });
    if (o.roots !== 0) rootFlare(B, R, cx, G, r * 1.1, { ground: S.ground, lip: o.lip, n: o.roots ?? 6, parent: bole.id, tex: 'willow', reach: 1.2 });
    const falls = [], q = { gnarl: 0.18, kink: [0.24, h * 0.08], len0: h * 0.4, z: 0.6, tex: 'willow', kids: 2, bare: 0.4, minLen: 8, spread: 0.7 };
    for (const [t, a, k, l] of [[0.95, UP - 0.75, 0.42, 0.46], [1, UP - 0.12, 0.44, 0.44], [0.97, UP + 0.7, 0.42, 0.5], [0.85, UP + 1.15, 0.3, 0.38], [0.9, UP - 1.2, 0.28, 0.36]]) { const p = at(bole, t), side = cos(a) < 0 ? PI - 0.35 : 0.35; branch(B, R, p[0], p[1], a + (R() - 0.5) * 0.2, r * k, h * l * (0.85 + R() * 0.3), 2, { ...q, pull: [side, 0.011] }, bole.id, p[2], falls); }
    const along = []; for (let k = 0; k < 900 && along.length < 46; k++) { const x = floor(R() * B.w), y = floor(R() * (G - h * 0.42)), q = B.at(x, y); if (q < 0 || !B.id[q] || B.r[q] > h * 0.028 || along.some((t) => abs(t.x - x) < h * 0.022)) continue; along.push({ x, y, lv: 1 }); }
    return { bole, tips: falls, falls: [...falls.filter((_, i) => i % 2), ...along], lr: h * 0.045, gap: h * 0.045 }; },
  // the hill's own: hard, low, combed over by the west wind
  thorn(S, o) { const { B, G, cx, R } = S, h = o.h, r = h * (o.girth ?? 0.06), w = o.wind ?? 0.75;
    const bole = limb(B, R, { x: cx - h * 0.24, y: G + 3, ang: UP + w * 0.6, r, r1: r * 0.55, len: h * 0.46, gnarl: 0.4, kink: [0.6, max(7, h * 0.1)], pull: [UP + w * 0.8, 0.02], z: 1, tex: 'thorn', swell: (s) => r * 0.5 * exp(-s / r) });
    if (o.roots !== 0) rootFlare(B, R, cx - h * 0.24, G, r * 1.2, { ground: S.ground, lip: o.lip, n: 4, parent: bole.id, tex: 'thorn', reach: 1.3 });
    const q = { gnarl: 0.34, kink: [0.6, max(5, h * 0.055)], len0: h * 0.4, pull: [w > 0 ? -0.12 : PI + 0.12, 0.02], z: 0.6, tex: 'thorn', kids: 4, bare: 0.2, minLen: 5 }, tips = [];
    for (const [t, a, k, l] of [[0.5, UP - 0.5, 0.5, 0.3], [0.75, UP + 0.1, 0.55, 0.44], [1, UP + 0.75, 0.7, 0.62], [0.9, 0.1, 0.45, 0.54], [0.6, 0.25, 0.32, 0.36]]) { const p = at(bole, t); branch(B, R, p[0], p[1], w < 0 ? PI - (a - 0) : a, r * k, h * l * (0.85 + R() * 0.3), o.lv ?? 2, q, bole.id, p[2], tips); }
    return { bole, tips, lr: h * 0.06, gap: h * 0.055, flat: 0.45 }; },
  // white and slight, bent a little, every end hanging
  birch(S, o) { const { B, G, cx, R } = S, h = o.h, tips = []; let bole; const n = o.stems ?? 1;
    for (let k = 0; k < n; k++) { const u = n > 1 ? (k / (n - 1)) * 2 - 1 : 0, r = h * (o.girth ?? 0.028) * (0.85 + R() * 0.3), P = limb(B, R, { x: cx + u * h * 0.04, y: G + 3, ang: UP + u * 0.16 + (R() - 0.5) * 0.14, r, r1: r * 0.16, len: h * (0.9 + R() * 0.08), gnarl: 0.1, kink: [0.09, h * 0.16], pull: [UP + u * 0.05, 0.008], z: 1 + k * 0.7, tex: 'birch', swell: (s) => r * 0.6 * exp(-s / (r * 1.1)) }); if (!k) bole = P;
      const q = { gnarl: 0.16, len0: h * 0.3, pull: [PI / 2, 0.022], z: 0.8, tex: 'twig', kids: 2, bare: 0.35, minLen: 7, spread: 0.7 };
      for (let t = 0.36, s = 1; t < 0.98; t += 0.055 + R() * 0.04, s = -s) { const p = at(P, t); branch(B, R, p[0], p[1], UP + s * (0.62 + R() * 0.35), max(0.6, p[2] * 0.42), h * 0.3 * (1.12 - t) * (0.8 + R() * 0.4), 1, { ...q, z: s > 0 ? 1.4 : 0.4 }, P.id, p[2], tips); } }
    if (o.roots !== 0) rootFlare(B, R, cx, G, h * 0.032, { ground: S.ground, lip: o.lip, n: 3, parent: bole.id, tex: 'birch', reach: 1.1 });
    return { bole, tips, lr: h * 0.036, gap: h * 0.034, kind: 'birch', flat: 1.1 }; },
  // older than the graves: many stems grown into one, low dark boughs that sweep the ground
  yew(S, o) { const { B, G, cx, R } = S, h = o.h, r = h * (o.girth ?? 0.11), n = 5, tips = []; let bole;
    for (let k = 0; k < n; k++) { const u = (k / (n - 1)) * 2 - 1, P = limb(B, R, { x: cx + u * r * 0.72, y: G + 3, ang: UP + u * 0.16, r: r * (0.5 - abs(u) * 0.12), r1: r * 0.2, len: h * (0.52 - abs(u) * 0.12), gnarl: 0.22, kink: [0.3, h * 0.09], pull: [UP + u * 0.5, 0.012], z: 1.4 - abs(u) * 0.8 + (k % 2) * 0.3, tex: 'yew', swell: (s) => r * 0.28 * exp(-s / (r * 0.6)) }); if (k === 2) bole = P;
      const q = { gnarl: 0.26, kink: [0.36, h * 0.06], len0: h * 0.4, pull: [u < 0 ? PI + 0.12 : -0.12, 0.012], z: 0.6, tex: 'yew', kids: 3, bare: 0.3, minLen: 7 };
      for (const t of [0.62, 0.98]) { const p = at(P, t); branch(B, R, p[0], p[1], UP + u * (1.3 - t * 0.5) + (R() - 0.5) * 0.4, p[2] * 0.62, h * (0.3 + abs(u) * 0.16) * (0.85 + R() * 0.3), 2, q, P.id, p[2], tips); } }
    if (o.roots !== 0) rootFlare(B, R, cx, G, r * 1.05, { ground: S.ground, lip: o.lip, n: 7, parent: bole.id, tex: 'yew', reach: 0.9 });
    return { bole, tips, lr: h * 0.07, gap: h * 0.06, kind: 'fir', flat: 0.5 }; },
  // a Scots pine: a long bare bole, a few level boughs broken off short, flat plates of needles at the head
  pine(S, o) { const { B, G, cx, R } = S, h = o.h, r = h * (o.girth ?? 0.036), P = limb(B, R, { x: cx, y: G + 3, ang: UP + (o.lean ?? (R() - 0.5) * 0.2), r, r1: r * 0.4, len: h * 0.92, gnarl: 0.14, kink: [0.16, h * 0.16], pull: [UP, 0.012], z: 1, tex: 'pine', swell: (s) => r * 0.5 * exp(-s / r) }), tips = [];
    if (o.roots !== 0) rootFlare(B, R, cx, G, r * 1.2, { ground: S.ground, lip: o.lip, n: 4, parent: P.id, tex: 'pine' });
    const q = { gnarl: 0.24, kink: [0.4, h * 0.06], len0: h * 0.3, pull: [UP, 0.01], z: 0.8, tex: 'pine', kids: 3, bare: 0.4, minLen: 6, spread: 0.8 };
    for (let t = 0.6, s = R() < 0.5 ? 1 : -1; t < 1; t += 0.07 + R() * 0.05, s = -s) { const p = at(P, t); branch(B, R, p[0], p[1], UP + s * (1.35 - (t - 0.6) * 1.2) + (R() - 0.5) * 0.2, p[2] * 0.5, h * 0.27 * (1.3 - t * 0.7), 1, { ...q, z: R() < 0.5 ? 0.3 : 1.5 }, P.id, p[2], tips); }
    for (let k = 0; k < 4; k++) { const p = at(P, 0.22 + k * 0.09 + R() * 0.04), s = R() < 0.5 ? 1 : -1; limb(B, R, { x: p[0], y: p[1], ang: UP + s * 1.3, r: max(0.7, p[2] * 0.3), r1: 0.6, len: h * (0.02 + R() * 0.05), z: 1.6, parent: P.id, collar: p[2], tex: 'pine' }); }
    return { bole: P, tips, lr: h * 0.06, gap: h * 0.055, kind: 'fir', flat: 0.36 }; },
  // no leaf left on it: every fork shown down to the twig, one great arm torn off
  dead(S, o) { const { B, G, cx, R } = S, h = o.h, r = h * (o.girth ?? 0.058), L = h * 0.42;
    const bole = limb(B, R, { x: cx, y: G + 3, ang: UP + (o.lean ?? (R() - 0.5) * 0.3), r, r1: r * 0.6, len: L, gnarl: 0.24, kink: [0.34, h * 0.1], pull: [UP, 0.012], z: 1, tex: o.tex || 'thorn', swell: (s) => r * 0.5 * exp(-s / r) });
    if (o.roots !== 0) rootFlare(B, R, cx, G, r * 1.15, { ground: S.ground, lip: o.lip, n: o.roots ?? 5, parent: bole.id, tex: o.tex || 'thorn', reach: 1.2 });
    const q = { gnarl: 0.34, kink: [0.55, max(6, h * 0.06)], len0: h * 0.4, pull: [UP, 0.006], z: 0.6, tex: o.tex || 'thorn', kids: 4, bare: 0.24, minLen: 5 }, tips = [];
    for (const [t, a, k, l] of [[0.96, UP - 0.55, 0.52, 0.4], [1, UP + 0.4, 0.6, 0.46], [0.66, -0.55, 0.36, 0.34], [0.5, PI + 0.5, 0.3, 0.26], ...(o.arms || [])]) { const p = at(bole, t); branch(B, R, p[0], p[1], a + (R() - 0.5) * 0.3, r * k, h * l * (0.85 + R() * 0.3), o.lv ?? 3, q, bole.id, p[2], tips); }
    const p = at(bole, 0.8); limb(B, R, { x: p[0], y: p[1], ang: UP + 1.05, r: r * 0.42, r1: r * 0.34, len: r * 2.2, z: 1.8, parent: bole.id, collar: p[2], tex: o.tex || 'thorn' });
    return { bole, tips, lr: 0 }; },
  // what the fire left of a pine: a black spar with its top gone, the stubs of its boughs
  burnt(S, o) { const { B, G, cx, R } = S, h = o.h, r = h * (o.girth ?? 0.036), P = limb(B, R, { x: cx, y: G + 3, ang: UP + (o.lean ?? (R() - 0.5) * 0.22), r, r1: r * (o.taper ?? 0.45), len: h * 0.94, gnarl: 0.1, kink: [0.1, h * 0.2], z: 1, tex: 'char', swell: (s) => r * 0.6 * exp(-s / r) });
    if (o.roots !== 0) rootFlare(B, R, cx, G, r * 1.25, { ground: S.ground, lip: o.lip, n: 5, parent: P.id, tex: 'char', reach: 1.2 });
    const e = at(P, 1); for (let k = 0; k < 4; k++) limb(B, R, { x: e[0] + (k - 1.5) * e[2] * 0.5, y: e[1] + 2, ang: UP + (k - 1.5) * 0.12, r: e[2] * 0.4, r1: 0.5, len: h * (0.03 + R() * 0.07), z: 1.1, tex: 'char' });   // the splintered head
    for (let t = 0.24, s = R() < 0.5 ? 1 : -1; t < 0.96; t += 0.05 + R() * 0.09, s = -s) { const p = at(P, t), l = h * (0.03 + R() * 0.13) * (1.2 - t * 0.6), Q = limb(B, R, { x: p[0], y: p[1], ang: UP + s * (1.15 + R() * 0.5), r: max(0.7, p[2] * (0.26 + R() * 0.16)), r1: 0.6, len: l, gnarl: 0.3, kink: [0.5, 8], pull: [PI / 2, 0.008], z: R() < 0.6 ? 1.6 : 0.4, parent: P.id, collar: p[2], tex: 'char' }); if (l > h * 0.09) { const m = at(Q, 0.6); limb(B, R, { x: m[0], y: m[1], ang: m[3] - s * 0.8, r: m[2] * 0.7, r1: 0.5, len: l * 0.45, z: 1.6, parent: Q.id, collar: m[2], tex: 'char' }); } }
    return { bole: P, tips: [], lr: 0 }; },
};

// willow withies: strands let down from the limb ends, each a run of slips, swaying a little, longest at the crown's edge
function withies(img, S, falls, o) { const { R, G } = S, C = o.leaf.R, h = o.h, N = C.length - 1;
  const pts = falls.filter((t) => t.lv < 3).sort((a, b) => a.y - b.y);
  for (const pass of [0, 1]) for (const t of pts) { const n = 2 + floor(R() * 3); for (let k = 0; k < n; k++) { if ((R() < 0.45) !== !pass) continue; let x = t.x + (R() - 0.5) * h * 0.11, y = t.y + (R() - 0.4) * h * 0.04; const L = min(h * (0.14 + R() * R() * 0.5), G - 4 - R() * h * 0.16 - y), ph = R() * TAU, b = (o.leaf.b ?? 2) + (pass ? 0.4 : -1) + (R() - 0.5) * 0.9;
    for (let j = 0; j < L; j++) { const u = j / L, xx = round(x + sin(j * 0.05 + ph) * (1 + u * 2.2)), yy = round(y + j), v = b + (u < 0.2 ? 0.5 : u > 0.75 ? -0.6 : 0), c = C[clamp(round(v), 0, N)]; img.px(xx, yy, c); if (j % 5 === 1 && j > 3) { const s = hash(j, k, 3) < 0.5 ? -1 : 1; img.px(xx + s, yy, C[clamp(round(v + (s > 0 ? 1 : 0)), 0, N)]); img.px(xx + s, yy + 1, c); if (hash(j, k, 8) < 0.5) img.px(xx + s * 2, yy + 1, c); } } } } }

export function plant(kind, o) {
  const S = stage(o, o.wide ?? (kind === 'willow' ? 1.9 : kind === 'yew' ? 1.9 : kind === 'thorn' ? 1.8 : kind === 'oak' ? 1.6 : 1.2)), K = KIND[kind](S, o), img = new Img(S.W, S.B.h), skins = { all: o.skin, ...(o.skins || {}) };
  if (!o.leaf || !K.lr) { light(S.B, img, skins, { moss: o.moss, fade: o.fade }); }
  else {
    const L = o.leaf, lob = lobesOf(K.tips, S.R, { r: K.lr * (L.size ?? 1), gap: K.gap * (L.gap ?? 1), flat: K.flat }), back = [], front = []; lob.forEach((l, i) => ((i * 7) % 5 < 2 ? back : front).push(l));
    leaves(img, S.R, back.map((l) => ({ ...l, t: (l.t || 0) - (L.back ?? 0.8), rx: l.rx * 1.12, ry: l.ry * 1.12 })), { kind: L.kind || K.kind, stray: L.stray, R: L.R, b: (L.b ?? 2) - 0.4, amp: (L.amp ?? 2.4) * 0.6, den: L.den });
    if (K.falls) withies(img, S, K.falls, { ...o, leaf: { ...L, b: (L.b ?? 2) - 1 } });
    light(S.B, img, skins, { moss: o.moss, fade: o.fade });
    leaves(img, S.R, front, { kind: L.kind || K.kind, stray: L.stray, R: L.R, b: L.b, amp: L.amp, holes: L.holes ?? 0.22, den: L.den });
    if (K.falls) withies(img, S, K.falls, o);
  }
  if (o.tidy !== false) tidy(img);
  return { img, ox: S.cx, oy: S.G, tips: K.tips, bole: K.bole, B: S.B };
}
// one trimmed to what is painted, its anchor moved with it: [img, ox, oy], as the tileset takes its pictures
export function trimmed(p, pad = 1) { crumbs(p.img); const b = p.img.bounds(); const x = max(0, b.x - pad), y = max(0, b.y - pad), w = min(p.img.w - x, b.w + pad * 2), h = min(p.img.h - y, b.h + pad * 2); return [p.img.crop(x, y, w, h), p.ox - x, p.oy - y]; }
