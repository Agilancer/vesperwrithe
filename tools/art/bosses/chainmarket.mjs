// The Chain Duke, lord of the Chainmarket (src/bosses/chainmarket.js, src/phobos.js). The figure is _duke.mjs, his motions
// _duke_clips.mjs, the chain's links, the hook, the cages, the torn mantle and the dust _duke_kit.mjs; the gallows, the
// ledges and the hall are the room's own (tools/art/phobos/dukeshall.mjs).
//   anims   idle walk wake lash spin hurl haul slam bar bar2 coil guard reel roar death, each with two anchors a frame:
//           `hand` (his near fist: the chain is hung from it, link by link, by the game) and `head` (the near eye)
//   layers  mantle_<anim>: the red mantle and its wolf, frame for frame, drawn OVER the body until he tears it off
//   pieces  link0_0..15 (on edge), link1_0..15 (flat), hook0..15, cage0..8 (60 to -60 degrees off plumb, held by the ring),
//           cage_broken, mantle_fly0..2, mantle_lie, spark0..2, dust0..3, eyes0..1
// The poses are painted on several cores at once; one core alone gives the same pictures.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { Img } from '../px.mjs';
import { Pack } from './_phobos.mjs';
import { W, H, OX, OY, paint } from './_duke.mjs';
import { CLIPS } from './_duke_clips.mjs';
import { links, hooks, cages, mantles, bits } from './_duke_kit.mjs';

const one = (p) => { const q = paint(p); return { body: q.body.img.d, cape: q.cape && q.cape.d, hand: q.S.aN.grip.slice(0, 2), head: q.eye.slice(0, 2) }; };
if (!isMainThread && workerData === 'duke') parentPort.on('message', ({ i, p }) => parentPort.postMessage({ i, ...one(p) }));

async function paintAll(poses) {
  const out = new Array(poses.length), todo = poses.map((_, i) => i), n = Math.min(poses.length, Math.max(1, Math.min(6, os.cpus().length)));
  await Promise.all(Array.from({ length: n }, () => new Promise((end, fail) => {
    const w = new Worker(fileURLToPath(import.meta.url), { workerData: 'duke' }), next = () => { if (!todo.length) { w.terminate(); end(); return; } const i = todo.shift(); w.postMessage({ i, p: poses[i] }); };
    w.on('error', fail); w.on('message', (m) => { out[m.i] = m; next(); }); next();
  })));
  return out;
}
const picture = (d) => { const I = new Img(W, H); I.d.set(d); return I; };

export async function pack() {
  const pk = new Pack('chainmarket'), at = new Map(), poses = [];   // a pose two clips share is painted, and kept, once
  for (const c of Object.values(CLIPS)) for (const p of c.p) { const k = JSON.stringify(p); if (!at.has(k)) { at.set(k, poses.length); poses.push(p); } }
  const R = (await paintAll(poses)).map((r) => ({ ...r, body: picture(r.body), cape: r.cape && picture(r.cape) }));
  for (const [name, c] of Object.entries(CLIPS)) {
    const rs = c.p.map((p) => R[at.get(JSON.stringify(p))]), off = c.off ?? 1e9;   // off: the frame from which the mantle is gone
    pk.anim(name, rs.map((r, i) => ({ img: r.body, ox: OX, oy: OY, dur: c.d[i], hand: r.hand, head: r.head })), !!c.loop, ['hand', 'head']);
    if (!c.bare) pk.anim('mantle_' + name, rs.map((r, i) => ({ img: rs[Math.min(i, off - 1)].cape, ox: OX, oy: OY, dur: c.d[i] })), !!c.loop, [], { noSheet: true });
  }
  links(pk); hooks(pk); cages(pk); mantles(pk); bits(pk);
  return pk;
}
export const bake = async () => (await pack()).bake();
