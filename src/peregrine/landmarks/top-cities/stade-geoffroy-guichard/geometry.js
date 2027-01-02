// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Stade Geoffroy-Guichard: four sloping roof planes round a rectangular opening, grey cladding cut by tall deep bays, four cylinders with cable masts on the east stand.
import { circle, masonry, outward } from './stade-geoffroy-guichard-parts.js';
import { PALETTES, SPEC } from './config.js';

// Set-out frame: middle of the pitch, turned 12.5° (local -X is the west front).
const IN = [[-39.7, -60.2, 32.7], [39.7, -60.2, 29.7], [39.7, 60.2, 30.2], [-39.7, 60.2, 32.7]]; // opening: NW NE SE SW with roof heights
const OUT = [[-66, -109, 30.1], [62, -108, 26.6], [75.5, -75, 24.6], [75.5, 75, 23.6], [62, 107, 25.6], [-66, 108, 29.5], [-88, 50, 28.3], [-88, -48, 28.3]]; // roof edge from the north-west corner clockwise
const MASTS = [-37, -12, 13.5, 39];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { glass: 'glass' }, far: { soffit: 'dark', solar: 'dark', steel: 'white', green: 'seat', lime: 'seat' } }), { near } = k;
  k.within({ x: -13.1, z: 12.25, r: 12.5 * Math.PI / 180 }, () => {
    const p3 = ([x, z, y], d = 0) => [x, y - d, z], [A, B, C, D] = IN, [a, b, c, d, e, f, g, h] = OUT;
    // Roof planes, top and underside, and the two fascias.
    const planes = [[A, a, b, B], [B, b, c], [B, c, d, C], [C, d, e], [C, e, f, D], [D, f, g], [D, g, h, A], [A, h, a]];
    const drop = (q) => (IN.includes(q) ? 2.6 : 1.3);
    for (const q of planes) { k.poly('roof', q.map((v) => p3(v)), [0, 1, 0]); k.poly('soffit', q.map((v) => p3(v, drop(v))), [0, -1, 0]); }
    OUT.forEach((q, i) => { const n = OUT[(i + 1) % 8]; k.quad('white', p3(q, 1.3), p3(n, 1.3), p3(n), p3(q), [n[1] - q[1], 0, q[0] - n[0]]); });
    IN.forEach((q, i) => { const n = IN[(i + 1) % 4], hint = [-(n[1] - q[1]), 0, n[0] - q[0]]; k.quad('white', p3(q, 1), p3(n, 1), p3(n), p3(q), hint); k.quad('green', p3(q, 2.6), p3(n, 2.6), p3(n, 1), p3(q, 1), hint); });
    // Height of a roof plane given by three corners.
    const plane = (P, Q, R) => { const u = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]], v = [R[0] - P[0], R[1] - P[1], R[2] - P[2]], det = u[0] * v[1] - u[1] * v[0]; return (x, z) => { const s = ((x - P[0]) * v[1] - (z - P[1]) * v[0]) / det, t = (u[0] * (z - P[1]) - u[1] * (x - P[0])) / det; return P[2] + s * u[2] + t * v[2]; }; };
    const west = plane(D, g, A), east = plane(B, c, C);
    // Solar panels on the west roof, in rows.
    for (const [z0, z1] of [[-56, -36], [-33, -11], [-8, 13], [22, 31], [33, 44]]) { const on = (x, z) => [x, west(x, z) + .3, z]; k.quad('solar', on(-67, z0), on(-52, z0), on(-52, z1), on(-67, z1), [0, 1, 0]); }
    if (near) for (let i = 1; i < 14; i++) { const z = -46 + i * 6.6, on = (x, s) => [x, west(x, z) + .22, z + s * .12]; if (i % 2) continue; k.quad('steel', on(-86, -1), on(-69, -1), on(-69, 1), on(-86, 1), [0, 1, 0]); }

    // Cladding: smooth grey, with five deep bays west and four on each end.
    const side = (p, q, yp, yq, n, w, head) => {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, nx = uz, nz = -ux, at = (u, y, dep) => [p[0] + ux * u - nx * dep, y, p[1] + uz * u - nz * dep];
      const O = Array.from({ length: n }, (_, i) => ({ u: ((i + .5) * L) / n, w, y0: 0, y1: head, depth: 7, glass: 'dark', side: 'clad', keepDepth: true, tuck: [i < (n - 1) / 2 ? 3 : i === (n - 1) / 2 ? .9 : 0, i > (n - 1) / 2 ? 3 : i === (n - 1) / 2 ? .9 : 0] })); // the outer side of each bay leans in towards its head
      k.wall('clad', p, q, 0, Math.min(yp, yq), O, { top: [[L, yq], [0, yp]] });
      for (const o of O) { // floors, parapets and glazed fronts inside each bay
        const gd = near ? 6.6 : 6.3, l = (y) => o.u - w / 2 + .05 + o.tuck[0] * y / head, r = (y) => o.u + w / 2 - .05 - o.tuck[1] * y / head, up = [0, 1, 0], out = [nx, 0, nz];
        for (const y of [4.6, 9, 13.4]) { const e = y + 1.3; k.quad(y === 4.6 ? 'lime' : 'clad', at(l(y), y, 3.2), at(r(y), y, 3.2), at(r(e), e, 3.2), at(l(e), e, 3.2), out); if (near || y === 13.4) k.quad('clad', at(l(e), e, 3.2), at(r(e), e, 3.2), at(r(e), e, 6.9), at(l(e), e, 6.9), up); if (near) k.quad('soffit', at(l(y), y, 3.2), at(r(y), y, 3.2), at(r(y), y, 6.9), at(l(y), y, 6.9), [0, -1, 0]); }
        for (const [y0, y1] of near ? [[.4, 4.2], [6, 8.8], [10.4, 13.2]] : [[.5, 8.5]]) k.quad('glass', at(l(y0) + .5, y0, gd), at(r(y0) - .5, y0, gd), at(r(y1) - .5, y1, gd), at(l(y1) + .5, y1, gd), out);
        k.quad('soffit', at(l(15.2), 15.2, 6.9), at(r(15.2), 15.2, 6.9), at(r(head), head - .1, 1.5), at(l(head), head - .1, 1.5), [nx, -.6, nz]); // underside of the upper stand
      }
    };
    const t = (q) => [q[0], q[1]], y = (q) => q[2] - 1.3;
    side(t(g), t(h), y(g), y(h), 5, 13, 24);
    side(t(a), t(b), y(a), y(b), 6, 13.5, 21.5); side(t(e), t(f), y(e), y(f), 6, 13.5, 21.5);
    for (const [p, q] of [[h, a], [f, g], [b, c], [d, e]]) { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('clad', t(p), t(q), 0, Math.min(y(p), y(q)), [], { top: [[L, y(q)], [0, y(p)]] }); }

    // East stand: concrete frame under the roof, set back, with raking beams between the four cylinders.
    const ex = 67; k.wall('concrete', [ex, -84], [ex, 84], 0, 17.5, Array.from({ length: near ? 24 : 12 }, (_, i) => { const n = near ? 24 : 12, W = 168 / n; return { u: (i + .5) * W, w: W - 1.6, y0: 5.2, y1: 9.6, depth: .6, glass: 'dark' }; }).concat(Array.from({ length: near ? 24 : 12 }, (_, i) => { const n = near ? 24 : 12, W = 168 / n; return { u: (i + .5) * W, w: W - 1.6, y0: .6, y1: 4, depth: .6, glass: 'glass' }; })));
    k.quad('dark', [ex, 17.5, -83.9], [ex, 17.5, 83.9], [ex, 23.4, 84], [ex, 23.4, -84], [1, 0, 0]);
    k.block('concrete', [ex + 1.6, 10.6, 0], [3.2, 1, 167.6], { skip: 'w' }); k.block('concrete', [ex + 1.6, 17.6, 0], [3.2, 1, 167.6], { skip: 'w' });
    for (const s of [-1, 1]) k.wall('clad', s < 0 ? [ex, -84] : [ex, 84], s < 0 ? [71.9, -84] : [71.9, 84], 0, 22.9, [], {}), k.wall('clad', s < 0 ? [71.9, -84] : [71.9, 84], s < 0 ? [ex, -84] : [ex, 84], 0, 22.9);
    const tube = (p, q, r) => { // four-sided bar between two points
      const v = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], l = Math.hypot(...v), d0 = v.map((n) => n / l), s = Math.abs(d0[1]) > .9 ? [1, 0, 0] : [0, 1, 0], cr = (m, n) => [m[1] * n[2] - m[2] * n[1], m[2] * n[0] - m[0] * n[2], m[0] * n[1] - m[1] * n[0]], u0 = cr(d0, s), lu = Math.hypot(...u0), u = u0.map((n) => (n / lu) * r), w = cr(d0, u);
      const c4 = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [0, 1, 2].map((m) => u[m] * i + w[m] * j)), ad = (m, n) => m.map((o, i) => o + n[i]);
      c4.forEach((m, i) => { const n = c4[(i + 1) % 4]; k.quad('steel', ad(p, m), ad(p, n), ad(q, n), ad(q, m), ad(m, n)); });
    };
    for (const z of MASTS) {
      k.lathe('concrete', 78.4, z, [[4.1, 0], [4.1, 22]], near ? 20 : 10); k.flat('concrete', outward(circle(4.1, near ? 20 : 10, 78.4, z)), 22);
      const R = near ? .38 : .55, node = [92, 20.5, z], top = [72.6, 39.4, z], foot = [83.6, .2, z];
      tube(node, foot, near ? .5 : .65); tube(top, node, R);
      for (const s of [-1, 1]) { tube(top, [52, east(52, z) - .2, z + s * 4], R); tube(top, [74, east(74, z) - .3, z + s * 3], R); if (near) tube(node, [81.6, 21.7, z + s * 2.4], R); }
      if (near) k.block('steel', [92, 20.5, z], [1.5, 1.5, 1.5], { skip: '' });
    }
    // Stands: two tiers all round, green seats with white blocks, dark band of boxes between.
    // Rings of eight corners: north side first, then clockwise; the last value is the height of the row.
    const cut = (x0, x1, z, c, yw, ye) => [[x0 + c, -z, yw], [x1 - c, -z, ye], [x1, -z + c, ye], [x1, z - c, ye], [x1 - c, z, ye], [x0 + c, z, yw], [x0, z - c, yw], [x0, -z + c, yw]];
    const R0 = cut(-39, 39, 58, 2, 1.4, 1.4), R1 = cut(-58, 56, 77, 11, 11, 10), R2 = cut(-56, 54, 75, 10, 14, 14), R3 = [[-62, -103, 25], [57, -102, 20], [66, -76, 19.5], [66, 76, 19.5], [57, 101, 20], [-62, 102, 25], [-83, 49, 25], [-83, -47, 25]];
    const mix = (m, o, u) => m.map((v, n) => v + (o[n] - v) * u);
    const tier = (P, Q) => P.forEach((p, n) => { const q = P[(n + 1) % 8], r = Q[n], t2 = Q[(n + 1) % 8], N = n % 2 ? 1 : near ? 15 : 5, hint = [-(q[1] - p[1]) * .5, Math.hypot(q[0] - p[0], q[1] - p[1]), (q[0] - p[0]) * .5]; for (let m = 0; m < N; m++) { const u = m / N, v = (m + 1) / N; k.quad(near && !(n % 2) && m % 5 === 2 ? 'white' : 'seat', ...[mix(p, q, u), mix(p, q, v), mix(r, t2, v), mix(r, t2, u)].map((w) => [w[0], w[2], w[1]]), hint); } });
    const riser = (mat, P, y0, y1) => P.forEach((p, n) => { const q = P[(n + 1) % 8]; k.quad(mat, [p[0], y0 ?? p[2], p[1]], [q[0], y0 ?? q[2], q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], [-(q[1] - p[1]), 0, q[0] - p[0]]); });
    riser('concrete', R0, 0, 1.4); tier(R0, R1); riser('dark', R1, null, 13.4); riser('white', R2, 12.4, 14); tier(R2, R3); riser('dark', R3, null, 23.2);
    k.flat('pitch', outward(R0.map((q) => [q[0], q[1]])), .12);
    if (near) { const L = (x, z, w, dd) => k.flat('white', outward([[x - w / 2, z - dd / 2], [x + w / 2, z - dd / 2], [x + w / 2, z + dd / 2], [x - w / 2, z + dd / 2]]), .34); for (const s of [-1, 1]) { L(s * 34, 0, .5, 105.5); L(0, s * 52.5, 67.5, .5); L(0, s * 36, 40.3, .5); for (const q of [-1, 1]) L(q * 20.2, s * 44.25, .5, 16); } L(0, 0, 67.5, .5); for (let i = 0; i < 20; i++) { const m = (i / 20) * Math.PI * 2, n = ((i + 1) / 20) * Math.PI * 2, q = (w, r) => [Math.cos(w) * r, .34, Math.sin(w) * r]; k.quad('white', q(m, 9), q(n, 9), q(n, 9.5), q(m, 9.5), [0, 1, 0]); } }
  });
  return k.finish();
}
