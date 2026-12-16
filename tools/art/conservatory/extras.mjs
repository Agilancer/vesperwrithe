// conservatory: the extras group, collected from the part files _extras_<name>.mjs of this folder (rosters in the parts).
import fs from 'node:fs';
const here = new URL('.', import.meta.url), parts = [];
for (const f of fs.readdirSync(here).filter((f) => /^_extras_[a-z0-9_]+\.mjs$/.test(f) && !f.includes('kit')).sort()) parts.push(...((await import(new URL(f, here))).ITEMS || []));
export const ITEMS = parts;
