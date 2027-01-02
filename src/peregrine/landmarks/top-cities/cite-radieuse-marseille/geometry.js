// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays } from './cite-radieuse-marseille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: long axis along Z, -Z the blind north end, -X the entrance side. y = 0 is the park.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { lattice: 'concrete', white: 'concrete', deck: 'concrete', roof: 'dark' } }), { near } = k;
  const X = 12.1, Z = 69.2, SOF = 6.5, BASE = 8.2, P = 2.72, ROOF = BASE + 17 * P, PAR = 56, BAY = 4.19, N = 32, TINT = ['red', 'white', 'blue', 'yellow', 'white', 'green'];
  // Storeys: five groups of a double and a single loggia, with the two-storey shopping street after the second group.
  const rows = [[0, 2], [2, 1], [3, 2], [5, 1], [6, 2, 'street'], [8, 2], [10, 1], [11, 2], [13, 1], [14, 2], [16, 1]];
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const front = (a, c, side) => { const L = 2 * Z, m = (L - N * BAY) / 2, u = (i) => m + (i + .5) * BAY, gap = (i) => side > 0 && i > 17 && i < 21, list = [], extra = [];
      for (const [s, h, street] of rows) for (let i = 0; i < N; i++) { if (gap(i)) continue; const y0 = BASE + s * P + .32, y1 = BASE + (s + h) * P - .3; if (street) { list.push({ u: u(i), w: BAY - .5, y0: y0 + .5, y1, depth: 1.1, mull: 3, bar: .1, glass: 'glass' }); continue; } const tint = TINT[(i * 5 + s * 3 + (i * s) % 4) % 6]; list.push({ u: u(i), w: BAY - .42, y0: y0 + .95, y1, depth: 1.5, cheeks: tint }); extra.push([u(i), y0, h]); }
      k.wall('concrete', a, c, BASE, PAR, list);
      // From a distance the painted loggia sides show as one upright strip of colour in each opening.
      if (!near) k.face(a, c, () => { for (const o of list) if (o.cheeks && o.cheeks !== 'white') k.quad(o.cheeks, [o.u - 1.88, o.y0, -.12], [o.u - .8, o.y0, -.12], [o.u - .8, o.y1, -.12], [o.u - 1.88, o.y1, -.12], [0, 0, -1]); });
      if (near) k.face(a, c, () => { for (const [x, y, h] of extra) { k.quad('lattice', [x - 1.85, y + .08, -.1], [x + 1.85, y + .08, -.1], [x + 1.85, y + .82, -.1], [x - 1.85, y + .82, -.1], [0, 0, -1]); if (h === 2) k.quad('white', [x - 1.85, y + 2.55, 1.4], [x + 1.85, y + 2.55, 1.4], [x + 1.85, y + 3.2, 1.4], [x - 1.85, y + 3.2, 1.4], [0, 0, -1]); } }); };
    front([X, -Z], [X, Z], 1); front([-X, Z], [-X, -Z], -1);
    k.wall('concrete', [-X, -Z], [X, -Z], BASE, PAR);
    // South end: four bays of loggias.
    const s4 = []; for (let i = 0; i < 17; i++) for (const [u, w] of [[3.1, 4.6], [9.2, 5.6], [15, 5.6], [21.1, 4.6]]) s4.push({ u, w, y0: BASE + i * P + 1.1, y1: BASE + (i + 1) * P - .3, depth: 1.4, cheeks: TINT[(i * 2 + Math.round(u)) % 6] }); k.wall('concrete', [X, Z], [-X, Z], BASE, PAR, s4);
    // Artificial ground: the service slab carried by the pilotis, splayed inward to its soffit.
    const top = rect(2 * X, 2 * Z), low = rect(2 * X - 3, 2 * Z - 2.4); k.loft('concrete', low, SOF, top, BASE); k.flat('concrete', low, SOF, false);
    for (let i = 0; i < 17; i++) { const z = -Z + 2.2 + i * (2 * Z - 4.4) / 16; for (const s of [-1, 1]) { const foot = rect(1.9, 1.15, s * 4.9, z), head = rect(4.1, 1.9, s * 6.6, z); k.loft('concrete', foot, 0, head, SOF); } k.block('concrete', [0, SOF - .45, z], [9.4, .9, 1.5], { skip: 'tew' }); }
    // Glazed entrance hall under the building and the canopy towards the avenue side.
    k.walls('glass', rect(11, 24, 0, 5), 0, 3.4); k.flat('dark', rect(11, 24, 0, 5), 3.4); const can = [[-33.4, 1.4], [-12.6, -8], [-12.6, 21], [-17.5, 21], [-19.5, 8.6]]; k.prism('concrete', can, 3.1, 3.55, { bottom: true }); for (const [x, z] of [[-29, 1.5], [-15, -4], [-15, 18], [-20, 3]]) k.block('concrete', [x, 1.55, z], [.5, 3.1, .5], { skip: 'bt' });
    // Emergency stair standing free of the blind end.
    k.block('concrete', [-4.8, 12.8, -Z - 3.2], [4.2, 25.6, 1.2]); k.within({ x: -4.8, z: -Z - 3.2 }, () => { for (let i = 0; i < 9; i++) { const y = 1.2 + i * 2.72; for (const s of [-1, 1]) k.block('concrete', [s * 2.35, y + (s > 0 ? 1.36 : 0) + .55, 0], [2.2, 1.1, 3.4], { skip: '' }); } }); for (const y of [10.4, 21.3]) k.block('concrete', [-4.8, y, -Z - 1.3], [1.6, .3, 2.6], { skip: 'ns' });
    // Roof terrace behind its parapet and the sculptural volumes on it.
    const inn = rect(2 * X - .7, 2 * Z - .7); k.flat('concrete', rect(2 * X, 2 * Z), PAR, true, [[...inn].reverse()]); inn.forEach((p, i) => { const q = inn[(i + 1) % 4]; k.wall('concrete', q, p, ROOF, PAR); }); k.flat('deck', inn, ROOF);
    const on = (x, z) => [x + 9.78, z - 11.2];
    { const [x, z] = on(-10, -5.4), w = 14.4, n = near ? 12 : 6; k.block('concrete', [x, ROOF + 1.4, z], [w, 2.8, 23.4], { skip: 'bt' }); k.within({ x, z, r: Math.PI / 2 }, () => { k.barrel('roof', -11.7, 11.7, -w / 2, w / 2, ROOF + 2.8, 4.6, n, { flat: true, ends: 'glass' }); }); }
    { const [x, z] = on(-9, 13); k.prism('concrete', rect(15.4, 12, x, z), ROOF, 57.6, { cap: 'deck' }); k.block('concrete', [x + 6.8, 58.4, z], [1.2, 1.7, 12]); k.block('concrete', [x - 7.2, 58, z + 1], [.8, .9, 9]); }
    { const [x, z] = on(-5, 23); k.prism('concrete', rect(8.2, 8, x, z), ROOF, 72.2); for (const y of [61, 66]) k.block('dark', [x, y, z - 4.05], [2.4, 2.6, .3], { skip: 's' }); k.block('concrete', [x - 5.4, 56.2, z - .4], [3, 3.4, 5]); }
    for (const zz of [-26, 42.2]) { const [x, z] = on(-14, zz), n = near ? 14 : 8; for (const [dx, dz] of [[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]]) k.block('concrete', [x + dx, ROOF + 1.1, z + dz], [.5, 2.2, .5], { skip: 'bt' }); k.lathe('concrete', x, z, [[1.5, ROOF + 2.2], [1.35, 58.6], [1.55, 61], [2.15, 63.4], [2.5, 65.2]], n); k.lathe('dark', x, z, [[2.5, 65.2], [2, 65.1], [0, 64.4]], n); k.lathe('concrete', x, z, [[0, ROOF + 2.19], [1.5, ROOF + 2.2]], n); }
    { const [x, z] = on(-6.6, 48.6); k.prism('concrete', rect(11.6, 11, x, z), 57.2, 60.3, { bottom: true, cap: 'deck' }); k.face([x - 5.8, z - 5.5], [x + 5.8, z - 5.5], (L) => { for (const u of bays(4, .4, L - .4, {}).map((o) => o.u)) k.quad('glass', [u - 1.1, 58, -.1], [u + 1.1, 58, -.1], [u + 1.1, 59.5, -.1], [u - 1.1, 59.5, -.1], [0, 0, -1]); }); for (const dx of [-4.4, 0, 4.4]) for (const dz of [-4, 4]) k.block('concrete', [x + dx, (ROOF + 57.2) / 2, z + dz], [.7, 57.2 - ROOF, .7], { skip: 'bt' }); k.quad('blue', [x - 5, ROOF + .15, z - 9.5], [x + 2, ROOF + .15, z - 9.5], [x + 2, ROOF + .15, z - 6.5], [x - 5, ROOF + .15, z - 6.5], [0, 1, 0]); }
  });
  return k.finish();
}
