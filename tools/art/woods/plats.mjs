// woods: ledge kinds (see index.mjs, tools/art/plats.mjs). The roster of all 40 is at the top of _plats_a.mjs.
import { E } from './_plats_kit.mjs';
import { partA } from './_plats_a.mjs';
let parts = [partA];
for (const m of ['_plats_b.mjs', '_plats_c.mjs', '_plats_d.mjs']) { try { const x = await import('./' + m); parts.push(Object.values(x)[0]); } catch (e) { if (!/Cannot find module|ERR_MODULE_NOT_FOUND/.test(String(e))) throw e; } }
export const chain = E.wood;      // the ropes the hung kinds hang on
// round-two touches shared by several kinds: iron eyes where the ropes meet the six slung ledges, a lighter moonlit top row and a darker lower edge on the dark timber ones
import { idx, IR, GR, BK, WD, EA, ST } from './_plats_kit.mjs';
import { ENV, ZOMBIE, HERO } from '../palette.mjs';
const MAP = new Map(); for (const T of [ENV, ZOMBIE, HERO]) for (const R of Object.values(T)) if (Array.isArray(R)) R.forEach((c, i) => { if (!MAP.has(c)) MAP.set(c, [R, i]); });
const shift = (c, d) => { const e = MAP.get(c); return e ? idx(e[0], e[1] + d) : c; };
const EYED = new Set(['wicker_basket', 'hung_plank', 'rope_swing_seat', 'hung_beam_tree', 'hoist_plank_block', 'hung_log_slings']);
const DARK = new Set(['oak_bough', 'root_arch_span', 'buttress_root', 'fallen_log_barked', 'stump_sawn', 'rotten_log_fungus', 'hollow_log_slit']);
function touch(kd) { const run = kd.run;
  return { ...kd, run(n) { const img = run(n), W = img.w;
    if (EYED.has(kd.k)) for (const ex of n === 1 ? [2, 10] : [2, W - 6]) { for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(ex + i, j, idx(IR, j === 0 ? 4.6 : i === 0 ? 1.8 : i === 3 ? 4.4 : 3)); img.px(ex + 1, 1, IR[0]); img.px(ex + 2, 1, IR[0]); }
    if (DARK.has(kd.k)) { for (let x = 0; x < W; x++) { img.px(x, 0, kd.k === 'stump_sawn' ? shift(img.get(x, 0), 1) : idx(EA, 4.8 + (x % 7 === 3 ? 0.4 : 0))); if (img.a(x, 1)) img.px(x, 1, shift(img.get(x, 1), 1));
        for (let y = img.h - 1; y > 1; y--) if (img.a(x, y)) { if (y < img.h - 1 || true) img.px(x, y, shift(img.get(x, y), -1)); break; } }
      for (let x = 4; x < W - 4; x += 11) if (kd.k !== 'stump_sawn') for (let i = 0; i < 3; i++) img.px(x + i, 0, idx(GR, 3.2 - (i === 2 ? 0.4 : 0))); }
    if (kd.k === 'fallen_log_barked') for (let y = 1; y < img.h; y++) for (let x = 0; x < W; x++) { const e = MAP.get(img.get(x, y)); if (e && e[0] === WD) img.px(x, y, idx(WD, e[1] - 1)); }
    return img; } }; }
export default () => parts.flatMap((p) => p()).map(touch);
