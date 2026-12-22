// The sky at the top of the castle, for the rooms high in it (src/areas/spire.js, keep.js): the storm that stands over it and its
// lightning; the towers of the castle under him, the city's fires far down. o.up how high over the foot of the picture the room is,
// o.at where across the view the lightning comes down, o.near false: no roofs close by (seen through a window)
import { phobosSky } from './nightsky.js';
export const stormSky = (o = {}) => { const S = phobosSky({ near: false, moon: o.moon || { fx: 0.7, y: 62 }, up: o.up || 0, city: o.city ?? 176 }), i = S.L.findIndex((l) => l.s === 'ph_city'); S.L.splice(i, 0, { bolt: 1, stand: o.at ?? 0.34 }); S.L.push({ s: 'cs_wards', p: 0.12, y: o.wards ?? 214 }, { s: 'ph_veil', p: 0.16, y: 84, drift: -0.05 }); if (o.near !== false) S.L.push({ s: 'cs_roofs', p: 0.26, y: o.roofs ?? 150 }); return S; };
