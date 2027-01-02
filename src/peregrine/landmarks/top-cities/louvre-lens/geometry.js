// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, outward, offset } from './louvre-lens-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { mull: 'alu' } }), { near } = k, q = classic(k, { wall: 'alu', trim: 'alu', roof: 'roof' });
  const GLASS = [[38.4, -36], [38.9, -32.2], [40.7, -19.9], [42.3, -8.6], [46, 23.5], [63.5, 20.8], [81.9, 18], [99.4, 16.1], [114, 14.7], [110.8, -6.9], [109.8, -15.5], [108.3, -28], [106.5, -43.5], [85.7, -40], [65.9, -37.6], [49.3, -36.6]];
  const TIME = [[106.3, 42.3], [140, 39.4], [158.1, 37.5], [195.6, 32.8], [227.8, 27.9], [225.4, 14.9], [224.3, 1.3], [181.6, 7.6], [142.1, 12.1], [114, 14.7], [102.8, 15.7], [105.7, 36.1]];
  const SHOW = [[-38.2, -51.2], [-38.8, -35.8], [-22.8, -34.8], [-1.5, -34.4], [15.8, -34.7], [38.4, -36], [49.3, -36.6], [48.9, -41], [47.4, -60.3], [29.4, -59.3], [.9, -58.7], [-37.6, -59.6]];
  const STAGE = [[-37.6, -59.6], [-37, -73.7], [-83.3, -76.4], [-84.7, -53.9], [-38.2, -51.2]];
  const along = (R, fn) => { const O = outward(R); O.forEach((p, i) => q.along(p, O[(i + 1) % O.length], (L) => fn(L, i))); };
  /** Gently curved hall: skin, joints every bay, a bright edge, and shaded roof strips across the length. */
  const hall = (R, h, o) => {
    const O = outward(R); k.walls(o.mat, O, 0, h - .35); k.band('edge', O, h - .5, h, near ? .16 : .5, { lid: false }); k.flat('roof', O, h);
    along(R, (L) => { const n = Math.max(1, Math.round(L / (near ? o.pitch : 12))); for (let i = 0; i <= n; i++) k.block(o.joint, [Math.min(L - .1, Math.max(.1, i * L / n)), (h - .5) / 2, near ? -.06 : -.25], near ? [o.w, h - .5, .12] : [o.w * 3, h - .5, .5], { skip: 'sbt' }); });
  };
  hall(GLASS, 6.7, { mat: 'glass', joint: 'mull', pitch: 2.4, w: .14 }); hall(TIME, 6.4, { mat: 'alu', joint: 'seam', pitch: 4, w: .08 }); hall(SHOW, 6.2, { mat: 'alu', joint: 'seam', pitch: 4, w: .08 }); hall(STAGE, 6, { mat: 'alu', joint: 'seam', pitch: 4, w: .08 });
  // Louvred roof lights: lengthwise rows on the galleries, broad pale folds over the glass hall.
  const strip = (A, B, u0, u1, y, w, mat, lift) => { const a = A.map((v, i) => v + (B[i] - v) * u0), b = A.map((v, i) => v + (B[i] - v) * u1), l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2], y1 = y + lift; k.quad(mat, [a[0] - n[0], y1, a[1] - n[1]], [b[0] - n[0], y1, b[1] - n[1]], [b[0] + n[0], y1, b[1] + n[1]], [a[0] + n[0], y1, a[1] + n[1]], [0, 1, 0]); };
  const up = near ? .16 : .55, NS = near ? 40 : 10;
  for (let i = 0; i < NS; i++) { const t = (i + .5) / NS, x = 107 + t * 116, bow = 2.2 * Math.sin(Math.PI * t), zN = 15.6 - t * 14 + bow + 1, zS = 41.6 - t * 13.4 + bow - 1.4; strip([x, zN + .4], [x + 1.6, zS - .4], 0, 1, 6.4, near ? 1.3 : 5, 'glazing', up); }
  for (let i = 0; i < (near ? 28 : 7); i++) { const x = -35.5 + (i + .5) * 81 / (near ? 28 : 7); strip([x, -57.6], [x + .3, -37], 0, 1, 6.2, near ? 1.3 : 5, 'glazing', up); }
  for (let j = 0; j < 6; j++) { const t = (j + .5) / 6; strip([40 + t * 6 - 1 + 1.5, -34.6 + t * 56], [107 + t * 6 - 1.5, -41 + t * 54], 0, 1, 6.7, 5, j % 2 ? 'glazing' : 'edge', up); }
  // Black ventilation box beside the main gallery, and the administration pavilion in the park.
  for (const [R, h] of [[[[105.7, 36.1], [81.7, 39.6], [84.7, 56.7], [107.8, 52.8]], 5.6], [[[-52.3, 63.9], [-86.8, 72.7], [-82.3, 90.6], [-47.8, 81.9]], 6.5]]) { const O = outward(R); k.walls('dark', O, 0, h); k.band('edge', O, h - .3, h + .05, near ? .12 : .5, { lid: false }); k.flat('dark', O, h - .02); if (near) { along(R, (L) => { const n = Math.round(L / 3); for (let i = 1; i < n; i++) k.block('seam', [i * L / n, h / 2, -.05], [.12, h - .4, .1], { skip: 'sbt' }); }); } }
  // Park pavilion: a low glass drum.
  k.within({ x: 116.8, z: -114.6 }, () => { const C = outward(Array.from({ length: near ? 28 : 14 }, (_, i) => [11.2 * Math.cos(i / (near ? 28 : 14) * 2 * Math.PI), 11.2 * Math.sin(i / (near ? 28 : 14) * 2 * Math.PI)])); k.walls('glass', C, 0, 3.6); k.band('edge', C, 3.4, 3.9, near ? .3 : .5, { lid: false }); k.flat('roof', C, 3.9); });
  return k.finish();
}
