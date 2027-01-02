// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './hotel-de-region-montpellier-parts.js';
import { PALETTES, SPEC } from './config.js';

// Frame: the river front looks to -x, the forecourt lies on the +x side; y = 0 is the esplanade, z = 0 the axis of the great portal.
const W = -12.2, E = 10.8, P = 14.3, S = 19.25, B = 12.05, TOP = 42, rad = Math.PI / 180;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * rad }, () => {
    /** Curtain glazing standing just proud of the wall, with its grid of bars. */
    const curtain = (u0, u1, y0, y1, nu, ny, by = .08) => { k.slab('glass', u0, u1, y0, y1, by); if (!near) { k.slab('frame', (u0 + u1) / 2 - .12, (u0 + u1) / 2 + .12, y0, y1, by + .04, 'tb'); for (const f of [.25, .5, .75]) k.slab('frame', u0, u1, y0 + f * (y1 - y0) - .14, y0 + f * (y1 - y0) + .14, by + .04, 'ew'); return; } for (let i = 1; i < nu; i++) { const u = u0 + (u1 - u0) * i / nu; k.slab('frame', u - .06, u + .06, y0, y1, by + .07, 'tb'); } for (let i = 1; i < ny; i++) { const y = y0 + (y1 - y0) * i / ny; k.slab('frame', u0, u1, y - .06, y + .06, by + .05, 'ew'); } };
    const course = (a, c, list) => k.face(a, c, (L) => { for (const [y0, y1, by] of list) k.slab('trim', 0, L, y0, y1, by); });
    const CORNICES = [[4.4, 4.9, .3], [20.4, 20.7, .15], [27.2, 27.5, .15], [30.6, 31.3, .5], [37.5, 37.8, .15], [40.8, 41.3, .35], [41.3, TOP, .75]];
    /** Stone front with tall double panes, small windows between and beside them. The panes are centred on `c`, `pair` of them. */
    const front = (a, q, c, pair, small) => { const L = Math.hypot(q[0] - a[0], q[1] - a[1]), panes = pair === 2 ? [c - 3, c + 3] : [c], pw = pair === 2 ? 5 : 4.6, bands = [[0, 4.4, 1, 3.7, 0], [4.4, 20.6, 5.4, 20, 1], [20.6, 27.4, 21.3, 26.8, 1], [27.4, 30.6, 28.1, 29.9, 0], [30.6, 37.6, 32, 37, 1], [37.6, TOP, 38.5, 40.3, 0]];
      for (const [y0, y1, w0, w1, tall] of bands) { const o = tall ? panes.map((u) => ({ u, w: pw, y0: w0, y1: w1, depth: .35, glass: 'dark' })) : small.map((u) => ({ u: c + u, w: 1.2, y0: w0, y1: w1, depth: .3 })); if (tall && pair === 2) for (const s of [-1, 1]) o.push({ u: c + s * 7.1, w: 1.1, y0: w0 + .4, y1: w1 - .4, depth: .3 }); k.wall('stone', a, q, y0, y1, o.filter((v) => v.u - v.w / 2 > .3 && v.u + v.w / 2 < L - .3)); }
      if (near) k.face(a, q, () => { for (const [, , w0, w1, tall] of bands) if (tall) { for (const u of panes) { for (let i = 1; i < 5; i++) k.slab('frame', u - pw / 2 + i * pw / 5 - .05, u - pw / 2 + i * pw / 5 + .05, w0, w1, .1, 'tb', -.33); const n = Math.round((w1 - w0) / 1.35); for (let i = 1; i < n; i++) k.slab('frame', u - pw / 2, u + pw / 2, w0 + i * (w1 - w0) / n - .05, w0 + i * (w1 - w0) / n + .05, .08, 'ew', -.33); } if (pair === 2) for (const s of [-1, 1]) for (let y = w0 + 3; y < w1 - 1; y += 3.3) k.slab('stone', c + s * 7.1 - .55, c + s * 7.1 + .55, y, y + .7, .28, 'ew', -.3); } });
      course(a, q, CORNICES); };
    const six = [-7.1, -4.6, -2, 2, 4.6, 7.1];
    front([W, -S], [E, -S], 13.6, 2, six); front([E, S], [W, S], 23 - 13.6, 2, six);
    front([E, -S], [E, -B], (S - B) / 2, 1, [-1.7, 0, 1.7]); front([E, B], [E, S], (S - B) / 2, 1, [-1.7, 0, 1.7]);
    k.wall('stone', [E, -B], [P, -B], 0, TOP); k.wall('stone', [P, B], [E, B], 0, TOP); course([E, -B], [P, -B], CORNICES); course([P, B], [E, B], CORNICES);

    // ---- forecourt side: plain stone piers round a deep portal
    { const a = [P, -B], c = [P, B], L = 2 * B, m = B; k.wall('stone', a, c, 0, 26, [{ u: m, w: 6.2, y0: 0, y1: 24.6, depth: 6, glass: 'glass', keepDepth: true }]); k.wall('stone', a, c, 26, 31, [{ u: m, w: 3.4, y0: 27.2, y1: 30.2, depth: .4 }]); k.wall('stone', a, c, 31, 37.6, [{ u: m, w: 4.8, y0: 32.2, y1: 36.8, depth: .4 }]); k.wall('stone', a, c, 37.6, TOP, [-8.4, 0, 8.4].map((d) => ({ u: m + d, w: d ? 1.3 : 3.2, y0: 38.7, y1: 40.2, depth: .3 })));
      k.face(a, c, () => { for (const d of [-9.9, -5.2, 5.2, 9.9]) { k.slab('stone', m + d - 1.35, m + d + 1.35, 4.8, 25.3, .45); if (near) k.slab('trim', m + d - 1.55, m + d + 1.55, 25.2, 26, .65); } for (const s of [-1, 1]) k.slab('stone', s < 0 ? 0 : m + 3.1, s < 0 ? m - 3.1 : L, 0, 4.5, .7); for (const [y0, y1, by] of [[25.9, 26.6, .7], ...CORNICES.slice(3)]) k.slab('trim', 0, L, y0, y1, by); for (const s of [-1, 1]) k.slab('trim', s < 0 ? 0 : m + 3.1, s < 0 ? m - 3.1 : L, 4.4, 4.9, .9);
        if (near) { for (let y = 3; y < 24; y += 3.2) k.slab('frame', m - 3.1, m + 3.1, y, y + .16, .12, 'ew', -5.98); for (const d of [-1.05, 1.05]) k.slab('frame', m + d - .06, m + d + .06, 0, 24.6, .14, 'tb', -5.98); } }); }

    // ---- river side: glass between the corner turrets, stone portal and frame on the axis
    { const a = [W, S], c = [W, -S], m = S; k.wall('stone', a, c, 0, 28, [{ u: m, w: 10.4, y0: 0, y1: 24, depth: 5, glass: 'glass', keepDepth: true }]); k.wall('stone', a, c, 28, TOP);
      k.face(a, c, (L) => { for (const s of [-1, 1]) { const u0 = s < 0 ? 2.2 : m + 7, u1 = s < 0 ? m - 7 : L - 2.2; curtain(u0, u1, .6, 33.4, 6, 14); }
        for (const s of [-1, 1]) { k.slab('stone', ...(s < 0 ? [m - 7, m - 5.2] : [m + 5.2, m + 7]), 0, 24, 1); } k.slab('stone', m - 7, m + 7, 24, 27.4, 1); k.slab('trim', m - 7.3, m + 7.3, 27.4, 28.1, 1.4); for (const d of [-4.4, 0, 4.4]) k.slab('glass', m + d - (d ? .5 : 2), m + d + (d ? .5 : 2), 25, 26.6, 1.06);
        k.slab('stone', m - 5, m + 5, 28.1, 38, .5); curtain(m - 3.7, m + 3.7, 29.2, 36.6, 4, 5, .58); k.slab('trim', m - 5, m + 5, 37.3, 38.1, .8);
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const u = m + s * (7 + i * 2.7); k.slab('glass', u - .6, u + .6, 34.6, 40, .07); } for (const u of [m - 3, m, m + 3]) k.slab('glass', u - .7, u + .7, 38.6, 40.1, .07);
        for (const s of [-1, 1]) k.slab('trim', ...(s < 0 ? [2.2, m - 5] : [m + 5, L - 2.2]), 33.4, 34, .4); k.slab('trim', 0, L, 40.8, 41.3, .35); k.slab('trim', 0, L, 41.3, TOP, .75);
        if (near) { for (let y = 3; y < 23; y += 3.2) k.slab('frame', m - 5.2, m + 5.2, y, y + .16, .12, 'ew', -4.98); for (const d of [-2.6, 0, 2.6]) k.slab('frame', m + d - .06, m + d + .06, 0, 24, .14, 'tb', -4.98); } }); }
    // Round glass turrets under square stone heads at both river corners.
    for (const s of [-1, 1]) { const x = -12.5, z = s * 19.4, g = near ? 20 : 10, r = 2.15; k.lathe('glass', x, z, [[r, .6], [r, 33.4]], g); k.lathe('stone', x, z, [[r + .15, 0], [r + .15, .6], [r, .6]], g, { crisp: true }); k.lathe('trim', x, z, [[r, 30.6], [r + .28, 30.65], [r + .28, 31.15], [r, 31.2]], g, { crisp: true });
      if (near) { for (let y = 2.9; y < 31; y += 2.35) k.lathe('frame', x, z, [[r, y], [r + .07, y], [r + .07, y + .1], [r, y + .1]], g, { crisp: true }); for (let i = 0; i < 10; i++) { const t = i / 10 * Math.PI * 2; k.block('frame', [x + (r + .03) * Math.cos(t), 15.8, z + (r + .03) * Math.sin(t)], [.1, 30.4, .1], { skip: 'tb' }); } }
      const h = 2.35, R = [[x - h, z - h], [x + h, z - h], [x + h, z + h], [x - h, z + h]]; k.walls('stone', R, 33.4, TOP + .4, (l) => [-.85, .85].map((d) => ({ u: l / 2 + d, w: .95, y0: 34.8, y1: 39.8, depth: .3 }))); k.flat('stone', R, 33.4, false); k.band('trim', R, 33.4, 33.9, .2, { under: true }); k.band('trim', R, 40.9, 41.5, .3, { under: true }); k.band('trim', R, 41.5, TOP + .4, .7, { under: true, lid: true }); }

    // ---- roofs: terrace with its sunken court, raised block over the forecourt side
    const ring = [[W, -S], [E, -S], [E, -B], [P, -B], [P, B], [E, B], [E, S], [W, S]], hole = [[-9.8, -4.4], [-4.2, -4.4], [-4.2, 3.2], [-9.8, 3.2]]; k.flat('roof', ring, TOP, true, [[...hole].reverse()]); k.flat('roof', hole, 38); hole.forEach((p, i) => k.wall('stone', hole[(i + 1) % 4], p, 38, TOP));
    const U = [[-1.6, -B], [P, -B], [P, B], [-1.6, B]]; k.walls('stone', U, TOP, 45); k.band('trim', U, 44.5, 45, .3, { under: true, lid: false }); k.flat('roof', U, 45);
    k.block('stone', [P - 1.6, 46.4, 0], [1.2, 2.8, 7], { skip: 'b' }); for (const d of [-2.1, 0, 2.1]) k.block('glass', [P - .98, 46.2, d], [.08, 1.7, 1.3]); if (near) { k.block('stone', [5, 45.7, -5.5], [5, 1.4, 4], { skip: 'b' }); k.block('stone', [5, 45.7, 5.5], [5, 1.4, 4], { skip: 'b' }); }
  });
  return k.finish();
}
