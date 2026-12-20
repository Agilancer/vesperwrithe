// What Bellmourn says (src/vendors.js, src/townlines.js): every line fits a balloon (90 letters), uses only letters the
// reading face has, is said by one person only, and comes out of `sentence` with its names capitalised.
//   node tools/check_town_lines.mjs [print]
globalThis.document = { createElement: () => ({ getContext: () => ({}) }) };
const { VENDORS, LINES } = await import('../src/vendors.js'), { CHATTER } = await import('../src/townlines.js'), { sentence } = await import('../src/font.js');
const all = new Map(), bad = []; let n = 0;
const WHO = [...Object.keys(VENDORS), ...Object.keys(LINES).filter((k) => !VENDORS[k])];
for (const who of WHO) {
  const ls = [...(VENDORS[who] ? Object.values(VENDORS[who].say).flat() : LINES[who]), ...(CHATTER[who] || [])];
  if (!(CHATTER[who] || []).length) bad.push(who + ': nothing to say after hello');
  for (const l of ls) {
    n++; if (l.length > 90) bad.push(`${who}: ${l.length} letters: ${l}`);
    if (/[^A-Z0-9 .,'!?:;-]/.test(l)) bad.push(`${who}: a letter the face lacks: ${l}`);
    if (all.has(l)) bad.push(`${who} and ${all.get(l)} both say: ${l}`); all.set(l, who);
    const s = sentence(l); for (const nm of ['bellmourn', 'velscour', 'straker', 'phobos', 'garrick', 'stevie', 'homunculus', 'lily', 'wren', 'zafir', 'jamie', 'fortunato', 'malakor', 'bram', 'jory', 'silas', 'dusty', 'hob', 'tom']) if (new RegExp('\\b' + nm + '\\b').test(s)) bad.push(`${who}: ${nm} lost its capital: ${s}`);
    if (process.argv[2] === 'print') console.log(who.padEnd(11), s);
  }
}
for (const k of Object.keys(CHATTER)) if (!WHO.includes(k)) bad.push(k + ': nobody of that name in the town');
for (const b of bad) console.log(b);
console.log(`${n} lines, ${WHO.length} voices, ${bad.length} faults`); process.exit(bad.length ? 1 : 0);
