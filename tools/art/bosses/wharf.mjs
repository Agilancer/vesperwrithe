import {bench} from './_relics.mjs';
import {HERO} from '../palette.mjs';
// The Slough Hermit, boss of the Drowned Wharf (src/bosses/wharf.js): a hermit crab grown in the silt under the
// sluice to the size of the barge whose sunk stern it wears for a shell. Crusted with barnacles, hung with weed,
// one great crushing claw and one lesser, legs like boathooks. The barge's stern is its own layer (hull_<anim>, drawn
// over the soft coiled body inside it): at half its life the hull splits off and the pale coil is bare. Also: the
// sluice wheel (painted at each of five turns of a paddle), the wharf's planking for its ledges, waves, planks.
import { C, clamp, lerp, Img, frame, finish, pillow, pillowPoly, pillowShapes, seg, rib, orb, glow, clusters,
  ikp, dir, add, sub, unit, perp, rot, keyed, Pack, layered, ZOMBIE, ENV, PAL } from './_phobos.mjs';

const SHELL = ENV.bronze.slice(0, 5), LEGS = ENV.bronze.slice(0, 4), TOP = ENV.bronze.slice(1, 7), PALE = ENV.bronze.slice(2, 7), SOFT = ZOMBIE.fleshC, WOOD = ENV.wood, BARN = ZOMBIE.bone, WEED = PAL.ARMS.jade, IRON = ENV.iron, WATER = ENV.pool, INK0 = C('#140d1f');
const W = 560, H = 300, OX = 220, OY = 288;

// ---------------------------------------------------------------- the body
// b: the hull's lift off the floor and sway [x, y], tilt (deg, + = front down), cN / cF: where the near (great) and far
// claws are, oN / oF: how open they are (0..1), legs: the walking phase, crack (0..1: the hull splitting off)
const BASE = { b: [0, -54], tilt: 0, cN: [130, -70], oN: 0.2, cF: [110, -110], oF: 0.1, legs: 0, crack: 0, eye: 0 };
const P = (o) => ({ ...BASE, ...o });
function skel(p) {
  const B = (q) => add(p.b, rot(q, p.tilt));
  const thorax = B([70, -40]), shN = B([96, -30]), shF = B([90, -52]), eyes = B([108, -72]);
  const armN = ikp(shN, p.cN, 52, 50, -1), armF = ikp(shF, p.cF, 40, 38, -1);
  const legRoots = [[30, -10], [52, -8], [74, -8]].map((q) => B(q));
  return { B, thorax, shN, shF, eyes, armN, armF, legRoots };
}
// a walking leg: up from the body to a high knee, down to a pointed foot
function legs(L, Q, s, p, far) {
  const b = far ? -0.22 : 0, ph = p.legs;
  s.legRoots.forEach((r, i) => {
    const t = ph * Math.PI * 2 + i * 2.1 + (far ? Math.PI : 0), fx = r[0] + (far ? -30 : -10) + i * 26 + Math.cos(t) * 14, lift = Math.max(0, Math.sin(t)) * 14 * (ph !== 0 ? 1 : 0);
    const ik = ikp(r, [fx, -lift], 58, 62, far ? 1 : 1), a = Q(r), k = Q(ik.mid), e = Q(ik.end);
    seg(L, a, k, 22, 16, LEGS, b); seg(L, k, e, 16, 5, LEGS, b - 0.05); orb(L, k[0], k[1], 9, 9, LEGS, b + 0.05);
    for (const q of [0.3, 0.6]) { const z = [lerp(k[0], e[0], q), lerp(k[1], e[1], q)]; L.rect(Math.round(z[0]) + 3, Math.round(z[1]), 3, 2, SHELL[1]); }
  });
}
// a claw: the arm in two segments, then the pincer laid along the forearm: a broad palm, a fixed finger and a moving one
function pincerAxis(ik,k) {
  const raw=unit(ik.mid,ik.end), angle=Math.atan2(raw[1],raw[0]);
  const clearance=Math.asin(clamp((-ik.end[1]-18*k-2)/(70*k),-.95,.99));
  // Flex at the wrist when the walking arm points into the deck.
  const a=Math.min(angle,clearance);
  return [Math.cos(a),Math.sin(a)]
}
function claw(L, Q, sh, ik, open, k, far) {
  const b = far ? -0.22 : 0, a = Q(sh), m = Q(ik.mid), w = Q(ik.end), u = pincerAxis(ik,k), n = perp(u);
  seg(L, a, m, 26 * k, 22 * k, SHELL, b); seg(L, m, w, 22 * k, 22 * k, SHELL, b - 0.04);   // a thick arm, never a stalk
  const at = (x, y) => [w[0] + u[0] * x * k + n[0] * y * k, w[1] + u[1] * x * k + n[1] * y * k];
  pillowShapes(L, [[...at(18, 0), 24 * k, 17 * k]], SHELL, { r: 8, bias: b + 0.06, tex: clusters(9, 0.05, 3) });
  // the fixed finger (below), and the moving finger (above) opened by `open`
  pillowPoly(L, [at(32, 4), at(66, 12), at(70, 18), at(40, 16)], PALE, { r: 4, bias: b });
  for(const x of [41,51,60]) {
    const y=4+(x-32)*.23;
    pillowPoly(L,[at(x-4,y+3),at(x+1,y-4),at(x+4,y+4)],TOP,{r:2,bias:b});
  }
  const o = open * 40, f = (x, y) => { const v = rot([x, y], -o); return at(30 + v[0], -4 + v[1]); };
  pillowPoly(L, [f(0, 0), f(36, -8), f(42, -2), f(10, 8)], PALE, { r: 4, bias: b + 0.08 });
  for(const x of [13,22,31]){
    const y=9-x*.25;
    pillowPoly(L,[f(x-4,y-3),f(x,y+4),f(x+4,y-4)],TOP,{r:2,bias:b+.05})
  }
  for (let i = 0; i < 3; i++) { const q = at(4 + i * 10, -14); L.rect(Math.round(q[0]), Math.round(q[1]), 3, 3, BARN[1 + (i & 1)]); }
}
function front(L, Q, s, p) {
  // the soft coil inside the hull (bare once it splits), then the armoured fore-body coming out of it
  const c = Q(s.B([-70, -90]));
  pillowShapes(L, [[c[0], c[1], 74, 62], [c[0] + 70, c[1] + 30, 40, 34]], SOFT, { r: 26, bias: -0.04, tex: (x, y) => Math.sin(Math.hypot(x - c[0], y - c[1]) * 0.3) * 0.08 });
  const t = Q(s.thorax);
  pillowShapes(L, [[t[0], t[1], 52, 38], [t[0] + 30, t[1] - 8, 30, 26]], TOP, { r: 12, bias: 0.04, tex: clusters(10, 0.05, 7) });
  for (let i = 0; i < 5; i++) { const q = [t[0] - 30 + i * 13, t[1] - 22 + Math.abs(i - 2) * 3]; L.rect(Math.round(q[0]), Math.round(q[1]), 4, 3, BARN[2]); }
  // eye stalks and eyes, feelers, the working mouth
  const e = Q(s.eyes);
  for (const [dx, h] of [[0, 32], [12, 28]]) { rib(L, [[e[0] + dx, e[1]], [e[0] + dx + 4, e[1] - h]], [6, 5], SHELL, 0.05); pillowShapes(L, [[e[0] + dx + 4, e[1] - h - 2, 5, 5]], IRON, { r: 3, bias: 0.25 }); const k=bench(L,[e[0]+dx+4,e[1]-h-2]);
    k.fill(HERO.coat[4],-4,-1,-1,-4,3,-3,4,0,2,3,-3,2);
    k.line(HERO.coat[5],-2,-2,2,-2,3,0);
    k.line(INK0,1,-1,1,2);
    k.dot(HERO.shirt[3],0,-2);
    k.line(TOP[3],-3,5,-5,12,-6,h-4); }
  rib(L, [[e[0] + 14, e[1] + 4], [e[0] + 60, e[1] - 30], [e[0] + 110, e[1] - 40]], [3, 2, 1], SHELL, 0.1);
  for (let i = 0; i < 3; i++) rib(L, [[t[0] + 46, t[1] + 6 + i * 6], [t[0] + 58, t[1] + 10 + i * 7]], [4, 2], SOFT, 0.05);
}
function body(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q);
  F.part((L) => legs(L, Q, s, p, true), {});
  F.part((L) => claw(L, Q, s.shF, s.armF, p.oF, 1.05, true), {});
  F.part((L) => front(L, Q, s, p), { sep: INK0 });
  F.part((L) => legs(L, Q, s, p, false), { sep: INK0 });
  F.part((L) => claw(L, Q, s.shN, s.armN, p.oN, 1.55, false), { sep: INK0 });
  finish(F);
  const u = pincerAxis(s.armN,1.55), tip = add(s.armN.end, u, 90);
  // The outward flex changes the picture. Keep the thrust's original reach.
  const thrust=add(s.armN.end,unit(s.armN.mid,s.armN.end),90);
  return { F, claw: tip, thrust, clawF: add(s.armF.end, pincerAxis(s.armF,1.05), 40), eyes: s.eyes, coil: s.B([-70, -90]) };
}
// the barge's stern: a hull of strakes curving up to the transom, a broken edge in front, iron bands, barnacles
// along the waterline and weed hanging off it; crack splits it into pieces sliding apart
function hull(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q), k = p.crack;
  F.part((L) => {
    if (k >= 1) return;
    // the outline, stern (left) to the broken front: the sheer rising to the stern, the counter, the bilge, the keel
    const OUT = [[-176, -206], [-180, -150], [-172, -96], [-152, -56], [-118, -26], [-70, -8], [-10, -2], [36, -4], [44, -30], [34, -52], [46, -80], [30, -104], [40, -132], [28, -156], [-40, -170], [-110, -186]];
    const BOT = [[-180, -150], [-172, -96], [-152, -56], [-118, -26], [-70, -8], [-10, -2], [50, -2]];
    const parts = k > 0 ? [[-200, -70, -1], [-70, 60, 1]] : [[-200, 60, 0]];
    for (const [x0, x1, j] of parts) {
      const off = [j * k * 34, k * k * 60], sh = (q) => { const r = Q(s.B(q)); return [r[0] + off[0], r[1] + off[1]]; };
      const tmp = new Img(L.w, L.h); tmp.poly(OUT.map(sh), 0xffffffff);
      const lo = sh([x0, 0])[0], hi = sh([x1, 0])[0], inside = (x, y) => tmp.a(x, y) && x >= Math.min(lo, hi) && x < Math.max(lo, hi);
      const pts = OUT.map(sh), bx = [Math.min(...pts.map((q) => q[0])) - 2, Math.min(...pts.map((q) => q[1])) - 2, Math.max(...pts.map((q) => q[0])) + 2, Math.max(...pts.map((q) => q[1])) + 2];
      pillow(L, bx, inside, WOOD, { r: 18, bias: -0.06, tex: clusters(6, 0.04, 2) });
      // the strakes: seams following the curve of the bottom, each a plank's width further up
      for (let n = 1; n < 12; n++) for (let i = 0; i + 1 < BOT.length; i++) {
        const a0 = sh([BOT[i][0], BOT[i][1] - n * 15]), a1 = sh([BOT[i + 1][0], BOT[i + 1][1] - n * 15]), st = Math.ceil(Math.hypot(a1[0] - a0[0], a1[1] - a0[1]));
        for (let t = 0; t <= st; t++) { const x = Math.round(lerp(a0[0], a1[0], t / st)), y = Math.round(lerp(a0[1], a1[1], t / st)); if (inside(x, y) && inside(x, y - 2) && inside(x, y + 2)) L.px(x, y, WOOD[1]); }
      }
      // The port lights are hinged to individual planks when the hull splits.
      for(let i=0;i<4;i++){
       const x=-138+i*44;if(x<x0||x>=x1)continue;
       const {line,fill}=bench(L,sh([x,-144+i*10]),p.tilt*Math.PI/180);
       const r=[9,11,13,11][i],g=HERO.gold,b=HERO.leather;
       fill(b[1],-r,-4,-5,-r,5,-r,r,-4,r,5,4,r,-4,r,-r,4);
       fill(b[0],-r+3,-2,-4,-r+3,3,-r+3,r-3,-3,r-3,4,3,r-3,-3,r-3,-r+3,3);
       line(g[1],-r,2,-r,-5,-5,-r,5,-r,r,-4);
       line(g[2],-r,-3,-r,-5,-4,-r+1,2,-r+1);
       line(b[3],r,-4,r,4,4,r,-4,r);
       line(g[1],-4,r-4,3,r-5,r-3,1);
       line(g[2],1,r-5,4,r-6);
       if(i===1||i===2)line(g[3],i-4,3,i-2,1,i+1,1)
      }
      // the wale along the sheer, barnacles along the bottom, weed off it
      const sheer = [[28, -154], [-40, -168], [-110, -184], [-176, -204]].map(sh).filter((q) => inside(Math.round(q[0]), Math.round(q[1]) + 4) || true);
      rib(L, sheer.filter((q, i) => { const xx = [28, -40, -110, -176][i]; return xx >= x0 && xx <= x1 + 40; }), [9, 9, 9, 9], WOOD, 0.1);
      const bs = []; for (let i = 0; i + 1 < BOT.length; i++) for (let t = 0; t < 1; t += 0.34) { const q = [lerp(BOT[i][0], BOT[i + 1][0], t), lerp(BOT[i][1], BOT[i + 1][1], t) - 6]; if (q[0] < x0 || q[0] > x1) continue; const z = sh(q); bs.push([z[0], z[1], 4 + ((i + t * 3) % 2), 3]); }
      for (const [x, y] of bs) if (inside(Math.round(x), Math.round(y) - 10)) L.rect(Math.round(x), Math.round(y) - 10, 2, 2, IRON[1]);
      for (let i = 1; i < BOT.length - 1; i++) { if (BOT[i][0] < x0 || BOT[i][0] > x1) continue; const q = sh([BOT[i][0], BOT[i][1] - 4]); rib(L, [q, [q[0] - 2, q[1] + 12 + (i * 5) % 9]], [5, 2], WEED, -0.05); }
    }
    if (k === 0) { // the rudder hanging off the stern on its pintles
      const r0 = Q(s.B([-184, -150])), r1 = Q(s.B([-192, -70])); pillowPoly(L, [r0, [r0[0] - 18, r0[1] + 16], [r1[0] - 12, r1[1]], [r1[0] + 6, r1[1] + 4]], WOOD, { r: 5, bias: -0.16 });
      for (const y of [-140, -100]) { const q = Q(s.B([-182, y])); L.rect(Math.round(q[0]) - 6, Math.round(q[1]), 10, 3, IRON[2]); }
    }
  });
  finish(F);
  return F;
}

// ---------------------------------------------------------------- poses
const IDLE = [0, 1, 2, 3].map((k) => { const t = (k / 4) * Math.PI * 2; return P({ b: [0, -54], cN: [130, -70 + Math.sin(t) * 3], oN: 0.2 + Math.max(0, Math.sin(t)) * 0.2, cF: [110, -110 + Math.cos(t) * 3], eye: 0 }); });
const WALK = Array.from({ length: 6 }, (_, i) => P({ b: [0, -54], legs: i / 6, cN: [128, -72], cF: [108, -108] }));
// the thrust: the great claw drawn back and opened (the tell), then flung out low along the planking and snapped shut
const THRUST = keyed([
  [6, IDLE[0], 'io'],
  [14, P({ b: [-6, -50], tilt: -3, cN: [70, -96], oN: 1, cF: [100, -120] }), 'out'],
  [10, P({ b: [-8, -50], tilt: -4, cN: [64, -100], oN: 1, cF: [98, -124] }), 'io'],
  [4, P({ b: [10, -56], tilt: 5, cN: [196, -52], oN: 0.9, cF: [120, -100] }), 'in'],
  [10, P({ b: [10, -56], tilt: 5, cN: [204, -50], oN: 0, cF: [120, -100] }), 'out'],
  [12, IDLE[0], 'io'],
]);
// the slam: both claws up high (the tell), then down on the planking with all its weight
const SLAM = keyed([
  [6, IDLE[0], 'io'],
  [12, P({ b: [-4, -66], tilt: -8, cN: [110, -150], oN: 0.6, cF: [90, -165], oF: 0.6 }), 'out'],
  [12, P({ b: [-6, -70], tilt: -10, cN: [104, -160], oN: 0.7, cF: [84, -174], oF: 0.7 }), 'io'],
  [4, P({ b: [8, -44], tilt: 8, cN: [170, -33], oN: 0.1, cF: [150, -24], oF: 0.1 }), 'in'],
  [14, P({ b: [8, -42], tilt: 9, cN: [172, -31], oN: 0, cF: [152, -22], oF: 0 }), 'io'],
  [12, IDLE[0], 'io'],
]);
// the grab: the great claw reaches up and over at what is above it, opens (the tell), and snaps shut
const GRAB = keyed([
  [6, IDLE[0], 'io'],
  [12, P({ b: [0, -62], tilt: -6, cN: [140, -158], oN: 1, cF: [110, -120] }), 'out'],
  [10, P({ b: [0, -64], tilt: -7, cN: [146, -165], oN: 1, cF: [110, -124] }), 'io'],
  [4, P({ b: [4, -64], tilt: -8, cN: [160, -174], oN: 0, cF: [112, -124] }), 'in'],
  [10, P({ b: [4, -64], tilt: -8, cN: [160, -174], oN: 0, cF: [112, -124] }), 'io'],
  [12, IDLE[0], 'io'],
]);
// the hull splits: it heaves, the planks spring apart and fall
const BREAK = [0, 0.15, 0.4, 0.7, 1].map((c, i) => P({ b: [0, -54 - (i & 1) * 6], tilt: i & 1 ? -8 : 6, cN: [110 + (i & 1) * 20, -140 + (i & 1) * 40], oN: 1, cF: [100, -160], oF: 1, crack: c }));
const DEATH = [
  P({ b: [-4, -60], tilt: -10, cN: [110, -150], oN: 1, cF: [90, -170], oF: 1 }),
  P({ b: [0, -40], tilt: 4, cN: [150, -40], oN: 0.6, cF: [120, -60], oF: 0.5 }),
  P({ b: [0, -22], tilt: 6, cN: [170, -14], oN: 0.4, cF: [140, -16], oF: 0.4 }),
  P({ b: [0, -10], tilt: 8, cN: [180, -6], oN: 0.3, cF: [150, -6], oF: 0.3 }),
];

// ---------------------------------------------------------------- the wharf round it
function props(pk) {
  // the sluice wheel: a rim, eight paddles, the hub; painted at five steps of the turn between two paddles
  for (let f = 0; f < 5; f++) {
    const img = new Img(176, 176), c = [88, 88], a0 = f * 9;
    for (let i = 0; i < 8; i++) { const a = a0 + i * 45, u = dir(a), n = perp(u); const p0 = add(c, u, 22), p1 = add(c, u, 84); rib(img, [p0, p1], [6, 6], WOOD, -0.1, { flat: true }); pillowPoly(img, [add(add(c, u, 60), n, -8), add(add(c, u, 86), n, -8), add(add(c, u, 86), n, 8), add(add(c, u, 60), n, 8)], WOOD, { r: 3, bias: -0.05 }); }
    img.ellipse(c[0], c[1], 64, 64, 0); for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; img.rect(Math.round(c[0] + Math.cos(a) * 62), Math.round(c[1] + Math.sin(a) * 62), 3, 3, WOOD[1]); }
    pillowShapes(img, [[c[0], c[1], 18, 18]], IRON, { r: 6 }); img.outline(INK0); pk.put('wheel' + f, img, 88, 88, 'wheel');
  }
  // the wharf's planking on its posts (a ledge), and a mooring post
  { const img = new Img(68, 26); rib(img, [[1, 4], [66, 4]], [8, 8], WOOD, 0.05, { flat: true }); for (let x = 12; x < 66; x += 16) img.rect(x, 1, 1, 7, WOOD[1]); for (const x of [8, 56]) rib(img, [[x, 8], [x, 25]], [7, 7], WOOD, -0.15, { flat: true }); img.outline(INK0); pk.put('planks', img, 0, 1, 'set'); }
  // a wave running along the planking (4 frames), spray, a falling plank of the hull (3 turns)
  for (let k = 0; k < 4; k++) { const img = new Img(48, 40), h = 14 + k * 5; pillowPoly(img, [[2, 39], [12, 39 - h * 0.6], [24, 39 - h], [34, 39 - h * 0.7], [46, 39]], WATER.slice(2, 8), { r: 6, bias: 0.05 }); for (let j = 0; j < 4; j++) img.rect(18 + j * 4, 39 - h - 3 + (j & 1) * 2, 3, 2, WATER[7]); pk.put('wave' + k, img, 24, 39, 'fx'); }
  for (let k = 0; k < 3; k++) { const img = new Img(40, 16), a = k * 60; const u = dir(90 + a), q0 = [20 - u[0] * 16, 8 - u[1] * 6], q1 = [20 + u[0] * 16, 8 + u[1] * 6]; rib(img, [q0, q1], [7, 7], WOOD, 0, { flat: true }); img.outline(INK0); pk.put('plank' + k, img, 20, 8, 'fx'); }
  for (let k = 0; k < 3; k++) { const img = new Img(40, 30); for (let j = 0; j < 5; j++) img.ellipse(20 + (j - 2) * (5 + k * 2), 26 - Math.abs(j - 2) * 3 - k * 3, 3 + k, 3 + k, WATER[clamp(7 - k - (j & 1), 3, 7)]); pk.put('spray' + k, img, 20, 28, 'fx'); }
  // the hull's wreck where it fell
  { const img = new Img(200, 40); pillowPoly(img, [[2, 39], [10, 14], [60, 6], [120, 12], [150, 30], [198, 36], [198, 39]], WOOD, { r: 8, bias: -0.1, tex: (x, y) => (y % 9 < 1 ? -0.2 : 0) }); const bs = []; for (let x = 20; x < 180; x += 17) bs.push([x, 34, 4, 3]); pillowShapes(img, bs, BARN, { r: 2 }); img.outline(INK0); pk.put('wreck', img, 100, 39, 'fx'); }
}

export function pack() {
  const pk = new Pack('wharf'), keys = ['claw', 'thrust', 'clawF', 'eyes', 'coil'], bm = new Map(), hm = new Map();
  const bodyM = (p) => { const k = JSON.stringify(p); if (!bm.has(k)) bm.set(k, body(p)); return bm.get(k); };
  const hullM = (p) => { const k = JSON.stringify([p.b, p.tilt, p.crack]); if (!hm.has(k)) hm.set(k, hull(p)); return hm.get(k); };
  const put = (name, poses, durs, loop = false) => layered(pk, name, poses, durs, loop, { body: bodyM, layers: [{ pre: 'hull', fn: hullM }], keys });
  put('idle', IDLE.slice(0, 3), [14, 12, 14], true);
  put('walk', WALK.filter((_, i) => i % 3 !== 2), 7, true);
  put('thrust', [0, 8, 20, 30, 34, 44, 54].map((t) => THRUST.at(t)), [6, 10, 12, 10, 3, 10, 12]);
  put('slam', [0, 8, 18, 30, 34, 44, 54].map((t) => SLAM.at(t)), [6, 8, 12, 12, 3, 12, 12]);
  put('grab', [0, 8, 18, 28, 32, 40, 50].map((t) => GRAB.at(t)), [6, 8, 12, 10, 3, 10, 12]);
  put('break', BREAK, [10, 10, 10, 12, 24]);
  put('death', DEATH, [10, 14, 14, 60]);
  props(pk);
  return pk;
}
export const bake = () => pack().bake();
