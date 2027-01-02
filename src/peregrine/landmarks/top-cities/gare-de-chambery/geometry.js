// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Gare de Chambéry: a long glass bar, a taller glass hall under a wide timber-lined roof, and the arched footbridge that runs through it.
import { masonry } from './gare-de-chambery-parts.js';
import { PALETTES, SPEC } from './config.js';

// Local frame: +X runs down the front to the south-east, +Z looks at the square, -Z at the tracks.
const TURN = 61 * Math.PI / 180, AXIS = 69.3;
const HALL = [[56, -12.9], [84.2, -12.9], [122, -12.6], [122, 11.8], [100.9, 11.8], [80.1, 10], [64.2, 8.7], [56, 8.7]];
const ROOF = [[53.4, -15.6], [84, -15.3], [84.4, -13.6], [123.6, -13.4], [123.6, 9], [119.6, 14.2], [106, 14], [93, 12.6], [79, 10.6], [66.5, 13], [53.4, 13.4]];
const CANOPIES = [
  [[-155.7, -39.8], [-141.5, -38], [-124, -35.3], [-107.5, -32], [-65.6, -25.2], [-46.9, -21.8], [-26.2, -18.4], [0.6, -16.7], [34, -17.2]],
  [[-153.9, -52.5], [-139.4, -50.9], [-122, -48.2], [-105.1, -45.3], [-63.7, -37.3], [-38.7, -32.5], [-21, -30.8], [0.2, -29.7], [27.4, -29.8], [35.1, -29.6]],
  [[-61.7, -49.4], [-37.7, -45.1], [-19.7, -43.2], [0, -42.2], [28, -42.3], [36, -42.3]],
];
const WIDE = [2.45, 3, 3];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { mull: 'steel', tile: 'concrete', platform: 'concrete', edge: 'roof', clear: 'glass', bar: 'glass' } }), { near } = k;
  k.within({ x: 30, z: 0, r: TURN }, () => {
    const pane = (mat, u0, u1, y0, y1, w, s) => k.quad(mat, [u0, y0, w], [u1, y0, w], [u1, y1, w], [u0, y1, w], [0, 0, s]);
    // Long bar: fritted glass hangs over a clear ground floor on the square; the track side is clear glass over a plain wall.
    const U0 = -18.8, U1 = 56, F = 8.6, B = -12.7, H = 12.9;
    pane('glass', U0, U1, -.6, 4.2, F - .7, 1); pane('frit', U0, U1, 4.2, H, F, 1); k.quad('mull', [U0, 4.2, F - .7], [U1, 4.2, F - .7], [U1, 4.2, F], [U0, 4.2, F], [0, -1, 0]);
    pane('concrete', U0, U1, -.6, 4.4, B, -1); pane('clear', U0, U1, 4.4, H, B, -1);
    k.wall('concrete', [U0, F], [U0, B], -.6, H);
    const n = near ? 38 : 13;
    for (let i = 0; i <= n; i++) { const u = U0 + .2 + i * (U1 - U0 - .4) / n; k.block('mull', [u, (4.2 + H) / 2, F + (near ? .12 : .26)], [near ? .14 : .3, H - 4.2, near ? .24 : .52], { skip: 'ntb' }); if (!(i % 2) || !near) k.block('steel', [u, (4.4 + H) / 2, B - (near ? .14 : .26)], [near ? .22 : .34, H - 4.4, near ? .28 : .52], { skip: 'stb' }); if (near && !(i % 2)) k.block('steel', [u, 1.8, F - .58], [.18, 4.8, .24], { skip: 'ntb' }); }
    k.block('mull', [(U0 + U1) / 2, 4.3, F + .1], [U1 - U0, .5, .5], { skip: 'nwe' });
    for (const y of near ? [6.9, 9.6] : []) k.block('steel', [(U0 + U1) / 2, y, B - .1], [U1 - U0, .16, .2], { skip: 'swe' });
    k.flat('roof', [[U0, B], [U1, B], [U1, F], [U0, F]], H); k.band('edge', [[U0, B], [U1, B], [U1, F], [U0, F]], H - .45, H + .12, near ? .24 : .52);
    k.block('clear', [12, H + .35, -3], [56, .7, 3.6], {}); if (near) for (let u = -15; u < 40; u += 3) k.block('mull', [u, H + .48, -3], [.5, .96, 4.1], {});
    if (near) for (const [w, s] of [[F - .3, 1], [B + .3, -1]]) { k.block('mull', [(U0 + U1) / 2 - 1, H + 1.1, w], [U1 - U0 - 2, .1, .1], { skip: '' }); for (let i = 0; i <= n; i += 1) k.block('mull', [U0 + .3 + i * (U1 - U0 - 3) / n, H + .55, w + s * .001], [.09, 1.1, .09], { skip: 'tb' }); }

    // Hall: clear glass on a steel grid, orange-brown timber post where it meets the bar.
    k.walls('glass', HALL, -.6, 14.7, null);
    const ring = HALL;
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % ring.length], dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz), m = Math.max(1, Math.round(L / (near ? 2.6 : 7)));
      k.within({ x: p[0], z: p[1], r: Math.atan2(dz, dx) }, () => {
        const y0 = i === ring.length - 1 ? 12.9 : 0; // the short end stands on the bar
        for (let j = y0 ? 1 : 0; j < m; j++) k.block('bar', [j * L / m, (y0 + 14.5) / 2, near ? -.12 : -.27], [near ? .16 : .3, 14.5 - y0, near ? .24 : .54], { skip: 'stb' });
        for (const y of (near ? [4.4, 7.8, 11.2] : [4.4]).filter((v) => v > y0)) k.block(y === 4.4 ? 'steel' : 'bar', [L / 2, y, near ? -.11 : -.25], [L, y === 4.4 ? .5 : .14, near ? .22 : .5], { skip: 'swe' });
      });
    });
    k.block('wood', [56.2, 6.8, F + .32], [.5, 14.8, .64], { skip: 'ntb' });
    // Roof: thin outer edge, timber underside rising to it from the walls, sunk plant deck on top.
    const r = k.walls('edge', ROOF, 15, 15.6, null), c = r.reduce((s, p) => [s[0] + p[0] / r.length, s[1] + p[1] / r.length], [0, 0]), inner = r.map(([u, w]) => [u + Math.sign(c[0] - u) * 1.4, w + Math.sign(c[1] - w) * 1.2]);
    k.flat('light', r, 15, false);
    k.flat('roof', r, 15.6, true, [[...inner].reverse()]); k.loft('roof', inner, 15.6, inner.map(([u, w]) => [u + Math.sign(c[0] - u) * .3, w + Math.sign(c[1] - w) * .3]), 15.15); k.flat('roof', inner, 15.15);
    for (const [u, w, a, h, d] of [[86, 3, 5, 1.3, 3], [104, -2, 9, 1.5, 6], [110, 6, 6, 1.1, 3], [116, -7, 4, 1, 4]]) k.block('concrete', [u, 15.15 + h / 2, w], [a, h, d]);

    // The end of the footbridge over the square: a concrete portal and two leaning steel arches round a balcony.
    const tube = (mat, p, q, t) => { const d = q.map((v, i) => v - p[i]), L = Math.hypot(...d), e = d.map((v) => v / L), a = Math.abs(e[2]) > .8 ? [1, 0, 0] : [0, 0, 1], x = [e[1] * a[2] - e[2] * a[1], e[2] * a[0] - e[0] * a[2], e[0] * a[1] - e[1] * a[0]], l = Math.hypot(...x), X = x.map((v) => v / l * t), Y = [e[1] * X[2] - e[2] * X[1], e[2] * X[0] - e[0] * X[2], e[0] * X[1] - e[1] * X[0]]; for (const [s, v] of [[X, Y], [Y, X.map((z) => -z)], [X.map((z) => -z), Y.map((z) => -z)], [Y.map((z) => -z), X]]) { const f = (o, i) => o.map((z, j) => z + s[j] * 1 + v[j] * i); k.quad(mat, f(p, -1), f(p, 1), f(q, 1), f(q, -1), s); } };
    for (const s of [-1, 1]) k.loft('concrete', [[AXIS + s * 2.6 - .75, 9.4], [AXIS + s * 2.6 + .75, 9.4], [AXIS + s * 2.6 + .75, 12.2], [AXIS + s * 2.6 - .75, 12.2]], -.6, [[AXIS + s * 2.8 - .95, 9.4], [AXIS + s * 2.8 + .95, 9.4], [AXIS + s * 2.8 + .95, 12.6], [AXIS + s * 2.8 - .95, 12.6]], 7);
    k.block('concrete', [AXIS, 7.2, 11], [7.6, 1, 3.3], { skip: '' }); k.block('steel', [AXIS, 7.95, 11.1], [10.4, .5, 4.4], { skip: '' });
    const arch = (w, lean, t, m = near ? 10 : 6) => { const at = (i) => { const a = i / m * Math.PI; return [AXIS + Math.cos(a) * 4.9, 8 + Math.sin(a) * 5.2, w + lean * Math.sin(a)]; }; for (let i = 0; i < m; i++) tube('mull', at(i), at(i + 1), t); };
    arch(13.2, -.9, near ? .2 : .3); if (near) { arch(11.2, -.3, .15); arch(9.4, 0, .15); for (const a of [.5, 1.05, 1.57, 2.09, 2.64]) tube('mull', [AXIS + Math.cos(a) * 4.9, 8 + Math.sin(a) * 5.2, 13.2 - .9 * Math.sin(a)], [AXIS + Math.cos(a) * 4.9, 8 + Math.sin(a) * 5.2, 9.3], .08); k.block('mull', [AXIS, 9.25, 13.15], [9, .1, .1], { skip: '' }); for (let u = -4.5; u <= 4.5; u += 1) k.block('mull', [AXIS + u, 8.7, 13.15], [.07, 1.05, .07], { skip: 'tb' }); }

    // Footbridge over the tracks: deck between leaning trusses under a round glass roof, stairs to the platforms.
    const Z0 = -13.2, Z1 = -72.6, L = Z0 - Z1, R = 3.1;
    k.block('steel', [AXIS, 7.6, (Z0 + Z1) / 2], [2 * R + .6, 1.1, L], { skip: '' });
    const seg = near ? 8 : 4, pt = (i) => { const a = i / seg * Math.PI; return [AXIS + Math.cos(a) * (R + .1), 10.6 + Math.sin(a) * 2.6]; };
    for (let i = 0; i < seg; i++) { const [a, b] = [pt(i), pt(i + 1)], h = [(a[0] + b[0]) / 2 - AXIS, (a[1] + b[1]) / 2 - 10.4, 0]; k.quad('frit', [a[0], a[1], Z0], [b[0], b[1], Z0], [b[0], b[1], Z1], [a[0], a[1], Z1], h); k.quad('frit', [a[0], a[1], Z0], [b[0], b[1], Z0], [b[0], b[1], Z1], [a[0], a[1], Z1], h.map((v) => -v)); }
    k.poly('glass', [[AXIS + R + .1, 8.15, Z1], ...Array.from({ length: seg + 1 }, (_, i) => [...pt(i), Z1]), [AXIS - R - .1, 8.15, Z1]], [0, 0, -1]);
    for (const s of [-1, 1]) {
      k.quad('red', [AXIS + s * R, 8.15, Z0], [AXIS + s * R, 9.3, Z0], [AXIS + s * R, 9.3, Z1], [AXIS + s * R, 8.15, Z1], [s, 0, 0]); k.quad('glass', [AXIS + s * R, 9.3, Z0], [AXIS + s * R, 10.6, Z0], [AXIS + s * R, 10.6, Z1], [AXIS + s * R, 9.3, Z1], [s, 0, 0]);
      k.block('mull', [AXIS + s * (R + .2), 10.6, (Z0 + Z1) / 2], [.4, .4, L], { skip: '' });
      const m = near ? 20 : 8; for (let i = 0; i < m; i++) { const z = Z0 - (i + .5) * L / m, d = L / m / 2; tube('mull', [AXIS + s * (R + .35), 8, z + (i % 2 ? d : -d)], [AXIS + s * (R + .2), 10.6, z - (i % 2 ? d : -d)], near ? .13 : .22); }
    }
    for (const w of [-23, -47.6, -70]) k.block('concrete', [AXIS, 3.3, w], [2.6, 7.6, 1.1], { skip: 'tb' });
    for (const w of [-29.6, -42.3]) {
      const top = [AXIS - R - .2, 7.9], foot = [45, .5], q = (t, y, e) => [top[0] + (foot[0] - top[0]) * t, top[1] + (foot[1] - top[1]) * t + y, w + e];
      for (const [mat, y, h] of [['steel', 0, 1], ['steel', -.5, -1]]) k.quad(mat, q(0, y, -1.5), q(1, y, -1.5), q(1, y, 1.5), q(0, y, 1.5), [0, h, 0]);
      for (const s of [-1, 1]) { k.quad('steel', q(0, -.5, s * 1.5), q(1, -.5, s * 1.5), q(1, 1.1, s * 1.5), q(0, 1.1, s * 1.5), [0, 0, s]); k.quad('steel', q(0, -.5, s * 1.5), q(1, -.5, s * 1.5), q(1, 1.1, s * 1.5), q(0, 1.1, s * 1.5), [0, 0, -s]); if (near) for (let i = 0; i <= 6; i++) tube('mull', q(i / 6, 1, s * 1.5), q(i / 6, 2.9, s * 1.5), .07); }
      k.quad('frit', q(0, 3, -1.8), q(1, 3, -1.8), q(1, 3, 1.8), q(0, 3, 1.8), [0, 1, 0]); k.quad('steel', q(0, 2.9, -1.8), q(1, 2.9, -1.8), q(1, 2.9, 1.8), q(0, 2.9, 1.8), [0, -1, 0]);
    }

    // Offices left from the 1988 station: white tiled boxes stepping down to the north.
    const box = (u0, u1, w0, w1, h) => { k.prism('tile', [[u0, w0], [u1, w0], [u1, w1], [u0, w1]], -.6, h, { cap: 'roof' }); for (const [w, s] of [[w1, 1], [w0, -1]]) for (const y of h > 7 ? [1, 5.4] : [1]) { const m = near ? Math.max(1, Math.round((u1 - u0) / 5)) : 1, d = (u1 - u0) / m; for (let i = 0; i < m; i++) k.block('glass', [u0 + (i + .5) * d, y + 1.2, w + s * (near ? .15 : .3)], [d - (near ? 1.2 : 1), 2.2, near ? .3 : .6], { skip: s > 0 ? 'n' : 's' }); } };
    box(-72, -19.1, 1.2, 8.1, 4.8); box(-50, -19.1, -12.7, 1.2, 9); box(-66, -50, -8.8, 1.2, 9); box(-86.4, -66, -14.4, 1.5, 9);
    // Platform roofs follow the curve of the tracks: grey decks with deep red edges on red posts.
    CANOPIES.forEach((line, i) => {
      const nrm = line.map((p, j) => { const a = line[Math.max(0, j - 1)], b = line[Math.min(line.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), side = (s) => line.map((p, j) => [p[0] + nrm[j][0] * s, p[1] + nrm[j][1] * s]), ring2 = (s) => [...side(s), ...side(-s).reverse()];
      k.prism('red', ring2(WIDE[i]), 3.55, 4.1, { cap: 'roof', bottom: true }); k.prism('platform', ring2(WIDE[i] + .8), -.6, .35, {});
      for (let j = 0; j < line.length - 1; j++) { const [a, b] = [line[j], line[j + 1]], L2 = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L2 / (near ? 8 : 18))); for (let q = 0; q < m; q++) { const t = (q + .5) / m; k.block('red', [a[0] + (b[0] - a[0]) * t, 1.95, a[1] + (b[1] - a[1]) * t], [.4, 3.2, .4], { skip: 'tb', r: Math.atan2(b[1] - a[1], b[0] - a[0]) }); } }
    });
  });
  return k.finish();
}
