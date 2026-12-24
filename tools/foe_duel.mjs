// Is a foe worth fighting? Each kind alone on a plain floor against the hero its depth expects, and three bots:
//   node tools/foe_duel.mjs <kind,...|area:<id>|family:<name>|bundle:<file>|all> [--part 1/4] [--dry] [--long] [--trace [idler|masher|reader] [ticks]]
//     (serve first: python tools/serve.py 8410; PORT=<n> for another)
//   area:<id>      every kind that stands in that area's rooms (or names it), fought at that area's depth
//   family:<name>  a family by its id or its file (src/foes/<name>.js), its remade kinds with it
//   --part i/n     the i-th slice of n, so that several can run side by side; each writes only its own rows
//   --dry          print, write nothing;  --long: every column in the printed table too
//   --trace        one kind, one bot, told tick by tick: what it began, when it was live, who was hit
// The hero is what the road would have made him by the depth where the kind first stands (roadLevel, the vessels, a
// middling sword and harness: as src/practice.js and tools/balance.mjs). One browser page plays every duel with the game
// stepped by hand and nothing drawn (its pictures are blanks), a few thousand ticks a second.
//   the idler   stands still for forty seconds, and cannot die: what it comes to him with, how often, and what it costs him
//   the masher  walks straight at it and strikes, eight fights: does it get a blow out before it falls, how many blows it takes
//   the reader  keeps out of reach, answers each tell 12 ticks after it starts, and strikes in the opening. He is no genius:
//               he LEARNS what answers each attack (a dodge, a step off, a jump, a jump over, a crouch, at once or late), as
//               a player does, against a foe that is kept alive; then he fights it four times for its life. An attack he has
//               tried everything against and is still hit by more often than not is one that cannot be read
// What the columns mean is at the head of docs/research/foe_duels.md, which this tool keeps (a row a kind; a run replaces
// only the rows it has measured). The verdict's flags:
//   DULL      one attack only (a fodder is allowed one), or it stands idle over 40% of the time
//   TOOTHLESS the idler loses under 20% of his life a minute, or (no fodder) it dies before it has acted
//   UNFAIR    a wind-up under 18 ticks, a hit from off the screen, a string of blows with no way out, or an attack no answer beats
//   SPONGE    over 8 blows to fell
//   STATUE    it never moves
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import './_headless.mjs';

const args = process.argv.slice(2), flag = (n) => args.includes('--' + n), optAt = (n) => args.indexOf('--' + n);
const want = args[0] && !args[0].startsWith('--') ? args[0] : 'all', part = optAt('part') >= 0 ? args[optAt('part') + 1].split('/').map(Number) : [1, 1];
const PORT = process.env.PORT || 8410, MD = fileURLToPath(new URL('../docs/research/foe_duels.md', import.meta.url));

// ---------------------------------------------------------------- where each kind stands, read in node
const { G: NG, WEAPONS, roadLevel, VESSEL } = await import('../src/state.js');
const { ROOMS } = await import('../src/rooms.js');
const { AREA, roomLv } = await import('../src/castle.js');
await import('../src/phobos.js'); await import('../src/woods.js'); await import('../src/town.js');
const { KINDS, FAMILIES } = await import('../src/foes/index.js');
const { ALL_IDS, ITEM, kindOf } = await import('../src/gear.js');
const { atkOf } = await import('../src/heft.js');
const { tierAt, tierOf } = await import('../src/magic.js');
const med = (a, q = 0.5) => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[Math.min(b.length - 1, Math.floor(b.length * q))] : 0; };
const order = (id) => (AREA[id] ? AREA[id].order : id === 'road' ? 102 : id === 'hall' ? 102.5 : 999);
const stands = {};   // kind -> area -> [levels]
for (const r of Object.values(ROOMS)) {
  r.at(0, 0); const a = r.area || (/^woods_/.test(r.id) ? 'woods' : r.id), put = (k, lv) => { if (KINDS[k]) ((stands[k] ||= {})[a] ||= []).push(lv ?? roomLv(r)); };
  for (const s of r.spawns || []) put(s.kind, s.lv); for (const e of r.ents || []) if (e.type === 'foe') put(e.kind, e.lv);
  for (const z of r.zones || []) for (const k of z.kinds) put(k, z.lv);
}
function homeOf(k, area) {   // the first area of the journey it stands in (or names), and its level there
  const S = stands[k] || {}, here = Object.keys(S).filter((a) => order(a) < 999).sort((a, b) => order(a) - order(b)), named = (KINDS[k].areas || []).filter((a) => AREA[a]).sort((a, b) => order(a) - order(b));
  const a = area || here[0] || named[0] || 'cloister', L = S[a]; return { area: a, lv: L ? med(L) : AREA[a] ? AREA[a].lv : 3, placed: Object.values(S).reduce((n, l) => n + l.length, 0) };
}
// a family by the file it is written in: what a worker's bundle is made of
export const fileOf = (k) => { const f = KINDS[k].was || KINDS[k].family, F = { ironguard: 'knights', sworn: 'knights', regents: 'knights', pestilence: 'knights', oathbound: 'knights' }; return F[f] || (/^wake\d/.test(f) ? 'wake' : /^portent\d/.test(f) ? 'portents' : /^vigil_/.test(f) ? 'vigil' : /^procession_/.test(f) ? 'procession' : f); };
let kinds = Object.keys(KINDS), area = null;
if (want.startsWith('area:')) { area = want.slice(5); kinds = kinds.filter((k) => (stands[k] && stands[k][area]) || (KINDS[k].areas || []).includes(area)); }
else if (want.startsWith('home:')) kinds = kinds.filter((k) => want.slice(5).split(',').includes(homeOf(k).area));   // the kinds he meets FIRST in these areas
else if (want.startsWith('family:')) { const w = want.slice(7).split(','); kinds = kinds.filter((k) => w.includes(KINDS[k].family) || w.includes(KINDS[k].was) || w.includes(fileOf(k))); }
else if (want !== 'all') { kinds = want.split(','); for (const k of kinds) if (!KINDS[k]) { console.error('no such kind: ' + k); process.exit(1); } }
kinds.sort((a, b) => order(homeOf(a, area).area) - order(homeOf(b, area).area) || fileOf(a).localeCompare(fileOf(b)) || a.localeCompare(b));
kinds = kinds.filter((_, i) => i % part[1] === part[0] - 1);
// his arms and harness at a level: the middle of what lies about at that depth (tools/balance.mjs)
const vesselsBy = (lv) => Math.round(lv <= 5 ? 1 + 3.6 * lv : 19 + (lv - 5) * 2.1), heroes = {};
function heroAt(lv) {
  if (heroes[lv]) return heroes[lv]; const T = Math.max(0, tierAt(lv) - 1); let def = 0;
  for (const slot of ['helm', 'armour', 'scarf', 'boots', 'ring', 'amulet']) { const pool = ALL_IDS.filter((id) => kindOf(id) === slot && ITEM(id) && !ITEM(id).rare && Math.abs(tierOf(id) - T) <= 1); if (pool.length) def += med(pool.map((id) => ITEM(id).def || 0)); }
  const blades = Object.values(WEAPONS).filter((w) => w.type === 'sword' && !w.rare && Math.abs(w.tier - T) <= 1);
  return (heroes[lv] = { lvl: roadLevel(lv), life: VESSEL.life * Math.round(0.6 * vesselsBy(lv)), def, atk: blades.length ? med(blades.map(atkOf)) : 8 });
}
const jobs = kinds.map((k) => { const h = homeOf(k, area); return { kind: k, ...h, hero: heroAt(h.lv), file: fileOf(k), rare: KINDS[k].rare || 0 }; });

// ---------------------------------------------------------------- the page
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find((p) => existsSync(p) && !p.endsWith('chromium'));
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox'] });
const pg = await b.newPage({ viewport: { width: 1280, height: 720 } }), errs = [];
pg.on('pageerror', (e) => { const s = String(e.stack || e); if (!/src\/flags\.js/.test(s) && !errs.includes(s)) errs.push(s); });   // (its flags cannot be cut out of blank pictures)
await pg.addInitScript(() => {
  // no sound, no pictures: every image is a blank of one pixel that is there at once
  delete window.AudioContext; delete window.webkitAudioContext;
  window.Image = function () { const c = document.createElement('canvas'); c.width = c.height = 1; let s = ''; Object.defineProperty(c, 'src', { get: () => s, set(v) { s = v; Promise.resolve().then(() => { if (c.onload) c.onload(); }); } }); return c; };
});
await pg.route('**/src/main.js*', async (r) => { const q = await r.fetch(); await r.fulfill({ response: q, body: (await q.text()).replace('window.__game = {', 'window.__game = { tick: update,') }); });   // the game's own tick, without its picture
await pg.goto(`http://127.0.0.1:${PORT}/index.html?play=new&room=cloister_a&abil=raven,slide&touch=0`);
await pg.waitForFunction(() => window.__game && window.__game.tick && window.__game.G.player && window.__game.G.room, null, { timeout: 60000 });
await pg.evaluate(() => window.__game.stop());
await pg.evaluate(bench); if (flag('salt')) await pg.evaluate((s) => { window.__salt = s; }, args[optAt('salt') + 1]);   // (--salt <word>: other dice)

if (flag('trace')) {
  const i = optAt('trace'), bot = /^(idler|masher|reader)$/.test(args[i + 1] || '') ? args[i + 1] : 'idler', n = +(args.slice(i + 1).find((v) => /^\d+$/.test(v)) || 900);
  for (const j of jobs) { const T = await pg.evaluate(({ j, bot, n }) => window.__duel.trace(j, bot, n), { j, bot, n }); console.log(`${j.kind} against the ${bot} (${j.area}, level ${j.lv}; he is level ${j.hero.lvl}):`); for (const l of T) console.log('  ' + l); }
  if (errs.length) console.log('errors: ' + errs.slice(0, 3).join(' | ')); await b.close(); process.exit(0);
}
if (flag('stagger')) {   // every foe that has a bar, broken five or six times in forty seconds
  let bad = 0, n = 0; for (const j of jobs) { if (!KINDS[j.kind].armour || KINDS[j.kind].named) continue; n++; let r; try { r = await pg.evaluate((q) => window.__duel.stagger(q), j); } catch (e) { r = { err: String(e).slice(0, 200) }; }
    const why = r.err ? r.err : r.none ? r.none : !r.broke ? 'never broke' : r.never ? `${r.never} times it would not break` : r.free > 1 && r.acts < Math.max(1, r.free * 0.25) ? 'it did not fight on' : ''; if (why) bad++;
    if (why || flag('v')) console.log(`${j.kind.padEnd(18)} ${why || 'ok'}  (broke ${r.broke}, blows ${r.acts} of ${r.free})`); }
  console.log(`${n} kinds in armour broken: ${bad} faults; ` + (errs.length ? 'errors: ' + errs.slice(0, 4).join(' | ') : 'no console errors')); await b.close(); process.exit(bad || errs.length ? 1 : 0);
}
const rows = [], t0 = Date.now();
for (const j of jobs) {
  let r; try { r = await pg.evaluate((q) => window.__duel.run(q), j); } catch (e) { r = { kind: j.kind, err: String(e).slice(0, 160) }; }
  const w = verdict({ ...j, ...r }); rows.push(w); print(w);
}
const n = (f) => rows.filter((r) => r.flags && r.flags.some((x) => x.startsWith(f))).length, sum = (R) => { const c = (f) => R.filter((r) => r.flags.some((x) => x.startsWith(f))).length; return `${R.length} kinds: ${R.filter((r) => !r.flags.length).length} clean, DULL ${c('DULL')}, TOOTHLESS ${c('TOOTHLESS')}, UNFAIR ${c('UNFAIR')}, SPONGE ${c('SPONGE')}, STATUE ${c('STATUE')}`; };
console.log(sum(rows) + `  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
console.log(errs.length ? 'errors: ' + errs.slice(0, 4).join(' | ') : 'no console errors');
await b.close();
if (!flag('dry') && !area) write(rows);

// ---------------------------------------------------------------- what the numbers say
function verdict(r) {
  if (r.err) { r.flags = ['ERROR']; r.score = 0; r.why = [r.err]; return r; }
  const F = [], why = [], A = r.attacks, N = A.filter((x) => !/^(walk|idle|move|run|hover)\d*$/.test(x.name)).length, fod = (r.fodder = r.htk <= 2);
  if (N < 2 && !(fod && N === 1)) { F.push('DULL'); why.push(N ? 'one attack' : 'no attack seen'); }
  if (r.idle > 0.4) { if (!F.includes('DULL')) F.push('DULL'); why.push(`idle ${pct(r.idle)}`); }
  if (r.perMin < 0.2) { F.push('TOOTHLESS'); why.push(`${pct(r.perMin)} of his life a minute`); }
  if (!fod && r.acted < 0.5) { if (!F.includes('TOOTHLESS')) F.push('TOOTHLESS'); why.push(`falls before it acts ${pct(1 - r.acted)}`); }
  const U = [];
  for (const a of A) if (a.wind < 18 && a.n > 1 && !a.far) U.push(`${a.name} after ${a.wind}`);
  if (r.offscreen) U.push(`${r.offscreen} hits from off the screen`); if (r.lock >= 4) U.push(`${r.lock} blows in a string`); if (r.reelTouch) U.push(`${r.reelTouch} touches while it reels`);
  for (const a of A) if (a.tried >= 8 && a.best < 0.5) U.push(`no answer to ${a.name} (${pct(a.best)})`);
  if (U.length) { F.push('UNFAIR'); why.push(...U); }
  if (r.htk > 8) { F.push('SPONGE'); why.push(`${r.htk} blows`); }
  if (r.way < 40) { F.push('STATUE'); why.push('it never moves'); }
  r.flags = F; r.why = why;
  let s = 100; s -= F.includes('DULL') ? 25 : 0; s -= F.includes('TOOTHLESS') ? 20 : 0; s -= Math.min(30, U.length * 12); s -= F.includes('SPONGE') ? 15 : 0; s -= F.includes('STATUE') ? 15 : 0;
  s += Math.min(8, (N - (fod ? 1 : 2)) * 4); s -= Math.max(0, r.idle - 0.25) * 40; s -= r.rhythm < 0.12 ? 6 : 0; s -= r.oor > 0.45 ? 8 : 0; s -= r.unhurt ? 0 : 6; r.score = Math.max(0, Math.min(100, Math.round(s))); return r;
}
function pct(v) { return Math.round(v * 100) + '%'; }
function atks(r) { return r.attacks.map((a) => `${a.name} ${a.wind}/${a.live}/${a.rest} ${pct(a.share)}${a.ans ? ' ' + a.ans : ''}`).join(', '); }
function print(r) {
  if (r.err) { console.log(`${r.kind.padEnd(16)} ERROR ${r.err}`); return; }
  console.log(`${r.kind.padEnd(16)} ${String(r.score).padStart(3)}  ${(r.flags.join(' ') || 'ok').padEnd(18)} atk ${r.attacks.length}  first ${r.first.map((v) => v ?? '-').join('/')}  htk ${r.htk}${r.turned ? '+' + r.turned : ''} in ${r.ttk}s  ${pct(r.perMin)}/min  idle ${pct(r.idle)}  reader ${r.won}/${r.fights}, unhurt ${r.unhurt}${r.why.length ? '  : ' + r.why.join('; ') : ''}`);
  if (flag('long')) console.log(' '.repeat(18) + atks(r) + (r.none.length ? '  | came to nothing: ' + r.none.join(', ') : ''));
}
function write(R) {
  const HEAD = `# The foe duels

Kept by \`node tools/foe_duel.mjs <kind,...|area:<id>|family:<name>|home:<area,...>|all>\` (its header says how the three bots play). A run replaces only the rows it measured.

- **lv** the depth it is fought at: where it first stands on the journey. **score** a rough mark out of a hundred.
- **attacks** each one seen: \`name wind-up/live/recovery share-of-his-life answer\`. Wind-up in ticks from its start to its first live frame (the flight of a missile not counted;
  \`~\` before the name: its reach is a missile's), recovery from its last live tick to the moment it is at liberty; the answer is what the reader learned, and how often it held.
- **first** ticks to its first live attack against the idler, the masher and the reader. **acted** how many of the masher's fights it got a blow out in.
- **htk** blows of his that fell it (\`+n\`: blows it turned besides), **ttk** seconds the masher took. **/min** the share of his life the idler loses in a minute.
- **idle / stuck / away** the share of its time it stood doing nothing; walked and got nowhere; was where no blow of his reaches. **rhythm** how much the time between its attacks varies (standard deviation over mean).
- **reader** fights won of four, and in brackets those won unhurt; then the blows he took a fight.

`, COL = ['kind', 'home', 'lv', 'file', 'score', 'flags', 'attacks', 'first', 'acted', 'htk', 'ttk', '/min', 'idle', 'stuck', 'away', 'rhythm', 'reader', 'why'];
  const old = new Map(); if (existsSync(MD)) for (const l of readFileSync(MD, 'utf8').split('\n')) { const c = l.split('|').map((s) => s.trim()); if (c.length > COL.length && c[1] !== 'kind' && !/^-+$/.test(c[1])) old.set(c[1], l); }
  for (const r of R) old.set(r.kind, '| ' + (r.err ? [r.kind, r.area, r.lv, r.file, 0, 'ERROR', '', '', '', '', '', '', '', '', '', '', '', r.err.replace(/[|\n]/g, ' ')] : [r.kind, r.area, r.lv, r.file, r.score, r.flags.join(' ') || 'ok', atks(r), r.first.map((v) => v ?? '-').join(' / '), pct(r.acted), r.htk + (r.turned ? '+' + r.turned : ''), r.ttk, pct(r.perMin), pct(r.idle), pct(r.stuck), pct(r.oor), r.rhythm.toFixed(2), `${r.won} (${r.unhurt}) ${r.hits}`, r.why.join('; ')]).join(' | ') + ' |');
  for (const k of [...old.keys()]) if (!KINDS[k]) old.delete(k);
  const cell = (l, i) => l.split('|')[i + 1].trim(), L = [...old.values()].sort((x, y) => order(cell(x, 1)) - order(cell(y, 1)) || cell(x, 3).localeCompare(cell(y, 3)) || cell(x, 0).localeCompare(cell(y, 0)));
  const cnt = (f) => L.filter((l) => cell(l, 5).includes(f)).length;
  const text = HEAD + `**${L.length} kinds: ${cnt('ok')} clean, DULL ${cnt('DULL')}, TOOTHLESS ${cnt('TOOTHLESS')}, UNFAIR ${cnt('UNFAIR')}, SPONGE ${cnt('SPONGE')}, STATUE ${cnt('STATUE')}.**\n\n| ${COL.join(' | ')} |\n|${COL.map(() => '---').join('|')}|\n` + L.join('\n') + '\n';
  writeFileSync(MD + '.' + process.pid, text); renameSync(MD + '.' + process.pid, MD);
}

// ---------------------------------------------------------------- in the page: the bench and the bots
async function bench() {
  const W = window.__game, G = W.G, { F, KINDS, box } = await import('/src/foes.js'), { spawnAt } = await import('/src/enemies.js'), { T, ROOMS } = await import('/src/rooms.js'), { FAMILIES } = await import('/src/foes/index.js');
  const { need, ART } = await import('/src/assets.js'), { WEAPONS, newSave, raise } = await import('/src/state.js'), { hbox } = await import('/src/player.js');
  const TL = 16, WD = 62, HT = 26, FY = 21, CE = 7, FLOOR = FY * TL, REACT = 12;
  // a bare room of its own: a floor, two walls, a vault fourteen tiles up; the water kinds have a pool in the middle of it
  const src = ROOMS.cloister_a, room = Object.create(Object.getPrototypeOf(src)); Object.assign(room, src, { id: 'bench', w: WD, h: HT, built: true, g: new Uint8Array(WD * HT), bm: new Uint8Array(WD * HT), links: [], doors: [], ents: [], spawns: [], zones: [], bars: [], rings: [], liquids: [], feats: [], scen: null, dark: false, crack: null, bridge: null, gins: [], past: null });
  ROOMS.bench = room;
  function lay(wet) {
    for (let y = 0; y < HT; y++) for (let x = 0; x < WD; x++) room.g[y * WD + x] = y < CE || y >= FY || x < 2 || x >= WD - 2 ? T.SOLID : T.AIR; room.liquids = []; room.fl = null;
    if (wet) { for (let y = FY; y < FY + 4; y++) for (let x = 22; x < 44; x++) room.g[y * WD + x] = T.AIR; room.liquids.push({ kind: 'water', x0: 22, y0: FY, x1: 43, y1: FY + 3 }); }
  }
  lay(false); W.go('bench', 31 * TL, FLOOR, 1); G.fade = 0;
  // ---- his hands
  const KEY = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', jump: 'Space', attack: 'KeyJ', dash: 'ShiftLeft' }, down = {};
  const press = (a, on) => { on = !!on; if (!!down[a] === on) return; down[a] = on; window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: KEY[a] })); };
  const hands = (h) => { for (const a in KEY) press(a, h[a]); };
  // ---- a seed for every duel, so a run can be had again
  const rnd0 = Math.random; let sd = 1; const seed = (s) => { s += window.__salt || ''; let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); sd = h >>> 0; Math.random = () => { sd = (sd + 0x6d2b79f5) >>> 0; let t = Math.imul(sd ^ (sd >>> 15), 1 | sd); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  // ---- what the foe is seen to do: the core's own hands are watched
  let L = null, N = 0;   // the log of this duel; the ticks the foes have lived
  const raw = { strike: F.strike, shoot: F.shoot, hurt: F.hurt, rune: F.rune, telegraph: F.telegraph };
  F.strike = (e, bx, dmg) => { const r = raw.strike(e, bx, dmg); if (L && e.soonT !== G.tick) live(e, 'strike', bx); return r; };   // (soonT: a blow asked for before its windup was long enough, which the core holds back)
  // (a thing with no body of its own, r below nought, that does its harm by F.hurt from its own think: a comet, a bolt, a flock, a chain, a mark on the floor)
  let flying = null; const HARMS = new Map(), harms = (f) => { if (!f) return false; let v = HARMS.get(f); if (v === undefined) HARMS.set(f, v = /\.hurt\(/.test(String(f))); return v; };
  F.shoot = (e, o) => {
    const s = raw.shoot(e, o); if (!L || !s) return s; const own = s.think;
    if ((s.r ?? 5) > 0 && s.dmg > 0 || s.dmg2 > 0 || s.dmg > 0 && harms(own)) { s.d0 = L.cur; s.ox = e.x; s.oy = e.y; live(e, 'shot', null, s); s.act0 = L.cur; }
    if (own) s.think = (h, K) => { const was = flying; flying = h; try { own(h, K); } finally { flying = was; } }; return s;
  };
  F.hurt = (d, x) => { if (L) { if (flying) L.hurtBy = flying.act0 || null; else { if (L.main && doing(L.main)) live(L.main, 'hurt'); L.hurtBy = L.cur; } L.byHurt = N; } return raw.hurt(d, x); };
  F.rune = (...a) => { if (L) L.rune = N; return raw.rune(...a); };
  const FREE = /^(idle|walk|run|move|hover|fly|float|drift|stalk|pace|wait|chase|crawl|swim|glide|circle|perch|rest|sit|stand|patrol|roam|prowl|trot|hop|back|flee|fled|retreat|approach|close|keep|turn|look|creep|seek|follow|guard|block|shield|shroud|brace|parry|ward|hurt|jolt|stagger|stun|daze|dizzy|death|dead|die|land|rise|wake|fall|climb|recover|spent|winded|tired|cower|dodge|hang|sleep|dormant|under|hide|bask|stride|go|reel|pant|flap|away|free|slink|scuttle|orbit|sway|bob|march|step|sidestep|strafe|skip|sneak|shuffle|lope|gallop|canter|bound|paddle|settle|ready|stance|breathe|preen|graze|peck)$/i;
  const OUT = /^(hurt|jolt|stagger|stun|daze|dizzy|death|dead|die|land|reel|turn)$/i, IDLE = /^(idle|wait|rest|perch|sit|stand|hang|sleep|dormant|under|hide|look|bask|hover|free|spent|tired|pant|breathe|settle|ready|stance)$/i, base = (v) => (v || '').replace(/_?[A-Z]?\d*$/, '');
  // what it is at this tick: null at liberty, else the name of what it has begun
  function doing(e) {
    if (e.mv) return e.mv.k === 'lunge' || e.mv.k === 'sweep' || e.mv.k === 'ward' || e.mv.act ? '^' + (e.mv.act || e.mv.k) : null; if (e.reel > 0) return null;
    if (e.tech) return '+' + e.tech.name; const s = base(e.state), a = base(e.anim);
    if (OUT.test(s) || OUT.test(a)) return null; if (!FREE.test(a) && a) return a; if (!FREE.test(s) && s) return s; return null;
  }
  function live(e, how, bx, s) {
    const m = L.main; if (e !== m) { L.adds++; if (!L.act) L.act = N; return; }
    const D = L.span || (L.span = { t: N, names: [], live: 0, last: 0 }), name = (doing(e) || (e.anim || e.state || '?')) + (how === 'shot' && L.rune === N ? '*' : ''), fresh = !D.last || N - D.last > 6 || D.name !== name; D.name = name; if (!L.act) L.act = N;
    if (fresh) {
      const t1 = D.last && N - D.last <= 90 ? D.last : L.rune && N - L.rune < 90 && N - L.rune > N - D.t ? L.rune : D.t;
      const v = { name, st: e.mv || e.tech ? '' : base(e.state), how, t: N, wind: D.last ? null : N - t1, beat: D.last ? N - D.last : null, live: 1, rest: null, box: bx && bx.slice(), dist: Math.abs(G.player.x - e.x), n: 0 }; if (D.first && D.first.name !== name && !D.last) v.wind = N - D.t;
      if (v.wind !== null && v.wind < 18 && e.wu > v.wind) v.wind = Math.min(e.wu, 60);   // the core's own count from the moment it left its liberty (a windup played in a state this tool takes for idling)
      v.see = L.seenT ? N - L.seenT : 999; if (s) v.sp = Math.hypot(s.vx || 0, s.vy || 0); L.ev.push(v); L.cur = v; D.cur = v; D.first = D.first || v; if (L.say) L.say(`${name} is live (${how}${s ? ' ' + (v.sp || 0).toFixed(1) + ' px a tick' : bx ? ' box ' + bx.map(Math.round) : ''}) after ${v.wind ?? '+' + v.beat}, ${Math.round(v.dist)} px off`); }
    else D.cur.live = N - D.cur.t + 1; D.last = N;
  }
  const idleSt = (e) => { const s = base(e.state) || 'idle', a = base(e.anim); return !e.mv && !e.tech && !e.tg && !(e.reel > 0) && IDLE.test(s) && (IDLE.test(a) || !a || FREE.test(a)); };
  // one tick of the game, with everything that is to be known of it written down
  function tick() {
    const s = G.save, p = G.player, m = L.main; s.hp = s.hpMax; s.mp = s.mpMax; G.fade = 0; G.graceT = 0; G.banner = null; G.msg = null; G.got = null; G.menu = null; G.cut = null; G.drops.length = 0; const frozen = G.freeze > 0, h0 = s.hp, fx = m.x, fy = m.y;
    const was = doing(m); W.tick(); if (frozen) return false; N++; L.n++;
    if (p.dead) { p.dead = 0; p.state = 'idle'; }
    const now = m.dead || m.dying ? null : doing(m);
    // the span of what it does: from the tick it leaves its liberty to the tick it is back in it
    if (now && !L.span) { L.span = { t: N - 1, name: now, last: 0, x: m.x }; L.key = now; L.start = N; if (L.say) L.say(`begins ${now} (${m.state}/${m.anim}), ${Math.round(Math.abs(p.x - m.x))} px off`); if (L.begin) L.begin(now); }
    else if (now && (now !== L.key || m.at < (L.at0 ?? 0) - 1)) { if (now !== L.key && L.say) L.say(`  goes on to ${now}`); L.key = now; L.start = N; if (L.begin) L.begin(now); }
    else if (!now && L.span) { if (++L.off > 2 || m.dead || m.dying) { const D = L.span; if (D.cur) { D.cur.rest = N - L.off - D.last; if (L.lastEnd !== undefined) L.gaps.push(D.t - L.lastEnd); L.lastEnd = N; } if (L.say) L.say(`  at liberty again${D.cur ? ', ' + D.cur.rest + ' after' : ', nothing came of it'}`); if (!D.cur) L.none.push(D.name); if (L.done) L.done(D); L.span = null; L.key = null; L.off = 0; } }
    if (now) L.off = 0; L.at0 = m.at;
    const wide = Math.max(6, (KINDS[m.kind]?.w || 0) - 6), onS = m.x > G.cam.x - wide && m.x < G.cam.x + G.ww + wide; if (onS) L.seenT = L.seenT || N; else L.seenT = 0;
    // a blow that told
    if (s.hp < h0) {
      const d = (h0 - s.hp) / s.hpMax, touch = m.touchT === G.tick + 30, D = L.span; let v = null; L.lost += d; L.hits++;
      if (touch) {
        const free = (!now && !was) || (D && !D.last && N - D.t < 18 && Math.abs(m.x - D.x) < 12);   // (its body, brushed as it began and before it had moved, is not its blow)
        if (!free) { live(m, 'touch'); v = L.cur; } else L.body++;
        if (m.reel > 0 || m.dying || m.dead || OUT.test(base(m.state))) { L.reelTouch++; }
      } else if (L.byHurt === N && L.hurtBy) v = L.hurtBy; else if (D && D.last && N - D.last <= 1) v = D.cur; else v = L.cur;
      if (v) { v.n++; v.share = (v.share || 0) + d; v.nh = (v.nh || 0) + 1; }
      if (!touch && !onS && v) L.offscreen++;
      L.lock = N - (L.hitT ?? -999) < 64 ? L.lock + 1 : 1; L.lockMax = Math.max(L.lockMax, L.lock); L.hitT = N; if (L.say) L.say(`HIT ${Math.round(d * 100)}% by ${touch ? 'its touch' : v ? v.name : '?'} (${m.state}/${m.anim})`); if (L.hit) L.hit(v, touch);
    }
    // what it does with its time
    if (!m.dead && !m.dying) {
      const hx = L.hx; hx.push(m.x, m.y); if (hx.length > 26) hx.splice(0, 2); const far = Math.abs(hx[hx.length - 2] - hx[0]) + Math.abs(hx[hx.length - 1] - hx[1]), st = Math.hypot(m.x - fx, m.y - fy); L.life++;
      if (!(m.reel > 0) && !OUT.test(base(m.state)) && !m.kb) L.way += Math.min(st, 12);
      if (!now && idleSt(m) && far < 2.5) L.idle++; else if (!now && /walk|run|move|crawl|stalk|chase/.test((m.anim || '') + (m.state || '')) && far < 1.5 && hx.length >= 26) L.stuck++;
      const bx = m.untargetable ? null : box(m); if (!bx || bx[1] + bx[3] < p.y - (p.onGround ? 128 : 170) + (p.onGround ? 0 : FLOOR - p.y)) L.oor++;
    }
    return true;
  }
  function log(m) { L = { main: m, n: 0, life: 0, ev: [], adds: 0, act: 0, lost: 0, hits: 0, body: 0, idle: 0, stuck: 0, oor: 0, way: 0, reelTouch: 0, offscreen: 0, lock: 0, lockMax: 0, gaps: [], none: [], hx: [], span: null, off: 0 }; N = 1000; return L; }
  // ---- the bench made ready: him in the middle, the foe `gap` off on side sd, as its kind comes into a room
  const wetKind = (K) => K.first === 'under' || ['nix', 'weirwarden', 'grindylow'].includes(K.kind);
  function set(j, gap, sd) {
    const K = KINDS[j.kind], p = G.player, wet = (K.was || K.family) === 'merfolk'; hands({}); G.enemies.length = 0; G.foeShots = []; G.runes = []; G.fx = []; G.gibs = []; G.decals = []; G.parts = []; G.nums = []; G.slots = []; G.ghosts = []; G.drops = []; G.lights.length = Math.min(G.lights.length, 0); G.boss = null; G.shake = 0; G.freeze = 0; G.scen = null; G.lock = null; G.buffs = {}; if (room.wetNow !== wet) { lay(wet); room.wetNow = wet; }
    const x0 = wet ? (sd > 0 ? 20 * TL : 46 * TL) : 31 * TL - sd * gap * 0.4;
    Object.assign(p, { x: x0, y: FLOOR, vx: 0, vy: 0, face: sd, onGround: true, state: 'idle', anim: 'idle', at: 0, inv: 0, atk: null, attackClock: null, dashT: 0, dashCd: 0, hurtT: 0, dead: 0, atkBuf: 0, dashBuf: 0, spellBuf: 0, jumpBuf: 0, pose: null, clasp: null, kickT: 0, flingT: 0, gr: null, safe: [x0, FLOOR] });
    for (let i = 0; i < 3; i++) W.tick(); G.cam.x = Math.max(0, Math.min(G.rw - G.ww, p.x - G.ww / 2));
    const sp = K.spawn || 'edge', x = x0 + sd * (wet ? 60 : gap), y = wet ? (K.fly ? (FY + 1) * TL + 8 : (FY + 4) * TL) : sp === 'ceiling' ? CE * TL + (K.h || 20) : K.fly ? FLOOR - 60 : FLOOR;
    const e = spawnAt(j.kind, x, y, j.lv, { awake: true, spawned: sp, noSpoils: true }); if (e) { e.noSpoils = true; e.placed = true; } return e;
  }
  function dress(j) {
    const s = (G.save = newSave()), h = j.hero; while (s.lvl < h.lvl) raise(s); s.hpMax += h.life; s.con += 3 * h.def; const id = 'bench' + j.lv, o = WEAPONS.shortsword; if (!WEAPONS[id]) WEAPONS[id] = { ...o, tier: 0, atk: h.atk, reach: 36, tset: 'slash36', speed: 1, name: 'BENCH' };
    s.equip = id; s.equip2 = null; s.own = Object.assign(s.own || {}, { [id]: 1 }); for (const a of ['raven', 'slide']) s.abil[a] = j.lv >= 6 ? 1 : 0; s.hp = s.hpMax; s.room = 'bench'; s.fam = null;
  }
  const midOf = (e) => { const bx = box(e) || [e.x - 8, e.y - 30, 16, 30]; return { x: bx[0] + bx[2] / 2, w: bx[2] / 2, top: bx[1], bot: bx[1] + bx[3], ok: !e.untargetable && !!box(e) }; };
  let flick = 0; const tap = () => (++flick % 4) < 2;   // a button struck again and again
  // his blow, wherever it is: from his feet, from a crouch for a low thing, from a jump for a high one
  function strikeAt(q, h) {
    const p = G.player, dx = q.x - p.x, ad = Math.abs(dx) - q.w; if (Math.abs(dx) > 4 && Math.sign(dx) !== p.face && !p.atk) { h[dx > 0 ? 'right' : 'left'] = 1; return; }
    if (q.bot < p.y - 78) { if (p.onGround) { h.jump = tap(); if (ad > 20) h[dx > 0 ? 'right' : 'left'] = 1; } else { h.jump = p.vy < 0; if (ad > 14) h[dx > 0 ? 'right' : 'left'] = 1; if (p.y - 88 < q.bot && ad < 52) h.attack = tap(); } return; }
    if (q.top > p.y - 13) h.down = 1; h.attack = tap();
  }
  // ---- the masher: at it, and strikes
  function masher() { const e = L.main, p = G.player, h = {}, q = midOf(e), ad = Math.abs(q.x - p.x) - q.w; if (ad > 38) h[q.x > p.x ? 'right' : 'left'] = 1; if (ad <= 46 || (p.atk && ad < 60)) strikeAt(q, h); return h; }
  // ---- the reader: his book is what each thing it begins is answered with
  const ANS = {   // each: t ticks since he answered, lead: ticks still to go before it is live (what he has learned of it)
    back: (t, k, h, p) => { if (t < 3) h.dash = 1; else if (t > 24 && t < 44) h[k.away > 0 ? 'right' : 'left'] = 1; },
    off: (t, k, h) => { if (t < 40) h[k.away > 0 ? 'right' : 'left'] = 1; },
    jump: (t, k, h) => { if (t < 16) h.jump = 1; },
    over: (t, k, h) => { if (t < 16) h.jump = 1; if (t < 46) h[k.away > 0 ? 'left' : 'right'] = 1; },
    duck: (t, k, h) => { if (t < 60) h.down = 1; },
    lateback: (t, k, h) => { const u = t - k.wait; if (u >= 0 && u < 3) h.dash = 1; else if (u > 24 && u < 40) h[k.away > 0 ? 'right' : 'left'] = 1; },
    latejump: (t, k, h) => { const u = t - k.wait; if (u >= 0 && u < 16) h.jump = 1; },
    lateover: (t, k, h) => { const u = t - k.wait; if (u >= 0 && u < 16) h.jump = 1; if (u >= 0 && u < 46) h[k.away > 0 ? 'left' : 'right'] = 1; },
  }, NAMES = Object.keys(ANS);
  function reader(book, winds, reach, rangedKind, learn = true) {
    let ans = null, seen = [], openT = 0, blows = 0, quiet = 0, back = 0, swing = 0, held = 0;
    const B = (k) => book[k] || (book[k] = { n: 0, r: {} });
    const pick = (k) => { const q = B(k); let best = null, bv = -1; if (learn) { const u = NAMES.filter((n) => !q.r[n] || q.r[n].n < 2).sort((x, y) => (q.r[x] ? q.r[x].n : 0) - (q.r[y] ? q.r[y].n : 0)); if (u.length) return u[0]; } for (const n of NAMES) { const r = q.r[n]; if (!r) continue; const v = (r.ok + 0.5) / (r.n + 1); if (v > bv) { bv = v; best = n; } } return best || 'back'; };
    L.begin = (k) => { seen.push({ k, t: N + REACT }); quiet = 0; };
    L.done = () => { openT = Math.max(openT, N + 40); blows = 0; };
    L.hit = (v, touch) => { if (ans) { ans.hit = 1; } else if (!touch && v) { const q = B(v.name); q.n++; } };
    const close = (a) => { const r = B(a.k).r[a.n] || (B(a.k).r[a.n] = { n: 0, ok: 0 }); r.n++; if (!a.hit) r.ok++; B(a.k).n++; };
    return () => {
      const e = L.main, p = G.player, h = {}, q = midOf(e), dx = q.x - p.x, ad = Math.abs(dx) - q.w, away = dx > 0 ? -1 : 1; quiet++; if (held > 0) { held--; if (!p.onGround) { h.jump = 1; h[away > 0 ? 'left' : 'right'] = 1; } else h.down = held > 6 && p.state === 'crouch' ? 1 : 0; return h; } if (!p.atk && p.state !== 'hurt' && duckShot(h)) { held = 14; return h; }
      if (seen.length && N >= seen[0].t) { const s = seen.shift(); if (!p.dead && p.state !== 'hurt') { if (ans) close(ans); const w = winds[s.k] ?? 34; ans = { k: s.k, n: pick(s.k), t: 0, away, wait: Math.max(0, w - REACT - 13), hit: 0, len: Math.max(44, w - REACT + 26) }; } }
      if (ans) {
        ans.away = ans.t === 0 && (p.x < 90 || p.x > G.rw - 90) && (p.x < 90) === (away < 0) ? -away : ans.away; ANS[ans.n](ans.t, ans, h, p); if (ans.t === 0 && /back/.test(ans.n) && !p.atk) h[dx > 0 ? 'right' : 'left'] = 1;
        ans.t++; const over = !L.span && ans.t > 14; if (ans.t >= ans.len || over) { if (!L.span || ans.t >= ans.len + 30) { close(ans); ans = null; } else if (ans.t >= ans.len) ans.t = ans.len; } if (ans) return h;
      }
      // the opening: in, two blows, and out again; and a foe that does nothing for a while is gone to
      const D = Math.min(110, Math.max(46, reach + 18)), go = N < openT || quiet > 80 || (rangedKind && !L.span);
      if (go && blows < 2 && q.ok) { if (ad > 40) h[dx > 0 ? 'right' : 'left'] = 1; if (ad < 46) { strikeAt(q, h); if (p.atk && !swing) { blows++; swing = 1; } if (!p.atk) swing = 0; if (blows >= 2) { back = 26; quiet = 0; openT = 0; } } if (p.atk) swing = 1; return h; }
      if (blows >= 2 && --back <= 0) blows = 0;
      const wall = p.x < 80 || p.x > G.rw - 80;
      if (wall && ad < D && (p.x < 80) === (dx > 0)) { h.jump = p.onGround ? tap() : 1; h[dx > 0 ? 'right' : 'left'] = 1; }   // his back to a wall: over it
      else if (ad < D - 12) h[away > 0 ? 'right' : 'left'] = 1; else if (ad > D + 14) h[dx > 0 ? 'right' : 'left'] = 1; else if (Math.sign(dx) !== p.face) h[dx > 0 ? 'right' : 'left'] = 1;
      return h;
    };
  }
  // a missile about to reach him: under it, over it, or out from below it (this he needs no lesson for)
  function duckShot(h) {
    const p = G.player; if (!p.onGround) return false;
    for (const s of G.foeShots) {
      if (s.dead || s.stuck || !(s.dmg > 0) || !((s.r ?? 5) > 0) || s.t < 4) continue; const dx = p.x - s.x, vx = s.vx || 0, vy = s.vy || 0, g = s.g || 0, r = (s.r ?? 5) + 5;
      if (Math.abs(vx) > 0.7 && Math.sign(dx) === Math.sign(vx)) { const t = Math.abs(dx) / Math.abs(vx); if (t > 15 || t < 3) continue; const y = s.y + vy * t + 0.5 * g * t * t; if (y + r < p.y - 34) { if (y + r > p.y - 56) { h.down = 1; return true; } } else if (y - r < p.y) { h.jump = 1; h[dx > 0 ? 'left' : 'right'] = 1; return true; } }
      else if (Math.abs(dx) < r + 14 && s.y < p.y - 30 && vy + g * 10 > 0.5) { h[dx >= 0 ? 'right' : 'left'] = 1; return true; }
    }
    return false;
  }
  const gone = (e) => e.dead || e.dying;
  const mean = (a) => a.reduce((s, v) => s + v, 0) / Math.max(1, a.length), mid = (a, k = 0.5) => { const c = a.filter((v) => v !== null && v !== undefined).sort((x, y) => x - y); return c.length ? c[Math.min(c.length - 1, Math.floor(c.length * k))] : null; };
  async function ready(j) { const K = KINDS[j.kind], f = FAMILIES[K.family]; for (const a of [f.atlas || 'foe_' + K.family, 'arts_foe_' + K.family, K.was && 'foe_' + K.was, K.was && 'arts_foe_' + K.was]) if (a) need(a); await new Promise((r) => setTimeout(r, 0)); await new Promise((r) => setTimeout(r, 0)); }

  function run(j) {
    dress(j); const K = KINDS[j.kind], ev = [], out = { kind: j.kind }; let life = 0, idle = 0, stuck = 0, oor = 0, way = 0, reelTouch = 0, off = 0, lock = 0; const gaps = [], first = [], none = {};
    const take = () => { ev.push(...L.ev); life += L.life; idle += L.idle; stuck += L.stuck; oor += L.oor; way = Math.max(way, L.way); reelTouch += L.reelTouch; off += L.offscreen; gaps.push(...L.gaps); for (const n of L.none) none[n] = (none[n] || 0) + 1; };
    // the idler
    { seed(j.kind + ':i'); let e = set(j, 150, 1); if (!e) return { err: 'not set' }; log(e); let lost = 0, n = 0, f = null, body = 0, idl = 0, lif = 0; const I = 2400;
      for (let t = 0, x0 = G.player.x, near = 0; t < I; t++) { const p = G.player; if (!near && t >= 500 && !L.act && L.way < 40 && Math.abs(e.x - p.x) > 46) { near = 1; x0 = p.x = e.x - Math.sign(e.x - p.x) * 40; } if (p.onGround && p.state === 'idle' && Math.abs(p.x - x0) > 90) { p.x = x0; } if (tick()) n++; if (gone(e) && e.dead) { if (f === null && L.act) f = L.act - 1000; lost += L.lost; body += L.body; idl += L.idle; lif += L.life; take(); e = set(j, 150, 1); log(e); } }
      if (f === null && L.act) f = L.act - 1000; lost += L.lost; idl += L.idle; lif += L.life; body += L.body; take(); out.perMin = (lost * 3600) / Math.max(1, n); out.idle = idl / Math.max(1, lif); first.push(f); out.adds = L.adds; }
    // the masher
    const ttk = [], htk = [], turned = [], acts = [], mf = []; let mhits = 0;
    for (let i = 0; i < 8; i++) { seed(j.kind + ':m' + i); const e = set(j, 170, i & 1 ? -1 : 1); log(e); let blows = 0, back = 0, a0 = null, hp = e.hp, t = 0; for (; t < 1500 && !gone(e); t++) { hands(masher()); const at = G.player.atk; tick(); if (e.hp < hp) { blows++; L.lock = 0; } else if (G.player.atk && G.player.atk === at && at.hits && at.hits.has(e) && a0 !== at) { back++; } if (at && at.hits && at.hits.has(e)) a0 = at; hp = e.hp; }
      hands({}); acts.push(L.act || L.hits ? 1 : 0); if (L.act) mf.push(L.act - 1000); if (gone(e)) { ttk.push(t); htk.push(blows); turned.push(back); } mhits += L.hits; lock = Math.max(lock, L.lockMax); take(); }
    first.push(mid(mf)); out.acted = mean(acts); out.htk = htk.length ? mid(htk) : 99; out.turned = mid(turned) || 0; out.ttk = ttk.length ? +(mid(ttk) / 60).toFixed(1) : 99; out.mhits = +(mhits / 8).toFixed(1);
    // the reader: first he learns
    const winds = {}, W0 = {}; for (const v of ev) if (v.wind !== null) (W0[v.name] || (W0[v.name] = [])).push(v.wind); for (const k in W0) winds[k] = mid(W0[k]);
    let reach = 0; for (const v of ev) if (v.box) reach = Math.max(reach, Math.min(130, v.box[0] + v.box[2])); const book = {}, rk = ev.length && ev.filter((v) => v.how === 'shot').length > ev.length * 0.6; let rf = null;
    { seed(j.kind + ':l'); let e = set(j, 170, 1); log(e); let bot = reader(book, winds, reach, rk), k = 0; for (let t = 0; t < 9000; t++) { hands(bot()); tick(); if (e.hp < e.hpMax * 0.35 && !gone(e)) e.hp = e.hpMax; if (gone(e)) { hands({}); if (rf === null && L.act) rf = L.act - 1000; take(); e = set(j, 170, ++k & 1 ? -1 : 1); log(e); bot = reader(book, winds, reach, rk); } } hands({}); if (rf === null && L.act) rf = L.act - 1000; take(); first.push(rf); }
    // then he fights for its life
    let won = 0, unhurt = 0, hits = 0; for (let i = 0; i < 4; i++) { seed(j.kind + ':r' + i); const e = set(j, 170, i & 1 ? -1 : 1); log(e); const bot = reader(book, winds, reach, rk, false); for (let t = 0; t < 3600 && !gone(e); t++) { hands(bot()); tick(); } hands({}); if (gone(e)) { won++; if (!L.hits) unhurt++; } hits += L.hits; take(); }
    // what was seen (moves that share a clip go by what the foe calls them: attack:toss, attack:charge)
    const calls = {}; for (const v of ev) if (v.st && !FREE.test(v.st)) (calls[v.name] || (calls[v.name] = new Set())).add(v.st); for (const v of ev) { v.key = v.name; if (calls[v.name] && calls[v.name].size > 1 && v.st && v.st !== v.name && !FREE.test(v.st)) v.name += ':' + v.st; }
    const keyOf = {}; for (const v of ev) keyOf[v.name] = v.key;
    const by = {}; for (const v of ev) (by[v.name] || (by[v.name] = [])).push(v);
    out.attacks = Object.entries(by).filter(([, V]) => V.length > 1 || ev.length < 6).map(([name, V]) => {
      const w = V.filter((v) => v.wind !== null).map((v) => v.wind), fly = V[0].how === 'shot', q = book[keyOf[name]], a = { name: (fly ? '~' : '') + name, n: V.length, wind: w.length ? mid(w, 0.25) : mid(V.map((v) => v.beat)), live: mid(V.map((v) => v.live), 0.85), rest: mid(V.map((v) => v.rest)) ?? '-', share: mean(V.filter((v) => v.nh).map((v) => v.share / v.nh)), chain: !w.length };
      if (fly && w.length) { const far = mid(V.map((v) => v.wind === null ? null : v.wind + (v.sp > 0.3 ? Math.max(0, v.dist - 10) / v.sp : 20)), 0.25); a.far = far >= 18; } if (a.chain) a.far = true;
      if (q) { let bn = null, br = -1, n = 0; for (const [k, r] of Object.entries(q.r)) { n += r.n; const v = (r.ok + 0.5) / (r.n + 1); if (v > br) { br = v; bn = k; a.best = r.ok / r.n; } } a.tried = n; if (bn) { const good = Object.entries(q.r).filter(([, r]) => r.ok / r.n >= 0.75).map(([k]) => k); a.good = good; a.ans = good.length > 5 ? 'anything' : good.length ? good.join('/') : `${bn} ${Math.round(a.best * 100)}%`; } }
      return a; }).sort((x, y) => y.n - x.n);
    const mg = mean(gaps); out.rhythm = gaps.length > 3 ? Math.sqrt(mean(gaps.map((v) => (v - mg) ** 2))) / Math.max(1, mg) : 0; out.stuck = stuck / Math.max(1, life); out.oor = oor / Math.max(1, life); out.idleAll = idle / Math.max(1, life);
    Object.assign(out, { first, won, unhurt, hits: +(hits / 4).toFixed(1), fights: 4, way: Math.round(way), reelTouch, offscreen: off, lock }); out.none = Object.entries(none).filter(([n, c]) => c > 3 && !by[n]).map(([n, c]) => n + ' ' + c); L = null; Math.random = rnd0; return out;
  }
  function trace(j, bot, n) {
    dress(j); seed(j.kind + ':t'); const out = [], e = set(j, 150, 1); log(e); L.say = (s) => out.push(`${String(N - 1000).padStart(5)}  ${s}`); const say = L.say, book = {}; let f = bot === 'idler' ? () => ({}) : bot === 'masher' ? masher : reader(book, {}, 60, false), hp = e.hp;
    for (let t = 0; t < n && !gone(e); t++) { hands(f()); const a = G.player.atk; tick(); if (e.hp < hp) say(`struck: ${hp} -> ${e.hp}  (${e.state}/${e.anim}${e.mv ? ' mv ' + e.mv.k : ''})`); hp = e.hp; if (t % 60 === 0) say(`.. ${e.state}/${e.anim}${e.mv ? ' mv ' + e.mv.k : ''} at ${Math.round(e.x - G.player.x)}, ${Math.round(e.y - G.player.y)}  cd ${Math.round(e.cd || 0)}`); }
    if (gone(e)) say('it falls'); say(`idle ${Math.round((100 * L.idle) / Math.max(1, L.life))}%  way ${Math.round(L.way)}  lost ${Math.round(L.lost * 100)}%`); for (const [k, q] of Object.entries(book)) say(`${k}: ` + Object.entries(q.r).map(([a, r]) => `${a} ${r.ok}/${r.n}`).join('  ')); hands({}); L = null; Math.random = rnd0; return out;
  }
  // broken again and again (src/stagger.js): does it reel its time, get up, and come at him as before?
  function stagger(j) {
    dress(j); seed(j.kind + ':b'); let e = set(j, 110, 1); if (!e) return { none: 'not set' }; const st = { broke: 0, acts: 0, slow: 0, late: 0, hurt: 0, box: 0 }; const go = (force) => {
      seed(j.kind + ':b'); e = set(j, 110, 1); log(e); let next = 90, acts = 0, down = 0, wait = 0, since = null; const R = { broke: 0, acts: 0, never: 0, touched: 0, away: 0 };
      for (let t = 0; t < 2400; t++) { const p = G.player; if (gone(e)) { e = set(j, 110, 1); log(e); next = t + 90; } if (p.onGround && p.state === 'idle' && Math.abs(p.x - e.x) > 170) p.x = e.x - Math.sign(e.x - p.x || 1) * 90; e.hp = e.hpMax;
        if (force && t >= next && !(e.shk && e.shk.T > 0) && !e.asleep) { if (!wait) { e.shk = { v: 1, t: G.tick, n: 0, T: 0, was: null, hard: true }; wait = 1; } else if (++wait > 400) { R.never++; wait = 0; next = t + 200; } }
        const T0 = e.shk ? e.shk.T : 0, n0 = L.ev.length, h0 = L.hits; tick(); const T1 = e.shk ? e.shk.T : 0; if (!T0 && T1) { R.broke++; wait = 0; next = t + 330; L.n = 0; }
        if (T0 && T1 && L.hits > h0 && L.body) R.touched++; if (L.ev.length > n0) R.acts++; }
      hands({}); R.fell = Math.round(e.y - G.player.y); return R; };
    const a = go(false), b = go(true); L = null; Math.random = rnd0; return { kind: j.kind, free: a.acts, acts: b.acts, broke: b.broke, never: b.never, touched: b.touched, arm: !!KINDS[j.kind].armour };
  }
  window.__duel = { stagger: async (j) => { await ready(j); return stagger(j); }, run: async (j) => { await ready(j); return run(j); }, trace: async (j, bot, n) => { await ready(j); return trace(j, bot, n); } };
}
