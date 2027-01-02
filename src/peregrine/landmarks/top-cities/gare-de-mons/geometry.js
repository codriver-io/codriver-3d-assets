// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Mons station: a white bridge-like gallery on flared piers with a long tent roof, a leaning
// window band, and at both ends a wide, thin, ribbed glass canopy over the entrance stairs.
import { masonry, rect } from './gare-de-mons-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { line: 'white', wood: 'glass', shade: 'white', skirt: 'canopy' } }), { near } = k, N = (a, b) => (near ? a : b), S = [-1, 1];
  k.within({ r: 32.6 * Math.PI / 180 }, () => {
    // Every level is the same rounded oblong: straight sides to +-xs, then half ellipses.
    const n = N(20, 6), m = N(20, 8), E = [];
    for (const s of S) { for (let i = 0; i < n; i++) E.push([s, 'l', -1 + 2 * i / n]); for (let j = 0; j < m; j++) E.push([s, 'e', -Math.PI / 2 + Math.PI * j / m]); }
    const ring = (xs, e, w, y) => E.map(([s, t, v]) => (t === 'l' ? [s * v * xs, y, -s * w] : [s * (xs + e * Math.cos(v)), y, s * w * Math.sin(v)]));
    const out = (a, b, up = 0) => { const h = Math.hypot(a[0] + b[0], a[2] + b[2]) || 1, end = Math.abs(a[0] + b[0]) / 2 > 78; return [end ? (a[0] + b[0]) / h : 0, up, end ? (a[2] + b[2]) / h : Math.sign(a[2] + b[2])]; };
    const skin = (mat, A, B, up, pick) => A.forEach((a, i) => { const j = (i + 1) % A.length, g = pick ? pick(i, A[i], A[j]) : mat; if (g) k.quad(g, a, A[j], B[j], B[i], out(a, A[j], up)); });
    const eave = ring(80, 16.2, 21.8, 9.2), sk = ring(76.5, 11.5, 15.4, 11.4), up = ring(75, 7.5, 9.3, 15.2), top = ring(74.6, 2.9, 3, 19.8), cap = ring(74.6, 1.4, 1.3, 20.7);

    // ================= roof: glazed skirt, white shell, dark ridge light =================
    skin('skirt', eave, sk, 2); skin('white', sk, up, 1.3); skin('white', up, top, 1.3); skin('dark', top, cap, 1); k.poly('dark', cap, [0, 1, 0]);
    if (near) {
      eave.forEach((a, i) => k.bar('line', [a[0], a[1] + .08, a[2]], [sk[i][0], sk[i][1] + .08, sk[i][2]], .22, .16));
      for (const t of [.5, 1]) for (let i = 0; i < eave.length; i++) { const j = (i + 1) % eave.length; const p = eave[i].map((v, c) => v + (sk[i][c] - v) * t), r = eave[j].map((v, c) => v + (sk[j][c] - v) * t); p[1] += .08; r[1] += .08; k.bar('line', p, r, .16, .16); }
      for (let i = 0; i <= 50; i++) { const x = -74.6 + i * 2.984; for (const s of S) k.bar('line', [x, 19.86, s * 3.02], [x, 20.76, s * 1.3], .18, .14); }
      up.forEach((a, i) => { if (i % 2 === 0) k.bar('shade', [a[0], a[1] + .02, a[2]], [top[i][0], top[i][1] + .02, top[i][2]], .1, .1); if (i % 2 === 0) k.bar('shade', [sk[i][0], sk[i][1] + .02, sk[i][2]], [a[0], a[1] + .02, a[2]], .1, .1); });
    }

    // ================= gallery: fascia, leaning windows and a rounded belly =================
    const f1 = ring(80, 16.2, 21.8, 8.3), a1 = ring(79.5, 15, 20.2, 7.9), b1 = ring(79, 13.2, 18.7, 5.7), c1 = ring(78, 12, 17, 4.6), d1 = ring(76, 9.5, 14.2, 3.8);
    skin('white', f1, eave, 0); skin('shade', a1, f1, -3);
    const door = (i, a, b) => Math.abs(a[0]) > 78 && Math.abs(b[0]) > 78 && Math.abs(a[2] + b[2]) / 2 < 9;
    // Windows come in groups of three, with a closed white panel between the groups.
    skin('glass', b1, a1, -.4, (i, a, b) => (E[i][1] === 'l' && i % 4 === 3 ? 'white' : 'glass'));
    skin('white', c1, b1, -.5, (i, a, b) => (door(i, a, b) ? 'glass' : 'white')); skin('white', d1, c1, -2); k.poly('shade', d1, [0, -1, 0]);
    if (near) { const o = (p, by) => { const h = Math.abs(p[0]) > 79 ? Math.hypot(p[0], p[2]) : Math.abs(p[2]); return Math.abs(p[0]) > 79 ? [p[0] * (1 + by / h), p[1], p[2] * (1 + by / h)] : [p[0], p[1], p[2] * (1 + by / h)]; }; b1.forEach((a, i) => { k.bar('white', o(a, .12), o(a1[i], .12), i % 4 === 3 || i % 4 === 0 ? .7 : .22, .3); if (E[i][1] === 'l' && i % 4 !== 3) { const q = a1[(i + 1) % a1.length], r = b1[(i + 1) % b1.length]; k.bar('white', o([(a[0] + r[0]) / 2, a[1], a[2]], .1), o([(a1[i][0] + q[0]) / 2, q[1], q[2]], .1), .18, .24); } }); }

    // ================= flared piers and lift shafts under the gallery =================
    const box = (x, z, w, d, y) => [[x - w, y, z - d], [x + w, y, z - d], [x + w, y, z + d], [x - w, y, z + d]];
    for (const x of [-68, -38, -10.5, 5.2, 20.7, 36.2, 56, 70]) for (const s of S) { const L = [box(x, s * 9.5, 1.1, 2, -.8), box(x, s * 9.5, 1.3, 2.4, 1), box(x, s * 9.8, 2.6, 4, 3.84)]; for (let q = 0; q < 2; q++) L[q].forEach((a, i) => { const j = (i + 1) % 4, mx = (a[0] + L[q][j][0]) / 2 - x, mz = (a[2] + L[q][j][2]) / 2 - s * 9.6; k.quad('shade', a, L[q][j], L[q + 1][j], L[q + 1][i], [mx, 0, mz]); }); if (near) k.lathe('canopy', x + 4.4, s * 11, [[1.5, -.8], [1.5, 3.84]], 10, {}); }

    // ================= five covered stairs down to the platforms on each side =================
    for (const x of [-2.5, 13, 28.6, 44, 67.5]) for (const s of S) {
      const P = [[17.8, 8.6], [24, 7.4], [32, 4.9], [41, 2.9], [49, 2.4]], w = 3.1;
      for (let i = 0; i < 4; i++) { const [z0, y0] = P[i], [z1, y1] = P[i + 1]; k.quad('canopy', [x - w, y0, s * z0], [x + w, y0, s * z0], [x + w, y1, s * z1], [x - w, y1, s * z1], [0, 1, 0]); k.quad('shade', [x - w, y0 - .5, s * z0], [x + w, y0 - .5, s * z0], [x + w, y1 - .5, s * z1], [x - w, y1 - .5, s * z1], [0, -1, 0]);
        for (const t of S) { const X = x + t * w, h = .9; k.quad('white', [X + t * .3, y0 + .25, s * z0], [X + t * .3, y1 + .25, s * z1], [X + t * .3, y1 - h, s * z1], [X + t * .3, y0 - h, s * z0], [t, 0, 0]); k.quad('white', [X - t * .3, y0 + .25, s * z0], [X - t * .3, y1 + .25, s * z1], [X + t * .3, y1 + .25, s * z1], [X + t * .3, y0 + .25, s * z0], [0, 1, 0]); if (i < 3 && near) { const g = (z) => Math.max(.2, 4.4 - (z - 17.8) * .33); k.quad('white', [X + t * .2, g(z0) + 1.1, s * z0], [X + t * .2, g(z1) + 1.1, s * z1], [X + t * .2, g(z1) - 1, s * z1], [X + t * .2, g(z0) - 1, s * z0], [t, 0, 0]); k.quad('white', [X - t * .05, g(z0) + 1.1, s * z0], [X - t * .05, g(z1) + 1.1, s * z1], [X - t * .05, g(z1) - 1, s * z1], [X - t * .05, g(z0) - 1, s * z0], [-t, 0, 0]); } } }
      k.quad('white', [x - w - .3, 2.65, s * 49], [x + w + .3, 2.65, s * 49], [x + w + .3, 1.5, s * 49], [x - w - .3, 1.5, s * 49], [0, 0, s]); for (const t of S) k.block('white', [x + t * 1.6, .65, s * 44.5], [.5, 2.9, .8], {});
    }

    // ================= the two ends: ribbed canopy, stairs and escalators =================
    for (const e of S) k.within({ r: e > 0 ? 0 : Math.PI }, () => {
      const M = N(36, 12), I = [], O = [], U = []; for (let i = 0; i <= M; i++) { const t = -Math.PI / 2 + Math.PI * i / M, c = Math.cos(t), s = Math.sin(t); I.push([80 + 16.2 * c, 9.25, 21.8 * s]); O.push([79.5 + 41 * c, 9.3 + .5 * c, 22.1 * s]); U.push([79.5 + 40.6 * c, 8.7 + .5 * c, 21.8 * s]); }
      for (let i = 0; i < M; i++) {
        const a = I[i], b = I[i + 1], c = O[i + 1], d = O[i], dn = (p, by) => [p[0], p[1] - by, p[2]], mx = (c[0] + d[0]) / 2 - 80, mz = (c[2] + d[2]) / 2;
        const inn = (p, q, f) => p.map((v, j) => v + (q[j] - v) * f), R = 1.6; // rim width
        const g = (p, q) => { const L = Math.hypot(p[0] - q[0], p[2] - q[2]) || 1; return Math.max(0, 1 - R / L); }, c1 = inn(b, c, g(b, c)), d1 = inn(a, d, g(a, d));
        k.quad('canopy', a, b, c1, d1, [0, 1, 0]); k.quad('canopy', dn(a, .12), dn(b, .12), dn(c1, .12), dn(d1, .12), [0, -1, 0]); k.quad('white', d1, c1, c, d, [0, 1, 0]); k.quad('white', dn(d1, .5), dn(c1, .5), U[i + 1], U[i], [0, -1, 0]); k.quad('white', d, c, U[i + 1], U[i], [mx, 0, mz]); k.quad('white', d1, c1, dn(c1, .5), dn(d1, .5), [-mx, 0, -mz]);
        // Deep curved fins under the glass, thinning towards the rim.
        if (i > 0 && (near || i % 2 === 0) && Math.hypot(d[0] - a[0], d[2] - a[2]) > 4) { const q = inn(a, d, .3), z = Math.sin(-Math.PI / 2 + Math.PI * i / M), x = Math.cos(-Math.PI / 2 + Math.PI * i / M), L = Math.hypot(d1[0] - a[0], d1[2] - a[2]), nx = -(d1[2] - a[2]) / L, nz = (d1[0] - a[0]) / L, w = .16, low = [a[0] - 1.6 * x, 7.9, a[2] - 2.2 * z]; for (const s of S) { const o = (p) => [p[0] + s * nx * w, p[1], p[2] + s * nz * w]; k.poly('white', [o(low), o(dn(a, .15)), o(dn(q, .15)), o(dn(d1, .15)), o(dn(d1, .5)), o(dn(q, .95)), o(dn(a, 1.35))], [s * nx, 0, s * nz]); } k.quad('white', ...[[low, 1], [low, -1], [dn(a, 1.35), -1], [dn(a, 1.35), 1]].map(([p, s]) => [p[0] + s * nx * w, p[1], p[2] + s * nz * w]), [0, -1, 0]); k.quad('white', ...[[dn(a, 1.35), 1], [dn(a, 1.35), -1], [dn(q, .95), -1], [dn(q, .95), 1]].map(([p, s]) => [p[0] + s * nx * w, p[1], p[2] + s * nz * w]), [0, -1, 0]); k.quad('white', ...[[dn(q, .95), 1], [dn(q, .95), -1], [dn(d1, .5), -1], [dn(d1, .5), 1]].map(([p, s]) => [p[0] + s * nx * w, p[1], p[2] + s * nz * w]), [0, -1, 0]); }
        for (const f of N([.14, .28, .42, .56, .7, .84], [.4, .75])) { const p = inn(a, d1, f), q = inn(b, c1, f); if (Math.hypot(d1[0] - a[0], d1[2] - a[2]) > 6) k.bar('line', [p[0], p[1] + .07, p[2]], [q[0], q[1] + .07, q[2]], N(.26, .5), .16); }
      }
      // Entrance: arch in front of the doors, timber cheeks, main stairs and two escalators.
      k.within({ x: 92.2, r: Math.PI / 2 }, () => { // now -Z is outwards
        k.block('stone', [0, 4.7, .6], [18, 1, 3.6], { skip: '' });
        if (near) { k.archivolt('white', [-10, -.9], [10, -.9], 10, 5.2, 2, .75, .5, { steps: 8, rise: 2.1 }); for (const s of S) k.poly('wood', [[s * 4.2, 5.2, -.95], [s * 8.6, 5.2, -.95], [s * 8.6, 7.5, -.95], [s * 7, 7.5, -.95]], [0, 0, -1]); }
        const st = N(18, 6), run = 17.4; for (let i = 0; i < st; i++) { const y = 5.2 * (1 - (i + 1) / (st + 1)), z = -1.2 - run * (i + .5) / st, w = i < st * .62 ? 9.4 : 9.4 + 12 * Math.min(1, (i - st * .62 + 1) / (st * .38)); k.block('stone', [0, y / 2, z], [w, y, run / st + .02], { skip: 'sb' }); }
        for (const s of S) { const x = s * 6.7, z1 = -18.5; for (const t of S) { const X = x + t * 1.35; k.poly('white', [[X, 6.2, 0], [X, 6.2, -2], [X, 1.1, z1], [X, 0, z1], [X, 0, z1 + 3.4], [X, 3.9, 0]], [t, 0, 0]); k.poly('white', [[X - t * .35, 6.2, 0], [X - t * .35, 6.2, -2], [X - t * .35, 1.1, z1], [X - t * .35, 0, z1], [X - t * .35, 0, z1 + 3.4], [X - t * .35, 3.9, 0]], [-t, 0, 0]); k.quad('dark', [X, 6.2, -2], [X, 1.1, z1], [X - t * .35, 1.1, z1], [X - t * .35, 6.2, -2], [0, 1, 0]); } k.quad('dark', [x - 1, 5.2, -2], [x + 1, 5.2, -2], [x + 1, .1, z1], [x - 1, .1, z1], [0, 1, 0]); k.quad('white', [x - 1.35, 3.9, 0], [x + 1.35, 3.9, 0], [x + 1.35, 0, z1 + 3.4], [x - 1.35, 0, z1 + 3.4], [0, -1, .3]); }
      });
    });
  });
  return k.finish();
}
