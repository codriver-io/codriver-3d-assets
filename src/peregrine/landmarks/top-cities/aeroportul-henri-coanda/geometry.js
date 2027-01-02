// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, offset } from './aeroportul-henri-coanda-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out along the terminals: X points to the apron (east), Z runs south along the kerb.
export const FRAME = { x: 0, z: 0, r: -5.5 * Math.PI / 180 };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
const PIER = [[215.4, 41], [226, 38.7], [240, 37.4], [254, 37], [268, 37.9], [288, 39.4], [300, 38.9], [307, 36.4], [314, 31.8], [322, 28.8], [334, 27.3], [347, 26.8], [360, 27.8], [369, 29.4], [376, 34], [380.4, 40.5], [382.8, 50], [383, 61], [381.6, 70], [377, 78.2], [372, 83], [365, 86], [352, 87.7], [338, 88], [325, 86.8], [317, 84.6], [309, 79], [300, 75], [285, 74.6], [268, 77], [252, 78.7], [237, 78.4], [225, 76.5], [215.4, 74]];
/** Wave of the pier's roof along its length. */
const wave = (x) => { const K = [[211, 14.6], [243, 17.2], [292, 12.8], [342, 16.6], [386, 14.2]]; let i = 0; while (i < K.length - 2 && x > K[i + 1][0]) i++; const [a, b] = [K[i], K[i + 1]], t = Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * t)) / 2; };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { ground: 'roof' }, far: { ground: 'roof', frame: 'white', pale: 'white', metal: 'white', brace: 'blue', dark: 'glass' } }), { near } = k, G = -.6;
  const strip = (L, y0, y1, w, gap, glass = 'glass') => { const n = near ? Math.max(1, Math.floor(L / (w + gap))) : Math.max(1, Math.round(L / 13)), b = L / n; return Array.from({ length: n }, (_, i) => ({ u: (i + .5) * b, w: near ? b - gap : b - 1.4, y0, y1, glass, depth: .2 })); };
  k.within(FRAME, () => {
    // Arrivals: ten white shells side by side over a dark glass hall, open like scallops at both ends.
    const N = 10, z0 = 157, w = 8.93, X0 = 9.2, X1 = 74.8, E0 = 4.6, E1 = 79.4, nv = near ? 10 : 6, nu = near ? 6 : 2;
    const base = (x) => 14.2 + 1.7 * ((2 * x - E0 - E1) / (E1 - E0)) ** 2, arc = (v, s = 1) => Math.sqrt(Math.max(0, 1 - ((2 * v - 1) / s) ** 2));
    const shell = (i) => (u, v) => { const x = E0 + u * (E1 - E0); return [x, base(x) + 3.5 * arc(v), z0 + (i + 1 - v) * w]; };
    for (let i = 0; i < N; i++) {
      k.surface('white', shell(i), nu, nv, near ? { both: 'pale', t: .35 } : {});
      for (const [x, s, g] of [[E0, -1, X0], [E1, 1, X1]]) {
        for (let j = 0; j < nv; j++) { const p = (v, r) => [x, base(x) - (r < 1 ? .1 : 0) + 3.5 * arc(v) * r, z0 + (i + .5 + (v - .5) * r) * w]; k.quad('white', p(j / nv, 1), p((j + 1) / nv, 1), p((j + 1) / nv, .8), p(j / nv, .8), [s, 0, 0]); }
        const top = Array.from({ length: nv + 1 }, (_, j) => [g, base(g) - .1 + 3.4 * arc(j / nv), z0 + (i + j / nv) * w]); k.poly('glass', [[g, 13.6, z0 + i * w], ...top, [g, 13.6, z0 + (i + 1) * w]], [s, 0, 0]);
      }
    }
    const Z1 = z0 + N * w, H = box(X0, X1, z0 + .1, Z1 - .1);
    const cap = (a, b) => k.wall('white', a, b, G, 14.2, near ? strip(X1 - X0, 6.5, 12, 3.4, .8) : strip(X1 - X0, 6.5, 12, 0, 0), { top: Array.from({ length: 9 }, (_, i) => { const u = (X1 - X0) * (1 - i / 8), x = a[0] < b[0] ? X0 + u : X1 - u; return [u, base(x)]; }) });
    cap([X0, z0 + .1], [X1, z0 + .1]); cap([X1, Z1 - .1], [X0, Z1 - .1]);
    k.wall('white', [X1, z0 + .1], [X1, Z1 - .1], G, 13.7, [{ u: 44.55, w: 86, y0: 5.4, y1: 13.5, glass: 'glass', depth: .4 }, ...strip(89, .2, 4, 3.6, .9, 'dark')]);
    k.wall('white', [X0, Z1 - .1], [X0, z0 + .1], G, 13.7, [{ u: 44.55, w: 86, y0: 5.4, y1: 13.5, glass: 'glass', depth: .4 }, ...strip(89, .2, 4, 3.6, .9, 'dark')]);
    if (near) for (const x of [X0 + .3, X1 - .3]) { for (let i = 1; i < 40; i++) k.block('frame', [x, 9.45, z0 + i * 89.3 / 40], [.14, 8.1, .1], { skip: 'bt' }); for (const y of [7.4, 9.4, 11.4]) k.block('frame', [x, y, (z0 + Z1) / 2], [.16, .1, 86]); }
    if (!near) for (const x of [X0 + .1, X1 - .1]) for (let i = 1; i < 9; i++) k.block('white', [x, 9.45, z0 + i * 89.3 / 9], [.5, 8.1, .5], { skip: 'bt' });
    for (const [x, d] of [[X1 + 3, 6], [X0 - 2.4, 4.8]]) { k.block('white', [x, 5, (z0 + Z1) / 2], [d, .5, 88], { skip: '' }); for (let i = 0; i < (near ? 14 : 6); i++) k.block('white', [x + Math.sign(x - 42) * d * .4, 2.1, z0 + 2 + i * 85 / (near ? 13 : 5)], [.5, 5.4, .5], { skip: 'bt' }); }
    for (const z of [z0 - 1.4, Z1 + 1.4]) for (const x of [X0 + 1.6, X1 - 1.6]) k.block('white', [x, 7.4, z], [5, 16, 2.8]);
    // Control tower: a slender shaft, a stack of cantilevered office trays and a wide cab.
    const T = [40.6, 105.6], oc = (r) => circle(r, 8, T[0], T[1], Math.PI / 8), tray = (r0, y0, r1, y1, m = 'concrete') => k.loft(m, oc(r0), y0, oc(r1), y1);
    k.prism('concrete', box(38.4, 42.8, 104.2, 108.6), 7, 22);
    for (let i = 0; i < 4; i++) { const y = 7.6 + i * 3.3, s = 3.9 + (3 - i) * .35, b = box(T[0] - s, T[0] + s, 95.2 - (3 - i) * .4, 104.6); k.prism('glass', offset(b, -.4), y + 1.6, y + 3.3, { top: false }); k.loft('concrete', offset(b, -.5), y, b, y + .5); k.walls('concrete', b, y + .5, y + 1.6); k.flat('concrete', b, y + 1.6); k.flat('concrete', offset(b, -.5), y, false); }
    k.prism('concrete', box(T[0] - 3.7, T[0] + 3.7, 95.3, 104.4), 20.4, 21); 
    k.flat('concrete', oc(4.4), 21, false); tray(4.4, 21, 5.6, 21.7); tray(5.6, 21.7, 5.6, 23); k.flat('concrete', oc(5.6), 23); tray(5, 23, 5, 24.2, 'glass'); k.flat('concrete', oc(5), 24.2, false); tray(5, 24.2, 6.4, 24.9); tray(6.4, 24.9, 6.4, 25.6); k.flat('concrete', oc(6.4), 25.6); tray(4.7, 25.6, 5.4, 28.3, 'glass'); k.flat('concrete', oc(5.8), 28.3, false); tray(5.8, 28.3, 5.8, 29.1); k.flat('concrete', oc(5.8), 29.1);
    if (!near) k.tube('metal', [[T[0], 29, T[1]], [T[0], 33, T[1]]], .25, 3); if (near) { for (let i = 0; i < 8; i++) { const a = oc(4.72)[i], b = oc(5.42)[i]; k.bar('concrete', [a[0], 25.6, a[1]], [b[0], 28.3, b[1]], .22); } k.tube('metal', [[T[0], 29.1, T[1]], [T[0], 33, T[1]]], .1, 4); k.lathe('metal', T[0] + 2, T[1] + 1, [[.7, 29.1], [.7, 30], [0, 30.6]], 8); }
    // Low white link between the two terminals.
    const link = box(27.6, 65.9, 32.4, 157); k.walls('white', link, G, 7.4, (i, L) => (L > 60 ? [...strip(L, 4.2, 6.2, 5, 1), ...strip(L, .2, 3.2, 4, 1.2, 'dark')] : [])); k.flat('roof', link, 7.2);
    const tube = (x) => k.surface('white', (u, v) => { const a = Math.PI * (1 - v); return [x + 3 * Math.cos(a), 7.3 + 2.6 * Math.sin(a), 33 + u * 123]; }, near ? 2 : 1, 8); tube(57.4); if (near) k.block('glass', [45, 8, 70], [9, 1.4, 60]);
    // Departures: a white baggage hall to the north, the blue box with crossed braces, a long blue office front.
    const NH = [[4.8, -162.7], [80, -162.9], [85.5, -161.1], [89.6, -156.8], [90.3, -150], [90.5, -132], [4.8, -132]]; k.walls('white', NH, G, 7.4, (i, L) => (L > 60 ? strip(L, .2, 3.8, 5, 3, 'dark') : [])); k.flat('pale', NH, 7.2); k.band('frame', NH, 6.9, 7.5, .3);
    const BX = box(5, 66, -132, -76); k.walls('blue', BX, G, 16.2, (i, L) => (L < 58 && L > 50 ? [] : near ? strip(L, 12.2, 13.4, 5, 2.4) : [])); k.flat('roof', BX, 15.8); k.band('brace', BX, 15.6, 16.4, .25);
    k.block('glass', [4.8, 9.8, -101.5], [.5, 10.6, 47], { skip: 'e' }); for (let i = 0; i < 4; i++) { const a = -124 + i * 11.6, b = a + 10.2; k.bar('brace', [near ? 4.3 : 3.9, 4.8, a], [near ? 4.3 : 3.9, 14.9, b], .3, 1.1); k.bar('brace', [near ? 4.2 : 3.8, 4.8, b], [near ? 4.2 : 3.8, 14.9, a], .3, 1.1); } if (near) for (let i = 0; i < 5; i++) k.block('frame', [4.45, 6 + i * 2, -101.5], [.12, .12, 47]);
    // Flared white canopy before the check-in doors.
    k.surface('white', (u, v) => { const x = -17.5 + v * 22; return [x, 6.1 + 2.4 * (1 - v) ** 2, -139.5 + u * 62]; }, near ? 6 : 1, near ? 6 : 3, { both: 'white', t: .5 }); for (const x of [-10, -1]) for (let i = 0; i < (near ? 7 : 3); i++) k.block('frame', [x, 2.7, -136 + i * 55 / (near ? 6 : 2)], [.4, x < -5 ? 7.6 : 6.4, .4], { skip: 'bt' }); k.quad('white', [-17.5, 8, -139.5], [-17.5, 8, -77.5], [-17.5, 8.5, -77.5], [-17.5, 8.5, -139.5], [-1, 0, 0]);
    const OF = box(5.6, 27, -76, 26); k.walls('blue', OF, G, 13.8, (i, L) => (L > 60 ? [...strip(L, .2, 3.6, 4.4, .8, 'dark'), ...strip(L, 5.8, 7.6, 3.2, .7), ...strip(L, 9.6, 11.4, 3.2, .7)] : [...strip(L, 5.8, 7.6, 3.2, .7), ...strip(L, 9.6, 11.4, 3.2, .7)])); k.flat('roof', OF, 13.5); k.band('brace', OF, 13.2, 14, .3); if (near) { k.band('brace', OF, 8.2, 8.9, .15); k.block('pale', [15, 14.6, -30], [8, 2.2, 22]); k.block('pale', [15, 14.4, 6], [6, 1.8, 9]); }
    // Three barrel canopies over the kerb and the white stair drum at the south corner.
    for (const z of [-34.5, -12.6, 5.2]) { k.surface('metal', (u, v) => { const a = Math.PI * v; return [-12.5 + u * 18, 5.4 + 2.8 * Math.sin(a), z - 6.4 * Math.cos(a)]; }, 1, near ? 10 : 6, { both: 'metal', t: .3 }); if (near) for (const s of [-6.2, 6.2]) for (const x of [-11.8, -4]) k.block('frame', [x, 2.4, z + s], [.35, 6, .35], { skip: 'bt' }); }
    k.lathe('white', 9.8, 28.8, [[3.4, G], [3.4, 14.6], [0, 14.7]], near ? 14 : 8); k.prism('white', box(11, 27, 24, 32.4), G, 12.4, { cap: 'roof' });
    // Apron side of departures, lower, with a dark glazed upper lounge.
    const AP = [[27, -132], [90.5, -132], [91.3, 11.6], [80, 11.6], [74, 13.6], [74.4, 32.4], [27, 32.4]]; k.walls('white', AP, G, 9.4, (i, L) => (L > 100 && L < 150 ? [...strip(L, .2, 3.6, 5, 2, 'dark'), ...strip(L, 5, 8.6, 6, .5)] : L > 15 ? strip(L, 5, 8.6, 4, .6) : [])); k.flat('roof', AP, 9.1);
    k.prism('blue', box(66, 82, -118, -20), 9.1, 12.4, { cap: 'roof' }); k.block('glass', [82.1, 10.9, -69], [.3, 2.2, 94]); if (near) { for (let i = 0; i < 6; i++) k.block('pale', [44 + (i % 2) * 12, 10, -60 + i * 14], [7, 1.9, 6]); for (let i = 0; i < 8; i++) k.block('pale', [22 + (i % 4) * 11, 16.6, -122 + Math.floor(i / 4) * 26], [5, 1.7, 7]); }
    // South annexes.
    k.walls('white', box(29.5, 53.8, 246, 298), G, 6.4, (i, L) => (L > 40 ? strip(L, 1, 4.6, 4, 1) : [])); k.flat('roof', box(29.5, 53.8, 246, 298), 6.2); k.walls('white', box(25.4, 60.3, 297.7, 325.5), G, 7.6, (i, L) => strip(L, 1, 5.4, 4, 1)); k.flat('roof', box(25.4, 60.3, 297.7, 325.5), 7.4); k.band('blue', box(25.4, 60.3, 297.7, 325.5), 6.6, 7.7, .4);
    // The pier: a straight glazed hall, then a waving silver roof over a rounded glass end.
    const PA = box(85, 135, 42.6, 73.4), PB = box(135, 215.6, 42.2, 73); k.prism('white', box(84.9, 95, 39.4, 77.3), G, 15, { cap: 'roof' }); k.walls('white', PA, G, 14.8, (i, L) => (L > 40 ? [...strip(L, .2, 3.6, 5, 2, 'dark'), ...strip(L, 5.2, 13.6, 7, .4)] : [])); k.flat('roof', PA, 14.6); k.walls('white', PB, G, 10.4, (i, L) => (L > 40 ? [...strip(L, .2, 3.6, 5, 2, 'dark'), ...strip(L, 5, 9.2, 7, .4)] : [])); k.flat('roof', PB, 10.2); k.wall('blue', [135.3, 42.4], [135.3, 73.2], 10, 14.8, [], {});
    k.block('white', [75.4, 6.3, 58], [19.6, 3.6, 4.6], { skip: '' });
    const n = PIER.length, roofR = offset(PIER, 1.9), mid = (p) => 57.4; const pr = near ? PIER.map((_, i) => i) : PIER.map((_, i) => i).filter((i) => i % 2 === 0 || i === n - 1);
    pr.forEach((i, a) => {
      const j = pr[(a + 1) % pr.length], p = PIER[i], q = PIER[j], L = Math.hypot(q[0] - p[0], q[1] - p[1]), nn = [(q[1] - p[1]) / L, 0, -(q[0] - p[0]) / L], hp = wave(p[0]) - .3, hq = wave(q[0]) - .3;
      k.quad('white', [p[0], G, p[1]], [q[0], G, q[1]], [q[0], 5, q[1]], [p[0], 5, p[1]], nn); k.quad('glass', [p[0], 5, p[1]], [q[0], 5, q[1]], [q[0], hq, q[1]], [p[0], hp, p[1]], nn);
      const o = roofR[i], r = roofR[j], yo = wave(p[0]), yr = wave(q[0]); if (i !== n - 1) { k.quad('white', [o[0], yo - .3, o[1]], [r[0], yr - .3, r[1]], [r[0], yr + .7, r[1]], [o[0], yo + .7, o[1]], nn); k.quad('white', [o[0], yo - .3, o[1]], [r[0], yr - .3, r[1]], [q[0], yr - .3, q[1]], [p[0], yo - .3, p[1]], [0, -1, 0]); }
      if (near) { const m = Math.max(1, Math.round(L / 3.6)); for (let s = 0; s < m; s++) { const t = s / m, x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t, y1 = hp + (hq - hp) * t; k.block('frame', [x, (5 + y1) / 2, z], [.16, y1 - 5, .16], { skip: 'bt' }); } for (const y of [7.4, 9.8]) k.bar('frame', [p[0] + nn[0] * .06, y, p[1] + nn[2] * .06], [q[0] + nn[0] * .06, y, q[1] + nn[2] * .06], .14, .14); }
    });
    // Its roof is cut in strips across the hall, each strip following the wave.
    const side = (s) => { const pts = roofR.map((p) => p).filter((p) => (p[1] > 57.4) === s).sort((a, b) => a[0] - b[0]); return (x) => { let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++; const a = pts[i], b = pts[i + 1], t = Math.min(1, Math.max(0, (x - a[0]) / ((b[0] - a[0]) || 1))); return a[1] + (b[1] - a[1]) * t; }; };
    const zn = side(false), zs = side(true), xs = [...new Set([213.5, ...roofR.map((p) => +p[0].toFixed(2)), 384.8])].sort((a, b) => a - b).filter((x, i, r) => !i || x - r[i - 1] > (near ? .8 : 5) || i === r.length - 1);
    for (let i = 0; i + 1 < xs.length; i++) { const a = xs[i], b = xs[i + 1]; for (const [f, g, h] of [[zn, (x) => 57.4, 0], [(x) => 57.4, zs, 1]]) { const ya = wave(a) + .7, yb = wave(b) + .7, c = 1.1; k.quad('metal', [a, ya + h * c, f(a)], [b, yb + h * c, f(b)], [b, yb + (1 - h) * c, g(b)], [a, ya + (1 - h) * c, g(a)], [0, 1, 0]); } }
    k.poly('white', [[213.5, 10, zn(213.5)], [213.5, wave(213.5) + .7, zn(213.5)], [213.5, wave(213.5) + 1.8, 57.4], [213.5, wave(213.5) + .7, zs(213.5)], [213.5, 10, zs(213.5)]], [-1, 0, 0]);
    // Fixed boarding bridges end in plain white pylons; the moving arms are left out.
    for (const [x, z, X, Z] of [[143, 73, 143, 87.3], [182.6, 73, 182.6, 86.5], [220.7, 75, 220.7, 86.6], [261.6, 78, 261.6, 90.4], [299.6, 75, 299.6, 90.6], [347.4, 88, 347.4, 100.4], [222.8, 38.8, 222.8, 29], [261, 37.2, 261, 24.2], [299, 39, 299, 24], [347.8, 26.8, 347.8, 14], [376, 79.5, 386.5, 88.5], [383, 55, 396, 52.6]]) { k.bar('white', [x, 6.2, z], [X, 6.2, Z], 2.6, 2.8, { caps: true }); k.block('white', [X, 3.9, Z], [4.6, 9, 4.2]); }
  });
  return k.finish();
}
