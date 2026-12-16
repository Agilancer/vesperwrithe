// keep: the large group, collected from the part files _large_<name>.mjs of this folder (rosters in the parts); _large_a.mjs exports A, the first five.
import fs from 'node:fs';
import { A } from './_large_a.mjs';
const here = new URL('.', import.meta.url), parts = [...A];
for (const f of fs.readdirSync(here).filter((f) => /^_large_[a-z0-9_]+\.mjs$/.test(f) && !f.includes('kit') && f !== '_large_a.mjs').sort()) parts.push(...((await import(new URL(f, here))).ITEMS || []));
export const ITEMS = parts;
