// The Hunter's Book (the owner's list, 24 December 2026): a page for every kind of foe in the game (src/huntbook.js, made by tools/bake_hunt.mjs), under the place it is
// met most. Three bounties a page, and a page filled pays; every tenth page is a rank, and makes him a little more than he was.
//   count    so many of them felled (two of the great, six of the small)
//   unhurt   one felled with not a blow taken, from anything, since the moment it had him in its sight
//   third    by what it is: `break` felled while it reels (src/stagger.js) or by one blow that takes seven tenths of its life, `heel` by the Heel, `sore` with a blow it cannot bear, `slip` within four seconds of a blow slipped at the last moment
// save.hunt = { kind: [felled, bits] }: 1, 2, 4 the bounties in that order, 8 the page paid.
import { G, ZOMBIES } from './state.js';
import { HUNTBOOK } from './huntbook.js';
import { KINDS } from './foes/index.js';
import { AREA } from './castle.js';
import { ROOMS } from './rooms.js';
import { askPic } from './assets.js';
import { number } from './fx.js';
import { sfx } from './audio.js';
import { placeDown } from './feats.js';
import { gainXp } from './player.js';

export const PLACES = Object.keys(HUNTBOOK), COUNT = 1, UNHURT = 2, THIRD = 4, PAID = 8;
const WHERE = {}; for (const a of PLACES) for (const k of Object.keys(HUNTBOOK[a])) WHERE[k] = a;
export const pageOf = (k) => (WHERE[k] ? HUNTBOOK[WHERE[k]][k] : null), statsOf = (k) => KINDS[k] || ZOMBIES[k];
export const placeName = (a) => ((AREA[a] && AREA[a].name) || (Object.values(ROOMS).find((r) => (r.area || r.theme || r.id) === a) || {}).name || a).toUpperCase();
export const pagesFilled = (s = G.save) => Object.values((s && s.hunt) || {}).filter((v) => v[1] & PAID).length;
export const PAGES_ALL = Object.keys(WHERE).length;
const SORE = { fire: 'FIRE', ice: 'FROST', storm: 'LIGHTNING', holy: 'HOLY LIGHT', dark: 'THE DARK', earth: 'STONE', wind: 'WIND', slash: 'A CUTTING EDGE', crush: 'A HEAVY HEAD', stab: 'A POINT', thrust: 'A THRUST', heavy: 'A HEAVY BLOW', throw: 'A THING THROWN', shoot: 'A SHOT' };
export const soreWords = (k) => { const w = [...new Set((statsOf(k).weak || []).map((q) => SORE[q]).filter(Boolean))]; return w.length > 1 ? w.slice(0, -1).join(', ') + ' OR ' + w[w.length - 1] : w[0] || ''; };
export const bounties = (k) => { const [third, n] = pageOf(k); return ['FELL ' + n + ' OF THEM', 'FELL ONE WITHOUT TAKING A BLOW', third === 'break' ? 'FILL ITS GOLD BAR, AND FELL IT AS IT STAGGERS' : third === 'heel' ? 'FELL ONE WITH THE HEEL' : third === 'slip' ? 'SLIP A BLOW, AND FELL IT RIGHT AFTER' : 'FELL ONE WITH WHAT IT CANNOT BEAR']; };
export const pays = (k) => 20 + 6 * statsOf(k).xp;
const WORD = { break: 'BROKEN', heel: 'BY THE HEEL', slip: 'SLIPPED AND FELLED', sore: 'WHERE IT HURTS' };

// each tick: which foes have him in their sight, and since when
export function updateHunt() { const p = G.player; if (!p) return; for (const e of G.enemies) if (e.sawT === undefined && !e.asleep && Math.abs(e.x - p.x) < 230 && Math.abs(e.y - p.y) < 130) e.sawT = G.tick; }
// how: a bit each for the last blow (src/foes.js, src/enemies.js): 1 it could not bear it, 2 it was reeling, 4 it was the Heel
export function fell(e, how = 0) {
  placeDown(e); const s = G.save, k = e.kind, P = pageOf(k); if (!P || e.boss || G.practice) return;
  s.hunt = s.hunt || {}; const q = s.hunt[k] || (s.hunt[k] = [0, 0]), [third, n] = P, was = q[1]; q[0]++; if (was & PAID) return; const p = G.player, said = [];
  if (q[0] >= n) q[1] |= COUNT;
  if (!(was & UNHURT) && (G.hurtT ?? -1) < (e.sawT ?? G.tick)) { q[1] |= UNHURT; said.push('UNHURT'); }
  if (!(was & THIRD) && (third === 'break' ? how & 2 : third === 'heel' ? how & 4 : third === 'slip' ? G.tick - (p.slipAt ?? -999) < 240 : how & 1)) { q[1] |= THIRD; said.push(WORD[third]); }
  said.forEach((w, i) => number(e.x, e.y - 52 - i * 12, w, '#ffd84a'));
  if ((q[1] & 7) !== 7) { if (said.length) sfx('tick'); return; }
  q[1] |= PAID; const st = statsOf(k), gold = pays(k); s.gold += gold; gainXp(st.xp * 3); number(e.x, e.y - 40, '+' + gold + ' GOLD', '#f7d868'); (G.gets = G.gets || []).push({ note: ['Hunt page filled:', st.name.replace(/^The /, ''), 'hunt'], t: 0 });
  const f = pagesFilled(s); if (f % 10 === 0) { const g = (f / 10) % 2 ? ['str', 'con'] : ['int', 'lck']; for (const w of g) s[w]++; G.gets.push({ note: ["Hunter's rank " + f / 10 + ':', g.map((w) => w.toUpperCase() + ' +1').join(', '), 'hunt'], t: 0 }); }
}
G.deeds = fell;   // (src/foes.js and src/enemies.js say what has gone down through this: they are read by tools that build no castle)

// the pictures: a sheet a place, two at the most, and none once the book is shut (docs/MEMORY.md)
const SHEETS = new Map();
export function huntPic(a) { const q = SHEETS.get(a); if (q) { q.at = performance.now(); return q.im; } const e = { im: null, at: performance.now() }; SHEETS.set(a, e); askPic('assets/hunt/' + a + '.png', (im) => { if (SHEETS.get(a) !== e) { if (im.close) im.close(); return; } e.im = im; }, () => { SHEETS.delete(a); }); while (SHEETS.size > 2) { let old = null; for (const [k, v] of SHEETS) if (k !== a && (!old || v.at < SHEETS.get(old).at)) old = k; drop(old); } return null; }
function drop(a) { const q = SHEETS.get(a); SHEETS.delete(a); if (q && q.im && q.im.close) q.im.close(); }
export const dropHunt = () => { for (const a of [...SHEETS.keys()]) drop(a); };
