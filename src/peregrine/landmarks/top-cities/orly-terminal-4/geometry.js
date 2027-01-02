// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward } from './orly-terminal-4-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out along the 206 m office slab: X runs east along it, -Z looks at the town side.
export const FRAME = { x: -2.5, z: -12, r: -16 * Math.PI / 180 };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rib: 'canopy', metal: 'frame', white: 'frame', skylight: 'window', yellow: 'teal', concrete: 'terrace' } }), { near } = k;
  /** Curtain wall on one face: storeys of glass over teal panels behind a light grid. */
  function curtain(a, c, y0, y1, storeys, bay, seed = 0, sill = .4, panel = 'teal') {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L, n = [uz, 0, -ux], at = (u, y, d = 0) => [a[0] + ux * u + n[0] * d, y, a[1] + uz * u + n[2] * d], q = (m, u0, u1, v0, v1, d = 0) => k.quad(m, at(u0, v0, d), at(u1, v0, d), at(u1, v1, d), at(u0, v1, d), n);
    const h = (y1 - y0) / storeys, cols = Math.round(L / bay), w = L / cols;
    for (let s = 0; s < storeys; s++) {
      const y = y0 + s * h; q(panel, 0, L, y, y + h * sill); q('window', 0, L, y + h * sill, y + h);
      if (near) q('frame', 0, L, y + h * sill - .06, y + h * sill + .06, .14);
      q('frame', 0, L, y - .1, y + .1, .14);
      if (seed) for (let i = 0; i < cols; i++) if ((i * 7 + s * 5 + seed) % 4 === 0) q((i + s) % 3 ? 'yellow' : 'white', i * w + .1, (i + 1) * w - .1, y + h * sill + .1, y + h - .1, .11);
    }
    for (let i = 0; i <= cols; i += 1) q('frame', Math.max(0, i * w - (near ? .09 : .2)), Math.min(L, i * w + (near ? .09 : .2)), y0, y1, .16);
  }
  /** Walls of a block where the sides in `glazed` ({ side: [y0, y1, storeys, bay, seed, sill, panel] }) are curtain wall between plain strips, never a sheet laid on a wall. */
  const block = (mat, ring, y0, y1, glazed) => ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], g = glazed[i]; if (!g) { k.wall(mat, p, q, y0, y1); return; } const [g0, g1, ...rest] = g; if (g0 > y0) k.wall(mat, p, q, y0, g0); if (y1 > g1) k.wall(mat, p, q, g1, y1); curtain(p, q, g0, g1, ...rest); });
  const lid = (m, ring, y, rim = .9) => { k.flat(m, ring, y); if (near && rim) k.band('frame', ring, y - rim, y + .35, .12); };
  k.within(FRAME, () => {
    // The slab: five storeys over the glazed hall, a set-back attic along the roof.
    const X = 103, Z = 7, T = 26, H = 8.6;
    const slab = rect(2 * X, 2 * Z); k.wall('hall', slab[0], slab[1], 0, H); // under the canopy
    slab.forEach((p, i) => { const q = slab[(i + 1) % 4], long = i % 2 === 0; if (long) curtain(p, q, i === 0 ? H : 12.6, T - .6, i === 0 ? 5 : 4, near ? 3 : 8.6); else { curtain(p, q, H, T - .6, 5, near ? 2.8 : 4.7, near ? i + 1 : 0); k.wall('concrete', p, q, 0, H); } });
    k.wall('concrete', slab[2], slab[3], 0, 12.6);
    k.walls('frame', slab, T - .6, T + .5); k.flat('roof', slab, T + .5);
    k.prism('metal', box(-X + 5, X - 5, -3.6, 3.6), T + .5, 28.4, { cap: 'roof' });
    if (near) for (let x = -90; x < 96; x += 9) k.block('metal', [x, 28.8, 0], [2.2, .8, 4]);
    // Town-side canopy: a pale slab with a white edge on posts, its upstand ribs barely darker.
    const c = box(-101, 95, -28.5, -7.05);
    k.flat('canopy', c, 8.7); k.flat('frame', c, 7.6, false); k.walls('white', c, 7.4, 8.95, null, { skip: [2] });
    const ribs = near ? 23 : 12; for (let i = 0; i < ribs; i++) { const x = -97 + (i + .5) * 189 / ribs; if (near) k.block('rib', [x, 8.95, -17.8], [3.4, .5, 19.5]); }
    for (let i = 0; i < (near ? 24 : 12); i++) { const x = -97 + i * 189 / (near ? 23 : 11); k.block('concrete', [x, 3.8, -20], [.7, 7.6, 1.1], { skip: 'bt' }); }
    // Terrace block behind, with its light court and the raised plant storey.
    const back = box(-70, 100, 24, 52), wing = box(-14, 100, 7.1, 24);
    const court = box(-70, -14, 7.1, 24); lid('terrace', court, 13, 0); k.wall('concrete', [-70, 24], [-70, 7.1], 0, 13);
    k.flat('terrace', back, 21.2); k.flat('terrace', wing, 21.2);
    curtain([-14, 7.1], [-14, 24], 13, 21, 2, near ? 3.4 : 8); // over the court
    curtain([-14, 24.02], [-70, 24.02], 13, 21, 2, near ? 4 : 11);
    curtain([100, 7.1], [100, 52], 8, 21.2, 3, near ? 4.4 : 11); k.wall('concrete', [100, 7.1], [100, 52], 0, 8);
    curtain([66, 52], [-70, 52], 5.2, 21.2, 4, near ? 4 : 9.1); k.wall('concrete', [66, 52], [-70, 52], 0, 5.2);
    curtain([-70, 52], [-70, 24], 12.6, 21.2, 2, near ? 4 : 9.4);
    if (near) { k.band('white', box(-70, 100, 24, 52), 21.2, 22.2, .15); for (let x = -60; x < 90; x += 15) k.block('metal', [x, 22, 40], [6, 1.6, 4]); }
    k.prism('metal', box(20, 58, 8, 33), 21.2, 30, { cap: 'roof' }); if (near) { k.band('white', box(20, 58, 8, 33), 29.4, 30.3, .2); k.block('roof', [39, 30.7, 20], [14, 1.4, 9]); }
    // Runway-side extension: stepped roof with a long skylight.
    const e1 = box(66, 122, 52, 84), e2 = box(122, 229, 50, 80), e3 = box(66, 229, 84, 101), e3b = box(122, 229, 80, 84);
    lid('roof', e1, 20.4); lid('roof', e2, 16.8); k.flat('white', e3, 14.8); k.flat('white', e3b, 14.8);
    curtain([122, 52], [122, 84], 16.8, 20.4, 1, near ? 4 : 8); k.wall('metal', [122, 84], [66, 84], 14.8, 20.4); k.wall('metal', [229, 80], [122, 80], 14.8, 16.8);
    k.wall('metal', [100, 52], [122, 52], 8, 20.4); k.wall('metal', [122, 50], [229, 50], 4, 16.8); k.wall('metal', [122, 52], [122, 50], 4, 16.8);
    k.wall('metal', [229, 50], [229, 80], 0, 16.8); curtain([229, 80], [229, 101], 5, 14.8, 2, near ? 4.2 : 7, 0, .35, 'metal'); k.wall('concrete', [229, 80], [229, 101], 0, 5);
    curtain([229, 101], [66, 101], 5, 14.8, 2, near ? 4.08 : 10.2, 0, .35, 'metal'); k.wall('concrete', [229, 101], [66, 101], 0, 5); k.wall('metal', [66, 101], [66, 52], 0, 14.8); k.wall('metal', [66, 84], [66, 52], 14.8, 20.4);
    k.within({ x: 163, z: 64 }, () => k.roof('skylight', 76, 14, 16.9, 2.4, { hip: 3 }));
    if (near) for (let x = 128; x <= 198; x += 5) k.bar('white', [x, 17.3, 57.4], [x, 19.5, 64], .25);
    // Low halls either side of the slab.
    const low = box(103, 254, -30, 50), ring = box(166, 196, -26, 6);
    block('concrete', low, 0, 8, { 0: [1, 7, 1, near ? 5 : 15] }); k.flat('roof', low, 8); if (near) k.band('white', low, 7.2, 8.6, .2);
    k.walls('metal', ring, 8, 14.6); k.flat('roof', ring, 14.6, true, [box(175, 187, -18, -2).reverse()]); k.walls('teal', box(175, 187, -18, -2).reverse(), 8.05, 14.6, null, { keep: true }); if (near) k.band('white', ring, 14, 15, .15);
    if (near) for (let i = 0; i < 9; i++) { k.within({ x: 112 + i * 7.4, z: -20 }, () => k.roof('skylight', 5, 5, 8.05, 1.6, { hip: 2.49 })); }
    k.prism('metal', box(112, 150, 2, 24), 8, 12, { cap: 'roof' });
    const west = box(-210, -70, -10, 33); block('concrete', [west[0], [-103, -10], ...west.slice(1)], 0, 8.4, { 0: [1, 7.6, 1, near ? 5 : 15] }); k.flat('roof', west, 8.4); if (near) k.band('white', west, 7.8, 8.9, .15);
    k.prism('metal', box(-120, -72, 6, 30), 8.4, 12.2, { cap: 'terrace' });
    // Gate pier along the runway side.
    const pier = box(-306, -70, 33, 50); k.walls('concrete', pier, 0, 4.6, null, { skip: [1] }); k.flat('roof', pier, 12.6); k.wall('metal', pier[0], pier[1], 4.6, 12.6); curtain(pier[2], pier[3], 4.6, 12.4, 2, near ? 4 : 12, 0, .4, 'metal'); curtain(pier[3], pier[0], 4.6, 12.4, 2, near ? 4.2 : 8.5, 0, .4, 'metal');
    if (near) { k.band('white', pier, 12.3, 13, .15); for (let x = -294; x < -80; x += 24) k.block('white', [x, 13.4, 41], [9, 1.6, 6]); }
  });
  // Octagonal gate rooms at both ends and the angled eastern pier, on their mapped outlines.
  const wing = (ring, y, foot, bay) => { const r = outward(ring); k.flat('roof', r, y); r.forEach((p, i) => { const q = r[(i + 1) % r.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('concrete', p, q, 0, foot); if (L > 9) curtain(p, q, foot, y, y > 10 ? 2 : 1, near ? bay : bay * 2.4, 0, .4, 'metal'); else k.wall('metal', p, q, foot, y); }); if (near) k.band('white', r, y - .4, y + .4, .15); };
  wing([[-344, 79], [-343, 92], [-366, 118], [-361.5, 132.5], [-350, 137], [-325, 151.8], [-315, 149.6], [-300, 126], [-283, 104], [-287, 95.5], [-306, 99.4], [-326.8, 87.7]], 9, 4.6, 4);
  wing([[237, -27], [257, -33], [305, -50], [350, -58.4], [366, -50.5], [386, -46.4], [402.7, -76.6], [425, -115.5], [403, -153], [393, -140], [402, -134.6], [384, -103], [372.4, -109], [367, -121.7], [354, -118], [354.5, -99], [344.4, -84.6], [313, -75.6], [250, -58]], 9, 4.6, 4);
  wing([[403.4, -153.4], [424.4, -190.6], [432.8, -185.7], [446.8, -210.8], [426.3, -222.7], [439.9, -246], [455.5, -260.5], [471.8, -257.4], [483.9, -244], [487.2, -231], [481, -218], [465.6, -189.6], [448.2, -155.7], [425.3, -115.8]], 12.8, 4.6, 4);
  for (const [x, z, r] of [[-328, 119, .5], [372, -80, .52]]) k.within({ x, z, r }, () => { k.prism('metal', rect(34, 34), 9, 13, { cap: 'roof' }); if (near) k.band('white', rect(34, 34), 12.4, 13.3, .15); });
  // Control tower on its own low block, a few degrees off the slab's line.
  k.within({ x: -224.8, z: 55, r: -15.6 * Math.PI / 180 }, () => {
    const base = box(-13, 11.5, -36, 10); { const g = [4.4, 7.6, 1, near ? 3.6 : 9]; block('concrete', base, 0, 8.4, { 0: g, 2: g, 3: g }); k.flat('roof', base, 8.4); }
    { const plant = box(-22, -13.4, -20, 9), bay = near ? 4.1 : 9.6; block('metal', plant, 0, 16.6, { 1: [9, 15.6, 2, bay, 0, .4, 'metal'], 3: [4.4, 15.6, 3, bay, 0, .4, 'metal'] }); k.flat('roof', plant, 16.6); }
    const s = rect(9.4, 9.4); s.forEach((p, i) => curtain(p, s[(i + 1) % 4], 8.4, 35, near ? 9 : 5, near ? 1.88 : 3.1, near ? i + 2 : 0));
    // Four splayed legs, gallery, cab, louvred crown and radome.
    for (let i = 0; i < 4; i++) k.within({ r: Math.PI / 4 + i * Math.PI / 2 }, () => { const pts = [[7.3, 8.4], [7.0, 22], [7.6, 30], [8.4, 35.5]]; for (let j = 0; j < 3; j++) { const [a, y0] = pts[j], [b, y1] = pts[j + 1]; k.quad('frame', [a, y0, -.8], [a, y0, .8], [b, y1, .8], [b, y1, -.8], [1, .1, 0]); for (const z of [-.8, .8]) k.quad('frame', [a, y0, z], [6.2, y0, z], [6.2, y1, z], [b, y1, z], [0, 0, z]); } });
    const seg = near ? 16 : 8, o = { from: Math.PI / seg, crisp: true, facet: true };
    k.lathe('frame', 0, 0, [[6.6, 34], [8.2, 35.2], [8.6, 37.2]], seg, o); k.lathe('hall', 0, 0, [[8.6, 37.2], [8.6, 38.4]], seg, o); k.lathe('frame', 0, 0, [[8.6, 38.4], [8.7, 40.2], [5.6, 40.3]], seg, o);
    k.lathe('window', 0, 0, [[5.6, 40.3], [6.6, 45]], seg, o); k.lathe('frame', 0, 0, [[6.6, 45], [6.8, 45.6], [9.9, 47.3], [9.9, 47.7], [0, 48]], seg, o);
    if (near) { k.lathe('metal', 0, 0, [[7.6, 46.2], [7.6, 46.9]], seg, o); for (let i = 0; i < 16; i++) { const t = (i + .5) / 16 * Math.PI * 2; k.bar('frame', [5.65 * Math.cos(t), 40.3, 5.65 * Math.sin(t)], [6.65 * Math.cos(t), 45, 6.65 * Math.sin(t)], .22); } }
    k.lathe('white', 0, 0, [[1.6, 47.9], [2.3, 49.4], [2.45, 50.4], [2.2, 51.4], [1.4, 52.3], [0, 52.6]], near ? 12 : 6);
  });
  return k.finish();
}
