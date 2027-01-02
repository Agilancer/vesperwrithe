// node tools/test_heartfont.mjs — run the actual rites and save path without artwork or a browser.
import assert from 'node:assert/strict';
import { loadWorld } from './lore_spots.mjs';

const storage = new Map(), nop = () => {};
globalThis.localStorage = {
  getItem: (k) => storage.get(k) ?? null,
  setItem: (k, v) => storage.set(k, v),
  removeItem: (k) => storage.delete(k),
};
const el = () => ({ getContext: () => ({}), style: {}, addEventListener: nop, classList: { add: nop, remove: nop } });
Object.assign(globalThis, {
  window: globalThis, location: { search: '' }, addEventListener: nop, removeEventListener: nop,
  document: { createElement: el, getElementById: el, addEventListener: nop, body: el() },
  matchMedia: () => ({ matches: false, addEventListener: nop }), Image: class {}, requestAnimationFrame: nop,
});
const { ROOMS, TILE, T } = await loadWorld();
const { G, newSave, saveRules, loadSave, storeSave, deathSave, tornSave, useSlot, wipeSave } = await import('../src/state.js');
const { heartfontSpot, updateShrine, tickRite } = await import('../src/shrines.js');
const { pressed } = await import('../src/input.js');
const { makePlayer, hurtPlayer } = await import('../src/player.js');
const { ART } = await import('../src/assets.js');
const { crackUnder, restoreFloors } = await import('../src/enemies.js');
ART.atlases.carnage = { chunks: { blood: [{}, {}, {}, {}] } };
ART.atlases.props = { wallsplats: 1, drips: 1, pools: [4, 5, 6, 7, 8, 10].map((w) => ({ w })) };
saveRules((id) => Object.hasOwn(ROOMS, id), heartfontSpot);

function enter(id, spot) {
  G.roomId = G.save.room = id; G.room = ROOMS[id]; G.room.at(0, 0);
  G.player = makePlayer(...(spot || G.room.start));
  storeSave();
}
function beginRest(id) {
  enter(id, heartfontSpot(id));
  const e = { ...G.room.ents.find((q) => q.type === 'save') };
  pressed.up = true; updateShrine(e, G.player); pressed.up = false;
  assert.equal(G.rite?.kind, 'save');
}
function advance(n) { for (let i = 0; i < n; i++) tickRite(); }
function die() {
  hurtPlayer(0, G.player.x + 1, { share: 2, boss: true });
  assert.ok(G.player.dead);
  const resumed = loadSave();
  storeSave();   // pagehide on the death screen
  const next = deathSave();
  assert.equal(resumed.room, next.room);
  assert.equal(loadSave().gold, next.gold);
  G.save = next; enter(next.room, [next.px, next.py]);
}
const market = 'bellmourn_market', woods = 'woods_rest';
G.save = newSave(); G.save.name = 'JAMIE'; enter(G.save.room);
G.save.gold = 99; enter(market); die();
assert.equal(G.save.name, 'JAMIE'); assert.equal(G.save.room, 'bellmourn_lodge');
assert.equal(G.save.gold, 150); assert.equal(G.save.deaths, 1);

Object.assign(G.save, { gold: 71, vials: 0, hp: 3, mp: 1, bosses: {}, broken: {}, hunt: { walker: [3, 1] } });
beginRest(market);
// The gold reverses into the Sun, which flares exactly when the checkpoint is written.
const sun = G.rite.e, initialFlow = sun.goldTime;
for (let n = 1; n <= 136; n++) {
  tickRite();
  updateShrine(sun, G.player);
  if (n === 32) assert.ok(sun.goldTime < initialFlow);
  if (n === 57) assert.notEqual(G.save.heart, market);
  if (n === 58) {
    assert.equal(sun.sunAge, 2.05);
    assert.equal(loadSave().checkpoint.room, market);
  }
  if (n === 136) assert.equal(sun.sunAge, -1);
}
const after = sun.goldTime;
updateShrine(sun, G.player);
assert.ok(sun.goldTime > after);
assert.equal(G.save.heart, market); assert.equal(G.save.vials, 2);
G.save.gold = 8; G.save.time = 777; G.save.vials--; G.save.lvl++;
G.save.opened.push('chest'); G.save.bosses.road = 1; G.save.abil.raven = 1; G.save.hunt.walker[0]++;
G.save.eq.scarf = null; G.save.warps.unearned = 1; G.save.loreSeen.test = 1;
enter('road'); G.save = loadSave();
assert.equal(G.save.room, 'road'); assert.equal(G.save.gold, 8);   // continue alive
die();
assert.equal(G.save.room, market); assert.equal(G.save.gold, 71); assert.equal(G.save.lvl, 1);
assert.equal(G.save.hp, 60); assert.equal(G.save.mp, 20); assert.equal(G.save.vials, 2);
assert.deepEqual(G.save.opened, []); assert.deepEqual(G.save.bosses, {}); assert.deepEqual(G.save.abil, {});
assert.deepEqual(G.save.hunt.walker, [3, 1]); assert.equal(G.save.eq.scarf, 'roadcloak');
assert.ok(!G.save.warps.unearned && !G.save.loreSeen.test);
assert.equal(G.save.time, 777); assert.equal(G.save.deaths, 2);
G.save.hunt.walker[0]++; die();
assert.equal(G.save.hunt.walker[0], 3); assert.equal(G.save.deaths, 3);

beginRest(woods); G.player.x += 28; G.save.hp--; advance(1);
assert.equal(G.rite, null); assert.equal(deathSave().room, market);
beginRest(woods); advance(57); G.save.hp--; advance(1);
assert.equal(G.rite, null); assert.equal(deathSave().room, market);
G.save.gold = 123; beginRest(woods); advance(58);
assert.equal(deathSave().room, woods); assert.equal(loadSave().checkpoint.gold, 123);
G.save.hp--; advance(2); assert.equal(G.rite, null); assert.equal(deathSave().hp, 60);
for (let i = 0; i < 10; i++) { beginRest(woods); advance(136); }
assert.ok(!('checkpoint' in loadSave().checkpoint));
// Exercise every real font on a third journey without touching the first.
useSlot(2); G.save = newSave(); G.save.broken = {}; enter(G.save.room);
let fonts = 0, floors = 0;
for (const r of Object.values(ROOMS)) {
  r.at(0, 0);
  for (const e of r.ents.filter((q) => q.type === 'save')) {
    fonts++;
    // UP must never open a tutorial and start a save on the same tick.
    for (const q of r.ents.filter(q => q.lesson && Math.abs(q.y - e.y) < 12)) {
      assert.ok(Math.abs(q.x - e.x) >= 30 + 62, r.id + ': ' + q.lesson);
    }
    G.save.gold = fonts;
    beginRest(r.id); advance(136);
    assert.equal(loadSave().checkpoint.room, r.id);
    assert.equal(deathSave().gold, fonts);
    for (const side of [-1, 1]) {
      const [x, y] = heartfontSpot(r.id, e.x + side);
      assert.ok(Math.abs(x - e.x) < 62 && y === e.y, r.id);
      for (const dx of [-6, 0, 6]) {
        const col = Math.floor((x + dx) / TILE);
        assert.equal(r.at(col, y / TILE), T.SOLID, r.id);
        for (let i = 1; i <= 4; i++) assert.equal(r.at(col, y / TILE - i), T.AIR, r.id);
      }
    }
  }
  if (r.crack) {
    floors++; const { x0, y0 } = r.crack;
    enter(r.id, [(x0 + 1) * TILE, y0 * TILE]);
    const before = r.g.slice(); assert.ok(crackUnder(G.player));
    restoreFloors(deathSave().broken); assert.deepEqual(r.g, before, r.id);
    G.save = deathSave();
  }
}
assert.ok(fonts && floors);
useSlot(0); G.save = loadSave(); enter(market);
die(); assert.equal(G.save.room, woods); assert.equal(G.save.gold, 123);

useSlot(1); G.save = newSave(); enter(G.save.room);
const key = 'vesperwrithe.2d.v1.slot2';
for (const [heart, expected] of [[woods, woods], ['bellmourn_inn', market], ['missing', 'bellmourn_lodge'], [undefined, 'bellmourn_lodge']]) {
  const old = { ...newSave(), heart, room: 'hall', gold: 302 };
  storage.set(key, JSON.stringify(old));
  G.save = loadSave(); assert.equal(G.save.room, 'hall'); G.save.gold = 2; storeSave();
  assert.equal(deathSave().room, expected); assert.equal(deathSave().gold, 302);
  storage.set(key, JSON.stringify({ ...old, hp: 0, checkpoint: { invalid: true } }));
  assert.equal(loadSave().room, expected); assert.equal(loadSave().gold, 302);
}
const prior = storage.get(key);
G.practice = true; G.save = newSave(); enter('road'); assert.equal(storeSave(), false);
assert.equal(storage.get(key), prior); G.practice = false;
const write = localStorage.setItem;
localStorage.setItem = () => { throw Error('storage full'); };
beginRest(market); advance(136); assert.equal(deathSave().room, market); assert.equal(storage.get(key), prior);
assert.match(G.banner.text, /SESSION ONLY/);
localStorage.setItem = write;
wipeSave(); assert.equal(loadSave(), null); assert.equal(loadSave(0).heart, woods);

// The ending is written like a rest: a death after it takes back nothing that was done, and he comes back at the last heart he rested at.
const { beginEnding } = await import('../src/ending.js');
for (const rested of [true, false]) {
  G.ending = null; G.boss = null; G.save = newSave(); G.save.name = 'JAMIE'; enter(G.save.room); if (rested) { beginRest(market); advance(136); }
  G.save.gold = 640; G.save.lvl = 31; G.save.bosses = { spire: 1 }; enter('spire_9p'); beginEnding(); G.ending = null;
  assert.equal(loadSave().room, 'spire_9p');   // he plays on from where he stands
  G.save.gold = 5; die();
  assert.ok(G.save.crown && G.save.cleared && G.save.bosses.spire); assert.equal(G.save.clears, 1); assert.equal(G.save.gold, 640); assert.equal(G.save.lvl, 31);
  assert.equal(G.save.room, rested ? market : 'bellmourn_lodge'); assert.equal(G.save.heart, rested ? market : undefined);
}
// one that was finished before that was so is put right when it is opened, unless it was left dead
for (const hp of [40, 0]) { const old = { ...newSave(), heart: market, crown: true, clears: 1, cleared: { time: 9 }, bosses: { spire: 1 }, gold: 77, hp }; old.checkpoint = { ...newSave(), heart: market, room: market, gold: 3 }; storage.set(key, JSON.stringify(old));
  G.save = loadSave(); assert.equal(G.save.gold, hp ? 77 : 3); assert.equal(!!deathSave().cleared, hp > 0); }
// In a trial the ending writes nothing.
{ const was = storage.get(key); G.practice = true; G.save.bosses = { spire: 1 }; delete G.save.cleared; beginEnding(); G.ending = null; G.practice = false; assert.equal(storage.get(key), was); }
// The bodies of Velscour's he has seen stay seen through a death and a reload, and are his journey's own.
G.save = newSave(); enter(G.save.room); G.save.velseen = 3; die(); assert.equal(G.save.velseen, 3); storeSave(); assert.equal(loadSave().velseen, 3); assert.equal(newSave().velseen, undefined);
storage.set(key, JSON.stringify({ ...newSave(), velseen: 'x' })); assert.equal(loadSave().velseen, undefined);
// A torn page: what cannot be read is said to be there, never called empty; and where only the living sheet is spoilt the last rest is read.
for (const [raw, torn] of [['{"name":"JAMIE","lvl":2', true], ['{"lvl":"?"}', true], ['null', false], ['', false]]) { storage.set(key, raw); assert.equal(loadSave(), null, raw); assert.equal(tornSave(1), torn, raw); }
wipeSave(); assert.equal(tornSave(1), false); assert.equal(tornSave(0), false);
{ const good = { ...newSave(), heart: market, room: market, gold: 55 }; storage.set(key, JSON.stringify({ lvl: '?', checkpoint: good })); const s = loadSave(); assert.equal(s && s.gold, 55); assert.equal(s.room, market); assert.equal(tornSave(1), false); }
wipeSave();
console.log('Heartfont checks passed across', fonts, 'fonts and', floors, 'breakable floors.');
