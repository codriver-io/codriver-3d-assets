// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Hôtel Le Concorde: concrete slab whose Grande Allée end slopes to the street, dark ribbed cores, revolving restaurant on top.
import { masonry, rect, circle, bays } from './hotel-le-concorde-quebec-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame: X along the slab towards the Plains, +Z towards Place Montcalm; origin (-10, -22), turned 50.3°. */
export const WEST = -35, NECK = -13, EAST = 28, NORTH = -9.7, SOUTH = 11.5, TOP = 71.5;
export const DISC = [2.3, -3], FLOOR = 2.85, FIRST = 18.4;
const F = -2.2, NOSE = 26.5, KNEE = 52, SOLE = 17;
const slope = (x) => NOSE + (x - WEST) * (KNEE - NOSE) / (NECK - WEST);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { slab: 'stone', pale: 'stone' } }), { near } = k;
  const q = (mat, a, b, c, d, hint) => k.quad(mat, a, b, c, d, hint);
  /** Window: pale curtain glass over a dark grille. Bays are 4.5 m, storeys 2.85 m. */
  const cells = [];
  for (let i = 0; i < 14; i++) for (let j = 0; j < 19; j++) { const x = EAST - 2.4 - 4.5 * i, y = FIRST + j * FLOOR, left = x - 1.5, w = left < WEST + .5 ? 0 : 3; if (w && y + 2.1 < (left > NECK ? TOP : slope(left)) - .5) cells.push([x, y]); }

  k.within({ x: -10, z: -22, r: 50.3 * Math.PI / 180 }, () => {
    // ---- Slab: the two long fronts with every window, the slope and the wall above it.
    const list = cells.map(([x, y]) => ({ u: x - WEST, w: 3, y0: y, y1: y + 2.1, depth: .4, glass: near ? null : 'window' })), L = EAST - WEST;
    k.wall('stone', [EAST, SOUTH], [WEST, SOUTH], SOLE, TOP, list, { left: true, top: [[L, NOSE], [EAST - NECK, KNEE], [EAST - NECK, 74.4], [EAST - 2, 74.4], [EAST - 2, TOP], [0, TOP]] });
    k.wall('stone', [WEST, NORTH], [EAST, NORTH], SOLE, TOP, list, { top: [[L, TOP], [NECK - WEST, TOP], [NECK - WEST, KNEE], [0, NOSE]] });
    if (near) for (const [z, s] of [[SOUTH - .4, 1], [NORTH + .4, -1]]) for (const [x, y] of cells) { q('window', [x - 1.5, y + .6, z], [x + 1.5, y + .6, z], [x + 1.5, y + 2.1, z], [x - 1.5, y + 2.1, z], [0, 0, s]); q('rib', [x - 1.5, y, z], [x + 1.5, y, z], [x + 1.5, y + .6, z], [x - 1.5, y + .6, z], [0, 0, s]); }
    k.flat('flat', rect(EAST - NECK, SOUTH - NORTH, (EAST + NECK) / 2, (SOUTH + NORTH) / 2), TOP); k.block('stone', [-5.5, 72.95, SOUTH - .3], [15, 2.9, .6], { skip: 'sb' }); k.wall('stone', [NECK, SOUTH], [NECK, NORTH], KNEE - 2, TOP);
    k.flat('stone', rect(L, SOUTH - NORTH, (EAST + WEST) / 2, (SOUTH + NORTH) / 2), SOLE, false);
    // Stepped slope, cut into dark glazing and concrete, with a taller core in the middle.
    const [m0, m1] = [-3.4, 5.1], N = 9, dx = (NECK - WEST) / N;
    for (const [z0, z1] of [[NORTH, m0], [m1, SOUTH]]) { for (let i = 0; i < N; i++) for (const [a, b, mat] of [[0, .34, 'stone'], [.34, 1, 'rib']]) { const x0 = WEST + (i + a) * dx, x1 = WEST + (i + b) * dx; q(mat, [x0, slope(x0), z0], [x1, slope(x1), z0], [x1, slope(x1), z1], [x0, slope(x0), z1], [-1, 1, 0]); } k.wall('stone', [WEST, z1], [WEST, z0], SOLE, NOSE); if (near) k.block('rib', [WEST - .12, (SOLE + NOSE) / 2, z0 === NORTH ? z0 + .5 : z1 - .5], [.24, NOSE - SOLE, 1], { skip: 'e' }); }
    { const x0 = WEST - 1.8, x1 = NECK - 1.6, y0 = 29.5, y1 = 56.5; q('rust', [x0, y0, m0], [x1, y1, m0], [x1, y1, m1], [x0, y0, m1], [-1, 1, 0]); for (const [z, s] of [[m0, -1], [m1, 1]]) k.poly('stone', [[x0, SOLE, z], [WEST, SOLE, z], [NECK, KNEE - 1, z], [NECK, 70, z], [x1, 70, z], [x1, y1, z], [x0, y0, z]], [0, 0, s], [[0, 1, 6], [1, 2, 5], [1, 5, 6], [2, 3, 4], [2, 4, 5]]);
      k.wall('rib', [x0, m1], [x0, m0], SOLE, y0); k.quad('stone', [x1, y1, m0], [x1, y1, m1], [x1, 70, m1], [x1, 70, m0], [-1, 0, 0]); k.flat('stone', rect(1.6, m1 - m0, x1 + .8, (m0 + m1) / 2), 70); k.flat('rib', rect(1.8, m1 - m0, x0 + .9, (m0 + m1) / 2), SOLE, false); k.block('rib', [x1 - .2, 63.4, .85], [.4, 12.6, 3], { skip: 'eb' }); }
    // End towards the Plains: two dark ribbed cores with a glazed slot, stone shoulders with small windows.
    k.wall('stone', [EAST, NORTH], [EAST, SOUTH], SOLE, TOP, Array.from({ length: 9 }, (_, i) => [1.2, SOUTH - NORTH - 1.2].map((u) => ({ u, w: .9, y0: 20 + i * 5.7, y1: 22 + i * 5.7, depth: .3, glass: 'window' }))).flat());
    for (const [z0, z1] of [[-4.7, -.1], [1.7, 6.4]]) { const c = (z0 + z1) / 2, w = z1 - z0; k.block('rib', [EAST + 1.2, 46.2, c], [2.4, 56.4, w], { skip: 'w' }); if (near) { for (let z = z0 + .3; z < z1; z += .55) k.block('rib', [EAST + 2.48, 46.2, z], [.16, 56.4, .22], { skip: 'wb' }); for (let y = 27; y < 72; y += 8.55) k.block('stone', [EAST + 2.44, y, c], [.1, .12, w], { skip: 'w' }); } }
    k.quad('window', [EAST + .9, 18, -.1], [EAST + .9, 18, 1.7], [EAST + .9, 73, 1.7], [EAST + .9, 73, -.1], [1, 0, 0]); k.flat('stone', rect(.9, 1.8, EAST + .45, .8), 73); if (near) for (let y = 19.4; y < 73; y += FLOOR) k.block('rib', [EAST + 1.05, y, .8], [.3, 1.3, 1.8], { skip: 'wns' });
    for (const z of [-5.6, 7.3]) k.block('stone', [EAST + .7, 45.5, z], [1.4, 55, 1.8], { skip: 'w' });
    // North front: projecting bay and the dark shaft under the restaurant.
    k.block('stone', [11, 45, NORTH - .7], [5.4, 56, 1.4], { skip: 's' }); k.block('rib', [6.9, 45.6, NORTH - 1.1], [2.8, 57.2, 2.2], { skip: 's' }); if (near) for (let j = 0; j < 18; j++) k.block('window', [9.2, FIRST + 1.4 + j * FLOOR, NORTH - 1.46], [1.2, 1.5, .16], { skip: 's' });

    // ---- Restaurant: stem, soffit, dark band, ring of glass, dark band, plant drum, masts.
    { const n = near ? 48 : 20, [x, z] = DISC; k.lathe('rib', x, z, [[7.8, TOP - 5], [7.8, 74]], n, { crisp: true }); k.lathe('rib', x, z, [[7.8, 74], [13.1, 76.6], [13.4, 77.1], [13.4, 79]], n, { crisp: true }); k.lathe('glass', x, z, [[13.2, 79], [13.2, 82.2]], n, { crisp: true }); k.lathe('rib', x, z, [[13.4, 82.2], [13.4, 85.5]], n, { crisp: true }); if (near) { k.flat('rib', circle(13.4, n, x, z), 82.2, false, [circle(13.2, n, x, z).reverse()]); k.flat('rib', circle(13.4, n, x, z), 79, true, [circle(13.2, n, x, z).reverse()]); }
      k.flat('flat', circle(13.4, n, x, z), 85.5, true, [circle(9.9, n, x, z).reverse()]); k.lathe('rib', x, z, [[9.9, 85.5], [9.9, 92.2]], n, { crisp: true }); k.flat('flat', circle(9.9, n, x, z), 92.2);
      if (near) { for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; k.block('rib', [x + 13.24 * Math.cos(t), 80.6, z + 13.24 * Math.sin(t)], [.2, 3.2, .16], { r: t, skip: 'bt' }); if (i % 2) k.block('stone', [x + 13.4 * Math.cos(t), 83.85, z + 13.4 * Math.sin(t)], [.12, 3.3, .08], { r: t, skip: 'bt' }); } k.lathe('pale', x, z, [[13.4, 85.3], [13.55, 85.3], [13.55, 85.7], [13.3, 85.7]], n, { crisp: true }); }
      for (const [a, b, h] of [[-9.6, 1, 101], [-3, -8, 98.5], [9.4, 2, SPEC.height + 9.6]]) k.lathe('pale', x + a, z + b, [[.14, 85.5], [.14, h - 4], [.05, h - 4], [.04, h]], near ? 5 : 3); }

    // ---- Podium: ribbed concrete over a recessed glass front.
    const base = (x0, x1, z0, z1, top, sides, foot = 4.6) => { const r = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2); r.forEach((p, i) => { if (!sides.includes(i)) return; const c = r[(i + 1) % 4], l = Math.hypot(c[0] - p[0], c[1] - p[1]); k.wall('stone', p, c, foot, top); if (near) k.within({ x: p[0], z: p[1], r: Math.atan2(c[1] - p[1], c[0] - p[0]) }, () => { for (let u = .45; u < l - .2; u += .9) k.block('slab', [u, (foot + top) / 2 - .4, -.12], [.4, top - foot - 3, .24], { skip: 's' }); }); }); k.flat('flat', r, top); if (foot > 0) { k.flat('slab', r, foot, false); const i = 2, g = rect(x1 - x0 - 2 * i, z1 - z0 - 2 * i, (x0 + x1) / 2, (z0 + z1) / 2); g.forEach((p, j) => { if (sides.includes(j)) k.wall('glass', p, g[(j + 1) % 4], F, foot); }); } };
    base(-41.5, -14.5, -20.2, 14.3, 12.9, [0, 1, 2, 3]); base(-30, 17, -20.2, NORTH, 16.3, [0, 3], 12.9); base(-14.5, 17, -20.2, NORTH, 12.9, [0]); base(17, 32.4, -20.2, 12.4, 17.3, [0, 1, 2, 3]);
    for (const [x, z] of [[-40.6, 13.4], [-40.6, 2], [-40.6, -9], [-40.6, -19.3], [-28, 13.4], [-16, 13.4]]) k.block('stone', [x, 1.2, z], [1.4, 6.8, 1.4], { skip: 'tb' });
    // Dark raked bay over the street door and the walls that carry the slab above the podium.
    k.block('rib', [-39.2, 12.3, 1], [6.4, 4.4, 12], { skip: 'ebt' }); q('rib', [-42.4, 14.5, -5], [-42.4, 14.5, 7], [-37, 17.6, 7], [-37, 17.6, -5], [-1, 1, 0]); for (const [z, s] of [[-5, -1], [7, 1]]) k.poly('stone', [[-42.4, 14.5, z], [-36, 14.5, z], [-36, 17.6, z], [-37, 17.6, z]], [0, 0, s]);
    k.block('rib', [-3.5, 14.9, .9], [60, 4.2, 17.6], { skip: 'bt' }); if (near) for (let i = 0; i < 5; i++) for (const [z, s] of [[SOUTH, 1], [NORTH, -1]]) { const x = -32.6 + i * 4.5; if (s < 0 && x > -30) continue; const a = z - s * 1.8, y = SOLE; for (const e of [-.5, .5]) k.poly('slab', [[x + e, 12.9, a], [x + e, 14, z - s * .4], [x + e, y, z], [x + e, y, a]], [e, 0, 0]); q('slab', [x - .5, 12.9, a], [x + .5, 12.9, a], [x + .5, 14, z - s * .4], [x - .5, 14, z - s * .4], [0, -1, s]); q('slab', [x - .5, 14, z - s * .4], [x + .5, 14, z - s * .4], [x + .5, y, z], [x - .5, y, z], [0, 0, s]); }
    // Place Montcalm side: deep frame of the lower floors with raking struts, low entrance canopy.
    k.wall('glass', [17, SOUTH - 1.4], [-14.5, SOUTH - 1.4], F, 13); for (let i = 0; i < 8; i++) { const x = -14 + i * 4.4; k.block('stone', [x, 7.4, SOUTH - .8], [.9, 19.2, 1.2], { skip: 'tbn' }); if (near && i < 7) for (const s of [-1, 1]) { const xm = x + 2.2, a = xm + s * 1.75, b = xm + s * .3; q('stone', [a - .35, 6.4, SOUTH - .5], [a + .35, 6.4, SOUTH - .5], [b + .35, 11, SOUTH - .5], [b - .35, 11, SOUTH - .5], [0, 0, 1]); } }
    k.block('stone', [1.25, 12.2, SOUTH - .8], [31.5, 1.6, 1.4], { skip: 'n' }); k.block('slab', [2, 5.7, 13.8], [25, .9, 5.4], { skip: '' }); for (const x of [-9.6, -2, 6, 13.6]) k.block('stone', [x, 1.5, 15.7], [.8, 7.5, .8], { skip: 'tb' });
    k.block('slab', [34, 5.6, -3], [3.4, .8, 26], { skip: 'w' });
  });
  return k.finish();
}
