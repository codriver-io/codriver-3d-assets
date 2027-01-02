// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, outward, offset } from './biserica-kretzulescu-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out along the church: X runs from the porch (west) to the apse (east), Z = 0 on its axis.
export const FRAME = { x: 13.9, z: 34.2, r: -10.6 * Math.PI / 180 };
const AX = -.35;
// Outer wall line (mapped outline, tidied), from the end of the porch round the turret, the side apses and the apse.
const BODY = [[4.6, -6.1], [5.8, -6.1], [5.8, -7.4], [6.6, -8.1], [9.4, -8.1], [10.2, -7.4], [10.2, -6.3], [13.2, -6.3], [13.2, -5.4], [14.3, -5.4], [15, -6.4], [16.4, -7.3], [18, -7.7], [19.8, -7.6], [21.4, -6.9], [22.7, -5.7], [23, -5.2], [25.3, -5.2], [27.1, -4.6], [28.4, -3.6], [29.2, -2.4], [29.6, -1], [29.6, .4], [29.1, 1.8], [28.2, 3], [26.9, 3.9], [25.3, 4.4], [22.8, 4.5], [22.5, 5], [21.3, 6.1], [19.6, 6.8], [17.8, 6.8], [16.2, 6.3], [14.9, 5.3], [14.3, 4.4], [13, 4.4], [13, 5.4], [4.6, 5.4]];
const FULL = [[0, -6.1], ...BODY.slice(1, -1), [0, 5.4]];
// Eaves line; the last number names the roof peak each corner rises to.
const W = [5.6, 16.4, AX], T = [8, 15.4, -5], M = [13.5, 16.4, AX], A = [18.6, 16.4, -4], B = [18.6, 16.4, 3.3], Q = [23.6, 16.8, AX];
const EAVE = [[-1.2, -7.3, W], [4.9, -7.3, W], [5.4, -8.7, T], [6.3, -9.4, T], [9.7, -9.4, T], [10.6, -8.7, T], [11.2, -7.5, T], [13.6, -7.2, M], [14.4, -7.4, A], [15.8, -8.4, A], [17.8, -8.9, A], [20.1, -8.8, A], [22.1, -7.9, A], [23.5, -6.5, A], [25.5, -6.4, Q], [27.7, -5.7, Q], [29.4, -4.4, Q], [30.4, -2.8, Q], [30.8, -1.1, Q], [30.8, .6, Q], [30.2, 2.4, Q], [29, 4, Q], [27.4, 5.1, Q], [25.5, 5.6, Q], [23.4, 5.7, B], [22, 7, B], [19.9, 8, B], [17.7, 8, B], [15.6, 7.4, B], [14.3, 6.6, B], [13.4, 6.6, M], [-1.2, 6.6, W]];

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { wood: 'tile', ridge: 'tile', door: 'glass' } }), { near } = k;
  const oct = (r, x, turn = Math.PI / 8) => circle(r / Math.cos(Math.PI / 8), 8, x, AX, turn);
  const bays = (L, pitch, w, y0, y1, o = {}) => { const n = Math.max(1, Math.round(L / pitch)); return Array.from({ length: n }, (_, i) => ({ u: (i + .5) * L / n, w: Math.min(w, L / n - .16), y0, y1, depth: .14, glass: 'panel', ...o })); };
  const tri = (mat, a, b, c) => k.poly(mat, [a, b, c], [0, 1, 0]);
  k.within(FRAME, () => {
    // Brick walls: framed panels below, a blind arcade above, a pale cable moulding between them.
    const low = outward(BODY), up = outward(FULL), EV = 13.45, MID = 7.3;
    low.forEach((p, i) => {
      const q = low[(i + 1) % low.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (Math.abs(p[0] - 4.6) < .01 && Math.abs(q[0] - 4.6) < .01) return k.wall('ridge', p, q, 1.2, MID, [{ u: L / 2, w: 1.5, y0: 1.2, y1: 4.4, arch: .5, glass: 'door', depth: .3 }, { u: L * .22, w: 1.1, y0: 2.6, y1: 4.6, glass: 'glass', depth: .3 }, { u: L * .78, w: 1.1, y0: 2.6, y1: 4.6, glass: 'glass', depth: .3 }]);
      const x = (p[0] + q[0]) / 2, z = (p[1] + q[1]) / 2, win = L > 1.3 && (x > 29.3 || (x > 18.5 && x < 20.5 && Math.abs(z) > 6) || (x > 11 && x < 12.5) || (x > 23.5 && x < 24.6));
      k.wall('brick', p, q, -1, MID, win ? [{ u: L / 2, w: near ? .75 : 1, y0: 2.4, y1: 4.8, depth: .3, glass: 'glass' }] : L > .9 ? bays(L, near ? 1.7 : 2.6, near ? 1.25 : 2, 1.9, 6.7) : []);
    });
    up.forEach((p, i) => { const q = up[(i + 1) % up.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); k.wall('brick', p, q, MID, EV, L > .8 ? (near ? bays(L, .86, .62, 8.45, 12.1, { arch: true, steps: 4 }) : bays(L, 1.7, 1.1, 8.45, 12.1)) : []); });
    k.band('stone', FULL, 7.35, 8.1, .16); k.band('stone', BODY, -1, 1.15, .22, { });
    if (near) { k.band('brick', FULL, 12.55, 12.8, .1); k.band('brick', FULL, 12.95, 13.2, .22); k.band('brick', FULL, 8.2, 8.4, .1); }
    // Porch: columns on a parapet, round arches on three sides, open behind.
    const PZ = [-6.1, 5.4], WD = PZ[1] - PZ[0], bw = WD / 5, sw = 4.6 / 2, SP = 5.35, th = .5;
    const arc = (n, w) => Array.from({ length: n }, (_, i) => ({ u: (i + .5) * w, w: w - .5, y0: SP, y1: SP + (w - .5) / 2, arch: true, glass: null, depth: th }));
    k.wall('brick', [0, PZ[1]], [0, PZ[0]], SP, MID, arc(5, bw)); k.wall('brick', [0, PZ[0]], [4.6, PZ[0]], SP, MID, arc(2, sw)); k.wall('brick', [4.6, PZ[1]], [0, PZ[1]], SP, MID, arc(2, sw));
    if (near) { k.wall('brick', [th, PZ[0]], [th, PZ[1]], SP, MID, arc(5, bw).map((o) => ({ ...o, depth: 0 }))); k.wall('brick', [4.6, PZ[0] + th], [0, PZ[0] + th], SP, MID, arc(2, sw).map((o) => ({ ...o, depth: 0 }))); k.wall('brick', [0, PZ[1] - th], [4.6, PZ[1] - th], SP, MID, arc(2, sw).map((o) => ({ ...o, depth: 0 }))); }
    k.flat('panel', rect(4.6, WD, 2.3, (PZ[0] + PZ[1]) / 2), 7.2, false);
    const col = (x, z) => { k.column('stone', x, z, .3, 2.2, SP, { seg: 8 }); };
    for (let i = 0; i <= 5; i++) col(.25 + (i % 5 ? 0 : .02), PZ[0] + Math.min(Math.max(i * bw, .27), WD - .27));
    for (const z of [PZ[0] + .27, PZ[1] - .27]) { col(sw, z); k.block('stone', [4.35, (2.2 + SP) / 2, z], [.5, SP - 2.2, .5]); }
    const base = rect(5, WD + .8, 2.1, (PZ[0] + PZ[1]) / 2); k.prism('stone', base, -1, 1.2);
    const para = (x0, x1, z0, z1) => { k.block('brick', [(x0 + x1) / 2, 1.65, (z0 + z1) / 2], [x1 - x0, .9, z1 - z0], { skip: 't' }); k.block('stone', [(x0 + x1) / 2, 2.13, (z0 + z1) / 2], [x1 - x0 + .16, .14, z1 - z0 + .16], { skip: '' }); };
    para(0, .5, PZ[0], AX - .85); para(0, .5, AX + .85, PZ[1]); para(.5, 4.6, PZ[0], PZ[0] + .5); para(.5, 4.6, PZ[1] - .5, PZ[1]);
    for (let i = 0; i < 4; i++) k.block('stone', [-.4 - .32 * (4 - i) + .16, -.35 + i * .15, AX], [.34, 1.3 + i * .3, 2.2]);
    // Tiled roofs: one eaves line all round, rising to a peak over each part.
    const e2 = EAVE.map(([x, z]) => [x, z]), Y = EV + .05;
    k.flat('wood', e2, Y - .02, false, []);
    EAVE.forEach((p, i) => {
      const q = EAVE[(i + 1) % EAVE.length], a = [p[0], Y + .2, p[1]], b = [q[0], Y + .2, q[1]], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / L, 0, -(q[0] - p[0]) / L];
      k.quad('ridge', [p[0], Y - .02, p[1]], [q[0], Y - .02, q[1]], b, a, n); tri('tile', a, b, q[2]); if (p[2] !== q[2]) tri('tile', a, q[2], p[2]);
      if (near) { const up3 = (v, h) => [v[0], v[1] + h, v[2]]; k.bar('ridge', up3(a, .05), up3(p[2], .05), .26, .22); }
    });
    tri('tile', W, T, M); if (near) k.bar('ridge', W, M, .3, .3);
    // Two towers, each on a square base with its own eaves.
    const tower = (x, half, y0, y1, r, over, yb, ye, yd, yc) => {
      const sq = rect(half * 2, half * 2, x, AX), e = offset(sq, .95), t = oct(r, x), f = outward(t);
      k.walls('brick', sq, y0, yb, (i, L) => (near ? [{ u: L / 2, w: 2.2, y0: yb - 2.4, y1: yb - .9, arch: true, steps: 6, depth: .14, glass: 'panel' }] : []));
      if (near) k.band('brick', sq, yb - .55, yb - .25, .16);
      k.flat('wood', e, yb, false); k.walls('ridge', e, yb, yb + .18); const top = offset(sq, -.6); k.loft('tile', e, yb + .18, top, y1); k.flat('tile', top, y1);
      f.forEach((p, i) => {
        const q = f[(i + 1) % 8], L = Math.hypot(q[0] - p[0], q[1] - p[1]), ys = ye - 1.5, d = .3, nx = (q[1] - p[1]) / L, nz = -(q[0] - p[0]) / L, s = ([a, b]) => [a - nx * d, b - nz * d];
        if (!near) return k.wall('brick', p, q, y1 - .5, ye, [{ u: L / 2, w: .8, y0: y1 + .8, y1: ye - 2, glass: 'glass' }]);
        const w = L - .5; k.wall('brick', p, q, y1 - .5, ye, [{ u: L / 2, w, y0: y1 + .3, y1: ys, arch: true, glass: null, depth: d, steps: 8 }]);
        k.wall('panel', s(p), s(q), y1, ys + .1, [{ u: L / 2, w: 1.05, y0: y1 + .6, y1: ys - .5, arch: true, steps: 6, glass: null, depth: .22 }]);
        const s2 = ([a, b]) => [a - nx * (d + .22), b - nz * (d + .22)]; k.wall('brick', s2(p), s2(q), y1 + .3, ys - .3, [{ u: L / 2, w: .42, y0: y1 + 1.1, y1: ys - 1.2, glass: 'glass', depth: .12 }]);
        k.archivolt('brick', p, q, L / 2, ys - w / 2, w / 2, .2, .12, { steps: 8 });
      });
      if (near) { k.band('brick', t, ye - .95, ye - .7, .12); k.band('brick', t, ye - .45, ye - .2, .24); }
      const E = (s) => oct((r + over) * s, x); k.flat('wood', E(1), ye, false); k.walls('ridge', E(1), ye, ye + .16);
      const H = yd - ye - .16, prof = near ? [[1, 0], [.76, .2], [.7, .42], [.56, .68], [.33, .88], [.06, 1]] : [[1, 0], [.74, .28], [.56, .68], [.06, 1]];
      for (let i = 0; i + 1 < prof.length; i++) { const a = prof[i], b = near ? prof[i + 1] : prof[i + 1]; k.loft('tile', E(a[0]), ye + .16 + a[1] * H, E(b[0]), ye + .16 + b[1] * H); if (near) E(1).forEach((_, j) => { const P = E(a[0])[j], R = E(b[0])[j]; k.bar('ridge', [P[0], ye + .2 + a[1] * H, P[1]], [R[0], ye + .2 + b[1] * H, R[1]], .2, .18); }); }
      // Gilded cross with three arms, facing the porch.
      k.block('gold', [x, (yd + yc) / 2 - .1, AX], [.14, yc - yd + .2, .14]);
      if (near) { k.dome('gold', x, AX, .32, yd - .1, .5, 8, 3); [[.45, 1.5], [.62, 1.9], [.8, 1.2]].forEach(([f2, w]) => k.block('gold', [x, yd + (yc - yd) * f2, AX], [.12, .12, w], { skip: '' })); }
    };
    tower(18.5, 4.5, 14.2, 20.9, 3.6, 1.3, 19.9, 30.4, 34.4, 37.5);
    tower(8.9, 4, 14.2, 19.9, 3.15, 1.25, 18.9, 28.5, 32.2, 35.1);
  });
  return k.finish();
}
