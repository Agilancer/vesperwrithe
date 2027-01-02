// The Weeping Sun. Rasterise each native size from the same design. The engine
// only blits frames and draws the travelling light and the liquid gold.
import { Img, clamp, smooth } from './px.mjs';
import { ENV as E } from './palette.mjs';

const { sin, cos, abs, max, round, hypot, atan2, PI } = Math;
const step = x => smooth(clamp(x));
const heat = [E.sky[0], E.bronze[1], E.bronze[2], E.flame[0], E.bronze[3], E.flame[1],
  E.gold[2], E.flame[2], E.gold[3], E.flame[3], E.gold[4], E.flame[4], E.gold[5], E.flame[5]];
export const KEYS = 36;
export const SHRINE = 34; // centre in a 69 x 69 frame

// Twelve bevelled blades, broken open at the foot so that the tears fall clear.
// Between each pair a tongue of fire bends in the rising heat.
export function eclipse(k, half = SHRINE) {
  const q = half === SHRINE ? 0.42 : half / 80;
  const small = half === SHRINE, size = 2 * half + 1, I = new Img(size, size);
  const wind = 2 * PI * k / KEYS;
  for (let j = -half; j <= half; j++) for (let i = -half; i <= half; i++) {
    const d = hypot(i, j) / q, a = atan2(i, -j), r = d - 30;
    if (d > 80) continue;
    const x = half + i, y = half + j;
    if (r < 0) { I.px(x, y, E.sky[0]); continue; }
    const u = a * 6 / PI, id = round(u), z = u - id;
    const crown = 1 - step((abs(a) - 2.16) / 0.78);
    const reach = id === 0 ? 72 : id % 3 === 0 ? 69 : id % 2 === 0 ? 64 : 57;
    const ridge = 1 + 0.55 * sin(wind * 2 + id * 4) + 0.24 * sin(wind + id);
    const tip = 39 + (reach - 39) * crown + 2 * ridge;
    const along = clamp((d - 34) / (tip - 34)), v = abs(z) * PI / 6 * d;
    const shaft = v - 6.5 * (1 - along) ** 1.22 - 0.43 - 1.4 * max(0, 1 - abs(along - 0.34) * 8);
    let light = -1;
    if (d < tip + 1 && shaft < 1.25 && crown > 0.1) {
      light = 0;
      if (shaft < 0 && d <= tip) {
        light = 6.5 + ridge * 0.6 + 1.35 * cos(a + 1.1);
        if (!small) {
          light += z < 0 ? 1.7 : -2.6;
          if (v < 0.69) light += 2;
          if (shaft > -0.87) light = z < 0 ? 11 : 5;
          const cut = abs(along - 0.39) * 17 + v;
          if (cut < 3 && along < 0.65) light = cut > 2.12 ? 9 : cut < 0.83 ? 10 : 1;
          if (along < 0.12) light -= 2;
        } else light += z < 0 ? 1.4 : -1.8;
        light += 1.5 * cos(along * 10 - 2 * wind + id);
      }
    }
    const ripple = sin(a * 23) * 0.7 + cos(a * 37) * 0.43 + sin(a * 14) * 1.1;
    const side = ((z > 0 ? 0.5 : -0.5) - z) * PI / 6 * d;
    const curl = 2.1 * sin(d * 0.26 - wind * 2 + id * 0.8) + 1.7 * sin(0.32 * d + id + wind) + 0.5 * ripple;
    const height = (21 + 3.5 * sin(wind * 2 + id) + 1.6 * sin(a * 10)) * crown + 34 - d;
    const tongue = 2.9 * clamp(height / 13) + 0.48 - abs(side - curl * (1 - step((d - 55) / 12)));
    if (height > 0 && tongue > -1 && crown > 0.12 && light < 2) {
      light = tongue < 0 ? 1 : 5.4 + 1.8 * cos(side * 0.8) + 1.5 * sin(6 * a + wind * 2) + 1.2 * (side < curl);
    }
    if (r < 17) {
      const eddy = sin(a * 17 + wind * 2 - r * 0.41) + 0.61 * sin(35 * a - wind * 3 + 0.33 * r) + 0.5 * cos(56 * a + wind * 4 - 0.36 * r);
      const fire = 5.6 + 1.67 * eddy + 1.5 * ripple;
      if (r < fire + 2) light = max(light, 5 + (fire - r) * 0.95);
      if (r < max(1, 2.5 + 0.56 * eddy + 0.4 * ripple)) light = 13;
    }
    if (light >= 0) I.px(x, y, heat[clamp(round(light), 0, 13)]);
  }
  return I;
}

// The workshop and the dawn epilogue use the same resting pose.
export function restingSun(lip) {
  const I = eclipse(0);
  for (const [off, length] of [[-9, 7], [-5, 6], [0, 10], [6, 5], [10, 7]]) {
    const x = SHRINE + off, y = SHRINE + round(Math.sqrt(169 - off * off));
    I.vline(x, y, y + length, E.flame[3]);
    I.ellipse(x, y + length, off ? 1 : 2, off ? 1 : 2, E.flame[2]).px(x, y + length, E.flame[4]);
  }
  const y = SHRINE + 79 - lip - 6;
  if (y < I.h) I.ellipse(SHRINE - 6, y, 1, 2, E.flame[3]).px(SHRINE - 6, y, E.flame[5]);
  return I;
}
