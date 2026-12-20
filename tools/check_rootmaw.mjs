// Run the real room, input, combat, one-way platforms and save code without a browser.
import assert from 'node:assert/strict';
import fs from 'node:fs';

const slots = new Map();
globalThis.localStorage = { setItem: (k,v) => slots.set(k,v), getItem: k => slots.get(k) };
globalThis.location = { search: '' };
globalThis.window = globalThis;
globalThis.addEventListener = () => {};
const ctx = new Proxy({}, { get: () => () => {} });
globalThis.document = { addEventListener() {}, createElement: () => ({ getContext: () => ctx }) };

const { G, newSave, loadSave, raise } = await import('../src/state.js');
const { ART } = await import('../src/assets.js');
const { ROOMS, TILE } = await import('../src/rooms.js');
const { rng } = await import('../src/castle.js');
await import('../src/woods.js');
const { held, pressed } = await import('../src/input.js');
const { makePlayer, updatePlayer } = await import('../src/player.js');
const { spawnRoom, updateEnemies, foes, smite } = await import('../src/enemies.js');
const { updateFx } = await import('../src/fx.js');
const { drawRootmaw } = await import('../src/foes/rootmaw.js');
const { atlases } = JSON.parse(fs.readFileSync(new URL('../assets/art.json', import.meta.url)));
for (const name of ['props','hero','gear','carnage','foe_insects','zombie','arms_sword1']) {
  ART.atlases[name] = { ...atlases[name], img: {}, tints: {}, fc: {} };
}
const frames = atlases.foe_insects.frames;
const body = [];
const drawFrame = (_, e, name, x) => {
  assert.ok(frames[name], name);
  if (/^rm_(tail|plate|head)_/.test(name)) body.push(x);
};
const clamp = (x,a,b) => Math.max(a,Math.min(x,b));
const room = ROOMS.woods_4;
room.at(0,0);
Math.random = rng(71);
Object.assign(G, { room, roomId: 'woods_4', rw: room.w*TILE, rh: room.h*TILE, ww: 640, wh: 360,
  cam: { x: 334, y: 440 }, art: {}, save: newSave(), player: makePlayer(538,672) });
G.save.room = G.roomId;
for (let i=0; i<3; i++) raise(G.save);
const p = G.player;
function enter() {
  spawnRoom();
  const found = G.enemies.filter(z => z.kind === 'rootmaw');
  assert.equal(found.length, 1);
  return found[0];
}
let e = enter();
function step(keys = '', ticks = 1) {
  for (let i=0; i<ticks; i++) {
    for (const k of ['left','right','down','dash','jump','attack']) {
      const b = keys.includes(k);
      pressed[k] = b && !held[k]; held[k] = b;
    }
    G.tick++; updatePlayer(); updateEnemies(); updateFx();
    body.length = 0;
    drawRootmaw(ctx,e,e.x,e.y,{ drawFrame, clamp });
    // Even at full extension the tail is inside the passage. The whole animal
    // stays on screen during withdrawal, with no missing plates at the mouth.
    assert.ok(body[0] < e.hole && body.at(-1) === e.x);
    assert.ok(body.some(x => x > body[0] && x < e.hole));
    for (let j=1; j<body.length; j++) assert.ok(Math.abs(body[j]-body[j-1]-14) < 1e-6);
    if (e.state === 'buried') assert.ok(body.every(x => x < e.hole));
  }
}
step('', 60);
assert.equal(e.state, 'dormant');
assert.equal(smite(e,999,p.x,p.y), false);
assert.equal(foes().includes(e), false);
step('right', 42); // walk off the bank and land on its back
assert.equal(e.state, 'wake');
assert.equal(p.y, 698);
step('right', 14);
assert.ok(p.y < 698 && !p.onGround);
step('right', 67);
const hp = G.save.hp;
step('', 36);
assert.equal(e.state, 'winded');
assert.ok(G.save.hp < hp, 'lunge should connect');
const states = new Set();
let acid = false;
for (let i=0; i<260; i++) {
  step();
  states.add(e.state);
  if (G.foeShots.some(s => s.from === e)) acid = true;
  if (e.state === 'buried') assert.equal(smite(e,999,p.x,p.y), false);
}
assert.ok(acid && frames.rm_glob);
for (const state of ['venom','retreat','buried','burst','recover']) assert.ok(states.has(state),state);
assert.equal(smite(e,999,p.x,p.y), true);
step('', 60);
assert.equal(e.state,'corpse');
assert.equal(G.save.kills,1);
G.save = loadSave();
e = enter();
assert.equal(e.state,'corpse');
assert.equal(foes().includes(e),false);
Object.assign(p,makePlayer(652,645),{ onGround: false, face: -1 });
step('',55);
assert.ok(p.onGround && p.y === 698, 'land on the shell after reload');
G.save.abil.slide = 1;
step('down jump'); step('down',20);
assert.equal(p.y,720);
step('down dash'); step('down left',40);
assert.ok(p.x < e.hole && p.state === 'slide', 'Low Road remains accessible');
G.save = newSave();
Object.assign(p,makePlayer(760,720),{ face: -1 });
e = enter();
step('left',10);
assert.equal(e.state,'wake','walk onto the head from the east');
console.log('Rootmaw ambush, attacks, shell, save and Low Road passed.');
