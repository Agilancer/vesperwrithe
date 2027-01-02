// The game's own pixel type, drawn here bit by bit. Three faces:
//   plain   - a 5 x 7 capital face for numbers, labels and the book's tables (lower case is drawn as capitals);
//   read    - "Vesper Book", the plain capitals with a true lower case (x-height 5, descenders 2): everything that is
//             READ rather than glanced at. A sign, a notice, what someone says, what a found thing does;
//   display - "Velscour", a blackletter-leaning face with capitals 10 px tall and a 7 px lower case, for area
//             names, banners and page titles. Heavy two-pixel stems, pen-angle heads and feet, chamfered bowls.
// Nothing is ever scaled: a caller that asks for scale 2 gets the display face instead.

// ---- plain face: rows top to bottom, 7 rows to the baseline (an 8th and 9th row hang below it)
const PLAIN = {
  A: '01110 10001 10001 11111 10001 10001 10001', B: '11110 10001 10001 11110 10001 10001 11110', C: '01111 10000 10000 10000 10000 10000 01111', D: '11110 10001 10001 10001 10001 10001 11110',
  E: '11111 10000 10000 11110 10000 10000 11111', F: '11111 10000 10000 11110 10000 10000 10000', G: '01111 10000 10000 10011 10001 10001 01111', H: '10001 10001 10001 11111 10001 10001 10001',
  I: '111 010 010 010 010 010 111', J: '00111 00010 00010 00010 00010 10010 01100', K: '10001 10010 10100 11000 10100 10010 10001', L: '10000 10000 10000 10000 10000 10000 11111',
  M: '10001 11011 10101 10101 10001 10001 10001', N: '10001 11001 10101 10011 10001 10001 10001', O: '01110 10001 10001 10001 10001 10001 01110', P: '11110 10001 10001 11110 10000 10000 10000',
  Q: '01110 10001 10001 10001 10101 10010 01101', R: '11110 10001 10001 11110 10100 10010 10001', S: '01111 10000 10000 01110 00001 00001 11110', T: '11111 00100 00100 00100 00100 00100 00100',
  U: '10001 10001 10001 10001 10001 10001 01110', V: '10001 10001 10001 10001 10001 01010 00100', W: '10001 10001 10001 10101 10101 11011 10001', X: '10001 10001 01010 00100 01010 10001 10001',
  Y: '10001 10001 01010 00100 00100 00100 00100', Z: '11111 00001 00010 00100 01000 10000 11111',
  // an open, unslashed zero, a pixel narrower than the letter O
  0: '0110 1001 1001 1001 1001 1001 0110', 1: '010 110 010 010 010 010 111', 2: '01110 10001 00001 00010 00100 01000 11111', 3: '11110 00001 00001 01110 00001 00001 11110',
  4: '00010 00110 01010 10010 11111 00010 00010', 5: '11111 10000 11110 00001 00001 10001 01110', 6: '00110 01000 10000 11110 10001 10001 01110', 7: '11111 00001 00010 00100 01000 01000 01000',
  8: '01110 10001 10001 01110 10001 10001 01110', 9: '01110 10001 10001 01111 00001 00010 01100',
  ' ': '000 000 000 000 000 000 000',
  // the full stop is a square block on the baseline; the comma is that block with a tail that drops below it
  '.': '00 00 00 00 00 11 11', ',': '00 00 00 00 00 11 11 01 10', ';': '00 00 11 11 00 11 11 01 10', ':': '00 11 11 00 00 11 11 00',
  '!': '11 11 11 11 11 00 11', '?': '01110 10001 00001 00110 00100 00000 00100', "'": '11 01 10 00 00 00 00', '"': '101 101 101 000 000 000 000',
  '-': '0000 0000 0000 1111 0000 0000 0000', '+': '00000 00100 00100 11111 00100 00100 00000', '=': '0000 0000 1111 0000 1111 0000 0000', '_': '00000 00000 00000 00000 00000 00000 11111',
  '/': '00001 00001 00010 00100 01000 10000 10000', '%': '11001 11010 00010 00100 01000 01011 10011', '&': '01100 10010 10100 01000 10101 10010 01101', '#': '01010 01010 11111 01010 11111 01010 01010',
  '(': '01 10 10 10 10 10 01', ')': '10 01 01 01 01 01 10', '[': '11 10 10 10 10 10 11', ']': '11 01 01 01 01 01 11', '>': '100 010 001 001 001 010 100', '<': '001 010 100 100 100 010 001',
  '*': '00000 10101 01110 11111 01110 10101 00000', '×': '00000 10001 01010 00100 01010 10001 00000',
  // arrows for control prompts
  '▲': '00000 00000 00100 01110 11111 00000 00000', '▼': '00000 00000 11111 01110 00100 00000 00000', '←': '00000 00100 01100 11111 01100 00100 00000', '→': '00000 00100 00110 11111 00110 00100 00000', '↑': '00100 01110 11111 00100 00100 00100 00000', '↓': '00000 00100 00100 00100 11111 01110 00100',
};

// ---- reading face: the lower case of the plain capitals. Bowls are four wide, stems one; the x-height is rows 2-6,
// ascenders stand to row 0, descenders hang on rows 7-8. Capitals, figures and signs are the plain face's own.
const LOWER = {
  a: '0000 0000 0110 0001 0111 1001 0111', b: '1000 1000 1110 1001 1001 1001 1110', c: '0000 0000 0110 1001 1000 1001 0110', d: '0001 0001 0111 1001 1001 1001 0111',
  e: '0000 0000 0110 1001 1111 1000 0111', f: '011 100 111 100 100 100 100', g: '0000 0000 0111 1001 1001 1001 0111 0001 0110', h: '1000 1000 1110 1001 1001 1001 1001',
  i: '1 0 1 1 1 1 1', j: '01 00 01 01 01 01 01 01 10', k: '1000 1000 1001 1010 1100 1010 1001', l: '1 1 1 1 1 1 1',
  m: '00000 00000 11010 10101 10101 10101 10101', n: '0000 0000 1110 1001 1001 1001 1001', o: '0000 0000 0110 1001 1001 1001 0110', p: '0000 0000 1110 1001 1001 1001 1110 1000 1000',
  q: '0000 0000 0111 1001 1001 1001 0111 0001 0001', r: '000 000 101 110 100 100 100', s: '0000 0000 0111 1000 0110 0001 1110', t: '000 010 111 010 010 010 001',
  u: '0000 0000 1001 1001 1001 1001 0111', v: '00000 00000 10001 10001 01010 01010 00100', w: '00000 00000 10001 10001 10101 10101 01010', x: '00000 00000 10001 01010 00100 01010 10001',
  y: '0000 0000 1001 1001 1001 1001 0111 0001 0110', z: '0000 0000 1111 0010 0100 1000 1111',
  // signs the reading face sets for itself: a raised point between two facts, a long dash, an ellipsis that keeps to the baseline
  A: '00100 01010 10001 10001 11111 10001 10001', V: '10001 10001 10001 01010 01010 00100 00100', ' ': '00 00 00 00 00 00 00',
  // points and stops are one pixel wide, like the stems
  '.': '0 0 0 0 0 1 1', ',': '00 00 00 00 00 01 01 10', ':': '0 0 1 1 0 1 1', ';': '00 00 01 01 00 01 01 10', '!': '1 1 1 1 1 0 1', "'": '1 1 0 0 0 0 0',
  '▲': '000000 000000 001000 011100 111110 000000 000000', '▼': '000000 000000 111110 011100 001000 000000 000000',
  '·': '0 0 0 1 0 0 0', '—': '000000 000000 000000 111111 000000 000000 000000', '…': '00000 00000 00000 00000 00000 00000 10101',
};

// ---- display face: [top row, rows]. The cell is 13 rows: capitals and ascenders stand on rows 0-9, the lower
// case on rows 3-9, descenders hang to row 12. '#' is ink.
const DISPLAY = {
  A: [0, '...##../..###../..####./.#..##./.#..##./.#..##./#######/#...##./#...##./#...###'],
  B: [0, '######./.##..##/.##..##/.##..##/######./.##..##/.##..##/.##..##/.##..##/######.'],
  C: [0, '.######/##....#/##...../##...../##...../##...../##...../##...../##....#/.#####.'],
  D: [0, '######./.##..##/.##..##/.##..##/###..##/.##..##/.##..##/.##..##/.##.##./#####..'],
  E: [0, '######/.##..#/.##.../.##.../#####./.##.../.##.../.##.../.##..#/######'],
  F: [0, '######/.##..#/.##.../.##.../#####./.##.../.##.../.##.../.##.../####..'],
  G: [0, '.######/##....#/##...../##...../##...../##..###/##...##/##...##/##...##/.#####.'],
  H: [0, '###..##./.##..##./.##..##./.##..##./#######./.##..##./.##..##./.##..##./.##..##./.##..###'],
  I: [0, '###./.##./.##./.##./###./.##./.##./.##./.##./.###'],
  J: [0, '.#####/...##./...##./...##./...##./...##./...##./#..##./##.##./.###..'],
  K: [0, '###..##./.##..##./.##.##../.####.../####..../.####.../.##.##../.##..##./.##..##./.##..###'],
  L: [0, '###.../.##.../.##.../.##.../###.../.##.../.##.../.##.../.##..#/######'],
  M: [0, '###...##./.##...##./.###.###./.###.###./.##.#.##./.##.#.##./.##...##./.##...##./.##...##./.##...###'],
  N: [0, '###..##./.##..##./.###.##./.###.##./.#####../.##.###./.##.###./.##..##./.##..##./.##..###'],
  O: [0, '.######/##...##/##...##/##...##/##...##/##...##/##...##/##...##/##...##/######.'],
  P: [0, '######./.##..##/.##..##/.##..##/.##..##/######./.##..../.##..../.##..../####...'],
  Q: [0, '.######/##...##/##...##/##...##/##...##/##...##/##...##/##.#.##/##..###/######./.....##'],
  R: [0, '######../.##..##./.##..##./.##..##./######../.####.../.##.##../.##..##./.##..##./.##..###'],
  S: [0, '.#####/##...#/##..../###.../.####./..####/....##/....##/#...##/#####.'],
  T: [0, '########/#..##..#/...##.../...##.../...##.../...##.../...##.../...##.../...##.../...###..'],
  U: [0, '###..##./.##..##./.##..##./.##..##./.##..##./.##..##./.##..##./.##..##./.##..##./..######'],
  V: [0, '###..##/.##..##/.##..##/.##..##/.##..##/.##..##/.##.##./..####./..###../...#...'],
  W: [0, '###.##..##/.##.##..##/.##.##..##/.##.##..##/.##.##..##/.##.##..##/.##.##..##/.##.##.##./.#######../..##.##...'],
  X: [0, '##...##/##...##/.##.##./.##.##./..###../..###../.##.##./.##.##./##...##/##...##'],
  Y: [0, '##....##/##....##/.##..##./.##..##./..####../...##.../...##.../...##.../...##.../...###..'],
  Z: [0, '#######/#....##/....##./...##../.#####./..##.../.##..../##...../##....#/#######'],
  a: [3, '.###./#..##/...##/.####/##.##/##.##/.####'],
  b: [0, '.#.../##.../##.../##.../####./##.##/##.##/##.##/##.##/####.'],
  c: [3, '.###/##.#/##../##../##../##.#/.###'],
  d: [0, '....#/...##/...##/.####/##.##/##.##/##.##/##.##/##.##/.####'],
  e: [3, '.###./##.##/##.##/#####/##.../##..#/.###.'],
  f: [0, '.###/##../##../####/##../##../##../##../##../##..'],
  g: [3, '.####/##.##/##.##/##.##/##.##/##.##/.####/...##/#..##/.###.'],
  h: [0, '.#.../##.../##.../##.../####./##.##/##.##/##.##/##.##/##.##'],
  i: [1, '##/../##/##/##/##/##/##/##'],
  j: [1, '.##/.../.##/.##/.##/.##/.##/.##/.##/.##/##.'],
  k: [0, '.#.../##.../##.../##..#/##.##/####./###../####./##.##/##.##'],
  l: [0, '.#/##/##/##/##/##/##/##/##/##'],
  m: [3, '#######./##.##.##/##.##.##/##.##.##/##.##.##/##.##.##/##.##.##'],
  n: [3, '####./##.##/##.##/##.##/##.##/##.##/##.##'],
  o: [3, '.####/##.##/##.##/##.##/##.##/##.##/####.'],
  p: [3, '####./##.##/##.##/##.##/##.##/##.##/####./##.../##.../#....'],
  q: [3, '.####/##.##/##.##/##.##/##.##/##.##/.####/...##/...##/....#'],
  r: [3, '##.#/####/##../##../##../##../##..'],
  s: [3, '.####/##..#/##.../.###./...##/#..##/####.'],
  t: [1, '.#../##../####/##../##../##../##../##.#/.###'],
  u: [3, '##.##/##.##/##.##/##.##/##.##/##.##/.####'],
  v: [3, '##.##/##.##/##.##/##.##/##.#./###../.#...'],
  w: [3, '##.##.##/##.##.##/##.##.##/##.##.##/##.##.#./######../.#.#....'],
  x: [3, '##.##/##.##/.###./..#../.###./##.##/##.##'],
  y: [3, '##.##/##.##/##.##/##.##/##.##/##.##/.####/...##/#..##/.###.'],
  z: [3, '#####/...##/..##./.##../##.../##.../#####'],
  0: [0, '..##../.####./##..##/##..##/##..##/##..##/##..##/##..##/.####./..##..'],
  1: [0, '..##./.###./####./..##./..##./..##./..##./..##./..##./.####'],
  2: [0, '.####./##..##/....##/....##/...##./..##../.##.../##..../##...#/######'],
  3: [0, '#####./....##/....##/...##./.####./....##/....##/....##/#...##/#####.'],
  4: [0, '....##./...###./..####./.##.##./##..##./##..##./#######/....##./....##./....##.'],
  5: [0, '######/##..../##..../#####./....##/....##/....##/....##/#...##/#####.'],
  6: [0, '..###./.##.../##..../##..../#####./##..##/##..##/##..##/##..##/.####.'],
  7: [0, '######/#...##/....##/...##./...##./..##../..##../.##.../.##.../.##...'],
  8: [0, '.####./##..##/##..##/##..##/.####./##..##/##..##/##..##/##..##/.####.'],
  9: [0, '.####./##..##/##..##/##..##/##..##/.#####/....##/....##/...##./.###..'],
  ' ': [9, '....'], "'": [0, '##/.#/#.'], '-': [6, '####'], '.': [8, '##/##'], ',': [8, '##/##/.#/#.'], '!': [0, '##/##/##/##/##/##/##/../##/##'], ':': [4, '##/##/../../##/##'],
  '+': [3, '..##../..##../######/######/..##../..##..'], '/': [0, '....#/....#/...#./...#./..#../..#../.#.../.#.../#..../#....'],
};

const mk = (rows, y0 = 0) => ({ w: rows[0].length, y0, rows: rows.map((r) => [...r].map((c) => c === '1' || c === '#')) });
const plain = {}, display = {}, lower = {};
for (const [ch, s] of Object.entries(PLAIN)) plain[ch] = mk(s.split(' '));
for (const [ch, s] of Object.entries(LOWER)) lower[ch] = mk(s.split(' '));
for (const [ch, [y0, s]] of Object.entries(DISPLAY)) display[ch] = mk(s.split('/'), y0);
// the display face borrows any sign it lacks from the plain face, standing on the same baseline
const KERN = /[acdegoq]/;   // only letters whose left side is round: "rn" must never close up into an m
const FACES = { read: { g: { ...plain, ...lower }, h: 9, up: false, kern: (a, b) => ((a === 'r' || a === 'f') && KERN.test(b) ? -1 : 0), get: (ch) => lower[ch] || plain[ch] || plain['?'] }, plain: { g: plain, h: 9, up: true, get: (ch) => plain[ch] || plain['?'] }, display: { g: display, h: 13, up: false, get: (ch) => display[ch] || { ...(plain[ch.toUpperCase()] || plain['?']), y0: 3 } } };
const prep = (f, s) => (f.up ? String(s).toUpperCase() : String(s));
const width = (f, s) => { let w = 0, pv = ''; for (const ch of s) { w += f.get(ch).w + 1 + (f.kern ? f.kern(pv, ch) : 0); pv = ch; } return Math.max(0, w - 1); };

export const textW = (s) => width(FACES.plain, prep(FACES.plain, s));
export const titleW = (s) => width(FACES.display, prep(FACES.display, s));
export const readW = (s) => width(FACES.read, String(s));
export const hasGlyph = (ch, face = 'plain') => !!FACES[face].g[FACES[face].up ? ch.toUpperCase() : ch];
// break a sentence into lines no wider than maxW pixels
export function wrap(s, maxW, w = textW) {
  const out = []; let line = '';
  for (const word of String(s).split(' ')) { const t = line ? line + ' ' + word : word; if (line && w(t) > maxW) { out.push(line); line = word; } else line = t; }
  if (line) out.push(line); return out;
}
// the bitmap of a string, for anything that is not a canvas (tools, tests)
export function raster(s, face = 'plain') {
  const f = FACES[face]; s = prep(f, s); const w = width(f, s), rows = Array.from({ length: f.h }, () => new Array(Math.max(1, w)).fill(false)); let px = 0;
  for (const ch of s) { const g = f.get(ch); g.rows.forEach((r, j) => r.forEach((on, i) => { if (on && rows[g.y0 + j]) rows[g.y0 + j][px + i] = true; })); px += g.w + 1; }
  return rows;
}

const cache = new Map(); export const trimText = () => { if (cache.size > 300) cache.clear(); };   // (at a room's door: src/ui.js; this file is read by the painters too, and may not ask src/assets.js for anything)
function render(face, s, color, shadow) {
  const key = face + '|' + s + '|' + color + '|' + shadow; let c = cache.get(key); if (c) return c;
  const f = FACES[face], w = width(f, s) + 2, cv = document.createElement('canvas'); cv.width = Math.max(1, w); cv.height = f.h + 2; const x = cv.getContext('2d');
  const pass = (ox, oy, col) => { x.fillStyle = col; let px = ox, pv = ''; for (const ch of s) { const g = f.get(ch); if (f.kern) px += f.kern(pv, ch); pv = ch; g.rows.forEach((r, j) => r.forEach((on, i) => { if (on) x.fillRect(px + i, oy + g.y0 + j, 1, 1); })); px += g.w + 1; } };
  if (shadow) { pass(1, 1, shadow); pass(0, 1, shadow); pass(1, 0, shadow); } pass(0, 0, color);
  if (cache.size > 700) cache.clear(); cache.set(key, cv); return cv;
}
function put(ctx, face, s, x, y, color, o) {
  const f = FACES[face]; s = prep(f, s); const cv = render(face, s, color, o.shadow === undefined ? '#140d1f' : o.shadow);
  ctx.drawImage(cv, Math.round(x - width(f, s) * (o.align || 0)), Math.round(y));
}
// plain text with its top-left at (x, y). align: 0 left, 0.5 centre, 1 right
export function text(ctx, s, x, y, color = '#fffbe6', o = {}) {
  if ((o.scale || 1) >= 2) return put(ctx, 'display', s, x, y, color, o); // big numbers and shouts use the display face, never a stretched bitmap
  put(ctx, 'plain', s, x, y, color, o);
}
// display text; y is the top of the capitals, the baseline is 10 px below
export function title(ctx, s, x, y, color = '#f7d868', o = {}) { put(ctx, 'display', s, x, y, color, o); }
// reading text: mixed case, top-left at (x, y); lines sit 11 px apart (the descenders need the room)
export function read(ctx, s, x, y, color = '#ecebd2', o = {}) { put(ctx, 'read', s, x, y, color, o); }

// ---- the game's words are kept in capitals (the plain face has no other); the reading face sets them as prose.
// A string that already carries a lower-case letter is taken as written. Otherwise: sentence case, with the names of
// people and places given their capitals back.
const NAMES = ['Ansgar', 'Pike', 'Tuesday', 'Velscour', 'Bellmourn', 'Phobos', 'Straker', 'Lord', 'Varkoth', 'General', 'Barbican', 'Oubliette', 'Ashwardens', 'Charnel', 'Rookeries', 'Pennyless', 'Seneschal', 'Jamie', 'Garrick', 'Stevie', 'Homunculus', 'Lily', 'Belle', 'Patience', 'Verdict', 'God', 'I', 'Wardwright', 'Wardwrights', 'Crag', 'Bram', 'Jory', 'Silas', 'Zafir', 'Fortunato', 'Malakor', 'Ironhand', 'Hob', 'Tom', 'Aldric', 'Pell', 'Wynn', 'Ondine', 'Tallis', 'Pip', 'Carrow', 'Lisandra', 'Tessariel', 'Gribb', 'Eldravayne', 'Thyrraxis', 'Kaldurra', 'Morvekh', 'Nihvaroth', 'Ormolu', 'Maw', 'Peregrine', 'Pomfret', 'Noonday', 'Hollis', 'Quill', 'Berrin', 'Bettany', 'Corin', 'Odo', 'Harke', 'Nell', 'Osric', 'Biscuit', 'Agnes', 'Tobias', 'Rudd', 'Margaret', 'Martha', 'Caldris', 'Beatrice', 'Michaelmas', 'Gerald'];
const PHRASES = ['Weeping Sun', 'he Duke', '"Baker". With a B.', 'Castle Velscour', 'King Hale', 'voice of Heaven', 'an M. It always begins with an M!', 'On Being Liked', 'his Grace\'s', 'Dark Lord', 'Vesper Road', 'Roof King', 'Chain Duke', "Dukes' Row", "Dukes' Redoubt", 'Quiet Watch', 'Low Road', 'Barracks Ward', 'Castle Approach', "Tanners' Steps", 'Cinder Quarter', 'City State', 'Parade Gate', 'Curfew Gate', 'Oubliette Gate', 'Charnel Postern', 'Rookeries Postern', 'Bellmourn Market', 'Long Road', 'Homunculus the Proud', 'Paladin of the Light', 'Iron Ward', 'Lantern Watch', 'Rat King', "Mages' Rise", 'Ward Court', 'Rise Watch', 'Ward Tower', 'Bell Tower', 'High Bridge', 'Great Stair', 'Hall of Glyphs', 'Avenue of Wards', "Wardwrights' Yard", 'Lower Gate', 'Tolling Bell', 'Mother Wren', 'Old Mother Wren', 'Dusty Bray', 'Bram Kettle', 'Silas Crane', 'Jory Pell', 'East Gate', 'Lord Straker', 'Long Library', 'Eternal Breach', 'Unquiet Wake', 'Throne Spire', 'Great Hall', 'Drowned Wharf', 'Bone Yards', 'Master Pell', 'Master Aldric Pell', 'High Wards', 'Middle Wards', 'Marble Cloister', 'Royal Chapel', 'Sump Glutton', 'Red Notary', 'Wax Vicar', 'Pall Choir', 'Last Archivist', 'Capstan Bull', 'Lantern Provost', 'Row Warden', 'Bettany Locke', 'Corin Lark', 'Ansgar Pike', 'Pip Carrow', 'Sir Odo', 'the Imminent', 'Marble Warden', 'Hollow Abbess', 'Three Heralds', 'Red Vow', 'Lord Baker', 'Lord Stroker of Balmore', 'Mourning Bell', 'called Baker', 'Twin Castellans', 'Slough Hermit'];
const NAME_OF = new Map(NAMES.map((n) => [n.toLowerCase(), n]));
const casing = new Map();
export function sentence(s) {
  s = String(s); if (/[a-z]/.test(s)) return s;
  let o = casing.get(s); if (o !== undefined) return o;
  o = s.toLowerCase().replace(/[a-z]+/g, (w) => NAME_OF.get(w) || w).replace(/(^["(]?…?|[^.][.!?]"?\s+["(]?…?|:\s+"…?)(?!(?<="\s+)(?:he|she|it|they) (?:said|asked)\b)([a-z])/g, (m, a, b) => a + b.toUpperCase());
  for (const p of PHRASES) o = o.replace(new RegExp(p, 'gi'), p);
  if (casing.size > 400) casing.clear(); casing.set(s, o); return o;
}
// a name set as a title: every word capitalised but the small ones inside it
const SMALL = new Set(['of', 'the', 'and', 'a', 'an', 'to', 'in', 'on', 'at', 'for', 'by']);
export const titled = (s) => (/[a-z]/.test(String(s)) ? String(s) : String(s).toLowerCase().split(' ').map((w, i) => (i && SMALL.has(w) ? w : w.replace(/[a-z]/, (c) => c.toUpperCase()))).join(' '));
