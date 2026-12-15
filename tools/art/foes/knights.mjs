// The Iron Garrison (atlas foe_knights): the castle's sworn armours, walking on the oath that bound them. No one is
// inside; an oath-light burns in the visor slits and, when the plates fall in, it gets out and climbs away.
// Each kind has its own harness, helm, weapon and way of fighting; all share one rig (tools/art/foes/_garrison.mjs).
import {
  FG, ENV, HERO, C, clamp, lerp, hash, bayer, Img, Frame, ribbon, dir, add, sub, len, VOID, WHITE, R, unit, perp, mid, tone, lit, metal, flat, round, solid,
  seg, dot, dotOn, ball, smear, arcSmear, haft, sword, axeHead, f, walk, steps, figure, paintHead, inE, inCap, inPoly, bakeFamily, angles, frames, contact, zoom, dissolve,
} from './_garrison.mjs';
import { Atlas } from '../px.mjs';
import { kind as bulwark } from './_bulwark.mjs';
import { kind as axeknight } from './_axeknight.mjs';
import { kind as halberdier } from './_halberdier.mjs';
import { kind as greatknight } from './_greatknight.mjs';
import { kind as lancer } from './_lancer.mjs';
import { kind as flailknight } from './_flailknight.mjs';
import { kind as arbalest } from './_arbalest.mjs';
import { kind as bannerknight } from './_bannerknight.mjs';
import { kind as hollowchamp } from './_hollowchamp.mjs';
import { kind as executioner } from './_executioner.mjs';
import { kind as bellwarden } from './_bellwarden.mjs';
import { kind as squire } from './_squire.mjs';
import { kind as hammerknight } from './_hammerknight.mjs';

const O = FG.oath, GD = ENV.gold, LE = HERO.leather, WD = ENV.wood;
const mt = (M, v) => M[clamp(Math.floor(clamp(v) * (M.length - 0.6)), 0, M.length - 1)];

// ------------------------------------------------------------------------------------------------ the harness
// cfg: M (metal ramp), L (livery ramp, or null), scale, B overrides, helm (paint fn), tabard ('full' | 'half' | 'skirt' |
// null), mail (aventail / mail skirt), pauldron ('round' | 'tall' | 'spiked' | 'none'), weapons, wN / wF defaults
function knight(cfg) {
  const k = cfg.scale || 1, M = cfg.M || FG.steel, Lv = cfg.L, B = {
    T: 18 * k, UA: 9.5 * k, FA: 9 * k, TH: 13.5 * k, SH: 13 * k, ANK: 3, neck: 3 * k,
    tw: [11 * k, 10 * k, 12.6 * k, 13.2 * k], aw: [5.6 * k, 4.8 * k, 4.8 * k, 4.2 * k], lw: [7 * k, 6 * k, 5.6 * k, 4.6 * k], shD: 2 * k, shN: -1.4 * k, shF: 2.4 * k, tv: 0.8 * k, ...(cfg.B || {}),
  };
  const belt = B.T * 0.62, sz = Math.max(160, Math.round(200 * k));
  const look = {
    B, frame: cfg.frame || [sz + 60, Math.round(sz * 0.9), (sz + 60) >> 1, Math.round(sz * 0.9) - 30],
    torso: cfg.torso ? cfg.torso(B, M, Lv) : function (t, s, v) {
      if (cfg.glow && t > belt && t < belt + 2.2) return O[s > 0.2 ? 3 : 2];                              // the oath-light through the waist
      if (t < 2.4 * k) return t < 1 ? M[1] : mt(M, v * 0.7 + 0.05);                                    // gorget
      if (t > belt && t < belt + 2.2) return s > 0.25 && s < 0.6 ? GD[t > belt + 1.1 ? 3 : 4] : LE[s < -0.4 ? 1 : 3];  // sword belt and its buckle
      if (t >= belt + 2.2) { const l = (t - belt - 2.2) % (2.4 * k); return l < 0.9 ? M[1] : mt(M, v * 0.85 + 0.08); } // faulds, lame on lame
      if (cfg.tabard === 'full' && s > -0.55) { const c = s < -0.35 ? Lv[0] : tone(Lv, v * 0.9 + 0.1); return cfg.device && Math.abs(s - 0.3) < 0.16 && t > 5 && t < 10 ? (t < 6.2 ? GD[4] : GD[3]) : c; }
      if (cfg.brig) { const r = ((t | 0) % 4 === 1 && Math.abs(s - 0.1) < 0.7 && ((s * 5 + 9) | 0) % 2 === 0); return r ? GD[2] : tone(cfg.brig, v * 0.9 + 0.05); }   // brigandine: cloth over plates, gilt rivets
      if (Math.abs(s - 0.32) < 0.1 && t > 3) return M[M.length - 2];                                     // the breastplate's ridge
      return mt(M, v);
    },
    arm: cfg.arm ? cfg.arm(B, M) : {
      upper: metal(M), fore: metal(M), upperF: metal(M, { bias: -1 }), foreF: metal(M, { bias: -1 }), hand: [cfg.hand || 'gaunt', M],
      elbow: (L, c, far) => L.ellipse(c[0], c[1], 2.4 * k, 2.4 * k, (x, y, a, b) => M[clamp((far ? 1 : 2) + (a - b > 0.3 ? 2 : a - b < -0.6 ? -1 : 1), 0, M.length - 1)]),
      pauldron: cfg.pauldron === 'none' ? null : (L, c, g, far, p) => {
        const r = (cfg.pauldron === 'tall' ? 5.6 : cfg.pauldron === 'great' ? 6.8 : 4.6) * k, off = far ? -1 : 0;
        for (let j = 2; j >= 0; j--) { const cc = add(add(c, g.u2, -j * 2.2 * k + 1), [0, 0]); L.ellipse(cc[0], cc[1] - 0.5, r - j * 0.6, r * 0.74 - j * 0.4, (x, y, a, b) => b > 0.62 ? M[1 + off + 1] : M[clamp(3 + off + Math.round(a * 1.1 - b * 1.6), 1, M.length - 1)]); }
        if (cfg.pauldron === 'spiked') for (const dd of [-2, 1.5]) { const q = add(c, g.u2, 4 * k); L.line(q[0] + dd, q[1], q[0] + dd * 1.4, q[1] - 5 * k, M[5 + off]); }
        if (cfg.pauldron === 'great') { const q = add(add(c, g.u2, 4 * k), g.f2, -1); for (let s = -r; s <= r * 0.6; s += 0.5) dotOn(L, add(q, g.f2, s), GD[3 + off]); }
      },
    },
    leg: cfg.leg ? cfg.leg(B, M) : {
      thigh: metal(M), shin: metal(M), thighF: metal(M, { bias: -1 }), shinF: metal(M, { bias: -1 }), foot: ['sabaton', M.slice(1), M.slice(0, -1)],
      knee: (L, c, far) => { L.ellipse(c[0] + 0.6, c[1], 2.8 * k, 2.4 * k, (x, y, a, b) => M[clamp((far ? 2 : 3) + Math.round(a * 1.2 - b * 1.4), 0, M.length - 1)]); dot(L, [c[0] + 2 * k, c[1] - 1], M[far ? 4 : 6] ?? M[5]); },
    },
    skirt: cfg.skirt !== undefined ? cfg.skirt : (L, g, T, p) => {
      const sw = p.sway || 0;
      if (cfg.mailSkirt) { const a = g.at(1.6, 0); ribbon(L, [T(add(a, g.f1, 0)), T(add(add(a, g.f1, -sw * 0.25), [0, 7 * k]))], [B.tw[0] + 2, B.tw[0] + 3.4], (s, u, x, y) => (y % 3 === 0 ? cfg.mailSkirt[1] : cfg.mailSkirt[((x >> 1) + (y % 6 < 3 ? 0 : 1)) % 2 + 2]), { flat: true }); }
      if (cfg.tabard === 'full' || cfg.tabard === 'skirt') { // the tabard's tail below the belt, swinging
        const a = g.at(2.5, 2.2 * k), b = [a[0] - sw * 0.9, a[1] + (cfg.tabLen || 13) * k];
        ribbon(L, [T(a), T(mid(a, b, 0.5)), T(b)], [B.tw[0] * 0.62, B.tw[0] * 0.66, B.tw[0] * 0.7], (s, u, x, y) => (u > (cfg.tabLen || 13) * k - 1.5 && hash(x >> 1, 5) > 0.5 ? 0 : s < -0.5 ? Lv[0] : tone(Lv, 0.55 + s * 0.3 - (u > 9 ? 0.12 : 0))), { flat: true });
      }
      // tassets over the near thigh
      const a = g.at(1, 3 * k), d = unit(g.legN.root, g.legN.knee); ribbon(L, [T(a), T(add(a, d, 6.5 * k))], [5.4 * k, 6 * k], (s, u) => (u % (2.4 * k) < 0.8 ? M[1] : M[clamp(3 + Math.round(s * 1.4), 1, 5)]), { flat: true });
    },
    head: { paint: cfg.helm, neck: 1.6 * k, tilt: 0.3 },
    weapons: cfg.weapons || {}, wN: cfg.wN, wF: cfg.wF,
    back: cfg.back, mid: cfg.mid, front: cfg.front, cape: cfg.cape, reach: cfg.reach, tip: cfg.tip,
  };
  return look;
}
// ------------------------------------------------------------------------------------------------ helms
// Built from shapes in the helm's own space (x forward, y down, origin the top of the neck): flat-banded steel with a
// specular stripe from the one light, the visor slit black, the oath-light one glint in it.
const eye = (x, y, ex, ey) => Math.abs(x - ex) < 0.9 && Math.abs(y - ey) < 0.6;
const HELM = {
  // the javelineer's crested cap: a forward-curling crest, cheek guards, the face hollow
  crest: (M, P) => (x, y, S) => {
    if (eye(x, y, 3.2, -5.8)) return O[3];
    if (inPoly(x, y, [[-4.2, -9], [-2, -13.6], [3.2, -14.4], [6.2, -12], [5, -11], [2.6, -12], [0, -10]])) return tone(P, 0.3 + (y + 14) * 0.08 - ((x | 0) % 2 ? 0.1 : 0));
    if (inE(x, y, 0, -7.4, 4.8, 5)) return S(M, x, y, 0, -7.8, 4.8, 5, 0, true);
    if (inPoly(x, y, [[-4.6, -6], [-4, 0.2], [-1, 0.6], [0.6, -4], [2.6, -4.6], [1.6, -0.8], [3.6, -0.6], [4.8, -6]])) return x > 0.8 && x < 3 && y > -4.4 ? VOID : S(M, x, y, 0, -4, 5, 4, -0.06, true);
    if (inE(x, y, 2.2, -4.4, 2.4, 3)) return VOID;
    return 0;
  },
};
// ------------------------------------------------------------------------------------------------ shields

// ------------------------------------------------------------------------------------------------ weapons
// h, u, n in pixel space (u along the weapon to its business end, n the edge side: forward when it is raised)
const S = FG.steel, BK = FG.black;
const W = {
  javelin(F, h, u, n) { F.part((L) => { haft(L, h, u, 10, 17, 1.6, WD, { i: 4 }); const t = add(h, u, 17); L.poly([add(t, n, 1.6), add(t, u, 6), add(t, n, -1.6), add(t, u, -1)], (x, y) => S[(x + y) % 3 ? 5 : 3]); }); },
};
const REACH = { taxe: 15, halberd: 38, greatsword: 38, javelin: 22 };

// ------------------------------------------------------------------------------------------------ poses shared by the garrison
const STAND = { hip: [0, 28], lean: 3, curl: 2, an: [14, 34], af: [-6, 30], fn: [4, 0, 0], ff: [-4, 0, 0], w: 120 };
const sc = (p, k) => ({ ...p, hip: [p.hip[0] * k, p.hip[1] * k], fn: p.fn && [p.fn[0] * k, p.fn[1] * k, p.fn[2] || 0, p.fn[3]], ff: p.ff && [p.ff[0] * k, p.ff[1] * k, p.ff[2] || 0, p.ff[3]] });
const idleOf = (base, o = {}) => ({ loop: true, frames: [f(o.d ?? 15, base), f(o.d ?? 13, { ...base, hip: [base.hip[0], base.hip[1] - 0.4], sway: 1, ...(o.a || {}) }), f(o.d ?? 15, { ...base, hip: [base.hip[0], base.hip[1] - 0.7], curl: (base.curl || 0) + 1.5, ht: 4, ...(o.b || {}) }), f(o.d ?? 13, { ...base, hip: [base.hip[0], base.hip[1] - 0.3], sway: -1, ...(o.c || {}) })] });
const hurt = (base, o = {}) => ({ loop: false, frames: [
  f(3, { ...base, hip: [-2, base.hip[1] - 0.5], lean: base.lean - 12, curl: -6, ht: -18, sway: 3, ...o.a }),
  f(6, { ...base, hip: [-3, base.hip[1] - 1.5], lean: base.lean - 7, curl: -2, ht: -8, sway: 4, ...o.b }),
  f(6, { ...base, hip: [-1, base.hip[1] - 0.5], lean: base.lean + 2, ht: 4, sway: -1, ...o.c }),
] });
// the plates fall in: a stagger, the knees go, he kneels, the helm drops off the gorget, the oath-light climbs out and
// what is left lies in a heap and is gone
function collapse(base, o = {}) {
  const h = base.hip[1], k = o.k || 1;
  const kneel = { ...base, hip: [-1, h * 0.55], lean: 22, curl: 18, fn: [7 * k, 0, 0], ff: [-9 * k, 0.6, 0, 1], an: [22, 10], af: [10, 12], ht: 24, sway: 2, ...o.kneel };
  const heap = { ...base, hip: [-3, h * 0.26], lean: 64, curl: 26, fn: [9 * k, 0, 0], ff: [-12 * k, 0, 0], an: [70, 30], af: [40, 40], sway: 0, both: undefined, ...o.heap };
  const wisp = (t) => ({ fx: [(L, T, g) => { const q = T(add(g.neck, [2 + t * 3, -4 - t * 18 * k])); const r = 2.6 - t; if (r > 0.5) L.ellipse(q[0], q[1], r + 1, r + 2, (x, y, a, b) => (b < -0.3 ? O[4] : O[(Math.abs(a) < 0.5 ? 3 : 2)])); }] });
  const helm = (x, y, d) => ({ helmOff: { x: x * k, y: y * k, d } }), hy = o.hy ?? 5.5;
  return { loop: false, frames: [
    f(4, { ...base, hip: [-2, h - 0.5], lean: base.lean - 14, curl: -6, ht: -22, sway: 4, ...o.recoil }),
    f(7, { ...base, hip: [-3, h - 2], lean: base.lean - 6, ht: -10, sway: 3, ...o.recoil2 }),
    f(5, { ...base, hip: [-2, h * 0.78], lean: 10, curl: 10, fn: [6 * k, 0, 0], ff: [-6 * k, 0, 20], ht: 12, sway: 1, ...o.buckle }),
    f(10, kneel),
    f(4, { ...kneel, ...helm(4, 48, 20), ...wisp(0) }, { o: { noHead: 1 }, ev: 'clang' }),
    f(4, { ...kneel, hip: [-2, h * 0.42], lean: 40, curl: 22, ...helm(9, 32, 70), ...wisp(0.15) }, { o: { noHead: 1 } }),
    f(4, { ...heap, ...helm(13, hy, 110), ...wisp(0.3) }, { o: { noHead: 1 }, ev: 'heap' }),
    f(5, { ...heap, hip: [-3, h * 0.24], ...helm(16, hy + 1.5, 150), ...wisp(0.45) }, { o: { noHead: 1 } }),
    f(6, { ...heap, ...helm(17, hy + 0.5, 180), ...wisp(0.62) }, { o: { noHead: 1 } }),
    f(8, { ...heap, ...helm(17, hy + 0.5, 180), ...wisp(0.8) }, { o: { noHead: 1 } }),
    f(30, { ...heap, ...helm(17, hy + 0.5, 180) }, { o: { noHead: 1 } }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...heap, ...helm(17, hy + 0.5, 180) }, { o: { noHead: 1, dissolve: d } })),
  ] };
}

// ------------------------------------------------------------------------------------------------ the kinds
const KINDS = {};
const def = (id, cfg, anims, more = {}) => { const look = knight({ weapons: W, reach: REACH, ...cfg }); KINDS[id] = { look, anims: () => anims(look), draw: (p, o) => draw(look, p, o), ...more }; };
// draw: the figure, then a helm knocked off and lying where its pose says
function draw(look, p, o = {}) {
  const F = figure(look, p, { ...o, dissolve: 0 });
  if (p.helmOff) {
    const G = new Frame(F.w, F.h, F.ox, F.oy); G.part((L) => paintHead(L, [G.ox + p.helmOff.x, G.oy - p.helmOff.y], p.helmOff.d, (x, y, S2) => look.head.paint(x, y, S2, {}, 'level'))); G.finish({ selout: false });
    F.img.blit(G.img, 0, 0, { under: true });
  }
  if (o.dissolve) dissolve(F.img, o.dissolve, 5);
  return F;
}
const cyc = (ph) => Math.cos(ph * 6.2832), syc = (ph) => Math.sin(ph * 6.2832);

// ---- Axe Knight: sallet and wine tabard, a brace of throwing axes at the belt; lobs one high or skims one low; painted
// on the plate rig (tools/art/foes/_axeknight.mjs)
KINDS.axeknight = axeknight();

// ---- Bulwark Knight: great helm with the gilt cross, the cracked bell on his heater; painted on its own rig
// (tools/art/foes/_bulwark.mjs), with the clips' timing, blows and events kept to the tick
KINDS.shieldknight = bulwark();

// ---- Halberdier: bascinet and aventail, a studded moss brigandine; a long thrust, or the blade swept down in a great
// arc; painted on the plate rig (tools/art/foes/_halberdier.mjs)
KINDS.halberdier = halberdier();

// ---- Great Knight: black steel edged with gilt, an armet and a red plume, the great sword rested point down; painted
// on the plate rig (tools/art/foes/_greatknight.mjs)
KINDS.greatknight = greatknight();

// ---- Lancer: a frog-mouthed jousting helm, night-blue and gilt, an ash lance with a vamplate and a pennon; lowers it,
// paws the floor and runs at you; painted on the plate rig (tools/art/foes/_lancer.mjs)
KINDS.lancer = lancer();

// ---- Flail Knight: a barbute, black steel and wine, a spiked ball on its chain whirled overhead and lashed down onto the
// flags; painted on the plate rig (tools/art/foes/_flailknight.mjs)
KINDS.flailknight = flailknight();

// ---- Arbalest Knight: a morion, a buff jack studded with brass; kneels, aims, looses a bolt, then spans the bow again
// with the goat's-foot lever; painted on the plate rig (tools/art/foes/_arbalest.mjs)
KINDS.crossbowman = arbalest();

// ---- the Hollow Champion: a duellist in black steel with an estoc, who comes apart and pulls himself together again;
// painted on the plate rig (tools/art/foes/_hollowchamp.mjs)
KINDS.hollowchamp = hollowchamp();

// ---- the Headsman: a hood of oxblood-black wool, a hide jerkin over black mail, the great bearded heading axe; painted on
// the plate rig (tools/art/foes/_executioner.mjs)
KINDS.executioner = executioner();

// ---- the Banner Knight: a herald's wine tabard, a circlet helm, the standard taller than he is; rallies the line and
// jabs with the spike; painted on the plate rig (tools/art/foes/_bannerknight.mjs)
KINDS.bannerknight = bannerknight();

// ---- Bell Warden: armour cast in bell-bronze, a bell for a helm, a small bell on a long haft that he brings down on the
// floor so the toll goes out along the ground; painted on the plate rig (tools/art/foes/_bellwarden.mjs)
KINDS.bellwarden = bellwarden();

// ---- the Squire: a nasal helm over a mail coif, a moss tabard over mail, a short sword and a buckler; darts in, stabs,
// hops out; painted on the plate rig (tools/art/foes/_squire.mjs)
KINDS.squire = squire();

// ---- Hammer Knight: the siege-breaker in black steel, a horned great helm, a war hammer as long as a man; painted on
// the plate rig (tools/art/foes/_hammerknight.mjs)
KINDS.hammerknight = hammerknight();

// ---- Javelineer: a crested cap, moss livery, a quiver of javelins on his back; throws them in long arcs, prods if close
const quiver = (F, c) => F.part((L) => { const a = c.T(c.g.at(c.B.T * 0.85, -4)), u = dir(-160); for (let i = 0; i < 3; i++) { const q = add(a, [i * 1.6 - 1.6, 0]); haft(L, q, u, 2, 12, 1.4, WD, { i: 4 }); const t = add(q, u, -3); L.rect(R(t[0]), R(t[1]) - 2, 2, 3, S[4]); } ribbon(L, [add(a, u, 1), add(a, u, 10)], [4.4, 4], (s) => LE[s > 0 ? 4 : 2], { flat: true }); });
def('javelineer', { M: S, L: FG.moss, tabard: 'full', helm: HELM.crest(S, FG.plume), pauldron: 'round', wN: 'javelin', back: quiver }, (lk) => {
  const base = { ...STAND, an: [16, 40], w: 150 };
  const wk = walk({ ...base, lean: 6 }, { n: 8, stride: 20, lift: 4, bob: 1, dur: 6, fx: (ph) => ({ an: [16 - cyc(ph) * 12, 40], w: 150 - cyc(ph) * 8, af: [-6 + cyc(ph) * 12, 28], sway: syc(ph) * 2 }) });
  const thr = { loop: false, frames: [
    f(6, { ...base, an: [120, 60], w: 100, af: [40, 30], lean: 0 }),
    f(14, { ...base, hip: [-3, 27], lean: -10, curl: -6, an: [-120, 130], w: 104, af: [80, 10], fn: [7, 0, 0], ff: [-8, 0, 16], ht: -10, sway: 2 }),
    f(3, { ...base, hip: [2, 27], lean: 12, curl: 4, an: [160, -40], w: 112, af: [-20, 20], fn: [9, 0, 0], ff: [-5, 0, 24], sway: -2 }, { sm: 4 }),
    f(4, { ...base, hip: [3, 26], lean: 18, an: [120, -10], wn: null, hn: 'open', af: [-40, 30], fn: [9, 0, 0], ff: [-5, 0, 26], sway: -3 }, { ev: 'throw', pt: 'hand' }),
    f(12, { ...base, hip: [2, 27], lean: 10, an: [60, 20], wn: null, hn: 'open', fn: [8, 0, 0], ff: [-5, 0, 0], sway: -1 }),
    f(8, { ...base, an: [-30, 60], w: 210, lean: 4 }), f(6, base),
  ] };
  const poke = { loop: false, frames: [f(6, { ...base, an: [10, 90], w: 96, hip: [-2, 27] }), f(3, { ...base, an: [80, 4], w: 90, hip: [3, 26], lean: 12, fn: [9, 0, 0], ff: [-5, 0, 20] }, { hit: true, adv: 3, sm: 3 }), f(10, { ...base, an: [84, 4], w: 92, hip: [3, 26], lean: 12, fn: [9, 0, 0], ff: [-5, 0, 20] }, { hit: true }), f(8, base)] };
  return { idle: idleOf(base), walk: wk, throw: thr, poke, hurt: hurt(base), death: collapse(base, { heap: { w: 96 } }) };
});

// ------------------------------------------------------------------------------------------------ missiles
// drawn afresh at every angle, never turned as a bitmap
const axeSpin = angles(8, (L, c, u) => { const n = perp(u), h = add(c, u, -6); haft(L, h, u, 0, 12, 2, WD, { i: 4 }); axeHead(L, add(h, u, 11), u, n, { size: 1.05 }); }, 36);
const bolt = angles(16, (L, c, u) => { const n = perp(u), a = add(c, u, -6), b = add(c, u, 6); ribbon(L, [a, b], [1.4, 1.4], () => WD[4], { flat: true }); L.line(b[0], b[1], b[0] + u[0] * 2, b[1] + u[1] * 2, S[5]); for (const s of [-1, 1]) L.line(a[0] + n[0] * s, a[1] + n[1] * s, a[0] + n[0] * s * 0.4 + u[0] * 2, a[1] + n[1] * s * 0.4 + u[1] * 2, FG.linen[3]); }, 24);
const jav = angles(16, (L, c, u) => { const n = perp(u), h = add(c, u, -4); haft(L, h, u, 8, 9, 1.6, WD, { i: 4 }); const t = add(h, u, 9); L.poly([add(t, n, 1.6), add(t, u, 6), add(t, n, -1.6), add(t, u, -1)], (x, y) => S[(x + y) % 3 ? 5 : 3]); }, 40);
// the shock along the floor: a ridge of broken flags thrown up and falling back
const quake = frames(6, (L, c, i) => { const h = [3, 7, 10, 8, 5, 2][i]; for (let x = -7; x <= 7; x++) { const y = Math.round(h * (1 - (x / 8) ** 2)); if (y <= 0) continue; for (let j = 0; j < y; j++) L.px(c[0] + x, c[1] - j, j > y - 2 ? ENV.stone[6] : j > y - 4 ? ENV.stone[5] : ENV.stone[3]); } for (let j = 0; j < 3; j++) { const q = [c[0] + [-5, 2, 6][j], c[1] - h - 2 - ((i * 3 + j * 5) % 5)]; if (i > 0 && i < 5) L.rect(q[0], q[1], 2, 2, ENV.stone[6]); } }, 32, { oy: 28 });
// the toll: rings of bronze sound going out, broken where they fade
const toll = frames(5, (L, c, i) => { const r = 6 + i * 7; for (let a = 0; a < 360; a += 2) { const rr = (a * Math.PI) / 180, x = c[0] + Math.cos(rr) * r, y = c[1] + Math.sin(rr) * r * 0.62; if (y > c[1] + 2) continue; if (i > 2 && hash(a >> 3, i) < (i - 2) * 0.3) continue; L.rect(R(x), R(y), 2, 1, i < 2 ? ENV.bronze[6] : ENV.bronze[5]); } }, 80, { oy: 60, outline: true });

export function bake() {
  const r = bakeFamily('kn', KINDS, new Atlas(2048), { shots: { axe: axeSpin, bolt, jav, quake, toll } });
  r.meta.kinds.shieldknight._polish = { lift: 0, glint: false, spread: false };   // his clusters are placed by hand: only the speck clean-up
  return r;
}
if (process.argv[1] && process.argv[1].endsWith('knights.mjs')) {
  const { preview, atlas } = bake(), out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_garrison/', only = process.argv[2];
  if (process.argv[3] === 'z') zoom(preview, JSON.parse(process.argv[4]), `${out}zoom.png`, +(process.argv[5] || 5)); else contact(preview.filter((p) => !only || only === 'all' || p.kind === only || p.kind.startsWith('~')), `${out}sheet_knights${only ? '_' + only : ''}.png`, { scale: +(process.argv[3] || 3) });
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
}
