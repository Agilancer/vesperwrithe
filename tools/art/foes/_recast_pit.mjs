// The pit and the foundry of the technique roster: ten fiends (atlas foe_demons: imp, hornbrute, temptress, firefiend,
// gremlin, homunculus, retortimp, biledemon, pitgargoyle, chainfiend) and five sentries (foe_constructs: claygolem,
// brassgolem, irongolem, anvilhead, clocksoldier), taken through the owner's monster-art directive on 19 December 2026.
//
// The 18 December redesigns stay: every kind keeps its rebuilt head, crown, colours, shoulder piece, belt, drapes and
// gear (the masks and the costume lines in _recast.mjs), and the native hooks its family rig still draws (wings, the
// gown, the flame, the retort, the chain, the stack, the musket). What changed is craft:
//   bodies     pitKit() replaces the mottled masks that were sampled along each bone at an angle. Flesh is drawn as
//              tapering muscle forms lit from the one light in four hard tones (a lit plane, the body tone, a
//              terminator, a core shadow), with the breast, the belly's creases and the spine's hollow placed in the
//              torso's own space, hand-pixelled clawed hands and feet, and a neck under the head. The machines are
//              made of parts: a boiler barrel in riveted courses, piston rods running into sleeves, gauntlets and
//              greaves of plate with a lit top edge, pinned joint discs, block fists and feet. Clay is neither: round
//              fired lumps with dry cracks and thumbed grooves at the joints.
//   light      pitFinish() after the outline: every upper edge that stands against open air steps one tone up its own
//              ramp (crown, shoulders, the tops of the arms), so a dark fiend or a black engine keeps its head and
//              shoulders against dark masonry. Hard pixels only.
//   posture    the stance pitch on these kinds' costume lines came down (a 23 to 36 degree stoop to 8 to 18).
//   motion     pitPose(): the walk counter-turns shoulders against hips and nods the head on the footfall; the
//              machines walk in steps (the lean holds for two frames and drops onto the planted foot) and settle; a
//              hurt throws the chest back, the head after it and the arms out; the first frames of a death arch back.
//   boxes      the technique clips measure their blow boxes off the paint, so they are pinned to the base revision's
//              (PIT_HITS, pitHits), and a repainted blow that stops short of its kept box carries a hard fleck of the
//              smear's white at the box's far edge (pitReach).
// Shared tables of _recast.mjs are only read (handed in by the hook), never changed.
import { clamp, grid } from '../px.mjs';
import { ribbon, LIGHT } from '../rig.mjs';
import { INK, HERO, ENV, PHOBOS as P } from '../palette.mjs';
import { PIT_HITS } from './_recast_pit_boxes.mjs';

const HELL = new Set(['imp', 'hornbrute', 'temptress', 'firefiend', 'gremlin', 'homunculus', 'retortimp', 'biledemon', 'pitgargoyle', 'chainfiend']);
const FORGE = new Set(['claygolem', 'brassgolem', 'irongolem', 'anvilhead', 'clocksoldier']);
export const isPit = (id) => HELL.has(id) || FORGE.has(id);

// Each fiend's build: torso widths [hip, waist, chest], arm [shoulder, elbow, wrist], leg [hip, knee, ankle], the
// size of its hands and feet (0 small, 1, 2 large), and what is its own.
const BUILD = {
  hornbrute: { tw: [14, 14, 21], aw: [9.4, 7.6, 6.4], lw: [10.4, 8, 6], sz: 2, neck: 6, pec: 1, abs: 1 },
  temptress: { tw: [7.5, 5.5, 8.5], aw: [3, 2.5, 2.1], lw: [4.6, 3.6, 2.6], sz: 0, neck: 3, slim: 1 },
  firefiend: { tw: [8.5, 8, 13.5], aw: [5.4, 4.4, 3.6], lw: [5, 4, 3], sz: 1, neck: 4, pec: 1, abs: 1 },
  gremlin: { tw: [6, 6.5, 7], aw: [2.7, 2.2, 2], lw: [3.2, 2.7, 2.1], sz: 0, neck: 3 },
  homunculus: { tw: [7, 7.4, 7.5], aw: [2.6, 2.2, 2], lw: [3.4, 2.8, 2.2], sz: 0, neck: 3 },
  retortimp: { tw: [6.4, 6.6, 7.4], aw: [2.7, 2.2, 2], lw: [3.3, 2.7, 2.1], sz: 0, neck: 3 },
  biledemon: { tw: [16, 18, 16], aw: [7, 6, 5], lw: [8.6, 7.2, 5.8], sz: 2, neck: 6 },
  pitgargoyle: { tw: [9, 9, 12.5], aw: [5, 4, 3.4], lw: [5.8, 4.6, 3.4], sz: 1, neck: 4, pec: 1 },
  chainfiend: { tw: [9, 7, 13.5], aw: [5, 4, 3.4], lw: [6, 4.6, 3.4], sz: 1, neck: 4, pec: 1, abs: 1, gaunt: 1 },
};

const R0 = Math.round;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], len = (v) => Math.hypot(v[0], v[1]);
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
const rampOf = (m, keys) => [...keys].map((k) => m[k]);
const GRIDS = new Map();
const spr = (src, pal, key) => { const k = src + '|' + key; let g = GRIDS.get(k); if (!g) { g = grid(src, pal); GRIDS.set(k, g); } return g; };
const put = (L, im, at, q, flip = false) => L.blit(im, R0(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), R0(q[1]) - at[1], { flip });

// How far a strip's pixel faces the light: s across the strip (-1 .. 1), the strip's normal. 1 full on, -1 full away.
const facing = (s, nx, ny) => { const k = nx * LIGHT[0] + ny * LIGHT[1]; return Math.abs(k) < 0.1 ? -0.05 : s * Math.sign(k) * Math.min(1, Math.abs(k) * 1.9 + 0.25); };
// Four hard tones about a base index: a lit plane, the body, the terminator's shadow, a core shadow on the far edge
const tones = (R, i, q, o = {}) => R[clamp(i + (q > (o.rim ?? 0.76) ? 2 : q > (o.hi ?? 0.26) ? 1 : q > (o.lo ?? -0.22) ? 0 : q > (o.core ?? -0.66) ? -1 : -2), o.min ?? 0, o.max ?? R.length - 1)];
// A round, living form: lit across, with an optional mark(s, u, q) that returns a tone delta for a crease or a tendon
const flesh = (R, i, o = {}) => (s, u, x, y, nx, ny) => { const q = facing(s, nx, ny) + (o.bias ?? -0.1), d = o.mark ? o.mark(s, u, q) : 0; return d ? R[clamp(i + d, 0, R.length - 1)] : tones(R, i, q, o); };
// Plate: one flat tone, a lit bevel on the edge that faces the light, a shadow bevel on the other, bands at the ends
const plate = (R, i, n, o = {}) => (s, u, x, y, nx, ny) => {
  const q = facing(s, nx, ny);
  if (o.band && (u < o.band || u > n - o.band)) return R[clamp(i + (q > 0.2 ? 2 : q > -0.5 ? 1 : -1), 0, R.length - 1)];
  if (o.seam && Math.abs(u - o.seam) < 0.6) return R[clamp(i - 2, 0, R.length - 1)];
  if (o.rivet && Math.abs(q - 0.1) < 0.22 && ((u + 0.5) | 0) % o.rivet === 1 && u > 2 && u < n - 2) return R[clamp(i + 2, 0, R.length - 1)];
  return R[clamp(i + (q > 0.62 ? 2 : q > 0.28 ? 1 : q > -0.45 ? 0 : q > -0.82 ? -1 : -2), 0, R.length - 1)];
};
// A lit ball (a deltoid, a knee, a rivet head, a pauldron dome)
function ball(L, c, rx, ry, R, i, o = {}) {
  L.ellipse(c[0], c[1], rx, ry, (x, y, u, v) => { const w = Math.sqrt(Math.max(0, 1 - u * u - v * v)), d = u * LIGHT[0] + v * LIGHT[1] + w * LIGHT[2]; return R[clamp(i + (d > 0.88 ? 2 : d > 0.56 ? 1 : d > 0.12 ? 0 : d > -0.3 ? -1 : -2) + (o.d || 0), 0, R.length - 1)]; });
}
const tube = (L, pts, ws, sh, flat = false) => ribbon(L, pts, ws, sh, { flat });

// ------------------------------------------------------------------------------------------------ hands and feet
// Hand-pixelled, three sizes; 1-6 the body's ramp, k its darkest, c the claw (the kind's trim). The anchor is the
// wrist or the ankle.
const HANDS = [
  { hang: { at: [1, 0], g: `
      .45
      345
      c.c` }, fwd: { at: [0, 1], g: `
      34c
      345
      .2c` }, up: { at: [1, 2], g: `
      c.c
      345
      .34` } },
  { hang: { at: [2, 0], g: `
      .3455
      23456
      23345
      2c3c4
      c.c.c` }, fwd: { at: [0, 2], g: `
      .345c.
      23456c
      2334c.
      1233c.
      .12...` }, up: { at: [2, 4], g: `
      c.c.c
      2c4c5
      23456
      23345
      .234.` } },
  { hang: { at: [3, 0], g: `
      ..34556.
      .3455665
      23445565
      23344555
      2k34k45k
      2c33c44c
      c..c..c.` }, fwd: { at: [0, 3], g: `
      ..3455c..
      .345566cc
      2344556k.
      2334455cc
      233445k..
      12334ccc.
      .1223....` }, up: { at: [3, 6], g: `
      c..c..c.
      3c.4c.5c
      3k45k56k
      23445565
      23445565
      .3344555
      ..23445.` } },
];
const FEET = [
  { at: [1, 0], g: `
      2344.
      1c3cc` },
  { at: [2, 0], g: `
      .23454...
      223344554
      1c233c4cc` },
  { at: [4, 0], g: `
      ...34556.....
      ..2344566....
      .223344555544
      12233k445k455
      12c2233c444cc` },
];
const TIP = [   // on its toes: a foot pitched down (a leap, a hop, a death)
  { at: [0, 0], g: `
      23.
      .34
      .cc` },
  { at: [1, 0], g: `
      234.
      .345
      ..4c
      ..cc` },
  { at: [1, 0], g: `
      23456.
      .23456
      ..3455
      ..2c4c
      ...ccc` },
];

// ------------------------------------------------------------------------------------------------ the fiends
function fiendKit(c) {
  const { F, g, p, T, s, main, dim, neck, hip, wind, flat, atlas } = c, id = s.id, B = BUILD[id];
  const RN = rampOf(main, '0123456'), RD = rampOf(dim, '0123456'), I = 3, big = B.sz > 0;
  const PAL = (R, far) => ({ 1: R[1], 2: R[2], 3: R[3], 4: R[4], 5: R[5], 6: R[6], k: R[0], c: (far ? dim : main).i });
  const hand = (L, R, el, hd, far) => {
    const u = unit(el, hd), a = (Math.atan2(u[0], u[1]) * 180) / Math.PI, set = HANDS[B.sz];
    const st = Math.abs(a) <= 42 ? 'hang' : Math.abs(a) >= 132 ? 'up' : 'fwd';
    const h = set[st]; put(L, spr(h.g, PAL(R, far), id + st + (far ? 'd' : 'n')), h.at, hd, a < -42 && a > -132);
  };
  // a muscle's belly catches the light along its crest: a short cluster two tones up, part of the way along
  const crest = (n, a = 0.2, b = 0.62) => (ss, u, q) => (q > 0.38 && q < 0.74 && u > n * a && u < n * b ? 2 : 0);
  const arm = (L, a, far) => {
    if (!a) return;
    const R = far ? RD : RN, sh = T(a.sh), el = T(a.el), hd = T(a.hand || a.fist || a.wr), [w0, w1, w2] = B.aw, k = far ? 0.9 : 1;
    const lu = len(sub(el, sh)), lf = len(sub(hd, el));
    // forearm: the brachioradialis swells below the elbow and tapers to the wrist
    tube(L, [el, mix(el, hd, 0.34), hd], [w1 * k, w1 * 1.2 * k, w2 * k], flesh(R, I, { mark: big && !far ? crest(lf, 0.12, 0.55) : null }));
    // upper arm: the biceps' belly, the triceps' shadow behind it
    tube(L, [sh, mix(sh, el, 0.5), el], [w0 * 0.92 * k, w0 * 1.16 * k, w1 * k], flesh(R, I, { mark: big && !far ? (ss, u, q) => (q < -0.2 && q > -0.5 && u > lu * 0.3 && u < lu * 0.85 ? -1 : crest(lu, 0.3, 0.72)(ss, u, q)) : null }));
    if (big) { L.px(R0(el[0] - 1), R0(el[1]), R[I + 1]); L.px(R0(el[0] - 2), R0(el[1]), R[I - 1]); }   // the elbow's point
    hand(L, R, el, hd, far);
    if (!far) {
      if (big) ball(L, [sh[0] - 0.5, sh[1] + 0.5], w0 * 0.7, w0 * 0.64, R, I);   // the deltoid
      const cap = atlas[s.shoulder];   // the rebuilt shoulder piece
      if (cap && (B.slim || B.sz)) c.stamp(L, sh, cap, -7, -5 - (B.sz > 1 ? 2 : 0), main);
    }
  };
  const leg = (L, l, far) => {
    const R = far ? RD : RN, root = T(l.root), knee = T(l.knee), ank = T(l.ankle || l.ank), [w0, w1, w2] = B.lw, k = far ? 0.9 : 1;
    const lt = len(sub(knee, root)), ls = len(sub(ank, knee));
    if (flat) tube(L, [ank, c.plus(ank, -1, -(3 + B.sz * 2))], [w2, w2 * 0.7], flesh(R, I));
    else { const tip = (l.pitch || 0) > 14, f = tip ? TIP[B.sz] : FEET[B.sz]; put(L, spr(f.g, PAL(R, far), id + 'f' + (tip ? 't' : '') + (far ? 'd' : 'n')), f.at, ank); }
    // shin: the calf high on the back, a thin hock above the foot
    tube(L, [knee, mix(knee, ank, 0.3), ank], [w1 * k, w1 * 1.18 * k, w2 * k], flesh(R, I));
    tube(L, [root, mix(root, knee, 0.42), knee], [w0 * k, w0 * 1.12 * k, w1 * k], flesh(R, I, { mark: big && !far ? crest(lt, 0.15, 0.6) : null }));
    if (big) { L.px(R0(knee[0] + 1), R0(knee[1] - 1), R[I + 2]); L.px(R0(knee[0] + 1), R0(knee[1]), R[I + 1]); L.px(R0(knee[0]), R0(knee[1] + 1), R[I - 1]); }   // the knee cap
  };
  const chest = (L) => {
    const R = RN, Tl = len(sub(g.neck, g.hip)) || 1, P2 = (u, v) => T(g.at(u, v)), [h0, h1, h2] = B.tw;
    const trim = rampOf(main, 'ghij');
    if (id === 'biledemon') {
      // a sack of a body: the hide over the back, the great pale belly hung in front of it with its navel and a fold
      tube(L, [P2(-1, -1), P2(Tl * 0.5, -1.5), P2(Tl + 0.5, 0)], [h0, h1, h2], flesh(R, I, { hi: 0.5, mark: (ss, u, q) => (q < -0.25 && q > -0.7 && (u % 4) < 1.1 && u > 2 && u < Tl - 2 ? 1 : 0) }));   // warts down the back
      const b = P2(Tl * 0.4, 4.5), bel = p.bel || 0;
      L.ellipse(b[0] + bel * 0.5, b[1], 9.6 + bel * 0.8, 9.2, (x, y, u, v) => { const w = Math.sqrt(Math.max(0, 1 - u * u - v * v)), d = u * LIGHT[0] + v * LIGHT[1] + w * LIGHT[2]; if (u < -0.5) return 0; return d > 0.9 ? trim[3] : d > 0.55 ? trim[2] : d > 0.05 ? trim[1] : d > -0.35 ? trim[0] : R[1]; });
      L.px(R0(b[0] + 4), R0(b[1] + 2), R[1]); L.px(R0(b[0] + 4), R0(b[1] + 3), R[1]);
      for (let j = 0; j < 5; j++) L.px(R0(b[0] + 1 + j), R0(b[1] + 7 - (j > 2 ? 1 : 0)), trim[0]);
    } else if (B.slim) {
      // her: pale shoulders and breast, a laced bodice of the kind's dye drawn in at the waist
      const D = rampOf(main, 'abcdef');
      tube(L, [P2(-1, 0), P2(Tl * 0.45, 0), P2(Tl + 0.5, 0)], [h0, h1, h2], (ss, u, x, y, nx, ny) => { const q = facing(ss, nx, ny) - 0.1; if (u > Tl * 0.72 - q * 1.5) return tones(R, 4, q); if (Math.abs(q - 0.3) < 0.12 && ((u | 0) % 2)) return trim[2]; return tones(D, 3, q); });
    } else {
      const pecU = Tl * 0.58;
      tube(L, [P2(-1, 0), P2(Tl * 0.5, B.gaunt ? -0.6 : 0), P2(Tl + 0.5, 0)], [h0, h1, h2], flesh(R, I, { mark: (ss, u, q) => {
        if (B.pec && q > -0.1 && q < 0.9 && Math.abs(u - pecU + q * 1.6) < 0.6) return -2;                      // under the breast
        if (B.abs && q > 0.1 && q < 0.66 && u > Tl * 0.1 && u < pecU - 2 && ((u - Tl * 0.1) % 3.4) < 0.9) return -1;   // the belly's creases
        if (B.abs && Math.abs(q - 0.08) < 0.07 && u > Tl * 0.1 && u < pecU - 1) return -1;                      // its flank line
        if (B.gaunt && q < -0.05 && q > -0.62 && u > Tl * 0.25 && u < Tl * 0.8 && (u % 3) < 1) return -2;       // ribs down the flank
        if (B.pec && q > 0.3 && q < 0.72 && u > pecU + 1.5 && u < Tl - 1.5) return 2;                           // the breast's lit plane
        if (q < -0.42 && q > -0.66 && u > Tl * 0.15 && u < Tl * 0.92) return -2;                                // the spine's hollow
        if (big && q < -0.66 && (u % 4.5) < 1.3 && u > Tl * 0.2) return 1;                                      // its knobs, catching light
        return 0;
      } }));
    }
    if (!flat && s.tail >= 8) {   // the rebuilt belt, loin cloth and collar, as the recast hangs them
      if (s.tail >= 14) c.bone(L, hip, c.plus(hip, -wind - 4, s.tail * 0.7), atlas.veil, main);
      c.stamp(L, hip, atlas.baldric, -6, -3, main);
      if (s.mass >= 2) c.stamp(L, neck, atlas.collar, -6, -3, main);
    }
  };
  const head = (L, q) => {
    if (!flat) {   // a neck under the head: the recast set the skull straight on the shoulders
      const n = c.plus(neck, 1 + R0(Math.sin(((p.lean || 0) * Math.PI) / 180) * 4), -3);
      tube(L, [c.plus(neck, 0, 2), n], [B.neck + 1.5, B.neck], flesh(RN, I - 1));
    }
    headAt(c, L, q);
  };
  return { cloth: true, back: c.back, leg, chest, head, arm: tell(c, arm), part: c.part, neck, near: c.near };
}

// The recast sets a head on the neck where the rig put it. Drawn on a layer of its own and laid down whole pixels
// off (p.pitHead, from pitPose), the same hand-pixelled head can nod on a footfall and snap back from a blow.
function headAt(c, L, q) {
  const o = c.p.pitHead; if (!o || (!o[0] && !o[1]) || c.flat) return c.head(L, q);
  const tmp = c.F.layer(); c.head(tmp, q); L.blit(tmp, R0(o[0]), R0(o[1]));
}
// The striking hand's tell on a wind-up frame (a hard four-point glint in the kind's hot accent), and on the frame
// the blow lands three hard streaks of the smear's light trailing the fist. No alpha, no blur.
const tell = (c, arm) => (L, a, far) => {
  arm(L, a, far);
  if (far || !a) return;
  const p = c.p, T = c.T, hd = T(a.hand || a.fist || a.wr), x = R0(hd[0]), y = R0(hd[1]);
  if (p.pitGlint) { const hot = c.main['*'], w = P.smear[3]; for (let j = 1; j <= 3; j++) { L.px(x + j, y - 4, j < 3 ? w : hot); L.px(x - j, y - 4, j < 3 ? w : hot); L.px(x, y - 4 + j, j < 3 ? w : hot); L.px(x, y - 4 - j, j < 3 ? w : hot); } L.px(x, y - 4, w); L.px(x + 1, y - 5, hot); L.px(x - 1, y - 3, hot); L.px(x + 1, y - 3, hot); L.px(x - 1, y - 5, hot); }
  if (p.pitTrail) { const [dx, dy, n, w] = p.pitTrail, S = P.smear, nx = -dy, ny = dx; for (const [o, l] of [[-w, n * 0.7], [0, n], [w, n * 0.55]]) for (let t = w + 2; t < w + 2 + l; t++) { const qx = R0(hd[0] + dx * t + nx * o), qy = R0(hd[1] + dy * t + ny * o), far2 = t > w + 2 + l * 0.55; L.px(qx, qy, S[far2 ? 2 : 3]); if (!far2) L.px(qx + (Math.abs(dx) > Math.abs(dy) ? 0 : 1), qy + (Math.abs(dx) > Math.abs(dy) ? 1 : 0), S[2]); } }
};

// ------------------------------------------------------------------------------------------------ the engines
// A pinned joint: a disc, its dark ring and a bright pin
function joint(L, q, r, R, i) {
  L.ellipse(q[0], q[1], r + 1, r + 1, () => R[1]);
  ball(L, q, r, r, R, i + 1);
  L.rect(R0(q[0]) - 1, R0(q[1]) - 1, 2, 2, R[1]); L.px(R0(q[0]) - 1, R0(q[1]) - 1, R[6]);
}
const FISTS = {
  hang: { at: [6, 1], g: `
      ..3455555543.
      .345566655432
      3445555554432
      3444444444432
      2333333333321
      34k45k45k4432
      34k44k44k4432
      23k33k33k3321
      .222222222221
      ..1111111111.` },
  fwd: { at: [1, 5], g: `
      ..34555555543.
      .3455666655543
      3445555554kkkk
      34444444445543
      3444444443kkkk
      23333333344432
      2333333333kkkk
      23333333333321
      .2222222222221
      ..11111111111.` },
  up: { at: [6, 8], g: `
      ..3455555543.
      .345566655432
      35k56k56k5432
      34k45k45k4432
      34k44k44k4432
      2444444444432
      2333333333321
      2333333333321
      .222222222221
      ..1111111111.` },
};
const MITTS = {   // the smith's mitten: no fingers, a strap across the back of it
  hang: { at: [6, 1], g: `
      ..3455555543.
      .345566655432
      3445555554432
      kkkkkkkkkkkkk
      3455555554432
      3444444444432
      2344444443321
      2333333333321
      .222222222221
      ..1111111111.` },
  fwd: { at: [1, 5], g: `
      ..345k5555543.
      .3455k66655543
      34455k55555543
      34444k44455543
      34444k44444432
      23333k33444432
      23333k33333321
      23333k33333321
      .2222k22222221
      ..111k1111111.` },
};
const BOOT = { at: [5, 2], g: `
    ...3455554....
    ..344555554...
    .3444455555543
    34444444555554
    3k333333344k32
    23333333333321
    11111111111111` };
const CLAYFIST = { at: [6, 5], g: `
    ...3455543...
    ..345566543..
    .34455555432.
    3445555554432
    344455k444432
    34444k4443321
    2334k44333321
    23334k3333221
    .233332222221
    ..2222221111.
    ...1111111...` };
const CLAYFOOT = { at: [5, 1], g: `
    ...34554.......
    ..3445554......
    .344455k5543...
    34444k445555432
    3444k4444444432
    233k33333333321
    .12222222222221` };
function engineKit(c) {
  const { F, g, p, T, s, main, dim, neck, hip, flat, atlas } = c, id = s.id;
  const RN = rampOf(main, '0123456'), RD = rampOf(dim, '0123456');
  const clay = id === 'claygolem', black = id === 'anvilhead', brass = id === 'brassgolem', iron = id === 'irongolem';
  const I = 3;
  const PAL = (R) => ({ 1: R[1], 2: R[2], 3: R[3], 4: R[4], 5: R[5], 6: R[6], k: R[0] });
  // a piston rod: bright steel with a dark flank, whatever the engine is made of
  const ROD = [P.plate[1], P.plate[2], P.plate[5], P.plate[6]];
  const rod = (L, a, b, far) => tube(L, [a, b], [3.4, 3.4], (ss, u, x, y, nx, ny) => { const q = facing(ss, nx, ny); return ROD[q > 0.3 ? (far ? 2 : 3) : q > -0.35 ? (far ? 1 : 2) : 0]; }, true);
  const fistOf = (L, R, el, hd, far) => {
    const u = unit(el, hd), a = (Math.atan2(u[0], u[1]) * 180) / Math.PI, set = black || p.hn === 'mitt' ? MITTS : FISTS;
    const st = clay ? null : Math.abs(a) <= 50 ? 'hang' : Math.abs(a) >= 135 && set.up ? 'up' : 'fwd';
    if (clay) return put(L, spr(CLAYFIST.g, PAL(R), id + 'h' + far), CLAYFIST.at, mix(el, hd, 1.12));
    const h = set[st] || set.hang; put(L, spr(h.g, PAL(R), id + 'h' + st + far + (set === MITTS)), h.at, hd, st === 'fwd' && a < 0);
  };
  const arm = (L, a, far) => {
    if (!a) return;
    const R = far ? RD : RN, sh = T(a.sh), el = T(a.el), hd = T(a.hand || a.fist || a.wr), lu = len(sub(el, sh)), lf = len(sub(hd, el));
    const hasFist = far || p.hn !== 'none';
    if (clay) {
      // fired lumps: the forearm a club, the upper arm a ball of it, a thumbed groove where they meet
      tube(L, [el, mix(el, hd, 0.55), hd], [8.4, 11, 9.4], flesh(R, I, { hi: 0.2, rim: 0.66, mark: (ss, u, q) => (u < 1.6 ? -2 : Math.abs(ss * 5 + 2 - (u - lf * 0.3) * 0.8) < 0.75 && u > lf * 0.3 && u < lf * 0.85 ? -2 : 0) }));
      tube(L, [sh, mix(sh, el, 0.5), el], [9.6, 10.4, 8], flesh(R, I, { hi: 0.2, rim: 0.66, mark: (ss, u) => (u > lu - 1.6 ? -2 : 0) }));
      if (hasFist) fistOf(L, R, el, hd, far);
      if (!far) { ball(L, sh, 6.6, 6, R, I); L.px(R0(sh[0]) - 2, R0(sh[1]) + 1, R[1]); L.px(R0(sh[0]) - 1, R0(sh[1]) + 2, R[1]); L.px(R0(sh[0]), R0(sh[1]) + 2, R[1]); }
      return;
    }
    // the piston rod from the shoulder runs into the elbow's pin; the gauntlet is plate, flared, banded at both ends
    rod(L, sh, el, far);
    tube(L, [sh, mix(sh, el, 0.52)], [7.4, 6.6], plate(R, I, lu * 0.52, { band: 1.4 }), true);
    tube(L, [mix(el, hd, 0.08), hd], [8, 11], plate(R, I, lf * 0.92, { band: 1.8, rivet: brass ? 3 : 0, seam: black || iron ? lf * 0.46 : 0 }), true);
    joint(L, el, 3.6, R, I);
    if (hasFist) fistOf(L, R, el, hd, far);
    if (!far) {
      const d = c.plus(sh, -1, 0);
      L.ellipse(d[0], d[1] + 1, 7.6, 7, () => R[1]);
      ball(L, d, 7, 6.4, R, I);                                                             // the pauldron's dome
      for (let j = -1; j <= 1; j++) L.px(R0(d[0] + j * 4), R0(d[1] + 4 - Math.abs(j)), R[6]);   // the rivets round its skirt
      const cap = atlas[s.shoulder]; if (cap && (brass || iron)) c.stamp(L, sh, cap, -8, -8, main);   // the rebuilt crest on it
    }
  };
  const leg = (L, l, far) => {
    const R = far ? RD : RN, root = T(l.root), knee = T(l.knee), ank = T(l.ankle || l.ank), lt = len(sub(knee, root)), ls = len(sub(ank, knee));
    if (clay) {
      if (!flat) put(L, spr(CLAYFOOT.g, PAL(R), id + 'f' + far), CLAYFOOT.at, ank);
      tube(L, [knee, mix(knee, ank, 0.5), ank], [8.6, 10.6, 10], flesh(R, I, { hi: 0.2, rim: 0.66, mark: (ss, u, q) => (u < 1.6 ? -2 : Math.abs(ss * 5 - 1 + (u - ls * 0.25) * 0.7) < 0.75 && u > ls * 0.25 && u < ls * 0.8 ? -2 : 0) }));
      tube(L, [root, mix(root, knee, 0.45), knee], [11, 11.6, 8.6], flesh(R, I, { hi: 0.2, rim: 0.66, mark: (ss, u) => (u > lt - 1.6 ? -2 : 0) }));
      return;
    }
    if (flat) tube(L, [ank, c.plus(ank, 1, -8)], [9, 8], plate(R, I, 8, { band: 1.4 }), true);
    tube(L, [root, knee], [10.4, 8.4], plate(R, I, lt, { band: 1.6, seam: black || iron ? lt * 0.5 : 0 }), true);   // the cuisse
    tube(L, [mix(knee, ank, 0.12), ank], [7.6, 10.4], plate(R, I, ls * 0.88, { band: 1.6, rivet: brass ? 3 : 0 }), true);   // the greave, flared over the boot
    joint(L, knee, 3.2, R, I);
    if (!flat) put(L, spr(BOOT.g, PAL(R), id + 'f' + far), BOOT.at, ank);
  };
  const chest = (L) => {
    const R = RN, Tl = len(sub(g.neck, g.hip)) || 1, P2 = (u, v) => T(g.at(u, v));
    if (clay) {
      tube(L, [P2(-2, 0), P2(Tl * 0.45, 0.5), P2(Tl + 1, 0)], [18, 19, 24], flesh(R, I, { hi: 0.18, rim: 0.62, mark: (ss, u, q) => {
        const x = ss * 10;
        if (Math.abs(x - 3 + (u - Tl * 0.5) * 0.55) < 0.8 && u > Tl * 0.3 && u < Tl * 0.8) return -2;      // dry cracks, in the body's space
        if (Math.abs(x - 5 - (u - Tl * 0.5) * 0.5) < 0.7 && u > Tl * 0.5 && u < Tl * 0.7) return -2;
        if (Math.abs(x + 4 - (u - Tl * 0.2) * 0.4) < 0.8 && u > Tl * 0.1 && u < Tl * 0.5) return -2;
        if (Math.abs(u - Tl * 0.2) < 0.7 && q > -0.7) return -2;                                           // the thumbed waist
        if (Math.abs(u - Tl * 0.2 - 1.4) < 0.6 && q > 0.1) return 1;
        return 0;
      } }));
      return;
    }
    // the boiler: a barrel in three courses under straps, rivets along the straps, a fire door in the breast
    const c1 = Tl * 0.36 + 2, c2 = Tl * 0.72 + 2;
    tube(L, [P2(-2, 0), P2(Tl * 0.5, 0), P2(Tl + 1.5, 0)], [17, 19.5, 24], (ss, u, x, y, nx, ny) => {
      const q = facing(ss, nx, ny), d1 = u - c1, d2 = u - c2;
      if (Math.abs(d1) < 1 || Math.abs(d2) < 1) return R[clamp(I + (q > 0.55 ? 2 : q > 0.1 ? 1 : q > -0.5 ? -1 : -2), 0, 6)];   // a strap
      if ((d1 > 1 && d1 < 2) || (d2 > 1 && d2 < 2)) return R[1];                                             // its shadow on the course below
      if (!black && ((d1 < -1 && d1 > -3) || (d2 < -1 && d2 > -3)) && ((x + y) % 4) === 0 && q > -0.6 && q < 0.8) return R[6];   // rivet heads
      if (brass && Math.abs(q - 0.5) < 0.08 && ((u | 0) % 7) < 5) return R[6];                               // the polished streak
      if (black && Math.abs(q - 0.5) < 0.07) return R[5];
      return R[clamp(I + (q > 0.74 ? 2 : q > 0.22 ? 1 : q > -0.3 ? 0 : q > -0.72 ? -1 : -2), 0, 6)];
    }, true);
    if (!flat) {
      const d = P2(Tl * 0.56, 4), x = R0(d[0]), y = R0(d[1]), hot = main['*'], gl = [ENV.flame[2], ENV.flame[3], ENV.flame[4], ENV.flame[5]];
      if (brass) {   // the fire door: a dark frame, three bars, the fire behind them
        L.rect(x - 4, y - 4, 9, 9, R[1]); L.rect(x - 3, y - 3, 7, 7, gl[1]); L.rect(x - 2, y - 1, 5, 4, gl[2]); L.rect(x - 1, y + 1, 3, 2, gl[3]);
        for (let j = -2; j <= 2; j += 2) L.rect(x + j, y - 3, 1, 7, R[1]);
        L.rect(x - 4, y - 5, 9, 1, R[6]); L.rect(x + 5, y - 4, 1, 9, R[2]); L.px(x + 5, y, R[6]);
      } else if (iron) { L.rect(x - 3, y - 3, 7, 7, R[1]); L.rect(x - 3, y - 4, 7, 1, R[5]); }   // the furnace heart's frame: the rig's own glow sits in it
      else { L.rect(x - 2, y - 2, 6, 4, R[0]); L.rect(x - 1, y - 1, 4, 2, hot); L.rect(x - 2, y - 3, 6, 1, R[5]); }   // the smith's sight glass
      c.stamp(L, hip, atlas.waist, -8, -3, main);   // the rebuilt belt
    }
    const n = P2(Tl + 1.5, 0); L.rect(R0(n[0]) - 6, R0(n[1]) - 1, 13, 2, R[I + 2]); L.rect(R0(n[0]) - 6, R0(n[1]) + 1, 13, 1, R[1]);   // the gorget ring
  };
  return { back: c.back, leg, chest, head: (L, q) => headAt(c, L, q), arm: tell(c, arm), part: c.part, neck, near: c.near };
}

// The clockwork soldier: the rebuilt mitre, crest, wing pauldron and ochre coat on a tin soldier's jointed limbs
function soldierKit(c) {
  const { g, p, T, s, main, dim, neck, hip, flat, wind, atlas } = c;
  const CN = rampOf(main, 'abcdef'), CD = rampOf(dim, 'abcdef'), GN = rampOf(main, '0123456'), GD = rampOf(dim, '0123456'), LE = [INK, ...rampOf(main, 'mno'), P.leather[4], P.leather[5]], LD = [INK, ...rampOf(dim, 'mno'), P.leather[3], P.leather[4]];
  const pin = (L, q, R) => { L.rect(R0(q[0]) - 1, R0(q[1]) - 1, 3, 3, R[2]); L.px(R0(q[0]), R0(q[1]), R[6]); L.px(R0(q[0]) + 1, R0(q[1]) - 1, R[4]); };
  const arm = (L, a, far) => {
    if (!a) return;
    const C = far ? CD : CN, G = far ? GD : GN, sh = T(a.sh), el = T(a.el), hd = T(a.hand || a.fist || a.wr), lf = len(sub(hd, el));
    tube(L, [el, hd], [4.6, 4.2], (ss, u, x, y, nx, ny) => { const q = facing(ss, nx, ny); return u > lf - 3 ? G[q > 0.3 ? 5 : q > -0.4 ? 4 : 2] : tones(C, 3, q); }, true);   // sleeve and brass cuff
    tube(L, [sh, el], [5.4, 4.8], flesh(C, 3));
    pin(L, el, G);
    L.rect(R0(hd[0]) - 2, R0(hd[1]) - 1, 4, 4, G[3]); L.rect(R0(hd[0]) - 1, R0(hd[1]) - 1, 3, 2, G[5]); L.px(R0(hd[0]) + 1, R0(hd[1]) + 2, G[1]);   // a brass mitten
    if (!far) { const cap = atlas[s.shoulder]; c.stamp(L, sh, cap, -R0(Math.max(...cap.map((l) => l.length)) * 0.68), -R0(cap.length * 0.43), main); }
  };
  const leg = (L, l, far) => {
    const R = far ? LD : LE, G = far ? GD : GN, root = T(l.root), knee = T(l.knee), ank = T(l.ankle || l.ank);
    if (flat) tube(L, [ank, c.plus(ank, -2, -7)], [4.6, 3.6], flesh(R, 3));
    else { L.rect(R0(ank[0]) - 3, R0(ank[1]) - 1, 9, 4, R[2]); L.rect(R0(ank[0]) - 2, R0(ank[1]) - 1, 7, 1, R[4]); L.rect(R0(ank[0]) + 3, R0(ank[1]), 3, 1, R[5]); L.rect(R0(ank[0]) - 3, R0(ank[1]) + 2, 9, 1, R[1]); }
    tube(L, [knee, ank], [5, 5.4], (ss, u, x, y, nx, ny) => { const q = facing(ss, nx, ny); return u < 2.2 ? R[q > 0.2 ? 5 : 3] : tones(R, 3, q); }, true);   // a tall boot, its cuff turned
    tube(L, [root, knee], [6, 5], flesh(R, 3));
    pin(L, knee, G);
  };
  const chest = (L) => {
    const Tl = len(sub(g.neck, g.hip)) || 1, P2 = (u, v) => T(g.at(u, v)), G = GN;
    if (!flat && s.tail) for (const d of [-1, 1]) tube(L, [c.plus(hip, d * 2, -1), c.plus(hip, d * 4 - wind * 0.6, s.tail - 2)], [8, 7], flesh(d < 0 ? CD : CN, 3), true);   // the coat's skirts
    tube(L, [P2(-1, 0), P2(Tl * 0.5, 0), P2(Tl + 0.5, 0)], [10, 9, 12.5], flesh(CN, 3));
    if (!flat) {
      for (let u = 3; u < Tl - 2; u += 4) { const b = P2(u, 2.6); L.px(R0(b[0]), R0(b[1]), G[6]); L.px(R0(b[0]), R0(b[1]) + 1, G[3]); }   // brass buttons
      const b = P2(1, 0); L.rect(R0(b[0]) - 5, R0(b[1]) - 1, 11, 2, G[4]); L.rect(R0(b[0]) - 5, R0(b[1]) + 1, 11, 1, G[2]); L.rect(R0(b[0]) + 1, R0(b[1]) - 1, 2, 2, G[6]);   // the belt and its buckle
      c.stamp(L, neck, atlas.collar, -7, -4, main);
    }
  };
  return { cloth: true, back: c.back, leg, chest, head: (L, q) => headAt(c, L, q), arm: tell(c, arm), part: c.part, neck, near: c.near };
}

// The imp flies on its own pen (demons.mjs impDraw: wings and tail are the rig's). Its rebuilt body, in the same rust
// hide and with the same cat-eared head, as lit forms: a pot belly, a tucked leg, a thin arm that winds up and throws.
const IMP = [P.ember[0], P.ember[1], P.ember[2], P.ember[3], P.ember[4], P.ochre[5], P.bone[4]], IMPD = [P.ember[0], P.ember[0], P.ember[1], P.ember[2], P.ember[3], P.ember[4], P.ochre[5]];
const IMPHEAD = { at: [0, 7], g: `
    5......5
    54....54
    24544543
    13343211
    23kff1f4
    123343345
    .1235kk5
    ..12334` };
export function pitImp(k, p, g) {
  const F = k.F, sh = F.P(g.neck), hip = F.P(g.hip), ar = ((p.an?.[0] || 30) * Math.PI) / 180;
  const hand = [sh[0] + 9 * Math.sin(ar), sh[1] + 9 * Math.cos(ar)], el = [sh[0] + 4.5 * Math.sin(ar) - 1.5 * Math.cos(ar), sh[1] + 4.5 * Math.cos(ar) + 1.5 * Math.sin(ar)];
  g.armN.hand = [hand[0] - F.ox, hand[1] - F.oy];
  const pal = (R) => ({ 1: R[1], 2: R[2], 3: R[3], 4: R[4], 5: R[5], 6: R[6], k: INK, f: ENV.flame[4], c: P.bone[4] });
  k.part(() => {
    const L = k.L, knee = [hip[0] - 4, hip[1] + 4], foot = [hip[0] - 7, hip[1] + 7];
    tube(L, [[hip[0] - 1, hip[1]], knee, foot], [3.4, 2.8, 2], flesh(IMPD, 3));                 // the far leg, trailing
    tube(L, [[sh[0] - 2, sh[1] + 1], [sh[0] + 5, sh[1] + 6]], [2.6, 2], flesh(IMPD, 3));          // the far arm
    tube(L, [[sh[0], sh[1] - 1], [(sh[0] + hip[0]) / 2 + 1, (sh[1] + hip[1]) / 2], [hip[0], hip[1] + 1]], [6.5, 8.6, 7], flesh(IMP, 3, { mark: (ss, u, q) => (q > 0.3 && q < 0.7 && u > 3 && u < 7 ? 2 : 0) }));   // a pot belly
    tube(L, [[hip[0] + 1, hip[1]], [hip[0] + 3, hip[1] + 3], [hip[0] + 1, hip[1] + 6]], [3.6, 3, 2.2], flesh(IMP, 3));   // the near leg, tucked
    put(L, spr(FEET[0].g, pal(IMP), 'impf'), FEET[0].at, [hip[0] + 1, hip[1] + 6]);
    put(L, spr(IMPHEAD.g, pal(IMP), 'imph'), IMPHEAD.at, sh);
    tube(L, [sh, el, hand], [3, 2.6, 2.2], flesh(IMP, 3));
    const up = Math.cos(ar) < -0.3, h = HANDS[0][up ? 'up' : Math.abs(Math.sin(ar)) > 0.7 ? 'fwd' : 'hang'];
    put(L, spr(h.g, pal(IMP), 'imp' + up + (Math.abs(Math.sin(ar)) > 0.7)), h.at, hand);
    if (p.fb) { const x = R0(hand[0]) + 1, y = R0(hand[1]) - 4, w = ENV.flame[5], o = ENV.flame[3]; L.rect(x - 1, y - 1, 3, 3, w); L.px(x, y - 2, o); L.px(x, y + 2, o); L.px(x - 2, y, o); L.px(x + 2, y, o); L.px(x, y - 3, o); }   // the coal in its fist
  }, { sep: INK });
  F.pit = { ramps: [IMP, IMPD] }; pitFinish(F, 'imp');
  F.recast = true;
}

// The hook at the end of harness() hands over the recast's own tools and parts (c)
export function pitKit(c) {
  const id = c.s.id; if (!isPit(id) || id === 'imp') return null;
  c.F.pit = { ramps: [rampOf(c.main, '0123456'), rampOf(c.main, 'abcdef'), rampOf(c.dim, '0123456'), rampOf(c.dim, 'abcdef')] };
  if (HELL.has(id)) return fiendKit(c);
  if (id === 'clocksoldier') return soldierKit(c);
  return engineKit(c);
}

// ------------------------------------------------------------------------------------------------ light
// After the outline: a pixel with open air above it (ink, then nothing) steps one tone up its own ramp
export function pitFinish(F, id) {
  if (!isPit(id) || !F.pit) return;
  const up = new Map();
  for (const R of F.pit.ramps) for (let i = 1; i + 1 < R.length; i++) if (!up.has(R[i])) up.set(R[i], R[i + 1]);
  const img = F.img, w = img.w, h = img.h, src = img.d.slice(), a = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] : 0);
  const solid = (c) => c >>> 24 && c !== INK;
  for (let y = 2; y < h; y++) for (let x = 0; x < w; x++) {
    const c = src[y * w + x]; if (!solid(c)) continue;
    if (a(x, y - 1) !== INK || a(x, y - 2) >>> 24) continue;
    if (!solid(a(x, y + 1))) continue;
    const n = up.get(c); if (n) img.d[y * w + x] = n;
  }
}

// ------------------------------------------------------------------------------------------------ boxes
export const pitHits = (id, move) => (PIT_HITS[id] ? PIT_HITS[id][move] : null);
export function pitReach(id, move, i, L, X, Y) {
  const box = PIT_HITS[id] && PIT_HITS[id][move] && PIT_HITS[id][move][i]; if (!box) return;
  const b = L.bounds(); if (!b) return;
  const S = P.smear, hi = S[S.length - 1], lo = S[S.length - 2], [x, y, w, h] = box, r = X + x + w, my = Y + y + (h >> 1);
  const t = Y + y, mx = X + x + (w >> 1);
  if (b.y > t) { L.px(mx, t, hi); L.px(mx, t + 1, hi); L.px(mx - 1, t + 1, lo); L.px(mx - 1, t + 2, lo); }
  if (b.x + b.w < r && r - (b.x + b.w) <= 10) { L.px(r - 1, my, hi); L.px(r - 2, my, hi); L.px(r - 2, my + 1, lo); L.px(r - 3, my + 1, lo); }
}

// ------------------------------------------------------------------------------------------------ motion
// Which frames of a kind's own attack clips are the held wind-up (a glint on the striking hand) and which the blow
// (streaks trailing the fist: [dx, dy] the way they trail, length, spread).
const TELLS = {
  hornbrute: { attack: { g: [1, 2] }, rush: { g: [0, 1] } },
  firefiend: { attack: { g: [1, 2] } },
  gremlin: { attack: { g: [0, 1], t: { 2: [-0.8, -0.6, 9, 2] } } },
  retortimp: { attack: { g: [0, 1], t: { 2: [-0.8, -0.6, 9, 2] } } },
  homunculus: { attack: { g: [0, 1, 4] } },
  biledemon: { bump: { g: [0, 1] } },
  chainfiend: { attack: { g: [0] }, sweep: { g: [0, 1, 2] } },
  claygolem: { slam: { g: [1], t: { 2: [-0.3, -1, 16, 4], 3: [0, -1, 12, 4] } } },
  brassgolem: { punch: { g: [1], t: { 2: [-1, 0, 16, 4] } }, vent: { g: [1] } },
  irongolem: { launch: { g: [1] } },
  anvilhead: { leap: { g: [0], t: { 3: [0, -1, 14, 4] } } },
};
const turn = (a, d) => (Array.isArray(a) ? [a[0] + d, a[1]] : a);
export function pitPose(p, rig, id, n, i, count, action, rest) {
  if (!isPit(id) || id === 'imp') return;
  const forge = FORGE.has(id), ph = (2 * Math.PI * i) / count, walk = n === 'move' || n === 'walk', idle = n === 'idle';
  const hurt = /hurt|reel/.test(n), dead = /death|die/.test(n);
  const T = TELLS[id] && TELLS[id][n];
  if (T && action < 0) { if (T.g && T.g.includes(i)) p.pitGlint = 1; if (T.t && T.t[i]) p.pitTrail = T.t[i]; }
  if (id === 'hornbrute' && n === 'attack' && i === 3 && action < 0) { delete p.sm; p.pitTrail = [-0.35, -1, 20, 4]; }   // the rig's own smear no longer met the fists
  if (!p.hip) return;
  if ((walk || idle) && p.curl) p.curl = p.curl * 0.5;                    // the chest opens: the stoop was a habit of the mask
  if (walk && id !== 'pitgargoyle') {
    if (forge && id !== 'clocksoldier') {
      // a machine walks in steps: the lean holds through a stride and drops on the planted foot, the head settles a frame late
      const q = Math.floor((i * 4) / count), plant = (i * 4) % count < 4 / count * count * 0.26;
      p.lean = (p.lean || 0) - Math.sin(ph) * 2 + (q % 2 ? 3 : -1);
      if (plant) p.hip = [p.hip[0], p.hip[1] - 1];
      p.pitHead = [q % 2 ? 1 : 0, (i * 4) % count === 1 || plant ? 1 : 0];
    } else {
      // shoulders counter-turn against the hips, the head nods onto each footfall
      const sw = Math.sin(ph) * (id === 'hornbrute' || id === 'biledemon' ? 9 : 6);
      p.an = turn(p.an, -sw * 0.5); p.af = turn(p.af, sw * 0.5);
      p.pitHead = [Math.round(Math.sin(ph) * 1), Math.round(Math.max(0, Math.cos(ph * 2)) * 1.2)];
    }
  } else if (idle && count > 1) p.pitHead = [0, i === 2 ? 1 : 0];           // a breath
  else if (hurt) {
    // the blow throws the chest back, the head after it, the arms out in front
    p.lean = (p.lean || 0) - (i ? 4 : 12);
    p.pitHead = i ? [-1, 0] : [-3, -1];
    if (!p.anT) p.an = turn(p.an, i ? 8 : 24); if (!p.afT) p.af = turn(p.af, i ? -6 : -18);
    if (!i) p.hip = [p.hip[0] - 1, p.hip[1]];
  } else if (dead && !p.recast.flat) p.pitHead = i ? [1, 1] : [-3, -1];
  else if (action >= 0) p.pitHead = [[0, -1, -2, -2, 1, 2, 2, 1, 0][i], [0, 0, -1, -1, 1, 1, 1, 0, 0][i]];   // the head leads the blow
}
