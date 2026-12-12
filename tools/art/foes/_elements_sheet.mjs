// Contact sheets of the elements' families:  node tools/art/foes/_elements_sheet.mjs <family> [kind,kind] [scale]
// writes <out>/sheet_<family>[_kinds].png  (out: $SHEET_OUT, default the scratchpad of this build)
import { bakeFamily, contactSheet } from './_elements.mjs';
const [fam = 'deep', only = '', sc = '2'] = process.argv.slice(2), out = process.env.SHEET_OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_elements';
const m = await import(`./${fam}.mjs`), K = only ? Object.fromEntries(Object.entries(m.KINDS).filter(([k]) => only.split(',').includes(k))) : m.KINDS;
const t0 = Date.now(), r = bakeFamily(K), atlas = r.atlas, b = atlas.build(), AN = process.env.ANIM, preview = AN ? r.preview.filter((p) => AN.split(',').includes(p.anim)) : r.preview;
const names = Object.fromEntries(Object.entries(m.KINDS).map(([k, v]) => [k, v.name || '']));
contactSheet(preview, names, { width: +(process.env.SHEET_W || 900) }).save(`${out}/sheet_${fam}${only ? '_' + only.replace(/,/g, '_') : ''}${AN ? '_' + AN.replace(/,/g, '_') : ''}.png`, +sc);
console.log(fam, Object.keys(K).length, 'kinds', Object.keys(b.frames).length, 'frames', b.img.w + 'x' + b.img.h, Date.now() - t0, 'ms');
