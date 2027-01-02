// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry } from './philharmonie-de-paris-parts.js';
import { SPEC, PALETTES } from './config.js';

// Frame: x east, z south, centred on the hall; every [x, z, y] point of the hill is a LiDAR reading.
const WEST = [[-46, -42, 32], [-46, -5, 32.5], [-46, 12, 33], [-40, 40, 34]], EAST = [[38, 24, 33], [38, -8, 35.2], [38, -26, 32.6], [36, -40, 28.4], [32, -54, 25.6]];
const NORTH = [[14, -58, 28.6], [-4, -60, 29.6], [-24, -58, 30], [-38, -48, 31.6]], LOWER = [[31, -72, 18.7], [28, -90, 12.6], [20, -92, 12], [8, -84, 13.8], [-8, -73, 22.3], [-22, -63, 25]];
const TOP = [[-36, -34, 34.8], [-32, 0, 36.6], [-31, 30, 36], [-4, 34, 37.4], [22, 25, 37.4], [28, 8, 37.7], [28, -14, 37], [14, -30, 36], [-12, -30, 37.2]];
const FOLDS = ['light', 'mid', 'light', 'slate', 'mid', 'slate', 'light', 'mid'];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { edge: 'light', bird: 'slate', glass: 'deep' } }), { near } = k, p3 = ([x, z, y]) => [x, y, z];
  const tri = (mat, ...pts) => k.poly(mat, pts.map(p3), [0, 1, 0]);
  /** Upright faces under a line of measured points, outside on the left hand. */
  const skirt = (mat, pts, foot) => pts.slice(1).forEach((q, i) => { const p = pts[i], f = typeof foot === 'function' ? foot : () => foot; k.quad(mat, [p[0], f(p), p[1]], [q[0], f(q), q[1]], [q[0], q[2], q[1]], [p[0], p[2], p[1]], [q[1] - p[1], 0, p[0] - q[0]]); });
  /** Triangles between an outer and an inner ring, always taking the shorter diagonal. */
  const stitch = (outer, inner) => { let i = 0, j = 0, n = 0; const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), O = (q) => outer[q % outer.length], I = (q) => inner[q % inner.length]; while (i < outer.length || j < inner.length) { const goO = j >= inner.length || (i < outer.length && d(O(i + 1), I(j)) <= d(O(i), I(j + 1))); tri(FOLDS[n++ % FOLDS.length], O(i), goO ? O(i + 1) : I(j + 1), I(j)); if (goO) i++; else j++; } };

  k.within({ x: 20, z: -20 }, () => {
    // ---- Terrace round the hill, falling from 12 m at the entrance to 6 m at the northern tip.
    const base = [[-62.9, -49, 9.6], [-51.3, 31.4, 10.8], [-43.5, 56, 11]], tip = [[42, 26, 10.4], [42.2, 1.5, 10], [41.6, -10.3, 9.8], [38.4, -43.5, 6.8], [36, -60.7, 6.4], [33.6, -86, 6.2], [27.1, -114.8, 6], [-0.7, -97.5, 6.8]];
    const plaza = [[-34, 58, 12.6], [-14, 80, 12.5], [12, 71, 12], [42, 60, 10.4]], ground = [...base, ...plaza, ...tip];
    ground.forEach((p, i) => tri('paving', p, ground[(i + 1) % ground.length], [0, 0, 10])); skirt('mid', [...ground, ground[0]].reverse(), 0);
    // The long ramp down towards the avenue.
    const rw = [12, 71, 9.6], rt = [82, 262, .35], re = [46, 59, 9.4]; tri('paving', rw, rt, re); tri('paving', rw, re, [42, 60, 9.4]); skirt('mid', [re, rt, rw], 0); for (const p of [[[42, 60, 9.4], re], [re, [42, 60, 9.4]]]) skirt('mid', p, 0);
    if (near) for (const [a, b] of [[re, rt], [rt, rw]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / L * .25, -(b[0] - a[0]) / L * .25]; for (const s of [-1, 1]) k.quad('edge', [a[0] + s * n[0], a[2] - .1, a[1] + s * n[1]], [b[0] + s * n[0], b[2] - .1, b[1] + s * n[1]], [b[0] + s * n[0], b[2] + 1, b[1] + s * n[1]], [a[0] + s * n[0], a[2] + 1.1, a[1] + s * n[1]], [s * n[0], 0, s * n[1]]); k.quad('edge', [a[0] - n[0], a[2] + 1.1, a[1] - n[1]], [a[0] + n[0], a[2] + 1.1, a[1] + n[1]], [b[0] + n[0], b[2] + 1, b[1] + n[1]], [b[0] - n[0], b[2] + 1, b[1] - n[1]], [0, 1, 0]); }

    // ---- The hill: steep outer walls, a folded ring of facets and the walkable top.
    const behind = [[-22, 44, 35.4], [10, 34, 36.4], [32, 27.5, 34.6]], rim = [...WEST, ...behind, ...EAST, ...NORTH];
    stitch(rim, TOP); tri('light', TOP[0], TOP[1], TOP[7], TOP[8]); tri('light', TOP[1], TOP[2], TOP[3], TOP[4], TOP[5], TOP[6], TOP[7]);
    skirt('mid', [...WEST].reverse(), 9); skirt('light', [...EAST].reverse(), 6); skirt('mid', [WEST[0], NORTH[3], NORTH[2]], 9);
    const joined = [EAST[4], ...NORTH.slice(0, 3)], n = joined.length; // north slope between the roof edge and the lower terraces
    [[0, 0, 1], [1, 1, 2], [2, 2, 3], [3, 3, 4], [4, 4, 5]].forEach(([, a, b], i) => tri(['mid', 'slate', 'mid', 'light', 'mid'][i], LOWER[a], LOWER[b], joined[Math.min(n - 1, i ? i - 1 : 0)])); [[0, 1, 2], [1, 2, 3], [2, 3, 4]].forEach(([a, b, l], i) => tri(['slate', 'light', 'mid'][i], joined[a], joined[b], LOWER[l]));
    skirt('mid', [joined[3], LOWER[5], LOWER[4], LOWER[3], LOWER[2], LOWER[1], LOWER[0], EAST[4]], 6);
    // Zigzag paths climbing the north slope.
    if (near) { const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), W = (t) => (t < .5 ? lerp(LOWER[3], LOWER[4], t * 2) : lerp(LOWER[4], LOWER[5], t * 2 - 1)), E = (t) => lerp(LOWER[1], EAST[4], t); for (let i = 0; i < 5; i++) { const a = E(.12 + i * .18), b = W(.08 + i * .2), c = E(.18 + i * .18), up = 1.1; tri('edge', [a[0] - 1, a[1], a[2] + up], [b[0] + 2, b[1] + 1.5, b[2] + up], [c[0] - 1, c[1], c[2] + up + .2]); k.quad('mid', [a[0] - 1, a[2] - 1.5, a[1]], [b[0] + 2, b[2] - 1.5, b[1] + 1.5], [b[0] + 2, b[2] + up, b[1] + 1.5], [a[0] - 1, a[2] + up, a[1]], [-.4, 0, -1]); } }
    // North-west balcony, 22 m up.
    const bal = [[-57, -45, 22.5], [-46, -28, 22.5], [-46, -42, 22.5], [-38, -48, 22.5], [-24, -58, 22.5], [-23, -66, 22.5], [-31, -65, 22.5]]; tri('light', bal[0], bal[1], bal[2]); tri('light', bal[0], bal[2], bal[3], bal[6]); tri('light', bal[3], bal[4], bal[5], bal[6]); skirt('mid', [bal[1], bal[0], bal[6], bal[5], bal[4]], 9);

    // ---- The great upright wall, folded near its western end, hanging free beyond the hill in the east.
    const W = [-50.5, 52.5], N1 = [-36, 40], S1 = [-36, 51], E = [47.8, 21.6], NE = [44, 17.6], at = (t, side) => side ? [S1[0] + (E[0] - S1[0]) * t, S1[1] + (E[1] - S1[1]) * t] : [N1[0] + (NE[0] - N1[0]) * t, N1[1] + (NE[1] - N1[1]) * t], H = [[0, 48.2], [.62, 52.3], [1, 51.2]], LOW = 28.6, hs = [.29, 0, .96], hn = [-.27, 0, -.96];
    const face = (mat, t0, t1, lo0, lo1, h0, h1, side, hint) => { const a = at(t0, side), b = at(t1, side); k.quad(mat, [a[0], lo0, a[1]], [b[0], lo1, b[1]], [b[0], h1, b[1]], [a[0], h0, a[1]], hint); };
    const T = .76, hT = 52.3 - 1.1 * (T - .62) / .38; for (const [s, hint] of [[true, hs], [false, hn]]) { face('light', 0, .62, s ? 11 : 30, 26, 48.2, 52.3, s, hint); face(s ? 'mid' : 'light', .62, T, 26, 26, 52.3, hT, s, hint); face(s ? 'mid' : 'light', T, 1, LOW, LOW, hT, 51.2, s, hint); }
    k.quad('slate', [W[0] + 5, 10.5, W[1] - .4], [S1[0] - 3.4, 10.5, S1[1] + .2], [S1[0], 48.2, S1[1]], [W[0], 46, W[1]], [.1, 0, 1]); k.poly('light', [[S1[0] - 3.4, 10.5, S1[1] + .2], [S1[0], 11, S1[1]], [S1[0], 48.2, S1[1]]], hs); k.quad('mid', [W[0] + 5, 10.5, W[1] - .4], [N1[0], 10.5, N1[1]], [N1[0], 48.2, N1[1]], [W[0], 46, W[1]], [-.7, 0, -.7]);
    k.quad('mid', [E[0], LOW, E[1]], [NE[0], LOW, NE[1]], [NE[0], 51.2, NE[1]], [E[0], 51.2, E[1]], [1, 0, -.6]);
    { const [a, b, c, d] = [at(T, true), at(1, true), at(1, false), at(T, false)]; k.quad('slate', ...[a, b, c, d].map(([x, z]) => [x, LOW, z]), [0, -1, 0]); k.quad('slate', [a[0], 26, a[1]], [d[0], 26, d[1]], [d[0], LOW, d[1]], [a[0], LOW, a[1]], [1, 0, 0]); }
    const crest = (t, y) => { const a = at(t, true), b = at(t, false); return [[a[0], y, a[1]], [b[0], y, b[1]]]; }; const [c0, c1, c2] = H.map(([t, y]) => crest(t, y)); k.quad('mid', c0[0], c1[0], c1[1], c0[1], [0, 1, 0]); k.quad('mid', c1[0], c2[0], c2[1], c1[1], [0, 1, 0]); k.poly('mid', [[W[0], 46, W[1]], c0[0], c0[1]], [0, 1, 0]);
    // Bird-shaped tiles, denser towards the upper east corner.
    { let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, q = near ? [.29 * .14, .96 * .14] : [.29 * .5, .96 * .5], big = near ? 1.25 : 3; for (let i = 0; i < (near ? 1500 : 190); i++) { const t = .02 + rnd() * .96, y0 = t < T ? Math.max(28 + 5 * t, 30) : LOW + 1, y = y0 + rnd() * (48 - y0 + 2.5 * t); if (rnd() > .16 + .95 * Math.max(0, t - .25) ** .9 + (y - 40) * .02) continue; const [x, z] = at(t, true), w = (.5 + rnd() * .5) * big, h = (.35 + rnd() * .35) * big, u = [.94 * w, -.33 * w]; k.poly('bird', [[x - u[0] + q[0], y + h, z - u[1] + q[1]], [x + q[0], y - h, z + q[1]], [x + u[0] + q[0], y + h * .6, z + u[1] + q[1]], [x + q[0], y + h * .2, z + q[1]]], hs, [[0, 1, 3], [1, 2, 3]]); } }

    // ---- Canopy springing from the wall, with a deep fascia, over the mirror-bright swirl.
    const lip = [[-38, 52, 29], [-30, 54.5, 32], [-11, 59, 36.4], [4, 57, 34.2], [20, 49, 30], [35, 39, 26]], back = [[-36, 51, 30], [-26, 47.5, 33], [-10, 42, 36.6], [6, 36.4, 36.4], [22, 30.7, 33], [36, 25.8, 29]], under = lip.map(([x, z, y], i) => [x - .5, z - 1.4, y - [1.6, 2.4, 2.8, 3, 3.2, 3][i]]), ceil = back.map(([x, z, y], i) => [x + .4, z + .8, y - [1.6, 3, 4, 4.5, 4, 3][i]]);
    for (let i = 0; i < 5; i++) { k.quad(i % 2 ? 'mid' : 'light', p3(lip[i]), p3(lip[i + 1]), p3(back[i + 1]), p3(back[i]), [0, 1, 0]); k.quad('edge', p3(lip[i]), p3(lip[i + 1]), p3(under[i + 1]), p3(under[i]), [lip[i + 1][1] - lip[i][1] ? .3 : 0, 0, 1]); k.quad('mid', p3(under[i]), p3(under[i + 1]), p3(ceil[i + 1]), p3(ceil[i]), [0, -1, 0]); }
    k.quad('edge', p3(lip[5]), p3(back[5]), p3(ceil[5]), p3(under[5]), [1, 0, -.2]);
    // Hall front behind the swirl, glazed foyer at the east end.
    k.quad('light', [-39, 11, 52.2], [-22, 11, 47], [-12, 33, 43.2], [-36, 29, 51.6], hs); k.quad('deep', [-22, 11, 46.6], [36, 11, 26.6], [36, 26.4, 26.6], [-22, 32, 46.6], hs); k.quad('glass', [36, 10, 38], [38, 10, 24], [38, 26, 24], [36, 25, 38], [1, 0, .15]); k.quad('glass', [28, 10.6, 41], [36, 10, 38], [36, 25, 38], [28, 24, 41], [.35, 0, 1]); if (near) for (let i = 0; i <= 5; i++) { const x = 28 + i * 1.6, z = 41 - i * .6; k.block('edge', [x, 17, z + .1], [.22, 13, .3], { skip: 'tb' }); } k.quad('deep', [28, 10.6, 41], [28, 24, 41], [28, 24, 30], [28, 10.6, 30], [-1, 0, 0]);
    const rings = near ? 11 : 5, segs = near ? 26 : 10, c = [4, 37.4], ax = [.944, -.33], out = [.33, .944], bulge = (r, s) => { const f = r / rings, a = Math.PI * s / segs, R = 1.04 - .66 * f ** 1.5, fold = Math.max(0, Math.sin(a)) ** .8, y = 11.4 + f * 21.6 + 1.5 * Math.sin(f * Math.PI) * Math.sin(a * 2.2 + f * 5), skew = f * 7 - 2, ripple = (near ? 1 : 1.4) * Math.sin(r * 2.3 + a * 1.4); return [c[0] + ax[0] * (-Math.cos(a) * (29 * R) + skew) + out[0] * fold * (14 * R + ripple), y, c[1] + ax[1] * (-Math.cos(a) * (29 * R) + skew) + out[1] * fold * (14 * R + ripple)]; };
    for (let r = 0; r < rings; r++) for (let s = 0; s < segs; s++) { const a = bulge(r, s), b = bulge(r, s + 1), m = (a[0] + b[0]) / 2 - c[0], h = (a[2] + b[2]) / 2 - c[1]; const tone = Math.sin(r * 2.3 + s / segs * 5.5 + .8); k.quad(tone > .72 ? 'deep' : tone < -.35 ? 'light' : 'mirror', a, b, bulge(r + 1, s + 1), bulge(r + 1, s), [m, 4, h]); }
    // White parapet sweeping up under the swirl.
    const pa = [[-24, 58.5, 11, 13.6], [6, 53, 11, 16.6], [31, 43.4, 10.4, 19.4]]; for (let i = 0; i < 2; i++) { const [p, q] = [pa[i], pa[i + 1]]; for (const [d, s] of [[0, 1], [-.9, -1]]) k.quad('light', [p[0], p[2], p[1] + d], [q[0], q[2], q[1] + d], [q[0], q[3], q[1] + d], [p[0], p[3], p[1] + d], [.25 * s, 0, s]); k.quad('edge', [p[0], p[3], p[1]], [q[0], q[3], q[1]], [q[0], q[3], q[1] - .9], [p[0], p[3], p[1] - .9], [0, 1, 0]); } for (const [q, s] of [[pa[0], -1], [pa[2], 1]]) k.quad('light', [q[0], q[2], q[1]], [q[0], q[3], q[1]], [q[0], q[3], q[1] - .9], [q[0], q[2], q[1] - .9], [s, 0, 0]);
  });
  return k.finish();
}
