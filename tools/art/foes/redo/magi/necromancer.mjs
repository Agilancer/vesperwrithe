// The Necromancer (the magi of Phobos): the old wizard of the old atlas, in his cap of horned bone and his green robe. The figure
// and every key of him are in _necromancer.mjs; this lays them out as the clips his controller knows
// (src/foes/redo/necromancer.js), with the boxes he has always had, and paints what he sends: the wisp, the jar, the hands.
import { ramped } from './_ramps.mjs';
import { Img, INK, PAL, R } from '../_kit.mjs';
import { bakeClips, stamp, mk, key, quarter } from '../rogues/_men.mjs';
import { BONE, SOUL, K, LITJAR, clips, paint } from './_necromancer.mjs';
const EARTH = PAL.ENV.earth;
// how far behind his feet his body's box begins, key by key; it is 16 wide and as high as he stands, 44 on his knees, a low one lying
const BACK = { idle: [8, 8, 8, 8, 8, 8, 8, 8], walk: [7, 7, 7, 7, 7, 7, 7, 7], cast: [8, 8, 9, 10, 10, 8, 5, 5, 6, 7, 8, 8], summon: [8, 8, 8, 7, 7, 7, 8, 8, 8, 8, 8, 8], toss: [8, 8, 9, 10, 10, 8, 5, 5, 6, 7, 8, 8, 8], shroud: [8, 8, 8, 8, 9, 10, 11, 10, 8], hurt: [10, 12, 11, 9], death: [11, 10, 9, 8, 7, 8, 12, 12, 12, 12], jump: [8, 8, 8], land: [8, 8] };
const body = (n) => BACK[n].map((x, i) => (n === 'death' && i > 5 ? [-x, -12, 24, 12] : n === 'death' && i > 2 ? [-x, -44, 16, 44] : [-x, -56, 16, 56]));
const PT = { cast: { 6: [23, -46] }, summon: { 6: [32, -2] }, toss: { 6: [23, -52] } };
// the wisp on the wing, to the right: a round head with two hollows in it, two tails that cross and part
const wisps = () => [0, 1, 2, 3].map((i) => { const im = new Img(30, 18), hx = 21, hy = 8.5, wave = [0, 1.6, 0, -1.6][i], n = [19, 18, 17, 16][i];
  for (const [w, c, m] of [[3.4, 2, 1], [1.8, 3, 0.8]]) for (let x = 0; x < n * m; x++) { const v = x / (n * m), y = hy + Math.sin(v * 4.6 + i * 1.57) * 2.2 * v + wave * 0.3, h = w * Math.pow(1 - v, 0.8) + 0.4; im.rect(R(hx - x), R(y - h), 1, Math.max(1, R(y + h) - R(y - h)), SOUL[c]); }
  for (const [r, dx, c] of [[5.6, 0, 2], [4.7, 0.5, 3], [3.4, 1.2, 4], [1.6, 2, 5]]) for (let y = 0; y < 18; y++) for (let x = 0; x < 30; x++) if (Math.hypot(x + 0.5 - hx - dx, (y + 0.5 - hy) * 1.06) < r) im.px(x, y, SOUL[c]);
  im.rect(21, 7, 2, 2, SOUL[1]); im.rect(24, 7, 1, 2, SOUL[1]); im.outline(SOUL[0]); return { img: im, ox: 21, oy: 9 }; });
// the jar turning in the air, alight
const jars = () => [0, 1, 2, 3].map((q) => { const g = q ? quarter(LITJAR, q) : LITJAR, im = new Img(g.img.w + 2, g.img.h + 2); im.blit(g.img, 1, 1); im.outline(INK); return { img: im, ox: im.w >> 1, oy: im.h >> 1 }; });
// the earth where it breaks: a heap thrown up, and three dead hands that come out of it, hold, and go down
const HD = key({ 2345: [BONE, 0], abc: [EARTH, 2] }), HANDS = [mk(`
    .4..5...
    .5..5.4.
    .44.4.5.
    4.45444.
    54.4554.
    .44543..
    ..3443..
    ...33...`, HD, [4, 7]), mk(`
    ..5..4..
    4.5.45..
    5.4.4..4
    45454.45
    .445454.
    ..3454..
    ..3443..
    ...33...`, HD, [4, 7])];
const EDGE = [2, 3, 4, 4, 5, 6, 5, 5, 6, 7, 7, 6, 5, 6, 6, 7, 6, 5, 5, 6, 5, 4, 4, 3, 4, 3, 2, 2];
const graves = () => [0, 0.5, 1, 1, 1, 0.5, 0].map((k, i) => { const im = new Img(44, 36), by = 32;
  const arm = (x, h, ln, n) => { if (h < 3) return; const wx = x + ln, wy = by - h; for (let r = 0; r <= h; r++) { const u = R(x + (ln * r) / h); im.px(u - 1, by - r, BONE[4]); im.px(u, by - r, SOUL[0]); im.px(u + 1, by - r, BONE[2]); } stamp(im, HANDS[n], [R(wx), R(wy)]); };
  arm(11, 16 * k, i & 1 ? -1 : -2, 0); arm(32, 14 * k, i & 1 ? 2 : 1, 1); arm(22, 23 * k + (k === 0.5 ? 4 : 0), i & 1 ? 1 : 0, 1);
  EDGE.forEach((h, x) => { const X = 8 + x; im.rect(X, by - h, 1, h, EARTH[2]); im.px(X, by - h, EARTH[4]); im.px(X, by - h + 1, EARTH[3]); });
  for (const [x, y, w] of [[13, 3, 4], [20, 4, 3], [27, 3, 4], [17, 2, 3]]) im.rect(x, by - y, w, 1, EARTH[1]);
  for (const [x, y] of [[8, 2], [33, 2], [18, 4], [25, 5]]) { im.rect(x, by - y, 3, 2, EARTH[3]); im.rect(x, by - y, 2, 1, EARTH[5]); }
  if (k) for (const [x, y] of [[16, 2], [22, 3], [29, 2]]) { im.rect(x, by - y, 4, 1, SOUL[3]); im.rect(x + 1, by - y, 2, 1, SOUL[4]); }
  if (k === 1) for (const [x, y] of [[15, 18], [28, 22], [27, 13]]) { const u = x, v = by - y - (i - 2) * 3; im.rect(u, v, 2, 2, SOUL[4]); im.px(u, v - 1, SOUL[3]); im.px(u, v + 2, SOUL[2]); }
  im.outline(INK); return { img: im, ox: 22, oy: by }; });
export function bakeKind() { const T = Object.fromEntries(Object.entries(clips).map(([n, c]) => [n, { ...c, pt: PT[n], body: body(n) }])); return ramped({ clips: bakeClips(K, paint, T), shots: { wisp: wisps(), jar: jars(), grave: graves() } }); }
