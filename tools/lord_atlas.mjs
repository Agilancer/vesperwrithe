// The clips of the lord of an area as he waits to be met, for tools/check_scenes.mjs: his atlas is boss_<area>, but for Caldris, who is of the Vigil (src/foes/vigil.js).
export function ATLAS(art, area) { if (area === 'phobos_gate' || area === 'caldris') return art.foe_vigil_caldris.kinds.caldris; const a = art['boss_' + area]; return a ? Object.assign({}, ...Object.values(a.kinds)) : null; }
