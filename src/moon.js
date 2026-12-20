// The moon over the night (the designed rooms' sky, src/areakit.js, and the Gallowswood's, src/world.js). The disc and its
// bright rim are baked (tools/art/woods_distance.mjs moon()); the halo round them is the night itself under the moon,
// lifted up its own ramp: two rungs in the ring next to the rim, one rung out to the glow's reach. The night is banded, so
// a halo of fixed colours is paler than the dark bands it crosses and darker than the pale ones; lifted, it is a step over
// whichever band it lies on, and its rings stay true circles. The night is one picture tiled from the corner of the view,
// so the halo is made again only when the moon moves a pixel.
import { canvasOf } from './assets.js';
const RING = 9, REACH = 31;   // past the disc's edge: the near ring's outer edge, the glow's (the rim is the first 2 px, baked)
const FILL = 0xff643228;      // the night under its picture in a tall view (#283264, src/areakit.js and src/world.js)
let night = null, last = null;
const luma = (c) => (c & 255) * 0.299 + ((c >> 8) & 255) * 0.587 + ((c >>> 16) & 255) * 0.114;
// the night's pixels, and its ramp: its band colours (each covers a good part of it), darkest first
function read(N) {
  if (night && night.img === N.img) return night;
  const g = canvasOf(N.w, N.h).getContext('2d'); g.drawImage(N.img, 0, 0);
  let d; try { d = new Uint32Array(g.getImageData(0, 0, N.w, N.h).data.buffer); } catch (e) { return (night = { img: N.img, d: null }); }
  const n = new Map(); for (const c of d) n.set(c, (n.get(c) || 0) + 1);
  const ramp = [...n].filter(([, k]) => k > d.length / 400).map(([c]) => c).sort((a, b) => luma(a) - luma(b)), at = new Map(ramp.map((c, i) => [c, i]));
  const up = (c, k) => { const i = at.get(c); return i === undefined ? c : ramp[Math.min(ramp.length - 1, i + k)]; };
  return (night = { img: N.img, w: N.w, h: N.h, d, up });
}
// x, y: the moon's centre in the view
export function drawMoon(ctx, N, M, x, y) {
  const b = M.w >> 1, R = b - 51, r2 = R + REACH, s = r2 * 2 + 2, x0 = x - r2 - 1, y0 = y - r2 - 1, S = N && read(N);
  if (S && S.d) {
    const key = x0 + ',' + y0 + ',' + R;
    if (!last || last.key !== key || last.img !== S.img) {
      const c = canvasOf(s, s), g = c.getContext('2d'), im = g.createImageData(s, s), o = new Uint32Array(im.data.buffer);
      for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) {
        const dd = Math.hypot(i - r2 - 0.5, j - r2 - 0.5); if (dd >= r2) continue;   // the disc and the near ring's inside are covered by the picture
        const vx = x0 + i, vy = y0 + j, c0 = vy >= 0 && vy < S.h ? S.d[vy * S.w + (((vx % S.w) + S.w) % S.w)] : FILL;
        o[j * s + i] = S.up(c0, dd < R + RING ? 2 : 1);
      }
      g.putImageData(im, 0, 0); last = { key, img: S.img, c };
    }
    ctx.drawImage(last.c, x0, y0);
  }
  ctx.drawImage(M.img, x - b, y - (M.h >> 1));
}
