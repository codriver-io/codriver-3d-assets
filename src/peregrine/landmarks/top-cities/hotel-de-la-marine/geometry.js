// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, bays, outward } from '../paris-monuments-kit.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: middle of the Concorde front, X along it, the square towards -Z. Ranges are set out on the LiDAR ridges.
export const HALF = 46.2, LOGGIA = 28.4;
const ROOM = { w: 1.5, y0: 8.6, y1: 12.7, mull: 1, bar: .07 }, UPPER = { w: 1.45, y0: 14.4, y1: 16.9, mull: 1, bar: .07 };
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { recess: 'stone', shade: 'void', joint: 'stone', brick: 'trim', paving: 'stone', skylight: 'zinc', door: 'void' } }), { near } = k, FLOOR = 7.6, CORNICE = 19.2, EAVE = 20.2;

  /** Crowning entablature of a front: architrave, dentil band, cornice, then the balustrade over it. */
  function crown(x, L, out = 0, rail = true) {
    k.course('trim', x, L, 17.9, 18.1, .16 + out); k.course('trim', x, L, CORNICE - .3, EAVE, .8 + out);
    if (near) for (let i = 0, n = Math.round(L / 1.2); i < n; i++) k.block('trim', [x - L / 2 + (i + .5) * L / n, CORNICE - .5, -.22 - out], [.5, .4, .44], { skip: 's' });
    if (rail) k.balustrade('stone', x - L / 2, x + L / 2, EAVE, .3, { h: 1.35, t: .45, pitch: 5, gap: .62 });
  }
  /** Bossed ground floor. */
  function base(a, c, list) { k.wall('joint', a, c, 0, 7, list); k.courses('stone', a, c, 0, 7, list, { pitch: near ? .7 : 1.4, h: near ? .58 : 1.2, by: .1, rim: .1, from: .05 }); }

  function pavilion(s) {
    const w = HALF - LOGGIA, mid = s * (LOGGIA + w / 2), a = [-w / 2, 0], c = [w / 2, 0];
    k.within({ x: mid, z: .6 }, () => {
      const doors = [-1, 0, 1].map((i) => ({ u: w / 2 + i * 3.5, w: 2.1, y0: 0, y1: i ? 4.3 : 5.6, arch: !i, depth: .5, glass: i ? 'glass' : 'door', mull: i ? 1 : 0 }));
      base(a, c, doors); k.course('trim', 0, w, 7, FLOOR, .35);
      const list = [-1, 0, 1].flatMap((i) => [{ ...ROOM, u: w / 2 + i * 3.5, w: 1.75, depth: .4, glass: i ? 'glass' : 'lit' }, { ...UPPER, u: w / 2 + i * 3.5, w: 1.6, depth: .4, glass: i === s ? 'lit' : 'glass' }]);
      // Outer strips: a round-headed niche with a statue under a medallion.
      const niches = [-1, 1].map((e) => ({ u: w / 2 + e * 7.1, w: 1.5, y0: 8.7, y1: 12.7, arch: true, depth: .6, glass: 'shade' }));
      k.wall('stone', a, c, FLOOR, 18, [...list, ...niches]);
      if (near) { k.surround('trim', a, c, list, .26, .16, { jambs: true }); for (const e of [-1, 1]) { k.figure('trim', e * 7.1, 8.75, .2, 3, 0, { arm: 0 }); const o = Array.from({ length: 14 }, (_, i) => [e * 7.1 + .85 * Math.cos(i / 7 * Math.PI), 15.4 + 1.1 * Math.sin(i / 7 * Math.PI)]); k.poly('trim', o.map(([x, y]) => [x, y, -.24]), [0, 0, -1]); o.forEach((p, i) => { const q = o[(i + 1) % 14]; k.quad('trim', [...p, -.24], [...q, -.24], [...q, 0], [...p, 0], [p[0] - e * 7.1, p[1] - 15.4, 0]); }); k.boss('stone', e * 7.1, 15.4, -.24, .42, .6, .2, .4, 8); } }
      crown(0, w, .1);
      // Tetrastyle portico in low relief, carrying the pediment.
      k.colonnade('stone', [-5.4, -1.8, 1.8, 5.4], -.95, .62, FLOOR, 17.9, { seg: 10, bell: true, cap: 1.25 });
      k.block('trim', [0, FLOOR - .32, -.85], [13, .6, 1.7], { skip: 's' }); k.block('stone', [0, 18.45, -.85], [12.9, 1.1, 1.7], { skip: 's' });
      k.pediment('trim', 0, 13.7, 19, 3.3, 2.3, 3.4, { field: 'stone', roof: 'zinc', closed: true });
      if (near) { k.block('trim', [0, 19.75, -1.75], [7.6, .3, .5], { skip: 's' }); for (const [x, h, a] of [[0, 1.75, .6], [-1, 1.35], [1, 1.35], [-1.9, 1.05, .5], [1.9, 1.05, -.5], [-2.9, .72], [2.9, .72]]) k.figure('trim', x, 19.9, -1.85, h, -x * .12, { arm: a }); }
      // Trophies of arms either side of the pediment.
      for (const e of [-1, 1]) { const x = e * 7.45; k.block('stone', [x, 21.1, .5], [2.2, 1.8, 1.7], { skip: 'b' }); k.lathe('trim', x, .45, [[1, 22], [.85, 22.6], [.55, 23.1], [.5, 23.7], [0, 24.3]], near ? 8 : 5); if (near) for (const d of [-1, 1]) { k.lathe('trim', x + d * .72, .1, [[.5, 22], [.45, 22.7], [0, 23]], 7); k.limb('trim', [x + d * .3, 22.2, .5], [x + d * 1.15, 23.9, .5], .1, .06, 4); } }
    });
  }
  /** Plain range: roof on two eaves; fronts are added by the callers. */
  function range(x, z, w, d, eave, ridge, hip) { const long = w >= d; k.within({ x, z, r: long ? 0 : Math.PI / 2 }, () => k.roof('zinc', long ? w : d, long ? d : w, eave, ridge - eave, { hip })); }
  const street = (L, n, opt = {}) => {
    const g = bays(n, 1, L - 1, { w: 2, y0: 0, y1: 5, arch: true, depth: .35 }).map((o, i) => ({ ...o, glass: i % 4 === 1 ? 'lit' : i % 4 === 3 ? 'door' : 'glass' }));
    if (opt.court) k.wall('stone', [-L / 2, 0], [L / 2, 0], 0, FLOOR, g); else { base([-L / 2, 0], [L / 2, 0], g); k.course('trim', 0, L, 7, FLOOR, .22); }
    k.facade('stone', L, FLOOR, opt.court ? opt.top || 20 : 18, n, [ROOM, UPPER], { edge: 1, lit: 6, seed: opt.seed, trim: opt.court ? undefined : 'trim' });
  };

  k.within({ x: SPEC.centre[0], z: SPEC.centre[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    // Loggia of twelve giant Corinthian columns over an eleven-arch arcade.
    const L = 2 * LOGGIA, n = 11, pitch = L / n;
    k.within({ z: 1.7 }, () => {
      const a = [-LOGGIA, 0], c = [LOGGIA, 0], arcade = bays(n, 0, L, { w: 3.1, y0: 0, y1: 5.9, arch: true, depth: .9, glass: near ? null : 'void' });
      base(a, c, arcade); k.course('trim', 0, L, 7, FLOOR, .35);
      if (near) {
        k.wall('shade', [LOGGIA, .9], [-LOGGIA, .9], 0, FLOOR, arcade.map((o) => ({ ...o, u: L - o.u, depth: 0 })));
        k.wall('shade', [-LOGGIA, 4.4], [LOGGIA, 4.4], 0, FLOOR, bays(n, 0, L, { w: 2, y0: 0, y1: 4.8, arch: true, depth: .2, glass: 'lit' }));
        for (const s of [-1, 1]) k.quad('shade', [s * LOGGIA, 0, .9], [s * LOGGIA, 0, 4.4], [s * LOGGIA, 6.9, 4.4], [s * LOGGIA, 6.9, .9], [-s, 0, 0]);
        k.flat('shade', [[-LOGGIA, .9], [LOGGIA, .9], [LOGGIA, 4.4], [-LOGGIA, 4.4]], 6.9, false);
      }
      k.flat('stone', [[-LOGGIA, 0], [LOGGIA, 0], [LOGGIA, 4.4], [-LOGGIA, 4.4]], FLOOR);
      k.colonnade('stone', Array.from({ length: n + 1 }, (_, i) => -LOGGIA + .75 + i * (L - 1.5) / n), .75, .62, FLOOR, 17.9, { seg: 10, keep: true, bell: true, cap: 1.25 });
      if (near) for (let i = 0; i < n; i++) k.balustrade('stone', -LOGGIA + .75 + i * (L - 1.5) / n + .85, -LOGGIA + .75 + (i + 1) * (L - 1.5) / n - .85, FLOOR, .5, { h: 1, t: .3, pitch: 9, gap: .55 });
      k.within({ z: 4.4 }, () => { k.facade('recess', L, FLOOR, 18, n, [{ ...ROOM, w: 1.7 }, UPPER], { lit: 3, trim: 'trim' }); });
      for (const s of [-1, 1]) k.quad('stone', [s * LOGGIA, 0, near ? 0 : -1.1], [s * LOGGIA, 0, 4.4], [s * LOGGIA, 18, 4.4], [s * LOGGIA, 18, near ? 0 : -1.1], [-s, 0, 0]);
      for (const s of [-1, 1]) if (near) k.quad('stone', [s * LOGGIA, 0, -1.1], [s * LOGGIA, 0, 0], [s * LOGGIA, EAVE, 0], [s * LOGGIA, EAVE, -1.1], [-s, 0, 0]);
      k.flat('shade', [[-LOGGIA, 0], [LOGGIA, 0], [LOGGIA, 4.4], [-LOGGIA, 4.4]], 17.95, false);
      k.wall('stone', a, c, 17.95, CORNICE); crown(0, L);
    });
    for (const s of [-1, 1]) pavilion(s);
    // Street fronts: rue Royale (+X here) and rue Saint-Florentin.
    for (const s of [-1, 1]) k.within({ x: s * HALF, z: 28.3, r: s * Math.PI / 2 }, () => { street(55.4, 15, { seed: s + 2 }); k.wall('stone', [-27.7, 0], [27.7, 0], 18, CORNICE); crown(0, 55.4); });
    k.within({ z: 56, r: Math.PI }, () => { k.wall('stone', [-HALF, 0], [HALF, 0], 0, 20, []); });
    // Courts: the great court and the glazed Cour de l'Intendant.
    const court = (x0, x1, z0, z1, top) => k.within({ x: (x0 + x1) / 2, z: (z0 + z1) / 2 }, () => { const w = x1 - x0, d = z1 - z0; for (const [r, x, z, l] of [[0, 0, d / 2, w], [Math.PI, 0, -d / 2, w], [Math.PI / 2, -w / 2, 0, d], [-Math.PI / 2, w / 2, 0, d]]) k.within({ x, z, r }, () => street(l, Math.round(l / 4), { court: true, top })); });
    court(-10.5, 30.6, 20.4, 40, 20); court(-35.4, -20.8, 21.4, 39.6, 20);
    k.flat('paving', outward([[-10.5, 20.4], [30.6, 20.4], [30.6, 40], [-10.5, 40]]), .12);
    // Glass over the small court: a shallow faceted lens on diagonal ribs.
    const g = [-28.1, 14.6, 30.5], corners = [[-35.4, 21.4], [-20.8, 21.4], [-20.8, 39.6], [-35.4, 39.6]];
    corners.forEach((p, i) => { const q = corners[(i + 1) % 4]; k.poly('skylight', [[p[0], 17, p[1]], [q[0], 17, q[1]], g], [0, 1, 0]); if (near) k.limb('zinc', [p[0], 17.1, p[1]], [g[0], g[1] + .1, g[2]], .14, .14, 4); });
    if (near) for (let i = 1; i < 6; i++) { const t = i / 6, m = (p) => [p[0] + (g[0] - p[0]) * t, 17.12 + (g[1] - 17) * t, p[1] + (g[2] - p[1]) * t]; corners.forEach((p, j) => k.limb('zinc', m(p), m(corners[(j + 1) % 4]), .08, .08, 3)); }
    // Lead and zinc roofs, low behind the balustrades.
    range(0, 9.6, 2 * HALF - 3.6, 13.4, EAVE, 24.2, 6);
    range(10, 18.3, 53, 4.2, 20, 24, 2); range(10, 46.8, 54, 13.6, 20, 24.8, 5); range(-15.6, 30.5, 10.4, 27, 20, 25.4, 4);
    range(33.6, 30.4, 6, 27, 20, 24.2, 2); range(40.8, 36, 10.4, 39, 20, 22.6, 4); range(-40.6, 34, 10.6, 43, 20, 22.4, 4); range(-28.4, 47.6, 15.4, 16, 20, 22.2, 4);
    k.flat('zinc', outward([[-HALF, 1], [HALF, 1], [HALF, 56], [-HALF, 56]]), 20, true, [[[-10.5, 20.4], [-10.5, 40], [30.6, 40], [30.6, 20.4]], [[-35.4, 21.4], [-35.4, 39.6], [-20.8, 39.6], [-20.8, 21.4]]]);
    for (const [x, z] of [[-38, 13], [-25, 12], [30, 13], [38, 12], [42, 30], [42, 42], [-42, 27], [-42, 41], [-28, 47], [14, 47]]) k.block('trim', [x, 23.4, z], [near ? 2.4 : 2.6, 3.4, .9], { skip: 'b', cap: 'brick' });
    k.lathe('zinc', 0, 7.5, [[.14, 23.4], [.09, 33.5], [0, 33.8]], near ? 6 : 3);
    // Tricolour on the mast.
    ['blue', 'trim', 'red'].forEach((c, i) => { for (const f of [-1, 1]) k.quad(c, [.1 + i * 1.3, 30.9 - i * .08, 7.5 + f * .03], [1.4 + i * 1.3, 30.82 - i * .08, 7.5 + f * .03], [1.4 + i * 1.3, 33.32 - i * .08, 7.5 + f * .03], [.1 + i * 1.3, 33.4 - i * .08, 7.5 + f * .03], [0, 0, f]); });
  });
  return k.finish();
}
