// The family picture: the last card of the credits (src/ending.js; the pack `family`, tools/art/packs/family.mjs). Lord Straker, Stevie the
// Stronger and Lily Belle, who has taken off the veil, on the wall of Bellmourn as the sun comes up behind them.
//
// WHO IS WHO, and how they are kept: Straker as he always is (the bun, the shaved sides, the stubble, the purple scarf). Stevie: brown curls, and eyes
// between green and hazel. Lily: straight brown hair, parted and falling plumb, and eyes of a bright icy blue. (The same two in the town: folk/heads.mjs.)
//
// HOW IT IS MADE: what they wear, and their hands, are solid masses (bosses/_solid.mjs); their faces and hair are drawn, shape on shape, in flat tones of the master
// ramps, and the eyes and mouths set by hand, pixel by pixel. Everything is laid at its own size: nothing here is a turned or a scaled bitmap.
import { Img, C, rgb, clamp, grid } from './px.mjs';
import * as PAL from './palette.mjs';
import { V, frameOf, ell, cone, box, stage } from './bosses/_solid.mjs';
import { parts } from './packs/dawnvista.mjs';

const H = PAL.HERO, E = PAL.ENV, A = PAL.ARMS, F = PAL.FOLK, { sin, cos, abs, max, min, floor, round, hypot, PI, atan2 } = Math;
export const W = 224, HH = 140, SUN = [113, 44];
const SK = H.skin, BL = PAL.ZOMBIE.gut[3], WOOD = E.wood, INK = PAL.INK, num = (c) => (typeof c === 'number' ? c : C(c));

// HOW THEY STAND: a chin comes down onto the scarf, and a bare neck shows five pixels under the jaw and no more (the owner's: long necks were the first version's fault). Raise a
// head and its collar and shoulders go up with it.
//
// ---------------------------------------------------------------- shapes
// a smooth line through the points given (closed, or open)
export function curve(P, closed = true, n = 10) { const O = [], m = P.length, at = (i) => (closed ? P[((i % m) + m) % m] : P[clamp(i, 0, m - 1)]); for (let i = 0; i < (closed ? m : m - 1); i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; for (let j = 0; j < n; j++) { const u = j / n, q = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3); O.push([q(0), q(1)]); } } if (!closed) O.push(P[m - 1]); return O; }
const mask = (poly) => { const I = new Img(W, HH); I.poly(poly, 1); return I; };
// somebody's own space: o the middle between the eyes, tilted by `a` degrees
const space = (o, a) => { const c = cos((a * PI) / 180), s = sin((a * PI) / 180); return (P) => P.map(([x, y]) => [o[0] + x * c - y * s, o[1] + x * s + y * c]); };
const paint = (I, poly, c, clip) => I.poly(poly, clip ? (x, y) => (clip.get(x, y) ? (typeof c === 'function' ? c(x, y) : c) : 0) : c);
const set = (I, rows, x, y, pal) => { const g = grid(rows, pal); I.blit(g, x, y); };
// no pixel stands alone: one that agrees with none of its neighbours goes over to them. keep: the ones set by hand
function tidy(I, keep) { for (let t = 0; t < 3; t++) { const S = I.d.slice(); for (let y = 1; y < HH - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x, c = S[k]; if (!c || (keep && keep.d[k])) continue; const N = [S[k - 1], S[k + 1], S[k - W], S[k + W]]; if (N.includes(c)) continue; const D = [S[k - W - 1], S[k - W + 1], S[k + W - 1], S[k + W + 1]], m = new Map(); for (const q of [...N, ...N, ...D]) if (q) m.set(q, (m.get(q) || 0) + 1); let b = c, n = 0; for (const [q, w] of m) if (w > n) { n = w; b = q; } I.d[k] = b; } } return I; }

// ---------------------------------------------------------------- hair
// a curl: a lock of hair gone once round on itself. Lit where it comes over (upper left), its own hollow in the middle of it, dark where it goes under.
// r its size, w which way it is wound (1, -1), a where it opens, q its light
function curl(I, x, y, r, w, a, q, R) { for (let j = -Math.ceil(r) - 1; j <= r + 1; j++) for (let i = -Math.ceil(r) - 1; i <= r + 1; i++) { const X = round(x) + i, Y = round(y) + j, dx = (X - x) / r, dy = (Y - y) / (r * 0.9), d = hypot(dx, dy); if (d > 1.04 || X < 0 || Y < 0 || X >= W || Y >= HH) continue;
    const g = atan2(dy, dx), lit = -0.62 * dx - 0.78 * dy, turn = ((((g * w - a) / (2 * PI)) % 1) + 1) % 1, line = 0.3 + turn * 0.52;   // the groove: a spiral from its heart out to its edge
    let t = d < 0.24 ? 0.6 : 2.5 + lit * 1.5; if (abs(d - line) < 0.5 / r + 0.05 && d > 0.2) t -= 1.7; if (d > 0.86) t += lit > 0.25 ? 0.5 : lit < -0.1 ? -1.9 : 0;
    I.d[Y * W + X] = R[clamp(round(t + q), 0, R.length - 1)]; } }
// a lock of them, hanging: P its line; each turn a little under the one above, first to one side and then to the other
function curls(I, P, r, q, R, o = {}) { const L = curve(P, false, 16); let s = 0, next = 0, n = o.n ?? 0; const B = []; for (let i = 1; i < L.length; i++) { const [x0, y0] = L[i - 1], [x1, y1] = L[i], l = hypot(x1 - x0, y1 - y0); s += l; if (s < next) continue; const u = i / L.length, z = r * (0.82 + 0.3 * sin(u * PI)) * (n % 3 === 1 ? 1.1 : 1), side = n % 2 ? 1 : -1; B.push([x1 + side * r * 0.34, y1, z, side, 0.6 + n * 2.1, q - u * (o.fall ?? 0.4)]); next = s + z * 1.22; n++; } for (const c of o.up ? B : B.reverse()) curl(I, ...c, R); }
// straight hair: combed from the parting down; tone by which strand it is, and one band of light across all of them
function straight(I, poly, R, o) { const M = mask(poly); for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) { if (!M.get(x, y)) continue; const u = o.u(x + 0.5, y + 0.5), v = o.v(x + 0.5, y + 0.5), st = [0, 1, 0, 0, -1, 0, 1, 0, -1, 0, 0, 1, -1][((floor(u) % 13) + 13) % 13]; let t = o.base(x, y) + st * 0.62; const b = v - (floor(u * 0.5) & 1) * 1.6; if (b > 0 && b < 4.5) t += 1.1; I.d[y * W + x] = R[clamp(round(t), 0, R.length - 1)]; } return M; }

// ---------------------------------------------------------------- eyes and mouths, by hand
// k the lash and the lid's line, w the white, v the white under the lid, i I j the iris (dark, its colour, its light), p the pupil, h the glint, s the lower lid
const EYE = {
  stevie: { L: ['.kkkkkk..', 'kkvvvvkk.', 'k.wiiiwvk', '..wIphIw.', '..wIppIw.', '...jIIj..', '...ssss..'], R: ['..kkkkkk.', '.kkvvvvkk', 'kvwiiiw.k', '.wIphIw..', '.wIppIw..', '..jIIj...', '..ssss...'] },
  lily: { L: ['...kkkk..', '.kkkkkkk.', 'kkviiivk.', 'kwIIhhIw.', '.wIpphIw.', '.sjppIjs.', '..sssss..', '.........'], R: ['..kkkk...', '.kkkkkkk.', '.kviiivkk', '.wIIhhIwk', '.wIpphIw.', '.sjppIjs.', '..sssss..', '.........'] },
  straker: { L: ['.kkkkkkk.', 'kvvpppvvk', '.wwphpw..', '..sIpIs..', '...sss...'], R: ['.kkkkkkk.', 'kvvpppvvk', '..wphpww.', '..sIpIs..', '...sss...'] },
};
// shut, for a blink: the lid down, the lash along the foot of it
const SHUT = { stevie: { L: ['.........', '.mmmmmmm.', '.lllllll.', 'k.lllll.k', '.kkkkkkk.', '..k.k.k..', '.........'] }, lily: { L: ['.........', '.mmmmmmm.', '.lllllll.', '.lllllll.', 'k.lllll.k', '.kkkkkkk.', '..k.k.k..', '.........'] }, straker: { L: ['.mmmmmmm.', '.lllllll.', '.kkkkkkk.', 'k.sssss.k', '.........'] } }; for (const q of Object.values(SHUT)) q.R = q.L;
let shut = null; const look = (who, side) => (shut === who ? SHUT : EYE)[who][side].map((r, j) => (shut === who ? [...r].map((c, i) => (c === '.' ? (EYE[who][side][j][i] === '.' ? '.' : 'l') : c)).join('') : r));
const eyes = (who, iris) => ({ k: WOOD[0], w: C('#fbfcff'), v: H.shirt[2], i: iris[0], I: iris[1], j: iris[2], p: INK, h: C('#ffffff'), s: SK[2], l: SK[3], m: SK[2] });

export function straker(I, K, back) {
  const at = space([70, 46], 4), skin = SK, HR = H.hair, sh = (P) => at(curve(P));
  // his neck (behind, with the scarf over it), and the head: a square jaw, the face turned a little our way and a little toward them
  if (back) { paint(I, sh([[-9.6, 8], [10.6, 8], [11.6, 34], [-10.6, 34]]), SCARF[1]); return null; }
  const face = sh([[-13, -12], [-14, 0], [-13.4, 9], [-10, 17], [-4, 21.4], [4, 22], [10, 18.4], [13.6, 10], [14.4, 0], [13, -12], [0, -17]]), M = mask(face); paint(I, face, skin[3]);
  paint(I, sh([[8, -16], [16, -16], [17, 14], [8, 24], [9.4, 14], [12, 6], [10.4, -2], [11, -9]]), skin[2], M);   // the side away from the light
  // his ear, on the side we see more of
  paint(I, sh([[-16.6, -2], [-14, -3.4], [-12.6, 0], [-13, 6], [-15, 8], [-16.6, 4]]), skin[2]); paint(I, sh([[-15.8, -0.6], [-14.2, -1.6], [-13.8, 3], [-15, 5]]), skin[3]);
  // stubble: up the jaw to the shaved side, over the lip, round the chin
  const beard = sh([[-14.6, 2], [-11.6, 3], [-10, 10], [-6, 11.4], [-3, 9.6], [2.4, 9], [7.4, 9.8], [10, 11.4], [12.6, 8], [13.2, 2], [16, 2], [15, 14], [10, 23], [0, 26], [-10, 22], [-15, 12]]); paint(I, beard, H.stubble[2], M);
  paint(I, sh([[-14, 9], [-10, 14], [-5, 18], [2, 19], [8, 17.6], [12, 12], [15, 8], [12, 22], [0, 26], [-12, 20]]), H.stubble[1], M);
  // the shaved sides, and the hair combed back off his brow to the bun at the crown
  paint(I, sh([[-14.6, -14], [-11.4, -13], [-11.6, -5], [-12.6, 2.4], [-15, 3], [-15.6, -5]]), H.buzz[1], null); paint(I, sh([[12, -14], [15.4, -12], [15.8, -4], [14.8, 3], [13.4, 2], [13, -6]]), H.buzz[0], null);
  paint(I, sh([[1, -27.6], [5, -30.6], [10.4, -29.6], [12, -25], [8.6, -21.6], [3, -22.6]]), HR[1]); paint(I, sh([[2.6, -27.4], [5.4, -29.6], [9.4, -28.8], [10, -26], [6.6, -24.6]]), HR[3]); paint(I, sh([[4, -28], [6, -29], [8.4, -28.2], [6.4, -27]]), HR[4]);
  const top = sh([[-14.6, -11], [-13.4, -17], [-8, -22], [0, -24], [8, -23], [13.6, -18], [15, -11.6], [12.6, -11], [9.6, -13.6], [2, -15.4], [-6, -14.8], [-11.4, -11.6]]), T = mask(top); paint(I, top, HR[2]);
  for (const [a, b, t] of [[-11, -5, 3], [-6.4, -1, 4], [-2.4, 1.6, 3], [2, 4.4, 1], [6, 6.6, 2], [9.4, 8.6, 1]]) paint(I, sh([[a - 1.4, -11.6], [a - 0.6, -17], [b - 1, -23.4], [b + 1, -23.4], [a + 1.4, -17], [a + 0.8, -12]]), HR[t], T);
  // brow, nose, eyes and mouth
  const p = (x, y) => at([[x, y]])[0].map(round), e = eyes('straker', [HR[1], HR[3], HR[4]]);
  paint(I, sh([[-9.6, -4.6], [-3, -5.6], [0, -4], [-1, -2.4], [-4, -3.4], [-9, -2.6]]), HR[0]); paint(I, sh([[4, -4], [6.6, -5.8], [12, -4.8], [12.4, -2.8], [7, -3.4], [4.6, -2.2]]), HR[0]);
  { const [x, y] = p(-9, -1.6); set(I, look('straker', 'L'), x, y, e); K.rect(x, y, 9, 5, 1); } { const [x, y] = p(3.4, -1.6); set(I, look('straker', 'R'), x, y, e); K.rect(x, y, 9, 5, 1); }
  paint(I, sh([[1.4, -2], [3.4, -1], [4.6, 5], [5, 7.6], [2.4, 8.6], [-1.6, 7.8], [0.6, 6]]), skin[2]); paint(I, sh([[0.2, -2], [1.8, -2], [2.6, 4.6], [1.4, 7], [-0.4, 6.4], [0.6, 3]]), skin[4]);
  { const [x, y] = p(-4.4, 12.4); set(I, ['d..........d', '.dd.....ddd.', '...ddddd....', '....lll.....'], x, y - 1, { d: C('#3e2724'), l: skin[2] }); K.rect(x, y - 1, 12, 4, 1); }
  paint(I, sh([[-9, -10.6], [-3, -12.4], [1, -12], [0, -9.4], [-6, -8]]), skin[4], M);
  return M;
}
export function stevie(I, K, back, neck) {
  const at = space([155, 47], -5), skin = SK, sh = (P) => at(curve(P)), HR = [WOOD[1], WOOD[2], WOOD[3], WOOD[4], WOOD[5]];
  // what is behind: the hair at the back of her, and her neck; then the face, and the curls that fall in front
  const lock = (P, r, q, o) => curls(I, at(P), r, q, HR, o);
  if (back) { paint(I, sh([[-18, -8], [-12, -20], [0, -24], [12, -22], [20, -10], [22, 6], [22, 22], [23, 36], [12, 40], [-12, 38], [-22, 32], [-20, 18], [-21, 4]]), HR[0]);
    lock([[-15, 4], [-17, 18], [-18, 36]], 4, -1.1); lock([[16, 4], [18, 20], [20, 36]], 4, -1.3); lock([[-11, 14], [-12, 24], [-12, 38]], 3.6, -1.5); lock([[12, 14], [13, 26], [13, 40]], 3.6, -1.6);
    return null; }
  if (neck) { const P = sh([[-7.6, 8], [8.6, 8], [9, 20], [12, 27], [6, 31], [-5, 31], [-11, 27], [-8.4, 20]]), N = mask(P); paint(I, P, skin[3]); paint(I, sh([[3, 10], [14, 8], [14, 32], [4, 32], [5, 24]]), skin[2], N);
    paint(I, sh([[-12, 8], [12, 6], [11, 17], [5, 23.4], [-1, 24], [-6, 20.4]]), skin[1], N); paint(I, sh([[-12, 6], [-6, 8], [-5, 17], [-1, 21.6], [-1, 24.4], [-7, 23], [-12, 18]]), skin[2], N); return null; }
  const face = sh([[-12.4, -12], [-13, -1], [-11.8, 8], [-7.4, 15.6], [-1.4, 19.6], [4, 17.4], [10, 9.6], [12.4, 0], [12, -12], [0, -17]]), M = mask(face); paint(I, face, skin[3]);
  paint(I, sh([[8, -16], [15, -14], [15, 6], [4, 21], [2, 18], [7.4, 12], [10.4, 3], [9.4, -6]]), skin[2], M); paint(I, sh([[-10, -9], [-4, -12], [2, -11], [0, -8], [-7, -6.6]]), skin[4], M);
  paint(I, sh([[-11.6, 6], [-8, 5], [-5.6, 7], [-7.6, 9.4], [-10.6, 9.4]]), BL, M); paint(I, sh([[4.6, 7.4], [8, 6], [10, 7], [8.6, 9.6], [6, 9.8]]), BL, M);
  const p = (x, y) => at([[x, y]])[0].map(round), G = eyes('stevie', [F.olive[2], F.olive[4], F.ochre[3]]);
  paint(I, sh([[-11, -4], [-7, -6.4], [-2.4, -5.4], [-2.4, -4.4], [-7, -5], [-10.6, -3]]), HR[0]); paint(I, sh([[2.6, -4.9], [6.4, -5.7], [11, -4], [10.8, -3], [6.6, -4.4], [2.8, -3.7]]), HR[0]);
  { const [x, y] = p(-11.4, -2.4); set(I, look('stevie', 'L'), x, y, G); K.rect(x, y, 9, 7, 1); } { const [x, y] = p(2, -2.2); set(I, look('stevie', 'R'), x, y, G); K.rect(x, y, 9, 7, 1); }
  paint(I, sh([[-1.6, 2], [-0.4, 6.4], [1.8, 7], [0.6, 8.6], [-2.4, 8.4], [-3.4, 7]]), skin[2]); paint(I, sh([[-2.6, -1], [-1.4, -1], [-1.2, 5], [-2.2, 6.6], [-3.4, 6]]), skin[4]);
  { const [x, y] = p(-7, 11); set(I, ['..........s', 's.......MM.', '.MMMDDDMR..', '..RRMMMRR..', '...mRRRm...'], x, y - 1, { s: skin[1], M: A.crimson[3], D: A.crimson[2], R: A.crimson[4], m: BL }); K.rect(x, y - 1, 11, 5, 1); }
  // her curls: from the parting out over the brow, down either side of her face, and on to her shoulders
  lock([[17, -14], [22, -2], [23, 12], [25, 26], [26, 36]], 4.4, -0.5); lock([[-16, -14], [-21, -2], [-22, 12], [-24, 26], [-25, 36]], 4.4, 0, { n: 1 });
  lock([[13, -15], [16.6, -4], [17, 8], [18, 20], [19, 32]], 4, -0.4, { n: 1 }); lock([[-13, -15], [-16.4, -4], [-17, 8], [-18, 20], [-18, 32]], 4, 0.1);
  lock([[-3, -23], [-12, -21], [-18, -13]], 4.6, 0.5); lock([[4, -24], [13, -21], [19, -13]], 4.6, 0, { n: 1 }); lock([[2, -18], [-6, -17], [-12, -11], [-14, -4]], 3.6, 0.2); lock([[5, -18], [10, -16], [14, -10], [14.6, -3]], 3.6, -0.3, { n: 1 });
  lock([[-7, -26], [1, -28], [9, -26]], 4.2, 0.7);
  return M;
}
export function lily(I, K, back) {
  const at = space([112, 86], 2), skin = SK, sh = (P) => at(curve(P)), HR = [WOOD[1], WOOD[2], WOOD[3], WOOD[4], WOOD[5]];
  const o = (dir) => ({ u: (x, y) => (x - 112) * (1.05 - clamp((y - 62) / 60) * 0.16), v: (x, y) => y - (70 + abs(x - 112) * 0.16), base: (x) => (x < 100 ? 2.2 : x > 124 ? 1.2 : 1.7) + dir });
  if (back) { straight(I, sh([[-15.6, -8], [-10, -18], [0, -21.4], [10, -18.4], [15.6, -8], [17.4, 8], [18.6, 26], [-18.6, 26], [-17.6, 8]]), HR, o(-1)); paint(I, sh([[-5.6, 10], [5.6, 10], [7, 28], [-7, 28]]), skin[2]); paint(I, sh([[-5.6, 13], [5.6, 13], [6, 20], [0, 21], [-5, 18]]), skin[1]); return null; }
  const face = sh([[-12.4, -10], [-13.2, 0], [-12, 8], [-7.4, 14], [0, 17.4], [7.4, 14], [12, 8], [13.2, 0], [12.4, -10], [0, -16]]), M = mask(face); paint(I, face, skin[3]);
  paint(I, sh([[10, -14], [16, -10], [15, 8], [5, 18.6], [3, 16.4], [9, 10], [11.4, 2]]), skin[2], M); paint(I, sh([[-8, -9], [-2, -11.6], [4, -11], [2, -8], [-5, -6.6]]), skin[4], M);
  paint(I, sh([[-12, 6.4], [-9, 5.6], [-6.6, 7.4], [-8, 9.6], [-11, 9.6]]), BL, M); paint(I, sh([[6.4, 7.4], [9, 5.8], [11.6, 6.6], [10.6, 9.6], [7.6, 9.6]]), BL, M);
  const p = (x, y) => at([[x, y]])[0].map(round), G = eyes('lily', [E.ice[3], E.glass[4], E.ice[5]]);
  paint(I, sh([[-10.6, -5.4], [-7, -7], [-3, -6], [-3.2, -5], [-7, -5.8], [-10, -4.4]]), HR[1]); paint(I, sh([[3, -6], [7, -7], [10.6, -5.4], [10, -4.4], [7, -5.8], [3.2, -5]]), HR[1]);
  { const [x, y] = p(-11.4, -3); set(I, look('lily', 'L'), x, y, G); K.rect(x, y, 9, 8, 1); } { const [x, y] = p(2.4, -3); set(I, look('lily', 'R'), x, y, G); K.rect(x, y, 9, 8, 1); }
  paint(I, sh([[-1.4, 5], [0.6, 4.4], [1.8, 6.4], [0.8, 7.4], [-1.2, 7.2]]), skin[2]); paint(I, sh([[-1.2, 3.6], [0.2, 3.4], [0.2, 5.6], [-1.2, 5.8]]), skin[4]);
  { const [x, y] = p(-5, 9); set(I, ['s.........s', '.dttttttdd.', '..duuuuud..', '...dRRRd...'], x, y, { s: skin[1], d: A.crimson[1], t: C('#fbfcff'), u: H.shirt[2], R: A.crimson[4] }); K.rect(x, y, 11, 4, 1); }
  // parted in the middle, straight down either side of her face
  straight(I, sh([[-0.6, -20.6], [-9, -19], [-15.4, -9], [-17, 8], [-18, 26], [-18.6, 44], [-9.6, 46], [-10, 28], [-11.4, 12], [-12, 0], [-10, -8], [-4, -13.6]]), HR, o(0.3)); straight(I, sh([[-0.6, -20.6], [9, -19], [15.4, -9], [17, 8], [18, 26], [18.6, 44], [9.6, 46], [10, 28], [11.4, 12], [12, 0], [10, -8], [4, -13.6]]), HR, o(-0.1));
  return M;
}
// ---------------------------------------------------------------- what they wear, and their hands: solids. The engine's lamp stands to the right, ours to the left, so they are built
// the other way about and the finished picture is turned over (P takes a place in the picture: x, y, and z toward us)
const Pic = stage(W, HH, W / 2, 0), P = (x, y, z = 0) => [W / 2 - x, y, z], UP = frameOf([0, 0, 0], 0, 0), tube = (L, R, k = 2) => L.slice(1).map((b, i) => cone(P(...L[i]), P(...b), R[i], R[i + 1], i ? k : 0));
const lay = (I, G, gap) => { const o = new Pic().cast(G).shade().tidy(2).seams(gap).bake(new Img(W, HH)).flipX(); for (let k = 0; k < o.d.length; k++) if (o.d[k]) I.d[k] = num(o.d[k]); return o; };
const C5 = [0.1, 0.26, 0.44, 0.68], C6 = [0.08, 0.2, 0.36, 0.54, 0.78], stuff = (R, dv = 0, cuts = R.length > 5 ? C6 : C5) => (q, n, v) => ({ R, v: v + dv, cuts });
const G1 = (name, solids, mat, o = {}) => ({ name, solids, mat, eps: 0.6, ao: 0.42, cast: 0.14, ...o });
// a hand laid on a shoulder: its back to us, the thumb along the top of it, the four fingers over and down the front, no two of them ending level. Set by hand: his gloved one
// comes from the left, close and heavy; hers from the right (turned over as it is laid), the fingers a little apart
const HAND = {
  his: ['.........mmmmm............', '.....mlllLLLLLm...........', '...lLLLLLLLLLlsmmmmm......', '..lLLLLLLLLsssLLLLLLmm....', '.lLLLLLLLLLllllllllLLLm...', 'lLLLLLLLLLLlsssssssslLlm..', 'lLLLLLLLLLlLLLLLLLLmsllm..', 'lLLLLLLLLLlllllllLLLlssm..', 'lLLLLLLLLllsssssssslLLm...', 'llLLLLLLLlLLLLLLLLmslLm...', 'mlLLLLLLLllllllllLLmslm...', 'mllLLLLLllsssssssslLmm....', '.mllLLLLllLLLLLLmsllm.....', '..mmllllllllllLLlmmm......', '....mmmmmmmmsslllm........', '.............mmmm.........'],
  hers: ['.......mmmmmm.............', '....llLLLLLLLm............', '..llLLLLLLLLllm...........', '.lLLLLLLLLsssLLLmmm.......', 'lLLLLLLLLLlLLLLLLLLmm.....', 'lLLLLLLLLLllllllllLLLm....', 'lLLLLLLLLLsssssssslLLlm...', 'lLLLLLLLLlLLLLLLLmsllLm...', 'llLLLLLLLlLllllLLLmsllm...', 'mlLLLLLLLlssssssllLlsmm...', 'mllLLLLLllLLLLLLmslLLm....', '.mlLLLLLllllllLLLmsllm....', '.mmllLLLllssssssllLmm.....', '...mmlllLLLLLLmsllm.......', '.....mmllllllLLmmm........', '.......mmmmmslllm.........', '............mmmm..........'],
};
function laid(I, G, x, y, way, R) { const p = { L: R[3], l: R[2], m: R[1], s: R[0] }; G.forEach((r, j) => [...r].forEach((c, i) => { if (p[c]) I.px(x + way * i, y + j, p[c]); })); }
const OAK = H.leather, STEEL = H.steel, COAT = H.coat.slice(0, 5), NAVY = F.indigo, GD = E.gold, SCARF = H.scarf;
const fold = (k, w, a = 0.6) => (x, y) => sin((x * k[0] + y * k[1]) / w) * a;
// a cloth gone round a neck, what we see of it (it goes on behind): (x, y) its middle, how wide and how deep it hangs, r how thick
const wound = (name, x, y, rx, ry, r, mat, o = {}) => { const S = [], n = 12, e = o.ends ?? 0.12, q = (j) => { const g = PI * (-e + (1 + 2 * e) * (j / n)); return P(x + cos(g) * rx, y + sin(g) * ry, 8 + sin(g) * rx * 0.7); }; for (let i = 0; i < n; i++) S.push(cone(q(i), q(i + 1), r * (0.8 + 0.2 * sin((i / n) * PI)), r * (0.8 + 0.2 * sin(((i + 1) / n) * PI)), 1)); return G1(name, S, mat, { eps: 0.5, ...o }); };

// how far along the line from (a, b) to (c, d) of the picture a place on a solid lies
const along = (q, a, b, c, d) => { const X = W / 2 - q[0], l = hypot(c - a, d - b); return ((X - a) * (c - a) + (q[1] - b) * (d - b)) / l; };
const CT = [0.1, 0.26, 0.46, 0.76], coat = () => [   // his back and shoulders in the coat, the near sleeve bent across
  G1('coat', [ell(P(68, 100, 0), [30, 27, 16], UP, 0), ell(P(41, 90, 0), [12, 13, 13], UP, 8), ell(P(97, 90, -2), [12, 13, 13], UP, 8), cone(P(42, 89, 0), P(62, 75, 0), 12, 9, 6), cone(P(96, 89, -2), P(78, 75, 0), 12, 9, 6), cone(P(65, 106, 0), P(60, 150, 0), 27, 36, 8)], stuff(COAT, -0.26, CT), { bump: fold([1, 0.24], 5.4, 0.4) })];
const sleeve = () => [
  G1('sleeve', tube([[38.6, 90, 4], [36.4, 109, 9], [36.6, 126, 17], [62, 120, 28], [80, 110, 36]], [12.4, 9.9, 9.4, 8, 6.6], 3), stuff(COAT, -0.18, CT), { bump: fold([0.7, 0.7], 3, 0.6) })], cuff = () => [G1('cuff', [cone(P(66, 117.6, 31), P(79, 110.6, 36.6), 8, 7.4, 0)], (q, n, v) => { const t = along(q, 66, 117.6, 79, 110.6); return t > 10.4 && t < 13.4 ? { R: GD, v: v - 0.1, cuts: C6 } : { R: COAT, v: v - 0.18, cuts: CT }; }, { keep: (x, y) => along([x, y], 66, 117.6, 79, 110.6) < 15.4 })];
// the scarf, slim: once round his neck and once again, one end of it hanging
const sc = (dv) => (q, n, v) => ({ R: SCARF, v: v + dv, cuts: [0.14, 0.3, 0.54, 0.84] });
const scarf = () => [G1('tail', tube([[60, 78, 17], [56.6, 90, 20], [55, 102, 20], [53.4, 114, 19]], [4, 4.8, 5.2, 5.6], 2), (q, n, v) => ({ ...sc(-0.16)(q, n, v) })), wound('scarf1', 69, 69.4, 15.6, 8, 4, sc(-0.12)), wound('scarf0', 70, 66, 13.4, 7, 4, sc(-0.06))];
function smith() {
  const G = [];   // breastplate and shoulder plates over a cream sleeve, the arm bare from the elbow to the leather at her wrist
  G.push(G1('plate', [ell(P(157, 104, 0), [27, 24, 16], UP, 0), cone(P(157, 110, 0), P(157, 150, 0), 24, 25, 8), cone(P(132, 86, -4), P(147, 77, -2), 9, 7, 4), cone(P(165, 77, -2), P(181, 86, -4), 7, 9, 4)], stuff(STEEL, -0.24)));
  return G;
}
function arms() {
  const G = [];
  G.push(G1('fore', tube([[194, 108, 6], [191.4, 122.4, 14], [168, 119, 29], [143, 109, 38]], [9, 8.8, 6.6, 4.8], 4), stuff(SK, -0.04)));
  return G;
}
function plates() {
  const G = [];
  for (const x of [124]) for (const [i, y, r] of [[0, 100, 13], [1, 93, 15], [2, 85, 15]]) G.push(G1('pauld' + x + i, [ell(P(x, y, 4 + i * 1.8), [r, 10, r], UP, 0)], (q, n, v) => (q[1] > y + 5.6 && !i ? { R: GD, v: v + 0.02, cuts: C6 } : { R: STEEL, v: v - 0.16, cuts: C5 }), { eps: 0.5 }));
  return G;
}
function brace() {
  const G = [];
  G.push(G1('brace', [cone(P(173, 119.8, 28), P(150, 111.2, 36), 8.6, 6.6, 0)], (q, n, v) => { const t = along(q, 173, 119.8, 150, 111.2); return (t > -1 && t < 1.6) || (t > 21.4 && t < 24) ? { R: GD, v: v - 0.08, cuts: C6 } : { R: OAK, v: v + (abs(t - 11) < 1 ? -0.3 : 0), cuts: C5 }; }, { keep: (x, y) => { const t = along([x, y], 173, 119.8, 150, 111.2); return t > -1 && t < 24; } }));
  return G;
}
const gorget = () => [wound('gorget', 156, 69, 15.6, 6.6, 2.4, (q, n, v) => ({ R: GD, v: v - 0.06, cuts: C6 }), { eps: 0.4, ends: -0.05 })];
const robe = () => [   // the night-blue robe, its hood down round her shoulders, the veil let down about her neck
  G1('robe', [ell(P(112, 128, 26), [17, 16, 11], UP, 0), ell(P(95, 124, 26), [7, 8, 8], UP, 6), ell(P(129, 124, 26), [7, 8, 8], UP, 6), cone(P(112, 130, 26), P(112, 160, 26), 17, 20, 8)], stuff(NAVY, -0.14), { bump: fold([1, 0.1], 3, 0.5) }),
  wound('hood', 112, 108, 17, 8.4, 4.6, stuff(NAVY, -0.06), { bump: fold([1, 0.6], 2, 0.4) })];
const near = (G, z) => { for (const g of G) for (const q of g.solids) { if (q.a) q.a = V.add(q.a, [0, 0, z]); q.c = V.add(q.c, [0, 0, z]); } return G; };
const gauze = () => near([wound('veil', 112, 102.6, 10, 7, 3.2, (q, n, v) => ({ R: E.glassV, v: v + 0.02, cuts: C6 }), { bump: fold([0.4, 1], 1.2, 0.4), ends: 0.03 })], 26);
// her own two hands, and the crystal that has hung over one of them all these years: she is holding it out for us to see
const own = () => { const G = [], N = stuff(NAVY, -0.06), S = stuff(SK, 0.04); for (const s of [-1, 1]) { G.push(G1('cuff' + s, tube([[112 + s * 17, 141, 40], [112 + s * 11, 136, 45]], [6.6, 6], 1), (q, n, v) => (abs(q[0]) < 12.4 ? { R: A.silver, v: v - 0.04, cuts: C5 } : N(q, n, v)))); G.push(G1('palm' + s, [cone(P(112 + s * 10, 135, 46), P(112 + s * 6, 131, 48), 3.2, 3, 0), ...[0, 1, 2].map((i) => cone(P(112 + s * (7 - i), 131 - i * 0.4, 48 + i), P(112 + s * (6.6 - i * 1.4), 126.4 + i * 2, 50 + i), 1.5, 1.2, 0.6))], S, { eps: 0.35 })); } return G; };
const CRY = ['......5......', '.....465.....', '.....465.....', '....34655....', '....34655....', '...3346554...', '...3346554...', '...2335544...', '...2335544...', '....23554....', '....22344....', '.....234.....', '.....223.....', '......2......'];

// ---------------------------------------------------------------- the morning behind them: the epilogue's own sky and land (packs/dawnvista.mjs), the sun between the two of them,
// what is left of the castle small on its crag at the right, and the tower with the bell in it at the left
export function morning(day = 1) { const D = parts(), I = new Img(W, HH), at = (n, x, y) => I.blit(D[n].img, x - D[n].ox, y - D[n].oy), ox = SUN[0] - 84, oy = SUN[1] + 104; if (!day) { at('sky0', ox, oy); at('far0', ox, oy); at('mid0', ox, oy + 6); at('near0', 126, 184); return I; } at('sky3', ox, oy); for (const n of ['halo2', 'halo1', 'halo0', 'sun1']) at(n, SUN[0], SUN[1]); at('far', ox, oy); at('mid', ox, oy + 6); at('near', 126, 184); return I; }
// before the sun is up: every colour goes over to the nearest of the master palette's to what it would be in the grey of the morning
const MASTER = (() => { const S = new Set(), walk = (v) => { if (typeof v === 'number') S.add(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); }; walk(PAL); return [...S].filter((c) => c >>> 24 === 255); })(), DUSK = new Map();
const dusk = (c) => { if (!DUSK.has(c)) { const [r, g, b] = rgb(c), l = 0.3 * r + 0.55 * g + 0.15 * b, to = [(r * 0.45 + l * 0.55) * 0.56 + 6, (g * 0.45 + l * 0.55) * 0.54 + 4, (b * 0.45 + l * 0.55) * 0.68 + 22]; let m = 1e9, q = c; for (const k of MASTER) { const [x, y, z] = rgb(k), d = (x - to[0]) ** 2 * 0.9 + (y - to[1]) ** 2 * 1.3 + (z - to[2]) ** 2 * 0.7; if (d < m) { m = d; q = k; } } DUSK.set(c, q); } return DUSK.get(c); };
// the sun behind them: a thread of its gold down whatever of somebody has open air between it and the sun
function sunlit(I, far) { const S = I.d.slice(), R = new Uint8Array(W * HH), at = (x, y) => (x < 0 || y < 0 || x >= W || y >= HH ? 1 : S[y * W + x]); for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (!S[k]) continue; const dx = SUN[0] - x, dy = SUN[1] - y, d = hypot(dx, dy) || 1, X = round(x + (dx / d) * 1.2), Y = round(y + (dy / d) * 1.2); if (at(X, Y)) continue; if (d > far) continue; I.d[k] = d < 60 ? C('#f2a84a') : GD[3]; } return I; }
const over = (I, L, ink) => { for (let k = 0; k < L.d.length; k++) if (L.d[k]) I.d[k] = L.d[k]; else if (ink && ink.d[k]) { const x = k % W, y = floor(k / W); if (L.get(x - 1, y) || L.get(x + 1, y) || L.get(x, y - 1) || L.get(x, y + 1)) I.d[k] = INK; } };
export function family(day = 1, eyesShut = null) {
  shut = eyesShut; const I = morning(day), K = new Img(W, HH), who = new Img(W, HH), add = (fn, lit = 96) => { const L = new Img(W, HH); fn(L); tidy(L, K); if (lit && day) sunlit(L, lit); if (!day) L.recolor(dusk); over(I, L, who); for (let k = 0; k < L.d.length; k++) if (L.d[k]) who.d[k] = 1; };
  const on = (L, fn, ink) => { const N = new Img(W, HH); fn(N); over(L, N, ink ? L : null); };
  add((L) => { lay(L, coat()); dressed.man(L); on(L, (N) => straker(N, K, 1)); on(L, (N) => lay(N, scarf()), 1); dressed.scarf(L); on(L, (N) => { straker(N, K); under(L, N, [[0, 1], [1, 2]], 2); }); on(L, (N) => { lay(N, sleeve()); dressed.crook(N); under(L, N, [[0, 1], [0, 2], [0, 3]], 1); }, 1); });
  add((L) => { stevie(L, K, 1); on(L, (N) => { lay(N, smith()); dressed.smith(N); }); on(L, (N) => stevie(N, K, 0, 1)); on(L, (N) => lay(N, gorget()), 1); on(L, (N) => { lay(N, arms()); dressed.elbow(N); }, 1); on(L, (N) => dressed.roll(N), 1); on(L, (N) => { lay(N, plates()); dressed.plates(N); }, 1); on(L, (N) => { stevie(N, K); under(L, N, [[1, 1], [1, 2], [2, 2], [2, 3], [1, 4], [0, 3], [3, 2], [3, 1]], 1); under(L, N, [[1, 1], [1, 2], [0, 2]], 1); }); });
  add((L) => { lily(L, K, 1); on(L, (N) => lay(N, robe())); on(L, (N) => lay(N, gauze()), 1); for (let y = 94; y < 108; y++) for (let x = 99; x < 126; x++) if (L.get(x, y) === INK) L.px(x, y, SK[1]); on(L, (N) => lily(N, K)); L.px(129, 102, WOOD[1]); }, 38);
  add((L) => { const G = E.glassV; lay(L, own()); on(L, (N) => set(N, CRY, 106, 115, { 2: G[2], 3: G[3], 4: G[4], 5: G[5], 6: C('#fffbe6') })); K.rect(106, 115, 13, 14, 1); }, 0);
  add((L) => { laid(L, HAND.his, 78, 101, 1, H.leather.slice(1)); on(L, (N) => lay(N, cuff()), 1); }, 0); add((L) => { laid(L, HAND.hers, 146, 101, -1, SK.slice(1)); on(L, (N) => lay(N, brace()), 1); }, 0);
  return I;
}
// what lies over something casts on it: N's shape moved by each of `by`, whatever of L it falls on goes n steps down its own ramp
const RAMPS = [SCARF, STEEL, GD, NAVY, F.cream, COAT].map((r) => r.map(num));
const under = (L, N, by, n) => { const S = L.d.slice(); for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (!S[k] || N.d[k] || !by.some(([i, j]) => N.get(x - i, y - j))) continue; const r = RAMPS.find((q) => q.includes(S[k])); if (r) L.d[k] = r[max(0, r.indexOf(S[k]) - n)]; } };
const dressed = {
  roll(I) { const c = F.cream, sh = (P, t, M) => paint(I, curve(P), c[t], M), B = curve([[180, 98], [193, 96], [205, 98], [205, 106], [203.4, 113], [193, 114], [180.6, 111]]), M = mask(B); paint(I, B, c[2]); sh([[197, 90], [210, 90], [210, 116], [198, 116]], 1, M);   // her sleeve, and the turn of it above the elbow
    const T = curve([[179.4, 109], [186, 111], [194, 112], [200, 111.4], [203.6, 110], [204.4, 112.6], [202.4, 115.8], [194, 118], [181, 115.6], [178.6, 112.6]]), R = mask(T); paint(I, T, c[4]); sh([[176, 113.6], [186, 115], [194, 115.8], [203, 115], [210, 112.6], [210, 122], [176, 122]], 3, R); sh([[197, 106], [211, 104], [211, 122], [197, 122], [198.6, 114]], 2, R); },
  // the elbow: rounded, and one dark edge from the turned sleeve down round the point of it
  elbow(I) { const on = (x, y) => I.get(x, y); for (let t = 0; t < 2; t++) for (let y = 110; y < 138; y++) for (let x = 184; x < 210; x++) if (on(x, y) && [on(x - 1, y), on(x + 1, y), on(x, y - 1), on(x, y + 1)].filter(Boolean).length < 2) I.px(x, y, 0); const S = Img.from(I); for (let y = 110; y < 138; y++) for (let x = 180; x < 210; x++) if (S.get(x, y) && (!S.get(x + 1, y) || !S.get(x, y + 1))) I.px(x, y, SK[0]); },
  // the plates of her shoulder: a dome and two lames under it, each edge one unbroken arc, a light row beneath it; gilt along the last
  plates(I) { const cx = 191.4, rx = 15.6, B = curve([[176, 90], [177.4, 82], [183, 76.6], [191, 74.8], [199, 76.4], [205, 82], [207, 91], [206.6, 100], [205, 107], [198, 109.4], [191, 110.2], [183, 109], [177.4, 106], [176, 98]]), M = mask(B), arc = (y, x) => round(y + 2.6 * (1 - ((x + 0.5 - cx) / rx) ** 2)), E3 = [86.6, 96.6, 106.4];
    for (let y = 70; y < 114; y++) for (let x = 172; x < 212; x++) { if (!M.get(x, y)) continue; const h = (x + 0.5 - cx) / rx, i = E3.findIndex((e) => y <= arc(e, x)), last = i < 0; if (last || (i === 2 && y > arc(E3[2], x) - 2)) { I.px(x, y, GD[h > 0.62 ? 1 : h > 0.2 ? 2 : h > -0.7 ? 4 : 3]); continue; }
      const top = i ? arc(E3[i - 1], x) + 1 : 76, d = y - top; if (y === arc(E3[i], x)) { I.px(x, y, STEEL[0]); continue; } const v = i ? d / 8 : (y - 75) / 12; let t = 3.45 - v * (i ? 1.5 : 1.1) - max(0, h + 0.05) * 2.5 - i * 0.12; if (i && d === 0) t = max(t, h > 0.75 ? 1 : h > 0.4 ? 2 : 3); I.px(x, y, STEEL[clamp(round(t), 0, 3)]); }
    I.rect(192, 79, 4, 1, STEEL[4]); I.rect(192, 80, 3, 1, STEEL[4]); },
  crook(I) { const M = Img.from(I); for (const [P, t] of [[[[52, 113], [45, 116], [38, 122], [37, 125]], 1], [[[50, 109], [45, 110], [41, 113]], 1], [[[54, 118], [47, 122], [43, 128]], 1]]) { const L = curve(P, false); for (let i = 1; i < L.length; i++) { const [x, y] = L[i].map(round); if (M.get(x, y)) { I.px(x, y, COAT[t]); if (i < L.length * 0.6 && M.get(x, y + 1)) I.px(x, y + 1, COAT[t]); } } } },
  scarf(I) { for (let y = 56; y < 73; y++) for (let x = 56; x < 85; x++) if (I.get(x, y) === INK && I.get(x, y + 1) !== INK) I.px(x, y, SCARF[1]); const L = curve([[55, 71], [60, 74.4], [69, 76.6], [78, 74.8], [84, 70]], false); for (let i = 1; i < L.length; i++) I.line(...L[i - 1].map(round), ...L[i].map(round), SCARF[2]); },
  man(I) { const sh = (P) => curve(P), M = Img.from(I); void M; paint(I, [[60, 74], [84, 74], [76, 122], [70, 122]], H.lining[1], M); paint(I, [[64, 74], [78, 74], [73, 116]], H.lining[2], M); for (const [L, t] of [[[[59, 72], [66, 74], [73, 122], [66, 124]], 3], [[[86, 72], [80, 74], [74, 122], [82, 124]], 1]]) paint(I, L, COAT[t], M); I.line(66, 76, 73, 122, GD[3]); I.line(80, 76, 75, 122, GD[2]); void sh; },
  smith(I) { const M = Img.from(I); paint(I, [[143, 73], [170, 73], [175, 122], [172, 142], [142, 142], [139, 122]], NAVY[2], M); paint(I, [[143, 73], [153, 73], [150, 142], [142, 142], [139, 122]], NAVY[3], M); paint(I, [[165, 73], [170, 73], [175, 122], [172, 142], [165, 142]], NAVY[1], M); for (const [a, b, c] of [[[143, 73], [139, 122], GD[4]], [[139, 122], [142, 142], GD[4]], [[170, 73], [175, 122], GD[2]], [[175, 122], [172, 142], GD[2]]]) { I.line(...a, ...b, c); I.line(a[0] + 1, a[1], b[0] + 1, b[1], c); }
    const [x, y] = [156, 92], ray = (a, l, w, t) => { const c = cos(a), s = sin(a); paint(I, [[x + 0.5 + c * l, y + 0.5 + s * l], [x + 0.5 - s * w, y + 0.5 + c * w], [x + 0.5 + s * w, y + 0.5 - c * w]], t); }; for (let i = 0; i < 4; i++) ray((i + 0.5) * PI / 2, 6.6, 2, GD[2]); for (let i = 0; i < 4; i++) ray(i * PI / 2, 11, 2.4, GD[i > 1 ? 5 : 3]); I.rect(x - 1, y - 1, 3, 3, GD[5]); },
};
// ---------------------------------------------------------------- the frame: gilt, a round moulding with a row of beads inside it, a boss at each corner; lit from above and the left
export const EDGE = 7;
export function frame() {
  const w = W + EDGE * 2, h = HH + EDGE * 2, I = new Img(w, h), top = [GD[0], GD[3], GD[5], GD[4], GD[3], GD[1], GD[0]], foot = [GD[0], GD[1], GD[2], GD[3], GD[2], GD[1], GD[0]];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const l = x, t = y, r = w - 1 - x, b = h - 1 - y, m = min(l, t, r, b); if (m >= EDGE) continue; const lit = m === t || m === l, along = m === t || m === b ? x : y; let c = (lit ? top : foot)[m]; if (m === 5) c = GD[along % 4 === 3 ? 0 : along % 4 === 0 ? (lit ? 5 : 3) : lit ? 3 : 2]; I.px(x, y, c); }
  const B = ['..22222..', '.2344432.', '234555432', '245554432', '245544332', '244443321', '234433321', '.2333221.', '..22111..']; for (const [x, y] of [[-1, -1], [w - 8, -1], [-1, h - 8], [w - 8, h - 8]]) { for (let j = -1; j < 10; j++) for (let i = -1; i < 10; i++) { const q = (B[j] || '')[i]; if (q && q !== '.') I.px(x + i, y + j, GD[+q]); } }
  for (const [x, y] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]]) I.px(x, y, 0); return I;
}
// all of it, as the pack holds it: `dusk` before the sun, `day` after it, the frame, and somebody's eyes shut (laid over `day`)
export function pictures() {
  const day = family(1), O = { dusk: { img: family(0) }, day: { img: day }, frame: { img: frame(), ox: EDGE, oy: EDGE } };
  for (const who of ['straker', 'stevie', 'lily']) { const B = family(1, who), I = new Img(W, HH); for (let k = 0; k < I.d.length; k++) if (B.d[k] !== day.d[k]) I.d[k] = B.d[k]; O['blink_' + who] = { img: I }; }
  return O;
}
if (process.argv[1] && process.argv[1].endsWith('family.mjs')) { const O = pictures(), w = W + EDGE * 2 + 4, S = new Img(w * 2, (HH + EDGE * 2 + 4) * 2); S.clear(C('#04030c')); ['day', 'dusk', 'day', 'dusk'].forEach((n, i) => { const x = 2 + (i & 1) * w, y = 2 + (i >> 1) * (HH + EDGE * 2 + 4); S.blit(O[n].img, x + EDGE, y + EDGE); if (i === 2) for (const q of ['straker', 'stevie', 'lily']) S.blit(O['blink_' + q].img, x + EDGE, y + EDGE); S.blit(O.frame.img, x, y); }); S.save(process.argv[2], +(process.argv[3] || 3)); }
