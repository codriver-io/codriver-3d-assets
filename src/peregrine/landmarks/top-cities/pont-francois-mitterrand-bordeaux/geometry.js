// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Pont François-Mitterrand, Bordeaux ring road (1993): two parallel haunched concrete
// box girders over the Garonne on flared piers. Local frame: +X along the deck from the
// Bègles bank to Bouliac, turned -43.1 degrees; y = 0 is the bank, the river lies about
// 2.3 m lower. The profile brings it to the ring road's level at both ends.
import { masonry } from './pont-francois-mitterrand-bordeaux-parts.js';
import { SPEC, PALETTES } from './config.js';
import { toStreet } from './pont-francois-mitterrand-bordeaux-profile.js';

/** The mapped edge between the two directions; the barrier stands either side of it. */
const MEDIAN = 1.75;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { mark: 'concrete', pole: 'concrete', lamp: 'concrete', shade: 'concrete' } }), { near } = k;
  const R = SPEC.road, [X0, X1] = R.endsXM, W = R.deckWidthM / 2, C = R.gapM / 2 + W;
  const top = (x) => R.crownM - R.curve * (x - R.crownXM) ** 2;
  const marks = [X0, ...R.piersXM, X1];
  // Girder depth: parabolic haunches, deepest over each pier.
  const depth = (x) => { let i = 0; while (i < marks.length - 2 && x > marks[i + 1]) i++; const a = marks[i], c = marks[i + 1], t = (x - a) / (c - a), lo = i === 0 ? 1 - t : i === marks.length - 2 ? t : Math.abs(2 * t - 1); const u = i === 0 ? t : i === marks.length - 2 ? 1 - t : lo; return R.depthMidM + (R.depthPierM - R.depthMidM) * Math.max(0, u) ** 2; };
  const xs = []; for (let i = 0; i < marks.length - 1; i++) { const n = near ? 12 : 6; for (let j = 0; j < n; j++) xs.push(marks[i] + (marks[i + 1] - marks[i]) * j / n); } xs.push(X1);
  function sweep(mat, section, inside) {
    for (let i = 0; i < xs.length - 1; i++) {
      const a = section(xs[i]), c = section(xs[i + 1]), [iz, iy] = inside(xs[i]);
      for (let j = 0; j < a.length - 1; j++) { const p = a[j], q = a[j + 1], r = c[j + 1], s = c[j], nz = q[1] - p[1], ny = p[0] - q[0], f = nz * ((p[0] + q[0]) / 2 - iz) + ny * ((p[1] + q[1]) / 2 - iy) < 0 ? -1 : 1; k.quad(mat, [xs[i], p[1], p[0]], [xs[i], q[1], q[0]], [xs[i + 1], r[1], r[0]], [xs[i + 1], s[1], s[0]], [0, ny * f, nz * f]); }
    }
  }
  k.within({ x: R.axisM[0], z: R.axisM[1], r: R.turnDeg * Math.PI / 180 }, () => {
    // One roadway over both girders: four lanes left of the axis, three right of it, as mapped.
    sweep('asphalt', (x) => [[-C - W + .5, top(x)], [C + W - .5, top(x)]], (x) => [0, top(x) - 1]);
    for (const s of [-1, 1]) {
      const z0 = s * C;
      for (const e of [s]) sweep('trim', (x) => [[z0 + e * (W - .5), top(x)], [z0 + e * (W - .5), top(x) + .35], [z0 + e * W, top(x) + .35], [z0 + e * W, top(x) - .75]], (x) => [z0 + e * (W - .9), top(x) - .5]);
      // Cantilever slab, inclined webs and the curved soffit.
      sweep('concrete', (x) => { const y = top(x), d = depth(x), b = 3.7 - (d - R.depthMidM) * .16; return [[z0 - W, y - .75], [z0 - 4.1, y - 1.15], [z0 - b, y - d], [z0 + b, y - d], [z0 + 4.1, y - 1.15], [z0 + W, y - .75]]; }, (x) => [z0, top(x) - 1]);
      for (const [x, d] of [[X0, -1], [X1, 1]]) { const y = top(x), h = depth(x); k.poly('concrete', [[x, y, z0 - W], [x, y, z0 + W], [x, y - .75, z0 + W], [x, y - 1.15, z0 + 4.1], [x, y - h, z0 + 3.7], [x, y - h, z0 - 3.7], [x, y - 1.15, z0 - 4.1], [x, y - .75, z0 - W]], [d, 0, 0]); }
      // Piers: an elongated hexagonal shaft whose head flares along the bridge.
      for (const x of R.piersXM) {
        const y = top(x) - depth(x), hex = (a, w) => [[x - a, z0 - w * .55], [x - a * .55, z0 - w], [x + a * .55, z0 - w], [x + a, z0 - w * .55], [x + a, z0 + w * .55], [x + a * .55, z0 + w], [x - a * .55, z0 + w], [x - a, z0 + w * .55]];
        k.walls('concrete', hex(2.2, 3), -4.6, y - 4.3);
        k.loft('concrete', hex(2.2, 3), y - 4.3, hex(4.1, 3.7), y - .9); k.walls('concrete', hex(4.1, 3.7), y - .9, y - .35); k.flat('concrete', hex(4.1, 3.7), y - .35);
        for (const q of [-2.2, 2.2]) k.block('shade', [x, y - .18, z0 + q], [2.6, .36, 1.6], { skip: 'tb' });
        if (near) { k.walls('shade', hex(2.27, 3.07), -4.6, -.8); k.flat('shade', hex(2.27, 3.07), -.8, true, [[...hex(2.2, 3)].reverse()]); }
      }
    }
    // Abutments.
    for (const [x, s] of [[X0, -1], [X1, 1]]) { const y = top(x), h = depth(x); k.block('concrete', [x + s * 2, (y - .1 - 3) / 2, 0], [4, y - .1 + 3, 4 * W + R.gapM], { skip: 'bt' }); k.quad('asphalt', [x, y, -2 * W], [x + s * 4, y, -2 * W], [x + s * 4, y, 2 * W], [x, y, 2 * W], [0, 1, 0]); k.block('concrete', [x - s * .6, (y - h - .1 - 3) / 2, 0], [1.6, y - h - .1 + 3, 4 * W]); }
    // Green parapet rails on the outer edges, a safety barrier in the middle.
    const edge = 2 * W + R.gapM / 2 - .25;
    for (const z of [-edge, edge]) for (let i = 0; i < xs.length - 1; i++) {
      const a = [xs[i], top(xs[i]), z], c = [xs[i + 1], top(xs[i + 1]), z];
      if (near) { for (const h of [.65, .95, 1.4]) k.bar('rail', [a[0], a[1] + h, z], [c[0], c[1] + h, z], h > 1 ? .16 : .1, h > 1 ? .14 : .2); for (let j = 0; j < 3; j++) { const x = a[0] + (c[0] - a[0]) * j / 3; k.block('rail', [x, top(x) + .85, z], [.14, 1.1, .16], { skip: 'bt' }); } } else for (const h of [.95, 1.4]) k.bar('rail', [a[0], a[1] + h, z], [c[0], c[1] + h, z], .14, .15);
    }
    for (const o of [-.5, .5]) for (let i = 0; i < xs.length - 1; i++) if (xs[i] > X0 + 40) k.bar('trim', [xs[i], top(xs[i]) + .45, MEDIAN + o], [xs[i + 1], top(xs[i + 1]) + .45, MEDIAN + o], .3, .8);
    if (near) for (let x = X0 + 6; x < X1 - 6; x += 13) for (const z of [-8.8, -5.2, -1.5, 5.2, 8.8]) k.quad('mark', [x, top(x) + .1, z - .09], [x + 3, top(x + 3) + .1, z - .09], [x + 3, top(x + 3) + .1, z + .09], [x, top(x) + .1, z + .09], [0, 1, 0]);
    // Lamp posts with domed heads on both outer edges.
    for (let i = 0; i < 16; i++) for (const s of [-1, 1]) { const x = X0 + 20 + i * (X1 - X0 - 40) / 15, y = top(x) + .3, z = s * (edge + .1); k.tube('pole', [x, y, z], [x, y + 10.6, z], near ? .14 : .22, near ? .09 : .18); k.bar('pole', [x, y + 10.6, z], [x, y + 10.8, z - s * 1.2], .12, .12); k.lathe('lamp', x, z - s * 1.5, [[.12, y + 10.55], [.5, y + 10.6], [.42, y + 10.9], [0, y + 11.05]], near ? 8 : 4); }
  });
  return toStreet(k.finish());
}
