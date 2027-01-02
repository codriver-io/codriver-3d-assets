import { masonry, rect, circle, offset, outward } from './gara-de-nord-bucuresti-parts.js';
import { SPEC, PALETTES } from './config.js';

// Set out from the inner corner of the square: X runs south-east along the 1930s front, -Z faces the square.
export const FRAME = { x: 22.9, z: -32.8, r: 42.8 * Math.PI / 180 };
const box = (x0, x1, z0, z1) => rect(x1 - x0, z1 - z0, (x0 + x1) / 2, (z0 + z1) / 2);

export function create({ detail = 'near' } = {}) {
  const k = masonry(SPEC, PALETTES.light, detail, { near: { frame: 'trim', door: 'glass' }, far: { trim: 'render', frame: 'render', panel: 'render', post: 'dark', dial: 'trim', cream: 'render', door: 'glass' } }), { near } = k;
  const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]), G = -.8;
  const rows = (L, pitch, floors, o = {}) => { const n = Math.max(1, Math.round(L / (near ? pitch : pitch * 1.8))), b = L / n; return Array.from({ length: n }, (_, i) => floors.map(([y0, y1, w, x = {}]) => ({ u: (i + .5) * b, w: near ? w : w * 1.7, y0, y1, glass: 'glass', depth: .4, mull: near && w > 1.3 ? 1 : 0, ...o, ...x }))).flat(); };
  const face = (mat, ring, y0, y1, fn) => outward(ring).forEach((p, i, r) => { const q = r[(i + 1) % r.length], L = len(p, q), n = [(q[1] - p[1]) / L, -(q[0] - p[0]) / L]; const o = fn(n, L, p, q); if (o === null) return; k.wall(mat, p, q, y0, y1, o || []); });
  const top = (ring, y, mat = 'roof') => k.flat(mat, ring, y);
  // Flat-roofed part: walls to a parapet, a projecting cornice, a roof inside.
  const part = (mat, ring, corn, par, fn, by = .7) => { face(mat, ring, G, par, fn); top(ring, par - .35); k.band('trim', ring, corn - .45, corn, by); if (near) k.band('trim', ring, corn - .8, corn - .45, by * .5); };
  k.within(FRAME, () => {
    const F3 = [[1.1, 3.9, 1.7], [5.6, 8, 1.7], [9.6, 11.6, 1.7]];
    // Low colonnaded wing, then the three-storey block beside the clock tower.
    part('render', box(31.5, 59.6, 5.4, 18.2), 12.8, 13.9, (n, L) => (n[1] < -.9 ? rows(L, 3.5, [[.4, 4, 1.9, { glass: 'door' }], [6, 8, 1.4], [9.7, 11.3, 1.3]]) : n[0] ? null : []));
    k.block('trim', [45.5, 4.95, 3.3], [28, .7, 4.4], { skip: 's' }); k.quad('trim', [31.5, 4.6, 1.1], [59.5, 4.6, 1.1], [59.5, 4.6, 5.4], [31.5, 4.6, 5.4], [0, -1, 0]); if (near) k.block('trim', [45.5, 5.6, 1.3], [28, .6, .25]);
    for (let i = 0; i <= (near ? 9 : 5); i++) k.block('render', [32.2 + i * 26.6 / (near ? 9 : 5), 1.9, 1.7], [.75, 5.4, .75], { skip: 'bt' });
    part('render', box(59.5, 81.3, 1, 18.2), 13.4, 14.6, (n, L) => (n[1] < -.9 ? rows(L, 3.6, F3) : n[1] > .9 ? null : L > 12 && n[0] < 0 ? [] : []));
    k.block('render', [62.6, 6.4, .85], [5, 13.2, .7], { skip: 'bst' }); for (const [a, b] of [[1.1, 3.9], [5.6, 8], [9.6, 11.6]]) k.block('glass', [62.6, (a + b) / 2, .38], [2.6, b - a, .26], { skip: 's' });
    // Portal: two piers with tall windows, a recessed loggia, a stepped crest over it.
    part('render', box(0, 11.4, 0, 18.3), 15, 16.1, (n, L) => (n[1] < -.9 ? rows(L, 3.7, [[1.1, 4.2, 1.9], [6.6, 9, 1.7], [11, 12.7, 1.7]]) : n[1] > .9 ? null : []));
    if (near) for (let i = 0; i < 4; i++) k.block('trim', [.4 + i * 3.55, 11.9, -.25], [.55, 2.6, .5]); k.block('trim', [5.7, 10.3, -.4], [11.2, .5, .8]);
    const P = [[11.3, 18.3], [11.3, -3.4], [15.6, -3.4], [15.6, -2.3], [27.1, -2.3], [27.1, -3.4], [31.5, -3.4], [31.5, 18.3]];
    const loggia = [0, 1, 2].map((i) => ({ u: 2.45 + i * 3.3, w: 2.7, y0: 10.9, y1: 14, glass: null, depth: 1.1, side: 'trim' }));
    face('render', P, G, 16.5, (n, L) => (n[1] < -.9 && L > 8 ? [...[0, 1, 2].map((i) => ({ u: 2.45 + i * 3.3, w: 2.7, y0: .1, y1: 4.8, glass: 'door', depth: .5, mull: near ? 3 : 0, bar: .12 })), ...loggia] : n[1] < -.9 ? [{ u: L / 2, w: 1.9, y0: 6.9, y1: 13.6, glass: 'glass', depth: .4, mull: near ? 2 : 0, bar: .1 }] : n[1] > .9 ? null : []));
    k.wall('render', [15.6, -1.2], [27.1, -1.2], 10.9, 14, [0, 1, 2].map((i) => ({ u: 2.45 + i * 3.3, w: 1.9, y0: 11.8, y1: 13.4, glass: 'glass', depth: .2, mull: near ? 1 : 0 })));
    top(P, 16.2); k.band('trim', P, 14.6, 15.1, .9); if (near) { k.band('trim', P, 14.2, 14.6, .4); for (let y = 7.5; y < 13.5; y += .75) for (const x of [13.45, 29.3]) k.block('trim', [x, y, -3.18], [1.9, .1, .1], { skip: 's' }); }
    for (const [x, w, h] of [[21.35, 12, 16.9], [21.35, 9.2, 17.4], [21.35, 6.4, 17.8]]) k.block('render', [x, (h + 14) / 2, -1.9 + (17.8 - h) * .1], [w, h - 14, .7]);
    if (near) for (const s of [-1, 1]) { k.bar('trim', [21.35, 16.6, -2.35], [21.35 + s * 3.6, 16.9, -2.35], .5, .3); k.bar('trim', [21.35 + s * .5, 16.2, -2.35], [21.35 + s * 2.8, 16.35, -2.35], .35, .3); } if (near) k.block('trim', [21.35, 16.7, -2.4], [.7, 1.3, .4]);
    k.block('trim', [21.35, 5.35, -4.2], [15, .45, 3.8]); if (near) for (let i = 0; i < 3; i++) k.boss('trim', 18.05 + i * 3.3, 9, -2.3, .8, .75, .14, 0, 8);
    part('render', box(-8.9, 0, -3, 18.3), 15.6, 16.8, (n, L) => (n[1] < -.9 ? rows(L, 3, [[1.1, 4.2, 1.7], [6.6, 9, 1.6], [11, 12.7, 1.6]]) : n[1] > .9 ? null : n[0] < 0 ? null : []));
    // Clock tower with a flat hat and a columned porch round its foot.
    const T = box(81.2, 90, -.3, 7.6); face('render', T, G, 24, (n) => { const L = n[1] ? 8.8 : 7.9; return [[2, 4.4], [6.2, 8.4], [10, 12.2], [13.7, 15.6]].map(([a, b]) => ({ u: L / 2, w: 2.5, y0: a, y1: b, glass: 'glass', depth: .4, mull: near ? 2 : 0 })).concat((near ? [-1, 0, 1] : [0]).map((i) => ({ u: L / 2 + i * 2.1, w: near ? 1.3 : 5, y0: 21.4, y1: 22.9, glass: 'glass', depth: .25 }))); });
    const hat = offset(T, 1.1); k.flat('trim', hat, 23.7, false); k.walls('trim', hat, 23.7, 24.3); k.flat('roof', hat, 24.3); if (near) k.band('trim', T, 23.3, 23.7, .4); top(offset(T, -.8), 24.9, 'trim'); k.walls('trim', offset(T, -.8), 24.3, 24.9);
    for (const [r, x, z] of [[0, 85.6, -.3], [Math.PI / 2, 90, 3.65], [-Math.PI / 2, 81.2, 3.65]]) k.within({ x, z, r }, () => { k.block('frame', [0, 18.6, -.08], [2.7, 2.7, .16], { skip: 's' }); k.poly('dial', circle(1.12, near ? 16 : 8).map(([a, b]) => [a, 18.6 + b, -.28]), [0, 0, -1]); if (near) { k.block('dark', [0, 18.95, -.31], [.12, .8, .08], { skip: 's' }); k.block('dark', [.3, 18.6, -.31], [.65, .12, .08], { skip: 's' }); k.block('trim', [0, 20.4, -.5], [3.6, .22, 1]); for (const s of [-1, 1]) k.block('trim', [s * 1.75, 12, -.12], [.25, 14, .24], { skip: 's' }); } });
    k.tube('post', [[83, 24.8, 6], [83, 31, 6]], .1); if (near) { const f = [[83.1, 29, 6], [83.95, 29, 6.35], [84.8, 29, 6.7], [85.65, 29, 7.05]]; ['blue', 'yellow', 'red'].forEach((m, i) => { const a = f[i], b = f[i + 1]; for (const s of [1, -1]) k.quad(m, a, b, [b[0], 30.7, b[2]], [a[0], 30.7, a[2]], [-.38 * s, 0, .92 * s]); }); }
    const porch = (x0, x1, z0, z1, cols) => { k.block('trim', [(x0 + x1) / 2, 4.95, (z0 + z1) / 2], [x1 - x0, .9, z1 - z0], { skip: '' }); for (const [x, z] of cols) k.block('trim', [x, 1.85, z], [.6, 5.3, .6], { skip: 'bt' }); };
    porch(80.6, 97, -4, -.3, [81.2, 85.2, 89, 92.6, 96.4].map((x) => [x, -3.4])); porch(90, 97, -.3, 14.3, [1.2, 5.2, 9.4, 13.6].map((z) => [96.4, z]));
    // Link with the winged wheel, then the station block behind the portico.
    face('cream', [[81.2, 7.6], [91.1, 7.6], [91.1, 14.4], [81.2, 14.4]], G, 17.2, (n) => (n[0] > .9 ? [{ u: 1.6, w: 1.2, y0: 5.8, y1: 15, glass: 'glass', depth: .3 }, { u: 5.2, w: 1.2, y0: 5.8, y1: 15, glass: 'glass', depth: .3 }] : n[1] ? null : [])); top([[81.2, 7.6], [91.1, 7.6], [91.1, 14.4], [81.2, 14.4]], 17.2);
    if (near) for (const s of [-1, 1]) { k.bar('trim', [91.3, 16.4, 11], [91.3, 17.5, 11 + s * 2.6], .35, .8); k.bar('trim', [91.3, 15.8, 11], [91.3, 16.6, 11 + s * 2.2], .3, .5); } if (near) k.block('trim', [91.35, 16.6, 11], [.5, 1.8, .9]);
    const S = [[69.2, 14.4], [91.3, 14.4], [91.4, 62.8], [69.4, 62.9]]; face('cream', S, G, 15.8, (n, L) => (n[0] > .9 ? [...Array.from({ length: near ? 7 : 1 }, (_, i) => ({ u: near ? 5 + i * 6.4 : L / 2, w: near ? 4 : 42, y0: .2, y1: 8.4, glass: 'glass', depth: .4, mull: near ? 3 : 0, bar: .14 }))] : n[1] > .9 ? rows(L, 4, [[9, 11, 1.7], [12.3, 14, 1.7]]) : [])); top(S, 15.5); k.band('trim', S, 15.3, 15.9, .4);
    // Portico: giant dark columns between corner piers, a deep entablature.
    const X0 = 91.4, X1 = 103.9, Z0 = 14.4, Z1 = 60.3; k.block('dark', [(X0 + X1) / 2, 11, (Z0 + Z1) / 2], [X1 - X0 - .4, 1.6, Z1 - Z0 - .4], { skip: 't' }); k.quad('dark', [X0, 10.2, Z0 + .2], [X1 - .2, 10.2, Z0 + .2], [X1 - .2, 10.2, Z1 - .2], [X0, 10.2, Z1 - .2], [0, -1, 0]);
    k.block('trim', [(X0 + X1 + .9) / 2, 13, (Z0 + Z1) / 2], [X1 - X0 + .9, 2.4, Z1 - Z0 + 1.8], { skip: '' }); k.band('trim', box(X0 - .1, X1 + .9, Z0 - .9, Z1 + .9), 11.7, 12.2, .35);
    for (const z of [Z0 + 2, Z1 - 2]) k.block('dark', [102.2, 4.7, z], [3.2, 11, 4], { skip: 'bt' }); for (const z of [Z0 + 1, Z1 - 1]) k.block('dark', [92.6, 4.7, z], [2.4, 11, 2], { skip: 'bt' });
    for (let i = 0; i < 7; i++) { const z = 21.4 + i * 5.32; k.column('dark', 102.4, z, .85, G, 10.2, { seg: near ? 12 : 6, cap: .7, base: .3 }); if (near) k.column('dark', 96.4, z, .7, G, 10.2, { seg: 8, cap: .6, base: .3 }); }
    k.block('render', [104.1, 14.9, 37.35], [.8, 1.6, 9]); if (near) { k.block('render', [104.1, 15.9, 37.35], [.8, .5, 5]); for (const s of [-1, 1]) k.bar('trim', [104.6, 14.9, 37.35], [104.6, 15.3, 37.35 + s * 2.6], .3, .5); }
    // Older five-storey arm: arched mezzanine, two tall storeys, grey mansard with dormers, a dome at its far corner.
    const A = [[-33.6, -68], [-34.4, -86.2], [-31.7, -90.8], [-31.4, -106.6], [-38.6, -105.2], [-40.7, -115.8], [-14.7, -122], [-13.3, -124.2], [-6.1, -125.8], [-.3, -121.8], [-.1, -85], [0, -68]];
    face('cream', A, G, 15.9, (n, L) => (L < 3 ? [] : rows(L, 3.9, [[.6, 4, 2.3, { glass: 'door', mull: 0 }], [5.7, 7.3, 2.1, { arch: true, steps: 6, mull: 0 }], [8.6, 11.4, 1.7], [12.3, 15, 1.7]])));
    k.band('trim', A, 15.4, 16.2, .8); if (near) { k.band('trim', A, 7.7, 8.1, .25); k.band('trim', A, 5, 5.3, .15); }
    const a1 = offset(A, -.3), a2 = offset(A, -1.9); k.flat('zinc', A, 16.15); k.loft('zinc', a1, 16.15, a2, 19); k.flat('zinc', a2, 19);
    outward(A).forEach((p, i, r) => { const q = r[(i + 1) % r.length], L = len(p, q), n = Math.round(L / (near ? 3.9 : 7.8)), out = (q[1] - p[1]) / L; if (L < 10) return; k.within({ x: p[0], z: p[1], r: Math.atan2(q[1] - p[1], q[0] - p[0]) }, () => { for (let j = 0; j < n; j++) { const u = (j + .5) * L / n; if (out > .9 && Math.abs(p[1] + u + 74.5) < 0) continue; k.block('trim', [u, 17.2, .9], [1.7, 2.1, 1.3], { skip: 'sb' }); k.poly('glass', [[u - .5, 16.4, .12], [u + .5, 16.4, .12], [u + .5, 17.5, .12], [u + .25, 17.95, .12], [u - .25, 17.95, .12], [u - .5, 17.5, .12]], [0, 0, -1]); } }); });
    k.block('cream', [-.9, 17.7, -77.8], [2.6, 3.5, 12]); if (near) for (let i = 0; i < 3; i++) k.quad('glass', [.52, 16.6, -81.6 + i * 3.9 - .7], [.52, 16.6, -81.6 + i * 3.9 + .7], [.52, 18.3, -81.6 + i * 3.9 + .7], [.52, 18.3, -81.6 + i * 3.9 - .7], [1, 0, 0]);
    k.lathe('dome', -7, -117.6, [[4.9, 16.2], [4.9, 18.4], [4.4, 20.6], [3.4, 22.5], [2, 23.9]], near ? 16 : 8); k.lathe('zinc', -7, -117.6, [[2.4, 23.8], [2.4, 24.3], [1.2, 24.9], [0, 25.4]], near ? 12 : 6); if (near) for (let i = 0; i < 8; i++) { const t = i / 8 * Math.PI * 2, c = (r2, y) => [-7 + Math.cos(t) * r2, y, -117.6 + Math.sin(t) * r2]; k.tube('zinc', [c(4.95, 18.4), c(4.45, 20.6), c(3.45, 22.5), c(2.05, 23.9)], .22, 4); }
    // Low building and long thin canopy along the square.
    const LB = [[-26.8, -68], [-2.8, -68], [-2.8, -3], [-26.6, -3]]; face('render', LB, G, 9, (n, L) => (n[0] > .9 ? rows(L, 4.6, [[.4, 4.2, 3, { glass: 'door', mull: 0 }], [6.2, 8, 1.5]]) : n[0] < -.9 ? null : null)); k.band('trim', LB, 8.7, 9.3, .4); k.flat('roof', LB, 9);
    k.block('canopy', [2.7, 5.15, -68.2], [11, .5, 93], { skip: '' }); for (let i = 0; i < (near ? 16 : 6); i++) k.block('post', [6.6, 2.05, -112 + i * 87.6 / (near ? 15 : 5)], [.32, 5.7, .32], { skip: 'bt' }); k.block('trim', [2.6, .1, -68.2], [10, 1.2, 92]);
    // Concourse, head of the platforms and the plain south-west side: flat roofs with raised rooflights.
    const HALL = box(-28.5, 69.2, 18.3, 51.3), HEAD = box(-50, -28.5, -67.9, 86), SW = [[-28.2, 51.5], [69.4, 51.3], [69.4, 62.9], [91.4, 62.8], [90, 71.7], [87.8, 86.4], [57.2, 86.5], [57.2, 68], [6.1, 68.2], [12.1, 77.1], [10.4, 87.2], [-28.1, 87.3]];
    face('render', SW, G, 9.2, (n, L, p) => (n[0] < -.9 && p[0] < -28 ? null : n[1] < -.9 && L > 12 ? null : L > 8 ? rows(L, 4.4, [[1.2, 3.8, 2.2], [5.6, 7.8, 1.8]]) : [])); k.flat('roof', SW, 8.9); k.band('trim', SW, 8.6, 9.3, .4);
    k.flat('roof', box(-28.5, 0, -3, 18.3), 9.6); k.wall('render', [-26.6, -3], [-8.9, -3], 8.9, 9.7); k.flat('roof', box(31.5, 69.2, 17.8, 18.4), 9.6);
    k.flat('roof', HALL, 10.3); k.flat('roof', HEAD, 10); for (const [ring, y] of [[HALL, 10.3], [HEAD, 10]]) { k.walls('trim', ring, y - 1.1, y, null); }
    for (const z of [26.5, 34.8, 43]) { k.quad('glass', [-24, 10.4, z - 2], [65, 10.4, z - 2], [65, 12, z], [-24, 12, z], [0, 1, -1]); k.quad('zinc', [-24, 10.4, z + 2], [65, 10.4, z + 2], [65, 12, z], [-24, 12, z], [0, 1, 1]); for (const [x, s] of [[-24, -1], [65, 1]]) k.poly('zinc', [[x, 10.4, z - 2], [x, 10.4, z + 2], [x, 12, z]], [s, 0, 0]); }
    const cx = -39.2; k.quad('glass', [cx - 3, 10.1, -60], [cx, 11.8, -60], [cx, 11.8, 78], [cx - 3, 10.1, 78], [-1, 1, 0]); k.quad('zinc', [cx + 3, 10.1, -60], [cx, 11.8, -60], [cx, 11.8, 78], [cx + 3, 10.1, 78], [1, 1, 0]); for (const [z, s] of [[-60, -1], [78, 1]]) k.poly('zinc', [[cx - 3, 10.1, z], [cx + 3, 10.1, z], [cx, 11.8, z]], [0, 0, s]);
    // Open side of the platform head: piers, and the wall it closes behind.
    for (let i = 0; i < (near ? 20 : 8); i++) k.block('dark', [-49.4, 4, -66.8 + i * 151.6 / (near ? 19 : 7)], [.6, 10, .6], { skip: 'bt' }); k.wall('render', [-28.5, 86], [-28.5, -67.9], G, 9.2, rows(153.9, 8, [[.2, 4.6, 4.2, { glass: 'door', mull: 0 }]]));
    const GH = [[-50.4, -67.8], [-51.2, -86.4], [-54.6, -101.8], [-31.4, -106.6], [-33.5, -90], [-33.4, -67.8]]; k.flat('roof', GH, 10); face('trim', GH, 8.7, 10, (n) => (n[0] > .9 ? null : [])); k.flat('trim', GH, 8.7, false); for (let i = 0; i < 5; i++) k.block('dark', [-53 + i * 4.9, 4, -101.2 - i * .98], [.9, 9.6, .9], { skip: 'bt' }); for (const [x, z] of [[-50.4, -73], [-50.8, -80], [-51.6, -87], [-53, -94]]) k.block('dark', [x + .6, 4, z], [.9, 9.6, .9], { skip: 'bt' });
  });
  return k.finish();
}
