// The tale of Vesperwrithe (src/lore.js) held to its rules:
//   every plaque stands in a room that exists, on a good spot (tools/lore_spots.mjs `spotFault`)
//   nothing of Tessariel's is written or said on Velscour's ground (Phobos and the castle): the V and T rule
//   every string of the tale uses only letters the reading face has (src/font.js hasGlyph)
//   the stage of the tale runs 0 to 5 as the lords fall
//   an old save (from before the codex) loads whole, its codex filled from what it already shows
//   Velscour's fall says his last words, crowns the journey and begins the epilogue
//   node tools/test_lore.mjs
import { loadWorld, spotFault } from './lore_spots.mjs';
const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
// enough of a browser for the modules that listen for keys and fingers (src/input.js) and paint (src/ending.js)
const nop = () => {}, el = () => ({ getContext: () => new Proxy({}, { get: () => nop }), style: {}, addEventListener: nop, appendChild: nop, setAttribute: nop, classList: { add: nop, remove: nop } });
globalThis.window = globalThis; globalThis.addEventListener = nop; globalThis.removeEventListener = nop;
globalThis.document = { createElement: el, addEventListener: nop, removeEventListener: nop, getElementById: el, querySelector: el, body: el(), documentElement: el(), hidden: false };
globalThis.location = globalThis.location || { search: '', pathname: '/', href: '/' };
globalThis.Image = class { set src(v) { } addEventListener() {} }; globalThis.Audio = class { play() { return Promise.resolve(); } };
globalThis.matchMedia = () => ({ matches: false, addEventListener: nop }); globalThis.requestAnimationFrame = nop;
const W = await loadWorld();
const L = await import('../src/lore.js'), { hasGlyph } = await import('../src/font.js'), { G, newSave, loadSave, storeSave } = await import('../src/state.js');
const { MECH, LOOK } = await import('../src/relics.js');
const bad = [], ok = (c, m) => { if (!c) bad.push(m); };

// ---- plaques
const ids = new Set();
for (const q of L.PLAQUES) {
  ok(!ids.has(q.id), `plaque ${q.id}: twice`); ids.add(q.id);
  const r = W.ROOMS[q.room]; if (!r) { bad.push(`plaque ${q.id}: no room ${q.room}`); continue; }
  const f = spotFault(W, r, q.x, q.y); ok(!f, `plaque ${q.id} in ${q.room} at ${q.x},${q.y}: ${f}`);
  ok(q.name && q.text, `plaque ${q.id}: no name or text`);
}
ok(L.PLAQUES.length >= 24 && L.PLAQUES.length <= 36, `${L.PLAQUES.length} plaques (24 to 36 wanted)`);

// ---- the V and T rule
const hisGround = (room) => { const r = W.ROOMS[room]; return !!r && (L.HIS_GROUND.has(r.area) || L.HIS_GROUND.has(room) || /^ph_|phobos/.test(room)); };
const onHis = [];   // [where, string]
for (const q of L.PLAQUES) if (hisGround(q.room)) onHis.push([`plaque ${q.id}`, q.name], [`plaque ${q.id}`, q.text]);
for (const [a, t] of Object.entries((await import('../src/night.js')).nightLines)) { onHis.push([`second night ${a}`, t]); ok(t.length <= 66, `second night ${a}: ${t.length} letters, more than 66`); ok(a !== 'barbican' && a !== 'spire', `${a} has a line of the second night`); }
for (const [a, b] of Object.entries(L.BOSS_LINES)) for (const t of [b.wake, b.phase, b.fall, ...Object.values(b.ph || {})]) if (t) onHis.push([`lord ${a}`, t]);
for (const t of [...L.PELL.hello, ...L.PELL.lines, ...Object.values(L.PELL.stage).flat()]) onHis.push(['Master Pell', t]);
for (const k of ['WAKE', 'PORTENTS', 'LETTERS']) for (const [id, v] of Object.entries(L[k])) onHis.push([`${k} ${id}`, v.name], [`${k} ${id}`, v.text]);
for (const [id, v] of Object.entries(L.LORDS)) onHis.push([`LORDS ${id}`, typeof v === 'string' ? v : v.text || '']);
for (const [id, v] of Object.entries(LOOK)) if (id.startsWith('ph_')) onHis.push([`relic look ${id}`, typeof v === 'string' ? v : JSON.stringify(v)]);
for (const [id, v] of Object.entries(MECH)) for (const k of ['title', 'did', 'still']) if (v[k]) onHis.push([`relic deed ${id}`, v[k]]);
{ const { HEARTFONT_PACT } = await import('../src/shrines.js').catch(() => ({})); if (HEARTFONT_PACT) onHis.push(['the Weeping Sun slip', HEARTFONT_PACT]); else bad.push('the Weeping Sun slip could not be read'); }
{ const { everyLine } = await import('../src/glower.js'), { sentence } = await import('../src/font.js'), all = everyLine(); ok(all.length > 30, 'Velscour has next to nothing to mutter on the title');   // what he mutters on the title: never of her, never that he is small, and short enough for his slip
  for (const t of all) { onHis.push(['the title', t]); ok(t === t.toUpperCase() && t.length <= 66, `the title: too long a mutter, or not in capitals: ${t}`); ok(!/\b(SMALL|LITTLE|SHORT MAN|TINY|LENS|TALL)\b/.test(t), `the title: gives the lens away: ${t}`); ok(!/\b(GRIBB|LISANDRA|ORMOLU|CALDRIS)\b/.test(t), `the title: speaks of somebody nobody has met yet: ${t}`); for (const c of sentence(t)) ok(c === ' ' || hasGlyph(c, 'read'), `the title: no letter for "${c}" in ${t}`); } }
for (const [w, t] of onHis) ok(!L.FORBIDDEN.test(String(t).toUpperCase()), `V and T: ${w} speaks of her: ${t}`);
ok(L.FORBIDDEN.test('THE SACRED FLAME') && L.FORBIDDEN.test('TESSARIEL'), 'the V and T rule catches nothing');
ok(L.PLAQUES.some((q) => !hisGround(q.room) && /TESSARIEL/.test(q.text)), 'Bellmourn keeps no word of Tessariel');

// ---- glyphs: every string of the tale, in the reading face
const strings = [...onHis.map(([w, t]) => [w, t])];
for (const [who, T] of Object.entries(L.STAGE_LINES)) for (const t of Object.values(T).flat()) strings.push([`${who}'s line`, t]);
for (const [who, K] of Object.entries(L.KIN)) for (const t of Object.values(K).flat()) strings.push([`${who}'s line`, t]);
for (const q of L.PLAQUES) strings.push([`plaque ${q.id}`, q.text], [`plaque ${q.id}`, q.name]);
for (const [w, t] of strings) { const s = String(t); for (const ch of s) if (ch !== ' ' && ch !== '\n' && !hasGlyph(ch, 'read')) { bad.push(`${w}: "${ch}" is not in the reading face: ${s}`); break; } }

// ---- the stage of the tale
const S = (bosses = {}, abil = {}, extra = {}) => ({ ...newSave(), bosses, abil, ...extra });
const stages = [S(), S({}, { ph_winch: true }), S({ barbican: true, chainmarket: true, cinder: true }), S({ cloister: true }), S({ keep: true }), S({ spire: true })].map(L.storyStage);
ok(stages.join() === '0,1,2,3,4,5', `the tale's stages run ${stages.join()}, not 0 to 5`);
ok(L.storyStage(S({}, {}, { crown: true })) === 5 && L.storyStage(null) === 0, 'the crown or no save reads the wrong stage');
for (let st = 0; st <= 5; st++) { const s = [S(), S({}, { ph_winch: true }), S({}, { ph_sluice: true }), S({ road: true }), S({ observatory: true }), S({}, {}, { crown: true })][st]; ok(L.storyStage(s) === st, `stage ${st} not reached`); }

// ---- an old save: from before the tale was kept
{
  const d = newSave(), old = JSON.parse(JSON.stringify(d)); delete old.codex; delete old.crown; delete old.loreSeen;
  old.bosses = { barbican: true, cloister: true }; old.abil = { ...old.abil, ph_winch: true, nonsense: true }; old.cleared = { time: 1, lvl: 9, at: 0 };
  store.clear(); localStorage.setItem('vesperwrithe.save', JSON.stringify(old)); for (const k of ['vesperwrithe-save', 'vesper-save', 'save']) localStorage.setItem(k, JSON.stringify(old));
  const keys = [...store.keys()]; let s = null; for (let i = 0; i < 3 && !s; i++) s = loadSave(i);
  if (!s) { // the slot key is the state module's own: find it by saving a fresh one
    store.clear(); G.save = newSave(); storeSave(); const k = [...store.keys()][0]; store.set(k, JSON.stringify(old)); s = loadSave();
  }
  ok(!!s, 'an old save does not load at all' + (s ? '' : ` (keys tried: ${keys.join(', ')})`));
  if (s) {
    ok(s.codex && L.SECTIONS.every((k) => Array.isArray(s.codex[k])), 'an old save loads without a whole codex');
    ok(s.loreSeen && typeof s.loreSeen === 'object' && !Object.keys(s.loreSeen).length, 'an old save loads with a wrong loreSeen');
    ok(s.crown === true, 'an old cleared save loads without its crown');
    ok(s.codex.bosses.includes('barbican') && s.codex.bosses.includes('cloister'), 'an old save\'s fallen lords are not in its codex');
    ok(s.codex.letters.includes('ph_winch'), 'an old save\'s held tokens are not in its codex');
    ok(s.lvl === old.lvl && s.gold === old.gold && s.weapons.join() === old.weapons.join(), 'an old save lost what it had');
    const raw = JSON.parse(JSON.stringify(old)); delete raw.cleared; store.set([...store.keys()][0], JSON.stringify(raw)); const s2 = loadSave();
    ok(s2 && s2.crown === false, 'an old uncleared save loads crowned');
    const junk = { ...raw, codex: { plaques: ['bm_bell', 'no_such', 7, 'bm_bell'], wakes: 'x' }, loreSeen: 5 }; store.set([...store.keys()][0], JSON.stringify(junk)); const s3 = loadSave();
    ok(s3 && s3.codex.plaques.join() === 'bm_bell' && Array.isArray(s3.codex.wakes) && typeof s3.loreSeen === 'object', 'a damaged codex is not mended on load');
  }
  const f = newSave(); ok(f.crown === false && f.codex && L.SECTIONS.every((k) => Array.isArray(f.codex[k]) && !f.codex[k].length) && f.loreSeen && !Object.keys(f.loreSeen).length, 'a new journey starts with the wrong tale');
}

// ---- the codex fills
{
  G.save = newSave(); G.gets = [];
  ok(L.codexAdd('plaques', 'bm_bell') && !L.codexAdd('plaques', 'bm_bell'), 'a plaque is not set into the codex once');
  ok(G.gets.length === 1 && G.gets[0].codex, 'a new entry gives no CODEX UPDATED tab');
  const wk = Object.keys(L.WAKE)[0], pt = Object.keys(L.PORTENTS)[0]; L.codexKill(wk); L.codexKill(pt); L.codexKill('skeleton');
  ok(G.save.codex.wakes.includes(wk) && G.save.codex.portents.includes(pt), 'a slain Wake or Portent is not set into the codex');
  ok(!L.codexAdd('plaques', 'no_such'), 'an unknown plaque went into the codex');
  ok(L.codexShare(G.save) > 0 && L.codexShare(G.save) < 0.1, 'the codex share is wrong');
  ok(Object.keys(L.PORTENTS).length === 40, `${Object.keys(L.PORTENTS).length} Portents, not 40`);
  const { portents: P } = await import('../src/foes/portents.js');
  ok(Array.isArray(P) && P.length === 40, 'src/foes/portents.js does not hold forty');
  for (const id of Object.keys(L.PORTENTS)) ok(P.some((p) => p[0] === id), `Portent ${id} is not a foe of src/foes/portents.js`);
}

// ---- the lords' words, and Velscour's fall
{
  G.save = newSave(); G.msg = null; G.player = { x: 100, y: 100, onGround: true, dead: false };
  const e = { area: 'cloister', boss: true, x: 200, y: 200, h: 80, ph: 0, st: 'idle' };
  L.bossSays(e); ok(G.msg && G.msg.text === L.BOSS_LINES.cloister.wake, 'a waking lord says nothing'); G.msg = null; L.bossSays(e); ok(!G.msg, 'a lord says his wake line twice');
  e.ph = 1; L.bossSays(e); ok(!L.BOSS_LINES.cloister.phase && !L.BOSS_LINES.cloister.ph || (G.msg && G.msg.lord), 'a lord says nothing on his turn');
  G.msg = null; L.bossSays({ area: 'barbican', boss: true, x: 0, y: 0, ph: 0, st: 'idle' }); ok(!G.msg && !L.BOSS_LINES.barbican, 'the Capstan Bull was given words');
  const v = L.BOSS_LINES.spire; ok(v && v.wake && v.fall && v.ph && Object.keys(v.ph).length >= 1, 'Velscour has not his three lines');
  G.msg = null; L.bossFalls({ area: 'spire', x: 300, y: 300 }); ok(G.msg && G.msg.text === v.fall, 'Velscour falls without a word');
  let E = null; try { E = await import('../src/ending.js'); } catch (err) { bad.push('the ending could not be loaded: ' + err.message); }
  if (E) {
    G.save = newSave(); G.save.bosses = { ...(G.save.bosses || {}), spire: true }; G.ending = null;
    const arena = Object.values(W.ROOMS).find((r) => r.area === 'spire' && r.kind === 'boss'); ok(!!arena, 'no throne room in the Throne Spire');
    if (arena) {
      G.room = arena; G.roomId = arena.id; G.msg = G.banner = G.note = G.got = G.get = G.orb = G.cut = G.menu = G.shop = G.warpSel = null;
      for (let i = 0; i < 800 && !G.ending; i++) E.watchEnding();
      ok(!!G.ending, 'Velscour slain, the epilogue never begins'); ok(G.save.crown === true && !!G.save.cleared, 'Velscour slain, the journey is not crowned');
      ok(G.ending && G.ending.rows.some((r) => /PORTENT/.test(r[0] || r.k || JSON.stringify(r))) && G.ending.rows.some((r) => /WAKE/.test(JSON.stringify(r))) && G.ending.rows.some((r) => /CODEX/.test(JSON.stringify(r))), 'the Journey Ledger lacks the Portents, the Wake or the Codex');
    }
    G.save = newSave(); G.ending = null; E.beginEnding(); ok(G.save.crown === false, 'the ending tried on its own crowned a journey that has not slain Velscour');
  }
}

for (const b of bad) console.log(b);
console.log(`${L.PLAQUES.length} plaques, ${onHis.length} strings on his ground, ${strings.length} strings of the tale, ${bad.length} faults`);
process.exit(bad.length ? 1 : 0);
