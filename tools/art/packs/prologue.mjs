// The prologue (src/prologue.js): "a long, long time ago", as Lord Velscour tells it. The pack `prologue`, lazy, and let go when it
// is over. The pictures are tools/art/lantern.mjs's and tools/art/straker_home.mjs's.
//   s_<name>       a lantern slide, 288 x 160, already in a slide's few colours (src/tint.js); `s_morning` alone keeps all of its own.
//                  s_near is 576 wide and goes by; s_climb is tall and is looked up
//   hand_0 .. 3    the hand that puts the sun out: apart, closing, on it, shut. chair: his chair, laid under him
//   reader_0, 1    in the lit window of s_lake
//   s_nine, s_nine_d, nine_bed, nh_*, nl_*   the slide that is not in the set (tools/art/nine_nights.mjs): the sickroom, by night and as the sun comes up
//   m_off, m_on, m_next   Gribb's machine (the magic lantern itself): out, alight, a slide going in
//   h_<clip>_<i>   Lord Straker at home, in his own colours: meta.home[clip] = { frames, dur, loop, move }
//   boot_0 .. 7    what he throws
import { Atlas } from '../px.mjs';
import * as L from '../lantern.mjs';
import { home, boots } from '../straker_home.mjs';
import { VELSCOUR, pictureOf } from '../velscour_man.mjs';
import { nineNights, NINE } from '../nine_nights.mjs';

export function bakePack() {
  const a = new Atlas(1024), put = (n, img, ox = 0, oy = 0) => a.add(n, img, { ox, oy }), cl = VELSCOUR.clips.grand.frames, man = pictureOf(cl[Math.min(cl.length - 1, 4)]);
  const red = { scarf: false }, brown = { blood: false, scarf: false };
  put('s_portrait', L.slide(L.portrait(), red)); put('s_lake', L.slide(L.lake(), red)); put('s_garden', L.slide(L.garden(0), red)); put('s_graves', L.slide(L.garden(1), red)); put('s_hall', L.slide(L.hall(0), brown)); put('s_books', L.slide(L.hall(1), brown));
  put('s_page', L.slide(L.page(man), red)); put('s_far', L.slide(L.roadFar(), red)); put('s_near', L.slide(L.roadNear(), red)); put('s_town', L.slide(L.town(), red)); put('s_bed', L.slide(L.bedroom(), brown)); put('s_climb', L.slide(L.climb(), { ...red, glow: true }));
  put('s_morning', L.morning(1)); put('s_out', L.slide(L.morning(0), { k: 0.5, scarf: false }));
  [0, 0.45, 0.8, 1].forEach((k, i) => { const h = L.hand(k); put('hand_' + i, h.img, h.ox, h.oy); });
  for (const i of [0, 1]) { const r = L.reader(i); put('reader_' + i, r.img, r.ox, r.oy); }
  for (const [n, q] of Object.entries(nineNights())) put(n, q.img, q.ox, q.oy);
  { const c = L.chair(); put('chair', c.img, c.ox, c.oy); }
  for (const [n, on, s] of [['m_off', 0, 0], ['m_on', 1, 0], ['m_next', 1, 1]]) { const m = L.machine(on, s); put(n, m.img, m.ox, m.oy); }
  const H = {}; for (const [c, fs] of Object.entries(home())) { H[c] = { frames: [], dur: [], loop: !!fs.loop, move: fs.move || 0 }; fs.forEach((f, i) => { const n = `h_${c}_${i}`; put(n, f.img, f.ox, f.oy); H[c].frames.push(n); H[c].dur.push(f.d); }); }
  for (const [n, b] of Object.entries(boots())) put(n, b.img, b.ox, b.oy);
  return [{ name: 'prologue', atlas: a, meta: { home: H, eye: L.EYE, sun: L.SUNAT, read: L.READ, climb: L.CLIMB, stones: L.STONES, box: L.BOXH, gate: L.GATEX, bed: L.BED, floor: L.FLOOR, nine: NINE } }];
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) { const [p] = bakePack(), r = p.atlas.build(); r.img.save(process.argv[2] || 'prologue.png', +(process.argv[3] || 1)); console.log(r.img.w, r.img.h, Object.keys(r.frames).length); }
