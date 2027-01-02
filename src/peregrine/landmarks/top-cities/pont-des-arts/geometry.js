// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the bridge; X runs along it to the Louvre, Z across. y = 0 is the low quay, the Seine lies below it.
export const PIERS = [-56, -33.8, -11.4, 10.8, 32.8, 55], ENDS = [-75.6, 76], WATER = -2.6, DECK = 6, MID = .35, HALF = 5.2;
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { cap: 'stone', rail: 'iron', gilt: 'iron' } }), { near } = k;
  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => k.within({ z: MID }, () => {
    const TOP = 1.4, CROWN = DECK - .75;
    // Long stone piers with rounded cutwaters.
    const boat = (l, w, n) => { const p = []; for (const s of [1, -1]) for (let i = 0; i <= n; i++) { const t = Math.PI * i / n; p.push([s * w / 2 * Math.cos(t), s * (l / 2 - w / 2 + w / 2 * Math.sin(t))]); } return p; };
    for (const x of PIERS) k.within({ x }, () => {
      const n = near ? 7 : 3; k.loft('stone', boat(14.6, 3.1, n), WATER - .35, boat(14.2, 2.7, n), TOP - .5); k.band('cap', boat(14.2, 2.7, n), TOP - .5, TOP, .15, { lid: true });
      if (near) k.block('iron', [0, TOP + .15, 0], [.9, .3, 10.4], {});
    });
    // Seven shallow arches, each of slender ribs; the upper curve carries on over the pier.
    const bar = (z, pts, w, h) => { for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L * h / 2, ny = (b[0] - a[0]) / L * h / 2, q = (p, e, s) => [p[0] + nx * e, p[1] + ny * e, z + s * w / 2]; for (const s of [-1, 1]) k.quad('iron', q(a, -1, s), q(b, -1, s), q(b, 1, s), q(a, 1, s), [0, 0, s]); k.quad('iron', q(a, -1, -1), q(a, -1, 1), q(b, -1, 1), q(b, -1, -1), [-nx, -ny, 0]); k.quad('iron', q(a, 1, -1), q(a, 1, 1), q(b, 1, 1), q(b, 1, -1), [nx, ny, 0]); } };
    const stops = [ENDS[0], ...PIERS, ENDS[1]], ribs = near ? [-4.6, -2.3, 0, 2.3, 4.6] : [-4.6, 4.6], N = near ? 14 : 8;
    for (let s = 0; s + 1 < stops.length; s++) {
      const a = stops[s] + .25, b = stops[s + 1] - .25, m = (a + b) / 2, h = (b - a) / 2, y = (x) => TOP + .25 + (CROWN - TOP - .25) * (1 - ((x - m) / h) ** 2);
      for (const z of ribs) { bar(z, [...Array(N + 1)].map((_, i) => { const x = a + (b - a) * i / N; return [x, y(x)]; }), .26, near ? .42 : .5);
        // Struts from the top of the post down to the arch, and the flat upper curve.
        if (near || Math.abs(z) > 4) for (const [p, e] of [[a, 1], [b, -1]]) { const q = p + e * h * .3, u = p + e * h * .56; bar(z, [[p, DECK - .85], [q, y(q)]], .16, .22); bar(z, [[p, DECK - .72], [p + e * h * .3, DECK - .92], [u, y(u) + .1]], .18, .24); } }
      if (near) for (const e of [.18, .4, .6, .82]) { const x = a + (b - a) * e; k.block('iron', [x, y(x), 0], [.16, .2, 9.2], { skip: '' }); }
    }
    for (const x of PIERS) for (const z of ribs) k.block('iron', [x, (TOP + DECK - .5) / 2, z], [near ? .28 : .4, DECK - .5 - TOP, near ? .28 : .4], { skip: 'bt' });
    // Plank deck between iron girders.
    const L = ENDS[1] - ENDS[0], c = (ENDS[0] + ENDS[1]) / 2; k.block('iron', [c, DECK - .33, 0], [L, .46, 2 * HALF], { skip: 't' }); k.quad('wood', [ENDS[0], DECK, -HALF], [ENDS[1], DECK, -HALF], [ENDS[1], DECK, HALF], [ENDS[0], DECK, HALF], [0, 1, 0]); for (const s of [-1, 1]) k.quad('iron', [ENDS[0], DECK - .1, s * HALF], [ENDS[1], DECK - .1, s * HALF], [ENDS[1], DECK, s * HALF], [ENDS[0], DECK, s * HALF], [0, 0, s]);
    // Railings: posts, three rails and long crossed bars.
    for (const s of [-1, 1]) {
      const z = s * (HALF - .12), n = near ? 58 : 28; for (const [y, t] of near ? [[DECK + .16, .06], [DECK + .82, .05], [DECK + 1.12, .1]] : [[DECK + 1.08, .16]]) k.block('rail', [c, y, z], [L, t, t], { skip: '' });
      for (let i = 0; i <= n; i++) { const x = ENDS[0] + L * i / n; k.block('rail', [x, DECK + .56, z], [near ? .08 : .14, 1.12, near ? .08 : .14], { skip: 'bt' }); if (near && i < n) { const w = L / n; for (const [p, q] of [[.18, .8], [.8, .18]]) k.limb('rail', [x, DECK + p, z], [x + w, DECK + q, z], .028, .028, 3); } }
      // Paired lanterns over the piers.
      for (const x of [...PIERS, ...ENDS]) { k.lathe('iron', x, z, near ? [[.24, DECK], [.2, DECK + .9], [.09, DECK + 1.2], [.07, DECK + 3.9]] : [[.16, DECK], [.12, DECK + 3.9]], near ? 7 : 4); for (const e of near ? [-.28, .28] : [0]) { const y = DECK + 3.9 + (e > 0 ? .35 : 0); if (near) k.limb('iron', [x, DECK + 3.6, z], [x + e, y, z], .05, .05, 4); k.lathe('lamp', x + e, z, [[.11, y], [.2, y + .55]], near ? 6 : 4, { facet: true }); k.lathe('iron', x + e, z, [[.25, y + .55], [.08, y + .78], [0, y + .95]], near ? 6 : 4, { facet: true }); } }
    }
    if (near) for (let i = 0; i < 9; i++) k.block('wood2', [-60 + i * 15, DECK + .24, 0], [2.6, .48, .9], {});
    // Stone abutments with steps down to flat ground (buried in the quay where the land is real).
    for (const [x, s, w] of [[ENDS[0], -1, 17], [ENDS[1], 1, 12.4]]) k.within({ x, r: s * Math.PI / 2 }, () => {
      k.block('stone', [0, (WATER - .35 + DECK) / 2, -1.7], [w, DECK - WATER + .35, 3.4], { skip: 'b' }); k.steps('stone', 0, 11, -3.4, DECK, 18, .31, {});
      for (const e of [-1, 1]) { k.block('cap', [e * (w / 2 - .25), DECK + .5, -1.7], [.5, 1, 3.4], {}); if (w / 2 - HALF > .6) k.block('cap', [e * (w / 2 + HALF) / 2, DECK + .5, -.25], [w / 2 - HALF - .2, 1, .5], {}); k.poly('stone', [[e * 5.75, 0, -3.4], [e * 5.75, 0, -9.2], [e * 5.75, .9, -9.2], [e * 5.75, DECK + .9, -3.4]], [e, 0, 0]); k.poly('stone', [[e * 5.5, 0, -3.4], [e * 5.5, 0, -9.2], [e * 5.5, .9, -9.2], [e * 5.5, DECK + .9, -3.4]], [-e, 0, 0]); k.quad('cap', [e * 5.5, .9, -9.2], [e * 5.75, .9, -9.2], [e * 5.75, DECK + .9, -3.4], [e * 5.5, DECK + .9, -3.4], [0, 1, -.5]); k.quad('stone', [e * 5.5, 0, -9.2], [e * 5.75, 0, -9.2], [e * 5.75, .9, -9.2], [e * 5.5, .9, -9.2], [0, 0, -1]); }
    });
  }));
  return k.finish();
}
