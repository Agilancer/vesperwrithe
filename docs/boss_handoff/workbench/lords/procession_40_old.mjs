const hold = 'window.__ax = null; window.__each = (e, p) => { if (window.__ax == null) window.__ax = p.x; p.x = window.__ax; p.inv = 9; };';
export default { x: 1592, moves: [{ name: 'idle', dx: 150, n: 4, ev: 10, js: hold }, { name: 'idleL', dx: -150, n: 4, ev: 10, js: hold }, { name: 'fight', dx: 150, n: 60, ev: 6, js: hold }] };
