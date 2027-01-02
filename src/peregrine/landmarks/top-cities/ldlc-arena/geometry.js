// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, bays, offset } from './ldlc-arena-parts.js';
import { SPEC, PALETTES } from './config.js';

const hash = (n) => { const v = Math.sin(n * 91.7 + 4.3) * 43758.5453; return v - Math.floor(v); };
// Frame: u east, w south, turned 11.4 degrees. The main front looks east to the stadium; its cut corner is south-east.
export const BASE = 5.6, LOW = 14.2, HIGH = 16.2, TOP = 24, HALL = 26.6, YARD = 19.6, ANNEX = 16.6;
const BODY = [[-57, -41.8], [48.4, -41.8], [48.4, 43.6], [37.4, 54.2], [-57, 54.2]];
const DOME = [[-47, -34], [36, -34], [45.6, -18], [45.6, 30], [36, 46.6], [-47, 46.6]];
// The two perforated screens hang 0.9 m outside the concrete, round the west, south and east fronts. Past the entrance
// the lower edge of the east front climbs towards the open-air stair in the north.
const PATH = [[-57.9, -41.8], [-57.9, 55.1], [37.8, 55.1], [49.3, 44], [49.3, -41.8]].reverse();
const CLIMB = 45, foot = (s) => BASE + 10.6 * Math.max(0, 1 - s / CLIMB);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { rail: 'roof', concrete2: 'concrete', roofside: 'plant', door: 'joint', mesh2: 'mesh' } }), { near } = k;
  k.within({ r: 11.4 * Math.PI / 180 }, () => {
    // Concrete box with the glazed foyer in the east front.
    k.walls('concrete', BODY, 0, YARD, (i, L) => {
      if (L > 84 && L < 86) return !near ? [...bays(6, L - 34.5, L - 10.5, { w: 3.3, y0: 0, y1: 5.2, depth: .9, keepDepth: true }), ...bays(2, L - 50, L - 41, { w: 3.6, y0: 0, y1: 5.2, depth: .9, keepDepth: true })] : [{ u: L - 22.5, w: 24, y0: 0, y1: 5.2, depth: .9, keepDepth: true, mull: 11, bar: .1 }, { u: L - 45.5, w: 9, y0: 0, y1: 5.2, depth: .9, keepDepth: true, mull: 4, bar: .1 }];
      if (L > 104) return bays(4, 6, 48, { w: 5, y0: 0, y1: 4.6, depth: .5, glass: 'door' });
      if (L < 20) return [{ u: L / 2, w: 11.5, y0: 0, y1: 3.4, depth: .8, glass: 'door' }];
      return bays(6, 8, L - 8, { w: 4.2, y0: 0, y1: 3.8, depth: .5, glass: 'door' });
    });
    k.flat('roof', BODY, YARD, true, [[...DOME].reverse()]);
    // Screens: storey-high perforated panels; the open joint between them is widest at the cut corner and closes along the fronts.
    const run = [0]; PATH.slice(1).forEach((p, i) => run.push(run[i] + Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1])));
    const c0 = run[1], c1 = run[2], gap = (s) => { const far = s < c0 ? (c0 - s) / 34 : s > c1 ? (s - c1) / 62 : 0; return (HIGH - LOW) * Math.max(0, 1 - far); };
    PATH.slice(1).forEach((q, i) => {
      const p = PATH[i], L = run[i + 1] - run[i], ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, n = Math.round(L / (near ? 2.2 : 7)), nrm = [-uz, 0, ux], at = (s, y, d = 0) => [p[0] + ux * s + nrm[0] * d, y, p[1] + uz * s + nrm[2] * d];
      const out = Math.sign(nrm[0] * (p[0] + q[0]) + nrm[2] * (p[1] + q[1] - 20)), N = nrm.map((v) => v * out), B = N.map((v) => -v);
      for (let j = 0; j < n; j++) {
        const s0 = L * j / n, s1 = L * (j + 1) / n, S = run[i] + s0, open = i === 0 && S > 49 && S < 69, slit = near ? (open ? .45 : .06) : 0, a = s0 + slit / 2, b = s1 - slit / 2, lo = (s) => LOW + (HIGH - LOW) - gap(run[i] + s), rows = near ? 3 : 1;
        for (const [y0, y1, t] of [[(s) => Math.min(foot(run[i] + s), lo(s)), lo, 0], [() => HIGH + .12, () => TOP, 5]]) for (let f = 0; f < rows; f++) { const y = (s, g) => y0(s) + (y1(s) - y0(s)) * (g - (near && g && g < rows && g === f + 1 ? .015 : 0)) / rows; if (y(a, f + 1) - y(a, f) + y(b, f + 1) - y(b, f) < .1) continue; k.quad(hash(i * 401 + j * 17 + f * 5 + t) < .45 ? 'mesh' : 'mesh2', at(a, y(a, f)), at(b, y(b, f)), at(b, y(b, f + 1)), at(a, y(a, f + 1)), N); }
        k.quad('back', at(a, YARD, -.16 * out), at(b, YARD, -.16 * out), at(b, TOP, -.16 * out), at(a, TOP, -.16 * out), B); k.quad('back', at(a, TOP), at(b, TOP), at(b, TOP, -.16 * out), at(a, TOP, -.16 * out), [0, 1, 0]);
        { const u = foot(run[i] + a), v = foot(run[i] + b); k.quad('back', at(a, u), at(b, v), at(b, v, -.9 * out), at(a, u, -.9 * out), [0, -1, 0]); }
        // Dark ground behind the open joint and behind the tall slits.
        if (near ? open : false) k.quad('joint', at(s0, foot(S), -.7 * out), at(s1, foot(S + s1 - s0), -.7 * out), at(s1, YARD, -.7 * out), at(s0, YARD, -.7 * out), N); else if (gap(S) + gap(S + s1 - s0) > .1) k.quad('joint', at(s0, lo(s0) - .3, -.7 * out), at(s1, lo(s1) - .3, -.7 * out), at(s1, HIGH + .4, -.7 * out), at(s0, HIGH + .4, -.7 * out), N);
        if (!near && open) { const u = s0 + (s1 - s0) * .42; k.quad('joint', at(u, BASE, .12 * out), at(u + 1, BASE, .12 * out), at(u + 1, TOP, .12 * out), at(u, TOP, .12 * out), N); }
        if (gap(run[i] + s0) > .1 || gap(run[i] + s1) > .1) { k.quad('back', at(a, lo(a)), at(b, lo(b)), at(b, lo(b), -.9 * out), at(a, lo(a), -.9 * out), [0, 1, 0]); k.quad('back', at(a, HIGH + .12), at(b, HIGH + .12), at(b, HIGH + .12, -.9 * out), at(a, HIGH + .12, -.9 * out), [0, -1, 0]); }
      }
      // Closed ends of the screens.
      for (const [s, d, on] of [[0, -1, i === 0], [L, 1, i === PATH.length - 2]]) if (on) k.quad('back', at(s, foot(run[i] + s)), at(s, foot(run[i] + s), -.9 * out), at(s, TOP, -.9 * out), at(s, TOP), [ux * d, 0, uz * d]);
    });
    // Raised hall roof: dark sun panels on the north half, pale bays round the edge.
    k.walls('roofside', DOME, YARD, HALL, null); k.band('roofside', offset(DOME, -.6), HALL - .1, HALL + .7, .6); k.flat('roof', offset(DOME, -.6), HALL); k.walls('roofside', [...offset(DOME, -.6)].reverse(), HALL, HALL + .7, null, { keep: true });
    const cols = near ? 8 : 2, rows = near ? 5 : 2, x0 = -44, x1 = 41, z0 = -30, z1 = 11; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const w = (x1 - x0) / cols, d = (z1 - z0) / rows, x = x0 + (i + .5) * w, z = z0 + (j + .5) * d; if (x + w / 2 > 36 && z - d / 2 < -20) continue; k.block('pv', [x, HALL + .32, z], [w - .9, .64, d - .9]); }
    if (near) { for (let i = 0; i < 13; i++) k.block('plant', [-43 + i * 6.4, HALL + .5, 43.4], [3.6, 1, 2.6]); for (let i = 0; i < 11; i++) k.block('plant', [-51.5, HALL - 5.6, -30 + i * 6.8], [3.4, 2.6, 3.2]); for (let i = 0; i < 9; i++) k.block('plant', [-34 + i * 7.6, HALL - 5.7, 50.4], [4.6, 2.4, 2.8]); for (let i = 0; i < 7; i++) k.block('plant', [-32 + i * 9, HALL - 5.8, -38], [6, 2.2, 3.4]); }
    else { k.block('plant', [-52, HALL - 5.8, 3], [3.4, 2.4, 60]); k.block('plant', [-4, HALL - 5.8, 50.4], [62, 2.4, 2.8]); }
    // Practice hall on the north side, and the open-air stair that climbs between the two.
    const ann = [[-3.7, -81.9], [49.3, -81.9], [54.4, -53], [54.4, -41.8], [-3.6, -41.8]], ring = k.walls('concrete2', ann, 0, ANNEX, (i, L) => (L > 50 && L < 54 ? bays(4, 6, L - 6, { w: 4.4, y0: 0, y1: 4.2, depth: .5, glass: 'door' }) : []), { skip: [3] }); k.wall('concrete2', [54.4, -41.8], [48.4, -41.8], 6.2, ANNEX);
    k.flat('roof', offset(ring, -.5), ANNEX - .5); k.walls('concrete2', [...offset(ring, -.5)].reverse(), ANNEX - .5, ANNEX, null, { keep: true }); k.flat('concrete2', ring, ANNEX, true, [[...offset(ring, -.5)].reverse()]);
    if (near) for (const [x, z] of [[8, -70], [19, -70], [31, -70], [41, -70], [8, -52], [19, -52], [31, -52]]) k.block('rail', [x, ANNEX - .2, z], [1.8, .6, 1.8]);
    k.block('concrete', [53.2, 3.1, -34], [9.5, 6.2, 15.6]); const n = near ? 14 : 4; for (let i = 0; i < n; i++) { const h = 6.2 * (n - i - .5) / n; k.block('concrete', [53.2, h / 2, -26.2 + (i + .5) * 13 / n], [9.5, h, 13 / n], { skip: 'bn' }); }
    for (const x of [48.6, 57.8]) k.block('concrete2', [x, 6.75, -34], [.35, 1.1, 15.6]);
  });
  return k.finish();
}
