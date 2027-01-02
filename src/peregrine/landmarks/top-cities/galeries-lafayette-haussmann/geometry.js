// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward, bays, offset } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the block at grade, the front on boulevard Haussmann faces -Z.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { gilt: 'trim' }, far: { trim: 'stone', rail: 'zinc', gilt: 'stone', frame: 'pale', shop: 'glass', lit: 'glass', party: 'stone', plant: 'zinc' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const R = outward([[-65.8, -47.2], [49.9, -47.3], [58.1, -40.3], [59.5, -28], [66.8, 33.3], [42.8, 32.7], [46.3, 49.6], [30.3, 53.4], [27.7, 42.2], [-25.3, 55.4], [-24.2, 52], [-45.9, 11.2], [-49.4, 11.5], [-73.2, -34.2]]), n = R.length, H = 22.2;
    const len = (i) => Math.hypot(R[(i + 1) % n][0] - R[i][0], R[(i + 1) % n][1] - R[i][1]), street = [0, 1, 2, 3, 10, 12, 13], rows = [[9, 11.6], [12.8, 15.4], [16.2, 18.6], [19.4, 21.4]];
    R.forEach((a, i) => { const c = R[(i + 1) % n], L = len(i); if (!street.includes(i)) { k.wall('party', a, c, 0, H, []); return; }
      const m = Math.max(2, Math.round(L / (near ? 3.3 : 5.2))), s = Math.max(1, Math.round(L / 6.6));
      k.wall('stone', a, c, 0, H, [...bays(s, .4, L - .4, { w: (L - .8) / s - 1.1, y0: 0, y1: 6.6, depth: .5, glass: 'shop' }), ...rows.flatMap(([y0, y1], f) => bays(m, .5, L - .5, { w: near ? 1.55 : 2.4, y0, y1, depth: .3 }).map((o, j) => ({ ...o, glass: (j * 7 + f * 5 + i) % 6 === 0 ? 'lit' : 'glass' })))]);
      k.edge(a, c, () => { // running balconies on the second and fifth floors, flat strips between the bays
        for (const y of [12.1, 18.75]) { k.block('trim', [0, y, -.4], [L - .4, .22, .8], { skip: 's' }); k.block('rail', [0, y + .55, near ? -.75 : -.55], [L - .4, .75, near ? .08 : 1.1], { skip: near ? 'b' : 'sb' }); }
        if (near) { k.course('trim', 0, L, 15.6, 15.85, .2); for (let j = 0; j <= m; j += 2) k.block('trim', [-L / 2 + .5 + j * (L - 1) / m, 15.4, -.1], [.7, 13, .2], { skip: 'sbt' }); }
        if (L > 9) { k.quad('awning', [-L / 2, 7.7, 0], [L / 2, 7.7, 0], [L / 2, 7.2, -3.4], [-L / 2, 7.2, -3.4], [0, 1, -.2]); k.quad('awning', [-L / 2, 7.2, -3.4], [L / 2, 7.2, -3.4], [L / 2, 6.5, -3.4], [-L / 2, 6.5, -3.4], [0, 0, -1]); k.quad('party', [-L / 2, 6.7, 0], [L / 2, 6.7, 0], [L / 2, 6.7, -3.36], [-L / 2, 6.7, -3.36], [0, -1, 0]); }
      });
    });
    k.band('trim', R, H, H + .6, .7, { under: true, lid: true });
    // Set-back upper storeys: a zinc slope with dormers, then two bright glazed tiers under the roof terrace.
    k.within({ y: 2.6 }, () => {
    const H = 19.6;
    const U = outward([[-65.8, -47.2], [49.9, -47.3], [58.1, -40.3], [59.5, -28], [66.6, 31], [27.7, 42.2], [-22.5, 53], [-46.4, 11.4], [-49.4, 11.4], [-73.2, -34.2]]), r1 = offset(U, -2.4), r2 = offset(U, -3.4), r3 = offset(U, -6.4);
    k.slope('zinc', offset(U, -.2), H + .6, r1, 25); k.flat('zinc', r1, 25);
    U.forEach((a, i) => { const c = U[(i + 1) % 10], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if ([4, 5, 7].includes(i) || L < 6) return; k.edge(a, c, () => { const m = Math.round(L / (near ? 5 : 8)); for (let j = 0; j < m; j++) k.dormer('trim', 'zinc', -L / 2 + 2 + (j + .5) * (L - 4) / m, 21, .75, 1.9, 2.4, 1.6, { round: true, rise: .5 }); }); });
    const glazed = (r, y0, y1) => r.forEach((a, i) => { const c = r[(i + 1) % r.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 1) return; k.wall('pale', a, c, y0, y1, i === 5 || L < 4 ? [] : bays(Math.max(1, Math.round(L / (near ? 2.6 : 5))), .3, L - .3, { w: near ? 2 : 4, y0: y0 + .9, y1: y1 - .8, depth: .25, glass: 'glass' })); });
    glazed(r2, 25, 29.4); k.band('pale', r2, 29.2, 29.6, .4, { under: true, lid: true }); 
    const pit = rect(37, 33, 6.5, -9.2); glazed(r3, 29.6, 33.6); k.flat('terrace', r3, 33.6, true, [[...pit].reverse()]); k.band('pale', r3, 33.4, 33.9, .3, { under: true });
    if (near) r3.forEach((a, i) => { const c = r3[(i + 1) % r3.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L > 6 && i !== 5) k.edge(a, c, () => { k.quad('glass', [-L / 2, 33.9, .3], [L / 2, 33.9, .3], [L / 2, 35.2, .3], [-L / 2, 35.2, .3], [0, 0, -1]); k.quad('glass', [-L / 2, 33.9, .32], [L / 2, 33.9, .32], [L / 2, 35.2, .32], [-L / 2, 35.2, .32], [0, 0, 1]); }); });
    // The great glass dome sits in a well in the terrace: ribs, rings and a small lantern.
    pit.forEach((a, i) => { const c = pit[(i + 1) % 4]; k.wall('party', c, a, 29.4, 33.6, []); }); k.flat('terrace', pit, 29.4);
    k.within({ x: 6.6, z: -8.6 }, () => {
      const r = 15.6, y0 = 30.2, h = 5.6, seg = near ? 40 : 20, at = (q) => [r * Math.cos(q * Math.PI / 2 * .93), y0 + h * Math.sin(q * Math.PI / 2 * .93)]; k.lathe('pale', 0, 0, [[r + .3, 29.4], [r + .3, 30.2], [r, 30.2]], seg, { crisp: true }); k.lathe('dome', 0, 0, Array.from({ length: near ? 8 : 5 }, (_, i) => at(i / (near ? 7 : 4))), seg);
      if (near) for (let i = 0; i < 20; i++) k.within({ r: i / 20 * Math.PI * 2 }, () => { for (let j = 0; j < 6; j++) { const [a, ya] = at(j / 6), [b, yb] = at((j + 1) / 6), t = i % 2 ? .07 : .14; k.quad('pale', [a, ya + .22, -t], [a, ya + .22, t], [b, yb + .22, t], [b, yb + .22, -t], [.4, 1, 0]); } });
      k.lathe('pale', 0, 0, [[1.9, 35.6], [1.9, 37], [1.2, 37.8], [0, 38.4]], near ? 12 : 6, { crisp: true });
    });
    // Plant and later office floors that rise behind the dome.
    const box = (x0, x1, z0, z1, y0, y1, list) => { k.walls('pale', rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), y0, y1, (i, L) => (list && L > 6 ? bays(Math.round(L / (near ? 3 : 6)), .4, L - .4, { w: near ? 2.2 : 4.4, y0: y1 - 2.9, y1: y1 - .9, depth: .25 }) : [])); k.flat('plant', rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2), y1); };
    box(36, 47, -37, -20, 33.6, 36.5); box(31.5, 53, -19.8, 20, 33.6, 38.6, true); box(-27, 31.3, 7.8, 34, 33.6, 38.6, true); box(-20, 23, 12.6, 33, 38.6, 42.8, true); box(4, 20, 15, 31, 42.8, 45.8); box(-34, -24, -22, -16, 33.6, 35.4); box(-15, -11.9 - .4, -20, -9, 33.6, 36.4);
    if (near) { for (const [x, z] of [[-14, 18], [-14, 25], [-4, 20], [-4, 28]]) k.lathe('plant', x, z, [[1.6, 42.8], [1.6, 44.4], [0, 44.6]], 10, { crisp: true }); for (const [x, z] of [[-52, -32], [-46, -26]]) k.block('party', [x, 34.7, z], [6, 2.2, 4], {}); }
    });
  });
  return k.finish();
}
