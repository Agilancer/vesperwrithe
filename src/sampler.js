// Only sampled effects enter this bus. The score and dialogue retain their own routing.
import { packs, slices, events, takes } from './sfxData.js';

const CORE = ['menuMove', 'menuYes', 'menuNo', 'bronze', 'warning', 'heavyTell', 'coinTake', 'leap',
  'landStone', 'damage', 'sidestep', 'staggered', 'dashAir', 'candleBreak', 'swing', 'swingHeavy',
  'stab', 'hit', 'squelch', 'gore', 'shot', 'hardHit', 'shield', 'bow', 'bolt', 'lash'];
const levels = { step: .23, tick: .28, ok: .45, deny: .47, coin: .42, clockA: .18, clockB: .18,
  heartFar: .19, heartNear: .36, heartLoud: .66, thud: .43, land: .45, jump: .36, dash: .5,
  swing: .5, swingHeavy: .59, stab: .51, shot: .62, hit: .64, squelch: .64, gore: .48,
  glint: .83, tell: .9, hurt: .82, slip: .79, die: .85, door: .46, rattle: .28, rails: .3 };
const important = new Set(['tell','glint','hurt','die','slip','stagger','deny','ok','tick','shot',
  'swing','swingHeavy','stab','hit','squelch','hardHit','shield','bow','bolt','lash','heartBurn']);
const gaps = { coin: .056, tick: .04, step: .09, groan: 1.2, thud: .12, gore: .14, tell: .16,
  glint: .1, fire: .36, chainrun: .8, bubble: .15, crack: .28, hiss: .4, boom: .18 };
const variants = new Map();
for (const [base, n] of Object.entries(takes)) {
  for (let i = 1; i <= n; i++) variants.set(base+i, base);
}
const bytes = b => b.length * b.numberOfChannels * 4;

export function createSampler(ac, output, mobile, enabled) {
  const limit = (mobile ? 12 : 24) * 1048576, poly = mobile ? 12 : 20;
  const bus = ac.createBiquadFilter();
  bus.type = 'highpass'; bus.frequency.value = mobile ? 62 : 32; bus.Q.value = .7;
  const presence = ac.createBiquadFilter();
  presence.type = 'peaking'; presence.frequency.value = 1650;
  presence.Q.value = .75; presence.gain.value = mobile ? 1.65 : 0;
  bus.connect(presence); presence.connect(output);

  // One request per pack, one decode per take. Keep the short combat transients ready.
  const files = new Map(), failed = new Map(), buffers = new Map(), pinned = new Set();
  const jobs = new Map(), waiting = [], active = new Set(), last = new Map(), turns = new Map();
  let size = 0, busy = 0, epoch = 0, loop = null, wanted, seed = 0x53746167;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  function fetchPack(id) {
    if (files.has(id)) {
      const entry = files.get(id); files.delete(id); files.set(id, entry); return entry;
    }
    if (failed.get(id) > performance.now()) return Promise.resolve(null);
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 12000);
    const entry = fetch(new URL('../assets/sfx/'+packs[id], import.meta.url), {signal: ctrl.signal})
      .then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); })
      .catch(() => { files.delete(id); failed.set(id, performance.now()+15000); return null; })
      .finally(() => clearTimeout(timer));
    files.set(id, entry);
    if (files.size > (mobile ? 14 : 32)) files.delete(files.keys().next().value);
    return entry;
  }
  function cached(key) {
    const b = buffers.get(key);
    if (b) { buffers.delete(key); buffers.set(key,b); }
    return b;
  }
  async function load(key) {
    const [id, offset, n] = slices[key], data = await fetchPack(id);
    if (!data || data.byteLength < offset+n) return null;
    const b = await new Promise((ok, fail) => {
      const task = ac.decodeAudioData(data.slice(offset,offset+n), ok, fail);
      if (task) task.then(ok,fail);
    });
    size += bytes(b); buffers.set(key,b);
    for (const [old, sample] of buffers) {
      if (size <= limit) break;
      if (!pinned.has(old)) { size -= bytes(sample); buffers.delete(old); }
    }
    return b;
  }
  function pump() {
    while (busy < (mobile ? 3 : 5) && waiting.length) {
      const job = waiting.shift();
      if (!job.urgent && !pinned.has(job.key) && job.epoch !== epoch) {
        jobs.delete(job.key); job.done(null); continue;
      }
      busy++;
      load(job.key).catch(() => null).then(b => {
        jobs.delete(job.key); busy--; job.done(b); pump();
      });
    }
  }
  function request(key, urgent = false) {
    const hit = cached(key);
    if (hit || !slices[key]) return Promise.resolve(hit);
    let job = jobs.get(key);
    if (!job) {
      if (waiting.length >= 96 && !urgent) return Promise.resolve(null);
      job = {key, epoch, urgent};
      job.ready = new Promise(done => { job.done = done; });
      jobs.set(key, job);
      if (urgent) waiting.unshift(job); else waiting.push(job);
      pump();
    } else {
      job.epoch = epoch;
      if (urgent && !job.urgent) {
        job.urgent = true;
        const i = waiting.indexOf(job);
        if (i >= 0) waiting.unshift(...waiting.splice(i,1));
      }
    }
    return job.ready;
  }
  function warm(names, raw = false, pin = false) {
    for (const name of names) {
      if (!name) continue;
      const key = raw ? name : events[name] || name, base = variants.get(key);
      for (let i = 1; i <= (takes[base] || 1); i++) {
        const take = base ? base+i : key;
        if (pin) pinned.add(take);
        request(take);
      }
    }
  }
  function fade(v, time) {
    const t = ac.currentTime;
    if (v.g.gain.cancelAndHoldAtTime) v.g.gain.cancelAndHoldAtTime(t);
    else {
      const level = v.g.gain.value;
      v.g.gain.cancelScheduledValues(t);
      v.g.gain.setValueAtTime(level,t);
    }
    v.g.gain.setTargetAtTime(0, t, time/4);
    v.src.stop(t+time);
    active.delete(v);
  }
  function start(group, buffer, volume, rank, rate, pan, repeat = false) {
    if (!repeat && active.size >= poly) {
      let victim;
      for (const v of active) if (!victim || v.rank < victim.rank) victim = v;
      if (victim.rank > rank) return;
      fade(victim,.016);
    }
    const src = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime;
    const v = { src, g, rank, group };
    src.buffer = buffer; src.playbackRate.value = rate; src.connect(g);
    if (pan && ac.createStereoPanner) {
      const pos = ac.createStereoPanner(); pos.pan.value = pan; g.connect(pos); pos.connect(bus);
    } else g.connect(bus);
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(volume,t+(repeat ? .66 : .001));
    if (repeat) {
      src.loop = true;
      // Eight second stereo masters. Skip encoder priming on decoders that retain it.
      src.loopStart = Math.min(.025, Math.max(0,buffer.duration-8));
      src.loopEnd = Math.min(src.loopStart+8,buffer.duration);
    } else {
      active.add(v);
      const end = t+buffer.duration/rate;
      g.gain.setValueAtTime(volume,Math.max(t+.001,end-.009));
      g.gain.linearRampToValueAtTime(0,end);
    }
    src.onended = () => { active.delete(v); src.disconnect(); g.disconnect(); };
    src.start(t, repeat ? src.loopStart : 0);
    return v;
  }
  function play(name, o = {}, fallback) {
    if (!enabled() || document.hidden) return;
    const primary = o.raw ? name : events[name] || name;
    if (!Object.hasOwn(slices,primary)) { fallback?.(); return; }
    const base = variants.get(primary), group = o.group || (o.raw && base ? 'layer:'+base : base || primary);
    const now = performance.now();
    if (now - last.get(group) < 1000*(o.gap ?? gaps[name] ?? .065)) return;
    last.set(group,now);
    let key = primary;
    if (base) {
      const turn = ((turns.get(base) ?? (Number(primary.at(-1))-2))+1) % takes[base];
      turns.set(base,turn); key = base+(turn+1);
    }
    const rank = o.rank ?? (important.has(name) ? 4 : 2);
    const vol = o.vol ?? levels[name] ?? .6;
    const rate = (o.rate || 1) * (o.fixed || rank >= 4 && !base ? 1 : .973+.054*random());
    const hit = cached(key);
    if (hit) { start(group, hit, vol, rank, rate, o.pan); return; }
    const token = epoch, loaded = request(key,true);
    // No delayed pile-up after a download, suspended tab, skip or room transition.
    const valid = () => epoch === token && last.get(group) === now && enabled() && !document.hidden;
    let expired = false;
    const timeout = setTimeout(() => {
      expired = true;
      if (fallback && valid()) fallback();
    }, rank >= 4 ? 48 : 130);
    loaded.then(b => {
      clearTimeout(timeout);
      if (expired || !valid() || performance.now()-now > (rank >= 4 ? 80 : 165)) return;
      if (b) start(group,b,vol,rank,rate,o.pan);
      else fallback?.();
    });
  }
  function ambience(key, retry = true) {
    if (wanted === key) return;
    wanted = key;
    if (loop) { fade(loop,.66); loop = null; }
    if (key) request(key,true).then(b => {
      if (wanted !== key || loop) return;
      if (b) loop = start(key,b,.26,0,1,0,true);
      else if (retry) setTimeout(() => {
        if (wanted !== key || loop) return;
        wanted = undefined;
        ambience(key,false);
      },16000);
    });
  }
  function stop(group) {
    last.delete(group);
    for (const v of active) if (v.group === group) fade(v,.055);
  }
  function reset() {
    epoch++; last.clear();
    for (const v of active) fade(v,.045);
  }
  warm(CORE,false,true);
  return { play, warm, reset, ambience, stop };
}
