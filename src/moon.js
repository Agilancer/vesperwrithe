// The moon over the night (the designed rooms' sky, src/areakit.js, and the Gallowswood's, src/world.js). The disc and its
// bright rim are baked (tools/art/woods_distance.mjs moon()); the halo round them is the night itself under the moon,
// lifted up its own ramp: two rungs in the ring next to the rim, one rung out to the glow's reach. The night is banded, so
// a halo of fixed colours is paler than the dark bands it crosses and darker than the pale ones; lifted, it is a step over
// whichever band it lies on, and its rings stay true circles.
// Cost: the night is lifted once (two copies, +1 and +2 rungs), each moon size cuts two hard-edged discs once, and a
// frame only lays the lifted copies through the discs in one reused scratch canvas (drawImage and `destination-in`).
import { canvasOf } from './assets.js';
const CORNER = [[0, 0]], RING = 9, REACH = 31;   // past the disc's edge: the near ring's outer edge, the glow's (the rim is the first 2 px, baked)
const FILL = 0xff643228;      // the night under its picture in a tall view (#283264, src/areakit.js and src/world.js)
const BELOW = 160;            // rows of that fill kept under the lifted night
// over the night's palest band two paler rungs of the master ramps (stone[5], cloud[5]), so a halo low in the sky lifts too
const PALE = [0xff95706a, 0xffae938a];
let lifted = null, scratch = null;
const discs = new Map();
const luma = (c) => (c & 255) * 0.299 + ((c >> 8) & 255) * 0.587 + ((c >>> 16) & 255) * 0.114;
// the night lifted one and two rungs: its band colours (each covers a good part of it) are its ramp, darkest first
function lift(N) {
  if (lifted && lifted.img === N.img) return lifted;
  if (lifted && lifted.L) for (const c of lifted.L) if (c) c.width = c.height = 0;   // the last night's go at once (2 MB each: docs/MEMORY.md)
  const w = N.w, h = N.h, g = canvasOf(w, h).getContext('2d'); g.drawImage(N.img, 0, 0);
  let d; try { d = new Uint32Array(g.getImageData(0, 0, w, h).data.buffer); } catch (e) { return (lifted = { img: N.img, ok: false }); } finally { g.canvas.width = g.canvas.height = 0; }
  const n = new Map(); for (const c of d) n.set(c, (n.get(c) || 0) + 1);
  const ramp = [...n].filter(([, k]) => k > d.length / 400).map(([c]) => c).sort((a, b) => luma(a) - luma(b));
  for (const c of PALE) if (luma(c) > luma(ramp[ramp.length - 1])) ramp.push(c);
  const at = new Map(ramp.map((c, i) => [c, i])), up = (c, k) => { const i = at.get(c); return i === undefined ? c : ramp[Math.min(ramp.length - 1, i + k)]; };
  const copy = (k) => { const c = canvasOf(w, h + BELOW), x = c.getContext('2d'), im = x.createImageData(w, h + BELOW), o = new Uint32Array(im.data.buffer);
    for (let i = 0; i < w * h; i++) o[i] = up(d[i], k); o.fill(up(FILL, k), w * h); x.putImageData(im, 0, 0); return c; };
  return (lifted = { img: N.img, ok: true, w, h: h + BELOW, L: [null, copy(1), copy(2)] });
}
// a hard-edged disc of radius r centred in an s x s canvas (pixel centres inside r)
function disc(s, r) {
  const k = s + ':' + r; let c = discs.get(k); if (c) return c;
  c = canvasOf(s, s); const x = c.getContext('2d'), im = x.createImageData(s, s), o = new Uint32Array(im.data.buffer), m = s / 2;
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) if (Math.hypot(i + 0.5 - m, j + 0.5 - m) < r) o[j * s + i] = 0xffffffff;
  x.putImageData(im, 0, 0); discs.set(k, c); return c;
}
// A strip's roofline: the row all but an eighth of its width stays under (a spire or a cross may stand over it), read
// once from its alpha. The moon is kept over it, or not hung.
const roofs = new WeakMap();
export function roofline(im) {
  let t = roofs.get(im); if (t !== undefined) return t;
  const w = im.width, h = im.height, g = canvasOf(w, h).getContext('2d'); g.drawImage(im, 0, 0);
  let d; try { d = g.getImageData(0, 0, w, h).data; } catch (e) { roofs.set(im, 0); return 0; }
  const top = []; for (let x = 0; x < w; x++) { let y = 0; while (y < h && !d[(y * w + x) * 4 + 3]) y++; top.push(y); }
  top.sort((a, b) => a - b); t = top[w >> 3]; roofs.set(im, t); return t;
}
// Whether the moon M with its centre at y shows over a roof at `roof` (a row of the view): where half its disc or more
// would stand behind the roofs, neither the disc nor its halo is hung (a halo with no moon in it reads as a ghost planet).
export const moonShows = (M, y, roof) => { const R = (M.w >> 1) - 51; return roof - (y - R) >= R; };
// x, y: the moon's centre in the view; over: where the night N is laid, if not from the view's corner (a tall arena's sky lays
// it more than once: [[x, y], ...], in the order they were laid)
export function drawMoon(ctx, N, M, x, y, over = CORNER) {
  const b = M.w >> 1, R = b - 51, r2 = R + REACH, s = r2 * 2 + 2, x0 = x - r2 - 1, y0 = y - r2 - 1;
  if (y0 + s <= 0 || x0 + s <= 0 || x0 >= ctx.canvas.width) return;   // nothing of it in the view
  const S = N && lift(N);
  if (S && S.ok) {
    if (!scratch || scratch.width < s) scratch = canvasOf(s, s);
    const g = scratch.getContext('2d');
    for (const [k, r] of [[1, r2], [2, R + RING]]) {
      g.globalCompositeOperation = 'copy'; g.clearRect(0, 0, s, s); g.globalCompositeOperation = 'source-over';
      // the night is tiled from the corner of the view: lay its lifted copy the same way under the moon
      for (const [ox, oy] of over) for (let tx = Math.floor((x0 - ox) / S.w) * S.w + ox; tx < x0 + s; tx += S.w) g.drawImage(S.L[k], tx - x0, oy - y0);
      g.globalCompositeOperation = 'destination-in'; g.drawImage(disc(s, r), 0, 0); g.globalCompositeOperation = 'source-over';
      ctx.drawImage(scratch, 0, 0, s, s, x0, y0, s, s);
    }
  }
  ctx.drawImage(M.img, x - b, y - (M.h >> 1));
}
