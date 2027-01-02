// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic } from './aeroport-de-rennes-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t;
const at = (T, x) => { const s = Math.sign(T.at(-1)[0] - T[0][0]); for (let i = 1; i < T.length; i++) if ((T[i][0] - x) * s >= 0 || i === T.length - 1) return mix(T[i - 1][1], T[i][1], (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); };
// Roof levels measured along the airside and the road edge of the western hall; the eastern one mirrors it.
const AIR = [[62.6, 9], [56, 9.9], [50, 10.55], [45, 11], [40, 11.4], [35, 11.85], [30, 12.1], [25, 12.35], [17, 12.45]], ROAD = [[62.6, 7.4], [56, 8.4], [50, 9.45], [45, 10.3], [40, 11.05], [35, 11.5], [30, 11.9], [25, 12.25], [17, 12.45]];
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { frame: 'white', concrete: 'roof', blind: 'glass' } }), { near } = k, q = classic(k, { trim: 'white' });
  k.within({ r: 11.6 * DEG }, () => {
    for (const s of [-1, 1]) {
      const y = (u, z) => { const t = Math.min(1, Math.max(0, (z - 1) / 13)); return mix(at(AIR, u), at(ROAD, u), t); };
      const U = near ? [62.6, 58, 53, 48, 43, 38, 33, 28, 22.5, 17] : [62.6, 53, 43, 33, 25, 17], Z = near ? [-22.4, -14, -6, 1, 5.3, 9.6, 14, 23.4] : [-22.4, 1, 14, 23.4], p = (u, z, d = 0) => [s * u, y(u, z) - d, z];
      // Broad metal roof bowed along its length, over a deep white edge.
      for (let i = 0; i < U.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) { const g = (u, z) => { const e = .5; return [-(y(u + e, z) - y(u - e, z)) * s, 1, -(y(u, z + e) - y(u, z - e))]; }; k.smooth('roof', [p(U[i], Z[j]), p(U[i + 1], Z[j]), p(U[i + 1], Z[j + 1]), p(U[i], Z[j + 1])], [g(U[i], Z[j]), g(U[i + 1], Z[j]), g(U[i + 1], Z[j + 1]), g(U[i], Z[j + 1])]); }
      for (let i = 0; i < U.length - 1; i++) for (const [z, d, zi] of [[-22.4, -1, -20.4], [23.4, 1, 20.2]]) { const a = U[i], c = U[i + 1]; k.quad('white', p(a, z), p(c, z), p(c, z, .95), p(a, z, .95), [0, 0, d]); k.quad('white', p(a, z, .95), p(c, z, .95), [s * c, y(c, z) - 1.35, zi], [s * a, y(a, z) - 1.35, zi], [0, -1, 0]); }
      for (const [u, d, ui] of [[62.6, 1, 61], [17, -1, 17.8]]) for (let j = 0; j < Z.length - 1; j++) { const a = Z[j], c = Z[j + 1]; k.quad('white', p(u, a), p(u, c), p(u, c, .95), p(u, a, .95), [s * d, 0, 0]); k.quad('white', p(u, a, .95), p(u, c, .95), [s * ui, y(u, c) - 1.35, c], [s * ui, y(u, a) - 1.35, a], [0, -1, 0]); }
      // Green glazing below, pale louvred clerestory above, on both long sides.
      const X0 = 17.8, X1 = 61, n = near ? 9 : 5;
      for (const [z, d] of [[-20.4, -1], [20.2, 1]]) for (let i = 0; i < n; i++) {
        const a = mix(X0, X1, i / n), c = mix(X0, X1, (i + 1) / n), ya = y(a, d * 23) - 1.35, yc = y(c, d * 23) - 1.35, lo = z + d * 1.1;
        k.quad('glass', [s * a, 0, lo], [s * c, 0, lo], [s * c, 4.5, lo], [s * a, 4.5, lo], [0, 0, d]); k.quad('louvre', [s * a, 4.8, z - d * .7], [s * c, 4.8, z - d * .7], [s * c, yc, z], [s * a, ya, z], [0, 0, d]);
        k.block('frame', [s * a, 2.25, lo + d * .1], [.22, 4.5, .22], { skip: 'bt' });
        if (near) for (let j = 1; j < 6; j++) { const f = j / 6, x = s * mix(a, c, f), y1 = mix(ya, yc, f) - .1; k.quad('frame', [x - .07, 4.9, z - d * .7 + d * .22], [x + .07, 4.9, z - d * .7 + d * .22], [x + .07, y1, z + d * .22], [x - .07, y1, z + d * .22], [0, 0, d]); }
        if (near) { for (const f of [1 / 3, 2 / 3]) k.block('frame', [s * mix(a, c, f), 2.25, lo + d * .06], [.1, 4.5, .12], { skip: d > 0 ? 'btn' : 'bts' }); k.block('frame', [s * (a + c) / 2, 2.6, lo + d * .06], [c - a, .1, .12], { skip: d > 0 ? 'ewn' : 'ews' }); q.beam('frame', [s * a, ya + .1, z + d * .25], [s * a, 4.8, z - d * .35], .24, .28); if (i % 2) q.beam('frame', [s * a, ya - .4, z + d * .2], [s * c, 5.2, z - d * .3], .12, .14); }
      }
      for (const d of [-1, 1]) { const z = d < 0 ? -20.4 : 20.2; k.block('white', [s * (X0 + X1) / 2, 4.65, z + d * .45], [X1 - X0 + .6, .32, 2.4], { skip: '' }); }
      // End walls.
      const Zs = near ? [-20.4, -12, -4, 1, 6, 11, 14, 20.2] : [-20.4, 1, 14, 20.2];
      for (const [u, d] of [[X1, 1], [X0, -1]]) for (let j = 0; j < Zs.length - 1; j++) { const a = Zs[j], c = Zs[j + 1], yy = u === X1 ? 62.6 : 17; k.quad(d > 0 ? 'glass' : 'white', [s * u, d > 0 ? 0 : 6.6, a], [s * u, d > 0 ? 0 : 6.6, c], [s * u, y(yy, c) - 1.35, c], [s * u, y(yy, a) - 1.35, a], [s * d, 0, 0]); if (near && d > 0) k.block('frame', [s * (u + .1), 3.6, a], [.2, 7.2, .2], { skip: 'bt' }); }
      if (near && s) for (const d of [-1, 1]) for (const x of [X0, X1]) { const z = d < 0 ? -20.4 : 20.2; k.quad('glass', [s * x, 0, z], [s * x, 0, z + d * 1.1], [s * x, 4.5, z + d * 1.1], [s * x, 4.5, z], [x === X1 ? s : -s, 0, 0]); }
      // Side glazing between the link and the hall fronts, then the canopy along the road.
      k.quad('glass', [s * X0, 0, 16.4], [s * X0, 0, 20.2], [s * X0, 6.6, 20.2], [s * X0, 6.6, 16.4], [-s, 0, 0]); k.block('roof', [s * 40, 4.62, 24.4], [48, .28, 5.6], { skip: '' }); for (let i = 0; i < (near ? 7 : 4); i++) k.block('frame', [s * mix(18.5, 61.5, i / (near ? 6 : 3)), 2.24, 26.4], [.2, 4.48, .2], { skip: 'bt' });
      if (near) for (let i = 0; i < 4; i++) k.block('blind', [s * (24 + i * 10), 1.35, 21.45], [2.6, 2.7, .16], { skip: 'nb' });
    }
    // Lower link between the halls.
    const LX = 17.8; k.block('roof', [0, 7.2, -2.1], [2 * LX, .5, 37.4], { skip: 'bew' });
    k.wall('glass', [-LX, -20.4], [LX, -20.4], 0, 6.95); k.wall('glass', [LX, 16.4], [-LX, 16.4], 0, 6.95);
    k.block('white', [0, 6.7, -21.1], [2 * LX, 1.6, 1.4], { skip: 'ew' }); k.block('white', [0, 3.55, -20.8], [2 * LX, .5, .8], { skip: 'ew' }); k.block('white', [0, 6.8, 17], [2 * LX, 1.3, 1.3], { skip: 'ew' }); k.block('white', [0, 3.6, 16.7], [2 * LX, .4, .6], { skip: 'ew' });
    for (let i = 0; i <= (near ? 14 : 5); i++) { const x = mix(-LX + .3, LX - .3, i / (near ? 14 : 5)); k.block('white', [x, 3.4, -20.55], [near ? .3 : .8, 6.8, .3], { skip: 'sbt' }); k.block('white', [x, 3.4, 16.55], [near ? .3 : .8, 6.8, .3], { skip: 'nbt' }); }
    for (const z of [-9, 1, 12]) { k.block('white', [-.5, 7.9, z], [26, 1, 3], { cap: 'glass' }); }
    if (near) for (const [x, z, w, d] of [[-9, -15, 3, 2.2], [8, 6.5, 2.4, 2.4], [2, -4, 2, 3]]) k.block('concrete', [x, 8, z], [w, 1.2, d]);
  });
  return k.finish();
}
