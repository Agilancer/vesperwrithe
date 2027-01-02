// THE SECOND NIGHT (the owner's list, 24 December 2026): the bell strikes midnight again, and none of it has happened. Begun from the page of a journey that has been brought to its
// end, into an empty one (src/title.js), so the first is still there. It can be begun again from a second, and so on.
//   He keeps what he is and what he carries: level, arms, harness, spells, familiars, charts, gold, the Hunter's Book and his gold corners. He has lost the relics, the lords live, every
//   way is shut again and every chest is full, and what is in them is of the deep tiers.
//   THE CAST      the same places, other people: src/nightcast.js, made by tools/bake_night.mjs from the encounter book, each place peopled by its own and its neighbours'.
//   THE MEASURE   everyone is as strong against him as he was the first time (src/match.js), and a little over (LIFE, BITE), and he goes on growing (GROWN): what he was as the night
//                 began is written on the journey (save.night), so what he puts on afterwards is his gain.
//                 A common foe is worth about a hundred and seventieth of a level wherever it stands, and a lord's soul one level.
//   THE SWORN     now and then one of a company is sworn, and has flames over its head: two of gold, and it is faster and rests half as long between its blows; one of blue, and only a heavy blow, the Heel or the sure
//                 blow after a slip stops it; three of red, and it bursts a moment after it falls, on him or on whoever else stands there. They carry more.
//   The lords have something new to say (LINES).
import { G, newSave, xpFor, clamp, irnd } from './state.js';
import { AREA, roomLv } from './castle.js';
import { lifeFor, biteFor, heNow } from './match.js';
import { CAST, SWORN } from './nightcast.js';
import { hurtPlayer, atkPower } from './player.js';
import { smite } from './enemies.js';
import { spawnFx } from './fx.js';
import { sfx } from './audio.js';
import { attackCue } from './gameSounds.js';
import { teach, pickTiered } from './magic.js';
import { RAMP } from './afflict.js';
import { grid, INK, GOLD } from './ui.js';
import { foeTop } from './scenario.js';

const LIFE = (n) => 1.05 + 0.1 * n, BITE = (n) => 1.15 + 0.15 * n, GROWN = { life: 0.6, atk: 0.12, def: 0.06 };
const KEEP = ['name', 'lvl', 'xp', 'hpMax', 'mpMax', 'str', 'con', 'lck', 'int', 'gold', 'vials', 'weapons', 'equip', 'equip2', 'items', 'spells', 'fams', 'famXp', 'charts', 'eq', 'outfit', 'shelf', 'codex', 'loreSeen', 'taught', 'thirst', 'hunt', 'corners', 'clears', 'kills'];
const NAMES = ['', 'The Second Night', 'The Third Night', 'The Fourth Night', 'The Fifth Night'];
export const nightName = (sv) => NAMES[((sv.night && sv.night.n) || 0) + 1] || 'Another Night';
// the new journey, out of the one he has finished
export function nextNight(sv) {
  const s = newSave(); for (const k of KEEP) if (sv[k] !== undefined) s[k] = JSON.parse(JSON.stringify(sv[k])); s.hp = s.hpMax; s.mp = s.mpMax; s.crown = false; if (sv.abil && sv.abil.ph_twin) s.abil.ph_twin = 1; s.gate = s.keep = 1; s.vials = clamp(s.vials || 0, 3, 9);
  const was = G.save; G.save = s; s.night = { n: ((sv.night && sv.night.n) || 0) + 1, lvl: s.lvl, ...heNow() }; G.save = was; return s;
}
// as a journey is taken up (src/main.js start): G.night while it is one of these, and nothing else
export function nightfall() {
  const N = !G.trial && G.save && G.save.night; if (!N || !(N.n > 0)) { G.night = null; return; } const k = (lv) => clamp(lv / 23, 0, 1), he = (lv) => ({ life: N.life * (1 + GROWN.life * k(lv)), atk: N.atk * (1 + GROWN.atk * k(lv)), def: N.def * (1 + GROWN.def * k(lv)) });
  G.night = { n: N.n, key: '~' + [N.n, N.lvl, N.life, Math.round(N.atk), N.def].join(), life: (lv) => lifeFor(he(lv), lv) * LIFE(N.n), bite: (a) => { const lv = roomLv(G.room) || 0; return biteFor(he(lv), lv, a) * BITE(N.n); },
    xp: (b, lv) => Math.max(1, Math.round((b / 15) * 0.006 * xpFor(N.lvl + lv * 1.4))), tier: (lv) => Math.min(17, 13 + Math.floor((lv || 0) / 5)), at: (r, i, s) => { const c = CAST[r.id], w = SWORN[r.id], o = c && c[i] ? { ...s, kind: c[i] } : s; return w && w[0] === i ? { ...o, opt: { ...o.opt, sworn: w[1] } } : o; }, line: (area) => LINES[area] };
}

// ---- the sworn
const TELL = { q: 'ONE OF THEM IS SWORN. GOLD FLAMES: IT IS FASTER, AND RESTS HALF AS LONG.', i: 'ONE OF THEM IS SWORN. A BLUE FLAME: LIGHT BLOWS WILL NOT STOP IT. A HEAVY ONE WILL, OR THE HEEL.', e: 'ONE OF THEM IS SWORN. RED FLAMES: STAND CLEAR WHEN IT FALLS, OR LEAVE THE OTHERS TO IT.' };
const swornHere = () => G.night || G.room?.area === 'inverted';   // (the reflection has them on any night: src/encounters/inverted.js)
const WAIT = 52, WIDE = 46, HIGH = 44; let blasts = [], room = '';
export function updateNight() {
  if (!swornHere()) return; if (room !== G.roomId) { room = G.roomId; blasts = []; } const p = G.player;
  for (const e of G.enemies) { if (!e.sworn) continue;
    if (!e.swore) { e.swore = 1; const k = e.sworn === 'i' ? 1.5 : 1.2; e.hp = Math.round(e.hp * k); if (e.hpMax) e.hpMax = Math.round(e.hpMax * k); }
    if (e.dead || e.dying || e.state === 'death') { if (e.swore === 1) { e.swore = 2; fell(e); } continue; }
    if (e.sworn === 'q' && e.cd > 1) e.cd--; if (Math.abs(e.x - p.x) < 190 && Math.abs(e.y - p.y) < 90) teach('sworn_' + e.sworn, TELL[e.sworn]);
  }
  for (const b of blasts) if (++b.t === WAIT) {
    spawnFx('burst_big', b.x, b.y - 18, { front: true }); spawnFx('burst', b.x - 22, b.y - 10, { front: true, flip: true }); spawnFx('burst', b.x + 22, b.y - 10, { front: true }); sfx('slam'); G.shake = Math.max(G.shake, 7); const near = (x, y) => Math.abs(x - b.x) < WIDE && y > b.y - HIGH && y < b.y + 12;
    if (near(p.x, p.y)) hurtPlayer(b.atk, b.x, { heavy: true }); for (const z of G.enemies.slice()) if (!z.dead && !z.dying && !z.boss && near(z.x, z.y)) smite(z, Math.round(atkPower() * 2.5), b.x, b.y - 30, { cls: 'heavy' });
  }
  blasts = blasts.filter((b) => b.t < WAIT + 10);
}
function fell(e) {
  for (let i = 0; i < 6; i++) G.drops.push({ type: 'coin', x: e.x + irnd(-8, 8), y: e.y - 24, vx: irnd(-12, 12) / 10, vy: -irnd(20, 36) / 10, t: 0, rest: false, v: 12 + (e.lv || 0) * 4 });
  if (Math.random() < 0.34) { const it = pickTiered(14, 17); if (it) G.drops.push({ type: 'weapon', x: e.x, y: e.y - 24, vx: 0, vy: -3.2, t: 0, rest: false, item: it }); }
  if (e.sworn === 'e') { blasts.push({ x: Math.round(e.x), y: Math.round(e.y), t: 0, atk: 9 + (e.lv || 0) * 6 }); attackCue('tell'); }
}
// three flames, the middle one taller: two frames of each, the light in the heart of them
const cut = (L) => L.map((t) => t.split('|')), BIG = cut(['...o...|..oBo..|..oBo..|.oCBo..|.oCBBo.|oCBABo.|oCBAABo|oCAAABo|oCBAABo|.oCBBo.|..ooo..', '...o...|..oBo..|...oBo.|..oBBo.|.oCBBo.|.oCBABo|oCBAABo|oCBAAAo|oCBAABo|.oCBBo.|..ooo..']), SMALL = cut(['..o..|.oBo.|.oBo.|oCBBo|oCABo|oCAAo|oCABo|.ooo.', '..o..|.oBo.|..oBo|.oBBo|oCBAo|oCAAo|oCABo|.ooo.']);
const TONES = { q: GOLD.slice(1), i: RAMP.frost, e: RAMP.bleed }, pal = {}, palOf = (v) => (pal[v] = pal[v] || { o: INK, A: TONES[v][4], B: TONES[v][3], C: TONES[v][v === 'e' ? 2 : 1] });
export function drawNight(w, cx, cy) {
  if (!swornHere()) return; const still = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, at = (k) => (still ? 0 : ((G.tick >> 3) + k) & 1);
  for (const e of G.enemies) {   // over the top of what is painted of it, and over its gold bar while that shows
    if (!e.sworn || e.dead || e.dying || e.state === 'death' || e.untargetable) continue; const x = Math.round(e.x) - cx, y = Math.round(foeTop(e)) - (e.shk && e.shk.v > 0 ? 11 : 5) - cy; if (x < -20 || x > G.ww + 20) continue; const P = palOf(e.sworn);
    if (e.sworn === 'i') { grid(w, x - 3, y - 13, BIG[at(0)], P); continue; } const d = e.sworn === 'q' ? 4 : 9;   // two of gold, one of blue, three of red: told apart by their number too
    grid(w, x - d - 2, y - 10, SMALL[at(0)], P); grid(w, x + d - 3, y - 10, SMALL[at(1)], P, true); if (e.sworn === 'e') grid(w, x - 3, y - 15, BIG[at(0)], P);
  }
  // where a red one fell: a post at each end of what it will reach, a band between that closes on the place, and its flames over what lies there
  const box = (c, x, y, a, b) => { w.fillStyle = c; w.fillRect(x, y, a, b); }, P = palOf('e'), B = RAMP.burn;
  for (const b of blasts) { if (b.t >= WAIT) continue; const r = Math.round(WIDE - (WIDE - 8) * (b.t / WAIT)), x = b.x - cx, y = b.y - cy, on = b.t > WAIT - 14 ? (b.t >> 1) & 1 : (b.t >> 2) & 1, n = WIDE - r;
    for (const s of [-1, 1]) { const l = s < 0 ? x - WIDE : x + r; if (n) { box(INK, l, y - 3, n, 1); box(B[3], l, y - 2, n, 1); box(B[1], l, y - 1, n, 2); } box(INK, x + s * WIDE - 2, y - 11, 5, 12); box(on ? P.A : B[3], x + s * WIDE - 1, y - 10, 3, 10); }
    grid(w, x - 3, y - 40, BIG[on], P); grid(w, x - r - 3, y - 36, SMALL[on], P); grid(w, x + r - 2, y - 36, SMALL[1 - on], P, true); }
}

// ---- what a lord says when he sees who it is
const LINES = {
  caldris: 'I FELL ONCE. SO I HAVE TAKEN A THIRD VOW.', road: 'YOU WENT PAST ME LAST TIME. I HAVE HAD ALL NIGHT TO DIG.', hall: 'HE STILL DOES NOT RECEIVE. LEAST OF ALL YOU.', chainmarket: 'YOUR DEBT HAS GATHERED INTEREST.', cinder: 'YOU PUT ME OUT. I HAVE RELIT.',
  rookeries: 'THE ROOKS SAID YOU WERE BACK. THEY NEVER FORGET A SCARF.', wharf: 'I TOLD YOU THE TIDE BRINGS THEM ALL BACK.', tanners: 'I KNOW YOUR STEP NOW. I LAY AND LISTENED TO IT LEAVE.', boneyards: 'I DUG YOU A GRAVE LAST TIME, AND ENDED UP IN IT.', barracks: 'CURFEW, STRANGER. AGAIN.',
  magesrise: 'I HAVE WARDED THE WARDS.', dukesrow: 'YOUR NAME HAS BEEN STRUCK FROM THE LIST. TWICE.', approach: 'SOMEBODY PASSED ME ONCE. NOBODY PASSES ME TWICE.', cloister: 'STILL. YOU WERE NOT STILL LAST TIME EITHER.', undercroft: 'THE ONE THAT GOT AWAY. HE HAS FATTENED NICELY.',
  chapel: 'WE HAVE PUT YOU IN OUR PRAYERS. NEAR THE END.', stacks: 'RETURNED AT LAST. AND SO VERY OVERDUE.', lab: 'WE SAID THERE WOULD BE MORE OF US.', aqueduct: 'THE WATER KNOWS THE TASTE OF HIM.', ossuary: 'EVERY SKULL IS BACK WHERE IT WAS. IT TOOK THEM ALL NIGHT.', armoury: 'WE HAVE CHANGED THE LOCKS. BOTH OF THEM.',
  conservatory: 'YOU TRAMPLED MY BEDS. I HAVE REPLANTED.', menagerie: 'EVERY ONE OF ITS HEADS REMEMBERS HIM.', mirrors: 'I KEPT YOUR REFLECTION. IT HAS BEEN PRACTISING.', foundry: 'YOU STRUCK ME WHILE I WAS HOT. THAT IS HOW STEEL IS MADE.', clock: 'THE SAME HOUR, LORD STRAKER. I WOUND IT BACK MYSELF.', observatory: 'THE STARS SAID YOU WOULD WIN. ONCE.',
  ramparts: 'WE HAVE NOT FED THE WYVERN SINCE YOU LEFT.', oubliette: 'I SAID NOBODY COMES UP. YOU MADE A LIAR OF ME.', keep: 'HEAR YE: THE LORD IS OUT. HE ASKED ME TO SAY SO.',
};
export const nightLines = LINES;
