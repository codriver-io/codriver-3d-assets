// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward } from './cdg-terminal-2-parts.js';
import { SPEC, PALETTES } from './config.js';

const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** Circular arc through three points, walked by a fraction of its angle. */
function arc(a, b, c) {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])), s = (p) => p[0] ** 2 + p[1] ** 2;
  const x = (s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, z = (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d;
  const R = Math.hypot(a[0] - x, a[1] - z), t0 = Math.atan2(a[1] - z, a[0] - x); let t1 = Math.atan2(c[1] - z, c[0] - x); if (t1 - t0 > Math.PI) t1 -= 2 * Math.PI; if (t0 - t1 > Math.PI) t1 += 2 * Math.PI;
  const f = (t) => [x + R * Math.cos(t0 + (t1 - t0) * t), z + R * Math.sin(t0 + (t1 - t0) * t)]; f.length2 = R * Math.abs(t1 - t0); return f;
}
const curve = (stops) => (t) => { for (let i = 1; i < stops.length; i++) if (t <= stops[i][0] + 1e-6) { const [a, p] = stops[i - 1], [b, q] = stops[i]; return p + (q - p) * (t - a) / (b - a); } return stops.at(-1)[1]; };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { tower: 'deck', rib: 'deck', white: 'rim', frame: 'rim', lit: 'glass', hotel: 'rim', band: 'glass', deck: 'vault' } }), { near } = k;
  /**
   * A hall on a curved plan: roof sheet from the road side (v = 0) to the apron side (v = 1) with
   * height h(v), glazed or closed fronts beneath, flat gables. `out` flips the facing.
   */
  function hall(road, apron, h, { bays, nv = 6, roof, flute = 0, base = 0, side, roadGlass = [0, 1], apronGlass = [0, 1], ends = [1, 1], apronWall = 'vault', seams = true }) {
    const P = (u, v) => lerp(road(u), apron(u), v), n = near ? 2 : 1, inward = side; // side: sign that makes the roof face up
    k.surface(roof, (u, v) => { const p = P(u, v), f = u * bays % 1; return [p[0], h(v) + flute * 4 * f * (1 - f) - flute * .5, p[1]]; }, bays * (flute ? 2 : 1), near ? nv * 2 : nv, { side: inward, facet: false });
    const front = (edge, v, glass, mat) => { const N = bays * (near ? 4 : 2), top = h(v), g0 = base + glass[0] * (top - base), g1 = base + glass[1] * (top - base); for (let i = 0; i < N; i++) { let a = edge(i / N), c = edge((i + 1) / N); const o = P((i + .5) / N, .5), m = lerp(a, c, .5); const nn = [m[0] - o[0], 0, m[1] - o[1]]; const q = (mt, y0, y1, by = 0, s = 0, e = 1) => { if (y1 - y0 < .05) return; const L = Math.hypot(nn[0], nn[2]), dx = nn[0] / L * by, dz = nn[2] / L * by, p = lerp(a, c, s), r = lerp(a, c, e); k.quad(mt, [p[0] + dx, y0, p[1] + dz], [r[0] + dx, y0, r[1] + dz], [r[0] + dx, y1, r[1] + dz], [p[0] + dx, y1, p[1] + dz], nn); }; q(mat, base, g0); q((i * 5) % 7 === 0 ? 'lit' : 'glass', g0, g1); q(mat, g1, top); q('frame', g0, g1, .18, 0, near ? .05 : .06); if (near) { q('frame', (g0 + g1) / 2 - .15, (g0 + g1) / 2 + .15, .15); q('rim', top - .9, top + .15, .3); } } };
    front(road, 0, roadGlass, 'concrete'); front(apron, 1, apronGlass, apronWall);
    [0, 1].forEach((u, i) => { if (!ends[i]) return; const pts = Array.from({ length: nv + 1 }, (_, j) => [...P(u, j / nv), h(j / nv)]), o = P(i ? .9 : .1, .5), m = P(u, .5), nn = [m[0] - o[0], 0, m[1] - o[1]]; for (let j = 0; j < nv; j++) { const a = pts[j], c = pts[j + 1]; k.quad(j % 2 ? 'glass' : 'concrete', [a[0], base, a[1]], [c[0], base, c[1]], [c[0], c[2], c[1]], [a[0], a[2], a[1]], nn); } });
    if (seams) for (let b = 1; b < bays; b++) for (let j = 0; j < nv; j++) { const u = b / bays, w = (near ? .7 : 1.1) / road.length2, a = j / nv, c = (j + 1) / nv, y = .22; k.quad('rib', [P(u - w, a)[0], h(a) + y - flute * .5, P(u - w, a)[1]], [P(u + w, a)[0], h(a) + y - flute * .5, P(u + w, a)[1]], [P(u + w, c)[0], h(c) + y - flute * .5, P(u + w, c)[1]], [P(u - w, c)[0], h(c) + y - flute * .5, P(u - w, c)[1]], [0, 1, 0]); }
  }
  // Halls C and D: fluted concrete vaults round the western loop.
  hall(arc([-560, -28], [-447, -63], [-350, -46.5]), arc([-598, -92], [-448, -141.6], [-319, -111]), curve([[0, 14.3], [.3, 13.6], [1, 13.2]]), { bays: 9, nv: 3, roof: 'vault', flute: 1.5, side: 1, roadGlass: [.32, .9], apronGlass: [.35, .8] });
  hall(arc([-553.9, 56.3], [-459.7, 75.3], [-346.1, 39.7]), arc([-583.7, 129.8], [-463.8, 153], [-311.7, 110.5]), curve([[0, 16.6], [.2, 17], [1, 16.2]]), { bays: 9, nv: 3, roof: 'vault', flute: 1.5, side: -1, roadGlass: [.32, .9], apronGlass: [.35, .8] });
  // Hall F to the north and hall E to the south of the eastern loop: long white shells, highest towards the aircraft.
  const shell = curve([[0, 14.6], [.1, 16.7], [.25, 18.4], [.45, 19.8], [.65, 20.6], [.8, 20.4], [.92, 19.2], [1, 17.4]]);
  hall(arc([66.6, -82], [224.4, -124.3], [390.4, -128.7]), arc([28, -143], [220, -196], [394.3, -201]), shell, { bays: 13, nv: 7, roof: 'roof', side: 1, roadGlass: [.12, .92], apronGlass: [.18, .62] });
  hall(arc([60.7, 15], [270, 22.5], [492.4, -29.9]), arc([47, 77.1], [290, 95.5], [520.4, 38.7]), shell, { bays: 15, nv: 7, roof: 'roof', side: -1, roadGlass: [.12, .92], apronGlass: [.18, .62] });
  for (const [x, z, r, h] of [[46, -119, 31, 12.4], [505, 3, 20, 12.4], [57, 53, 15, 12.4]]) { const c = circle(r, near ? 24 : 12, x, z); k.walls('glass', c, 0, h - 1.4); k.walls('rim', c, h - 1.4, h); k.flat('deck', c, h); }
  // The two pointed gate piers of hall F: ridge roofs over glazed walls.
  for (const [root, tip, half] of [[[121, -178], [92, -312], 22.5], [[402, -190], [413, -337], 22.5]]) {
    const L = Math.hypot(tip[0] - root[0], tip[1] - root[1]), d = [(tip[0] - root[0]) / L, (tip[1] - root[1]) / L], n = [-d[1], d[0]], wide = (t) => half * (t < .35 ? .86 + .4 * t : Math.sqrt(Math.max(0, 1 - ((t - .35) / .65) ** 2.3))), eave = (t) => 12.8 - 4 * Math.max(0, t - .75), ridge = curve([[0, 21.4], [.45, 21.2], [.7, 20.2], [.85, 18.2], [1, 13.2]]);
    const at = (t, s, y) => [root[0] + d[0] * L * t + n[0] * wide(t) * s, y, root[1] + d[1] * L * t + n[1] * wide(t) * s], seg = near ? 20 : 9;
    for (const s of [-1, 1]) for (let i = 0; i < seg; i++) {
      const a = 1 - (1 - i / seg) ** 1.5, b = 1 - (1 - (i + 1) / seg) ** 1.5, N = [n[0] * s, 0, n[1] * s];
      k.quad('roof', at(a, s, eave(a)), at(b, s, eave(b)), at(b, 0, ridge(b)), at(a, 0, ridge(a)), [n[0] * s, 2, n[1] * s]);
      k.quad('concrete', at(a, s, 0), at(b, s, 0), at(b, s, 3.6), at(a, s, 3.6), N); k.quad('glass', at(a, s, 3.6), at(b, s, 3.6), at(b, s, eave(b) - 1), at(a, s, eave(a) - 1), N); k.quad('rim', at(a, s, eave(a) - 1), at(b, s, eave(b) - 1), at(b, s, eave(b)), at(a, s, eave(a)), N);
      if (near) { const p = at(a, s, 0); k.bar('frame', [p[0] + N[0] * .1, 3.6, p[2] + N[2] * .1], [p[0] + N[0] * .1, eave(a), p[2] + N[2] * .1], .4); }
    }
    if (near) k.bar('rib', at(0, 0, 21.6), at(.45, 0, 21.4), 1.2, .5);
  }
  // Hall E's bridge to the gate pier, the pier itself and the offices between them.
  const link = [[260.6, 97], [313, 93.5], [324, 199], [270, 206]], top = [21.3, 21.4, 18.6, 18.6];
  k.poly('roof', link.map((p, i) => [p[0], top[i], p[1]]), [0, 1, 0]);
  for (const [i, j] of [[1, 2], [3, 0]]) { const a = link[i], c = link[j], n = [c[1] - a[1], 0, a[0] - c[0]], bays = near ? 9 : 4; k.quad('concrete', [a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], 7, c[1]], [a[0], 7, a[1]], n); k.quad('rim', [a[0], top[i] - 1.4, a[1]], [c[0], top[j] - 1.4, c[1]], [c[0], top[j], c[1]], [a[0], top[i], a[1]], n); for (let b = 0; b < bays; b++) { const p = lerp(a, c, b / bays), q = lerp(a, c, (b + 1) / bays), y0 = top[i] + (top[j] - top[i]) * b / bays - 1.4, y1 = top[i] + (top[j] - top[i]) * (b + 1) / bays - 1.4; k.quad(b % 3 ? 'glass' : 'lit', [p[0], 7, p[1]], [q[0], 7, q[1]], [q[0], y1, q[1]], [p[0], y0, p[1]], n); } }
  const pierN = arc([-1, 231], [366, 177.2], [649.6, 188.6]), pierS = arc([7, 263.5], [350, 211.6], [645.3, 221.7]);
  hall(pierN, pierS, curve([[0, 15.6], [.12, 17], [.4, 18.4], [.6, 18.2], [.85, 16.4], [1, 13.4]]), { bays: 20, nv: 5, roof: 'roof', side: -1, roadGlass: [.25, .92], apronGlass: [.28, .92], apronWall: 'concrete' });
  for (const [ring, y] of [[[[196, 116], [259, 110], [262, 172], [201, 177]], 15.6], [[[318, 128], [381.9, 122.8], [385, 164.8], [321, 169.5]], 15.6]]) { const r = outward(ring); k.flat('deck', r, y); r.forEach((p, i) => { const q = r[(i + 1) % 4]; for (let f = 0; f < 4; f++) { k.wall('concrete', p, q, f * 3.9, f * 3.9 + 1.3); k.wall('glass', p, q, f * 3.9 + 1.3, f * 3.9 + 3.9); } }); if (near) k.band('rim', r, y - .4, y + .5, .2); }
  // TGV station: two glass roofs rising to the hotel, low canopies beyond them over the platforms.
  const slope = (a, b, c, d, y0, y1) => { // a-b far edge, c-d by the hotel
    const P = (u, v) => { const p = lerp(a, b, u), q = lerp(d, c, u), m = lerp(p, q, v); return [m[0], y0 + (y1 - y0) * v, m[1]]; }, up = [0, 1, 0], nu = near ? 6 : 3, nv = near ? 12 : 5;
    k.quad('station', P(0, 0), P(1, 0), P(1, 1), P(0, 1), up);
    const lift = ([x, y, z]) => [x, y + .3, z];
    for (let i = 0; i <= nu; i++) k.bar('frame', lift(P(i / nu, 0)), lift(P(i / nu, 1)), near ? .5 : .9, .3); for (let i = 0; i <= nv; i++) k.bar('frame', lift(P(0, i / nv)), lift(P(1, i / nv)), i % 3 ? .3 : .8, .3);
    for (const [u, o] of [[0, 1], [1, 0]]) { const p = P(u, 0), q = P(u, 1), h = P(o, 0), n = [p[0] - h[0], 0, p[2] - h[2]]; k.quad('glass', [p[0], 0, p[2]], [q[0], 0, q[2]], q, p, n); if (near) for (let i = 1; i < 10; i++) { const e = P(u, i / 10); k.bar('frame', [e[0], 0, e[2]], e, .35); } const m0 = P(u, .02), m1 = P(u, 1); k.bar('frame', [m0[0], 4.6, m0[2]], [m1[0], 4.6, m1[2]], near ? .35 : .8); k.bar('frame', [lerp(m0, m1, .4)[0], 9.6, P(u, .41)[2]], [m1[0], 9.6, m1[2]], near ? .35 : .8); }
    const f0 = P(0, 0), f1 = P(1, 0), g0 = P(0, 1), g1 = P(1, 1); k.quad('glass', [f0[0], 0, f0[2]], [f1[0], 0, f1[2]], f1, f0, [f0[0] - g0[0], 0, f0[2] - g0[2]]); k.quad('glass', [g0[0], 0, g0[2]], [g1[0], 0, g1[2]], g1, g0, [g0[0] - f0[0], 0, g0[2] - f0[2]]);
    if (near) for (let i = 1; i < 6; i++) for (const s of [.2, .8]) { const e = P(s, i / 6); k.bar('white', [e[0], e[1], e[2]], [e[0] + (s < .5 ? 5 : -5), e[1] + 2.4, e[2]], .3); }
  };
  slope([-187, -149.3], [-136.9, -153.8], [-133, -51.6], [-181.2, -47.6], 5.6, 19.4);
  slope([-117.5, 111.1], [-168.3, 115.3], [-176.2, 15.3], [-126.1, 11.3], 5.6, 19);
  for (const r of [[[-194, -167], [-138.5, -171.5], [-146.2, -267.9], [-200.5, -264]], [[-167.9, 133.6], [-113.9, 129], [-105.8, 224.2], [-160.1, 228.7]]]) { const o = outward(r); k.walls('glass', o, 0, 4); k.walls('rim', o, 4, 4.8); k.flat('station', o, 4.8); const n = near ? 12 : 5; for (let i = 0; i <= n; i++) { const p = lerp(r[0], r[3], i / n), q = lerp(r[1], r[2], i / n); k.bar('frame', [p[0], 5, p[1]], [q[0], 5, q[1]], near ? .5 : 1, .3); } }
  // The lens-shaped hotel standing across the station.
  const lens = (s, y = 0) => { const n = near ? 20 : 10, S = arc([-251, -11.5], [-184, -3.1], [-78, -24.8]), N = arc([-78, -24.8], [-149.7, -33.7], [-251, -11.5]); return [...Array.from({ length: n }, (_, i) => S(i / n)), ...Array.from({ length: n }, (_, i) => N(i / n))].map(([x, z]) => [-164.6 + (x + 164.6) * s, -18.6 + (z + 18.6) * (s === 1 ? 1 : s * .96)]); };
  const hull = outward(lens(1)), core = outward(lens(.52)), attic = outward(lens(.82));
  k.walls('glass', core, 0, 9.4); if (near) for (let i = 0; i < hull.length; i += 4) { const p = lerp(hull[i], [-164.6, -18.6], .12); k.lathe('concrete', p[0], p[1], [[.9, 0], [.9, 9.4]], 6); }
  k.flat('rim', hull, 9.4, false); k.walls('rim', hull, 9.4, 10.6); for (let f = 0; f < 5; f++) { k.walls('hotel', hull, 10.6 + f * 3, 11.8 + f * 3); k.walls('band', hull, 11.8 + f * 3, 13.6 + f * 3); }
  k.walls('hotel', hull, 25.6, 26.2); k.flat('deck', hull, 26.2); k.walls('hotel', attic, 26.2, 27.8); k.flat('rib', attic, 27.8);
  if (near) hull.forEach((p, i) => { const q = hull[(i + 1) % hull.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / L, -(q[0] - p[0]) / L], c = Math.max(1, Math.round(L / 4.4)); for (let j = 0; j < c; j++) { const m = lerp(p, q, j / c); k.quad('hotel', [m[0] + n[0] * .12, 10.6, m[1] + n[1] * .12], [m[0] + n[0] * .12 + (q[0] - p[0]) / L * .9, 10.6, m[1] + n[1] * .12 + (q[1] - p[1]) / L * .9], [m[0] + n[0] * .12 + (q[0] - p[0]) / L * .9, 25.6, m[1] + n[1] * .12 + (q[1] - p[1]) / L * .9], [m[0] + n[0] * .12, 25.6, m[1] + n[1] * .12], [n[0], 0, n[1]]); } });
  // South control tower: a glazed cylinder, a darker flared cab and a wide white saucer.
  k.within({ x: 21, z: 41.6 }, () => { const s = near ? 18 : 10; k.lathe('tower', 0, 0, [[5.4, 0], [5.4, 65.5]], s); k.lathe('glass', 0, 0, [[5.4, 65.5], [5.9, 72.2], [5.4, 72.6]], s, { crisp: true }); k.lathe('tower', 0, 0, [[5.4, 72.6], [5.4, 74.4], [2.9, 74.4], [2.9, 76.2]], s, { crisp: true });
    k.lathe('white', 0, 0, [[2.9, 75.7], [7, 76.7], [10.6, 78.2]], near ? 28 : 12); k.lathe('white', 0, 0, [[10.6, 78.2], [6, 79.6], [0, 80.1]], near ? 28 : 12);
    if (near) { for (let y = 5.5; y < 65; y += 3.75) k.lathe('rib', 0, 0, [[5.45, y], [5.55, y], [5.55, y + .16], [5.45, y + .16]], s, { crisp: true }); for (let i = 0; i < 9; i++) { const t = i / 9 * 2 * Math.PI, c = Math.cos(t), z = Math.sin(t); k.bar('rib', [5.5 * c, 0, 5.5 * z], [5.5 * c, 65.5, 5.5 * z], .14, .14); } } });
  return k.finish();
}
