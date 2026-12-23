// A part of the room's own painted picture laid again over what a lord has drawn (the stone he stands behind): (x0, y0, w, h) in the room's
// px of the layer k ('tiles', 'back'), the camera at (cx, cy). A layer is kept in strips 1024 px wide, or, in a room painted whole,
// packed as cells (runs of [x, y, w, h, u, v]: tools/bake_rooms.mjs).
export function layerBit(ctx, art, k, x0, y0, w, h, cx, cy) {
  const im = art && art.img && art.img[k], L = art && art.layers && art.layers[k]; if (!im) return;
  for (let i = 0; i < im.length; i++) { if (!im[i]) continue; const R = L && L[i] && L[i].runs;
    if (R) { for (const [X, Y, W, H, u, v] of R) { const a = Math.max(x0, X), b = Math.min(x0 + w, X + W), c = Math.max(y0, Y), d = Math.min(y0 + h, Y + H); if (b > a && d > c) ctx.drawImage(im[i], u + a - X, v + c - Y, b - a, d - c, Math.round(a - cx), Math.round(c - cy), b - a, d - c); } continue; }
    const a = Math.max(x0, i * 1024), b = Math.min(x0 + w, (i + 1) * 1024); if (b > a) ctx.drawImage(im[i], a - i * 1024, y0, b - a, h, Math.round(a - cx), Math.round(y0 - cy), b - a, h); }
}
