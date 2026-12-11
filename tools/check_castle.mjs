// Walks every generated room the way the hero can move and reports any doorway or hatch that cannot be reached from
// the others:  node tools/check_castle.mjs
// A stand is a tile column with floor under it and four tiles of headroom (he is 54 px tall). From a stand he can walk,
// step onto a slope, drop off an edge, and jump up to 4 tiles (8 with the Raven Step) and some 6 tiles across.
import { ROOMS, T } from '../src/rooms.js';
import { AREAS } from '../src/castle.js';

const floorT = (t) => t === T.SOLID || t === T.PLAT || t === T.UP || t === T.DOWN;
const passT = (t) => t !== T.SOLID;
function check(r, raven) {
  const W = r.w, H = r.h, at = (x, y) => (y >= H ? T.AIR : r.at(x, y));
  const stand = (x, y) => x >= 0 && x < W && y >= 1 && y <= H - 1 && floorT(at(x, y)) && passT(at(x, y - 1)) && passT(at(x, y - 2)) && passT(at(x, y - 3)) && (y < 4 || passT(at(x, y - 4)));
  const free = (x0, x1, y0, y1) => { for (let y = Math.max(0, y0); y <= y1; y++) for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) if (!passT(at(x, y))) return false; return true; };
  const drop = (x, y) => { for (let yy = y; yy < H; yy++) if (stand(x, yy)) return yy; return -1; };
  const up = raven ? 8 : 4;
  const reach = (sx, sy) => {
    const seen = new Set([sx + ',' + sy]), q = [[sx, sy]];
    while (q.length) {
      const [x, y] = q.pop(), push = (a, b) => { const k = a + ',' + b; if (b >= 0 && !seen.has(k)) { seen.add(k); q.push([a, b]); } };
      for (const d of [-1, 1]) {
        const nx = x + d; if (nx < 0 || nx >= W) continue;
        if (stand(nx, y)) push(nx, y);
        else if (stand(nx, y - 1) && (at(nx, y - 1) === T.UP || at(nx, y - 1) === T.DOWN || at(x, y) === T.UP || at(x, y) === T.DOWN)) push(nx, y - 1);
        else if (passT(at(nx, y - 1)) && passT(at(nx, y - 2)) && passT(at(nx, y - 3))) { const f = drop(nx, y + (at(nx, y) === T.PLAT ? 1 : 0)); if (f >= 0) push(nx, f); }
      }
      if (at(x, y) === T.PLAT) { const f = drop(x, y + 1); if (f >= 0) push(x, f); }   // down through a ledge
      for (let ty = y - up; ty <= y + 6; ty++) for (let tx = x - 6; tx <= x + 6; tx++) {
        if ((tx === x && ty === y) || !stand(tx, ty)) continue;
        if (ty < y) { if (free(x, x, ty - 4, y - 1) && free(x, tx, ty - 4, ty - 1)) push(tx, ty); }
        else if (free(x, tx, y - 4, y - 1) && free(tx, tx, y - 4, ty - 1)) push(tx, ty);
      }
    }
    return seen;
  };
  // every way in and out of the room: where he arrives, and how to tell he can leave by it
  const ways = [];
  for (const l of r.links) {
    const f = l.j * 17 + l.f, hx = l.i * 30 + l.hx;
    if (l.dir === 'W') ways.push({ l, in: [1, f], out: (S) => S.has('1,' + f) || S.has('2,' + f) });
    else if (l.dir === 'E') ways.push({ l, in: [W - 2, f], out: (S) => S.has(W - 2 + ',' + f) || S.has(W - 3 + ',' + f) });
    else if (l.dir === 'N') ways.push({ l, in: [hx + 2, drop(hx + 2, 2)], out: (S) => { for (let x = hx; x <= hx + 5; x++) for (let y = 0; y <= (raven ? 6 : 2); y++) if (S.has(x + ',' + y) && free(x, x, 0, y - 1)) return true; return false; } });
    else ways.push({ l, in: [hx + 2, H - 2], out: (S) => { for (let x = hx; x <= hx + 5; x++) if (S.has(x + ',' + (H - 2))) return true; return false; } });
  }
  const bad = [];
  if (process.env.DEBUG === r.id) for (const a of ways) { const S = reach(...a.in); console.log(a.l.dir + a.l.j, a.in, [...S].join(' ')); }
  for (const a of ways) { if (a.in[1] < 0) { bad.push(a.l.dir + ' lands nowhere'); continue; } const S = reach(...a.in); for (const b of ways) if (b !== a && !b.out(S)) bad.push(a.l.dir + a.l.i + ',' + a.l.j + ' -> ' + b.l.dir + b.l.i + ',' + b.l.j); }
  return bad;
}
let n = 0, fails = 0;
for (const A of AREAS) for (const r of A.rooms) {
  if (r.kind === 'vest' || r.kind === 'secret') continue;   // their gates are meant to stop him
  n++; const bad = check(r, A.k >= 5);
  if (bad.length) { fails++; if (fails <= 25) console.log(r.id, r.kind, r.cw + 'x' + r.ch, (r.cellKind || []).join(','), bad.slice(0, 4).join(' | ')); }
}
console.log(n, 'rooms checked,', fails, 'with a way he cannot reach');
process.exit(fails ? 1 : 0);
