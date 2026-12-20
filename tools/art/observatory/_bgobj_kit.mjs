import { workshop } from './_parallax_kit.mjs';
export function landmark(k, title, w, h, draw) {
  return {
    k,
    title,
    paint() {
      const s = workshop(k, w, h);
      draw(s);
      s.finish();
      return s.distance('back');
    },
  };
}
