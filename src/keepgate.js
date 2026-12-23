// The gate of Castle Velscour, at the end of the Vesper Road: its portcullis, and the scene played before it the first time he
// comes over the drawbridge.
//
// THE GRATE is a live thing (pictures: the pack `keepgate`, tools/art/packs/keepgate.mjs): it stands across the passage until it
// has been talked open, and after that hangs where it always hung. `save.keep` says it is up. A journey already past it (he comes
// to it from inside, or the Grand Entrance is on his map) finds it up and no scene.
//
// THE SCENE: the gate LISTENS. It opens to one common word in one voice, and the voice is Velscour's. His sending comes up through
// the wrong lens first (life-size: he will deny it), then through the right one (src/gatescene.js drew it at Phobos and draws it
// here). Straker fishes for the word; and it is not Straker who gets it out of him. GRIBB, who works the lens, is never seen.
// Every word is in script() below. The V AND T RULE holds: nothing of Tessariel's is said on this ground.
import { G, storeSave, clamp } from './state.js';
import { ROOMS, TILE } from './rooms.js';
import { ART, need, draw, veil, canvasOf } from './assets.js';
import { sfx, voice, duck } from './audio.js';
import { debris } from './fx.js';
import { film, STRAKER, VELSCOUR } from './cine.js';
import { drawSending, drawRays } from './gatescene.js';

const ROOM = 'road', GX = 2328, F = 18 * TILE, HEAD = 13 * TILE, RISE = 76, BLOCK = [144, 13, 144, 17], CHAIN = 2362;   // the grate's middle, its floor, the foot of the gateway's head, how far it goes up, the tiles it fills
const STAND = 2040, MAN = [2216, F];                                                                     // where he stands to be talked at, and where the wrong lens puts the man himself
const SEND = { x: 2094, y: 12, w: 184, h: 270, mouth: [46, 198] }, SLIT = [2276, 190];                   // the great head (its corner), and the lit loop it is thrown from
const K = { live: false, y: 0, v: 0, to: 0, eye: 'shut', jolt: 0, shake: 0 };
let Q = null;                                                                                            // the sending, while the scene plays

const setGrate = (up) => { const r = ROOMS[ROOM]; if (!r) return; if (up) r.air(...BLOCK); else r.solid(...BLOCK); };
const past = (s, p) => (p && p.x > GX) || !!(s.seen && ['6,0', '7,0', '6,1', '7,1', '8,1'].some((k) => s.seen[k]));
// called as any room is entered (src/main.js goRoom)
export function keepEnter() {
  Q = null; if (!G.room || G.room.id !== ROOM) { if (K.live) { K.live = false; setGrate(true); } return; }
  const s = G.save; if (!s.keep && past(s, G.player)) s.keep = 1;
  K.live = true; K.y = K.to = s.keep ? RISE : 0; K.v = K.jolt = 0; K.eye = 'shut'; setGrate(!!s.keep); need('keepgate');
}
// one tick of the grate: up by the ratchet, a tooth at a time; down by its own weight
function tickGrate() {
  if (K.shake > 0) K.shake--;
  if (K.to > K.y) { const was = K.y; K.y = Math.min(K.to, K.y + (K.jolt ? 1.6 : 0.62)); if (Math.floor(K.y / 7) !== Math.floor(was / 7)) { sfx('clank'); voice.noise(0.07, 0.2, 1500, 500, 3, 'bandpass'); G.shake = Math.max(G.shake, 1.6); debris(GX - 16 + Math.random() * 34, HEAD + 2, 1, ['#4c4f76', '#353558']); } if (K.y >= RISE && was < RISE) { sfx('slam'); sfx('leverHome'); G.shake = 6; debris(GX - 14, HEAD + 2, 6, ['#4c4f76', '#353558', '#6a7095']); debris(GX + 14, HEAD + 2, 6, ['#4c4f76', '#353558', '#6a7095']); } }
  else if (K.to < K.y) { K.v += 0.34; K.y = Math.max(K.to, K.y - K.v); if (K.y === K.to) { K.v = 0; sfx('clang'); sfx('slam'); G.shake = Math.max(G.shake, 9); K.shake = 14; debris(GX - 18, F - 2, 6, ['#4c4f76', '#353558']); debris(GX + 18, F - 2, 6, ['#4c4f76', '#353558']); } }
}

// ---------------------------------------------------------------- drawn: the grate behind him, its near jamb before him
const shut = (w, x, y, h) => { w.save(); w.beginPath(); w.rect(x, y, 90, h); w.clip(); };
export function drawKeepGate(w, cx, cy) {
  if (!K.live || !need('keepgate')) return; const x = GX - cx, y = F - cy, up = Math.round(K.y), j = K.shake > 0 && K.shake & 2 ? 1 : 0, c = CHAIN - cx, y1 = 204 + (up >> 1) - cy;
  draw(w, 'keepgate', 'sockets', x, y);
  shut(w, x - 45, HEAD - 5 - cy, 200); draw(w, 'keepgate', 'grate', x + j, y - up); w.restore();
  shut(w, c - 20, 192 - cy, 120); for (let q = y1 - 7; q > 184 - cy; q -= 8) draw(w, 'keepgate', 'chain_0', c, q); w.restore();
  draw(w, 'keepgate', 'weight', c, y1); draw(w, 'keepgate', 'slot', x, HEAD - cy); draw(w, 'keepgate', 'eye_' + K.eye, x, 186 - cy);
}
export function drawKeepFront(w, cx, cy) { if (K.live && need('keepgate')) draw(w, 'keepgate', 'grate_near', 2352 - cx, F - cy); }

// ---------------------------------------------------------------- the scene
// called every tick of ordinary play (src/main.js): it begins when he has come onto the drawbridge and nothing is at his heels
export function keepWatch() {
  if (!K.live) return; tickGrate(); const p = G.player, s = G.save; if (s.keep || G.cine || !p || p.dead) return;
  if (p.x > GX) { s.keep = 1; K.y = K.to = RISE; setGrate(true); return; }
  if (!need('keepgate') || p.x < STAND - 14 || !p.onGround || p.state === 'hurt' || p.state === 'flinch') return;
  if (G.enemies.some((e) => !e.dead && !e.asleep && Math.abs(e.x - p.x) < 260 && Math.abs(e.y - p.y) < 120 && p.x < GX - 60)) return;   // (what is after him comes first)
  need('gatescene'); need('velscour_man'); play();
}
const crackle = (n = 1) => { for (let i = 0; i < n; i++) voice.noise(0.05, 0.12, 1800 + Math.random() * 3000, 600, 5, 'bandpass', i * 0.05); };
const ring = (loud) => { if (Q && Q.head > 0) { Q.lunge = 8 + 5 * loud; Q.rings.push({ r: 14, v: 3.2 + loud, max: 120 + loud * 60 }); } };
function play() {
  Q = { head: 0, rays: 0, tear: 0, shut: 0, jaw: 0, jawT: 0, mood: 'calm', rings: [], nod: 0, lunge: 0, flare: 0, man: null, reserve: G.enemies.slice() }; G.enemies = []; G.foeShots = [];
  film(script(), { duck: 0.16, tick, world, end: done, camera: (C) => {
    const bw = (C.bars * 16) / G.view.k, band = G.wh - 2 * bw, big = Q && Q.head > 0.4 && C.last === 'V' && band < SEND.h + 10 && K.eye !== 'wide' && K.to === K.y; return [(STAND + 2400) / 2, big ? SEND.y + 76 + band : F + 46, 0.05]; },   // (a small view goes up to his face, and comes down again when the gate moves)
    cast: { S: { ...STRAKER, lean: 0.74 },
      V: { ...VELSCOUR, voice: 'V', pace: 0.46, side: 'left', max: 208, at: () => [SEND.x + SEND.mouth[0] - 4, SEND.y + SEND.mouth[1] - 26], jaw: (k) => { Q.jawT = Math.max(Q.jawT, k); if (k > 5) Q.nod += 0.6; }, shout: (l) => { ring(l || 1); G.shake = Math.max(G.shake, 2 + l); } },
      M: { ...VELSCOUR, voice: 'v', pace: 0.6, lean: 0.4, at: () => [MAN[0], MAN[1] - 71], head: () => (Q && Q.man ? [MAN[0] - 13, MAN[1] - 67, 26, 28] : null) },
      G: { name: 'GRIBB', voice: 'gribb', col: '#c8c0a6', rule: '#5a5f82', dim: '#8f98b5', small: '#a9a08c', pace: 0.52, lean: 0.5, at: () => [SLIT[0], SLIT[1] - 34] } } });
}
const done = () => { G.enemies.push(...Q.reserve.filter((e) => !G.enemies.includes(e))); Q = null; const s = G.save, p = G.player; s.keep = 1; K.to = RISE; K.jolt = 0; if (K.eye !== 'glad') K.eye = 'glad'; setGrate(true); p.safe = [p.x, p.y]; storeSave(); };
// the man himself, by the wrong lens
const man = (c, flip) => { const m = Q.man; if (!m) return; if (m.c !== c) { m.c = c; m.t = 0; } if (flip !== undefined) m.flip = flip; };
const EAR = ['ear', 'ear_up'];
function tick(C) {
  tickGrate(); if (!Q) return; const S = C.say;
  Q.jaw += (Q.jawT - Q.jaw) * 0.45; Q.jawT = Math.max(0, Q.jawT - 0.7); Q.nod *= 0.9; Q.lunge *= 0.88; Q.flare = Math.max(0, Q.flare - 0.04); for (const r of Q.rings) r.r += r.v; Q.rings = Q.rings.filter((r) => r.r < r.max);
  if (Q.man) Q.man.t++;
  if (S && S.o.tear) { Q.tear = clamp(S.n / S.full.length, 0, 1); if (C.T % 5 === 0) crackle(); }
  if (K.listen) K.eye = S && S.n < S.full.length ? EAR[(C.T >> 4) & 1] : 'ear';   // it is all ears while anybody talks
}
function script() {
  const V = (text, mood = 'calm', o = {}) => ['say', 'V', text, { ...o, on: (C) => { Q.mood = mood; if (o.loud) ring(o.loud); if (o.on2) o.on2(C); } }], M = (text, as, o = {}) => ['say', 'M', text, { ...o, on: () => man(as || 'talk', o.flip), off: () => man(o.then || 'idle') }];
  const S = (text, o) => ['say', 'S', text, o], g = (text, o) => ['say', 'G', text, o], wait = (n) => ['wait', n], run = (fn) => ['do', fn];
  const light = (n) => ['till', (C, t) => { Q.rays = Math.min(1, t / 14); Q.flare = 1; return t >= n; }], dark = ['till', (C, t) => { Q.shut = Math.min(1, t / 14); if (t === 1) { sfx('glint'); voice.tone('sawtooth', 620, 40, 0.34, 0.2); voice.noise(0.3, 0.32, 5200, 300, 2, 'bandpass'); G.shake = Math.max(G.shake, 5); } if (t > 14) { Q.head = 0; Q.man = null; Q.rays = Math.max(0, Q.rays - 0.12); } return t >= 30; }];
  return [
    ['walk', STAND], run(() => { G.player.face = 1; }), wait(30),
    S('SHUT. HE IS CONSISTENT, AT LEAST.'), wait(14),
    // the wrong lens
    run(() => { sfx('tell'); voice.tone('sine', 220, 440, 0.5, 0.12); crackle(4); }), light(16), run(() => { Q.man = { c: 'grand', t: 0, flip: false, in: 0 }; }), ['till', (C, t) => { Q.man.in = Math.min(1, t / 26); if (t % 7 === 0) crackle(); return t >= 34; }],
    M('LORD STRAKER! YOU STAND BEFORE THE GATE OF CASTLE VELSC—', 'grand', { then: 'grand', cut: true, loud: 1 }), S('BEHIND YOU.'), run(() => man('idle')), wait(26), run(() => man('idle', true)), wait(20),
    M('…I WAS ADDRESSING THE GATE.', 'talk'), S('YOU ARE SMALLER TODAY.'),
    M('WHAT? NO. NO! THIS IS NOT MY SIZE! THIS IS THE LENS!', 'stamp', { loud: 1 }), S('IT SUITS YOU.'),
    M('GRIBB! THE OTHER LENS!', 'stamp', { loud: 2 }), g('WHICH OTHER LENS, MY LORD?'), M('THE BIG ONE!', 'huff', { loud: 1, then: 'huff' }), g('THEY ARE BOTH LABELLED THE BIG ONE, MY LORD. YOU HAD ME LABEL THEM.'), M('THE BIGGER ONE!', 'stamp', { loud: 2 }), dark,
    wait(10), run(() => { sfx('clang'); }), wait(16), run(() => { sfx('thud'); voice.noise(0.3, 0.2, 3000, 800, 3, 'bandpass'); }), wait(12), run(() => sfx('candle')), wait(10), g('SORRY, MY LORD.', { small: true }), wait(16),
    // the right one
    run(() => { Q.shut = 0; Q.tear = 0; Q.mood = 'hard'; sfx('tell'); voice.tone('sine', 55, 220, 1.5, 0.16, { a: 0.5 }); voice.tone('sawtooth', 110, 331, 1.5, 0.03, { a: 0.6 }); voice.noise(1.4, 0.07, 500, 4200, 5, 'bandpass'); }), light(20), ['till', (C, t) => { Q.head = Math.min(1, t / 70); C.last = 'V'; if (t % 9 === 0) crackle(); return t >= 84; }],
    V('LORD STRAKER! YOU STAND BEFORE THE GATE OF CASTLE VELSCOUR!', 'hard', { loud: 1 }), S('I PREFERRED THE OTHER ONE.'), V('THERE WAS NO OTHER ONE!', 'rage', { loud: 2 }), wait(16),
    V('YOU BROKE MY BRIDGE.', 'hard'), S('YOU DROPPED YOUR BRIDGE. I ONLY WALKED ACROSS IT.'), V('…WE WILL NOT SPEAK OF THE BRIDGE.', 'shut', { small: true }), wait(20),
    run(() => { K.eye = 'ear'; K.listen = true; sfx('glint'); voice.tone('sine', 660, 990, 0.2, 0.06); }),
    V('THIS IS NO BRIDGE. THIS GATE LISTENS. IT OPENS TO ONE WORD, IN ONE VOICE, AND THE VOICE IS MINE. AND I WILL NEVER SAY IT.', 'calm'),
    S('IS IT A LONG WORD?'), V('IT IS A VERY COMMON WORD. THAT IS THE GENIUS OF IT.', 'calm'),
    S('ABYSS.'), V('NO.', 'calm', { hold: 26 }), S('DOOM.', { hold: 26 }), V('NO.', 'calm', { hold: 26 }), S('MOTHER.', { hold: 26 }), V('IT IS NOT MOTHER!', 'rage', { loud: 2 }), S('YOU WERE QUICK WITH THAT ONE.'), wait(26),
    S('WHAT IS THE OPPOSITE OF SHUT?'), V('OP—', 'calm', { cut: true, pace: 0.6 }),
    run(() => { K.listen = false; K.eye = 'wide'; K.jolt = 1; K.to = 12; duck(0.02, 0.05); }), wait(26), V('…NO.', 'shut', { small: true, hold: 22 }), run(() => { K.jolt = 0; K.to = 0; K.v = 0.6; }), ['till', () => K.y <= 0, 80], run(() => { K.eye = 'ear'; K.listen = true; duck(0.16, 0.5); }), wait(26),
    S('THE GATE TWITCHED.'), V('GATES DO NOT TWITCH.', 'hard'), S('YOUR BRIDGES DO.'),
    V('I SEE YOUR GAME, STRAKER! I HAVE OUTWITTED DEATH! I WILL NOT BE OUTWITTED BY A MAN IN A SCARF!', 'rage', { loud: 1 }), S('NO. I DO NOT SUPPOSE YOU WILL.'), wait(44),
    S('OPEN.'), run(() => { K.listen = false; K.eye = 'ear'; }), wait(30), run(() => { K.eye = 'shut'; }), wait(24),
    V('HA! IT WILL NOT TAKE IT FROM YOU! ONLY FROM ME! AND I COULD STAND HERE UNTIL THE STARS GO OUT, AND NEVER SAY IT!', 'rage', { loud: 1 }), S('SO COULD I.'), wait(110),
    V('…IT MUST BE COLD, OUT THERE.', 'calm'), S('I HAVE A SCARF.'), wait(90),
    // and it is not Straker who gets it out of him
    run(() => { K.eye = 'ear'; }), g('MY LORD? THERE IS A SHOCKING DRAUGHT UP HERE. SHALL I SHUT THE WINDOW?'), V('NOT NOW, GRIBB! LEAVE IT OPEN!', 'hard', { loud: 1, hold: 20 }),
    run(() => { K.eye = 'wide'; duck(0, 0.05); Q.mood = 'shut'; }), wait(64), run(() => { sfx('leverHome'); K.to = RISE; K.jolt = 0; Q.mood = 'hard'; }), wait(30), V('NO.', 'hard', { hold: 10 }), V('NO, NO, NO, NO, NO—', 'rage', { loud: 1, cut: true }), ['till', () => K.y >= RISE, 160], run(() => { K.eye = 'glad'; duck(0.16, 0.8); }), wait(50),
    S('THANK YOU, GRIBB.'), g('YOU ARE WELCOME, SIR.'), V('DO NOT THANK HIM!', 'rage', { loud: 2 }), wait(20),
    V('SHUT. …CLOSE. …DOWN. …PLEASE.', 'hard'), wait(20), S('WHAT IS THE WORD FOR SHUTTING IT?'), wait(20), V('…I NEVER CHOSE ONE.', 'shut', { small: true }), wait(30),
    V('IT MATTERS NOT! COME IN, THEN! CLIMB! I WILL BE WAITING AT THE TOP, UPON A VERY LARGE THRONE!', 'rage', { loud: 2 }), S('MIND YOU DO NOT FALL OFF IT.'),
    V('I HAVE NEVER FALLEN OFF IT! GRIBB! TELL HIM! TELL HIM THAT I HAVE NEVER ONCE FALLEN OFF MY OWN THR—', 'rage', { loud: 2, tear: true, cut: true }), dark, wait(44),
    g('TWICE, SIR.', { small: true }), wait(24), S('GOOD NIGHT, GRIBB.'),
    ['mark'], run(() => { K.to = RISE; K.jolt = 0; K.listen = false; K.eye = 'glad'; duck(1, 1); }), wait(16),
  ];
}
// ---------------------------------------------------------------- the sending
let MC = null, MK = '';
const RED = [[23, 8, 26], [86, 14, 34], [138, 22, 40], [210, 67, 58], [238, 122, 85], [255, 226, 190]];   // his own tones, set out on six steps of red light: the cloak dark, the face lit, the crown and the eye brightest
function manArt() {   // the man, in red light
  const A = ART.atlases.velscour_man, m = Q.man; if (!A || !need('velscour_man')) return null; const c = A.kinds.velscour[m.c]; let t = m.t, sum = c.dur.reduce((a, d) => a + d, 0), i = 0; if (c.loop) t %= sum; while (i < c.dur.length - 1 && t >= c.dur[i]) t -= c.dur[i++];
  const k = c.frames[i] + m.flip; if (MC && MK === k) return MC; MC = MC || canvasOf(160, 120); const g = MC.getContext('2d', { willReadFrequently: true }); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 160, 120);
  draw(g, 'velscour_man', c.frames[i], 80, 112, m.flip); const im = g.getImageData(0, 0, 160, 120), d = im.data;
  for (let q = 0; q < d.length; q += 4) { if (!d[q + 3]) continue; const r = d[q], u = d[q + 1], b = d[q + 2], l = (r * 0.3 + u * 0.59 + b * 0.11) / 255, gold = r > 150 && u > 95 && b < u * 0.72, pale = !gold && l > 0.3 && Math.max(r, u, b) - Math.min(r, u, b) < 62, C = gold ? (l > 0.74 ? 5 : l > 0.5 ? 4 : 3) : pale ? (l > 0.66 ? 5 : l > 0.44 ? 4 : 3) : l > 0.44 ? 3 : l > 0.24 ? 2 : l > 0.1 ? 1 : 0; d[q] = RED[C][0]; d[q + 1] = RED[C][1]; d[q + 2] = RED[C][2]; d[q + 3] = 255; }
  g.putImageData(im, 0, 0); MK = k; return MC;
}
function world(w, cx, cy) {
  if (!Q) return; if (Q.rays > 0) { if (Q.man || (Q.head <= 0 && Q.shut < 1 && !Q.head)) ray(w, cx, cy); else drawRays(w, cx, cy, Q, SEND, SLIT); }
  if (Q.man) { const im = manArt(); if (im) { const T = G.tick, x = MAN[0] - 80 - cx, y = MAN[1] - 112 - cy, show = Math.round(Q.man.in * 112), ph = (T >> 2) % 3;
    for (let r = 112 - show; r < 113; r++) { if ((r + ph) % (r < 72 ? 6 : 3) === 2 && !Q.shut) continue; if (Q.shut && r % Math.max(1, Math.round(1 + Q.shut * 8))) continue; const b = Math.floor(r / 6), j = Math.sin(b * 91.7 + (T >> 3) * 7.3) > 0.965 || (Q.man.in < 1 && r < 112 - show + 10) ? Math.round(Math.sin(b * 13 + T) * 5) : 0; w.drawImage(im, 0, r, 160, 1, x + j, y + r, 160, 1); }
    veil(w, MAN[0] - 26 - cx, F - cy, 52, 2, '#7a1124', 8); } }
  drawSending(w, cx, cy, Q, SEND, null);
}
// the thin beam of the wrong lens: down from the loop to a man's height
function ray(w, cx, cy) { const x0 = MAN[0] + 14 - cx, x1 = SLIT[0] - cx, fl = (G.tick >> 2) % 3; for (let x = x0; x < x1; x += 2) { const t = (x - x0) / (x1 - x0), a = F - 72 + (SLIT[1] - 2 - F + 72) * t, b = F + (SLIT[1] + 2 - F) * t; veil(w, Math.round(x), Math.round(a - cy), 2, Math.max(1, Math.round(b - a)), '#7a1124', fl === 0 ? 3 : 2); } w.fillStyle = '#ee7a55'; w.fillRect(x1 - 1, SLIT[1] - 6 - cy, 3, 13); }
