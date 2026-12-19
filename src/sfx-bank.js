import {treatment} from './sfx-room.js';

// One immutable PCM sprite and a bounded cache of processed cuts.
let bank, samples, loading;
const cache = new Map(), takes = new Map(), last = new Map(), playing = new Set();
const url = file => new URL('../assets/sfx/' + file, import.meta.url);

async function readBank(progress) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60000);
  const read = async file => {
    const r = await fetch(url(file), {signal:controller.signal});
    if (!r.ok) throw Error(file + ' HTTP ' + r.status);
    return r;
  };
  try {
    const [index, response] = await Promise.all([
      read('cues.json').then(r => r.json()), read('voices.pcm')
    ]);
    const size = index.samples * 2;
    let bytes;
    if (response.body?.getReader) {
      bytes = new Uint8Array(size);
      const stream = response.body.getReader();
      let offset = 0;
      for (;;) {
        const {done, value} = await stream.read();
        if (done) break;
        bytes.set(value, offset);
        offset += value.length;
        progress(offset / size);
      }
      if (offset !== size) throw Error('Incomplete sound bank');
    } else bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.length !== size) throw Error('Wrong sound bank length');
    samples = new Int16Array(bytes.buffer);
    bank = index;
  } catch (err) {
    // An unavailable sound file must not strand a player on the title screen.
    console.warn('Recorded effects unavailable', err);
  } finally {
    clearTimeout(timeout);
    progress(1);
  }
}
export function loadEffects(progress = () => {}) {
  return loading ??= readBank(progress);
}
export const hasEffect = key => !!bank?.records[key];

function source(ac, id) {
  if (!cache.has(id)) {
    const clip = treatment(id, key => {
      const [offset, length] = bank.offsets[key];
      const x = new Float32Array(length);
      for (let i = 0; i < length; i++) x[i] = samples[offset + i] / 32768;
      return x;
    }, bank.rate);
    const b = ac.createBuffer(1, clip.length, bank.rate);
    b.copyToChannel(clip, 0);
    if (cache.size >= 256) cache.delete(cache.keys().next().value);
    cache.set(id, b);
  }
  return cache.get(id);
}

// Steal a whole quiet event when combat gets busy. Never drop the attack
// because a group of footsteps or a previous long reverb still has a tail.
function reserve(ac, priority, length) {
  let used = 0;
  for (const event of playing) used += event.left;
  while (used + length > 48) {
    let victim;
    for (const event of playing) {
      if (!victim || event.priority < victim.priority) victim = event;
    }
    if (!victim || victim.priority > priority) return false;
    const now = ac.currentTime;
    victim.gain.setTargetAtTime(0, now, .002);
    for (const src of victim.sources) src.stop(now + .012);
    playing.delete(victim);
    used -= victim.left;
  }
  return true;
}
export function playEffect(ac, out, name, level = 1, pan = 0) {
  const key = name.includes('/') ? name : 'world/' + name + '/play';
  const alternate = bank?.alternates[key];
  const take = alternate && takes.get(key) ? 1 : 0;
  const layers = take ? alternate : bank?.records[key];
  if (!layers) return false;
  const priority = /\/(warning|tell|phase|death)$|^world\/(die|hurt|parry|rune|toll)\//.test(key) ? 3 :
    /^(weapon|boss|spell)\/|\/(move_|tech_|attack|projectile|heavy|cast)/.test(key) ? 2 :
    /\/(wake|hurt|cry)$/.test(key) ? 1 : 0;
  const now = ac.currentTime;
  // Merge simultaneous contacts and volleys. Actor logic handles held frames.
  const gap = /\/(cry|wake)$/.test(key) ? .18 : /\/hurt$/.test(key) ? .045 : .012;
  if (now - (last.get(key) ?? -1) < gap || !reserve(ac, priority, layers.length)) return true;
  last.set(key, now);
  if (alternate) takes.set(key, !takes.get(key));
  const group = ac.createGain();
  group.gain.value = level * .75;
  if (pan && ac.createStereoPanner) {
    const p = ac.createStereoPanner();
    p.pan.value = Math.max(-.7, Math.min(.7, pan));
    group.connect(p); p.connect(out);
  } else group.connect(out);
  const event = {priority, gain:group.gain, sources:new Set(), left:layers.length};
  playing.add(event);
  // Prepare all layers before reading the shared start time. A cold room
  // effect must not shift the second layer relative to the first.
  const clips = layers.map(([id]) => source(ac, id));
  const start = ac.currentTime;
  // Advance the entire mix by the same amount, in output samples. The
  // ramp protects a quiet waveform cut in the middle of a cycle.
  const advance = (bank.lead?.[key]?.[take] || 0) / bank.rate;
  if (advance) {
    group.gain.setValueAtTime(0,start);
    group.gain.linearRampToValueAtTime(level * .75,start + .0015);
  }
  layers.forEach(([,gain,speed,delay], i) => {
    const src = ac.createBufferSource(), g = ac.createGain();
    src.buffer = clips[i];
    src.playbackRate.value = speed;
    g.gain.value = gain;
    src.connect(g); g.connect(group);
    event.sources.add(src);
    src.onended = () => {
      event.sources.delete(src);
      if (!--event.left) { playing.delete(event); group.disconnect(); }
    };
    const when = delay / 1000 - advance;
    src.start(start + Math.max(0,when), Math.max(0,-when) * speed);
  });
  return true;
}
