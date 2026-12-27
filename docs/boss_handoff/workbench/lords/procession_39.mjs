// The Unburied Giant's moves, by name, for shots/lordmoves.mjs (served: this checkout)
const RE = `e.loreWake = true; e.bolt = null; e.perchT = e.calmT = e.hugT = e.hugTell = 0; G.runes = []; G.graceT = 0; p.vy = 0; p.gone = false; p.state = 'idle'; e.y = e.fl; p.y = e.fl; e.vx = 0; e.vy = 0; e.ground = true; Object.assign(e, { air: 0, hid: 0, hs: [], mar: [], bits: [], boot: null, falls: null, crack: -1, look: null, bow: 0, gust: -1, deck: null, hitOnce: false, took: 0, next: null, sinceGuard: 0, moves: 5, then: '', win: null, lose: null, ph: m.ph || 1, atlas: 'boss_procession_39', anim: 'idle', at: 0, state: 'wait', tick: 0 });`;
const hold = 'window.__ax = null; window.__each = (e, p) => { if (window.__ax == null) window.__ax = p.x; p.x = window.__ax; p.inv = 9999; e.hugT = 0; };';
const f = (n, x = hold) => `e.cd = 1; e.force = '${n}'; ${x}`;
const cut = (cls, d) => `window.__hit(e, { cls: '${cls}', kind: 'sword', dmg: ${d}, id: null, hits: new Set() }, p, () => {});`;
const M = (name, o) => ({ name, x: 960, dx: 110, n: 48, ev: 5, js: f(name), ...o });
const game = (w) => `e.cd = 1; e.force = 'game'; e.again = 1; window.__ax = p.x; window.__each = (e, p, G) => { p.x = window.__ax; p.inv = 9999; e.hugT = 0; if (e.state === 'show' && e.tick < 2 && e.win && e.win.has !== '${w}') { const B = { rock: 'scissors', scissors: 'paper', paper: 'rock' }; e.win.has = e.win.clip = '${w}'; e.lose.has = e.lose.clip = B['${w}']; } };`;
export default { zaps: 1, x: 1000, into: 1180, w: 480, h: 250, reset: RE, moves: [
  M('wake', { x: 968, dx: -150, n: 30, ev: 7, js: `e.anim = 'listen'; e.state = 'listen'; e.tick = 0; e.face = -1; e.look = null; window.__wx = null; window.__each = (e, p) => { if (window.__wx == null) window.__wx = p.x; p.inv = 9999; p.x = window.__wx; e.hugT = 0; };` }),
  M('idle', { dx: 120, n: 8, ev: 9, js: 'e.cd = 999;' + hold }), M('walk', { x: 880, dx: 260, n: 12, ev: 4, js: 'e.cd = 999;' + hold }), M('turn', { dx: -120, n: 9, ev: 4, js: 'e.face = 1; e.cd = 90;' + hold }),
  M('kick', { n: 60 }), M('goose', { n: 60 }), M('pat', { n: 72 }), M('marbles', { dx: 60, n: 72 }), M('guard', { n: 80, js: `e.cd = 1; e.force = 'guard'; window.__each = (e, p) => { p.inv = 9999; if (e.state === 'fist' && e.hold > 60) e.hold = 60; e.hugT = 0; };` }),
  M('pop', { n: 48, js: `e.cd = 1; e.force = 'guard'; window.__each = (e, p) => { p.inv = 9999; e.hugT = 0; if (e.state === 'fist' && e.tick === 30) { p.x = e.x + 50; ${cut('heavy', 9)} } };` }),
  M('fall', { ph: 1, x: 1000, dx: 60, n: 72, ev: 4, js: 'e.hp = e.hpMax * 0.49; e.cd = 60;' + hold }),
  M('kick2', { ph: 2, n: 48, js: f('kick') }), M('goose2', { ph: 2, n: 60, js: f('goose') }), M('pat2', { ph: 2, n: 60, js: f('pat') }),
  M('rock', { ph: 2, dx: 60, n: 60, js: game('rock') }), M('scissors', { ph: 2, dx: 60, n: 60, js: game('scissors') }), M('paper', { ph: 2, dx: 60, n: 60, js: game('paper') }),
  M('sneeze', { ph: 2, dx: 60, n: 60, js: f('sneeze') }), M('ignored', { ph: 2, dx: 160, n: 72, js: f('see') }),
  M('see', { ph: 2, dx: 90, n: 96, js: `e.cd = 1; e.force = 'see'; window.__each = (e, p) => { p.inv = 9999; e.hugT = 0; if (e.state === 'held' && e.tick === 40) { p.x = e.x + 6; p.y = e.fl - 40; p.vy = 0; p.onGround = false; } };` }),
  M('guard2', { ph: 2, dx: 140, n: 72, js: `e.cd = 1; e.force = 'guard'; window.__each = (e, p) => { p.inv = 9999; if (e.state === 'hid' && e.hold > 100) e.hold = 100; e.hugT = 0; };` }),
  M('found', { ph: 2, dx: 60, n: 48, js: `e.cd = 1; e.force = 'guard'; window.__each = (e, p) => { p.inv = 9999; e.hugT = 0; if (e.state === 'hid' && e.tick === 30) { p.x = e.x + 50; ${cut('heavy', 9)} } };` }),
  M('death3', { ph: 2, x: 1000, dx: 40, n: 96, ev: 6, js: `e.cd = 1; e.force = 'sneeze'; window.__each = (e, p) => { p.inv = 9999; e.hugT = 0; if (e.state === 'daze' && e.tick === 30) { e.hp = 1; e.openT = 60; ${cut('slash', 9999)} } };` }),
  M('death', { ph: 2, skip: 2, dx: 150, n: 54, ev: 6, js: "e.hp = 1; e.openT = 60; window.__hit(e, { cls: 'slash', kind: 'sword', dmg: 9999, id: null }, p, () => {});" }),
] };
