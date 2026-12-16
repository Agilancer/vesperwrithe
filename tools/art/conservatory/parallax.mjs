// conservatory: the parallax group, collected from the part files _parallax_<name>.mjs of this folder (rosters in the parts).
import fs from 'node:fs';
const here = new URL('.', import.meta.url), parts = [];
for (const f of fs.readdirSync(here).filter((f) => /^_parallax_[a-z0-9_]+\.mjs$/.test(f) && !f.includes('kit')).sort()) parts.push(...((await import(new URL(f, here))).ITEMS || []));
export const ITEMS = parts;
