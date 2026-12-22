// The kinds of the old families that have been remade from scratch: one module each (src/foes/redo/<kind>.js: kind,
// stats it changes, cloth, flame, and its own init / think / hit / die / draw), painted by
// tools/art/foes/redo/<family>/<kind>.mjs. Pure modules: nothing here imports the engine.
//
// WORKSHOP FORM (not the form that ships): each is loaded on its own so that one painter's half-written module cannot
// stop the game for the others. The shipped file imports the finished modules statically.
const LIST = ['witch', 'hexer', 'cultist', 'alchemist', 'astrologer', 'lichpriest', 'rimescholar', 'scribe', 'thurifer', 'stormcaller', 'haemomancer', 'illusionist', 'apprentice', 'augur', 'emberadept', 'rimemagus', 'stormmagus', 'blinker', 'wardweaver', 'necromancer', 'bonewitch', 'blindaugur', 'bloodacolyte', 'convict', 'headsman', 'brander', 'turnkey', 'ironwidow', 'pillory', 'hangman', 'flagellant', 'brute', 'inquisitor', 'starveling', 'boltwarden', 'butler', 'maid', 'jester', 'valet', 'footman', 'herald', 'seamstress', 'candlepage', 'doll', 'marionette', 'ballerina', 'dressform', 'puppethand', 'jackbox', 'rat', 'ratking', 'hound', 'wolf', 'boar', 'bear', 'cat', 'twinhound', 'ape', 'mole', 'mastiff', 'quillhog'];
export const REDONE = [];
for (const k of LIST) {
  try { const m = (await import('./' + k + '.js')).default; if (m) REDONE.push(m); }   // (a stub exports null: not begun)
  catch (e) { console.warn('remade foe ' + k + ' did not load: ' + e.message); }
}
