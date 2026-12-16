// Sound, all of it synthesised: sword air, wet hits, candle glass, coins, and two original pieces of music
// played by a small sequencer (plucked "harpsichord", a soft organ pad, a bass, a bell).
let ac = null, master = null, musicGain = null, sfxGain = null, noiseBuf = null, timer = null, song = null, step = 0, nextT = 0;
export const opts = { music: 0.5, sfx: 0.8 };
export function unlock() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = new AC();
  master = ac.createGain(); master.gain.value = 0.9; const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
  musicGain = ac.createGain(); musicGain.gain.value = opts.music * 0.5; musicGain.connect(master); sfxGain = ac.createGain(); sfxGain.gain.value = opts.sfx; sfxGain.connect(master);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
const env = (g, t, a, d, peak) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
function tone(type, f0, f1, dur, vol, o = {}) { if (!ac) return; const t = ac.currentTime + (o.at || 0), osc = ac.createOscillator(), g = ac.createGain(); osc.type = type; osc.frequency.setValueAtTime(f0, t); if (f1) osc.frequency.exponentialRampToValueAtTime(f1, t + dur); env(g, t, o.a || 0.005, dur, vol); osc.connect(g); g.connect(o.out || sfxGain); osc.start(t); osc.stop(t + dur + 0.05); }
function noise(dur, vol, f0, f1, q = 1, type = 'bandpass', at = 0) { if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; s.loop = true; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t); if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur); env(g, t, 0.004, dur, vol); s.connect(fl); fl.connect(g); g.connect(sfxGain); s.start(t, Math.random()); s.stop(t + dur + 0.05); }
const SFX = {
  swing: () => noise(0.16, 0.34, 900, 4200, 1.4), swingHeavy: () => { noise(0.3, 0.42, 300, 2600, 1.1); tone('sine', 120, 60, 0.2, 0.2); }, stab: () => noise(0.09, 0.3, 2400, 6000, 2),
  hit: () => { noise(0.1, 0.5, 700, 180, 0.8, 'lowpass'); tone('square', 180, 60, 0.09, 0.22); }, squelch: () => { noise(0.22, 0.55, 500, 90, 3, 'lowpass'); noise(0.12, 0.25, 1800, 400, 6, 'bandpass', 0.03); tone('sine', 90, 40, 0.2, 0.3); },
  gore: () => { noise(0.4, 0.6, 600, 60, 2, 'lowpass'); for (let i = 0; i < 4; i++) noise(0.07, 0.22, 900 + Math.random() * 900, 200, 5, 'bandpass', 0.05 + i * 0.06); tone('sine', 70, 30, 0.35, 0.4); },
  thud: () => { tone('sine', 110, 45, 0.12, 0.3); noise(0.06, 0.2, 300, 100, 0.7, 'lowpass'); }, jump: () => noise(0.08, 0.1, 600, 1400, 1), land: () => { tone('sine', 90, 50, 0.08, 0.25); noise(0.07, 0.16, 500, 150, 0.7, 'lowpass'); },
  step: () => noise(0.035, 0.07, 420, 160, 0.7, 'lowpass'), dash: () => noise(0.2, 0.26, 2600, 500, 0.9), hurt: () => { tone('sawtooth', 220, 70, 0.25, 0.3); noise(0.12, 0.3, 400, 120, 1, 'lowpass'); },
  candle: () => { noise(0.08, 0.3, 3000, 1200, 3); tone('triangle', 1400, 500, 0.1, 0.12); }, coin: () => { tone('square', 1320, 0, 0.05, 0.12); tone('square', 1760, 0, 0.14, 0.12, { at: 0.05 }); },
  vial: () => { [520, 660, 880].forEach((f, i) => tone('triangle', f, 0, 0.16, 0.18, { at: i * 0.06 })); }, chest: () => { tone('square', 140, 90, 0.12, 0.2); noise(0.2, 0.2, 500, 2500, 1, 'bandpass', 0.1); },
  cast: () => { tone('sine', 520, 1040, 0.16, 0.16); tone('triangle', 780, 390, 0.22, 0.1, { at: 0.04 }); }, shot: () => { noise(0.12, 0.34, 300, 5000, 1, 'bandpass', 0); tone('square', 110, 50, 0.1, 0.2); },
  get: () => { [392, 494, 587, 784, 988].forEach((f, i) => tone('triangle', f, 0, 0.28, 0.2, { at: i * 0.075 })); }, level: () => { [262, 330, 392, 523, 659, 784, 1047].forEach((f, i) => { tone('square', f, 0, 0.3, 0.1, { at: i * 0.07 }); tone('triangle', f / 2, 0, 0.4, 0.16, { at: i * 0.07 }); }); },
  rise: () => { noise(0.5, 0.3, 120, 500, 1.5, 'lowpass'); tone('sawtooth', 70, 110, 0.5, 0.1); }, groan: () => { const f = 90 + Math.random() * 40; tone('sawtooth', f, f * 0.7, 0.5, 0.09); tone('sawtooth', f * 1.5, f, 0.5, 0.05); },
  tick: () => tone('square', 880, 0, 0.03, 0.08), glint: () => { tone('triangle', 2350, 2100, 0.07, 0.05); tone('sine', 3520, 3300, 0.05, 0.025, { at: 0.02 }); },
  tell: () => { tone('sine', 82, 74, 0.5, 0.32); tone('triangle', 164, 148, 0.4, 0.09); noise(0.18, 0.12, 260, 90, 1, 'lowpass'); }, ok: () => { tone('square', 660, 0, 0.05, 0.1); tone('square', 990, 0, 0.08, 0.1, { at: 0.05 }); }, deny: () => tone('square', 140, 100, 0.15, 0.14),
  door: () => { noise(0.5, 0.3, 200, 80, 1, 'lowpass'); tone('sine', 60, 40, 0.5, 0.3); },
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
};
export const sfx = (name) => { if (ac && SFX[name]) SFX[name](); };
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
export function music(name) { if (song === name) return; song = name; step = 0; if (!ac) return; nextT = ac.currentTime + 0.3; if (!timer) timer = setInterval(schedule, 60); }
export const musicResume = () => { if (ac && song && !timer) { nextT = ac.currentTime + 0.1; timer = setInterval(schedule, 60); } else if (ac && song) nextT = Math.max(nextT, ac.currentTime + 0.1); };
document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else ac.resume(); });
