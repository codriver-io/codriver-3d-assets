// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './aeroport-caen-carpiquet-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out along the vault: X runs along its span to the south-east, -Z faces the car park.
export const FRAME = { x: -26, z: -24, r: 35 * Math.PI / 180 };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
// Measured crown line of the single curved roof, and its two bowed eaves.
const ARC = [[-35, 4.35], [-32, 4.95], [-30, 5.4], [-26, 6.75], [-22, 8.1], [-18, 9.05], [-14, 9.9], [-10, 10.55], [-6, 11], [-2, 11.25], [2, 11.4], [6, 11.25], [10, 10.95], [14, 10.4], [18, 9.75], [22, 8.9], [26, 7.75], [30, 6.4], [33.5, 5], [36.6, 4]];
const rise = (x) => { for (let i = 1; i < ARC.length; i++) if (x <= ARC[i][0]) { const [a, b] = [ARC[i - 1], ARC[i]], t = Math.max(0, (x - a[0]) / (b[0] - a[0])); return a[1] + (b[1] - a[1]) * t; } return ARC.at(-1)[1]; };
const north = (x) => -20.3 + 4.4 * ((x - 2) / 35) ** 2, south = (x) => 19.8 - 3.4 * ((x - 2) / 35) ** 2;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { steel: 'frame', soffit: 'edge' } }), { near } = k;
  k.within(FRAME, () => {
    const X0 = -35, X1 = 36.6, n = near ? 26 : 10, xs = Array.from({ length: n + 1 }, (_, i) => X0 + (X1 - X0) * i / n), T = .55;
    k.surface('roof', (u, v) => { const x = X0 + (X1 - X0) * u; return [x, rise(x), north(x) + (south(x) - north(x)) * v]; }, n, 1, { side: -1 });
    const wallN = (x) => north(x) + 4.2, wallS = (x) => south(x) - 3;
    for (let i = 0; i < n; i++) {
      const a = xs[i], c = xs[i + 1], ya = rise(a), yc = rise(c);
      k.quad('edge', [a, ya - T, north(a)], [c, yc - T, north(c)], [c, yc, north(c)], [a, ya, north(a)], [0, 0, -1]); k.quad('edge', [a, ya - T, south(a)], [c, yc - T, south(c)], [c, yc, south(c)], [a, ya, south(a)], [0, 0, 1]);
      k.quad('soffit', [a, ya - T, north(a)], [c, yc - T, north(c)], [c, yc - T, wallN(c)], [a, ya - T, wallN(a)], [0, -1, 0]); k.quad('soffit', [a, ya - T, south(a)], [c, yc - T, south(c)], [c, yc - T, wallS(c)], [a, ya - T, wallS(a)], [0, -1, 0]);
    }
    for (const [x, s] of [[X0, -1], [X1, 1]]) k.quad('edge', [x, rise(x) - T, north(x)], [x, rise(x) - T, south(x)], [x, rise(x), south(x)], [x, rise(x), north(x)], [s, 0, 0]);
    if (near) for (let x = -30; x <= 33; x += 3.5) { const y = rise(x) - T - .12; k.block('steel', [x, y, (north(x) + wallN(x)) / 2 + .1], [.16, .3, 4], { skip: 't' }); }
    // Glazed fronts under the roof, closed by pale panelled walls that lean out at both ends.
    const facade = (at, dir, g0, g1, e0, e1) => {
      const cols = near ? 16 : 6, U = Array.from({ length: cols + 1 }, (_, i) => g0 + (g1 - g0) * i / cols), q = (m, a, c, a0, a1, c0, c1, d = 0) => k.quad(m, [a, a0, at(a) + dir * d], [c, c0, at(c) + dir * d], [c, c1, at(c) + dir * d], [a, a1, at(a) + dir * d], [0, 0, dir]);
      const top = (x) => rise(x) - T;
      for (let i = 0; i < cols; i++) {
        const a = U[i], c = U[i + 1]; q('glass', a, c, .45, top(a), .45, top(c)); q('panel', a, c, -.6, .45, -.6, .45);
        if (near || i) q('frame', a - (near ? .07 : .2), a + (near ? .07 : .2), .45, top(a), .45, top(a), .14);
        for (const y of near ? [2.9, 4.6, 6.3, 8, 9.7] : [4.6, 8]) if (Math.min(top(a), top(c)) > y + .15) q('frame', a, c, y - .06, y + .06, y - .06, y + .06, .15);
        q(near ? 'frame' : 'panel', a, c, 3.05, 3.65, 3.05, 3.65, .13);
      }
      for (const [a, c, lean] of [[e0, g0, -1], [g1, e1, 1]]) { const p = lean < 0 ? a + 2.6 : a, r = lean < 0 ? c : c - 2.6; k.poly('panel', lean < 0 ? [[p, -.6, at(p)], [c, -.6, at(c)], [c, top(c), at(c)], [a, top(a), at(a)]] : [[a, -.6, at(a)], [r, -.6, at(r)], [c, top(c), at(c)], [a, top(a), at(a)]], [0, 0, dir]); }
      if (near) for (const x of [-13, 9]) { q('dark', x, x + 3.4, .05, 2.7, .05, 2.7, .2); q('frame', x + 1.62, x + 1.78, .05, 2.7, .05, 2.7, .28); } else q('dark', -13, 13, .05, 2.4, .05, 2.4, .25);
    };
    facade(wallN, -1, -23, 23.5, -30.5, 31); facade(wallS, 1, -23, 23.5, -30.5, 31);
    for (const [x, s, back] of [[-28.6, -1, 0], [29.2, 1, 0]]) { const h = rise(x) - T, a = [x, wallN(x)], c = [x, wallS(x)]; k.wall('panel', s > 0 ? a : c, s > 0 ? c : a, -.6, h, near ? Array.from({ length: 5 }, (_, i) => ({ u: 3.4 + i * 6, w: 3.4, y0: .8, y1: 3, depth: .25, glass: 'dark', mull: 1 })) : []); }
    // Posts of the covered ends.
    if (near) for (const x of [-34.2, 35.8]) for (let z = -12; z <= 12; z += 4) k.block('steel', [x, (rise(x) - T - .6) / 2, z], [.22, rise(x) - T + .6, .22], { skip: 'tb' });
    // Entrance canopy: a thin tilted deck on raking struts, clear of the glass.
    const cz = (x) => wallN(x) - .3, L = 20, m = near ? 10 : 2, y0 = 5.05, y1 = 5.6, out = 6.4;
    for (let i = 0; i < m; i++) { const a = 1 - L + 2 * L * i / m, c = 1 - L + 2 * L * (i + 1) / m; k.quad('steel', [a, y0, cz(a)], [c, y0, cz(c)], [c, y1, cz(c) - out], [a, y1, cz(a) - out], [0, 1, 0]); k.quad('steel', [a, y0 - .45, cz(a)], [c, y0 - .45, cz(c)], [c, y1 - .45, cz(c) - out], [a, y1 - .45, cz(a) - out], [0, -1, 0]); k.quad('frame', [a, y1 - .45, cz(a) - out], [c, y1 - .45, cz(c) - out], [c, y1, cz(c) - out], [a, y1, cz(a) - out], [0, 0, -1]); }
    for (const [x, s] of [[1 - L, -1], [1 + L, 1]]) k.quad('frame', [x, y0 - .45, cz(x)], [x, y1 - .45, cz(x) - out], [x, y1, cz(x) - out], [x, y0, cz(x)], [s, 0, 0]);
    for (let i = 0; i < (near ? 7 : 3); i++) { const x = 1 - L + 1.5 + (2 * L - 3) * i / (near ? 6 : 2); k.bar('frame', [x, -.4, cz(x) - 2.6], [x, y1 - .5, cz(x) - out + 1], near ? .2 : .4); }
    // Low flat canopy to the north-west and the later box over the south-east end.
    k.prism('annex', box(-44, -34.6, -4.4, 14.4), 3.45, 3.85, { cap: 'annex' }); k.flat('soffit', box(-44, -34.6, -4.4, 14.4), 3.45, false);
    for (const x of near ? [-43.4, -39.2] : [-43.4]) for (const z of [-3.6, 5, 13.6]) k.block('steel', [x, 1.45, z], [.25, 4.1, .25], { skip: 'tb' });
    k.prism('annex', box(24.6, 33.6, -14.6, 16.4), 4.6, 7.85, { cap: 'annex' });
  });
  return k.finish();
}
