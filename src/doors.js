// Doors that swing. Every doorway with a `leaf` (src/rooms.js) has an oak door in it, and the door is a real slab
// turned in 3D on its hinge, the way the doors of the genre's PlayStation benchmark were polygons among the sprites.
// It is drawn with three.js (src/vendor/three.min.js, loaded on demand) into a small canvas and laid on the world.
//
// The room is a picture on the plane z = 0, seen by an eye DCAM px in front of the middle of the screen, so that
// plane maps 1:1 onto the world canvas and anything with depth foreshortens toward the middle of the screen. A shut
// leaf stands in its doorway square to the picture: it runs from the wall plane straight back into the screen, D px
// deep, hung on its near edge. Seen from the room it is a wedge in perspective. As he walks up to it the leaf
// swings away from him, out through the doorway, and comes to rest flat across the passage beyond, facing us; he
// walks through, and on the far side the door he came out of swings shut behind him with a slam and a puff of dust.
//
// Pixel art rules hold: the faces are painted by tools/art/door.mjs from the master ramps, sampled nearest, never
// filtered or blended, at one texel to one world pixel; the light is chosen per face from four baked bands by how
// that face is turned to the one light (upper front), so a turning door steps through its bands and never leaves
// the palette.
import { G } from './state.js';
import { ART, draw } from './assets.js';
import { sfx } from './audio.js';
import { spawnFx } from './fx.js';

const DCAM = 330;                                   // the eye's distance from the picture, in world px
const LIGHT = (() => { const v = [-0.3, 0.32, 0.9], n = Math.hypot(...v); return v.map((c) => c / n); })();
const NEAR = 66;                                    // how close (px from the hinge, facing it) he must be for a door to open
const PASS = 55;                                    // degrees: open enough to walk through
let THREE = null, failed = false, loading = null, gl = null, scene = null, cam = null, size = [0, 0];
const tex = new Map();

// Fetch three.js. The game runs without it: until it arrives (or if WebGL is missing) a door is drawn flat.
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
// one texture per baked frame (and a mirrored copy where three's box face runs the other way)
function texture(name, mirror) {
  const key = name + (mirror ? 'm' : ''); let t = tex.get(key); if (t) return t;
  const A = ART.atlases.door, f = A.frames[name], c = document.createElement('canvas'); c.width = f.w; c.height = f.h; const x = c.getContext('2d');
  if (mirror) { x.translate(f.w, 0); x.scale(-1, 1); } x.drawImage(A.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
  t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace;
  tex.set(key, t); return t;
}

// ---- the doors of the room
export function spawnDoors() {
  if (G.leaves) for (const l of G.leaves) if (l.pivot) { scene.remove(l.pivot); l.mesh.geometry.dispose(); l.mats.forEach((m) => m.dispose()); }
  G.leaves = []; const meta = (ART.atlases.door && ART.atlases.door.doors && ART.atlases.door.doors[G.roomId]) || {};
  G.room.doors.forEach((d, k) => { const m = meta[k]; if (!d.leaf || !m) return;
    G.leaves.push({ d, n: m.n, D: m.D, T: m.T, H: m.H, hinge: d.leaf.hinge, top: d.leaf.top, bot: d.y + d.h, side: d.x + d.w / 2 > G.rw / 2 ? 1 : -1, a: 0, v: 0, want: false, hold: 0, behind: false, pivot: null }); });
}
// he has just come out of a door: it stands open behind him and shuts once he is clear of it
export function arrive(x, y) {
  let best = null, bd = 1e9; for (const l of G.leaves) { const dd = Math.abs(l.hinge - x) + Math.abs(l.bot - y); if (dd < bd) { bd = dd; best = l; } }
  if (best && bd < 120) { best.a = 90; best.v = 0; best.want = true; best.behind = true; }
}
// how far he stands from a leaf's hinge on the room's side (negative once he is in its passage), and whether he is
// at the door's height at all
const reach = (l, p) => (p.x - l.hinge) * -l.side;
const level = (l, p) => p.y > l.top + 10 && p.y <= l.bot + 2;

export function updateDoors() {
  const p = G.player; if (!p || !G.leaves) return;
  for (const l of G.leaves) {
    const dx = reach(l, p), at = level(l, p);
    if (l.behind && (dx > 12 || !at) && !G.cut) l.behind = false;
    const going = G.cut && G.cut.out && G.cut.d === l.d;
    const wanted = l.behind || going || (at && !p.dead && dx < NEAR && dx > -l.D - 20 && (p.face === l.side || dx < 12));
    if (wanted) { if (!l.want && l.a < 1) sfx('creak'); l.want = true; l.hold = 24; }
    else if (l.want && --l.hold <= 0) l.want = false;
    // the leaf is heavy: it gathers speed, strikes its stop and rebounds a little
    const pre = l.v; l.v = Math.max(-11, Math.min(10, l.v + (l.want ? 0.62 : -0.7))); l.a += l.v;
    if (l.a >= 90) { l.a = 90; if (pre > 4) sfx('knock'); l.v = Math.abs(l.v) > 1.2 ? -l.v * 0.3 : 0; }
    if (l.a <= 0) { l.a = 0; if (pre < -4) slam(l); l.v = Math.abs(l.v) > 1.2 ? -l.v * 0.22 : 0; }
    // a shut (or half-open) door is a wall
    if (at && !G.cut && l.a < PASS && dx > -4 && dx < 8) { p.x = l.hinge - l.side * 8; if (Math.sign(p.vx) === l.side) p.vx = 0; }
  }
}
function slam(l) {
  sfx('slam'); G.shake = Math.max(G.shake || 0, 3);
  const x = l.hinge + l.side * 2; spawnFx('dust', x - l.side * 10, l.bot, { flip: l.side > 0 }); spawnFx('dust', x - l.side * 22, l.bot, { flip: l.side > 0 });
}

// ---- drawing
// the box's faces in three's order: +x, -x, +y, -y, +z (the hinge edge), -z (the free edge, when shut)
function build(l) {
  const mats = []; for (let i = 0; i < 6; i++) mats.push(new THREE.MeshBasicMaterial({ alphaTest: 0.5 }));
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(l.T, l.H, l.D), mats), pivot = new THREE.Group();
  mesh.position.set(l.side * l.T / 2, 0, -l.D / 2); pivot.add(mesh); pivot.position.set(l.hinge, -(l.top + l.H / 2), 0);
  Object.assign(l, { pivot, mesh, mats, bands: [] }); scene.add(pivot);
}
const NORMALS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
function band(nx, ny, nz) { const d = nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]; return d > 0.93 ? 3 : d > 0.25 ? 2 : d > -0.5 ? 1 : 0; }
function dress(l, th) {
  const c = Math.cos(th), s = Math.sin(th), roomFace = l.side < 0 ? 0 : 1;
  for (let i = 0; i < 6; i++) {
    const [x, y, z] = NORMALS[i], b = band(x * c + z * s, y, -x * s + z * c);
    const part = i < 2 ? (i === roomFace ? 'in' : 'out') : i < 4 ? 'cap' : 'edge';
    const key = part + b; if (l.bands[i] === key) continue; l.bands[i] = key;
    l.mats[i].map = texture(`door${l.n}_${part}_${b}`, i === 1); l.mats[i].needsUpdate = true;   // three runs a -x face from the free edge to the hinge
  }
}
// where a world point (x, y, z) lands on the world canvas
const proj = (x, y, z, cx, cy) => { const k = DCAM / (DCAM - z), mx = cx + G.ww / 2, my = cy + G.wh / 2; return [(x - mx) * k + G.ww / 2, (y - my) * k + G.wh / 2]; };

export function drawDoors(ctx, cx, cy) {
  if (!G.leaves || !G.leaves.length) return;
  const three = ready();
  for (const l of G.leaves) {
    // the box the leaf sweeps, on screen
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const x of [l.hinge - l.side * (l.T + 1), l.hinge + l.side * (l.D + l.T + 1)]) for (const y of [l.top - 1, l.bot + 1]) for (const z of [-l.D - l.T - 1, 1]) { const [sx, sy] = proj(x, y, z, cx, cy); x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
    x0 = Math.max(0, Math.floor(x0) - 1); y0 = Math.max(0, Math.floor(y0) - 1); x1 = Math.min(G.ww, Math.ceil(x1) + 1); y1 = Math.min(G.wh, Math.ceil(y1) + 1);
    if (x1 <= x0 || y1 <= y0) continue;
    if (!three) { flat(ctx, l, cx, cy); continue; }
    const w = x1 - x0, h = y1 - y0;
    if (w > size[0] || h > size[1]) { size = [Math.max(size[0], (w + 31) & ~31), Math.max(size[1], (h + 31) & ~31)]; gl.setSize(size[0], size[1], false); }
    if (!l.pivot) build(l);
    const th = (l.side < 0 ? 1 : -1) * l.a * Math.PI / 180; l.pivot.rotation.y = th; dress(l, th);
    for (const o of G.leaves) if (o.pivot) o.pivot.visible = o === l;
    cam.fov = 2 * Math.atan(G.wh / 2 / DCAM) * 180 / Math.PI; cam.aspect = G.ww / G.wh;
    cam.position.set(cx + G.ww / 2, -(cy + G.wh / 2), DCAM);
    cam.setViewOffset(G.ww, G.wh, x0, y0, size[0], size[1]); cam.updateProjectionMatrix();
    gl.render(scene, cam);
    ctx.drawImage(gl.domElement, 0, 0, size[0], size[1], x0, y0, size[0], size[1]);
  }
}
// Without WebGL: the leaf shut is its free edge in the doorway; open, its face flat against the passage wall.
function flat(ctx, l, cx, cy) {
  const A = ART.atlases.door; if (!A) return;
  if (l.a >= 45) draw(ctx, 'door', `door${l.n}_out_2`, (l.side < 0 ? l.hinge - l.D : l.hinge) - cx, l.top - cy);
  else draw(ctx, 'door', `door${l.n}_edge_2`, (l.side < 0 ? l.hinge - l.T : l.hinge) - cx, l.top - cy);
}
