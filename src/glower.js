// What Lord Velscour does while he waits to be fought, on the title (src/title.js; his pictures are src/titlescene.js's): he looks
// straight out at whoever has the controller, then off to one side, then to the other, and back; and now and then he mutters
// something, under his breath, that he plainly means to be heard. What he says goes by the page (LINES), and he turns to what he is
// talking about: Straker is to the west of him, his banner and the worse of the fires to the east. He never says the same thing twice
// until he has said all the rest. He faces front, and holds his tongue, while a page turns and when a journey is taken up.
// When the system asks for less motion his head and his mouth keep still, and a line is there all at once.
// The rules of his tongue: docs/CUTSCENES.md (Army of Darkness: a great boast, tripped up by something petty; never a joke that a later scene makes; easily hurt; never that he is small; nothing of Tessariel's).
import { text, textW, read, readW, wrap, sentence } from './font.js';
import { speak } from './audio.js';
import { veil } from './assets.js';

const FRONT = 2, WEST = 0, EAST = 4, { floor, round, max, min, random } = Math;   // the ways his head is painted: POSES in tools/art/title/lord.mjs
const VOWEL = /[AEIOUY]/, INK = '#04030c', RULE = '#a81d2b', NAME = '#d2433a', WORDS = '#e98a6a';
// [what he says, where he looks, when he may]. s: the journey under the finger, T: the title
const LINES = {
  press: [
    ['I PUT OUT THE SUN. HE BROUGHT A SCARF.', WEST],   // (always the first of a visit)
    ['ANY BUTTON, YOU OAF. IT IS NOT A RIDDLE.', FRONT],
    ['ONE MAN. ONE SWORD. GRIBB, HOLD ME.', WEST],
    ['HURRY UP. I AM IMMORTAL, NOT PATIENT.', FRONT],
    ['I BURNT A WHOLE CITY TO LIGHT MY GOOD SIDE.', EAST],
    ['LOOK AT HIM. HE HAS BEEN PRACTISING THAT POSE.', WEST],
    ['THE HORNS ARE REAL. STOP LOOKING AT THEM.', FRONT],
    ['NICE COAT. I WILL HAVE IT CLEANED, AFTER.', WEST],
    ['THE WIND DOES THAT FOR EVERYBODY, STRAKER.', WEST],
    ['SIT DOWN, HERO. YOU WILL BE DYING FOR HOURS.', FRONT],
    ['I HAVE TWELVE WALLS AND A MOAT. HE HAS HAIR.', WEST],
    ['COME AND DIE. BRING A FRIEND. BRING A SNACK.', FRONT],
    ['THAT IS A V. FOR VELSCOUR. I DREW IT MYSELF.', EAST],
    ['KNEEL! …NO? IT USUALLY WORKS.', FRONT],
    ['I SHALL DRINK FROM YOUR SKULL! …IS IT CLEAN?', FRONT],
  ],
  slots: [
    ['WE DO NOT TALK ABOUT THAT ONE.', EAST, (s) => s && s.cleared],
    ['BACK AGAIN? I HAD ONLY JUST MOPPED YOU UP.', FRONT, (s) => s && !s.cleared],
    [(s) => 'LEVEL ' + s.lvl + '? I HAVE SCRAPED WORSE OFF A BOOT.', FRONT, (s) => s && !s.cleared && s.lvl > 1 && s.lvl < 60],
    [(s) => floor(s.time / 216000) + ' HOURS. YOU COULD HAVE LEARNT THE LUTE.', EAST, (s) => s && s.time >= 216000 * 5],
    ['AN EMPTY PAGE. YOUR BEST WORK YET.', FRONT, (s) => !s],
    ['YOU BROKE MY BELL! WHO RAISED YOU? I WILL!', FRONT],
    ['PICK ONE. THEY ALL END IN SCREAMING. NOT MINE.', WEST],
    ['GRIBB SAYS HELLO. GRIBB HAS BEEN SPOKEN TO.', EAST, (s) => s],
    ['CHOOSE YOUR HERO. I HAVE DUG FOR ALL THREE.', FRONT],
  ],
  slot: [
    ['SEND HIM IN! I HAVE PUT OUT THE GOOD SPIKES.', WEST],
    ['HE WAS DOING SO WELL. NO, HE WAS NOT.', WEST],
    ['I KEPT YOUR PLACE. IT IS SIX FEET LONG.', FRONT],
    ['COME ON, THEN. I HAVE HAD MY HORNS POLISHED.', FRONT],
  ],
  erase: [
    ['DO IT. DO IT. …WHAT? I SAID NOTHING.', FRONT],
    ['THAT EASY? I HAVE BEEN USING AN ARMY!', FRONT],
  ],
  name: [
    ['KEEP IT SHORT. IT HAS TO FIT ON A STONE.', FRONT],
    ['I KILLED A MAN CALLED THAT. HE COOKS NOW.', EAST, (s, T) => T.name.length > 2],
    ['WHATEVER YOU CHOOSE, I SHALL SAY IT WRONG.', WEST],
  ],
};
export const everyLine = () => Object.values(LINES).flat().map(([l]) => (typeof l === 'function' ? l({ lvl: 17, time: 216000 * 6 }) : l));   // (tools/test_lore.mjs reads them)

const FIRST = { press: 330, slots: 240, slot: 110, erase: 110, name: 240 }, REST = [900, 1500], STEP = 9;   // ticks before he first speaks on a page (soonest where nobody stays long), between one thing and the next, and for each part of a turn of his head
export function makeGlower() {
  const said = new Set(), g = { pose: FRONT, want: FRONT, jaw: 0, say: null, talk: false }; let page = 'press', turn = 0, hold = 200, side = WEST, beat = 0, quiet = 0, due = FIRST.press, next = null, mouth = 0;
  const hush = () => { g.say = null; g.talk = false; g.jaw = 0; next = null; quiet = 0; };
  const pick = (T) => { const s = T.saves[T.mode === 'slots' ? T.sel : T.slot], can = (LINES[T.mode] || []).filter(([, , ok]) => !ok || ok(s, T)); if (!can.length) return null; let L = can.filter((l) => !said.has(l)); if (!L.length) { can.forEach((l) => said.delete(l)); L = can; } const l = L[said.size || T.mode !== 'press' ? floor(random() * L.length) : 0]; said.add(l); return { full: sentence(typeof l[0] === 'function' ? l[0](s) : l[0]), to: l[1] }; };
  // busy: a page is turning, a journey is being taken up, or there is nowhere to put a word
  g.update = (T, busy, still) => {
    if (T.mode !== page) { page = T.mode; hush(); due = FIRST[page] || 240; }
    if (busy) { if (g.say || next) hush(); g.want = FRONT; hold = 150; beat = 0; }
    if (still) { g.pose = g.want = FRONT; } else if (g.pose !== g.want) { if (++turn >= (busy ? 2 : STEP)) { turn = 0; g.pose += Math.sign(g.want - g.pose); } } else turn = 0;
    if (busy) return;
    const S = g.say;
    if (S) {   // muttering: letter by letter, with a grunt to every other one, and his mouth going
      if (mouth > 0 && --mouth === 0) g.jaw = 0;
      if (S.n < S.full.length) { if (still) { S.n = S.full.length; return; } S.f += 0.42; while (S.n < min(S.full.length, floor(S.f))) { const c = S.full[S.n++].toUpperCase(); if (/[A-Z]/.test(c)) { const v = VOWEL.test(c); g.jaw = v ? 2 : 1; mouth = 5; if (++S.k % 2) speak('V', c, 0, true); } else if (/[.!?,:;…]/.test(c)) { g.jaw = 0; if (S.n < S.full.length) S.f -= c === ',' ? 6 : 13; } } return; }
      if (++S.done > max(100, S.full.length * 2.6)) { hush(); due = REST[0] + floor(random() * (REST[1] - REST[0])); hold = 40; } return; }
    if (next) { if (g.pose === g.want) { g.talk = true; if (++next.wait > 16) { g.say = { full: next.full, n: 0, f: 0, k: 0, done: 0 }; next = null; } } return; }
    if (++quiet > due && g.pose === g.want) { next = pick(T); if (next) { next.wait = 0; g.want = still ? FRONT : next.to; beat = next.to === FRONT ? 0 : 3; } else quiet = 0; return; }
    // straight out; to one side; to the other; and back. He begins with the other side the next time
    if (!still && g.pose === g.want && --hold <= 0) { beat = (beat + 1) % 3; g.want = beat === 0 ? FRONT : beat === 1 ? side : EAST - side; if (beat === 0) side = EAST - side; hold = beat === 0 ? 170 + floor(random() * 130) : 64 + floor(random() * 60); if (beat > 2) beat = 0; }
  };
  // the slip it is written on, as in every scene (src/cine.js). A: { l, r, t, b, x, y } the room there is for it and where his mouth is; under: it
  // hangs below him, or else stands to the east of him; far: too far off to point at him
  g.draw = (ctx, A) => {
    const S = g.say; if (!S || !S.n) return; const name = 'LORD VELSCOUR', most = A.r - A.l - 14; if (S.most !== most) { S.most = most; S.lines = wrap(S.full, most, readW); for (let m = most - 6; m > 60; m -= 6) { const l = wrap(S.full, m, readW); if (l.length > S.lines.length) break; S.lines = l; } }   // (as narrow as it will go in as many lines: no word left by itself)
    const L = S.lines, up = L.length * 11 + 17 <= A.b - A.t && textW(name) + 18 <= A.r - A.l ? 11 : 0, W = max(up && textW(name) + 4, ...L.map((l) => readW(l))) + 14, H = L.length * 11 + 6 + up,   // (up: the room his name takes, where there is any)
      x = round(A.under ? min(max(A.x - W / 2, A.l), A.r - W) : A.l), y = round(max(A.t, A.b - H));
    veil(ctx, x, y, W, H, INK, 16); ctx.fillStyle = RULE; ctx.fillRect(x, y, W, 1); ctx.fillRect(x, y + H - 1, W, 1); if (up) ctx.fillRect(x, y + 10, textW(name) + 10, 1);
    if (A.under) { const a = round(A.x); ctx.fillRect(a - 2, y - 1, 5, 1); ctx.fillRect(a - 1, y - 2, 3, 1); ctx.fillRect(a, y - 4, 1, 2); } else if (!A.far) { const m = y + H - 8; for (const [r, n] of [[-1, 4], [0, 7], [1, 4]]) ctx.fillRect(x - n, m + r, n, 1); }
    if (up) text(ctx, name, x + 5, y + 2, NAME); let left = S.n; L.forEach((l, i) => { if (left > 0) read(ctx, l.slice(0, left), x + 7, y + 3 + up + i * 11, WORDS); left -= l.length + 1; });
  };
  return g;
}
