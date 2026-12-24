// Doors that swing. Every built doorway holds a leaf (src/doorkinds.js says which kind hangs where), and the leaf is
// a real slab turned in 3D on its hinge, the way the doors of the genre's PlayStation benchmark were polygons among
// the sprites. There, a shut door is a plain 2D sprite seen edge-on; the polygons only exist while it moves, it
// opens on his side of the wall, he walks past in front of it, and it shuts behind him. So here:
//
//   SHUT   the leaf stands across its doorway, square to the picture, so all we see is its edge: a flat 2D side
//          view T px thick, drawn straight from the atlas. No 3D is involved and no perspective shows.
//   SWING  when he walks INTO it (not when he merely looks at it) the leaf turns on its hinge and becomes a slab
//          drawn with three.js (src/vendor/three.min.js, loaded on demand). It is hinged on the wall at the back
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
import { G } from './state.js';
import { ART, tinted, swept } from './assets.js';
import { sfx } from './audio.js';
import { held } from './input.js';
import { spawnFx } from './fx.js';
import { KINDS, leafOf, leafKey } from './doorkinds.js';

const DCAM = 200;                                   // the eye's distance from the leaf's hinge, in world px
const NEAR = 20, LEAD = 7;                          // a door opens to a man walking INTO it: within NEAR px, plus LEAD px for every px/tick of his speed
const PASS = 55;                                    // degrees: open enough to walk through
const CLEAR = 14;                                   // px past the hinge before the door he came out of may shut
const AWAY = 48;                                    // px he must walk back from a door he opened before it swings shut again
const LEAVE = 24;                                   // ticks off its level (a jump, a fall) before a door he opened gives him up
let THREE = null, failed = false, loading = null, gl = null, scene = null, cam = null, size = [0, 0];
const pics = new Map(), tex = new Map(), MOST = 40;   // (a room's doors want a dozen pictures; past MOST they are let go at the next room's door, and made again as they are drawn: docs/MEMORY.md)
swept(() => { if (pics.size <= MOST) return; for (const t of tex.values()) t.dispose(); tex.clear(); pics.clear(); });

// Fetch three.js. The game runs without it: until it arrives (or if WebGL is missing) a door snaps from shut to open.
export function loadDoors() {
  if (!loading) loading = import('./vendor/three.min.js').then((m) => { THREE = m; }).catch(() => { failed = true; });
  return loading;
}
function ready() {
  if (gl) return true; if (!THREE || failed) return false;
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
// 3D door are drawn from the same pictures
function pic(name, mirror) {
  const key = name + (mirror ? 'm' : ''); let c = pics.get(key); if (c) return c;
  const A = ART.atlases.door, f = A.frames[name]; c = document.createElement('canvas'); c.width = f.w; c.height = f.h; const x = c.getContext('2d');
  if (mirror) { x.translate(f.w, 0); x.scale(-1, 1); } x.drawImage(A.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
  pics.set(key, c); return c;
}
function texture(name, mirror) {
  const key = name + (mirror ? 'm' : ''); let t = tex.get(key); if (t) return t;
  t = new THREE.CanvasTexture(pic(name, mirror)); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace;
  tex.set(key, t); return t;
}

// ---- the doors of the room
export function spawnDoors() {
  if (G.leaves) for (const l of G.leaves) if (l.pivot) { scene.remove(l.pivot); l.mesh.geometry.dispose(); l.mats.forEach((m) => m.dispose()); }
  G.leaves = []; const A = ART.atlases.door; if (!A) return;
  for (const d of G.room.doors) { const m = leafOf(G.room, d); if (!m) continue; const key = leafKey(m);
    if (!A.frames[key + '_face_2']) { console.warn('no door baked for', key, '(run node tools/bake.mjs)'); continue; }
    G.leaves.push({ ...m, d, key, K: KINDS[m.kind], bot: m.top + m.H, a: 0, v: 0, want: false, hold: 0, behind: false, held: false, from: 0, off: 0, pivot: null }); }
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
// The slab in its pivot's own space: the hinge is the line x = 0. The leaf hangs on the room-side face of its post,
// and its hinges are fixed to the BACK of the doorway, on the wall behind: shut, the body stands T thick on the side
// it WILL swing to and runs straight out of the wall toward us (z 0 .. D), its free edge nearest the eye, so the post
// beside it is never covered. Its free edge swings out toward him (the man who walks into it stands on the swing
// side) and round, until the leaf lies flat against the back wall from the hinge to dir * D. The pivot stands D back
// from the picture plane while it is shut and comes up to it as it opens (z = -D cos a), so the nearest part of the
// leaf is always in the plane: the shut edge and the open face both end there exactly, one texel to a pixel, and
// the hinge, straight in front of the eye, never moves on screen.
// Three's box faces: +x, -x, +y, -y, +z (the edge we see when it is shut), -z.
function build(l) {
  const mats = []; for (let i = 0; i < 6; i++) mats.push(new THREE.MeshBasicMaterial({ alphaTest: 0.5 }));
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(l.T, l.H, l.D), mats), pivot = new THREE.Group();
  mesh.position.set(l.dir * l.T / 2, 0, l.D / 2); pivot.add(mesh);
  Object.assign(l, { pivot, mesh, mats, bands: [] }); scene.add(pivot);
}
// which band each picture takes at this angle: the face comes out of deep shade as it turns to the light and to us,
// the edge falls into it as it turns away
const faceBand = (a) => (a < 16 ? 0 : a < 50 ? 1 : 2), edgeBand = (a) => (a > 72 ? 0 : a > 40 ? 1 : 2);
function dress(l) {
  const fi = l.dir > 0 ? 1 : 0, set = (i, part, b, mirror) => { const key = part + b; if (l.bands[i] === key) return; l.bands[i] = key; l.mats[i].map = texture(`${l.key}_${part}_${b}`, mirror); l.mats[i].needsUpdate = true; };
  set(fi, 'face', faceBand(l.a), l.dir < 0);           // the face turned to us is the one away from the swing; three runs a +x face from the free edge to the hinge
  set(4, 'edge', edgeBand(l.a), l.dir < 0);            // the edge's lit arris is on the room side
  for (const i of [1 - fi, 2, 3, 5]) set(i, 'edge', 0, false);   // the back, the caps and the free edge are never turned to this eye
}

export function drawDoors(ctx, cx, cy) {
  if (!G.leaves || !G.leaves.length) return;
  for (const l of G.leaves) {
    const w = l.D + l.T, x0 = (l.dir > 0 ? l.hinge : l.hinge - w) - cx, y0 = l.top - cy;
    if (l.frame) post(ctx, l, cx, cy);   // the box the leaf sweeps, on screen
    if (x0 + w < 0 || x0 > G.ww || y0 + l.H < 0 || y0 > G.wh) continue;
    const moving = l.a > 0.5 && l.a < 89.5;
    if (!moving || !ready()) { still(ctx, l, cx, cy, l.a >= (moving ? 45 : 89.5)); continue; }
    if (w > size[0] || l.H > size[1]) { size = [Math.max(size[0], (w + 31) & ~31), Math.max(size[1], (l.H + 31) & ~31)]; gl.setSize(size[0], size[1], false); }
    if (!l.pivot) build(l);
    const th = l.a * Math.PI / 180; l.pivot.rotation.y = l.dir * th; l.pivot.position.z = -l.D * Math.cos(th); dress(l);
    for (const o of G.leaves) if (o.pivot) o.pivot.visible = o === l;
    // a view VW x VH centred on the hinge at the door's middle; only the leaf's own box of it is rendered
    const VW = 2 * w + 8, VH = l.H + 8;
    cam.fov = 2 * Math.atan(VH / 2 / DCAM) * 180 / Math.PI; cam.aspect = VW / VH; cam.position.set(0, 0, DCAM);
    cam.setViewOffset(VW, VH, VW / 2 - (l.dir > 0 ? 0 : w), 4, size[0], size[1]); cam.updateProjectionMatrix();
    gl.render(scene, cam);
    ctx.drawImage(gl.domElement, 0, 0, w, l.H, x0, y0, w, l.H);
  }
}
// The door at rest, a plain 2D picture. Shut: its edge, standing in the doorway. Open: its face, flat beside it.
const reds = new WeakMap();
function still(ctx, l, cx, cy, open) {
  if (open) ctx.drawImage(pic(`${l.key}_face_2`, l.dir < 0), (l.dir > 0 ? l.hinge : l.hinge - l.D) - cx, l.top - cy);
  else ctx.drawImage(pic(`${l.key}_edge_2`, l.dir < 0), (l.dir > 0 ? l.hinge : l.hinge - l.T) - cx, l.top - cy);
  if (G.scen && G.scen.glow > 0 && !open && !(G.scen.goal && G.scen.goal.door === l.d)) { const im = pic(`${l.key}_edge_2`, l.dir < 0); let rc = reds.get(im); if (!rc) { rc = tinted(im, '#d8283a'); reds.set(im, rc); } ctx.globalAlpha = G.scen.glow * (0.5 + 0.12 * ((G.tick >> 3) & 1)); ctx.drawImage(rc, (l.dir > 0 ? l.hinge : l.hinge - l.T) - cx, l.top - cy); ctx.globalAlpha = 1; }   // a scenario's lock: the shut door glows red
}
// A post and a head for the leaf to hang on, where the room's own art has none (leaf.frame): it stands on the far side
// of the hinge from the leaf, its head reaching over the shut door.
function post(ctx, l, cx, cy) {
  const name = `frame_${l.frame}_${l.H}`, f = ART.atlases.door.frames[name]; if (!f) return;
  const c = pic(name, l.dir < 0); ctx.drawImage(c, (l.dir > 0 ? l.hinge - f.ox : l.hinge - (f.w - f.ox)) - cx, l.top - f.oy - cy);
}
