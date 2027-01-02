// node tools/check_guidance.mjs
import './_headless.mjs';
import assert from 'node:assert/strict';
const key = 'vesperwrithe.2d.settings';
localStorage.setItem(key, JSON.stringify({ music: 3, sfx: 6, shake: 1 }));
const settings = await import('../src/settings.js');
assert.deepEqual(settings.SET, { music: 3, sfx: 6, shake: 1, warnings: 0 });
settings.turn('warnings', 1);
const next = await import('../src/settings.js?reload');
assert.equal(next.SET.warnings, 1);
next.putBack();
assert.equal((await import('../src/settings.js?reset')).SET.warnings, 0);

const { G, newSave } = await import('../src/state.js');
const { ROOMS, TILE } = await import('../src/rooms.js');
await import('../src/castle.js');
await import('../src/phobos.js');
const { approach, objective } = await import('../src/scenario.js');
const { POSTS } = await import('../src/featrooms.js');
const types = new Set(), lessons = new Set();
G.save = newSave();
for (const r of Object.values(ROOMS)) {
  r.at(0, 0);
  for (const e of r.ents || []) if (e.lesson) {
    assert.equal(e.type, 'sign');
    assert.ok(e.text && !lessons.has(e.lesson), e.lesson);
    lessons.add(e.lesson);
  }
  if (r.scen) {
    assert.ok(objective(r.scen)?.trim(), r.id);
    types.add(r.scen.type);
  }
}
assert.equal(types.size, 22);
assert.equal(lessons.size, 10);
assert.ok(lessons.has('Winged posts'));
assert.deepEqual(POSTS.woods_0, [86, 18, 115, 20, 0]);

// The pillar at columns 66 and 67 and the platform above the cart used
// to strand the spears in the first Barbican ambush.
const room = ROOMS.barbican_1;
Object.assign(G, { room, roomId: room.id, rw: room.w * TILE, rh: room.h * TILE });
for (const [x, dir] of [[1230, 1], [970, -1]]) {
  G.player = { x, y: 768, onGround: true };
  const S = { foes: [], tells: [], x0: 48, y0: 768 };
  for (const [tx, ty] of [[1047, 768], [1223, 656]]) {
    const spot = approach(S, { kind: 'redspear', x: tx, y: ty });
    assert.ok(spot && (spot.x - x) * dir >= 150 && spot.y === 768, JSON.stringify({ x, spot }));
    assert.ok(S.tells.every(q => Math.abs(q.x - spot.x) >= 56));
    S.tells.push(spot);
  }
  G.player.onGround = false;
  assert.equal(approach(S, { kind: 'redspear', x: 1047, y: 768 }), null);
}
console.log('Cue migration and reset, 10 signs, winged posts, 22 scenario goals and both sides of the Barbican pillar passed.');
