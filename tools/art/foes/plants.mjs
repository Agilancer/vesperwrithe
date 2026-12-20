import { forest } from './_woodland.mjs';
import {drawThistle,drawPuff,drawBramble} from './_seedpods.mjs';
// The Overgrowth: what grows in the castle and will not stay put. The mandrake, the snapjaw lily, the thorn lash, the
// walking yew, the puffball, the pitcher plant, the tumble bramble, the seed gourd, the iron flytrap, the strangler
// creeper, the shambling cap, thistledown. Atlas foe_plants; behaviour in src/foes/plants.js.
import { C, clamp, lerp, hash, bayer, add, sub, mid, unit, perp, dv, along, vlen, ball, tube, plate, sheetShade, dot, line, smear, veilAt, cycle, bakeKinds, bakeShot, kindSheet, familySheet, zoom } from './_wild.mjs';
import { FOES_BEASTS as P, ENV } from '../palette.mjs';
import { model, shape, taper, trace, stamp, despeckle, turn } from './_craft.mjs';

const VOID = C('#0e0814'), EARTH = ENV.earth;
const fadeOut = (base, n = 3, dur = 5) => Array.from({ length: n }, (_, i) => [dur, { ...base, fade: [0.35, 0.65, 0.88][i] }]);
// a leaf from base at dv angle a: a pointed oval, its midrib a step darker, lit on its upper face
function leaf(L, T, base, a, len, wid, R, bias = 0, o = {}) {
  const tip = along(base, a, len), n = perp(unit(base, tip)), pts = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(add(mid(base, tip, t), n, Math.sin(t * Math.PI) ** 0.8 * wid * (o.droop ? 1 - t * 0.3 : 1))); }
  for (let i = 8; i >= 0; i--) { const t = i / 8; pts.push(add(mid(base, tip, t), n, -(Math.sin(t * Math.PI) ** 0.8) * wid * 0.9)); }
  plate(L, pts.map(T), R, { bias, pat: (x, y) => (o.serr && hash(x, y, 2) > 0.8 ? -1 : 0) });
  line(L, T(base), T(mid(base, tip, 0.85)), R[Math.max(0, Math.round((R.length - 1) * clamp(0.45 + bias, 0, 1)) - 1)]);
}
// a curved stem: from a, leaving at angle a0, bending by bend over its length, n links; returns the points
function stemPts(a, a0, len, bend, n = 6, wave = 0, ph = 0) { const pts = [a]; let q = a, ang = a0; for (let i = 0; i < n; i++) { ang += bend / n + Math.sin(ph + i * 1.3) * wave; q = along(q, ang, len / n); pts.push(q); } return pts; }
// thorns along a stem: little hooked spikes on alternate sides
function thorns(L, T, pts, R, every = 2, size = 2.6) { for (let i = 1; i < pts.length - 1; i += every) { const u = unit(pts[i - 1], pts[i + 1]), n = perp(u), s = i % 4 < 2 ? 1 : -1, b = pts[i], t = add(add(b, n, s * size), u, size * 0.5); line(L, T(b), T(t), R[R.length - 2]); L.px(Math.round(T(t)[0]), Math.round(T(t)[1]), R[R.length - 1]); } }
// a screaming face: two hollow eyes and a hollow round mouth cut into a root or a cap
function face(L, c, s, open, eyeC = VOID) { L.rect(Math.round(c[0] - s * 1.6), Math.round(c[1] - s), 2, 2, eyeC); L.rect(Math.round(c[0] + s * 0.8), Math.round(c[1] - s), 2, 2, eyeC); if (open > 0.1) L.ellipse(c[0], c[1] + s * 1.2, s * 0.6 + open * s * 0.3, s * 0.4 + open * s * 0.8, VOID); else L.rect(Math.round(c[0] - s * 0.6), Math.round(c[1] + s), Math.round(s * 1.4), 1, VOID); }
// a mound of soil the thing sits in
const soil = (L, T, w, h = 3) => ball(L, T([0, 0]), w, h, EARTH, { bias: 0.3, pat: (x, y) => (hash(x >> 1, y, 4) > 0.75 ? -1 : 0) });

// ------------------------------------------------------------------------------------------------ the mandrake
// a tuft of leaves in the soil; near him it hauls itself out, a pale forked root with a face, and screams.
// Pose: up (how far out, 0..1), mouth, shake, sway, lean, wilt
function drawMandrake(F, p) {
  const R = P.root, up = p.up || 0, sh = p.shake ? (p.shake & 1 ? 1 : -1) : 0, by = -up * 18, c = [sh, by - 9];
  F.part((L, T) => {
    if (up > 0.05) { // the root body: fat tuber, two root legs, two root arms thrown up
      for (const s of [-1, 1]) { const hip = add(c, [s * 3, 6]), ft = [s * (5 + up * 2) + sh, Math.min(0, by + 4)]; tube(L, [T(hip), T(mid(hip, ft, 0.5)), T(ft)], [4, 3, 1.4], R, { bias: s < 0 ? -0.2 : 0 }); }
      for (const s of [-1, 1]) { const sh0 = add(c, [s * 5, -3]), hd = add(sh0, dv(s * (120 + (p.mouth || 0) * 30) + (s < 0 ? 0 : 0)), 7 * up); tube(L, [T(sh0), T(hd)], [2.6, 1.2], R, { bias: s < 0 ? -0.2 : 0.02 }); for (let i = 0; i < 2; i++) line(L, T(hd), T(add(hd, dv(s * (150 + i * 30)), 2.6)), R[2]); }
      ball(L, T(c), 7.4, 9, R, { bias: 0.04, pat: (x, y, u, v) => ((x * 3 + y) % 9 === 0 ? -1 : 0) });
      face(L, T(add(c, [1, 0])), 2.4, p.mouth || 0);
    }
    // the crown of leaves on its head (or all that shows when it is under)
    const top = up > 0.05 ? add(c, [0, -8]) : [0, -2];
    for (let i = 0; i < 5; i++) { const a = 180 + (i - 2) * 26 + (p.sway || 0) * 6 + sh * 4 - (p.wilt || 0) * (i - 2) * 18; leaf(L, T, top, a + (p.wilt || 0) * (i < 2 ? -50 : 50), 10 - Math.abs(i - 2) * 1.4, 2.6, P.leaf, (i & 1) ? -0.1 : 0.08); }
  });
  F.part((L, T) => soil(L, T, 9 + up * 2, 3 + up * 1.5), { sep: EARTH[0] });
}
const mandrake = { size: [70, 80, 35, 64], base: { up: 0, mouth: 0, shake: 0, sway: 0 }, draw: (F, p) => drawMandrake(F, p) };
mandrake.anims = {
  idle: { loop: true, frames: [[14, { sway: 0 }], [10, { sway: 1 }], [14, { sway: 0 }], [10, { sway: -1 }]] },
  // it heaves itself out of the soil, throws its arms up, and screams with its whole body shaking
  attack: { loop: false, hit: 4, frames: [[5, { up: 0.15, shake: 1 }], [5, { up: 0.3, shake: 2 }], [5, { up: 0.6, shake: 1 }], [6, { up: 0.9, mouth: 0.4 }], [4, { up: 1, mouth: 1, shake: 1 }], [4, { up: 1, mouth: 1, shake: 2 }], [4, { up: 1, mouth: 1, shake: 1 }], [4, { up: 1, mouth: 1, shake: 2 }], [8, { up: 1, mouth: 0.3 }]] },
  sink: { loop: false, frames: [[5, { up: 0.7 }], [5, { up: 0.4 }], [5, { up: 0.15 }], [6, { up: 0 }]] },
  upIdle: { loop: true, frames: [[10, { up: 1, mouth: 0.1 }], [8, { up: 1, sway: 1 }], [10, { up: 1, mouth: 0.1, shake: 1 }], [8, { up: 1, sway: -1 }]] },
  // up already: it draws a breath and screams again
  shriek: { loop: false, hit: 2, frames: [[8, { up: 1, mouth: 0.3, sway: -1 }], [4, { up: 1, mouth: 0.7, shake: 1 }], [4, { up: 1, mouth: 1, shake: 1 }], [4, { up: 1, mouth: 1, shake: 2 }], [4, { up: 1, mouth: 1, shake: 1 }], [4, { up: 1, mouth: 1, shake: 2 }], [8, { up: 1, mouth: 0.3 }]] },
  hurt: { loop: false, frames: [[3, { up: 0, sway: 2, shake: 1 }], [6, {}]] },
  hurtUp: { loop: false, frames: [[3, { up: 1, mouth: 1, shake: 1 }], [5, { up: 1, mouth: 0.3 }]] },
  death: { loop: false, frames: [[5, { up: 0.6, mouth: 1, wilt: 0.5 }], [5, { up: 0.2, wilt: 1 }], [24, { up: 0, wilt: 1 }], ...fadeOut({ up: 0, wilt: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the snapjaw lily
// a lily bulb on a long stalk out of a clump of leaves: it draws back, then the head shoots out on the stalk and bites.
// Pose: hx, hy (the head's place), jaw (0 shut .. 1 wide), sway
function drawSnapper(F, p) {
  const S = P.stem, H = P.petal, hd = [p.hx ?? 6, p.hy ?? -34], jaw = p.jaw || 0;
  F.part((L, T) => { for (let i = 0; i < 4; i++) leaf(L, T, [0, -1], 180 + (i - 1.5) * 40 + (p.sway || 0) * 4, 12 - Math.abs(i - 1.5) * 2, 3.4, P.leaf, i & 1 ? -0.12 : 0.04); });
  F.part((L, T) => {
    // the stalk bows from the clump to the head
    const a = [0, -4], m1 = [hd[0] * 0.2 - 4 + (p.sway || 0) * 2, lerp(a[1], hd[1], 0.4) - 2], m2 = [hd[0] * 0.65, lerp(a[1], hd[1], 0.85)];
    tube(L, [T(a), T(m1), T(m2), T(hd)], [5, 4, 3.4, 3], S, { bias: 0.02 }); thorns(L, T, [a, m1, m2, hd], S, 1, 2);
    // the head: two fleshy jaw lobes hinged at the stalk, the lower one dropping as the upper one lifts; pale teeth
    // along both rims, a dark throat between them
    const ha = 90 + (p.ha || 0), op = jaw * 30;
    const lobe = (ang, side, bias) => { const tip = along(hd, ang, 15), u = unit(hd, tip), n = perp(u), pts = [];
      for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(add(mid(hd, tip, t), n, side * Math.sin(t * Math.PI) ** 0.7 * 6.4 * (1 - t * 0.25))); }
      pts.push(add(mid(hd, tip, 0.5), n, side * 0.6));
      plate(L, pts.map(T), H, { bias, pat: (x, y) => (hash(x >> 1, y >> 1, 9) > 0.86 ? -1 : 0) });
      line(L, T(hd), T(add(tip, n, side * 0.4)), H[H.length - 1]);
      for (let i = 1; i <= 4; i++) { const q = add(mid(hd, tip, 0.2 + i * 0.17), n, side * 0.2); line(L, T(q), T(add(q, n, -side * 2.4)), P.tusk[3]); } };
    if (jaw > 0.25) { const th = T(along(hd, ha, 5)); L.ellipse(th[0], th[1], 3.4, 1 + jaw * 3, VOID); }
    lobe(ha - 4 - op * 0.7, 1, -0.18);
    lobe(ha + 4 + op, -1, 0.1);
    ball(L, T(along(hd, ha + 180, 2)), 3.4, 3.2, S, { bias: 0.05 });
  }, { sep: S[0] });
}
const snapper = { size: [130, 90, 40, 76], base: { hx: 6, hy: -34, jaw: 0, sway: 0, ha: 0 }, draw: (F, p) => drawSnapper(F, p) };
snapper.anims = {
  idle: { loop: true, frames: cycle(4, 8, (t) => ({ hx: 6 + Math.sin(t * 6.28) * 3, hy: -34 + Math.cos(t * 6.28) * 2, sway: Math.sin(t * 6.28), jaw: t > 0.6 ? 0.2 : 0, ha: Math.sin(t * 6.28) * 10 })) },
  // it draws its head back low with the jaws gaping, then the stalk straightens and the head flies out to snap
  attack: { loop: false, hit: 3, frames: [[6, { hx: -4, hy: -28, jaw: 0.6, ha: 20, sway: -2 }], [6, { hx: -8, hy: -24, jaw: 1, ha: 24, sway: -3 }], [3, { hx: 40, hy: -30, jaw: 1, ha: -4 }], [4, { hx: 66, hy: -26, jaw: 0, ha: -8 }], [10, { hx: 62, hy: -26, jaw: 0, ha: -6 }], [6, { hx: 30, hy: -32, jaw: 0.2 }], [6, { hx: 10, hy: -34 }]] },
  hurt: { loop: false, frames: [[3, { hx: -2, hy: -30, jaw: 1, ha: 40, sway: -3 }], [6, {}]] },
  death: { loop: false, frames: [[5, { hx: 4, hy: -24, jaw: 1, ha: 60 }], [5, { hx: 12, hy: -12, jaw: 0.6, ha: 100 }], [24, { hx: 16, hy: -6, jaw: 0.4, ha: 120 }], ...fadeOut({ hx: 16, hy: -6, jaw: 0.4, ha: 120 })] },
};

// ------------------------------------------------------------------------------------------------ the thorn lash
// a black-green bramble coiled up out of the floor; it rears back and lashes out flat along the floor and at his knees.
// Pose: lash (0 coiled .. 1 full out), rear (drawn back), ph (sway)
function drawThorn(F, p) {
  const R = P.thorn, S = P.stem, ls = p.lash || 0, rr = p.rear || 0;
  F.part((L, T) => soil(L, T, 10, 3), {});
  F.part((L, T) => {
    for (let k = 0; k < 2; k++) {   // two canes: a short one that stays, and the lash
      const lash = k === 1, len = lash ? lerp(36, 80, ls) : 22, a0 = lash ? lerp(176 + rr * 30, 98, ls) : 160, bend = lash ? lerp(-130 - rr * 70, -10, ls) : -110;
      const pts = stemPts([k ? 2 : -3, -2], a0, len, bend, 9, lash ? lerp(0.12, 0.02, ls) : 0.1, (p.ph || 0) + k);
      tube(L, pts.map(T), pts.map((_, i) => lerp(lash ? 6 : 4.4, 1.8, i / pts.length)), S, { bias: k ? 0.02 : -0.15 });
      // A pair of interlaced stems. Attach every barb to the current curve.
      const side=(i)=>perp(unit(pts[Math.max(0,i-1)],pts[Math.min(i+1,pts.length-1)]));
      const strand=pts.map((q,i)=>T(add(q,side(i),Math.sin(i*1.65)*2)));
      tube(L,strand,strand.map((_,i)=>2.5-i*.13),R,{bias:.16});
      for(let i=2;i<pts.length;i+=2){
        const v=side(i),d=unit(pts[i-1],pts[i]),q=pts[i];
        for(const s of [-1,1]){
          const a=T(add(q,v,s*1.2)),b=T(add(add(q,v,s*(lash?5:4)),d,-2));
          plate(L,[a,b,T(add(q,d,2))],R,{bias:.14});
          line(L,a,b,P.tusk[2]);
        }
        if(lash&&i<7){
          const a=T(add(q,v,i===4?-3:3));
          ball(L,a,2.4,2.6,P.vamp,{bias:.13});
          line(L,add(a,[-1,-1]),add(a,[0,-1]),P.pink[4]);
        }
      }
      if(lash){
        const end=pts.at(-1),d=unit(pts.at(-2),end);
        for(const s of [-1,1])tube(L,[T(add(end,d,-4)),T(add(end,perp(d),s*3)),T(add(end,d,3))],[3,2,1],P.tusk);
      }
    }
    for (let i = -2; i <= 2; i++) leaf(L, T, [i*3, -3], 180+i*35, 10-(i&1)*3, 2.6, P.leaf, -.08);
  }, { sep: S[0] });
}
const thornvine = { size: [130, 80, 30, 66], base: { lash: 0, rear: 0, ph: 0 }, draw: (F, p) => drawThorn(F, p) };
thornvine.anims = {
  idle: { loop: true, frames: cycle(4, 8, (t) => ({ ph: t * 6.28 })) },
  attack: { loop: false, hit: 3, frames: [[6, { rear: 0.5, ph: 0 }], [6, { rear: 1, ph: 0.5 }], [3, { lash: 0.6, rear: 0.2 }], [4, { lash: 1 }], [8, { lash: 0.95 }], [6, { lash: 0.5 }], [6, { lash: 0.15 }]] },
  hurt: { loop: false, frames: [[3, { rear: 1, ph: 2 }], [6, {}]] },
  death: { loop: false, frames: [[5, { lash: 0.3, rear: 0.4, ph: 3 }], [24, { lash: 0.6, ph: 4 }], ...fadeOut({ lash: 0.6, ph: 4 })] },
};

// ------------------------------------------------------------------------------------------------ the walking yew
// a squat old yew that walks on its roots, two great boughs for arms; it lifts them and brings them down like clubs.
// Pose: step (gait phase), arms (0 down .. 1 overhead), slam, lean, fall (dying)
function drawTreant(F, p) {
  const z = 1.45, B = P.bark, lean = p.lean || 0, fall = p.fall || 0, up = dv(180 - lean - fall * 80), fw = perp(up), base = [fall * -6 * z, (-12 + fall * 6) * z], top = add(base, up, 30 * z);
  const g = p.step ?? null;
  const root = (s, far) => (L, T) => { const ph = g === null ? 0 : Math.sin(g * 6.28 + (s > 0 ? 0 : Math.PI)), hip = add(base, fw, s * 5 * z), ft = [(s * 9 + ph * 5 - fall * 10) * z, -Math.max(0, ph) * 4 * z]; const pts = [hip, mid(hip, ft, 0.5), ft, add(ft, [s * 5 * z, 0.5])]; tube(L, pts.map(T), [7 * z, 5 * z, 3.4 * z, 1.6 * z], B, { bias: far ? -0.25 : 0 }); };
  const bough = (s, far) => (L, T) => { const sh = add(top, up, -8 * z), a = lerp(s > 0 ? 40 : 10, 190, p.arms || 0) + (p.slam || 0) * -150 + lean, el = along(sh, a + 10 * s, 13 * z), hand = along(el, a - 20, 12 * z); tube(L, [T(sh), T(el), T(hand)], [7 * z, 5 * z, 3.4 * z], B, { bias: far ? -0.25 : 0.02 }); for (let i = 0; i < 3; i++) { const tw = along(hand, a - 20 + (i - 1) * 35, 5 * z); tube(L, [T(hand), T(tw)], [2.4 * z, 1.2 * z], B, { bias: far ? -0.3 : 0 }); leaf(L, T, tw, a - 20 + (i - 1) * 50, 6 * z, 2.6 * z, P.leaf, far ? -0.3 : -0.05); } };
  F.part(bough(-1, true)); F.part(root(-1, true), { sep: B[0] });
  F.part((L, T) => {
    tube(L, [T(base), T(mid(base, top)), T(top)], [17 * z, 15 * z, 12 * z], B, { bias: 0.02, pat: (s, u, x) => (((x + (u | 0)) % 6 === 0) ? -1 : Math.abs(s) > 0.75 ? -1 : 0) });
    // the crown: a dark heap of yew needles over the trunk
    for (let i = 0; i < 5; i++) ball(L, T(add(add(top, up, (4 + (i % 2) * 4) * z), fw, (i - 2) * 4.4 * z)), 7 * z, 5.6 * z, P.leaf.slice(0, 6), { bias: 0.02 - Math.abs(i - 2) * 0.05, pat: (x, y) => (hash(x >> 1, y >> 1, i) > 0.7 ? -1 : 0) });
    // the face in the bark: two knot-hole eyes with an ember in each, a split for a mouth that gapes as it strikes
    const fc = T(add(add(top, up, -9 * z), fw, 4 * z)), fx = Math.round(fc[0]), fy = Math.round(fc[1]);
    L.rect(fx - 2, fy - 1, 4, 3, VOID); L.rect(fx + 5, fy - 1, 4, 3, VOID); L.rect(fx - 1, fy, 2, 1, P.ember[3]); L.rect(fx + 6, fy, 2, 1, P.ember[3]);
    L.rect(fx - 1, fy + 6, 8, 1 + Math.round((p.slam || p.arms || 0) * 3), VOID);
  }, { sep: B[0] });
  F.part(root(1, false), { sep: B[0] }); F.part(bough(1, false), { sep: B[0] });
  if (p.dust) F.part((L, T) => { for (let i = 1; i <= 3; i++) ball(L, T([(14 + i * 6 * p.dust) * z, -1.4 - i * 0.6]), 3.4, 2.4, EARTH, { bias: 0.35 }); });
}
const treant = { size: [180, 150, 90, 130], base: { arms: 0, slam: 0, lean: 0 }, draw: (F, p) => drawTreant(F, p) };
treant.anims = {
  idle: { loop: true, frames: [[16, { lean: 0 }], [12, { lean: -3, arms: 0.05 }], [16, { lean: 0 }]] },
  walk: { loop: true, frames: cycle(6, 6, (t) => ({ step: t, lean: Math.sin(t * 12.56) * 3, arms: 0.1 })), speed: 0.4 },
  // the boughs come up over its crown with a creak, hang there, and come down together
  attack: { loop: false, hit: 3, frames: [[8, { arms: 0.5, lean: -6 }], [8, { arms: 0.9, lean: -10 }], [10, { arms: 1, lean: -12 }], [3, { arms: 1, slam: 1, lean: 12, dust: 0.6 }], [12, { arms: 1, slam: 1, lean: 14, dust: 1.2 }], [10, { arms: 0.3, lean: 4 }]] },
  hurt: { loop: false, frames: [[3, { lean: -10, arms: 0.4 }], [8, {}]] },
  death: { loop: false, frames: [[6, { lean: -10, arms: 0.6 }], [6, { fall: 0.4, arms: 0.4 }], [6, { fall: 0.8 }], [30, { fall: 1 }], ...fadeOut({ fall: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the puffball
// a fat pale puffball in a ring of grass: it swells and bursts in a choking cloud, slumps flat, and slowly fills again.
// Pose: sw (swell, -1 slumped .. 1.4 about to burst), burst

const sporepod = { size: [60, 60, 30, 46], base: { sw: 0 }, draw: (F, p) => drawPuff(F, p) };
sporepod.anims = {
  idle: { loop: true, frames: [[20, { sw: 0 }], [20, { sw: 0.06 }]] },
  attack: { loop: false, hit: 5, frames: [[6, { sw: 0.3 }], [6, { sw: 0.6 }], [5, { sw: 0.9 }], [4, { sw: 1.1 }], [3, { sw: 1.3 }], [3, { burst: 1 }], [40, { burst: 1 }]] },
  grow: { loop: false, frames: [[30, { sw: -0.6 }], [30, { sw: -0.4 }], [30, { sw: -0.2 }], [20, { sw: 0 }]] },
  hurt: { loop: false, frames: [[3, { sw: -0.2 }], [5, { sw: 0.1 }]] },
  death: { loop: false, frames: [[3, { burst: 1 }], [20, { burst: 1 }], ...fadeOut({ burst: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the pitcher plant
// a tall jug of a plant, red-veined, its lid on a hinge: the lid lifts, the jug tilts back, and it spits a gob of acid.
// Pose: lid (0 shut .. 1 open), tilt (degrees back), sway
function drawPitcher(F, p) {
  const R = P.violet, tl = (p.tilt || 0) + (p.sway || 0) * 3, base = [0, -3], up = dv(180 - tl), fw = perp(up), top = add(base, up, 34);
  F.part((L, T) => { for (let i = 0; i < 3; i++) leaf(L, T, [(i - 1) * 3, -2], 180 + (i - 1) * 64, 15, 3.6, P.leaf, i === 1 ? 0.04 : -0.12); });
  F.part((L, T) => {
    const pts = [base, add(base, up, 7), add(base, up, 15), add(base, up, 24), add(base, up, 30), top];
    tube(L, pts.map(T), [9, 17, 16, 9, 10, 13], R, { bias: 0.02, pat: (s, u) => (Math.abs(Math.abs(s) - 0.45) < 0.08 && u > 3 && u < 26 ? P.slag[3] : 0) });
    // the rim and the open throat; acid gleams in it when the lid lifts
    const rim = T(top); L.ellipse(rim[0], rim[1], 6.4, 2.2, R[5]); L.ellipse(rim[0], rim[1] + 0.4, 4.6, 1.2, VOID); if ((p.lid || 0) > 0.3) L.rect(Math.round(rim[0]) - 2, Math.round(rim[1]), 4, 1, P.acid[4]);
    // the lid on its hinge at the back of the rim
    const hinge = add(top, fw, -5), la = lerp(92, 205, p.lid || 0) - tl;
    leaf(L, T, hinge, la, 13, 5, R, 0.1);
  }, { sep: R[0] });
}
const pitcher = { size: [80, 90, 40, 80], base: { lid: 0, tilt: 0, sway: 0 }, draw: (F, p) => drawPitcher(F, p) };
pitcher.anims = {
  idle: { loop: true, frames: [[14, { sway: 0 }], [10, { sway: 1, lid: 0.1 }], [14, { sway: 0 }], [10, { sway: -1 }]] },
  attack: { loop: false, hit: 3, frames: [[6, { lid: 0.5 }], [6, { lid: 1, tilt: -6 }], [6, { lid: 1, tilt: -14 }], [3, { lid: 1, tilt: 14 }], [8, { lid: 0.8, tilt: 8 }], [8, { lid: 0.2 }]] },
  hurt: { loop: false, frames: [[3, { tilt: -12, lid: 0.6 }], [6, {}]] },
  death: { loop: false, frames: [[5, { tilt: -20, lid: 1 }], [5, { tilt: -50, lid: 1 }], [24, { tilt: -70, lid: 1 }], ...fadeOut({ tilt: -70, lid: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the tumble bramble
// a ball of dead thorny canes that bounds along the floor at him. Pose: spin (0..1, the canes drawn afresh at each
// turn), sq (squash on landing)

const bramble = { size: [56, 56, 28, 44], base: { spin: 0, sq: 0 }, draw: (F, p) => drawBramble(F, p) };
bramble.anims = {
  idle: { loop: true, frames: cycle(6, 4, (t) => ({ spin: t })) },
  land: { loop: false, frames: [[3, { sq: 1, spin: 0 }], [3, { sq: 0.4, spin: 0.08 }]] },
  hurt: { loop: false, frames: [[3, { sq: 0.6, spin: 0.5 }], [5, { spin: 0.6 }]] },
  death: { loop: false, frames: [[4, { sq: 1.2 }], [16, { sq: 1.6, fade: 0.2 }], ...fadeOut({ sq: 1.6 }, 3, 4)] },
};

// ------------------------------------------------------------------------------------------------ the seed gourd
// a squat gourd on a stem that turns its mouth to him and spits hard seeds. Pose: aim (0 level .. 4 straight up, the
// mouth's heading in steps of 22.5 degrees), puff (the cheeks swell), recoil
function drawGourd(F, p) {
  const R = P.cap.length ? P.bark : P.bark, G = P.leaf, a = 90 + (p.aim || 0) * 22.5 - (p.recoil || 0) * 8, c = [0 - (p.recoil || 0) * 1.6, -14];
  F.part((L, T) => { for (let i = 0; i < 4; i++) leaf(L, T, [(i - 1.5) * 4, -1], 180 + (i - 1.5) * 36, 9, 2.6, G, i & 1 ? -0.12 : 0.02); tube(L, [T([0, -2]), T([0, -8])], [3, 3], P.stem, {}); });
  F.part((L, T) => {
    ball(L, T(c), 8 + (p.puff || 0), 7.4 + (p.puff || 0) * 0.6, P.spore.slice(1), { bias: 0.02, pat: (x, y, u, v) => (Math.abs(u) < 0.08 || Math.abs(u - 0.5) < 0.06 || Math.abs(u + 0.5) < 0.06 ? -1 : 0) });
    const m = along(c, a, 7), m2 = along(c, a, 11); tube(L, [T(m), T(m2)], [5.4, 4.4], P.spore.slice(1), { bias: 0.08 }); const hole = T(along(c, a, 11.6)); L.ellipse(hole[0], hole[1], 1.6, 1.6, VOID);
    line(L, T(add(c, [-1, -7])), T(add(c, [2, -11])), P.stem[3], 2);
  }, { sep: P.spore[0] });
}
const seedspitter = { size: [60, 60, 30, 46], base: { aim: 0, puff: 0, recoil: 0 }, draw: (F, p) => drawGourd(F, p) };
seedspitter.anims = { idle: { loop: true, frames: [[16, {}], [12, { puff: 0.3 }]] } };
for (let i = 0; i <= 4; i++) { seedspitter.anims['aim' + i] = { loop: false, frames: [[6, { aim: i, puff: 0.6 }], [6, { aim: i, puff: 1.2 }]] }; seedspitter.anims['fire' + i] = { loop: false, frames: [[3, { aim: i, recoil: 1 }], [8, { aim: i, recoil: 0.4 }]] }; }
Object.assign(seedspitter.anims, { hurt: { loop: false, frames: [[3, { puff: -0.6, recoil: 1 }], [6, {}]] }, death: { loop: false, frames: [[4, { puff: 1.6 }], [20, { puff: -1.4, aim: -1 }], ...fadeOut({ puff: -1.4, aim: -1 })] } });

// ------------------------------------------------------------------------------------------------ the iron flytrap
// a flytrap the size of a man trap laid flat in the floor, jaws open and rimmed with spines: it springs shut on whatever
// steps in. Pose: shut (0 flat open .. 1 closed upright), chew
function drawTrap(F, p) {
  const R = P.leaf, Rr = P.petal, sh = p.shut || 0;
  F.part((L, T) => soil(L, T, 18, 2.6));
  F.part((L, T) => {
    for (const s of [-1, 1]) {   // each jaw a lobe hinged at the middle: flat on the floor open, upright shut
      const a = s * lerp(88, 4, sh) + 180 * (sh > 0 ? 0 : 0), hinge = [0, -1.6], tip = along(hinge, 180 + s * lerp(88, 6, sh) * -1 * -1 - 180 + 180 - (s > 0 ? 0 : 0), 0); void a; void tip;
      const ang = s > 0 ? lerp(92, 176, sh) : lerp(-92, -176, sh), end = along(hinge, ang, 17), n = perp(unit(hinge, end)), pts = [];
      for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push(add(mid(hinge, end, t), n, Math.sin(t * Math.PI) * 5.4 * (s > 0 ? -1 : 1))); }
      pts.push(end); plate(L, pts.map(T), R, { bias: s > 0 ? 0.08 : -0.12 }); L.poly([T(hinge), ...pts.slice(1, 6).map((q) => T(mid(q, hinge, 0.35)))], Rr[s > 0 ? 3 : 2]);
      for (let i = 1; i < 6; i++) { const q = pts[i], sp = add(q, n, (s > 0 ? -1 : 1) * 3.4); line(L, T(q), T(sp), P.tusk[s > 0 ? 3 : 2]); }
    }
    if (p.chew) { const q = T([0, -12]); L.px(Math.round(q[0]), Math.round(q[1]), P.leaf[7]); }
  }, { sep: R[0] });
}
const flytrap = { size: [80, 60, 40, 46], base: { shut: 0 }, draw: (F, p) => drawTrap(F, p) };
flytrap.anims = {
  idle: { loop: true, frames: [[20, { shut: 0 }], [14, { shut: 0.04 }]] },
  // a foot on it: the lobes twitch, twice, before they spring
  tense: { loop: false, frames: [[4, { shut: 0.14 }], [4, { shut: 0.02 }], [4, { shut: 0.18 }], [4, { shut: 0.06 }]] },
  attack: { loop: false, hit: 1, frames: [[2, { shut: 0.5 }], [3, { shut: 1 }], [30, { shut: 1, chew: 1 }], [20, { shut: 0.96 }], [6, { shut: 0.6 }], [6, { shut: 0.25 }], [6, { shut: 0 }]] },
  hurt: { loop: false, frames: [[3, { shut: 0.3 }], [6, {}]] },
  death: { loop: false, frames: [[5, { shut: 0.6 }], [24, { shut: 0.2 }], ...fadeOut({ shut: 0.2 })] },
};

// ------------------------------------------------------------------------------------------------ the strangler creeper
// a mass of creeper hanging from the vault, its tendrils curled up into it; when he passes under they drop and grope
// for him, then haul back up. The frame's foot (y = 0) is the vault it hangs from: everything hangs below it.
// Pose: reach (0 curled .. 1 all the way down), grab (tendrils closed), sway
function drawCreeper(F, p) {
  const R = P.leaf, S = P.stem, rc = p.reach || 0, sw = p.sway || 0;
  F.part((L, T) => {
    for (let k = 0; k < 4; k++) { // the tendrils: from the clump down, curling at the tip
      const x0 = (k - 1.5) * 5, len = lerp(10, 58 + (k & 1) * 10, rc), pts = stemPts([x0, 10], 0 + (k - 1.5) * lerp(30, 6, rc) + sw * 4, len, (k & 1 ? 1 : -1) * Math.min(rc < 0.15 ? 260 : 130, lerp(260, 40, rc) * (p.grab ? 1.4 : 1)), 8, 0.04, k + sw);
      tube(L, pts.map(T), pts.map((_, i) => lerp(3.4, 1.2, i / pts.length)), S, { bias: (k & 1) ? -0.15 : 0.02 });
      for (let i = 2; i < pts.length; i += 3) leaf(L, T, pts[i], (i & 2 ? 60 : -60), 5, 1.8, R, (k & 1) ? -0.2 : 0);
    }
  });
  F.part((L, T) => { for (let i = 0; i < 6; i++) leaf(L, T, [(i - 2.5) * 4, 1], 0 + (i - 2.5) * 22 + sw * 5, 12 - Math.abs(i - 2.5) * 1.6, 3.6, R, (i & 1) ? -0.1 : 0.06, { serr: true }); ball(L, T([0, 4]), 9, 5, P.leaf.slice(0, 6), { bias: -0.05, pat: (x, y) => (hash(x >> 1, y >> 1, 3) > 0.7 ? -1 : 0) }); }, { sep: R[0] });
}
// it hangs down from its anchor: its frame's foot row is at the vault, so it must not be cut below the foot
const creeper = { size: [80, 100, 40, 10], clip: false, base: { reach: 0, grab: 0, sway: 0 }, draw: (F, p) => drawCreeper(F, p) };
creeper.anims = {
  idle: { loop: true, frames: cycle(4, 10, (t) => ({ sway: Math.sin(t * 6.28) })) },
  attack: { loop: false, hit: 2, frames: [[6, { reach: 0.1, sway: 1 }], [4, { reach: 0.6 }], [4, { reach: 1 }], [10, { reach: 1, grab: 1 }], [6, { reach: 0.6, grab: 1 }], [6, { reach: 0.25, grab: 1 }], [6, { reach: 0 }]] },
  hurt: { loop: false, frames: [[3, { reach: 0.2, sway: 2 }], [6, {}]] },
  death: { loop: false, frames: [[5, { reach: 0.7, sway: 2 }], [24, { reach: 0.8, grab: 1 }], ...fadeOut({ reach: 0.8, grab: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the shambling cap
// A toadstool as tall as his chest that has pulled itself out of the cellar's muck: a broad blood-red cap pocked with
// raised pale warts, its brim turned down over dark, even gills with one lit lip; pale fungal flesh below: a fibrous
// stalk with a torn ring of skin, the face in the stalk under the gills (two hollows and a mouth), two stubby root-arms,
// and the foot split into two bulbous legs that end in a fringe of rootlets. It walks contact, pass, contact, pass:
// each planted foot is drawn 2.7 px further back every frame (the clip's speed), the stalk drops a pixel as a foot
// lands, the arms swing against the legs, and the heavy cap swings 2 px and 6 degrees a beat behind. It rears, bows
// sharply (the cap trailing the snap) and puffs spores from under the brim. Drawn with the craft (_craft.mjs): each
// piece an outline modelled in its own ramp, the warts and gills hand-placed on the cap. Pose: walk (the frame of the
// walk, 0..3), bow (the cap tipped forward, - back), puff, wilt (dying: the stalk buckles), lag (the cap's own swing,
// px), tip (the cap's own tilt, deg)
const FLESH = P.gill;   // pale, a little pink: the flesh of a fungus
// the walk's feet ([x, lift] near, far) and body: contact, pass, contact, pass; planted feet step back 2.7 px a frame
const SHROOM_WALK = [
  { near: [2.7, 0], far: [-2.7, 0], hip: 1, arm: -1, lag: 2, tip: 6 },
  { near: [0, 0], far: [0.4, 3.2], hip: 0, arm: 0, lag: -1, tip: -6 },
  { near: [-2.7, 0], far: [2.7, 0], hip: 1, arm: 1, lag: 2, tip: 6 },
  { near: [0.4, 3.2], far: [0, 0], hip: 0, arm: 0, lag: -1, tip: -6 },
];
function drawShroom(F, p) {
  const C0 = P.cap, G = P.gill, St = FLESH, bow = p.bow || 0, wilt = p.wilt || 0, T = (q) => F.P(q), floor = Math.round(F.P([0, -0.5])[1]);
  const W = p.walk === undefined ? null : SHROOM_WALK[p.walk], drop = W ? W.hip : 0, lag = (p.lag || 0) + (W ? W.lag : 0), tipW = (p.tip || 0) + (W ? W.tip : 0);
  const base = [0, -13 + drop + wilt * 3], neck = [bow * 5 + wilt * 4, -32 + drop + Math.max(0, bow) * 3 + wilt * 10], top = [neck[0] + bow * 2 + lag, neck[1] - 2];
  const lean = Math.atan2(neck[0] - base[0], base[1] - neck[1]) * 180 / Math.PI;   // how far the stalk leans (deg): the ring and the face turn with it
  const S = (u, v) => turn([lerp(base[0], neck[0], v) + u, lerp(base[1], neck[1], v)], [lerp(base[0], neck[0], v), lerp(base[1], neck[1], v)], lean * 0.9);   // a point of the stalk: u across it, v up it
  // the legs: two bulbous feet with rootlets
  const legf = (sd, far) => (L) => {
    const ft0 = W ? W[far ? 'far' : 'near'] : [sd * 3.4, 0], ft = [ft0[0] + (W ? sd * 1.2 : 0), -ft0[1]], hip = [sd * 2.0, -15 + drop + wilt * 3];
    const m = shape(L, taper([[...hip, 3.0], [(hip[0] + ft[0]) / 2 + sd * 0.5, (hip[1] + ft[1]) / 2 - 0.5, 2.4], [ft[0], ft[1] - 2.2, 3.4]]).map(T), false);
    model(L, m, St, { lo: far ? 1 : 2, hi: far ? 2 : 4, depth: 0.7, blur: 1, rim: 1, floor: ft[1] > -0.5 ? floor : undefined, ao: [3, 0.4] });
    for (const dx of [-2.6, -0.6, 1.6, 3.2]) { const r = R0p(T([ft[0] + dx, ft[1] - 0.6])); L.px(r[0], r[1] + 1, St[far ? 0 : 1]); if (dx > 0) L.px(r[0] + 1, r[1] + 1, St[far ? 0 : 2]); }
  };
  F.part(legf(-1, true)); F.part(legf(1, false), { sep: St[0] });
  // the far root-arm, behind the stalk
  const arm = (L, sd) => { const sw = W ? W.arm * sd * 26 : 0, sh = S(sd * 3.0, 0.38), hd = add(sh, dv(sd > 0 ? 58 - bow * 34 + (p.puff ? 20 : 0) + sw : 22 + sw), 7); const m = shape(L, taper([[...sh, 1.8], [...hd, 1.0]]).map(T), false); model(L, m, St, { lo: sd < 0 ? 1 : 2, hi: sd < 0 ? 2 : 4, depth: 0.5, blur: 0, rim: 1 }); const t = R0p(T(hd)); L.px(t[0] + sd, t[1] + 1, St[1]); };
  F.part((L) => arm(L, -1), { sep: St[0] });
  F.part((L) => {
    // the stalk: thick and fibrous, its fibres running up it, buckling when it dies
    const stalk = shape(L, taper([[...base, 4.4], [lerp(base[0], neck[0], 0.5), lerp(base[1], neck[1], 0.5), 3.6], [...neck, 3.4]]).map(T), false);
    const res = model(L, stalk, St, { lo: 2, hi: 4, depth: 0.8, blur: 1, rim: 1 });
    for (const u of [-2, 1.4]) trace(L, [T(S(u, 0.05)), T(S(u * 0.8, 0.5))], St[2], { only: (x, y) => stalk.a(x, y) && res.f.d(x, y) > 1 });
    // the face in the stalk under the gills: two hollows, a mouth that opens to puff
    const open = Math.round((p.puff || 0) * 1.5), fc = S(0.4, 0.68);
    stamp(L, ['kk..kk', 'kk..kk', '......', '.kkkk.'].concat(open ? ['.kkkk.'] : []).concat(open > 1 ? ['..kk..'] : []), { k: VOID }, T(fc), [3, 0], { only: (x, y) => stalk.a(x, y) });
    // the ring: a torn skirt of skin hanging from the upper stalk, turned with it
    const rv = 0.34, ring = shape(L, [[-4.6, -1], [4.8, -1], [5.2 + lag * 0.4, 2.4], [2.4, 1.6], [0.6, 3.2], [-1.6, 1.8], [-4.8 + lag * 0.4, 2.6]].map(([u, v]) => T(add(S(u, rv), [0, v]))), false);
    model(L, ring, G, { lo: 1, hi: 4, depth: 0.5, blur: 0, rim: 1 });
    despeckle(L, { keep: (c) => c === VOID });
  }, { sep: St[0] });
  F.part((L) => arm(L, 1), { sep: St[0] });
  // the cap: tipped by the bow, the brim turned down; dark even gills under it with one lit lip; raised warts on it
  F.part((L) => {
    const tilt = bow * 18 + lag * 1.5 + tipW + wilt * 30, Q = (x, y) => T(turn([top[0] + x, top[1] + y], top, tilt));
    const cap = shape(L, [[15.5, 4.2], [14.6, 1.0], [11.6, -4.6], [6.0, -8.6], [-1.0, -9.8], [-8.0, -8.2], [-13.2, -4.2], [-15.6, 0.8], [-15.2, 4.0], [-10, 2.6], [0, 2.2], [10, 2.6]].map(([x, y]) => Q(x, y)));
    const gills = shape(L, [[14.6, 3.6], [10, 2.6], [0, 2.0], [-10, 2.6], [-14.6, 3.4], [-12, 5.2], [0, 5.0], [12, 5.2]].map(([x, y]) => Q(x, y)));
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (gills.a(x, y)) L.px(x, y, G[0]);
    for (let i = -6; i <= 6; i++) trace(L, [Q(i * 0.7, 2.6), Q(i * 2.2, 5.0)], G[1], { only: (x, y) => gills.a(x, y) && ((i & 1) === 0) });   // the gills, even, a step out of the dark
    trace(L, [Q(-14.4, 3.6), Q(-10, 2.8), Q(0, 2.4), Q(10, 2.8), Q(14.4, 3.8)], G[3], { only: (x, y) => gills.a(x, y) && !gills.a(x, y - 1) });   // the brim's lit lip
    const res = model(L, cap, C0, { lo: 1, hi: 4, depth: 0.85, gamma: 1.05, blur: 1, rim: 1, rimW: 1.1 });
    // the warts: raised pale flakes, lit on top with a shadow under, dimmer on the shaded side, narrower toward the rim
    for (const [wx, wy, big] of [[-8.6, -5.8, 1], [-2.8, -8.0, 1], [3.6, -7.0, 1], [9.2, -3.6, 1], [-12.4, -1.6, 0], [0.6, -4.4, 0], [6.4, -2.0, 0], [-5.6, -2.6, 0], [12.6, 0.4, 0]]) {
      const shade = wx < -4 ? 1 : 0, rim = wy > -2.5;
      stamp(L, rim ? ['w', 's'] : big ? ['.ww', 'wws', '.ss'] : ['ww', 'ss'], { w: G[4 - shade], s: C0[1] }, Q(wx, wy), [rim ? 0 : 1, 1], { only: (x, y) => cap.a(x, y) && res.f.d(x, y) > 0.9 });
    }
    despeckle(L, { keep: (c) => c === G[4] || c === G[3] || c === G[1] });
  }, { sep: C0[0] });
  // the spores it puffs from under the brim: drifting clusters
  if (p.puff) F.part((L) => { for (let i = 0; i < 10; i++) { const a = 50 + hash(i, 1, 5) * 70, r = 7 + hash(i, 2, 5) * 9 * p.puff + p.puff * 4, q = T(add(add(top, [6, 6]), dv(a), r)); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2 - (i & 1), P.spore[4 + (i % 3 === 0 ? 1 : 0)]); } });
}
const R0p = (q) => [Math.round(q[0]), Math.round(q[1])];
const shroom = { size: [80, 80, 40, 66], base: { bow: 0, puff: 0 }, draw: (F, p) => drawShroom(F, p) };
shroom.anims = {
  idle: { loop: true, frames: [[16, { lag: 0 }], [12, { bow: 0.12, lag: 0.6 }]] },
  walk: { loop: true, frames: [0, 1, 2, 3].map((i) => [6, { walk: i, bow: 0.1 }]), speed: 0.45 },
  // it rears back (the tell), then bows sharply, the cap trailing the snap, and the spores come out from under the brim
  attack: { loop: false, hit: 3, frames: [[6, { bow: -0.4, lag: -0.6 }], [6, { bow: -0.65, lag: -1 }], [4, { bow: 1, puff: 0.4, lag: -0.4, tip: -8 }], [6, { bow: 1.1, puff: 1, lag: 1.2 }], [8, { bow: 0.8, puff: 1.6, lag: 0.4 }], [8, { bow: 0.2, lag: -0.3 }]] },
  hurt: { loop: false, frames: [[3, { bow: -0.6, puff: 0.6, lag: -1.2 }], [6, { lag: 0.6 }]] },
  death: { loop: false, frames: [[5, { bow: 1.2, puff: 1, lag: 1 }], [5, { bow: 1.4, puff: 2, wilt: 0.5 }], [24, { bow: 1.5, wilt: 1 }], ...fadeOut({ bow: 1.5, wilt: 1 })] },
};

// ------------------------------------------------------------------------------------------------ thistledown
// a big thistle head adrift on the air, its silver down bristling: it floats at him and bursts into barbs.
// Pose: ph (the down stirring), burst

const thistle = { size: [60, 60, 30, 46], base: { ph: 0 }, draw: (F, p) => drawThistle(F, p), finish: { selout: true } };
thistle.anims = { idle: { loop: true, frames: cycle(4, 6, (t) => ({ ph: t * 6.28 })) }, attack: { loop: false, hit: 4, frames: [[6, { ph: 0, sw: 0.4 }], [6, { ph: 2, sw: 0.8 }], [5, { ph: 4, sw: 1.2 }], [4, { ph: 5, sw: 1.6 }], [3, { burst: 0.5 }], [4, { burst: 1 }]] }, hurt: { loop: false, frames: [[3, { ph: 2 }], [4, {}]] }, death: { loop: false, frames: [[3, { burst: 0.4 }], [4, { burst: 1 }], ...fadeOut({ burst: 1.2 }, 3, 4)] } };

const KINDS = { mandrake, snapper, thornvine, treant, sporepod, pitcher, bramble, seedspitter, flytrap, creeper, shroom, thistle };

function bakeShots(atlas, meta, preview) {
  // the mandrake's scream: a ring of sound that widens (three sizes, eight views of its wobble)
  for (let z = 0; z < 3; z++) bakeShot(atlas, meta, preview, `scream${z}`, 4, 24 + z * 16, (L, i, T) => { const c = T([0, 0]), r = 8 + z * 7; for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2, w = Math.sin(a * 3 + i * 1.6) * 1.2; if ((k + i) % 3 === 0) continue; L.rect(Math.round(c[0] + Math.cos(a) * (r + w)), Math.round(c[1] + Math.sin(a) * (r + w) * 0.8), 2, 1, P.silk[(k & 1) + 2]); } }, { outline: false });
  // the puffball's cloud: four stages of a swelling, thinning cloud
  bakeShot(atlas, meta, preview, 'cloud', 4, 48, (L, i, T) => { const c = T([0, 0]); for (let k = 0; k < 5; k++) { const q = add(c, dv(k * 72 + i * 20), 5 + i * 2), r = 7 + i * 1.6; L.ellipse(q[0], q[1], r, r * 0.8, (x, y, u, v) => (veilAt(x, y, 1 - (u * u + v * v) - i * 0.12) ? P.spore[3 + ((k + i) & 1)] : 0)); } }, { outline: false });
  // an acid gob (eight headings) and its splash
  bakeShot(atlas, meta, preview, 'acid', 8, 16, (L, i, T) => { const d = dv(90 - i * 45), c = T([0, 0]); tube(L, [add(c, d, -3.4), add(c, d, 1.6)], [1.4, 4.4], P.acid, { bias: 0.2 }); });
  bakeShot(atlas, meta, preview, 'acidsplash', 3, 20, (L, i, T) => { const c = T([0, 2]); for (let j = 0; j < 5; j++) ball(L, add(c, dv(130 + j * 25), 2 + i * 2.4), 1.6 - i * 0.3, 1.4, P.acid, { bias: 0.2 }); });
  // a hard seed in flight, sixteen headings
  bakeShot(atlas, meta, preview, 'seed', 16, 12, (L, i, T) => { const d = dv(90 - i * 22.5), c = T([0, 0]); tube(L, [add(c, d, -2.4), add(c, d, 2.4)], [3, 1.6], P.bark.slice(2), { bias: 0.15 }); });
  // a thistle barb, sixteen headings
  bakeShot(atlas, meta, preview, 'barb', 16, 14, (L, i, T) => { const d = dv(90 - i * 22.5), c = T([0, 0]); line(L, add(c, d, -4), add(c, d, 3), P.silk[2]); L.px(Math.round(c[0] + d[0] * 3), Math.round(c[1] + d[1] * 3), P.violet[4]); }, { selout: false });
  // spores from the shambling cap
  bakeShot(atlas, meta, preview, 'spore', 3, 14, (L, i, T) => { const c = T([0, 0]); L.ellipse(c[0], c[1], 2.4 + i, 2 + i, (x, y) => (veilAt(x, y, 0.8 - i * 0.2) ? P.spore[4] : 0)); }, { outline: false });
}

forest(KINDS.treant, 'treant');

// the kinds drawn with the craft (_craft.mjs) keep their tones, clusters and glints as painted: the finishing pass
// (tools/art/foes/_polish.mjs) and the relief engrave (_relief.mjs) leave them alone; each painter cleans its own specks
export const CRAFTED = ['shroom'];
export function bake() {
  const { atlas, meta, preview } = bakeKinds(KINDS, 'v_');
  for (const id of CRAFTED) Object.assign(meta.kinds[id], { _polish: { lift: 0, glint: false, spread: false, clean: false }, _relief: false });
  bakeShots(atlas, meta, preview);
  bake.preview = preview;
  return { atlas, meta };
}

if (process.argv[1] && process.argv[1].endsWith('plants.mjs')) {
  const out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_beasts/', only = process.argv[2];
  const { atlas } = bake(), b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (const id of [...Object.keys(KINDS), 'shots']) if (!only || only === id) kindSheet(bake.preview, id, id, `${out}plants_${id}.png`, +(process.env.SCALE || 3));
  if (process.argv[3]) zoom(bake.preview, only, process.argv[3].split(',').map((s) => s.split(':')).map(([a, i]) => [a, +i]), `${out}zoom.png`, 6);
  if (!only) familySheet(bake.preview, Object.keys(KINDS), `${out}plants_family.png`, 3);
}
