// The knights' own check (tools/art/foes/panoply): what an eye misses in a thousand frames, worked out from the bones.
//   node tools/check_panoply.mjs [kind ...]
// A weapon sunk in the floor, an off hand that is not on the haft, a foot that glides while it is flat, a blow whose box
// never comes down to a man on his feet (54 px) in any of its frames, a box too thin to be fair. Must report 0 faults.
import { rigs, kinds } from './art/foes/panoply/index.mjs';
const only = process.argv.slice(2), out = []; let clips = 0, frames = 0;
const SKY = new Set(['vesperguard/skewer']);   // meant for a man in the air
for (const [id, make] of Object.entries(kinds)) {
  if (only.length && !only.includes(id)) continue; const kd = typeof make === 'function' ? make() : make, A = kd.anims(), s = rigs[id].suit, a = s.audit, k = a.k;
  for (const [cn, an] of Object.entries(A)) { if (!an.frames) continue; clips++; const boxes = [];
    an.frames.forEach((q, i) => { frames++; const p = q.p, at = `${id}/${cn} ${i}`;
      if (s.weapon && p.wn !== null && p.w !== undefined && !p.lying) { const o = a.low(p) - ((p.embed ?? 1.5) + 1) * k; if (o > 1) out.push(`${at}: the weapon is ${o.toFixed(1)} px in the floor`); }
      if (p.both !== undefined && p.wn !== null) { const e = a.short(p, p.both); if (e > 1.6) out.push(`${at}: the off hand is ${e.toFixed(1)} px off the haft`); }
      if (i && !an.loop && !p.air && !q.hit && !an.frames[i - 1].p.air) for (const n of ['fn', 'ff']) { const f0 = an.frames[i - 1].p[n], f1 = p[n]; if (f0 && f1 && !f0[1] && !f1[1] && !(f0[2] || f1[2])) { const d = f1[0] - f0[0] + (an.frames[i - 1].adv || 0) / k; if (Math.abs(d) > 6) out.push(`${at}: a flat foot glides ${d.toFixed(1)}`); } }
      if (Array.isArray(q.hit)) { boxes.push(q.hit); if (q.hit[2] < 12 || q.hit[3] < 9) out.push(`${at}: a box of ${q.hit[2]} x ${q.hit[3]}`); } });
    if (boxes.length && !SKY.has(`${id}/${cn}`) && Math.max(...boxes.map((b) => b[1] + b[3])) < -46) out.push(`${id}/${cn}: no box comes down to a man on his feet`);
  }
}
console.log(out.join('\n') + (out.length ? '\n' : '') + `${clips} clips, ${frames} frames: ${out.length} faults`); process.exitCode = out.length ? 1 : 0;
