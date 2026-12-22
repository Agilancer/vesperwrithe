// The folk of Bellmourn at runtime: the traders and townsfolk (lazy atlas folk_town), each strolling before his own
// stall or post and stopping for Lord Straker, and Homunculus at his forge
// (folk_smith), with what moves round them: the bar's heat, sparks off the anvil, steam off the trough, the coals'
// glow, the bellows, his pink scarf's tails, chimney smoke, and the balloons of what they say as Lord Straker passes.
// Ents are { type: 'folk', who } (src/town.js); src/enemies.js calls updateFolk / drawFolk for each, and townTick /
// drawTownBack / drawTownFront once a frame.
import { drawFire, smith } from './hearths.js';
import { G } from './state.js';
import { ART, draw, need, atlasMeta } from './assets.js';
import { pressed } from './input.js';
import { read, readW, sentence, wrap } from './font.js';
import { sfx } from './audio.js';
import { VENDORS, LINES } from './vendors.js';
import { CHATTER } from './townlines.js';
import { SMITHY } from './town.js';
import { nextStoryLine, PELL, pellLine } from './lore.js';

const irnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), rnd = (a, b) => a + Math.random() * (b - a);
const near = (e, d) => { const p = G.player; return p && !p.dead && Math.abs(p.x - e.x) < d && Math.abs(p.y - e.y) < 40; };
// a balloon hangs where it was said: it does not follow him about, or shift for whatever else comes on screen
const say = (e, line, t = 200) => { e.say = { text: line, t: 0, life: t, x: e.x, y: e.y }; };
// what they go on to say while he stands by (src/townlines.js), dealt like cards: nobody repeats himself until he has said it all
const decks = {};
function chatter(who) {
  let d = decks[who]; if (!d || !d.length) { d = decks[who] = (CHATTER[who] || []).slice(); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } }
  return d.pop() || pickLine(helloOf(who));
}
// he has said hello: the next thing comes a few seconds after the balloon has gone, for as long as Lord Straker stays
// What the tale has brought them to say (src/lore.js STAGE_LINES: the Barbican open, the castle climbed, the dawn) comes
// first, each line once a journey; then the deck.
const talkOn = (e) => { if (e.say || G.shop) return false; if (e.chat === undefined) e.chat = irnd(150, 260); if (--e.chat > 0) return false; e.chat = irnd(260, 420); say(e, (e.pell ? pellLine() : nextStoryLine(e.who)) || chatter(e.who), 280); return true; };
const pickLine = (a) => a[Math.floor(Math.random() * a.length)];
const helloOf = (who) => (VENDORS[who] ? VENDORS[who].say.hello : LINES[who] || ['...']);

// ---------------------------------------------------------------- clips from the atlas meta
const clipOf = (atlas, who, name) => { const a = atlasMeta(atlas); const m = a && a.who && a.who[who]; return m && m[name]; };
const frameMeta = (atlas, name) => { const a = atlasMeta(atlas); return (a && a.frames[name]) || {}; };
function play(e, name) { e.clip = name; e.f = 0; e.ft = 0; }
// step a clip; returns the event of a frame entered this tick, true when a one-shot clip has ended
function step(e, C) {
  e.ft++; if (e.ft < C.dur[e.f]) return null;
  e.ft = 0; e.f++;
  if (e.f >= C.frames.length) { if (C.loop) { e.f = 0; return (C.ev && C.ev[0]) || 'wrap'; } e.f = C.frames.length - 1; return 'end'; }
  return C.ev ? C.ev[e.f] || null : null;
}

// ---------------------------------------------------------------- traders and townsfolk
// how far each strolls either side of where he stands (px): the traders keep before their own stalls, the boy sweeps
// the whole yard, the watchman walks his beat
const BEAT = { dusty: 64, jory: 56, silas: 40, bram: 30, wren: 24, lily: 28, jamie: 28, malakor: 30 }, BEAT0 = 36;
function updatePerson(e) {
  const C = clipOf('folk_town', e.who, e.clip || 'idle'); if (!C) { need('folk_town'); return; }
  if (!e.clip) { play(e, 'idle'); e.f = irnd(0, C.frames.length - 1); e.next = irnd(120, 400); e.face = e.face || (e.x > G.rw / 2 ? -1 : 1); e.home = e.x; e.roam = irnd(60, 420); }
  const p = G.player, close = near(e, 90), walking = e.clip === 'walk';
  if (close && !p.dead && !walking) e.face = p.x < e.x ? -1 : 1;   // they turn to whoever comes up to them
  if (!walking && near(e, 64)) { if (!e.met) { e.met = true; e.chat = undefined; say(e, pickLine(helloOf(e.who)), VENDORS[e.who] ? 260 : 220); play(e, 'talk'); } else if (talkOn(e)) play(e, 'talk'); }
  else if (!near(e, 150)) e.met = false;
  if (e.clip === 'walk') {
    // a turn up and down before the stall, in whole strides: he sets off and stops on the frame he stands on (near foot behind),
    // and when Lord Straker comes up he ends the stride he is in and stops there
    e.x += e.face * (C.move || 0.5); step(e, C);
    if (e.f === C.frames.length >> 1 && !e.ft && (--e.strides <= 0 || near(e, 70))) { e.x = Math.round(e.x); play(e, 'idle'); e.next = irnd(90, 300); e.roam = irnd(200, 560); }
    return;
  }
  if (step(e, C) === 'end') { play(e, 'idle'); e.next = irnd(240, 520); }
  if (e.clip === 'idle' && --e.roam <= 0 && !close && !e.say) {
    const R = BEAT[e.who] ?? BEAT0, W = clipOf('folk_town', e.who, 'walk'), L = (W.move || 0.5) * W.dur.reduce((s, d) => s + d, 0), room = (s) => Math.floor((R - s * (e.x - e.home)) / L + 0.01);   // whole strides to that end of his beat
    let to = Math.random() < 0.5 ? -1 : 1; if (room(to) < 1) to = -to; if (room(to) < 1) { e.roam = irnd(200, 560); return; }
    e.face = to; e.strides = irnd(1, room(to)); play(e, 'walk'); e.f = W.frames.length >> 1; return;
  }
  if (e.clip === 'idle' && --e.next <= 0) play(e, 'gesture');
  if (VENDORS[e.who] && near(e, 30) && p.onGround && !p.atk) { G.prompt = { x: e.x, y: e.y - 30, text: 'TRADE' }; if (pressed.up) G.wantShop = e.who; }
}

// ---------------------------------------------------------------- Master Aldric Pell
// The librarian at his desk (an npc of src/rooms.js `library`, Pell's Reading Room): he greets Lord Straker once a visit
// and, while he stays, goes on talking (src/lore.js PELL). Meeting him is marked on the save, and his nephew Jory, on the
// wall at Bellmourn, has something to say about it.
export function updatePell(e) {
  if (e.say && ++e.say.t > e.say.life) e.say = null;
  e.pell = true;
  if (G.msg && G.msg.plaque) { e.say = null; return; }   // he hushes while Lord Straker reads one of the household's notes
  if (near(e, 64)) {
    if (!e.met) { const s = G.save, again = s && s.loreSeen && s.loreSeen.met_pell; e.met = true; e.chat = undefined; say(e, PELL.hello[again ? 1 : 0], 260); if (s) (s.loreSeen = s.loreSeen || {}).met_pell = 1; }
    else talkOn(e);
  } else if (!near(e, 150)) e.met = false;
}

// ---------------------------------------------------------------- Homunculus
// his day: the bar heats while he works the bellows, he draws it, beats it on the anvil, turns it, beats it, rests the
// hammer, takes it back to the fire, again, then quenches it, looks it over and hangs it on the rack
const SCRIPT = [['pump', 3], ['draw'], ['walk', 'anvil'], ['set'], ['strike', 4], ['turnbar'], ['strike', 3], ['rest'], ['walk', 'forge'], ['reheat'], ['pump', 2], ['draw'], ['walk', 'anvil'], ['set'], ['strike', 4], ['rest'], ['walk', 'trough'], ['quench'], ['inspect'], ['walk', 'rack'], ['rack'], ['walk', 'forge']];
const FACE = { forge: -1, anvil: 1, trough: 1, rack: 1 };
const heatCol = (h) => (h > 0.86 ? ['#fff4c0', '#ffd850'] : h > 0.66 ? ['#ffd850', '#ff9a28'] : h > 0.46 ? ['#ff9a28', '#e8581c'] : h > 0.26 ? ['#e8581c', '#a02a18'] : h > 0.1 ? ['#a02a18', '#5a2028'] : ['#6c6b80', '#383747']);
const fx = { sparks: [], steam: [], smoke: [] };

function smithStart(e) {
  Object.assign(e, { sx: e.x, home: e.x, si: 0, rep: 0, face: -1, heat: 0.3, bar: 'coals', hammer: false, racked: 0, scarf: [], scarf2: [], mode: 'work' });
  e.x0 = e.x - SMITHY.forge;   // the room's yard origin (the ent stands at the forge)
  play(e, 'pump');
}
function nextStep(e) {
  const [name, n] = SCRIPT[e.si];
  if (name !== 'walk' && ++e.rep < (n || 1)) { play(e, name); return; }
  e.rep = 0; e.si = (e.si + 1) % SCRIPT.length; startStep(e);
}
function startStep(e) {
  const [name] = SCRIPT[e.si];
  if (name === 'pump' && e.bar === 'none') { e.bar = 'coals'; e.heat = 0.2; }   // a fresh bar into the fire
  if (name === 'walk') { const to = e.x0 + SMITHY[SCRIPT[e.si][1]]; e.to = to; e.face = to < e.sx ? -1 : 1; }
  play(e, name);
  if (name === 'walk') e.f = (((4 - Math.round(Math.abs(e.to - e.sx) / 3)) % 8) + 8) % 8;   // so his last step ends on the frame he stands on (3 px a frame)
}
function smithEvent(e, ev, F) {
  const p = G.player, heard = p && Math.abs(p.x - e.sx) < 300;
  if (ev === 'ring') {
    const hx = e.sx + e.face * (F.hammer ? F.hammer[0] : 19), hy = e.y + (F.hammer ? F.hammer[1] + 2 : -26);
    const n = e.heat > 0.5 ? 12 : 6; for (let i = 0; i < n; i++) fx.sparks.push({ x: hx + rnd(-2, 2), y: hy, vx: rnd(-2.4, 2.4) + e.face * 0.6, vy: rnd(-3.4, -0.8), t: 0, life: irnd(14, 34) });
    e.heat = Math.max(0, e.heat - 0.035); if (heard) sfx('anvil');
  }
  if (ev === 'held' || ev === 'coals') e.bar = ev;   // his tongs shut on the bar, or leave it in the fire
  if (ev === 'take') e.hammer = true;
  if (ev === 'drop') e.hammer = false;
  if (ev === 'hiss') { e.heat = 0; e.hissT = 60; if (heard) sfx('hiss'); }
  if (ev === 'rack') { e.bar = 'none'; e.racked = Math.min(4, e.racked + 1); if (e.racked >= 4) e.racked = 1; }
}
function updateSmith(e) {
  if (e.sx === undefined) smithStart(e);
  const name = e.clip, C = clipOf('folk_smith', 'homunculus', name); if (!C) { need('folk_smith'); return; }
  const p = G.player;
  // he stops for Lord Straker between pieces of work (never with the hammer up), and goes back to it when he leaves
  if (e.mode === 'work' && near({ x: e.sx, y: e.y }, 44) && !e.hammer && (name === 'pump' || name === 'walk' || name === 'inspect') && e.ft === 0 && e.f === (name === 'walk' ? 4 : 0)) {
    e.mode = 'greet'; e.face = p.x < e.sx ? -1 : 1; play(e, 'greet'); e.x = e.sx; e.chat = undefined; say(e, pickLine(VENDORS.homunculus.say.hello), 260);
  }
  if (e.mode !== 'work' && !near({ x: e.sx, y: e.y }, 96)) { e.mode = 'work'; startStep(e); }
  if (e.mode !== 'work' && p) { e.face = p.x < e.sx ? -1 : 1; talkOn(e); }
  const ev = step(e, C), F = frameMeta('folk_smith', C.frames[e.f]);
  if (ev && ev !== 'end' && ev !== 'wrap') smithEvent(e, ev, F);
  if (name === 'walk' && e.mode === 'work') {
    e.sx += Math.sign(e.to - e.sx) * Math.min(Math.abs(e.to - e.sx), C.move || 0.75);
    if (Math.abs(e.to - e.sx) < 0.01) { e.sx = e.to; e.face = FACE[SCRIPT[e.si][1]]; nextStep(e); }
  } else if (ev === 'end' || (ev === 'wrap' && e.mode === 'work')) {
    if (e.mode === 'greet') play(e, 'idleProud');
    else nextStep(e);
  }
  // the iron: it takes the heat in the coals (faster under the bellows) and loses it in the air
  if (e.bar === 'coals') e.heat = Math.min(1, e.heat + (name === 'pump' ? 0.006 : 0.002)); else if (e.bar === 'held') e.heat = Math.max(0, e.heat - 0.0011);
  if (e.hissT > 0) { e.hissT--; if (e.hissT % 3 === 0) { const w = e.x0 + SMITHY.water[0]; fx.steam.push({ x: w + rnd(-10, 12), y: e.y - 16 - rnd(0, 4), vx: rnd(-0.15, 0.3), vy: rnd(-0.75, -0.4), s: rnd(0, 1.2), t: 0, life: irnd(80, 150) }); } }
  e.x = e.sx;   // the trade prompt and the map follow him
  if (near(e, 30) && p.onGround && !p.atk) { G.prompt = { x: e.x, y: e.y - 36, text: 'TRADE' }; if (pressed.up) G.wantShop = 'homunculus'; }
}

// his scarf's two short tails, simulated like the hero's (src/player.js): verlet chains from the knot, behind his back. There
// is no wind: they are as heavy as the hero's, hang plumb while he stands, and trail only from his own going
const TAIL_A = [5, 5, 4, 4, 3, 3], TAIL_B = [4, 4, 3, 3], SEG = 3, PINK = ['#5a1844', '#8c2a66', '#bd4a8c', '#e27ab2', '#f8b4d4'], INK = '#140d1f';
function tail(nodes, e, ax, ay, sx) {
  const n = nodes.length; nodes[0].x = ax; nodes[0].y = ay;
  for (let i = 1; i < n; i++) { const q = nodes[i], vx = (q.x - q.px) * 0.76, vy = (q.y - q.py) * 0.76; q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + 0.34; }
  for (let it = 0; it < 4; it++) for (let i = 1; i < n; i++) {
    const a = nodes[i - 1], b = nodes[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001, f = (d - SEG) / d; b.x -= dx * f; b.y -= dy * f;
    const lx = (b.x - e.sx) * e.face, lim = sx - Math.min(i, 3) * 0.7; if (lx > lim) b.x = e.sx + lim * e.face;   // never across his chest
    if (b.y > e.y - 1) b.y = e.y - 1;
  }
}
function drawTail(ctx, nodes, widths, cx, cy, face) {
  const n = nodes.length;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i + 1 < n; i++) {
    const a = nodes[i], b = nodes[i + 1], dx = b.x - a.x, dy = b.y - a.y, len = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)))), steep = Math.abs(dy) > Math.abs(dx);
    const c = i > 0 ? (a.x - nodes[i - 1].x) * dy - (a.y - nodes[i - 1].y) * dx : 0, lit = c * face <= 0.6, last = i === n - 2;
    for (let k = 0; k < len; k++) {
      const t = k / len, x = Math.round(a.x + dx * t - cx), y = Math.round(a.y + dy * t - cy), w = Math.round(widths[i] + (widths[i + 1] - widths[i]) * t), h = w >> 1, fork = last && k >= len - 2 && w >= 3;
      if (pass === 0) { ctx.fillStyle = INK; if (steep) ctx.fillRect(x - h - 1, y - 1, w + 2, 3); else ctx.fillRect(x - 1, y - h - 1, 3, w + 2); continue; }
      const body = PINK[lit ? 2 : 1], crest = PINK[lit ? 3 : 1], under = PINK[lit ? 1 : 0];
      if (steep) { const fr = face > 0 ? x - h + w - 1 : x - h, bk = face > 0 ? x - h : x - h + w - 1; ctx.fillStyle = body; ctx.fillRect(x - h, y, w, 1); ctx.fillStyle = crest; ctx.fillRect(fr, y, 1, 1); ctx.fillStyle = under; ctx.fillRect(bk, y, 1, 1); if (fork) { ctx.fillStyle = INK; ctx.fillRect(x - h + (w >> 1), y, 1, 1); } }
      else { ctx.fillStyle = body; ctx.fillRect(x, y - h, 1, w); ctx.fillStyle = crest; ctx.fillRect(x, y - h, 1, 1); ctx.fillStyle = under; ctx.fillRect(x, y - h + w - 1, 1, 1); if (fork) { ctx.fillStyle = INK; ctx.fillRect(x, y - h + (w >> 1), 1, 1); } }
    }
  }
}
// a bar of iron from (x0, y0) to (x1, y1), two pixels thick, its colour its heat
function bar(ctx, x0, y0, x1, y1, h, clipY = 1e9) {
  const [hot, edge] = heatCol(h), n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
  for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); if (y > clipY) continue; ctx.fillStyle = INK; ctx.fillRect(x - 1, y - 1, 3, 3); }
  for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); if (y > clipY) continue; ctx.fillStyle = i > n * 0.35 ? hot : edge; ctx.fillRect(x, y - 1, 1, 2); }
}
// hard dithered glow discs (the way src/fx.js draws a flame's light), cached per size and colour
const discs = new Map();
function glow(ctx, x, y, R, c0, c1) {
  const key = R + c0 + c1 + ((x + y) & 1); let c = discs.get(key);
  if (!c) { const S = R * 2 + 1; c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), par = (x + y) & 1; for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const d = Math.hypot(i - R, j - R) / R; if (d > 1 || ((i + j + par) & 1)) continue; g.fillStyle = d < 0.5 ? c0 : c1; g.fillRect(i, j, 1, 1); } discs.set(key, c); }
  ctx.drawImage(c, Math.round(x) - R, Math.round(y) - R);
}
function drawSmith(ctx, e, cx, cy) {
  if (!need('folk_smith') || e.sx === undefined) return;
  const C = clipOf('folk_smith', 'homunculus', e.clip); if (!C) return;
  const fname = C.frames[e.f], F = frameMeta('folk_smith', fname), flip = e.face < 0, X = (v) => e.sx + (flip ? -v : v), x0 = e.x0;
  // the forge's fire: the coals breathe with the bellows
  const pumpLow = e.clip === 'pump' && F.hand && F.hand[1] > -44, cxl = x0 + SMITHY.coals[0];
  smith.x = cxl; smith.y = e.y + SMITHY.coals[1];
  drawFire(ctx, smith, cx, cy, pumpLow ? 0.28 : 0);
  const fl = ((G.tick >> 3) + (pumpLow ? 2 : 0)) % 5;
  ctx.globalCompositeOperation = 'lighter'; glow(ctx, cxl - cx, e.y - 27 - cy, 12 + (pumpLow ? 3 : 0) + (fl === 0 ? 1 : 0), '#7a2a0c', '#3c1206'); ctx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 7; i++) { const b = ((G.tick >> 2) + i * 5) % 9; ctx.fillStyle = b < 2 || pumpLow ? '#ffd850' : b < 5 ? '#ff9a28' : '#c83a0c'; ctx.fillRect(Math.round(cxl - 9 + i * 3 - cx), Math.round(e.y - 27 - (i & 1) - cy), 2, 1); }
  // the bellows breathe under his hand, and the lever he hauls on
  draw(ctx, 'folk_smith', 'bellows_' + (pumpLow ? 2 : e.clip === 'pump' ? 1 : 0), x0 + SMITHY.bellows[0] - cx, e.y + SMITHY.bellows[1] - cy);
  { const pv = [x0 + SMITHY.lever[0], e.y + SMITHY.lever[1]], hd = e.clip === 'pump' && F.hand ? [X(F.hand[0]), e.y + F.hand[1]] : [pv[0] + 72, pv[1] + 18];
    { const k = [pv[0] + (hd[0] - pv[0]) * 0.3, pv[1] + (hd[1] - pv[1]) * 0.3], bt = [x0 + SMITHY.bellows[0] - 12, e.y + SMITHY.bellows[1] - (pumpLow ? 3 : 6)]; ctx.fillStyle = '#4f4e62'; for (let y = Math.round(k[1]); y < bt[1]; y += 2) ctx.fillRect(Math.round(k[0] + (bt[0] - k[0]) * ((y - k[1]) / Math.max(1, bt[1] - k[1])) - cx), y - cy, 1, 1); }
    ctx.fillStyle = '#3a2418'; const n = Math.ceil(Math.hypot(hd[0] - pv[0], hd[1] - pv[1])); for (let i = 0; i <= n; i++) { const t = i / n; ctx.fillRect(Math.round(pv[0] + (hd[0] - pv[0]) * t - cx), Math.round(pv[1] + (hd[1] - pv[1]) * t - cy), 2, 2); }
    ctx.fillStyle = '#6c4a2a'; ctx.fillRect(Math.round(pv[0] - cx) - 1, Math.round(pv[1] - cy) - 1, 3, 3); }
  // the bar in the coals, the finished pieces on the rack, the hammer at rest on the anvil
  if (e.bar === 'coals') bar(ctx, cxl - 6 - cx, e.y - 28 - cy, cxl + 6 - cx, e.y - 28 - cy, e.heat);
  for (let i = 0; i < e.racked; i++) { const hx = x0 + SMITHY.hooks[0] - 6 + i * 5 - cx, hy = e.y + SMITHY.hooks[1] - cy; ctx.fillStyle = INK; ctx.fillRect(hx - 1, hy, 3, 14); ctx.fillStyle = '#6c6b80'; ctx.fillRect(hx, hy + 1, 1, 12); }
  if (!e.hammer && !F.hammer) draw(ctx, 'folk_smith', 'hammer_rest', x0 + SMITHY.anvilTop[0] + 2 - cx, e.y + SMITHY.anvilTop[1] - 2 - cy);
  // the scarf's tails behind him, then him, then the iron in his tongs
  if (F.scarf) { const ax = X(F.scarf[0]), ay = e.y + F.scarf[1];
    if (!e.scarf.length || Math.abs(e.scarf[0].x - ax) > 20) { e.scarf = TAIL_A.map((_, i) => ({ x: ax - e.face * i, y: ay + i * 2.6, px: ax - e.face * i, py: ay + i * 2.6 })); e.scarf2 = TAIL_B.map((_, i) => ({ x: ax - e.face * (i + 1), y: ay + 2 + i * 2.6, px: ax - e.face * (i + 1), py: ay + 2 + i * 2.6 })); }
    if (e.lastT !== G.tick) { e.lastT = G.tick; tail(e.scarf, e, ax, ay, F.scarf[0]); tail(e.scarf2, e, ax - e.face, ay + 2, F.scarf[0] - 1); }
    drawTail(ctx, e.scarf2, TAIL_B, cx, cy, e.face); drawTail(ctx, e.scarf, TAIL_A, cx, cy, e.face); }
  draw(ctx, 'folk_smith', fname, e.sx - cx, e.y - cy, flip);
  if (e.bar === 'held' && F.bar) { const b = F.bar; bar(ctx, X(b[0]) - cx, e.y + b[1] - cy, X(b[2]) - cx, e.y + b[3] - cy, e.heat, e.clip === 'quench' ? e.y + SMITHY.water[1] - cy : 1e9); if (e.heat > 0.5) { ctx.globalCompositeOperation = 'lighter'; glow(ctx, X((b[0] + b[2]) / 2) - cx, e.y + (b[1] + b[3]) / 2 - cy, 6, '#5a2208', '#2a0c04'); ctx.globalCompositeOperation = 'source-over'; } }
}

// ---------------------------------------------------------------- the town's air: sparks, steam, chimney smoke
let lastRoom = null;
export function townTick() {
  const r = G.room; if (G.roomId !== lastRoom) { lastRoom = G.roomId; townReset(); } if (!r || !r.town) return;
  for (const s of fx.sparks) { s.t++; s.x += s.vx; s.y += s.vy; s.vy += 0.16; s.vx *= 0.97; if (s.y > G.rh - 2 * 16) { s.y = G.rh - 2 * 16; s.vy *= -0.3; s.vx *= 0.5; } }
  fx.sparks = fx.sparks.filter((s) => s.t < s.life);
  for (const m of [...fx.steam, ...fx.smoke]) { m.t++; m.x += m.vx; m.y += m.vy; m.vy *= 0.992; m.vx += 0.004; m.s += 0.022; }
  fx.steam = fx.steam.filter((m) => m.t < m.life); fx.smoke = fx.smoke.filter((m) => m.t < m.life);
  const sm = (G.art && G.art.smoke) || []; sm.forEach(([x, y], i) => { if ((G.tick + i * 37) % 46 === 0) fx.smoke.push({ x: x + rnd(-1, 1), y, vx: rnd(0.05, 0.25), vy: rnd(-0.45, -0.3), s: 0, t: 0, life: irnd(160, 240) }); });
}
export function townReset() { fx.sparks.length = 0; fx.steam.length = 0; fx.smoke.length = 0; }
const puff = (ctx, m, cx, cy) => { const si = Math.min(3, Math.floor(m.s)), st = Math.min(3, Math.floor((m.t / m.life) * 4)); draw(ctx, 'folk_smith', `steam_${si}_${st}`, m.x - cx, m.y - cy); };
// behind the folk: chimney smoke (it rises behind the roofs' fronts, so it is drawn early and faint)
export function drawTownBack(ctx, cx, cy) {
  const r = G.room; if (!r || !r.town || !fx.smoke.length || !need('folk_smith')) return;
  ctx.globalAlpha = 0.55; for (const m of fx.smoke) puff(ctx, m, cx, cy); ctx.globalAlpha = 1;
}
// in front of everything but the HUD: the steam, the sparks, the balloons
export function drawTownFront(ctx, cx, cy) {
  const r = G.room; if (!r) return;
  if (!r.town) { for (const e of G.ents) if (e.type === 'npc' && e.say) balloon(ctx, e, cx, cy); return; }   // Master Pell, in his reading room
  if (fx.steam.length && need('folk_smith')) for (const m of fx.steam) puff(ctx, m, cx, cy);
  for (const s of fx.sparks) { const k = s.t / s.life; ctx.fillStyle = k < 0.3 ? '#fff4c0' : k < 0.6 ? '#ffd850' : '#ff9a28'; ctx.fillRect(Math.round(s.x - cx), Math.round(s.y - cy), Math.abs(s.vx) > Math.abs(s.vy) ? 2 : 1, Math.abs(s.vx) > Math.abs(s.vy) ? 1 : 2); }
  for (const e of G.ents) if (e.type === 'folk' && e.say) balloon(ctx, e, cx, cy);
}
// what they say: a dark slip well over the head, a gold hairline along its top, the words in the reading face; it leaves
// after a while. It hangs where it was said (say() keeps the place), a head and more above the TRADE prompt, and
// nothing moves it: not the prompt, not a sign being read, not Lord Straker walking under or over it.
const BALLOON = 96;   // its tail's point, px over the speaker's feet (the prompt's head is at 86)
function balloon(ctx, e, cx, cy) {
  const s = e.say;
  if (!s.lines) { s.lines = wrap(sentence(s.text), 156, readW); s.w = Math.max(...s.lines.map(readW)) + 14; s.h = s.lines.length * 11 + 5; }
  const lines = s.lines, w = s.w, h = s.h, ax = s.x ?? e.x, x = Math.round(ax - cx - w / 2), y = Math.max(4, Math.round((s.y ?? e.y) - cy - BALLOON - 4 - h - (e.smith ? 4 : 0)));
  const X = x, R = (col, rx, ry, rw, rh) => { ctx.fillStyle = col; ctx.fillRect(rx, ry, rw, rh); };
  R('#140d1f', X + 1, y - 1, w - 2, h + 2); R('#140d1f', X, y, w, h); R('#0a0814', X + 1, y, w - 2, h); R('#110e20', X + 1, y + 1, w - 2, 1);
  R('#6e4312', X + 3, y, w - 6, 1); R('#d9a633', X + 3, y, (w - 6) >> 1, 1); R('#3b2010', X + 3, y + h - 1, w - 6, 1);
  const tx = Math.max(X + 5, Math.min(X + w - 7, Math.round(ax - cx))); R('#140d1f', tx - 3, y + h, 7, 1); R('#0a0814', tx - 2, y + h - 1, 5, 2); R('#140d1f', tx - 2, y + h + 1, 5, 1); R('#0a0814', tx - 1, y + h + 1, 3, 1); R('#140d1f', tx - 1, y + h + 2, 3, 1); R('#0a0814', tx, y + h + 2, 1, 1); R('#140d1f', tx, y + h + 3, 1, 1);
  lines.forEach((l, i) => read(ctx, l, X + 7, y + 4 + i * 11, '#ecebd2'));
}

export function updateFolk(e) { if (e.say && ++e.say.t > e.say.life) e.say = null; if (e.smith) updateSmith(e); else updatePerson(e); }
export function drawFolk(ctx, e, cx, cy) {
  if (e.smith) { drawSmith(ctx, e, cx, cy); return; }
  if (!need('folk_town')) return;
  const C = clipOf('folk_town', e.who, e.clip || 'idle'); if (!C) return;
  const F = frameMeta('folk_town', C.frames[e.f || 0]);
  draw(ctx, 'folk_town', C.frames[e.f || 0], e.x - cx, e.y - cy, (e.face || 1) < 0);
  if (F.glow) { const gx = e.x + ((e.face || 1) < 0 ? -F.glow[0] : F.glow[0]), gy = e.y + F.glow[1]; ctx.globalCompositeOperation = 'lighter'; glow(ctx, gx - cx, gy - cy, e.who === 'lily' ? 7 : 9, e.who === 'lily' ? '#4a2a6a' : '#5a3410', e.who === 'lily' ? '#20142e' : '#2a1606'); ctx.globalCompositeOperation = 'source-over'; }
}
