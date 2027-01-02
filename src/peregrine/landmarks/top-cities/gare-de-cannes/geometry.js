// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './gare-de-cannes-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +Z is the forecourt (place de la Gare), -Z the covered tracks. y = 0 is the forecourt.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { dark: 'deep', pave: 'roof' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const W = -48.4, M = 8, E = 30.4, F = 9.2, R = 4.2, N = -6.6, LO = 4.5, SOF = 5.1, HI = 10.15, bars = (x0, x1, y0, y1, z, pitch) => { const n = Math.round((x1 - x0) / pitch), s = near ? 1 : 3; for (let i = 0; i <= n; i += s) k.block('frame', [x0 + (x1 - x0) * i / n, (y0 + y1) / 2, z], [.12, y1 - y0, .22], { skip: 'tb' }); };
    // Closed ends, back wall and roof of the long white box. The roof is measured at 9.35 m; it is drawn at 10.15 so that the map's 10 m block over the tracks does not lie on it.
    k.wall('white', [E, N], [E, F], SOF, HI); k.wall('white', [E, N], [E, R], 0, SOF); k.wall('white', [W, N], [E, N], 0, HI); k.flat('rust', [[W, N], [-21.5, N], [-21.5, F], [W, F]], HI); k.flat('roof', [[-21.5, N], [E, N], [E, F], [-21.5, F]], HI); k.block('white', [(W + E) / 2, HI + .15, F - .2], [E - W - .04, .3, .4], { skip: 'b' });
    // West gable: the white wing wall sweeps from the ground out to the front of the upper floor.
    k.poly('white', [[W, 0, N], [W, 0, R + 1], [W, SOF - .4, F], [W, HI, F], [W, HI, N]], [-1, 0, 0]); k.poly('white', [[W + .6, 0, R], [W + .6, 0, R + 1], [W + .6, LO, F - .3], [W + .6, LO, R]], [1, 0, 0]); k.quad('white', [W, 0, R + 1], [W + .6, 0, R + 1], [W + .6, SOF - .4, F], [W, SOF - .4, F], [0, -.3, 1]);
    // Recessed glazed hall under the overhang.
    k.quad('deep', [W + .6, .25, R], [E, .25, R], [E, LO, R], [W + .6, LO, R], [0, 0, 1]); k.wall('dark', [E, R], [W + .6, R], 0, .25); bars(W + .7, E - .1, .25, LO, R + .1, 3.1); k.quad('white', [W + .3, LO, F], [E, LO, F], [E, LO, R], [W + .3, LO, R], [0, -1, 0]);
    // Upper front: fascia, glass wall, roof edge; the last third is an open terrace behind a glass rail.
    k.wall('white', [E, F], [W, F], LO, SOF); k.wall('white', [E, F], [W, F], 8.85, HI); for (const x of [W + .3, M, E - .3]) k.block('white', [x, 6.97, F - .35], [.6, 3.76, .7], { skip: 'tb' });
    k.quad('glass', [W + .6, SOF, F - .4], [M - .3, SOF, F - .4], [M - .3, 8.85, F - .4], [W + .6, 8.85, F - .4], [0, 0, 1]); bars(W + .8, M - .5, SOF, 8.85, F - .3, 1.65); if (near) k.block('frame', [(W + M) / 2, 6.35, F - .32], [M - W - 1.4, .1, .12], { skip: 'ew' });
    k.quad('white', [W + .3, SOF, F - .4], [M, SOF, F - .4], [M, SOF, F], [W + .3, SOF, F], [0, 1, 0]); k.quad('white', [W + .3, 8.85, F], [E, 8.85, F], [E, 8.85, F - 4.5], [W + .3, 8.85, F - 4.5], [0, -1, 0]);
    k.flat('pave', [[M + .3, F - 4.5], [E, F - 4.5], [E, F], [M + .3, F]], SOF); k.quad('glass', [M + .3, SOF, F - 4.5], [E - .6, SOF, F - 4.5], [E - .6, 8.85, F - 4.5], [M + .3, 8.85, F - 4.5], [0, 0, 1]); bars(M + .5, E - .8, SOF, 8.85, F - 4.4, 3.2); k.quad('rail', [M + .3, SOF, F - .1], [E - .6, SOF, F - .1], [E - .6, 6.2, F - .1], [M + .3, 6.2, F - .1], [0, 0, 1]); k.quad('white', [E - .6, SOF, F - 4.5], [E - .6, SOF, F], [E - .6, 8.85, F], [E - .6, 8.85, F - 4.5], [-1, 0, 0]); k.quad('white', [M + .3, SOF, F], [M + .3, SOF, F - 4.5], [M + .3, 8.85, F - 4.5], [M + .3, 8.85, F], [1, 0, 0]);
    // Parapet of the car park level behind, seen over the roof.
    k.block('white', [-1, 9.7, -7.9], [42, 2.2, 2.4], { skip: 'b' }); if (near) for (const [x, z, w, d] of [[-36, 1, 5, 2.4], [-14, -1, 3.4, 2.6], [16, 0, 4.2, 2]]) k.block('frame', [x, HI + .5, z], [w, 1, d], { skip: 'b' });
    // Low wing to the west.
    k.prism('white', rect(11.4, 13.6, W - 5.7, 0), 0, 5.6, { cap: 'roof', skip: [1] }); if (near) for (const x of [-9, -5.6, -2.4]) for (const z of [-3.4, 1.4]) k.block('frame', [W + x, 6, z], [2, .8, 3], { skip: 'b' });
    // East terrace above the bus office, framed by a long white portal beam.
    const P0 = 41.2, P1 = 74, PF = 6.4; k.prism('white', rect(P1 - P0, PF - N, (P0 + P1) / 2, (PF + N) / 2), 0, LO, { cap: 'pave' }); k.quad('glass', [P0 + 1.2, .3, PF + .1], [P1 - 1, .3, PF + .1], [P1 - 1, 3.4, PF + .1], [P0 + 1.2, 3.4, PF + .1], [0, 0, 1]); bars(P0 + 1.3, P1 - 1.1, .3, 3.4, PF + .18, 3.2);
    k.block('white', [(P0 + 61) / 2, 9.15, 4.6], [61 - P0, .9, 2.6]); k.block('white', [P0 + .7, 6.6, 4.6], [1.4, 4.2, 2.6], { skip: 'tb' }); k.block('white', [60.4, 6.6, 4.6], [1.2, 4.2, 2.6], { skip: 'tb' }); k.block('white', [67.8, 10.65, 5.9], [12, .9, 2.2], { skip: '' }); for (const x of [62.3, 73.3]) k.block('white', [x, 7.35, 5.9], [1, 5.7, 2.2], { skip: 'tb' }); k.block('white', [66.5, 6.65, -4.6], [15, 4.3, 3.9], { skip: 'b' }); k.quad('glass', [60, LO + .4, -2.56], [73, LO + .4, -2.56], [73, 7.9, -2.56], [60, 7.9, -2.56], [0, 0, 1]);
    for (const [x0, x1] of [[P0 + 1.5, 59.7]]) k.quad('rail', [x0, LO, PF - .15], [x1, LO, PF - .15], [x1, 5.6, PF - .15], [x0, 5.6, PF - .15], [0, 0, 1]), k.quad('rail', [x0, LO, PF - .17], [x1, LO, PF - .17], [x1, 5.6, PF - .17], [x0, 5.6, PF - .17], [0, 0, -1]);
    // Open stair and escalator between the two parts, up to the terrace.
    { const n = near ? 14 : 5; for (let i = 0; i < n; i++) { const y = LO * (i + 1) / n, z = 3 - i * 8 / n; k.block('pave', [35.8, y / 2, (z + N) / 2], [10.6, y, z - N], { skip: 'bnew' }); } k.wall('white', [30.5, N], [40.5, N], 0, LO); k.block('white', [30.75, 3, -1.6], [.5, 6, 10], { skip: 'b' }); k.block('white', [40.95, 3, -1.6], [.5, 6, 10], { skip: 'b' }); }
  });
  return k.finish();
}
