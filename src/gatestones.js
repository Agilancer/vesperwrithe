// The Castle Gate of Phobos, and the eleven stones over it (the room is approach_2; the band and its empty cups are painted into it by
// tools/art/phobos/approach.mjs; what is lit and what moves is the pack `gatestones`, tools/art/packs/gatestones.mjs).
//
// One cup for every lord of the city, seven of them, then a heavy bolt down through the band into the gate, then four. When he comes to it
// with lords dead that it has not heard about, a light leaves him for each, in the order he felled them, and the next cup takes it. The
// seventh draws the bolt, and the grid goes up. The other four were never asked for: the guard has something to say about them, and with
// all eleven in, the stone king over the gate opens his eyes. No lord who still stands is named anywhere here: only how many.
//   save.gateLit    how many are lit; save.gateSaid: what the guard last said, by its number (once each)
// It can never shut him in or out: he comes to it from behind, by a journey begun beyond it, or in a trial, and it is up already.
import { G, storeSave } from './state.js';
import { TILE } from './rooms.js';
import { BOSSES } from './bosses/index.js';
import { STONES, LORDS, LORDS_NEEDED, lordsDown } from './phobos.js';
import { need, draw } from './assets.js';
import { sfx, voice } from './audio.js';
import { debris } from './fx.js';
import { setBar } from './enemies.js';
import { sayBoss } from './lore.js';

const ROOM = 'approach_2', X = 328, F = 23 * TILE, HEAD = 288, RISE = 78, LIFT = 18, PASS = 58, NEAR = 320, LIP = 256, EYE = 298;   // the grid's middle, its floor, the foot of the band, how far the grid goes up, and the bolt; the course the bolt goes up behind, and how far down the room the staple is that it holds the grid by; when a man can get under it; how near he comes before they wake (the way in from the road is as near as that: they go up as he comes in)
const FLY = 34, EVERY = 17, QUICK = 10, GAZE = 120, NOTE = [392, 440, 494, 523, 587, 659, 784, 880, 988, 1047, 1175];               // a light's way up; one after another (and when there are many); how long the view goes up to the king; and the note each cup gives
const EYES = [328, 159], NUM = ['NO', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN', 'ELEVEN'];
const SAYS = (n) => (n === 0 ? 'NO STONES, NO GATE. I DID NOT MAKE THE RULE.' : n < LORDS_NEEDED - 1 ? `${NUM[n]} OF SEVEN. COME BACK WHEN YOU CAN COUNT HIGHER.` : n === LORDS_NEEDED - 1 ? 'SIX. DO NOT LOOK AT ME LIKE THAT.' : n === LORDS_NEEDED ? 'SEVEN. SO NOW I GUARD A HOLE IN A WALL.' : n < LORDS.length ? `${NUM[n]}? IT ONLY WANTED SEVEN. NOBODY LIKES A SHOW-OFF.` : 'ALL ELEVEN. THEN WHO IS GOING TO PAY ME?');
let S = null;

// called as any room is entered (src/main.js)
export function stonesEnter() {
  S = null; G.gaze = null; if (!G.room || G.room.id !== ROOM) return; need('gatestones'); const s = G.save, bar = G.ents.find((e) => e.type === 'bar' && e.look === 'gCastle'); if (!bar) return;
  const won = lordsDown(s), copy = !!(G.trial || G.practice), past = !!s.gateOpen || (G.player && G.player.x > bar.x), may = bar.open; const lit = copy ? won : Math.min(s.gateLit || 0, won);
  const up = may && (past || copy || lit >= LORDS_NEEDED); bar.own = true; if (!up) { bar.hold = may; setBar(bar, false); }
  S = { bar, won, lit, may, up: up ? RISE : 0, bolt: up ? LIFT : 0, go: up, wait: 0, fly: [], wake: [], copy, hold: 0, hp: 0, eyes: lit >= LORDS.length ? 99 : 0 }; if (!copy) s.gateLit = lit; board();
}
// what the board by the way says: the count, and the last one in by name (he knows who that was)
function board() {
  const sign = G.ents.find((e) => e.type === 'sign'); if (!sign || !S.lit) return; const L = Object.keys(G.save.bosses).filter((id) => LORDS.includes(id)), last = BOSSES[L[S.lit - 1]];
  sign.text = `THE CASTLE GATE. ${S.lit === LORDS.length ? 'ALL ELEVEN STONES ARE' : S.lit === 1 ? 'ONE STONE IS' : NUM[S.lit] + ' STONES ARE'} LIT.${last ? ` THE LAST WAS FOR ${last.name.toUpperCase()}.` : ''}`;
}
const guard = () => G.enemies.find((e) => e.kind === 'vesperguard' && !e.dead && !e.dying);
// every tick of ordinary play
export function stonesTick() {
  if (!S) return; const p = G.player; if (!p) return;
  for (const q of S.wake) q.t++; S.wake = S.wake.filter((q) => q.t < 24); if (S.eyes && S.eyes < 99) S.eyes++;
  for (const q of S.fly) if (++q.t === FLY) { S.lit = Math.max(S.lit, q.i + 1); S.wake.push({ i: q.i, t: 0 }); voice.tone('triangle', NOTE[q.i], NOTE[q.i], 0.7, 0.16); voice.tone('sine', NOTE[q.i] * 2, 0, 0.5, 0.05); sfx('clank'); G.save.gateLit = S.lit; board(); if (S.lit === LORDS_NEEDED && S.may && !S.go) { S.go = true; S.pause = 26; } if (S.lit === LORDS.length) { S.eyes = 1; S.gaze = GAZE; sfx('orbRise'); } if (S.lit === S.won) storeSave(); }
  S.fly = S.fly.filter((q) => q.t < FLY);
  const sent = S.lit + S.fly.length; if (sent < S.won && !p.dead && Math.abs(p.x - X) < NEAR && G.tick > (G.graceT || 0) && !G.cine && !G.slide && --S.wait <= 0) { S.wait = S.won - sent > 4 || S.quick ? QUICK : EVERY; S.quick = S.won - sent > 4 || S.quick; S.fly.push({ i: sent, t: 0, x: p.x, y: p.y - 34 }); sfx('ting'); }
  if (S.go) lift(); if (S.gaze > 0 && S.hp && !(guard()?.hp >= S.hp)) S.gaze = 0; if (S.gaze > 0) { S.gaze--; G.gaze = EYES[1] - 40; } else G.gaze = null;
  speak(p);
}
// the bolt first, by jerks; then the grid by its ratchet, a tooth at a time
function lift() {
  if (S.pause > 0) { S.pause--; return; }
  if (S.bolt < LIFT) { const was = S.bolt; S.bolt = Math.min(LIFT, S.bolt + 1.3); if (!was) { sfx('leverHome'); G.shake = Math.max(G.shake, 3); debris(STONES.bolt, HEAD + 4, 5, ['#5d6c88', '#4c4f76', '#6e4312']); } if (S.bolt >= LIFT) { sfx('slam'); G.shake = Math.max(G.shake, 6); S.pause = 16; } return; }
  if (S.up < RISE) { const was = S.up; S.up = Math.min(RISE, S.up + 0.9); if (Math.floor(S.up / 8) !== Math.floor(was / 8)) { sfx('clank'); voice.noise(0.07, 0.2, 1500, 500, 3, 'bandpass'); G.shake = Math.max(G.shake, 1.4); debris(X - 14 + Math.random() * 28, HEAD + 2, 1, ['#4c4f76', '#353558']); } if (was < PASS && S.up >= PASS) { S.bar.hold = false; setBar(S.bar, true); } if (S.up >= RISE) { sfx('slam'); G.shake = Math.max(G.shake, 5); } }
}
// the guard before it. He stands to and watches them go up, and says his say, one for each count and once each, before he levels his spear (unless he is struck first)
function speak(p) {
  const g = guard(); if (S.copy || !g || G.save.gateSaid === S.won + 1 || (G.save.gateOpen && S.won < LORDS_NEEDED)) return;
  if (!S.hp) S.hp = g.hp; const hit = g.hp < S.hp; if (!hit && (S.hold > 400 || Math.abs(p.x - g.x) > NEAR || G.cine)) return;   // (struck before he has said it, he says it all the same, and fights)
  if (!hit) { S.hold++; g.stay = 2; } if (!hit && (S.lit < S.won || S.fly.length || S.gaze > 0 || G.slide || G.tick < (G.graceT || 0) + 12 || (S.lit === S.won && S.wake.length) || Math.abs(p.x - g.x) > 230)) return;
  G.save.gateSaid = S.won + 1; sayBoss(G, SAYS(S.won), 230, { x: g.x, y: g.y - 60 }); G.msg.floor = g.y; sfx('clank');   // (hung under the ground they fight on, never across them)
}
const GOLD = ['#ffffff', '#fff6c4', '#f7d868', '#d9a633', '#a8721c'], VIO = ['#c995ff', '#9a57d8', '#6a30a6'];
export function drawStones(w, cx, cy) {
  if (!S) return; const y = STONES.y - cy, open = S.up >= RISE;
  if (!open) { w.save(); w.beginPath(); w.rect(X - 30 - cx, HEAD - cy, 60, F - HEAD + 1); w.clip(); draw(w, 'phobos', 'gCastle', X - cx, F - cy - Math.round(S.up)); if (need('gatestones')) draw(w, 'gatestones', 'staple', X + 13 - cx, EYE - cy - Math.round(S.up)); w.restore(); }
  if (!need('gatestones')) return;
  w.save(); w.beginPath(); w.rect(STONES.bolt - 8 - cx, LIP - cy, 16, 60); w.clip(); draw(w, 'gatestones', 'bolt', STONES.bolt - cx, 306 - cy - Math.round(S.bolt)); w.restore();
  if (!open && !S.up) draw(w, 'gatestones', 'staple_f', X + 13 - cx, EYE - cy);
  for (let i = 0; i < S.lit; i++) draw(w, 'gatestones', 'glow', STONES.x[i] - cx, y);
  for (let i = 0; i < S.lit; i++) draw(w, 'gatestones', 'lit_' + [0, 0, 2, 1, 1, 2][((G.tick >> 4) + i * 2) % 6], STONES.x[i] - cx, y);
  if (S.eyes > 20) draw(w, 'gatestones', 'eyes_' + (S.eyes < 40 || (G.tick >> 5) & 1 ? 0 : 1), EYES[0] - cx, EYES[1] - cy);
}
// over everyone: a soul's light on its way up, and what goes out from the cup that takes it
export function drawStonesFront(w, cx, cy) {
  if (!S) return;
  for (const q of S.fly) { const at = (t) => { const u = Math.max(0, Math.min(1, t / FLY)), e = u * u * (3 - 2 * u), bow = Math.sin(u * Math.PI) * (q.i & 1 ? 26 : -26); return [Math.round(q.x + (STONES.x[q.i] - q.x) * e + bow - cx), Math.round(q.y + (STONES.y - q.y) * e - Math.sin(u * Math.PI) * 14 - cy)]; };
    for (let k = 5; k >= 1; k--) { const [x, y] = at(q.t - k * 2), r = k > 3 ? 1 : 2; if (q.t - k * 2 < 0) continue; w.fillStyle = k > 3 ? VIO[k - 3] : GOLD[k + 1]; w.fillRect(x - r + 1, y - r + 1, r * 2 - 1, r * 2 - 1); }
    const [x, y] = at(q.t); w.fillStyle = GOLD[2]; w.fillRect(x - 3, y - 1, 7, 3); w.fillRect(x - 1, y - 3, 3, 7); w.fillStyle = GOLD[1]; w.fillRect(x - 2, y - 2, 5, 5); w.fillStyle = GOLD[0]; w.fillRect(x - 1, y - 1, 3, 3); }
  if (need('gatestones')) for (const q of S.wake) draw(w, 'gatestones', 'wake_' + Math.min(5, q.t >> 2), STONES.x[q.i] - cx, STONES.y - cy);
}
