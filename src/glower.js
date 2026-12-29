// What Lord Velscour does while he waits to be fought, on the title (src/title.js; his pictures are src/titlescene.js's): he looks
// straight out at whoever has the controller, then off to one side, then to the other, and back; and now and then he mutters
// something, under his breath, that he plainly means to be heard. What he says goes by the page (LINES), drawn from a shuffled pack
// the browser keeps, so that no visit begins like the last and nothing comes round again until he has said all the rest; when he says
// it is chance too. He turns to what he is talking about: Straker is to the west of him, his banner and the worse of the fires to the
// east. He faces front, and holds his tongue, while a page turns and when a journey is taken up. Every other letter is a grunt in the
// voice he has in the cutscenes, as loud as there, with the music drawn down under it. (A browser lets no page sound before something
// has been pressed on it, unless it knows the page well: `wake` in src/audio.js asks.)
// When the system asks for less motion his head and his mouth keep still, and a line is there all at once.
// The rules of his tongue: docs/CUTSCENES.md (Army of Darkness: swagger first, and then the laugh; never a joke that a later scene makes;
// never that he is small; nothing of Tessariel's), and on the title one more: it must make sense to somebody who has never played. He
// speaks of what is on the screen (the sun, the fire, the bell, the button, the man with the sword) and of nobody who is not.
import { text, textW, read, readW, wrap, sentence } from './font.js';
import { speak, duck } from './audio.js';
import { veil } from './assets.js';
import { SET } from './settings.js';

const FRONT = 2, WEST = 0, EAST = 4, { floor, round, max, min, random } = Math;   // the ways his head is painted: POSES in tools/art/title/lord.mjs
const VOWEL = /[AEIOUY]/, INK = '#04030c', RULE = '#a81d2b', NAME = '#d2433a', WORDS = '#e98a6a';
// [what he says, where he looks, when he may]. s: the journey under the finger, T: the title
const LINES = {
  press: [
    ['TAKE YOUR TIME, HERO. I KILLED THE MORNING.', FRONT],
    ['THE SUN TALKED BACK TO ME. ONCE.', FRONT],
    ['I KILLED THE SUN. YOU ARE NEXT ON THE LIST.', WEST],
    ['ANY BUTTON. PICK ONE. THEY ALL LEAD TO ME.', FRONT],
    ['PRESS THE BUTTON, HERO. THE DEAD HAVE NOT HAD LUNCH.', FRONT],
    ['GOOD NEWS! YOU GET TO MEET ME. THAT IS ALSO THE BAD NEWS.', FRONT],
    ['GO HOME, HERO. …NO? GOOD. I HATE IT WHEN THEY LISTEN.', FRONT],
    ['ONE MAN, AGAINST MY WHOLE ARMY. I ALMOST FEEL BAD. ALMOST.', WEST],
    ['HE BROUGHT ONE SWORD TO THE END OF THE WORLD. BLESS HIM.', WEST],
    ['NICE SWORD. IT WILL LOOK GOOD ON MY WALL. SO WILL YOU.', WEST],
    ['BRING THE SWORD. I NEED SOMETHING TO PICK MY TEETH WITH.', WEST],
    ['HOLD THAT POSE. I WANT TO REMEMBER YOU WITH A HEAD.', WEST],
    ['SWORD OUT. HAIR PERFECT. SHAME ABOUT THE DYING.', WEST],
    ['THAT CITY LOOKED AT ME FUNNY. NOW LOOK AT IT.', EAST],
    ['THAT IS MY V. IT IS THE LAST THING MOST PEOPLE READ.', EAST],
    ['ASK ME ABOUT THE LAST HERO. HE HOLDS MY DOOR OPEN NOW.', EAST],
    ['DEATH CAME FOR ME ONCE. I KEPT THE SCYTHE.', EAST],
    ['THE HORNS ARE REAL. SO IS THE BODY COUNT.', FRONT],
    ['THEY CALL ME THE DARK LORD. MY FRIENDS CALL ME THE DARK LORD.', FRONT],
    ['I AM NOT THE VILLAIN. …LOOK AT ME. OF COURSE I AM THE VILLAIN.', FRONT],
    ['SOMEBODY HAD TO BE THIS EVIL. YOU ARE WELCOME.', FRONT],
    ['SHH. LISTEN. THAT IS NOBODY COMING TO SAVE YOU.', EAST],
    ['KNEEL! …STILL STANDING? GOOD. WE DO IT THE FUN WAY.', FRONT],
    ['LIE DOWN NOW AND I WILL MAKE IT QUICK. BEST OFFER YOU WILL GET.', FRONT],
  ],
  slots: [
    ['YOU BEAT ME ONCE. ENJOY IT. THERE IS NO TWICE.', FRONT, (s) => s && s.cleared],
    ['THAT ONE CHEATED. I WANT A REMATCH.', FRONT, (s) => s && s.cleared],
    ['BACK FOR MORE? I LIKE A MAN WHO NEVER LEARNS.', FRONT, (s) => s && !s.cleared],
    [(s) => 'LEVEL ' + s.lvl + '? MY FRONT DOOR IS TOUGHER THAN THAT.', FRONT, (s) => s && !s.cleared && s.lvl > 1 && s.lvl < 60],
    [(s) => floor(s.time / 216000) + ' HOURS OF FIGHTING, AND I AM STILL HERE. THAT MUST STING.', FRONT, (s) => s && !s.cleared && s.time >= 216000 * 5],
    ['FRESH MEAT? STEP UP. THE FIRST DEATH IS FREE.', FRONT, (s) => !s],
    ['THREE HEROES, AND ONE OF ME. HARDLY FAIR. FETCH MORE.', FRONT, (s, T) => T.saves.every(Boolean)],
    ['HEAR THAT BELL? THAT WAS DINNER. YOU ARE DINNER.', FRONT],
    ['CHOOSE WELL. I AM DOING THE FLOORS IN RED.', WEST],
    ['PICK ONE. I WILL KILL ANY OF THEM. I AM NOT FUSSY.', WEST],
  ],
  slot: [
    ['COME ON, THEN. THE DOOR IS OPEN. SO IS THE GRAVE.', FRONT],
    ['YOU LIVED THROUGH LAST TIME. SLOPPY OF ME.', FRONT],
    ['WALK BACK IN. THEY WILL CARRY YOU OUT. IN BUCKETS.', WEST],
    ['STRAKER! WE WERE JUST TALKING ABOUT YOU. MOSTLY LAUGHING.', WEST],
  ],
  erase: [
    ['DO IT. ONE LESS FOR ME TO KILL.', FRONT],
    ['ERASE HIM? AND THEY CALL ME HEARTLESS.', FRONT],
  ],
  name: [
    ['A HERO NEEDS A GOOD NAME. SO DOES A VICTIM.', FRONT],
    ['WRITE IT CLEARLY. I LIKE TO KNOW WHO I AM STEPPING ON.', FRONT],
    ['NOBODY REMEMBERS THE NAME. THEY REMEMBER THE SCREAM.', WEST],
  ],
  settings: [
    ['TURN ME DOWN? NOBODY TURNS ME DOWN. NOT TWICE.', FRONT],
    ['TURN IT UP, HERO. I LIKE THEM TO HEAR ME COMING.', FRONT],
    ['NO SHAKING? WAIT TILL I HIT YOU. YOU WILL SHAKE.', FRONT, () => SET.shake === 0],
    ['QUIET, PLEASE. SOME OF US ARE TRYING TO END THE WORLD.', EAST],
  ],
};
export const everyLine = () => Object.values(LINES).flat().map(([l]) => (typeof l === 'function' ? l({ lvl: 17, time: 216000 * 6 }) : l));   // (tools/test_lore.mjs reads them)

// how long before he first speaks on a page (soonest where nobody stays long) and between one thing and the next: ticks, from and to; and STEP, those for each part of a turn of his head
const FIRST = { press: [150, 390], slots: [70, 230], slot: [50, 150], erase: [40, 120], name: [120, 300], settings: [90, 240] }, REST = [420, 1260], STEP = 9, within = ([a, b]) => a + floor(random() * (b - a));
// what he has said already, page by page, kept in the browser: a line is marked by its place on its page
const KEPT = 'vesperwrithe-mutters'; let said = null;
const heard = (page) => { if (!said) { said = {}; try { const k = JSON.parse(localStorage.getItem(KEPT)); for (const p in LINES) if (k && Array.isArray(k[p])) said[p] = k[p].filter((i) => LINES[p][i]); } catch (e) { /* none kept, or unreadable: he begins again */ } } return said[page] || (said[page] = []); };
function deal(T) {
  const all = LINES[T.mode] || [], s = T.saves[T.mode === 'slots' && T.sel < 3 ? T.sel : T.slot], can = all.map((l, i) => i).filter((i) => !all[i][2] || all[i][2](s, T)); if (!can.length) return null;
  const old = heard(T.mode), last = old[old.length - 1]; let left = can.filter((i) => !old.includes(i)); if (!left.length) { said[T.mode] = old.filter((i) => !can.includes(i)); left = can.length > 1 ? can.filter((i) => i !== last) : can; }   // (all said: the pack is shuffled again, but never the same thing twice running)
  const i = left[floor(random() * left.length)]; said[T.mode].push(i); try { localStorage.setItem(KEPT, JSON.stringify(said)); } catch (e) { /* private mode, or storage is full: kept till the page is closed */ }
  const [l, to] = all[i]; return { full: sentence(typeof l === 'function' ? l(s) : l).replace(/\bv\b/, 'V'), to };   // (his V is a name)
}
export function makeGlower() {
  const g = { pose: FRONT, want: FRONT, jaw: 0, say: null, talk: false }; let page = 'press', turn = 0, hold = 200, side = random() < 0.5 ? WEST : EAST, beat = 0, quiet = 0, due = within(FIRST.press), next = null, mouth = 0;
  const hush = () => { if (g.say) duck(1, 0.9); g.say = null; g.talk = false; g.jaw = 0; next = null; quiet = 0; };
  // busy: a page is turning, a journey is being taken up, or there is nowhere to put a word
  g.update = (T, busy, still) => {
    if (T.mode !== page) { page = T.mode; hush(); due = within(FIRST[page] || REST); }
    if (busy) { if (g.say || next) hush(); g.want = FRONT; hold = 150; beat = 0; }
    if (still) { g.pose = g.want = FRONT; } else if (g.pose !== g.want) { if (++turn >= (busy ? 2 : STEP)) { turn = 0; g.pose += Math.sign(g.want - g.pose); } } else turn = 0;
    if (busy) return;
    const S = g.say;
    if (S) {   // muttering: letter by letter, with a grunt to every other one, and his mouth going
      if (mouth > 0 && --mouth === 0) g.jaw = 0;
      if (S.n < S.full.length) { if (still) { S.n = S.full.length; return; } S.f += 0.42; while (S.n < min(S.full.length, floor(S.f))) { const c = S.full[S.n++].toUpperCase(); if (/[A-Z]/.test(c)) { const v = VOWEL.test(c); g.jaw = v ? 2 : 1; mouth = 5; if (++S.k % 2) speak('V', c); } else if (/[.!?,:;…]/.test(c)) { g.jaw = 0; if (S.n < S.full.length) S.f -= c === ',' ? 6 : 13; } } return; }
      if (++S.done > max(100, S.full.length * 2.6)) { hush(); due = within(REST); hold = 40; } return; }
    if (next) { if (g.pose === g.want) { g.talk = true; if (++next.wait > 16) { g.say = { full: next.full, n: 0, f: 0, k: 0, done: 0 }; next = null; duck(0.55, 0.3); } } return; }
    if (++quiet > due && g.pose === g.want) { next = deal(T); if (next) { next.wait = 0; g.want = still ? FRONT : next.to; beat = next.to === FRONT ? 0 : 3; } else quiet = 0; return; }
    // straight out; to one side; to the other; and back. He begins with the other side the next time
    if (!still && g.pose === g.want && --hold <= 0) { beat = (beat + 1) % 3; g.want = beat === 0 ? FRONT : beat === 1 ? side : EAST - side; if (beat === 0) side = EAST - side; hold = beat === 0 ? 170 + floor(random() * 130) : 64 + floor(random() * 60); if (beat > 2) beat = 0; }
  };
  // the slip it is written on, as in every scene (src/cine.js), to the east of him, never across him. A: { l, r, t, b } the room there is for
  // it; mouth: the row his mouth is on, which it then keeps to; far: too far off to point at him
  g.draw = (ctx, A) => {
    const S = g.say; if (!S || !S.n) return; const name = 'LORD VELSCOUR', most = A.r - A.l - 14; if (S.most !== most) { S.most = most; S.lines = wrap(S.full, most, readW); for (let m = most - 6; m > 60; m -= 6) { const l = wrap(S.full, m, readW); if (l.length > S.lines.length) break; S.lines = l; } }   // (as narrow as it will go in as many lines: no word left by itself)
    const L = S.lines, up = L.length * 11 + 17 <= A.b - A.t && textW(name) + 18 <= A.r - A.l ? 11 : 0, W = max(up && textW(name) + 4, ...L.map((l) => readW(l))) + 14, H = L.length * 11 + 6 + up,   // (up: the room his name takes, where there is any)
      x = round(A.l), y = round(max(A.t, min(A.b - H, A.mouth ? A.mouth - (H >> 1) : A.b))), m = A.mouth ? min(max(A.mouth, y + 8), y + H - 8) : y + H - 8;
    veil(ctx, x, y, W, H, INK, 16); ctx.fillStyle = RULE; ctx.fillRect(x, y, W, 1); ctx.fillRect(x, y + H - 1, W, 1); if (up) ctx.fillRect(x, y + 10, textW(name) + 10, 1);
    if (!A.far) { for (const [r, n] of [[-1, 4], [0, 7], [1, 4]]) ctx.fillRect(x - n, m + r, n, 1); }
    if (up) text(ctx, name, x + 5, y + 2, NAME); let left = S.n; L.forEach((l, i) => { if (left > 0) read(ctx, l.slice(0, left), x + 7, y + 3 + up + i * 11, WORDS); left -= l.length + 1; });
  };
  return g;
}
