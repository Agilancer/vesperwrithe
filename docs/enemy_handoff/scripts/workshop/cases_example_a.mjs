export const kinds = ['procession_34', 'procession_29'];
const L = () => ({ left: 1 }), R = () => ({ right: 1 }), D = () => ({ down: 1 }), after = (t0, f) => (st) => (st.t >= t0 ? f() : null), at = (...N) => (st) => (N.some((n) => st.t >= n && st.t < n + 12) ? { jump: 1 } : null), over = (n) => (st) => (st.t >= n && st.t < n + 12 ? { jump: 1, right: 1 } : st.t >= n + 12 ? { right: 1 } : null), over2 = (n, m) => (st) => ({ right: 1, jump: (st.t >= n && st.t < n + 10) || (st.t >= m && st.t < m + 10) ? 1 : 0 }), step = (t0, n) => (st) => (st.t >= t0 && st.t < t0 + n ? { left: 1 } : null);
const dash = (n, f) => (s) => (s.t < n ? null : s.t < n + 3 ? { ...f, dash: 1 } : f), jd = (n, m) => (s) => ((s.t >= n && s.t < n + 10) || (s.t >= m && s.t < m + 10) ? { jump: 1 } : null), atk = (n) => (s) => (s.t >= n && s.t % 14 < 3 ? { attack: 1 } : null);
export function runs(run) { const a = 'procession_34', b = 'procession_29';
run('tail, stands', a, 'cock', 50, 0, null, 120); run('tail, backs off', a, 'cock', 50, 0, after(4, L), 120); for (const n of [22, 26]) run('tail, leaps ' + n, a, 'cock', 50, 0, at(n), 120);
for (const n of [50, 56, 62]) { run('hips, dashes ' + n, a, 'swell', 130, 0, dash(n, { right: 1 }), 160); run('hips, leaps twice ' + n, a, 'swell', 130, 0, jd(n - 10, n + 6), 160); run('moths, dashes ' + n, b, 'swing', 130, 0, dash(n, { right: 1 }), 160); run('moths, leaps twice ' + n, b, 'swing', 130, 0, jd(n - 10, n + 6), 160); }
for (const n of [40, 50]) { run('hips, cuts ' + n, a, 'swell', 130, 0, atk(n), 160); run('moths, cuts ' + n, b, 'swing', 130, 0, atk(n), 160); }
run('tongue, stands', b, 'probe', 90, 0, null, 100); run('tongue, ducks', b, 'probe', 90, 0, after(16, D), 100); run('tongue, backs off', b, 'probe', 90, 0, after(4, L), 100);
}
export const guards = [];
