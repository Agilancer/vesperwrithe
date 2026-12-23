// Velscour himself, the man (docs/VELSCOUR.md): on his throne, off it, at his tantrums, on his knees and gone. One lazy
// atlas of his own, not the town's. His painter is tools/art/velscour_man.mjs.
//
// The meta: who.velscour[clip] = { frames, dur, loop, move } as the folk's (src/folk.js), and with them, a value a frame,
//   mouth  [x, y] of his lips from the picture's origin (between his feet; for `conduct` the middle of the cut), for a
//          balloon or a cry
//   head   [x, y] of the middle of his circlet
//   cup    [x, y] of the goblet's lip, or 0 when he holds none
//   ev     'throw' on the frame the goblet leaves his hand (fling)
// `on` (hop): how far ahead of his seat he ends, already drawn into the frames: move him by it when the clip is over.
// Pieces in the same atlas: cup0 .. cup7 (the goblet tumbling, origin its middle), cup_break, crown (origins on the floor).
// Two pictures alike are kept once.
//
// Preview: node tools/art/packs/velscour_man.mjs out.png [scale]  (the atlas as it is packed)
import { Atlas } from '../px.mjs';
import { VELSCOUR, PIECES, pictureOf } from '../velscour_man.mjs';

export function bakePack() {
  const atlas = new Atlas(1024), seen = new Map(), out = {};
  for (const [cn, cl] of Object.entries(VELSCOUR.clips)) {
    const c = out[cn] = { frames: [], dur: [], loop: !!cl.loop, move: cl.move || 0, mouth: [], head: [], cup: [] }, ev = [];
    cl.frames.forEach((fr, i) => {
      const { img, ox, oy, anchors: a } = pictureOf(fr), key = Array.from(img.d).join(',') + ox + '/' + oy;
      let name = seen.get(key); if (!name) { name = `velscour_${cn}_${i}`; seen.set(key, name); atlas.add(name, img, { ox, oy }); }
      c.frames.push(name); c.dur.push(fr.t); c.mouth.push(a.mouth || 0); c.head.push(a.head || 0); c.cup.push(a.cup || 0); ev.push(fr.ev || 0);
    });
    if (!c.cup.some(Boolean)) delete c.cup; if (!c.mouth.some(Boolean)) { delete c.mouth; delete c.head; } if (ev.some(Boolean)) c.ev = ev; if (cl.on) c.on = cl.on;
  }
  for (const [n, p] of Object.entries(PIECES)) atlas.add(n, p.img, { ox: p.ox, oy: p.oy });
  return [{ name: 'velscour_man', atlas, meta: { who: { velscour: out }, kinds: { velscour: out } } }];
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const [p] = bakePack(), r = p.atlas.build(); r.img.save(process.argv[2] || 'velscour_man.png', +(process.argv[3] || 1)); console.log(r.img.w, r.img.h, Object.keys(r.frames).length);
}
