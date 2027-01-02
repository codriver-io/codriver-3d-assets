// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Grenoble's Olympic ice stadium: two thin barrel shells of unequal height that cross, stand on four points and reach out over leaning brown walls.
import { masonry } from './palais-des-sports-grenoble-parts.js';
import { PALETTES, SPEC } from './config.js';

// Local frame: +X along the taller vault (30 degrees north of east), +Z along the lower one. Metres.
const TURN = -30 * Math.PI / 180;
const table = (T) => (d) => { d = Math.abs(d); for (let i = 1; i < T.length; i++) if (d <= T[i][0] || i === T.length - 1) { const [a, p] = T[i - 1], [b, q] = T[i]; return p + ((q - p) * (d - a)) / (b - a); } };
// Measured sections: distance from the crown line and height of the shell.
const high = table([[0, 26.85], [4.5, 26.65], [9, 25.95], [15, 24.45], [21, 22.4], [27, 20], [33, 16.8], [39, 13.1], [45, 8.8], [51, 4.3]]);
const low = table([[0, 21.6], [5, 21.15], [10, 19.85], [15, 17.9], [20, 15.1], [25, 11.9], [30, 8.4], [36, 3.9]]);
const HZ = -2.4, LX = 1.6, THICK = 1.15;
export const heights = { high: (z) => high(z - HZ), low: (x) => low(x - LX) };
const TIP = { e: [79, -1.4], w: [-76.5, -2.4], n: [1.6, -79.4], s: [.6, 76.2] };
const FOOT = { ne: [36.3, -50.9], nw: [-31.9, -52.1], se: [34.5, 47], sw: [-33.5, 46.2] };
const NOTCH = { n: [1.6, -20.5], s: [1.6, 15.5] };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { fin: 'edge', dark: 'clad' } }), { near } = k;
  k.within({ r: TURN }, () => {
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const along = (a, b, ax, v) => { const d = b[ax] - a[ax]; return Math.abs(d) < 1e-6 ? a : lerp(a, b, (v - a[ax]) / d); };
    /** Strip of shell between an outer and an inner edge, both running from the crown side to a foot; ax is the axis that carries the curve. */
    const shell = (outA, inA, foot, ax, y, n, centre) => {
      const v0 = centre, v1 = foot[ax], q = (e, v) => (Math.abs(v - foot[ax]) < 1e-6 ? foot : along(e, foot, ax, v)), slope = (v) => { const g = (y(v + .4) - y(v - .4)) / .8; return ax ? [0, 1, -g] : [-g, 1, 0]; };
      // The two halves of the high shell meet at x = 1.6: both are cut at the same z, or the seam opens by centimetres.
      const end = ax ? (v1 < v0 ? -51.5 : 46.6) : v1, vs = [v0, v1, ...Array.from({ length: n - 1 }, (_, i) => v0 + ((end - v0) * (i + 1)) / n), inA[ax], ...(ax ? [TIP.e[1], TIP.w[1]] : [outA[ax]])].filter((v, i, all) => (i < 2 || (v - v0) * (v - v1) < 0) && all.indexOf(v) === i).sort((a, b) => (v1 > v0 ? a - b : b - a));
      for (let i = 0; i < vs.length - 1; i++) {
        const [a, b] = [vs[i], vs[i + 1]], P = (e, v, w) => { const s = Math.sign(v1 - v0), past = (v - e[ax]) * s; const p = past < 0 ? (ax ? [w, v] : [v, w]) : q(e, v); return p; };
        const oa = P(outA, a, outA[1 - ax]), ob = P(outA, b, outA[1 - ax]), ia = P(inA, a, inA[1 - ax]), ib = P(inA, b, inA[1 - ax]), up = (p, d = 0) => [p[0], y(p[ax]) - d, p[1]], IN = ax ? .45 : THICK; // the high shell thins out over the glazed gap
        k.smooth('shell', [up(oa), up(ia), up(ib), up(ob)], [slope(a), slope(a), slope(b), slope(b)]);
        k.quad('soffit', up(oa, THICK), up(ia, IN), up(ib, IN), up(ob, THICK), slope((a + b) / 2).map((m) => -m));
        for (const [p, r, e, o] of [[oa, ob, outA, ia], [ia, ib, inA, oa]]) { if ((a - e[ax]) * Math.sign(v1 - v0) < -1e-6) continue; const h = [p[0] + r[0] - o[0] * 2, 0, p[1] + r[1] - o[1] * 2]; const t = e === inA ? IN : THICK; k.quad('edge', up(p), up(r), up(r, t), up(p, t), h); }
      }
    };
    const n = near ? 14 : 7;
    for (const [tip, f, m] of [['e', 'ne', 'n'], ['e', 'se', 's'], ['w', 'nw', 'n'], ['w', 'sw', 's']]) shell(TIP[tip], NOTCH[m], FOOT[f], 1, heights.high, n, HZ);
    // The low vault runs a little way in under the high one.
    for (const [tip, f, m] of [['n', 'ne', 'n'], ['n', 'nw', 'n'], ['s', 'se', 's'], ['s', 'sw', 's']]) shell(TIP[tip], [LX, NOTCH[m][1] + (m === 'n' ? 1.4 : -1.4)], FOOT[f], 0, heights.low, n, LX);
    // White rim along the free edges of both shells.
    const rim = (A, B, y, ax, out) => { const c = near ? 12 : 6; for (let i = 0; i < c; i++) { const p = lerp(A, B, i / c), q = lerp(A, B, (i + 1) / c), L = Math.hypot(B[0] - A[0], B[1] - A[1]), nx = -(B[1] - A[1]) / L * out, nz = (B[0] - A[0]) / L * out, w = 1.1, top = (r, s, h) => [r[0] - nx * s, y(r[ax]) + h, r[1] - nz * s]; k.quad('edge', top(p, -.25, .32), top(q, -.25, .32), top(q, w, .32), top(p, w, .32), [0, 1, 0]); k.quad('edge', top(p, -.25, .32), top(q, -.25, .32), top(q, -.25, -THICK - .1), top(p, -.25, -THICK - .1), [nx, 0, nz]); if (near) k.quad('edge', top(p, w, .32), top(q, w, .32), top(q, w, 0), top(p, w, 0), [-nx, 0, -nz]); } };
    const out = (A, B) => { const m = lerp(A, B, .5); return Math.sign(-(B[1] - A[1]) * m[0] + (B[0] - A[0]) * m[1]) || 1; };
    const EDGES = [['e', 'ne', 1], ['e', 'se', 1], ['w', 'nw', 1], ['w', 'sw', 1], ['n', 'ne', 0], ['n', 'nw', 0], ['s', 'se', 0], ['s', 'sw', 0]];
    for (const [t, f, ax] of EDGES) rim(TIP[t], FOOT[f], ax ? heights.high : heights.low, ax, out(TIP[t], FOOT[f]));
    for (const [t, y] of [['e', heights.high(TIP.e[1])], ['w', heights.high(TIP.w[1])], ['n', heights.low(TIP.n[0])], ['s', heights.low(TIP.s[0])]]) k.block('edge', [TIP[t][0] * .996, y - .45, TIP[t][1] * .996], [.9, 1.6, .9], { r: Math.PI / 4, skip: '' });
    // Clerestory between the shells, along the four lines from the notch to the feet.
    for (const [f, m] of [['ne', 'n'], ['nw', 'n'], ['se', 's'], ['sw', 's']]) { const A = [LX, NOTCH[m][1] + (m === 'n' ? 1.2 : -1.2)], B = FOOT[f], c = near ? 14 : 7, hint = [0, 0, m === 'n' ? -1 : 1]; for (let i = 0; i < c; i++) { const p = lerp(A, B, i / c), q = lerp(A, B, (i + 1) / c), a0 = heights.low(p[0]) - .3, b0 = heights.low(q[0]) - .3, a1 = heights.high(p[1]) - .4, b1 = heights.high(q[1]) - .4; if (a1 - a0 < .5 && b1 - b0 < .5) continue; k.quad('glass', [p[0], a0, p[1]], [q[0], b0, q[1]], [q[0], Math.max(b0, b1), q[1]], [p[0], Math.max(a0, a1), p[1]], hint); } }
    // Leaning brown walls with upright white fins under each vault end, over a glazed ground floor.
    for (const [t, fa, fb, ax] of [['e', 'ne', 'se', 1], ['w', 'nw', 'sw', 1], ['n', 'ne', 'nw', 0], ['s', 'se', 'sw', 0]]) {
      const y = ax ? heights.high : heights.low, T0 = TIP[t], L = Math.hypot(...T0), inn = (p, d) => { const r = Math.hypot(...p); return [p[0] * (1 - d / r), p[1] * (1 - d / r)]; }, T1 = inn(T0, 9.5), T2 = inn(T0, 15);
      for (const f of [fa, fb]) {
        const F = FOOT[f], A1 = inn(F, 4.4), A2 = inn(F, 6), bottom = 4.4, m = near ? 23 : 11, mid = lerp(T1, A1, .5), hint = [mid[0], 0, mid[1]], o2 = out(T1, A1), d = Math.hypot(A1[0] - T1[0], A1[1] - T1[1]), nx = -(A1[1] - T1[1]) / d * o2, nz = (A1[0] - T1[0]) / d * o2;
        for (let i = 0; i < m; i++) {
          const p = lerp(T1, A1, i / m), q = lerp(T1, A1, (i + 1) / m), p2 = lerp(T2, A2, i / m), q2 = lerp(T2, A2, (i + 1) / m), yp = Math.max(bottom, y(p[ax]) - THICK + .2), yq = Math.max(bottom, y(q[ax]) - THICK + .2);
          if (yp > bottom + .2 || yq > bottom + .2) k.quad('clad', [p2[0], bottom, p2[1]], [q2[0], bottom, q2[1]], [q[0], yq, q[1]], [p[0], yp, p[1]], hint);
          k.quad(i % 6 === 5 || i > m - 3 ? 'concrete' : 'glass', [p2[0] * .97, -1.4, p2[1] * .97], [q2[0] * .97, -1.4, q2[1] * .97], [q2[0] * .97, bottom, q2[1] * .97], [p2[0] * .97, bottom, p2[1] * .97], hint);
          k.quad('dark', [p2[0] * .97, bottom, p2[1] * .97], [q2[0] * .97, bottom, q2[1] * .97], [q2[0], bottom, q2[1]], [p2[0], bottom, p2[1]], [0, -1, 0]);
          if (yp < bottom + 1) continue;
          // Fin: a thin upright plate standing off the wall.
          const c = 1; for (let j = 0; j < c; j++) { const tt = (i + j / c) / m, a = lerp(T2, A2, tt), b = lerp(T1, A1, tt), yb = y(b[ax]) - THICK, w = near ? .13 : .26, e = [(A1[0] - T1[0]) / d * w, (A1[1] - T1[1]) / d * w], g = near ? .7 : .6, P0 = (r, s, h) => [r[0] + nx * g + e[0] * s, h, r[1] + nz * g + e[1] * s]; if (yb < bottom + 1.5) continue; k.quad('fin', P0(a, -1, bottom - .5), P0(a, 1, bottom - .5), P0(b, 1, yb), P0(b, -1, yb), hint); if (near) for (const s of [-1, 1]) { const u = P0(a, s, bottom - .5), v = P0(b, s, yb); k.quad('fin', u, v, [v[0] - nx * .7, v[1], v[2] - nz * .7], [u[0] - nx * .7, u[1], u[2] - nz * .7], [e[0] * s, 0, e[1] * s]); } }
        }
      }
    }
    // Four feet: buttresses that carry the thrust of both shells down and outwards.
    for (const f of Object.values(FOOT)) { const r = Math.atan2(f[1], f[0]); k.within({ x: f[0], z: f[1], r }, () => { const lo = [[-4.5, -2.6], [5, -1.7], [5, 1.7], [-4.5, 2.6]], hi = [[-6.5, -3.4], [.6, -1.4], [.6, 1.4], [-6.5, 3.4]]; k.loft('concrete', lo, -1.4, hi, 5.6); k.flat('concrete', hi, 5.6); }); }
  });
  return k.finish();
}
