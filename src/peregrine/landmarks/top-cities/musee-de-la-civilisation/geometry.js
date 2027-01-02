// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
// Musée de la civilisation: two stone blocks under folded copper mansards, stepped terraces between them, a glazed bell tower.
import { masonry, rect, bays } from './musee-de-la-civilisation-parts.js';
import { SPEC, PALETTES } from './config.js';

/** Set-out frame turned -11°; X along Rue Saint-Antoine to the river, +Z south. y = 0 is Rue Dalhousie. */
export const EAVE = 13.2, RIDGE = 19.3, TERRACE = 12.3, LANDING = 6.6;
/** South front, four stepped lengths: [x0, x1, wall z, ridge z]. */
export const SOUTH = [[-44.3, -17, 56.3, 50.5], [-17, -1.5, 54.2, 48.6], [-1.5, 15.2, 52.5, 47], [15.2, 31.6, 50.9, 45.4]];
export const NORTH = [[-26.3, -8, -53.4, -48.4], [-8, 11, -54.2, -49.2], [11, 29.2, -55, -50]];
const F = -.6, IN = 14.2, COURT = 13;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { trim: 'stone', frame: 'copper', bronze: 'copper', skylight: 'glass', rubble: 'stone', slate: 'lead' } }), { near } = k;
  const q = (mat, a, b, c, d, hint) => k.quad(mat, a, b, c, d, hint);
  const win = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, depth: .5, ...o });

  /** Triangular glazed gable standing on the eave, its fold running back into the slope. `D`, `H`: depth and rise of the slope. */
  const gable = (x, w, h, D, H, big) => {
    const y = EAVE, z = -.12, t = near ? (big ? .3 : .2) : 0, A = [[x - w / 2, y, z], [x + w / 2, y, z], [x, y + h, z]], n = [0, 0, -1];
    if (near) { // copper frame round the glass, one face each
      const s = h / w * 2, c = Math.hypot(1, s), side = t * c / s, B = [[x - w / 2 + side + t / s, y + t, z], [x + w / 2 - side - t / s, y + t, z], [x, y + h - t * c, z]];
      for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; q('frame', A[i], A[j], B[j], B[i], n); } k.poly('glass', B, n);
      if (big) for (const f of [.3, .58]) { const half = (w / 2 - side) * (1 - f) - .1; k.block('trim', [x, y + h * f, z - .11], [half * 2, .1, .22], { skip: 's' }); }
    } else k.poly(big ? 'glass' : 'glass', A, n);
    if (big) { const e = Math.max(.05, w / 2 * (y + h - (y + H)) / h); for (const s of [-1, 1]) q('bronze', [x + s * w / 2, y, z], [x, y + h, z], [x, y + h, D], [x + s * e, y + H, D], [s, .35, 0]); if (h > H) k.poly('bronze', [[x - e, y + H, D], [x + e, y + H, D], [x, y + h, D]], [0, 0, 1]); }
    else { const top = H * .82, d = D * .82; for (const s of [-1, 1]) k.poly('bronze', [[x + s * w / 2, y, z], [x, y + h, z], [x, y + top, d]], [s, .6, 0]); }
  };
  /** Copper slope over a wall from a to c (outside on the left hand); `rc`, `ra`: its ridge points. */
  const mansard = (a, c, ra, rc, small, bigs) => {
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]), r = Math.atan2(c[1] - a[1], c[0] - a[0]), n = [Math.sin(r), 1, -Math.cos(r)], D = Math.abs((ra[0] - a[0]) * Math.sin(r) - (ra[1] - a[1]) * Math.cos(r)), H = RIDGE - EAVE;
    q('copper', [a[0], EAVE, a[1]], [c[0], EAVE, c[1]], [rc[0], RIDGE, rc[1]], [ra[0], RIDGE, ra[1]], n);
    k.within({ x: a[0], z: a[1], r }, () => { for (const u of small) gable(u, 1.7, 2.5, D, H); for (const [u, w = 3.4] of bigs) gable(u, w, 7.1, D, H, true); if (near) k.block('bronze', [L / 2, EAVE - .2, -.12], [L, .5, .24], { skip: 's' }); });
  };
  const range = (n, a, b) => Array.from({ length: n }, (_, i) => a + (b - a) * i / Math.max(1, n - 1));
  /** Stairs (near) or a slope (far) falling east from x0 to x1, closed at both sides. */
  const stairs = (mat, x0, x1, z0, z1, y0, y1, n) => {
    const N = near ? n : 1, dx = (x1 - x0) / N, dy = (y0 - y1) / N;
    if (near) for (let i = 0; i < N; i++) { const x = x0 + i * dx, y = y0 - i * dy; k.flat(mat, rect(dx, z1 - z0, x + dx / 2, (z0 + z1) / 2), y - dy); q(mat, [x, y - dy, z0], [x, y - dy, z1], [x, y, z1], [x, y, z0], [1, 0, 0]); }
    else q(mat, [x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1], [1, 1, 0]);
  };
  const cheek = (z, x0, x1, y0, y1, s, foot = F) => k.poly('trim', [[x0, foot, z], [x1, foot, z], [x1, y1, z], [x0, y0, z]], [0, 0, s]);
  /** Sloped parapet between two flights. */
  const parapet = (z, x0, x1, y0, y1, w = .5, up = .9) => { for (const s of [-1, 1]) cheek(z + s * w / 2, x0, x1, y0 + up, y1 + up, s); q('trim', [x0, y0 + up, z - w / 2], [x1, y1 + up, z - w / 2], [x1, y1 + up, z + w / 2], [x0, y0 + up, z + w / 2], [0, 1, 0]); for (const [x, y, s] of [[x1, y1, 1], [x0, y0, -1]]) k.quad('trim', [x, F, z - w / 2], [x, F, z + w / 2], [x, y + up, z + w / 2], [x, y + up, z - w / 2], [s, 0, 0]); };

  k.within({ r: -11 * Math.PI / 180 }, () => {
    // ---- South block. Street front in four lengths, each one a little further back, with a tall gable at every step.
    const [S1, S2, S3, S4] = SOUTH;
    SOUTH.forEach(([x0, x1, z, r], i) => {
      const L = x1 - x0, open = i === 3 ? [win(L - 2.2, 1.7, F, 5.8, { depth: 1.6, keepDepth: true }), win(L - 6.6, 1.5, F, 5)] : [win(L * .3, 1.6, F, 4.6), win(L * .72, 1.4, F, 3.6), win(L * .5, 1.7, 7.2, 11)];
      k.wall('stone', [x1, z], [x0, z], F, EAVE, open, { left: true });
      const first = i === 0, last = i === 3, ra = last ? [26.2, r] : [x1, r], rc = first ? [-38.7, r] : [x0, r], n = i ? 4 : 7;
      mansard([x1, z], [x0, z], ra, rc, range(n, last ? 5 : 2.2, first ? L - 7.4 : L - 4.6), last ? [[L - 1.9], [1.9]] : [[L - 1.9]]);
      if (!last) { const next = SOUTH[i + 1]; k.wall('stone', [x1, next[2]], [x1, z], F, EAVE); k.poly('bronze', [[x1, EAVE, z], [x1, RIDGE, r], [x1, IN, 36], [x1, EAVE, 36]], [1, 0, 0]); k.poly('bronze', [[x1, EAVE, next[2]], [x1, RIDGE, next[3]], [x1, IN, 36], [x1, EAVE, 36]], [-1, 0, 0]); }
    });
    k.poly('lead', [[-38.7, RIDGE, S1[3]], [-17, RIDGE, S1[3]], [-17, IN, 36], [-21.5, IN, 36]], [0, 1, -.3]); q('lead', [-17, RIDGE, S2[3]], [-1.5, RIDGE, S2[3]], [-1.5, IN, 36], [-17, IN, 36], [0, 1, -.3]); k.poly('lead', [[-1.5, RIDGE, S3[3]], [11, RIDGE, S3[3]], [-1.5, IN, 36]], [0, 1, -.3]);
    // West front on the lane and the slope behind it.
    k.wall('stone', [-44.3, S1[2]], [-44.3, 15.5], F, EAVE, [...bays(6, 8, 38, win(0, 1.4, F, 3.8)), win(5, 1.9, 7.4, 11.4), win(21, 1.7, 8.4, 11.2)], { left: true });
    mansard([-44.3, S1[2]], [-44.3, 15.5], [-38.7, S1[3]], [-38.7, 15.5], [...range(4, 8.2, 17.4), ...range(4, 24, 33.2)], [[1.9], [20.8], [38.6]]);
    k.poly('lead', [[-38.7, RIDGE, 15.5], [-38.7, RIDGE, S1[3]], [-21.5, IN, 36], [-21.5, IN, 15.5]], [.3, 1, 0]);
    k.poly('stone', [[-44.3, F, 15.5], [-21.5, F, 15.5], [-21.5, IN, 15.5], [-38.7, RIDGE, 15.5], [-44.3, EAVE, 15.5]], [0, 0, -1], [[0, 1, 2], [0, 2, 4], [4, 2, 3]]);
    // Terrace and skylight in the middle.
    k.flat('slab', rect(19.5, 20.5, -11.75, 25.75), TERRACE); q('stone', [-21.5, TERRACE, 15.5], [-21.5, TERRACE, 36], [-21.5, IN, 36], [-21.5, IN, 15.5], [1, 0, 0]); q('stone', [-2, TERRACE, 15.5], [-2, TERRACE, 36], [-2, IN, 36], [-2, IN, 15.5], [-1, 0, 0]); q('stone', [-21.5, TERRACE, 36], [-2, TERRACE, 36], [-2, IN, 36], [-21.5, IN, 36], [0, 0, -1]);
    { const [x0, x1, z0, z1] = [-20.9, -2.6, 25.5, 34], y = [15.3, 14.7]; q('skylight', [x0, y[0], z0], [x1, y[0], z0], [x1, y[1], z1], [x0, y[1], z1], [0, 1, 0]); q('glass', [x0, TERRACE, z0], [x1, TERRACE, z0], [x1, y[0], z0], [x0, y[0], z0], [0, 0, -1]); q('glass', [x0, TERRACE, z1], [x1, TERRACE, z1], [x1, y[1], z1], [x0, y[1], z1], [0, 0, 1]); for (const [x, s] of [[x0, -1], [x1, 1]]) q('glass', [x, TERRACE, z0], [x, TERRACE, z1], [x, y[1], z1], [x, y[0], z0], [s, 0, 0]); if (near) for (let i = 0; i <= 3; i++) { const x = x0 + (x1 - x0) * i / 3; k.block('trim', [x, 15.12, (z0 + z1) / 2], [.25, .5, z1 - z0 + .2]); } }
    // Slope up to the high east part, its flat roof, and the raised roof falling away from the tower.
    k.poly('lead', [[-2, IN, 15.5], [11, RIDGE, 15.5], [11, RIDGE, S3[3]], [-2, IN, 36]], [-.3, 1, 0]);
    k.poly('stone', [[-2, F, 15.5], [11, F, 15.5], [11, RIDGE, 15.5], [-2, IN, 15.5]], [0, 0, -1]);
    const top = (z) => 24.4 - (z - 17) * .408, C = [24.1, 24, top(24)], P = [16, 17], E = [31.6, 30.5];
    k.poly('flat', [[11, RIDGE, 29.5], [26.2, RIDGE, 29.5], [26.2, RIDGE, S4[3]], [11, RIDGE, S4[3]]], [0, 1, 0]);
    k.poly('copper', [[11, top(17), 17], [P[0], top(17), 17], [C[0], C[2], C[1]], [26.2, RIDGE, 29.5], [11, RIDGE, 29.5]], [0, 1, .3], [[0, 1, 2], [0, 2, 3], [0, 3, 4]]);
    k.poly('stone', [[11, 13, 17], [11, 13, 29.5], [11, RIDGE, 29.5], [11, top(17), 17]], [-1, 0, 0]); k.quad('stone', [11, F, 17], [16, F, 17], [16, top(17), 17], [11, top(17), 17], [0, 0, -1]);
    { // Long slanting wall towards the river, with its five big windows.
      const L = Math.hypot(E[0] - P[0], E[1] - P[1]), at = Math.hypot(C[0] - P[0], C[1] - P[1]);
      k.wall('stone', P, E, F, EAVE, bays(5, 2.4, 19.8, win(0, 2.6, 5.4, 9.1)), { left: true, top: [[L, EAVE], [at, C[2]], [0, top(17)]] });
    }
    const L4 = S4[2] - E[1]; k.wall('stone', E, [31.6, S4[2]], F, EAVE, [win(3.4, 2.7, .7, 6, { depth: 2.4, keepDepth: true, glass: 'stone' }), win(8.4, 2.7, 7.4, 11.6), win(L4 - 1.9, 2, F, 5, { depth: 1.8, keepDepth: true })], { left: true });
    k.poly('copper', [[31.6, EAVE, 30.5], [31.6, EAVE, S4[2]], [26.2, RIDGE, S4[3]], [26.2, RIDGE, 29.5], [C[0], C[2], C[1]]], [1, 1, 0], [[0, 1, 2], [0, 2, 3], [0, 3, 4]]);
    k.within({ x: 31.6, z: E[1], r: Math.PI / 2 }, () => { const D = 5.4, H = RIDGE - EAVE; for (const u of range(4, 5.6, 14.6)) gable(u, 1.7, 2.5, D, H); for (const u of [2, L4 - 1.9]) gable(u, 3.4, 7.1, D, H, true); if (near) k.block('bronze', [L4 / 2, EAVE - .2, -.12], [L4, .5, .24], { skip: 's' }); });

    // ---- Bell tower: stone bands and glazed lanterns in turn, a cut pyramid on top.
    { const c = [11.6, 15.4], w = 6.2, d = 5.8, r = rect(w, d, ...c), tiers = [[F, 6.5, 0], [6.5, 9.3, 1], [9.3, 10.9, 0], [10.9, 15.2, 1], [15.2, 17.6, 0], [17.6, 23.2, 1], [23.2, 24.9, 0], [24.9, 30, 1]];
      for (const [y0, y1, g] of tiers) { k.walls(g ? 'glass' : 'stone', r, y0, y1); if (g && near) { for (const [x, z] of r) k.block('frame', [x, (y0 + y1) / 2, z], [.45, y1 - y0, .45]); for (const s of [-1, 1]) for (const f of [-1 / 6, 1 / 6]) { k.block('frame', [c[0] + f * w, (y0 + y1) / 2, c[1] + s * d / 2], [.16, y1 - y0, .24]); k.block('frame', [c[0] + s * w / 2, (y0 + y1) / 2, c[1] + f * d], [.24, y1 - y0, .16]); } k.band('frame', r, (y0 + y1) / 2 - .08, (y0 + y1) / 2 + .08, .12); } }
      k.band('bronze', r, 30, 30.6, .3, { lid: true, under: true });
      const lo = rect(w - .5, d - .5, ...c), hi = rect(3.1, 2.9, ...c); k.loft('glass', lo, 30.6, hi, 36.1); k.block('bronze', [c[0], 36.4, c[1]], [3.7, .6, 3.5], { skip: '' });
      if (near) { const p = (a, y) => [a[0], y, a[1]], mid = (a, b, f = .5) => a.map((v, i) => v + (b[i] - v) * f), bar = (a, b, t = .3) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz), out = [(a[0] + b[0]) / 2 - c[0], 0, (a[2] + b[2]) / 2 - c[1]], o = Math.hypot(...out), n = out.map((v) => v / o), s = [dy * n[2] - dz * n[1], dz * n[0] - dx * n[2], dx * n[1] - dy * n[0]].map((v) => v / l * t / 2), P0 = (v, i, j) => v.map((e, m) => e + s[m] * i + n[m] * j); q('frame', P0(a, -1, .16), P0(a, 1, .16), P0(b, 1, .16), P0(b, -1, .16), n); for (const i of [-1, 1]) q('frame', P0(a, i, -.05), P0(a, i, .16), P0(b, i, .16), P0(b, i, -.05), s.map((v) => v * i)); };
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, a = p(lo[i], 30.6), b = p(lo[j], 30.6), e = p(hi[i], 36.1), f = p(hi[j], 36.1), m = mid(a, b), h = mid(e, f); bar(a, e, .4); bar(b, f, .4); bar(mid(a, e), mid(b, f), .16); bar(m, mid(a, e), .16); bar(m, mid(b, f), .16); bar(mid(a, e), h, .16); bar(mid(b, f), h, .16); } }
    }

    // ---- North block.
    const [N1, N2, N3] = NORTH;
    NORTH.forEach(([x0, x1, z, r], i) => {
      const L = x1 - x0; k.wall('stone', [x0, z], [x1, z], F, EAVE, [win(L * .25, 1.5, F, 3.9), win(L * .62, 1.8, 7.4, 11), win(L * .8, 1.4, F, 3.4)]);
      mansard([x0, z], [x1, z], i ? [x0, r] : [-21.8, r], i === 2 ? [25, r] : [x1, r], range(4, i ? 4.8 : 5, i === 2 ? L - 6.6 : L - 2.2), i === 2 ? [[1.9], [L - 1.9]] : [[1.9]]);
      if (i) { const p = NORTH[i - 1]; k.wall('stone', [x0, p[2]], [x0, z], F, EAVE); k.poly('bronze', [[x0, EAVE, z], [x0, RIDGE, r], [x0, COURT, -36], [x0, EAVE, -36]], [-1, 0, 0]); k.poly('bronze', [[x0, EAVE, p[2]], [x0, RIDGE, p[3]], [x0, COURT, -36], [x0, EAVE, -36]], [1, 0, 0]); }
    });
    k.poly('lead', [[-21.8, RIDGE, N1[3]], [-8, RIDGE, N1[3]], [-8, COURT, -36]], [0, 1, .3]); q('lead', [-8, RIDGE, N2[3]], [11, RIDGE, N2[3]], [11, COURT, -36], [-8, COURT, -36], [0, 1, .3]); k.poly('lead', [[11, RIDGE, N3[3]], [25, RIDGE, N3[3]], [11, COURT, -36]], [0, 1, .3]);
    const SE = -18; k.poly('lead', [[-21.8, RIDGE, N1[3]], [-21.8, RIDGE, SE], [-8, COURT, SE], [-8, COURT, -36]], [.3, 1, 0]); k.poly('lead', [[25, RIDGE, N3[3]], [25, RIDGE, SE], [11, COURT, SE], [11, COURT, -36]], [-.3, 1, 0]);
    const east = SE - N3[2]; k.wall('stone', [29.2, N3[2]], [29.2, SE], F, EAVE, [win(3, 1.9, 7.2, 10.8), win(8.6, 7.4, .2, 4.8, { depth: 1.2, keepDepth: true }), win(18, 5, .8, 4.6), win(27, 1.9, 7.2, 10.8), win(33.4, 1.8, F, 4)], { left: true });
    mansard([29.2, N3[2]], [29.2, SE], [25, N3[3]], [25, SE], [...range(4, 5.6, 14.8), ...range(4, 22, 31.2)], [[1.9], [18.4], [east - 1.9]]);
    k.wall('stone', [-26.3, SE], [-26.3, N1[2]], 5, EAVE); mansard([-26.3, SE], [-26.3, N1[2]], [-21.8, SE], [-21.8, N1[3]], [...range(3, 5.4, 12), ...range(4, 19.4, 29.4)], [[1.9], [15.7]]);
    k.poly('stone', [[-26.3, F, SE], [-8, F, SE], [-8, COURT, SE], [-21.8, RIDGE, SE], [-26.3, EAVE, SE]], [0, 0, 1], [[0, 1, 2], [0, 2, 4], [4, 2, 3]]); k.poly('stone', [[11, F, SE], [29.2, F, SE], [29.2, EAVE, SE], [25, RIDGE, SE], [11, COURT, SE]], [0, 0, 1], [[0, 1, 2], [0, 2, 4], [4, 2, 3]]);
    // Roof garden, open to the terrace.
    k.flat('slab', rect(19, 18, 1.5, -27), TERRACE); for (const [a, b, h] of [[[-8, -36], [-8, SE], [1, 0, 0]], [[11, -36], [11, SE], [-1, 0, 0]], [[-8, -36], [11, -36], [0, 0, 1]]]) q('glass', [a[0], TERRACE, a[1]], [b[0], TERRACE, b[1]], [b[0], COURT, b[1]], [a[0], COURT, a[1]], h);
    if (near) for (const x of [-1, 5.2]) k.block('green', [x, TERRACE + .4, -31], [2.4, .8, 8]);

    // ---- Terraces: the upper square, the stairs down to the street, and the sloping glass between them.
    k.flat('slab', [[-13, SE], [-1, SE], [-1, 15.5], [-13, 15.5]], TERRACE); k.wall('trim', [-13, 15.5], [-13, SE], F, TERRACE);
    stairs('slab', -1, 10, -5.5, 12.5, TERRACE, LANDING, 12); q('glass', [-1, TERRACE, SE], [10, LANDING + .4, SE], [10, LANDING + .4, -5.5], [-1, TERRACE, -5.5], [1, 1, 0]); k.quad('trim', [10, LANDING, SE], [10, LANDING, -5.5], [10, LANDING + .4, -5.5], [10, LANDING + .4, SE], [1, 0, 0]); parapet(-5.5, -1, 10, TERRACE, LANDING);
    q('stone', [-8, F, SE], [11, F, SE], [11, TERRACE, SE], [-8, TERRACE, SE], [0, 0, 1]); // the north block's own wall under the roof garden
    k.poly('trim', [[-1, F, 12.5], [8.5, F, 12.5], [8.5, LANDING + .8, 12.5], [-1, TERRACE, 12.5]], [0, 0, 1]); k.quad('trim', [-1, F, 12.5], [-1, F, 15.5], [-1, TERRACE, 15.5], [-1, TERRACE, 12.5], [1, 0, 0]);
    k.flat('slab', [[10, SE], [13.4, SE], [13.4, 12.5], [10, 12.5]], LANDING);
    // Flight beside the tower, entrance canopy, second flight, planters and the north skylight.
    k.quad('trim', [13.4, F, 12.5], [13.4, F, 17], [13.4, LANDING, 17], [13.4, LANDING, 12.5], [1, 0, 0]);
    stairs('slab', 13.4, 24.2, 9, 12.5, LANDING, 0, 14); parapet(12.3, 13.4, 24.2, LANDING, 0, .4, .5); parapet(9, 13.4, 24.2, LANDING, 0);
    q('glass', [13.4, 7.3, .2], [22.6, 3.6, .2], [22.6, 3.6, 8.75], [13.4, 7.3, 8.75], [1, 1, 0]); q('glass', [13.4, LANDING, .2], [13.4, LANDING, 8.75], [13.4, 7.3, 8.75], [13.4, 7.3, .2], [-1, 0, 0]); k.block('bronze', [22.7, 3.45, 4.5], [1.2, .5, 8.5], { skip: '' }); if (near) for (let i = 1; i < 6; i++) { const z = .2 + i * 1.425; q('frame', [13.4, 7.42, z - .07], [22.2, 3.88, z - .07], [22.2, 3.88, z + .07], [13.4, 7.42, z + .07], [1, 1, 0]); }
    k.wall('stone', [21.4, 0], [21.4, 9], F, 3.3, bays(4, .8, 8.2, win(0, 1.5, F, 2.6, { depth: .25 }))); parapet(0, 13.4, 24.2, LANDING, 0);
    stairs('slab', 13.4, 24.2, -3.6, 0, LANDING, 0, 14); parapet(-3.8, 13.4, 24.2, LANDING, 0, .6);
    if (near) for (let i = 0; i < 5; i++) k.block('green', [14.8 + i * 2, LANDING - .1 - i * 1.22, -5.2], [1.8, 1.5, 1.8], { skip: '' });
    stairs('trim', 13.4, 24.2, -6.3, -4.1, LANDING - .3, .2, near ? 6 : 1); cheek(-6.3, 13.4, 24.2, LANDING - .3, .2, -1); q('trim', [24.2, F, -6.3], [24.2, F, -4.1], [24.2, .2, -4.1], [24.2, .2, -6.3], [1, 0, 0]);
    q('glass', [13.4, 7, SE], [29.2, 7, SE], [29.2, 3.4, -6.3], [13.4, 3.4, -6.3], [0, 1, 1]); k.quad('trim', [13.4, F, -6.3], [29.2, F, -6.3], [29.2, 3.4, -6.3], [13.4, 3.4, -6.3], [0, 0, 1]); k.poly('trim', [[13.4, 3.4, -6.3], [13.4, LANDING, -7.6], [13.4, LANDING, SE], [13.4, 7, SE]], [-1, 0, 0]);
    k.poly('trim', [[29.2, F, SE], [29.2, F, -6.3], [29.2, 3.4, -6.3], [29.2, 7, SE]], [1, 0, 0]); if (near) for (let i = 1; i < 8; i++) { const x = 13.4 + i * 1.975; q('frame', [x - .08, 7.12, SE], [x + .08, 7.12, SE], [x + .08, 3.52, -6.3], [x - .08, 3.52, -6.3], [0, 1, 1]); }

    // ---- Lane side: glazed hall with its copper-red roof, the low vaulted house, the old merchant's house and the bank house.
    { const [x0, xm, x1, z0, z1] = [-24.5, -17, -13, SE, 6]; q('red', [x0, 5.5, z0], [xm, 5.9, z0], [xm, 5.9, z1], [x0, 5.5, z1], [0, 1, 0]); q('glass', [xm, 5.9, z0], [x1, TERRACE, z0], [x1, TERRACE, z1], [xm, 5.9, z1], [-1, 1, 0]); k.wall('glass', [x0, z1], [x0, z0], F, 5.5); k.poly('trim', [[xm, 5.9, z1], [x1, 5.9, z1], [x1, TERRACE, z1]], [0, 0, 1]); if (near) for (let i = 1; i < 6; i++) k.block('trim', [(x0 + xm) / 2, 5.85, z0 + i * 4], [7.4, .3, .25]); }
    k.flat('slab', rect(6.5, 27, -27.75, -7.5), .4); // paved court between the hall and the old house
    k.wall('stone', [-31, 6], [-24.5, 6], F, 6.4, [win(3.2, 2.6, F, 3, { arch: true })]); k.wall('stone', [-44.3, 15.5], [-44.3, 6], F, 6.4); k.flat('flat', [[-44.3, 6], [-13, 6], [-13, 15.5], [-44.3, 15.5]], 6.4); q('stone', [-24.5, 5.4, 6], [-13, 5.4, 6], [-13, 6.4, 6], [-24.5, 6.4, 6], [0, 0, -1]);
    { const [x0, x1, z0, z1] = [-46.4, -31, -21, 6], xm = (x0 + x1) / 2, e = 12.4, r = 18.9, W = x1 - x0, face = [...bays(6, 1.5, 25.5, win(0, 1.2, 1.4, 3.6)), ...bays(6, 1.5, 25.5, win(0, 1.2, 5, 7.2)), ...bays(6, 1.5, 25.5, win(0, 1.2, 8.6, 10.8))];
      k.wall('rubble', [x0, z1], [x0, z0], F, e, face); k.wall('rubble', [x1, z0], [x1, z1], F, e, face); k.wall('rubble', [x1, z1], [x0, z1], F, e, [], { top: [[W, e], [W / 2, r], [0, e]] }); k.wall('rubble', [x0, z0], [x1, z0], F, e, [], { top: [[W, e], [W / 2, r], [0, e]] });
      k.within({ x: xm, z: (z0 + z1) / 2, r: Math.PI / 2 }, () => { k.roof('slate', z1 - z0, W + .6, e - .1, r - e + .15); for (const s of [0, Math.PI]) k.within({ r: s }, () => { for (const u of range(6, -10, 10)) { k.block('trim', [u, 14.6, -4.9], [1.5, 2, 2.6], { skip: 'bs' }); if (near) k.quad('glass', [u - .5, 13.9, -6.32], [u + .5, 13.9, -6.32], [u + .5, 15.3, -6.32], [u - .5, 15.3, -6.32], [0, 0, -1]); } }); for (const s of [-1, 1]) k.block('rubble', [s * 12.7, 19, 0], [1.4, 3, 3]); }); }
    { const [x0, x1, z0, z1] = [-46.8, -26.4, -57, -21], e = 12.8, t = 17.2, i = 3.6, a = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], b = [[x0 + i, z0 + i], [x1 - i, z0 + i], [x1 - i, z1], [x0 + i, z1]], rows = (n, L, w = 1.3) => [[1.2, 3.8], [5.2, 7.6], [9, 11.2]].flatMap(([p, q0]) => bays(n, 1, L - 1, win(0, w, p, q0, { depth: .3 })));
      k.wall('rubble', a[0], a[1], F, e, rows(6, x1 - x0)); k.wall('rubble', a[3], a[0], F, e, rows(10, z1 - z0)); k.wall('rubble', a[2], a[3], F, e); k.wall('rubble', a[1], [x1, N1[2]], F, e);
      for (const [p, h] of [[0, [0, 1, -1]], [1, [1, 1, 0]], [3, [-1, 1, 0]]]) { const j = (p + 1) % 4; q('copper', [a[p][0], e, a[p][1]], [a[j][0], e, a[j][1]], [b[j][0], t, b[j][1]], [b[p][0], t, b[p][1]], h); } k.flat('copper', b, t); k.poly('rubble', [[x0, e, z1], [x1, e, z1], [b[2][0], t, z1], [b[3][0], t, z1]], [0, 0, 1]);
      k.within({ x: x0, z: -47, r: -Math.PI / 2 }, () => { const w = 6, h = 6.4; k.poly('rubble', [[-w / 2, e, -.15], [w / 2, e, -.15], [0, e + h, -.15]], [0, 0, -1]); for (const s of [-1, 1]) k.poly('copper', [[s * w / 2, e, -.15], [0, e + h, -.15], [0, e + h, 5.2], [s * .95, t, 5.2]], [s, 1, 0]); }); if (near) k.block('trim', [-37, t + .5, -33], [3.4, 1, 9]); }
  });
  return k.finish();
}
