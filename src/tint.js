// The colours of a lantern slide (tools/art/lantern.mjs paints them, src/lantern.js shows them): eight steps of lamp-brown, from
// the soot of the glass to the bare light, and over that only what a colourist has touched by hand: Straker's scarf in purple, a
// flame in orange, blood in red. Every step is one of the master palette's (tools/art/palette.mjs). Pure: the bake uses it as well.
const hex = (s) => s.split(' ').map((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)));
export const LAMP = hex('170d10 2b1814 45271a 653c22 8a5a30 b3824a d1c19b f1e7c9');
const PURPLE = hex('24103f 3f1b6e 6a30a6 9a57d8 c995ff'), FIRE = hex('7a1608 c83a0c f47a18 ffc23c fff3a8'), BLOOD = hex('2a0410 5e0818 981020 d42a2a');
const AT = [11, 23, 38, 58, 84, 118, 176];   // (a night picture is dark: its few tones are spread over the browns)
// what a colour of the game's is on a slide. o.blood false: a red wall stays brown; o.glow: the light of a fire on its smoke is kept red; o.k: the picture brighter or dimmer
export function slideTone(r, g, b, o = {}) {
  const l = (r * 0.3 + g * 0.59 + b * 0.11) * (o.k || 1);
  if (o.scarf !== false && r > g * 1.32 && b > g * 1.6 && b > r) return PURPLE[l > 160 ? 4 : l > 98 ? 3 : l > 60 ? 2 : l > 34 ? 1 : 0];
  if (r > 190 && b < g * 0.76 && r > g * 1.12 && r - b > 70) return FIRE[g > 225 ? 4 : g > 170 ? 3 : g > 90 ? 2 : 1];
  if (o.glow && r > 58 && r > g * 1.75 && r > b * 1.7) return FIRE[r > 140 ? 2 : r > 100 ? 1 : 0];
  if (o.blood !== false && r > 84 && g < r * 0.36 && b < r * 0.48) return BLOOD[r > 190 ? 3 : r > 130 ? 2 : 1];
  let i = 0; while (i < 7 && l >= AT[i]) i++; return LAMP[i];
}
