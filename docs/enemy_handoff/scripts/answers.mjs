// what beats each kept blow, the original against ours, in BOTH forms: node docs/enemy_handoff/scripts/answers.mjs [checkout, default .] [NN ...]
// NN is a number of the Black Procession. ORIG=<checkout of e9c2786>, default ../foes-base
// At each distance from 20 to 100 px (the foe's own steps counted in) where the blow would land on a STANDING man, a crouch (34 px), a slide's
// height (22) and a standing jump (5.5 up, 0.215 a tick, the body 54, started at the best tick) are tried against every live tick. An answer
// counts when it works at 80% or more of those distances. Clips with no boxes of their own (missiles) are left out.
import fs from 'node:fs';
const g = (p) => Object.values(JSON.parse(fs.readFileSync(p + '/assets/art.json', 'utf8')).atlases).filter((a) => a.kinds), at = process.argv[2] || '.', only = process.argv.slice(3), N = g(at), O = g(process.env.ORIG || '../foes-base'), get = (L, id) => L.find((a) => a.kinds[id])?.kinds[id];
const live = (c) => { const L = []; let t = 0, x = 0; for (let j = 0; j < c.dur.length; j++) { x += +(c.adv || [])[j] || 0; const s = (c.strikes || {})[j]; for (let k = 0; k < c.dur[j]; k++, t++) if (s) L.push([t, s[1].map(([bx, y, w, h]) => [bx + x, y, w, h])]); } return L; };
const HW = 6, hit = (b, d, top, bot) => b.some(([x, y, w, h]) => x < d + HW && x + w > d - HW && y < bot && y + h > top);
export const answers = (c) => { const L = live(c); if (!L.length) return null; const n = { all: 0, duck: 0, slide: 0, jump: 0 }; for (let d = 20; d <= 100; d += 4) { if (!L.some(([, b]) => hit(b, d, -54, 0))) continue; n.all++; if (!L.some(([, b]) => hit(b, d, -34, 0))) n.duck++; if (!L.some(([, b]) => hit(b, d, -22, 0))) n.slide++;
    let ok = false; for (let s = L[0][0] - 50; s <= L[0][0] && !ok; s++) ok = !L.some(([t, b]) => { const q = t - s, f = q < 0 ? 0 : Math.max(0, 5.5 * q - 0.1075 * q * q); return hit(b, d, -54 - f, -f); }); if (ok) n.jump++; }
  return n.all ? ['duck', 'slide', 'jump'].filter((k) => n[k] / n.all >= 0.8) : []; };
let n = 0, lost = [], gain = [], gone = []; const say = (a) => a.join('+') || 'none';
for (let i = 1; i <= 36; i++) { const nn = String(i).padStart(2, '0'), id = 'procession_' + nn; if (only.length && !only.includes(nn)) continue; const a = get(N, id), o = get(O, id); if (!a || !o || a === o) continue;
  for (const c in o) { if (!o[c].dur) continue; const p = answers(o[c]); if (!p) continue; if (!a[c]) continue; const q = answers(a[c]); if (!q) { gone.push(`${nn} ${c}`); continue; } n++; const L = p.filter((k) => !q.includes(k)), G = q.filter((k) => !p.includes(k)); if (L.length) lost.push(`${nn} ${c}: was ${say(p)}, now ${say(q)}`); else if (G.length) gain.push(`${nn} ${c}: also ${say(G)}`); } }
console.log(`${n} blows; the same answers: ${n - lost.length - gain.length}; an answer LOST: ${lost.length} (of them no answer left but stepping away: ${lost.filter((x) => /now none/.test(x)).length}); only easier: ${gain.length}; no box of its own now: ${gone.length}`); console.log('LOST\n ' + lost.join('\n ')); console.log('EASIER ' + gain.join(' | ')); console.log('NO BOX ' + gone.join(' | '));
