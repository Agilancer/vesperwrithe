// conservatory: the plats group, collected from the part files _plats_<name>.mjs of this folder (rosters in the parts).
import fs from 'node:fs';
const here = new URL('.', import.meta.url), parts = [];
for (const f of fs.readdirSync(here).filter((f) => /^_plats_[a-z0-9_]+\.mjs$/.test(f) && !f.includes('kit')).sort()) parts.push(...((await import(new URL(f, here))).ITEMS || []));
export const ITEMS = parts;
import { ENV } from '../palette.mjs';
export const chain = ENV.iron;
export default () => parts;
