// LORD VELSCOUR, TALKING. What is said in the throne room: before the fight, between his five bodies, when time stops at the end
// of it, and over what is left. The fight itself is src/bosses/spire.js, which asks for a scene (e.want: 'intro', 'c1' .. 'c5',
// 'end') and waits; docs/VELSCOUR.md has the plan, the running joke and the physics (which is true).
//
// He is a small man. Every body he puts on is bigger than the last because somebody has just called him small. Each talk is heard
// whole the first time on a journey and in a line or two after that. THE V AND T RULE holds: nothing of Tessariel's is said here.
import { G, storeSave } from './state.js';
import { film, VELSCOUR, STRAKER } from './cine.js';
import { filmFoe } from './foes.js';
import { draw, need } from './assets.js';
import { voice, sfx, duck } from './audio.js';
import { collapse, LEFT } from './bosses/spire.js';
import { fx, chips } from './bosses/velscour/kit.js';

const MAN = 'velscour_man', SEATED = 12;
const heard = (k) => { const s = G.save; return !!(s.loreSeen && s.loreSeen['vel_' + k]); }, hear = (k) => { const s = G.save; (s.loreSeen = s.loreSeen || {})['vel_' + k] = 1; };
const pick = (k, L) => { const s = G.save, n = (s.loreSeen = s.loreSeen || {})['veln_' + k] || 0; s.loreSeen['veln_' + k] = n + 1; return L[n % L.length]; };   // the short ones go round in order

// called every tick of ordinary play (src/main.js): he has asked for a scene, and the man he means it for is on his feet
const OFF = typeof location !== 'undefined' && /[?&]film=0/.test(location.search);   // (?film=0: the fight with nobody talking, for the bots)
let said = null;
export function throneWatch() {
  if (LEFT.length) G.enemies.push(...LEFT.splice(0));
  const e = G.boss, p = G.player; if (!e || e.area !== 'spire' || !p || p.dead || OFF || G.noFilm) return;
  if (e.dead) { if (said !== e && e.over && ++e.over > 40 && p.onGround) { said = e; after(e); } return; }
  if (e.asleep || e.dying || !e.want || G.cine) return;
  if (e.want === 'intro') G.close = true;
  if (!p.onGround || p.state === 'hurt' || p.state === 'flinch') { e.held = (e.held || 0) + 1; if (e.held < 150) e.wait = 0; return; }   // (let him come down first)
  e.held = 0; const k = e.want;  e.want = null; e.wait = 0; e.talk = true; const whole = !heard(k); hear(k);
  if (k === 'intro') intro(e, whole); else if (k === 'end') end(e); else between(e, k, whole);
}

// ---------------------------------------------------------------- the small man, and the hands the scenes move him with
const man = (e, c, flip) => { const m = e.man; if (!m) return; if (m.c !== c) { m.c = c; m.t = 0; } if (flip !== undefined) m.flip = flip; };
const HOLD = { talk: 'idle', sit_talk: 'sit', stamp: 'idle' };
// he says it: `as` the clip he says it in, `then` the one he is left in
const V = (e, text, o = {}) => ['say', 'V', text, { ...o, on: (C) => { const m = e.man; if (m) man(e, o.as || (/^sit/.test(m.c) ? 'sit_talk' : 'talk')); if (o.on2) o.on2(C); }, off: () => { const m = e.man; if (m) man(e, o.then || HOLD[m.c] || (o.as ? m.c : 'idle')); } }];
const S = (text, o) => ['say', 'S', text, o], leans = (s, V) => ({ S: { ...STRAKER, lean: s < 0 ? 0.74 : 0.26 }, ...V });
const small = (e, s) => ({ ...VELSCOUR, voice: 'v', pace: 0.6, lean: s < 0 ? 0.28 : 0.72, at: () => [e.man.x, e.man.y - (/^sit/.test(e.man.c) ? 76 : 71)], head: () => (e.man ? [e.man.x - 13, e.man.y - (/^sit/.test(e.man.c) ? 72 : 67), 26, 28] : null) });
const side = (e) => (G.player.x < e.m ? -1 : 1);
const start = (e, steps, o) => film(steps, { duck: 0.25, camera: () => [(G.player.x + (e.man ? e.man.x : e.m)) / 2, e.fl + 26, 0.05], ...o, tick: (C) => { e.F = filmFoe(e); if (o.tick) o.tick(C); }, end: () => { e.talk = false; e.jaw = 0; if (o.end) o.end(); } });
const turn = (e) => ['do', () => { G.player.face = G.player.x < e.m ? 1 : -1; }];

// ---------------------------------------------------------------- the throne
function intro(e, whole) {
  const s = side(e), m = e.m, W = m + s * 178, cup = { t: -1 }, go = () => { e.st = 'change'; e.tm = 0; };
  e.man.flip = s < 0; const face = (x) => { e.man.flip = x < e.man.x; };
  // down from the seat: a hop, for his feet do not reach
  const down = [['do', () => man(e, 'sit_up')], ['wait', 48], ['do', () => { man(e, 'hop'); sfx('jump'); e.man.x0 = e.man.x; }],
    ['till', (C, t) => { const u = Math.max(0, Math.min(1, (t - 18) / 22)); e.man.y = e.top - SEATED + Math.round(SEATED * u * u); if (t === 41) { sfx('land'); voice.noise(0.08, 0.2, 700, 200, 1); G.shake = 1.5; } return t >= 62; }],
    ['do', () => { e.man.y = e.top; e.man.x = m + s * 16; man(e, 'idle'); }]];
  const stride = (x) => ['till', (C, t) => { if (t === 1) man(e, 'walk'); const d = x - e.man.x; if (Math.abs(d) < 1) { man(e, 'idle'); face(G.player.x); return true; } face(x); e.man.x += Math.sign(d) * Math.min(0.62, Math.abs(d)); return false; }, 260];
  const fling = [['do', () => man(e, 'fling')], ['wait', 20], ['do', () => { cup.t = 0; cup.x = e.man.x + s * 14; cup.y = e.top - 46; cup.vx = (G.player.x + s * 74 - cup.x) / 34; cup.vy = -5.2; sfx('swing'); }], ['till', () => cup.t < 0, 90], ['wait', 24]];
  const steps = whole ? [
    ['walk', W], turn(e), ['wait', 26], ['do', () => man(e, 'sit_drink')], ['wait', 62],
    V(e, 'YOU ARE LATE. THE WINE WAS WARM AN HOUR AGO, AND I HAD A SPEECH.'),
    S('EVERYONE YOU EMPLOY WANTED A WORD WITH ME. MOSTLY WITH AXES.'),
    V(e, 'SO. LORD STRAKER. IN THE FLESH.'),
    S('LORD VELSCOUR. IN THE FLESH.'), ['wait', 34], S('THERE IS NOT A GREAT DEAL OF IT, IS THERE.'),
    V(e, 'I BEG YOUR PARDON?'), S('SO THERE WAS NOTHING WRONG WITH THE LENS.'), V(e, 'WE WILL NOT SPEAK OF THE LENS!', { loud: 1 }),
    S('AT THE BRIDGE YOU WERE THREE MEN HIGH.'),
    V(e, 'THAT WAS TO SCALE.'), S('TO WHAT?'), ['wait', 22], V(e, '…TO MY REPUTATION.', { small: true }),
    S('THE VOICE WAS LOWER, TOO.'),
    V(e, 'THERE IS A GREAT DEAL OF STONE BETWEEN HERE AND THE BRIDGE. IT DOES THINGS TO THE BASS.'),
    S('YOUR FEET DO NOT REACH THE FLOOR.'),
    V(e, 'THE THRONE IS CEREMONIAL!', { loud: 1 }),
    S('AND THE LITTLE STEPS?'), V(e, '…THOSE ARE FOR THE CAT.', { small: true }), S('YOU HAVE A CAT?'), ['wait', 20], V(e, 'HE LEFT.', { small: true }), ['wait', 26],
    V(e, 'ENOUGH!', { loud: 1, hold: 20 }), ...down, stride(m + s * 62),
    V(e, 'TWO HUNDRED YEARS I HAVE HELD DEATH OUT OF THIS CITY! AND YOU STAND THERE, DRIPPING ON MY FLOOR, AND COUNT MY INCHES!', { loud: 1, as: 'point', then: 'idle' }),
    S('IT DID NOT TAKE LONG.'), ...fling,
    S('YOU MISSED.'), V(e, 'I MEANT TO MISS!', { loud: 1 }), S('YOU MEAN TO DO A GREAT MANY THINGS.'), ['wait', 20],
    V(e, 'DO YOU KNOW WHAT I AM? I AM THE ONE MAN WHO EVER SAID NO TO THE GRAVE, AND WAS OBEYED. NOT ONE SOUL HAS LEFT ME SINCE. NOT ONE.', { as: 'grand', then: 'grand' }),
    S('THEY ARE NOT ALIVE. THEY ARE JUST NOT ALLOWED TO LEAVE.'),
    V(e, 'IT IS THE SAME THING!', { loud: 1 }),
    S('I ASKED A FEW THOUSAND OF THEM ON THE WAY UP. MOSTLY THEY SAID THANK YOU.'), ['wait', 40],
    V(e, 'KNEEL. AND YOU MAY STAY AS WELL. FOR EVER.', { small: true }),
    S('DRAW YOUR SWORD, LITTLE KING.'), ['do', () => { man(e, 'idle'); duck(0.02, 0.2); }], ['wait', 54],
    V(e, 'LITTLE.', { small: true, hold: 44 }), V(e, 'LITTLE?', { hold: 34 }),
    V(e, 'I WILL SHOW YOU LITTLE!', { loud: 2, as: 'stamp', then: 'huff', hold: 40 }), S('YOU ALREADY HAVE.'),
    V(e, 'YOU WILL NEED A MAP TO FIND THE END OF ME!', { loud: 2, as: 'stamp', then: 'huff', hold: 30 }),
  ] : [
    ['walk', (C) => (Math.abs(G.player.x - W) < 90 ? G.player.x : W)], turn(e), ['wait', 10],
    ...pick('intro', [
      [V(e, 'YOU AGAIN. I SAW YOU DIE. I WAS VERY PLEASED ABOUT IT.'), S('YOU KEEP TELLING PEOPLE NOBODY DIES HERE.')],
      [V(e, 'DO YOU NEVER STAY DEAD?'), S('I PICKED IT UP FROM YOUR STAFF.')],
      [V(e, 'BACK SO SOON? I HAD ONLY JUST SAT DOWN.'), S('HOW COULD ANYONE TELL?')],
      [V(e, 'HAVE YOU COME TO APOLOGISE?'), S('I HAVE COME ABOUT THE CAT.'), V(e, 'LEAVE HIM OUT OF THIS!', { loud: 1 })],
      [V(e, 'I HAVE BEEN PRACTISING THE SPEECH.'), S('KEEP IT SHORT. IT WOULD SUIT YOU.')],
      [V(e, 'HOW MANY TIMES MUST I KILL YOU, STRAKER?'), S('ONCE MORE THAN YOU HAVE. IT IS ALWAYS ONCE MORE.')],
    ]),
    ...down.slice(2), V(e, 'YOU WILL NEED A MAP TO FIND THE END OF ME!', { loud: 2, as: 'stamp', then: 'huff', hold: 16 }),
  ];
  start(e, steps, { close: true, cast: leans(s, { V: small(e, s) }), tick: () => fly(e, cup, s), world: (w, cx, cy) => { if (cup.t >= 0) draw(w, MAN, 'cup' + ((cup.t >> 2) & 7), Math.round(cup.x) - cx, Math.round(cup.y) - cy); }, end: () => { duck(1, 0.4); e.man.y = e.top; go(); } });
}
// the cup: over Straker's head, who does not move, and to pieces on the flags behind him
function fly(e, c, s) {
  if (c.t < 0) return; c.t++; c.x += c.vx; c.y += c.vy; c.vy += 0.36;
  if (c.y > e.fl - 4) { c.t = -1; sfx('candle'); voice.noise(0.12, 0.2, 5200, 2400, 4, 'bandpass'); for (let i = 0; i < 9; i++) G.parts.push({ x: c.x, y: e.fl - 3, vx: (Math.random() - 0.5) * 3 + s, vy: -1 - Math.random() * 2, c: i % 3 ? '#7a1124' : '#d9a633', s: 2, life: 30 + ((Math.random() * 20) | 0) }); chips(e, e.F, c.x, e.fl - 6, 3, 3); }
}

// ---------------------------------------------------------------- between two bodies. Who is speaking, and from where, is the body's own
const jaw = (e) => (k) => { e.jaw = k; };
const TEMPER = [['VELSCOUR, CALM', 'h0'], ['VELSCOUR, CROSS', 'h1'], ['VELSCOUR, RAGING', 'h2'], ['VELSCOUR, HURT', 'h3']];
const castOf = (e) => ({
  1: { V: { ...VELSCOUR, voice: 'lord', pace: 0.46, at: () => [e.x + e.face * 26, e.y - 132], head: () => [e.x + e.face * 26 - 22, e.y - 128, 44, 44], jaw: jaw(e), quake: 1 } },
  2: { V: { ...VELSCOUR, voice: 'beast', pace: 0.42, at: () => [e.x + e.face * 84, e.y - 158], jaw: jaw(e), quake: 1 } },
  3: { V: { ...VELSCOUR, voice: 'mount', pace: 0.44, at: () => [e.m - 4, e.fl - 262], head: () => [e.m - 34, e.fl - 250, 70, 70], jaw: jaw(e), quake: 1 }, B: { ...VELSCOUR, name: 'HIS STOMACH', voice: 'belly', pace: 0.24, col: '#e09af0', rule: '#8a2aa6', rule2: '#b85ad0', dim: '#b85ad0', hot: '#fff0ff', side: 'right', at: () => [e.m + 84, e.fl - 58], quake: 1 } },
  4: Object.fromEntries(TEMPER.map(([name, v], i) => ['H' + i, { ...VELSCOUR, name, voice: v, pace: [0.5, 0.6, 0.62, 0.4][i], at: () => { const h = (e.hs || [])[i]; if (h) h.said = e.t; return h ? [h.x, h.y - 104] : [e.m, e.fl - 160]; }, jaw: (k) => { const h = (e.hs || [])[i]; if (h) h.jaw = k; }, quake: i === 2 ? 1 : 0 }])),
  5: { V: { ...VELSCOUR, voice: 'all', pace: 0.42, at: () => [e.m + 96, e.fl - 196], side: 'right', max: 150, jaw: jaw(e), quake: 2 }, M: { ...VELSCOUR, voice: 'v', pace: 0.62, at: () => [e.m, e.fl - 344] } },
});
const X = (who, text, o) => ['say', who, text, o];
const TALK = {
  c1: [
    X('V', 'YOU HAVE… TORN… MY CLOAK.', { small: true }), S('IT WAS DRAGGING. YOU MIGHT HAVE TRIPPED.'),
    X('V', 'THAT WAS MY FINEST SHAPE! I SPENT FORTY YEARS ON THE JAW!', { loud: 1 }), S('IT WAS A GOOD JAW.'), X('V', '…THANK YOU.', { small: true }), ['wait', 26],
    S('AND THAT IS AS BIG AS IT GOES?'), ['wait', 30], X('V', 'NO.', { small: true, hold: 40 }), X('V', 'NO, STRAKER. THAT IS NOT AS BIG AS IT GOES!', { loud: 2, hold: 24 }),
  ],
  c2: [
    X('V', 'HOW IS A THING… YOUR SIZE… SO TIRING?', { small: true }), S('SIT.'), X('V', 'I DO NOT SIT! I AM NOBODY\'S HOUND!', { loud: 1 }),
    S('YOU FETCH WELL ENOUGH. HEAD FIRST, INTO YOUR OWN GLASS.'), X('V', 'I SLIPPED!', { loud: 1 }), S('SIT, VELSCOUR.'), ['wait', 24],
    X('V', 'VERY WELL. I WILL SIT. AND WHEN I SIT, THERE WILL BE NOWHERE LEFT FOR ANYONE ELSE TO STAND!', { loud: 2, hold: 24 }),
  ],
  c3: [
    X('V', 'DO NOT… SAY IT.', { small: true }), S('I HAVE SAID NOTHING.'), X('V', 'YOU WERE ABOUT TO SAY SOMETHING ABOUT THE STOMACH.'), ['wait', 16],
    X('B', 'HUNGRY.', { hold: 40 }), ['wait', 24], S('IT SPOKE FIRST.'), X('V', 'BE QUIET, BOTH OF YOU!', { loud: 1 }), X('B', 'MORE.', { hold: 34 }),
    S('YOU ARGUE WITH YOURSELF A GOOD DEAL.'), X('V', 'I DO NOT!', { loud: 1 }), X('B', 'WE DO.', { hold: 40 }),
    X('V', 'ONE MORE WORD! ONE MORE WORD OUT OF ANY OF US, AND SO HELP ME I WILL COME DOWN THERE AND—', { loud: 2, cut: true }),
  ],
  c4: [
    X('H0', 'GENTLEMEN. I BELIEVE THAT WE ARE LOSING.'), X('H1', 'YOU ARE LOSING. I WAS DOING RATHER WELL.'), X('H2', 'KILL HIM! WHY IS HE NOT KILLED? WHO WAS MEANT TO BE KILLING HIM?', { loud: 2 }),
    X('H3', 'HE CALLED US LITTLE.', { small: true }), S('WOULD YOU LIKE TO TAKE A VOTE? I CAN WAIT.'), ['wait', 30],
    X('H0', '…ALL THOSE IN FAVOUR OF BECOMING ABSOLUTELY EVERYTHING?'), X('H1', 'AYE.', { hold: 14 }), X('H3', 'AYE.', { small: true, hold: 14 }), X('H2', 'AYE! AYE! AYE!', { loud: 2, hold: 20 }), S('I SHOULD HAVE BROUGHT LUNCH.'),
  ],
  c5: [
    X('V', 'BEHOLD! I AM THE HALL! I AM THE TOWER! I AM THE HOUSE AND ALL WHO DWELL IN IT! WHAT DO YOU SEE, STRAKER?', { loud: 2 }), ['wait', 30],
    S('A VERY LARGE HAT.'), ['wait', 24], S('AND YOU. ON TOP OF IT. WAVING.'), X('M', 'I AM CONDUCTING!', { loud: 2, hold: 30 }),
  ],
};
const AGAIN = {
  c1: [[S('AND THAT IS AS BIG AS IT GOES?'), X('V', 'YOU KNOW VERY WELL IT IS NOT!', { loud: 2, hold: 12 })], [X('V', 'MY JAW AGAIN! WHY IS IT ALWAYS THE JAW?', { loud: 1, hold: 20 })]],
  c2: [[S('SIT.'), X('V', 'STOP SAYING THAT!', { loud: 2, hold: 12 })], [S('GOOD BOY.'), X('V', 'RIGHT!', { loud: 2, hold: 12 })]],
  c3: [[X('B', 'HUNGRY.', { hold: 24 }), X('V', 'NOT NOW!', { loud: 2, hold: 12 })], [X('B', 'HE IS BACK. GOOD.', { hold: 24 }), X('V', 'DO NOT ENCOURAGE HIM!', { loud: 1, hold: 12 })]],
  c4: [[X('H0', 'SAME AGAIN, GENTLEMEN?', { hold: 16 }), X('H2', 'AYE!', { loud: 2, hold: 10 })], [X('H1', 'I SAID WE SHOULD HAVE STARTED WITH EVERYTHING.', { hold: 24 })]],
  c5: [[S('NICE HAT.'), X('M', 'IT IS A CASTLE!', { loud: 2, hold: 14 })], [X('M', 'FROM THE TOP! AND ONE, AND TWO!', { loud: 1, hold: 14 })]],
};
function between(e, k, whole) {
  const n = +k[1], s = side(e), far = [0, 104, 172, 236, 262, 236][n], at = n < 3 ? () => e.x : () => e.m, C5 = n === 5;
  const steps = [['walk', () => { const p = G.player, d = p.x - at(); return Math.abs(d) >= far && Math.abs(d) < far + 70 ? p.x : Math.max(60, Math.min(G.rw - 60, at() + (Math.sign(d) || s) * far)); }, 200], ['do', () => { G.player.face = G.player.x < at() ? 1 : -1; }], ['wait', whole ? 16 : 4], ...(whole ? TALK[k] : pick(k, AGAIN[k]))];
  start(e, steps, { close: n < 3, cast: leans(s, castOf(e)[n]), camera: () => [n < 3 ? (G.player.x + e.x) / 2 : G.player.x * 0.3 + e.m * 0.7, e.fl + 26], end: () => { duck(1, 0.4); if (C5) e.begin = true; else { e.st = 'change'; e.tm = 0; } } });
}

// ---------------------------------------------------------------- time stops. The hall hangs in the air, and the man himself climbs down off the top of it
// (e.still: nothing of him is ticked, the world is drawn without its colours, and only the two of them have theirs)
function end(e) {
  const s = side(e), m = e.m, top = e.top; let F = null;
  const freeze = () => {
    e.still = true; e.step = spot; duck(0, 0.05); e.blaze = 0; G.shake = 0; e.noMan = true; e.man = { c: 'conduct_oh', t: 40, x: m, y: top - 244, flip: s < 0, look: false };
    voice.tone('sine', 1800, 60, 0.5, 0.2); voice.noise(0.5, 0.3, 6000, 80, 1, 'lowpass'); sfx('glint');
    for (let i = 0; i < 46; i++) { const a = Math.random() * 6.283, r = 70 + Math.random() * 300; fx(e, i % 4 ? 'chip' : 'lump', m + Math.cos(a) * r, top - 150 + Math.sin(a) * r * 0.5, { g: 0, life: 9000 }); }
  };
  // off the crown, onto the shoulder, onto the arm, onto the dais: a hop at a time
  const hop = (x, y, n = 34, h = 34) => ['till', (C, t) => { const q = e.man; if (t === 1) { q.x0 = q.x; q.y0 = q.y; q.flip = x < q.x; man(e, 'hop'); sfx('jump'); } const u = Math.min(1, Math.max(0, (t - 14) / n)); q.t = t < 14 ? t : t < 14 + n ? 20 + (t & 3) : Math.min(61, 40 + (t - 14 - n)); q.x = q.x0 + (x - q.x0) * u; q.y = Math.round(q.y0 + (y - q.y0) * u - 4 * h * u * (1 - u)); if (t === 14 + n) { sfx('land'); voice.noise(0.06, 0.16, 700, 200, 1); } if (t >= 14 + n + 20) { man(e, 'idle'); return true; } return false; }, 120];
  const stride = (x) => ['till', (C, t) => { const q = e.man; if (t === 1) man(e, 'walk'); const d = x - q.x; if (Math.abs(d) < 1) { man(e, 'idle'); q.flip = G.player.x < q.x; return true; } q.flip = d < 0; q.x += Math.sign(d) * Math.min(0.62, Math.abs(d)); return false; }, 300];
  const L = 'lecture', L2 = 'lecture2', spot = m + s * 74;
  const steps = [
    ['do', freeze], ['wait', 70], ['walk', () => m + s * 168, 200], turn(e), ['wait', 30],
    S('EVERYTHING HAS STOPPED.'), ['wait', 20],
    V(e, 'ONE MOMENT.', { hold: 24 }), hop(m + s * 156, top - 214), V(e, 'THERE ARE A GREAT MANY STAIRS.', { hold: 24 }), hop(m + s * 126, top - 108, 38, 26), V(e, 'DO NOT WATCH.', { small: true, hold: 30 }), S('I AM ADMIRING THE CEILING.'), hop(spot, top, 34, 20), ['wait', 20],
    ['do', () => { man(e, 'idle'); e.man.flip = s < 0; G.close = true; }], ['wait', 16],
    V(e, 'THERE. BETWEEN THE BLOW AND THE DYING THERE IS A SLIVER OF TIME. I WAS A HEALER. I HAVE SAT BESIDE A GREAT MANY DEATHS. I KNOW WHERE THE SLIVER IS KEPT.'),
    S('WHY HAVE I NOT STOPPED?'), V(e, 'I WANTED AN AUDIENCE.'), S('HOW LONG WILL THIS TAKE?'), V(e, 'NO TIME AT ALL. THAT IS RATHER THE POINT.'), ['wait', 20],
    V(e, 'YOU THINK THAT YOU HAVE ENDED ME. NOTHING ENDS! I HAVE HAD TWO HUNDRED YEARS TO READ, AND I HAVE READ ALL THE WAY DOWN TO THE BOTTOM OF THINGS. FIRST!', { as: 'grand', then: L }),
    V(e, 'THE WORLD KEEPS STRICT ACCOUNTS. NOTHING THAT WAS EVER WRITTEN IN IT CAN BE WHOLLY UNWRITTEN.', { as: L }), S('I COULD BURN A BOOK.'),
    V(e, 'AND EVERY WORD OF IT WOULD BE IN THE SMOKE, AND THE ASH, AND THE WARMTH ON YOUR HANDS! NOT LOST! ONLY VERY, VERY BADLY FILED.', { as: L, loud: 1 }), S('SO YOU WILL BE SMOKE.'), V(e, 'I WILL BE INFORMATION!', { loud: 1, as: 'stamp' }), S('YOU WILL BE A DRAUGHT.'), ['wait', 14],
    V(e, 'SECOND! THE SMALLEST THINGS ARE NOT IN ONE PLACE. THEY ARE IN EVERY PLACE THEY MIGHT BE, ALL AT ONCE, UNTIL SOMETHING LOOKS.', { as: L2, then: L2 }), S('I AM LOOKING.'), V(e, 'YES. IT IS EXTREMELY ANNOYING.'),
    V(e, 'THIRD! THROW ONE AT A WALL IT CAN NEVER CLIMB, AND NOW AND AGAIN IT IS SIMPLY FOUND ON THE OTHER SIDE. NOT OVER. NOT THROUGH. FOUND. THE THICKER THE WALL, THE LONGER THE ODDS. BUT NEVER NOUGHT, STRAKER. NEVER NOUGHT.', { as: L, then: L }),
    S('AND THE WALL IS DEATH.'), ['wait', 20], V(e, 'YOU ARE QUICKER THAN YOU LOOK.'), S('YOU ARE EXACTLY AS TALL AS YOU LOOK.'), ['do', () => man(e, 'huff')], ['wait', 44],
    V(e, 'FOURTH. THERE CAN NEVER BE TWO OF ME. IT IS FORBIDDEN. NO POWER IN THE WORLD MAY TAKE A THING UNKNOWN, AND COPY IT.', { as: L2, then: L2 }), S('THAT IS THE BEST NEWS I HAVE HAD ALL NIGHT.'),
    V(e, 'BUT IT MAY BE MOVED! WHOLE! PERFECT! ACROSS ANY GULF YOU LIKE, SO LONG AS THE FIRST ONE IS DESTROYED IN THE SENDING. DO YOU SEE WHAT YOU HAVE DONE? YOU HAVE NOT KILLED ME, YOU OAF. YOU HAVE POSTED ME!', { as: 'grand', then: 'grand', loud: 1 }),
    S('WHERE TO?'), ['do', () => man(e, 'idle')], ['wait', 26], V(e, 'NOT WHERE.', { small: true, hold: 40 }), V(e, 'WHEN.', { small: true, hold: 50 }), ['wait', 20],
    S('HOW MANY OF THESE ARE THERE?'), V(e, 'ELEVEN.'), S('TIME HAS STOPPED, AND I CAN STILL FEEL IT PASSING.'),
    V(e, 'FIFTH! THE SMALL LAWS HARDLY KNOW WHICH WAY TIME RUNS. PLAY THEM BACKWARDS, AND THEY DO NOT BLUSH. IT IS ONLY CROWDS THAT GROW OLD.', { as: L, then: L }),
    V(e, 'SO WHAT IS IT, TO BE BORN AGAIN? IT IS TRAVELLING IN TIME! THE SLOW WAY. FORWARD. AND WITHOUT ANY LUGGAGE.', { as: L2, then: L2 }), S('THAT IS JUST CALLED BEING BORN.'), V(e, 'YOU HAVE THE SOUL OF A GATEPOST!', { loud: 1, as: 'stamp' }),
    V(e, 'AND IF THE ROAD BENDS ROUND, AS I BELIEVE IT DOES, THEN I HAVE STOOD HERE BEFORE. I HAVE LOST THIS BEFORE. FOR A MAN WHO GOES BACK CAN ONLY EVER DO WHAT HE HAS ALREADY DONE.', { as: L, then: 'idle' }),
    S('THEN ONE OF YOU MIGHT HAVE THOUGHT TO DUCK.'), ['wait', 60], V(e, '…I SHALL MAKE A NOTE OF IT.', { small: true }),
    V(e, 'AND LAST! SHUT ANY WORLD IN A BOX, AND WAIT LONG ENOUGH, AND ALL OF IT COMES ROUND AGAIN. AS NEAR AS YOU LIKE. THIS HALL. THIS BLOW. YOU. ME.', { as: L2, then: L2 }), S('HOW LONG?'),
    V(e, 'WRITE DOWN A ONE. NOW WRITE NOUGHTS AFTER IT UNTIL THE STARS BURN OUT. YOU HAVE MADE A START ON THE NUMBER.', { as: L, then: 'idle' }), S('I WILL KEEP THE EVENING FREE.'), ['wait', 40],
    // the sliver runs out
    ['do', () => { sfx('glint'); voice.tone('sine', 1320, 660, 1.2, 0.07); man(e, 'last'); }], ['wait', 60], V(e, 'AH. THERE IT GOES.', { small: true, as: 'last', then: 'last', hold: 60 }), ['wait', 30],
    V(e, 'IS IT DAWN YET?', { small: true, as: 'last', then: 'last' }), S('NEARLY.'), ['wait', 30],
    V(e, 'SHE USED TO SAY THAT IT WAS THE BEST OF THE DAY. I NEVER FORGAVE IT FOR COMING WITHOUT HER.', { small: true, as: 'last', then: 'last' }), ['wait', 50], S('YOU COULD HAVE LET THE REST OF THEM SEE ONE.', { small: true }), ['wait', 44], V(e, '…YES.', { small: true, as: 'last', then: 'last', hold: 90 }), ['do', () => { G.close = false; }], ['wait', 50],
    V(e, 'I WILL BE BACK, STRAKER. IN A YEAR, OR IN A THOUSAND. WITH OTHER HANDS. UNDER ANOTHER NAME. AND GREATER THAN ANY OF THAT.', { as: 'point', then: 'point' }), V(e, 'AND YOU WILL NEVER KNOW ME.', { as: 'point', then: 'point' }), ['wait', 20], S('I WILL LOOK DOWN.'), ['wait', 40],
    V(e, 'TALLER! I WILL COME BACK TALLER! DO YOU HEAR ME, STRAKER? TALLER THAN—', { loud: 2, as: 'stamp', then: 'last', cut: true }),
    ['mark'],
    ['do', () => { G.close = e.talk = e.still = false; for (const f of e.fx) if (f.life > 8000) { f.life = 60 + ((f.n * 9) | 0); f.g = 0.22; f.fall = 1; f.t = 0; f.vy = -1; } man(e, 'last'); e.man.x = spot; e.man.y = top; e.man.flip = s < 0; F = e.F || filmFoe(e); collapse(e, F); e.blaze = 6; G.shake = 14; duck(0.5, 0.2); }],
    ['till', () => e.st !== 'collapse' || e.tm > 296, 360],
  ];
  start(e, steps, { duck: 0, cast: leans(s, { V: small(e, s) }), camera: () => [m + s * 60, e.fl + 26, 0.04], tick: (C) => { e.F = F || e.F; if (e.still) { G.tick--; if (C.T % 170 === 60) voice.tone('sine', 49, 47, 3.2, 0.12, { a: 1.2 }); } } });
}
// over what is left: nobody else is listening
function after(e) {
  need(MAN); film([['wait', 34], S('GOODNIGHT, LITTLE KING.', { small: true }), ['wait', 24]], { duck: 0.2, camera: () => [G.player.x * 0.5 + e.m * 0.5, e.fl + 26], end: () => storeSave() });
}
