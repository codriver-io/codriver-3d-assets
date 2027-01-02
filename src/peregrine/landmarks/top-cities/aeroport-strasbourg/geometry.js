// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, circle } from './aeroport-strasbourg-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs north-east along the terminal, -Z is the road side, +Z the apron.
const FRONT = [[-76, -7], [-76, -15], [-61, -31], [-15, -32], [-10, -36], [111, -39]], DOORS = [[-71.5, -7], [-71.5, -13.4], [-59.2, -26.9], [-13.6, -27.9], [-8.6, -31.9], [111, -34.9]];
const LOW = [[-120, -3], [-92, -4], [-92, -6], ...FRONT, [111, -22], [104, -22], [104, 19], [-36, 19], [-36, 22], [-106, 22], [-106, 10], [-120, 10]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { metal: 'white', pane: 'glass', fin: 'roof' } }), { near } = k;
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  k.within({ x: SPEC.corner[0], z: SPEC.corner[1], r: SPEC.turnDeg * Math.PI / 180 }, () => {
    // Road side: a white canopy edge over a recessed glass front.
    for (let i = 0; i < FRONT.length - 1; i++) {
      const a = FRONT[i], b = FRONT[i + 1], c = DOORS[i], d = DOORS[i + 1], L = len(c, d), n = Math.max(1, Math.round(L / (near ? 4 : 9)));
      k.wall('metal', c, d, 0, 4.1, bays(n, .15, L - .15, { w: (L - .3) / n - .3, y0: .25, y1: 3.75, depth: .15, glass: 'glass', mull: 1, bar: .06 }));
      k.quad('white', [a[0], 4.1, a[1]], [b[0], 4.1, b[1]], [d[0], 4.1, d[1]], [c[0], 4.1, c[1]], [0, -1, 0]); k.wall('white', a, b, 4.1, 5.7);
      if (near) { const m = Math.max(1, Math.round(L / 12)), l = len(a, b), t = .9 / l; for (let j = 0; j <= m; j++) { const f = Math.min(1 - t, Math.max(t, j / m)), x = a[0] + (b[0] - a[0]) * f + (c[0] - a[0]) * .18, z = a[1] + (b[1] - a[1]) * f + (c[1] - a[1]) * .18 + (c[1] === a[1] ? 0 : 0); if (i) k.tube('metal', [x, 0, z + .6], [x, 4.1, z + .6], .22, .22, 6); } }
    }
    for (let i = 0; i < LOW.length; i++) { const a = LOW[i], b = LOW[(i + 1) % LOW.length]; if (i >= 3 && i < 8) continue; const L = len(a, b), glazed = i > 11 && i < 15 && L > 20; if (i === 11) continue; // the tall hall stands on this side
      k.wall('white', a, b, 0, 5.7, glazed ? bays(near ? 18 : 7, .4, L - .4, { w: near ? L / 18 - .35 : L / 7 - .8, y0: .3, y1: 4.2, depth: .15, glass: 'glass', mull: 1, bar: .06 }) : [], i === 2 || i === 8 ? { } : {}); }
    k.quad('white', [-76, 0, -7], [-71.5, 0, -7], [-71.5, 4.1, -7], [-76, 4.1, -7], [0, 0, 1]);
    k.quad('metal', [111, 0, -39], [111, 0, -34.9], [111, 4.1, -34.9], [111, 4.1, -39], [1, 0, 0]);
    k.flat('gravel', LOW, 5.7);
    for (const x of [1, 79]) { const N = near ? 8 : 4, z = (u) => -36.3 - (u - 0) * (3 / 121) - .3; for (let i = 0; i < N; i++) { const u0 = x - 6.5 + (13 * i) / N, u1 = x - 6.5 + (13 * (i + 1)) / N, h = (u) => 5.7 + 1.5 * Math.cos((u - x) / 13 * Math.PI) ** .8, p = (u, dz) => [u, h(u), z(u) + dz];
      k.quad('metal', p(u0, -2.4), p(u1, -2.4), p(u1, 5), p(u0, 5), [0, 1, 0]); k.poly('white', [[u0, 5.7, z(u0) - 2.4], [u1, 5.7, z(u1) - 2.4], p(u1, -2.4), p(u0, -2.4)], [0, 0, -1]); k.poly('white', [[u0, 5.7, z(u0) + 5], [u1, 5.7, z(u1) + 5], p(u1, 5), p(u0, 5)], [0, 0, 1]); }
      k.flat('white', [[x - 6.5, z(x - 6.5) - 2.4], [x + 6.5, z(x + 6.5) - 2.4], [x + 6.5, z(x + 6.5) + .2], [x - 6.5, z(x - 6.5) + .2]], 5.7, false); }

    // Hall: slanted white clerestory and brown band to the road, glass and white trusses to the apron.
    const X0 = -33, X1 = 104, N = near ? 46 : 12;
    k.quad('white', [X0, 5.7, -22], [X1, 5.7, -22], [X1, 8, -20.6], [X0, 8, -20.6], [0, .5, -1]);
    if (near) for (let i = 0; i <= N; i++) { const x = X0 + .2 + ((X1 - X0 - .4) * i) / N; k.quad('metal', [x - .14, 5.8, -22.05], [x + .14, 5.8, -22.05], [x + .14, 7.95, -20.75], [x - .14, 7.95, -20.75], [0, .5, -1]); }
    k.flat('roof', [[X0, -21.3], [X1, -21.3], [X1, -20.6], [X0, -20.6]], 8, false); k.quad('roof', [X0, 8, -21.3], [X1, 8, -21.3], [X1, 10.6, -19.4], [X0, 10.6, -19.4], [0, .5, -1]);
    k.poly('roof', [[X0, 5.7, -22], [X0, 10.6, -19.4], [X0, 10.6, 19], [X0, 5.7, 19]], [-1, 0, 0]); k.wall('white', [X1, -22], [X1, 19], 5.7, 10.6, bays(near ? 9 : 4, 3, 40, { w: near ? 3.7 : 7.5, y0: 6.3, y1: 9.7, depth: .15, glass: 'glass', mull: 1, bar: .06 }));
    k.flat('gravel', [[X0, -19.4], [X1, -19.4], [X1, 19], [X0, 19]], 10.6);
    const S = near ? 34 : 14; k.wall('metal', [X1, 19], [X0, 19], 0, 10.6, [...bays(S, .3, 136.7, { w: 136.4 / S - .28, y0: 5.6, y1: 9.6, depth: .15, glass: 'glass' }), ...bays(S, .3, 136.7, { w: 136.4 / S - .28, y0: .2, y1: 4.4, depth: .15, glass: 'pane' })]);
    for (const y of [4.55, 9.7]) k.block('white', [35.5, y + .35, 19.7], [137, .7, 1.4], { skip: 'n' });
    if (near) for (let i = 0; i < 17; i++) { const x = X0 + 4 + i * 8.06; if ((x > -37 && x < -21) || (x > 42 && x < 58)) continue; k.bar('white', [x - 2.6, 9.7, 20.1], [x, 5.3, 20.1], .3, .3); k.bar('white', [x + 2.6, 9.7, 20.1], [x, 5.3, 20.1], .3, .3); }
    for (const [a, b] of [[-26, 35], [68, 99]]) { k.quad('glass', [a, 10.6, 9], [b, 10.6, 9], [b, 11.8, 10.4], [a, 11.8, 10.4], [0, 1, -1]); k.quad('glass', [a, 10.6, 11.8], [b, 10.6, 11.8], [b, 11.8, 10.4], [a, 11.8, 10.4], [0, 1, 1]); for (const [x, s] of [[a, -1], [b, 1]]) k.poly('white', [[x, 10.6, 9], [x, 11.8, 10.4], [x, 10.6, 11.8]], [s, 0, 0]); }

    // Great brown roof over the older hall, with a loggia behind slanting fins.
    const lo = [[-36, -20.2], [21, -20.2], [21, 3.5], [-36, 3.5]], up = [[-27, -13.2], [13, -13.2], [13, -1], [-27, -1]], mix = (t) => lo.map((p, i) => p.map((v, j) => v + (up[i][j] - v) * t)), y = (t) => 8 + 9.7 * t;
    const ring = (t) => mix(t).map(([x, z]) => [x, y(t), z]), side = (t0, t1, i, hint, mat = 'roof') => { const a = ring(t0), b = ring(t1), j = (i + 1) % 4; k.quad(mat, a[i], a[j], b[j], b[i], hint); };
    side(0, 1, 1, [1, 1, 0]); side(0, 1, 2, [0, 1, 1]); side(0, 1, 3, [-1, 1, 0]); side(0, .28, 0, [0, 1, -1]); side(.62, 1, 0, [0, 1, -1]);
    { const a = ring(.28), b = ring(.62), z = b[0][2] + .4, e = (p) => [p[0], p[1], p[2]]; k.quad('pane', [a[0][0], a[0][1], z], [a[1][0], a[1][1], z], [b[1][0], b[1][1], z], [b[0][0], b[0][1], z], [0, 0, -1]); k.quad('gravel', a[0], a[1], [a[1][0], a[1][1], z], [a[0][0], a[0][1], z], [0, 1, 0]); k.quad('roof', b[0], b[1], [b[1][0], b[1][1], z], [b[0][0], b[0][1], z], [0, -1, 0]);
      const m = near ? 15 : 7; for (let i = 0; i <= m; i++) { const f = i / m, p = (r) => [r[0][0] + (r[1][0] - r[0][0]) * f, r[0][1], r[0][2]], A = p(a), B = p(b), w = near ? .22 : .5; k.poly('fin', [[A[0] - w, A[1], A[2]], [B[0] - w, B[1], B[2]], [B[0] - w, A[1], B[2] + .4]], [-1, 0, 0]); k.poly('fin', [[A[0] + w, A[1], A[2]], [B[0] + w, B[1], B[2]], [B[0] + w, A[1], B[2] + .4]], [1, 0, 0]); k.quad('fin', [A[0] - w, A[1], A[2]], [A[0] + w, A[1], A[2]], [B[0] + w, B[1], B[2]], [B[0] - w, B[1], B[2]], [0, 1, -1]); } e(a[0]); }
    if (near) { const a = ring(.72), b = ring(.88), m = 26; for (let i = 0; i < m; i++) { const f = (i + .5) / m, x = (r) => r[0][0] + 4 + (r[1][0] - r[0][0] - 8) * f, o = .12; k.quad('glass', [x(a) - .5, a[0][1] + o, a[0][2] - o], [x(a) + .5, a[0][1] + o, a[0][2] - o], [x(b) + .5, b[0][1] + o, b[0][2] - o], [x(b) - .5, b[0][1] + o, b[0][2] - o], [0, 1, -1]); } }
    { const a = ring(.7), b = ring(.86), c = ring(.3), d = ring(.48), m = near ? 24 : 1, o = near ? .12 : .5, row = (r, q, mat, n, w) => { for (let i = 0; i < n; i++) { const f = (i + .5) / n, x = (e) => e[3][0] + 4 + (e[2][0] - e[3][0] - 8) * f; k.quad(mat, [x(r) - w, r[3][1] + o, r[3][2] + o], [x(r) + w, r[3][1] + o, r[3][2] + o], [x(q) + w, q[3][1] + o, q[3][2] + o], [x(q) - w, q[3][1] + o, q[3][2] + o], [0, 1, 1]); } }; if (near) row(a, b, 'glass', m, .55); row(c, d, 'pane', near ? 12 : 1, near ? 1.5 : 19); }
    k.flat('gravel', up, 17.7); for (const [x, z, w, d, h] of [[-23, -9, 4, 5, 1.8], [-4, -7, 7, 4, 1.4], [7, -6, 4, 6, 1.6]]) k.block('metal', [x, 17.7 + h / 2, z], [w, h, d], { skip: 'b' });
    // Pale hipped lantern over the newer hall.
    k.loft('metal', rect(23, 20, 63, -6.5), 10.6, rect(12, 9, 63, -6.5), 15.2); k.flat('metal', rect(12, 9, 63, -6.5), 15.2);

    // West wing: a long tiled roof with three folded dormers towards the apron.
    k.wall('white', [-36, 14.6], [-101, 14.6], 5.7, 7.4, bays(near ? 16 : 6, .4, 64.6, { w: near ? 3.6 : 9.8, y0: 5.8, y1: 7.1, depth: .15, glass: 'glass', mull: 1, bar: .06 })); k.wall('white', [-101, -3], [-36, -3], 5.7, 6.6); k.poly('white', [[-101, 5.7, 14.6], [-101, 7.4, 14.6], [-101, 13, 5], [-101, 6.6, -3], [-101, 5.7, -3]], [-1, 0, 0]);
    k.quad('roof', [-101.6, 6.3, -3.4], [-33, 6.3, -3.4], [-33, 13, 5], [-101.6, 13, 5], [0, 1, -1]); k.quad('roof', [-101.6, 7.1, 15.2], [-33, 7.1, 15.2], [-33, 13, 5], [-101.6, 13, 5], [0, 1, 1]); k.quad('white', [-101.6, 6.9, 15.2], [-33, 6.9, 15.2], [-33, 7.1, 15.2], [-101.6, 7.1, 15.2], [0, 0, 1]); k.flat('white', [[-101.6, 14.6], [-33, 14.6], [-33, 15.2], [-101.6, 15.2]], 6.9, false);
    for (const x of [-87, -68, -50]) { const p = [x, 11.7, 15.9], q = [x, 11.7, 7.2]; for (const s of [-1, 1]) k.poly('roof', [p, q, [x + s * 4.6, 7.15, 15.3]], [s, 1, 0]); k.poly('roof', [[x - 4.6, 7.15, 15.3], [x + 4.6, 7.15, 15.3], p], [0, 0, 1]); if (near) k.poly('pane', [[x - 2.4, 7.4, 15.5], [x + 2.4, 7.4, 15.5], [x, 9.9, 15.8]], [0, 0, 1]); }
    k.loft('roof', rect(9, 14, -49, -9.6), 5.7, rect(.6, 5, -49, -9.6), 9.4); k.flat('roof', rect(.6, 5, -49, -9.6), 9.4);

    // Two gate piers; the first carries the old control cabin with its flared white roof.
    for (const [x, w, z1] of [[-29, 8, 41], [50, 8.4, 38]]) { const L = z1 - 21.1, o = bays(near ? 6 : 3, .3, L - .3, { w: near ? L / 6 - .35 : L / 3 - .6, y0: 4.6, y1: 8, depth: .15, glass: 'glass' }), r = rect(w, L, x, (z1 + 21.1) / 2);
      k.walls('metal', r, 3.8, 8.9, (i) => (i === 1 || i === 3 ? o : i === 2 ? bays(2, .3, w - .3, { w: w / 2 - .5, y0: 4.6, y1: 8, depth: .15, glass: 'glass' }) : [])); k.flat('white', r, 8.9); k.flat('white', r, 3.8, false); for (const z of [26, z1 - 2]) for (const s of [-1, 1]) k.tube('metal', [x + s * w * .36, 0, z], [x + s * w * .36, 3.8, z], .35, .35, 6);
      k.walls('metal', circle(2.7, near ? 10 : 6, x - w / 2 - 2.8, z1 - 5), 0, 9.8, () => [{ u: near ? .83 : 1.35, w: near ? 1.3 : 2, y0: .5, y1: 9, depth: .12, glass: 'glass' }]); k.flat('white', circle(2.7, near ? 10 : 6, x - w / 2 - 2.8, z1 - 5).reverse(), 9.8); }
    // Old control cabin: a square shaft with cut corners, a gallery, slanting panes and a wide flat roof slab.
    const sq = (w, c = .24) => { const q = rect(w, w, -28, 34); return q.flatMap((p, i) => { const a = q[(i + 3) % 4], b = q[(i + 1) % 4], m = (o) => [p[0] + (o[0] - p[0]) * c, p[1] + (o[1] - p[1]) * c]; return [m(a), m(b)]; }); };
    k.walls('stone', sq(6.4), 8.9, 13.6, (i, L) => (near && L > 3 ? [{ u: L / 2, w: L - .6, y0: 9.6, y1: 11.2, depth: .15, glass: 'glass' }] : [])); k.walls('stone', sq(8.6), 13.6, 14.5); k.flat('stone', sq(8.6), 13.6, false); k.flat('metal', sq(8.6), 14.5); if (near) k.walls('metal', sq(8.3), 14.5, 15.3); k.walls('white', sq(6.8), 14.5, 15.7);
    k.loft('pane', sq(6.8), 15.7, sq(8.8), 18.2); if (near) sq(6.85).forEach(([x, z], i) => { const q = sq(8.85)[i]; k.bar('metal', [x, 15.7, z], [q[0], 18.2, q[1]], .22, .22); });
    k.loft('white', sq(8.8), 18.2, sq(13.4, .16), 18.9); k.walls('white', sq(13.4, .16), 18.9, 19.5); k.flat('white', sq(13.4, .16), 19.5);
  });
  return k.finish();
}
