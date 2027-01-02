// What the player sets for himself: how loud the music is, how loud everything else is, and how hard the picture shakes. It belongs to the device, not
// to a journey: kept in the browser beside the journeys, and the same in a trial and in the Second Night. The page of the book that
// sets it is in src/ui.js (drawSettingsPage), and the title opens the same one from its journeys (src/title.js); the levels are used by src/audio.js, the shake by src/main.js.
//   warnings: 0 by default. Set to 1 for the sound accompanying an enemy's attack signal.
//   music, sfx: 0 to TOP, TOP as it was mixed. shake: 0 none, 1 half, 2 full (none to begin with where the system asks for less motion).
import { setLevels } from './audio.js';
export const TOP = 10, SHAKES = ['NONE', 'HALF', 'FULL'];
const KEY = 'vesperwrithe.2d.settings', still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const fresh = () => ({ music: TOP, sfx: TOP, warnings: 0, shake: still && still.matches ? 0 : 2 }), most = { music: TOP, sfx: TOP, warnings: 1, shake: 2 };
export const SET = fresh();
// half way down the row should sound half as loud, and the ear does not hear a gain that way
const heard = (n) => (n / TOP) ** 1.7, hear = () => setLevels(heard(SET.music), heard(SET.sfx));
export const asItCame = () => { const d = fresh(); return Object.keys(d).every((k) => d[k] === SET[k]); };
function keep() { hear(); try { localStorage.setItem(KEY, JSON.stringify(SET)); } catch (e) { /* private mode, or storage is full: kept for this visit */ } }
export function turn(k, d) { const v = Math.max(0, Math.min(most[k], SET[k] + d)); if (v === SET[k]) return false; SET[k] = v; keep(); return true; }
export function putBack() { Object.assign(SET, fresh()); keep(); }
export const jolt = () => SET.shake / 2;   // the share of a shake that is seen
try { const was = JSON.parse(localStorage.getItem(KEY) || 'null'); if (was) for (const k of Object.keys(most)) if (Number.isInteger(was[k]) && was[k] >= 0 && was[k] <= most[k]) SET[k] = was[k]; } catch (e) { /* none kept, or unreadable: as it came */ }
hear();
