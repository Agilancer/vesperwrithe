import { forest } from './_woodland.mjs';
import {raven,cloud,siren,shriek} from './_nightwings.mjs';
// The Wing: everything that flies or perches on the castle's heights. Bats in four bodies (the dusk bat that roosts in
// the vault, the belfry flitter, the brood mother, the vampire bat, the screech bat, the ember bat and the bat cloud),
// the stone things (gargoyle, rainspout grotesque, chapel cherub), the harpy and the carrion crow.
// Atlas foe_bats; behaviour in src/foes/bats.js.
import { C, clamp, lerp, Atlas, hash, bayer, Frame, ribbon, INK, add, sub, mid, unit, perp, dv, along, vlen, lum, tone, ball, tube, seg, plate, sheetShade, stamp, dot, line, erase, smear, tween, cycle, bakeKinds, bakeShot, kindSheet, familySheet, zoom, leg2, blend } from './_wild.mjs';
import { FOES_BEASTS as P, ENV, GORE } from '../palette.mjs';

const W = C('#ffffff'), VOID = C('#0e0814'), FANG = P.tusk[3];

// ------------------------------------------------------------------------------------------------ the bat body
// Seen from the front, head turned toward where it flies (x+). Both wings spread from the shoulders; the right one
// (toward the light) a step lighter. Pose: wing (humerus angle from straight down, 90 = level out), elb (forearm bend),
// fold (0 spread .. 1 folded), tilt (lean of the body toward x+), y (bob), mouth (0 shut .. 1 wide), legs (0 dangle,
// 1 tucked), eye (0 shut .. 1 lit), ears (flare in degrees), cup (trailing edge belly: the down-stroke catching air)
function batWing(L, k, c, s, p, R, vein, bias) {
  const X = (q) => [c[0] + (q[0] - c[0]) * s, q[1]], d = (a) => { const v = dv(a); return [v[0], v[1]]; };
  const S = [c[0] + k.rx * 0.6, c[1] - k.ry * 0.35], a1 = p.wing, a2 = p.wing + p.elb, E = add(S, d(a1), k.hum), Wr = add(E, d(a2), k.fore);
  const sp = 1 - p.fold * 0.85, tips = k.fing.map((l, i) => add(Wr, d(a2 - (18 + i * k.fan) * sp - p.fold * 10), l * (1 - p.fold * 0.45)));
  const B = [c[0] + k.rx * 0.7, c[1] + k.ry * 0.55 + p.cup * 0.4], pts = [S, E, Wr];
  let prev = Wr;
  tips.forEach((t, i) => { if (i) { const m0 = mid(prev, t), pull = unit(m0, Wr); pts.push(add(m0, pull, (k.scallop + p.cup * 0.4) * (1 - p.fold * 0.6))); } pts.push(t); prev = t; });
  { const m0 = mid(prev, B), pull = unit(m0, E); pts.push(add(m0, pull, (k.scallop + 1 + p.cup) * (1 - p.fold * 0.5))); }
  pts.push(B);
  const P2 = pts.map(X), Wx = X(Wr), Ex = X(E), Sx = X(S);
  // the membrane: lit along the arm, a darker panel between each pair of fingers, the trailing edge one step down
  const fingers = tips.map(X);
  L.poly(P2, (x, y) => {
    const q = [x + 0.5, y + 0.5], dA = distSeg(q, Sx, Ex) < 2.2 || distSeg(q, Ex, Wx) < 2.2;
    let pan = 0; for (let i = 0; i < fingers.length; i++) { const side = cross(sub(fingers[i], Wx), sub(q, Wx)) * s; if (side < 0) pan = i + 1; }
    const v = 0.5 + bias + (k.memBias || 0) - (pan & 1 ? 0.16 : 0) - (dA ? -0.18 : 0) - Math.min(0.2, distSeg(q, Ex, Wx) * 0.012);
    if (k.ragged && !dA && pan > 0 && hash(x >> 1, y >> 1, 5) > 0.8 && distSeg(q, Ex, Wx) > 4) return 0;   // moth-eaten: holes in clusters
    return tone(R, v);
  });
  // bones: humerus and forearm in fur, fingers as thin lit lines
  tube(L, [Sx, Ex, Wx], [k.armW + 0.8, k.armW, k.armW - 0.4], vein, { bias: bias * 0.5 });
  for (const t of fingers) line(L, Wx, t, k.veins ? k.veins[bias > 0 ? 2 : 1] : tone(vein, 0.62 + bias));
  // the thumb claw
  const tv = d(a2 + 40); line(L, Wx, [Wx[0] + tv[0] * 2.6 * s, Wx[1] + tv[1] * 2.6], P.claw[3]);
  return { S: Sx, E: Ex, W: Wx, tips: fingers };
}
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
function distSeg(q, a, b) { const ab = sub(b, a), t = clamp(((q[0] - a[0]) * ab[0] + (q[1] - a[1]) * ab[1]) / ((ab[0] * ab[0] + ab[1] * ab[1]) || 1)); return vlen(sub(q, add(a, ab, t))); }

function batHead(L, k, h, p, R) {
  const r = k.head, ea = k.ear, fl = p.ears || 0;
  // ears: tall, set wide, the inner skin showing on the lit one
  for (const s of [-1, 1]) {
    const base = [h[0] + s * r * 0.55 + 0.5, h[1] - r * 0.45], tip = add(base, dv(180 - s * (ea[2] + fl)), ea[0]), wv = perp(unit(base, tip));
    const pts = [add(base, wv, ea[1]), tip, add(base, wv, -ea[1])];
    plate(L, pts, R, { bias: s > 0 ? 0.08 : -0.12 });
    if (k.inner) plate(L, [add(base, wv, ea[1] * 0.4), add(base, unit(base, tip), ea[0] * 0.72), add(base, wv, -ea[1] * 0.4)], k.inner, { bias: s > 0 ? -0.05 : -0.25 });
  }
  ball(L, h, r, r * 0.92, R, { bias: 0.02, pat: (x, y, u, v) => (v < -0.5 && u > -0.2 ? 1 : 0) });
  // the face: muzzle, eyes, mouth
  const mz = [h[0] + r * 0.25, h[1] + r * 0.35];
  if (k.leafNose) { plate(L, [[mz[0] - 1.4, mz[1] + 0.5], [mz[0], mz[1] - 3.4], [mz[0] + 1.6, mz[1] + 0.5]], k.inner || P.pink, { bias: 0.05 }); }
  ball(L, mz, r * 0.5, r * 0.38, k.snout || P.batSkin, { bias: 0.08 });
  const ey = h[1] - r * 0.05, ex = [h[0] - r * 0.32, h[0] + r * 0.52], E = p.eye ?? 1;
  for (const x of ex) { if (E > 0.5) { L.rect(Math.round(x) - (k.eyeW || 1) + 1, Math.round(ey), k.eyeW || 1, 1, k.eye[1]); L.px(Math.round(x), Math.round(ey), k.eye[2]); if (k.eyeTall) L.px(Math.round(x), Math.round(ey) + 1, k.eye[0]); } else L.rect(Math.round(x) - 1, Math.round(ey), 2, 1, R[0]); }
  if (p.mouth > 0.2) {
    const mw = Math.round(1 + p.mouth * (k.gape || 2)), mh = Math.round(1 + p.mouth * (k.gape || 2) * 0.8), mx = Math.round(mz[0]) - (mw >> 1), my = Math.round(mz[1] + r * 0.2);
    L.rect(mx, my, mw + 1, mh, VOID); L.rect(mx, my, mw + 1, 1, P.vamp[2]);
    L.px(mx, my + 1, FANG); L.px(mx + mw, my + 1, FANG); if (k.fangs) { L.px(mx, my + 2, FANG); L.px(mx + mw, my + 2, FANG); }
  } else if (k.fangs) { const mx = Math.round(mz[0]), my = Math.round(mz[1] + r * 0.32); L.px(mx - 1, my, FANG); L.px(mx + 1, my, FANG); L.px(mx - 1, my + 1, FANG); L.px(mx + 1, my + 1, FANG); }
}

// a whole bat in flight
function drawBat(F, p, k) {
  const c = [p.x || 0, -k.cy + (p.y || 0)], R = k.fur, M = k.mem;
  // far wing first (left, a step darker), then the near one, then the body over both roots
  F.part((L, T) => batWing(L, k, T(c), -1, p, M, k.bone || P.batFur, -0.1));
  F.part((L, T) => batWing(L, k, T(c), 1, p, M, k.bone || P.batFur, 0.06), { sep: M[0] });
  F.part((L, T) => {
    const cc = T(c);
    // legs: little hooked feet under the belly, tucked or dangling
    for (const s of [-1, 1]) { const hip = [cc[0] + s * k.rx * 0.45, cc[1] + k.ry * 0.6], ft = add(hip, dv(s * (10 + p.legs * 50)), k.leg * (1 - p.legs * 0.5)); seg(L, hip, ft, 1.8, 1.4, k.skin || P.batSkin, { bias: -0.1 }); L.px(Math.round(ft[0]) + s, Math.round(ft[1]), P.claw[2]); }
    if (k.tail) { const t0 = [cc[0], cc[1] + k.ry * 0.7]; seg(L, t0, add(t0, dv(-8), k.tail), 1.6, 1, k.skin || P.batSkin); }
    // the body: furred, a lit ruff over the shoulders, the belly a step lighter
    ball(L, cc, k.rx, k.ry, R, { rim: 0.12, pat: (x, y, u, v, kk) => (v < -0.35 && Math.abs(u) < 0.8 && (((x >> 1) + (y >> 1)) & 1) ? 1 : v > 0.1 && Math.abs(u) < 0.45 ? 1 : 0) });
    if (k.sac) { const sc = [cc[0] + 0.5, cc[1] + k.ry * 0.9 + 2], g = p.glow ?? 0.5; ball(L, sc, k.sac + g, k.sac + g * 0.8, P.ember, { bias: 0.15 + g * 0.25 }); }
    if (k.pups) for (const [px, py] of k.pups) { const q = [cc[0] + px, cc[1] + py]; for(const s of [-1,1])seg(L,add(q,[s,-1]),add(q,[3*s,-5]),2.6,1,P.batFur);
      ball(L, q, 3.2, 3.6, P.batFur, { bias: 0.22 }); L.px(Math.round(q[0]) + 1, Math.round(q[1]) - 1, k.eye[1]); }
  }, { sep: R[0] });
  F.part((L, T) => { const cc = T(c), h = [cc[0] + 1.5 + (p.tilt || 0) * 0.08, cc[1] - k.ry - k.head * 0.35]; (k.face ? k.face(L,h,p) : batHead(L,k,h,p,R)); if (k.mane) { for (let i = -3; i <= 3; i++) { const b = [cc[0] + i * 1.6, cc[1] - k.ry * 0.7]; seg(L, b, add(b, dv(i * 14), 3 + (i & 1)), 2.2, 1, R, { bias: 0.1 }); } } }, { sep: R[0], sepAll: true });
}

// hanging from the vault: feet up at y = -h, wrapped in its wings, head at the bottom upside down
function drawHang(F, p, k) {
  const top = -k.hh, R = k.fur, M = k.mem, cx = 0, cy = top + 3 + k.ry * 1.2 + (p.y || 0), open = p.open || 0;
  F.part((L, T) => { for (const s of [-1, 1]) { const f = T([cx + s * 1.5, top]), kn = T([cx + s * 2, top + 3]); line(L, f, kn, P.claw[2]); L.px(f[0] - s, f[1], P.claw[3]); } });
  F.part((L, T) => {
    const c = T([cx, cy]);
    ball(L, c, k.rx * 1.05, k.ry * 1.25, R, { rim: 0.1 });
    // the wings wrapped round: two leathery folds over the front, the finger ridges running down them
    for (const s of [-1, 1]) {
      const sh = [c[0] + s * k.rx * 0.9, c[1] - k.ry * 1.0], low = [c[0] + s * (k.rx * 0.5 + open * k.fore * 0.9), c[1] + k.ry * 1.25 + open * 2], out = [c[0] + s * (k.rx * 1.35 + open * k.fore * 1.2), c[1] - open * k.fore * 0.3];
      const pts = [sh, out, low, [c[0] + s * (0.5 - open * 0.5), c[1] + k.ry * 0.5]];
      sheetShade(L, s > 0 ? pts : pts, sh, low, M, { w: k.rx, bias: s > 0 ? 0.04 : -0.12 });
      line(L, sh, out, tone(k.bone || P.batFur, 0.6 + (s > 0 ? 0.05 : -0.1)));
      for (let i = 1; i <= 2; i++) line(L, out, mid(low, [c[0], c[1] + k.ry * 0.5], i * 0.3), tone(M, 0.62 + (s > 0 ? 0 : -0.15)));
    }
  }, { sep: R[0] });
  // the head hangs below, ears down, eyes shut or lit
  F.part((L, T) => {
    const h = T([cx + 0.5, cy + k.ry * 1.25 + k.head * 0.6]), r = k.head, ea = k.ear;
    for (const s of [-1, 1]) { const base = [h[0] + s * r * 0.55, h[1] + r * 0.4], tip = add(base, dv(s * (ea[2] + 6)), ea[0] * 0.9), wv = perp(unit(base, tip)); plate(L, [add(base, wv, ea[1]), tip, add(base, wv, -ea[1])], R, { bias: s > 0 ? 0.04 : -0.14 }); }
    ball(L, h, r, r * 0.92, R, { bias: -0.04 });
    const ey = h[1] + r * 0.1; for (const x of [h[0] - r * 0.4, h[0] + r * 0.4]) { if ((p.eye ?? 0) > 0.5) { L.px(Math.round(x), Math.round(ey), k.eye[2]); L.px(Math.round(x), Math.round(ey) - 1, k.eye[1]); } else L.rect(Math.round(x) - 1, Math.round(ey), 2, 1, R[0]); }
    const mz = [h[0], h[1] - r * 0.45]; ball(L, mz, r * 0.45, r * 0.34, P.batSkin, { bias: 0.04 });
  }, { sep: R[0], sepAll: true });
}
// on the floor, dead: wings flung out flat, the body on its back
function drawSplat(F, p, k) {
  const R = k.fur, M = k.mem, c = [0, -k.ry * 0.7];
  F.part((L, T) => {
    const cc = T(c);
    for (const s of [-1, 1]) { const S = [cc[0] + s * k.rx * 0.6, cc[1]], E = add(S, [s * k.hum * 0.95, -1.5 - (p.lift || 0)], 1), Wr = add(E, [s * k.fore * 0.9, 1 + (p.lift || 0)], 1), t1 = add(Wr, [s * k.fing[0] * 0.5, 2], 1), t2 = add(Wr, [s * k.fing[1] * 0.2, 3], 1);
      L.poly([S, E, Wr, t1, t2, [cc[0] + s * 2, cc[1] + 2]], (x, y) => tone(M, 0.4 + (s > 0 ? 0.06 : -0.08) - (((x >> 1) & 1) ? 0.12 : 0))); tube(L, [S, E, Wr], [k.armW, k.armW - 0.4, k.armW - 0.8], k.bone || P.batFur); line(L, Wr, t1, tone(M, 0.65)); }
    ball(L, cc, k.rx, k.ry * 0.7, R, { flat: 0.3 });
    const h = [cc[0] + k.rx + k.head * 0.4, cc[1] + 0.5]; ball(L, h, k.head * 0.9, k.head * 0.8, R); L.rect(Math.round(h[0]) - 1, Math.round(h[1]) - 1, 2, 1, VOID);
  });
}

// ------------------------------------------------------------------------------------------------ bat kinds
const EYE_EMBER = [P.ember[2], P.ember[3], P.ember[5]], EYE_RED = [P.vamp[3], GORE.blood[3], GORE.blood[4]], EYE_PALE = [P.bubble[2], P.bubble[3], P.bubble[5]];
const batKind = (o) => ({ fur: P.batFur, mem: P.batSkin, skin: P.batSkin, inner: P.pink, eye: EYE_EMBER, armW: 2.2, leg: 4, scallop: 2, fan: 30, ...o });
const flap = (k, n = 6, dur = 4, o = {}) => cycle(n, dur, (t) => { const a = Math.sin(t * Math.PI * 2 + 0.6); return { wing: 98 + a * (o.amp || 52), elb: 24 - a * 22 + (o.elb || 0), fold: clamp(0.1 + a * 0.24, 0, 0.5), cup: clamp(-a, 0, 1) * 3, y: -a * (o.bob ?? 2), legs: o.legs ?? 0.3, ...(o.p || {}) }; });

const duskbat = batKind({
  size: [80, 64, 40, 44], cy: 12, hh: 22, rx: 4.6, ry: 5.4, head: 4, ear: [6, 2.2, 16], hum: 7, fore: 10, fing: [13, 15, 11], gape: 2,
  base: { wing: 90, elb: 20, fold: 0.2, cup: 0, y: 0, mouth: 0, legs: 0.3, eye: 1, ears: 0, tilt: 0 },
  mem: P.batSkin.slice(1),                                   // the membrane a ramp step up, so it parts from the purple brick
  eyeW: 2, eye: [P.ember[3], P.ember[4], P.ember[5]],        // eye points: two pixels each, the hot one to the front
});
duskbat.draw = (F, p, k) => (p.hang ? drawHang(F, p, k) : p.splat ? drawSplat(F, p, k) : drawBat(F, p, k));
duskbat.anims = {
  // roosting: wrapped tight, a slow breath, one ear flick
  hang: { loop: true, frames: [[30, { hang: 1, eye: 0 }], [14, { hang: 1, eye: 0, y: 0.6 }], [30, { hang: 1, eye: 0 }], [10, { hang: 1, eye: 1, y: 0.4 }]] },
  // he passes under: the eyes snap open, the wings unwrap, it lets go
  wake: { loop: false, frames: [[6, { hang: 1, eye: 1 }], [4, { hang: 1, eye: 1, open: 0.4 }], [4, { hang: 1, eye: 1, open: 0.9, y: 1 }], [5, { wing: 168, elb: 6, fold: 0.6, mouth: 0.8, legs: 1, y: -2 }], [4, { wing: 140, elb: 18, fold: 0.3, mouth: 0.6, legs: 0.6 }]] },
  idle: { loop: true, frames: flap(null, 6, 5) },
  fly: { loop: true, frames: flap(null, 6, 3, { amp: 66 }) },
  // the swoop: wings swept back and tucked, mouth open, a streak
  swoop: { loop: true, frames: [[4, { wing: 150, elb: 34, fold: 0.75, legs: 1, mouth: 1, ears: -8 }], [4, { wing: 156, elb: 30, fold: 0.8, legs: 1, mouth: 1, ears: -10, y: 1 }]] },
  // the wind-up: it pulls up, wings flared high and wide, and shrieks before it drops
  attack: { loop: false, hit: 4, frames: [[5, { wing: 120, elb: 10, fold: 0.1, mouth: 0.5, legs: 0.2, y: -1 }], [5, { wing: 150, elb: 8, fold: 0, mouth: 1, ears: 10, y: -3 }], [4, { wing: 160, elb: 6, fold: 0, mouth: 1, ears: 14, y: -4 }], [4, { wing: 156, elb: 8, fold: 0.05, mouth: 1, ears: 12, y: -3 }], [6, { wing: 150, elb: 34, fold: 0.75, legs: 1, mouth: 1, ears: -8 }]] },
  hurt: { loop: false, frames: [[3, { wing: 30, elb: 50, fold: 0.6, mouth: 1, eye: 0, y: 2, legs: 0 }], [5, { wing: 60, elb: 40, fold: 0.5, mouth: 0.6, eye: 0, y: 1 }], [4, { wing: 100, elb: 20, fold: 0.2 }]] },
  fall: { loop: true, frames: [[4, { wing: 20, elb: 70, fold: 0.8, mouth: 1, eye: 0, legs: 0, y: 0 }], [4, { wing: 170, elb: -10, fold: 0.7, mouth: 1, eye: 0, legs: 0.5, y: -1 }]] },
  death: { loop: false, frames: [[3, { splat: 1, lift: 3 }], [4, { splat: 1, lift: 1 }], [30, { splat: 1 }], [5, { splat: 1, fade: 0.3 }], [5, { splat: 1, fade: 0.55 }], [5, { splat: 1, fade: 0.8 }]] },
};

// the Belfry Flitter: small, grey as the bell rope, its wings worn into holes
// Pale, long-eared belfry bats fold their ears on the dart.
function belfryFace(L,h,p){
  const R=P.feather,D=P.crow;
  for(const side of [-1,1]){
    const root=add(h,[side*2,-1]),tip=add(h,[side*(p.fold>.6?6:4),p.fold>.6?-4:-8]);
    tube(L,[root,mid(root,tip),tip],[3.4,2.6,1],D);
    line(L,root,mid(root,tip),P.pink[3]);
    seg(L,add(h,[side,1]),add(h,[side*5,4]),3,1,R);
  }
  const pal={...R,k:D[0],d:D[2],g:p.eye?P.ember[5]:D[1],p:P.pink[3],w:P.claw[3]};
  const rows=['..34554..','.3443443.','23dk2kd32','2dkgkgkd2','.23ppp32.',
    ...(p.mouth?['..wkkkw..','..dpppd..']:['..2wkw2..']),'...232...'];
  rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!=='.')L.px(Math.round(h[0])+x-4,Math.round(h[1])+y-3,pal[v]);}));
}
const flitter = batKind({
  face:belfryFace, clip:false,
  size: [72, 68, 36, 40], cy: 8, hh: 14, rx: 3.6, ry: 4, head: 2.9, ear: [4.4, 1.6, 26], hum: 5, fore: 6.5, fing: [8, 9.5, 7], gape: 1.4, armW: 1.6, leg: 2.6, scallop: 2.6, fan: 32,
  fur: P.feather, mem: P.crow, bone: P.feather, skin: P.feather, eye: EYE_PALE, ragged: true, memBias: 0.18,
  base: { wing: 90, elb: 20, fold: 0.2, cup: 0, y: 0, mouth: 0, legs: 0.6, eye: 1, ears: 0, tilt: 0 },
});
flitter.draw = (F, p, k) => (p.splat ? drawSplat(F, p, k) : drawBat(F, p, k));
flitter.anims = {
  idle: { loop: true, frames: flap(null, 4, 4, { amp: 56, bob: 1.5, legs: 0.6 }) },
  fly: { loop: true, frames: flap(null, 4, 2, { amp: 60, bob: 1, legs: 0.8 }) },
  // a dip: wings snapped up, a squeak, then a short tucked dart
  attack: { loop: false, hit: 2, frames: [[5, { wing: 150, elb: 10, fold: 0, mouth: 0.6, y: -2, ears: 10 }], [5, { wing: 162, elb: 4, fold: 0, mouth: 1, y: -3, ears: 14 }], [10, { wing: 150, elb: 34, fold: 0.8, legs: 1, mouth: 1, ears: -8, y: 1 }], [5, { wing: 70, elb: 30, fold: 0.2, legs: 0.6 }]] },
  hurt: { loop: false, frames: [[3, { wing: 30, elb: 50, fold: 0.6, mouth: 1, eye: 0, y: 2 }], [5, { wing: 120, elb: 10, fold: 0.3, mouth: 0.5, eye: 0 }]] },
  fall: { loop: true, frames: [[3, { wing: 20, elb: 70, fold: 0.8, mouth: 1, eye: 0, legs: 0 }], [3, { wing: 170, elb: -10, fold: 0.7, mouth: 1, eye: 0, legs: 0.5 }]] },
  death: { loop: false, frames: [[3, { splat: 1, lift: 2 }], [22, { splat: 1 }], [5, { splat: 1, fade: 0.4 }], [5, { splat: 1, fade: 0.75 }]] },
};

// the Brood Mother: wide as a door, a shaggy ruff, her young clinging to the belly fur
// Brood Mother. Fold the ear tips on the downstroke and expose the fangs on release.
function matron(L,h,p){
 const R=P.batFur, M=P.vamp, w=p.wing>110?3:0;
 for(const s of [-1,1]){
  const a=add(h,[5*s,-3]),b=add(h,[(11+w)*s,-16+w]);
  tube(L,[a,add(h,[9*s,-8]),b],[8,6,1],R);
  line(L,a,add(b,[-s,3]),P.pink[3]);
  for(let i=0;i<3;i++)seg(L,add(h,[s*4,i*3]),add(h,[s*(13-i),i*4+4]),5,1,R,{bias:.18-i*.1});
 }
 const face=[
 '.....3444555443.....','...23455544444432...',
 '..1234433233323443..','.123322111011122334.',
 '.122234443134443222.','..1120eeg000gee0211.',
 '...112000343000211..','...12223pprpp32221..',
 '....1234r000r4321...','.....12w00000w21....',
 '......1w0rrr0w1.....',...(p.mouth?['......1w0ppp0w1.....','......110000011.....']:[]),
 '.......1233321......'];
 const pal={...R,e:P.ember[3],g:P.ember[5],p:P.pink[3],r:M[2],w:P.claw[3]};
 face.forEach((row,y)=>[...row].forEach((v,x)=>{if(v!=='.')L.px(Math.round(h[0])+x-10,Math.round(h[1])+y-7,pal[v]);}));
}
const broodmother = batKind({
  face:matron,
  size: [210, 150, 105, 108], cy: 30, rx: 11, ry: 13, head: 7.5, ear: [11, 4, 14], hum: 15, fore: 22, fing: [27, 31, 24], gape: 3.4, armW: 4.4, leg: 6, scallop: 4.2, fan: 28,
  fur: P.batFur, mem: P.vamp, mane: false, fangs: true, pups: [[-6, 7], [5, 9], [0, 12]], memBias: -0.04,
  base: { wing: 90, elb: 20, fold: 0.2, cup: 0, y: 0, mouth: 0, legs: 0.2, eye: 1, ears: 0, tilt: 0 },
});
broodmother.draw = (F, p, k) => (p.splat ? drawSplat(F, p, k) : drawBat(F, p, p.nopups ? { ...k, pups: null } : k));
broodmother.anims = {
  idle: { loop: true, frames: flap(null, 8, 6, { amp: 44, bob: 4, legs: 0.2 }) },
  fly: { loop: true, frames: flap(null, 8, 5, { amp: 50, bob: 3, legs: 0.3 }) },
  // the buffet: both wings hauled up overhead and held, then one great down-beat that throws the air at him
  attack: { loop: false, hit: 4, frames: [[8, { wing: 140, elb: 12, fold: 0.1, y: -3, mouth: 0.4 }], [10, { wing: 164, elb: 4, fold: 0, y: -6, mouth: 0.8, ears: 8 }], [6, { wing: 168, elb: 2, fold: 0, y: -7, mouth: 1, ears: 12 }], [3, { wing: 100, elb: 26, fold: 0.05, y: -3, mouth: 1 }], [4, { wing: 36, elb: 40, fold: 0.1, cup: 5, y: 3, mouth: 1 }], [12, { wing: 30, elb: 44, fold: 0.2, cup: 4, y: 4, mouth: 0.6 }], [8, { wing: 70, elb: 30, fold: 0.2, y: 1 }]] },
  // she shakes her young loose: a shudder, then they let go
  shed: { loop: false, hit: 4, frames: [[4, { wing: 120, elb: 10, y: -1, mouth: 0.5 }], [3, { wing: 112, elb: 14, y: 1, x: 1, mouth: 0.7 }], [3, { wing: 120, elb: 10, y: -1, x: -1, mouth: 0.7 }], [3, { wing: 112, elb: 14, y: 1, x: 1, mouth: 1 }], [10, { wing: 128, elb: 8, y: -2, nopups: 1, mouth: 1 }], [10, { wing: 100, elb: 20, nopups: 1 }]] },
  hurt: { loop: false, frames: [[3, { wing: 40, elb: 50, fold: 0.5, mouth: 1, eye: 0, y: 3 }], [6, { wing: 70, elb: 40, fold: 0.4, mouth: 0.6, eye: 0, y: 1 }], [5, { wing: 110, elb: 16, fold: 0.2 }]] },
  fall: { loop: true, frames: [[5, { wing: 20, elb: 70, fold: 0.8, mouth: 1, eye: 0, legs: 0 }], [5, { wing: 170, elb: -10, fold: 0.7, mouth: 1, eye: 0, legs: 0.5 }]] },
  death: { loop: false, frames: [[4, { splat: 1, lift: 4 }], [5, { splat: 1, lift: 1 }], [50, { splat: 1 }], [6, { splat: 1, fade: 0.3 }], [6, { splat: 1, fade: 0.55 }], [6, { splat: 1, fade: 0.8 }]] },
};

// the Vampire Bat: wine-red wings with deep gothic scallops, upright ears, long fangs; it drinks what it bites
const vampbat = batKind({
  size: [100, 80, 50, 54], cy: 15, rx: 5.4, ry: 6.8, head: 4.6, ear: [8, 2.4, 6], hum: 8, fore: 12, fing: [15, 17, 13], gape: 2.4, armW: 2.4, leg: 4, scallop: 3.8, fan: 26,
  fur: P.batFur, mem: P.vamp, inner: P.vamp, eye: EYE_RED, fangs: true, eyeTall: 1, memBias: -0.04,
  base: { wing: 90, elb: 20, fold: 0.2, cup: 0, y: 0, mouth: 0, legs: 0.4, eye: 1, ears: 0, tilt: 0 },
});
vampbat.draw = (F, p, k) => (p.splat ? drawSplat(F, p, k) : drawBat(F, p, k));
const cloak = { wing: 18, elb: 70, fold: 0.35, cup: 0, legs: 1, mouth: 0 };
vampbat.anims = {
  idle: { loop: true, frames: flap(null, 6, 5, { amp: 50 }) },
  fly: { loop: true, frames: flap(null, 6, 3, { amp: 60 }) },
  // it wraps itself in its wings like a cloak, eyes burning, then throws them wide and lunges fangs first
  attack: { loop: false, hit: 4, frames: [[6, { ...cloak }], [6, { ...cloak, y: 1 }], [4, { ...cloak, y: -1, eye: 1, mouth: 0.4 }], [4, { wing: 160, elb: 0, fold: 0, mouth: 1, ears: 12, y: -3 }], [10, { wing: 150, elb: 34, fold: 0.8, legs: 1, mouth: 1, ears: -8 }], [6, { wing: 110, elb: 20, fold: 0.3, mouth: 0.6 }]] },
  // drinking: wings wrapped round its prize, mouth red
  drink: { loop: true, frames: [[5, { ...cloak, mouth: 1, y: 1 }], [5, { ...cloak, wing: 24, mouth: 0.7 }]] },
  hurt: { loop: false, frames: [[3, { wing: 30, elb: 50, fold: 0.6, mouth: 1, eye: 0, y: 2 }], [5, { wing: 120, elb: 10, fold: 0.2, mouth: 1 }]] },
  fall: { loop: true, frames: [[4, { wing: 20, elb: 70, fold: 0.8, mouth: 1, eye: 0, legs: 0 }], [4, { wing: 170, elb: -10, fold: 0.7, mouth: 1, eye: 0, legs: 0.5 }]] },
  // it does not fall: it comes apart into a red haze where it hung
  death: { loop: false, frames: [[4, { wing: 160, elb: 0, fold: 0, mouth: 1, eye: 1 }], [4, { wing: 168, elb: -6, fold: 0, mouth: 1, fade: 0.25 }], [5, { wing: 170, elb: -8, fold: 0, mouth: 1, fade: 0.5 }], [5, { wing: 172, elb: -10, fold: 0, mouth: 1, fade: 0.72 }], [5, { wing: 174, elb: -10, fold: 0, mouth: 1, fade: 0.88 }]] },
};

// the Screech Bat: brown, ears taller than its body, a leaf of a nose; it shouts rings of sound down the hall
const screecher = batKind({ face: shriek, clip: false,
  size: [100, 84, 50, 58], cy: 15, rx: 5.2, ry: 6, head: 4.8, ear: [12, 3.4, 5], hum: 8, fore: 11, fing: [13, 15, 11], gape: 3.2, armW: 2.4, leg: 4, scallop: 2.2, fan: 30,
  fur: P.batFur, mem: P.violet, skin: P.batSkin, inner: P.pink, eye: EYE_PALE, leafNose: true, tail: 6,
  base: { wing: 90, elb: 20, fold: 0.2, cup: 0, y: 0, mouth: 0, legs: 0.3, eye: 1, ears: 0, tilt: 0 },
});
screecher.draw = (F, p, k) => (p.splat ? drawSplat(F, p, k) : drawBat(F, p, k));
screecher.anims = {
  idle: { loop: true, frames: flap(null, 6, 5, { amp: 48 }) },
  fly: { loop: true, frames: flap(null, 6, 3, { amp: 58 }) },
  // the ears swing forward and flare, the jaw drops wider and wider, it holds, and the shout goes
  attack: { loop: false, hit: 4, frames: [[6, { wing: 110, elb: 14, ears: -6, mouth: 0.3 }], [6, { wing: 132, elb: 10, ears: 8, mouth: 0.6, y: -1 }], [6, { wing: 148, elb: 6, fold: 0, ears: 16, mouth: 0.9, y: -2 }], [4, { wing: 150, elb: 6, fold: 0, ears: 18, mouth: 1, y: -2, x: -1 }], [5, { wing: 120, elb: 18, fold: 0, ears: 22, mouth: 1, y: 0, x: 1 }], [5, { wing: 116, elb: 20, ears: 20, mouth: 1 }], [5, { wing: 122, elb: 18, ears: 22, mouth: 1 }], [8, { wing: 100, elb: 22, ears: 6, mouth: 0.4 }]] },
  hurt: { loop: false, frames: [[3, { wing: 30, elb: 50, fold: 0.6, mouth: 1, eye: 0, y: 2, ears: -14 }], [5, { wing: 110, elb: 16, fold: 0.2, mouth: 0.5, ears: -6 }]] },
  fall: { loop: true, frames: [[4, { wing: 20, elb: 70, fold: 0.8, mouth: 1, eye: 0, legs: 0, ears: -16 }], [4, { wing: 170, elb: -10, fold: 0.7, mouth: 1, eye: 0, legs: 0.5, ears: 10 }]] },
  death: { loop: false, frames: [[3, { splat: 1, lift: 3 }], [30, { splat: 1 }], [5, { splat: 1, fade: 0.3 }], [5, { splat: 1, fade: 0.6 }], [5, { splat: 1, fade: 0.85 }]] },
};

// the Ember Bat: soot-black, wings veined with fire, a burning gland swinging under it like a lantern
const lanternbat = batKind({
  size: [100, 88, 50, 62], cy: 18, rx: 5, ry: 5.8, head: 4.2, ear: [6.4, 2.2, 18], hum: 8, fore: 11, fing: [13, 15, 11], gape: 2, armW: 2.2, leg: 3, scallop: 2.6, fan: 30,
  fur: P.hound, mem: P.slag, skin: P.hound, inner: P.ember, eye: EYE_EMBER, sac: 3.2, memBias: -0.2, veins: P.ember,
  base: { wing: 90, elb: 20, fold: 0.2, cup: 0, y: 0, mouth: 0, legs: 0.6, eye: 1, ears: 0, tilt: 0, glow: 0.4 },
});
lanternbat.draw = (F, p, k) => (p.splat ? drawSplat(F, p, k) : drawBat(F, p, k));
lanternbat.anims = {
  idle: { loop: true, frames: flap(null, 6, 5, { amp: 48, p: { glow: 0.4 } }).map((f, i) => [f[0], { ...f[1], glow: [0.3, 0.5, 0.6, 0.4, 0.3, 0.4][i] }]) },
  fly: { loop: true, frames: flap(null, 6, 3, { amp: 58 }).map((f, i) => [f[0], { ...f[1], glow: [0.3, 0.5, 0.4, 0.3, 0.5, 0.4][i] }]) },
  // the gland swells and burns white-hot, the bat strains, and a drop of burning oil lets go
  attack: { loop: false, hit: 4, frames: [[6, { wing: 120, elb: 12, glow: 0.7, legs: 1 }], [6, { wing: 140, elb: 8, glow: 1.1, legs: 1, mouth: 0.4, y: -1 }], [6, { wing: 150, elb: 6, glow: 1.5, legs: 1, mouth: 0.7, y: -2 }], [4, { wing: 154, elb: 6, glow: 1.8, legs: 1, mouth: 1, y: -2, x: 1 }], [6, { wing: 100, elb: 22, glow: 0, legs: 0.4, mouth: 0.6, y: 1 }], [8, { wing: 90, elb: 24, glow: 0.2 }]] },
  hurt: { loop: false, frames: [[3, { wing: 30, elb: 50, fold: 0.6, mouth: 1, eye: 0, y: 2, glow: 1.2 }], [5, { wing: 110, elb: 16, fold: 0.2, mouth: 0.5, glow: 0.6 }]] },
  fall: { loop: true, frames: [[4, { wing: 20, elb: 70, fold: 0.8, mouth: 1, eye: 0, legs: 0, glow: 1 }], [4, { wing: 170, elb: -10, fold: 0.7, mouth: 1, eye: 0, legs: 0.5, glow: 0.6 }]] },
  death: { loop: false, frames: [[3, { splat: 1, lift: 3 }], [30, { splat: 1 }], [5, { splat: 1, fade: 0.3 }], [5, { splat: 1, fade: 0.6 }], [5, { splat: 1, fade: 0.85 }]] },
};

// ------------------------------------------------------------------------------------------------ the bat cloud
// a dozen bats no bigger than a hand, pixelled by hand in three wing positions; the cloud is drawn member by member

const swarm = {
  size: [24, 20, 12, 12], clip: false,
  base: { g: 'mid', eyeHot: 0 },
  draw: cloud,
};
swarm.anims = {
  idle: { loop: true, frames: [[4, { g: 'up' }], [3, { g: 'mid' }], [4, { g: 'down' }], [3, { g: 'mid' }]] },
  fly: { loop: true, frames: [[3, { g: 'up' }], [2, { g: 'mid' }], [3, { g: 'down' }], [2, { g: 'mid' }]] },
  // gathering before the rush: the eyes go white-hot
  attack: { loop: true, frames: [[3, { g: 'up', eyeHot: 1 }], [2, { g: 'mid', eyeHot: 1 }], [3, { g: 'down', eyeHot: 1 }], [2, { g: 'mid', eyeHot: 1 }]] },
  hurt: { loop: false, frames: [[4, { g: 'tumble' }], [4, { g: 'down' }]] },
  death: { loop: true, frames: [[4, { g: 'tumble' }]] },
};

// ------------------------------------------------------------------------------------------------ stone: the gargoyle
// Crouched on its haunches like the ones on the roofs: horned and snouted, bat wings of stone folded down its back,
// lichen on every upward face. Pose (painter space, y up is negative): hip [x, y], lean (torso from upright, + forward),
// nod (head), wing (0 folded on the back .. 1 raised .. 2 swept back), wa (wing's raise angle), fh/bh (front and back
// hand targets), ff/bf (front and back foot targets), tail, jaw, eye, crack (stone flaking), dust
const STONE = P.grot, LICH = P.lichen, EYE_G = [P.ember[3], P.ember[4], P.ember[5]];
const stonePat = (seed) => (x, y, u, v, k) => { const h = hash(x >> 1, y >> 1, seed); if (v < -0.2 && h > 0.72) return LICH[k > 0.6 ? 3 : 2]; if (((x + y * 3) % 11 === 0) && h > 0.5) return -1; return 0; };
function stoneWing(L, S, p, bias, R) {
  const up = p.wing, a1 = lerp(-150, -200, Math.min(1, up)) + (up > 1 ? (up - 1) * -50 : 0) + (p.wa || 0), E = along(S, a1, 9 + up * 2), a2 = a1 + (up > 1 ? -25 : 25 - up * 10), Wr = along(E, a2, 10 + up * 5);
  const tips = [0, 1, 2].map((i) => along(Wr, a2 - 150 + i * 28 - up * 10, 10 + up * 6 - i * 2)), back = [S[0] - 3, S[1] + 9 - up * 3];
  const pts = [S, E, Wr, ...tips.slice().reverse().flatMap((t, i, a) => (i ? [add(mid(a[i - 1], t), unit(mid(a[i - 1], t), Wr), 2), t] : [t])), back];
  L.poly(pts, (x, y) => tone(R, 0.42 + bias - (((x * 2 + y) >> 2) & 1 ? 0.08 : 0)));
  tube(L, [S, E, Wr], [3.4, 2.8, 2], R, { bias: bias + 0.08 });
  for (const t of tips) line(L, Wr, t, tone(R, 0.6 + bias));
  L.px(Math.round(Wr[0]), Math.round(Wr[1]) - 1, R[6]);
}
function stoneHead(L, h, p, R, k) {
  const nod = p.nod || 0, f = dv(90 + nod), u = dv(180 + nod), jaw = p.jaw || 0;
  // Swept horns and a row of carved fins frame the moving jaw.
  const at=(x,y)=>add(add(h,f,x),u,y);
  for(let j=0;j<3;j++){
    const a=at(-2,2-j*2),b=at(-8-j,4-j*3);
    tube(L,[a,b,at(-9-j,7-j*4)],[4,2.6,1],R,{bias:.08-j*.08});
    line(L,a,b,R[5]);
  }
  // horns sweep back from the brow; ears flat behind them
  tube(L, [add(h, u, 2.6), add(add(h, u, 5.5), f, -3), add(add(h, u, 5), f, -7.5)], [2.6, 1.8, 0.8], R, { bias: 0.05 });
  plate(L, [add(h, f, -2), add(add(h, f, -7), u, 1.5), add(h, u, -1)], R, { bias: -0.12 });
  ball(L, h, 4.6, 4.2, R, { pat: stonePat(3) });
  // the snout and the lower jaw (dropped when it roars)
  const sn = add(add(h, f, 4.5), u, -0.5); ball(L, sn, 3.4, 2.4, R, { bias: 0.04 });
  const jw = [add(add(h, f, 1), u, -2.5), add(add(sn, f, 2.4), u, -1.6 - jaw * 3), add(add(sn, f, -1), u, -2.4 - jaw * 3.4), add(add(h, f, -1.5), u, -3.2)];
  plate(L, jw, R, { bias: -0.1 });
  if (jaw > 0.3) { const m0 = add(add(sn, f, 1.6), u, -1.6), m1 = add(add(h, f, 1.6), u, -2.6); line(L, m0, m1, VOID, 2); L.px(Math.round(m0[0]), Math.round(m0[1]) + 1, FANG); }
  tube(L,[at(0,3),at(-3,8),at(-8,10),at(-7,7)],[4,3,2,1],R,{bias:.13});
  line(L,at(1,3),at(-3,8),R[6]);
  line(L,at(0,1),at(5,0),R[1],2);
  line(L,at(4,-1),at(7,-1),R[2]);
  line(L,at(4,-2),at(4,-3-jaw),FANG);
  // the brow ridge and the eye under it
  line(L, add(add(h, f, 0.5), u, 2.2), add(add(h, f, 3.6), u, 1.2), R[6]);
  const e = add(add(h, f, 2.4), u, 0.4);
  if ((p.eye ?? 0) > 0.5) { L.rect(Math.round(e[0]) - 1, Math.round(e[1]), 2, 1, EYE_G[1]); L.px(Math.round(e[0]), Math.round(e[1]), EYE_G[2]); } else L.rect(Math.round(e[0]) - 1, Math.round(e[1]), 2, 1, R[1]);
  if (k.horned) { const hq = add(add(h, f, 1.4), u, 4); tube(L, [hq, add(add(hq, u, 3), f, 1)], [1.6, 0.6], R, { bias: 0.1 }); }
}
function drawGargoyle(F, p, k) {
  const R = STONE, H = [p.hip[0], p.hip[1]], up = dv(180 - p.lean), fw = perp(up), C0 = add(H, up, 11), N = add(add(C0, up, 4), fw, 2.5);
  const lim = (root, tgt, a, b, bend, far) => { const [r, m, e] = leg2(root, tgt, a, b, bend); return [r, m, e]; };
  const T0 = (q) => F.P(q);
  // the far side: wing, arm, leg
  F.part((L, T) => stoneWing(L, T(add(C0, fw, -2.5)), { ...p, wa: (p.wa || 0) + 10 }, -0.18, R));
  F.part((L, T) => { const [a, b, c] = lim(add(H, fw, -1), p.bf, 8, 8, -1); tube(L, [T(a), T(b), T(c)], [5, 3.6, 2.6], R, { bias: -0.2 }); clawFoot(L, T(c), -0.2, 1); }, { sep: R[0] });
  F.part((L, T) => { const [a, b, c] = lim(add(C0, fw, 1), p.bh, 7, 7.5, 1); tube(L, [T(a), T(b), T(c)], [3.6, 3, 2.4], R, { bias: -0.2 }); clawFoot(L, T(c), -0.2, 1); }, { sep: R[0] });
  // tail: a stone rope ending in a barb
  F.part((L, T) => { const t0 = add(H, fw, -3), t1 = along(t0, -110 + (p.tail || 0), 7), t2 = along(t1, -60 + (p.tail || 0) * 1.4, 7); tube(L, [T(t0), T(t1), T(t2)], [3.6, 2.4, 1.4], R, { bias: -0.05 }); const b = T(t2); plate(L, [[b[0] - 2, b[1] - 1], [b[0] + 2, b[1] - 3], [b[0] + 1, b[1] + 2]], R, { bias: 0.05 }); }, { sep: R[0] });
  // body: haunch, belly, the chest pushed forward
  F.part((L, T) => { ball(L, T(add(H, fw, -0.5)), 6, 5.4, R, { pat: stonePat(1) }); tube(L, [T(H), T(mid(H, C0)), T(C0)], [10, 9, 9.6], R, { pat: (s, u, x, y, kk) => (s > 0.55 ? 1 : 0) }); ball(L, T(add(C0, fw, 1)), 5.4, 5, R, { pat: stonePat(2) });
    for(let j=0;j<3;j++){
      const at=(x,y)=>T(add(add(C0,fw,x),up,y-j*2.5));
      tube(L,[at(-4,2),at(1,0),at(5,1)],[3,2,1],R,{bias:.16});
      line(L,at(-3,1),at(0,0),R[6]);
    }
    // ribs carved down the belly
    for (let i = 0; i < 3; i++) { const q = T(add(add(H, up, 4 + i * 2.6), fw, 3.4)); L.rect(Math.round(q[0]) - 1, Math.round(q[1]), 3, 1, R[2]); } }, { sep: R[0] });
  // near leg, near wing, near arm, head
  F.part((L, T) => { const [a, b, c] = lim(add(H, fw, 1.5), p.ff, 8.5, 8.5, -1); tube(L, [T(a), T(b), T(c)], [6, 4, 3], R, { bias: 0.02, pat: (s) => (s > 0.4 ? 1 : 0) }); clawFoot(L, T(c), 0, 1); }, { sep: R[0], sepAll: true });
  F.part((L, T) => stoneWing(L, T(add(C0, fw, -1.5)), p, 0.02, R), { sepAll: true, sep: VOID });
  F.part((L, T) => { const [a, b, c] = lim(add(C0, fw, 2), p.fh, 7, 7.5, 1); tube(L, [T(a), T(b), T(c)], [4.2, 3.4, 2.8], R, { bias: 0.04 }); clawFoot(L, T(c), 0.04, 1); }, { sep: R[0], sepAll: true });
  F.part((L, T) => { seg(L, T(add(C0, up, 2)), T(N), 5, 4, R); stoneHead(L, T(add(add(N, fw, 2), [1, -0.5], Math.min(3, p.wing * 1.6))), p, R, k); }, { sep: VOID, sepAll: true });
  // stone flaking off as it wakes; a cloud of grit when it lands
  if (p.crack) F.part((L, T) => { for (let i = 0; i < 5; i++) { const q = T([H[0] + (hash(i, 3) - 0.5) * 18, H[1] - 6 - hash(i, 4) * 16 + p.crack * 14 * (0.5 + hash(i, 5))]); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, R[4 + (i & 1)]); L.px(Math.round(q[0]), Math.round(q[1]) + 1, R[2]); } });
  if (p.dust) F.part((L, T) => { for (let i = -3; i <= 3; i++) { const q = T([i * 5 * p.dust + (i > 0 ? 6 : -6), -2 - Math.abs(i) * 0.8]); ball(L, q, 2.6 - Math.abs(i) * 0.25, 2, R, { bias: 0.2 }); } });
}
// a clawed hand or foot: three hooked talons, forward
function clawFoot(L, q, bias, s = 1) { for (let i = -1; i <= 1; i++) { const a = [q[0] + i * 1.2, q[1] + 0.5], b = [q[0] + 2.4 * s + i * 1.4, q[1] + 1.6]; line(L, a, b, tone(P.grot, 0.62 + bias)); L.px(Math.round(b[0]) + 1, Math.round(b[1]), P.claw[3]); } }
const gargoyle = { size: [120, 110, 60, 92], horned: true, draw: drawGargoyle,
  base: { hip: [-3, -9], lean: 38, nod: 10, wing: 0, wa: 0, fh: [9, -0.5], bh: [5, -0.5], ff: [1, -0.5], bf: [-4, -0.5], tail: 0, jaw: 0, eye: 0, crack: 0, dust: 0 } };
const perched = gargoyle.base;
const crouch = { hip: [-3, -7], lean: 50, nod: 30, wing: 0.6, fh: [11, -0.5], bh: [7, -0.5], ff: [2, -0.5], bf: [-5, -0.5], eye: 1, jaw: 0.5 };
const hover = (t) => ({ hip: [0, -22 + Math.sin(t * 6.28) * 2], lean: 34, nod: 16, wing: 0.4 + (Math.cos(t * 6.28) + 1) * 0.42, wa: 0, fh: [9, -16], bh: [6, -15], ff: [4, -9 + Math.sin(t * 6.28) * 2], bf: [-2, -8 + Math.sin(t * 6.28) * 2], eye: 1, tail: 20, jaw: 0.2 });
const diving = { hip: [-6, -12], lean: 92, nod: 24, wing: 2, wa: 0, fh: [16, -12], bh: [14, -10], ff: [-14, -8], bf: [-16, -10], eye: 1, tail: 40, jaw: 1 };
gargoyle.anims = {
  perch: { loop: true, frames: [[60, {}], [8, { eye: 1 }], [40, {}]] },
  // waking: one eye, then both; grit and flakes come off it; the wings shrug open; it lifts its head and roars
  wake: { loop: false, frames: [[10, { eye: 1 }], [6, { eye: 1, crack: 0.2, nod: 4 }], [6, { eye: 1, crack: 0.6, wing: 0.4, nod: -4 }], [6, { eye: 1, crack: 1, wing: 0.9, nod: -14, jaw: 1, hip: [-3, -10] }], [8, { eye: 1, wing: 1, nod: -16, jaw: 1, hip: [-3, -10] }], [6, { ...crouch }]] },
  idle: { loop: true, frames: cycle(4, 6, (t) => hover(t)) },
  fly: { loop: true, frames: cycle(4, 4, (t) => ({ ...hover(t), lean: 30 })) },
  // the leap: down onto its haunches, then up with the wings beating
  leap: { loop: false, frames: [[6, { ...crouch }], [4, { ...crouch, hip: [-2, -5], lean: 56 }], [5, { hip: [2, -20], lean: 20, nod: 0, wing: 1.2, fh: [8, -12], bh: [5, -10], ff: [-2, -2], bf: [-6, -4], eye: 1, tail: 10 }], [6, hover(0.25)]] },
  // the dive: it hangs a beat with the wings thrown up and the claws out, then stoops at him like a hawk
  attack: { loop: false, hit: 3, frames: [[6, { ...hover(0), wing: 1.3, jaw: 0.6 }], [6, { ...hover(0), wing: 1.5, lean: 40, nod: 20, fh: [12, -18], bh: [10, -16], jaw: 1 }], [4, { ...hover(0), wing: 1.6, lean: 50, nod: 24, fh: [13, -18], bh: [11, -16], jaw: 1, hip: [0, -24] }], [6, { ...diving }]] },
  dive: { loop: true, frames: [[3, { ...diving }], [3, { ...diving, wing: 1.9, tail: 46 }]] },
  // it hits the floor like a dropped bell: claws first, grit everywhere, and stays down a moment
  land: { loop: false, frames: [[3, { ...crouch, hip: [-1, -5], lean: 70, nod: 40, wing: 1.4, dust: 0.5 }], [5, { ...crouch, hip: [-2, -6], lean: 62, wing: 1.1, dust: 1 }], [16, { ...crouch, dust: 1.5 }], [6, { ...crouch }]] },
  hurt: { loop: false, frames: [[3, { ...crouch, lean: 20, nod: -20, jaw: 1, crack: 0.3 }], [6, { ...crouch, lean: 30, nod: -8, crack: 0.8 }]] },
  hurtAir: { loop: false, frames: [[3, { ...hover(0), lean: -6, nod: -20, jaw: 1, crack: 0.3 }], [6, { ...hover(0.5), lean: 4, crack: 0.8 }]] },
  fall: { loop: true, frames: [[4, { ...hover(0), wing: 1.8, lean: -20, nod: -30, jaw: 1 }], [4, { ...hover(0), wing: 2, lean: -26, nod: -34, jaw: 1 }]] },
  // it cracks through and comes apart into a heap of rubble
  death: { loop: false, frames: [[4, { ...crouch, lean: 10, nod: -24, jaw: 1, crack: 0.4 }], [4, { ...crouch, lean: 20, crack: 1, dust: 0.5 }], [5, { rubble: 0.3 }], [5, { rubble: 0.6 }], [6, { rubble: 1 }], [40, { rubble: 1 }], [5, { rubble: 1, fade: 0.35 }], [5, { rubble: 1, fade: 0.65 }], [5, { rubble: 1, fade: 0.88 }]] },
};
// rubble: blocks of the statue sliding into a heap (the horned head on top), drawn for how far it has fallen
function drawRubble(F, p, R, head = true) {
  const t = p.rubble;
  F.part((L, T) => {
    const blocks = [[-9, 4, 5], [-3, 5, 6], [4, 4, 5], [9, 3, 4], [-6, 3, 9], [1, 4, 10], [6, 3, 8], [-1, 3, 14]];
    blocks.forEach(([x, r, h0], i) => { const h = lerp(h0 + 10, r * 0.8, t), q = T([x * lerp(0.6, 1, t), -h]); ball(L, q, r, r * 0.8, R, { pat: stonePat(i) }); });
    if (head) { const h = T([lerp(2, 5, t), -lerp(24, 7, t)]); stoneHead(L, h, { nod: lerp(-10, 60, t), eye: 0, jaw: 0.6 }, R, { horned: true }); }
  }, { sep: R[0] });
}
gargoyle.draw = (F, p, k) => (p.rubble ? drawRubble(F, p, STONE) : drawGargoyle(F, p, k));

// ------------------------------------------------------------------------------------------------ the rainspout grotesque
// a squat stone toad of a thing that sat on a gutter for three hundred years: a head bigger than its body, cheeks that
// swell, a lip worn into a spout. Pose: lean (head back -, forward +), puff (cheeks), mouth, eye, squash, crack
function drawGrot(F, p) {
  const R = STONE, lean = p.lean || 0, sq = p.squash || 0, hc = [3 + lean * 0.35, -19 + Math.abs(lean) * 0.12 + sq * 2], f = dv(90 + lean * 2), u = dv(180 + lean * 2);
  F.part((L, T) => { // haunches and the forepaws planted
    ball(L, T([-5, -7 + sq]), 7.5, 6.5 - sq, R, { pat: stonePat(4) });
    for (const [x, b] of [[4, -0.15], [8, 0.02]]) { const sh = T([x - 3, -10]), pw = T([x, -0.6]); tube(L, [sh, mid(sh, pw), pw], [4.4, 3.6, 3.4], R, { bias: b }); clawFoot(L, pw, b, 1); }
    ball(L, T([0, -11 + sq]), 7, 6.6 - sq * 0.5, R, { pat: stonePat(5) });
  }, { sep: R[0] });
  F.part((L, T) => {
    const h = T(hc), pf = p.puff || 0;
    ball(L, h, 8.4 + pf * 0.6, 7.4 + pf * 0.4, R, { pat: stonePat(6) });
    // cheeks bulging with water
    ball(L, add(add(h, f, 3.5), u, -2.5), 3.4 + pf * 2.2, 2.8 + pf * 1.6, R, { bias: 0.05 + pf * 0.06 });
    // Stone volutes around the reservoir, with a fluted cheek under the eye.
    for(let j=0;j<3;j++){
      const a=add(add(h,f,-4+j),u,3-j*3),b=add(add(a,f,-7),u,4-j);
      tube(L,[a,b,add(add(b,f,2),u,4-j)],[5,3,1],R,{bias:.12-j*.07});
      line(L,a,b,R[5]);
    }
    for(let j=0;j<3;j++){
      const a=add(add(h,f,1+j),u,-2-j);
      line(L,a,add(add(a,f,-3),u,-2),R[2]);
    }
    // the brow, heavy and lichened, two stubby horns
    tube(L, [add(add(h, u, 5), f, -4), add(add(h, u, 8.5), f, -6)], [3, 1], R, { bias: 0.1 });
    tube(L, [add(add(h, u, 5.4), f, 1), add(add(h, u, 8.6), f, 0)], [2.6, 0.8], R, { bias: 0.08 });
    line(L, add(add(h, u, 3), f, 1), add(add(h, u, 2), f, 7), R[6]);
    const e = add(add(h, f, 4.6), u, 1); if ((p.eye ?? 1) > 0.5) { L.rect(Math.round(e[0]) - 1, Math.round(e[1]), 2, 2, EYE_G[0]); L.px(Math.round(e[0]), Math.round(e[1]), EYE_G[2]); } else L.rect(Math.round(e[0]) - 1, Math.round(e[1]), 2, 1, R[1]);
    line(L,add(e,[-4,-2]),add(e,[2,-1]),R[1]);
    line(L,add(e,[-5,-4]),add(e,[2,-2]),R[6]);
    // the spout: a worn lip jutting forward, open
    const m = add(add(h, f, 8.5), u, -2), mo = p.mouth || 0; ball(L, m, 3.2, 2.2 + mo * 1.2, R, { bias: 0.1 });
    L.ellipse(m[0] + 1, m[1], 1.6, 0.8 + mo * 1.4, VOID);
    if (p.drip) { L.rect(Math.round(m[0]) + 1, Math.round(m[1]) + 3, 1, 2, P.bubble[3]); L.px(Math.round(m[0]) + 1, Math.round(m[1]) + 5, P.bubble[4]); }
  }, { sep: R[0], sepAll: true });
  if (p.crack) F.part((L, T) => { for (let i = 0; i < 4; i++) { const q = T([(hash(i, 8) - 0.5) * 16, -24 + p.crack * 18 * (0.4 + hash(i, 9))]); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, R[5]); } });
}
const grotesque = { size: [72, 64, 34, 56], base: { lean: 0, puff: 0, mouth: 0.2, eye: 1, squash: 0, crack: 0 } };
grotesque.draw = (F, p) => (p.rubble ? drawRubble(F, p, STONE, false) : drawGrot(F, p));
grotesque.anims = {
  idle: { loop: true, frames: [[40, { drip: 1 }], [10, {}], [6, { eye: 0 }], [30, {}]] },
  // the head grinds back, the cheeks fill, it shudders, and a gout of gutter-water arcs out of the spout
  attack: { loop: false, hit: 4, frames: [[8, { lean: -4, puff: 0.3, mouth: 0 }], [8, { lean: -8, puff: 0.7, mouth: 0, squash: 1 }], [5, { lean: -9, puff: 1, mouth: 0, squash: 1, crack: 0.1 }], [3, { lean: -8, puff: 1, mouth: 0, squash: 0.5 }], [4, { lean: 8, puff: 0.2, mouth: 1 }], [8, { lean: 6, puff: 0, mouth: 1, drip: 1 }], [10, { lean: 1, mouth: 0.4, drip: 1 }]] },
  turn: { loop: false, frames: [[5, { lean: -3, squash: 1 }], [5, { lean: 2 }]] },
  hurt: { loop: false, frames: [[3, { lean: -6, crack: 0.4, mouth: 0.8 }], [6, { lean: -2, crack: 0.9 }]] },
  death: { loop: false, frames: [[4, { lean: -8, crack: 0.5, mouth: 1 }], [5, { rubble: 0.3 }], [5, { rubble: 0.7 }], [40, { rubble: 1 }], [5, { rubble: 1, fade: 0.35 }], [5, { rubble: 1, fade: 0.65 }], [5, { rubble: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ feathered wings
// a bird's wing in profile from shoulder S: arm S -> E -> W, primaries fanned from the wrist, secondaries along the
// forearm. a1 humerus angle, a2 forearm angle (dv degrees), spread 0..1, n primaries, R feather ramp
function featherWing(L, S, a1, a2, o) {
  const { l1, l2, pl, n = 5, ns = 4, R, bias = 0, spread = 1, cw = 4 } = o, E = along(S, a1, l1), Wr = along(E, a2, l2);
  const back = ((((a2 % 360) + 360) % 360) > 90 && (((a2 % 360) + 360) % 360) < 270) ? 1 : -1;
  for (let j = ns - 1; j >= 0; j--) { const t = (j + 1) / (ns + 1), q = mid(E, Wr, t), a = a2 + back * (100 + j * 8) * (0.5 + spread * 0.5); tube(L, [q, along(q, a, pl * (0.55 + t * 0.2))], [2.8, 1], R, { bias: bias - 0.08 - (j & 1) * 0.06 }); }
  for (let i = n - 1; i >= 0; i--) { const a = a2 + back * (8 + i * 16 * spread), q = along(Wr, a2, -i * 0.6); tube(L, [q, along(q, a, pl * (1 - i * 0.07))], [3, 0.8], R, { bias: bias - (i & 1) * 0.08, pat: (s) => (s > 0.4 ? 1 : 0) }); }
  tube(L, [S, E, Wr], [cw + 1, cw, cw - 1.4], R, { bias: bias + 0.06, pat: (s, u, x, y) => (((x + y) & 3) === 0 ? -1 : 0) });
  if (o.rim) line(L, add(S, [0, -1]), add(E, [0, -1]), o.rim), line(L, add(E, [0, -1]), add(Wr, [0, -1]), o.rim);   // the moon on the wing's leading edge
  return { E, W: Wr };
}

// ------------------------------------------------------------------------------------------------ the harpy
// a gaunt woman from the hips up, grey-blue pinions for arms, a crest of feathers for hair, scaled legs with hooked
// talons. Pose: wa (wing raise), we (forearm bend), lean, hip [x, y], knee and foot targets (fk, ff), mouth, hair
function drawHarpy(F, p) {
  const R = P.feather, S = P.harpySkin, H = [p.hip[0], p.hip[1]], up = dv(180 - p.lean), fw = perp(up), ch = add(H, up, 13), nk = add(ch, up, 4), hd = add(add(nk, up, 4), dv(90 + (p.nod || 0)), 1.5);
  const sh = add(ch, up, -1), wing = (far) => (L, T) => featherWing(L, T(add(sh, [far ? -2 : 0, far ? -1 : 0])), p.wa + (far ? 12 : 0), p.wa + p.we + (far ? 10 : 0), { l1: 9, l2: 11, pl: 17, n: 5, ns: 4, R, bias: far ? -0.2 : 0.02, spread: p.ws ?? 1, cw: 4 });
  F.part(wing(true));
  // legs: feathered thigh, bare scaled shank, talons
  const legDraw = (far) => (L, T) => { const hp = add(H, fw, far ? -1 : 1), kn = add(hp, p.fk || [4, 6], 1), an = add(kn, sub(p.ff, p.fk || [4, 6]), 1); tube(L, [T(hp), T(kn)], [6, 4], R, { bias: far ? -0.25 : -0.05 }); tube(L, [T(kn), T(an)], [2.2, 1.8], P.beak, { bias: far ? -0.25 : 0 }); talons(L, T(an), p.grip || 0, far ? -0.2 : 0); };
  F.part(legDraw(true), { sep: R[0] });
  F.part((L, T) => { // tail feathers fanned behind the hips
    for (let i = 0; i < 4; i++) { const q = add(H, fw, -2); tube(L, [T(q), T(along(q, -40 - i * 10 - p.lean * 0.6 + (p.tail || 0), i===0||i===3?19:9))], [4, 1.4], R, { bias: 0.06 - (i & 1) * 0.08 }); } }, { sep: R[0] });
  F.part((L, T) => { // the body: a lean torso, a mantle of small feathers over the breast and shoulders
    tube(L, [T(H), T(mid(H, ch)), T(ch)], [6.4, 6, 7.4], S, { pat: (s, u) => (u > 9 ? (s > -0.2 ? 1000 + 0 : 0) : 0) });
    tube(L, [T(add(add(ch, up, -1), fw, -1.5)), T(add(add(ch, up, 2.5), fw, -1))], [7, 6], R, { bias: 0.02, pat: (s, u, x, y) => ((((x >> 1) + (y >> 1)) & 1) ? 1 : 0) });
    ball(L, T(add(H, fw, -0.5)), 4.6, 4, R, { bias: -0.04 });
  }, { sep: R[0] });
  F.part(legDraw(false), { sep: R[0], sepAll: true });
  F.part(wing(false), { sep: R[0] });
  F.part((L,T)=>{
    const a=T(ch);
    tube(L,[add(a,[-4,0]),add(a,[1,4]),add(a,[4,1])],[2,3,2],P.beak);
    ball(L,add(a,[1,4]),1.5,2,P.ember);
  });
  F.part((L, T) => { // head: a sharp face under a crest of feathers that streams back
    const h = T(hd), f = dv(90 + (p.nod || 0)), u = dv(180 + (p.nod || 0));
    seg(L, T(ch), T(nk), 3.6, 3, S);
    for (let i = 0; i < 5; i++) { const q = add(add(h, u, 2 - i * 0.6), f, -1); tube(L, [q, along(q, -100 - i * 9 + (p.hair || 0), 9 - i * 0.8), along(q, -80 - i * 14 + (p.hair || 0) * 1.5, 13 - i)], [2.6, 1.8, 0.6], R, { bias: -0.04 - (i & 1) * 0.1 }); }
    siren(L,h,p);
  }, { sep: R[0], sepAll: true });
}
function talons(L, q, grip, bias) { for (let i = -1; i <= 1; i++) { const a = [q[0] + 0.5, q[1]], b = [q[0] + 2.6 + i * 0.4 - grip * 1.4, q[1] + 1.6 + i * 1.3 + grip]; line(L, a, b, tone(P.beak, 0.6 + bias)); L.px(Math.round(b[0]) + (grip > 0.5 ? 0 : 1), Math.round(b[1]) + 1, P.claw[3]); } L.px(Math.round(q[0]) - 2, Math.round(q[1]) + 1, P.claw[3]); }
const harpy = { size: [120, 110, 60, 76], draw: (F, p) => (p.lie ? drawHarpyDead(F, p) : drawHarpy(F, p)),
  base: { hip: [0, -24], lean: 8, wa: 150, we: 20, ws: 1, nod: 0, fk: [3, 6], ff: [1, 14], grip: 0, mouth: 0, hair: 0, tail: 0 } };
const hflap = (n, dur, o = {}) => cycle(n, dur, (t) => { const a = Math.sin(t * Math.PI * 2 + 0.5); return { wa: 120 + a * 70, we: 30 - a * 30, ws: 0.7 + a * 0.3, hip: [0, -24 - a * 2.5], hair: -a * 12, tail: a * 6, ...o }; });
harpy.anims = {
  idle: { loop: true, frames: hflap(6, 5) },
  fly: { loop: true, frames: hflap(6, 3, { lean: 24 }) },
  // feathers: both wings hauled up and back, held while she screams, then flung forward: the pinions let go
  attack: { loop: false, hit: 3, frames: [[6, { wa: 200, we: 10, ws: 1, lean: -6, mouth: 1, hair: -20 }], [8, { wa: 212, we: 6, ws: 1, lean: -10, mouth: 2, hair: -24, hip: [-1, -26] }], [3, { wa: 150, we: 40, ws: 0.6, lean: 10, mouth: 2 }], [4, { wa: 70, we: 40, ws: 0.4, lean: 22, mouth: 1, hair: 16 }], [10, { wa: 60, we: 46, ws: 0.4, lean: 20, hair: 12 }], [6, { wa: 110, we: 30, lean: 10 }]] },
  // talons: she rises, knees to her chest, then drops on him feet first with the talons spread
  talon: { loop: false, hit: 2, frames: [[6, { wa: 190, we: 6, lean: -4, fk: [6, -2], ff: [6, 6], hip: [0, -28], mouth: 1 }], [8, { wa: 200, we: 4, lean: -8, fk: [7, -4], ff: [7, 4], hip: [0, -30], mouth: 2 }], [6, { wa: 220, we: -10, ws: 0.5, lean: -14, fk: [8, 4], ff: [14, 10], grip: 0, mouth: 2, hair: -30 }]] },
  dive: { loop: true, frames: [[3, { wa: 220, we: -10, ws: 0.5, lean: -14, fk: [8, 4], ff: [14, 10], mouth: 2, hair: -30 }], [3, { wa: 226, we: -14, ws: 0.5, lean: -14, fk: [8, 4], ff: [15, 9], grip: 1, mouth: 2, hair: -34 }]] },
  hurt: { loop: false, frames: [[3, { wa: 60, we: 60, ws: 0.3, lean: -18, nod: -20, mouth: 2, hair: 20 }], [6, { wa: 120, we: 20, lean: 0, mouth: 1 }]] },
  fall: { loop: true, frames: [[4, { wa: 230, we: -20, ws: 0.4, lean: -40, nod: -30, mouth: 2, fk: [5, 2], ff: [8, 8] }], [4, { wa: 240, we: -30, ws: 0.3, lean: -46, nod: -34, mouth: 2, fk: [5, 2], ff: [9, 7] }]] },
  death: { loop: false, frames: [[4, { lie: 1, lift: 3 }], [5, { lie: 1, lift: 1 }], [40, { lie: 1 }], [5, { lie: 1, fade: 0.35 }], [5, { lie: 1, fade: 0.65 }], [5, { lie: 1, fade: 0.88 }]] },
};
// lying on her back on the floor: one wing flung out, the other under her
function drawHarpyDead(F, p) {
  const R = P.feather, S = P.harpySkin, lift = p.lift || 0;
  F.part((L, T) => featherWing(L, T([-4, -4 - lift]), -60, -100, { l1: 9, l2: 11, pl: 15, n: 5, ns: 4, R, bias: -0.15, spread: 0.6 }));
  F.part((L, T) => { tube(L, [T([-12, -3]), T([0, -4 - lift]), T([8, -4 - lift])], [6, 7, 6], S); tube(L, [T([-4, -6 - lift]), T([4, -6 - lift])], [7, 7], R, { bias: 0.02 });
    tube(L, [T([-12, -3]), T([-16, -9]), T([-22, -3])], [5, 2.2, 1.6], P.beak, { bias: -0.05 }); talons(L, T([-22, -2]), 1, -0.1);
    ball(L, T([12, -4 - lift]), 3.8, 3.6, S); for (let i = 0; i < 4; i++) tube(L, [T([12, -6 - lift]), T([20 + i * 2, -2 + i])], [2.4, 0.8], R, { bias: -0.1 }); });
}

// ------------------------------------------------------------------------------------------------ the chapel cherub
// a fat marble infant with a little gilt bow, the wings standing clear of its back, lit from above. Pose: fl (wing flutter
// -1..1), draw (bowstring 0..1), y (bob), lean, aim (bow angle, 90 = level), crack
const MARBLE = ENV.marble;
// the top edge of what is on the layer takes a lighter step (a rim where the light or the moon lies)
function rimTop(L, c, keep) { for (let y = 1; y < L.h - 1; y++) for (let x = 0; x < L.w; x++) if (L.a(x, y) && !L.a(x, y - 1) && L.a(x, y + 1) && (!keep || keep(x, y))) L.px(x, y, c); }
function drawCherub(F, p) {
  const R = MARBLE, c = [0, -22 + (p.y || 0)], lean = p.lean || 0, f = dv(90 + lean), u = dv(180 + lean), fl = p.fl || 0;
  // a wing: the arm up and back from the shoulder blade, four long feathers fanned behind it, the nearest the body shortest
  const wing = (far) => (L, T) => { const s = T(add(add(c, u, 5), f, far ? -1.5 : -4.5)), a = 232 - fl * 26 + lean + (far ? -26 : 0), e = along(s, a, far ? 8 : 9), b = far ? -0.24 : 0.04;
    for (let j = 3; j >= 0; j--) { const q = mid(s, e, 1 - j * 0.26); tube(L, [q, along(q, a + 24 + j * 17, (far ? 10 : 12.5) - j * 1.8)], [4.6, 2.2], R, { bias: b - (j & 1) * 0.12, plain: true }); }
    tube(L, [s, e], [3.8, 2.8], R, { bias: b + 0.16, plain: true }); ball(L, s, 2.6, 2.4, R, { bias: b + 0.1 }); if (!far) rimTop(L, R[7]); };
  F.part(wing(true));
  F.part(wing(false), { sep: R[0] });
  F.part((L, T) => { // legs tucked under it, in the body's shade
    for (const [x, b] of [[-2, -0.3], [2, -0.1]]) { const hp = T(add(add(c, u, -5), f, x)); tube(L, [hp, add(hp, [3, 4], 1), add(hp, [1, 7], 1)], [4.4, 3.6, 3.2], R, { bias: b, plain: true }); }
  }, { sep: R[0], sepAll: true });
  F.part((L, T) => { ball(L, T(c), 5.8, 6.6, R, { bias: 0.04, rim: 0.16 }); ball(L, T(add(c, f, 1.8)), 3.4, 3.2, R, { bias: 0.08 }); }, { sep: R[0], sepAll: true });
  F.part((L, T) => { // head: round and too big, a cap of curls, a brow, a dark eye, a button nose and a pursed mouth
    const h = T(add(add(c, u, 10.5), f, 1.5)), hx = Math.round(h[0]), hy = Math.round(h[1]); ball(L, h, 5.4, 5.2, R, { bias: 0.1 });
    for (const [dx, dy] of [[-4, -2.6], [-1.6, -4.6], [1.4, -4.4], [-5, 0.4]]) { const q = [h[0] + dx, h[1] + dy]; ball(L, q, 2, 1.8, R, { bias: 0.16 }); }
    // Broken gilt nimbus, trailing laurel, and a dark cut under each curl.
    const gold=ENV.gold;
    for(let j=0;j<15;j++){
      const t=j*Math.PI/8;
      if(j===4||j===5)continue;
      const x=hx+Math.round(Math.cos(t)*7),y=hy-9+Math.round(Math.sin(t)*2);
      L.rect(x,y,2,1,gold[j>8?2:4]);
    }
    for(let j=0;j<4;j++){
      const x=hx-6+j*2,y=hy-3-Math.min(j,2);
      L.rect(x,y,2,2,R[2]);L.px(x,y-1,R[6]);
      line(L,[x,y-2],[x-3,y-4],gold[3]);
    }
    L.rect(hx - 5, hy - 2, 2, 1, R[3]); L.rect(hx - 2, hy - 3, 2, 1, R[4]);                       // the cuts between the curls
    ball(L, [h[0] + 2.6, h[1] + 2], 2.2, 1.8, R, { bias: 0.16 });                                // the cheek
    L.rect(hx + 1, hy - 2, 4, 1, R[2]); L.rect(hx-2,hy+1,3,1,R[3]); L.rect(hx-3,hy+2,2,1,R[4]);                                                          // the brow
    L.rect(hx + 2, hy - 1, 2, 2, (p.eye ?? 0) > 0.5 ? P.ember[4] : R[1]); if ((p.eye ?? 0) > 0.5) L.px(hx + 3, hy - 1, P.ember[5]);
    L.rect(hx + 5, hy, 2, 2, R[6]); L.px(hx + 6, hy + 1, R[4]);                                  // the nose
    L.rect(hx + 3, hy + 3, 2, 1, R[2]);                                                          // the mouth
  }, { sep: R[0], sepAll: true });
  F.part((L, T) => { // the bow: gilt, held well out in front on a straight arm, the string drawn back to the cheek
    const aim = p.aim ?? 90, g = add(add(c, u, 5), f, 12), gp = T(g), ax = dv(aim), nx = perp(ax), dr = p.draw || 0, G = P.beak;
    const top = add(add(gp, nx, -8.5), ax, -1.5 - dr * 1.5), bot = add(add(gp, nx, 8.5), ax, -1.5 - dr * 1.5), bend = add(gp, ax, 1);
    const nock = add(gp, ax, -3 - dr * 7); line(L, top, nock, P.silk[2]); line(L, nock, bot, P.silk[2]);
    tube(L, [T(add(add(c, u, 4.5), f, 0)), add(nock, ax, -0.5)], [3, 2.6], R, { bias: -0.1, plain: true });                    // the string hand
    tube(L, [top, add(bend, nx, -4.5), bend, add(bend, nx, 4.5), bot], [1.4, 2, 2.2, 2, 1.4], G, { bias: 0.2, plain: true });
    if (dr > 0.2) { const tip = add(nock, ax, 13), sp = unit(nock, tip); line(L, nock, tip, R[6], 1); plate(L, [add(tip, sp, 3), add(tip, perp(sp), 1.6), add(tip, perp(sp), -1.6)], R, { bias: 0.3 }); }
    const sh = T(add(add(c, u, 4), f, 3)); tube(L, [sh, add(sh, sub(gp, sh), 0.55), gp], [3.4, 3, 2.8], R, { bias: 0.12, plain: true }); ball(L, gp, 1.8, 1.8, R, { bias: 0.2 });   // the bow arm and its fist
  }, { sep: R[0], sepAll: true });
  if (p.crack) F.part((L, T) => { for (let i = 0; i < 4; i++) { const q = T([(hash(i, 2) - 0.5) * 14, -30 + p.crack * 22 * (0.4 + hash(i, 6))]); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, R[7]); } });
}
const cherub = { size: [72, 72, 36, 56], base: { fl: 0, draw: 0, y: 0, lean: 0, aim: 90, eye: 0, crack: 0 } };
cherub.draw = (F, p) => (p.rubble ? drawRubble(F, { ...p }, MARBLE, false) : drawCherub(F, p));
const cfl = (n, dur, o = {}) => cycle(n, dur, (t) => ({ fl: Math.sin(t * 6.28), y: Math.cos(t * 6.28) * 1.5, ...o }));
cherub.anims = {
  idle: { loop: true, frames: cfl(4, 5) },
  fly: { loop: true, frames: cfl(4, 4, { lean: 10 }) },
  // it lifts the bow, draws slowly to the cheek, the eyes catch light, and looses
  attack: { loop: false, hit: 4, frames: [[6, { fl: 0.5, draw: 0.2, eye: 1 }], [6, { fl: -0.5, draw: 0.5, eye: 1, lean: -4 }], [6, { fl: 0.5, draw: 0.85, eye: 1, lean: -6 }], [6, { fl: -0.3, draw: 1, eye: 1, lean: -7 }], [3, { fl: 0.6, draw: 0, eye: 1, lean: 4 }], [10, { fl: -0.6, draw: 0, lean: 2 }]] },
  hurt: { loop: false, frames: [[3, { fl: 1, lean: -14, crack: 0.4 }], [6, { fl: -0.4, lean: -4, crack: 0.9 }]] },
  fall: { loop: true, frames: [[4, { fl: 1, lean: -30, y: 2 }], [4, { fl: -1, lean: -36, y: 2 }]] },
  death: { loop: false, frames: [[4, { rubble: 0.4 }], [5, { rubble: 0.8 }], [40, { rubble: 1 }], [5, { rubble: 1, fade: 0.35 }], [5, { rubble: 1, fade: 0.65 }], [5, { rubble: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the carrion crow
// in profile, blue-black, a heavy beak; it struts and pecks on the floor, then goes for the eyes. Pose: body [x, y],
// tilt (+ head down), head (nod), beak (open), wa / we (wing raise and bend; wa < 0: folded on the side), legs (0 stand,
// 1 tucked), step (-1..1)
const MOONLIT = P.chain[4];   // the cold light on a black feather
function drawCrow(F, p) {
  const R = P.crow, B = P.beak, c = [p.bx || 0, p.by ?? -10], tl = p.tilt || 0, f = dv(90 + tl), u = dv(180 + tl);
  const fold = p.wa === undefined || p.wa < 0;
  if (!fold) F.part((L, T) => featherWing(L, T(add(add(c, u, 2), f, 1)), p.wa + 14, p.wa + p.we + 12, { l1: 5, l2: 7, pl: 12, n: 5, ns: 3, R, bias: -0.22, spread: 0.8, cw: 3 }));
  F.part((L, T) => { // legs
    for (const [s, b] of [[-1, -0.2], [1, 0]]) { const hp = T(add(c, u, -3)), st = p.step || 0, ft = p.legs ? add(hp, [-3 - p.legs, 3], 1) : [hp[0] + s * (2 + st * 1.5), hp[1] + 4.5 - Math.max(0, s * st) * 2];
      const knee=add(mid(hp,ft),[-1,0]); line(L,hp,knee,B[2]); line(L,knee,ft,B[b<0?1:3]); for (const d of [[3, 0], [2, 1], [-2, 0]]) L.px(Math.round(ft[0]) + d[0] * (p.legs ? 0.4 : 1), Math.round(ft[1]) + d[1], B[2]); line(L, ft, [ft[0] + 2, ft[1]], B[b < 0 ? 1 : 2]); }
  }, { sep: R[0] });
  F.part((L, T) => { // tail: a wedge of long feathers
    const t0 = T(add(c, f, -4)); for (let i = 0; i < 3; i++) tube(L, [t0, along(t0, -100 - tl * 0.6 + i * 9 + (p.tail || 0), 10 - i)], [3.4, 1.4], R, { bias: -0.05 - i * 0.06 });
    ball(L, T(c), 6.4, 4.4, R, { pat: (x, y, uu, v) => (v < -0.4 && uu > -0.2 ? 1 : 0) });
    rimTop(L, R[5]);   // the moon along the tail and the back
    if (fold) { const s = T(add(add(c, u, 1.5), f, 2)); tube(L, [s, along(s, -96 - tl, 6), along(s, -102 - tl, 12)], [5, 4.4, 1.6], R, { bias: 0.04, pat: (ss, uu) => (uu > 6 && ((uu | 0) & 1) ? -1 : 0) }); const bx = T(c)[0]; rimTop(L, MOONLIT, (x) => x > bx - 8); for(let i=0;i<3;i++) line(L,add(s,[-i*2,0]),add(s,[-i*2-3,2]),P.feather[4-i]); }
  }, { sep: R[0] });
  F.part((L, T) => { // head and beak
    const hd = (p.head || 0), hf = dv(90 + tl + hd), hu = dv(180 + tl + hd), h = T(add(add(c, u, 3 + hd * -0.05), f, 5));
    raven(L,h,p);
  }, { sep: R[0], sepAll: true });
  if (!fold) F.part((L, T) => featherWing(L, T(add(add(c, u, 2), f, 0)), p.wa, p.wa + p.we, { l1: 5, l2: 7, pl: 13, n: 5, ns: 3, R, bias: 0.02, spread: 0.8, cw: 3, rim: MOONLIT }), { sep: R[0] });
}
const crow = { size: [72, 60, 36, 48], draw: (F, p) => (p.lie ? drawCrowDead(F, p) : drawCrow(F, p)), base: { by: -8, tilt: 0, head: 0, beak: 0, legs: 0, step: 0, tail: 0 } };
function drawCrowDead(F, p) { F.part((L, T) => { ball(L, T([0, -3.6]), 6.4, 3.6, P.crow); featherWing(L, T([1, -5 - (p.lift || 0)]), -40, -80, { l1: 5, l2: 6, pl: 11, n: 4, ns: 3, R: P.crow, bias: 0, spread: 0.6, cw: 3 }); ball(L, T([7, -3]), 3, 2.6, P.crow); plate(L, [T([9, -4]), T([15, -2]), T([9, -2])], P.beak); line(L, T([-1, -6]), T([1, -10]), P.beak[2]); line(L, T([1, -6]), T([4, -9]), P.beak[2]); }); }
const cflap = (n, dur, o = {}) => cycle(n, dur, (t) => { const a = Math.sin(t * 6.28 + 0.4); return { by: -22 - a * 2, wa: 130 + a * 70, we: 20 - a * 30, legs: 1, tilt: 6, tail: a * 4, ...o }; });
crow.anims = {
  idle: { loop: true, frames: [[16, {}], [6, { head: 20, tilt: 4 }], [5, { head: 40, tilt: 20, by: -7 }], [6, { head: 20, tilt: 6 }], [14, { head: -10 }], [8, { head: -20, tail: 4 }]] },
  walk: { loop: true, frames: [[4, { step: 1, by: -9 }], [4, { step: 0, by: -11, legs: 0.5 }], [4, { step: -1, by: -9 }], [4, { step: 0, by: -8 }]] },
  takeoff: { loop: false, frames: [[5, { by: -6, tilt: 14, wa: 150, we: 10 }], [4, { by: -14, tilt: -10, wa: 200, we: -10, legs: 0.5 }], [4, { by: -20, tilt: 0, wa: 60, we: 40, legs: 1 }]] },
  fly: { loop: true, frames: cflap(4, 4) },
  // the stoop: it hangs, wings up and beak wide (a caw), then folds and drops beak first
  attack: { loop: false, hit: 2, frames: [[6, { by: -24, wa: 190, we: 0, legs: 1, tilt: -10, beak: 1 }], [6, { by: -25, wa: 200, we: -6, legs: 1, tilt: -14, beak: 1 }], [5, { by: -20, wa: 230, we: -20, legs: 1, tilt: 40, head: 10, beak: 0 }]] },
  dive: { loop: true, frames: [[3, { by: -20, wa: 230, we: -20, legs: 1, tilt: 40, head: 10 }], [3, { by: -20, wa: 236, we: -26, legs: 1, tilt: 42, head: 12, tail: 6 }]] },
  hurt: { loop: false, frames: [[3, { by: -12, tilt: -24, head: -30, beak: 1, wa: 160, we: 30 }], [6, { by: -10, tilt: -8 }]] },
  hurtAir: { loop: false, frames: [[3, { by: -22, tilt: -24, head: -30, beak: 1, wa: 60, we: 60, legs: 1 }], [6, { ...cflap(1, 1)[0][1] }]] },
  fall: { loop: true, frames: [[4, { by: -16, tilt: -40, head: -30, beak: 1, wa: 220, we: -20, legs: 0.5 }], [4, { by: -16, tilt: -50, head: -34, beak: 1, wa: 240, we: -30, legs: 0.5 }]] },
  death: { loop: false, frames: [[4, { lie: 1, lift: 2 }], [40, { lie: 1 }], [5, { lie: 1, fade: 0.35 }], [5, { lie: 1, fade: 0.65 }], [5, { lie: 1, fade: 0.88 }]] },
};

const KINDS = { duskbat, flitter, broodmother, vampbat, screecher, lanternbat, batswarm: swarm, gargoyle, grotesque, harpy, cherub, crow };

// ------------------------------------------------------------------------------------------------ missiles
function bakeShots(atlas, meta, preview) {
  // the brood mother's buffet: a crescent of thrown air, pale and broken, facing along its flight (8 headings)
  bakeShot(atlas, meta, preview, 'gust', 8, 40, (L, i, T) => { const a = 90 - i * 45, d = dv(a), n = perp(d), c = T([0, 0]);
    for (let s = -9; s <= 9; s++) { const t = s / 9, q = add(add(c, n, s), d, -Math.abs(t) * Math.abs(t) * 6); for (let w = 0; w < 3 - Math.abs(t) * 2; w++) { const qq = add(q, d, -w); if ((w + s) % 3 !== 2) L.rect(Math.round(qq[0]), Math.round(qq[1]), 1, 1, w === 0 ? P.bubble[4] : P.bubble[2]); } } }, { outline: false });
  // the screech: a ring of sound broadening as it goes (three widths, 8 headings)
  for (let z = 0; z < 3; z++) bakeShot(atlas, meta, preview, 'ring' + z, 8, 44, (L, i, T) => { const a = 90 - i * 45, d = dv(a), n = perp(d), c = T([0, 0]), r = 5 + z * 4;
    for (let k = -r; k <= r; k += 0.5) { const t = k / r, q = add(add(c, n, k), d, -(1 - Math.sqrt(1 - t * t)) * r * 0.6); L.px(Math.round(q[0]), Math.round(q[1]), Math.abs(t) < 0.7 ? P.violet[6] : P.violet[4]); const q2 = add(q, d, -2.5); if (Math.abs(t) < 0.8 && z > 0) L.px(Math.round(q2[0]), Math.round(q2[1]), P.violet[4]); } }, { outline: false });
  // the ember bat's burning oil: a drop that flickers as it falls, then a flame that clings to the floor
  bakeShot(atlas, meta, preview, 'oil', 3, 16, (L, i, T) => { const c = T([0, 0]); ball(L, c, 2, 2.6 + (i === 1 ? 0.4 : 0), P.ember, { bias: 0.3 }); L.px(Math.round(c[0]), Math.round(c[1]) - 3 - (i & 1), P.ember[4]); L.px(Math.round(c[0]) + (i === 2 ? 1 : -1), Math.round(c[1]) - 4, P.ember[3]); });
  bakeShot(atlas, meta, preview, 'oilfire', 4, 24, (L, i, T) => { const c = T([0, 4]); for (let j = -2; j <= 2; j++) { const h = [5, 8, 6, 9][(i + j + 4) & 3] - Math.abs(j); tube(L, [[c[0] + j * 1.6, c[1]], [c[0] + j * 1.6 + ((i + j) & 1 ? 1 : -1), c[1] - h]], [2.6, 0.6], P.ember, { bias: 0.15 - Math.abs(j) * 0.08 }); } L.rect(Math.round(c[0]) - 4, Math.round(c[1]), 9, 1, P.ember[1]); });
  // the grotesque's gout of gutter water: a heavy teardrop along its flight (8 headings), and its splash
  bakeShot(atlas, meta, preview, 'spout', 8, 20, (L, i, T) => { const d = dv(90 - i * 45), c = T([0, 0]); tube(L, [add(c, d, -5), add(c, d, -1), add(c, d, 1.5)], [1, 3.4, 4], P.bubble, { bias: 0.05 }); dot(L, add(add(c, d, 1), perp(d), -0.8), 0.6, P.bubble[5]); });
  bakeShot(atlas, meta, preview, 'splash', 3, 28, (L, i, T) => { const c = T([0, 6]); for (const s of [-1, 1]) for (let j = 0; j < 3; j++) { const q = [c[0] + s * (2 + j * 2 + i * 2), c[1] - 3 - (2 - j) * 2 + i * 2]; L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, P.bubble[3 + (j & 1)]); } L.rect(Math.round(c[0]) - 4 - i, Math.round(c[1]), 9 + i * 2, 1, P.bubble[2]); }, { outline: false });
  // a harpy's pinion, drawn at sixteen headings: quill, vane, the dark tip
  bakeShot(atlas, meta, preview, 'feather', 16, 24, (L, i, T) => { const d = dv(90 - i * 22.5), n = perp(d), c = T([0, 0]), tail = add(c, d, -5), tip = add(c, d, 5);
    plate(L, [tip, add(add(c, d, 1), n, 2), add(tail, n, 1.6), add(tail, d, -1.5), add(tail, n, -1), add(add(c, d, 1), n, -1.4)], P.feather, { bias: 0.1 }); line(L, add(tail, d, -2), tip, P.feather[6]); dot(L, tip, 0.6, P.feather[1]); });
  // the cherub's stone arrow (sixteen headings)
  bakeShot(atlas, meta, preview, 'arrow', 16, 26, (L, i, T) => { const d = dv(90 - i * 22.5), n = perp(d), c = T([0, 0]), tail = add(c, d, -6), tip = add(c, d, 6);
    line(L, tail, add(tip, d, -2), P.grot[5]); plate(L, [add(tip, d, 1), add(add(tip, d, -2.4), n, 2), add(add(tip, d, -2.4), n, -2)], P.grot, { bias: 0.2 });
    for (const s of [-1, 1]) line(L, tail, add(add(tail, d, 2), n, 1.8 * s), P.grot[4]); });
}

// ------------------------------------------------------------------------------------------------ bake
forest(KINDS.vampbat, 'vampbat');

export function bake() {
  const { atlas, meta, preview } = bakeKinds(KINDS, 'b_');
  bakeShots(atlas, meta, preview);
  bake.preview = preview;
  return { atlas, meta };
}

if (process.argv[1] && process.argv[1].endsWith('bats.mjs')) {
  const out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_beasts/', only = process.argv[2];
  const { atlas } = bake(), b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (const id of [...Object.keys(KINDS), 'shots']) if (!only || only === id) kindSheet(bake.preview, id, id, `${out}bats_${id}.png`, 3);
  if (process.argv[3]) zoom(bake.preview, only, process.argv[3].split(',').map((s) => s.split(':')).map(([a, i]) => [a, +i]), `${out}zoom.png`, 6);
  if (!only) familySheet(bake.preview, Object.keys(KINDS), `${out}bats_family.png`, 3);
}
