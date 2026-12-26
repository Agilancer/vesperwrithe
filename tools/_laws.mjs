// The laws of a room's foes (docs/GAMEPLAY_BIBLE.md, sections 1 and 3), as tests: faultsOf(r) lists every one the room breaks.
// tools/check_muster.mjs reports them; tools/muster.mjs drafts by them.
import { T, KINDS, ZOMBIES, wayOf, shoots, quick, elite, waysOf, feetOf, sees, standIn, foesOf } from './_rooms.mjs';
export const FOOT = 9;   // tiles kept clear of the foot of the flight that brings him down from a hatch (a quick or flying foe: 12)
export const HUSH = 15, HUSH_SMALL = 11, FAST = 16, SHOT = 22;   // tiles kept quiet in from a way (a room a screen wide: SMALL), off a quick or flying foe, and off a shooter who can see it
const PACK = /^(rat|hound|starveling|chatterskull|thornling|dustdevil|gearspider|grub|cherub|walker|drowned)$/;
export const RESTS = new Set(['save', 'warp', 'npc', 'folk']);
const FIELD = { road: [18, 44], hall: [14, 57] };   // where a lord waits in the open: nobody else stands on his ground till he is dead
export const screensOf = (r) => (r.w * r.h) / 1000;
// a rest: a font's or a ring's closet, the calm before a lord, or what the book calls one
export function restful(r) {
  if (r.restful || r.kind === 'boss' || (r.area === 'bellmourn' && r.id !== 'bellmourn_gate')) return true;
  if ((r.ents || []).some((e) => e.type === 'boss')) return true;
  if (screensOf(r) < 2.1 && (r.ents || []).some((e) => RESTS.has(e.type))) return true;
  return false;
}
const near = (w, f) => { const dx = Math.abs(f.x - w.x), dy = Math.abs(f.y - w.y); return { dx, dy, ahead: w.dir === 0 || Math.sign(f.x - w.x) === w.dir }; };
// what is wrong with a foe standing here, whoever else is in the room: the ways in, and the ground under him
export function placeFaults(r, f, ways = waysOf(r).filter((w) => !w.out), stand = standIn(r)) {
  const out = [], w = wayOf(f.kind), hush = r.w <= 40 ? HUSH_SMALL : HUSH; if (!w) return ['no such kind'];
  const X = Math.round(f.x), Y = Math.round(f.y);
  if (KINDS[f.kind] && (KINDS[f.kind].was || KINDS[f.kind].family) === 'merfolk') { if (!(r.liquids || []).some((l) => X >= l.x0 && X <= l.x1)) out.push('is a thing of the water, and there is none here'); }
  else if (f.kind === 'ferryman') { if (!(r.gins || []).some((g) => g.ferry && X >= g.x && X < g.x + g.w + (g.dx || 0) && Math.abs(Y - g.y) <= 1)) out.push('has no barge of his own under him'); }
  else if (w === 'ground' || w === 'earth') { if (!stand(X, Y)) out.push('has no floor to stand on (or stands on a stair, in water, or under a low roof)'); }
  else if (w === 'air') { if (r.at(X, Y) === T.SOLID || r.at(X, Y - 1) === T.SOLID) out.push('flies in the stone'); }
  else if (w === 'ceiling') { if (r.at(X, Y - 1) !== T.SOLID) out.push('hangs from nothing'); }
  const sleeps = f.s && f.s.opt && f.s.opt.perch;   // (still on its bough till he is under it: a man who drops in from over it finds it asleep)
  for (const a of ways) {
    if (sleeps && a.k === 'hatch') continue; const { dx, dy } = near(a, f), row = w === 'ceiling' ? Y + 4 : Y;
    if (f.kind === 'livingstair' && dx >= 10) continue;   // (a stair till he is on it or past it)
    if (Math.abs(row - a.y) <= 7 && dx < hush) out.push(`stands ${Math.round(dx)} tiles from the ${a.k} at ${a.x},${a.y}`);
    else if ((quick(f.kind) || w === 'air') && Math.hypot(dx, dy) < (r.w <= 40 ? 13 : FAST)) out.push(`is quick, ${Math.round(Math.hypot(dx, dy))} tiles from the ${a.k} at ${a.x},${a.y}`);
    if (shoots(f.kind) && Math.hypot(dx, dy) < (r.w <= 40 ? 14 : SHOT) && sees(r, f.x + 0.5, f.y - 2.5, a.x + (a.dir || 0) * 1.5 + 0.5, a.y - 1.8)) out.push(`shoots at the ${a.k} at ${a.x},${a.y}`);
  }
  for (const a of feetOf(r)) { const { dx, dy } = near(a, f), row = w === 'ceiling' ? Y + 4 : Y; if (sleeps) continue; if (Math.abs(row - a.y) <= 3 && dx < (quick(f.kind) || w === 'air' ? 12 : FOOT)) out.push(`stands ${Math.round(dx)} tiles from the foot of the stair at ${a.x},${a.y}, where the hatch from ${a.to} lets him down`); }
  for (const e of r.ents || []) if (RESTS.has(e.type) && Math.abs(e.x / 16 - f.x) < 11 && Math.abs(e.y / 16 - f.y) <= 6) out.push(`stands by a ${e.type}`);
  return out;
}
export const firstView = (r) => (screensOf(r) >= 3 ? 4 : 3);   // how many foes the first view of a room may hold
const seen = (v, f) => f.x >= v[0] && f.x < v[2] && f.y >= v[1] && f.y <= v[3] + 1;
export function faultsOf(r) {
  const out = [], F = foesOf(r), ways = waysOf(r).filter((w) => !w.out), S = screensOf(r), stand = standIn(r); if (r.kind === 'boss') return out;
  const special = (f) => /^(procession_|vigil_)/.test(f.kind) || (KINDS[f.kind] && KINDS[f.kind].room);
  for (const f of F) if (!special(f) && !(f.s && f.s.type === 'foe')) for (const x of placeFaults(r, f, ways, stand)) out.push(`${f.kind} at ${f.x},${f.y} ${x}`);
  // no cluster in the first view
  for (const a of ways) { const V = F.filter((f) => f.kind !== 'livingstair' && seen(a.view, f) && !(a.k === 'hatch' && f.s && f.s.opt && f.s.opt.perch)), most = firstView(r), close = V.filter((f) => Math.abs(f.x - a.x) < 20 && Math.abs(f.y - a.y) <= 8); if (V.length > most) out.push(`${V.length} foes in the first view from the ${a.k} at ${a.x},${a.y}`); if (close.length > 1 && r.w > 40) out.push(`${close.length} foes within 20 tiles of the ${a.k} at ${a.x},${a.y}`); }
  if (!restful(r)) {
    const least = S >= 6 ? 5 : S >= 4 ? 4 : S >= 3 ? 3 : S >= 1.9 ? 2 : 0; if (F.length < least) out.push(`${F.length} foe${F.length === 1 ? '' : 's'} in ${S} screens`);
    // no long stretch of a big room with nobody
    if (S >= 3) { const W = r.w, H = r.h; for (let y = 0; y < H; y += 25) for (let x = 0; x < W; x += 40) { const box = [x - 12, y - 6, x + 52, y + 31]; if (!F.some((f) => f.x >= box[0] && f.x <= box[2] && f.y >= box[1] && f.y <= box[3])) { let floors = 0; for (let yy = y; yy < Math.min(H, y + 25); yy++) for (let xx = x; xx < Math.min(W, x + 40); xx++) if (stand(xx, yy)) floors++; if (floors > 24 && !(FIELD[r.id] && x < FIELD[r.id][1])) out.push(`nobody near the screen at ${x},${y}`); } } }
  }
  const kinds = new Set(F.filter((f) => !/^(bellringer|longlink|shortlink|ferryman|livingstair)$/.test(f.kind)).map((f) => (KINDS[f.kind] && (KINDS[f.kind].was || KINDS[f.kind].family) === 'merfolk' ? 'merfolk' : f.kind))); if (kinds.size > (S >= 6 ? 7 : S >= 4 ? 5 : S >= 3 ? 4 : 3) + (F.some(special) ? 1 : 0)) out.push(`${kinds.size} kinds in ${S} screens`);   // (the bell-ringer fights nobody: he is not counted among the kinds)
  if (F.length > Math.max(3, Math.ceil(S * 3.2))) out.push(`${F.length} foes in ${S} screens`);
  for (let i = 0; i < F.length; i++) for (let j = 0; j < i; j++) if (Math.abs(F[i].x - F[j].x) < 2 && Math.abs(F[i].y - F[j].y) < 3) out.push(`${F[j].kind} and ${F[i].kind} stand in one another at ${F[i].x},${F[i].y}`);
  // twins: the same soldier twice on one floor asks one question twice (what runs in packs may)
  for (let i = 0; i < F.length; i++) for (let j = 0; j < i; j++) if (F[i].kind === F[j].kind && F[i].y === F[j].y && wayOf(F[i].kind) === 'ground' && !PACK.test(F[i].kind) && !special(F[i]) && Math.abs(F[i].x - F[j].x) <= 7) out.push(`two of ${F[i].kind} side by side at ${F[j].x} and ${F[i].x},${F[i].y}`);
  // three or more on one floor at even gaps
  const rows = {}; for (const f of F) if (wayOf(f.kind) === 'ground') (rows[f.y] ||= []).push(f.x); for (const y in rows) { const q = rows[y].sort((a, b) => a - b); if (q.length >= 4) { const g = q.slice(1).map((v, i) => v - q[i]), m = g.reduce((s, v) => s + v, 0) / g.length; if (m > 6 && g.every((v) => Math.abs(v - m) < 1.6)) out.push(`${q.length} foes evenly spaced on row ${y}`); } }
  return out;
}
// how a room is peopled, for telling whether two neighbours are alike
export const shapeOf = (r) => { const o = {}; for (const f of foesOf(r)) o[f.kind] = (o[f.kind] || 0) + 1; return Object.keys(o).sort().map((k) => k + o[k]).join(' '); };
