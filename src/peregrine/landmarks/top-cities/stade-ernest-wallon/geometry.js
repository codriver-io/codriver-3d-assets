// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Ernest-Wallon: one continuous stand wraps the west, north and south sides with
// rounded corners under a pale metal roof; a lower stand closes the east side. Four
// leaning floodlight masts mark the corners. Built round a point on the pitch.
import { masonry, rect } from './stade-ernest-wallon-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { aisle: 'concrete', edge: 'roofWhite', mast: 'roofWhite', rib: 'roofWhite', soffit: 'steel' }, far: { rib: 'roof', aisle: 'seats', line: 'roof', seatsDark: 'seats', apron: 'seats', edge: 'roof', roofWhite: 'roof', mast: 'roof', soffit: 'cladding', steel: 'cladding', roofDark: 'dark' } }), { near } = k;
  const both = (mat, pts, n) => { k.poly(mat, pts, n); k.poly(mat, pts, n.map((v) => -v)); };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  // One stand along a list of [front point, back point] stations; `h` = roof height at the front, `b` = at the back.
  function stand(st, { h, b, deck, reach, roofMat, rows, seatTop, ribs }) {
    const N = near ? rows : 3, at = (i, t, y) => { const p = mix(st[i][0], st[i][1], t); return [p[0], y, p[1]]; };
    const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]), W = len(...st[0]), f0 = -reach / W, f1 = .74;
    for (let i = 0; i + 1 < st.length; i++) {
      const j = i + 1, out = [st[i][1][0] + st[j][1][0] - st[i][0][0] - st[j][0][0], 0, st[i][1][1] + st[j][1][1] - st[i][0][1] - st[j][0][1]], inn = out.map((v) => -v);
      const y = (r) => deck + (seatTop - deck) * r / N, t = (r) => f0 + (f1 - f0) * r / N;
      k.poly('concrete', [at(i, f0, 0), at(j, f0, 0), at(j, f0, deck), at(i, f0, deck)], inn);
      for (let r = 0; r < N; r++) { k.poly('seats', [at(i, t(r), y(r)), at(j, t(r), y(r)), at(j, t(r + 1), y(r)), at(i, t(r + 1), y(r))], [0, 1, 0]); k.poly(r % 3 === 2 ? 'seatsDark' : 'seats', [at(i, t(r + 1), y(r)), at(j, t(r + 1), y(r)), at(j, t(r + 1), y(r + 1)), at(i, t(r + 1), y(r + 1))], inn); }
      // Concourse behind the seats, rear cladding, roof sheet with its edge beam.
      k.poly('concrete', [at(i, f1, seatTop), at(j, f1, seatTop), at(j, 1, seatTop), at(i, 1, seatTop)], [0, 1, 0]);
      const wall = seatTop + 1.6; both('cladding', [at(i, .985, 0), at(j, .985, 0), at(j, .985, wall), at(i, .985, wall)], out); k.poly('dark', [at(i, .97, wall), at(j, .97, wall), at(j, .97, b - .35), at(i, .97, b - .35)], out);
      k.poly(roofMat(i), [at(i, 0, h), at(j, 0, h), at(j, 1, b), at(i, 1, b)], [0, 1, 0]); k.poly('soffit', [at(i, 0, h - .5), at(j, 0, h - .5), at(j, 1, b - .5), at(i, 1, b - .5)], [0, -1, 0]);
      both('edge', [at(i, 0, h), at(j, 0, h), at(j, 0, h - .5), at(i, 0, h - .5)], inn); both('edge', [at(i, 1, b), at(j, 1, b), at(j, 1, b - .5), at(i, 1, b - .5)], out);
      // Frames: raking beam, rear column, prop; aisles on the seating.
      const L = len(st[i][0], st[j][0]), LB = len(st[i][1], st[j][1]), n = Math.max(1, Math.round(LB / (near ? 7 : 22)));
      for (let q = 0; q < n; q++) {
        const s = q / n, P = (v, yy) => { const a = at(i, v, yy), c = at(j, v, yy); return [a[0] + (c[0] - a[0]) * s, yy, a[2] + (c[2] - a[2]) * s]; };
        if (ribs(i) && near) k.bar('rib', P(.01, h + .06), P(.99, b + .06), .22, .3);
        k.bar('steel', P(.02, h - .75), P(.97, b - .75), .26, .5); k.bar('steel', P(.82, seatTop), P(.82, b + (h - b) * .18 - .6), .4, .4);
        if (near) { k.bar('steel', P(.82, seatTop + 1.4), P(.52, b + (h - b) * .48 - .8), .24, .24); if (L > 12 && q % 2) for (let r = 0; r < N; r++) { const c = P(t(r + .5), y(r) + .06), d = P(t(r + .5) + .001, y(r)); k.block('aisle', [c[0], c[1], c[2]], [1.3, .1, 1.3 * .75], { r: Math.atan2(d[2] - c[2], d[0] - c[0]) + Math.PI / 2 }); } }
      }
    }
    // Closed ends: seating wedge and cladding, roof edge.
    for (const i of [0, st.length - 1]) { const a = st[i === 0 ? 1 : i - 1], n = [st[i][0][0] - a[0][0], 0, st[i][0][1] - a[0][1]]; k.poly('concrete', [at(i, f0, 0), at(i, 1, 0), at(i, 1, seatTop + 1.6), at(i, f1, seatTop + .05), at(i, f0, deck)], n, [[0, 1, 2], [0, 2, 3], [0, 3, 4]]); both('edge', [at(i, 0, h), at(i, 1, b), at(i, 1, b - .5), at(i, 0, h - .5)], n); }
  }

  k.within({ r: -23 * Math.PI / 180 }, () => {
    // Pitch, in-goal areas and the red apron.
    k.block('apron', [5.5, .06, -40.5], [80, .12, 141], { skip: 'b' }); k.block('grass', [5.3, .14, -40.8], [69, .12, 126], { skip: 'b' });
    if (!near) for (const z of [-90, -40.8, 9]) k.flat('line', rect(68, .5, 5.3, z), .3);
    if (near) { const G = .23; for (const z of [-100, -90, -68, -51, -40.8, -30.6, -13, 9, 18.6]) k.flat('line', rect(68, .22, 5.3, z), G); for (const x of [-28.6, 39.2]) k.flat('line', rect(.22, 118.6, x, -40.7), G); for (const z of [-90, 9]) { for (const s of [-1, 1]) k.tube('mast', [5.3 + s * 2.8, .2, z], [5.3 + s * 2.8, 13, z], .09); k.bar('mast', [2.5, 3.2, z], [8.1, 3.2, z], .12, .12); } }

    // Wrapped stand.
    const arc = (cx, cz, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });
    const n = near ? 7 : 4, NWf = arc(-26.5, -102.6, 9, 270, 180, n), NWb = arc(-26.5, -103.8, 30.2, 270, 180, n), SWf = arc(-26.4, 22.2, 8.8, 180, 90, n), SWb = arc(-26.4, 21.5, 30.2, 180, 90, n);
    const st = [[[45, -111.8], [45, -134.2]], ...NWf.map((p, i) => [p, NWb[i]]), ...SWf.map((p, i) => [p, SWb[i]]), [[45.2, 30.8], [45.2, 51.4]]], mid = n + 1;
    stand(st, { h: 14.1, b: 12.9, deck: 1.3, reach: 3.6, roofMat: (i) => (i === mid ? 'roofWhite' : 'roof'), rows: 14, seatTop: 9.4, ribs: (i) => i !== mid });

    // Lower east stand with its end pieces.
    const east = [[[47.2, 12], [69, 12]], [[46.6, -104], [68.8, -104]]]; stand(east, { h: 10.4, b: 9.7, deck: 1.3, reach: 2.6, roofMat: () => 'roofWhite', rows: 10, seatTop: 6.6, ribs: () => false });
    k.prism('cladding', [[48.6, -129.6], [61.6, -120.4], [62, -104.3], [50.2, -104.3], [47.9, -111.2]], 0, 10, { cap: 'roof' });
    k.prism('cladding', [[50.6, 12.4], [69, 12.6], [69, 22.4], [62.4, 22.5], [62.4, 38.7], [50, 48.4], [48.5, 37.2]], 0, 10, { cap: 'roof' });
    // Offices and halls behind the west stand.
    k.prism('cladding', rect(23.4, 48, -69, -83.2), 0, 8.2, { cap: 'roofDark' }); k.prism('cladding', rect(16, 63.8, -65.2, -23), 0, 12.4, { cap: 'roofDark' });
    k.within({ x: -73.3, z: 9, r: -Math.PI / 2 }, () => { for (const y of [3.4, 7, 10.4]) k.block('glass', [32, y, -.02], [58, 1.3, .16], { skip: 's' }); });
    if (near) for (const [x, z] of [[-70, -95], [-66, -78], [-73, -68], [-64, -40], [-67, -20], [-63, 0]]) k.block('edge', [x, z < -58 ? 8.8 : 13, z], [3, 1.2, 2]);

    // Leaning floodlight masts with a pair of stays.
    for (const [bx, bz, hx, hz] of [[-60, -116, -46, -99], [66, -116, 50, -99], [-60, 34, -46, 17], [66, 32, 51, 17]]) {
      const T = 31.5; k.tube('mast', [bx, .42, bz], [hx, T, hz], .75, .42, near ? 8 : 4); if (near) k.block('cladding', [bx, .5, bz], [2.4, 1, 2.4], { skip: 'd' });
      const l = Math.hypot(hx - bx, hz - bz), d = [(hx - bx) / l, (hz - bz) / l]; for (const s of [-1, 1]) k.tube('mast', [bx - d[0] * 7 - s * d[1] * 5, .15, bz - d[1] * 7 + s * d[0] * 5], [bx + (hx - bx) * .72, T * .72, bz + (hz - bz) * .72], .24, .2, near ? 6 : 3);
      k.within({ x: hx, y: T, z: hz, r: Math.atan2(d[1], d[0]) + Math.PI / 2 }, () => { k.block('mast', [0, 0, 0], [4.4, 3, .35], { skip: '' }); if (near) for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) k.block('lamp', [-1.7 + i * .85, -1 + j, -.26], [.6, .6, .2], { skip: 's' }); else k.block('lamp', [0, 0, -.26], [4, 2.6, .2], { skip: 's' }); });
    }
  });
  return k.finish();
}
