// The Burnt Chandler, lord of the Cinder Quarter (src/bosses/cinder.js, src/phobos.js). The figure is _chandler.mjs, his
// motions _chandler_clips.mjs, the fire, the burning tallow and what comes off him _chandler_kit.mjs; the vats, the racks,
// the shelves and the hall are the room's own (tools/art/phobos/).
//   anims   idle walk walk2 fling smash stalk snuff cast flare spill reel dark melt death: the burnt man and his ladle. With each
//           frame: `more`, the names of the pieces drawn with it (a pose is cut up so that a long ladle does not fill the
//           atlas with nothing), and anchors: `bowl` and `lip` of the ladle, `skull` (the middle of the crown), `wick` (the
//           great candle's) and `c0` to `c4` (the stubs' on his hump)
//   layers  wax_<anim>: the tallow on him, frame for frame, cut up the same way, drawn OVER the body until it slides off
//   pieces  see _chandler_kit.mjs
import { Pack } from './_phobos.mjs';
import { paintClips, pieces, Tight } from './_figure.mjs';
import { OX, OY } from './_chandler.mjs';
import { CLIPS } from './_chandler_clips.mjs';
import { kit } from './_chandler_kit.mjs';

const KEYS = ['bowl', 'lip', 'skull', 'wick', 'c0', 'c1', 'c2', 'c3', 'c4'];
export async function pack() {
  const pk = new Pack('cinder'), T = new Tight(), done = new Map(), K = pk.kinds.cinder; pk.atlas = T; let n = 0;
  const cut = (img, name, most) => { if (done.has(img)) return done.get(img); const P = pieces(img, most).map((b, i) => { const key = name + (i ? '_' + i : ''); T.add(key, img.crop(b.x, b.y, b.w, b.h), { ox: OX - b.x, oy: OY - b.y }); n++; return key; }); done.set(img, P); return P; };
  const R = await paintClips(new URL('./_chandler.mjs', import.meta.url).href, CLIPS);
  for (const [name, c] of Object.entries(CLIPS)) {
    const lay = (which, pre, most) => { const m = { frames: [], more: [], dur: [...c.d], loop: !!c.loop }; R[name].forEach((r, i) => { const P = cut(r.layers[which], pre + name + '_' + i, most); m.frames.push(P[0] || null); m.more.push(P.slice(1)); }); return m; };
    const m = lay('body', '', 7); for (const k of KEYS) m[k] = R[name].map((r) => r.at[k] || null); K[name] = m; pk.row(name).items.push(...R[name].map((r, i) => ({ img: r.layers[c.bare ? 'body' : 'full'], ox: OX, oy: OY, name: i + ':' + c.d[i] })));
    if (!c.bare) K['wax_' + name] = lay('wax', 'wax_', 4);
  }
  // his stride once the tallow is off him: the same steps, sooner
  K.walk2 = { ...K.walk, dur: K.walk.dur.map(() => 5) };
  kit(pk); void n; return pk;
}
export const bake = async () => (await pack()).bake();
