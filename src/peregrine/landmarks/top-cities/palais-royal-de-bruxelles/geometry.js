// Royal Palace of Brussels: a long stone front with a columned portico under a square dome,
// two end pavilions with steep roofs, wings round three courts, and curved garden galleries.
import { masonry, rect, bays } from './palais-royal-de-bruxelles-parts.js';
import { SPEC, PALETTES } from './config.js';

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { far: { trim: 'stone', base: 'stone', relief: 'stone', door: 'glass', copper: 'slate', iron: 'slate' } }), { near } = k, N = (a, b) => (near ? a : b), S = [-1, 1];
  const Y1 = 6.7, YC = 16.9, YE = 19.4, YP = 20.9; // first floor, capitals, cornice, parapet
  k.within({ r: 18.6 * Math.PI / 180 }, () => {
    // One stretch of front from a to c (outside on the left): rusticated arches, tall windows, small windows.
    const front = (a, c, n, o = {}) => {
      const L = Math.hypot(c[0] - a[0], c[1] - a[1]), rich = near && !o.plain, b = L / n, mid = (n - 1) / 2;
      k.within({ x: a[0], z: a[1], r: Math.atan2(c[1] - a[1], c[0] - a[0]) }, () => {
        const low = [], high = []; for (let i = 0; i < n; i++) { const u = (i + .5) * b, d = o.door && i === mid; low.push(d ? { u, w: 2.4, y0: .2, y1: 5.1, arch: true, depth: .7, glass: 'door' } : { u, w: Math.min(1.5, b * .5), y0: 1, y1: 4.7, arch: true, depth: .4, mull: 1 }); high.push({ u, w: Math.min(1.5, b * .45), y0: 7.7, y1: 11.2, depth: .35, mull: 1 }, { u, w: Math.min(1.35, b * .42), y0: 13.7, y1: 16, depth: .3, mull: 1 }); }
        k.wall('base', [0, 0], [L, 0], 0, Y1, low); k.wall('stone', [0, 0], [L, 0], Y1, YE - .1, high);
        k.block('trim', [L / 2, Y1 - .2, -.2], [L + .4, .45, .4], { skip: 's' }); k.block('trim', [L / 2, YE - .35, -.45], [L + .9, .7, .9], { skip: 's' });
        if (near) { k.block('trim', [L / 2, 17.2, -.14], [L + .28, .5, .28], { skip: 's' }); k.block('base', [L / 2, .45, -.12], [L + .24, .9, .24], { skip: 's' }); }
        if (o.parapet !== false) { if (rich) { for (let i = 0; i < n; i++) k.balustrade('trim', [i * b + .55, .3], [(i + 1) * b - .55, .3], YE, YP - YE, { pitch: .5, t: .3 }); for (let i = 0; i <= n; i++) k.block('trim', [Math.min(L - .5, Math.max(.5, i * b)), (YE + YP) / 2, .3], [1.1, YP - YE, .6], {}); } else k.block('trim', [L / 2, (YE + YP) / 2, .3], [L, YP - YE, .5], {}); }
        if (rich) {
          for (let y = 1.5; y < 6.2; y += .78) for (let i = 0; i <= n; i++) { const u = Math.min(L - b * .13, Math.max(b * .13, i * b)); k.block('base', [u, y, -.06], [b * (i % n === 0 ? .24 : .46), .62, .12], { skip: 's' }); }
          k.surround('trim', [0, 0], [L, 0], high, .24, .14);
          for (let i = 0; i < n; i++) { const u = (i + .5) * b; k.block('trim', [u, 11.75, -.18], [2.2, .22, .36], { skip: 's' }); k.block('trim', [u, 5.5, -.14], [.5, .9, .28], { skip: 's' }); if (o.door && i === mid) { k.block('trim', [u, Y1 + .1, -.8], [5, .4, 1.6], {}); k.balustrade('trim', [u - 2.4, -1.45], [u + 2.4, -1.45], Y1 + .3, 1, { pitch: .5, t: .22 }); for (const s of S) k.block('trim', [u + s * 2.1, 5.7, -.5], [.6, 1.7, 1], { skip: 's' }); } }
        }
        if (o.pil && near) for (let i = o.pil === 'in' ? 1 : 0; i <= n - (o.pil === 'in' ? 1 : 0); i++) k.pilaster('trim', Math.min(L - .5, Math.max(.5, i * b)), 0, .95, Y1 + .1, YC + .1, .28, {});
        if (o.cols) for (const u of o.cols) { k.lathe('trim', u, -.35, N([[.72, Y1], [.72, 7.6], [.56, 7.7], [.55, 10.5], [.47, 15.6], [.6, 16.2], [.75, 16.95]], [[.6, Y1], [.55, 16.95]]), N(12, 6), {}); }
      });
    };

    // ================= the two main wings with slate roofs and round dormers =================
    for (const s of S) k.within({ x: s * 31 }, () => {
      front([-16, -41.1], [16, -41.1], 9, { pil: 'in', door: true }); const R = rect(32, 18, 0, -32.1); k.mansard('slate', rect(33, 17, 0, -32.1), YE + .1, 26, 3.2, 'lead'); k.walls('stone', R, 0, YE + .1, () => [], { skip: [0, 1, 3] });
      for (let i = 0; i < 9; i++) { const x = -16 + (i + .5) * 32 / 9; k.within({ x, z: -39.3 }, () => { k.block('lead', [0, 21.7, .5], [1.9, 1.6, 2], { skip: 'sb' }); k.poly('glass', [[-.6, 21, -.55], [.6, 21, -.55], [.6, 22.1, -.55], [.35, 22.55, -.55], [0, 22.7, -.55], [-.35, 22.55, -.55], [-.6, 22.1, -.55]], [0, 0, -1]); if (near) { const A = Array.from({ length: 7 }, (_, j) => { const t = Math.PI * j / 6; return [1.05 * Math.cos(t), 22.2 + .85 * Math.sin(t)]; }); for (let j = 0; j < 6; j++) k.quad('lead', [...A[j], -.75], [...A[j + 1], -.75], [...A[j + 1], 2], [...A[j], 2], [Math.cos(Math.PI * (j + .5) / 6), Math.sin(Math.PI * (j + .5) / 6), 0]); k.poly('trim', A.map(([x, y]) => [x, y, -.5]), [0, 0, -1]); } }); }
      if (near) for (let i = 0; i < 6; i++) k.block('trim', [-13 + i * 5.2, 27, -30.6], [1.3, 2.4, .9], {}); if (near) k.block('copper', [0, 26.15, -35.9], [26, .35, .35], {});
    });

    // ================= centre: portico, pediment, attic and square dome =================
    front([-15.05, -45.4], [15.05, -45.4], 7, { plain: true, parapet: false }); for (const s of S) { const a = [s * 15.05, -45.4], b = [s * 15.05, -41]; front(...(s > 0 ? [a, b] : [b, a]), 1, { plain: true, parapet: false }); }
    // Arcaded ground floor, five open arches, balcony, six columns with a pair at each end.
    k.wall('base', [-12.7, -49.2], [12.7, -49.2], 0, Y1, bays(5, 2.4, 23, { w: 2.6, y0: .3, y1: 5.3, arch: true, depth: 1, glass: 'door' })); for (const s of S) k.wall('base', ...(s > 0 ? [[12.7, -49.2], [12.7, -45.4]] : [[-12.7, -45.4], [-12.7, -49.2]]), 0, Y1, [{ u: 1.9, w: 1.8, y0: .3, y1: 4.9, arch: true, depth: .8, glass: 'door' }]); k.flat('trim', rect(25.6, 4, 0, -47.3), Y1 + .02); k.block('trim', [0, Y1 - .2, -49.4], [25.9, .45, .5], { skip: '' });
    const cx = [-12, -10, -6, -2, 2, 6, 10, 12]; for (const x of cx) { k.block('trim', [x, 7.2, -48.5], [1.5, 1, 1.5], {}); k.lathe('trim', x, -48.5, N([[.7, 7.7], [.58, 7.95], [.58, 10.5], [.49, 15.8], [.55, 16], [.72, 16.6], [.82, 17]], [[.6, 7.7], [.55, 17]]), N(14, 6), {}); }
    // The back of the loggia lies in shade behind the columns, with tall windows.
    if (near) k.block('relief', [0, 12.3, -45.5], [25, 9.3, .2], { skip: 's' }); for (const x of [-8, -4, 0, 4, 8]) k.block('glass', [x, 11.6, -45.62], [2, 7, .12], { skip: 's' });
    if (near) for (let i = 1; i < 6; i++) k.balustrade('trim', [cx[i] + .8, -48.5], [cx[i + 1] - .8, -48.5], Y1, 1.1, { pitch: .5, t: .25 });
    k.block('trim', [0, 18.15, -46.9], [30.1, 2.3, 4.6], { skip: '' }); k.block('trim', [0, 19.55, -46.9], [31.7, .55, 6.2], { skip: '' }); if (near) for (let i = 0; i < 38; i++) k.block('trim', [-14.8 + i * .8, 19.1, -49.4], [.35, .3, .4], { skip: 's' });
    k.pediment('trim', 0, -48.6, 31.2, 19.8, 5.6, .5, { edge: .7, over: .4, back: 4.5, tymp: 'relief' }); if (near) for (const [x, y, a, b] of [[0, 22, 1.4, 2], [-2.6, 21.8, 1.2, 1.6], [2.6, 21.8, 1.2, 1.6], [-5.2, 21.3, 1.3, 1.1], [5.2, 21.3, 1.3, 1.1], [-7.8, 20.9, 1.3, .75], [7.8, 20.9, 1.3, .75]]) k.boss('relief', x, y, -48.65, a, b, .55);
    k.prism('stone', rect(30.1, 5, 0, -43), YE - .4, YP, {}); k.prism('stone', rect(21.6, 19, 0, -33.6), 15, 26.6, {}); k.band('trim', rect(21.6, 19, 0, -33.6), 25.9, 26.6, .45, { under: true }); if (near) k.balustrade('trim', [-9.6, -42.8], [9.6, -42.8], 26.6, 1, { pitch: .55, t: .3 });
    const D = N([[10, 26.6], [9.95, 28.6], [9.5, 30.6], [8.7, 32.4], [7.5, 34], [6, 35.3], [4.3, 36.4]], [[10, 26.6], [9.6, 30.4], [7.6, 33.9], [4.3, 36.4]]); for (let i = 0; i + 1 < D.length; i++) { const [a, y0] = D[i], [b, y1] = D[i + 1], Q = (h, y) => [[-h, y, -33.6 - h * .88], [h, y, -33.6 - h * .88], [h, y, -33.6 + h * .88], [-h, y, -33.6 + h * .88]], A = Q(a, y0), B = Q(b, y1), o = [[0, -1], [1, 0], [0, 1], [-1, 0]]; for (let j = 0; j < 4; j++) { k.quad('slate', A[j], A[(j + 1) % 4], B[(j + 1) % 4], B[j], [o[j][0], (a - b) / (y1 - y0), o[j][1]]); if (near) k.bar('lead', A[j], B[j], .4, .4); } }
    k.block('lead', [0, 36.6, -33.6], [9.6, .7, 8.6], {}); if (near) { for (const t of S) { k.balustrade('iron', [-4.2, -33.6 + t * 3.8], [4.2, -33.6 + t * 3.8], 36.95, 1.5, { pitch: .5, t: .3 }); k.balustrade('iron', [t * 4.2, -37.4], [t * 4.2, -29.8], 36.95, 1.5, { pitch: .5, t: .3 }); } for (const [x, y, r, z] of [[0, 30.4, 1.35, -42.2], [-4.6, 32.6, .6, -41], [4.6, 32.6, .6, -41]]) k.boss('lead', x, y, z, r, r, .7); k.boss('glass', 0, 30.4, -42.75, .8, .8, .25); } else k.block('slate', [0, 37.7, -33.6], [8.6, 1.5, 7.8], {});
    k.lathe('iron', 0, -33.6, [[.1, 36.9], [.07, 43]], N(6, 3), {});

    // ================= end pavilions: engaged columns, corner trophies, steep roofs =================
    for (const s of S) k.within({ x: s * 57.5 }, () => {
      const w = 10.5, F = -44.2, B = -25; front([-w, F], [w, F], 3, { cols: [2.4, 7, 14, 18.6], parapet: true }); front([w, F], [w, B], 3, { cols: s > 0 ? [2.6, 7.3, 11.9, 16.6] : null, pil: s > 0 ? null : 'in' }); front([w, B], [-w, B], 3, { plain: true }); front([-w, B], [-w, F], 3, { cols: s < 0 ? [2.6, 7.3, 11.9, 16.6] : null, pil: s < 0 ? null : 'in' });
      k.mansard('slate', rect(2 * w - 1.4, 17.8, 0, (F + B) / 2), YE + .1, 30.4, 5.2, 'lead'); k.block('lead', [0, 30.6, (F + B) / 2], [10.2, .7, 8.4], {}); const c = (F + B) / 2;
      if (near) { for (const q of S) { k.balustrade('iron', [-4.6, c + q * 3.7], [4.6, c + q * 3.7], 30.95, 1.3, { pitch: .5, t: .28 }); k.balustrade('iron', [q * 4.6, c - 3.7], [q * 4.6, c + 3.7], 30.95, 1.3, { pitch: .5, t: .28 }); } for (const x of S) for (const z of S) { k.bar('lead', [x * 9.8, YE + .2, c + z * 8.9], [x * 4.6, 30.4, c + z * 3.7], .4, .4); if (z < 0) { k.boss('trim', x * 9.4, 22, F + .2, 1.1, 1.5, 1); k.boss('trim', x * 9.6, 14.6, F, .95, 1.8, .3); } } for (const x of [-3.5, 0, 3.5]) k.block('glass', [x, 21.7, F + 1.7], [1.2, 1.7, 1.6], { skip: 's' }); for (const x of [-3.5, 0, 3.5]) k.block('lead', [x, 22.7, F + 1.9], [1.9, .4, 2.4], { skip: 's' }); } else k.block('slate', [0, 31.5, c], [9.4, 1.2, 7.6], {});
      k.lathe('iron', 0, c, [[.08, 30.9], [.05, 38]], N(5, 3), {});
    });

    // ================= wings round the courts and along the garden =================
    const wing = (x0, x1, z0, z1, eave, ridge, inset, sides, mat = 'slate') => {
      const P = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], w = 3.7; for (let i = 0; i < 4; i++) { const a = P[i], c = P[(i + 1) % 4], L = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.max(1, Math.round(L / w)), rows = eave > 15 ? [[1.2, 4.6], [7.7, 11], [13.6, 15.9]] : [[1.2, 4.6], [7.7, 11]]; const list = []; if (sides.includes('nesw'[i])) for (const [y0, y1] of rows) for (let j = 0; j < n; j++) list.push({ u: (j + .5) * L / n, w: 1.4, y0, y1, depth: .25 }); k.wall('stone', a, c, 0, eave, list); }
      const R = rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2); k.band('trim', R, eave - .7, eave, .4, { under: true }); if (near) k.band('trim', R, 6.4, 6.8, .14, {}); k.mansard(mat, rect(x1 - x0 + .5, z1 - z0 + .5, (x0 + x1) / 2, (z0 + z1) / 2), eave, ridge, inset, 'lead');
    };
    wing(-43.6, -22.4, -23.2, -14.1, 12.6, 13.1, 1, 's', 'lead'); wing(-59.6, -43.5, -25.2, 4.4, 19.9, 23.8, 6, 'ew'); wing(-22.5, -10.1, -23.2, 33, 19.4, 22.3, 4, 'ew'); wing(10.1, 22.7, -23.2, 32, 18.4, 21.4, 4, 'ew'); wing(44.2, 59.9, -25.2, 3.6, 22, 24.2, 3, 'ew', 'lead');
    wing(-43.6, -22.4, 12.9, 32.4, 19.2, 23.4, 7, 'ns'); wing(22.6, 44.3, 12.3, 31.6, 19.2, 24, 7, 'ns'); wing(-67, -43.2, 4.4, 40.4, 20.2, 24.2, 5, 'nesw'); wing(44, 67, 3.6, 39.5, 21.2, 25.2, 5, 'nesw'); wing(-10.3, 11.2, 9.6, 40.7, 25.3, 30.2, 8.6, 'nesw'); wing(-10.2, 10.2, -24.2, -8, 22, 26, 6, 's', 'lead'); wing(-10.1, 10.1, -8.1, -4.4, 14.5, 15.2, 1, 's', 'lead');
    if (near) { for (const [x, z0, z1] of [[-51.5, -18, 2], [-16.3, -18, 28], [16.4, -18, 28], [52, -20, 0]]) for (let i = 0; i < 5; i++) k.block('trim', [x + 3.4, 24, z0 + i * (z1 - z0) / 4], [.9, 3.4, 1.8], {}); for (const [x0, x1] of [[-40, -26], [26, 41]]) for (let i = 0; i < 4; i++) k.block('trim', [x0 + i * (x1 - x0) / 3, 24.2, 25], [1.7, 3, .9], {}); }

    // ================= curved garden galleries, gate blocks and small end pavilions =================
    const G = [[[-113.9, -59], [-113.7, -53.3], [-112.4, -49.5], [-110.3, -46.2], [-107.5, -43.3], [-104, -41], [-99.1, -39.4], [-94.1, -38.5], [-89.5, -38.3], [-89.5, -33.2], [-96.1, -33.4], [-101.9, -34.6], [-107.2, -36.7], [-111.4, -39.6], [-114.5, -42.9], [-117.3, -47.4], [-119, -52.4], [-119.7, -59]], [[70.6, -40.7], [76.6, -40.6], [80.5, -41.5], [83.9, -42.8], [87.9, -45.3], [90.8, -48.6], [92.7, -52.4], [93.6, -55.9], [93.6, -58.5], [99.3, -58.5], [99, -54.5], [97.7, -50], [95.1, -45.3], [91.9, -41.6], [87.2, -38.1], [82, -36], [75.8, -34.9], [70.6, -34.4]]];
    for (const g of G) { const R = g.map(([x, z]) => [x + 9.9, z]); k.walls('base', R, 0, 6, (i, L) => (L > 3 && L < 7 && i !== 8 && i !== 17 ? bays(1, 0, L, { w: 1.5, y0: .9, y1: 4.4, arch: true, depth: .5 }) : [])); k.band('trim', R, 5.4, 6, .3, { under: true }); if (near) k.band('trim', R, 6, 6.9, .02, { lid: true }); k.flat('lead', R, N(6.05, 6)); }
    for (const [x0, x1, z0, z1, h] of [[-89.6, -78, -39, -29.4, 7.4], [61.7, 70.7, -40.9, -30.2, 7], [103.9, 128, -74.6, -58.4, 8.3], [-144.6, -126.4, -71.6, -59.8, 3]]) { const R = rect(x1 - x0, z1 - z0, (x0 + x1) / 2 + 9.9, (z0 + z1) / 2); k.walls('base', R, 0, h, (i, L) => (h > 6 ? bays(Math.max(1, Math.round(L / 6)), 0, L, { w: 1.7, y0: .6, y1: 4.6, arch: true, depth: .5 }) : [])); k.band('trim', R, h - .7, h, .3, { under: true }); k.flat('lead', R, h - .02); }
    for (const [x, z] of [[-110.1, -65.9], [108.2, -66.7]]) { const R = rect(12.4, 13.6, x, z); k.walls('stone', R, 0, 9.6, (i, L) => bays(2, 1.2, L - 1.2, { w: 1.7, y0: 1.6, y1: 6.6, depth: .4, mull: 1 })); k.band('trim', R, 8.8, 9.6, .5, { under: true }); if (near) { k.band('base', R, 0, 1, .15, {}); k.band('trim', R, 7.7, 8, .15, {}); } k.mansard('slate', rect(12.6, 13.8, x, z), 9.6, 12.6, 2, 'lead'); k.mansard('slate', rect(8.6, 9.8, x, z), 12.55, 14.1, 2.6, 'lead'); }
  });
  return k.finish();
}
