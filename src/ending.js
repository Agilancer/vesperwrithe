// The end of the journey: what follows Velscour. When the Dark Lord is down, his soul taken and the last word said over
// him, and the throne room has been quiet a moment, the world closes into the title's night and this follows,
// each in the game's own pixels on the HUD canvas (nothing blended: every fade is an ordered screen):
//   the tale     what became of Velscour, Bellmourn and Phobos, a few lines of prose that come up out of the dark
//   the dawn     Bellmourn by daylight, and Stevie the Stronger: a scene of its own (src/dawn.js), and the night comes back after it
//   the ledger   the journey in figures: its time, his level, the lords slain, relics, the map, what he found, killed, lost
//   the credits  black bars close in like a film's; each credit is a card in the fog, come up out of the dark and gone
//                back into it: who it is for in the reading face, the name in gold blackletter over a rule drawn out
//                from its middle, a sheen across the gold; embers rise through the light behind them
//                The last two are who the game is for, and a picture of the three of them (the pack `family`,
//                tools/art/family.mjs), grey till the sun comes up in it. MENU skips to these two, and only then past them
//   the last word  somebody who has not quite gone (STING)
//   the choice   walk on in Velscour (the castle is his to clear), or go back to the title
// The journey is marked `cleared` (the title gives it a crown), once; the ending plays once a journey. `?ending` shows it
// at once, for trying it (a journey that has not slain Velscour is not marked); `?ending=credits` goes straight to the cards,
// `?ending=family` to the last two of them, `?ending=dawn` to the morning.
import { teach } from './magic.js';
import { G, storeSave, writeJourney } from './state.js';
import { veil, screen, canvasOf, need, draw, atlasMeta } from './assets.js';
import { text, textW, title, titleW, read, readW, wrap, sentence } from './font.js';
import { pressed, taps, lastDevice, label } from './input.js';
import { ROOMS } from './rooms.js';
import { BOSSES } from './bosses/index.js';
import { PIC, endNight } from './title.js';
import { sfx, speak } from './audio.js';
import { keptBy, allKept } from './relics.js';
import { ALL_IDS } from './gear.js';
import { PORTENTS, WAKE, codexShare } from './lore.js';
import { dawn } from './dawn.js';

const NIGHT = '#04030c', INK = '#140d1f', SKY1 = '#080818', MOON = '#fffbe6', DIM = '#8f98b5', FAINT = '#5a5f82', PLATE = '#3a2c55', PURPLE = '#9a57d8';
const GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'];
// the credits, the owner's own words: what each did, then who (the first card stands under the name of the game)
const CARDS = [
  ['A game by', 'Blastorama Gaming'],
  ['Set in the Velscour Universe created by', 'Jamie Herrington'],
  ['Produced, Directed, and Curated by', 'Jamie Herrington'],
  ['Concept, Story, Prompts, and Asset Management by', 'Jamie Herrington'],
  ['All visual assets created in Javascript by', 'Claude Code and ChatGPT'],
  ['Sound Track and QA Testing by', 'Google Gemini'],
  ['Manual QA Testing by', 'Jamie Herrington'],
  ['Manual Attack Animation Rigging by', 'Jamie Herrington'],
  { role: 'Made with love, for', names: [['Stevie the Stronger', 'star'], ['Lily Belle the Veiled', 'crystal']], line: 'The light at the end of the Vesper Road.' },
  { family: 'Home' },
], GIVEN = CARDS.length - 2;   // (from here on it is not the credits any more)
// the tale: one paragraph a page-turn, in the game's capitals (set as prose by sentence())
// (the crown, then the bell, the city's gates, the Long Library's ledger, and Straker out of the mist: and the scene takes it up there)
const TALE = [
  'THE FIRE IS OUT IN VELSCOUR. A VERY SMALL CROWN LIES ON THE DAIS WHERE IT ROLLED, AND NOTHING HAS COME TO PICK IT UP.',
  'AT MIDNIGHT THE BELL OF BELLMOURN DID NOT RING. IN ALL THE CASTLE NOT ONE OF THE DEAD TURNED ITS HEAD.',
  'IN PHOBOS THEY LEFT THE GATES OPEN TILL MORNING, AND THE PENNYLESS, THE QUIET WATCH AND THE ASHWARDENS WALKED OUT INTO THE FIRST LIGHT.',
  'IN THE LONG LIBRARY MASTER ALDRIC PELL WROTE ONE LAST LINE IN THE LEDGER, BLOTTED IT, AND CLOSED THE BOOK.',
  'LORD STRAKER CAME OUT OF THE MIST ON THE VESPER ROAD AT FIRST LIGHT, HIS SCARF THE ONLY COLOUR ON IT.',
];
// after the last card, in the dark: nothing that was ever written can be wholly unwritten
const STING = [['HAS EVERYBODY GONE?', 60], ['…GOOD.', 210], ['NOW, WHERE DID I PUT MY LEGS?', 330]], STING_END = 520;
const CLOSE = 48, LINE_IN = 28, PARA = 140;
// a card's time: the bars close first (BARS), then each card comes in, holds, goes, and the dark holds a beat between
const BARS = 70, IN = 40, HOLD = 230, OUT = 34, GAP = 30, CARD = IN + HOLD + OUT + GAP, FIRST = 90;   // the first holds the longer
const SUNUP = 100, UP = 150, lenOf = (i) => (CARDS[i].family ? 1300 : CARDS[i].names ? CARD + 200 : CARD + (i ? 0 : FIRST));   // the picture: when the sun starts up in it, and how long it takes

// ---- the watch: the ending begins in the Throne Spire's arena once Velscour has fallen (his own module's death or the
// alternate lord's: whichever stands there), the soul is taken and nothing is being said or shown for two seconds.
const W = { room: null, since: 0, calm: 0 };
export function watchEnding() {
  const s = G.save, r = G.room;
  if (G.ending || G.trial || !s || s.cleared || !r || r.area !== 'spire' || r.kind !== 'boss' || !(s.bosses && s.bosses.spire)) { W.since = W.calm = 0; return; }
  if (W.room !== G.roomId) { W.room = G.roomId; W.since = W.calm = 0; }
  W.since++;
  const p = G.player, quiet = p && !p.dead && p.onGround && !G.msg && !G.banner && !G.note && !G.got && !G.get && !G.orb && !G.cine && !G.cut && !G.menu && !G.shop && !G.warpSel;
  W.calm = quiet ? W.calm + 1 : 0;
  if (W.since > 600 && W.calm > 120) beginEnding();
}

export function beginEnding(at) {
  const s = G.save;
  if (s.bosses && s.bosses.spire && !s.cleared) { s.cleared = { time: s.time, lvl: s.lvl, at: Date.now() }; s.clears = (s.clears || 0) + 1; s.crown = true; writeJourney(); }   // the crown on the title (src/title.js), written like a rest: a death after it takes back neither the crown nor Velscour's fall
  endNight(); G.ending = { st: 'close', t: 0, rows: ledger(s), ci: 0, ct: 0, motes: [], sel: 0, hot: [] };
  if (G.player) { G.player.vx = 0; G.player.atk = null; }
  if (at === 'credits') { G.ending.st = 'credits'; G.ending.t = 0; }
  if (at === 'family') { G.ending.st = 'credits'; G.ending.t = 0; G.ending.ci = GIVEN; }
  if (at === 'dawn') morning();
  if (at === 'sting') { G.ending.st = 'sting'; G.ending.t = 0; }
}
// the ending steps aside for the scene, and takes up again when it is over
function morning() { const E = G.ending; G.ending = null; dawn(() => { G.ending = E; E.st = 'ledger'; E.t = 0; }); }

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
    ['PORTENTS', ((s.codex && s.codex.portents.length) || 0) + ' / ' + Object.keys(PORTENTS).length],
    ['UNQUIET WAKE', ((s.codex && s.codex.wakes.length) || 0) + ' / ' + Object.keys(WAKE).length],
    ['CODEX', Math.round(codexShare(s) * 100) + '%'],
    ['FOES SLAIN', String(s.kills || 0)],
    ['FALLEN', String(s.deaths || 0)],
  ];
}

// ---- input: any of the game's keys, a pad button or a finger goes on (on a card: it goes the sooner)
const go = () => pressed.jump || pressed.attack || pressed.menu || pressed.attack2 || taps.length > 0;
export function updateEnding() {
  const E = G.ending; E.t++;
  if (E.st === 'close') { if (E.t >= CLOSE) { E.st = 'tale'; E.t = 0; sfx('toll'); } return; }
  if (E.st === 'tale') {
    const done = TALE.length * PARA + 40;
    if (go()) { if (E.t < done) E.t = done; else { sfx('tick'); morning(); } }
    return;
  }
  if (E.st === 'ledger') { if (E.t > 30 && go()) { E.st = 'credits'; E.t = 0; E.ci = 0; E.ct = 0; sfx('tick'); } return; }
  if (E.st !== 'close' && E.st !== 'tale') embers(E);
  if (E.st === 'credits') {
    const got = need('family'); if (E.t < BARS) return;
    if (CARDS[E.ci].family && !got && (E.wait = (E.wait || 0) + 1) < 600) return;   // the picture is still on its way; one that never comes is gone without
    const pic = !!CARDS[E.ci].family, len = pic && !got ? 1 : lenOf(E.ci); E.ct++;
    if (E.ci === 0 && E.ct === 14) sfx('toll');   // the bell, as the name of the game comes up
    if (go() && E.ct > IN && E.ct < len - OUT - GAP) E.ct = pic && E.ct < SUNUP + UP ? SUNUP + UP : len - OUT - GAP;   // pressed: this card goes now (and the sun in the picture is up before it does)
    if (pressed.menu) { E.ci = E.ci < GIVEN ? GIVEN : CARDS.length; E.ct = 0; }
    if (E.ct >= len) { E.ci++; E.ct = 0; }
    if (E.ci >= CARDS.length) { E.st = 'sting'; E.t = 0; }
    return;
  }
  if (E.st === 'sting') {   // a small voice, very thinly spread
    for (const [s, at] of STING) { const n = E.t - at; if (n > 0 && n % 5 === 0 && n / 1.6 < s.length) speak('v', s[Math.floor(n / 1.6)], 0, true); }
    if (E.t > STING_END || (E.t > 20 && go())) { E.st = 'choice'; E.t = 0; E.sel = 0; sfx('toll'); }
    return;
  }
  if (E.st === 'choice') {
    if (E.t < 70) return;
    for (const tp of taps) for (const h of E.hot) if (tp.x >= h.x && tp.x < h.x + h.w && tp.y >= h.y && tp.y < h.y + h.h) return choose(h.i);
    if (pressed.up || pressed.left) { E.sel = (E.sel + OPTS.length - 1) % OPTS.length; sfx('tick'); } else if (pressed.down || pressed.right) { E.sel = (E.sel + 1) % OPTS.length; sfx('tick'); }
    if (pressed.jump || pressed.attack || pressed.menu) choose(E.sel);
    return;
  }
  if (E.st === 'leave') { if (E.t > 22) { storeSave(); location.href = location.pathname + (new URLSearchParams(location.search).get('lords') === 'vespers' ? '?lords=vespers' : ''); } }
}
// embers: shapes of three to five pixels on the gold ramp, rising through the fog on a slow sway, flickering as they
// go and cooling down the ramp before they are gone
const SPARK = [['.#.', '###', '.#.'], ['##', '##'], ['#.', '##'], ['##.', '.##'], ['#', '#', '#']];
function embers(E) {
  const M = E.motes, vw = G.vw, vh = G.vh;
  const add = (y, t) => M.push({ x: Math.random() * vw, y, vy: -(0.3 + Math.random() * 0.6), ph: Math.random() * 6.3, sw: 0.2 + Math.random() * 0.5, k: Math.floor(Math.random() * SPARK.length), t, life: 520 + Math.floor(Math.random() * 380) });
  if (!E.seeded) { E.seeded = true; for (let i = 0; i < 40; i++) add(Math.random() * vh, Math.floor(Math.random() * 300)); }   // the air is already full of them
  if (M.length < 80 && Math.random() < 0.4) add(vh + 6, 0);
  for (const m of M) { m.t++; m.y += m.vy; m.x += Math.sin(m.t / 40 + m.ph) * m.sw; }
  E.motes = M.filter((m) => m.t < m.life && m.y > -8);
}
function drawEmbers(ctx, E) {
  for (const m of E.motes) {
    const a = m.t / m.life, flick = ((m.t + m.ph * 10) >> 3) & 1, c = a > 0.85 ? GOLD[1] : a > 0.6 ? GOLD[2] : flick ? GOLD[4] : a < 0.1 ? GOLD[5] : GOLD[3];
    ctx.fillStyle = c; const S = SPARK[m.k], x0 = Math.round(m.x), y0 = Math.round(m.y);
    S.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') ctx.fillRect(x0 + i, y0 + j, 1, 1); });
  }
}
// the way to what comes after (src/areas/inverted.js), told him once as he goes about the place when it is over
export const after = () => { const s = G.save; if (s && s.cleared && !G.trial && !G.practice && G.room && !['inverted', 'spire'].includes(G.room.area) && !(s.abil && s.abil.ph_twin)) teach('under', 'FAR BELOW, THE BLACK WATER UNDER THE DROWNED AQUEDUCT HAS GONE STILL. THERE ARE LAMPS LIT IN IT.'); };
const OPTS = ['Walk on in Velscour', 'Home to Bellmourn', 'Return to the Title'];
function choose(i) {
  const E = G.ending; sfx('ok');
  if (i === 0) { G.ending = null; G.fade = 1; storeSave(); return; }   // he stands in the throne room again; the screen opens on it
  if (i === 1) { G.ending = null; G.fade = 1; G.wantHome = true; storeSave(); return; }   // he wakes in Bellmourn at dawn (src/main.js), the town talking of it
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
// what goes either side of a name on the card that says who it is for: her star, and her crystal
const MARKS = { star: [['....5....', '....5....', '...454...', '...454...', '5554p4433', '...343...', '...342...', '....3....', '....2....'], { 5: GOLD[5], 4: GOLD[4], 3: GOLD[3], 2: GOLD[2], p: '#ffffff' }], crystal: [['...5...', '..465..', '..465..', '.34655.', '.34655.', '.33554.', '..2354.', '..234..', '...2...'], { 2: '#581466', 3: '#82248a', 4: '#ae46a8', 5: '#da86c8', 6: '#fffbe6' }] };
const mark = (ctx, k, x, y) => { const [R, P] = MARKS[k]; R.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (P[r[i]]) { ctx.fillStyle = P[r[i]]; ctx.fillRect(x + i, y + j, 1, 1); } }); };
const hint = (s) => (lastDevice === 'touch' ? 'TAP' : label('jump')) + ' TO ' + s;
const plate = (ctx, x, y, w, h, on) => { ctx.fillStyle = INK; ctx.fillRect(x, y, w, h); ctx.fillStyle = on ? GOLD[3] : PLATE; ctx.fillRect(x, y, w, 1); ctx.fillRect(x, y + h - 1, w, 1); ctx.fillRect(x, y, 1, h); ctx.fillRect(x + w - 1, y, 1, h); };

export function drawEnding(ctx) {
  const E = G.ending, vw = G.vw, vh = G.vh, cx = vw >> 1, safe = G.safe || { l: 0, r: 0, t: 0, b: 0 }, gt = G.tick;
  if (E.st === 'close') { veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, Math.ceil((E.t / (CLOSE - 8)) * 16))); return; }
  night(ctx, gt, Math.round(vh * 0.42));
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
  if (E.st === 'sting') {
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, vw, vh); let on = null; for (const q of STING) if (E.t > q[1]) on = q; if (!on || E.t > STING_END - 30) return;
    const s = sentence(on[0]), n = Math.floor((E.t - on[1]) / 1.6), y = Math.round(vh * 0.5); if (E.t - on[1] < 116) { read(ctx, s.slice(0, n), cx - (readW(s) >> 1), y, '#b8605a'); }
    return;
  }
  if (E.st === 'credits' || E.st === 'choice' || E.st === 'leave') { drawCredits(ctx, E, vw, vh, cx, safe, gt); if (E.st === 'leave') veil(ctx, 0, 0, vw, vh, NIGHT, Math.min(16, E.t)); }
}

// ---- the cards
// shafts of the cold light, fanning down from behind the fog: ordered screens of the sky's teal, two rows at a time,
// each leaning its own way and drifting slowly across
// [where it falls from across the top (a fraction of the screen), its lean, its width at the top, how dense]
const SHAFTS = [[0.3, 0.42, 10, 2], [0.42, 0.2, 16, 3], [0.55, -0.12, 12, 2], [0.66, -0.34, 18, 3], [0.5, 0.05, 8, 2]];
function shafts(ctx, vw, vh, t, top, bot) {
  SHAFTS.forEach(([fx, lean, w, lv], k) => {
    const x0 = vw * fx + Math.sin(t / 360 + k * 1.7) * 14, l = lean + Math.sin(t / 520 + k) * 0.04; ctx.fillStyle = screen('#2a3560', lv);
    for (let y = top; y < bot; y += 2) { const d = y - top, ww = Math.round(w + d * 0.22); ctx.fillRect(Math.round(x0 + d * l - ww / 2), y, ww, 2); }
  });
}
// the gold catches the light: a slanted band crossing the word, cut from it drawn in the brightest gold
let sheenC = null;
function sheen(ctx, s, x, y, t) {
  const w = titleW(s) + 2, h = 16; if (t < 0 || t > 50) return;
  sheenC = sheenC || canvasOf(1, 1); if (sheenC.width < w || sheenC.height < h) { sheenC.width = Math.max(sheenC.width, w); sheenC.height = Math.max(sheenC.height, h); }
  const c = sheenC.getContext('2d'); c.clearRect(0, 0, sheenC.width, sheenC.height); title(c, s, 0, 0, GOLD[5], { shadow: null });
  const bx = Math.round(-20 + (t / 50) * (w + 40));
  for (let j = 0; j < h; j += 2) { const sx = bx - (j >> 1), a = Math.max(0, sx), b = Math.min(w, sx + 9); if (b > a) ctx.drawImage(sheenC, a, j, b - a, 2, x + a, y + j, b - a, 2); }
}
// how much of a line is there at tick t of its card: in from tick d, and out with the rest of it
const level = (t, d, len, by = IN) => Math.max(0, Math.min(16, Math.floor(((t - d) / by) * 16), 16 - Math.floor(((t - (len - OUT - GAP)) / OUT) * 16)));
// who it is for: a name and a name, each between two of what is hers, and a line under them when they have been read
function given(ctx, card, t, len, cx, my) {
  const y0 = my - 45, line = (s, y, d, c, big) => { const w = (big ? titleW(s) : readW(s)) + 2; inked(ctx, w, 16, cx - (w >> 1), y + Math.max(0, 3 - Math.floor((t - d) / 8)), level(t, d, len), (q, x, yy) => (big ? title(q, s, x, yy, c) : read(q, s, x, yy, c))); return w; };
  line(card.role, y0, 0, MOON);
  card.names.forEach(([name, k], i) => { const y = y0 + 19 + i * 32, d = 24 + i * 40, w = line(name, y, d, GOLD[4], true), lv = level(t, d + 24, len); if (level(t, d, len) >= 16) sheen(ctx, name, cx - (w >> 1), y, t - d - IN - 20);
    for (const s of [-1, 1]) inked(ctx, 9, 9, cx + s * ((w >> 1) + 14) - (k === 'star' ? 4 : 3), y + 2, lv, (q, x, yy) => mark(q, k, x, yy)); });
  line('and', y0 + 36, 48, MOON);
  const uy = y0 + 72, grow = Math.max(0, Math.min(1, (t - 90) / 50)), half = Math.round(96 * (1 - Math.pow(1 - grow, 3))), lv = level(t, 0, len); if (half > 0) { veil(ctx, cx - half, uy, half * 2, 1, GOLD[2], lv); veil(ctx, cx - (half >> 1), uy, half, 1, GOLD[3], lv); if (grow >= 1 && lv >= 16) gem(ctx, cx - 2, uy - 2); }
  line(card.line, y0 + 80, 130, MOON);
}
// the three of them, in a gilt frame: it comes up grey, and then the sun rises in it. Each blinks in their own time
const PICH = 154, BLINK = { straker: [211, 60], stevie: [173, 0], lily: [139, 96] };
function picture(ctx, card, t, len, cx, vh, bh) {
  if (!need('family')) return; const [w, h, e] = atlasMeta('family').size, room = vh - bh * 2 - PICH >= 24, x = cx - (w >> 1), y = ((vh - h - (room ? 22 : 0)) >> 1), all = level(t, 0, len, 60), sun = Math.max(0, Math.min(16, Math.floor(((t - SUNUP) / UP) * 16)));
  inked(ctx, w + e * 2, h + e * 2, x - e, y - e, all, (c, X, Y) => { const put = (n) => draw(c, 'family', n, X + e, Y + e); if (sun < 16) put('dusk'); if (sun >= 16) { put('day'); for (const [who, [per, at]] of Object.entries(BLINK)) if ((t + at) % per < 7) put('blink_' + who); } put('frame'); });
  if (all >= 16 && sun > 0 && sun < 16) { light = light || canvasOf(w, h); const c = light.getContext('2d'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); draw(c, 'family', 'day', 0, 0); c.globalCompositeOperation = 'destination-out'; c.fillStyle = screen('#000', 16 - sun); c.fillRect(0, 0, w, h); ctx.drawImage(light, x, y); }
  if (room) { const s = card.family, sw = titleW(s) + 2, ly = y + h + e + 6; inked(ctx, sw, 16, cx - (sw >> 1), ly, level(t, SUNUP + UP + 20, len, 60), (c, X, Y) => title(c, s, X, Y, GOLD[4])); if (t > SUNUP + UP + 90 && level(t, 0, len) >= 16) { sheen(ctx, s, cx - (sw >> 1), ly, t - SUNUP - UP - 100); gem(ctx, cx - (sw >> 1) - 13, ly + 4); gem(ctx, cx + (sw >> 1) + 8, ly + 4); } }
}
let light = null;
function drawCredits(ctx, E, vw, vh, cx, safe, gt) {
  const my = Math.round(vh * 0.44);
  // the bars close in like a film's (and stay to the end)
  const card = E.st === 'credits' && E.t >= BARS ? CARDS[E.ci] : null, small = card && card.family ? Math.max(0, Math.min(Math.round(vh * 0.1), ((vh - PICH) >> 1) - 1)) : null;   // (they stand back for the picture where the screen is low)
  const bar = Math.round(vh * 0.1), bh = E.st === 'credits' && E.t < BARS ? Math.round(bar * (1 - Math.pow(1 - E.t / BARS, 3))) : small ?? bar;
  shafts(ctx, vw, vh, gt, bh, vh - bh);
  drawEmbers(ctx, E);
  // the edges of the screen sink into the night
  { const st = Math.max(6, Math.min(12, vw >> 6)); for (let k = 0; k < 5; k++) { const lv = 12 - k * 2.5, x = k * st; veil(ctx, x, 0, st, vh, NIGHT, lv); veil(ctx, vw - x - st, 0, st, vh, NIGHT, lv); } }
  if (card && card.names) given(ctx, card, E.ct, lenOf(E.ci), cx, my);
  else if (card && card.family) picture(ctx, card, E.ct, lenOf(E.ci), cx, vh, bh);
  else if (card) {
    const [role, name] = card, first = E.ci === 0, len = CARD + (first ? FIRST : 0), t = E.ct, out = len - OUT - GAP;
    // how much of each line is there: in by ordered screens (the name a beat after its role), and out together
    const lvIn = (d) => Math.max(0, Math.min(16, Math.floor(((t - d) / IN) * 16))), lvOut = Math.max(0, Math.min(16, 16 - Math.floor(((t - out) / OUT) * 16)));
    const lr = Math.min(lvIn(0), lvOut), ln = Math.min(lvIn(14), lvOut), ll = Math.min(lvIn(-6), lvOut);
    const rise = (d) => Math.max(0, 3 - Math.floor((t - d) / 8));   // each line settles the last pixels into its place as it comes
    const lg = first && PIC.logo_s, lh = lg ? lg.height + 8 : 0, block = lh + 13 + 18 + 8, top = Math.max(bh + 6, my - (block >> 1) - (lg ? 0 : 4));
    if (lg) inked(ctx, lg.width, lg.height, cx - (lg.width >> 1), top + rise(-6), ll, (c, x, y) => c.drawImage(lg, x, y));
    const ry = top + lh, rw = readW(role) + 2, nw = titleW(name) + 2, ny = ry + 15;
    inked(ctx, rw, 13, cx - (rw >> 1), ry + rise(0), lr, (c, x, y) => read(c, role, x, y, MOON));
    inked(ctx, nw, 16, cx - (nw >> 1), ny + rise(14), ln, (c, x, y) => title(c, name, x, y, GOLD[4]));
    if (ln >= 16) sheen(ctx, name, cx - (nw >> 1), ny, t - IN - 40);
    // the rule: drawn out from its middle under the name, a gem at its heart, and gone with the card
    const grow = Math.max(0, Math.min(1, (t - 24) / 40)), half = Math.round(((nw >> 1) + 26) * (1 - Math.pow(1 - grow, 3))), uy = ny + 19;
    if (half > 0 && lvOut > 0) { const lv = lvOut; veil(ctx, cx - half, uy, half * 2, 1, GOLD[2], lv); veil(ctx, cx - (half >> 1), uy, half, 1, GOLD[3], lv); if (half > 8) { veil(ctx, cx - half, uy - 1, 1, 3, GOLD[2], lv); veil(ctx, cx + half - 1, uy - 1, 1, 3, GOLD[2], lv); }
      if (grow >= 1 && lv >= 16) gem(ctx, cx - 2, uy - 2); }
  }
  if (E.st !== 'credits') {   // the last card: the thanks, and under it the way on
    const lv = Math.min(16, Math.floor((E.t / 40) * 16)), s = 'Thank you for playing', w = titleW(s) + 2, y = Math.min(my - 20, vh - bh - 78);
    inked(ctx, w, 16, cx - (w >> 1), y, lv, (c, x, yy) => title(c, s, x, yy, GOLD[5]));
    if (lv >= 16) { sheen(ctx, s, cx - (w >> 1), y, (E.t - 40) % 300); gem(ctx, cx - (w >> 1) - 13, y + 4); gem(ctx, cx + (w >> 1) + 8, y + 4); }
    const opts = OPTS, y0 = y + 26, lo = Math.max(0, Math.min(16, Math.floor(((E.t - 50) / 20) * 16))); E.hot = [];
    opts.forEach((o, i) => { const oy = y0 + i * 17, ow = titleW(o) + 2, on = i === E.sel;
      inked(ctx, ow, 14, cx - (ow >> 1), oy, lo, (c, x, yy) => title(c, o, x, yy, on ? GOLD[4] : DIM));
      if (on && lo >= 16) { const b = (gt >> 4) & 1; gem(ctx, cx - (ow >> 1) - 13 - b, oy + 4); gem(ctx, cx + (ow >> 1) + 8 + b, oy + 4); }
      E.hot.push({ x: cx - 110, y: oy - 3, w: 220, h: 17, i }); });
  }
  ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, vw, bh); ctx.fillRect(0, vh - bh, vw, bh);
  if (E.st === 'credits' && E.t >= BARS && (gt >> 5) & 1) text(ctx, lastDevice === 'touch' ? 'TAP TO GO ON' : label('jump') + ' TO GO ON', vw - 8 - safe.r, vh - bh + ((bh - 7) >> 1), FAINT, { align: 1, shadow: null });
}
