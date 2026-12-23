// Enough of a browser for the game's modules to load in node (what listens for keys, paints, or plays a sound): import it
// before any of them. Used by the tools that read rooms, foes and figures without opening a page.
const store = new Map(), nop = () => {}, el = () => ({ getContext: () => new Proxy({}, { get: () => nop }), style: {}, addEventListener: nop, appendChild: nop, setAttribute: nop, classList: { add: nop, remove: nop } });
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
globalThis.window = globalThis; globalThis.addEventListener = nop; globalThis.removeEventListener = nop;
globalThis.document = { createElement: el, addEventListener: nop, removeEventListener: nop, getElementById: el, querySelector: el, body: el(), documentElement: el(), hidden: false };
globalThis.location = globalThis.location || { search: '', pathname: '/', href: '/' };
globalThis.Image = class { set src(v) { } addEventListener() {} }; globalThis.Audio = class { play() { return Promise.resolve(); } };
globalThis.matchMedia = () => ({ matches: false, addEventListener: nop }); globalThis.requestAnimationFrame = nop;
