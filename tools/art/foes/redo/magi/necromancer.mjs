// The Necromancer (the magi of Phobos), remade from scratch. A living grave-robber of the Bone Yards, nothing of the
// prelate about him: gaunt, in a tall crooked undertaker's hat banded with crepe, a mourning veil over the lower face
// and two sunk eyes lit with corpse-light above it; a long black frock coat patched with squares of burial shroud;
// jars of grave-earth at his belt; a sexton's spade for a staff, and a lantern of corpse-light held out low.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// hat's crepe, the coat's two tails and a strip of shroud at his belt are cloth the game hangs on him
// (src/foes/redo/necromancer.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, smear, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const COAT = ENV.iron, SHROUD = D.parch, SKIN = D.porcelain, SOUL = D.soul, GHOST = D.ghost, CREPE = G.vest, WOOD = ENV.wood, BRASS = G.brass, CLAY = G.clay, BONE = D.bone, EARTH = ENV.earth, BLK = G.black;
const COAT_F = dim(COAT, 1);
const SMEAR = [SOUL[2], SOUL[3], SOUL[4], SOUL[5]];
const K = { w: 8, h: 56, n: 7 };
const GLOW = new Set([SOUL[3], SOUL[4], SOUL[5], GHOST[5]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: k K the tall hat (it leans), c C its crepe, s S the brow, e E the eyes' light in their hollows h, v V the
// veil over nose and mouth
const HEAD = [
  'kkKKKk',
  '.kkKKKKk',
  '.kkKKKKKk',
  '..kkkkKKKk',
  '...kkKkkKk',
  '...kkKKKKk',
  '...kkKKKKKk',
  '...kkKKKKKk',
  '...ccCCCCCc',
  '.kkkkkKKKKKkkk',
  '..kkkkkkkkkkk',
  '....sSSSSSS',
  '....shheEhS',
  '....sSSSSSSn',
  '....vVVVVVVV',
  '....vVvVvVV',
  '.....vVVVVV',
  '......vvVV'];
const TILT = { level: 0, down: 1, up: -1 };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const n = HEAD.length, t = TILT[tilt], off = (i) => R(((n - 1) / 2 - i) * 0.22 * t);
  g = grid(HEAD.map((r, i) => ('.'.repeat(4 + off(i)) + r).padEnd(24, '.')).join('\n'), { k: COAT[0], K: COAT[2], c: CREPE[1], C: CREPE[3], s: SKIN[2], S: SKIN[3], h: COAT[0], e: eye ? SOUL[3] : COAT[1], E: eye > 1 ? SOUL[5] : eye ? SOUL[4] : COAT[2], n: SKIN[4], v: COAT[1], V: COAT[3] });
  g.pivot = [4 + 8 + off(n - 1), n - 1]; g.band = [4 + 3 + off(8), 9];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] ?? S[4] });
const BOOT = `
  .bcc....
  .bccc...
  abcccdc.
  aabbccdd`;
const FIST = `
  .bcd.
  bcddc
  bcdcc
  abccb
  .abb.`;
const OPEN = `
  ..cd.d.
  .bcdcdd
  .bcddd.
  abcddcd
  abccc..
  .abb...`;
const HAT = HEAD.slice(0, 11).join('\n');
// a jar of grave-earth, a rag tied over its mouth
const JAR = `
  .ppp.
  .rRr.
  cCCCc
  cCCHc
  cCCCc
  .ccc.`;
const jar = () => mk('jar', JAR, { p: SHROUD[4], r: CLAY[1], R: CLAY[3], c: CLAY[2], C: CLAY[4], H: CLAY[5] });
function turned(g, q) { const o = new Img(q & 1 ? g.h : g.w, q & 1 ? g.w : g.h); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const c = g.get(x, y); if (!c) continue; if (q === 0) o.px(x, y, c); else if (q === 1) o.px(g.h - 1 - y, x, c); else if (q === 2) o.px(g.w - 1 - x, g.h - 1 - y, c); else o.px(y, g.w - 1 - x, c); } return o; }

// ---------------------------------------------------------------- corpse-light, earth and what comes out of it
// a tongue of corpse-light standing on q (frame px)
function wisp(L, q, h, w, wob) {
  const [x, y] = q, shape = (k, c) => L.poly([[x - w * k, y], [x - w * 0.8 * k, y - h * 0.3 * k], [x - w * 0.3 * k + wob * 0.5, y - h * 0.65 * k], [x + wob, y - h * k], [x + w * 0.4 * k + wob * 0.5, y - h * 0.6 * k], [x + w * 0.9 * k, y - h * 0.28 * k], [x + w * k, y], [x + w * 0.5 * k, y + w * 0.6 * k], [x - w * 0.5 * k, y + w * 0.6 * k]], c);
  shape(1, SOUL[2]); shape(0.72, SOUL[3]); shape(0.44, SOUL[4]); if (w > 3) L.rect(R(x - 1), R(y - h * 0.16), 2, 2, SOUL[5]);
}
const motes = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = Math.PI * (1 + hash(i, seed, 1)), d = r * (0.4 + hash(i, seed, 2) * 0.6), x = R(q[0] + Math.cos(a) * d), y = R(q[1] + Math.sin(a) * d); L.rect(x, y, 2, 2, SOUL[3]); L.px(x, y, SOUL[5]); L.px(x + 1, y + 2, SOUL[2]); } };
// a heap of thrown earth on a floor line, w half-wide: clods, a pale edge to the light
function mound(L, cx, by, w, h, seed) {
  const pts = [[cx - w, by]]; for (let i = 1; i < 8; i++) { const u = i / 8; pts.push([cx - w + w * 2 * u, by - h * Math.sin(u * Math.PI) * (0.75 + hash(i, seed, 1) * 0.5)]); } pts.push([cx + w, by]);
  L.poly(pts, EARTH[3]); L.poly(pts.map(([x, y]) => [cx + (x - cx) * 0.8 + 1.5, by + (y - by) * 0.6]), EARTH[2]);
  for (let i = 1; i < 8; i++) { const [x, y] = pts[i]; L.rect(R(x) - 1, R(y), 2, 1, EARTH[5]); } for (let i = 0; i < 5; i++) { const x = R(cx + (hash(i, seed, 2) - 0.5) * w * 2.6), y = by - 1 - ((hash(i, seed, 3) * 3) | 0); L.rect(x, y, 2, 2, EARTH[4]); L.px(x, y, EARTH[5]); }
}
// a dead hand out of the earth at (x, by), h tall, leaning ln: two bones of the forearm, the palm, three hooked fingers
function hand(L, x, by, h, ln) {
  if (h < 3) return; const wx = x + ln, wy = by - h;
  L.line(R(x), by, R(wx), R(wy), BONE[2]); L.line(R(x) + 1, by, R(wx) + 1, R(wy), BONE[4]); L.line(R(x) + 2, by, R(wx) + 2, R(wy) + 1, BONE[1]);
  L.rect(R(wx) - 1, R(wy) - 3, 4, 3, BONE[4]); L.rect(R(wx) - 1, R(wy) - 3, 4, 1, BONE[5]);
  for (const [dx, l, hk] of [[-2, 4, -1], [0, 5, 1], [2, 4, 2]]) { L.line(R(wx + dx), R(wy) - 3, R(wx + dx), R(wy) - 3 - l, BONE[4]); L.line(R(wx + dx), R(wy) - 3 - l, R(wx + dx + hk), R(wy) - 4 - l, BONE[5]); }
}
// the bearer: a shape of grave-mist with a cowled head and braced arms, standing on (cx, by); torn in two when it is cut
function bearer(L, cx, by, k, torn) {
  const C = GHOST, m = new Img(L.w, L.h), sh = torn ? 5 : 0;
  const half = (dx, x0, x1) => m.poly([[cx + x0 + dx, by - 10], [cx + x0 - 1 + dx, by - 28 * k], [cx + x0 + 2 + dx, by - 42 * k], [cx + x0 + 5 + dx, by - 51 * k], [cx + x1 - 4 + dx, by - 53 * k], [cx + x1 - 1 + dx, by - 42 * k], [cx + x1 + 1 + dx, by - 26 * k], [cx + x1 + dx, by - 10]], C[3]);
  if (torn) { half(-sh, -9, 0); half(sh, 0, 8); } else half(0, -9, 8);
  // its arms, braced before it
  m.poly([[cx - 6 - sh, by - 37 * k], [cx - 15 - sh, by - 45 * k], [cx - 14 - sh, by - 48 * k], [cx - 4 - sh, by - 41 * k]], C[3]); m.poly([[cx + 5 + sh, by - 37 * k], [cx + 13 + sh, by - 47 * k], [cx + 15 + sh, by - 45 * k], [cx + 7 + sh, by - 34 * k]], C[3]);
  // the hem: rags of unequal length that thin out toward the floor
  for (let i = 0; i < 9; i++) { const x = R(cx - 10 + i * 2.3 + (torn ? (i < 5 ? -sh : sh) : 0)), l = 3 + ((hash(i, 3, 1) * 9) | 0); m.rect(x, by - 11, 2, l, C[3]); if (l > 6) m.rect(x, by - 11 + l, 1, 2, C[3]); }
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) { const low = y > by - 12, fold = (x - cx + 60) % 5 === 0 && y > by - 40 * k && y < by - 8; L.px(x, y, low ? C[y > by - 6 ? 1 : 2] : !m.a(x - 1, y) || !m.a(x, y - 1) ? C[5] : !m.a(x + 1, y) ? C[2] : fold ? C[2] : (x - cx + 60) % 5 === 1 && y > by - 40 * k ? C[4] : C[3]); }
  // the cowl's dark, two hollows in it
  const hx = cx - (torn ? sh : 0) - 1, hy = by - 48 * k; L.poly([[hx - 3, hy + 8], [hx - 3, hy + 2], [hx, hy], [hx + 4, hy + 2], [hx + 4, hy + 8], [hx + 1, hy + 10]], C[1]); L.rect(R(hx) - 1, R(hy) + 3, 2, 3, C[0]); L.rect(R(hx) + 2, R(hy) + 3, 2, 3, C[0]); L.rect(R(hx), R(hy) + 7, 2, 1, C[0]);
}

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -33], lean: 9, head: 'level', nf: [5, 0], ff: [-6, 0], nh: [16, -38], ang: 168, grip: 30, fh: [12, -27], lamp: 1, eye: 1, glow: 1, flv: 0, sh: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the grave-light: the lantern lifted out before him, a wisp of its light drawn up out of it, held; flung
  cast: {
    hip: [[0, 0], [0, 0], [-1, 0], [-2, 0], [-2, 0], [0, 0], [3, 1], [3, 1], [2, 0], [1, 0], [0, 0], [0, 0]],
    lean: [9, 6, 3, 0, 0, 9, 21, 21, 15, 12, 9, 9],
    fh: [[14, -32], [16, -40], [16, -45], [15, -46], [15, -46], [8, -44], [21, -42], [21, -36], [17, -31], [13, -28], [12, -27], [12, -27]],
    orb: [0, 1, 2, 3, 3, 3, 0, 0, 0, 0, 0, 0], glow: [1, 2, 3, 3, 3, 2, 1, 1, 1, 1, 1, 1], eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1],
  },
  // the call: the spade lifted in both hands and driven into the earth, his boot on it, held; levered over, and the
  // dead come up (only where it IS earth: the controller asks)
  summon: {
    hip: [[0, 0], [0, -1], [0, -2], [1, 2], [1, 3], [1, 3], [0, 4], [0, 3], [0, 2], [0, 1], [0, 0], [0, 0]],
    lean: [9, 3, 0, 21, 24, 24, 12, 9, 9, 9, 9, 9],
    head: ['level', 'up', 'up', 'down', 'down', 'down', 'level', 'level', 'level', 'level', 'level', 'level'],
    nh: [[15, -44], [12, -54], [11, -58], [15, -34], [15, -33], [15, -33], [10, -34], [11, -36], [14, -38], [16, -38], [16, -38], [16, -38]],
    ang: [174, 0, 0, 3, 3, 3, 24, 21, 120, 160, 168, 168], grip: [30, 22, 22, 22, 22, 22, 22, 22, 26, 30, 30, 30],
    fh: [[12, -30], [10, -40], [9, -44], [13, -22], [13, -21], [13, -21], [8, -22], [9, -24], [12, -27], [12, -27], [12, -27], [12, -27]], lamp: [1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1], two: [0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    nf: [[5, 0], [5, 0], [5, 0], [9, 0], [9, 0], [9, 0], [9, 0], [8, 0], [6, 0], [5, 0], [5, 0], [5, 0]],
    eye: [1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1], dig: [0, 0, 0, 1, 2, 2, 3, 2, 0, 0, 0, 0],
  },
  // the jar: the lantern hooked on his belt, a jar of grave-earth lifted and shaken till it glows (held); lobbed
  toss: {
    hip: [[0, 0], [0, 0], [-1, 0], [-2, 0], [-2, 0], [0, 0], [3, 1], [3, 1], [2, 0], [1, 0], [0, 0], [0, 0], [0, 0]],
    lean: [9, 6, 0, -6, -6, 3, 21, 24, 18, 12, 9, 9, 9],
    head: ['level', 'level', 'up', 'up', 'up', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level'],
    fh: [[8, -26], [10, -38], [16, -52], [19, -57], [19, -58], [6, -64], [20, -48], [22, -38], [16, -30], [10, -26], [8, -24], [11, -26], [12, -27]],
    lamp: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1], jarIn: [0, 1, 1, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0], eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1],
  },
  // the shroud: struck, he has a winding-sheet over him and something out of the grave stands before him and takes the
  // blow: it is cut in two; he throws the sheet off and stumbles
  shroud: {
    hip: [[0, 3], [0, 5], [0, 5], [0, 5], [-1, 3], [-2, 1], [-3, 2], [-2, 2], [0, 0]],
    lean: [21, 27, 27, 27, 15, 0, -9, 6, 9], head: ['down', 'down', 'down', 'down', 'level', 'up', 'up', 'level', 'level'],
    nh: [[12, -34], [10, -30], [10, -30], [10, -30], [12, -36], [15, -42], [17, -42], [16, -39], [16, -38]], ang: [174, 177, 177, 177, 171, 162, 156, 165, 168],
    fh: [[6, -40], [4, -36], [4, -36], [4, -36], [-6, -46], [-12, -44], [-10, -34], [4, -28], [12, -27]], lamp: [0, 0, 0, 0, 0, 0, 0, 1, 1],
    sh: [1, 2, 2, 2, 3, 4, 0, 0, 0], ghost: [1, 2, 3, 4, 5, 0, 0, 0, 0], eye: [2, 0, 0, 0, 2, 2, 2, 1, 1],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-6, -12, -3, 6], head: ['up', 'up', 'level', 'level'],
    nh: [[17, -44], [19, -46], [17, -42], [16, -39]], ang: [159, 150, 159, 165], fh: [[-4, -32], [-8, -36], [-2, -32], [8, -28]], eye: [2, 2, 2, 1], swing: [1, 2, 1, 0],
    ff: [[-8, 0], [-10, 0], [-9, 0], [-7, 0]], nf: [[4, 2], [2, 0], [2, 0], [4, 0]],
  },
  // struck, he leans on the spade, slides down it, and goes over; the lantern rolls and gutters (the heap of the last
  // keys, with the spade left standing over it, is drawn by heap())
  death: {
    hip: [[-3, 0], [-2, 3], [-1, 9], [0, 15], [1, 20], [0, 25]],
    lean: [-9, 9, 21, 33, 57, 81], head: ['up', 'level', 'down', 'down', 'down', 'down'],
    nh: [[17, -46], [15, -42], [14, -36], [13, -28], [16, -12], [20, -4]], ang: [165, 174, 177, 180, 180, 180], grip: [30, 30, 30, 30, 30, 30], planted: [0, 1, 1, 1, 1, 1],
    fh: [[-6, -36], [10, -32], [14, -24], [16, -14], [18, -6], [20, -2]], lamp: [1, 1, 1, 0, 0, 0], drop: [0, 0, 0, 1, 2, 3],
    nf: [[4, 0], [5, 0], [7, 0], [3, 0], [-5, 0], [-10, 0]], ff: [[-8, 0], [-8, 0], [-9, 0], [-12, 0], [-15, 0], [-18, 0]],
    eye: [2, 2, 1, 1, 0, 0], glow: [2, 1, 1, 1, 1, 1], hatOff: [0, 0, 0, 1, 2, 3], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [21, 3, 0], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-7, 0], [-6, 3], [-4, 6]], nh: [[16, -33], [15, -45], [14, -47]], ang: [162, 174, 180], fh: [[12, -24], [8, -34], [2, -44]] },
  land: { hip: [[0, 7], [0, 3]], lean: [24, 15], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-8, 0], [-7, 0]], nh: [[17, -32], [16, -36]], ang: [159, 165], fh: [[13, -22], [12, -25]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    p.hip = [-1, -33 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.lean = [9, 9, 9, 12, 12, 12, 9, 9][j]; p.nh = [16, -38 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.grip = 30 + [0, 0, 1, 1, 1, 0, 0, 0][j];
    p.fh = [12 + [0, 0, 0, 1, 1, 1, 0, 0][j], -27 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.eye = [1, 1, 1, 2, 2, 1, 1, 0][j]; p.glow = [1, 1, 2, 2, 1, 1, 2, 1][j]; p.swing = [0, 1, 1, 0, 0, -1, -1, 0][j];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [0, -33 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 15; p.nh = [17, -38 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.ang = [165, 165, 168, 168, 165, 165, 162, 162][j]; p.grip = 32;
    p.fh = [12, -27 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lag = [2, 3, 2, 1, 2, 3, 2, 1][j]; p.swing = [1, 2, 1, 0, -1, -2, -1, 0][j]; p.glow = 1 + (j & 1);
  }
  return p;
}

// ---------------------------------------------------------------- the spade, the lantern
function spade(L, JS) {
  haft(L, JS, 0, 50, 1.1, WOOD, { bands: [26] });
  L.poly(JS.pts([[-1, -3], [1, -3], [1, 3], [-1, 3]]), WOOD[3]);   // the grip's crosspiece
  sculpt(L, JS.pts([[49, -5], [51, -5.6], [59, -5], [64, -2.4], [65.5, 0], [64, 2.4], [59, 5], [51, 5.6], [49, 5]]), COAT, { bevel: 1.6, base: 0.62, contrast: 0.7, spec: true });
  const a = JS.at(50, 0), b = JS.at(62, 0); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), COAT[2]);
}
// the lantern hung from q (frame px): a brass cage, the corpse-light in it, its light on the air
function lantern(L, q, glow, sw = 0) {
  const x = R(q[0] + sw), y = R(q[1]);
  L.line(R(q[0]), R(q[1]), x, y + 3, BRASS[3]); L.rect(x - 2, y + 3, 5, 1, BRASS[5]); L.rect(x - 3, y + 4, 7, 7, BRASS[2]); L.rect(x - 2, y + 5, 5, 5, glow ? SOUL[3] : COAT[1]);
  if (glow) { L.rect(x - 1, y + 6, 3, 3, SOUL[4]); L.px(x, y + 7, SOUL[5]); } L.rect(x - 3, y + 4, 1, 7, BRASS[4]); L.rect(x, y + 4, 1, 7, BRASS[3]); L.rect(x - 3, y + 11, 7, 1, BRASS[4]);
  if (glow > 1) for (const [dx, dy] of [[-6, 7], [6, 7], [0, 14], [-5, 2], [5, 2]]) L.rect(x + dx, y + dy, glow > 2 ? 2 : 1, 1, SOUL[4]);
}
// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(20, 0.5), shN = wT(19, -1.5), shF = wT(18.5, 2.5);
  const butt = p.planted ? [15, 0] : add(p.nh, dir(p.ang), -p.grip), JS = joint(P(butt), p.ang, 3), wS = (s, t = 0) => W(JS.at(s, t));
  const fh = p.two ? wS(p.grip - 12, 0) : p.fh;
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 2), [1, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1], lag = p.lag || 0;
  const anch = { crepe: W([hx + G0.band[0], hy + G0.band[1]]), tailN: [p.hip[0] - 9 - lag, p.hip[1] + 20], tailF: [p.hip[0] - 4 - lag, p.hip[1] + 20], strip: wT(0.4, 4.4) };
  const arm = (L, sh, hand, far, kind) => {
    const C = far ? COAT_F : COAT, el = ikp(sh, hand, 10, 10, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2 / l);
    st.limb(L, sh, el, 3.2, 2.8, C, { belly: 0.08, bevel: 2, base: far ? 0.42 : 0.86, contrast: 0.5 });
    st.limb(L, el, wr, 2.6, 2.4, C, { belly: 0.06, bevel: 1.8, base: far ? 0.42 : 0.86, contrast: 0.5 });
    const cu = joint(P(wr), angOf(P(el), P(wr)), 3); L.poly(cu.pts([[-1.4, -3], [0.6, -3], [0.6, 3], [-1.4, 3]]), far ? SHROUD[2] : SHROUD[4]);
    st.stamp(L, kind === 'open' ? mk('open' + far, OPEN, SP(far ? dim(SKIN, 1) : SKIN)) : mk('fist' + far, FIST, SP(far ? dim(SKIN, 1) : SKIN)), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? dim(BLK, 1) : BLK, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 14.5, 14.5, -1).mid;
    st.limb(L, hj, kn, 3, 2.5, B, { belly: 0.1, bevel: 1.8, base: far ? 0.4 : 0.5, contrast: 0.6 });
    st.limb(L, kn, an, 2.5, 2.1, B, { belly: 0.14, bevel: 1.6, base: far ? 0.42 : 0.56, contrast: 0.66 });
    st.stamp(L, mk('boot' + far, BOOT, SP(far ? dim(G.hide, 2) : G.hide)), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the far arm, and the lantern it holds out (or what it has taken up instead)
  st.part((L) => {
    arm(L, shF, fh, 1, p.two ? 'fist' : 'fist');
    if (p.lamp && !p.two) lantern(L, P(add(fh, [1, 2])), p.glow, p.swing || 0);
    if (p.jarIn) { const q = P(add(fh, [1, -5])); L.blit(jar(), R(q[0]) - 2, R(q[1]) - 3); if (p.jarIn > 1) { motes(L, [q[0], q[1] - 4], 4, j, 7); L.rect(R(q[0]) - 1, R(q[1]) - 4, 3, 1, SOUL[4]); } }
  });
  // ---- thin legs; the frock coat's long skirt, patched with shroud
  st.part((L) => { leg(L, wT(-1, 2), p.ff, 1); leg(L, wT(-1, -1.5), p.nf, 0); }, { sep: BLK[0] });
  const xb = min(p.nf[0], p.ff[0]) - 6 - lag, xf = max(p.nf[0], p.ff[0]) - 1 - lag * 0.5, hemY = min(-10, p.hip[1] + 21) - max(p.nf[1], p.ff[1]) * 0.4;
  st.part((L) => {
    const m = drape(L, [-5.6, -3, -0.4, 2, 4].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([xb + ((xf - xb) * i) / 4, hemY - (i === 1 || i === 3 ? 1 : 0)])), COAT, { folds: 3, depth: 0.34, base: 0.56, rag: 2, phase: name === 'walk' ? j * 0.25 : 0 });
    inlay(L, m, (M) => { for (const [dx, dy, w, h] of [[-4, 6, 5, 4], [1, 13, 4, 5]]) { const q = P([p.hip[0] + dx - lag * 0.5, p.hip[1] + dy]); M.rect(R(q[0]), R(q[1]), w, h, SHROUD[3]); M.rect(R(q[0]), R(q[1]), w, 1, SHROUD[5]); M.rect(R(q[0]) + w - 1, R(q[1]) + 1, 1, h - 1, SHROUD[2]); M.px(R(q[0]) + 1, R(q[1]) + h - 1, COAT[0]); } });
  }, { sep: COAT[0] });
  // ---- the trunk: narrow, buttoned to the throat; a shroud patch on the shoulder; the belt, its jars and finger bones
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -5.6], [7, -5.8], [13, -6.4], [18.5, -5.8], [21, -2.4], [21, 3], [17, 5.4], [9, 4.8], [0, 5], [-1.5, 0]]), COAT, { bevel: 3.6, base: 0.5, contrast: 0.6 });
    inlay(L, m, (M) => {
      for (const s of [5, 9, 13, 17]) { const q = JT.at(s, 3.6); M.rect(R(q[0]), R(q[1]), 2, 1, COAT[5]); }
      M.poly(JT.pts([[17, -6], [21, -3.4], [21, -1], [18, -1.6], [16, -4]]), COAT[4]); M.poly(JT.pts([[19.6, -4.4], [21, -3.4], [21, -2], [19.6, -2.6]]), COAT[5]);   // the light on his near shoulder
      const q = JT.at(15.5, -4.6); M.rect(R(q[0]), R(q[1]), 5, 4, SHROUD[3]); M.rect(R(q[0]), R(q[1]), 5, 1, SHROUD[5]); M.px(R(q[0]) + 2, R(q[1]) + 2, COAT[0]);
      M.poly(JT.pts([[-0.2, -7], [1.8, -7], [1.8, 7], [-0.2, 7]]), (x2, y2) => G.hide[JT.st(x2, y2)[0] > 1 ? 3 : 1]);
    });
    for (const [t, lit] of [[-3.4, 0], [0.6, 0]]) { const q = JT.at(-0.6, t); L.blit(jar(), R(q[0]) - 2, R(q[1]) - 1); }
    const bq = JT.at(-1, 3.6); for (let i = 0; i < 3; i++) { L.rect(R(bq[0]) + i * 2, R(bq[1]) + 1, 1, 3 + (i & 1), BONE[4]); L.px(R(bq[0]) + i * 2, R(bq[1]) + 1, BONE[5]); }
  }, { sep: COAT[0] });
  // ---- the head, the tall hat (off, as he falls)
  st.part((L) => { L.blit(G0, hx, hy); if (p.hatOff) { L.rect(hx, hy, G0.w, 11, 0); L.rect(hx + 8, hy + 9, 8, 2, SKIN[3]); L.rect(hx + 8, hy + 8, 7, 1, COAT[1]); } }, { sep: COAT[0] });
  if (p.hatOff) st.part((L) => { const q = P([[20, -44], [27, -22], [30, -1]][p.hatOff - 1]), g = mk('hat', HAT, { k: COAT[0], K: COAT[2], c: CREPE[1], C: CREPE[3] }); L.blit(g, R(q[0]) - 7, R(q[1]) - 11); }, { sep: COAT[0] });
  // ---- the spade, the near arm over it
  st.part((L) => spade(L, JS), { sep: COAT[0] });
  st.part((L) => arm(L, shN, p.planted ? wS(Math.max(8, Math.min(46, -p.nh[1] - 2))) : p.nh, 0, 'fist'), { sep: COAT[0] });

  // ---- the moves' own
  let tip = add(fh, [2, -4]);
  if (p.orb) st.part((L) => { const q = P(add(fh, [1, -2])); wisp(L, [q[0], q[1]], [0, 7, 12, 16][p.orb] + (j & 1), [0, 2.6, 3.6, 4.6][p.orb], j & 1 ? 2 : -2); if (p.orb > 2) motes(L, [q[0], q[1] - 8], 3, j, 9); });
  if (name === 'cast' && j === 6) st.under((L) => smear(L, [[8, -44], [13, -49], [18, -47], [22, -42]].map(P), 7, SMEAR, { side: -1 }));
  if (name === 'toss') { tip = j >= 6 ? add(fh, [3, -4]) : fh; if (j === 6) st.under((L) => smear(L, [[4, -64], [12, -64], [18, -58], [21, -49]].map(P), 7, [EARTH[3], EARTH[4], EARTH[5], SHROUD[4]], { side: -1 })); }
  if (p.dig) st.part((L) => { const q = P([wS(66)[0], 0]); mound(L, q[0] + 3, R(q[1]), 5 + p.dig * 3, 2 + p.dig * 2, 3); if (p.dig > 1) motes(L, [q[0] + 2, q[1] - 6], 2 + p.dig, j, 8 + p.dig * 3); });
  if (name === 'summon') tip = [wS(66)[0] + 4, -2];
  // the winding-sheet over him, and the bearer before him
  if (p.sh) st.part((L) => {
    const s = p.sh, c = P([p.hip[0] + 3, 0]), top = c[1] - [0, 40, 58, 50, 30][s], x0 = c[0] - 9, x1 = c[0] + 11;
    if (s === 4) { const q = P([p.hip[0] - 14, -30]); sculpt(L, [[q[0] - 8, q[1] + 6], [q[0] - 4, q[1] - 8], [q[0] + 6, q[1] - 4], [q[0] + 9, q[1] + 8], [q[0] + 1, q[1] + 14]], SHROUD, { bevel: 2, base: 0.56, contrast: 0.6 }); return; }
    const m = sculpt(L, [[x0 - 2, c[1] - 12], [x0, top + 14], [x0 + 5, top + 2], [x0 + 9, top - (s === 2 ? 8 : 2)], [x1 - 4, top + 3], [x1 + 1, top + 16], [x1 + 3, c[1] - 14], [x1 - 2, c[1] - 8], [c[0] + 1, c[1] - 13], [x0 + 3, c[1] - 7]], SHROUD, { bevel: 3, base: 0.6, contrast: 0.6 });
    inlay(L, m, (M) => { for (const dx of [-5, 0, 6]) M.line(R(c[0] + dx), R(top + 12), R(c[0] + dx - 2), R(c[1] - 12), SHROUD[2]); });
  }, { sep: SHROUD[0] });
  if (p.ghost) st.part((L) => { const q = P([p.hip[0] + 24, 0]), g = p.ghost; if (g < 5) bearer(L, q[0], R(q[1]), [0, 0.7, 1.16, 1.16, 1.16][g], g === 4); else { motes(L, [q[0], q[1] - 30], 8, 4, 22); for (let i = 0; i < 4; i++) L.rect(R(q[0] - 10 + i * 6), R(q[1] - 14 - ((i * 9) % 26)), 3, 2, GHOST[3 + (i & 1)]); } });
  if (p.drop) st.part((L) => lantern(L, P([[22, -28], [26, -16], [30, -13]][p.drop - 1]), 1, 0));
  st.aim(tip);
  return st.done({ body: [p.hip[0] - 7, p.low ? -44 : -56, 16, p.low ? 44 : 56], keep: (c) => GLOW.has(c), anch });
}
// the end of him: his own spade stands at the head of a low black heap like a marker, the lantern guttering at its
// foot, the tall hat fallen by
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, h = [10, 9, 8, 8][k];
  st.part((L) => {
    const m = sculpt(L, [[-20, -1], [-18, -h * 0.5], [-11, -h], [-2, -h * 0.9], [6, -h * 0.55], [10, -3], [12, -1]].map(P), COAT, { bevel: 3, base: 0.5, contrast: 0.62 });
    inlay(L, m, (M) => { for (const [x, y, w, hh] of [[-13, -h + 2, 5, 3], [-3, -h * 0.6, 4, 3]]) { const q = P([x, y]); M.rect(R(q[0]), R(q[1]), w, hh, SHROUD[3]); M.rect(R(q[0]), R(q[1]), w, 1, SHROUD[5]); } });
    const b = P([-24, -1]); L.blit(mk('boot0', BOOT, SP(G.hide)), R(b[0]) - 6, R(b[1]) - 3, { flip: true });
    const q = P([8, -2]); L.blit(mk('open0', OPEN, SP(SKIN)), R(q[0]), R(q[1]) - 5);
  }, { sep: COAT[0] });
  st.part((L) => spade(L, joint(P([15, 0]), 180, 3)), { sep: COAT[0] });
  st.part((L) => { const g = mk('hat', HAT, { k: COAT[0], K: COAT[2], c: CREPE[1], C: CREPE[3] }), q = P([30, -1]); L.blit(g, R(q[0]) - 7, R(q[1]) - 11); }, { sep: COAT[0] });
  st.part((L) => { lantern(L, P([22, -13]), k < 3 ? (k < 1 ? 2 : 1) : 0, 0); if (k < 3) wisp(L, P([22, -14 - k * 7]), 8 - k * 2, 2.6 - k * 0.5, k & 1 ? 1 : -1); });
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { crepe: [32, -4], tailN: [-16, -4], tailF: [-10, -5], strip: [0, -4] } });
}

// ---------------------------------------------------------------- his missiles
// the grave-light (it flies to the right); the jar turning in the air; the earth where it breaks, and the hands out of it
function wisps() { return [0, 1, 2, 3].map((i) => { const im = new Img(30, 18); im.poly([[2 + i, 9 + (i & 1)], [11, 5], [19, 4], [19, 14], [10, 12 + (i & 1)]], SOUL[2]); im.poly([[8, 9], [14, 6], [20, 6], [20, 12], [13, 11]], SOUL[3]); im.poly([[15, 5], [21, 3], [26, 6], [27, 10], [23, 14], [16, 13]], SOUL[3]); im.poly([[17, 6], [22, 5], [25, 8], [24, 11], [19, 12]], SOUL[4]); im.rect(20, 7, 2, 2, SOUL[5]); im.rect(23, 9, 1, 1, SOUL[1]); im.outline(SOUL[0]); return { img: im, ox: 21, oy: 9 }; }); }
function jars() { const g = jar(); return [0, 1, 2, 3].map((q) => { const t = turned(g, q), im = new Img(t.w + 4, t.h + 4); im.blit(t, 2, 2); im.outline(EARTH[0]); return { img: im, ox: im.w >> 1, oy: im.h >> 1 }; }); }
function graves() {
  return [0, 0.5, 1, 1, 1, 0.5, 0].map((k, i) => { const im = new Img(44, 34), by = 32; mound(im, 22, by, 15, 5, 3); hand(im, 11, by - 2, 16 * k, i & 1 ? -1 : -2); hand(im, 22, by - 3, 22 * k, i & 1 ? 1 : 0); hand(im, 32, by - 2, 14 * k, i & 1 ? 2 : 1); if (k === 1) motes(im, [22, by - 20], 3, i, 12); im.outline(EARTH[0]); return { img: im, ox: 22, oy: by }; });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], { ev: { 6: 'wisp' } }),
      summon: C('summon', 12, [3, 4, 6, 4, 9, 9, 5, 5, 4, 4, 4, 4], { ev: { 6: 'call' } }),
      toss: C('toss', 13, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4, 4], { ev: { 6: 'jar' } }),
      shroud: C('shroud', 9, [3, 4, 5, 5, 6, 6, 10, 10, 6]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { wisp: wisps(), jar: jars(), grave: graves() },
  };
}
