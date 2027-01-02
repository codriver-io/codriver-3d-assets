// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, classic, rect, outward } from './gare-de-rennes-parts.js';
import { SPEC, PALETTES } from './config.js';

const DEG = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t;
const at = (T, x) => { for (let i = 1; i < T.length; i++) if (x <= T[i][0] || i === T.length - 1) return mix(T[i - 1][1], T[i][1], Math.min(1, Math.max(0, (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])))); };
const table = (xs, vs) => vs.map((v, i) => [xs[i], v]);
const X = [-66, -58, -50, -42, -34, -26, -18, -10, -2, 6, 14, 22, 30, 38, 46, 54, 62, 65.5];
// Four overlapping cushions: plan line of the leading edge and level of the crown, west to east.
const CUSHIONS = [
  { x0: -22, x1: 65.2, z: [-19, -19, -19, -19, -19, -19.4, -20.4, -21.8, -21.8, -21, -20.6, -20.6, -20.6, -20.4, -20, -18.4, -13.5, -9], y: [11.2, 11.2, 11.2, 11.2, 11.2, 11.2, 11.3, 11.3, 11.3, 11.6, 12.1, 12.2, 12.1, 11.8, 11.6, 11.5, 11.6, 11.7] },
  { x0: -65, x1: 65.5, z: [.6, -5, -11.6, -13.6, -14.2, -15, -16.6, -16, -15.4, -14.4, -13.4, -12.6, -12.4, -12, -11.8, -11.4, -9.6, -7], y: [14.4, 14.3, 14, 13.9, 14.1, 14.4, 15, 15.2, 14.9, 14.6, 14.6, 14.5, 14.5, 14.3, 14.2, 13.5, 13, 13] },
  { x0: -65.6, x1: 65.5, z: [1.2, -3.6, -8, -9.2, -9.4, -9.6, -10.2, -9.4, -8.8, -8.4, -8, -7.8, -7.6, -7.6, -7.6, -7.4, -6.4, -4.6], y: [15.4, 15.7, 15.9, 16, 15.7, 15.7, 16.2, 16.7, 16.8, 16.7, 16.5, 16.3, 16.2, 16.2, 16.2, 15.6, 14.8, 14.6] },
  { x0: -66, x1: 65.5, z: [1.8, -2, -3.8, -4.4, -5, -6.2, -6.4, -5.6, -6.4, -6.4, -5.8, -5.6, -5, -4.8, -4.8, -4.4, -3.4, -2], y: [16.4, 16.9, 17.5, 17.9, 18.2, 18.4, 18.7, 19.1, 19.2, 18.9, 18.7, 18.7, 18.7, 18.8, 18.6, 17.8, 16.8, 16.2] },
].map((c, i) => ({ ...c, i, Z: table(X, c.z), Y: table(X, c.y) }));
export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: {}, far: { frame: 'white', mast: 'glass', concrete: 'paving' } }), { near } = k, q = classic(k, { trim: 'white' });
  k.within({ r: -12 * DEG }, () => {
    // Parvis: a planted hill climbing from the street to the station floor, cut by the metro entrance.
    const GX = [-62, -50, -38, -28, -21, -5, 0, 14, 28, 42, 50], GZ = [-79, -68, -60, -50, -42, -34, -24], GY = [
      [.1, .1, .1, .1, .1, .1, .2, .5, .2, .1, .1], [.1, .3, .3, .4, 1.4, 1.4, 1.1, 1.6, 1.5, .1, .1], [.6, 2.2, 2.3, 2.4, 3, 3, 2.1, 2.5, 2.8, 2, .1], [3.2, 4.3, 4.8, 5, 5.3, 4.8, 3, 3.2, 3.6, 3, .1], [5.2, 6.1, 6.4, 6.4, 6.2, 5.6, 4.6, 4.3, 4.1, 3.1, .4], [6.7, 7.2, 7.2, 6.9, 6.3, 5.6, 5.2, 5, 4.2, 3.3, .8], [7.4, 7.4, 7.3, 7.1, 6.8, 6.6, 6.4, 6, 5.7, 5, 2.4]];
    for (let j = 0; j < GZ.length - 1; j++) for (let i = 0; i < GX.length - 1; i++) {
      const cut = i === 4 && j < 4, g = (a, b) => [GX[a], GY[b][a], GZ[b]], grass = (i > 0 && i < 4 && j > 0 && j < 4) || (i === 5 && j > 0 && j < 5) || (i > 7 && j > 0 && j < 5) || (i > 1 && i < 5 && j === 4);
      if (cut) { k.quad('paving', [GX[4], .12, GZ[j]], [GX[5], .12, GZ[j]], [GX[5], .12, GZ[j + 1]], [GX[4], .12, GZ[j + 1]], [0, 1, 0]); continue; }
      for (const t of [[g(i, j), g(i + 1, j), g(i + 1, j + 1)], [g(i, j), g(i + 1, j + 1), g(i, j + 1)]]) k.poly(grass ? 'grass' : 'paving', t, [0, 1, 0]);
    }
    const side = (pts, hint) => { for (let i = 0; i < pts.length - 1; i++) k.quad('concrete', [pts[i][0], 0, pts[i][2]], [pts[i + 1][0], 0, pts[i + 1][2]], pts[i + 1], pts[i], hint); }, col = (i) => GZ.map((z, j) => [GX[i], GY[j][i], z]);
    side(col(0), [-1, 0, 0]); side(col(10), [1, 0, 0]); side(GX.map((x, i) => [x, GY[0][i], GZ[0]]), [0, 0, -1]);
    // Metro and lower-hall entrance: raking concrete frame round a dark glazed mouth.
    for (const [x, h] of [[-21, 1], [-5, -1]]) { const xi = x + h * .6; k.poly('concrete', [[x, 0, -79], [x, .3, -79], [x, 1.7, -68], [x, 6.4, -46], [x, 0, -46]].map(([a, b, c]) => [xi, b, c]), [h, 0, 0]); k.poly('concrete', [[x, 0, -79], [x, .3, -79], [x, 1.7, -68], [x, 6.4, -46], [x, 0, -46]], [-h, 0, 0]); k.quad('concrete', [x, 1.7, -68], [xi, 1.7, -68], [xi, 6.4, -46], [x, 6.4, -46], [0, 1, -.2]); k.quad('concrete', [x, .3, -79], [xi, .3, -79], [xi, 1.7, -68], [x, 1.7, -68], [0, 1, -.1]); k.quad('concrete', [x, 0, -79], [xi, 0, -79], [xi, .3, -79], [x, .3, -79], [0, 0, -1]); }
    k.quad('glass', [-20.4, .1, -46], [-5.6, .1, -46], [-5.6, 5.2, -46], [-20.4, 5.2, -46], [0, 0, -1]); k.block('concrete', [-13, 5.85, -46.4], [16.4, 1.1, 9.4], { skip: '' }); if (near) for (let i = 1; i < 6; i++) k.block('frame', [-20.4 + i * 2.47, 2.65, -46.1], [.16, 5.1, .16], { skip: 'bts' });
    // Zigzag masts of the square.
    if (near) for (const [x, z, s] of [[-56, -44, 1], [-46, -62, -1], [-40, -36, 1], [-30, -70, 1], [-12, -30, -1], [4, -36, 1], [18, -28, -1], [30, -40, 1], [38, -62, -1], [46, -34, 1]]) { const y = 0, h = Math.max(1, at(table(GX, GY[Math.min(6, Math.max(0, GZ.findIndex((v) => v >= z)))]), x)); k.block('mast', [x, y + h / 2 + 4.6, z], [.34, 9.2 + h, .34], { skip: 'b' }); const T = h + 9.2; q.beam('mast', [x, T, z], [x + s * 1.7, T + 1.3, z], .34, .34, { ends: true }); q.beam('mast', [x + s * 1.7, T + 1.3, z], [x + s * .2, T + 3.1, z], .34, .34, { ends: true }); }

    // Cushioned hall roof: each lens rests behind the crown of the one below, with dark glazing in the gaps.
    const step = near ? 3.3 : 9;
    CUSHIONS.forEach((c) => {
      const n = Math.round((c.x1 - c.x0) / step), next = CUSHIONS[c.i + 1], xs = Array.from({ length: n + 1 }, (_, i) => mix(c.x0, c.x1, i / n));
      const wave = (x) => .38 * Math.sin((x + 20 * c.i) / 9.5), prof = (x) => {
        const e = Math.min(1, Math.sqrt(Math.min(x - c.x0, c.x1 - x) / 7) + .06), z = at(c.Z, x), lens = Math.abs(Math.sin(Math.PI * ((x - c.x0) / 33 + c.i * .37))) ** .6, top = at(c.Y, x) + wave(x) * .5 + lens * .35 - .2, h = (1.5 + 1.6 * lens) * e, back = Math.max(z + 2.4, next ? at(next.Z, x) + 1.7 : 3.4), B = [];
        for (const [f, g] of near ? [[.55, 0], [.12, .22], [0, .48], [.2, .74], [.8, .92], [1.9, 1]] : [[.55, 0], [0, .45], [1.4, 1]]) B.push([x, top - h + h * g, z + f * (.4 + .6 * e)]); B.push([x, top - .05, back]); return B; };
      const P = xs.map(prof), m = P[0].length, nrm = (i, j) => { const a = P[Math.max(0, i - 1)][j], b = P[Math.min(n, i + 1)][j], u = P[i][Math.max(0, j - 1)], v = P[i][Math.min(m - 1, j + 1)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [v[0] - u[0], v[1] - u[1], v[2] - u[2]], r = [w[1] * d[2] - w[2] * d[1], w[2] * d[0] - w[0] * d[2], w[0] * d[1] - w[1] * d[0]]; return r; };
      const s0 = nrm(Math.floor(n / 2), m - 1)[1] < 0 ? -1 : 1, N = (i, j) => nrm(i, j).map((v) => v * s0);
      for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) k.smooth('etfe', [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]], [N(i, j), N(i + 1, j), N(i + 1, j + 1), N(i, j + 1)]);
      for (let i = 0; i < n; i++) { const a = P[i], b = P[i + 1]; k.quad('white', a[0], b[0], [b[0][0], b[0][1], b[0][2] + .7], [a[0][0], a[0][1], a[0][2] + .7], [0, -1, 0]);
        const foot = (x) => (c.i === 0 || (c.i === 1 && x < -19) ? .2 : at(CUSHIONS[c.i - 1].Y, x) - .5), w = (p) => p[0][2] + .6, f = Math.min(foot(a[0][0]), foot(b[0][0])); if (a[0][1] > f || b[0][1] > f) k.quad('glass', [a[0][0], f, w(a)], [b[0][0], f, w(b)], [b[0][0], b[0][1], w(b)], [a[0][0], a[0][1], w(a)], [0, 0, -1]);
        if (!near && a[0][1] - foot(a[0][0]) > .6) for (const p of [a, [mix(a[0][0], b[0][0], .5), mix(a[0][1], b[0][1], .5), mix(a[0][2], b[0][2], .5)]].map((v) => (Array.isArray(v[0]) ? v[0] : v))) k.block('frame', [p[0], (p[1] + foot(p[0])) / 2, p[2] + .45], [.4, p[1] - foot(p[0]), .3], { skip: 'bts' });
        if (near) { const y1 = a[0][1]; if (y1 - foot(a[0][0]) > .3) k.block('frame', [a[0][0], (y1 + foot(a[0][0])) / 2, w(a) - .08], [.16, y1 - foot(a[0][0]), .16], { skip: 'bts' }); if (i) k.quad('white', [a[3][0] - .09, a[3][1] + .06, a[3][2] - .04], [a[3][0] + .09, a[3][1] + .06, a[3][2] - .04], [a[6][0] + .09, a[6][1] + .1, a[6][2]], [a[6][0] - .09, a[6][1] + .1, a[6][2]], [0, 1, -.3]); } }
      for (const [r, d] of [[P[0], -1], [P[n], 1]]) k.poly('etfe', r, [d, 0, 0]);
    });
    // Glazed ends of the hall and its south side over the tracks.
    k.quad('pane', [-65.2, .2, .9], [-65.2, .2, 2.6], [-65.2, 15, 2.6], [-65.2, 14.4, .9], [-1, 0, 0]);
    const E = 64.6; k.quad('glass', [E, .3, -7.4], [E, .3, 4], [E, 15.4, 4], [E, 11, -7.4], [1, 0, 0]); k.quad('glass', [31, .3, 4], [E, .3, 4], [E, 15.6, 4], [31, 18, 4], [0, 0, 1]); k.quad('white', [-66, 14.6, 3.4], [31, 14.6, 3.4], [31, 18.6, 3.4], [-66, 16.3, 3.4], [0, 0, 1]);
    for (let i = 0; i < CUSHIONS[3].Y.length - 1; i++) { const [a, p] = CUSHIONS[3].Y[i], [b, r] = CUSHIONS[3].Y[i + 1]; if (b <= 30 || a >= 30) k.quad('etfe', [a, a < 30 ? 14.6 : 15.4, 3.6], [b, a < 30 ? 14.6 : 15.4, 3.6], [b, r - .2, 3.35], [a, p - .2, 3.35], [0, 0, 1]); }
    // Flat southern roof on a diagonal glazed edge above the platforms, with four long vaulted rooflights.
    const R = outward([[-66, 2.6], [31, 2.6], [31, 7], [14.1, 23.4], [-1.9, 38.9], [-19.3, 55.6], [-28.5, 64.6], [-28.7, 72], [-42, 76.6], [-64.2, 76.6], [-65.4, 71], [-66.6, 58], [-66.4, 41]]), inner = 14.9;
    k.flat('roof', R, inner); k.walls('white', R, inner - 1.1, inner, null, { keep: true }); R.forEach((p, i) => { const c = R[(i + 1) % R.length]; if (p[1] < 3 && c[1] < 3) return; const over = p[0] > -30 && c[0] > -30, y0 = over ? 6.4 : .2, L = Math.hypot(c[0] - p[0], c[1] - p[1]); k.wall('pane', p, c, y0, inner - 1.1); if (!over) q.along(p, c, (l) => { for (const y of [5, 9.6]) k.block('white', [l / 2, y, -.16], [l, near ? .5 : .9, near ? .3 : .55], { skip: 'sew' }); }); q.along(p, c, () => { const m = Math.max(1, Math.round(L / (near ? 4 : 8))); if (over) k.block('white', [L / 2, 6.3, -.15], [L, .9, .5], { skip: 'ew' }); for (let j = 0; j < m; j++) { const u = (j + .5) * L / m; k.block('frame', [u, (y0 + inner - 1.1) / 2, -.1], [near ? .18 : .45, inner - 1.1 - y0, near ? .2 : .5], { skip: 'bts' }); if (over && (j % (near ? 3 : 2) === 1)) k.block('white', [u, 3, .5], [.8, 6, .8], { skip: 'bt' }); } }); });
    k.flat('white', outward([[-30, 3], [31, 3], [31, 7], [14.1, 23.4], [-1.9, 38.9], [-19.3, 55.6], [-28.5, 64.6], [-30, 64.6]]), 5.9, false);
    const vault = (x0, x1, z, w, h, y, mat = 'etfe') => { const lean = (v) => ((v - y) / h) * 3.4, n = near ? 8 : 4, V = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * i / n; return [z - w * Math.cos(t), y + h * Math.sin(t) ** .8]; }); for (let i = 0; i < n; i++) { const [za, ya] = V[i], [zb, yb] = V[i + 1], na = [0, (V[i][1] - y) / h + .05, (za - z) / w], nb = [0, (V[i + 1][1] - y) / h + .05, (zb - z) / w]; k.smooth(mat, [[x0 + lean(ya), ya, za], [x1 - lean(ya), ya, za], [x1 - lean(yb), yb, zb], [x0 + lean(yb), yb, zb]], [na, na, nb, nb]); } for (const [x, d] of [[x0, -1], [x1, 1]]) k.poly(mat, V.map(([a, b]) => [x - d * lean(b), b, a]), [d, .8, 0]); if (near) for (let x = x0 + 5; x < x1 - 2; x += 5) for (let i = 0; i < n; i++) k.quad('white', [x - .1, V[i][1] + .1, V[i][0]], [x + .1, V[i][1] + .1, V[i][0]], [x + .1, V[i + 1][1] + .1, V[i + 1][0]], [x - .1, V[i + 1][1] + .1, V[i + 1][0]], [0, V[i][1] - y + V[i + 1][1] - y + .1, V[i][0] + V[i + 1][0] - 2 * z]); };
    vault(-56, 19, 13.3, 3.2, 3.9, inner); vault(-55.5, 4, 28.5, 3.2, 3.9, inner); vault(-58, -12.5, 43.6, 3.2, 3.9, inner); vault(-58.5, -29, 58, 3.2, 3.9, inner); vault(-63.5, -43, 72.4, 4.2, 2.4, inner);
    if (near) for (const [x0, x1, z] of [[-58, 12, 21], [-60, -4, 36], [-60, -22, 51]]) for (let x = x0 + 4; x < x1; x += 9) k.block('white', [x, inner + .35, z], [6, .7, 1.4]);
  });
  return k.finish();
}
