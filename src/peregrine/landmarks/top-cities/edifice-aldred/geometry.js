// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Édifice Aldred: stepped limestone tower, window strips between piers that run past every roof line.
import { masonry, rect, circle, outward } from './edifice-aldred-parts.js';
import { SPEC, PALETTES } from './config.js';

const BY = .8, STOREY = 3.75;
/**
 * Stepped volumes in the set-out frame (X towards the side street, +Z towards Place d'Armes):
 * x0, x1, z0, z1, roof, rise of the piers, and per visible face its foot and its number of window groups.
 */
export const TIERS = [
  { x: [-10.1, 9.6], z: [21.2, 24.2], top: 16.4, rise: 1, s: [0, 3, 5.8], e: [6.2, 0], w: [0, 0] },
  { x: [-10.1, 9.6], z: [16.2, 21.2], top: 32.2, rise: 1.2, s: [16.4, 3], e: [6.2, 1], w: [0, 1] },
  { x: [-9.8, 9.6], z: [-27, -21.6], top: 46.4, rise: 1.2, n: [0, 3, 5.8], e: [4.4, 1], w: [0, 1] },
  { x: [9.6, 16], z: [-21.6, 16.2], top: 32.2, rise: 1.2, e: [0, 6, 5.8], s: [6.2, 1], n: [4.4, 1] },
  { x: [9.6, 16], z: [-7.5, 4.1], top: 36.2, rise: 1, e: [32.2, 2], s: [32.2, 1], n: [32.2, 1] },
  { x: [-10, 9.6], z: [-21.6, 16.2], top: 67.6, rise: 1.2, n: [46.4, 3], s: [32.2, 3], e: [32.2, 6], w: [0, 6] },
  { x: [-10, 9.6], z: [-10, 4.1], top: 73, rise: 1, n: [67.6, 0], s: [67.6, 0], e: [67.6, 2], w: [67.6, 2] },
  { x: [-7.4, 7.1], z: [-19.3, 13.3], top: 78.5, rise: 1, n: [67.6, 3], s: [67.6, 3], e: [67.6, 5], w: [67.6, 5], single: true },
  { x: [-7.4, 7.1], z: [-10.1, 4.1], top: 87.6, rise: 1.2, n: [78.5, 3], s: [78.5, 3], e: [78.5, 3], w: [78.5, 3], single: true },
  { x: [-4.5, 4.5], z: [-7.5, 1.5], top: 94.2, rise: .8, n: [87.6, 2], s: [87.6, 2], e: [87.6, 2], w: [87.6, 2], single: true },
];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { relief: 'stone', shop: 'glass', mast: 'roof' } }), { near } = k;
  const q = (mat, u0, u1, y0, y1, z) => { if (u1 - u0 > .01 && y1 - y0 > .01) k.quad(mat, [u0, y0, z], [u1, y0, z], [u1, y1, z], [u0, y1, z], [0, 0, -1]); };
  /** One face from a to c (outside on the left hand). The glass lies on a-c; piers stand BY in front of it. */
  function face(a, c, y0, y1, groups, rise, single, base = 0) {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]);
    k.within({ x: a[0], z: a[1], r }, () => {
      const w = single ? 1.9 : 1.25, mid = single ? 0 : .8, span = single ? w : 2 * w + mid, pitch = (L + 2 * BY) / Math.max(1, groups), windows = [], piers = [];
      if (!groups) piers.push([-BY, L + BY, true]);
      else for (let g = 0; g < groups; g++) { const m = -BY + (g + .5) * pitch, l = m - span / 2; if (single) windows.push([l, l + w]); else { windows.push([l, l + w], [l + w + mid, l + span]); piers.push([l + w, l + w + mid, false]); } if (!g) piers.push([-BY, l, true]); piers.push([m + span / 2, g === groups - 1 ? L + BY : m + pitch - span / 2, true]); }
      const lo = base || y0, head = y1 - (y1 - lo > 9 ? 2.4 : 1.5);
      if (!near) { const z = -BY; if (base) { q('stone', -BY, L + BY, 0, .4, z); q('stone', -BY, L + BY, 4.6, base, z); } for (const [u0, u1, wide] of piers) if (wide) q('stone', u0, u1, base ? .4 : lo, base ? 4.6 : y1, z); if (base) for (const [u0, u1, wide] of piers) if (wide) q('stone', u0, u1, base, y1, z); for (let g = 0; g < groups; g++) { const m = -BY + (g + .5) * pitch, [u0, u1] = [m - span / 2, m + span / 2]; { const n = Math.max(1, Math.round((head - lo) / (2 * STOREY))), h = (head - lo) / n; for (let i = 0; i < n; i++) { q('spandrel', u0, u1, lo + i * h, lo + i * h + h * .36, z); q('glass', u0, u1, lo + i * h + h * .36, lo + (i + 1) * h, z); } } q('stone', u0, u1, head, y1, z); if (base) q('shop', u0, u1, .4, 4.6, z); } if (groups) for (const [u0, u1, wide] of piers) if (wide) k.block('stone', [(u0 + u1) / 2, y1 + rise / 2, .4 - BY], [u1 - u0, rise, .8], { skip: 'b' }); return; }
      // Window strips and spandrels share one plane; a carved field closes each strip under the parapet.
      for (const [u0, u1] of windows) { const n = Math.max(1, Math.round((head - lo) / STOREY)), h = (head - lo) / n; for (let i = 0; i < n; i++) { q('spandrel', u0, u1, lo + i * h, lo + i * h + h * .32, 0); q('glass', u0, u1, lo + i * h + h * .32, lo + (i + 1) * h, 0); } k.block('relief', [(u0 + u1) / 2, (head + y1) / 2, -.25], [u1 - u0, y1 - head, .5], { skip: 'sewt' }); k.quad('stone', [u0, y1, -.5], [u1, y1, -.5], [u1, y1, 0], [u0, y1, 0], [0, 1, 0]); }
      const foot = base || y0;
      for (const [u0, u1, wide] of piers) { const by = wide ? BY : .45, first = u0 < 0, last = u1 > L; k.block('stone', [(u0 + u1) / 2, (foot + y1) / 2, -by / 2], [u1 - u0, y1 - foot, by], { skip: 'sbt' + (first ? 'w' : '') + (last ? 'e' : '') }); if (!groups || (!first && !last)) { if (groups) cap((u0 + u1) / 2, wide ? u1 - u0 : .8, by, wide ? rise : rise * .45); } else if (last) corner(L, Math.min(u1 - u0, 2.4)); }
      if (!groups) { k.quad('stone', [0, y1, -BY], [L + BY, y1, -BY], [L + BY, y1, 0], [0, y1, 0], [0, 1, 0]); corner(L, 2); }
      if (base) { q('stone', -BY, L + BY, 4.6, base, -BY); k.quad('stone', [-BY, base, -BY], [L + BY, base, -BY], [L + BY, base, 0], [-BY, base, 0], [0, 1, 0]); let u = -BY; for (let g = 0; g <= groups; g++) { const m = -BY + (g + .5) * pitch, e = g < groups ? m - span / 2 - .2 : L + BY; k.block('stone', [(u + e) / 2, 2.3, -BY / 2], [e - u, 4.6, BY], { skip: 'sbt' + (g ? '' : 'w') + (g < groups ? '' : 'e') }); if (g < groups) { q('shop', e, m + span / 2 + .2, 0, 4.6, -.1); k.quad('stone', [e, 4.6, -BY], [m + span / 2 + .2, 4.6, -BY], [m + span / 2 + .2, 4.6, 0], [e, 4.6, 0], [0, -1, 0]); u = m + span / 2 + .2; } } }
      function cap(x, wd, by, up) { k.block('stone', [x, y1 + up / 2, (.5 - by) / 2], [wd, up, by + .5]); k.block('stone', [x, y1 + up + .25, (.3 - by) / 2], [wd * .68, .5, (by + .5) * .62]); }
      function corner(x, wd) { const s = wd - .1; k.block('stone', [x + BY - s / 2, y1 + rise / 2, s / 2 - BY], [s, rise, s]); k.block('stone', [x + BY - s / 2, y1 + rise + .3, s / 2 - BY], [s * .7, .6, s * .7]); }
    });
  }

  k.within({ x: -20, z: -38, r: 28.3 * Math.PI / 180 }, () => {
    for (const t of TIERS) {
      // Outer faces of the piers lie on the mapped line, so the glass ring is BY inside it.
      const [x0, x1, z0, z1] = [t.x[0] + BY, t.x[1] - BY, t.z[0] + BY, t.z[1] - BY], go = (f, a, c) => f && face(a, c, f[0], t.top, f[1], t.rise, t.single, f[2]);
      go(t.s, [x1, z1], [x0, z1]); go(t.n, [x0, z0], [x1, z0]); go(t.e, [x1, z0], [x1, z1]); go(t.w, [x0, z1], [x0, z0]);
      // A side without a face of its own meets a taller step: there the roof runs on to that step's glass.
      const [r0, r1, q0, q1] = [t.w ? x0 : t.x[0] - BY, t.e ? x1 : t.x[1] + BY, t.n ? z0 : t.z[0] - BY, t.s ? z1 : t.z[1] + BY];
      k.flat('roof', near ? rect(r1 - r0, q1 - q0, (r0 + r1) / 2, (q0 + q1) / 2) : rect(t.x[1] - t.x[0], t.z[1] - t.z[0], (t.x[0] + t.x[1]) / 2, (t.z[0] + t.z[1]) / 2), t.top);
    }
    // Ground-floor shops in the two angles, the southern one with a cut corner.
    const shop = (ring, y) => { k.walls('stone', outward(ring), 0, y, (i, L) => (L > 3.5 ? [{ u: L / 2, w: Math.min(L - 1.4, 3), y0: .3, y1: y - 1.6, glass: 'shop', depth: .4 }] : [])); k.flat('roof', outward(ring), y); };
    shop([[8.8, 15.4], [16.3, 15.4], [16.1, 20.1], [12.9, 23.1], [8.8, 23.3]], 6.2); shop(rect(6.8, 6, 12.2, -23.8), 4.4);
    // Lantern on the top step, flag and aerial.
    const oct = circle(2.2, 8, 0, -3, Math.PI / 8); k.prism('stone', oct, 94.2, 96, { cap: 'copper' }); k.spire('copper', circle(2.4, 8, 0, -3, Math.PI / 8), 96, SPEC.height);
    k.lathe('mast', 0, 11.4, [[.11, 78.5], [.05, 86.5]], near ? 5 : 3);
  });
  return k.finish();
}
