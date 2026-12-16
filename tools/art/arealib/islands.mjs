// Lays every ledge of an area from its cut frames (as the game does) at runs 1..7 and reports detached islands:
// opaque pixel groups (8-connected) not joined to the ledge's largest body. A small island is art leaking from one frame into another.
//   node tools/art/arealib/islands.mjs <area> [<area> ...]   (it cannot see art that leaks but stays joined: look at the laid runs too)
import { cutPlat, layPlat } from '../plats.mjs';
for (const area of process.argv.slice(2)) {
  const { load } = await import(`../${area}/index.mjs`);
  const kinds = await load('plats'); let bad = 0;
  for (const kd of kinds) {
    const fr = cutPlat(kd), hits = [];
    for (let n = 1; n <= 7; n++) {
      const im = layPlat(fr, n), seen = new Uint8Array(im.w * im.h), comps = [];
      for (let i = 0; i < im.d.length; i++) {
        if (seen[i] || !(im.d[i] >>> 24)) continue;
        let size = 0, minx = 1e9, maxx = -1; const st = [i]; seen[i] = 1;
        while (st.length) { const j = st.pop(), x = j % im.w, y = (j / im.w) | 0; size++; minx = Math.min(minx, x); maxx = Math.max(maxx, x);
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= im.w || Y >= im.h) continue; const k = Y * im.w + X; if (!seen[k] && im.d[k] >>> 24) { seen[k] = 1; st.push(k); } } }
        comps.push({ size, minx, maxx });
      }
      comps.sort((a, b) => b.size - a.size);
      const small = comps.slice(1).filter((c) => c.size <= 24);
      if (small.length) hits.push(`n${n}: ${small.map((c) => `${c.size}px@x${c.minx}`).join(',')}`);
    }
    if (hits.length) { bad++; console.log(`${area} ${kd.k}${kd.chain ? ' (chain)' : ''}: ${hits.join(' | ')}`); }
  }
  console.log(`${area}: ${kinds.length} ledges, ${bad} with small detached islands`);
}
