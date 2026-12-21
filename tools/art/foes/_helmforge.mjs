// The helm forge: a plate-rig helm grid (tools/art/foes/_plate.mjs, cfg.helm) shaped from its silhouette and shaded
// by the one light (upper front, LIGHT in tools/art/rig.mjs), then dressed with features.
//   rows: how many rows; at: the neck point [x, y] the rig hangs it from; w: columns
//   edge(y) -> [back, front]: the helm's extent on row y (front to the right, as he faces right), or null for none
//   bulge(y) -> 0..1: how far the row's surface turns up to the light (a dome's crown 1, a straight face 0, under a
//     bevor negative), default from the rows' height
//   feat(x, y, q) -> a grid char to lay over the shaded steel, '.' to cut the pixel out, or null to leave it
//     (q: { nx -1 back .. 1 front, t 0 top .. 1 bottom, b, f, tone })
// Tones are the digits 1 (the dark back) to 6 (the glint): the rig maps them onto the kind's metal ramp.
const LT = (() => { const v = [0.62, 0.55, 0.56], l = Math.hypot(...v); return v.map((c) => c / l); })();
export function forgeHelm({ w, rows, at, edge, bulge, feat = () => null, shear = 0.16, pal = {}, mt }) {
  const g = [];
  for (let y = 0; y < rows; y++) {
    const e = edge(y); let row = '';
    for (let x = 0; x < w; x++) {
      if (!e || x + 0.5 < e[0] || x + 0.5 > e[1]) { const c = feat(x, y, { nx: 0, t: y / rows, b: e?.[0], f: e?.[1], out: true }); row += c && c !== '.' ? c : '.'; continue; }
      const cx = (e[0] + e[1]) / 2, hw = Math.max(0.5, (e[1] - e[0]) / 2), nx = Math.max(-1, Math.min(1, (x + 0.5 - cx) / hw)), t = y / rows;
      const up = bulge ? bulge(y) : t < 0.38 ? (0.38 - t) / 0.38 : t > 0.82 ? -(t - 0.82) * 2.2 : 0;
      const nz = Math.sqrt(Math.max(0, 1 - nx * nx)) * 0.85 + 0.15, N = [nx * 0.9, up * 0.85, nz], nl = Math.hypot(...N);
      const I = (N[0] * LT[0] + N[1] * LT[1] + N[2] * LT[2]) / nl;
      let tone = I > 0.88 ? 6 : I > 0.74 ? 5 : I > 0.52 ? 4 : I > 0.3 ? 3 : I > 0.06 ? 2 : 1;
      if (x + 0.5 - e[0] < 1) tone = 1;                         // the back edge falls into shadow
      const c = feat(x, y, { nx, t, b: e[0], f: e[1], tone });
      row += c ?? String(tone);
    }
    g.push(row);
  }
  return { at, shear, pal, g, ...(mt ? { mt } : {}) };
}
// a smooth silhouette from keyframes: [[row, back, front], ...], straight between them
export function profile(keys) {
  return (y) => {
    if (y < keys[0][0] || y > keys[keys.length - 1][0]) return null;
    for (let i = 0; i < keys.length - 1; i++) { const [y0, b0, f0] = keys[i], [y1, b1, f1] = keys[i + 1]; if (y >= y0 && y <= y1) { const t = y1 === y0 ? 0 : (y - y0) / (y1 - y0); return [b0 + (b1 - b0) * t, f0 + (f1 - f0) * t]; } }
    return null;
  };
}
