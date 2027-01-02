// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, outward } from './gare-aix-en-provence-tgv-parts.js';
import { SPEC, PALETTES } from './config.js';

// Local frame: Z runs along the tracks (south positive), -X is the western forecourt side.
/** Top of the roof along the tracks, as measured: [z, height]. */
const ROOF = [[-84.6, 8.2], [-76, 9.1], [-62, 10.7], [-48, 12.7], [-34, 14.8], [-20, 17], [-13, 17.85], [-6, 18.35], [1, 18.5], [8, 18.2], [15, 17.6], [22, 16.7], [36, 14.5], [50, 12.35], [64, 10.5], [78, 8.9], [84, 8.3]];
const top = (z) => { for (let i = 1; i < ROOF.length; i++) if (z <= ROOF[i][0]) { const [a, b] = ROOF[i - 1], [c, d] = ROOF[i]; return b + (d - b) * (z - a) / (c - a); } return ROOF.at(-1)[1]; };

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { seam: 'roof', beam: 'soffit', mullion: 'steel', hood: 'steel' }, near: { hood: 'steel' } }), { near } = k, X0 = -31.2, X1 = 29.6, T = .75;
  const Zs = ROOF.map((r) => r[0]), UP = (a, b) => [0, 10, -(top(b) - top(a)) / (b - a) * 10];
  k.within({ x: SPEC.hall[0], z: SPEC.hall[1], r: SPEC.axisDeg * Math.PI / 180 }, () => {
    /** Strip lying on the curved roof between two x, raised by `up`. */
    const strip = (mat, x0, x1, up, z0 = Zs[0], z1 = Zs.at(-1), face = 1) => { const p = [z0, ...Zs.filter((z) => z > z0 + .1 && z < z1 - .1), z1]; for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], n = UP(a, b).map((v) => v * face); k.quad(mat, [x0, top(a) + up, a], [x1, top(a) + up, a], [x1, top(b) + up, b], [x0, top(b) + up, b], n); } };
    strip('roof', X0, X1, 0); strip('soffit', X0, X1, -T, Zs[0], Zs.at(-1), -1);
    for (const [x, s] of [[X0, -1], [X1, 1]]) for (let i = 1; i < Zs.length; i++) { const [a, b] = [Zs[i - 1], Zs[i]]; k.quad('edge', [x, top(a) - T, a], [x, top(b) - T, b], [x, top(b), b], [x, top(a), a], [s, 0, 0]); }
    for (const [z, s] of [[Zs[0], -1], [Zs.at(-1), 1]]) k.quad('edge', [X0, top(z) - T, z], [X1, top(z) - T, z], [X1, top(z), z], [X0, top(z), z], [0, 0, s]);
    // Standing seams, three expansion joints, two arched maintenance walks and the rows of smoke vents.
    if (near) { for (let x = X0 + 1.9; x < X1 - 1; x += 1.9) strip('seam', x - .16, x + .16, .1); for (const z of [-42.5, -1, 41.5]) strip('edge', X0, X1, .2, z - .22, z + .22); }
    for (const x of [X0 + 2.6, X1 - 2.6]) strip('edge', x - .35, x + .35, near ? .22 : .16);
    const vents = near ? [-24, -17.5, -11, -4.5, 2, 8.5, 15, 21.5] : [-20, -7, 6, 19]; for (let j = -6; j <= 6; j++) if (j && (near || j % 2)) for (const x of vents) k.block('hood', [x, top(j * 12.2) + .3, j * 12.2], near ? [1.5, .6, 1.2] : [2.4, .6, 1.8]);
    if (near) for (let z = -77; z <= 78; z += 7.05) k.block('beam', [(X0 + X1) / 2, top(z) - T - .45, z], [X1 - X0 - 2, .8, .4], { skip: 't' });

    // Western hall: bowed louvred front over a glazed base, glass towards the platforms.
    // The trunk road and the busway pass under both ends of the hall: its foot is open there.
    const GAP = [39.5, 61.5], HEAD = 5.9, under = (p, q) => { const z = Math.abs(p[1] + q[1]) / 2; return z > GAP[0] && z < GAP[1]; };
    const hall = outward(SPEC.bow).flatMap((a, i, r) => { const b = r[(i + 1) % r.length], on = [-61.5, -39.5, 39.5, 61.5].map((z) => (z - a[1]) / (b[1] - a[1])).filter((u) => u > .02 && u < .98).sort((u, v) => u - v); return [a, ...on.map((u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u])]; }), n = hall.length, y1 = (p) => top(p[1]) - T;
    const pane = (mat, a, b, ya, yb, za, zb, by = 0) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), h = [(b[1] - a[1]) / L, 0, -(b[0] - a[0]) / L], q = (p, y) => [p[0] + h[0] * by, y, p[1] + h[2] * by]; k.quad(mat, q(a, ya), q(b, yb), q(b, zb), q(a, za), h); };
    const cut = (a, b, m) => Array.from({ length: m + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / m, a[1] + (b[1] - a[1]) * i / m]);
    for (let i = 0; i < n; i++) {
      const a = hall[i], b = hall[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), bow = a[0] < -15 && b[0] < -15, m = bow ? 1 : Math.max(1, Math.round(L / 9)), p = cut(a, b, m);
      for (let j = 0; j < m; j++) {
        const [c, d] = [p[j], p[j + 1]], l = L / m;
        const foot = under(c, d) ? HEAD : 0; if (foot) pane('steel', c, d, foot, foot, foot + .5, foot + .5, .3);
        if (!bow) { pane('glass', c, d, foot, foot, y1(c), y1(d)); const w = near ? 3 : 1; for (let q = 0; q < w; q++) { const [e, f] = [cut(c, d, w)[q], cut(c, d, w)[q + 1]], g = cut(e, f, 14); pane('mullion', g[0], g[1], foot, foot, y1(g[0]), y1(g[1]), .12); } if (near) for (let y = foot ? 7.4 : 3; y < Math.min(y1(c), y1(d)) - .6; y += 3) pane('mullion', c, d, y, y, y + .2, y + .2, .14); continue; }
        // Bowed front: glass foot, then courses of pale panels that part around ribbon gaps.
        if (!foot) { pane('glass', c, d, 0, 0, 4.2, 4.2); pane('steel', c, d, 4, 4, 4.6, 4.6, .3); } pane('ribbon', c, d, foot || 4.2, foot || 4.2, y1(c), y1(d));
        const hi = (z) => y1([0, z]) - .3, sub = Math.max(1, Math.round(l / (near ? 3.2 : 6))), g = cut(c, d, sub), P = near ? .98 : 1.96, G = near ? 5 : 3;
        for (let q = 0; q < sub; q++) { const [e, f] = [g[q], g[q + 1]], le = hi(e[1]), lf = hi(f[1]); let r = 0; for (let y = 4.75; y + .15 < Math.max(le, lf); y += P, r++) { if (y < foot + .4) continue; const gap = r % G === G - 2, s = near ? .97 : .95, v = [e[0] + (f[0] - e[0]) * s, e[1] + (f[1] - e[1]) * s], h = gap ? P * .42 : P * .72, he = Math.max(y, Math.min(y + h, le)), hv = Math.max(y, Math.min(y + h, lf)); pane('panel', e, v, y, y, he, hv, .22); } }
      }
      if (bow && !under(a, b)) { const L2 = Math.hypot(b[0] - a[0], b[1] - a[1]), g = cut(a, b, Math.max(1, Math.round(L2 / (near ? 3.2 : 9)))); for (const p of g.slice(0, -1)) k.block('steel', [p[0] - .25, 2, p[1]], [near ? .18 : .4, 4, near ? .18 : .4], { skip: 'bt' }); }
    }

    for (const z of GAP.flatMap((v) => [-v, v])) { const x0 = Math.min(...hall.filter((p) => Math.abs(p[1] - z) < .01).map((p) => p[0])) + .1, x1 = -12.2, s = (Math.abs(z) < 50 ? 1 : -1) * Math.sign(z); k.quad('ribbon', [x0, 0, z], [x1, 0, z], [x1, HEAD, z], [x0, HEAD, z], [0, 0, s]); }
    for (const s of [-1, 1]) { const at = (z) => Math.min(...hall.filter((p) => Math.abs(p[1] - z) < .01).map((p) => p[0])) + .05; k.quad('soffit', [at(s * GAP[0]), HEAD, s * GAP[0]], [-12, HEAD, s * GAP[0]], [-12, HEAD, s * GAP[1]], [at(s * GAP[1]), HEAD, s * GAP[1]], [0, -1, 0]); }

    // Timber columns with branching steel struts carry the roof over the platforms.
    const post = (x, z) => { const h = top(z) - T - (near ? .8 : 0), y = Math.min(h * .52, 6.6), r = .48; k.lathe('wood', x, z, [[r, 0], [r, y]], near ? 8 : 5); k.block('steel', [x, y + .15, z], [1.2, .3, 1.2], { skip: near ? '' : 'b' }); if (!near) k.block('steel', [x, h - .25, z], [10, .5, .5], { skip: 't' });
      for (const [dx, dz] of near ? [[-4.5, -3.4], [4.5, -3.4], [-4.5, 3.4], [4.5, 3.4]] : [[-4.5, 0], [4.5, 0]]) { const tx = x + dx, tz = z + dz, ty = top(tz) - T, w = near ? .16 : .24; for (const [ax, az] of [[1, 0], [0, 1]]) for (const f of [-1, 1]) k.quad('steel', [x - ax * w, y, z - az * w], [x + ax * w, y, z + az * w], [tx + ax * w, ty, tz + az * w], [tx - ax * w, ty, tz - az * w], [az * f, 0, ax * f]); } };
    for (const x of [-9, 10.5, 24]) for (let z = -70.5; z <= 71; z += near ? 14.1 : 28.2) if (x !== 24 || Math.abs(z) > 22 || near) post(x, z);
    if (near) for (const z of [-80, 80]) for (const x of [-22, 10.5, 24]) post(x, z);

    // Eastern entrance under the edge of the roof.
    k.walls('glass', rect(6.2, 37.6, 26, -.8), 0, 4.2); k.prism('edge', rect(10.4, 39, 27.6, -.8), 4.2, 4.6, { bottom: true });
    if (near) for (let z = -19; z <= 18; z += 3.08) for (const x of [22.8, 29.2]) k.block('mullion', [x, 2.1, z], [.24, 4.2, .2], { skip: 'bt' });
  });
  return k.finish();
}
