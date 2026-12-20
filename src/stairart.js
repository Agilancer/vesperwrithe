// How a hand-built room's open stairs are drawn (src/areakit.js composeKit calls `paintStairs` once a 1024 px strip).
// The owner (20 December 2026): "take a deep look at all the stairs in the game, make sure they look right". A flight
// was a pale grey sawtooth on a thin band, in stone tones even in a timber room, its treads 4 px above where his feet
// are set (src/world.js treadDy: a tread's top is row 12 or 4 of its tile, as tools/art/tiles.mjs stairSet paints
// them), on a scaffold pole every five columns that ran down through any flight under it, its landings a plank on an
// iron bracket in the air. Now every flight is built of ONE stuff and carried by something:
// * the stuff: STONE (dressed steps: a lit arris, the step's end a step lighter than its string, a joint on the line
//   of the inner corners, a string 20 px under the footing line), TIMBER (plank treads with a nosing and its shadow, a
//   riser board, a string with grain and bolt heads), IRON (open-riser chequer plates on a riveted flat bar; a flight
//   an iron room lays on solid ground is masonry). Its tones are the tread frame's own where the tileset lays the
//   treads, else the room's masonry, else the area's (`stairLook`).
// * the carrying: a flight of 3 to 9 tiles that stands on a floor has a panelled spandrel; a longer one stands on
//   piers (stone) or braced posts (timber) where the floor is in reach, else it hangs on the wall with its shadow under
//   it; the landings unladder() lays (r.stairLands) are slabs on stepped corbels (stone), boards on a braced post or
//   bedded beam ends (timber), plates on hanger rods (iron).
// * the rail: a balustrade in a marble house, a blackened iron bar on rough stone, banisters in timber, a bar rail in
//   iron; newels at foot and head. Rails, balusters and newels stop at any other flight's string.
// Treads and strings are drawn on the tiles layer, the rest on the back layer (behind him). Pure drawing: the grid,
// the footing and the tread rows are not changed.
import { TILE, T, flightAt } from './rooms.js';
import { finishes } from './finishes.js';
import { ART } from './assets.js';

// fallbacks, all on the master ramps (ENV.stone, ENV.wood, ENV.iron, ENV.bark); a stair's own tones come from its room's art
const STN = ['#b9c4d6', '#8f98b5', '#6a7095', '#353558', '#24223f'];
const WOOD = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];
const IRN = ['#93a3b8', '#5d6c88', '#3a4560', '#232a40', '#141828'];
const BLK = ['#4d3b40', '#362831', '#231a24', '#15101a', '#0a0810'];   // blackened iron, for the rails on rough stone
// the nearest colour of the master palette (assets/art.json), for any tone written in code
let PAL = null;
const snap = (h) => { if (!PAL) { PAL = []; for (const g of Object.values((ART && ART.palette) || {})) for (const rr of Object.values(g)) for (const c of rr) PAL.push([c, ...rgb(c)]); }
  if (!PAL.length) return h; const [R, G, B] = rgb(h); let best = h, bd = Infinity; for (const [c, r2, g2, b2] of PAL) { const d = (R - r2) ** 2 + (G - g2) ** 2 + (B - b2) ** 2; if (d < bd) { bd = d; best = c; } } return best; };
// the stuff a district's stairs are made of, where its tones do not say it (a room's floor can still make it timber)
const AREA = { lab: 'iron', cinder: 'iron', rookeries: 'timber', wharf: 'timber', stacks: 'timber' };
const OWN = new Set(['stacks']);   // areas whose tileset steps are too dark to stand on a string: the stair lays its own
const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const warm = (tn) => { const [R, G, B] = rgb(tn[1]); return R - B > 28 && R >= G; };
const hash = (a, b) => { let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663)) >>> 0; h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0; return h ^ (h >>> 15); };

export const ownTreads = (r) => !!r.ownTreads || OWN.has(r.theme);

// five tones (light to dark) out of a picture's own pixels, by luminance quantile weighted by count: the stuff's ramp
const RAMPS = new WeakMap();
function rampFrom(img, x = 0, y = 0, w, h) {
  if (!img || typeof document === 'undefined') return null; w = w || img.width; h = h || img.height; if (!w || !h) return null;
  let m = RAMPS.get(img); if (!m) RAMPS.set(img, (m = new Map())); const key = x + ',' + y + ',' + w + ',' + h; if (m.has(key)) return m.get(key);
  let out = null;
  try {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(img, x, y, w, h, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data, cnt = new Map();
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) continue; const v = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; cnt.set(v, (cnt.get(v) || 0) + 1); }
    const cols = [...cnt.entries()].map(([v, n]) => ({ v, n, L: 0.3 * (v >> 16) + 0.59 * ((v >> 8) & 255) + 0.11 * (v & 255) })).sort((a, b) => b.L - a.L);
    const tot = cols.reduce((a, q) => a + q.n, 0);
    if (tot > 20 && cols.length >= 3) { const pick = (q) => { let acc = 0; for (const c2 of cols) { acc += c2.n; if (acc >= q * tot) return c2; } return cols[cols.length - 1]; };
      out = [0.03, 0.2, 0.5, 0.8, 0.97].map((q) => '#' + pick(q).v.toString(16).padStart(6, '0')); }
  } catch (e) { out = null; }
  m.set(key, out); return out;
}

// what this room's stairs are made of, and in which tones (light to dark, five). src: { tread: [img, x, y, w, h],
// fill: img } from the kit, the tileset's tread frame and the room's masonry
export function stairLook(r, src) {
  if (r._stairLook) return r._stairLook;
  const sk = r.skin || {}, keys = (sk.floor || '') + ' ' + (sk.plat || '');
  let mat = r.stairMat || AREA[r.theme] || 'stone';
  if (!r.stairMat && /plank|board|deck|joist|loft|bunk|parquet|scaffold|hull|gangway|staging/.test(keys)) mat = 'timber';
  if (!r.stairMat && /grate|flange|chequer|iron_deck/.test(keys)) mat = 'iron';
  const own = r.stairTones && r.stairTones.map(snap), smp = (img) => img && rampFrom(img);
  const mason = smp(src && src.fill) || (own && !warm(own) ? own : STN);
  let tn = src && src.tread && !ownTreads(r) ? rampFrom(...src.tread) : null;   // the tileset lays the treads: one stuff with them
  if (!tn) tn = mat === 'timber' ? (smp(src && src.wood) || (own && warm(own) ? own : WOOD)) : mat === 'iron' ? (own && AREA[r.theme] === 'iron' ? own : IRN) : mason;
  return (r._stairLook = { mat, tn, mason });
}

// every flight of the room: foot tile (i, j), direction d (+1 rises to the right), n tiles
export function flightsOf(r) {
  if (r._flights) return r._flights;
  const W = r.w, H = r.h, out = [];
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const t = r.g[j * W + i]; if (t !== T.UP && t !== T.DOWN) continue;
    const d = t === T.UP ? 1 : -1; if (i - d >= 0 && i - d < W && j + 1 < H && r.g[(j + 1) * W + i - d] === t) continue;
    let n = 0; while (i + d * n >= 0 && i + d * n < W && j - n >= 0 && r.g[(j - n) * W + i + d * n] === t) n++;
    out.push({ i, j, d, n });
  }
  return (r._flights = out);
}

// the top of the tread under column px (world x) of a slope tile at (tx, ty): rows 12 / 4 as the tileset paints them
const treadTop = (px, tx, ty, d) => { const s = Math.floor((px - tx * TILE) / 8); return ty * TILE + (d > 0 ? (s ? 4 : 12) : (s ? 12 : 4)); };
// the 45-degree footing line under world x for a slope tile at (tx, ty)
const ramp = (px, tx, ty, d) => { const lx = px - tx * TILE + 0.5; return ty * TILE + (d > 0 ? TILE - lx : lx); };
// a flight's tile under world column px (or null)
const tileAt = (f, px) => { const lo = Math.min(f.i, f.i + f.d * (f.n - 1)); const c = Math.floor(px / TILE) - lo; if (c < 0 || c >= f.n) return null; const k = f.d > 0 ? c : f.n - 1 - c; return [f.i + f.d * k, f.j - k, k]; };

// t, b: the strip's tiles and back contexts (drawn at x - sx); S(x, y): what the kit counts as solid; own: the stair
// lays its own treads (no tileset `up`/`dn` frames); src: see stairLook
export function paintStairs(t, b, r, sx, sw, S, own, src) {
  const W = r.w, H = r.h, { mat, tn, mason } = stairLook(r, src), fl = flightsOf(r);
  if (!fl.length) return;
  const at = (x, y) => (x < 0 || x >= W || y < 0 || y >= H ? T.SOLID : r.g[y * W + x]);
  const slope = (x, y) => { const g = at(x, y); return g === T.UP || g === T.DOWN; };
  const last = new Map(), F = (c, x, y, w, h, col) => { if (w <= 0 || h <= 0 || x + w < sx || x > sx + sw) return; if (last.get(c) !== col) { c.fillStyle = col; last.set(c, col); } c.fillRect(x - sx, y, w, h); };   // fillStyle parsed only when it changes
  const x0s = sx - 64, x1s = sx + sw + 64;
  const deep = mat === 'stone' ? 20 : mat === 'timber' ? 15 : 10;
  const openAt = (tx, ty) => !S(tx, ty + 1) && !slope(tx, ty + 1);
  // where each flight's body is, column by column (from a tread's top to its soffit): rails and posts stop at another's
  const band = new Map();
  fl.forEach((f, id) => { const xa = Math.min(f.i, f.i + f.d * (f.n - 1)) * TILE, xb = (Math.max(f.i, f.i + f.d * (f.n - 1)) + 1) * TILE; if (xb < x0s - 64 || xa > x1s + 64) return;
    for (let px = xa; px < xb; px++) { const q = tileAt(f, px); if (!q) continue; const [tx, ty] = q, y0 = treadTop(px, tx, ty, f.d) - 1, y1 = openAt(tx, ty) ? Math.round(ramp(px, tx, ty, f.d)) + deep + 1 : (ty + 1) * TILE; let a = band.get(px); if (!a) band.set(px, (a = [])); a.push([y0, y1, id]); } });
  const inOther = (px, y0, y1, id) => { const a = band.get(px); if (!a) return false; for (const [p, q, k] of a) if (k !== id && y1 >= p && y0 <= q) return true; return false; };
  // ---- treads and strings, column by column
  fl.forEach((f, id) => {
    const xa = Math.min(f.i, f.i + f.d * (f.n - 1)) * TILE, xb = (Math.max(f.i, f.i + f.d * (f.n - 1)) + 1) * TILE;
    if (xb < x0s || xa > x1s) return;
    const seed = hash(f.i, f.j), onSolid = !openAt(f.i + f.d * Math.floor(f.n / 2), f.j - Math.floor(f.n / 2));   // a whole flight laid on solid ground (a ramp, a mound)
    for (let k = 0; k < f.n; k++) {
      const tx = f.i + f.d * k, ty = f.j - k, open = openAt(tx, ty);
      for (let lx = 0; lx < TILE; lx++) {
        const px = tx * TILE + lx; if (px < sx - 1 || px > sx + sw) continue;
        const top = treadTop(px, tx, ty, f.d), rp = ramp(px, tx, ty, f.d), sIn = lx % 8, step = f.d > 0 ? sIn === 0 : sIn === 7;   // the riser edge of its step
        const stepNo = k * 2 + (f.d > 0 ? (lx >> 3) : 1 - (lx >> 3)), corner = Math.round(rp + 4);
        const bot = open ? Math.round(rp + deep) : (ty + 1) * TILE;   // an open flight: its string; a flight on solid: down to the masonry
        if (mat === 'iron' && !onSolid) {
          // a chequer plate a step, on a bracket, over the riveted flat bar; the riser is open
          if (own) { F(t, px, top, 1, 2, tn[0]); F(t, px, top + 2, 1, 1, (sIn >> 1) % 2 ? tn[1] : tn[2]); F(t, px, top + 3, 1, 1, tn[4]); if (sIn === 3 || sIn === 4) F(t, px, top + 4, 1, Math.max(0, (open ? corner : bot) - top - 4), sIn === 3 ? tn[2] : tn[3]); }
          if (!open) continue;
          F(t, px, corner, 1, 1, tn[1]); F(t, px, corner + 1, 1, 4, tn[2]); F(t, px, corner + 5, 1, 1, tn[3]); F(t, px, corner + 6, 1, 1, tn[4]);
          if ((px + (seed & 7)) % 12 < 2) F(t, px, corner + 2, 1, 1, tn[0]);   // a rivet, two pixels wide
          continue;
        }
        const st = mat === 'iron' ? mason : tn;   // an iron room's flight laid on solid ground is masonry
        if (own || mat === 'iron') {
          if (mat === 'timber') {
            // the tread's end: a plank with a lit top and its nosing's shadow, the riser board behind it in shade
            F(t, px, top, 1, 1, tn[0]); F(t, px, top + 1, 1, 2, step ? tn[2] : tn[1]); F(t, px, top + 3, 1, 1, tn[4]);
            F(t, px, top + 4, 1, Math.max(0, (open ? corner : bot) - top - 4), tn[3]);
          } else {
            // a dressed step: a lit arris (two rows where it stands on solid), its end a step lighter than the string
            F(t, px, top, 1, 1, step ? st[1] : st[0]); if (!open) F(t, px, top + 1, 1, 1, step ? st[1] : st[0]);
            F(t, px, top + (open ? 1 : 2), 1, Math.max(0, (open ? corner : bot) - top - (open ? 1 : 2)), step ? st[2] : st[1]);
          }
        }
        if (!open) continue;
        // the string under the steps: a joint on the line of the inner corners, the string down to its soffit
        F(t, px, corner, 1, 1, tn[3]);
        if (mat === 'timber') {
          F(t, px, corner + 1, 1, bot - corner - 3, tn[2]); F(t, px, bot - 2, 1, 1, tn[3]); F(t, px, bot - 1, 1, 1, tn[4]);
          const g = (px + (seed >> 3)) % 23; if (g < 9) F(t, px, corner + 4 + ((seed >> 5) & 1) * 2, 1, 1, tn[3]); if (g > 12 && g < 19) F(t, px, bot - 5, 1, 1, tn[3]);   // grain, in runs
          if (stepNo % 3 === 1 && (sIn === 3 || sIn === 4)) { F(t, px, corner + 5, 1, 1, tn[1]); F(t, px, corner + 6, 1, 1, tn[4]); }   // a bolt head, 2 x 2
        } else {
          F(t, px, corner + 1, 1, bot - corner - 3, tn[2]); F(t, px, bot - 2, 1, 1, tn[3]); F(t, px, bot - 1, 1, 1, tn[4]);
          if (stepNo % 2 === (seed & 1) && sIn === (f.d > 0 ? 0 : 7)) F(t, px, corner + 1, 1, bot - corner - 3, tn[3]);   // a joint every second step
        }
      }
    }
  });
  // ---- what carries them: landings, posts, rods, corbels
  const lands = r.stairLands || [];
  const free = (x, y0, y1) => { for (let y = y0; y <= y1; y++) { if (at(x, y) !== T.AIR) return false; if (slope(x - 1, y) || slope(x + 1, y)) return false; } return true; };
  const floorUnder = (x, y) => { for (let yy = y + 1; yy < Math.min(H, y + 16); yy++) { const g = at(x, yy); if (g === T.SOLID) return yy; if (g !== T.AIR) return -1; if (slope(x - 1, yy) || slope(x + 1, yy)) return -1; } return -1; };
  const vault = (x, y) => { for (let yy = y - 1; yy >= Math.max(0, y - 12); yy--) { const g = at(x, yy); if (g === T.SOLID) return yy; if (g !== T.AIR) return -1; if (slope(x - 1, yy) || slope(x + 1, yy)) return -1; } return -1; };
  const post = (PX, top, foot) => {   // a timber post with chamfer stops on its sole plate
    F(b, PX - 1, top, 8, foot - top, tn[4]); F(b, PX, top, 6, foot - top, tn[2]); F(b, PX + 4, top, 2, foot - top, tn[1]); F(b, PX, top, 1, foot - top, tn[3]);
    for (let yy = top + 10; yy < foot - 8; yy += 26) F(b, PX, yy, 6, 1, tn[3]);
    F(b, PX - 2, foot - 4, 10, 4, tn[4]); F(b, PX - 1, foot - 4, 8, 1, tn[1]);
  };
  const brace = (PX, top, s) => { for (let k = 0; k < 14; k++) { const bx = s < 0 ? PX - k - 1 : PX + 6 + k, by = top + 14 - k; F(b, bx, by, 1, 3, tn[4]); F(b, bx, by, 1, 2, tn[2]); } };
  const pier = (cx, topAt, foot) => {   // a stone pier, 12 px wide, its head under the soffit, coursed, on a stepped base
    for (let x = cx - 6; x < cx + 6; x++) { const top = topAt(x); if (top >= foot - 6) continue; const e = x - (cx - 6);
      F(b, x, top, 1, foot - top, e === 0 ? tn[4] : e >= 10 ? tn[1] : tn[2]);
      for (let y = foot - 18; y > top + 3; y -= 14) F(b, x, y, 1, 1, e === 0 ? tn[4] : tn[3]); }
    F(b, cx - 8, foot - 6, 16, 2, tn[4]); F(b, cx - 7, foot - 6, 14, 1, tn[1]); F(b, cx - 9, foot - 4, 18, 4, tn[4]); F(b, cx - 8, foot - 4, 16, 1, tn[1]); F(b, cx - 8, foot - 3, 16, 3, tn[3]);
  };
  for (const [a, c, y] of lands) {
    const X0 = a * TILE, X1 = (c + 1) * TILE, Y = y * TILE; if (X1 < x0s || X0 > x1s) continue;
    const wall = at(a - 1, y) === T.SOLID ? -1 : at(c + 1, y) === T.SOLID ? 1 : 0;
    // the landing itself, in the stair's own stuff
    if (mat === 'timber') { F(t, X0, Y, X1 - X0, 1, tn[0]); F(t, X0, Y + 1, X1 - X0, 2, tn[1]); F(t, X0, Y + 3, X1 - X0, 3, tn[2]); F(t, X0, Y + 6, X1 - X0, 1, tn[4]); for (let x = X0 + 5 + (hash(a, y) % 7); x < X1 - 2; x += 11) F(t, x, Y + 1, 1, 5, tn[3]); }
    else if (mat === 'iron') { F(t, X0, Y, X1 - X0, 2, tn[0]); F(t, X0, Y + 2, X1 - X0, 1, tn[2]); F(t, X0, Y + 3, X1 - X0, 1, tn[4]); for (let x = X0 + 2; x < X1 - 2; x += 4) F(t, x, Y + 2, 2, 1, tn[1]); F(t, X0, Y + 4, X1 - X0, 3, tn[3]); F(t, X0, Y + 7, X1 - X0, 1, tn[4]); }
    else { F(t, X0, Y, X1 - X0, 1, tn[0]); F(t, X0, Y + 1, X1 - X0, 1, tn[1]); F(t, X0, Y + 2, X1 - X0, 6, tn[2]); F(t, X0, Y + 8, X1 - X0, 1, tn[3]); F(t, X0, Y + 9, X1 - X0, 1, tn[4]); for (let x = X0 + 9 + (hash(a, y) % 9); x < X1 - 3; x += 19) F(t, x, Y + 2, 1, 6, tn[3]); }
    // and what it stands on
    const mid = Math.floor((a + c) / 2), fy = floorUnder(mid, y), vy = vault(mid, y);
    if (mat === 'timber' && fy > 0 && free(mid, y + 1, fy - 1)) {
      const PX = mid * TILE + 5, top = Y + 7; post(PX, top, fy * TILE);
      for (const s of [-1, 1]) if ((s < 0 ? PX - 18 : PX + 24) >= X0 && (s < 0 ? PX - 18 : PX + 24) <= X1) brace(PX, top, s);
    } else if (mat === 'iron' && vy >= 0 && free(mid, vy + 1, y - 1)) {
      for (const x of [X0 + 4, X1 - 6]) { F(b, x, (vy + 1) * TILE, 2, Y - (vy + 1) * TILE, tn[3]); F(b, x, (vy + 1) * TILE, 1, Y - (vy + 1) * TILE, tn[1]); F(b, x - 1, Y - 3, 4, 3, tn[4]); }   // hanger rods and their shoes
    } else if (mat === 'stone') {
      // stepped corbels under the slab (16, 12, 8 px courses, each lit on top), at its ends; into the wall where there is one
      for (const cx of wall ? [wall < 0 ? X0 + 1 : X1 - 17] : [X0 + 2, X1 - 18]) for (let s = 0; s < 3; s++) {
        const w = 16 - s * 4, ox = cx + (wall > 0 ? 16 - w : wall < 0 ? 0 : s * 2), yy = Y + 10 + s * 4;
        F(t, ox, yy, w, 4, tn[4]); F(t, ox + 1, yy, w - 2, 3, tn[2]); F(t, ox + 1, yy, w - 2, 1, tn[1]); }
    } else {
      // end-grain beam ends bedded in the back wall, flush under the boards, their shadow down and to the left
      for (const cx of [X0 + 3, X1 - 9]) { F(b, cx - 2, Y + 9, 2, 6, tn[4]); F(b, cx, Y + 13, 6, 2, tn[4]); F(t, cx, Y + 7, 6, 6, tn[4]); F(t, cx + 1, Y + 7, 4, 5, tn[2]); F(t, cx + 1, Y + 7, 4, 1, tn[1]); F(t, cx + 2, Y + 9, 2, 2, tn[3]); }
    }
  }
  // ---- under a flight that stands on a floor: its spandrel, in raking panels (behind him: he passes in front of it),
  // full under a bridge, only where he cannot walk under it beneath a ledge; under a longer one, piers or posts where
  // the floor is in reach and nothing stands there (a piece, a door, a window), else its shadow on the wall
  const avoid = (src && src.avoid) || [];
  const meets = (x0, y0, x1, y1) => avoid.some(([a, b2, c, d]) => x1 > a && x0 < c && y1 > b2 && y0 < d);
  fl.forEach((f, id) => {
    const xa = Math.min(f.i, f.i + f.d * (f.n - 1)) * TILE, xb = (Math.max(f.i, f.i + f.d * (f.n - 1)) + 1) * TILE;
    if (xb < x0s || xa > x1s || f.n < 3) return;
    const soffit = (px) => { const q = tileAt(f, px); return q ? Math.round(ramp(px, q[0], q[1], f.d)) + deep : null; };
    const floorY = (f.j + 1) * TILE, kind = flightAt(r, f.i, f.j);
    let span = mat !== 'iron' && f.n <= 9 && S(f.i, f.j + 1);
    if (span) for (let k = 1; k < f.n && span; k++) { const tx = f.i + f.d * k; for (let y = f.j - k + 1; y <= f.j; y++) if (at(tx, y) !== T.AIR) span = false; if (!S(tx, f.j + 1)) span = false; }
    // its columns: under a bridge all of them; under a ledge only those he cannot stand under (lower than 64 px)
    let cx0 = Infinity, cx1 = -Infinity, ctop = Infinity;
    if (span) for (let px = xa; px < xb; px++) { const top = soffit(px); if (top === null || top >= floorY - 4) continue; if (kind !== 'bridge' && floorY - top >= 64) continue; cx0 = Math.min(cx0, px); cx1 = Math.max(cx1, px); ctop = Math.min(ctop, top); }
    if (span && (cx1 - cx0 < 12 || meets(cx0, ctop, cx1 + 1, floorY))) span = false;
    if (span) {
      // panels two tiles wide between stiles; inset 3 px; top and right insides in shade, bottom and left in light
      const PW = 32, cap = 2;
      for (let px = cx0; px <= cx1; px++) {
        if (px < sx - 1 || px > sx + sw) continue;
        const top = soffit(px); if (top === null || top >= floorY - 4) continue;
        const lx = f.d > 0 ? px - xa : xb - 1 - px, edge = Math.min(cx1 - px, px - cx0);   // lx from the foot
        if (mat === 'timber') {
          F(b, px, top, 1, cap, tn[2]); F(b, px, top + cap, 1, floorY - top - cap, (px % 6 === 0) ? tn[4] : tn[3]);
          F(b, px, floorY - 6, 1, 1, tn[2]); F(b, px, floorY - 5, 1, 5, tn[4]); if (edge === 0) F(b, px, top, 1, floorY - top, tn[4]);
          continue;
        }
        F(b, px, top, 1, cap, tn[1]); F(b, px, top + cap, 1, floorY - top - cap, tn[2]);   // the cap under the string, the face
        const inPanel = lx % PW, stile = inPanel < 3 || inPanel > PW - 4 || edge < 3;
        const pt = top + cap + 3, pb = floorY - 8;   // the panel: inset 3 under the cap, over the plinth
        if (!stile && pb - pt > 6) {
          F(b, px, pt, 1, 1, tn[4]); F(b, px, pt + 1, 1, pb - pt - 1, tn[3]); F(b, px, pb, 1, 1, tn[1]);
          const near = f.d > 0 ? inPanel === 3 : inPanel === PW - 4, far = f.d > 0 ? inPanel === PW - 4 : inPanel === 3;
          if (far) F(b, px, pt, 1, pb - pt, tn[4]); if (near) F(b, px, pt + 1, 1, pb - pt, tn[1]);
        }
        F(b, px, floorY - 5, 1, 1, tn[1]); F(b, px, floorY - 4, 1, 4, tn[3]);   // the plinth
        if (edge === 0) F(b, px, top, 1, floorY - top, tn[4]);
      }
      if (kind === 'bridge') return;
    }
    if (f.n < 10 || mat === 'iron') return;
    // a long flight: carried every five tiles where the floor is in reach and the way down is clear; else its shadow
    let carried = false;
    for (let k = 3; k < f.n - 1; k += 5) {
      const tx = f.i + f.d * k, ty = f.j - k; if (!openAt(tx, ty)) continue;
      const fy = floorUnder(tx, ty); if (fy < 0 || fy - ty > 15) continue;
      const cx = tx * TILE + 8; let clear = !meets(cx - 9, soffit(cx) ?? 0, cx + 9, fy * TILE);
      for (let x = cx - 7; x <= cx + 7 && clear; x++) { const s0 = soffit(x); if (s0 === null) { clear = false; break; } if (inOther(x, s0, fy * TILE, id)) clear = false; }
      if (!clear) continue;
      carried = true;
      if (mat === 'timber') { const PX = cx - 3, top = soffit(cx) - 1; post(PX, top, fy * TILE); brace(PX, top + 2, f.d > 0 ? -1 : 1); }
      else pier(cx, (x) => soffit(x) ?? fy * TILE, fy * TILE);
    }
    if (!carried) for (let px = xa; px < xb; px++) { const s0 = soffit(px); if (s0 === null || inOther(px, s0, s0 + 3, id)) continue; F(b, px, s0, 1, 3, tn[4]); }   // a hanging stair: its shadow on the wall
  });
  // ---- a handrail on the wall side of every open flight, from a newel at its foot to one on its landing, two steps
  // darker than the treads; it ends on a newel where anything stands in its way (another flight, a ledge, the vault,
  // a band of architecture on the wall). A balustrade under a marble house's grand flights, a plain rail on its towers,
  // a blackened iron bar on rough stone, banisters in timber, a bar rail in iron. None on a stair cut in solid ground.
  const fin = finishes[r.theme] || [], marble = mat === 'stone' && fin[0] === 'marble', rough = mat === 'stone' && !marble;
  const RT = rough ? BLK : tn, bands = (src && src.bands) || [];
  const banded = (px, y0, y1) => bands.some(([a, b2, c, d]) => px >= a - 6 && px <= c + 6 && y1 >= b2 - 6 && y0 <= d + 6);
  fl.forEach((f, id) => {
    const xa = Math.min(f.i, f.i + f.d * (f.n - 1)) * TILE, xb = (Math.max(f.i, f.i + f.d * (f.n - 1)) + 1) * TILE;
    if (xb < x0s || xa > x1s || f.n < 3) return;
    if (!openAt(f.i + f.d * Math.floor(f.n / 2), f.j - Math.floor(f.n / 2))) return;   // a stair on solid ground: no rail
    const H0 = 30, grand = marble && S(f.i, f.j + 1) && f.n >= 4;
    const newel = (px, foot) => {   // a post from the tread, landing or floor at `foot` up past the rail, capped
      if (px < sx - 8 || px > sx + sw + 8) return; const w = mat === 'timber' ? 4 : grand ? 5 : 3, top = foot - H0 - 8, X = px - (w >> 1);
      for (let y = top - 3; y < foot; y += 4) if (at(Math.floor(px / TILE), Math.floor(y / TILE)) === T.SOLID) return;
      for (let x = X - 2; x < X + w + 2; x++) if (inOther(x, top - 3, foot - 2, id) || banded(x, top - 3, foot)) return;
      F(b, X - 1, top, w + 2, foot - top, RT[4]); F(b, X, top + 1, w, foot - top - 1, RT[3]); F(b, X + w - 1, top + 1, 1, foot - top - 1, RT[2]);
      if (!rough && mat !== 'iron') { F(b, X - 2, top - 3, w + 4, 3, RT[4]); F(b, X - 1, top - 3, w + 2, 1, RT[2]); F(b, X - 1, top - 2, w + 2, 1, RT[3]); }
      else { F(b, X - 1, top - 2, w + 2, 2, RT[4]); F(b, X, top - 2, w, 1, RT[2]); }
    };
    // walk the rail from the foot up; it stops where anything is in its way
    const from = f.d > 0 ? xa + 4 : xb - 5, to = f.d > 0 ? xb - 4 : xa + 3; let lastOk = null, stopped = false;
    for (let px = from; f.d > 0 ? px < to : px > to; px += f.d) {
      const q = tileAt(f, px); if (!q) { stopped = true; break; }
      const y = Math.round(ramp(px, q[0], q[1], f.d)) - 4 - H0, cx = Math.floor(px / TILE);
      const blocked = at(cx, Math.floor((y - 7) / TILE)) === T.SOLID || [y - 1, y + 3].some((yy) => { const g = at(cx, Math.floor(yy / TILE)); return g === T.SOLID || g === T.PLAT; }) || inOther(px, y - 1, y + 3, id) || banded(px, y - 1, y + 3);
      if (blocked) { stopped = true; break; }
      lastOk = [px, q];
      if (px < sx - 1 || px > sx + sw) continue;
      if (mat === 'timber') { F(b, px, y, 1, 1, tn[2]); F(b, px, y + 1, 1, 1, tn[3]); F(b, px, y + 2, 1, 1, tn[4]); }
      else if (marble) { F(b, px, y - 1, 1, 1, tn[3]); F(b, px, y, 1, 1, tn[2]); F(b, px, y + 1, 1, 1, tn[3]); F(b, px, y + 2, 1, 1, tn[4]); }
      else { F(b, px, y, 1, 1, RT[1]); F(b, px, y + 1, 1, 1, RT[3]); F(b, px, y + 2, 1, 1, RT[4]); }
      // balusters: one a step, down to its tread, never through another flight
      const lx = ((px % TILE) + TILE) % TILE, s8 = lx % 8, top = treadTop(px, q[0], q[1], f.d), h = top - y - 3;
      if (h < 8 || inOther(px, y + 3, top, id)) continue;
      if (mat === 'timber') { if (s8 === 3 || s8 === 4) F(b, px, y + 3, 1, h, s8 === 3 ? tn[3] : tn[4]); }
      else if (grand) {
        if (s8 < 3 || s8 > 5) continue;
        // a vase baluster: a collar under the rail, a neck, a belly in the lower third, a plinth (dark, mid, lit sides)
        const c = s8 === 3 ? tn[4] : s8 === 4 ? tn[3] : tn[2], belly = y + 3 + Math.floor(h * 0.55);
        F(b, px, y + 3, 1, 1, c); if (s8 === 4) F(b, px, y + 4, 1, belly - y - 4, tn[3]);
        F(b, px, belly, 1, 5, c); if (s8 === 4) F(b, px, belly + 5, 1, top - belly - 7, tn[3]);
        F(b, px, top - 2, 1, 2, c);
      } else if (rough) { if (s8 === 3 || s8 === 4) F(b, px, y + 3, 1, h - 1, s8 === 3 ? RT[2] : RT[3]); if (s8 >= 2 && s8 <= 4) F(b, px, top - 1, 1, 1, RT[4]); }   // a 2 px baluster on a 3 x 1 shoe
      else if (s8 === 4) F(b, px, y + 3, 1, h, tn[3]);
    }
    // the newels: at the foot on the floor before the flight, at the head on its landing, or where the rail stops
    const fx = f.i - f.d, footOn = at(fx, f.j) === T.AIR && (at(fx, f.j + 1) === T.SOLID || at(fx, f.j + 1) === T.PLAT);
    if (footOn) newel(f.d > 0 ? xa - 4 : xb + 3, (f.j + 1) * TILE); else if (lastOk !== null || !stopped) newel(from, treadTop(from, f.i, f.j, f.d));
    const hx = f.i + f.d * f.n, hy = f.j - f.n + 1, headOn = at(hx, hy) === T.PLAT || at(hx, hy) === T.SOLID;
    if (!stopped && headOn) newel(f.d > 0 ? xb + 3 : xa - 4, hy * TILE);
    else if (stopped && lastOk) newel(lastOk[0], treadTop(lastOk[0], lastOk[1][0], lastOk[1][1], f.d));
  });
}
