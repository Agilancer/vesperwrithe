// The Fire Adept (the magi of Phobos): the tall still fire-priest of the old atlas, in his pointed copper hood rimmed with
// gold, dark cape, red robe and stole, a fire kept in his palm. The figure and every key of him are in _firepriest.mjs; this
// lays them out as the clips his controller knows (src/foes/redo/emberadept.js), with the boxes and the muzzles his fight was
// measured with, and paints his missiles: the ball, the pot rolling, and the wall of flame it leaves.
import { ramped } from './_ramps.mjs';
import { Img, R, PAL } from '../_kit.mjs';
import { bakeClips } from '../rogues/_men.mjs';
import { FIRE, K, LIT, clips, orbAt, paint } from './_firepriest.mjs';
const BLK = PAL.FOES_GARRISON.black, WAX = PAL.ENV.blood;
// where he can be struck, a key at a time: [left, height, width]; and where the ball and the pot leave him: the fight's own
const tall = (l) => l.map((x) => [x, -54, 16, 54]), low = (l) => l.map((x) => [x, -44, 16, 44]);
const BODY = { walk: tall(Array(8).fill(-7)), cast: tall([-8, -9, -10, -11, -11, -8, -5, -5, -6, -7, -8, -8]), toss: [...tall([-8, -8, -8, -9, -9, -10]), ...low([-8, -5, -5, -6]), ...tall([-7, -8, -8])], ring: tall([-9, -10, -8, -8, -8, -8, -8, -8, -8, -8]), hurt: tall([-10, -12, -11, -9]), death: [...tall([-11, -12, -15]), ...low([-18, -20, -20]), ...Array.from({ length: 4 }, () => [-12, -12, 24, 12])] };
const PT = { cast: { 6: [28, -36] }, toss: { 7: [22, -4] } };
function tongues(L, list) {
  const shape = ([x, y, h, w, wob = 0], k) => [[x - w * k, y], [x - w * 0.85 * k, y - h * 0.3 * k], [x - w * 0.3 * k + wob * 0.5, y - h * 0.65 * k], [x + wob, y - h * k], [x + w * 0.45 * k + wob * 0.5, y - h * 0.58 * k], [x + w * 0.9 * k, y - h * 0.26 * k], [x + w * k, y]];
  [[1, 1, 0], [0.7, 2, 0], [0.42, 3, 2.5]].forEach(([k, c, m]) => { for (const t of list) if (t[3] >= m) L.poly(shape(t, k), FIRE[c]); }); for (const t of list) if (t[3] >= 4) L.rect(R(t[0] - 1), R(t[1] - t[2] * 0.22), 2, 2, FIRE[4]);
}
// the ball flies to the right: the orb he let go of, drawn out behind into one torn tail
const balls = () => [0, 1, 2, 3].map((i) => { const im = new Img(30, 18), w = [0, 1, 0, -1][i]; im.poly([[19, 3], [11, 4 + w], [2 + (i & 1) * 2, 7 + w], [9, 8 + w], [4 + ((i + 1) & 1) * 2, 11 + w], [11, 14], [19, 15]], FIRE[1]); im.poly([[19, 5], [12, 6 + w], [7, 9 + w], [12, 12], [19, 13]], FIRE[2]); orbAt(im, [20, 9], 5.4, 0, false); im.outline(FIRE[0]); return { img: im, ox: 20, oy: 9 }; });
const pots = () => [0, 1, 2, 3].map((i) => { const im = new Img(12, 14); im.blit(LIT.img, 3, 3); const fx = [5, 9, 5, 2][i], fy = [4, 8, 12, 8][i]; if (i) { im.rect(3, 3, 6, 4, 0); im.rect(4, 6, 4, 1, BLK[2]); im.rect(fx, fy, 2, 2, WAX[3]); im.rect(fx, fy - 2, 2, 2, FIRE[4]); im.px(fx, fy - 3, FIRE[3]); } im.outline(BLK[0]); return { img: im, ox: 6, oy: 11 }; });
const walls = () => [0, 1, 2, 3].map((i) => { const im = new Img(44, 76), by = 74, w = (n) => [0, 3, -2, 2, -3][(n + i) % 5]; tongues(im, [[6, by, 26 + w(1) * 2, 5, w(2)], [13, by, 48 + w(2) * 2, 6.5, w(3)], [21, by, 68 + w(3), 7, w(4)], [30, by, 52 + w(4) * 2, 6.5, w(0)], [38, by, 30 + w(0) * 2, 5, w(1)], [22, by, 30, 9, w(2)]]); im.outline(FIRE[0]); return { img: im, ox: 22, oy: by }; });
export function bakeKind() {
  const C = bakeClips(K, paint, clips);
  for (const [n, b] of Object.entries(BODY)) C[n].body = b; for (const [n, q] of Object.entries(PT)) C[n].pt = q;
  return ramped({ clips: C, shots: { ball: balls(), pot: pots(), wall: walls() } });
}
