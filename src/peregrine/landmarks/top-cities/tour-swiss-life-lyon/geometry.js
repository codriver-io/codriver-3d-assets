// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect } from './tour-swiss-life-lyon-parts.js';
import { SPEC, PALETTES } from './config.js';

const hash = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
// Mirror-glass shaft: twenty floors over a tall hall, each front split by a dark re-entrant joint with a pale rib in it.
export const W = 34.2, D = 29, HALL = 5, FLOOR = 3.65, LEVELS = 20, TOP = HALL + FLOOR * LEVELS, CROWN = 81.2, SLOT = 1.35, DEEP = 1.7;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rib: 'steel', plant: 'roof', frame: 'steel' } }), { near } = k;
  k.within({ r: -7.4 * Math.PI / 180 }, () => {
    [[W, D, 0], [D, W, Math.PI / 2], [W, D, Math.PI], [D, W, -Math.PI / 2]].forEach(([w, d, r], side) => k.within({ r }, () => {
      const z = -d / 2, up = [0, 0, -1], pane = (mat, a, b, y0, y1) => k.quad(mat, [a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z], up);
      for (const s of [-1, 1]) {
        const a = s < 0 ? -w / 2 : SLOT, b = s < 0 ? -SLOT : w / 2, L = b - a, n = near ? Math.round(L / 2.65) : 6, m = LEVELS, bw = near ? 0 : .3, bh = near ? 0 : .4;
        for (let i = 0; i < n; i++) for (let f = 0; f < m; f++) { const h = hash(side * 911 + (s + 1) * 77 + i * 13 + f * 37), y = (j) => HALL + (TOP - HALL) * j / m; pane(h < .05 ? 'lit' : h < .45 ? 'glass' : 'sky', a + L * i / n, a + L * (i + 1) / n - bw, y(f), y(f + 1) - bh); }
        // From far the frame is part of the skin: broad floor lines and uprights between the panes.
        if (!near) { for (let f = 0; f < m; f++) pane('frame', a, b, HALL + FLOOR * (f + 1) - bh, HALL + FLOOR * (f + 1)); for (let i = 0; i < n; i++) for (let f = 0; f < m; f++) pane('frame', a + L * (i + 1) / n - bw, a + L * (i + 1) / n, HALL + FLOOR * f, HALL + FLOOR * (f + 1) - bh); }
        // Hall floor: darker glazing set back behind the posts, under the mirror skin.
        k.quad('hall', [a, 0, z + 1.2], [b, 0, z + 1.2], [b, HALL, z + 1.2], [a, HALL, z + 1.2], up); k.quad('steel', [a, HALL, z], [b, HALL, z], [b, HALL, z + 1.2], [a, HALL, z + 1.2], [0, -1, 0]);
        for (let i = 0; i <= (near ? 4 : 2); i++) k.block('steel', [a + .45 + (L - .9) * i / (near ? 4 : 2), HALL / 2, z + .4], [.8, HALL, .75], { skip: 'tb' });
        if (near) { for (let f = 0; f <= LEVELS; f++) k.block('frame', [(a + b) / 2, HALL + f * FLOOR, z - .07], [L, .22, .14], { skip: 's' }); for (let i = 0; i <= n; i++) k.block('frame', [a + .08 + (L - .16) * i / n, (HALL + TOP) / 2, z - .07], [.16, TOP - HALL, .14], { skip: 'stb' }); }
        k.quad('steel', [a, TOP, z], [b, TOP, z], [b, TOP + .9, z], [a, TOP + .9, z], up); k.quad('steel', [a, TOP + .9, z], [b, TOP + .9, z], [b, TOP + .9, z + .5], [a, TOP + .9, z + .5], [0, 1, 0]); k.quad('steel', [a, TOP, z + .5], [b, TOP, z + .5], [b, TOP + .9, z + .5], [a, TOP + .9, z + .5], [0, 0, 1]);
        k.quad('joint', [s * SLOT, 0, z], [s * SLOT, 0, z + DEEP], [s * SLOT, TOP + .9, z + DEEP], [s * SLOT, TOP + .9, z], [-s, 0, 0]);
      }
      // The re-entrant joint and its rib, from the street to the roof.
      k.quad('joint', [-SLOT, 0, z + DEEP], [SLOT, 0, z + DEEP], [SLOT, TOP, z + DEEP], [-SLOT, TOP, z + DEEP], up); k.block('rib', [0, TOP / 2, z + DEEP - .5], [.95, TOP, 1], { skip: 'sb' });
      if (near) for (let f = 1; f <= LEVELS; f++) k.block('frame', [0, HALL + f * FLOOR, z + DEEP - 1.07], [.95, .16, .14], { skip: 's' });
    }));
    // Roof: a gutter behind the parapet, then four raised slabs divided by the cross of the joints.
    k.flat('roof', rect(W - .9, D - .9), TOP - .1);
    for (const x of [-1, 1]) for (const z of [-1, 1]) k.prism('steel', rect(W / 2 - 3.2, D / 2 - 3.2, x * (W / 4 + .1), z * (D / 4 + .1)), TOP - .1, TOP + 2, { cap: 'roof' });
    k.block('plant', [0, TOP + 1.65, 0], [6.4, 3.5, 5]); if (near) { k.block('plant', [-9, TOP + 2.4, 5.4], [2.4, .9, 1.6]); k.block('plant', [8.6, TOP + 2.4, -5.6], [3, .9, 1.6]); }
    k.lathe('steel', 1.4, .6, [[.09, TOP + 3.4], [.05, CROWN + 3.2]], near ? 5 : 3); k.lathe('steel', -1.5, -.8, [[.07, TOP + 3.4], [.04, CROWN + 1.6]], near ? 5 : 3);
    // Street entrances at the feet of the north and south joints.
    k.block('steel', [0, 3.75, D / 2 + 1.6], [8.2, .5, 4.6], { skip: '' }); k.walls('hall', rect(7, 3, 0, D / 2 + 1.5), 0, 3.5, null, { skip: [] });
    k.block('steel', [0, 3.75, -D / 2 - 1.1], [5.2, .5, 2.6], { skip: '' }); for (const x of [-2.2, 2.2]) k.block('steel', [x, 1.75, -D / 2 - 2], [.3, 3.5, .3], { skip: 'tb' });
  });
  return k.finish();
}
