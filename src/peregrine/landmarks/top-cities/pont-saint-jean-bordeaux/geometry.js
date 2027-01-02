// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont Saint-Jean, Bordeaux (1965): a low prestressed-concrete road bridge on three
// ribs and groups of three round columns. Local frame: +X along the deck from the
// station bank to the right bank, turned -54.9 degrees (the mapped outline's axis);
// drawn with y = 0 on the quay, the river about 1.6 m lower, and brought to the street's level by the profile.
import { masonry } from './pont-saint-jean-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';
import { AXIS, toStreet } from './pont-saint-jean-bordeaux-profile.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { mark: 'walk', pole: 'walk', lamp: 'walk', shade: 'concrete' } }), { near } = k;
  const R = SPEC.road, L = R.halfLengthM, H = R.deckWidthM / 2;
  const top = (x) => R.crownM - R.curve * (x - R.crownXM) ** 2;
  const depth = (x) => { const d = Math.min(...R.piersXM.map((p) => Math.abs(x - p))); return 2.5 + .9 * Math.max(0, 1 - d / 22) ** 2; };
  const stations = (step) => { const s = new Set([-L, L, ...R.piersXM]); for (let x = -L; x < L; x += step) if (![...s].some((q) => Math.abs(q - x) < step * .4)) s.add(x); return [...s].sort((a, c) => a - c); };
  // Sweep an open or closed section [[z, y], ...] along the stations; `out` is a point inside it.
  function sweep(mat, xs, section, inside, closed = true) {
    for (let i = 0; i < xs.length - 1; i++) {
      const a = section(xs[i]), c = section(xs[i + 1]), n = a.length, [iz, iy] = inside(xs[i]);
      for (let j = 0; j < (closed ? n : n - 1); j++) { const p = a[j], q = a[(j + 1) % n], r = c[(j + 1) % n], s = c[j], nz = q[1] - p[1], ny = p[0] - q[0], f = nz * ((p[0] + q[0]) / 2 - iz) + ny * ((p[1] + q[1]) / 2 - iy) < 0 ? -1 : 1; k.quad(mat, [xs[i], p[1], p[0]], [xs[i], q[1], q[0]], [xs[i + 1], r[1], r[0]], [xs[i + 1], s[1], s[0]], [0, ny * f, nz * f]); }
    }
  }
  k.within({ ...AXIS(0), r: R.turnDeg * Math.PI / 180 }, () => {
    const xs = stations(near ? 11 : 18);
    // Road surface, raised pavements and their kerbs.
    sweep('asphalt', xs, (x) => [[-H + R.walkWestM, top(x)], [H - R.walkEastM, top(x)]], (x) => [0, top(x) - 1], false);
    sweep('walk', xs, (x) => [[-H + R.walkWestM, top(x)], [-H + R.walkWestM, top(x) + .2], [-H, top(x) + .2], [-H, top(x) - .35]], (x) => [-H + 1, top(x) - .4], false);
    sweep('walk', xs, (x) => [[H - R.walkEastM, top(x)], [H - R.walkEastM, top(x) + .2], [H, top(x) + .2], [H, top(x) - .35]], (x) => [H - .6, top(x) - .4], false);
    // Slab underside with its cantilevers, then the three ribs.
    const ribs = [-8.6, 0, 8.6], half = 1.7;
    const slab = [[-H, -.35], [-8.6 - half, -.75], [-8.6 + half, -.75], [-half, -.6], [half, -.6], [8.6 - half, -.75], [8.6 + half, -.75], [H, -.35]];
    sweep('concrete', xs, (x) => slab.map(([z, y]) => [z, top(x) + y]), (x) => [0, top(x)], false);
    for (const z of ribs) sweep('concrete', xs, (x) => [[z - half, top(x) - .6], [z - half + .25, top(x) - depth(x)], [z + half - .25, top(x) - depth(x)], [z + half, top(x) - .6]], (x) => [z, top(x) - 1], false);
    for (const [x, d] of [[-L, -1], [L, 1]]) { for (const z of ribs) k.quad('concrete', [x, top(x) - .6, z - half], [x, top(x) - .6, z + half], [x, top(x) - depth(x), z + half - .25], [x, top(x) - depth(x), z - half + .25], [d, 0, 0]); }
    // Piers: three round columns on a common footing, with a cross beam between the ribs.
    for (const x of R.piersXM) {
      const y = top(x) - depth(x);
      for (const z of ribs) { k.lathe('concrete', x, z, [[1.25, -3], [1.25, y - .35], [1.5, y]], near ? 12 : 6); if (near) k.lathe('shade', x, z, [[1.32, -3], [1.32, -.4]], 12); }
      for (const z of [-4.3, 4.3]) k.block('concrete', [x, top(x) - 1.5, z], [1.3, 1.7, 5.4], { skip: 't' });
      k.block('shade', [x, -2.4, 0], [4.4, 1.2, 23]);
    }
    // Abutments that carry the ends down to the banks.
    for (const s of [-1, 1]) { const x = s * L, y = top(x); k.block('concrete', [x + s * 1.6, (y - .35 - 3) / 2, 0], [3.2, y - .35 + 3, 2 * H - 1.4], { skip: 'bt' }); k.quad('asphalt', [x, y, -H + .7], [x + s * 3.2, y, -H + .7], [x + s * 3.2, y, H - .7], [x, y, H - .7], [0, 1, 0]); k.block('concrete', [x + s * .9, y - 3, 0], [2.6, .5, 2 * H - 2], { skip: '' }); }
    // Railings, central strip, lamps.
    for (const z of [-H + .2, H - .2]) {
      if (near) { for (const h of [.35, .75, 1.2]) for (let i = 0; i < xs.length - 1; i++) k.bar('rail', [xs[i], top(xs[i]) + .2 + h, z], [xs[i + 1], top(xs[i + 1]) + .2 + h, z], h > 1 ? .14 : .07, h > 1 ? .12 : .07); for (let x = -L + 1; x < L; x += 3) k.block('rail', [x, top(x) + .8, z], [.1, 1.2, .1], { skip: 'bt' }); }
      else for (const h of [.75, 1.2]) for (let i = 0; i < xs.length - 1; i++) k.bar('rail', [xs[i], top(xs[i]) + .2 + h, z], [xs[i + 1], top(xs[i + 1]) + .2 + h, z], .12, .15);
    }
    // Two strips part the bus lanes (west), the traffic to the right bank (middle) and back (east).
    for (const z of [-1.4, 6.1]) for (let i = 0; i < xs.length - 1; i++) { k.bar('walk', [xs[i], top(xs[i]) + .16, z], [xs[i + 1], top(xs[i + 1]) + .16, z], .3, .32); }
    if (near) for (let x = -L + 4; x < L - 6; x += 13) for (const z of [-5.2, 2.35, 9]) k.quad('mark', [x, top(x) + .1, z - .08], [x + 3, top(x + 3) + .1, z - .08], [x + 3, top(x + 3) + .1, z + .08], [x, top(x) + .1, z + .08], [0, 1, 0]);
    for (let i = 0; i < 12; i++) for (const s of [-1, 1]) {
      const x = -L + 20 + i * (2 * L - 40) / 11, z = s * (H - .5), y = top(x) + .2;
      k.tube('pole', [x, y, z], [x, y + 9.2, z], near ? .13 : .2, near ? .08 : .16);
      k.bar('pole', [x, y + 9.2, z], [x, y + 9.7, z - s * 1.9], near ? .1 : .2, .1); k.block('lamp', [x, y + 9.65, z - s * 2.2], [.35, .18, .8], { skip: '' });
    }
  });
  return toStreet(k.finish());
}
