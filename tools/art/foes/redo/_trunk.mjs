// The struck box goes where the body goes. A painter gives each key's box about the feet; when it bows, lunges or reels, its head and
// breast leave that box behind. follow() slides it along (never up or down) to where it holds most of what is drawn, then lets it grow
// AHEAD, twelve px at most, over what is as solid as a head or a breast (never a blade, a limb or the cloth behind it): he hits what he sees.
// Standing and walking keep the painter's box: `rest` is how much of a head or breast stood ahead of it there, and only what goes beyond
// that counts, so a kind is no easier to hit than it was till it throws itself at him.
//   solid(j, x, y): is a pixel of key j drawn there (px from the feet); boxes: [x, y, w, h] a key
const MOST = 16, AHEAD = 10, COST = 0.012, WORTH = 1.12;
const colsOf = (b, j, solid) => { const y0 = Math.floor(b[1]), y1 = Math.ceil(b[1] + b[3]), M = new Map(); return (x) => { if (!M.has(x)) { let s = 0; for (let y = y0; y < y1; y++) if (solid(j, x, y)) s++; M.set(x, s); } return M.get(x); }; };
const over = (b, C, d) => { const x1 = Math.round(b[0]) + d + Math.round(b[2]), need = Math.max(6, b[3] * 0.24); let n = 0; while (n < 30 && C(x1 + n) >= need) n++; return n; };
export const restOf = (boxes, solid) => Math.min(...boxes.map((b, j) => (b ? over(b, colsOf(b, j, solid), 0) : 30)));
export function follow(boxes, solid, rest = 0) {
  return boxes.map((b, j) => { if (!b) return b; const C = colsOf(b, j, solid), x0 = Math.round(b[0]), w = Math.round(b[2]), g = Array.from({ length: MOST * 2 + 1 }, (_, i) => { let s = 0; for (let x = x0 + i - MOST; x < x0 + i - MOST + w; x++) s += C(x); return s * (1 - COST * Math.abs(i - MOST)); });
    const top = Math.max(...g), d = top > g[MOST] * WORTH ? g.indexOf(top) - MOST : 0, n = Math.min(AHEAD, over(b, C, d) - rest); return d || n > 2 ? [x0 + d, b[1], w + (n > 2 ? n : 0), b[3]] : b; });
}
// every clip of a kind: idle and walk as they are, the others follow
export function followAll(clips, solidOf) { const st = clips.idle || clips.walk || clips.fly, rest = st ? restOf(st.body, solidOf(st)) : 0; for (const [k, v] of Object.entries(clips)) if (!/^(idle|walk|move|run|fly|death)/.test(k) && v.body) v.body = follow(v.body, solidOf(v), rest); return clips; }
// Where a kind's own box is meaner than its body, its painter says where the head really is: K.fore, how far ahead of the feet its brow stands,
// K.top, how high (under 0). Every key but the falls is held to that, and never past what is drawn: he can strike the head he sees.
//   edge(j) -> [the last column drawn, the first row drawn] of key j, from the feet
export const toHead = (boxes, K, edge) => boxes.map((b, j) => { if (!b) return b; const [fx, fy] = edge(j), x1 = Math.max(b[0] + b[2], Math.min(K.fore ?? -99, fx)), y0 = Math.min(b[1], Math.max(K.top ?? 0, fy)); return [b[0], y0, x1 - b[0], b[1] + b[3] - y0]; });
