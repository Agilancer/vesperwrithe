// The landmark plate's pieces cell by cell (src/landmarks.js bayOf, the studio branch) and what each stands in: under
// water, over a drain, cut by a raised floor, behind a stair, crossed by a floor. Per column, the modes that stand clear,
// for a district's fit table (src/districts.js, index 8):  node tools/landmark_fit.mjs <district> [short ids, comma separated]
const R = '../';
const { ROOMS, T } = await import(R + 'src/rooms.js'); await import(R + 'src/castle.js');
const { commissions } = await import(R + 'src/districts.js');
const area = process.argv[2] || 'aqueduct', spec = commissions[area], only = process.argv[3];
const phase = id => [...id].reduce((v,c) => (v*31 + c.charCodeAt(0)) >>> 0, 0);
const dflt = (r, i, j) => { const q = phase(r.id) + i * 3 + j * 5;
  if (j === r.ch - 1 && i === Math.floor(r.cw / 2) && r.id === area + '_' + spec[6]) return 1;
  if (r.kind === 'boss') return i % 2 ? 3 : 2; if (['save', 'warp', 'relic'].includes(r.kind)) return q % 2 ? 0 : 2;
  if (r.kind === 'secret') return q % 2 ? 6 : 7; if (j < r.ch - 1) return q % 2 ? 5 : 3; return +spec[5][q % spec[5].length]; };
// pieces as [what, x0px, y0px, x1px, y1px]
function pieces(r, i, j, m) {
  const x = 640 * i, y = 400 * j, bottom = y + 368, center = x + 320, seed = phase(r.id), out = [];
  if (m === 9) return out;
  const strip = (w, a, b, ww, hh) => out.push([w, a, b, a + ww, b + hh]);
  if (j + 1 < r.ch) { if (m !== 5) { strip('banner', x + 72, y + 30, 96, 202); strip('banner', x + 472, y + 30, 96, 202); } return out; }
  const bay = (at) => strip('bay', at - 80, bottom - 256, 160, 256), banner = (at) => strip('banner', at - 48, y + 42, 96, 202);
  const pillar = (at) => strip('pier', at - 32, bottom - 288, 64, 288), shrine = () => strip('shrine', center - 160, bottom - 288, 320, 288);
  if (m === 12) { bay(x + 185); bay(x + 455); } else if (m === 10) { for (const u of [188, 446]) strip('banner', x + u - 48, y + 16, 96, 202); }
  else if (m === 11) strip('grille', center - 70, bottom - 103, 140, 103);
  else if (m === 1) shrine(); else if (m === 0) { pillar(x + 113); pillar(x + 527); } else if (m === 2) { bay(x + 163); bay(x + 477); }
  else if (m === 3) { banner(x + 158); banner(x + 482); bay(center); } else if (m === 5) banner(center + (seed % 2 ? 140 : -140));
  else if (m === 6 || m === 7) bay(center); else if (m === 8) { pillar(center); banner(x + 144); banner(x + 496); }
  return out;
}
const wet = (r, tx, ty) => r.liquids.some((l) => !l.wade && tx >= l.x0 && tx <= l.x1 && ty >= l.y0 && ty <= l.y1);
const shallow = (r, tx, ty) => r.liquids.some((l) => l.wade && tx >= l.x0 && tx <= l.x1 && ty >= l.y0 && ty <= l.y1);
function faults(r, p) {
  const [w, a, b, c, d] = p, x0 = Math.max(0, Math.floor(a / 16)), x1 = Math.min(r.w - 1, Math.floor((c - 1) / 16)), y0 = Math.floor(b / 16), y1 = Math.min(r.h - 1, Math.floor((d - 1) / 16));
  const f = new Set(); let under = 0, cells = 0;
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) { const t = r.at(tx, ty); cells++;
    if (wet(r, tx, ty)) under++; if (t === T.UP || t === T.DOWN) f.add('stair'); }
  if (under > cells * 0.15) f.add('under water');
  if (w === 'bay' || w === 'pier' || w === 'shrine' || w === 'grille') {
    const fl = y1 + 1;   // its foot stands on row fl
    let gap = 0, raised = 0; for (let tx = x0 + 1; tx <= x1 - 1; tx++) { const t = r.at(tx, fl); if (!(t === T.SOLID || t === T.PLAT) || shallow(r, tx, fl) || wet(r, tx, fl) || r.pl?.[tx + ',' + fl]) gap++;
      for (let ty = fl - 4; ty < fl; ty++) if (r.at(tx, ty) === T.SOLID && !wet(r, tx, ty)) { raised++; break; } }
    if (gap) f.add('over a drain'); if (raised > 1) f.add('cut by a floor');
  }
  if (w === 'banner') { let crossed = 0; for (let tx = x0 + 1; tx <= x1 - 1; tx++) for (let ty = y0 + 2; ty <= y1 - 1; ty++) { const t = r.at(tx, ty); if (t === T.SOLID || t === T.PLAT) { crossed++; break; } } if (crossed > 2) f.add('crossed by a floor'); }
  return [...f];
}
const ALL = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
for (const r of Object.values(ROOMS)) if (r.area === area && (!only || only.split(',').includes(r.id.split('_')[1]))) {
  r.at(0, 0); const lines = [];
  for (let i = 0; i < r.cw; i++) {
    const cur = [], fit = spec[8]?.[r.id.split('_')[1]]?.[i];
    for (let j = 0; j < r.ch; j++) { const m = fit != null ? +fit : dflt(r, i, j); for (const p of pieces(r, i, j, m)) { const f = faults(r, p); if (f.length) cur.push(`s${j} m${m} ${p[0]}@${Math.round((p[1] + p[3]) / 32)}: ${f.join(', ')}`); } }
    const clean = ALL.filter((m) => { for (let j = 0; j < r.ch; j++) for (const p of pieces(r, i, j, m)) if (faults(r, p).length) return false; return true; });
    lines.push(`  col ${i} [${Array.from({ length: r.ch }, (_, j) => fit != null ? fit : dflt(r, i, j)).join('/')}] ${cur.length ? cur.join('; ') : 'clean'}  | clean modes: ${clean.join(' ')}`);
  }
  console.log(r.id, r.kind, r.cw + 'x' + r.ch); for (const l of lines) console.log(l);
}
