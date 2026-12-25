// Where the surveyor's stands (src/charts.js CHARTS `at`) may stand, and whether each does:
//   node tools/chart_spots.mjs             checks every stand and every chart: must report 0 faults
//   node tools/chart_spots.mjs --propose   lists good places, an area a line: [room, tile x, floor row] and how many rooms in
// A stand is set by the lore stones' own rule (tools/lore_spots.mjs `spotFault`), in a plain room of its own area: no secret,
// arena, font, ring or relic room, no scenario's, none that has a lore stone. It is reached without a relic: its room lies
// a few rooms in from the area's way in by ways that ask for nothing, and he can walk to it along the floor from a doorway.
import { loadWorld, spotFault } from './lore_spots.mjs';
const R = new URL('../', import.meta.url).pathname, W = await loadWorld(), { ROOMS, TILE, T } = W;
const { AREA } = await import(R + 'src/castle.js'), { PLAQUES } = await import(R + 'src/lore.js'), { scenOf } = await import(R + 'src/scenario.js').then((m) => ({ scenOf: m.scenOf || m.scenFor || null }), () => ({ scenOf: null }));
const lored = new Set(PLAQUES.map((q) => q.room)), inArea = (a) => Object.values(ROOMS).filter((r) => r.area === a);
const nexts = (r) => { if (r.gen && r.at) r.at(0, 0); const o = new Set(); for (const l of r.links || []) if (!l.gate) o.add(l.to); for (const d of r.doors || []) if (d.to) o.add(d.to); return [...o]; };
// how many rooms in from the area's edge each of its rooms is, by ways that ask for nothing
export function depths(area) {
  const order = (id) => { const r = ROOMS[id], a = r && AREA[r.area]; return a ? a.order : -1; }, me = AREA[area].order, d = new Map(), q = [];
  for (const r of inArea(area)) if (nexts(r).some((t) => ROOMS[t] && ROOMS[t].area !== area && order(t) < me)) { d.set(r.id, 0); q.push(r.id); }
  if (!q.length) for (const r of inArea(area)) if (nexts(r).some((t) => ROOMS[t] && ROOMS[t].area !== area)) { d.set(r.id, 0); q.push(r.id); }
  while (q.length) { const id = q.shift(); for (const t of nexts(ROOMS[id])) if (ROOMS[t] && ROOMS[t].area === area && !d.has(t)) { d.set(t, d.get(id) + 1); q.push(t); } }
  return d; }
// he can walk to tile x along floor row y from a doorway of the room: solid under every step, and room for him over it; or it is the prize behind a bad wall (tools/check_gins.mjs sees to it that an engine brings that down)
export function walked(r, x, y) {
  const free = (i) => r.at(i, y) === T.SOLID && [1, 2, 3, 4].every((k) => r.at(i, y - k) !== T.SOLID);
  if ((r.gins || []).some((g) => g.k === 'breach' && Math.abs(g.x - x) < 9 && Math.abs(g.y + (g.h || 4) - y) < 1)) return free(x);
  return (r.doors || []).some((d) => { if (Math.abs((d.y + d.h) / TILE - y) > 0.6) return false; const a = Math.max(0, Math.min(r.w - 1, Math.floor((d.x + d.w / 2) / TILE))), s = a < x ? 1 : -1; for (let i = a; i !== x; i += s) if (i > 1 && i < r.w - 2 && !free(i)) return false; return free(x); }); }
const PLAIN = new Set([undefined, 'room', 'vest']);
export function chartFault(area, q, deep = depths(area)) {
  if (!q) return 'no stand'; const [id, x, y] = q, r = ROOMS[id]; if (!r) return 'no room ' + id; if (r.area !== area) return id + ' is in ' + r.area;
  if (!PLAIN.has(r.kind)) return id + ' is a ' + r.kind + ' room'; if (lored.has(id)) return id + ' has a lore stone'; if (scenOf && scenOf(r)) return id + ' has a scenario';
  if (!deep.has(id)) return id + ' cannot be come to without a relic'; const f = spotFault(W, r, x, y); if (f) return f; if (!walked(r, x, y)) return 'not walked to from a doorway'; return null; }
if (process.argv[2] === '--propose') {
  for (const a of Object.keys(AREA)) { const deep = depths(a), out = [], most = Math.max(0, ...deep.values());
    for (const r of inArea(a)) { if (!PLAIN.has(r.kind) || lored.has(r.id) || !deep.has(r.id)) continue; let best = null; for (let y = 5; y < r.h; y++) for (let x = 3; x < r.w - 3; x++) { if (chartFault(a, [r.id, x, y], deep)) continue; const u = x / r.w, k = Math.abs(u - 0.5); if (!best || k < best[3]) best = [r.id, x, y, k]; } if (best) out.push([best[0], best[1], best[2], deep.get(r.id), (ROOMS[r.id].name || '').slice(0, 22)]); }
    out.sort((p, q) => Math.abs(p[3] - 4) - Math.abs(q[3] - 4)); console.log(a, 'of', most, out.slice(0, 5).map((o) => o.join(',')).join('  |  ')); }
} else {
  const { CHARTS, CHART_IDS } = await import(R + 'src/charts.js'), { ITEM, kindOf, ownList } = await import(R + 'src/gear.js'); let bad = 0; const say = (m) => { bad++; console.log(m); };
  for (const a of Object.keys(AREA)) if (a !== 'bellmourn' && !CHARTS['chart_' + a]) say(a + ': no chart');
  const seen = new Set(); for (const id of CHART_IDS) { const c = CHARTS[id], f = chartFault(c.area, c.at); if (f) say(`${id} at ${c.at}: ${f}`); if (seen.has(c.at[0])) say(id + ': two stands in ' + c.at[0]); seen.add(c.at[0]); if (ITEM(id) !== c || kindOf(id) !== 'chart' || ownList(id) !== 'charts') say(id + ': not known as a thing he can own'); if (!c.text || !c.note) say(id + ': nothing written on it'); }
  console.log(CHART_IDS.length, 'charts,', bad, 'faults'); process.exitCode = bad ? 1 : 0;
}
