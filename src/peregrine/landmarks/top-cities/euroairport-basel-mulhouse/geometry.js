// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// EuroAirport Basel-Mulhouse-Freiburg: the glazed terminal under its thin eave
// on tree-shaped columns (extensions of 2002-2005), the 1970 core with the
// control tower, and the Y-shaped pier with its round dome. y = 0 is the apron.
// No aircraft and no lettering.
import { masonry, rect, circle, bays } from './euroairport-basel-mulhouse-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { louvre: 'frame', steel: 'frame', plant: 'roof', skylight: 'roof', cab: 'dark', soffit: 'frame' } }), { near } = k;
  const range = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };

  // A glazed curtain wall from a to b (outside on the left hand) with its grid.
  function curtain(a, b, y0, y1, { pitch = 4, floor = 3.8, glass = 'glow', bar = .14 } = {}) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, n = [uz, 0, -ux];
    const at = (u, y, d = 0) => [a[0] + ux * u + n[0] * d, y, a[1] + uz * u + n[2] * d];
    k.quad(glass, at(0, y0), at(L, y0), at(L, y1), at(0, y1), n);
    for (const u of range(0, L, near ? pitch : pitch * 3)) k.bar('frame', at(u, y0, near ? .15 : .55), at(u, y1, near ? .15 : .55), near ? bar * 1.3 : .7, near ? bar : .5);
    for (const y of range(y0, y1, near ? floor : floor * 2.2).slice(1, -1)) k.bar('frame', at(0, y, near ? .15 : .55), at(L, y, near ? .15 : .55), near ? bar : .5, near ? bar * 1.6 : .7);
  }

  // ---- the terminal, set out along its own axis ----
  k.within({ x: 60, z: -50, r: 65 * Math.PI / 180 }, () => {
    const U0 = -100, U1 = 82, VR = -76, VA = 3, H = 19;
    const N0 = -39.5, N1 = 29, ND = -66;
    // Flat roof: a U round the old core.
    const roofRing = [[U0, VR], [U1, VR], [U1, VA], [N1, VA], [N1, ND], [N0, ND], [N0, VA], [U0, VA]];
    k.flat('roof', roofRing, H);
    // Faces of the roof notch, down to the lower roofs.
    k.wall('concrete', [N1, VA], [N1, -16], 8.4, H); k.wall('concrete', [N1, -16], [N1, ND], 16, H);
    k.wall('concrete', [N0, ND], [N0, -16], 16, H); k.wall('concrete', [N0, -16], [N0, VA], 8.4, H);
    k.wall('concrete', [N1, ND], [N0, ND], 16, H);
    // Road front and both ends: glass from the ground to the eave.
    curtain([U0, VR], [U1, VR], .1, H - .5, { pitch: 3.6 });
    curtain([U0, VA], [U0, VR], .1, H - .5, { pitch: 3.6 });
    curtain([U1, VR], [U1, VA], .1, H - .5, { pitch: 3.6 });
    // Apron side: concrete ground floor, glazed floors above, either side of the notch.
    for (const [a, b] of [[U0, N0], [N1, U1]]) {
      const L = b - a, count = Math.round(L / (near ? 4.5 : 12));
      k.wall('concrete', [b, VA], [a, VA], 0, 7.5, bays(count, 0, L, { w: L / count - (near ? 1.4 : 3), y0: 1, y1: 4.2, depth: .25, glass: 'dark' }));
      curtain([b, VA], [a, VA], 7.5, H - .5, { pitch: 4.5 });
    }
    // The thin overhanging eave: fascia, top and soffit.
    const E = [[U0 - 5, VR - 7], [U1 + 5, VR - 7], [U1 + 5, VA + 1.5], [N1, VA + 1.5], [N1, VA], [U1, VA], [U1, VR], [U0, VR], [U0, VA], [N0, VA], [N0, VA + 1.5], [U0 - 5, VA + 1.5]];
    for (let i = 0; i < E.length; i++) { const a = E[i], b = E[(i + 1) % E.length]; k.wall('frame', a, b, H - .7, H + .45); }
    k.flat('frame', E, H + .45); k.flat('soffit', E, H - .7, false);
    // Tree columns: a shaft that splits into two arms under the eave.
    const tree = (p, along) => {
      const at = (s, out, y) => [p[0] + along[0] * s + along[1] * out, y, p[1] + along[1] * s - along[0] * out];
      k.tube('frame', at(0, 0, 0), at(0, 0, 12.2), .42, .36, near ? 6 : 3);
      for (const s of [-1, 1]) k.tube('frame', at(0, 0, 11.8), at(s * 5.4, 1.4, H - .75), .26, .2, near ? 5 : 3);
      k.tube('frame', at(0, 0, 11.8), at(0, 3, H - .75), .24, .2, near ? 5 : 3);
    };
    for (const u of range(U0 + 6, U1 - 6, 12.3)) tree([u, VR - 3], [1, 0]);
    for (const v of range(VR + 8, VA - 8, 16)) { tree([U0 - 2.4, v], [0, -1]); tree([U1 + 2.4, v], [0, 1]); }
    // Sun louvres in front of the two end bays of the road front and of the ends.
    for (let y = 5.5; y <= 14.5; y += near ? .9 : 3) {
      for (const [a, b] of [[U0 + 1, U0 + 30], [U1 - 30, U1 - 1]]) k.bar('louvre', [a, y, VR - 1.1], [b, y, VR - 1.1], near ? .12 : .5, near ? .55 : .6, true);
      k.bar('louvre', [U0 - 1.1, y, VR + 3], [U0 - 1.1, y, VA - 3], near ? .55 : .6, near ? .12 : .5, true);
    }
    // Entrance canopies and doors along the road front.
    for (const u of [-63.5, -28, 16.5, 54]) {
      k.block('frame', [u, 5, VR - 7.5], [9, .45, 12], { skip: '' });
      for (const s of [-4, 4]) k.tube('steel', [u + s, 0, VR - 13], [u + s, 4.8, VR - 13], .18, .18, near ? 6 : 3);
      k.block('dark', [u, 2, VR - .4], [7, 3.8, .5], { skip: 'sb' });
    }
    // Two fields of pyramid rooflights.
    for (const [a, b] of [[-88, -56], [43, 75]]) {
      const nu = near ? 4 : 2, nv = near ? 6 : 3, du = (b - a) / nu, dv = 48 / nv;
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const x = a + du * (i + .5), z = -66 + dv * (j + .5), w = du - .9, d = dv - .9;
        k.spire('skylight', rect(w, d, x, z), H + .04, H + 1.7);
      }
    }
    // The older core: offices round a roof court.
    const core = [[N0, ND], [N1, ND], [N1, -16], [N0, -16]];
    k.flat('plant', core, 16, true, [[[-6, -58], [22, -58], [22, -40], [-6, -40]]]);
    k.flat('gravel', [[-6, -58], [22, -58], [22, -40], [-6, -40]], 12.3);
    for (const [a, b] of [[[-6, -58], [-6, -40]], [[-6, -40], [22, -40]], [[22, -40], [22, -58]], [[22, -58], [-6, -58]]]) k.wall('concrete', a, b, 12.3, 16);
    // Its apron face with the gridded windows, above the lower roof.
    for (const [y0, y1] of [[8.4, 12], [12, 16]]) k.wall('concrete', [N1, -16], [N0, -16], y0, y1, bays(near ? 22 : 9, .5, N1 - N0 - .5, { w: near ? 2.3 : 5.5, y0: y0 + .8, y1: y1 - .7, depth: .2, glass: 'dark', keepDepth: true }));
    for (const [x, z, w, h, d] of [[-30, -55, 8, 2.2, 10], [-31, -28, 6, 1.6, 8], [10, -28, 12, 1.4, 6], [24, -62, 7, 2, 5]]) k.block('plant', [x, 16 + h / 2, z], [w, h, d]);
    // Lower hall towards the apron, under an open cross-braced steel roof.
    k.flat('gravel', [[N0, -16], [N1, -16], [N1, VA], [N0, VA]], 8.4);
    curtain([N1, VA], [N0, VA], .1, 8.4, { pitch: 3.4, floor: 4 });
    const xs = range(N0, N1, near ? 8.5 : 17);
    for (const z of [-15.4, -6, VA - .3]) k.bar('steel', [N0, H - .2, z], [N1, H - .2, z], near ? .35 : .8);
    for (const x of xs) k.bar('steel', [x, H - .2, -15.4], [x, H - .2, VA - .3], near ? .35 : .8);
    if (near) for (let i = 0; i < xs.length - 1; i++) for (const [z0, z1] of [[-15.4, -6], [-6, VA - .3]]) {
      k.bar('steel', [xs[i], H - .25, z0], [xs[i + 1], H - .25, z1], .18); k.bar('steel', [xs[i + 1], H - .3, z0], [xs[i], H - .3, z1], .18);
    }
    for (const x of xs) k.tube('steel', [x, 8.4, VA - .6], [x, H - .3, VA - .6], .2, .2, near ? 5 : 3);

    // ---- the control tower ----
    const tx = -16.5, tz = -41.5;
    k.walls('tower', rect(8.4, 8.4, tx, tz), 16, 31);
    for (const [mx, mz, sx, sz] of [[0, -1, 1, 0], [0, 1, 1, 0], [-1, 0, 0, 1], [1, 0, 0, 1]]) for (const o of near ? [-2.2, 0, 2.2] : [0]) {
      const c = [tx + mx * 4.32 + sx * o, tz + mz * 4.32 + sz * o];
      const w = near ? .4 : 1.6;
      k.quad('dark', [c[0] - sx * w, 18, c[1] - sz * w], [c[0] + sx * w, 18, c[1] + sz * w], [c[0] + sx * w, 29.5, c[1] + sz * w], [c[0] - sx * w, 29.5, c[1] - sz * w], [mx, 0, mz]);
    }
    k.walls('tower', rect(10.4, 10.4, tx, tz), 31, 37.2); k.flat('tower', rect(10.4, 10.4, tx, tz), 37.2); k.flat('tower', rect(10.4, 10.4, tx, tz), 31, false);
    for (let y = 31.9; y < 36.6; y += near ? .75 : 2.3) k.walls('louvre', rect(10.75, 10.75, tx, tz), y, y + (near ? .28 : .9));
    const oct = (r) => circle(r, 8, tx, tz, Math.PI / 8);
    k.walls('tower', oct(4.6), 37.2, 38.6);
    k.flat('tower', oct(6.3), 38.6, false); k.walls('frame', oct(6.3), 38.6, 39.2);
    k.loft('cab', oct(5.9), 39.2, oct(6.9), 42.6);
    k.flat('frame', oct(6.3), 39.2);
    if (near) { const lo = oct(6.02), hi = oct(7.02); lo.forEach((p, i) => k.bar('frame', [p[0], 39.2, p[1]], [hi[i][0], 42.6, hi[i][1]], .16)); }
    k.walls('frame', oct(7.4), 42.6, 43.5); k.flat('soffit', oct(7.4), 42.6, false); k.flat('roof', oct(7.4), 43.5);
    k.walls('dark', oct(3.2), 43.5, 45); k.flat('dark', oct(3.2), 45);
    k.tube('frame', [tx, 45, tz], [tx, 51.5, tz], .22, .1, near ? 6 : 3);
    if (near) for (const [dx, dz] of [[-2, 1], [2.2, -1.2], [0, 2.4]]) k.tube('frame', [tx + dx, 45, tz + dz], [tx + dx, 47.6, tz + dz], .09, .05, 4);

    // Link hall between the terminal and the pier.
    const link = [[-23, VA], [15.5, VA], [15.5, 55], [-23, 55]];
    for (const [a, b] of [[link[1], link[2]], [link[2], link[3]], [link[3], link[0]]]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), count = Math.round(L / (near ? 4 : 10));
      k.wall('concrete', a, b, 0, 4, bays(count, 0, L, { w: L / count - (near ? 1.6 : 3.4), y0: .9, y1: 3, depth: .2, glass: 'dark' }));
      curtain(a, b, 4, 7.8, { pitch: 3, floor: 8 });
      k.wall('frame', a, b, 7.8, 8.6);
    }
    k.flat('gravel', link, 8.6);
    for (const [x, z, w, d] of [[-8, 24, 5, 12], [6, 40, 6, 8]]) k.block('plant', [x, 9.4, z], [w, 1.6, d]);
  });

  // The annex that runs south-south-east along the apron from the terminal's end.
  {
    const annex = k.walls('concrete', [[95, 30], [117, 28], [127, 35], [141, 64], [170, 126], [151.4, 134.6], [123.5, 73], [104, 34]], 0, 8.2, (i, L) => { const c = Math.floor(L / (near ? 3.6 : 10)); return c ? bays(c, 0, L, { w: near ? 2.4 : 6, y0: 4.2, y1: 6.8, depth: .2, glass: 'glow' }) : []; });
    k.flat('roof', annex, 8.2);
  }

  // ---- the pier, in world axes ----
  // A concourse: a concrete apron floor, a glazed floor above, a thin roof edge.
  function concourse(ring, { top = 9, sill = 4, skip = [] } = {}) {
    const r = k.walls('concrete', ring, 0, sill, (i, L) => { const c = Math.floor(L / (near ? 6 : 16)); return skip.includes(i) || !c ? [] : bays(c, 0, L, { w: near ? 2.6 : 7, y0: 1, y1: 3, depth: .2, glass: 'dark' }); });
    r.forEach((p, i) => { const q = r[(i + 1) % r.length]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 1) curtain(p, q, sill, top - .8, { pitch: 3.2, floor: 9 }); });
    k.walls('frame', r, top - .8, top);
    k.flat('gravel', r, top);
  }
  const north = [[-78, -6], [-116, -9], [-179, -53], [-184, -64], [-223, -91], [-201, -44], [-174, -25], [-150, -7], [-127, 13], [-112, 28], [-102, 20], [-90, 0]];
  const south = [[-108, 27], [-97, 30], [-80, 28], [-88, 52], [-94, 128], [-89, 139], [-93, 186], [-115, 140], [-112, 106], [-109, 79], [-109, 54]];
  const spine = [[-78, -6], [-64, -12], [-44, -21.5], [-41, -23], [6.2, -45], [19, -19], [-27.3, 2.8], [-33.4, 5.7], [-52.8, 14.3], [-66.4, 21], [-80, 28], [-90, 0]];
  concourse(north);
  concourse(south);
  concourse(spine, { top: 9.6 });
  // Low side wings along the spine, with planted-looking dull roofs.
  for (const ring of [[[-64.9, -11.7], [-71.5, -25.7], [-.5, -59.1], [6.2, -45], [-41.1, -23.1], [-44.2, -21.6]], [[-52.8, 14.3], [-45.5, 29.8], [25.7, -3.8], [18.5, -19.2], [-27.3, 2.8], [-33.4, 5.7]]]) {
    const r = k.walls('concrete', ring, 0, 4.6, (i, L) => { const c = Math.floor(L / (near ? 4.5 : 12)); return c ? bays(c, 0, L, { w: near ? 2.4 : 6, y0: 1.2, y1: 3.4, depth: .2, glass: 'dark' }) : []; });
    k.flat('gravel', r, 4.6);
  }
  // Roof lanterns along the spine and the arms.
  const strip = (a, b, w, y, h) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); k.block('plant', [(a[0] + b[0]) / 2, y + h / 2, (a[1] + b[1]) / 2], [L, h, w], { r: Math.atan2(b[1] - a[1], b[0] - a[0]) }); };
  strip([-70, 7], [-6, -23], 5, 9.6, 1.3);
  strip([-108, 2], [-176, -46], 2.6, 9, .5); strip([-101, 45], [-103, 132], 2.6, 9, .5);

  // The round dome at the junction of the Y.
  const DX = -90, DZ = 15, seg = near ? 40 : 20;
  k.lathe('concrete', DX, DZ, [[16.2, 0], [16.2, 4]], seg, { crisp: true });
  k.lathe('glow', DX, DZ, [[15.9, 4], [15.9, 9.6]], seg);
  k.lathe('frame', DX, DZ, [[16.4, 9.6], [16.4, 10.7], [15.4, 10.9]], seg, { crisp: true });
  k.lathe('roof', DX, DZ, [[15.4, 10.9], [12.6, 12.9], [9.4, 14.4]], seg);
  k.lathe('frame', DX, DZ, [[9.4, 14.4], [9.2, 15.1], [8.6, 15.1]], seg, { crisp: true });
  k.lathe('cab', DX, DZ, [[8.6, 15.1], [5, 15.9], [0, 16.4]], seg);
  for (let i = 0; i < (near ? 20 : 10); i++) {
    const t = i / (near ? 20 : 10) * Math.PI * 2, p = (r, y) => [DX + r * Math.cos(t), y, DZ + r * Math.sin(t)];
    k.bar('frame', p(8.6, 15.25), p(0, 16.55), near ? .2 : .55);
    k.bar('frame', p(15.35, 11.1), p(12.6, 13.1), near ? .25 : .55); k.bar('frame', p(12.6, 13.1), p(9.45, 14.6), near ? .25 : .55);
    k.bar('frame', p(16.05, 4), p(16.05, 9.6), near ? .22 : .7);
  }

  // Short fixed bridge stubs at the gates (no aircraft, no moving bridges).
  if (near) for (const [a, b] of [[[-135, 3], [-145, 14]], [[-166, -18], [-175, -7]], [[-109, 82], [-122, 82]], [[-94, 134], [-80, 130]]]) {
    const r = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    k.block('frame', [(a[0] + b[0]) / 2, 5.6, (a[1] + b[1]) / 2], [L, 2.8, 3], { r, skip: '' });
    k.tube('steel', [b[0], 0, b[1]], [b[0], 4.2, b[1]], .5, .5, 8);
  }
  return k.finish();
}
