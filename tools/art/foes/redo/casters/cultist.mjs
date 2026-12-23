// The Ember Cultist (the casters of Phobos): the zealot of the old atlas, in his empty hood, with the iron claw on his shoulder. The
// figure and every key of him are in _cultist.mjs; this lays them out as the clips his controller knows
// (src/foes/redo/cultist.js), with the boxes he has always had, and paints his fires: the flame that crawls, the ember, the pyre.
import { ramped } from '../magi/_ramps.mjs';
import { Img } from '../_kit.mjs';
import { bakeClips } from '../rogues/_men.mjs';
import { FIRE, K, clips, fires, paint } from './_cultist.mjs';
// how far behind his feet his body's box begins, key by key; it is 16 wide and as high as he stands, 42 on a knee, a low one lying
const BACK = { idle: [8, 8, 8, 8, 8, 8, 8, 8], walk: [7, 7, 7, 7, 7, 7, 7, 7], cast: [8, 9, 10, 11, 11, 8, 6, 6, 7, 8, 8, 8], lob: [8, 8, 9, 11, 11, 8, 5, 5, 6, 7, 8, 8], breath: [8, 9, 10, 12, 12, 9, 8, 8, 8, 9, 9, 9, 8, 8], mantle: [8, 8, 8, 8, 8, 8, 8, 8, 8, 8], hurt: [10, 12, 11, 9], death: [11, 12, 11, 11, 10, 11, 12, 12, 12, 12], jump: [8, 8, 8], land: [8, 8] };
const low = (n, i) => (n === 'breath' && i > 0 && i < 11) || (n === 'death' && i > 2), body = (n) => BACK[n].map((x, i) => (n === 'death' && i > 5 ? [-x, -12, 24, 12] : low(n, i) ? [-x, -42, 16, 42] : [-x, -52, 16, 52]));
const MORE = { cast: { pt: { 6: [18, -3] } }, lob: { pt: { 6: [28, -55] } }, breath: { live: [6, 7, 8], hit: { 6: [38, -15, 70, 15], 7: [38, -15, 106, 15], 8: [38, -15, 106, 15] }, pt: { 5: [49, -6], 6: [50, -6], 7: [50, -6], 8: [50, -6] } } };
const flameShot = (w, h, lists, coal) => lists.map((list) => { const im = new Img(w, h); fires(im, list); if (coal) { const [x, y] = coal; im.rect(x - 2, y - 1, 4, 2, FIRE[1]); im.rect(x - 1, y - 2, 2, 4, FIRE[1]); im.rect(x - 1, y - 1, 2, 2, FIRE[3]); im.px(x, y - 1, FIRE[4]); } im.outline(FIRE[0]); return { img: im, ox: w >> 1, oy: coal ? coal[1] : h - 2 }; });
export function bakeKind() {
  const T = Object.fromEntries(Object.entries(clips).map(([n, c]) => [n, { ...c, ...MORE[n], body: body(n) }]));
  return ramped({ clips: bakeClips(K, paint, T), shots: {
    // a flame that runs along the floor (its foot on the floor), the thrown coal, and the fire it leaves where it lands
    crawl: flameShot(28, 20, [[[8, 19, 9, 4, -2], [14, 19, 16, 5, -3], [20, 19, 8, 3.5, -1]], [[7, 19, 11, 4, -3], [14, 19, 14, 5, -1], [20, 19, 10, 3.5, -2]], [[8, 19, 8, 4, -1], [13, 19, 17, 5, -4], [20, 19, 7, 3.5, -2]], [[7, 19, 10, 4, -2], [14, 19, 13, 5, -2], [19, 19, 11, 3.5, -3]]]),
    ember: flameShot(14, 18, [[[7, 14, 10, 3, -1]], [[7, 14, 12, 3, 1]], [[7, 14, 9, 3, 2]], [[7, 14, 11, 3, -2]]], [7, 12]),
    pyre: flameShot(30, 26, [[[7, 25, 12, 4.5, 1], [15, 25, 21, 6, -2], [23, 25, 11, 4, 2]], [[7, 25, 15, 4.5, -1], [15, 25, 18, 6, 2], [23, 25, 14, 4, -1]], [[8, 25, 11, 4.5, 2], [15, 25, 21, 6, 1], [22, 25, 10, 4, -2]], [[7, 25, 14, 4.5, -2], [15, 25, 19, 6, -1], [23, 25, 13, 4, 1]]]),
  } });
}
