// node tools/test_walking_yew.mjs — drive the family against the shipped clip timings.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import plants from '../src/foes/plants.js';
import { animAt, animLen } from '../src/assets.js';

const clips = JSON.parse(fs.readFileSync('assets/art.json')).atlases.foe_plants.kinds.treant;
const st = plants.kinds.treant;
const idle = () => {};
function encounter(roomId, face) {
  const e = { kind: 'treant', x: 200, y: 100, ground: true, hp: st.hp, hpMax: st.hp, face };
  const hits = [], G = { roomId, runes: [] };
  const F = {
    G, TILE: 16, p: { x: e.x + face * 45, y: e.y }, floorAt: () => e.y,
    face: idle, sfx: idle, shake: idle, spawnFx: idle, debris: idle,
    irnd: min => min, st: () => st, an: e => clips[e.anim],
    frame: e => animAt(clips[e.anim], e.at)[0], done: e => e.at >= animLen(clips[e.anim]),
    anim(e, name, restart) { if (restart || name !== e.anim) { e.anim = name; e.at = 0; } },
    telegraph(e, kind, ticks) { e.tell = ticks; },
    rune(x, y, ticks, { w }) { const r = { x, y, ticks, w }; G.runes.push(r); return r; },
    strike(e, box, damage) { hits.push([e.at, box, damage]); }
  };
  plants.init(e, F);
  const start = () => { e.cd = 0; plants.think(e, F); };
  const finish = () => {
    const ticks = animLen(clips[e.anim]);
    for (let i = 0; i < ticks; i++) { e.at++; plants.think(e, F); }
    assert.equal(e.state, 'walk');
  };
  return { e, F, hits, start, finish };
}

for (const room of ['cloister_a', 'conservatory_a']) {
  const { e, start } = encounter(room, 1);
  assert.equal(e.hpMax, st.hp);
  e.hp = 1; start(); assert.equal(e.anim, 'attack');
}
for (const face of [-1, 1]) {
  const { e, F, hits, start, finish } = encounter('woods_8', face);
  assert.equal(e.hpMax, Math.round(st.hp * 1.2));
  start(); finish();
  assert.deepEqual(hits.shift(), [26, [0, -80, 76, 80], st.atk]);
  e.hp = e.hpMax / 2;
  start(); assert.equal(e.anim, 'roots');
  assert.deepEqual(F.G.runes, [{ x: e.x + face * 64, y: e.y, ticks: 32, w: 96 }]);
  plants.hit(e, 1, {}, F); assert.equal(e.anim, 'roots');
  finish();
  assert.deepEqual(hits, [[32, [16, -23, 96, 23], Math.round(st.atk * 0.65)]]);
  assert.equal(F.G.runes.length, 0);
  start(); assert.equal(e.anim, 'attack'); finish();
  F.floorAt = x => x === e.x + face * 48 ? null : e.y;
  start(); assert.equal(e.anim, 'attack', 'no spikes over a gap'); finish();
  F.floorAt = () => e.y;
  start(); assert.equal(e.anim, 'roots');
  plants.die(e, F); assert.equal(F.G.runes.length, 0);
}
console.log('Walking Yew passed in both directions and both phases.');
