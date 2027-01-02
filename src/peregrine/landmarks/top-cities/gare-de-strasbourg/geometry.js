// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, bays, outward, offset } from './gare-de-strasbourg-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: +X runs along the facade (south-south-west), -Z faces Place de la Gare. y = 0 is the square.
// The glass shell stands on the mapped arc of the forecourt and leans on the station of 1883.
const ARC = [[-78.6, -27.6], [-68.2, -33.2], [-60.9, -36.4], [-52.1, -39.5], [-38.8, -43.2], [-25.3, -45.7], [-13.9, -46.8], [-2.2, -47.1], [9.5, -47], [24, -45.4], [36.9, -42.9], [47.9, -39.7], [56.9, -36.7], [64.1, -33.5], [74.2, -28.4]];
const front = (x) => { for (let i = 1; i < ARC.length; i++) if (x <= ARC[i][0] || i === ARC.length - 1) { const [a, b] = [ARC[i - 1], ARC[i]], t = (x - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * t; } };
const along = (list, x) => { for (let i = 1; i < list.length; i++) if (x <= list[i][0] || i === list.length - 1) { const [a, b] = [list[i - 1], list[i]]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0]))); } };
const W0 = -78.6, W1 = 74.2;
// Height and rear edge of the shell along the front (LiDAR): both ends sink and taper to a nose.
const CROWN = [[-78.6, 4.5], [-76, 9], [-73, 12.6], [-69, 16.2], [-62, 18.3], [-40, 20.8], [-18, 22], [0, 22.4], [20, 21.9], [40, 20.7], [58, 18.2], [64, 16.4], [68, 14.2], [71.5, 10], [74.2, 4.5]];
const REAR = [[-78.6, -27.2], [-73, -25], [-69, -23], [-65, -21], [59, -21], [66, -24], [74.2, -28]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', slate: 'metal', door: 'window', skylight: 'metal' } }), { near } = k;
  k.within({ x: SPEC.corner[0], z: SPEC.corner[1], r: SPEC.turnDeg * Math.PI / 180 }, () => {
    // Glass shell: nearly upright at the foot, flattening towards the old cornice (LiDAR sections).
    const S = (u, v) => { const x = W0 + (W1 - W0) * (.62 * u + .38 * (.5 - .5 * Math.cos(Math.PI * u))), z0 = front(x), H = along(CROWN, x), BACK = along(REAR, x), a = v * Math.PI / 2, n = 2 / 3.6, c = Math.cos(a) ** n, s = Math.sin(a) ** n; return [x, H * s, BACK + (z0 - BACK) * c]; };
    const out = (u, v) => [u < .12 ? -.4 : u > .88 ? .4 : 0, .15 + v, -1 + v * .6];
    // Doors at the foot, clear glass over the old front, printed silver glass above.
    const V = [0, .012, .075, .18, .3, .45, .62, .8, 1], NU = near ? 34 : 17;
    const strip = (mat, v0, v1, nu) => k.patch(mat, (u, v) => S(u, v0 + (v1 - v0) * v), nu, 1, out);
    if (near) for (let i = 0; i < V.length - 1; i++) strip(i < 2 ? 'glow' : i < 4 ? 'clear' : 'shell', V[i], V[i + 1], NU); else for (const [a, b, m] of [[0, .075, 'glow'], [.075, .3, 'clear'], [.3, .62, 'shell'], [.62, 1, 'shell']]) strip(m, a, b, NU);
    // White steel: arches across the shell, tubes along it.
    const across = near ? 17 : 9, steps = near ? 9 : 4, vs = Array.from({ length: steps + 1 }, (_, i) => (i / steps) ** 1.25);
    for (let i = 0; i <= across; i++) { const u = i / across, P = vs.map((v) => S(u, v)), n = (j) => { const a = P[Math.max(0, j - 1)], b = P[Math.min(P.length - 1, j + 1)]; return [0, b[2] - a[2], -(b[1] - a[1])]; }; k.rib('steel', P, n, [1, 0, 0], near ? .28 : .5, near ? .18 : .5); }
    for (const v of near ? [.075, .18, .3, .45, .62, .8] : [.075]) { const P = Array.from({ length: NU + 1 }, (_, i) => S(i / NU, v)), a = S(.5, v - .02), b = S(.5, v + .02), n = [0, b[2] - a[2], -(b[1] - a[1])]; k.rib('steel', P, n, [0, -n[2], n[1]], near ? .16 : .5, near ? .12 : .5, false); }
    // The rear edge of the tapering ends, closed down to the ground.
    const M = near ? 40 : 20; for (let i = 0; i < M; i++) { const a = S(i / M, 1), b = S((i + 1) / M, 1); if (b[0] > -62 && a[0] < 58) continue; k.quad('clear', [a[0], 0, a[2]], [b[0], 0, b[2]], b, a, [0, 0, 1]); }
    for (const [u, s] of [[0, -1], [1, 1]]) { const P = [...(near ? [0, .02, .08, .2, .35, .5, .7, 1] : [0, .1, .3, .6, 1]).map((v) => S(u, v)), [u ? W1 : W0, 0, S(u, 1)[2]]]; k.poly('clear', P, [s, 0, 0]); }
    // Entrance porches pushed through the glass.
    for (const [x, w] of [[-60, 8], [-2, 17], [55, 8]]) { const z = front(x), d = 2.6; k.block('steel', [x, 4.05, z - .6], [w + 1.4, .5, 2 * d + .8], { skip: '' }); k.quad('door', [x - w / 2, .1, z - d], [x + w / 2, .1, z - d], [x + w / 2, 3.8, z - d], [x - w / 2, 3.8, z - d], [0, 0, -1]); for (const e of [-1, 1]) k.quad('door', [x + e * w / 2, .1, z - d], [x + e * w / 2, .1, z + 1], [x + e * w / 2, 3.8, z + 1], [x + e * w / 2, 3.8, z - d], [e, 0, 0]);
      const n = near ? Math.round(w / 2) : 2; for (let i = 0; i <= n; i++) k.block('steel', [x - w / 2 + (w * i) / n, 1.9, z - d - .1], [near ? .14 : .4, 3.8, near ? .14 : .4], { skip: 'bt' }); }

    // Station of 1883: long wings and the taller entrance block, seen over and beside the glass.
    const wing = (x0, x1) => { const ring = rect(x1 - x0, 15.4, (x0 + x1) / 2, -13.3); k.walls('stone', ring, 0, 18.3, (i, L) => (L > 20 ? null : [6.5, 12].flatMap((y) => bays(3, 1.2, L - 1.2, { w: 1.7, y0: y, y1: y + 3, arch: true, depth: .3, glass: 'window' })))); k.band('trim', ring, 17.6, 18.4, .5); k.mansard('slate', offset(ring, .3), 18.4, 19.3, 3.2, 'metal'); };
    wing(-66.8, -22); wing(26.7, 62.6);
    const hall = rect(48.7, 20.6, 2.35, -16.2); k.walls('stone', hall, 0, 21.2, (i, L) => (L < 30 ? bays(3, 2, L - 2, { w: 3, y0: 19, y1: 20.6, depth: .3, glass: 'window' }) : null)); k.band('trim', hall, 20.3, 21.4, .6);
    k.mansard('slate', offset(hall, .3), 21.4, 23.6, 6, 'metal'); if (near) k.block('metal', [2, 23.75, -15], [30, .5, 2.4]);

    // Two gabled train halls with roof lights, dark red steel gables at the ends.
    for (const [z0, z1, ridge] of [[-5.6, 23.9, 24.5], [23.9, 53.3, 24.1]]) {
      const zc = (z0 + z1) / 2, X0 = -65.3, X1 = 62.8, e = 16.2, cl = 2.3, sl = (d) => e + (ridge - e) * (1 - Math.abs(d) / ((z1 - z0) / 2));
      for (const s of [-1, 1]) { const h = (z1 - z0) / 2, bands = [[h, 11, 'metal'], [11, 4, 'skylight'], [4, cl / 2, 'metal']]; for (const [a, b, m] of bands) k.quad(m, [X0, sl(a), zc + s * a], [X1, sl(a), zc + s * a], [X1, sl(b), zc + s * b], [X0, sl(b), zc + s * b], [0, 1, s * .5]); }
      k.block('metal', [(X0 + X1) / 2, ridge - .1, zc], [X1 - X0, 1, cl], { skip: 'b' });
      for (const [x, s] of [[X0, -1], [X1, 1]]) { k.poly('gable', [[x, 11.4, z0], [x, 11.4, z1], [x, e, z1], [x, ridge - .4, zc], [x, e, z0]], [s, 0, 0]);
        // Arched steel edge under the glazed gable; the tracks run in below it.
        for (let i = 0, n = near ? 6 : 3; i < n; i++) k.block('gable', [x - s * .5, 5.7, z0 + 1 + i * (z1 - z0 - 2) / (n - 1)], [.8, 11.4, .5], { skip: 'bt' });
        if (near) for (const y of [13.2, 15.4]) k.block('rust', [x + s * .1, y, zc], [.3, .35, z1 - z0 - 1.6]); }
    }
    k.wall('stone', [62.8, 53.3], [-65.3, 53.3], 0, 16.2, near ? bays(14, 0, 128.1, { w: 6, y0: 5, y1: 14.5, depth: .3, glass: 'skylight' }) : bays(7, 0, 128.1, { w: 9, y0: 5, y1: 14.5, glass: 'metal' }));

    // Side pavilions with round corners and low links.
    for (const [x0, x1, s] of [[-111.8, -79, -1], [75.4, 107.6, 1]]) {
      const xo = s < 0 ? x0 : x1, xi = s < 0 ? x1 : x0, R = 5, arc = Array.from({ length: 5 }, (_, i) => { const t = i / 4 * Math.PI / 2; return [xo - s * R + s * R * Math.sin(t), -21 + R - R * Math.cos(t)]; });
      const ring = outward([[xi, -21], ...arc, [xo, -1], [xi, -1]]);
      const list = (i, L) => { const n = Math.floor(L / 3.6); return n < 1 ? (L > 1.8 ? [] : null) : [[1.2, 6.2], [9, 12.8]].flatMap(([a, b]) => bays(near ? n : Math.ceil(n / 2), .6, L - .6, { w: near ? 1.7 : 2.4, y0: a, y1: b, arch: a < 5, depth: .35, glass: 'window', mull: 1 })); };
      k.walls('stone', ring, 0, 14.4, list); k.band('trim', ring, 7.4, 8, .3); k.band('trim', ring, 13.8, 14.6, .6); k.mansard('slate', offset(ring, .4), 14.6, 16.9, 4.6, 'metal');
      const a = s < 0 ? -79 : 62.7, b = s < 0 ? -66.8 : 75.4; k.walls('stone', rect(b - a, 14, (a + b) / 2, -8), 0, 4.8, null, { skip: [1, 3] }); k.flat('metal', rect(b - a, 14, (a + b) / 2, -8), 4.8);
    }
  });
  return k.finish();
}
