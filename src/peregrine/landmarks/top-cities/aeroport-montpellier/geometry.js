// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle } from './aeroport-montpellier-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: X along the building (north-west to south-east), +Z towards the forecourt road, -Z towards the apron.
const FAN = [[-57.4, -15.4], [-47.2, -23.3], [-37.4, -29.4], [-22.8, -35.7], [-5.8, -39], [4.5, -39.4], [17.2, -38.2], [32.3, -33.2], [44.9, -26.7], [52, -22], [60, -15.3]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { rib: 'concrete' }, far: { rib: 'concrete', shrub: 'plant', metal: 'white' } }), { near } = k;
  const box = (mat, x0, x1, y0, y1, z0, z1, skip = 'b', cap) => k.block(mat, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], { skip, cap });
  const face = (a, b, fn) => k.within({ x: a[0], z: a[1], r: Math.atan2(b[1] - a[1], b[0] - a[0]) }, () => fn(Math.hypot(b[0] - a[0], b[1] - a[1])));
  /** Curtain wall: glass sheet with posts and rails, outside on the left of a to b. */
  const curtain = (a, b, y0, y1, step, rails = [], frame = 'white', glass = 'glass') => face(a, b, (L) => { k.wall(glass, [0, 0], [L, 0], y0, y1); const n = Math.max(1, Math.round(L / (near ? step : step * 3))); for (let i = 0; i <= n; i++) k.block(frame, [Math.min(L - .1, Math.max(.1, i * L / n)), (y0 + y1) / 2, near ? -.07 : -.12], [near ? .14 : .35, y1 - y0, near ? .14 : .24], { skip: 'sbt' }); for (const y of rails) k.block(frame, [L / 2, y, near ? -.09 : -.16], [L, near ? .22 : .4, near ? .18 : .32], { skip: 's' }); });
  /** Round pipe along X. */
  const pipe = (mat, x0, x1, y, z, r) => { const n = near ? 8 : 5, p = Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n + Math.PI / n; return [y + Math.sin(a) * r, z + Math.cos(a) * r, Math.sin(a), Math.cos(a)]; }); p.forEach((q, i) => { const w = p[(i + 1) % n]; k.quad(mat, [x0, q[0], q[1]], [x1, q[0], q[1]], [x1, w[0], w[1]], [x0, w[0], w[1]], [0, q[2] + w[2], q[3] + w[3]]); }); for (const [x, s] of [[x0, -1], [x1, 1]]) k.poly(mat, p.map((q) => [x, q[0], q[1]]), [s, 0, 0]); };
  /** Sloping concrete fin standing on the terraces: side outline in (z, y). */
  const fin = (mat, x, w, line) => { for (const s of [-1, 1]) k.poly(mat, line.map(([z, y]) => [x + s * w / 2, y, z]), [s, 0, 0]); line.forEach((p, i) => { const q = line[(i + 1) % line.length]; k.quad(mat, [x - w / 2, p[1], p[0]], [x + w / 2, p[1], p[0]], [x + w / 2, q[1], q[0]], [x - w / 2, q[1], q[0]], [0, q[0] - p[0], p[1] - q[1]]); }); };

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Hall 2: blue panelled box on the road, higher grey sheds behind it.
    box('white', -133.4, -57.4, 0, 11.8, -27.3, -4, 'b', 'roof'); box('white', -121, -91, 0, 11.8, -4, 22.6, 'bn', 'roof'); box('blue', -152.6, -121, 0, 6.8, -5.2, 34.2, 'be', 'roof'); box('blue', -121, -91.2, 0, 6.8, 22.6, 34.2, 'bnw', 'roof');
    face([-91.2, 34.2], [-152.6, 34.2], (L) => { curtainRow(L, 14); });
    face([-152.6, 34.2], [-152.6, -5.2], (L) => { curtainRow(L, 9); });
    box('metal', -152, -92, 2.7, 2.95, 34.2, 35.6, near ? 'n' : 'nb'); if (near) for (const y of [4.75]) { box('metal', -152.6, -91.2, y, y + .1, 34.2, 34.33, 'n'); }
    if (near) for (let i = 0; i < 9; i++) { const x = -129 + i * 8.4; box('metal', x, x + 4, 0, 4.2, -27.5, -27.3, 's'); }
    // Link hall with its shallow lean-to roof.
    k.quad('roof', [-91.2, 5.2, 0], [-57.4, 5.2, 0], [-57.4, 7, 30.4], [-91.2, 7, 30.4], [0, 1, 0]); curtain([-57.4, 30.4], [-91.2, 30.4], 0, 7, 2.4, [2.9, 6.8]); box('white', -91, -58, 3.2, 3.6, 30.4, 36, 'n'); for (const x of [-88, -79, -70, -61]) box('white', x, x + .35, 0, 3.2, 35, 35.35);

    // Main hall of 1990: single pitch falling to a pipe eave above planted terraces.
    k.quad('gravel', [-57.4, 12.7, -4], [-2, 12.7, -4], [-2, 7.3, 29.6], [-57.4, 7.3, 29.6], [0, 1, 0]); k.wall('white', [-57.4, -4], [-2, -4], 5.6, 12.7); for (const [x, s] of [[-57.4, -1], [-2, 1]]) k.poly('white', [[x, 0, -4], [x, 12.7, -4], [x, 7.3, 29.6], [x, 0, 29.6]], [s, 0, 0]);
    k.wall('dark', [-2, 29.2], [-57.4, 29.2], 4.6, 7.35); pipe('metal', -57.8, -2, 7, 30, .62);
    if (near) for (let i = 1; i < 9; i++) { const x = -57.4 + i * 55.4 / 9; k.quad('metal', [x - .12, 12.82 - 0, -4], [x + .12, 12.82, -4], [x + .12, 7.42, 29.6], [x - .12, 7.42, 29.6], [0, 1, 0]); }
    k.flat('gravel', rect(55.4, 4.6, -29.7, -6.2), 5.7);
    // Tall portal between the two halls.
    k.poly('white', [[-2, 0, -20], [-2, 14.3, -20], [-2, 14.3, -10], [-2, 12.2, 0], [-2, 9.4, 14], [-2, 8, 31.5], [-2, 0, 31.5]], [-1, 0, 0]); k.poly('white', [[7.6, 0, -20], [7.6, 14.3, -20], [7.6, 14.3, -10], [7.6, 12.2, 0], [7.6, 9.4, 14], [7.6, 8, 31.5], [7.6, 0, 31.5]], [1, 0, 0]);
    { const s = [[-20, 14.3], [-10, 14.3], [0, 12.2], [14, 9.4], [31.5, 8]]; for (let i = 1; i < s.length; i++) k.quad('metal', [-2, s[i - 1][1], s[i - 1][0]], [7.6, s[i - 1][1], s[i - 1][0]], [7.6, s[i][1], s[i][0]], [-2, s[i][1], s[i][0]], [0, 1, 0]); }
    k.wall('white', [-2, -20], [7.6, -20], 0, 14.3); curtain([7.6, 31.5], [-2, 31.5], 0, 7.2, 1.6, [3.2]); box('white', -2, 7.6, 7.2, 8, 31.3, 31.9, ''); for (const x of [-2.2, 7.3]) box('white', x, x + .5, 0, 7.8, 31.5, 37.6); box('metal', -2.2, 7.8, 6.9, 7.3, 31.6, 37.8, 'n');

    // Boarding fan on the apron, with a stepped roof.
    FAN.slice(1).forEach((b, i) => curtain(FAN[i], b, 0, 9.4, 3, [3.2, 6.2, 9.2])); curtain([-57.4, -8.4], FAN[0], 0, 9.4, 3, [3.2, 9.2]); curtain(FAN.at(-1), [60, -12.4], 0, 9.4, 3, [3.2, 9.2]); k.wall('white', [60, -8.4], [-57.4, -8.4], 5.6, 9.4); k.poly('gravel', [...FAN, [60, -8.4], [-57.4, -8.4]].map(([x, z]) => [x, 9.4, z]), [0, 1, 0]);
    for (let i = 0; i < (near ? 11 : 0); i++) { const x = -44 + i * 9.2, z = -Math.sqrt(Math.max(0, 1 - ((x - 1) / 64) ** 2)) * 38 + 2.4; if (z < -10) box('rib', x, x + .7, 9.4, 10, z, -8.6); }

    // Older hall: blue-grey curtain wall above the terraces, plant on the roof.
    box('white', 57, 80.4, 0, 7.2, -12.5, 13.5, 'b', 'gravel'); k.flat('gravel', rect(71.4, 38.4, 43.3, 11.2), 9); curtain([79, -8], [79, 30.4], 0, 9, 2.7, [8.8]); k.wall('white', [7.6, -8], [79, -8], 5.6, 9); curtain([79, 30.4], [7.6, 30.4], 0, 9, 2.7, [8.8]);
    pipe('white', 7.8, 44, 7, 30.95, .42); pipe('white', 7.8, 44, 5.4, 31.25, .42);
    for (const [x, z, w, d, h] of [[34, 15, 7, 6, 3.1], [16, 12, 5, 4, 1.8], [52, 2, 5, 5, 1.9], [64, 6, 8, 5, 1.6]]) box('metal', x, x + w, 9, 9 + h, z, z + d);
    // Concrete veil left from the first terminal: a tent with an eye in it.
    { const n = near ? 14 : 7, top = (x) => 6.6 * Math.exp(-(((x - 54) / 8.5) ** 2)) + 1.7 + (x > 54 ? .6 : 0) * Math.min(1, (x - 54) / 14), out = (x) => 32 + 1.5 * Math.exp(-(((x - 55) / 10) ** 2)), P = Array.from({ length: n + 1 }, (_, i) => 43 + i * 35.6 / n);
      for (let i = 0; i < n; i++) { const [a, b] = [P[i], P[i + 1]]; for (let j = 0; j < 3; j++) { const q = (x, t) => [x, top(x) * (1 - t) ** 1.5, 30.8 + (out(x) - 30.8) * t]; const [t0, t1] = [j / 3, (j + 1) / 3]; k.quad('concrete', q(a, t0), q(b, t0), q(b, t1), q(a, t1), [0, .6, 1]); } }
      // The rust-red Occitan cross painted on it, laid on the same flat pieces.
      if (near) { const at = (x, y) => { const i = Math.min(n - 1, Math.floor((x - P[0]) / (P[1] - P[0]))), f = (x - P[i]) / (P[1] - P[0]), row = [0, 1, 2, 3].map((j) => { const g = (u) => [top(u) * (1 - j / 3) ** 1.5, 30.8 + (out(u) - 30.8) * j / 3], u = g(P[i]), v = g(P[i + 1]); return [u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f]; }); let j = 0; while (j < 2 && row[j + 1][0] > y) j++; const s = (row[j][0] - y) / (row[j][0] - row[j + 1][0]); return [x, y + .04, row[j][1] + (row[j + 1][1] - row[j][1]) * s + .12]; };
        for (let r = 0; r < 4; r++) { const c = Math.cos(r * Math.PI / 2), s = Math.sin(r * Math.PI / 2), p = (u, v) => at(57 + u * c - v * s, 4.9 + u * s + v * c); k.quad('cross', p(.1, -.14), p(.8, -.36), p(.8, .36), p(.1, .14), [0, .3, 1]); k.poly('cross', [p(.8, -.36), p(1.15, 0), p(.8, .36)], [0, .3, 1]); }
        k.quad('cross', at(56.86, 4.76), at(57.14, 4.76), at(57.14, 5.04), at(56.86, 5.04), [0, .3, 1]); } }
    { const eye = near ? 8 : 6; for (const [x, z, r, h, y] of [[48.6, 31.25, .8, 1.9, 2.6], [61.4, 31.25, 1.9, .8, 2]]) k.poly('dark', Array.from({ length: eye }, (_, i) => { const a = i * 2 * Math.PI / eye; return [x + Math.cos(a) * r, y + Math.sin(a) * h, z + .9 - Math.sin(a) * h * .3]; }), [0, .4, 1]); }

    // Planted terraces, slanting fins and doors along the forecourt.
    let seed = 29; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, bush = (x, y, z, r) => k.dome(rnd() < .6 ? 'plant' : 'shrub', x, z, r, y - .1, r * 1.5, near ? 6 : 4, 2);
    for (const [x0, x1, doors] of [[-57.2, -2.4, [-44.9, -29.9, -14.8]], [8.2, 42.6, [17, 33]]]) {
      for (const [z, y] of [[31.6, 4.6], [33.2, 3.1], [34.9, 1.5]]) { const zb = z - 1.65; box('concrete', x0, x1, 0, y, zb, z, 'bn', 'plant'); }
      for (const d of doors) { box('dark', d - 2.2, d + 2.2, 0, 3, 34.9, 35.05, 'bn'); box('white', d - 2.5, d + 2.5, 3, 3.25, 33.2, 36.2, 'n'); }
      const n = Math.floor((x1 - x0) / 7.6); for (let i = 0; i <= n; i++) { const x = x0 + 1.1 + i * (x1 - x0 - 2.2) / n; if (x < 0) fin('white', x, .8, [[29.4, 7], [30.4, 7], [35.2, 1.4], [35.2, .2], [33.9, .2], [29.4, 5.4]]); }
      const m = Math.round((x1 - x0) / (near ? 2.1 : 5.5)); for (let i = 0; i < m; i++) { const row = i % 3, x = x0 + (i + .3 + rnd() * .4) * (x1 - x0) / m; if (row === 2 && doors.some((d) => Math.abs(d - x) < 3.2)) continue; bush(x, [4.6, 3.1, 1.5][row], [30.9, 32.4, 34.1][row], .55 + rnd() * .5); }
    }
    // Forecourt canopy: slatted white roof on single posts.
    for (const [x0, x1] of [[-49, -5], [15, 42]]) { if (near) { const n = Math.round((x1 - x0) / 1.1); for (let i = 0; i <= n; i++) box('white', x0 + i * (x1 - x0) / n - .3, x0 + i * (x1 - x0) / n + .3, 3.9, 4.08, 35.6, 41.2, ''); for (const z of [36, 38.4, 40.8]) box('white', x0, x1, 3.68, 3.88, z - .1, z + .1, ''); } else box('white', x0, x1, 3.75, 4.05, 35.6, 41.2, ''); const c = Math.round((x1 - x0) / 9); for (let i = 0; i <= c; i++) box('white', x0 + 1 + i * (x1 - x0 - 2) / c - .22, x0 + 1 + i * (x1 - x0 - 2) / c + .22, 0, 3.7, 38.1, 38.6); }
  });
  // Control tower, a little further along the apron.
  const [tx, tz] = SPEC.tower, s8 = 8;
  k.prism('white', circle(3.3, s8, tx, tz), 0, 21.5, { cap: null }); k.prism('dark', circle(5.2, s8, tx, tz, Math.PI / 8), 20.6, 26.2, { cap: 'roof', bottom: true }); k.block('dark', [tx + 2.6, 14.4, tz + 2.2], [2.6, 12.6, 2.6], { skip: 'bt' }); for (const [x, z, y] of [[-5.6, .4, 21.6], [-5.8, .4, 24.6], [5.6, -.4, 22.8], [.4, 5.5, 22.4]]) k.block('metal', [tx + x, y, tz + z], [2.2, 2.2, 2.2], { skip: '' }); if (near) circle(5.2, s8, tx, tz, Math.PI / 8).forEach((a, i, r) => { const b = r[(i + 1) % s8]; face(a, b, (L) => { k.quad('glass', [.4, 23, -.12], [L - .4, 23, -.12], [L - .4, 24.3, -.12], [.4, 24.3, -.12], [0, 0, -1]); }); });
  k.loft ? cab() : 0;
  function cab() { const lo = circle(4.5, s8, tx, tz, Math.PI / 8), hi = circle(6.1, s8, tx, tz, Math.PI / 8); lo.forEach((a, i) => { const j = (i + 1) % s8, b = lo[j], c = hi[j], d = hi[i], n = [a[0] + b[0] - 2 * tx, 0, a[1] + b[1] - 2 * tz]; k.quad('dark', [a[0], 26.2, a[1]], [b[0], 26.2, b[1]], [c[0], 30.4, c[1]], [d[0], 30.4, d[1]], n); }); k.prism('dark', circle(6.3, s8, tx, tz, Math.PI / 8), 30.4, 31.1, { cap: 'roof', bottom: true }); for (const [x, z, h] of near ? [[1.5, 1, 3.4], [-1.8, -.6, 2.4], [0, -2.2, 1.6]] : [[1.5, 1, 3.4]]) k.block('metal', [tx + x, 31.1 + h / 2, tz + z], [near ? .14 : .3, h, near ? .14 : .3]); }
  function curtainRow(L, n) { if (near) for (let i = 1; i < n * 2; i++) box('metal', i * L / n / 2 - .05, i * L / n / 2 + .05, 0, 6.8, -.12, 0, 's'); else { for (let i = 1; i < n; i++) k.quad('glass', [i * L / n - .1, 2.6, -.1], [i * L / n + .1, 2.6, -.1], [i * L / n + .1, 6.8, -.1], [i * L / n - .1, 6.8, -.1], [0, 0, -1]); k.quad('glass', [0, 4.72, -.12], [L, 4.72, -.12], [L, 4.92, -.12], [0, 4.92, -.12], [0, 0, -1]); } for (let i = 0; i < n; i++) { const w = L / n, u = (i + .5) * w + (i % 3 - 1) * w * .16; k.quad('glass', [u - w * .26, i % 2 ? 5.5 : 3.7, -.14], [u + w * .26, i % 2 ? 5.5 : 3.7, -.14], [u + w * .26, i % 2 ? 6 : 4.3, -.14], [u - w * .26, i % 2 ? 6 : 4.3, -.14], [0, 0, -1]); } k.quad('glass', [.4, .1, -.12], [L - .4, .1, -.12], [L - .4, 2.6, -.12], [.4, 2.6, -.12], [0, 0, -1]); }
  return k.finish();
}
