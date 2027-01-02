// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, offset, outward } from './cnit-la-defense-parts.js';
import { SPEC, PALETTES } from './config.js';

// The shell of 1958: three fluted sectors on three points. Measured on LiDAR, every half
// sector is a cylinder parallel to the ridge it meets, creased along the axis to its foot.
const TIPS = [[-122, 9], [53, -111], [68, 103]], C = [-1, .6], CROWN = 38.3, STEP = 20; // y = 0 is the parvis, 1.4 m over the site datum
const drop = (q) => 12.4 * (q / 53) ** 1.92;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// Curved glass aprons under the north-west and east arches (outer arcs of the mapped outlines).
const APRONS = [
  [[-78.4, -21.2], [-75.6, -30.7], [-70.5, -39.9], [-62.4, -50.8], [-52.4, -60.3], [-41.4, -68.1], [-29.7, -73.2], [-17.2, -76.6], [-4.4, -78], [3.4, -77]],
  [[56.3, -51.7], [62.7, -44.1], [69.6, -33.3], [74.6, -20.2], [77.3, -6.4], [77.7, 6.2], [76, 19.2], [72.6, 30.5], [68.8, 39.1], [63.4, 49]],
];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail), { near } = k, lobes = 9;
  const end = 53 * ((CROWN + .4) / 12.4) ** (1 / 1.92); // where the arch meets the ground
  TIPS.forEach((tip, i) => {
    for (const other of [TIPS[(i + 1) % 3], TIPS[(i + 2) % 3]]) {
      const mid = mix(tip, other, .5), half = Math.hypot(tip[0] - mid[0], tip[1] - mid[1]), axis = Math.hypot(tip[0] - C[0], tip[1] - C[1]);
      const span = Math.min(end, half * .985), E = (q) => mix(mid, tip, q / half), A = (q) => mix(C, tip, Math.min(1, q / half)), wide = (q) => Math.hypot(E(q)[0] - A(q)[0], E(q)[1] - A(q)[1]);
      const e = [(tip[0] - mid[0]) / half, (tip[1] - mid[1]) / half], c = [C[0] - mid[0], C[1] - mid[1]], inn = Math.hypot(...c), n = [-c[0] / inn, -c[1] / inn]; // n: out of the glass front
      for (let l = 0; l < lobes; l++) k.surface('shell', (u, v) => {
        const q = u * span, p = mix(E(q), A(q), (l + v) / lobes), swell = Math.min(1.15, wide(q) / lobes * .32) * 4 * v * (1 - v);
        return [p[0], CROWN - drop(q) + swell * (l + v < .5 ? .3 : 1), p[1]];
      }, near ? 14 : 7, near ? 4 : 2, { side: Math.sign(e[0] * c[1] - e[1] * c[0]) * -1 });
      // Rim of the shell over the glass, its soffit, and the glass front set back under it.
      const at = (q, y, back) => [mid[0] + e[0] * q - n[0] * back, y, mid[1] + e[1] * q - n[1] * back], N = [n[0], 0, n[1]], rows = near ? 14 : 7, foot = (y) => Math.max(0, y);
      for (let r = 0; r < rows; r++) {
        const a = r / rows * span, b = (r + 1) / rows * span, ya = CROWN - drop(a), yb = CROWN - drop(b);
        k.quad('rim', at(a, ya, 0), at(b, yb, 0), at(b, yb - 1.5, 0), at(a, ya - 1.5, 0), N);
        if (near) k.quad('soffit', at(a, ya - 1.5, 0), at(b, yb - 1.5, 0), at(b, yb - 1.5, 3), at(a, ya - 1.5, 3), [0, -1, 0]);
      }
      const bay = near ? 4.05 : 8.1, floor = 4.6, reach = 53 * ((CROWN - 1.6) / 12.4) ** (1 / 1.92), y = (q) => foot(CROWN - 1.4 - drop(q));
      for (let q = 0, j = 0; q < reach; q += bay, j++) {
        const q1 = Math.min(reach, q + bay), y0 = y(q), y1 = y(q1);
        // Panels between the floor lines, a few lit and a few blank, under a curved head.
        for (let f = 0, base = 0; base < y0 - .05; f++, base += floor * (near ? 1 : 2)) {
          const top = base + floor * (near ? 1 : 2), t0 = Math.min(top, y0), t1 = Math.max(base, Math.min(top, y1)), m = f === 0 ? 'hall' : (Math.floor(j / (near ? 4 : 2)) * 3 + f + i) % 6 === 0 ? 'glass2' : 'glass';
          k.poly(m, [at(q, base, 3), at(q1, base, 3), at(q1, t1, 3), at(q, t0, 3)], N);
          if (base > 0) k.quad('frame', at(q, base - .1, 2.8), at(q1, Math.min(base - .1, y1), 2.8), at(q1, Math.min(base + .1, Math.max(y1, 0)), 2.8), at(q, base + .1, 2.8), N);
        }
        if (q > 0 && y0 > 1) { const w = near ? .2 : .34; k.quad('frame', at(q - w, 0, 2.5), at(q + w, 0, 2.5), at(q + w, y0, 2.5), at(q - w, y0, 2.5), N); if (near) for (const s of [-1, 1]) k.quad('frame', at(q + s * w, 0, 2.5), at(q + s * w, 0, 3), at(q + s * w, y0, 3), at(q + s * w, y0, 2.5), [e[0] * s, 0, e[1] * s]); }
      }
    }
  });
  for (const arc of APRONS) {
    const top = 18.4, back = [mix(arc.at(-1), [0, 0], .06), mix(arc[0], [0, 0], .06)], ring = outward([...arc, ...back]);
    k.flat('apron', ring, top);
    arc.forEach((p, i) => {
      const q = arc[i + 1]; if (!q) return;
      const [a, b] = ring.indexOf(p) < ring.indexOf(q) ? [p, q] : [q, p], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (let f = 0; f < 4; f++) k.wall(f === 0 ? 'hall' : f % 2 ? 'glass' : 'glass2', a, b, f * 4.6, f === 3 ? top : (f + 1) * 4.6);
      const n = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], at = (t, y) => [a[0] + (b[0] - a[0]) * t + n[0] * .22, y, a[1] + (b[1] - a[1]) * t + n[1] * .22], N = [n[0], 0, n[1]];
      for (let f = 1; f < 5; f++) { const y = f === 4 ? top - .2 : f * 4.6; k.quad('frame', at(0, y - .22), at(1, y - .22), at(1, y + .22), at(0, y + .22), N); }
      const m = near ? 3 : 1; for (let s = 0; s < m; s++) k.quad('frame', at((s + .5) / m - .16 / L, 0), at((s + .5) / m + .16 / L, 0), at((s + .5) / m + .16 / L, top), at((s + .5) / m - .16 / L, top), N);
    });
  }
  // Buttress blocks where the shell comes down.
  TIPS.forEach((tip) => { const p = mix(tip, C, .075), r = Math.atan2(tip[1] - C[1], tip[0] - C[0]); k.within({ x: p[0], z: p[1], r }, () => { k.block('concrete', [0, 1, 0], [6, 2, 5]); }); });
  // Entrance canopy on the parvis.
  k.within({ x: -27, z: 56, r: Math.atan2(94, 190) }, () => { k.lathe('frame', 0, -2, [[13, 4.8], [13, 5.1]], near ? 12 : 6, { from: 0, sweep: Math.PI }); k.flat('rim', outward([...Array(9)].map((_, i) => [13 * Math.cos(i * Math.PI / 8), -2 + 13 * Math.sin(i * Math.PI / 8)])), 5.1); if (near) for (const x of [-9, -3, 3, 9]) k.bar('frame', [x, 0, 6], [x, 4.7, 6], .3); });
  return k.finish();
}
