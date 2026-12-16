// The High Wind (atlas foe_sky): what lives up on the ramparts and in the bell-tower, and what rides the storms that
// break on the castle. Ravens and crows, a falcon, an owl of the belfry, a harpy, the wind and the storm made flesh,
// a goblin under a kite, a winged lancer, the storm's herald, and a whirl of dust.
import { Pen, E, ENV, HERO, INK, WHITE, biped, wing, fr, cycle, walkBiped, fade, bakeFamily, HALF,
  add, sub, vlerp, len, unit, perp, ray, loc, bez, trail, down, bipedDeath, mid, band, lerp, clamp, bayer, S, Cc } from './_elements.mjs';
import { bakePlatedAs, unplated } from './_plated.mjs';

const RV = E.raven, CW = E.crow, FA = E.falcon, CRM = E.cream, SM = E.storm, BO = E.bolt, GA = E.gale, KI = E.kite, OW = E.owl, HA = E.harpy, JE = E.jelly;
const GOLD = E.gold, STEEL = HERO.steel, IRN = ENV.iron, WOOD = ENV.wood, SKIN = HERO.skin, GR = E.grem, HF = E.hellfire;
const glint = (k, q, c) => { k.dot(q, c, 3, 1); k.dot(q, c, 1, 3); };
const arcLen = (pts) => { let t = 0; for (let j = 0; j + 1 < pts.length; j++) t += len(sub(pts[j + 1], pts[j])); return t; };
// a crackling bolt from a to b: a jagged path (the same jags for the same seed), white at its heart
function bolt(k, a, b, seed = 0, w = 2.2, jag = 2.4) {
  const n = 6, u = unit(a, b), q = perp(u), pts = [a]; for (let j = 1; j < n; j++) pts.push(add(vlerp(a, b, j / n), q, (((j * 7 + seed * 3) % 5) - 2) * jag * 0.6)); pts.push(b);
  for (let j = 0; j < n; j++) k.glow(pts[j], 4, BO[1], 0.3);
  k.tube(pts, pts.map(() => w), BO, { full: true, fn: (s) => (Math.abs(s) < 0.45 ? BO[3] : Math.abs(s) < 0.8 ? BO[2] : BO[1]) });
}

// ------------------------------------------------------------------------------------------------ birds
// one side-on bird: B { R body, R2 flight feathers, belly, leg, beakR, eye, s scale, span, depth, tail, beak, fe, extra }
// p: y (body height off the floor), tilt (deg, + nose down), wa ch (the near wing), perch (standing), jaw, tl (tail), ha
function bird(k, p, B) {
  const s = B.s || 1, t = p.tilt || 0, c = [0, -(p.y ?? 12)], fw = ray(t), wa = p.wa ?? -100, ch = p.ch ?? 0.8, R = B.R, R2 = B.R2 || R;
  const sh = add(c, fw, 2 * s), hd = add(add(c, fw, 8 * s), ray(t - 90), 1.5 * s), sp = B.span.map((v) => v * s);
  if (p.dead) { k.part(() => { wing(k, [-2, -3], 170, 0.6, R, { kind: 'feather', R2, span: sp, depth: B.depth * s, side: -1, far: true, feathers: B.fe || 6 }); k.ball([0, -3.5 * s], 7 * s, 3.6 * s, R, { i: mid(R) + 1 }); k.ball([8 * s, -2.8 * s], 3.4 * s, 3 * s, R, { i: mid(R) }); k.poly([[11 * s, -3 * s], [(13 + B.beak) * s, -1.5 * s], [11 * s, -1 * s]], B.beakR, { i: 2 }); }, { sep: R[0] }); return; }
  k.part(() => wing(k, add(sh, [-1, -1.5 * s]), wa + 10, ch * 0.9, R, { kind: 'feather', R2, span: sp, depth: B.depth * s, side: trail(wa + 10), far: true, feathers: B.fe || 6, arm: 3 * s }), { sep: R[0] });
  k.part(() => { const L = B.leg;
    if (p.perch) for (const [dx, far] of [[-1.5, true], [1.5, false]]) { const r = add(c, [dx * s, 3 * s]), f = [dx * s + 1, 0]; k.tube([r, vlerp(r, f, 0.5), f], [2.4 * s, 1.4 * s, 1.2], L, { i: far ? 2 : 3 }); for (const d of [-10, 20, 175]) k.line(f, add(f, ray(d), 2.6 * s), L[far ? 2 : 3]); }
    else { const r = add(c, fw, -1 * s), tal = p.tal || 0; for (const dx of [-1, 1]) { const a = add(r, [dx, 3 * s]), b2 = add(a, ray(110 - tal * 70 + t), 5 * s); k.tube([a, b2], [1.8, 1.2], L, { i: dx > 0 ? 3 : 2 }); for (const d of [-30, 20]) k.line(b2, add(b2, ray(110 - tal * 70 + t + d), 2.5 * s), L[3]); } } }, { sep: R[0] });
  k.part(() => { const tb = add(c, fw, -6 * s), ta = 180 + t + (p.tl || 0), Lt = B.tail * s, n = perp(fw); k.poly([add(tb, n, -2.2 * s), add(tb, ray(ta - 13), Lt), add(add(tb, ray(ta), Lt + 1), n, 0), add(tb, ray(ta + 13), Lt), add(tb, n, 2.2 * s)], R2, { i: mid(R2) }); }, { sep: R[0] });
  k.part(() => {
    k.ball(c, 8 * s, 4.8 * s, R, { a: t, i: mid(R) + 1, hi: true, fn: B.belly ? (u, v, tt) => (v > 0.3 ? band(B.belly, tt, mid(B.belly)) : undefined) : undefined });
    k.ball(hd, 3.8 * s, 3.4 * s, R, { i: mid(R) + 1, hi: true });
    const L = loc(hd, t + (p.ha || 0)), J = loc(L(2.2, 0.6), t + (p.ha || 0) + (p.jaw || 0)), bk = B.beak;
    k.poly([J(0, 0), J(bk * s, 0.6), J(0, 1.5 * s)], B.beakR, { i: 2 }); k.poly([L(2.2, -1.2 * s), L(2.2 + bk * s + 0.5, 0.4), L(2.2, 0.8)], B.beakR, { i: 3 });
    k.dot(L(1.2 * s, -1 * s), B.eye, 2, 1); if (B.extra) B.extra(k, L, p, s);
    k.mark('fire', L(2.5 + bk * s, 0.4)); }, { sep: R[0], sepAll: true });
  k.part(() => wing(k, sh, wa, ch, R, { kind: 'feather', R2, span: sp, depth: B.depth * s, side: trail(wa), feathers: B.fe || 6, arm: 3.4 * s, splay: B.splay || 0 }), { sep: R[0] });
}
const RAVEN = { R: RV, R2: RV, leg: IRN, beakR: RV, eye: GOLD[4], s: 1.25, span: [9, 12], depth: 10, tail: 9, beak: 5.5, fe: 7,
  extra: (k, L, p, s) => { for (const d of [0, 1.6]) k.line(L(-1, 2.5 * s + d), L(1.5, 3.4 * s + d), RV[4]); } };
const CROW = { R: CW, R2: CW, leg: IRN, beakR: CW, eye: CRM[3], s: 0.9, span: [8, 10], depth: 9, tail: 7, beak: 4, fe: 6, splay: 20 };
const FALCON = { R: FA, R2: FA, belly: CRM, leg: GOLD, beakR: GOLD, eye: RV[0], s: 1.05, span: [9, 13], depth: 8, tail: 8, beak: 2.8, fe: 7,
  extra: (k, L, p, s) => { k.tube([L(0.4, -0.6), L(0.8, 3.2 * s)], [1.6, 1.2], RV, { i: 2 }); k.dot(L(1.2 * s, -1 * s), GOLD[4], 1, 1); k.line(L(-3, -2.6 * s), L(1.4, -3 * s), FA[1]); } };

// ------------------------------------------------------------------------------------------------ Belfry Owl
// A great horned owl that sleeps in the bell-tower: upright, a pale face like a dish, eyes like lamps. Woken, it
// spreads its wings and screams, and the scream is a thing he can feel.
function owlDraw(k, p) {
  const c = [0, -(p.y ?? 12)], wa = p.wa, R = OW, L = loc(add(c, [2, -11]), p.ha || 0), sc = p.sc || 0;
  if (wa !== undefined) k.part(() => wing(k, add(c, [-1, -6]), wa + 10, 0.9, R, { kind: 'feather', span: [10, 13], depth: 12, side: trail(wa + 10), far: true, feathers: 7, arm: 4 }), { sep: R[0] });
  k.part(() => { if (p.y > 14) { for (const dx of [-2, 2]) { const a = add(c, [dx, 9]); k.tube([a, add(a, [1, 5])], [2.2, 1.6], CRM, { i: 2 }); for (const d of [40, 90, 140]) k.line(add(a, [1, 5]), add(add(a, [1, 5]), ray(d), 3), GOLD[3]); } return; }
    for (const dx of [-2.5, 2]) { const f = [dx + 1, 0]; k.tube([add(c, [dx, 8]), f], [3, 2.4], CRM, { i: dx > 0 ? 3 : 2 }); for (const d of [-15, 15, 170]) k.line(f, add(f, ray(d), 3), GOLD[3]); } }, { sep: R[0] });
  k.part(() => { k.poly([add(c, [-5, 6]), add(c, [-13, 10]), add(c, [-12, 12]), add(c, [-3, 9])], R, { i: 2 });
    k.ball(c, 8.5, 10, R, { i: 3, hi: true, fn: (u, v, t, x, y) => (u > 0.1 && v > -0.3 ? (((x >> 1) + y) % 4 === 0 ? CRM[1] : band(CRM, t, 2)) : undefined) }); }, { sep: R[0], sepAll: true });
  k.part(() => { k.ball(L(0, 0), 7.5, 6.8, R, { i: 3, hi: true }); k.ball(L(2.5, 0.5), 5.4, 5.6, CRM, { i: 3, fn: (u, v, t) => (u * u + v * v > 0.8 ? CRM[1] : undefined) });
    for (const [x, a] of [[-4, -120], [3, -75]]) { const b = L(x, -5.5); k.poly([add(b, [-1.5, 0]), add(b, ray(a), 6), add(b, [1.8, 0])], R, { i: 3 }); }
    for (const x of [0.5, 5.5]) { k.ball(L(x, -0.5), 2.2, 2.2, GOLD, { i: 3, hi: true }); k.dot(L(x + 0.4, -0.4), RV[0], sc ? 1 : 2, 2); }
    k.poly([L(2.5, 1.5), L(4.5, 1.5), L(3.5, 4.5 + sc * 2)], GOLD, { i: 2 }); if (sc) k.poly([L(2.3, 3), L(4.7, 3), L(3.5, 6 + sc * 2)], RV, { i: 0, rim: false });
    k.mark('fire', L(6, 3)); }, { sep: INK, sepAll: true });
  k.part(() => { if (wa === undefined) k.poly([add(c, [-2, -6]), add(c, [3, -5]), add(c, [4, 4]), add(c, [-4, 9]), add(c, [-6, 2])], R, { i: 2 }); else wing(k, add(c, [0, -6]), wa, 0.95, R, { kind: 'feather', span: [11, 14], depth: 13, side: trail(wa), feathers: 7, arm: 4.4 }); }, { sep: R[0] });
}

// ------------------------------------------------------------------------------------------------ Harpy
// A woman to the waist and a hawk below, the arms gone to wings, a mane of grey-green hair. She hangs in the air at
// his side, screeching, and flings her flight feathers at him like knives.
const HARP = {
  d: { T: 12, UA: 7, FA: 7, TH: 7, SH: 8, ANK: 2, NK: 2.5, shD: 2.5, shN: -0.5, shF: 1.6, kb: 1 },
  tw: [6.5, 5.5, 7.5], aw: [3, 2.4, 2], lw: [4.6, 3.2, 1.6], R: { body: SKIN, arm: HA, leg: HA, shin: GOLD, skin: SKIN }, sep: HA[0], noFarArm: true,
  back: (k, g, p) => { const sh = g.at(11, -1.5), a = (p.wa ?? -110) + 10; wing(k, sh, a, (p.ch ?? 0.8) * 0.9, HA, { kind: 'feather', span: [10, 13], depth: 11, side: trail(a), far: true, feathers: 7, arm: 3.4 });
    k.tube(bez(g.at(12, -2), g.at(6, -7), add(g.at(0, -8), [-3, 6 + (p.hs || 0)]), 5), [6, 5.4, 4.6, 3.6, 2.6, 1.6], HA, { i: 2 }); },
  lower: (k, g) => { k.ball(g.at(0, 0), 6, 5, HA, { i: 3, hi: true }); const b = g.at(-3, -1); k.poly([add(b, [-1, -2]), add(b, [-11, 3]), add(b, [-10, 6]), add(b, [0, 3])], HA, { i: 2 }); },
  mid: (k, g) => { k.tube([g.at(9, -3.5), g.at(9, 3.6)], [2.2, 2.2], HA, { i: 2 }); },
  head: (k, g, p) => { const L = loc(g.head, (p.ha || 0) + (p.lean || 0) * 0.3);
    k.ball(L(0.8, -1), 3.4, 3.8, SKIN, { i: 2 }); k.poly([L(1.5, -1.5), L(4.6, -0.5), L(4, 2.8), L(1.6, 3)], SKIN, { i: 2 }); k.dot(L(3.2, -1.2), GOLD[4], 2, 1);
    if (p.jaw) k.dot(L(3.8, 1.6), RV[0], 2, 2);
    k.tube(bez(L(-0.5, -4.5), L(-5, -6), L(-9, -1 + (p.hs || 0)), 5), [4.4, 4, 3.4, 2.6, 1.8, 1], HA, { i: 3 }); },
  foot: (k, a, pitch, far) => { for (const d of [10, 50, 90]) k.line(a, add(a, ray(d - (pitch || 0)), 3.4), GOLD[far ? 2 : 4]); k.line(a, add(a, ray(200), 2.5), GOLD[far ? 2 : 3]); },
  near: (k, g, p) => { const sh = g.at(11.5, 0.5); wing(k, sh, p.wa ?? -110, p.ch ?? 0.8, HA, { kind: 'feather', span: [11, 14], depth: 12, side: trail(p.wa ?? -110), feathers: 7, arm: 3.6 }); k.mark('fire', add(sh, ray(p.wa ?? -110), 12)); },
};
const hpBase = { hip: [0, 16], lean: 10, curl: 6, fn: [3, 6, 30], ff: [-2, 5, 30], wa: -110, ch: 0.8, noNearArm: true };

// ------------------------------------------------------------------------------------------------ Storm Spirit
// A thunderhead with a face in it, arms of lightning; it gathers a bolt between its hands and hurls it.
function stormDraw(k, p) {
  const c = [0, -(p.y ?? 22)], ph = p.ph || 0, ar = p.ar || 0;
  k.part(() => { const h = add(c, [-6, 4]); bolt(k, add(c, [-5, 0]), add(h, ray(lerp(120, -150, ar)), 12), 1, 1.8); }, { sep: SM[0] });
  k.part(() => { for (const [x, y, r] of [[-7, 2, 7], [6, 3, 7], [0, -4, 9], [-3, 8, 6], [4, 9, 5]]) k.ball(add(c, [x + S(ph + x * 0.05) * 0.8, y]), r, r * 0.85, SM, { i: 3, hi: true, fn: (u, v, t, X, Y) => (v > 0.55 && bayer(X, Y) < (v - 0.55) * 2.5 ? 0 : undefined) });
    for (let j = 0; j < 4; j++) { const q = add(c, [-8 + j * 5, 14 + ((j + Math.round(ph * 4)) % 3) * 2]); k.dot(q, SM[2], 2, 1); }
    k.poly([add(c, [1, -6]), add(c, [7, -6]), add(c, [7, -2]), add(c, [1, -2])], SM, { i: 0, rim: false }); for (const x of [2.5, 5.5]) { k.dot(add(c, [x, -4.5]), BO[3], 2, 1); k.glow(add(c, [x, -4.5]), 3, BO[2], 0.4); }
    k.line(add(c, [2, 1]), add(c, [6.5, 0.5]), SM[0]); }, { sep: SM[0], sepAll: true });
  k.part(() => { const h = add(c, [8, 2]), e = add(h, ray(lerp(60, -60, ar)), 12); bolt(k, add(c, [6, 1]), e, 2, 2); if (p.gl) { k.glow(add(e, [0, -2]), 4 + p.gl * 3, BO[2], 0.5); k.ball(add(e, [0, -2]), 1.5 + p.gl, 1.5 + p.gl, BO, { full: true }); } k.mark('fire', add(e, [0, -2])); }, { sep: SM[0] });
}

// ------------------------------------------------------------------------------------------------ Wind Wraith
// A twist of grey-green air with a long face in the top of it and a mouth that opens wider than a mouth should. It
// draws breath and blows, and the blast throws him back.
function windDraw(k, p) {
  const ph = p.ph || 0, c = [0, -(p.y ?? 6)], mo = p.mo || 0, ch = p.ch || 0;
  k.part(() => { for (const sd of [1, 0]) { const pts = []; for (let i = 0; i <= 9; i++) { const yy = c[1] - 33 + i * 3.6, r = 7 - i * 0.55; pts.push([Math.sin((ph + i * 0.13) * Math.PI * 2 + sd * Math.PI) * r - i * 0.7, yy]); }
      k.tube(pts, pts.map((_, i) => 4.2 - i * 0.38), GA, { i: 2 + sd, fn: (s, u, t, x, y) => (u > 22 && bayer(x, y) < (u - 22) / 18 ? 0 : undefined) }); } }, { sep: GA[0] });
  k.part(() => { const h = add(c, [1, -38]); k.ball(h, 6 + ch, 8, GA, { i: 3, hi: true }); k.poly([add(h, [-6, -5]), add(h, [-14, -1 + S(ph) * 2]), add(h, [-6, 2])], GA, { i: 2 });
    for (const x of [1.5, 4.5]) k.dot(add(h, [x, -2.5]), SM[0], 2, 2); k.dot(add(h, [4.6, -2.6]), GA[4], 1, 1);
    k.ball(add(h, [4.5, 3 + mo]), 1.5 + mo * 0.8, 1.5 + mo * 1.6, SM, { i: 0 }); k.mark('fire', add(h, [8, 3])); if (mo > 1.2) for (let j = 0; j < 3; j++) k.tube(bez(add(h, [8, 1 + j * 2]), add(h, [14, j * 3 - 1]), add(h, [20, j * 2 + 1]), 3), [1.4, 1.2, 0.8, 0.4], GA, { i: 4 }); }, { sep: INK, sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Kite Rider
// A goblin hanging by its hands from the bar of a red war-kite, legs kicking; it drifts over the battlements and drops
// firepots.
function kiteDraw(k, p) {
  const ph = p.ph || 0, y = -(p.y ?? 0), kc = [0, y - 38], tl = S(ph) * 4;
  k.part(() => { const tail = [add(kc, [-6, 10])]; for (let j = 0; j < 4; j++) tail.push(add(tail[j], [-5, 3 + S(ph + j * 0.25) * 2])); k.tube(tail, [1.2, 1.2, 1, 1, 0.8], KI, { i: 4 }); for (let j = 1; j < 5; j++) k.poly([add(tail[j], [-1, -2]), add(tail[j], [1.5, 0]), add(tail[j], [-1, 2])], j % 2 ? KI : GOLD, { i: 3 }); }, { sep: KI[0] });
  k.part(() => { k.poly([add(kc, [16, -3]), add(kc, [0, -12]), add(kc, [-14, 1]), add(kc, [0, 9])], KI, { i: 3, up: 2 }); k.line(add(kc, [16, -3]), add(kc, [-14, 1]), WOOD[2]); k.line(add(kc, [0, -12]), add(kc, [0, 9]), WOOD[2]);
    k.ball(add(kc, [3, -2]), 2.6, 2.6, GOLD, { i: 3 }); k.line(add(kc, [-8, 4]), [-6, y - 22], IRN[3]); k.line(add(kc, [8, 2]), [6, y - 22], IRN[3]); k.shaft([-9, y - 22], [9, y - 22], WOOD, { w: 2 }); }, { sep: KI[0] });
  k.part(() => { const b = [0, y - 13], kick = S(ph) * 3; k.tube([[-3, y - 21], add(b, [-2, -2])], [2, 2], GR, { i: 2 }); k.tube([b, add(b, [-2 + kick, 8]), add(b, [0 + kick, 12])], [3, 2.2, 2], HERO.leather, { i: 2 }); k.tube([b, add(b, [2 - kick, 7]), add(b, [4 - kick, 11])], [3, 2.2, 2], HERO.leather, { i: 3 });
    k.ball(add(b, [0, -2]), 4.4, 5, HERO.leather, { i: 3, hi: true }); const h = add(b, [1, -9]); k.ball(h, 3.8, 3.6, GR, { i: 3, hi: true }); k.poly([add(h, [-2, -2]), add(h, [-8, -4]), add(h, [-2, 0])], GR, { i: 3 }); k.poly([add(h, [2, 1]), add(h, [6, 2]), add(h, [2, 3])], GR, { i: 3 });
    k.dot(add(h, [2, -0.6]), GOLD[4], 2, 1); k.tube([add(b, [2, -4]), [3, y - 21]], [2, 2], GR, { i: 3 });
    if (p.pot) { const q = add(b, [4, 4 - p.pot * 2]); k.tube([add(b, [2, -2]), q], [1.8, 1.6], GR, { i: 3 }); k.ball(add(q, [0, 2]), 2.8, 2.6, HF, { i: 1 }); k.glow(add(q, [0, -1]), 2.5, HF[4], 0.5); }
    k.mark('fire', add(b, [4, 6])); }, { sep: INK, sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Dust Devil
// A whirl of grit and old straw off the ramparts, taller than him; it wanders and drags at him when he is close.
function devilDraw(k, p) {
  const ph = p.ph || 0, wd = p.wd || 1;
  k.part(() => { for (let j = 0; j < 9; j++) { const y = -2 - j * 5.5, w = (2.5 + j * 1.6) * wd, o = S(ph + j * 0.11) * (1 + j * 0.4), R = j % 3 === 0 ? GA : CRM;
      k.ball([o, y], w, 2.4, R, { i: 2 + (j % 2), fn: (u, v, t, x, yy) => (bayer(x, yy) < 0.25 + Math.abs(u) * 0.3 ? 0 : (u > 0.3 && v < 0 ? R[3] : undefined)) }); }
    for (let j = 0; j < 6; j++) { const a = (ph + j / 6) * Math.PI * 2, y = -8 - j * 7, r = (4 + j * 1.6) * wd, q = [Math.cos(a) * r, y + Math.sin(a) * 1.5]; if (Math.sin(a) > -0.2) k.line(q, add(q, [2, -1]), j % 2 ? CRM[4] : WOOD[3]); } }, { sep: CRM[0] });
}

// ------------------------------------------------------------------------------------------------ Cloud Jelly
// A jellyfish of storm cloud that drifts across the high halls, its tendrils dangling. It flickers, and then a bolt
// drops from it to the floor.
function jellyDraw(k, p) {
  const c = [0, -(p.y ?? 36)], ph = p.ph || 0, chg = p.chg || 0, pu = p.pu || 0;
  k.part(() => { for (let j = 0; j < 5; j++) { const b = add(c, [-7 + j * 3.5, 4]), sw = S(ph + j * 0.2) * 3; const pts = bez(b, add(b, [sw, 12]), add(b, [-sw + (j - 2), 24 + (j % 2) * 5]), 5); k.tube(pts, [1.6, 1.4, 1.2, 1, 0.8, 0.6], JE, { i: 3 });
      if (chg > 0.3 && j % 2 === 0) { const q = pts[3 + (j % 2)]; k.glow(q, 3, BO[2], 0.5 * chg); glint(k, q, BO[3]); } } }, { sep: JE[0] });
  k.part(() => { k.ball(c, 11 + pu, 9 - pu * 0.5, JE, { i: 3, hi: true, cut: (u, v) => v > 0.35, fn: (u, v, t, x, y) => (v > 0.1 && bayer(x, y) < 0.3 ? SM[3] : undefined) });
    for (let j = 0; j < 6; j++) k.ball(add(c, [-9 + j * 3.6, 3.5]), 2.2, 1.8, SM, { i: 3 }); if (chg) { k.glow(add(c, [0, -1]), 5 + chg * 4, BO[1], 0.45); k.ball(add(c, [0, -1]), 2 + chg, 2 + chg, BO, { full: true }); }
    k.mark('fire', add(c, [0, 6])); }, { sep: JE[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Sky Lancer
// A soldier with a hawk's wings on his back and a lance: he hangs in the air, then folds back and comes at him level, a
// joust without a horse.
const LANC = {
  d: { T: 15, UA: 8, FA: 8, TH: 11, SH: 11.5, ANK: 2, NK: 2.5, shD: 2.5, shN: -0.5, shF: 1.6 },
  tw: [7.5, 7, 9.5], aw: [3.4, 2.8, 2.4], lw: [4.2, 3.4, 2.8], R: { body: STEEL, arm: STEEL, leg: SM, skin: SKIN, shin: STEEL }, sep: STEEL[0],
  back: (k, g, p) => { const sh = g.at(13, -3), a = (p.wa ?? -100) + 10; wing(k, sh, a, (p.ch ?? 0.8) * 0.9, FA, { kind: 'feather', R2: CRM, span: [11, 15], depth: 12, side: trail(a), far: true, feathers: 7, arm: 4 }); },
  lower: (k, g) => { const f = g.at(1, 0); k.poly([add(f, [-4.5, -1]), add(f, [4.5, -1]), add(f, [4, 7]), add(f, [-5, 7])], KI, { i: 2 }); },
  head: (k, g, p) => { const L = loc(g.head, (p.ha || 0) + (p.lean || 0) * 0.3); k.ball(L(0.5, -1.2), 4, 4.6, STEEL, { i: 3, hi: true }); k.poly([L(1.5, -1.5), L(4.6, -1), L(4.4, 1.5), L(1.5, 2)], SKIN, { i: 2 });
    k.line(L(1.5, -1.6), L(4.5, -1.6), STEEL[1]); k.dot(L(3.4, -0.6), RV[0], 1, 1); for (const [x, a] of [[-2, -150], [0, -130]]) { const b = L(x, -4.5); k.poly([b, add(b, ray(a), 7), add(b, [2, 0])], CRM, { i: 3 }); } },
  hand: (k, el, h, far) => k.ball(h, 1.6, 1.5, STEEL, { i: far ? 2 : 3 }),
  near: (k, g, p) => { const h = g.armN.hand, u = ray(p.la ?? -30), b = add(h, u, -12), t = add(h, u, 34); k.shaft(b, t, WOOD, { w: 2 }); k.poly([add(t, perp(u), -2), add(t, u, 8), add(t, perp(u), 2)], STEEL, { i: 4 });
    k.poly([add(t, perp(u), -1), add(add(t, u, -4), perp(u), -5), add(t, u, -6)], KI, { i: 3 }); k.mark('fire', add(t, u, 8)); if (p.sm) k.smear(p.sm, [1, 2, 3]); },
  front: (k, g, p) => wing(k, g.at(13, -1), p.wa ?? -100, p.ch ?? 0.8, FA, { kind: 'feather', R2: CRM, span: [12, 16], depth: 13, side: trail(p.wa ?? -100), feathers: 7, arm: 4.4 }),
};
const lnBase = { hip: [0, 24], lean: 10, curl: 2, anT: [7, 30], af: [40, 40], fn: [2, 4, 40], ff: [-3, 3, 40], la: -30, wa: -100, ch: 0.8 };

// ------------------------------------------------------------------------------------------------ Storm Herald
// A priest of the storm in a grey cowl, an iron rod in his hand forked at the top. He lifts it, and the lightning
// walks along the floor toward him, one bolt after another.
const HER = {
  d: { T: 15, UA: 8, FA: 8, TH: 11, SH: 11, ANK: 2, NK: 2.5, shD: 2.5, shN: -0.5, shF: 1.6 },
  tw: [8, 7.5, 9.5], aw: [3.2, 2.8, 2.2], lw: [3.6, 3, 2.4], R: { body: SM, arm: SM, leg: SM, skin: SKIN }, sep: SM[0], legs: false,
  lower: (k, g, p) => { const w = g.at(2, 0), sw = p.sw || 0; k.poly([add(w, [-5, -2]), add(w, [5, -2]), [9 + sw, -0.5], [-9 + sw, -0.5]], SM, { i: 3 });
    for (const x of [-6, 6]) k.line([x + sw, -1], add(w, [x * 0.5, 0]), SM[2]); k.tube([[-9 + sw, -1], [9 + sw, -1]], [2, 2], BO, { i: 1 }); },
  mid: (k, g) => { k.tube([g.at(4, -4.4), g.at(4, 4.6)], [2, 2], IRN, { i: 3 }); k.dot(g.at(4, 3), BO[2], 2, 2); },
  head: (k, g, p) => { const L = loc(g.head, (p.ha || 0) + (p.lean || 0) * 0.3); k.ball(L(0.5, -1), 4.8, 5.2, SM, { i: 3, hi: true }); k.poly([L(1.6, -2), L(5, -1.4), L(4.8, 2.8), L(1.5, 3.2)], SM, { i: 0, rim: false });
    k.dot(L(3.4, -0.4), BO[3], 2, 1); k.ball(L(-3, 3), 2.6, 3.4, SM, { i: 2 }); },
  hand: (k, el, h, far) => k.ball(h, 1.5, 1.4, SKIN, { i: far ? 1 : 2 }),
  near: (k, g, p) => { const h = g.armN.hand, top = add(h, [0, -18]); k.shaft(add(h, [1, p.st ?? 20]), top, IRN, { w: 2, i: 3 }); for (const d of [-1, 1]) k.tube([top, add(top, [d * 3, -3]), add(top, [d * 3.5, -7])], [1.6, 1.4, 1], IRN, { i: 3 });
    if (p.gl) bolt(k, add(top, [-3.5, -7]), add(top, [3.5, -7]), 3, 1.4, 1.5); if (p.gl > 0.5) k.glow(add(top, [0, -6]), 6, BO[2], 0.4); k.mark('fire', add(top, [0, -6])); },
};
const hrBase = { hip: [0, 22], lean: 4, curl: 4, an: [20, 60], af: [-10, 20] };

// ------------------------------------------------------------------------------------------------ missiles
const boltShot = (k, a, f) => { const u = ray(a); bolt(k, add([0, 0], u, -10), add([0, 0], u, 10), f, 2.2, 2.6); };
const featherShot = (k, a) => { const u = ray(a), n = perp(u), c = [0, 0]; k.tube([add(c, u, -7), add(c, u, 6)], [3, 1.2], HA, { i: 3 }); k.line(add(c, u, -8), add(c, u, 7), CRM[3]); k.line(add(add(c, u, -6), n, 1.5), add(add(c, u, -3), n, 1.5), HA[2]); };
const gustShot = (k, a, f) => { for (let j = 0; j < 3; j++) { const r = 5 + j * 4 + f, c = [-6 + j * 3 + f, 0], pts = []; for (let i = 0; i <= 6; i++) pts.push(add(c, ray(-60 + i * 20), r)); k.tube(pts, [1, 1.8, 2.2, 2.4, 2.2, 1.8, 1], GA, { i: 4 - j }); } glint(k, [10 + f * 2, -3], GA[4]); };
const potShot = (k, a, f) => { const c = [0, 0], u = ray(f * 90 - 45); k.ball(c, 3.4, 3.2, KI, { i: 2, hi: true }); k.tube([add(c, u, 2), add(c, u, 5)], [1.6, 1.2], CRM, { i: 3 }); k.glow(add(c, u, 6), 2.5, HF[4], 0.6); k.dot(add(c, u, 6), HF[5], 2, 1); };
const blazeShot = (k, a, f) => { const h = [6, 12, 16, 15, 12, 8][f]; for (let j = 0; j < 4; j++) { const x = -7 + j * 4.6, l = h * (0.6 + 0.4 * Math.sin(((j + 1) / 5) * Math.PI)) - ((j + f) % 2) * 2; k.tube([[x, 0], [x + ((f + j) % 2) * 1.5 - 0.7, -l * 0.5], [x, -l]], [4, 2.6, 0.6], HF, { fn: (s, u) => HF[clamp(HF.length - 1 - Math.floor((u / l) * (HF.length - 1) + (Math.abs(s) > 0.6 ? 1 : 0)), 1, HF.length - 1)] }); } };
const ringShot = (k, a, f) => { for (let j = 0; j < 2; j++) { const r = 5 + f * 2 + j * 5, pts = []; for (let i = 0; i <= 8; i++) pts.push(add([-8, 0], ray(-55 + i * 13.75), r)); k.tube(pts, pts.map((_, i) => (i === 0 || i === 8 ? 0.8 : 2)), j ? CRM : GOLD, { i: 3 + j - (f > 3 ? 1 : 0), fn: (s, u, t, x, y) => (f > 2 && bayer(x, y) < (f - 2) * 0.25 ? 0 : undefined) }); } };
const zapShot = (k, a, f) => { bolt(k, [0, 0], [((f % 2) - 0.5) * 2, 30], f + 1, 2.4, 3); };
const strikeShot = (k, a, f) => { if (f < 3) { for (let j = 0; j < 3 + f; j++) glint(k, [((j * 7) % 13) - 6, -2 - ((j * 5 + f * 3) % 7)], BO[2 + (j % 2)]); k.dot([0, -1], BO[f > 1 ? 2 : 1], 9, 1); return; }
  bolt(k, [((f * 5) % 7) - 3, -150], [0, -1], f, 3.2 - (f - 3) * 0.6, 5); k.glow([0, -4], 10, BO[2], 0.5); k.dot([0, -1], BO[3], 15, 2); };

export const KINDS = {
  raven: {
    name: 'Rampart Raven', cell: [80, 56, 40, 42], base: { y: 14, wa: -100, ch: 0.8 }, draw: (k, p) => bird(k, p, RAVEN),
    anims() {
      const flap = (d, o = {}) => [fr(d, { wa: -95, ch: 0.9, y: 13.5, ...o }), fr(d, { wa: -160, ch: 0.45, y: 14, ...o }), fr(d + 1, { wa: 130, ch: 0.95, y: 15.5, ...o }), fr(d, { wa: -175, ch: 0.5, y: 14.5, ...o })];
      return {
        move: { loop: true, frames: flap(4) }, idle: { loop: true, frames: flap(5) },
        attack: { frames: [fr(8, { wa: -120, ch: 0.9, tilt: -16, jaw: 24, ha: -10 }), fr(10, { wa: -135, ch: 0.85, tilt: -20, jaw: 30, ha: -14, tal: 1 })] },
        dive: { loop: true, hit: [0, 1], box: [-6, -26, 30, 24], frames: [fr(4, { wa: 170, ch: 0.35, tilt: 28, tal: 1, jaw: 14 }), fr(4, { wa: 165, ch: 0.4, tilt: 30, tal: 1, jaw: 14, tl: 6 })] },
        hurt: { frames: [fr(3, { wa: -60, ch: 0.9, tilt: -24, jaw: 20 }), fr(6, { wa: 140, ch: 0.9 })] },
        death: { frames: [fr(5, { wa: -40, ch: 0.9, tilt: -30, jaw: 24 }), fr(6, { wa: 150, ch: 0.7, tilt: 40 }), fr(36, { dead: 1 }), ...fade(fr(5, { dead: 1 }))] },
      };
    },
  },
  carrioncrow: {
    name: 'Carrion Crow', cell: [64, 48, 32, 36], base: { y: 12, wa: -100, ch: 0.8 }, draw: (k, p) => bird(k, p, CROW),
    anims() {
      return {
        move: { loop: true, frames: [fr(3, { wa: -100, ch: 0.9, y: 11.5, jaw: 16 }), fr(3, { wa: -165, ch: 0.45 }), fr(4, { wa: 135, ch: 0.95, y: 13 }), fr(3, { wa: -175, ch: 0.5, y: 12.5 })] },
        idle: { loop: true, frames: [fr(4, { wa: -100, ch: 0.9 }), fr(4, { wa: 135, ch: 0.95, y: 13 })] },
        hurt: { frames: [fr(3, { wa: -60, ch: 0.9, tilt: -24, jaw: 20 }), fr(5, { wa: 140 })] },
        death: { frames: [fr(5, { wa: -40, ch: 0.9, tilt: -30, jaw: 24 }), fr(6, { wa: 150, ch: 0.7, tilt: 40 }), fr(24, { dead: 1 }), ...fade(fr(5, { dead: 1 }))] },
      };
    },
  },
  falcon: {
    name: 'Tower Falcon', cell: [80, 64, 40, 46], base: { y: 14, wa: -100, ch: 0.8 }, draw: (k, p) => bird(k, p, FALCON),
    anims() {
      return {
        move: { loop: true, frames: [fr(3, { wa: -95, ch: 0.9 }), fr(3, { wa: -160, ch: 0.45 }), fr(4, { wa: 130, ch: 0.95, y: 15 }), fr(3, { wa: -175, ch: 0.5 })] },
        idle: { loop: true, frames: [fr(8, { wa: -170, ch: 0.3, tl: -4 }), fr(8, { wa: -168, ch: 0.32, tl: 4, y: 14.5 })] },
        attack: { frames: [fr(6, { wa: -120, ch: 1, tilt: 40 }), fr(8, { wa: 175, ch: 0.5, tilt: 70 })] },
        stoop: { loop: true, hit: [0, 1], box: [-8, -36, 16, 28], frames: [fr(3, { wa: 160, ch: 0.25, tilt: 72, tal: 1, y: 26 }), fr(3, { wa: 162, ch: 0.28, tilt: 74, tal: 1, tl: 4, y: 26 })] },   // nose down, wings folded tight, high enough in the cell that the head is not cut
        pull: { frames: [fr(5, { wa: -60, ch: 1, tilt: 10, tal: 1 }), fr(6, { wa: 120, ch: 1, tilt: -20 }), fr(6, { wa: -100, ch: 0.9, tilt: -20 })] },
        hurt: { frames: [fr(3, { wa: -60, ch: 0.9, tilt: -24 }), fr(6, { wa: 140 })] },
        death: { frames: [fr(5, { wa: -40, ch: 0.9, tilt: -30 }), fr(6, { wa: 150, ch: 0.7, tilt: 40 }), fr(36, { dead: 1 }), ...fade(fr(5, { dead: 1 }))] },
      };
    },
  },
  belfryowl: {
    name: 'Belfry Owl', cell: [96, 72, 48, 62], base: { y: 12 }, draw: owlDraw,
    anims() {
      const fly = (o = {}) => [fr(4, { y: 22, wa: -100, ...o }), fr(4, { y: 21, wa: -165, ...o }), fr(5, { y: 23, wa: 130, ...o }), fr(4, { y: 22, wa: -175, ...o })];
      return {
        idle: { loop: true, frames: [fr(40, {}), fr(8, { ha: -8 }), fr(30, { ha: -8 }), fr(8, {})] },
        attack: { hit: [3, 5], frames: [fr(8, { wa: -120, ha: -6 }), fr(10, { wa: -140, ha: -10, sc: 0.5 }), fr(4, { wa: -60, ha: 6, sc: 1 }), fr(8, { wa: -40, ha: 8, sc: 1.5 }), fr(6, { wa: -60, ha: 6, sc: 1 }), fr(8, { wa: -40, ha: 8, sc: 1.5 }), fr(12, { wa: -110, sc: 0 })] },
        move: { loop: true, frames: fly() },
        swoop: { loop: true, hit: [0, 1], box: [-4, -34, 28, 24], frames: [fr(4, { y: 20, wa: 160, ha: 10 }), fr(4, { y: 20, wa: 165, ha: 10 })] },
        hurt: { frames: [fr(3, { wa: -60, ha: -14, sc: 1 }), fr(6, { ha: -4 })] },
        death: { frames: [fr(5, { wa: -60, ha: -18, sc: 1.5 }), fr(8, { wa: 150, ha: 10, y: 8 }), ...fade(fr(5, { wa: 160, y: 6, ha: 16 }), 4, 6)] },
      };
    },
    shots: { ring: { n: 6, dur: 4, cell: [48, 48, 24, 24], draw: ringShot } },
  },
  stormharpy: {
    name: 'Storm Harpy', cell: [96, 80, 44, 64], base: hpBase, draw: (k, p) => biped(k, HARP, p),
    anims() {
      const flap = (d, o = {}) => [fr(d, { wa: -100, ch: 0.9, hip: [0, 15.5], ...o }), fr(d, { wa: -160, ch: 0.45, hip: [0, 16], hs: 1, ...o }), fr(d + 1, { wa: 130, ch: 0.95, hip: [0, 17.5], hs: 2, ...o }), fr(d, { wa: -175, ch: 0.5, hip: [0, 16.5], hs: 1, ...o })];
      return {
        move: { loop: true, frames: flap(4) }, idle: { loop: true, frames: flap(5) },
        attack: { hit: 3, frames: [fr(8, { wa: -150, ch: 0.9, lean: -4, ha: -10, jaw: 1 }), fr(12, { wa: -170, ch: 0.8, lean: -10, ha: -14, jaw: 1, hs: 2 }), fr(3, { wa: -60, ch: 1, lean: 16, ha: 6, jaw: 1 }), fr(4, { wa: 10, ch: 1, lean: 22, ha: 8, jaw: 1 }), fr(12, { wa: 60, ch: 0.9, lean: 18, hs: 2 }), ...flap(4).slice(0, 2)] },
        hurt: { frames: [fr(3, { wa: -60, ch: 0.9, lean: -14, ha: -18, jaw: 1 }), fr(6, { wa: 140 })] },
        death: { frames: bipedDeath(16, down({ hip: [2, 4], wa: 170, ch: 0.6, fn: [-12, 0.5, 0], ff: [-14, 0.5, 0] }), { a: { wa: -40 }, b: { wa: 140 } }) },
      };
    },
    shots: { feather: { angles: HALF, n: 1, cell: [28, 28, 14, 14], draw: featherShot } },
  },
  stormspirit: {
    name: 'Storm Spirit', cell: [80, 72, 40, 58], base: { y: 22 }, draw: stormDraw,
    anims() {
      const bob = cycle(4, 6, (t) => ({ ph: t, y: 22 + S(t) }));
      return {
        move: { loop: true, frames: bob }, idle: { loop: true, frames: bob },
        attack: { hit: 3, frames: [fr(8, { ar: 0.5, gl: 0.4, ph: 0.2 }), fr(10, { ar: 1, gl: 1, ph: 0.4 }), fr(10, { ar: 1, gl: 1.6, ph: 0.6 }), fr(3, { ar: 0, gl: 0, ph: 0.8 }), fr(12, { ar: 0, ph: 0 })] },
        hurt: { frames: [fr(3, { ar: 0.6, ph: 0.5, y: 20 }), fr(6, {})] },
        death: { frames: [fr(5, { ar: 1, gl: 2 }), ...fade(fr(5, { ar: 0.5, y: 18 }), 4, 6)] },
      };
    },
    shots: { bolt: { angles: HALF, n: 2, dur: 2, cell: [40, 40, 20, 20], draw: boltShot } },
  },
  windwraith: {
    name: 'Wind Wraith', cell: [80, 72, 36, 64], base: { y: 6 }, draw: windDraw,
    anims() {
      const sw = cycle(6, 5, (t) => ({ ph: t, y: 6 + S(t) }));
      return {
        move: { loop: true, frames: sw }, idle: { loop: true, frames: sw },
        attack: { hit: [3, 4, 5], frames: [fr(10, { ph: 0.1, ch: 1, mo: 0.4 }), fr(14, { ph: 0.3, ch: 2, mo: 0.2 }), fr(4, { ph: 0.5, ch: 0, mo: 2 }), ...[0, 1, 2].map((j) => fr(6, { ph: 0.6 + j * 0.12, mo: 2.4 })), fr(10, { ph: 0, mo: 0.5 })] },
        hurt: { frames: [fr(3, { ph: 0.5, mo: 1.5 }), fr(6, {})] },
        death: { frames: [fr(5, { mo: 2.5 }), ...fade(fr(5, { ph: 0.5, mo: 1 }), 4, 6)] },
      };
    },
    shots: { gust: { n: 4, dur: 3, cell: [40, 40, 16, 20], draw: gustShot } },
  },
  kiterider: {
    name: 'Kite Rider', cell: [80, 80, 40, 66], base: {}, draw: kiteDraw,
    anims() {
      const dr = cycle(4, 8, (t) => ({ ph: t, y: S(t) }));
      return {
        move: { loop: true, frames: dr }, idle: { loop: true, frames: dr },
        attack: { hit: 2, frames: [fr(10, { pot: 1, ph: 0.2 }), fr(12, { pot: 1.5, ph: 0.4 }), fr(4, { pot: 0, ph: 0.6 }), fr(12, { ph: 0.8 })] },
        hurt: { frames: [fr(3, { ph: 0.5, y: -2 }), fr(6, {})] },
        death: { frames: [fr(5, { ph: 0.2 }), fr(6, { ph: 0.6, y: -3 }), ...fade(fr(5, { ph: 0.9, y: -6 }), 4, 6)] },
      };
    },
    shots: { pot: { n: 4, dur: 3, cell: [20, 20, 10, 10], draw: potShot }, blaze: { n: 6, dur: 6, cell: [32, 24, 16, 22], draw: blazeShot } },
  },
  dustdevil: {
    name: 'Dust Devil', cell: [64, 72, 32, 64], base: {}, draw: devilDraw,
    anims() {
      return {
        move: { loop: true, frames: cycle(6, 3, (t) => ({ ph: t })) }, idle: { loop: true, frames: cycle(6, 4, (t) => ({ ph: t })) },
        attack: { hit: [2, 3, 4, 5, 6, 7], frames: [...cycle(2, 4, (t) => ({ ph: t, wd: 1.1 })), ...cycle(6, 2, (t) => ({ ph: t, wd: 1.35 })), fr(6, { ph: 0, wd: 1.1 })] },
        hurt: { frames: [fr(3, { ph: 0.5, wd: 0.8 }), fr(4, { ph: 0.7 })] },
        death: { frames: [fr(4, { ph: 0, wd: 1.3 }), ...fade(fr(4, { ph: 0.3, wd: 1.5 }), 4, 5)] },
      };
    },
  },
  cloudjelly: {
    name: 'Cloud Jelly', cell: [64, 80, 32, 72], base: {}, draw: jellyDraw,
    anims() {
      const dr = cycle(4, 9, (t) => ({ ph: t, pu: Math.max(0, S(t)) * 1.5, y: 36 + S(t) }));
      return {
        move: { loop: true, frames: dr }, idle: { loop: true, frames: dr },
        attack: { hit: 4, frames: [fr(10, { chg: 0.4, ph: 0.2 }), fr(10, { chg: 0.8, ph: 0.4, pu: 1 }), fr(8, { chg: 1, ph: 0.6, pu: 1.5 }), fr(6, { chg: 1.2, ph: 0.7, pu: 2 }), fr(14, { chg: 0, pu: 0, ph: 0.9 }), fr(8, { ph: 0 })] },
        hurt: { frames: [fr(3, { pu: 2, chg: 0.5 }), fr(6, {})] },
        death: { frames: [fr(5, { chg: 1.5, pu: 2 }), ...fade(fr(5, { pu: 2.5, y: 34 }), 4, 6)] },
      };
    },
    shots: { zap: { n: 3, dur: 2, cell: [24, 34, 12, 1], draw: zapShot } },
  },
  skylancer: {
    name: 'Sky Lancer', cell: [128, 96, 52, 80], base: lnBase, draw: (k, p) => biped(k, LANC, p),
    anims() {
      const b = lnBase, flap = (d, o = {}) => [fr(d, { wa: -100, ch: 0.9, hip: [0, 23.5], ...o }), fr(d, { wa: -160, ch: 0.45, hip: [0, 24], ...o }), fr(d + 1, { wa: 130, ch: 0.95, hip: [0, 25.5], ...o }), fr(d, { wa: -175, ch: 0.5, hip: [0, 24.5], ...o })];
      const lv = { anT: [12, 30], la: 0, lean: 22, fn: [-4, 6, 20], ff: [-8, 4, 20] };
      return {
        move: { loop: true, frames: flap(5) }, idle: { loop: true, frames: flap(6) },
        attack: { frames: [fr(10, { ...lv, la: -10, wa: -140, ch: 0.9 }), fr(10, { ...lv, wa: 170, ch: 0.5 })] },
        charge: { loop: true, hit: [0, 1], box: [14, -40, 44, 26], frames: [fr(4, { ...lv, wa: 168, ch: 0.35 }), fr(4, { ...lv, wa: 172, ch: 0.38, hip: [0, 24.5] })] },
        hurt: { frames: [fr(3, { wa: -60, ch: 0.9, lean: -10, ha: -14 }), fr(6, { wa: 140 })] },
        death: { frames: bipedDeath(24, down({ hip: [2, 4.5], wa: 175, ch: 0.5, la: 10 }), { a: { wa: -40 }, b: { wa: 150 } }) },
      };
    },
  },
  stormherald: {
    name: 'Storm Herald', cell: [96, 112, 48, 104], base: hrBase, draw: (k, p) => biped(k, HER, p),
    anims() {
      const b = hrBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(18, {}), fr(14, { hip: [0, H - 0.4], gl: 0.3 }), fr(18, { hip: [0, H - 0.5], sw: 0.5 }), fr(14, {})] },
        move: walkBiped(b, { stride: 6, lift: 0, bob: 0.6, swing: 0, n: 8, dur: 8, extra: (t) => ({ sw: S(t) * 1.6, st: 20 + S(t) * 2 }) }),
        attack: { hit: [3, 5, 7], frames: [fr(10, { an: [90, 40], st: 16 }), fr(12, { an: [150, 10], gl: 0.6, ha: -10, st: 12 }), fr(10, { an: [172, 0], gl: 1, ha: -14, st: 10 }),
          fr(8, { an: [172, 0], gl: 1, ha: -14, st: 10, lean: -6 }), fr(4, { an: [170, 0], gl: 0.6, st: 10 }), fr(8, { an: [172, 0], gl: 1, ha: -12, st: 10 }), fr(4, { an: [170, 0], gl: 0.6, st: 10 }), fr(10, { an: [172, 0], gl: 1, st: 10 }), fr(10, { an: [80, 40], st: 18 }), fr(6, {})] },
        hurt: { frames: [fr(3, { lean: -10, ha: -12, an: [60, 30] }), fr(8, { lean: -2 })] },
        death: { frames: bipedDeath(H, down({ hip: [2, 4.5], st: 6 }), { a: { gl: 1 } }) },
      };
    },
    shots: { strike: { n: 6, dur: 5, cell: [32, 160, 16, 156], draw: strikeShot } },
  },
};

// kinds painted on the plate rig, their clips in this family's form (see bakePlatedAs in _plated.mjs)
export const PLATE = {};
export function bake() { const { atlas, meta } = bakeFamily(unplated(KINDS, PLATE)); bakePlatedAs('sk', PLATE, atlas, meta); return { atlas, meta }; }
