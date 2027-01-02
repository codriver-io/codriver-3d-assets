// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, outward } from './tour-thiers-nancy-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs along the slabs towards south-south-east, -Z faces east-north-east. y = 0 is the street.
// Three staggered slabs (53, 76 and 87.5 m): dark glass in a white grid on the long faces, blank stone ends.
const LOW = 5.3, N = 53, M = 76, S = 87.5, FLOOR = 3.15;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k;
  k.within({ x: SPEC.corner[0], z: SPEC.corner[1], r: SPEC.turnDeg * Math.PI / 180 }, () => {
    // Curtain wall from a to b between y0 and y1: the white grid is the wall, every pane a shallow opening.
    const curtain = (a, b, y0, y1) => {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), step = near ? FLOOR : FLOOR * 2, n = Math.max(1, Math.round(L / (near ? 1.6 : 3.2))), bay = L / n;
      const rows = Math.max(1, Math.round((y1 - y0) / step)), h = (y1 - y0) / rows;
      for (let j = 0; j < rows; j++) {
        const y = y0 + j * h;
        k.wall('frame', a, b, y, y + h, Array.from({ length: n }, (_, i) => ({ u: (i + .5) * bay, w: bay - (near ? .16 : .4), y0: y + (near ? .22 : .7), y1: y + h - (near ? .06 : .2), depth: .12, glass: (Math.floor(Math.abs(Math.sin(j * 91.7 + i * 47.3 + a[0] * 13 + a[1]) * 1000)) % 100) < 9 ? 'glow' : 'glass' })));
      }
    };
    // Blank stone end, with fine floor joints.
    const end = (a, b, y0, y1) => {
      k.wall('stone', a, b, y0, y1);
      if (near) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / L, nz = -(b[0] - a[0]) / L; for (let y = y0 + FLOOR * 2; y < y1 - 2; y += FLOOR * 2) k.quad('joint', [a[0] + nx * .12, y, a[1] + nz * .12], [b[0] + nx * .12, y, b[1] + nz * .12], [b[0] + nx * .12, y + .14, b[1] + nz * .12], [a[0] + nx * .12, y + .14, a[1] + nz * .12], [nx, 0, nz]); }
    };
    // North slab.
    curtain([-25, -17], [-15, -17], LOW, N); curtain([-15, -13.8], [-8.2, -13.8], LOW, N); curtain([-25, 6.5], [-20, 6.5], LOW, N); curtain([-20, 6.5], [-25, 6.5], N, N);
    end([-15, -17], [-15, -13.8], LOW, N); end([-8.2, -13.8], [-8.2, -.6], LOW, N); end([-25, 6.5], [-25, -17], 0, N);
    k.wall('dark', [-25, -17], [-15, -17], 0, LOW); k.wall('dark', [-25, 6.5], [-24.5, 6.5], 0, LOW);
    // Middle slab.
    curtain([-20, -.6], [-8.2, -.6], N, M); curtain([-8.2, -.6], [11, -.6], LOW, M); curtain([-2, 14.7], [-20, 14.7], LOW, M);
    end([11, -.6], [11, 6.6], LOW, M); end([-20, 14.7], [-20, 6.5], LOW, M); end([-20, 6.5], [-20, -.6], N, M);
    // South slab, the tallest.
    curtain([-2, 6.6], [11, 6.6], M, S); curtain([11, 6.6], [23, 6.6], LOW, S); curtain([23, 22.6], [-2, 22.6], LOW, S);
    end([23, 6.6], [23, 22.6], 0, S); end([-2, 22.6], [-2, 14.7], 0, S); end([-2, 14.7], [-2, 6.6], M, S);
    for (const [a, b] of [[[23, 22.6], [-2, 22.6]], [[-2, 14.7], [-20, 14.7]]]) k.wall('dark', a, b, 0, LOW);
    k.wall('dark', [11, 6.6], [23, 6.6], 0, LOW); k.wall('dark', [-20, 14.7], [-20, 6.5], 0, LOW);
    // Roofs, parapets, plant rooms and masts.
    const slab = (ring, top) => { const r = outward(ring); k.flat('roof', r, top); k.band('stone', r, top - .1, top + 1.1, .2); };
    slab([[-25, -17], [-15, -17], [-15, -13.8], [-8.2, -13.8], [-8.2, -.6], [-20, -.6], [-20, 6.5], [-25, 6.5]], N);
    slab([[-20, -.6], [11, -.6], [11, 6.6], [-2, 6.6], [-2, 14.7], [-20, 14.7]], M);
    slab([[-2, 6.6], [23, 6.6], [23, 22.6], [-2, 22.6]], S);
    for (const [x, y, z, w, h, d] of [[-17, N, -9, 9, 2.6, 6], [-9, M, 6, 10, 3, 6], [9, S, 14.5, 12, 3.2, 8]]) k.block('roof', [x, y + h / 2, z], [w, h, d], { skip: 'b' });
    for (const [x, z, y0, y1] of [[4, 12, S, S + 9], [8, 17, S + 3, S + 8], [12, 12, S + 3, S + 7], [15, 18, S, S + 6.5], [1, 18, S, S + 5], [-8, 6, M + 3, M + 8], [-19, -8, N + 2.6, N + 6]]) { k.tube('metal', [x, y0, z], [x, y1, z], .2, .12, near ? 6 : 3); if (near) for (const s of [-1, 1]) k.block('metal', [x + s * .5, y1 - 1.2, z], [.3, 1.8, .3]); }
    // Low podium: the gallery on the east, a small wing on the west.
    const podium = (pts, skip) => { const r = outward(pts); r.forEach((a, i) => { const b = r[(i + 1) % r.length]; if (skip(a, b)) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / (near ? 2.4 : 4.8))); k.wall('dark', a, b, 0, LOW - .6, L > 1.5 ? bays(n, .2, L - .2, { w: (L - .4) / n - .25, y0: .4, y1: 3.6, depth: .2, glass: 'glass' }) : []); k.wall('frame', a, b, LOW - .6, LOW); }); k.flat('roof', r, LOW); k.band('frame', r, LOW, LOW + .35, .1); };
    podium([[-24.5, -19], [1.7, -19.7], [1.7, -24.2], [22.4, -24.7], [23, 6.6], [11, 6.6], [11, -.6], [-8.2, -.6], [-8.2, -13.8], [-15, -13.8], [-15, -17], [-24.5, -17]], (a, b) => (a[1] === -.6 && b[1] === -.6) || (a[1] === 6.6 && b[1] === 6.6) || (a[0] === 11 && b[0] === 11) || (a[0] === -8.2 && b[0] === -8.2) || (a[0] === -15 && b[0] === -15) || (a[1] === -13.8 && b[1] === -13.8) || (a[1] === -17 && b[1] === -17));
    podium([[-24.5, 6.5], [-20, 6.5], [-20, 14.7], [-2, 14.7], [-2, 22.8], [-24.2, 23.2]], (a, b) => (a[1] === 14.7 && b[1] === 14.7) || (a[0] === -2 && b[0] === -2) || (a[0] === -20 && b[0] === -20) || (a[1] === 6.5 && b[1] === 6.5));
    if (near) for (let x = -5; x <= 18; x += 5.5) for (let z = -18; z <= -6; z += 5.5) if (x > 0 || z < -15 || x > -6) k.block('frame', [x, LOW + .3, z], [1.8, .6, 1.8], { skip: 'b' });
    // Hotel and office entrance canopy on the south front.
    k.block('frame', [24.6, 4.3, 14.6], [3.2, .45, 14], { skip: '' });
  });
  return k.finish();
}
