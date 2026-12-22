// The mason: builds a room of the city or the castle whole, from its own floor plan. What is solid, what is a ledge, where
// each stair climbs and where the doors stand are read from the room's grid (src/rooms.js), so the picture and the footing are
// the same thing; the walls behind, the lights and everything that makes a room itself are its painter's
// (tools/art/phobos/<district>.mjs). All of it is one relief (tools/art/woods_works.mjs) under the room's own lamps
// (tools/art/town_light.mjs), baked by tools/bake_rooms.mjs and shown by src/world.js as it stands.
//
//   const B = new Mason(room, { floor: 'flags', stair: 'stone', ... });
//   B.lamp(...)            the lights first: everything after is lit by them
//   B.wall(...), B.K ...   the wall behind, in room px, on the back layer (B.K is one Town as big as the room)
//   B.masonry()            what he stands on, walks up and goes through, on the tiles layer
//   return B.done()
import { Town, M, ST, OAK, IR, GD, BZ, E, F, A, Img, hash, rng, clamp, vnoise, lerp, inPoly, quad, disc, worn, inRect, arch, ring, stand, TILE, C, open, string, quoins, loop, lancet, still } from './phobos/works.mjs';
import { T } from '../../src/rooms.js';
import { leafOf } from './phobos/gates.mjs';
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math, LS = E.lampstone, FS = E.firestone;

// ---------------------------------------------------------------- a colour n steps up its own ramp
const UPS = new Map(); for (const R of [ST, LS, FS, OAK, [OAK[1], OAK[2], OAK[3], OAK[4], OAK[5], LS[6]], IR, BZ, E.hall]) R.forEach((c, i) => { if (!UPS.has(c)) UPS.set(c, R[min(R.length - 1, i + 1)]); });
export const lift = (c, n = 1) => { for (let i = 0; i < n; i++) c = UPS.get(c) ?? c; return c; };
// the top row of what he walks on: always there to be seen, warm where a fire finds it
const EDGE = (c, x, y) => { const i = ST.indexOf(c); if (i >= 0) return ST[max(hash(x >> 2, y, 7) > 0.2 ? 5 : 4, min(6, i + 1))]; const w = OAK.indexOf(c); if (w >= 0) return OAK[max(hash(x >> 3, y, 7) > 0.25 ? 5 : 4, min(OAK.length - 1, w + 1))]; for (const R of OWN) { const k = R.indexOf(c); if (k >= 0) return R[max(R.length - (hash(x >> 2, y, 7) > 0.2 ? 3 : 4), min(R.length - 2, k + 1))]; } return lift(c, 2); };
let OWN = [];   // the ramps of the room in hand, when its stone is not the city's own

export const EARTH = { R: E.earth || OAK, b: 1.9, amp: 2.2, tex: 'stone' };
const NEAR = { ...C.near, b: 2.5 };
// (S.wood: the timber he walks on in a room whose boards are not oak)
let WALL = C.shade, TRIM = C.trim, STEP = { ...C.trim, b: 2.9, amp: 2.4 }, WD = { oak: M.oak, dark: M.oakD, pale: M.pale };   // the dressed stone of the room in hand: its mason sets it

export class Mason {
  constructor(room, S = {}) {
    room.at(0, 0); WALL = S.wall || C.shade; TRIM = S.trim || C.trim; STEP = { ...TRIM, amp: 2.4 }; WD = { oak: M.oak, dark: M.oakD, pale: M.pale, ...S.wood }; OWN = [...new Set([TRIM.R, (S.near || NEAR).R, ...(S.wood ? [WD.oak.R, WD.pale.R] : [])])].filter((R) => R !== ST); for (const R of OWN) R.forEach((c, i) => { if (!UPS.has(c)) UPS.set(c, R[min(R.length - 1, i + 1)]); }); this.r = room; this.S = { floor: 'flags', ceil: 'mould', stair: 'stone', under: 'arches', rail: 'iron', plat: 'timber', near: NEAR, trim: TRIM, moon: 0.3, ch: [12, 15], cl: [20, 34], fade: [22, 52], ...S };
    const P = open(room, (room.h - 2) * TILE, this.S.moon); P.byStone = true; P.byRing = this.S.byRing; this.P = P; this.w = room.w; this.h = room.h; this.bars = room.bars; this.K = new Town(P, 0, 0, P.W, P.H); this.hearths = []; this.air = {}; this.flights = this.findFlights(); this.ledges = {}; this.unders = {}; this.late = [];
  }
  // ---- the plan
  mask(x, y) { return this.r.bm ? this.r.bm[y * this.w + x] : 0; }
  at(x, y) { return x < 0 || x >= this.w ? T.SOLID : y < 0 || y >= this.h ? T.AIR : this.r.g[y * this.w + x]; }
  sol(x, y) { if (x < 0 || x >= this.w) return true; y = clamp(y, 0, this.h - 1); const m = this.mask(x, y); return m === 1 || m === 3 ? false : this.r.g[y * this.w + x] === T.SOLID; }
  floorUnder(x, y) { const c = floor(x / TILE); let j = floor(y / TILE); while (j < this.h && !this.sol(c, j)) j++; return j * TILE; }
  // where a pier on the wall behind comes down: masonry, or a grating laid across a stair's well
  footUnder(x, y) { const c = floor(x / TILE); let j = floor(y / TILE); while (j < this.h && !this.sol(c, j)) { if (this.at(c, j) === T.PLAT) { let a = c, b = c; while (this.at(a, j) === T.PLAT) a--; while (this.at(b, j) === T.PLAT) b++; const on = (x) => this.at(x, j) !== T.AIR; if (on(a) && on(b)) break; } j++; } return j * TILE; }
  ceilOver(x, y) { const c = floor(x / TILE); let j = floor(y / TILE); while (j >= 0 && !this.sol(c, j)) j--; return (j + 1) * TILE; }
  findFlights() { const out = [], r = this.r; for (let y = this.h - 1; y >= 0; y--) for (let x = 0; x < this.w; x++) { const t = this.at(x, y); if (t !== T.UP && t !== T.DOWN) continue; const d = t === T.UP ? 1 : -1; if (this.at(x - d, y + 1) === t) continue; let n = 1; while (this.at(x + d * n, y - n) === t) n++;
      const low = y === this.h - 1 && r.at(x - d, y + 1) === t, high = y - n < 0 && r.at(x + d * n, y - n) === t; out.push({ d, x, y, n: n + (high ? 3 : 0), low, high, X: d > 0 ? x * TILE : (x + 1) * TILE, Y: (y + 1) * TILE }); } return out; }
  // ---- lights. A lamp warms what is near it; its flame is the game's (P.lights: 1 a lantern's behind glass, 2 a torch's)
  // (a storey's light stays between its own vault and its floor)
  storey(x, y) { return [this.ceilOver(x, y) - 10, this.floorUnder(x, y) + 9]; }
  lamp(x, y, o = {}) { this.P.lamps.push({ in: this.storey(x, y), x, y, z: o.z ?? 24, r: o.r ?? 120, k: o.k ?? 1.3, key: o.key || 1, rake: o.rake ?? 1 }); if (o.flame) this.P.lights.push({ x, y, lamp: o.flame }); return this; }
  // a torch in its iron sconce on the wall at (x, y), y its flame
  torch(x, y, o = {}) { this.P.lamps.push({ in: this.storey(x, y), x, y: y + 2, z: o.z ?? 26, r: o.r ?? 132, k: o.k ?? 1.4, rake: 1 }); this.P.lights.push({ x, y: y - 2, lamp: 2 }); this.late.push(() => stand({ ...this.P, lamps: [] }, x - 12, y + 38, 24, 44, (K) => { K.slab(quad(9, 18, 7, 16), M.iron, { z: 14, bev: 1.6 }); K.timber(12, 32, 12, 10, 4.4, M.oak, { z: 20, wob: 0, r1: 1.3 }); K.slab(quad(8, 17, 9, 4), M.iron, { z: 25, bev: 1.4 }); K.slab([[7, 10], [17, 10], [15, 17], [9, 17]], M.iron, { z: 24, bev: 1.8 }); }, o.layer || 'back', { moon: 0.4 })); return this; }
  // ---- the wall behind, over a rectangle of tiles (x0, y0 .. x1, y1 inclusive): stones, set back
  wall(x0, y0, x1, y1, o = {}) { const X = x0 * TILE, Y = y0 * TILE, X1 = (x1 + 1) * TILE, Y1 = (y1 + 1) * TILE; this.K.stones(o.in || inRect(X, Y, X1 - X, Y1 - Y), [X, Y, X1, Y1], o.mt || WALL, { ch: o.ch || [11, 14], cl: o.cl || [18, 34], z: o.z ?? -14, seed: o.seed ?? 60 + x0 + y0 * 3, tone: o.tone ?? 0.9, calm: o.calm ?? 0.55, gone: o.gone ?? 0, jit: 1.2, roll: o.roll ?? 1.4 }); return this; }
  // dusk gathers under a ceiling and in the corners: rows y0..y1 of px darkened by up to k steps
  dusk(x0, x1, y0, y1, k = 1.3) { this.K.tint((x, y, z) => (x >= x0 && x < x1 && y >= y0 && y < y1 ? -k * (1 - (y - y0) / (y1 - y0)) ** 1.4 : 0)); return this; }

  // ================================================================ what he stands on
  // how far each px of the masonry is from the open
  depth() { const w = this.P.W, h = this.P.H, D = new Float32Array(w * h).fill(0); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (this.sol(x, y)) for (let j = 0; j < TILE; j++) D.fill(999, (y * TILE + j) * w + x * TILE, (y * TILE + j) * w + (x + 1) * TILE);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = y * w + x; if (D[q]) D[q] = min(D[q], (x ? D[q - 1] : 998) + 1, (y ? D[q - w] : 998) + 1, (x && y ? D[q - w - 1] : 998) + 1.4, (y && x < w - 1 ? D[q - w + 1] : 998) + 1.4); }
    for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const q = y * w + x; if (D[q]) D[q] = min(D[q], (x < w - 1 ? D[q + 1] : 998) + 1, (y < h - 1 ? D[q + w] : 998) + 1, (x < w - 1 && y < h - 1 ? D[q + w + 1] : 998) + 1.4, (x && y < h - 1 ? D[q + w - 1] : 998) + 1.4); } return D; }
  masonry() {
    const { P, S } = this, K = new Town(P, 0, 0, P.W, P.H), sol = (x, y) => this.sol(x >> 4, y >> 4), D = this.depth(), [f0, f1] = S.fade; this.T = K;
    // the body of it: coursed stone near the open, going down into the dark within
    const raw = (x, y) => S.rockAt && S.rockAt(x >> 4, y >> 4), IN = (x, y) => sol(x, y) && !raw(x, y) && !(S.timberAt && S.timberAt(x >> 4, y >> 4)); if (S.rockAt) S.rock(K, (x, y) => sol(x, y) && raw(x, y), D, this);   // (what of it is living rock: rockAt a tile, rock its painter)
    if (S.body) S.body(K, IN, D); else K.stones(IN, [0, 0, P.W - 1, P.H - 1], S.near, { ch: S.ch, cl: S.cl, seed: S.seed ?? 65, z: 0, tone: S.tone ?? 0.9, jit: 1.2, roll: 1, calm: S.calm ?? 0.5, gone: 0 });
    K.tint((x, y) => { const d = D[y * P.W + x]; return -clamp((d + (vnoise(x / 19, y / 13, 91) - 0.5) * 22 - f0) / (f1 - f0)) * 2.4; });
    for (const f of this.first || []) f(K); this.sides(K); this.soffits(K); this.floors(K); for (const f of this.flights) this.flight(K, f); this.plats(K); for (const d of this.r.doors) if (!d.bare) this.doorway(K, d);
    this.gateHeads(K); for (const f of this.more || []) f(K); K.put('tiles', { moon: S.moon }); return this;
  }
  runs(test, flip = false) { const out = [], A1 = flip ? this.w : this.h, B1 = flip ? this.h : this.w; for (let a = 0; a < A1; a++) for (let b = 0; b < B1; b++) { const q = (k) => k >= 0 && k < B1 && (flip ? test(a, k) : test(k, a)); if (!q(b) || q(b - 1)) continue; let e = b; while (q(e + 1)) e++; out.push([a, b, e]); } return out; }
  // the corners of walls, long and short stones
  sides(K) { for (const [s, dx] of [[1, 1], [-1, -1]]) for (const [x, y0, y1] of this.runs((x, y) => this.sol(x, y) && x + dx >= 0 && x + dx < this.w && !this.sol(x + dx, y) && !(this.S.timberAt && this.S.timberAt(x, y)) && !(this.S.rockAt && this.S.rockAt(x, y)), true)) { const E0 = s > 0 ? (x + 1) * TILE : x * TILE, Y0 = y0 * TILE, Y1 = (y1 + 1) * TILE; quoins(K, E0, Y0, Y1, s, 3.4, { h: 14, mat: { ...this.S.trim, rim: undefined } });
      if (s > 0) K.after.push((I) => { const X = E0 - 1, stop = Y1 - ((this.bars || []).some((b) => b.head && b.y0 - 1 === y1 && x >= b.x0 - 2 && x <= b.x1 + 2) ? 20 : 0); for (let y = max(0, Y0); y < min(I.h, stop); y++) { const c = I.get(X, y), i = ST.indexOf(c); I.px(X, y, i >= 0 ? ST[(Y1 - y) % 14 === 0 ? 2 : clamp(i + 1, 3, 4)] : lift(c, 1)); } }); } }
  // the undersides
  soffits(K) { for (const [y, x0, x1] of this.runs((x, y) => y < this.h - 1 && this.sol(x, y) && !this.sol(x, y + 1) && !(this.S.rockAt && this.S.rockAt(x, y)))) { const X = x0 * TILE, w = (x1 - x0 + 1) * TILE, Y = (y + 1) * TILE; if (this.S.timberAt && this.S.timberAt(x0, y)) { K.timber(X - 1, Y - 6, X + w + 1, Y - 6, 12, WD.oak, { sq: 1, z: 9, wob: 0, rough: 0.03 }); continue; }
      K.slab(quad(X, Y - 7, w, 7), this.S.trim, { z: 6, bev: 2.2, h: 3, t: (a) => ((a - X) % 34 === 33 ? -1.5 : -0.5) }); K.slab(quad(X, Y - 11, w, 4), this.S.trim, { z: 3.5, bev: 1.6, t: -0.9 }); } }
  floors(K) {
    const head = (x, y) => this.S.heads && [T.UP, T.DOWN].includes(this.at(x, y - 1)) && (this.sol(x - 1, y - 1) || this.sol(x + 1, y - 1)) && !this.sol(x - 1, y - 2) && !this.sol(x + 1, y - 2);   // (what a flight's head stands on is under its first tread, and no floor. A district asks for it with `heads`)
    for (const [y, x0, x1] of this.runs((x, y) => y > 0 && this.sol(x, y) && !this.sol(x, y - 1) && !head(x, y))) { const eL = !this.sol(x0 - 1, y), eR = !this.sol(x1 + 1, y), X0 = x0 * TILE - (eL ? 2 : 0), X1 = (x1 + 1) * TILE + (eR ? 2 : 0), Y = y * TILE, st = (this.S.floorAt && this.S.floorAt(x0, y)) || this.S.floor; this.cap(K, X0, X1, Y, st); }
  }
  cap(K, X0, X1, Y, st) { const w = X1 - X0, sd = X0 + Y * 7; if (this.S.caps && this.S.caps[st]) return this.S.caps[st](K, X0, X1, Y, this);   // (a district's own ground: turf over grave earth)
    if (st === 'boards') { for (let a = X0, i = 0; a < X1; i++) { const L = min(X1 - a, 34 + floor(hash(i, sd) * 40)); K.slab(quad(a, Y, L, 5), WD.pale, { z: 13, bev: 1, h: 1.4, uv: (p, q) => [p, q], t: hash(i, sd, 3) - 0.6 }); a += L; } for (let a = X0 + 6; a < X1 - 6; a += 21) K.slab(quad(a, Y + 5, 8, 8), WD.oak, { z: 9, bev: 1.5, uv: () => [0, 0], t: hash(a, 5) - 0.7 }); K.tint((x, y) => (x >= X0 && x < X1 && y >= Y + 5 && y < Y + 13 && (x - X0 + 200 - 6) % 21 >= 8 ? -1.6 : 0)); }
    else if (st === 'setts') { for (let a = X0, i = 0; a < X1; i++) { let L = 9 + floor(hash(i, sd) ** 1.4 * 15); if (X1 - a - L < 7) L = X1 - a; const h = 7 + floor(hash(i, sd, 6) * 3); K.slab(quad(a, Y, L - 0.6, h), this.S.trim, { z: 9, bev: 1.4, h: 1.7, t: (hash(i, sd, 3) - 0.5) * 1.1 - 0.35 }); a += L; } K.stones(inRect(X0, Y + 6, w, 9), [X0, Y + 6, X1, Y + 15], this.S.near, { ch: [8, 9], cl: [12, 26], z: 5.5, seed: sd, tone: 0.7, calm: 0.5, gone: 0, roll: 0.6 }); }
    else { for (let a = X0, i = 0; a < X1; i++) { let L = 18 + floor(hash(i, sd) * 18); if (X1 - a - L < 12) L = X1 - a; K.slab(quad(a, Y, L, 9), this.S.trim, { z: 9, bev: 1.6, h: 2.4, t: (hash(i, sd, 3) - 0.5) * 0.9 - 0.15 }); a += L; } K.slab(quad(X0 + 1, Y + 9, w - 2, 3), this.S.trim, { z: 5, bev: 1.2, t: -1.1 }); }
    K.after.push((I) => { for (let x = max(0, X0); x < min(I.w, X1); x++) if (I.a(x, Y)) I.px(x, Y, EDGE(I.get(x, Y), x, Y)); }); }

  // ---- a flight of open stairs (its treads are where src/world.js treadDy sets his feet: 4 and 12 px down each tile)
  flight(K, f) {
    const { S } = this, { d, X, Y, n } = f, st = f.st || S.stair, L = n * TILE, s = (x) => (d > 0 ? x + 0.5 - X : X - x - 0.5), th = st === 'stone' ? 15 : 11, line = (x) => Y - s(x), top = (x) => Y - 4 - 8 * floor(s(x) / 8), B = d > 0 ? [X - 2, Y - L - 4, X + L + 2, Y + 20] : [X - L - 2, Y - L - 4, X + 2, Y + 20], free = (x, y) => !this.sol(x >> 4, y >> 4) || (f.before && f.before(x, y)), lowEnd = f.low ? -40 : 0;
    if (st === 'stone') {
      K.field(B, (x, y) => s(x) > lowEnd && s(x) < L && y >= top(x) && y < line(x) + th && free(x, y), (x, y) => 12 + (y < line(x) + 4 ? 1 : 0), STEP, { t: (x, y) => { const e = line(x) + 4, k = floor(s(x) / 8); return y < e ? (floor(s(x)) % 8 === 7 ? -1.6 : 0.1) + (y < top(x) + 5 ? -0.5 : 0) + (hash(k, X, 6) - 0.5) * 0.5 : y < e + 1 ? -1.6 : ((s(x) + 400) % 31 < 1 ? -1.5 : 0) + (hash(floor((s(x) + 400) / 31), X, 4) - 0.5) * 0.7 - 0.15; } });
      K.field(B, (x, y) => s(x) > lowEnd && s(x) < L + 3 && y >= line(x) + th - 5 && y < line(x) + th && free(x, y), (x, y) => 15 - abs(y + 0.5 - line(x) - th + 2.5) * 0.9, STEP, { t: 0.2 });
    } else if (st === 'iron') { for (const [a, b] of [[4, 11]]) K.field(B, (x, y) => s(x) > lowEnd && s(x) < L && y >= line(x) + a && y < line(x) + b && free(x, y), (x, y) => 9 - abs(y + 0.5 - line(x) - (a + b) / 2) * 0.35, M.iron, { t: (x) => ((s(x) + 400) % 16 < 1.6 ? 1.2 : 0) }); }
    else K.field(B, (x, y) => s(x) > lowEnd && s(x) < L && y >= line(x) - 1 && y < line(x) + th && free(x, y), (x, y) => 9 - abs(y + 0.5 - line(x) - 5) * 0.3, WD.oak, { uv: (x, y) => [s(x) * 1.41, y - line(x)], t: -0.2 });
    for (let k = f.low ? -4 : 0; k < n * 2; k++) { const x0 = d > 0 ? X + k * 8 : X - (k + 1) * 8, y = Y - 4 - 8 * k; if (y < -8) break; const nose = d > 0 ? [x0 - 2, 10] : [x0, 10];
      if (st === 'stone') { K.slab(quad(nose[0], y, nose[1], 4), S.trim, { z: 14, bev: 1.2, h: 1.8, t: (hash(k, X) - 0.5) * 0.7 }); }
      else if (st === 'iron') K.slab(quad(nose[0], y, nose[1], 3), M.iron, { z: 14, bev: 1, t: 0.5 }); else { K.slab(quad(nose[0], y, nose[1], 3), WD.pale, { z: 14, bev: 1, h: 1.4, uv: (a, b) => [a, b], t: hash(k, X) - 0.6 }); K.slab(quad(d > 0 ? x0 : x0 + 6, y + 3, 2, 6), WD.dark, { z: 10, bev: 0.8 }); }
      K.after.push((I) => { for (let x = nose[0]; x < nose[0] + nose[1]; x++) if (I.a(x, y)) I.px(x, y, st === 'iron' ? IR[hash(x, k) > 0.3 ? 5 : 4] : EDGE(I.get(x, y), x, y)); }); }
  }
  // what carries it, and its rail, on the wall behind him
  under(f) {
    const { d, X, Y, n } = f, st = f.st || this.S.stair, L = n * TILE, th = st === 'stone' ? 15 : 11, s = (x) => (d > 0 ? x + 0.5 - X : X - x - 0.5), line = (x) => Y - s(x), K = this.K, S = this.S, kind = this.unders[f.x + ',' + f.y] ?? f.under ?? S.under, x0 = d > 0 ? X : X - L, x1 = d > 0 ? X + L : X;
    if (kind === 'arches' || kind === 'wall') {
      const fy = new Float32Array(this.P.W); for (let x = max(0, x0); x < min(this.P.W, x1); x++) fy[x] = this.footUnder(x, line(x) + th); const holes = [], uz = f.uz || 0;   // (uz: this flight's masonry stands so far out before the wall's own arcade, with a back of its own in its arches)
      if (kind === 'arches') { const mod = 76; for (let a = 10; a + 40 < L; a += mod) { const w = min(mod - 16, L - a - 6), lo = d > 0 ? X + a : X - a - w, cx = lo + w / 2, F0 = this.footUnder(cx, line(cx) + th + 2), h = F0 - (d > 0 ? line(lo) : line(lo + w)) - th - 10; if (h > 26 && w > 30) holes.push({ cx, F0, w, h, G: arch(cx, F0, w, h, 0.7) }); } } for (const [cx, w, h, p = 0.5] of f.holes || []) { const F0 = this.footUnder(cx, line(cx) + th + 2); holes.push({ cx, F0, w, h, G: arch(cx, F0, w, h, p), p }); }
      const IN = (x, y) => x >= x0 && x < x1 && s(x) < L && y >= line(x) + th - 4 && y < fy[x] && !holes.some((q) => q.G(x, y));
      let yb = Y; for (let x = max(0, x0); x < min(this.P.W, x1); x++) yb = max(yb, fy[x]); K.stones(IN, [x0, Y - L, x1, yb], S.near, { ch: [10, 13], cl: [16, 28], z: uz - 1, seed: X + n, tone: 0.8, calm: 0.5, gone: 0, roll: 0.6 }); for (const q of holes) { if (uz) K.stones(q.G, [q.cx - q.w / 2 - 1, q.F0 - q.h - 1, q.cx + q.w / 2 + 1, q.F0], { ...S.wall, b: S.wall.b - 0.8 }, { ch: S.ch, cl: S.cl, z: uz - 10, seed: round(q.cx), tone: 0.7, gone: 0 }); ring(K, q.cx, q.F0, q.w, q.h, q.p || 0.7, 0, q.p ? 8 : 6, uz, q.p ? 14 : 11, S.trim); K.tint((x, y) => (q.G(x, y) ? -0.35 - 0.8 * clamp(1 - (y - q.F0 + q.h) / 46) - (x < q.cx - q.w / 2 + 7 ? 0.7 : 0) : 0)); }
      K.tint((x, y) => { if (!IN(x, y)) return 0; const e = y - line(x) - th; return e < 9 ? -0.9 * (1 - e / 9) : 0; });
    } else if (kind === 'corbels') { for (let a = 22; a < L; a += 32) { const x = d > 0 ? X + a : X - a, y = line(x) + th - 4; for (let j = 0; j < 3; j++) K.slab(quad(x - 7 + j, y + j * 6, 14 - j * 2, 6), S.trim, { z: 9 - j * 3, bev: 1.6, h: 2.2, t: -j * 0.3 }); }
    } else if (kind === 'posts') { for (let a = 40; a < L - 8; a += 74) { const x = d > 0 ? X + a : X - a, y = line(x) + th - 2, F0 = this.floorUnder(x, y + 4); if (F0 - y < 14 || F0 - y > 260 || (f.clear || []).some(([a0, a1]) => x > a0 && x < a1)) continue; K.timber(x, y, x, F0, 8, WD.oak, { sq: 1, z: 2, wob: 0.3 }); K.slab(quad(x - 6, F0 - 5, 12, 5), S.trim, { z: 5, bev: 1.6 }); if (F0 - y > 44) K.timber(x, y + 34, x + d * 26, line(x + d * 26) + th, 5, WD.dark, { sq: 1, z: 3, wob: 0.2 }); } }
    const rail = f.rail ?? S.rail, up = f.lift ?? S.lift ?? 0; if (rail === 'none') return; const hgt = 27, mt = rail === 'timber' ? WD.oak : S.metal || M.iron, w = rail === 'timber' ? 3.4 : 2; for (let a = f.low ? 12 - (rail === 'timber' ? 48 : 48) : 12; a < L; a += rail === 'timber' ? 16 : 24) { const x = d > 0 ? X + a : X - a; K.timber(x, line(x) + 2, x, line(x) - hgt, w, mt, { z: 8 + up, wob: 0, rough: 0, sq: rail === 'timber' ? 1 : 0 }); }
    const p = (a) => [d > 0 ? X + a : X - a, Y - a - hgt]; const a0 = f.low ? -44 : 6; K.timber(...p(a0), ...p(L - 2), rail === 'timber' ? 4.4 : 3, mt, { z: 11 + up, wob: 0, rough: 0, sq: 1, t: 0.9 }); if (rail === 'iron') K.timber(p(a0 + 2)[0], p(a0 + 2)[1] + 13, p(L - 4)[0], p(L - 4)[1] + 13, 1.8, mt, { z: 9 + up, wob: 0, rough: 0 });
    // a post at its foot and at its head: never half way, where it runs on through a floor
    for (const [a, fy] of [...(f.low ? [] : [[4, Y + 2]]), ...(f.high ? [] : [[L - 1, Y - L + 2]])]) { const [x, y] = p(a); K.timber(x, fy, x, y - 5, 6, mt, { z: 9 + up, wob: 0, rough: 0, sq: 1 }); K.slab(disc(x, y - 7, 4), rail === 'timber' ? WD.pale : mt, { box: [x - 5, y - 12, x + 5, y - 2], z: 12 + up, bev: 3, h: 4 }); }
  }
  // ---- the head of a gate that stands in a cross wall (its bar's `head`: src/areakit.js crossWall): the lintel, the foot of the leaf hanging in its slot when it has been drawn up (the leaf's own, tools/art/phobos/gates.mjs), and the shoe it comes down on
  gateHeads(K) { for (const b of this.bars || []) { if (!b.head) continue; const Y = b.y0 * TILE, tr = TRIM; let l = b.x0, r = b.x1; while (l > b.x0 - 2 && this.sol(l - 1, b.y0 - 1)) l--; while (r < b.x1 + 2 && this.sol(r + 1, b.y0 - 1)) r++; const X = l * TILE, X1 = (r + 1) * TILE, c = (b.x0 + b.x1 + 1) * TILE / 2;
    K.slab(quad(X - 3, Y - 15, X1 - X + 6, 15), tr, { z: 20, bev: 2.6, h: 4, t: (x) => ((round(x - X) + 290) % 29 < 1 ? -1.4 : 0) }); K.slab(quad(X - 5, Y - 19, X1 - X + 10, 5), tr, { z: 23, bev: 1.8, h: 2.6 }); if (b.kind === 'dark') continue;
    const F = (b.y1 + 1) * TILE, L = b.look && leafOf(b.look); K.slab(quad(c - 15, F, 30, 6), { ...M.iron, rim: undefined, b: 2.2 }, { z: 16, bev: 1.4 });
    K.after.push((I) => { for (let x = c - 13; x < c + 13; x++) for (let y = Y - 10; y < Y; y++) I.px(x, y, E.deep[y < Y - 8 || x < c - 11 ? 0 : 1]); if (L) for (let j = 0; j < 14; j++) for (let i = 0; i < L.w; i++) { const p = L.get(i, L.h - 14 + j); if (p >>> 24) I.px(c - (L.w >> 1) + i, Y - 9 + j, p); } for (let x = c - 11; x < c + 11; x++) { I.px(x, F + 2, E.iron[0]); I.px(x, F + 3, E.iron[1]); } }); } }
  // and on the wall behind, the way through it: a jamb each side, the dusk of the passage between
  gateReveals() { for (const b of this.bars || []) { if (!b.head) continue; const K = this.K, Y = b.y0 * TILE, F = (b.y1 + 1) * TILE, c = (b.x0 + b.x1 + 1) * TILE / 2, h = max(17, (b.x1 - b.x0 + 1) * 8 + 3); K.tint((x, y, z) => (y >= Y && y < F && abs(x + 0.5 - c) < h ? -1 - (abs(x + 0.5 - c) > h - 5 ? 0.6 : 0) : 0)); for (const s of [-1, 1]) for (let y = F, k = 0; y > Y; y -= 13, k++) { const t = max(Y, y - 13), w = k % 2 ? 8 : 12; K.slab(quad(s > 0 ? c + h : c - h - w, t, w, y - t - 0.4), TRIM, { z: 14, bev: 1.8, h: 2.6, t: (hash(k, c) - 0.5) * 0.7 - 0.5 }); } } }
  // ---- ledges he can jump up through. this.ledges['x0,y'] names a run's kind; else S.plat: timber, stone, slab (stone carried by what is painted under it), iron, chain
  plats(K) {
    for (const [y, x0, x1] of this.runs((x, y) => this.at(x, y) === T.PLAT && !this.mask(x, y))) { const kind = this.ledges[x0 + ',' + y] || this.S.plat; if (kind === 'own') continue; const X = x0 * TILE, X1 = (x1 + 1) * TILE, w = X1 - X, Y = y * TILE, wl = this.sol(x0 - 1, y), wr = this.sol(x1 + 1, y);
      if (kind === 'stone' || kind === 'slab') { for (let a = X - (wl ? 0 : 2), i = 0; a < X1 + (wr ? 0 : 2); i++) { let L = 20 + floor(hash(i, X) * 16); const e = X1 + (wr ? 0 : 2); if (e - a - L < 12) L = e - a; K.slab(quad(a, Y, L, 8), this.S.trim, { z: 14, bev: 1.6, h: 2.4, t: (hash(i, X, 3) - 0.5) * 0.8 }); a += L; } K.slab(quad(X + 1, Y + 8, w - 2, 4), this.S.trim, { z: 9, bev: 1.6, t: -0.8 }); }
      else if (kind === 'iron') { K.slab(quad(X - 1, Y, w + 2, 3), M.iron, { z: 14, bev: 1, t: 0.4 }); for (let a = X + 2; a < X1 - 2; a += 5) K.slab(quad(a, Y + 3, 2, 3), M.iron, { z: 10, bev: 0.8, t: -0.4 }); K.slab(quad(X - 1, Y + 6, w + 2, 3), M.iron, { z: 12, bev: 1, t: -0.4 }); }
      else { for (let a = X - (wl ? 0 : 2), i = 0; a < X1 + (wr ? 0 : 2); i++) { const L = min(X1 + (wr ? 0 : 2) - a, 30 + floor(hash(i, X) * 30)); K.slab(quad(a, Y, L, 5), WD.pale, { z: 14, bev: 1, h: 1.4, uv: (p, q) => [p, q], t: hash(i, X, 3) - 0.6 }); a += L; } for (let a = X + 5; a < X1 - 8; a += 20) K.slab(quad(a, Y + 5, 7, 6), WD.oak, { z: 11, bev: 1.4, uv: () => [0, 0], t: hash(a, 2) - 0.7 });}
      K.after.push((I) => { for (let x = max(0, X - 2); x < min(I.w, X1 + 2); x++) if (I.a(x, Y)) I.px(x, Y, kind === 'iron' ? IR[hash(x >> 1, Y) > 0.3 ? 5 : 4] : EDGE(I.get(x, Y), x, Y)); }); }
  }
  // what carries a ledge, on the wall behind: corbels, brackets, chains (a grating over a stair's well is carried by its floor)
  bearers() { for (const [y, x0, x1] of this.runs((x, y) => this.at(x, y) === T.PLAT && !this.mask(x, y))) { const kind = this.ledges[x0 + ',' + y] || this.S.plat, X = x0 * TILE, X1 = (x1 + 1) * TILE, w = X1 - X, Y = y * TILE, K = this.K; if (this.sol(x0 - 1, y) && this.sol(x1 + 1, y) || kind === 'bare' || kind === 'boards' || kind === 'own' || kind === 'slab') continue;
      if (kind === 'stone') { const m = max(2, round(w / 44)); for (let i = 0; i < m; i++) { const c = X + (w * (i + 0.5)) / m; for (let j = 0; j < 3; j++) K.slab(quad(c - 6 + j, Y + 11 + j * 6, 12 - j * 2, 6), this.S.trim, { z: 9 - j * 3, bev: 1.6, h: 2.2, t: -0.4 - j * 0.3 }); } }
      else if (kind === 'chain' || kind === 'iron') { if (!this.runEnds(x0, x1, y)) this.chains(X, X1, Y); }
      else for (const [c, s] of w > 40 ? [[X + 8, 1], [X1 - 8, -1]] : [[X + w / 2, 1]]) { K.timber(c, Y + 4, c, Y + 36, 5, WD.oak, { sq: 1, z: 1, wob: 0.2 }); K.timber(c, Y + 33, c + s * 20, Y + 6, 5, WD.oak, { sq: 1, z: 4, wob: 0.2, bow: s * 2 }); } } }
  runEnds(x0, x1, y) { const on = (x) => [T.SOLID, T.UP, T.DOWN].includes(this.at(x, y)); return on(x0 - 1) || on(x1 + 1); }   // held at an end by a floor or a stair's head
  chains(X, X1, Y) { for (const x of [X + 5, X1 - 6]) { const y0 = this.ceilOver(x, Y - 2); chain(this.K, x, max(0, y0), Y); } }
  // ---- a doorway in an end wall: the dark way through, its jamb, lintel and hood. The leaf is the game's (src/doors.js)
  doorway(K, d) {
    const west = d.x <= 0, W = this.P.W, fy = d.y + d.h, X = (a, w = 1) => (west ? a : W - a - w), S = this.S, H = 72, top = fy - H, dark = E.deep || [ST[0], ST[0], ST[1]]; const lo = this.sol(west ? 1 : this.w - 2, floor((top - 9) / TILE));
    K.erase(inRect(X(0, 16), top, 16, H), [0, top, W, fy]); K.glow(inRect(X(0, 16), top, 16, H), [X(0, 16), top, X(0, 16) + 15, fy - 1], (x, y) => { const a = west ? x : W - 1 - x; return dark[y >= fy - 4 ? 2 : y < top + 3 || a < 9 ? 0 : 1]; });
    K.slab(quad(X(16, 7), top, 7, H), S.trim, { z: 10, bev: 2, h: 3, t: (a, b) => ((b - top) % 18 === 17 ? -1.5 : 0) }); K.slab(quad(X(15, 10), fy - 10, 10, 10), S.trim, { z: 14, bev: 2, h: 3 }); K.slab(quad(X(15, 9), fy - 14, 9, 4), S.trim, { z: 12, bev: 1.6 }); K.slab(quad(X(15, 10), top, 10, 6), S.trim, { z: 14, bev: 1.8, h: 2.4 });
    K.slab(quad(X(0, 28), top - 9, 28, 9), S.trim, { z: 17, bev: 2, h: 2.8, t: (a) => ((west ? a : W - 1 - a) === 13 ? -1.6 : 0) });
    if (!lo) { const cx = west ? 0 : W, cy = top - 9, R0 = 14, R1 = 22; K.field([cx - R1 - 1, cy - R1 - 1, cx + R1 + 1, cy], (x, y) => { const q = hypot(x + 0.5 - cx, y + 0.5 - cy); return y < cy && q < R1 && q >= R0; }, (x, y) => { const q = hypot(x + 0.5 - cx, y + 0.5 - cy); return 13 + min(q - R0, R1 - q, 2); }, S.trim, { t: (x, y) => { const a = (atan2(cy - y, abs(x + 0.5 - cx)) / (PI / 2)) * 4; return a % 1 < 0.1 ? -1.5 : floor(a) % 2 ? 0.2 : -0.3; } }); K.field([cx - R0, cy - R0, cx + R0, cy], (x, y) => y < cy && hypot(x + 0.5 - cx, y + 0.5 - cy) < R0, () => 4, C.deep, {}); }
  }
  // ---- done: the pictures, and what the game shows alive in them
  back() { this.gateReveals(); for (const f of this.flights) this.under(f); this.bearers(); this.K.put('back', { moon: this.S.moon }); for (const f of this.late) f(); return this; }
  // what each candle of the room lights, kept apart from the picture: a patch for the wall behind and one for the masonry,
  // laid over them while it burns (tools/bake_rooms.mjs, src/enemies.js drawPools)
  pools() { const R = 104, out = [], { P } = this; for (const e of this.r.ents.filter((q) => q.type === 'candle')) { const l = { in: this.storey(e.x, e.y - 30), x: e.x, y: e.y - 32, z: 26, r: 98, k: 1.25, key: 1, rake: 1 }, p = { at: [e.x, e.y] };
      for (const [k, K] of [['back', this.K], ['tiles', this.T]]) { const bx = [max(0, round(e.x) - R), max(0, round(l.y) - R), min(P.W, round(e.x) + R), min(P.H, round(l.y) + R)], o = { moon: this.S.moon, box: bx }, A = K.shine(o), Z = K.shine({ ...o, lamps: [...P.lamps, l] }), I = new Img(A.w, A.h), L = P[k]; let any = 0;
        for (let y = 2; y < A.h - 2; y++) for (let x = 2; x < A.w - 2; x++) { const q = y * A.w + x; if (Z.d[q] !== A.d[q] && Z.d[q] && L.get(x + bx[0], y + bx[1]) === A.d[q]) { I.d[q] = Z.d[q]; any++; } } if (any > 40) { const b = I.bounds(), [x0, y0, x1, y1] = Array.isArray(b) ? b : [b.x0 ?? b.x, b.y0 ?? b.y, b.x1 ?? b.x + b.w - 1, b.y1 ?? b.y + b.h - 1]; p[k] = { img: I.crop(x0, y0, x1 - x0 + 1, y1 - y0 + 1), x: bx[0] + x0, y: bx[1] + y0 }; } }
      if (p.back || p.tiles) out.push(p); } return out; }
  done(o = {}) { const { P } = this; return { pools: this.pools(), back: P.back, tiles: P.tiles, front: P.front, lights: P.lights, hearths: this.hearths.length ? this.hearths : undefined, air: Object.keys(this.air).length ? this.air : undefined, ...o }; }
}

// ================================================================ pieces of wall (K the back's Town, in room px)
// a chain hanging plumb from y0 to y1: links face on and edge on by turns
export function chain(K, x, y0, y1, o = {}) { const c = o.big ? 7 : 5; K.after.push((I) => { for (let y = round(y0), i = 0; y < y1; i++) { if (o.big) { if (i % 2) { for (let j = 0; j < c && y + j < y1; j++) { I.px(x, y + j, IR[j < 2 ? 4 : 3]); I.px(x + 1, y + j, IR[1]); } y += c - 1; } else { for (let j = 0; j < 7 && y + j < y1; j++) for (let k = -2; k <= 3; k++) { const e = j === 0 || j === 6; if (e ? k > -2 && k < 3 : k === -2 || k === -1 || k === 2 || k === 3) I.px(x + k, y + j, IR[e ? (j ? 2 : 5) : k < 0 ? (k === -1 ? 2 : 4) : k === 3 ? 1 : 3]); } y += 6; } } else { if (i % 2) { for (let j = 0; j < 4 && y + j < y1; j++) I.px(x, y + j, IR[j ? 3 : 4]); y += 3; } else { for (let j = 0; j < 5 && y + j < y1; j++) for (const k of j === 0 || j === 4 ? [0] : [-1, 1]) I.px(x + k, y + j, IR[k < 0 || !j ? 4 : 2]); y += 4; } } } }); }
// an engaged pier from the floor to its capital: base, shaft in drums, cap
export function pier(K, cx, y0, y1, w = 14, o = {}) { const z = o.z ?? 2, mt = o.mt || TRIM, h = w / 2; K.stones(inRect(cx - h, y0, w, y1 - y0), [cx - h, y0, cx + h, y1], mt, { ch: [16, 22], cl: [w, w], z: z + 2, seed: round(cx + y0), roll: 0, gone: 0, tone: 0.7, calm: 0.2, jit: 0.4 }); if (o.round) K.tint((x, y) => (abs(x + 0.5 - cx) < h && y >= y0 && y < y1 ? 0.7 * sqrt(1 - ((x + 0.5 - cx) / h) ** 2) - 0.5 : 0));
  if (o.cap !== false) { K.slab([[cx - h - 6, y0], [cx + h + 6, y0], [cx + h + 1, y0 + 13], [cx - h - 1, y0 + 13]], mt, { z: z + 7, bev: 2.4, h: 3 }); K.slab(quad(cx - h - 8, y0 - 6, w + 16, 6), mt, { z: z + 10, bev: 1.8, h: 2.4 }); K.slab(quad(cx - h - 2, y0 + 13, w + 4, 3), mt, { z: z + 6, bev: 1.4 }); }
  if (o.base !== false) { K.slab(quad(cx - h - 5, y1 - 13, w + 10, 13), mt, { z: z + 8, bev: 2.4, h: 3.2 }); K.slab(quad(cx - h - 2, y1 - 18, w + 4, 5), mt, { z: z + 6, bev: 1.8 }); } }
// a pointed arch in the wall: its ring of voussoirs, and what is seen through or in it (o.in: 'deep' a niche, 'dark' a way off)
export function bay(K, cx, foot, w, h, o = {}) { const p = o.p ?? 0.62, G = arch(cx, foot, w, h, p), z = o.z ?? 0; if (o.in === 'dark') K.glow(G, [cx - w / 2 - 1, foot - h - 1, cx + w / 2 + 1, foot - 1], (x, y) => ST[y > foot - 5 ? 1 : 0], z - 12); else if (o.in !== 'none') { K.erase(G, [cx - w / 2 - 1, foot - h - 1, cx + w / 2 + 1, foot]); K.stones(G, [cx - w / 2 - 1, foot - h - 1, cx + w / 2 + 1, foot], o.mt || C.deep, { ch: [10, 12], cl: [16, 26], z: z - 9, seed: round(cx + foot), tone: 0.7, calm: 0.5, gone: 0 }); K.tint((x, y) => (G(x, y) ? -0.5 * clamp(1 - (y - foot + h) / (h * 0.5)) + (x < cx ? -0.3 : 0.1) : 0)); }
  ring(K, cx, foot, w, h, p, 0, o.ring ?? 7, z + 3, o.vous ?? 15, o.trim || TRIM); if (o.outer !== false) ring(K, cx, foot, w, h, p, o.ring ?? 7, (o.ring ?? 7) + 4, z, o.vous ?? 15, o.trim || TRIM); return G; }
// a vault carried between two piers: the wall over the arch, and the arch's own ring, seen from under
export function vault(K, x0, x1, spring, crown, top, o = {}) { const c = (x0 + x1) / 2, r = o.rib ?? 14, a = (x1 - x0) / 2 - (o.round ? r * 0.7 : 0), h = spring - crown, roll = min(5, r * 0.36), z = o.z ?? 4, sp = o.springer ?? 24, TR = o.trim || TRIM;
  const Y = (x) => { const u = clamp(abs(x + 0.5 - c) / a); return o.round ? spring - h * sqrt(1 - u * u) : spring - h * (1 - u ** 1.9); }, slope = (x) => { const u = clamp(abs(x + 0.5 - c) / a, 0.02, 0.985); return hypot(1, o.round ? (h / a) * (u / sqrt(1 - u * u)) : ((h * 1.9) / a) * u ** 0.9); }, d = (x, y) => { if (!o.round) return (Y(x) - y - 0.5) / slope(x); const u = (x + 0.5 - c) / a, v = (spring - y - 0.5) / h; return (u * u + v * v - 1) / (2 * hypot(u / a, v / h) + 1e-6); };   // how deep in the rib, square to its curve
  const arc = [0]; for (let x = x0; x < x1; x++) arc.push(arc[arc.length - 1] + slope(x)); const joint = (x) => { const q = arc[clamp(floor(x) - floor(x0), 0, arc.length - 1)] / 17; return [q % 1, floor(q)]; };
  K.stones((x, y) => x >= x0 && x < x1 && y >= top && d(x, y) >= r - 1, [x0, top, x1, spring], o.mt || WALL, { ch: o.ch || [11, 14], cl: o.cl || [18, 32], z: z - 6, seed: round(x0 + spring), tone: 0.6, calm: 0.7, gone: 0 });
  const bx = [x0, crown - r - 1, x1, spring], inn = (x, y) => x >= x0 && x < x1 && y < spring;
  K.field(bx, (x, y) => { const q = d(x, y); return inn(x, y) && q >= roll && q < r; }, (x, y) => { const q = d(x, y); return z + 1 + min(2, (q - roll) * 0.9, (r - q) * 0.9); }, TR, { t: (x, y) => { const [j, i] = joint(x); return (y > spring - sp ? ((spring - y) % 12 < 1 ? -1.4 : 0) : j < 0.07 ? -1.5 : (hash(i, floor(x0), 5) - 0.5) * 0.7) - 0.25; } });
  K.field(bx, (x, y) => { const q = d(x, y); return inn(x, y) && q >= 0 && q < roll; }, (x, y) => { const q = d(x, y) - roll / 2; return z + 3 + sqrt(max(0, (roll / 2) ** 2 - q * q)) * 0.9; }, TR, { t: -0.1 });
  K.tint((x, y) => { if (x < x0 || x >= x1 || y > spring + (o.stop ?? 30)) return 0; const q = -d(x, y); return q >= 0 && q < 13 ? -1.1 * (1 - q / 13) : 0; }); return Y; }
// a timber ceiling: a wall plate, joists end on, tie beams on posts with braces. xs the posts' middles
export function beams(K, x0, x1, y, xs = [], o = {}) { const f = o.foot, gaps = o.gaps || [], cut = (x, w = 0) => gaps.some(([a, b]) => x + w > a - 8 && x < b + 8); { let a = x0; for (const [g0, g1] of [...gaps, [x1 + 8, 0]]) { if (g0 - 8 > a) K.timber(a, y + 5, g0 - 8, y + 5, 10, M.oak, { sq: 1, z: 10, wob: 0, rough: 0.02 }); a = g1 + 8; } for (const [g0, g1] of gaps) for (const x of [g0 - 5, g1 + 5]) K.slab(quad(x - 5, y, 10, 20), M.oak, { z: 13, bev: 2, h: 2.4, uv: (a, b) => [b, a] }); } for (let x = x0 + 5, i = 0; x < x1 - 8; x += 19, i++) if (!cut(x, 8)) K.slab(quad(x, y + 10, 8, 8), M.oakD, { z: 6, bev: 1.6, uv: () => [0, 0], t: hash(i, x0) - 0.4 }); K.tint((a, b) => (a >= x0 && a < x1 && b >= y + 10 && b < y + 26 && !cut(a) ? -0.8 : 0));
  for (const p of xs) { if (f) { K.timber(p, y + 10, p, f, 10, M.oak, { sq: 1, z: 8, wob: 0.2, rough: 0.04 }); K.slab(quad(p - 8, f - 7, 16, 7), TRIM, { z: 12, bev: 2 }); } for (const s of [-1, 1]) K.timber(p + s * 3, y + 44, p + s * 32, y + 12, 6, M.oak, { sq: 1, z: 9, wob: 0.2, bow: s * 3 }); } }
export { worn, Town, M, ST, OAK, IR, GD, BZ, E, F, A, Img, hash, rng, clamp, vnoise, lerp, inPoly, quad, disc, inRect, arch, ring, stand, TILE, C, string, quoins, loop, lancet, still };
