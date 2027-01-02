// Run from the repository root with node tools/test_weapon_slots.mjs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { G, newSave, storeSave, loadSave, WEAPONS } from '../src/state.js';
import { ART, animLen, loadArt } from '../src/assets.js';

// Exercise the real input and player updates on a flat floor. Only the browser and drawing are stubbed.
const noop = () => {}, listeners = {}, ctx = { drawImage: noop, clearRect: noop, fillRect: noop, createPattern: noop };
globalThis.addEventListener = (event, fn) => { listeners[event] = fn; };
globalThis.location = { search: '' };
globalThis.document = { addEventListener: noop, body: { classList: { add: noop, remove: noop } }, createElement: () => ({ getContext: () => ctx }) };
globalThis.Image = class { constructor() { this.width = this.height = 8; } set src(_) { queueMicrotask(() => this.onload && this.onload()); } };   // (every picture is there at once)
let saved, pad;
globalThis.localStorage = { setItem: (_, value) => { saved = value; }, getItem: () => saved };
Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => [pad] } });
const { makePlayer, updatePlayer, atkPower, attackBox } = await import('../src/player.js');
const { grant, equip, gift, stat } = await import('../src/magic.js');
const { armAtk, strPart } = await import('../src/heft.js');
const { edgeOf } = await import('../src/techs.js');
const { sell, toSell, worn } = await import('../src/shop.js');
const { poll, force, pressed, label } = await import('../src/input.js');
const { T, TILE } = await import('../src/rooms.js');
const { atlases } = JSON.parse(readFileSync('assets/art.json'));
const lazy = Object.fromEntries(Object.entries(atlases).filter(([, a]) => a.lazy));
globalThis.fetch = async (url) => ({ ok: true, json: async () => (/whole\.json/.test(url) ? {} : { atlases: lazy, sky: {}, rooms: {} }) });   // (no rooms painted whole)
await loadArt();
ART.atlases = atlases;
G.room = { at: (x, y) => y >= 10 ? T.SOLID : T.AIR };
G.rw = 640; G.rh = 320;

// Record each filter and oscillator's starting frequency. Straker's original cues
// must start on the action frame, even before the first sample pack arrives.
const frequencies = [];
const param = { setValueAtTime: noop, exponentialRampToValueAtTime: noop, setTargetAtTime: noop, cancelScheduledValues: noop };
const node = () => ({ connect: noop, start: noop, stop: noop, gain: { ...param }, Q: {},
  frequency: { ...param, setValueAtTime: hz => frequencies.push(hz) } });
globalThis.window = globalThis;
globalThis.AudioContext = class {
  state = 'running'; currentTime = 0; sampleRate = 48000;
  createGain = node; createDynamicsCompressor = node; createBiquadFilter = node;
  createOscillator = node; createBufferSource = node;
  createBuffer() { return { getChannelData: () => new Float32Array(this.sampleRate) }; }
};
globalThis.fetch = async () => ({ ok: false, status: 503 });
const { unlock, mum, setLevels } = await import('../src/audio.js');
unlock();

function reset(first = 'shortsword', second = null) {
  G.save = newSave(); G.player = makePlayer(300, 10 * TILE); G.shots = []; G.fx = []; G.mfx = [];
  grant(first, true); equip('weapon', first);
  if (second) { grant(second, true); equip('weapon2', second); }
  force({}); poll();
  frequencies.length = 0;
  return G.player;
}
function tick(actions = {}) {
  force(actions); poll(); G.tick++; updatePlayer();
  return G.player.atk;
}
function advanceUntil(done, actions) {
  for (let i = 0; i < 90 && !done(); i++) tick(actions);
  assert(done(), 'expected transition within 90 ticks');
}

reset();
for (let i = 0; i < 55; i++) tick({ right: true });
assert.deepEqual(frequencies, [420, 420, 420, 420], 'running steps');
reset();
G.save.abil.raven = true;
tick({ jump: true }); tick(); tick({ jump: true });
assert.deepEqual(frequencies, [600, 600], 'jump and double jump');
advanceUntil(() => G.player.onGround);
assert.deepEqual(frequencies, [600, 600, 420], 'soft landing');
reset();
tick({ jump: true });
advanceUntil(() => G.player.onGround, { jump: true });
assert.deepEqual(frequencies, [600, 90, 500], 'hard landing');
reset();
G.save.abil.leap = true;
tick({ down: true }); tick({ jump: true, up: true });
assert(G.player.leapUp);
assert.deepEqual(frequencies, [600], 'Spire Leap');
reset();
G.save.abil.kick = true;
Object.assign(G.player, { onGround: false, y: 10 * TILE - 24, wallDir: 1, wallT: 6 });
tick({ jump: true });
assert.deepEqual(frequencies, [600], 'Wall Kick');
reset();
G.save.abil.wing = true;
tick({ jump: true }); tick(); tick({ jump: true });
assert.deepEqual(frequencies, [600, 2600], 'Bat Wing');
reset();
mum(true); tick({ jump: true }); mum(false);
assert.deepEqual(frequencies, [], 'skipped scene');
reset();
setLevels(1, 0); tick({ jump: true }); setLevels(1, 1);
assert.deepEqual(frequencies, [], 'effects muted');

reset();
saved = JSON.stringify({ weapons: ['shortsword', 'dagger'], equip: 'dagger' });
G.save = loadSave();
assert.equal(G.save.equip, 'dagger');
assert.equal(G.save.equip2, null);
assert.equal(tick({ attack2: true }), null);
for (const invalid of ['dagger', 'claymore', 'missing']) {
  equip('weapon2', invalid);
  assert.equal(G.save.equip2, null);
  saved = JSON.stringify({ ...G.save, equip2: invalid });
  assert.equal(loadSave().equip2, null);
}
equip('weapon2', 'shortsword');
equip('weapon', 'shortsword');
assert(storeSave());
G.save = loadSave();
assert.deepEqual([G.save.equip, G.save.equip2], ['shortsword', 'dagger']);
for (const id of G.save.weapons) {
  assert(worn(id) && !toSell().includes(id));
  assert.equal(sell(id), 'inhand');
}
equip('weapon2', null);
assert.equal(sell('dagger'), 'ok');

// The same action must reach combat on a keyboard and every supported pad. The top button must not also interact.
force(null); poll();
listeners.keydown({ code: 'KeyU', preventDefault: noop }); poll();
assert(pressed.attack2 && !pressed.attack && !pressed.up);
listeners.keyup({ code: 'KeyU', preventDefault: noop }); poll();
for (const [id, key] of [['Xbox', 'Y'], ['DualSense', 'TRIANGLE'], ['Pro Controller', 'X'], ['8BitDo', 'X']]) {
  pad = { id, index: 0, mapping: 'standard', axes: [0, 0], buttons: [] };
  pad.buttons[3] = { pressed: true }; poll();
  assert(pressed.attack2 && !pressed.attack && !pressed.up);
  assert.equal(label('attack2'), key);
  pad = null; poll();
}

// Every weapon must run its actual animation at its own speed, from either slot. Alternate presses
// throughout its recovery, including the same-weapon combo window, then check the first legal frame.
const ids = Object.keys(WEAPONS);
for (const [index, id] of ids.entries()) {
  const second = index % 2, other = id === 'dagger' ? 'shortsword' : 'dagger';
  const p = second ? reset(other, id) : reset(id, other), w = WEAPONS[id];
  const button = second ? 'attack2' : 'attack', next = second ? 'attack' : 'attack2';
  tick({ right: true });
  const x = p.x, a = tick({ right: true, [button]: true });
  assert.equal(a.id, id);
  assert.equal(a.name, w.anim + '_stand');
  assert.equal(a.sp, w.speed);
  assert.equal(atkPower(), armAtk(id) + edgeOf(id) + strPart(id, G.save.str + (w.str || 0), gift('atk')));   // (strength weighed by the swing: src/heft.js; edgeOf: what the weapon in hand adds of its own, e.g. a fifth while he is unhurt: src/techs.js)
  assert.equal(gift('crit'), w.crit || 0);
  const length = animLen(atlases.hero.anims[a.name]);
  let hit = false;
  for (let t = 0, frame = 0; t < length; t += w.speed, frame++) {
    if (frame) tick({ left: true, [next]: frame % 2 === 1 });
    assert.equal(p.atk, a, id);
    assert.equal(p.anim, a.name);
    if (w.type !== 'pistol') assert.equal(p.x, x, id);
    if (attackBox(p)) hit = true;
  }
  if (w.cls === 'throw' || w.cls === 'shoot') assert.equal(G.shots.length, 1, id);
  else assert(hit, id);
  const cue = w.type === 'pistol' ? [300, 110] : w.cls === 'heavy' || w.anim === 'crush' ? [300, 120, 90, 500] :
    ['slash', 'shoot', 'throw'].includes(w.cls) ? [900] : [2400];
  assert.deepEqual(frequencies, cue, id + ' attack sound');
  assert.equal(tick()?.id, other, id);
}

let p = reset('shortsword', 'dagger');
assert.equal(tick({ attack: true, attack2: true }).id, 'shortsword');
for (let i = 0; i < 13; i++) tick();
assert.equal(tick({ attack: true }).t, 0);   // same sword may still combo
p = reset('shortsword', 'claymore');
assert.equal(tick({ down: true, attack2: true }).name, 'heavy_crouch');
advanceUntil(() => !p.atk, { right: true });
assert.equal(p.x, 300);
tick({ right: true }); assert(p.x > 300);

p = reset('claymore', 'dagger');
p.onGround = false; p.y -= 2;
const air = tick({ right: true, attack: true });
assert.equal(air.stance, 'air'); assert(p.x > 300);
advanceUntil(() => p.onGround);
tick();
assert(!p.atk);
assert.equal(tick({ attack2: true }), null);   // landing cannot skip recovery

p = reset('claymore', 'dagger');
const heavy = tick({ attack: true });
advanceUntil(() => heavy.swung);
tick({ dash: true }); assert.equal(p.state, 'dash');
advanceUntil(() => p.dashT >= 12);
assert(heavy.t < animLen(atlases.hero.anims[heavy.name]));
assert.equal(tick({ attack2: true }), null);

// A mid-swing change of equipment must not replace the active blade or inherit its combo window.
p = reset('claymore', 'dagger');
tick({ attack: true });
equip('weapon', 'dagger');
for (let i = 0; i < 26; i++) tick();
assert.equal(tick({ attack: true }).id, 'claymore');
assert.equal(atkPower(), armAtk('claymore') + strPart('claymore', stat('str'), gift('atk')));   // the blade in hand, not the one put on
advanceUntil(() => p.atk?.id === 'dagger');

p = reset('crossblade', 'ravenwing');
tick({ attack: true });
advanceUntil(() => !p.atk);
assert.equal(tick({ attack: true }), null);   // only the thrown weapon has to return
assert.equal(tick({ attack2: true }).id, 'ravenwing');
console.log('PASS: ' + ids.length + ' weapon animations, action sounds, input, equipment, saves, shop and recovery timing');
