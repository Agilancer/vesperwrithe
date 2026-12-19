// Stairs. A way up is architecture, never a ladder of staggered ledges (the owner's, 19 December 2026: "no straight
// jumping up platforms to go up a level"). This plans and builds open stairs of slope tiles that turn back on themselves
// at landings (src/rooms.js flightAt says how each flight is walked), for the rooms the castle grows (src/castle.js) and,
// as a pass over a finished room, for the ladders a hand-built room was given (unladder).
// Pure data, like the rooms: node reads it too.
import { TILE, T } from './rooms.js';

const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// what a room's stairs are planned with: its own seeded dice, and what a step may stand in
export function stairKit(r) {
  const W = r.w, H = r.h, SR = rng(hash(r.id + ':stairs'));
  const passes = (x, y) => y < 0 || (x >= 0 && x < W && (r.at(x, y) === T.AIR || r.at(x, y) === T.PLAT) && !(r.bm && r.bm[y * W + x]));
  const roofed = (x, y) => { for (let h = 1; h <= 4; h++) if (y - h >= 0 && r.at(x, y - h) === T.SOLID) return true; return false; };
  const footing = (x, y) => r.at(x, y) === T.SOLID || r.at(x, y) === T.PLAT;
  // A stair from the floor of row f up `rise` rows inside columns lo..hi: flights that turn back on themselves, each
  // landing laid from where the flight arrives on toward the way it was going. ok(column, direction, row): may the last
  // flight land there. o: keep [[x0, y0, x1, y1]] boxes no step may stand in (where a door swings); reach: how far past
  // lo..hi a landing may run (into a recess); flights: the counts to try, in order (the first that fits wins, unless
  // `all`); nmin, nmax: steps to a flight; score(plan): the lowest wins (else any, by the room's dice).
  // Returns [{ x, f, n, d, c, w }] (foot column, the floor row it stands on, steps, direction, landing column and width) or null.
  const plan = (f, rise, lo, hi, ok, o = {}) => {
    const keep = o.keep || [], kept = (x, y) => keep.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1);
    const fits = (x, fy, n, d) => { for (let i = 0; i < n; i++) { const cx = x + d * i, cy = fy - 1 - i; if (cx < lo || cx > hi || !passes(cx, cy) || roofed(cx, cy) || kept(cx, cy) || r.at(cx + d, cy) === (d > 0 ? T.DOWN : T.UP)) return false; } return true; };   // and it does not cross a flight that is there
    const land = (c, y, d) => { let n = 0; for (let x = c; x >= lo - (o.reach || 0) && x <= hi + (o.reach || 0) && n < (o.wide || 6) && passes(x, y) && !roofed(x, y) && !kept(x, y); x += d) n++; return n; };
    const nmin = o.nmin || 6, nmax = o.nmax || 13, found = [];
    const parts = (left, m, acc, out) => { if (m === 1) { if (left >= nmin && left <= nmax) out.push([...acc, left]); return; } for (let n = nmin; n <= nmax && left - n >= nmin * (m - 1); n++) parts(left - n, m - 1, [...acc, n], out); };
    // four flights or more (or `even`): the middle flights are all of one length, the first and the last what is left over
    const even = (m, out) => { for (let n = nmin; n <= nmax; n++) for (let a = nmin; a <= nmax; a++) { const z = rise - a - n * (m - 2); if (z >= nmin && z <= nmax) out.push([a, ...Array(m - 2).fill(n), z]); } };
    for (const m of o.flights || [2, 3]) {
      const sets = []; if (m >= 4 || (o.even && m >= 3)) even(m, sets); else parts(rise, m, [], sets);
      for (const ns of sets) for (const d0 of [1, -1]) for (let x0 = lo; x0 <= hi; x0++) {
        if (!footing(x0, f) || !footing(x0 - d0, f) || !passes(x0 - d0, f - 1)) continue;
        let x = x0, fy = f, d = d0, good = true; const q = [];
        for (let k = 0; k < m && good; k++) {
          const n = ns[k]; if (!fits(x, fy, n, d)) { good = false; break; }
          const c = x + d * n, top = fy - n, last = k === m - 1, w = last ? 0 : land(c, top, d);
          if (last ? !ok(c, d, top) : w < (o.wmin || 2)) { good = false; break; }
          q.push({ x, f: fy, n, d, c, w }); x = x + d * (n - 1); fy = top; d = -d;
        }
        if (good) found.push(q);
      }
      if (found.length && !o.all) break;
    }
    if (!found.length) return null;
    if (o.score) { let best = Infinity, pool = []; for (const q of found) { const s = o.score(q); if (s < best - 1e-9) { best = s; pool = [q]; } else if (Math.abs(s - best) < 1e-9) pool.push(q); } return pool[Math.floor(SR() * pool.length)]; }
    return found[Math.floor(SR() * found.length)];
  };
  // build it. o.post(x, y0, y1): called for each landing that stands free over a floor (a post, a chain); o.land(x0, x1, y): for each landing laid
  const build = (q, o = {}) => {
    let end = null;
    q.forEach((s, k) => {
      for (let i = 0; i < s.n; i++) r.set(s.x + s.d * i, s.f - 1 - i, s.d > 0 ? T.UP : T.DOWN);
      const top = s.f - s.n; end = { c: s.c, d: s.d, y: top };
      if (k === q.length - 1) return;
      let a = s.c, b = s.c; for (let i = 0; i < s.w; i++) { const x = s.c + s.d * i; if (r.at(x, top) === T.AIR) r.set(x, top, T.PLAT); a = Math.min(a, x); b = Math.max(b, x); }
      if (o.land) o.land(a, b, top);
      if (o.post) { const px = s.c + s.d * Math.min(s.w - 1, 2); let fy = top + 1; while (fy < H && r.at(px, fy) === T.AIR && ![T.UP, T.DOWN].includes(r.at(px - 1, fy)) && ![T.UP, T.DOWN].includes(r.at(px + 1, fy))) fy++; if (fy < H && r.at(px, fy) === T.SOLID && fy - top >= 5 && fy - top <= 13) o.post(px, top, fy); }   // a post only where it stands clear from the landing to the floor
    });
    return end;
  };
  return { plan, build, passes, roofed, footing, dice: SR };
}

// ---------------------------------------------------------------- a finished room's ladders, rebuilt as stairs
// A ladder is three or more short one-way ledges one over another (each two to five rows over the last and within three
// columns of it): a turret's winders, the rungs of a plank ladder, a column of brackets. Each is taken out and a stair
// put in its place, from the floor it stood on to its top ledge (a hatch's lip, a gallery's end), as tight to the old
// footprint as will fit. A ledge that holds something (a chest, a light, a foe) or that something else opens onto is
// where the stair goes to, not through; a ladder made of things (pans on chains, moored boats) is left as its room's idea.
const THINGS = ['chest', 'relic', 'vessel', 'save', 'warp', 'candle', 'sign', 'npc', 'folk', 'mech', 'foe', 'brazier'];
const SET_PIECE = /pan|cloud|crystal|barge|boat|raft|punt|dolphin|lid|float|chandelier|bell_frame|cage/;
export function unladder(r) {
  if (r.keepLadders || r.kind === 'boss' || r.grandStair || !r.g) return 0;
  const W = r.w, H = r.h, K = stairKit(r), done = new Set(); let made = 0;
  const ents = (r.ents || []).filter((e) => THINGS.includes(e.type)).map((e) => [Math.floor(e.x / TILE), Math.round(e.y / TILE)]).concat((r.spawns || []).map((e) => [Math.floor(e.x / TILE), Math.round(e.y / TILE)]));
  const holds = (q) => ents.some(([x, y]) => y === q.y && x >= q.a - 1 && x <= q.b + 1);
  const doors = (r.doors || []).map((d) => [Math.round(d.x / TILE), Math.round((d.y + d.h) / TILE)]);
  const keep = doors.map(([x, f]) => [x - 4, f - 6, x + 4, f - 1]);
  const inKeep = (x0, x1, y) => keep.some(([a, b, c, d]) => y >= b && y <= d && x1 >= a && x0 <= c) && ![...Array(x1 - x0 + 1)].every((_, i) => r.at(x0 + i, y) === T.PLAT);
  const kindOf = (u) => (r.pl || {})[u.a + ',' + u.y] || '';
  const stood = new Set();   // ledges a stair of ours ends on: a later stair may stand on them
  const slope = (x, y) => r.at(x, y) === T.UP || r.at(x, y) === T.DOWN;
  const headAt = (u) => slope(u.a - 1, u.y) || slope(u.b + 1, u.y);   // a flight arrives at this ledge: it is already the head of a stair
  const footOn = (u) => { for (let x = u.a - 1; x <= u.b + 1; x++) if (slope(x, u.y - 1)) return true; return false; };   // a flight stands on it
  for (let pass = 0; pass < 10; pass++) {
    const runs = [];
    for (let y = 1; y < H - 1; y++) for (let x = 0; x < W; x++) if (r.at(x, y) === T.PLAT && r.at(x - 1, y) !== T.PLAT) { let b = x; while (b + 1 < W && r.at(b + 1, y) === T.PLAT) b++; if (b - x + 1 <= 8 && !(r.bm && r.bm[y * W + x]) && !(r.at(x - 1, y) === T.SOLID && r.at(b + 1, y) === T.SOLID)) runs.push({ a: x, b, y, id: x + ',' + y }); x = b; }
    runs.sort((p, q) => q.y - p.y);   // from the floor up
    const len = new Map(), nxt = new Map(); let best = null;
    const lip = (u) => u.y <= 3;      // the ledge in a vault hatch
    for (let i = runs.length - 1; i >= 0; i--) { const u = runs[i]; let l = 1, nv = null; if (!done.has(u.id)) for (const v of runs) { if (v.y >= u.y || done.has(v.id)) continue; const dy = u.y - v.y; if (dy < 2 || dy > 5 || Math.max(u.a - v.b, v.a - u.b) > 3) continue; const lv = (len.get(v) || 1) + (lip(v) ? 1 : 0); if (lv + 1 > l) { l = lv + 1; nv = v; } } len.set(u, l); nxt.set(u, nv); if (!done.has(u.id) && (!best || l > len.get(best))) best = u; }
    if (!best || len.get(best) < 3) break;   // three ledges, or two under a hatch
    const chain = []; for (let u = best; u; u = nxt.get(u)) chain.push(u);   // lowest first
    const note = (why) => (r.unlog = r.unlog || []).push(chain[0].id + ' x' + chain.length + ' ' + why);
    const fail = (why) => { note(why); for (const u of chain) done.add(u.id); }, skip = (why) => { note(why); done.add(chain[0].id); };
    if (chain.some((u) => SET_PIECE.test(kindOf(u)))) { fail('set piece ' + chain.map(kindOf).find((k) => SET_PIECE.test(k))); continue; }
    // the floor it stands on: built floor (or a ledge one of our stairs ends on, or a broad deck) within twelve rows under
    // its lowest ledge, about its columns. A ladder hung in the air with no floor under it is left alone.
    const low = chain[0]; let from = -1;
    for (let y = low.y + 1; y <= Math.min(H - 1, low.y + 14) && from < 0; y++) { let n = 0; for (let x = low.a - 10; x <= low.b + 10; x++) { if (r.at(x, y - 1) === T.SOLID) continue; if (r.at(x, y) === T.SOLID) n++; else if (r.at(x, y) === T.PLAT) { let a = x, b = x; while (r.at(a - 1, y) === T.PLAT) a--; while (r.at(b + 1, y) === T.PLAT) b++; if (b - a + 1 > 8 || stood.has(a + ',' + y) || headAt({ a, b, y })) n++; } } if (n >= 3) from = y; }
    if (from < 0) { fail('no floor under it'); continue; }
    // where it goes: the first ledge that holds something, else its top
    // (or that a flight already lands on or stands on: a ledge of a stair that is there is never taken)
    // or that is the only way on to another ledge (a shelf with a chest off to one side): the stair stops there
    const branch = (u) => runs.some((v) => !chain.includes(v) && v.y < u.y && u.y - v.y >= 2 && u.y - v.y <= 5 && Math.max(u.a - v.b, v.a - u.b) <= 3);
    let ti = chain.length - 1; for (let i = 0; i < chain.length - 1; i++) if (holds(chain[i]) || headAt(chain[i]) || footOn(chain[i]) || branch(chain[i])) { ti = i; break; }
    const dest = chain[ti], gone = chain.slice(0, ti);
    if (gone.length && from - dest.y >= 5 && headAt(dest) && !gone.some(holds)) {   // a stair already climbs to it: the rungs beside it go, and no second stair is built
      for (const u of gone) { for (let x = u.a; x <= u.b; x++) r.set(x, u.y, T.AIR); if (r.pl) delete r.pl[u.a + ',' + u.y]; }
      if (r.poles) r.poles = r.poles.filter((p) => !gone.some((u) => Math.abs(p.y1 - u.y * TILE) <= 4 && p.x / TILE >= u.a - 0.5 && p.x / TILE <= u.b + 1.5));
      note('a stair is there already: rungs taken'); made++; continue; }
    if (from - dest.y < 5 || gone.length < 1) { skip('short: ' + gone.length + ' to take, rise ' + (from - dest.y)); continue; }
    const saved = gone.map((u) => [u, kindOf(u)]);
    for (const u of gone) { for (let x = u.a; x <= u.b; x++) r.set(x, u.y, T.AIR); }
    const c0 = Math.min(...chain.map((u) => u.a)), c1 = Math.max(...chain.map((u) => u.b));
    const q = K.plan(from, from - dest.y, Math.max(2, c0 - 12), Math.min(W - 3, c1 + 12), (c, d, y) => c >= dest.a - 2 && c <= dest.b + 2 && (K.passes(c, y) || (c >= dest.a && c <= dest.b)) && !inKeep(Math.min(c, dest.a), Math.max(c, dest.b), y), {
      keep, flights: [1, 2, 3, 4, 5, 6, 7], all: true, nmin: 3, nmax: 14, wide: 3,
      score: (p) => { let a = 1e9, b = -1e9; for (const s of p) { a = Math.min(a, s.x, s.x + s.d * (s.n - 1), s.c, s.c + s.d * (s.w - 1)); b = Math.max(b, s.x, s.x + s.d * (s.n - 1), s.c, s.c + s.d * (s.w - 1)); } return Math.max(0, c0 - 1 - a) + Math.max(0, b - c1 - 1) + p.length * 0.6 + (p.some((s) => s.n < 4) ? 2 : 0); } });
    if (!q) { for (const [u] of saved) for (let x = u.a; x <= u.b; x++) r.set(x, u.y, T.PLAT); fail('no stair fits, rise ' + (from - dest.y)); continue; }
    const kind = saved.map(([, k]) => k).find(Boolean) || kindOf(dest);
    for (const [u] of saved) { if (r.pl) delete r.pl[u.a + ',' + u.y]; }
    // the chains the ledges hung by go with them; the rails of a plank ladder are cut off at the head of the stair
    if (r.poles) { const top = dest.y * TILE, foot = from * TILE, out = [];
      for (const p of r.poles) { const px = p.x / TILE;
        if (px < c0 - 0.5 || px > c1 + 1.5 || p.y1 <= top + 4 || p.y0 >= foot) { out.push(p); continue; }
        if (saved.some(([u]) => Math.abs(p.y1 - u.y * TILE) <= 4 && px >= u.a - 0.5 && px <= u.b + 1.5) && p.y0 >= top - 4) continue;
        if (p.y0 < top - 8) out.push({ ...p, y1: top }); }
      r.poles = out; }
    const END = K.build(q, { land: (a, b, y) => { (r.stairLands = r.stairLands || []).push([a, b, y]); },   // a landing is the area's own plain ledge (never the hung plank or winder it replaced)
      post: (x, y0, y1) => { for (let y = y0 + 1; y < y1; y++) if (r.at(x, y) !== T.AIR || slope(x - 1, y) || slope(x + 1, y)) return; if (y1 - y0 > 12) return;
        if (r.kit) (r.poles = r.poles || []).push({ x: x * TILE + 6, y0: y0 * TILE + 6, y1: y1 * TILE }); else (r.feats = r.feats || []).push({ k: 'col', x: x * TILE + 8, y0: (y0 + 1) * TILE, y1: y1 * TILE, post: true }); } });
    for (let x = Math.min(END.c, dest.a); x <= Math.max(END.c, dest.b); x++) if (r.at(x, dest.y) === T.AIR) r.set(x, dest.y, T.PLAT);   // the top ledge reaches the head of the stair
    if (r.pl && kindOf(dest) && END.c < dest.a) { r.pl[END.c + ',' + dest.y] = kindOf(dest); delete r.pl[dest.a + ',' + dest.y]; }
    { let a = Math.min(END.c, dest.a); while (r.at(a - 1, dest.y) === T.PLAT) a--; stood.add(a + ',' + dest.y); }
    for (const s of q) (r.newFlights = r.newFlights || []).push({ x: s.x, y: s.f - 1, d: s.d, n: s.n });
    made++;
  }
  if (made) { r.fl = null; r.unladdered = made; }
  return made;
}
