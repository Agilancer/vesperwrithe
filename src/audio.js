import { createSampler } from './sampler.js';
// Sound: sampled effects, Straker's synthesised actions, the recorded score (assets/music/, below), and
// three small synthesised pieces kept as a fallback, played by a sequencer (plucked "harpsichord", organ pad, bass, bell).
import { LEAN } from './assets.js';
let samples, roomBed;
let ac = null, master = null, musicGain = null, sfxGain = null, noiseBuf = null, timer = null, song = null, step = 0, nextT = 0;
export const opts = { music: 0.5, sfx: 0.8 };
// How loud the player will have them (src/settings.js): shares of the mix above. The music keeps to however far a scene has drawn it down.
const MIX = { ...opts }; let drawn = 1;
export function setLevels(m, s) { opts.music = MIX.music * m; opts.sfx = MIX.sfx * s; if (!ac) return; const now = ac.currentTime; sfxGain.gain.setTargetAtTime(opts.sfx, now, 0.03); duck(drawn, 0.1); }
// A browser that knows the page well (one often played in, or come back to from the game itself) lets it sound before anything has been
// pressed: ask it once, and if it says yes begin; if not, what was asked for is there for the first press to wake.
let early = null;
export function wake() { const AC = window.AudioContext || window.webkitAudioContext; if (ac || early || !AC) return; try { early = new AC(); } catch (e) { return; } const go = () => { if (early && early.state === 'running') unlock(); }; early.onstatechange = go; go(); }
export function unlock() {
  if (ac) { if (ac.state !== 'running') ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = early || new AC(); early = null; ac.onstatechange = null; if (ac.state !== 'running') ac.resume();
  master = ac.createGain(); master.gain.value = 0.9; const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
  musicGain = ac.createGain(); musicGain.gain.value = opts.music * 0.5; musicGain.connect(master); sfxGain = ac.createGain(); sfxGain.gain.value = opts.sfx; sfxGain.connect(master);
  samples = createSampler(ac, sfxGain, LEAN || navigator.maxTouchPoints > 0, () => !MUM && opts.sfx > 0);
  samples.ambience(roomBed);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  if (song) start(song);   // a track asked for before the first touch (the title's) starts with it
}
const env = (g, t, a, d, peak) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
let MUM = false; export const mum = (on) => { MUM = on; if (on) samples?.reset(); };   // (a scene being skipped: everything it does is done in one tick, and none of it is heard)
function tone(type, f0, f1, dur, vol, o = {}) { if (!ac || MUM) return; const t = ac.currentTime + (o.at || 0), osc = ac.createOscillator(), g = ac.createGain(); osc.type = type; osc.frequency.setValueAtTime(f0, t); if (f1) osc.frequency.exponentialRampToValueAtTime(f1, t + dur); env(g, t, o.a || 0.005, dur, vol); osc.connect(g); g.connect(o.out || sfxGain); osc.start(t); osc.stop(t + dur + 0.05); }
function noise(dur, vol, f0, f1, q = 1, type = 'bandpass', at = 0) { if (!ac || MUM) return; const t = ac.currentTime + at, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; s.loop = true; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur); env(g, t, 0.004, dur, vol); s.connect(fl); fl.connect(g); g.connect(sfxGain); s.start(t, Math.random()); s.stop(t + dur + 0.05); }
const SFX = {
  swing: () => noise(0.16, 0.34, 900, 4200, 1.4), swingHeavy: () => { noise(0.3, 0.42, 300, 2600, 1.1); tone('sine', 120, 60, 0.2, 0.2); }, stab: () => noise(0.09, 0.3, 2400, 6000, 2),
  hit: () => { noise(0.1, 0.5, 700, 180, 0.8, 'lowpass'); tone('square', 180, 60, 0.09, 0.22); }, squelch: () => { noise(0.22, 0.55, 500, 90, 3, 'lowpass'); noise(0.12, 0.25, 1800, 400, 6, 'bandpass', 0.03); tone('sine', 90, 40, 0.2, 0.3); },
  gore: () => { noise(0.4, 0.6, 600, 60, 2, 'lowpass'); for (let i = 0; i < 4; i++) noise(0.07, 0.22, 900 + Math.random() * 900, 200, 5, 'bandpass', 0.05 + i * 0.06); tone('sine', 70, 30, 0.35, 0.4); },
  clockA: () => { noise(0.018, 0.05, 2300, 1500, 5); tone('sine', 190, 150, 0.03, 0.03); }, clockB: () => { noise(0.018, 0.04, 1700, 1100, 5); tone('sine', 150, 120, 0.03, 0.03); },   // the beat of the Clockwork Tower (src/clockair.js)
  thud: () => { tone('sine', 110, 45, 0.12, 0.3); noise(0.06, 0.2, 300, 100, 0.7, 'lowpass'); }, jump: () => noise(0.08, 0.1, 600, 1400, 1), land: () => { tone('sine', 90, 50, 0.08, 0.25); noise(0.07, 0.16, 500, 150, 0.7, 'lowpass'); },
  step: () => noise(0.035, 0.07, 420, 160, 0.7, 'lowpass'), dash: () => noise(0.2, 0.26, 2600, 500, 0.9), hurt: () => { tone('sawtooth', 220, 70, 0.25, 0.3); noise(0.12, 0.3, 400, 120, 1, 'lowpass'); },
  candle: () => { noise(0.08, 0.3, 3000, 1200, 3); tone('triangle', 1400, 500, 0.1, 0.12); }, coin: () => { tone('square', 1320, 0, 0.05, 0.12); tone('square', 1760, 0, 0.14, 0.12, { at: 0.05 }); },
  vial: () => { [520, 660, 880].forEach((f, i) => tone('triangle', f, 0, 0.16, 0.18, { at: i * 0.06 })); }, chest: () => { tone('square', 140, 90, 0.12, 0.2); noise(0.2, 0.2, 500, 2500, 1, 'bandpass', 0.1); },
  cast: () => { tone('sine', 520, 1040, 0.16, 0.16); tone('triangle', 780, 390, 0.22, 0.1, { at: 0.04 }); }, shot: () => { noise(0.12, 0.34, 300, 5000, 1, 'bandpass', 0); tone('square', 110, 50, 0.1, 0.2); },
  get: () => { [392, 494, 587, 784, 988].forEach((f, i) => tone('triangle', f, 0, 0.28, 0.2, { at: i * 0.075 })); }, level: () => { [262, 330, 392, 523, 659, 784, 1047].forEach((f, i) => { tone('square', f, 0, 0.3, 0.1, { at: i * 0.07 }); tone('triangle', f / 2, 0, 0.4, 0.16, { at: i * 0.07 }); }); },
  rise: () => { noise(0.5, 0.3, 120, 500, 1.5, 'lowpass'); tone('sawtooth', 70, 110, 0.5, 0.1); }, groan: () => { const f = 90 + Math.random() * 40; tone('sawtooth', f, f * 0.7, 0.5, 0.09); tone('sawtooth', f * 1.5, f, 0.5, 0.05); },
  rattle: () => { for (let i = 0; i < 5; i++) { const f = 1500 + Math.random() * 1700; tone('triangle', f, f * 0.92, 0.05, 0.05, { at: i * 0.028 + Math.random() * 0.012 }); } noise(0.14, 0.07, 3200, 1900, 2, 'bandpass'); },   // a few links of chain
  stagger: () => { tone('sine', 120, 38, 0.3, 0.34); noise(0.12, 0.3, 1800, 240, 1.2, 'bandpass'); tone('triangle', 1180, 420, 0.36, 0.13); tone('triangle', 1760, 610, 0.3, 0.07, { at: 0.03 }); },   // armour gives: a foe reels
  slip: () => { noise(0.2, 0.2, 2400, 320, 0.8); tone('sine', 1568, 1560, 0.26, 0.1, { at: 0.02 }); tone('sine', 2349, 2340, 0.34, 0.05, { at: 0.05 }); },   // a blow slipped at the last moment
  tick: () => tone('square', 880, 0, 0.03, 0.08), glint: () => { tone('triangle', 2350, 2100, 0.09, 0.11); tone('sine', 3520, 3300, 0.07, 0.05, { at: 0.02 }); },
  tell: () => { tone('sine', 82, 74, 0.5, 0.34); tone('triangle', 164, 148, 0.4, 0.12); tone('triangle', 392, 370, 0.3, 0.13); tone('square', 784, 740, 0.1, 0.035); tone('triangle', 1568, 1480, 0.14, 0.05, { at: 0.03 }); noise(0.18, 0.12, 260, 90, 1, 'lowpass'); }, ok: () => { tone('square', 660, 0, 0.05, 0.1); tone('square', 990, 0, 0.08, 0.1, { at: 0.05 }); }, deny: () => tone('square', 140, 100, 0.15, 0.14),
  door: () => { noise(0.5, 0.3, 200, 80, 1, 'lowpass'); tone('sine', 60, 40, 0.5, 0.3); },
  // a Heartfont (src/heartfont.js): its two-stroke beat, from across the room, beside it and in the rite; its guard drawn back and shut; the blood
  // drawn off him; and the one great stroke in which it burns and writes
  heartFar: () => { tone('sine', 52, 40, 0.11, 0.09); tone('sine', 46, 36, 0.12, 0.06, { at: 0.17 }); }, heartNear: () => { tone('sine', 58, 40, 0.13, 0.2); tone('sine', 50, 36, 0.14, 0.13, { at: 0.17 }); }, heartLoud: () => { tone('sine', 64, 40, 0.14, 0.32); tone('sine', 54, 36, 0.15, 0.2, { at: 0.15 }); noise(0.05, 0.05, 260, 90, 0.7, 'lowpass'); },
  fontWake: () => { noise(0.5, 0.07, 700, 1500, 7); tone('sawtooth', 74, 112, 0.5, 0.025, { a: 0.1 }); tone('triangle', 294, 440, 0.7, 0.05, { a: 0.2, at: 0.12 }); noise(0.05, 0.12, 1800, 700, 3, 'bandpass', 0.52); }, fontShut: () => { noise(0.34, 0.05, 1300, 600, 7); tone('sine', 120, 62, 0.12, 0.12, { at: 0.34 }); },
  heartGive: () => { noise(0.8, 0.12, 240, 900, 3); tone('sine', 196, 392, 0.85, 0.08, { a: 0.3 }); tone('triangle', 147, 294, 0.85, 0.05, { a: 0.3 }); }, heartBurn: () => { noise(0.7, 0.34, 2600, 120, 0.8, 'lowpass'); tone('sine', 88, 34, 0.6, 0.42); [294, 440, 587, 880].forEach((f, i) => tone('triangle', f, f * 1.01, 0.9, 0.07, { a: 0.02, at: 0.04 + i * 0.05 })); },
  // a Wayring (src/wayring.js): stone lifts off stone and it begins to hum; the storm winds up and shuts; and the same backwards
  wayWake: () => { noise(0.45, 0.2, 90, 190, 1, 'lowpass'); tone('sine', 98, 147, 0.7, 0.14, { a: 0.12 }); [587, 880, 1319].forEach((f, i) => tone('triangle', f, f * 1.01, 0.5, 0.035, { a: 0.05, at: 0.1 + i * 0.09 })); },
  wayNew: () => { noise(0.9, 0.3, 80, 420, 1, 'lowpass'); tone('sine', 73, 147, 1.3, 0.2, { a: 0.1 }); [294, 440, 587, 880, 1175, 1760].forEach((f, i) => tone('triangle', f, f * 1.005, 1.1 - i * 0.08, 0.05, { a: 0.03, at: 0.12 + i * 0.1 })); tone('sine', 2349, 2349, 1.2, 0.025, { a: 0.02, at: 0.74 }); },
  wayOut: () => { noise(1.25, 0.26, 180, 5200, 2.2); tone('sine', 98, 880, 1.24, 0.14, { a: 0.3 }); tone('triangle', 147, 1760, 1.24, 0.06, { a: 0.4 }); [440, 587, 740, 988, 1319, 1760].forEach((f, i) => tone('triangle', f, 0, 0.16, 0.05, { at: 0.3 + i * 0.15 })); },
  wayGo: () => { noise(0.5, 0.4, 5200, 160, 0.7, 'lowpass'); tone('sine', 190, 38, 0.6, 0.4); tone('sine', 2640, 5280, 0.35, 0.05, { at: 0.02 }); },   // the flash itself: played when it comes, for he may have hurried it
  wayIn: () => { tone('sine', 5280, 2640, 0.24, 0.05, { a: 0.1 }); noise(0.5, 0.4, 5200, 160, 0.7, 'lowpass', 0.22); tone('sine', 190, 38, 0.6, 0.4, { at: 0.22 }); noise(1, 0.2, 4200, 160, 2.2, 'bandpass', 0.26); tone('sine', 880, 98, 1.05, 0.12, { at: 0.26 }); [1760, 1319, 988, 740, 587, 440].forEach((f, i) => tone('triangle', f, 0, 0.16, 0.045, { at: 0.34 + i * 0.13 })); },
  // a rook, or something that has lived with them: two rasps falling, the throat rattling under them
  caw: () => { for (const at of [0, 0.19]) { tone('sawtooth', 720 - at * 500, 430, 0.15, 0.05, { a: 0.012, at }); tone('square', 368 - at * 260, 236, 0.15, 0.025, { a: 0.012, at }); noise(0.15, 0.16, 1500, 850, 3, 'bandpass', at); } },
  // an oak door: iron hinges groan as it starts to move, it knocks against its stop, it slams shut
  creak: () => { tone('sawtooth', 150, 260, 0.42, 0.05, { a: 0.05 }); tone('sawtooth', 223, 330, 0.36, 0.035, { a: 0.06, at: 0.05 }); noise(0.4, 0.08, 1100, 1700, 9, 'bandpass'); noise(0.3, 0.12, 260, 120, 1, 'lowpass', 0.12); },
  // the smith's yard: hammer on hot iron over the anvil's ring, and the quench
  anvil: () => { tone('triangle', 1870, 1830, 0.42, 0.06); tone('sine', 2490, 2470, 0.3, 0.035); noise(0.05, 0.16, 2600, 900, 2); tone('sine', 140, 70, 0.08, 0.12); },
  hiss: () => { noise(1.2, 0.1, 5400, 2600, 0.7); noise(0.25, 0.08, 900, 300, 1, 'lowpass'); },
  // an iron door squeals on dry pins, rings against its stop and clangs home; a stone one grinds
  squeal: () => { tone('sawtooth', 410, 640, 0.4, 0.03, { a: 0.05 }); tone('square', 617, 905, 0.3, 0.012, { a: 0.08, at: 0.06 }); noise(0.36, 0.06, 2300, 3100, 11, 'bandpass'); },
  clank: () => { tone('square', 310, 292, 0.07, 0.07); tone('triangle', 1240, 1190, 0.22, 0.04); noise(0.1, 0.18, 1800, 600, 3, 'bandpass'); },
  clang: () => { noise(0.3, 0.45, 900, 120, 1, 'lowpass'); tone('triangle', 196, 188, 0.6, 0.16); tone('triangle', 523, 511, 0.45, 0.07); tone('sine', 70, 38, 0.3, 0.4); noise(0.1, 0.16, 3200, 1400, 5, 'bandpass', 0.01); },
  grind: () => { noise(0.7, 0.24, 170, 90, 2, 'bandpass'); noise(0.6, 0.07, 950, 520, 3, 'bandpass', 0.04); tone('sine', 47, 40, 0.6, 0.2); },
  knock: () => { tone('sine', 120, 60, 0.14, 0.22); noise(0.09, 0.2, 700, 180, 1, 'lowpass'); },
  slam: () => { noise(0.45, 0.55, 420, 50, 1, 'lowpass'); tone('sine', 85, 32, 0.4, 0.55); tone('square', 58, 40, 0.12, 0.12); noise(0.12, 0.18, 2400, 900, 4, 'bandpass', 0.02); }, die: () => { [392, 370, 330, 294, 262, 196].forEach((f, i) => tone('sawtooth', f, f * 0.97, 0.5, 0.12, { at: i * 0.22 })); },
  // the soul of a fallen lord: it climbs out of him with a rising shimmer, breaks open at the height of its rise, and when
  // he takes it up its sparks pour back into him, each one a small high note as it lands
  orbRise: () => { tone('sine', 330, 1320, 0.9, 0.09, { a: 0.2 }); tone('triangle', 495, 1980, 0.9, 0.04, { a: 0.25 }); noise(0.9, 0.08, 900, 5200, 4, 'bandpass'); },
  orbBurst: () => { tone('sine', 98, 40, 0.7, 0.42); noise(0.5, 0.36, 1400, 160, 1, 'lowpass'); [784, 988, 1175, 1568].forEach((f, i) => tone('triangle', f, f * 0.995, 1.1, 0.07, { at: 0.02 + i * 0.03 })); for (let i = 0; i < 7; i++) tone('sine', 2200 + Math.random() * 2400, 0, 0.12, 0.03, { at: 0.08 + i * 0.05 }); },
  orbTake: () => { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone('triangle', f, 0, 0.4, 0.13, { at: i * 0.055 })); noise(0.8, 0.1, 2400, 7000, 2, 'bandpass'); tone('sine', 131, 65, 0.9, 0.3); },
  orbIn: () => tone('sine', 1800 + Math.random() * 1400, 0, 0.07, 0.035),
  orbChime: () => { tone('sine', 2637, 0, 0.5, 0.03); tone('sine', 3136, 0, 0.4, 0.02, { at: 0.06 }); },
  // the title's bell, struck once when a button is pressed: a low strike, its hum and two partials dying over it
  toll: () => { tone('sine', 98, 0, 3.2, 0.34); tone('sine', 98 * 2.76, 0, 1.8, 0.1); tone('sine', 98 * 5.4, 0, 0.9, 0.04); tone('triangle', 196, 0, 1.4, 0.06); noise(0.08, 0.14, 1800, 500, 2, 'bandpass'); },
  // a bell he has struck: a great clear stroke, its hum under it; and the Bell-ringer's three, cracked and in a hurry
  bellgold: () => { for (const [m, v, d] of [[0.5, 0.2, 2.6], [1, 0.3, 2], [1.2, 0.12, 1.5], [1.5, 0.08, 1.2], [2, 0.12, 1], [2.76, 0.06, 0.6]]) tone('sine', 294 * m, 0, d, v); noise(0.05, 0.16, 3200, 1400, 2, 'bandpass'); },
  bellred: () => { [[466, 0], [349, 0.07], [622, 0.13]].forEach(([f, at]) => { tone('sine', f, 0, 0.7, 0.12, { at }); tone('sine', f * 2.4, 0, 0.35, 0.06, { at }); tone('triangle', f * 0.5, 0, 0.5, 0.05, { at }); }); noise(0.04, 0.1, 2600, 1200, 2, 'bandpass'); },
  // a relic taken up: a low bell under a rising fifth, solemn rather than bright
  relic: () => { tone('sine', 196, 0, 1.6, 0.3); tone('sine', 196 * 2.76, 0, 0.8, 0.06); [392, 587, 784, 1175].forEach((f, i) => tone('triangle', f, 0, 0.7 - i * 0.1, 0.12, { at: 0.12 + i * 0.09 })); noise(0.6, 0.05, 3000, 6000, 3, 'bandpass', 0.1); },
  // a great lever hauled over a ratchet: the pawl clacks tooth by tooth, and at the end the catch drops and the chains run
  lever: () => { for (let i = 0; i < 5; i++) { tone('square', 420 - i * 18, 300, 0.04, 0.06, { at: i * 0.11 }); noise(0.04, 0.16, 2600, 1100, 3, 'bandpass', i * 0.11); } },
  leverHome: () => { tone('sine', 72, 36, 0.4, 0.42); noise(0.25, 0.4, 700, 90, 1, 'lowpass'); tone('triangle', 250, 240, 0.5, 0.07); noise(0.1, 0.18, 3000, 1300, 5, 'bandpass', 0.02); },
  // a tub over the joint in its rails; and what the pit-props say before the roof comes in
  rails: () => { noise(0.07, 0.16, 900, 300, 1.4, 'bandpass'); tone('square', 118, 84, 0.05, 0.05); noise(0.06, 0.12, 1500, 500, 2, 'bandpass', 0.07); tone('square', 140, 92, 0.05, 0.04, { at: 0.07 }); },
  whisper: () => { for (let i = 0; i < 4; i++) noise(0.16, 0.06 + i * 0.02, 2600 - i * 300, 1500 + (i % 2) * 900, 5, 'bandpass', i * 0.13); tone('sawtooth', 96, 128, 0.5, 0.035, { a: 0.2, at: 0.1 }); noise(0.5, 0.07, 340, 180, 2, 'bandpass', 0.2); },
  chainrun: () => { for (let i = 0; i < 16; i++) { noise(0.05, 0.12 * (1 - i / 20), 2000 + (i % 3) * 500, 900, 4, 'bandpass', i * 0.07); tone('square', 260 + (i % 2) * 40, 0, 0.03, 0.025, { at: i * 0.07 }); } noise(1.2, 0.12, 180, 90, 1, 'lowpass'); },
  // a wheel turned against the weight of the water: wood creaks on its axle, the water lets go below
  wheel: () => { tone('sawtooth', 96, 130, 0.5, 0.05, { a: 0.08 }); noise(0.5, 0.06, 900, 1400, 8, 'bandpass'); noise(0.35, 0.1, 240, 120, 1, 'lowpass', 0.1); },
  drain: () => { noise(2.2, 0.26, 600, 140, 0.8, 'lowpass'); noise(1.6, 0.08, 2400, 900, 2, 'bandpass', 0.2); tone('sine', 55, 42, 1.6, 0.24); },
  // the Homunculus Choir (src/bosses/lab.js): one note sung by each of the three (the bass, the tenor, the soprano), the soprano's that is too high, all of them at
  // once; a glass struck, a glass broken; the breath going in; and what a bellows says when it bursts
  sing0: () => sung(110, 0.42), sing1: () => sung(165, 0.4), sing2: () => sung(262, 0.38), sing3: () => sung(330, 0.42), sing4: () => { sung(988, 0.7, 0.7); tone('sine', 1976, 2350, 0.6, 0.03, { a: 0.1 }); }, choir: () => { for (const f of [110, 165, 262, 330]) sung(f, 0.8, 0.7); },
  ting: () => { tone('sine', 1568, 1560, 0.5, 0.07); tone('sine', 4200, 4180, 0.25, 0.025); }, smash: () => { noise(0.35, 0.4, 5200, 2200, 1.4); for (let i = 0; i < 6; i++) tone('sine', 1900 + Math.random() * 2600, 0, 0.16, 0.045, { at: 0.03 + i * 0.05 }); noise(0.12, 0.3, 700, 160, 0.8, 'lowpass'); },
  gasp: () => noise(0.6, 0.16, 500, 2600, 1.6), bubble: () => { tone('sine', 320, 760, 0.07, 0.12); tone('sine', 460, 980, 0.06, 0.07, { at: 0.07 }); }, plunge: () => { noise(0.34, 0.34, 1500, 260, 0.8, 'lowpass'); noise(0.18, 0.16, 3800, 1600, 1.2, 'bandpass', 0.05); tone('sine', 150, 60, 0.16, 0.18); }, flood: () => { noise(2.6, 0.42, 240, 900, 0.7, 'lowpass'); noise(2.4, 0.12, 2400, 900, 0.8, 'bandpass', 0.2); tone('sine', 58, 40, 2.2, 0.2); },   // the Drowned Quarter's (src/tide.js)
  // an old hound the size of a house (src/bosses/hound.js): what he says low in his chest, once, at the vault, out of breath, and when he has lost something
  growl: () => { for (let i = 0; i < 11; i++) tone('sawtooth', 62 + (i % 3) * 5, 50, 0.06, 0.11 + 0.05 * Math.sin(i * 0.5), { at: i * 0.05 }); noise(0.6, 0.16, 260, 150, 1.2, 'lowpass'); },
  bark: () => { for (const at of [0, 0.24]) { tone('sawtooth', 190, 88, 0.13, 0.2, { a: 0.008, at }); tone('square', 380, 150, 0.09, 0.05, { at }); noise(0.1, 0.3, 900, 300, 1, 'lowpass', at); } },
  howl: () => { sung(147, 0.5, 0.9); tone('sawtooth', 150, 392, 0.5, 0.06, { a: 0.12 }); tone('sine', 392, 370, 1.1, 0.16, { a: 0.1, at: 0.42 }); tone('triangle', 784, 740, 1, 0.05, { a: 0.12, at: 0.44 }); tone('sine', 370, 196, 0.7, 0.12, { a: 0.05, at: 1.4 }); },
  pant: () => { for (let i = 0; i < 3; i++) { noise(0.1, 0.13, 700, 1500, 1.4, 'bandpass', i * 0.26); noise(0.1, 0.1, 1300, 500, 1.4, 'bandpass', i * 0.26 + 0.13); } },
  whine: () => { tone('sine', 620, 880, 0.24, 0.08, { a: 0.05 }); tone('sine', 880, 560, 0.3, 0.07, { a: 0.03, at: 0.22 }); tone('triangle', 1240, 1120, 0.4, 0.02, { a: 0.06, at: 0.05 }); },
  sigh: () => { noise(1, 0.2, 900, 200, 0.9, 'lowpass'); tone('sine', 98, 62, 0.9, 0.12, { a: 0.1 }); },
  flap: () => { for (let i = 0; i < 9; i++) noise(0.04, 0.16 * (1 - i / 11), 900 + (i % 2) * 500, 400, 1.2, 'bandpass', i * 0.055); },
  honk: () => { for (const at of [0, 0.17]) { tone('sawtooth', 330, 262, 0.13, 0.13, { a: 0.012, at }); tone('square', 495, 392, 0.12, 0.05, { at }); noise(0.12, 0.08, 900, 1300, 6, 'bandpass', at); } },
  raspberry: () => { for (let i = 0; i < 9; i++) tone('sawtooth', 128 - i * 7, 96 - i * 6, 0.05, 0.16 - i * 0.012, { at: i * 0.062 }); noise(0.6, 0.12, 420, 160, 1.4, 'lowpass'); },
};
// a sung vowel: a reed with two formants over it, a little unsteady
function sung(f, dur, k = 1) { tone('triangle', f, f * 1.004, dur, 0.17 * k, { a: 0.04 }); tone('sawtooth', f * 1.006, f, dur, 0.035 * k, { a: 0.05 }); tone('sine', f * 3, f * 3.02, dur * 0.8, 0.035 * k, { a: 0.06 }); }
// Straker's steps, jumps and weapons use the original synths on the effects fader.
// Other actors can play the same event names through the sampler.
export function playerSfx(name) {
  if (ac && !MUM && opts.sfx > 0 && !document.hidden && Object.hasOwn(SFX, name)) SFX[name]();
}
export function sfx(name, options) {
  if (!name || !samples || MUM) return;
  samples.play(name, options, Object.hasOwn(SFX,name) ? SFX[name] : undefined);
}
export function stopSound(group) { samples?.stop(group); }
export function warmSounds(names, raw = false) { samples?.warm(names,raw); }
export function roomSound(key) {
  roomBed = key;
  samples?.reset();
  samples?.ambience(key);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) samples?.reset(); });
// The music drawn down under a scene and let back up (src/gatescene.js): k of its level, over about t seconds.
export function duck(k = 1, t = 0.6) { drawn = k; if (!ac) return; const now = ac.currentTime; musicGain.gain.cancelScheduledValues(now); musicGain.gain.setTargetAtTime(opts.music * 0.5 * k, now, Math.max(0.01, t / 3)); }
// A voice for a scene: every other letter of a line is a short grunt, a reed's buzz through the two formants of that
// letter, so a line has the rise and fall of speech and none of its words. 'V' is Lord Velscour's sending: an octave
// down, slow, a rumble under it, hoarse when he screams. 'v' is the man himself, who has no such thing: thin, quick and a
// little through the nose. The bodies he puts on go lower and lower. 'S' is Straker: a low, clipped, dry voice. The folk of
// Bellmourn have one each. f: its pitch; up: how it climbs when raised; a, b: where its formants sit; q: how much of the
// second (the nose); low, lg: its chest; sub: the rumble under it; hiss: breath in a scream.
const FORM = { A: [730, 1090], E: [530, 1840], I: [390, 1990], O: [570, 840], U: [440, 1020], Y: [300, 2200] };
const VOX = { V: { f: 61, up: 0.24, d: 0.14, d2: 0.1, a: 0.8, b: 0.72, q: 0.5, low: 210, lg: 0.9, vol: 0.42, end: 0.88, sub: 0.26, hiss: 1 }, S: { f: 128, up: 0.08, d: 0.075, a: 1, b: 1, q: 0.9, low: 360, lg: 0.4, vol: 0.3, end: 0.93 },
  v: { f: 188, up: 0.2, d: 0.066, a: 1.1, b: 1.12, q: 1.5, low: 420, lg: 0.12, vol: 0.27, end: 0.97 },
  lord: { f: 74, up: 0.2, d: 0.12, d2: 0.1, a: 0.86, b: 0.8, q: 0.5, low: 230, lg: 0.8, vol: 0.4, end: 0.88, sub: 0.18, hiss: 1 }, beast: { f: 54, up: 0.3, d: 0.15, d2: 0.12, a: 0.74, b: 0.66, q: 0.4, low: 180, lg: 1, vol: 0.44, end: 0.8, sub: 0.3, hiss: 1 },
  mount: { f: 46, up: 0.2, d: 0.17, a: 0.7, b: 0.6, q: 0.3, low: 160, lg: 1.1, vol: 0.46, end: 0.84, sub: 0.36, hiss: 1 }, belly: { f: 34, up: 0.1, d: 0.24, a: 0.5, b: 0.42, q: 0.2, low: 130, lg: 1.4, vol: 0.5, end: 0.7, sub: 0.4 },
  h0: { f: 96, up: 0.1, d: 0.1, a: 0.9, b: 0.86, q: 0.6, low: 260, lg: 0.6, vol: 0.36, end: 0.95 }, h1: { f: 118, up: 0.2, d: 0.08, a: 0.94, b: 0.96, q: 1.1, low: 280, lg: 0.4, vol: 0.34, end: 0.9 }, h2: { f: 66, up: 0.36, d: 0.12, a: 0.8, b: 0.7, q: 0.6, low: 210, lg: 0.9, vol: 0.44, end: 0.82, sub: 0.2, hiss: 1 }, h3: { f: 150, up: 0.2, d: 0.13, a: 1, b: 1, q: 0.8, low: 330, lg: 0.3, vol: 0.32, end: 1.12 },
  all: { f: 41, up: 0.24, d: 0.18, d2: 0.13, a: 0.66, b: 0.56, q: 0.3, low: 150, lg: 1.2, vol: 0.5, end: 0.84, sub: 0.42, hiss: 1 },
  ormolu: { f: 246, up: 0.34, d: 0.082, a: 1.12, b: 1.04, q: 1, low: 460, lg: 0.5, vol: 0.27, end: 1.1 }, pomfret: { f: 116, up: 0.05, d: 0.08, a: 0.94, b: 1.02, q: 1.3, low: 320, lg: 0.3, vol: 0.27, end: 0.9 },   // Lord Ormolu: high, bright and rising, as if there were trumpets; his man, who has heard it before
  pike: { f: 142, up: 0.1, d: 0.07, a: 0.98, b: 1.1, q: 1.2, low: 340, lg: 0.25, vol: 0.27, end: 0.94 }, bettany: { f: 212, up: 0.16, d: 0.062, a: 1.08, b: 1.14, q: 0.9, low: 420, lg: 0.25, vol: 0.25, end: 0.96 }, lark: { f: 172, up: 0.24, d: 0.09, a: 1.04, b: 1.08, q: 0.7, low: 380, lg: 0.35, vol: 0.27, end: 1.16 },
  odo: { f: 90, up: 0.14, d: 0.1, a: 0.88, b: 0.84, q: 0.6, low: 260, lg: 0.8, vol: 0.34, end: 1.04 }, harke: { f: 106, up: 0.18, d: 0.08, a: 0.92, b: 0.9, q: 0.7, low: 290, lg: 0.6, vol: 0.31, end: 0.9 }, nell: { f: 204, up: 0.2, d: 0.07, a: 1.06, b: 1.06, q: 0.8, low: 400, lg: 0.35, vol: 0.26, end: 0.88 },
  pip: { f: 296, up: 0.16, d: 0.066, a: 1.2, b: 1.2, q: 0.6, low: 520, lg: 0.2, vol: 0.22, end: 1.04 }, tallis: { f: 82, up: 0.1, d: 0.1, a: 0.86, b: 0.82, q: 0.7, low: 240, lg: 0.7, vol: 0.32, end: 0.86 }, ondine: { f: 198, up: 0.08, d: 0.12, a: 1.08, b: 1.02, q: 0.4, low: 420, lg: 0.4, vol: 0.23, end: 0.96 }, pell: { f: 130, up: 0.08, d: 0.1, a: 0.98, b: 0.96, q: 0.9, low: 320, lg: 0.35, vol: 0.27, end: 0.88 },
  corpse: { f: 72, up: 0.2, d: 0.13, a: 0.84, b: 0.74, q: 0.5, low: 220, lg: 0.8, vol: 0.34, end: 0.76, hiss: 1 }, widow: { f: 152, up: 0.2, d: 0.13, a: 0.94, b: 0.9, q: 0.7, low: 320, lg: 0.4, vol: 0.27, end: 0.78, hiss: 1 }, plate: { f: 98, up: 0.1, d: 0.09, a: 0.8, b: 1.3, q: 1.9, low: 260, lg: 0.5, vol: 0.28, end: 0.92 }, choir: { f: 220, up: 0.1, d: 0.17, a: 1, b: 0.96, q: 0.4, low: 460, lg: 0.4, vol: 0.22, end: 1 },
  scribe: { f: 158, up: 0.1, d: 0.06, a: 0.96, b: 1.26, q: 1.6, low: 360, lg: 0.12, vol: 0.25, end: 0.9 }, baby: { f: 330, up: 0.2, d: 0.13, a: 1.14, b: 0.9, q: 0.5, low: 560, lg: 0.5, vol: 0.24, end: 1.12 }, bones: { f: 134, up: 0.24, d: 0.05, a: 0.9, b: 1.36, q: 2, low: 300, lg: 0.1, vol: 0.27, end: 0.84 }, doll: { f: 316, up: 0.05, d: 0.075, a: 1.24, b: 1.24, q: 1, low: 560, lg: 0.1, vol: 0.19, end: 1 }, imp: { f: 262, up: 0.24, d: 0.06, a: 1.1, b: 0.9, q: 1.2, low: 420, lg: 0.3, vol: 0.24, end: 0.86 }, clock: { f: 150, up: 0, d: 0.05, a: 0.9, b: 1.2, q: 1.8, low: 300, lg: 0.2, vol: 0.25, end: 1 },
  gribb: { f: 232, up: 0.06, d: 0.07, a: 1.02, b: 1.24, q: 1.7, low: 460, lg: 0.1, vol: 0.2, end: 1.08 }, stevie: { f: 192, up: 0.16, d: 0.08, a: 1.12, b: 1.1, q: 0.6, low: 420, lg: 0.4, vol: 0.27, end: 0.96 }, lily: { f: 224, up: 0.1, d: 0.1, a: 1.16, b: 1.16, q: 0.5, low: 460, lg: 0.3, vol: 0.22, end: 0.9 }, wren: { f: 168, up: 0.2, d: 0.09, a: 1.06, b: 1.2, q: 1.4, low: 380, lg: 0.15, vol: 0.26, end: 0.86 },
  vow: { f: 80, up: 0.16, d: 0.11, a: 0.84, b: 1, q: 1.3, low: 240, lg: 0.8, vol: 0.37, end: 0.86, sub: 0.12, hiss: 1 }, gate: { f: 58, up: 0.2, d: 0.13, a: 0.76, b: 0.8, q: 0.8, low: 190, lg: 1, vol: 0.42, end: 0.86, sub: 0.24, hiss: 1 }, shell: { f: 126, up: 0.3, d: 0.075, a: 0.7, b: 0.66, q: 0.5, low: 260, lg: 0.8, vol: 0.34, end: 1.08 }, provost: { f: 92, up: 0.12, d: 0.085, a: 0.86, b: 1.06, q: 1.7, low: 250, lg: 0.6, vol: 0.36, end: 0.9, sub: 0.08 },   // the lords who will talk before they fight: Caldris in his helm; the Gatewarden, who has just woken; the Hermit through a door; the Provost through his nose
  duke: { f: 88, up: 0.24, d: 0.12, a: 0.8, b: 0.96, q: 0.9, low: 240, lg: 1.1, vol: 0.38, end: 1.06, sub: 0.14, hiss: 1 }, twin1: { f: 94, up: 0.18, d: 0.09, a: 0.84, b: 0.94, q: 1.3, low: 260, lg: 0.7, vol: 0.36, end: 0.86, sub: 0.08 }, twin2: { f: 106, up: 0.18, d: 0.09, a: 0.88, b: 0.98, q: 1.3, low: 280, lg: 0.6, vol: 0.35, end: 1.02, sub: 0.06 }, mirror: { f: 134, up: 0.08, d: 0.082, a: 1.02, b: 1.05, q: 1.1, low: 360, lg: 0.24, vol: 0.27, end: 1.05 },
  cry1: { f: 152, up: 0.36, d: 0.1, a: 0.98, b: 1, q: 1, low: 360, lg: 0.6, vol: 0.34, end: 1.12, hiss: 1 }, cry2: { f: 118, up: 0.36, d: 0.1, a: 0.92, b: 0.94, q: 0.9, low: 310, lg: 0.7, vol: 0.35, end: 1.1, hiss: 1 }, cry3: { f: 186, up: 0.36, d: 0.1, a: 1.06, b: 1.06, q: 0.9, low: 420, lg: 0.5, vol: 0.32, end: 1.14, hiss: 1 },   // (three men paid to be heard at the back)
  cold: { f: 64, up: 0.2, d: 0.14, d2: 0.1, a: 0.66, b: 0.5, q: 0.12, low: 230, lg: 1.3, vol: 0.42, end: 0.8, sub: 0.26, hiss: 1 },   // Lord Velscour with a cold in his head: nothing gets out by the nose
  garrick: { f: 104, up: 0.1, d: 0.085, a: 0.92, b: 0.9, q: 0.7, low: 300, lg: 0.6, vol: 0.31, end: 0.9 }, homunculus: { f: 112, up: 0.2, d: 0.09, a: 0.9, b: 0.86, q: 0.8, low: 300, lg: 0.7, vol: 0.36, end: 0.95 }, zafir: { f: 146, up: 0.1, d: 0.085, a: 1, b: 1.05, q: 0.7, low: 360, lg: 0.3, vol: 0.26, end: 1.02 }, jamie: { f: 138, up: 0.1, d: 0.075, a: 1.02, b: 1.06, q: 0.8, low: 360, lg: 0.35, vol: 0.28, end: 0.96 },
  fortunato: { f: 156, up: 0.24, d: 0.07, a: 1.04, b: 1.1, q: 1.1, low: 380, lg: 0.25, vol: 0.28, end: 1.06 }, jory: { f: 124, up: 0.12, d: 0.085, a: 0.96, b: 0.94, q: 0.9, low: 330, lg: 0.45, vol: 0.29, end: 0.92 }, bram: { f: 98, up: 0.1, d: 0.1, a: 0.9, b: 0.86, q: 0.6, low: 280, lg: 0.6, vol: 0.32, end: 0.9 }, malakor: { f: 88, up: 0.06, d: 0.12, a: 0.86, b: 0.8, q: 0.6, low: 240, lg: 0.6, vol: 0.32, end: 0.86 }, dusty: { f: 268, up: 0.2, d: 0.06, a: 1.24, b: 1.24, q: 0.7, low: 520, lg: 0.2, vol: 0.24, end: 1.04 }, silas: { f: 116, up: 0.08, d: 0.11, a: 0.95, b: 0.9, q: 0.6, low: 310, lg: 0.5, vol: 0.28, end: 0.88 } };
export function speak(who, ch, loud = 0, small = false) {
  if (!ac) return; const t = ac.currentTime, X = VOX[who] || VOX.S, code = ch.charCodeAt(0);
  const f0 = X.f * (1 + (((code * 7) % 11) - 5) * 0.02) * (1 + loud * X.up), dur = loud === 2 && X.d2 ? X.d2 : X.d;
  const F = FORM[ch] || [[420, 1300], [350, 1100], [500, 1500]][code % 3], o = ac.createOscillator(), g = ac.createGain(), mix = ac.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(f0 * 1.05, t); o.frequency.exponentialRampToValueAtTime(f0 * X.end, t + dur);
  for (const [f, q, k] of [[F[0] * X.a, 5, 1.6], [F[1] * X.b, 8, X.q]]) { const b = ac.createBiquadFilter(), bg = ac.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; bg.gain.value = k; o.connect(b); b.connect(bg); bg.connect(mix); }
  const lp = ac.createBiquadFilter(), lg = ac.createGain(); lp.type = 'lowpass'; lp.frequency.value = X.low; lg.gain.value = X.lg; o.connect(lp); lp.connect(lg); lg.connect(mix);
  env(g, t, 0.012, dur, X.vol * (small ? 0.45 : 1) * (1 + loud * 0.3)); mix.connect(g); g.connect(sfxGain); o.start(t); o.stop(t + dur + 0.06);
  if (X.sub) { const s = ac.createOscillator(), sg = ac.createGain(); s.type = 'sine'; s.frequency.setValueAtTime(f0 / 2, t); env(sg, t, 0.02, dur * 1.3, X.sub * (small ? 0.5 : 1)); s.connect(sg); sg.connect(sfxGain); s.start(t); s.stop(t + dur * 1.3 + 0.06); }
  if (X.hiss && loud === 2) noise(0.06, 0.09, 900, 2600, 2);
}
export const voice = { tone, noise };   // core: the two voices, for sounds made elsewhere (the spells)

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
  approach: ['stones_of_the_cursed_gate', 0.66, 0.75], hall: ['vesperwrithe_throne', 0.65, 0.8], inverted: ['the_throne_in_the_water', 0.65, 1.2], library: ['the_librarians_lament', 0.65, 0.8],
  cloister: ['beneath_the_weeping_statues', 0.65, 0.85], chapel: ['beneath_the_stained_glass', 0.65, 0.9], crypt: ['beneath_the_stone_vaults', 0.65, 0.9],
  ossuary: ['beneath_the_bone_arches', 0.65, 0.8], oubliette: ['beneath_the_cathedral_floor', 0.65, 1.0], lab: ['the_alchemists_glass_study', 0.65, 0.8],
  mirrors: ['reflections_in_cursed_silver', 0.65, 0.85], wharf: ['beneath_the_sunken_wharf', 0.65, 0.9], aqueduct: ['liturgy_of_the_flood', 0.65, 0.85],
  conservatory: ['lament_of_the_conservatory', 0.65, 0.8], menagerie: ['gilded_claws', 0.65, 0.8], foundry: ['beneath_the_iron_arch', 0.65, 0.7],
  armoury: ['vigil_of_the_gilded_steel', 0.66, 0.75], clockwork: ['the_iron_pendulum', 0.65, 0.7], ramparts: ['above_the_storm_lashed_stone', 0.66, 0.8],
  observatory: ['crown_of_perpetual_winter', 0.68, 0.8], keep: ['throne_room_threshold', 0.68, 0.8], spire: ['the_crimson_spire', 0.68, 0.8],
  boss: ['cathedral_of_steel', 0.70, 0.4], boss_mid: ['crowned_in_iron', 0.70, 0.4],
  boss_fast: ['requiem_for_the_stone_king', 0.70, 0.35], boss_deathcore: ['throne_of_the_cursed_spire', 0.70, 0.25], boss_final: ['crown_of_fallen_kings', 0.72, 0.35],
  gameover: ['silence_in_the_nave', 0.65, 0.3, false], credits: ['the_weight_of_gold_and_bone', 0.65, 1.2],
  // a lord falls: eighteen seconds that cut in over the fight at once (decoded and held ready from the moment he walks in
  // on a boss: musicPreload), then the area's own theme is crossfaded back in under its last chord (src/main.js score)
  victory: ['crowned_in_stone', 0.72, 0.02, false],
};
// the scenarios' ten songs (src/scenario.js): any of them for any scenario, dealt like a pack of cards. None is heard again till
// all ten have been; then they are shuffled anew (never the last one heard first). What is left of the pack is kept in the
// browser, so that it goes on where it was after a reload, whichever journey is played.
const SCEN_SONGS = [
  'the_last_prayer_in_stone', 'the_bells_last_toll', 'blade_in_the_cathedral',
  'final_toll_for_the_warden', 'held_by_cold_iron', 'cathedral_of_the_falling_hour',
  'the_altars_last_vigil', 'requiem_for_the_sunken_hall', 'the_warded_archive',
  'escape_from_the_obsidian_spire',
];
for (const s of SCEN_SONGS) TRACKS[s] = [s, 0.68, 0.35];
const PACK_KEY = 'vesperwrithe-scensongs';
let pack = null, dealt = null;   // the songs still to come, the next one first, and the last one dealt
function openPack() {
  if (!pack) {
    pack = [];
    try { const k = JSON.parse(localStorage.getItem(PACK_KEY)); if (k && Array.isArray(k.pack)) { pack = [...new Set(k.pack)].filter((s) => SCEN_SONGS.includes(s)); dealt = k.dealt; } } catch (e) { /* none kept, or unreadable: a new pack */ }
  }
  if (!pack.length) {
    pack = [...SCEN_SONGS]; for (let i = pack.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pack[i], pack[j]] = [pack[j], pack[i]]; }
    if (pack[0] === dealt) pack.push(pack.shift());
  }
  return pack;
}
export const scenSongNext = () => openPack()[0];   // the one that would be dealt now (to fetch it before the doors shut)
export function dealScenSong() { dealt = openPack().shift(); try { localStorage.setItem(PACK_KEY, JSON.stringify({ pack, dealt })); } catch (e) { /* private mode, or storage is full: kept till the page is closed */ } return dealt; }
// an area's own theme (rooms carry r.area; a few hand-made rooms are named by id)
const AREA_TRACK = {
  bellmourn: 'town', woods: 'woods', road: 'road', phobos_gate: 'phobos', barbican: 'phobos', chainmarket: 'chainmarket', cinder: 'cinder',
  rookeries: 'rookeries', barracks: 'barracks', boneyards: 'boneyards', tanners: 'tanners', magesrise: 'magesrise', dukesrow: 'phobos_upper', gardens: 'conservatory', sunken: 'aqueduct', mines: 'undercroft', carnival: 'mirrors', inverted: 'inverted',
  approach: 'approach', wharf: 'wharf', hall: 'hall', library: 'library', stacks: 'library', cloister: 'cloister', chapel: 'chapel', undercroft: 'crypt',
  ossuary: 'ossuary', oubliette: 'oubliette', lab: 'lab', mirrors: 'mirrors', aqueduct: 'aqueduct', conservatory: 'conservatory', menagerie: 'menagerie',
  foundry: 'foundry', armoury: 'armoury', clock: 'clockwork', ramparts: 'ramparts', observatory: 'observatory', keep: 'keep', spire: 'spire',
};
export const roomTrack = (r) => !r ? null : r.kind === 'save' ? 'save' : AREA_TRACK[r.id] || AREA_TRACK[r.area] || r.music;
// which of the five boss themes a lord fights to, by his own id (the Procession's eight stand in other areas' rooms) or, before he is there, his room's area: chosen for what he is
// (the slow and monstrous, the quick duels, the high and driving, and, for whoever is not named, the heavy gothic one), and so that two lords met one after the other do not share one
const BOSS_SETS = [
  ['boss_deathcore', ['undercroft', 'aqueduct', 'menagerie', 'foundry', 'oubliette', 'barbican', 'wharf', 'procession_18', 'procession_20', 'procession_39']],
  ['boss_fast', ['stacks', 'conservatory', 'mirrors', 'ramparts', 'keep', 'rookeries', 'tanners', 'approach', 'procession_17', 'procession_40']],
  ['boss_mid', ['road', 'cloister', 'lab', 'armoury', 'clock', 'cinder', 'barracks', 'magesrise', 'procession_19', 'procession_37']],
];
export const bossTrack = (r, lord) => { const k = lord || r?.area; if (k === 'spire') return 'boss_final'; for (const [t, as] of BOSS_SETS) if (as.includes(k)) return t; return 'boss'; };

const CAN_OGG = (() => { try { const a = document.createElement('audio'); return !!a.canPlayType && a.canPlayType('audio/ogg; codecs="vorbis"') !== ''; } catch { return false; } })();
const bytes = new Map(), decoded = new Map();   // the files as fetched (small) and decoded (large: only the last one or two are kept)
const pinned = new Set();                        // decoded tracks held ready whatever else is played (the victory cue in a boss's room)
const FILES = LEAN ? 3 : 6, LOOSE = LEAN ? 1 : 2;   // files kept as fetched (3 MB each: the browser's own cache has the rest), and tracks kept decoded (30 to 70 MB each)
let cur = null, req = 0, ended = false;          // cur: { name, src, g, t0, dur } playing now
function fetchBytes(name) {
  if (bytes.has(name)) return bytes.get(name);
  const stem = DIR + TRACKS[name][0], get = (ext) => fetch(stem + ext).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))));
  const p = (CAN_OGG ? get('.ogg').then((b) => ['.ogg', b], () => get('.mp3').then((b) => ['.mp3', b])) : get('.mp3').then((b) => ['.mp3', b]));
  p.catch(() => bytes.delete(name)); bytes.set(name, p); for (const k of bytes.keys()) { if (bytes.size <= FILES) break; if (!pinned.has(k)) bytes.delete(k); } return p;
}
// (with the short measures a cue is unpacked at 32 kHz: a third less to hold, and nothing the ear misses in a room with a fight in it)
let lean = null; const decoder = () => (LEAN && window.OfflineAudioContext ? lean || (lean = new OfflineAudioContext(2, 1, 32000)) : ac);
const decode = (buf) => new Promise((ok, no) => { try { const q = decoder().decodeAudioData(buf.slice(0), ok, no); if (q && q.then) q.then(ok, no); } catch (e) { no(e); } });
async function load(name) {
  if (decoded.has(name)) { const b = decoded.get(name); decoded.delete(name); decoded.set(name, b); return b; }
  const [ext, buf] = await fetchBytes(name); let ab;
  try { ab = await decode(buf); } catch (e) { if (ext !== '.ogg') throw e; ab = await decode(await fetch(DIR + TRACKS[name][0] + '.mp3').then((r) => r.arrayBuffer())); }
  decoded.set(name, ab);
  const loose = [...decoded.keys()].filter((k) => !pinned.has(k)); while (loose.length > LOOSE) decoded.delete(loose.shift());   // the pinned are never let go
  return ab;
}
// With the short measures (LEAN: every Chromium) a looping track is never unpacked whole (30 to 70 MB each, and twice over while it is done): a deck, an <audio> that plays into the
// same gains, unpacks the file a moment at a time. Every track that loops ends in silence, so its join is not heard; a cue that does not
// loop (the victory, the death) is short, must start on the instant, and is unpacked as anywhere. Two or three decks do for the whole sitting.
const decks = []; let STREAM = LEAN && typeof Audio === 'function';
function rest(d) { d.name = null; d.el.onerror = null; d.el.pause(); try { d.node.disconnect(); } catch { } d.el.removeAttribute('src'); d.el.load(); URL.revokeObjectURL(d.url); d.url = null; }
async function stream(name) {
  const [ext, buf] = await fetchBytes(name); let d = decks.find((q) => !q.name);
  if (!d) { const el = new Audio(); el.loop = true; d = { el, node: ac.createMediaElementSource(el), name: null, url: null }; decks.push(d); }
  d.name = name; d.url = d.el.src = URL.createObjectURL(new Blob([buf], { type: ext === '.ogg' ? 'audio/ogg' : 'audio/mpeg' }));
  try { await d.el.play(); } catch (e) { rest(d); throw e; }
  return d;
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
  const up = (node, src, dur) => {   // it sounds: brought up as its track asks
    const g = ac.createGain(), now = ac.currentTime; g.gain.setValueAtTime(0.0001, now); if (xf) g.gain.linearRampToValueAtTime(T[1] * 2, now + xf); else g.gain.exponentialRampToValueAtTime(T[1] * 2, now + T[2]);
    node.connect(g); g.connect(musicGain); return (cur = { name, src, g, t0: now, dur });
  };
  const synth = () => { if (id !== req || !ac) return; if (SONGS[name]) { nextT = ac.currentTime + 0.3; timer = setInterval(schedule, 60); } };   // offline: the synth, or quiet
  const whole = () => load(name).then((buf) => {
    if (id !== req || !ac) return;
    const src = ac.createBufferSource(); src.buffer = buf; src.loop = T[3] !== false;
    const c = up(src, src, buf.duration); src.onended = () => { if (cur === c) { cur = null; ended = true; } }; src.start(c.t0);
  }, synth);
  if (!STREAM || T[3] === false) { whole(); return; }
  stream(name).then((d) => {
    if (id !== req || !ac) { rest(d); return; }
    const c = up(d.node, { loop: true, el: d.el, stop: (at) => setTimeout(() => { rest(d); c.g.disconnect(); }, Math.max(0, at - ac.currentTime) * 1000) }, d.el.duration);
    d.el.onerror = () => { if (cur === c) { STREAM = false; start(name); } };   // (what cannot be played so is unpacked whole, as anywhere)
  }, (e) => { if (e && e.name === 'NotSupportedError') STREAM = false; if (id === req && ac) whole(); });   // (not this browser's; or no button pressed yet, or the file did not come: this once)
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
document.addEventListener('visibilitychange', () => { if (!ac) return; const el = cur && cur.src.el; if (document.hidden) { ac.suspend(); if (el) el.pause(); } else { ac.resume(); if (el) el.play().catch(() => {}); } });
