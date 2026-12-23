// Fire beds in logical pixels, measured at the top of the logs. All motion follows
// the simulation clock so pausing and revisiting a room need no particle state.
import { G } from './state.js';
import { canvasOf } from './assets.js';

export const FLAME = ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8', '#ffffff'];   // tools/art/palette.mjs ENV.flame (src/flames.js burns the foes with it)
const ramp = FLAME;
const lodge = { x: 70, y: 355, w: 33, h: 21, rise: 30 };
export const smith = { x: 0, y: 0, w: 32, h: 18, rise: 42 };

export function furnitureFire(theme, f, frame) {
  if (theme === 'keep' && f.k === 'feat5') return { x: f.x, y: f.y - 12, w: 26, h: 21, rise: 27 };
  if (theme === 'foundry' && f.k === 'feat2') return { x: f.x, y: f.y - 8, w: 21, h: 11, rise: 14 };
  // The Phobos districts share the same hood and hanging pot.
  if (f.k === 'feat3' && frame.w === 48 && frame.h === 64 && frame.light?.[1] === -10)
    return { x: f.x, y: f.y - 2, w: 23, h: 15, rise: 24, pot: [0, -14, 5] };
}

// [centre, bed, width, flame height, spark travel] from the source image origin.
// A piece whose fire burns here has none painted (its logs, coals or irons are, and anything that stands in front of the
// flames is a piece of its own laid after it, as the great hearth's irons are); a mouth that only glows gets a low fire.
export const propFires = {
  'bgobj/reading_hearth': [78, 160, 44, 36, 63],
  'large/lg_forge_bay': [186, 90, 40, 30, 50],
  'large/great_hearth': [65, 185, 66, 24, 36],        // keep: behind its andirons, spit and pot (large/great_hearth_irons)
  'bgobj/hooded_hearth': [76, 218, 48, 22, 30],       // keep: on the logs
  'large/forge_hearth': [86, 143, 52, 28, 42],        // armoury: on the coals in the arched mouth
  'bgobj/tnb_lime_kiln': [118, 224, 24, 12, 22],      // tanners: the draw-hole, burning low
  'large/lg_smelter_furnace': [101, 133, 28, 16, 30], // cinder: in the firebrick mouth
};
export const bandFires = {
  study_wall: [[77, 176, 42, 25, 54]],
  smokehouse: [[110, 206, 40, 24, 35], [372, 206, 25, 19, 34]],
  chimney_breasts: [[80, 225, 36, 24, 32], [250, 225, 36, 24, 32], [420, 225, 36, 24, 32]],   // keep: on the logs
  oven_arches: [[63, 193, 24, 12, 20], [408, 190, 10, 10, 14]],                               // keep: the bread ovens
  forge_row: [[63, 145, 40, 20, 30], [319, 145, 40, 20, 30], [447, 167, 16, 14, 22]],         // armoury
  furnace_row: [[67, 198, 16, 9, 14], [201, 210, 16, 9, 14], [333, 192, 16, 9, 14], [451, 202, 16, 9, 14]],   // lab: banked
  brand_hearths: [[65, 124, 22, 10, 20], [235, 124, 22, 10, 20], [405, 124, 22, 10, 20]],      // oubliette: on the coals under the irons
};

const sin = Math.sin;
let halo;
function glow(c, x, y, r, strength) {
  if (!halo) {
    halo = canvasOf(128, 128);
    const a = halo.getContext('2d'), g = a.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#ff981c'); g.addColorStop(0.38, '#e9470d85'); g.addColorStop(1, '#7a160800');
    a.fillStyle = g; a.fillRect(0, 0, 128, 128);
  }
  c.globalCompositeOperation = 'lighter'; c.globalAlpha = strength;
  c.drawImage(halo, x - r, y - r, 2 * r, 2 * r);
  c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
}

// Rasterise overlapping plumes into one heat field. Each row samples an
// earlier gust the higher it climbs. Narrow necks break into detached tips.
function burn(f, tick, boost) {
  const { w, h, rise } = f, stride = w + 12;
  if (!f.sheet) {
    f.sheet = canvasOf(stride, rise + 4);
    f.heat = new Float32Array(stride * (rise + 4));
  }
  const heat = f.heat, c = f.sheet.getContext('2d'), t = tick * 0.15;
  heat.fill(0); c.clearRect(0, 0, stride, rise + 4);
  const n = w > 30 ? 7 : 5;
  for (let i = 0; i < n; i++) {
    const u = 2 * i / (n - 1) - 1, phase = i * 9.7;
    const height = h * (1 - 0.46 * Math.abs(u)) * (0.88 + 0.22 * sin(t * 0.62 + phase) + 0.14 * sin(t * 1.21 + i * 4) + boost);
    for (let j = 0; j < height && j < rise; j++) {
      const v = j / height, gust = t - j * 0.27;
      const x = (stride >> 1) + u * w * (0.39 - v * 0.09) + (0.7 + v * w * 0.08) * sin(gust * 0.74 + phase) + v * 2 * sin(gust * 0.47);
      const radius = w / n * (0.95 - 0.8 * v + 0.19 * sin(gust + phase) + 0.12 * sin(gust * 1.7 + i));
      const power = 5.6 - v * 3.8 + 0.6 * sin(gust + i * 2) - Math.abs(u);
      for (let k = Math.max(0, Math.ceil(x - radius)); k <= x + radius && k < stride; k++) {
        const p = (rise - j) * stride + k;
        heat[p] = Math.max(heat[p], power - 3.3 * ((x - k) / radius) ** 2);
      }
    }
  }
  for (let p = 0; p < heat.length;) {
    const start = p, color = Math.floor(heat[p++]);
    if (!color) continue;
    while (p % stride && Math.floor(heat[p]) === color) p++;
    c.fillStyle = ramp[color - 1]; c.fillRect(start % stride, Math.floor(start / stride), p - start, 1);
  }
  f.frame = tick; f.boost = boost;
}

export function drawFire(c, f, cx, cy, boost = 0) {
  const { w, h, rise } = f, x = f.x - cx, y = f.y - cy;
  if (x < -80 || x > G.ww + 80 || y < -80 || y > G.wh + 80) return;
  const tick = G.tick + f.x * 13 + f.y, frame = tick & ~1;
  if (f.frame !== frame || f.boost !== boost) burn(f, frame, boost);
  c.save(); c.translate(x, y);
  const pulse = 0.47 + 0.07 * sin(tick * 0.12) + 0.045 * sin(tick * 0.31) + boost;
  if (f.halo !== 0) glow(c, 0, -Math.round(h * 0.32), Math.round(w * 1.65), pulse * (f.dim || 1));   // (halo 0: one of several fires in one bed, whose light is painted)
  if (f.pot) {
    const [px, py, r] = f.pot;
    c.beginPath(); c.rect(-w, -rise, w * 2, rise + 5);
    c.moveTo(px + r, py); c.arc(px, py, r, 0, Math.PI * 2); c.clip('evenodd');
  }
  c.globalAlpha = f.dim || 1;
  c.drawImage(f.sheet, -(f.sheet.width >> 1), -rise);
  for (let i = 0; i < w - 4; i += 3) {
    c.fillStyle = ramp[Math.floor(2 + 1.9 * sin(i * 7 + tick * 0.14))];
    c.fillRect(i - (w >> 1) + 2, 1 + (i % 4 >> 1), 2, 1);
  }
  // Each spark cools from straw to red, curling on a different updraft.
  for (let i = 0; i < w / 3; i++) {
    const period = 31 + i * 17 % 37, age = (tick + i * 47) % period / period;
    const seed = i * 73 + Math.floor((tick + i * 47) / period) * 13;
    const sx = Math.round(w * 0.36 * sin(seed) + age * 5 * sin(seed + age * 6));
    const sy = -Math.round(rise * (0.14 + age * (0.69 + 0.16 * sin(seed * 3))));
    c.fillStyle = ramp[4 - Math.floor(age * age * 5)];
    c.fillRect(sx, sy, 1, age < 0.78 ? 2 : 1);
  }
  c.restore();
}

// (a fire marked `won` burns once the room's scenario has been won, and is out while it runs again: the beacon of the Outer Ramparts)
export const kindled = () => { const v = G.save?.scen?.[G.roomId]; return (v === 1 || v === true) && G.scen?.phase !== 'run'; };
export function drawHearths(c, cx, cy) {
  if (G.roomId === 'bellmourn_lodge') drawFire(c, lodge, cx, cy);
  for (const f of G.art.hearths || []) if (!f.won || kindled()) drawFire(c, f, cx, cy);
}

// The longcase clock's pendulum (the room where he wakes), drawn over the candle's pool so its light never hides it.
// A real one: the rod hangs from its pivot and swings as a pendulum does (the angle follows a sine, so it is quick
// through the middle and slow at each end, where it hangs a moment before it turns); the bob is a brass disc lit
// from the upper east, a rating nut under it. Nothing is rotated: the rod is rasterised at its angle, a pixel to a
// row, and the bob is set down whole on the pixel grid.
const BRASS = ['#48291c', '#6b4421', '#8f662a', '#b58d3e', '#dcbf6c'];
const BOB = ['.2332.', '233443', '233343', '123333', '122332', '.1222.'];
export function drawPendulum(c, cx, cy, K) {   // K: src/town.js LODGE_CLOCK (handed in by src/main.js: this file must not import the town)
  if (G.roomId !== 'bellmourn_lodge') return;
  const a = Math.asin(K.throw / K.len) * sin((G.tick * 2 * Math.PI) / K.beat), sa = Math.sin(a), ca = Math.cos(a);
  const bx = Math.round(K.x + K.len * sa), by = Math.round(K.y + K.len * ca);
  for (let j = 0; j < K.len - 2; j++) { const x = Math.round(K.x + (j * sa) / ca); c.fillStyle = BRASS[j < 2 ? 3 : 2]; c.fillRect(x - cx, K.y + j - cy, 1, 1); }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const ch = BOB[j][i]; if (ch === '.') continue; c.fillStyle = BRASS[+ch]; c.fillRect(bx - 3 + i - cx, by - 3 + j - cy, 1, 1); }
  c.fillStyle = BRASS[2]; c.fillRect(bx - 1 - cx, by + 3 - cy, 2, 1); c.fillStyle = BRASS[3]; c.fillRect(bx - cx, by + 4 - cy, 1, 1);
}
