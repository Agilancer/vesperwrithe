// The Hangman (the Gaol), remade from scratch. A tall, thin, patient man with a crane's stoop, in a tarred frock coat
// to the shin (cold black, so the hemp on it shows), a sack over his head tied at the neck, one corner of it slumped down the back, with two eye-holes and a
// flat mouth stitched on it, three turns of rope slung from shoulder to hip, long grey hands that are always feeding a rope; and
// strapped to his back the arm of a gibbet, that stands up behind his head and reaches out BEHIND him with a cut end of
// rope on its ring, so that nothing of it ever hangs before his face.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// frock's two tails, the sack's tail and the rope's end off the gibbet are cloth the game hangs on him
// (src/foes/redo/hangman.js): this painter gives their hoists, and the fist his thrown rope runs back to (`hand`).
import { clip, joint, sculpt, drape, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const COAT = ENV.iron, SACK = D.sack, HEMP = D.hemp, WOOD = ENV.wood, IRON = G.steel, GRIN = G.motley, HOSE = G.hide, BLK = ENV.iron, BRASS = G.brass;
const COAT_F = dim(COAT, 1), HAND = D.skin, HAND_F = dim(D.skin, 1);
const K = { w: 7, h: 58, n: 7 };
const GLOW = new Set([GRIN[4], HEMP[5]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head in its sack: L H h f the cloth from light to fold, d the dark under it, k the eye-holes (e the eye in one),
// x the stitched mouth, r R the cord at the neck. Level, thrown back, pitched forward, and face down on the floor
const HEADS = {
  level: [`
    .......hHHHh......
    ....hhHHHLLLHh....
    ..hHLHHHHHLLLLh...
    .hHLHfHHHfHLLLLh..
    .hHfddfHHHfHLLLH..
    hHf..fHHHHHHHLLH..
    hHf..fhHkkkhHkkH..
    .hf..fhHkekhHkeHh.
    ..f..dhHkkkHHkkhf.
    .....dfhHHHHhHHH..
    ....fhHfHxHHxHHH..
    ....dfhHxxxxxxxh..
    .....dfhHxHHxHh...
    ......dffhhfhf....
    ......RrRRrRRr....
    .....fhHfhHhfHf...
    ....fhfHhfhHhfhHf.
    ....fh.fhf.Hhf.hf.
    .....f..f...f...f.`, 9, 15, [1, 7]],
  up: [`
    .......hHHHh......
    ....hhHHHHLLLh....
    ..hHLHHHfHHLLLLh..
    .hHLHfHHHHHHLkkLh.
    .hHf.fHHHkkkHkeHh.
    hHf..fhHHkekHkkHh.
    hHf..fhfHkkkHHHHh.
    .hf..dhHfHHHxHxx..
    ..f..dfhHxHxxxHh..
    .....ddfxxxHxhh...
    .....ddfhxfHhhh...
    .....dffhhhffh....
    ......dfhhfhf.....
    ......RrRRrRr.....
    ......rRrRRrRRr...
    .....fhHfhHhfHf...
    ....fhfHhfhHhfhHf.
    ....fh.fhf.Hhf.hf.
    .....f..f...f...f.`, 9, 15, [1, 7]],
  down: [`
    ......hHHHHh......
    ....hHHHHLLLHh....
    ..hHLHHHHHLLLLHh..
    .hHLfHHHfHHHLLLLh.
    .hHfddfHHfHHHHLLLH
    hHf..dfHHHHHHHHHLH
    hHf...fhHkkkhHkkH.
    .hf...fhHkekhHkeHh
    ..f...dfHkkkHHkkhf
    .....dfhHfHHHhHHH.
    .....dffhHxHHxHHH.
    ......dfhxxxxxxxh.
    .......dfhxHHxHh..
    ......RrRrfhffh...
    ......rRrRRrRr....
    .....fhHfhHhfHf...
    ....fhfHhfhHhfhHf.
    ....fh.fhf.Hhf.hf.
    .....f..f...f...f.`, 9, 15, [1, 7]],
  prone: [`
    ....rhHHLLHHHh...
    ...fRHHHHHLLLHhH.
    ..fHrhHfHHHHHLLHh
    ..hHRHfHHHHHHHLHf
    ..fhrhfxHHkkkHHh.
    ..hHRHfxHHkekHHh.
    ..fhrhfxHHkkkHHh.
    ..fHRhHfxHHHHHHf.
    ...frfhHfHHkkhf..
    ....dffhhhHhhfd..`, 3, 6, [15, 1]],
};
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const [px, u, v, tail] = HEADS[tilt];
  g = grid(px, { L: SACK[5], H: SACK[4], h: SACK[3], f: SACK[2], d: SACK[1], k: SACK[0], e: eye > 1 ? GRIN[4] : SACK[0], x: SACK[0], r: HEMP[1], R: HEMP[4] });
  g.pivot = [u, v]; g.tail = tail; cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[0], b: S[1], c: S[2], d: S[3], e: S[4] ?? S[3] });
// a long narrow boot: flat; with the heel off the ground; with the toe let down behind him
const BOOTS = { flat: [`
  .bcd......
  .bccd.....
  .bcccd....
  abbcccdd..
  aabbbccdde`, 3, 4], heel: [`
  .bccd.....
  bbccdd....
  abbcccd...
  .aabbccdd.
  ....abbcde`, 3, 4], toe: [`
  .bccd
  .bbcd
  abbcd
  .abcd
  .abcc
  ..abd
  ..abb`, 2, 6] };
// a long bony hand: shut on a rope, held up with the rope over it, and open
const FIST = [`
  .ccd..
  bccddc
  bcbcbd
  abcbcb
  .abab.`, 2, 2], FISTUP = [`
  .cdcd.
  bcbcbd
  bccccd
  abbbc.
  .abb..`, 2, 2], OPEN = [`
  ....d..d
  ..c.dcd.
  .bccdd..
  abcccdd.
  abbcc..d
  .ab.....`, 2, 3];

// ---------------------------------------------------------------- rope, drawn as rope
// a rope through points (frame px): two px thick, lit above and dark below, its lay a mark every third px. `far`: the
// side of a loop that is turned away
function rope(L, pts, lay = 0, far = 0) {
  let n = lay;
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.max(1, Math.ceil(max(Math.abs(dx), Math.abs(dy)))), st = Math.abs(dy) > Math.abs(dx);
    for (let k = 0; k < l; k++, n++) { const x = R(a[0] + (dx * k) / l), y = R(a[1] + (dy * k) / l), m = n % 3 === 0;
      if (st) { L.px(x + 1, y, HEMP[(m ? 3 : 5) - far]); L.px(x, y, HEMP[(m ? 2 : 3) - far]); } else { L.px(x, y, HEMP[(m ? 3 : 5) - far]); L.px(x, y + 1, HEMP[(m ? 2 : 3) - far]); } } }
}
// a sagging rope from a to b
const sag = (a, b, d) => [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * d]);
// the hangman's knot and its loop, hanging from q and swung `ang` degrees forward of plumb
function noose(L, q, ang = 0, r = 5, drop = 4) {
  const u = dir(ang), n = [-u[1], u[0]], at = (s, t = 0) => [q[0] + u[0] * s + n[0] * t, q[1] + u[1] * s + n[1] * t], pts = [];
  rope(L, [at(0), at(drop)]);
  for (let i = 0; i <= 14; i++) { const t = (i / 14) * 6.283; pts.push(at(drop + 5 + r + Math.cos(t) * -r, Math.sin(t) * r * 0.8)); }
  rope(L, pts, 1);
  for (let s = 0; s < 6; s++) for (let t = -1.5; t <= 1.5; t++) { const [x, y] = at(drop + s, t); L.px(R(x), R(y), HEMP[s & 1 ? (t > 0 ? 3 : 2) : t > 0 ? 5 : t > -1 ? 4 : 3]); }
}
// the noose turned over his head: a wide flat loop about c, its far side dark, its knot at `a` round it, and the rope
// from his fist to the knot
function whirl(L, fist, c, rx, ry, a, tilt = 0) {
  const at = (t) => [c[0] + Math.cos(t) * rx, c[1] + Math.sin(t) * ry + Math.cos(t) * tilt], run = (t0, t1, far) => { const p = []; for (let i = 0; i <= 12; i++) p.push(at(t0 + ((t1 - t0) * i) / 12)); rope(L, p, 0, far); };
  run(Math.PI, Math.PI * 2, 1); const k = at(a); if (Math.sin(a) < 0) rope(L, [fist, k], 0, 1);
  run(0, Math.PI, 0); if (Math.sin(a) >= 0) rope(L, [fist, k]);
  L.rect(R(k[0]) - 2, R(k[1]) - 1, 5, 4, HEMP[4]); L.rect(R(k[0]) - 2, R(k[1]) - 1, 5, 1, HEMP[5]); L.rect(R(k[0]) - 1, R(k[1]) - 1, 1, 4, HEMP[1]); L.rect(R(k[0]) + 1, R(k[1]) - 1, 1, 4, HEMP[1]);
}

// ---------------------------------------------------------------- the pose of a key
const HIP = [-2, -34];
// tw: the near shoulder forward (the far one back); gib: the gibbet's lag, degrees; sw: the noose's swing; pay: the rope
// run from fist to fist; sk: the skirt laid along a direction (for the fall)
const rest = () => ({ hip: HIP, lean: 11, head: 'level', nf: [5, 0], ff: [-6, 0], nh: [11, -34], fh: [16, -43], nhand: 'fist', fhand: 'fist', eye: 1, held: 1, tw: 0, gib: 0, sw: 0, pay: 0, nk: [0, 0], lag: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2], PACE = 3.3;   // 0.55 px a tick, six ticks a key
const T = {
  // the cast: the noose lifted at the full length of his arm and turned over the gibbet itself, round and round, without
  // hurry, his fist driving it; the arm whipped over; the rope paid out after it through both hands
  cast: {
    hip: [[1, 1], [0, 0], [-1, 0], [-1, 0], [-1, 0], [-2, 1], [2, 1], [6, 3], [6, 3], [4, 2], [3, 1], [1, 0]],
    lean: [14, 3, -3, -3, -3, -9, 9, 27, 27, 21, 15, 12],
    head: ['down', 'level', 'up', 'up', 'up', 'up', 'level', 'down', 'level', 'level', 'level', 'level'],
    nh: [[13, -42], [-1, -78], [1, -86], [-3, -88], [-6, -85], [-9, -82], [5, -84], [31, -55], [30, -48], [25, -44], [19, -41], [15, -39]],
    fh: [[17, -44], [18, -40], [19, -44], [20, -45], [19, -46], [21, -48], [16, -40], [14, -34], [14, -34], [13, -36], [12, -38], [11, -38]],
    fhand: ['fist', 'open', 'open', 'open', 'open', 'open', 'open', 'fist', 'fist', 'fist', 'fist', 'fist'],
    nhand: ['fist', 'up', 'up', 'up', 'up', 'up', 'up', 'fist', 'fist', 'fist', 'fist', 'fist'],
    twirl: [0, 1, 2, 3, 4, 5, 6, 0, 0, 0, 0, 0], held: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], pay: [0, 0, 0, 0, 0, 0, 0, 5, 8, 9, 8, 7], eye: [1, 1, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1],
    sw: [-20], tw: [-1, 1, 2, 1, 0, 0, 2, 3, 3, 2, 1, 0], gib: [0, 3, 3, 3, 3, 6, 0, -6, 3, 3, 0, 0],
    nf: [[5, 0], [6, 0], [6, 0], [6, 0], [6, 0], [6, 0], [9, 3], [14, 0], [14, 0], [13, 0], [9, 2], [6, 0]], ff: [[-6, 0], [-6, 0], [-6, 0], [-6, 0], [-6, 0], [-7, 0], [-7, 0], [-7, 0, 'heel'], [-7, 0, 'heel'], [-7, 0], [-7, 0], [-6, 0]],
  },
  // the trip-rope: he stoops and slings a weighted line out low along the floor, gathers its end in both fists
  // (held), and throws himself back on it
  castTrip: {
    hip: [[0, 3], [0, 8], [1, 11], [3, 11], [2, 10], [2, 11], [1, 8], [-6, 5], [-7, 6], [-5, 4], [-2, 2], [0, 0], [0, 0]],
    lean: [18, 30, 39, 45, 36, 39, 24, -15, -18, -9, 3, 9, 11],
    head: ['level', 'down', 'down', 'level', 'level', 'level', 'level', 'up', 'up', 'level', 'level', 'level', 'level'],
    nh: [[9, -31], [-1, -22], [-10, -17], [27, -8], [18, -14], [17, -13], [15, -20], [2, -31], [0, -33], [5, -31], [9, -34], [11, -34], [11, -34]],
    fh: [[13, -36], [14, -30], [16, -24], [17, -18], [13, -17], [12, -16], [9, -23], [-5, -33], [-7, -35], [15, -39], [13, -41], [16, -43], [16, -43]], fhand: ['fist', 'open', 'open', 'open', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist'],
    held: [1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1], line: [0, 0, 0, 1, 2, 2, 2, 3, 3, 0, 0, 0, 0], pay: [0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0], eye: [1, 1, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1],
    sw: [-10, -25, -40, 0, 0, 0, 0, 0, 0, 0, 14, -8, 3], gib: [0, 3, 3, -6, 3, 0, 0, 6, -3, 0, 0, 0, 0], tw: [0, -2, -3, 3, 1, 1, 0, -2, -2, 0, 0, 0, 0],
    nf: [[5, 0], [8, 0], [10, 0], [11, 0], [11, 0], [11, 0], [11, 0], [9, 0], [9, 0], [7, 2], [5, 0], [5, 0], [5, 0]], ff: [[-6, 0], [-8, 0], [-10, 0, 'heel'], [-10, 0, 'heel'], [-10, 0, 'heel'], [-10, 0, 'heel'], [-10, 0, 'heel'], [-13, 0], [-13, 0], [-10, 0], [-7, 1], [-6, 0], [-6, 0]],
    low: [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
  },
  // the wrench: a turn of rope thrown over the blade that comes at him, and hauled down and aside with all his length;
  // the noose swings down out of it and back to plumb
  wrench: {
    hip: [[2, 0], [3, 1], [0, 3], [-4, 5], [-5, 5], [-4, 4], [-2, 2], [0, 0]],
    lean: [15, 18, 0, -15, -18, -9, 3, 9], head: ['level', 'level', 'down', 'down', 'down', 'level', 'level', 'level'],
    nh: [[21, -46], [24, -43], [14, -30], [2, -24], [0, -23], [3, -27], [8, -32], [11, -34]], fh: [[19, -41], [22, -39], [12, -27], [0, -27], [-3, -26], [6, -34], [13, -40], [16, -43]],
    nf: [[7, 0], [8, 0], [8, 0], [8, 0], [8, 0], [8, 0], [6, 2], [5, 0]], ff: [[-6, 0], [-6, 0, 'heel'], [-8, 1], [-11, 0], [-11, 0], [-11, 0], [-8, 2], [-6, 0]],
    held: [0, 0, 0, 0, 0, 1, 1, 1], snag: [1, 2, 3, 4, 5, 0, 0, 0], sw: [0, 0, 0, 0, 0, 40, -24, 10], eye: [2, 2, 2, 2, 2, 1, 1, 1], gib: [0, 0, 6, 6, -3, 0, 0, 0], tw: [2, 3, 0, -3, -3, -1, 0, 0],
  },
  hurt: {
    hip: [[-3, 0], [-5, 2], [-4, 2], [-1, 1]], lean: [-6, -15, -6, 6], head: ['up', 'up', 'level', 'level'],
    nh: [[13, -40], [15, -44], [13, -37], [11, -34]], fh: [[-18, -50], [-24, -52], [-15, -36], [12, -42]], fhand: ['open', 'open', 'open', 'fist'], eye: [2, 2, 2, 1], sw: [30, 44, -20, 8], gib: [-6, 6, 6, 0],
    ff: [[-8, 1], [-11, 0], [-11, 0], [-7, 1]], nf: [[4, 2], [3, 0, 'heel'], [2, 0], [4, 0]],
  },
  // struck, his knees go; he kneels, tips, and goes down his whole length on his face, and the gibbet on his back
  // stands up over him with its rope
  death: {
    hip: [[-3, 1], [-2, 4], [0, 11], [3, 18], [7, 20], [12, 25], [16, 29], [16, 28], [16, 29], [16, 29]],
    lean: [-9, 6, 21, 33, 48, 69, 90, 87, 90, 90], head: ['up', 'level', 'down', 'down', 'down', 'prone', 'prone', 'prone', 'prone', 'prone'],
    nh: [[13, -50], [15, -40], [15, -30], [14, -18], [15, -14], [17, -7], [13, -3], [13, -4], [13, -3], [13, -3]], fh: [[-19, -54], [-10, -33], [12, -27], [16, -20], [33, -14], [51, -7], [59, -3], [59, -4], [59, -3], [59, -3]],
    nhand: ['open', 'open', 'open', 'open', 'open', 'open', 'open', 'open', 'open', 'open'], fhand: ['open', 'open', 'open', 'open', 'open', 'open', 'open', 'open', 'open', 'open'],
    nf: [[4, 0], [4, 0], [3, 0], [-10, 0, 'toe'], [-11, 0, 'toe'], [-12, 0, 'toe'], [-13, 0, 'toe'], [-13, 0, 'toe'], [-13, 0, 'toe'], [-13, 0, 'toe']], ff: [[-8, 0], [-8, 0], [-9, 0, 'heel'], [-14, 0, 'toe'], [-15, 0, 'toe'], [-16, 0, 'toe'], [-17, 0, 'toe'], [-17, 0, 'toe'], [-17, 0, 'toe'], [-17, 0, 'toe']],
    eye: [2, 1, 1, 0, 0, 0, 0, 0, 0, 0], held: Array(10).fill(0), low: [0, 0, 0, 1, 1, 1, 1, 1, 1, 1], gib: [6, 3, 0, -3, -3, -3, 0, 3, 0, 0], strap: [-6, 3, 9, 9, 6, 3, 0, 0, 0, 0],
    sk: [0, 0, 0, [-30, 18, 15], [-50, 20, 14], [-72, 21, 12], [-87, 21, 11], [-87, 21, 11], [-87, 21, 11], [-87, 21, 11]],
  },
  jump: { hip: [[0, 8], [0, -2], [0, 0]], lean: [27, 6, 3], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 7, 'heel'], [7, 2]], ff: [[-7, 0, 'heel'], [-6, 3, 'heel'], [-4, 7]], nh: [[12, -28], [12, -38], [8, -46]], fh: [[14, -33], [14, -47], [-21, -56]], sw: [-10, -20, 30], gib: [0, -6, 6], fhand: ['fist', 'fist', 'open'] },
  land: { hip: [[0, 9], [0, 3]], lean: [30, 15], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-8, 0, 'heel'], [-7, 0]], nh: [[14, -24], [12, -31]], fh: [[16, -30], [16, -39]], sw: [-16, 12], gib: [-6, 3] },
};
const wave = (j, a, lag = 0) => a * Math.sin(((j - lag) / 8) * Math.PI * 2);
function pose(f) {
  const p = rest(), { name, j } = f, base = name.replace(/E$/, ''), c = T[base];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  if (base === 'idle') {
    // hand over hand he feels along the rope, unhurried, and the sack turns to look
    const br = [0, 0, 1, 1, 1, 1, 0, 0][j]; p.hip = [HIP[0], HIP[1] + br]; p.lean = 11 + br * 1.6; p.nh = [11, -34 + br]; p.fh = [[16, -43], [16, -45], [17, -48], [17, -49], [16, -47], [16, -43], [15, -41], [15, -41]][j];
    p.head = j >= 5 && j <= 6 ? 'down' : 'level'; p.eye = j === 5 || j === 6 ? 2 : 1; p.sw = R(wave(j, 7)); p.gib = [0, 0, 0, 3, 3, 0, 0, 0][j]; p.tw = [0, 0, 1, 1, 1, 0, 0, 0][j];
  } else if (base === 'walk' || base === 'back') {
    // coming on he leans into it and the noose swings; giving ground he stands back off his heels, the rope held out
    const B = base === 'back', s = B ? -1 : 1, q1 = j, q2 = (j + 4) % 8; p.nf = [(B ? 2 : 1) + s * PACE * STEP[q1], LIFT[q1]]; p.ff = [(B ? 0 : -2) + s * PACE * STEP[q2], LIFT[q2]];
    if (!B) { if (q1 === 4 || q1 === 5) p.nf.push('heel'); if (q2 === 4 || q2 === 5) p.ff.push('heel'); } else { if (q1 === 0 || q1 === 7) p.nf.push('heel'); if (q2 === 0 || q2 === 7) p.ff.push('heel'); }
    const drop = [2, 1, 0, 0, 2, 1, 0, 0][j], lg = [1, 2, 1, 0, 1, 2, 1, 0][j]; p.hip = [B ? -2 : 0, HIP[1] + drop];
    p.lean = (B ? 3 : 14) + [3, 2, 0, 0, 3, 2, 0, 0][j]; p.tw = R(wave(j, 2.4, B ? -2 : 2)); p.nk = [[0, 0], [1, 0], [0, 0], [0, 0], [0, 0], [1, 0], [0, 0], [0, 0]][j]; p.head = B ? 'level' : [0, 0, 1, 1, 0, 0, 1, 1][j] ? 'level' : 'down';
    p.nh = [(B ? 14 : 11) + wave(j, 2.6, B ? -2 : 2), (B ? -37 : -33) + lg]; p.fh = [(B ? 18 : 16) - wave(j, 2, B ? -2 : 2), (B ? -45 : -42) + lg]; p.sw = R(wave(j, B ? 12 : 16, 3)); p.gib = [3, 0, -3, 0, 3, 0, -3, 0][j]; p.lag = B ? -lg * 0.8 : lg; if (B) p.eye = 2;
  }
  if (name !== base) { p.held = 0; p.pay = 6; p.fh = [6 + p.tw, p.fh[1] + 8]; p.nh = add(p.nh, [6, -5]); }   // his noose is out: the rope runs through both hands
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), prone = p.head === 'prone', up = p.nh[1] < -66;
  const neck = add(wT(21, 1.5), p.nk), shN = wT(up ? 21.5 : 19, (up ? -5.5 : -2.5) + p.tw), shF = wT(18.5, 2.5 - p.tw);
  const G0 = head(p.head, p.eye), hq = add(neck, prone ? [3, 2] : [2, -1]), hx = R(P(hq)[0]) - G0.pivot[0], hy = min(oy - G0.h, R(P(hq)[1]) - G0.pivot[1]);
  const arm = (L, sh, hand, far, kind) => {
    const C = far ? COAT_F : COAT, el = ikp(sh, hand, 12.5, 12.2, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -4.5 / l), cf = add(hand, d, -7.5 / l);
    st.limb(L, wr, hand, 1.4, 1.4, far ? HAND_F : HAND, { bevel: 1, base: 0.5, contrast: 0.4 });
    st.limb(L, sh, el, 3, 2.5, C, { belly: 0.1, bevel: 2, base: 0.38, contrast: 0.62 });
    st.limb(L, el, cf, 2.5, 2.3, C, { belly: 0.08, bevel: 1.8, base: 0.42, contrast: 0.62 });
    st.limb(L, cf, wr, 2.9, 2.9, C, { belly: 0, bevel: 1, base: 0.66, contrast: 0.5, cap: 0 });   // the turned cuff
    const g = kind === 'open' ? OPEN : kind === 'up' ? FISTUP : FIST; st.stamp(L, mk(kind + far, g[0], SP(far ? HAND_F : HAND)), [g[1], g[2]], hand, kind === 'open' && hand[0] < el[0]);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? dim(HOSE, 1) : HOSE, toe = q[2] === 'toe', an = [q[0] - 0.5, (toe ? -6 : q[2] === 'heel' ? -5 : -4.5) - q[1]], kn = ikp(hj, an, 15.5, 15.5, -1).mid;
    st.limb(L, hj, kn, 3, 2.5, B, { belly: 0.1, bevel: 2, base: 0.5, contrast: 0.6 });
    st.limb(L, kn, an, 2.5, 2, B, { belly: 0.14, bevel: 1.8, base: 0.54, contrast: 0.62 });
    const g = BOOTS[q[2] || 'flat']; st.stamp(L, mk('boot' + (q[2] || '') + far, g[0], SP(far ? BLK : BLK.slice(1))), [g[1], g[2]], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the gibbet on his back (a post, its beam reaching back, a brace, the ring), the far arm
  const JP = joint(JT.at(2, -7.5), JT.a + p.gib + (p.strap ?? min(9, max(-9, p.lean * 0.6))), 3), ring = JP.at(37.5, -12);
  st.part((L) => {
    haft(L, JP, 0, 41, 1.5, WOOD, { bands: [6, 18], bandR: HEMP });
    const b0 = JP.at(27, -1), b1 = JP.at(38, -9); L.line(R(b0[0]), R(b0[1]), R(b1[0]), R(b1[1]), WOOD[4]); L.line(R(b0[0]) - 1, R(b0[1]), R(b1[0]) - 1, R(b1[1]), WOOD[2]);
    const JB = JP.sub(39.5, 3, 90); haft(L, JB, 0, 17, 1.5, WOOD, {});
    const q = JP.at(39.5, 0); L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, IRON[4]); L.rect(R(ring[0]) - 1, R(ring[1]) - 1, 3, 3, COAT[3]); L.px(R(ring[0]), R(ring[1]), COAT[0]); L.px(R(ring[0]) + 1, R(ring[1]) - 1, COAT[5]);
  }, { sep: WOOD[0] });
  st.part((L) => arm(L, shF, p.fh, 1, p.fhand));
  // ---- long legs; the frock's skirt to the shin, tarred and stiff, cut away in front of the near leg
  st.part((L) => { leg(L, wT(-1, 1.6), p.ff, 1); leg(L, wT(-1, -1.2), p.nf, 0); }, { sep: BLK[0] });
  let hem;
  if (p.sk) { const u = dir(p.sk[0]), n = [-u[1], u[0]], c = add(p.hip, u, p.sk[1]); hem = [-0.5, -0.25, 0, 0.25, 0.5].map((t) => { const q = add(c, n, -t * p.sk[2]); return [q[0], min(-0.6, q[1])]; }); }
  else { const kn = (p.nf[0] + p.ff[0]) / 2, w = Math.abs(p.nf[0] - p.ff[0]), xb = kn - 7.5 - w * 0.34 - p.lag, xf = kn + 2.5 + w * 0.16 - p.lag * 0.5, y = min(-8, p.hip[1] + 25) - max(p.nf[1], p.ff[1]) * 0.4; hem = [0, 1, 2, 3, 4].map((i) => [xb + ((xf - xb) * i) / 4, y - [0, 0.5, 1, 2, 4][i]]); }
  st.part((L) => {
    const top = [-5.2, -2.6, 0, 2.4, 4.6].map((t) => JT.at(1.5, t)), H = hem.map(P), m = drape(L, top, H, COAT, { folds: 2, depth: 0.56, base: 0.37, turn: -0.14, fall: 0.02, phase: (name.startsWith('walk') || name.startsWith('back') ? wave(j, 0.09, 1) : 0) + 0.2 });
    edge(L, m);
  }, { sep: COAT[0] });
  // ---- the narrow trunk and its stoop; the lapel, the buttons, the belt; three turns of rope from shoulder to hip
  st.part((L) => {
    const m = sculpt(L, JT.pts([[-1, -4.6], [7, -5], [14, -6.6], [19, -6.4], [22.4, -3], [22.6, 2.6], [19, 4.8], [11, 4.6], [4, 4.2], [-1, 4.8]]), COAT, { bevel: 3.6, base: 0.34, contrast: 0.66 });
    inlay(L, m, (M) => {
      M.poly(JT.pts([[21.5, 1.6], [20, 5.5], [12, 5.5], [8, 3.4], [14, 1.4]]), (x, y) => { const [s, t] = JT.st(x, y); return COAT[t < 2.4 + (s - 8) * -0.02 ? 1 : 4]; });   // the lapel
      for (const s of [3, 6.5]) { const q = JT.at(s, 3); M.rect(R(q[0]), R(q[1]), 2, 2, BRASS[3]); M.px(R(q[0]) + 1, R(q[1]), BRASS[5]); }
    });
    edge(L, m);
    for (let k = 0; k < 3; k++) { const d = k * 4, at = (s, t) => { const q = JT.at(s - d, t); return [R(q[0]), R(q[1])]; }, pts = [at(22, -5.6), at(15, -1.4), at(9.4, 4.8)];   // each turn its own cord, dark between
      for (const [dy, c] of [[2, 0], [1, 2], [0, k === 2 ? 3 : 4]]) for (let i = 0; i < 2; i++) L.line(pts[i][0], pts[i][1] + dy, pts[i + 1][0], pts[i + 1][1] + dy, HEMP[c]);
      for (let i = 0; i < 2; i++) for (const u of [0.2, 0.75]) L.px(R(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u), R(pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u), HEMP[k === 2 ? 4 : 5]); }
    const b0 = JT.at(-0.4, -5.6), b1 = JT.at(-0.4, 5.6); L.line(R(b0[0]), R(b0[1]), R(b1[0]), R(b1[1]), HOSE[2]); L.line(R(b0[0]), R(b0[1]) - 1, R(b1[0]), R(b1[1]) - 1, HOSE[4]);
  }, { sep: COAT[0] });
  // ---- the head in its sack
  const skull = () => st.part((L) => { L.blit(G0, hx, hy); }, { sep: COAT[0] });
  skull();
  // ---- the near arm; the noose it holds ready, or the rope run from fist to fist; the sack's skirt over its shoulder
  const near = P(p.nh), farq = P(p.fh);
  if (p.held && p.fhand === 'fist' && p.fh[1] < p.nh[1] - 4) st.part((L) => rope(L, sag(add(farq, [0, 1]), near, 1), 0, 1));
  if (p.pay) st.part((L) => rope(L, sag(add(farq, [1, 1]), near, p.pay)));
  if (p.held) st.part((L) => noose(L, add(near, [0, 1]), p.sw), { sep: HEMP[0] });
  st.part((L) => arm(L, shN, p.nh, 0, p.nhand), { sep: COAT[0] });

  // ---- the moves' own
  let tip = add(p.nh, [2, -4]);
  if (p.twirl) {
    // the loop follows his fist a quarter turn behind it
    const c = [[0, 0], [2, -90], [-1, -96], [-5, -97], [-6, -95], [-3, -92], [4, -90]][p.twirl], a = [0, 2.6, 4.4, 6, 7.4, 9, 3.4][p.twirl], fs = add(near, [0, -2]);
    st.part((L) => whirl(L, fs, P(c), [0, 15, 18, 18, 18, 18, 15][p.twirl], [0, 5, 5, 6, 5, 4, 6][p.twirl], a, [0, 1, 0, -1, 0, 2, 4][p.twirl]), { sep: HEMP[0] });
    st.part((L) => { const g = mk('up0', FISTUP[0], SP(HAND)); L.blit(g, R(near[0]) - 2, R(near[1]) - 2); });
  }
  if (name === 'cast') { if (j === 7) st.under((L) => { for (const [r, c, w] of [[0, 5, 1], [2, 4, 1], [5, 3, 0]]) { const pts = []; for (let i = 0; i <= 12; i++) { const t = -1.75 + (i / 12) * (r === 5 ? 1.3 : 1.62); pts.push(P([6 + Math.cos(t) * (27 - r), -58 + Math.sin(t) * (34 - r)])); } for (let i = 0; i < 12; i++) if (i > 2 - w) L.line(R(pts[i][0]), R(pts[i][1]), R(pts[i + 1][0]), R(pts[i + 1][1]), HEMP[c]); } }); tip = j === 7 ? [25, -54] : j > 7 ? p.nh : add(p.nh, [0, -10]); }
  if (p.line) st.part((L) => { const a = near, s = p.line; if (s === 1) rope(L, [a, P([p.nh[0] + 14, -4]), P([64, -2])]); else if (s === 2) rope(L, [a, P([p.nh[0] + 7, -5]), P([p.nh[0] + 18, -2]), P([64, -2])]); else rope(L, sag(a, P([64, -12]), 1)); });
  if (name === 'castTrip') tip = [p.nh[0] + 20, -4];
  if (p.snag) st.part((L) => { const a = near, b = farq, s = p.snag, c = [(a[0] + b[0]) / 2 + [0, 13, 12, 9, 5, 5][s], (a[1] + b[1]) / 2 + [0, -5, 1, 5, 7, 9][s]]; rope(L, [b, c], 0, 1); rope(L, [a, c]); const pts = []; for (let i = 0; i <= 12; i++) { const t = (i / 12) * 6.283; pts.push([c[0] + 6 + Math.cos(t) * -6, c[1] + 1 + Math.sin(t) * (4 + (s & 1))]); } rope(L, pts, s); });
  if (p.pay || p.snag || p.line) st.part((L) => { const g = mk('fist0', FIST[0], SP(HAND)); L.blit(g, R(near[0]) - 2, R(near[1]) - 2); });
  st.aim(tip);
  const tq = hem[0], lying = !!p.sk;
  const anch = { tailN: lying ? add(tq, [2, -2]) : add(tq, [2, -3]), tailF: lying ? add(hem[1], [1, 0]) : add(hem[1], [2, -3]), hood: W([hx + G0.tail[0], hy + G0.tail[1]]), end: W([ring[0], ring[1] + 3]), hand: p.nh };
  return st.done({ body: [p.hip[0] - 6, p.low ? -46 : -58, 14, p.low ? 46 : 58], keep: (c) => GLOW.has(c), anch });
}
// a coat's edges: the moon down its back, a pale line along its hem
function edge(L, m) { const b = m.bounds(); if (!b) return; for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + 3 + b.w; x++) { if (!m.a(x, y)) continue; if (!m.a(x - 1, y)) L.px(x, y, COAT[4]); else if (!m.a(x, y + 1) && !m.a(x, y + 2)) L.px(x, y, COAT[3]); } }

// ---------------------------------------------------------------- his missiles: the noose in the air, a knot of its rope
function nooses() { return [0, 1].map((i) => { const im = new Img(24, 18), rx = i ? 7 : 8, ry = i ? 5 : 4, pts = (a, b) => { const p = []; for (let k = 0; k <= 12; k++) { const t = a + ((b - a) * k) / 12; p.push([14 + Math.cos(t) * rx, 8 + Math.sin(t) * ry]); } return p; }; rope(im, pts(Math.PI, Math.PI * 2), i, 1); rope(im, pts(0, Math.PI), i); im.rect(2, 7, 5, 4, HEMP[4]); im.rect(2, 7, 5, 1, HEMP[5]); im.rect(3, 7, 1, 4, HEMP[1]); im.rect(5, 7, 1, 4, HEMP[1]); im.outline(HEMP[0]); return { img: im, ox: 12, oy: 9 }; }); }
function knots() { return [0, 1].map((i) => { const im = new Img(8, 6); im.rect(1, 2, 5, 1, HEMP[5]); im.rect(1, 3, 5, 1, HEMP[3]); im.px(i ? 2 : 4, 2, HEMP[3]); im.px(i ? 2 : 4, 3, HEMP[2]); im.outline(HEMP[0]); return { img: im, ox: 3, oy: 3 }; }); }
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o), loop = { loop: true };
  return {
    clips: {
      idle: C('idle', 8, 9, loop), walk: C('walk', 8, 6, loop), back: C('back', 8, 6, loop),
      idleE: C('idleE', 8, 9, loop), walkE: C('walkE', 8, 6, loop), backE: C('backE', 8, 6, loop),   // while his noose is out
      cast: C('cast', 12, [3, 4, 5, 6, 6, 6, 3, 3, 4, 5, 5, 4], { ev: { 7: 'noose' } }),
      castTrip: C('castTrip', 13, [3, 4, 4, 3, 8, 8, 4, 3, 5, 5, 5, 4, 4], { ev: { 3: 'line', 7: 'jerk' } }),
      wrench: C('wrench', 8, [3, 3, 5, 5, 6, 6, 5, 4]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { noose: nooses(), rope: knots() },
  };
}
