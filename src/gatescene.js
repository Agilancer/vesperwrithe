// The Gate of Phobos: its drawbridge, and the scene played on the bank the first time he comes to the moat.
//
// THE BRIDGE is a leaf of oak hung on a trunnion in the stone pier that stands out from the gate (GATE.leaf in
// src/phobos.js; painted at every third degree by tools/art/packs/gatescene.mjs, never a turned bitmap). Until he has
// crossed it, it stands on end: its tiles are air and the moat is open. `save.gate` says it has been let down. A journey
// already past it (he comes in from the east, or the Barbican is on his map) finds it down and no scene.
//
// THE SCENE (G.cine while it plays; the world waits on it): he walks to the brink; Lord Velscour's SENDING comes up over
// the moat, a head of red light three men high, thrown from a loop of the gate tower; the two of them have it out; and
// the hotter Velscour gets, the worse he holds the bridge, which slips a notch at every shout, until his rage tears the
// sending apart in the middle of a threat and the leaf comes down on its seat. Any button hurries a line; MENU skips to
// the fall. Every word is in SCRIPT below. The V AND T RULE holds: nothing of Tessariel's is said on this ground.
import { G, storeSave, clamp, TALK, dwell } from './state.js';
import { ROOMS, TILE } from './rooms.js';
import { GATE } from './phobos.js';
import { ART, need, draw, veil, canvasOf } from './assets.js';
import { force, settle, rawHeld, taps, label } from './input.js';
import { sfx, voice, duck, speak } from './audio.js';
import { read, readW, text, textW, wrap, sentence } from './font.js';
import { debris } from './fx.js';

const ROOM = 'phobos_gate', LEAF = GATE.leaf, UP = 90, F = GATE.F * TILE, SEAT = GATE.bridge[0] * TILE, WATER = F + GATE.water;
const ANCHOR = [GATE.passage[0] * TILE + 2, 5 * TILE];           // where the chains come out of the gatehouse wall
const LOOP = [1267, 105];                                        // the lit loop of the gate tower the sending is thrown from
const HEAD = { x: 902, y: 42, w: 184, h: 270, mouth: [46, 198] }; // the sending: the corner of its picture in the room, and its mouth in the picture
const SEND = HEAD, SLIT = LOOP, MOAT = WATER;
const B = { live: false, ang: 0, vel: 0, sag: 9, sagV: 0, key: '', chains: null };

// ---------------------------------------------------------------- the bridge
function setLeaf(down) { const r = ROOMS[ROOM]; if (!r) return; const [a, b] = GATE.bridge; if (down) r.solid(a, GATE.F, b, GATE.F); else r.air(a, GATE.F, b, GATE.F); }
// called as any room is entered (src/main.js goRoom)
export function gateEnter() {
  G.cine = null; duck(1);
  if (!G.room || G.room.id !== ROOM) { if (B.live) { B.live = false; setLeaf(true); } return; }
  const s = G.save, p = G.player;
  if (!s.gate && ((p && p.x > SEAT) || (s.seen && (s.seen['-33,1'] || s.seen['-32,1'])))) s.gate = 1;
  B.live = true; B.ang = s.gate ? 0 : UP; B.vel = 0; B.sag = s.gate ? 9 : 5; B.sagV = 0; setLeaf(!!s.gate); need('gatescene');
}
// where the chain is made fast to the leaf, in the room, at the leaf's angle
const ringAt = (deg) => { const t = (deg * Math.PI) / 180, u = LEAF.L - 40, v = 2; return [LEAF.x - u * Math.cos(t) - v * Math.sin(t), LEAF.y - u * Math.sin(t) + v * Math.cos(t)]; };
const IRON = ['#090a14', '#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
// the two chains, link by link, on a picture of their own that is drawn again only when the leaf or their slack has moved
function chains() {
  const k = Math.round(B.ang * 2) + '|' + Math.round(B.sag); if (B.key === k && B.chains) return B.chains;
  const [rx, ry] = ringAt(B.ang), x0 = Math.floor(Math.min(rx, ANCHOR[0])) - 4, y0 = Math.floor(Math.min(ry, ANCHOR[1])) - 4;
  const w = Math.ceil(Math.abs(ANCHOR[0] - rx)) + 12, h = Math.ceil(Math.abs(ANCHOR[1] - ry)) + 26 + Math.ceil(Math.abs(B.sag));
  const c = B.chains && B.chains.c.width >= w && B.chains.c.height >= h ? B.chains.c : canvasOf(w + 40, h + 40), g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height);
  for (const [dy, far] of [[8, 1], [0, 0]]) {   // the far chain first, a step darker
    const ax = ANCHOR[0], ay = ANCHOR[1] + dy, bx = rx, by = ry + (far ? 3 : 0), n = Math.max(1, Math.round(Math.hypot(ax - bx, ay - by) / 3.4));
    for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(bx + (ax - bx) * t) - x0, y = Math.round(by + (ay - by) * t + Math.sin(t * Math.PI) * B.sag) - y0, o = far ? 1 : 0;
      if (i % 2) { g.fillStyle = IRON[4 - o]; g.fillRect(x, y - 1, 1, 2); g.fillStyle = IRON[3 - o]; g.fillRect(x + 1, y - 1, 1, 1); g.fillStyle = IRON[1]; g.fillRect(x, y + 1, 2, 1); g.fillRect(x + 1, y, 1, 1); }
      else { g.fillStyle = IRON[5 - o]; g.fillRect(x - 1, y, 1, 1); g.fillStyle = IRON[4 - o]; g.fillRect(x, y, 1, 1); g.fillStyle = IRON[3 - o]; g.fillRect(x + 1, y, 1, 1); g.fillStyle = IRON[1]; g.fillRect(x - 1, y + 1, 3, 1); } } }
  B.key = k; return (B.chains = { c, x: x0, y: y0 });
}
// the leaf, its chains and the cheek its trunnion sits in: over the room's stone, behind everyone (src/main.js render)
export function drawGateBridge(ctx, cx, cy) {
  if (!B.live || !need('gatescene')) return;
  const C = G.cine; if (C && !C.film && C.rays > 0) drawRays(ctx, cx, cy, C);   // the sending's light, behind the leaf
  const ch = chains(); ctx.drawImage(ch.c, ch.x - cx, ch.y - cy);
  draw(ctx, 'gatescene', 'leaf_' + clamp(Math.round(B.ang / 3), 0, 30), LEAF.x - cx, LEAF.y - cy);
  draw(ctx, 'gatescene', 'cheek', LEAF.x - cx, LEAF.y - cy);
}
// the chains settle: a spring on their slack, so a jolt runs out of them
function tickBridge() { const rest = B.ang > 60 ? 5 : B.ang > 2 ? 2 : 9; B.sagV += (rest - B.sag) * 0.08; B.sagV *= 0.86; B.sag += B.sagV; }
const dust = (x, y, n, wood) => debris(x, y, n, wood ? ['#653c22', '#45271a', '#8a5a30'] : ['#4c4f76', '#353558', '#6a7095']);
// the leaf lets go one notch of the ratchet: a clack in the gatehouse, a jolt down the chains, grit off the trunnion
function slip(n = 1) {
  B.ang = Math.max(48, B.ang - 3 * n); B.sagV += 2.2 + n; G.shake = Math.max(G.shake, 3 + n);
  sfx('clank'); voice.noise(0.09, 0.3, 1900, 700, 3, 'bandpass', 0.04); voice.tone('sine', 86, 52, 0.22, 0.3);
  dust(LEAF.x, LEAF.y - 6, 5, false); const [rx, ry] = ringAt(B.ang); dust(rx, ry, 4, true); dust(ANCHOR[0] - 4, ANCHOR[1] + 4, 4, false);
}

// ---------------------------------------------------------------- the scene
// who, what is said, { mood: his eye and brow, loud: 0 spoken, 1 raised, 2 screamed, slip: notches the bridge loses as it starts, tear: the sending comes apart over the line, small: under his breath }
const SCRIPT = [
  ['walk'], ['wait', 34],
  ['say', 'S', 'UP. OF COURSE IT\'S UP.'],
  ['wait', 16], ['appear'],
  ['say', 'V', 'LORD STRAKER. YOU HAVE WALKED A LONG WAY TO STAND AT A MOAT.', { mood: 'calm' }],
  ['say', 'S', 'LORD VELSCOUR. I THOUGHT YOU\'D BE TALLER. OR HERE.'],
  ['say', 'V', 'THIS IS A MAGIC PROJECTION. I AM IN MY SPIRE, BEHIND TWELVE WALLS. AND THAT BRIDGE RISES AND FALLS AT MY WORD ALONE.', { mood: 'hard' }],
  ['say', 'S', 'THEN SAY THE WORD. I\'VE COME TO KILL YOU, AND I\'M ALREADY LATE.'],
  ['say', 'V', 'YOU WILL KILL NOTHING! FOR TWO HUNDRED YEARS NOTHING HAS DIED HERE!', { mood: 'rage', loud: 1, slip: 1 }],
  ['say', 'S', 'YOUR BRIDGE TWITCHED.'],
  ['say', 'V', 'IT DID NOT.', { mood: 'hard' }],
  ['say', 'S', 'IT DOES IT WHEN YOU SHOUT. IS YOUR MAGIC PROJECTION HEAVY? YOU LOOK STRAINED. AND RATHER SEE-THROUGH.'],
  ['say', 'V', 'I AM NOT STRAINED! I HOLD A CITY OF THE DEAD ON ITS FEET, YOU DITCH-BORN OAF!', { mood: 'rage', loud: 1, slip: 2 }],
  ['say', 'S', 'THERE. IT DID IT AGAIN.'],
  ['say', 'V', '…I AM PERFECTLY CALM.', { mood: 'shut', small: true }],
  ['say', 'S', 'GOOD. BECAUSE FROM HERE YOUR CASTLE LOOKS RATHER SMALL.'],
  ['say', 'V', 'I WILL HAVE YOU DEAD BEFORE YOU SEE MY WALLS, STRAKER! DEAD IN THE GATE! DEAD IN THE STREETS! I WILL NAIL YOUR HIDE TO THIS VERY BR—', { mood: 'rage', loud: 2, tear: true }],
  ['cut'], ['wait', 46], ['fall'], ['wait', 50],
  ['say', 'S', 'MUCH OBLIGED.'],
  ['wait', 20], ['end'],
];
const FALL_AT = SCRIPT.findIndex((s) => s[0] === 'fall');
const BRINK = SEAT - 22;   // where he stops: on the leaf's stone seat, his toes a hand from the edge, where the leaf's nose will come down
const BAR = 16;             // the film bars, in the screen's own pixels

// called every tick of ordinary play (src/main.js): the scene begins when he comes to the brink with no lord to fight
export function gateWatch() {
  if (!B.live) return; tickBridge();
  const p = G.player, b = G.boss; if (G.save.gate || G.cine || !p || p.dead) return;
  if (p.x > GATE.pier[0] * TILE) { G.save.gate = 1; B.ang = 0; B.sag = 9; setLeaf(true); return; }   // he is already over the water (a way in from the city side): it is down
  if (!p.onGround || p.x < SEAT - 64 || p.x > SEAT) return;
  if (b && !b.dead) return;                                          // the knight on the bank comes first
  if (p.state === 'hurt' || p.state === 'flinch') return;
  G.cine = { i: 0, t: 0, T: 0, bars: 0, head: 0, rays: 0, tear: 0, jaw: 0, mood: 'calm', say: null, rings: [], held: {}, reserve: G.enemies.filter((e) => e !== b), nod: 0, lunge: 0, flare: 0, gone: false };
  G.enemies = G.enemies.filter((e) => e === b); G.foeShots = []; G.msg = null; G.banner = null; p.atk = null; duck(0.16, 1.2);
}
const next = (C) => { C.i++; C.t = 0; };
const pressedNow = (C, a) => { const h = rawHeld(a), was = C.held[a]; C.held[a] = h; return h && !was; };
// one tick of the scene; the caller runs the hero, the doors and the dust under it
export function gateTick() {
  const C = G.cine, p = G.player, st = SCRIPT[C.i]; C.T++; C.t++; tickBridge();
  C.bars = Math.min(1, C.bars + 0.05);
  const any = pressedNow(C, 'jump') | pressedNow(C, 'attack') | pressedNow(C, 'attack2') | pressedNow(C, 'dash') | (taps.length > 0 && C.T > 30), skip = pressedNow(C, 'menu');
  if (skip && C.i < FALL_AT - 2) { C.say = null; C.tear = 1; C.i = FALL_AT - 2; C.t = 0; return; }   // straight to the cut and the fall (once: pressed again during the cut, it goes on)
  force({}); if (p.face !== 1 && st[0] !== 'walk') p.face = 1;
  // the sending breathes: its jaw, its nod, the rings its shouts throw
  C.jaw += ((C.jawT || 0) - C.jaw) * 0.45; C.jawT = Math.max(0, (C.jawT || 0) - 0.7); C.nod *= 0.9; C.lunge *= 0.88; C.flare = Math.max(0, C.flare - 0.04);
  for (const r of C.rings) r.r += r.v; C.rings = C.rings.filter((r) => r.r < r.max);
  if (st[0] === 'walk') { if (p.x < BRINK - 2) force({ right: true }); else if (p.x > BRINK + 6) force({ left: true }); else { p.vx = 0; p.face = 1; next(C); } if (C.t > 240) next(C); }
  else if (st[0] === 'wait') { if (C.t >= st[1]) next(C); }
  else if (st[0] === 'appear') {
    if (C.t === 1) { sfx('tell'); voice.tone('sine', 55, 220, 1.5, 0.16, { a: 0.5 }); voice.tone('sawtooth', 110, 331, 1.5, 0.03, { a: 0.6 }); voice.noise(1.4, 0.07, 500, 4200, 5, 'bandpass'); }
    C.rays = Math.min(1, C.t / 26); C.flare = 1; if (C.t > 20) C.head = Math.min(1, (C.t - 20) / 78);
    if (C.t > 20 && C.t % 9 === 0) voice.noise(0.04, 0.09, 2600 + (C.t % 5) * 500, 900, 6, 'bandpass');   // it crackles as it is drawn
    if (C.t >= 112) next(C);
  }
  else if (st[0] === 'say') tickSay(C, st, any);
  else if (st[0] === 'cut') {   // the sending shuts like an eye: a line, a point, nothing
    if (C.t === 1) { sfx('glint'); voice.tone('sawtooth', 620, 40, 0.34, 0.2); voice.noise(0.3, 0.32, 5200, 300, 2, 'bandpass'); voice.tone('sine', 1900, 90, 0.2, 0.08); G.shake = Math.max(G.shake, 5); }
    C.shut = Math.min(1, C.t / 14); if (C.t > 14) { C.head = 0; C.rays = Math.max(0, C.rays - 0.12); C.gone = true; }
    if (C.t >= 30) { C.rays = 0; next(C); }
  }
  else if (st[0] === 'fall') {
    if (C.t === 1) { sfx('leverHome'); sfx('chainrun'); B.vel = 0.5; B.sagV -= 3; }
    if (B.ang > 0 || B.vel < 0) { B.vel += 0.085 * Math.cos((B.ang * Math.PI) / 180) + 0.012; B.ang -= B.vel;
      if (C.t % 7 === 3 && B.ang > 8) voice.noise(0.05, 0.1, 2300, 900, 4, 'bandpass');
      if (B.ang <= 0) { const hard = B.vel; B.ang = 0;
        if (hard > 1.1 && !C.hit) { C.hit = 1; B.vel = -hard * 0.2; slam(1); } else { B.vel = 0; if (C.hit === 1) { C.hit = 2; slam(0.35); } else if (!C.hit) { C.hit = 2; slam(1); } } } }
    else if (C.t > 40 && C.hit) { setLeaf(true); G.save.gate = 1; next(C); }
  }
  else if (st[0] === 'end') { endScene(); return; }
}
function slam(k) {
  G.shake = Math.max(G.shake, 16 * k); B.sagV += 7 * k; sfx('slam'); if (k > 0.5) { sfx('clang'); voice.tone('sine', 52, 24, 0.9, 0.6); voice.noise(0.7, 0.4, 260, 40, 0.8, 'lowpass'); voice.noise(0.5, 0.14, 2400, 500, 1.5, 'bandpass', 0.05); }
  const n = Math.round(9 * k);
  dust(SEAT + 4, F - 2, n + 4, false); dust(SEAT + 10, F + 4, n, true); for (let x = SEAT + 30; x < LEAF.x; x += 34) dust(x, F - 1, Math.max(1, Math.round(3 * k)), true); dust(LEAF.x, F, n, false);
  if (k > 0.5) for (let x = SEAT + 16; x < LEAF.x - 10; x += 22) G.parts.push({ x: x + Math.random() * 12, y: WATER, vx: (Math.random() - 0.5) * 0.8, vy: -1.6 - Math.random() * 1.8, c: Math.random() < 0.5 ? '#234474' : '#3474a4', s: 2, life: 26 + (Math.random() * 16 | 0) });
}
function endScene() {
  const C = G.cine; G.enemies.push(...C.reserve.filter((e) => !G.enemies.includes(e))); G.cine = null; force(null); settle(); duck(1, 1.5); G.save.gate = 1; setLeaf(true); B.ang = 0;
  const p = G.player; p.safe = [p.x, p.y]; storeSave();
}
const VOWEL = /[AEIOUY]/;
function tickSay(C, st, any) {
  const who = st[1], o = st[3] || {}, full = st[2];
  if (C.t === 1) { C.say = { who, full: sentence(full), n: 0, f: 0, o, done: 0, lines: null }; if (who === 'V') C.mood = o.mood || 'calm';
    if (o.slip) { slip(o.slip); C.flare = 1; } if (o.loud) { C.lunge = 8 + 5 * o.loud; ring(C, o.loud); } }
  const S = C.say, speed = (o.tear ? 0.65 : TALK) * (who === 'V' ? (o.loud === 2 ? 0.72 : o.loud ? 0.6 : o.small ? 0.3 : 0.44) : 0.56);
  if (S.n < S.full.length) {
    if (any) { S.n = S.full.length; S.f = S.n; }
    else { S.f += speed; while (S.n < Math.min(S.full.length, Math.floor(S.f))) { const ch = S.full[S.n++].toUpperCase();
      if (/[A-Z]/.test(ch)) { S.k = (S.k || 0) + 1; const v = VOWEL.test(ch);
        if (who === 'V') { C.jawT = Math.max(C.jawT || 0, (v ? 7 : 3.5) + (o.loud || 0) * 1.5 - (o.small ? 2 : 0)); if (v) C.nod += 0.6 + (o.loud || 0) * 0.5; }
        if (S.k % (who === 'V' ? 2 : 2) === 1) speak(who, ch, o.loud || 0, !!o.small); }
      else if (/[.!?,]/.test(ch)) { S.f -= ch === ',' ? 5 : 9; if (ch === '!' && who === 'V') { C.lunge = 10; ring(C, o.loud || 1); G.shake = Math.max(G.shake, 2 + (o.loud || 0)); if (o.tear) slip(1); } } } }
    if (o.tear) { C.tear = clamp(S.n / S.full.length, 0, 1); if (C.T % 5 === 0 && Math.random() < C.tear) voice.noise(0.05, 0.12, 1800 + Math.random() * 3000, 600, 5, 'bandpass'); }
    if (o.tear && S.n >= S.full.length) { C.say = S; next(C); S.cutoff = true; }   // the last line is cut off: no pause, no waiting on a button
    return;
  }
  S.done++; const hold = dwell(S.full.length);
  if ((any && S.done > 6) || S.done > hold) { C.say = null; next(C); }
}
const ring = (C, loud) => { C.rings.push({ r: 14, v: 3.2 + loud, max: 120 + loud * 60 }); };

// ---------------------------------------------------------------- drawing the sending (in the world, under him)
let HC = null, HK = '';
// the head put together for this instant: the back, the jaw let down, the face over it, the eye by his temper
function headArt(C) {
  const jaw = Math.round(clamp(C.jaw, 0, 9)), k = jaw + C.mood; if (HC && HK === k) return HC;
  HC = HC || canvasOf(HEAD.w, HEAD.h + 12); const g = HC.getContext('2d'); g.clearRect(0, 0, HC.width, HC.height);
  draw(g, 'gatescene', 'v_back', 0, 0); draw(g, 'gatescene', 'v_jaw', 0, jaw); draw(g, 'gatescene', 'v_top', 0, 0); draw(g, 'gatescene', 'v_eye_' + C.mood, 0, 0);
  HK = k; return HC;
}
const RED = ['#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a', '#ee7a55'];
const rnd = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
// the light thrown from the tower's loop: a fan of it over the moat, in a screen, and the loop itself burning
export function drawRays(ctx, cx, cy, C, HEAD = SEND, LOOP = SLIT) {
  const sx = LOOP[0] - cx, sy = LOOP[1] - cy, hx = HEAD.x + 150 - cx, y0 = HEAD.y + 20 - cy, y1 = HEAD.y + 250 - cy, fl = (G.tick >> 2) % 3, lvl = Math.round(C.rays * (2 + (fl === 0 ? 1 : 0)) * (1 - 0.5 * C.tear * ((G.tick >> 1) & 1)));
  if (lvl > 0) for (let x = Math.round(hx); x < sx; x += 2) { const t = (x - hx) / (sx - hx), a = y0 + (sy - y0) * t, b = y1 + (sy - y1) * t; veil(ctx, x, Math.round(a), 2, Math.max(1, Math.round(b - a)), RED[2], t > 0.7 ? lvl + 1 : lvl); }
  ctx.fillStyle = RED[5]; ctx.fillRect(sx - 1, sy - 6, 3, 13); ctx.fillStyle = '#fff3a8'; ctx.fillRect(sx, sy - 4, 1, 9);
  if (C.flare > 0) { const r = Math.round(6 + C.flare * 8); veil(ctx, sx - r, sy - 2, r * 2, 5, RED[4], 6); veil(ctx, sx - 2, sy - r, 5, r * 2, RED[4], 6); }
}
export function drawGateSending(ctx, cx, cy) { const C = G.cine; if (C && !C.film) drawSending(ctx, cx, cy, C); }
// (C: its head, jaw, mood, tear, shut, nod, lunge and rings; HEAD where it hangs; WATER the moat its red lies on, or null. The castle's gate has it again: src/keepgate.js)
// the same head with the lens's own line on it, every third row a shade down (for C.clear)
let LC = null, LK = '';
function lined(im) { if (LC && LK === HK) return LC; LC = LC || canvasOf(im.width, im.height); const g = LC.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, LC.width, LC.height); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(23,8,26,0.26)'; for (let y = 2; y < LC.height; y += 3) g.fillRect(0, y, LC.width, 1); LK = HK; return LC; }
export function drawSending(ctx, cx, cy, C, HEAD = SEND, WATER = MOAT) {
  if (!need('gatescene') || (C.head <= 0 && !C.rings.length)) return;
  const T = G.tick;
  if (C.head > 0) {
    const im = headArt(C), bx = HEAD.x - cx - Math.round(C.lunge), by = HEAD.y - cy + Math.round(Math.sin(T / 46) * 2 + C.nod), ph = (T >> 2) % 3, show = Math.round(C.head * HEAD.h);
    const tear = C.tear, shut = C.shut || 0, mid = HEAD.mouth[1] - 40;
    // its light on the air behind it: a faint screen, strongest at the face
    if (!shut && (C.lum ?? 1) >= 1) for (let y = C.clear ? 18 : 24; y < Math.min(show, 236); y += 6) { const wv = C.clear ? Math.round(96 * Math.sqrt(Math.max(0, 1 - ((y + 3 - 128) / 110) ** 2))) : Math.round(60 + 34 * Math.sin((y - 24) / 212 * Math.PI)); veil(ctx, bx + 76 - wv, by + y, wv * 2, 6, RED[1], 3 + ((y / 6 + (T >> 3)) & 1)); }
    // C.clear (the prologue and the castle's scenes, src/sending.js): a good lens and a steady hand. The whole of him is there and stays where it is, with a fine line
    // a shade down every third row; it comes up out of the dark by its light (C.lum 0..1), not row by row, and only a tear breaks it
    // C.melt (0..2: the slide in too much heat, src/scenes/velscour.js): every four columns run down by their own measure, more the lower they are
    if (C.melt > 0.02 && !shut) { const L = lined(im), run = (x, y) => Math.round(C.melt * (18 + 17 * Math.sin(x * 0.11 + 1) + 13 * Math.sin(x * 0.37 + 4)) * (y / HEAD.h) ** 1.4 * (1 + y / HEAD.h) / 3) * 3;
      for (let x = 0; x < HEAD.w; x += 4) { let y = 0, y0 = 0, t0 = 0, n = 0; const last = HEAD.h - (HEAD.h % 3 || 3), end = last + run(x, last) + 3, put = () => { if (n) ctx.drawImage(L, x, y0, 4, n, bx + x, by + t0, 4, n); };
        for (let to = 0; to < end; to += 3) { while (y + 3 <= last && y + 3 + run(x, y + 3) <= to) y += 3; if (n && y === y0 + n) n += 3; else { put(); y0 = y; t0 = to; n = 3; } } put(); } }
    else if (C.clear && !shut && tear < 0.05) { const lum = C.lum ?? 1; if (lum > 0) { ctx.save(); ctx.globalAlpha = Math.round(lum * 10) / 10; ctx.drawImage(lined(im), 0, 0, HEAD.w, HEAD.h, bx, by, HEAD.w, HEAD.h); ctx.restore(); } if (lum < 1 && C.eye) draw(ctx, 'gatescene', 'v_eye_' + C.mood, bx, by); }
    else for (let y = 0; y < show; y += 3) {
      const band = Math.floor(y / 9), near = show < HEAD.h && show - y < 14;
      let dx = 0, on = 2;
      if (near) dx = Math.round((rnd(y, T >> 1) - 0.5) * 22);                                                 // the rows just drawn still swim
      else if (rnd(band, T >> 3) < 0.03 + tear * 0.5) dx = Math.round((rnd(band, (T >> 2) + 7) - 0.5) * (6 + tear * 70));   // interference: a band jumps aside
      if (tear > 0.3 && rnd(band + 31, T >> 2) < (tear - 0.3) * 0.5) continue;                                 // and, as it comes apart, drops out
      let yy = y + ((ph + y / 3) % 3 === 2 ? 0 : 0);
      if ((y / 3 + ph + (T >> 4)) % 5 === 4) on = 1;                                                           // a darker roll of scan passing down it
      let dy = by + yy; if (shut) { dy = by + Math.round(mid + (yy - mid) * (1 - shut)); if (((y / 3) | 0) % Math.max(1, Math.round(1 + shut * 8)) !== 0) continue; on = 1; }
      ctx.drawImage(im, 0, yy, HEAD.w, on, bx + dx, dy, HEAD.w, on);
    }
    if (shut) { const w = Math.round(HEAD.w * (1 - shut * 0.7)); ctx.fillStyle = '#fff3a8'; ctx.fillRect(bx + 76 - (w >> 1), by + mid, w, 1); ctx.fillStyle = RED[5]; ctx.fillRect(bx + 76 - (w >> 1) - 6, by + mid + 1, w + 12, 1); }
    // the bright line that draws it, on its way down
    if (show < HEAD.h) { ctx.fillStyle = RED[5]; ctx.fillRect(bx + 10, by + show, HEAD.w - 20, 1); ctx.fillStyle = '#fff3a8'; ctx.fillRect(bx + 40, by + show, HEAD.w - 90, 1); }
    // red on the moat under it: broken lines of it, never still
    if (WATER !== null) for (let i = 0; i < 9; i++) { const rx = HEAD.x - 20 + rnd(i, T >> 4) * 210, ry = WATER + 3 + ((i * 7 + (T >> 5)) % 5) * 7, rw = 5 + Math.round(rnd(i + 9, T >> 4) * 12); veil(ctx, Math.round(rx - cx), ry - cy, rw, 1, RED[i % 3 === 0 ? 4 : 3], 10); }
  }
  // what a shout throws off: arcs of red opening from his mouth toward the bank
  const mx = HEAD.x + HEAD.mouth[0] - cx, my = HEAD.y + HEAD.mouth[1] - cy;
  for (const r of C.rings) { const k = 1 - r.r / r.max, n = Math.round(r.r * 0.5); if (k <= 0) continue;
    for (let i = 0; i <= n; i++) { const a = Math.PI * (0.62 + (0.76 * i) / n), x = Math.round(mx + Math.cos(a) * r.r), y = Math.round(my + Math.sin(a) * r.r * 0.8); veil(ctx, x, y, 3, 2, RED[k > 0.5 ? 5 : 3], Math.round(4 + k * 10)); } }
}

// ---------------------------------------------------------------- the camera
// he stands a third of the way in from the west; the moat, the sending and the leaf fill the rest
export function gateCamera() {
  const C = G.cine, st = SCRIPT[C.i], bw = (C.bars * BAR) / G.view.k, band = G.wh - 2 * bw;   // the bar in world px, and what shows between the two
  if (st[0] === 'appear' || st[0] === 'cut' || (st[0] === 'say' && st[1] === 'V')) C.look = 'V'; else if (st[0] !== 'wait') C.look = 'S';
  const mid = (BRINK + LEAF.x + 24) / 2, tx = clamp(mid - G.ww / 2, 0, Math.max(0, G.rw - G.ww)), top = Math.max(0, G.rh - G.wh);
  const low = clamp(F + 46 + bw - G.wh, 0, top);                                   // the moat's water in the foot of the frame
  let high = clamp(Math.max(HEAD.y - 6, F + 4 - band) - bw, 0, low);               // as much of the head as fits over his boots
  if (low - high <= 18) high = low;                                                 // a view that holds both never moves
  const ty = C.look === 'V' ? high : low;
  G.cam.x += (tx - G.cam.x) * 0.05; G.cam.y += (ty - G.cam.y) * 0.045; if (Math.abs(tx - G.cam.x) < 0.5) G.cam.x = tx; if (Math.abs(ty - G.cam.y) < 0.5) G.cam.y = ty;
}

// ---------------------------------------------------------------- over the world: the bars, and what is said
const INK = '#04030c';
function slipOf(S, maxW) {
  if (S.lines && S.mw === maxW) return S.lines;
  S.mw = maxW; S.lines = wrap(S.full, maxW, readW); return S.lines;
}
export function drawGateScene(ctx) {
  const C = G.cine; if (!C) return; const v = G.view, safe = G.safe || { l: 0, r: 0, t: 0, b: 0 }, bar = Math.round(C.bars * BAR);
  ctx.fillStyle = INK; ctx.fillRect(0, 0, G.vw, bar); ctx.fillRect(0, G.vh - bar, G.vw, bar);
  if (C.bars >= 1 && C.i < FALL_AT - 1) text(ctx, label('menu') + ': SKIP', G.vw - 6 - safe.r, G.vh - bar + ((bar - 7) >> 1), '#4c4f76', { align: 1 });
  const S = C.say; if (!S || !S.n) return;
  const V = S.who === 'V', o = S.o, loud = o.loud || 0, col = V ? (loud ? '#ffb38f' : '#ee7a55') : '#ecebd2', rule = V ? (loud === 2 ? '#ee7a55' : '#a81d2b') : '#8a4fd0', name = V ? 'LORD VELSCOUR' : 'STRAKER';
  const wx = (x) => v.wx + (x - Math.round(G.cam.x)) * v.k, wy = (y) => v.wy + (y - Math.round(G.cam.y)) * v.k;
  // nothing that is said is ever set over the sending: a slip ends west of its nose (HEAD.x + 29), less the reach of its lunge
  const lim = Math.floor(wx(HEAD.x + 9)) - (V ? 9 : 3);
  const maxW = Math.max(92, Math.min(V ? 208 : 176, G.vw - 24 - safe.l - safe.r, lim - 20 - safe.l)), lines = slipOf(S, maxW), w = Math.max(textW(name) + 4, ...lines.map((l) => readW(l))) + 14, h = lines.length * 11 + 19;
  // his slip hangs over his head; Velscour's to the west of his mouth, between the two of them, clear of both
  let x, y, tx, ty;
  if (V) { tx = wx(HEAD.x + HEAD.mouth[0] - 4); ty = wy(HEAD.y + HEAD.mouth[1]); x = Math.round(tx - w - 10); y = Math.round(ty - h * 0.5 - 4); }
  else { const p = G.player; tx = wx(p.x); ty = wy(p.y - 62); x = Math.round(tx - w * 0.42); y = Math.round(ty - h - 5); }
  x = clamp(x, 6 + safe.l, Math.max(6 + safe.l, Math.min(G.vw - 6 - safe.r, lim) - w)); y = clamp(y, bar + 3, G.vh - bar - h - 3);
  const jx = loud === 2 ? Math.round((Math.random() - 0.5) * 3) : 0, jy = loud ? Math.round((Math.random() - 0.5) * (loud + 1)) : 0; x += jx; y += jy;
  veil(ctx, x, y, w, h, INK, 14); ctx.fillStyle = rule; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y + h - 1, w, 1); ctx.fillRect(x, y + 10, textW(name) + 10, 1);
  if (V) { ctx.fillRect(x + w, y + (h >> 1) - 1, 5, 1); ctx.fillRect(x + w, y + (h >> 1), 8, 1); ctx.fillRect(x + w, y + (h >> 1) + 1, 5, 1); }
  else { const ax = clamp(Math.round(tx), x + 8, x + w - 9); ctx.fillRect(ax - 2, y + h, 5, 1); ctx.fillRect(ax - 1, y + h + 1, 3, 1); ctx.fillRect(ax, y + h + 2, 1, 2); }
  text(ctx, name, x + 5, y + 2, rule === '#a81d2b' ? '#d2433a' : rule === '#8a4fd0' ? '#c995ff' : rule);
  let left = S.n; lines.forEach((l, i) => { if (left <= 0) return; const part = l.slice(0, left); left -= l.length + 1;
    read(ctx, part, x + 7 + (loud === 2 ? Math.round((Math.random() - 0.5) * 2) : 0), y + 14 + i * 11, o.small ? '#b8605a' : col); });
  if (S.n >= S.full.length && !S.cutoff && (S.done >> 4) & 1) { ctx.fillStyle = rule; ctx.fillRect(x + w - 9, y + h - 6, 5, 1); ctx.fillRect(x + w - 8, y + h - 5, 3, 1); ctx.fillRect(x + w - 7, y + h - 4, 1, 1); }
}
