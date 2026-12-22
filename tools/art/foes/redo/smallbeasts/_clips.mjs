// A clip is a list of keys [ticks, pose]; a pose is what differs from the figure at rest. Between two poses: mix(a, b, 0..1).
export const mix = (a, b, t) => (typeof a === 'number' ? a + (b - a) * t : Array.isArray(a) ? a.map((v, i) => mix(v, b[i], t)) : Object.fromEntries(Object.keys(a).map((k) => [k, k in b && typeof a[k] !== 'boolean' ? mix(a[k], b[k], t) : a[k]])));
export const clip = (draw, rest, body, keys, o = {}) => { const P = keys.map((k) => ({ ...rest, ...k[1] })), F = P.map((p) => draw(p)); return { frames: F, dur: keys.map((k) => k[0]), body: P.map((p, i) => body(p, F[i]).map(Math.round)), ...o }; };
// a foot in a walk, u 0..1 through its step: on the floor for `on` of it, carried back by the way he goes (span px), then up and over
export const foot = (u, on, span, lift) => { u -= Math.floor(u); if (u < on) return [span / 2 - (span * u) / on, 0]; const v = (u - on) / (1 - on), s = v * v * (3 - 2 * v); return [-span / 2 + span * s, lift * Math.sin(v * Math.PI)]; };
