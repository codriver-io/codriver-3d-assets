// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, outward, rect } from './gare-de-marne-la-vallee-chessy-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass' } }), { near } = k, q = classic(k, { wall: 'rose', trim: 'trim', roof: 'zinc', lead: 'zinc' });
  // X runs east, +Z is the esplanade in front of the parks; the railway passes below in a cutting.
  k.within({ r: 6.3 * DEG }, () => {
    /** Metal sheet curved in Z, straight in X. */
    const sheet = (mat, x0, x1, prof, ends) => { for (let i = 0; i + 1 < prof.length; i++) { const [a, ya] = prof[i], [b, yb] = prof[i + 1]; k.quad(mat, [x0, ya, a], [x1, ya, a], [x1, yb, b], [x0, yb, b], [0, b - a, ya - yb]); } if (ends) for (const [x, s] of [[x0, -1], [x1, 1]]) { const lo = Math.min(...prof.map((p) => p[1])); k.poly(ends, [...prof.map(([z, y]) => [x, y, z]), [x, lo - .6, prof.at(-1)[0]], [x, lo - .6, prof[0][0]]], [s, 0, 0]); } };
    const arc = (z0, z1, y0, y1, n) => Array.from({ length: n + 1 }, (_, i) => [z0 + (z1 - z0) * i / n, y0 + (y1 - y0) * Math.sin(Math.PI * i / n)]);
    // Long hall over the high-speed platforms.
    const X0 = -24.2, X1 = 25.5, Z0 = -79.7, Z1 = 39, shop = { y0: .5, y1: 3.8, depth: .5 };
    q.front([X1, Z0], [X1, Z1], 0, 8.4, { n: 23, e: 1, mat: 'cream', dressMat: 'rose', rows: [{ ...shop, w: 4 }], belts: [[4.4, .35, .3, true]], add: [] });
    q.front([X0, Z1], [X0, Z0], 0, 9, { n: 16, e: 1, mat: 'cream', dressMat: 'rose', rows: [{ y0: 4.6, y1: 7, w: 5, depth: .4 }], belts: [7.8] });
    q.front([X0, Z0], [X1, Z0], 0, 8.4, { n: 8, e: 1, mat: 'cream', dressMat: 'rose', rows: [{ y0: 1, y1: 4, w: 3.6 }], belts: [[4.4, .35, .3, true]] });
    q.front([X1, Z1], [X0, Z1], 0, 8.4, { mat: 'cream' });
    k.band('rose', rect(X1 - X0, Z1 - Z0, (X0 + X1) / 2, (Z0 + Z1) / 2), 7.9, 8.4, .35); k.flat('zinc', rect(X1 - X0, Z1 - Z0, (X0 + X1) / 2, (Z0 + Z1) / 2), 8);
    const N = near ? 10 : 5; sheet('zinc', -20, 20.6, arc(-61, -38.4, 8, 11.3, N), 'zinc'); sheet('zinc', -20, 20.6, arc(16, 38.6, 8, 11.4, N), 'zinc');
    { const x = [-19, -8.5, .4, 9.3, 19.8], y = [8.05, 9, 9.35, 9, 8.05]; for (let i = 0; i < 4; i++) k.quad('zinc', [x[i], y[i], -39.4], [x[i + 1], y[i + 1], -39.4], [x[i + 1], y[i + 1], 17], [x[i], y[i], 17], [y[i] - y[i + 1], 3, 0]); }
    for (const x of [-7.4, 6.6]) { k.block('glass', [x, 9.3, -11], [3.6, 1.2, 37]); if (near) for (let i = 0; i < 11; i++) k.block('zinc', [x, 9.75, -29 + i * 3.6], [3.9, .5, .3], { skip: 'b' }); }
    if (near) { for (const [z0, z1] of [[-61, -38.4], [16, 38.6]]) for (let x = -14; x <= 14; x += 7) { const p = arc(z0, z1, 8.14, 11.46, 10); for (let i = 1; i < 9; i++) k.quad('trim', [x - .15, p[i][1], p[i][0]], [x + .15, p[i][1], p[i][0]], [x + .15, p[i + 1][1], p[i + 1][0]], [x - .15, p[i + 1][1], p[i + 1][0]], [0, 1, 0]); } k.block('trim', [4, 8.9, -71], [11, 1.8, 13]); }
    // Clock pediment on the bus-station side.
    q.along([X1, -79], [X1, -61], (L) => { k.block('cream', [L / 2, 4.5, -.5], [12, 9, 1], { skip: 's' }); q.pediment(L / 2, 9, 6.4, 2.6, 1.2, 4, { mat: 'cream' }); k.within({ z: -1.05 }, () => q.clock(L / 2, 7.2, 1, .15, { rim: 'trim' })); if (near) for (const u of [-4, 0, 4]) k.quad('glass', [L / 2 + u - 1.5, .5, -1.12], [L / 2 + u + 1.5, .5, -1.12], [L / 2 + u + 1.5, 4, -1.12], [L / 2 + u - 1.5, 4, -1.12], [0, 0, -1]); });

    // Low concourse along the esplanade: a rounded metal roof on granite columns, reaching west over the RER.
    const W = -76, E = 20.6, front = 55.4, nose = near ? [[44, 4.3], [45.4, 5.4], [48, 6.1], [51.5, 6], [54, 5.2], [55.4, 4.2], [55.6, 3.5]] : [[44, 4.3], [47.5, 6], [52.5, 5.9], [55.4, 4.2], [55.6, 3.5]];
    for (const [a, b] of [[W, -6.6], [6.6, E]]) { sheet('zinc', a, b, nose); k.quad('trim', [a, 3.5, 55.6], [b, 3.5, 55.6], [b, 3.5, 53], [a, 3.5, 53], [0, -1, 0]); const L = b - a, n = Math.round(L / 5.6); k.wall('trim', [b, 53.4], [a, 53.4], 0, 3.6, Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w: L / n - .5, y0: .15, y1: 3.1, depth: .3, mull: 1 }))); for (let i = 0; i <= n; i += near ? 1 : 3) k.lathe('granite', a + .7 + i * (L - 1.4) / n, 54.7, [[.55, 0], [.55, 3.5]], near ? 10 : 5); }
    for (const [x, s] of [[W, -1], [E, 1]]) k.poly('trim', [...nose.map(([z, y]) => [x, y, z]), [x, 0, 55.4], [x, 0, 44]], [s, 0, 0]);
    k.flat('zinc', rect(X0 - W, 19, (W + X0) / 2, 34.6), 4.3); k.flat('zinc', rect(E - X0, 5, (E + X0) / 2, 41.5), 5); k.wall('trim', [E, 39], [E, 44], 0, 5); k.wall('trim', [W, 44.1], [W, 25.1], 0, 4.3, [{ u: 9.5, w: 12, y0: .4, y1: 3.2 }]); k.wall('trim', [W, 25.1], [X0, 25.1], 0, 4.3, Array.from({ length: 9 }, (_, i) => ({ u: 3 + i * 5.7, w: 4, y0: .6, y1: 3 })));
    k.block('glass', [-52, 4.5, 40.6], [40, .8, 4]); if (near) for (let i = 0; i < 14; i++) k.block('zinc', [-71 + i * 2.95, 4.75, 40.6], [.2, .5, 4.3]);
    // Entrance vault of glass between two pink towers with pointed caps.
    { const n = near ? 12 : 6, R = Array.from({ length: n + 1 }, (_, i) => { const t = -1 + 2 * i / n; return [t * 5.7, 7.4 + 2.3 * (1 - t * t)]; }), z0 = 39, z1 = 56.6;
      for (let i = 0; i < n; i++) { const [a, ya] = R[i], [b, yb] = R[i + 1]; k.quad('glass', [a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], [ya - yb, b - a, 0]); k.quad('zinc', [a, ya, z1 + .5], [b, yb, z1 + .5], [b, yb + .55, z1 + .5], [a, ya + .55, z1 + .5], [0, 0, 1]); k.quad('zinc', [a, ya + .55, z1 - .6], [b, yb + .55, z1 - .6], [b, yb + .55, z1 + .5], [a, ya + .55, z1 + .5], [ya - yb, b - a, 0]); }
      k.poly('glass', [...R.map(([x, y]) => [x, y, z1]), [5.7, 3, z1], [-5.7, 3, z1]], [0, 0, 1]); for (const s of [-1, 1]) k.quad('glass', [s * 5.7, 3.4, z0], [s * 5.7, 3.4, z1], [s * 5.7, 7.4, z1], [s * 5.7, 7.4, z0], [s, 0, 0]);
      k.block('zinc', [0, 3.2, z1 + .2], [11.4, .5, 1], { skip: '' }); k.wall('void', [5.7, z1 - .8], [-5.7, z1 - .8], 0, 3.1);
      if (near) { for (let i = 1; i < 7; i++) { const x = -5.7 + i * 11.4 / 7, t = x / 5.7; k.block('zinc', [x, (3.4 + 7.3 + 2.3 * (1 - t * t)) / 2, z1 + .1], [.14, 3.9 + 2.3 * (1 - t * t), .2], { skip: 'bt' }); } for (const y of [5, 6.5]) k.block('zinc', [0, y, z1 + .1], [11.4, .1, .16]); for (let z = z0 + 2.4; z < z1; z += 2.4) for (let i = 0; i < n; i++) { const [a, ya] = R[i], [b, yb] = R[i + 1]; k.quad('zinc', [a, ya + .12, z - .1], [b, yb + .12, z - .1], [b, yb + .12, z + .1], [a, ya + .12, z + .1], [ya - yb, b - a, 0]); } k.within({ z: z1 + .15, r: Math.PI }, () => q.clock(0, 7.7, 1.05, .1, { rim: 'trim' })); }
      for (const s of [-1, 1]) { k.lathe('rose', s * 6.6, z1, [[1.15, 0], [1.15, 8.6]], near ? 16 : 8); k.lathe('zinc', s * 6.6, z1, [[1.4, 8.6], [1.4, 8.8], [.06, 11.7], [0, 12]], near ? 16 : 8); k.lathe('zinc', s * 6.6, z1, [[1.15, 8.55], [1.4, 8.6]], near ? 16 : 8); if (near) for (const y of [2.6, 5.2]) k.lathe('trim', s * 6.6, z1, [[1.25, y], [1.25, y + .12]], 16); } }

    // Glass pyramids: the RER pavilion on the esplanade and two canopies over the RER platforms' entrance.
    const pyramid = (x, z, w, d, eave, top, t, glazed) => { const b = rect(w, d, x, z), c = rect(w * t, d * t, x, z); k.loft('glass', b, eave, c, top); k.loft('zinc', c, top, rect(.6, .6, x, z), top + 1.1); k.flat('zinc', rect(.6, .6, x, z), top + 1.1); k.band('zinc', b, eave - .45, eave, .3, { under: true }); if (glazed) k.walls('glass', rect(w - 1, d - 1, x, z), 0, eave - .4);
      for (let i = 0; i < 4; i++) { q.beam('zinc', [b[i][0], eave, b[i][1]], [c[i][0], top, c[i][1]], .35, .3); const p = b[i], r = b[(i + 1) % 4], P = c[i], Q = c[(i + 1) % 4], n = near ? 6 : 3; for (let j = 0; j <= n; j++) { const u = j / n, a = [p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u], e = [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u]; if (near && j && j < n) q.beam('zinc', [a[0], eave, a[1]], [e[0], top, e[1]], .16, .16); if (j < n && (near || !glazed)) k.block('zinc', [a[0], (eave - .4) / 2, a[1]], [.35, eave - .4, .35], { skip: 'bt' }); } } };
    pyramid(-38.6, 74.3, 27.6, 30, 5, 11.4, .42, true); pyramid(-37.7, -8, 22.4, 21.6, 6.4, 8.4, .5); pyramid(-37.7, 14, 22.4, 21.6, 6.4, 8.4, .5);
  });
  return k.finish();
}
