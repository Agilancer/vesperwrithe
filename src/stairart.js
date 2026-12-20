// How a hand-built room's open stairs are drawn (src/areakit.js composeKit calls `paintStairs` once a 1024 px strip).
// The owner (20 December 2026): "take a deep look at all the stairs in the game, make sure they look right". A flight
// was a pale grey sawtooth on a thin band, in stone tones even in a timber room, its treads 4 px above where his feet
// are set (src/world.js treadDy: a tread's top is row 12 or 4 of its tile, as tools/art/tiles.mjs stairSet paints
// them), on a scaffold pole every five columns that ran down through any flight under it, its landings a plank on an
// iron bracket in the air. Now every flight is built of something and carried by something:
// * STONE: a cut-string stair of dressed steps, a lit arris on each tread, the step's end in the stone's mid tone, a
//   string 14 px deep with a joint every second step, cantilevered from the back wall (a hanging stone stair): its
//   landings sit on stepped corbels.
// * TIMBER: plank treads with a nosing and its shadow, a string board 11 px deep with grain and a bolt every third step,
//   a square-balustered handrail on the wall side, newels at foot and landing; landings are boarded and stand on a
//   post with a knee brace when the floor is in reach, else on bracketed beam ends.
// * IRON: open-riser chequer plates on a riveted flat-bar string, a bar rail; landings hang on rods from the vault
//   when there is one, else on iron brackets.
// Posts, rods and rails are drawn on the back layer (behind him); treads and strings on the tiles layer. Nothing
// stands through another flight or a ledge, and a stair built solid underneath (a ramp, a mound) gets only its treads.
// Pure drawing: the grid, the footing and the tread rows are not changed.
import { TILE, T } from './rooms.js';
import { finishes } from './finishes.js';

const STN = ['#b8bec8', '#9198aa', '#6f758c', '#393a56', '#25253e'];
const OAK = ['#a98a62', '#8a6a4a', '#5c423e', '#30222a', '#1c1420'];
const IRN = ['#93a3b8', '#5d6c88', '#3a4560', '#232a40', '#141828'];
// the stuff a district's stairs are made of, where its tones do not say it (a room's floor can still make it timber)
const AREA = { lab: 'iron', cinder: 'iron', rookeries: 'timber', wharf: 'timber', stacks: 'timber' };
const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const warm = (tn) => { const [R, G, B] = rgb(tn[1]); return R - B > 28 && R >= G; };
const hash = (a, b) => { let h = (Math.imul(a, 73856093) ^ Math.imul(b, 19349663)) >>> 0; h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0; return h ^ (h >>> 15); };

// what this room's stairs are made of, and in which tones (light to dark, five)
export function stairLook(r) {
  if (r._stairLook) return r._stairLook;
  const sk = r.skin || {}, keys = (sk.floor || '') + ' ' + (sk.plat || '');
  let mat = r.stairMat || AREA[r.theme] || 'stone';
  if (!r.stairMat && /plank|board|deck|joist|loft|bunk|parquet|scaffold|hull|gangway|staging/.test(keys)) mat = 'timber';
  if (!r.stairMat && /grate|flange|chequer|iron_deck/.test(keys)) mat = 'iron';
  const own = r.stairTones;
  let tn = mat === 'timber' ? (own && warm(own) ? own : OAK) : mat === 'iron' ? (own && (AREA[r.theme] === 'iron') ? own : IRN) : (own && !warm(own) ? own : own && r.theme === 'undercroft' ? own : STN);
  return (r._stairLook = { mat, tn });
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

// t, b: the strip's tiles and back contexts (drawn at x - sx); S(x, y): what the kit counts as solid; own: the area
// asked for its own plain treads (no tileset `up`/`dn` frames)
export function paintStairs(t, b, r, sx, sw, S, own) {
  const W = r.w, H = r.h, { mat, tn } = stairLook(r), fl = flightsOf(r);
  if (!fl.length) return;
  const at = (x, y) => (x < 0 || x >= W || y < 0 || y >= H ? T.SOLID : r.g[y * W + x]);
  const slope = (x, y) => { const g = at(x, y); return g === T.UP || g === T.DOWN; };
  const last = new Map(), F = (c, x, y, w, h, col) => { if (w <= 0 || h <= 0 || x + w < sx || x > sx + sw) return; if (last.get(c) !== col) { c.fillStyle = col; last.set(c, col); } c.fillRect(x - sx, y, w, h); };   // fillStyle parsed only when it changes
  const x0s = sx - 64, x1s = sx + sw + 64;
  const deep = mat === 'stone' ? 14 : mat === 'timber' ? 11 : 10;
  // ---- treads and strings, column by column
  for (const f of fl) {
    const xa = Math.min(f.i, f.i + f.d * (f.n - 1)) * TILE, xb = (Math.max(f.i, f.i + f.d * (f.n - 1)) + 1) * TILE;
    if (xb < x0s || xa > x1s) continue;
    const seed = hash(f.i, f.j);
    for (let k = 0; k < f.n; k++) {
      const tx = f.i + f.d * k, ty = f.j - k, open = !S(tx, ty + 1) && !slope(tx, ty + 1);
      for (let lx = 0; lx < TILE; lx++) {
        const px = tx * TILE + lx; if (px < sx - 1 || px > sx + sw) continue;
        const top = treadTop(px, tx, ty, f.d), rp = ramp(px, tx, ty, f.d), sIn = lx % 8, step = f.d > 0 ? sIn === 0 : sIn === 7;   // the riser edge of its step
        const stepNo = k * 2 + (f.d > 0 ? (lx >> 3) : 1 - (lx >> 3));
        const bot = open ? Math.round(rp + deep) : (ty + 1) * TILE;   // an open flight: its string; a flight on solid: down to the masonry
        if (mat === 'iron') {
          // a chequer plate a step, on a bracket, over the flat-bar string; the riser is open
          if (own) { F(t, px, top, 1, 1, tn[0]); F(t, px, top + 1, 1, 1, sIn === 3 || sIn === 5 ? tn[1] : tn[2]); F(t, px, top + 2, 1, 1, tn[4]); if (sIn === 4) F(t, px, top + 3, 1, Math.max(0, Math.round(rp + 4) - top - 3), tn[3]); }
          if (open) { const s0 = Math.round(rp + 4); F(t, px, s0, 1, 1, tn[1]); F(t, px, s0 + 1, 1, 4, tn[2]); F(t, px, s0 + 5, 1, 1, tn[3]); F(t, px, s0 + 6, 1, 1, tn[4]); if ((px + (seed & 7)) % 12 === 0) F(t, px, s0 + 3, 1, 1, tn[0]); }
          else if (own) F(t, px, top + 3, 1, bot - top - 3, tn[3]);
          continue;
        }
        if (own) {
          if (mat === 'timber') {
            // the tread's end: a plank with a lit top and its nosing's shadow, the riser board behind it in shade
            F(t, px, top, 1, 1, tn[0]); F(t, px, top + 1, 1, 2, step ? tn[2] : tn[1]); F(t, px, top + 3, 1, 1, tn[4]);
            F(t, px, top + 4, 1, Math.max(0, bot - top - 4), tn[3]);
          } else {
            // a dressed step: a lit arris, the end in the stone's mid tone, the joint at its riser
            F(t, px, top, 1, 1, step ? tn[1] : tn[0]); F(t, px, top + 1, 1, 1, step ? tn[2] : tn[1]);
            F(t, px, top + 2, 1, Math.max(0, bot - top - 2), step ? tn[3] : tn[2]);
            if ((stepNo + (seed & 3)) % 7 === 3 && sIn === (f.d > 0 ? 6 : 1)) F(t, px, top, 1, 1, tn[2]);   // a worn arris, now and then
          }
        }
        if (!open) continue;
        // the string under the steps: from the inner corners down to its soffit
        const s0 = Math.round(rp + 4), s1 = bot;
        if (mat === 'timber') {
          F(t, px, s0, 1, 1, tn[1]); F(t, px, s0 + 1, 1, s1 - s0 - 3, tn[2]); F(t, px, s1 - 2, 1, 1, tn[3]); F(t, px, s1 - 1, 1, 1, tn[4]);
          const g = (px + (seed >> 3)) % 23; if (g < 9) F(t, px, s0 + 3 + ((seed >> 5) & 1) * 2, 1, 1, tn[3]); if (g > 13 && g < 19) F(t, px, s1 - 5, 1, 1, tn[3]);   // grain, broken
          if (stepNo % 3 === 1 && sIn >= 3 && sIn <= 4) { F(t, px, s0 + 4, 1, 2, tn[4]); if (sIn === 3) F(t, px, s0 + 4, 1, 1, tn[0]); }   // a bolt head
        } else {
          F(t, px, s0, 1, s1 - s0 - 3, tn[2]); F(t, px, s1 - 3, 1, 1, tn[1]); F(t, px, s1 - 2, 1, 1, tn[3]); F(t, px, s1 - 1, 1, 1, tn[4]);   // a moulded soffit: a lit roll, its shadow
          if (stepNo % 2 === (seed & 1) && sIn === (f.d > 0 ? 0 : 7)) F(t, px, s0, 1, s1 - s0 - 3, tn[3]);   // a joint every second step
        }
      }
    }
  }
  // ---- what carries them: landings, posts, rods, corbels; and a rail where a stair has one
  const lands = r.stairLands || [];
  const free = (x, y0, y1) => { for (let y = y0; y <= y1; y++) { if (at(x, y) !== T.AIR) return false; if (slope(x - 1, y) || slope(x + 1, y)) return false; } return true; };
  const floorUnder = (x, y) => { for (let yy = y + 1; yy < Math.min(H, y + 15); yy++) { const g = at(x, yy); if (g === T.SOLID) return yy; if (g !== T.AIR) return -1; if (slope(x - 1, yy) || slope(x + 1, yy)) return -1; } return -1; };
  const vault = (x, y) => { for (let yy = y - 1; yy >= Math.max(0, y - 12); yy--) { const g = at(x, yy); if (g === T.SOLID) return yy; if (g !== T.AIR) return -1; if (slope(x - 1, yy) || slope(x + 1, yy)) return -1; } return -1; };
  for (const [a, c, y] of lands) {
    const X0 = a * TILE, X1 = (c + 1) * TILE, Y = y * TILE; if (X1 < x0s || X0 > x1s) continue;
    const wall = at(a - 1, y) === T.SOLID ? -1 : at(c + 1, y) === T.SOLID ? 1 : 0;
    // the landing itself, in the stair's own stuff
    if (mat === 'timber') { F(t, X0, Y, X1 - X0, 1, tn[0]); F(t, X0, Y + 1, X1 - X0, 2, tn[1]); F(t, X0, Y + 3, X1 - X0, 3, tn[2]); F(t, X0, Y + 6, X1 - X0, 1, tn[4]); for (let x = X0 + 5 + (hash(a, y) % 7); x < X1 - 2; x += 11) F(t, x, Y + 1, 1, 5, tn[3]); }
    else if (mat === 'iron') { F(t, X0, Y, X1 - X0, 1, tn[0]); F(t, X0, Y + 1, X1 - X0, 2, tn[2]); F(t, X0, Y + 3, X1 - X0, 1, tn[4]); for (let x = X0 + 2; x < X1 - 1; x += 4) F(t, x, Y + 1, 1, 1, tn[1]); F(t, X0, Y + 4, X1 - X0, 3, tn[3]); F(t, X0, Y + 7, X1 - X0, 1, tn[4]); }
    else { F(t, X0, Y, X1 - X0, 1, tn[0]); F(t, X0, Y + 1, X1 - X0, 1, tn[1]); F(t, X0, Y + 2, X1 - X0, 6, tn[2]); F(t, X0, Y + 8, X1 - X0, 1, tn[1]); F(t, X0, Y + 9, X1 - X0, 1, tn[3]); F(t, X0, Y + 10, X1 - X0, 1, tn[4]); for (let x = X0 + 9 + (hash(a, y) % 9); x < X1 - 3; x += 19) F(t, x, Y + 2, 1, 6, tn[3]); }
    // and what it stands on
    const mid = Math.floor((a + c) / 2), fy = floorUnder(mid, y), vy = vault(mid, y);
    if (mat === 'timber' && fy > 0 && free(mid, y + 1, fy - 1)) {
      const PX = mid * TILE + 5, top = Y + 7, foot = fy * TILE;
      F(b, PX - 1, top, 8, foot - top, tn[4]); F(b, PX, top, 6, foot - top, tn[2]); F(b, PX + 4, top, 2, foot - top, tn[1]); F(b, PX, top, 1, foot - top, tn[3]);
      for (let yy = top + 10; yy < foot - 8; yy += 26) F(b, PX, yy, 6, 1, tn[3]);   // chamfer stops
      F(b, PX - 2, foot - 4, 10, 4, tn[4]); F(b, PX - 1, foot - 4, 8, 1, tn[1]);   // its sole plate
      for (const s of [-1, 1]) { if ((s < 0 ? PX - 18 : PX + 24) < X0 || (s < 0 ? PX - 18 : PX + 24) > X1) continue; for (let k = 0; k < 14; k++) { const bx = s < 0 ? PX - k - 1 : PX + 6 + k, by = top + 14 - k; F(b, bx, by, 1, 3, tn[4]); F(b, bx, by, 1, 2, tn[2]); } }   // knee braces
    } else if (mat === 'iron' && vy >= 0 && free(mid, vy + 1, y - 1)) {
      for (const x of [X0 + 4, X1 - 6]) { F(b, x, (vy + 1) * TILE, 2, Y - (vy + 1) * TILE, tn[3]); F(b, x, (vy + 1) * TILE, 1, Y - (vy + 1) * TILE, tn[1]); F(b, x - 1, Y - 3, 4, 3, tn[4]); }   // hanger rods and their shoes
    } else if (mat === 'stone') {
      // stepped corbels under the slab, at its ends (into the wall at that end where there is one)
      for (const cx of wall ? [wall < 0 ? X0 + 2 : X1 - 14] : [X0 + 3, X1 - 15]) for (let s = 0; s < 3; s++) { const w = 12 - s * 4, ox = cx + (wall > 0 ? 12 - w : 0) + (wall ? 0 : s * 2); F(t, ox, Y + 11 + s * 3, w, 3, tn[4]); F(t, ox + 1, Y + 11 + s * 3, w - 2, 2, tn[2]); F(t, ox + 1, Y + 11 + s * 3, w - 2, 1, tn[1]); }
    } else {
      // beam ends bedded in the back wall, a bracket under each (timber, iron)
      for (const cx of [X0 + 4, X1 - 10]) { F(b, cx, Y + 7, 6, 14, tn[4]); F(b, cx + 1, Y + 7, 4, 12, tn[2]); F(b, cx + 1, Y + 7, 1, 12, tn[3]); for (let k = 0; k < 8; k++) F(b, cx + (cx < (X0 + X1) / 2 ? 6 + k : -1 - k), Y + 8 + k, 1, 2, tn[3]); }
    }
  }
  // ---- under a flight that stands on a floor: its spandrel, panelled (behind him: he passes in front of it)
  for (const f of fl) {
    const xa = Math.min(f.i, f.i + f.d * (f.n - 1)) * TILE, xb = (Math.max(f.i, f.i + f.d * (f.n - 1)) + 1) * TILE;
    if (xb < x0s || xa > x1s || mat === 'iron' || f.n < 3 || f.n > 9 || !S(f.i, f.j + 1)) continue;
    const floorY = (f.j + 1) * TILE;
    let ok = true; for (let k = 1; k < f.n && ok; k++) { const tx = f.i + f.d * k; for (let y = f.j - k + 1; y <= f.j; y++) if (at(tx, y) !== T.AIR) ok = false; if (!S(tx, f.j + 1)) ok = false; }
    if (!ok) continue;
    const seed = hash(f.i, f.j);
    for (let px = xa; px < xb; px++) {
      if (px < sx - 1 || px > sx + sw) continue;
      const k = f.d > 0 ? Math.floor((px - xa) / TILE) : f.n - 1 - Math.floor((px - xa) / TILE), tx = f.i + f.d * k, ty = f.j - k;
      const top = Math.round(ramp(px, tx, ty, f.d) + deep); if (top >= floorY - 2) continue;
      const lx = px - xa, edge = f.d > 0 ? xb - 1 - px : px - xa;
      if (mat === 'timber') {
        F(b, px, top, 1, floorY - top, lx % 6 === 0 ? tn[4] : tn[3]); if (lx % 6 === 1) F(b, px, top, 1, floorY - top, tn[2]);
        F(b, px, floorY - 6, 1, 1, tn[2]); F(b, px, floorY - 5, 1, 5, tn[4]);
      } else {
        F(b, px, top, 1, floorY - top, tn[3]); F(b, px, top, 1, 1, tn[4]);
        for (let y = floorY - 12; y > top + 2; y -= 12) F(b, px, y, 1, 1, tn[4]);   // the courses
        const course = Math.floor((floorY - top) / 12); for (let c = 0; c < course; c++) { const y0 = floorY - 12 * (c + 1); if ((lx + (c & 1) * 12 + (seed & 7)) % 24 === 0) F(b, px, Math.max(top + 1, y0 + 1), 1, Math.min(11, floorY - Math.max(top + 1, y0 + 1)), tn[4]); }
        F(b, px, floorY - 4, 1, 1, tn[2]); F(b, px, floorY - 3, 1, 3, tn[4]);   // a plinth
        if (edge === 0) F(b, px, top, 1, floorY - top, tn[4]); else if (edge === 1) F(b, px, top, 1, floorY - top, tn[2]);
      }
    }
  }
  // ---- a handrail on the wall side of every flight that is open beneath or stands free, newels at its foot and head;
  // a balustrade in a marble house, an iron bar rail on rough stone, banisters in timber, a bar rail in iron
  const fin = finishes[r.theme] || [], marble = mat === 'stone' && fin[0] === 'marble', rough = mat === 'stone' && !marble;
  const RT = rough ? IRN : tn;
  for (const f of fl) {
    const xa = Math.min(f.i, f.i + f.d * (f.n - 1)) * TILE, xb = (Math.max(f.i, f.i + f.d * (f.n - 1)) + 1) * TILE;
    if (xb < x0s || xa > x1s || f.n < 3) continue;
    if (S(f.i + f.d * Math.floor(f.n / 2), f.j - Math.floor(f.n / 2) + 1) && f.n < 6) continue;   // a short stair cut in solid ground: none
    const H0 = 30, NC = mat === 'timber' ? tn : marble ? tn : RT;
    const newel = (px, foot) => {   // a post from the tread or floor at `foot` up past the rail, capped
      if (px < sx - 8 || px > sx + sw + 8) return; const w = mat === 'timber' ? 4 : marble ? 5 : 2, top = foot - H0 - 8, X = px - (w >> 1);
      for (let y = top; y < foot; y++) if (at(Math.floor(px / TILE), Math.floor(y / TILE)) === T.SOLID) return;
      F(b, X - 1, top, w + 2, foot - top, NC[4]); F(b, X, top + 1, w, foot - top - 1, NC[2]); if (w > 2) F(b, X + w - 1, top + 1, 1, foot - top - 1, NC[1]);
      if (mat !== 'iron' && !rough) { F(b, X - 2, top - 3, w + 4, 3, NC[4]); F(b, X - 1, top - 3, w + 2, 1, NC[1]); F(b, X - 1, top - 2, w + 2, 1, NC[2]); }
      else { F(b, X - 1, top - 2, w + 2, 2, NC[4]); F(b, X, top - 2, w, 1, NC[1]); }
    };
    { const footX = f.d > 0 ? xa + 3 : xb - 4, footY = (f.j + 1) * TILE, headX = f.d > 0 ? xb - 4 : xa + 3, headY = (f.j - f.n + 1) * TILE;
      if (at(f.i, f.j + 1) === T.SOLID || at(f.i, f.j + 1) === T.PLAT) newel(footX, footY);
      const hx = f.i + f.d * f.n, hy = f.j - f.n + 1; if (at(hx, hy) === T.PLAT || at(hx, hy) === T.SOLID) newel(headX, headY); }
    const rail = (px) => { const k = Math.floor((px - (f.d > 0 ? f.i * TILE : (f.i - f.n + 1) * TILE)) / TILE); const tx = f.d > 0 ? f.i + k : f.i - f.n + 1 + k, ty = f.d > 0 ? f.j - k : f.j - (f.n - 1 - k); return Math.round(ramp(px, tx, ty, f.d)) - 4 - H0; };
    for (let px = xa + 4; px < xb - 4; px++) {
      if (px < sx - 1 || px > sx + sw) continue;
      const y = rail(px), cx = Math.floor(px / TILE), cy = Math.floor(y / TILE), cy2 = Math.floor((y + 3) / TILE);
      if (at(cx, cy) !== T.AIR || at(cx, cy2) !== T.AIR) continue;   // a rail never runs through a flight or a ledge over it
      if (mat === 'timber') { F(b, px, y, 1, 1, tn[0]); F(b, px, y + 1, 1, 1, tn[1]); F(b, px, y + 2, 1, 1, tn[3]); }
      else if (marble) { F(b, px, y - 1, 1, 1, tn[2]); F(b, px, y, 1, 1, tn[1]); F(b, px, y + 1, 1, 1, tn[2]); F(b, px, y + 2, 1, 1, tn[4]); }
      else { F(b, px, y, 1, 1, RT[1]); F(b, px, y + 1, 1, 1, RT[3]); }
      // balusters: one a step (every other in rough stone), down to its tread
      const lx = ((px % TILE) + TILE) % TILE, ok = mat === 'timber' ? lx % 8 === 3 || lx % 8 === 4 : marble ? lx % 8 >= 3 && lx % 8 <= 5 : rough ? lx % 16 === 4 : lx % 8 === 4;
      if (ok) { const tx = cx, ty = Math.floor((y + H0 + 8) / TILE); let top = -1; for (const yy of [ty - 1, ty, ty + 1]) if (slope(tx, yy)) top = treadTop(px, tx, yy, f.d); if (top < 0) continue;
        let clear = true; for (let yy = y + 3; yy < top; yy += 4) if (at(Math.floor(px / TILE), Math.floor(yy / TILE)) !== T.AIR && !slope(Math.floor(px / TILE), Math.floor(yy / TILE))) clear = false;
        if (!clear) continue;
        if (marble) { const h = top - y - 3, c = lx % 8 === 3 ? tn[4] : lx % 8 === 4 ? tn[2] : tn[3]; F(b, px, y + 3, 1, h, c); if (lx % 8 === 4) { F(b, px - 1, y + 3 + Math.floor(h * 0.55), 3, 2, tn[3]); F(b, px, y + 3 + Math.floor(h * 0.55), 1, 1, tn[1]); } }   // a vase baluster: shaft, swelling
        else F(b, px, y + 3, 1, top - y - 3, mat === 'timber' ? (lx % 8 === 3 ? tn[2] : tn[3]) : rough ? RT[2] : tn[3]); }
    }
  }
}
