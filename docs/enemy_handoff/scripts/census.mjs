// Which enemies there are, where they stand, and how far their repainting has come: walks every room of the game and
// writes docs/enemy_handoff/ENEMY_LIST.md. Serve your worktree first, then:
//   PORT=<your port> node docs/enemy_handoff/scripts/census.mjs
// What is off limits and what still needs a second repaint is in status.json beside this file: after a merge, take the
// finished kinds out of its "again" list and run this once more. A kind remade in src/foes/redo/ counts as done by itself.
import { createRequire } from 'node:module'; import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = new URL('./', import.meta.url), S = JSON.parse(fs.readFileSync(new URL('status.json', HERE), 'utf8')), PARTS = 4, b = await chromium.launch();
const walk = async (part) => { const p = await b.newPage({ viewport: { width: 960, height: 540 } }); await p.goto(`http://127.0.0.1:${process.env.PORT}/index.html?play=new&room=library`); await p.waitForFunction(() => window.__game && window.__game.G.player && window.__game.G.save, null, { timeout: 30000 });
  return p.evaluate(async ([part, PARTS]) => { window.__game.stop(); const G = window.__game.G, E = await import('/src/enemies.js'), P0 = await import('/src/player.js'), { ROOMS } = await import('/src/rooms.js'), W = await import('/src/world.js'), { KINDS } = await import('/src/foes/index.js'), R = (await import('/src/foes/redo/index.js')).REDONE;
    const out = {}, lv = {}, err = []; let i = 0;
    for (const id of Object.keys(ROOMS)) { if (i++ % PARTS !== part) continue; const a = /^phobos/.test(id) ? 'gate' : id.replace(/_.*$/, ''); 
      try { W.enterRoom(id); const [x, y] = G.room.start || [64, 64]; Object.assign(G.player, P0.makePlayer(x, y)); G.boss = null; E.spawnRoom(); } catch (e) { err.push(id + ' ' + String(e).slice(0, 60)); continue; }
      const add = (k, n) => { const o = (out[k] ||= {}); o[a] = (o[a] || 0) + n; };
      for (const s of G.slots || []) { add(s.kind, 1); if (s.lv) (lv[a] ||= []).push(s.lv); } for (const q of G.portents || []) add(q.kind, 1);
      for (const z of G.room.zones || []) for (const k of z.kinds || []) add(k, 0); if (G.room.scen) { const t = JSON.stringify(G.room.scen); for (const k of Object.keys(KINDS)) if (t.includes('"' + k + '"')) add(k, 0); } }
    return { out, lv, err, kinds: part ? null : Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, { name: v.name, fam: v.was || v.family, areas: v.areas || [], elite: !!v.elite }])), redone: part ? null : R.map((m) => m.kind) }; }, [part, PARTS]); };
const res = await Promise.all([...Array(PARTS).keys()].map(walk)); await b.close();
const where = {}, lv = {}; for (const r of res) { for (const [k, o] of Object.entries(r.out)) for (const [a, n] of Object.entries(o)) (where[k] ||= {})[a] = (where[k][a] || 0) + n; for (const [a, l] of Object.entries(r.lv)) (lv[a] ||= []).push(...l); }
const { kinds, redone } = res[0], area = Object.fromEntries(Object.entries(lv).map(([a, l]) => [a, l.reduce((x, y) => x + y, 0) / l.length])), proc = (k) => /^procession_/.test(k);
const notes = S.notes || {}, st = (k) => S.knights.includes(k) ? 'knight' : S.lords.includes(k) ? 'lord' : S.unfinished.includes(k) ? 'unfinished' : S.again.includes(k) ? 'again' : S.ask.includes(k) ? 'ask' : redone.includes(k) || S.done.includes(k) ? 'done' : 'never';
const count = (k) => Object.values(where[k] || {}).reduce((x, y) => x + y, 0), places = (k) => { const e = Object.entries(where[k] || {}).sort((x, y) => y[1] - x[1]); return e.length ? e.slice(0, 4).map(([a, n]) => n ? `${a} ${n}` : a).join(', ') + (e.length > 4 ? `, +${e.length - 4} more` : '') : 'not seen in any room'; };
const L = {}; for (const k of Object.keys(kinds)) (L[st(k)] ||= []).push(k); for (const l of Object.values(L)) l.sort((x, y) => count(y) - count(x) || x.localeCompare(y));
const table = (l) => ['| id | Name | Family file | Stands | Where |', '|---|---|---|---|---|', ...l.map((k) => `| \`${k}\` | ${kinds[k].name}${notes[k] ? ` (${notes[k]})` : ''} | ${kinds[k].fam} | ${count(k)} | ${places(k)} |`)].join('\n');
const setOf = (f) => (/^(vigil|portent|wake|procession)/.exec(f) || [f])[0]; const fam = {}; for (const k of L.never) (fam[setOf(kinds[k].fam)] ||= []).push(k); const fs_ = Object.entries(fam).sort((x, y) => y[1].reduce((n, k) => n + count(k), 0) - x[1].reduce((n, k) => n + count(k), 0));
const md = `# Every ordinary enemy, and how far it has come

Written by \`docs/enemy_handoff/scripts/census.mjs\`: do not edit it by hand, change \`status.json\` and run the script again.
"Stands" is how many are placed in all the rooms of the game together: the more, the more often the owner meets it.
Areas, easiest foes first: ${Object.entries(area).sort((x, y) => x[1] - y[1]).map(([a]) => a).join(', ')}.

| State | Kinds |
|---|---|
| Done | ${L.done.length} |
| Half finished, on a branch | ${(L.unfinished || []).length} |
| To repaint again, back toward the original | ${(L.again || []).length} |
| Never remade | ${L.never.length} |
| Never remade and in full armour: ask the owner first | ${(L.ask || []).length} |
| Not yours: knights | ${(L.knight || []).length} |
| Not yours: bosses of the Black Procession | ${S.lords.length} |

## 1. Half finished
${L.unfinished ? table(L.unfinished) : 'None.'}

## 2. To repaint again
Remade once, before Opus 5.6, and drifted from the originals. Bring the original character back; the fight stays.

${L.again ? table(L.again) : 'None left.'}

## 3. Never remade, family by family, the most met family first
${fs_.map(([f, l]) => `### ${f}\n${table(l)}`).join('\n\n')}

## 4. In full armour: ask the owner before touching one
The owner has forbidden all work on knights, and these look like knights (\`docs/enemy_handoff/pictures/in_armour_ask_the_owner_first.png\`).
If they say yes to some, take those out of \`ask\` in \`status.json\`.

${L.ask ? table(L.ask) : 'None left.'}

## 5. Done: leave alone
${L.done.map((k) => `\`${k}\` ${kinds[k].name}`).join(' · ')}

Also done: the two common risen dead, Walker and Mourner. They are not in the kinds' table: atlas \`zombie\`, painter \`tools/art/zombie.mjs\`.

## 6. Not yours
**Knights** (finished, by another session): ${L.knight.map((k) => `\`${k}\` ${kinds[k].name}`).join(' · ')}

**Bosses** (another account): every lord in \`docs/BOSS_HANDOFF.md\`, among them ${S.lords.map((k) => `\`${k}\``).join(', ')}.
`;
fs.writeFileSync(new URL('../ENEMY_LIST.md', HERE), md); console.log(Object.entries(L).map(([k, l]) => k + ' ' + l.length).join(', '), '| rooms that would not open:', res.flatMap((r) => r.err).join('; ') || 'none');
