// The Blinker (the magi of Phobos): the sly little duellist-mage of the old atlas, in his plumed violet cap, puffed sleeve,
// chequered coat and short pink cape, the dagger held low and forward. The figure and every key of him are in _dandy.mjs;
// this lays them out as the clips his controller knows (src/foes/redo/blinker.js), with the boxes and the muzzles his fight
// was measured with, and paints what he leaves behind: the pale echo of him, and the stars it goes with.
import { ramped } from './_ramps.mjs';
import { clip, Img, R, INK, PAL } from '../_kit.mjs';
import { bakeClips } from '../rogues/_men.mjs';
import { K, FOLD, blink, clips, paint, starAt } from './_dandy.mjs';
const ECHO = PAL.FOES_GARRISON.starfire;
// the boxes of his one blow, and where its point is: the fight's, whatever the figure does
const HIT = { 4: [11, -37, 28, 14], 5: [17, -33, 29, 12] }, PT = { 4: [30, -31], 5: [37, -27] };
// a key brought onto three pale tones by its lightness, the outline kept
function pale(d) { const im = d.F.img; for (let i = 0; i < im.d.length; i++) { const c = im.d[i]; if (!c || c === INK) continue; const l = ((c & 255) * 3 + ((c >> 8) & 255) * 6 + ((c >> 16) & 255)) / 10; im.d[i] = ECHO[l < 62 ? 1 : l < 150 ? 2 : 3]; } return d; }
// the echo goes in a scatter of whole stars, flying apart and smaller each time
const pop = (v) => { const im = new Img(40, 40); if (v < 2) starAt(im, [20, 20], 6 - v * 3); for (let i = 0; i < 4; i++) { const a = (i / 4) * 6.283 + 0.6, r = 7 + v * 5 + (i & 1) * 2; starAt(im, [20 + Math.cos(a) * r, 20 + Math.sin(a) * r], v < 2 ? 3 : 2); } im.outline(INK); return { img: im, ox: 20, oy: 20 }; };
export function bakeKind() {
  const C = bakeClips(K, paint, clips); C.attack.hit = HIT; C.attack.pt = PT;
  C.out = clip(K, 'out', 6, [3, 3, 3, 3, 3, 3], (st, f) => blink(st, f, FOLD, f.j, false));
  C.in = clip(K, 'in', 6, [3, 3, 3, 3, 3, 4], (st, f) => blink(st, f, FOLD, 5 - f.j, true));   // the cap comes last
  C.decoy = clip(K, 'decoy', 1, 8, (st, f) => pale(paint(st, f, clips.idle.keys[0].p)));
  return ramped({ clips: C, shots: { pop: [0, 1, 2].map(pop) } });
}
