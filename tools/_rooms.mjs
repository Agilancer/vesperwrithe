// Every room of the game, built, for the checkers and the room tools (node reads them: they are pure data).
import { GOODS } from '../src/encounters/goods.js';
import { ROOMS, T, TILE } from '../src/rooms.js';
import { AREAS, SPHERES, CW, CH, roomLv } from '../src/castle.js';
import '../src/phobos.js';
import '../src/woods.js';
import '../src/town.js';
import { KINDS } from '../src/foes/index.js';
import { ZOMBIES } from '../src/state.js';
export { ROOMS, T, TILE, AREAS, SPHERES, CW, CH, roomLv, KINDS, ZOMBIES };
export const built = (r) => { r.at(0, 0); return r; };
export const areaOf = (r) => r.area || r.theme || r.id;
export const roomsOf = (area) => Object.values(ROOMS).filter((r) => areaOf(r) === area).map(built);
export const allRooms = () => Object.values(ROOMS).map(built);
// how a kind is stood: on its feet, in the air, from a soffit, up out of earth, or only where it is placed
export const wayOf = (k) => { const K = KINDS[k]; if (!K) return ZOMBIES[k] ? 'ground' : null; return K.spawn === 'ceiling' ? 'ceiling' : K.fly || K.spawn === 'air' || K.spawn === 'wave' ? 'air' : K.spawn === 'earth' ? 'earth' : 'ground'; };
const SHOOT = /bow|archer|lobber|adept|magus|mage|witch|acolyte|necromancer|scribe|alchemist|cantor|augur|weaver|javelin|spit|bubbler|chorister|caster|gunner|thrower|slinger/, QUICK = /hound|wolf|knife|snatch|runner|^rat$|cat$|crow|flitter|bat$|hopper|flea|imp$|gremlin|stag|boar|charger|rider/;
export const shoots = (k) => { const K = KINDS[k]; return !!K && (SHOOT.test(k) || (!!K.shots && wayOf(k) === 'ground')); };
export const quick = (k) => { const K = KINDS[k]; return !!K && (QUICK.test(k) || !!K.agile); };
export const elite = (k) => { const K = KINDS[k]; return !!K && (K.hp >= 40 || (K.rare || 0) >= 0.4 || !!K.elite || (K.spawn === 'place' && K.hp >= 30)); };
// the ways into a room: where he stands as he comes in (tiles), which way he looks, and the view he has of it (tiles)
export function waysOf(r) {
  const out = [], at = (x, y) => r.at(x, y), floor = (x, y) => { for (let yy = Math.max(1, y); yy < r.h; yy++) if (at(x, yy) !== T.AIR) return yy; return r.h - 1; };
  const view = (x, y) => { const w = Math.min(40, r.w), h = Math.min(22, r.h), x0 = Math.max(0, Math.min(r.w - w, x - 20)), y0 = Math.max(0, Math.min(r.h - h, Math.round(y - 14.5))); return [x0, y0, x0 + w, y0 + h]; };
  for (const d of r.doors || []) { const y = Math.round((d.y + d.h) / TILE), west = d.x + d.w / 2 < (r.w * TILE) / 2, x = Math.round((d.x + d.w / 2) / TILE); out.push({ k: 'door', x, y, dir: west ? 1 : -1, to: d.to, view: view(x, y) }); }
  for (const l of r.links || []) if (l.dir === 'N' || l.dir === 'S') {   // (out: a way that is only fallen through: he goes out by it, and nobody comes up it)
    const hx = l.i * CW + l.hx + 2, y = l.dir === 'N' ? floor(hx, 1) : r.h - 2; out.push({ k: l.dir === 'N' ? 'hatch' : 'trap', x: hx, y, dir: 0, to: l.to, view: view(hx, y), ...(l.drop && l.dir === 'S' ? { out: 1 } : {}) }); }
  return out;
}
// where the flight under each hatch lets him off: down it from the hatch to its foot (tiles)
export function feetOf(r) {
  const at = (x, y) => r.at(x, y), out = []; for (const w of waysOf(r)) { if (w.k !== 'hatch') continue; let s = null; for (let y = 0; y < 6 && !s; y++) for (let d = 0; d <= 8 && !s; d++) for (const x of [w.x + d, w.x - d]) if (at(x, y) === T.UP || at(x, y) === T.DOWN) { s = [x, y]; break; } if (!s) continue;
    let [x, y] = s; const k = at(x, y), d = k === T.DOWN ? 1 : -1; while (y + 1 < r.h && at(x + d, y + 1) === k) { x += d; y++; } out.push({ k: 'foot', x: x + d, y: y + 1, dir: d, to: w.to }); } return out;
}
// can (x, y) (a foe's chest) see (tx, ty): nothing solid on the line
export function sees(r, x, y, tx, ty) { const n = Math.ceil(2 * Math.hypot(tx - x, ty - y)); for (let i = 1; i < n; i++) if (r.at(Math.floor(x + ((tx - x) * i) / n), Math.floor(y + ((ty - y) * i) / n)) === T.SOLID) return false; return true; }
// where a man can stand: a floor or a ledge with three clear rows over it, dry, off a stair's steps and its feet
export function standIn(r) {
  const at = (x, y) => r.at(x, y), slope = (x, y) => at(x, y) === T.UP || at(x, y) === T.DOWN, wet = (x, y) => (r.liquids || []).some((l) => l.look !== 'sunk' && x >= l.x0 && x <= l.x1 && y >= l.y0 - 1 && y <= l.y1 + 1);
  const near = r.area === 'woods' ? 0 : 2, byStair = (x, y) => { for (let d = -near; d <= near; d++) if (slope(x + d, y - 1) || slope(x + d, y)) return true; return false; };
  const lid = new Set((GOODS[r.id] || []).flatMap(([x0, x1, y]) => Array.from({ length: x1 - x0 + 1 }, (_, i) => x0 + i + ',' + y))), clear = (x, y) => at(x, y) === T.AIR || lid.has(x + ',' + y);   // (he stands before a table, not under it)
  return (x, y) => x > 0 && x < r.w - 1 && y >= 4 && y < r.h && (at(x, y) === T.SOLID || at(x, y) === T.PLAT) && clear(x, y - 1) && clear(x, y - 2) && clear(x, y - 3) && at(x, y - 4) !== T.SOLID && !wet(x, y) && !byStair(x, y);
}
// every stretch of standing room: { y, a, b }
export function runsOf(r, stand = standIn(r)) { const out = []; for (let y = 4; y < r.h; y++) for (let x = 1, a = -1; x < r.w; x++) { const ok = x < r.w - 1 && stand(x, y); if (ok && a < 0) a = x; else if (!ok && a >= 0) { if (x - a >= 3) out.push({ y, a, b: x - 1 }); a = -1; } } return out; }
// the foes of a room as they stand when he comes in: [{ kind, x, y (tiles), s }]
export function foesOf(r) { return [...(r.spawns || []), ...(r.ents || []).filter((e) => e.type === 'foe')].map((s) => ({ kind: s.kind, x: (s.x - 8) / TILE, y: s.y / TILE, s })); }
