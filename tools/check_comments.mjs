// Code lost inside a comment:  node tools/check_comments.mjs [folder or file ...]   (src and tools when none is named)
// A `//` comment set in the middle of a line takes the rest of the line with it: no error, and whatever stood there is
// never built or painted again (the Cinder Quarter lost a stair that way, the Castle Approach the copings of its walls).
// Any comment that has code before it on its line and a whole statement in it is a fault: put the comment at the end of
// the line, or delete the dead code. It must report 0 faults.
import fs from 'node:fs'; import path from 'node:path';
const ROOT = path.join(import.meta.dirname, '..'), SKIP = new Set(['vendor', 'node_modules']);
const files = (p) => (fs.statSync(p).isDirectory() ? fs.readdirSync(p).filter((n) => !SKIP.has(n)).flatMap((n) => files(path.join(p, n))) : /\.m?js$/.test(p) ? [p] : []);

// every `//` comment of a file, as [where it starts, where its line ends]: strings, templates, patterns and block comments are stepped over
export function comments(s) {
  const out = [], braces = []; let i = 0, last = '';   // braces: what each open brace closes back into; last: the last thing that was not space or comment
  const quoted = (q) => { for (i++; i < s.length && s[i] !== q; i++) if (s[i] === '\\') i++; i++; last = 'x'; };
  const template = () => { for (; i < s.length; i++) { if (s[i] === '\\') i++; else if (s[i] === '`') { i++; last = 'x'; return; } else if (s[i] === '$' && s[i + 1] === '{') { i += 2; braces.push('`'); last = '{'; return; } } };
  const pattern = () => { let set = false; for (i++; i < s.length && (set || s[i] !== '/'); i++) { if (s[i] === '\\') i++; else if (s[i] === '[') set = true; else if (s[i] === ']') set = false; } i++; last = 'x'; };
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) i++;
    else if (c === '/' && s[i + 1] === '/' || c === '#' && s[i + 1] === '!' && !i) { let e = s.indexOf('\n', i); if (e < 0) e = s.length; if (c === '/') out.push([i, e]); i = e; }
    else if (c === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); i = e < 0 ? s.length : e + 2; }
    else if (c === '\'' || c === '"') quoted(c);
    else if (c === '`') { i++; template(); }
    else if (c === '/' && (/^[^\w$)\]}]?$/.test(last) || /^(return|typeof|case|in|of|do|else|void|delete|throw|new|await|yield)$/.test(last))) pattern();   // a value cannot come before a pattern: after one, the stroke divides
    else if (c === '{') { braces.push('{'); last = c; i++; }
    else if (c === '}') { i++; last = c; if (braces.pop() === '`') template(); }
    else if (/[\w$]/.test(c)) { const w = /[\w$]+/y; w.lastIndex = i; last = w.exec(s)[0]; i += last.length; }
    else { last = c; i++; }
  }
  return out;
}
// the first whole statement (a call, a loop or an assignment, with its semicolon) that runs to the end of a comment's words
export function codeIn(t) {
  if (!t.includes(';')) return null;
  for (const m of t.matchAll(/(?<=^|[\s;)])[A-Za-z_$([{]/g)) { const c = t.slice(m.index); if (!c.includes(';')) break;
    if (!/[\w$\])]\(|\b(for|if|while) \(|[\w$\])] ?[-+*/|&]?= ?[^=>]/.test(c)) continue;
    try { new Function(`return async () => { for (;;) { ${c}\n} };`); return c; } catch { /* words, not code */ } }
  return null;
}
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  const args = process.argv.slice(2), list = (args.length ? args : ['src', 'tools'].map((d) => path.join(ROOT, d))).flatMap(files); let n = 0, bad = 0;
  for (const f of list) { const s = fs.readFileSync(f, 'utf8');
    for (const [a, e] of comments(s)) { const l0 = s.lastIndexOf('\n', a) + 1; if (!s.slice(l0, a).trim()) continue; n++;
      const c = codeIn(s.slice(a + 2, e).trim()); if (c) { bad++; console.log(`${path.relative(ROOT, f).replaceAll('\\', '/')}:${s.slice(0, a).split('\n').length}  never runs: ${c.length > 150 ? c.slice(0, 150) + '...' : c}`); } } }
  console.log(`${list.length} files, ${n} comments with code before them; ${bad} fault(s)`); process.exit(bad ? 1 : 0);
}
