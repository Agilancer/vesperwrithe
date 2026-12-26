// The surveyor's charts: one of each part of the land. A chart lays the plan of its place on the map before he has walked
// it, in a colour of its own (src/ui.js drawMap); walked, a room takes the map's own colour. It shows every room but those
// that were meant to be hidden, and marks the fonts, the Wayrings and the shops in them, never a lord or a relic.
//   Each is FOUND once on the surveyor's stand, somewhere in the place it draws (`at`: room, tile x, floor row; the rule and
//   the check: node tools/chart_spots.mjs), and can be BOUGHT before that: of Malakor in Bellmourn the woods' and the
//   city's, of Master Pell the castle's, never more than two levels past the deepest he has been.
//   `note` is what Ansgar Pike, surveyor, wrote on the back. He was paid to draw the city and then the castle, and drew
//   his way in to the last sheet. Read in order they are his story; keep each to one dry line or two.
// Pure data and rules: no drawing here (the stand: src/enemies.js; pictures: tools/art/charts.mjs, the pack `charts`).
import { G } from './state.js';
import { AREA } from './castle.js';
import { ROOMS } from './rooms.js';

const SHEETS = {
  woods: [['woods_3', 19, 20], 'PACED IN ONE DAY. ELEVEN HUNDRED TREES, NINE OF THEM IN USE.'],
  barbican: [['barbican_3', 20, 23], 'THE GUARD ASKED WHY I WANTED THE WALLS MEASURED. TO LEARN HOW FAST ONE MIGHT LEAVE, I SAID. HE LAUGHED.'],
  chainmarket: [['chainmarket_3', 23, 23], 'EVERY STALL IS MARKED. THE PRICES ARE NOT. I WOULD NOT UPSET ANYONE.'],
  cinder: [['cinder_c', 23, 23], 'A STREET HERE MOVES WHENEVER A ROOF COMES DOWN. THIS WAS TRUE ON TUESDAY.'],
  rookeries: [['rookeries_4', 38, 48], 'COUNTED THE STAIRS TWICE AND HAD TWO ANSWERS. I HAVE DRAWN THE ONE I SURVIVED.'],
  barracks: [['barracks_3', 23, 23], 'A SERGEANT CORRECTED MY NORTH. IT IS NOT NORTH, BUT HE WAS VERY SURE.'],
  boneyards: [['boneyards_b', 43, 23], 'THE DEAD KEEP GOOD STRAIGHT ROWS. THE EASIEST WARD I EVER DREW.'],
  wharf: [['wharf_7', 40, 23], 'SOUNDED THE HARBOUR AT NINE FATHOMS. SOMETHING SOUNDED BACK.'],
  tanners: [['tanners_3', 18, 23], 'DRAWN QUICKLY, AND FROM UPWIND.'],
  magesrise: [['magesrise_8', 40, 23], 'MY COMPASS TURNED ALL NIGHT. I TRUSTED THE GUTTERS INSTEAD. WATER DOES NOT LIE.'],
  dukesrow: [['dukesrow_3', 20, 23], 'FOUR DUKES PAID ME TO DRAW THEIR HOUSES LARGER. ALL FOUR ARE WRONG.'],
  gardens: [['gardens_5', 12, 23], 'NOT ONE FLOOR WAS WHERE I DREW IT. I HAVE MARKED THE CHAINS, WHICH STAY PUT.'],
  sunken: [['sunken_7', 30, 21], 'DRAWN BETWEEN TIDES, WITH ONE EYE ON THE STAIR. THE INN IS OPEN. THE INN IS ALWAYS OPEN.'],
  mines: [['mines_2', 7, 48], 'EVERY LEVEL IS WHERE THEY SAID. EVERY ROOF IS SOMEWHERE ELSE BY NOW.'],
  carnival: [['carnival_2', 20, 48], 'SURVEYED FROM THE BIG WHEEL, FOUR TIMES ROUND, BECAUSE NOBODY WOULD STOP IT.'],
  inverted: [['inverted_3', 106, 25], 'DRAWN LOOKING DOWN, AND HELD UP TO A GLASS TO CHECK. EVERY STAIR IS WHERE IT SHOULD BE. THAT IS WHAT WORRIES ME.'],
  approach: [['approach_b', 20, 23], 'MY LAST SHEET OF THE CITY. THE CASTLE WANTS A SURVEYOR. THE PAY IS ODDLY GOOD.'],
  cloister: [['cloister_7', 45, 23], 'FIRST WEEK WITHIN. NOBODY HAS SAID WHAT THE CHARTS ARE FOR. I SHALL ASK TOMORROW.'],
  undercroft: [['undercroft_n', 73, 23], 'THE STEWARD SAYS NOTHING LIVES DOWN HERE. HE SAID IT FROM THE TOP OF THE STAIR.'],
  chapel: [['chapel_1h', 28, 23], 'ELEVEN BELLS ON THE BUILDER\'S PLAN. I HEAR TWELVE.'],
  stacks: [['stacks_1y', 16, 23], 'LOST TWO DAYS AMONG THE HISTORIES. ATE A BOOKMARK.'],
  lab: [['lab_2s', 12, 23], 'DO NOT TOUCH THE GREEN ONES. THIS IS NOT A SURVEYING REMARK.'],
  aqueduct: [['aqueduct_35', 27, 23], 'IN THE THIRD GALLERY THE WATER RUNS UPHILL. I HAVE DRAWN IT RUNNING DOWN, FOR MY NERVES.'],
  ossuary: [['ossuary_3p', 40, 23], 'NOT ONE WALL HERE IS STONE. I HAVE STOPPED KNOCKING ON THEM.'],
  armoury: [['armoury_4a', 40, 23], 'SIX HUNDRED SUITS STAND IN ROWS. I COUNTED THEM AGAIN ON THE WAY OUT. SIX HUNDRED AND ONE.'],
  conservatory: [['conservatory_4o', 40, 23], 'THE EAST PATH WAS OPEN WHEN I DREW IT. ROSES ARE QUICKER THAN THEY LOOK.'],
  menagerie: [['menagerie_56', 37, 23], 'EVERY CAGE IS MARKED. THE EMPTY ONES ARE MARKED TWICE.'],
  mirrors: [['mirrors_5u', 21, 23], 'I DREW EACH ROOM ONCE. MY REFLECTION HAS THE BETTER HAND.'],
  foundry: [['foundry_6c', 28, 23], 'THE INK DRIES BEFORE IT MEETS THE PAGE. FORGIVE THE SCRATCHES.'],
  clock: [['clock_74', 40, 23], 'THE ROOMS HERE KEEP TIME. SO MUST YOU.'],
  observatory: [['observatory_7g', 41, 23], 'FROM THE GREAT GLASS I FOUND MY OWN STREET. THERE WERE NO LAMPS IN IT.'],
  ramparts: [['ramparts_7z', 71, 23], 'I ASKED TO GO HOME. THEY SHOWED ME HOW FAR DOWN IT WAS.'],
  oubliette: [['oubliette_8n', 20, 23], 'THEY HAVE LODGED ME NEARER THE WORK. THE BOLT IS ON THE OUTSIDE.'],
  keep: [['keep_97', 20, 23], 'HE CAME TO SEE THE SHEETS HIMSELF. HE ASKED ONLY WHERE THE WAYS OUT WERE.'],
  spire: [['spire_9s', 20, 23], 'THE LAST SHEET. WHOEVER HOLDS IT HAS COME FURTHER THAN I SHALL. MIND THE TOP STEP. ANSGAR PIKE.'],
};
// the rooms that belong to no area's list, and whose chart they are on
const BESIDE = { phobos_gate: 'barbican', road: 'approach', hall: 'cloister', library: 'cloister' };
export const CHARTS = {}; for (const [area, [at, note]] of Object.entries(SHEETS)) CHARTS['chart_' + area] = { id: 'chart_' + area, area, at, note, chart: true,
  get name() { return AREA[area].name.replace(/^the /i, '') + ' Chart'; }, get lv() { return AREA[area].lv || 1; },
  get text() { const n = AREA[area].name.replace(/^the /i, ''); return 'Lays the plan of ' + (/'s /.test(n) ? 'the ' + n : /'/.test(n) ? n : 'the ' + n) + ' on the map, walked or not. Rooms that were meant to be hidden are left off.'; } };
export const CHART_IDS = Object.keys(CHARTS);
export const chartWorth = (id) => Math.round((60 + 36 * CHARTS[id].lv) / 5) * 5;
export const areaOf = (r) => BESIDE[r.id] || r.area;
export const chartFor = (r) => CHARTS['chart_' + areaOf(r)] || null;
// is this room laid on the map by a chart he has?
export function charted(r) { const l = G.save && G.save.charts; return !!l && l.length > 0 && r.kind !== 'secret' && l.includes('chart_' + areaOf(r)); }
// the stand set in a room, if one is
const AT = {}; for (const c of Object.values(CHARTS)) AT[c.at[0]] = c; export const standIn = (room) => AT[room] || null;
// is there a Wayring in this room? (a grown room is not laid out till he comes to it: those that are not a ring's own room are named here;
// node tools/check_ringviews.mjs finds any that is missing)
const ALSO = new Set(['armoury_4b']);
export const ringIn = (r) => r.kind === 'warp' || ALSO.has(r.id) || (!r.gen && !!r.ents && r.ents.some((e) => e.type === 'warp'));
// what there is on a chart: rooms, how many of them he has walked, and what it marks in them
export function chartCount(id) {
  const a = CHARTS[id].area, seen = (G.save && G.save.seen) || {}, n = { rooms: 0, walked: 0, rings: 0, fonts: 0, shops: 0 };
  for (const r of Object.values(ROOMS)) { if (!r.mapW || r.kind === 'secret' || areaOf(r) !== a) continue; n.rooms++; let w = false; for (let j = 0; j < r.mapH && !w; j++) for (let i = 0; i < r.mapW; i++) if (seen[r.mapX + i + ',' + (r.mapY + j)]) { w = true; break; } if (w) n.walked++;
    const has = (t) => !r.gen && r.ents.some((e) => e.type === t); if (ringIn(r)) n.rings++; if (r.kind === 'save' || has('save')) n.fonts++; if (has('npc')) n.shops++; }
  return n; }
// what each of the two who deal in charts has out: three at most of the lands he keeps, the last
// places Lord Straker has set foot in and has not walked the whole of, and then what comes next
const SELLS = { malakor: (a) => a.order < 100, librarian: (a) => a.order >= 100 };
export function chartsSold(who, deep) {
  const f = SELLS[who], own = (G.save && G.save.charts) || []; if (!f) return [];
  const l = CHART_IDS.filter((id) => f(AREA[CHARTS[id].area])).sort((a, b) => AREA[CHARTS[a].area].order - AREA[CHARTS[b].area].order), open = l.filter((id, i) => i === 0 || CHARTS[id].lv <= Math.max(1, deep) + 2).filter((id) => { if (own.includes(id) || (CHARTS[id].area === 'inverted' && !G.save?.cleared)) return false; const c = chartCount(id); return c.walked < c.rooms; });
  const begun = open.filter((id) => chartCount(id).walked > 0).slice(-2), next = open.filter((id) => !chartCount(id).walked).slice(0, 3 - begun.length); return [...begun, ...next].sort((a, b) => AREA[CHARTS[a].area].order - AREA[CHARTS[b].area].order); }
