// The end of the journey: what follows Velscour. When the Dark Lord is down, his soul taken and the line over his sword
// read, and the throne room has been quiet a moment, the world closes into the title's night and four short pages follow,
// each in the game's own pixels on the HUD canvas (nothing blended: every fade is an ordered screen):
//   the tale     what became of Velscour, Bellmourn and Phobos, a few lines of prose that come up out of the dark
//   the ledger   the journey in figures: its time, his level, the lords slain, relics, the map, what he found, killed, lost
//   the roll     the credits, rising through the fog: who made it, the lords of the castle and the city, the score
//   the choice   walk on in Velscour (the castle is his to clear), or go back to the title
// The journey is marked `cleared` (the title gives it a crown), once; the ending plays once a journey. `?ending` shows it
// at once, for trying it (a journey that has not slain Velscour is not marked).
import { G, storeSave } from './state.js';
import { veil, screen, canvasOf } from './assets.js';
import { text, textW, title, titleW, read, readW, wrap, sentence } from './font.js';
import { pressed, held, taps, lastDevice, label } from './input.js';
import { ROOMS } from './rooms.js';
import { AREA } from './castle.js';
import { BOSSES } from './bosses/index.js';
import { PIC } from './title.js';
import { sfx } from './audio.js';
import { keptBy, allKept } from './relics.js';
import { ALL_IDS } from './gear.js';

const NIGHT = '#04030c', INK = '#140d1f', SKY1 = '#080818', MOON = '#fffbe6', DIM = '#8f98b5', FAINT = '#5a5f82', PLATE = '#3a2c55', PURPLE = '#9a57d8';
const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'];
// who made it (the owner's to change)
const MAKER = 'AGILANCER';
// the tale: one paragraph a page-turn, in the game's capitals (set as prose by sentence())
const TALE = [
  'THE FIRE IS OUT IN VELSCOUR. THE SWORD STANDS IN THE DAIS WHERE HE SET IT, AND NOTHING HAS COME TO TAKE IT UP.',
  'AT MIDNIGHT THE BELL OF BELLMOURN DID NOT RING. IN ALL THE CASTLE NOT ONE OF THE DEAD TURNED ITS HEAD.',
  'IN PHOBOS THEY LEFT THE GATES OPEN TILL MORNING. NOBODY ASKED WHO HAD OPENED THEM.',
  'LORD STRAKER CAME DOWN THE VESPER ROAD AT FIRST LIGHT, HIS SCARF THE ONLY COLOUR ON IT.',
];
const CLOSE = 48, LINE_IN = 28, PARA = 150, ROLL = 0.42;

// ---- the watch: the ending begins in the Throne Spire's arena once Velscour has fallen (his own module's death or the
// alternate lord's: whichever stands there), the soul is taken and nothing is being said or shown for two seconds.
const W = { room: null, since: 0, calm: 0 };
export function watchEnding() {
  const s = G.save, r = G.room;
  if (G.ending || !s || s.cleared || !r || r.area !== 'spire' || r.kind !== 'boss' || !(s.bosses && s.bosses.spire)) { W.since = W.calm = 0; return; }
  if (W.room !== G.roomId) { W.room = G.roomId; W.since = W.calm = 0; }
  W.since++;
  const p = G.player, quiet = p && !p.dead && p.onGround && !G.msg && !G.banner && !G.note && !G.got && !G.get && !G.orb && !G.cut && !G.menu && !G.shop && !G.warpSel;
  W.calm = quiet ? W.calm + 1 : 0;
  if (W.since > 600 && W.calm > 120) beginEnding();
}

let SCORE = null;   // the soundtrack's titles, for the roll (assets/music/music_manifest.json; left out if it will not come)
export function beginEnding() {
  const s = G.save;
  if (s.bosses && s.bosses.spire && !s.cleared) { s.cleared = { time: s.time, lvl: s.lvl, at: Date.now() }; s.clears = (s.clears || 0) + 1; storeSave(); }
  G.ending = { st: 'close', t: 0, tale: null, rows: ledger(s), roll: null, y: 0, sel: 0, hot: [] };
  if (G.player) { G.player.vx = 0; G.player.atk = null; }
  if (!SCORE) fetch('assets/music/music_manifest.json').then((r) => (r.ok ? r.json() : null)).then((m) => { if (m && m.tracks) SCORE = m.tracks.map((t) => t.title).filter(Boolean); }).catch(() => {});
}

// ---- the ledger: the journey in figures (the same counts the book keeps)
const clock = (t) => { const S = Math.floor(t / 60), h = Math.floor(S / 3600), m = Math.floor(S / 60) % 60, sec = S % 60; return [h, m, sec].map((v) => String(v).padStart(2, '0')).join(':'); };
function explored(s) {
  let seen = 0, total = 0;
  for (const r of Object.values(ROOMS)) { if (r.mapX === undefined || r.mapX === null) continue; for (let j = 0; j < (r.mapH || 0); j++) for (let i = 0; i < (r.mapW || 0); i++) { total++; if (s.seen && s.seen[r.mapX + i + ',' + (r.mapY + j)]) seen++; } }
  return total ? Math.round((seen / total) * 100) + '%' : '-';
}
const lords = () => Object.values(BOSSES).filter((b) => b && b.area);
export function ledger(s) {
  const L = lords(), down = L.filter((b) => s.bosses && s.bosses[b.area]).length;
  const found = (s.weapons || []).length + (s.items || []).length + (s.spells || []).length + (s.fams || []).length, all = ALL_IDS.length;
  return [
    ['TIME', clock(s.time || 0)],
    ['LEVEL', String(s.lvl)],
    ['LORDS SLAIN', down + ' / ' + L.length],
    ['RELICS', keptBy(s).length + ' / ' + allKept().length],
    ['EXPLORED', explored(s)],
    ['THINGS FOUND', found + ' / ' + all],
    ['FOES SLAIN', String(s.kills || 0)],
    ['FALLEN', String(s.deaths || 0)],
  ];
}

// ---- the roll: what rises through the fog, top to bottom (y is each line's top, from the head of the roll)
const landOf = (b) => (AREA[b.area] && AREA[b.area].name) || (b.field && ROOMS[b.field.room] && ROOMS[b.field.room].name) || '';
function buildRoll() {
  const s = G.save, out = []; let y = 0;
  const add = (k, v, h, o = {}) => { out.push({ k, v, y, ...o }); y += h; }, gap = (h = 26) => { y += h; };
  add('logo', null, PIC.logo_s ? PIC.logo_s.height + 18 : 30);
  add('head', 'A GAME BY', 13); add('big', MAKER, 16); gap();
  add('head', 'THE JOURNEY OF', 13); add('big', s.name || 'STRAKER', 16); add('note', 'AS LORD STRAKER', 13); gap();
  add('head', 'THE LORDS OF VELSCOUR AND PHOBOS', 17);
  for (const b of lords()) { const slain = !!(s.bosses && s.bosses[b.area]); add('lord', b.name, 12, { slain }); add('land', landOf(b).toUpperCase(), 13, { slain }); }
  gap();
  if (SCORE && SCORE.length) { add('head', 'THE SCORE', 17); for (const t of SCORE) add('track', t, 12); gap(); }
  add('head', 'THE DOORS TURN ON', 13); add('note', 'THREE.JS', 13); gap(40);
  add('thanks', 'Thank you for playing', 16);
  return { lines: out, h: y };
}

// where the thanks rides (its top), and where it comes to rest: over the middle, with the two choices under it
const thanksY = (E) => G.vh - E.y + E.roll.h - 16;
const rest = () => Math.min(Math.round(G.vh * 0.45), G.vh - 66 - ((G.safe && G.safe.b) || 0));
// ---- input: any of the game's keys, a pad button or a finger goes on; hold jump or attack and the roll runs fast
const go = () => pressed.jump || pressed.attack || pressed.menu || pressed.attack2 || taps.length > 0;
export function updateEnding() {
  const E = G.ending; E.t++;
  if (E.st === 'close') { if (E.t >= CLOSE) { E.st = 'tale'; E.t = 0; sfx('toll'); } return; }
  if (E.st === 'tale') {
    const done = TALE.length * PARA + 40;
    if (go()) { if (E.t < done) E.t = done; else { E.st = 'ledger'; E.t = 0; sfx('tick'); } }
    return;
  }
  if (E.st === 'ledger') { if (E.t > 30 && go()) { E.st = 'roll'; E.t = 0; E.roll = buildRoll(); E.y = 0; sfx('tick'); } return; }
  if (E.st === 'roll') {
    const fast = held.jump || held.attack || (taps.length > 0) ? 5 : 1; E.y += ROLL * fast;
    if (pressed.menu || thanksY(E) <= rest()) { E.st = 'choice'; E.t = 0; E.sel = 0; E.y = G.vh + E.roll.h - 16 - rest(); }
    return;
  }
  if (E.st === 'choice') {
    if (E.t < 20) return;
    for (const tp of taps) for (const h of E.hot) if (tp.x >= h.x && tp.x < h.x + h.w && tp.y >= h.y && tp.y < h.y + h.h) return choose(h.i);
    if (pressed.up || pressed.down || pressed.left || pressed.right) { E.sel ^= 1; sfx('tick'); }
    if (pressed.jump || pressed.attack || pressed.menu) choose(E.sel);
    return;
  }
  if (E.st === 'leave') { if (E.t > 22) { storeSave(); location.href = location.pathname + (new URLSearchParams(location.search).get('lords') === 'vespers' ? '?lords=vespers' : ''); } }
}
function choose(i) {
  const E = G.ending; sfx('ok');
  if (i === 0) { G.ending = null; G.fade = 1; storeSave(); return; }   // he stands in the throne room again; the screen opens on it
  E.st = 'leave'; E.t = 0;
}

// ---- drawing
const DIAMOND = ['..5..', '.545.', '54p45', '.424.', '..2..'], DP = { 5: GOLD[5], 4: GOLD[4], 2: GOLD[2], p: PURPLE };
const gem = (ctx, x, y) => DIAMOND.forEach((r, j) => { for (let i = 0; i < 5; i++) if (DP[r[i]]) { ctx.fillStyle = DP[r[i]]; ctx.fillRect(x + i, y + j, 1, 1); } });
// a line of words come up out of the dark: drawn on its own little canvas, then all but `level` of every 16 of its
// pixels cut away by an ordered screen
let ink = null;
function inked(ctx, w, h, x, y, level, paint) {
  if (level <= 0) return; if (level >= 16) { paint(ctx, x, y); return; }
  ink = ink || canvasOf(1, 1); if (ink.width < w || ink.height < h) { ink.width = Math.max(ink.width, w); ink.height = Math.max(ink.height, h); }
  const c = ink.getContext('2d'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, ink.width, ink.height); paint(c, 0, 0);
  c.globalCompositeOperation = 'destination-out'; c.fillStyle = screen('#000', 16 - level); c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over';
  ctx.drawImage(ink, 0, 0, w, h, Math.round(x), Math.round(y), w, h);
}
// the title's night: its sky, the cold light, and fog drifting in bands (assets/title/)
function night(ctx, t, my, glow = true) {
  const vw = G.vw, vh = G.vh; ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, vw, vh);
  veil(ctx, 0, my - 70, vw, 150, SKY1, 8); veil(ctx, 0, my - 36, vw, 84, SKY1, 16);
  const fog = (n, x, y) => { const im = PIC[n]; if (!im) return; const iw = im.width; let sx = (((Math.round(x) % iw) + iw) % iw) - iw; for (; sx < vw; sx += iw) ctx.drawImage(im, sx, Math.round(y)); };
  const bob = (k, ph) => Math.round(Math.sin(t / k + ph) * 3);
  fog('fog_far', -t * 0.03, my - 104 + bob(260, 0)); fog('fog_far', 190 + t * 0.022, my - 4 + bob(310, 2));
  if (glow && PIC.glow) ctx.drawImage(PIC.glow, (vw >> 1) - 224, my - 126);
  fog('fog_mid', t * 0.06, my - 70 + bob(200, 1)); fog('fog_mid', 260 - t * 0.045, my + 18 + bob(240, 4));
  if (PIC.fog_near) { const fy = vh - 40 + bob(220, 2); fog('fog_near', -t * 0.1, fy); ctx.fillStyle = '#2a3560'; ctx.fillRect(0, fy + PIC.fog_near.height, vw, vh); }
}
const hint = (s) => (lastDevice === 'touch' ? 'TAP' : label('jump')) + ' TO ' + s;
const plate = (ctx, x, y, w, h, on) => { ctx.fillStyle = INK; ctx.fillRect(x, y, w, h); ctx.fillStyle = on ? GOLD[3] : PLATE; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y + h - 1, w, 1); ctx.fillRect(x, y, 1, h); ctx.fillRect(x + w - 1, y, 1, h); };

export function drawEnding(ctx) {
  const E = G.ending, vw = G.vw, vh = G.vh, cx = vw >> 1, safe = G.safe || { l: 0, r: 0, t: 0, b: 0 }, gt = G.tick;
  if (E.st === 'close') { veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, Math.ceil((E.t / (CLOSE - 8)) * 16))); return; }
  night(ctx, gt, Math.round(vh * 0.42), E.st === 'tale' || E.st === 'ledger');
  if (E.st === 'tale') {
    const mw = Math.min(300, vw - 40 - safe.l - safe.r), paras = TALE.map((s) => wrap(sentence(s), mw, readW));
    const lines = paras.reduce((n, p) => n + p.length, 0), h = lines * 11 + (paras.length - 1) * 8;
    let y = Math.max(safe.t + 10, ((vh - h) >> 1) - 8);
    paras.forEach((p, k) => { const at = k * PARA;
      p.forEach((ln, j) => { const lv = Math.min(16, Math.floor(((E.t - at - j * 10) / LINE_IN) * 16)), w = readW(ln) + 2;
        inked(ctx, w, 13, cx - (w >> 1), y, lv, (c, x, yy) => read(c, ln, x, yy, k === TALE.length - 1 ? GOLD[4] : MOON)); y += 11; });
      y += 8; });
    if (E.t > TALE.length * PARA + 40 && (gt >> 5) & 1) text(ctx, hint('GO ON'), cx, vh - 14 - safe.b, DIM, { align: 0.5 });
    return;
  }
  if (E.st === 'ledger') {
    const lv = (d) => Math.min(16, Math.floor(((E.t - d) / 20) * 16)), name = (G.save.name || 'STRAKER').toUpperCase();
    const pw = Math.min(260, vw - 24), rows = E.rows, ph = 26 + rows.length * 12, total = 34 + ph, y0 = Math.max(safe.t + 6, ((vh - total) >> 1) - 6), px = cx - (pw >> 1);
    const head = 'The Bell is Silent', hw = titleW(head) + 2;
    inked(ctx, hw, 14, cx - (hw >> 1), y0, lv(0), (c, x, y) => title(c, head, x, y, GOLD[4]));
    const sub = 'THE JOURNEY OF ' + name, sw = textW(sub) + 2; inked(ctx, sw, 10, cx - (sw >> 1), y0 + 16, lv(8), (c, x, y) => text(c, sub, x, y, DIM));
    if (lv(14) >= 16) {
      plate(ctx, px, y0 + 30, pw, ph, false); gem(ctx, cx - 2, y0 + 28);
      rows.forEach(([k, v], i) => { const y = y0 + 42 + i * 12; if (E.t < 22 + i * 5) return;
        text(ctx, k, px + 14, y, DIM); text(ctx, v, px + pw - 14, y, i === 2 ? GOLD[4] : MOON, { align: 1 });
        ctx.fillStyle = PLATE; for (let x = px + 18 + textW(k); x < px + pw - 18 - textW(v); x += 3) ctx.fillRect(x, y + 6, 1, 1); });   // a dotted leader from the figure's name to it
    }
    if (E.t > 60 && (gt >> 5) & 1) text(ctx, hint('GO ON'), cx, vh - 13 - safe.b, DIM, { align: 0.5 });
    return;
  }
  if (E.st === 'roll' || E.st === 'choice' || E.st === 'leave') {
    const R = E.roll, top = vh - E.y;
    for (const l of R.lines) {
      const y = Math.round(top + l.y); if (y < -80 || y > vh + 4) continue;
      if (l.k === 'logo') { if (PIC.logo_s) ctx.drawImage(PIC.logo_s, cx - (PIC.logo_s.width >> 1), y); }
      else if (l.k === 'head') text(ctx, l.v, cx, y, DIM, { align: 0.5 });
      else if (l.k === 'big') title(ctx, l.v, cx, y, GOLD[4], { align: 0.5 });
      else if (l.k === 'note') text(ctx, l.v, cx, y, FAINT, { align: 0.5 });
      else if (l.k === 'lord') title(ctx, l.v, cx, y, l.slain ? GOLD[4] : DIM, { align: 0.5 });
      else if (l.k === 'land') text(ctx, l.v, cx, y, l.slain ? MOON : DIM, { align: 0.5 });
      else if (l.k === 'track') read(ctx, l.v, cx, y, GOLD[3], { align: 0.5 });
      else if (l.k === 'thanks') { title(ctx, l.v, cx, y, GOLD[5], { align: 0.5 }); const w = titleW(l.v); gem(ctx, cx - (w >> 1) - 12, y + 4); gem(ctx, cx + (w >> 1) + 7, y + 4); }
    }
    if (E.st === 'roll') { if ((gt >> 5) & 1) text(ctx, lastDevice === 'touch' ? 'HOLD TO HURRY' : 'HOLD ' + label('jump') + ' TO HURRY', vw - 8 - safe.r, vh - 12 - safe.b, FAINT, { align: 1 }); return; }
    // the choice, under the thanks
    const opts = ['Walk on in Velscour', 'Return to the Title'], y0 = Math.round(top + R.h + 12), lv = Math.min(16, Math.floor((E.t / 20) * 16)); E.hot = [];
    opts.forEach((s, i) => { const y = y0 + i * 17, w = titleW(s) + 2, on = i === E.sel;
      inked(ctx, w, 14, cx - (w >> 1), y, lv, (c, x, yy) => title(c, s, x, yy, on ? GOLD[4] : DIM));
      if (on && lv >= 16) { const b = (gt >> 4) & 1; gem(ctx, cx - (w >> 1) - 13 - b, y + 4); gem(ctx, cx + (w >> 1) + 8 + b, y + 4); }
      E.hot.push({ x: cx - 110, y: y - 3, w: 220, h: 17, i }); });
    if (E.st === 'leave') veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, E.t));
  }
}
