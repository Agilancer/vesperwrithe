// The Keep's stone mastiffs, shared by hound_pair (seated, standing) and shield_supporters (rampant).
// Anatomy in every pose: a deep chest, a tucked waist, the thigh running down and forward to the stifle, the gaskin back to the hock,
// the metatarsus straight to the paw; a short mastiff muzzle, a drop ear, swept horns; the head about a third of the body's length.
// Local coords: feet on y = 0, up is negative, the beast faces +x; `dir` mirrors it about its origin x.
import { P, Ee, bar, puff, at, St, Bn, Gd, Fl, Dp } from './_bgobj_kit.mjs';

export function mastiff(T, x, y, dir, pose, o = {}) {
  const L = (pts) => P(pts.map(([a, b]) => [x + a * dir, y + b])), E_ = (cx, cy, rx, ry) => Ee(x + cx * dir, y + cy, rx, ry), B_ = (a, b, c, d, w) => bar(x + a * dir, y + b, x + c * dir, y + d, w);
  const R = o.ramp || St, B = o.b ?? 3.4, dark = B - 1, mid = B - 0.5;
  const part = (parts, b, r) => puff(T, parts, R, b, { r });
  const paw = (px, py, w = 16, toes = 3) => { part([L([[px - 4, py], [px + w, py], [px + w, py - 5], [px + w - 4, py - 8], [px, py - 8]])], B - 0.2, 2); for (let i = 1; i <= toes - 1; i++) T.rect(x + (px + 1 + i * (w - 4) / toes) * dir - 1, y + py - 3, 1, 3, at(R, B - 2)); };
  // the head: skull, a short blunt muzzle, a hanging jowl, a fang, a drop ear, a swept horn, a brow and a lit eye
  const head = (hx, hy) => {
    part([E_(hx, hy, 9, 8)], B + 0.2, 4);
    part([L([[hx + 4, hy - 3], [hx + 19, hy - 1], [hx + 23, hy + 3], [hx + 21, hy + 8], [hx + 5, hy + 9]])], B + 0.3, 3);
    part([L([[hx + 2, hy + 6], [hx + 17, hy + 8], [hx + 15, hy + 14], [hx + 3, hy + 14]])], mid, 2);
    T.rect(x + (hx + 20) * dir - 1, y + hy - 1, 3, 3, at(Dp, 0)); T.rect(x + (hx + 15) * dir - 1, y + hy + 9, 2, 3, at(Bn, 5));
    part([L([[hx - 5, hy - 4], [hx - 11, hy + 4], [hx - 8, hy + 14], [hx, hy + 9], [hx + 1, hy - 2]])], dark, 2);
    part([B_(hx - 1, hy - 6, hx - 10, hy - 15, 5), B_(hx - 10, hy - 15, hx - 22, hy - 13, 3)], B, 1.6);
    T.rect(x + (hx + 5) * dir - 2, y + hy - 5, 6, 1, at(Dp, 0)); T.rect(x + (hx + 7) * dir - 1, y + hy - 3, 2, 2, at(Fl, 1.8)); };
  const collar = (a, b, c, d) => { part([B_(a, b, c, d, 5)], 3.2, 1.6); const mx = (a + c) / 2, my = (b + d) / 2; T.rect(x + mx * dir - 1, y + my - 1, 2, 2, at(Gd, 5)); };
  if (pose === 'sit') {
    part([L([[-2, 0], [0, -16], [12, -22], [14, 0]])], dark, 2); // the hock flat on the plinth
    part([B_(66, -58, 66, -6, 9), L([[58, 0], [76, 0], [76, -5], [72, -8], [62, -8]])], dark, 3);
    part([L([[4, -34], [18, -62], [40, -86], [58, -92], [72, -82], [78, -60], [76, -30], [72, -6], [36, -4]])], B, 7);
    part([E_(24, -26, 22, 24), L([[26, 0], [60, 0], [62, -5], [48, -9], [30, -8]])], B + 0.2, 6);
    part([B_(70, -58, 72, -8, 10), L([[64, 0], [84, 0], [84, -5], [80, -8], [68, -8]])], B + 0.4, 3);
    paw(64, 0, 20);
    part([L([[52, -88], [68, -96], [86, -106], [92, -92], [84, -66], [70, -60]])], B + 0.1, 5);
    collar(74, -96, 82, -72); head(86, -104);
    part([B_(1, -8, -10, -3, 5), B_(-10, -3, -14, -13, 4)], dark, 1.6);
    for (let i = 0; i < 4; i++) T.rect(x + (50 + i * 5) * dir, y - 70 + i * 5, 5, 1, at(R, B - 1.6));  // ribs
  } else if (pose === 'rampant') {
    // far hind and far fore first, then the near ones, the body between
    part([L([[22, -52], [44, -48], [46, -32], [38, -28]]), B_(44, -30, 30, -14, 7), B_(30, -14, 32, -3, 5), L([[24, 0], [46, 0], [46, -5], [42, -8], [28, -8]])], dark, 2);
    part([B_(58, -104, 74, -112, 7), L([[70, -116], [80, -112], [80, -104], [72, -102]])], dark, 2);
    part([B_(10, -62, -4, -62, 7), B_(-4, -62, -14, -74, 5), B_(-14, -74, -16, -86, 3)], dark, 2);  // the tail, behind
    part([L([[2, -56], [18, -68], [34, -96], [46, -122], [62, -128], [72, -116], [66, -92], [56, -62], [44, -42], [30, -34], [14, -40]])], B, 7);
    part([L([[2, -58], [22, -68], [38, -58], [40, -42], [34, -30], [18, -30], [6, -42]]), B_(34, -30, 16, -14, 9), B_(16, -14, 18, -3, 6)], B + 0.3, 5);
    paw(10, 0, 22);
    part([L([[42, -118], [60, -130], [78, -150], [90, -138], [84, -118], [70, -104]])], B + 0.1, 5);
    collar(66, -132, 78, -112); head(86, -142);
    part([B_(54, -102, 64, -90, 9), B_(64, -90, 72, -98, 7)], B + 0.4, 2.4); part([L([[66, -104], [78, -104], [78, -94], [70, -92]])], B + 0.4, 2);
    for (const q of [74, 77]) T.rect(x + q * dir - 1, y - 106, 1, 4, at(R, B - 2));
    for (let i = 0; i < 4; i++) T.rect(x + (36 + i * 4) * dir, y - 84 + i * 6, 5, 1, at(R, B - 1.6));
  } else { // stand
    part([L([[20, -50], [38, -48], [40, -30], [32, -26]]), B_(34, -30, 24, -14, 7), B_(24, -14, 26, -3, 5), L([[18, 0], [40, 0], [40, -5], [36, -8], [22, -8]])], dark, 2);
    part([B_(62, -40, 62, -6, 9), L([[56, 0], [72, 0], [72, -5], [68, -8], [60, -8]])], dark, 2.4);
    part([B_(-2, -54, -12, -60, 6), B_(-12, -60, -20, -72, 5), B_(-20, -72, -22, -84, 3)], dark, 1.6);  // the tail rises and curls
    part([L([[-2, -52], [10, -62], [32, -61], [52, -63], [68, -70], [80, -64], [86, -48], [80, -32], [68, -30], [54, -36], [42, -44], [28, -42], [10, -36]])], B, 7);
    part([L([[-2, -52], [14, -62], [30, -56], [32, -42], [26, -30], [10, -28], [0, -38]]), B_(28, -30, 12, -14, 9), B_(12, -14, 14, -3, 6)], B + 0.3, 5);
    paw(8, 0, 22);
    part([B_(76, -42, 76, -6, 10), L([[70, 0], [88, 0], [88, -5], [84, -8], [74, -8]])], B + 0.4, 3);
    paw(70, 0, 18);
    part([L([[62, -66], [78, -72], [98, -72], [104, -54], [92, -42], [78, -44]])], B + 0.1, 5);
    collar(82, -72, 90, -46); head(104, -62);
    for (let i = 0; i < 3; i++) T.rect(x + (46 + i * 5) * dir, y - 56 + i * 4, 5, 1, at(R, B - 1.6));
  }
}
