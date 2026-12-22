// Stairs. A way up is architecture, never a ladder of staggered ledges (the owner's, 19 December 2026: "no straight
// jumping up platforms to go up a level"). This plans and builds open stairs of slope tiles that turn back on themselves
// at landings (src/rooms.js flightAt says how each flight is walked), for the rooms the castle grows (src/castle.js) and,
// as a pass over a finished room, for the ladders a hand-built room was given (unladder).
// Pure data, like the rooms: node reads it too.
import { TILE, T, ROOMS, flightAt } from './rooms.js';
import { plateKeeps } from './plates.js';   // the windows and niches of a room's bays, which a stair keeps off
import { STAIR_PLANS, THROUGH } from './stairplans.js';   // every room's chosen stairs, baked by tools/bake_stairs.mjs (see baked below)

const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// The rooms coloured so that no two that open into each other share a colour (greedy, in the order of their names, over
// every room the lands have laid out): a room's colour picks the hand its stairs climb by and the form they would
// rather take, so the stair next door is turned the other way or built another way.
let COLOURS = null;
function colourOf(r) {
  if (!COLOURS) { COLOURS = new Map();
    const ids = Object.keys(ROOMS).sort(), nb = (q) => [...new Set([...(q.links || []).map((l) => l.to), ...(q.doors || []).map((d) => d.to)])];
    // a form none of its neighbours prefers if there is one, and the hand fewer of them take
    for (const id of ids) { const ns = nb(ROOMS[id]).map((n) => COLOURS.get(n)).filter((c) => c != null), forms = new Set(ns.map((c) => c >> 1)), h = hash(id);
      let f = h % 3; for (let k = 0; k < 3 && forms.has(f); k++) f = (f + 1) % 3;
      const ones = ns.filter((c) => c & 1).length, zeros = ns.length - ones; let hand = ones === zeros ? (h >> 4) & 1 : ones < zeros ? 1 : 0;   // the hand fewer of its neighbours climb by
      COLOURS.set(id, f * 2 + hand); } }
  return COLOURS.has(r.id) ? COLOURS.get(r.id) : hash(r.id) % 6;
}

// The plans are seeded and fixed, so the search is not run when a room is entered: each plan() call of a room (its
// k-th since its grid was made) is answered from STAIR_PLANS[room][k] when that entry was baked from the same question
// (the grid, the bars, the floor, the rise, the columns and the options: its print). An entry is [print, dice the
// search drew, plan or null, made, the fallback it logged]; a plan is its flights 'x,f,n,d,c,w,g,on' joined by ';', led by
// '!' if its deck is kept whole; and what the search's trials left made (1: an empty r.stairLands, 2: r.stairPiers). A question not in the table is searched as before (and the console says so);
// tools/bake_stairs.mjs rebuilds the table (--write) and fails when the live search no longer gives what it holds.
const fnv = (h, a) => { for (let i = 0; i < a.length; i++) h = Math.imul(h ^ a[i], 16777619); return h; };
const printOf = (r, f, rise, lo, hi, o) => { let j = ''; try { j = JSON.stringify(o); } catch (e) { j = '?'; }
  let h = fnv(fnv(2166136261, r.g), r.bm || []); const s = `${f},${rise},${lo},${hi},${r.w},${j}`; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36); };
const FIELDS = ['x', 'f', 'n', 'd', 'c', 'w', 'g', 'on'];
const encode = (q) => (q ? (q.deck ? '!' : '') + q.map((s) => FIELDS.map((k) => (s[k] === undefined ? '' : s[k] === true ? 't' : s[k])).join(',')).join(';') : null);
const decode = (t) => { if (t === null) return null; const deck = t[0] === '!', q = (deck ? t.slice(1) : t).split(';').map((u) => { const s = {}; u.split(',').forEach((v, i) => { if (v !== '') s[FIELDS[i]] = v === 't' ? true : +v; }); return s; }); q.deck = deck; return q; };
const asked = new WeakMap();   // room -> { g: the grid its calls are counted on, k: calls since }
const missed = new Set();
export const stairMisses = () => [...missed];
// what a room's stairs are planned with: its own seeded dice, and what a step may stand in
// the wall's bands of figures (glass, saints, statues, an altar: r.bands, laid by a designed room) as boxes a stair would
// rather keep off, like the plate's windows (a band's foot on row y, about fourteen rows of it over that)
const FIGURES = /glass|clerestor|lights|oculi|window|rose|lancet|tracer|oriel|reredos|saint|altar|shrine|organ|mural|fresco|tapestr|portrait|chantry|apse|trophy|banner|statue/;
const figureBands = (r) => (r.bands || []).filter((q) => FIGURES.test(q.k)).map((q) => [q.x0, q.y - 14, q.x1, q.y]);
export function stairKit(r) {
  const W = r.w, H = r.h, SR0 = rng(hash(r.id + ':stairs')); let draws = 0; const SR = () => { draws++; return SR0(); };
  const passes = (x, y) => y < 0 || (x >= 0 && x < W && (r.at(x, y) === T.AIR || r.at(x, y) === T.PLAT) && !(r.bm && r.bm[y * W + x]));
  const roofed = (x, y) => { for (let h = 1; h <= 4; h++) if (y - h >= 0 && r.at(x, y - h) === T.SOLID) return true; return false; };
  const footing = (x, y) => r.at(x, y) === T.SOLID || r.at(x, y) === T.PLAT;
  const slope = (x, y) => r.at(x, y) === T.UP || r.at(x, y) === T.DOWN;
  // the room's own hand at its stairs, from its colour (so the room next door is turned the other way): which way the
  // first flight climbs, and whether a stair would rather turn back on itself (a switchback or a dog-leg), run on,
  // straight, over a broad landing, or be one flight
  const col = colourOf(r), PREF = { hand: r.stairHand || (col & 1 ? 1 : -1), form: r.stairForm || ['back', 'on', 'single'][col >> 1] };   // (a designed room may name its own: r.stairForm, r.stairHand)
  // A stair from the floor of row f up `rise` rows inside columns lo..hi: flights that turn at landings. A turn is a
  // landing, not a point: a flight that turns back starts `gap` columns along the landing from the head of the one under
  // it (three, four rows between them at the turn, as the grand stair's are; two where there is no room, its string
  // springing from the newel at the head of the one under it), so the two never run through each other, and the
  // landing it turns on is a tile wider than the gap; a flight that runs on (o.forms has 'on') starts
  // past a broad landing of `run` tiles, the way it was going. ok(column, direction, row): may the last flight land
  // there. o: keep [[x0, y0, x1, y1]] boxes no step may stand in (where a door swings), soft: boxes a stair would
  // rather keep off (a window, a rose, a niche: each it stands in front of counts against it); reach: how far past
  // lo..hi a landing may run (into a recess);
  // flights: the counts to try, in order (the first that fits wins, unless `all`); nmin, nmax: steps to a flight;
  // forms: 'back', 'on' (both by default where they fit); gaps: the gaps a turn back may take; wide, wmin: landings;
  // score(plan): the lowest wins (to which the room's own taste is added); well: a last flight may come up through
  // the floor it reaches (a stair tower's deck).
  // Returns [{ x, f, n, d, c, w, g, on }] (foot column, the floor row it stands on, steps, direction, landing column and
  // width, the gap it turns back by / that it runs on) or null.
  // the baked answer if there is one (globalThis.__stairLive: always search; __stairRec: search and write down)
  const plan = (f, rise, lo, hi, ok, o = {}) => {
    let a = asked.get(r); if (!a || a.g !== r.g) asked.set(r, (a = { g: r.g, k: 0 }));
    const k = a.k++, print = printOf(r, f, rise, lo, hi, o), rec = globalThis.__stairRec, live = rec || globalThis.__stairLive;
    const e = !live && STAIR_PLANS[r.id] && STAIR_PLANS[r.id][k];
    if (e && e[0] === print) { for (let i = 0; i < e[1]; i++) SR(); if (e[3] & 1) r.stairLands = r.stairLands || []; if (e[3] & 2) r.stairPiers = r.stairPiers || []; if (e[4]) (r.unlog = r.unlog || []).push(e[4]); r.fl = null; return decode(e[2]); }
    if (!live && !missed.has(r.id)) { missed.add(r.id); if (typeof console !== 'undefined' && typeof window !== 'undefined') console.warn(`stairs: ${r.id} is not in src/stairplans.js as built (node tools/bake_stairs.mjs --write)`); }
    const d0 = draws, u0 = (r.unlog || []).length, had = (r.stairLands ? 1 : 0) | (r.stairPiers ? 2 : 0), q = search(f, rise, lo, hi, ok, o);
    if (rec) { const t = encode(q), u = (r.unlog || []).slice(u0); if (u.length > 1 || JSON.stringify(decode(t)) !== JSON.stringify(q) || (q && decode(t).deck !== q.deck)) throw new Error('stairs: a plan of ' + r.id + ' does not keep in the table');
      (rec[r.id] = rec[r.id] || [])[k] = [print, draws - d0, t, ((r.stairLands ? 1 : 0) | (r.stairPiers ? 2 : 0)) & ~had, ...(u.length ? [u[0]] : [])]; }
    return q;
  };
  const search = (f, rise, lo, hi, ok, o) => {
    const nmin = o.nmin || 6, nmax = o.nmax || 13, forms = o.forms || ['back', 'on'], gaps = o.gaps || [3, 4, 2];
    const ms = o.flights || [2, 3], mmin = Math.min(...ms), mmax = Math.max(...ms);
    const attempt = (keep, strict, cap, meet) => {
      const kept = (x, y) => keep.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1);
      const mine = (own, x, y, k) => { for (let i = 0; i < own.length; i += 2) if (own[i] === x && Math.abs(own[i + 1] - y) <= k) return true; return false; };
      // a flight of n steps from foot column x on floor row fy, climbing toward d: every step clear, under no roof, kept
      // out of the boxes, cutting no ledge (only the head of the last flight comes up into the floor it reaches), and
      // three rows clear of any other flight (the stair's own are checked as it is laid)
      const memo = new Map();
      const fits = (x, fy, n, d, last) => {
        const key = (((x + 64) * 1024 + fy) * 32 + n) * 4 + (d > 0 ? 2 : 0) + (last ? 1 : 0); let v = memo.get(key); if (v !== undefined) return v; v = true;
        for (let i = 0; i < n && v; i++) {
          const cx = x + d * i, cy = fy - 1 - i, head = last && i === n - 1;
          if (cx < lo || cx > hi || !passes(cx, cy) || roofed(cx, cy) || kept(cx, cy)) v = false;
          else if (last && !head && cy - (fy - n) <= 4 && r.at(cx, fy - n) === T.PLAT && (kept(cx, fy - n - 1) || slope(cx, fy - n - 1))) v = false;   // the well cut over its top steps keeps out of a door's swing and from under another flight's foot
          else if (r.at(cx, cy) === T.PLAT && !head) v = false;
          else { for (let k = -2; k <= 2; k++) if (slope(cx, cy + k) && r.at(cx, cy + k + 1) !== T.SOLID && !(meet && last && i >= n - 2 && k === -1 && slope(x + d * (n - 1), fy - n - 1))) { v = false; break; } }   // (a ramp built solid is floor; met: a flight laid by hand comes down onto its head)
          if (v && strict && !head && ((i > 0 && r.at(cx, cy + 1) === T.PLAT) || r.at(cx, cy - 1) === T.PLAT || r.at(cx, cy - 2) === T.PLAT) && !(o.well && last && cy - 2 <= fy - n)) v = false;   // no ledge in its string or its rail (the foot stands on its floor)
        }
        memo.set(key, v); return v;
      };
      const clearOf = (own, x, fy, n, d) => { for (let i = 0; i < n; i++) if (mine(own, x + d * i, fy - 1 - i, 2)) return false; return true; };
      // how many tiles of landing lie from c toward d on row y: clear, unroofed, kept, off any flight's string and rail
      const land = (c, y, d, own) => { let n = 0; for (let x = c; x >= lo - (o.reach || 0) && x <= hi + (o.reach || 0) && n < (o.wide || 7) && passes(x, y) && !roofed(x, y) && !kept(x, y) && !slope(x, y - 1) && !slope(x, y + 1) && !slope(x, y + 2) && !mine(own, x, y, 0) && !mine(own, x, y + 1, 0); x += d) n++; return n; };
      const found = []; let budget = 0, got = 0, total = cap;
      // the turns a stair takes: all back by one gap, all on by one run, or (three flights) one of each
      const styles = [];
      if (forms.includes('back')) for (const g of gaps) styles.push((k) => ({ k: 'back', g }));
      if (forms.includes('on')) for (const run of o.runs || [3, 4]) styles.push((k) => ({ k: 'on', run }));
      if (forms.includes('back') && forms.includes('on') && mmax >= 3) styles.push((k) => (k === 0 ? { k: 'on', run: 4 } : { k: 'back', g: gaps[0] }), (k) => (k === 1 ? { k: 'on', run: 4 } : { k: 'back', g: gaps[0] }));
      // Searched from the top down: from each place the last flight may come up (ok), its flights laid downward, longest
      // first, each turning on its landing (back by a gap, or on past a run) until one stands on the floor of row f; each
      // arrival and set of turns is followed only so far and yields a few stairs.
      const dfs = (h, hy, d, left, qrev, own, turn, pend) => {
        const k = qrev.length; if (--budget < 0 || --total < 0 || got >= 4 || found.length >= 500 || left > (mmax - k) * nmax) return;
        for (let n = Math.min(nmax, left); n >= nmin; n--) {
          const floor = n === left;
          if (floor ? k + 1 < mmin : k + 1 >= mmax || left - n < nmin) continue;
          const x = h - d * (n - 1), fy = hy + n;
          if (!fits(x, fy, n, d, k === 0) || !clearOf(own, x, fy, n, d)) continue;
          const me = { x, f: fy, n, d, c: h + d, w: 0, ...pend };
          if (floor) {
            if (!footing(x, f) || !footing(x - d, f) || !passes(x - d, f - 1) || (o.footOk && !o.footOk(x, d))) continue;   // (o.footOk: where its foot may stand, on the side the stair under it comes up onto)
            const fw = [me, ...qrev];   // from the floor up (the last has no landing)
            if (fw.length >= 4 && fw.slice(1, -1).some((s) => s.n !== fw[1].n)) continue;   // four flights or more: the middle ones alike
            found.push(fw); got++; continue;
          }
          const own2 = own.slice(); for (let i = 0; i < n; i++) own2.push(x + d * i, fy - 1 - i);
          const t = turn(k);
          if (t.k === 'back') { const hP = x + d * t.g, avail = land(hP - d, fy, -d, own2); if (avail >= t.g + 1) dfs(hP, fy, -d, left - n, [me, ...qrev], own2, turn, { w: Math.max(t.g + 1, Math.min(avail, o.wmin || 0)), g: t.g }); }
          else { const hP = x - d * (t.run + 1), avail = land(hP + d, fy, d, own2); if (avail >= t.run + 1) dfs(hP, fy, d, left - n, [me, ...qrev], own2, turn, { w: t.run + 1, on: true }); }
        }
      };
      // every arrival (its turns, hand and column), in an order of the room's own: so a search cut short is not one-sided
      const top = f - rise, roots = [];
      for (const turn of styles) for (const d of [1, -1]) for (let c = lo - 1; c <= hi + 1; c++) if (ok(c, d, top)) roots.push([turn, d, c]);
      const RR = rng(hash(r.id + ':' + f + ':' + rise + ':' + lo)); for (let i = roots.length - 1; i > 0; i--) { const j = Math.floor(RR() * (i + 1)); [roots[i], roots[j]] = [roots[j], roots[i]]; }
      for (const [turn, d, c] of roots) { if (total < 0 || found.length >= 500) break; budget = o.budget || 500; got = 0; dfs(c - d, top, d, rise, [], [], turn, {}); }
      if (o.all) return found;
      for (const m of ms) { const at = found.filter((q) => q.length === m); if (at.length) return at; }
      return [];
    };
    let found = attempt(o.keep || [], true, 40000);
    if (!found.length) found = attempt(o.keep || [], false, 12000);
    if (!found.length) found = attempt(o.keep || [], false, 12000, true);   // last of all: the head met by a flight laid by hand that comes down onto it
    if (!found.length) return null;
    // the room's taste: fewer, longer flights; a landing against a wall (carried by it) over one standing free; its
    // own hand and form; then the caller's own score
    const wallBy = (s) => { const e = s.c + s.d * s.w; return r.at(e, s.f - s.n) === T.SOLID || r.at(e, s.f - s.n + 1) === T.SOLID; };
    const ends = (s) => [[s.x - s.d, s.f - 1], [s.x + s.d * s.n, s.f - s.n - 1]].some(([x, y]) => r.at(x, y) === T.SOLID && r.at(x, y - 1) === T.SOLID);   // a flight that starts or ends against a wall
    const formOf = (q) => (q.length === 1 ? 'single' : q.slice(0, -1).every((s) => s.on) ? 'on' : q.slice(0, -1).every((s) => !s.on) ? 'back' : 'mixed');
    const soft = [...(o.soft || []), ...figureBands(r)], across = (q) => soft.filter(([x0, y0, x1, y1]) => q.some((s) => { for (let i = 0; i < s.n; i++) { const cx = s.x + s.d * i, cy = s.f - 1 - i; if (cx >= x0 && cx <= x1 && cy >= y0 && cy <= y1) return true; } return false; })).length;   // the windows and niches it would stand in front of
    // a floor its last flight comes up into that runs on behind its head (over the well cut there) to a doorway: that
    // doorway is cut off from the head, so a stair that comes up facing every doorway of its floor is taken first
    const CHh = r.h / (r.ch || 1), doorRow = (x, y) => (r.links || []).some((l) => (l.dir === 'W' ? x <= 1 : l.dir === 'E' ? x >= W - 2 : false) && l.j * CHh + l.f === y);
    const cutOff = (q) => { const s = q[q.length - 1], hx = s.x + s.d * (s.n - 1), y = s.f - s.n; let x = hx - s.d * 5; while (x > 0 && x < W - 1 && r.at(x, y) === T.AIR) x -= s.d;
      for (; x >= 0 && x < W; x -= s.d) { const t = r.at(x, y); if (t !== T.PLAT && t !== T.SOLID) return 0; if ([1, 2, 3].some((h) => r.at(x, y - h) === T.SOLID)) return doorRow(x, y) ? 1 : 0; if (doorRow(x, y)) return 1; } return 0; };
    const taste = (q) => { let v = across(q) * 1.2 + cutOff(q) * 6 + q.length * 0.5 + q.filter((s) => s.n < 5).length * 1.2 + q.filter((s) => s.g === 2).length * 0.9 + (q[0].d === PREF.hand ? 0 : 1.1) + (formOf(q) === PREF.form ? -1.4 : 0) - (q.some(ends) ? 0.3 : 0);
      for (const s of q.slice(0, -1)) v += wallBy(s) ? -0.5 : 0.3; return v + (o.score ? o.score(q) : 0); };
    // the best by taste (the room's dice among equals), and of those, the first that walks: laid on trial, no flight of
    // it is one he must jump onto from under it (flightAt 'ledge'), and the whole of it is no worse a walk (o.test)
    const scored = found.map((q) => [taste(q), q]).sort((a, b) => a[0] - b[0]);
    const tie = (k) => { let e = k; while (e + 1 < scored.length && Math.abs(scored[e + 1][0] - scored[k][0]) < 1e-9) e++; return e; };
    const cap = o.tries || 200;
    for (let k = 0, tried = 0; k < scored.length && tried < cap; ) {
      const e = tie(k), pool = scored.slice(k, e + 1).map((p) => p[1]);
      for (let m = pool.length - 1; m > 0; m--) { const j = Math.floor(SR() * (m + 1)); [pool[m], pool[j]] = [pool[j], pool[m]]; }
      for (const q of pool) { if (tried++ >= cap) break; q.deck = !!o.deck; if (walks(q, o)) return q; }
      k = e + 1;
    }
    if (o.strictWalk) return null;
    // none of them walks: the best is taken all the same, and the room says so (tools/check_stairs.mjs lists r.unlog)
    const b = scored[0][1]; b.deck = !!o.deck; (r.unlog = r.unlog || []).push(`fallback: ${b[0].x},${b[0].f - 1}${b[0].d > 0 ? '/' : '\\'}${b[0].n} (${b.length} flights, ${Math.min(cap, scored.length)} of ${scored.length} tried, none walks)`);
    return b;
  };
  // a stair laid on trial: does every flight of it walk (none a 'ledge'), and does o.test (if any) pass; then taken up
  const walks = (q, o = {}) => {
    const g0 = r.g.slice(), nl = (r.stairLands || []).length, nf = (r.feats || []).length, np = (r.stairPiers || []).length;
    build(q, {}); const nd = r.doors.length; if (r.trialDoors) r.doors.push(...r.trialDoors());   // (a grown room's doorways, not yet cut)
    r.fl = null; let ok = q.every((s) => flightAt(r, s.x, s.f - 1) !== 'ledge') && (!o.test || o.test(q));
    r.doors.length = nd; r.g.set(g0); r.fl = null; if (r.stairLands) r.stairLands.length = nl; if (r.feats) r.feats.length = nf; if (r.stairPiers) r.stairPiers.length = np;
    return ok;
  };
  // build it. o.post(x, y0, y1): called for each landing that stands free over a floor (a post, a chain); o.land(x0,
  // x1, y): for each landing laid. Every landing laid is listed in r.stairLands ([x0, x1, row]) for the painter.
  const build = (q, o = {}) => {
    let end = null;
    q.forEach((s, k) => {
      for (let i = 0; i < s.n; i++) r.set(s.x + s.d * i, s.f - 1 - i, s.d > 0 ? T.UP : T.DOWN);
      const top = s.f - s.n; end = { c: s.c, d: s.d, y: top };
      // a deck over its top steps (a stairwell) is cut back to its head: the head ends the floor it comes up into, and
      // nothing stands at its level over the steps under it (he would be taken down the flight, never onto that floor)
      // (unless the plan keeps its deck whole, q.deck: a floor with a doorway at each end, its head a deck head he walks
      // straight across, src/rooms.js deckHead)
      if (!q.deck) for (let i = s.n - 2; i >= 0 && s.f - 1 - i - top <= 4; i--) { const x = s.x + s.d * i; if (r.at(x, top) === T.PLAT) r.set(x, top, T.AIR); }
      if (k === q.length - 1) return;
      let a = s.c, b = s.c; for (let i = 0; i < s.w; i++) { const x = s.c + s.d * i; if (r.at(x, top) === T.AIR) r.set(x, top, T.PLAT); a = Math.min(a, x); b = Math.max(b, x); }
      if (!(r.stairLands || []).some(([a0, b0, y0]) => a0 === a && b0 === b && y0 === top)) (r.stairLands = r.stairLands || []).push([a, b, top]);
      if (o.land) o.land(a, b, top);
      const e = s.c + s.d * s.w, walled = r.at(e, top) === T.SOLID || r.at(e, top + 1) === T.SOLID;   // a landing against a wall is carried by it
      // a turn back whose landing ends open over a drop of four rows or more is closed by a newel pier as tall as he is
      // (held through the turn, the stick would run him off its end): on the landing's last tile where it runs a tile
      // past the beyond of the next flight's foot, else on a tile more of landing; listed in r.stairPiers [x, y0, y1]
      if (!s.on && !walled) { let drop = 0; for (let y = top; y < H && r.at(e, y) === T.AIR; y++) drop++;
        const px = s.w - 1 > (s.g || 0) ? s.c + s.d * (s.w - 1) : e, sl = (x, y) => r.at(x, y) === T.UP || r.at(x, y) === T.DOWN;
        const nx = q[k + 1], into = nx && nx.f === top ? nx.x - nx.d : null;   // the tile he steps into the next flight's foot from stays clear
        const hopUnder = [...Array(7)].some((_, dx) => [1, 2, 3].some((h) => { const x = px + dx - 3, y = top + h; return r.at(x, y) !== T.AIR && r.at(x, y - 1) === T.AIR && r.at(x, y - 2) === T.AIR; }));   // a floor he hops up from close under it: a pier there is in his way
        const clear = px !== into && !hopUnder && [...Array(4)].every((_, h) => r.at(px, top - 1 - h) === T.AIR) && (px !== e || r.at(e, top) === T.AIR) && ![-1, 0, 1].some((dx) => [...Array(5)].some((_, h) => sl(px + dx, top - 1 - h) || sl(px + dx, top + 1)));
        if (drop >= 4 && clear) { if (px === e) { r.set(e, top, T.PLAT); const L = r.stairLands[r.stairLands.length - 1]; L[0] = Math.min(L[0], e); L[1] = Math.max(L[1], e); }
          for (let y = top - 4; y <= top - 1; y++) r.set(px, y, T.SOLID); (r.stairPiers = r.stairPiers || []).push([px, top - 4, top - 1]); } }
      if (o.post && !walled) { const px = s.c + s.d * Math.min(s.w - 1, s.on ? 1 : 2); let fy = top + 1; while (fy < H && r.at(px, fy) === T.AIR && ![T.UP, T.DOWN].includes(r.at(px - 1, fy)) && ![T.UP, T.DOWN].includes(r.at(px + 1, fy))) fy++; if (fy < H && r.at(px, fy) === T.SOLID && fy - top >= 5 && fy - top <= 13) o.post(px, top, fy); }   // a post only where it stands clear from the landing to the floor
    });
    return end;
  };
  return { plan, build, passes, roofed, footing, dice: SR, pref: PREF };
}

// ---------------------------------------------------------------- a finished room's ladders, rebuilt as stairs
// A ladder is three or more short one-way ledges one over another (each two to five rows over the last and within three
// columns of it): a turret's winders, the rungs of a plank ladder, a column of brackets. Each is taken out and a stair
// put in its place, from the floor it stood on to its top ledge (a hatch's lip, a gallery's end): of the room's own form
// and hand (stairKit above), from flights as long as the room allows, turning on broad landings (listed in
// r.stairLands: the stair painter carries them), off the windows and set pieces of the room (r.stairKeep) and off the
// columns, which it takes down where it must run across one. A ledge that holds something (a chest, a light, a foe) or
// that something else opens onto is where the stair goes to, not through; a ladder made of things (pans on chains, moored
// boats) is left as its room's idea, and so is one in a shaft too narrow for a stair that turns on landings.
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
    // the stair comes up to the near end of the ledge it goes to, the way it climbs (never up under the ledge's far
    // part), from flights as long as the room allows, its landings against a wall where one stands near, kept off the
    // windows and niches of the bays it passes; tight to the old footprint only where that costs nothing else
    const lo = Math.max(2, c0 - 14), hi = Math.min(W - 3, c1 + 14), rise = from - dest.y, soft = [];
    for (let i = Math.floor(lo / 40); i <= Math.floor(hi / 40); i++) for (let j = Math.floor(dest.y / 25); j <= Math.floor(from / 25); j++) soft.push(...plateKeeps(r, i, j));
    // a lip in a vault hatch (three tiles or less in the top rows, holding nothing, under the opening) is laid again on
    // whichever side the stair comes up into the hatch from, so the stair may climb either way
    let hatch = null;
    if (dest.y <= 3 && dest.b - dest.a <= 2 && !holds(dest)) for (const l of r.links || []) { const x0 = l.i * 40 + l.hx; if (l.dir === 'N' && dest.a >= x0 - 1 && dest.b <= x0 + 6) hatch = [x0, x0 + 5]; }
    const lipKind = kindOf(dest);
    if (hatch) for (let x = dest.a; x <= dest.b; x++) r.set(x, dest.y, T.AIR);
    const reach = (c, y) => (K.passes(c, y) || (c >= dest.a && c <= dest.b));
    const near = (c, d) => hatch || (d > 0 ? c >= dest.a - 2 && c <= dest.a + 1 : c <= dest.b + 2 && c >= dest.b - 1);
    const any = hatch ? (c, d) => c - d >= hatch[0] && c - d <= hatch[1] && c >= hatch[0] && c <= hatch[1] && c + d >= hatch[0] && c + d <= hatch[1]
      : (c, d, y) => c >= dest.a - 2 && c <= dest.b + 2 && (d > 0 ? c <= dest.a + 1 : c >= dest.b - 1) && reach(c, y) && !inKeep(Math.min(c, dest.a), Math.max(c, dest.b), y);   // it comes up facing the ledge: never with the ledge behind its head
    // a designed room may name the bays of its set pieces (r.stairKeep: [[x0, y0, x1, y1]] tiles, a tomb, a fountain, an
    // organ): no step stands in one while the stair can be had without
    const SO = { soft, flights: [1, 2, 3, 4, 5], all: true, nmin: 3, nmax: 13, wide: 7, gaps: [3, 2], runs: [3],
      score: (p) => { let a = 1e9, b = -1e9; for (const s of p) { a = Math.min(a, s.x, s.x + s.d * (s.n - 1), s.c, s.c + s.d * (s.w - 1)); b = Math.max(b, s.x, s.x + s.d * (s.n - 1), s.c, s.c + s.d * (s.w - 1)); } const t = p[p.length - 1]; return (Math.max(0, c0 - 1 - a) + Math.max(0, b - c1 - 1)) * 0.05 + (near(t.c, t.d) ? 0 : 3); } };
    const q = (r.stairKeep && K.plan(from, rise, lo, hi, any, { ...SO, keep: [...keep, ...r.stairKeep] })) || K.plan(from, rise, lo, hi, any, { ...SO, keep });   // (a shaft too narrow for a landing at every turn keeps its ladder, to be widened by hand: never flights through each other)
    if (!q) { for (const [u] of saved) for (let x = u.a; x <= u.b; x++) r.set(x, u.y, T.PLAT); if (hatch) for (let x = dest.a; x <= dest.b; x++) r.set(x, dest.y, T.PLAT); fail('no stair fits, rise ' + (from - dest.y)); continue; }
    const kind = saved.map(([, k]) => k).find(Boolean) || kindOf(dest);
    for (const [u] of saved) { if (r.pl) delete r.pl[u.a + ',' + u.y]; }
    // the chains the ledges hung by go with them; the rails of a plank ladder are cut off at the head of the stair
    if (r.poles) { const top = dest.y * TILE, foot = from * TILE, out = [];
      for (const p of r.poles) { const px = p.x / TILE;
        if (px < c0 - 0.5 || px > c1 + 1.5 || p.y1 <= top + 4 || p.y0 >= foot) { out.push(p); continue; }
        if (p.y1 > foot + 4) { out.push(p); continue; }   // what it carries hangs on below the stair's foot: its rod passes behind the flight, whole
        if (saved.some(([u]) => Math.abs(p.y1 - u.y * TILE) <= 4 && px >= u.a - 0.5 && px <= u.b + 1.5)) continue;   // what hung a ledge that is gone goes with it
        if (p.y0 < top - 8) out.push({ ...p, y1: top }); }
      r.poles = out; }
    // a landing is the area's own plain ledge (never the hung plank or winder it replaced), listed in r.stairLands: in a
    // room laid out by hand the stair painter carries it (src/stairart.js); in a grown one a post does, where it stands
    // free over a floor
    const END = K.build(q, r.kit ? {} : { post: (x, y0, y1) => { for (let y = y0 + 1; y < y1; y++) if (r.at(x, y) !== T.AIR || slope(x - 1, y) || slope(x + 1, y)) return; if (y1 - y0 > 12) return;
        (r.feats = r.feats || []).push({ k: 'col', x: x * TILE + 8, y0: (y0 + 1) * TILE, y1: y1 * TILE, post: true }); } });
    if (hatch) {   // the lip, two tiles on the side the stair came up
      const a = Math.min(END.c, END.c + END.d), b = Math.max(END.c, END.c + END.d); if (r.pl) delete r.pl[dest.a + ',' + dest.y];
      for (let x = a; x <= b; x++) if (r.at(x, dest.y) === T.AIR) r.set(x, dest.y, T.PLAT);
      let a0 = a; while (r.at(a0 - 1, dest.y) === T.PLAT) a0--; if (r.pl && lipKind) r.pl[a0 + ',' + dest.y] = lipKind; stood.add(a0 + ',' + dest.y);
    } else {
      for (let x = Math.min(END.c, dest.a); x <= Math.max(END.c, dest.b); x++) if (r.at(x, dest.y) === T.AIR) r.set(x, dest.y, T.PLAT);   // the top ledge reaches the head of the stair
      if (r.pl && kindOf(dest) && END.c < dest.a) { r.pl[END.c + ',' + dest.y] = kindOf(dest); delete r.pl[dest.a + ',' + dest.y]; }
      let a = Math.min(END.c, dest.a); while (r.at(a - 1, dest.y) === T.PLAT) a--; stood.add(a + ',' + dest.y); }
    for (const s of q) (r.newFlights = r.newFlights || []).push({ x: s.x, y: s.f - 1, d: s.d, n: s.n });
    // a column standing against the back wall where the stair now runs is taken down (never a stair through a pillar)
    if (r.feats) r.feats = r.feats.filter((c) => c.k !== 'col' || c.post || !q.some((s) => { for (let i = 0; i < s.n; i++) { const cx = s.x + s.d * i, cy = s.f - 1 - i; if (Math.abs(cx * TILE + 8 - c.x) < 24 && cy * TILE + 16 > c.y0 + 8 && cy * TILE < c.y1 - 8) return true; } return false; }));
    made++;
  }
  if (made) { r.fl = null; r.unladdered = made; }
  return made;
}

// ---- A stair runs right through to the next room. (The owner's: "I hate that there's stairs that end and then I have to
// jump to get to the next screen.") The flight that comes up to a hatch does not stop at a lip under it: it climbs on
// through the vault, two steps in this room and two in the floor of the room over it, and its head is flush in that
// floor (src/rooms.js deckHead: walked straight across; DOWN at its head and he goes down it). Which hatches, and where
// their flights come up, is baked (THROUGH in src/stairplans.js, by tools/bake_stairs.mjs), so neither room has to build
// the other to know: 'the room under:the cell of its hatch' -> [column, direction, steps], the column of the first step
// over the old lip. `past` holds the few tiles of the next room his feet and head may be in before the view goes with him.
const CWT = 40;
export const throughOf = (id, i) => (globalThis.__stairThrough || THROUGH)[id + ':' + i];
export function throughHatches(r) {
  r.past = null; const H = r.h, put = (x, y, t) => { (r.past = r.past || new Map()).set(y * 4096 + x, t); };
  for (const l of r.links || []) {
    if (l.dir !== 'N' && l.dir !== 'S') continue; l.thru = null;
    const up = l.dir === 'N', o = up ? r : ROOMS[l.to]; if (!o || !o.links) continue;
    const dx = up ? 0 : (o.mapX - r.mapX) * CWT, m = up ? l : o.links.find((k) => k.dir === 'N' && k.to === r.id && k.i * CWT + k.hx + dx === l.i * CWT + l.hx), t = m && throughOf(o.id, m.i); if (!t) continue;
    const c = t[0] + dx, d = t[1], n = t[2], x0 = l.i * CWT + l.hx, k = d > 0 ? T.UP : T.DOWN, span = (a, b) => [Math.min(a, b), Math.max(a, b)];
    l.thru = { c, d, n }; const [a, b] = span(c - 4 * d, c + 3 * d), step = (i) => [c + i * d, 1 - i];   // step 0 the first over the lip, in this room's row 1 (the room under's)
    const lay = (x, y, v) => { if (y >= 0 && y < H) { r.set(x, y, v); if (r.bm) r.bm[y * r.w + x] = 0; } else put(x, y, v); }, off = up ? 0 : H;   // off: the row the room under's row 0 is in this one's rows
    // the vault of the room under it, and the floor of the room over it, opened no more than he needs
    const [u0, u1] = span(c - 2 * d, c + 3 * d); l.open = up ? [a, b] : [u0, u1];
    const cell = (x, y, open, v) => { if (y >= 0 && y < H && !open && (x < x0 || x > x0 + 5)) return; lay(x, y, open ? v : T.SOLID); };   // (inside the room only the old mouth is closed again: what else its vault has is its own)
    for (let x = Math.max(1, Math.min(a, x0) - 4); x <= Math.min(r.w - 2, Math.max(b, x0 + 5) + 4); x++) {
      const q = (x - c) * d;   // tiles on from the first step, the way it climbs
      cell(x, off + 1, q >= -4 && q <= 3, T.AIR); cell(x, off, q >= -3 && q <= 3, T.AIR); cell(x, off - 1, x >= u0 && x <= u1, T.AIR); cell(x, off - 2, x >= u0 && x <= u1, T.PLAT);
    }
    if (up) { for (let x = x0 - 2; x <= x0 + 7; x++) if (r.at(x, 2) === T.PLAT) { r.set(x, 2, T.AIR); if (r.pl) delete r.pl[x + ',2']; } }   // the lip it used to end on
    for (let i = up ? 0 : -n; i < 4; i++) { const [x, y] = step(i); lay(x, off + y, k); }
    if (!up) { const [x, y] = step(-n - 1); for (let j = -1; j < 4; j++) put(x - d * j, off + y, T.PLAT); }   // and the landing its last flight stands on
  }
  // what stood on the floor where a stair now comes up is moved along to whole floor beside it
  for (const l of r.links || []) if (l.dir === 'S' && l.thru) for (const e of r.ents || []) { const y = Math.round(e.y / TILE); let x = Math.floor(e.x / TILE); if (y !== H - 2 || e.type === 'foe' || x < l.open[0] || x > l.open[1]) continue;
    for (let k = 1; k < 14; k++) { const q = [l.open[0] - k, l.open[1] + k].find((v) => v > 2 && v < r.w - 3 && r.at(v, H - 2) === T.SOLID && r.at(v, H - 3) === T.AIR && r.at(v, H - 4) === T.AIR && !r.ents.some((o) => o !== e && Math.round(o.y / TILE) === y && Math.abs(Math.floor(o.x / TILE) - v) < 2) && !(r.doors || []).some((d) => Math.abs(d.x / TILE - v) < 4 && Math.round((d.y + d.h) / TILE) === y)); if (q !== undefined) { e.x += (q - x) * TILE; break; } } }
  if (r.past) r.fl = null;
}
