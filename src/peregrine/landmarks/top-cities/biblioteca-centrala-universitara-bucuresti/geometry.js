// © 2026 Codriver. Shown for viewing only: no licence to copy or reuse this script or its model, see LICENSES.md.
// Map and elevation data in it keep their own licences.
// SPDX-License-Identifier: LicenseRef-Codriver-View-Only
import { masonry, rect, circle, offset, outward } from './biblioteca-centrala-universitara-bucuresti-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out from the middle of the front on Calea Victoriei: X runs along the front to the south, +Z faces the square.
export const FRAME = { x: 33.55, z: -34.7, r: 64.8 * Math.PI / 180 };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);
const STR = 6.3, CORN = 17.9, PAR = 20.3, WC = 14.3;

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { frame: 'glass', metal: 'slate', base: 'stone', door: 'glass' } }), { near } = k;
  const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i)).flat();
  const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const along = (p, q, u, d = 0) => { const L = len(p, q), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L; return [p[0] + ux * u + uz * d, p[1] + uz * u - ux * d]; };
  const slab = (mat, p, q, u0, u1, y0, y1, d, d0 = 0) => { const a = along(p, q, u0, d), b = along(p, q, u1, d), L = len(p, q), n = [(q[1] - p[1]) / L, 0, -(q[0] - p[0]) / L], a0 = along(p, q, u0, d0), b0 = along(p, q, u1, d0), t = [n[2], 0, -n[0]]; k.quad(mat, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], n); if (near) { k.quad(mat, [a[0], y1, a[1]], [b[0], y1, b[1]], [b0[0], y1, b0[1]], [a0[0], y1, a0[1]], [0, 1, 0]); k.quad(mat, [a[0], y0, a[1]], [a[0], y1, a[1]], [a0[0], y1, a0[1]], [a0[0], y0, a0[1]], t); k.quad(mat, [b[0], y0, b[1]], [b[0], y1, b[1]], [b0[0], y1, b0[1]], [b0[0], y0, b0[1]], t.map((v) => -v)); } };
  // Dark oval dormers that stand on the steep roofs.
  const eye = (x, y, z, r, s = 1) => k.within({ x, z, r }, () => { k.block('metal', [0, y, 0], [1.5 * s, 1.9 * s, .9], { skip: 's' }); k.poly('glass', circle(.42 * s, near ? 8 : 4).map(([a, b]) => [a, y + b, -.56]), [0, 0, -1]); if (near) k.block('metal', [0, y + 1.1 * s, 0], [.9 * s, .4, .7], { skip: 's' }); });
  k.within(FRAME, () => {
    // Main front: a columned pavilion between two shallow concave wings.
    const F = [[[16.6, .9], [7.6, -.9]], [[7.6, 0], [-7.6, 0]], [[-7.6, -.9], [-17, .3]]];
    const ring = [...F[0], ...F[1], ...F[2], [-17, -16], [16.6, -16]];
    F.forEach(([p, q], w) => {
      const L = len(p, q), side = w !== 1, pier = side ? 2.1 : 1.9, inner = L - (side ? pier + .3 : 2 * pier), b = inner / 3, start = w === 0 ? pier : side ? .3 : pier, U = arr(3, (i) => [start + (i + .5) * b]);
      k.wall('stone', p, q, 0, STR, side ? U.map((u) => ({ u, w: 1.7, y0: .9, y1: 5, glass: 'glass', side: 'frame', depth: .35, mull: 0 })) : U.map((u, i) => (i === 1 ? { u, w: 2, y0: .3, y1: 4.7, glass: 'door', side: 'frame', depth: .5 } : { u, w: 1.3, y0: .3, y1: 3, glass: 'door', side: 'frame', depth: .4 })));
      k.wall('stone', p, q, STR, CORN, U.flatMap((u) => [{ u, w: 1.75, y0: 7.5, y1: 12, arch: true, steps: near ? 6 : 3, glass: 'glass', side: 'frame', depth: .45, mull: near ? 1 : 0, bar: .16 }, { u, w: 1.1, y0: 13.3, y1: 14.7, glass: 'glass', side: 'frame', depth: .3 }]));
      if (near) for (const u of U) { k.archivolt('trim', p, q, u, 11.12, .9, .3, .16, { steps: 6 }); slab('trim', p, q, u - 1.15, u + 1.15, 6.5, 7.35, .22); slab('trim', p, q, u - 1.1, u + 1.1, 12.5, 12.95, .14); }
      const cols = side ? [start, start + b, start + 2 * b, start + 3 * b] : [];
      if (side) for (const u of cols.slice(w === 0 ? 1 : 0, w === 0 ? 4 : 3)) { const c = along(p, q, u, .32); k.column('trim', c[0], c[1], .42, STR + .3, 15.1, { seg: 8 }); slab('trim', p, q, u - .6, u + .6, STR, STR + .4, .8); }
      if (side) slab('trim', p, q, w === 0 ? .1 : L - pier + .2, w === 0 ? pier - .2 : L - .1, .9, 15.1, .2);
      slab('trim', p, q, 0, L, 15.1, 15.7, side ? .75 : .3);
    });
    k.walls('stone', [F[2][1], [-17, -16], [16.6, -16], F[0][0]], 0, CORN, null, { keep: true, skip: [3] });
    k.band('base', ring, 0, .75, .16); k.band('trim', ring, STR - .35, STR + .1, .35); k.band('trim', ring, 17, CORN, .95); if (near) k.band('trim', ring, 16.6, 17, .5);
    k.flat('slate', ring, CORN);
    // Balustrade with heavier end piers.
    const PR = offset(ring, -.15); k.walls('trim', PR, CORN, PAR - .35, null); k.band('trim', PR, PAR - .35, PAR, .16, { }); k.walls('stone', offset(PR, -.45), CORN, PAR, null); 
    for (const [x, z] of [[-15.9, -.7], [15.6, -.35]]) { k.block('stone', [x, 19.5, z], [2.4, 3.2, 1.5]); if (near) k.block('trim', [x, 21.2, z], [2.8, .35, 1.9], { skip: '' }); }
    // Portico: four giant columns, entablature, pediment with a clock.
    const PC = [-5.55, -1.87, 1.87, 5.55], zf = 1.25;
    k.block('stone', [0, 3.05, .75], [13, 6.1, .1], { skip: 'bns' }); for (const x of PC) { k.block('stone', [x, STR / 2, .75], [1.5, STR, 1.5], { skip: 'bn' }); k.column('trim', x, .8, .58, STR + .1, 15.1, { seg: near ? 12 : 6, cap: 1.3 }); }
    if (near) for (let i = 0; i < 3; i++) k.block('trim', [(PC[i] + PC[i + 1]) / 2, 6.75, 1.05], [2.1, .9, .2]);
    k.flat('trim', box(-6.4, 6.4, 0, 1.4), STR + .02); k.block('stone', [0, 16.2, .75], [13.3, 2.2, 1.35], { skip: '' }); k.block('trim', [0, 17.6, .95], [14.6, .6, 2], { skip: '' });
    const apex = 21.1, py = CORN; k.poly('stone', [[-6.9, py, zf], [6.9, py, zf], [0, apex - .5, zf]], [0, 0, 1]);
    for (const s of [-1, 1]) { k.bar('trim', [s * 7.5, py + .15, .9], [0, apex, .9], 1.9, .5); k.quad('slate', [s * 7.5, py + .4, 1.8], [0, apex + .25, 1.8], [0, apex + .25, -1], [s * 7.5, py + .4, -1], [s * .3, 1, 0]); }
    k.poly('dial', circle(.85, near ? 14 : 8).map(([a, b]) => [a, 19.2 + b, zf + .14]), [0, 0, 1]); if (near) { for (const [a, h, r] of [[.25, .5, 0], [-.05, .65, 1]]) k.block('metal', [r ? .25 : 0, 19.2 + (r ? 0 : h / 2), zf + .2], r ? [.5, .08, .06] : [.08, h, .06], { skip: 'n' }); for (const s of [-1, 1]) k.bar('trim', [s * 1.3, 18.5, zf + .1], [s * 4.4, 18.35, zf + .1], .7, .3); }
    for (const s of [-1, 1]) { k.block('stone', [s * 6.7, 20.2, -.6], [2.1, 4, 1.8]); if (near) k.block('trim', [s * 6.7, 22.3, -.6], [2.5, .3, 2.2], { skip: '' }); }
    // Steep dark roofs: two long mansards and a square dome with a crested top.
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? -16.4 : 6.6, x1 = s < 0 ? -6.6 : 16, b = box(x0, x1, -15.2, -1.9), t = box(x0 + (s < 0 ? 2.2 : 0), x1 - (s < 0 ? 0 : 2.2), -12.8, -4.4);
      k.loft('slate', b, CORN + .4, t, 25.3); k.flat('slate', t, 25.3); if (near) k.band('metal', t, 25.2, 25.55, .15);
      for (let i = 0; i < 3; i++) eye(s * (9.2 + i * 2.35), 21.4, -2.75, Math.PI, .95);
    }
    const lv = [[19.6, 0], [22.4, .7], [24.8, 1.8], [26.8, 3.3], [28.2, 5]], sq = (d) => box(-7.1 + d, 7.1 - d, -15 + d, -.9 - d);
    lv.forEach(([y, d], i) => { if (i) k.loft('slate', sq(lv[i - 1][1]), lv[i - 1][0], sq(d), y); }); k.flat('slate', sq(5), 28.2);
    const cz = -7.95, cr = (r, y0, y1, r2 = r) => k.loft('metal', rect(r * 2, r * 2, 0, cz), y0, rect(r2 * 2, r2 * 2, 0, cz), y1);
    cr(2.5, 28.1, 28.6); k.flat('metal', rect(5, 5, 0, cz), 28.6); cr(1.9, 28.6, 29.8, 2.2); k.flat('metal', rect(4.4, 4.4, 0, cz), 29.8); cr(1.9, 29.8, 31, .7); k.flat('metal', rect(1.4, 1.4, 0, cz), 31); cr(.45, 31, 32.2, .12);
    if (near) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.block('metal', [a * 2.3, 29.1, cz + b * 2.3], [.4, 1.1, .4]);
    for (const x of [-2.4, 2.4]) eye(x, 24.2, -2.35, Math.PI, .8);
    // Round corner towers.
    for (const [x, z] of [[-21.8, -4], [21.2, -4.1]]) {
      const n = 16, g = circle(5.8, n, x, z, Math.PI / 16), at = circle(5.45, n, x, z, Math.PI / 16);
      k.walls('stone', g, 0, STR, (i, L) => [{ u: L / 2, w: 1.45, y0: .9, y1: 5, glass: 'glass', side: 'frame', depth: .35 }]);
      k.walls('stone', g, STR, WC, (i, L) => (i % 2 ? [] : [{ u: L / 2, w: 1.5, y0: 7.6, y1: 11.4, glass: 'glass', side: 'frame', depth: .4, mull: near ? 1 : 0, bar: .14 }, ...(near ? [{ u: L / 2, w: .95, y0: 12.3, y1: 13.25, arch: true, glass: 'glass', depth: .25 }] : [])]));
      k.walls('stone', at, WC, 17.3, (i, L) => (i % 2 ? [] : [{ u: L / 2, w: 1, y0: 15.3, y1: 16.6, glass: 'glass', side: 'frame', depth: .25 }]));
      k.band('base', g, 0, .75, .16); k.band('trim', g, STR - .35, STR + .1, .35); k.band('trim', g, 13.6, WC, .85); k.band('trim', at, 17.2, 17.9, .35, { lid: true });
      if (near) { circle(6.1, 8, x, z, Math.PI / 8 + 0).forEach(([a, b]) => k.column('trim', a, b, .36, STR + .1, 13.6, { seg: 6 })); k.band('trim', g, 6.5, 7.2, .2); }
      k.lathe('slate', x, z, near ? [[5.2, 17.8], [5.25, 19.2], [4.95, 20.7], [4.2, 22.1], [3, 23.2], [1.8, 23.75]] : [[5.2, 17.8], [5, 20.6], [3.4, 23], [1.8, 23.75]], near ? 20 : 10);
      k.lathe('metal', x, z, near ? [[2.1, 23.6], [2.1, 24], [1.3, 24.2], [1.2, 25], [1.5, 25.15], [.75, 25.8], [.55, 26.6], [.12, 28.6], [0, 28.7]] : [[2, 23.6], [1.2, 24.6], [.6, 26], [0, 28.7]], near ? 10 : 6);
      for (let i = 0; i < 6; i++) { const t = x < 0 ? Math.PI * (.35 + i / 6 * 1.0) : Math.PI * (.65 - i / 6 * 1.0); if (near || i % 2 === 0) eye(x + Math.cos(t) * 4.95, 20, z + Math.sin(t) * 4.95, t + Math.PI / 2, .85); }
    }
    // Two-storey side wings with low mansards.
    const wing = (plan, H, roofY, fronts, back) => {
      const r = outward(plan), o = r; o.forEach((p, i) => { const q = o[(i + 1) % o.length], L = len(p, q), f = fronts.find(([m]) => Math.hypot((p[0] + q[0]) / 2 - m[0], (p[1] + q[1]) / 2 - m[1]) < 1); if (!f) return k.wall('stone', p, q, 0, H + .9); const n = f[1], b = L / n;
        k.wall('stone', p, q, 0, H + .9, arr(n, (j) => [{ u: (j + .5) * b, w: Math.min(2.2, b * .6), y0: .9, y1: 5, glass: 'glass', side: 'frame', depth: .35 }, { u: (j + .5) * b, w: Math.min(1.8, b * .5), y0: 7.6, y1: 11.3, glass: 'glass', side: 'frame', depth: .4, mull: near ? 1 : 0, bar: .14 }, ...(near ? [{ u: (j + .5) * b, w: .95, y0: 12.2, y1: 13.15, arch: true, glass: 'glass', depth: .25 }] : [])]));
        if (near) for (let j = 0; j <= n; j++) slab('trim', p, q, Math.max(0, j * b - .4), Math.min(L, j * b + .4), STR + .1, WC - .6, .2);
        for (let j = 0; j < n; j++) if (near || j % 2 === 0) { const c = along(p, q, (j + .5) * b, -1.35); eye(c[0], H + 2, c[1], Math.atan2(q[1] - p[1], q[0] - p[0]), .8); } });
      k.band('base', r, 0, .75, .16); k.band('trim', r, STR - .35, STR + .1, .3); k.band('trim', r, H - .7, H, .7); k.band('trim', r, H + .7, H + .95, .12);
      const a = offset(r, -.5), b = offset(r, -2.1); k.flat('slate', r, H + .8); k.loft('slate', a, H + .8, b, roofY); k.flat('slate', b, roofY); if (near) k.band('metal', b, roofY - .1, roofY + .15, .12); return back;
    };
    wing([[26.6, -2.2], [35.3, -14.9], [26.5, -26.5], [16.9, -15.8], [16.9, -4]], WC, 18, [[[30.95, -8.55], 3]]);
    wing([[35.2, -15], [40, -22.9], [28.5, -30.5], [24.5, -24.5]], WC - .15, 17.6, [[[37.6, -18.95], 2]]);
    wing([[-27.7, -7.4], [-17.1, -7.4], [-17.1, -23.5], [-27.4, -23.6]], WC, 19.8, [[[-27.55, -15.5], 5]]);
    // The plain modern extension along Strada Boteanu and the rear blocks.
    const ext = outward([[-26.5, -23.8], [-9.6, -23.8], [-9.6, -68.6], [-27.2, -68.4]]);
    k.walls('stone', ext, 0, 15.2, (i, L) => (L < 20 ? [] : near ? arr(4, (f) => arr(12, (j) => [{ u: (j + .5) * L / 12, w: f ? 1.7 : 2.4, y0: [.6, 5.2, 8.6, 12][f], y1: [4.2, 7.4, 10.8, 14.2][f], glass: 'glass', depth: .3 }])) : arr(4, (f) => [{ u: L / 2, w: L - 3, y0: [.6, 5.2, 8.6, 12][f], y1: [4.2, 7.4, 10.8, 14.2][f], glass: 'glass' }])));
    k.flat('slate', ext, 15.2); k.band('trim', ext, 14.7, 15.4, .25); if (near) k.band('trim', ext, 4.5, 4.9, .2); const st = offset(ext, -1.6); k.prism('glass', st, 15.2, 18.4, { cap: 'slate' }); k.band('trim', st, 18.1, 18.5, .3);
    const rear = [[-9.6, -23.8], [-9.6, -16], [16.8, -16], [22.5, -22.3], [28.5, -30.6], [21.6, -31.5], [22.1, -42.3], [15.8, -61.9], [12, -65], [6.4, -75.6], [-18, -75.3], [-18, -68.6], [-9.6, -68.6]];
    k.walls('stone', rear, 0, 13, near ? (i, L) => (L > 12 ? arr(3, (f) => arr(Math.floor(L / 3.4), (j) => [{ u: (j + .5) * L / Math.floor(L / 3.4), w: 1.4, y0: 1 + f * 4, y1: 3.2 + f * 4, glass: 'glass', depth: .25 }])) : []) : null); k.flat('slate', rear, 13); k.band('trim', rear, 12.6, 13.3, .2);
    // The former foundation house to the south-east, with its domed corner.
    const E = outward([[22.1, -42.3], [29.8, -42.1], [47, -30.4], [53, -40.3], [55, -41.8], [57.1, -50.6], [54.8, -52], [54.2, -63.6], [44.8, -61.2], [32, -62], [15.8, -61.9]]);
    k.walls('stone', E, 0, 9.6, (i, L) => { const n = Math.floor(L / 3.4); return n ? arr(n, (j) => [{ u: (j + .5) * L / n, w: 1.4, y0: 1.2, y1: 4, arch: near ? true : undefined, steps: 4, glass: 'glass', side: 'frame', depth: .3 }, { u: (j + .5) * L / n, w: 1.3, y0: 5.8, y1: 8.2, glass: 'glass', side: 'frame', depth: .3 }]) : []; });
    k.band('base', E, 0, .7, .14); k.band('trim', E, 4.75, 5.1, .2); k.band('trim', E, 8.9, 9.6, .5); const e1 = offset(E, -.4), e2 = offset(E, -1.7); k.flat('slate', E, 9.6); k.loft('slate', e1, 9.6, e2, 12); k.flat('slate', e2, 12);
    if (near) outward(E).forEach((p, i, r) => { const q = r[(i + 1) % r.length], L = len(p, q), n = Math.floor(L / 3.4); for (let j = 0; j < n; j++) { const c = along(p, q, (j + .5) * L / n, -1); k.within({ x: c[0], z: c[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { k.block('trim', [0, 10.7, 0], [1.5, 1.7, 1.2], { skip: 's' }); k.quad('glass', [-.45, 10.1, -.72], [.45, 10.1, -.72], [.45, 11.2, -.72], [-.45, 11.2, -.72], [0, 0, -1]); }); } });
    k.lathe('slate', 51, -46.4, [[5, 9.6], [5, 12], [4.4, 14], [3, 15.6], [1, 16.5], [.3, 17.6], [0, 17.8]], near ? 16 : 8);
  });
  return k.finish();
}
