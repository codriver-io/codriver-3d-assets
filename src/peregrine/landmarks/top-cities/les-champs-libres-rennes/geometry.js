// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, outward, rect } from './les-champs-libres-rennes-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { frame: 'white', column: 'white', joint: 'granite' } }), { near } = k, q = classic(k, { trim: 'white' });
  k.within({ r: -12.3 * DEG }, () => {
    const W = -51.2, E = 56.5, N = -26.4, Z = 13, S = 26.9, B = 5.2, T = 14.2;
    // Raised slab of pink granite over a recessed glass ground floor on paired columns.
    const sides = [[[W, N], [E, N], 108], [[E, N], [E, Z], 40], [[W, Z], [W, N], 40]];
    for (const [a, c] of sides) q.along(a, c, (L) => {
      const wins = a[0] === W && a[1] === N ? [[22, 9.2], [71, 8.6], [94, 9.4]] : a[0] === E ? [[20, 9]] : [[30, 9.4]];
      k.wall('granite', [0, 0], [L, 0], B, T, wins.map(([u, y]) => ({ u, w: 6.4, y0: y - .9, y1: y + .9, depth: .5, glass: 'glass' })));
      for (const [u, y] of wins) { for (const s of [-1, 1]) { k.block('frame', [u, y + s * 1.15, -.35], [7, .4, .7], { skip: 's' }); k.block('frame', [u + s * 3.4, y, -.35], [.4, 1.9, .7], { skip: 's' }); } }
      if (near) { const n = Math.round(L / 5.4); for (let i = 1; i < n; i++) if (!wins.some(([u]) => Math.abs(u - i * L / n) < 4)) { const u = i * L / n, d = [1.1, -.7, .9, -1.3][i % 4], h = .07; k.quad('joint', [u - d - h, B, -.21], [u - d + h, B, -.21], [u + d + h, T, -.21], [u + d - h, T, -.21], [0, 0, -1]); for (const e of [-h, h]) k.quad('joint', [u - d + e, B, -.21], [u + d + e, T, -.21], [u + d + e, T, 0], [u - d + e, B, 0], [e, 0, 0]); } k.block('joint', [L / 2, 11.9, -.03], [L, .1, .26], { skip: 's' }); }
    });
    k.flat('granite', rect(E - W, Z - N, (W + E) / 2, (N + Z) / 2), B, false); k.flat('roof', rect(E - W, Z - N, (W + E) / 2, (N + Z) / 2), 13);
    for (const [a, c] of sides) q.along(a, c, (L) => k.quad('granite', [L, 13, .5], [0, 13, .5], [0, T, .5], [L, T, .5], [0, 0, 1])); for (const [a, c] of sides) q.along(a, c, (L) => k.quad('granite', [0, T, 0], [L, T, 0], [L, T, .5], [0, T, .5], [0, 1, 0]));
    const g = [[W + 6, Z], [W + 6, N + 5.5], [E - 5, N + 5.5], [E - 5, Z]]; for (let i = 0; i < 3; i++) { k.wall('glass', g[i], g[i + 1], 0, B); q.along(g[i], g[i + 1], (L) => { const n = Math.round(L / (near ? 3 : 9)); for (let j = 0; j <= n; j++) k.block('frame', [j * L / n, B / 2, -.12], [near ? .14 : .3, B, .24], { skip: 'sbt' }); if (near) k.block('frame', [L / 2, 3.2, -.1], [L, .16, .2], { skip: 's' }); }); }
    for (let i = 0; i < 9; i++) for (const d of near ? [-.7, .7] : [0]) k.lathe('column', W + 4 + i * 12.4 + d, N + 1.4, [[near ? .34 : .7, 0], [near ? .34 : .7, B]], near ? 8 : 5);
    for (const z of [-14, -2, 9]) k.lathe('column', W + 1.4, z, [[near ? .36 : .7, 0], [near ? .36 : .7, B]], near ? 8 : 5);
    // Long zinc-clad museum wing with a rounded back, taller at its east end.
    const wing = (x0, x1, y) => { const P = [[Z, 0], [Z, y - 1.6], [Z + .7, y - .9], [Z + 5, y - .3], [Z + 9.6, y], [S - 1.5, y - .3], [S - .3, y - 1.6], [S, y - 4], [S, 0]]; for (let i = 0; i < P.length - 1; i++) { const [a, ya] = P[i], [b, yb] = P[i + 1]; k.quad('zinc', [x0, ya, a], [x1, ya, a], [x1, yb, b], [x0, yb, b], [0, b - a, -(yb - ya)]); } for (const [x, d] of [[x0, -1], [x1, 1]]) k.poly('zinc', P.map(([z, h]) => [x, h, z]), [d, 0, 0]); if (near) for (let x = x0 + 2.6; x < x1 - 1; x += 2.6) { k.block('roof', [x, y - 1.9, S + .02], [.12, .1, .1], { skip: 'n' }); k.block('roof', [x, (y - 4) / 2, S + .04], [.12, y - 4, .12], { skip: 'nbt' }); } };
    const g1 = W + 21.2, g2 = W + 25.6, g3 = W + 84, g4 = W + 88.4; wing(W, g1, 18.9); wing(g2, g3, 18.9); wing(g4, E, 21.6);
    for (const [x0, x1] of [[g1, g2], [g3, g4]]) k.prism('roof', outward([[x0, Z], [x1, Z], [x1, S - 1.8], [x0, S - 1.8]]), 0, 15.6);
    k.within({ x: W, z: (Z + S) / 2, r: -Math.PI / 2 }, () => { k.block('glass', [0, 15.4, -.12], [10.4, 3.6, .24], { skip: 's' }); k.block('granite', [0, 8.7, -.3], [13.9, 7, .6], { skip: 's' }); k.block('glass', [0, 9.3, -.75], [6.6, 1.8, .3], { skip: 's' }); k.block('frame', [0, 10.4, -.75], [7.2, .4, .5], { skip: 's' }); k.block('glass', [0, 2.6, -.2], [12, 4.6, .4], { skip: 'sb' }); if (near) for (let i = -3; i <= 3; i++) k.block('frame', [i * 1.7, 15.4, -.28], [.12, 3.6, .1], { skip: 'sbt' }); });
    for (const [x, w] of near ? [[51, 3.6], [43, 3.6], [26, 6], [15, 6], [4, 6], [-7, 6], [-18, 6], [-35.5, 6], [-45, 6]] : [[47, 6], [22, 6], [0, 6], [-18, 6], [-40, 6]]) k.block('glass', [x, 9, S + .12], [w, 1.5, .4], { skip: 'n' });
    // The library: an inverted, faceted glass pyramid under a white lid.
    const top = [[-8.5, -2.5], [5, -20.8], [14, -25.2], [30, -26], [36, -24.6], [45.5, -9], [46.5, 3.5], [42.5, 9], [35.5, 12.4], [12, 12.9], [-1, 7.6]], C = [22, -5.5], lid = ([x]) => 29.7 + (x + 8.5) * .038;
    const at = (p, f) => [C[0] + (p[0] - C[0]) * f, C[1] + (p[1] - C[1]) * f], F = [[13, .66], [17, .78], [21.4, .885], [25.6, .96], [29, 1]];
    const lev = (p, y) => y + (y >= 29 ? lid(p) - 29.7 : 0);
    for (let i = 0; i < top.length; i++) {
      const p = top[i], e = top[(i + 1) % top.length], L = Math.hypot(e[0] - p[0], e[1] - p[1]), o = [e[1] - p[1], 0, p[0] - e[0]];
      for (let j = 0; j < F.length - 1; j++) { const [y0, f0] = F[j], [y1, f1] = F[j + 1], a = at(p, f0), b = at(e, f0), c = at(e, f1), d = at(p, f1); k.quad('pane', [a[0], lev(p, y0), a[1]], [b[0], lev(e, y0), b[1]], [c[0], lev(e, y1), c[1]], [d[0], lev(p, y1), d[1]], [o[0] / L, -.6, o[2] / L]); }
      const out = (f, g) => f + g / 24, bar = (t0, f0, y0, t1, f1, y1, w) => { const m = (t) => [p[0] + (e[0] - p[0]) * t, p[1] + (e[1] - p[1]) * t], a = at(m(t0), out(f0, .12)), b = at(m(t1), out(f1, .12)); q.beam('white', [a[0], y0, a[1]], [b[0], y1, b[1]], w, w); };
      for (let j = 1; j < F.length - 1; j++) bar(0, F[j][1], F[j][0], 1, F[j][1], F[j][0], near ? .3 : .6);
      const n = near ? Math.max(1, Math.round(L / 3.4)) : Math.max(1, Math.round(L / 9)); for (let s = 0; s < n; s++) for (let j = 0; j < F.length - 1; j += near ? 1 : 2) { const J = Math.min(F.length - 1, j + (near ? 1 : 2)); bar(s / n, F[j][1], F[j][0], s / n, F[J][1], lev(p, F[J][0]), near ? (s ? .16 : .3) : .45); }
      const a = at(p, 1.03), b = at(e, 1.03); k.quad('white', [a[0], lid(p) - .9, a[1]], [b[0], lid(e) - .9, b[1]], [b[0], lid(e) + .4, b[1]], [a[0], lid(p) + .4, a[1]], o); const c = at(p, .97), d = at(e, .97); k.quad('white', [a[0], lid(p) - .9, a[1]], [b[0], lid(e) - .9, b[1]], [d[0], lid(e) - .9, d[1]], [c[0], lid(p) - .9, c[1]], [0, -1, 0]);
    }
    k.poly('white', top.map((p) => { const a = at(p, 1.03); return [a[0], lid(p) + .4, a[1]]; }), [0, 1, 0]);
    const well = [[12, -3], [18, -13], [33, -16], [39, -8], [37, 2], [20, 4]]; k.poly('roof', well.map((p) => [p[0], lid(p) + .55, p[1]]), [0, 1, 0]); k.block('zinc', [27, 32.1, -9.5], [12, 1.5, 5], { skip: 'b' }); k.block('white', [27, 32, -1.5], [9, 1.2, 3], { skip: 'b' });
    // The science centre's planetarium: a metal-scaled dome through the roof.
    const n = near ? 28 : 14, R = 11.6, cy = 17.2, X = -29.5, z0 = -5.5; k.lathe('dome', X, z0, Array.from({ length: near ? 9 : 5 }, (_, i) => { const t = (-21 + 111 * i / (near ? 8 : 4)) * DEG; return [Math.max(.01, R * Math.cos(t)), cy + R * Math.sin(t)]; }), n, true);
    if (near) for (const t of [5, 25, 45, 63]) { const r = R * Math.cos(t * DEG) + .06, y = cy + R * Math.sin(t * DEG); k.lathe('zinc', X, z0, [[r + .02, y - .07], [r - .07 * Math.tan(t * DEG) + .02, y + .07]], n); }
    if (near) for (const [x, z] of [[-10, 4], [-14, -10], [-6, 8], [-20, 9], [-38, 10]]) k.block('white', [x, 13.3, z], [1.6, .6, 1.6], { skip: 'b' });
    // Black glass entrance pavilion beside the western front.
    k.block('zinc', [-56.8, 4.1, 4.6], [11, .5, 9.6], { skip: 'e' }); k.block('glass', [-56.6, 1.95, 4.6], [10, 3.8, 8.6], { skip: 'ebt' });
  });
  return k.finish();
}
