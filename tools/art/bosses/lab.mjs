// The boss of the Laboratory: THE HOMUNCULUS CHOIR. Its painters are files of their own (_choir.mjs the vessel and the three in it, _choir_clips.mjs how it
// moves, _choir_kit.mjs its legs and all that is loose); this one only bakes them. w: 0 with the glass whole, 1 with it cracked, 2 the legs and the loose
// pieces of the fight. (_lab_choir.mjs is the painter it had before: history.)
const KEYS = ['mouth', 'horn', 'bellows', 'hook', 'crack'];
export async function form(w) {
  const [{ OX, OY }, { CLIPS, CLIPS2 }, { kit }, { Tight, figurePack }, { Pack: Sheets }] = await Promise.all(['./_choir.mjs', './_choir_clips.mjs', './_choir_kit.mjs', './_figure.mjs', './_phobos.mjs'].map((f) => import(new URL(f, import.meta.url))));
  const pk = new Sheets('lab'), L = [CLIPS, CLIPS2][w]; pk.atlas = new Tight(); if (w === 2) { kit(pk); return pk; }
  await figurePack(pk, 'lab', new URL('./_choir.mjs', import.meta.url).href, L, { ox: OX, oy: OY, keys: KEYS, most: 6 }); const K = pk.kinds.lab; for (const n of Object.keys(L)) K[n].key = L[n].key;
  return pk;
}
export const bake = async () => (await form(0)).bake();
