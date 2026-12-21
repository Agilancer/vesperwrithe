// The Black Procession's repainted companies: each has a module of its own in src/foes/procession_arts/ (pNN.js) with
// the moves it adds to its drill, what it wears (src/foecloth.js) and burns (src/flames.js), and how it guards
// itself. Pure data and behaviour, like every family module: nothing here imports the engine (the castle builder
// reads the roster in node), and each hook is handed F and this family's helpers X (src/foes/procession.js).
//
// WORKSHOP FORM (not the form that ships): while many painters write their modules at once, one that does not yet
// parse must not stop the game for the others, so each is loaded on its own and a failure is only a warning. The
// shipped file imports the finished modules statically.
const LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 21, 22, 23, 24, 25, 26, 27, 28, 29, 31, 32, 33, 34, 35, 36];
export const ARTS = {};
for (const n of LIST) {
  try { ARTS[n] = (await import('./procession_arts/p' + String(n).padStart(2, '0') + '.js')).default; }
  catch (e) { console.warn('procession arts ' + n + ' did not load: ' + e.message); }
}
