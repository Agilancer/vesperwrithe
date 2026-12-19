import { playEffect } from './sfx-bank.js';

// Separate the recorded effects from the existing music bus.
let ac = null, master = null, musicGain = null, sfxGain = null, timer = null, song = null, step = 0, nextT = 0;
export const opts = { music: 0.5, sfx: 0.8 };
export function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC();
  master = ac.createGain(); master.gain.value = 0.9; const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
  musicGain = ac.createGain(); musicGain.gain.value = opts.music * 0.5; musicGain.connect(master); sfxGain = ac.createGain(); sfxGain.gain.value = opts.sfx; sfxGain.connect(master);
  if (song) start(song);   // a track asked for before the first touch (the title's) starts with it
}
const env = (g, t, a, d, peak) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
export function sfx(name, fallback, level = 1, pan = 0) {
  if (!ac || !name || !opts.sfx) return false;
  return playEffect(ac, sfxGain, name, level, pan) ||
    (!!fallback && playEffect(ac, sfxGain, fallback, level, pan));
}

// ---- music. Notes are semitones from D2; 0 or '.' rests. Sixteen steps to the bar.
const hz = (n) => 73.416 * Math.pow(2, n / 12);
const pluck = (n, t, dur, vol) => { const o = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = hz(n); o2.frequency.value = hz(n) * 2.003; f.type = 'lowpass'; f.frequency.setValueAtTime(5200, t); f.frequency.exponentialRampToValueAtTime(700, t + dur); env(g, t, 0.003, dur, vol); const g2 = ac.createGain(); g2.gain.value = 0.3; o.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(musicGain); o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05); };
const pad = (n, t, dur, vol) => { for (const [m, d] of [[1, 0], [2, 3], [0.5, -4]]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = hz(n) * m; o.detune.value = d; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * (m === 1 ? 1 : 0.4), t + 0.25); g.gain.setValueAtTime(vol * (m === 1 ? 1 : 0.4), t + dur - 0.2); g.gain.linearRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(musicGain); o.start(t); o.stop(t + dur + 0.05); } };
const bell = (n, t, vol) => { for (const [m, v] of [[1, 1], [2.76, 0.35], [5.4, 0.14]]) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = hz(n) * m; env(g, t, 0.004, 2.4 / m + 0.4, vol * v); o.connect(g); g.connect(musicGain); o.start(t); o.stop(t + 3); } };
const bass = (n, t, dur, vol) => { const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = hz(n) / 2; f.type = 'lowpass'; f.frequency.value = 420; env(g, t, 0.01, dur, vol); o.connect(f); f.connect(g); g.connect(musicGain); o.start(t); o.stop(t + dur + 0.05); };
// chords as [root, third, fifth] above D2; each bar arpeggiates its chord in a set figure
const CH = { Dm: [12, 15, 19], Bb: [8, 12, 15], Gm: [5, 8, 12], A: [7, 11, 14], F: [3, 7, 12], C: [10, 14, 17], Em7b5: [2, 5, 8], A7: [7, 11, 17], Am: [7, 10, 14] };
const SONGS = {
  // Bellmourn: the town at night, in the major, slow enough to walk to; the bell over it
  town: { bpm: 76, bars: ['F', 'C', 'Dm', 'Bb', 'F', 'Am', 'Gm', 'C'], fig: [0, -1, 1, -1, 2, -1, 1, -1, 0, -1, 1, -1, 2, -1, 1, -1], mel: [[31, 0, 0, 0, 29, 0, 27, 0, 0, 0, 29, 0, 31, 0, 0, 0], [34, 0, 0, 0, 0, 0, 31, 0, 29, 0, 0, 0, 26, 0, 0, 0], [29, 0, 0, 0, 31, 0, 29, 0, 27, 0, 0, 0, 24, 0, 0, 0], [26, 0, 0, 0, 27, 0, 29, 0, 0, 0, 0, 0, 32, 0, 0, 0], [31, 0, 0, 0, 34, 0, 36, 0, 0, 0, 34, 0, 31, 0, 0, 0], [36, 0, 0, 0, 0, 0, 34, 0, 31, 0, 0, 0, 26, 0, 0, 0], [29, 0, 0, 0, 31, 0, 32, 0, 0, 0, 31, 0, 29, 0, 0, 0], [26, 0, 0, 0, 0, 0, 0, 0, 22, 0, 0, 0, 0, 0, 0, 0]], bellMel: true, padVol: 0.045 },
  // the road: slow, bare, a bell over open fifths and wind
  road: { bpm: 66, bars: ['Dm', 'Dm', 'Bb', 'A', 'Dm', 'Gm', 'Em7b5', 'A'], fig: [0, -1, -1, -1, 2, -1, -1, -1, 1, -1, -1, -1, 2, -1, 0, -1], mel: [[24, 0, 0, 0, 0, 0, 0, 0, 26, 0, 0, 0, 27, 0, 0, 0], [24, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 19, 0, 0, 0], [20, 0, 0, 0, 0, 0, 0, 0, 22, 0, 0, 0, 24, 0, 0, 0], [23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 21, 0, 19, 0], [24, 0, 0, 0, 0, 0, 27, 0, 0, 0, 0, 0, 31, 0, 0, 0], [29, 0, 0, 0, 0, 0, 0, 0, 27, 0, 0, 0, 26, 0, 0, 0], [26, 0, 0, 0, 0, 0, 22, 0, 0, 0, 0, 0, 20, 0, 0, 0], [21, 0, 0, 0, 0, 0, 0, 0, 23, 0, 0, 0, 0, 0, 0, 0]], bellMel: true, padVol: 0.05 },
  // the hall: a driving minor toccata figure with a singing line over it
  hall: { bpm: 126, bars: ['Dm', 'Dm', 'Bb', 'C', 'Dm', 'F', 'Gm', 'A7', 'Dm', 'Bb', 'Gm', 'A', 'Bb', 'C', 'A7', 'A7'], fig: [0, 1, 2, 1, 3, 2, 1, 2, 0, 1, 2, 1, 3, 2, 1, 2], mel: [[36, 0, 0, 0, 34, 0, 31, 0, 0, 0, 29, 0, 31, 0, 0, 0], [0, 0, 27, 0, 29, 0, 31, 0, 34, 0, 0, 0, 31, 0, 0, 0], [32, 0, 0, 0, 0, 0, 31, 0, 29, 0, 0, 0, 27, 0, 29, 0], [31, 0, 0, 0, 0, 0, 0, 0, 34, 0, 0, 0, 36, 0, 0, 0], [39, 0, 0, 0, 38, 0, 36, 0, 0, 0, 34, 0, 36, 0, 0, 0], [0, 0, 31, 0, 34, 0, 36, 0, 39, 0, 0, 0, 36, 0, 0, 0], [34, 0, 0, 0, 32, 0, 31, 0, 29, 0, 0, 0, 27, 0, 0, 0], [28, 0, 0, 0, 0, 0, 31, 0, 33, 0, 0, 0, 35, 0, 0, 0], [36, 0, 0, 36, 0, 0, 39, 0, 0, 0, 43, 0, 0, 0, 41, 0], [39, 0, 0, 0, 0, 0, 36, 0, 34, 0, 0, 0, 0, 0, 32, 0], [34, 0, 0, 34, 0, 0, 36, 0, 0, 0, 39, 0, 0, 0, 36, 0], [35, 0, 0, 0, 0, 0, 33, 0, 31, 0, 0, 0, 0, 0, 28, 0], [32, 0, 34, 0, 36, 0, 39, 0, 44, 0, 0, 0, 39, 0, 0, 0], [34, 0, 36, 0, 38, 0, 41, 0, 46, 0, 0, 0, 41, 0, 0, 0], [45, 0, 0, 0, 43, 0, 40, 0, 0, 0, 37, 0, 35, 0, 0, 0], [33, 0, 0, 0, 0, 0, 0, 0, 35, 0, 31, 0, 28, 0, 0, 0]], padVol: 0.035 },
};
function schedule() {
  if (!ac || !song) return; const s = SONGS[song], spb = 60 / s.bpm / 4;
  while (nextT < ac.currentTime + 0.25) {
    const bar = Math.floor(step / 16) % s.bars.length, i = step % 16, ch = CH[s.bars[bar]], t = nextT;
    const f = s.fig[i]; if (f >= 0) pluck(ch[f % 3] + (f > 2 ? 12 : 0) + 12, t, spb * (s.bpm < 90 ? 6 : 2.4), 0.12);
    if (i === 0) { pad(ch[0], t, spb * 16, s.padVol); pad(ch[2], t, spb * 16, s.padVol * 0.7); bass(ch[0], t, spb * (s.bpm < 90 ? 14 : 6), 0.16); }
    if (s.bpm >= 90 && (i === 6 || i === 8 || i === 12)) bass(ch[i === 12 ? 2 : 0] + (i === 6 ? 12 : 0), t, spb * 2, 0.12);
    const m = s.mel[bar][i]; if (m) { if (s.bellMel) bell(m, t, 0.1); else { pluck(m, t, spb * 5, 0.15); pluck(m + 12, t, spb * 3, 0.04); } }
    nextT += spb; step++;
  }
}
// ---- the score: recorded tracks (assets/music/), one for every area and every kind of fight. Each is fetched when it is
// first wanted, decoded into a buffer and looped through musicGain (not an <audio> element: iPhone Safari will not let a
// script set one's volume, so it could not fade). Ogg Vorbis where the browser takes it (smaller, loops without a gap),
// MP3 otherwise or if the Ogg will not decode. A track that cannot be had at all falls back to the synthesised piece of
// the same name, if there is one. Leaving an area the old track fades out; the next comes up as he steps into the new one.
const DIR = 'assets/music/assets/audio/music/';
const TRACKS = {
  title: ['vesper_for_a_fallen_king', 0.65, 1.0], town: ['midnight_at_the_stone_hearth', 0.60, 1.0], shop: ['candlelight_curiosities', 0.62, 0.7],
  save: ['haven_of_the_hallowed', 0.60, 1.0], woods: ['beneath_the_bramble', 0.65, 0.9], road: ['before_the_final_bell_tolls', 0.65, 0.9],
  phobos: ['midnight_at_phobos_gate', 0.65, 0.8], chainmarket: ['toll_of_the_chainmarket', 0.65, 0.8], cinder: ['stained_glass_vigil', 0.65, 0.85],
  rookeries: ['midnight_spires', 0.65, 0.8], barracks: ['vigil_by_the_iron_gate', 0.65, 0.8], boneyards: ['waltz_of_the_pale_hallows', 0.65, 0.8],
  tanners: ['midnight_at_the_bastion', 0.65, 0.85], magesrise: ['the_obsidian_spire', 0.65, 0.8], phobos_upper: ['midnight_in_the_gilded_hall', 0.65, 0.8],
  approach: ['stones_of_the_cursed_gate', 0.66, 0.75], hall: ['vesperwrithe_throne', 0.65, 0.8], library: ['the_librarians_lament', 0.65, 0.8],
  cloister: ['beneath_the_weeping_statues', 0.65, 0.85], chapel: ['beneath_the_stained_glass', 0.65, 0.9], crypt: ['beneath_the_stone_vaults', 0.65, 0.9],
  ossuary: ['beneath_the_bone_arches', 0.65, 0.8], oubliette: ['beneath_the_cathedral_floor', 0.65, 1.0], lab: ['the_alchemists_glass_study', 0.65, 0.8],
  mirrors: ['reflections_in_cursed_silver', 0.65, 0.85], wharf: ['beneath_the_sunken_wharf', 0.65, 0.9], aqueduct: ['liturgy_of_the_flood', 0.65, 0.85],
  conservatory: ['lament_of_the_conservatory', 0.65, 0.8], menagerie: ['gilded_claws', 0.65, 0.8], foundry: ['beneath_the_iron_arch', 0.65, 0.7],
  armoury: ['vigil_of_the_gilded_steel', 0.66, 0.75], clockwork: ['the_iron_pendulum', 0.65, 0.7], ramparts: ['above_the_storm_lashed_stone', 0.66, 0.8],
  observatory: ['crown_of_perpetual_winter', 0.68, 0.8], keep: ['throne_room_threshold', 0.68, 0.8], spire: ['the_crimson_spire', 0.68, 0.8],
  miniboss: ['steel_behind_the_altar', 0.68, 0.35], boss: ['cathedral_of_steel', 0.70, 0.4], boss_mid: ['crowned_in_iron', 0.70, 0.4],
  boss_fast: ['requiem_for_the_stone_king', 0.70, 0.35], boss_deathcore: ['throne_of_the_cursed_spire', 0.70, 0.25], boss_final: ['crown_of_fallen_kings', 0.72, 0.35],
  gameover: ['silence_in_the_nave', 0.65, 0.3, false], credits: ['the_weight_of_gold_and_bone', 0.65, 1.2],
  // a lord falls: eighteen seconds that cut in over the fight at once (decoded and held ready from the moment he walks in
  // on a boss: musicPreload), then the area's own theme is crossfaded back in under its last chord (src/main.js score)
  victory: ['crowned_in_stone', 0.72, 0.02, false],
};
// an area's own theme (rooms carry r.area; a few hand-made rooms are named by id)
const AREA_TRACK = {
  bellmourn: 'town', woods: 'woods', road: 'road', phobos_gate: 'phobos', barbican: 'phobos', chainmarket: 'chainmarket', cinder: 'cinder',
  rookeries: 'rookeries', barracks: 'barracks', boneyards: 'boneyards', tanners: 'tanners', magesrise: 'magesrise', dukesrow: 'phobos_upper',
  approach: 'approach', wharf: 'wharf', hall: 'hall', library: 'library', stacks: 'library', cloister: 'cloister', chapel: 'chapel', undercroft: 'crypt',
  ossuary: 'ossuary', oubliette: 'oubliette', lab: 'lab', mirrors: 'mirrors', aqueduct: 'aqueduct', conservatory: 'conservatory', menagerie: 'menagerie',
  foundry: 'foundry', armoury: 'armoury', clock: 'clockwork', ramparts: 'ramparts', observatory: 'observatory', keep: 'keep', spire: 'spire',
};
export const roomTrack = (r) => !r ? null : r.kind === 'save' ? 'save' : AREA_TRACK[r.id] || AREA_TRACK[r.area] || r.music;
// which of the five boss themes a lord of this area fights to
const BOSS_SETS = [
  ['boss_deathcore', ['undercroft', 'aqueduct', 'ossuary', 'foundry', 'oubliette']], ['boss_fast', ['clock', 'observatory', 'ramparts', 'keep']],
  ['boss_mid', ['armoury', 'conservatory', 'menagerie', 'mirrors', 'barbican', 'chainmarket', 'cinder', 'rookeries', 'barracks', 'boneyards', 'wharf', 'tanners', 'magesrise', 'dukesrow', 'approach']],
];
export const bossTrack = (r) => { const a = r && r.area; if (a === 'spire') return 'boss_final'; for (const [t, as] of BOSS_SETS) if (as.includes(a)) return t; return 'boss'; };

const CAN_OGG = (() => { try { const a = document.createElement('audio'); return !!a.canPlayType && a.canPlayType('audio/ogg; codecs="vorbis"') !== ''; } catch { return false; } })();
const bytes = new Map(), decoded = new Map();   // the files as fetched (small) and decoded (large: only the last two are kept)
const pinned = new Set();                        // decoded tracks held ready whatever else is played (the victory cue in a boss's room)
let cur = null, req = 0, ended = false;          // cur: { name, src, g, t0, dur } playing now
function fetchBytes(name) {
  if (bytes.has(name)) return bytes.get(name);
  const stem = DIR + TRACKS[name][0], get = (ext) => fetch(stem + ext).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))));
  const p = (CAN_OGG ? get('.ogg').then((b) => ['.ogg', b], () => get('.mp3').then((b) => ['.mp3', b])) : get('.mp3').then((b) => ['.mp3', b]));
  p.catch(() => bytes.delete(name)); bytes.set(name, p); return p;
}
const decode = (buf) => new Promise((ok, no) => { try { const q = ac.decodeAudioData(buf.slice(0), ok, no); if (q && q.then) q.then(ok, no); } catch (e) { no(e); } });
async function load(name) {
  if (decoded.has(name)) { const b = decoded.get(name); decoded.delete(name); decoded.set(name, b); return b; }
  const [ext, buf] = await fetchBytes(name); let ab;
  try { ab = await decode(buf); } catch (e) { if (ext !== '.ogg') throw e; ab = await decode(await fetch(DIR + TRACKS[name][0] + '.mp3').then((r) => r.arrayBuffer())); }
  decoded.set(name, ab);
  const loose = [...decoded.keys()].filter((k) => !pinned.has(k)); while (loose.length > 2) decoded.delete(loose.shift());   // the pinned are never let go
  return ab;
}
function fadeOut(c, t) { if (!c) return; const now = ac.currentTime; c.g.gain.cancelScheduledValues(now); c.g.gain.setValueAtTime(Math.max(0.0001, c.g.gain.value), now); c.g.gain.exponentialRampToValueAtTime(0.0001, now + t); try { c.src.stop(now + t + 0.05); } catch { } }
function stopSynth() { if (timer) { clearInterval(timer); timer = null; } }
// o.xfade (s): a crossfade, the old track fading out as the new one comes up over the same time (linear, so the two
// meet in the middle); otherwise the old goes slowly between areas and quickly when a fight, a death or a fanfare cuts in
function start(name, o = {}) {
  const id = ++req, T = TRACKS[name], xf = o.xfade || 0;
  fadeOut(cur, xf || (T && T[2] < 0.5 ? T[2] : 1.6)); cur = null; ended = false;
  if (!T) { stopSynth(); if (SONGS[name]) { nextT = ac.currentTime + 0.3; timer = setInterval(schedule, 60); } return; }
  stopSynth();
  load(name).then((buf) => {
    if (id !== req || !ac) return;
    const src = ac.createBufferSource(), g = ac.createGain(), now = ac.currentTime; src.buffer = buf; src.loop = T[3] !== false;
    g.gain.setValueAtTime(0.0001, now); if (xf) g.gain.linearRampToValueAtTime(T[1] * 2, now + xf); else g.gain.exponentialRampToValueAtTime(T[1] * 2, now + T[2]);
    src.connect(g); g.connect(musicGain);
    const c = { name, src, g, t0: now, dur: buf.duration }; src.onended = () => { if (cur === c) { cur = null; ended = true; } };
    src.start(now); cur = c;
  }, () => { if (id !== req || !ac) return; if (SONGS[name]) { nextT = ac.currentTime + 0.3; timer = setInterval(schedule, 60); } });   // offline: the synth, or quiet
}
export function music(name, o) { if (!name || song === name) return; song = name; step = 0; if (ac) start(name, o); }
export const musicPrefetch = (name) => { if (TRACKS[name]) fetchBytes(name); };
// fetch AND decode a track now and keep it decoded until let go (so it can start the instant it is wanted)
export const musicPreload = (name) => { if (!TRACKS[name]) return; pinned.add(name); if (ac) load(name).catch(() => {}); else fetchBytes(name); };
export const musicRelease = (name) => { pinned.delete(name); };
export const musicDone = () => ended;   // a cue that does not loop (the fanfare, the death) has played out
// seconds left of the cue `name` while it sounds (null while it is not playing: not yet decoded, or offline)
export const musicLeft = (name) => (ac && cur && cur.name === name && !cur.src.loop ? cur.t0 + cur.dur - ac.currentTime : null);
export const musicNow = () => (cur ? cur.name : null);   // the recorded track sounding now (for the tests)
export const musicResume = () => {
  if (!ac || !song) return;
  if (TRACKS[song]) { if (!cur && !ended) { const s = song; song = null; music(s); } return; }
  if (!timer) { nextT = ac.currentTime + 0.1; timer = setInterval(schedule, 60); } else nextT = Math.max(nextT, ac.currentTime + 0.1);
};
document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else ac.resume(); });
