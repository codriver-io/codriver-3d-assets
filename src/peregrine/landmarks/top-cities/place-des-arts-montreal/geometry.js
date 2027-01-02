// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Salle Wilfrid-Pelletier: a curved gallery of white piers round the foyer, the auditorium wedge above, a plain block at the stage end.
import { masonry, outward, offset, bays, frame } from './place-des-arts-montreal-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Outer line of the piers, from the north end round the front to the south end (X towards the esplanade). */
export const CURVE = [[-7.5, -30.9], [8, -37], [13.3, -38.6], [17.7, -39.5], [21.7, -39.8], [25.2, -39.5], [27.9, -37.7], [30.4, -35.3], [33.4, -31.6], [36.7, -26.5], [40.6, -19.4], [42.3, -14.9], [43.6, -7.1], [43.1, -2.4], [41.8, 3.6], [39.5, 8.9], [36.9, 14.4], [33.2, 20.4], [30.4, 23.7], [27.9, 26.1], [26.2, 27.2], [23.2, 28], [20, 27.9], [15.9, 27.2], [10.1, 26], [4, 23.9], [-3.7, 20.7], [-7.5, 19.1]];
const REAR = [[-47.9, 29.1], [-49.5, 28.6], [-51.1, 27.2], [-51.9, 25.4], [-57.2, -4.9], [-51.9, -37.7], [-50.5, -39.7], [-48.1, -41.1], [-23, -41.3], [-20, -33], [-20, 27.7], [-23.8, 29.8]];
const HALL = [[-37.5, -24], [-18, -25.1], [2, -26], [20.5, -27.3], [23, -25], [27, -16.5], [29.3, -5], [28.7, 5], [26, 12], [22.5, 15.8], [0, 13.1], [-18, 11.8], [-37.5, 10.2]];
const PAVILION = [[-7.6, 13.5], [-7.6, 19.1], [-8.1, 22.5], [-8.9, 27.5], [-9.9, 29.5], [-11.6, 31.3], [-13.9, 31.5], [-16.3, 30.6], [-19, 28.6], [-20.1, 27], [-20.1, 13]];
const EAVE = 13.9, TOP = 15.1, roofAt = (u) => 24.9 + (28 - u) * .1023;

/** Line moved inwards by d, both ends kept on x = -7.5. */
export function inset(line, d) {
  const n = line.map((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; });
  return line.map(([x, z], i) => [i && i < line.length - 1 ? x - n[i][0] * d : x, z - n[i][1] * d]).filter(([x], i) => !i || i === line.length - 1 || x > -7.4);
}
/** Points at even steps along a line, with the outward normal. */
export function along(line, count) {
  const len = [0]; for (let i = 1; i < line.length; i++) len.push(len[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  return Array.from({ length: count }, (_, q) => { const s = len.at(-1) * (q + .5) / count; let i = 1; while (len[i] < s) i++; const t = (s - len[i - 1]) / (len[i] - len[i - 1]), [a, b] = [line[i - 1], line[i]], l = len[i] - len[i - 1]; return { x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, n: [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }; });
}

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { pier: 'concrete' } }), { near } = k;
  k.within({ x: -29, z: -51, r: 33.6 * Math.PI / 180 }, () => {
    // ---- Foyer: dark glass far back, a floor, the roof slab, and the piers that carry its edge.
    const glass = inset(CURVE, 3.1), slab = inset(CURVE, 1.1), close = (line) => outward(line);
    for (let i = 1; i < glass.length; i++) {
      const [a, c] = [glass[i - 1], glass[i]], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < .3) continue;
      frame(k, { glass: 'glass', pier: 'bronze' }, a, c, .5, 12.7, { n: Math.max(1, Math.round(L / 1.8)), m: 2, pw: .18, bh: .5, by: .2, share: .9, ends: [0, 0], far: 'strips', fm: 1, foot: false, cap: .4 });
    }
    k.prism('concrete', close(inset(CURVE, .2)), 0, .5);
    k.walls('concrete', close(slab), 12.7, EAVE); k.flat('concrete', close(slab), 12.7, false); k.flat('roof', close(offset(outward(slab), -.5)), EAVE); k.flat('pier', close(slab), EAVE, true, [[...offset(outward(slab), -.5)].reverse()]);
    const count = near ? 38 : 24; for (const { x, z, n } of along(CURVE, count)) k.block('pier', [x - n[0] * 1.35, EAVE / 2 + .05, z - n[1] * 1.35], [near ? .72 : .95, EAVE + .1, 2.7], { r: Math.atan2(-n[0], n[1]), skip: 'b' });
    // Solid ends of the gallery.
    for (const [z0, z1] of [[-30.9, -25.6], [13.3, 19.1]]) k.block('concrete', [-7.2, EAVE / 2, (z0 + z1) / 2], [.7, EAVE, z1 - z0], { skip: 'b' });

    // ---- Auditorium: walls to a roof that climbs towards the stage, with the copper edge standing proud.
    const ring = outward(HALL), edge = offset(ring, .4), n = ring.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, [a, c, p, q] = [ring[i], ring[j], edge[i], edge[j]], hint = [c[1] - a[1], 0, a[0] - c[0]], rear = i === ring.findIndex((v, m) => v[0] < -37 && ring[(m + 1) % n][0] < -37);
      k.quad('concrete', [a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], roofAt(c[0]) - (rear ? 0 : 1.6), c[1]], [a[0], roofAt(a[0]) - (rear ? 0 : 1.6), a[1]], hint);
      if (rear) continue;
      const lo = (v) => roofAt(v[0]) - 1.9 - 2 * Math.max(0, Math.min(1, (v[0] - 18) / 11)), // deepest in the middle of the front
        hi = (v) => roofAt(v[0]) + .25;
      k.quad('copper', [p[0], lo(p), p[1]], [q[0], lo(q), q[1]], [q[0], hi(q), q[1]], [p[0], hi(p), p[1]], hint); k.quad('copper', [a[0], hi(a), a[1]], [c[0], hi(c), c[1]], [q[0], hi(q), q[1]], [p[0], hi(p), p[1]], [0, 1, 0]);
      k.quad('copper', [a[0], hi(a), a[1]], [c[0], hi(c), c[1]], [c[0], roofAt(c[0]) - .02, c[1]], [a[0], roofAt(a[0]) - .02, a[1]], hint.map((v) => -v));
      if (near) k.quad('copper', [a[0], lo(a), a[1]], [c[0], lo(c), c[1]], [q[0], lo(q), q[1]], [p[0], lo(p), p[1]], [0, -1, 0]);
    }
    k.poly('membrane', ring.map(([x, z]) => [x, roofAt(x), z]), [0, 1, 0]);
    if (near) for (const [x, z] of [[23, -20], [24, 7], [21, -14], [-13, -19]]) k.block('roof', [x, roofAt(x) + .5, z], [1.6, 1.2, 2.4]);

    // ---- Stage end: tall slits over small windows, the bronze gallery and the goods doors on the street.
    const slits = (us, w = .95) => us.flatMap((u) => [{ u, w, y0: 7.9, y1: 13.1, depth: .35 }, { u, w, y0: 4.7, y1: 6.2, depth: .35 }]);
    const block = outward(REAR), at = (i) => block[i], find = (x, z) => block.findIndex((p) => p[0] === x && p[1] === z);
    block.forEach((a, i) => {
      const c = block[(i + 1) % block.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]), street = a[0] < -50 && c[0] < -50 && L > 20, long = L > 20 && !street && Math.abs(a[1]) > 25;
      if (a[0] === -20 && c[0] === -20) { for (const [z0, z1] of [[-33, -25], [11.6, 27.7]]) k.quad('concrete', [-20, 0, z0], [-20, 0, z1], [-20, TOP, z1], [-20, TOP, z0], [1, 0, 0]); return; }
      if (!street) { k.wall('concrete', a, c, 0, TOP, long ? slits(Array.from({ length: 11 }, (_, q) => 1.4 + q * (L - 2.8) / 10)) : L > 1.5 && L < 3 ? slits([L / 2], .8) : []); return; }
      // Street side, two straight halves: wall, recess with bronze frames, small windows in pairs, doors.
      const south = Math.max(a[1], c[1]) > 0, u0 = south ? (a[1] > c[1] ? 11 : .4) : (a[1] > c[1] ? .4 : 3), u1 = south ? (a[1] > c[1] ? L - .4 : L - 11) : (a[1] > c[1] ? L - 3 : L - .4);
      const pairs = Array.from({ length: Math.floor((u1 - u0) / 3.6) }, (_, q) => u0 + 1.8 + q * 3.6).flatMap((u) => [u - .6, u + .6]).map((u) => ({ u, w: .6, y0: 4.9, y1: 6.3, depth: .3 }));
      const plain = south ? slits((a[1] > c[1] ? [2, 5, 8] : [L - 2, L - 5, L - 8])) : [];
      k.wall('concrete', a, c, 0, TOP, [...pairs, ...plain, { u: (u0 + u1) / 2, w: u1 - u0, y0: 7.6, y1: 13.7, depth: 1.1, glass: null, keepDepth: true }, { u: (u0 + u1) / 2, w: (u1 - u0) * .72, y0: .02, y1: 3.9, depth: .8, glass: 'bronze', keepDepth: true }]);
      const ux = (c[0] - a[0]) / L, uz = (c[1] - a[1]) / L, back = (u) => [a[0] + ux * u - uz * 1.1, a[1] + uz * u + ux * 1.1];
      frame(k, { glass: 'glass', pier: 'bronze' }, back(u0), back(u1), 7.6, 13.7, { n: Math.round((u1 - u0) / 2.6), m: 2, pw: .4, bh: .3, by: .8, share: .4, ends: [0, 0], fn: 1, fm: 2, cap: .5 });
    });
    const inner = offset(block, -.5); k.flat('roof', inner, TOP - .4); k.flat('concrete', block, TOP, true, [[...inner].reverse()]); k.walls('concrete', [...inner].reverse(), TOP - .4, TOP, null, { keep: true });
    if (near) for (const [x, z, w, d, h] of [[-47, -10, 2, 2, 1.6], [-44, -2, 2, 4.5, 2], [-24, 13.5, 4, 4, 1.8], [-24, 20, 4, 4, 1.8], [-34, -36, 7, 3, 1.4]]) k.block('roof', [x, TOP - .4 + h / 2, z], [w, h, d]);
    // Low rounded pavilion in the southern angle.
    k.prism('concrete', outward(PAVILION), 0, 6.4, { cap: 'roof' }); k.band('copper', outward(PAVILION), 6, 6.6, .2, { under: true });
  });
  return k.finish();
}
