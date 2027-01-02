// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Brossard REM station and bus terminus. Set-out frame (about the station's OSM centre, before the mapped turn):
// +X along the tracks to the north-east (bearing 66°), +Z towards the bus terminus.
import { masonry, rect, outward } from './station-brossard-rem-parts.js';
import { SPEC, PALETTES } from './config.js';

const TURN = -24.3 * Math.PI / 180;
const HUB = { x: 81, z: -76 }; // the station's OSM centre, seen from the model origin
const DECK = 3.4, ROOF = 7.3, TOP = 7.9; // platform floor, roof soffit, roof top
// the mapped bus terminus, in the set-out frame
const CANOPY = [[-15.9, 32.9], [-22.2, 32.4], [-66.5, 28.7], [-113.6, 25.4], [-275.9, 9.7], [-276.3, 17.5], [-32.6, 38.8], [-36.8, 85.8], [-260.6, 66.7], [-261.1, 74.1], [-21.6, 94.7], [-20.8, 92.7], [-16.2, 35.6]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { timber: 'concrete' } });
  const near = k.near, P = near ? 0.12 : 0.3;
  const dirs = (a, c) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L; return { L, at: (u, y, d = 0) => [a[0] + ux * u + uz * d, y, a[1] + uz * u - ux * d], n: [uz, 0, -ux] }; };
  /** A flat panel standing `by` proud of the face a→c. */
  const panel = (mat, a, c, u0, u1, y0, y1, by = P) => { const { at, n } = dirs(a, c); k.quad(mat, at(u0, y0, by), at(u1, y0, by), at(u1, y1, by), at(u0, y1, by), n); };
  /** A row of panes between y0 and y1 across a face, `pitch` apart, framed by the wall behind. */
  const panes = (mat, a, c, y0, y1, pitch, gap = .2) => { const { L } = dirs(a, c), n = Math.max(1, Math.round(L / (near ? pitch : pitch * 2))), w = L / n; for (let i = 0; i < n; i++) panel(mat, a, c, i * w + gap / 2, (i + 1) * w - gap / 2, y0, y1); };

  /** A flat roof slab with a white fascia and a timber soffit over a rectangle. */
  const slab = (x0, x1, z0, z1, y0, y1) => {
    const ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
    k.walls('white', ring, y0, y1, null, { keep: true });
    k.flat('roof', ring, y1); k.flat('timber', ring, y0, false);
  };

  /** One platform hall. `out` is the side facing away from the tracks (-1 north, +1 south). */
  function hall(x0, x1, z0, z1, out) {
    const zo = out < 0 ? z0 : z1, zi = out < 0 ? z1 : z0;
    const face = (z, s) => (s < 0 ? [[x0, z], [x1, z]] : [[x1, z], [x0, z]]); // outside on the left
    // the concrete storey under the platform
    const ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
    k.walls('concrete', ring, 0, DECK, null, { keep: true });
    k.band('white', ring, DECK - .15, DECK + .25, .18, { lid: false, solid: false });
    // platform level
    k.walls('white', ring, DECK + .25, ROOF, null, { keep: true });
    const [oa, oc] = face(zo, out), [ia, ic] = face(zi, -out);
    // a track runs along both sides of each hall: clear screen doors between white posts, a dark header, a clear strip under the eaves
    const L = x1 - x0, n = Math.round(L / (near ? 3 : 6)), w = L / n;
    for (const [a, c] of [[oa, oc], [ia, ic]]) for (let i = 0; i < n; i++) {
      panel('frame', a, c, i * w + .2, (i + 1) * w - .2, DECK + .3, 6.1, P);
      for (let j = 0; j < (near ? 2 : 1); j++) { const m = (w - .4) / (near ? 2 : 1); panel('glass', a, c, i * w + .2 + j * m + .1, i * w + .2 + (j + 1) * m - .1, DECK + .4, 5.4, P * 2); }
      panel('glass', a, c, i * w + .2, (i + 1) * w - .2, 6.3, ROOF - .12);
    }
    // the gable ends
    for (const [a, c] of [[[x0, z0], [x0, z1]], [[x1, z1], [x1, z0]]]) { panes('glass', a, c, DECK + .5, 6.1, 2.2, .2); panes('glass', a, c, 6.3, ROOF - .12, 2.2, .2); }
    slab(x0 - .6, x1 + .6, z0 - .7, z1 + .7, ROOF, TOP - .05);
  }

  /** The frosted upper box of the entrance, hung proud of the glazed ground floor. */
  function box(x0, x1, z0, z1, y0, y1) {
    const ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
    ring.forEach((p, i) => { const q = ring[(i + 1) % 4]; k.wall('white', p, q, y0, y1, []); panes('frost', p, q, y0 + .25, y1 - .3, 1.9, .14); });
    k.flat('roof', ring, y1); k.flat('white', ring, y0, false);
  }

  /** Glazed ground floor: white frame, tall panes, a louvre band over them. */
  function glazed(x0, x1, z0, z1, top) {
    const ring = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % 4], { L } = dirs(p, q);
      k.wall('white', p, q, 0, top, []);
      panes('glass', p, q, .15, top - .95, 1.8, .12);
      const n = Math.max(1, Math.round(L / (near ? 1.8 : 3.6)));
      for (let j = 0; j < n; j++) panel('frame', p, q, j * L / n + .2, (j + 1) * L / n - .2, top - .75, top - .2);
    });
    k.flat('roof', ring, top);
  }

  function station() {
    hall(-34.4, 64, -16.4, -7.6, -1);
    hall(-34.4, 62, -.8, 12.8, 1);
    // west entrance block: the concourse runs under the tracks from the parking side to the buses
    glazed(-58.4, -34.4, -21.2, 22, DECK);
    box(-59.6, -34.4, -22.4, -7.6, DECK + .5, 6.5);
    box(-48.4, -34.4, -.8, 23, DECK + .5, 6.5);
    // the entrance: doors, a dark sign band without lettering, and a canopy on the parking side
    const a = [-58.4, -21.2], c = [-34.4, -21.2];
    panel('frame', a, c, 8.6, 14.6, 2.55, 3.15, P * 2);
    for (let i = 0; i < 4; i++) panel('frame', a, c, 9 + i * 1.3, 9.12 + i * 1.3, 0, 2.55, P * 2);
    k.block('concrete', [-33.9, 1.7, -20], [1.0, 3.4, 5], { skip: 'b' });
    // walkway to the bus terminus
    glazed(-33.6, -22.2, 12.8, 22.6, 4.2);
    glazed(-22.2, -14.8, 13.4, 33, 4.2);
    slab(-34.2, -21.8, 12.8, 23.2, 4.2, 4.55);
    slab(-22.8, -14.4, 13.2, 33.2, 4.2, 4.56);
  }

  function terminus() {
    const ring = outward(CANOPY), y0 = 3.85, y1 = 4.35;
    k.walls('white', ring, y0, y1, null, { keep: true });
    k.flat('roof', ring, y1); k.flat('timber', ring, y0, false);
    // arms: [start, end] of the outer edge (away from the bus yard) and of the yard edge
    const arms = [
      { out: [[-275.6, 10.4], [-34, 31.4]], yard: [[-275.9, 16.6], [-34, 37.8]] },
      { out: [[-260.9, 73.4], [-24, 93.8]], yard: [[-260.7, 67.4], [-37.4, 86.4]] },
      { out: [[-17.2, 36], [-21.8, 92.6]], yard: [[-31.6, 40], [-35.6, 84]] },
    ];
    for (const { out, yard } of arms) {
      const L = Math.hypot(out[1][0] - out[0][0], out[1][1] - out[0][1]), n = Math.round(L / (near ? 9 : 18));
      const lerp = (e, t) => [e[0][0] + (e[1][0] - e[0][0]) * t, e[0][1] + (e[1][1] - e[0][1]) * t];
      for (let i = 0; i <= n; i++) {
        const t = .005 + i / n * .99;
        for (const e of [out, yard]) { const [x, z] = lerp(e, t), o = lerp(e === out ? yard : out, t), d = Math.hypot(o[0] - x, o[1] - z), px = x + (o[0] - x) / d * .7, pz = z + (o[1] - z) / d * .7; k.beam(e === out ? 'white' : 'frame', [px, 0, pz], [px, y0, pz], .26, .26); }
      }
      // a continuous glass screen along the outer posts
      for (let i = 0; i < n; i++) {
        const pt = (t) => { const [x, z] = lerp(out, .005 + t / n * .99), o = lerp(yard, .005 + t / n * .99), d = Math.hypot(o[0] - x, o[1] - z); return [x + (o[0] - x) / d * .7, z + (o[1] - z) / d * .7]; };
        const p = pt(i + .02), q = pt(i + .98);
        // a thin screen with a face on each side, a white head rail over it
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (q[1] - p[1]) / l * .05, nz = -(q[0] - p[0]) / l * .05;
        for (const [y, h, mat] of [[.25, 2.6, 'frost'], [2.6, 2.75, 'white']]) for (const side of [1, -1]) k.quad(mat, [p[0] + nx * side, y, p[1] + nz * side], [q[0] + nx * side, y, q[1] + nz * side], [q[0] + nx * side, h, q[1] + nz * side], [p[0] + nx * side, h, p[1] + nz * side], [nx * side, 0, nz * side]);
        k.quad('white', [p[0] + nx, 2.75, p[1] + nz], [q[0] + nx, 2.75, q[1] + nz], [q[0] - nx, 2.75, q[1] - nz], [p[0] - nx, 2.75, p[1] - nz], [0, 1, 0]);
      }
    }
  }

  k.within({ x: HUB.x, z: HUB.z, r: TURN }, () => { station(); terminus(); });
  return k.finish();
}
