// The Ooze: what seeps and creeps in the castle's damp. The cellar slime that splits, the rot carpet, the acid jelly,
// living tar, the bubbling ooze, the vault drip, the sump puddle, quicksilver, the slag heap, the gel cube, the ink blot,
// the gazing ooze. Atlas foe_slimes; behaviour in src/foes/slimes.js. Painter space: x forward, y down, the floor on y = 0.
import { C, clamp, lerp, hash, add, mid, unit, perp, dv, along, ball, tube, plate, line, veilAt, cycle, bakeKinds, bakeShot, kindSheet, familySheet, zoom } from './_wild.mjs';
import { FOES_BEASTS as P, ENV, ZOMBIE } from '../palette.mjs';

const VOID = C('#0e0814'), BONE = ZOMBIE.bone, SHINE = P.mercury[6], CAP = P.gill, WET = P.cube[7];
const fadeOut = (base, n = 3, dur = 5) => Array.from({ length: n }, (_, i) => [dur, { ...base, fade: [0.35, 0.65, 0.88][i] }]);
// a wet glint: a short bright dash on the lit shoulder of a blob (never a lone pixel)
function glint(L, q, c, long = 2) { const x = Math.round(q[0]), y = Math.round(q[1]); L.rect(x, y, long, 1, c); L.px(x + long - 1, y + 1, c); }
// a goo dome sitting on the floor: c the centre; the floor cuts it flat. o.veil: the inside shows through as a dither
function goo(L, T, c, rx, ry, R, o = {}) {
  ball(L, T(c), rx, ry, R, { bias: o.bias ?? 0.04, rim: 0.2, pat: o.pat });
  if (o.gl !== false) glint(L, T(add(c, [rx * 0.32, -ry * 0.55])), R[R.length - 1], rx > 7 ? 3 : 2);
}
// something seen through a body: drawn only on a checker so the body shows between
// something seen through a body: drawn on its own part, then cut to a checker so the body shows between
function seenIn(F, c, rx, ry, R, k = 0.5) { F.part((L, T) => { ball(L, T(c), rx, ry, R, { bias: -0.1 }); for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.a(x, y) && !veilAt(x, y, k)) L.d[y * L.w + x] = 0; }); }

// ------------------------------------------------------------------------------------------------ the cellar slime
// three sizes (it splits when struck): sz 0, 1, 2. Pose: sq (+ squashed flat, - stretched tall), air (in flight), eye
const SR = [6, 9, 13];
function drawSlime(F, p) {
  const R = P.slime, r = SR[p.sz], sq = p.sq || 0, air = p.air || 0;
  const rx = r * (1 + sq * 0.38 - air * 0.18), ry = r * 0.86 * (1 - sq * 0.42 + air * 0.3), c = [0, -ry + 1 - air * 2];
  F.part((L, T) => {
    goo(L, T, c, rx, ry, R, { pat: (x, y, u, v) => (v > 0.55 && Math.abs(u) < 0.7 ? -1 : 0) });
    if (air > 0.3) for (const s of [-1, 1]) ball(L, T(add(c, [s * rx * 0.4, ry * 0.95])), 1.4, 2, R, { bias: 0 });
  }, {});
  seenIn(F, add(c, [-rx * 0.18, ry * 0.12]), rx * 0.42, ry * 0.36, R.slice(0, 4), 0.5);
  F.part((L, T) => {   // the eyes: dark, set toward the front, shut tight when it hurts
    const e1 = T(add(c, [rx * 0.18, -ry * 0.15])), e2 = T(add(c, [rx * 0.55, -ry * 0.12])), h = p.sz ? 2 : 1, w = p.sz === 2 ? 2 : 1;
    if (p.shut) { L.rect(Math.round(e1[0]) - 1, Math.round(e1[1]) + 1, w + 1, 1, R[0]); L.rect(Math.round(e2[0]) - 1, Math.round(e2[1]) + 1, w + 1, 1, R[0]); }
    else { L.rect(Math.round(e1[0]), Math.round(e1[1]), w, h, R[0]); L.rect(Math.round(e2[0]), Math.round(e2[1]), w, h, R[0]); }
    // the wet shine: a white specular on the lit shoulder, in every frame, so it reads as gel and not as a thing to pick up
    const g = T(add(c, [rx * 0.32, -ry * 0.55])), gx = Math.round(g[0]), gy = Math.round(g[1]), n = p.sz ? 3 : 2;
    L.rect(gx, gy, n, 1, SHINE); L.rect(gx + n - 2, gy + 1, 2, 1, SHINE); if (p.sz) L.rect(gx - 3, gy + 2, 2, 1, R[7]);
  });
}
const slime = { size: [64, 60, 32, 50], base: { sz: 2, sq: 0, air: 0 }, draw: (F, p) => drawSlime(F, p) };
slime.anims = {};
for (const sz of [0, 1, 2]) Object.assign(slime.anims, {
  ['idle' + sz]: { loop: true, frames: [[12, { sz, sq: 0 }], [8, { sz, sq: 0.12 }], [12, { sz, sq: 0 }], [8, { sz, sq: -0.08 }]] },
  // it sinks into itself, holds, and springs
  ['crouch' + sz]: { loop: false, frames: [[5, { sz, sq: 0.3 }], [7, { sz, sq: 0.55 }], [3, { sz, sq: -0.3 }]] },
  ['air' + sz]: { loop: true, frames: [[6, { sz, air: 1 }], [6, { sz, air: 0.8, sq: -0.1 }]] },
  ['land' + sz]: { loop: false, frames: [[3, { sz, sq: 0.7 }], [4, { sz, sq: 0.25 }], [4, { sz, sq: -0.1 }]] },
  ['hurt' + sz]: { loop: false, frames: [[3, { sz, sq: 0.5, shut: 1 }], [5, { sz, sq: -0.15, shut: 1 }]] },
  ['death' + sz]: { loop: false, frames: [[4, { sz, sq: 0.8, shut: 1 }], [6, { sz, sq: 1.3, shut: 1 }], ...fadeOut({ sz, sq: 1.5, shut: 1 })] },
});
slime.anims.idle = slime.anims.idle2;

// ------------------------------------------------------------------------------------------------ the rot carpet
// a flat sheet of grey-green mold furred with spore stalks. It creeps; near him it rears up into a curling wave and
// breaks over him. Pose: rise (0..1), crash (0..1), ph (ripple)
function drawMold(F, p) {
  const R = P.mold, rs = p.rise || 0, cr = p.crash || 0, ph = p.ph || 0, tall = Math.max(0, rs - 0.3) * 8;   // reared, the wave stands taller
  F.part((L, T) => {
    const back = [-20, -2], m1 = [-6, -3 - Math.sin(ph) * 1], crest = [6 + cr * 16, -5 - rs * 24 - tall + cr * 18], tip = [crest[0] + 6 + cr * 8, crest[1] + 4 + rs * 6 + cr * 4];
    const pts = [back, m1, mid(m1, crest, 0.5), crest, tip], ws = [5, 7, 8 - cr * 2, 7 + rs * 2, 3];
    tube(L, pts.map(T), ws, R, { bias: 0.02, pat: (s, u, x, y) => (hash(x >> 1, y >> 1, 3) > 0.78 ? -1 : 0) });
    ball(L, T([-4, -1]), 18, 3.4, R, { bias: -0.05, pat: (x, y) => (hash(x >> 1, y, 5) > 0.8 ? -1 : 0) });
    // the wet rim: the top line of the sheet catches the light, with brighter wet dashes along it
    for (let x = 0; x < L.w; x++) for (let y = 0; y < L.h; y++) if (L.a(x, y)) { L.px(x, y, x % 8 < 3 ? WET : R[6]); break; }
    // the spore stalks: thin hairs standing out of its back, each under a pale cap
    for (let i = 0; i < 7; i++) {
      const t = i / 6, b = i < 3 ? [-18 + i * 6, -3] : mid(m1, tip, (i - 3) / 4), a = 180 + (i - 3) * 9 + Math.sin(ph + i) * 6 - cr * 40 * t, h = 4 + (i % 3);
      const q = along(b, a, h), qx = Math.round(T(q)[0]), qy = Math.round(T(q)[1]); line(L, T(b), T(q), R[3]);
      L.rect(qx, qy - 2, 2, 1, CAP[4]); L.rect(qx - 1, qy - 1, 4, 1, CAP[4]); L.rect(qx - 1, qy - 1, 1, 1, CAP[3]); if (!(i & 1)) L.rect(qx - 1, qy, 4, 1, CAP[2]);
    }
  }, {});
}
const mold = { size: [90, 60, 40, 50], base: { rise: 0, crash: 0, ph: 0 }, draw: (F, p) => drawMold(F, p) };
mold.anims = {
  idle: { loop: true, frames: cycle(3, 12, (t) => ({ ph: t * 6.28 })) },
  crawl: { loop: true, frames: cycle(4, 8, (t) => ({ ph: t * 6.28, rise: 0.08 + Math.sin(t * 6.28) * 0.06 })), speed: 0.32 },
  attack: { loop: false, hit: 4, frames: [[6, { rise: 0.3 }], [6, { rise: 0.65, ph: 1 }], [8, { rise: 1, ph: 2 }], [4, { rise: 1, crash: 0.4 }], [4, { rise: 0.6, crash: 1 }], [10, { rise: 0.2, crash: 1 }], [6, { rise: 0.1 }]] },
  hurt: { loop: false, frames: [[3, { rise: 0.3, ph: 3 }], [5, {}]] },
  death: { loop: false, frames: [[5, { rise: 0.4, crash: 0.6 }], [24, { crash: 0.8 }], ...fadeOut({ crash: 0.8 })] },
};

// ------------------------------------------------------------------------------------------------ the acid jelly
// a jellyfish bell adrift on the damp air, its tendrils trailing; it pulses to stay up and, over him, clenches hard
// and lets fall drops of acid from its tendrils. Pose: pulse (0 open .. 1 clenched), drip, sway, dead (deflated)
function drawJelly(F, p) {
  const R = P.jelly, A = P.acid, pl = p.pulse || 0, sw = p.sway || 0, dead = p.dead || 0;
  const bw = 13 - pl * 4 + dead * 4, bh = 8 + pl * 4 - dead * 4, bc = [0, -30 + pl * 2 + dead * 22];
  F.part((L, T) => {   // the tendrils, behind the bell
    for (let i = 0; i < 5; i++) {
      const x0 = (i - 2) * bw * 0.36, len = (16 + (i & 1) * 5) * (1 - dead * 0.6), pts = [];
      for (let j = 0; j <= 5; j++) pts.push(add(bc, [x0 + Math.sin(j * 0.9 + i + sw) * (1.5 + j * 0.5) - pl * j * 0.4 * Math.sign(x0 || 1), 2 + (j / 5) * len]));
      tube(L, pts.map(T), pts.map((_, j) => lerp(2, 1, j / 5)), R.slice(2), { bias: (i & 1) ? -0.15 : 0.05 });
      if (p.drip && (i & 1) === 0) ball(L, T(add(pts[5], [0, 2])), 1.6, 2.4, A, { bias: 0.2 });
    }
  });
  F.part((L, T) => {   // the bell: a dome, its lower half thin enough to see through, a frilled rim
    ball(L, T(bc), bw, bh, R, { bias: 0.05, pat: (x, y, u, v) => (v > 0.2 && !veilAt(x, y, 0.5) ? R[2] : v > 0.75 ? R[2] : 0) });
    for (let i = -3; i <= 3; i++) { const q = T(add(bc, [i * bw * 0.28, bh * 0.85])); L.rect(Math.round(q[0]) - 1, Math.round(q[1]), 2, 2, R[4 + (i & 1)]); }
    ball(L, T(add(bc, [0, -bh * 0.1])), bw * 0.45, bh * 0.4, A.slice(1, 6), { bias: 0.1, pat: (x, y) => ((x + y) % 4 === 0 ? -1 : 0) });   // the gut, acid yellow
    glint(L, T(add(bc, [bw * 0.3, -bh * 0.65])), R[6], 3);
  }, { sep: R[0] });
}
const acidjelly = { size: [60, 70, 30, 56], base: { pulse: 0, sway: 0 }, draw: (F, p) => drawJelly(F, p) };
acidjelly.anims = {
  idle: { loop: true, frames: [[8, { pulse: 0, sway: 0 }], [6, { pulse: 0.5, sway: 1 }], [6, { pulse: 1, sway: 2 }], [8, { pulse: 0.4, sway: 3 }]] },
  attack: { loop: false, hit: 3, frames: [[6, { pulse: 0, drip: 1 }], [6, { pulse: -0.3, drip: 1, sway: 1 }], [4, { pulse: 1.2, drip: 1 }], [4, { pulse: 1.4, sway: 2 }], [10, { pulse: 0.5, sway: 3 }]] },
  hurt: { loop: false, frames: [[3, { pulse: 1.2, sway: 4 }], [5, { pulse: 0.2 }]] },
  fall: { loop: true, frames: [[4, { pulse: -0.4, sway: 1, dead: 0.3 }], [4, { pulse: -0.2, sway: 3, dead: 0.35 }]] },
  death: { loop: false, frames: [[4, { dead: 1, pulse: -0.5 }], [24, { dead: 1.2, pulse: -0.6 }], ...fadeOut({ dead: 1.2, pulse: -0.6 })] },
};

// ------------------------------------------------------------------------------------------------ living tar
// a black glossy heap that hauls itself up into a column twice its height, holds it, and topples forward to slam.
// Pose: rise, topple (0 upright .. 1 laid flat forward), ph (a bubble rising)
function drawTar(F, p) {
  const R = P.tar, rs = p.rise || 0, tp = p.topple || 0, ph = p.ph || 0, melt = p.melt || 0;
  F.part((L, T) => {
    const hgt = (10 + rs * 30) * (1 - melt * 0.7), a0 = 180 - tp * 95, base = [-2, -4], pts = [base];
    for (let i = 1; i <= 4; i++) pts.push(along(pts[i - 1], a0 - tp * i * 4 + Math.sin(ph + i) * 3 * (1 - tp), hgt / 4));
    ball(L, T([0, -4]), 15 + tp * 3 + melt * 6, 6 - melt * 2.4, R, { bias: 0.02 });
    if (rs > 0.05 || tp > 0) tube(L, pts.map(T), [14, 12, 11, 10, 9].map((w) => w * (1 - melt * 0.3)), R, { bias: 0.04, pat: (s, u) => (s > 0.3 && s < 0.55 ? 2 : 0) });
    const top = pts[4]; ball(L, T(top), 6.6 - melt * 2, 5.4 - melt * 2, R, { bias: 0.05 });
    // gleams along it, and a bubble swelling at the top
    glint(L, T(add(top, [2, -3])), R[6], 3); if (rs > 0.3) glint(L, T(mid(pts[1], pts[2])), R[5], 2);
    if (p.bub) { const q = add(top, [-2, -5]); ball(L, T(q), 2.4 * p.bub, 2.4 * p.bub, R.slice(2), { bias: 0.2 }); }
    // the mouth: a hole that gapes when it rears
    if (rs > 0.4 && tp < 0.6) { const m = T(add(top, [2.4, 1])); L.ellipse(m[0], m[1], 1.6, 1 + rs, P.slag[3]); }
  });
}
const tar = { size: [110, 80, 45, 66], base: { rise: 0, topple: 0, ph: 0 }, draw: (F, p) => drawTar(F, p) };
tar.anims = {
  idle: { loop: true, frames: [[10, { ph: 0 }], [8, { ph: 1, bub: 0.5 }], [8, { ph: 2, bub: 1 }], [10, { ph: 3 }]] },
  walk: { loop: true, frames: cycle(4, 8, (t) => ({ ph: t * 6.28, rise: 0.05 + Math.abs(Math.sin(t * 6.28)) * 0.08, topple: 0.08 })), speed: 0.5 },
  attack: { loop: false, hit: 4, frames: [[6, { rise: 0.4 }], [6, { rise: 0.8, ph: 1 }], [10, { rise: 1, ph: 2, bub: 0.6 }], [4, { rise: 1, topple: 0.45 }], [4, { rise: 1, topple: 1 }], [12, { rise: 1, topple: 1 }], [8, { rise: 0.5, topple: 0.5 }], [6, { rise: 0.1 }]] },
  hurt: { loop: false, frames: [[3, { rise: 0.2, topple: -0.2, ph: 2 }], [6, {}]] },
  death: { loop: false, frames: [[5, { rise: 0.6, melt: 0.3 }], [5, { melt: 0.7 }], [20, { melt: 1 }], ...fadeOut({ melt: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the bubbling ooze
// a squat pale-blue ooze with a vent on its crown; it swells a bubble out of the vent and lets it go to drift at him.
// Pose: bub (the bubble growing, 0..1), sq, ph
function drawBubbler(F, p) {
  const R = P.bubble, sq = p.sq || 0, b = p.bub || 0, c = [0, -9 + sq * 2], rx = 14 + sq * 3, ry = 10 - sq * 3;
  F.part((L, T) => {
    goo(L, T, c, rx, ry, R.slice(0, 5), { pat: (x, y, u, v) => (hash(x >> 1, y >> 1, 4) > 0.85 && v < 0.5 ? 1 : 0) });
    for (let i = 0; i < 3; i++) { const q = T(add(c, [(i - 1) * 6 + Math.sin((p.ph || 0) + i) * 2, -2 + (i & 1) * 4])); L.ellipse(q[0], q[1], 1.6, 1.6, R[3]); L.px(Math.round(q[0]), Math.round(q[1]) - 1, R[5]); L.px(Math.round(q[0]) + 1, Math.round(q[1]) - 1, R[5]); }
    const v = add(c, [rx * 0.35, -ry * 0.85]); L.ellipse(T(v)[0], T(v)[1], 2.6, 1.4, R[0]);   // the vent
  });
  if (b > 0.05) F.part((L, T) => { const q = add(c, [rx * 0.38 + b * 2, -ry - b * 6]), r = 2 + b * 4.4; L.ellipse(T(q)[0], T(q)[1], r, r, (x, y, u, v) => (u * u + v * v > 0.6 ? R[4] : veilAt(x, y, 0.35) ? R[2] : 0)); glint(L, T(add(q, [r * 0.2, -r * 0.6])), R[5], 2); });
}
const bubbler = { size: [60, 60, 30, 48], base: { bub: 0, sq: 0, ph: 0 }, draw: (F, p) => drawBubbler(F, p) };
bubbler.anims = {
  idle: { loop: true, frames: cycle(3, 10, (t) => ({ ph: t * 6.28, sq: Math.sin(t * 6.28) * 0.1 })) },
  walk: { loop: true, frames: cycle(4, 7, (t) => ({ ph: t * 6.28, sq: Math.sin(t * 6.28) * 0.25 })), speed: 0.45 },
  attack: { loop: false, hit: 4, frames: [[6, { bub: 0.2, sq: 0.2 }], [6, { bub: 0.5, sq: 0.35 }], [6, { bub: 0.8, sq: 0.45 }], [6, { bub: 1, sq: 0.5 }], [3, { sq: -0.3 }], [8, { sq: 0 }]] },
  hurt: { loop: false, frames: [[3, { sq: 0.6, ph: 2 }], [5, { sq: -0.1 }]] },
  death: { loop: false, frames: [[4, { sq: 0.8 }], [6, { sq: 1.4 }], ...fadeOut({ sq: 1.6 })] },
};

// ------------------------------------------------------------------------------------------------ the vault drip
// a lump of ooze stuck to the vault. Its hang frames hang from their foot (the vault, y = 0, everything below it); its
// fall, splat and crawl frames stand on theirs. Pose: len (the drop drawn out), hang, fall, flat
function drawDrip(F, p) {
  const R = P.slime.slice(1), ln = p.len || 0;
  if (p.hang) {
    F.part((L, T) => {
      ball(L, T([0, 3]), 10, 5, R, { bias: -0.05 });
      if (ln > 0) { tube(L, [T([0, 5]), T([0, 6 + ln * 10])], [7 - ln * 2, 3 + ln * 2], R, { bias: 0.02 }); ball(L, T([0, 8 + ln * 12]), 3 + ln * 2.6, 3.4 + ln * 3, R, { bias: 0.06 }); }
      glint(L, T([3, 1]), R[6], 2);
      const e = T([1, 3]); L.rect(Math.round(e[0]) - 2, Math.round(e[1]), 1, 2, R[0]); L.rect(Math.round(e[0]) + 2, Math.round(e[1]), 1, 2, R[0]);
    });
    return;
  }
  F.part((L, T) => {
    if (p.fall) { const c = [0, -9]; ball(L, T(c), 6, 8, R, { bias: 0.05 }); tube(L, [T(add(c, [0, -6])), T(add(c, [0, -14]))], [6, 1.4], R, { bias: 0.04 }); glint(L, T(add(c, [2, -4])), R[6], 2); return; }
    const fl = p.flat || 0, rx = 9 + fl * 6, ry = 7 - fl * 4.4, c = [Math.sin((p.ph || 0)) * 1.4, -ry + 1];
    goo(L, T, c, rx, ry, R); const e = T(add(c, [rx * 0.4, -ry * 0.2])); if (fl < 0.8) { L.rect(Math.round(e[0]) - 3, Math.round(e[1]), 1, 2, R[0]); L.rect(Math.round(e[0]) + 1, Math.round(e[1]), 1, 2, R[0]); }
    if (p.spl) for (const s of [-1, 1]) ball(L, T([s * (rx + 3 + p.spl * 3), -1.6]), 2.2, 1.6, R, { bias: 0.1 });
  });
}
const drip = { size: [50, 60, 25, 34], clip: false, base: { len: 0 }, draw: (F, p) => drawDrip(F, p) };
drip.anims = {
  hang: { loop: true, frames: [[16, { hang: 1, len: 0 }], [12, { hang: 1, len: 0.15 }]] },
  stretch: { loop: false, frames: [[6, { hang: 1, len: 0.4 }], [6, { hang: 1, len: 0.7 }], [8, { hang: 1, len: 1 }]] },
  hurtHang: { loop: false, frames: [[3, { hang: 1, len: 0.3 }], [5, { hang: 1 }]] },
  deathHang: { loop: false, frames: [[4, { hang: 1, len: 0.6 }], ...fadeOut({ hang: 1, len: 0.6 })] },
  fall: { loop: true, frames: [[6, { fall: 1 }]] },
  splat: { loop: false, frames: [[3, { flat: 1, spl: 0.3 }], [4, { flat: 0.8, spl: 1 }], [6, { flat: 0.4 }], [6, { flat: 0 }]] },
  crawl: { loop: true, frames: cycle(4, 7, (t) => ({ ph: t * 6.28, flat: 0.2 + Math.sin(t * 6.28) * 0.15 })), speed: 0.6 },
  hurt: { loop: false, frames: [[3, { flat: 0.6 }], [5, { flat: 0.1 }]] },
  death: { loop: false, frames: [[4, { flat: 1, spl: 0.5 }], [8, { flat: 1.2, spl: 1 }], ...fadeOut({ flat: 1.2 })] },
};
for (const k of ['hang', 'stretch', 'hurtHang', 'deathHang']) drip.anims[k].frames.forEach((f) => (f[2] = { clip: false }));
for (const k of ['fall', 'splat', 'crawl', 'hurt', 'death']) drip.anims[k].frames.forEach((f) => (f[2] = { clip: true }));

// ------------------------------------------------------------------------------------------------ the sump puddle
// a dark puddle on the flags that a light glances off. It slides flat along the floor under him and rises up out of
// itself in a column that slaps down. Pose: up (0 flat .. 1 risen), slap (the head bent over), ph (the glint)
function drawPuddle(F, p) {
  const R = P.bubble, W = ENV.water, up = p.up || 0, ph = p.ph || 0, sl = p.slap || 0;
  F.part((L, T) => {
    ball(L, T([0, 0]), 20 - up * 6, 2.6 + up, [...W, R[1], R[2]], { bias: -0.05, flat: 0.8 });
    for (let i = 0; i < 2; i++) { const q = T([-8 + ((ph * 5 + i * 11) % 18), -1]); L.rect(Math.round(q[0]), Math.round(q[1]), 4 - i, 1, R[4 - i]); }
    if (p.slide) for (let i = 0; i < 3; i++) { const q = T([-14 - i * 7, -1]); L.rect(Math.round(q[0]), Math.round(q[1]), 4, 1, R[2]); }
    if (up > 0.05) {
      const h = up * 40, base = [0, -2], top = along(base, 180 - sl * 70, h), m = along(base, 180 - sl * 25, h * 0.55);
      tube(L, [T(base), T(m), T(top)], [12, 8, 7], [W[1], W[2], W[3], R[2], R[3], R[4]], { bias: 0.05, pat: (s, u, x, y) => (Math.abs(s) < 0.25 && ((u | 0) + (x >> 1)) % 6 < 2 ? 1 : 0) });
      ball(L, T(top), 6, 5, [W[2], W[3], R[2], R[3], R[4], R[5]], { bias: 0.06 });
      for (let i = 0; i < 3; i++) { const f = along(top, 180 - sl * 70 + (i - 1) * 35, 7); tube(L, [T(top), T(f)], [3, 1.4], [W[2], W[3], R[2], R[3], R[4]], { bias: 0.1 }); }   // the fingers of water at the head
      glint(L, T(add(top, [2, -3])), R[5], 2);
    }
  });
}
const puddle = { size: [80, 80, 40, 66], base: { up: 0, slap: 0, ph: 0 }, draw: (F, p) => drawPuddle(F, p) };
puddle.anims = {
  idle: { loop: true, frames: cycle(3, 14, (t) => ({ ph: t * 3 })) },
  slide: { loop: true, frames: [[4, { slide: 1, ph: 0 }], [4, { slide: 1, ph: 1 }]] },
  attack: { loop: false, hit: 4, frames: [[5, { up: 0.15 }], [5, { up: 0.45 }], [4, { up: 0.85, slap: -0.3 }], [8, { up: 1, slap: -0.4 }], [3, { up: 1, slap: 0.7 }], [4, { up: 0.9, slap: 1 }], [8, { up: 0.6, slap: 1 }], [5, { up: 0.3 }], [5, { up: 0.05 }]] },
  hurt: { loop: false, frames: [[3, { up: 0.3 }], [5, { up: 0.05 }]] },
  death: { loop: false, frames: [[4, { up: 0.6, slap: 0.4 }], [4, { up: 0.25 }], [10, {}], ...fadeOut({})] },
};

// ------------------------------------------------------------------------------------------------ quicksilver
// a blob of living mercury that runs along the floor too fast to follow and, struck, bursts into beads that roll
// together again. Pose: lean (stretched forward in its rush), sq, bead (a single bead)
function drawMerc(F, p) {
  const R = P.mercury;
  if (p.bead) { F.part((L, T) => { const c = [0, -3.4 + (p.sq || 0)]; ball(L, T(c), 3.6 + (p.sq || 0), 3.4 - (p.sq || 0), R, { bias: 0.08 }); glint(L, T(add(c, [0.6, -2])), R[6], 2); L.px(Math.round(T(c)[0]) - 2, Math.round(T(c)[1]) + 1, R[1]); }); return; }
  const ln = p.lean || 0, sq = p.sq || 0, c = [ln * 3, -8 + sq * 2.4];
  F.part((L, T) => {
    if (ln > 0.2) for (let i = 1; i <= 3; i++) ball(L, T([-6 - i * 5 * ln, -2.4]), 3 - i * 0.6, 2.4 - i * 0.4, R, { bias: 0.05 });   // beads shed behind it
    ball(L, T(c), 11 + ln * 4 + sq * 3, 8 - ln * 2 - sq * 2.6, R, { bias: 0.06, pat: (x, y, u, v) => (Math.abs(v + 0.15 - u * 0.2) < 0.08 ? 2 : v > 0.55 ? -1 : 0) });
    glint(L, T(add(c, [2 + ln * 2, -5 + sq])), R[6], 3);
    // its eye: one hard bead of a pupil that leans the way it runs
    const e = T(add(c, [5 + ln * 4, -2])); L.rect(Math.round(e[0]), Math.round(e[1]), 2, 2, R[0]);
  });
}
const quicksilver = { size: [64, 40, 32, 30], base: { lean: 0, sq: 0 }, draw: (F, p) => drawMerc(F, p) };
quicksilver.anims = {
  idle: { loop: true, frames: [[8, { sq: 0 }], [6, { sq: 0.2 }], [8, { sq: 0 }], [6, { sq: -0.15 }]] },
  attack: { loop: false, frames: [[6, { sq: 0.4, lean: -0.3 }], [8, { sq: 0.7, lean: -0.5 }], [3, { sq: -0.2, lean: 0.6 }]] },
  rush: { loop: true, frames: [[3, { lean: 1, sq: -0.1 }], [3, { lean: 0.85, sq: 0.1 }]], speed: 3.6 },
  skid: { loop: false, frames: [[4, { lean: -0.4, sq: 0.6 }], [6, { lean: -0.1, sq: 0.3 }], [6, {}]] },
  hurt: { loop: false, frames: [[3, { sq: 0.8 }], [5, { sq: -0.2 }]] },
  bead: { loop: true, frames: [[5, { bead: 1, sq: 0 }], [5, { bead: 1, sq: 0.4 }]] },
  death: { loop: false, frames: [[4, { sq: 1 }], [6, { sq: 1.4 }], ...fadeOut({ sq: 1.5 })] },
  beadDeath: { loop: false, frames: [[4, { bead: 1, sq: 0.8 }], ...fadeOut({ bead: 1, sq: 1 }, 2, 4)] },
};

// ------------------------------------------------------------------------------------------------ the slag heap
// a heap of molten slag crusted over, its cracks glowing, that drags itself along leaving fire behind. It heaves back
// and spits a glob of melt that burns where it lands. Pose: heave, spit (the mouth open), ph (the glow), cool (dying)
function drawSlag(F, p) {
  const R = P.slag, K = P.tar, hv = p.heave || 0, ph = p.ph || 0, cool = p.cool || 0, c = [-hv * 3, -11 + hv * 1.6];
  F.part((L, T) => {
    ball(L, T(c), 17 - hv * 1.6, 12 + hv * 2, R.slice(0, 7 - Math.round(cool * 3)), { bias: 0.08 - cool * 0.3 });
    // the crust: dark plates over the melt, the cracks between them glowing; more crust as it cools
    for (let i = 0; i < 6; i++) {
      const a = 200 + i * 36 + ph * 2, q = add(c, dv(a), 7 + (i & 1) * 3), w = 5 + (i % 3);
      ball(L, T(q), w * 0.8, w * 0.45, K.slice(1, 6), { bias: -0.05 });
    }
    if (cool > 0.4) ball(L, T(add(c, [0, -3])), 6 + cool * 8, 4 + cool * 5, K.slice(0, 5), { bias: 0 });
    // the mouth at the front of its crown, the melt bright inside it
    if (p.spit !== undefined) { const m = T(add(c, [9, -6])); L.ellipse(m[0], m[1], 3 + p.spit * 1.4, 1.4 + p.spit * 2.4, R[6]); L.ellipse(m[0], m[1] + 0.5, 2 + p.spit, 0.6 + p.spit * 1.4, R[7]); }
    glint(L, T(add(c, [6, -10])), R[7 - Math.round(cool * 4)], 2);
  });
}
const slag = { size: [70, 60, 35, 48], base: { heave: 0, ph: 0 }, draw: (F, p) => drawSlag(F, p) };
slag.anims = {
  idle: { loop: true, frames: cycle(3, 10, (t, i) => ({ ph: i * 0.4 })) },
  walk: { loop: true, frames: cycle(4, 8, (t, i) => ({ ph: i * 0.5, heave: Math.sin(t * 6.28) * 0.3 })), speed: 0.35 },
  attack: { loop: false, hit: 3, frames: [[6, { heave: 0.5, spit: 0 }], [6, { heave: 1, spit: 0.4 }], [8, { heave: 1.2, spit: 1 }], [3, { heave: -0.6, spit: 1 }], [8, { heave: -0.2, spit: 0.3 }], [6, {}]] },
  hurt: { loop: false, frames: [[3, { heave: 0.8, ph: 3 }], [5, {}]] },
  death: { loop: false, frames: [[6, { heave: 0.6, cool: 0.4 }], [8, { heave: 0.2, cool: 0.8 }], [20, { cool: 1 }], ...fadeOut({ cool: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the gel cube
// a cube of green gel as tall as his chest, a skull, a sword and coins hung in it. It slides; near him it rears back on
// itself and lurches forward to engulf him. Pose: lean (the top shears forward + / back -), sq, wob, melt (dying)
function drawCube(F, p) {
  const R = P.cube, ln = p.lean || 0, sq = p.sq || 0, mt = p.melt || 0, h = (36 - sq * 6) * (1 - mt * 0.85), w = 18 + sq * 3 + mt * 8, sh = ln * 10, wb = Math.sin(p.wob || 0) * 1.2;
  const bl = [-w, 0], br = [w, 0], tr = [w + sh + wb, -h], tl = [-w + sh + wb, -h];
  F.part((L, T) => {
    // the body: solid gel, a lit top, bright edges
    plate(L, [bl, br, tr, tl].map(T), R, { bias: -0.08 });
    plate(L, [tl, tr, add(tr, [-4, -5]), add(tl, [-4, -5])].map(T), R, { bias: 0.25 });
    tube(L, [T(bl), T(tl)], [2.6, 2.6], R.slice(1, 5), { flat: true }); tube(L, [T(br), T(tr)], [2.6, 2.6], R.slice(3), { flat: true });
    line(L, T(tl), T(tr), R[7]);
  }, { sep: R[0] });
  // what it has swallowed, seen through the gel (a checker of it over the body): a skull, a sword, coins; when it melts
  // they lie on the floor, seen whole
  F.part((L, T) => {
    const k = mt > 0.6 ? [4, -3] : [2 + sh * 0.5, -h * 0.55], sk = T(k);
    ball(L, sk, 4.4, 4, BONE, { bias: 0.05 }); L.rect(Math.round(sk[0]) - 1, Math.round(sk[1]), 2, 2, VOID); L.rect(Math.round(sk[0]) + 2, Math.round(sk[1]), 2, 2, VOID); L.rect(Math.round(sk[0]), Math.round(sk[1]) + 3, 3, 1, BONE[1]);
    const s0 = mt > 0.6 ? [-14, -1] : [-12 + sh * 0.3, -h * 0.3], s1 = mt > 0.6 ? [-2, -1] : [-4 + sh * 0.7, -h * 0.82]; line(L, T(s0), T(s1), BONE[2], 2); line(L, T(s0), T(add(s0, [-1, 2])), P.slag[3], 2);
    for (let i = 0; i < 3; i++) { const q = T(mt > 0.6 ? [10 + i * 4, -1] : [8 - i * 5 + sh * 0.3, -h * (0.2 + i * 0.12)]); L.rect(Math.round(q[0]), Math.round(q[1]), 3, 2, P.slag[6 - (i & 1)]); }
    if (mt < 0.6) for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.a(x, y) && !veilAt(x, y, 0.5)) L.d[y * L.w + x] = 0;
  });
  F.part((L, T) => glint(L, T(add(tr, [-7, 3])), R[7], 3));
}
const gelcube = { size: [90, 80, 45, 62], base: { lean: 0, sq: 0, wob: 0 }, draw: (F, p) => drawCube(F, p) };
gelcube.anims = {
  idle: { loop: true, frames: cycle(4, 8, (t) => ({ wob: t * 6.28 })) },
  walk: { loop: true, frames: cycle(4, 7, (t) => ({ wob: t * 6.28, lean: 0.15 + Math.sin(t * 6.28) * 0.1, sq: Math.abs(Math.sin(t * 6.28)) * 0.15 })), speed: 0.5 },
  attack: { loop: false, hit: 2, frames: [[8, { lean: -0.6, sq: -0.1 }], [8, { lean: -0.8, sq: -0.15, wob: 1 }], [4, { lean: 1.2, sq: 0.3 }], [14, { lean: 1.4, sq: 0.4, wob: 2 }], [8, { lean: 0.5, sq: 0.1 }], [6, {}]] },
  hurt: { loop: false, frames: [[3, { lean: -0.3, sq: 0.3, wob: 3 }], [6, { wob: 4 }]] },
  death: { loop: false, frames: [[6, { melt: 0.3, sq: 0.3 }], [6, { melt: 0.7 }], [24, { melt: 1 }], ...fadeOut({ melt: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the ink blot
// a pool of black ink with three pale slits for eyes that rears up and flings a fan of ink. Pose: rear, fling, ph,
// air (hopping away), spread (dying: a stain)
function drawInk(F, p) {
  const R = P.ink, rr = p.rear || 0, fl = p.fling || 0, air = p.air || 0, sp = p.spread || 0;
  F.part((L, T) => {
    ball(L, T([0, -2]), 14 + sp * 10 - air * 4, 3 + (1 - sp) * 1.4, R, { bias: -0.05, flat: 0.5 });
    if (sp < 0.9) {
      const top = [fl * 8 - rr * 3, -10 - rr * 18 + air * 2], c1 = mid([0, -2], top, 0.5);
      tube(L, [T([-2, -2]), T(c1), T(top)].map((q) => q), [14 * (1 - sp), 11, 9 - fl * 2], R, { bias: 0.08, pat: (s, u) => (s > 0.35 && s < 0.6 ? 1 : 0) });
      ball(L, T(top), 6.4 - fl, 5.6, R, { bias: 0.1 });
      glint(L, T(add(top, [2, -3])), R[5], 2);
      // the three pale eye-slits
      for (let i = 0; i < 3; i++) { const q = T(add(top, [-2 + i * 3, 1 - (i === 1 ? 1 : 0)])); L.rect(Math.round(q[0]), Math.round(q[1]), 1, 2, P.silk[3 - (i === 1 ? 0 : 1)]); }
      if (fl > 0.3) for (let i = 0; i < 4; i++) ball(L, T(add(top, dv(110 - i * 30), 9 + fl * 4)), 1.8, 1.4, R, { bias: 0.15 });
    }
  });
}
const inkblot = { size: [76, 60, 38, 50], base: { rear: 0, fling: 0 }, draw: (F, p) => drawInk(F, p) };
inkblot.anims = {
  idle: { loop: true, frames: [[12, {}], [10, { rear: 0.12 }]] },
  walk: { loop: true, frames: cycle(4, 7, (t) => ({ rear: Math.abs(Math.sin(t * 6.28)) * 0.2, fling: Math.sin(t * 6.28) * 0.2 })), speed: 0.6 },
  attack: { loop: false, hit: 3, frames: [[6, { rear: 0.5, fling: -0.4 }], [6, { rear: 0.9, fling: -0.8 }], [6, { rear: 1, fling: -1 }], [3, { rear: 0.7, fling: 1 }], [8, { rear: 0.4, fling: 0.8 }], [6, { rear: 0.1 }]] },
  hop: { loop: true, frames: [[6, { air: 1, rear: 0.4 }]] },
  hurt: { loop: false, frames: [[3, { rear: 0.4, fling: -0.6 }], [5, {}]] },
  death: { loop: false, frames: [[5, { rear: 0.5, spread: 0.3 }], [6, { spread: 0.8 }], [20, { spread: 1 }], ...fadeOut({ spread: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the gazing ooze
// a mound of yellow bile with eyes adrift in it; the great eye rolls to fix him, burns, and looses a bolt of bile.
// Pose: aim (0 level, 1 up a little, 2 up steeply), glow, blink, melt
function drawEye(F, p) {
  const R = P.bile, E = P.eye, I = P.iris, aim = p.aim || 0, gw = p.glow || 0, mt = p.melt || 0, c = [0, -12 + mt * 6];
  F.part((L, T) => { goo(L, T, c, 16 + mt * 6, 12 - mt * 6, R, { pat: (x, y, u, v) => (hash(x >> 1, y >> 1, 11) > 0.86 ? -1 : 0) }); });
  F.part((L, T) => {
    // the little eyes, adrift in it, each looking its own way
    for (let i = 0; i < 3; i++) { const q = T(add(c, [[-9, -4, 6][i], [3, -6, 5][i] + Math.sin((p.ph || 0) + i) * 1])); L.ellipse(q[0], q[1], 2.4, 2, p.blink ? R[1] : E[2]); if (!p.blink) L.rect(Math.round(q[0]) + (i - 1), Math.round(q[1]), 2, 1, VOID); }
    // the great eye at the front, its iris turned up by aim, burning brighter as it charges
    const ec = add(c, [7, -4 + mt * 3]), er = 5.4 - mt * 2; ball(L, T(ec), er, er * (p.blink ? 0.25 : 0.95), E, { bias: 0.05 });
    if (!p.blink) { const ia = 90 + aim * 30, ic = along(ec, 180 - ia + 180 - 180 + (90 - ia) * 0 + 0, 0), io = add(ec, [Math.sin((ia * Math.PI) / 180) * 2.2, -Math.cos((ia * Math.PI) / 180) * 2.2 * -1 * -1]); void ic;
      const iq = T([ec[0] + Math.cos((aim * 30 * Math.PI) / 180) * 2.2, ec[1] - Math.sin((aim * 30 * Math.PI) / 180) * 2.2]); void io;
      L.ellipse(iq[0], iq[1], 2.6, 2.6, I[Math.min(4, 1 + Math.round(gw * 3))]); L.rect(Math.round(iq[0]), Math.round(iq[1]) - 1, 1, 2, VOID); }
    glint(L, T(add(ec, [1, -er * 0.7])), E[3], 2);
  }, { sep: R[0] });
}
const eyeooze = { size: [70, 50, 35, 40], base: { aim: 0, glow: 0, ph: 0 }, draw: (F, p) => drawEye(F, p) };
eyeooze.anims = {
  idle: { loop: true, frames: [[12, { ph: 0 }], [10, { ph: 1.5 }], [3, { ph: 2, blink: 1 }], [10, { ph: 3 }]] },
  walk: { loop: true, frames: cycle(4, 8, (t) => ({ ph: t * 6.28 })), speed: 0.4 },
  hurt: { loop: false, frames: [[3, { blink: 1 }], [6, { blink: 1, ph: 2 }]] },
  death: { loop: false, frames: [[5, { blink: 1, melt: 0.3 }], [6, { blink: 1, melt: 0.8 }], [20, { blink: 1, melt: 1 }], ...fadeOut({ blink: 1, melt: 1 })] },
};
for (let a = 0; a <= 2; a++) eyeooze.anims['attack' + a] = { loop: false, hit: 3, frames: [[6, { aim: a, glow: 0.3 }], [6, { aim: a, glow: 0.7 }], [6, { aim: a, glow: 1 }], [4, { aim: a, glow: 0.2 }], [8, { aim: a }]] };

// jump (crouch, rising, falling) and land: the goo sinks into itself, stretches tall as it leaves the floor (hoisted a
// few pixels), and splats on landing. The cellar slime's are by size (jump0..2; its land0..2 already splat), like the rest of its frames.
const leap = (k, crouch, rise, fall, land, settle) => Object.assign(k.anims, {
  jump: { loop: false, frames: [[6, crouch], [6, rise], [6, fall]] }, land: { loop: false, frames: [[4, land], [6, settle]] } });
for (const sz of [0, 1, 2]) Object.assign(slime.anims, {
  ['jump' + sz]: { loop: false, frames: [[6, { sz, sq: 0.55 }], [6, { sz, air: 1, sq: -0.25, hoist: 3 + sz }], [6, { sz, air: 0.8, sq: -0.1, hoist: 1 }]] } });
leap(mold, { rise: 0.05, ph: 1 }, { rise: 0.45, ph: 2, hoist: 3 }, { rise: 0.3, crash: 0.5, ph: 3, hoist: 1 }, { rise: 0.1, crash: 1 }, { rise: 0.05, ph: 1 });
leap(tar, { rise: 0, topple: -0.15, ph: 1 }, { rise: 0.6, ph: 2, hoist: 3 }, { rise: 0.4, topple: 0.3, ph: 3, hoist: 1 }, { rise: 0, topple: 0.4, ph: 1 }, { rise: 0.05, topple: 0.1 });
leap(bubbler, { sq: 0.55 }, { sq: -0.4, ph: 2, hoist: 4 }, { sq: -0.2, ph: 3, hoist: 1 }, { sq: 0.7 }, { sq: 0.15 });
leap(drip, { flat: 0.7 }, { fall: 1, hoist: 4 }, { fall: 1, hoist: 1 }, { flat: 1, spl: 0.3 }, { flat: 0.4 });
leap(puddle, { up: 0.05, ph: 1 }, { up: 0.5, ph: 2, hoist: 3 }, { up: 0.3, slap: 0.3, ph: 3, hoist: 1 }, { up: 0, ph: 1 }, { up: 0.1 });
leap(quicksilver, { sq: 0.6, lean: -0.2 }, { sq: -0.4, lean: 0.3, hoist: 4 }, { sq: -0.2, lean: 0.2, hoist: 1 }, { sq: 0.8 }, { sq: 0.2 });
leap(slag, { heave: -0.4, ph: 1 }, { heave: 0.6, ph: 2, hoist: 2 }, { heave: 0.3, ph: 3, hoist: 1 }, { heave: -0.6, ph: 1 }, { heave: -0.2 });
leap(gelcube, { sq: 0.5, lean: -0.1 }, { sq: -0.3, wob: 1, hoist: 3 }, { sq: -0.15, lean: 0.2, wob: 2, hoist: 1 }, { sq: 0.6, wob: 3 }, { sq: 0.2, wob: 4 });
leap(inkblot, { spread: 0.15 }, { air: 1, rear: 0.4, hoist: 3 }, { air: 0.8, rear: 0.2, hoist: 1 }, { spread: 0.2 }, { rear: 0.1 });
leap(eyeooze, { melt: 0.15 }, { ph: 1, hoist: 3 }, { ph: 2, hoist: 1 }, { melt: 0.2, blink: 1 }, { ph: 0 });
for (const k of ['jump', 'land']) drip.anims[k].frames.forEach((f) => (f[2] = { clip: true }));
export const KINDS = { slime, mold, acidjelly, tar, bubbler, drip, puddle, quicksilver, slag, gelcube, inkblot, eyeooze };

function bakeShots(atlas, meta, preview) {
  // an acid drop falling from the jelly, and its splash
  bakeShot(atlas, meta, preview, 'drop', 2, 12, (L, i, T) => { const c = T([0, 0]); tube(L, [add(c, [0, -3 - i]), add(c, [0, 1])], [1, 3.4], P.acid, { bias: 0.2 }); });
  bakeShot(atlas, meta, preview, 'dropsplat', 3, 20, (L, i, T) => { const c = T([0, 3]); for (let j = 0; j < 4; j++) ball(L, add(c, dv(120 + j * 40), 2 + i * 2.6), 1.6 - i * 0.3, 1.4, P.acid, { bias: 0.2 }); });
  // the bubbler's bubble (four wobbles) and its pop
  bakeShot(atlas, meta, preview, 'bubble', 4, 20, (L, i, T) => { const c = T([0, 0]), rx = 6 + Math.sin(i * 1.57) * 0.8, ry = 6 - Math.sin(i * 1.57) * 0.8; L.ellipse(c[0], c[1], rx, ry, (x, y, u, v) => (u * u + v * v > 0.62 ? P.bubble[3 + ((u + v) < -0.4 ? 1 : 0)] : veilAt(x, y, 0.35) ? P.bubble[1] : 0)); glint(L, [c[0] + 1, c[1] - 4], P.bubble[5], 2); });
  bakeShot(atlas, meta, preview, 'pop', 3, 24, (L, i, T) => { const c = T([0, 0]); for (let j = 0; j < 6; j++) { const q = add(c, dv(j * 60 + i * 15), 4 + i * 3); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 1 + (i < 2 ? 1 : 0), P.bubble[4 - i]); } }, { outline: false });
  // a molten glob (eight headings), and the fire it leaves where it lands
  bakeShot(atlas, meta, preview, 'glob', 8, 18, (L, i, T) => { const d = dv(90 - i * 45), c = T([0, 0]); tube(L, [add(c, d, -5), add(c, d, 1.6)], [1.4, 5.6], P.slag.slice(2), { bias: 0.2 }); });
  bakeShot(atlas, meta, preview, 'burn', 3, 24, (L, i, T) => { const c = T([0, 6]); for (let j = 0; j < 4; j++) { const x = (j - 1.5) * 4, h = 6 + ((j + i) % 3) * 3; tube(L, [add(c, [x, 0]), add(c, [x + (i - 1), -h])], [3.4, 1], P.ember.slice(1), { bias: 0.15, flat: true }); } ball(L, c, 9, 1.6, P.slag.slice(2, 7), { bias: 0.1 }); });
  // ink drops (eight headings) and their splats
  bakeShot(atlas, meta, preview, 'inkdrop', 8, 14, (L, i, T) => { const d = dv(90 - i * 45), c = T([0, 0]); tube(L, [add(c, d, -3.6), add(c, d, 1.4)], [1.2, 4], P.ink.slice(1), { bias: 0.2 }); glint(L, add(c, [0, -1]), P.ink[5], 2); });
  bakeShot(atlas, meta, preview, 'inksplat', 3, 24, (L, i, T) => { const c = T([0, 4]); ball(L, c, 5 + i * 2.4, 1.6, P.ink, { bias: 0.05 }); for (const s of [-1, 1]) ball(L, add(c, [s * (7 + i * 3), -1 - (i === 0 ? 1 : 0)]), 1.6, 1.2, P.ink, { bias: 0.1 }); });
  // a bolt of bile from the great eye, sixteen headings
  bakeShot(atlas, meta, preview, 'bolt', 16, 20, (L, i, T) => { const d = dv(90 - i * 22.5), c = T([0, 0]); tube(L, [add(c, d, -7), add(c, d, -2), add(c, d, 2.4)], [1, 3, 4.6], P.bile, { bias: 0.2 }); });
  // a puff of sump water where the puddle slaps down
  bakeShot(atlas, meta, preview, 'spray', 3, 28, (L, i, T) => { const c = T([0, 6]); for (let j = 0; j < 5; j++) { const q = add(c, dv(130 + j * 25), 3 + i * 4); ball(L, q, 2 - i * 0.4, 1.6, P.bubble.slice(1, 5), { bias: 0.1 }); } });
}

export function bake() {
  const { atlas, meta, preview } = bakeKinds(KINDS, 'o_');
  bakeShots(atlas, meta, preview);
  bake.preview = preview;
  return { atlas, meta };
}

if (process.argv[1] && process.argv[1].endsWith('slimes.mjs')) {
  const out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_beasts/', only = process.argv[2];
  const { atlas } = bake(), b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (const id of [...Object.keys(KINDS), 'shots']) if (!only || only === id) kindSheet(bake.preview, id, id, `${out}slimes_${id}.png`, +(process.env.SCALE || 3));
  if (process.argv[3]) zoom(bake.preview, only, process.argv[3].split(',').map((s) => s.split(':')).map(([a, i]) => [a, +i]), `${out}zoom.png`, 6);
  if (!only) familySheet(bake.preview, Object.keys(KINDS), `${out}slimes_family.png`, 3);
}
