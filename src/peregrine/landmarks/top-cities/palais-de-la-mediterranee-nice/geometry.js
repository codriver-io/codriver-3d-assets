// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, bays, outward, offset } from './palais-de-la-mediterranee-nice-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +Z is the front on the promenade des Anglais, +X the side on rue du Congrès. y = 0 is the pavement.
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', green: 'glass', sand: 'stone', dark: 'glass' } }), { near } = k;
  const F = 30.2, B = 26, W = -33, E = 31, W2 = -16.5, E2 = 14, CO = 22.6, FL = 11.4, H = 31, MID = -1.4, PIT = 6.67;
  const HORSE = [[[.25, 0], [.62, 0], [.8, 1.3], [.3, 1.5]], [[.3, 1.2], [.95, 1], [1.55, 2.2], [1.25, 3], [.5, 2.4]], [[1, 2.5], [1.5, 2.2], [1.75, 3.2], [1.3, 3.7]], [[1.3, 3.7], [1.6, 3.1], [2.15, 2.95], [2.2, 3.25], [1.7, 3.95]], [[1.3, 1.8], [1.55, 2.2], [2.2, 1.95], [2.1, 1.65]]];
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    const L = E - W, U = (x) => E - x, cx = [-2, -1, 0, 1, 2].map((i) => MID + i * PIT), pav = [-25.6, 22.8];
    // The listed front: five arches under an open colonnade, between two pavilions with tall windows.
    k.wall('stone', [E, F], [W, F], 0, CO, [...cx.map((x) => ({ u: U(x), w: 5.2, y0: 0, y1: 8.4, arch: true, depth: 1, glass: null })), { u: U(MID), w: 32.6, y0: FL, y1: 20.5, depth: .5, glass: null }, ...pav.flatMap((x) => [{ u: U(x), w: 4.5, y0: 0, y1: 8, arch: true, depth: .8, bars: 'green', mull: 3, bar: .05, keepDepth: true }, { u: U(x), w: 6.6, y0: FL, y1: 20.5, depth: 1.1, keepDepth: true }])]);
    // Arcade passage and, above it, the portico open to the court behind.
    const flat = (m, y, up) => k.flat(m, [[W2 - 2, B], [E2 + 2, B], [E2 + 2, F - .4], [W2 - 2, F - .4]], y, up); flat('trim', .12, true); flat('stone', 9.4, false); flat('trim', FL, true); flat('stone', 20.6, false);
    k.wall('sand', [E2 + 2, B], [W2 - 2, B], .1, 9.4, cx.map((x) => ({ u: E2 + 2 - x, w: 4.4, y0: .3, y1: 7.4, arch: true, depth: .3, mull: 2, bar: .07 }))); for (const [x, s] of [[W2 - 2, 1], [E2 + 2, -1]]) for (const [y0, y1] of [[.1, 9.4], [FL, 20.6]]) k.quad('stone', [x, y0, B], [x, y0, F - .5], [x, y1, F - .5], [x, y1, B], [s, 0, 0]);
    for (const i of [-1.5, -.5, .5, 1.5]) { k.lathe('trim', MID + i * PIT, F - .6, [[.78, FL], [.72, 20.6]], near ? 14 : 6, { crisp: true }); if (near) k.block('trim', [MID + i * PIT, FL + .25, F - .6], [1.9, .5, 1.6]); }
    k.wall('stone', [W2, B - .05], [E2, B - .05], 20.5, CO); k.wall('stone', [W2, B - .05], [E2, B - .05], 10.4, FL);
    k.face([E, F], [W, F], () => {
      // Broad fluted pilasters.
      for (const x of [-32, -19.7, 17, 30]) { k.slab('trim', U(x) - 1.15, U(x) + 1.15, 0, 21.4, .35); if (near) for (let i = 0; i < 5; i++) k.slab('trim', U(x) - .95 + i * .42, U(x) - .73 + i * .42, 1, 20.8, .14, 's', .35); }
      for (const x of pav) for (const s of [-1, 1]) k.lathe('trim', U(x) + s * 2.7, -.25, [[.55, FL + .3], [.52, 20.5]], near ? 10 : 5, { crisp: true });
      for (const i of [-2.5, -1.5, -.5, .5, 1.5, 2.5]) k.slab('trim', U(MID + i * PIT) - .55, U(MID + i * PIT) + .55, 0, 5.5, .25);
      if (near) for (const x of [...cx, ...pav]) k.archivolt('trim', [0, 0], [L, 0], U(x), pav.includes(x) ? 5.75 : 5.8, pav.includes(x) ? 2.25 : 2.6, .45, .12);
      // Bowl-shaped balconies with green ironwork.
      for (const x of [...cx, ...pav]) { const w = pav.includes(x) ? 4 : 2.75, g = near ? 9 : 5; for (const [y0, y1, a, d] of [[9.6, 10.3, w * .72, .9], [10.3, 11.2, w, 1.5], [11.2, 11.9, w * .9, 1.3]]) { const ring = Array.from({ length: g }, (_, i) => { const t = i / (g - 1) * Math.PI; return [U(x) + a * Math.cos(t), -d * Math.sin(t) ** .7]; }); k.prism('trim', ring, y0, y1, { bottom: y0 < 11, skip: [] }); } if (near) { k.slab('green', U(x) - w * .75, U(x) + w * .75, 12.55, 12.65, .08, 's', .7); for (let i = 0; i <= 10; i++) { const u = U(x) + (i / 5 - 1) * w * .73; k.slab('green', u - .04, u + .04, 11.9, 12.55, .06, 'stb', .7); } } }
      if (near) for (const x of pav) for (const y of [14.2, 17.2]) k.slab('trim', U(x) - 3.2, U(x) + 3.2, y, y + .16, .14, 's', -1.05);
      // Cornice, frieze with six heads, and the two sculptured pylons.
      k.slab('trim', 0, L, 21.8, CO + .2, 1.1); k.slab('trim', U(16.8), U(-19.6), CO + .2, CO + .7, 1.7); if (near) k.slab('trim', 0, L, 21.3, 21.8, .5);
    });
    k.block('stone', [MID, 24.4, F - 1.3], [34, 4.2, 2], { skip: '' }); k.block('trim', [MID, 26.6, F - 1.3], [34.4, .4, 2.4], { skip: '' });
    k.face([E, F - .3], [W, F - .3], () => { for (const i of [-2.5, -1.5, -.5, .5, 1.5, 2.5]) { const u = U(MID + i * PIT); k.slab('trim', u - .6, u + .6, CO + .7, 26.9, .45); k.boss('trim', u, 26, -.45, .5, .75, .35, i, 7); } if (near) for (const x of cx) k.boss('trim', U(x), 24.7, 0, 1.5, .55, .2, 0, 8); });
    for (const x of pav) { k.block('stone', [x, 25.95, F - 1.4], [12.4, 6.7, 2.4]); k.block('stone', [x, 30.3, F - 1.4], [9.6, 2.1, 2.3], { skip: 'b' });  k.face([x + 6.2, F - .2], [x - 6.2, F - .2], (l) => { for (const s of [-1, 1]) k.figure('trim', l / 2 + s * 3.7, CO + .8, -.35, 5); k.slab('trim', l / 2 - 2.6, l / 2 + 2.6, CO + .8, 30.4, .15); for (const [a, c, y0, y1] of [[-2.7, 2.7, CO + .6, CO + 1], [-2.7, 2.7, 30.1, 30.5], [-2.9, -2.5, CO + .6, 30.5], [2.5, 2.9, CO + .6, 30.5]]) k.slab('trim', l / 2 + a, l / 2 + c, y0, y1, .55); { const c = l / 2, n = near ? 10 : 5, q = 7; k.relief('trim', [Array.from({ length: n + 1 }, (_, i) => { const t = 1 - 2 * i / n; return [c + t * 4.9, 31.3 + .75 * (1 - t * t)]; })], -.15, 2.4, { back: true }); for (let i = 0; i < q; i++) { const a = Math.PI * (.14 + .72 * (i + .5) / q), d = .72 / q * Math.PI * .4, p = (r, t) => [c + r * .62 * Math.cos(t), 24.3 + r * Math.sin(t)]; k.relief('trim', [[p(1, a - d), p(1, a + d), p(4.4, a + d), p(4.9, a), p(4.4, a - d)]], -.42, -.15); } for (const s of [-1, 1]) k.relief('trim', HORSE.map((r) => r.map(([u, y]) => [c + s * (2.55 - u * .95), 23.7 + y * .95])), -.8, -.15); } }); }
    // Pavilion blocks behind the front, the terrace over the portico, and the return front on the side street.
    k.flat('roof', [[W2, B], [E2, B], [E2, F], [W2, F]], CO); for (const [x0, x1] of [[W, W2], [E2, E]]) { k.flat('roof', [[x0, 24.5], [x1, 24.5], [x1, F], [x0, F]], 25); k.wall('stone', x0 === W ? [W2, 24.5] : [E2, B], x0 === W ? [W2, B] : [E2, 24.5], 10.4, 25); k.wall('stone', [x1, F - .2], [x0, F - .2], CO, 25); k.wall('stone', x0 === W ? [W2, B] : [E2, F], x0 === W ? [W2, F] : [E2, B], CO, 25); }
    for (const [x0, x1, e] of [[W, W2, W + .3], [E2, E, E - .3]]) { k.block('trim', [(x0 + x1) / 2, 25.35, F - .35], [x1 - x0, .7, .7]); k.block('trim', [e, 25.35, (23.8 + F) / 2], [.6, .7, F - .7 - 24.5]); }
    k.wall('stone', [W, F], [W, 24.5], 0, 25); k.wall('stone', [W, 24.5], [-30.5, 24.5], 0, 25);
    k.wall('stone', [E, 4], [E, F], 0, CO, bays(4, .8, 25.4, {}).flatMap(({ u }) => [{ u, w: 4, y0: .1, y1: 7.6, arch: true, depth: .6, bars: 'green', mull: 3, bar: .05, keepDepth: true }, { u, w: 3.6, y0: FL, y1: 20.5, depth: .7, mull: 2, bar: .12 }])); k.wall('stone', [28, 4], [E, 4], 0, CO); k.wall('stone', [E, 24.5], [E, F], CO, 25); k.flat('roof', [[27.9, 4], [E, 4], [E, 24.5], [27.9, 24.5]], CO);
    k.face([E, 4], [E, F], (l) => { k.slab('trim', 0, l, 21.8, CO + .2, 1.1); for (let i = 0; i <= 4; i++) { const u = Math.min(l - .9, Math.max(.9, .8 + i * 6.15)); k.slab('trim', u - .75, u + .75, 0, 21.4, .3); } for (const { u } of bays(4, .8, 25.4, {})) k.slab('trim', u - 2.2, u + 2.2, 10.2, 11.6, 1.1); });
    // The hotel of 2004: an H of eight floors, with balconies on both sides of the open front court.
    const H8 = outward([[-30.5, -33], [W2, -33], [W2, -13.5], [11, -13.5], [11, -43], [27, -43], [28, 24.5], [E2, 24.5], [E2, 10.3], [W2, 10.3], [W2, 24.5], [-30.5, 24.5]]), base = (p, c) => { const m = [(p[0] + c[0]) / 2, (p[1] + c[1]) / 2]; return m[0] > W2 - .1 && m[0] < E2 + .1 && m[1] > 9 ? 10.4 : m[0] > W2 - .1 && m[0] < 11.1 && m[1] < 0 && m[1] > -39 ? 11.8 : 0; };
    H8.forEach((p, i) => { const c = H8[(i + 1) % H8.length], l = Math.hypot(c[0] - p[0], c[1] - p[1]), y0 = base(p, c), court = y0 === 10.4 && l > 10; if (l > 10) { const n = Math.round(l / (near || court ? 4.2 : 6)), rows = court ? 7 : y0 ? 6 : 9, h = (H - y0) / rows; k.wall(court ? 'sand' : 'stone', p, c, y0, H, Array.from({ length: rows }, (_, j) => bays(n, .4, l - .4, { w: court ? 3 : near ? 2 : 2.8, y0: y0 + j * h + (court ? .3 : 1), y1: y0 + j * h + 2.6, depth: .2, glass: court ? 'dark' : 'glass' })).flat()); if (court) k.face(p, c, () => { for (let j = 1; j < rows; j++) k.slab('trim', l > 20 ? 1.2 : 0, l > 20 ? l - 1.2 : l, y0 + j * h - .2, y0 + j * h + 1, 1.2); }); } else k.wall('stone', p, c, y0, H); });
    { const q = offset(H8, -.4); k.band('trim', H8, H - .5, H + .3, .25, { under: true }); H8.forEach((_, i) => { const j = (i + 1) % H8.length; k.wall('trim', q[j], q[i], H - .2, H + .3); }); k.flat('roof', q, H - .2); k.flat('trim', H8, H + .3, true, [[...q].reverse()]); }
    for (const [x, z, w, d] of [[-2, -5.5, 28, 3], [-2, 6, 30, 3], [19, -29, 6, 9], [-24, -20, 5, 14]]) k.block('dark', [x, H + .3, z], [w, 1, d]);
    k.flat('roof', [[W2, 10.3], [E2, 10.3], [E2, B], [W2, B]], 10.4); k.flat('lawn', [[W2, -39], [11, -39], [11, -13.5], [W2, -13.5]], 11.8); k.wall('stone', [W2, -39], [11, -39], 0, 11.8, bays(5, 1, 26.5, { w: 3, y0: 1, y1: 4, depth: .3 })); k.wall('stone', [W2, -33], [W2, -39], 0, 11.8); k.wall('stone', [11, -39], [11, -43], 0, 11.8);
  });
  return k.finish();
}
