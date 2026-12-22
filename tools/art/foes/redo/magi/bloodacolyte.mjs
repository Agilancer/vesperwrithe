// The Blood Acolyte (the magi of Phobos): the neat cold cultist of the old atlas, in his crimson hood and robe, the blue-grey
// mantle clasped by its rosette. The figure and every key of him are in _acolyte.mjs; this lays them out as the clips his
// controller knows (src/foes/redo/bloodacolyte.js), and paints his blood: the drop he flings, and the ring of drops that
// hangs about him (two frames while it will turn two blows, two for when it will turn one).
import { ramped } from './_ramps.mjs';
import { Img, INK, R } from '../_kit.mjs';
import { bakeClips, stamp, mk, key } from '../rogues/_men.mjs';
import { BLOOD, K, clips, paint } from './_acolyte.mjs';
// a drop on the wing, to the right: a round head, a drawn-out tail
const drops = () => [0, 1].map((i) => { const im = new Img(17, 9), n = i ? 8 : 10; im.poly([[12, 2], [12 - n, 4 + (i ? 1 : 0)], [12, 7]], BLOOD[2]); for (let y = 1; y < 8; y++) for (let x = 8; x < 16; x++) { const d = Math.hypot(x + 0.5 - 12.2, y + 0.5 - 4.5); if (d < 3) im.px(x, y, d < 1.5 && x > 11 && y < 5 ? BLOOD[4] : y > 5 ? BLOOD[2] : BLOOD[3]); } im.rect(12, 3, 2, 1, BLOOD[5]); im.outline(INK); return { img: im, ox: 11, oy: 4 }; });
// the ring: drops hung on a tall oval about him, big and small, no two of a height, none before his face; whole while it will
// turn two blows, every other drop struck out of it when it will turn one. The second frame of each hangs a px lower
const DP = key({ 12345: [BLOOD, 0] }), BIG = mk(`
    ..3..
    ..4..
    .343.
    .443.
    45433
    44332
    33322
    .222.`, DP, [2, 5]), SMALL = mk(`
    .3.
    .4.
    453
    433
    332
    .2.`, DP, [1, 4]);
const HUNG = [[-20, 1], [14, 0], [46, 1], [103, 1], [134, 0], [163, 1], [197, 0], [226, 1], [257, 0], [289, 1], [316, 0]];
const ward = (v, half) => { const im = new Img(62, 82); HUNG.forEach(([a, n], i) => { if (half && i % 2) return; const r = (a * Math.PI) / 180; stamp(im, n ? BIG : SMALL, [R(31 + Math.sin(r) * 25), R(40 - Math.cos(r) * 33) + ((v + i) & 1)]); }); im.outline(INK); return { img: im, ox: 31, oy: 72 }; };
export function bakeKind() { return ramped({ clips: bakeClips(K, paint, clips), shots: { drop: drops(), ward: [ward(0, 0), ward(1, 0), ward(0, 1), ward(1, 1)] } }); }
