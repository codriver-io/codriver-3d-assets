import { masonry, circle } from './fontaine-de-la-rotonde-aix-parts.js';
import { SPEC, PALETTES } from './config.js';

const TAU = Math.PI * 2, rad = Math.PI / 180;
// Local frame: centre of the basins, +X the Cours Mirabeau, y = 0 the paving round the fountain.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { joint: 'stone', iron: 'bronze' } }), { near } = k;
  /** Rounded solid drawn through rings [x, y, z, half-width across, half-height, lean]: the ring lies across the line from ring to ring. `fold` gives drapery or fur. */
  const body = (mat, rings, n, fold = 0, lobes = 5) => {
    let s = null; const c = rings.map((r) => r.slice(0, 3)), pts = rings.map((r, i) => {
      const a = c[Math.max(0, i - 1)], b = c[Math.min(rings.length - 1, i + 1)], d = b.map((v, m) => v - a[m]), L = Math.hypot(...d) || 1, t = d.map((v) => v / L), h = Math.hypot(t[0], t[2]);
      s = s || (h < .5 ? [0, 0, 1] : [-t[2] / h, 0, t[0] / h]); const g = s[0] * t[0] + s[1] * t[1] + s[2] * t[2], v = s.map((q, m) => q - g * t[m]), l = Math.hypot(...v); s = v.map((q) => q / l); const w0 = s, u = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]];
      return Array.from({ length: n }, (_, j) => { const w = (j / n) * TAU, q = 1 + (i && i < rings.length - 1 ? fold * Math.cos(w * lobes + i * .5) : 0), e = Math.cos(w) * r[3] * q, f = Math.sin(w) * r[4] * q; return { p: c[i].map((v, m) => v + w0[m] * e + u[m] * f), n: [0, 1, 2].map((m) => w0[m] * Math.cos(w) / r[3] + u[m] * Math.sin(w) / r[4]) }; });
    });
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n; j++) { const o = (j + 1) % n, q = [pts[i][j], pts[i][o], pts[i + 1][o], pts[i + 1][j]]; if (fold) k.quad(mat, ...q.map((v) => v.p), [0, 1, 2].map((m) => q.reduce((s, v) => s + v.n[m], 0))); else k.smooth(mat, q.map((v) => v.p), q.map((v) => v.n)); }
    for (const [i, m] of [[0, -1], [rings.length - 1, 1]]) { const a = c[i], b = c[i - m]; k.poly(mat, pts[i].map((v) => v.p), a.map((v, t) => v - b[t])); }
  };
  const turn = (r, a, fn, y = 0) => k.within({ x: r * Math.cos(a), y, z: r * Math.sin(a), r: a }, fn), disc = (mat, r, y, n) => k.flat(mat, circle(r, n), y);
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * rad }, () => {
    const N = near ? 60 : 24, step = (r0, r1, y0, y1) => k.lathe('stone', 0, 0, [[r0, y0], [r0, y1], [r1, y1]], N, { crisp: true });
    // Great basin with its rounded kerb, the planted ring and the stone posts.
    k.lathe('kerb', 0, 0, [[16.1, 0], [16.1, .42], [15.9, .56], [15.55, .56], [15.4, .42], [15.4, .2]], N, { crisp: true }); disc('water', 15.5, .3, N);
    k.lathe('bed', 0, 0, [[19, 0], [19, .1], [16, .1]], N, { crisp: true }); const S = near ? 44 : 22;
    for (let i = 0; i < S; i++) { const a = (i + .5 * (i % 2)) / S * TAU, r = 17.5 + .6 * Math.sin(i * 2.7), w = .62 + .2 * Math.sin(i * 4.1); k.dome('green', r * Math.cos(a), r * Math.sin(a), w, .1, w * 1.05, near ? 7 : 5, 2); }
    const posts = 26; for (let i = 0; i < posts; i++) { const a = (i / posts) * TAU, x = 20.1 * Math.cos(a), z = 20.1 * Math.sin(a); k.lathe('kerb', x, z, near ? [[.3, 0], [.22, .72], [.27, .74], [.24, .88], [0, .95]] : [[.3, 0], [.2, .9], [0, .92]], near ? 8 : 4, { crisp: true });
      if (near) { const b = ((i + 1) / posts) * TAU, p = (t) => { const A = a + (b - a) * t; return [20.1 * Math.cos(A), .74 - 1.15 * t * (1 - t), 20.1 * Math.sin(A)]; }; for (let s = 0; s < 6; s++) { const u = p(s / 6), v = p((s + 1) / 6), h = .045; k.quad('iron', u, v, [v[0], v[1] + h * 2, v[2]], [u[0], u[1] + h * 2, u[2]], [Math.cos(a), 0, Math.sin(a)]); k.quad('iron', u, v, [v[0], v[1] + h * 2, v[2]], [u[0], u[1] + h * 2, u[2]], [-Math.cos(a), 0, -Math.sin(a)]); } } }
    // Steps and the panelled wall of the upper basin.
    step(9.2, 8.7, .2, .42); step(8.7, 8.2, .42, .66); step(8.2, 7.7, .66, .9); step(7.7, 7, .9, 1.1);
    k.lathe('stone', 0, 0, [[7.12, 1.1], [7.12, 1.24], [6.95, 1.26], [6.95, 1.74], [7.1, 1.78], [7.1, 1.96], [6.3, 1.96], [6.3, 1.5]], N, { crisp: true }); disc('water', 6.4, 1.72, N);
    if (near) for (let i = 0; i < 60; i++) turn(6.95, (i + .5) / 60 * TAU, () => k.block('joint', [0, 1.5, 0], [.44, .46, .2], { skip: 'tbw' }));
    // Six pairs of lions on marble blocks.
    for (let i = 0; i < 6; i++) { const a = (SPEC.lionDeg + i * 60) * rad - SPEC.axisDeg * rad;
      turn(8.7, a, () => { k.block('joint', [0, .56, 0], [3.3, .72, 2.5]); k.block('kerb', [0, .99, 0], [3.44, .16, 2.64], { skip: '' });
        for (const s of [-1, 1]) k.within({ x: -.05, y: 1.05, z: s * .56, r: s * .16 }, () => {
          const n = near ? 9 : 5; body('bronze', near ? [[-1.35, .3, 0, .12, .14], [-1.15, .36, 0, .36, .34], [-.65, .36, 0, .33, .33], [-.1, .38, 0, .29, .34], [.35, .52, 0, .35, .44], [.55, .7, 0, .36, .42]] : [[-1.35, .3, 0, .2, .2], [-.8, .36, 0, .36, .34], [.5, .6, 0, .36, .44]], n);
          body('bronze', [[.42, .45, 0, .3, .28], [.52, .74, 0, .43, .4], [.66, 1.04, 0, .42, .4], [.74, 1.3, 0, .26, .28], [.76, 1.42, 0, .08, .1]], near ? 10 : 5, near ? .07 : 0, 5); body('bronze', [[.78, 1.16, 0, .25, .27], [1, 1.12, 0, .23, .24], [1.1, 1.05, 0, .16, .17], [1.24, 1, 0, .12, .11]], near ? 8 : 4);
          if (!near) k.block('bronze', [.95, .12, 0], [.95, .24, .56], { skip: 'b' });
          if (near) { for (const q of [-.2, .2]) body('bronze', [[.3, .16, q, .13, .15], [1.15, .1, q, .1, .1], [1.38, .1, q, .12, .1]], 6); for (const q of [-.3, .3]) body('bronze', [[-1.1, .2, q, .1, .18], [-.8, .28, q, .14, .28], [-.35, .14, q, .1, .13]], 6); }
        }); });
      if (near) turn(7.02, a + 30 * rad, () => body('joint', [[-.02, 1.5, 0, .36, .42], [.08, 1.5, 0, .33, .39], [.14, 1.5, 0, .2, .25]], 8)); }
    // Four children on swans in the upper basin.
    for (let i = 0; i < 4; i++) turn(3.75, (45 + i * 90 + 12) * rad, () => { const n = near ? 8 : 4; k.lathe('stone', 0, 0, [[.55, 1.7], [.45, 1.95], [0, 1.95]], near ? 8 : 5, { crisp: true }); body('bronze', [[-.62, 2.4, 0, .08, .08], [-.4, 2.22, 0, .3, .24], [.05, 2.15, 0, .36, .28], [.42, 2.24, 0, .18, .18]], n); body('bronze', [[.36, 2.2, 0, .13, .13], [.6, 2.45, 0, .09, .09], [.52, 2.75, 0, .08, .08], [.72, 2.84, 0, .09, .08], [.95, 2.76, 0, .03, .03]], near ? 6 : 3); body('bronze', [[-.08, 2.3, 0, .2, .2], [-.12, 2.62, 0, .19, .16], [-.1, 2.86, 0, .1, .1], [-.06, 2.98, 0, .15, .15], [-.04, 3.16, 0, .07, .07]], n); if (near) for (const s of [-1, 1]) body('bronze', [[-.1, 2.72, s * .16, .07, .07], [.12, 2.6, s * .3, .06, .06], [.4, 2.66, s * .16, .05, .05]], 5); });
    // Pier with upright dolphins, then the cast-iron bowl with gadroons and masks.
    k.lathe('bed', 0, 0, [[2.1, 1.7], [2.1, 2.05], [1.85, 2.1], [1.7, 2.4], [1.25, 2.55], [1.05, 3.4], [1.05, 4], [1.25, 4.15], [1.3, 4.45], [1.45, 4.6]], near ? 24 : 10, { crisp: true });
    for (let i = 0; i < 6; i++) turn(0, (i * 60 + 23) * rad, () => body('bronze', near ? [[1.62, 2.32, 0, .16, .2], [1.52, 2.52, 0, .27, .28], [1.34, 2.95, 0, .24, .24], [1.16, 3.45, 0, .15, .15], [1.22, 3.85, 0, .1, .1], [1.3, 4.05, 0, .26, .08], [1.32, 4.14, 0, .1, .04]] : [[1.55, 2.35, 0, .24, .26], [1.2, 3.3, 0, .16, .16], [1.25, 4.1, 0, .14, .06]], near ? 7 : 4));
    { const n = near ? 80 : 20, pr = [[1.35, 4.55], [2.3, 4.72], [3.3, 5.2], [3.72, 5.75]], at = (j, [r, y], g) => { const a = (j / n) * TAU, q = r - (near && j % 2 ? .14 * g : 0); return [q * Math.cos(a), y, q * Math.sin(a)]; };
      for (let i = 0; i < 3; i++) for (let j = 0; j < n; j++) { const m = ((j + .5) / n) * TAU, g0 = i ? 1 : 0, g1 = i < 2 ? 1 : .4; k.quad(j % 2 ? (near ? 'joint' : 'stone') : 'bowl', at(j, pr[i], g0), at(j + 1, pr[i], g0), at(j + 1, pr[i + 1], g1), at(j, pr[i + 1], g1), [Math.cos(m), -1, Math.sin(m)]); }
      const m = near ? 48 : 20; k.lathe('bowl', 0, 0, [[3.6, 5.75], [3.86, 5.8], [3.86, 5.95], [3.72, 6], [3.78, 6.45], [4.02, 6.55], [4.02, 6.75], [3.6, 6.75], [3.6, 6.35]], m, { crisp: true }); disc('water', 3.65, 6.5, m); }
    if (near) for (let i = 0; i < 12; i++) turn(3.8, (i * 30 + 8) * rad, () => body('bowl', [[0, 6.2, 0, .2, .26], [.16, 6.2, 0, .17, .22], [.27, 6.17, 0, .08, .1]], 7));
    // Marble pedestal and the three figures, back to back.
    const hex = (r) => Array.from({ length: 6 }, (_, i) => { const a = (i % 2 ? 22 : -22) * rad + Math.floor(i / 2) * TAU / 3; return [r * Math.cos(a), r * Math.sin(a)]; });
    k.prism('marble', hex(1.12), 6.4, 6.95); k.prism('marble', hex(.9), 6.95, 8.1, { top: false }); k.prism('marble', hex(1.1), 8.1, 8.42, { bottom: true });
    if (near) for (let i = 0; i < 3; i++) { turn(.82, i * TAU / 3, () => body('marble', [[0, 7.45, 0, .34, .2], [.07, 7.42, 0, .28, .16], [.12, 7.4, 0, .16, .08]], 7)); turn(.72, (i + .5) * TAU / 3, () => body('marble', [[0, 7.85, 0, .15, .17], [.1, 7.85, 0, .12, .14], [.17, 7.82, 0, .06, .07]], 6)); }
    for (let i = 0; i < 3; i++) turn(.46, i * TAU / 3, () => { const n = near ? 14 : 6, t = [.02, -.04, .05][i];
      body('marble', [[0, 8.40, 0, .44, .36], [.02, 8.73, t, .4, .33], [.05, 9.39, t * 2, .36, .29], [.04, 9.88, t, .29, .24], [.02, 10.22, 0, .32, .25], [0, 10.51, 0, .34, .21], [-.01, 10.67, 0, .14, .13], [0, 10.77, 0, .1, .1]], n, near ? .09 : 0, 6);
      body('marble', [[.02, 10.74, 0, .09, .09], [.04, 10.82, 0, .13, .13], [.05, 10.96, 0, .15, .15], [.02, 11.09, 0, .14, .13], [0, 11.18, 0, .05, .05]], near ? 10 : 5);
      if (near) { const up = i === 0 ? 1 : -1; body('marble', [[0, 10.49, up * .32, .11, .11], [.12, 10.10, up * .46, .1, .1], [.36, 10.22 + .12 * i, up * .28, .08, .08]], 6); body('marble', [[0, 10.49, -up * .32, .11, .11], [.08, 10.05, -up * .48, .1, .1], [.26, 9.67, -up * .46, .08, .08]], 6); body('marble', i === 1 ? [[.36, 8.42, .42, .16, .16], [.34, 9.72, .44, .12, .12]] : i ? [[.32, 8.42, -.42, .2, .16], [.3, 9.28, -.44, .2, .12]] : [[.3, 9.61, -.48, .07, .04], [.34, 10.71, -.5, .05, .03]], 6); } });
  });
  return k.finish();
}
