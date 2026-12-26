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
const SHADOW = '#0a0814';   // ENV.deep[0]: a flight's shadow on the wall, darker than any wall
// the nearest colour of the master palette (assets/art.json), for any tone written in code
let PAL = null;
const snap = (h) => { if (!PAL) { PAL = []; for (const g of Object.values((ART && ART.palette) || {})) for (const rr of Object.values(g)) for (const c of rr) PAL.push([c, ...rgb(c)]); }
  if (!PAL.length) return h; const [R, G, B] = rgb(h); let best = h, bd = Infinity; for (const [c, r2, g2, b2] of PAL) { const d = (R - r2) ** 2 + (G - g2) ** 2 + (B - b2) ** 2; if (d < bd) { bd = d; best = c; } } return best; };
// the stuff a district's stairs are made of, where its tones do not say it (a room's floor can still make it timber)
const AREA = { lab: 'iron', cinder: 'iron', rookeries: 'timber', gardens: 'iron', sunken: 'iron', mines: 'timber', carnival: 'timber', wharf: 'timber', stacks: 'timber' };
const OWN = new Set(['stacks']);   // areas whose tileset steps are too dark to stand on a string: the stair lays its own
const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const warm = (tn) => { const [R, G, B] = rgb(tn[1]); return R - B > 28 && R >= G; };
const lum = (h) => { const [R, G, B] = rgb(h); return 0.3 * R + 0.59 * G + 0.11 * B; };
// a tone moved to a luminance, keeping its hue, then put back on the master palette
const toL = (h, L) => { const [R, G, B] = rgb(h), l = Math.max(1, lum(h)), k = L / l, c = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return snap('#' + [c(R), c(G), c(B)].map((v) => v.toString(16).padStart(2, '0')).join('')); };
const hash = (a, b) => { let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663)) >>> 0; h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0; return h ^ (h >>> 15); };

export const ownTreads = (r) => !!r.ownTreads || OWN.has(r.theme);

// five tones (light to dark) out of a picture's own pixels, by luminance quantile weighted by count: the stuff's ramp
const RAMPS = new WeakMap();
function rampFrom(img, x = 0, y = 0, w, h, wood = false) {
  if (!img || typeof document === 'undefined') return null; w = w || img.width; h = h || img.height; if (!w || !h) return null;
  let m = RAMPS.get(img); if (!m) RAMPS.set(img, (m = new Map())); const key = x + ',' + y + ',' + w + ',' + h + (wood ? 'w' : ''); if (m.has(key)) return m.get(key);
  let out = null;
  try {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.drawImage(img, x, y, w, h, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data, cnt = new Map();
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) continue; if (wood && d[i + 2] - d[i] > 20 && d[i + 2] - d[i + 1] > 12) continue;   // timber: not the water or the night between the boards
      const v = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; cnt.set(v, (cnt.get(v) || 0) + 1); }
    const cols = [...cnt.entries()].map(([v, n]) => ({ v, n, L: 0.3 * (v >> 16) + 0.59 * ((v >> 8) & 255) + 0.11 * (v & 255) })).sort((a, b) => b.L - a.L);
    const tot = cols.reduce((a, q) => a + q.n, 0);
    if (tot > 20 && cols.length >= 3) { const pick = (q) => { let acc = 0; for (const c2 of cols) { acc += c2.n; if (acc >= q * tot) return c2; } return cols[cols.length - 1]; };
      out = [0.03, 0.2, 0.5, 0.8, 0.97].map((q) => '#' + pick(q).v.toString(16).padStart(6, '0')); }
  } catch (e) { out = null; }
  m.set(key, out); return out;
}

// a run of tones written in code, brought onto ONE master ramp as a whole (the ramp whose colours, in order, lie nearest)
let RAMPS5 = null;
export function snapRamp(tn) {
  if (!tn) return tn;
  if (!RAMPS5) { RAMPS5 = []; for (const g of Object.values((ART && ART.palette) || {})) for (const rr of Object.values(g)) if (rr.length >= 5) RAMPS5.push(rr.map((c) => [c, ...rgb(c)]).reverse()); }   // light to dark
  if (!RAMPS5.length) return tn.map(snap);
  const want = tn.map(rgb), K = want.length; let best = null, bc = Infinity;
  for (const R of RAMPS5) {   // strictly increasing steps of the ramp for the wanted tones, least squared distance
    const n = R.length; if (n < K) continue;
    const D = want.map(([a2, b2, c2]) => R.map(([, x, y, z]) => (a2 - x) ** 2 + (b2 - y) ** 2 + (c2 - z) ** 2));
    let prev = D[0].slice(); const back = [];
    for (let k = 1; k < K; k++) {
      const cur = Array(n).fill(Infinity), arg = Array(n).fill(-1); let m = Infinity, mi = -1;
      for (let j = 0; j < n; j++) { if (j > 0 && prev[j - 1] < m) { m = prev[j - 1]; mi = j - 1; } if (mi >= 0) { cur[j] = m + D[k][j]; arg[j] = mi; } }
      back.push(arg); prev = cur;
    }
    let j = 0; for (let q = 1; q < n; q++) if (prev[q] < prev[j]) j = q;
    if (!(prev[j] < bc)) continue; bc = prev[j];
    const pick = [j]; for (let k = K - 2; k >= 0; k--) { j = back[k][j]; pick.unshift(j); }
    best = pick.map((q) => R[q][0]);
  }
  return best || tn.map(snap);
}

// what this room's stairs are made of, and in which tones (light to dark, five). src: { tread: [img, x, y, w, h],
// fill: img, wood: img } from the kit: the tileset's tread frame, the room's masonry and its timber. A look is kept only
// once the art it wants has loaded (the first compose can run while the room's pieces are still on their way).
export function stairLook(r, src) {
  if (r._stairLook) return r._stairLook;
  const sk = r.skin || {}, keys = (sk.floor || '') + ' ' + (sk.plat || '');
  let mat = r.stairMat || AREA[r.theme] || 'stone';
  if (!r.stairMat && /plank|board|deck|joist|loft|bunk|parquet|scaffold|hull|gangway|staging/.test(keys)) mat = 'timber';
  if (!r.stairMat && /grate|flange|chequer|iron_deck/.test(keys)) mat = 'iron';
  const own = r.stairTones && snapRamp(r.stairTones), smp = (img) => img && rampFrom(img);
  let missing = false; const need = (img, want) => { if (want && !img) missing = true; return img; };
  const masonRaw = smp(need(src && src.fill, src && src.wantFill)) || (own && !warm(own) ? own : STN);
  let tn = src && src.tread && !ownTreads(r) ? rampFrom(...src.tread) : null;   // the tileset lays the treads: one stuff with them
  if (!tn) tn = mat === 'timber' ? ((src && need(src.wood, src.wantWood) && rampFrom(src.wood, 0, 0, 0, 0, true)) || WOOD) : mat === 'iron' ? (own && AREA[r.theme] === 'iron' ? own : IRN) : masonRaw;
  // the values are the room's, whatever the stuff's own: the step ends two steps over the wall's middle tone, the string
  // a step under them, the lit arris no brighter than the floor's own lit edge and never past ~150 (Straker stays brightest)
  const wall = smp(need(src && src.wall, src && src.wantWall)), flo = smp(src && src.floor);
  const Lw = wall ? lum(wall[2]) : 40, Lf = flo ? lum(flo[0]) : 150;
  const end = Math.max(58, Math.min(118, Lw + 42)), lip = Math.max(end + 22, Math.min(150, Lf, end + 52));
  const pin = (t) => [toL(t[0], lip), toL(t[1], end), toL(t[2], end - 20), toL(t[3], Math.max(20, end - 40)), toL(t[4], Math.max(10, end - 56))];
  const look = { mat, tn: pin(tn), mason: pin(masonRaw) };
  if (!missing && src) r._stairLook = look;
  return look;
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
            F(t, px, top + 4, 1, Math.max(0, (open ? corner : bot) - top - 4), step ? tn[2] : tn[1]);   // the step's end, a step lighter than the string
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
          F(t, px, corner, 1, 1, tn[4]); F(t, px, corner + 1, 1, bot - corner - 3, tn[2]); F(t, px, bot - 2, 1, 1, tn[3]); F(t, px, bot - 1, 1, 1, tn[4]);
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
  const pier = (cx, topAt, foot) => {   // a stone pier, 16 px wide, a moulded impost under the soffit, coursed, on a stepped base
    let low = 0; for (let x = cx - 9; x < cx + 9; x++) low = Math.max(low, topAt(x));   // the impost's foot: under the soffit's lowest point
    for (let x = cx - 8; x < cx + 8; x++) { const top = topAt(x); if (top >= foot - 6) continue; const e = x - (cx - 8);
      F(b, x, top, 1, foot - top, e === 0 ? tn[4] : e >= 13 ? tn[1] : e === 1 ? tn[3] : tn[2]);
      for (let y = foot - 18; y > low + 6; y -= 14) F(b, x, y, 1, 1, e === 0 ? tn[4] : tn[3]); }
    for (let x = cx - 9; x < cx + 9; x++) { const top = topAt(x); if (low + 4 <= top) continue; F(b, x, Math.max(top, low), 1, 2, tn[1]); F(b, x, Math.max(top, low) + 2, 1, 2, tn[3]); }   // the impost
    F(b, cx - 10, foot - 6, 20, 2, tn[4]); F(b, cx - 9, foot - 6, 18, 1, tn[1]); F(b, cx - 11, foot - 4, 22, 4, tn[4]); F(b, cx - 10, foot - 4, 20, 1, tn[1]); F(b, cx - 10, foot - 3, 20, 3, tn[3]);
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
  // the floor is in reach and nothing stands there (a door, a window, a band of architecture), else a wall plate
  // (timber) or its shadow on the wall (stone)
  const avoid = (src && src.avoid) || [], windows = (src && src.windows) || [], wallart = ((src && src.wallart) || []).concat((src && src.plates) || []);
  const meets = (list, x0, y0, x1, y1) => list.some(([a, b2, c, d]) => x1 > a && x0 < c && y1 > b2 && y0 < d);
  // the floor under a column of a flight, its own steps left out of the way (every step has its lower step beside it)
  const floorUnderOwn = (f, x, y) => { const own = (cx, cy) => { const q = cx - f.i, k = f.d > 0 ? q : -q; return k >= 0 && k < f.n && cy === f.j - k; };
    for (let yy = y + 1; yy < Math.min(H, y + 16); yy++) { const g = at(x, yy); if (g === T.SOLID) return yy; if (g !== T.AIR) return -1; if ((slope(x - 1, yy) && !own(x - 1, yy)) || (slope(x + 1, yy) && !own(x + 1, yy))) return -1; } return -1; };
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
    if (span && (cx1 - cx0 < 12 || meets(avoid, cx0, ctop, cx1 + 1, floorY) || meets(wallart, cx0, ctop, cx1 + 1, floorY))) span = false;
    if (span) {
      // panels two tiles wide between stiles; inset 3 px; top and right insides in shade, bottom and left in light
      const PW = 32;
      for (let px = cx0; px <= cx1; px++) {
        if (px < sx - 1 || px > sx + sw) continue;
        const top = soffit(px); if (top === null || top >= floorY - 4) continue;
        const lx = f.d > 0 ? px - xa : xb - 1 - px, edge = Math.min(cx1 - px, px - cx0);   // lx from the foot
        if (mat === 'timber') {
          F(b, px, top, 1, 1, tn[4]); F(b, px, top + 1, 1, floorY - top - 1, (px % 6 === 0) ? tn[4] : tn[3]);
          F(b, px, floorY - 6, 1, 1, tn[2]); F(b, px, floorY - 5, 1, 5, tn[4]); if (edge === 0) F(b, px, top, 1, floorY - top, tn[4]);
          continue;
        }
        F(b, px, top, 1, 1, tn[3]); F(b, px, top + 1, 1, floorY - top - 1, tn[2]);   // the string's shadow line, the face
        const inPanel = lx % PW, stile = inPanel < 3 || inPanel > PW - 4 || edge < 3;
        const pt = top + 4, pb = floorY - 8;   // the panel: inset 3 under the string, over the plinth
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
    // a long flight: carried every five tiles where the floor is in reach and the way down is clear of doors, windows,
    // bands and other flights; else a wall plate under a timber string, or a stone flight's shadow on the wall
    let carried = false;
    for (let k = 3; k < f.n - 1; k += 5) {
      const tx = f.i + f.d * k, ty = f.j - k; if (!openAt(tx, ty)) continue;
      const fy = floorUnderOwn(f, tx, ty); if (fy < 0 || fy - ty > 15 || (r.at(tx, fy) !== T.SOLID && r.at(tx, fy + 1) !== T.SOLID)) continue;   // (never stood on a trap)
      const cx = tx * TILE + 8, s0 = soffit(cx) ?? 0; let clear = !meets(windows, cx - 11, s0, cx + 11, fy * TILE) && !meets(wallart, cx - 11, s0, cx + 11, fy * TILE) && !meets(avoid, cx - 11, s0, cx + 11, fy * TILE);
      for (let x = cx - 7; x <= cx + 7 && clear; x++) { const s1 = soffit(x); if (s1 === null) { clear = false; break; } if (inOther(x, s1, fy * TILE, id)) clear = false; }
      if (!clear) continue;
      carried = true;
      if (mat === 'timber') { const PX = cx - 3, top = soffit(cx) - 1; post(PX, top, fy * TILE); brace(PX, top + 2, f.d > 0 ? -1 : 1); }
      else pier(cx, (x) => soffit(x) ?? fy * TILE, fy * TILE);
    }
    if (carried) return;
    for (let px = xa; px < xb; px++) {
      const s0 = soffit(px); if (s0 === null || inOther(px, s0, s0 + 5, id)) continue;
      if (mat === 'timber') { F(b, px, s0, 1, 4, tn[3]); F(b, px, s0 + 4, 1, 1, tn[4]); const k = Math.floor((px - xa) / 8); if (k % 3 === 1 && (px - xa) % 8 >= 3 && (px - xa) % 8 <= 4) F(b, px, s0 + 1, 1, 2, tn[1]); }   // a raking wall plate, bolted
      else F(b, px, s0 + 1, 1, 3, SHADOW);   // a hanging stair: its shadow on the wall, under the string
    }
  });
  // ---- a handrail on the wall side of every open flight, from a newel at its foot to one on its landing, two steps
  // darker than the treads. A flight above hides it (it runs on behind); it ends, on a newel, only where masonry, a
  // ledge, the vault or a band hung under the vault stands in its way; a run shorter than four steps is left off.
  // A balustrade under a marble house's grand flights, a plain rail on its towers, a blackened iron bar on rough stone,
  // banisters in timber, a bar rail in iron. None on a stair cut in solid ground.
  const fin = finishes[r.theme] || [], marble = mat === 'stone' && fin[0] === 'marble', rough = mat === 'stone' && !marble;
  const RT = rough ? BLK : tn, bands = (src && src.bands) || [], H0 = 30;
  const banded = (px, y0, y1) => bands.some(([a, b2, c, d]) => px >= a - 6 && px <= c + 6 && y1 >= b2 - 6 && y0 <= d + 6);
  fl.forEach((f, id) => {
    const xa = Math.min(f.i, f.i + f.d * (f.n - 1)) * TILE, xb = (Math.max(f.i, f.i + f.d * (f.n - 1)) + 1) * TILE;
    if (xb < x0s || xa > x1s || f.n < 3) return;
    if (!openAt(f.i + f.d * Math.floor(f.n / 2), f.j - Math.floor(f.n / 2))) return;   // a stair on solid ground: no rail
    const grand = marble && S(f.i, f.j + 1) && f.n >= 4, wN = mat === 'timber' ? 4 : grand ? 5 : 3;
    // the line of the rail, carried on past the flight's ends to its newels (the footing line continued)
    const footX = f.i * TILE + (f.d > 0 ? 0 : TILE), footY = (f.j + 1) * TILE;
    const railY = (px) => footY - f.d * (px - footX) - 4 - H0;
    const fx = f.i - f.d, footOn = at(fx, f.j) === T.AIR && (at(fx, f.j + 1) === T.SOLID || at(fx, f.j + 1) === T.PLAT);
    const hx = f.i + f.d * f.n, hy = f.j - f.n + 1, headOn = at(hx, hy) === T.PLAT || at(hx, hy) === T.SOLID;
    const canStand = (px, foot) => { const X = px - (wN >> 1), top = railY(px) - 5; if (meets(avoid, X - 8, top - 4, X + wN + 8, foot)) return false;
      for (let y = top - 3; y < foot; y += 4) if (at(Math.floor(px / TILE), Math.floor(y / TILE)) === T.SOLID) return false;
      for (let x = X - 1; x < X + wN + 1; x++) if (inOther(x, top, foot - 2, id)) return false; return true; };
    let nFoot = footOn ? footX - f.d * 6 : null, nHead = headOn ? (f.d > 0 ? xb + 5 : xa - 6) : null;
    if (nFoot !== null && !canStand(nFoot, footY)) nFoot = null;              // no room for the newel: the rail starts over the first tread
    if (nHead !== null && !canStand(nHead, hy * TILE)) nHead = null;
    const start = nFoot !== null ? nFoot + f.d * ((wN >> 1) + 1) : (f.d > 0 ? xa + 4 : xb - 5);
    const stop = nHead !== null ? nHead - f.d * ((wN >> 1) + 1) : (f.d > 0 ? xb - 4 : xa + 3);
    const blockedAt = (px) => { const y = railY(px), cx = Math.floor(px / TILE);
      if (at(cx, Math.floor((y - 7) / TILE)) === T.SOLID) return true;
      for (const yy of [y - 1, y + 3]) { const g = at(cx, Math.floor(yy / TILE)); if (g === T.SOLID) return true; if (g === T.PLAT && !inOther(px, yy, yy, -1)) return true; }
      return false; };
    // walk it from the foot; where it is stopped, it ends
    let end = start, stopped = false;
    for (let px = start; f.d > 0 ? px <= stop : px >= stop; px += f.d) { if (blockedAt(px)) { stopped = true; break; } end = px; }
    if (Math.abs(end - start) < 16) return;   // a stub: no rail
    const newel = (px, foot, top) => {   // a post from `foot` up to its cap at `top`, standing clear of the room's own piers
      if (px < sx - 8 || px > sx + sw + 8) return; const X = px - (wN >> 1);
      if (meets(avoid, X - 8, top - 4, X + wN + 8, foot)) return;
      for (let y = top - 3; y < foot; y += 4) if (at(Math.floor(px / TILE), Math.floor(y / TILE)) === T.SOLID) return;
      for (let x = X - 1; x < X + wN + 1; x++) if (inOther(x, top, foot - 2, id)) return;
      F(b, X - 1, top, wN + 2, foot - top, RT[4]); F(b, X, top + 1, wN, foot - top - 1, RT[3]); F(b, X + wN - 1, top + 1, 1, foot - top - 1, RT[2]);
      if (!rough && mat !== 'iron') { F(b, X - 2, top - 3, wN + 4, 3, RT[4]); F(b, X - 1, top - 3, wN + 2, 1, RT[2]); F(b, X - 1, top - 2, wN + 2, 1, RT[3]); }
      else { F(b, X - 1, top - 2, wN + 2, 2, RT[4]); F(b, X, top - 2, wN, 1, RT[2]); }
    };
    for (let px = start; f.d > 0 ? px <= end : px >= end; px += f.d) {
      if (px < sx - 1 || px > sx + sw) continue;
      const y = railY(px);
      if (!inOther(px, y - 1, y + 2, id)) {
        if (mat === 'timber') { F(b, px, y, 1, 1, tn[2]); F(b, px, y + 1, 1, 1, tn[3]); F(b, px, y + 2, 1, 1, tn[4]); }
        else if (marble) { F(b, px, y - 1, 1, 1, tn[3]); F(b, px, y, 1, 1, tn[2]); F(b, px, y + 1, 1, 1, tn[3]); F(b, px, y + 2, 1, 1, tn[4]); }
        else { F(b, px, y, 1, 1, RT[1]); F(b, px, y + 1, 1, 1, RT[3]); F(b, px, y + 2, 1, 1, RT[4]); }
      }
      // balusters: one a step, down to its tread, only over the flight and never through another
      const q = tileAt(f, px); if (!q) continue;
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
    // the newels: the rail runs into each one's face three below its cap
    if (nFoot !== null && !stopped || nFoot !== null && Math.abs(end - start) >= 32) newel(nFoot, footY, railY(nFoot) - 5);
    else { const q = tileAt(f, start); if (q) newel(start, treadTop(start, q[0], q[1], f.d), railY(start) - 5); }
    if (!stopped && nHead !== null) newel(nHead, hy * TILE, railY(nHead) - 5);
    else { const px = end - f.d * 2, q = tileAt(f, px); if (q) newel(px, treadTop(px, q[0], q[1], f.d), railY(px) - 5); }   // a stop-newel, a step back from what stopped it
  });
  // ---- the newel piers at the turns (r.stairPiers: a column of solid a tile wide). The room's skin made each a sliver of
  // floor stood on end; it is a pier of the stair's own stuff: a plinth, a shaft lit from the right, a cap
  for (const [px, y0, y1] of r.stairPiers || []) {
    const X = px * TILE, Y0 = y0 * TILE, Y1 = (y1 + 1) * TILE; if (X + TILE < sx || X > sx + sw) continue;
    const st = mat === 'iron' ? mason : tn;
    t.clearRect(X - sx, Y0, TILE, Y1 - Y0);
    F(t, X + 2, Y0 + 4, 12, Y1 - Y0 - 8, st[4]); F(t, X + 3, Y0 + 4, 10, Y1 - Y0 - 8, st[2]); F(t, X + 3, Y0 + 4, 2, Y1 - Y0 - 8, st[3]); F(t, X + 11, Y0 + 4, 2, Y1 - Y0 - 8, st[1]);
    if (mat !== 'timber') for (let y = Y0 + 21; y < Y1 - 10; y += 16) F(t, X + 3, y, 10, 1, st[3]);   // its courses
    F(t, X + 3, Y0 + 5, 10, 2, st[3]);                                                             // the cap's shadow on the shaft
    F(t, X, Y0, TILE, 5, st[4]); F(t, X + 1, Y0 + 1, 14, 1, st[0]); F(t, X + 1, Y0 + 2, 14, 2, st[1]);   // the cap
    F(t, X, Y1 - 5, TILE, 5, st[4]); F(t, X + 1, Y1 - 4, 14, 1, st[1]); F(t, X + 1, Y1 - 3, 14, 3, st[2]);   // the plinth
  }
}
