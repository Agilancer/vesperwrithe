// Doors that swing. Every built doorway holds a leaf (src/doorkinds.js says which kind hangs where), and the leaf is
// a real slab turned in 3D on its hinge, the way the doors of the genre's PlayStation benchmark were polygons among
// the sprites. There, a shut door is a plain 2D sprite seen edge-on; the polygons only exist while it moves, it
// opens on his side of the wall, he walks past in front of it, and it shuts behind him. So here:
//
//   SHUT   the leaf stands across its doorway, square to the picture, so all we see is its edge, T px thick, and what
//          stands off its two faces: straps, rings, bars. A flat 2D side view, drawn straight from the atlas. No 3D is
//          involved and no perspective shows.
//   SWING  when he walks INTO it (not when he merely looks at it) the leaf turns on its hinge and becomes a solid
//          drawn with three.js (src/vendor/three.min.js, loaded on demand): not a board with a picture on it, but the
//          relief it was painted from, px for px, its straps and mouldings standing off it, its panels sunk in it, and
//          daylight between its bars (`solid`). It is hinged on the wall at the back
//          of the doorway and opens TOWARD him: the free edge comes out at him and sweeps round, the edge narrows,
//          the face unfolds foreshortened beside it. He is held at it until it is open enough to pass: a heavy door costs a push.
//   OPEN   it comes to rest flat, face to us (again a plain 2D picture); he walks through in front of it, and the
//          door he comes out of on the far side shuts behind him with a slam and a puff of dust.
//
// The eye that sees a leaf stands straight in front of that leaf's own hinge, DCAM px out, level with the middle of
// the door, wherever the camera has scrolled to. That is what makes the shut door exactly its edge (the eye is in
// the plane of the leaf) and keeps a swinging one the same picture at any scroll.
//
// Pixel art rules hold: the faces are painted by tools/art/door.mjs from the master ramps, sampled nearest, never
// filtered or blended, at one texel to one world pixel; the light is chosen per face from three baked bands by how
// far the leaf has turned, so a turning door steps through its bands and never leaves the palette.
//
// Round it stands its doorway (jamb, lintel, crown: `doorway`), a picture laid over the plain arch the room was baked with,
// and on the jamb the plates its hinges turn on. In every picture u = 0 is the hinge; one for the other end of a room is
// turned about, except what bears Velscour's V, which is baked twice (<key>~) so that his V never is.
import { G } from './state.js';
import { ART, tinted, swept } from './assets.js';
import { sfx } from './audio.js';
import { held } from './input.js';
import { spawnFx } from './fx.js';
import { TILE, T } from './rooms.js';
import { KINDS, leafOf, leafKey, standOf, headroom, barsOf, crownOf } from './doorkinds.js';

const DCAM = 200;                                   // the eye's distance from the leaf's hinge, in world px
const NEAR = 20, LEAD = 7;                          // a door opens to a man walking INTO it: within NEAR px, plus LEAD px for every px/tick of his speed
const PASS = 55;                                    // degrees: open enough to walk through
const CLEAR = 14;                                   // px past the hinge before the door he came out of may shut
const AWAY = 48;                                    // px he must walk back from a door he opened before it swings shut again
const LEAVE = 24;                                   // ticks off its level (a jump, a fall) before a door he opened gives him up
let THREE = null, failed = false, loading = null, gl = null, scene = null, cam = null, size = [0, 0];
const mats = [], { max, min } = Math, pics = new Map(), tex = new Map(), MOST = 40;   // (a room's doors want a dozen pictures; past MOST they are let go at the next room's door, and made again as they are drawn: docs/MEMORY.md)
swept(() => { if (pics.size <= MOST) return; for (const t of tex.values()) t.dispose(); tex.clear(); pics.clear(); });

// Fetch three.js. The game runs without it: until it arrives (or if WebGL is missing) a door snaps from shut to open.
export function loadDoors() {
  if (!loading) loading = import('./vendor/three.min.js').then((m) => { THREE = m; }).catch(() => { failed = true; });
  return loading;
}
function ready() {
  if (gl) return !gl.getContext().isContextLost();     // (a phone may take the context back: until it returns a door is drawn flat)
  if (!THREE || failed) return false;
  const probe = document.createElement('canvas'); if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) { failed = true; return false; }
  try {
    THREE.ColorManagement.enabled = false;            // the texels ARE the colours: no conversion on the way in or out
    gl = new THREE.WebGLRenderer({ antialias: false, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    gl.outputColorSpace = THREE.LinearSRGBColorSpace; gl.setPixelRatio(1); gl.setClearColor(0x000000, 0);
    scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(50, 1, 8, 4000);
  } catch (e) { failed = true; gl = null; return false; }
  return true;
}
// one small canvas per baked frame (and a mirrored copy for a leaf that opens the other way); the 2D door and the
// 3D door are drawn from the same pictures. Both are emptied when he comes into a room (spawnDoors)
function pic(name, mirror) {
  const key = name + (mirror ? 'm' : ''); let c = pics.get(key); if (c) return c;
  const A = ART.atlases.door, f = A.frames[name]; c = document.createElement('canvas'); c.width = f.w; c.height = f.h; const x = c.getContext('2d');
  if (mirror) { x.translate(f.w, 0); x.scale(-1, 1); } x.drawImage(A.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
  pics.set(key, c); return c;
}
function texture(key) {
  let t = tex.get(key); if (t) return t;
  t = new THREE.CanvasTexture(pic(key)); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace;
  tex.set(key, t); return t;
}

// ---- the doors of the room
export function spawnDoors() {
  if (G.leaves) for (const l of G.leaves) if (l.pivot) { scene.remove(l.pivot); l.mesh.geometry.dispose(); }
  G.leaves = []; const A = ART.atlases.door; if (!A) return;
  for (const d of G.room.doors) { const m = leafOf(G.room, d); if (!m) continue; const key = leafKey(m);
    if (!A.frames[key + '_face_2'] || !A.frames[key + '_pins'] || !A.models || !A.models[key]) { console.warn('no door baked for', key, '(run node tools/bake_doors.mjs)'); continue; }
    const skin = m.dir < 0 && A.frames[key + '~_face_2'] ? key + '~' : key;
    G.leaves.push({ ...m, d, key, skin, K: KINDS[m.kind], bot: m.top + m.H, head: headroom(G.room, m), a: 0, v: 0, want: false, hold: 0, behind: false, held: false, from: 0, off: 0, pivot: null }); }
}
// he has just come out of a door: it stands open behind him and shuts once he is clear of it
export function arrive(x, y) {
  let best = null, bd = 1e9; for (const l of G.leaves) { const dd = Math.abs(l.hinge - x) + Math.abs(l.bot - y); if (dd < bd) { bd = dd; best = l; } }
  if (best && bd < 120) { best.a = 90; best.v = 0; best.want = true; best.behind = true; }
}
// is he at the door's height at all
const level = (l, p) => p.y > l.top + 10 && p.y <= l.bot + 2;

export function updateDoors() {
  const p = G.player; if (!p || !G.leaves) return;
  // an arena's doors are held shut while its portcullis is down (src/enemies.js: the fight)
  const barred = G.ents && G.ents.some((e) => e.type === 'bar' && e.kind === 'portc' && !e.open);
  for (const l of G.leaves) {
    const mid = l.hinge + l.dir * l.T / 2, rel = p.x - mid, dist = Math.abs(rel), at = level(l, p), K = l.K, to = -Math.sign(rel);   // from the middle of the shut slab
    // the door he came out of shuts the moment he is clear of it
    if (l.behind && (rel * -l.side > CLEAR + l.T || !at)) { l.behind = false; l.want = false; l.hold = 0; }
    const going = G.cut && G.cut.out && G.cut.d === l.d;
    // It opens to a man walking into it, from either side: he must be moving at it or pushing at it, not just looking.
    const push = to && p.face === to && ((to > 0 ? held.right : held.left) || p.vx * to > 0.3);
    // (a few ticks of it: a flick of the stick beside a door, turning in a fight, does not throw it open)
    l.push = !(l.arena && barred) && !G.lock && at && !p.dead && push && dist < NEAR + LEAD * Math.abs(p.vx) ? (l.push || 0) + 1 : 0;
    // Once he has opened it, it stands open while he stays by it (standing still, turning, fighting at it): it
    // swings shut only when he walks back away from it, or once he has gone through and is clear of it.
    if (l.held) {
      l.off = at ? 0 : (l.off || 0) + 1;
      const passed = rel * l.from < 0 && dist > CLEAR + l.T;
      if ((l.arena && barred) || G.lock || p.dead || dist > AWAY || l.off > LEAVE || passed) { l.held = false; l.hold = 0; }
    }
    const opening = l.push >= 3 || (l.want && l.push > 0);
    if (opening && !l.held) { l.held = true; l.from = Math.sign(rel) || -l.side; l.off = 0; }
    const wanted = l.behind || going || opening || l.held;
    if (wanted) { if (!l.want && l.a < 1) sfx(K.open); l.want = true; l.hold = 10; }
    else if (l.want && --l.hold <= 0) l.want = false;
    // the leaf is heavy: it gathers speed, strikes its stop and rebounds a little
    const pre = l.v; l.v = Math.max(-11, Math.min(10, l.v + (l.want ? K.acc : -K.acc * 1.1))); l.a += l.v;
    l.peak = Math.max(l.peak || 0, l.a);
    if (l.a >= 90) { l.a = 90; if (pre > 4) sfx(K.stop); l.v = Math.abs(l.v) > 1.2 ? -l.v * 0.3 : 0; }
    if (l.a <= 0) { l.a = 0; if (pre < -4) slam(l); l.peak = 0; l.v = Math.abs(l.v) > 1.2 ? -l.v * 0.22 : 0; }
    // a shut (or half-open) door is a wall, whichever side of it he is on
    if (at && !G.cut && l.a < PASS && dist < 8) { const s = rel === 0 ? -l.side : Math.sign(rel); p.x = mid + s * 8; if (Math.sign(p.vx) === -s) p.vx = 0; }
  }
}
function slam(l) {
  sfx(l.K.shut); if (l.peak > 60) G.shake = Math.max(G.shake || 0, l.K.slam);   // a door that only stirred comes home without shaking the room
  spawnFx('dust', l.hinge + l.dir * 10, l.bot, { flip: l.dir < 0 }); if (l.K.slam > 2) spawnFx('dust', l.hinge + l.dir * 22, l.bot, { flip: l.dir < 0 });
}

// ---- drawing
// The leaf in its pivot's own space: the hinge is the line x = 0. The leaf hangs on the room-side face of its post,
// and its hinges are fixed to the BACK of the doorway, on the wall behind: shut, the body stands T thick on the side
// it WILL swing to and runs straight out of the wall toward us (z 0 .. D), its free edge nearest the eye, so the post
// beside it is never covered. Its free edge swings out toward him (the man who walks into it stands on the swing
// side) and round, until the leaf lies flat against the back wall from the hinge to dir * D. The pivot stands D back
// from the picture plane while it is shut and comes up to it as it opens (z = -D cos a), so the leaf's free edge
// is always in the plane (but for SET): the shut edge and the open face both end there exactly, one texel to a pixel, and
// the hinge, straight in front of the eye, never moves on screen.
//
// Its shape is the relief it was painted from (ART.atlases.door.models: for every row, runs of [how many, how high];
// 0 nothing there, else the height off the face + 3). `solid` lays a wall wherever two heights meet, on the face that
// turns to us and, the same furniture through-bolted, on the one that does not, whose straps and rings still show past the edge.
// Its stuffs: the face; what looks at the light (what stands farthest out, and what lies under that in its shade); the same on
// the passage side; what looks away from the light; the free edge.
const F = 0, SIDE = 1, DEEP = 2, BACK = 3, BDEEP = 4, UNDER = 5, EDGE = 6, STUFFS = 7, HOLE = -99, GROW = 0.03;
function solid(l) {
  const { D, H, T: thick, dir } = l, code = ART.atlases.door.models[l.key], h = new Float32Array(D * H).fill(HOLE), pos = Array.from({ length: STUFFS }, () => []), uvs = pos.map(() => []);
  for (let i = 0, q = 0; code && i < code.length; i += 2) { const n = code.charCodeAt(i) - 64, v = +code[i + 1]; for (let k = 0; k < n; k++, q++) h[q] = v ? v - 3 : HOLE; }
  if (!code) h.fill(0);
  const at = (u, r) => (u < 0 || u >= D || r < 0 || r >= H ? HOLE : h[r * D + u]);
  // a bar of a cage or a grille is a rod 2 px deep in the middle of the leaf, not a plate as deep as the leaf
  const rod = (2 - thick) / 2; for (const i of barsOf(D, H, (i) => h[i] === HOLE)) h[i] = rod;
  // every piece is laid a hair larger than it is, so nothing shows through where the corners of two do not meet
  const quad = (m, Q, U) => { const P = Q.map((p) => p.map((v, i) => v + Math.sign(v - (Q[0][i] + Q[2][i]) / 2) * GROW)); for (const k of [0, 1, 2, 0, 2, 3]) { pos[m].push(P[k][0] * dir, H / 2 - P[k][1], P[k][2]); uvs[m].push(U[k][0], 1 - U[k][1] / H); } };   // P: [x off the pivot, row, z along the leaf]
  // the face, in the largest pieces of one height
  const done = new Uint8Array(D * H); for (let r = 0; r < H; r++) for (let u = 0; u < D; u++) { const k = h[r * D + u]; if (done[r * D + u] || k === HOLE) continue; let w = 1, n = 1; while (u + w < D && !done[r * D + u + w] && h[r * D + u + w] === k) w++;
    grow: while (r + n < H) { for (let i = 0; i < w; i++) if (done[(r + n) * D + u + i] || h[(r + n) * D + u + i] !== k) break grow; n++; }
    for (let j = 0; j < n; j++) done.fill(1, (r + j) * D + u, (r + j) * D + u + w); quad(F, [[-k, r, u], [-k, r, u + w], [-k, r + n, u + w], [-k, r + n, u]], [[u / D, r], [(u + w) / D, r], [(u + w) / D, r + n], [u / D, r + n]]); }
  // the walls between two heights a (kept) and b (what it stands over): through the whole leaf where there is nothing beyond (the reveal of a hole, in its own shade)
  // a side that looks at the light is lit on its outer px and a step darker under it, as the shut door is painted
  const wall = (m, a, b, put) => { if (b === HOLE) { put(m, -a, thick + a); return; } if (m !== SIDE) { put(m, -a, -b); put(m, thick + b, thick + a); return; }
    const c = max(b, a - 1); put(BACK, -a, -c); put(SIDE, thick + c, thick + a); if (c > b) { put(BDEEP, -c, -b); put(DEEP, thick + b, thick + c); } };
  for (let u = -1; u < D; u++) for (let r = 0; r < H;) { const a = at(u, r), b = at(u + 1, r); let n = 1; while (r + n < H && at(u, r + n) === a && at(u + 1, r + n) === b) n++; if (a !== b && u >= 0) { const free = a > b, c = ((free ? ((u === D - 1 || b === HOLE) && at(u - 1, r) >= a ? u - 1 : u) : u + 1) + 0.5) / D, r0 = r, z = u + 1;
      if (free && b === HOLE && u >= D - 4) { quad(EDGE, [[0, r0, z], [thick, r0, z], [thick, r0 + n, z], [0, r0 + n, z]], [[0, r0], [1, r0], [1, r0 + n], [0, r0 + n]]); if (a > 0) wall(SIDE, a, 0, (m, x0, x1) => quad(m, [[x0, r0, z], [x1, r0, z], [x1, r0 + n, z], [x0, r0 + n, z]], [[c, r0], [c, r0], [c, r0 + n], [c, r0 + n]])); }
      else wall(free && (b !== HOLE || a === rod || u >= D - 4) ? SIDE : UNDER, max(a, b), min(a, b), (m, x0, x1) => quad(m, [[x0, r0, z], [x1, r0, z], [x1, r0 + n, z], [x0, r0 + n, z]], [[c, r0], [c, r0], [c, r0 + n], [c, r0 + n]])); } r += n; }
  for (let r = -1; r < H; r++) for (let u = 0; u < D;) { const a = at(u, r), b = at(u, r + 1); let n = 1; while (u + n < D && at(u + n, r) === a && at(u + n, r + 1) === b) n++; if (a !== b && r >= 0 && r < H - 1) { const head = b > a, c = (head ? r + 1 : r) + 0.5, u0 = u, y = r + 1; wall(head ? SIDE : UNDER, max(a, b), min(a, b), (m, x0, x1) => quad(m, [[x0, y, u0], [x0, y, u0 + n], [x1, y, u0 + n], [x1, y, u0]], [[u0 / D, c], [(u0 + n) / D, c], [(u0 + n) / D, c], [u0 / D, c]])); } u += n; }
  const box = new THREE.BoxGeometry(1, 1, 1), Geometry = Object.getPrototypeOf(THREE.BoxGeometry), Attribute = box.attributes.position.constructor, g = new Geometry(); box.dispose();   // (the bundle names only the box: what it is made of comes with it)
  g.setAttribute('position', new Attribute(pos.flat(), 3)); g.setAttribute('uv', new Attribute(uvs.flat(), 2)); let from = 0; pos.forEach((p, m) => { g.addGroup(from, p.length / 3, m); from += p.length / 3; });
  return g;
}
function build(l) {
  if (!mats.length) for (let i = 0; i < STUFFS; i++) mats.push(new THREE.MeshBasicMaterial({ alphaTest: 0.5, side: THREE.DoubleSide }));   // one set for every door there is, dressed for each as it is drawn: a new one would have its shader built again
  const mesh = new THREE.Mesh(solid(l), mats), pivot = new THREE.Group(); pivot.add(mesh);
  Object.assign(l, { pivot, mesh }); scene.add(pivot);
}
// which band each picture takes at this angle: the face comes out of deep shade as it turns to the light and to us,
// the edge falls into it as it turns away
const faceBand = (a) => (a < 16 ? 0 : a < 50 ? 1 : 2), edgeBand = (a) => (a > 72 ? 0 : a > 40 ? 1 : 2);
function dress(l) {
  const set = (i, name) => { const m = mats[i], t = texture(name); if (!m.map) m.needsUpdate = true; m.map = t; }, e = edgeBand(l.a), n = l.a < 16 ? 1 : e, face = (b) => `${l.skin}_face_${max(0, b)}`;
  set(F, face(faceBand(l.a))); set(SIDE, face(e)); set(DEEP, face(e - 1)); set(BACK, face(n)); set(BDEEP, face(n - 1)); set(UNDER, face(0)); set(EDGE, `${l.key}_edge_${e}`);
}

const SET = 2;                                      // px it stands back when it is open, so what is in relief on it does not swell before the eye
const M = 8;                                        // px left round the box a leaf sweeps, for what stands off it
export function drawDoors(ctx, cx, cy) {
  if (!G.leaves || !G.leaves.length) return;
  for (const l of G.leaves) {
    const w = l.D + l.T + M, x0 = (l.dir > 0 ? l.hinge - M : l.hinge - w) - cx, y0 = l.top - cy;   // the box the leaf sweeps, on screen
    if (x0 + w + M < -40 || x0 > G.ww + 40 || y0 + l.H < 0 || y0 - 90 > G.wh) continue;
    doorway(ctx, l, cx, cy);
    const moving = l.a > 0.5 && l.a < 89.5;
    if (!moving || !ready()) { still(ctx, l, cx, cy, l.a >= (moving ? 45 : 89.5)); continue; }
    const W = w + M, H = l.H + 4;
    if (W > size[0] || H > size[1]) { size = [max(size[0], (W + 31) & ~31), max(size[1], (H + 31) & ~31)]; gl.setSize(size[0], size[1], false); }
    if (!l.pivot) build(l);
    const th = l.a * Math.PI / 180; l.pivot.rotation.y = l.dir * th; l.pivot.position.z = -l.D * Math.cos(th) - SET * Math.sin(th); dress(l);
    for (const o of G.leaves) if (o.pivot) o.pivot.visible = o === l;
    // a view VW x VH centred on the hinge at the door's middle; only the leaf's own box of it is rendered
    const VW = 2 * W + 8, VH = l.H + 8;
    cam.fov = 2 * Math.atan(VH / 2 / DCAM) * 180 / Math.PI; cam.aspect = VW / VH; cam.position.set(0, 0, DCAM);
    cam.setViewOffset(VW, VH, VW / 2 - (l.dir > 0 ? M : w), 2, size[0], size[1]); cam.updateProjectionMatrix();
    gl.render(scene, cam);
    ctx.drawImage(gl.domElement, 0, 0, W, H, x0, y0 - 2, W, H);
  }
}
// The door at rest, a plain 2D picture. Shut: its edge, standing in the doorway. Open: its face, flat beside it.
const reds = new WeakMap();
function still(ctx, l, cx, cy, open) {
  if (open) { ctx.drawImage(pic(`${l.skin}_face_2`, l.dir < 0), (l.dir > 0 ? l.hinge : l.hinge - l.D) - cx, l.top - cy); return; }
  const im = pic(`${l.key}_shut`, l.dir < 0), off = ART.atlases.door.reach, x = (l.dir > 0 ? l.hinge - off : l.hinge - l.T - off) - cx; ctx.drawImage(im, x, l.top - cy);
  if (G.scen && G.scen.glow > 0 && !(G.scen.goal && G.scen.goal.door === l.d)) { let rc = reds.get(im); if (!rc) { rc = tinted(im, '#d8283a'); reds.set(im, rc); } ctx.globalAlpha = G.scen.glow * (0.5 + 0.12 * ((G.tick >> 3) & 1)); ctx.drawImage(rc, x, l.top - cy); ctx.globalAlpha = 1; }   // a scenario's lock: the shut door glows red
}
// The doorway it stands in, from the end wall's face to the jamb, its lintel reaching over the shut door; under a low
// ceiling it has its low crown, and right under the masonry none. Then the plates on the jamb that the leaf's hinges turn on.
function doorway(ctx, l, cx, cy) {
  const k = crownOf(l, ART.atlases.door.frames), f = ART.atlases.door.frames[k];
  if (f) { const c = pic(k, l.dir < 0), wall = l.hinge - l.dir * standOf(l.frame), y = l.bot - f.oy, cut = max(0, l.head - y); if (cut < f.h) ctx.drawImage(c, 0, cut, f.w, f.h - cut, (l.dir > 0 ? wall - f.ox : wall - f.w + f.ox) - cx, y + cut - cy, f.w, f.h - cut); }
  const p = pic(`${l.key}_pins`, l.dir < 0); ctx.drawImage(p, (l.dir > 0 ? l.hinge - 6 : l.hinge - 1) - cx, l.top - cy);
}
