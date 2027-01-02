// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, bays } from './notre-dame-de-la-treille-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out on the crossing: X runs along the vessel towards the choir, the front of 1999 faces -X. y = 0 is the parvis.
export const FRAME = { x: 20, z: -24, r: -34.6 * Math.PI / 180 };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
const H = 6.9, EAVE = 27.1, RIDGE = 37.5, F = 2.4;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { dark: 'rose', trim: 'stone', steel: 'rose', lead: 'slate' } }), { near } = k;
  const light = (u, w, y0, y1, o = {}) => ({ u, w, y0, y1, arch: Math.min(w * .9, (y1 - y0) * .5), pointed: true, depth: .7, glass: 'glass', mull: near ? o.mull ?? 1 : 0, bar: .16, steps: near ? 6 : 4, side: 'trim', ...o });
  /** Wall on either side of the axis, always facing away from it. */
  const run = (s, x0, x1, z, y0, y1, open, mat = 'stone') => (s < 0 ? k.wall(mat, [x0, z], [x1, z], y0, y1, open) : k.wall(mat, [x1, z], [x0, z], y0, y1, open));
  const rail = (s, x0, x1, z, y) => { if (!near) return; const L = x1 - x0, n = Math.round(L / 1.15); k.block('trim', [(x0 + x1) / 2, y + 1.05, z - s * .2], [L, .22, .4], { skip: '' }); for (let i = 0; i < n; i++) k.block('trim', [x0 + (i + .5) * L / n, y + .5, z - s * .2], [.32, .9, .3], { skip: 'tb' }); };
  const pinnacle = (x, z, w, y0, y1) => { k.block('stone', [x, (y0 + y1) / 2 - .6, z], [w, y1 - y0 - 1.2, w], { skip: 'b' }); if (near) k.spire('trim', rect(w * 1.3, w * 1.3, x, z), y1 - 1.2, y1 + .9); };

  k.within(FRAME, () => {
    // The front of 1999: a grey stone screen round a tall ogive of marble slabs in a steel arch.
    const X = -44.4, B = -42.6, V = 14.2, pts = [[-V, 19.8], [-8.2, 23.3], [-8.2, 28], [-6.7, 28], [0, 38.2], [6.7, 28], [8.2, 28], [8.2, 23.3], [V, 19.8]];
    const ogive = { u: V, w: 9.8, y0: F, y1: 31.4, arch: 6.6, pointed: true, depth: 1, glass: 'marble', side: 'steel', keepDepth: true, steps: near ? 14 : 8 };
    k.wall('front', [X, V], [X, -V], 0, 28, [ogive, ...[-10.6, 10.6].map((v) => ({ u: V - v, w: 5, y0: F, y1: 16.6, arch: 4.4, pointed: true, depth: .3, glass: 'front', side: 'marble', steps: near ? 8 : 4 }))], { top: pts.map(([v, y]) => [V - v, y]) });
    k.poly('stone', [[-V, 18], ...pts, [V, 18]].map(([v, y]) => [B, y, v]), [1, 0, 0], [[0, 1, 2], [0, 2, 9], [9, 2, 8], [9, 8, 10], [2, 3, 7], [2, 7, 8], [3, 4, 6], [3, 6, 7], [4, 5, 6]]);
    for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]]; k.quad('front', [X, a[1], a[0]], [X, b[1], b[0]], [B, b[1], b[0]], [B, a[1], a[0]], [0, b[0] - a[0], a[1] - b[1]]); }
    for (const s of [-1, 1]) k.wall('front', s < 0 ? [X, -V] : [B, V], s < 0 ? [B, -V] : [X, V], 0, 19.8);
    k.within({ x: X, r: -Math.PI / 2 }, () => {
      // Steel ribs carrying the slabs, joints, painted glass rose and the three doors.
      const n = near ? 28 : 14, ring = (r, i, d) => [r * Math.cos(i / n * 2 * Math.PI), 23.4 + r * Math.sin(i / n * 2 * Math.PI), d]; k.poly('rose', Array.from({ length: n }, (_, i) => ring(3.1, i, .78)), [0, 0, -1]); for (let i = 0; i < n; i++) { k.quad('steel', ring(3.1, i, .6), ring(3.1, i + 1, .6), ring(3.42, i + 1, .6), ring(3.42, i, .6), [0, 0, -1]); if (near) k.quad('steel', ring(3.42, i, .6), ring(3.42, i + 1, .6), ring(3.42, i + 1, 1), ring(3.42, i, 1), [Math.cos((i + .5) / n * 6.283), Math.sin((i + .5) / n * 6.283), 0]); }
      if (near) { for (const [a, b] of [[[-2.6, 24.9], [2.2, 21.2]], [[-1.2, 20.6], [1.9, 25.8]], [[-2.9, 22.4], [.4, 26.3]], [[.2, 20.4], [2.9, 23.8]]]) k.bar('steel', [a[0], a[1], .7], [b[0], b[1], .7], .12, .1); for (let y = 6.6; y < 28; y += 2.05) { const half = y < 24.8 ? 4.9 : 4.9 * Math.sqrt(Math.max(.1, 1 - ((y - 24.8) / 6.6) ** 2)) * .93; if (Math.abs(y - 23.4) > 3.4) k.bar('steel', [-half, y, .72], [half, y, .72], .12, .12); else for (const s of [-1, 1]) k.bar('steel', [s * half, y, .72], [s * Math.sqrt(3.42 ** 2 - (y - 23.4) ** 2), y, .72], .12, .12); } }
      const at = (g) => { const y = 2.4 + g * 28.9, h = y < 24.8 ? 5.05 : 5.05 * (1 - (((y - 24.8) / 6.5) ** 2) * .15 - ((y - 24.8) / 6.5) * .0) * Math.sqrt(Math.max(0, 1 - ((y - 24.8) / 6.52) ** 2)); return [h, y]; };
      const m = near ? 14 : 7; for (const s of [-1, 1]) for (let i = 0; i < m; i++) { const g0 = i < m / 2 ? i / (m / 2) * .775 : .775 + (i - m / 2) / (m / 2) * .225, g1 = i + 1 <= m / 2 ? (i + 1) / (m / 2) * .775 : .775 + (i + 1 - m / 2) / (m / 2) * .225, [a, y0] = at(g0), [b, y1] = at(g1); k.bar('steel', [s * a, y0, -.35], [s * b, y1, -.35], .5, .5); }
      k.block('dark', [0, F + 2.4, .78], [3.9, 4.8, .3]); for (const s of [-1, 1]) k.block('dark', [s * 10.4, F + 1.5, near ? .16 : -.3], [2.7, 3, near ? .24 : .6]);
    });
    k.within({ x: X, r: -Math.PI / 2 }, () => { const N = near ? 8 : 4; for (const c of [-10.6, 10.6]) for (const s of [-1, 1]) { const P = [[2.5, F], ...Array.from({ length: N + 1 }, (_, i) => { const q = i / N; return [2.5 * (1 - q * q * .15 - q * .85), 12.2 + 4.4 * Math.sin(q * Math.PI / 2 * .92) / Math.sin(Math.PI / 2 * .92)]; })]; for (let i = 0; i + 1 < P.length; i++) k.bar('marble', [c + s * P[i][0], P[i][1], near ? -.02 : -.27], [c + s * P[i + 1][0], P[i + 1][1], near ? -.02 : -.27], near ? .2 : .4, near ? .24 : .56); } });
    // Parvis steps and the podium of the front.
    k.block('step', [-48.3, F / 2 - .2, 0], [7.8, F + .4, 28.4], { skip: 'eb' }); const st = near ? 7 : 1; for (let i = 0; i < st; i++) { const y = near ? F * (st - i) / (st + 1) : F / 2; k.block('step', [-52.2 - (i + .5) * 5 / st, y / 2 - .2, 0], [5 / st, y + .4, 28.4], { skip: 'eb' }); }
    // Nave of five bays: high louvred gallery over slate lean-to roofs and tall traceried windows.
    const N0 = B, N1 = -13.4, n = 5, bay = (N1 - N0) / n, out = { '-1': 15.1, 1: 13.6 };
    const clere = (c, L) => bays(c, .2, L - .2, 0).flatMap(({ u }) => (near ? [-1.35, -.45, .45, 1.35] : [0]).map((d) => light(u + d, near ? .68 : 3.2, 22.9, 25.5, { arch: true, pointed: false, mull: 0, depth: .4, side: 'stone' })));
    for (const s of [-1, 1]) {
      const O = out[s]; run(s, N0, -6.9, s * H, 21.6, EAVE, clere(6, 35.7)); run(s, 7.3, 33.4, s * H, 21.6, EAVE, clere(5, 26.1));
      run(s, N0, N1, s * O, -.4, 18.4, bays(n, 0, N1 - N0, 0).map((o) => light(o.u, 3.3, 5.6, 15.8, { mull: 1 })));
      k.quad('slate', [N0, 18.4, s * (O - .5)], [N1 + 6.5, 18.4, s * (O - .5)], [N1 + 6.5, 22, s * H], [N0, 22, s * H], [0, 1, s * .5]); k.flat('lead', s < 0 ? box(N0, N1, -O, -O + .5) : box(N0, N1, O - .5, O), 18.4); rail(s, N0, N1, s * O, 18.4);
      rail(s, N0, -6.9, s * (H + .3), EAVE); rail(s, 7.3, 33.4, s * (H + .3), EAVE); if (near) { run(s, N0, -6.9, s * (H + .3), EAVE - .8, EAVE, [], 'trim'); k.quad('trim', [N0, EAVE, s * (H + .3)], [33.4, EAVE, s * (H + .3)], [33.4, EAVE, s * H], [N0, EAVE, s * H], [0, 1, 0]); }
      for (let i = 0; i < n; i++) { const x = N0 + i * bay - (i ? 0 : -.1), t = s * (O + 1); k.block('stone', [x, 3.2, t], [1.6, 7.2, 2.2], { skip: s < 0 ? 'sb' : 'nb' }); k.block('stone', [x, 12.7, s * (O + .75)], [1.4, 11.8, 1.6], { skip: s < 0 ? 'sb' : 'nb' }); k.poly('trim', [[x - .75, 18.6, s * (O + 1.6)], [x + .75, 18.6, s * (O + 1.6)], [x, 19.9, s * (O + 1.6)]], [0, 0, s]); for (const h of [-1, 1]) k.quad('trim', [x + h * .75, 18.6, s * (O + 1.6)], [x, 19.9, s * (O + 1.6)], [x, 19.9, s * (O - .3)], [x + h * .75, 18.6, s * (O - .3)], [h, 1, 0]); }
      // Transept arm with its aisles and unfinished front.
      const E = s < 0 ? 27.6 : 25.8, A = s < 0 ? 27 : 27.3;
      for (const h of [-1, 1]) {
        const x0 = h < 0 ? -13.6 : 7.1, x1 = h < 0 ? -7.1 : 13.6, o = h * 13.6, g = [x0, s * A], c = [x1, s * A]; run(s, x0, x1, s * A, -.4, 18.8, [light(3.2, 2.6, 6, 15.6)]);
        const p = [o, s * (h < 0 ? O : O)], q = [o, s * A], L = A - O; (h * s > 0 ? k.wall('stone', p, q, -.4, 18.8, bays(2, .6, L - .6, 0).map((v) => light(v.u, 2.9, 5.6, 15.8, { mull: 1 }))) : k.wall('stone', q, p, -.4, 18.8, bays(2, .6, L - .6, 0).map((v) => light(v.u, 2.9, 5.6, 15.8, { mull: 1 }))));
        k.quad('slate', [o, 18.8, s * O], [o, 18.8, s * A], [h * 7.1, 22.2, s * A], [h * 7.1, 22.2, s * H], [h * .5, 1, 0]); k.poly('stone', [[o, 18.8, s * A], [h * 7.1, 18.8, s * A], [h * 7.1, 22.2, s * A]], [0, 0, s]);
        const w0 = [h * 7.1, s * H], w1 = [h * 7.1, s * E], W = E - H, open = clere(3, W); (h * s > 0 ? k.wall('stone', w0, w1, 21.6, EAVE, open) : k.wall('stone', w1, w0, 21.6, EAVE, open));
        for (const v of [O + L / 2, A - .8]) k.block('stone', [o + h * 1, 9.6, s * v], [2.2, 20, 1.5], { skip: h < 0 ? 'eb' : 'wb' });
        k.block('stone', [h * 6.6, s < 0 ? 12.6 : 15.1, s * (A + 1.6)], [2.6, s < 0 ? 26 : 31, 3.4], { skip: s < 0 ? 'sb' : 'nb', cap: 'trim' }); k.block('stone', [h * 12.6, 11.3, s * (A + 1.3)], [2, 23.4, 2.8], { skip: s < 0 ? 'sb' : 'nb', cap: 'trim' });
        k.quad('slate', [h * 7.5, EAVE, s * (H + .4)], [h * 7.5, EAVE, s * E], [0, RIDGE, s * E], [0, RIDGE, 0], [h, .8, 0]);
      }
      run(s, -7.1, 7.1, s * E, 18, EAVE, near ? [-3.4, 0, 3.4].map((u) => light(7.1 + u, 2, 20, 25.6)) : []); k.poly('stone', [[-7.1, EAVE, s * E], [7.1, EAVE, s * E], [0, RIDGE + .4, s * E]], [0, 0, s]);
      run(s, -5.4, 5.4, s * (A + 3.2), -.4, 17.2, [{ u: 5.4, w: 6.2, y0: 0, y1: 11.4, arch: 4.6, pointed: true, depth: 2, glass: 'trim', side: 'trim', steps: near ? 8 : 4 }]); k.quad('lead', [-5.4, 17.2, s * (A + 3.2)], [5.4, 17.2, s * (A + 3.2)], [5.4, 19.4, s * E], [-5.4, 19.4, s * E], [0, 1, s * .4]);
      for (const h of [-1, 1]) k.block('door', [h * 1.35, 2.4, s * (A + (near ? 1.3 : 3.5))], [2.1, 4.8, near ? .3 : .6], { skip: 'b' }); if (near) for (let i = 0; i < 2; i++) k.archivolt('trim', s < 0 ? [-5.4, s * (A + 3.2)] : [5.4, s * (A + 3.2)], s < 0 ? [5.4, s * (A + 3.2)] : [-5.4, s * (A + 3.2)], 5.4, 6.8, 3.2 + i * .5, .35, .45 - i * .2, { rise: 4.7 + i * .5 });
      // Choir: chapels between deep buttresses, flyers against the vessel.
      const C = s < 0 ? 22 : 17.4, q = 4, b2 = 19.8 / q; run(s, 13.6, 33.4, s * C, -.4, 18.6, bays(q, 0, 19.8, 0).map((o) => light(o.u, 2.8, 6, 15.4))); k.flat('lead', s < 0 ? box(13.6, 33.4, -C, -13) : box(13.6, 33.4, 13, C), 18.6); rail(s, 13.6, 33.4, s * C, 18.6); k.quad('slate', [7.1, 18.6, s * 13], [33.4, 18.6, s * 13], [33.4, 22, s * H], [7.1, 22, s * H], [0, 1, s * .5]);
      for (let i = 0; i <= q; i++) { const x = 13.6 + i * b2 + (i ? 0 : .8); k.block('stone', [x, 9.4, s * (C + 1.2)], [1.4, 19.6, 2.6], { skip: s < 0 ? 'sb' : 'nb', cap: 'trim' }); pinnacle(x, s * 15, 1.5, 18.6, 23.6); k.bar('stone', [x, 20.6, s * 14.6], [x, 25.4, s * (H - .1)], .7, 1.1); }
    }
    // Steep slate roofs over nave and choir.
    for (const s of [-1, 1]) { const z = s * (H + .4); k.poly('slate', [[B, EAVE, z], [-7.5, EAVE, z], [0, RIDGE, 0], [B, RIDGE, 0]], [0, .8, s]); k.poly('slate', [[7.5, EAVE, z], [33.4, EAVE, z], [33.4, RIDGE - 2, 0], [0, RIDGE, 0]], [0, .8, s]); }
    // Apse, ambulatory and the crown of chapels, with the long Lady Chapel on the axis.
    const m = near ? 9 : 6, arc = (r, c = m) => Array.from({ length: c + 1 }, (_, i) => { const t = -Math.PI / 2 + i / c * Math.PI; return [33.4 + r * Math.cos(t), r * Math.sin(t)]; }), hi = arc(H), ev = arc(H + .4), mid = arc(13);
    for (let i = 0; i < m; i++) { const nrm = [hi[i][0] + hi[i + 1][0] - 66.8, 5, hi[i][1] + hi[i + 1][1]], L = Math.hypot(hi[i + 1][0] - hi[i][0], hi[i + 1][1] - hi[i][1]); k.wall('stone', hi[i], hi[i + 1], 21.6, EAVE, near ? [-.5, .5].map((d) => light(L / 2 + d, .7, 22.9, 25.5, { mull: 0, arch: true, pointed: false, depth: .4, side: 'stone' })) : []); k.poly('slate', [[ev[i][0], EAVE, ev[i][1]], [ev[i + 1][0], EAVE, ev[i + 1][1]], [33.4, RIDGE - 2, 0]], nrm); k.quad('slate', [mid[i][0], 18.8, mid[i][1]], [mid[i + 1][0], 18.8, mid[i + 1][1]], [hi[i + 1][0], 22, hi[i + 1][1]], [hi[i][0], 22, hi[i][1]], nrm); }
    for (const t of [-1.22, -.72, .72, 1.22]) k.within({ x: 33.4, r: t }, () => {
      const c = near ? 5 : 3, p = Array.from({ length: c + 1 }, (_, i) => { const a = -Math.PI / 2 + i / c * Math.PI; return [14.4 + 4.2 * Math.cos(a), 4.2 * Math.sin(a)]; }), ring = [[10, -4.2], ...p, [10, 4.2]]; for (let i = 0; i + 1 < ring.length; i++) { const L = Math.hypot(ring[i + 1][0] - ring[i][0], ring[i + 1][1] - ring[i][1]); k.wall('stone', ring[i], ring[i + 1], -.4, 17.6, i && i < c + 1 && L > 1.5 ? [light(L / 2, Math.min(1.6, L * .6), 5.6, 14.6, { mull: near ? 1 : 0, depth: .4 })] : []); }
      for (let i = 1; i < ring.length - 2; i++) k.poly('slate', [[ring[i][0], 17.6, ring[i][1]], [ring[i + 1][0], 17.6, ring[i + 1][1]], [13.2, 22, 0]], [ring[i][0] + ring[i + 1][0] - 26.4, 4, ring[i][1] + ring[i + 1][1]]); for (const s of [-1, 1]) k.poly('slate', [[10, 17.6, s * 4.2], [14.4, 17.6, s * 4.2], [13.2, 22, 0], [10, 22, 0]], [0, 1, s]);
      if (near) for (const s of [-1, 1]) k.block('stone', [15.4, 8.8, s * 4.6], [1.1, 18.4, 1.1], { skip: 'b', cap: 'trim' });
    });
    k.within({ x: 0, z: -.7 }, () => {
      const c = near ? 5 : 3, e = Array.from({ length: c + 1 }, (_, i) => { const a = -Math.PI / 2 + i / c * Math.PI; return [59.4 + 5.6 * Math.cos(a), 5.6 * Math.sin(a)]; }); for (const s of [-1, 1]) { run(s, 45, 59.4, s * 5.6, -.4, 16.4, bays(4, 0, 14.4, 0).map((o) => light(o.u, 1.9, 6, 14.2))); k.poly('slate', [[43, 16.4, s * 6], [59.4, 16.4, s * 6], [59.4, 23, 0], [43, 23, 0]], [0, 1, s]); if (near) for (let i = 1; i <= 4; i++) k.block('stone', [45 + i * 3.6, 8, s * 6.2], [.9, 16.8, 1.3], { skip: s < 0 ? 'sb' : 'nb', cap: 'trim' }); }
      for (let i = 0; i < c; i++) { k.wall('stone', e[i], e[i + 1], -.4, 16.4, [light(Math.hypot(e[i + 1][0] - e[i][0], e[i + 1][1] - e[i][1]) / 2, 1.7, 6, 14.2)]); k.poly('slate', [[e[i][0], 16.4, e[i][1]], [e[i + 1][0], 16.4, e[i + 1][1]], [59.4, 23, 0]], [e[i][0] + e[i + 1][0] - 118.8, 4, e[i][1] + e[i + 1][1]]); }
      k.wall('stone', [45, -5.6], [45, 5.6], 16.4, 16.5);
    });
    // Chapter house on the south side.
    k.walls('stone', box(28.2, 42.2, 27.2, 38.2), -.4, 11.8, (i, L) => (L > 12 ? bays(4, .6, L - .6, 0).map((o) => light(o.u, 1.7, 4.4, 10.4, { mull: 0 })) : [light(L / 2, 2.6, 5, 11)])); k.roof('slate', 14.6, 11.8, 11.8, 8.3, { x: 35.2, z: 32.7, gable: 'stone', eave: true });
    k.prism('stone', box(24, 28.2, 28.4, 37.8), -.4, 8, { cap: 'lead', skip: [1] }); k.prism('stone', box(24, 41.4, 17.4, 27.2), -.4, 6.1, { cap: 'lead', skip: [0, 2] });
  });
  return k.finish();
}
