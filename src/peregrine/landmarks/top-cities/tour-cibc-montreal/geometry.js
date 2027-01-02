// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, outward, offset } from './tour-cibc-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

// Corners of tower and podium in metres about the origin, from the mapped outlines.
const TOWER = outward([[33.5, -5], [7, -22.5], [-18.5, 15.9], [7.7, 34]]), FRONT = [[40.7, -16.6], [0.4, 44.7]];
// On the boulevard side the tower comes down to the pavement: the podium steps back behind it there.
const along = (t, back) => { const [a, c] = FRONT, L = Math.hypot(c[0] - a[0], c[1] - a[1]), d = [(c[0] - a[0]) / L, (c[1] - a[1]) / L]; return [a[0] + d[0] * t - d[1] * back, a[1] + d[1] * t + d[0] * back]; };
const NOTCH = [along(13.2, 0), along(13.2, 2.6), along(60.8, 2.6), along(60.8, 0)], PODIUM = outward([[1.1, -43.6], FRONT[0], ...NOTCH, FRONT[1], [-40.7, 16.2]]);
const PITCH = 3.66;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { steel: 'pale' } }), { near } = k, by = near ? .12 : .3;
  const edges = (ring, fn) => ring.forEach((a, i) => { const c = ring[(i + 1) % ring.length]; fn(a, c, Math.hypot(c[0] - a[0], c[1] - a[1]), i); });
  k.prism('dark', PODIUM, 0, 10, { cap: 'roof' }); k.band('bronze', PODIUM, 8.9, 10.6, .3); k.walls('bronze', [...offset(PODIUM, -.02)].reverse(), 10, 10.6, null, { keep: true }); 
  edges(PODIUM, (a, c, L, i) => { if (Math.min(a[0], c[0]) < -30 && L > 60 && Math.max(a[0], c[0]) < 5) return; if (NOTCH.includes(a) && NOTCH.includes(c)) return; k.grid('lobby', a, c, .8, 8.8, Math.round(L / (near ? 3 : 9)), near ? 2 : 1, { fu: .88, fv: .9, by, u0: .6, u1: L - .6 }); });
  if (near) for (let i = 0; i < 6; i++) k.within({ x: -20.6 + i * 5.1, z: 9 - i * 7.7, r: .594 }, () => k.block('steel', [-6, 10.9, 0], [10, 1.3, 1.6]));

  k.walls('slate', TOWER, 10, 184, null, { keep: true }); k.flat('roof', TOWER, 181.6); k.walls('slate', [...offset(TOWER, -.6)].reverse(), 181.6, 184, null, { keep: true }); k.flat('pale', TOWER, 184, true, [[...offset(TOWER, -.6)].reverse()]);
  if (!near) k.band('pale', TOWER, 181.3, 184, .25, { lid: true });
  edges(TOWER, (a, c, L) => {
    const n = Math.round((L - 1.6) / 1.62), far = Math.round(n / 3), o = { u0: .8, u1: L - .8, by }, bays = near ? n : far;
    const rows = (y0, count) => k.grid('glass', a, c, y0, y0 + count * PITCH, bays, near ? count : Math.round(count / 2), { ...o, fu: .8, fv: near ? .46 : .5 });
    rows(62.2, 28); rows(12.6, 10);
    const strip = (mat, y0, y1, fu = .84) => k.grid(mat, a, c, y0, y1, bays, 1, { ...o, fu, fv: 1 });
    strip('dark', 49.7, 51.2); strip('dark', 165.4, 167.2); strip('dark', 168.4, 172); strip('dark', 179.4, 181); if (near) strip('pale', 181.3, 183.9, .8);
    const d = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], N = [d[1], -d[0]], r = Math.atan2(d[1], d[0]);
    if (near) for (let i = 1; i < n; i++) { const u = .8 + (L - 1.6) * i / n; k.within({ x: a[0] + d[0] * u, z: a[1] + d[1] * u, r }, () => k.block('steel', [0, 97, -.16], [.16, 174, .32], { skip: 'sb' })); }
    k.within({ x: a[0], z: a[1], r }, () => k.block('dark', [0, 92, 0], [1.1, 184, 1.1], { skip: 'b' }));
    if (Math.min(a[0], c[0]) > 7.5) { // the boulevard front: a dark lobby between black piers
      const m = near ? 7 : 4; k.wall('dark', a, c, 0, 10, Array.from({ length: m }, (_, i) => ({ u: .8 + (L - 1.6) * (i + .5) / m, w: (L - 1.6) / m - .9, y0: .3, y1: 7.8, depth: 1.3, glass: 'lobby' })));
    }
  });
  k.within({ x: 7.5, z: 5.5, r: .594 }, () => { k.block('roof', [0, 183.4, 2], [13, 3.6, 24]); if (near) for (let i = 0; i < 4; i++) k.block('steel', [0, 185.6, -6 + i * 4.6], [5, .8, 3.4]); });
  return k.finish();
}
