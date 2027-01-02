// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect, circle, outward, offset } from './gare-d-arras-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { void: 'glass', frame: 'fin' } }), { near } = k, q = classic(k, { trim: 'concrete', lead: 'roofing' });
  k.within({ r: -36.7 * Math.PI / 180 }, () => {
    // Passenger hall: brick end walls, one long window behind upright concrete fins.
    const x0 = -29.3, x1 = 16.7, z0 = -34.2, z1 = -19, H = 8.7, RZ = -29.5, RY = 9.6, w = .55;
    for (const x of [x0, x1]) { const s = x < 0 ? -1 : 1, i = x - s * w, P = (X) => [[X, 0, z0 - .5], [X, H, z0 - .5], [X, RY, RZ], [X, H, z1], [X, 0, z1]]; k.poly('brickwall', P(x), [s, 0, 0]); k.poly('brickwall', P(i), [-s, 0, 0]); const e = P(x), f = P(i); for (let n = 0; n < 4; n++) { const a = e[n], b = e[n + 1], N = [0, b[2] - a[2], a[1] - b[1]]; k.quad(n === 1 || n === 2 ? 'concrete' : 'brickwall', a, b, f[n + 1], f[n], N); } if (near) k.block('relief', [x + s * .1, 6.6, -28.6], [.22, 1.9, 1.7], { skip: s > 0 ? 'w' : 'e' }); }
    const a = x0 + w, b = x1 - w, L = b - a, m = (a + b) / 2;
    k.wall('concrete', [b, z1], [a, z1], 0, H - .3, [{ u: L * .25, w: L * .4, y0: .4, y1: 2.8, depth: .25, glass: 'glass', side: 'frame' }, { u: L * .75, w: L * .4, y0: .4, y1: 2.8, depth: .25, glass: 'glass', side: 'frame' }, { u: L / 2, w: L - 3, y0: 5, y1: 7.6, depth: .25, glass: 'glass', side: 'frame' }]);
    k.quad('roofing', [a, H - .1, z0], [b, H - .1, z0], [b, RY - .15, RZ], [a, RY - .15, RZ], [0, 1, -.2]); k.quad('roofing', [a, H - .1, z1], [b, H - .1, z1], [b, RY - .15, RZ], [a, RY - .15, RZ], [0, 1, .1]);
    k.block('concrete', [m, H - .28, z0 - .15], [L, .5, 1], { skip: 'ew' }); k.block('concrete', [m, H - .28, z1 + .1], [L, .4, .5], { skip: 'ew' });
    k.block('concrete', [m, 3.75, z0 - .1], [L, .5, .8], { skip: 'ew' });
    k.quad('glass', [a, 4, z0 + .35], [b, 4, z0 + .35], [b, H - .5, z0 + .35], [a, H - .5, z0 + .35], [0, 0, -1]); k.quad('void', [a, 0, z0 + 1.2], [b, 0, z0 + 1.2], [b, 3.5, z0 + 1.2], [a, 3.5, z0 + 1.2], [0, 0, -1]);
    const n = near ? 40 : 14; for (let i = 1; i < n; i++) k.block('fin', [a + L * i / n, 6.2, z0 + .02], [near ? .13 : .3, 4.45, .42], { skip: 'bts' });
    if (near) { for (let i = 0; i < 18; i++) k.block('frame', [a + L * (i + .5) / 18, 1.75, z0 + 1.1], [.14, 3.5, .16], { skip: 'bts' }); k.block('frame', [m, 2.6, z0 + 1.1], [L, .16, .14], { skip: 'sew' }); for (let i = 1; i < 10; i++) k.block('concrete', [a + L * i / 10, 1.75, z0 + .1], [.3, 3.5, .4], { skip: 'bt' }); }
    k.within({ x: 1.75, z: z0 - .32 }, () => q.clock(0, 6.3, 1.15, .12, { face: 'white', rim: 'frame' }));
    // Entrance canopies, flat and thin over slender posts.
    k.block('concrete', [4.3, 3.72, -37.6], [19.4, .3, 6.2], { skip: 's' }); k.block('frame', [4.3, 3.72, -40.78], [19.6, .42, .16], { skip: 's' }); k.block('concrete', [-14, 3.7, -35.6], [17, .24, 2.4], { skip: 'se' });
    // Low wings, glazed under deep flat roofs.
    const low = (xa, xb, za, zb, h, brick) => { const A = outward([[xa, za], [xb, za], [xb, zb], [xa, zb]]); A.forEach((p, i) => { const c = A[(i + 1) % 4], l = q.span(p, c); k.wall(brick ? 'brickwall' : 'concrete', p, c, 0, h, l > 5 ? [{ u: l / 2, w: l - 1.4, y0: .45, y1: h - .75, depth: .25, glass: 'glass', side: 'frame', mull: near ? Math.round(l / 2.4) : 0 }] : []); }); const R = outward([[xa - .5, za - .7], [xb + .5, za - .7], [xb + .5, zb + .4], [xa - .5, zb + .4]]); k.prism('frame', R, h, h + .4, { top: false, bottom: true }); k.flat('roofing', R, h + .4); };
    low(x1, 45.3, -39.9, -19.5, 3.9, false); low(-36.8, x0, -37.9, -18.7, 3.9, true);
    if (near) for (const [x, z] of [[24, -30], [36, -27]]) k.block('concrete', [x, 4.7, z], [2.6, .9, 2], { skip: 'b' });
    // Canopy of the first platform.
    k.block('concrete', [-2.6, 3.62, -15.9], [106.7, .3, 6.4], { skip: '' }); for (let i = 0; i < (near ? 14 : 5); i++) k.block('frame', [-54 + i * (near ? 7.9 : 25.7), 1.74, -14.3], [.24, 3.48, .24], { skip: 'bt' });
  });
  void circle; void offset; void rect;
  return k.finish();
}
