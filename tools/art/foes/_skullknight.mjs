// The Skull Knight (kind `skullknight`, atlas foe_lords) on the garrison's plate rig (tools/art/foes/_plate.mjs): a
// knight of the Ossuary Guard, the death cult that keeps the Bone Yards. A living man in plate lacquered the ivory of old
// bone, most of it seen in its grey shadow plane, its lights warm: a great helm with a blunted ogive crown, a darker
// riveted band round it at the sight and one slit across the face broken by the nasal; a black sword belt with a bone
// buckle; a black kite shield with the Guard's skull on it in bone, carried before him on the far arm; an arming sword of
// bright steel with a bone cross and pommel, carried on the near shoulder, the forearm up across the breast and the fist
// closed on the grip at the collar. He keeps behind the shield and cuts down over it: the hands go up behind the helm for
// the tell, and the cut's smear is the blade's own steel, in dither. To die he goes over backwards like a felled tree,
// the sword still in his hand; his shield lands point down and stands at his feet like a headstone; and last of all he
// lays the sword on his breast like the effigy on a tomb, the helm in profile on its back, the toes up. Timing, boxes and
// events are the old clips' to the tick (src/foes/lords.js reads them; lords.mjs puts them in the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, ENV, f, add, sub, len, perp, unit, clamp, local, bar, blend, shear, bayer, VOID } from './_plate.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const BN = PH.bone, BK = PH.black, ST = PH.plate, WX = ENV.wax, K = 1.03;
// the plate's ramp: the body of each piece in the bone ramp's grey shadow plane, its lit edges warmed to ivory (wax);
// the brightest only on crests (the helm's lit face, the sabatons' and gauntlets' grids), so the hero stays brightest
const IV = [BN[0], BN[1], PH.ash[4], BN[2], WX[1], WX[2], BN[5]];

// ---- the great helm: 0-6 the plate's ramp, k the dark of the sight. An ogive crown blunted at its point; a band of
// darker plate riveted round it at the sight, the sight one slit across the face broken by the nasal bar; the face plate
// below swelling forward to the chin. Seen lying on its back (`lie`), the crown toward his head and the face up
const HELM = { at: [6, 15], mt: [6, 1], shear: 0.16, g: [
  '.....2345....',
  '....123456...',
  '...1223455...',
  '..12233455...',
  '..122334455..',
  '.1222333445..',
  '.11112222333.',
  '.1222kkkk4kkk',
  '.122223333344',
  '.11112222333.',
  '.12233344556.',
  '.122333445566',
  '.122333444556',
  '..12233344455',
  '..1222333444.',
  '...11222333..'] };
const LIE = { at: [15, 7], g: [
  '.....45566665...',
  '...34kkkk3kkk5..',
  '..23344223344455',
  '.1233443223344..',
  '01223333223334..',
  '0112223212223331',
  '.011112101112221',
  '..0001100000111.'] };
// ---- the kite shield: board faced black, a bone rim, the Guard's skull on it in bone. Built as a grid (digits bone,
// a-d the black of the field, k the sockets) and seen at the angles a grid can be: upright, its top tipped forward or
// back (its rows slid along)
const SW = 14, SHH = 25;
const halfW = (r) => (r === 0 ? 4.6 : r === 1 ? 6.4 : r < 10 ? 7 : 7 * Math.pow(1 - (r - 9) / (SHH - 9), 0.8) + 0.4);
const SKULL = [
  '.24442.',
  '2455554',
  '4555554',
  '5kk5kk4',
  '5kk4kk3',
  '445k543',
  '.45554.',
  '.4.4.3.',
];
function shieldRows() {
  const inside = (x, r) => r >= 0 && r < SHH && Math.abs(x + 0.5 - SW / 2) <= halfW(r);
  const rows = [];
  for (let r = 0; r < SHH; r++) {
    let s = '';
    for (let x = 0; x < SW; x++) {
      if (!inside(x, r)) { s += '.'; continue; }
      const L = !inside(x - 1, r), Rt = !inside(x + 1, r), U = !inside(x, r - 1), D = !inside(x, r + 1);
      if (L || Rt || U || D) { s += U && !L ? (x > SW / 2 ? '5' : '4') : Rt ? (r < 10 ? '4' : '3') : L ? (r < 4 ? '2' : '1') : D ? '1' : '3'; continue; }
      const t = (x + 0.5) / SW;                                               // across the face, left to right (to the light)
      s += t < 0.2 ? 'a' : t > 0.72 && r > 1 && r < 12 ? 'd' : t > 0.55 ? 'c' : 'b';
    }
    rows.push(s);
  }
  // the device, centred on the upper face
  SKULL.forEach((row, j) => { const r = 4 + j; rows[r] = [...rows[r]].map((c, x) => { const q = row[x - 3]; return q && q !== '.' ? q : c; }).join(''); });
  return rows;
}
const SH0 = { g: shieldRows(), at: [6, 9] };
const SHIELDS = { up: SH0, fwd: shear(SH0, 0.22), back: shear(SH0, -0.2) };
const SHPAL = { a: BK[1], b: BK[2], c: BK[3], d: BK[4], k: VOID };

// ---- the arming sword: a bone pommel, the grip in black leather, a straight bone cross, a blade of bright steel with
// one lit edge and a fuller down its forte. Carried on the shoulder (the arm behind it), the fist closed on the grip at
// his collar and the cross on the front of the pauldron are drawn with it, ringed in ink so they stand off the plate
const BLADE = 30, GRIPL = 3, WLEN = BLADE + 3;
function sword(L, h, u, p, _R, ctx) {
  const n = perp(u), dm = p.far ? 1 : 0, S = (i) => ST[clamp(i - dm, 0, 6)];
  const held = p.carry && p.armBehind && !p.far && !p.lying && p.hn !== 'none';
  bar(L, add(h, u, 3), u, 0, BLADE, 1.6, (t, s) => {
    const hw = t < BLADE - 6 ? 1.6 : 1.6 * (BLADE - t) / 6 + 0.3; if (Math.abs(s) > hw) return 0;
    if (s > hw - 0.8) return S(6);
    if (s < -hw + 0.8) return S(2);
    if (t < BLADE * 0.6 && Math.abs(s) < 0.4) return S(3);
    return s > 0 ? S(5) : S(4);
  });
  const M = held ? new L.constructor(L.w, L.h) : L;
  bar(M, h, u, -GRIPL, 1.2, 0.8, (t, s) => (Math.abs(t + 2.4) < 0.5 ? BK[3] : BK[s > 0 ? 3 : 1]));
  local(M, add(h, u, -GRIPL - 1.2), u, n, 3, (a, b) => (Math.hypot(a * 1.1, b) < 1.7 ? BN[b > 0.3 ? 5 : b < -0.7 ? 2 : 4] : 0));
  cross(M, h, u);
  if (!held) return;
  // the forearm, up across the breast from the elbow to the collar, over the pauldron's lames
  const el = ctx.T(ctx.g.armN.el), fa = unit(el, h), fl = len(sub(h, el));
  bar(M, el, fa, 1.4, fl - 1, 1.2, (t, s) => (s > 0.5 ? IV[4] : s < -0.6 ? IV[2] : IV[3]));
  fist(M, h);
  // the ink round the hilt and the fist, where they lie on the plate or the blade (the outline takes the open air)
  const under = ctx.F.img, w = L.w, hh = L.h, A = (x, y) => x >= 0 && y >= 0 && x < w && y < hh && M.a(x, y);
  for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) {
    if (M.a(x, y) || !(under.a(x, y) || L.a(x, y))) continue;
    if (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1)) L.px(x, y, BK[0]);
  }
  L.blit(M, 0, 0);
}

// the cross: five pixels of bone across the blade, two thick, against the fist, lit on its upper arm
function cross(L, h, u) {
  const n = perp(u), up = n[1] < 0 ? 1 : -1;
  for (const [at, rear] of [[3.4, 1], [2.5, 0]]) {
    const c = add(h, u, at);
    for (let i = -2; i <= 2; i++) { const q = add(c, n, i), j = i * up; L.px(Math.floor(q[0]), Math.floor(q[1]), rear ? BN[j > 1 ? 4 : j > -1 ? 3 : 2] : BN[j > 1 ? 5 : j > -1 ? 4 : 3]); }
  }
}
// the near fist closed on the grip, three by three, lit from above and in front
function fist(L, h) {
  const x = Math.round(h[0] - 0.5), y = Math.round(h[1] - 0.5);
  [[IV[4], IV[5], IV[6]], [IV[2], IV[3], IV[4]], [IV[1], IV[2], IV[3]]].forEach((row, j) => row.forEach((c, i) => L.px(x - 1 + i, y - 1 + j, c)));
}

// ---- the shield where it is: on the far fist (at its offset), or loose (in the air, or lying on the floor)
function shieldAt(L, T, g, p) {
  if (p.shAt) {
    const [x, h, key] = p.shAt;
    const S = SHIELDS[key], q = T([x, -h]); L.blit(SIMG[key], Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1])); return;
  }
  if (p.sv === null) return;
  const key = p.sv || 'up', S = SHIELDS[key], d = p.sd || [1, 0], q = T(add(g.armF.hand, [d[0], -d[1]]));
  L.blit(SIMG[key], Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1]));
}
const R = plateRig({
  M: IV, k: K, wide: 1.1, chest: 1.06, armW: 0.94, rim: 4, helm: HELM, neck: 0.3, pauldron: 1.12, farPauldron: 0.9,
  stand: { hip: [0, 32], lean: 4, curl: 1, anT: [6, 44], w: 240, armBehind: 1, carry: 1, afT: [14, 35], hf: 'fist', fn: [6, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN,
  weapon: sword,
  // the sword belt in black leather, a bone buckle
  torso: ({ u, v, df, db, bl }) => {
    if (u > bl - 0.8 && u < bl + 0.9) { if (v > 1.4 && v < 3.2) return BN[u > bl ? 5 : 3]; return BK[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    return undefined;
  },
  // the shield, over the breast (and under the helm and the sword arm), unless it is up before the helm
  over: (L, { T, g, p }) => { if (!p.shFront) shieldAt(L, T, g, p); },
  overSep: BK[0],
  front: (L, ctx) => {
    const { T, g, p } = ctx;
    // the tell: the hands go up behind the helm, so the helm is laid again over the arm and the hilt
    if (p.helmFront && ctx.head) { const { x, y, H } = ctx.head; ctx.F.part((M) => M.blit(helmImg(H), x, y), { sep: R.S[0] }); }
    if (p.shFront) shieldAt(L, T, g, p);
    if (p.effigy) effigy(L, T, p.effigy);
    if (p.toes) toes(L, ctx);
  },
  // the blade's smear, laid after the ink so its dither stays open, and only in the air round him
  glow: (L, { F, T, p }) => { if (p.fan) drawFan(L, p.fan, T, F.img); },
});
const SIMG = Object.fromEntries(Object.entries(SHIELDS).map(([k, v]) => [k, R.G(v.g, SHPAL)]));

R.HELMS.lie = LIE;
const HIMG = new Map(), helmImg = (H) => { if (!HIMG.has(H)) HIMG.set(H, R.G(H.g, { k: VOID })); return HIMG.get(H); };
// a blade's smear: the sector the blade swept about the fist, in its own cool steel, all of it dither: nothing in its
// first third out from the fist, thin toward the tail of the sweep, a broken one-pixel rim on the point's path in the
// last third of it
function drawFan(L, fn, T, under) {
  const c = T(fn.c), a0 = fn.a0, a1 = fn.a1, ccw = a1 < a0, R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 1) continue; let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1 && t > 0.66;
    if (k < 0.34) continue;
    let d = (0.1 + 0.42 * k) * t ** 1.4;
    if (rim) d = Math.min(0.6, d + 0.24);
    else if (t > 0.9) d = Math.min(0.5, d + 0.12);
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? ST[t > 0.85 ? 6 : 5] : d > 0.34 ? ST[5] : ST[4]);
  }
}
const fanOf = (c, ta, tb, dirn = 1, sweep = 1.7) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  if (dirn > 0) while (a1 < s0) a1 += Math.PI * 2; else while (a1 > s0) a1 -= Math.PI * 2;
  const a0 = Math.abs(a1 - s0) > sweep ? a1 - Math.sign(a1 - s0) * sweep : s0;
  return { c, a0, a1, r1 };
};
// the effigy: the sword laid on his breast, the point to his feet; both fists on the grip under the cross, the pommel at
// his chin. h: where the fists are [x, height]
function effigy(L, T, h) {
  const q = T([h[0], -h[1]]), x = Math.round(q[0]), y = Math.round(q[1]);
  for (let t = 0; t < BLADE; t++) { const e = t > BLADE - 4; L.px(x + 3 + t, y - 1, e && t > BLADE - 2 ? 0 : ST[6]); L.px(x + 3 + t, y, e ? ST[4] : t < BLADE * 0.6 ? ST[3] : ST[4]); }
  for (let j = -2; j <= 2; j++) L.px(x + 2, y + j, j < 0 ? BK[4] : BK[2]);
  for (let i = -1; i <= 1; i++) for (let j = -2; j <= 1; j++) L.px(x + i, y + j, IV[j === -2 ? (i === 1 ? 5 : 4) : j === 1 ? 2 : i === -1 ? 3 : 4]);
  L.px(x - 2, y - 1, BK[3]); L.px(x - 2, y, BK[1]);
  for (const [dx, dy, c] of [[-4, -1, BN[5]], [-3, -1, BN[4]], [-4, 0, BN[3]], [-3, 0, BN[2]]]) L.px(x + dx, y + dy, c);
}

// lying on his back, the sabatons stand toes up. The rig draws them for a foot on the floor, so past the ankle they are
// cut away (not the blade lying by them); the soles close the end of the legs and the two toes stand up off them, two bumps of two pixels
function toes(L, { F, T, g }) {
  const a = T(g.legN.ankle), xa = Math.round(a[0]), ya = Math.round(a[1]), fl = F.oy;
  const steel = new Set(ST);
  for (let x = xa + 2; x <= xa + 7; x++) for (let y = ya - 7; y < fl; y++) if (!steel.has(F.img.get(x, y))) F.img.px(x, y, 0);
  let yt = 0; while (yt < fl && !F.img.a(xa - 1, yt)) yt++;
  if (yt >= fl) return;
  for (let y = yt; y < fl; y++) L.px(xa + 1, y, y < fl - 2 ? IV[4] : IV[3]);
  for (const [x, near] of [[xa, 1], [xa - 3, 0]]) {
    L.px(x, yt - 2, IV[near ? 4 : 3]); L.px(x + 1, yt - 2, IV[near ? 6 : 4]);
    L.px(x, yt - 1, IV[near ? 3 : 2]); L.px(x + 1, yt - 1, IV[near ? 4 : 3]);
  }
}

const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const fan = (a, b, d = 1, sweep = 1.7) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), d, sweep);
// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };

function anims() {
  // idle: behind the shield, the sword at rest on his shoulder; he breathes: the helm and the shield settle a pixel and
  // lift, the sword hand after them
  const idle = { loop: true, frames: [
    f(12, P({})),
    f(8, P({ hy: -1, sd: [1, -1] })),
    f(12, P({ hy: -1, sd: [1, -1], anT: [6, 43] })),
    f(8, P({ anT: [6, 43] })),
  ] };
  // walk: a slow, guarded march, each foot planted five frames of eight; the shield and the sword ride the steps
  const W = { adv: 3, x0: 6, n: 8, pl: 5, lift: [3, 4.6, 2.4] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({
    hip: [0, 32 + bob[i]], lean: 6 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4),
    anT: [6 + roll[i], 44 + bob[(i + 7) % 8]], afT: [14 - roll[i], 35 + bob[(i + 7) % 8]],
  }), { adv: 3 })) };

  // the cut: the sword comes up off the shoulder as the shield goes out before him; it is raised high behind his helm
  // and held there (the tell); then he steps in under the shield and brings it over the top, level through your chest,
  // and on down to his waist at full stretch; then back behind the shield and onto the shoulder
  const a0 = P({ carry: 0, helmFront: 1, hip: [-1, 32], lean: 0, curl: -1, anT: [-3, 53], w: 230, afT: [15, 36], fn: [6, 0, 0], ff: [-7, 0, 0], ht: -2 });
  const a1 = P({ carry: 0, helmFront: 1, hip: [-3, 31], lean: -6, curl: -5, tw: -0.6, anT: [-11, 58], w: 235, afT: [16, 37], fn: [6, 0, -14], ff: [-7, 0, 0], ht: -6 });
  const a2 = P({ armBehind: 0, hip: [1, 31], lean: 6, curl: 2, tw: 0.3, anT: [9, 60], w: 135, afT: [13, 34], sd: [0, -1], fn: [12, 1, -4], ff: [-7, 0, 0], ht: -3 });
  const a3 = P({ armBehind: 0, hip: [6, 29], lean: 22, curl: 4, tw: 1, anT: [27, 44], w: 90, afT: [9, 30], sd: [-1, -1], fn: [16, 0, 0], ff: [-5, 1.5, 18], ht: 4 });
  const a4 = P({ armBehind: 0, hip: [6, 28], lean: 24, curl: 5, tw: 1, anT: [27, 39], w: 82, afT: [9, 29], sd: [-1, -1], fn: [16, 0, 0], ff: [-5, 1.8, 22], ht: 6 });
  const a5 = P({ armBehind: 0, hip: [6, 28], lean: 24, curl: 5, tw: 1, anT: [26, 36], w: 76, afT: [9, 29], sd: [-1, -1], fn: [16, 0, 0], ff: [-5, 1.8, 22], ht: 7 });
  const a6 = P({ armBehind: 0, hip: [3, 30], lean: 14, curl: 3, tw: 0.5, anT: [13, 36], w: 70, afT: [11, 31], fn: [11, 2, -6], ff: [-7, 0, 0], ht: 3 });
  const a7 = { ...mix(a6, GUARD, 0.6), w: 240, armBehind: 1, carry: 1, fn: [6, 0, 0], ff: [-7, 0, 0] };
  const attack = { loop: false, frames: [
    f(4, a0), f(10, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, fan: fan(a1, a2, 1, 0.9) }),
    f(2, { ...a3, fan: fan(a2, a3, 1, 1.2) }, { hit: [29, -49, 31, 8] }),
    f(5, { ...a4, fan: fan(a3, a4, 1, 0.3) }, { hit: [31, -42, 30, 10] }),
    f(3, a5, { hit: [30, -40, 30, 12] }),
    f(4, a6), f(5, a7),
  ] };

  // block: the shield up before the helm with its top tipped at you, the helm down behind its rim, the sword cocked on
  // the shoulder for the answer, the feet set wide
  const block = { loop: true, frames: [f(6, P({ carry: 0, helmFront: 1, hip: [-1, 30], lean: 10, curl: 3, tw: -0.3, anT: [4, 47], w: 240, afT: [12, 44], sv: 'fwd', sd: [1, 1], shFront: 1, fn: [9, 0, 0], ff: [-10, 1.5, 18], ht: 8, hy: -1 }))] };

  // hurt: the blow gets past the shield: he is rocked back on his heels, the helm snapped back, the shield knocked out
  // wide and the sword arm thrown up off the shoulder; then he settles back behind the shield
  const hurt = { loop: false, frames: [
    f(4, P({ carry: 0, helmFront: 1, hip: [-3, 32], lean: -9, curl: -6, anT: [-3, 53], w: 235, afT: [16, 40], sv: 'back', ht: -12, fn: [7, 2, -14] })),
    f(8, P({ hip: [-2, 32], lean: -2, curl: -2, anT: [5, 45], w: 235, afT: [13, 35], ht: -4 })),
  ] };

  // death: the blow knocks him back; the shield's strap goes and it drops from his arm; he goes over backwards all of a
  // piece, like a felled tree, and hits the floor, the shield stuck point down at his feet; and last of all he draws
  // the sword onto his breast in both hands, the point to his feet, and lies like his own effigy
  const lie = { armBehind: 0, toes: 1, helm: 'lie', hip: [-21, 5], lean: -86, curl: -2, fn: [12, 1, -80], ff: [10, 1, -80], hx: 0, hy: -3, shAt: [21, 14, 'up'], sv: null };
  const laid = { wn: null, hn: 'none', hf: 'none', anT: [-26, 11], afT: [-24, 10], effigy: [-26, 11] };
  const death = { loop: false, frames: [
    f(5, P({ carry: 0, helmFront: 1, hip: [-3, 32], lean: -12, curl: -8, anT: [-3, 52], w: 225, afT: [17, 39], sv: 'back', ht: -14, fn: [7, 3, -18] })),
    f(6, P({ armBehind: 0, hip: [-6, 31], lean: -18, curl: -6, an: [-30, 30], w: 200, af: [60, 10], hf: 'open', shAt: [20, 26, 'back'], sv: null, ht: -10, fn: [8, 3, -24], ff: [-6, 0, 0] })),
    f(7, P({ armBehind: 0, hip: [-17, 21], lean: -46, curl: -4, an: [-80, 20], w: 260, af: [40, 10], hf: 'open', shAt: [22, 15, 'fwd'], sv: null, ht: -4, fn: [8, 5, -40], ff: [-4, 0, -10] })),
    f(5, P({ ...lie, anT: [-12, 4], w: 90, af: [80, 20], hf: 'open' })),
    f(3, P({ ...lie, anT: [-22, 11], w: 72, af: [80, 20], hf: 'open' })),
    f(18, P({ ...lie, ...laid })),
    ...[0.3, 0.55, 0.8].map((d) => f(5, P({ ...lie, ...laid }), { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, block, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.7 }));   // jump and land: tools/art/foes/_plated.mjs
export const rig = R;
