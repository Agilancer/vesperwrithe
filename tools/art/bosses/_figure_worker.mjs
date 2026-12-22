// One core's share of a lord's poses (paintAll in _figure.mjs starts it). A file of its own: the painters import _figure.mjs,
// and a module that waited for them while they waited for it would never wake.
import { parentPort, workerData } from 'node:worker_threads';
const M = await import(workerData.figure);
parentPort.on('message', ({ i, p }) => { const r = M.paint(p), L = {}; let w = 0, h = 0; for (const [n, q] of Object.entries(r.layers)) { L[n] = q.d; w = q.w; h = q.h; } parentPort.postMessage({ i, w, h, layers: L, at: r.at }); });
