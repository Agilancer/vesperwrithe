// The Skull Knight (kind `skullknight`, atlas foe_lords) on the garrison's plate rig (tools/art/foes/_plate.mjs): a
// knight of the Ossuary Guard, the death cult that keeps the Bone Yards. A living man in plate lacquered the white of
// old bone: a sugarloaf great helm whose sight and breaths are cut dark like a death's head (the sight across the keel,
// a row of slots under it); a black sword belt with a bone buckle; a black kite shield with the Guard's skull on it in
// bone, carried up before him on the far arm; an arming sword of bright steel with a bone pommel, carried on the near
// shoulder. He keeps behind the shield and cuts down over it. To die he goes over backwards like a felled tree, his
// shield lands point down and stands at his feet like a headstone, and last of all he lays the sword on his breast like
// the effigy on a tomb. Timing, boxes and events are the old clips' to the tick (src/foes/lords.js reads them;
// lords.mjs puts them in the family's form).
import { plateRig, fanOf, f, add, perp, clamp, local, bar, blend, litSide, shear, bayer, VOID } from './_plate.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const BN = PH.bone, BK = PH.black, ST = PH.plate, SMR = PH.smear, K = 1.03;

// ---- the sugarloaf: 0-5 bone (the rig's metal), k the dark of the sight, the sockets and the breaths. The crown rises
// to a blunt point a little behind the brow; the face is one plate with a keel down it, the sight cut either side of the
// keel, the breaths cut in a row below it
const HELM = { at: [6, 15], mt: [4, 3], shear: 0.16, g: [
  '.....234.....',
  '....12345....',
  '...1123455...',
  '..011234455..',
  '..0112234455.',
  '.01112233455.',
  '.011122334455',
  '.0111223kk5kk',
  '.0111223kk4kk',
  '.011122334454',
  '.0111223k4k45',
  '.0111223k4k45',
  '.0111122k3k34',
  '.011112233334',
  '..0111122333.',
  '...00111222..'] };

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

// ---- the arming sword: a bone pommel, the grip in black leather, a straight black-iron cross, a blade of bright steel
// with one lit edge and a fuller down its forte
const BLADE = 30, GRIPL = 5, WLEN = BLADE + 3;
function sword(L, h, u, p) {
  const n = perp(u), lit = litSide(n), dm = p.far ? 1 : 0, S = (i) => ST[clamp(i - dm, 0, 6)];
  bar(L, h, u, -GRIPL, 1.2, 0.8, (t, s) => (Math.abs(t + 2.4) < 0.5 ? BK[3] : BK[s > 0 ? 3 : 1]));
  local(L, add(h, u, -GRIPL - 1.2), u, n, 3, (a, b) => (Math.hypot(a * 1.1, b) < 1.7 ? BN[b > 0.3 ? 5 : b < -0.7 ? 2 : 4] : 0));
  bar(L, add(h, u, 2), u, 0, 1, 3.6, (t, s) => (Math.abs(s) > 3 ? BK[4] : s > 0.5 ? BK[4] : BK[2]));
  bar(L, add(h, u, 3), u, 0, BLADE, 1.6, (t, s) => {
    const hw = t < BLADE - 6 ? 1.6 : 1.6 * (BLADE - t) / 6 + 0.3; if (Math.abs(s) > hw) return 0;
    if (s > hw - 0.8) return S(6);
    if (s < -hw + 0.8) return S(2);
    if (t < BLADE * 0.6 && Math.abs(s) < 0.4) return S(3);
    return s > 0 ? S(5) : S(4);
  });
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
  M: BN, k: K, wide: 1.1, chest: 1.06, armW: 0.94, rim: 4, helm: HELM, neck: 0.3, pauldron: 1.12, farPauldron: 0.9,
  stand: { hip: [0, 32], lean: 4, curl: 1, anT: [7, 40], w: 225, afT: [14, 36], hf: 'fist', fn: [6, 0, 0], ff: [-7, 0, 0] },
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
  front: (L, { T, g, p }) => { if (p.shFront) shieldAt(L, T, g, p); if (p.fan) drawFan(L, p.fan, T); },
});
const SIMG = Object.fromEntries(Object.entries(SHIELDS).map(([k, v]) => [k, R.G(v.g, SHPAL)]));

// a blade's smear in Phobos's warm light: the sector its edge swept about the fist, mostly dither
function drawFan(L, fn, T) {
  const c = T(fn.c), a0 = fn.a0, a1 = fn.a1, ccw = a1 < a0, R1 = fn.r1 + 1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r < fn.r0 || r > fn.r1) continue; let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const k = (r - fn.r0) / (fn.r1 - fn.r0), v = t * (0.45 + 0.55 * k);
    let c2 = 0;
    if (r > fn.r1 - 1.5) c2 = t > 0.55 ? SMR[3] : t > 0.2 ? SMR[2] : bayer(x, y) < t * 4 ? SMR[1] : 0;
    else if (t > 0.86 && k > 0.2) c2 = SMR[2];
    else if (v > 0.66) c2 = SMR[1];
    else if (v > 0.1 && bayer(x, y) < v * 1.5) c2 = SMR[v > 0.36 ? 1 : 0];
    if (c2) L.px(x, y, c2);
  }
}

const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const fan = (a, b, d = 1, sweep = 1.7, r0 = 0.5) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), d, sweep, r0);
// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };

function anims() {
  // idle: behind the shield, the sword at rest on his shoulder; he breathes: the helm and the shield settle a pixel and
  // lift, the sword hand after them
  const idle = { loop: true, frames: [
    f(12, P({})),
    f(8, P({ hy: -1, sd: [1, -1] })),
    f(12, P({ hy: -1, sd: [1, -1], anT: [7, 39] })),
    f(8, P({ anT: [7, 39] })),
  ] };
  // walk: a slow, guarded march, each foot planted five frames of eight; the shield and the sword ride the steps
  const W = { adv: 3, x0: 6, n: 8, pl: 5, lift: [3, 4.6, 2.4] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({
    hip: [0, 32 + bob[i]], lean: 6 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4),
    anT: [7 + roll[i], 40 + bob[(i + 7) % 8]], afT: [14 - roll[i], 36 + bob[(i + 7) % 8]],
  }), { adv: 3 })) };

  // the cut: the sword comes up off the shoulder as the shield goes out before him; it is raised high behind his helm
  // and held there (the tell); then he steps in under the shield and brings it over the top, level through your chest,
  // and on down to his waist at full stretch; then back behind the shield and onto the shoulder
  const a0 = P({ hip: [-1, 32], lean: 0, curl: -1, anT: [0, 52], w: 215, afT: [15, 36], fn: [6, 0, 0], ff: [-7, 0, 0], ht: -2 });
  const a1 = P({ hip: [-3, 31], lean: -6, curl: -5, tw: -0.6, anT: [-4, 58], w: 235, afT: [16, 37], fn: [9, 1.5, -10], ff: [-7, 0, 0], ht: -6 });
  const a2 = P({ hip: [1, 31], lean: 6, curl: 2, tw: 0.3, anT: [9, 60], w: 135, afT: [13, 34], sd: [0, -1], fn: [12, 1, -4], ff: [-7, 0, 0], ht: -3 });
  const a3 = P({ hip: [6, 29], lean: 22, curl: 4, tw: 1, anT: [27, 44], w: 90, afT: [9, 30], sd: [-1, -1], fn: [16, 0, 0], ff: [-5, 1.5, 18], ht: 4 });
  const a4 = P({ hip: [6, 28], lean: 24, curl: 5, tw: 1, anT: [27, 39], w: 82, afT: [9, 29], sd: [-1, -1], fn: [16, 0, 0], ff: [-5, 1.8, 22], ht: 6 });
  const a5 = P({ hip: [6, 28], lean: 24, curl: 5, tw: 1, anT: [26, 36], w: 76, afT: [9, 29], sd: [-1, -1], fn: [16, 0, 0], ff: [-5, 1.8, 22], ht: 7 });
  const a6 = P({ hip: [3, 30], lean: 14, curl: 3, tw: 0.5, anT: [13, 36], w: 70, afT: [11, 31], fn: [11, 2, -6], ff: [-7, 0, 0], ht: 3 });
  const a7 = { ...mix(a6, GUARD, 0.6), w: 215, fn: [6, 0, 0], ff: [-7, 0, 0] };
  const attack = { loop: false, frames: [
    f(4, a0), f(10, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, fan: fan(a1, a2, 1, 0.9, 0.6) }),
    f(2, { ...a3, fan: fan(a2, a3, 1, 1.2) }, { hit: [29, -49, 31, 8] }),
    f(5, { ...a4, fan: fan(a3, a4, 1, 0.3, 0.7) }, { hit: [31, -42, 30, 10] }),
    f(3, a5, { hit: [30, -40, 30, 12] }),
    f(4, a6), f(5, a7),
  ] };

  // block: the shield up before the helm with its top tipped at you, the helm down behind its rim, the sword cocked on
  // the shoulder for the answer, the feet set wide
  const block = { loop: true, frames: [f(6, P({ hip: [-1, 30], lean: 10, curl: 3, tw: -0.3, anT: [3, 46], w: 230, afT: [12, 44], sv: 'fwd', sd: [1, 1], shFront: 1, fn: [9, 0, 0], ff: [-10, 1.5, 18], ht: 8, hy: -1 }))] };

  // hurt: the blow gets past the shield: he is rocked back on his heels, the helm snapped back, the shield knocked out
  // wide and the sword arm thrown up off the shoulder; then he settles back behind the shield
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 32], lean: -9, curl: -6, anT: [1, 52], w: 212, afT: [16, 40], sv: 'back', ht: -12, fn: [7, 2, -14] })),
    f(8, P({ hip: [-2, 32], lean: -2, curl: -2, anT: [5, 43], w: 220, afT: [13, 35], ht: -4 })),
  ] };

  // death: the blow knocks him back; the shield's strap goes and it drops from his arm; he goes over backwards all of a
  // piece, like a felled tree, and hits the floor, the shield stuck point down at his feet; and last of all he draws
  // the sword onto his breast in both hands, the point to his feet, and lies like his own effigy
  const lie = { helm: 'side', hip: [-21, 5], lean: -86, curl: -2, fn: [8, 1, -80], ff: [2, 0.5, -70], hx: -2, hy: -4, shAt: [21, 14, 'up'], sv: null };
  const death = { loop: false, frames: [
    f(5, P({ hip: [-3, 32], lean: -12, curl: -8, anT: [-2, 52], w: 205, afT: [17, 39], sv: 'back', ht: -14, fn: [7, 3, -18] })),
    f(6, P({ hip: [-6, 31], lean: -18, curl: -6, an: [-30, 30], w: 200, af: [60, 10], hf: 'open', shAt: [20, 26, 'back'], sv: null, ht: -10, fn: [8, 3, -24], ff: [-6, 0, 0] })),
    f(7, P({ hip: [-17, 21], lean: -46, curl: -4, an: [-80, 20], w: 260, af: [40, 10], hf: 'open', shAt: [22, 15, 'fwd'], sv: null, ht: -4, fn: [8, 5, -40], ff: [-4, 0, -10] })),
    f(5, P({ ...lie, an: [-100, 0], w: 270, af: [80, 20], hf: 'open' })),
    f(3, P({ ...lie, anT: [-24, 14], w: 60, af: [80, 20], hf: 'open' })),
    f(18, P({ ...lie, anT: [-26, 12], w: 90, both: -2.4, hf: 'fist' })),
    ...[0.3, 0.55, 0.8].map((d) => f(5, P({ ...lie, anT: [-26, 12], w: 90, both: -2.4, hf: 'fist' }), { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, block, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;
