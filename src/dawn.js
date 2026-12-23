// The morning after (docs/VELSCOUR.md): what the ending plays between its tale and its ledger (src/ending.js). Three places:
//   the Long Road    Lord Straker comes out of the mist at first light, and Jory has never seen a sunrise
//   the market       the town has something to say, all of it at once; and then there is Stevie the Stronger
//   the wall walk    the next morning: the two of them, a bench, a loaf, and the sun coming up
// He had an answer for the Dark Lord every time. He has never once had one for her. That is the joke and it is the point.
//
// The two rooms are Bellmourn's own by another light (tools/art/town_dawn.mjs), put into ROOMS while this plays and taken out
// after it (`passing`: nothing about them is written to the journey, src/main.js goRoom). The folk are drawn and moved from here: a
// scene holds the town still. The wall walk is no room at all: a stage (C.stage), its layers the pack `dawnvista`
// (tools/art/packs/dawnvista.mjs), and he stands on it. Try it with `?play=new&ending=dawn`.
import { G, clamp } from './state.js';
import { ROOMS, TILE } from './rooms.js';
import { need, draw, atlasMeta, screen, canvasOf } from './assets.js';
import { film, STRAKER } from './cine.js';
import { sfx } from './audio.js';
import { read, readW, sentence } from './font.js';
import { prefetchRoom } from './world.js';
import { drawPlayer } from './player.js';
import { DAWN_SKY } from './town.js';
import { chimneys, smokes } from './townair.js';

const WHO = 'folk_town', F = 23 * TILE, GATE = 'bellmourn_gate_dawn', MARKET = 'bellmourn_market_dawn';
// ---------------------------------------------------------------- the rooms, for as long as they are wanted
const OF = { [GATE]: ['bellmourn_gate', 'gate'], [MARKET]: ['bellmourn_market', 'market'] };
function lay() { for (const [id, [of, sky]] of Object.entries(OF)) { const r = Object.assign(Object.create(Object.getPrototypeOf(ROOMS[of])), ROOMS[of]); r.id = id; r.passing = true; r.ents = []; r.doors = []; r.links = []; r.wsky = DAWN_SKY[sky]; r.name = 'Bellmourn'; ROOMS[id] = r; prefetchRoom(id); } }
const clear = () => { for (const id of Object.keys(OF)) delete ROOMS[id]; };

// ---------------------------------------------------------------- the folk: who stands where, which way, and what they are doing
let P = {}, V = null;   // the people in this place; the wall walk
const clip = (q) => { const a = atlasMeta(WHO), m = a && a.who && a.who[q.who]; return m && (m[q.clip] || m.idle); };
const put = (who, x, face = 1, c = 'idle') => { P[who] = { who, x, face, clip: c, f: 0, ft: (x * 7) % 9, home: c }; };
const act = (who, c, hold) => { const q = P[who]; if (q) { q.clip = c; q.f = q.ft = 0; q.hold = hold; } };
const look = (who, face) => { if (P[who]) P[who].face = face; };
function tickFolk() { for (const q of Object.values(P)) { const C = clip(q); if (!C) continue; if (q.to !== undefined) { const d = q.to - q.x, v = C.move || 0.6; if (Math.abs(d) <= v) { q.x = q.to; q.to = undefined; act(q.who, q.home); continue; } q.face = d < 0 ? -1 : 1; q.x += Math.sign(d) * v; }
  if (++q.ft < C.dur[q.f]) continue; q.ft = 0; q.f++; if (q.span && q.f > q.span[1]) q.f = q.span[0]; if (q.f >= C.frames.length) { if (C.loop) q.f = 0; else if (q.hold) q.f = C.frames.length - 1; else act(q.who, q.talk ? q.clip : q.home); } } }
const paint = (w, q, x, y) => { const C = clip(q); if (C) draw(w, WHO, C.frames[Math.min(q.f, C.frames.length - 1)], Math.round(x), Math.round(y), q.face < 0); };

// Stairs, late of the castle: on the barrel by Mother Wren's stall. He flicks his tail, he sees to a paw, and once he looks straight at us
const CAT = { x: 946, y: 340, look: 0 };
function drawCat(w, cx, cy) { if (G.roomId !== MARKET || !need('dawnvista')) return; const t = G.tick % 520; if (CAT.look > 0) CAT.look--;
  draw(w, 'dawnvista', CAT.look > 0 ? 'cat_look' : t < 40 ? 'cat_sit' + [0, 1, 2, 3][t / 10 | 0] : t > 90 && t < 98 ? 'cat_blink' : t > 260 && t < 400 ? 'cat_lick' + (t / 12 & 1) : t > 460 && t < 500 ? 'cat_sit' + [3, 2, 1, 0][(t - 460) / 10 | 0] : 'cat_sit0', CAT.x - cx, CAT.y - cy); }

// ---------------------------------------------------------------- how each of them is heard
const NAMES = { fortunato: 'FORTUNATO', jamie: 'JAMIE', zafir: 'ZAFIR', wren: 'MOTHER WREN', lily: 'LILY BELLE', garrick: 'GARRICK', homunculus: 'HOMUNCULUS', jory: 'JORY', stevie: 'STEVIE' };
const HUE = { fortunato: ['#d9a633', '#f7d868'], jamie: ['#a88cf0', '#c9b6ff'], zafir: ['#3f9a8a', '#8fd0bc'], wren: ['#7c8a3a', '#b8c878'], lily: ['#a8608c', '#e27ab2'], garrick: ['#8f98b5', '#c2cbe0'], homunculus: ['#c8641c', '#f0a040'], jory: ['#5a78a8', '#9cc0e8'], stevie: ['#d9764a', '#ffb38f'] };
// where somebody's words hang: over his head; or, if he is not in the picture, at the edge of it he is shouting from
function mouth(who) { const q = P[who]; if (V && V.on) return [G.cam.x + V.mx + (V.pose === 'lean' ? -6 : V.sx), G.cam.y + V.fy - 66]; if (q) return [q.x, F - 64]; return null; }
const person = (who) => ({ name: NAMES[who], voice: who, col: '#ecebd2', rule: HUE[who][0], dim: HUE[who][1], small: '#c8b8a0', at: () => mouth(who) });
const edge = (who, side) => ({ ...person(who), get side() { return side > 0 ? 'left' : 'right'; }, at: () => [side > 0 ? G.cam.x + G.ww - 4 : G.cam.x + 4, V && V.on ? G.cam.y + V.fy - 20 : F - 84] });
const S = (t, o) => ['say', 'S', t, o];
// a line: he turns to it and his hands go with it. `as` another clip than his talking one; `off` side: shouted from outside the picture
const L = (who, t, o = {}) => ['say', o.off ? who + (o.off > 0 ? '>' : '<') : who, t, { ...o, on: () => { const q = P[who]; if (q) { q.talk = true; act(who, o.as || (who === 'stevie' ? 'say' : 'talk'), o.hold1); } if (o.act) o.act(); }, off: () => { const q = P[who]; if (q) { q.talk = false; if (!o.hold1) act(who, q.home); } } }];
const T = (t, o) => L('stevie', t, o);
const go = (x) => ['walk', x, 500, 1], turn = (d) => ['do', () => { G.player.face = d; }], w = (n) => ['wait', n];
const dark = (to, n = 40) => ['till', (C, t) => { C.dark = to > 0.5 ? t / n : 1 - t / n; if (t >= n) { C.dark = to; return true; } }];
const into = (id, x, then) => [['do', (C) => { G.goto = { id, x, y: F, face: -1, then: () => { G.banner = null; G.msg = null; G.fade = 0; V = null; then(C); } }; }], ['till', () => !G.goto && (!G.art || !G.art.roomWait), 240]];

// ---------------------------------------------------------------- the words
function script(home) {
  return [
    // ---- the Long Road
    ['do', (C) => { C.dark = 1; }], ...into(GATE, 560, () => { P = {}; put('jory', 250, 1); }), w(20), dark(0, 60), go(330), w(16),
    L('jory', 'HALT! WHO GOES THERE?', { loud: 1 }), S('STRAKER.'), L('jory', 'OH. MORNING, SIR. ANYTHING TO DECLARE?'), w(18), S('HE IS DEAD.'), L('jory', 'HOW MANY OF HIM?'), S('…FIVE.'), L('jory', 'I WILL PUT DOWN FIVE.', { as: 'gesture' }),
    L('jory', 'ONE OTHER CAME THROUGH BEFORE YOU. SMALL FELLOW, LARGE LENS. NAME OF GRIBB. HE SAYS HE IS LOOKING FOR WORK, AND THAT HE IS GOOD WITH WINDOWS.'), S('HE IS EXTREMELY GOOD WITH WINDOWS.'), w(14),
    L('jory', '…SIR? IT HAS GONE LIGHT. IS IT MEANT TO DO THAT?', { small: true }), S('I BELIEVE THAT IT IS CALLED MORNING.'), L('jory', 'HUH.', { hold: 30 }), w(16), L('jory', 'HOW LONG DOES IT STAY?'), S('ALL DAY, I AM TOLD.'), w(12), L('jory', '…ALL DAY.', { small: true, hold: 40 }),
    ['do', () => { const q = P.jory; if (q) { q.face = 1; act('jory', 'idle'); } }], go(170), dark(1, 30), ['mark'],

    // ---- the market: they have all been up since the bell did not ring
    ...into(MARKET, 1856, () => { P = {}; put('fortunato', 1752, 1); put('jamie', 1552, 1); put('zafir', 1290, -1); put('wren', 984, 1); put('lily', 728, 1); put('stevie', STEVIE, 1, 'stand'); put('garrick', 236, 1); }), w(10), dark(0, 40), go(1816),
    L('homunculus', 'THE LIGHT RETURNS! AS I ALWAYS SAID IT WOULD!', { off: 1, loud: 2 }), S('GOOD MORNING, HOMUNCULUS.'), L('homunculus', 'I SAID IT LOUDLY!', { off: 1, loud: 2, hold: 40 }), S('YOU DID.'),
    L('fortunato', 'FIFTY TO ONE! FIFTY TO ONE, AND IN HE WALKS IN TIME FOR BREAKFAST!', { loud: 1, as: 'gesture' }), S('YOU BET AGAINST ME?'), L('fortunato', 'EVERYTHING I OWN! I HAVE NEVER BEEN SO HAPPY TO BE RUINED!', { loud: 1 }),
    go(1602), L('jamie', 'STRAKER! I MUST HAVE HIM FOR THE CATALOGUE. THE DARK LORD. DESCRIBE HIM. ONE WORD.'), w(14), S('SHORT.'), L('jamie', 'I KNEW IT. DID YOU BRING ME ANYTHING FOR THE COLLECTION?'), S('I BROUGHT BACK THE SUN.'), L('jamie', 'YES, VERY NICE. I MEANT SOMETHING SMALL.'),
    go(1340), ['do', () => { act('zafir', 'gesture'); }], w(20), L('zafir', 'THIRTY YEARS I HAVE SOLD THESE STONES BY CANDLELIGHT. LOOK AT THEM! THEY ARE BLUE! ALL THIS TIME, THEY WERE BLUE!', { loud: 1, act: () => look('zafir', 1) }), S('WHAT DID YOU SELL THEM AS?'), w(16), L('zafir', '…GREEN.', { small: true, hold: 44 }),
    ['mark'],
    go(1036), L('wren', 'A CAT CAME DOWN THE ROAD FROM THAT CASTLE THIS MORNING. ALL ON HIS OWN. HE SAT DOWN IN MY STALL AS IF I WERE LATE WITH HIS SUPPER.'), w(20), ['do', () => { CAT.look = 150; }], w(16), S('…THERE REALLY WAS A CAT.'), L('wren', 'I call him Stairs. It is where he sits.'), S('IT WOULD BE.'),
    go(776), L('lily', 'THE DEAD HAVE ALL GONE TO SLEEP. LISTEN. IT IS SO QUIET. ONE CAN HEAR HOMUNCULUS FOR MILES.'), S('YOU COULD TAKE OFF THE VEIL.'), L('lily', 'LET US NOT DO EVERYTHING IN ONE MORNING.'),
    ['mark'],

    // ---- and then there is Stevie
    go(STEVIE + 74), w(50), S('…', { hold: 40 }), w(20), T('YOU ARE LATE.'), S('I STOPPED TO KILL THE DARK LORD.'), T('I KNOW. WE HEARD HIM FROM HERE. HE WENT ON A BIT.'), S('YOU MISSED THE PART ABOUT THE TEACUP.'),
    ['do', () => { P.stevie.home = 'stand'; const q = P.stevie; q.to = STEVIE + 34; q.clip = 'come'; q.f = q.ft = 0; }], ['till', () => P.stevie.to === undefined, 200], w(10),
    T('HOLD STILL.', { as: 'reach', hold1: true }), w(16), T('THERE IS A HOLE IN THIS COAT.', { as: 'reach', hold1: true, act: () => { P.stevie.f = 6; } }), S('THERE WERE FIVE OF HIM.'), T('THERE ARE ELEVEN HOLES.', { as: 'reach', hold1: true, act: () => { P.stevie.f = 6; } }), S('HE WAS VERY THOROUGH.'),
    ['do', () => act('stevie', 'stand')], T('DOES IT HURT?', { small: true }), S('ONLY WHEN I SAY SOMETHING CLEVER.'), T('THEN YOU MUST BE IN AGONY.', { as: 'laugh' }), w(40),
    S('STEVIE. I HAVE BEEN MEANING TO…', { hold: 30 }), w(40), T('YES?', { small: true, as: 'shy', hold1: true, hold: 50 }), w(50), S('…THAT IS A VERY GOOD SHIELD.'), w(36), ['do', () => act('stevie', 'stand')], T('…IT IS A VERY GOOD SHIELD.', { hold: 60 }), w(30),
    L('garrick', 'OH, FOR PITY\'S SAKE!', { off: -1, loud: 2, act: () => { act('stevie', 'stand'); look('stevie', -1); } }), S('GOOD MORNING, GARRICK.'), L('garrick', 'FIVE DEMONS HE TALKS INTO THE GROUND! FIVE! AND HE TELLS THE WOMAN ABOUT HER OWN SHIELD!', { off: -1, loud: 1 }),
    L('wren', 'HUSH, YOU! LET THE BOY WORK!', { off: 1, loud: 1, act: () => { G.player.face = 1; look('stevie', 1); } }), L('fortunato', 'TWO TO ONE THAT HE FAINTS!', { off: 1, loud: 1 }), turn(-1), w(30),
    ['do', () => act('stevie', 'laugh')], w(56), T('YOU WALKED UP TO THE DARK ALL ON YOUR OWN, AND YOU INSULTED IT TO DEATH. YOU CAN ASK ME A QUESTION.'), w(50),
    S('THE SUN. I AM TOLD THAT IT DOES THIS AGAIN TOMORROW.'), T('DOES IT?'), S('EVERY DAY, APPARENTLY. I WONDERED WHETHER YOU MIGHT CARE TO WATCH IT. FROM THE WALL. WITH… ME. THERE WOULD BE BREAKFAST.'), w(40),
    ['do', () => act('stevie', 'shy', true)], w(74), T('BRING A LOT OF BREAKFAST.', { small: true, hold: 80 }), w(24),
    L('garrick', 'THANK YOU!', { off: -1, loud: 2, hold: 30 }), L('fortunato', 'PAY UP! PAY UP, ALL OF YOU!', { off: 1, loud: 1, hold: 30 }), L('homunculus', 'I SAID THAT THEY WOULD! I SAID IT LOUDLY!', { off: 1, loud: 2, hold: 40, act: () => act('stevie', 'laugh') }), w(20), dark(1, 60), ['mark'],

    // ---- the wall walk. The next morning; it is still dark
    ['do', (C) => { C.dark = 1; P = {}; put('stevie', 0, -1, 'stand'); V = { on: true, sun: 0, t: 0, mx: 0, fy: 0, hx: -20, sx: 22, pose: 'stand', next: null, d: 0 }; C.stage = stage; C.card = { t: 0, text: 'THE NEXT MORNING. EARLY.' }; G.player.face = 1; G.player.vx = 0; need('dawnvista'); }], w(110), ['do', (C) => { C.card = null; }], ['till', () => need('dawnvista'), 300], dark(0, 80), w(50),
    T('YOU ARE EARLY.'), S('I HAVE NOT SLEPT. I KEPT THINKING OF THINGS THAT I SHOULD HAVE SAID.'), T('TO VELSCOUR?'), w(14), S('TO YOU.'), w(40), T('GO ON, THEN.', { small: true }), w(44), S('…YOUR ANVIL IS VERY LUCKY.', { hold: 60 }), w(26),
    T('IS THAT THE BEST OF THEM?', { as: 'laugh' }), S('IT WAS BETTER AT THREE IN THE MORNING.'), w(40),
    T('WHAT DID HE SAY? AT THE END?', { small: true }), S('THAT NOTHING IS EVER LOST. THAT EVERYTHING COMES ROUND AGAIN, IF ONE ONLY WAITS LONG ENOUGH.'), T('DID YOU BELIEVE HIM?', { small: true }), w(30),
    ['do', () => { V.to = 3; sfx('toll'); }], ['till', () => V.sun >= 1.2, 500], ['do', () => look('stevie', 1)], w(50), S('NOT UNTIL JUST NOW.', { small: true, hold: 70 }), ['till', () => V.sun >= 2.95, 600], w(80), ['mark'],
    S('HE TOLD ME ONE OTHER THING. HE SAID THAT THERE CAN NEVER BE TWO OF ANYBODY. IT IS A LAW. IT IS WRITTEN AT THE VERY BOTTOM OF THE WORLD.'), T('THERE WAS ANOTHER STEVIE, YOU KNOW.', { act: () => look('stevie', -1) }), w(20), S('NOT LIKE THIS ONE.', { hold: 80 }), w(50),
    T('COME HERE.', { small: true, hold: 40 }), ['do', () => { look('stevie', -1); V.step = true; act('stevie', 'come'); }], ['till', () => !V.step, 200], ['do', () => { act('stevie', 'hug', true); P.stevie.span = [7, 10]; }], w(100), S('MY FEET ARE NOT ON THE GROUND.', { small: true, hold: 50 }), T('NO.', { small: true, as: 'hug', hold1: true, act: () => { P.stevie.f = 8; }, hold: 40 }), S('…DO NOT TELL ANYBODY.', { small: true, hold: 60 }), w(30), ['do', () => { P.stevie.span = null; }], w(110),
    ['do', () => { V.next = 'lean'; }], w(170),
    T('HE SAID THAT HE WILL BE BACK, DIDN\'T HE.', { small: true }), S('YES.', { small: true, hold: 40 }), T('THEN I HAD BETTER MEND THAT COAT.', { small: true, hold: 90 }), w(120),
    L('wren', 'WELL? WHAT ARE THEY DOING?', { small: true, off: -1 }), L('jory', 'LOOKING AT THE SUN.', { small: true, off: -1 }), L('wren', '…STILL?', { small: true, off: -1, hold: 50 }), w(150), dark(1, 110), w(20),
    // ---- and he is back where he was, for whatever is chosen when the credits have gone by
    ['mark'], ['do', (C) => { C.dark = 1; C.stage = null; V = null; P = {}; G.goto = { ...home, then: () => { G.banner = null; G.fade = 0; } }; }], ['till', () => !G.goto, 60],
  ];
}
const STEVIE = 452;

// ---------------------------------------------------------------- the wall walk, drawn: everything in one picture for each of the light's four steps (the pack's
// own table, `vista`), and the picture of the next step laid over the last through an ordered grid that opens. The same grid takes
// them from one moment to a later one (V.pose to V.next). Everything is measured from the middle of the two of them, on the flags
let mix = null, SM = null;
const LIFT = [0, 0, 0, 0, 0, 0, 2, 5, 7, 6, 7, 3, 0, 0], FOOT = () => Math.round(G.wh < 360 ? 26 + (G.wh - 195) * 0.158 : 52 + (G.wh - 360) * 0.178);
const smooth = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
function tickStage() {
  V.t++; if (V.to && V.sun < V.to) V.sun = Math.min(V.to, V.sun + 1 / 240); if (V.next) { V.d += 1 / 50; if (V.d >= 1) { V.pose = V.next; V.next = null; V.d = 0; } }
  const q = P.stevie; if (V.step && q) { V.sx -= 0.5; if (V.sx <= V.hx + 13) { V.sx = V.hx + 13; V.step = false; act('stevie', 'stand'); } }
}
function light(w, n, mid, fy, pan) {   // the picture at step n of the light
  const A = atlasMeta('dawnvista').vista, Q = A.steps[n], s = clamp(V.sun, 0, 3), k0 = A.steps[Math.floor(s)].k, k1 = A.steps[Math.min(3, Math.floor(s) + 1)].k, up = k0 + (k1 - k0) * smooth(s - Math.floor(s)), sy = fy + A.sun.from + (A.sun.to - A.sun.from) * up, D = (f, x, y) => draw(w, 'dawnvista', f, Math.round(x), Math.round(y));
  for (const L of A.layers) { const x = mid + pan * L.p + (L.x || 0), y = fy + (L.y || 0), f = !Q.lit && L.before ? L.before : L.s;
    if (L.s === 'sky') D(Q.sky, mid, fy);
    else if (L.sun) { if (Q.sun && (L.s === 'sun' || +L.s[4] > 2 - Q.halo)) D(L.s === 'sun' ? Q.sun : L.s, mid + A.sun.x, sy); }
    else if (L.s === 'birds') { if (Q.lit) D('birds' + (Math.floor(V.t / A.birds.dur) % A.birds.frames), x - 190 + (V.flock || 0) * 0.42, y - (V.flock || 0) * 0.05); }
    else if (L.s === 'banner') D(f + (Math.floor(V.t / A.banner.dur) % A.banner.frames), x, y);
    else if (L.wrap) { let q = Math.round(x + V.t * L.drift) % L.wrap; if (q > 0) q -= L.wrap; for (; q < G.ww; q += L.wrap) D(f, q, y); }
    else D(f, x, y);
    if (L.s === 'near') { SM = SM || { smoke: A.chimneys }; chimneys(w, smokes(SM), -Math.round(x), -fy); } }
}
// the sun down the right of them: whatever of the two has open air on that side of it, one pixel of gold
let pair = null, rim = null;
function people(w, pose, X, fy, lit) {
  if (!lit) { figures(w, pose, X, fy); return; } const W = 180, H = 130; pair = pair || canvasOf(W, H); rim = rim || canvasOf(W, H); const a = pair.getContext('2d'), b = rim.getContext('2d'); a.clearRect(0, 0, W, H); figures(a, pose, W >> 1, H - 10);
  b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, W, H); b.drawImage(pair, 0, 0); b.globalCompositeOperation = 'destination-out'; b.drawImage(pair, -1, 0); b.globalCompositeOperation = 'source-in'; b.fillStyle = '#f8e09a'; b.fillRect(0, 0, W, H);
  w.drawImage(pair, X - (W >> 1), fy - H + 10); w.drawImage(rim, X - (W >> 1), fy - H + 10);
}
function figures(w, pose, X, fy) {
  const p = G.player, q = P.stevie; if (!q) return; const him = (x, up = 0) => drawPlayer(w, Math.round(p.x) - Math.round(X + x), Math.round(p.y) - fy + up);
  if (pose === 'lean') { him(6); paint(w, { ...q, clip: 'lean', face: 1, f: V.next ? 0 : Math.min(5, Math.floor(V.lt / 10)) }, X - 5, fy); return; }   // her head on his shoulder, their faces to the sun
  him(V.hx, q.clip === 'hug' ? LIFT[Math.min(q.f, 13)] : 0); paint(w, q, X + V.sx, fy);
}
function stage(w, cx, cy, C) {
  const fy = G.wh - FOOT(), pan = Math.round((1 - smooth(V.t / 700)) * 90), mid = Math.round(G.ww / 2), X = mid + pan; V.mx = X; V.fy = fy; if (V.sun > 2) V.flock = (V.flock || 0) + 1; if (V.pose === 'lean') V.lt = (V.lt || 0) + 1;
  w.fillStyle = '#141640'; w.fillRect(0, 0, G.ww, G.wh); if (!need('dawnvista')) return; const s = Math.min(3, V.sun), n = Math.min(3, Math.floor(s)), k = s - n, lv = Math.round((V.next ? V.d : k) * 16);
  const all = (g, m, pose) => { light(g, m, mid, fy, pan); people(g, pose, X, fy, m > 1); }; all(w, n, V.pose); if (!lv) return;
  if (!mix || mix.width !== G.ww || mix.height !== G.wh) mix = canvasOf(G.ww, G.wh); const g = mix.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; all(g, V.next ? n : Math.min(3, n + 1), V.next || V.pose);
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = screen('#000', 16 - lv); if (lv < 16) g.fillRect(0, 0, G.ww, G.wh); g.globalCompositeOperation = 'source-over'; w.drawImage(mix, 0, 0);
}

// ---------------------------------------------------------------- the film itself
export function dawn(done) {
  const s = G.save, home = { id: s.room, x: s.px ?? undefined, y: s.py, face: G.player ? G.player.face : 1 }; lay(); need(WHO); need('dawnvista'); P = {}; V = null;
  const cast = {}; for (const who of Object.keys(NAMES)) { cast[who] = person(who); cast[who + '>'] = edge(who, 1); cast[who + '<'] = edge(who, -1); }
  cast.S = { ...STRAKER, at: () => (V && V.on ? [G.cam.x + V.mx + (V.pose === 'lean' ? 8 : V.hx), G.cam.y + V.fy - (P.stevie && P.stevie.span ? 72 : 62)] : [G.player.x, G.player.y - 62]) };
  film(script(home), { cast, day: true, duck: 0.75, tick: () => { tickFolk(); if (V) tickStage(); },
    camera: () => [G.player.x - 40, F + 26, 0.06],
    world: (g, cx, cy) => { drawCat(g, cx, cy); for (const q of Object.values(P)) paint(g, q, q.x - cx, F - cy); },
    over: (g, C) => { if (C.card) { C.card.t++; const t = sentence(C.card.text), a = C.card.t; if (a > 14 && a < 96) read(g, t, (G.vw - readW(t)) >> 1, (G.vh >> 1) - 6, a < 24 || a > 86 ? '#5a5f82' : '#fffbe6'); } },
    end: () => { clear(); P = {}; V = null; if (mix) { mix.width = mix.height = 0; mix = null; } for (const c of [pair, rim]) if (c) c.width = c.height = 0; pair = rim = null; done(); } });
}
