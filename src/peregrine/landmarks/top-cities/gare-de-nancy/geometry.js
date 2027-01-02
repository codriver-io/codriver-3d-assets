// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays, offset } from './gare-de-nancy-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs along the front towards south-south-east, -Z faces Place Thiers. y = 0 is the square.
const CX0 = -29.5, CX1 = -14.8, CF = -23.2, BACK = 10;                 // gabled frontispiece
const WINGS = [[-40.6, CX0, -1], [CX1, -4.7, 1]];
const SOUTH = [0.45, 4.1, 10.85, 14.55, 18.2, 21.9, 28.8, 32.95];      // gallery bays under the glass vaults
const NORTH = [-43.1, -46.85, -54.2, -57.9, -61.55, -65.25, -72.7, -76.4];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', canopy: 'zinc', rglass: 'zinc', door: 'window', dark: 'metal' } }), { near } = k;
  k.within({ x: SPEC.corner[0], z: SPEC.corner[1], r: SPEC.turnDeg * Math.PI / 180 }, () => {
    const cw = CX1 - CX0, mid = (CX0 + CX1) / 2;

    // Frontispiece: gabled wall with the great arched window over the entrance.
    const gableTop = [[cw, 10.7], [cw - 1.3, 10.95], [cw / 2, 13.25], [1.3, 10.95], [0, 10.7]];
    k.wall('stone', [CX0, CF], [CX1, CF], 0, 10.7, [{ u: cw / 2, w: 5.5, y0: 3.45, y1: 9.95, arch: true, depth: .5, glass: 'window', mull: 3, bar: .07 }], { top: gableTop });
    // Entrance doors and canopy (standing in front of the wall).
    k.quad('door', [mid - 2.9, .1, CF - .1], [mid + 2.9, .1, CF - .1], [mid + 2.9, 3.05, CF - .1], [mid - 2.9, 3.05, CF - .1], [0, 0, -1]);
    if (near) for (let i = 0; i <= 4; i++) k.block('metal', [mid - 2.9 + i * 1.45, 1.55, CF - .18], [.12, 3, .16], { skip: 'sb' });
    k.block('metal', [mid, 3.3, CF - .95], [6.8, .3, 1.9], { skip: '' });
    for (const s of [-1, 1]) if (near) k.bar('metal', [mid + s * 3.2, 3.4, CF - 1.8], [mid + s * 3.2, 5.6, CF - .1], .07);
    k.archivolt('trim', [CX0, CF], [CX1, CF], cw / 2, 7.2, 2.75, .55, .25, { steps: near ? 16 : 6 });
    // Glazing transom and clock in the tympanum.
    k.block('metal', [mid, 7.2, CF + .2], [5.4, .22, .2], { skip: 's' });
    const disc = (mat, r, z) => k.poly(mat, Array.from({ length: near ? 20 : 8 }, (_, i) => { const t = i / (near ? 20 : 8) * Math.PI * 2; return [mid + r * Math.cos(t), 8.55 + r * Math.sin(t), z]; }), [0, 0, -1]);
    if (near) { disc('metal', 1.15, CF + .12); disc('clock', .95, CF + .0); }
    if (near) { k.bar('metal', [mid, 8.55, CF - .08], [mid, 9.25, CF - .08], .08); k.bar('metal', [mid, 8.55, CF - .08], [mid + .5, 8.3, CF - .08], .1); }
    // Corner pilasters, pedestals with urns, raking cornice, cartouche.
    for (const x of [CX0 + .75, CX1 - .75]) {
      k.block('stone', [x, 5.35, CF - .2], [1.5, 10.7, .4], { skip: 's' });
      k.block('trim', [x, 7.25, CF - .34], [1.75, .5, .68], { skip: 's' });
      k.block('trim', [x, 10.95, CF - .05], [1.9, .5, 1], { skip: '' });
      k.block('trim', [x, 11.45, CF], [1.1, .5, .8]);
      k.lathe('trim', x, CF, [[.3, 11.7], [.58, 12.1], [.5, 12.45], [.2, 12.65], [.28, 12.8], [0, 13.05]], near ? 8 : 4);
    }
    const rake = [[CX0 + 1.3, 10.95], [mid, 13.25], [CX1 - 1.3, 10.95]];
    for (let i = 0; i < 2; i++) { const [a, b] = [rake[i], rake[i + 1]]; k.bar('trim', [a[0], a[1] + .1, CF - .2], [b[0], b[1] + .1, CF - .2], .42, .55, true); if (near) for (let j = 1; j < 14; j++) { const t = j / 14; k.block('trim', [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - .42, CF - .1], [.2, .3, .2], { skip: 's' }); } }
    k.block('trim', [mid, 13.45, CF - .1], [1.9, 1.1, .5], { skip: '' });
    k.boss('trim', mid, 13.55, CF - .35, .8, .85, .3);
    k.lathe('trim', mid, CF - .1, [[.35, 14], [.5, 14.35], [.15, 14.6], [0, 14.95]], near ? 8 : 4);
    k.block('trim', [mid, 10.45, CF - .25], [.8, 1.2, .35], { skip: 's' });
    if (near) for (const s of [-1, 1]) { const x = mid + s * 4.7; k.surround('trim', [CX0, CF], [CX1, CF], [{ u: x - CX0, w: 1.7, y0: 7.9, y1: 9.1 }], .14, .12); k.boss('trim', x + s * 1.2, 6.4, CF - .4, .28, .42, .12); }

    // Sides and back of the frontispiece, and its glazed roof.
    k.wall('stone', [CX0, BACK], [CX0, CF], 0, 9.5); k.wall('stone', [CX1, CF], [CX1, BACK], 0, 9.5);
    k.wall('stone', [CX1, BACK], [CX0, BACK], 0, 10.7, bays(3, 1, cw - 1, { w: 2.6, y0: 3.8, y1: 9, arch: true, depth: .3, glass: 'window' }), { top: gableTop });
    for (const s of [-1, 1]) {
      const xe = s < 0 ? CX0 - .25 : CX1 + .25, y = 9.45;
      k.quad('rglass', [xe, y, CF + .5], [mid, 12.85, CF + .5], [mid, 12.85, BACK - .4], [xe, y, BACK - .4], [s * .4, 1, 0]);
      if (near) for (let z = CF + 1.5; z < BACK - 1; z += 2.6) k.bar('metal', [xe, y + .06, z], [mid, 12.93, z], .12, .08);
    }
    k.block('zinc', [mid, 12.9, (CF + BACK) / 2], [.5, .25, BACK - CF - 1], { skip: 'b' });

    // Wings: two tall round-headed bays each, cornice, low hipped zinc roof.
    for (const [x0, x1, s] of WINGS) {
      const w = x1 - x0, front = -22.2, list = [{ u: w * .28, w: 2.75, y0: 0, y1: 5.45, arch: true, depth: .45, glass: 'window', mull: 2, bar: .06 }, { u: w * .72, w: 2.75, y0: 0, y1: 5.45, arch: true, depth: .45, glass: 'window', mull: 2, bar: .06 }];
      k.wall('stone', [x0, front], [x1, front], 0, 7.5, list);
      for (const o of list) { k.archivolt('trim', [x0, front], [x1, front], o.u, o.y1 - o.w / 2, o.w / 2, .32, .15, { steps: near ? 10 : 4 }); if (near) k.block('metal', [x0 + o.u, 3.05, front + .28], [o.w, .2, .18], { skip: 's' }); }
      for (const x of [x0 + .4, x1 - .4]) k.block('stone', [x, 3.55, front - .1], [.8, 7.1, .2], { skip: 's' });
      // Outer side wall (towards the gallery forecourt); inner side stands against the frontispiece.
      const side = bays(4, 1, 21, { w: 2.4, y0: 0, y1: 5.2, arch: true, depth: .4, glass: 'window', mull: 1 });
      if (s < 0) k.wall('stone', [x0, BACK], [x0, front], 0, 7.5, bays(4, 12, BACK - front - .6, { w: 2.4, y0: 0, y1: 5.2, arch: true, depth: .4, glass: 'window' }));
      else k.wall('stone', [x1, front], [x1, BACK], 0, 7.5, bays(4, .8, 21.2, { w: 2.4, y0: 0, y1: 5.2, arch: true, depth: .4, glass: 'window' }));
      k.wall('stone', [x1, BACK], [x0, BACK], 0, 7.5, bays(3, .5, w - .5, { w: 2, y0: 3.8, y1: 6, depth: .3, glass: 'window' }));
      const ring = rect(w, BACK - front, (x0 + x1) / 2, (front + BACK) / 2);
      k.band('trim', ring, 7.05, 7.75, .32);
      k.mansard('zinc', offset(ring, -.15), 7.75, 9.55, 3.7);
    }

    // Arcaded galleries with a gabled zinc roof, and their glass vaults in front.
    for (const [x0, x1, z0, centres, cz0] of [[-4.7, 36.8, -.3, SOUTH, -8], [-82.2, -40.6, -2, NORTH, -9]]) {
      const w = x1 - x0, list = centres.map((c) => ({ u: c - x0, w: 2.75, y0: 0, y1: 5.3, arch: true, depth: .45, glass: 'window', mull: 1, bar: .06 }));
      k.wall('stone', [x0, z0], [x1, z0], 0, 7.1, list);
      if (near) for (const o of list) k.archivolt('trim', [x0, z0], [x1, z0], o.u, o.y1 - o.w / 2, o.w / 2, .28, .12, { steps: 8 });
      k.wall('stone', [x1, BACK], [x0, BACK], 0, 7.1, bays(10, 1, w - 1, { w: 1.8, y0: 3.8, y1: 6, depth: .3, glass: 'window' }));
      k.band('trim', rect(w, BACK - z0, (x0 + x1) / 2, (z0 + BACK) / 2), 6.7, 7.3, .25);
      k.roof('zinc', w, BACK - z0 + .4, 7.3, 1.75, { x: (x0 + x1) / 2, z: (z0 + BACK) / 2, gable: 'stone' });
      if (near) for (let x = x0 + 2; x < x1 - 1; x += 2.3) for (const s of [-1, 1]) k.bar('zinc', [x, 7.38, (z0 + BACK) / 2 + s * ((BACK - z0) / 2 + .1)], [x, 9.12, (z0 + BACK) / 2 + s * .15], .09, .09);
      // Low glazed annexe in front of the arcade, black roof, barrel glass vaults.
      const gx0 = Math.min(...centres) - 1.7, gx1 = Math.max(...centres) + 1.7;
      k.wall('window', [gx0, cz0], [gx1, cz0], 0, 3.3); k.wall('window', [gx0, z0], [gx0, cz0], 0, 3.3); k.wall('window', [gx1, cz0], [gx1, z0], 0, 3.3);
      if (near) for (let x = gx0; x <= gx1 + .1; x += (gx1 - gx0) / 24) k.block('metal', [x, 1.65, cz0 - .1], [.1, 3.3, .12], { skip: 'sb' });
      k.block('dark', [(gx0 + gx1) / 2, 3.55, (cz0 + z0) / 2 - .05], [gx1 - gx0 + .4, .5, z0 - cz0 + .1], { skip: 's' });
      for (const c of centres) {
        const n = near ? 10 : 4, r = 1.5, P = (i, z) => { const t = i / n * Math.PI; return [c - r * Math.cos(t), 3.8 + 1.5 * Math.sin(t), z]; };
        k.patch('canopy', (u, v) => { const t = u * Math.PI; return [c - r * Math.cos(t), 3.8 + 1.5 * Math.sin(t), cz0 + .4 + (z0 - .5 - cz0 - .4) * v]; }, n, 1, (u) => [-Math.cos(u * Math.PI), Math.sin(u * Math.PI), 0]);
        k.poly('window', Array.from({ length: n + 1 }, (_, i) => P(i, cz0 + .4)), [0, 0, -1]); k.poly('window', Array.from({ length: n + 1 }, (_, i) => P(i, z0 - .5)), [0, 0, 1]);
        if (near) k.rib('metal', Array.from({ length: n + 1 }, (_, i) => P(i, cz0 + .4)), (i) => [-Math.cos(i / n * Math.PI), Math.sin(i / n * Math.PI), 0], [0, 0, 1], .2, .1, false);
      }
    }

    // End pavilions: two storeys, five bays to the square, hipped roof.
    for (const [x0, x1, z0, z1] of [[36.8, 51.8, -19.1, 10.9], [-97.2, -82.2, -20.7, 9.1]]) {
      const ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
      k.walls('stone', ring, 0, 10.6, (i, L) => { const n = L > 20 ? 7 : 5; return [...bays(n, .8, L - .8, { w: 1.55, y0: .4, y1: 4.3, arch: true, depth: .4, glass: 'window', mull: near ? 1 : 0, bar: .05 }), ...bays(n, .8, L - .8, { w: 1.45, y0: 6, y1: 9.1, depth: .35, glass: 'window', mull: near ? 1 : 0, bar: .05 })]; });
      k.band('trim', ring, 4.9, 5.4, .2); k.band('trim', ring, 10.3, 11, .45);
      k.mansard('zinc', offset(ring, .15), 11, 14.8, 5.6);
    }

    // South glass hall of the 1990s/2000s: glazed walls with steel frames, flat roof.
    const hall = (x0, x1, z0, z1, h, mat, roof, step) => {
      const ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
      k.walls(mat, ring, 0, h - .5); k.band('white', ring, h - .5, h + .1, .2, { lid: true }); k.flat(roof, offset(ring, -.3), h + .15);
      if (near) for (const [a, b] of ring.map((p, i) => [p, ring[(i + 1) % ring.length]])) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, nx = uz, nz = -ux; for (let u = step; u < L - 1; u += step) k.bar('metal', [a[0] + ux * u + nx * .1, 0, a[1] + uz * u + nz * .1], [a[0] + ux * u + nx * .1, h - .5, a[1] + uz * u + nz * .1], .14); for (const y of [3.6, 7.2]) if (y < h - 1) k.bar('white', [a[0] + nx * .14, y, a[1] + nz * .14], [b[0] + nx * .14, y, b[1] + nz * .14], .3, .12); }
      else for (const y of [3.6, 7.2]) if (y < h - 1) k.band('white', ring, y - .3, y + .3, .5);
    };
    hall(51.8, 72.4, -29.4, 11, 10.9, 'hall', 'dark', 2.6);
    hall(96.9, 113, -25.8, -9.4, 10.9, 'hall', 'dark', 2.6);
    const block = rect(16.9, 16.4, 121.45, -17.6);
    k.walls('white', block, 0, 20.8, (i, L) => [1.2, 4.6, 8, 11.4, 14.8, 18.2].flatMap((y) => bays(4, .5, L - .5, { w: 3, y0: y, y1: y + 1.9, depth: .25, glass: 'window' })));
    k.band('white', block, 20.6, 21.3, .2); k.flat('dark', block, 20.9);
  });
  return k.finish();
}
