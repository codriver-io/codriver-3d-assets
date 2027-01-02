// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays } from './aeroport-toulouse-blagnac-parts.js';
import { SPEC, PALETTES } from './config.js';

const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), TILT = -2.3 * Math.PI / 180;
/** Forecourt face of halls C, B and A, walked with the forecourt on the left hand. */
const F = [[16, -59.5], [28, -58], [40, -52], [50, -45.5], [60, -38.5], [70, -31], [80, -26], [90, -21.5], [103, -17.6], [115, -16.6], [127, -16.5], [138, -17], [149, -19], [160, -22], [170, -26.3], [178, -31], [186, -36.8], [199, -47.5], [206, -55.5], [212, -66], [218, -80], [222.5, -92], [225.5, -104], [227, -120], [226.5, -140], [225, -160]];
/** Section of hall D from the curved glass front to the airside wall, [z, y]. */
const HALL = [[-61, 5.6], [-60.4, 9.5], [-58.3, 13], [-55, 14.8], [-49.5, 15.9], [-43, 16.9], [39.3, 20.2]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { pink: 'red', steel: 'sky', conc: 'panel' } }), { near } = k;
  const wide = near ? 1 : 1.5, row = (len, pitch, w, y0, y1, o = {}) => { const n = Math.max(1, Math.round(len / pitch / wide)); return bays(n, .3, len - .3, { w: Math.min(w * wide, (len - .6) / n * .9), y0, y1, depth: .3, ...o }); };
  const push = (pts, by) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] + (b[1] - a[1]) / l * by, p[1] - (b[0] - a[0]) / l * by]; });
  /** Shelf along a run of points: top, soffit, edge and closed ends. */
  const shelf = (pts, by, y0, y1, top, under, edge) => { const o = push(pts, by); pts.slice(1).forEach((q, i) => { const p = pts[i], a = o[i], b = o[i + 1]; k.quad(top, [p[0], y1, p[1]], [q[0], y1, q[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [0, 1, 0]); k.quad(under, [p[0], y0, p[1]], [q[0], y0, q[1]], [b[0], y0, b[1]], [a[0], y0, a[1]], [0, -1, 0]); k.quad(edge, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [q[1] - p[1], 0, p[0] - q[0]]); }); for (const [i, j] of [[0, 1], [pts.length - 1, pts.length - 2]]) k.quad(edge, [pts[i][0], y0, pts[i][1]], [o[i][0], y0, o[i][1]], [o[i][0], y1, o[i][1]], [pts[i][0], y1, pts[i][1]], [pts[i][0] - pts[j][0], 0, pts[i][1] - pts[j][1]]); return o; };
  /** Two-level kerb: pavement of the departures level on columns, glass balustrade, canopy. */
  const kerb = (pts, canopy = 4) => {
    const o = shelf(pts, 3.4, 4.5, 5.2, 'conc', 'dark', 'conc'); if (canopy) shelf(pts, canopy, 9.35, 9.9, 'roof', 'dark', 'white');
    if (near) { const e = push(pts, 3.3), g = push(pts, 3.2); o.slice(1).forEach((_, i) => { for (const [L, s] of [[e, 1], [g, -1]]) k.quad('sky', [L[i][0], 5.2, L[i][1]], [L[i + 1][0], 5.2, L[i + 1][1]], [L[i + 1][0], 6.3, L[i + 1][1]], [L[i][0], 6.3, L[i][1]], [s * (pts[i + 1][1] - pts[i][1]), 0, s * (pts[i][0] - pts[i + 1][0])]); }); }
    for (const [x, z] of push(pts, 2.4)) k.block('dark', [x, 2.25, z], [.8, 4.5, .8], { skip: 'bt' });
  };
  /** Gangway: a glazed box on columns between two points. */
  const tube = (a, b, w, y0 = 4.4, y1 = 8.2) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.within({ x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => { const R = box(-L / 2, L / 2, -w / 2, w / 2); k.walls('panel', R, y0, y1, (i, len) => (len > 3.2 ? row(len, 3.4, 2.9, y0 + .9, y1 - .7) : [])); k.flat('white', R, y1); k.flat('dark', R, y0, false); for (const x of L > 16 ? [-L / 6, L / 3.2] : [L / 3.5]) k.block('dark', [x, y0 / 2, 0], [.7, y0, .7], { skip: 'bt' }); }); };

  // X runs along the terminal from hall D to hall A, -Z faces the forecourt, +Z the apron.
  k.within({ r: 55.6 * Math.PI / 180 }, () => {
    // ---- Halls B and C, hall A: the curved panelled front in bays.
    const S = 19, tops = F.map((_, i) => (i < 12 ? 14.9 : i < 17 ? S : i === 17 ? 13 : 10.4));
    F.slice(1).forEach((q, i) => {
      const p = F[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]), t0 = i === 12 ? S : tops[i], t1 = i === 11 ? 14.9 : tops[i + 1], hi = Math.min(t0, t1) > 14, list = [...row(L, 3.4, 2.7, 0, 3.9, { depth: 1 }), ...row(L, 3.4, 2.9, 5.2, 8.7, { depth: .5 })];
      if (hi) list.push(...row(L, 2.7, 2.45, 11.2, 12.8)); if (hi && t0 > 18 && i > 13) list.push(...row(L, 2.7, 2.45, 15.2, 16.4));
      k.wall('panel', p, q, 0, Math.min(t0, t1), list, t0 !== t1 ? { top: [[L, t1], [0, t0]] } : {});
    });
    kerb(F.slice(0, 22)); if (near) for (const y of [10.7, 14.4]) shelf(F.slice(0, 17), .5, y, y + .16, 'steel', 'steel', 'steel');
    // Hall C: front offices, the sunk gutter, the wide white roof.
    const c1 = [[-12, -25], [-12, -43], [-3, -44], [-3, -54], [10, -57]], cut = [[103, 0], [50, -28]], front = F.slice(0, 9);
    k.flat('roof', [...c1, ...front, ...cut], 14.9); [...c1, F[0]].slice(1).forEach((q, i, a) => { const p = i ? a[i - 1] : c1[0], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('panel', p, q, 0, 14.9, L > 5 ? [...row(L, 3.4, 2.6, 0, 3.9), ...row(L, 3.4, 2.8, 5.2, 8.7), ...row(L, 2.7, 2.1, 11.2, 12.8)] : []); });
    const main = [[-12, -21], [50, -23.5], [102, 3], [98, 35.6], [-29, 40.7], [-29, 8], [-12, 7.5]]; k.flat('white', main, 15.6); k.flat('dark', [c1[0], cut[1], cut[0], main[2], main[1], main[0]], 10.3);
    for (const [p, q] of [[cut[0], cut[1]], [cut[1], c1[0]]]) k.wall('panel', p, q, 10.3, 14.9, near ? row(Math.hypot(q[0] - p[0], q[1] - p[1]), 5, 3.4, 11.3, 13.6) : []);
    main.forEach((p, i) => { const q = main[(i + 1) % main.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (i === 6) return k.wall('panel', p, q, 0, 15.6); k.wall('white', p, q, i < 2 ? 10.3 : 0, 15.6, i === 3 ? [...row(L, 6, 5, .4, 4), ...row(L, 4.2, 3.6, 5.6, 9.2), ...row(L, 4.2, 3.6, 10.6, 13.4)] : []); });
    k.quad('panel', [-12, 0, -21], [-12, 0, -25], [-12, 10.3, -25], [-12, 10.3, -21], [-1, 0, 0]);
    k.prism('panel', box(-21.5, -10.5, -6, 7.4), 9, 20, { cap: 'roof' }); k.prism('panel', box(52, 61, -9, 4), 15.6, 19.8, { cap: 'roof' }); k.block('dark', [22, 15.95, 3.3], [46, .7, 2.2]);
    k.prism('panel', Array.from({ length: near ? 16 : 8 }, (_, i, t = i / (near ? 8 : 4) * Math.PI) => [13 + 15 * Math.cos(t), -49 + 4.6 * Math.sin(t)]), 14.9, 19.7, { cap: 'roof' });
    k.prism('panel', box(-23, -12, -40, 8), 0, 9, { cap: 'sky' });
    // Hall B: flat office roof, the tall screen wall, the lift block, the red roofs over the lounge.
    k.flat('roof', [...F.slice(8, 13), [149, -4], [139, 5], [104, 1]], 15.6); k.wall('panel', F[8], [103.4, -8], 14.9, 15.6); k.prism('panel', box(138, 149, -15.3, -6), 15.6, 22.9, { cap: 'roof' });
    F.slice(8, 12).forEach((p, i) => k.wall('panel', p, F[9 + i], 14.9, 15.6)); k.wall('panel', [149, -14], [149, -19], 15.6, S);
    k.flat('roof', [...F.slice(12, 17), [191, -24], [181, -8], [149, -14]], S); if (near) for (const [x, z] of [[174, -12], [178, -21], [162, -15]]) k.block('steel', [x, S + 1, z], [4.5, 2, 3.4]);
    const p3 = (x, z, y) => [x, y, z], a = p3(149, -14, S), b = p3(181, -8, S), c = p3(165, 11.5, 12.4), d = p3(158, 10, 14.1), e = p3(210.5, 21, 10.9), f = p3(191, -24, S), g = p3(230, -16, 11.6), h = p3(186, -36.8, S), j = p3(199, -47.5, 13), U = [0, 1, 0];
    for (const t of [[a, b, c], [a, c, d], [b, e, c], [f, g, e], [f, e, b], [h, j, g], [h, g, f]]) k.poly('red', t, U);
    k.poly('panel', [[149, 13, -14], a, d, [158, 13, 10]], [-1, 0, .4]);
    const Y = 9.3, under = (p, q, hint, m) => { for (let i = 0; i < m; i++) { const at = (t, y) => [p[0] + (q[0] - p[0]) * t, y ?? p[1] + (q[1] - p[1]) * t - .02, p[2] + (q[2] - p[2]) * t], u = i / m, v = (i + 1) / m, w = (v - u) * .06; k.quad('glass', at(u + w, Y), at(v - w, Y), at(v - w), at(u + w), hint); k.quad('panel', at(u - (i ? w : 0), Y), at(u + w, Y), at(u + w), at(u - (i ? w : 0)), hint); } k.quad('panel', [p[0] + (q[0] - p[0]) * (1 - .06 / m), Y, p[2] + (q[2] - p[2]) * (1 - .06 / m)], [q[0], Y, q[2]], q, [p[0] + (q[0] - p[0]) * (1 - .06 / m), p[1] + (q[1] - p[1]) * (1 - .06 / m), p[2] + (q[2] - p[2]) * (1 - .06 / m)], hint); };
    under(c, e, [-.2, 0, 1], 10); under(e, g, [1, 0, .5], 9); under(g, j, [1, 0, -1], 9); under(d, c, [0, 0, 1], 2);
    // The lower red roof in two steps over the glazed lounge.
    const ra = [[104, 1], [139, 5], [149, -4], [156, 3], [145, 15], [103, 10.5]], rb = [[103, 10.5], [145, 15], [156, 3], [159, 12], [146, 25], [102.4, 20.5]]; k.flat('red', ra, 15.8); k.flat('pink', rb, 14.1); k.wall('white', ra[4], ra[5], 14.1, 15.8); k.wall('white', ra[3], ra[4], 14.1, 15.8);
    k.wall('panel', rb[3], rb[4], Y, 14.1, row(18, 3, 2.5, 9.9, 13)); k.wall('panel', rb[4], rb[5], Y, 14.1, row(43.8, 3, 2.5, 9.9, 13)); k.wall('panel', rb[5], rb[0], Y, 14.1); k.wall('panel', [103, 10.5], [104, 1], Y, 15.8);
    if (near) k.within({ x: 124.2, z: 22.75, r: Math.atan2(4.5, 43.6) }, () => k.block('white', [0, 14, .3], [43.8, .45, .6], { skip: 'n' }));
    // Lower terrace and airside walls of hall B, hall A.
    const T = [[206, -55.5], [226, -51], [233, -14], [231, 8], [220, 30], [214, 33.5], [177, 28], [171, 21], [159, 19], [148, 27.5], [127, 28.5], [121, 34.5], [100, 35], [104, 1], ...F.slice(9, 18)]; k.flat('roof', T, Y);
    T.slice(1, 13).forEach((p, i) => { const q = T[i + 2]; if (i > 10) return; const L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('panel', p, q, 0, Y, [...row(L, 5.2, 4, .3, 3.8), ...row(L, 3.4, 2.9, 5.2, 8.2)]); });
    const H = [...F.slice(18), [305, -163.5], [306, -149.5], [254, -146], [256, -122], [277, -121.5], [277.5, -98.5], [245, -96.5], [240, -83], [233, -66], [226, -51]]; k.flat('white', H, 10.4);
    H.slice(7).forEach((p, i, l) => { const q = l[i + 1]; if (!q) return; const L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('panel', p, q, 0, 10.4, L > 6 ? [...row(L, 5.2, 4, .3, 3.8), ...row(L, 3.4, 2.8, 5.4, 8.6)] : []); }); k.wall('panel', [226, -51], [206, -55.5], Y, 10.4);
    const lot = [[277, -121.5], [308, -123], [307, -99], [277.5, -98.5]]; k.walls('conc', lot, 0, 5.5, (i, len) => (i < 2 ? row(len, 4.5, 3, .3, 3.6) : [])); k.flat('roof', lot, 5.5);
    // Fixed gangways of halls B and C.
    for (const [p, q, w] of [[[137, 28], [137, 43.5], 5], [[137, 42], [137, 53], 12], [[174, 28], [172, 41], 5], [[219, 31], [227, 45], 5], [[231, 9], [243, 15], 5], [[232, -14], [242, -20], 6], [[-3.5, 39], [-3.5, 59], 9], [[66.5, 36.5], [66.5, 56], 9]]) tube(p, q, w, 4.4, 8.8);

    // ---- Hall D, its spine and satellite, and the pier of hall A share a slightly different axis.
    k.within({ r: TILT }, () => {
      const X0 = -131.6, X1 = -22, XM = -29.5, step = near ? 5.48 : 10.96, on = (z) => { const i = Math.max(1, HALL.findIndex((p) => p[0] >= z)), [m, n] = [HALL[i - 1], HALL[i]]; return m[1] + (n[1] - m[1]) * (z - m[0]) / (n[0] - m[0]); };
      const slab = (mat, x0, x1, z0, z1, up = 0) => { const zs = [z0, ...HALL.map((p) => p[0]).filter((z) => z > z0 && z < z1), z1]; zs.slice(1).forEach((z, i) => { const m = zs[i], dy = on(z) - on(m); k.quad(mat, [x0, on(m) + up, m - up], [x1, on(m) + up, m - up], [x1, on(z) + up, z - up], [x0, on(z) + up, z - up], [0, z - m, -dy]); }); };
      slab('sky', X0, X1, -61, -49.5); slab('white', X0, X1, -49.5, 6); slab('white', X0, XM, 6, 39.3);
      k.wall('panel', [X0, -61], [X1, -61], 0, 5.6, row(X1 - X0, step, step - .9, 0, 4.4, { depth: .6 })); kerb([[X0, -61.05], [-95, -61.05], [-60, -61.05], [X1, -61.05]], 0);
      for (let x = X0 + .25; x < X1; x += step) slab('white', x - (near ? .14 : .3), x + (near ? .14 : .3), -61, -49.5, near ? .28 : .6);
      const prof = (z0) => [...HALL.map(([z, y]) => [z, y]).filter(([z]) => z >= z0)];
      for (const [x, s, z1] of [[X0, -1, 39.3], [X1, 1, 6]]) { const P = [...prof(-61).filter(([z]) => z < z1), [z1, on(z1)]], n = P.length; k.poly('panel', [[x, 0, z1], [x, 0, -61], ...P.map(([z, y]) => [x, y, z])], [s, 0, 0], Array.from({ length: n }, (_, i) => [0, i + 1, i + 2])); }
      k.wall('panel', [XM, 6], [XM, 39.3], 15, 20.2, [], { top: [[33.3, 20.2], [0, on(6)]] }); k.quad('panel', [XM, 0, 6], [X1, 0, 6], [X1, on(6), 6], [XM, on(6), 6], [0, 0, 1]);
      k.wall('bronze', [XM, 39.3], [X0, 39.3], 0, 20.2, [...row(102, 6, 4.8, .5, 4.6), ...row(102, 4.4, 3.7, 6.2, 10.8), ...row(102, 4.4, 3.7, 12, 16.6)]); k.block('white', [(X0 + XM) / 2, 19.9, 39.9], [XM - X0, .7, 1.2], { skip: '' });
      if (near) { for (const x of [-124, -101, -78, -54]) for (let i = 0; i < 6; i++) { const z = -18 + i * 9; k.block('steel', [x, on(z) + .35, z], [1.4, .9, 7]); } k.wall('panel', [X0 - .28, 20], [X0 - .28, -44], 13.6, 15.2, row(64, 4, 3.2, 13.8, 15)); }
      const G = box(-180, X0, -35.5, 29.7); k.walls('panel', G, 0, 13, (i, len) => (i === 1 || i === 2 ? [] : [...row(len, 6, 4, .4, 4), ...row(len, 4, 3, 6.4, 8.4), ...row(len, 4, 3, 9.8, 11.6)])); k.flat('roof', G, 13); if (near) for (const x of [-167, -157, -146]) for (const z of [-20, 0, 18]) k.block('white', [x, 13.35, z], [3, .7, 2.4]);
      // Spine along the apron.
      const B = box(-300, X0, 29.7, 38.3); k.walls('panel', B, 0, 19.1, (i, len) => (i === 1 ? [] : [...row(len, 6, 4.4, .4, 4), ...row(len, 4.4, 3.7, 6, 9.6), ...row(len, 4.4, 3.7, 14.6, 17.8)])); k.flat('roof', B, 19.1); k.block('sky', [-215.8, 18.9, 38.7], [168.4, .8, .8], { skip: 'n' });
      for (const x of [-270, -221]) k.prism('panel', box(x - 7, x + 7, 26.9, 29.7), 0, 19.6, { cap: 'roof' }); k.prism('panel', box(-276, -214, 38.3, 45), 0, 10.2, { cap: 'roof' }); if (near) for (const x of [-259, -250, -241, -232]) k.block('sky', [x, 19.6, 33.6], [7, 1, 5]);
      // Crescent satellite.
      const CX = -243.3, CZ = 34.3, n = near ? 32 : 16, at = (r, t) => [CX + r * Math.cos(t), CZ + r * Math.sin(t)], t0 = .06, t1 = Math.PI - .06, ang = (i) => t0 + (t1 - t0) * i / n;
      for (let i = 0; i < n; i++) {
        const [u, v] = [ang(i), ang(i + 1)], [p, q] = [at(68, u), at(68, v)], [p2, q2] = [at(44, u), at(44, v)], [p3, q3] = [at(69.2, u), at(69.2, v)], L = Math.hypot(q[0] - p[0], q[1] - p[1]), l = Math.hypot(q2[0] - p2[0], q2[1] - p2[1]);
        k.wall('bronze', p, q, 0, 13.6, [...row(L, 6, 4.6, .4, 3.8), ...row(L, 3.2, 2.7, 5.2, 8.6), ...row(L, 3.2, 2.7, 9.4, 12.6)]); k.wall('panel', q2, p2, 0, 13.4, [...row(l, 5, 3.6, .4, 3.8), ...row(l, 3.2, 2.6, 5.2, 8.6), ...row(l, 3.2, 2.6, 9.4, 12.2)]);
        k.quad('white', [p2[0], 13.4, p2[1]], [q2[0], 13.4, q2[1]], [q3[0], 14.2, q3[1]], [p3[0], 14.2, p3[1]], [0, 1, 0]); k.quad('white', [p3[0], 13.5, p3[1]], [q3[0], 13.5, q3[1]], [q3[0], 14.2, q3[1]], [p3[0], 14.2, p3[1]], [Math.cos((u + v) / 2), 0, Math.sin((u + v) / 2)]); k.quad('dark', [p[0], 13.5, p[1]], [q[0], 13.5, q[1]], [q3[0], 13.5, q3[1]], [p3[0], 13.5, p3[1]], [0, -1, 0]);
      }
      for (const [t, s] of [[t0, -1], [t1, 1]]) { const [p, q, r] = [at(44, t), at(69.2, t), at(69.2, t)]; k.quad('panel', [p[0], 0, p[1]], [q[0], 0, q[1]], [r[0], 14.2, r[1]], [p[0], 13.4, p[1]], [-s * Math.sin(t) * (t < 1 ? -1 : 1), 0, -1]); }
      // Four gangway hubs, three spokes each.
      const turn = ([x, z]) => [x - .0401 * z, z + .0401 * x];
      for (const [hub, wide, s1, s2] of [[[-150, 84], [-181, 70], [-175, 52], [-189, 87]], [[-185, 126], [-204, 100], [-221, 110], [-189, 90]], [[-240, 143], [-240, 110], [-259, 110], [-222, 110]], [[-295, 130], [-278, 101], [-258, 110], [-292, 92]]].map((l) => l.map(turn))) { tube(wide, hub, 4.6, 4.6, 8.8); tube(s1, hub, 2.7, 4.4, 7.6); tube(s2, hub, 2.7, 4.4, 7.6); const r = Math.atan2(hub[1] - wide[1], hub[0] - wide[0]); k.within({ x: hub[0], z: hub[1], r }, () => { k.prism('panel', box(-4, 8, -4.5, 4.5), 3.8, 9.4, { cap: 'white', bottom: true }); k.block('panel', [3, 1.9, 0], [3.4, 3.8, 3.4], { skip: 'bt' }); }); }

      // ---- Pier beyond hall A: one saw-tooth bay every 12 m, lower towards the land side.
      const N = 15, P0 = 281, P1 = 464, w = (P1 - P0) / N, zS = -70.7, zN = -96;
      for (let i = 0; i < N; i++) {
        const x0 = P0 + i * w, x1 = x0 + w, z0 = i < 2 ? -87.4 : zN, dip = 2.6 * (zS - z0) / (zS - zN), A = 7.6, C = 10, mid = [zS, z0];
        k.quad('steel', [x0, A, zS], [x1, C, zS], [x1, C - dip, z0], [x0, A - dip, z0], [-.2, 1, -.1]);
        k.wall('panel', [x1, mid[0]], [x0, mid[0]], 0, A, [...row(w, 6, 4.8, .3, 5.8)], { top: [[w, A], [0, C]] }); k.wall('panel', [x0, z0], [x1, z0], 0, A - dip, row(w, 6, 3.6, .3, 3.6), { top: [[w, C - dip], [0, A - dip]] });
        const y0 = i === N - 1 ? 0 : A, d0 = i === N - 1 ? 0 : A - dip; k.quad('sky', [x1, y0, zS], [x1, d0, z0], [x1, C - dip, z0], [x1, C, zS], [1, 0, 0]);
      }
      k.quad('panel', [P0, 0, zS], [P0, 0, -87.4], [P0, 5.9, -87.4], [P0, 7.6, zS], [-1, 0, 0]); k.quad('panel', [P0 + 2 * w, 0, -87.4], [P0 + 2 * w, 0, zN], [P0 + 2 * w, 5, zN], [P0 + 2 * w, 8.2, -87.4], [-1, 0, 0]);
      const Q = box(475, 512, -90, -73); k.prism('panel', box(P1, 475, -78, -73), 0, 4.6, { cap: 'white' }); k.walls('panel', Q, 0, 7.2, (i, len) => row(len, 6, 4.4, .3, 4)); k.flat('white', Q, 7.2);
    });
  });
  return k.finish();
}
